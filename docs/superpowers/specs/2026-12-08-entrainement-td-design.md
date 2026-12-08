# Entraînement en continu dans l'espace TD — conception

Date : 2026-12-08. Module devoir (`js/devoir/`, `functions/src/`, `devoir.html`).

## 1. Intention

**Le problème vécu (Dylan, 2026-12-08)** : lors d'un devoir noté à temps fixe, deux étudiants ont
fini très vite, un autre n'a pas eu le temps de finir, et tous ont été notés de la même manière.
La note a mesuré la vitesse autant que la compétence.

**La cible à terme (vision de Dylan, hors de cette étape)** : chaque étudiant fait, à son
rythme, tous les exercices faciles et moyens d'un chapitre, chacun noté (évaluation continue) ;
le jour du devoir, on n'évalue que des éléments difficiles. Le passage de l'évaluation au rythme
de chacun, la condition « avoir tout fait », la règle de fin de chapitre et le calcul de la note
d'entraînement restent ouverts.

**Cette étape (ce que l'on construit)** : un **entraînement en continu**. L'étudiant lance un
exercice, le fait, le rend ; l'enseignant reçoit la correction (pré-correction puis relecture,
comme aujourd'hui) ; l'étudiant passe au suivant, et ainsi de suite sur toute la liste
d'exercices jusqu'à ce que l'enseignant dise stop. Une fois tout corrigé, l'enseignant décidera
plus tard comment en tirer une note (moyenne, nombre de réussites…) : cette étape **garde une
note par exercice** et ne fixe aucune formule.

## 2. Objectifs, non-objectifs, anti-objectifs

**Objectifs**
- Chaque étudiant avance à son rythme, sans minuteur, un exercice à la fois.
- Exercices **faciles et moyens uniquement** (décision de Dylan : « en mode TD, uniquement des
  moyens et des faciles »).
- Ordre aléatoire propre à chaque étudiant, valeurs aléatoires (variantes du moteur).
- Chaque exercice rendu est pré-corrigé automatiquement et arrive dans la relecture de
  l'enseignant ; une note par exercice est conservée.
- L'entraînement reste ouvert jusqu'à ce que l'enseignant le ferme (plusieurs séances,
  plusieurs semaines) ; l'étudiant reprend là où il en était.

**Non-objectifs (cette étape)**
- La note agrégée d'entraînement (formule), l'évaluation « difficile », le passage de
  l'évaluation au rythme de chacun, la condition « avoir tout fait pour être évalué ».
- **Mesurer le temps passé** : explicitement refusé par Dylan (« ça ne me sert pas à grand
  chose »). Aucun champ de durée affiché ni exploité (les horodatages techniques existants des
  copies restent, ils ne sont pas présentés).
- Plusieurs essais sur un même exercice, correction immédiate visible par l'étudiant.

**Anti-objectifs (ce qui ferait échouer l'étape même si elle « marche »)**
- Pénaliser un étudiant lent : aucun minuteur, aucune limite de temps par exercice, aucune
  mise en avant de la vitesse côté enseignant.
- Obliger l'enseignant à redonner un code à chaque séance ou à rouvrir quelque chose à chaque
  heure de cours
  (ni à libérer un nom à chaque changement de poste).
- Casser les évaluations et les TD Revit existants (fonctionnement, tests, données en prod).

## 3. Contraintes

- Vanilla JS sans build côté navigateur (`devoir.html`, `js/devoir/`), Cloud Functions
  TypeScript (`functions/`), codebase `devoir`. Cache-busting `?v=N` à incrémenter.
- Banque d'exercices existante (`devoir_exercices`, champ `difficulte` 1 à 5, `chapitre`) ;
  les 16 chapitres de `DevoirEngine.CHAPITRES`.
- Moteur de tirage serveur existant (`functions/src/tirage.ts` : `construireAttribution`,
  `melanger`, aléa cryptographique) ; format « bloc de réponse unique » des nouvelles
  évaluations (`format_reponse: 'unique'`).
- Pré-correction et relecture existantes (`correction.ts`, `file.ts`, `DevoirCorrection`),
  plafond de pré-correction du jour.
- Entrée de l'espace TD existante : code fixe par classe (`classes.code_td`, `joinTdSpace`),
  nom choisi dans la liste, limiteur de tentatives partagé.
- Vouvoiement à l'écran étudiant, page enseignant sans mention de l'IA.
- `firestore.rules` : tout commit qui le touche est déployé en prod par le hook post-commit.

## 4. Approches envisagées

1. **Nouveau type de devoir dans « Évaluations »** : réutilise tirage, pré-correction,
   relecture, rapport. Défaut : code d'entrée aléatoire par devoir, mal adapté à un
   entraînement étalé sur des semaines (code à redonner, devoir ouvert en permanence).
2. **Extension de la rubrique « TD »** : profite du code fixe, du retour publié, de la liste
   par étudiant. Défaut : la rubrique est taillée pour les TD Revit (parties, captures,
   corrigé PDF, minuteur 3 h, une tentative) ; y faire entrer la banque tordrait beaucoup.
3. **Hybride (retenu)** : nouvelle entrée « Entraînement » dans l'espace TD — même code fixe
   de classe, même choix du nom — avec, derrière, des exercices de la banque tirés et
   corrigés comme dans les évaluations.

**Choix de Dylan** : l'approche 3 (« on mélange les deux, une nouvelle entrée entraînement pour
étudiants »). C'est celle qui colle le mieux à un rythme étalé dans le temps sans réécrire ni
la rubrique TD ni les évaluations.

