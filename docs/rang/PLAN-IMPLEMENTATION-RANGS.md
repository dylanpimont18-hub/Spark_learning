# Rangs de l'entraînement — plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal :** livrer avant janvier le système de rangs **complet** de l'entraînement : le cœur (phase 1 du CdC), les phases 2 et 3, les tests et le déploiement. Tout doit être en ligne mais **éteint**, et s'allumer en janvier en un clic, classe par classe.

**Architecture :**
- Un moteur pur `js/devoir/devoirRang.js` (sans DOM, copié dans `functions/vendor/`) recalcule tout l'état d'un étudiant à partir de ses événements : une ligne par copie d'entraînement notée.
- `functions/src/rang.ts` écrit les événements quand une note est posée, rejoue l'étudiant et expose les fonctions appelables.
- Le front ajoute un widget étudiant (`devoirEleveRang.js`) et un onglet enseignant « Rangs » (`devoirRangAdmin.js`).
- Un **interrupteur par classe**, `devoir_config/rangs`, est tenu par le serveur seul. Classe éteinte : aucune donnée de rang écrite, rien d'affiché côté étudiant.

**Tech Stack :**
- Vanilla JS sans bundler (global `var X` + `module.exports`).
- Cloud Functions v2 en TypeScript (codebase `devoir`, `europe-west1`).
- Firestore, accès serveur seul : `firestore.rules` **inchangé**.
- Tests Node purs, Firebase Emulator Suite (Java) et e2e Puppeteer (`scripts/test-devoir-e2e.js`).

**Spec :** `docs/rang/CAHIER-DES-CHARGES-RANGS.md`. Elle est complétée par les **décisions du 2026-12-15** (§0 ci-dessous), qui priment sur la spec en cas d'écart.

---

## 0. Décisions qui complètent la spec

| # | Décision |
|---|---|
| D1 | **Interrupteur par classe.** Document `devoir_config/rangs` = `{ classes: { [classeId]: { actif: bool, maj_a } }, pauses: { [classeId]: [{ debut, fin }] } }`. Seul `rankAdmin` (action `interrupteur`) l'écrit. Classe éteinte : `majRangCopie` ne fait rien ; `joinTdSpace` renvoie `rang: null` ; `getMyRank`, `setRankGoal` et `startPromotion` lèvent `failed-precondition` (« Les rangs ne sont pas encore ouverts pour ta classe. ») ; `nextTrainingExercise` garde son tirage actuel. |
| D2 | **Fenêtres de saison.** Une saison a `periodes: [{ debut, fin|null }]`. La réouverture ajoute une période. Un événement rapporte des PS seulement si son chapitre est celui de la saison **et** si `rendue_a` tombe dans une période. Sinon, il met à jour θ seulement. Cela couvre l'historique importé et les exercices rendus pendant une fermeture. |
| D3 | **Import de l'historique** (`rankAdmin` action `importer`) : il crée les événements des copies d'entraînement déjà notées de la classe. Effet : θ et b, jamais de PS (D2). À faire une fois, à l'allumage, pour démarrer avec des scores cachés calibrés. |
| D4 | **Toutes les phases sont livrées.** Phase 2 : séries de semaines actives avec pause « vacances » posée par l'enseignant, quêtes de la semaine, raid de classe, choix adaptatif de l'exercice suivant, indicateurs du §10. Phase 3 : badges ; BTS2 = allumer la classe. La **recalibration sur données réelles** ne peut pas se faire avant janvier. On livre l'outil : réglage `coef_gain` par saison, plus la projection « PS moyen par exercice → rang de fin de saison » dans l'onglet. |
| D5 | **Séries** (semaine ISO, heure de Paris) : une semaine est **active** si l'étudiant y rend au moins 3 exercices comptés, tous chapitres confondus. Une semaine qui intersecte une pause de la classe est **neutre** : elle ne compte pas et ne casse pas la série. Bonus : gains ×1,1 pendant une semaine dont les 3 dernières semaines non neutres étaient toutes actives. |
| D6 | **Quêtes de la semaine** (calculées, rien à saisir). Chacune rapporte `0,5 × base` PS une fois, crédités sur la saison ouverte au moment où la quête s'achève, et jamais au-delà de 100 PS avant une porte :<br>• **Commune** : « Rends 3 exercices cette semaine » ;<br>• **Personnelle** : « Rends 2 exercices du chapitre <X> », où X est le chapitre déjà travaillé (n ≥ 1) au θ le plus bas, hors chapitre de la saison ; sans tel chapitre, « Rends 2 exercices de niveau 3 ». |
| D7 | **Raid de classe** : objectif hebdomadaire de la classe = `raid_par_etudiant` (défaut 3) × nombre d'étudiants actifs. Le compteur est commun, **jamais de noms**. Raid réussi → badge « Raid » pour chaque étudiant qui a rendu au moins 1 exercice compté dans la semaine. Le raid ne donne **pas** de PS : le rang d'un étudiant ne dépend jamais des autres. |
| D8 | **Badges** (collection, sans PS) :<br>• « Maîtrise · Ch NN » : θ du chapitre ≥ 1150 avec au moins 8 exercices comptés dans ce chapitre ;<br>• « Résilience » : promotion gagnée après une promotion manquée dans la même saison ;<br>• « Régulier » : série de 4 semaines actives ;<br>• « Raid » (D7).<br>Chaque badge s'obtient une fois (une fois par chapitre pour la Maîtrise). |
| D9 | **Choix adaptatif** (classe allumée seulement). Dans `nextTrainingExercise`, parmi les exercices encore libres de la liste, on choisit celui dont la réussite attendue E (θ du chapitre, b de sa case) est la plus proche de 0,7. Les exercices dont E ∈ [0,6 ; 0,8] sont pris au hasard entre eux. Pas de θ connu : tirage actuel. |

## Global Constraints

- Aucun `import`/`export` ES dans `js/devoir/*.js` : global `var DevoirRang = (function () { … })();` + `if (typeof module !== 'undefined' && module.exports) module.exports = DevoirRang;`.
- Aucune nouvelle dépendance npm, ni à la racine ni dans `functions/`.
- **`firestore.rules` ne doit pas être modifié** : le hook post-commit le déploierait en production.
- Couleurs : uniquement des variables CSS de `css/styles.css`. Aucune couleur en dur dans le JS ni dans les règles hors `:root` et `[data-theme="dark"]`.
- Ton jamais punitif : pas de « Faux », « Erreur », « Échec » dans les textes étudiants. Messages exacts du CdC §3.3 et §3.4.
- Libellés d'emblèmes : `Fer IV` … `Diamant I`, `Maître`. Fichiers : `images/devoir/emblemes/<palier>-<div>.webp`, `maitre.webp`.
- Toute suppression **définitive** côté enseignant demande de taper « supprimer [nom] » (`_confirmerSuppression`). « Retirer du jeu », « Fermer la saison » et « Recalculer » ne sont pas définitifs : confirmation simple.
- Cache : à la fin, incrémenter `?v=N` sur **toutes** les balises locales de `index.html` **et** `devoir.html`.
- Chaque appel de rang dans une fonction de correction ou de suppression passe par `try/catch` + `console.warn` : le jeu ne casse jamais une note.
- θ et `b` ne sortent jamais vers un étudiant : seul `rankAdmin` (enseignant) les renvoie.

## Review Focus

