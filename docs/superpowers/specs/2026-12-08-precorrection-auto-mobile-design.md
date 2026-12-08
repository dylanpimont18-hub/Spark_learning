# Pré-correction automatique, note estimée, relecture sur iPhone

Date : 2026-12-08. Module devoir en classe (`js/devoir/`, `functions/src/`). Demande de Dylan.

## Intention

Aujourd'hui, Dylan doit ouvrir l'onglet de correction, cliquer sur « Lancer la pré-correction » et
garder l'onglet ouvert pendant que le navigateur appelle `runPreCorrection` copie par copie. Il
veut que le travail soit prêt quand il arrive : pré-correction partie seule dès que la classe a
rendu, une note estimée visible avant toute relecture, et pouvoir relire et valider depuis son iPhone 17.

## Buts

1. La pré-correction démarre côté serveur quand toute la classe a rendu, sans navigateur ouvert.
2. La liste des copies affiche une note estimée sur 20 pour chaque copie pré-corrigée.
3. La colonne « À regarder » disparaît de la liste des copies.
4. La liste des copies, la relecture et la validation sont utilisables sur un iPhone 17 (Safari,
   402 px de large en portrait).

## Hors périmètre

- Compétences du référentiel par exercice : envisagées puis écartées par Dylan le 2026-12-08.
- Pré-correction automatique des TD : écartée par Dylan le 2026-12-08 (bouton manuel conservé).
  L’écran de correction étant commun, la note estimée, la colonne retirée et l’affichage iPhone
  valent aussi pour un TD.
- Montrer la note estimée aux étudiants (retour publié inchangé).
- Notification (courriel, push) à la fin de la pré-correction.
- Adapter au téléphone les autres sous-onglets (Banque, Classes, création d'un devoir, TD admin,
  Consignes) au-delà de ce qu'il faut pour atteindre la correction.

## Ce qui ferait échouer le projet même s'il « marche »

- Une pré-correction qui part deux fois sur la même copie (coût doublé) ou qui écrase une fiche
  modifiée ou validée par Dylan.
- Une note estimée qu'on peut confondre avec la note finale (dans la liste, le rapport, l'export
  Pronote).
- Le mot « IA » sur un écran enseignant ou étudiant (règle existante du module).
- Un devoir dont les étudiants absents bloquent indéfiniment le déclenchement.

## Contraintes

- Front en vanilla JS sans build, variables CSS de `css/styles.css` seulement, `?v=N` à
  incrémenter sur `index.html` et `devoir.html`.
- Serveur : Cloud Functions v2 (Node 22, `firebase-functions` 7, région `europe-west1`), secret
  `ANTHROPIC_API_KEY`, garde-fou de quota existant `reserverAppel()`.
- Ne jamais écraser une fiche validée ou modifiée à la main (règle déjà dans `runPreCorrection`).
- Tests existants à garder verts : `node scripts/devoir-emulateurs.js test`.
- Les lots d'exercices (avec corrigés) vivent hors de ce dépôt public.

## Approches (déclenchement en arrière-plan)

| | Principe | Pour | Contre |
|---|---|---|---|
| **A. Déclencheur + file de tâches (retenue)** | Un déclencheur Firestore sur les copies constate « tout le monde a rendu » et met une tâche Cloud Tasks par copie ; chaque tâche pré-corrige une copie | Une copie = une exécution (pas de délai dépassé), reprises automatiques, débit limité, les boutons manuels passent par la même file | Une API de plus à activer (Cloud Tasks) |
| B. Tout dans le déclencheur | Le déclencheur pré-corrige toute la classe d'un coup | Rien à activer | 30 copies × plusieurs exercices ne tiennent pas dans les 540 s d'une fonction ; une panne perd tout |
| C. Balayage planifié | Une fonction passe toutes les 5 min et pré-corrige ce qui attend | Très simple | Retard jusqu'à 5 min, exécutions à vide toute l'année, même problème de délai que B |

Dylan a laissé le choix technique ; A était retenue à la conception.

**Réalisé (2026-12-08)** : même principe qu'A (une exécution par copie, file d'attente), mais la
file est une collection Firestore `devoir_file` : un déclencheur à la création d'un document
pré-corrige la copie, et une fonction planifiée toutes les 5 minutes fige les copies au temps
écoulé et relance les pauses. Rien à activer à la main, testable avec les émulateurs existants.
Conséquence : à la fin du temps, la pré-correction part dans les 5 minutes, pas à la seconde.
Les mentions de Cloud Tasks ci-dessous décrivent l'intention ; le code fait foi
(`functions/src/file.ts`).

## Lot 1 — Pré-correction automatique, note estimée, colonne retirée

### Quand la pré-correction part

- **Évaluation** : dès que toutes les copies de la séance sont rendues (`rendue` ou
  `rendue_auto`), avec au moins une copie rendue. Les absents n'ont pas de copie : ils ne bloquent
  rien. Une copie restée en salle d'attente ne bloque pas non plus.
- **Copie verrouillée** (choix de Claude) : elle peut encore être déverrouillée tant qu'il reste du
  temps, donc elle n'est pas « rendue » pour la règle : la classe attend alors la fin du temps ou
  la fermeture, moment où la copie verrouillée est pré-corrigée avec les autres. Ainsi aucune copie
  n'est pré-corrigée deux fois.
- **Fin du temps sans navigateur** : aujourd'hui une copie expirée n'est figée que par une action
  (`syncSession` depuis l'écran enseignant, enregistrement ou rendu de l'étudiant, fermeture,
  `runPreCorrection`). Au lancement d'une évaluation, le serveur programme une tâche à
  `fin_prevue` + délai de grâce qui fige les copies expirées (`finaliserExpirees`), ce qui déclenche
  la règle ci-dessus. Si la séance a été prolongée, la tâche se reprogramme à la nouvelle fin.
