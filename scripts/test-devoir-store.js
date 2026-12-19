// Tests de la partie pure de js/devoir/devoirStore.js : copies à pré-corriger et à valider.
// Usage : node scripts/test-devoir-store.js
const assert = require('assert');
global.DevoirOutils = require('../js/devoir/devoirOutils.js');   // fonctions communes (esc, ms, fr, duree…)
const S = require('../js/devoir/devoirStore.js');

let passes = 0;
function test(nom, fn) {
  try { fn(); passes++; console.log('  ok  ' + nom); }
  catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; }
}

const sessions = [
  { id: 'td1', titre: 'TD 05', type: 'td', statut: 'terminee', created_at: 3 },
  { id: 'ev1', titre: 'Devoir DJU', statut: 'ouverte', created_at: 2 },
  { id: 'old', titre: 'Archivé', statut: 'archivee', created_at: 1 }
];
const copies = [
  { id: 'a', nom: 'Alice', session_id: 'ev1', statut: 'rendue' },
  { id: 'b', nom: 'Bilal', session_id: 'ev1', statut: 'rendue_auto' },
  { id: 'c', nom: 'Chloé', session_id: 'ev1', statut: 'en_cours' },
  { id: 'd', nom: 'Dimitri', session_id: 'td1', statut: 'rendue' },
  { id: 'e', nom: 'Emma', session_id: 'td1', statut: 'rendue' },
  { id: 'z', nom: 'Zoé', session_id: 'old', statut: 'rendue' }
];
const prives = [
  { id: 'b', correction: { statut: 'pre_corrigee' } },
  { id: 'd', correction: { statut: 'validee', note_finale: 14 } },
  { id: 'z', correction: null }
];

test('copies rendues sans correction : à pré-corriger, séances archivées exclues', () => {
  const r = S.trierACorriger(sessions, copies, prives);
  assert.deepStrictEqual(r.aPreCorriger.map((c) => c.id), ['e', 'a']);
  assert.deepStrictEqual(r.aPreCorriger[0], { id: 'e', nom: 'Emma', session_id: 'td1', titre: 'TD 05' });
});

test('copies pré-corrigées non validées : à valider ; validées et en cours ignorées', () => {
  const r = S.trierACorriger(sessions, copies, prives);
  assert.deepStrictEqual(r.aValider, ['b']);
});

test('copie partie dans un lot (pré-correction économique) : en cours, pas à pré-corriger', () => {
  const lot = prives.concat([{ id: 'a', correction: null, pre_correction: { etat: 'en_lot' } }, { id: 'e', correction: null, pre_correction: { etat: 'en_file' } }]);
  const r = S.trierACorriger(sessions, copies, lot);
  assert.deepStrictEqual(r.aPreCorriger.map((c) => c.id), []);
  assert.deepStrictEqual(r.enCours.sort(), ['a', 'e']);
  // Pré-correction en échec (état « echec ») : de nouveau à pré-corriger.
  const echec = prives.concat([{ id: 'a', correction: null, pre_correction: { etat: 'echec' } }]);
  assert.deepStrictEqual(S.trierACorriger(sessions, copies, echec).aPreCorriger.map((c) => c.id), ['e', 'a']);
});

test('rien à corriger : listes vides', () => {
  const r = S.trierACorriger([], [], []);
  assert.deepStrictEqual([r.aPreCorriger, r.aValider], [[], []]);
});

console.log('\n' + passes + ' test(s) réussi(s)');
