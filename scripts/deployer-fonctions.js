// Déploiement contrôlé des Cloud Functions du module devoir (codebase « devoir »).
// Les fonctions ne passent pas par la CI : ce script remplace le « firebase deploy » lancé à
// la main, en refusant les cas qui mettraient en production autre chose que main à jour.
//
//   node scripts/deployer-fonctions.js            → vérifications, tests, puis déploiement
//   node scripts/deployer-fonctions.js --verifier → vérifications et tests seulement
//
// Vérifications, dans l'ordre (la première qui échoue arrête tout, rien n'est déployé) :
//   1. branche main, hors worktree ;
//   2. aucun fichier modifié ou non suivi dans functions/ ni dans les moteurs copiés dans
//      functions/vendor (js/devoir/devoirEngine.js, devoirTd.js, devoirAntitriche.js, devoirEntrainement.js, devoirRang.js) ;
//   3. main identique à origin/main (après git fetch) : ni commit en retard, ni commit non poussé ;
//   4. cd functions && npm test (compilation TypeScript + tests de la pré-correction), puis les
//      tests qui lisent functions/lib compilé (tentatives, démarrage à froid, audit des fonctions) ;
//   5. tests purs du dépôt (scripts/test-purs.js).
// Les suites sur émulateur (node scripts/devoir-emulateurs.js test fonctions|regles|e2e) restent
// à lancer avant, pour tout changement de comportement : elles demandent Java et quelques minutes.
const { execSync, spawnSync } = require('child_process');
const path = require('path');

const RACINE = path.join(__dirname, '..');
const PROJET = 'spark-learning-7d96b';
const SURVEILLES = ['functions', 'js/devoir/devoirEngine.js', 'js/devoir/devoirTd.js',
  'js/devoir/devoirAntitriche.js', 'js/devoir/devoirEntrainement.js', 'js/devoir/devoirRang.js'];

function git(args) {
  return execSync('git ' + args, { cwd: RACINE, encoding: 'utf8' }).trim();
}
function arreter(message) {
  console.error('\n❌ ' + message + '\nRien n\'a été déployé.');
  process.exit(1);
}
function lancer(titre, commande, args, dossier) {
  console.log('\n── ' + titre + ' ──');
  // npm et firebase sont des .cmd sous Windows (shell requis) ; node est lancé directement, sans shell,
  // pour qu'un chemin avec espace (C:\Program Files\nodejs) ne soit pas coupé.
  const shell = process.platform === 'win32' && commande !== process.execPath;
  const r = spawnSync(commande, args, { cwd: dossier || RACINE, stdio: 'inherit', shell });
  if (r.status !== 0) arreter(titre + ' : échec.');
}

const verifierSeulement = process.argv.includes('--verifier');

const branche = git('rev-parse --abbrev-ref HEAD');
if (branche !== 'main') arreter('Branche « ' + branche + ' » : les fonctions ne se déploient que depuis main.');
if (git('rev-parse --path-format=absolute --git-dir') !== git('rev-parse --path-format=absolute --git-common-dir')) {
  arreter('Ce dossier est une worktree : déploie depuis le dépôt principal.');
}

const sale = git('status --porcelain -- ' + SURVEILLES.join(' '));
if (sale) arreter('Fichiers modifiés ou non suivis (commite-les d\'abord) :\n' + sale);

console.log('git fetch…');
git('fetch --quiet origin main');
const local = git('rev-parse main');
const distant = git('rev-parse origin/main');
if (local !== distant) {
  const retard = git('rev-list --count main..origin/main');
  const avance = git('rev-list --count origin/main..main');
  arreter('main n\'est pas identique à origin/main (' + retard + ' commit(s) en retard, ' + avance + ' non poussé(s)). git pull / git push d\'abord.');
}

lancer('Compilation et tests des fonctions (npm test)', 'npm', ['test'], path.join(RACINE, 'functions'));
['test-devoir-tentatives.js', 'test-devoir-demarrage.js', 'test-devoir-audit-fonctions.js'].forEach((t) => {
  lancer('Tests sur functions/lib : ' + t, process.execPath, [path.join(__dirname, t)]);
});
lancer('Tests purs du dépôt', process.execPath, [path.join(__dirname, 'test-purs.js')]);

if (verifierSeulement) {
  console.log('\n✅ Tout est prêt (déploiement non lancé : --verifier).');
  process.exit(0);
}
lancer('Déploiement des fonctions (codebase devoir)', 'firebase', ['deploy', '--only', 'functions:devoir', '--project', PROJET]);
console.log('\n✅ Fonctions déployées depuis main (' + local.slice(0, 7) + ').');
