# Audit des fichiers inutiles — 2026-12-11

Audit en **lecture seule** : rien n'a été supprimé, déplacé ni commité. Ce rapport sert de base aux décisions, lot par lot.

## Périmètre et méthode

- **704 fichiers suivis** (`git ls-files`), soit **242,5 Mo** dont **231,5 Mo de médias** (`media/`) ; le dossier `.git` pèse 282 Mo.
- **Points d'entrée** : `index.html`, `devoir.html`, `404.html`, `maintenance.html`, `manifest.json`, `robots.txt`, `sitemap.xml`, `firebase.json` (rewrites, headers, ignore), le workflow `.github/workflows/firebase-hosting-merge.yml`, les deux `package.json`, `functions/src/index.ts` (34 fonctions exportées) et `functions/copier-moteur.js` (4 moteurs copiés dans `functions/vendor/`).
- **Graphe des références** : pour chaque fichier hors `js/data/` et `media/`, recherche de son nom dans tout le dépôt (`git grep -F <nom>`, en excluant le fichier lui-même). Ensuite, des contrôles ciblés :
  - `js/loader.js` : reconstitution de `DATA_FILES` (249 chemins), comparée aux 271 fichiers de `js/data/` ;
  - `js/data/bts-fed.js`, exécuté dans un bac à sable : 113 chemins `media/bts-fed/…`, comparés aux 113 fichiers ;
  - les 10 lots TD générés (`…/BTS FED/production/devoirs-en-ligne/td/erpw-td01…10.json`, hors dépôt) : 122 noms d'images, comparés aux 121 fichiers de `media/devoir-td/erpw/` ;
  - chargements à la demande : MathLive (`devoirEditeurEquation.js`) et le SDK Storage (`DevoirFirebase.stockage()`) viennent tous deux d'un CDN et ne dépendent d'aucun fichier local.