1. **Une même copie notée plusieurs fois** (estimée → re-sauvée → validée → dévalidée) doit donner un seul événement et un seul gain, recalculé sur la dernière note. Le `b` de la case n'est mis à jour qu'à la création de l'événement. → Task 4, test « note re-sauvée et validée : un seul événement, b de la case mis à jour une seule fois ».
2. **Une panne du rang** (exception dans `majRangCopie`) ne doit faire échouer ni `saveCorrection`, ni `validateCorrection`, ni la pré-correction, ni `deleteGrade`. → Task 4, test avec `devoir_config/rangs` corrompu (`classes: 'x'`) : la validation réussit.
3. **Une classe éteinte ne laisse aucune trace** : aucun document `devoir_rang*` créé, `joinTdSpace.rang === null`, `getMyRank` refusé. → Task 5, test « classe éteinte : rien d'écrit, rien d'exposé ».
4. **Double clic ou deux onglets sur « Lancer ma promo »** : une seule copie de promotion. Pendant la promotion, `nextTrainingExercise` renvoie la copie de promotion, jamais un exercice normal. → Task 6, test « deux startPromotion simultanés : une seule copie ».
5. **Exercices rendus hors période de saison** (historique importé, saison fermée puis rouverte) : aucun PS, θ mis à jour. → Task 2, test moteur « événement hors période : θ seul ».

---

## Fichiers

**Nouveaux**

| Fichier | Rôle |
|---|---|
| `js/devoir/devoirRang.js` | Moteur pur : règles, rejeu, séries, quêtes, badges, choix adaptatif, vue publique, indicateurs, HTML pur des emblèmes |
| `functions/src/rang.ts` | Interrupteur, événements, rejeu, cases, import, fonctions appelables `getMyRank`, `setRankGoal`, `startPromotion`, `manageRankSeason`, `rankAdmin` |
| `js/devoir/devoirEleveRang.js` | Widget de rang, bandeau de gain, écran de promotion, objectif, couleur du palier visé |
| `js/devoir/devoirRangAdmin.js` | Onglet « Rangs » du suivi d'un entraînement |
| `scripts/test-devoir-rang.js` | Tests Node du moteur et des fonctions HTML pures |
| `docs/rang/MISE-EN-ROUTE.md` | Procédure d'allumage de janvier (une page) |

**Modifiés**

| Fichier | Changement |
|---|---|
| `functions/copier-moteur.js` | Ajouter `'devoirRang.js'` à la liste |
| `functions/src/commun.ts` | Collections `rang`, `rangEvenements`, `rangSaisons`, `rangCases` dans `COL` |
| `functions/src/index.ts` | Exporter les 5 fonctions appelables |
| `functions/src/correction.ts` | Appels `majRangCopie` |
| `functions/src/notes.ts` | Nettoyage des données de rang |
| `functions/src/entrainement.ts` | Extraction de `creerCopieExercice`, promotion, choix adaptatif |
| `functions/src/td.ts` | `joinTdSpace` renvoie `rang` |
| Front (`js/devoir/`) | `devoirFirebase.js`, `devoirEleve.js`, `devoirEleveTd.js`, `devoirEleveEntrainement.js`, `devoirEntrainement.js`, `devoirEntrainementAdmin.js`, `devoirCorrection.js`, `devoirSuivi.js` |
| `css/styles.css` | Variables `--palier-*`, styles `.dv-rang-*` (étudiant) et `.dv-rang-adm-*` (enseignant) |
| `devoir.html`, `index.html` | Balises des nouveaux scripts, `?v` incrémenté |
| Tests | `scripts/test-devoir-fonctions.js` (`suiteRang`), `scripts/test-devoir-e2e.js` (rubrique `rang`) |
| Documentation | `CODEBASE_MAP.md`, `contenu.md`, `CLAUDE.md`, `docs/rang/CAHIER-DES-CHARGES-RANGS.md` (statut) |

---

### Task 0 : préparer l'atelier

Le dépôt principal est en cours de nettoyage par une autre session (63 fichiers non commités le 2026-12-15 à 23 h 50, dont `entrainement.ts`, `correction.ts`, `notes.ts`). **Ne rien coder dans le répertoire principal.**

- [ ] **Step 1 : attendre que l'autre session ait commité.** Le critère est `git status --short` sans `M` dans `functions/src/` ni dans `js/devoir/`. Sinon, demander à Dylan.
- [ ] **Step 2 : commiter le CdC, les emblèmes et ce plan sur `main`.** Fichiers : `docs/rang/`, `images/devoir/emblemes/`. Message : `docs(rang): cahier des charges, plan et 25 emblèmes des rangs de l'entraînement`. Ces fichiers ne changent rien au site : les images ne sont référencées nulle part.
- [ ] **Step 3 : créer le worktree.** `git worktree add .claude/worktrees/rangs -b feat/rangs main`, puis travailler dans ce dossier. Pour `node_modules`, créer une jonction vers celui du dépôt principal, comme les autres worktrees. **Ne jamais faire `git worktree remove --force`** sur ce worktree.
- [ ] **Step 4 : installer Java.** Installer le JDK portable Eclipse Temurin 21 (archive .zip pour Windows x64) dans `%USERPROFILE%\tools\jdk\<dossier>` : `scripts/devoir-emulateurs.js` (`preparerJava`) le trouve seul. Vérifier avec `node scripts/devoir-emulateurs.js test`, qui doit passer au vert sur le code existant **avant** toute modification.
- [ ] **Step 5 : port de l'émulateur.** Si Revit tourne (port 8080), passer temporairement le port Firestore à 8085 dans `scripts/lib/devoir-emulateur.js` et `firebase.json`, **sans jamais commiter** ce changement (mémoire « Revit port 8080 »).

---

### Task 1 : moteur — règles de base

**Files :**
- Create : `js/devoir/devoirRang.js`
- Create : `scripts/test-devoir-rang.js`, sur le modèle de `scripts/test-devoir-entrainement.js` (fonction `test`, `eq`, `process.exitCode`)

**Interfaces :**
- Produces : constantes et fonctions ci-dessous, toutes sur l'objet `DevoirRang`.

**Constantes**

```
PALIERS = ['fer','bronze','argent','or','platine','diamant']
LIBELLES = { fer:'Fer', bronze:'Bronze', argent:'Argent', or:'Or', platine:'Platine', diamant:'Diamant', maitre:'Maître' }
PORTES = { or: 2, platine: 3, diamant: 4, maitre: 5 }          // palier visé → niveau des exercices de promo
INDEX_MAITRE = 24
REGLAGES_DEFAUT = { exercices_attendus: 12, plafond_jour: 4, attente_apres_promo: 2, seuil_promo: 0.6, seuil_repli: 0.75, coef_gain: 1, raid_par_etudiant: 3 }
THETA_DEPART = 1000
```

**Fonctions**

