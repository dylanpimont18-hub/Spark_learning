/* =========================================================
   Spark Learning – views/module.js
   Page d'un cours : titre, rubriques, contenu de la rubrique choisie
   ========================================================= */
const RUBRIQUES = [
  { id: 'cours', label: 'Cours', rendu: mod => renderCours(mod) },
  { id: 'quiz', label: 'Quiz', rendu: mod => renderQuiz(mod) },
  { id: 'exercice', label: 'Exercices', rendu: mod => renderExercice(mod) },
  { id: 'probleme', label: 'Problème', rendu: mod => renderProbleme(mod) }
];

function rubriquesDe(mod) {
  return RUBRIQUES.filter(r => r.id === 'cours' || (r.id === 'quiz' ? mod.quiz : r.id === 'exercice' ? mod.exercices : mod.probleme));
}

function renderRubrique() {
  const mod = getModule(state.moduleId);
  const r = rubriquesDe(mod).find(x => x.id === state.tab) || RUBRIQUES[0];
  return r.rendu(mod);
}

function renderModuleDetail() {
  const mod = getModule(state.moduleId);
  if (!mod) return renderIndisponible();
  marquerVu(mod.id);
  Storage.setDernier({ view: 'module', id: mod.id, tab: state.tab });
  return `
    <div class="al al-cadre">
      <p class="al-rubrique-matiere">${alLien('modules', { subject: mod.subject }, getSubjectDef(mod.subject).label)}</p>
      <h1>${mod.title}</h1>
      <nav class="al-onglets" aria-label="Rubriques du cours">
        ${rubriquesDe(mod).map(r => `<a data-nav href="${buildPath('module', { moduleId: mod.id, tab: r.id })}"${r.id === state.tab ? ' class="actif" aria-current="page"' : ''}>${r.label}</a>`).join('')}
      </nav>
      <div id="al-rubrique">${renderRubrique()}</div>
    </div>`;
}

/* Cours fermé par l'administration, retiré du site, inconnu, ou impossible à charger. */
function renderIndisponible() {
  const id = state.view === 'sujet' ? state.sujetId : state.moduleId;
  const info = state.view === 'sujet' ? getSujetInfo(id) : getModuleInfo(id);
  const retire = state.view !== 'sujet' && isModuleRetire(id);
  if (!info && !retire) return renderIntrouvable();
  const [titre, texte] = retire
    ? ['Ce cours n\'est plus proposé', 'Spark Learning est maintenant consacré au génie climatique, aux maths et à la physique du BTS. Ce cours n\'en fait plus partie.']
    : state.view !== 'sujet' && isModuleUnavailable(id) ? ['Ce cours n\'est pas encore ouvert', 'Il sera accessible prochainement. En attendant, les autres cours de la matière restent disponibles.']
    : ['Le contenu n\'a pas pu être chargé', 'Vérifie ta connexion, puis recharge la page.'];
  return `
    <div class="al al-cadre al-message">
      <h1>${titre}</h1>
      <p>${texte}</p>
      <div class="al-suite">
        ${info && (state.view === 'sujet' || !isModuleUnavailable(id)) ? '<button type="button" class="al-btn al-btn--principal" data-al="recharger">Recharger la page</button>' : ''}
        ${info ? alLien('modules', { subject: info.subject }, 'Voir les cours', 'al-btn') : ''}
        ${alLien('home', {}, 'Aller à l\'accueil', 'al-btn')}
      </div>
    </div>`;
}
AL_ACTIONS.recharger = () => window.location.reload();

/* Adresse inconnue : route, matière, cours ou sujet absents du catalogue (noindex, voir js/app.js:_estIntrouvable). */
function renderIntrouvable() {
  return `
    <div class="al al-cadre al-message">
      <h1>Page introuvable</h1>
      <p>L'adresse a peut-être changé ou contient une faute de frappe. Les cours et les sujets sont accessibles depuis l'accueil.</p>
      <div class="al-suite">${alLien('home', {}, 'Aller à l\'accueil', 'al-btn al-btn--principal')}</div>
    </div>`;
}
