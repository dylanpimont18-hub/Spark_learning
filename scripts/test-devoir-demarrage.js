// Démarrage à froid des Cloud Functions du module devoir : chaque fonction est un service à part
// qui charge functions/lib/index.js en entier à son réveil. Les bibliothèques lourdes (mathjs,
// SDK Anthropic, Storage) ne doivent être chargées que par les fonctions qui s'en servent.
// Usage : cd functions && npm run build && cd .. && node scripts/test-devoir-demarrage.js
const assert = require('assert');
const path = require('path');

let passes = 0;
function test(nom, fn) {
  try { fn(); passes++; console.log('  ok  ' + nom); }
  catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; }
}

const LIB = path.join(__dirname, '..', 'functions', 'lib');
const modulesCharges = () => Object.keys(require.cache).map((f) => f.split(path.sep).join('/'));
const charge = (motif) => modulesCharges().some((f) => motif.test(f));

const index = require(path.join(LIB, 'index.js'));

// 34 depuis l'entraînement en continu et la gestion des notes : nextTrainingExercise,
// getTrainingCorrection, resetClassGrades, deleteStudent ; 35 avec listTdFeedback (« Mes
// corrections » pendant un TD, 2026-12-15) ; 39 avec les rangs : getMyRank, setRankGoal,
// manageRankSeason, rankAdmin ; 40 avec startPromotion (promotions, Task 6).
test('les 40 fonctions sont toujours exportées', () => {
  const noms = Object.keys(index).sort();
  assert.strictEqual(noms.length, 40, noms.join());
  ['listOpenClasses', 'joinSession', 'joinTdSpace', 'startTdCopy', 'uploadCapture', 'runPreCorrection', 'correctionPrompts', 'deleteGrade',
    'nextTrainingExercise', 'getTrainingCorrection', 'resetClassGrades', 'deleteStudent', 'listTdFeedback', 'getMyRank', 'setRankGoal', 'manageRankSeason', 'rankAdmin', 'startPromotion']
    .forEach((n) => assert.ok(noms.indexOf(n) !== -1, n));
});

test('le réveil d\'une fonction ne charge pas mathjs', () => {
  assert.ok(!charge(/\/node_modules\/mathjs\//), 'mathjs chargé au démarrage');
});

test('le réveil d\'une fonction ne charge pas le SDK Anthropic', () => {
  assert.ok(!charge(/\/node_modules\/@anthropic-ai\/sdk\//), 'SDK Anthropic chargé au démarrage');
});

test('le réveil d\'une fonction ne charge pas Storage', () => {
  assert.ok(!charge(/\/node_modules\/(firebase-admin\/lib\/storage|@google-cloud\/storage)\//), 'Storage chargé au démarrage');
});

test('le tirage charge mathjs à la demande et calcule', () => {
  const tirage = require(path.join(LIB, 'tirage.js'));
  const erreurs = tirage.validerExercice({});
  assert.ok(Array.isArray(erreurs) && erreurs.length > 0, 'un exercice vide est refusé');
  assert.ok(charge(/\/node_modules\/mathjs\//), 'mathjs chargé après le premier calcul');
});

test('les messages d\'erreur de l\'API reconnaissent les erreurs du SDK chargé à la demande', () => {
  const IA = require(path.join(LIB, 'ia.js'));
  assert.strictEqual(IA.messageErreurApi(new Error('réseau')), 'réseau');
  const Anthropic = require('../functions/node_modules/@anthropic-ai/sdk').default;
  assert.strictEqual(IA.messageErreurApi(new Anthropic.APIConnectionError({ message: 'x' })), 'Service de pré-correction injoignable.');
});

console.log('\n' + passes + ' tests passés');