- **Vérification sur le site réel** : Puppeteer (celui du dépôt) contre un serveur local, avec un script écrit hors dépôt. Le parcours couvre 43 routes : accueil, matières, les 4 pages niveau, les 9 groupes de modules, un module de chaque groupe, les 5 onglets d'un module, flashcards, chrono, compagnon, `/bts-fed`, `/bts-fed/td1`, `/bts-fed/td4`, contact, confidentialité, `/connexion`, `/admin`, `/devoirs`, une route inconnue, `maintenance.html`, `404.html`. Toutes les requêtes vers les Cloud Functions (`europe-west1-spark-learning-7d96b.cloudfunctions.net`, déclenchées par le réveil anticipé de `/devoirs`), Firestore, Auth, Storage, Analytics et YouTube ont été **interceptées et annulées** : aucune fonction de production n'a été appelée. Résultat : **317 fichiers locaux demandés et aucun fichier manquant (aucune 404)**.
- **Tests de référence**, lancés avant toute suppression (pour qu'un échec ultérieur ne soit pas attribué à tort à une suppression) : voir l'annexe 1.

> Incident pendant l'audit, corrigé : `node scripts/generate-sitemap.js --help` a régénéré `sitemap.xml`, car le script n'a pas d'option `--help` et écrit toujours. Le fichier a été remis tout de suite dans son état commité (`git checkout -- sitemap.xml`). `git status` est revenu à son état initial (seul `scratchpad_patch.js` reste non suivi). Les générations suivantes ont été faites sur une copie du script qui écrit hors du dépôt.

---

## A. Inutile, certain

| Chemin | Taille | Dernier commit | Preuve | Proposition |
|---|---|---|---|---|
| `js/data/{3e,4e,5e,6e,bts,bts-prep,fed-bts,lycee-2nde,lycee-1re,lycee-tle,physique-4e,physique-3e,physique-2nde,physique-1re,physique-tle,physique-bts,si-2nde,si-1re,si-tle,si-bts}/index.js` (**20 fichiers**) | 8 413 o au total (326 à 963 o) | du 2026-04-01 « Separation des lours fichiers » au 2026-08-19 « feat(physique): 44 modules… » | Leur contenu se réduit à un commentaire : « Ce fichier est intentionnellement vide. Les modules de ce niveau sont chargés individuellement par js/loader.js » (pour `3e/index.js`, une liste d'ordre en commentaire). Ils n'apparaissent ni dans `index.html`, ni dans `devoir.html`, ni dans `DATA_FILES` (`comm` entre `git ls-files js/data` et les 249 chemins du loader : 22 écarts, ces 20 stubs plus `helpers.js` et `figures-exercices.js`, que charge `index.html`). Pendant le parcours Puppeteer, ils n'ont jamais été demandés. `scripts/analyser-corpus.js:345` les écarte explicitement (`f === 'index.js'`). `docs/archives/plan-fondations-monetisation.md:57` les qualifiait déjà de « stubs vides depuis le passage au lazy-loading ». Seules citations restantes : de la documentation (voir E). | **Supprimer**, en corrigeant CLAUDE.md §3, CODEBASE_MAP.md et contenu.md dans le même lot |
| `images/devoir/logo_sparklearning.jpg` | 29 967 o | 2026-11-30 « feat(devoir) : rapport détaillé d'un devoir à enregistrer en PDF » | `git grep logo_sparklearning` ne trouve aucune référence. `git log --all -S logo_sparklearning` ne trouve aucun commit qui l'ait jamais cité. `git hash-object` donne **le même contenu, octet pour octet, que `images/Logo_blanc.jpeg`** (287c06e). Le rapport PDF n'utilise que `logo_lycee.jpg` (`devoirRapport.js:175`). | **Supprimer** |
| `docs/evaluation/firestore-rules-td.patch` | 1 163 o | 2026-11-29 « fix(devoir-td) : patch des règles Firestore versionné… » | Le patch est **déjà appliqué** : `firestore.rules` contient `devoir_td_acces`, `devoir_td` et `devoir_td_corriges`. Seule citation : `docs/evaluation/RAPPORT-TD.md:54,64` (gestes de mise en ligne du 2026-11-29, déjà faits). | **Supprimer**, et retoucher RAPPORT-TD.md (le lien deviendrait mort) |
| `.claude/commands/generer-modules.md` | 1 274 o | 2026-03-22 « V2 » | La commande demande d'ajouter les modules à `window.MODULES` **dans `js/data.js`**, fichier qui n'existe plus (`[ -e js/data.js ]` est faux). Elle ignore `js/loader.js` et annonce une « Progression X/102 » alors qu'il y a 248 modules. L'audit des outils du 2026-08-15 la jugeait déjà obsolète. Elle apparaît encore comme skill `/generer-modules` dans Claude Code : la lancer produirait des modules au mauvais endroit. | **Supprimer**, ou la réécrire si vous voulez garder la commande |
| `docs/superpowers/specs/2026-07-24-adsense-conformite-contenu-design.md` | 7 423 o | 2026-07-24 « docs: add design spec for AdSense content-compliance fixes » | Spec de mise en conformité AdSense ; la publicité a été retirée le 2026-11-22. Cités par : la spec du bandeau de consentement (B) et `specs/2026-08-09-prerendu-seo-design.md` (une mention historique). | **Supprimer** |
| `docs/archives/plan-fondations-monetisation.md` | 13 050 o | 2026-11-22 « chore: nettoyage du depot… » | Plan du sprint « SEO et monétisation » (pub AdSense, dons). La monétisation par la pub est abandonnée. Cité seulement par d'autres documents archivés ou terminés (plans consent-banner et routeur-pushstate, spec consent-banner). | **Supprimer** |

**Sous-total A : 25 fichiers, 61 290 o (≈ 60 Ko).**

---

## B. Probablement inutile

| Chemin | Taille | Dernier commit | Preuve | Ce qui lève le doute | Proposition |
|---|---|---|---|---|---|
| `maintenance.html` | 2 970 o | 2026-06-22 « chore: mise en maintenance du site » | Aucune référence (`git grep maintenance.html` : 0 hors le fichier). Elle a été branchée par une redirection dans `index.html` (dcb2abe), redirection **retirée le jour même** (453830c « remove maintenance redirect »). Elle n'a jamais figuré dans `firebase.json`. La maintenance est désormais gérée dans l'app (`_checkMaintenance()`, `js/app.js:871`, piloté par `config/settings.maintenanceMode` depuis le panneau admin). Elle reste servie publiquement, **sans `noindex`**. | Est-ce encore votre page de secours manuelle (à brancher à la main dans `firebase.json` en cas de panne du JS) ? Sinon elle ne sert à rien. | **Supprimer** (à trancher) |
| `scripts/youtube-daily.js` | 6 399 o | 2026-11-28 « chore(bts-fed) : vidéos YouTube 45/45, toutes publiques (tâche planifiée) » | Aucune référence. Ce script est une tâche planifiée Windows à usage unique, dont la dernière étape consiste à se supprimer elle-même. État constaté : `bts-fed.youtube.json` indique 45 vidéos sur 45, toutes `public` et `thumb` ; `schtasks /query` ne montre plus aucune tâche « spark ». | Prévoyez-vous d'autres vidéos (TD7 et suivants) ? Si oui, gardez-le ; `youtube-upload.js` reste dans tous les cas (voir C). | **À trancher** |
| `docs/archives/GUIDE-EPURATION-MODULES.md`, `TEST-EXEMPLE-COSINUS.md`, `ameliorations-site.md`, `rapport-prerequis-bts-2026-07.md`, `refactoring-plan.md` (5 fichiers) | 65 026 o | tous 2026-11-22 « chore: nettoyage du depot… » | Aucun lien entrant hors du dossier `archives/`. Déjà archivés. `refactoring-plan.md` décrit encore des `index.js` « qui importe[nt] tous les modules », ce qui est faux aujourd'hui. | Valeur historique seulement, et `git log` les conserve de toute façon. | **Supprimer** (à trancher) |
| Plans et specs superpowers de chantiers **terminés et non cités** (11 fichiers) : `plans/2026-06-22-auth-system.md` (70 081 o) + `specs/2026-06-22-auth-system-design.md` (6 686 o) ; `plans/2026-07-02-consent-banner-adsense-activation.md` (23 455 o) + `specs/…-design.md` (6 797 o) ; `plans/2026-07-02-routeur-pushstate.md` (23 322 o) ; `plans/2026-07-31-repetition-espacee-companion.md` (26 953 o) ; `plans/2026-08-19-audit-fonctionnel-16-ameliorations.md` (85 969 o) ; `plans/2026-08-02-programme-fed-s8.md` (14 995 o) + `specs/…-design.md` (4 327 o) ; `specs/2026-07-21-illustrations-pedagogiques-design.md` (5 684 o) ; `specs/2026-08-03-professionnalisation-contact-design.md` (4 415 o) | 272 684 o | du 2026-06-22 au 2026-08-19 (un commit de création chacun, celui de la spec consent-banner porte le message « fix(adsense)… » du 2026-07-30) | Aucun n'est cité par le code, par CODEBASE_MAP.md ni par contenu.md, seulement entre eux. Les chantiers sont livrés (routeur, compagnon SRS, programme FED S8, illustrations clos le 2026-07-22) ou en partie abandonnés : le plan auth prévoyait les rôles enseignant/élève de l'espace enseignant supprimé, le plan consent-banner prévoyait l'activation AdSense. | C'est une question de politique : gardez-vous les plans superpowers comme historique dans le dépôt ? Ceux qui sont encore cités par le code ou la carte restent en C. | **À trancher** (politique) |
| `.claude/settings.local.json` | 5 162 o | 2026-08-09 « chore(claude): permissions ajoutees pendant le chantier de pre-rendu SEO » | Par convention, c'est le fichier **personnel** de Claude Code (permissions locales), d'habitude non versionné. Ses permissions sont périmées : `node -c …/js/data/si-2nde.js`, `si-1re.js`, `si-tle.js`, `si-bts.js` (fichiers disparus), `js/engines.js` (disparu), `addToHomework` et `playlistNext` (fonctions de l'espace enseignant supprimé), des scratchpads de sessions d'août. Aucun secret trouvé (recherche de `token`, `secret`, `apikey` et `password` sans résultat). | Le fichier est aussi modifié (non commité) dans le worktree `devoir-td`. | **Retirer du suivi** (`git rm --cached` + ligne dans `.gitignore`) : le fichier local reste |
| `.claude/settings.json` | 469 o | 2026-08-09 (même commit) | Ses 3 permissions sont toutes périmées : un `shots.js` dans le scratchpad d'une session d'août, `python -c`, et le `review-package` de superpowers 6.2.0 pour le plan pré-rendu du 2026-08-09. | Aucun réglage d'équipe utile dedans. | **Vider ou supprimer** (à trancher) |
| `.claudeignore` | 312 o | 2026-04-01 « Separation des lours fichiers » | Ce format n'est pas lu par Claude Code, à ma connaissance. Aucun effet observé : cet audit a lu sans obstacle des fichiers qu'il est censé exclure (`index.html`, `js/loader.js`…). Les vraies interdictions de lecture sont dans CLAUDE.md §4. | Si vous voulez un blocage réel, il passe par `permissions.deny` dans `.claude/settings.json`. | **Supprimer** (à trancher) |

**Sous-total B : 21 fichiers, 353 022 o (≈ 345 Ko).**

---

## C. Non référencé (ou peu) mais à garder

| Chemin | Taille | Dernier commit | Pourquoi le garder |
|---|---|---|---|
| `media/bts-fed/videos/*.mp4` (45 fichiers) | **162,9 Mo** | 2026-11-23 « feat(bts-fed) : présentation, chapitres… » | Les 45 vidéos ont un identifiant YouTube (`bts-fed.js` : 45/45 avec `youtube`), et la page affiche le lecteur YouTube. Le `.mp4` reste pourtant **le repli quand YouTube ne charge pas** (`js/views/btsFed.js:246`, `_btsFilePlayer(box.dataset)`), et `build-bts-fed.js` calcule l'empreinte `?v=` et l'avertissement « à renvoyer sur YouTube » à partir de ces fichiers. **À trancher** si vous voulez gagner les 163 Mo : il faudrait renoncer au repli et changer `build-bts-fed.js`. Ce n'est pas une simple suppression. |
| `media/bts-fed/{posters,td,depart,complements}/*` (68 fichiers) | 64,1 Mo | 2026-11-23 | Les 113 chemins de `bts-fed.js` couvrent exactement les 113 fichiers de `media/bts-fed/` (aucun orphelin, aucun manquant). À noter : la page `/bts-fed` est **fermée au public** pour l'instant (réglage admin, `isBtsFedClosedForViewer()`). Pendant le parcours anonyme, ni `bts-fed.js` ni ces médias n'ont été demandés. Ils sont utilisés dès que la page est ouverte ou qu'un admin la consulte. |
| `media/devoir-td/erpw/*.png` (121 fichiers) | 4,5 Mo | 2026-11-29 | Les 121 images sont toutes citées par les 10 lots TD (stockés dans Firestore, `mediaBase: /media/devoir-td/erpw`). Le seul nom cité sans fichier, `TD02_NOM-Prenom_composition.png`, est un exemple de nommage dans un énoncé, pas une image. |
| `images/modules/si-bts/verin-hydraulique-coupe.jpg` | 42 069 o | — | Cité en `<img>` par `js/data/si-bts/si-bts-hydraulique.js`. Le parcours ne l'a pas demandé, car l'image est plus bas dans le module ou dans un autre onglet. |
| `images/modules/sources.json` | 885 o | — | Registre de provenance et de licence de l'image ci-dessus (domaine public, Wikimedia). Obligation de traçabilité du skill `generer-image`. Il est servi publiquement, ce qui ne pose pas de problème ; on pourrait l'ajouter à `hosting.ignore`. |
| `scripts/test-companion-srs.js` | 3 693 o | 2026-07-31 | Cité seulement par un plan, mais il teste `companionEngine.js`, qui est actif. Il passe (5/5). |
| `scripts/test-devoir-tentatives.js`, `test-devoir-store.js` | 2 267 / 2 019 o | 2026-12-02 / 2026-12-04 | Aucun appelant (ils ne figurent pas dans `test-devoir-tout.js`), mais ce sont des tests unitaires autonomes du code actif, et ils passent. |
| `scripts/test-devoir-demarrage.js` | 2 672 o | 2026-12-08 | Cité par `functions/src/commun.ts:13` et CODEBASE_MAP.md. **Il échoue déjà aujourd'hui** (voir annexe 1). |
| `scripts/analyser-corpus.js` | 51 009 o | 2026-11-22 | Outil manuel de mesure du corpus, cité par contenu.md. |
| `scripts/devoir-verifier-lot.js` | — | — | Vérification d'un lot de la banque, citée par AUDIT.md, contenu.md et la spec entraînement-corrigé. |
| `scripts/youtube-upload.js`, `scripts/bts-fed.youtube.json` | — | 2026-11-28 | Le JSON est lu par `build-bts-fed.js` (identifiants YouTube). Le script sert à renvoyer une vidéo qui a changé (`build-bts-fed.js` l'annonce : « à renvoyer »). |
| `scripts/tmp-static-server.js` | — | 2026-08-01 | Serveur local pour lancer le pré-rendu à la main (`--base-url http://localhost:5177`), cité par `prerender.js` et la spec du pré-rendu. La CI ne s'en sert pas. |
| `scripts/fixtures/devoir-td/*` (3 fichiers) | — | — | Utilisés par `test-devoir-td-extract.js` et `lib/devoir-emulateur.js`. Attention : `.gitignore:19` ignore `/scripts/fixtures/`. Ces 3 fichiers sont suivis parce qu'ils ont été ajoutés de force ; une nouvelle fixture serait ignorée sans avertissement. |
| `docs/programmes-physique.md`, `docs/programmes-si.md` | 5 114 / 2 904 o | — | Aucun lien, mais ils font partie du workflow de CLAUDE.md §3 (`docs/programmes-{subject}.md`). |
| `docs/referentiel-fed-S8.md`, `docs/programmes-fed.md`, `docs/charte-graphique.md` | — | — | Documents de référence, cités par contenu.md ou `css/styles.css`. |
| `docs/evaluation/*.md`, `QUESTIONS.md`, `docs/audits/*.md` | — | 2026-11-26 → 2026-12-10 | Documentation du module devoir, citée par le code (`devoirEngine.js`, `functions/src/index.ts`, `devoir.html`) et par la carte. `QUESTIONS.md` est presque entièrement tranché et pourrait rejoindre `docs/evaluation/`, mais il est cité à 5 endroits. |
| Plans et specs superpowers cités (prérendu SEO, devoirs-td, mode équation, règles devoir, bloc réponse unique, entraînement, pré-correction mobile, entraînement-corrigé, visuels scientifiques) | — | 2026-08-09 → 2026-12-10 | Cités par le code (`prerender.js`, `functions/src/*.ts`, `js/devoir/*`), par la carte, ou spec d'un skill actif (`generer-image`). |
| `functions/tsconfig.json`, `functions/.env.example`, `.firebaserc`, `.gitattributes`, `package-lock.json` (×2) | — | — | Lus implicitement par `tsc`, le CLI Firebase, git et `npm ci` (CI et émulateurs). |
| `sitemap.xml` | 53 926 o | 2026-11-23 | Servi. Il s'agit d'un artefact généré : la CI le régénère avant chaque déploiement. La version commitée a **une génération de retard** (elle contient encore `/levels/fed`, que le générateur ne produit plus, et les dates de novembre). Sans conséquence en production. |

---

## D. Références mortes (fichier ou cible cité qui n'existe plus)

| Où | Citation | Constat | Proposition |
|---|---|---|---|
| `CLAUDE.md:7` | « `js/render.js` est un stub léger » | `js/render.js` n'existe pas | Retirer la phrase |
| `.claude/rules/dev-guidelines.md:5` | « Tout doit être délégué à `js/render.js` » | Idem | Remplacer par `js/views/` et `js/components/` |
| `.claude/commands/generer-modules.md:6,12` | `js/data.js` | N'existe pas (voir A) | Supprimer la commande |
| `robots.txt:3,4,6` | `Disallow: /teacher`, `/homework`, `/playlist` | Aucune de ces routes n'existe dans `_parseRouteParts()` (`js/app.js:88`) : restes de l'espace enseignant et de l'ancien lecteur de playlist. `/admin` est encore valide. | Retirer ces 3 lignes |
| `CODEBASE_MAP.md:14` | `#nav-shop` (lien boutique Shopify) | Absent de `index.html`, de `js/` et de la CSS (boutique supprimée le 2026-11-07) | Retirer l'entrée |
| `CODEBASE_MAP.md:83` | `.ad-slot-placeholder` | Absent de `css/styles.css` | Retirer |
| `CODEBASE_MAP.md:145` | `#modules-ad-slot` masqué par `_applyModuleFilters()` | Absent de `js/` | Retirer la mention |
| `CODEBASE_MAP.md:133,139` | branches `teacher` et `homework` de `navigate()` et `render()` | Absentes de `js/app.js` | Retirer |
| `docs/evaluation/RAPPORT-TD.md:54,64` | `firestore-rules-td.patch` | Lien mort **si** le patch est supprimé (lot 4) | Retoucher dans le même lot |
| `scripts/test-devoir-demarrage.js:21` | « les 30 fonctions sont toujours exportées » | Il y en a 34 (`deleteClass`, `deleteStudent`, `deleteSession`, `resetClassGrades`… ajoutées depuis) | Mettre le test à jour (hors suppression) |

Aucun fichier cité par `index.html`, `devoir.html`, `js/loader.js` ou `firebase.json` ne manque : le parcours n'a relevé aucune 404, et les 249 chemins du loader existent tous.

---

## E. Documentation obsolète

| Fichier | Passage | Écart |
|---|---|---|
| `CLAUDE.md:9` | « `js/engines/` (10 fichiers…) » | Il y en a **6** (shared, quiz, exercice, evaluation, probleme, companion) |
| `CLAUDE.md:10` | « Hash routing `#view/data` » | Le routeur fonctionne en `pushState` (`/module/<id>/<onglet>`) depuis juillet 2026 |
| `CLAUDE.md:36` (§3) | « Déclarer le fichier dans `js/data/{level}/index.js` ET dans `index.html` » | Les modules se déclarent dans **`js/loader.js`** (`DATA_FILES` + `MODULE_INDEX`), jamais dans `index.html` ; les `index.js` sont vides (A). La règle actuelle pousse à modifier deux fichiers inutiles et à oublier le bon. |
| `CODEBASE_MAP.md:223-329` | 20 entrées `js/data/*/index.js` | À retirer avec le lot 1 |
| `CODEBASE_MAP.md:226-335` | effectifs annoncés par niveau | Écarts : 4e 11 → **12** ; lycée 2nde 7 → **14** ; Tle 13 → **12** ; BTS 14 → **13** ; SI 1re 2 → **8** ; SI Tle 8 → **7** ; SI BTS 1 → **8**. Les sections physique sont en double (L299-329 puis L332-335). |
| `contenu.md:125,140,156,171` | `index.js` = « Manifest d'ordre de chargement » | Faux : ce sont des stubs vides |
| `README.md:13` | « éviter les tests automatisés… pour ne pas générer de trafic publicitaire invalide » | Il n'y a plus de pub. Le risque réel est d'écrire dans Firestore de production ou d'appeler les Cloud Functions de production. |
| `js/views/home.js:265` | `aria-label="Le site et les manuels"` | Manuels abandonnés (2026-11-21). Libellé lu par les lecteurs d'écran. |
| `js/consent.js`, `js/analytics.js` | catégorie `'ads'`, `Consent.hasAdConsent()` | Noms hérités de la pub. Ils ne couvrent plus que Google Analytics. Fonctionnel, mais trompeur ; renommer obligerait à migrer la clé `localStorage`. |

---

## Hors git (non suivis), sans rien y toucher

| Chemin | Taille | Date | Statut | Verdict |
|---|---|---|---|---|
| `scratchpad_patch.js` | 0 o | 2026-11-29 | Non suivi, **non ignoré** (seul fichier affiché par `git status`) | Orphelin vide, reste d'une session : supprimable |
| `firestore-debug.log` | 352 Ko | 2026-12-10 | Ignoré (`*.log`) | Journal de l'émulateur Firestore, recréé à chaque `devoir-emulateurs.js` : supprimable sans risque |
| `graphify-out/` | 3,0 Mo | 2026-08-18 | Ignoré | Sortie du skill `/graphify`, régénérable, et **périmée** (graphe d'août, antérieur au module devoir) |
| `bts-fed/` | 32 Ko | 2026-11-23 | Ignoré (`/bts-fed/`) | Reste d'un pré-rendu lancé en local (`index.html` + `td6/`) : supprimable |
| `.firebase/` | 376 Ko | 2026-07-30 | Ignoré | Cache du CLI Firebase (hosting) : à laisser |
| `.superpowers/` | 16 Ko | 2026-12-01 | Ignoré | Brouillons de sessions superpowers (`brainstorm/`, `sdd/`) |
| `.env` | < 1 Ko | 2026-11-07 | Ignoré | Fichier de secrets locaux (seuls les commentaires ont été lus) : à garder |
| `functions/.secret.local`, `functions/.env.local` | < 1 Ko | 2026-12-10 | Ignorés | Secrets de l'émulateur : à garder |
| `node_modules/`, `functions/node_modules/` | 48 Mo / 153 Mo | — | Ignorés | Dépendances (puppeteer, mathjs ; SDK Firebase et Anthropic) |
| `functions/lib/`, `functions/vendor/` | 308 Ko / 84 Ko | 2026-12-08 | Ignorés | Sorties de `npm run build`, recréées à chaque build |
| `.claude/worktrees/devoir-td/` | — | 2026-11-29 | Ignoré | Branche `devoir-td` **entièrement fusionnée** (0 commit d'avance sur `main`), mais **modifications non commitées** : `M firestore.rules`, `M .claude/settings.local.json`. ⚠️ Un commit de `firestore.rules` depuis ce worktree déclencherait le hook qui déploie les règles en production. |
| `.claude/worktrees/fed-s8-programme/` | — | 2026-08-03 | Ignoré | Branche `worktree-fed-s8-programme` fusionnée (0 commit d'avance) ; 3 fichiers non suivis : `docs/prompt-lancement-fed-s8-lot{3,6,7}.md` |

Branches locales toutes fusionnées dans `main` (`git branch --no-merged main` ne renvoie rien) : `devoir-attente`, `devoir-mvp1` à `devoir-mvp4`, `devoir-td`, `entrainement-td`, `fed-s8-lot3`, `worktree-fed-s8-programme`.

---

## Bilan

### Total supprimable

| | Fichiers | Poids |
|---|---|---|
| A (certain) | 25 | ≈ 60 Ko |
| B (si vous validez tout) | 21 | ≈ 345 Ko |
| **A + B** | **46** | **≈ 405 Ko** |
| Option à étudier : vidéos `.mp4` (C) | 45 | 162,9 Mo |

### Gains concrets

- **Taille du dépôt** : presque nulle pour A et B (405 Ko sur 242,5 Mo). Le seul gain de poids réel serait les `.mp4` (163 Mo, 67 % du dépôt), et il demande une modification de code. Même dans ce cas, **l'historique git garde les fichiers supprimés** : `.git` (282 Mo) ne diminuerait qu'avec une réécriture de l'historique, ce qui n'est pas recommandé.
- **Fichiers servis par l'hébergement** : 22 fichiers publics en moins (les 20 stubs `index.js`, `logo_sparklearning.jpg`, `maintenance.html`). Le reste (`docs/`, `.claude/`) est déjà exclu de l'hébergement par `firebase.json`.
- **Bruit pour les futures sessions** (le vrai gain) : la règle fausse de CLAUDE.md §3 (déclarer dans `index.js`), la commande `/generer-modules` cassée, 20 entrées inutiles de CODEBASE_MAP.md, des permissions périmées, et ≈ 340 Ko de plans terminés ou de documents sur la pub ou la monétisation qu'une recherche fait remonter à tort.

### Risques

- **Cache-busting `?v=N`** : aucun. Aucun fichier proposé n'est chargé par une balise `<script>` ou `<link>`, et aucun `js/`, `css/styles.css` ni `index.html` n'est modifié par les lots 1 à 6. Il n'y a donc pas de `?v=` à incrémenter. Seule exception : si le lot 7 touche `js/views/home.js` (libellé `aria-label`), il faudra incrémenter `?v=` sur toutes les balises.
- **Pré-rendu SEO** : aucun impact. Aucune route du sitemap ne dépend de ces fichiers, et `maintenance.html` n'est pas dans le sitemap.
- **Sitemap** : inchangé, puisqu'aucun module n'est supprimé (248 modules = 248 entrées `MODULE_INDEX`).
- **Liens publics indexés** : aucune adresse `/module/…` ne disparaît. `/maintenance.html` et `/js/data/*/index.js`, une fois supprimés, tombent dans le rewrite SPA de `firebase.json` (l'accueil s'affiche, pas de 404), donc sans effet sur Google.
- **Hook `firestore.rules`** : supprimer `firestore-rules-td.patch` ne touche pas `firestore.rules`, le hook ne se déclenche pas. Le vrai risque est le worktree `devoir-td` (voir plus haut).
- **Worktrees** : selon une mémoire de projet, ne jamais lancer `git worktree remove --force` sur un worktree qui contient une jonction `node_modules` (cela peut vider le vrai dossier cible).

### Ordre de suppression proposé (lots indépendants)

1. **Stubs `js/data/*/index.js`** (20 fichiers, A), avec dans le même lot : CLAUDE.md §3 (déclarer dans `js/loader.js`), CODEBASE_MAP.md (20 entrées et effectifs), contenu.md (4 lignes).
2. **Fichiers isolés servis** : `images/devoir/logo_sparklearning.jpg` (A) et `maintenance.html` (B, selon votre réponse).
3. **Outillage Claude** : `.claude/commands/generer-modules.md` (A), `.claude/settings.local.json` à retirer du suivi et à ignorer, `.claude/settings.json` à vider, `.claudeignore` (B).
4. **Docs des fonctionnalités supprimées** : spec AdSense, `plan-fondations-monetisation.md`, `firestore-rules-td.patch` avec retouche de RAPPORT-TD.md (A).
5. **Archives et plans terminés** : 5 archives + 11 plans et specs superpowers (B, selon votre politique d'historique).
6. **`scripts/youtube-daily.js`** (B, si aucune nouvelle vidéo n'est prévue).
7. **Corrections sans suppression** (D/E) : CLAUDE.md (render.js, 6 moteurs, pushState), dev-guidelines.md, `robots.txt` (3 lignes), CODEBASE_MAP.md (`#nav-shop`, emplacements pub, `teacher`/`homework`), README.md, libellé de `home.js` (implique un `?v=`), test `test-devoir-demarrage.js` (30 → 34).
8. **Local, hors git** : `scratchpad_patch.js`, `bts-fed/`, `graphify-out/`, `firestore-debug.log` ; worktrees et branches fusionnées une fois leur travail non commité examiné.
9. **À étudier à part** (pas une simple suppression) : abandon du repli `.mp4` (163 Mo).

Après chaque lot : `node scripts/test-devoir-*.js` (unitaires), `node scripts/check-decimal-notation.js`, puis mise à jour de CODEBASE_MAP.md et contenu.md.

---

## Annexe 1 — Tests de référence (avant toute suppression)

| Script | Résultat |
|---|---|
| `check-decimal-notation.js` | ✅ 0 erreur, 0 avertissement |
| `test-companion-srs.js` | ✅ 5/5 |
| `test-devoir-antitriche.js` | ✅ 7 |
| `test-devoir-engine.js` | ✅ 49 |
| `test-devoir-entrainement.js` | ✅ 12 |
| `test-devoir-equation.js` | ✅ 28 |
| `test-devoir-rapport.js` | ✅ 7 |
| `test-devoir-store.js` | ✅ 3 |
| `test-devoir-suivi.js` | ✅ 21 |
| `test-devoir-td-extract.js` | ✅ 16 |
| `test-devoir-td.js` | ✅ 17 |
| `test-devoir-tentatives.js` | ✅ 5 |
| `test-prerender.js` | ✅ |
| `test-devoir-demarrage.js` | ❌ **code de sortie 1** : 5 tests passent, mais « les 30 fonctions sont toujours exportées » échoue (34 ≠ 30). Le test est périmé, pas le code. |
| `test-devoir-{ia,regles,fonctions,e2e,tout}.js` | non lancés : ils demandent les émulateurs (`node scripts/devoir-emulateurs.js test`) |

## Annexe 2 — Code mort à l'intérieur de fichiers utilisés (hors périmètre « fichiers »)

- `js/loader.js` : les clés `'physique-1'` et `'physique-2'` sont déclarées **deux fois** dans `DATA_FILES`, et environ 45 entrées physique le sont deux fois dans `MODULE_INDEX`. Sans effet (la seconde écrase la première à l'identique), mais cela fait 80 lignes de bruit.
- `js/views/adminPanel.js:335` : bouton « → Élève » pour `role === 'teacher'`, un rôle de l'espace enseignant supprimé.

---

## Décisions de Dylan et exécution (2026-12-11, même jour)

**Décisions** : supprimer tout ce qui est quantifié et certain ; supprimer les plans superpowers terminés ; retirer les réglages Claude du suivi. **À garder** : `maintenance.html` (page de secours, importante), `scripts/youtube-daily.js` (YouTube en pause, peut reprendre), les vidéos `.mp4` (repli si YouTube ne charge pas).

**Fait (non commité)** : 44 fichiers retirés du dépôt, ≈ 396 Ko :
- lot 1 : les 20 `js/data/*/index.js` ; CLAUDE.md §3 corrigé (déclarer dans `js/loader.js`), ainsi que §1 (6 moteurs, routeur `pushState`, plus de `render.js`) ; 18 entrées retirées de CODEBASE_MAP.md et effectifs corrigés (4e, 2nde, Tle, BTS, SI 1re/Tle/BTS) ; 4 lignes retirées de contenu.md ;
- lot 2 : `images/devoir/logo_sparklearning.jpg` ;
- lot 3 : `.claude/commands/generer-modules.md`, `.claude/settings.json`, `.claudeignore` supprimés ; `.claude/settings.local.json` retiré du suivi (le fichier reste sur le poste) et ajouté à `.gitignore` ; `.claude/rules/dev-guidelines.md` corrigé (`render.js`, caractère de contrôle `\f` qui produisait « lashcards ») ;
- lot 4 : spec AdSense, `plan-fondations-monetisation.md`, `firestore-rules-td.patch` (RAPPORT-TD.md retouché) ;
- lot 5 : les 5 archives restantes (dossier `docs/archives/` supprimé) et les 11 plans et specs superpowers terminés ; la mention restante dans la spec pré-rendu SEO est annotée ;
- corrections : `robots.txt` (`/teacher`, `/homework`, `/playlist` retirés), CODEBASE_MAP.md (`#nav-shop`, emplacements pub, branches `teacher`/`homework`), README.md (avertissement sur la pub, lien `docs/archives/`) ;
- hors git : `scratchpad_patch.js`, `firestore-debug.log`, `bts-fed/` (pré-rendu local), `graphify-out/` supprimés ; branches locales fusionnées supprimées (`git branch -d`) : `devoir-attente`, `devoir-mvp1` à `devoir-mvp4`, `entrainement-td`.

**Vérifications après suppression** : tests unitaires identiques à la référence (seul `test-devoir-demarrage.js` échoue, comme avant : 30 attendues, 34 exportées) ; `check-decimal-notation.js` 0/0 ; `analyser-corpus.js` fonctionne sans les `index.js` ; nouveau parcours Puppeteer des 43 routes : 317 fichiers demandés, 0 manquant, 0 erreur JS.

**Non fait (laissé volontairement)** : aucun fichier de `js/` ni `index.html` touché, donc pas de `?v=` à incrémenter ; libellé `aria-label` « manuels » (`home.js`), doublons de `js/loader.js`, test `test-devoir-demarrage.js` à mettre à jour ; les worktrees `devoir-td` et `fed-s8-programme` (travail non commité dedans) et leurs branches.
