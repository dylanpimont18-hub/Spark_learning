# Auto-évaluation en autonomie — conception (2026-11-30)

## Intention

Demande de Dylan : « un système où un étudiant puisse se faire une petite évaluation en autonomie
(petit coef pour éviter les abus) sur les TD qu'il a déjà. Le but est vraiment de valider les acquis
et de le récompenser. […] la bienveillance donc l'étudiant qui n'aime pas sa note peut retenter une
fois une évaluation. A chaque fois, les énoncés s'inspirent de ce qu'il a déjà fait mais avec des
variantes. »

Décisions de Dylan : la note est visible **après la validation de l'enseignant** (comme partout dans
le module) ; le Suivi reste **un simple suivi des notes** (le coefficient s'applique hors du site,
dans Pronote). Le reste a été laissé à notre choix (« fais de manière autonome ») : nos choix sont
marqués *(choix)*.

## Objectifs

- L'étudiant passe seul, quand il veut, une courte évaluation sur un chapitre dont le TD papier a
  été fait en classe ; les exercices viennent de la banque (`devoir_exercices`, variantes tirées),
  donc « inspirés de ce qu'il a déjà fait ».
- Note visible pour l'étudiant dès que l'enseignant valide la copie, avec les commentaires.
- Un second essai, une seule fois, sur d'autres exercices ou d'autres valeurs ; la **meilleure des
  deux notes** est retenue *(choix : bienveillance)*.
- Le Suivi affiche ces notes à part (colonne « Auto-éval. »), hors moyenne des devoirs.

## Non-objectifs

- Aucun coefficient ni moyenne pondérée sur le site.
- Pas d'anti-triche (évaluation en autonomie, éventuellement à la maison) : le petit coefficient
  limite l'enjeu.
- Pas de correction automatique sans l'enseignant ; pas de note affichée avant validation.
- Les TD de chapitre restent sur papier, non notés (décision antérieure).

## Anti-objectifs (échec même si « ça marche »)

- Une note ou un commentaire non validé visible par l'étudiant.
- Un troisième essai possible, ou un second essai avant d'avoir vu la première note.
- Un exercice « à diagramme papier » tiré pour un étudiant seul chez lui.
- Une auto-évaluation qui compte dans la moyenne des devoirs ou les statistiques par chapitre.
- Une auto-évaluation qui apparaît dans le premier écran « Évaluation » (code aléatoire) ou dans
  le tableau de bord des évaluations en classe.

## Approches envisagées

1. **Nouveau type de session `autoeval`, entrée par l'espace TD** *(retenue)* : réutilise le code
   fixe de classe et le minuteur par copie de la rubrique TD, le tirage et la correction des
   évaluations (exercices de la banque). Peu de neuf, deux chemins existants combinés.
2. Évaluation classique avec code aléatoire : impose un lancement commun par l'enseignant, contraire
   à l'autonomie.
3. Auto-évaluation corrigée automatiquement (sans validation) : écartée par Dylan.

## Conception

### Enseignant (sous-onglet TD, section « Auto-évaluations »)

- « Ouvrir une auto-évaluation » : classe (avec code des TD), chapitre (`DevoirEngine.CHAPITRES`),
  nombre d'exercices par copie (défaut 2, 1 à 5), durée par copie (défaut 45 min, 10 à 120).
  *(choix)* Le formulaire montre le nombre d'exercices utilisables : exercices actifs du chapitre,
  **hors exercices à diagramme papier** (même détection que `DevoirSessions._surPapier`). Il en faut
  au moins `n` ; avertissement sous `2n` (le second essai reprendra des exercices déjà vus, avec
  d'autres valeurs).
- Une seule auto-évaluation non archivée par classe et par chapitre (comme un TD) ; une fermée se
  rouvre.
- Carte par auto-évaluation : « Auto-évaluation — Chapitre NN · libellé », classe, statut, nombre de
  copies et de copies à corriger ; actions : Suivi, Corriger (DevoirCorrection, retour « ← TD »),
  Fermer / Rouvrir, Supprimer (`deleteSession`, fermée seulement).
- Suivi d'une auto-évaluation : une ligne par étudiant actif, essai 1 et essai 2 (pas commencé, en
  cours + temps restant, rendu, note validée), note retenue ; actions sur une copie en cours :
  + 15 min (`extendTdCopy`), Libérer le nom (`releaseName`).
- La correction est celle des évaluations : pré-correction IA ou sans IA, relecture, validation.
  Le bouton « Télécharger le rapport (PDF) » y fonctionne aussi (deux essais d'un même étudiant :
  « deuxième essai » déjà géré par `DevoirRapport`).

### Étudiant (espace TD : code de classe, puis nom)

- Sous la liste des TD, une liste « Auto-évaluations » : auto-évaluations ouvertes de sa classe, et
  fermées où il a au moins une note validée.
