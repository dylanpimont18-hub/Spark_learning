# Guide de contenu de l'accès libre (AL)

Accès libre : cours, quiz, exercices, problèmes et sujets d'entraînement. Public : étudiants de BTS du génie climatique, en autonomie totale. But : réussir l'écrit de maths, de physique-chimie et de génie climatique.

Contrôle obligatoire après chaque fichier : `node scripts/check-contenu-al.js <id> [<id>…]`. Zéro erreur exigé.

## Règles d'écriture

- Français correct et accentué, partout, y compris dans les `<title>` et `<desc>` des SVG. Tutoiement.
- Phrases courtes et claires. Pas de remplissage, pas d'emoji, pas de point d'exclamation, pas de tiret long « — » dans les textes.
- Jamais « Faux » ni « Erreur » adressé à l'étudiant dans une correction.
- **Aucun code d'épreuve ni de référentiel** (U41, E42, S8, C05…), aucune durée ni coefficient d'examen. « BTS FED » n'apparaît que dans la source d'une question.
- Un `<br/><br/>` sépare deux idées. `<strong>` pour les mots importants seulement.
- Mathématiques en KaTeX : `$…$` et `$$…$$`. Virgule française `1{,}5`. Fractions posées avec `\\dfrac` : jamais de barre oblique dans un calcul (`km/h` ou `kg/s` restent permis comme unités, dans `\\text{}`).
- Un calcul de correction : une étape par ligne, d'abord la formule, puis les valeurs, puis le résultat avec son unité. Sur téléphone, une ligne fait 35 caractères environ : utiliser `$$\\begin{aligned} … \\\\[8pt] … \\end{aligned}$$` pour un calcul à plusieurs égalités.
- Interdit d'inventer une norme, un seuil réglementaire ou une valeur de constructeur. Donnée réglementaire incertaine : la formuler sans chiffre, ou la donner dans l'énoncé (« le cahier des charges impose… »). Signaler les doutes dans le rapport final.
- Ne pas recopier un catalogue, une photo ou un plan de constructeur : reprendre les seules valeurs utiles dans l'énoncé ou dans un petit tableau.

## Forme d'un module (`js/data/<dossier>/<id>.js`)

Un script global (jamais `export`), un seul `window.MODULES.push({…})`.

```js
window.MODULES.push({
  id: 'fed-bts-…', level: 3, subject: 'fed',        // 'maths' | 'physique' | 'fed'
  programmes: ['fed', 'gcb'],                       // filtre les listes selon le bouton BTS FED / BTS GCB
  title: '…', subtitle: '…',
  keywords: ['…'],                                  // 4 à 8
  cours: {
    intro: '…',            // Mise en situation : 2 à 4 phrases, une situation de chantier ou d'exploitation
    principe: '…',         // Le principe : l'idée physique ou mathématique, à lire avant le schéma
    diagram: { title, svg, caption },                // caption : légende de la figure, une phrase
    definitions: [{ term, def }],                    // 3 à 7
    formulas: [{ tex: '…', legende: '…' }],          // tex SANS dollars, affiché en grand ; legende : grandeurs et unités, séparées par <br/>
    method: { title, steps: [] },
    example: { statement, steps: [], answer },
    piege: '…',            // <strong>L'erreur.</strong> puis pourquoi et comment l'éviter
    recap: ['…']           // 3 à 5 phrases
  },
  quiz: [ { q, options: [4], answer: index, correction } ],     // 8 questions au moins
  exercices: [ … ],                                              // 4 au moins, voir plus bas
  probleme: { context, tasks: [], solutions: [], finalAnswer }   // 3 à 5 questions, autant de solutions ; figure: { svg, caption } facultative
});
```

Champs supprimés : `icon`, `physics` (l'idée utile va dans `intro` ou `principe`), `exercice` (devient le premier de `exercices`), `evaluation` (ses bonnes questions vont dans `quiz` et `exercices`), `diagram.kicker/theme/description/notes/reading` (l'utile va dans `principe` ou `caption`), `quizShuffle`, `tag`.

Aucun contenu juste ne doit être perdu : on le déplace, on le clarifie, on le corrige.

## Quiz

- 4 réponses, une seule juste, sans ambiguïté. L'ordre est tiré au hasard par le site : ne jamais écrire « réponse B », « les deux premières », « toutes les réponses ci-dessus » ni « aucune de ces réponses ».
- Réponses fausses : erreurs réelles d'étudiants sur cette question précise (oubli d'une conversion, inversion d'un rapport, confusion de deux grandeurs). Jamais absurdes.
- Longueurs comparables : la bonne réponse ne doit pas être reconnaissable parce qu'elle est la plus longue ou la plus précise. Le contrôle refuse un quiz où elle est la plus longue dans plus de 40 % des questions.
- Correction : pourquoi c'est juste, et d'où vient l'erreur la plus tentante.
- Mélanger compréhension, lecture de situation et petit calcul.

## Exercices

Deux formes :

