# Audit : passer du BTS FED au BTS GCB, le site est-il modulable ?

*10 décembre 2026. Réflexion seulement : rien n'a été mis en place.*

Périmètre :

- **Spark Learning** : le module devoirs (`/devoirs`, panneau admin, Cloud Functions) et la partie publique BTS FED (54 modules de cours `fed-bts-*`, la page des TD Revit `/bts-fed`) ;
- **le dépôt BTS FED** : le gabarit Typst, la production, la banque `devoirs-en-ligne` et les scripts ;
- **les 6 skills `*-fed`**.

Sources :

- `referentiel/GCB_2026/` du dépôt BTS FED : l'arrêté du 9/11/2026, `comparaison_FED_GCB.md`, `Connaissances_FED_vers_GCB.xlsx`, et `BTS_GCB_Contenus_et_repartition.xlsx`, un document de travail encore « à valider » ;
- une lecture du code des deux dépôts.

---

## 1. Verdict

**Le cœur du site est générique. Le FED n'y est présent que comme données et libellés, sans notion de filière.**

Le moteur d'exercices, la correction, la pré-correction IA, l'entraînement, le tableau des notes, le mode équation et la rubrique TD ne savent pas qu'ils servent un BTS FED. Rien dans leur logique n'est à réécrire.

**Le contenu technique se réutilise presque entièrement.**

- Le tableau de passage FED → GCB du dépôt compte **93 connaissances inchangées, 16 supprimées et 15 nouvelles**.
- Les savoirs S8-A et S8-B deviennent « Connaissances fondamentales scientifiques » et « Systèmes et technologies ». Ce sont les deux connaissances transversales du GCB, rattachées à 15 compétences sur 17.
- Les 644 exercices de la banque (thermique, fluides, air humide, froid, acoustique, chauffage) restent donc valables. **Ils ne sont pas à refaire.**

**La vraie difficulté, c'est l'année 2027-2028.**

L'emploi du temps 2027-28 fait cohabiter une **1re année GCB** et une **2e année FED**. Pendant un an, le site doit donc servir deux programmes à la fois. Or :

1. **Les deux numérotations de chapitres sont incompatibles** (section 4). Le « 05 » du FED est le bilan thermique. Dans la répartition GCB, le 5 est « Ventilation, air humide et climatisation ».
2. **Aucune donnée ne dit à quelle filière appartient une classe, une séance ou un exercice.** Aujourd'hui, ce n'est pas un défaut : il n'y a qu'une filière. Mais le jour où on réutilise un identifiant, les anciennes notes se retrouvent sous le mauvais libellé, sans que rien ne le signale.

**Conclusion.** Le passage est faisable sans refonte, à condition de poser **une seule notion nouvelle : le « programme »** (FED 2014 ou GCB 2026), portée par la classe. Il faut aussi **une table de correspondance unique**, d'où les scripts tirent tout le reste. Sur Spark, le changement tient en une petite dizaine de fichiers.

**L'effort principal est ailleurs**, dans le dépôt BTS FED et les skills :

- 37 fichiers Typst écrivent « BTS FED » en dur ;
- le gabarit affiche « Niveau GCF » ;
- les dossiers sont rangés par codes de savoir FED ;
- les scripts contiennent des chemins absolus.

Tout cela s'automatise bien, **à condition de versionner d'abord `production/`** (section 6).

---

## 2. Le calendrier fixe les contraintes

| Année | Classes | Ce que le site doit faire |
|---|---|---|
| 2026-27 | FED 1A et FED 2A | rien de nouveau |
| **2027-28** | **GCB 1A** et **FED 2A** | **les deux programmes à la fois**, avec des séances, des entraînements et des notes séparés |
| 2028-29 | GCB 1A et GCB 2A | GCB seul. Le FED devient une archive : anciennes notes et anciennes séances |
| 2029 | redoublants FED de 2028, qui passent en GCB et gardent leurs notes ≥ 10 (art. 4) | rien de spécial pour le site |

Deux conséquences :

