/* =========================================================
   Spark Learning – components/quiz.js
   Rubrique « Quiz » : une question à la fois, correction immédiate
   ========================================================= */

function renderQuiz(mod) {
  const qs = state.quizState;
  if (!qs.pool) qs.pool = tirerQuiz(mod);
  const etat = i => qs.reponses[i] === undefined
    ? (i === qs.current && !qs.complete ? 'En cours' : 'À faire')
    : qs.pool[i].options[qs.reponses[i]].juste ? 'Juste' : 'À revoir';
  const faites = qs.reponses.filter(r => r !== undefined).length;
  return alPage({
    titreSommaire: 'Questions',
    resumeMobile: `Questions (${faites} sur ${qs.pool.length})`,
    entrees: qs.pool.map((q, i) => ({ html: `Question ${i + 1}`, etat: etat(i), action: 'quiz-question', valeur: i, actif: i === qs.current && !qs.complete })),
    contenu: qs.complete ? _bilanQuiz(mod, qs) : _questionQuiz(qs)
  });
}

function _questionQuiz(qs) {
  const q = qs.pool[qs.current], choix = qs.reponses[qs.current], repondu = choix !== undefined;
  const options = q.options.map((o, i) => {
    const classe = !repondu ? '' : o.juste ? ' juste' : i === choix ? ' choisie' : '';
    const mention = !repondu ? '' : i === choix && o.juste ? 'Ta réponse, juste' : o.juste ? 'Bonne réponse' : i === choix ? 'Ta réponse' : '';
    return `
      <button type="button" class="al-option${classe}" data-al="quiz-repondre" data-valeur="${i}"${repondu ? ' disabled' : ''}>
        <b aria-hidden="true">${'ABCD'[i]}</b><span>${o.texte}</span>${mention ? `<em>${mention}</em>` : ''}
      </button>`;
  }).join('');
  const derniere = qs.pool.every((_, i) => i === qs.current || qs.reponses[i] !== undefined);
  return `
    <p class="al-numero">Question ${qs.current + 1} sur ${qs.pool.length}</p>
    <h2 class="al-question" tabindex="-1">${q.q}</h2>
    ${alFigure(q.figure)}
    <div class="al-options">${options}</div>
    ${repondu ? `
      <div role="status">${alEncadre('neutre', 'Explication', `<div class="al-texte">${q.correction}</div>`)}</div>
      <div class="al-suite">
        ${alLien('module', { moduleId: state.moduleId, tab: 'cours' }, 'Revoir le cours', 'al-btn')}
        <button type="button" class="al-btn al-btn--principal" data-al="quiz-suivante">${derniere ? 'Voir le bilan' : 'Question suivante'}</button>
      </div>` : ''}`;
}

function _bilanQuiz(mod, qs) {
  const score = scoreQuiz(qs.pool, qs.reponses);
  const revoir = qs.pool.map((q, i) => ({ q, i })).filter(({ q, i }) => !q.options[qs.reponses[i]].juste);
  return `
    <h2 class="al-question" tabindex="-1">${score} ${pluralize('réponse', score)} ${pluralize('juste', score)} sur ${qs.pool.length}</h2>
    ${revoir.length ? `
      <p>${revoir.length > 1 ? 'Ces questions méritent' : 'Cette question mérite'} une seconde lecture :</p>
      <ul class="al-liens">${revoir.map(({ q, i }) => `<li><button type="button" data-al="quiz-question" data-valeur="${i}">${q.q}</button></li>`).join('')}</ul>`
    : '<p>Toutes les notions de ce quiz sont acquises.</p>'}
    <div class="al-suite">
      <button type="button" class="al-btn" data-al="quiz-recommencer">Recommencer le quiz</button>
      ${alLien('module', { moduleId: mod.id, tab: 'exercice' }, 'Passer aux exercices', 'al-btn al-btn--principal')}
    </div>`;
}

AL_ACTIONS['quiz-repondre'] = el => {
  const qs = state.quizState;
  if (qs.reponses[qs.current] !== undefined) return;
  qs.reponses[qs.current] = +el.dataset.valeur;
  alActualiser('[data-al="quiz-suivante"]');
};
AL_ACTIONS['quiz-question'] = el => {
  state.quizState.current = +el.dataset.valeur;
  state.quizState.complete = false;
  alActualiser('.al-question', { defiler: true });
};
AL_ACTIONS['quiz-suivante'] = () => {
  const qs = state.quizState, n = qs.pool.length;
  // Première question sans réponse après celle-ci, en reprenant au début si besoin.
  const suite = Array.from({ length: n }, (_, k) => (qs.current + 1 + k) % n).find(i => qs.reponses[i] === undefined);
  if (suite === undefined) qs.complete = true; else qs.current = suite;
  alActualiser('.al-question', { defiler: true });
};
AL_ACTIONS['quiz-recommencer'] = () => {
  state.quizState = defaultQuizState();
  alActualiser('.al-question', { defiler: true });
};
