# Dossiers type examen — plan de réalisation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** une évaluation peut contenir un dossier type examen (contexte + DT + 4 questions liées, valeurs tirées une fois), tiré par étudiant, corrigé par l'IA avec report d'erreur.

**Architecture:** un dossier est un exercice de banque `categorie: "dossier"` assemblé par le moteur en **une attribution** (comme l'onglet « Questions de cours ») : blocs `q1…q4`, critères préfixés `qN_` portant `bloc: "qN"`, un critère « Choix des données » commun. La séance fige `dossiers: { ids, nb: 1 }` ; `demarrerCopie` tire le dossier après les questions de cours.

**Tech Stack:** vanilla JS (moteur pur `js/devoir/devoirEngine.js`, copié dans `functions/vendor/`), Cloud Functions TypeScript, Firestore, Puppeteer (e2e).

**Spec:** `docs/superpowers/specs/2026-12-17-dossiers-examen-design.md`

**Ordre imposé par Dylan (2026-12-17 soir) :** chapitre 12 (acoustique, devoir FED2 le 18/12 au matin) d'abord, puis contenus à partir du chapitre 06 (06, 07, 08, 09, 10a, 10b, 10c, 13, 15, 16) ; 01 à 05 plus tard.

## Global Constraints

- Aucune nouvelle dépendance npm ; pas d'`import`/`export` dans `js/devoir/`.
- Ne pas modifier `firestore.rules`.
- θ et b jamais envoyés à un étudiant ; ton jamais punitif ; vouvoiement dans les textes étudiants.
- Décimales françaises `{,}` en KaTeX ; variables CSS seulement.
- Incrémenter `?v=N` sur toutes les balises locales de `index.html` et `devoir.html` + `VERSION_CACHE_MIN` (`scripts/test-devoir-e2e.js`) : 124 → **125**.
- Une séance sans dossier se comporte exactement comme avant (aucune régression des suites existantes).
- Dossier : **4 questions exactement** ; total **400 points** = « Choix des données » 40 + 4 × 90.
- Déploiement : fonctions (`firebase deploy --only functions:devoir`) **avant** l'hébergement (push sur `main`) ; rien ne part si une suite échoue.

## Review Focus

1. Séance sans dossier (séance FED2 « Acoustique appliquée », toutes les séances existantes) : tirage, remplacement, note identiques à avant.
2. `exercices_par_etudiant = 0` avec un dossier : la copie ne contient que cours + dossier ; refusé sans dossier.
3. Sortie notée sur l'onglet dossier : un autre dossier est tiré (sinon le même avec d'autres valeurs), jamais un exercice court.
4. La relecture enseignant et le rapport PDF affichent l'énoncé complet (contexte + 4 questions).
5. Une question de calcul dont le résultat amont est faux : la consigne IA de report d'erreur est bien dans le message (et seulement pour un dossier).

---

### Task 1: moteur — format, validation, assemblage

**Files:** Modify `js/devoir/devoirEngine.js` ; Test `scripts/test-devoir-engine.js`.

**Format de banque** (écrit par `dossier()` de `_commun.js`, Task 6) :
```
{ id, titre, chapitre, categorie: 'dossier', type: 'mixte', difficulte: 3, duree_estimee: <min>,
  tags, parametres, donnees_calculees, enonce_modele: <contexte + DT, gabarits {{x}}>,
  questions: [ { type: 'calcul', enonce_modele, resultat: <nom>, unite, etapes: [..] , reponse_modele? }
             | { type: 'redige', enonce_modele, elements: [{id,label,points,attendu}], reponse_modele } ] (4),
  blocs_reponse: [], corrige: { etapes: [] }, medias: [], origine }
```

**Interfaces — Produces:**
- `DOSSIER = { nb_questions: 4, points_question: 90, points_donnees: 40 }`
- `estDossier(ex) -> boolean` (`categorie === 'dossier'`)
- `assemblerDossier(ex, calc, opts) -> { type:'dossier', titre, enonce, contexte, questions:[{id:'qN', numero:N, enonce}], blocs:[{id:'qN', label:'Réponse à la question N', long:true}], corrige:{ resultat:null, valeur:null, valeur_affichee:'', unite:'', etapes:[...], elements:[...], reponse_modele, questions:[{numero, valeur_affichee, unite, etapes, reponse_modele}] }, bareme, valeurs, donnees }` — un seul `tirerValeurs` (10 essais comme `instancier`) ; `enonce` = contexte + les 4 questions (« Question N. … ») pour l'enseignant, l'IA, le rapport ; `contexte` seul pour l'écran étudiant.
- Barème : `{id:'donnees', label:'Choix des données', points:40, nature:'element', surlignage:true, attendu}` puis, question N calcul : `criteresReponseUnique(90, corrigeQ, true)` avec `id 'qN_'+id`, `label 'QN — '+label`, `bloc 'qN'` ; question rédigée : ses éléments ramenés à 90 (même préfixe, même `bloc`).
- `valider(ex, calc)` : pour un dossier, exactement 4 questions, contexte non vide, chaque `resultat` défini parmi variables/données, éléments non vides pour une rédigée, et `assemblerDossier` calculable sur `combinaisonsAControler(ex)`.
- `libelleAttribution(a)` : `a.dossier` → `'Dossier — ' + a.titre`.

