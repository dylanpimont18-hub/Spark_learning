/* =========================================================
   Spark Learning – components/probleme.js
   Rubrique « Problème » : une situation, plusieurs questions à réponse libre
   ========================================================= */

/* Question à réponse libre, commune aux problèmes et aux sujets d'entraînement.
   L'étudiant écrit, affiche la correction et compare : aucun verdict. */
function alQuestionLibre({ cle, numero, enonce, points, complement, correction, ouverte }) {
  return `
    <section class="al-question-libre" id="q-${cle.replace(/\W/g, '-')}">
      <div class="al-enonce">
        <span class="al-enonce-numero">${numero}</span>
        <div class="al-texte">${enonce}</div>
        ${points ? `<span class="al-points">${nb(points)} ${pluralize('pt', points)}</span>` : ''}
      </div>
      ${complement || ''}
      ${Reponse.html(cle, `Ta réponse à la question ${numero}`)}
      ${ouverte ? alCorrection(correction)
        : `<button type="button" class="al-btn" data-al="libre-correction" data-valeur="${cle}">Voir la correction</button>`}
    </section>`;
}

AL_ACTIONS['libre-correction'] = el => {
  const cle = el.dataset.valeur;
  (state.view === 'sujet' ? state.sujetState : state.problemeState).ouvertes[cle] = true;
  alActualiser(`#q-${cle.replace(/\W/g, '-')} .al-correction`, { defiler: true });
};

function renderProbleme(mod) {
  const p = mod.probleme, ouvertes = state.problemeState.ouvertes;
  const cle = i => `${mod.id}.pb${i}`;
  const suivant = getModuleSuivant(mod.id);
  return alPage({
    titreSommaire: 'Le problème',
    entrees: [{ html: 'Situation', action: 'ancre', valeur: 'situation' }]
      .concat(p.tasks.map((_, i) => ({ html: `Question ${i + 1}`, action: 'ancre', valeur: 'q-' + cle(i).replace(/\W/g, '-') }))),
    contenu: `
      <section id="situation">
        <h2>Situation</h2>
        <div class="al-texte">${p.context}</div>
        ${alFigure(p.figure)}
      </section>
      ${p.tasks.map((t, i) => alQuestionLibre({ cle: cle(i), numero: i + 1, enonce: t, correction: [p.solutions[i]], ouverte: ouvertes[cle(i)] })).join('')}
      ${p.finalAnswer && p.tasks.every((_, i) => ouvertes[cle(i)]) ? alEncadre('resultat', 'Conclusion', `<div class="al-texte">${p.finalAnswer}</div>`) : ''}
      <div class="al-suite">
        ${alLien('sujets', { subject: mod.subject }, 'Sujets d\'entraînement', 'al-btn')}
        ${suivant ? alLien('module', { moduleId: suivant.id, tab: 'cours' }, 'Cours suivant', 'al-btn al-btn--principal') : ''}
      </div>`
  });
}
