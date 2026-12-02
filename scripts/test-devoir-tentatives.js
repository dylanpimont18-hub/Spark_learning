// Limitation des tentatives de code (functions/src/session.ts) : calcul du blocage, sans Firestore.
// Le seuil par adresse IP ne se teste pas dans l'émulateur, qui ne transmet aucune adresse.
// Usage : cd functions && npm run build && cd .. && node scripts/test-devoir-tentatives.js
const assert = require('assert');
const path = require('path');
const S = require(path.join(__dirname, '..', 'functions', 'lib', 'session.js'));

let passes = 0;
function test(nom, fn) {
  try { fn(); passes++; console.log('  ok  ' + nom); }
  catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; }
}

const T0 = Date.UTC(2026, 11, 2, 8, 0, 0);
const [poste, adresse] = S.clesTentatives({ rawRequest: { ip: '203.0.113.7' } }, 'u1');
// n échecs, une seconde d'écart, à partir de T0.
function echouer(n, max, depart) {
  let echecs = depart || [];
  for (let i = 0; i < n; i++) echecs = S.echecsApres(echecs, T0 + i * 1000, max);
  return echecs;
}

test('un poste est bloqué au 5e code faux', () => {
  assert.strictEqual(poste.max, 5);
  assert.strictEqual(S.estBloque(echouer(4, poste.max), T0 + 5000, poste.max), false);
  assert.strictEqual(S.estBloque(echouer(5, poste.max), T0 + 5000, poste.max), true);
});

test('adresse du lycée : 60 codes faux en quelques minutes ne bloquent pas la classe', () => {
  assert.strictEqual(adresse.max, 300);
  assert.strictEqual(S.estBloque(echouer(60, adresse.max), T0 + 60000, adresse.max), false);
});

test('adresse du lycée : 300 codes faux en 10 minutes bloquent l\'adresse', () => {
  const echecs = echouer(300, adresse.max);
  assert.strictEqual(echecs.length, 300, 'les 300 échecs sont conservés');
  assert.strictEqual(S.estBloque(echecs, T0 + 300000, adresse.max), true);
});

test('les échecs de plus de 10 minutes ne comptent plus', () => {
  const echecs = echouer(300, adresse.max);
  assert.strictEqual(S.estBloque(echecs, T0 + 300000 + 10 * 60 * 1000, adresse.max), false);
  assert.strictEqual(S.echecsApres(echecs, T0 + 300000 + 10 * 60 * 1000, adresse.max).length, 1);
});

test('sans adresse connue, seul le poste est limité', () => {
  assert.strictEqual(S.clesTentatives({ rawRequest: {} }, 'u1').length, 1);
});

console.log('\n' + passes + ' tests passés');
