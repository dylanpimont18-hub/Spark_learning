# Règles anti-triche par devoir, pré-correction groupée — plan

> Exécution : en ligne dans la session (Dylan : « implémente, commit et push »).

**Goal :** chaque évaluation porte ses règles anti-triche (sorties, collage, copie de l'énoncé),
modifiables en direct ; « Dupliquer » ; compteur et « Tout pré-corriger ».

**Architecture :** un moteur pur `js/devoir/devoirAntitriche.js` (normalisation, modèles, phrases)
partagé navigateur / Cloud Functions (copié dans `functions/vendor/`). Le serveur applique la règle
de la copie ; le navigateur n'en est que l'affichage.

**Spec :** `docs/superpowers/specs/2026-12-04-regles-devoir-design.md`

## Global Constraints
- Aucune mention de l'IA ni du coefficient dans un écran étudiant.
- Copie ou session sans `regles` = comportement actuel (interdites, 2 s, 2, collage bloqué, énoncé permis).
- TD inchangés. Vanilla JS sans build côté navigateur ; numéro de cache 102 → 103.

## Review Focus
- Règles modifiées pendant une absence en cours (passage à `libres` / `notees`) : l'absence en cours se solde sans incident.
- Ancienne copie sans `regles` pendant le déploiement : défauts.
- Saisie d'un nombre dans le tableau de bord pendant qu'arrivent des brouillons : focus conservé.
- Collage permis dans une équation (MathLive) comme dans un texte.
- Pré-correction groupée : une copie en échec n'arrête pas les suivantes (sauf quota/droits).

### Task 1 : moteur `devoirAntitriche.js`
- Create `js/devoir/devoirAntitriche.js` (global `DevoirAntitriche` + `module.exports`) :
  `DEFAUTS`, `MODELES {strict, cours, entrainement}`, `normaliser(r)`, `deCopie(copie)`,
  `modeleDe(r)`, `phrasesEtudiant(r)`, `resume(r)`.
- `functions/copier-moteur.js` copie aussi ce fichier.
- Test `scripts/test-devoir-antitriche.js` : défauts, valeurs invalides ramenées, bornes 500–60 000 et
  0–5, compatibilité champs d'une ancienne copie, modèles, phrases sans « IA ».

### Task 2 : serveur
- `session.ts` : `createSession` lit `regles` (sinon anciens champs) ; session et copies portent
  `regles` + `delai_perte_focus_ms` / `quota_remplacements` cohérents ; `joinSession` renvoie
  `session.regles` ; action `regles` (évaluation brouillon/ouverte) : session + toutes ses copies.
- `antitriche.ts` : `libres` → focus ignoré ; `notees` → absence journalisée `effet: 'tolere'`,
  ni remplacement, ni verrou, ni message ; `collage: 'permis'` → collage ignoré.
- Tests émulateurs (`suiteRegles` dans `scripts/test-devoir-fonctions.js`).

### Task 3 : page étudiant
- `devoirEleve.js` : règles lues sur la copie ; sorties non signalées si `libres` ; collage permis ;
  énoncé protégé (copy/cut/menu contextuel, `user-select: none`) ; ligne des règles (attente, copie,
  confirmation du nom) mise à jour en direct.
- `devoirEditeurEquation.js` : `collage()` qui renvoie `false` laisse passer le collage.
- `devoir.html` charge `devoirAntitriche.js`.

### Task 4 : panneau enseignant
- `devoirSessions.js` : bloc « Règles de l'épreuve » (modèles + champs) à la création ; même bloc
  dans le tableau de bord, enregistré à chaque changement (`updateSession('regles')`), focus conservé ;
  sorties tolérées affichées ; « Dupliquer » ; résumé des règles sur la carte.
- `index.html` charge `devoirAntitriche.js`.

### Task 5 : compteur et « Tout pré-corriger »
- `devoirStore.js` : `trierACorriger(sessions, copies, prives)` (pure, exportée) + `listACorriger()`.
- `devoirAdmin.js` : bandeau sous les sous-onglets, bouton après confirmation, boucle
  `runPreCorrection`, avancement, bilan.
- Test `scripts/test-devoir-store.js`.

### Task 6 : documentation, cache, déploiement
- `CODEBASE_MAP.md`, cache 103, spec « validée ».
- Commit séparé de l'export Pronote resté en attente, puis commit de ce chantier.
- `firebase deploy --only functions:devoir`, push `main`, suivi du déploiement Hosting.