## 5. Ce qui est décidé

### Côté enseignant
- Dans le sous-onglet **TD** du panneau, l'enseignant ouvre un **entraînement** pour une
  classe ayant un code des TD : il choisit le ou les chapitres. *(Choix de chapitre : proposé
  par Claude, non contesté.)*
- La liste d'exercices = exercices **actifs** de la banque des chapitres choisis, de
  **difficulté 1 à 3** (union des niveaux « facile » 1–2 et « moyen » 2–3 de
  `DevoirSessions.NIVEAUX`). Les exercices « sur papier » (diagramme distribué) sont exclus.
  *(Exclusion papier : choix de Claude, l'étudiant pouvant travailler sans le papier.)*
- La liste est **figée à l'ouverture** (liste d'identifiants sur la séance) : un exercice
  ajouté à la banque ensuite n'y entre pas. *(Choix de Claude : chaque étudiant d'une classe
  a la même liste à faire.)*
- L'enseignant voit, par étudiant : nombre d'exercices rendus / total, exercice en cours,
  corrections à relire. Aucune durée affichée.
- Chaque exercice rendu est **pré-corrigé automatiquement** (file du serveur), puis relu et
  validé comme aujourd'hui (`DevoirCorrection`).
- **« Stop »** = fermer l'entraînement. L'exercice en cours de chaque étudiant est alors rendu
  tel quel (même logique que `rendue_auto`), puis pré-corrigé. *(Choix de Claude.)*
