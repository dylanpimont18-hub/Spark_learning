# Entraînement : corrigé détaillé après le rendu, tableau des notes, écarts avec le corrigé — conception

Date : 2026-12-10. Suite de `2026-12-08-entrainement-td-design.md` (entraînement en continu dans
l'espace TD). Module devoir (`js/devoir/`, `functions/src/`, `devoir.html`) et banque d'exercices
(dépôt privé BTS FED, `production/devoirs-en-ligne/`).

## 1. Intention

Dylan (2026-12-10) veut un **espace de travail en continu** : il ouvre le chapitre qu'il vient de
traiter en cours (par exemple le bilan thermique), l'entraînement reste ouvert toute l'année,
l'étudiant y travaille quand il veut, au lycée ou chez lui, avant comme après le contrôle « pour
remonter la moyenne ». Chaque exercice reçoit une note de l'enseignant ; ce que Dylan fait de
ces notes (moyenne de quelques exercices, etc.) reste son affaire.

Le point nouveau : **l'étudiant apprend de sa correction**. Dès qu'il a rendu un exercice, il
voit **le corrigé détaillé de sa variante** (formules, conversions, unités, étapes) à côté de sa
propre réponse, et compare lui-même « où ça pose problème ». Il ne voit **ni note, ni liste de
ses erreurs** : la note, c'est l'enseignant qui la donne ensuite, avec l'aide de la
pré-correction, qui lui liste **les écarts entre la copie et le corrigé** (« l'étudiant a écrit
A, il fallait A + B, il manque B »).

## 2. Objectifs, non-objectifs, anti-objectifs

**Objectifs**
- Après « Rendre l'exercice » : écran de comparaison « Votre réponse » / « Corrigé détaillé »,
  sans note ; puis « Exercice suivant ».
- L'étudiant peut **revoir** les corrigés de tous ses exercices rendus (depuis n'importe quel
  poste, avec le code de la classe et son nom), y compris après la fermeture de l'entraînement.
- Chaque exercice de la liste d'un entraînement a un **numéro fixe** (Ex. 1, Ex. 2…) partagé par
  l'enseignant et l'étudiant.
- Côté enseignant : **tableau des notes** de l'entraînement (une ligne par étudiant, une colonne
  par exercice numéroté, la note dans la case), légende numéro → titre. Le tableau reste sur le site : **pas d'export** (décision de Dylan,
  2026-12-10 ; un envoi vers Pronote pourra être étudié plus tard).
- Pré-correction : liste structurée des **écarts avec le corrigé** (dans la copie / attendu /
  ce qui manque), visible de l'enseignant seul.
- **Corrigés détaillés** pour toute la banque (644 exercices) : étapes de calcul complètes,
  réponse rédigée modèle pour les questions rédigées et mixtes.

**Non-objectifs**
- Le téléphone (décision de Dylan : « oublie »). La page reste utilisable, sans plus.
- Une note agrégée calculée par le site, l'export Pronote de l'entraînement.
- Refaire un exercice déjà fait.

**Anti-objectifs**
- Montrer le corrigé **avant** le rendu, ou la note à l'étudiant.
- Montrer à l'étudiant la liste de ses erreurs (étiquettes, gravité, critères perdus).
- Casser les évaluations, les TD Revit, ou les copies d'entraînement déjà en base.

## 3. Approches

1. **Enrichir le corrigé existant de la banque** (retenue, choix de Dylan du 2026-12-10) : un
   seul corrigé par exercice, écrit une fois avec des gabarits de valeurs ; l'étudiant le lit
   avec ses valeurs ; la pré-correction et la relecture s'appuient sur la même version complète.
2. Un second corrigé « pour l'étudiant » à côté de l'actuel : deux textes à maintenir, l'IA
   corrige avec la version courte. Écartée.
3. Un corrigé rédigé par l'IA pour chaque copie : non relu, coûteux. Écartée.

## 4. Ce qui est décidé

### Serveur (`functions/src/`)
- `nextTrainingExercise` : la copie créée porte `numero` = rang de l'exercice dans la liste figée
  de l'entraînement (`exercice_ids`, 1 à N) ; renvoyé aussi dans la réponse.
- Nouvelle fonction appelable `getTrainingCorrection({ session_id, etudiant_id, copie_id? })` :
  - même identification que `nextTrainingExercise` (séance d'entraînement, étudiant de la
    classe) ;
  - sans `copie_id` : la liste des exercices **rendus** de l'étudiant (`copie_id`, `numero`,
    `rang`, `titre`, `rendue_a`) ;
  - avec `copie_id` : la copie doit appartenir à cet étudiant et à cet entraînement, et être
    **rendue** (`rendue`, `rendue_auto`) ; renvoie, pour chaque exercice non écarté de la copie,
    l'énoncé de sa variante, ses blocs, **sa réponse**, et le corrigé : résultat attendu et unité,
    étapes, réponse rédigée modèle, éléments attendus (intitulé et texte, **sans les points**).
    Jamais de barème, de note, de fiche de correction ni d'erreurs relevées.
  - Copie en cours, verrouillée, ou d'un autre étudiant : refusée.
