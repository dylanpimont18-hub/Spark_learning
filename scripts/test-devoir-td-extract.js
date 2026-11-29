// Tests de l'extraction d'un TD Typst (mode web) en lot JSON « spark-devoir-td/1 ».
// Usage : node scripts/test-devoir-td-extract.js
// Le cas « réel TD01 » est sauté si le dossier BTS FED ou typst est absent.
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const X = require('./lib/devoir-td-extract.js');

let passes = 0;
let sautes = 0;
function test(nom, fn) {
  try { fn(); passes++; console.log('  ok  ' + nom); }
  catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; }
}
function sauter(nom, raison) { sautes++; console.log('  saut  ' + nom + ' (' + raison + ')'); }

const FIX = path.join(__dirname, 'fixtures', 'devoir-td');
const html = fs.readFileSync(path.join(FIX, 'mini.html'), 'utf8');
const champs = JSON.parse(fs.readFileSync(path.join(FIX, 'mini-champs.json'), 'utf8'));
const meta = { id: 'td-fixture', serie: 'fixture', numero: 1, titre: 'TD de fixture', logiciel: 'Revit 2026', duree_minutes: 180, version: 'abcd1234', pdf: 'fixture-corrige.pdf' };
const lot = X.extraireTd({ html, champs, meta });
const A = lot.parties[0];

test('aplatirTexte : chaîne, espaces, sauts, gras', () => {
  assert.strictEqual(X.aplatirTexte('3,60'), '3,60');
  assert.strictEqual(X.aplatirTexte(champs[1].attendu), 'ARRIÈRE (nord)');
  assert.strictEqual(X.aplatirTexte(champs[2].consigne), 'Capture de la vue 3D filtrée');
  assert.strictEqual(X.aplatirTexte(champs[3].attendu), 'Je masque la catégorie Fenêtres\n\npuis je vérifie.');
  assert.strictEqual(X.aplatirTexte({ func: 'sequence', children: [{ func: 'text', text: 'a' }, { func: 'linebreak' }, { func: 'text', text: 'b' }] }), 'a\nb');
  assert.strictEqual(X.aplatirTexte({ func: 'sequence', children: [{ func: 'text', text: 'l' }, { func: 'smartquote', double: false }, { func: 'text', text: 'x' }] }), "l'x");
  assert.strictEqual(X.aplatirTexte(null), '');
});

test('découpe parties et annexes', () => {
  assert.deepStrictEqual(lot.parties.map(p => p.id), ['A', 'ex1']);
  assert.strictEqual(lot.parties[0].bonus, false);
  assert.strictEqual(lot.parties[1].bonus, true);
  assert.strictEqual(lot.parties[0].titre, 'Ouvrir la maquette');
  assert.strictEqual(lot.parties[1].titre, 'Calcul d’une surface');
  assert.deepStrictEqual(lot.annexes.map(a => a.titre), ['Données du projet']);
  assert.ok(lot.annexes[0].html.includes('<table>'));
  assert.ok(lot.intro.includes('MISE EN SITUATION'));
  assert.ok(!lot.parties[0].html.includes('<h2'));
});

test('decouperParties renvoie les parties', () => {
  assert.deepStrictEqual(X.decouperParties(html).map(p => p.id), ['A', 'ex1']);
});

test('blocs de la partie A dans l’ordre du document', () => {
  assert.deepStrictEqual(A.blocs.map(b => b.id), ['c1', 'c2', 'j3', 'k1', 'c3']);
  assert.deepStrictEqual(A.blocs.map(b => b.type), ['court', 'court', 'justification', 'capture', 'long']);
  assert.deepStrictEqual(A.blocs.map(b => b.etape), [3, 3, 3, null, null]);
});

test('une seule justification, j3, juste après l’étape 3 (pas après l’étape 2)', () => {
  const justifs = A.blocs.filter(b => b.type === 'justification');
  assert.deepStrictEqual(justifs.map(b => b.id), ['j3']);
  assert.ok(/<\/section><textarea class="sl-justif" data-bloc="j3"><\/textarea>/.test(A.html));
  assert.ok(!A.html.includes('data-bloc="j2"'));
});

