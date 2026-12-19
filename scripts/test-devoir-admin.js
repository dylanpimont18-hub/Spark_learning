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

testsBandeau().then(() => {
  console.log(passes + ' test(s) réussi(s)' + (process.exitCode ? ', des échecs' : '') + '.');
});
