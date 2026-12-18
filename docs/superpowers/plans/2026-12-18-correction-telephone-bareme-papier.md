# Correction sur téléphone et barème « papier » — plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal :** remplacer les points sur 100 par un barème « papier » noté au sélecteur (Oui / Partielle / Non, paliers), alléger la sortie de l'IA (« il a voulu dire » face à « attendu »), corriger au pouce sur iPhone même hors réseau, rendre un PDF par élève, et proposer une pré-correction « économique » (−50 %), le tout mis en ligne en une fois.

**Architecture :** un moteur pur (`js/devoir/devoirEngine.js`, copié dans `functions/vendor/`) porte le barème papier, le calcul des points depuis un choix et la note sur 20 ; le tirage fige ce barème dans chaque copie ; l'IA ne propose plus de points, seulement un statut par critère, et le serveur calcule. Les anciennes copies sont converties par un script admin. Le front garde la page ordinateur (adaptée) et gagne une page téléphone séparée avec file d'attente locale.

**Tech Stack :** vanilla JS sans build (navigateur), Cloud Functions TypeScript (codebase `devoir`), Firestore, `@anthropic-ai/sdk` ^1.14 (Messages + Message Batches), KaTeX, tests Node + Firebase Emulator Suite + Puppeteer.

**Spec :** `docs/superpowers/specs/2026-12-18-correction-telephone-bareme-papier-design.md` (à lire en entier avant toute tâche).

## Global Constraints