```js
// Valeur à calculer : le site compare la valeur tapée, donne l'indice, puis la solution.
{ titre: 'Air mélangé d\'une salle de sport', source: null,
  generate() {
    return { statement, answer, tolerance, unit, hint, solution: ['étape', …],
             pieges: [valeur_fausse_1, …] };     // résultats des erreurs classiques pour CE tirage
  } }

// Réponse libre : l'étudiant écrit, puis affiche la correction et se corrige seul.
{ titre: '…', type: 'libre', source: 'D\'après le sujet de BTS FED, session 2023',
  enonce: '…', correction: ['…', …], figure: { svg, caption } /* facultatif */ }
```

- **Énoncé rédigé** : un lieu, une personne ou un métier, la raison du calcul, puis les données dans des phrases. Jamais une liste de grandeurs. La question finale en `<strong>`, avec l'unité et l'arrondi attendus.
- Difficulté croissante. Au moins deux situations différentes par exercice généré (`pick()`), avec des valeurs cohérentes avec la situation (une salle de sport n'a pas le débit d'un studio).
- Valeurs **physiquement possibles** à chaque tirage : humidité sous la saturation, vitesses et rendements réalistes, températures ordonnées.
- `answer` est arrondi comme demandé dans l'énoncé. La solution affichée doit redonner exactement `answer` en repartant des valeurs affichées.
- `tolerance` : assez large pour un arrondi intermédiaire, assez serrée pour refuser chaque valeur de `pieges`. Si une valeur de `pieges` tombe dans la tolérance, retirer au sort. Donner au moins un piège par exercice à valeur.
- Nombres : `fr(valeur, décimales)` dans une formule, `nb(valeur, décimales)` dans une phrase. Aides disponibles : `rand`, `randFloat`, `pick`, `fr`, `nb`, `arrondi` (`js/data/helpers.js`). Arrondir une réponse avec `arrondi(x, décimales)`, pas `parseFloat(x.toFixed())` ; la tolérance vaut au moins un pas d'arrondi si une étape est déjà arrondie.
- Au moins un exercice par module vient d'un sujet réel quand il en existe un sur la notion.

## Sources et mention d'origine

- Question reprise ou adaptée d'un sujet réel : `source: 'D\'après le sujet de BTS FED, session AAAA'`. Vérifier l'année dans le fichier du sujet. Contenu original : `source: null`. Jamais de source fausse.
- Reformuler l'énoncé et rassembler les données utiles : l'étudiant n'a pas les documents techniques sous les yeux.
- La correction officielle fait foi, mais tout calcul est refait. En cas d'écart, garder le calcul juste et le signaler dans le rapport final.

## Schémas SVG

- **Les regarder** : `node scripts/voir-schemas.js <dossier_sortie> <id>…` produit une image par contenu, à la largeur d'un téléphone. Ouvrir l'image et corriger ce qui se touche, déborde ou se lit mal.
- Exemple de référence : `js/data/fed-bts/fed-bts-a4-traitement-air.js`.
- `viewBox="0 0 360 H"` (360 de large au plus) : lisible sur un téléphone sans agrandir. Texte de 13 au moins (`font-size="13"` ou classe). Aucune étiquette sur un trait ni sur une autre étiquette.
- Traits fins et ouverts, sans aplat ni dégradé. Classes : `trait` (trait principal), `trait-doux` (secondaire), `axe`, `pointille`, `chaud` (rouge), `froid` (bleu), `point`, `texte`, `texte-doux`, `accent` (texte orange). Pas de couleur écrite en dur.
- Symboles normalisés pour les circuits et les réseaux. Un schéma faux est pire que pas de schéma.
- Pas de KaTeX dans un SVG : écrire `θ₁`, `1,5 kg/s`. `<title>` et `<desc>` accentués, avec des `id` propres au module.

## Sujets d'entraînement (`js/data/sujets/<id>.js`)

```js
window.SUJETS.push({
  id: 'gc-centre-aquatique', subject: 'fed', title: 'Centre aquatique',
  resume: '…',                                       // une phrase
  source: 'D\'après le sujet de BTS FED, session 2023',   // null pour un sujet original
  presentation: '…',                                 // l'installation et le besoin
  documents: [{ titre: 'Document 1. …', html: '…' }],     // tableaux HTML simples ou figures redessinées
  parties: [{
    titre: 'Déshumidification du hall des bassins', intro: '…',
    questions: [{ enonce: '…', documents: [0], points: 1.5, correction: ['…', …] }]
  }]
});
```

- 3 à 5 parties indépendantes, 12 à 30 questions, points sur 20 au total.
- Chaque question se traite avec ce qui est écrit : données dans l'énoncé ou dans un document du sujet. Une question qui repose sur un document impossible à redessiner (abaque, plan) est adaptée ou retirée.
- Correction complète et rédigée, étape par étape, calculs refaits.
- Aucun verdict automatique, aucune IA : l'étudiant compare.

## Mention d'un sujet

Champ facultatif `mention` d'un sujet : une phrase affichée sous la source (écart avec le corrigé officiel, correction sans corrigé officiel, règles de l'époque).
