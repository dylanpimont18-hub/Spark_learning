# Dossiers type examen dans les devoirs en ligne (2026-12-17)

## Intention

Après le devoir FED1 du 17/12, Dylan juge les exercices de la banque **trop simples** : un
exercice en ligne pose une seule question sur des données toutes prêtes, alors que l'épreuve
U41 du BTS FED part d'un **bâtiment réel**, d'une problématique et de **documents techniques**
(DT), puis enchaîne 3 à 8 questions liées (Q1.1 → Q1.4) où il faut chercher la bonne donnée
dans un tableau et réutiliser ses propres résultats. Objectif : **préparer au BTS** ; « les TD
doivent être de qualité et les contrôles doivent être de qualité également ».

Exemple de référence : U41 2024, partie 1, musée des Beaux-Arts de Dijon (déperditions,
puissance à installer, ratio de relance comparé au tableau D.10a, recalcul de Up avec l'isolant
réellement posé) — `BTS FED/annales/exercices/05-bilan-thermique/`.

## Décisions de Dylan

- **Format B, « dossier commun »** : un contexte et ses DT affichés en tête, puis des questions
  liées, tirées ensemble ; **valeurs différentes d'un étudiant à l'autre** ; correction comme
  aujourd'hui, avec **report d'erreur**.
- **Nouveaux exercices type examen** : on ajoute des dossiers ; les 644 exercices courts
  restent tels quels.
- **Place dans un devoir : option réglable**. À la création d'une évaluation, l'enseignant
  choisit « Dossier d'examen : aucun / 1 ». Chaque étudiant reçoit un dossier tiré parmi ceux
  des chapitres du devoir ; le dossier **compte comme ses N questions** (autant que N exercices
  courts) ; l'enseignant ajoute le nombre d'exercices courts qu'il veut.
- Écartés : un nouveau type « étude de cas » plus lourd (A) ; des exercices simplement plus
  longs sans enchaînement (C) ; des dossiers mélangés aux exercices au hasard (copies non
  comparables) ; un devoir 100 % examen (dossiers trop longs à écrire pour commencer).

## Conception (choix laissés à Claude, annoncés à Dylan)

- **Banque** : un dossier est **un seul exercice** `type: "dossier"` : `contexte` (texte de
  mise en situation + problématique), `documents` (DT : titre + tableau HTML/KaTeX, image en
  `medias` si un schéma est indispensable), `parametres` et `donnees` **communs**, puis
  `questions` : `[{ type: "calcul" | "redige" | "mixte", enonce, resultat, unite, etapes,
  elements, poids }]`. Un seul tirage de valeurs pour tout le dossier : les questions restent
  cohérentes entre elles. `difficulte: 3`. Les lectures de diagramme sont données dans un DT
  (jamais de diagramme papier dans un dossier).
- **Moteur** (`js/devoir/devoirEngine.js`, copié dans `functions/vendor/`) : `valider` (chaque
  question se calcule sur toutes les combinaisons contrôlées, contexte et DT non vides),
  `instancier`, et un assemblage proche de `assemblerQuestionsCours` : **une attribution**, des
  blocs `q1…qN` (« Réponse à la question N », bloc unique de démarche + résultat pour un calcul,
  bloc long pour une rédaction), des critères préfixés « Q1 — », un corrigé par question
  (étapes + résultat ou réponse modèle). Le maximum du dossier vaut **N × 100** : il pèse N
  exercices dans `noteSur20Ponderee` (rien à changer dans la formule).
