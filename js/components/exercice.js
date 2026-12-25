/* =========================================================
   Spark Learning – components/exercice.js
   Rubrique « Exercices » : à valeur (nombre comparé, indice, solution) ou à réponse libre
   ========================================================= */

function _essaiCourant(mod) {
  const es = state.exerciceState;
  es.index = Math.min(es.index, mod.exercices.length - 1);
  if (!es.essais[es.index]) es.essais[es.index] = nouvelEssai(mod.exercices[es.index]);
  return es.essais[es.index];
}

function renderExercice(mod) {
  const es = state.exerciceState, essai = _essaiCourant(mod), ex = mod.exercices[es.index];
  const dernier = es.index === mod.exercices.length - 1;
  return alPage({
    titreSommaire: 'Exercices',
    resumeMobile: `Exercices (${es.index + 1} sur ${mod.exercices.length})`,
    entrees: mod.exercices.map((x, i) => ({ html: `${i + 1}. ${x.titre}`, action: 'exercice-ouvrir', valeur: i, actif: i === es.index })),
    contenu: `
      <h2 class="al-question" tabindex="-1">${ex.titre}</h2>
      ${alSource(ex.source)}
      ${ex.type === 'libre' ? _exerciceLibre(mod, ex, essai, es.index) : _exerciceValeur(essai)}
      <div class="al-suite">
        ${ex.type === 'libre' ? '<span></span>' : '<button type="button" class="al-btn" data-al="exercice-autre">Refaire avec d\'autres valeurs</button>'}
        ${dernier
          ? (mod.probleme ? alLien('module', { moduleId: mod.id, tab: 'probleme' }, 'Passer au problème', 'al-btn al-btn--principal') : '')
          : `<button type="button" class="al-btn al-btn--principal" data-al="exercice-ouvrir" data-valeur="${es.index + 1}">Exercice suivant</button>`}
      </div>`
  });
}

function _exerciceValeur(essai) {
  const t = essai.tirage;
  const message = {
    juste: alEncadre('resultat', 'C\'est la bonne valeur', '<p>Compare ta démarche avec la solution posée.</p>'),
    faux: alEncadre('attention', 'Ce n\'est pas la bonne valeur', '<p>Relis les données et les unités, puis essaie encore avec l\'indice.</p>'),
    illisible: alEncadre('neutre', 'Valeur à compléter', '<p>Écris un seul nombre, par exemple 12,5.</p>')
  }[essai.etat] || '';
  return `
    <div class="al-texte">${t.statement}</div>
    ${alFigure(t.figure)}
    <form class="al-saisie" data-saisie="exercice">
      <label class="sr-only" for="al-valeur">Ta réponse${t.unit ? ` en ${escapeHtml(t.unit)}` : ''}</label>
      <input id="al-valeur" type="text" inputmode="text" autocomplete="off" value="${escapeHtml(essai.saisie)}"${essai.etat === 'juste' ? ' readonly' : ''} />
      ${t.unit ? `<span>${t.unit}</span>` : ''}
      ${essai.etat === 'juste' ? '' : '<button type="submit" class="al-btn al-btn--principal">Valider</button>'}
    </form>
    <div role="status">${message}</div>
    ${essai.indice && t.hint ? alEncadre('neutre', 'Indice', `<div class="al-texte">${t.hint}</div>`) : ''}
    ${essai.solution ? alCorrection(t.solution, 'Solution') : `
      <p class="al-aides">
        ${essai.indice || !t.hint ? '' : '<button type="button" data-al="exercice-indice">Voir l\'indice</button>'}
        <button type="button" data-al="exercice-solution">Voir la solution</button>
      </p>`}`;
}

function _exerciceLibre(mod, ex, essai, i) {
  return `
    <div class="al-texte">${ex.enonce}</div>
    ${alFigure(ex.figure)}
    ${Reponse.html(`${mod.id}.ex${i}`)}
    ${essai.ouverte ? alCorrection(ex.correction)
      : '<button type="button" class="al-btn al-btn--principal" data-al="exercice-correction">Voir la correction</button>'}`;
}

const _essai = () => state.exerciceState.essais[state.exerciceState.index];

document.addEventListener('submit', e => {
  if (!e.target.matches('[data-saisie="exercice"]')) return;
  e.preventDefault();
  const es = state.exerciceState;
  es.essais[es.index] = validerEssai(_essai(), e.target.querySelector('input').value);
  alActualiser(es.essais[es.index].etat === 'juste' ? '.al-correction' : '#al-valeur');
});
AL_ACTIONS['exercice-ouvrir'] = el => {
  state.exerciceState.index = +el.dataset.valeur;
  alActualiser('.al-question', { defiler: true });
};
AL_ACTIONS['exercice-autre'] = () => {
  delete state.exerciceState.essais[state.exerciceState.index];
  alActualiser('.al-question', { defiler: true });
};
// Un nombre tapé mais pas encore validé est gardé quand l'indice ou la solution s'affiche.
const _garderSaisie = () => { const c = document.getElementById('al-valeur'); if (c) _essai().saisie = c.value; };
AL_ACTIONS['exercice-indice'] = () => { _garderSaisie(); _essai().indice = true; alActualiser('#al-valeur'); };
AL_ACTIONS['exercice-solution'] = () => { _garderSaisie(); _essai().solution = true; alActualiser('.al-correction', { defiler: true }); };
AL_ACTIONS['exercice-correction'] = () => { _essai().ouverte = true; alActualiser('.al-correction', { defiler: true }); };
