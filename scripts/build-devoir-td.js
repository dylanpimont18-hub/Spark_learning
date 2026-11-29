// Construit le lot JSON d'un TD Typst (série « ERP W ») : compile en mode web, interroge les champs, extrait.
// Usage : node scripts/build-devoir-td.js --source "<…>/serie-erp-w" [--td 1] [--sortie "<BTS FED>/production/devoirs-en-ligne/td"]
//         [--root "<racine Typst>"] [--serie erpw] [--logiciel "Revit 2026"] [--sans-images]
// Contrôles : une cle en double arrête le traitement ; une réponse attendue recopiée dans l'énoncé de
// sa partie est signalée (avertissement).
// Sans --td : tous les TDxx-*-contenu.typ du dossier. Écrit uniquement : le lot (--sortie), les images (media/devoir-td/<serie>/)
// et un fichier wrapper temporaire dans le dossier source, supprimé en fin de traitement.
// Node natif uniquement ; typst doit être dans le PATH (ou variable TYPST).
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');
const X = require('./lib/devoir-td-extract.js');

const RACINE_SPARK = path.join(__dirname, '..');
const SORTIE_DEFAUT = 'C:/Users/Dylan/Desktop/Enseignement/BTS FED/production/devoirs-en-ligne/td';

function typstExe() { return process.env.TYPST || 'typst'; }
function typstDisponible() {
  const r = spawnSync(typstExe(), ['--version'], { encoding: 'utf8' });
  return !r.error && r.status === 0;
}

function lancerTypst(args) {
  const r = spawnSync(typstExe(), args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (r.error) throw new Error('typst introuvable : ' + r.error.message);
  if (r.status !== 0) throw new Error('typst ' + args[0] + ' a échoué (code ' + r.status + ') :\n' + r.stderr);
  return r;
}

// `#entete("S7-1 · …", 3, "3 h", "TD Revit 1/10 — Interface et vues")` -> { titre, duree_minutes }
function lireEntete(typ) {
  const chaine = '"((?:[^"\\\\]|\\\\.)*)"';
  const m = new RegExp('#entete\\(\\s*' + chaine + '\\s*,\\s*[^,]+,\\s*' + chaine + '\\s*,\\s*' + chaine).exec(typ);
  if (!m) throw new Error('Appel #entete(…) introuvable ou inattendu dans le fichier contenu.');
  const brut = m[3];
  const apres = brut.split(/\s[—–]\s/);
  const titre = (apres.length > 1 ? apres.slice(1).join(' — ') : brut).trim();
  const d = /(\d+)\s*h(?:\s*(\d+))?/.exec(m[2]);
  return { titre, duree_minutes: d ? Number(d[1]) * 60 + Number(d[2] || 0) : 180 };
}

function trouverContenu(source, td) {
  const nn = String(td).padStart(2, '0');
  const f = fs.readdirSync(source).find(n => new RegExp('^TD' + nn + '-.*-contenu\\.typ$').test(n));
  if (!f) throw new Error('Fichier TD' + nn + '-…-contenu.typ introuvable dans ' + source);
  return f;
}

function tousLesNumeros(source) {
  return fs.readdirSync(source).map(n => /^TD(\d+)-.*-contenu\.typ$/.exec(n)).filter(Boolean).map(m => Number(m[1])).sort((a, b) => a - b);
}

// Compile + query + extraction. N'écrit rien hors du wrapper temporaire (supprimé).
function construireTd({ source, td, root, serie, logiciel, mediaBase }) {
  serie = serie || 'erpw';
  source = path.resolve(source);
  root = path.resolve(root || path.join(source, '..', '..', '..'));
  const contenu = trouverContenu(source, td);
  const typ = fs.readFileSync(path.join(source, contenu), 'utf8');
  const entete = lireEntete(typ);
  const nn = String(td).padStart(2, '0');
  const wrapper = path.join(source, '_tmp-web-td' + nn + '.typ');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'devoir-td-'));
  const sortieHtml = path.join(tmp, 'td.html');
  let html, champs;
  try {
    fs.writeFileSync(wrapper, '#import "' + contenu + '": show-fiche\n#show-fiche("web")\n');
    lancerTypst(['compile', '--root', root, '--features', 'html', '--format', 'html', wrapper, sortieHtml]);
    html = fs.readFileSync(sortieHtml, 'utf8');
    const q = lancerTypst(['query', '--root', root, '--features', 'html', wrapper, '<sl-champ>', '--field', 'value']);
    champs = JSON.parse(q.stdout);
  } finally {
    try { fs.unlinkSync(wrapper); } catch (e) { /* déjà absent */ }
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) { /* ignoré */ }
  }
  const prefixe = contenu.replace(/-contenu\.typ$/, '');
  const pdf = prefixe + '-corrige.pdf';
  const meta = {
    serie,
    numero: Number(td),
    titre: entete.titre,
    logiciel: logiciel || 'Revit 2026',
    duree_minutes: entete.duree_minutes,
    version: crypto.createHash('sha1').update(typ).digest('hex').slice(0, 8),
    pdf: fs.existsSync(path.join(source, pdf)) ? pdf : null,
    mediaBase: mediaBase || '/media/devoir-td/' + serie
  };
  const lot = X.extraireTd({ html, champs, meta });
  return { lot, images: X.imagesUtilisees(html), source };
}

