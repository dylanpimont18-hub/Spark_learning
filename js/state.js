/* =========================================================
   Spark Learning – state.js
   État global, thème, repères « déjà vu », accès au catalogue
   ========================================================= */

/* ── Matières (ordre d'affichage) ──
   L'identifiant 'fed' et les adresses /module/fed-bts-… sont conservés : déjà indexés et partagés. */
const SUBJECT_DEFS = [
  { id: 'fed', label: 'Génie climatique', description: 'Chauffage, traitement d\'air, réseaux, froid, électricité, régulation, conduite de chantier.' },
  { id: 'physique', label: 'Physique-chimie', description: 'Fluides, thermodynamique, chimie de l\'eau, combustion, électricité, acoustique.' },
  { id: 'maths', label: 'Mathématiques', description: 'Remise à niveau, fonctions, équations différentielles, statistiques, probabilités.' }
];

function getSubjectDef(id) {
  return SUBJECT_DEFS.find(s => s.id === id) || SUBJECT_DEFS[0];
}
function isSubject(id) {
  return SUBJECT_DEFS.some(s => s.id === id);
}

/* ── Catalogue (window.AL_INDEX) et contenus chargés (window.MODULES, window.SUJETS) ── */
function getModuleInfo(id) { return window.AL_INDEX.modules.find(m => m.id === id); }
function getSujetInfo(id)  { return window.AL_INDEX.sujets.find(s => s.id === id); }
function getModule(id)     { return window.MODULES.find(m => m.id === id); }
function getSujet(id)      { return window.SUJETS.find(s => s.id === id); }
function isModuleRetire(id) { return window.AL_INDEX.retires.includes(id); }

function getThemes(subject) {
  return window.AL_INDEX.themes
    .filter(t => t.subject === subject)
    .map(t => ({ ...t, modules: window.AL_INDEX.modules.filter(m => m.theme === t.id && m.programmes.includes(state.programme)) }))
    .filter(t => t.modules.length);
}

// Cours suivant de la même matière, dans l'ordre du catalogue.
function getModuleSuivant(id) {
  const m = getModuleInfo(id);
  if (!m) return null;
  // Un cours ouvert par un lien peut être hors du BTS choisi : on suit alors le sien.
  const programme = m.programmes.includes(state.programme) ? state.programme : m.programmes[0];
  const liste = window.AL_INDEX.modules.filter(x => x.subject === m.subject && x.programmes.includes(programme) && !isModuleUnavailable(x.id));
  return liste[liste.findIndex(x => x.id === id) + 1] || null;
}

function normalizeSearchText(str) {
  return (str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’]/g, '\'');
}

/* ── État par défaut des rubriques ── */
function defaultQuizState()     { return { current: 0, pool: null, reponses: [], complete: false }; }
function defaultExerciceState() { return { index: 0, essais: {} }; }
function defaultProblemeState() { return { ouvertes: {} }; }
function defaultSujetState()    { return { ouvertes: {} }; }

function pluralize(word, count, plural) {
  return count > 1 ? (plural || word + 's') : word;
}

/* ── État ── */
const state = {
  view: 'home',
  subject: null,
  moduleId: null,
  tab: 'cours',
  sujetId: null,
  partie: 0,                       // sujet : 0 = présentation, 1… = parties
  quizState: defaultQuizState(),
  exerciceState: defaultExerciceState(),
  problemeState: defaultProblemeState(),
  sujetState: defaultSujetState(),
  programme: Storage.getProgramme(), // 'fed' ou 'gcb' : cours affichés dans les listes
  vus: Storage.getVus(),
  moduleAccess: Storage.getModuleStatuses()
};

function getModuleAccess(moduleId) {
  return (state.moduleAccess && state.moduleAccess[moduleId]) || { locked: false, maintenance: false };
}
function isModuleLocked(moduleId)        { return !!getModuleAccess(moduleId).locked; }
function isModuleInMaintenance(moduleId) { return !!getModuleAccess(moduleId).maintenance; }
function isModuleUnavailable(moduleId) {
  const access = getModuleAccess(moduleId);
  return !!(access.locked || access.maintenance);
}

/* ── Thème ── */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) btn.setAttribute('aria-label', theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre');
}

function toggleTheme() {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('sparkTheme', next);
}

/* ── Cours et sujets déjà vus ── */
function marquerVu(id) {
  if (state.vus[id]) return;
  state.vus[id] = true;
  Storage.setVus(state.vus);
}
function isVu(id) { return !!state.vus[id]; }