- [ ] Tests (échouent d'abord) : `estDossier` ; `valider` refuse 3 questions et accepte le dossier d'exemple ; `assemblerDossier` : 4 blocs `q1..q4`, somme des points = 400, chaque critère `qN_*` a `bloc 'qN'`, un seul critère `surlignage`, les valeurs de Q2 utilisent les mêmes `valeurs` que Q1 ; `libelleAttribution({dossier:true,titre:'X'})` = `'Dossier — X'`.
- [ ] Implémenter, `node scripts/test-devoir-engine.js` vert, commit.

### Task 2: serveur — séance, tirage, remplacement, IA

**Files:** `functions/src/tirage.ts`, `session.ts`, `antitriche.ts`, `correction.ts`, `ia.ts` ; tests `scripts/test-devoir-fonctions.js` (suite `suiteDossiers`), `scripts/test-devoir-ia.js`.

**Interfaces:**
- `construireAttributionDossier(ex, remplace: string|null, rang: number): Attribution` — publique `{id, rang, statut:'active', dossier:true, titre, enonce, contexte, questions, blocs, medias, remplace, surlignage_note:true}` ; privée `{exercice_id: ex.id, dossier:true, titre, chapitre, type:'dossier', valeurs, donnees, corrige, bareme}`.
- `tirerAttributions(exercices, dejaFaits, n, unique, premierRang = 1)` ; `n = 0` → `[]`.
- `createSession` : `dossier_ids: string[]` (dossiers actifs et valides, sinon erreur qui les nomme) → `session.dossiers = { ids, nb: 1 }` ou `null` ; `exercices_par_etudiant` de 0 à 10, 0 refusé sans dossier ; chapitres des questions de cours = chapitres des exercices ∪ des dossiers ; un dossier passé dans `exercice_ids` est refusé (comme une question de cours).
- `demarrerCopie` / `demarrerSalleAttente` : dossier tiré (`choisirExercices(dossiers, dejaFaits, [], 1)`), rang 1, exercices courts rangs 2…, cours en tête.
- `remplacerDans` : `cible.dossier` → autre dossier de `cand.dossiers` absent de la copie, jamais vu d'abord, sinon le même avec d'autres valeurs.
- `Demande.dossier?: boolean` ; `CONSIGNE_DOSSIER` ajoutée au message si `d.dossier` (report d'erreur, critères cherchés dans leur bloc, données lues dans les DT) ; `correction.ts` pose `demande.dossier = true` quand `pa.dossier`.
- [ ] Tests IA : consigne présente pour un dossier, absente sinon. Tests fonctions : séance avec dossier (copie = cours + dossier + n exercices, rangs), n = 0, remplacement d'un dossier, séance sans dossier inchangée.
- [ ] `npm run build` (functions), tests verts, commit.

### Task 3: écran étudiant

**Files:** `js/devoir/devoirEleve.js`, `css/styles.css`.
- Onglet libellé via `libelleAttribution` ; attribution `dossier` : `contexte` en tête (`.de-dossier-contexte`), puis pour chaque question `.de-dossier-question` (« Question N » + énoncé) suivie de **son** bloc (même éditeur texte + équations que le bloc unique d'une évaluation). Surligneur sur contexte et questions.
- [ ] Vérifié par l'e2e de la Task 5.

### Task 4: panneau enseignant

**Files:** `js/devoir/devoirSessions.js`, `js/devoir/devoirAdmin.js`.
- Création : section « Dossier d'examen » listant les dossiers actifs des chapitres de la banque (cases à cocher, durée indicative), « 1 dossier tiré par étudiant parmi N » ; `dossier_ids` envoyé ; « exercices par étudiant » accepte 0 si au moins un dossier coché.
- Banque : genre « Dossier d'examen » dans le filtre ; `libelleType` → « Dossier d'examen » ; dossiers exclus de la liste des exercices courts (comme les questions de cours).
- [ ] Vérifié par l'e2e de la Task 5.

### Task 5: bout en bout, version, carte, déploiement

**Files:** `scripts/test-devoir-e2e.js` (`suiteDossier`, rubrique `dossier`), `index.html`, `devoir.html`, `CODEBASE_MAP.md`.
- [ ] e2e : création d'une évaluation avec un dossier (n = 1), l'étudiant voit « Dossier — … », 4 questions chacune suivie de sa zone, rend ; la copie privée a l'attribution `dossier` et 400 points de barème.
- [ ] v125 partout ; suites vertes : moteur, IA, `DEVOIR_E2E_SEULE=dossier,regles,cours,entrainement,td,selection,equation`.
- [ ] Commit, déployer les fonctions, pousser `main`, vérifier `?v=125` en ligne.

### Task 6: contenu chapitre 12 (dépôt BTS FED, en parallèle)

**Files:** `production/devoirs-en-ligne/_commun.js` (`dossier(o)`), `chapitre-12-dossiers.js` → `.json`.
- `dossier(o)` : `o = { id, titre, tags, duree, contexte, parametres, donnees, questions: [{ calcul: { enonce, resultat, unite, etapes, modele? } } | { redige: { enonce, elements: [[intitulé, poids, attendu]], modele } }], source }` → format de la Task 1 (éléments ramenés à 90 par `elements(liste, 90)`).
- 3 dossiers niveau U41, 4 questions liées chacun, d'après le fascicule du ch. 12 (pas d'annale U41) ; DT en tableaux HTML ; contrôlés par `Moteur.valider` puis importés (`importer.js`).

### Task 7 (après le 18/12) : entraînement, contrôles de banque, chapitres 06 → 16

- Entraînement : un dossier ajouté à la liste se tire et se corrige (corrigé détaillé par question) ; `verifier-corriges.js` / `devoir-verifier-lot.js` étendus aux dossiers ; puis 3 dossiers par chapitre de 06 à 16.
