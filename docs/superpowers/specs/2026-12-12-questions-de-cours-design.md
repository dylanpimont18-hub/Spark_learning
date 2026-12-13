# Questions de cours dans chaque évaluation (2026-12-12)

## Intention

Dylan veut former des techniciens qui **comprennent** ce qu'ils calculent. Chaque évaluation
commence donc par une partie « Questions de cours » **imposée à tous** et **valorisée** dans la
note : l'étudiant explique un phénomène physique avec ses mots (« Qu'est-ce que la conductivité
thermique ? »), sans se contenter d'une formule.

## Décisions de Dylan

- **Tirage par étudiant** : chacun reçoit **3 questions** tirées au hasard (pas les mêmes pour
  toute la classe).
- **4 points sur 20** dans chaque devoir pour la partie cours ; les exercices se partagent les
  16 autres.
- Approche retenue (1 sur 3) : les 3 questions réunies dans **un seul onglet « Questions de
  cours »**, en tête de copie, corrigées en un seul appel à l'IA.
- Écartées : une question par onglet (3 petits onglets, 3 appels) ; une banque séparée (import,
  liste, règles à refaire sans gain visible).

## Conception (choix laissés à Claude, annoncés à Dylan)

- **Banque** : une question de cours est un exercice `type: "redige"` portant
  `categorie: "cours"` (un bloc long, des éléments attendus, pas de calcul). Elle n'apparaît
  jamais dans la liste des exercices d'une évaluation ni dans l'entraînement.
- **Chapitres** : les questions sont tirées dans les chapitres des exercices retenus pour le
  devoir. `createSession` fige la liste (`session.cours = { ids, nb: 3, points: 4 }`). Moins de
  3 questions actives sur ces chapitres : le devoir est créé sans partie cours, avec un
  avertissement (aucun devoir n'est bloqué faute de contenu).
- **Tirage** : priorité aux questions jamais vues par l'étudiant (historique des tirages), comme
  les exercices. L'attribution « cours » a le rang 0 et `cours: true` ; ses blocs `q1`, `q2`,
  `q3` (« Réponse à la question N ») ; ses critères `q<N>_<élément>`, avec `bloc` : l'IA cherche
  chaque élément dans la réponse à sa question.
- **Note** : `DevoirEngine.noteSur20Ponderee` : 4 × (points cours / max cours) + 16 ×
  (points exercices / max exercices), arrondie au demi-point. Sans partie cours (ou partie
  décochée par l'enseignant), la note reste celle d'avant (20 × points / max).
- **Anti-triche** : une sortie de page sur l'onglet cours retire les 3 questions et en tire 3
  autres (même rang), comme un exercice remplacé.
- **IA** : une consigne de partie est ajoutée au message (pas au prompt système, que Dylan peut
  remplacer) : une explication juste, même simple et sans formule, vaut les points ; une formule
  seule ne suffit pas quand l'élément demande d'expliquer.
- **Panneau** : la création d'évaluation annonce « + 3 questions de cours tirées parmi N
  (4 points sur 20) » ; la relecture et le rapport titrent « Questions de cours ».
- **Contenu** : une douzaine de questions par chapitre, écrites d'après les fascicules
  (`Desktop/cours/Dylan`), dans le dépôt privé BTS FED (`chapitre-NN-cours.js`). Un chapitre
  pilote d'abord, relu par Dylan, puis les autres.

## Hors périmètre

TD, entraînement, questions imposées par l'enseignant, poids réglable par devoir.
