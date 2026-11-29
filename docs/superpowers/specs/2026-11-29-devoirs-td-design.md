# Espace Devoirs — rubrique « TD » (TD Revit notés, corrigés en semi-automatique)

2026-11-29 · Dylan · statut : **validé** (2026-11-29)

## 1. Intention

Dylan enseigne Revit (et plus tard ArchiWIZARD) aux BTS FED. Il veut que les étudiants **travaillent
en continu toute l'année**, avec une **suite de petites notes** (petits coefficients, fixés plus tard),
sous forme de TD de 3 h, par exemple chaque mardi.

Deux objectifs priment :

1. **L'étudiant est quasi autonome** : il ouvre le TD, travaille dans Revit, répond sur Spark Learning.
2. **Dylan gagne du temps de correction** : la machine prépare la correction, il ne fait que valider.

Il existe déjà un module de devoir en classe (contrôles : `js/devoir/`, `functions/`,
`docs/evaluation/CAHIER-DES-CHARGES.md`) avec pré-correction IA et validation par l'enseignant.
On le prolonge : **un seul espace « Devoirs », deux rubriques** — **Évaluations** (les contrôles,
l'existant) et **TD** (le nouveau).

## 2. Décisions de Dylan

| Sujet | Décision |
| --- | --- |
| Organisation | Un espace Devoirs, rubriques **Évaluations** (contrôles) et **TD** |
| Contenu de départ | `Desktop/Enseignement/BTS FED/projets/td-revit/serie-erp-w` (10 TD Revit CVC, projet « ERP W ») |
| Ce que voit l'étudiant | Le sujet (découpé possible) et un endroit de réponses : valeurs, commentaires, remarques, captures d'écran |
| Ce qui n'est pas sur le site | Les maquettes `.rvt` et familles : elles restent au lycée |
| Ce que rend l'étudiant | **Aucun `.rvt`** : seulement ses réponses et ses captures d'écran |
| Auto-évaluation | **Aucune** sur Spark Learning : c'est une **évaluation** par l'enseignant |
| Minuteur | Démarre **quand l'étudiant clique sur le TD** ; 3 h à chaque fois |
| Calendrier | Réparti sur l'année (ex. tous les mardis) |
| Justifications | Comme au contrôle : l'étudiant justifie ses réponses |
| Retour | **Rien de visible avant la validation** par l'enseignant (ni juste/faux, ni note, ni corrigé) |
| Erreurs | **Une même erreur n'est pénalisée qu'une fois** |
| Triche | Pas un sujet (étudiants adultes) : aucun anti-triche en TD |
| Notes | Petites notes par TD ; coefficients décidés plus tard par Dylan |

## 3. Objectifs, non-objectifs, anti-objectifs

**Objectifs**
- Publier les 10 TD de la série ERP-W en rubrique TD, extraits des sources Typst sans ressaisie.
- Un étudiant démarre seul un TD ouvert, compose 3 h, rend (ou est rendu automatiquement).
- La correction de chaque copie arrive **pré-remplie** : l'enseignant relit d'abord ce qui est douteux.
- Note sur 20 par TD, visible dans le suivi par étudiant à côté des évaluations.

**Non-objectifs (pour cette version)**
- Les TD ArchiWIZARD (le mode TD doit rester indépendant du logiciel, mais aucun contenu ArchiWIZARD n'est produit ici).
- Les coefficients et la moyenne annuelle.
- Le dépôt ou l'analyse de fichiers `.rvt` / `.awz`.
- L'auto-évaluation « Je sais… », la lucidité et l'oral final de `GRILLE-EVALUATION.md` (ces parties du
  cahier des charges de la série ne sont plus portées par Spark Learning).
- L'anti-triche (perte de focus, collage bloqué), le mode entraînement.

**Anti-objectifs (échec même si ça « marche »)**
- Dylan passe autant de temps qu'avant à corriger (ex. : il doit relire les 60 trous de chaque copie).
- Un étudiant voit un indice de justesse avant validation.
- Une erreur de lecture en partie A fait perdre des points sur tout le reste du TD.
- La rubrique TD casse ou ralentit les évaluations existantes (les 113 tests doivent rester verts).
- Une correction faite dans le Typst oblige à ressaisir le sujet à la main sur le site.

## 4. Contraintes

- Règles du dépôt (`CLAUDE.md`) : front vanilla JS sans build dans `js/devoir/` ; serveur dans `functions/`
  (TypeScript, codebase `devoir`) ; couleurs par variables CSS ; cache-busting `?v=N`.
- Le serveur décide de tout ce qui compte (heure de début/fin, rendu, notes), comme dans le module existant.
- La clé Anthropic reste côté serveur ; la pré-correction ne part que sur demande de l'enseignant.
- Données conservées une année scolaire (même règle que les évaluations).
- Classe d'environ 11 étudiants ; 10 TD ; ≈ 460 trous, ≈ 94 zones de réponse libre, quelques captures par TD.

## 5. Approches envisagées

| Approche | Pour | Contre |
| --- | --- | --- |
| **A. Mode TD dans le module devoir** *(retenue)* | Un seul circuit de correction, un seul suivi par étudiant ; réutilise classes, brouillon, IA, validation, publication | Touche un module en production : tests à garder verts |
| B. Module TD séparé | Aucun risque pour les évaluations | ~80 % recopiés ; deux panneaux, deux suivis, alors qu'on veut une série de notes continue |
| C. Zone de réponse sous chaque TD de `/bts-fed` | Le plus rapide | Page publique indexée, sans classe ni correction : revient à faire B en moins bien |

Dylan a retenu A, avec deux rubriques bien séparées dans l'interface (Évaluations / TD).

## 6. Ce qui se construit

### 6.1 Côté étudiant

1. Entrée par le **code fixe de la classe** (décision de Dylan) : `BTS1` ou `BTS2`, le même toute
   l'année, sans distinction de casse. Puis le nom dans la liste de la classe.
2. Rubrique TD : la liste des TD **ouverts par l'enseignant** pour sa classe, avec l'état de chacun
   (à faire / en cours, temps restant / rendu / corrigé).
3. Bouton **« Commencer le TD »** avec confirmation (« Vous aurez 3 h, le minuteur ne s'arrête pas »).
   Le serveur fixe début et fin de **cette copie**.
4. Écran de composition : sommaire des parties (A, B, C… puis Exercices), sujet de la partie avec ses
   images, et **dans le fil du sujet** :
   - un champ court à la place de chaque trou ;
   - une zone de texte à la place de chaque bloc de lignes vides ;
   - un champ **justification** par étape (voir 6.4) ;
   - une zone **capture** là où le sujet en demande une (dépôt d'image, aperçu, remplacer/supprimer).
5. Brouillon enregistré au fil de l'eau ; fermer la page ne met pas le minuteur en pause ; la copie se
   rouvre là où elle en était.
6. Rendu anticipé possible ; à l'heure de fin, rendu automatique de ce qui est enregistré.
7. Après publication par l'enseignant : note, commentaires, erreurs relevées et corrigé du TD. Rien avant.

### 6.2 Côté enseignant

- Panneau admin, onglet Devoirs : sous-onglets existants + une rubrique **TD** où l'on voit les 10 TD
  importés, on règle pour chacun **ouvert / fermé**, la **durée** (3 h par défaut) et éventuellement une date limite.
- Suivi : par TD, qui n'a pas commencé / est en cours / a rendu ; par étudiant, la suite de ses notes de TD
  à côté de ses évaluations.
- Correction (voir 6.5), puis publication du retour.

### 6.3 Contenu : des sources Typst vers le site

Un script de publication (dans l'esprit de `scripts/build-bts-fed.js`) lit les `TD*-contenu.typ` de la série
et produit, pour chaque TD, un sujet découpé en parties :

- Les macros de structure deviennent du HTML : `#etape`, `#pas`, `#capture` (image d'illustration),
  `#controle`, `#astuce`, `#piege`, `#menu`, `#tab`, `#table`, `#grid`, `#boite-*`, `#objectifs`,
  `#glossaire`, `#si-ca-bloque`.
- `#T("réponse")` devient un **champ** ; la réponse attendue va dans le corrigé, **jamais** dans ce que
  reçoit le navigateur de l'étudiant.
- `#lignes-vides(…)` devient une **zone de réponse libre** ; la réponse attendue est lue dans le
  `*-corrige.typ` / `GRILLE-EVALUATION.md` (tableaux « Réponses attendues »).
- `#autoevaluation`, `#carte-fichiers`, `#chaine-erpw` (fichiers et maquettes) sont **retirés**.
- Les images `assets/td*.png` sont copiées vers les médias du site.
- Les **demandes de capture** sont une nouveauté : une nouvelle marque dans le Typst (ex. `#ecran[…]`)
  ou une liste à côté, posée **aux points de contrôle de fin de partie** et à la partie « Modification ».
  Claude propose la liste TD par TD, **Dylan la valide** avant publication.
- Relancer le script après une correction du Typst republie le sujet. Une copie déjà commencée garde la
  version qu'elle a reçue.

### 6.4 Justifications

Proposition (choix de Claude, à confirmer) : **une justification par étape**, pas par trou. Le TD 1 compte
60 trous ; justifier chacun coûterait plus que le travail dans Revit. Exemple : « Étape 8 : 3,60 / 7,20 / sud —
lu sur les têtes de niveaux de la coupe A-A ». Les tableaux d'exercice qui ont déjà une colonne « Où ? »
gardent cette colonne comme justification.

### 6.5 Correction : faire gagner du temps

Pipeline, lancé par l'enseignant sur un TD (toutes les copies rendues) :

1. **Trous à réponse courte** : comparaison automatique, sans IA (nombres : virgule ou point acceptés,
   tolérance ; textes : casse, accents, espaces, synonymes listés). Résultat : juste / faux / **à voir**.
2. **Zones libres, justifications, captures** : pré-correction IA (même proxy serveur que les évaluations).
   L'IA reçoit le sujet de l'étape, la réponse attendue, la réponse et la justification de l'étudiant, et
   les images déposées. Elle propose points + commentaire + **niveau de confiance**.
3. **Une erreur, une pénalité** : l'IA nomme chaque erreur (étiquette, comme le suivi des erreurs
   récurrentes existant) et la rattache aux réponses touchées :
   - *erreur répétée* (même confusion à plusieurs endroits) → pénalisée une fois ;
   - *erreur reportée* (valeur fausse lue en A, réutilisée correctement en B) → B n'est pas pénalisée.
   Le corrigé de chaque TD déclare les **dépendances** entre trous (quelle valeur sert à quel calcul)
   pour que ce soit vérifiable, pas seulement deviné.
4. **Écran de validation trié** : d'abord ce qui est « à voir » ou peu sûr, ensuite le reste replié avec
   « tout valider ». L'enseignant voit les erreurs regroupées et peut défaire un regroupement.
5. Note sur 20 arrondie au 0,5, comme les évaluations. Publication par l'enseignant.

Barème par défaut (choix de Claude, réglable par TD) : chaque étape notée vaut ses trous + sa
justification (+ sa capture si demandée) ; les exercices « bonus » du sujet comptent en bonus plafonné.

### 6.6 Données et stockage

- Nouvelles données, séparées des évaluations : sujets de TD (avec corrigé côté serveur seulement),
  ouverture par classe, copies de TD (début/fin propres à la copie, réponses, justifications, captures),
  corrections. Les règles Firestore suivent le modèle existant (l'étudiant n'écrit que sa copie, via les
  Cloud Functions).
- Captures : **Firebase Storage** (nouveau dans le projet), images seulement, réduites dans le navigateur
  avant envoi (≈ 1 600 px de large), quelques Mo maximum ; supprimées avec la copie en fin d'année.

## 7. Ce qui est laissé au constructeur

- Le modèle de données exact (collections, champs) et le découpage des Cloud Functions.
- La technique d'extraction du Typst (analyse des macros par script, ou export HTML de Typst s'il suffit),
  tant que le corrigé ne fuit pas vers le navigateur de l'étudiant.
- Les seuils de tolérance et de confiance, le format exact des dépendances entre trous.
- Le libellé des écrans, dans le style épuré des évaluations (vouvoiement, comme les énoncés).

## 8. Choix faits par Claude (à vérifier en lisant)

- Pas d'ordre imposé entre TD : l'enseignant ouvre ceux qu'il veut, l'étudiant commence celui qu'il veut parmi eux.
- Le sujet n'est visible qu'après « Commencer » (sinon le minuteur ne mesure plus rien).
- Une seule tentative par TD ; l'enseignant peut, comme en évaluation, **prolonger** une copie ou la
  **libérer** (panne, absence) pour qu'elle reparte.
- Code des TD = code fixe de la classe (`BTS1`, `BTS2`), saisi dans la fiche de la classe ; il ne
  remplace pas les codes aléatoires des évaluations. Un nom n'est pas « pris » à l'échelle de la classe :
  c'est chaque copie de TD qui se lie au poste qui l'a commencée. Mode Dys repris tel quel.
- Le sujet est extrait par l'**export HTML de Typst 0.15** (essai concluant sur le TD 1 le 2026-11-29 :
  textes, tableaux et images sortent ; seules les mises en page `grid` sont aplaties).
- Une « attribution » de copie = **une partie** du TD (A, B… puis chaque exercice) : un appel IA par
  partie (~8 par copie), pas un par étape.
- Les captures passent par une Cloud Function (dépôt contrôlé par le serveur) ; les règles Storage
  n'autorisent aucune écriture cliente côté étudiant.
- Le retour publié est reconsultable depuis le poste où l'étudiant a composé ; ailleurs, l'enseignant
  libère le nom (comme en évaluation).
- Une copie commencée garde la version du sujet qu'elle a reçue, même si le TD est republié.
- Exercices « bonus » des sujets : comptés en bonus plafonné à la note de 20.

## 9. Points tranchés (Dylan a délégué : « fais ce qui te semble le plus intéressant »)

1. **Une justification par étape** (6.4), pas par trou.
2. **Après publication**, l'étudiant voit sa note, les commentaires, les erreurs relevées **et le corrigé
   du TD** (`*-corrige.pdf` de la série, et les vidéos de correction quand elles existeront). Le corrigé
   reste inaccessible tant que la copie n'est pas publiée.