test('justification de fin d’exercice jx1', () => {
  assert.deepStrictEqual(lot.parties[1].blocs.map(b => b.id), ['c4', 'jx1']);
  assert.ok(lot.parties[1].html.trim().endsWith('<textarea class="sl-justif" data-bloc="jx1"></textarea>'));
});

test('libellés des blocs', () => {
  const lab = Object.fromEntries(A.blocs.concat(lot.parties[1].blocs).map(b => [b.id, b.label]));
  assert.strictEqual(lab.c1, 'Réponse n° 1 de l’étape 3');
  assert.strictEqual(lab.c2, 'Réponse n° 2 de l’étape 3');
  assert.strictEqual(lab.j3, 'Justification — étape 3');
  assert.strictEqual(lab.k1, 'Capture de la vue 3D filtrée');
  assert.strictEqual(lab.c4, 'Réponse n° 1 de l’exercice 1');
  assert.strictEqual(lab.jx1, 'Justification — exercice 1');
});

test('lot public sans réponses attendues', () => {
  const pub = JSON.stringify(Object.assign({}, lot, { corrige: undefined }));
  assert.ok(!pub.includes('3,60') && !pub.includes('ARRIÈRE') && !pub.includes('63,47'));
});

test('métadonnées et corrigé', () => {
  assert.strictEqual(lot.format, 'spark-devoir-td/1');
  assert.strictEqual(lot.id, 'td-fixture');
  assert.strictEqual(lot.duree_minutes, 180);
  assert.strictEqual(lot.version, 'abcd1234');
  assert.deepStrictEqual(lot.corrige.bareme_defaut, { court: 1, long: 2, capture: 2, justification: 1 });
  assert.strictEqual(lot.corrige.pdf, 'fixture-corrige.pdf');
  assert.deepStrictEqual(lot.corrige.champs.c1, { attendu: '3,60', cle: 'c1cle', depend: [] });
  assert.deepStrictEqual(lot.corrige.champs.c2, { attendu: 'ARRIÈRE (nord)', cle: null, depend: ['c1'] });
  assert.deepStrictEqual(lot.corrige.champs.k1, { consigne: 'Capture de la vue 3D filtrée' });
  assert.ok(lot.corrige.champs.c3.attendu.includes('\n\n'));
});

test('depend avec une clé inconnue → erreur claire', () => {
  const mauvais = JSON.parse(JSON.stringify(champs));
  mauvais[1].depend = ['nexistepas'];
  assert.throws(() => X.extraireTd({ html, champs: mauvais, meta }), /nexistepas/);
});

test('clé en double dans un TD → erreur claire (plus d\'écrasement silencieux)', () => {
  const doublon = JSON.parse(JSON.stringify(champs));
  const c4 = doublon.find(c => c.id === 'c4');
  c4.cle = 'c1cle';
  assert.throws(() => X.extraireTd({ html, champs: doublon, meta }), /Clé « c1cle » en double : champs c1 et c4/);
});

test('attendu recopié tel quel dans le HTML public de sa partie → avertissement', () => {
  assert.deepStrictEqual(X.attendusVisibles(lot), [], 'fixture : aucune fuite');
  const fuite = JSON.parse(JSON.stringify(lot));
  fuite.parties[1].html = fuite.parties[1].html.replace('</p>', ' (réponse : 63,47 m²)</p>');
  fuite.corrige.champs.c4.attendu = '63,47 m²';
  assert.deepStrictEqual(X.attendusVisibles(fuite), [{ id: 'c4', partie: 'ex1', attendu: '63,47 m²' }]);
  // Attendu court (moins de 4 caractères) ou présent seulement dans une autre partie : ignoré.
  fuite.corrige.champs.c4.attendu = '63';
  assert.deepStrictEqual(X.attendusVisibles(fuite), []);
  const ailleurs = JSON.parse(JSON.stringify(lot));
  ailleurs.parties[0].html += '<p>63,47</p>';
  ailleurs.corrige.champs.c4.attendu = '63,47';
  assert.deepStrictEqual(X.attendusVisibles(ailleurs), [], 'présent dans la partie A, attendu de la partie ex1');
});