- **Séance** : `createSession` accepte `dossiers: { ids, nb: 1 }` (liste figée comme
  `session.cours`) ; `exercices_par_etudiant` peut alors valoir 0. `demarrerCopie` tire le
  dossier (jamais vus d'abord, historique `devoir_historique`) et le place **juste après les
  questions de cours**. Aucun dossier actif sur les chapitres du devoir : option grisée, avec
  le nombre disponible affiché (« 3 dossiers sur ces chapitres »).
- **Anti-triche et remplacement** : même règle qu'un exercice : une sortie notée ou un
  remplacement tire **un autre dossier** (sinon le même avec d'autres valeurs).
- **Écran de l'étudiant** : onglet « Dossier — <titre> ». Contexte et DT en tête, puis **chaque
  question suivie de sa zone de réponse** (aujourd'hui l'énoncé puis tous les blocs ; à
  entrelacer pour un dossier seulement). Surligneur et palette « Formules » inchangés.
- **IA** : une consigne de partie ajoutée au message quand l'attribution est un dossier
  (`CONSIGNE_DOSSIER`) : chaque critère se cherche dans la réponse à sa question ; **report
  d'erreur** : un résultat faux d'une question précédente, réutilisé avec une méthode juste,
  ne fait pas perdre les points des questions suivantes (pas de double pénalité) ; une donnée
  mal choisie dans un DT est une erreur de la question où elle est lue.
- **Panneau** : création d'évaluation (choix du dossier + nombre disponible), relecture et
  rapport PDF titrés « Dossier — <titre> », critères par question ; la banque liste les
  dossiers à part (filtre « Dossiers d'examen »), jamais dans la liste des exercices courts.
- **Entraînement** : l'enseignant peut ajouter des dossiers à la liste d'un entraînement ; ils
  passent après les exercices faciles et moyens ; le corrigé détaillé s'affiche question par
  question après le rendu. **Rangs** : les dossiers n'y comptent pas (rangs éteints de toute
  façon).
- **Contenu** (dépôt privé BTS FED, `production/devoirs-en-ligne/chapitre-NN-dossiers.js`,
  écrit avec un `dossier({…})` de `_commun.js`) : **3 dossiers par chapitre**, 3 à 5 questions
  chacun, niveau U41.
  - Chapitres avec annales (01, 04, 05, 07, 08, 10a, 10b, 15, 16) : un dossier repris d'un
    sujet réel (énoncé et DT fidèles, **le corrigé officiel fait foi**), deux autres
    construits sur le même modèle (autre bâtiment, mêmes savoirs).
  - Chapitres sans annales U41 (02, 03, 06, 09, 10c, 12, 13) : trois dossiers dans le style
    de l'examen, à partir du fascicule (`Desktop/cours/Dylan`).
  - Contrôles : `verifier-corriges.js` et `scripts/devoir-verifier-lot.js` étendus au type
    dossier (KaTeX, décimales françaises, chiffres présents dans l'énoncé ou les DT).
  - **Un chapitre pilote d'abord, relu par Dylan**, puis les autres.
- **Tests** : moteur (`node scripts/test-devoir-engine.js` : validation, tirage commun, barème,
  poids N × 100), fonctions sur émulateurs (tirage avec dossier, remplacement, note), IA
  (`test-devoir-ia.js` : consigne présente pour un dossier seulement), bout en bout
  (`DEVOIR_E2E_SEULE=dossier` : création avec dossier, onglet, questions entrelacées, rendu,
  relecture). Cache : incrémenter `?v=` (la branche rangs, non fusionnée, prendra la version
  suivante si elle passe après).

## Précisions après relecture (choix de Claude, à vérifier par Dylan)

- **Toujours 4 questions par dossier** (comme le sujet de Dijon) : un dossier vaut donc toujours
  400 points, soit 4 exercices courts, et deux copies d'un même devoir restent comparables.
  Les `poids` des questions sont ramenés à ce total. Exemple : cours + dossier + 2 exercices →
  le dossier fait 2/3 des 16 points d'exercices ; cours + dossier seul → le dossier fait 16/20.
  La part « cours » reste 4/20 ; la formule de `noteSur20Ponderee` ne change pas.
- **Correction par l'IA seule**, comme aujourd'hui : le moteur ne compare aucun résultat
  automatiquement (tous les critères sont des « éléments » jugés par l'IA), donc rien ne
  pénalise d'office une erreur reportée.
- **Corrigé enchaîné sur les valeurs exactes** : le résultat de Q2 est calculé avec le Q1 juste
  du corrigé ; c'est la consigne de l'IA qui accepte un résultat cohérent avec une valeur
  amont fausse de l'étudiant.
- **Barème d'une question de calcul** : les critères du bloc unique (formule, calcul, résultat,
  unités) pour chaque question ; **un seul critère « Choix des données » pour tout le
  dossier** (les passages surlignés sont ceux de l'onglet entier).
- **Format** : un dossier suit le format « bloc réponse unique » des évaluations actuelles (un
  bloc par question) ; il n'entre ni dans les séances TD (Revit) ni dans les anciennes
  séances à quatre blocs.
- **Durée** : chaque dossier porte une durée indicative (`duree_estimee`, en minutes), rappelée
  à la création du devoir à côté de la durée choisie ; l'enseignant reste maître de la durée.
- **Pénurie** : même règle que les exercices : jamais vus d'abord, puis un dossier déjà vu avec
  d'autres valeurs (au premier tirage comme au remplacement) ; le quota de remplacements de la
  séance est commun aux exercices et au dossier.

## Hors périmètre

Plusieurs dossiers par devoir ; dossier imposé à toute la classe (un seul tiré pour tous) ;
devoir 100 % examen ; réécriture des exercices courts ; TD Revit (rubrique TD) ; rangs.
