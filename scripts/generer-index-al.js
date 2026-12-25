/* Spark Learning – scripts/generer-index-al.js
   Écrit js/data/index-al.js : titres, thèmes et version de chaque cours et sujet de l'accès libre.
   L'accueil, les listes et la recherche lisent cet index ; le contenu complet n'est chargé qu'à l'ouverture.
   Sources : scripts/lib/catalogue-al.js (cours, ordre), js/data/sujets/, archives/INVENTAIRE.json (cours retirés).
   Usage : node scripts/generer-index-al.js [--verifier]
   --verifier n'écrit rien et sort en erreur si l'index est périmé ou si le catalogue est incomplet. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const { COURS, RENFORCES_GCB, COMPLEMENTS_GCB } = require('./lib/catalogue-al');
const RACINE = path.join(__dirname, '..'), DATA = path.join(RACINE, 'js', 'data');
const SORTIE = path.join(DATA, 'index-al.js');
const verifier = process.argv.includes('--verifier');

const bac = vm.createContext({ window: {}, console, Math });
const executer = f => vm.runInContext(fs.readFileSync(f, 'utf8'), bac, { filename: f });
executer(path.join(DATA, 'helpers.js'));
const W = bac.window;
// Fins de ligne neutralisées : même version sous Windows et en intégration continue.
const version = f => crypto.createHash('sha1').update(fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n')).digest('hex').slice(0, 8);

const fichiers = {};
fs.readdirSync(DATA, { withFileTypes: true }).filter(e => e.isDirectory() && e.name !== 'sujets').forEach(d =>
  fs.readdirSync(path.join(DATA, d.name)).filter(f => f.endsWith('.js')).forEach(f => { fichiers[f.slice(0, -3)] = d.name; }));

const problemes = [], themes = [], modules = [], sujets = [];
Object.keys(COURS).forEach(subject => COURS[subject].forEach(([label, ids], i) => {
  const theme = subject + '-' + (i + 1);
  themes.push({ id: theme, subject, label });
  ids.forEach(id => {
    const dossier = fichiers[id];
    if (!dossier) { problemes.push('fichier absent : ' + id); return; }
    delete fichiers[id];
    const f = path.join(DATA, dossier, id + '.js');
    W.MODULES.length = 0; executer(f);
    const m = W.MODULES[0];
    if (!m || m.id !== id) { problemes.push('identifiant différent du nom de fichier : ' + id); return; }
    if (m.subject !== subject) problemes.push(`matière « ${m.subject} » au lieu de « ${subject} » : ${id}`);
    modules.push({ id, subject, theme, dossier, v: version(f), title: m.title, subtitle: m.subtitle, keywords: m.keywords || [],
      programmes: m.programmes, ...(RENFORCES_GCB.includes(id) ? { renforceGcb: true } : {}),
      ...(COMPLEMENTS_GCB.includes(id) ? { complementGcb: true } : {}) });
  });
}));
Object.keys(fichiers).forEach(id => problemes.push('absent du catalogue : ' + id));

RENFORCES_GCB.concat(COMPLEMENTS_GCB).forEach(id => { if (!modules.some(m => m.id === id && m.programmes.length === 2)) problemes.push('renforcé ou complément en GCB, mais pas commun aux deux BTS : ' + id); });

const dossierSujets = path.join(DATA, 'sujets');
(fs.existsSync(dossierSujets) ? fs.readdirSync(dossierSujets) : []).filter(f => f.endsWith('.js')).sort().forEach(nom => {
  const f = path.join(dossierSujets, nom);
  W.SUJETS = []; executer(f);
  const s = W.SUJETS[0];
  if (!s || s.id + '.js' !== nom) { problemes.push('identifiant différent du nom de fichier : sujets/' + nom); return; }
  const annee = (/session (\d{4})/.exec(s.source || '') || [])[1];
  sujets.push({ id: s.id, subject: s.subject, v: version(f), title: s.title, resume: s.resume, source: s.source || null,
    parties: s.parties.length, questions: s.parties.reduce((n, p) => n + p.questions.length, 0), annee: annee ? +annee : 0 });
});
// Sessions les plus récentes d'abord, puis les sujets originaux par titre.
sujets.sort((a, b) => b.annee - a.annee || a.title.localeCompare(b.title, 'fr'));

const inventaire = path.join(RACINE, 'archives', 'INVENTAIRE.json');
const retires = fs.existsSync(inventaire) ? JSON.parse(fs.readFileSync(inventaire, 'utf8')).map(m => m.id) : [];
const lignes = t => '[\n' + t.map(x => '  ' + JSON.stringify(x)).join(',\n') + '\n]';
const texte = `/* Fichier écrit par scripts/generer-index-al.js : ne pas modifier à la main. */\nwindow.AL_INDEX = {\nthemes: ${lignes(themes)},\nmodules: ${lignes(modules)},\nsujets: ${lignes(sujets)},\nretires: ${JSON.stringify(retires)}\n};\n`;

problemes.forEach(p => console.log('À voir : ' + p));
if (verifier) {
  const actuel = fs.existsSync(SORTIE) ? fs.readFileSync(SORTIE, 'utf8').replace(/\r\n/g, '\n') : '';
  if (actuel !== texte) { console.error('js/data/index-al.js est périmé : node scripts/generer-index-al.js'); process.exitCode = 1; }
  if (problemes.length) process.exitCode = 1;
} else fs.writeFileSync(SORTIE, texte);
console.log(`${modules.length} cours, ${sujets.length} sujets, ${retires.length} cours retirés.`);
