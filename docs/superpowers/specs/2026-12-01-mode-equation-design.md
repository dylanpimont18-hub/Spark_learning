# Mode équation dans les copies du module devoir — conception

Date : 2026-12-01. Statut : à approuver par Dylan.

## 1. Intention

Dans les contrôles et les TD notés (`/devoirs`, `devoir.html`), l'étudiant écrit aujourd'hui ses formules
en texte brut dans des `<textarea>`, aidé d'une palette de 20 symboles Unicode. Une fraction s'écrit
`0,35/0,29`, un indice ne s'écrit pas.

Dylan veut un **éditeur visuel en deux dimensions, à la manière d'une calculatrice NumWorks** : quand
l'étudiant pose une fraction, il voit une vraie barre de fraction avec le curseur au numérateur ;
de même pour les puissances, indices, racines. **Pourquoi** : la démarche du technicien (formule
littérale avec unités 40 %, application numérique 20 %…) est le cœur de la note ; une formule
lisible sert l'étudiant qui l'écrit et l'enseignant qui la relit.

## 2. Objectifs, non-objectifs, anti-objectifs

**Objectifs**
- Saisie visuelle des équations (fractions, puissances, indices, racines, parenthèses, lettres grecques,
  `× · ≈ ≤ ≥ Δ °`), **entièrement faisable à la souris** (exigence de Dylan) ; le clavier marche aussi
  (`/` → fraction, `^` → puissance, chiffres au clavier).
- Dans une même réponse, l'étudiant **alterne lignes de texte et lignes d'équation** (« forme A »).
- L'IA de pré-correction comprend les équations ; l'enseignant les voit **rendues** à la correction.

**Non-objectifs**
- Pas de tablette : les étudiants composent toujours sur les postes du lycée, clavier + souris
  (réponse de Dylan). Donc **aucun clavier virtuel** ; une barre de boutons suffit.
- Aucune modification de la banque d'exercices, des lots TD, des barèmes, de `firestore.rules`.

**Anti-objectifs (échec même si « ça marche »)**
- **Ce n'est pas une calculatrice** (Dylan, insistant) : l'éditeur n'évalue, ne simplifie et ne
  propose jamais rien ; aucun résultat n'apparaît en tapant `=`. Aucun menu ou raccourci de l'éditeur
  ne doit offrir de calcul.
- **L'étudiant n'écrit jamais et ne voit jamais de LaTeX** (Dylan). Le LaTeX est un format de stockage.
- L'enseignant ne doit pas non plus voir de LaTeX brut à la correction.

## 3. Contraintes (de Dylan et du projet)

- Front vanilla JS, sans bundler ni npm. Bibliothèque externe par CDN, **version épinglée**, uniquement
  là où elle sert.
- Notation française : virgule décimale ; `{,}` dans le LaTeX/KaTeX.
- Couleurs : uniquement des variables CSS de `css/styles.css`.
- Cache-busting : passer `?v=98` → `?v=99` sur **toutes** les balises locales de `index.html` et
  `devoir.html`.
- `functions/src` change (prompt) → `cd functions && npm run build` (synchronise `functions/vendor/`).
- Ne jamais commiter `functions/package-lock.json`, `scratchpad_patch.js`, ni `firestore.rules`.
- Git Bash avale les antislashs dans les heredocs : écrire tout code avec LaTeX/regex via Edit/Write.
- Décisions closes à ne pas rouvrir : rapport PDF téléchargé (pas d'e-mail), Suivi = simple suivi des
  notes, auto-évaluation autonome retirée.

## 4. Approches envisagées

1. **Chaîne conservée, lignes d'équation balisées — RETENUE par Dylan.** La valeur d'un bloc reste une
   chaîne ; une ligne d'équation est une ligne entière de la forme `$$<latex>$$`. Serveur, brouillon,
   versions, limites de longueur, envoi à l'IA et `citationPresente` inchangés (le serveur n'accepte
   que des chaînes : `functions/src/session.ts:661`). Seul l'affichage découpe la chaîne.
