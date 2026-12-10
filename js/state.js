/* =========================================================
   Spark Learning – state.js
   État global, thème, progression, lookup modules
   ========================================================= */

/* ── Constantes centralisées ── */
const LEVEL_NAMES = { 1: 'Collège', 2: 'Lycée', 3: 'BTS' };
const LEVEL_DEFS = [
  { id: 1, icon: '🏫', label: 'Collège', color: 'var(--primary)' },
  { id: 2, icon: '🎓', label: 'Lycée',  color: 'var(--secondary)' },
  { id: 3, icon: '🏆', label: 'BTS',    color: 'var(--accent)' }
];

const MODULE_THEME_RULES = [
  { id: 'fonctions', label: 'Fonctions', pattern: /(fonction|dériv|limite|continuit|convexit|polyn|second degr|exponent|logarithm|suite)/i },
  { id: 'suites', label: 'Suites', pattern: /(suite|récurrence|arithmétique|géométrique|annuit|intérêts composés)/i },
  { id: 'geometrie', label: 'Géométrie', pattern: /(géométr|thal|pythag|triangle|cercle|vecteur|espace|translation|symétrie|homothét|volume|aire|périmètre)/i },
  { id: 'trigonometrie', label: 'Trigonométrie', pattern: /(trigonom|sinus|cosinus|tangente|angle)/i },
  { id: 'proba-stats', label: 'Probas & Stats', pattern: /(probabilit|statistique|loi normale|corrélation|régression|variance|écart-type)/i },
  { id: 'algebre', label: 'Algèbre', pattern: /(équation|inéquation|système|identit|factorisation|matrice|complexe|calcul littéral|arithmétique)/i },
  { id: 'analyse', label: 'Analyse', pattern: /(intégrale|primitive|fourier|laplace|équation différentielle|dériv)/i },
  { id: 'mecanique', label: 'Mécanique', pattern: /(mécanique|cinématique|dynamique|rdm|solide|torsion|flexion)/i },
  { id: 'electrique', label: 'Électrique', pattern: /(électri|ohm|circuit|impédance|r[lc]|électrotechnique|puissance)/i },
  { id: 'automatique', label: 'Automatique', pattern: /(asservissement|automatique|boucle|capteur|commande|système)/i },
  { id: 'algorithmique', label: 'Algorithmique', pattern: /(algorithm|programm|python|poo|sysml|logique boolé)/i }
];