| Fonction | Retour |
|---|---|
| `bInitial(niveau)` | `1000 + 100*(niveau-2)` |
| `attendu(theta, b)` | `1/(1+10^((b-theta)/400))` |
| `kTheta(n)` | `max(16, 64/(1+0.1n))` |
| `kCase(n)` | `max(8, 32/(1+0.05n))` |
| `estVide(s, longueurReponse)` | `s < 0.05 && longueurReponse < 20` |
| `emblemeDe(index)` | `{ index, palier, division, fichier, libelle }`. Index 24 → `{ palier: 'maitre', division: null, fichier: 'maitre', libelle: 'Maître' }`. Index 13 → `{ palier: 'or', division: 3, fichier: 'or-3', libelle: 'Or III' }` |
| `refPalier(index)` | Difficulté de référence : 900 pour les index 0–11, 1000 pour 12–15, 1100 pour 16–19, 1200 pour 20–23, 1300 pour 24 |
| `porteAvant(index)` | Palier à porte qu'on franchit en sortant de cet index (`'or'` pour 11, `'platine'` pour 15, `'diamant'` pour 19, `'maitre'` pour 23), sinon `null` |
| `messageDe(s)` | Messages exacts du CdC §3.3 : ≥0,8 « Excellente copie » ; ≥0,6 « Belle copie » ; ≥0,35 « Bon effort, le corrigé va t'aider » ; sinon « Chaque essai compte : relis bien le corrigé » |
| `arrondi5(x)` | `max(5, round(x/5)*5)` |
| `base(reglages)` | `round(1455 / exercices_attendus) * coef_gain` |
| `facteurs(thetaCh, b, index)` | `{ fDiff, fEcart }` (CdC §3.3) |
| `jourParis(ms)` | `'AAAA-MM-JJ'`, via `Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Paris' })` |
| `semaineParis(ms)` | Semaine ISO `'AAAA-Www'` de la date de Paris |

- [ ] **Step 1 : écrire les tests qui échouent.**

```js
test('bInitial', () => { eq([1,2,3,4,5].map(M.bInitial), [900,1000,1100,1200,1300]); });
test('attendu à égalité = 0,5 ; +400 = 1/11', () => { eq(M.attendu(1000,1000), 0.5); eq(Math.round(M.attendu(1000,1400)*1e4)/1e4, 0.0909); });
test('kTheta et kCase bornés', () => { eq(M.kTheta(0), 64); eq(M.kTheta(1000), 16); eq(M.kCase(0), 32); eq(M.kCase(1e4), 8); });
test('emblemeDe : 0, 13, 23, 24', () => {
  eq(M.emblemeDe(0).fichier, 'fer-4'); eq(M.emblemeDe(13).libelle, 'Or III');
  eq(M.emblemeDe(23).libelle, 'Diamant I'); eq(M.emblemeDe(24).fichier, 'maitre');
});
test('refPalier', () => { eq([0,11,12,16,20,24].map(M.refPalier), [900,900,1000,1100,1200,1300]); });
test('porteAvant', () => { eq([10,11,15,19,23,3].map(M.porteAvant), [null,'or','platine','diamant','maitre',null]); });
test('messageDe aux bornes', () => { eq([0.8,0.6,0.35,0.34].map(M.messageDe), ['Excellente copie','Belle copie','Bon effort, le corrigé va t\'aider','Chaque essai compte : relis bien le corrigé']); });
test('arrondi5 : minimum 5', () => { eq([0,2,7.4,7.6,121].map(M.arrondi5), [5,5,5,10,120]); });
test('base : E = 12 → 121', () => { eq(M.base(M.REGLAGES_DEFAUT), 121); });
test('facteurs : fDiff 0,8 / 1 / 1,3 et fÉcart borné', () => {
  eq(M.facteurs(1000, 849, 0).fDiff, 0.8); eq(M.facteurs(1000, 1100, 0).fDiff, 1); eq(M.facteurs(1000, 1101, 0).fDiff, 1.3);
  eq(M.facteurs(2000, 1000, 0).fEcart, 1.2); eq(M.facteurs(0, 1000, 0).fEcart, 0.85);
});
test('jourParis : 23 h 30 UTC le 31/12 = 1er janvier à Paris', () => { eq(M.jourParis(Date.UTC(2026,11,31,23,30)), '2027-01-01'); });
test('semaineParis : ISO', () => { eq(M.semaineParis(Date.UTC(2027,0,1,12)), '2026-W53'); eq(M.semaineParis(Date.UTC(2027,0,4,12)), '2027-W01'); });
```

- [ ] **Step 2 : vérifier l'échec.** `node scripts/test-devoir-rang.js` doit échouer (module introuvable).
- [ ] **Step 3 : implémenter** les constantes et les fonctions ci-dessus dans `js/devoir/devoirRang.js`. En-tête de commentaire : rôle du fichier, renvoi au CdC, règle « tout se recalcule depuis les événements ».
- [ ] **Step 4 : vérifier.** `node scripts/test-devoir-rang.js` : tout passe.
- [ ] **Step 5 : commiter.** `feat(rang): moteur pur — règles de base (Elo, emblèmes, gain, dates de Paris)`

---

### Task 2 : moteur — rejeu d'une saison et des promotions

**Files :** modifier `js/devoir/devoirRang.js` et `scripts/test-devoir-rang.js`.

**Interfaces**

- Consumes : Task 1.
- **Événement** (entrée) : `{ id, chapitre, difficulte, case_id, b_au_moment, s, vide, annule, promo: null|{ saison_id, palier_vise, essai }, rendue_a /*ms*/ }`.
- **Saison** (entrée) : `{ id, chapitre, etat, periodes: [{ debut, fin|null }], reglages, ouverte_a }`. Les temps sont des ms.
- Produces :

`rejouer(evenements, saisons, options)`

- `options = { objectif: index|null, pauses: [{debut,fin}], vus: { [copieId]: true }, classe: { taille, comptes_semaine: { 'AAAA-Www': n } } }`. `pauses` et `classe` servent à la Task 3 : ici, `[]` et `null` suffisent.
- Renvoie l'état complet, au format de `devoir_rang` du CdC §4.2, **sans** `classe_id`, `etudiant_id` ni `maj_a` :
  - `saison` : saison ouverte, sinon `null` ;
  - `emblemes` : saisons fermées avec au moins 1 exercice compté, `{ saison_id, chapitre, index, fermee_a }` ;
  - `theta`, `derniers_gains` (10 au plus, du plus récent au plus ancien), `objectif`, `effets_par_copie` ;
  - `promo_en_cours` : `{ saison_id, palier_vise, niveau, seuil, resultats, essais_ouverts }` ou `null`.
- `effets_par_copie = { [copieId]: [ { type, … } ] }`. Types : `gain`, `division`, `palier`, `promo_gagnee`, `promo_manquee`, `objectif_atteint`. Le bandeau de gain les montre.
- `peutLancerPromo(etatSaison)` → `{ ok, raison, palier_vise }`. Raisons : `'pas_de_saison'`, `'pas_a_la_porte'`, `'attente'` (avec `restant`), `'promo_en_cours'`, `'maitre'`.
- `niveauPromo(palierVise, dispo)`, où `dispo = { 2: n, 3: n, 4: n, 5: n }` → `{ niveau, seuil }`. Le niveau exigé si `dispo[niveau] ≥ 3`, sinon le plus haut niveau ≥ 2 disponible avec au moins 1 exercice, seuil `0.75`. Rien de disponible : `null`.

**Algorithme de `rejouer`** (fixé ici, car la signature ne le détermine pas)

