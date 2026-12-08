# Entraînement en continu (espace TD) — plan de mise en œuvre

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** une nouvelle entrée « Entraînement » dans l'espace TD : l'étudiant enchaîne, sans minuteur, les exercices faciles et moyens d'un ou plusieurs chapitres (un à la fois, ordre et valeurs tirés au hasard) ; chaque exercice rendu est pré-corrigé et arrive dans la relecture de l'enseignant.

**Architecture:** nouveau type de séance `entrainement` dans `devoir_sessions`, **une copie par exercice** (`devoir_copies`, id `<session>_<etudiant>_<rang>`) pour réutiliser tels quels brouillon, rendu, anti-triche, pré-correction, relecture et Suivi. Un moteur pur partagé (`js/devoir/devoirEntrainement.js`, copié dans `functions/vendor/`) décide la liste et l'exercice suivant ; une Cloud Function `nextTrainingExercise` crée ou rattache la copie courante ; l'entrée passe par `joinTdSpace` (code fixe de classe).

**Tech Stack:** vanilla JS (navigateur + Node), Cloud Functions TypeScript (firebase-functions v2), Firestore, émulateurs Firebase.

**Spec:** `docs/superpowers/specs/2026-12-08-entrainement-td-design.md`

## Global Constraints

- Difficulté retenue : **1 à 3** (`difficulte` absent = 1) ; exercices actifs ; exclus : « sur papier » (`/fourni sur papier/.test(enonce_modele)`).
- Liste **figée à l'ouverture** (`session.exercice_ids`).
- **Aucun minuteur** affiché, **aucune durée** mesurée ni montrée.
- Un exercice fait une seule fois ; pas de saut ; un seul exercice actif par étudiant et par entraînement.
- Changement de poste libre (code + nom) ; événement journal `changement_poste`.
- Règles anti-triche : bloc des évaluations, défaut = modèle le plus libre (`sorties: 'libres'`, `collage: 'permis'`).
- Notes : bloc « Entraînement » à part dans le Suivi, hors moyennes et hors statistiques par chapitre ; pas d'export Pronote.
- Vouvoiement côté étudiant ; aucune mention de l'IA côté enseignant ; couleurs = variables CSS.
- Cache-busting `?v=N` incrémenté sur toutes les balises locales de `index.html` et `devoir.html`.
- `firestore.rules` non modifié (aucune nouvelle collection cliente).

## Review Focus

1. Deux clics simultanés sur « Exercice suivant » (deux onglets, double clic) → une seule copie active créée.
2. Reprise sur un autre poste pendant un exercice → la copie suit, l'ancien poste perd la main, événement `changement_poste`.
3. Fermeture par l'enseignant pendant qu'un étudiant compose → copie rendue automatiquement, pré-corrigée ; « Exercice suivant » refusé avec un message clair.
4. Exercice de la liste désactivé dans la banque après l'ouverture → jamais tiré ensuite ; l'avancement le compte hors total.
5. Étudiant ajouté à la classe après l'ouverture → peut entrer (liste de la classe relue, comme `startTdCopy`).

---

### Task 1: moteur pur `DevoirEntrainement`

**Files:**
- Create: `js/devoir/devoirEntrainement.js` (global `DevoirEntrainement` + `module.exports`)
- Modify: `functions/copier-moteur.js` (ajouter `devoirEntrainement.js`)
- Test: `scripts/test-devoir-entrainement.js` (Node, même cadre que `scripts/test-devoir-td.js`)

**Interfaces:**
- Produces:
  - `DIFFICULTE_MAX = 3`
  - `surPapier(ex) → boolean`
  - `candidats(exercices, chapitres) → exercices[]` : actifs (`actif !== false`), `chapitre ∈ chapitres`, difficulté 1–3, hors papier, triés par id
  - `suivant(listeIds, faitsIds, actifsIds, rng) → id | null` : au hasard parmi `listeIds ∩ actifsIds \ faitsIds`
  - `avancement(listeIds, faitsIds, actifsIds) → { faits, total }` : `total` = ids de la liste encore actifs + ids faits (un exercice fait puis désactivé reste compté)
  - `titre(chapitres, libelle) → string` : « Entraînement — chapitre 05 » / « Entraînement — chapitres 05, 06 »

- [ ] Step 1 : tests — filtre (difficulté 0/absent→1, 3 gardé, 4 exclu, inactif exclu, papier exclu, autre chapitre exclu) ; `suivant` ne rend jamais un fait ni un inactif, rend `null` si épuisé, respecte `rng` ; `avancement` avec exercice désactivé ; `titre`.
- [ ] Step 2 : `node scripts/test-devoir-entrainement.js` → échec (module absent).
- [ ] Step 3 : implémenter ; ajouter au `copier-moteur.js`.
- [ ] Step 4 : tests verts.

