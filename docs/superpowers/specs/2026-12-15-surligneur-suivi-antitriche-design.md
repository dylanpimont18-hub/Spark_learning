# Surligneur des données noté, suivi en direct, anti-triche, « Mes corrections » en TD — conception

Décisions de Dylan du 2026-12-15 (audit complet du module devoir, puis réponses point par point).

## 1. Surligneur des données, corrigé par l'IA

**Intention** : l'étudiant surligne dans l'énoncé les données utiles au calcul. Ce choix est récupéré,
corrigé par l'IA et noté, pour qu'il prenne l'habitude de relever systématiquement les bonnes données.

**Existant** : `js/devoir/devoirSurligneur.js` (2026-12-04) surligne en jaune, garde les marques sur le
poste (localStorage) et ne les envoie jamais.

**Décisions**
- Couleur rouge (variable CSS dédiée, ajustable plus tard).
- Les surlignages d'une attribution sont envoyés avec la copie (brouillon, rendu, dernière saisie de fin
  d'épreuve) sous forme de **passages** (mots consécutifs réunis) et d'indices de mots (pour les replacer
  dans l'énoncé à l'écran de l'enseignant).
- Nouveau critère **« Choix des données »** dans le barème du bloc réponse unique des exercices de calcul.
  Répartition (recommandation retenue, Dylan : « toutes les décisions je te les ai données ») :
  données 10, formule littérale 35, application numérique 15, résultat 15, unités 25 (le reste).
  Ne s'applique qu'aux évaluations créées à partir de maintenant (conversion au tirage) ; les copies
  déjà tirées gardent leur barème.
- Règle de correction : toutes les données que le corrigé utilise sont surlignées et aucune donnée
  inutile → tous les points ; une donnée utile manquante ou des données inutiles surlignées → une partie
  des points ; rien de surligné, ou tout l'énoncé surligné → zéro. L'IA cite les passages surlignés
  (`extrait_reponse`), le garde-fou de citation les accepte comme source.
- Non concernés : questions de cours, TD sur logiciel. Entraînement : l'avis sur les données apparaît
  dans le retour, sans points.
- Écran de correction : énoncé avec les surlignages de l'étudiant, liste des passages, avis de l'IA.
- L'étudiant est prévenu dans l'énoncé que le choix des données compte dans la note.

## 2. Suivi en direct

- Tableau « En direct » d'une évaluation : bouton « Voir » par étudiant → panneau avec l'exercice en
  cours, ce qu'il a saisi (équations rendues), ses surlignages, l'heure du dernier envoi ; mis à jour
  tout seul à chaque brouillon reçu.
- Pendant une évaluation, la page envoie la copie toutes les 30 s si elle a changé (au lieu de 3 min).
- Les règles affichées à l'étudiant disent : « Votre enseignant peut voir votre copie pendant l'épreuve. »

## 3. Anti-triche

Objectif de Dylan : forcer l'étudiant à rester sur la page (triche à l'IA), sans sévérité inutile.
- **Plein écran obligatoire** pendant une évaluation dont les sorties ne sont pas libres : demandé au
  départ, en sortir compte comme une sortie de page ; un écran « Revenir en plein écran » masque
  l'énoncé tant qu'il n'est pas rétabli. Navigateur sans plein écran : rien n'est imposé.
- **Énoncé masqué** dès que la page perd le focus (capture d'écran, autre fenêtre).
- **Filigrane** du nom de l'étudiant sur l'énoncé.
- **Saisie en rafale** : un long texte apparu en quelques secondes est signalé (journal, suivi en direct),
  sans bloquer la copie.
- Écarté : Safe Exam Browser (installation sur les postes du lycée).

## 4. « Mes corrections » pendant un TD

Pendant la composition d'un TD, un bouton « Mes corrections » ouvre les corrections déjà publiées de
l'étudiant (TD précédents) ; le minuteur continue ; « Revenir à mon TD » ramène à la saisie, rien n'est
perdu.

## 5. Coût de l'IA

Mise en cache du prompt système (fixe) des appels de pré-correction.

## Laissé au constructeur

Format exact des champs stockés, seuils de la saisie en rafale, mise en page des panneaux — dans le
respect des règles du projet (variables CSS, `fr()`, confirmations tapées, `?v=N`).