- `joinTdSpace` : les entraînements **fermés** où l'étudiant a au moins un exercice rendu
  apparaissent aussi (statut `terminee`), pour revoir les corrigés ; `ligneEspace` donne le nombre
  d'exercices rendus.
- Pré-correction (`ia.ts`) : nouveau champ de sortie `ecarts_corrige` (évaluations et
  entraînements, pas les TD Revit) : `[{ critere_id, dans_la_copie, attendu, manque }]`, une
  entrée par critère où la copie s'écarte du corrigé, liste vide si elle est conforme ; règle
  ajoutée au prompt des évaluations ; version du prompt relevée.

### Étudiant (`devoir.html`)
- Écran de fin d'exercice d'entraînement : « Exercice rendu », puis la comparaison (énoncé
  repliable, « Votre réponse » rendue comme dans la correction, avec les équations ; « Corrigé
  détaillé » : étapes numérotées, résultat encadré, réponse rédigée modèle, éléments attendus).
  Aide : « Comparez votre démarche au corrigé : formule, conversions, unités, résultat. Votre
  enseignant notera l'exercice. » Boutons « Exercice suivant » et « Retour à la liste ».
- Liste de l'espace TD : bouton « Mes corrigés (N) » sur chaque entraînement ayant des rendus ;
  écran « Mes corrigés » (un exercice par ligne : « Exercice 12 — titre », date) → comparaison.
- Onglet de l'exercice : « Exercice <numéro> » (numéro fixe ; le rang à défaut, copies
  anciennes).

### Enseignant (panneau admin, sous-onglet TD → entraînement)
- Suivi de l'entraînement : deux vues, « Suivi » (tableau actuel) et **« Notes »** : ligne par
  étudiant, colonne par exercice numéroté (ordre de la liste figée), case = note validée sur 20,
  « à relire » si rendu non validé, « en cours », « écarté » (exercice remplacé par
  l'anti-triche), vide sinon ; colonnes « Faits » et « Moyenne » (des notes validées, à titre
  indicatif). Légende numéro → titre. Clic sur une case notée ou à relire → relecture de la copie.
- Relecture : bloc « Écarts avec le corrigé » (dans la copie / attendu / ce qui manque).

### Banque
- `corrige.etapes` détaillées (au moins quatre étapes) pour tous les calculs ; `reponse_modele`
  pour toutes les questions rédigées et mixtes ; règles dans
  `production/devoirs-en-ligne/CORRIGES-DETAILLES.md` ; contrôle par `verifier-corriges.js`
  (KaTeX, gabarits, nombre d'étapes) et `scripts/devoir-verifier-lot.js` (garde-fou) ;
  import en production par `importer.js --remplacer-liste`.
- Les copies déjà tirées gardent leur corrigé d'origine (partie privée figée au tirage).

## 5. Choix laissés au constructeur (pris par Claude)
- Identification de `getTrainingCorrection` : celle de l'espace TD (code de classe + nom), sans
  lien au poste, pour revoir ses corrigés depuis n'importe quel poste (cohérent avec le
  changement de poste libre décidé le 2026-12-08).
- Moyenne indicative dans le tableau des notes.
- Les consignes de pré-correction modifiées par l'enseignant (sous-onglet « Pré-correction »)
  restent les siennes : le schéma de sortie impose quand même `ecarts_corrige`.
  Depuis le 2026-12-10, la page « Pré-correction » signale (`perime`) des consignes personnelles
  écrites sur un texte d'origine plus ancien : sans la règle 17, les écarts arrivent souvent vides.
- Un entraînement fermé reste dans la liste de l'étudiant (« Fermé », « Mes corrigés (N) ») s'il
  y a rendu au moins un exercice : la fermeture ne lui retire pas ses corrigés.
- Arrondi d'affichage du moteur (`DevoirEngine.formaterNombre`) : la moitié s'éloigne de zéro
  (9,45 → 9,5), comme sur le papier. Avant, `toFixed` affichait 9,4, ce qui contredisait le
  corrigé Typst. La valeur exacte (`valeur`) et la tolérance de notation ne changent pas.
- Passe de consolidation de la banque : `verifier-corriges.js --chiffres` liste les nombres
  d'une réponse modèle introuvables dans l'énoncé en ligne et le corrigé. Chacun est relu : soit
  il découle de l'énoncé (gardé), soit l'étudiant ne peut pas le retrouver (reformulé). Les
  plages de paramètres qui rendaient l'énoncé faux pour certaines variantes sont resserrées.
