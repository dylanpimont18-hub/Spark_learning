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

// listACorriger (2026-12-31) : seules les copies des séances non archivées sont lues, par paquets
// de 30 séances au plus ; le résultat est celui de trierACorriger sur toutes les copies.
async function testsLecture() {
  const nb = 65;
  const toutes = [];
  const lesSessions = [{ id: 'old', titre: 'Archivé', statut: 'archivee', created_at: 0 }, { id: 'bro', titre: 'Brouillon', statut: 'brouillon', created_at: 0 }];
  for (let i = 0; i < nb; i++) {
    lesSessions.push({ id: 's' + i, titre: 'Séance ' + i, statut: i % 2 ? 'ouverte' : 'terminee', created_at: i + 1 });
    toutes.push({ id: 'r' + i, nom: 'Étu ' + i, session_id: 's' + i, statut: 'rendue' });
    toutes.push({ id: 'c' + i, nom: 'Étu ' + i, session_id: 's' + i, statut: 'en_cours' });
  }
  toutes.push({ id: 'z', nom: 'Zoé', session_id: 'old', statut: 'rendue' });
  const requetes = [];
  const sauve = { _db: S._db, listSessions: S.listSessions, listPrives: S.listPrives };
  S.listSessions = async () => lesSessions.slice();
  S.listPrives = async (id) => (id === 's3' ? [{ id: 'r3', correction: { statut: 'pre_corrigee' } }] : []);
  S._db = () => ({
    collection: (nom) => ({
      where: (champ, op, valeur) => {
        requetes.push({ nom, champ, op, valeur });
        return { get: async () => ({ docs: toutes.filter((c) => valeur.indexOf(c.session_id) !== -1).map((c) => ({ id: c.id, data: () => Object.assign({}, c) })) }) };
      }
    })
  });
  try {
    const r = await S.listACorriger();
    assert.ok(requetes.every((q) => q.nom === 'devoir_copies' && q.champ === 'session_id' && q.op === 'in' && q.valeur.length <= 30), JSON.stringify(requetes.map((q) => q.valeur.length)));
    assert.strictEqual(requetes.length, 3, 'trois paquets pour 65 séances');
    assert.ok(requetes.every((q) => q.valeur.indexOf('old') === -1 && q.valeur.indexOf('bro') === -1), 'archives et brouillons jamais lus');
    const attendu = S.trierACorriger(lesSessions.filter((x) => x.statut !== 'brouillon'), toutes, [{ id: 'r3', correction: { statut: 'pre_corrigee' } }]);
    assert.deepStrictEqual(r, attendu);
    assert.strictEqual(r.aPreCorriger.length, nb - 1);
    assert.deepStrictEqual(r.aValider, ['r3']);
    passes++; console.log('  ok  listACorriger : copies des seules séances non archivées, paquets de 30, même résultat');
  } catch (e) {
    console.error('  ÉCHEC  listACorriger\n        ' + e.message); process.exitCode = 1;
  } finally {
    Object.assign(S, sauve);
  }
}

testsLecture().then(() => console.log('\n' + passes + ' test(s) réussi(s)'));
