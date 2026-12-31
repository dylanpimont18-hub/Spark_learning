// Enchaîne tous les tests « purs » du dépôt : ni émulateur Firebase, ni réseau, ni Chrome,
// ni dossier extérieur au dépôt. C'est la liste que la CI lance AVANT toute mise en ligne
// (.github/workflows/firebase-hosting-merge.yml) : un test qui échoue bloque le déploiement.
//
//   node scripts/test-purs.js            → toutes les suites, résumé à la fin
//
// Dépendances : celles de package.json à la racine (npm ci) — mathjs et katex.
// Restent hors de cette liste, car elles demandent autre chose qu'un simple Node :
//   - test-devoir-tentatives.js, test-devoir-demarrage.js, test-devoir-audit-fonctions.js : functions/lib
//     compilé (cd functions && npm run build) — scripts/deployer-fonctions.js les lance ;
//   - test-devoir-ia.js : cd functions && npm test ;
//   - test-devoir-editeur.js : Chrome (puppeteer) ;
//   - test-devoir-regles/-fonctions/-e2e.js : node scripts/devoir-emulateurs.js test.
const { spawnSync } = require('child_process');
const path = require('path');

const SUITES = [
  'test-prerender.js',
  'test-al.js',
  'check-contenu-al.js',
  'check-decimal-notation.js',
  'test-devoir-engine.js',
  'test-devoir-td.js',
  'test-devoir-td-extract.js',
  'test-devoir-equation.js',
  'test-devoir-entrainement.js',
  'test-devoir-rang.js',
  'test-devoir-surligneur.js',
  'test-devoir-direct.js',
  'test-devoir-correction.js',
  'test-devoir-correction-mobile.js',
  'test-devoir-copie-pdf.js',
  'test-devoir-suivi.js',
  'test-devoir-admin.js',
  'test-devoir-antitriche.js',
  'test-devoir-store.js'
];

const echecs = [];
for (const suite of SUITES) {
  console.log('\n══ ' + suite + ' ══');
  // TYPST absent : le cas « réel » de test-devoir-td-extract (dossier BTS FED + typst) est sauté
  // proprement au lieu d'écrire un fichier temporaire hors du dépôt.
  const r = spawnSync(process.execPath, [path.join(__dirname, suite)], {
    stdio: 'inherit',
    env: Object.assign({}, process.env, { TYPST: process.env.TYPST || '__absent__' })
  });
  if (r.status !== 0) echecs.push(suite + (r.error ? ' (' + r.error.message + ')' : ' (code ' + r.status + ')'));
}

console.log('\n' + (SUITES.length - echecs.length) + '/' + SUITES.length + ' suite(s) vertes.');
if (echecs.length) {
  console.error('Suites en échec :\n  - ' + echecs.join('\n  - '));
  process.exit(1);
}
