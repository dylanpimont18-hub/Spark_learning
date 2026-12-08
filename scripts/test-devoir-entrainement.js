// Tests du moteur pur de l'entraînement en continu (js/devoir/devoirEntrainement.js).
// Usage : node scripts/test-devoir-entrainement.js
const assert = require('assert');
const M = require('../js/devoir/devoirEntrainement.js');

let passes = 0;
function test(nom, fn) {
  try { fn(); passes++; console.log('  ok  ' + nom); }
  catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; }
}
const eq = assert.deepStrictEqual;

const banque = [
  { id: 'c05-d', chapitre: '05', difficulte: 3, enonce_modele: 'Calculer.' },
  { id: 'c05-a', chapitre: '05', difficulte: 1, enonce_modele: 'Calculer.' },
  { id: 'c05-sans', chapitre: '05', enonce_modele: 'Sans difficulté renseignée.' },
  { id: 'c05-zero', chapitre: '05', difficulte: 0, enonce_modele: 'Difficulté 0.' },
  { id: 'c05-dur', chapitre: '05', difficulte: 4, enonce_modele: 'Trop difficile.' },
  { id: 'c05-inactif', chapitre: '05', difficulte: 2, actif: false, enonce_modele: 'Retiré.' },
  { id: 'c05-papier', chapitre: '05', difficulte: 2, enonce_modele: 'Le diagramme est fourni sur papier.' },
  { id: 'c06-b', chapitre: '06', difficulte: 2, enonce_modele: 'Autre chapitre.' }
];

test('DIFFICULTE_MAX vaut 3 (facile 1–2 et moyen 2–3)', () => {
  eq(M.DIFFICULTE_MAX, 3);
});

test('surPapier : énoncé « fourni sur papier »', () => {
  eq(M.surPapier({ enonce_modele: 'Le diagramme est fourni sur papier.' }), true);
  eq(M.surPapier({ enonce_modele: 'Calculer.' }), false);
  eq(M.surPapier({}), false);
});

test('candidats : chapitres choisis, actifs, difficulté 1 à 3 (absente = 1), hors papier, triés par id', () => {
  eq(M.candidats(banque, ['05']).map((x) => x.id), ['c05-a', 'c05-d', 'c05-sans', 'c05-zero']);
  eq(M.candidats(banque, ['05', '06']).map((x) => x.id), ['c05-a', 'c05-d', 'c05-sans', 'c05-zero', 'c06-b']);
  eq(M.candidats(banque, []).map((x) => x.id), []);
  eq(M.candidats(null, ['05']), []);
});

test('suivant : jamais un exercice fait ni un exercice désactivé ; null quand tout est fait', () => {
  const liste = ['a', 'b', 'c', 'd'];
  for (let i = 0; i < 50; i++) {
    const id = M.suivant(liste, ['a'], ['a', 'b', 'c'], Math.random);
    assert.ok(id === 'b' || id === 'c', 'tiré : ' + id);
  }
  eq(M.suivant(liste, ['a', 'b', 'c'], ['a', 'b', 'c'], Math.random), null);
  eq(M.suivant([], [], [], Math.random), null);
});

test('suivant : le tirage suit le générateur fourni', () => {
  const liste = ['a', 'b', 'c', 'd'];
  eq(M.suivant(liste, [], liste, () => 0), 'a');
  eq(M.suivant(liste, [], liste, () => 0.99), 'd');
  eq(M.suivant(liste, ['a'], liste, () => 0), 'b');
});

test('avancement : faits sur total ; un exercice désactivé non fait sort du total, fait il reste compté', () => {
  eq(M.avancement(['a', 'b', 'c'], [], ['a', 'b', 'c']), { faits: 0, total: 3 });
  eq(M.avancement(['a', 'b', 'c'], ['a'], ['a', 'b', 'c']), { faits: 1, total: 3 });
  eq(M.avancement(['a', 'b', 'c'], [], ['a', 'b']), { faits: 0, total: 2 });
  eq(M.avancement(['a', 'b', 'c'], ['c'], ['a', 'b']), { faits: 1, total: 3 });
  // Un exercice fait hors de la liste (remplacement par l'anti-triche) compte comme fait.
  eq(M.avancement(['a', 'b'], ['z'], ['a', 'b']), { faits: 1, total: 3 });
});

test('titre : un ou plusieurs chapitres, dans l\'ordre', () => {
  eq(M.titre(['05']), 'Entraînement — chapitre 05');
  eq(M.titre(['06', '05']), 'Entraînement — chapitres 05, 06');
  eq(M.titre([]), 'Entraînement');
});

console.log('\n' + passes + ' tests passés');