function normalizeSearchText(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function tokenizeText(str) {
  return normalizeSearchText(str)
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter(t => t && t.length >= 3);
}

function getModuleThemes(mod) {
  // Matière qui définit ses propres groupes (BTS FED : blocs S8-A à S8-D du référentiel,
  // lus dans l'identifiant du module) : ils remplacent la détection par mots-clés.
  const def = SUBJECT_DEFS.find(s => s.id === mod.subject);
  if (def && def.themeGroups) {
    const group = def.themeGroups.find(g => (mod.id || '').startsWith(g.prefix));
    if (group) return [group.id];
  }
  const haystack = [mod.title, mod.subtitle, (mod.keywords || []).join(' ')].join(' ');
  const themeIds = MODULE_THEME_RULES
    .filter(rule => rule.pattern.test(haystack))
    .map(rule => rule.id);
  return themeIds.length > 0 ? themeIds : ['algebre'];
}

function getThemeLabel(themeId) {
  const found = MODULE_THEME_RULES.find(r => r.id === themeId)
    || SUBJECT_DEFS.flatMap(s => s.themeGroups || []).find(g => g.id === themeId);
  return found ? found.label : themeId;
}

function getModuleSearchKeywords(mod) {
  const base = Array.isArray(mod.keywords) ? mod.keywords : [];
  const fromText = [mod.title, mod.subtitle].flatMap(tokenizeText);
  const themeLabels = getModuleThemes(mod).map(getThemeLabel);

  const levelLabel = LEVEL_NAMES[mod.level] || '';
  const subjectLabel = getSubjectDef(mod.subject || 'maths').label;

  const all = [
    ...base,
    ...fromText,
    ...themeLabels,
    levelLabel,
    subjectLabel
  ];

  const unique = [];
  const seen = new Set();
  all.forEach(k => {
    const raw = (k || '').toString().trim();
    if (!raw) return;
    const norm = normalizeSearchText(raw);
    if (seen.has(norm)) return;
    seen.add(norm);
    unique.push(raw);
  });
  return unique;
}

/* ── Subject definitions ── */
const SUBJECT_DEFS = [
  {
    id: 'maths', icon: '📐', label: 'Mathématiques',
    color: 'var(--primary)',
    description: 'Du calcul littéral aux équations différentielles, les maths qui servent en sciences.',
    availableLevels: [1, 2, 3],
    applicationLabel: 'Application physique-chimie',
    applicationIcon: '🔬',
    applicationQuestion: 'Où cette notion est-elle utilisée ?',
    formulasLabel: 'Formules clés',
    formulasIcon: '📐'
  },
  {
    id: 'physique', icon: '⚛️', label: 'Physique-Chimie',
    color: 'var(--secondary)',
    description: 'Mécanique, électricité, chimie — comprendre le monde par l\'expérience et le calcul.',
    availableLevels: [1, 2, 3],
    applicationLabel: 'Application dans la vie courante',
    applicationIcon: '🌍',
    applicationQuestion: 'Où ce phénomène intervient-il ?',
    formulasLabel: 'Lois et formules clés',
    formulasIcon: '⚗️'
  },
  {
    id: 'si', icon: '⚙️', label: 'Sciences de l\'Ingénieur',
    color: 'var(--accent)',
    description: 'Systèmes mécaniques, énergétiques et informatiques — de la conception à la réalisation.',
    availableLevels: [2, 3],
    applicationLabel: 'Application industrielle',
    applicationIcon: '🏭',
    applicationQuestion: 'Où retrouve-t-on ce principe en ingénierie ?',
    formulasLabel: 'Relations fondamentales',
    formulasIcon: '📏'
  },
  {
    // Section « Génie climatique » (renommée le 2026-12-10 : le BTS FED devient le BTS GCB) :
    // l'identifiant 'fed', la vue 'btsfed' et les adresses /bts-fed et /module/fed-bts-… restent
    // (déjà indexées). Seuls les libellés affichés changent ; `keywords` garde les deux noms
    // de diplôme dans les descriptions SEO.
    id: 'fed', icon: '🌡️', label: 'Génie climatique',
    keywords: 'BTS FED, BTS GCB',
    color: 'var(--fed)',
    // Matière rattachée à la section « Génie climatique » (/bts-fed) et non aux modules pré-bac :
    // absente de /subjects, ses cours sont listés sur la page de la section (js/views/btsFed.js).
    section: 'btsfed',
    themeGroups: [
      { id: 'fed-s8a', prefix: 'fed-bts-a', label: 'S8-A · Connaissances fondamentales' },
      { id: 'fed-s8b', prefix: 'fed-bts-b', label: 'S8-B · Systèmes et technologies' },
      { id: 'fed-s8c', prefix: 'fed-bts-c', label: 'S8-C · Énergie électrique' },
      { id: 'fed-s8d', prefix: 'fed-bts-d', label: 'S8-D · Communication et réseaux' }
    ],
    description: 'Thermique, fluides, systèmes CVC — les savoirs techniques du génie climatique, pour le BTS FED (option génie climatique et fluidique) et le BTS GCB qui lui succède.',
    availableLevels: [3],
    applicationLabel: 'Application chantier',
    applicationIcon: '🏗️',
    applicationQuestion: 'Où retrouve-t-on ce principe sur une installation réelle ?',
    formulasLabel: 'Relations clés',
    formulasIcon: '🌡️'
  }
];

function getSubjectDef(id) {
  return SUBJECT_DEFS.find(s => s.id === id) || SUBJECT_DEFS[0];
}

// Vrai pour une matière qui a sa propre section (BTS FED) au lieu des modules pré-bac.
function isSectionSubject(id) {
  const s = SUBJECT_DEFS.find(d => d.id === id);
  return !!(s && s.section);
}

/* ── State defaults (factories) ── */
function defaultQuizState()       { return { current: 0, score: 0, answered: false, complete: false, pool: null, correctStreak: 0 }; }
function defaultExerciceState()   { return { current: null, attempts: 0, hintShown: false, solved: false, solutionShown: false, startedAt: Date.now() }; }
function defaultProblemeState()   { return { revealed: 0 }; }
function defaultEvaluationState() { return { current: 0, answers: [], complete: false, score: 0, totalPoints: 0, showCorrection: false }; }
function defaultCompanionState()  { return { points: 0, badges: [], objectives: { completed: [], inProgress: [] }, remediation: { moduleId: null, lacunes: [], attempts: {} }, freeMode: { enabled: false, level: null }, srs: {} }; }

/* ── Helpers ── */
function pluralize(word, count, plural) {
  return count > 1 ? (plural || word + 's') : word;
}

/* ── State ── */
const state = {
  view: 'home',
  subject: null,
  level: null,
  moduleSelectionMode: 'level',
  selectedTheme: 'all',
  moduleId: null,
  tab: 'cours',
  searchQuery: '',
  sortBy: 'default',
  activeKeywords: [],
  quizState: defaultQuizState(),
  exerciceState: defaultExerciceState(),
  problemeState: defaultProblemeState(),
  evaluationState: defaultEvaluationState(),
  companionState: JSON.parse(localStorage.getItem('sparkCompanionState') || JSON.stringify(defaultCompanionState())),
  progress: JSON.parse(localStorage.getItem('sparkProgress') || '{}'),
  moduleAccess: (typeof Storage !== 'undefined' && Storage.getModuleStatuses)
    ? Storage.getModuleStatuses()
    : JSON.parse(localStorage.getItem('sparkModuleStatus') || '{}'),
  flashcardState: null,
  chronoState: null,

};

function getModuleAccess(moduleId) {
  const s = state.moduleAccess && state.moduleAccess[moduleId];
  return s || { locked: false, maintenance: false };
}

function isModuleLocked(moduleId) {
  return !!getModuleAccess(moduleId).locked;
}

function isModuleInMaintenance(moduleId) {
  return !!getModuleAccess(moduleId).maintenance;
}

function isModuleUnavailable(moduleId) {
  const access = getModuleAccess(moduleId);
  return !!(access.locked || access.maintenance);
}

/* ── Module lookup ── */
function getModule(id) {
  return window.MODULES.find(m => m.id === id);
}

/* ── Theme ── */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('sparkTheme', next);
}