1. **Tri.** Trier les événements non annulés par `(rendue_a, id)`. Ignorer les `vide` : ni θ, ni b, ni PS.
2. **Mise à jour de θ.** Pour chaque événement : `tCh = theta.chapitres[ch] || { t: theta.global, n: 0 }` ; `E = attendu(tCh.t, b_au_moment)` ; `tCh.t += kTheta(tCh.n)*(s-E)` ; `tCh.n++` ; `theta.global += kTheta(theta.n)/2*(s-E)` ; `theta.n++`.
3. **Saison concernée.** Événement de promotion : celle de `evt.promo.saison_id`. Sinon : la saison dont le chapitre est celui de l'événement **et** dont une période contient `rendue_a`. Sans saison : θ seul (D2).
4. **Exercice de promotion.** Résultat = `s ≥ seuil` de la promo en cours de cette saison. Deux réussites : index + 1 (IV du nouveau palier), PS 0, effet `promo_gagnee`. Deux échecs : PS 75, `attente = attente_apres_promo`, effet `promo_manquee`. Pas de PS.
   - La promo s'ouvre au **premier événement de promotion** de la saison (l'état « lancée sans copie notée » vient du serveur, Task 6). Son seuil et son niveau sont ceux que porte l'événement (`evt.promo.seuil`, `evt.promo.niveau`), avec le seuil par défaut 0,6 s'ils manquent.
5. **Exercice normal en saison.**
   - Si `attente > 0`, la décrémenter.
   - `gain = base × (0,5+s) × fDiff × fÉcart × fPlafond × fSerie`, avec :
     - `fPlafond` = 1 si `comptes_du_jour.n < plafond_jour`, sinon 0,25 ;
     - le jour de `comptes_du_jour` = `jourParis(rendue_a)`, remis à 0 quand le jour change ;
     - `fSerie` = 1 ici (Task 3).
   - Ajouter le gain aux PS. Tant que `ps ≥ 100` et que l'index < 24 :
     - si `porteAvant(index)`, plafonner à 100 et s'arrêter (« promo t'attend ») ;
     - sinon index + 1, ps − 100, effet `division` (ou `palier` si le palier change).
   - En Maître : accumuler sans plafond.
   - Effet `gain` : `{ brut, affiche: arrondi5(brut), message: messageDe(s) }`. Si la saison est fermée et que `rendue_a` est hors période, il n'y a pas de gain (déjà couvert par l'étape 3).
6. **Objectif.** Si l'objectif est défini et que l'index atteint ou dépasse l'objectif pour la première fois : effet `objectif_atteint`.
7. **Fermeture.** Pour une saison fermée, l'emblème = index final, en tenant compte des événements de promotion postérieurs à la fermeture (CdC §3.4, dernier point).

- [ ] **Step 1 : écrire les tests qui échouent.** Fabriquer les événements avec une aide `evt(id, {s, chapitre:'05', difficulte:2, minute})`, où `rendue_a = T0 + minute*60e3` et `T0 = Date.UTC(2027,0,11,8)`. La saison est `{ id:'s1', chapitre:'05', etat:'ouverte', periodes:[{debut:T0-1, fin:null}], reglages: REGLAGES_DEFAUT }`.

```js
test('rejeu déterministe : même entrée, même état ; ordre par rendue_a', ...)        // mélanger le tableau d'entrée : eq des deux états
test('copie vide : rien ne bouge', ...)                                               // theta.n === 0, saison.ps === 0
test('S = 0 rapporte quand même 0,5 × base (θ = b)', ...)                              // gain.brut === 60.5 * fEcart
test('passage de division avec report du surplus', ...)
test('plafond du jour : 5e exercice du jour × 0,25 ; le lendemain plein tarif', ...)
test('porte de l\'Or : bloqué à 100 PS en Argent I, effet sans division', ...)
test('promo gagnée en 2 (S 0,7 ; 0,8) → Or IV à 0 PS, effet promo_gagnee', ...)
test('promo gagnée en 3 (0,7 ; 0,3 ; 0,9)', ...)
test('promo manquée (0,3 ; 0,5) → 75 PS, attente 2, peutLancerPromo raison attente puis ok', ...)
test('seuil de repli 0,75 porté par l\'événement', ...)
test('événement hors période : θ seul (historique, saison fermée)', ...)            // Review Focus 5
test('autre chapitre pendant la saison : θ seul', ...)
test('Maître : PS cumulés au-delà de 100, pas de division', ...)
test('événement annulé : ignoré', ...)
test('objectif atteint : effet une seule fois', ...)
test('promo commencée puis saison fermée : la promo finit et fixe l\'emblème', ...)
test('niveauPromo : exigé, repli 0,75, null', () => {
  eq(M.niveauPromo('platine', {2:9,3:4,4:0,5:0}), { niveau: 3, seuil: 0.6 });
  eq(M.niveauPromo('diamant', {2:9,3:4,4:1,5:0}), { niveau: 4, seuil: 0.75 });
  eq(M.niveauPromo('maitre', {2:9,3:4,4:0,5:0}), { niveau: 3, seuil: 0.75 });
  eq(M.niveauPromo('or', {2:0,3:0,4:0,5:0}), null);
});
```

  Chaque `...` contient les assertions sur `saison.index`, `saison.ps`, `effets_par_copie[id]` et `theta`, avec les valeurs calculées à la main dans le commentaire du test.

- [ ] **Step 2 : vérifier l'échec.**
- [ ] **Step 3 : implémenter** `rejouer`, `peutLancerPromo` et `niveauPromo`. Arrondir l'état écrit : PS en entiers, θ et b à 0,1 près.
- [ ] **Step 4 : vérifier.** `node scripts/test-devoir-rang.js` : tout passe.
- [ ] **Step 5 : commiter.** `feat(rang): moteur — rejeu des saisons, divisions, portes et promotions`

---

### Task 3 : moteur — rang de l'année, séries, quêtes, raid, badges, choix adaptatif, vues

**Files :** modifier `js/devoir/devoirRang.js` et `scripts/test-devoir-rang.js`.

**Interfaces :** Consumes : Task 2. Produces :

| Fonction | Rôle |
|---|---|
| `rangAnnee(emblemes)` | `{ index, chapitres_comptes }` ou `null` (CdC §3.6) |
| `serie(semainesActives, semainesNeutres, semaineCourante)` | `{ longueur, bonus }`, avec `bonus = 1.1` ou `1` (D5) |
| `quetes(etatRejeu, semaine)` | `[{ id: 'commune'\|'perso', libelle, cible, fait, achevee, chapitre? }]` (D6) |
| `raid(compteClasse, tailleClasse, reglages)` | `{ objectif, fait, reussi }` (D7) |
| `badges(etatRejeu, raidsReussis)` | `[{ id, libelle, chapitre? , obtenu_a }]` (D8) |
| `choisirAdaptatif(candidats, theta, cases, rng)` | `id` ou `null`. `candidats = [{ id, chapitre, difficulte }]`, `cases = { 'ch05_3': { b } }` (D9) |
| `vuePublique(etat, maintenant)` | Ce que l'étudiant reçoit : **aucun θ, aucun b**. `{ saison: { chapitre, embleme, ps, progression, promo, peut_promo, comptes_du_jour, exercices_comptes } \| null, annee: { embleme } \| null, objectif: { embleme } \| null, palier_vise, collection: [...emblemes avec emblemeDe], badges, quetes, serie, raid, gains_non_vus, en_attente, effets_par_copie /* 10 dernières copies */ }` |
| `indicateurs(evenementsClasse, copiesClasse, lancement)` | §10 du CdC : médiane hebdomadaire, part d'actifs, activité par tiers de θ, part « veille de DS » (impossible sans dates de DS : `null`), part de copies vides, courbe hebdomadaire |
| `htmlEmbleme(index, taille, esc)` | `<img class="dv-rang-embleme" src="images/devoir/emblemes/<fichier>.webp" width=… height=… alt="<libellé>">`. Fonction pure, partagée par le widget étudiant et l'onglet enseignant |