- Travail sur la branche `feat/correction-papier`, dans un worktree séparé (`C:\Users\Dylan\Desktop\Creation_site\Spark_learning-papier`) : une autre session peut utiliser le dossier principal. `node_modules` et `functions/node_modules` y sont des jonctions vers ceux du dossier principal ; **ne jamais** `git worktree remove --force` (supprimer d'abord les jonctions avec `cmd /c rmdir`).
- Pas de `export`/`import` dans `js/` ; globals `DevoirEngine`, `DevoirCorrection`… + `module.exports` pour les moteurs purs. Les moteurs sont copiés dans `functions/vendor/` par `npm run build` (jamais à la main).
- Couleurs : uniquement les variables CSS de `css/styles.css`. Aucune couleur en dur, mode sombre compris.
- Page enseignant : **jamais le mot « IA »** dans un texte affiché (vérifié par l'e2e de relecture). Libellés : « pré-correction », « proposé », « il a voulu dire ».
- Décimales à la française dans tout texte affiché (`DevoirOutils` / `fr` existants).
- Barème papier (valeurs exactes) : calcul `methode 2 · calcul 1 · resultat 1 · unite 1` (5 pts) ; élément rédigé 1 pt ; question de cours 1 pt (3 questions) ; « Choix des données » 1 pt **dans les dossiers seulement** ; dossier plafonné à **6** ; Oui = tout, Partielle = moitié, Non/absent = 0 ; paliers Tout 1 · ¾ 0,75 · ½ 0,5 · 0 ; note du devoir = somme des exercices (dossier ramené sur 6) ramenée sur 20, arrondie au demi-point (`ARRONDI_NOTE = 0.5`, inchangé).
- TD (`type: 'td'`) : **aucun changement** de barème, de prompt (`PROMPT_SYSTEME_TD`, `VERSION_PROMPT_TD`), de schéma de sortie ni d'écran (`DevoirCorrectionTd`).
- Une copie (`devoir_copies`, réponses, énoncé) n'est **jamais** écrite par la conversion.
- Suppression définitive côté enseignant : taper « supprimer [nom] » (`_confirmerSuppression`).
- Une seule suite d'émulateurs à la fois ; Revit occupe le port 8080 : e2e via port 8085 temporaire, jamais commité (voir mémoire `reference_revit_port_8080_e2e`).
- Cache-busting : toutes les balises locales de `index.html` et `devoir.html` passent de `?v=126` à `?v=127` (tâche 10).
- Commits fréquents, messages en français, terminés par `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **Copie tirée avant la mise en ligne, encore ouverte ou à corriger** (entraînement en cours, devoir rendu non corrigé) : après conversion, elle se corrige au nouveau barème sans erreur et sans « critère inconnu » ; testé tâche 5 (conversion) et tâche 4 (`saveCorrection` sur fiche convertie).
2. **Coupure réseau au milieu d'une copie sur téléphone, puis page rechargée** : aucun choix perdu, l'indicateur dit « Enregistré sur le téléphone » puis « Envoyé » ; une validation demandée hors ligne part au retour du réseau, après les choix ; testé tâche 8 (pur + e2e `setOfflineMode`).
3. **Exercice à barème propre** (lecture de diagramme, blocs non standards) et **exercice mixte** (calcul + conclusion rédigée) : barème papier cohérent (points > 0, demi-points) ; testé tâche 1.
4. **Sortie IA hors échelle** (statut « trois_quarts » sur un critère Oui/Non, critère manquant, `a_voulu_dire` absent) : nouvel essai puis « erreur de pré-correction », jamais de points inventés ; testé tâche 3.
5. **Lot « économique » jamais terminé ou en erreur** (lot expiré, résultat `errored`, sortie invalide) : la fiche repasse en pré-correction immédiate, la copie ne reste pas bloquée « en lot » ; testé tâche 6.

---

### Task 1 : moteur du barème papier

**Files :**
- Modify : `js/devoir/devoirEngine.js` (constantes, nouvelles fonctions, `COURS`, texte d'intro des questions de cours, exports)
- Test : `scripts/test-devoir-engine.js`

**Interfaces :**
- Produces (exports de `DevoirEngine`) :
  - `PAPIER = { calcul: { methode: 2, calcul: 1, resultat: 1, unite: 1 }, element: 1, question_cours: 1, donnees_dossier: 1, plafond_dossier: 6 }`
  - `ECHELLES = { oui_non: ['valide', 'partiel', 'invalide', 'absent'], paliers: ['tout', 'trois_quarts', 'moitie', 'zero'] }`
  - `FRACTION_CHOIX = { valide: 1, partiel: 0.5, invalide: 0, absent: 0, tout: 1, trois_quarts: 0.75, moitie: 0.5, zero: 0 }`
  - `baremePapier(bareme: Critere[], o: { cours?: boolean, dossier?: boolean }) → { bareme: CriterePapier[], plafond: number | null }` où `CriterePapier = { id, label, points, echelle: 'oui_non' | 'paliers', nature?, attendu?, bloc?, surlignage? }`
  - `pointsDuChoix(choix: string, critere: CriterePapier) → number` (arrondi au centième ; lève une `Error` en français si `choix` n'est pas dans `ECHELLES[critere.echelle]`)
  - `choixDepuisFraction(fraction: number, echelle: string, absent?: boolean) → string`
  - `noteSur20Papier(lignes: { points: number, max: number, plafond?: number | null }[], pas?: number) → number`
  - `estBaremePapier(bareme) → boolean` (vrai si tous les critères ont `echelle`)
  - `COURS.points` passe de 4 à **3**.

Règles de `baremePapier` (dans l'ordre) :
- Déjà papier (`estBaremePapier`) : rendu tel quel, `plafond = o.dossier ? 6 : null` (idempotent).
- Identifiant de démarche (`methode`, `calcul`, `resultat`, `unite`, ou `q<N>_methode`… dans un dossier) : points 2/1/1/1, `echelle: 'oui_non'`, `nature`/`attendu`/`bloc` gardés.
- `surlignage: true` (« Choix des données ») : gardé à 1 pt `oui_non` si `o.dossier`, **retiré** sinon.
- `o.cours` : les éléments sont regroupés par `bloc` → un critère par question : `id` = le bloc (`q1`), `label` = `'Question ' + N`, `attendu` = les attendus des éléments joints par `'\n'` précédés de `'• '`, `points: 1`, `nature: 'element'`, `bloc`, `echelle: 'paliers'`.
- Autre critère `nature: 'element'` : 1 pt, `echelle: 'paliers'`.
- Critères restants (barème propre d'un exercice chiffré, blocs non standards) : ramenés sur 5 au prorata, chacun arrondi au demi-point, 0,5 au minimum, `echelle: 'oui_non'`.
- `plafond = o.dossier ? PAPIER.plafond_dossier : null`.

`noteSur20Papier` : pour chaque ligne, si `plafond > 0` et `max > 0`, points ← `points × plafond / max`, max ← `plafond` ; note = `20 × Σpoints / Σmax`, arrondie à `pas` (0,5 par défaut) ; 0 si Σmax = 0.

`choixDepuisFraction` : `oui_non` → ≥ 0,999 `valide` ; ≤ 0,001 `absent` si `absent` sinon `invalide` ; sinon `partiel`. `paliers` → le plus proche de 1 / 0,75 / 0,5 / 0 (égalité : le plus haut).

- [ ] **Step 1 : écrire les tests qui échouent** (dans `scripts/test-devoir-engine.js`, au style des tests existants) :
  - calcul unique `[donnees 10, methode 35, calcul 15, resultat 15, unite 25]` → `[methode 2, calcul 1, resultat 1, unite 1]`, tous `oui_non`, `donnees` retiré, `plafond === null` ;
  - même barème avec `{ dossier: true }` et ids `q1_methode…`, plus `donnees` → `donnees` 1 pt gardé, `plafond === 6` ; somme d'un dossier de 4 calculs = 21 ;
  - cours : 3 blocs × 3 éléments → 3 critères `q1`,`q2`,`q3`, 1 pt, `paliers`, attendu contenant `'• '` ;
  - rédigé à 2 éléments (50/50) → 2 critères 1 pt `paliers` ;
  - mixte : démarche + 2 éléments → 2/1/1/1 + 1 + 1 ;
  - barème propre `[lecture 60, interpretation 40]` → `[3, 2]` ; `[a 90, b 10]` → `[4,5, 0,5]` ;
  - idempotence : `baremePapier(baremePapier(x).bareme)` identique ;
  - `pointsDuChoix('partiel', {points: 2, echelle: 'oui_non'}) === 1` ; `pointsDuChoix('trois_quarts', {points: 1, echelle: 'paliers'}) === 0.75` ; `pointsDuChoix('tout', {points: 2, echelle: 'oui_non'})` lève une erreur ;
  - `noteSur20Papier([{points:4,max:5},{points:5,max:5},{points:15.75,max:21,plafond:6},{points:2.25,max:3}]) === 16.5` (4 + 5 + 4,5 + 2,25 = 15,75 / 19 → 16,58 → 16,5) ;
  - `choixDepuisFraction(0.62, 'paliers') === 'moitie'` ; `(0.63,'paliers') === 'trois_quarts'` ; `(0, 'oui_non', true) === 'absent'`.
- [ ] **Step 2 :** `node scripts/test-devoir-engine.js` → les nouveaux tests échouent (fonctions absentes).
- [ ] **Step 3 :** implémenter dans `devoirEngine.js` ; `COURS.points = 3` ; texte de `assemblerQuestionsCours` : « Cette partie compte pour <strong>3 points</strong> dans la note du devoir. » ; ne pas toucher `noteSur20Ponderee` (lu encore par les anciennes fiches jusqu'à la conversion).
- [ ] **Step 4 :** `node scripts/test-devoir-engine.js` → tout vert (anciens tests compris ; adapter ceux qui figent `COURS.points === 4` ou le texte « 4 sur 20 »).
- [ ] **Step 5 :** commit `feat(devoir): barème papier dans le moteur (points ronds, choix, note sur 20)`.

### Task 2 : tirage au barème papier

**Files :**
- Modify : `functions/src/tirage.ts` (`construireAttribution`, `construireAttributionCours`, `construireAttributionDossier`)
- Modify : `js/devoir/devoirEleve.js` (textes « 4 sur 20 » de la salle d'attente et de l'onglet cours, s'il y en a : `grep -n "4 sur 20\|4 points" js/devoir/*.js`)
- Test : `scripts/test-devoir-fonctions.js`

**Interfaces :**
- Consumes : `DevoirEngine.baremePapier`, `aCritereDonnees`.
- Produces : partie privée d'une attribution : `bareme` (papier), `bareme_papier: true`, `plafond: 6 | null` ; partie publique : `surlignage_note` = `aCritereDonnees(bareme papier)` (donc vrai pour un dossier seulement).

- [ ] **Step 1 :** tests émulateur (au style de `test-devoir-fonctions.js`) : une évaluation tirée a des barèmes papier (calcul 5 pts, cours 3 critères, dossier `plafond: 6`), `bareme_papier === true` ; un exercice de calcul n'a plus `surlignage_note` ; un exercice d'entraînement tiré par `nextTrainingExercise` est papier ; un exercice de remplacement (anti-triche) aussi.
- [ ] **Step 2 :** `node scripts/devoir-emulateurs.js test fonctions` → ces tests échouent.
- [ ] **Step 3 :** dans les trois constructeurs, `const p = Moteur.baremePapier(v.bareme, { cours, dossier })` puis `bareme: p.bareme, bareme_papier: true, plafond: p.plafond` ; `surlignage_note` calculé sur `p.bareme`.
- [ ] **Step 4 :** suite fonctions verte (adapter les tests qui figent 100 points ou `surlignage_note` sur un calcul).
- [ ] **Step 5 :** commit `feat(devoir): le tirage fige le barème papier`.

### Task 3 : IA allégée (évaluations et entraînement)

**Files :**
- Modify : `functions/src/ia.ts`
- Modify : `scripts/lib/devoir-fausse-ia.js` (réponses au nouveau format pour les évaluations ; TD inchangé)
- Test : `scripts/test-devoir-ia.js`

**Interfaces :**
- Produces :
  - `VERSION_PROMPT = '2026-12-19.1'` (commentaire daté qui résume le changement) ;
  - `SCHEMA_SORTIE` (évaluation) = `{ attribution_id, criteres: [{ critere_id, statut, a_voulu_dire, justification, extrait_reponse, incertain }], confiance, alertes }`, `statut` ∈ union des deux échelles ;
  - `SCHEMA_SORTIE_TD` construit à partir d'une copie **figée** de l'ancien schéma (renommé `SCHEMA_SORTIE_ANCIEN`, non exporté) : sortie TD identique à aujourd'hui ;
  - `Critere` gagne `echelle?: 'oui_non' | 'paliers'` ;
  - `validerSortie(brut, d)` et `controler(o, d)` : branche TD = code actuel inchangé ; branche évaluation = nouvelles règles ;
  - sortie de `controler` (évaluation) : `{ attribution_id, note_proposee, note_max, criteres: [{ critere_id, label, points_obtenus, points_max, statut, echelle, a_voulu_dire, justification, extrait_reponse, incertain, nature?, surlignage?, bloc? }], confiance, alertes, ecarts, incertains, prioritaire }`.
- Consumes : `DevoirEngine.pointsDuChoix`, `ECHELLES` via `require('../vendor/devoirEngine.js')`.

Contenu exigé :
- `PROMPT_SYSTEME` réécrit : rôle (« comprendre ce que l'étudiant a voulu dire et le comparer à la réponse attendue ») ; statuts au lieu de points (échelle de chaque critère donnée dans le barème) ; garder règles 1 (lecture favorable + incertain), 3 (erreur reportée), 4, 7, 8, 9 en paliers, 10 (extrait mot pour mot, aucun « valide »/« tout » sur un élément sans passage cité), 11 (doute expliqué dans `justification`), 12 et 13 en statuts (unité où qu'elle soit, même lecture partout, une erreur ne coûte qu'une fois), 15 en statuts (résultat sans démarche : `resultat` seul), 16 (équations), 18 (données, dossier), 19 ; nouvelle règle : `a_voulu_dire` = une ligne, ce que l'étudiant a voulu dire pour ce critère, en texte lisible sans LaTeX, 150 caractères au plus (« rien » s'il n'a rien écrit) ; `justification` = une phrase. Retirer 5, 6, 14, 17 et toute mention de commentaire, axes, étapes, erreurs, écarts, `note_pour_enseignant`.
- `CONSIGNE_TON` supprimée (export et usage) ; `CONSIGNE_COURS` : un critère par question (`q1`…), son `attendu` liste les idées, paliers `tout`/`trois_quarts`/`moitie`/`zero` avec la règle « idée principale juste → au moins `trois_quarts` » ; `CONSIGNE_DOSSIER` : « signale-le dans la justification du critère » ; `CONSIGNE_DONNEES` : justification factuelle pour l'enseignant (plus de tutoiement).
- `construireMessage` (évaluation) : chaque ligne de barème porte `echelle` et `statuts_possibles` (la liste de l'échelle) au lieu de `points_max` ; pas de `CONSIGNE_TON`.
- `validerSortie` (évaluation) : `attribution_id` égal, `confiance` ∈ [0,1], `alertes` ⊂ `ALERTES`, chaque critère du barème présent une fois, `statut` dans l'échelle du critère (`echelle` absente → `oui_non`), `a_voulu_dire`/`justification`/`extrait_reponse` textes, `incertain` booléen.
- `controler` (évaluation) : points = `pointsDuChoix(statut, critère)` ; contrôles conservés : consigne glissée, citation absente de la copie → incertain, données sans passage → incertain, élément noté > 0 sans extrait → incertain, doutes ; `a_voulu_dire` borné à 300 caractères.
- `correctionReponseVide` : statut `absent` (oui_non) ou `zero` (paliers), `a_voulu_dire: 'rien'`, mêmes champs que `controler`.

- [ ] **Step 1 :** tests dans `test-devoir-ia.js` : `VERSION_PROMPT === '2026-12-19.1'` ; le prompt ne contient plus « axes de progression », « commentaire_pour_etudiant », « etapes », « ecarts_corrige » ; message d'évaluation sans consigne de ton, avec `statuts_possibles` ; message TD **identique** à aujourd'hui (comparer à une capture du texte actuel faite avant modification) ; sortie valide → points calculés (`partiel` sur `methode` = 1) ; `trois_quarts` sur un critère `oui_non` → invalide ; critère manquant → invalide ; `tout` sur un élément sans extrait → incertain ; réponse vide → `absent`/`zero` et note 0 ; schéma TD inchangé (`JSON.stringify` égal à la capture).
- [ ] **Step 2 :** `cd functions && npm test` → échecs attendus.
- [ ] **Step 3 :** implémenter ; mettre à jour la fausse IA : pour une évaluation, statut `valide` (ou `tout`) si le bloc du critère est rempli, `absent`/`zero` sinon, `a_voulu_dire` = début du bloc ; mots-clés de test conservés et adaptés (`IA_SOMME_FAUSSE` devient « statut hors échelle »).
- [ ] **Step 4 :** `cd functions && npm test` → vert.
- [ ] **Step 5 :** commit `feat(devoir): l'IA propose un statut par critère (« il a voulu dire »), plus de points ni de retour écrit`.

### Task 4 : correction côté serveur (fiches, choix, note)

**Files :**
- Modify : `functions/src/correction.ts`
- Test : `scripts/test-devoir-fonctions.js`

**Interfaces :**
- Consumes : tâche 1 (`pointsDuChoix`, `noteSur20Papier`, `ECHELLES`), tâche 3 (sortie de `controler`).
- Produces :
  - fiche d'évaluation : `base` gagne `bareme_papier: boolean`, `plafond: number | null` ; `finale.criteres[i]` gagne `echelle`, `choix` (statut proposé, puis celui de l'enseignant), `bloc?` ; `finale` d'une fiche papier n'a plus `commentaire_pour_etudiant`, `axes_progression`, `erreurs` ;
  - `finaleDepuis(proposition, bareme, td = false)` (TD : comportement actuel) ;
  - `saveCorrection` accepte, pour une fiche papier, `criteres: [{ critere_id, choix }]` (choix validé contre l'échelle, points recalculés) et `vue_le?: number` (millisecondes de `updated_at` vu par le client) ; renvoie en plus `conflit: true` si la fiche a changé depuis `vue_le` (la modification est quand même appliquée : la plus récente gagne) ; ignore `commentaire_pour_etudiant`/`axes_progression` pour une fiche papier ; chemin `points_obtenus` inchangé pour TD et anciennes fiches ;
  - `noteDesFiches(fiches)` : si une fiche est papier → `Moteur.noteSur20Papier` (avec `plafond`), sinon calcul actuel ; `validateCorrection` : `points`/`points_max` papier = sommes après plafond.
- [ ] **Step 1 :** tests émulateur : pré-correction d'une copie papier → fiches avec `choix` et points calculés ; `saveCorrection({criteres:[{critere_id:'unite', choix:'invalide'}]})` → points 0, note de l'exercice recalculée, historique de modification ; choix hors échelle → `invalid-argument` ; `vue_le` ancien → `conflit: true` ; validation d'une copie (calcul 4/5, dossier 15,75/21, cours 2,25/3) → note 15,5 (4 + 4,5 + 2,25 = 10,75 / 14 → 15,36 → 15,5) ; copie TD : comportement inchangé (tests TD existants verts).
- [ ] **Step 2 :** suite fonctions → échecs.
- [ ] **Step 3 :** implémenter.
- [ ] **Step 4 :** suite fonctions verte.
- [ ] **Step 5 :** commit `feat(devoir): fiches au barème papier — choix par critère, note sur 20 papier`.

### Task 5 : conversion des anciens devoirs

**Files :**
- Modify : `js/devoir/devoirEngine.js` (fonction pure de conversion) ; Test : `scripts/test-devoir-engine.js`
- Create : `scripts/devoir-convertir-papier.js` (admin ; prod par identifiants ADC, ou émulateur si `FIRESTORE_EMULATOR_HOST`)
- Test : `scripts/test-devoir-fonctions.js` (conversion dans l'émulateur)

**Interfaces :**
- Produces :
  - `DevoirEngine.convertirFinalePapier(finale, iaCriteres, baremeAncien, papier: { bareme, plafond }) → finale papier` (pure) : par critère papier, fraction = points obtenus / max des critères anciens correspondants (même id ; cours : somme des `qN_*` du bloc ; barème propre : même id) → `choixDepuisFraction` (absent si le critère IA ancien était `absent`) → points ; `note`, `note_max`, `plafond` ;
  - script : `node scripts/devoir-convertir-papier.js [--appliquer --sauvegarde-dans <dossier>] [--session <id>]` ; sans `--appliquer` : rapport seul (aucune écriture) ; avec : sauvegarde JSON complète des documents touchés d'abord (refus si le dossier n'existe pas), puis écritures ; idempotent (attribution déjà `bareme_papier` sautée).
- Écritures (jamais `devoir_copies`) : `devoir_copies_prive/{id}.attributions[a].bareme` ← papier, `.bareme_avant` ← ancien, `.bareme_papier = true`, `.plafond` ; `devoir_corrections/{a}` : `finale` ← convertie, `finale_avant_papier` ← ancienne, `bareme_papier`, `plafond` ; `devoir_copies_prive.correction` : `note_estimee` recalculée ; si `validee`, `note_finale` recalculée et `note_finale_avant_papier` gardée. Séances `td` ignorées.
- Rapport : une ligne par copie (séance, élève, note avant → après) + totaux, écrit en `.txt` et `.json` à côté de la sauvegarde.
- [ ] **Step 1 :** tests purs (cours 3 éléments 35/35/30 notés 35/0/30 → fraction 0,65 → `trois_quarts`… ; calcul 35/15/0/25 + données 10 → `valide`,`valide`,`absent`/`invalide`,`valide`, données retirées) et test émulateur (une copie d'évaluation rendue et pré-corrigée à l'ancien barème, une validée, une copie d'entraînement, une copie TD : après conversion, barèmes papier, fiches converties, notes recalculées, TD intact, `devoir_copies` identique octet pour octet, seconde exécution sans effet).
- [ ] **Step 2 :** échecs attendus.
- [ ] **Step 3 :** implémenter (le script réutilise le chemin ADC décrit dans `reference` : `GOOGLE_APPLICATION_CREDENTIALS`, `firebase-admin` résolu depuis `functions/node_modules`).
- [ ] **Step 4 :** tests verts.
- [ ] **Step 5 :** commit `feat(devoir): conversion des anciens devoirs au barème papier (script admin, sauvegarde d'abord)`.

### Task 6 : pré-correction « économique » (traitement groupé)

**Files :**
- Modify : `functions/src/ia.ts` (`paramsRequete`, `soumettreLot`, `lireLot`, coût au demi-tarif), `functions/src/correction.ts` (préparation d'une fiche extraite, écriture d'une proposition extraite, chemin « lot »), `functions/src/file.ts` (`balayer` relève les lots ; secret `CLE_IA` sur la fonction de balayage si absent), `functions/src/session.ts` (`createSession` : `pre_correction_mode`), `functions/src/commun.ts` (`COL.lots = 'devoir_lots'`)
- Modify : `js/devoir/devoirSessions.js` (choix « Pré-correction : rapide / économique » à la création d'une évaluation), `js/devoir/devoirCorrection.js` (état « en lot » d'une copie : « Pré-correction économique en cours »)
- Modify : `scripts/lib/devoir-fausse-ia.js` (`POST /v1/messages/batches`, `GET /v1/messages/batches/:id`, résultats JSONL)
- Test : `scripts/test-devoir-ia.js`, `scripts/test-devoir-fonctions.js`

**Interfaces :**
- Produces :
  - `paramsRequete(r: Reglages, d: Demande) → MessageCreateParams` (extrait d'`appelerModele`, qui l'utilise) ;
  - `soumettreLot(r: Reglages, demandes: Demande[]) → Promise<string>` (identifiant du lot ; `custom_id` = `attribution_id`) ;
  - `lireLot(r: Reglages, id: string) → Promise<{ termine: boolean; resultats: { custom_id: string; texte: string | null; erreur: string | null; appel: AppelIa | null }[] }>` ;
  - `appelIaDepuis(modele, reponse, requestId, o?: { lot?: boolean })` : coût × 0,5 si `lot` ;
  - séance : `pre_correction_mode: 'rapide' | 'economique'` (défaut `rapide` ; évaluations seulement ; entraînement toujours rapide) ;
  - `devoir_lots/{id}` : `{ batch_id, copie_id, session_id, attributions: string[], cree_a, etat: 'en_cours' }` ; partie privée : `pre_correction.etat = 'en_lot'`.
- Comportement : `preCorrigerCopie` d'une copie d'une séance `economique` (hors « Corriger à la main » et hors relance avec `immediat: true`) prépare les fiches comme aujourd'hui, écrit tout de suite les réponses vides, soumet le reste en un lot (une réservation d'appel par demande), puis rend la main. `balayer` (toutes les 5 min) lit chaque lot en cours : terminé → chaque résultat valide passe par `validerSortie`/`controler` et la même écriture de fiche que le chemin immédiat ; résultat en erreur, sortie invalide ou lot expiré → la fiche est refaite en appel immédiat (`preCorriger`) ; puis statut de copie, note estimée, `pre_correction.etat = 'faite'`, document de lot supprimé. Lot non terminé après 24 h → annulé (`batches.cancel`) et ses fiches refaites en immédiat.
- [ ] **Step 1 :** tests : `paramsRequete` identique à ce qu'envoie `appelerModele` ; coût d'un appel `lot` = moitié ; émulateur : séance économique → copie `en_lot`, puis balayage → fiches écrites, coût de séance au demi-tarif ; résultat `errored` → fiche refaite en immédiat ; séance rapide → comportement actuel.
- [ ] **Step 2 :** échecs attendus.
- [ ] **Step 3 :** implémenter (SDK : `client.messages.batches.create({ requests })`, `.retrieve(id)`, `.results(id)` itérable, `.cancel(id)`).
- [ ] **Step 4 :** suites IA et fonctions vertes.
- [ ] **Step 5 :** commit `feat(devoir): pré-correction économique par lot (−50 %), au choix par devoir`.

### Task 7 : page de correction ordinateur au barème papier

**Files :**
- Modify : `js/devoir/devoirCorrection.js`, `css/styles.css`
- Test : `scripts/test-devoir-correction.js`, `scripts/test-devoir-e2e.js` (parcours de relecture existant adapté)

**Interfaces :**
- Consumes : fiches de la tâche 4 ; `DevoirCopiePdf.ouvrir(donnees)` (tâche 9).
- Produces : `DevoirCorrection.libelleChoix(choix) → 'Oui' | 'Partielle' | 'Non' | 'Tout' | '¾' | '½' | '0'` (pure, testée) ; rendu d'une fiche papier : par critère, libellé et points (« 1 / 2 »), « Il a voulu dire : … » (`ia.criteres[i].a_voulu_dire`, absent sur une fiche convertie : ligne omise), « Attendu : … » (barème de la partie privée), sélecteur à boutons radio (`.dc-choix`, `role="radiogroup"`) pré-réglé sur `finale.criteres[i].choix`, « pourquoi » replié (`<details>` : justification + passage cité) ; total de l'exercice (« 4 / 5 » ; dossier « 15,5 / 21 → 4,4 / 6 ») ; **retirés** pour une fiche papier : écarts avec le corrigé, démarche, erreurs, commentaire, axes, remarque pour l'enseignant, boutons − / +. `_enregistrer` envoie `{ criteres: [{ critere_id, choix }], vue_le }`. Le bouton « Télécharger le rapport (PDF) » est remplacé par « Copie à rendre (PDF) » sur chaque copie validée (liste et fiche). Fiches TD et anciennes fiches non converties : rendu actuel.
- [ ] **Step 1 :** tests purs (`libelleChoix`, `ficheModifiee` avec `choix`) et e2e : une copie relue, un critère passé de Oui à Non, la note de l'exercice change, validation, « Copie à rendre (PDF) » présent ; aucune occurrence de « IA » dans la page (contrôle existant).
- [ ] **Step 2 :** échecs.
- [ ] **Step 3 :** implémenter.
- [ ] **Step 4 :** `node scripts/test-devoir-correction.js` et `DEVOIR_E2E_SEULE=mvp node scripts/devoir-emulateurs.js test e2e` verts.
- [ ] **Step 5 :** commit `feat(devoir): relecture ordinateur au sélecteur (barème papier), sans retour écrit`.

### Task 8 : page de correction téléphone

**Files :**
- Create : `js/devoir/devoirCorrectionMobile.js` (global `DevoirCorrectionMobile`)
- Modify : `js/devoir/devoirCorrection.js` (`ouvrir` délègue sur téléphone ; lien « Version ordinateur »), `css/styles.css` (classes `.dcm-*`, mode sombre par `@media (prefers-color-scheme: dark)` avec variables), `index.html` (balise du nouveau script, après `devoirCorrection.js`)
- Test : Create `scripts/test-devoir-correction-mobile.js` ; `scripts/test-devoir-e2e.js` (scénario `mobile`, sélection `DEVOIR_E2E_SEULE=mobile`)

**Interfaces :**
- Consumes : tâches 4 et 7 (fiches, `saveCorrection`, `validateCorrection`, `libelleChoix`), `DevoirEquation` (rendu KaTeX).
- Produces :
  - `estTelephone() → boolean` : `matchMedia('(max-width: 700px) and (pointer: coarse)')` et pas de préférence `sessionStorage['dc_version'] === 'ordinateur'` ;
  - `trier(criteresFinale, criteresIa) → { aVoir: [], surs: [] }` (pure) : à voir = `incertain`, choix `partiel`/`trois_quarts`/`moitie`, ou critère sans proposition ; ordre du barème conservé dans chaque groupe ;
  - `FileLocale` (pure sur un objet de stockage injecté, `localStorage` en vrai), clé `'spark_devoir_corr_' + copieId` : `noter(copieId, ficheId, critereId, choix, vueLe)`, `enAttente(copieId) → [{ ficheId, critereId, choix, vueLe, a }]`, `retirer(copieId, ficheId, critereIds)`, `demanderValidation(copieId)`, `validationDemandee(copieId) → boolean` ;
  - `recap(fiches, attributions) → { note20, exercices: [{ titre, note, max, plafond }], changes: number }` (pure, via `DevoirEngine.noteSur20Papier`) ;
  - `couperEquation(latex) → latex` (pure) : chaque `=` de premier niveau commence une nouvelle ligne (`\begin{aligned} … \\ = … \end{aligned}`), rien n'est coupé dans `{…}`.
- Écran (évaluations **et entraînement** : même navigation copie par copie, dans l'ordre de la liste de la page ordinateur, `_ordre`, groupes par étudiant compris ; toutes les copies et fiches du devoir sont déjà chargées par l'écoute existante : rien n'est demandé au réseau pour passer d'une copie à l'autre ; pas de service worker, spec §10) : une copie à la fois, exercices en défilement continu, dossier d'un bloc ; réponse de l'élève en haut (équations coupées) ; critères « à voir » ouverts, « sûrs » repliés sur une ligne (« ✓ Formule ✓ A.N. ») dépliable ; barre fixe en bas : copie précédente · « Récap » · copie suivante ; indicateur « Enregistré sur le téléphone » / « Envoyé » / « Hors connexion » ; écran récap (note sur 20, notes des exercices, nombre de critères changés, « Valider et copie suivante » en gros) ; jamais de validation sans être passé par la copie ; envoi : chaque choix → `FileLocale.noter` → `saveCorrection` si en ligne → `retirer` ; événement `online` → envoi de la file puis de la validation demandée ; bandeau si `conflit`.
- [ ] **Step 1 :** tests purs (`trier`, `FileLocale` avec un faux stockage : noter, recharger, retirer ; `recap` ; `couperEquation('\\Phi=U\\cdot S=0{,}35\\times 42')` coupe deux fois, `'\\frac{a=b}{c}'` ne coupe pas) ; e2e `mobile` : viewport 390×844 tactile, la page téléphone s'ouvre, un critère passé à Non, `page.setOfflineMode(true)`, un second changement (« Enregistré sur le téléphone »), rechargement de la page, le choix est toujours là, `setOfflineMode(false)` → « Envoyé » et la fiche en base a les deux changements ; récap puis validation ; aucune occurrence de « IA ».
- [ ] **Step 2 :** échecs.
- [ ] **Step 3 :** implémenter.
- [ ] **Step 4 :** `node scripts/test-devoir-correction-mobile.js` et `DEVOIR_E2E_SEULE=mobile node scripts/devoir-emulateurs.js test e2e` verts.
- [ ] **Step 5 :** commit `feat(devoir): correction au pouce sur téléphone, hors connexion comprise`.

### Task 9 : PDF par élève (remplace le rapport)

**Files :**
- Create : `js/devoir/devoirCopiePdf.js` (global `DevoirCopiePdf`) ; Create : `scripts/test-devoir-copie-pdf.js`
- Delete : `js/devoir/devoirRapport.js`, `scripts/test-devoir-rapport.js` (et leurs balises / appels : `grep -rn "DevoirRapport\|devoirRapport" js index.html devoir.html scripts`)
- Modify : `index.html` (balise), `js/devoir/devoirCorrection.js` (bouton de la tâche 7)

**Interfaces :**
- Produces : `DevoirCopiePdf.construire({ session, classe, etudiant, copie, prive, fiches }) → string` (page HTML complète, pure) ; `DevoirCopiePdf.ouvrir(donnees)` (nouvelle fenêtre, impression lancée après chargement, comme l'ancien rapport ; sur iPhone : « Enregistrer en PDF ») ; `nomFichier(session, etudiant) → string` (« Devoir-Acoustique-appliquee-NOM-Prenom »).
- Contenu : charte des cours BTS FED reprise de `devoirRapport.js` (bandeau, logos `images/devoir/`, pied de page) ; en-tête nom, classe, devoir, date, note sur 20 ; par exercice (ordre de la copie, cours en tête) : énoncé de la variante de l'élève, sa réponse (équations rendues par KaTeX, jamais de LaTeX brut), critères ✓ / ½ / ✗ (paliers : ✓ / ¾ / ½ / ✗) avec points, total de l'exercice (dossier « → x / 6 »), puis le corrigé (`prive.attributions[a].corrige` : étapes, résultat, réponse modèle). Aucune mention de pré-correction. Copie non validée : bouton absent.
- [ ] **Step 1 :** tests purs : la page contient le nom, la note « 16,5 / 20 », les symboles, le corrigé, aucune balise `<script>` venue d'une réponse (réponse `<script>` échappée), pas de « $ » LaTeX brut.
- [ ] **Step 2 :** échec.
- [ ] **Step 3 :** implémenter, supprimer l'ancien rapport.
- [ ] **Step 4 :** `node scripts/test-devoir-copie-pdf.js` vert ; `node scripts/test-devoir-correction.js` vert.
- [ ] **Step 5 :** commit `feat(devoir): copie à rendre en PDF par élève (remplace le rapport)`.

### Task 10 : retraits, textes, carte du code, version

**Files :**
- Modify : `js/devoir/devoirSuivi.js` (retirer `notePronote`, `textePronote`, `csvPronote` et leur interface), `scripts/test-devoir-suivi.js` ; `js/devoir/devoirEntrainement.js` / `functions/src/entrainement.ts` (vérifier que `avisDonnees` rend `null` sans critère « données » et que l'encadré « Choix des données » ne s'affiche plus) ; `js/devoir/devoirConsignes.js` (rien à changer si le panneau lit l'origine du serveur : vérifier) ; `CODEBASE_MAP.md` (entrées touchées + nouveaux fichiers) ; `contenu.md` (nouveaux scripts) ; `CLAUDE.md` (ligne « Tests » du module devoir : nouveaux tests) ; `index.html`, `devoir.html` (`?v=126` → `?v=127` partout).
- [ ] **Step 1 :** `node scripts/test-devoir-suivi.js` adapté (plus de Pronote) ; `grep -rn "Pronote\|pronote" js/devoir` → seulement des commentaires historiques ou rien.
- [ ] **Step 2 :** retraits et textes faits ; `grep -rn "4 sur 20" js functions/src` → rien.
- [ ] **Step 3 :** `grep -c "?v=127" index.html devoir.html` = nombre de balises locales ; `grep -c "?v=126"` = 0.
- [ ] **Step 4 :** suite complète : `node scripts/test-devoir-engine.js`, `node scripts/test-devoir-correction.js`, `node scripts/test-devoir-correction-mobile.js`, `node scripts/test-devoir-copie-pdf.js`, `node scripts/test-devoir-suivi.js`, `node scripts/test-devoir-entrainement.js`, `node scripts/test-devoir-rang.js`, `node scripts/test-devoir-td.js`, `node scripts/check-decimal-notation.js`, `cd functions && npm test`, `node scripts/devoir-emulateurs.js test fonctions`, `node scripts/devoir-emulateurs.js test e2e` (toutes rubriques, port 8085 si Revit) → tout vert.
- [ ] **Step 5 :** commit `chore(devoir): Pronote et rapport retirés, textes du barème papier, v127, carte du code`.

### Task 11 : mise en ligne (fait par le coordinateur, pas par un sous-agent)

- [ ] Revue de toute la branche (sous-agent relecteur sur le modèle le plus capable).
- [ ] Fusion de `feat/correction-papier` dans `main` (le dossier principal : `git status` propre, `git pull` d'abord ; vérifier qu'aucune autre session n'a de travail en cours dessus).
- [ ] Sauvegarde prod complète des collections `devoir_sessions`, `devoir_copies`, `devoir_copies_prive`, `devoir_corrections`, `devoir_config` dans `C:\Users\Dylan\Documents\Spark-sauvegardes-devoirs\2026-12-19_avant-bareme-papier\`.
- [ ] `firebase deploy --only functions:devoir`.
- [ ] Consignes personnalisées de Dylan (`devoir_config/consignes_correction.evaluation`) réécrites au nouveau format (ses règles gardées : lecture favorable, unités où qu'elles soient, etc. ; sortie décrite comme le nouveau schéma), `base_version = '2026-12-19.1'`, ancienne version dans l'historique.
- [ ] `node scripts/devoir-convertir-papier.js` (rapport) puis `--appliquer --sauvegarde-dans <dossier>` ; relire le rapport.
- [ ] `git push origin main` ; attendre le déploiement GitHub Actions ; vérifier en ligne `devoirCorrection.js?v=127` et `devoirCorrectionMobile.js?v=127`.
- [ ] FED2 « Acoustique appliquée » (séance `izOCwSZS9vL5hWoOnvSc`) : relance forcée (file `devoir_file`, `forcer: true`) ; comparer les choix de l'IA aux choix convertis (`finale_avant_papier`) et le coût par copie ; rapport pour Dylan. C'est l'essai de comparaison du §9 de la spec, fait en vrai sur un devoir non validé que les élèves ne voient pas.
- [ ] Mémoire et `CODEBASE_MAP.md` à jour ; worktree retiré proprement (jonctions d'abord).
