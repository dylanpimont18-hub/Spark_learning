/* =========================================================
   Spark Learning – scripts/generate-sitemap.js
   Génère sitemap.xml à partir de js/data/index-al.js (cours et sujets
   d'entraînement), lui-même écrit par scripts/generer-index-al.js.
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

function addUrl(loc, { lastmod = today, changefreq = 'weekly', priority = '0.5' } = {}) {
  urls.push({ loc: BASE_URL + loc, lastmod, changefreq, priority });
}

// Pages statiques
addUrl('/', { changefreq: 'weekly', priority: '1.0' });
addUrl('/confidentialite', { changefreq: 'yearly', priority: '0.3' });
addUrl('/contact', { changefreq: 'yearly', priority: '0.4' });

// Une page de liste par matière, puis une page par cours (rubrique « cours », les autres étant
// interactives) et une page par sujet (présentation).
const matieres = liste => [...new Set(liste.map(x => x.subject))];
matieres(modules).forEach(m => addUrl(`/modules/${m}`, { priority: '0.8' }));
matieres(sujets).forEach(m => addUrl(`/sujets/${m}`, { priority: '0.8' }));
modules.forEach(m => addUrl(`/module/${m.id}/cours`, { changefreq: 'monthly', priority: '0.6' }));
sujets.forEach(s => addUrl(`/sujet/${s.id}`, { changefreq: 'monthly', priority: '0.7' }));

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
  addUrl('/bts-fed', { priority: '0.8' });
  btsFed.tds.forEach(td => addUrl(`/bts-fed/${td.id}`, { changefreq: 'monthly', priority: '0.7' }));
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