- **Séances concernées** (choix de Claude) : seulement celles créées ou ouvertes après la mise en
  service (champ explicite `pre_correction_auto: true` posé à la création). Une séance plus
  ancienne, ou déjà fermée, n'est jamais déclenchée seule : les boutons restent là pour elle.
- **Fermeture du devoir** par l'enseignant : fige tout, donc déclenche.
- **TD** : mis de côté par Dylan le 2026-12-08. Aucun déclenchement automatique pour une séance
  de TD ; la pré-correction d’un TD reste lancée par le bouton.
- Un étudiant qui rend après le déclenchement (copie déverrouillée après la fin) est pré-corrigé
  à son rendu.
- **Interrupteur** : case « Pré-corriger automatiquement quand tout le monde a rendu » à la
  création d’une évaluation, cochée par défaut pour les nouvelles séances.
  Ceci revient sur la décision antérieure « jamais automatique ».
- **Quota du jour atteint** (plafond existant de 300 appels par jour, gardé ; choix de Claude) :
  la file s'arrête sans écrire de fiche en erreur, l'état passe à « en pause : quota du jour
  atteint, reprise demain », les copies restantes repartent seules le lendemain. Un bouton
  « Reprendre » existe aussi.

### Comment

- La logique de `runPreCorrection` est extraite en une fonction interne `preCorrigerCopie(copieId,
  {sansIa, forcer})` ; l'appelable et la tâche l'utilisent toutes deux.
- Fonction de file `preCorrectionTask` (`onTaskDispatched`, secret IA, délai 540 s, reprises
  limitées, débit limité pour respecter `reserverAppel`). Idempotence : avant tout appel au modèle,
  la tâche (comme le bouton manuel) réserve la copie dans une transaction
  (`devoir_copies_prive.pre_correction: {etat: 'en_cours', depuis}`) ; une copie déjà réservée
  depuis moins de 10 min ou déjà pré-corrigée est sautée. La règle existante « fiche déjà
  pré-corrigée → ignorée » ne suffit pas seule (lecture non transactionnelle).
- L'émulateur de tâches est ajouté au lanceur de tests (`scripts/devoir-emulateurs.js`).
- État d'avancement écrit sur la séance (`pre_correction: {etat: 'en_file' | 'en_cours' |
  'en_pause' | 'terminee', total, faites, erreurs, demarree_a, terminee_a}`) ; la liste des copies l'affiche en
  direct (« Pré-correction : 12 / 24… », « terminée à 10 h 42 »). Le bandeau « N copies à
  pré-corriger » du panneau en tient compte.
- Les boutons « Lancer la pré-correction » et « Tout pré-corriger » restent (filet de sécurité,
  séances sans interrupteur) mais mettent les copies dans la file serveur au lieu de boucler dans
  le navigateur ; le texte « gardez cet onglet ouvert » disparaît. « Corriger à la main » reste
  synchrone (pas d'appel au modèle).

### Note estimée

- À la fin de la pré-correction d'une copie, le serveur calcule la note sur 20 avec la même
  formule que la validation (`noteSur20`, `DevoirTd.noteTd` pour un TD) sur les fiches comptées et
  l'écrit dans `devoir_copies_prive.correction.note_estimee`. Elle est recalculée à chaque
  `saveCorrection`.
- Liste des copies : colonnes Étudiant, Copie, Correction, **Note estimée**, Note finale, action.
  La note estimée s'écrit « ≈ 12,5 / 20 » en style atténué ; elle reste affichée après validation
  pour comparer. Elle n'apparaît ni dans le rapport PDF, ni dans l'export Pronote, ni dans le
  Suivi.
- Colonne « À regarder » supprimée. L'ordre de la liste (copies prioritaires d'abord) et les
  signalements dans l'écran de relecture d'une copie ne changent pas.

## Lot 2 — Relecture sur iPhone

Périmètre : chemin Admin → Devoirs → Évaluations ou TD → Corriger → liste → copie → valider.

- Sous 700 px, la liste des copies devient une pile de cartes (nom, état, note estimée, note
  finale, bouton « Relire » pleine largeur) au lieu d'un tableau.
- Écran d'une copie : une colonne (déjà le cas sous 900 px) ; corrigé de référence replié par
  défaut sur téléphone ; champs de points avec boutons − / + de 44 px et clavier décimal
  (`inputmode="decimal"`) ; champs à 16 px minimum pour que Safari ne zoome pas.
- Barre fixe en bas : ← Précédente · Valider la copie · Suivante →, avec marge de zone sûre
  (`env(safe-area-inset-bottom)`).
- Les sous-onglets du panneau Devoirs défilent horizontalement s'ils ne tiennent pas.
- Formules KaTeX et captures de TD : défilement horizontal interne, jamais de débordement de page.
- Vérification : émulation iPhone 17 dans le test e2e de relecture (Puppeteer) + essai réel par
  Dylan.

Laissé au constructeur : le détail visuel, tant que les variables CSS du thème sont utilisées.

## Ordre de livraison

Lot 1, puis lot 2. Chaque lot est déployable seul.

## Gestes de mise en service

- Activer l'API Cloud Tasks sur le projet Firebase (une fois) ; `firebase deploy --only functions`.
- Incrémenter le cache `?v=N`.

## Tests

- Unitaires Node : règle « tout le monde a rendu »
  (fonction pure), note estimée.
- Émulateurs : déclenchement à la dernière copie rendue, à la fin du temps, à la fermeture ; pas
  de double pré-correction ; interrupteur décoché → rien ne part ; fiche modifiée non écrasée.
- e2e : liste sans « À regarder », note estimée affichée, relecture en émulation iPhone.
