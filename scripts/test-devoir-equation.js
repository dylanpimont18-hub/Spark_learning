// Tests du mode équation (js/devoir/devoirEquation.js), sans navigateur.
// Lancer : node scripts/test-devoir-equation.js
'use strict';
const assert = require('assert');
const path = require('path');
const E = require(path.join(__dirname, '..', 'js', 'devoir', 'devoirEquation.js'));

let ok = 0;
function test(nom, f) {
  try { f(); ok++; console.log('  ✓ ' + nom); } catch (e) { console.error('  ✗ ' + nom + '\n    ' + e.message); process.exitCode = 1; }
}

const eq = (latex) => ({ type: 'equation', latex });
const tx = (texte) => ({ type: 'texte', texte });

test('texte pur : un seul segment texte, aller-retour identique', () => {
  const s = 'Le flux vaut U × S × ΔT\navec U en W/(m²·K).';
  assert.deepStrictEqual(E.decouper(s), [tx(s)]);
  assert.strictEqual(E.assembler(E.decouper(s)), s);
});

test('chaîne vide : un segment texte vide', () => {
  assert.deepStrictEqual(E.decouper(''), [tx('')]);
  assert.deepStrictEqual(E.decouper(undefined), [tx('')]);
  assert.strictEqual(E.assembler([tx('')]), '');
});

test('mélange texte / équations, aller-retour', () => {
  const s = 'Le flux traversant la paroi vaut :\n$$\\Phi=U\\cdot S\\cdot\\Delta T$$\navec U en W/(m²·K)\net S en m².\n$$U=\\frac{0{,}35}{0{,}29}$$';
  assert.deepStrictEqual(E.decouper(s), [
    tx('Le flux traversant la paroi vaut :'), eq('\\Phi=U\\cdot S\\cdot\\Delta T'),
    tx('avec U en W/(m²·K)\net S en m².'), eq('U=\\frac{0{,}35}{0{,}29}')
  ]);
  assert.strictEqual(E.assembler(E.decouper(s)), s);
});

test('équation seule, et équations consécutives', () => {
  assert.deepStrictEqual(E.decouper('$$a$$'), [eq('a')]);
  assert.deepStrictEqual(E.decouper('$$a$$\n$$b$$'), [eq('a'), eq('b')]);
  assert.strictEqual(E.assembler([eq('a'), eq('b')]), '$$a$$\n$$b$$');
});

test('espaces de bord tolérés autour d\'une ligne d\'équation', () => {
  assert.deepStrictEqual(E.decouper('  $$ x^2 $$  '), [eq('x^2')]);
});

test('$$ isolé ou vide : reste du texte', () => {
  assert.deepStrictEqual(E.decouper('$$'), [tx('$$')]);
  assert.deepStrictEqual(E.decouper('$$   $$'), [tx('$$   $$')]);
  assert.deepStrictEqual(E.decouper('prix : 3 $$ et $$ 4'), [tx('prix : 3 $$ et $$ 4')]);
});

test('assembler ignore une équation vide', () => {
  assert.strictEqual(E.assembler([tx('a'), eq(''), eq('  '), tx('b')]), 'a\nb');
});

test('normaliserLatex : virgule décimale {,}', () => {
  assert.strictEqual(E.normaliserLatex('U=0,35'), 'U=0{,}35');
  assert.strictEqual(E.normaliserLatex('U=0{,}35'), 'U=0{,}35');
});

test('normaliserLatex : unité saisie en mode texte → \\mathrm (KaTeX refuse · en texte)', () => {
  assert.strictEqual(E.normaliserLatex('U=0,35\\,\\text{W/(m}^2\\text{·K)}'), 'U=0{,}35\\,\\mathrm{W/(m}^2\\mathrm{·K)}');
  assert.strictEqual(E.normaliserLatex('\\text{a b}'), '\\mathrm{a\\ b}');
  assert.strictEqual(E.normaliserLatex('\\text{a{b}c}'), '\\mathrm{a{b}c}');
});

