/* =========================================================
   Spark Learning – scripts/generate-sitemap.js
   Génère sitemap.xml à partir de js/data/index-al.js (cours et sujets
   d'entraînement), lui-même écrit par scripts/generer-index-al.js.
   <lastmod> = date du dernier commit du fichier qui porte le contenu de la page
   (git log, un seul appel), repli sur sa date de modification si git est absent.
   Usage : node scripts/generate-sitemap.js
   ========================================================= */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const BASE_URL = 'https://sparklearning.fr';

const ctx = { window: {} };
require('vm').runInNewContext(fs.readFileSync(path.join(root, 'js', 'data', 'index-al.js'), 'utf8'), ctx);
const { modules, sujets } = ctx.window.AL_INDEX;

const today = new Date().toISOString().slice(0, 10);
const urls = [];

/* Date du dernier commit de chaque fichier suivi, en UN appel à git (plus de 250 fichiers : un
   appel par fichier coûterait plusieurs secondes). La date de modification du disque ne convient
   pas : le checkout de la CI la remet au jour du déploiement pour tous les fichiers.
   Il faut l'historique complet (fetch-depth: 0 en CI) ; sur un clone superficiel, tous les
   fichiers portent la date du seul commit présent, ce qui reste une date plausible. */
function datesDeCommit() {
  const dates = new Map();
  try {
    const sortie = require('child_process').execFileSync('git',
      ['log', '--format=@@%cI', '--name-only', '--no-renames', '--', 'index.html', 'js/data', 'js/views'],
      { cwd: root, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
    let date = null;
    for (const ligne of sortie.split('\n')) {
      if (ligne.startsWith('@@')) date = ligne.slice(2, 12);
      else if (ligne && date && !dates.has(ligne)) dates.set(ligne, date);  // le plus récent d'abord
    }
  } catch (e) {
    console.warn('git indisponible : <lastmod> pris sur la date de modification des fichiers.');
  }
  return dates;
}
const DATES_GIT = datesDeCommit();

// Fichier absent de l'historique (nouveau, pas encore commité) : sa date de modification.
function dateDe(fichier) {
  if (DATES_GIT.has(fichier)) return DATES_GIT.get(fichier);
  try { return fs.statSync(path.join(root, fichier)).mtime.toISOString().slice(0, 10); }
  catch { return today; }
}
// Page qui dépend de plusieurs fichiers : la plus récente de leurs dates.
const plusRecente = (...fichiers) => fichiers.map(dateDe).sort().pop();

function addUrl(loc, { lastmod = today, changefreq = 'weekly', priority = '0.5' } = {}) {
  urls.push({ loc: BASE_URL + loc, lastmod, changefreq, priority });
}

const INDEX = 'js/data/index-al.js';

// Pages statiques
addUrl('/', { lastmod: plusRecente('index.html', 'js/views/accueil.js', INDEX), changefreq: 'weekly', priority: '1.0' });
addUrl('/confidentialite', { lastmod: dateDe('js/views/confidentialite.js'), changefreq: 'yearly', priority: '0.3' });
addUrl('/contact', { lastmod: dateDe('js/views/contact.js'), changefreq: 'yearly', priority: '0.4' });

// Une page de liste par matière, puis une page par cours (rubrique « cours », les autres étant
// interactives) et une page par sujet (présentation).
const matieres = liste => [...new Set(liste.map(x => x.subject))];
// Chemins des fichiers de contenu : mêmes règles que js/loader.js (ensureModuleData, ensureSujetData).
const listes = plusRecente(INDEX, 'js/views/accueil.js');
matieres(modules).forEach(m => addUrl(`/modules/${m}`, { lastmod: listes, priority: '0.8' }));
matieres(sujets).forEach(m => addUrl(`/sujets/${m}`, { lastmod: listes, priority: '0.8' }));
modules.forEach(m => addUrl(`/module/${m.id}/cours`, { lastmod: dateDe(`js/data/${m.dossier}/${m.id}.js`), changefreq: 'monthly', priority: '0.6' }));
sujets.forEach(s => addUrl(`/sujet/${s.id}`, { lastmod: dateDe(`js/data/sujets/${s.id}.js`), changefreq: 'monthly', priority: '0.7' }));

// BTS FED : sommaire + une page par TD, lus dans js/data/bts-fed.js (écrit par
// scripts/build-bts-fed.js) — aucune liste de TD à maintenir ici.
function readBtsFed() {
  const file = path.join(root, 'js', 'data', 'bts-fed.js');
  if (!fs.existsSync(file)) return null;
  const ctx = {};
  require('vm').runInNewContext(fs.readFileSync(file, 'utf8'), ctx);
  if (!ctx.BTS_FED || !Array.isArray(ctx.BTS_FED.tds)) throw new Error('BTS_FED introuvable dans js/data/bts-fed.js');
  return ctx.BTS_FED;
}
// L'ouverture au public se règle dans le panneau admin (Firestore), illisible ici : les
// adresses restent au sitemap, en noindex tant que la page est fermée.
const btsFed = readBtsFed();
if (btsFed) {
  const dateBtsFed = plusRecente('js/data/bts-fed.js', 'js/views/btsFed.js');
  addUrl('/bts-fed', { lastmod: dateBtsFed, priority: '0.8' });
  btsFed.tds.forEach(td => addUrl(`/bts-fed/${td.id}`, { lastmod: dateBtsFed, changefreq: 'monthly', priority: '0.7' }));
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(u =>
    `  <url>\n` +
    `    <loc>${u.loc}</loc>\n` +
    `    <lastmod>${u.lastmod}</lastmod>\n` +
    `    <changefreq>${u.changefreq}</changefreq>\n` +
    `    <priority>${u.priority}</priority>\n` +
    `  </url>`
  ).join('\n') +
  `\n</urlset>\n`;

fs.writeFileSync(path.join(root, 'sitemap.xml'), xml, 'utf8');
console.log(`sitemap.xml généré : ${urls.length} URLs.`);
