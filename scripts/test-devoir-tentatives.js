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

// Empreinte de l'adresse (audit du 2026-12-31) : HMAC-SHA256 avec le secret DEVOIR_SEL_IP ; sans
// secret (valeur absente ou vide), SHA-256 sans sel comme avant.
test('adresse : HMAC avec le sel DEVOIR_SEL_IP, stable ; sans sel, SHA-256 comme avant ; jamais l\'adresse en clair', () => {
  const crypto = require('crypto');
  const ip = '203.0.113.7';
  const sha = crypto.createHash('sha256').update(ip).digest('hex').slice(0, 32);
  const avant = process.env.DEVOIR_SEL_IP;
  try {
    delete process.env.DEVOIR_SEL_IP;
    assert.strictEqual(S.empreinteIp(ip), sha, 'sans sel : SHA-256 tronqué, comme avant');
    process.env.DEVOIR_SEL_IP = '';
    assert.strictEqual(S.empreinteIp(ip), sha, 'sel vide : SHA-256');
    process.env.DEVOIR_SEL_IP = 'sel-de-test';
    const hmac = crypto.createHmac('sha256', 'sel-de-test').update(ip).digest('hex').slice(0, 32);
    assert.strictEqual(S.empreinteIp(ip), hmac, 'HMAC-SHA256 avec le sel');
    assert.notStrictEqual(hmac, sha);
    assert.strictEqual(S.empreinteIp(ip), S.empreinteIp(ip), 'stable');
    assert.notStrictEqual(S.empreinteIp('203.0.113.8'), hmac, 'une adresse, une empreinte');
    const cles = S.clesTentatives({ rawRequest: { ip } }, 'u1');
    assert.deepStrictEqual(cles.map((c) => c.cle), ['uid_u1', 'ip_' + hmac]);
    assert.ok(cles.every((c) => c.cle.indexOf(ip) === -1), 'adresse jamais en clair');
  } finally {
    if (avant === undefined) delete process.env.DEVOIR_SEL_IP; else process.env.DEVOIR_SEL_IP = avant;
  }
});

// L'adresse ne bloque que les échecs (joinSession, joinTdSpace) : seule la clé du poste est
// vérifiée devant un bon code.
test('clés du poste seul : l\'adresse est retirée de la vérification d\'entrée', () => {
  const cles = S.clesTentatives({ rawRequest: { ip: '203.0.113.7' } }, 'u9');
  assert.deepStrictEqual(S.clesDuPoste(cles).map((c) => [c.cle, c.max]), [['uid_u9', 5]]);
  assert.deepStrictEqual(S.clesDuPoste(S.clesTentatives({ rawRequest: {} }, 'u9')).length, 1);
});

console.log('\n' + passes + ' tests passés');
