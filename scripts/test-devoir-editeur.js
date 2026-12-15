// Tests de l'éditeur de réponse (js/devoir/devoirEditeurEquation.js) dans un vrai navigateur,
// sans émulateur : annulation (Ctrl+Z, Ctrl+Y, Ctrl+Maj+Z) commune au texte et aux équations,
// et protection des équations contre un Retour arrière (simple ou maintenu).
// Lancer : node scripts/test-devoir-editeur.js   (réseau requis : MathLive et KaTeX par jsDelivr)
'use strict';
const assert = require('assert');
const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const RACINE = path.join(__dirname, '..');
const NBSP = ' ';

// Page d'essai : l'éditeur seul, dans la mise en page de devoir.html (#devoir décalé par la palette).
const BANC = `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.47/dist/katex.min.css" />
<link rel="stylesheet" href="/css/styles.css" />
<script src="https://cdn.jsdelivr.net/npm/katex@0.16.47/dist/katex.min.js"></script>
<script src="/js/devoir/devoirOutils.js"></script>
<script src="/js/devoir/devoirEquation.js"></script>
<script src="/js/devoir/devoirEditeurEquation.js"></script>
</head><body class="de-page"><div id="devoir"><div id="racine"></div></div>
<script>
window.journal = [];
window.collages = [];
window.monter = function (valeur, opts) {
  var o = opts || {};
  var r = document.getElementById('racine');
  r.innerHTML = DevoirEditeurEquation.htmlPile('reponse', valeur || '', { classes: 'de-champ', rows: 10, maxLength: o.max || 2000, etiquette: 'Réponse' });
  DevoirEditeurEquation.brancher(r, {
    surChange: function (b, v) { window.journal.push(v); },
    cleHistorique: o.cle ? function (blocId) { return o.cle + '|' + blocId; } : undefined,
    // o.collage : 'bloque' (règle du devoir) ou 'permis' (l'hôte renvoie false : on laisse passer)
    collage: o.collage ? function (type, blocId, texte) { window.collages.push([type, blocId, texte]); return o.collage === 'permis' ? false : undefined; } : undefined
  });
};
</script></body></html>`;

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
function serveur() {
  return new Promise((ok) => {
    const s = http.createServer((req, res) => {
      const u = decodeURIComponent(req.url.split('?')[0]);
      if (u === '/banc.html') { res.writeHead(200, { 'Content-Type': TYPES['.html'] }); return res.end(BANC); }
      const f = path.join(RACINE, u);
      if (!f.startsWith(RACINE)) { res.writeHead(403); return res.end(); }
      fs.readFile(f, (e, d) => {
        if (e) { res.writeHead(404); return res.end(); }
        res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
        res.end(d);
      });
    });
    s.listen(0, '127.0.0.1', () => ok(s));
  });
}

const pause = (ms) => new Promise((r) => setTimeout(r, ms));
// Valeur lisible : espaces insécables en espaces, sans blancs aux extrémités.
const net = (v) => String(v).replace(new RegExp(NBSP, 'g'), ' ').replace(/ +/g, ' ').trim();

let ok = 0;
async function test(nom, f) {
  try { await f(); ok++; console.log('  ✓ ' + nom); } catch (e) { console.error('  ✗ ' + nom + '\n    ' + e.message); process.exitCode = 1; }
}

