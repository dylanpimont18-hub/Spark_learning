# Bloc réponse unique, équations dans le texte, surligneur — design

**Statut :** validé par Dylan et livré le 2026-12-04 (avec le panneau des consignes de pré-correction, § 5).

## Pourquoi

Les exercices de calcul imposent quatre cases (formule littérale, application numérique, résultat,
unité) : l'étudiant découpe sa réponse au lieu de rédiger comme sur une copie, et une erreur d'unité
peut coûter deux fois (dans le calcul ou le résultat, puis dans la case « Unité »). Les équations
sont des lignes à part, jamais dans la phrase, et la barre de symboles n'a ni Σ ni intégrale. Dylan
veut aussi une **analyse critique systématique** du résultat, et un surligneur pour repérer les
mots importants du sujet.

## Ce qui change

### 1. Un seul bloc réponse par exercice de calcul
- Les exercices « démarche » et la partie calcul des exercices « mixtes » n'ont plus qu'un bloc :
  « Votre réponse », long, où texte et équations se mêlent.
- Le barème garde des critères distincts, tous lus dans ce bloc :

| Critère | Part | Ce qui est attendu |
|---|---|---|
| Formule littérale, avec les unités | 40 % | la relation en lettres, chaque grandeur avec son unité |
| Application numérique | 20 % | les valeurs remplacées, cohérentes avec l'énoncé |
| Résultat | 15 % | la valeur juste (tolérance du corrigé) |
| Unité du résultat | 15 % | l'unité juste du résultat final |
| Analyse critique | 10 % | ordre de grandeur, comparaison à une valeur usuelle ou à l'énoncé, conclusion technique |

  (Avant : 40 / 20 / 15 / 25, sans analyse critique.)
- **Une erreur ne coûte qu'une fois** : règle ajoutée à la consigne de la pré-correction (une
  unité fausse ne coûte que le critère « Unité » ; une erreur reportée ne fait pas perdre le
  résultat si la démarche est juste, comme aujourd'hui pour les erreurs propagées).
- Consigne générale de l'étudiant : « … puis terminez toujours par une **analyse critique** de
  votre résultat (est-il vraisemblable ? que signifie-t-il pour l'installation ?). »
- Les copies déjà rendues et les épreuves déjà ouvertes gardent leurs quatre cases. Les exercices
  de la banque passent au nouveau format à la création d'une nouvelle évaluation ; un exercice qui
  a son propre barème dans son lot (lecture de diagramme) le garde.

### 2. Équations dans la phrase
- « + Équation » insère l'équation **à l'endroit du curseur**, dans la ligne de texte, comme dans
  Word. Format enregistré : `$…$` en ligne dans le texte (les lignes `$$…$$` existantes restent
  lues).
- La correction (enseignant, pré-correction) lit et rend ces équations en ligne.

### 3. Tous les symboles
Barre à onglets :
- **Structures** : fraction, puissance, indice, racine n-ième, Σ et Π avec bornes, intégrale,
  valeur absolue, vecteur, barre ;
- **Grec** : alphabet complet, minuscules et majuscules ;
- **Opérateurs** : ± ≠ ≈ ≤ ≥ → ⇒ ∞ ∂ ∇ % ‰ ;
- **Fonctions** : ln, log, exp, sin, cos, tan.

### 4. Surligneur sur le sujet
- Bouton « Surligneur » au-dessus de l'énoncé ; clic ou glissé sur les mots pour surligner, clic
  pour retirer. Fonctionne même si la copie de l'énoncé est bloquée (aucune sélection de texte).
- Conservé sur le poste pendant l'épreuve (rechargement compris) ; évaluations et TD ; invisible
  pour l'enseignant.

### 5. Consignes de la pré-correction, modifiables (ajout du 2026-12-04)
- Sous-onglet « Pré-correction » du panneau admin : le texte complet des consignes (Évaluations,
  TD) se lit et se modifie ; « Enregistrer » vaut pour les prochaines pré-corrections, les copies
  déjà pré-corrigées ne changent pas.
- « Revenir au texte d'origine » et les 20 versions précédentes (« Reprendre ce texte ») ; la
  forme de la proposition (schéma de sortie, contrôles des points) reste imposée par le site.
- Aucune mention de l'IA dans l'interface.

## Non-buts
- Les TD gardent leurs zones de réponse (champs courts, justifications, captures).
- Les questions rédigées ne changent pas.
- Aucune mention de l'IA côté étudiant ni côté enseignant.

## Choix du constructeur (2026-12-04)
- Conversion au tirage : une nouvelle évaluation porte `format_reponse: 'unique'` et chaque exercice
  à quatre blocs au barème par défaut (40/20/15/25, ou l'ancien 40/30/20/10) est converti à
  l'entrée de l'étudiant ; la banque n'est pas modifiée ; les séances déjà créées gardent leurs
  quatre blocs ; un barème personnalisé garde ses blocs.
- Le bloc unique est un bloc long (6 000 caractères, comme une question rédigée).
- Les justifications de TD utilisent aussi le nouveau cadre (texte et équations mêlés).

## Laissé au constructeur
- Comment la banque passe au nouveau format (conversion à la création de session ou migration
  unique), pourvu qu'une copie en cours ne change jamais de format.
- Le dessin exact de la barre à onglets.
