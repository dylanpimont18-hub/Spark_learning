# Rubrique « TD » de l'espace Devoirs — plan de mise en œuvre

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Les 10 TD Revit de la série ERP-W se passent sur Spark Learning (minuteur de 3 h lancé par l'étudiant, réponses + justifications + captures), sont pré-corrigés (comparaison automatique + IA) avec une seule pénalité par erreur, validés par l'enseignant puis publiés avec le corrigé.

**Architecture:** On étend le module devoir existant : une session de `type: 'td'` porte un TD importé ; chaque **partie** du TD (A, B… puis chaque exercice) devient une *attribution* de la copie, ce qui réutilise tel quel le brouillon, le rendu, les fiches de correction et la validation. Le sujet est extrait des sources Typst par l'export HTML de Typst 0.15 (mode `web` des macros), les réponses attendues par `typst query`. Un module pur `js/devoir/devoirTd.js` (navigateur + Node, copié dans `functions/vendor/` comme `devoirEngine.js`) porte la comparaison des trous, la construction des attributions, le dédoublonnage des erreurs et la note.

**Tech Stack:** Typst 0.15 (`--features html`), Node (scripts sans dépendance), Cloud Functions TypeScript (codebase `devoir`), Firestore, **Firebase Storage** (nouveau), API Anthropic (vision), front vanilla JS.

**Spec:** `docs/superpowers/specs/2026-11-29-devoirs-td-design.md`

## Global Constraints

- Front sans build ni `import`/`export` dans `js/devoir/` ; `devoirTd.js` s'exporte par `if (typeof module !== 'undefined') module.exports = DevoirTd;` comme `devoirEngine.js`.
- Couleurs uniquement par variables CSS de `css/styles.css` ; styles TD préfixés `.dv-td-`.
- Incrémenter `?v=N` sur **toutes** les balises locales de `index.html` et `devoir.html` dans la tâche qui touche `js/` ou `css/`.
- Le serveur décide de tout ce qui compte (début, fin, rendu, notes, dépôt des captures) ; le navigateur de l'étudiant ne reçoit **jamais** une réponse attendue, un barème ou une note avant publication.
- Rien de visible pour l'étudiant avant `publishFeedback` (ni juste/faux, ni note, ni corrigé).
- Durée par défaut d'un TD : **180 minutes**, réglable de 30 à 480 à l'ouverture.
- Barème par défaut (réglable dans le lot) : trou court **1 pt**, zone libre **2 pts**, capture **2 pts**, justification d'étape **1 pt**. Note sur 20 arrondie au 0,5 ; parties « (bonus) » : points ajoutés au numérateur seulement, note plafonnée à 20.
- Une justification **par étape** (et une par exercice), jamais par trou.
- Aucun anti-triche sur une copie de TD (perte de focus et collage sans effet).
- Captures : JPEG/PNG/WebP, réduites dans le navigateur à **1 600 px** de large au plus (JPEG qualité 0,85), **4 Mo** décodés au plus côté serveur.
- Vouvoiement dans tous les textes étudiants, comme les énoncés.
- Les 113 tests existants restent verts : `node scripts/devoir-emulateurs.js test` et `node scripts/test-devoir-engine.js`.
- Deux dépôts : les macros et sujets Typst sont dans `C:\Users\Dylan\Desktop\Enseignement\BTS FED` (dépôt git séparé, à commiter là) ; tout le reste dans Spark_learning, sur une branche `devoir-td` (pas sur `main`).

## Review Focus

1. **Coupure en plein TD** (onglet fermé, poste planté) : le minuteur continue côté serveur ; à la reconnexion, la même copie revient avec ses réponses et ses captures. → test `td : reconnexion après fermeture garde réponses et captures` (Task 5).
2. **Capture inadaptée** (HEIC de téléphone, PDF, PNG 4K de 9 Mo) : refus clair, rien d'enregistré ; une grande image valide est réduite avant envoi. → tests `uploadCapture refuse un type ou une taille hors limite` (Task 6) et `reduireImage ramène une image 3840 px à 1600 px` (Task 7).
3. **Perte de focus ou collage pendant un TD** : aucune invalidation, aucun remplacement. → test `td : logEvent focus_perdu ne touche pas la copie` (Task 5).
4. **Fuite du corrigé** : aucune valeur attendue dans le lot public, dans `devoir_copies/*` ni dans le HTML de l'énoncé. → tests `lot public sans réponses attendues` (Task 2) et `td : la copie ne contient ni corrige ni bareme` (Task 5).
5. **Correction modifiée après publication** : l'étudiant ne doit pas voir une note périmée sans que l'enseignant le sache. → test `publication : saveCorrection après publication marque le retour obsolète` (Task 11).

---

### Task 1: Macros Typst en mode `web` (dépôt BTS FED)

**Files:**
- Modify: `outils/template/fiche-template.typ` (`trou` l. ~297, `lignes-vides` l. ~317, `fiche-setup` l. ~50)
- Modify: `projets/td-revit/_td-revit-style.typ` (`etape`, `capture`, `pas`, `controle`) + nouvelle macro `ecran`
- Modify: les 10 `projets/td-revit/serie-erp-w/TD*-contenu.typ` (définition de `T` seulement)
- Create: `outils/scripts/verifier-pdf-inchanges.sh`

**Interfaces:**
- Produces (lu par Task 2) :
  - `trou(mode, reponse, largeur: …, cle: none, depend: ())` et `lignes-vides(mode, reponse, n: 3)` émettent dans **tous** les modes `#metadata((id, type, attendu, cle, depend))<sl-champ>` ; `id` = `"c" + str(n)` par le compteur `counter("sl-champ")` (`type: "court"` ou `"long"`).
  - `ecran(consigne)` émet `#metadata((id: "k" + str(n), type: "capture", consigne: consigne))<sl-champ>` (compteur `counter("sl-capture")`) ; en PDF, encadré « Capture à déposer sur Spark Learning : … ».
  - En mode `"web"` (cible HTML) : trou → `<input class="sl-champ" data-bloc="cN">`, lignes-vides → `<textarea class="sl-champ" data-bloc="cN">`, ecran → `<div class="sl-capture" data-bloc="kN">consigne</div>`, etape → `<section data-sl-etape="N"><h3>titre</h3>…</section>`, capture/pas → `<img src="{{MEDIA}}/<nom du fichier>">` (jamais de base64), `#autoevaluation`, `#carte-fichiers`, `#chaine-erpw` → rien.
  - Le mode `"web"` se comporte comme `"etudiant"` pour tout le reste (aucune réponse affichée).
  - `T(r, l: 3cm, ..opts) = trou(mode, r, largeur: l, ..opts)` dans chaque contenu.

- [ ] **Step 1: Figer les PDF actuels.** `verifier-pdf-inchanges.sh avant` compile les 20 PDF (étudiant + corrigé des 10 TD) dans un dossier temporaire et enregistre `pdftotext` de chacun. Run: `bash outils/scripts/verifier-pdf-inchanges.sh avant` → 20 fichiers `.txt`.
- [ ] **Step 2: Modifier les macros** comme décrit dans Interfaces (`target()` sous `context` pour choisir la sortie HTML).
- [ ] **Step 3: PDF inchangés.** Run: `bash outils/scripts/verifier-pdf-inchanges.sh apres` → `20/20 identiques` (diff vide sur le texte ; l'encadré `ecran` n'existe encore dans aucun sujet).
- [ ] **Step 4: Compte des champs.** Pour chaque TD, un fichier temporaire `#import "<contenu>": show-fiche` + `#show-fiche("web")`, puis `typst query --root . --features html <tmp> "<sl-champ>" --field value`. Expected : nombre de `type: "court"` = 60, 62, 24, 34, 48, 56, 63, 25, 57, 32 (TD01 → TD10) ; total `long` = 94.
- [ ] **Step 5: HTML web sans réponse.** `typst compile --root . --features html --format html <tmp TD01> td01.html` ; `grep -c "data-bloc=\"c" td01.html` = nombre de champs du TD01 ; `grep -c "base64" td01.html` = 0 ; `grep -c "63,47" td01.html` = 0.
- [ ] **Step 6: Commit (dépôt BTS FED)** `git commit -m "feat(td-revit) : mode web des macros pour Spark Learning"`.

### Task 2: Extraction d'un TD en lot JSON (Spark_learning)

**Files:**
- Create: `scripts/lib/devoir-td-extract.js`
- Create: `scripts/build-devoir-td.js`
- Create: `scripts/test-devoir-td-extract.js`, `scripts/fixtures/devoir-td/mini.html`, `scripts/fixtures/devoir-td/mini-champs.json`

**Interfaces:**
- Consumes: sorties HTML + `typst query` de Task 1.
- Produces : lot `spark-devoir-td/1` (lu par Task 4 et l'import de Task 10) :
  ```
  { format:'spark-devoir-td/1', id:'erpw-td01', serie:'erpw', numero:1, titre, logiciel:'Revit 2026',
    duree_minutes:180, version:'<sha1 court du contenu.typ>',
    annexes:[{titre, html}],                       // Données du projet, Si ça ne marche pas, Glossaire
    parties:[{id:'A', titre, bonus:false, html,
              blocs:[{id:'c001'|'c045'|'k1'|'j8'|'jx1', type:'court'|'long'|'capture'|'justification', etape:8|null, label}]}],
    corrige:{ champs:{c001:{attendu:'3,60', cle:null, depend:[]}, k1:{consigne}}, pdf:'TD01-interface-vues-corrige.pdf',
              bareme_defaut:{court:1, long:2, capture:2, justification:1} } }
  ```
- `extraireTd({html, champs, meta}) -> lot` ; `decouperParties(html) -> [{id, titre, bonus, html}]` ; `ajouterJustifications(partie) -> partie` (après chaque `<section data-sl-etape>` qui contient ≥ 1 champ, insère `<textarea class="sl-justif" data-bloc="jN">` ; une `jxK` en fin de chaque exercice) ; `aplatirTexte(contenuTypst) -> string` (contenu de `typst query` → texte).
- CLI : `node scripts/build-devoir-td.js --source "<…>/serie-erp-w" [--td 1] [--sortie "<BTS FED>/production/devoirs-en-ligne/td"]` ; copie les images utilisées vers `media/devoir-td/erpw/` et remplace `{{MEDIA}}` par `/media/devoir-td/erpw`.

Règles de découpage : un titre de niveau 1 `X — …` (X = lettre) ouvre une partie `X` ; sous « Exercices », chaque titre « Exercice N — … » ouvre une partie `exN`, `bonus: true` si le titre contient « (bonus) » ; « Données du projet », « Si ça ne marche pas », « Glossaire » vont dans `annexes`.

- [ ] **Step 1: Tests sur la fixture** (`mini.html` : 2 parties, 1 étape avec 2 trous, 1 exercice bonus, une annexe ; `mini-champs.json` : sortie `typst query`).
  ```js
  test('découpe parties et annexes', () => { const lot = X.extraireTd(fixture);
    assert.deepStrictEqual(lot.parties.map(p => p.id), ['A', 'ex1']);
    assert.strictEqual(lot.parties[1].bonus, true);
    assert.deepStrictEqual(lot.annexes.map(a => a.titre), ['Données du projet']); });
  test('une justification par étape à champs', () => {
    assert.deepStrictEqual(lot.parties[0].blocs.map(b => b.id), ['c1', 'c2', 'j3']); });
  test('lot public sans réponses attendues', () => { const pub = JSON.stringify(Object.assign({}, lot, { corrige: undefined }));
    assert.ok(!pub.includes('3,60') && !pub.includes('ARRIÈRE')); });
  ```
- [ ] **Step 2: Run** `node scripts/test-devoir-td-extract.js` → FAIL (module absent).
- [ ] **Step 3: Implémenter** `devoir-td-extract.js` (découpage par expressions régulières sur les balises que Task 1 émet ; aucune dépendance npm) puis `build-devoir-td.js` (appels `typst compile`/`typst query` avec `--root` = dossier BTS FED, fichier temporaire supprimé en fin).
- [ ] **Step 4: Run** → PASS ; puis sur le vrai TD01 : `node scripts/build-devoir-td.js --source "…/serie-erp-w" --td 1` → `erpw-td01.json` ; ajouter au test un cas `réel TD01` (sauté si le dossier source est absent) : 60 blocs `court`, parties `A…F` + `ex1…ex3`, `JSON.stringify(lot sans corrige)` ne contient ni `63,47` ni `9,0490` ni `VOILE-BA-20`, taille publique < 300 000 octets.
- [ ] **Step 5: Commit** `feat(devoir-td) : extraction d'un TD Typst en lot JSON`.

### Task 3: Captures demandées et dépendances (contenu, dépôt BTS FED)

**Files:**
- Create: `projets/td-revit/serie-erp-w/CAPTURES-SPARK.md` (proposition TD par TD)
- Modify: les 10 `TD*-contenu.typ` (ajout de `#ecran[…]` et de `cle:`/`depend:` sur les trous de calcul chaînés)

- [ ] **Step 1: Proposer** dans `CAPTURES-SPARK.md`, pour chaque TD, 2 à 4 captures placées aux `#controle` de fin de partie et dans la partie « Modification » (consigne : ce qui doit être visible et encadré en rouge), et la liste des trous dont la valeur sert à un calcul suivant (`cle`/`depend`).
- [ ] **Step 2: STOP — validation de Dylan.** Ne pas poursuivre tant que Dylan n'a pas validé la liste (il peut la modifier).
- [ ] **Step 3: Insérer** les `#ecran[…]` et `cle:`/`depend:` validés.
- [ ] **Step 4: Vérifier** : les 20 PDF compilent ; `typst query` de chaque TD donne le nombre de captures prévu ; chaque `depend` cite une `cle` existante (contrôle ajouté à `build-devoir-td.js`, qui échoue sinon). Regénérer les 10 lots.
- [ ] **Step 5: Commit (BTS FED)** `feat(td-revit) : captures Spark Learning et dépendances des trous`.

### Task 4: Moteur pur `DevoirTd`

**Files:**
- Create: `js/devoir/devoirTd.js`
- Create: `scripts/test-devoir-td.js`
- Modify: `functions/copier-moteur.js` (copie aussi `devoirTd.js` vers `functions/vendor/`)

**Interfaces:**
- Consumes: lot de Task 2.
- Produces :
  - `DevoirTd.validerLot(lot) -> string[]` (erreurs : format, ids uniques, chaque bloc a son entrée dans `corrige.champs` sauf justifications, `depend` connus).
  - `DevoirTd.attributionsTd(td, corrige) -> [{publique, privee}]`, une par partie. `publique = {rang, statut:'active', titre, enonce: partie.html, blocs:[{id, label, type, long?}], medias:[], remplace:null, partie, bonus}` (`long: true` pour `long` et `justification`) ; `privee = {exercice_id: td.id + '#' + partie.id, td_id, titre, chapitre:null, type:'td', valeurs:{}, donnees:{}, corrige:{<id>: attendu|consigne}, depend:{<id>: [ids amont]}, bonus, bareme:[{id, label, points, nature:'champ'|'long'|'capture'|'justification', attendu?}]}`. L'`id` d'attribution est fourni par l'appelant (serveur).
  - `DevoirTd.comparerChamp(attendu: string, reponse: string) -> 'juste'|'faux'|'a_voir'`.
  - `DevoirTd.corrigerAuto(privee, reponse: {[bloc]: string}) -> {decides: {[critereId]: {points_obtenus, statut, justification}}, a_voir: string[]}` : seuls les critères `champ` sont décidés ; un champ dont un `depend` amont est `faux` passe en `a_voir`.
  - `DevoirTd.cleErreur(etiquette) -> string` (minuscules, sans accents, espaces réduits).
  - `DevoirTd.dedoublonner(fiches) -> [{attribution_id, critere_id, etiquette, avant, apres}]` : fiches d'**une** copie triées par `rang` ; une erreur (`ia.erreurs[]` avec `critere_ids`) dont la clé est déjà apparue dans une fiche précédente rend à ses critères leurs points maximum, sauf si une autre erreur, nouvelle, porte sur le même critère.
  - `DevoirTd.noteTd(fiches) -> {note, points, points_max}` : fiches `compte_dans_note` ; `bonus` → points au numérateur seulement ; note = `min(20, arrondi au 0,5 de points/points_max × 20)`.

- [ ] **Step 1: Tests**
  ```js
  eq(T.comparerChamp('3,60', '3.6'), 'juste');            eq(T.comparerChamp('63,47 m²', '63,5'), 'juste');
  eq(T.comparerChamp('63,47 m²', '64'), 'faux');          eq(T.comparerChamp('12', '12 portes'), 'juste');
  eq(T.comparerChamp('12', '13'), 'faux');                eq(T.comparerChamp('ARRIÈRE (nord)', 'arriere'), 'juste');
  eq(T.comparerChamp('ARRIÈRE (nord)', 'Nord'), 'juste'); eq(T.comparerChamp('VOILE-BA-20', 'voile ba 20'), 'juste');
  eq(T.comparerChamp('sud', 'le sud'), 'juste');          eq(T.comparerChamp('9,05 m (Revit affiche 9,0490)', '9,049'), 'juste');
  eq(T.comparerChamp('3,00 m', '300 cm'), 'a_voir');      eq(T.comparerChamp('Filaire', 'mode fil de fer'), 'a_voir');
  eq(T.comparerChamp('12', ''), 'faux');
  // attributionsTd sur le lot fixture : 2 attributions, barème 1/1/1 pour c1,c2,j3, privée sans clé absente de la publique
  // corrigerAuto : c1 juste → 1 pt « valide » ; c2 dépend de c1 faux → a_voir
  // dedoublonner : « conversion d'unités » en A (c1) puis « Conversion d’unités » en B (c4) → B/c4 rendu à 1 pt
  // noteTd : 15/20 + bonus 3 pts sur une base de 20 → 18 ; 19 + bonus 4 → 20 (plafond)
  ```
  Tolérance numérique : écart relatif ≤ 0,5 % ; unité absente de la réponse acceptée ; unité différente → `a_voir`. Texte : égalité après normalisation (casse, accents, tirets/espaces, apostrophes, article initial le/la/les/l') avec une variante de l'attendu (texte sans parenthèses, contenu des parenthèses, morceaux séparés par « / » ou « ou ») → `juste` ; sinon `a_voir` (l'IA tranche). Seuls les nombres produisent `faux`, et la réponse vide.
- [ ] **Step 2: Run** `node scripts/test-devoir-td.js` → FAIL.
- [ ] **Step 3: Implémenter** `devoirTd.js`.
- [ ] **Step 4: Run** → PASS ; `npm --prefix functions run build` → `functions/vendor/devoirTd.js` présent.
- [ ] **Step 5: Commit** `feat(devoir-td) : moteur pur (comparaison, attributions, dédoublonnage, note)`.

### Task 5: Sessions et copies de TD (serveur)

**Files:**
- Create: `functions/src/td.ts`
- Modify: `functions/src/commun.ts` (`COL.td = 'devoir_td'`, `COL.tdCorriges = 'devoir_td_corriges'`, `COL.tdAcces = 'devoir_td_acces'`, `DEFAUTS.duree_td_minutes = 180`)
- Modify: `functions/src/session.ts` (`createSession`, `updateSession`, `joinSession`, `appliquerBrouillon`)
- Modify: `functions/src/antitriche.ts` (`logEvent`, `replaceAssignment` : sans effet si `copie.type === 'td'`)
- Modify: `functions/src/index.ts`, `firestore.rules`
- Test: `scripts/test-devoir-fonctions.js` (nouvelle `suiteTd`), `scripts/test-devoir-regles.js`, `scripts/lib/devoir-emulateur.js` (`semer()` ajoute le lot fixture `td-fixture` dans `devoir_td` / `devoir_td_corriges`)

**Interfaces:**
- Consumes: `DevoirTd.attributionsTd` (via `require('../vendor/devoirTd.js')`).
- Produces :
  - Classe : champ `code_td` (`'BTS1'`, `'BTS2'` ; majuscules, unique entre classes, 2 à 12 caractères `[A-Z0-9]`), saisi dans la fiche de la classe (Task 10).
  - `createSession({type:'td', td_id, classe_id, titre?, duree_minutes?})` : session `{type:'td', td:{id, titre, version}, exercice_ids:[], quota_remplacements:0, duree_minutes}`, ouverte **sans code aléatoire** ; titre par défaut = titre du TD. `joinSession` refuse une session TD.
  - `updateSession({action:'lancer'})` sur une session TD → `failed-precondition` « Un TD démarre quand l'étudiant clique sur Commencer. ».
  - `joinTdSpace({code, etudiant_id?})` (étudiant anonyme, mêmes limites de tentatives que `joinSession`, code comparé en majuscules) : sans `etudiant_id` → `{etape:'choix', classe_nom, etudiants:[{id, nom}]}` ; avec → `{etape:'tds', tds:[{session_id, titre, duree_minutes, etat:'a_faire'|'en_cours'|'rendu'|'corrige', copie_id?, fin?, sur_ce_poste: boolean}]}` pour les sessions TD ouvertes de la classe. Mauvais code → `not-found` « Code de classe inconnu. ».
  - `startTdCopy({session_id, etudiant_id}) -> {copie_id, statut:'connecte', fin: number}` : crée la copie `idCopie(session_id, etudiant_id)` avec `type:'td'` liée à l'uid appelant (refus `already-exists` si elle existe sur un autre uid : l'enseignant libère le nom), lit `devoir_td` + `devoir_td_corriges`, écrit attributions publiques/privées, `debut = maintenant`, `fin = debut + duree_minutes`, événement `depart`. Rappel sur la même copie et le même uid → renvoie la copie existante sans redémarrer le minuteur.
  - `extendTdCopy({copie_id, minutes: 1..240})` (enseignant) : recule `fin` d'une copie active.
  - `appliquerBrouillon` ignore toute valeur envoyée pour un bloc `type: 'capture'` (seul `uploadCapture` l'écrit).
  - Règles : `devoir_td`, `devoir_td_corriges` lecture/écriture admin ; `devoir_td_acces` lecture/écriture refusées à tout client.

- [ ] **Step 1: Tests (`suiteTd`)**
  - `td : lancer une session TD est refusé` ; `td : joinSession refuse une session TD`
  - `td : le code bts1 (minuscules) donne les noms de la classe, un code inconnu est refusé`
  - `td : la liste ne montre que les TD ouverts de la classe, avec l'état de la copie de l'étudiant`
  - `td : 180 min à partir du clic sur Commencer` (`fin - debut === 180*60000`, attributions = parties du fixture) ; `td : un second startTdCopy ne relance pas le minuteur`
  - `td : startTdCopy depuis un autre poste sur une copie commencée est refusé`
  - `td : deux étudiants qui commencent à 10 min d'écart ont des fins différentes`
  - `td : la copie ne contient ni corrige ni bareme` (aucune clé `corrige`, `bareme`, `depend` dans `devoir_copies/*` ; `JSON.stringify` sans `3,60`)
  - `td : un bloc capture envoyé par saveDraft est ignoré`
  - `td : reconnexion après fermeture garde réponses et captures` (même uid : même `copie_id`, `reponses` intactes)
  - `td : logEvent focus_perdu ne touche pas la copie` (aucune invalidation, `changements_utilises` inchangé)
  - `td : temps écoulé → rendue_auto ; extendTdCopy recule la fin`
  - règles : un étudiant anonyme ne lit ni `devoir_td` ni `devoir_td_corriges`.
- [ ] **Step 2: Run** `node scripts/devoir-emulateurs.js test fonctions` → les nouveaux tests échouent, les anciens passent.
- [ ] **Step 3: Implémenter.**
- [ ] **Step 4: Run** `node scripts/devoir-emulateurs.js test` → tout vert (anciens + nouveaux).
- [ ] **Step 5: Commit** `feat(devoir-td) : sessions TD, minuteur par copie, anti-triche désactivé`.

### Task 6: Dépôt des captures (Storage)

**Files:**
- Modify: `functions/src/td.ts` (`uploadCapture`), `functions/src/index.ts`
- Modify: `storage.rules`, `firebase.json` (`emulators.storage.port: 9199`)
- Modify: `scripts/lib/devoir-emulateur.js` (port storage, `lireFichier(chemin)`), `scripts/devoir-emulateurs.js` (démarre l'émulateur storage)
- Test: `scripts/test-devoir-fonctions.js`, `scripts/test-devoir-regles.js`

**Interfaces:**
- Produces :
  - `uploadCapture({copie_id, attribution_id, bloc_id, type_mime, base64}) -> {chemin, version}` : copie de l'appelant, active, dans le temps ; bloc de type `capture` ; `type_mime` ∈ `image/jpeg|png|webp` ; ≤ 4 Mo décodés ; écrit `devoir_td/<copie_id>/<attribution_id>_<bloc_id>.<ext>` avec métadonnée `uid`, puis le bloc vaut ce chemin dans `reponses` (même versionnage que `saveDraft`).
  - `storage.rules` : `devoir_td/{copie}/{fichier}` lecture si `request.auth.uid == resource.metadata.uid` ou admin (`firestore.get(/databases/(default)/documents/users/$(request.auth.uid)).data.role == 'admin'`), écriture refusée ; `devoir_td_corriges/{td}/{fichier}` écriture admin, lecture admin ou `firestore.exists(/databases/(default)/documents/devoir_td_acces/$(request.auth.uid + '_' + td))` ; tout le reste refusé.

- [ ] **Step 1: Tests** : `uploadCapture enregistre l'image et le chemin dans la copie` ; `uploadCapture refuse un type ou une taille hors limite` (`application/pdf`, `image/heic`, 5 Mo → `invalid-argument`, aucun fichier écrit) ; `uploadCapture refuse sur la copie d'un autre ou après la fin` ; règles : `l'étudiant lit sa capture, pas celle d'un autre` ; `aucun client n'écrit dans devoir_td/`.
- [ ] **Step 2: Run** `node scripts/devoir-emulateurs.js test` → nouveaux tests en échec.
- [ ] **Step 3: Implémenter** (SDK admin `getStorage().bucket()`).
- [ ] **Step 4: Run** → tout vert.
- [ ] **Step 5: Commit** `feat(devoir-td) : dépôt des captures par Cloud Function, règles Storage`.

### Task 7: Écran étudiant du TD

**Files:**
- Create: `js/devoir/devoirEleveTd.js`
- Modify: `js/devoir/devoirEleve.js` (aiguillage `copie.type === 'td'`, hook `_majBloc`, anti-triche coupé)
- Modify: `devoir.html` (`firebase-storage-compat.js` 10.12.2, `devoirEleveTd.js`, `?v=` +1 partout), `index.html` (`?v=` +1), `css/styles.css` (`.dv-td-*`)
- Test: `scripts/test-devoir-e2e.js` (scénario TD), `scripts/test-devoir-td.js` (fonction pure de réduction)

**Interfaces:**
- Consumes: `startTdCopy`, `saveDraft`, `uploadCapture`, `submitCopy`.
- Produces :
  - `DevoirEleve._majBloc(attId, blocId, valeur)` : met le brouillon à jour et programme l'envoi (même chemin que la saisie actuelle).
  - Premier écran de `devoir.html` : deux entrées, « Évaluation » (parcours actuel, code aléatoire) et « TD » (code de classe `BTS1`/`BTS2` → nom → liste des TD via `joinTdSpace`).
  - `DevoirEleveTd.ecranListe(tds)` : un TD par ligne avec son état ; « Reprendre » pour un TD en cours sur ce poste, « En cours sur un autre poste : demandez à votre enseignant » sinon.
  - `DevoirEleveTd.ecranDemarrage(td)` : « TD — <titre> », « Vous aurez 3 h. Le minuteur ne s'arrête pas, même si vous fermez la page. », bouton « Commencer le TD » → confirmation → `startTdCopy`.
  - `DevoirEleveTd.ecranComposition(copie, zone)` : sommaire des parties (état rempli/partiel), annexes repliables, énoncé de la partie avec les `[data-bloc]` branchés sur `_majBloc` ; zone capture : bouton fichier **et** collage d'image (`Ctrl+V` après `Win+Maj+S`), aperçu, « Remplacer » ; minuteur et « Rendre le TD » repris de l'écran existant.
  - `DevoirEleveTd.reduireImage(largeur, hauteur, max = 1600) -> {largeur, hauteur}` (pure, testée) + conversion canvas → JPEG 0,85.
  - Écran de fin TD : « TD rendu. Votre enseignant vous enverra la correction. » (aucune note).

- [ ] **Step 1: Tests** : `reduireImage ramène une image 3840 px à 1600 px` (`3840×2160 → 1600×900`, `1200×800` inchangé) ; e2e `td : commencer, remplir un trou, coller une capture, rendre` (Puppeteer, synchrone : pas d'observateur en arrière-plan) : après rendu, `devoir_copies` contient la valeur du trou et le chemin de la capture ; aucune bannière d'anti-triche n'apparaît après un changement d'onglet.
- [ ] **Step 2: Run** `node scripts/test-devoir-td.js` et `node scripts/devoir-emulateurs.js test e2e` → FAIL.
- [ ] **Step 3: Implémenter.**
- [ ] **Step 4: Run** → PASS ; `node scripts/devoir-emulateurs.js test` tout vert.
- [ ] **Step 5: Commit** `feat(devoir-td) : écran étudiant (démarrage, composition, captures)`.

### Task 8: Pré-correction d'une copie de TD

**Files:**
- Modify: `functions/src/ia.ts` (`PROMPT_SYSTEME_TD`, `SCHEMA_SORTIE_TD`, `Demande.mode?: 'td'`, `Demande.images?: {bloc_id, consigne, type_mime, base64}[]`, `construireContenu(d)`, `validerSortie` : `critere_ids` pour le mode TD)
- Modify: `functions/src/correction.ts` (branche `pa.type === 'td'` dans `runPreCorrection`, `finaleDepuis` garde toute `nature`)
- Modify: `scripts/lib/devoir-fausse-ia.js` (accepte un `content` en tableau : texte des blocs `text` concaténé ; `critere_ids` dans les erreurs du mode TD)
- Test: `scripts/test-devoir-ia.js`, `scripts/test-devoir-fonctions.js`

**Interfaces:**
- Consumes: `DevoirTd.corrigerAuto`, captures Storage (Task 6).
- Produces :
  - `construireContenu(d: Demande) -> string | ContentBlock[]` : sans image, le texte de `construireMessage(d)` ; avec images, `[texte, puis pour chaque capture {type:'text', text:'Capture <bloc_id> — consigne : …'} + {type:'image', source:{type:'base64', media_type, data}}]`. `appelerModele` envoie `construireContenu(d)` et `PROMPT_SYSTEME_TD` si `d.mode === 'td'`.
  - `PROMPT_SYSTEME_TD` reprend les règles 1 à 11 et 15 du prompt existant (sans 12 à 14, propres à la démarche de calcul), plus : justification = où et comment la valeur a été trouvée dans le logiciel, cohérente avec la réponse ; capture = l'élément demandé par la consigne est visible et encadré, qualité d'image et nom de fichier non notés, capture absente ou sans rapport → 0 ; chaque erreur liste les `critere_ids` qu'elle fait perdre ; valeur amont fausse correctement réutilisée → `propagee: true`, sans pénalité.
  - Branche TD de `runPreCorrection` : `corrigerAuto` → critères décidés ; `Demande` avec seulement les critères non décidés, les attendus correspondants, les valeurs amont saisies par l'étudiant pour les champs `a_voir` dépendants, les images des captures déposées ; aucun appel IA si aucun critère n'est à juger ; fusion auto + IA dans `finale` (l'objet `ia` garde la sortie brute) ; puis, une fois toutes les parties traitées, `DevoirTd.dedoublonner` appliqué à `finale` des fiches de la copie, consigné dans `fiche.dedoublonnage[]`.

- [ ] **Step 1: Tests** : IA pure — `construireContenu met chaque capture après son libellé`, `validerSortie TD refuse un critere_id d'erreur hors barème` ; émulateur — `td : trous justes et faux décidés sans IA` (journal de la fausse IA : aucun critère `champ` décidé dans la demande), `td : capture envoyée en image à l'IA`, `td : partie entièrement vide → aucune requête IA`, `td : même erreur en A et en C → pénalisée une fois` (la fausse IA renvoie l'étiquette fixée par le mot-clé `IA_ERREUR_UNITE` ; la fiche C retrouve ses points, `dedoublonnage` non vide).
- [ ] **Step 2: Run** `node scripts/devoir-emulateurs.js test ia` puis `test fonctions` → nouveaux tests en échec.
- [ ] **Step 3: Implémenter.**
- [ ] **Step 4: Run** `node scripts/devoir-emulateurs.js test` → tout vert.
- [ ] **Step 5: Commit** `feat(devoir-td) : pré-correction auto + IA (captures), une erreur une pénalité`.

### Task 9: Validation et note d'un TD

**Files:**
- Modify: `functions/src/correction.ts` (`validateCorrection` : note par `DevoirTd.noteTd` si `copie.type === 'td'`)
- Test: `scripts/test-devoir-fonctions.js`

**Interfaces:**
- Produces : `prive.correction = {statut:'validee', note_finale, note_sur:20, points, points_max}` calculé avec les bonus plafonnés ; les évaluations gardent `noteSur20`.

- [ ] **Step 1: Test** `td : la partie bonus s'ajoute sans dépasser 20`.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implémenter.** **Step 4: Run** `node scripts/devoir-emulateurs.js test` → tout vert.
- [ ] **Step 5: Commit** `feat(devoir-td) : note d'un TD avec bonus plafonné`.

### Task 10: Panneau enseignant — rubrique TD et correction

**Files:**
- Create: `js/devoir/devoirTdAdmin.js`, `js/devoir/devoirCorrectionTd.js`
- Modify: `js/devoir/devoirAdmin.js` (sous-onglets : Banque, Classes, **Évaluations** (l'actuel « Sessions »), **TD**, Suivi)
- Modify: `js/devoir/devoirSessions.js` (n'affiche pas les sessions `type: 'td'`), `js/devoir/devoirStore.js` (`saveClasse` garde `code_td`), `js/devoir/devoirCorrection.js` (délègue le rendu d'une fiche TD, bouton « Valider les copies sans point à voir »), `js/devoir/devoirStore.js` (`listTd()`, `saveLotTd(lot, fichierPdf)`)
- Modify: `index.html` (`firebase-storage-compat.js`, nouveaux scripts, `?v=` +1 partout), `css/styles.css`

**Interfaces:**
- Consumes: `createSession`, `updateSession`, `extendTdCopy`, `releaseName`, `runPreCorrection`, `saveCorrection`, `validateCorrection`, `DevoirTd.validerLot`.
- Produces :
  - `DevoirStore.saveLotTd(lot, fichierPdf) -> Promise` : refuse si `DevoirTd.validerLot` renvoie des erreurs ; écrit `devoir_td/<id>` (lot sans `corrige`), `devoir_td_corriges/<id>` (`corrige`), dépose le PDF dans `devoir_td_corriges/<id>/corrige.pdf`.
  - Fiche de classe (`DevoirAdmin._ouvrirClasse`) : champ « Code des TD » (`BTS1`, `BTS2`), unicité vérifiée à l'enregistrement.
  - `DevoirTdAdmin.render(zone)` : import (fichier lot + PDF du corrigé), liste des TD (titre, version, ouvert pour quelles classes), « Ouvrir pour une classe » (classe, durée 180 min) → rappel du code de la classe ; tableau de suivi d'une session TD : par étudiant pas commencé / en cours (temps restant) / rendu, actions « + 15 min », « Libérer le nom », « Fermer le TD », « Corriger ».
  - `DevoirCorrectionTd.htmlPartie(copie, attribution, privee, fiche) -> string` : énoncé de la partie où chaque `[data-bloc]` est remplacé par la réponse de l'étudiant (échappée) avec un badge auto juste / auto faux / IA / à voir et l'attendu ; justifications ; captures chargées par `firebase.storage().ref(chemin).getDownloadURL()`, agrandissables ; erreurs regroupées avec le lien « pénalisée une seule fois (déjà comptée en partie X) » et « Rétablir la pénalité » (passe par `saveCorrection`).
  - « Valider les copies sans point à voir » : `validateCorrection` sur chaque copie dont aucune fiche n'est `prioritaire` ni `erreur_ia`, après confirmation.

- [ ] **Step 1: Test e2e** `td : l'enseignant importe le lot, ouvre le TD, corrige et valide une copie` (Puppeteer synchrone, fixture `td-fixture`).
- [ ] **Step 2: Run** `node scripts/devoir-emulateurs.js test e2e` → FAIL.
- [ ] **Step 3: Implémenter.**
- [ ] **Step 4: Run** `node scripts/devoir-emulateurs.js test` → tout vert ; contrôle visuel dans l'émulateur (`node scripts/devoir-emulateurs.js` + `http://localhost:5055`) de l'écran de correction d'une partie avec capture.
- [ ] **Step 5: Commit** `feat(devoir-td) : rubrique TD du panneau, correction et validation groupée`.

### Task 11: Publication du retour

**Files:**
- Create: `functions/src/retour.ts` (`publishFeedback`), Modify: `functions/src/index.ts`, `functions/src/correction.ts` (`saveCorrection` : `retour_obsolete`)
- Modify: `js/devoir/devoirEleveTd.js` (écran retour), `js/devoir/devoirTdAdmin.js` (bouton « Publier les copies validées », badge « modifiée depuis la publication »), `devoir.html`/`index.html` (`?v=` +1)
- Test: `scripts/test-devoir-fonctions.js`, `scripts/test-devoir-regles.js`

**Interfaces:**
- Produces :
  - `publishFeedback({session_id}) -> {publiees, ignorees}` (enseignant) : pour chaque copie `validee`, écrit dans `devoir_copies/<id>` `retour = {note, note_sur:20, publie_a, parties:[{titre, points, max, bonus, commentaire}], erreurs:[{etiquette, description}], td_id}` et `devoir_td_acces/<uid>_<td_id> = {uid, td_id, copie_id}` ; republier remplace `retour` et efface `retour_obsolete`.
  - `saveCorrection` sur une copie déjà publiée : `prive.correction.retour_obsolete = true` (l'étudiant garde l'ancien retour jusqu'à la nouvelle publication).
  - Écran retour étudiant : note sur 20, commentaire par partie, erreurs relevées, lien « Télécharger le corrigé » (`firebase.storage().ref('devoir_td_corriges/<td_id>/corrige.pdf').getDownloadURL()`).

- [ ] **Step 1: Tests** : `publication : rien de visible avant` (copie sans `retour`, lecture du PDF du corrigé refusée à l'étudiant) ; `publication : note et corrigé visibles après` ; `publication : une copie non validée n'est pas publiée` ; `publication : saveCorrection après publication marque le retour obsolète`.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implémenter.** **Step 4: Run** `node scripts/devoir-emulateurs.js test` → tout vert.
- [ ] **Step 5: Commit** `feat(devoir-td) : publication du retour et accès au corrigé`.

### Task 12: Suivi — les notes de TD par étudiant

**Files:**
- Modify: `js/devoir/devoirSuivi.js` (`agreger` : série `td:[{td_id, titre, note, date}]` par étudiant, triée par date ; les fiches TD n'entrent pas dans les statistiques par chapitre), affichage dans `_htmlEtudiant`
- Test: `scripts/test-devoir-suivi.js`

- [ ] **Step 1: Test** `suivi : deux TD validés apparaissent dans la série de l'étudiant, hors chapitres`.
- [ ] **Step 2: Run** `node scripts/test-devoir-suivi.js` → FAIL. **Step 3: Implémenter.** **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat(devoir-td) : notes de TD dans le suivi`.

### Task 13: Documentation et mise en production

**Files:**
- Modify: `CODEBASE_MAP.md` (fichiers créés/modifiés), `contenu.md`, `CLAUDE.md` §1 (rubrique TD, Storage, `build-devoir-td.js`)
- Create: `docs/evaluation/RAPPORT-TD.md` (ce qui est fait, testé, gestes restants pour Dylan)

- [ ] **Step 1: Rédiger** ; le rapport signale qu'aucune purge annuelle des copies n'existe encore dans `functions/` (vérifié le 2026-11-29) : quand elle sera écrite, elle devra aussi supprimer `devoir_td/<copie>/` dans Storage. Il liste les gestes de Dylan : activer Storage dans la console (bucket par défaut, europe-west1), `firebase deploy --only storage,firestore:rules,functions:devoir`, importer les 10 lots + PDF, créer le premier TD pour la classe.
- [ ] **Step 2: Vérifier** `node scripts/devoir-emulateurs.js test`, `node scripts/test-devoir-engine.js`, `node scripts/test-devoir-td.js`, `node scripts/test-devoir-td-extract.js`, `node scripts/test-devoir-suivi.js` → tout vert.
- [ ] **Step 3: Commit** `docs(devoir-td) : carte du code, rapport et gestes de mise en production`.
