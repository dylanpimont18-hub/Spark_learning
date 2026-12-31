// Tests de la partie pure de js/devoir/devoirAdmin.js : recherche texte dans la banque
// d'exercices (titre, identifiant, étiquettes, chapitre ; sans casse ni accents).
// Usage : node scripts/test-devoir-admin.js
const assert = require('assert');
global.DevoirOutils = require('../js/devoir/devoirOutils.js');   // fonctions communes (esc, ms, fr, duree…)
global.DevoirEngine = require('../js/devoir/devoirEngine.js');   // intitulés des chapitres
const A = require('../js/devoir/devoirAdmin.js');

let passes = 0;
function test(nom, fn) {
  try { fn(); passes++; console.log('  ok  ' + nom); }
  catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; }
}

const ex = { id: 'ch03-point-de-rosee', titre: 'Température de rosée d’une paroi', chapitre: '03', tags: ['Hygrométrie', 'DS 03'] };

test('normalisation : casse, accents, apostrophe typographique, ligatures, espaces', () => {
  assert.strictEqual(A.normaliserRecherche('  Température   de ROSÉE d’une  '), 'temperature de rosee d\'une');
  assert.strictEqual(A.normaliserRecherche('Cœur ÉLÈVE'), 'coeur eleve');
  assert.strictEqual(A.normaliserRecherche(null), '');
});
test('recherche vide ou faite d\'espaces : tout correspond', () => {
  assert.strictEqual(A.correspondRecherche(ex, ''), true);
  assert.strictEqual(A.correspondRecherche(ex, '   '), true);
  assert.strictEqual(A.correspondRecherche(ex, undefined), true);
});
test('titre, sans casse ni accents', () => {
  assert.strictEqual(A.correspondRecherche(ex, 'temperature ROSEE'), true);
  assert.strictEqual(A.correspondRecherche(ex, "d'une paroi"), true);
});
test('identifiant et étiquettes', () => {
  assert.strictEqual(A.correspondRecherche(ex, 'point-de-rosee'), true);
  assert.strictEqual(A.correspondRecherche(ex, 'hygrometrie'), true);
  assert.strictEqual(A.correspondRecherche(ex, 'ds 03'), true);
});
test('chapitre : numéro et intitulé du chapitre', () => {
  assert.strictEqual(A.correspondRecherche(ex, '03'), true);
  assert.strictEqual(A.correspondRecherche(ex, 'hygrothermie'), true);
});
test('tous les mots doivent figurer, dans n\'importe quel ordre', () => {
  assert.strictEqual(A.correspondRecherche(ex, 'paroi rosée'), true);
  assert.strictEqual(A.correspondRecherche(ex, 'paroi débit'), false);
});
test('exercice sans étiquettes ni titre : pas d\'erreur', () => {
  assert.strictEqual(A.correspondRecherche({ id: 'x-1', chapitre: '02' }, 'x-1'), true);
  assert.strictEqual(A.correspondRecherche({ id: 'x-1', tags: 'pas une liste' }, 'liste'), false);
  assert.strictEqual(A.correspondRecherche(null, 'x'), false);
});
test('filtres combinés : chapitre, genre et recherche', () => {
  A._exercices = [
    ex,
    { id: 'ch03-cours-1', titre: 'Définir le point de rosée', chapitre: '03', type: 'redige', categorie: 'cours', tags: [] },
    { id: 'ch02-tube', titre: 'Déperdition d’un tube', chapitre: '02', tags: [] }
  ];
  A._filtreChapitre = ''; A._filtreGenre = ''; A._recherche = 'rosee';
  assert.deepStrictEqual(A._exercicesFiltres().map((x) => x.id), ['ch03-point-de-rosee', 'ch03-cours-1']);
  A._filtreGenre = 'exercices';
  assert.deepStrictEqual(A._exercicesFiltres().map((x) => x.id), ['ch03-point-de-rosee']);
  A._filtreGenre = 'cours';
  assert.deepStrictEqual(A._exercicesFiltres().map((x) => x.id), ['ch03-cours-1']);
  A._filtreGenre = ''; A._filtreChapitre = '02';
  assert.deepStrictEqual(A._exercicesFiltres().map((x) => x.id), []);
  A._recherche = '';
  assert.deepStrictEqual(A._exercicesFiltres().map((x) => x.id), ['ch02-tube']);
});

