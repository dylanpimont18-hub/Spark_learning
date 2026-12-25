/* Spark Learning – scripts/restaurer-module.js
   Remet en place un module mis de côté (archives/INVENTAIRE.json), ou le remet de côté.
   Usage : node scripts/restaurer-module.js <id>            archives/ -> js/data/
           node scripts/restaurer-module.js <id> --ranger   js/data/ -> archives/
           node scripts/restaurer-module.js --verifier      compare chaque fichier archivé à son empreinte
   Après un retour : adapter le module à la forme actuelle (docs/guide-contenu-al.md), l'ajouter dans
   scripts/lib/catalogue-al.js, le retirer de l'inventaire, puis lancer node scripts/generer-index-al.js. */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const RACINE = path.join(__dirname, '..');
const inventaire = JSON.parse(fs.readFileSync(path.join(RACINE, 'archives', 'INVENTAIRE.json'), 'utf8'));
const empreinte = f => crypto.createHash('sha256').update(fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n')).digest('hex');
const [id, option] = process.argv.slice(2);

if (id === '--verifier') {
  const ecarts = inventaire.filter(m => { const f = path.join(RACINE, m.archive); return !fs.existsSync(f) || empreinte(f) !== m.sha256; });
  ecarts.forEach(m => console.error('Différent ou absent : ' + m.archive));
  console.log(`${inventaire.length - ecarts.length} modules archivés sur ${inventaire.length} identiques à l'original.`);
  process.exit(ecarts.length ? 1 : 0);
}
const m = inventaire.find(x => x.id === id);
if (!m) { console.error('Module absent de l\'inventaire : ' + id); process.exit(2); }
const [de, vers] = (option === '--ranger' ? [m.chemin, m.archive] : [m.archive, m.chemin]).map(c => path.join(RACINE, c));
if (!fs.existsSync(de)) { console.error('Fichier introuvable : ' + de); process.exit(1); }
if (fs.existsSync(vers)) { console.error('Un fichier existe déjà, rien n\'est écrasé : ' + vers); process.exit(1); }
fs.mkdirSync(path.dirname(vers), { recursive: true });
fs.renameSync(de, vers);
console.log(`${path.relative(RACINE, de)} -> ${path.relative(RACINE, vers)} (ancien groupe : ${m.groupe})`);