2. Réponse structurée `[{type, contenu}]` par bloc. Plus propre en théorie, mais touche validation
   serveur, IA, citations, correction, suivi et une large part des 189 tests émulateur, sans gain
   visible pour Dylan. Écartée.
3. Insertion de `$…$` au fil du texte. L'étudiant verrait du code : contraire à l'intention. Écartée.

**Bibliothèque (choix de l'assistant)** : **MathLive** (`<math-field>`), CDN jsDelivr, version épinglée
`mathlive@0.111.4` (dernière publiée au 2026-12-01), chargée **uniquement dans `devoir.html`**. Le panneau
admin n'en a pas besoin : il n'édite pas les réponses et rend les équations avec KaTeX 0.16.9, déjà
chargé dans `index.html`. MathQuill écarté (dépend de jQuery, peu maintenu).

## 5. Conception

### 5.1 Format stocké (contrat)

- Une valeur de bloc est une chaîne de lignes séparées par `\n`.
- Une **ligne d'équation** est une ligne qui, une fois débarrassée de ses espaces de bord, commence par
  `$$` et finit par `$$`, avec un contenu non vide entre les deux. Tout le reste est du texte.
- Les lignes de texte consécutives forment **un segment texte** (qui peut donc contenir des retours à
  la ligne). Une copie existante (texte pur) = un seul segment texte : compatibilité totale.
- Le LaTeX enregistré est **normalisé** : virgule décimale en `{,}` (`0,35` → `0{,}35`), aucun
  espace réservé vide de MathLive, uniquement des commandes que KaTeX 0.16.9 sait rendre (exporter
  sans les macros propres à MathLive ; voir 6).
- Une ligne d'équation vide (éditeur laissé vide) n'est pas enregistrée.

### 5.2 Où le mode équation s'applique

- **Contrôles** : tout bloc de saisie libre, c'est-à-dire tout bloc **sauf** ceux d'id `resultat` et
  `unite` : `methode`, `calcul`, `redaction` et tout bloc `long` (questions rédigées et mixtes).
- **TD** : les zones de justification (`textarea.sl-justif`, ids `jN`/`jxN`, produites par
  `scripts/lib/devoir-td-extract.js`) **et les réponses rédigées longues** (`textarea.sl-champ` de
  nature `long`) — *choix de l'assistant*, par cohérence avec les blocs `long` des contrôles.
- **Restent en texte simple** : `resultat`, `unite`, et les champs courts des TD (comparés
  automatiquement par `DevoirTd.comparerChamp`).

### 5.3 Saisie côté étudiant (`devoir.html`)

```
Méthode / formule littérale
┌──────────────────────────────────────────────┐
│ Le flux traversant la paroi vaut :           │  ← segment texte (textarea qui s'agrandit)
│        Φ = U · S · ΔT                        │  ← ligne équation (<math-field>)
│ avec U en W/(m²·K), S en m², ΔT en K.        │  ← segment texte
└──────────────────────────────────────────────┘
  [+ Texte]  [+ Équation]

Barre de boutons (visible quand une équation a le focus) :
 [▢/▢] [▢²] [▢ₙ] [√▢] [( )] [unité] [×] [·] [≈] [≤] [≥] [Δ] [°]
 [α] [λ] [η] [ρ] [θ] [Φ] [π] [Ω] [µ] [σ] …
```

- Un bloc concerné devient une **pile de segments** ; boutons « + Texte » et « + Équation » sous la pile
  (insertion après le segment actif, sinon en fin). Un segment vide peut être supprimé (petite croix ou
  retour arrière dans un segment vide — au choix du constructeur).
- Bouton de structure : insère le gabarit avec le curseur dans la première case (« fraction » met la
  sélection au numérateur s'il y en a une).
- **Unités dans l'équation (décision de Dylan, option B)** : un bouton **[unité]** de la barre ouvre
  une zone en caractères droits (texte romain) où `/`, `·`, `²`, parenthèses s'écrivent **tels quels**,
  sans créer de fraction ni d'italique : `Φ = U·S·ΔT [W]`, `U = 0,35 [W/(m²·K)]`. Rendu attendu :
  unité droite, séparée du nombre par une petite espace. L'export doit rester lisible par KaTeX
  (ex. `\mathrm{W/(m^2\cdot K)}` ou équivalent) et par l'IA. En outre, la barre d'espace insère une
  petite espace dans une équation (au lieu de ne rien faire).
- La barre de boutons **remplace** la palette `SYMBOLES` pour les équations ; dans un segment texte,
  la palette de symboles Unicode actuelle reste disponible (elle sert à écrire des unités).
- Clavier virtuel MathLive **jamais affiché** ; son bouton de bascule et son menu contextuel sont
  masqués/désactivés (le menu peut proposer des actions de calcul ou de copie LaTeX).
- Le moteur de calcul de MathLive (Compute Engine) n'est **pas** chargé.
- **Anti-triche inchangée** : collage et glisser-déposer bloqués et signalés (`_collageBloque`) aussi
  dans les `<math-field>` (contrôles ; en TD, comme aujourd'hui, pas d'anti-triche).
- Toute modification d'un segment recompose la chaîne (5.1) et passe par le chemin existant
  `DevoirEleve._majBloc(attId, blocId, valeur)` → brouillon, copie locale, envoi programmé ; le
  `blur` du bloc déclenche `_envoyer` comme aujourd'hui.
- Reprise (rechargement, autre poste) : la chaîne est redécoupée et les équations rechargées dans des
  `<math-field>`.
- La reconstruction d'écran pendant la frappe (`_ecranCopie`, qui remet le curseur) doit garder le
  focus sur le bon segment, équation comprise.
- **Repli si MathLive ne se charge pas** (CDN filtré, navigateur trop ancien) — *choix de
  l'assistant* : la copie reste composable. Les segments texte restent éditables ; les équations
  déjà saisies s'affichent **rendues par KaTeX, en lecture seule** (jamais de LaTeX visible) ;
  « + Équation » est masqué et un message discret indique « Éditeur d'équations indisponible :
  écrivez vos formules en texte ». Le chargement de MathLive est attendu au plus quelques secondes
  et n'empêche jamais l'affichage de la copie. Test e2e de ce cas (MathLive bloqué).
- Limites de longueur actuelles (2 000 / 6 000 caractères, LaTeX compris) conservées ; un message
  clair si la limite est atteinte.
- Indicateur « exercice commencé » (`de-onglet-puce`) et sommaire TD : inchangés (chaîne non vide).

### 5.4 Correction côté enseignant (panneau admin)

- `DevoirCorrection` (`_htmlCopie`, `_surligner`) et `DevoirCorrectionTd` (`_htmlReponse`) affichent la
  réponse découpée : segments texte échappés comme aujourd'hui, lignes d'équation rendues par KaTeX
  (mode display, alignées à gauche). Erreur de rendu KaTeX → repli sur un affichage lisible (jamais
  de plantage de la page).
- Surlignage des passages cités par l'IA : dans les segments texte, comme aujourd'hui ; **une ligne
  d'équation touchée par une citation est surlignée en entier**.
- Affichage du « passage cité » d'un critère : la partie texte en texte, toute équation touchée
  rendue ; jamais de LaTeX brut sous les yeux de l'enseignant.
- `_ecartCitation` et le contrôle serveur `citationPresente` restent tels quels (ils comparent des
  chaînes normalisées, LaTeX compris).

### 5.5 IA de pré-correction (`functions/src/ia.ts`)

- Aucune modification du format envoyé : la réponse part telle quelle (lignes `$$…$$` comprises).
- Prompt (contrôles **et** TD) : une règle ajoutée, dans l'esprit suivant —
  « Une ligne entre `$$` et `$$` est une équation saisie par l'étudiant avec un éditeur visuel,
  stockée en LaTeX : lis-la comme la formule écrite. Pour `extrait_reponse`, cite le texte exact de la
  copie, LaTeX compris. Dans tout texte destiné à l'étudiant ou à l'enseignant (commentaires, erreurs,
  axes de progression), écris les formules en texte lisible (`Φ = U·S·ΔT`, `0,35/0,29`), jamais en
  LaTeX. »
- `VERSION_PROMPT` et `VERSION_PROMPT_TD` incrémentées.
- Conséquence voulue : le **rapport PDF** (`devoirRapport.js`, qui n'affiche que critères, commentaires
  et axes — pas les réponses) et le **retour publié des TD** (`ecranRetour`) restent en texte, sans
  KaTeX ni changement de code.

### 5.6 Code à créer / toucher (indicatif)

- `js/devoir/devoirEquation.js` (nouveau, pur, sans DOM, global `DevoirEquation` + `module.exports`) :
  `decouper(chaine)` → segments, `assembler(segments)` → chaîne, `normaliserLatex(latex)`,
  `estBlocEquation(bloc)` (règle 5.2), et `htmlReponse(chaine, {extraits})` qui produit le HTML de
  correction (KaTeX si présent, sinon repli). Chargé dans `index.html` **et** `devoir.html`.
- `js/devoir/devoirEditeurEquation.js` (nouveau, DOM, `devoir.html` seulement) : la pile de segments,
  la barre de boutons, le chargement de MathLive.
- `js/devoir/devoirEleve.js` (`_ecranCopie`), `js/devoir/devoirEleveTd.js` (`_brancherChamp` pour
  `sl-justif`), `js/devoir/devoirCorrection.js`, `js/devoir/devoirCorrectionTd.js`,
  `functions/src/ia.ts`, `devoir.html`, `index.html`, `css/styles.css` (section `.de-*`/`.dv-*`).
- Documentation : `CODEBASE_MAP.md` (fichiers touchés), `contenu.md` (deux nouveaux scripts),
  CLAUDE.md si un nouveau test s'ajoute à la liste des suites.

### 5.7 Tests

- Nouveau `node scripts/test-devoir-equation.js` : découpage/assemblage aller-retour, texte pur
  inchangé, lignes vides, `$$` isolés, virgule `{,}`, lignes multiples, rendu HTML (échappement du
  texte, repli si KaTeX absent), surlignage d'une équation citée.
- `scripts/test-devoir-ia.js` : `citationPresente` avec une citation contenant du LaTeX ; présence de
  la nouvelle règle et des nouvelles versions de prompt.
- e2e (`scripts/test-devoir-e2e.js`) : un étudiant pose une fraction **à la souris** et une unité
  via [unité] dans un bloc `calcul`, la copie est rechargée (l'équation revient dans l'éditeur), la correction l'affiche rendue
  par KaTeX ; idem dans une justification de TD ; collage bloqué dans une équation.
- Suites à faire passer, l'une après l'autre : `node scripts/devoir-emulateurs.js test fonctions`
  (134), `… test e2e` (55 + nouveaux), `node scripts/test-devoir-td.js`, `node scripts/test-devoir-suivi.js`,
  `node scripts/test-devoir-rapport.js`, plus la nouvelle suite.

### 5.8 Mise en ligne (après validation de Dylan)

1. Site : push sur `main` (GitHub Actions déploie), cache `?v=99`.
2. Fonctions (prompt) : `npx firebase deploy --only functions:devoir --project spark-learning-7d96b --force`.
3. Essai réel conseillé : deux ou trois copies avec équations passées à la vraie IA avant de s'y fier
   (la fausse IA des tests ne lit pas les formules).

## 6. Laissé au constructeur

- Détails de l'API MathLive : options (`decimalSeparator`, `mathVirtualKeyboardPolicy`, `menuItems`,
  raccourcis en ligne), format d'export compatible KaTeX, commandes d'insertion des gabarits, chemin
  des polices.
- Liste exacte et ordre des boutons de la barre (base : schéma 5.3 + lettres grecques de la palette
  actuelle) ; apparence, avec les seules variables CSS.
- Geste de suppression d'un segment ; gestion d'un segment texte ou équation vide.
- Rendu d'une ligne `$$…$$` tapée à la main par un étudiant dans un segment texte : elle sera relue
  comme une équation ; c'est acceptable (aucun risque, l'étudiant a écrit du LaTeX de lui-même).
- Découpage du travail en tâches et en commits.
