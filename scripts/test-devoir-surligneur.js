// Tests de la partie pure de js/devoir/devoirSurligneur.js (2026-12-16) : passages formés à partir
// des mots surlignés, et ce qui part avec la copie (mémoire du poste, ancien format compris).
// Usage : node scripts/test-devoir-surligneur.js
const assert = require('assert');

// localStorage du navigateur, en mémoire.
const memoire = {};
global.localStorage = {
  getItem: (k) => (k in memoire ? memoire[k] : null),
  setItem: (k, v) => { memoire[k] = String(v); },
  removeItem: (k) => { delete memoire[k]; },
  key: (i) => Object.keys(memoire)[i],
  get length() { return Object.keys(memoire).length; }
};
const S = require('../js/devoir/devoirSurligneur.js');

let passes = 0;
function test(nom, fn) {
  try { fn(); passes++; console.log('  ok  ' + nom); }
  catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; }
}

const mots = ['Un ', 'mur ', 'de ', '$S = 12$', ' m² ', 'a ', 'un ', 'coefficient ', '$U = 0{,}35$', ' W/(m².K).'];

test('mots consécutifs réunis en un passage, suites séparées, ordre de l\'énoncé', () => {
  assert.deepStrictEqual(S.regrouperPassages([8, 3, 4, 9], mots), ['$S = 12$ m²', '$U = 0{,}35$ W/(m².K).']);
  assert.deepStrictEqual(S.regrouperPassages([5, 1, 2, 3, 9, 10], ['x', 'U', '=', '0,35', 'y', 'b', 'z', 'w', 'v', 'S =', '12 m²']), ['U = 0,35', 'b', 'S = 12 m²']);
});
test('doublons, rangs invalides ou sans texte ignorés ; rien de surligné : aucun passage', () => {
  assert.deepStrictEqual(S.regrouperPassages([3, 3, -1, 2.5, 'x', 40], mots), ['$S = 12$']);
  assert.deepStrictEqual(S.regrouperPassages([], mots), []);
  assert.deepStrictEqual(S.regrouperPassages(null, mots), []);
});
test('ce qui part avec la copie : null si rien n\'a été surligné sur ce poste', () => {
  assert.strictEqual(S.donnees('copie1_att1'), null);
});
test('ancien format (liste d\'indices seule) : relu, passages à reformer à l\'affichage', () => {
  localStorage.setItem('spark_devoir_surligne_copie1_att2', JSON.stringify([3, 4, -2, 'x']));
  assert.deepStrictEqual(S.donnees('copie1_att2'), { indices: [3, 4], passages: [] });
});
test('format actuel : indices et passages ; tout retiré sur ce poste = listes vides (ce choix prime)', () => {
  localStorage.setItem('spark_devoir_surligne_copie1_att3', JSON.stringify({ indices: [8, 9], passages: ['$U = 0{,}35$ W/(m².K).', 4] }));
  assert.deepStrictEqual(S.donnees('copie1_att3'), { indices: [8, 9], passages: ['$U = 0{,}35$ W/(m².K).'] });
  localStorage.setItem('spark_devoir_surligne_copie1_att4', JSON.stringify({ indices: [], passages: [] }));
  assert.deepStrictEqual(S.donnees('copie1_att4'), { indices: [], passages: [] });
});
test('mémoire illisible : traitée comme « rien surligné ici »', () => {
  localStorage.setItem('spark_devoir_surligne_copie1_att5', '{pas du json');
  assert.strictEqual(S.donnees('copie1_att5'), null);
  localStorage.setItem('spark_devoir_surligne_copie1_att6', JSON.stringify({ autre: 1 }));
  assert.strictEqual(S.donnees('copie1_att6'), null);
});

console.log(passes + ' test(s) réussi(s)' + (process.exitCode ? ', des échecs' : '') + '.');
