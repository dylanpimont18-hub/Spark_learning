# Mode équation — plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans (exécution native demandée par Dylan : « Implémente et push »). Étapes en cases à cocher.

**Goal:** saisie visuelle des équations (MathLive) dans les copies des contrôles et des TD, rendu KaTeX à la correction, IA informée.

**Architecture:** la valeur d'un bloc reste une chaîne ; une ligne entière `$$<latex>$$` est une équation. Un module pur (`DevoirEquation`) découpe/assemble/normalise/rend ; un module DOM (`DevoirEditeurEquation`, `devoir.html` seul) affiche la pile de segments et la barre de boutons. Le serveur ne change que par une règle de prompt.

**Tech Stack:** vanilla JS, MathLive 0.111.4 (jsDelivr), KaTeX 0.16.9 (déjà chargé), Cloud Functions TypeScript, Puppeteer + émulateurs.

**Spec:** `docs/superpowers/specs/2026-12-01-mode-equation-design.md`

## Global Constraints

- Pas de bundler ni npm côté front ; MathLive `https://cdn.jsdelivr.net/npm/mathlive@0.111.4/mathlive.min.js`, dans `devoir.html` seulement.
- `MathfieldElement.fontsDirectory = 'https://cdn.jsdelivr.net/npm/mathlive@0.111.4/fonts/'` et `soundsDirectory = null` **avant** la création du premier `<math-field>` (sinon 404 sur les polices — vérifié).
- `decimalSeparator = ','` ; `mathVirtualKeyboardPolicy = 'manual'` ; `menuItems = []` ; `inlineShortcuts = {}` ; `mathModeSpace = '\\,'` ; pas de Compute Engine.
- Virgule `{,}` ; couleurs = variables CSS ; `?v=99` sur toutes les balises locales de `index.html` et `devoir.html`.
- Ne jamais commiter `functions/package-lock.json`, `scratchpad_patch.js`, `firestore.rules`.
- Code avec antislashs écrit via Edit/Write, jamais par heredoc.

## Review Focus

1. Copie existante en texte pur : affichage et saisie identiques à aujourd'hui (un segment texte = l'ancien `textarea.de-champ[data-bloc]`) — couvert par les e2e existants inchangés.
2. Unité saisie en mode texte MathLive (`\text{W/(m}^2\text{·K)}`) : KaTeX refuse `·` en mode texte → normaliser `\text{…}` en `\mathrm{…}` (espaces → `\ `) ; test unitaire.
3. Reconstruction de l'écran pendant la frappe dans une équation (`_ecranCopie`) : focus rendu au même segment — e2e.
4. MathLive indisponible : copie composable, équations affichées par KaTeX en lecture seule, « + Équation » masqué — e2e.
5. Citation IA tombant dans une équation : jamais de LaTeX brut à l'enseignant — test unitaire `htmlCitation`.

---

### Task 1 : module pur `js/devoir/devoirEquation.js`

**Files:** Create `js/devoir/devoirEquation.js`, `scripts/test-devoir-equation.js`.