// Bandeau « à corriger » (2026-12-19) : lecture lourde gardée 2 minutes, partagée si deux
// demandes se croisent, relue aussitôt après une action envoyée au serveur ou si on la force.
async function testsBandeau() {
  global.document = { getElementById: () => null };
  let lectures = 0;
  let resoudre = null;
  global.DevoirStore = { listACorriger: () => new Promise((r) => { lectures++; resoudre = () => r({ aPreCorriger: [], aValider: ['x'], enCours: [] }); }) };
  const t = async (nom, fn) => { try { await fn(); passes++; console.log('  ok  ' + nom); } catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; } };
  await t('bandeau : deux demandes croisées = une seule lecture', async () => {
    const p1 = A._majACorriger(); const p2 = A._majACorriger();
    assert.strictEqual(lectures, 1);
    resoudre(); await p1; await p2;
    assert.deepStrictEqual(A._aCorriger.aValider, ['x']);
  });
  await t('bandeau : relu au plus toutes les 2 minutes en changeant de sous-onglet', async () => {
    await A._majACorriger();
    assert.strictEqual(lectures, 1, 'pas de relecture avant 2 minutes');
    A._aCorrigerLuA = Date.now() - A.ACORRIGER_FRAIS_MS - 1;
    const p = A._majACorriger(); resoudre(); await p;
    assert.strictEqual(lectures, 2, 'relu après 2 minutes');
  });
  await t('bandeau : relu aussitôt après une action (invalider) ou si forcé', async () => {
    A.invaliderACorriger();
    let p = A._majACorriger(); resoudre(); await p;
    assert.strictEqual(lectures, 3);
    p = A._majACorriger(true); resoudre(); await p;
    assert.strictEqual(lectures, 4);
  });
  await t('bandeau : forcé pendant une lecture, relu une fois de plus après elle', async () => {
    A.invaliderACorriger();
    const p1 = A._majACorriger();
    const p2 = A._majACorriger(true);
    assert.strictEqual(lectures, 5);
    resoudre(); await p1;
    await new Promise((r) => setTimeout(r, 0));
    assert.strictEqual(lectures, 6, 'seconde lecture partie après la première');
    resoudre(); await p2;
  });
  await t('bandeau : une lecture en échec ne bloque pas la suivante', async () => {
    global.DevoirStore = { listACorriger: () => { lectures++; return Promise.reject(new Error('réseau')); } };
    const erreur = console.error; console.error = () => {};
    A.invaliderACorriger();
    await A._majACorriger(true);
    console.error = erreur;
    assert.strictEqual(A._aCorrigerEnVol, null);
    assert.deepStrictEqual(A._aCorriger.aValider, ['x'], 'derniers chiffres connus gardés');
  });
}

// ── Import d'un lot : motifs exécutables refusés, HTML légitime permis (2026-12-31) ──────────
test('motifs exécutables : balises script/iframe/object/embed, attribut on…=, javascript:, srcdoc', () => {
  assert.strictEqual(A.motifExecutable('<script>alert(1)</script>'), 'balise <script>');
  assert.strictEqual(A.motifExecutable('avant < SCRIPT src=x>'), 'balise <script>');
  assert.strictEqual(A.motifExecutable('<iframe src="x"></iframe>'), 'balise <iframe>');
  assert.strictEqual(A.motifExecutable('<object data="x">'), 'balise <object>');
  assert.strictEqual(A.motifExecutable('<embed src="x">'), 'balise <embed>');
  assert.strictEqual(A.motifExecutable('<img src=x onerror=alert(1)>'), 'attribut d\'événement (on…=)');
  assert.strictEqual(A.motifExecutable('<svg/onload=alert(1)>'), 'attribut d\'événement (on…=)');
  assert.strictEqual(A.motifExecutable('<a href="x" ONCLICK = "y">lien</a>'), 'attribut d\'événement (on…=)');
  assert.strictEqual(A.motifExecutable('<a href="JavaScript:alert(1)">x</a>'), 'adresse « javascript: »');
  assert.strictEqual(A.motifExecutable('<frame srcdoc="x">'), 'attribut srcdoc');
});
test('HTML légitime des exercices : rien de signalé (strong, br, tableaux, img, svg, formules, « onde = »)', () => {
  [
    'La <strong>puissance</strong> vaut $\\Phi = 1{,}5$ kW.<br/><br/>Calculez la <em>déperdition</em>.',
    '<table class="dt"><tr><th>Paroi</th><td>U = 0,35 W/(m².K)</td></tr></table>',
    '<img src="media/devoir/schema.png" alt="Schéma de la CTA" width="400">',
    '<svg viewBox="0 0 10 10"><path d="M0 0L10 10" stroke="currentColor"/><text x="1" y="2">on</text></svg>',
    'Une onde = 3 m ; la condition on = 1 ; si T < 20 °C, alors online = vrai.',
    'Le mot « javascript » sans deux-points, et « srcdoc » sans signe égal.',
    'Contrôle : $a < b$ et $c > d$ ; montant = 12 €.'
  ].forEach((t) => assert.strictEqual(A.motifExecutable(t), '', t));
  assert.strictEqual(A.motifExecutable(null), '');
  assert.strictEqual(A.motifExecutable(42), '');
});
test('champsExecutables : chemin du champ en cause, à toute profondeur', () => {
  const ex = { id: 'ch01-x', titre: 'Paroi', enonce: 'Texte <strong>sain</strong>', corrige: { etapes: ['ok', '<img src=x onerror=y>'] },
    questions: [{ id: 'q1', enonce: '<iframe src=x>' }], parametres: [{ nom: 'U', min: 1 }] };
  assert.deepStrictEqual(A.champsExecutables(ex), [
    { champ: 'corrige.etapes[1]', motif: 'attribut d\'événement (on…=)' },
    { champ: 'questions[0].enonce', motif: 'balise <iframe>' }
  ]);
  assert.deepStrictEqual(A.champsExecutables({ id: 'a', enonce: 'propre' }), []);
  assert.deepStrictEqual(A.champsExecutables(null), []);
});
test('refusLot : message qui cite l\'exercice et le champ ; lot sain → chaîne vide', () => {
  assert.strictEqual(A.refusLot([{ id: 'a', titre: 'A', enonce: '<br/>' }, { id: 'b', enonce: 'x' }]), '');
  const m = A.refusLot([{ id: 'a', titre: 'Paroi', enonce: 'ok' }, { id: 'ch02-b', titre: 'Débit', enonce: '<script>x</script>' }]);
  assert.ok(/^Lot refusé/.test(m), m);
  assert.ok(m.indexOf('« Débit » (ch02-b)') !== -1 && m.indexOf('champ « enonce »') !== -1 && m.indexOf('balise <script>') !== -1, m);
  const beaucoup = A.refusLot([0, 1, 2, 3, 4].map((i) => ({ id: 'e' + i, enonce: '<embed>' })));
  assert.ok(/Et 2 autre\(s\) cas\./.test(beaucoup), beaucoup);
});

