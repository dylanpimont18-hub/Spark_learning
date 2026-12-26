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

/* Dernière page de travail, si elle existe toujours. */
function _reprendre() {
  const d = Storage.getDernier();
  const info = d && (d.view === 'sujet' ? getSujetInfo(d.id) : !isModuleUnavailable(d.id) && getModuleInfo(d.id));
  if (!info) return '';
  const rubrique = d.view === 'sujet' ? 'Sujet' : (RUBRIQUES.find(r => r.id === d.tab) || RUBRIQUES[0]).label;
  return alLien(d.view, d.view === 'sujet' ? { sujetId: d.id, partie: d.partie } : { moduleId: d.id, tab: d.tab },
    `<span>Reprendre</span><strong>${info.title}</strong><em>${rubrique}</em>`, 'al-reprendre');
}

/* Une carte par matière : son dessin, ses thèmes en quelques mots, puis ses cours et ses sujets. */
const _CARTES = {
  fed: { picto: 'fed-2', resume: 'Chauffage, ventilation, froid, eau…' },
  physique: { picto: 'physique-4', resume: 'Fluides, thermique, chimie, ondes…' },
  maths: { picto: 'maths-2', resume: 'Fonctions, équations, statistiques…' }
};

function _carteMatiere(s) {
  const nbCours = getThemes(s.id).reduce((n, t) => n + t.modules.length, 0);
  const nbSujets = window.AL_INDEX.sujets.filter(x => x.subject === s.id).length;
  const bouton = (vue, nb, nom, classe) => nb ? alLien(vue, { subject: s.id }, `${nb} ${nom}<span class="al-hors-ecran"> : ${s.label}</span>`, classe) : '';
  return `
        <section class="al-carte">
          ${alPicto(_CARTES[s.id].picto)}
          <div><h2>${s.label}</h2><p>${_CARTES[s.id].resume}</p></div>
          <div class="al-carte-boutons">
            ${bouton('modules', nbCours, 'cours', 'al-btn al-btn--principal')}
            ${bouton('sujets', nbSujets, nbSujets > 1 ? 'sujets' : 'sujet', 'al-btn')}
          </div>
        </section>`;
}

function renderHome() {
  return `
    <div class="al al-cadre al-accueil">
      <div class="al-entete"><h1>Génie climatique, maths et physique pour le BTS</h1>${alChoixProgramme()}</div>
      <p class="al-chapeau">Cours, quiz, exercices et sujets corrigés.</p>
      ${renderRechercheAccueil()}
      ${_reprendre()}
      <div class="al-cartes">${SUBJECT_DEFS.map(_carteMatiere).join('')}
      </div>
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
    return `<li data-cherche="${[m.title, m.subtitle, ...(m.keywords || [])].join(' ').replace(/["<>&]/g, ' ')}">${ferme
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
        entrees: themes.map(t => ({ html: t.label, action: 'theme', valeur: t.id })),
        contenu: `
          <div class="al-filtre"><label for="al-filtre">Trouver un cours</label><input type="search" id="al-filtre" placeholder="${{ fed: 'détendeur, calorifuge, RE2020…', physique: 'pression, pH, triphasé…', maths: 'dérivée, loi normale…' }[s.id]}" autocomplete="off"/><p id="al-filtre-vide" role="status"></p></div>
          ` + themes.map(t => `
          <section class="al-theme" id="${t.id}">
            <details${state.theme === t.id ? ' open' : ''}>
              <summary>${alPicto(t.id)}<h2>${t.label}</h2><span class="al-theme-nombre">${t.modules.length} cours</span></summary>
              <ul class="al-cours-liste">${t.modules.map(ligne).join('')}</ul>
            </details>
          </section>`).join('') + (td ? `
          <section class="al-theme"><h2>Travaux dirigés Revit et ArchiWIZARD</h2><p>${alLien('btsfed', {}, 'Ouvrir la page des TD')}</p></section>` : '')
      })}</div>
    </div>`;
}

// Ouvre un thème de la liste et l'amène sous l'en-tête.
function alOuvrirTheme(id) {
  const d = document.querySelector(`#${CSS.escape(id)} details`);
  if (!d) return;
  d.open = true;
  alMontrer(d);
}
AL_ACTIONS.theme = el => {
  el.closest('details')?.removeAttribute('open');
  alOuvrirTheme(el.dataset.valeur);
};

// Filtre de la liste : sans accent ni majuscule, sur le titre, le résumé et les mots-clés.
document.addEventListener('input', e => {
  if (e.target.id !== 'al-filtre') return;
  const simple = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const mots = simple(e.target.value).split(/\s+/).filter(Boolean);
  let total = 0;
  document.querySelectorAll('.al-theme details').forEach(d => {
    let n = 0;
    d.querySelectorAll('li').forEach(li => {
      const ok = mots.every(m => simple(li.dataset.cherche).includes(m));
      li.hidden = !ok;
      if (ok) n++;
    });
    d.parentElement.hidden = !n;
    d.open = mots.length > 0 && n > 0;
    total += n;
  });
  document.getElementById('al-filtre-vide').textContent = !mots.length ? '' : total ? `${total} cours` : 'Aucun cours ne correspond. Essaie un mot plus court.';
});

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
