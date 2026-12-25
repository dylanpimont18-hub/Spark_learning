/* =========================================================
   Spark Learning – scripts/check-contenu-al.js
   Contrôle des contenus de l'accès libre (cours, quiz, exercices,
   problèmes, sujets d'entraînement). Règles : docs/guide-contenu-al.md.
   Usage : node scripts/check-contenu-al.js [id …] [--tirages=400]
   Sans id : tout le contenu. Sortie 1 s'il reste une erreur.
   ========================================================= */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const katex = require('katex');

const RACINE = path.join(__dirname, '..');
const args = process.argv.slice(2);
const ids = args.filter(a => !a.startsWith('--'));
const TIRAGES = Number((args.find(a => a.startsWith('--tirages=')) || '').split('=')[1]) || 400;

let erreurs = 0, avis = 0;
const vus = new Set();
function dire(type, ou, msg, extrait) {
  const cle = ou + msg;
  if (vus.has(cle)) return;
  vus.add(cle);
  if (type === 'ERREUR') erreurs++; else avis++;
  console.log(`${type} ${ou} : ${msg}${extrait ? `\n    ${String(extrait).slice(0, 220).replace(/\s+/g, ' ')}` : ''}`);
}

/* ── Texte affiché ── */
const INTERDITS = [
  [/\b[UE]\.?\s?(3[12]|4[12]|5[12]|6[12])\b/, 'code d\'épreuve affiché'],
  [/\bS8[-. ]?[A-D]?\d?\b/, 'code de référentiel affiché'],
  [/[\u{1F300}-\u{1FAFF}\u2705\u274C\u2B50\u26A0]/u, 'emoji'],
  [/—/, 'tiret long'],
  [/\b(NaN|undefined|Infinity|null)\b/, 'valeur informatique affichée'],
  [/coefficient \d+ (à|de) l'(examen|épreuve)/i, 'coefficient d\'examen']
];
function rendre(tex, bloc, ou) {
  try {
    katex.renderToString(tex, { displayMode: bloc, throwOnError: true, strict: 'ignore', macros: { '\\cdotp': '⋅' } });
  } catch (e) { dire('ERREUR', ou, 'formule illisible : ' + e.message.slice(0, 90), tex); }
  if (/(?<!\\)\\\\(sin|cos|tan|text|times|d?frac|ln|exp|sqrt|theta|Delta|approx|mathrm|eta|rho|lambda|pi|cdot|left|right)\b/.test(tex)) dire('ERREUR', ou, 'barre oblique en trop devant une commande', tex);
  const nu = tex.replace(/\\text(bf|rm|it)?\{[^{}]*\}/g, '');
  if (/\d\.\d/.test(tex)) dire('ERREUR', ou, 'décimale anglaise dans une formule', tex);
  if (/\d,\d/.test(nu.replace(/\{,\}/g, ''))) dire('ERREUR', ou, 'virgule sans accolades dans une formule', tex);
  if (/\d\s*\/\s*\d/.test(nu)) dire('AVIS', ou, 'fraction en ligne dans un calcul : utiliser \\dfrac', tex);
}
function texte(t, ou, options = {}) {
  if (typeof t !== 'string' || !t.trim()) { dire('ERREUR', ou, 'texte manquant'); return; }
  const svg = [];
  let sans = t.replace(/<svg[\s\S]*?<\/svg>/g, s => { svg.push(s); return ' '; });
  svg.forEach(s => figure(s, ou));
  if (options.source !== true) INTERDITS.forEach(([re, msg]) => { if (re.test(sans)) dire('ERREUR', ou, msg, (sans.match(re) || [])[0] + ' … ' + sans); });
  if (/BTS (FED|GCB)/.test(sans)) dire('ERREUR', ou, 'nom de diplôme hors de la source', sans);
  const reste = sans
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, x) => { rendre(x, true, ou); return ' '; })
    .replace(/\$([^$]+?)\$/g, (_, x) => { rendre(x, false, ou); return ' '; });
  if (reste.includes('$')) dire('ERREUR', ou, 'dollar isolé', reste);
  if (/\\[a-zA-Z]+/.test(reste)) dire('ERREUR', ou, 'commande LaTeX hors formule', reste);
  if (/\{,\}/.test(reste)) dire('ERREUR', ou, '{,} hors formule', reste);
  if (/(?<![\d.])\d+\.\d{1,3}(?![\d.])/.test(reste.replace(/<[^>]+>/g, ''))) dire('ERREUR', ou, 'décimale anglaise dans le texte', reste);
}
function figure(svg, ou) {
  const vb = svg.match(/viewBox="\s*([-\d.]+)[ ,]+([-\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/);
  if (!vb) return dire('ERREUR', ou, 'schéma sans viewBox');
  const [x0, y0, L, H] = vb.slice(1).map(Number);
  if (L > 380) dire('ERREUR', ou, `schéma trop large pour un téléphone (${L} au lieu de 360)`);
  if (/(fill|stroke)="#(?!)/.test(svg) || /(fill|stroke)="#[0-9a-f]{3,6}"/i.test(svg)) dire('ERREUR', ou, 'couleur écrite en dur dans un schéma');
  if (!/<title/.test(svg)) dire('ERREUR', ou, 'schéma sans <title>');
  if ((svg.match(/<text/g) || []).length !== (svg.match(/<\/text>/g) || []).length) dire('ERREUR', ou, 'balise <text> non fermée');
  for (const m of svg.matchAll(/font-size="([\d.]+)/g)) if (Number(m[1]) < 12.5) dire('ERREUR', ou, `texte de schéma trop petit (${m[1]})`);
  // Boîtes approchées des étiquettes : chevauchements et débordements.
  const boites = [];
  for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const a = n => (m[1].match(new RegExp(`\\b${n}="([^"]*)"`)) || [])[1];
    if (/transform/.test(m[1]) || /<tspan/.test(m[2])) continue;
    if (/[${}\\]/.test(m[2])) dire('ERREUR', ou, 'formule dans une étiquette de schéma', m[2]);
    const taille = Number(a('font-size')) || 13;
    const l = m[2].replace(/&[a-z]+;/g, 'x').trim().length * taille * 0.53;
    const x = Number(a('x')) || 0, y = Number(a('y')) || 0;
    const g = a('text-anchor') === 'middle' ? x - l / 2 : a('text-anchor') === 'end' ? x - l : x;
    boites.push({ t: m[2].trim(), g, d: g + l, h: y - taille * 0.8, b: y + taille * 0.2 });
  }
  boites.forEach((p, i) => {
    if (p.g < x0 - 4 || p.d > x0 + L + 4 || p.h < y0 - 3 || p.b > y0 + H + 3) dire('ERREUR', ou, 'étiquette hors du schéma', p.t);
    boites.slice(i + 1).forEach(q => {
      if (Math.min(p.d, q.d) - Math.max(p.g, q.g) > 3 && Math.min(p.b, q.b) - Math.max(p.h, q.h) > 2) dire('ERREUR', ou, 'étiquettes qui se chevauchent', `${p.t} / ${q.t}`);
    });
  });
}
const nu = s => String(s).replace(/<[^>]+>/g, '').replace(/\\(dfrac|frac|text|times|,)/g, '').replace(/[${}\\]/g, '');

function source(s, ou) {
  if (s === null) return;
  if (!/^D'après le sujet de BTS FED, session 20(1[6-9]|2[0-6])$/.test(s || '')) dire('ERREUR', ou, 'source absente ou mal écrite (null ou « D\'après le sujet de BTS FED, session AAAA »)', s);
}
const liste = (l, min, ou, quoi) => {
  if (!Array.isArray(l) || l.length < min) { dire('ERREUR', ou, `${quoi} : ${min} au moins, trouvé ${Array.isArray(l) ? l.length : 0}`); return []; }
  return l;
};

/* ── Exercice à valeur : tirages répétés ── */
function exerciceValeur(ex, ou) {
  const enonces = new Set(), moules = new Set();
  let piegesTouches = 0, piegesTotal = 0, avecPiege = 0, premier;
  for (let i = 0; i < TIRAGES; i++) {
    let e;
    try { e = ex.generate(); } catch (err) { dire('ERREUR', ou, 'generate() plante : ' + err.message); return; }
    if (!Number.isFinite(e.answer)) { dire('ERREUR', ou, 'réponse non numérique', e.answer); return; }
    if (!(e.tolerance > 0)) dire('ERREUR', ou, 'tolérance absente ou nulle');
    if (e.answer !== 0 && e.tolerance > Math.abs(e.answer) * 0.1) dire('AVIS', ou, 'tolérance supérieure à 10 % de la réponse', `${e.answer} ± ${e.tolerance}`);
    if (typeof e.unit !== 'string') dire('ERREUR', ou, 'unité absente (chaîne vide si sans unité)');
    const pieges = e.pieges || [];
    if (pieges.length) avecPiege++;
    pieges.forEach(p => { piegesTotal++; if (Math.abs(p - e.answer) <= e.tolerance) piegesTouches++; });
    if (i < 40) {
      texte(e.statement, ou + ' énoncé'); texte(e.hint, ou + ' indice');
      liste(e.solution, 1, ou, 'solution').forEach(s => texte(s, ou + ' solution'));
      if (!/<strong>/.test(e.statement)) dire('ERREUR', ou, 'question finale sans <strong>');
      if (nu(e.statement).length < 150) dire('ERREUR', ou, 'énoncé trop court pour un vrai contexte', e.statement);
      const attendu = String(e.answer).replace('.', ',');
      const sol = nu((e.solution || []).join(' ')).replace(/\{,\}/g, ',').replace(/[\s\u00a0\u202f~]/g, '').replace(/−/g, '-');
      if (!sol.includes(attendu.replace(/\s/g, ''))) dire('ERREUR', ou, 'la solution n\'affiche pas la réponse attendue', `${attendu} absent de : ${sol.slice(-160)}`);
      if (e.figure) texte(typeof e.figure === 'string' ? e.figure : e.figure.svg, ou + ' figure');
    }
    enonces.add(e.statement); moules.add(nu(e.statement).replace(/\d+(,\d+)?/g, '#'));
    premier = premier || e;
  }
  if (piegesTouches) dire('ERREUR', ou, `une erreur classique est acceptée dans ${(100 * piegesTouches / piegesTotal).toFixed(1)} % des tirages`);
  if (avecPiege < TIRAGES) dire('ERREUR', ou, 'aucun piège déclaré pour certains tirages');
  if (enonces.size < 20) dire('AVIS', ou, `seulement ${enonces.size} énoncés différents`);
  if (moules.size < 2) dire('ERREUR', ou, 'une seule situation : en prévoir au moins deux');
}

function module_(m) {
  const ou = m.id;
  ['icon', 'physics', 'exercice', 'evaluation', 'quizShuffle', 'tag'].forEach(c => { if (m[c] !== undefined) dire('ERREUR', ou, `champ supprimé encore présent : ${c}`); });
  if (!['maths', 'physique', 'fed'].includes(m.subject)) dire('ERREUR', ou, 'matière inconnue', m.subject);
  if (m.level !== 3) dire('ERREUR', ou, 'level doit valoir 3');
  if (!Array.isArray(m.programmes) || !m.programmes.length || m.programmes.some(p => !['fed', 'gcb'].includes(p))) dire('ERREUR', ou, 'programmes absent');
  texte(m.title, ou + ' titre'); texte(m.subtitle, ou + ' sous-titre'); liste(m.keywords, 3, ou, 'mots-clés').forEach(k => texte(k, ou + ' mot-clé'));
  const c = m.cours || {};
  texte(c.intro, ou + ' intro'); texte(c.principe, ou + ' principe'); texte(c.piege, ou + ' piège');
  const schemas = [].concat(c.diagram || [], c.diagrams || []);
  if (!schemas.length) dire('ERREUR', ou, 'aucun schéma');
  schemas.forEach(d => { ['kicker', 'theme', 'description', 'notes', 'reading'].forEach(k => { if (d[k]) dire('ERREUR', ou, `diagram.${k} supprimé`); }); texte(d.svg, ou + ' schéma'); texte(d.caption, ou + ' légende'); });
  liste(c.definitions, 3, ou, 'définitions').forEach(d => { texte(d.term, ou + ' définition'); texte(d.def, ou + ' définition'); });
  liste(c.formulas, 1, ou, 'formules').forEach(f => {
    if (!f || typeof f.tex !== 'string') return dire('ERREUR', ou, 'formule sans tex', JSON.stringify(f));
    rendre(f.tex, true, ou + ' formule'); texte(f.legende, ou + ' légende de formule');
  });
  texte(c.method && c.method.title, ou + ' méthode'); liste(c.method && c.method.steps, 3, ou, 'étapes de méthode').forEach(s => texte(s, ou + ' méthode'));
  const e = c.example || {};
  texte(e.statement, ou + ' exemple'); texte(e.answer, ou + ' exemple'); liste(e.steps, 2, ou, 'étapes de l\'exemple').forEach(s => texte(s, ou + ' exemple'));
  liste(c.recap, 3, ou, 'synthèse').forEach(s => texte(s, ou + ' synthèse'));

  const quiz = liste(m.quiz, 8, ou, 'quiz');
  let plusLongue = 0;
  quiz.forEach((q, i) => {
    const oq = `${ou} quiz ${i + 1}`;
    texte(q.q, oq); texte(q.correction, oq);
    if (!Array.isArray(q.options) || q.options.length !== 4) return dire('ERREUR', oq, '4 réponses attendues');
    q.options.forEach(o => texte(o, oq));
    if (new Set(q.options.map(nu)).size !== 4) dire('ERREUR', oq, 'réponses en double');
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) return dire('ERREUR', oq, 'indice de réponse invalide');
    if (/(toutes?|aucune?s?) (de |d')?(les |ces )?(réponses|propositions)|réponse [A-D]\b|ci-dessus/i.test(q.options.join(' ') + q.correction)) dire('ERREUR', oq, 'réponse qui dépend de l\'ordre');
    const l = q.options.map(o => nu(o).length), autres = l.filter((_, k) => k !== q.answer);
    if (l[q.answer] > Math.max(...autres) * 1.1 + 1) plusLongue++;
    if (l[q.answer] > 40 && l[q.answer] > 1.8 * (autres.reduce((a, b) => a + b) / 3)) dire('ERREUR', oq, 'bonne réponse bien plus longue que les autres', q.options.join(' | '));
  });
  if (quiz.length && plusLongue / quiz.length > 0.4) dire('ERREUR', ou, `bonne réponse la plus longue dans ${plusLongue} questions sur ${quiz.length}`);

  liste(m.exercices, 4, ou, 'exercices').forEach((x, i) => {
    const ox = `${ou} exercice ${i + 1}`;
    texte(x.titre, ox + ' titre'); source(x.source, ox);
    if (x.type === 'libre') {
      texte(x.enonce, ox); liste(x.correction, 1, ox, 'correction').forEach(s => texte(s, ox + ' correction'));
      if (x.figure) texte(x.figure.svg, ox + ' figure');
    } else if (typeof x.generate === 'function') exerciceValeur(x, ox);
    else dire('ERREUR', ox, 'ni generate() ni type libre');
  });
  if (m.exercices && m.exercices.filter(x => x.type !== 'libre').length < 2) dire('ERREUR', ou, 'au moins deux exercices à valeur');

  const p = m.probleme || {};
  texte(p.context, ou + ' problème'); texte(p.finalAnswer, ou + ' problème');
  const t = liste(p.tasks, 3, ou, 'questions du problème'); t.forEach(s => texte(s, ou + ' problème'));
  liste(p.solutions, 3, ou, 'solutions du problème').forEach(s => texte(s, ou + ' problème'));
  if ((p.solutions || []).length !== t.length) dire('ERREUR', ou, 'autant de solutions que de questions dans le problème');
  if (p.figure) texte(p.figure.svg, ou + ' figure du problème');
}

function sujet(s) {
  const ou = s.id;
  if (!['maths', 'physique', 'fed'].includes(s.subject)) dire('ERREUR', ou, 'matière inconnue');
  texte(s.title, ou); texte(s.resume, ou); texte(s.presentation, ou); source(s.source, ou);
  (s.documents || []).forEach((d, i) => { texte(d.titre, `${ou} document ${i + 1}`); texte(d.html, `${ou} document ${i + 1}`); });
  let points = 0, n = 0;
  liste(s.parties, 2, ou, 'parties').forEach((p, i) => {
    const op = `${ou} partie ${i + 1}`;
    texte(p.titre, op); if (p.intro) texte(p.intro, op);
    liste(p.questions, 2, op, 'questions').forEach((q, j) => {
      const oq = `${op} question ${j + 1}`;
      n++; points += q.points || 0;
      texte(q.enonce, oq); liste(q.correction, 1, oq, 'correction').forEach(x => texte(x, oq + ' correction'));
      if (!(q.points > 0)) dire('ERREUR', oq, 'points absents');
      (q.documents || []).forEach(d => { if (!(s.documents || [])[d]) dire('ERREUR', oq, 'document inexistant', d); });
      if (/\b(DT|DR)\s?\d/.test(q.enonce + q.correction)) dire('ERREUR', oq, 'renvoi à un document officiel absent (DT, DR)');
    });
  });
  if (Math.abs(points - 20) > 0.01) dire('ERREUR', ou, `total de ${points} points au lieu de 20`);
  if (n < 8) dire('ERREUR', ou, `${n} questions, 8 au moins`);
}

/* ── Chargement ── */
const bac = vm.createContext({ window: { MODULES: [], SUJETS: [] }, console, Math });
const lancer = f => vm.runInContext(fs.readFileSync(f, 'utf8'), bac, { filename: path.relative(RACINE, f) });
const DATA = path.join(RACINE, 'js', 'data');
lancer(path.join(DATA, 'helpers.js')); bac.window.SUJETS = [];
lancer(path.join(DATA, 'figures-exercices.js'));
const fichiers = [];
for (const d of fs.readdirSync(DATA, { withFileTypes: true })) if (d.isDirectory()) for (const f of fs.readdirSync(path.join(DATA, d.name))) if (f.endsWith('.js')) fichiers.push(path.join(DATA, d.name, f));
ids.forEach(id => { if (!fichiers.some(f => path.basename(f, '.js') === id)) dire('ERREUR', id, 'fichier introuvable'); });
let total = 0;
fichiers.filter(f => !ids.length || ids.includes(path.basename(f, '.js'))).forEach(f => {
  const nom = path.basename(f, '.js'), W = bac.window;
  const m0 = W.MODULES.length, s0 = W.SUJETS.length;
  try { lancer(f); } catch (e) { return dire('ERREUR', nom, 'fichier illisible : ' + e.message); }
  const ms = W.MODULES.slice(m0), ss = W.SUJETS.slice(s0);
  if (ms.length + ss.length !== 1 || (ms[0] || ss[0]).id !== nom) return dire('ERREUR', nom, 'un seul contenu par fichier, avec l\'identifiant du fichier');
  total++;
  if (ms[0]) module_(ms[0]); else sujet(ss[0]);
});
console.log(`\n${total} contenus contrôlés, ${erreurs} erreur(s), ${avis} avis.`);
process.exitCode = erreurs ? 1 : 0;
