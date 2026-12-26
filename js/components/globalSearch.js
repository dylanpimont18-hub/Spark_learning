/* =========================================================
   Spark Learning – components/globalSearch.js
   Recherche globale de cours et de sujets (Ctrl/Cmd+K), accessible depuis toutes les pages
   ========================================================= */
// Sigles et mots du métier que les étudiants tapent, et ce qu'on cherche à la place.
const SYNONYMES = { pac: 'pompe a chaleur', clim: 'climatisation', ecs: 'eau chaude sanitaire', cta: 'traitement air', mollier: 'enthalpique', vmc: 'ventilation', pv: 'photovoltaique', dpe: 'performance', elec: 'electricite', stat: 'statistique', proba: 'probabilite', ln: 'logarithme' };

/* Deux mots à une faute près (lettre en trop, oubliée ou changée). */
function _presque(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const [x, y] = [a.slice(i), b.slice(i)];
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}

const _mots = t => normalizeSearchText(t || '').split(/[^a-z0-9]+/).filter(Boolean);
const _VIDES = new Set(['de', 'du', 'des', 'la', 'le', 'les', 'l', 'd', 'a', 'au', 'aux', 'en', 'et', 'un', 'une']);

/* Thèmes, cours et sujets répondant à la recherche, les plus proches d'abord. */
function _findGlobal(query) {
  if (normalizeSearchText(query).trim().length < 2) return [];
  const tous = _mots(query), utiles = tous.filter(m => !_VIDES.has(m));
  if (!utiles.length) return [];
  const singulier = m => (m.length > 3 ? m.replace(/[sx]$/, '') : m);
  const variantes = [utiles.map(singulier)];
  if (utiles.length === 1 && SYNONYMES[utiles[0]]) variantes.push(_mots(SYNONYMES[utiles[0]]).filter(m => !_VIDES.has(m)));

  const themes = SUBJECT_DEFS.flatMap(s => getThemes(s.id)).map(t => ({ ...t, theme: t.id, title: t.label, subtitle: '', keywords: [], view: 'modules', data: { subject: t.subject, theme: t.id }, nature: `Thème de ${t.modules.length} cours`, bonus: 12, programmes: null }));
  const cours = window.AL_INDEX.modules.filter(m => !isModuleUnavailable(m.id))
    .map(m => ({ ...m, view: 'module', data: { moduleId: m.id, tab: 'cours' }, nature: 'Cours', bonus: m.programmes.includes(state.programme) ? 8 : 0 }));
  const sujets = window.AL_INDEX.sujets.map(s => ({ ...s, view: 'sujet', data: { sujetId: s.id, partie: 0 }, nature: 'Sujet', subtitle: s.resume, keywords: [], bonus: 0 }));
  const entrees = [...themes, ...cours, ...sujets].map(e => ({ e, titre: _mots(e.title), cles: _mots((e.keywords || []).join(' ')), sous: _mots(e.subtitle) }));

  const chercher = egal => entrees.map(x => {
    const note = Math.max(...variantes.map(termes => {
      let total = 0;
      for (const t of termes) {
        const n = x.titre.some(m => egal(m, t)) ? 40 : x.cles.some(m => egal(m, t)) ? 20 : x.sous.some(m => egal(m, t)) ? 14 : 0;
        if (!n) return 0;
        total += n;
      }
      return total / termes.length + (egal(x.titre[0], termes[0]) ? 6 : 0);
    }));
    return note ? { e: x.e, note: note + x.e.bonus } : null;
  }).filter(Boolean).sort((a, b) => b.note - a.note || a.e.title.localeCompare(b.e.title, 'fr')).slice(0, 8).map(x => x.e);

  const exacts = chercher((mot, t) => mot.startsWith(t));
  if (exacts.length) return exacts;
  // Rien trouvé : au milieu d'un mot, puis à une faute de frappe près.
  const milieu = chercher((mot, t) => t.length > 2 && mot.includes(t));
  return milieu.length ? milieu : chercher((mot, t) => t.length > 4 && (_presque(mot, t) || _presque(singulier(mot), t) || _presque(mot.slice(0, t.length), t)));
}