### Task 2: serveur — séance d'entraînement et exercice suivant

**Files:**
- Create: `functions/src/entrainement.ts`
- Modify: `functions/src/session.ts` (`createSession` → `creerSessionEntrainement` si `type === 'entrainement'` ; `updateSession` : `ouvrir` sans code, pose `lancee_a` ; `rouvrir` accepté pour `entrainement` ; `regles` accepté ; `listOpenClasses` et `joinSession` écartent `entrainement`), `functions/src/td.ts` (`joinTdSpace` renvoie aussi `entrainements`), `functions/src/file.ts` (`copiesADeclencher` : entraînement → toute copie rendue, séance ouverte ou non), `functions/src/index.ts`, `functions/src/notes.ts` si `deleteSession` doit couvrir le type (vérifier).
- Test: `scripts/test-devoir-fonctions.js` (nouvelle suite `suiteEntrainement`)

**Interfaces:**
- Consumes: `DevoirEntrainement` (vendor), `construireAttribution(ex, rang, null, true)`, `idCopie`, `Antitriche.normaliser/deCopie`.
- Produces:
  - `createSession({ type: 'entrainement', classe_id, chapitres: string[], regles? })` → `{ session_id, total }` ; refus si la classe n'a pas de `code_td`, si aucun exercice, si un exercice ne valide pas. Séance : `type, titre, classe_id, classe_nom, etudiants, chapitres, exercice_ids, exercices[{id,titre,chapitre}], regles, quota_remplacements, delai_perte_focus_ms, format_reponse: 'unique', pre_correction_auto: true, statut: 'brouillon', code: null`.
  - `joinTdSpace` (étape `tds`) : champ `entrainements: [{ session_id, titre, statut, faits, total, en_cours: copie_id|null, termine: boolean }]` (séances ouvertes de la classe ; une séance fermée n'apparaît plus).
  - `nextTrainingExercise({ session_id, etudiant_id })` → `{ copie_id, rang, faits, total, maintenant }` ou `{ termine: true, faits, total, maintenant }`. Dans une transaction : lit les copies de l'étudiant pour cette séance ; s'il en a une active → la rattache à l'appelant (si `uid` différent : événement `changement_poste`, détail « reprise sur un autre poste ») et la renvoie ; sinon, séance non ouverte → `failed-precondition` « Cet entraînement est fermé. » ; sinon tire `suivant()` (faits = `exercice_id` des parties privées de ses copies), crée copie + partie privée (même forme qu'une copie d'évaluation démarrée : `statut 'connecte'`, `type: 'entrainement'`, `debut` = maintenant, `fin` = maintenant + 365 j, une attribution, `exercice_courant`, `regles` de la séance), ajoute l'exercice à `devoir_historique`, événement `depart`. Rang = nombre de copies + 1 ; `tx.get` de la nouvelle référence garantit l'unicité.
  - Copie : `titre` = titre de la séance ; `attributions[0].titre` = titre de l'exercice.

- [ ] Step 1 : tests émulateurs — création (filtre 1–3 et papier, liste figée, classe sans code refusée, non-enseignant refusé) ; `joinTdSpace` liste l'entraînement avec `faits/total` ; premier `nextTrainingExercise` crée la copie sans minuteur visible (fin lointaine) ; second appel sans rendu renvoie la même copie ; deux appels simultanés → une seule copie ; rendu puis suivant → exercice différent ; épuisement → `termine` ; autre poste → même copie, `uid` changé, événement `changement_poste`, l'ancien uid ne peut plus `saveDraft` ; fermeture → copie active `rendue_auto`, `nextTrainingExercise` refusé ; copie rendue → déposée dans `devoir_file` ; `listOpenClasses` et `joinSession` n'exposent pas l'entraînement ; étudiant ajouté après l'ouverture entre ; exercice désactivé jamais tiré ; règles `regles` modifiables pendant l'entraînement.
- [ ] Step 2 : `node scripts/devoir-emulateurs.js test fonctions` → nouveaux tests en échec.
- [ ] Step 3 : implémenter.
- [ ] Step 4 : `node scripts/devoir-emulateurs.js test fonctions` → tout vert (anciens compris).

### Task 3: écran étudiant

**Files:**
- Create: `js/devoir/devoirEleveEntrainement.js` (global `DevoirEleveEntrainement`)
- Modify: `js/devoir/devoirEleveTd.js` (`ecranListe` : section « Entraînement » sous les TD), `js/devoir/devoirEleve.js` (copie `type === 'entrainement'` : pas de minuteur ni rendu automatique à l'échéance, libellés « Rendre l'exercice », `_ecranFin` délègue, `_reprendre` rappelle `nextTrainingExercise`), `js/devoir/devoirFirebase.js` (`FONCTIONS_ETUDIANT` + `nextTrainingExercise`), `devoir.html` (script + `?v`), `css/styles.css` (`.dv-ent-*`).
- Test: `scripts/test-devoir-e2e.js` (scénario `entrainement`, sélectionnable par `DEVOIR_E2E_SEULE=entrainement`)

**Interfaces:**
- Consumes: `joinTdSpace.entrainements`, `nextTrainingExercise`.
- Produces: `DevoirEleveEntrainement.htmlSection(entrainements)`, `brancher(racine, entrainements)`, `lancer(sessionId)`, `ecranFin(copie)`, `estEntrainement(copie)`.
- Mémoire locale `CLE` : `{ type: 'entrainement', code_td, etudiant_id, nom, session_id, copie_id }`.
- Ligne de liste : « Entraînement — chapitre 05 · 4 exercices faits sur 17 », bouton « Commencer » / « Continuer » / « Terminé ».
- Fin d'exercice : « Exercice rendu. » + boutons « Exercice suivant » et « Retour à la liste » ; épuisé : « Vous avez fait tous les exercices de cet entraînement. »

- [ ] Step 1 : test e2e — code BTS1, nom, ligne entraînement, « Commencer », pas de minuteur affiché, saisie, « Rendre l'exercice », « Exercice suivant » ouvre un autre exercice, rechargement de page reprend l'exercice en cours.
- [ ] Step 2 : lancer → échec.
- [ ] Step 3 : implémenter.
- [ ] Step 4 : `DEVOIR_E2E_SEULE=entrainement node scripts/devoir-emulateurs.js test e2e` vert ; e2e complet vert.

### Task 4: panneau enseignant, relecture, Suivi

**Files:**
- Create: `js/devoir/devoirEntrainementAdmin.js` (global `DevoirEntrainementAdmin`)
- Modify: `js/devoir/devoirTdAdmin.js` (bloc « Entraînements » dans la liste, délégation), `js/devoir/devoirCorrection.js` (copie d'entraînement : titre de l'exercice dans la colonne « Copie », retour vers TD), `js/devoir/devoirSessions.js` (écarter `entrainement` de la liste), `js/devoir/devoirSuivi.js` (`agreger` → `etudiant.entrainement[]`, hors moyennes et chapitres ; bloc dans le détail étudiant ; Pronote ignore l'entraînement), `js/devoir/devoirStore.js` si une lecture manque, `index.html` (script + `?v`), `css/styles.css`.
- Test: `scripts/test-devoir-suivi.js`

**Interfaces:**
- Consumes: `createSession({type:'entrainement'})`, `updateSession` (`ouvrir`, `fermer`, `rouvrir`, `regles`), `DevoirEntrainement.candidats/titre`, `DevoirSessions._htmlRegles/_lireRegles` (préfixe `den`), `DevoirCorrection.ouvrir`.
- Produces: `DevoirEntrainementAdmin.htmlBloc(seances)`, `preparer()`, `ouvrirSuivi(sessionId)`.
- Suivi d'un entraînement : par étudiant « faits / total », exercice en cours, à relire, changements de poste (événements `changement_poste`, heure) ; boutons « Fermer », « Rouvrir », « Corriger ».

- [ ] Step 1 : test Node — `agreger` place une copie validée d'entraînement dans `entrainement[]` (titre de l'exercice, note) et pas dans `devoirs`/`chapitres`/`moyenne` ; `devoirsDeLaClasse` l'ignore.
- [ ] Step 2 : lancer → échec.
- [ ] Step 3 : implémenter (admin, correction, Suivi).
- [ ] Step 4 : `node scripts/test-devoir-suivi.js` vert ; e2e enseignant existant vert.

### Task 5: documentation et versions

- [ ] `CODEBASE_MAP.md` (nouveaux fichiers et fonctions), `contenu.md`, `CLAUDE.md` (ligne de tests), `?v=N` partout.
- [ ] `node scripts/test-devoir-tout.js` équivalent : `node scripts/devoir-emulateurs.js test tout` + tests Node du module.