test('champ du HTML sans entrée dans la requête → erreur', () => {
  assert.throws(() => X.extraireTd({ html, champs: champs.filter(c => c.id !== 'c4'), meta }), /c4/);
});

test('{{MEDIA}} remplacé quand mediaBase est fourni, images listées', () => {
  assert.deepStrictEqual(X.imagesUtilisees(html), ['td-mini-01.png']);
  const l2 = X.extraireTd({ html, champs, meta: Object.assign({}, meta, { mediaBase: '/media/devoir-td/fixture' }) });
  assert.ok(JSON.stringify(l2).includes('/media/devoir-td/fixture/td-mini-01.png'));
  assert.ok(!JSON.stringify(l2).includes('{{MEDIA}}'));
});

test('lot-mini.json (fixture de référence des autres tâches) est à jour', () => {
  const ref = JSON.parse(fs.readFileSync(path.join(FIX, 'lot-mini.json'), 'utf8'));
  assert.deepStrictEqual(ref, JSON.parse(JSON.stringify(lot)));
});

// ---- Cas réel TD01 ----
const SOURCE = 'C:/Users/Dylan/Desktop/Enseignement/BTS FED/projets/td-revit/serie-erp-w';
let build = null;
try { build = require('./build-devoir-td.js'); } catch (e) { build = null; }
if (!fs.existsSync(SOURCE) || !build || !build.typstDisponible()) {
  sauter('réel TD01', 'dossier BTS FED ou typst absent');
} else {
  test('réel TD01 : 60 courts, parties A…F + ex1…ex3, aucune fuite, < 300 Ko', () => {
    const reel = build.construireTd({ source: SOURCE, td: 1 }).lot;
    assert.strictEqual(reel.id, 'erpw-td01');
    assert.strictEqual(reel.titre, 'Interface et vues');
    assert.strictEqual(reel.duree_minutes, 180);
    assert.deepStrictEqual(reel.parties.map(p => p.id), ['A', 'B', 'C', 'D', 'E', 'F', 'ex1', 'ex2', 'ex3']);
    assert.deepStrictEqual(reel.parties.map(p => p.bonus), [false, false, false, false, false, false, false, true, true]);
    const tous = [].concat(...reel.parties.map(p => p.blocs));
    assert.strictEqual(tous.filter(b => b.type === 'court').length, 60);
    assert.ok(tous.filter(b => b.type === 'justification').length >= 10);
    const pubParties = JSON.stringify(Object.assign({}, reel, { corrige: undefined, annexes: undefined }));
    const pub = JSON.stringify(Object.assign({}, reel, { corrige: undefined }));
    assert.ok(!pub.includes('63,47') && !pub.includes('9,0490'));
    // VOILE-BA-20 figure dans l'annexe « Données du projet » fournie à l'étudiant : jamais dans les parties.
    assert.ok(!pubParties.includes('VOILE-BA-20'));
    assert.ok(Buffer.byteLength(pub) < 300000, 'taille publique ' + Buffer.byteLength(pub));
    assert.ok(!pub.includes('{{MEDIA}}'));
    assert.deepStrictEqual(reel.annexes.map(a => a.titre), ['Données du projet', 'Si ça ne marche pas', 'Glossaire']);
    for (const id of Object.keys(reel.corrige.champs)) assert.ok(reel.corrige.champs[id].attendu !== undefined || reel.corrige.champs[id].consigne !== undefined);
  });
}

console.log('\n' + passes + ' test(s) réussi(s)' + (sautes ? ', ' + sautes + ' sauté(s)' : '') + (process.exitCode ? ' — ÉCHECS' : ''));
