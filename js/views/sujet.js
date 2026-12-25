/* =========================================================
   Spark Learning – views/sujet.js
   Sujet d'entraînement : présentation et documents, puis une page par partie.
   Aucune note, aucun verdict : l'étudiant écrit, affiche la correction et compare.
   ========================================================= */
const _lettre = i => String.fromCharCode(65 + i);
const _pointsPartie = p => p.questions.reduce((s, q) => s + (q.points || 0), 0);
const _affPoints = n => `${nb(Math.round(n * 100) / 100)} ${pluralize('point', n)}`;

function renderSujet() {
  const s = getSujet(state.sujetId);
  if (!s) return renderIndisponible();
  marquerVu(s.id);
  Storage.setDernier({ view: 'sujet', id: s.id, partie: state.partie });
  return `
    <div class="al al-cadre">
      <p class="al-rubrique-matiere">${alLien('sujets', { subject: s.subject }, `${getSubjectDef(s.subject).label} · Sujets d'entraînement`)}</p>
      <h1 class="al-titre-filet">${s.title}</h1>
      <div id="al-rubrique">${renderSujetRubrique()}</div>
    </div>`;
}

function renderSujetRubrique() {
  const s = getSujet(state.sujetId), n = Math.min(state.partie, s.parties.length);
  const adresse = i => buildPath('sujet', { sujetId: s.id, partie: i });
  return alPage({
    titreSommaire: 'Le sujet',
    resumeMobile: n ? `Partie ${_lettre(n - 1)} sur ${s.parties.length}` : 'Parties du sujet',
    entrees: [{ html: s.documents?.length ? 'Présentation et documents' : 'Présentation', href: adresse(0), actif: n === 0 }]
      .concat(s.parties.map((p, i) => ({ html: `Partie ${_lettre(i)}. ${p.titre}`, href: adresse(i + 1), actif: n === i + 1 }))),
    contenu: n ? _partieSujet(s, n - 1, adresse) : _presentationSujet(s, adresse)
  });
}

function _document(d) {
  return `<div class="al-document-corps">${d.html}</div>`;
}

function _presentationSujet(s, adresse) {
  return `
    <h2>Présentation</h2>
    ${alSource(s.source)}
    ${alSource(s.mention)}
    <div class="al-texte">${s.presentation}</div>
    ${alEncadre('neutre', 'Comment travailler ce sujet', '<p>Les parties sont indépendantes. Écris ta réponse à chaque question, puis affiche la correction et compare. Tes réponses restent dans ce navigateur.</p>')}
    <table class="al-bareme">
      <thead><tr><th>Partie</th><th>Questions</th><th>Barème</th></tr></thead>
      <tbody>${s.parties.map((p, i) => `<tr><td><a data-nav href="${adresse(i + 1)}">${_lettre(i)}. ${p.titre}</a></td><td>${p.questions.length}</td><td>${_affPoints(_pointsPartie(p))}</td></tr>`).join('')}</tbody>
    </table>
    ${s.documents?.length ? `<h2>Documents</h2>${s.documents.map(d => `<section class="al-document"><h3>${d.titre}</h3>${_document(d)}</section>`).join('')}` : ''}
    <div class="al-suite"><span></span><a data-nav class="al-btn al-btn--principal" href="${adresse(1)}">Commencer la partie A</a></div>`;
}

function _partieSujet(s, i, adresse) {
  const p = s.parties[i], dejaMontres = new Set();
  const questions = p.questions.map((q, k) => {
    const cle = `${s.id}.${i}.${k}`;
    const docs = (q.documents || []).map(d => {
      const premier = !dejaMontres.has(d);
      dejaMontres.add(d);
      return `<details class="al-document"${premier ? ' open' : ''}><summary>${s.documents[d].titre}</summary>${_document(s.documents[d])}</details>`;
    }).join('');
    return alQuestionLibre({ cle, numero: _lettre(i) + (k + 1), enonce: q.enonce, points: q.points, complement: docs + alFigure(q.figure), correction: q.correction, ouverte: state.sujetState.ouvertes[cle] });
  }).join('');
  return `
    <h2><span>${_lettre(i)}</span>${p.titre}</h2>
    <p class="al-numero">${_affPoints(_pointsPartie(p))}</p>
    ${alSource(p.source || s.source)}
    ${p.intro ? `<div class="al-texte">${p.intro}</div>` : ''}
    ${questions}
    <div class="al-suite">
      <a data-nav class="al-btn" href="${adresse(i)}">${i ? 'Partie précédente' : 'Présentation'}</a>
      ${i + 1 < s.parties.length
        ? `<a data-nav class="al-btn al-btn--principal" href="${adresse(i + 2)}">Partie suivante</a>`
        : alLien('sujets', { subject: s.subject }, 'Autres sujets', 'al-btn al-btn--principal')}
    </div>`;
}
