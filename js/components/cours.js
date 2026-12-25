/* =========================================================
   Spark Learning – components/cours.js
   Rubrique « Cours » : huit parties, toujours dans le même ordre
   ========================================================= */

function _partiesCours(mod) {
  const c = mod.cours;
  const figures = c.diagrams || (c.diagram ? [c.diagram] : []);
  const bloc = t => `<div class="al-texte">${t}</div>`;
  return [
    c.intro && ['Mise en situation', bloc(c.intro)],
    c.principe && ['Le principe', bloc(c.principe) + figures.map((f, i) => alFigure(f, i + 1)).join('')],
    c.definitions?.length && ['Définitions', c.definitions.map(d => alEncadre('definition', d.term, bloc(d.def))).join('')],
    c.formulas?.length && ['Formules', alEncadre('retenir', 'À retenir', c.formulas.map(f => `
      <div class="al-formule"><div class="al-equation">$$${f.tex}$$</div>${f.legende ? `<p>${f.legende}</p>` : ''}</div>`).join(''))],
    c.method?.steps?.length && ['Méthode', `
      ${c.method.title ? `<p class="al-methode-titre">${c.method.title}</p>` : ''}
      <ol class="al-liste">${c.method.steps.map(s => `<li>${s}</li>`).join('')}</ol>`],
    c.example && ['Exemple résolu', `
      ${bloc(c.example.statement)}
      ${alEtapes(c.example.steps)}
      ${c.example.answer ? alEncadre('resultat', 'Résultat', bloc(c.example.answer)) : ''}`],
    c.piege && ['Erreur fréquente', bloc(c.piege)],
    c.recap?.length && ['Synthèse', `<ul class="al-liste">${c.recap.map(r => `<li>${r}</li>`).join('')}</ul>`]
  ].filter(Boolean);
}

function renderCours(mod) {
  const parties = _partiesCours(mod);
  const suivant = getModuleSuivant(mod.id);
  return alPage({
    titreSommaire: 'Dans ce cours',
    resumeMobile: `Dans ce cours (${parties.length} parties)`,
    entrees: parties.map(([titre], i) => ({ html: `${i + 1}. ${titre}`, action: 'ancre', valeur: 'partie-' + (i + 1), actif: i === 0 })),
    contenu: parties.map(([titre, corps], i) => `
      <section class="al-partie" id="partie-${i + 1}">
        <h2><span>${i + 1}</span>${titre}</h2>
        ${corps}
      </section>`).join('') + `
      ${mod.subject === 'maths' ? '' : alSource('Les valeurs courantes de ce cours sont des ordres de grandeur : la notice du fabricant et les données de l\'énoncé passent en premier.')}
      <div class="al-suite">
        ${suivant ? alLien('module', { moduleId: suivant.id, tab: 'cours' }, `Cours suivant : ${suivant.title}`, 'al-btn') : alLien('modules', { subject: mod.subject }, 'Retour aux cours', 'al-btn')}
        ${alLien('module', { moduleId: mod.id, tab: 'quiz' }, 'Passer au quiz', 'al-btn al-btn--principal')}
      </div>`
  });
}

AL_ACTIONS.ancre = el => {
  const cible = document.getElementById(el.dataset.valeur);
  if (!cible) return;
  el.closest('details')?.removeAttribute('open');
  alMontrer(cible);
};

// Le sommaire suit la lecture.
let _observateurSommaire = null;
function suivreSommaire(zone) {
  if (_observateurSommaire) _observateurSommaire.disconnect();
  _observateurSommaire = null;
  const parties = zone.querySelectorAll('.al-partie');
  if (!parties.length || !('IntersectionObserver' in window)) return;
  _observateurSommaire = new IntersectionObserver(entrees => {
    entrees.filter(e => e.isIntersecting).forEach(e => {
      zone.querySelectorAll('[data-al="ancre"]').forEach(b => {
        const actif = b.dataset.valeur === e.target.id;
        b.classList.toggle('actif', actif);
        if (actif) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  parties.forEach(p => _observateurSommaire.observe(p));
}