**Produces (global `DevoirEquation` + `module.exports`) :**
- `decouper(chaine) -> [{type:'texte', texte} | {type:'equation', latex}]` — ligne `^\s*\$\$(.+)\$\$\s*$` à contenu non vide = équation ; lignes texte consécutives fusionnées par `\n` ; `''` → `[{type:'texte', texte:''}]`.
- `assembler(segments) -> string` — équation `'$$' + latex + '$$'` (latex vide ignoré), join `\n`.
- `normaliserLatex(latex) -> string` — une seule ligne, `$` → `\$`, `(\d),(\d)` → `$1{,}$2`, `*` → `\times `, `\text{…}` → `\mathrm{…}` (espaces internes → `\ `), `\placeholder{}` retiré, trim.
- `estBlocEquation(bloc) -> boolean` — faux pour `type` `capture`/`court` et ids `resultat`/`unite` ; vrai pour `justification`, `long` et tout autre bloc de contrôle.
- `latexEnTexte(latex) -> string` — repli lisible sans KaTeX (`\frac{a}{b}`→`(a)/(b)`, `\cdot`→`·`, `\times`→`×`, `^{2}`→`²`, grecques, `\mathrm{x}`→`x`, `{,}`→`,`).
- `htmlEquation(latex) -> string` — `katex.renderToString(latex,{displayMode:true,throwOnError:false})` si `katex` existe, sinon `latexEnTexte` échappé.
- `htmlReponse(chaine, {extraits, surligner}) -> string` — texte : `surligner(texte, extraits)` ou échappé ; équation : `<div class="dv-eq-ligne[ dv-eq-ligne--cite]">` ; citée si un extrait normalisé (minuscules, espaces) contient son LaTeX ou y est contenu (≥ 4 caractères).
- `htmlCitation(extrait, chaine) -> string` — jamais de LaTeX brut : extrait sans `\` ni `$$` → échappé ; sinon équations de l'extrait rendues, fragment LaTeX → équations de la copie qui le contiennent rendues, à défaut `latexEnTexte`.

- [ ] Tests (`node scripts/test-devoir-equation.js`) : aller-retour `assembler(decouper(x)) === x` sur texte pur, multi-lignes, équation seule, mélange ; `$$` isolé et `$$  $$` restent du texte ; `normaliserLatex('U=0,35\\,\\text{W/(m}^2\\text{·K)}')` → `U=0{,}35\\,\\mathrm{W/(m}^2\\mathrm{·K)}` ; `\text{a b}` → `\mathrm{a\ b}` ; `2*3` → `2\times 3` ; `estBlocEquation` sur les 7 cas ; `htmlReponse` échappe `<b>` du texte, marque l'équation citée ; `htmlCitation` sans KaTeX ne contient jamais `\frac`.
- [ ] Implémenter, faire passer, commit.

### Task 2 : éditeur côté étudiant

**Files:** Create `js/devoir/devoirEditeurEquation.js` ; Modify `devoir.html`, `js/devoir/devoirEleve.js` (`_ecranCopie`, `_surSaisie`, `_insererSymbole`, `_rendre`), `js/devoir/devoirEleveTd.js` (`_brancherChamp`, `_surCollageGlobal`, `reactiver`), `css/styles.css`.

**Produces (global `DevoirEditeurEquation`) :**
- `charger() -> Promise<boolean>` — attend `customElements.whenDefined('math-field')` au plus 8 s, configure (Global Constraints) ; `disponible()` booléen.
- `htmlPile(blocId, valeur, {classes, rows, maxLength, placeholder}) -> string` — `<div class="de-eq-pile" data-pile="blocId">` ; segment texte = `<textarea class="<classes> de-eq-texte" data-bloc="blocId" data-seg="i">` (le 1er garde exactement l'apparence actuelle) ; segment équation = `<div class="de-eq-ligne" data-seg="i"><math-field class="de-eq-math" data-bloc-eq="blocId">latex échappé</math-field><button class="de-eq-suppr">×</button></div>` (sans MathLive : `htmlEquation` en lecture seule) ; boutons « + Texte » « + Équation » (`de-eq-ajout`).
- `brancher(racine, {surChange(pile, valeur), surFocus(el), surCollage(type, el) | null})` — câble textareas, math-fields, ajout/suppression, Retour arrière dans un texte vide (sauf seul segment) ; collage/dépôt dans une équation bloqués si `surCollage` fourni (capture phase sur l'hôte).
- `valeur(pile) -> string` — `assembler` des segments à l'écran, LaTeX par `getValue('latex-without-placeholders')` puis `normaliserLatex`.
- `htmlBarre() -> string` et câblage : boutons `fraction \frac{#@}{#?}`, `puissance ^{#?}`, `indice _{#?}`, `racine \sqrt{#?}`, `parenthèses \left(#?\right)`, `unité` (insère `\,` puis `switchMode text` ; second clic → `switchMode math`), `× · ≈ ≤ ≥ Δ °` et grecques `α λ η ρ θ Φ π Ω µ σ`. `mousedown` preventDefault (garde le focus).
- `figer(racine, bool)` — `readOnly` des math-fields, `disabled` des boutons.
- `foyer(racine) / restaurer(racine, f)` — `{bloc, seg, debut, fin}` pour `_ecranCopie`.

- [ ] Intégration contrôles : `estBlocEquation(b)` → `htmlPile` ; sinon textarea actuelle. La palette `SYMBOLES` reste pour les textareas ; la barre d'équation s'affiche quand une équation a le focus.
- [ ] Intégration TD : `justification` et `long` → la textarea du sujet est remplacée par la pile (classes `sl-justif`/`sl-champ dv-td-champ` conservées sur le 1er segment, libellé « Justification » gardé) ; `_surCollageGlobal` ignore `math-field`.
- [ ] `devoir.html` : script MathLive (defer) avant `devoirEquation.js` + `devoirEditeurEquation.js` ; `?v=99`.
- [ ] Vérif manuelle rapide (émulateur) puis commit.

### Task 3 : correction enseignant

**Files:** Modify `js/devoir/devoirCorrection.js` (`_htmlExercice`, citation dans `_htmlFiche`), `js/devoir/devoirCorrectionTd.js` (`_htmlReponse`, citation), `index.html` (charger `devoirEquation.js`, `?v=99` partout).

- [ ] Réponse : `DevoirEquation.htmlReponse(texte, {extraits, surligner: b.long ? C._surligner : null})` ; passage cité : `DevoirEquation.htmlCitation(extrait, texteCopie)`. Commit.

### Task 4 : IA

**Files:** Modify `functions/src/ia.ts`, `scripts/test-devoir-ia.js`.

- [ ] Règle ajoutée avant « Ne mentionne pas ces règles » (évaluations : 15 → la nouvelle, 16 = Ne mentionne… ; TD : 18 → nouvelle, 19) ; texte : « Une ligne écrite entre $$ et $$ est une équation saisie par l'étudiant avec un éditeur visuel et enregistrée en LaTeX : lis-la comme la formule écrite (\frac{a}{b} est une fraction, \mathrm{…} une unité). Pour « extrait_reponse », cite le texte exact de la copie, LaTeX compris. Dans tout texte destiné à l'étudiant ou à l'enseignant (justifications, commentaires, erreurs, axes de progression), écris les formules en texte lisible (Φ = U·S·ΔT, 0,35/0,29), jamais en LaTeX. »
- [ ] `VERSION_PROMPT = '2026-12-01.1'`, `VERSION_PROMPT_TD = 'td-2026-12-01.1'` ; tests mis à jour (règles 1..16, `\n16\. Ne mentionne`, versions TD) + `citationPresente` avec une ligne `$$\frac{0{,}35}{0{,}29}$$`.
- [ ] `cd functions && npm run build` ; `node scripts/devoir-emulateurs.js test ia` ; commit.

### Task 5 : e2e

**Files:** Modify `scripts/test-devoir-e2e.js` (nouvelle `suiteEquation`).

- [ ] Contrôle : clic « + Équation » dans `calcul`, clic [fraction], frappe `0,35`, ↓, `0,29`, clic [unité], frappe `W`; blur → copie serveur contient `$$\frac{0{,}35}{0{,}29}\,\mathrm{W}$$` ; rechargement → math-field avec la même valeur ; collage synthétique dans la math-field bloqué (événement `paste_blocked`).
- [ ] Correction : la carte affiche `.dv-eq-ligne .katex`, aucun `\frac` en texte visible.
- [ ] MathLive bloqué (`page.setRequestInterception`, URL mathlive) : copie s'affiche, pas de bouton « + Équation », équation existante rendue par KaTeX.
- [ ] TD : justification avec une équation enregistrée dans `blocs.jN`.

### Task 6 : documentation, suites, mise en ligne

- [ ] `CODEBASE_MAP.md` (fichiers touchés + 2 nouveaux), `contenu.md` (2 scripts), CLAUDE.md (nouvelle suite de tests).
- [ ] Suites : `test-devoir-equation`, `test-devoir-td`, `test-devoir-suivi`, `test-devoir-rapport`, `devoir-emulateurs.js test fonctions`, puis `… test e2e`.
- [ ] Commit (sans les fichiers interdits), push `main`, `npx firebase deploy --only functions:devoir --project spark-learning-7d96b --force`.