/* ── Progress helpers ── */
function saveProgress(moduleId, type) {
  if (!state.progress[moduleId]) state.progress[moduleId] = {};
  state.progress[moduleId][type] = true;
  localStorage.setItem('sparkProgress', JSON.stringify(state.progress));
}

/* ── Recent modules tracking ── */
function trackRecentModule(moduleId) {
  let recent = JSON.parse(localStorage.getItem('sparkRecent') || '[]');
  recent = recent.filter(id => id !== moduleId);
  recent.unshift(moduleId);
  if (recent.length > 5) recent = recent.slice(0, 5);
  localStorage.setItem('sparkRecent', JSON.stringify(recent));
}

function getRecentModules() {
  const recent = JSON.parse(localStorage.getItem('sparkRecent') || '[]');
  return recent.map(id => getModule(id)).filter(Boolean).slice(0, 3);
}

function getModuleProgress(moduleId) {
  const p = state.progress[moduleId] || {};
  const mod = getModule(moduleId);
  const hasEval = mod && mod.evaluation;
  const total = hasEval ? 4 : 3; // quiz, exercice, probleme [, evaluation]
  let done = 0;
  if (p.quiz) done++;
  if (p.exercice) done++;
  if (p.probleme) done++;
  if (hasEval && p.evaluation) done++;
  return { done, total, pct: Math.round((done / total) * 100) };
}
