# Spark Learning - AI System Directives

## 1. Stack & Architecture Globale
- **Vanilla JS SPA** : Aucun bundler, pas de build, pas de npm. Tout passe par `index.html`. **Exception unique et scopée** : `package.json`/`puppeteer` existent pour `scripts/prerender.js` (pré-rendu SEO en CI, voir `scripts/prerender.js` et `.github/workflows/firebase-hosting-merge.yml`) — jamais requis pour développer ou exécuter l'app elle-même. `mathjs` (version épinglée, identique au CDN chargé par le panneau admin) y figure aussi, pour les seuls tests Node du module devoir (`node scripts/test-devoir-engine.js`). **Seconde exception scopée** : `functions/` (Cloud Functions du module devoir en classe, Node.js + TypeScript) a son propre `package.json` (`firebase-admin`, `firebase-functions`, `@anthropic-ai/sdk`, `mathjs` épinglé, `typescript`) — c'est du code serveur, jamais chargé par le navigateur ; le front du module (`js/devoir/`, `devoir.html`) reste en vanilla JS sans build. Tests : `node scripts/devoir-emulateurs.js test` (Firebase Emulator Suite, Java requis). **Rubrique « TD » du module devoir** (même périmètre scopé) : Firebase Storage (`storage.rules`, `functions/src/td.ts` et `retour.ts`, SDK `firebase-storage-compat` chargé à la demande par `DevoirFirebase.stockage()`, jamais dans `index.html`) ; `scripts/build-devoir-td.js` + `scripts/lib/devoir-td-extract.js` (Node seul, sans npm : lisent les TD Typst du dépôt BTS FED et produisent un lot JSON) ; moteur pur `js/devoir/devoirTd.js` (sans DOM, copié dans `functions/vendor/`). Tests : `node scripts/test-devoir-td.js`, `node scripts/test-devoir-td-extract.js`. **Mode équation du module devoir** : MathLive (version épinglée, jsDelivr) injecté à la demande par `js/devoir/devoirEditeurEquation.js`, sur `devoir.html` seulement — jamais dans `index.html`, où la correction rend les équations avec KaTeX (`js/devoir/devoirEquation.js`). Une réponse reste une chaîne ; une ligne `$$<latex>$$` est une équation. Tests : `node scripts/test-devoir-equation.js`, `node scripts/test-devoir-editeur.js` (éditeur dans Chrome, sans émulateur : Ctrl+Z commun au texte et aux équations, Retour arrière contre une équation), et `DEVOIR_E2E_SEULE=equation node scripts/devoir-emulateurs.js test e2e`. **Entraînement en continu** (espace TD, séance `type: 'entrainement'`, exercices faciles et moyens un par un, sans minuteur) : moteur pur `js/devoir/devoirEntrainement.js` (copié dans `functions/vendor/`), serveur `functions/src/entrainement.ts` ; après chaque exercice rendu, l'étudiant voit le corrigé détaillé de sa variante (`getTrainingCorrection`), jamais de note ni de points — les corrigés détaillés vivent dans la banque du dépôt BTS FED (`production/devoirs-en-ligne/CORRIGES-DETAILLES.md`, `verifier-corriges.js`), jamais dans ce dépôt. Tests : `node scripts/test-devoir-entrainement.js`, et `DEVOIR_E2E_SEULE=entrainement node scripts/devoir-emulateurs.js test e2e`. **Surligneur des données noté, suivi en direct, anti-triche (2026-12-16)** : surlignages envoyés avec la copie et notés par l'IA (critère « Choix des données », 10 %) ; panneau « Voir » du tableau En direct ; plein écran exigé (sorties non libres), voile, filigrane, saisie en rafale ; « Mes corrections » pendant un TD (`listTdFeedback`). Tests : `node scripts/test-devoir-surligneur.js`, `node scripts/test-devoir-direct.js`, `DEVOIR_E2E_SEULE=direct node scripts/devoir-emulateurs.js test e2e`. **Rangs de l'entraînement (2026-12-16)** : moteur pur `js/devoir/devoirRang.js` (copié dans `functions/vendor/`), serveur `functions/src/rang.ts`, interrupteur par classe `devoir_config/rangs`, éteint par défaut ; PS sur note validée par l'enseignant seulement (jamais la note estimée par l'IA). Tests : `node scripts/test-devoir-rang.js`, `DEVOIR_E2E_SEULE=rang node scripts/devoir-emulateurs.js test e2e`.
- **Ordre de chargement** : `index.html` est la source de vérité pour l'ordre des scripts. `js/loader.js` gère le chargement asynchrone des données via `ensureLevelData(subject, level)`.
- **Règle de séparation stricte** : 
  - DOM/UI : `js/views/` (vues complètes) et `js/components/` (onglets, quiz, exercices...).
  - État/State : Uniquement dans `js/state.js` (objet `state` unique).
  - Logique métiers/moteurs : `js/engines/` (6 fichiers : shared, quizEngine, exerciceEngine, evaluationEngine, problemeEngine, companionEngine).
  - Routage/Events : `js/app.js` (routeur `history.pushState`, adresses `/module/<id>/<onglet>`).
- **Gotcha** : Ne jamais utiliser `export`/`import` dans `js/engines/` ou `js/data/` — pas de bundler.
- **Cache-busting** : les balises `<script>`/`<link>` locales dans `index.html` portent un suffixe `?v=N` (ex: `js/app.js?v=2`). Sans bundler, un déploiement ne suffit pas à faire recharger le JS/CSS chez des utilisateurs dont le navigateur (ou un CDN) a mis les fichiers en cache — incrémenter ce `N` sur TOUTES les balises locales à chaque déploiement qui touche `js/` ou `css/styles.css`, sinon certains clients continuent d'exécuter l'ancien code silencieusement.
- **Styling** : Utiliser exclusivement les variables CSS de `css/styles.css` (ex: `var(--primary)`). Ne jamais hardcoder de couleurs.

## 2. Règles de création de contenu (Modules)
Lors de la création ou modification dans `js/data/` :

- **Esthétique stricte (Style "SI" obligatoire pour TOUTES les matières)** : 
  - **Aération maximale** : Interdiction absolue d'écrire des blocs de texte denses. Tu DOIS forcer le saut de ligne avec `<br/><br/>` entre chaque idée, explication ou étape de calcul.
  - **Guidage visuel** : Utiliser systématiquement la balise `<strong>` pour mettre en valeur les concepts clés, les lois physiques, ou les résultats importants.
  - **Narratif vs Brut** : Même en Mathématiques, privilégier une rédaction narrative et explicative des calculs plutôt que d'enchaîner des équations brutes.

- **Mathématiques & Physique** : 
  - Utiliser KaTeX (`$inline$`, `$$display$$`). 
  - **Obligation absolue** : utiliser la virgule française avec accolades pour les décimales (ex: `1{,}5` et JAMAIS `1.5`).
  - Les longues démonstrations ou étapes de calcul doivent être découpées et aérées textuellement.

- **Ton** : Socratique, encourageant, jamais punitif (pas de "Faux" ou "Erreur").

- **Exercices dynamiques** : La fonction `generate()` doit utiliser `pick()` pour varier les contextes textuels, pas juste les valeurs numériques.
  - **Notation décimale dans `generate()`** : ne jamais taper `.replace('.', '{,}')` à la main — utiliser `fr(value)` ou `fr(value, decimals)` (`js/data/helpers.js`). Bug récurrent (corrigé au moins 2 fois en 2026) : décimale anglaise (`0.75`) qui fuite dans l'énoncé, ou accolade fermante oubliée (`{,` au lieu de `{,}`) qui casse KaTeX.
  - Après toute modification d'un `generate()`, lancer `node scripts/check-decimal-notation.js` : détecte l'accolade manquante (erreur) et les `.toFixed(n)` interpolés sans `fr()`/`.replace()` (avertissement).

## 3. Workflow d'ajout de module (Génération)
1. Vérifier le programme dans `docs/programmes-{subject}.md` (Ne traiter que les chapitres 🔴).
2. Ajouter l'objet dans `js/data/{level}/{level}-{topic}.js`. Déclarer le fichier dans `js/loader.js` : son chemin dans `DATA_FILES` (groupe matière-niveau) ET son id dans `MODULE_INDEX` (accès direct par URL). Jamais dans `index.html`. Mettre à jour `contenu.md`.
3. Passer le statut à 🟢 dans le fichier markdown du programme.
4. `sitemap.xml` est régénéré automatiquement à chaque déploiement (voir `.github/workflows/firebase-hosting-merge.yml`) — pas d'action manuelle nécessaire. Pour le régénérer manuellement en local : `node scripts/generate-sitemap.js` (lit directement `js/loader.js`, aucune liste à maintenir à la main).

## 4. Optimisation du Contexte (INTERDICTIONS)
- **NE LIS JAMAIS** les fichiers du dossier `js/data/` à moins d'une demande explicite concernant le contenu pédagogique.
- **NE LIS JAMAIS** les fichiers `docs/programmes-*.md` à moins d'une demande de génération de nouveaux modules.
- Pour débugger, commence toujours par analyser l'état (`state.js`) et le routage (`app.js`).