const _PICTO_SUJET = '<svg class="al-picto" viewBox="0 0 40 40" aria-hidden="true"><path class="trait" d="M10 5h14l7 7v23H10z"/><path class="trait-doux" d="M24 5v7h7M15 19h11M15 25h11"/></svg>';

function _resultatsRecherche(query) {
  const resultats = _findGlobal(query);
  if (!resultats.length) return query.trim().length < 2 ? '' : '<p class="al-recherche-vide">Aucun cours ni sujet trouvé. Essaie avec un seul mot.</p>';
  return resultats.map(e => `
    <a class="al-resultat" data-nav href="${buildPath(e.view, e.data)}">${e.view === 'sujet' ? _PICTO_SUJET : alPicto(e.theme)}<span><strong>${e.title}</strong><em>${e.nature} · ${getSubjectDef(e.subject).label}${e.programmes && e.programmes.length === 1 ? ` · BTS ${e.programmes[0].toUpperCase()} seulement` : ''}</em></span></a>`).join('');
}

function _renderGlobalSearchResults(query) {
  const zone = document.getElementById('global-search-results');
  if (zone) zone.innerHTML = (query.trim().length > 1 && `<div class="al">${_resultatsRecherche(query)}</div>`) || '<div class="global-search-empty">Tape au moins 2 caractères</div>';
}

/* ── Barre de recherche de l'accueil ── */
function renderRechercheAccueil() {
  return `
    <search class="al-recherche">
      <label for="al-recherche">Trouver un cours</label>
      <div class="al-recherche-champ">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l5 5"/></svg>
        <input type="search" id="al-recherche" placeholder="détendeur, Bernoulli, logarithme…" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-controls="al-resultats"/>
        <div id="al-resultats" class="al-resultats" hidden></div>
      </div>
    </search>`;
}

function _majRechercheAccueil(ouvrir = true) {
  const champ = document.getElementById('al-recherche'), zone = document.getElementById('al-resultats');
  if (!champ) return;
  zone.innerHTML = ouvrir ? _resultatsRecherche(champ.value) : '';
  zone.hidden = !zone.innerHTML;
}
document.addEventListener('input', e => { if (e.target.id === 'al-recherche') _majRechercheAccueil(); });
document.addEventListener('focusin', e => { if (e.target.id === 'al-recherche') _majRechercheAccueil(); });
document.addEventListener('pointerdown', e => { if (!e.target.closest('.al-recherche-champ')) _majRechercheAccueil(false); });
document.addEventListener('focusout', e => { if (e.relatedTarget && e.target.closest?.('.al-recherche-champ') && !e.relatedTarget.closest('.al-recherche-champ')) _majRechercheAccueil(false); });
// Clavier : flèches entre les résultats, Entrée ouvre le premier, Échap referme.
document.addEventListener('keydown', e => {
  const cadre = e.target.closest?.('.al-recherche-champ');
  if (!cadre) return;
  const champ = cadre.querySelector('input'), liens = [...cadre.querySelectorAll('.al-resultat')], i = liens.indexOf(e.target);
  if (e.key === 'ArrowDown' && liens.length) { e.preventDefault(); liens[Math.min(i + 1, liens.length - 1)].focus(); }
  else if (e.key === 'ArrowUp' && i >= 0) { e.preventDefault(); (liens[i - 1] || champ).focus(); }
  else if (e.key === 'Enter' && e.target === champ && liens.length) { e.preventDefault(); liens[0].click(); }
  else if (e.key === 'Escape') { champ.focus(); _majRechercheAccueil(false); }
});
// Le panneau de la loupe se referme quand on choisit un résultat.
document.addEventListener('click', e => { if (e.target.closest('#global-search-results a')) closeGlobalSearchPanel(); });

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