**`rejouer` étendu**

- `fSerie` = bonus de la semaine de l'événement.
- Les quêtes achevées ajoutent leur bonus (D6) au moment de l'événement qui les achève : effet `quete`, `{ id, gain_affiche }`.
- L'état reçoit `series`, `quetes_semaine` et `badges`.
- La saison reçoit `palier_vise` : le palier de l'objectif s'il existe, sinon celui de l'index + 1, ou `'maitre'`.

- [ ] **Step 1 : écrire les tests qui échouent.**

```js
test('rangAnnee : 2/3 meilleurs, arrondi ; 0 chapitre → null', () => {
  eq(M.rangAnnee([]), null);
  eq(M.rangAnnee([{index:12},{index:4},{index:9}]).index, 11);   // N = 2 → (12+9)/2 = 10,5 → 11
  eq(M.rangAnnee([{index:7}]).index, 7);
});
test('série : 3 semaines actives → bonus 1,1 ; une semaine neutre ne casse pas', ...)
test('série : une semaine inactive casse la série', ...)
test('quête commune achevée au 3e exercice de la semaine : +0,5 × base, une fois', ...)
test('quête perso : chapitre au θ le plus bas, hors saison ; repli niveau 3', ...)
test('quête bloquée par une porte : PS plafonnés à 100', ...)
test('raid : objectif = 3 × taille ; réussi à 60 sur 20', () => { eq(M.raid(60, 20, M.REGLAGES_DEFAUT), { objectif: 60, fait: 60, reussi: true }); });
test('badges : maîtrise (θ ≥ 1150, n ≥ 8), résilience, régulier, raid', ...)
test('choisirAdaptatif : E le plus proche de 0,7 ; tirage entre ceux de [0,6 ; 0,8] ; sans θ → null', ...)
test('vuePublique : aucun θ ni b nulle part (JSON.stringify ne contient ni "theta" ni "b_au_moment")', ...)  // Review Focus (θ caché)
test('indicateurs : médiane, part d\'actifs, tiers', ...)
test('htmlEmbleme : chemin, alt échappé, taille', () => {
  const h = M.htmlEmbleme(24, 96, (s) => s);
  if (h.indexOf('images/devoir/emblemes/maitre.webp') === -1 || h.indexOf('alt="Maître"') === -1) throw new Error(h);
});
```

- [ ] **Step 2 : vérifier l'échec.**
- [ ] **Step 3 : implémenter.**
- [ ] **Step 4 : vérifier.** `node scripts/test-devoir-rang.js` : tout passe.
- [ ] **Step 5 : commiter.** `feat(rang): moteur — rang de l'année, séries, quêtes, raid, badges, choix adaptatif`

---

### Task 4 : serveur — interrupteur, événements, rejeu, branchements

**Files :**
- Modifier : `functions/copier-moteur.js` (ajouter `'devoirRang.js'`) et `functions/src/commun.ts` (`COL.rang = 'devoir_rang'`, `rangEvenements = 'devoir_rang_evenements'`, `rangSaisons = 'devoir_rang_saisons'`, `rangCases = 'devoir_rang_cases'`).
- Créer : `functions/src/rang.ts`.
- Modifier : `functions/src/correction.ts` et `functions/src/notes.ts`.
- Tests : `scripts/test-devoir-fonctions.js`, nouvelle `suiteRang(test, prof, exercices, fausseIa)`, appelée **après** `suiteEntrainement` et **avant** `suiteAttente` dans `lancer()`.

**Interfaces**

- Consumes : `DevoirRang` (vendor), `COL`, `db`, les aides de `commun.ts`.
- Produces (exports de `rang.ts`) :

```ts
export async function rangsActifs(classeId: string): Promise<boolean>
export async function majRangCopie(copieId: string): Promise<void>          // ne lève jamais : try/catch interne + console.warn
export async function retirerRangCopie(copieId: string, o: { rejouer: boolean }): Promise<void>
export async function rejouerEtudiant(classeId: string, etudiantId: string): Promise<Donnees>  // état écrit
export async function purgerRangEtudiant(classeId: string, etudiantId: string): Promise<void>
export async function purgerRangClasse(classeId: string): Promise<void>
export async function importerHistorique(classeId: string): Promise<{ crees: number }>
```

**Comportement fixé**

- **`majRangCopie`**
  - Lit la copie et sa partie privée.
  - Sort sans rien faire si :
    - la copie n'est pas `type: 'entrainement'` ;
    - elle n'est pas rendue (`STATUTS_RENDUS`) ;
    - elle n'a pas de note : `correction.note_finale` (statut `validee`), sinon `correction.note_estimee` ;
    - la classe de la séance est éteinte.
  - `s = note/20`.
  - `vide = s < 0.05 && longueur utile < 20`, où la longueur utile est la somme des longueurs des réponses, espaces retirés.
  - L'exercice retenu vient de `DevoirEntrainement.exerciceDeCopie`, ou de la dernière attribution non écartée ; il donne chapitre et difficulté.
  - **Événement absent** (transaction) :
    - lire la case `chapitre_niveau`, ou `bInitial` ;
    - écrire l'événement avec `b_au_moment` ;
    - mettre à jour la case avec `b -= kCase(n)*(s-E)`, `n++`, où E est calculé avec le θ du chapitre lu dans `devoir_rang`, ou le θ global, ou 1000.
  - **Événement présent** : mettre à jour seulement `s`, `source`, `vide` et `maj_a` (Review Focus 1).
  - Puis `rejouerEtudiant`.
- **`rejouerEtudiant`**
  - Lit :
    - les événements `where classe_id == … && etudiant_id == …` ;
    - les saisons de la classe ;
    - le document `devoir_rang` existant (objectif, gains vus) ;
    - les pauses (config) ;
    - les comptes hebdomadaires de la classe : une requête sur les événements de la classe des 8 dernières semaines, agrégée par semaine.
  - Appelle `DevoirRang.rejouer`.
  - Écrit `devoir_rang/{classeId}_{etudiantId}` (`set`, sans fusion), avec `maj_a`.
- **Points d'appel**, chacun dans `try { … } catch (e) { console.warn('rang : ' + …) }` :

| Fichier | Endroit | Appel |
|---|---|---|
| `correction.ts` | fin de `ecrireNoteEstimee`, avant le `return` | `await majRangCopie(copieId)` |
| `correction.ts` | `validateCorrection` : le résultat de `runTransaction` est mis dans une variable | `await majRangCopie(copieId)` |
| `notes.ts` | `effacerCopie`, après la transaction et si `existait` | `await retirerRangCopie(copieId, { rejouer: journal })` |
| `notes.ts` | `deleteStudent`, avant `supprimerTout(refs)` | `await purgerRangEtudiant(classeId, etudiantId)` |
| `notes.ts` | `deleteClass`, avant `supprimerTout(uniques)` | `await purgerRangClasse(classeId)` : rangs, événements, saisons, et l'entrée de la classe dans `devoir_config/rangs` |