- **Il ne faut ni migrer ni renommer les données FED.** Les 644 exercices, les séances passées, les copies et les notes portent des identifiants de chapitre FED (`'05'`), et doivent les garder.
- **Tout doit être prêt pour la rentrée 2027**, car une classe GCB arrive le premier jour. Les dates mûres pour s'y mettre sont les vacances de printemps et le début de l'été 2027, une fois la répartition GCB validée. Ce n'est pas plus tôt, puisque la répartition peut encore bouger.

---

## 3. Où le FED est figé : inventaire par couche

**Légende de l'effort** : S = quelques lignes ; M = une demi-journée à une journée avec tests ; L = plusieurs jours.

### 3.1 Module devoirs (Spark)

**Ce qui est déjà bien conçu.** Tout passe par un seul entonnoir : la constante `CHAPITRES` de [devoirEngine.js:39-56](../../js/devoir/devoirEngine.js#L39-L56), lue par `chapitreDe` et `libelleChapitre`. Les écrans la consomment sans recopier la liste :

- [devoirAdmin.js:171](../../js/devoir/devoirAdmin.js#L171) ;
- [devoirSessions.js:373](../../js/devoir/devoirSessions.js#L373) ;
- [devoirEntrainementAdmin.js:142](../../js/devoir/devoirEntrainementAdmin.js#L142) ;
- [devoirSuivi.js:314](../../js/devoir/devoirSuivi.js#L314).

Deux autres points facilitent le changement :

- Les champs `savoir` et `notion` des chapitres (codes FED S8-A, A2-3…) **ne servent qu'à l'affichage**, dans `libelleChapitre`. Remplacer ces codes par des compétences GCB ne casse aucune logique.
- Côté serveur, le chapitre est une simple chaîne de caractères. `entrainement.ts`, `session.ts`, `tirage.ts` et `correction.ts` le recopient sans le confronter à une liste. **Les Cloud Functions n'ont aucune liste FED à changer.**

| Point figé | Où | Effet en GCB | Effort |
|---|---|---|---|
| Liste unique de chapitres FED | `devoirEngine.js:39-56`, copiée dans `functions/vendor/` | aucune place pour un second programme | M (section 5) |
| Validation : « chapitre obligatoire parmi CHAPITRES… dossier cours/Dylan » | `devoirEngine.js:461-463` | un exercice GCB serait refusé | S |
| Bandeau du rapport PDF : « BTS FED · type · Chapitre 05 » | [devoirRapport.js:55-56](../../js/devoir/devoirRapport.js#L55-L56), testé dans `test-devoir-rapport.js:66` | mauvais libellé pour une classe GCB | S |
| Classes sans programme (`nom`, `annee_scolaire`, `etudiants`, `code_td`) | `devoir_classes` (vérifié en production : « BTS FED 1 » et « BTS FED 2 ») | impossible de proposer les chapitres de la bonne filière | S (champ optionnel, absent = FED) |
| Tag « DS NN » et préfixe `chNN-` des identifiants | banque, `_estDS` dans `devoirSessions.js:316` | « DS 03 » deviendrait ambigu entre FED et GCB | S (convention, section 5.4) |
| Exemples de l'éditeur sur le chapitre 05 | `devoirEngine.js:766-797` | aucun | — |
| Tests écrits sur les chapitres FED | `test-devoir-engine.js:84-101`, `test-devoir-entrainement.js`, e2e, fonctions, `lib/devoir-demo.js` | aucun : ils restent valables pour le FED | M (ajouter des cas GCB) |
| Script des TD Revit : série `erpw`, « Revit 2026 », chemin absolu | `build-devoir-td.js:18, 58, 85, 113` | aucun : la série se réutilise telle quelle pour C07 (maquette numérique) | S |

**Ce qui n'a rien de FED** et ne bouge pas :

- les consignes de l'IA (`ia.ts` : « enseignant de BTS, filière technique et scientifique ») ;
- les indices métier (déperditions, hors-gel, logiciel métier), qui conviennent au GCB ;
- les règles Firestore ;
- l'entraînement, le Suivi, le tableau des notes ;
- le logo et le nom du lycée dans le rapport.

### 3.2 Partie publique de Spark

Elle comprend deux choses distinctes :

- **54 modules de cours** `fed-bts-*`, rangés par codes S8 (S8-A, S8-B, S8-C, S8-D). Ils figurent au sitemap, donc ils sont indexés.
- **La page des TD Revit `/bts-fed`**. Le panneau admin la tient **fermée au public** : le champ `btsFedOpen` est absent en production.

Ce qui est figé :

- la matière `fed` de [state.js:127-146](../../js/state.js#L127-L146) : libellé « BTS FED », groupes par préfixe `fed-bts-a` à `fed-bts-d` ;
- environ 15 endroits câblés sur `/bts-fed` : `app.js` (routes, SEO), `views/btsFed.js`, `storage.js`, `adminPanel.js`, `404.html`, les styles `--fed` et `.bts-*`, `generate-sitemap.js`, `prerender.js`, `build-bts-fed.js`.

Effet en GCB :

- **S8-A et S8-B restent justes.** Seuls leur libellé et le nom de la section vieillissent.
- **S8-C (électricité) et S8-D (communication, réseaux) sortent du GCB** : 9 modules n'ont plus d'épreuve derrière eux.
- **Le mot que les étudiants chercheront** sur Google à partir de 2027, c'est « BTS GCB ».

Les options sont présentées dans la section 7.

### 3.3 Dépôt BTS FED

| Point figé | Volume | Effet en GCB | Effort |
|---|---|---|---|
| Gabarit `outils/template/fiche-template.typ`, importé par **386 fichiers** | 1 fichier | une seule modification touche tout, ce qui est une force. Mais il affiche « Niveau GCF » (l. 100, 22 fichiers) et « BTS FED · Chapitre NN » (l. 121, 46 fichiers) | M |
| « BTS FED » écrit en dur dans les `.typ` | 37 fichiers (et `_oral-style.typ`, `annales-lib.typ` avec « BTS FED U41 ») | mauvais en-tête pour les documents GCB | S, par script (section 6.3) |
| Arborescence par savoirs FED : `production/{fiches,exercices,oraux}/{S5,S7,S8-A,S8-B,S9}/` | toute la production | ne correspond plus aux 19 chapitres GCB | **ne rien déplacer** (section 6.2) |
| Annales U41 et `annales/u41/correspondance-chapitres.md` | — | l'ancienne U41 devient la **U5**, et l'ancienne U5 devient la **U8** (piège de numérotation) | S (documenter) |
| Banque `devoirs-en-ligne` : chemins absolus vers Spark et vers KaTeX, projet Firebase en dur | `_commun.js`, `importer.js`, `relire.js`, `verifier-corriges.js`, `apercu.js`, `publier.sh` | casse au moindre déplacement de dossier | S |
| Scripts Python : `sync_dossier_diffusion.py` (tables de chapitres), `noter_deck.py` (expression « BTS FED (GCF)? · »), une dizaine de scripts `filrouge-*` avec chemins absolus (dont certains vers d'anciennes arborescences) | ≈ 12 fichiers | à paramétrer | M |
| **`production/` n'est pas versionné** par git | tout le dossier | **toute migration par script serait irréversible** | S, **préalable** |

### 3.4 Skills `*-fed`

Les 6 skills (devoirs, diapos, exercices, fiches, oraux, visuels-fiche) mélangent deux choses :

- **le savoir-faire**, qui reste valable : méthode de rédaction, charte, aération, contrôle ;
- **le programme**, qui change : « BTS FED GCF » dans leur nom et leur description, chemins absolus, numérotation cours/Dylan, U41, niveaux GCF, référentiel C1-C16 recopié en dur dans les oraux, bas de page « BTS FED · Chapitre », dossiers S8-A…

Effet en GCB : en l'état, chaque skill produirait du FED. **Effort : M**, si on les découpe comme en section 6.4.

---

## 4. La question centrale : l'identifiant d'un chapitre

Le document de travail `BTS_GCB_Contenus_et_repartition.xlsx` découpe le GCB en **19 chapitres**, avec une autre logique que les 16 chapitres de cours/Dylan. Voici le rapprochement que j'en tire. **C'est ma proposition, à vérifier.**

| Chapitre FED (cours/Dylan) | → Chapitre GCB (répartition) |
|---|---|
| 01 Boîte à outils | transversal, à rattacher là où on s'en sert (ou à garder comme remise à niveau) |
| 03 Hygrothermie, 05 Bilan thermique, 06 DJU, 07 RE2020 | 1 Bâtiment, bilan thermique et réglementation énergétique |
| 08 Dynamique des fluides | 2 Hydraulique et aéraulique |
| 02 Thermique des tubes, 09 Combustion, 15 Émission, 16 Production | 3 Chauffage : production, distribution, émission |
| 04 Air humide | 5 Ventilation, air humide et climatisation |
| 10a, 10b, 10c Mollier | 6 Froid et pompes à chaleur |
| 12 Acoustique, 13 Réglementation acoustique | 8 Acoustique |
| *(rien)* | 19 Métrologie, mise en service et **fluides frigorigènes (C17)** ; 4 Eau sanitaire ; 13 Chiffrage… |

Trois constats en découlent :

1. **Un chapitre GCB regroupe souvent plusieurs chapitres FED.** Les 644 exercices s'y rangent sans être modifiés, à condition de passer par une correspondance plutôt que par un renommage.
2. **Une partie des chapitres GCB est confiée, dans la répartition, à d'autres enseignants.** C'est le cas du chapitre 1 (bilan thermique), alors que les chapitres FED qu'il reprend (03, 05, 06, 07) totalisent 195 exercices de la banque. Cela pose la question d'un usage du module par plusieurs enseignants (section 8, décision 1).
3. **Il ne faut jamais réutiliser un identifiant.** Si « 05 » change de sens, toutes les séances et toutes les notes FED passées changent de libellé, sans erreur visible. La règle à poser est simple : **un identifiant de chapitre est permanent ; un nouveau programme a ses propres identifiants**.

---

## 5. Proposition pour Spark : une notion de « programme »

### 5.1 Une table, au même endroit que l'actuelle

La constante `CHAPITRES` de `devoirEngine.js` deviendrait une table `PROGRAMMES` :

```js
var PROGRAMMES = {
  fed: { libelle: 'BTS FED', referentiel: 'FED 2014 (option GCF)',
         chapitres: [ /* les 16 actuels, inchangés : '01'…'16', savoir, notion */ ] },
  gcb: { libelle: 'BTS GCB', referentiel: 'GCB 2026',
         chapitres: [
           { id: 'gcb-03', titre: 'Chauffage : production, distribution, émission',
             competences: ['C05', 'C06'], reprend: ['02', '09', '15', '16'] },
           { id: 'gcb-19', titre: 'Métrologie, mise en service, fluides frigorigènes',
             competences: ['C15', 'C16', 'C17'], reprend: [] },
           …
         ] }
};
```

- **Les identifiants FED restent ceux d'aujourd'hui.** Aucune donnée n'est migrée.
- **Les identifiants GCB sont préfixés** (`gcb-03`), donc impossibles à confondre avec un identifiant FED.
- **`reprend`** liste les chapitres FED dont les exercices servent aussi au chapitre GCB. Une seule fonction, `exercicesDuChapitre(id)`, renvoie alors : les exercices portant cet identifiant, plus ceux des chapitres repris. Les exercices propres au GCB (C17, eau sanitaire, chiffrage…) portent directement `chapitre: 'gcb-19'`.
- `CHAPITRES`, `chapitreDe` et `libelleChapitre` restent exportés pour le code existant, qui les lit dans le programme FED. **Aucun écran ne casse le jour du changement.**

### 5.2 La classe porte le programme

- On ajoute à `devoir_classes` un champ optionnel `programme : 'fed' | 'gcb'`. **Absent = `'fed'`** : les deux classes en production n'ont rien à changer.
- Quand on crée une séance ou un entraînement, l'écran propose les chapitres **du programme de la classe choisie**. Côté serveur, `createSession` (et `creerSessionEntrainement`, qu'elle appelle) élargit les chapitres GCB à leurs chapitres repris avant la requête `where('chapitre', 'in', …)`. La limite de 30 valeurs de Firestore reste large.
- Une séance fige déjà sa liste d'exercices à la création (`exercices: […]` dans `session.ts` et `entrainement.ts`). **Elle garde donc son sens** même si la table change plus tard.
- Le bandeau du rapport PDF lit le libellé du programme : « BTS GCB · Évaluation · Chapitre gcb-03 », ou mieux, le titre court du chapitre.

### 5.3 Ce que cela touche

| Fichier | Changement |
|---|---|
| `js/devoir/devoirEngine.js` (copié dans `functions/vendor/`) | `PROGRAMMES`, `programmeDe(classe)`, `exercicesDuChapitre`, validation du chapitre parmi tous les programmes |
| `js/devoir/devoirAdmin.js`, `devoirStore.js` (classes) | une liste « Programme » à la création d'une classe, et son enregistrement |
| `devoirSessions.js`, `devoirEntrainementAdmin.js`, `devoirAdmin.js`, `devoirSuivi.js` | lire les chapitres du programme de la classe ; filtre de la banque par programme |
| `functions/src/session.ts`, `entrainement.ts` | élargir les chapitres repris avant la requête |
| `devoirRapport.js` | libellé du programme dans le bandeau |
| Tests | une classe GCB de démonstration, une séance sur un chapitre qui reprend des chapitres FED, l'absence de mélange dans le tableau des notes |

Les règles Firestore ne changent pas, tant que le module reste à un seul enseignant.

Effort : **M**, une à deux journées de travail avec les tests, et un redéploiement des fonctions.

### 5.4 Conventions de la banque

- **Les identifiants d'exercice ne changent pas** (`ch05-td-…`). Un nouvel exercice GCB prend `gcb19-…`.
- Pour le tag de DS, il faut en choisir le format une fois pour toutes. Je propose « DS GCB 03 » pour les nouveaux. « DS 05 » reste lu comme FED. `_estDS` ne regarde que le début « DS », le filtre continue donc de marcher.
- Les compétences GCB (C05, C06…) peuvent être **ajoutées par script** à chaque exercice FED réutilisé, à partir de la table de correspondance. Ensuite, `importer.js --remplacer-liste` les met en ligne en gardant `actif` et les dates, puis `relire.js` contrôle le résultat. Rien n'est à saisir à la main.

---

## 6. Proposition pour le dépôt BTS FED et les skills : une source, des scripts

### 6.1 Une table de correspondance unique (la pièce maîtresse)

Les éléments existent déjà, éparpillés dans `Connaissances_FED_vers_GCB.xlsx` et `BTS_GCB_Contenus_et_repartition.xlsx`. La feuille « Répartition » donne, par contenu, le chapitre GCB, la connaissance, les compétences, « Par rapport au FED » et le niveau FED.

Une fois la répartition validée, un script en tire **un seul fichier** (`referentiel/GCB_2026/correspondance.json`). Par chapitre GCB, il donne : son identifiant, son titre, ses compétences, ses connaissances, les chapitres FED repris, et les dossiers de production FED réutilisables.

Ce fichier alimente ensuite, **par script et sans recopie** :

- la table `PROGRAMMES.gcb` de Spark (section 5) ;
- les compétences ajoutées aux exercices de la banque (section 5.4) ;
- la fiche de référence GCB des skills (section 6.4) ;
- un index « que réutiliser pour le chapitre GCB n » qui pointe vers les fiches, TD, DS et diaporamas FED existants.

**Changer une ligne de la table met tout à jour.** C'est la seule façon pour que les quatre usages ne divergent jamais.

### 6.2 Ne pas déplacer la production FED

Ranger à nouveau 386 fichiers selon les chapitres GCB casserait :

- les imports relatifs du gabarit ;
- les tables de `sync_dossier_diffusion.py` ;
- les références `origine` des 644 exercices ;
- les habitudes.

L'index généré en 6.1 donne la « vue GCB » **sans rien bouger**. Les documents **nouveaux** du GCB vont dans une arborescence par chapitre GCB (`production/gcb/03-chauffage/…`). Le FED reste en l'état jusqu'à son archivage, à l'été 2028.

### 6.3 Le gabarit Typst paramétré par la filière

- `fiche-template.typ` reçoit un paramètre `filiere` (par défaut `"FED"`, pour que les 386 fichiers existants ne changent pas d'aspect). Il affiche :
  - « BTS FED · Chapitre 05 » ou « BTS GCB · Chapitre 3 » ;
  - « Niveau GCF n » en FED, et en GCB **« Compétences C05, C06 »**, puisque les niveaux GCF n'existent plus (`comparaison_FED_GCB.md`, § 1).
- Un petit fichier `outils/template/filiere.typ` donne la valeur par défaut d'un dossier : `production/gcb/` déclare `"GCB"` une fois pour toutes.
- Les **37 « BTS FED » écrits en dur** sont remplacés par la variable **par un script**. C'est un remplacement exact, une liste fermée de fichiers et une compilation de contrôle avant/après (même nombre de pages, aucune erreur). Cela n'est sûr qu'une fois `production/` versionné, pour relire le diff et pouvoir revenir en arrière.

### 6.4 Les skills : séparer le savoir-faire du programme

Plutôt que dupliquer six skills en `*-gcb`, chacun lit ses données de programme dans une fiche de référence :

- `references/programme-fed.md`, qui reprend ce qui est en dur aujourd'hui : référentiel C1-C16, niveaux GCF, U41, arborescence S8 ;
- `references/programme-gcb.md`, **produite par le script de la section 6.1** : C01-C17 et leurs critères, les 31 connaissances, U5-U8, l'arborescence `production/gcb/`.

La consigne du skill devient : « Programme : GCB, sauf si le chapitre demandé est un chapitre FED ». Les chemins absolus sont réunis dans une seule ligne de configuration. Les noms (`fiches-fed`…) peuvent rester ; une description qui cite les deux suffit au déclenchement.

### 6.5 Les chemins absolus

Les scripts de la banque (`_commun.js`, `importer.js`, `relire.js`, `verifier-corriges.js`, `apercu.js`, `publier.sh`) et les scripts Python lisent un seul fichier de configuration : dossier Spark, dossier KaTeX, projet Firebase. Le jour où un dossier bouge, **une seule ligne change**. Effort : S.

### 6.6 Un garde-fou automatique

Un script `audit-filiere.js`, du même esprit que `check-decimal-notation.js`, compte dans les deux dépôts :

- les « BTS FED », « GCF », « U41 » et codes S8 écrits en dur ;
- les chemins absolus ;

hors liste blanche (l'archive FED, les documents de référence).

Lancé avant chaque séance de travail sur la migration, il donne **un chiffre qui doit descendre à zéro** et signale toute régression. C'est la manière la plus sûre de ne rien oublier, en un seul passage ou en plusieurs.

---

## 7. Partie publique : deux options

| Option | Comment | Pour | Contre |
|---|---|---|---|
| **A. Une section « Génie climatique »** qui couvre FED et GCB (recommandée) | même section, libellé « BTS FED / GCB » puis « BTS GCB » ; groupes S8-A et S8-B rebaptisés selon les connaissances GCB ; S8-C et S8-D marqués « FED seulement » puis archivés ; nouveaux modules GCB (C17, eau sanitaire…) ajoutés comme une matière ordinaire | pas de redirection ; les 54 adresses déjà indexées gardent leur historique Google ; changement surtout de libellés (`state.js`, `btsFed.js`, titres et méta) | le mot « fed » reste dans les adresses `/bts-fed` et `/module/fed-bts-…` |
| **B. Une section `/bts-gcb` neuve** | nouvelle matière `gcb`, nouvelle section, redirections 301 de `/bts-fed/…` et des modules gardés | adresses propres, « BTS GCB » dans l'URL | environ 20 fichiers (`app.js`, `prerender.js`, `generate-sitemap.js`, `404.html`, styles…) ; perte temporaire de référencement le temps que Google suive les 301 |

**Ma recommandation : A.**

- Le mot-clé « BTS GCB » se travaille surtout dans les titres, les descriptions et le contenu, plus que dans l'adresse.
- La page `/bts-fed` (TD Revit) est **fermée au public** aujourd'hui, donc son adresse n'a pas d'historique à protéger.
- Si un jour il faut des adresses propres, B reste possible ensuite.

---

## 8. Décisions

### Réponses de Dylan (10/12/2026)

1. **Un seul utilisateur** : Dylan seul se sert du module devoirs. La section 5 suffit ; les règles Firestore et le compte enseignant unique ne changent pas.
2. **Pas de numérotation pour les chapitres GCB : le nom suffit.**
   - L'identifiant interne d'un chapitre GCB est tiré de son nom (`gcb-chauffage`, `gcb-froid-pac`…). Il reste permanent, mais il n'est jamais affiché.
   - Les écrans, le tableau des notes et le rapport montrent le **titre du chapitre**, sans numéro.
   - Pour les nouveaux DS, le tag suit la même idée : « DS GCB · Chauffage », au lieu d'un numéro.
3. **Partie publique renommée « Génie climatique »**, fait le jour même (commits 86d06df et db28722). C'est l'option A de la section 7, poussée plus loin à la demande de Dylan :
   - le site reste général : **aucun nom de diplôme** (BTS FED, BTS GCB), aucun « GCF » ni code S8 affiché, y compris dans les textes des 54 modules ;
   - un renvoi à un autre module cite son titre ;
   - les adresses `/bts-fed` et `/module/fed-bts-…` restent.
4. **Données des étudiants FED : Dylan veut pouvoir les supprimer au fur et à mesure, quand il le souhaite.** Il n'y a donc pas de purge automatique à date fixe. Fait le jour même : en plus de « Supprimer » une note, un devoir ou les notes d'une classe, l'onglet Classes permet de **supprimer un étudiant avec ses données** et de **supprimer une classe avec toutes ses données** (fonctions `deleteStudent`, `deleteClass`). À la demande de Dylan, **toute suppression définitive se confirme en tapant « supprimer »**, suivi du nom pour une classe, un étudiant ou une note (« supprimer Xavier X. ») : plus aucune suppression sur un simple « OK ».

### Questions posées dans l'audit (pour mémoire)

1. **D'autres enseignants utiliseront-ils le module devoirs ?** La répartition GCB confie plusieurs chapitres à d'autres collègues, dont le bilan thermique, qui est le plus fourni de la banque.
   - Si **non**, la section 5 suffit.
   - Si **oui**, c'est **le seul vrai chantier d'architecture** du passage : comptes enseignants, classes et banque partagées ou cloisonnées, règles Firestore à revoir. Il vaut mieux le savoir avant l'été 2027.
2. **Quelle numérotation GCB fait foi ?** Celle de la répartition (1 à 19), ou un dossier de cours à vous, comme cours/Dylan aujourd'hui ? Il en faut une seule, et elle doit être définitive avant de créer les identifiants `gcb-…`, qui sont permanents.
3. **La partie publique** : option A ou B (section 7).
4. **Les données FED après l'été 2028** : archive en lecture seule, ou suppression des copies et des notes nominatives au bout d'un délai. C'est une question de RGPD : les données des étudiants ne se gardent pas sans limite.

---

## 9. Ordre de marche proposé

| Quand | Quoi | Pourquoi à ce moment |
|---|---|---|
| **Dès que possible** | versionner `production/` du dépôt BTS FED ; réunir les chemins absolus (6.5) ; écrire `audit-filiere.js` (6.6) | préalables sans risque, utiles même sans GCB |
| Répartition GCB validée | générer `correspondance.json` (6.1) ; trancher les décisions 1 et 2 | tout le reste en découle |
| Printemps 2027 | Spark : `PROGRAMMES` et programme de la classe (section 5) ; gabarit Typst paramétré et remplacement des 37 en-têtes (6.3) ; skills découpés (6.4) | prêt avant la rentrée, avec une marge pour un essai |
| Juin 2027 | créer la classe GCB de test ; un entraînement GCB sur un chapitre qui reprend des chapitres FED ; partie publique (section 7) | vérifier en conditions réelles avant les étudiants |
| Rentrée 2027 | classe « BTS GCB 1 » (programme `gcb`) ; « BTS FED 2 » inchangée | cohabitation |
| Été 2028 | FED en archive (décision 4) ; programme par défaut GCB | fin du FED |

---

## 10. En une phrase

Le site n'est pas à refaire. Il lui manque **une notion (le programme, portée par la classe)** et **une source (la table de correspondance)**. Le reste est soit déjà générique, soit un remplacement mécanique qu'un script fait mieux qu'une main, à condition de versionner `production/` d'abord.