- Chaque ligne : titre, nombre d'exercices, durée ; état de chaque essai ; bouton selon l'état :
  « Commencer » (aucun essai), « Reprendre » (essai en cours), « Retenter (dernier essai) » (essai 1
  noté, pas d'essai 2, auto-évaluation ouverte), « Voir ma correction » (essai noté).
- Avant de commencer : écran de confirmation (durée, nombre d'exercices, « une fois commencé, le
  temps tourne même si vous fermez la page », rappel « deux essais au total, la meilleure note est
  retenue »).
- Composition : écran de copie des évaluations (`DevoirEleve`), minuteur propre à la copie, **sans
  anti-triche** (ni pénalité de sortie de page, ni collage bloqué, ni remplacement).
- Fin : « Copie rendue. Votre note apparaîtra dans l'espace TD quand votre enseignant l'aura
  validée. » + bouton retour à la liste.
- « Voir ma correction » : note sur 20, puis par exercice : titre, points, commentaire, axes de
  progression. Jamais le corrigé, jamais un élément non validé. Les deux essais notés : la meilleure
  note est signalée « note retenue ».

### Serveur (Cloud Functions, codebase `devoir`)

- `createSession({type:'autoeval', classe_id, chapitre, exercice_ids, exercices_par_etudiant,
  duree_minutes})` : contrôles des évaluations (exercices existants, actifs, valides, du chapitre,
  au moins `n`) ; session `type:'autoeval'`, `chapitre`, `titre` « Auto-évaluation — <libellé> »,
  `code:null` ; unicité classe + chapitre hors archivées (« Cette auto-évaluation existe déjà pour
  cette classe : rouvrez-la. »).
- `updateSession` : `ouvrir` sans code (comme un TD) ; `rouvrir` accepté pour `autoeval` ; `lancer`
  et `prolonger` refusés (« prolongez une copie ») ; `fermer` comme un TD.
- Le premier écran « Évaluation » (`listOpenClasses`, `joinSession`) ignore les `autoeval`.
- `joinTdSpace` renvoie en plus `autoevals: [...]` (seulement pour l'étudiant identifié) ; une copie
  au temps écoulé est rendue au passage (comme les TD).
- `startAutoevalCopy({session_id, etudiant_id})` : copie d'essai 1 `idCopie(session, étudiant)`,
  d'essai 2 même id suffixé `_2`. Essai en cours : renvoyé tel quel (même règles de poste que
  `startTdCopy` : autre poste refusé, nom libéré repris). Nouvel essai 2 seulement si l'essai 1 a un
  `retour` (validé) et que la session est ouverte ; jamais de troisième. Tirage : `choisirExercices`
  sur les exercices de la session (actifs) avec l'historique de l'étudiant (priorité aux jamais
  faits), en excluant les exercices de l'essai 1 tant qu'il en reste assez ; `construireAttribution`
  tire de nouvelles valeurs. Copie : `type:'autoeval'`, `tentative`, `chapitre`, `debut`, `fin` =
  clic + durée, attributions des évaluations ; partie privée avec `session_id`, `tentative` ;
  historique mis à jour ; événement `depart`.
- `saveDraft` / `submitCopy` : temps contrôlé sur `copie.fin` (pas de fin commune) pour `autoeval`.
- Anti-triche (`antitriche.ts`) : `autoeval` ignorée comme `td`.
- `extendTdCopy` accepte `autoeval`.
- `validateCorrection` d'une copie `autoeval` : écrit `devoir_copies.retour = { note, valide_le,
  exercices: [{ rang, titre, note, note_max, commentaire, axes:[{axe, action_concrete}], compte }] }`
  (fiches comptées dans la note seulement). `saveCorrection` sur une copie `autoeval` qui a un
  `retour` : retire `retour` (l'étudiant voit « en cours de correction » jusqu'à la nouvelle
  validation).
- Règles Firestore : inchangées (l'étudiant lit déjà sa propre copie). **Ne pas modifier
  `firestore.rules`** (un commit qui le touche déploie en production).

### Suivi

- `DevoirSuivi.agreger` : copies des sessions `autoeval` validées → `e.autoeval: [{ session_id,
  copie_id, titre, chapitre, tentative, note, date }]`, `e.moyenneAuto` = moyenne, par session, de la
  meilleure note. Hors `devoirs`, `moyenne`, chapitres, critères.
- Tableau : colonne « Auto-éval. (moy.) » après « TD (moy.) » ; détail d'un étudiant : bloc
  « Auto-évaluations » (chaque essai, note retenue marquée, bouton « Supprimer » par note).

## Ce qui est laissé au réalisateur

Noms des fonctions internes, découpage des fichiers, textes exacts hors ceux cités, styles (variables
CSS de `css/styles.css` uniquement).
