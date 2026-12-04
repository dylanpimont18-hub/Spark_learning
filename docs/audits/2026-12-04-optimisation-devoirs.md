# Audit d'optimisation du module « Devoirs » — 4 décembre 2026

Pour : Dylan. Lecture seule : aucun fichier du site n'a été modifié, rien n'a été déployé ni commité,
aucune donnée d'étudiant n'est sortie du poste. Les mesures ont été faites sur le site public en simple
consultation (toute requête qui aurait écrit en production a été bloquée) et en local.

Repères de vocabulaire :
- une **lecture** ou une **écriture** = un document Firestore lu ou écrit (c'est ce que Firebase compte et facture) ;
- un **appel** = une Cloud Function appelée par la page ;
- **profil lent** = réseau de 1,6 Mbit/s avec 150 ms de latence, processeur ralenti 4 fois (proche d'un vieux poste de lycée sur un réseau chargé) ;
- **[mesuré]** = chiffre relevé pendant l'audit ; **[estimé]** = calculé à partir du code, avec les hypothèses indiquées.

---

## 1. Synthèse

1. **Panneau enseignant : ne plus relire toutes les copies rendues de l'année à chaque clic de sous-onglet.** Le bandeau « à corriger » relit toutes les sessions et toutes les copies rendues, même archivées, à chaque changement de vue. En fin d'année : de l'ordre de **2 000 lectures et 10 à 25 Mo évités par clic** [estimé]. Effort S.
2. **Page d'accueil publique : charger le module Devoirs seulement quand l'enseignant ouvre l'onglet.** Aujourd'hui, tout visiteur télécharge les 14 scripts du panneau. Résultat : le premier affichage passe de **4,6 s à 4,0 s**, la page est prête en **4,6 s au lieu de 5,5 s**, avec 91 Ko et 14 requêtes en moins [mesuré, profil lent]. Effort S.
3. **mathjs seulement pour la banque d'exercices.** Il bloque chaque ouverture de l'onglet Devoirs, même pour aller au tableau de bord : on gagne **1,8 s** à l'ouverture [mesuré, profil lent]. Effort S.
4. **Pendant une épreuve : un enregistrement automatique moins fréquent (fait depuis : 3 min) et un tableau de bord mis à jour ligne par ligne.** Pour une classe de 30 sur 1 h, environ **60 % d'appels, de lectures et d'écritures en moins** (de 26 000 à 10 000 lectures) [estimé]. Le journal du tableau de bord ne se refermera plus toutes les secondes. Efforts S et M.
5. **Pré-correction de plusieurs copies à la fois, au lieu d'une après l'autre.** Une classe de 30 serait pré-corrigée en **5 min environ au lieu de 20 à 25 min** [estimé]. Mettre en cache le début du message envoyé ferait aussi baisser le coût de 10 à 15 % [estimé]. Effort S à M.

Avec un effort moyen, on gagne aussi beaucoup sur les TD : chaque copie de TD recopie l'énoncé entier (17 à 27 Ko). Il repasse sur le réseau du lycée à chaque enregistrement, environ **85 % des données échangées pendant un TD de 3 h** [estimé].

Dans les euros, Firebase coûte peu (quelques centimes par épreuve au-delà du quota gratuit). Ce qui compte, c'est **la réactivité sur des postes lents, la charge du réseau du lycée et la marge sous le quota gratuit**. Une seule épreuve de 1 h consomme déjà la moitié des lectures et 60 % des écritures gratuites d'une journée.

---

## 2. Mesures de départ

### 2.1 Chargement des pages

| Mesure | Valeur | Type | Méthode |
|---|---|---|---|
| `/devoirs` : poids transféré par la page (scripts + CSS, hors polices) | 308 Ko compressés, 1,22 Mo décompressés, 18 fichiers | mesuré | A |
| `/devoirs` dont SDK Firebase (app, auth, firestore, functions, storage) | 167 Ko compressés (Firestore seul : 101 Ko) | mesuré | A |
| `/devoirs` dont code du devoir (`js/devoir/*`) | 48 Ko compressés, 180 Ko décompressés | mesuré | A |
| `/devoirs` profil lent : premier affichage / page prête / chargement complet | 2,7 s / 2,4 s / 4,1 s, 623 Ko au total (MathLive compris) | mesuré, médiane de 3 | B |
| `/devoirs` profil lent sans SDK Storage ni MathLive au démarrage | 2,4 s / 2,3 s / **2,8 s**, 426 Ko | mesuré | B |
| Accueil `/` : scripts et CSS | 452 Ko compressés, 1,8 Mo décompressés, 62 fichiers | mesuré | A |
| Accueil `/` dont module Devoirs (14 scripts) | **88,5 Ko compressés, 332 Ko décompressés** | mesuré | A |
| Accueil profil lent : premier affichage / page prête | 4,6 s / 5,5 s (724 Ko) | mesuré | B |
| Accueil profil lent **sans** les scripts du devoir | **4,0 s / 4,6 s** (633 Ko, 14 requêtes de moins) | mesuré | B |
| mathjs (onglet Devoirs) : téléchargement + exécution | 146 Ko compressés (654 Ko) ; **1,8 s** en profil lent | mesuré | C |
| MathLive (page étudiant) | 188 Ko compressés (848 Ko) ; 1,25 s | mesuré | C |
| KaTeX / SDK Firestore | 0,78 s / 0,77 s | mesuré | C |
| En-têtes de cache des fichiers JS et CSS | `Cache-Control: max-age=3600` (1 h) ; seul `/media/**` a 7 jours (`firebase.json`) | mesuré | A |

### 2.2 Écran de copie de l'étudiant (écran de 1366×768)

| Mesure | Valeur | Type | Méthode |
|---|---|---|---|
| Haut de l'énoncé | 292 px sous le haut de l'écran | mesuré | D |
| Haut du cadre de réponse | 500 px | mesuré | D |
| Bas du cadre de réponse (barre d'équations dessous) | 967 px, donc **sous le bord de l'écran** (768 px) | mesuré | D |
| En-tête (titre, état, minuteur, « Rendre ») | collé en haut, toujours visible au défilement | lu dans `css/styles.css:5009` | — |
| Coût d'une frappe (CPU ÷4), cadre avec 1 / 5 / 15 / 30 équations | médiane 1,2 / 2,2 / 4,4 / 10,6 ms ; 90 % des frappes sous 2,4 / 6,6 / 17,7 / 15,3 ms | mesuré | E |

### 2.3 Lectures et écritures Firebase par geste

Les émulateurs ne tournent pas sur ce poste (Java absent), donc les chiffres ci-dessous sont comptés dans le code [estimé].

Hypothèses : classe de 30, 3 exercices par copie. Pour le volume de fin d'année : 200 exercices en banque, 60 séances (40 évaluations, 20 TD) et 1 500 copies rendues.

| Geste | Lectures | Écritures | Appels | Preuve |
|---|---|---|---|---|
| Un étudiant tape | 0 (copie locale à chaque frappe) | 0 | 0 | `devoirEleve.js:587-595` |
| Enregistrement automatique (`saveDraft`), toutes les 10 s tant qu'il y a du nouveau | 2 (transaction) + 1 (écoute de l'étudiant) + 1 (tableau de bord) = **4** | **2** (copie + partie privée) | 1 | `devoirEleve.js:19, 784-785` ; `session.ts:735-761` |
| Entrée d'un étudiant (classes, code, nom) | ≈ 35, dont 30 pour la liste des noms (toutes les copies de la séance relues) | 2 à 3 | 3 | `session.ts:509-524, 606` |
| Lancement de l'épreuve (30 copies) | ≈ 130 | ≈ 120 | 1, mais **30 démarrages l'un après l'autre** | `session.ts:386-393` |
| Ouvrir le tableau de bord | 1 + 30 + tous les événements de la séance (≈ 150) | 0 | 0 | `devoirSessions.js:501-503` |
| Ouvrir l'onglet Devoirs (fin d'année) | banque entière (200) + classes + **bandeau « à corriger » ≈ 1 700** | 0 | 0 | `devoirAdmin.js:58, 154-158` ; `devoirStore.js:209-217` |
| Chaque clic de sous-onglet ou de filtre | **à nouveau ≈ 1 700** (+ 60 pour la liste des séances) | 0 | 0 | `devoirAdmin.js:122-165` |
| Ouvrir la liste des copies d'une séance | 30 + 90 fiches + 30 parties privées = 150 | 0 | 0 | `devoirCorrection.js:44-46` |
| Relire une copie | 1 (partie privée relue alors qu'elle est déjà chargée) | 0 | 0 | `devoirCorrection.js:273` |
| Ouvrir le Suivi | **toutes** les fiches validées et parties privées validées depuis le début, plus toutes les séances (≈ 4 000 à 6 000 en fin d'année) | 0 | 0 | `devoirSuivi.js:232` ; `devoirStore.js:168-177` |

**Épreuve d'1 h, classe de 30** [estimé] :

Hypothèse : l'étudiant a quelque chose de nouveau à enregistrer la moitié du temps, ce qui donne environ 200 enregistrements par étudiant (180 automatiques et 20 en quittant un champ ou un exercice).

| | Aujourd'hui (10 s) | Avec 30 s |
|---|---|---|
| Appels `saveDraft` | ≈ 6 000 | ≈ 2 400 |
| Lectures | ≈ 26 000 | ≈ 10 500 |
| Écritures | ≈ 12 500 | ≈ 5 000 |
| Reconstructions complètes du tableau de bord | ≈ 6 000 (1,7 par seconde) | ≈ 2 400 (ou zéro avec la mise à jour ligne par ligne) |
| Données descendues (copie de 6 à 10 Ko renvoyée à l'étudiant et à l'enseignant à chaque enregistrement) | ≈ 90 Mo pour la classe, dont ≈ 45 Mo pour le poste enseignant | ≈ 35 Mo |
| Part du quota gratuit d'une journée (50 000 lectures, 20 000 écritures) | 52 % / 62 % | 21 % / 25 % |

**TD de 3 h** [estimé] :

Hypothèse : un enregistrement toutes les 30 s en moyenne, l'étudiant travaillant aussi dans Revit. Cela fait environ 10 800 enregistrements pour la classe.

Une copie de TD pèse 25 à 35 Ko, car l'énoncé du TD est recopié dedans : 17 à 27 Ko mesurés sur `erpw-td01` à `td10`. Chaque enregistrement fait redescendre ce poids deux fois, une fois chez l'étudiant et une fois chez l'enseignant. Total : **≈ 700 Mo sur le réseau du lycée, dont ≈ 350 Mo pour le seul poste enseignant**.

### 2.4 Fonctions serveur et pré-correction

| Mesure | Valeur | Type | Preuve |
|---|---|---|---|
| Fonctions déployées | 24, chacune son propre service, `maxInstances: 10`, mémoire par défaut | lu | `functions/src/index.ts`, `commun.ts:40` |
| Réveil anticipé | 8 fonctions étudiant, appelées dès l'ouverture de `/devoirs` ; **aucune fonction enseignant** | lu | `devoirFirebase.js:97` ; `estReveil` présent dans 4 fichiers sur 8 |
| Démarrage à froid | ≈ 7 s d'après le commentaire du code ; non remesuré | non mesuré | `devoirFirebase.js:94` |
| Démarrage sans mathjs, SDK Anthropic ni Storage | vérifié : `test-devoir-demarrage.js`, 5 tests réussis | mesuré | — |
| Pré-correction : copies traitées | **une à la fois** depuis le navigateur ; dans une copie, 3 exercices en parallèle | lu | `devoirAdmin.js:100-115`, `devoirCorrection.js:237`, `correction.ts:37, 408` |
| Modèle, réglages | `claude-sonnet-5-5`, `max_tokens` 16 000, réflexion par défaut (adaptative, effort « high »), **pas de mise en cache** | lu | `ia.ts:22, 466-476` |
| Taille d'un message (un exercice d'évaluation) | consignes 6 731 car. (TD : 7 332) + schéma 1 966 car. + message ≈ 5 000 car., soit **≈ 3 900 jetons en entrée** | mesuré (caractères), estimé (jetons ≈ car. / 3,5) | `functions/lib/ia.js` |
| Coût par copie de 3 exercices | ≈ 0,08 $ (3 900 jetons en entrée à 2 $ le million, ≈ 2 000 jetons en sortie, réflexion comprise, à 10 $), **≈ 2,5 $ par classe de 30** | estimé | tarifs Sonnet 5.5 |
| Durée | 20 à 60 s par exercice, soit 30 à 60 s par copie et **20 à 25 min par classe** | estimé | — |
| Consommation réelle de jetons | **non enregistrée** (le champ `usage` de la réponse est ignoré) | lu | `ia.ts:477-483` |
| Captures de TD | largeur ramenée à 1 600 px, JPEG 0,85. Une capture de 1 600×900 ≈ 1 800 jetons | estimé | `devoirEleveTd.js:13-15` |

### 2.5 Tests

| Suite | Durée | Résultat |
|---|---|---|
| `test-devoir-engine` | 1,2 s | 48 réussis |
| `equation`, `antitriche`, `store`, `suivi`, `rapport`, `td` | 0,2 s chacune | 28 / 7 / 3 / 18 / 7 / 17 réussis |
| `td-extract`, `tentatives`, `ia` | 0,8 / 0,9 / 0,7 s | 16 / 5 / 30 réussis |
| `demarrage` (après compilation) | 2,5 s | 5 réussis |
| `devoir-emulateurs.js test regles / fonctions / e2e` | **non lancés** : Java absent de ce poste | — |

### Méthodes, pour remesurer après correction

- **A, poids des fichiers** : le script `mesure.sh` (annexe) lit la page publique, liste les `<script>` et `<link>`, puis télécharge chaque fichier deux fois : compressé (`Accept-Encoding: br, gzip`, pour le poids transféré) et décompressé (`--compressed | wc -c`).
- **B, chargement en profil lent** : `node charge.js <url> [--sans-devoir] [--bloquer=regex] 3` (annexe), avec Puppeteer (déjà dans `node_modules`) et le protocole Chrome. Réseau à 1,6 Mbit/s et 150 ms, processeur ÷4, cache vide, médiane de 3 passages. Connexion, fonctions, Firestore et mesure d'audience sont bloqués : aucune écriture en production. Il remplace Lighthouse, qui n'est pas installé ; « premier affichage » = `first-contentful-paint`, « page prête » = `DOMContentLoaded`.
- **C, bibliothèques** : `node lib.js`, même profil. Le chiffre couvre le téléchargement et l'exécution, sur une page vide.
- **D, écran étudiant** : `node ecran.js`. Ouvre `/devoirs` (serveur bloqué), affiche une copie fictive de 3 exercices avec `DevoirEleve._surCopie`, relève les positions et fait une capture d'écran.
- **E, frappe** : `node frappe.js`. Reproduit le travail fait à chaque frappe (relecture de toutes les équations du cadre, puis copie complète dans le stockage local), sur un processeur ÷4.
- **Lectures et écritures** : à recompter sur les émulateurs (installer Java, puis `node scripts/devoir-emulateurs.js`), en lisant le compteur de requêtes de l'interface des émulateurs (port 4000) pendant chaque geste.

---

## 3. Propositions classées par rapport gain / effort

Effort : **S** = moins d'une demi-journée, **M** = 1 à 2 jours, **L** = plusieurs jours avec migration.

### Gains rapides (gain fort, effort S)

#### P1. Bandeau « à corriger » : arrêter de relire toute l'année à chaque clic
- **Constat.** `_renderVue` appelle `_majACorriger` à chaque affichage (`devoirAdmin.js:157-158`). L'onglet, chaque sous-onglet, chaque filtre de chapitre et chaque sortie de l'éditeur provoquent donc un appel à `listACorriger` (`devoirStore.js:209-217`). Celui-ci lit toutes les séances, puis **toutes les copies rendues sans aucune limite**, celles des séances archivées comprises : le tri se fait ensuite dans le navigateur. Il lit enfin les parties privées de chaque séance non archivée.
- **Gain.** ≈ 1 700 lectures évitées par clic en fin d'année, et 10 à 25 Mo qui ne passent plus sur le réseau (une copie de TD pèse ≈ 35 Ko). La navigation dans l'onglet ne dépend plus du réseau [estimé].
- **Proposition.**
  1. Ne recalculer qu'à l'ouverture de l'onglet et après une action qui change le compte (pré-correction, validation, fermeture de séance).
  2. Ne lire que les copies des séances non archivées : `where('session_id', 'in', ids)` par paquets de 30.
  3. Plus tard : tenir deux compteurs (`a_precorriger`, `a_valider`) sur la séance, mis à jour par les fonctions serveur. Le bandeau ne coûterait alors qu'une lecture par séance.
- **Risque.** Aucun pour les comportements à conserver. Seul défaut : le compteur peut afficher quelques secondes de retard.
- **Fichiers.** `js/devoir/devoirAdmin.js`, `js/devoir/devoirStore.js`.

#### P2. Ne plus charger le module Devoirs sur la page d'accueil publique
- **Constat.** `index.html:67-79` charge 13 fichiers du panneau enseignant pour tous les visiteurs. Seul `AdminPanel._loadTab('devoirs')` s'en sert (`adminPanel.js:185`). `devoirFirebase.js` doit rester, car `authService.js:13-17` l'appelle.
- **Gain.** Mesuré en profil lent : premier affichage 4,6 s → 4,0 s, page prête 5,5 s → 4,6 s, 91 Ko et 14 requêtes en moins pour chaque visiteur du site.
- **Proposition.** Une petite fonction `chargerModuleDevoirs()` dans `adminPanel.js`, qui injecte les 13 scripts dans l'ordre actuel (avec `?v=`) avant `DevoirAdmin.render`. On peut garder les mêmes fichiers.
- **Risque.** Aucun côté étudiant. Côté enseignant : la première ouverture de l'onglet coûte une fois ≈ 1 s de plus, puis le navigateur garde les fichiers en cache.
- **Fichiers.** `index.html`, `js/views/adminPanel.js`. Mettre à jour la règle d'ordre de chargement dans `CLAUDE.md` §1.

#### P3. mathjs seulement pour la banque et l'éditeur d'exercice
- **Constat.** `DevoirAdmin.render` attend mathjs avant d'afficher quoi que ce soit (`devoirAdmin.js:58`). Or `_calc` ne sert qu'à valider un exercice et à en prévisualiser les variantes (`devoirAdmin.js:250, 288, 425`).
- **Gain.** 1,8 s de moins à chaque première ouverture de l'onglet, en profil lent [mesuré]. 146 Ko en moins quand on va directement au tableau de bord ou à la correction.
- **Proposition.** Afficher tout de suite et appeler `_ensureCalc()` seulement en ouvrant l'éditeur ou quand la file « À valider » n'est pas vide. Sur l'onglet Banque, le lancer en arrière-plan, sans attendre.
- **Risque.** Aucun.
- **Fichier.** `js/devoir/devoirAdmin.js`.

#### P4. Lancer l'épreuve : démarrer les copies en parallèle
- **Constat.** `session.ts:389-393` démarre les 30 copies l'une après l'autre. Chaque démarrage fait 2 lectures et une transaction (≈ 4 allers-retours vers Firestore).
- **Gain.** Le dernier étudiant voit sa copie 3 à 6 s après le premier aujourd'hui, moins d'1 s ensuite [estimé]. L'heure de fin est commune (`debut` est le même pour tous), donc ces secondes sont aujourd'hui perdues par les derniers servis.
- **Proposition.** Des paquets de 10 démarrages lancés ensemble avec `Promise.all`. Chaque copie a sa propre transaction et son propre historique, donc pas de conflit.
- **Risque.** Faible : le compteur `n` reste juste.
- **Fichier.** `functions/src/session.ts`.

#### P5. Réveiller aussi les fonctions de l'enseignant
- **Constat.** Seules les fonctions étudiant répondent au réveil (`estReveil`). `updateSession` (lancer, fermer, prolonger), `releaseName`, `unlockCopy`, `runPreCorrection` et `validateCorrection` ne répondent pas. La première action de la journée paie donc le démarrage à froid, ≈ 7 s d'après `devoirFirebase.js:94`.
- **Gain.** Le premier « Lancer l'épreuve » ou le premier « Libérer le nom » répond en ≈ 1 s au lieu de ≈ 7 s [estimé].
- **Proposition.** Ajouter `if (estReveil(req)) return REVEIL;` en tête de ces fonctions. Appeler `DevoirFirebase.reveiller([...])` à l'ouverture du sous-onglet Évaluations ou TD, puis à l'ouverture de la relecture.
- **Garder un exemplaire toujours prêt (`minInstances: 1`) ?** Non. On paierait une instance allumée en permanence pour quelques heures de classe par semaine, alors que le réveil anticipé suffit.
- **Risque.** Aucun : le réveil ne lit ni n'écrit rien.
- **Fichiers.** `functions/src/session.ts`, `antitriche.ts`, `correction.ts`, `js/devoir/devoirSessions.js`, `devoirTdAdmin.js`, `devoirCorrection.js`.

#### P6. Mettre en cache le début du message de pré-correction, et enregistrer la consommation
- **Constat.** `appelerModele` (`ia.ts:466-476`) renvoie à chaque appel les consignes (≈ 1 900 jetons), identiques pour tous les exercices d'une même passe, sans mise en cache. Le champ `usage` de la réponse n'est gardé nulle part, donc ni le coût ni la durée réels ne sont connus.
- **Gain.** Les consignes relues depuis le cache coûtent 0,10 $ le million de jetons au lieu de 2 $. C'est ≈ 10 à 15 % de moins par appel et un début de réponse un peu plus rapide [estimé]. Le cache dure 5 min : il reste chaud pendant toute une passe sur une classe.
- **Proposition.**
  1. Écrire `system` sous forme de bloc portant `cache_control: { type: 'ephemeral' }`. Les consignes font plus que le minimum de 512 jetons.
  2. Recopier `usage` (jetons d'entrée, de sortie, de cache) et la durée de l'appel dans `fiche.ia`. Sans cela, impossible de vérifier les gains de P6, P8 et L3-3.
- **Risque.** Aucun : la réponse du modèle reste la même. Si l'enseignant modifie les consignes, le cache se refait tout seul.
- **Fichiers.** `functions/src/ia.ts`, `correction.ts`.

#### P7. Valider « les copies sans point à voir » en une fois
- **Constat.** `devoirCorrection.js:506-512` valide les copies une par une, chacune par un appel séparé.
- **Gain.** 30 copies validées en ≈ 3 s au lieu de 10 à 30 s [estimé].
- **Proposition.** 5 validations à la fois côté navigateur, ou une fonction qui accepte une liste.
- **Risque.** Aucun.

#### P8. Petites économies sans risque
- `devoirCorrection.js:273` : ne pas relire la partie privée d'une copie déjà chargée par `listPrives` (une lecture et ≈ 200 ms de moins par copie ouverte).
- `devoir.html:21` : ne plus charger `firebase-storage-compat.js` pour une évaluation. `DevoirFirebase.stockage()` sait déjà le charger à la demande (`devoirFirebase.js:61-74`). Lancer MathLive après le premier écran plutôt que dans `init` (`devoirEleve.js:85`) : le SDK Firebase et la connexion ont ainsi tout le réseau pour eux. Ensemble : 197 Ko de moins au démarrage, chargement complet 4,1 s → 2,8 s [mesuré]. MathLive est prêt bien avant le lancement, pendant la salle d'attente.
- `devoir.html` : écrire « Chargement… » directement dans le `<div id="devoir">`. Aujourd'hui la page reste blanche tant que tous les scripts ne sont pas exécutés.
- `firebase.json` : donner un cache long (`public, max-age=31536000, immutable`) à `/js/devoir/**`, puisque tous ces fichiers portent `?v=`. Le visiteur qui revient évite ainsi ≈ 15 vérifications de 150 ms chacune. **Ne pas** l'étendre à `/js/data/**`, que `loader.js:478-485` charge sans `?v=`.
- `correction.ts:296` : le message « Le secret ANTHROPIC_API_KEY n'est pas défini » peut s'afficher dans le panneau enseignant. Le remplacer par « Service de pré-correction non configuré ».

### Chantiers moyens

#### M1. Enregistrement automatique moins fréquent que toutes les 10 s

> **Fait le 4 décembre 2026 (commit `7105d9e`).** Dylan a choisi **3 min** : la minuterie n'est qu'un filet de sécurité, puisque les autres déclencheurs (ci-dessous) restent immédiats. L'indicateur affiche « Enregistré sur ce poste » tant que l'envoi n'est pas fait. Perte maximale en cas de panne du poste suivie d'une reprise ailleurs : 3 min de frappe dans une même case. Environ 1 000 à 1 500 appels par épreuve d'1 h au lieu de 6 000 [estimé, dépend de la fréquence des sorties de case]. Le texte ci-dessous est l'analyse d'origine.

- **Constat.** `AUTOSAVE_MS: 10000` (`devoirEleve.js:19`). Chaque envoi déclenche 4 lectures, 2 écritures et 1 appel, et l'écran de l'enseignant se reconstruit en entier.
- **Gain.** ≈ 60 % d'appels, de lectures, d'écritures et de reconstructions en moins (tableau du §2.3).
- **Ce qui reste inchangé.** Un enregistrement part toujours immédiatement en quittant un champ, en changeant d'exercice, en quittant la page (`_surFocus`), au retour du réseau, et au rendu (`submitCopy` emporte le brouillon non envoyé). La saisie est copiée sur le poste à chaque frappe.
- **Risque pour « la copie n'est jamais perdue ».**
  - Rechargement, coupure réseau, fin du temps : aucun changement, la copie locale et le rendu couvrent ces cas.
  - **Seul cas qui empire** : le poste tombe en panne et l'étudiant reprend sur un autre poste. Il peut alors perdre jusqu'à 30 s de frappe au lieu de 10 s.
  - Compromis possible : 20 s. **À décider par Dylan.**
- **Effort.** S pour le réglage. Vérifier `suiteReveil` et les tests de bout en bout qui attendent un enregistrement.

#### M2. Tableau de bord mis à jour ligne par ligne
- **Constat.** Chaque brouillon reçu reconstruit tout le tableau et le journal (`devoirSessions.js:79-95, 502`), soit ≈ 1,7 fois par seconde avec 30 étudiants. Trois conséquences :
  - le `<details>` du journal (`devoirSessions.js:661`) est recréé fermé : **l'enseignant ne peut pas garder le journal ouvert** ;
  - un bouton visé par la souris peut être remplacé au moment du clic. Les tests ont dû contourner le problème avec `cliquerEnDirect` (`scripts/test-devoir-e2e.js:108`) ;
  - pour chaque étudiant, la liste complète des événements est parcourue trois fois (`devoirSessions.js:535-540`).
- **Gain.** Écran stable et clics fiables ; presque plus de calcul dans le navigateur de l'enseignant ; tests plus simples.
- **Proposition.** Chaque `<tr>` porte `data-copie`. À la réception, ne remplacer que les lignes dont la copie a changé, et regrouper les événements par copie une seule fois. Reconstruire tout le tableau seulement quand l'état de la séance change (salle d'attente → lancée → fermée). Le journal est ajouté par le haut, sans recréer le `<details>`. Même travail pour la liste des copies de `devoirCorrection.js:66-77`, qui se reconstruit, KaTeX compris, à chaque fiche écrite pendant « Tout pré-corriger ».
- **Risque.** Moyen : c'est l'écran le plus utilisé en classe. Garder la suite de bout en bout comme filet de sécurité.
- **Effort.** M. **Fichiers.** `js/devoir/devoirSessions.js`, `devoirTdAdmin.js`, `devoirCorrection.js`.

#### M3. Pré-correction : plusieurs copies à la fois

> **Décision de Dylan (4 décembre 2026) : la pré-correction se fait devoir par devoir.** Le bouton « Lancer la pré-correction (N copies) » de l'écran de correction d'un devoir (`devoirCorrection.js:207`) devient le seul chemin : c'est lui qu'on parallélise en premier. Le bouton « Tout pré-corriger » du bandeau (`devoirAdmin.js:84, 91-117`) est retiré ; le bandeau liste à la place les devoirs qui ont des copies en attente, avec un lien vers leur écran de correction (à faire avec P1).
- **Constat.** `_toutPreCorriger` (`devoirAdmin.js:100-115`) et `_lancer` (`devoirCorrection.js:237`) attendent la fin d'une copie avant de lancer la suivante. Le serveur accepte pourtant 5 instances (`correction.ts:273`), chacune corrigeant 3 exercices en parallèle.
- **Gain.** 3 copies à la fois : ≈ 7 à 8 min pour une classe au lieu de 20 à 25 ; 5 à la fois : ≈ 5 min [estimé].
- **Points d'attention.**
  - Le compteur quotidien `reserverAppel` (`correction.ts:47-58`) est une transaction sur un seul document. Avec 15 appels simultanés, les transactions vont se gêner et recommencer. Passer à `FieldValue.increment(1)` avec une vérification après coup.
  - En cas de saturation du service, le SDK refait déjà 2 essais. L'arrêt sur `resource-exhausted` existe déjà.
- **Risque.** Faible. L'avancement affiché doit compter les copies terminées, pas la copie en cours.
- **Effort.** S à M. **Fichiers.** `js/devoir/devoirAdmin.js`, `devoirCorrection.js`, `functions/src/correction.ts`.

#### M4. Copies de TD : ne plus recopier l'énoncé dans chaque copie
- **Constat.** `startTdCopy` recopie toutes les parties du sujet, énoncés compris, dans `devoir_copies` (`td.ts:138-147, 205`). Chaque enregistrement renvoie la copie entière à l'étudiant et à l'enseignant, alors que l'énoncé ne change jamais.
- **Gain.** ≈ 85 % de données en moins pendant un TD (≈ 700 Mo → ≈ 100 Mo pour la classe sur 3 h) [estimé]. Le tableau de bord de TD devient plus léger aussi.
- **Proposition.**
  1. Créer un document `devoir_td_sujet/{td}` sans réponses ni corrigé, lisible par un étudiant qui a une copie ouverte de ce TD.
  2. La copie ne garde que l'identifiant, le titre et la liste des blocs de chaque partie.
  3. La page étudiant lit le sujet une fois et le garde en mémoire.
- **Risque.**
  - Les anciennes copies doivent rester lisibles : garder la lecture de `attributions[].enonce` quand le champ existe.
  - Nouvelle règle Firestore à tester (`test regles`).
  - Aucune fuite de corrigé possible, puisque le document ne le contient pas.
- **Effort.** M à L. **Fichiers.** `functions/src/td.ts`, `firestore.rules`, `js/devoir/devoirEleveTd.js`, `devoirCorrectionTd.js`, `devoirRapport.js`.

#### M5. Écran de copie étudiant : faire remonter la réponse
- **Constat [mesuré].**
  - Sur un écran de 1366×768, l'énoncé commence à 292 px et le cadre de réponse à 500 px. Le bas du cadre, avec sa barre d'équations, est à 967 px, donc sous le bord de l'écran.
  - La même consigne apparaît trois fois : le bandeau « Travaillez comme un technicien… » (62 px, `devoirEleve.js:503`), l'aide sous « Votre réponse » (`devoirEleve.js:469`) et le texte indicatif du cadre (`devoirEleve.js:477`).
  - Le minuteur reste visible : l'en-tête est collé en haut.
- **Proposition.**
  - En composition, ramener la consigne à une ligne repliable (« Rappel de la démarche »). Elle reste affichée en entier dans la salle d'attente, où l'étudiant a le temps de la lire.
  - Garder le texte indicatif, plus utile au moment d'écrire, et supprimer l'aide qui le répète.
  - Placer la barre d'équations au-dessus du cadre, ou ramener le cadre à 6 lignes (`rows: 10` à `devoirEleve.js:476`), à condition qu'il s'agrandisse à la frappe (à vérifier).
- **Gain.** Le cadre remonte d'environ 80 px [estimé : bandeau de 62 px réduit à une ligne, aide de 2 lignes supprimée]. Pour que la barre d'équations se voie sans défiler sur un écran de lycée, il faut en plus la déplacer ou réduire le cadre : remonter le cadre ne suffit pas, son bas serait encore vers 890 px.
- **Risque.** La consigne générale est une décision de Dylan (27/11). Elle reste présente, seulement repliée. **À valider.**
- **Effort.** S.

#### M6. Frappe dans un long cadre avec beaucoup d'équations
- **Constat [mesuré].** À chaque frappe, `valeur(pile)` relit **toutes** les équations du cadre (`devoirEditeurEquation.js:168, 310-316`). `_majBloc` recopie ensuite tous les brouillons dans le stockage local (`devoirEleve.js:593`). Sur un processeur ÷4, cela prend 4 à 11 ms par frappe (médiane), jusqu'à 18 ms pour 10 % des frappes à partir de 15 équations. C'est sous le seuil de gêne (≈ 50 ms), mais au-dessus du temps d'une image d'écran (16 ms).
- **Proposition.**
  - Garder en mémoire le LaTeX des équations qui n'ont pas le focus.
  - Regrouper les copies locales toutes les 300 ms, avec une écriture forcée sur `pagehide` et `beforeunload`, pour que la copie ne soit jamais perdue.
- **Gain.** Moins de 2 ms par frappe [estimé].
- **Risque.** Faible si l'écriture forcée est bien branchée. Sans elle, une fermeture brutale pourrait perdre les dernières 300 ms de frappe.
- **Effort.** S à M. Priorité basse.

### Refontes à discuter

#### L1. Réponses dans une sous-collection
Aujourd'hui, `devoir_copies/{id}` contient à la fois l'état de la copie (statut, fin, exercices, message de l'enseignant) et toutes les réponses. Chaque brouillon fait donc redescendre l'ensemble chez l'étudiant et chez l'enseignant.

Proposition : mettre les réponses dans `devoir_copies/{id}/reponses/{attribution}`. La copie principale ne changerait plus que sur un événement : départ, remplacement, verrouillage, prolongation, message. Le serveur y tiendrait seulement un compteur « blocs remplis », modifié quand ce nombre change.

- **Gain.** L'écoute de l'étudiant et le tableau de bord ne reçoivent presque plus rien pendant la composition : ≈ 90 % de lectures et de données en moins [estimé]. Le choix entre 10 s et 30 s (M1) n'aurait presque plus de coût.
- **Risque.** Toutes les lectures de réponses changent : correction, rapport, export, pré-correction, rendu. Les anciennes copies doivent rester lisibles, donc il faut lire les deux formats.
- **Effort.** L.

#### L2. Remplacer l'onglet « Suivi » par un export Pronote par devoir
Voir §4.

#### L3. Pré-correction : coût contre qualité, à mesurer avant d'agir
1. **Traitement par lots de l'API, la nuit.** Pour les copies qui n'ont pas besoin d'être pré-corrigées dans l'heure, le coût baisse de 50 %. Résultats en général en moins d'1 h, sans garantie de délai.
2. **Captures envoyées au modèle en 1 280 px** de large plutôt qu'en 1 600. Une capture passe de ≈ 1 800 à ≈ 1 200 jetons (−36 %). L'enseignant garde l'original. Risque : détails de Revit moins lisibles pour le modèle. À tester sur un TD réel.
3. **Effort de réflexion « medium »** au lieu de « high », la valeur par défaut. La réflexion est facturée comme sortie, et la sortie domine le coût. Effet à mesurer sur 20 copies déjà validées à la main, en comparant les notes proposées. Ne rien changer sans cette comparaison.

#### L4. Découper les plus gros fichiers
`devoirEleve.js` (891 lignes), `devoirEleveTd.js` (867), `devoirEngine.js` (865), `session.ts` (791), `devoirEditeurEquation.js` (740), `devoirSessions.js` (717). Le découpage le plus naturel suit les écrans :
- `devoirSessions.js` → création / tableau de bord / salle d'attente ;
- `session.ts` → entrée de l'étudiant / pilotage par l'enseignant / brouillon et rendu.

Gain : relecture plus facile, rien côté utilisateur. À faire au fil des chantiers M2 et M4 plutôt qu'en une fois.

---

## 4. Ce qu'on retire ou allège parce que Pronote s'en charge

| Élément | Aujourd'hui | Proposition |
|---|---|---|
| Onglet **Suivi** (`devoirSuivi.js`, 509 lignes, 33,6 Ko ; styles `su-*`) | Moyennes par étudiant, par chapitre et par critère, démarche, erreurs, TD. Relit **toutes** les fiches et parties privées validées depuis le début (`devoirStore.js:168-177`) : ≈ 4 000 à 6 000 lectures par ouverture en fin d'année | **Retirer l'onglet.** Garder seulement l'export Pronote (colonne à coller et CSV, déjà écrits : `devoirsDeLaClasse`, `notesDuDevoir`, `textePronote`, `csvPronote`), sous forme d'un bouton « Notes pour Pronote » dans l'écran de correction de la séance. Les données y sont déjà chargées (`listPrives`, `devoirCorrection.js:58`) : **zéro lecture en plus** |
| Moyennes, bulletins, évolution dans l'année | Calculés dans `agreger` | Pronote s'en charge. Retirer |
| Erreurs fréquentes et critères manqués **d'un devoir** | Dans le Suivi | Garder, mais dans le rapport PDF du devoir (`devoirRapport.js`), qui sert à la remédiation |
| `deleteGrade`, `resetClassGrades` (`notes.ts`) | Boutons du Suivi | Retirer avec l'onglet. Garder `deleteSession` pour purger une séance après export |
| Séances anciennes | Gardées indéfiniment, relues par la liste et le bandeau | Une fois les notes reportées dans Pronote, proposer « Archiver » puis « Supprimer » en fin de trimestre. Cela borne toutes les listes et toutes les lectures |
| Liste des étudiants (sous-onglet Classes) | Saisie à la main | Garder : elle sert au choix du nom. Plus tard, import depuis un export CSV de Pronote |

**À conserver** : l'historique des exercices déjà faits par chaque étudiant (`devoir_historique`). Il sert au tirage, pas au suivi.

**Gain total du retrait** :
- ≈ 34 Ko de code et une centaine de règles CSS en moins ;
- deux fonctions serveur en moins ;
- la plus grosse lecture du panneau supprimée ;
- un clic de moins pour reporter les notes : on reste sur l'écran de correction, au lieu de passer par Suivi, puis la classe, puis le devoir.

---

## 5. Plan en trois lots

### Lot 1 : gains rapides sans risque (≈ 2 jours)
1. P1 : bandeau « à corriger » calculé à l'ouverture et après action, copies archivées exclues.
2. P2 : module Devoirs chargé à la demande sur l'accueil.
3. P3 : mathjs seulement pour la banque et l'éditeur.
4. P4 : démarrage des copies en parallèle au lancement.
5. P5 : réveil des fonctions enseignant.
6. P6 : cache des consignes de pré-correction et enregistrement de `usage`.
7. P7 : validation groupée.
8. P8 : petites économies (Storage et MathLive différés, « Chargement… » écrit dans la page, cache long sur `/js/devoir/**`, partie privée non relue, message d'erreur neutre).

À la fin du lot, remesurer avec les scripts B et C (accueil, `/devoirs`, mathjs). Lancer les 4 suites d'émulateurs sur un poste avec Java.

### Lot 2 : chantiers moyens (≈ 1 semaine)
1. M1 : enregistrement automatique à 3 min — **fait** (commit `7105d9e`).
2. M2 : tableau de bord et liste des copies mis à jour ligne par ligne.
3. M3 : pré-correction de 3 à 5 copies à la fois, devoir par devoir, avec un compteur quotidien en incrément ; retrait de « Tout pré-corriger ».
4. M5 : écran de copie plus compact, **après décision de Dylan** sur la consigne repliée.
5. L2 / §4 : onglet Suivi remplacé par « Notes pour Pronote » dans la correction.
6. M6 : frappe allégée, si un retour de classe signale de la lenteur.

### Lot 3 : refontes à discuter
1. M4 : sujet de TD hors des copies.
2. L1 : réponses en sous-collection.
3. L3 : traitement de nuit, captures plus légères, effort de réflexion, **seulement après une comparaison chiffrée sur des copies déjà validées**.
4. L4 : découpage des gros fichiers, au fil des chantiers.

### Lisibilité du code (en continu)
- `_esc` est recopié dans 8 fichiers ; `_ms`, `_duree`, `_toast` et `_action` sont en double entre `devoirSessions.js`, `devoirTdAdmin.js`, `devoirSuivi.js` et `devoirCorrection.js`. Les regrouper dans un petit `js/devoir/devoirUi.js`.
- Entre le navigateur et le serveur, il n'y a pas de double : `devoirEngine.js`, `devoirTd.js` et `devoirAntitriche.js` sont copiés tels quels dans `functions/vendor/`. C'est le bon choix, à garder.
- Code mort :
  - `functions/lib/autoeval.js` est un reste de compilation sans source (12 fichiers dans `lib/`, 11 dans `src/`), envoyé à chaque déploiement ;
  - 2 règles CSS ne servent plus : `.de-eq-texte--suite` et `.de-eq-ligne--fixe` (`styles.css:5286-5290`).
  
  Les 350 autres classes du module sont utilisées, souvent construites dans le code (`'dv-etat--' + …`).
- Le CSS du devoir occupe ≈ 54 Ko (non compressé) à la fin de `styles.css` (lignes 4830 à 5363), que chargent tous les visiteurs du site. Le sortir dans `css/devoir.css`, chargé par `devoir.html` et par le panneau à la demande, allégerait les deux côtés : environ −8 Ko compressés pour le public, et pour `/devoirs`, ne plus télécharger les ≈ 120 Ko de styles du reste du site.
- Tests : les 11 suites autonomes tournent en 7 s et passent. La fragilité visible vient des reconstructions d'écran en direct (`cliquerEnDirect`). M2 la supprime à la source.

### Comportements à conserver : contrôle par proposition

| Proposition | Copie jamais perdue | Anti-triche | Pas de « IA » à l'écran | Anciennes copies lisibles |
|---|---|---|---|---|
| P1 à P8 | inchangé | inchangé | P8 retire une mention | inchangé |
| M1 | inchangé, sauf panne de poste suivie d'une reprise ailleurs (perte maximale 30 s au lieu de 10 s) | inchangé | — | inchangé |
| M2, M3, M5, M6 | inchangé (M6 : écriture forcée en quittant la page) | inchangé (M5 ne touche pas les règles) | — | inchangé |
| M4, L1 | inchangé | inchangé | — | **lecture des deux formats obligatoire** |

---

## 6. Ce que je n'ai pas pu mesurer

- **Lectures et écritures réelles par geste, durée des fonctions, suites `regles`, `fonctions` et `e2e`** : les émulateurs Firebase demandent Java, absent de ce poste. Les chiffres du §2.3 viennent de la lecture du code. Pour les vérifier : installer un JDK, puis `node scripts/devoir-emulateurs.js` et le compteur de l'interface des émulateurs.
- **Démarrage à froid et durée réelle des fonctions en production** : il faudrait les journaux Cloud de production, et provoquer des démarrages aurait été une action en production. Le chiffre de ≈ 7 s vient du code (`devoirFirebase.js:94`).
- **Panneau enseignant en profil lent** : il faut être connecté avec le compte enseignant, ce que je n'ai pas fait. Le gain de P3 est mesuré sur mathjs seul (1,8 s).
- **Durée et coût réels de la pré-correction** : aucune trace de consommation n'est enregistrée (P6). Appeler le modèle aurait coûté de l'argent et envoyé des copies à un service extérieur. Les chiffres du §2.4 sont des estimations (jetons ≈ caractères / 3,5 ; 2 000 jetons de sortie par exercice, réflexion comprise).
- **Volume réel des données en production** : nombre de séances, de copies, d'exercices en banque. Les estimations de fin d'année reposent sur 60 séances, 1 500 copies et 200 exercices. Aujourd'hui, en décembre, le coût de P1 et du Suivi est plus faible, mais il grandit chaque semaine.
- **Surligneur sur un long énoncé de TD**, et rendu KaTeX de toute la page enseignant à chaque mise à jour : non chronométrés.
- **Score Lighthouse** : non installé. Il est remplacé par la méthode B (Puppeteer et protocole Chrome, même profil réseau et processeur), qui donne le premier affichage et le moment où la page est prête, mais pas de score global.
- **Réseau réel du lycée** : le profil lent est une approximation. Une mesure en salle (onglet Réseau du navigateur, pendant une épreuve test) validerait les chiffres de données échangées.

---

## Annexe : scripts de mesure

À poser dans un dossier temporaire. Puppeteer vient de `Spark_learning/node_modules`. Aucun de ces scripts n'écrit en production.

<details><summary><code>mesure.sh</code> — poids des fichiers d'une page (méthode A)</summary>

```bash
#!/bin/bash
# usage : ./mesure.sh /devoirs   → poids transféré, temps, poids décompressé, fichier
page=$1
html=$(curl -s --compressed "https://sparklearning.fr$page")
echo "$html" | grep -o -E '(src|href)="[^"]+\.(js|css)[^"]*"' | sed -E 's/^(src|href)="//; s/"$//' | while read r; do
  case "$r" in http*) url="$r";; /*) url="https://sparklearning.fr$r";; *) url="https://sparklearning.fr/$r";; esac
  out=$(curl -s -o /dev/null -H "Accept-Encoding: br, gzip" -w "%{size_download} %{time_total}" "$url")
  raw=$(curl -s --compressed "$url" | wc -c)
  echo "$out $raw $r"
done
```
</details>

<details><summary><code>charge.js</code> — chargement en profil lent (méthode B)</summary>

```js
// usage : node charge.js <url> [--sans-devoir] [--bloquer=regex] [n]
const puppeteer = require('C:/Users/Dylan/Desktop/Creation_site/Spark_learning/node_modules/puppeteer');
const url = process.argv[2];
const sansDevoir = process.argv.includes('--sans-devoir');
const n = parseInt(process.argv.find((a) => /^\d+$/.test(a)) || '3', 10);
const EXTRA = (process.argv.find((a) => a.startsWith('--bloquer=')) || '').slice(10);
const BLOQUE = /identitytoolkit|securetoken|cloudfunctions\.net|firestore\.googleapis|google-analytics|googletagmanager|clarity\.ms/;
(async () => {
  const navigateur = await puppeteer.launch({ headless: 'new' });
  const res = [];
  for (let i = 0; i < n; i++) {
    const ctx = await navigateur.createBrowserContext();
    const page = await ctx.newPage();
    const cdp = await page.createCDPSession();
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    let octets = 0, requetes = 0;
    cdp.on('Network.loadingFinished', (e) => { octets += e.encodedDataLength; requetes++; });
    await page.setRequestInterception(true);
    page.on('request', (r) => {
      const u = r.url();
      if (BLOQUE.test(u) || (EXTRA && new RegExp(EXTRA).test(u)) || (sansDevoir && /\/js\/devoir\//.test(u))) return r.abort();
      r.continue();
    });
    await page.goto(url, { waitUntil: 'load', timeout: 180000 });
    await new Promise((r) => setTimeout(r, 1500));
    const p = await page.evaluate(() => {
      const o = {};
      performance.getEntriesByType('paint').forEach((e) => { o[e.name] = Math.round(e.startTime); });
      const nav = performance.getEntriesByType('navigation')[0];
      o.dcl = Math.round(nav.domContentLoadedEventEnd); o.load = Math.round(nav.loadEventEnd);
      return o;
    });
    res.push({ fcp: p['first-contentful-paint'], dcl: p.dcl, load: p.load, ko: Math.round(octets / 1024), requetes });
    await ctx.close();
  }
  await navigateur.close();
  const med = (k) => res.map((r) => r[k]).sort((a, b) => a - b)[Math.floor(res.length / 2)];
  console.log('MEDIANE', url, Object.keys(res[0]).map((k) => k + '=' + med(k)).join(' '));
})();
```
</details>

<details><summary><code>lib.js</code>, <code>ecran.js</code>, <code>frappe.js</code> — méthodes C, D, E</summary>

- **lib.js** : page vide, même profil réseau et processeur que B. Injecte `<script src=…>` et mesure le temps jusqu'à `onload`, pour mathjs 15.3.0, MathLive 0.111.4, KaTeX 0.16.47 et Firestore compat 10.12.2. Médiane de 3 passages.
- **ecran.js** : fenêtre de 1366×768. Ouvre `https://sparklearning.fr/devoirs` en bloquant `identitytoolkit|securetoken|cloudfunctions|firestore.googleapis`. Appelle ensuite `DevoirEleve._surCopie({...})` avec une copie fictive (statut `en_cours`, 3 exercices au bloc `reponse` unique, `fin` = maintenant + 40 min) et relève `getBoundingClientRect()` de `.de-entete`, `#de-consigne`, `#de-regles`, `.de-onglets`, `.de-enonce-texte`, `.de-reponse` et du cadre.
- **frappe.js** : charge MathLive sur une page du site (pour avoir l'origine du stockage local), processeur ÷4. Crée N `<math-field>` (N = 1, 5, 15, 30) contenant une formule de déperdition, puis répète 40 fois : `getValue('latex-without-placeholders')` sur chaque champ, et `localStorage.setItem` d'un objet de brouillons d'environ 18 Ko. Rapporte la médiane et le 90e centile.
</details>