test('normaliserLatex : ², ³ et ° tapés dans une unité deviennent des exposants', () => {
  assert.strictEqual(E.normaliserLatex('\\text{m²·K}'), '\\mathrm{m^{2}·K}');
  assert.strictEqual(E.normaliserLatex('\\text{m³/h}'), '\\mathrm{m^{3}/h}');
  assert.strictEqual(E.normaliserLatex('20\\,\\text{°C}'), '20\\,\\mathrm{^{\\circ}C}');
});

test('normaliserLatex : étoile → ×, une ligne, sans $ ni espace réservé', () => {
  assert.strictEqual(E.normaliserLatex('2*3'), '2\\times 3');
  assert.strictEqual(E.normaliserLatex('a\n  b'), 'a b');
  assert.strictEqual(E.normaliserLatex('5$'), '5\\$');
  assert.strictEqual(E.normaliserLatex('\\frac{\\placeholder{}}{2}'), '\\frac{}{2}');
  assert.strictEqual(E.normaliserLatex('  x  '), 'x');
});

test('estBlocEquation : blocs libres oui, résultat/unité/champs courts/captures non', () => {
  assert.strictEqual(E.estBlocEquation({ id: 'methode' }), true);
  assert.strictEqual(E.estBlocEquation({ id: 'calcul' }), true);
  assert.strictEqual(E.estBlocEquation({ id: 'redaction', long: true }), true);
  assert.strictEqual(E.estBlocEquation({ id: 'resultat' }), false);
  assert.strictEqual(E.estBlocEquation({ id: 'unite' }), false);
  assert.strictEqual(E.estBlocEquation({ id: 'j3', type: 'justification' }), true);
  assert.strictEqual(E.estBlocEquation({ id: 'c4', type: 'long' }), true);
  assert.strictEqual(E.estBlocEquation({ id: 'c1', type: 'court' }), false);
  assert.strictEqual(E.estBlocEquation({ id: 'k1', type: 'capture' }), false);
  assert.strictEqual(E.estBlocEquation(null), false);
});

test('latexEnTexte : repli lisible, sans commande LaTeX', () => {
  const t = E.latexEnTexte('U=\\frac{0{,}35}{0{,}29}\\,\\mathrm{W/(m}^{2}\\mathrm{\\cdot K)}');
  assert.strictEqual(t, 'U=(0,35)/(0,29) W/(m²·K)');
  assert.strictEqual(E.latexEnTexte('\\Phi=U\\times S\\times\\Delta T'), 'Φ=U×S×ΔT');
  assert.strictEqual(E.latexEnTexte('\\sqrt{2}\\approx 1{,}41'), '√(2)≈1,41');
  assert.ok(!/\\/.test(E.latexEnTexte('\\frac12+\\left(a\\right)_{th}')));
});

test('htmlReponse sans KaTeX : texte échappé, équation en repli lisible', () => {
  const h = E.htmlReponse('Voir <b>ceci</b>\n$$\\frac{1}{2}$$', {});
  assert.ok(h.includes('Voir &lt;b&gt;ceci&lt;/b&gt;'));
  assert.ok(!h.includes('<b>'));
  assert.ok(h.includes('class="dv-eq-ligne"'));
  assert.ok(h.includes('(1)/(2)'));
  assert.ok(!h.includes('\\frac'));
});

test('htmlReponse : texte passé à surligner, équation citée marquée', () => {
  const vus = [];
  const surligner = (t, x) => { vus.push([t, x]); return '[S]' + t; };
  const h = E.htmlReponse('Intro\n$$U=\\frac{0{,}35}{0{,}29}$$\n$$x$$', { extraits: ['U = \\frac{0{,}35}{0{,}29}'], surligner });
  assert.deepStrictEqual(vus, [['Intro', ['U = \\frac{0{,}35}{0{,}29}']]]);
  assert.ok(h.includes('[S]Intro'));
  assert.strictEqual((h.match(/dv-eq-ligne--cite/g) || []).length, 1, 'seule l\'équation citée est marquée');
});

test('htmlReponse : citation qui englobe la ligne $$…$$ entière', () => {
  const h = E.htmlReponse('$$\\Phi=U\\cdot S$$', { extraits: ['$$\\Phi=U\\cdot S$$'] });
  assert.ok(h.includes('dv-eq-ligne--cite'));
});

test('htmlCitation : texte simple échappé tel quel', () => {
  assert.strictEqual(E.htmlCitation('le <PCI>', 'le <PCI> oublie'), 'le &lt;PCI&gt;');
});