- [ ] **Step 1 : écrire les tests émulateur qui échouent** (dans `suiteRang`).

  Préparation : allumer la classe `classe-demo` en écrivant directement `devoir_config/rangs`. L'appelable vient à la Task 5 ; sa vérification de rôle est testée là.

```js
await test('rang : note estimée → événement + état rejoué', ...)               // s, b_au_moment, devoir_rang.theta.n === 1
await test('rang : note re-sauvée et validée : un seul événement, b de la case mis à jour une seule fois', ...)  // Review Focus 1
await test('rang : config corrompue → validateCorrection réussit quand même', ...)  // Review Focus 2
await test('rang : deleteGrade → événement retiré, état rejoué', ...)
await test('rang : copie d\'évaluation ou de TD → aucun événement', ...)
await test('rang : deleteStudent / deleteClass → aucune donnée de rang orpheline', ...)
```

- [ ] **Step 2 : vérifier l'échec.** `node scripts/devoir-emulateurs.js test`.
- [ ] **Step 3 : implémenter** `rang.ts` (partie interne) et les branchements. Lancer `node functions/copier-moteur.js` (ou le script de build de `functions/`, qui l'appelle).
- [ ] **Step 4 : vérifier.** `cd functions && npm run build`, puis `node scripts/devoir-emulateurs.js test` : la nouvelle suite et **toutes** les anciennes passent.
- [ ] **Step 5 : commiter.** `feat(rang): serveur — événements, rejeu, interrupteur par classe, branchements correction et suppressions`

---

### Task 5 : serveur — fonctions appelables et espace TD

**Files :**
- Modifier : `functions/src/rang.ts`, `functions/src/index.ts`, `functions/src/td.ts` (`joinTdSpace`) et `js/devoir/devoirFirebase.js` (`FONCTIONS_ETUDIANT` ← `getMyRank`).
- Tests : `suiteRang`.

**Interfaces.** Toutes les fonctions sont des `onCall(OPTIONS, …)`, avec `estReveil` en tête pour celles de l'étudiant.

| Fonction | Entrée | Sortie / règle |
|---|---|---|
| `getMyRank` | `{ session_id, etudiant_id, marquer_vus?: bool }` | Même contrôle d'accès que `getTrainingCorrection` : séance d'entraînement + étudiant actif de la classe. Classe éteinte : `failed-precondition`. Renvoie `DevoirRang.vuePublique(etat)`, avec `en_attente` = nombre de copies d'entraînement rendues de l'étudiant, dans cette classe, sans note estimée ni finale. `marquer_vus` passe tous les `derniers_gains[].vu` à `true`. |
| `setRankGoal` | `{ session_id, etudiant_id, index }` | `index` entier, strictement supérieur à l'index de la saison, au plus 24 ; sinon `invalid-argument`. Écrit `objectif`, rejoue, renvoie la vue publique. |
| `manageRankSeason` | `{ action: 'ouvrir'\|'fermer'\|'rouvrir'\|'regler', classe_id, chapitre?, saison_id?, reglages? }` | Enseignant seulement (`exigerEnseignant`).<br>• `ouvrir` : refusé si la classe est éteinte ou si une saison est déjà ouverte. Réglage par défaut : `exercices_attendus = min(12, nombre d'exercices de la liste de l'entraînement ouvert sur ce chapitre)`.<br>• `fermer` : rejoue toute la classe, écrit `bilan` (répartition `palier-div` → effectif, sans noms).<br>• `rouvrir` : refusé si une autre saison est ouverte ; ajoute une période.<br>• `regler` : réglages bornés, avec `exercices_attendus` de 3 à 60, `plafond_jour` de 1 à 20, `attente_apres_promo` de 0 à 10, `coef_gain` de 0,5 à 2, `raid_par_etudiant` de 1 à 10 ; puis rejoue la classe. |
| `rankAdmin` | `{ action, classe_id, … }` | Enseignant seulement.<br>• `interrupteur` (`actif: bool`) ;<br>• `liste` : états **avec θ**, saisons, cases du chapitre, raid de la semaine ;<br>• `evenements` (`etudiant_id`) ;<br>• `annuler` / `retablir` (`copie_id`), puis rejeu ;<br>• `rejouer` : la classe ;<br>• `disponibilite` (`chapitre`) : `{ 2: n, 3: n, 4: n, 5: n }`, exercices actifs, hors papier, hors questions de cours ;<br>• `importer` (D3) ;<br>• `pause` (`debut`, `fin` en ms, ou `supprimer: index`) ;<br>• `indicateurs` (`depuis` en ms). |

**`joinTdSpace`** ajoute `rang` à sa réponse « tds » :
- classe allumée : `DevoirRang.vuePublique` de l'état, ou un état vide rejoué si l'étudiant n'a pas de document ;
- classe éteinte : `null`.

- [ ] **Step 1 : écrire les tests qui échouent.**

```js
await test('rang : classe éteinte : rien d\'écrit, rien d\'exposé (joinTdSpace.rang null, getMyRank refusé)', ...)   // Review Focus 3
await test('rang : getMyRank sans θ ni b ; refusé pour un nom hors classe', ...)
await test('rang : marquer_vus vide gains_non_vus', ...)
await test('rang : setRankGoal refuse ≤ rang actuel et > 24', ...)
await test('rang : deux saisons ouvertes refusées ; fermer fige les emblèmes et écrit le bilan ; rouvrir ajoute une période', ...)
await test('rang : rankAdmin réservé à l\'enseignant ; interrupteur ; annuler/retablir ; disponibilite ; importer sans PS', ...)
```

- [ ] **Step 2 : vérifier l'échec.**
- [ ] **Step 3 : implémenter.**
- [ ] **Step 4 : vérifier** la build, puis toute la suite émulateur.
- [ ] **Step 5 : commiter.** `feat(rang): fonctions getMyRank, setRankGoal, manageRankSeason, rankAdmin ; rang dans l'espace TD`

---

### Task 6 : serveur — promotions et choix adaptatif

**Files :** modifier `functions/src/entrainement.ts` et `functions/src/rang.ts` (`startPromotion`), plus l'export dans `index.ts`. Tests dans `suiteRang`, et `suiteEntrainement` doit rester verte.

**Interfaces**

```ts
// entrainement.ts — extrait de la transaction de nextTrainingExercise (création de copie, privée,
// historique, événement « depart », changement de poste). Comportement de nextTrainingExercise inchangé.
export function creerCopieExercice(tx: FirebaseFirestore.Transaction, p: {
  sessionId: string; session: Donnees; etudiant: Donnees; uid: string; exercice: Donnees;
  rang: number; numero: number | null; precedente: Donnees | null; promo?: Donnees | null
}): { copie_id: string }
```

- `startPromotion({ session_id, etudiant_id })`
  - Contrôles :
    - séance d'entraînement ouverte ;
    - classe allumée ;
    - saison ouverte, `peutLancerPromo(...).ok` ;
    - aucune copie en cours pour cet étudiant dans cette séance, sinon `failed-precondition` : « Termine d'abord ton exercice en cours. »
  - `niveauPromo(palier_vise, disponibilite)` : `null` → `failed-precondition`, « Pas assez d'exercices pour ta promotion : ton enseignant est prévenu. »
  - Tire un exercice du chapitre de la saison au niveau exigé : actif, hors papier, hors cours, jamais fait (`devoir_historique`, sinon le moins récent).
  - Crée la copie par `creerCopieExercice`, avec `numero: null` et `promo: { saison_id, palier_vise, essai: 1, niveau, seuil }`.
  - Écrit `promo_lancee: { saison_id, palier_vise, niveau, seuil, a }` dans `devoir_rang`. Le rejeu le garde : une promo lancée dont aucune copie n'est notée reste « en cours ».
  - Renvoie `{ copie_id, maintenant }`.
  - **Idempotence** : l'identifiant de copie est `idCopie(session, etu) + '_' + rang`, créé par `tx.create`. Un second appel simultané échoue sur `already-exists`, il est rejoué, puis il renvoie la copie en cours (Review Focus 4).
- **`nextTrainingExercise`**
  - Promo en cours dont la série n'est pas jouée : renvoyer la copie de promo en cours, ou créer l'essai suivant (`essai: k+1`, même niveau et même seuil).
  - Promo terminée (2 réussites ou 2 échecs, lus dans `devoir_rang`) : reprise normale.
  - Classe allumée sans promo : `id = DevoirRang.choisirAdaptatif(candidatsLibres, theta, cases, Math.random)`, et le tirage actuel si `null` (D9).
  - Une copie de promo **rendue mais pas encore notée** : renvoyer `{ attente_promo: true }`. Le front affiche alors « Ta copie de promotion est en cours de correction, reviens dans une minute. »

- [ ] **Step 1 : écrire les tests qui échouent.**

```js
await test('rang : startPromotion refusé hors porte ; accepté en Argent I à 100 PS ; copie hors liste (numero null, promo.essai 1)', ...)
await test('rang : deux startPromotion simultanés : une seule copie', ...)          // Review Focus 4
await test('rang : pendant la promo, nextTrainingExercise renvoie la promo puis l\'essai 2 après notation', ...)
await test('rang : promo gagnée en 2 → Or IV ; nextTrainingExercise reprend la liste', ...)
await test('rang : banque insuffisante → repli seuil 0,75 ; aucune → message', ...)
await test('rang : choix adaptatif seulement si la classe est allumée', ...)
```

- [ ] **Step 2 : vérifier l'échec.**
- [ ] **Step 3 : implémenter.** Extraire `creerCopieExercice` **d'abord** et relancer `suiteEntrainement` : elle doit rester verte sans autre changement. Puis ajouter la promotion et le choix adaptatif.
- [ ] **Step 4 : vérifier** la suite émulateur complète.
- [ ] **Step 5 : commiter.** `feat(rang): promotions au meilleur des 3 et choix adaptatif de l'exercice suivant`

---

### Task 7 : front étudiant — widget, bandeau, promotion, objectif, couleur

**Files :**
- Créer : `js/devoir/devoirEleveRang.js`.
- Modifier :
  - `js/devoir/devoirEleveEntrainement.js` (`htmlSection` en tête du widget, `ecranFin` avec le bandeau, `libelleExercice` pour la promo, réponse `attente_promo` dans `lancer`) ;
  - `js/devoir/devoirEleveTd.js` (garder `r.rang` dans `T._rang`, poser ou retirer `data-palier-vise`) ;
  - `js/devoir/devoirEleve.js` (`_entrer` d'une évaluation retire `data-palier-vise`, titre de l'onglet d'une copie de promo) ;
  - `css/styles.css` ;
  - `devoir.html` (balise après `devoirEleveEntrainement.js`).
- Tests : `scripts/test-devoir-rang.js`, qui charge `devoirEleveRang.js` en Node pour les fonctions HTML pures, comme `htmlComparaison`.

**Interfaces.** Produces `DevoirEleveRang` :

| Fonction | Rôle |
|---|---|
| `htmlWidget(vue, esc)` | HTML pur. `vue` = `vuePublique`, ou `null` → `''` |
| `htmlBandeau(etat, esc)` | HTML pur. `etat` : `{ phase: 'attente' }`, `{ phase: 'tard' }` ou `{ phase: 'gain', effets }` |
| `brancher(racine, contexte)` | `contexte = { session_id, etudiant_id }` |
| `suivreGain(copieId, contexte, zone)` | Appelle `getMyRank` toutes les 10 s pendant au plus 3 min. S'arrête dès que `effets_par_copie[copieId]` est présent dans la vue, ou dès que la page change |
| `poserCouleur(palier \| null)` | Pose ou retire `document.body.dataset.palierVise` |
**Textes exacts**

| Endroit | Texte |
|---|---|
| Pendant la correction | « Tes PS arrivent dès que ta copie est corrigée… » |
| Au-delà de 3 min | « Tes PS seront ajoutés dès la correction. » |
| Gain | « +85 PS · Belle copie » |
| Promo en attente | « Ta promo t'attend » |
| Bouton | « Lancer ma promo vers Platine » |
| Confirmation | « 3 exercices de niveau N au maximum, 2 réussites pour passer. Tu peux faire une pause entre deux exercices. » |
| Promotion manquée | « Pas cette fois : encore deux exercices et tu retentes. » |
| Pas de saison | « Pas de saison en cours » |
| Rang de l'année absent | « Rang de l'année : après ton premier chapitre » |

**CSS**

- `:root` et `[data-theme="dark"]` : `--palier-fer`, `--palier-bronze`, `--palier-argent` (acier foncé), `--palier-or`, `--palier-platine` (sarcelle foncée), `--palier-diamant`, `--palier-maitre`, et leur `--palier-*-texte` pour le texte sur fond de l'accent.
- `.de-page[data-palier-vise="or"] { --primary: var(--palier-or); … }`, une règle par palier.
- Contraste AA : vérifier chaque paire en Node dans le test, avec un calcul de luminance relative sur les valeurs hexadécimales lues dans `css/styles.css`.

- [ ] **Step 1 : écrire les tests qui échouent.**

```js
test('htmlWidget : null → "" ; saison → emblème 96 px, « Or III · 40 PS », barre aria-valuenow 40', ...)
test('htmlWidget : promo possible → bouton « Lancer ma promo vers Platine »', ...)
test('htmlWidget : pas de saison → « Pas de saison en cours » + collection', ...)
test('htmlWidget : texte échappé (nom de chapitre hostile)', ...)
test('htmlBandeau : attente / tard / gain avec division et promo', ...)
test('couleurs de palier : contraste ≥ 4,5 sur --bg-card, clair et sombre', ...)
```

- [ ] **Step 2 : vérifier l'échec.**
- [ ] **Step 3 : implémenter.**
- [ ] **Step 4 : vérifier.** `node scripts/test-devoir-rang.js`, puis `node scripts/test-devoir-entrainement.js` et `node scripts/test-devoir-editeur.js` (non-régression).
- [ ] **Step 5 : commiter.** `feat(rang): widget étudiant, bandeau de gain, promotion, objectif et couleur du palier visé`

---

### Task 8 : front enseignant — onglet « Rangs » et retouches

**Files :**
- Créer : `js/devoir/devoirRangAdmin.js`.
- Modifier :
  - `devoirEntrainementAdmin.js` : troisième onglet `'rangs'` dans `_htmlSuivi` et `_choisirOnglet` ; à la création (`_ouvrir`), case « Ouvrir la saison du chapitre NN pour cette classe », affichée et cochée seulement si la classe est allumée et qu'un seul chapitre est choisi ;
  - `devoirEntrainement.js` : `grille()` ajoute `promo: n` par étudiant, et les copies de promotion n'entrent ni dans les colonnes ni dans la moyenne ;
  - `devoirCorrection.js` : titre « Promotion vers <Palier> · essai k » ;
  - `devoirSuivi.js` : `agreger()` laisse les copies de promo dans le bloc Entraînement ;
  - `index.html` (balise) et `css/styles.css` (`.dv-rang-adm-*`).
- Tests :
  - `scripts/test-devoir-rang.js` : fonctions pures de l'onglet `htmlOnglet(donnees, esc)` ;
  - `scripts/test-devoir-entrainement.js` : `grille` avec une copie de promo ;
  - `scripts/test-devoir-suivi.js` : non-régression.

**Contenu de l'onglet**, de haut en bas :

1. **Interrupteur** « Rangs pour cette classe : éteints / allumés », avec un bouton.
   - Allumer : confirmation simple, puis proposition « Importer l'historique de la classe (scores cachés seulement, sans PS) ».
   - Éteindre : confirmation simple ; rien n'est effacé.
2. **Saison** : chapitre, état, périodes, réglages modifiables (E, plafond, attente, coefficient de gain, raid par étudiant), boutons « Ouvrir la saison du chapitre NN », « Fermer la saison » et « Rouvrir ».
3. **Banque** : exercices de niveau 2, 3, 4 et 5 du chapitre, avec une alerte « moins de 3 » sur chaque niveau de promotion.
4. **Projection** (D4) : PS moyen par exercice dans la saison et rang de fin de saison projeté pour un étudiant régulier (E exercices à la moyenne observée).
5. **Tableau par étudiant** : emblème, PS, promo, objectif, exercices aujourd'hui et dans la saison, θ du chapitre, θ global, rang de l'année, série, badges.
   - Ligne dépliable : événements (date, S, source, gain), bouton « Retirer du jeu » / « Remettre ».
6. **Raid de la semaine** (compteur) et **pauses des séries** : liste, ajout (deux dates), suppression.
7. **Bilan** des saisons fermées : répartition, sans noms.
8. **Indicateurs** (§10) : période de référence = 4 semaines avant l'allumage.
9. Bouton **« Recalculer la classe »**.

- [ ] **Step 1 : écrire les tests qui échouent.**

```js
test('htmlOnglet : classe éteinte → seul l\'interrupteur + l\'explication', ...)
test('htmlOnglet : alerte banque « moins de 3 » au niveau 4', ...)
test('htmlOnglet : θ affiché arrondi à l\'unité, virgule française pour S', ...)
test('grille : copie de promotion hors colonnes et hors moyenne, compteur promo', ...)   // test-devoir-entrainement.js
```

- [ ] **Step 2 : vérifier l'échec.**
- [ ] **Step 3 : implémenter.**
- [ ] **Step 4 : vérifier** tous les tests Node du module : `node scripts/test-devoir-rang.js`, `test-devoir-entrainement.js`, `test-devoir-suivi.js`, `test-devoir-admin.js` et `test-devoir-correction.js`.
- [ ] **Step 5 : commiter.** `feat(rang): onglet « Rangs » du suivi d'un entraînement (interrupteur, saison, banque, tableau, indicateurs)`

---

### Task 9 : e2e, cache, documentation

**Files :**
- `scripts/test-devoir-e2e.js` : rubrique `rang`, documentée dans le bloc des `DEVOIR_E2E_SEULE`.
- `index.html` et `devoir.html` : `?v=N+1` sur **toutes** les balises locales.
- Documentation : `CODEBASE_MAP.md` (nouveaux fichiers et fonctions), `contenu.md` (nouveaux scripts), `CLAUDE.md` (commande de test `node scripts/test-devoir-rang.js` et rubrique e2e `rang`, dans le paragraphe du module devoir), `docs/rang/CAHIER-DES-CHARGES-RANGS.md` (statut « codé, éteint, prêt pour janvier »).
- Créer `docs/rang/MISE-EN-ROUTE.md`.

**Scénario e2e (`rang`)**

1. L'enseignant allume la classe, crée un entraînement d'un chapitre et ouvre la saison (case cochée).
2. L'étudiant entre (code, nom) : le widget Fer IV et « Pas de PS encore » sont visibles.
3. Il rend un exercice : le bandeau « Tes PS arrivent… » apparaît, puis « +… PS » après la fausse IA.
4. Il change d'objectif : `body[data-palier-vise]` est posé.
5. Il entre dans une évaluation : l'attribut est retiré.
6. Pour la promotion, la saison est préparée par écriture directe d'événements : Argent I à 100 PS. « Lancer ma promo » ouvre la copie de promotion, avec le titre « Promotion vers Or · essai 1/3 ».
7. Une classe éteinte n'affiche **aucun** widget.

- [ ] **Step 1 : écrire la rubrique e2e** et vérifier qu'elle échoue sur l'ancien `?v`.
- [ ] **Step 2 : faire passer la rubrique.** `DEVOIR_E2E_SEULE=rang node scripts/devoir-emulateurs.js test e2e` doit passer.
- [ ] **Step 3 : lancer toute la batterie.**
  - Tous les `node scripts/test-devoir-*.js` (Node) ;
  - `node scripts/check-decimal-notation.js` ;
  - `node scripts/devoir-emulateurs.js test` ;
  - `DEVOIR_E2E_SEULE=entrainement,rang,auto node scripts/devoir-emulateurs.js test e2e`.

  Tout doit être vert. Joindre la sortie au rapport.
- [ ] **Step 4 : écrire `MISE-EN-ROUTE.md`** (une page) :
  1. Onglet Rangs → allumer la classe BTS1.
  2. Importer l'historique.
  3. Créer ou ouvrir l'entraînement du chapitre en cours, case « Ouvrir la saison » cochée.
  4. Vérifier la disponibilité de la banque.
  5. Présenter les rangs en classe (2 min).
  6. À la fin du chapitre : fermer la saison, puis ouvrir la suivante.
  7. Pauses à poser pour les vacances.
  8. Comment tout éteindre.
- [ ] **Step 5 : commiter.** `test(rang): rubrique e2e ; docs : carte du code, mise en route de janvier ; cache v N+1`

---

### Task 10 : mise en ligne, éteinte

- [ ] **Step 1 : revue de toute la branche** (`superpowers:requesting-code-review`), puis correction des retours.
- [ ] **Step 2 : demander l'accord de Dylan** avant de toucher `main` ou la production.
- [ ] **Step 3 : fusionner `feat/rangs` dans `main`** et pousser. L'hébergement se déploie par le workflow : le site ne montre rien de nouveau tant qu'aucune classe n'est allumée.
- [ ] **Step 4 : déployer les fonctions.** `firebase deploy --only functions:devoir`, depuis le dépôt principal à jour.
- [ ] **Step 5 : vérifier en production.**
  - Ouvrir l'espace TD avec une vraie classe : aucun widget.
  - Ouvrir l'onglet Rangs : l'interrupteur est sur « éteints ».
  - Aucun document `devoir_rang*` n'existe.
- [ ] **Step 6 : mettre à jour la mémoire du projet** : « codé, déployé, éteint ; allumage en janvier selon MISE-EN-ROUTE.md ».
