/* =========================================================
   Spark Learning – views/accueil.js
   Accueil par matière, liste des cours par thème, liste des sujets d'entraînement
   ========================================================= */

const PROGRAMMES = [{ id: 'fed', label: 'BTS FED' }, { id: 'gcb', label: 'BTS GCB' }];

// Choix du BTS : filtre les listes de cours, mémorisé dans le navigateur.
function alChoixProgramme() {
  return `
    <div class="al-programme" role="group" aria-label="Choix du BTS">
      ${PROGRAMMES.map(p => `<button type="button" data-al="programme" data-valeur="${p.id}" aria-pressed="${state.programme === p.id}">${p.label}</button>`).join('')}
    </div>`;
}

AL_ACTIONS.programme = el => {
  const choix = el.dataset.valeur;
  if (choix === state.programme) return;
  state.programme = choix;
  Storage.setProgramme(choix);
  const y = window.scrollY;
  render();
  window.scrollTo(0, y);
  document.querySelector(`.al-programme [data-valeur="${choix}"]`)?.focus({ preventScroll: true });
};

const _enteteMatiere = s => `<div class="al-entete"><h1>${s.label}</h1>${alChoixProgramme()}</div>`;

function renderHome() {
  return `
    <div class="al al-cadre al-accueil">
      <h1>Génie climatique, maths et physique pour le BTS</h1>
      <p class="al-chapeau">Réviser une notion, s'exercer, puis traiter un sujet complet.</p>
      ${alChoixProgramme()}
      ${SUBJECT_DEFS.map(s => {
        const sujets = window.AL_INDEX.sujets.some(x => x.subject === s.id);
        return `
        <section class="al-matiere">
          <div><h2>${s.label}</h2><p>${s.description}</p></div>
          <div class="al-matiere-liens">
            ${alLien('modules', { subject: s.id }, 'Cours et exercices', 'al-btn')}
            ${sujets ? alLien('sujets', { subject: s.id }, 'Sujets d\'entraînement', 'al-btn al-btn--principal') : ''}
          </div>
        </section>`;
      }).join('')}
    </div>`;
}

const _ongletsMatiere = (subject, actif) => `
  <nav class="al-onglets" aria-label="${getSubjectDef(subject).label}">
    <a data-nav href="${buildPath('modules', { subject })}"${actif === 'modules' ? ' class="actif" aria-current="page"' : ''}>Cours et exercices</a>
    <a data-nav href="${buildPath('sujets', { subject })}"${actif === 'sujets' ? ' class="actif" aria-current="page"' : ''}>Sujets d'entraînement</a>
  </nav>`;

function renderModulesList() {
  const s = getSubjectDef(state.subject), themes = getThemes(s.id);
  // En GCB, on signale ce qui change par rapport au FED.
  const mention = m => {
    const gcb = state.programme !== 'gcb' ? '' : !m.programmes.includes('fed') ? 'Nouveau' : m.renforceGcb ? 'Renforcé' : m.complementGcb ? 'Complément' : '';
    const textes = [gcb && `<strong>${gcb}</strong>`, isVu(m.id) && 'Déjà vu'].filter(Boolean);
    return textes.length ? `<em>${textes.join(' · ')}</em>` : '';
  };
  const ligne = m => {
    const ferme = isModuleUnavailable(m.id);
    const corps = `<span class="al-cours-titre">${m.title}</span><span class="al-cours-sous-titre">${m.subtitle || ''}</span>`;
    return `<li>${ferme
      ? `<div class="al-cours ferme"><span>${corps}</span><em>Pas encore ouvert</em></div>`
      : alLien('module', { moduleId: m.id, tab: 'cours' }, `<span>${corps}</span>${mention(m)}`, 'al-cours')}</li>`;
  };
  const td = s.id === 'fed' && typeof isBtsFedClosedForViewer === 'function' && !isBtsFedClosedForViewer();
  return `
    <div class="al al-cadre">
      ${_enteteMatiere(s)}
      ${_ongletsMatiere(s.id, 'modules')}
      ${state.programme === 'gcb' ? '<p class="al-note-programme">Programme du BTS GCB, à partir de septembre 2027. « Nouveau » : absent du BTS FED. « Renforcé » : déjà vu en FED, mais plus exigé. « Complément » : utile, mais hors programme.</p>' : ''}
      <div id="al-rubrique">${alPage({
        titreSommaire: 'Thèmes',
        resumeMobile: `Thèmes (${themes.length})`,
        entrees: themes.map((t, i) => ({ html: t.label, action: 'ancre', valeur: 'theme-' + i, actif: i === 0 })),
        contenu: themes.map((t, i) => `
          <section class="al-partie" id="theme-${i}">
            <h2>${t.label}</h2>
            <ul class="al-cours-liste">${t.modules.map(ligne).join('')}</ul>
          </section>`).join('') + (td ? `
          <section class="al-partie"><h2>Travaux dirigés Revit et ArchiWIZARD</h2><p>${alLien('btsfed', {}, 'Ouvrir la page des TD')}</p></section>` : '')
      })}</div>
    </div>`;
}

function renderSujetsList() {
  const s = getSubjectDef(state.subject);
  const sujets = window.AL_INDEX.sujets.filter(x => x.subject === s.id);
  return `
    <div class="al al-cadre">
      ${_enteteMatiere(s)}
      ${_ongletsMatiere(s.id, 'sujets')}
      <div class="al-colonne">
        <p>${s.id === 'maths'
          ? 'Des sujets complets écrits pour ce site, du même type que ceux du BTS, avec des situations de génie climatique.'
          : 'Des sujets complets, préparés à partir des sujets du BTS FED. L\'origine de chaque sujet est indiquée.'}
          Tu écris tes réponses, puis tu les compares à la correction.</p>
        ${state.programme === 'gcb' && s.id !== 'maths' ? '<p>Il n\'existe pas encore de sujet de BTS GCB. Ces sujets restent un bon entraînement.</p>' : ''}
        ${sujets.length ? `<ul class="al-cours-liste">${sujets.map(x => `
          <li>${alLien('sujet', { sujetId: x.id }, `
            <span><span class="al-cours-titre">${x.title}</span><span class="al-cours-sous-titre">${x.resume || ''}</span>
            <span class="al-cours-sous-titre">${x.source ? x.source + ' · ' : ''}${x.parties} parties, ${x.questions} questions</span></span>
            ${isVu(x.id) ? '<em>Déjà vu</em>' : ''}`, 'al-cours')}</li>`).join('')}</ul>`
        : '<p>Les premiers sujets arrivent bientôt.</p>'}
      </div>
    </div>`;
}