// ── Empreintes SRI : une seule table, et devoir.html en accord avec elle (2026-12-31) ──────────
test('SRI : chaque ressource de CDN de devoir.html porte l\'empreinte de DevoirOutils.SRI et crossorigin', () => {
  const fs = require('fs');
  const path = require('path');
  const html = fs.readFileSync(path.join(__dirname, '..', 'devoir.html'), 'utf8');
  const balises = html.match(/<(script|link)\b[^>]*(src|href)="https:\/\/(cdn\.jsdelivr\.net|www\.gstatic\.com)[^"]*"[^>]*>/g) || [];
  assert.ok(balises.length >= 7, 'ressources de CDN trouvées : ' + balises.length);
  balises.forEach((b) => {
    const url = (b.match(/(?:src|href)="([^"]+)"/) || [])[1];
    const attendu = DevoirOutils.integrite(url);
    assert.ok(attendu, 'empreinte absente de DevoirOutils.SRI : ' + url);
    assert.ok(b.indexOf('integrity="' + attendu + '"') !== -1, 'empreinte différente dans devoir.html : ' + url);
    assert.ok(/crossorigin="anonymous"/.test(b), 'crossorigin manquant : ' + url);
  });
  assert.ok(!/firebase-storage-compat/.test(html), 'SDK Storage chargé à la demande (DevoirFirebase.stockage), plus en balise');
  Object.keys(DevoirOutils.SRI).forEach((u) => assert.ok(/^sha384-[A-Za-z0-9+/]{64}$/.test(DevoirOutils.SRI[u]), u));
  assert.strictEqual(DevoirOutils.attributsSri('https://exemple.invalid/x.js'), '');
  assert.ok(/^ integrity="sha384-[^"]+" crossorigin="anonymous"$/.test(DevoirOutils.attributsSri('https://cdn.jsdelivr.net/npm/katex@0.16.47/dist/katex.min.css')));
});
test('SRI : les chargements à la demande ont leur empreinte (mathjs, MathLive, SDK Functions et Storage)', () => {
  const fs = require('fs');
  const path = require('path');
  const lire = (f) => fs.readFileSync(path.join(__dirname, '..', 'js', 'devoir', f), 'utf8');
  assert.ok(DevoirOutils.integrite(A.MATHJS_URL), 'mathjs');
  const ml = lire('devoirEditeurEquation.js').match(/VERSION = '([^']+)'/)[1];
  assert.ok(DevoirOutils.integrite('https://cdn.jsdelivr.net/npm/mathlive@' + ml + '/mathlive.min.js'), 'MathLive ' + ml);
  const fb = lire('devoirFirebase.js');
  ['SDK_FONCTIONS', 'SDK_STOCKAGE'].forEach((k) => {
    const url = fb.match(new RegExp(k + ": '([^']+)'"))[1];
    assert.ok(DevoirOutils.integrite(url), k + ' : ' + url);
  });
  const katexPdf = lire('devoirCopiePdf.js').match(/KATEX_CSS = '([^']+)'/)[1];
  assert.ok(DevoirOutils.integrite(katexPdf), 'feuille KaTeX de la copie PDF');
});
test('rendreMaths : sans KaTeX (Node) → false, sans exception ; toast sans showToast : sans effet', () => {
  assert.strictEqual(DevoirOutils.rendreMaths({}), false);
  assert.doesNotThrow(() => DevoirOutils.toast('x', 'success'));
});

testsBandeau().then(() => {
  console.log(passes + ' test(s) réussi(s)' + (process.exitCode ? ', des échecs' : '') + '.');
});
