/* =========================================================
   Spark Learning – components/globalSearch.js
   Recherche globale de cours et de sujets (Ctrl/Cmd+K), accessible depuis toutes les pages
   ========================================================= */
function _findGlobal(query) {
  const q = normalizeSearchText(query).trim();
  if (q.length < 2) return [];
  const termes = q.split(/\s+/);
  const entrees = window.AL_INDEX.modules.filter(m => !isModuleUnavailable(m.id))
    .map(m => ({ view: 'module', data: { moduleId: m.id, tab: 'cours' }, nature: 'Cours', ...m }))
    .concat(window.AL_INDEX.sujets.map(s => ({ ...s, view: 'sujet', data: { sujetId: s.id, partie: 0 }, nature: 'Sujet', subtitle: s.resume, keywords: [] })));
  return entrees.map(e => {
    const titre = normalizeSearchText(e.title), sous = normalizeSearchText(e.subtitle), mots = normalizeSearchText(e.keywords.join(' '));
    if (!termes.every(t => `${titre} ${sous} ${mots}`.includes(t))) return null;
    // Les titres qui commencent par la recherche passent en premier.
    return { e, score: (titre.startsWith(q) ? 30 : 0) + (titre.includes(q) ? 15 : 0) + (mots.includes(q) ? 8 : 0) + (sous.includes(q) ? 4 : 0) };
  }).filter(Boolean)
    .sort((a, b) => b.score - a.score || a.e.title.localeCompare(b.e.title, 'fr'))
    .slice(0, 8)
    .map(x => x.e);
}

function _renderGlobalSearchResults(query) {
  const resultsEl = document.getElementById('global-search-results');
  if (!resultsEl) return;
  const results = _findGlobal(query);
  if (!results.length) {
    resultsEl.innerHTML = `<div class="global-search-empty">${query.trim().length < 2 ? 'Tape au moins 2 caractères' : 'Aucun cours ni sujet trouvé'}</div>`;
    return;
  }
  resultsEl.innerHTML = results.map(e => `
    <a class="global-search-result" data-nav href="${buildPath(e.view, e.data)}" onclick="closeGlobalSearchPanel()">
      <span class="global-search-result-content">
        <span class="global-search-result-title">${e.title}</span>
        <span class="global-search-result-meta">${e.nature} · ${getSubjectDef(e.subject).label}${e.programmes && e.programmes.length === 1 ? ` · BTS ${e.programmes[0].toUpperCase()} seulement` : ''}</span>
      </span>
    </a>`).join('');
}

function openGlobalSearchPanel() {
  const panel = document.getElementById('global-search-panel');
  const input = document.getElementById('global-module-search');
  const toggle = document.getElementById('global-search-toggle');
  if (!panel || !input || !toggle) return;
  panel.classList.add('open');
  panel.setAttribute('aria-hidden', 'false');
  toggle.setAttribute('aria-expanded', 'true');
  input.focus();
  _renderGlobalSearchResults(input.value || '');
}

function closeGlobalSearchPanel() {
  const panel = document.getElementById('global-search-panel');
  const toggle = document.getElementById('global-search-toggle');
  if (!panel || !toggle) return;
  panel.classList.remove('open');
  panel.setAttribute('aria-hidden', 'true');
  toggle.setAttribute('aria-expanded', 'false');
}

function toggleGlobalSearchPanel() {
  const panel = document.getElementById('global-search-panel');
  if (!panel) return;
  if (panel.classList.contains('open')) closeGlobalSearchPanel();
  else openGlobalSearchPanel();
}
