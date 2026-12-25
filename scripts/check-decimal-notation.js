/* =========================================================
   Spark Learning – scripts/check-decimal-notation.js
   Détecte les régressions de notation décimale française dans js/data.

   DEUX familles, dont une ajoutée le 2026-08-16 après l'audit du
   manuel college-maths, où le PDF imprimé la portait encore :

     1. STATIQUE — accolade fermante manquante après "{," (casse KaTeX),
        et .toFixed(n) interpolé sans fr()/.replace().
     2. STATIQUE — "{,}" dans une étiquette <text> d'un SVG. KaTeX ne
        s'exécute JAMAIS dans un noeud SVG : les accolades s'impriment
        telles quelles, à l'écran comme sur le papier.
   Les tirages de generate() (un `${aire}` nu qui vaut 31.5) sont contrôlés par
   scripts/check-contenu-al.js, qui exécute les exercices.

   Voir CLAUDE.md section 2 — à lancer après toute modification
   d'un exercice.generate().
   Usage : node scripts/check-decimal-notation.js
   ========================================================= */

const fs = require('fs');
const path = require('path');

const RACINE = path.join(__dirname, '..');
const ROOT = path.join(RACINE, 'js', 'data');

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.name.endsWith('.js')) files.push(full);
  }
  return files;
}

const MISSING_BRACE = /\d\{,(?!\})/;
const RAW_TOFIXED = /\.toFixed\([1-9]\d*\)\s*\}/;
/* Un <text> SVG sur une seule ligne source : c'est ainsi que les figures du
   corpus sont écrites (une balise par ligne). */
const SVG_TEXT_KATEX = /<text\b[^>]*>[^<]*\{,\}/;

let errorCount = 0;
let warningCount = 0;

function erreur(ou, message, extrait) {
  errorCount++;
  console.error(`ERREUR ${ou} — ${message}` + (extrait ? `\n  ${extrait}` : ''));
}

/* ---- 1 et 2 : lecture du source --------------------------------------- */

const files = walk(ROOT);
for (const file of files) {
  const rel = path.relative(RACINE, file).split(path.sep).join('/');
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    if (MISSING_BRACE.test(line)) {
      erreur(`${rel}:${i + 1}`,
        'accolade fermante manquante après "{," (casse le rendu KaTeX)', line.trim());
    }
    if (SVG_TEXT_KATEX.test(line)) {
      erreur(`${rel}:${i + 1}`,
        'virgule KaTeX "{,}" dans une étiquette <text> SVG : KaTeX ne s\'y exécute pas, ' +
        'les accolades s\'impriment. Écrire la virgule nue', line.trim());
    }
    if (RAW_TOFIXED.test(line)) {
      warningCount++;
      console.warn(`AVERTISSEMENT ${rel}:${i + 1} — .toFixed(n) interpolé sans fr()/.replace('.', '{,}') : vérifier la notation décimale\n  ${line.trim()}`);
    }
  });
}

console.log(`\n${files.length} fichiers lus.`);
console.log(`${errorCount} erreur(s), ${warningCount} avertissement(s).`);
process.exit(errorCount > 0 ? 1 : 0);
