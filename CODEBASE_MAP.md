# CODEBASE_MAP — Spark Learning

SPA Vanilla JS sans bundler. Chargement des scripts via `index.html` (ordre critique). État centralisé dans `state.js`.

---

## index.html
Point d'entrée unique. Déclare l'ordre de chargement de tous les scripts.
- Chargement : `<script defer src="...">` dans l'ordre exact requis (Firebase → authService → views (authView, adminPanel) → data → engines → components → app) ; `defer` sur toutes les balises locales/externes pour ne plus bloquer le parsing HTML — l'ordre relatif d'exécution est préservé par la spec `defer`
- Firebase : app, auth, firestore compat 10.12.2 (Storage **non** chargé : le panneau enseignant le charge à la demande par `DevoirFirebase.stockage()`) ; module devoir côté admin : `devoirOutils.js` en tête (avant `devoirFirebase.js` et `adminPanel.js`), `devoirAntitriche.js` avant `devoirSessions.js` ; `devoirTd.js`, `devoirTdAdmin.js`, `devoirEntrainement.js`, `devoirRang.js` puis `devoirRangAdmin.js` (onglet « Rangs »), `devoirEntrainementAdmin.js`, `devoirCorrectionTd.js`, `devoirConsignes.js` avant `devoirAdmin.js` ; `devoirCorrectionMobile.js` juste après `devoirCorrection.js` ; cache `?v=130` (2026-12-19, vitesse du panneau enseignant)
- `preconnect` posés pour les 4 origines externes utilisées (`fonts.googleapis.com`/`fonts.gstatic.com`, `www.gstatic.com` Firebase, `cdn.jsdelivr.net` KaTeX)
- Aucun bouton de connexion dans l'interface (retiré le 2026-11-22) : les comptes existants se connectent via l'adresse non listée `/connexion` (vue `connexion` → `AuthView.render(true)`, noindex, absente du sitemap)
- Barre du haut (2026-11-23) : `#nav-parcours` renommé « Modules pré-bac » (bouton, vers `/subjects`) et `#nav-btsfed` « Génie climatique » (renommé le 2026-12-10, ex-« BTS FED » ; vrai lien `<a href="/bts-fed">`, crawlable, navigation SPA au clic) ; sous 600 px, libellés courts en texte (`.nav-short-text`) : « Pré-bac » / « Génie clim. », tient à 360 px
- `<head>` — meta SEO statiques par défaut (description, canonical, robots, OG, Twitter Card, `manifest.json`) ; réécrites dynamiquement par vue via `updatePageMeta()` (`js/app.js`)