(async () => {
  const s = await serveur();
  const nav = await puppeteer.launch({ headless: 'new' });
  const page = await nav.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  page.on('pageerror', (e) => { console.error('  ✗ erreur dans la page : ' + e.message); process.exitCode = 1; });
  await page.goto('http://127.0.0.1:' + s.address().port + '/banc.html', { waitUntil: 'networkidle0' });
  await page.evaluate(() => window.monter(''));
  await page.waitForFunction(() => DevoirEditeurEquation.disponible(), { timeout: 30000 });

  const val = () => page.evaluate(() => DevoirEditeurEquation.valeur(document.querySelector('.de-eq-pile')));
  const raccourci = async (touche, maj) => {
    await page.keyboard.down('Control');
    if (maj) await page.keyboard.down('Shift');
    await page.keyboard.press(touche);
    if (maj) await page.keyboard.up('Shift');
    await page.keyboard.up('Control');
    await pause(150);
  };
  const annuler = () => raccourci('z');
  const retablir = () => raccourci('y');
  const monter = async (v, opts) => { await page.evaluate((v, o) => window.monter(v, o), v, opts || {}); await pause(400); };
  const curseurFin = () => page.evaluate(() => {
    const z = document.querySelector('.de-eq-zone');
    z.focus();
    const r = document.createRange();
    r.selectNodeContents(z);
    r.collapse(false);
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
  });
  const nouvelleEquation = async () => { await page.click('.de-eq-ajout'); await pause(250); };
  const sortirAdroite = async () => { await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight'); await pause(80); };
  const nbEquations = () => page.evaluate(() => document.querySelectorAll('.de-eq-inline').length);
  const focusDans = () => page.evaluate(() => {
    const a = document.activeElement;
    if (a.tagName === 'MATH-FIELD') return 'equation:' + Array.from(document.querySelectorAll('math-field')).indexOf(a);
    return a.classList.contains('de-eq-zone') ? 'texte' : a.tagName;
  });

  await test('Ctrl+Z remonte le texte et les équations dans l\'ordre, jusqu\'à la réponse vide', async () => {
    await monter('');
    await page.click('.de-eq-zone');
    await page.keyboard.type('Bonjour ');
    await nouvelleEquation();
    await page.keyboard.type('x^2');
    await sortirAdroite();
    await page.keyboard.type('fin');
    assert.strictEqual(net(await val()), 'Bonjour $x^2$ fin');
    await annuler();
    assert.strictEqual(net(await val()), 'Bonjour $x^2$', 'le texte tapé après l\'équation part d\'abord');
    await annuler();
    assert.strictEqual(net(await val()), 'Bonjour', 'puis l\'équation, d\'un seul geste');
    await annuler();
    assert.strictEqual(net(await val()), '', 'puis le texte tapé avant l\'équation');
    await annuler();
    assert.strictEqual(net(await val()), '', 'rien de plus à annuler');
  });

  await test('Ctrl+Y et Ctrl+Maj+Z rétablissent ce qui a été annulé', async () => {
    await retablir();
    assert.strictEqual(net(await val()), 'Bonjour');
    await raccourci('z', true);
    assert.strictEqual(net(await val()), 'Bonjour $x^2$');
    await retablir();
    assert.strictEqual(net(await val()), 'Bonjour $x^2$ fin');
    await retablir();
    assert.strictEqual(net(await val()), 'Bonjour $x^2$ fin', 'rien de plus à rétablir');
  });

  await test('Ctrl+Z dans une équation annule cette équation, jamais une autre', async () => {
    await monter('Avant $a=1$ milieu $b=2$ fin');
    const champs = await page.$$('math-field');
    await champs[0].click();
    await pause(150);
    await page.keyboard.press('End');
    await page.keyboard.type('+3');
    assert.strictEqual(net(await val()), 'Avant $a=1+3$ milieu $b=2$ fin');
    await annuler();
    assert.strictEqual(net(await val()), 'Avant $a=1$ milieu $b=2$ fin');
    assert.strictEqual(await focusDans(), 'equation:0', 'le curseur reste dans l\'équation annulée');
    await annuler();
    assert.strictEqual(net(await val()), 'Avant $a=1$ milieu $b=2$ fin', 'la réponse chargée n\'est pas annulée');
  });

  await test('la frappe s\'annule mot par mot, pas lettre par lettre ni phrase entière', async () => {
    await monter('');
    await page.click('.de-eq-zone');
    await page.keyboard.type('le flux vaut');
    await annuler();
    assert.strictEqual(net(await val()), 'le flux');
    await annuler();
    assert.strictEqual(net(await val()), 'le');
  });

  await test('Retour arrière à côté d\'une équation : la sélectionne d\'abord, la supprime au second appui', async () => {
    await monter('avant $a+b$ apres');
    await page.evaluate(() => {
      const z = document.querySelector('.de-eq-zone');
      z.focus();
      const t = z.querySelector('.de-eq-inline').nextSibling;
      const r = document.createRange(); r.setStart(t, 0); r.collapse(true);
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
    });
    await page.keyboard.press('Backspace');
    await pause(100);
    assert.strictEqual(net(await val()), 'avant $a+b$ apres', 'premier appui : rien n\'est effacé');
    assert.strictEqual(await page.evaluate(() => document.querySelectorAll('.de-eq-inline--choisie').length), 1, 'l\'équation est mise en évidence');
    await page.keyboard.press('Backspace');
    await pause(100);
    assert.strictEqual(net(await val()), 'avant apres', 'second appui : l\'équation est supprimée');
    await annuler();
    assert.strictEqual(net(await val()), 'avant $a+b$ apres', 'Ctrl+Z rend l\'équation supprimée');
    assert.strictEqual(await nbEquations(), 1);
  });

  await test('Retour arrière maintenu : s\'arrête devant une équation, sans rien effacer d\'autre', async () => {
    await monter('Donnees : $U=230\\,\\mathrm{V}$ et $I=2\\,\\mathrm{A}$\nFormule : $P=U\\times I$\nCalcul : $P=230\\times2=460\\,\\mathrm{W}$ ok');
    await curseurFin();
    for (let i = 0; i < 25; i++) { await page.keyboard.down('Backspace'); await pause(30); }
    await page.keyboard.up('Backspace');
    await pause(150);
    const v = net(await val());
    assert.ok(v.endsWith('$P=230\\times2=460\\,\\mathrm{W}$'), 'la touche maintenue s\'arrête à la dernière équation : ' + v);
    assert.strictEqual(await nbEquations(), 4, 'aucune équation effacée');
  });

  await test('Retour arrière maintenu dans une équation : la vide, mais ne la supprime pas', async () => {
    await monter('avant $ab$ apres');
    const champs = await page.$$('math-field');
    await champs[0].click();
    await pause(150);
    await page.keyboard.press('End');
    for (let i = 0; i < 8; i++) { await page.keyboard.down('Backspace'); await pause(30); }
    await page.keyboard.up('Backspace');
    await pause(150);
    assert.strictEqual(await nbEquations(), 1, 'le cadre de l\'équation reste');
    assert.strictEqual(net(await val()), 'avant apres');
    await annuler();
    assert.strictEqual(net(await val()), 'avant $ab$ apres', 'Ctrl+Z rend son contenu');
  });

  await test('Ctrl+Z défait une fraction de la palette, sans laisser de cadre vide', async () => {
    await monter('');
    await page.click('.de-eq-zone');
    await page.keyboard.type('Rendement ');
    await page.click('.de-eq-palette [data-section="structures"] [data-cmd="fraction"]');
    await pause(300);
    await page.keyboard.type('3');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.type('4');
    await pause(80);
    assert.strictEqual(net(await val()), 'Rendement $\\frac34$');
    // Dénominateur, numérateur, puis la fraction elle-même : trois gestes au plus.
    let n = 0;
    while (n < 3 && net(await val()) !== 'Rendement') { await annuler(); n++; }
    assert.strictEqual(net(await val()), 'Rendement', 'après ' + n + ' Ctrl+Z');
    assert.strictEqual(await nbEquations(), 0, 'plus de cadre d\'équation vide');
  });

  await test('l\'historique survit à la reconstruction de l\'écran (même clé)', async () => {
    await monter('', { cle: 'copie1|ex1' });
    await page.click('.de-eq-zone');
    await page.keyboard.type('un deux');
    const v = await val();
    await monter(v, { cle: 'copie1|ex1' });
    await curseurFin();
    await annuler();
    assert.strictEqual(net(await val()), 'un');
  });

  await test('copie figée : Ctrl+Z ne change rien', async () => {
    await monter('texte $x$');
    await page.click('.de-eq-zone');
    await page.keyboard.type(' plus');
    await page.evaluate(() => DevoirEditeurEquation.figer(document.getElementById('racine'), true));
    await annuler();
    assert.strictEqual(net(await val()), 'texte $x$ plus');
  });

  await test('Ctrl+Z reste rapide avec beaucoup d\'équations', async () => {
    const lignes = [];
    for (let k = 0; k < 30; k++) lignes.push('Etape ' + k + ' : $\\Phi_{' + k + '}=\\frac{0{,}35}{0{,}29}$');
    await monter(lignes.join('\n'), { max: 6000 });
    await curseurFin();
    await page.keyboard.type(' fin');
    const t0 = Date.now();
    await annuler();
    const duree = Date.now() - t0 - 150;
    assert.ok(net(await val()).endsWith('\\frac{0{,}35}{0{,}29}$'), net(await val()).slice(-40));
    assert.ok(duree < 400, 'annulation en ' + duree + ' ms');
  });

  await test('collage dans une équation : l\'hôte reçoit le texte collé (3e argument) et décide', async () => {
    const coller = (texte) => page.evaluate((t) => {
      const mf = document.querySelector('.de-eq-pile math-field');
      const dt = new DataTransfer();
      dt.setData('text/plain', t);
      const ev = new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true, composed: true });
      mf.dispatchEvent(ev);
      return ev.defaultPrevented;
    }, texte);
    await monter('', { collage: 'bloque' });
    await page.evaluate(() => { window.collages = []; });
    await page.click('.de-eq-zone');
    await nouvelleEquation();
    assert.strictEqual(await coller('x^2+1'), true, 'collage refusé par l\'hôte : bloqué');
    let journal = await page.evaluate(() => window.collages);
    assert.deepStrictEqual(journal.map((c) => [c[0], c[2]]), [['paste_blocked', 'x^2+1']]);
    await monter('', { collage: 'permis' });
    await page.evaluate(() => { window.collages = []; });
    await page.click('.de-eq-zone');
    await nouvelleEquation();
    assert.strictEqual(await coller('y'), false, 'collage permis par l\'hôte : l\'éditeur le laisse passer');
    journal = await page.evaluate(() => window.collages);
    assert.deepStrictEqual(journal.map((c) => c[2]), ['y']);
  });

  await nav.close();
  s.close();
  console.log(ok + ' test(s) réussi(s)');
})().catch((e) => { console.error(e); process.exit(1); });