- Les notes par exercice apparaissent dans le **Suivi**, dans un **bloc « Entraînement » à
  part** (comme le bloc TD aujourd'hui) : liste des exercices faits et leur note, par
  étudiant. Elles n'entrent **ni** dans la moyenne des devoirs, **ni** dans les cases et
  statistiques par chapitre (critères, démarche, erreurs fréquentes), réservées aux
  évaluations. Aucune note agrégée nouvelle. *(Choix de Claude : des exercices faciles faits
  sans limite de temps ne doivent pas tirer les moyennes d'évaluation ; la formule viendra à
  l'étape suivante.)*
- **Pas d'export Pronote** de l'entraînement dans cette étape : il n'existe pas encore de
  note unique par étudiant à exporter. *(Choix de Claude.)*
- Un exercice fait en entraînement est inscrit dans l'**historique** des exercices de
  l'étudiant (`devoir_historique`), pour qu'une évaluation suivante préfère les exercices
  jamais vus (comportement actuel de `choisirExercices`, priorité et non exclusion).
  « Pas encore fait » pour l'exercice suivant se limite à **cet entraînement** : un second
  entraînement sur le même chapitre repart de la liste complète. *(Choix de Claude.)*

### Côté étudiant
- Même entrée que les TD : code fixe de la classe, puis son nom. La liste de l'espace TD
  montre, à côté des TD Revit, une ligne **« Entraînement — chapitre(s) … »** avec
  l'avancement (« 4 exercices faits sur 17 »).
- **« Exercice suivant »** tire un exercice **qu'il n'a pas encore fait** dans la liste, au
  hasard, avec des valeurs tirées au hasard. Un seul exercice à la fois : pas de suivant tant
  que le courant n'est pas rendu, pas de saut. *(Pas de saut : choix de Claude — il rend une
  réponse partielle ou vide s'il bloque.)*
- **Aucun minuteur.** Le brouillon est enregistré comme dans les évaluations ; l'étudiant
  peut fermer la page et reprendre son exercice en cours à la séance suivante.
- Chaque exercice est fait **une seule fois** (pas de nouvel essai).
- Après rendu : « Exercice rendu » puis « Exercice suivant » ; quand la liste est épuisée :
  « Vous avez fait tous les exercices de cet entraînement. »
- L'étudiant ne voit **ni note ni correction** dans cette étape (comme un TD avant
  publication). *(Proposé par Claude, non contesté ; la publication d'un retour par exercice
  est laissée à une étape suivante.)*
- **Anti-triche réglable, désactivé par défaut** (décision de Dylan : « je ne veux pas
  forcément d'anti-triche, mais je veux pouvoir l'activer comme dans les règles de
  l'épreuve »). À l'ouverture de l'entraînement, l'enseignant dispose du même bloc « Règles de
  l'épreuve » que les évaluations (`DevoirSessions._htmlRegles`, modèles
  `DevoirAntitriche.MODELES`), prérempli sur le modèle le plus libre (sorties libres, collage
  permis) ; il peut les modifier pendant l'entraînement (action `regles`). Les règles sont
  recopiées sur chaque copie d'exercice à sa création et appliquées par `antitriche.ts` comme
  pour une évaluation (perte de focus, collage, remplacement d'exercice et verrouillage selon
  les règles choisies). *(Portée : l'entraînement seulement ; les TD Revit restent sans
  anti-triche.)*
- **Changement de poste libre** (décision de Dylan, option « code et nom suffisent ») :
  l'étudiant reprend depuis n'importe quel poste avec le code de la classe et son nom, sans
  intervention de l'enseignant ; son exercice en cours le suit (la copie est rattachée au
  nouveau poste, l'ancien la perd). Chaque changement de poste est **journalisé** et visible
  dans le suivi enseignant de l'entraînement (« a repris sur un autre poste à 10 h 42 »),
  pour repérer un camarade qui aurait pris le nom d'un autre.

## 6. Laissé au constructeur

- Modèle de données : nouveau `type` de séance (ex. `entrainement`) dans `devoir_sessions` ;
  granularité des copies — **recommandé : une copie par exercice** (id dérivé de séance +
  étudiant + rang) pour réutiliser tel quel pré-correction, relecture, validation et Suivi ;
  à défaut, une copie qui grandit, si la relecture par attribution s'y prête sans détour.
- Nouvelles fonctions appelables (ex. `nextTrainingExercise`) ou extension de `joinTdSpace`
  / `startTdCopy` ; branchement de `file.ts` (déclencher la pré-correction au rendu d'un
  exercice d'entraînement, alors qu'il écarte aujourd'hui les TD et les évaluations sans
  `pre_correction_auto`).
- Écran de relecture : regroupement par étudiant ou par exercice, filtres « à relire ».
- Garder les exclusions existantes cohérentes : `listOpenClasses`, `joinSession`,
  `DevoirSessions` (les entraînements ne s'affichent pas dans « Évaluations »), anti-triche
  (ignorer ce type), `deleteSession` / `deleteGrade` / `resetClassGrades`.
- Règles Firestore si de nouvelles collections ou de nouveaux champs lus par le client sont
  nécessaires (attention au hook de déploiement).
- Tests : moteur pur (choix du prochain exercice, filtre 1–3, liste figée) en Node ;
  parcours complet dans les émulateurs (`scripts/devoir-emulateurs.js test`), y compris
  fermeture avec un exercice en cours et reprise après rechargement.
- Mise à jour de `CODEBASE_MAP.md`, `contenu.md`, `?v=N`.
