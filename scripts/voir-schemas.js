/* Spark Learning – scripts/voir-schemas.js
   Rend les schémas SVG des contenus de l'accès libre à la largeur d'un téléphone.
   Usage : node scripts/voir-schemas.js <dossier_sortie> <id> [<id>…]   (une image <id>.png par contenu) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const puppeteer = require('puppeteer');
const RACINE = path.join(__dirname, '..'), DATA = path.join(RACINE, 'js', 'data');
const [sortie, ...ids] = process.argv.slice(2);
if (!sortie || !ids.length) { console.error('Usage : node scripts/voir-schemas.js <dossier_sortie> <id>…'); process.exit(2); }
const bac = vm.createContext({ window: { MODULES: [], SUJETS: [] }, console, Math });
const lire = f => vm.runInContext(fs.readFileSync(f, 'utf8'), bac);
lire(path.join(DATA, 'helpers.js')); bac.window.SUJETS = []; lire(path.join(DATA, 'figures-exercices.js'));
const css = fs.readFileSync(path.join(RACINE, 'css', 'al.css'), 'utf8');
(async () => {
  fs.mkdirSync(sortie, { recursive: true });
  const nav = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  try {
    const page = await nav.newPage();
    await page.setViewport({ width: 390, height: 600, deviceScaleFactor: 2 });
    for (const id of ids) {
      const d = fs.readdirSync(DATA, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => path.join(DATA, e.name, id + '.js')).find(fs.existsSync);
      if (!d) { console.error('introuvable : ' + id); continue; }
      const W = bac.window; W.MODULES.length = 0; W.SUJETS.length = 0; lire(d);
      const svgs = [];
      (function chercher(o) {
        if (typeof o === 'string') svgs.push(...(o.match(/<svg[\s\S]*?<\/svg>/g) || []));
        else if (o && typeof o === 'object') { if (typeof o.generate === 'function') chercher(o.generate()); Object.values(o).forEach(chercher); }
      })(W.MODULES[0] || W.SUJETS[0]);
      if (!svgs.length) { console.log(id + ' : aucun schéma'); continue; }
      await page.setContent(`<style>${css} body{margin:0;background:var(--al-fond)} .f{padding:14px 15px;border-bottom:1px solid var(--al-filet)}</style><div class="al">${svgs.map(s => `<div class="f">${s}</div>`).join('')}</div>`);
      await page.screenshot({ path: path.join(sortie, id + '.png'), fullPage: true });
      console.log(`${id} : ${svgs.length} schéma(s)`);
    }
  } finally { await nav.close(); }
})();
