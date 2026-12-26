/* =========================================================
   Spark Learning – components/commun.js
   Briques communes aux pages de l'accès libre : mise en page à deux colonnes,
   figures, encadrés, corrections, et répartition des clics [data-al].
   Styles : css/al.css.
   ========================================================= */

// Lien interne : vraie adresse (partage, nouvel onglet), navigation sans rechargement au clic (js/app.js).
function alLien(view, data, contenu, classe) {
  return `<a data-nav href="${buildPath(view, data)}"${classe ? ` class="${classe}"` : ''}>${contenu}</a>`;
}

/* Sommaire à gauche sur ordinateur, dépliable sur téléphone.
   entrees : [{ html, action | href, valeur, actif, etat, classe }] */
function alPage({ titreSommaire, entrees, resumeMobile, contenu }) {
  const ligne = e => {
    const attrs = `class="${[e.classe, e.actif ? 'actif' : ''].filter(Boolean).join(' ')}"${e.actif ? ' aria-current="true"' : ''}`;
    const texte = `<span>${e.html}</span>${e.etat ? `<span class="al-etat">${e.etat}</span>` : ''}`;
    return e.href
      ? `<li><a data-nav href="${e.href}" ${attrs}>${texte}</a></li>`
      : `<li><button type="button" data-al="${e.action}" data-valeur="${e.valeur}" ${attrs}>${texte}</button></li>`;
  };
  const liste = `<ul>${entrees.map(ligne).join('')}</ul>`;
  return `
    <div class="al-grille">
      <nav class="al-sommaire" aria-label="${titreSommaire}"><p>${titreSommaire}</p>${liste}</nav>
      <div class="al-contenu">
        <details class="al-sommaire-mobile"><summary>${resumeMobile || titreSommaire}</summary>${liste}</details>
        ${contenu}
      </div>
    </div>`;
}

// Petit dessin d'un thème : morceau du bâtiment de l'accueil, ou dessin propre (js/components/batiment.js).
function alPicto(themeId) {
  const p = PICTOS[themeId];
  if (!p) return '';
  return `<svg class="al-picto" viewBox="${p[0]}" aria-hidden="true">${p[1] || BATIMENT_ZONES[themeId].dessin}</svg>`;
}

function alFigure(figure, numero) {
  if (!figure) return '';
  const svg = typeof figure === 'string' ? figure : (figure.svg || figure.html || '');
  if (!svg) return '';
  const legende = [figure.title, figure.caption].filter(Boolean).join('. ').replace(/\.\. /g, '. ');
  return `
    <figure class="al-figure">
      ${svg}
      ${legende ? `<figcaption>${numero ? `<strong>Figure ${numero}.</strong> ` : ''}${legende}</figcaption>` : ''}
    </figure>`;
}

function alEncadre(genre, titre, contenu) {
  return `<div class="al-encadre al-encadre--${genre}"><p class="al-encadre-titre">${titre}</p>${contenu}</div>`;
}

function alEtapes(etapes) {
  return etapes.map(e => `<div class="al-etape">${e}</div>`).join('');
}

function alCorrection(etapes, titre) {
  return `<section class="al-correction" tabindex="-1"><h3>${titre || 'Correction'}</h3>${alEtapes(etapes)}</section>`;
}

function alSource(source) {
  return source ? `<p class="al-source">${source}</p>` : '';
}

/* ── Clics ──
   Chaque élément cliquable porte data-al="action" ; les actions sont déclarées par les
   composants : AL_ACTIONS.nom = (élément) => { … }. */
const AL_ACTIONS = {};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-al]');
  if (!el || el.disabled) return;
  const action = AL_ACTIONS[el.dataset.al];
  if (action) { e.preventDefault(); action(el); }
});

// Lien « Aller au contenu » : avec <base href="/">, un simple #app quitterait la page.
AL_ACTIONS.contenu = () => document.getElementById('app').focus();

/* Remplace le contenu de la rubrique affichée sans recharger la page.
   cible : sélecteur de l'élément qui prend le focus ensuite (lecteurs d'écran, clavier). */
function alActualiser(cible, options) {
  const zone = document.getElementById('al-rubrique');
  if (!zone) return;
  zone.innerHTML = state.view === 'sujet' ? renderSujetRubrique() : renderRubrique();
  alApresRendu(zone);
  const el = cible && zone.querySelector(cible);
  if (el) {
    el.focus({ preventScroll: true });
    if (options && options.defiler) alMontrer(el);
  }
}

// Fait défiler jusqu'à un élément, sous l'en-tête fixe.
function alMontrer(el) {
  const haut = el.getBoundingClientRect().top + window.scrollY - (document.getElementById('site-header')?.offsetHeight || 0) - 16;
  const doux = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: haut, behavior: doux ? 'smooth' : 'auto' });
}

// Espaces insécables devant la ponctuation double et entre un nombre et son unité ; vrai signe moins.
const AL_UNITES = /(\d) (?=(?:kg|g|mg|t|mm|cm|dm|m|km|L|mL|s|min|h|W|kW|MW|Wh|kWh|MWh|J|kJ|MJ|Pa|hPa|kPa|MPa|bar|mbar|mCE|K|V|A|mA|VA|kVA|Hz|kHz|dB|lx|lm|mol|ppm|€)(?![\wÀ-ÿ])|°|%)/g;
function alTypographie(zone) {
  const textes = document.createTreeWalker(zone, NodeFilter.SHOW_TEXT, {
    acceptNode: n => n.parentElement.closest('.katex, textarea, script, style, math-field') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
  });
  while (textes.nextNode()) {
    const n = textes.currentNode, t = n.nodeValue.replace(/ ([:;?!»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
      .replace(AL_UNITES, '$1\u00a0').replace(/(^|[\s(])-(?=\d)/g, '$1\u2212');
    if (t !== n.nodeValue) n.nodeValue = t;
  }
}

// Une équation un peu plus large que l'écran est réduite (78 % au plus) ; au-delà, elle défile.
function alAjusterEquations(zone) {
  zone.querySelectorAll('.katex-display').forEach(e => {
    e.style.fontSize = '';
    if (e.clientWidth && e.scrollWidth > e.clientWidth) e.style.fontSize = Math.max(0.78, (e.clientWidth - 2) / e.scrollWidth) + 'em';
  });
}
window.addEventListener('resize', () => { const z = document.querySelector('.al'); if (z) alAjusterEquations(z); });

function alApresRendu(zone) {
  renderMath(zone);
  alAjusterEquations(zone);
  if (zone.querySelector('.al') || zone.closest('.al')) alTypographie(zone);
  Reponse.monter(zone);
  if (typeof suivreSommaire === 'function') suivreSommaire(zone);
  Batiment3D.monter(zone);
}