function copierImages(source, images, serie) {
  const dest = path.join(RACINE_SPARK, 'media', 'devoir-td', serie);
  fs.mkdirSync(dest, { recursive: true });
  const manquantes = [];
  images.forEach(nom => {
    // Images dans <série>/assets/, ou dans l'assets/ partagé de td-revit/ (ex. td1-09b-viewcube.png).
    const src = [path.join(source, 'assets', nom), path.join(source, '..', 'assets', nom)].find(p => fs.existsSync(p));
    if (src) fs.copyFileSync(src, path.join(dest, nom)); else manquantes.push(nom);
  });
  return manquantes;
}

function arg(argv, nom, defaut) { const i = argv.indexOf('--' + nom); return i >= 0 && argv[i + 1] !== undefined ? argv[i + 1] : defaut; }

function main(argv) {
  const source = arg(argv, 'source');
  if (!source) { console.error('Usage : node scripts/build-devoir-td.js --source "<…>/serie-erp-w" [--td 1] [--sortie <dossier>]'); process.exit(2); }
  const sortie = path.resolve(arg(argv, 'sortie', SORTIE_DEFAUT));
  const serie = arg(argv, 'serie', 'erpw');
  const tds = arg(argv, 'td') ? [Number(arg(argv, 'td'))] : tousLesNumeros(path.resolve(source));
  fs.mkdirSync(sortie, { recursive: true });
  for (const td of tds) {
    const { lot, images } = construireTd({ source, td, root: arg(argv, 'root'), serie, logiciel: arg(argv, 'logiciel') });
    const fichier = path.join(sortie, lot.id + '.json');
    fs.writeFileSync(fichier, JSON.stringify(lot, null, 2) + '\n');
    const pub = Buffer.byteLength(JSON.stringify(Object.assign({}, lot, { corrige: undefined })));
    const blocs = [].concat(...lot.parties.map(p => p.blocs));
    const parType = {};
    blocs.forEach(b => { parType[b.type] = (parType[b.type] || 0) + 1; });
    let manquantes = [];
    if (!argv.includes('--sans-images')) manquantes = copierImages(path.resolve(source), images, serie);
    console.log(lot.id + ' : ' + lot.parties.map(p => p.id).join(',') + ' | ' + JSON.stringify(parType) + ' | public ' + pub + ' o | ' + images.length + ' image(s) -> ' + fichier);
    if (manquantes.length) console.warn('  images absentes de assets/ : ' + manquantes.join(', '));
    // Réponse attendue recopiée dans l'énoncé de sa partie : l'étudiant la lirait (à corriger dans le Typst).
    X.attendusVisibles(lot).forEach(f => console.warn('  attention : la réponse attendue de ' + f.id + ' (partie ' + f.partie + ') figure telle quelle dans l\'énoncé : « ' + f.attendu + ' »'));
  }
}

if (require.main === module) {
  try { main(process.argv.slice(2)); } catch (e) { console.error('ERREUR : ' + e.message); process.exit(1); }
}

module.exports = { typstDisponible, construireTd, lireEntete, copierImages };