test('htmlCitation : jamais de LaTeX brut (ligne entière, fragment, inconnu)', () => {
  const copie = 'On a :\n$$U=\\frac{0{,}35}{0{,}29}$$';
  [ '$$U=\\frac{0{,}35}{0{,}29}$$', '\\frac{0{,}35}{0{,}29}', 'On a : \\frac{9}{8}' ].forEach((x) => {
    const h = E.htmlCitation(x, copie);
    assert.ok(!/\\frac|\$\$/.test(h), x + ' → ' + h);
  });
  assert.ok(E.htmlCitation('\\frac{0{,}35}{0{,}29}', copie).includes('(0,35)/(0,29)'));
});

test('htmlCitation : équation citée sans antislash (U=0{,}35) rendue, pas recopiée brute', () => {
  const copie = 'On a :\n$$U=0{,}35\\,\\mathrm{W}$$';
  const h = E.htmlCitation('U=0{,}35', copie);
  assert.ok(!/\{,\}|\\mathrm/.test(h), h);
  assert.ok(h.includes('U=0,35'), h);
  assert.ok(!/\{,\}/.test(E.htmlCitation('x^{2}', 'rien')), 'fragment LaTeX hors copie : repli lisible');
});

test('htmlEquation : LaTeX que KaTeX refuse → repli lisible, jamais le source en rouge', () => {
  global.katex = { renderToString: () => '<span class="katex-error" title="ParseError">\\frac{1}{</span>' };
  try {
    const h = E.htmlEquation('\\frac{1}{');
    assert.ok(!/katex-error|\\frac/.test(h), h);
    assert.ok(h.includes('dv-eq-repli'));
  } finally { delete global.katex; }
});

// ── Éditeur (HTML d'une pile) et correction : chargés comme dans le navigateur ──
const fs = require('fs');
const vm = require('vm');
global.DevoirEquation = E;
global.DevoirAdmin = { _esc: (s) => String(s === undefined || s === null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;') };
['devoirEditeurEquation.js', 'devoirCorrection.js'].forEach((f) => vm.runInThisContext(fs.readFileSync(path.join(__dirname, '..', 'js', 'devoir', f), 'utf8'), { filename: f }));

test('htmlPile : chaque champ de texte porte le libellé du bloc (lecteurs d\'écran)', () => {
  const h = DevoirEditeurEquation.htmlPile('calcul', 'a\n$$x$$\nb', { etiquette: 'Calcul "posé"' });
  const champs = h.match(/<textarea[^>]*>/g);
  assert.strictEqual(champs.length, 2);
  champs.forEach((t) => assert.ok(/aria-label="Calcul &quot;posé&quot;"/.test(t), t));
  assert.ok(/data-etiquette="Calcul &quot;posé&quot;"/.test(h), 'libellé gardé sur la pile pour les lignes ajoutées');
});

test('htmlPile : seul le premier champ a la hauteur du bloc, les suivants sont des lignes de suite', () => {
  const champs = DevoirEditeurEquation.htmlPile('redaction', 'a\n$$x$$\nb', { classes: 'de-champ de-champ--long', rows: 8 }).match(/<textarea[^>]*>/g);
  assert.ok(!/de-eq-texte--suite/.test(champs[0]) && /rows="8"/.test(champs[0]), champs[0]);
  assert.ok(/de-eq-texte--suite/.test(champs[1]) && /rows="2"/.test(champs[1]), champs[1]);
});

test('correction : l\'équation citée n\'est marquée que dans un bloc rédigé, comme le texte', () => {
  const copie = 'On pose\n$$U=\\frac{1}{2}$$';
  const extraits = ['U=\\frac{1}{2}', 'On pose'];
  const court = DevoirCorrection._htmlReponse({ id: 'calcul' }, copie, extraits);
  assert.ok(!/dv-eq-ligne--cite|dc-cite/.test(court), court);
  const long = DevoirCorrection._htmlReponse({ id: 'redaction', long: true }, copie, extraits);
  assert.ok(/dv-eq-ligne--cite/.test(long) && /dc-cite/.test(long), long);
});

console.log(ok + ' test(s) réussi(s)');