## js/hero3d.js
Couche 3D décorative de l'accueil. Aucun impact fonctionnel : si le fichier ne charge pas, la page reste identique en tout point.
- `initHero3D()` (exposé sur `window`) — seul point d'entrée, appelé par `render()` dans `js/app.js` après chaque rendu de vue. **Doit rester ré-exécutable** : la SPA recrée le DOM à chaque navigation, donc la fonction coupe le timer précédent et les écouteurs globaux ne sont posés qu'une fois (ils ne font rien tant qu'on n'est pas sur l'accueil)
- Bannière rotative (`#promoDrum`, markup dans `renderHome()`) — prisme à 3 faces, rotation toutes les 4 s ; se met en pause au survol, au focus clavier et quand l'onglet passe en arrière-plan
- Profondeur des `.math-float` du hero — parallaxe souris (5° max) et scroll, lissée en `requestAnimationFrame`
- Inclinaison des `.feature-card` au survol — la classe `.is-tilting` coupe la transition de `.card-base` pendant le geste, sinon l'inclinaison traîne de 250 ms
- Neutralisé sous `prefers-reduced-motion` et sur pointeur grossier (`pointer: coarse`) ; styles associés en fin de `css/styles.css` (section « COUCHE 3D DE L'ACCUEIL »)

## docs/charte-graphique.md
Charte graphique du site, extraite du code le 2026-08-21 (elle n'existait pas avant). Décrit l'existant — `css/styles.css` reste la source de vérité.
- Couleurs (clair + `[data-theme="dark"]`), rôle réel de chaque token (`--accent` = couleur d'action, `--primary` = autorité, `--secondary` = accent ponctuel)
- Typo (Poppins/Inter), formes (`--radius`, ombres douces), composants de référence (`.card-base`, `.btn-primary`)
- Signature du hero (halo à 8 %, 6 formules flottantes à `opacity: .07`, 4 stats)
- À consulter avant toute évolution visuelle, pour ne pas partir d'une tendance externe

## robots.txt
Autorise l'indexation complète sauf les vues privées/éphémères (admin) ; référence `sitemap.xml`.

## firebase.json
Config Firebase Hosting (`public: "."`).
- Rewrite SPA en `regex` RE2 : tout vers `/index.html` **sauf** `/media/…` (RE2 n'a pas de lookahead, d'où les alternatives `[^m]|m[^e]|…`) — un média absent renvoie une vraie 404, pas l'accueil
- Émulateurs : auth 9099, firestore 8080, functions 5001, storage 9199, hosting 5055 (module devoir)
- En-têtes `/media/**` : `Cache-Control: public, max-age=604800` ; `.rvt` / `.rfa` : `application/octet-stream` + `Content-Disposition: attachment`
- Piège Windows : l'émulateur (superstatic → `glob-slash`) normalise `/bts-fed` en `\bts-fed` sous Windows, donc aucune règle ancrée sur `/` ne s'y applique (même le `**` d'origine sur les routes profondes) ; tester avec un superstatic forcé en `path.posix`, la prod (Linux) n'est pas concernée

## 404.html
Page servie par Firebase quand aucun fichier ni rewrite ne correspond, donc désormais seulement pour `/media/…` absent. Hérité de GitHub Pages (redirection `spa-github-pages`) : la redirection JS est désactivée sous `/media/`, qui affiche « Fichier introuvable ».

## media/bts-fed/
Médias de la page BTS FED, **copiés** par `scripts/build-bts-fed.js` (jamais à la main) : `videos/<id>.mp4` (45), `td/TD{n}-*-etudiant|corrige.pdf` (14), `depart/TD{n}_depart.rvt` (5), `complements/` (TD4 : `Normes_CVC.rvt` + 3 familles `.rfa`), `posters/<id>.jpg` (vignettes produites par ffmpeg) — ~228 Mio, aucun fichier > 50 Mio (pas de Git LFS : Firebase ne lit pas les pointeurs LFS). Référencés avec `?v=<sha1 court>` pour qu'un remplacement (vidéo voisée) contourne le cache de 7 jours.

## sitemap.xml
Généré, jamais édité à la main — voir `scripts/generate-sitemap.js`.

## manifest.json
Manifeste PWA minimal (nom, icône = logo existant, `theme_color` = `--primary`). Pas d'icônes PNG dédiées (aucun outil de manipulation d'image dans l'environnement agent).

## scripts/generate-sitemap.js
Génère `sitemap.xml` à la racine à partir des manifests réels de `js/loader.js` (`DATA_FILES` + `MODULE_INDEX`), sans dupliquer la liste des modules à la main.
- `extractConst(src, name)` — extrait un objet littéral `const NAME = {...}` d'un fichier source par comptage d'accolades (pas de dépendance `acorn`)
- `SECTION_SUBJECTS` — matières à champ `section` (lu par regex dans `js/state.js`) : pas d'URL `/levels/<matière>` (elle redirige vers la section)
- `readBtsFed()` — exécute `js/data/bts-fed.js` en bac à sable (`vm`) et ajoute `/bts-fed` + une URL par TD : aucune liste de TD à maintenir
- Usage : `node scripts/generate-sitemap.js` — à relancer après tout ajout de module (voir `CLAUDE.md` section 3)

## scripts/prerender.js
Pré-rend en HTML statique chaque URL de `sitemap.xml` via Puppeteer headless, pour que Google indexe le vrai contenu sans exécuter le JS de l'app. Testé unitairement (`scripts/test-prerender.js`) sur les fonctions pures ; `main()` (orchestration Puppeteer) vérifié manuellement contre un serveur local. Design et garde-fous : `docs/superpowers/specs/2026-08-09-prerendu-seo-design.md`.
- `parseArgs(argv)` — lève sur un argument inconnu (une faute de frappe comme `--baseurl` ferait sinon crawler la production par défaut)
- `parseSitemapXml(xml)` — extrait les chemins de route des balises `<loc>`, indépendamment du host (utile pour tester contre un serveur local)
- `routeClass(routePath)` — classe de route déduite du 1er segment (`/`, `/subjects`, `/confidentialite`, `/levels/*`, `/modules/*`, `/module/*`) pour le bilan par classe et la règle stricte ; `/bts-fed` et `/bts-fed/tdN` forment une seule classe `/bts-fed`, à **tolérance zéro** (données locales, un échec = vraie panne)
- `renderRoute(page, url, routePath)` — attend le flag `window.__sparkRouteReady` (mis par `_markRouteReady()` dans `js/app.js` une fois `render()`+`updatePageMeta()` exécutés pour la route courante **avec ses données**) **plus** `#app.innerText.length > 50`, au lieu d'un simple seuil de longueur : un seuil est satisfait par n'importe quel contenu déjà présent dans le HTML servi (observé en local contre `scripts/tmp-static-server.js`, qui servait les restes d'un run précédent) et ne prouve donc pas que *cette* route ait été rendue. Un attribut DOM ne conviendrait pas non plus : il serait sérialisé dans le HTML capturé et referait remonter le même faux-positif au run suivant. Si le signal n'arrive pas avant `CONTENT_WAIT_TIMEOUT_MS` : échec dur (throw) sur les routes à tolérance zéro, simple `console.warn` puis capture sur les routes `/module/*` — sans quoi une home au catalogue vide serait publiée telle quelle dans le `index.html` racine, qui sert de repli à tout le site. Assainit ensuite le DOM avant sérialisation : retire les `<script src="js/data/…">` injectés à l'exécution dans `<head>` par `_loadScript()` (sinon ils s'exécuteraient avant `js/data/helpers.js`, script de `<body>` qui crée `window.MODULES`, → `TypeError` sur chaque page pré-rendue) et le chrome d'UI éphémère (`#consent-banner`, `.toast`, `.confetti-container`, `.celebration-*`) ; nettoyage et sérialisation dans **un seul** `page.evaluate()` depuis le 2026-11-23 : en deux appels, le préchargement différé du catalogue (`requestIdleCallback`) réinjectait ses 248 scripts entre les deux (constaté sur `/bts-fed/td6`, route au rendu instantané)
- `isZeroToleranceClass(cls)` — vrai pour toute classe hors `/module/*` (les 12 routes à forte valeur) ; sert à la fois au throw de `renderRoute()` et à la règle stricte de `main()`
- `isValidRender(result, routePath)` — rejette un rendu si `appTextLength < MIN_APP_TEXT_LENGTH` ou si le `<title>` reste générique ("Spark Learning", doublon de `base` dans `updatePageMeta()`) sur une route non-home
- `outputFileForRoute(routePath)` — la route `/` écrit dans `index.html` à la racine (fichier **suivi par git** : `main()` affiche un avertissement bruyant avec la commande de restauration) ; les autres routes écrivent dans `chemin/index.html` (dossiers gitignorés, régénérés à chaque run)
- `main()` — deux règles d'échec cumulatives : ratio global > `MAX_FAILURE_RATIO` (20%), **et** aucune tolérance sur les routes hors `/module/*` (peu nombreuses, à forte valeur — `/` sert en plus de repli via le rewrite `**`)
- Usage : `node scripts/prerender.js [--base-url URL] [--sitemap-file PATH]`

## css/styles.css
Système de design complet : variables CSS (`--primary`, `--secondary`, `--accent`, `--error`, `--space-*`), thèmes, composants UI.
- (2026-10-13, mobile) `.contact-btn` passe en bas à **droite** sous 1024 px et `.scroll-top-btn` s'empile au-dessus : à gauche, la bulle recouvrait la réponse D des quiz, « Valider » des évaluations et les liens du footer ; `.footer` reçoit un `padding-bottom` à ≤ 600 px pour que les deux boutons flottent sur du vide en fin de page
- `--palier-*` / `--palier-*-texte` (clair et sombre) + `.de-page[data-palier-vise="<palier>"]` (`--primary` et `--on-primary` du palier visé) ; `.dv-rang-*` — widget de rang, bandeau de gain (`js/devoir/devoirEleveRang.js`) ; `.dv-rang-adm-*` — onglet « Rangs » de l'enseignant (`js/devoir/devoirRangAdmin.js`) ; contraste AA vérifié par `scripts/test-devoir-rang.js`
- `.dv-td-*` (fin de fichier) — écran étudiant du TD : premier écran à deux entrées, liste, sommaire collant, énoncé à trous, zones de capture, annexes repliables
- `.scroll-fade[data-fade=left|right|both]` — fondu de bord (`mask-image`) d'un conteneur qui défile horizontalement (`.tab-bar`, `.level-switch-tabs`, `.theme-switch-tabs`) ; l'attribut est posé par `initScrollFades()` (`js/utils/ui-helpers.js`), jamais à la main
- Cibles tactiles ≥ 24 px (WCAG 2.2) sans changer le visuel : `.breadcrumb-link`, `.footer-legal-link`, `.promo-link` (padding + marges négatives), `.promo-dot` (pseudo-élément `::before` de 32 × 24 px), `.promo-pause` et `.contact-panel-close` (`min-width/height: 32px`)
- (2026-12-19, bandeau ≤ 480 px) `.header--connecte .logo-text` masqué (connecté seulement ; le visiteur garde le nom), `.header-inner`/`.nav` resserrés, `.nav-link` padding 6px : connecté sur iPhone (390–440 px), « Spark » chevauchait « Pré-bac » ; ordinateur inchangé
- `.hero-title { text-wrap: balance }` + espace insécable avant le « : » dans `js/views/home.js` : sur mobile, le deux-points se retrouvait seul sur sa ligne
- `.ap-*` classes pour AdminPanel (conteneur, header, tabs, search, cartes utilisateurs, boutons actions)
- `.auth-close` — bouton ✕ sur `.auth-card` pour fermer l'écran de connexion et revenir au mode invité
- `.auth-subtitle` — sous-titre de l'écran de connexion ; remplace `.auth-tabs`/`.auth-tab`, `.auth-role-*` et `.auth-class-tag`, supprimés le 2026-10-12 avec l'onglet Inscription
- `.hub-intro-text` — court paragraphe éditorial (`--text-muted`) sous le titre des pages hub (`/subjects`, `/levels/:subject`), ajouté pour la conformité contenu AdSense
- `.content-table-wrap` / `.content-table` — tableau généré par `convertMarkdownTables()` (js/utils/ui-helpers.js) à partir d'un tableau markdown dans le contenu d'un module
- `@media print` (~L3440+) — mise en page A4 des fiches (`.print-fiche`, `.print-fiche-header`, etc.) ; `body.printing` bascule l'affichage de `#app` vers `#print-container` ; `#print-container` fige les variables CSS couleur (`--primary`, `--text`, `--bg-card`...) sur le thème clair, pour que les illustrations riches (`renderCoursDiagram`) restent lisibles en PDF même si le site est en thème sombre à l'impression
- `.stats-levels-details` / `.stats-levels-summary` — replie le détail de progression par niveau (accueil, `renderStatsSection()`) dans un `<details>` pour laisser les widgets d'action en haut de page
- Module devoir (2026-12-15) : `.dc-barre-mobile` aussi sur ordinateur (`scroll-padding-bottom` pour qu'un champ n'arrive pas dessous), `.dc-barre-raccourcis`, groupes `.dc-groupe*`, `.dv-recherche`, `.de-eq-inline--choisie`

## images/modules/{niveau}/{slug}.jpg
Photos réelles utilisées en complément d'un schéma SVG dans `cours.diagram` (jamais en remplacement), référencées via `<img src="images/modules/...">` dans le champ `diagram.svg`/`html`. Uniquement des images sous licence libre (domaine public, CC) car le site est public — contrairement aux fiches BTS FED internes, aucune tolérance "tous droits réservés" ici. Premier exemple : `si-bts/verin-hydraulique-coupe.jpg` (domaine public, Hotdogcartman/Hyco, Wikimedia Commons). Téléchargées par le skill `generer-image` (étape de repli, licence libre uniquement) — jamais par génération IA.

## images/modules/sources.json
Registre de provenance des images de repli téléchargées par le skill `generer-image` (module, fichier, url_source, auteur, licence, date_ajout). Les diagrammes construits par code n'y figurent pas — leur provenance est le calcul/gabarit lui-même.

## firestore.rules
Règles de sécurité Firestore.
- `config/{doc}` — lecture publique (invités inclus, pour lire `maintenanceMode`/annonce), écriture réservée admin
- `devoir_classes/{id}`, `devoir_exercices/{id}` — admin seul (module devoir en classe, 2026-11-26) ; les étudiants n'y accèdent jamais
- `devoir_td/{id}`, `devoir_td_corriges/{id}` — admin seul (sujet et corrigé des TD importés) ; `devoir_td_acces/{id}` — aucun accès client (lu par les règles Storage)
- `devoir_sessions`, `devoir_copies_prive`, `devoir_evenements`, `devoir_corrections` — lecture admin, **aucune écriture cliente** (Cloud Functions seulement, 2026-11-27)
- `devoir_copies/{id}` — `get` par l'étudiant dont `uid` est celui de la copie (connexion anonyme), `list` admin, aucune écriture cliente ; ne contient ni corrigé, ni barème, ni note
- `devoir_codes`, `devoir_tentatives`, `devoir_historique` — aucune règle : accès serveur uniquement
- Tests : `node scripts/devoir-emulateurs.js test regles` (à passer AVANT tout commit de ce fichier : le hook post-commit le publie en production)
- `users/{uid}` — lecture propriétaire/admin ; **création réservée à l'admin depuis le 2026-10-12** (l'auto-inscription élève/enseignant est retirée de l'interface ; sans ce verrou, n'importe qui pouvait encore créer un compte via l'API Firebase Auth puis écrire son propre profil). Un compte se crée désormais dans la console Firebase, qui contourne ces règles. Rappel : tout commit touchant ce fichier déploie en prod (hook post-commit)

## storage.rules
Règles Firebase Storage (rubrique TD du module devoir) ; le hook post-commit ne les déploie pas.
- `estEnseignant()` — `users/{uid}.role == 'admin'` lu par `firestore.get`
- `devoir_td/{copie}/{fichier}` — lecture si métadonnée `uid` = appelant, ou enseignant ; aucune écriture cliente (`uploadCapture`)
- `devoir_td_corriges/{td}/{fichier}` — écriture enseignant ; lecture enseignant ou `devoir_td_acces/<uid>_<td>` existant
- tout le reste refusé ; tests : `node scripts/devoir-emulateurs.js test regles`

---

## js/state.js
État global de la SPA, constantes, lookup modules, recherche.
- `state` — objet global unique (subject, level, moduleId, tab, quizState, exerciceState, companionState…)
- `LEVEL_DEFS`, `LEVEL_NAMES` — définitions des niveaux (Collège/Lycée/BTS)
- `MODULE_THEME_RULES` — règles regex pour catégoriser les modules par thème
- `getModuleThemes(mod)` — retourne les thèmes d'un module ; si la matière a des `themeGroups` (Génie climatique : blocs du référentiel par préfixe d'identifiant `fed-bts-a`…`d`, libellés sans code), ils remplacent les règles regex
- `getThemeLabel(themeId)` — libellé d'un thème (règles regex ou `themeGroups`)
- `SUBJECT_DEFS` — matières ; `fed` (libellé « Génie climatique » depuis le 2026-12-10 ; décision de Dylan : aucun nom de diplôme ni code de référentiel affiché ; identifiant, vue et adresses inchangés ; `themeGroups` libellés sans code S8 : « Connaissances fondamentales », « Systèmes et technologies »…) porte `section: 'btsfed'` (rattachée à la page de la section, absente des modules pré-bac) et `themeGroups`
- `isSectionSubject(id)` — vrai pour une matière à section (BTS FED)
- `getModuleSearchKeywords(mod)` — mots-clés pour la recherche
- `defaultQuizState()` — inclut `correctStreak` (compteur de bonnes réponses consécutives dans le quiz courant, remis à 0 sur erreur, déclenche `celebrate('streak')` à 5 dans `js/engines/quizEngine.js`)
- `defaultExerciceState()` — inclut `startedAt: Date.now()` (horodatage de début de tentative, réinitialisé à chaque nouvel exercice) utilisé pour mesurer `durationMs` dans `Storage.trackAttempt()`

## js/app.js
Routeur SPA (pushState), init, KaTeX, confetti.
- Matière à section (BTS FED, 2026-11-24) : `navigate('levels', {subject:'fed'})` redirige vers `btsfed` (adresse comprise) ; le sommaire `btsfed` charge aussi `ensureLevelData('fed', 3)`, même en maintenance ; `updateNavActive()` allume « BTS FED » sur les listes et modules `fed` ; titre « Cours — Génie climatique » pour `/modules/fed/3` ; `BTS_FED_SUFFIX` = « Génie climatique » dans les titres des pages `/bts-fed` ; descriptions sans nom de diplôme
- `buildPath(view, data)` — construit (data obligatoire, `{}` au minimum) un chemin d'URL réel `/view/data` (pushState)
- `parsePath(pathname)` / `parseLegacyHash(hash)` — parsent respectivement une URL réelle et un ancien lien `#hash` (rétrocompat), partagent `_parseRouteParts(parts)`
- `navigate(view, data)` — change la vue active via `history.pushState` (plus de hash routing) ; branche à chargement asynchrone (`module`/`modules`/`flashcards`/`chrono`/`companion`/`admin`/`btsfed`) : appelle `updatePageMeta()` une fois avant le chargement (titre générique) puis **de nouveau après** `render()` une fois `loadPromise` résolu — sans ce second appel (bug corrigé le 2026-08-09), le `<title>`/meta restent génériques sur toute première navigation directe vers une page module malgré un contenu réel déjà affiché ; met aussi `window.__sparkRouteReady` à `false` en entrée puis appelle `_markRouteReady(view)` juste après `render()`+`updatePageMeta()` dans les deux branches (guardé par `_navSequence !== seq` côté async) — signal de disponibilité consommé par `scripts/prerender.js` (`renderRoute()`), voir cette entrée
- Vue `btsfed` (2026-11-23) : routes `/bts-fed` et `/bts-fed/:td` (`buildPath`/`_parseRouteParts`, `state.btsTd`) ; `navigate()` charge `ensureBtsFedData()` (échec absorbé → message d'indisponibilité) ; `updatePageMeta()` titre/description par TD, `noindex` sur un TD inconnu ; `_markRouteReady()` retient le signal tant que `window.BTS_FED` manque
- `_markRouteReady(view)` / `DATA_DEPENDENT_VIEWS` (`home`/`subjects`/`levels`) / `window.__sparkCatalogReady` — ces trois vues lisent `window.MODULES` **synchronement** dans leur `render()` et n'ont pas de `loadPromise` dans `navigate()` : leur premier rendu est complet mais vide (0 carte matière, "0 modules"). Le signal n'est donc levé pour elles qu'une fois `ensureAllData()` résolu et le re-render fait dans `_setupStudentApp()` — sans ce verrou (bug corrigé le 2026-08-09), le pré-rendu capturait `/`, `/subjects` et `/levels/*` avec un catalogue vide, et `/` sert de page de repli pour tout le site via le rewrite `**`
- `_setupStudentApp()` — restaure la route depuis l'URL puis précharge tout le catalogue (`ensureAllData()`) ; immédiat sur `home`/`subjects`/`levels` (`DATA_DEPENDENT_VIEWS`, requis pour leur propre rendu et pour le pré-rendu SEO), différé via `requestIdleCallback` sur les autres routes (mesuré : sinon un lien direct vers un seul module télécharge quand même les 248 fichiers `js/data/*`, ~4,85 Mio). Le `.then()` pose `window.__sparkCatalogReady = true`, re-rend les vues catalogue et lève le signal retenu. Le `.catch()` laisse volontairement le signal à `false` (un pré-rendu de la home sans catalogue doit échouer bruyamment)
- `updatePageMeta()` — remplace l'ancien `updatePageTitle()` : en plus du `document.title`, met à jour dynamiquement description, `<link rel="canonical">`, OG/Twitter Card et `meta name="robots"` (`noindex` sur les vues privées listées dans `NOINDEX_VIEWS`) ; `_updateJsonLd(mod)` injecte/retire un bloc `schema.org/LearningResource` sur les pages module
- `renderMath()` — déclenche KaTeX sur `#app` ; macro `\cdotp` redirigée vers le glyphe unicode ⋅ car le caractère « · » tapé dans le contenu (`\text{M·L}`) plante KaTeX (`\cdotp` indéfini en mode texte)
- Appelle `trackPageView()` (voir `js/analytics.js`) après chaque rendu de vue dans le dispatcher `render()` — sauf les branches `admin` et `connexion` (return anticipé, hors suivi)
- `createConfetti()` — animation confetti de succès
- `showToast(msg, type)` — notification toast
- `_checkMaintenance()` — lit `config/settings.maintenanceMode`, affiche la page maintenance si actif (invités + comptes non-admin) ; fail-open assumé si Firestore inaccessible
- `_syncModuleAccess()` — lit `config/moduleAccess.statuses` (Firestore, source de vérité) et remplace `state.moduleAccess` + le cache local `Storage`, pour que le verrouillage/maintenance décidé par un admin s'applique à tous les utilisateurs
- `_setupCommonListeners()` — bind nav globale ; recalcule à chaque appel la visibilité `nav-teacher` (bouton « Admin », admins seulement) et `nav-signout` selon `AuthGuard`, et la classe `header--connecte` de `#site-header` (≤ 480 px : nom du site masqué, connecté seulement)
- `filterModules(query)` / `sortModules(criterion)` / `_applyModuleFilters()` — filtre/trie les cartes de `#modules-grid` côté client
- Mode invité : `onAuthStateChanged` sans `firebaseUser` → `AuthGuard.reset()` + `_checkMaintenance()` + `_syncModuleAccess()` + `_setupStudentApp()` (accès direct au contenu sans connexion)

## js/loader.js
Lazy loading des fichiers de données par niveau/matière.
- `DATA_FILES` — map `'matière-niveau' → [chemins fichiers]`
- `ensureLevelData(subject, level)` — charge dynamiquement les scripts d'un niveau
- `ensureBtsFedData()` — charge `js/data/bts-fed.js` une fois (pas chargé du tout tant que la page est fermée au visiteur) (promesse mémorisée, remise à zéro en cas d'échec) ; hors `ensureAllData()`

## js/storage.js
Centralise toute la persistance localStorage.
- Progression, thème et modules récents : clés `KEYS` seulement, lues/écrites par `js/state.js` (`saveProgress`, `trackRecentModule`) et `js/app.js`
- `Storage.getTracking(moduleId)` / `trackAttempt(moduleId, section, isCorrect, durationMs)` / `trackQuizScore(...)` / `trackEvaluationScore(...)` — tentatives, temps cumulé, meilleur score par module/section (clé `sparkTracking`) ; consommé par `detectLacunes()` (`js/engines/companionEngine.js`) pour le score de lacune pondéré
- `Storage.trackHintUsed(moduleId, section)` / `Storage.trackSolutionRevealed(moduleId, section)` — incrémentent `hintCount`/`solutionCount` sur l'entrée de tracking existante (créée si absente) ; appelés depuis `js/engines/exerciceEngine.js` (`showHint`/`showSolution`), alimentent la pondération 15%/10% du score de lacune
- `Storage.getStreak()` / `updateStreak()` — suivi des séries journalières (streak affichée dès 1 jour, voir `js/views/home.js:renderStreakBadge()`)
- `Storage.getExerciceStreak()` / `updateExerciceStreak(firstTry)` — série de réussites du premier coup en exercice, toast tous les 3
- `Storage.getFlashcardState(moduleId)` / `saveFlashcardKnown(moduleId, knownIndices)` — état des flashcards
- `Storage.getModuleStatuses()` — cache local verrouillage/maintenance par module
- `Storage.setAllModuleStatuses(all)` — remplace tout le cache local par la carte reçue de Firestore (`config/moduleAccess`)
- `Storage.getBtsFedSeen()` / `setBtsFedSeen(videoId, seen)` — vidéos BTS FED cochées « Vue » (clé `sparkBtsFedSeen`)
- `Storage.getConsent(category)` / `setConsent(category, granted)` — consentement RGPD par catégorie (expire après 6 mois)

---

## js/data/helpers.js
Initialise `window.MODULES = []`, utilitaires aléatoires.
- `rand(min, max)` — entier aléatoire
- `randFloat(min, max, d)` — flottant aléatoire
- `pick(arr)` — tirage **sans remise** : sert chaque liste par tournées mélangées (tous les éléments sortent une fois avant qu'aucun ne revienne, et une tournée ne redémarre jamais sur l'élément qui vient d'être servi). Mémoire `_tournees` indexée par le *contenu* de la liste, car un `generate()` reconstruit son tableau littéral à chaque appel. Reste déterministe sous `Math.random` ensemencé. Avant (tirage uniforme), des paires d'exercices consécutifs partageaient souvent leur contexte narratif.
- `fr(value, decimals)` — formate un nombre en notation décimale française pour LaTeX (`fr(1.5)` → `"1{,}5"`) ; à utiliser dans tout `exercice.generate()` au lieu de `.replace('.', '{,}')` à la main

## scripts/check-decimal-notation.js
Détecte les régressions du bug de notation décimale française dans `js/data/` (accolade `{,` manquante, `.toFixed(n)` interpolé sans `fr()`).
- Usage : `node scripts/check-decimal-notation.js` — à lancer après toute modification d'un `exercice.generate()` (voir `CLAUDE.md` section 2)

## scripts/build-bts-fed.js
Publie les TD L'Escale (BTS FED) depuis `Desktop\Enseignement\BTS FED` (chemin relatif au dépôt, option `--source`) : copie vers `media/bts-fed/` et écrit `js/data/bts-fed.js`. Relançable, sans dépendance npm ; requiert `ffprobe`, `ffmpeg`, `pdftotext`.
- `syncFile(src, dest)` — copie si taille/date diffèrent, reporte la date source ; refuse > 50 Mio
- `probeVideo(file)` — durée (ffprobe) ; voix = pic sonore > −50 dB (ffmpeg volumedetect) : les vidéos muettes portent une piste AAC de silence, la présence d'une piste ne prouve rien
- `isFastStart(file)` — vérifie que l'atome `moov` précède `mdat` (lecture/avance sans tout télécharger)
- `parseVideoSheet(md)` — publie seulement titre, « Ce qu'on retient » et « Pièges » ; filet `FORBIDDEN` (chemins, crochets de places réservées, « lien à compléter », notes de tournage « hors caméra / la voix le dit ») ; un item « hors caméra » écarté pose `horsChamp: true`
- `parseStatement(pdf)` — page 1 de l'énoncé via `pdftotext` (césures U+00AD recollées) : titre, durée, « À la fin de ce TD, je saurai… », « Fichier de départ »
- Version voisée : `<id>-AVEC-VOIX.mp4` prioritaire sur `<id>.mp4`, publiée sous `<id>.mp4` ; exclusions : `TD1-C-niveaux-pilote`, `sources-TD0`, `*.0001.rvt`, `TD-maison-*`
- Réglages : `scripts/bts-fed.config.json` (`presentation`, `fichiersComplementaires`, `disponibleLe`, `modulesLies`) via `loadConfig()`
- `loadYoutube()` — lit `scripts/bts-fed.youtube.json` ; pose `youtube: <id>` sur une vidéo seulement si le `hash` envoyé correspond au fichier actuel (sinon avertissement, le site lit le fichier local)

## scripts/youtube-daily.js
Tâche planifiée Windows « Spark Learning - envoi YouTube » (chaque jour à 11 h, session ouverte) : pull sur `main` (rien si autre branche), envoi des vidéos suivantes (limite YouTube 10/jour), `--thumbnails-only`, `--publish` une fois les 45 envoyées, `--apply`, puis commit + push des seuls `js/data/bts-fed.js`, `scripts/bts-fed.youtube.json`, `index.html` (`?v=` +1). Se supprime quand tout est envoyé, public et en ligne. Journal : `~/.config/spark-youtube/daily.log`.

## scripts/youtube-upload.js
Envoie les vidéos des TD BTS FED sur la chaîne YouTube « Spark Learning » (non répertoriées, une playlist par TD + une pour le film de présentation), via l'API YouTube Data v3, sans dépendance npm. Identifiants hors dépôt : `~/.config/spark-youtube/` (`client_secret.json` client OAuth bureau du projet `spark-learning-7d96b`, `token.json`). Écrit `scripts/bts-fed.youtube.json` après chaque envoi (reprise possible).
- `--whoami [--confirm-channel]` — affiche / enregistre la chaîne d'envoi ; tout envoi refuse une autre chaîne
- `--dry-run`, `--max N`, `--only <id>`, `--no-thumbnails`, `--thumbnails-only` (rattrape les vignettes, flag `thumb`), `--publish` (vidéos + playlists en publique, flag `public`)
- `--apply` / `applyToSiteData()` — reporte les identifiants dans `js/data/bts-fed.js` avec la même règle et le même ordre de clés que `build-bts-fed.js` (fichier identique), sans recopier les médias
- `metadata(item, data)` — titre, description (lien du TD, chapitres YouTube depuis 00:00, « À retenir »), catégorie Éducation, `unlisted`, pas « conçu pour les enfants »
- `authorize(client)` — OAuth bureau + PKCE, redirection `http://localhost:<port>` ; depuis un autre ordinateur : rejouer l'adresse finale sur `127.0.0.1:<port>` de ce PC
- Quota du jour atteint (`QuotaError`) : arrêt propre, relancer le lendemain. Vignettes personnalisées : refusées tant que la chaîne n'est pas vérifiée par téléphone (désactivées pour la suite du lot)
- `makePoster()` — vignette JPEG 960 px (carte de titre si le minutage la situe, sinon image à 2 s), refaite seulement quand la vidéo change
- `parseChapters()` — minutage `segments.json` (muette) ou `montage.json` (voisée) × libellés du tableau d'étapes de la fiche ; TD6 n'a pas de `segments.json` → pas de chapitres
- `extractControls()` — « Contrôle : … » et résultats chiffrés avec unité tirés des points à retenir (hors « par défaut » / « après l'import »)
- `resolveModules()` — vérifie chaque `fed-bts-…` lié et lit son titre
- Signale les fichiers publiés dont la source a disparu (ne supprime rien)

## scripts/lib/
Chargeur de modules hors navigateur (rescapé de l'ancienne chaîne des manuels, supprimée le 2026-11-21), utilisé par `check-decimal-notation.js` et `analyser-corpus.js`.
- extract.js:chargerModule(chemin, graine) — exécute un module en bac à sable
- schema.js:validerModule(m) — valide la structure d'un module
- corpus.js:listerModules() — liste les modules de js/data (exclut `bts-fed.js`, données de page et non module)

## scripts/analyser-corpus.js
Mesure le corpus mathématiques (9 niveaux, 112 modules) sans lecture manuelle : charge chaque module hors navigateur (contexte `vm` + `helpers.js` + `figures-exercices.js`, `Math.random` ensemencé), tire `generate()` 60 fois sous `try/catch`, et écrit `docs/analyse-corpus-maths-<date>.csv` (une ligne par module, séparateur `;`) et `.md` (distribution par niveau, 20 modules les plus faibles, liste exhaustive des défauts avec `fichier:ligne`). Créé pour l'audit de contenu du 2026-10-13.
- Mesures : complétude et longueur de chaque champ du cours, blocs denses (≥ 60 mots sans `<br/><br/>`), `<strong>` ; quiz (questions, options, corrections, doublons, index fixe, distracteurs aberrants) ; exercice (exceptions, moules via `squeletteEnonce`, contextes, `answer` non fini, décimale anglaise, `undefined`/`NaN`, `hint`, type de `solution`) ; problème ; évaluation (points, durée, compétences) ; alignement lexical cours ↔ questions (lexique technique = `keywords` + `<strong>` courts de tout le corpus) ; langue (mots non accentués dans le texte affiché, les `<text>` et les `<title>`/`<desc>` des SVG ; phrases > 35 mots).
- Score composite /100 dont la pondération est écrite en tête du script (fiabilité 30, variété 15, quiz 20, cours 15, évaluation 10, alignement 5, langue 5) : sert à **prioriser** les lectures, pas à juger.
- Usage : `node scripts/analyser-corpus.js [--niveaux 6e,5e] [--modules id1,id2] [--tirages 60] [--date AAAA-MM-JJ] [--sortie docs] [--json chemin]` — à relancer après un lot de corrections pour vérifier que les modules touchés ont bougé dans le bon sens.
- Réutilise `scripts/lib/extract.js` (`chargerModule`, `squeletteEnonce`), sinon un chargeur interne équivalent.
- Pièges calibrés le 2026-10-13 : lookarounds Unicode obligatoires (`\w` ne voit pas « è » et « mètres » faisait remonter un faux « tres ») ; les `<desc>` des SVG sont systématiquement non accentués (convention d'écriture, lecteurs d'écran seulement) donc pesés à 0,1 ; un écart d'ordre de grandeur n'est pas un distracteur aberrant quand la question porte sur une échelle, une puissance de dix ou une conversion.

## js/data/6e/6e-*.js *(10 modules)*
Modules pédagogiques Maths 6e : `6e-addition-soustraction`, `6e-angles`, `6e-division`, `6e-figures-geometriques`, `6e-fractions`, `6e-multiplication`, `6e-nombres-decimaux`, `6e-perimetres-aires`, `6e-symetrie-axiale`, `6e-volumes`.

## js/data/5e/5e-*.js + reperage-graphique.js *(14 modules)*
Modules Maths 5e : relatifs, fractions, proportionnalité, expressions littérales, probabilités, statistiques, géométrie, volumes. (`proportionnalite.js`, doublon de moindre qualité de `5e-proportionnalite.js`, supprimé le 2026-07-31 — retiré de `js/loader.js` DATA_FILES/MODULE_INDEX et de `sitemap.xml`.)

## js/data/4e/*.js *(12 modules)*
Modules Maths 4e : puissances, calcul algébrique, pythagore, cosinus, translations, volumes, statistiques, probabilités, etc.

## js/data/3e/*.js *(13 modules)*
Modules Maths 3e : trigonométrie, systèmes, Thalès, arithmétique, identités remarquables, équations-inéquations, fonctions, **fonctions affines et linéaires**, homothéties, sections solides, volumes, stats-probas, algorithmique.
- `3e-fonctions-affines.js` — écrit le 2026-08-16. Le croisement programme × `js/data` × chapitres composés avait montré que la notion (centrale au brevet : coefficient directeur, ordonnée à l'origine, droite, lien avec la proportionnalité) n'existait **nulle part** dans le corpus, alors que `docs/programmes-maths.md` la donnait pour faite. Déclaré dans `js/loader.js` (`DATA_FILES` + `MODULE_INDEX`), `contenu.md`.

## js/data/lycee-2nde/*.js *(14 modules)*
Modules Maths 2nde : vecteurs, fonctions affines, ensembles de nombres, calcul algébrique, équations-inéquations, fonctions (généralités, référence), repérage plan, droites-systèmes, géométrie plane, statistiques, probabilités, échantillonnage, algorithmique.

## js/data/lycee-1re/1re-*.js *(10 modules)*
Modules Maths 1re : second degré, dérivation, suites, trigonométrie, produit scalaire, géométrie repérée, polynômes, probas conditionnelles, variables aléatoires, info chiffrée.

## js/data/lycee-tle/tle-*.js *(12 modules)*
Modules Maths Tle : exponentielle-logarithme, limites, dérivation compléments, convexité, primitives-intégrales, équations différentielles, suites compléments, géométrie espace, orthogonalité, dénombrement, lois continues, logarithme.

## js/data/bts/*.js *(13 modules)*
Modules Maths BTS : fonctions réelles, dérivation, intégrales, matrices, complexes, suites, probas discrètes, stats deux variables, loi normale, Laplace, Fourier, équations diff 2.

## js/data/si-2nde/si-2nde-*.js *(5 modules)*
Modules SI 2nde : analyse fonctionnelle, chaînes énergie-info, capteurs-actionneurs, mécanique de base, programmation.

## js/data/si-1re/si-1re-*.js *(8 modules)*
Modules SI 1re : SysML, cinématique, statique PFS, logique booléenne, asservissement, énergie-rendement, RDM, POO.

## js/data/si-tle/si-tle-*.js *(7 modules)*
Modules SI Tle : dynamique PFD, énergie cinétique, asservis PID, Bode, GRAFCET, réseaux, transmission.

## js/data/si-bts/si-bts-*.js *(8 modules)*
Modules SI BTS : mécanique des solides, RDM avancée, hydraulique, électrotechnique, automatique, capteurs industriels, CAO, gestion de l'énergie.

## js/data/physique-4e/physique-4e-*.js *(6 modules, complet)*
Modules Physique-Chimie 4e : atomes et molécules, transformations chimiques, vitesse (distance/temps/mouvement), intensité et tension électrique, lois des circuits (série/dérivation), lumière (propagation, couleur).

## js/data/physique-3e/physique-3e-*.js *(6 modules, complet)*
Modules Physique-Chimie 3e : structure de l'atome et ions, réactions chimiques (équilibrage), énergie cinétique et potentielle, résistance électrique et loi d'Ohm, puissance et énergie électrique, gravitation universelle.

## js/data/physique-2nde/physique-2nde-*.js *(10 modules, complet)*
Modules Physique-Chimie 2nde : description d'un mouvement, forces (action mécanique), principe d'inertie, corps purs et mélanges, solutions aqueuses (concentration), transformation physique/chimique, modèle de l'atome, signaux et capteurs, émission/perception du son, lumière (réfraction, spectre).

## js/data/physique-1re/physique-1re-*.js *(11 modules, complet)*
Modules Physique-Chimie 1re : champ gravitationnel, champ électrostatique, cinématique, lois de Newton, travail d'une force et énergie, réaction chimique (avancement/stœchiométrie), titrage, structure des entités chimiques (Lewis), ondes mécaniques, lumière (modèle ondulatoire), circuits électriques (lois de Kirchhoff).

## js/data/physique-tle/physique-tle-*.js *(11 modules, complet)*
Modules Physique-Chimie Tle : mouvement dans un champ uniforme, satellites et planètes, dynamique newtonienne, énergie mécanique et conservation, thermodynamique (1er principe), évolution spontanée d'un système chimique, acides et bases (pH, Ka), oxydoréduction et piles, ondes et signaux (interférences/diffraction), physique quantique (dualité, niveaux d'énergie), radioactivité et réactions nucléaires.

## js/data/physique-bts/physique-bts-*.js *(10 modules, complet)*
Modules Physique-Chimie BTS : mécanique du point, statique/dynamique des fluides, thermodynamique, circuits en régime continu/sinusoïdal, optique géométrique, chimie des solutions (pH/tampons/titrages), cinétique chimique, électromagnétisme (champs, induction).

## js/data/physique-4e/*.js + physique-3e/*.js *(12 modules, complet)*
Modules Physique-Chimie collège (`level: 1`), dossiers séparés des dossiers maths `4e/`/`3e/` de même grade. 4e : atomes/molécules, transformations chimiques, vitesse, intensité/tension, lois des circuits, lumière. 3e : structure de l'atome/ions, réactions chimiques, énergie cinétique/potentielle, résistance/loi d'Ohm, puissance électrique, gravitation.

## js/data/physique-2nde/*.js + physique-1re/*.js + physique-tle/*.js *(32 modules, complet)*
Modules Physique-Chimie lycée (`level: 2`), dossiers séparés des dossiers maths `lycee-2nde/`/`lycee-1re/`/`lycee-tle/`. Seconde (10) : mouvement, forces, inertie, corps purs/mélanges, solutions, transformations, modèle de l'atome, signaux/capteurs, son, lumière. Première spé (11) : champ gravitationnel, champ électrostatique, cinématique, lois de Newton, travail/énergie, avancement de réaction, titrage, Lewis, ondes mécaniques, lumière ondulatoire, Kirchhoff. Terminale spé (11) : mouvement en champ uniforme, satellites/planètes, dynamique newtonienne, énergie mécanique, thermodynamique, évolution chimique, acides/bases, oxydoréduction, ondes/signaux, physique quantique, radioactivité. Généré le 2026-08-19 via 8 agents parallèles (un par grade, deux lots pour 2nde/1re/Tle) ; intégré dans `js/loader.js` (`DATA_FILES['physique-1']`/`['physique-2']`, `MODULE_INDEX`) depuis un worktree isolé pour ne pas perturber une session concurrente active sur `manuels-spark`.

---

## js/engines/shared.js
Utilitaires partagés entre tous les moteurs.
- `_setEngineTimeout(fn, delay)` — setTimeout tracé pour nettoyage
- `clearEngineTimers()` — vide tous les timers actifs
- `_checkModuleComplete(moduleId)` — vérifie et notifie la complétion d'un module ; déclenche `celebrate('level-complete')` (`js/components/celebration.js`) en plus du toast et du badge `addBadge('niveau-complete-{subject}-{level}', ...)` (`js/engines/companionEngine.js`) quand tous les modules d'un niveau sont complétés
- `_readNumericInput(inputEl)` — parse la saisie, applique le style d'erreur (bordure + placeholder) et retourne `null` si invalide ; factorisé depuis `exerciceEngine.js`/`evaluationEngine.js` (audit 2026-08-19, code dupliqué identique dans les deux)

## js/engines/quizEngine.js
Moteur de quiz.
- `submitQuizAnswer(moduleId, questionIndex, optionIndex)` — traite une réponse quiz ; incrémente `state.quizState.correctStreak` sur bonne réponse (remis à 0 sur erreur) et déclenche `celebrate('streak')` à la 5e bonne réponse consécutive
- `nextQuizQuestion(moduleId)` — passe à la question suivante
- `resetQuiz(moduleId)` — remet à zéro le quiz

## js/engines/exerciceEngine.js
Moteur d'exercice dynamique.
- `submitExerciceAnswer(moduleId)` — valide la réponse saisie (via `_readNumericInput`, `js/engines/shared.js`) ; mesure la durée depuis `state.exerciceState.startedAt` et l'envoie à `Storage.trackAttempt(..., durationMs)`, alimente le poids "temps anormal" du score de lacune
- `getErrorFeedback(mod, attempts)` — génère un message d'erreur adapté
- `showHint(moduleId)` / `showSolution(moduleId)` — affichent indice/solution et appellent `Storage.trackHintUsed`/`Storage.trackSolutionRevealed` (voir `js/storage.js`)
- `generateNewExercice(moduleId)` — génère un nouvel exercice aléatoire, réinitialise `state.exerciceState` (dont `startedAt`)

## js/engines/problemeEngine.js
Moteur de problème multi-étapes.
- `revealSolution(moduleId, taskIndex)` — dévoile la solution d'une étape

## js/engines/evaluationEngine.js
Moteur d'évaluation (questions numériques).
- `submitEvaluationAnswer(moduleId)` — valide une réponse d'évaluation (via `_readNumericInput`, `js/engines/shared.js`)

## js/engines/companionEngine.js
Moteur Spark Companion : remédiation, rattrapage, badges, répétition espacée (granularité module).
- `detectLacunes(moduleId)` — calcule un score de lacune pondéré par section (`quiz`/`exercice`/`probleme`) à partir de `Storage.getTracking()` : taux d'erreur 45%, score faible 20%, indice utilisé 15%, solution révélée 10%, temps anormal 10% (constantes `LACUNE_SEVERITY_THRESHOLD`, `LACUNE_SLOW_ATTEMPT_MS`) ; retourne `{ section, label, severity, reasons }[]`, une section jamais tentée obtenant une sévérité maximale
- `getRemediationRecommendations(subject, level)` — modules du sujet/niveau ayant au moins une lacune, triés par sévérité décroissante ; expose `severity`, `reasons`, `weakestSection` par module, consommé par `renderCompanionHome()` (`js/components/companion.js`)
- `generateRemedialExercise(moduleId, topic)` — génère un exercice de remédiation (quiz/exercice/problème) pour une session Companion
- `validateRemedialAnswer(moduleId, exerciseType, answer, expectedAnswer)` — valide une réponse (égalité stricte après `parseFloat`, pas de tolérance) ; appelée par `submitCompanionQuiz`/`submitCompanionExercise` (`js/components/companion.js`) qui retrouvent l'exercice via `state.companionState.remediation.currentExercises` (corrigé le 2026-08-19 : ces deux fonctions ignoraient la vraie réponse et validaient sur un raccourci codé en dur — cf. commentaires "Simplifié" retirés)
- `addBadge(badgeId, label)` — ajoute un badge (dédupliqué par id) et déclenche `celebrate('badge')` uniquement à l'ajout effectif d'un nouveau badge. Déclencheurs câblés le 2026-08-19 : `niveau-complete-{subject}-{level}` dans `_checkModuleComplete()` (`js/engines/shared.js`, quand tous les modules d'un niveau/matière sont complétés) et `rattrapage-complet` dans `_checkRemediationSessionComplete()` (`js/components/companion.js`, quand tous les exercices générés d'une session ont été tentés au moins une fois)
- `addCompanionPoints(amount)` / `initRemediationContext(moduleId)` / `trackRemediationAttempt(...)` — points, contexte de session Companion
- `completeObjective(objectiveId)` — déplace un objectif CCF de `inProgress` vers `completed`. **Toujours jamais appelée nulle part** (audit 2026-08-19, non résolu) : `state.companionState.objectives.inProgress` n'est alimenté par AUCUN code — il n'existe nulle part de liste d'objectifs CCF réels à pousser dedans. Cabler `completeObjective()` nécessite d'abord une vraie source de contenu (liste d'objectifs CCF par spécialité BTS), pas juste un appel de fonction ; non fait pour éviter d'inventer du contenu pédagogique
- `scheduleReview(moduleId, isCorrect)` — réplanifie la révision espacée d'un **module entier** sur l'échelle `SRS_LADDER_DAYS = [1,3,7,16,35]` (retour à l'échelon 0 en cas d'échec, bonus de 15 points Companion si une révision en retard est réussie) ; appelée depuis `quizEngine.js`/`exerciceEngine.js`/`evaluationEngine.js` à chaque tentative validée
- `getDueReviews()` — modules dus/en retard (triés, hors modules verrouillés/introuvables), consommé par `renderSrsReviewWidget()` (`js/views/home.js`)

---

## js/consent.js
Bannière de consentement cookies (RGPD/CNIL) ; un seul consentement global couvre pub ET mesure d'audience.
- `Consent.hasAdConsent()` — lit `Storage.getConsent('ads')`, utilisé par `analytics.js` (plus aucune publicité depuis le 2026-11-22)
- `Consent.accept()` / `Consent.reject()` — enregistrent le choix ; `accept()` déclenche `trackPageView()`
- `Consent.init()` / `Consent.showBanner()` / `Consent.hideBanner()` / `Consent.openPreferences()` — cycle d'affichage de la bannière ; `init()` **retire** un `#consent-banner` déjà présent dans le HTML servi quand le choix est déjà fait (auto-réparation d'une bannière figée dans une page pré-rendue, qui donnerait sinon l'impression que le choix RGPD est ignoré à chaque chargement)

## js/analyticsConfig.js
Point unique de contrôle du suivi d'audience (Google Analytics 4).
- `ANALYTICS_ENABLED` — `true` : suivi actif (propriété GA4 créée le 2026-07-06)
- `GA_MEASUREMENT_ID` — `G-QPNXD2D9VD`, Measurement ID de la propriété GA4 de sparklearning.fr

## js/analytics.js
Chargement différé de gtag.js (GA4) et suivi des pages vues (SPA pushState, pas de détection automatique des routes par GA4).
- `loadAnalytics()` — injecte le script `gtag.js` si `ANALYTICS_ENABLED` + `GA_MEASUREMENT_ID` + `Consent.hasAdConsent()` ; idempotent (`window._gaLoaded`)
- `trackEvent(name, params)` — événement GA4 personnalisé, mêmes garde-fous (activé + consentement) ; utilisé par `js/views/btsFed.js`
- `trackPageView()` — envoie un événement `page_view` (path/title/location courants) ; appelée depuis `js/app.js` (dispatcher `render()`) et `Consent.accept()`

## js/components/renderCours.js
Rendu HTML de l'onglet Cours d'un module (écran, pas impression).
- `renderCours(mod)` — intro, définitions, méthode, exemple, formules, illustration(s), piège, récap, application
- `coursDiagramList(c)` — liste normalisée des schémas d'un cours : `cours.diagram` (un seul, format historique) et/ou `cours.diagrams: []` (plusieurs) ; le titre de section bascule en "Illustrations" au pluriel dès qu'il y en a plus d'un ; utilisée aussi par `renderFicheCours()` pour l'impression
- `renderCoursDiagram(diagram, subjectId)` — rend une illustration au format legacy (string HTML) ou riche (objet `{svg, title, kicker, description, notes, reading, caption, theme}`) ; réutilisée par `renderFicheCours()` (`js/utils/ui-helpers.js`) pour l'impression

## js/components/moduleTabs.js
Rendu des onglets d'un module (cours / quiz / exercice / problème / évaluation / flashcards).
- `renderTabContent()` — après avoir marqué l'onglet actif, le fait défiler au centre de `.tab-bar` quand la barre déborde (mobile : six onglets pour ~350 px, « Évaluation » et « Remédiation » étaient hors écran sans indice) et rafraîchit le fondu de bord via `initScrollFades()`
- `renderTabContent()` — sélectionne et rend l'onglet actif ; passe le HTML par `convertMarkdownTables()` avant `innerHTML` pour transformer les tableaux markdown éventuels en `<table>`

## js/components/quiz.js
Rendu HTML du quiz.
- `renderQuiz(mod)` — rendu question ou résultats selon état
- `renderQuizQuestion(mod)` — HTML d'une question ; rend `q.figure` via `renderQuestionFigure()` (`js/utils/ui-helpers.js`) entre l'énoncé et les options
- `renderQuizResults(mod)` — écran de résultats

## js/components/probleme.js
Rendu HTML d'un problème.
- `renderProbleme(mod)` — rendu des étapes et boutons révéler ; `probleme.figure` (objet `{svg, caption}`) est rendu dans un `.question-figure.probleme-figure`, l'ancien `probleme.schema` (texte/ASCII) ne sert plus que de repli si `figure` est absent

## js/components/evaluation.js
Rendu HTML de l'évaluation.
- `renderEvaluation(mod)` — rendu des questions numériques ou QCM ; les questions DOIVENT suivre le schéma `{statement, type:'numeric'|'multiple-choice', answer, tolerance, unit, points, correction, figure?}` — un ancien format `{q, answer:texte}` fait planter `renderEvaluationQuestion()` sur `q.options.map` (corrigé en août 2026 sur les 5 modules `bts-prep` concernés) ; `q.figure` est rendu sous l'énoncé et dans le bloc de correction

## js/components/companion.js
Interface Spark Companion.
- `renderCompanionSession()` — l'en-tête `.session-header` (styles inline dans le composant, pas dans `css/styles.css`) est en `flex-wrap: wrap` depuis le 2026-10-13 : sur mobile, « N lacune(s) détectée(s) » débordait à droite et faisait défiler toute la page de 34 px
- `renderCompanionHome()` — accueil companion (badges, objectifs CCF) ; section "💡 À retravailler en priorité" alimentée par `getRemediationRecommendations()` (`js/engines/companionEngine.js`) : top 3 modules par sévérité, raison concrète affichée (`rec.reasons`), CTA contextuel selon `rec.weakestSection` (Revoir le cours / Refaire le quiz / Lancer un exercice ciblé / Revoir le problème)
- `renderCompanionSession(moduleId)` — session de remédiation active ; la liste des lacunes (`ctx.lacunes`) est un array d'objets `{ section, label, severity, reasons }` (pas des tuples `[topic, count]`) ; persiste les 3 exercices générés dans `state.companionState.remediation.currentExercises` pour que `submitCompanionQuiz`/`submitCompanionExercise` (ci-dessous) puissent retrouver la vraie réponse attendue
- `submitCompanionQuiz(moduleId, exerciseId, optionIndex)` / `submitCompanionExercise(moduleId, exerciseId)` — retrouvent l'exercice dans `currentExercises` et appellent `validateRemedialAnswer()` (`js/engines/companionEngine.js`), puis `_checkRemediationSessionComplete()`
- `_checkRemediationSessionComplete()` — décerne le badge `rattrapage-complet` la première fois que tous les exercices de `currentExercises` ont été tentés au moins une fois (`state.companionState.remediation.attempts`)

## js/components/contactPanel.js
Panneau de contact flottant (extrait de `js/app.js`), envoie vers Formspree.
- `toggleContactPanel()` / `closeContactPanel()` — ouvre/ferme le panneau
- `handleContactSubmit(e)` — soumet le formulaire (catégorie erreur/remarque/question) via `fetch` vers Formspree
- `_restoreContactForm()` — réinjecte le formulaire vierge après un envoi réussi
- Le panneau inclut un lien de pont (`.contact-panel-bridge-link` dans `index.html`) vers la page dédiée `/contact` (`js/views/contact.js`) pour les demandes pro (proposition/partenariat) ; bouton `#contact-toggle` avec icône SVG (plus de `?` texte)

## js/components/globalSearch.js
Recherche globale de modules (Ctrl/Cmd+K), extrait de `js/app.js`.
- `openGlobalSearchPanel()` / `closeGlobalSearchPanel()` / `toggleGlobalSearchPanel()` — ouvre/ferme le panneau
- `_findGlobalModules(query)` — cherche dans `window.MODULES` (titre/sous-titre/mots-clés), scoring léger, limite à 8 résultats
- `openModuleFromGlobalSearch(moduleId)` — ferme le panneau et navigue vers le module

## js/views/home.js
Vues globales : accueil, liste matières, niveaux, modules, détail module.
- `renderModulesList()` / `renderModuleDetail()` — `.level-switch-tabs`, `.theme-switch-tabs` et `.tab-bar` portent la classe `scroll-fade` (défilement horizontal + fondu de bord). Piège : `.level-switch-tabs` est un **frère** de `.level-switcher`, pas un enfant — le `overflow-x: auto` du switcher ne le couvrait pas et, sur mobile, la liste des modules faisait défiler toute la page de 24 px
- Cartes de navigation (matière/niveau/module/reprise/breadcrumb/prev-next) rendues en `<a href="${buildPath(...)}">` (pas des `<div onclick>`) — 2026-08-18, fix indexation Search Console : Google ne trouvait aucun lien interne crawlable, seulement 3/220 pages indexées
- `renderContinueSection()` — section "Reprendre ton parcours"
- `renderStreakBadge()` — badge streak 🔥 factorisé (utilisé par `renderHome()`, indépendamment de `renderStatsSection()`) ; affiché dès le jour 1 ("Tu démarres ta série aujourd'hui") pour renforcer l'habitude dès la première visite, message différent à partir de 2 jours
- `renderStatsSection()` — "Mes statistiques" : total global toujours visible, détail par niveau replié dans un `<details class="stats-levels-details">` pour ne pas noyer les blocs d'action au-dessus
- `renderNextStepWidget()` — widget "Prochaine étape : …" basé sur `getRecommendations()` (`js/recommendations.js`) ancré sur le dernier module visité (`getRecentModules()[0]`) ; ne s'affiche que si aucune révision n'est due (`getDueReviews()`), pour n'exposer qu'une seule action prioritaire à la fois sur l'accueil
- `renderHome()` — page d'accueil ; empile dans l'ordre `renderStreakBadge()` → `renderSrsReviewWidget()` → `renderNextStepWidget()` → `renderContinueSection()` → `renderStatsSection()` ; dernière section = CTA "Nos cahiers de révision" vers la boutique Shopify
- `renderSubjects()` — liste des matières pré-bac (exclut les matières à `section`, donc BTS FED)
- `renderLevels()` — niveaux d'une matière
- `renderModulesList()` — grille des modules d'un niveau ; matière à section : parcours par thème seul, retour vers la section
- `renderModuleDetail()` — page détail d'un module ; matière à section : fil d'Ariane « 🌡️ BTS FED › Cours › module »
- `renderSubjects()` — filtre les matières à 0 module (plus de badge "Bientôt disponible" public), affiche un court texte éditorial (`.hub-intro-text`) au-dessus de la grille ; plus d'emplacement pub sur cette page (retiré 2026-07-30)
- `renderLevels()` — affiche `subjectDef.description` en texte éditorial (`.hub-intro-text`) sous le titre
- `renderHome()` — page d'accueil, volontairement sans bloc pub (page à contenu essentiellement promotionnel, retiré suite à un rejet AdSense "contenu à faible valeur informative") ; jamais de pub non plus dans les onglets d'apprentissage actif (`module`)
- `renderSrsReviewWidget()` — encart "À réviser aujourd'hui" alimenté par `getDueReviews()` (`js/engines/companionEngine.js`), priorité la plus haute des widgets d'action de l'accueil

## js/views/confidentialite.js
Politique de confidentialité (RGPD). Section publicité retirée le 2026-11-22.
- `renderConfidentialite()` — page statique : localStorage sans compte, données Firebase pour les comptes existants (plus aucune création de compte possible depuis le 2026-10-12, section 2 reformulée), publicité AdSense non personnalisée, formulaire de contact (Formspree, bulle + page `/contact`), lecteur YouTube des vidéos BTS FED (youtube-nocookie, chargé au clic, ajouté le 2026-11-24), droits RGPD. Route `#confidentialite`, lien en footer.

## js/views/contact.js
Page de contact dédiée (question, erreur, proposition commerciale, partenariat, presse), complément pro de la bulle flottante (`js/components/contactPanel.js`).
- `renderContact()` — page statique : formulaire nom/email/catégorie (5 chips)/message. Route `#contact` (`/contact`), lien en footer.
- `handleContactPageSubmit(e)` — soumet via `fetch` vers le même endpoint Formspree que la bulle (`xnjgyrjd`), inclut `name`/`email` pour activer le reply-to natif Formspree

## js/views/btsFed.js
Page « Génie climatique » (ex-« BTS FED », renommée le 2026-12-10 ; adresses `/bts-fed` inchangées) : TD Revit / ArchiWIZARD, projet L'Escale, données `window.BTS_FED`. Bandeau « Génie climatique », fil d'Ariane « Génie climatique ». Cartes de thèmes au surtitre « Thème » (plus de code S8). Vouvoiement, comme les énoncés.
- `isBtsFedOpen()` / `isBtsFedAdmin()` / `isBtsFedClosedForViewer()` — ouverture au public pilotée par `config/settings.btsFedOpen` (Firestore, case du panneau admin), lu via `window.__sparkPlatformSettings` (posé par `_checkMaintenance()` de `js/app.js`). **Fermée par défaut** (champ absent ou lecture impossible) ; un admin voit toujours la page, avec bandeau. Fermée : `renderBtsFedMaintenance()` (avec la section « Les cours »), noindex, aucune donnée des TD chargée. Le pré-rendu CI capture l'état du moment du déploiement
- `getBtsFedTd(id)` — TD par identifiant (`td0`…`td6`)
- `renderBtsFedHome()` — sommaire : film de présentation (`BTS_FED.presentation`) puis une carte `.bts-td-card` par TD (numéro, titre, logiciel, vidéos, progression « vues », « Corrigé le … » avant la date), puis `_btsCourses()`
- `_btsCourses()` — section « Les cours » (`#bts-cours`) : modules de la matière `fed` (retirés des modules pré-bac le 2026-11-24), une carte « Tous les cours » + une par bloc S8 ; aussi affichée sur la page de maintenance
- `btsOpenCourses(themeId)` — ouvre `/modules/fed/3` filtré sur un bloc
- `_btsYtPlayer(v, tdId)` / `btsYtStart(videoId, t)` — vidéo à `youtube` : vignette du site jusqu'au clic, puis lecteur youtube-nocookie piloté par l'API IFrame (chargée au clic) ; `btsSeek()` passe par `_btsYtSeek()` ; repli sur `_btsFilePlayer()` si YouTube ne charge pas
- `_btsStarted(el)` / `_btsCompleted(el)` — suivi commun aux deux lecteurs : `video_start`, case « Vue » et `video_complete` à 90 %
- `renderBtsFedTd(id)` — en-tête (objectif + point de départ tirés de l'énoncé), boutons `download` (énoncé, corrigé, maquette, mémo), fichiers complémentaires, encadré « Valeurs pour vérifier votre travail », vidéos `preload="none"` avec vignette (`poster`), chapitres cliquables, case « Vue », points à retenir / pièges, « Revoir les notions » (modules S8), pager. Avant `disponibleLe` : corrigé, vidéos, contrôles et mémo masqués
- `_btsDisponible(td)` — date de mise en ligne atteinte (ou admin) ; simple masquage, les fichiers restent dans le dépôt public
- `btsSeek(videoId, t)` — saut à un chapitre (charge les métadonnées si `preload="none"`, puis lecture)
- `btsToggleSeen(videoId, seen)` — case « Vue » (`Storage.setBtsFedSeen`), cochée d'office à 90 % de lecture
- `btsPrintMemo(tdId)` — remplit `#bts-print-memo` et imprime : seul ce bloc sort (`body.bts-printing`, `@media print`), 2 colonnes
- Écouteurs `play`/`timeupdate`/`ended` (capture, sur `document`) et clics `a[data-bts-file]` → `trackEvent()` : `video_start`, `video_complete`, `bts_download`, `bts_print_memo`
- Styles : section « BTS FED » en fin de `css/styles.css` (`.bts-*`, accent `--fed`)

## js/data/bts-fed.js
**Généré** par `scripts/build-bts-fed.js`, ne pas éditer. `var BTS_FED = { projet, presentation: <vidéo>, tds: [{ id, num, titre, logiciel, duree, niveauGcf, objectif, depart, disponibleLe, enonce, corrige, maquette, complements, modules: [{id, titre}], controles: [{texte, video}], videos: [{ id, titre, duree, voix, url, poster, taille, chapitres: [{t, titre}], retenir, pieges, horsChamp }] }] }`. Lu aussi par `scripts/generate-sitemap.js`.

## js/auth/authService.js
Service d'authentification et d'autorisations Firestore.
- (2026-10-12) `signUpWithEmail()` et `createUserProfile()` supprimés : l'inscription publique n'existe plus ; un compte se crée dans la console Firebase (Auth + document `users/{uid}`)
- `signIn(email, password)` — connecte l'utilisateur
- `signOut()` — déconnecte
- `getPlatformSettings()` / `savePlatformSettings(data)` — lit/écrit `config/settings` (dont `maintenanceMode`)
- `getModuleAccess()` / `saveModuleAccess(statuses)` — lit/écrit `config/moduleAccess.statuses` (verrouillage/maintenance par module, lecture publique, écriture admin) : rend le verrouillage admin effectif pour tous les utilisateurs

## js/auth/authGuard.js
Vérifie l'état Firebase auth avant d'afficher l'app (profil, rôle, statut).
- `AuthGuard.init(user)` — reçoit l'utilisateur Firebase déjà résolu par l'unique listener global de `js/app.js`, charge le profil Firestore une fois ; NE s'abonne PAS lui-même à `onAuthStateChanged` (évite l'empilement de listeners imbriqués à chaque rafraîchissement de token)
- `AuthGuard.reset()` — efface `_currentUser`/`_currentProfile` (utilisé au retour en mode invité)
- `AuthGuard.isAuthenticated() / getRole() / getStatus()` — accesseurs d'état

## js/views/authView.js
Page Connexion uniquement (overlay plein `#app`, header/nav restent visibles). Email + mot de passe. L'onglet Inscription (choix du rôle élève/enseignant, codes de classe) a été **supprimé le 2026-10-12** : les comptes publics n'étaient pas utilisés ; les comptes restants (enseignants, classes, tutorat) se créent à la main dans la console Firebase. L'auth par téléphone (SMS) avait déjà été retirée (offre Blaze refusée).
- `AuthView.render(fromGuest)` — affiche l'écran de connexion (titre « Connexion » + `.auth-subtitle` précisant que tout le contenu reste accessible sans compte) ; si `fromGuest`, ajoute un bouton `.auth-close` (✕)
- `AuthView._closeToGuest()` — ferme l'écran de connexion et revient à l'accueil en mode invité (`navigate('home')`)
- `AuthView.renderPending()` — écran d'attente de validation enseignant (conservé pour d'éventuels comptes `pending` déjà existants)
- `AuthView._renderLogin()` — vrai `<form>` (soumission à Entrée), labels liés par `for`, `autocomplete` email / current-password, zone d'erreur `role="alert"`
- `AuthView._loginEmail()` — désactive le bouton et affiche « Connexion… » pendant l'appel Firebase ; ne le réactive qu'en cas d'échec (le succès est pris en charge par `onAuthStateChanged` dans `js/app.js`)

## js/views/adminPanel.js
Panneau d'administration (espace enseignant retiré le 2026-11-22) : annonce globale, mode maintenance, verrouillage/maintenance des modules, comptes, historique.
- `AdminPanel.render()` — point d'entrée async, affiche le panneau
- `AdminPanel._switchTab(tab)` — bascule entre onglets (all/modules/logs/devoirs ; `devoirs` délègue à `DevoirAdmin.render()`, voir `js/devoir/devoirAdmin.js`)
- `AdminPanel._tab` — onglet ouvert d'abord : `'devoirs'` (2026-12-19 ; avant : « Modules », qui charge tout le catalogue de cours)
- `AdminPanel._loadTab(tab)` — jeton `_jetonOnglet` : un chargement fini après un changement d'onglet n'affiche rien (le catalogue lent de « Modules » écrasait « Devoirs ») ; passe `aJour` à `DevoirAdmin.render` ; charge les données de l'onglet actif via `AuthService` ; onglet `modules` attend `ensureAllData()` avant de rendre (nécessaire car le chemin `role === 'admin'` de `js/app.js` appelle `AdminPanel.render()` directement, sans passer par `navigate()` qui charge normalement toutes les données)
- `AdminPanel._renderAll(users)` — rendu tous les comptes avec filtres de rôle (`_roleFilter`) et barre de recherche ; alimente `_allUsersCache`
- `AdminPanel._applyRoleFilter(users)` / `_setRoleFilter(role)` — filtre client-side par rôle (Tous/Élèves/Admins), combiné avec la recherche texte dans `_filterUsers`
- `AdminPanel._renderModulesTab()` — onglet "Modules" : verrouillage/maintenance par matière (`setSubjectAccessMode`) ou par module (`setModuleAccessMode`) ; réintègre l'UI qui vivait auparavant dans la page morte `renderAdminPage()` (`js/views/home.js`, supprimée) — sans cet onglet, il n'existait plus aucun moyen dans l'interface de verrouiller un module
- `AdminPanel._renderLogs(logs)` / `_renderLogsList()` — onglet Historique avec filtres par type d'action (`_logActionFilter`) et par admin (`_logAdminFilter`), calculés dynamiquement à partir des logs chargés (`_logsCache`)
- `AdminPanel._setStatus(uid, status)` — modifie le statut d'un utilisateur ; `_setRole(uid, role)` — bouton « → Admin » d'un compte élève (plus de rôle `teacher` ni de bouton « → Élève » depuis le 2026-12-15) ; `_logActionLabels` garde `teacher_*` pour les anciens journaux
- `AdminPanel._saveSettings()` — enregistre `maintenanceMode` et `btsFedOpen` (case « Page Génie climatique (/bts-fed) ouverte au public ») dans `config/settings`, et met à jour `window.__sparkPlatformSettings` pour un effet immédiat ; la case « Inscription enseignants activée » (`teacherSignupEnabled`) a été retirée le 2026-10-12 avec l'inscription publique (elle n'était d'ailleurs lue nulle part)
- `setSubjectAccessMode(subjectId, mode)` / `setModuleAccessMode(moduleId, mode)` — fonctions globales async (hors objet `AdminPanel`, extraites de `js/app.js`) : verrouillage/maintenance par matière ou par module ; calculent la carte cible puis **attendent la confirmation d'écriture** (`AuthService.saveModuleAccess()`) avant de mettre à jour `Storage`/`state.moduleAccess` et de re-render — sinon l'admin voyait le verrouillage confirmé localement même si l'écriture Firestore (lue par tous, y compris invités) avait échoué ; appelées désormais depuis l'onglet Modules d'`AdminPanel` (ex-`renderAdminPage()` de `home.js`, supprimée)

## js/devoir/devoirTd.js
Moteur pur de la rubrique TD du module devoir (sans DOM) ; global `DevoirTd` + `module.exports`, copié dans `functions/vendor/` au build.
- validerLot(lot) — erreurs françaises du lot TD
- attributionsTd(td, corrige) — une attribution publique/privée par partie
- comparerChamp(attendu, reponse) — juste, faux ou a_voir ; juste seulement à une demi-unité près de la dernière décimale écrite de l'attendu, entre cette demi-unité et 0,5 % → a_voir ; « 1.250 » pour « 1 250 » (point de milliers) → a_voir (2026-12-15) ; attendu composé (hors parenthèses, autre chose que nombre + un mot) → a_voir ; unité d'un seul côté et nombres différents → a_voir (réponse nue face à une unité : seulement sur un facteur puissance de 10)
- corrigerAuto(privee, reponse) — décide les champs courts
- cleErreur(etiquette) — clé d'erreur normalisée (aussi `DevoirSuivi.cleErreur`)
- dedoublonner(fiches) — rend les points d'erreurs répétées (`deja_comptee_dans` : partie de la 1re occurrence ; une erreur sans `critere_ids` n'est pas « déjà vue »)
- erreurPubliee(erreur, fiche) — vraie si l'erreur coûte des points dans `finale` d'une fiche comptée (ni propagée, ni remboursée, ni annulée) : règle du retour publié et de la mention « sera publiée »
- noteTd(fiches) — note sur 20 avec bonus
- `demiUnite` / `sansPointsDeMilliers` — tolérance de `comparerChamp` (2026-12-15) ; `lireNombre` renvoie aussi le nombre écrit (`brut`)

## js/devoir/devoirEngine.js
Moteur de variantes du module devoir en classe (MVP-1, 2026-11-26). Pur, sans DOM ; navigateur + Node (`module.exports`), réutilisable par les Cloud Functions. Format : `docs/evaluation/CAHIER-DES-CHARGES.md` §11 + paramètres liste `{nom, valeurs}` et ligne de catalogue `{nom, colonnes, lignes}`.
- `CHAPITRES` / `chapitreDe(id)` / `libelleChapitre(id)` — périmètre : les 16 chapitres enseignés par Dylan (dossier `Desktop/cours/Dylan` : 01…10c, 12, 13, 15, 16), avec savoir et notion ; `chapitre` obligatoire dans `valider()`
- `creerCalculateur(math)` — instance mathjs, fonctions dangereuses désactivées
- `PARTS_REPONSE_UNIQUE` (2026-12-16 : données 0,10 / méthode 0,35 / calcul 0,15 / résultat 0,15, unités = reste 0,25) et `PARTS_REPONSE_UNIQUE_SANS_DONNEES` (ancien 0,40/0,20/0,15) ; `criteresReponseUnique(total, corrige, sansDonnees)` / `baremeUnique` ; `CRITERE_DONNEES` / `aCritereDonnees(bareme)` — les copies tirées avant gardent leur barème ; `SURLIGNAGE` / `validerSurlignage(v)` — bornes du format `{indices, passages}`
- `pourStockage(ex)` / `depuisStockage(ex)` — lignes de catalogue `[[..]]` ↔ `[{v:[..]}]` (Firestore refuse les tableaux imbriqués) ; toute écriture/lecture d'exercice y passe
- `valider(ex, calc)` — `{erreurs, avertissements}` : schéma, symboles en liste blanche, toutes combinaisons calculées
- `instancier(ex, calc, {rng})` — tire valeurs, calcule données, rend énoncé/corrigé
- `variantesDistinctes(ex, calc, n, {rng})` — n variantes aux valeurs différentes
- `versReponseUnique(ex)` / `estDemarcheStandard(blocs)` — copie de l'exercice au format « bloc de réponse unique » (`format_reponse: 'unique'`, bloc `reponse` long) si ses quatre blocs suivent un barème par défaut (40/20/15/25 ou ancien 40/30/20/10) ; la banque n'est jamais modifiée
- `baremeUnique(ex, corrige)` / `criteresReponseUnique(total, corrige)` / `PARTS_REPONSE_UNIQUE` — critères `element` lus dans le bloc `reponse` : methode « Formule littérale » 40 % (sans les unités), calcul 20 %, resultat 15 %, unite « Unités » le reste, 25 % (unités des grandeurs et du résultat, jugées une seule fois) ; plus d'analyse critique depuis le 2026-12-10 ; utilisé par `construireVariante` quand `ex.format_reponse === 'unique'`
- `nombreVariantes(ex)` — produit des choix par paramètre
- `formaterNombre(x, dec, enMaths)` — `{,}` en KaTeX, `,` hors maths ; arrondi d'affichage par `arrondiFixe(x, d)` (la moitié s'éloigne de zéro, bruit flottant effacé : 9,45 → « 9,5 », pas le « 9,4 » de `toFixed`)
- `rendreGabarit(gabarit, valeurs, defs)` — `{{nom}}` selon le mode maths
- `verifierOrigine(ex, calc)` — garde-fou d'import : avec `ex.origine.valeurs`, la formule doit retrouver `ex.origine.resultat` (1 % par défaut) ; appelé par `valider()`
- `valider()` refuse aussi tout caractère de contrôle dans l'énoncé ou les étapes (barre oblique perdue : `\times` devenu tabulation)
- `rngGraine(n)` — aléatoire reproductible pour les tests
- `nouvelExercice()` / `blocsParDefaut()` — gabarit (déperditions d'un mur, chapitre 05), barème « démarche du technicien » 40/20/15/25 (`blocsDemarche(total)` : formule littérale avec unités, application numérique, résultat, unité du résultat)
- `typeExercice(ex)` / `TYPES` — `chiffre` (absent = chiffre), `redige` (éléments attendus, sans résultat), `mixte` (calcul + rédaction)
- `baremeDe(ex, elements)` — critères notés : blocs de calcul puis éléments attendus (`nature: 'element'`, `attendu`)
- `COURS` / `CATEGORIE_COURS` / `estQuestionCours(ex)` — questions de cours (2026-12-12, spec `docs/superpowers/specs/2026-12-12-questions-de-cours-design.md`) : `categorie: 'cours'`, `type: 'redige'`, sans paramètre, un seul bloc, sans média (contrôlé par `valider`) ; 3 par étudiant, `COURS.points` 3 (1 par question, barème papier : ajoutés aux exercices, total ramené sur 20)
- `assemblerQuestionsCours(questions, calc, opts)` — partie « Questions de cours » : énoncé (intro `.de-cours-intro`, `.de-cours-question` numérotées), blocs `q1…q3`, barème `q<N>_<élément>` avec `bloc` (ramené au tirage par `baremePapier` à un critère par question, 1 pt, paliers) ; intro : « Cette partie est notée sur 3 points, 1 par question »
- `noteSur20Ponderee(lignes, pas)` — ANCIEN barème (copies non converties) : lignes `{points, max, cours}` : `COURS.points` (3) × cours + 17 × exercices (sans partie cours : 20 × points / max), arrondi au pas
- `libelleAttribution(a, mot)` / `nouvelleQuestionCours()` — « Questions de cours » ou « Exercice N » (« Partie N » ; rang absent ou null : « Exercice »), utilisé par devoirCorrection et devoirCopiePdf ; gabarit de l'éditeur (ch02, conductivité thermique)
- `blocsRedige(label)` / `blocsMixte(pointsElements, label)` / `nouvelExerciceRedige()` — bloc `long: true`, partage des points, gabarit
- Tests : `node scripts/test-devoir-engine.js`
- formaterNombre — sans `decimales`, écriture scientifique française sous 10⁻⁴ (texte « 1,2 × 10⁻⁷ », KaTeX `1{,}2 \times 10^{-7}`, selon le contexte de `rendreGabarit`)
- instancier(ex, calc, opts) — refait le tirage des valeurs jusqu'à 10 fois (`opts.essais`) ; `combinaisonsAControler` (pour `valider`) : tous les coins et 20 essais aux bornes de chaque paramètre
- difficulteDe(ex) / profilDifficultes(exercices, n) / choisirSelonProfil(candidats, profil) — même profil de difficultés pour tous les étudiants d'une épreuve (sans difficulté : niveau 1)
- Dossiers type examen (2026-12-17) : `CATEGORIE_DOSSIER`, `DOSSIER` (4 questions, 40 + 4 × 90 = 400 pts), `estDossier(ex)`, `validerDossier` (appelé par `valider`), `assemblerDossier(ex, calc, opts)` / `construireDossier` — un seul tirage, une attribution : `enonce` (contexte + questions), `contexte`, `questions`, blocs `q1…q4`, critères `qN_*` avec `bloc`, un « Choix des données » commun ; `libelleAttribution` → « Dossier — titre »
- Barème papier (2026-12-18) : `PAPIER`, `ECHELLES`, `FRACTION_CHOIX`, `estBaremePapier`, `baremePapier(bareme, {cours, dossier})`, `pointsDuChoix`, `choixDepuisFraction`, `noteSur20Papier` ; `convertirFinalePapier(finale, iaCriteres, baremeAncien, papier)` (2026-12-19) — ancienne finale en points → finale papier : fraction obtenue par critère (même id ; question de cours : somme des `qN_*` du bloc) → choix le plus proche (« absent » si la proposition d'origine l'était), points du choix ; critère sans origine → `choix: null`
- `attenduCritere(critere, corrige)` (2026-12-19) — texte « Attendu » à la relecture : critère de démarche (methode, calcul, resultat, unite ; `qN_*` → `corrige.questions[N-1]`) lu dans le corrigé (formule littérale et application numérique coupées aux « = » de la 1re étape, valeur + unité, unité), sinon `critere.attendu`, sinon ''

## scripts/devoir-convertir-papier.js
Conversion des anciens devoirs (évaluations, entraînement) au barème papier (2026-12-19, spec §6.6). Admin : prod par ADC (`GOOGLE_APPLICATION_CREDENTIALS`, projet de `.firebaserc`), émulateur si `FIRESTORE_EMULATOR_HOST`. Simulation par défaut ; `--appliquer --sauvegarde-dans <dossier existant>` (sauvegarde JSON typée écrite et forcée sur disque avant toute écriture) ; `--session <id>` répétable ; `--projet`. Une transaction par copie (relue identique à la sauvegarde, sinon sautée) ; jamais `devoir_copies`, jamais `ia` ; TD ignorés ; idempotent ; rapport `.txt`/`.json` à côté de la sauvegarde ; code 3 si une copie n'est pas convertie.
- `planifierCopie(copie, prive, fiches, Moteur)` — pur : barèmes (`bareme`, `bareme_avant`, `plafond`), fiches (`finale`, `finale_avant_papier` ; sans proposition ni retouche → finale sans choix), notes (`note_estimee` si elle existait ; validée : `note_finale`, `points`, `points_max`, anciens en `*_avant_papier`), `anomalies` (copie alors laissée entière à l'ancien barème), `inhabituels` (exercices dont le barème papier a un critère hors démarche / élément / question de cours / données de dossier : barème propre ramené sur 5, section « Barèmes papier inhabituels » du rapport)
- `noteDesFiches(fiches, Moteur)` / `pointsPapier(fiches)` — mêmes calculs que `functions/src/correction.ts`
- Tests : `node scripts/test-devoir-engine.js` (plan) ; `DEVOIR_FONCTIONS_SEULE=conversion node scripts/devoir-emulateurs.js test fonctions` (`suiteConversionPapier`)

## scripts/devoir-verifier-lot.js
Vérifie un lot d'exercices avant import (validation, garde-fou, une variante affichée). Usage : `node scripts/devoir-verifier-lot.js <lot.json>`. Les lots (avec corrigés) vivent dans `Enseignement/BTS FED/production/devoirs-en-ligne/`, **jamais dans ce dépôt public**.

## js/devoir/devoirStore.js
Accès Firestore enseignant du module devoir. Collections `devoir_classes` (`{nom, annee_scolaire, etudiants:[{id, nom, actif}]}` ; ancien `mode_dys` ignoré, retiré au prochain enregistrement) et `devoir_exercices` (id du document = `ex.id`), admin seul dans `firestore.rules`.
- `listClasses()` / `saveClasse(c)` — classes (plus de suppression directe : `deleteClass`, côté serveur, efface aussi les données) ; `saveClasse` garde `code_td` (code fixe de l'espace TD, normalisé et vérifié unique par l'appelant, `null` sinon)
- `listTd()` — TD importés (`devoir_td`)
- `saveLotTd(lot, fichierPdf, {remplacer})` — refuse si `DevoirTd.validerLot` trouve des erreurs (`err.erreurs`) ou si l'id existe dans une autre version sans `remplacer` (`err.code === 'version'`) ; écrit le PDF (`devoir_td_corriges/<id>/corrige.pdf`), `devoir_td_corriges/<id>` (corrigé + `td_id`, `version`), puis `devoir_td/<id>` (lot sans `corrige`)
- `listExercices()` / `exerciceExiste(id)` / `saveExercice(ex, actif, createdAt)` — banque ; écriture complète, sans merge, via `DevoirEngine.pourStockage` / `depuisStockage`
- `setExerciceActif(id, actif)` / `deleteExercice(id)` — retrait du tirage, suppression
- `nouvelId(collection)` — identifiant Firestore généré côté client
- `trierACorriger(sessions, copies, prives)` — pure : copies rendues des séances non archivées → `{aPreCorriger:[{id, nom, session_id, titre}], aValider:[id]}` (sans correction / pré-corrigée non validée), séance la plus récente d'abord ; `module.exports` pour `node scripts/test-devoir-store.js`
- `ecouterPrives(sessionId, …)` — parties privées en direct (état de la file, note estimée)
- `trierACorriger` renvoie aussi `enCours` (copies déjà dans la file du serveur : `pre_correction.etat` `en_file`, `en_cours` ou `en_lot` — lot économique, 2026-12-19)
- `listACorriger()` — sessions et copies `rendue`/`rendue_auto` lues en parallèle, puis parties privées, puis `trierACorriger` (lecture lourde : gardée en mémoire par `DevoirAdmin._majACorriger`)

## js/devoir/devoirAntitriche.js
Moteur pur des règles anti-triche d'une évaluation (2026-12-04) ; global `DevoirAntitriche` + `module.exports`, copié dans `functions/vendor/` au build. Chargé par `index.html` (panneau) et `devoir.html` (étudiant). Spec : `docs/superpowers/specs/2026-12-04-regles-devoir-design.md`.
- `DEFAUTS` — `{sorties:'interdites', delai_perte_focus_ms:2000, quota_remplacements:2, collage:'bloque', copie_enonce:'bloquee'}` ; `copie_enonce` est toujours `'bloquee'` après `normaliser` (énoncé jamais copiable, anciens devoirs compris, 2026-12-15) ; plus de case dans le panneau
- `MODELES` — `strict` (Examen strict), `cours` (Cours ouvert : sorties notées, collage et énoncé bloqués), `entrainement` (tout libre)
- `normaliser(r)` — valeurs inconnues → défauts, délai 500–60 000 ms, quota 0–5
- `deCopie(copie)` — `copie.regles`, sinon anciens champs délai/quota
- `modeleDe(r)` — clé du modèle ou null (délai/quota ignorés hors sorties interdites)
- `phrasesEtudiant(r)` / `resume(r)` — ligne lue par l'étudiant (jamais l'IA) ; ligne pour l'enseignant ; se termine toujours par « Votre enseignant peut voir votre copie pendant l'épreuve. » (+ phrase plein écran si sorties non libres)
- `RAFALE` / `rafale(etat, t, ajout)` / `validerRafale(d)` / `texteRafale(c, ms)` — saisie en rafale (≥ 120 caractères en ≤ 3 s, un signal par champ / 30 s), validation serveur, libellé du journal
- Tests : `node scripts/test-devoir-antitriche.js`

## js/devoir/devoirAdmin.js
Onglet « Devoirs » du panneau admin (`AdminPanel._loadTab('devoirs')`). Charge mathjs 15.3.0 par CDN en arrière-plan (attendu seulement par l'éditeur et la file d'import : `_besoinCalc()`).
- `render(container, estAJour)` — banque et classes (`_lireBanque`, lecture partagée) : déjà lues → affichage immédiat puis relecture discrète (`_apresRelecture` : compteurs des sous-onglets `data-vue`, liste de la banque) ; mathjs en arrière-plan ; réveil anticipé de `FONCTIONS_ENSEIGNANT` une fois par page ; lance `DevoirCorrectionMobile.demarrer()` (envoi des corrections restées sur le téléphone)
- `_esc(s)` → `DevoirOutils.esc` (les sous-onglets délèguent à `DevoirAdmin._esc`) ; `_action(nom, donnees, succes, origine)` — appel d'une Cloud Function avec toasts, `r || {}` ou `null` si échec ; utilisée par `_action` de DevoirSessions, DevoirTdAdmin, DevoirEntrainementAdmin et `_appeler` de DevoirSuivi
- `_ouvrirExercice(id)` / `_previsualiser()` / `_enregistrerExercice()` — éditeur JSON, 3 variantes avec corrigé ; l'id ne change plus après création
- `_enregistrerTousPrets()` — enregistre d'un coup les exercices de la file sans erreur (garde-fou compris), après confirmation
- `_filtreChapitre` — filtre de la liste de la banque par chapitre (menu déroulant)
- `_filtreGenre` / `libelleType(ex)` — filtre `#dv-filtre-genre` (tout, exercices, questions de cours) ; badge « question de cours » ; bouton `#dv-nouvelle-cours` → `_ouvrirExercice(null, 'cours')` (gabarit `nouvelleQuestionCours`)
- `_importerLot(input)` / `_htmlFile()` / `_ouvrirBrouillon(i)` — file « À valider » (localStorage `spark_devoir_file_import`) alimentée par un lot JSON ; chaque exercice se relit dans l'éditeur puis sort de la file à l'enregistrement
- `_ouvrirClasse(id)` / `_ajouterEtudiants()` / `_enregistrerClasse()` — liste de noms (un par ligne), actif (« Mode Dys » retiré le 2026-12-15) ; doublons refusés ; champ « Code des TD » (`[A-Z0-9]{2,12}`, en majuscules, unique parmi les classes relues à l'enregistrement)
- `_etudiantEnregistre(classeId, etudiantId)` — l'étudiant figure-t-il dans la classe enregistrée : oui → bouton « Supprimer ses données » (`.dv-supprimer-etudiant`), non (nom tout juste ajouté) → « Retirer »
- `_saisieConforme(saisie, attendu)` — compare sans casse ni espaces en trop
- `_confirmerSuppression(question, nom?)` — exige de taper « supprimer [nom] » ; utilisé par TOUTES les suppressions définitives (exercice, classe, étudiant, devoir, brouillon, séance TD, entraînement, note, réinitialisation du suivi) ; `_saisieConforme` : casse, espaces et accents indifférents (2026-12-17)
- Suppression de plusieurs séances (2026-12-17) : `_selection` (par groupe `eval` / `td` / `ent`, survit aux reconstructions), `_supprimable(s)` (pas « ouverte »), `_htmlCaseSelection(groupe, s)` (case `.dv-sel-case`, place vide sur une séance ouverte), `_htmlBarreSelection(groupe, sessions, fonction)` (« Tout sélectionner » `#dv-sel-tout-<g>`, « Supprimer la sélection (N) » `#dv-sel-supprimer-<g>`), `_basculerSelection` / `_toutSelectionner` / `_majBarreSelection` (sans reconstruire), `_selectionnees(groupe, sessions)`, `_supprimerSessions(groupe, choisies, libelle)` — une confirmation « supprimer N <pluriel> », `deleteSession` une à une, bilan en toast ; null si rien tenté, sinon nombre supprimé
- `_supprimerEtudiant(etudiantId)` / `_supprimerClasse(id)` — confirmation « supprimer <nom> », puis `deleteStudent` / `deleteClass` ; l'éditeur garde les autres modifications en cours
- `_setVue(vue)` — sous-onglets Banque, Classes, Évaluations (`sessions`, DevoirSessions), TD (`td`, DevoirTdAdmin), Suivi, Pré-correction (`consignes`, DevoirConsignes)
- `_majACorriger()` / `_afficherACorriger()` — bandeau `#dv-a-corriger` sous les sous-onglets : « N copies à pré-corriger · M à valider » (`DevoirStore.listACorriger`), gardé en mémoire : relu au plus toutes les 2 min (`ACORRIGER_FRAIS_MS`) au changement de sous-onglet, aussitôt après toute action serveur (`invaliderACorriger`, branché sur `DevoirFirebase.apresAppel`) ou si `_majACorriger(true)` ; lectures croisées partagées (`_aCorrigerEnVol`) ; tests : `node scripts/test-devoir-admin.js`
- `_toutPreCorriger()` — « Tout pré-corriger (N) » : confirmation, `queuePreCorrection` par paquets de 200 (file du serveur) ; bandeau « K en cours de pré-correction »
- Styles : section `.dv-*` en fin de `css/styles.css`
- Téléphone (≤ 700 px, 2026-12-19) : `.ap-tabs`/`.dv-subtabs` en `touch-action: pan-x` + `overscroll-behavior-x: contain` (glisser la barre n'entraîne pas la page) ; `.ap-container` en `overflow-x: clip` (la page du panneau ne se décale jamais de côté)
- `normaliserRecherche(s)` / `correspondRecherche(ex, recherche)` (pures) / `_surRecherche` / `_surFiltre` / `_majListeBanque` — champ `#dv-recherche` de la banque (titre, id, étiquettes, chapitre ; sans casse ni accents ; tous les mots requis), combiné aux filtres, seule `#dv-banque-liste` reconstruite, sans relecture Firestore ; tests : `node scripts/test-devoir-admin.js`
- Dossiers (2026-12-17) : `libelleType` « Dossier d'examen », genre `dossier` dans le filtre de la banque, aperçu de deux variantes complètes dans `_previsualiser`

## js/flashcards.js
Flashcards générées automatiquement depuis les données cours.
- `buildFlashcardDeck(mod)` — construit le deck depuis `definitions[]`, `formulas[]`, `recap[]`
- `renderFlashcard(mod)` — rendu de la carte active
- `flipCard()` — retourne la carte

## js/chrono.js
Défi Chrono : exercices en 3 minutes.
- `initChrono(moduleId)` — démarre le défi
- `renderChrono(mod)` — rendu du chronomètre et exercice
- `submitChronoAnswer(moduleId)` — valide la réponse en mode chrono

## js/data/bts-prep/
14 modules de remise à niveau BTS (`tag: 'prep'`, `level: 3`). Chaque module : `cours` (+ `diagram` et/ou `diagrams[]`), `quiz`, `exercice.generate()`, `probleme` (avec `figure`), `evaluation`.
- Les figures sont des SVG inline utilisant EXCLUSIVEMENT les classes du thème (`frame-line`, `axis`, `grid-line`, `curve-main`, `graph-line`, `guide-line`, `plot-point`, `plot-point-alt`, `axis-label`, `annotation-label`, `tick-label`, `label-soft`) et les variables CSS (`var(--primary)`, `var(--secondary)`, `var(--accent)`, `var(--error)`) — jamais de couleur codée en dur, sinon l'illustration casse en thème sombre et à l'impression
- `exercice.generate()` renvoie `solution` en **tableau d'étapes**, jamais en chaîne : `renderSolutionSteps()` (`js/components/exercice.js`) appelle `steps.map()`, une chaîne fait planter la correction et l'écran de réussite. Neuf modules bts-prep étaient touchés, corrigés le 2026-10-13 (5c742b5).
- Gotcha récurrent : un `<text>` trop long déborde du `viewBox` et est **coupé** (pas de retour à la ligne en SVG). Garder les phrases courtes dans le SVG et déporter les explications longues dans `caption`/`notes`, qui sont du HTML et passent à la ligne

## js/recommendations.js
Recommandations adaptatives basées sur la progression.
- `getRecommendations(moduleId)` — retourne des modules suggérés

## js/utils/ui-helpers.js
Helpers de rendu et utilitaires UI partagés.
- `updateScrollFade(el)` / `initScrollFades(root)` — posent `data-fade` (`none|left|right|both`) sur chaque `.scroll-fade` selon sa position de défilement ; un `MutationObserver` sur `#app` + `resize` relancent l'init après chaque rendu, aucune vue n'a à s'en occuper
- `escapeHtml(str)` — échappement HTML partagé (auparavant dupliqué à l'identique dans `adminPanel.js`) ; ce fichier charge AVANT ce fichier dans `index.html`, donc il garde un wrapper local `_esc: function(str) { return escapeHtml(str); }` (une référence directe `_esc: escapeHtml` casserait au chargement, `escapeHtml` n'existant pas encore)
- `convertMarkdownTables(html)` — convertit les tableaux markdown (`| a | b |` + ligne `|---|---|`) présents dans le contenu (`def`, `steps`, `context`...) en vrais `<table>` HTML ; appelé sur le HTML assemblé dans `moduleTabs.js` et `renderFicheCours()`, pas dans `js/data/`
- `renderLoading()` — squelette de chargement
- `renderErreurConseil(piege)` — bloc conseil sur l'erreur classique
- `renderQuestionFigure(figure)` — rend la figure attachée à une question de quiz, un exercice généré ou une question d'évaluation ; accepte une chaîne (SVG brut) ou un objet `{svg, caption}` ; le conteneur interne réutilise la classe `.cours-diagram-stage` pour hériter du thème SVG partagé (`.curve-main`, `.plot-point`, `.annotation-label`…) tandis que `.question-figure` porte les variables `--diagram-*`

## js/devoir/devoirConsignes.js
Sous-onglet « Pré-correction » du panneau admin (2026-12-04) : lire et modifier les consignes de la pré-correction automatique, par mode (Évaluations, TD) ; aucune mention de l'IA à l'écran. Global `DevoirConsignes`.
- `render(zone)` — lit l'état par `correctionPrompts` (`action: 'lire'`)
- `_afficher()` — zone `#dvc-texte`, compteur, « Annuler les changements » / « Revenir au texte d'origine » (confirmation) / « Enregistrer », versions précédentes (« Reprendre ce texte » remet un ancien texte dans la zone, à enregistrer) ; `#dvc-perime` : alerte quand le texte d'origine a évolué depuis la modification (`perime`, ex. règle 17 « écarts avec le corrigé »)
- `_appeler(donnees, messageOk)` — `enregistrer` / `retablir`, message de résultat ; brouillons par mode dans `_brouillons` ; `_esc` délègue à `DevoirAdmin._esc`

## Module devoir en classe — MVP-2 à 4 (2026-11-27)
Rapport, décisions et gestes de mise en service : `docs/evaluation/RAPPORT-MVP-2-4.md`. Lancer : `node scripts/devoir-emulateurs.js` (essai local) ou `… test [ia|regles|fonctions|e2e]`.

## functions/src/commun.ts
Socle des Cloud Functions (europe-west1) : Firestore admin, constantes, journal.
- `exigerEnseignant(req)` — refuse si `users/{uid}.role` n'est pas admin
- `journaliser(e)` / `donneesEvenement(e)` — ajoute au journal `devoir_evenements`
- `COL`, `DEFAUTS`, `GRACE_MS`, `estActive(copie)` — noms de collections, valeurs par défaut (`COL.td`/`tdCorriges`/`tdAcces`, `COL.config` = `devoir_config`, `COL.lots` = `devoir_lots` (pré-correction économique), rangs : `COL.rang`/`rangEvenements`/`rangSaisons`/`rangCases` = `devoir_rang*`, serveur seul ; `DEFAUTS.duree_td_minutes` = 180)
- `OPTIONS` / `OPTIONS_LONGUES` — options des fonctions (région, 10 instances) ; `OPTIONS_LONGUES` (délai 540 s) pour `rankAdmin` et `manageRankSeason` seulement (import, rejeux de classe)
- `stockage()` — Storage admin chargé à la demande (démarrage à froid plus court ; mathjs et SDK Anthropic aussi différés dans `tirage.ts`/`ia.ts`)
- `estReveil(req)` / `REVEIL` — `{ ping: true }` : réponse immédiate `{ pong: true }`, en tête des fonctions de l'étudiant et, depuis le 2026-12-19, de `saveCorrection`, `validateCorrection`, `queuePreCorrection`, `createSession`, `updateSession`, `syncSession` (panneau enseignant) : réveil anticipé
- Petites fonctions communes (2026-12-15, plus de copies locales) : `STATUTS_RENDUS` (`rendue`, `rendue_auto`), `NOTE_SUR` (20), `etudiantsActifs(classe)` (sans `actif: false`), `pluriel(n, mot)`, `stable(v)` (JSON à clés triées), `millis(ts)` (0 si absente) / `millisOuNull(ts)` (null si absente)
- `DELAI_BROUILLONS_FIN_MS` (90 s ; 15 s sous l'émulateur via `DEVOIR_DELAI_BROUILLONS_FIN_MS` de `.env.local`) / `finBrouillonsTardifs(copie)` — dernière saisie d'une copie close par le temps ou par l'enseignant, acceptée pendant ce délai (la grâce du rendu volontaire `GRACE_MS` ne change pas)

## functions/src/tirage.ts
Tirage serveur avec le moteur partagé (`functions/vendor/devoirEngine.js`, copié au build par `copier-moteur.js`).
- `choisirExercices(candidats, dejaFaits, exclus, n)` — priorité aux exercices jamais faits
- `construireAttribution(ex, rang, remplace, unique)` — partie publique + partie privée (corrigé, barème) ; `unique` : exercice passé par `Moteur.versReponseUnique` au tirage (blocs publics `{id, label, long}`)
- `construireAttributionCours(questions, remplace, rang)` — onglet « Questions de cours » (rang 0, `cours: true`, blocs q1…q3) ; privée : `exercice_id: 'questions-de-cours'`, `questions` (ids tirés), barème par élément avec `bloc`
- `chargerQuestionsCours(chapitres)` / `tirerQuestionsCours(candidates, dejaFaits, exclues, n)` / `idsTires(privee)` — questions actives et valides des chapitres ; tirage jamais vues d'abord ; ids de banque d'une attribution (historique)
- `choisirExercices(candidats, dejaFaits, exclus, n, profil?)` / `profilDifficultes` — profil de difficultés commun, puis jamais faits d'abord ; `tirerAttributions` (`ESSAIS_TIRAGE` = 3) : un exercice dont aucune variante ne se calcule est écarté et remplacé ; sinon erreur qui le nomme
- Barème papier (2026-12-18) : les trois constructeurs (`construireAttribution`, `…Cours`, `…Dossier`) figent `Moteur.baremePapier(...)` dans la partie privée (`bareme`, `bareme_papier: true`, `plafond` : 6 pour un dossier, sinon `null`) ; `surlignage_note` seulement s'il reste un critère « Choix des données » (dossier). Les TD ne passent pas par là
- Dossiers (2026-12-17) : `estDossier`, `construireAttributionDossier(ex, remplace, rang)` (publique `dossier: true`, `contexte`, `questions`), `tirerDossier(dossiers, dejaFaits, exclus, remplace, rang)` (jamais vu d'abord, sinon déjà vu avec d'autres valeurs) ; `tirerAttributions(…, premierRang)`

## functions/src/session.ts
MVP-2 : sessions, entrée, brouillon, rendu.
- `appliquerSurlignage` / `surlignagesJoints` — `surlignages` de `saveDraft` / `submitCopy` validés (`DevoirEngine.validerSurlignage`) → `devoir_copies.surlignages.<attId>` ; ignorés en TD et pour la partie cours ; format invalide → `invalid-argument`
- `createSession` lit `pre_correction_auto` (absent = non) et `pre_correction_mode` (`rapide` par défaut ou `economique`, autre valeur → `invalid-argument` ; évaluations seulement) ; `fermer` et `syncSession` appellent `declencherSession` (`file.ts`)
- `createSession` / `updateSession` — crée, ouvre (code), ferme, prolonge, archive ; une nouvelle évaluation porte `format_reponse: 'unique'` (bloc de réponse unique au tirage, `demarrerCopie` ; les séances plus anciennes gardent leurs quatre blocs) ; `type: 'td'` → `creerSessionTd(d)` (un TD, sans code aléatoire, `lancer` refusé ; refusé s'il existe déjà une séance non archivée du même TD pour la classe : « Ce TD existe déjà pour cette classe : rouvrez-le. ») ; `type: 'entrainement'` → `creerSessionEntrainement` (entrainement.ts ; ouvert sans code, `lancer` et `prolonger` refusés, `regles` permis)
- `updateSession` action `rouvrir` — TD ou entraînement `terminee` → `ouverte` (même séance ; copies rendues inchangées) ; refusée pour une évaluation ou une séance archivée
- Règles anti-triche (`functions/vendor/devoirAntitriche.js`) : `createSession` lit `regles` (sinon anciens `delai_perte_focus_ms`/`quota_remplacements`) et les pose sur la session ; `joinSession` les recopie sur la copie et les renvoie dans `session.regles` ; action `regles` (évaluation brouillon ou ouverte, enseignant) : session + toutes ses copies par lots de 400, événement `regles` (`copie_id: ''`)
- `listOpenClasses` — classes ayant un devoir ouvert (premier écran étudiant), sessions TD et entraînements exclus
- `joinSession` — classe, code puis nom ; copie `en_attente` tant que l'épreuve n'est pas lancée ; `reste_minutes` si déjà lancée ; refuse une session TD ou un entraînement ; limite des tentatives : le poste d'emblée, l'adresse seulement pour un mauvais code (300 faux codes du réseau du lycée ne bloquent pas le bon)
- `normaliserCode` / `clesTentatives` / `verifierTentatives` / `noterEchec` — limiteur de codes, partagé avec `td.ts` (5 échecs par poste, 300 par adresse IP, sur 10 min)
- `echecsApres(echecs, maintenant, max)` / `estBloque(...)` — calcul pur du blocage (testé par `scripts/test-devoir-tentatives.js`)
- `appliquerBrouillon(...)` — brouillon d'une attribution ; ignore la valeur cliente d'un bloc `capture`
- `enregistrerVersion(copie, prive, att, blocs…)` — version + 1, historique privé (partagé avec `uploadCapture`)
- `lireCopieDe(tx, copieId, uid)` — copie de l'appelant ou `permission-denied` (exporté pour `td.ts`)
- `updateSession` action `prolonger` — refusée sur un TD (on prolonge une copie : `extendTdCopy`)
- `finCommune(session)` / `exigerTempsRestant(session)` — heure de fin de toute la classe (`fin_prevue`) ; un retardataire compose sur le temps restant
- `updateSession` action `lancer` / `demarrerCopie(sessionId, session, copieId…)` — tirage et départ du temps, même fin pour tous ; partie « Questions de cours » tirée en tête si `session.cours`
- Questions de cours : `createSession` refuse une question de cours dans `exercice_ids`, fige `session.cours = {ids, nb: 3, points: 4}` (null si moins de 3 questions actives sur les chapitres), renvoie `cours` et `avertissement_cours` ; `joinSession` : `session.questions_cours`
- `leaveWaiting` — l'étudiant rend son nom avant le lancement
- `saveDraft` / `submitCopy` — brouillon versionné, rendu ; temps vérifié côté serveur ; blocs inconnus refusés par `hasOwnProperty` (« constructor », « __proto__ »… ne contournent plus la longueur maximale)
- `releaseName` / `syncSession` — libère un nom (TD : supprime l'accès au corrigé de l'ancien poste) ; rend les copies expirées
- `figer(tx, ref, copie, statut…)` / `finaliserExpirees(sessionId…)` — fige une copie
- `demarrerSalleAttente(sessionId, s, debut, relance)` — un `try/catch` par copie (échec journalisé `depart_echec`, la boucle continue) → `{copies_lancees, echecs}` ; `updateSession` « lancer » sur une épreuve déjà lancée relance seulement les copies restées en salle d'attente
- `submitCopy` — dernière saisie acceptée 90 s après la clôture (`finBrouillonsTardifs`, champ `rendu_par_la_page`), renvoie `brouillons_appliques` ; journal `brouillons_fin` / `brouillons_refuses`
- Dossiers (2026-12-17) : `createSession` accepte `dossier_ids` → `session.dossiers = { ids, nb: 1 }` (dossier refusé comme exercice court ; `exercices_par_etudiant` 0 permis avec un dossier ; chapitres des questions de cours = exercices ∪ dossiers) ; `demarrerCopie` place le dossier au rang 1 ; `joinSession` renvoie `dossier: 0|1`

## functions/src/antitriche.ts
MVP-3 : perte de focus, remplacement, collage, annulation.
- `logEvent` — `saisie_rafale` (2026-12-16 : validée, compteur sur la copie, journal, plafond `RAFALES_JOURNALISEES_MAX`) ; source `plein_ecran` acceptée pour focus_perdu ; focus_perdu, focus_revenu, paste_blocked, drop_blocked (sans effet sur une copie de TD ; règles de la copie : sorties `libres` → focus ignoré, `collage: 'permis'` → collage ignoré)
- `traiterRetour(copieId, uid, o)` — mesure l'absence, remplace ou verrouille ; `notees` → événement `effet: 'tolere'` (ou `bref` sous le délai), sans remplacement, verrou ni message ; `libres` → absence en cours soldée sans rien journaliser (règle changée pendant l'absence)
- `replaceAssignment` / `cancelIncident` / `unlockCopy` — actions de l'enseignant (`replaceAssignment` sans effet sur un TD ; refusé sur une copie de promotion (C29) ; le remplaçant suit le format de réponse de la séance) ; une copie de promotion n'est jamais remplacée par l'anti-triche (dans le quota : l'incident compte, l'exercice reste, pas de verrou ; au-delà : verrouillage comme toute copie)
- `remplacerDans(...)` — onglet « Questions de cours » remplacé par 3 autres questions (jamais vues d'abord, complétées jusqu'à 3), même rang ; `messageRemplacement(delai, restants, cours)`
- Dossiers (2026-12-17) : `remplacerDans` remplace un dossier par un autre (`tirerDossier`), message « Le dossier en cours a été remplacé… »

## functions/src/entrainement.ts
Entraînement en continu (spec `docs/superpowers/specs/2026-12-08-entrainement-td-design.md`) : séance `type: 'entrainement'`, une copie par exercice (id `<séance>_<étudiant>_<rang>`, `type: 'entrainement'`, `fin` à un an : pas de minuteur), moteur `functions/vendor/devoirEntrainement.js`.
- `creerSessionEntrainement(d)` — appelée par `createSession` (`type: 'entrainement'`, `chapitres`, `regles`) : classe avec `code_td` exigée, liste figée (`DevoirEntrainement.candidats`), règles par défaut = modèle « Entraînement », `format_reponse: 'unique'`, `pre_correction_auto: true`
- `ligneEspace(sessionId, session, etudiantId)` — ligne de `joinTdSpace.entrainements` : `{session_id, titre, statut, faits, total, en_cours, termine, rendus}` (`rendus` : copies `rendue` / `rendue_auto`)
- Copie : `numero` = position fixe de l'exercice dans la liste figée (`DevoirEntrainement.numero`), renvoyé aussi par `nextTrainingExercise` (spec `docs/superpowers/specs/2026-12-10-entrainement-corrige-design.md`)
- `corrigePourEtudiant(corrige)` — corrigé de la variante sans aucun point : `resultat`, `valeur_affichee`, `unite`, `etapes`, `elements[{label, attendu}]`, `reponse_modele`
- `getTrainingCorrection({session_id, etudiant_id, copie_id?})` — étudiant (classe active ou `session.etudiants`) ; sans `copie_id` : `rendus[{copie_id, numero, rang, titre, rendue_a}]` (rang décroissant, « Mes corrigés ») ; avec : sa copie rendue → énoncé de sa variante, sa réponse, `corrige` (`corrigePourEtudiant`), attributions écartées exclues ; non rendue → `failed-precondition` ; copie d'un autre / autre séance → `not-found`. Jamais de note, barème ni commentaire
- `nextTrainingExercise({session_id, etudiant_id})` — exercice en cours (rattaché à l'appelant ; autre uid → événement `changement_poste`, absence soldée par `traiterRetour`) ou nouvel exercice parmi les non faits (`tx.create`, rejoué si deux demandes simultanées ; rang = plus haut + 1, une note supprimée laisse un trou ; poste différent de l'exercice précédent → `changement_poste` « nouvel exercice sur un autre poste ») ; `{termine}` quand la liste est épuisée ; séance fermée → « Cet entraînement est fermé. » ; exercice inscrit dans `devoir_historique` ; réponse avec `promo` (`{palier_vise, essai}` ou null). Rangs allumés (2026-12-16) : `promo_lancee` → copie de promo en cours (toute séance), `{attente_promo, copie_id, message}` tant qu'elle n'a pas de note (sans limite ; pré-correction en échec / en pause / fiche `erreur_ia` → « prévenez votre enseignant »), ou essai suivant (impossible à créer — saison disparue ou fermée, plus d'exercice au niveau — : `console.warn` et exercice de la liste, jamais bloqué) ; série périmée (`promoEnVigueur` : sa saison fermée, une autre ouverte) ignorée ; sinon choix adaptatif `DevoirRang.choisirAdaptatif` (cases lues hors transaction), tirage habituel faute de θ ; classe éteinte : inchangé
- `creerCopieExercice(tx, {sessionId, session, etudiant, uid, exercice, rang, numero, precedente, promo?, maintenant?})` — copie, partie privée, historique, événements `depart` / `changement_poste` (partagé liste / promotion)
- `startPromotion({session_id, etudiant_id})` — classe allumée, séance ouverte, `peutLancerPromo` ; exercice du chapitre de la saison au niveau `niveauPromo` (4 pour Or/Platine/Diamant, hors liste ; repli 0,75), `DevoirRang.exercicePromo` (jamais fait, puis le moins récent, le même jusqu'à 3 fois) ; copie `numero: null`, `promo: {saison_id, palier_vise, essai, niveau, seuil, difficulte}` ; `promo_lancee` écrit dans la même transaction ; idempotent (promo lancée → sa copie / son attente / son essai suivant ; essai suivant impossible → refus avec la vraie raison : « Pas de saison en cours », saison fermée, manque d'exercices) ; copie normale en cours → « Terminez d'abord votre exercice en cours. » ; série périmée (saison fermée, autre saison ouverte) ignorée : la nouvelle promo écrase `promo_lancee` (I1)
- `promoEnVigueur(tx, classeId, etat)` — `promo_lancee`, ou null si sa saison est fermée et qu'une autre saison de la classe est ouverte (sans saison ouverte : gardée, reprise à la réouverture)
- `etapePromo(tx, ctx)` — série = copies de promo (saison, palier, `debut ≥ promo_lancee.a`) ; `DevoirRang.suitePromo` (notes lues sur les copies : une série jouée n'ouvre jamais de 4e copie)
- Copies de promo exclues de `faits` / `total` (`lireCopiesEtudiant`, `ligneEspace`, C8) ; `getTrainingCorrection` renvoie `promo` (liste et copie)

## functions/src/td.ts
Rubrique TD : entrée par code fixe de classe, minuteur propre à chaque copie, attributions = parties (`functions/vendor/devoirTd.js`).
- `joinTdSpace` — code de classe → noms ; nom → TD ouverts (et TD fermés dont la copie a un `retour` publié) et état de la copie ; `entrainements` : entraînements ouverts de la classe, et fermés où l'étudiant a rendu au moins un exercice (pour relire ses corrigés) (`ligneEspace`), ouverts d'abord ; `rang` : vue publique du rang (`vueRang`, null si la classe est éteinte ; une panne du jeu ne bloque jamais l'espace TD)
- `startTdCopy` — « Commencer » : crée la copie, fin = clic + durée ; rappel sur sa copie : la renvoie telle quelle avec `maintenant` (recalage d'horloge au rechargement) ; reprise après nom libéré : accès au corrigé ouvert seulement pour une copie publiée (`accesPermis`), retiré pour une copie en cours ou non publiée ; nouvelle copie : retire l'accès du poste à ce TD ; ligne `libre` (nom libéré) dans `joinTdSpace`
- `reprendreCopiePubliee(...)` — TD fermé (`terminee` seulement, pas `archivee`) : reprise d'une copie publiée au nom libéré, minuteur inchangé
- **Invariant d'accès au corrigé** : un poste (uid) n'a `devoir_td_acces/<uid>_<td>` que s'il ne tient aucune copie de ce TD sans retour publié. Tout rattachement d'un uid à une copie non publiée retire l'accès. Effet de bord assumé : sur un poste partagé, l'accès d'une autre copie déjà publiée peut être retiré ; on le récupère par « Libérer le nom » puis reprise depuis un poste.
- `extendTdCopy` — enseignant : recule la fin d'une copie
- `resetTdCopy({copie_id})` — enseignant : remet une copie à zéro tant qu'aucune fiche de correction n'existe (copie, partie privée, accès au corrigé de son uid, captures `devoir_td/<copie>/`) ; événement `reinitialisation`
- `startTdCopy`, création d'une copie — refusée si l'étudiant a déjà une copie du même `td_id` dans une autre séance (une seule tentative par TD)
- `startTdCopy` sur une copie au temps écoulé — la rend (`rendue_auto`) au lieu de la rouvrir
- `extendTdCopy` — refuse au-delà de fin + `GRACE_MS` ; sinon fin = max(fin, maintenant) + minutes
- `etatCopie(c)` / `expiree(c)` / `constaterExpiration(ref, detail)` — état affiché ; rend une copie expirée
- `uploadCapture` — dépose une capture (JPEG/PNG/WebP, 4 Mo) dans Storage, chemin dans `reponses`
- `decoderCapture(type, base64)` / `signatureConforme(b, type)` — type, taille, octets magiques vérifiés
- `verifierBlocCapture(copie, att, bloc)` — partie active, bloc de type `capture`
- `seau()` — seau Storage par défaut (FIREBASE_CONFIG, émulateur compris)

## functions/src/retour.ts
Publication du retour d'un TD (enseignant), réservée aux sessions `type: 'td'`.
- `listTdFeedback({copie_id})` / `correctionPourEtudiant(copieId, c, corrigeIci)` — « Mes corrections » pendant un TD (2026-12-16) : identité tirée de la copie de TD en cours de ce poste ; seulement ses TD au retour publié, récents d'abord, sans barème ni IA ; refus : copie d'un autre, évaluation, entraînement, rendue, temps écoulé ; réveil `{ping}`
- `publishFeedback({session_id})` — copies `validee` : `devoir_copies.retour`, accès au PDF ; une transaction par copie (correction, copie, fiches relues) ; `{publiees, ignorees, inchangees}`
- `construireRetour(copie, correction, fiches)` — note /20, parties comptées (rang), erreurs IA uniques qui ont coûté des points (`DevoirTd.erreurPubliee`)
- `refAcces(uid, tdId)` — document `devoir_td_acces/<uid>_<td>` lu par `storage.rules`
- `accesPermis(tx, uid, tdId, copieId)` / `poserAcces(tx, uid, tdId, copieId, permis)` — invariant : accès seulement si le poste ne tient aucune copie non publiée de ce TD (sinon l'accès est retiré, même à la publication ; récupération : « Libérer le nom »)

## functions/src/notes.ts
Suppression définitive (enseignant) : notes, devoirs, et depuis le 2026-12-10 un étudiant ou une classe entière avec toutes leurs données (décision de Dylan : effacer au fur et à mesure, quand il le souhaite). Une note emporte sa copie ; le journal est gardé (événement `suppression_note`), l'historique des exercices tirés non — sauf pour un étudiant ou une classe, où tout part.
- `effacerCopie(copieId, detail, journal = true, rejeux?)` — copie, partie privée, fiches `devoir_corrections`, accès au corrigé (`refAcces`), captures `devoir_td/<copie>/`, demandes de `devoir_file`, événement de rang (`retirerRangCopie`, try/catch) ; refuse une copie en salle d'attente ou en cours ; `journal = false` : pas d'événement par copie ni de rejeu de rang ; `rejeux` (`deleteSession`, `resetClassGrades`) : un seul rejeu de rang par étudiant à la fin (`rejouerDifferes`)
- Rangs (2026-12-16) : `deleteStudent` → `purgerRangEtudiant`, `deleteClass` → `purgerRangClasse` (try/catch, avant les suppressions)
- `supprimerTout(refs)` — suppression par lots de 400
- `copiesDe(sessionIds, etudiantId?)` / `exigerAucuneCopieEnCours(copies, message)` — copies visibles et privées d'une classe (ou d'un étudiant), vérifiées avant toute écriture : jamais de suppression à moitié
- `deleteGrade({copie_id})` — une note ; un TD supprimé peut être refait
- `resetClassGrades({classe_id})` — copies à la correction validée des séances de la classe (`{supprimees, refusees}`) ; les copies non validées restent
- `deleteSession({session_id})` — devoir entier (évaluation ou séance de TD, sauf ouverte) : toutes ses copies, son code, la séance ; événement `suppression_devoir`
- `deleteClass({classe_id})` — refusé si un devoir de la classe est ouvert (nommés dans le message) ou si un étudiant compose ; efface séances (évaluations, TD, entraînements), codes, copies, journal des séances et des étudiants, historique des tirages, la classe ; un événement anonyme `suppression_classe` ; renvoie `{devoirs_supprimes, copies_supprimees}`
- `deleteStudent({classe_id, etudiant_id})` — refusé s'il compose ; ses copies de toutes les séances de la classe, son journal, son historique, son nom dans les listes `etudiants` des séances et de la classe (transaction) ; événement anonyme `suppression_etudiant` ; `{copies_supprimees}`

## functions/src/ia.ts
MVP-4 : prompt (§6), schéma, appel Anthropic, contrôles. Sans Firestore, testable seul. Moteur pur `../vendor/devoirEngine.js` (`ECHELLES`, `pointsDuChoix`).
- Barème papier (2026-12-19, `VERSION_PROMPT` 2026-12-19.1) — l'IA comprend ce que l'étudiant a voulu dire et le compare à l'attendu : un statut par critère pris dans l'échelle du critère (`echelle` « oui_non » : valide/partiel/invalide/absent ; « paliers » : tout/trois_quarts/moitie/zero ; absente → oui_non), `a_voulu_dire` (une ligne), `justification` (une phrase), `extrait_reponse`, `incertain` ; plus de points, d'étapes, d'erreurs, d'axes, d'écarts, de commentaire ni de note pour l'enseignant ; `CONSIGNE_TON` supprimée ; 16 règles
- Erreurs par exercice (`VERSION_PROMPT` 2026-12-19.2) — `REGLE_ERREURS` (règle 16, 17 règles en tout, rappel dans `CONSIGNE_STATUTS`) : liste `erreurs` `[{description, extrait_reponse}]`, une phrase factuelle chacune, cinq demandées, `ERREURS_MAX` 8 gardées par `controler` (description ≤ 600 car.), vide si tout est juste ; réponse vide : `[]`
- `SCHEMA_SORTIE` — `{attribution_id, criteres[{critere_id, statut, a_voulu_dire, justification, extrait_reponse, incertain}], erreurs[{description, extrait_reponse}], confiance, alertes}` ; `SCHEMA_SORTIE_ANCIEN` (non exporté, figé) ne sert qu'à construire `SCHEMA_SORTIE_TD`
- `construireMessage(d)` — données et réponse, sous code interne ; barème : `echelle` + `statuts_possibles` par critère (plus de `points_max`), `CONSIGNE_STATUTS` (rappel, vaut avec les consignes perso) ; réponse passée par `enDonnee` (JSON, « < » et « > » échappés) ; TD : `construireMessageTd`, inchangé
- `CONSIGNE_COURS` — un critère par question (q1…q3, paliers), `attendu` = idées attendues ; idée principale juste → au moins « trois_quarts » ; correction « en physicien »
- `CONSIGNE_DOSSIER` (2026-12-17) — critères cherchés dans leur bloc, report d'erreur signalé dans la justification du critère
- `CONSIGNE_DONNEES` — « Choix des données » (dossiers) : statuts valide/partiel/absent/invalide, justification factuelle pour l'enseignant ; bloc `<passages_surlignes>` ; `aCritereDonnees` / `estCritereDonnees` / `passagesDe` ; `citationPresente` accepte un passage surligné pour ce seul critère
- `validerSortie(brut, d)` — évaluation : critère du barème une fois chacun, statut dans son échelle, textes, `incertain` booléen, confiance [0,1], alertes connues ; TD : `validerSortieTd`, inchangé
- `controler(o, d)` — évaluation : points = `pointsDuChoix(statut, critère)`, note = somme ; citation absente de la copie, données sans passage, élément noté > 0 sans extrait, doutes → écart + incertain ; `a_voulu_dire` borné à `A_VOULU_DIRE_MAX` (300), `justification` à `JUSTIFICATION_MAX` (600) ; sortie `{attribution_id, note_proposee, note_max, criteres[{critere_id, label, points_obtenus, points_max, statut, echelle, a_voulu_dire, justification, extrait_reponse, incertain, nature?, surlignage?, bloc?}], confiance, alertes, ecarts, incertains, prioritaire}` ; TD : `controlerTd`, inchangé (`statutContredit`, points bornés, note recalculée)
- `correctionReponseVide(d)` — sans appel : « absent » (oui_non) / « zero » (paliers), `a_voulu_dire` « rien », note 0 ; TD : format d'avant
- `exigeCitation(b, d)` — `element`, et en TD `long` / `justification`
- `REGLE_EQUATIONS` (TD, règle 18) / `REGLE_EQUATIONS_EVALUATION` (règle 14) — même lecture des équations (`LECTURE_EQUATIONS`), textes produits sans LaTeX
- `textePourDetection(t)` / `texteGlisse(t)` / `consigneGlissee(d)` — consignes glissées (2026-12-15) : demandes de note, changement de rôle, « assistant : », balises et champs ; sans faux positif sur « points de mesure », « note de calcul », « correcteur PI », « Système : »
- `Reglages.systeme` `{evaluation?, td?}` — consignes de l'enseignant à la place de `PROMPT_SYSTEME` / `PROMPT_SYSTEME_TD` (schéma de sortie et contrôles inchangés)
- `blocsSysteme` / `appelerModele(reglages, d, noter?)` — prompt système en bloc `cache_control: {type: 'ephemeral'}` ; sortie structurée (`SCHEMA_SORTIE` ou `SCHEMA_SORTIE_TD`) ; `max_tokens` 32 000 ; `noter(appel)` reçoit chaque appel facturé
- `PRIX_PAR_MILLION` / `PRIX_LONGS` / `PRIX_RELEVES_LE` / `jetonsDe` / `coutEstime` / `appelIaDepuis` / `cumulerAppels` — coût en $ des appels
- `paramsRequete(r, d)` — paramètres d'une requête (non en flux), envoyés par `appelerModele` et à l'identique par un lot ; `coutEstime(…, {lot})` / `appelIaDepuis(modele, rep, id, {lot})` — demi-tarif (`REMISE_LOT`), `lot: true` sur l'appel
- `idRequete(attId, rang)` / `soumettreLot(r, demandes)` / `lireLot(r, id)` / `annulerLot(r, id)` — Message Batches (pré-correction économique) : `custom_id` = attribution (sinon `demande-<rang>`), résultats `{custom_id, texte, erreur, appel}`
- `preCorriger(d, appel)` — un nouvel essai au plus, puis erreur IA
- `PROMPT_SYSTEME_TD` / `SCHEMA_SORTIE_TD` / `VERSION_PROMPT_TD` (`td-2026-12-04.1`) — partie de TD, inchangés par le barème papier (capture `scripts/fixtures/devoir-ia-td-avant-papier.json`) ; `dejaNotees(d)` ; `construireContenu(d)` ; `capturePourIa` ; `texteEnonce(html)`

## functions/src/correction.ts
MVP-4 : fiches `devoir_corrections`, note finale dans `devoir_copies_prive.correction`.
- `passagesSurlignes` — passages de `copie.surlignages.<attId>` joints à la demande de l'IA (2026-12-16)
- Barème papier (2026-12-19) : `echelle` de chaque critère transmise à l'IA ; fiche d'évaluation : `bareme_papier`, `plafond` (6 pour un dossier) ; `finaleDepuis(proposition, bareme, td = false)` — barème papier : par critère `echelle`, `choix` (statut proposé dans l'échelle, sinon null) et points `Moteur.pointsDuChoix`, `bloc` ; plus de commentaire/axes/erreurs ; TD et ancien barème : points proposés comme avant
- `fichePapier(f)` (`bareme_papier === true`), `plafondDe(f)`, `appliquerChoix` / `appliquerPoints` (saveCorrection), `lignesPapier(fiches)` (dossier ramené sur son plafond)
- `preCorrigerCopie(copieId, {sansIa, forcer, immediat})` — corps de la pré-correction (fiches : `preparerFiche` / `ecrireProposition` / `ecrireVide` / `corrigerMaintenant` / `terminerCopie`, communs aux appels immédiats et aux lots), partagé par `runPreCorrection` et la file (`file.ts`) ; réserve la copie (`pre_correction.etat = en_cours`, 10 min) : une seconde exécution renvoie `{deja_en_cours: true}` ; copie `en_lot` lue dans la même transaction → `{deja_en_lot: true}` (sauf `immediat`) ; plafond du jour atteint → `resource-exhausted` sans fiche en erreur
- Pré-correction économique (2026-12-19) : séance `pre_correction_mode: 'economique'` (hors sans IA et `immediat`) → réponses vides écrites, le reste en un lot (`envoyerEnLot`, une réservation d'appel par demande), `devoir_lots/{id}`, `pre_correction.etat = 'en_lot'` (`{en_lot: n}` ; relance → `{deja_en_lot: true}`) ; envoi refusé → réservations rendues (`reserverAppel(false, -n)`), puis immédiat
- `releverLots(limiteMs)` / `releverLot(id)` — appelés par `balayer` : lot pris en transaction (`etat: traitement`, 10 min) ; terminé → `validerSortie`/`controler` + même écriture de fiche, coût au demi-tarif ; erreur, sortie invalide, lot introuvable → `corrigerMaintenant` ; > 24 h sans fin → `annulerLot` puis immédiat ; plafond → relu plus tard ; appel payé du lot (écrit, sauté ou repris) porté à la séance une seule fois (`noterAppelLot` : liste `comptes` des custom_id sur le lot, même transaction) ; copie supprimée ou 3 échecs → `annulerLot` (sans erreur), 3 échecs → `pre_correction.etat = 'echec'`
- `reserverAppel(entrainement)` / `appelsMaxParJour()` / `appelsMaxEntrainement()` — compteurs `devoir_tentatives/ia_<jour>` (300 par défaut) et, pour un exercice d'entraînement, `ia_entrainement_<jour>` (moitié du plafond, `DEVOIR_IA_APPELS_MAX_ENTRAINEMENT`) : l'entraînement n'épuise jamais la part des évaluations
- `ecrireNoteEstimee(copieId)` — `correction.note_estimee` (même calcul que la validation), après pré-correction et après `saveCorrection` ; puis `majRangCopie` (rangs de l'entraînement, try/catch : le jeu ne casse jamais une note) ; `validateCorrection` l'appelle aussi après sa transaction
- `traceConversion(dejaLa)` — `finale_avant_papier`, `conversion_papier` (laissés par `scripts/devoir-convertir-papier.js`) et `correction_avant_relance` (correction de l'enseignant archivée quand une copie validée est remise à revalider) reportés tels quels quand une pré-correction (relance forcée comprise) réécrit la fiche
- `noteDesFiches(fiches)` — une fiche papier → `Moteur.noteSur20Papier` (somme des exercices, dossier ramené sur 6, sur 20 au demi-point) ; sinon `Moteur.noteSur20Ponderee` (cours 3 points, exercices 17) ; utilisée par `ecrireNoteEstimee` et `validateCorrection` (TD : `DevoirTd.noteTd`)
- `runPreCorrection` — par copie, secret `ANTHROPIC_API_KEY`, option `sans_ia` ; consignes en vigueur lues par `consignesEnVigueur()` (version `enseignant-<ms>` si modifiées) ; TD : champs décidés par `DevoirTd.corrigerAuto` (source `auto`, y compris `sans_ia`), le reste à l'IA, puis dédoublonnage ; une fiche TD « sans IA » encore incomplète est reprise par un passage avec l'IA, une fiche entièrement auto est sautée
- `decisionsAuto(pa, bareme, reponses)` — critères décidés gratuitement (TD)
- `preparerTd(copieId, a, pa, bareme, reponses)` — critères auto + demande IA (captures lues dans Storage) ; champs auto joints en `reponses_deja_notees` (hors barème)
- `finaleTd(auto, proposition, bareme)` — fusion auto + IA, ordre du barème
- `dedoublonnerCopie(copieId, copie)` — une erreur technique répétée, une pénalité ; jamais de remboursement d'une réponse vide ou jugée « absente » ; `fiche.dedoublonnage[]`
- `reponseTdVide(copieId, nature, valeur)` — réponse vide (capture : aucun fichier déposé)
- `archiverProposition(dejaLa)` / `PROPOSITIONS_GARDEES` (2026-12-18) — `fiche.ia_precedentes` (3 dernières : `ia`, `note`, `note_max`, `version_prompt`, `version_code`, `archivee_a`) avant qu'une pré-correction ne remplace la proposition ; `ia.version_code` (= `VERSION_PROMPT` / `VERSION_PROMPT_TD`) ; `forcer` : saute une fiche déjà faite avec les mêmes consignes (texte et code), jamais une fiche validée ou modifiée ; `correction.note_estimee_precedente` + `relancee_a` sur la partie privée
- `saveCorrection` — modification manuelle, proposition IA conservée ; renvoie `maj_le` (ms de `updated_at` écrit avec `Timestamp.now()`, ou actuel si inchangée) à rejouer en `vue_le` ; fiche papier : `criteres: [{critere_id, choix}]` (choix hors échelle ou points seuls → `invalid-argument`), commentaire/axes ignorés, historique avec le choix d'avant ; TD et anciennes fiches : `points_obtenus` ; `vue_le` (ms de `updated_at` vu par le client) → `conflit: true` si la fiche a changé depuis (modification appliquée quand même, notée dans l'historique, sauf fiche ou copie validée entre-temps : refus, ligne suivante) ; copie déjà publiée : `prive.correction.retour_obsolete = true`
- `saveCorrection` : `conflit` ET fiche ou copie validée (validation faite ailleurs après la lecture du client) → `failed-precondition`, rien n'est écrit (2026-12-19 ; fiche identique : `inchangee`, pas de refus)
- `validateCorrection` — `note_attendue` facultatif (note sur 20 vue au récap du téléphone) : différente de la note calculée (±0,001) → `failed-precondition`, rien n'est validé ; note sur 20 au demi-point (`noteDesFiches`) ; barème papier : `points` / `points_max` après plafond (dossier sur 6) ; TD : `DevoirTd.noteTd` (bonus ajoutés aux points hors maximum, plafond 20)
- `noterAppelSession(sessionId, appel)` — cumule chaque appel facturé sur `devoir_sessions.ia_cout` {appels, jetons_entree, jetons_sortie, jetons_cache_ecriture, jetons_cache_lecture, cout_usd, appels_sans_prix, maj_a} par `FieldValue.increment` ; `coutIaFiche(avant, appels)` — champ `cout_ia` de la fiche (20 derniers appels, total)
- `saveCorrection` : fiche identique à celle enregistrée (points à ±0,005, commentaire, axes, compte_dans_note) → rien n'est écrit, `{inchangee: true}`, une copie validée garde sa note ; `validateCorrection` : lecture des fiches et écritures dans une transaction (2026-12-15)

## functions/src/rang.ts
Rangs de l'entraînement, partie interne (docs/rang/, moteur `functions/vendor/devoirRang.js`) : interrupteur par classe `devoir_config/rangs` (`classes[id].actif`, `pauses[id]`), un événement par copie notée (`devoir_rang_evenements/{copieId}`), cases b (`devoir_rang_cases/ch05_3`), état rejoué (`devoir_rang/{classe}_{étudiant}`). Aucune requête à index composite (égalité sur un champ, filtre en mémoire).
- `rangsActifs(classeId)` — classe allumée ? (config illisible : éteinte) ; `exigerRangsActifs` (exporté pour `startPromotion`)
- `noteDe(correction, erreurIa)` / `ficheEnErreurIa(copieId, tx?)` — note retenue ; une fiche `erreur_ia` (note estimée 0 faute de proposition) = pas de note, aucun événement (Q3)
- `banquePromo(chapitre)` / `compterParNiveau(exercices)` — exercices de promotion (actifs, hors papier, hors cours, niveau 2 à 5), partagés par `disponibilite` et `startPromotion`
- Moteur `devoirRang.js` : `suitePromo(essais, seuil)` (reprendre / attendre / nouvel_essai / terminee, 3 copies au plus) et `exercicePromo(candidats, historique, serie, rng)`
- `majRangCopie(copieId)` — copie d'entraînement rendue et notée (finale si validée, sinon estimée), classe allumée → crée l'événement (b de la case lu, case mise à jour par `kCase`, E avec θ du chapitre stocké ; copie vide : case intacte) ou met à jour `s`/`source`/`vide`/`promo` (copie, partie privée et événement relus dans la transaction : copie supprimée ou sans note → rien) ; chapitre et difficulté lus dans la banque, puis `session.exercices`, puis `copie.promo.niveau` (défaut 1) ; puis `rejouerEtudiant` ; ne lève jamais (`console.warn`)
- `rejouerEtudiant(classeId, etudiantId, {contexte?, marquer_vus?, objectif?})` — événements de l'étudiant + `devoir_rang` lus et écrits dans une transaction ; `DevoirRang.rejouer` ; garde objectif, gains vus, `promo_lancee` (effacée quand la série est jouée)
- `chargerContexteClasse(classeId, evenements?)` — saisons (dates en ms, réglages complétés), pauses, taille, comptes hebdomadaires de toute l'histoire de la classe (raid)
- `retirerRangCopie(copieId, {rejouer, differes?})` / `rejouerDifferes(differes)` — événement supprimé, rejeu immédiat ou différé (un par étudiant) ; classe éteinte : rejeu seulement si un état existe
- `purgerRangEtudiant(classeId, etudiantId)` / `purgerRangClasse(classeId)` — états, événements (et saisons, entrée de l'interrupteur pour une classe)
- `importerHistorique(classeId)` — copies d'entraînement notées de la classe, dans l'ordre de `rendue_a` ; θ de calibrage = rejeu des seuls événements importés de l'étudiant rendus strictement avant la copie ; second import sans effet ; `{crees}`
- `rejouerClasse(classeId)` — tous les étudiants de la classe, lecture partagée
- `vueRangLegere(classeId, etudiantId)` — `getMyRank` `leger: true` (suivi du gain) : état stocké seul passé à `vuePublique` (même liste blanche), sans relire la classe ni recompter `en_attente` (0) ; sans état stocké : vue complète
- `vueRang(classeId, etudiantId, {marquer_vus?, objectif?, contexte?, actifVerifie?})` — vue publique (`DevoirRang.vuePublique` : jamais θ ni b), raid recalculé sur les événements de la classe, `en_attente` (copies rendues sans note) ; classe éteinte : null, rien d'écrit (aussi `joinTdSpace.rang`)
- `getMyRank({session_id, etudiant_id, marquer_vus?, leger?})` / `setRankGoal({session_id, etudiant_id, index})` — étudiant ; même contrôle que `getTrainingCorrection` (`accesEntrainement` : séance d'entraînement + étudiant actif de la classe, C35, écart accepté au §5.2 du CdC) ; classe éteinte → `failed-precondition` ; `setRankGoal` : saison ouverte exigée, tous les refus avant la moindre écriture
- `manageRankSeason({action, classe_id, …})` — enseignant (délai 540 s) : `ouvrir` (chapitre, classe allumée, une saison ouverte par classe, E par défaut = taille de la liste des entraînements ouverts du chapitre, bornée 3 à 12), `fermer` (rejeu, bilan sans noms ; refermer une saison sans bilan), `rouvrir` (nouvelle période), `regler` (réglages bornés, saison ouverte) ; chaque action rejoue la classe
- `rankAdmin({action, classe_id, …})` — enseignant (délai 540 s) : `etat` (allumée ? saison ouverte ?), `interrupteur` (`actif` booléen ; `premier_allumage` écrit une seule fois, au premier allumage), `liste`, `evenements` (d'un étudiant), `annuler` / `retablir` (Retirer du jeu / Remettre), `rejouer` (« Recalculer la classe »), `disponibilite` (chapitre), `importer` (historique), `pause` (ajout / suppression), `indicateurs` (§10, `depuis`)
- `rankAdmin` « liste » (enseignant) : `{actif, allume_a (ms du dernier allumage, null si éteinte), premier_allumage (ms, référence des indicateurs ; null si éteinte ou inconnu), etats (avec θ, nom), saisons, cases, raid, pauses, evenements}` — `evenements` légers `{id, etudiant_id, chapitre, rendue_a, promo (booléen), annule, vide}` pour la projection de l'onglet « Rangs » (ni s, ni θ, ni b) ; format figé par `scripts/test-devoir-rang.js` (Task 8)

## functions/src/file.ts
File d'attente de la pré-correction (2026-12-08) : le serveur pré-corrige sans navigateur ouvert. Collection serveur seule `devoir_file` (`{copie_id, session_id, etat: en_file|en_pause|echec, origine, essais}`) ; état recopié dans `devoir_copies_prive.pre_correction` pour le panneau.
- `copiesADeclencher(session, copies, maintenant)` — pure : évaluation à `pre_correction_auto`, toutes les copies démarrées rendues ; séance fermée ou temps écoulé : rendues + verrouillées ; jamais un TD ; entraînement : toutes les rendues (et verrouillées une fois fermé)
- `declencherSession(sessionId)` / `mettreEnFile(copies, origine, forcer?, immediat?)` — dépose les copies (auto : saute toute copie déjà corrigée ou déjà en file ; saute toute copie `en_lot` sauf `immediat`)
- `onCopieEcrite` — déclencheur Firestore : une copie passe à rendue → `declencherSession` ; copie d'entraînement : seulement elle (`mettreEnFile`)
- `traiterFile` — déclencheur à la création d'un document de file : `preCorrigerCopie`, puis suppression ; plafond du jour → `en_pause` ; autre panne → `echec` ; copie supprimée entre-temps → le document part, rien n'est réécrit
- `balayer()` / `balayerDevoirs` (secret `ANTHROPIC_API_KEY`, 540 s) — toutes les 5 min : relève les lots (`releverLots`), remet en file les copies `en_lot` sans lot (`reprendreOrphelines`) ; retire les demandes dont la copie n'existe plus ; fige les copies au temps écoulé, relance les pauses (si le plafond le permet) et les documents en plan (3 essais)
- `queuePreCorrection({copie_ids, forcer?, immediat?})` — appelable enseignant (200 copies max) : boutons « Lancer la pré-correction » et « Tout pré-corriger » ; `forcer` (2026-12-18, « Relancer avec les consignes actuelles ») gardé dans le document de file (`mettreEnFile(…, forcer)`, `relancer`) et passé à `preCorrigerCopie`
- `attendreDerniereSaisie(copieId)` — `traiterFile` attend la fin de la fenêtre de dernière saisie (120 s au plus) avant de pré-corriger

## functions/src/consignes.ts
Consignes de la pré-correction modifiables par l'enseignant (2026-12-04). Document serveur seul `devoir_config/consignes_correction` (aucune règle client).
- `correctionPrompts` — appelable enseignant : `lire`, `enregistrer` (mode, texte de 200 à 40 000 caractères), `retablir` (texte d'origine) ; historique des 20 derniers textes remplacés
- `consignesEnVigueur()` — `{evaluation, td}` : texte et version (`origine` ou `enseignant-<ms>`), lu à chaque pré-correction
- `etat(doc)` / `verifierDemande(d)` / `enVigueurDepuis(doc)` — réponse de lecture, contrôle des entrées
- `base_version` (version du texte d'origine à l'enregistrement) → `perime` dans `etat` : texte de l'enseignant écrit sur un texte d'origine plus ancien (ou avant le 2026-12-10, sans version retenue)

## devoir.html
Page étudiant épurée, servie sur `/devoirs` (réécriture dans `firebase.json`). Charge `styles.css`, KaTeX, Firebase (dont `firebase-storage-compat.js` pour relire ses captures de TD), `devoirOutils.js` (en premier), `devoirFirebase.js`, `devoirEquation.js`, `devoirEditeurEquation.js` (MathLive injecté à la demande, pas de balise), `devoirAntitriche.js`, `devoirSurligneur.js`, `devoirEleve.js`, `devoirEleveTd.js`, `devoirEleveEntrainement.js`, `devoirRang.js` (moteur des rangs), `devoirEleveRang.js`. Cache `?v=130`. `body.de-page` reçoit `data-palier-vise` (couleur du palier visé, rangs allumés).

## js/devoir/devoirOutils.js
Petites fonctions d'affichage communes au module devoir (2026-12-15) ; global `DevoirOutils` + `module.exports`. Chargé par `index.html` et `devoir.html` AVANT les autres fichiers `js/devoir/` (et avant `adminPanel.js`). Jamais copié dans `functions/vendor/` : les moteurs purs partagés avec le serveur n'en dépendent pas. Tests Node : `global.DevoirOutils = require('../js/devoir/devoirOutils.js')` avant de charger un fichier qui s'en sert.
- `ms(ts)` — Timestamp, Date, `{seconds}`, nombre → millisecondes ; 0 si absente
- `estActive(copie)` — `connecte` ou `en_cours` ; copie absente : faux
- `esc(x)` — échappement HTML ; `esc(0)` donne « 0 » (contrairement à `escapeHtml`)
- `duree(minutes)` — « 1 h 30 », « 45 min » ; valeur non numérique = 0
- `fr(n)` — deux décimales, virgule (texte simple, pas le `fr()` KaTeX de `js/data/helpers.js`)
- `euros(usd)` / `TAUX_EUR_PAR_USD` (0,93) / `TAUX_RELEVE_LE` (18/12/2026) — coût de l'IA en euros, taux fixe relevé à la main (seul endroit à changer)
- Copies remplacées par une délégation : `_ms`, `_estActive`/`_active`, `_esc`, `_duree`, `_fr` de devoirEleve, devoirSessions, devoirStore, devoirTdAdmin, devoirEntrainementAdmin, devoirSuivi, devoirRapport (retiré le 2026-12-19), devoirAdmin, devoirEquation, devoirEditeurEquation, devoirCorrection, devoirEleveTd ; `AdminPanel._timeAgo`. `_fr` de devoirTdAdmin/devoirEleveTd : valeur absente → « 0 » ; `_fr` de devoirSuivi (1 décimale fixe) et `_duree` de devoirSessions (millisecondes, « 1 h 02:03 ») restent à part

## js/devoir/devoirEquation.js
Mode équation, module pur (sans DOM) ; global `DevoirEquation` + `module.exports`, chargé par `devoir.html` et `index.html`. Une réponse reste une chaîne ; équations au fil du texte entre `$…$` (`\$` = dollar écrit), anciennes lignes entières `$$<latex>$$` toujours lues.
- decouper(chaine) / assembler(segments) — chaîne ↔ segments texte/équation (`enLigne` pour `$…$`)
- normaliserLatex(latex) — une ligne, `{,}`, `*`→×, `\text{}`→`\mathrm{}`, ²³°→exposants
- estBlocEquation(bloc) — blocs libres oui ; resultat, unite, court, capture non
- latexEnTexte(latex) — repli lisible sans KaTeX
- htmlEquation(latex, enLigne) — KaTeX (`\displaystyle` en ligne), sinon repli échappé
- htmlReponse(chaine, {extraits, surligner}) — réponse de correction, équation citée surlignée
- htmlCitation(extrait, chaine) — passage cité, jamais de LaTeX brut
- Tests : `node scripts/test-devoir-equation.js` ; éditeur dans Chrome (Puppeteer, sans émulateur, réseau requis) : `node scripts/test-devoir-editeur.js` (Ctrl+Z/Ctrl+Y, Retour arrière contre une équation)

## js/devoir/devoirEditeurEquation.js
Éditeur d'équations de la page étudiant ; global `DevoirEditeurEquation`. MathLive 0.111.4 (jsDelivr) injecté par `charger()`, configuré avant le 1er champ (polices, virgule, sans sons) ; ni menu, ni clavier virtuel, ni raccourcis, ni calcul.
- charger() / disponible() — chargement non bloquant (repli après 8 s ; un MathLive arrivé plus tard active quand même l'éditeur)
- changer(pile, source) / majBudget(pile) — longueur du bloc jamais dépassée (équation ramenée à sa dernière valeur admise, `maxLength` dynamique des textes, `surLimite`)
- inserer(symbole) — palette générale de la page : dans l'équation active s'il y en a une
- focaliser(mf, position) — focus à l'image suivante (un focus immédiat sur un champ neuf est perdu)
- htmlPile(blocId, valeur, opts) / htmlContenu(valeur) — un cadre `contenteditable` `.de-eq-zone` (`.de-champ`, `data-bloc`, `aria-label`, `data-placeholder`) où texte et équations se suivent ; équations en îlots `.de-eq-inline` (KaTeX fixe `.de-eq-inline--fixe` avant montage, puis `<math-field data-bloc-eq>`) ; bouton « + Équation dans le texte », message d'indisponibilité
- insererEquation(pile, latex) / supprimerEquation — équation au curseur (espace insécable après) ; flèches et `move-out` passent du texte à l'équation et retour (sortie à droite : après l'espace)
- choisirEquation(pile, span) / oublierChoix — Retour arrière ou Suppr contre une équation : 1er appui = mise en évidence (`.de-eq-inline--choisie`), 2e = suppression ; une touche maintenue (`ev.repeat`) s'arrête devant l'équation ; dans une équation vide, Retour arrière la supprime (pas en répétition)
- annuler(pile) / retablir(pile) — Ctrl+Z, Ctrl+Y, Ctrl+Maj+Z (et menu « Annuler » du navigateur, `historyUndo`) : historique propre au cadre, texte et équations ensemble (le Ctrl+Z natif, une seule pile pour la page et les zones cachées de MathLive, est intercepté en capture). `enregistrer` (appelé par `changer`) : frappe groupée par mot (espace/Entrée closent le pas), effacement à part, geste de l'éditeur = un pas (`couper`) ; état = valeur + curseur (`foyerDe` / `restaurerFoyer`) ; `appliquerEtat` ne touche qu'une équation si elle seule diffère (`equationQuiDiffere`), sinon reconstruit le cadre ; `rattraper` note une frappe MathLive pas encore signalée
- brancher(conteneur, {surChange, surSortie, surLimite, brancherTexte, collage(type, blocId, texte), cleHistorique}) — câble une pile ou toutes celles d'un conteneur ; collage bloqué en capture sur `<math-field>` si `collage` (appelé avant le blocage ; `false` renvoyé = collage permis par les règles du devoir) ; `cleHistorique(blocId)` : l'historique d'annulation survit à la reconstruction (même clé, même valeur ; `devoirEleve` : copie|exercice|bloc)
- valeur(pile) — chaîne du bloc (`segmentsDe` puis `DevoirEquation.assembler`)
- BOUTONS / SECTIONS / commande(cmd) — palette « Formules » `aside.de-eq-palette` (dans `body`, hors de la copie reconstruite) : colonne fixe à gauche, toutes les rubriques ouvertes (`[data-section]` : recents, structures, operateurs, fonctions, grec ; `.de-eq-btn[data-cmd]`), actions « + Équation » (`[data-action=equation]`) et « unité » (`[data-cmd=unite]`) ; `body.de-avec-palette` décale la page ; visible tant qu'un cadre non figé est dans la page (MutationObserver) ; écrit dans l'équation active, sinon le cadre du focus, sinon le dernier touché (`.de-eq-pile--cible`, « Écrit dans : … »), en reprenant sa dernière équation (`reprendre`) ; dans le texte, un symbole s'écrit tel quel, une structure ou « unité » ouvre une équation ; sans MathLive, seuls les symboles restent actifs
- signeClavier(ev) — pavé numérique et « * » : le vrai signe. Texte : × − (pavé), virgule décimale (point du pavé) ; équation (capture du `keydown` du `<math-field>`) : `\times`, `{,}`, et `·` dans une unité (mode texte) ; le `-` du clavier principal reste un trait d'union
- retenir(cmd) / recents() — « Récemment utilisés » : 12 derniers boutons, sans doublon ni « unité », `localStorage` `devoir.eq.recents` (repli en mémoire)
- figer(conteneur, bool) — lecture seule au rendu ; foyer() / restaurer(conteneur, f) — focus et curseur après reconstruction (position linéaire `atomes` / `positionDe` / `placerA`)

## js/devoir/devoirFirebase.js
Appel des Cloud Functions et bascule sur les émulateurs (uniquement sur `localhost:5055`).
- `preparer()` / `brancher(app)` — avant et après `initializeApp` (appelés par `AuthService.init`) ; en émulateur : seau `demo-spark-devoir.appspot.com` et Storage sur le port 9199 (si le SDK Storage est chargé)
- `stockage()` — promesse de l'instance Storage ; SDK `firebase-storage-compat` injecté une seule fois à la demande (panneau enseignant), émulateur branché après chargement
- `apresAppel(fn)` / `_prevenir(nom)` — écouteurs prévenus après chaque appel hors réveil, réussi ou non (panneau : bandeau « à corriger » à relire)
- `appeler(nom, donnees)` — charge le SDK Functions à la demande, appelle
- `FONCTIONS_ETUDIANT` / `reveiller(noms)` — réveil anticipé (dont `nextTrainingExercise`, `getTrainingCorrection`) : `{ ping: true }` en arrière-plan, erreurs ignorées

## js/devoir/devoirEleve.js
Vue étudiant : code, nom, copie, minuteur, rendu. Application Firebase nommée `devoir` (identité anonyme séparée du site). Copie de TD (`type: 'td'`) déléguée à `DevoirEleveTd` pour l'affichage, sans anti-triche. Copie d'entraînement (`type: 'entrainement'`) : `_estEntrainement`, pas de minuteur (`reste = Infinity`), bouton « Rendre l'exercice », onglet « Exercice <rang> », écran de fin délégué à `DevoirEleveEntrainement.ecranFin` ; reprise par `nextTrainingExercise`.
- `init()` / `_reprendre()` — connexion anonyme (et réveil des 8 fonctions de l'étudiant en parallèle), reprise de la copie mémorisée (évaluation ou TD) ; recalage de l'horloge par `joinSession` (évaluation) ou `startTdCopy` (TD)
- `_ecranAccueil()` — premier écran : « Évaluation » ou « TD » ; efface le rang de l'étudiant précédent (`DevoirEleveRang.oublier`, poste partagé)
- Rangs : `_entrer` (évaluation) retire la couleur du palier visé ; onglet d'une copie de promotion « Promotion vers <palier> · essai k/3 » ; `_reprendre` relit le rang (`DevoirEleveRang.charger`) si la mémoire locale porte `rang: true`
- Onglets de la copie : partie `cours` → « Questions de cours » (`.de-onglet--cours`, en tête), exercices numérotés à partir de 1 ; salle d'attente « 3 questions de cours · N exercices » (`session.questions_cours`)
- `_ecranClasse()` / `_ecranCode()` — choix de la classe, puis code
- `_entrer(etudiantId)` — joinSession, liste des noms puis copie
- `_ecranAttente(copie)` — nom en grand jusqu'au lancement
- `CONSIGNE` — consigne générale « expliquez tout, formule en lettres avec les unités », « contrôlez votre résultat » (attente et copie) ; l'analyse critique n'est plus demandée (2026-12-10)
- Mode contrôle (évaluation seulement, 2026-12-17) : `CONSIGNE_SURLIGNEUR` (surligneur rouge = données, nom et valeur, tout surligner pénalisé ; attente et copie) ; `PENSE_BETE` / `_htmlPenseBete()` / `_brancherPenseBete()` — pense-bête de la démarche (données, formule littérale, unités, AN, résultat, conclusion) dans l'en-tête collant, clignotant ; « Arrêter le clignotement » gardé sur le poste (`CLE_PENSE_BETE_FIXE`, `_penseBeteFixe()`)
- `_surCopie(copie)` / `_ecranCopie()` — état serveur en direct, écran d'épreuve
- `_majBloc(attId, blocId, valeur)` — saisie d'un bloc : brouillon, copie locale, envoi programmé (évaluation et TD) ; un changement arrivé alors que le focus a quitté le bloc (`_focusDansBloc` : MathLive livre parfois ses dernières frappes ~10 ms après le blur) part tout de suite (renvoyé au retour d'un envoi en cours)
- `_ecranCopie()` — en-tête d'énoncé `.de-enonce-tete` (titre + surligneur, `DevoirSurligneur.appliquer` sur `.de-enonce-texte`) ; bloc `reponse` (format unique) : grand cadre, aide et texte indicatif propres ; blocs libres (`DevoirEquation.estBlocEquation`) en cadre texte + équations (`DevoirEditeurEquation.htmlPile`, `<div class="de-bloc">`, barre affichée), les autres en textarea ; palette `.de-symboles` seulement s'il reste un champ simple ; `_brancherTexte(t)` (focus, collage bloqué), `_signalerLimite()` (bandeau de longueur maximale) ; `_insererSymbole` passe d'abord par `DevoirEditeurEquation.inserer` ; `_collageBloque(type, champ|blocId)`
- `_surlignage(attId)` / `_surSurlignage(attId)` — surlignages de l'exercice joints au brouillon et au rendu (évaluation, entraînement ; jamais TD ni cours) ; phrase « Le choix des données surlignées compte dans la note » si le barème a le critère `donnees`
- Anti-triche (2026-12-16, sorties non libres) : `_pleinEcranExige` / `_demanderPleinEcran` / `_surGeste` / `_surPleinEcran` — plein écran demandé au démarrage puis au premier geste, sortie = sortie de page (source `plein_ecran`), écran « Revenir en plein écran » ; `_verrouillerClavier` / `_libererClavier` (`navigator.keyboard.lock`, Chrome/Edge) ; `_surRaccourci` (Ctrl+T/N/W/L/R, F5, Alt+←→ neutralisés) ; `_majVoile` / `_motifVoile` — voile sur l'énoncé et la saisie quand la page perd le focus ; `_htmlFiligrane` — nom de l'étudiant en filigrane (hors TD) ; `_surveillerRafale` — ≥ 120 caractères en ≤ 3 s → signal `saisie_rafale` (jamais bloquant)
- `_envoyer(attId, force)` / `_toutEnvoyer()` — brouillon automatique, reprise hors ligne ; minuterie `AUTOSAVE_MS` = 30 s (2026-12-16, suivi en direct ; était 3 min) (filet de sécurité : envoi immédiat en quittant une case, en changeant d'exercice, en quittant la page, au rendu) ; une saisie faite pendant un envoi en cours repart dès son retour (`_aRenvoyer`)
- `_majEtat()` — indicateur « Enregistré sur ce poste » (pas encore envoyé) / « Enregistré » / « Hors connexion »
- `_battement()` / `_rendre(auto, apresAttente)` — minuteur, rendu anticipé ou automatique ; TD : attend au plus 10 s une capture en route
- `_surFocus()` / `_collageBloque(type, champ)` — signale sorties de page et collages (jamais en TD, ni sorties si règles `libres`)
- `_regles()` / `_collagePermis()` — règles de la copie (`DevoirAntitriche.deCopie`), celles de `joinSession` avant la copie ; TD : tout permis ; relues à chaque geste (changement en direct)
- `_htmlRegles(classe)` / `_appliquerRegles()` — ligne `#de-regles` (confirmation du nom, attente, copie) mise à jour sans reconstruire l'écran ; classe `de-enonce-protege` sur la racine
- `_surCopieEnonce(ev)` — énoncé protégé : copy/cut/contextmenu/dragstart refusés sur `.de-enonce` (cible ou sélection), bandeau ; un frein, pas un verrou
- `_ecranFin(copie)` / `_quitterCopie()` — copie rendue : oubliée du poste (surlignages compris, `DevoirSurligneur.effacer`), bouton « Retour au premier écran » (copie d'évaluation verrouillée : reste à l'écoute, sans sortie ; exercice d'entraînement verrouillé : « Revenir à la liste » / « Aller au premier écran »)
- Quitter sans rendre (2026-12-17, entraînement et TD seulement, jamais une évaluation) : `_sortiePermise(copie)` / `_demanderSortie()` (bouton `#de-quitter` « Quitter l'exercice » / « Quitter le TD », modale : liste, premier écran, continuer) / `_quitterComposition(vers)` — saisie envoyée d'abord (captures en route, `SORTIE_ATTENTE_MS` = 8 s au plus ; le reste gardé sur le poste), copie oubliée de la page AVANT la sortie du plein écran (jamais comptée comme absence), mémoire de reprise effacée ; la copie reste en cours (« Continuer » / « Reprendre ») ; `_envoyer` ignore le retour d'un envoi d'une copie quittée
- `_rendre(auto, …)` — copie locale effacée seulement après confirmation du serveur (`brouillons_appliques`) ; refus distingués d'une coupure, une seule reprise au délai croissant (2 s → 30 s) ; `_terminer` / `_saisieIncomplete` / `_ecranFin` : « avec tout ce que vous aviez saisi » seulement si c'est vrai, sinon alerte non punitive
- `_battement` / `_alerterTemps(reste)` — réveil de `submitCopy` 2 min avant la fin ; bandeau « Il reste 5 minutes », puis « 1 minute » (pas en entraînement)
- `_texteCopie` / `_collageASoi(texte)` — recoller un texte copié ou coupé dans une réponse est permis et non signalé (jamais un texte de l'énoncé) ; glisser-déposer toujours bloqué
- `cleHistorique` passé à l'éditeur : copie|exercice|bloc (Ctrl+Z survit à la reconstruction de l'écran)
- Dossiers (2026-12-17) : onglet « Dossier d'examen » (`.de-onglet--dossier`, hors numérotation), contexte dans `.de-enonce-texte`, chaque question (`.de-dossier-question`) au-dessus de son cadre ; salle d'attente « 1 dossier d'examen · »

## js/devoir/devoirSurligneur.js
Surligneur ROUGE des données de l'énoncé (variable CSS `--surligneur-donnees`) ; global `DevoirSurligneur`, chargé aussi par `index.html` (écran de correction). Depuis le 2026-12-16, les marques d'une évaluation ou d'un entraînement partent au serveur avec le brouillon et le rendu (`{indices, passages}` → `devoir_copies.surlignages.<attId>`) et sont notées par l'IA (critère « Choix des données ») ; localStorage `spark_devoir_surligne_<copieId>_<attId>` gardé pour le rechargement, le serveur le remplit s'il est vide (autre poste). TD : marques locales seulement. Marche sur un énoncé protégé.
- htmlBouton() / brancherBoutons(racine) / basculer() / actif() — bouton « Surligneur » (classe `de-surligneur-actif` sur le corps)
- appliquer(conteneur, cle, opts) — découpe le texte en `span.de-mot` (une formule KaTeX = un mot), remet les marques ; clic ou glissé pour surligner, clic pour retirer ; `opts.surChangement` prévient la page (envoi)
- donnees(cle) / lireDonnees / ecrire / regrouperPassages(indices, mots) / passagesDe / texteMot / marquer(conteneur, indices) — `{indices, passages}` (mots consécutifs réunis) ; `marquer` sert à l'écran de correction
- effacer(prefixeCle) — oublie les marques d'une copie (écran de fin)
- decouperMots(texte) — fonction pure (mots et espaces)

## js/devoir/devoirEditeurCapture.js
Éditeur plein écran d'une capture de TD avant envoi (page étudiant) : rogner, cadres rouge/bleu, annuler (Ctrl+Z), tout recommencer, valider ; global `DevoirEditeurCapture` + `module.exports` (fonctions pures). Chargé par devoir.html avant devoirEleveTd.js.
- ouvrir(fichier) — Promesse : Blob PNG validé, ou null (Abandonner, Échap, fin de copie)
- fermer(resultat) / ouvert() — fermeture forcée (écran de fin)
- normaliserRect(x1, y1, x2, y2, l, h) — rectangle tracé, borné, entier
- epaisseur(l, h) — trait proportionnel, 3 px minimum
- calculer(ops, l, h) — rognages successifs + cadres coupés au rognage final
- COULEURS — rouge/bleu des cadres (données de l'image, valeurs fixes)

## js/devoir/devoirEleveTd.js
Écran étudiant de la rubrique TD : code de classe, nom, liste, démarrage, composition dans le fil du sujet, captures ; global `DevoirEleveTd` + `module.exports` (fonction pure).
- reduireImage(largeur, hauteur, max) — largeur ramenée à 1600 px, hauteur proportionnelle
- « Mes corrections » (2026-12-16) : `basculerCorrections` / `ouvrirCorrections` / `fermerCorrections` — bouton de l'en-tête du TD ; la composition est masquée (classe `dv-td-corrections-ouvert` sur le corps), jamais reconstruite ; minuteur visible ; « Revenir à mon TD » ; `_chargerCorrections` (`listTdFeedback`) / `_afficherListeCorrections` / `_afficherCorrection` / `_htmlRetourCorps(r, prefixe)` (rendu commun avec `ecranRetour`) / `_katexDans` ; `_surCollageGlobal` ignore le collage panneau ouvert ; rien n'est journalisé
- `_rang` — vue publique du rang (`joinTdSpace.rang`, `getMyRank`) ; null = classe éteinte : aucun widget, aucune couleur. `ecranCode` / `ecranNoms` / « Ce n'est pas mon nom » l'effacent (`DevoirEleveRang.oublier`) ; `_chargerListe` le garde et pose la couleur ; `ecranListe` passe `_rang` à `htmlSection` et branche le widget
- ecranCode() / ecranNoms() / ecranListe(tds) — entrée par joinTdSpace (`_entrainements` : section « Entraînement » de `DevoirEleveEntrainement` sous les TD), un TD par ligne ; « Voir la correction » (TD corrigé, sur ce poste ou nom libéré) ; `_reprendreIci(td)` : startTdCopy puis ouverture (nom libéré)
- ecranDemarrage(td) / _commencer(td) — annonce 3 h, confirmation, startTdCopy
- surCopie(copie) / ecranComposition(copie, zone) — énoncé construit une seule fois ; bouton « Surligneur » dans l'en-tête, marques par partie (`copieId_attId`) ; « Quitter le TD » (`#de-quitter` → `DevoirEleve._demanderSortie`, 2026-12-17 : TD laissé en cours, minuteur qui continue)
- `ecranListe` : lien « Retour au premier écran (Évaluation ou TD) » (`#dv-td-liste-accueil`, 2026-12-17)
- majCopie(copie) / afficherPartie(attId) — sommaire, captures, message ; changement de partie
- _brancherPile(el, att, bloc) — justification ou réponse longue : la textarea du sujet devient un cadre texte + équations (collage permis) ; `_surCollageGlobal` ignore `math-field`
- _brancherCapture(el, att, bloc) — zone de capture : couche `contenteditable` transparente (clic droit > Coller natif ; frappe bloquée), bouton « Coller la capture », fichier, glisser-déposer, « Modifier »
- _collerPressePapiers(attId, blocId) — navigator.clipboard.read ; repli : indique le clic droit
- _deposer(attId, blocId, fichier) — ouvre DevoirEditeurCapture ; l'image validée (gardée dans `_edites` pour « Modifier ») part par `_envoyerCapture`
- _envoyerCapture(attId, blocId, image) / _versJpeg(fichier) — JPEG 0,85, largeur ≤ 1600, puis uploadCapture
- _majCapture(attId, blocId) — « Capture déposée », aperçu local ou Storage ; « Modifier » seulement si l'image validée est sur ce poste
- ecranFin(copie) — « TD rendu », aucune note ; retour publié → `ecranRetour` ; efface la mémoire locale de la copie (poste partagé)
- ecranRetour(copie) / _lienCorrige(tdId) — note /20, parties, erreurs relevées, lien du corrigé PDF ; efface la mémoire locale (un retour se reconsulte par code + nom → « Voir la correction »)
- _retourListe() — « Retour à la liste » : liste des TD du même étudiant (code et nom gardés)
- envoisEnCours() / attendreEnvois(ms) / _majRendre() — capture en route : « Rendre le TD » désactivé
- _surGlisserGlobal(ev) — fichier lâché hors zone de capture : sans effet
- `ecranFin(copie)` — saisie ou capture non envoyée signalée (`_capturesEchouees`) ; alertes de temps par `_battement`

## js/devoir/devoirSessions.js
Sous-onglet « Évaluations » : liste, création, tableau de bord en direct (les séances de TD n'y figurent pas).
- `render(zone)` / `quitter()` — entrée (sessions `type: 'td'` et `entrainement` écartées), arrêt des écoutes
- `render(zone)` — liste déjà lue (`_sessionsLues`) : affichée tout de suite, relue, refaite seulement si elle a changé et si l'écran est toujours la liste (2026-12-19)
- `_questionsCours()` / `_htmlCours()` — questions de cours actives des chapitres choisis ; `#ds-cours` dans le résumé (« + 3 questions de cours … Elles comptent pour 3 points (1 par question), ajoutés aux exercices ; la note est ramenée sur 20. » ou « pas de questions de cours ») ; `_exercicesActifs` les écarte ; carte de session « · 3 questions de cours parmi N »
- `_surRegles` / `_choisirModele` — préfixe `den` : délégués à `DevoirEntrainementAdmin`
- Suivi en direct (2026-12-16) : bouton « Voir » par ligne de `_htmlDirect` → `_voir` / `_htmlVoir` / `_majVoir` / `_majDepuisVoir` / `_fermerVoir` / `_retirerVoir` — panneau à droite (exercice en cours, saisie rendue KaTeX, données surlignées, dernier envoi), mis à jour à chaque brouillon sans perdre défilement ni parties dépliées ; `donneesVoir(copie)` pur (`module.exports`, `scripts/test-devoir-direct.js`) ; badge « N saisie(s) en rafale »
- `_htmlCreation()` / `_htmlResume()` — parcours court « Nouveau devoir » : chapitre, difficulté (`NIVEAUX`), nombre d'exercices, temps imparti, bloc « Règles de l'épreuve » ; réglages avancés repliés ; `_prefill` (devoir dupliqué)
- `_htmlRegles(regles, prefixe)` — bloc règles : modèles (`DevoirAntitriche.MODELES`), sortie interdite/tolérée/libre, délai (s) et remplacements (si interdite), collage, copie de l'énoncé, phrase lue par l'étudiant ; `dsr` = création (`_reglesCreation`, `_poserReglesCreation`), `dsd` = tableau de bord et salle d'attente (`_enregistrerRegles` → `updateSession('regles')` à chaque changement)
- `_lireRegles(prefixe, avant)` / `_surRegles(prefixe)` / `_choisirModele(prefixe, cle)` — lecture du bloc, changement, modèle
- `_afficher()` — en tableau de bord, garde valeur et focus d'un champ du bloc règles pendant les reconstructions
- `_dupliquer(id)` — « Dupliquer » sur chaque carte : formulaire prérempli (exercices encore actifs, chapitre, classe, nombre, durée, titre, règles)
- Tableau de bord : sorties tolérées (`effet: 'tolere'`) « N sorties tolérées, durée hors de la page » ; journal : `regles` (« Enseignant »), « tolérée par les règles du devoir » ; carte et en-tête : `DevoirAntitriche.resume`
- Création : case `#ds-auto` « Pré-corriger automatiquement quand tout le monde a rendu », cochée par défaut (`pre_correction_auto`), reprise par « Dupliquer » ; liste `#ds-mode-pc` « Pré-correction : Rapide / Économique (jusqu'à 24 h, moitié prix) » (`pre_correction_mode`)
- `_creer()` — crée la session, l'ouvre aussitôt et affiche le tableau de bord avec le code ; `_ouvrir(id)` pour un brouillon
- `_ouvrirDirect(id)` / `_htmlDirect()` — tableau de bord temps réel, incidents
- `_htmlAttente()` / `_lancer()` — salle d'attente (tuiles prêt/en attente), lancement
- `_prolonger()` / `_fermer()` / `_liberer(copieId)` — actions de session
- `_annulerIncident(id)` / `_deverrouiller(copieId)` — anti-triche
- `_supprimerDevoir(id)` — « Supprimer » sur un devoir fermé ou archivé : confirmation, `deleteSession`
- `_supprimerSelection()` — devoirs cochés (groupe `eval`) : `DevoirAdmin._supprimerSessions`, puis liste relue
- `_corriger(id)` — passe la main à `DevoirCorrection`
- `_candidats()` / `_visibles()` / `_recalculer()` — exercices du chapitre, de la difficulté et de l'origine choisis ; tous retenus d'office
- `_estRedige(x)` / `_genre` — filtre « type de questions » (calculs, rédigées) dans les réglages avancés
- `_estDS(x)` / `_surPapier(x)` — tag « DS NN » ; exercice à faire avec le diagramme distribué sur papier (exclu sauf case cochée)
- `_lancer` / `_relancerDepart` / `_apresDepart` / `_htmlEchecsDepart` — bilan du lancement (copies démarrées, départs impossibles), bouton « Relancer le départ » ; journal : `depart_echec`, `brouillons_fin`, `brouillons_refuses` ; règle « énoncé protégé » affichée, plus de case (2026-12-15)
- Dossiers (2026-12-17) : `_avecDossier`, `_dossiers()`, `_htmlDossier()` (« Dossier d'examen : Aucun / 1 dossier par étudiant », durée indicative) ; `_creer` envoie `dossier_ids`, 0 exercice court permis ; `_exercicesActifs` exclut les dossiers

## js/devoir/devoirCorrection.js
Relecture des copies : liste triée (confiance basse en tête), copie par copie, validation. Page enseignant sans mention de l'IA (libellés « pré-correction », « proposition », « proposé » ; ni modèle ni version de prompt affichés), vérifié par le test e2e de relecture.
- `ouvrir(zone, session, {retour, libelle})` — écoute copies et fiches ; lien de retour vers Évaluations (défaut) ou TD
- `_aRelancer()` / `_relancerConsignes()` (2026-12-18) — bouton « Relancer avec les consignes actuelles (N) » (évaluations, entraînement ; pas en TD) : copies pré-corrigées non validées → `queuePreCorrection` avec `forcer: true`, confirmation avec coût estimé ; colonne note estimée « (avant : x) » (`correction.note_estimee_precedente`) ; fiche : « Proposition précédente : x / y » (`fiche.ia_precedentes`) ; en-tête « Coût de la pré-correction pour ce devoir : ≈ x € » (`session.ia_cout`, `DevoirOutils.euros`)
- `surlignageDe` / `_marquerSurlignages` / `_htmlPassages` — énoncé avec les mots surlignés par l'étudiant (rouge, mêmes indices), liste des passages (« non notées » si copie tirée avant le critère) ; badge « Données surlignées » sur la fiche du critère `donnees`
- `_htmlExercice(...)` — copie de TD : délègue à `DevoirCorrectionTd.htmlCarte` ; partie cours : titre « Questions de cours » et badge « 3 points, 1 par question »
- `_sansDoute()` / `_validerSansDoute()` — TD : « Valider les copies sans point à voir » (aucune fiche prioritaire, en erreur IA ou avec une réponse à voir), après confirmation, `validateCorrection` une à une
- `_groupeTd()` / `_validables()` / `_validerTout()` — sous-onglet TD (TD et entraînement) : « Valider toutes les copies (N) » (`#dc-valider-tout`) : copies `a_relire` sans fiche en erreur IA, réponses à voir comprises (notées avec les points des fiches) ; jamais une copie en cours, en file ou sans fiche (nommées dans la confirmation « Non touchées ») ; rien n'est supprimé
- `_validerLot(cibles)` — validation une à une, état relu avant chaque copie (copie changée entre-temps : laissée telle quelle, nommée)
- `libelleExercice(copie, a)` (pure, testée) — copie de promotion des rangs : « Promotion vers <Palier> · essai k » (titre de l'exercice et étiquette dans la liste) ; sinon numéro fixe (entraînement) ou « Exercice <rang> »
- `_prochaine(saufId)` — copie suivante à corriger (`a_relire`, ordre de la liste) ; après « Valider la copie » : bouton `#dc-prochaine` « Copie suivante à corriger : <nom> → » (focus, `_apresValidation`), sinon `#dc-plus-rien` ; téléphone : `.dc-barre-prochaine` à côté de « Validée : … »
- `_lancer(aLaMain)` — pré-correction : `queuePreCorrection` (file du serveur, la page peut être fermée) ; « Corriger à la main » : `runPreCorrection` copie par copie
- `_etat(c)` / `_enFile(c)` — état d'une copie, dont `en_file` (pré-correction en cours ; `pre_correction.etat = 'en_lot'` : « pré-correction économique en cours »), pause du plafond ; bannière `texteAvancement(immediates, enLot)` (pure : « N copies en pré-correction économique, résultat sous 24 h au plus ») ; `estimee` ; parties privées écoutées en direct (`DevoirStore.ecouterPrives`)
- Liste : colonnes Étudiant, Copie (entraînement : titre de l'exercice devant l'état), Correction, Note estimée (`≈ 12,5 / 20`), Note finale ; plus de colonne « À regarder » (les signalements restent dans la copie)
- Téléphone (≤ 700 px, `_mobile()`) : liste en cartes (`.dc-table`, `data-label`), boutons − / + (`_pas`, anciennes fiches et TD ; barème papier : sélecteur pleine largeur à 44 px), corrigé replié, barre fixe `.dc-barre-mobile` (précédente, valider, suivante), aussi affichée sur ordinateur (collée en bas, rappel des raccourcis, 2026-12-15)
- `_htmlCopie()` / `_htmlFiche(a, fiche, pa)` — réponse à gauche, correction à droite ; élément attendu, passage cité, doute de l'IA ; bloc « Écarts avec le corrigé » (`ia.ecarts_corrige` : Dans la copie / Attendu / Manque, échappés) avant les étapes ; titre d'un exercice d'entraînement : « Exercice <numéro fixe> »
- `_surligner(texte, extraits)` / `_ecartCitation(t)` — passages cités surlignés dans la copie ; écart de citation ou de points
- `SEUIL_CONFIANCE` (0,6, comme `functions/src/ia.ts`) / `_htmlSignauxIa(ia, {intitule, unite, titreEcarts})` — en-tête d'une proposition (note proposée, confiance, signaux, écarts), commun à l'évaluation (« critère(s) ») et au TD (`DevoirCorrectionTd`, « réponse(s) », « À vérifier »)
- `_htmlReponse(b, texte, extraits)` / `_htmlCitation(extrait, texteCopie)` / `_texteCopie(reponses)` — équations rendues par KaTeX via `DevoirEquation`, jamais de LaTeX brut ; passages cités (texte et équations) surlignés dans un bloc long seulement
- `_enregistrer(ficheId, avecRetour)` / `_valider()` — saveCorrection, validateCorrection
- `_aCopiePdf(c)` / `_htmlBoutonCopiePdf(c, id)` / `_copiePdf(copieId)` — « Copie à rendre (PDF) » sur chaque copie validée (liste et bas de la copie ; pas en TD) : `DevoirCopiePdf.ouvrir`
- `ficheModifiee(fiche, donnees)` (pure) / `_confirmerRetraitNote(copieId)` — rien n'est envoyé sans vrai changement (points, ou `choix` au barème papier) ; copie validée : confirmation (note retirée jusqu'à la nouvelle validation)
- Barème papier (2026-12-19) : `estFichePapier(fiche)` / `_htmlFichePapier(fiche, pa, texteCopie, entete)` — par critère libellé et points (« 1 / 2 »), « Il a voulu dire » (`ia.criteres[i].a_voulu_dire`, omis sur une fiche convertie), « Attendu » (`pa.bareme[i].attendu`), sélecteur radio `.dc-choix` (`role="radiogroup"`, flèches du clavier ; coché : `--choix-oui` / `--accent` / `--choix-non`, ≥ 4,5:1 en clair et en sombre, comme `.dcm-option`) pré-réglé sur `finale.criteres[i].choix`, « Proposé : … », « Pourquoi » replié (justification, passage cité) ; « Erreurs relevées » en tête (`ia.erreurs`, une phrase et le passage cité ; « Aucune erreur relevée. » ; rien sur réponse vide ou proposition sans liste) ; total `totalPapier` (= `DevoirCopiePdf.total`, dossier « 15,5 / 21 → 4,4 / 6 ») ; ni écarts, démarche, commentaire, axes, remarque ni − / + ; TD et anciennes fiches : rendu en points inchangé
- « Attendu » : `DevoirEngine.attenduCritere(critere, pa.corrige)` ; `estFichePapier` = `bareme_papier === true` (comme le serveur) ; `_plafond(fiche, pa)` ; en-tête « Proposition : 15,5 / 21 → 4,4 / 6 » (option `total` de `_htmlSignauxIa`)
- `libelleChoix(choix)` (pure) — Oui / Partielle / Non (absent → Non) ; Tout / ¾ / ½ / 0 ; `vueLe(fiche, majLe)` (pure) — `vue_le` envoyé à saveCorrection (`data-vue-le` de la carte, `_majLe` ← `maj_le` après chaque enregistrement) ; `conflit` → avis « Cette copie a été modifiée ailleurs entre-temps ; votre choix a été enregistré. » et écran relu
- `grouperParEtudiant(copies, etatDe)` (pure) / `_htmlGroupe` / `_basculerGroupe` / `_toutDeplier` — entraînement : un groupe repliable par étudiant (« N à relire ») ; `_ordre` et `_prochaine` suivent les groupes
- `raccourci(ev, enSaisie)` (pure) / `_surTouche` — Ctrl+Entrée valider, Alt+← / Alt+→ copie précédente / suivante (jamais dans un champ, sauf Ctrl+Entrée) ; `_boutonsValidation` réactive les deux boutons Valider après un échec ; `_htmlFicheIncomplete` : fiche sans `finale`
- Téléphone (2026-12-19) : `_telephone()` — copie d'évaluation ou d'entraînement sur écran étroit tactile → `_afficher` délègue à `DevoirCorrectionMobile.html()` (repère de lecture gardé) ; `ouvrir` lance `DevoirCorrectionMobile.demarrer()` ; `_htmlVersionTelephone()` (« Version téléphone ») ; ligne `#dc-file-locale` dans la liste ; écoute silencieuse hors connexion
- Tests : `node scripts/test-devoir-correction.js`

## js/devoir/devoirCorrectionMobile.js
Correction au pouce sur téléphone (évaluations, entraînement ; jamais un TD) : une copie à la fois, réponse en haut (équations coupées aux « = »), critères « à voir » ouverts, « sûrs » repliés, barre fixe (‹ · Récap · ›), écran récap, hors connexion (file locale, pas de service worker). Chargé après devoirCorrection.js (index.html).
- `estTelephone()` / `materielTelephone()` — pointeur grossier et (largeur ≤ 700 px ou hauteur ≤ 500 px : iPhone en paysage), sauf `sessionStorage.dc_version = 'ordinateur'` (`_versionOrdinateur` / `_versionTelephone`)
- `trier(criteresFinale, criteresIa)` (pure) — `{ aVoir, surs }` : incertain, Partielle/¾/½, sans proposition (ou proposition hors échelle), sans choix → à voir
- `FileLocale` (pure sur stockage injecté, `utiliser(s)`) — clé `spark_devoir_corr_<copie>` : `noter`, `enAttente`, `retirer(…, jusqua)`, `majVueLe`, `demanderValidation(id, note20)`, `validationDemandee`, `noteValidation` (note du récap gardée avec la validation), `oublierValidation`, `copies`, `compte`, `persistant` (repli mémoire)
- `appliquerChoix(fiche, choix)` / `recap(fiches, attributions)` / `couperEquation(latex)` / `couperTexte(t)` / `libelleCourt(c)` / `erreurReseau(err, enLigne)` (pures)
- Réponse → Erreurs → Correction → choix (2026-12-19.2) : `erreursDe(fiche)` (pure ; `ia.erreurs`, sinon `finale_avant_papier.erreurs` ; null sur réponse vide ou sans liste), `htmlErreurs(fiche)` (« Erreurs », « Aucune erreur relevée. »), `htmlCorrection(a, corrige)` (corrigé complet : résultat, étapes, éléments, réponse rédigée ; dossier question par question) ; « Pourquoi » retiré, « Il a voulu dire » gardé
- `envoyerTout()` / `_envoyerCopie(id)` — saveCorrection par fiche (vue_le = plus ancien, enchaîné sur `maj_le`), puis validateCorrection demandée (avec `note_attendue` = note du récap si gardée ; refus « note changée » : validation oubliée, un avis) ; coupure : gardé, nouvel essai toutes les 10 s (hors ligne compris), à `online`, `pageshow` et `visibilitychange` ; en ligne mais serveur muet : les autres copies partent, « Envoi en échec, nouvel essai… » ; refus du serveur : retiré, validation demandée annulée, un seul avis avec la raison, copie à l'écran redessinée (récap entier, garde réarmée, si le récap est affiché) ; `demarrer()` aussi au chargement du panneau (DevoirAdmin.render)
- `html()` / `_htmlExercice` / `_htmlCriteres` / `_htmlCritere` / `_htmlRecap` / `_htmlBarre` — rendu ; `_choisir(input)` (toucher → `noterChoix` → envoi ; un choix annule la validation en attente), `marquerChangement()` / `gardePassee()` / `validationPermise(id)` (« Récap » et « Valider » inertes 600 ms après un changement d'écran, seulement la copie réellement affichée ; `_rendreBarre` / `_rendreExercice` ne redessinent que la copie affichée), `_validerEtSuivante()` (garde la note sur 20 du récap avec la validation), `_recap(bool)`, récap d'une copie validée sans rien en attente : bouton « Copie à rendre (PDF) » (`DevoirCorrection._htmlBoutonCopiePdf`, `#dcm-copie-pdf`), `_prochaine(id)` (saute les copies validées depuis le téléphone que l'écoute n'a pas encore rapportées)
- `ancre(zone)` / `apresRendu(zone, ancre)` / `_defiler(y)` / `allerEnHaut()` — position de lecture gardée, défilement immédiat, ouverture au début de la page sous le bandeau ; `theme(actif)` — suit le clair/sombre du téléphone (data-theme posé, rétabli depuis `sparkTheme` en quittant)
- Tests : `node scripts/test-devoir-correction-mobile.js` ; e2e `DEVOIR_E2E_SEULE=mobile` (iPhone 390 × 844 tactile, coupure réseau, rechargement)

## js/devoir/devoirCopiePdf.js
Copie à rendre en PDF, une par étudiant (remplace le rapport du devoir, 2026-12-19) : page imprimable autonome à la charte des cours BTS FED (palette en variables CSS propres, logo `images/devoir/logo_lycee.jpg`, pied de page `@page`), KaTeX rendu par la page qui l'ouvre.
- `construire({ session, classe, etudiant, copie, prive, fiches, base })` — pur : en-tête (nom, classe, date, note sur 20), exercices (cours en tête) : énoncé, réponse, critères ✓ / ½ / ✗ (paliers ✓ / ¾ / ½ / ✗) avec points, total (dossier « → x / 6 »), corrigé ; dossier question par question ; ancien barème : points seuls
- `ouvrir(donnees)` — nouvelle fenêtre (depuis le clic), impression après images et polices
- `enonceImprime(a)` — questions de cours : l'intro `<p class="de-cours-intro">` figée au tirage (ancienne « 4 sur 20 ») n'est pas imprimée, données intactes
- `nomFichier(session, etudiant)` / `symbole(choix)` / `total(finale, plafond)` / `formules(html)` — « Devoir-Titre-NOM-Prenom » ; symbole d'un choix ; « 15,5 / 21 → 4,4 / 6 » ; formules « $…$ » de la banque rendues, jamais de LaTeX brut
- Tests : `node scripts/test-devoir-copie-pdf.js`

## js/devoir/devoirEntrainement.js
Moteur pur de l'entraînement en continu ; global `DevoirEntrainement` + `module.exports`, copié dans `functions/vendor/`. Tests : `node scripts/test-devoir-entrainement.js`.
- `DIFFICULTE_MAX` (3) / `surPapier(ex)` — limite facile + moyen ; énoncé « fourni sur papier »
- `avisDonnees(bareme, fiche, passages)` — avis sur le choix des données pour le retour d'entraînement (jamais de points)
- `candidats(exercices, chapitres)` — actifs, chapitres choisis, difficulté 1 à 3 (absente = 1), hors papier, hors questions de cours (`categorie: 'cours'`), triés par id
- `suivant(listeIds, faitsIds, actifsIds, rng)` — au hasard parmi les non faits encore actifs, `null` si épuisé
- `avancement(listeIds, faitsIds, actifsIds)` — `{faits, total}` (un exercice fait puis retiré reste compté)
- `titre(chapitres)` — « Entraînement — chapitre(s) … »
- `numero(listeIds, id)` — numéro fixe d'un exercice (position + 1 dans la liste figée)
- `exerciceDeCopie(attributions, privees)` — `{attribution_id, exercice_id, ecartes}` de la copie (attribution active ou rendue)
- `enCours(copie)` / `etudiantsDuTableau(etudiants, copies)` — copie en cours (verrouillée comprise ; aussi `functions/src/entrainement.ts`) ; liste de la classe puis étudiants partis (`parti: true`) ; utilisés par `grille` et `DevoirEntrainementAdmin.lignes`
- `grille(etudiants, copies, prives, listeIds)` — tableau des notes : une ligne par étudiant (`parti` si hors classe), une case par numéro (`note` / `a_relire` / `en_cours` / `ecarte` / `vide`), `faits`, `notees`, `moyenne` ; correction lue dans la partie privée ; copies de promotion (`estPromo`) hors colonnes et hors moyenne : `promo` (nombre), `promo_copies` (ids)
- `estPromo(copie)` — copie de promotion des rangs (champ `promo`)
- `noteFr(n)` — note à la française (« 12,5 », vide sans note)
- `candidats` exclut les dossiers type examen (évaluations seulement, 2026-12-17)

## js/devoir/devoirEleveEntrainement.js
Écran étudiant de l'entraînement (dans l'espace TD) ; global `DevoirEleveEntrainement`. La composition est celle de `DevoirEleve` (copie `type: 'entrainement'` : pas de minuteur, « Rendre l'exercice », onglet « Exercice <numéro fixe> »).
- `libelleExercice(x)` — « Exercice <numéro> » (rang à défaut, anciennes copies) ; copie de promotion : « Promotion vers <palier> · essai k/3 »
- `TEXTES_DONNEES` / `htmlDonnees(avis, e)` / `_suivreAvis` — encadré « Choix des données » du retour (`choix_donnees` de `getTrainingCorrection`), redemandé toutes les 15 s (12 fois au plus) tant que la pré-correction n'a pas répondu
- `htmlSection(entrainements, rang)` / `brancher(racine)` — section « Entraînement » sous les TD (`ecranListe`), widget de rang en tête (`DevoirEleveRang.htmlWidget`, rien si `rang` null), « Commencer » / « Continuer » / « Terminé » / « Fermé », « Mes corrigés (N) », « N exercices faits sur T »
- `lancer(sessionId, bouton, zoneErreur)` — `nextTrainingExercise`, puis `_ouvrir` (séance renvoyée par le serveur : une copie de promo peut venir d'une autre séance ; mémoire locale `type: 'entrainement'`, `rang`) ou `ecranTermine` ; `attente_promo` → message du serveur affiché tel quel
- `ecranFin(copie)` — arrête l'écoute de la copie, puis comparaison avec le corrigé (`getTrainingCorrection`) + bandeau de rang (`DevoirEleveRang.suivreGain`, séance de la copie ; rangs allumés et saison ouverte, ou copie de promo) + « Exercice suivant » (absent si fermé par l'enseignant : `rendue_auto`) + « Retour à la liste » ; échec → « Afficher le corrigé » (nouvel essai)
- `htmlComparaison(r, outils)` (pure, testée) — « Revoir l'énoncé » replié, colonnes « Votre réponse » (échappée, équations rendues) / « Corrigé détaillé » (étapes, résultat attendu, réponse rédigée attendue, idées à retrouver) ; aucune note ni point
- `_afficherComparaison(r, opts)` / `_outils()` / `_charger(...)` — page, KaTeX, appel serveur
- `ecranCorriges(sessionId)` / `ecranCorrige(sessionId, copieId, bouton)` — « Mes corrigés » : exercices rendus du plus récent au plus ancien, relecture d'un corrigé

## js/devoir/devoirRang.js
Moteur pur des rangs de l'entraînement (CdC `docs/rang/CAHIER-DES-CHARGES-RANGS.md`) ; global `DevoirRang` + `module.exports`, copié dans `functions/vendor/` (`functions/copier-moteur.js`). Tout se recalcule depuis les événements. Chargé par `index.html` et `devoir.html`. Tests : `node scripts/test-devoir-rang.js`.
- `PALIERS` / `LIBELLES` / `PORTES` (or, platine, diamant : niveau 4 ; maître : 5) / `INDEX_MAITRE` (24) / `REGLAGES_DEFAUT` / `THETA_DEPART` — constantes
- `bInitial(niveau)` / `attendu(theta, b)` / `kTheta(n)` / `kCase(n)` / `estVide(s, longueur)` — Elo : difficulté initiale, réussite attendue, pas d'apprentissage, copie vide
- `emblemeDe(index)` / `refPalier(index)` / `porteAvant(index)` / `htmlEmbleme(index, taille, esc)` — emblème (Fer IV … Maître), palier de référence, porte de promotion, image
- `messageDe(s)` / `arrondi5` / `base(reglages)` / `facteurs(thetaCh, b, index)` — gain affiché, jamais punitif
- `jourParis` / `semaineParis` / `semaineDeJour` / `lundiDe` / `semaineAvant` / `semaineApres` / `semaineNeutre(semaine, pauses)` — dates de Paris, semaines ISO, pauses
- `rejouer(evts, saisons, {objectif, pauses, vus, classe, maintenant})` — rejoue tout l'état d'un étudiant : θ, saisons, divisions, portes, promotions, quêtes, série, badges, `effets_par_copie` (toute copie rejouée a une entrée, `[]` si sans effet : copie vide, hors saison)
- `peutLancerPromo(etatSaison)` / `niveauPromo(palier, dispo)` / `suitePromo(essais, seuil)` / `exercicePromo(candidats, historique, serie, rng)` — promotions au meilleur des 3
- `rangAnnee` / `serie` / `quetes` / `raid` / `comptesSemaineClasse` / `raidDeLaSemaine` / `badges` — année, semaines actives, quêtes, raid de classe
- `choisirAdaptatif(candidats, theta, cases, rng)` — exercice suivant selon θ et les cases b ; chapitre jamais travaillé : θ global (si `theta.n ≥ 1`), comme `rejouer`
- `vuePublique(etat, maintenant)` — vue étudiant en liste blanche (jamais θ ni b) ; `indicateurs(evenementsClasse, copiesClasse, lancement)` — §10 pour l'enseignant

## js/devoir/devoirEleveRang.js
Vue étudiant des rangs (devoir.html, après `devoirRang.js`) ; global `DevoirEleveRang`. Classe éteinte (rang null) : rien n'apparaît. Textes au « vous » (`TEXTES`). θ et b jamais reçus.
- `htmlWidget(vue, esc)` (pure, testée) — emblème 96 px, « Or III · 40 PS », barre (`aria-valuenow`), rang de l'année (40 px) ou « après votre premier chapitre », gains non vus, promo (« Votre promo vous attend » + « Lancer ma promo vers X », promo en cours ✔ ✖ + « Continuer ma promo », attente après promo manquée), objectif + « Changer », quêtes / série / raid de la semaine, « Ma collection » ; sans saison : « Pas de saison en cours »
- `htmlChoixObjectif(vue, esc)` / `htmlConfirmation(palier, esc)` / `htmlBandeau(etat, esc)` (pures) — sélecteur des divisions au-dessus du rang ; confirmation (niveau lu dans `DevoirRang.PORTES`) ; bandeau `attente` / `tard` / `gain` (effets du rejeu : gain, division, palier, porte, promo gagnée ou manquée, objectif atteint, quête)
- `libellePromo(promo)` / `texteConfirmation(palier)` / `sessionDe(entrainements)` / `palierVise(vue)` — textes et petits calculs
- `brancher(racine, contexte)` — boutons du widget : promo (`startPromotion`, copie de la séance renvoyée), objectif (`setRankGoal`, widget redessiné), gains non vus marqués vus (`_marquerVus`) ; refus affichés en style neutre (information au « vous »)
- `suivreGain(copieId, contexte, zone)` / `arreter()` — `getMyRank` `leger: true` toutes les 10 s, 3 min au plus ; arrêt dès `effets_par_copie[copieId]` (vide : « Votre copie est corrigée »), départ de la page (MutationObserver) ou rangs éteints ; jamais de minuteur laissé derrière
- `poserCouleur(palier|null)` / `oublier()` / `charger(contexte)` / `_marquerVus(contexte)` — `body.de-page[data-palier-vise]` ; poste partagé : `_generation` incrémenté par `oublier()`, une réponse arrivée après (charger, marquer_vus) est ignorée ; couleur, `DevoirEleveTd._rang` et suivi effacés ; relecture à la reprise

## js/devoir/devoirEntrainementAdmin.js
Entraînement côté enseignant, dans la zone du sous-onglet TD (`DevoirTdAdmin._vue = 'entrainement'`) ; global `DevoirEntrainementAdmin`. Aucune durée affichée.
- `htmlBloc(seances)` — section « Entraînements » en tête de la liste TD : « Ouvrir un entraînement », cartes (Suivi, Corriger, Supprimer) ; cases et barre de sélection (groupe `ent`) ; `_supprimerSelection()`
- `preparer()` / `_htmlCreer()` / `_surChapitre()` / `_ouvrir()` — classe à code des TD, chapitres (nombre d'exercices éligibles), bloc « Règles de l'épreuve » (préfixe `den`, modèle « Entraînement » par défaut), `createSession` + `ouvrir`, puis `manageRankSeason` « ouvrir » si la case de saison est cochée
- `_chargerEtatRang(classeId)` / `_htmlRang()` / `_surClasse()` / `_surCaseSaison()` — `rankAdmin` « etat » de la classe choisie ; case « Ouvrir la saison du chapitre NN pour cette classe » (cochée) si classe allumée, un seul chapitre, aucune saison ouverte ; saison ouverte : « fermez-la d'abord dans l'onglet Rangs » ; échec ou classe éteinte : rien
- `surRegles()` / `choisirModele(cle)` / `_poserRegles(regles)` — création : gardées ; suivi : `updateSession('regles')`
- `ouvrirSuivi(id)` / `_htmlSuivi()` / `lignes(...)` (pure) — par étudiant : faits / total (sans les copies de promotion), `promo` (colonne « Promo » si une copie de promotion existe), exercice en cours (verrouillé ; « pas commencé » seulement sans aucune copie rendue, promotions comprises), à relire, validés (promotions comprises), changements de poste (événements `changement_poste`) ; Fermer / Rouvrir / Corriger ; exercice verrouillé par l'anti-triche : bouton « Déverrouiller » (`_deverrouiller` → `unlockCopy`)
- `_corriger(id)` — `DevoirCorrection.ouvrir`, retour « ← TD »
- `_choisirOnglet(onglet)` — suivi en trois onglets : « Avancement » (tableau ci-dessus, règles) / « Notes » / « Rangs » (`DevoirRangAdmin.htmlZone`, relu à chaque ouverture) ; pas de redessin pendant une saisie dans l'onglet Rangs
- `_htmlNotes(s, etudiants)` / `_exercicesNumerotes(s)` — tableau des notes (`DevoirEntrainement.grille`) : colonne du nom collante, colonnes Ex. 1…N (numéro fixe), Notés, Moyenne indicative ; case cliquable → `_ouvrirCopie` ; légende repliable des exercices ; pas d'export (décision de Dylan, 2026-12-10 : le tableau reste sur le site)
- `_ouvrirCopie(copieId)` — relecture de cette copie, retour « ← Notes »

## js/devoir/devoirRangAdmin.js
Onglet « Rangs » du suivi d'un entraînement (enseignant, index.html, après `devoirRang.js`) ; global `DevoirRangAdmin`. θ visible ici seulement (arrondi à l'unité). Textes au « vous ». Rien n'allume une classe sans clic confirmé. Tests : `node scripts/test-devoir-rang.js`.
- `htmlOnglet(donnees, esc)` (pure, testée) — de haut en bas : interrupteur (éteint : seul bloc), saison (réglages E, plafond, attente, coefficient de gain, raid ; Fermer / Rouvrir / Ouvrir la saison du chapitre NN), banque (niveaux 2 à 5, alerte « moins de 3 » aux niveaux de promotion), projection, tableau par étudiant (emblème, PS, promo, objectif, aujourd'hui / saison, θ chapitre, θ global, année, série, badges ; ligne dépliable), raid + pauses, bilan, indicateurs, « Recalculer la classe »
- `htmlInterrupteur` / `htmlSaison(liste, chapitres, esc, brouillon?)` / `htmlBanque(dispo, esc)` / `htmlProjection` / `htmlTableau` / `htmlEvenements` (date, S à la française, estimée / validée, gain, Retirer du jeu / Remettre) / `htmlRaid(liste, esc, brouillon?)` / `htmlBilans` (répartition sans noms) / `htmlIndicateurs(ind, date, esc)` (§10 : 4 semaines avant le premier allumage, `dateReference(liste)`)
- `_noter(champ)` / `_brouillon` — saisies non enregistrées (réglages, dates de pause, `oninput`) gardées d'un redessin à l'autre ; oubliées après un enregistrement réussi ou au changement de classe
- `projection(liste)` / `simulerSaison(psMoyen, E)` (pures) — PS moyen des exercices comptés de la saison ouverte (gains « gain » des événements légers, hors promo, retirés, vides) ; rang projeté (promotion = 2 exercices gagnés)
- `lireReglages(brut)` / `pauseDepuisDates(debut, fin)` / `htmlCaseSaison(etat, chapitres, esc, coche)` (pures) — réglages (virgule acceptée, bornes du serveur) ; pause en jours de Paris ; case de la création
- `htmlZone(session, etudiants)` / `recharger()` / `oublier()` — `rankAdmin` liste, disponibilité, indicateurs (`depuis` = `premier_allumage`, à défaut `allume_a`)
- `_interrupteur(actif)` (confirmation, puis import proposé), `_importer`, `_ouvrirSaison`, `_fermerSaison`, `_rouvrirSaison`, `_enregistrerReglages`, `_deplier`, `_annuler` (Retirer du jeu / Remettre), `_ajouterPause`, `_supprimerPause` (« supprimer » à taper, `_confirmerSuppression`), `_recalculer`

## js/devoir/devoirTdAdmin.js
Sous-onglet « TD » : import d'un lot + PDF du corrigé, TD importés, séances, ouverture pour une classe, suivi en direct.
- `_supprimerSelection()` — séances de TD cochées (groupe `td`, barre au-dessus de « Séances de TD ») : une confirmation « supprimer N séances » (2026-12-17)
- `render(zone)` / `quitter()` — entrée, arrêt des écoutes (entraînements : `_entrainements`, bloc `DevoirEntrainementAdmin.htmlBloc` en tête de liste ; `_vue === 'entrainement'` : zone tenue par DevoirEntrainementAdmin)
- `_importer()` — `DevoirStore.saveLotTd`, erreurs du lot affichées, remplacement de version après confirmation ; « TD importé » annoncé seulement après relecture de la liste (la carte montre déjà la nouvelle version)
- `_preparerOuverture(tdId)` / `_ouvrirPourClasse()` — classe (avec code des TD), durée (180 min par défaut) ; `createSession({type:'td'})` + `updateSession('ouvrir')` ; séance non archivée du même TD pour la classe : brouillon ouvert, TD fermé rouvert (`_rouvrir`)
- `_rouvrir(id)` — « Rouvrir » (liste des séances, tableau d'un TD fermé) : `updateSession('rouvrir')`
- `_supprimerSeance(id)` — « Supprimer » sur une séance fermée ou archivée : confirmation, `deleteSession`
- `_reinitialiser(copieId)` — « Réinitialiser la copie » (copie sans correction) : confirmation en tapant « supprimer <nom> » (réponses, captures et accès au corrigé effacés), `resetTdCopy`
- `_ouvrirSuivi(id)` / `_htmlSuivi()` / `_lignes()` — étudiants actifs de la classe (liste relue) + copies : pas commencé / en cours (temps restant) / rendu ; rappel du code de la classe
- `_prolonger(copieId)` / `_liberer(copieId)` / `_fermer()` — `extendTdCopy` (+ 15 min), `releaseName` (copie en cours, rendue ou publiée), `updateSession('fermer')`
- `_corriger(id)` — passe la main à `DevoirCorrection` (retour « ← TD »)
- `_voirCorrige(tdId)` — PDF du corrigé (Storage)
- `_chargerPrives(id)` / `_etatRetour(c)` / `_htmlRetour(c)` — colonne « Retour » : à publier, publiée, « Modifiée depuis la publication »
- `_publier()` — « Publier les copies validées (N) » : confirmation, `publishFeedback`

## js/devoir/devoirCorrectionTd.js
Relecture d'une copie de TD (appelée par DevoirCorrection).
- `htmlPartie(copie, attribution, privee, fiche)` — énoncé de la partie, chaque `[data-bloc]` remplacé par la réponse échappée (justification et réponse longue : équations rendues, `DevoirEquation.htmlReponse`), badge, points, attendu, avis de l'IA
- `htmlFiche(...)` / `htmlCarte(...)` — colonne de correction : origine, note de la partie, erreurs (« sera publiée » / « ne sera pas publiée », `DevoirTd.erreurPubliee`), « pénalisée une seule fois (déjà comptée en partie X) »
- `verdict(c, p, fiche)` / `_initiaux(fiche)` / `aDesPointsAVoir(fiche)` — verdict par critère : « noté par vous » seulement si ses points diffèrent de l'instantané `modifications[0].avant` ; auto juste, auto faux, IA, à voir ; une partie non comptée n'a rien à voir
- `aReprendre(fiche)` / `preCorrigerReste(copieId)` — « Pré-corriger ce qui reste » (copie corrigée à la main ; parties modifiées non touchées)
- `apresRendu(zone)` / `agrandir(img)` / `fermerLoupe()` — captures lues par `getDownloadURL`, loupe
- `retablir(ficheId, critereId)` — « Rétablir la pénalité » : `saveCorrection` du critère à sa valeur d'avant le dédoublonnage
- Styles : `.dv-td-adm-*`, `.dv-td-corr-*` en fin de `css/styles.css`
- `retablir` : rien n'est envoyé si la pénalité est déjà rétablie ; copie validée : confirmation ; `htmlFiche` : fiche sans `finale` → `DevoirCorrection._htmlFicheIncomplete` (2026-12-15)

## js/devoir/devoirSuivi.js
Sous-onglet « Suivi », enseignant seul : corrections validées, suppression d'une note ou de toutes celles d'une classe (Cloud Functions `notes.ts`). Aucun appel à l'IA ; affiche son coût.
- `agreger(fiches, copies, sessions, exercices)` — pure : par étudiant, devoirs, chapitres (barème papier : un dossier pèse son plafond 6, comme dans la note), critères (part = points obtenus / points du critère, soit la moyenne des choix Oui/Partielle/paliers), démarche et erreurs (anciennes fiches seulement : les fiches papier n'en ont pas) ; `td:[{td_id,copie_id,titre,note,date}]` + `moyenneTd` (copies TD validées, note via `DevoirTd.noteTd`, hors chapitres et moyennes) ; `entrainement:[{session_id,copie_id,session_titre,titre,note,date}]` (séances `type: 'entrainement'`, hors devoirs, moyenne, chapitres et erreurs ; bloc « Entraînement » du détail étudiant)
- `cleErreur(etiquette)` / `frequentes(donnees, ids)` — étiquette comparable (délègue à `DevoirTd.cleErreur`, moteur lu par `_moteurTd()` : global ou `require`) ; erreurs partagées dans la classe
- `render(zone)` / `_ouvrir(id)` / `_htmlEtudiant(id)` — tableau étudiants × chapitres (colonne « TD (moy.) »), détail d'un étudiant (bloc TD) ; colonne « Erreurs » et bloc « Erreurs qui reviennent » seulement si des erreurs ont été relevées (`_aDesErreurs(d)` ; jamais avec les fiches papier)
- `_nbNotes(etudiants)` / `_celluleSupprimer(copieId)` — nombre de notes affichées ; bouton « Supprimer » par note (devoirs et TD, `data-copie`)
- `_supprimerNote(copieId)` — confirmation, `deleteGrade`, relecture
- `_reinitialiserClasse()` — « Réinitialiser le suivi de la classe » : nom de la classe à retaper (`prompt`), `resetClassGrades`, relecture
- Export Pronote RETIRÉ le 2026-12-19 (barème papier, spec §6.7) : plus de `devoirsDeLaClasse`, `notesDuDevoir`, `notePronote`, `textePronote`, `csvPronote` ni de bloc « Exporter vers Pronote »
- Tests : `node scripts/test-devoir-suivi.js`
- `texteCoutIa(c)` / `coutsIaDeLaClasse(sessions, classeId)` / `_htmlCoutIa()` — bloc « Coût de l'IA » sous le tableau : « IA : ≈ 1,15 € · 45 appels » (dollars convertis par `DevoirOutils.euros`, 2026-12-18) par devoir, TD ou entraînement, total de la classe (estimation ; la facture d'Anthropic fait foi)

## scripts/devoir-emulateurs.js
Lanceur des émulateurs (auth, firestore, functions, storage, hosting) : essai local ou tests. Trouve Java dans `%USERPROFILE%\tools\jdk`, compile `functions/`, écrit `.secret.local` et `.env.local`.

## scripts/lib/devoir-emulateur.js
Outils REST des tests : `ecrire`, `lire`, `chercher`, `majChamps`, `appeler(nom, donnees, jeton)`, `connexionAnonyme`, `semer()`, `toutEffacer()` (vide aussi Storage). Storage (port 9199, seau `SEAU`) : `lireFichier(chemin)` / `listerFichiers(prefixe)` côté serveur, `telecharger` / `deposer` / `supprimerFichier(…, jeton)` côté client (règles appliquées). `semer()` donne aussi `code_td: 'BTS1'` à la classe et charge le lot fixture `td-fixture` (`devoir_td` + `devoir_td_corriges`).

## scripts/lib/devoir-demo.js / scripts/devoir-demo.js
Classe de 11 étudiants et 6 exercices génériques de démonstration ; script qui les charge pour l'essai local. `EXERCICES_COURS` (chapitre 03) : `demo-ch03-debit` et 5 questions de cours `demo-cours-*` (semées par `semer()`, renvoyées en `cours`).

## scripts/lib/devoir-fausse-ia.js
Fausse API Anthropic locale (port 5998) : aucun appel réel. Évaluation (barème papier, 2026-12-19, `corrigerEvaluation`) : « valide »/« tout » si le bloc est rempli, « absent »/« zero » sinon, `a_voulu_dire` = début du bloc ; TD : format d'avant, inchangé. Mots-clés `IA_JSON_INVALIDE_UNE_FOIS`, `IA_TOUJOURS_INVALIDE`, `IA_SOMME_FAUSSE` (évaluation : statut hors échelle à chaque essai ; TD : note incohérente), `IA_CONFIANCE_BASSE`, `IA_INCERTAIN`, `IA_CITATION_INVENTEE`, `IA_SANS_CITATION`, `IA_ERREUR_UNITE` (TD). Élément d'une question de cours (`bloc`) : cherché dans `reponse[bloc]`. Contenu texte ou liste de blocs (images comptées dans `journal[].images`) ; mode TD : `critere_ids` dans les erreurs. Traitement groupé (2026-12-19) : `POST /v1/messages/batches` (lot aussitôt terminé, requêtes au journal avec `lot`), `GET …/:id`, `GET …/results` (JSONL), `POST …/cancel` ; `IA_LOT_ERREUR` (requête « errored »), `IA_LOT_SANS_FIN` (lot en cours jusqu'à l'annulation), `IA_LOT_REFUSE` (envoi refusé, 400) ; exporte `lots`, `annulations`.

## scripts/test-devoir-{ia,regles,fonctions,e2e,tout}.js
`test-devoir-ia.js` (60 tests, 2026-12-19 ; lots : `paramsRequete`, demi-tarif, `soumettreLot`/`lireLot`) : barème papier (statuts, échelles, points déduits) ; TD comparé à la capture `scripts/fixtures/devoir-ia-td-avant-papier.json` (cas partagés `scripts/fixtures/devoir-ia-td-cas.js`, dossier gitignoré : `git add -f`).
Fonctions : `suiteLot` (`DEVOIR_FONCTIONS_SEULE=lot`, appelle `balayer()` depuis le processus de test) — pré-correction économique : lot, relevé, erreur/sortie invalide → immédiat, lot sans fin annulé, deux balayages simultanés, trois déclenchements simultanés (un seul lot), résultats sautés comptés, relevé interrompu (plafond) puis repris compté une fois, envoi refusé (réservations rendues), copie supprimée (lot annulé), `immediat`, copie `en_lot` orpheline.
Suites de tests du module (`DEVOIR_E2E_SEULE=equation` : la seule `suiteEquation` ; `DEVOIR_E2E_SEULE=cours` : la seule `suiteCours` (questions de cours : création, onglet, banque) ; fonctions : `suiteQuestionsCours` (liste figée, tirage, remplacement, consigne IA, note 4 + 16) ; 232 tests au 2026-11-29 : IA 29, règles 21 dont Storage 4, fonctions 130 dont `suiteTd`, `suiteTdCorrection` et `suiteTdPublication` (chaque suite TD sur son clone du TD de référence, `clonerTd(id)`), bout en bout 52 dont `suiteTd` 6 (poste partagé) et `suiteTdEnseignant` 6) : contrôles IA, règles Firestore, Cloud Functions, bout en bout Puppeteer, enchaînement. `cliquerEnDirect(page, sel)` (e2e) : clic atomique sur un écran reconstruit en direct. `DEVOIR_E2E_SEULE=td` : la seule rubrique TD du bout en bout ; `pngTest(l, h)` : PNG de test sans dépendance. `suiteRegles` (fonctions, 7 tests, 2026-12-04) : sorties notées et libres, collage permis, règles changées pendant une absence, ancien appel sans `regles`. `suiteSuppressionDonnees` (fonctions, 4 tests, 2026-12-10, en dernier) : `deleteStudent` et `deleteClass` sur une classe à part (évaluation, TD, entraînement) et une classe témoin intacte. `suiteDonnees` (e2e, `DEVOIR_E2E_SEULE=donnees`, 2 tests) : « Supprimer ses données » et suppression de la classe depuis l'onglet Classes, confirmées en tapant « supprimer <nom> ». `suiteRang` (e2e, `DEVOIR_E2E_SEULE=rang`, 8 tests, 2026-12-16) : version de cache, allumage et saison depuis l'enseignant, widget « Fer IV · 0 PS », bandeau de gain, objectif (`body[data-palier-vise]`), évaluation neutre, promotion vers l'Or (événements écrits + `rankAdmin` « rejouer », exercice de niveau 4 ajouté puis retiré), classe éteinte ; la classe de démonstration est rendue éteinte à la fin (try/finally).

## scripts/test-devoir-rang.js
Tests Node purs des rangs : moteur `DevoirRang`, vues `DevoirEleveRang` et `DevoirRangAdmin`, contraste AA des couleurs de palier, ordre et version des balises dans `index.html` / `devoir.html`.

## scripts/test-devoir-direct.js / scripts/test-devoir-surligneur.js
Tests Node purs (2026-12-16) : données du panneau « Voir » du suivi en direct (`DevoirSessions.donneesVoir`) ; surligneur (passages, format, validation). e2e : `DEVOIR_E2E_SEULE=direct` (`suiteDirect`, faux plein écran en headless via `preparerPage`).

## scripts/test-devoir-antitriche.js / scripts/test-devoir-store.js
Tests Node purs : moteur des règles (`DevoirAntitriche`) ; tri des copies à corriger (`DevoirStore.trierACorriger`).

## scripts/test-devoir-demarrage.js
Démarrage à froid : `lib/index.js` ne charge ni mathjs, ni SDK Anthropic, ni Storage (`node scripts/test-devoir-demarrage.js`, après `npm run build`). Réveil anticipé : test « réveil anticipé » (fonctions) et `suiteReveil` (e2e, `DEVOIR_E2E_SEULE=reveil`).

## scripts/test-devoir-td.js
Tests Node du moteur TD (`js/devoir/devoirTd.js`) et de `DevoirEleveTd.reduireImage` : `node scripts/test-devoir-td.js`.

## scripts/lib/devoir-td-extract.js
Extraction d'un TD Typst (HTML web + `typst query`) en lot `spark-devoir-td/1`, sans dépendance.
- aplatirTexte(contenu) — contenu Typst vers texte brut
- decouperTout(html) / decouperParties(html) — intro, parties A…F, exN, annexes
- ajouterJustifications(partie) — jN après étape, jxK en fin d'exercice
- extraireBlocs(partie, parId) — blocs court/long/capture/justification ordonnés
- extraireTd({html, champs, meta}) — lot complet + corrigé (depend résolu) ; `cle` en double → erreur
- attendusVisibles(lot) — réponses attendues (≥ 4 caractères) recopiées dans le HTML public de leur partie (annexes exclues)

## scripts/build-devoir-td.js
CLI : compile un TD en mode web (wrapper temporaire), `typst query`, écrit le lot JSON (BTS FED/production/devoirs-en-ligne/td) et copie les images vers `media/devoir-td/erpw/`.
- construireTd({source, td}) — compile, interroge, extrait
- lireEntete(typ) — titre et durée depuis `#entete(...)`
- avertissement « attention : la réponse attendue de … figure telle quelle dans l'énoncé » (`attendusVisibles`)

## scripts/test-devoir-td-extract.js
16 tests (fixture `scripts/fixtures/devoir-td/`, gitignoré donc ajouté avec `git add -f`) + cas réel TD01 sauté si typst/BTS FED absents.
