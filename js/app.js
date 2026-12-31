/* =========================================================
   Spark Learning – app.js
   Routeur SPA, utilitaires (KaTeX, notifications), init
   ========================================================= */

/* ── KaTeX rendering ── */
function renderMath(zone) {
  if (!window.renderMathInElement) return;
  try {
    renderMathInElement(zone || document.getElementById('app'), {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      macros: {
        // KaTeX mappe le caractère unicode « · » vers \cdotp, une commande
        // math-only qui échoue dans \text{...} : on la redirige vers le
        // glyphe unicode ⋅ (DOT OPERATOR), valide en mode texte et math.
        '\\cdotp': '⋅'
      },
      throwOnError: false
    });
  } catch (e) {
    console.warn('KaTeX render error:', e);
  }
}

/* ── Hash routing helpers ── */

function buildPath(view, data = {}) {
  switch (view) {
    // Thème ouvert dans la liste : /modules/fed/theme-4
    case 'modules':    return `/modules/${data.subject || state.subject || 'fed'}${data.theme ? '/theme-' + data.theme.split('-')[1] : ''}`;
    case 'sujets':     return `/sujets/${data.subject || state.subject || 'fed'}`;
    case 'module':     return `/module/${data.moduleId || state.moduleId}/${data.tab || state.tab || 'cours'}`;
    case 'sujet': {
      const partie = data.partie !== undefined ? data.partie : state.partie;
      return `/sujet/${data.sujetId || state.sujetId}${partie ? '/' + partie : ''}`;
    }
    case 'admin':      return '/admin';
    case 'confidentialite': return '/confidentialite';
    case 'contact':    return '/contact';
    // TD Revit : sommaire (/bts-fed) ou page d'un TD (/bts-fed/td3)
    case 'btsfed':     return data.btsTd ? `/bts-fed/${data.btsTd}` : '/bts-fed';
    // Connexion des comptes existants : adresse volontairement absente de l'interface et du sitemap.
    case 'connexion':  return '/connexion';
    // Adresse inconnue : on la garde telle quelle (jamais réécrite en « / »), la page dit qu'elle n'existe pas.
    case 'introuvable': return data.chemin || window.location.pathname;
    default:           return '/';
  }
}

const TABS = ['cours', 'quiz', 'exercice', 'probleme'];

function _parseRouteParts(parts) {
  const matiere = (view, id) => isSubject(id) ? { view, subject: id } : { view: 'introuvable' };
  switch (parts[0]) {
    case '':
    case 'index.html':  return { view: 'home' };
    // /levels/<matière> et /modules/<matière>/<niveau> : anciennes adresses, sans niveau aujourd'hui.
    case 'levels':      return matiere('modules', parts[1]);
    case 'modules':     return { ...matiere('modules', parts[1]), theme: /^theme-\d+$/.test(parts[2] || '') ? parts[2].replace('theme', parts[1]) : null };
    case 'sujets':      return matiere('sujets', parts[1]);
    case 'module':      return parts[1] ? { view: 'module', moduleId: parts[1], tab: TABS.includes(parts[2]) ? parts[2] : 'cours' } : { view: 'introuvable' };
    // Rubriques retirées (remédiation, cartes, chrono) : on ouvre le cours concerné.
    case 'companion':
    case 'flashcards':
    case 'chrono':      return parts[1] ? { view: 'module', moduleId: parts[1], tab: 'cours' } : { view: 'home' };
    case 'sujet':       return parts[1] ? { view: 'sujet', sujetId: parts[1], partie: parseInt(parts[2], 10) || 0 } : { view: 'introuvable' };
    case 'admin':       return { view: 'admin' };
    case 'confidentialite': return { view: 'confidentialite' };
    case 'contact':     return { view: 'contact' };
    case 'bts-fed':     return { view: 'btsfed', btsTd: parts[1] || null };
    case 'connexion':   return { view: 'connexion' };
    // Adresse inconnue : page « introuvable » en noindex (une page d'accueil en 200 sur n'importe
    // quelle adresse ferait des doublons pour les moteurs de recherche).
    default:            return { view: 'introuvable' };
  }
}

function parsePath(pathname) {
  const parts = (pathname || '/').replace(/^\//, '').split('/');
  const route = _parseRouteParts(parts);
  if (route.view === 'introuvable') route.chemin = pathname || '/';
  return route;
}

// Ancien lien #hash : un fragment sans rapport avec le routage (ex. « #app », laissé par le lien
// d'accessibilité) ouvre l'accueil, comme avant, plutôt qu'une page introuvable.
function parseLegacyHash(hash) {
  const parts = (hash || '').replace(/^#\/?/, '').split('/');
  const route = _parseRouteParts(parts);
  return route.view === 'introuvable' ? { view: 'home' } : route;
}

/* ── Navigate ── */
let _navSequence = 0; // prevents stale async renders

// Signal de disponibilité pour le pré-rendu Puppeteer (scripts/prerender.js) : un flag
// window (jamais sérialisé dans le HTML capturé, contrairement à un attribut DOM) mis à
// true une fois que render() + updatePageMeta() ont produit le contenu réel de LA route
// courante, AVEC les données dont cette route a besoin. Nécessaire car un simple test
// "il y a du texte dans #app" peut être satisfait par du contenu servi statiquement
// (fichier déjà pré-rendu, page de secours…) : c'est un seuil de longueur, pas une preuve
// que CETTE route vient d'être rendue par le JS.
window.__sparkRouteReady = false;

function _markRouteReady(view) {
  // Cours ou sujet au catalogue mais pas chargé (panne réseau) : rien à publier.
  if (view === 'module' && getModuleInfo(state.moduleId) && !isModuleUnavailable(state.moduleId) && !getModule(state.moduleId)) return;
  if (view === 'sujet' && getSujetInfo(state.sujetId) && !getSujet(state.sujetId)) return;
  // Données BTS FED absentes (chargement échoué) : la page affichée n'est qu'un message
  // d'indisponibilité, le pré-rendu ne doit pas la publier.
  if (view === 'btsfed' && !window.BTS_FED && !isBtsFedClosedForViewer()) return;
  window.__sparkRouteReady = true;
}

/* Après une navigation (jamais au premier affichage), le focus va au titre de la nouvelle page :
   les lecteurs d'écran l'annoncent, et la touche Tab repart du haut du contenu. Même cours ou même
   sujet (autre rubrique, autre partie) : le titre de la rubrique, le titre de la page restant le même. */
let _dejaNavigue = false;
function _focusApresNavigation(memePage) {
  const app = document.getElementById('app');
  const titre = (memePage && app.querySelector('#al-rubrique h2')) || app.querySelector('h1');
  if (!titre) return;
  if (!titre.hasAttribute('tabindex')) titre.setAttribute('tabindex', '-1');
  titre.focus({ preventScroll: true });
}

function navigate(view, data = {}, options = {}) {
  window.__sparkRouteReady = false;

  // Administration : réservée au rôle admin (défense en profondeur, en plus des règles Firestore).
  if (view === 'admin' && typeof AuthGuard !== 'undefined' && !(AuthGuard.isAuthenticated() && AuthGuard.isAdmin())) {
    view = 'home';
  }

  const memeModule = view === 'module' && state.view === 'module' && data.moduleId === state.moduleId;
  const memeSujet = view === 'sujet' && state.view === 'sujet' && data.sujetId === state.sujetId;

  state.view = view;
  if (data.subject !== undefined) state.subject = data.subject;
  state.theme = view === 'modules' ? data.theme || null : null;
  if (view === 'btsfed') { state.btsTd = data.btsTd || null; state.subject = 'fed'; }
  if (view === 'module') {
    state.moduleId = data.moduleId || state.moduleId;
    state.tab = data.tab || 'cours';
    state.subject = (getModuleInfo(state.moduleId) || {}).subject || null;
    // Passer du quiz au cours puis revenir garde les réponses données ; changer de cours les efface.
    if (!memeModule) {
      state.quizState = defaultQuizState();
      state.exerciceState = defaultExerciceState();
      state.problemeState = defaultProblemeState();
    }
  }
  if (view === 'sujet') {
    state.sujetId = data.sujetId || state.sujetId;
    state.partie = data.partie || 0;
    state.subject = (getSujetInfo(state.sujetId) || {}).subject || null;
    if (!memeSujet) state.sujetState = defaultSujetState();
  }

  // pushState ne déclenche jamais popstate dans le même onglet. Au retour arrière ou au premier
  // affichage, l'adresse est seulement remise en forme (ancienne adresse → adresse actuelle).
  const adresse = buildPath(view, data);
  if (!options.skipUrlSync) history.pushState(null, '', adresse);
  else if (adresse !== window.location.pathname) history.replaceState(null, '', adresse);

  const seq = ++_navSequence;
  let loadPromise = null;
  if (view === 'module' && !isModuleUnavailable(state.moduleId) && !getModule(state.moduleId)) {
    loadPromise = ensureModuleData(state.moduleId);
  } else if (view === 'sujet' && !getSujet(state.sujetId)) {
    loadPromise = ensureSujetData(state.sujetId);
  } else if (view === 'btsfed' && !isBtsFedClosedForViewer()) {
    // Page fermée au public (réglage admin) : pas de données des TD, la vue affiche la maintenance.
    // Un admin la voit quand même : on charge alors aussi les réglages (le chemin admin de
    // l'init ne passe pas par _checkMaintenance(), qui les mémorise pour les autres).
    const loads = [];
    if (!window.BTS_FED) loads.push(ensureBtsFedData());
    if (isBtsFedAdmin() && !window.__sparkPlatformSettings) {
      loads.push(AuthService.getPlatformSettings().then(s => { window.__sparkPlatformSettings = s; }).catch(() => {}));
    }
    if (loads.length) loadPromise = Promise.all(loads);
  }

  const premiere = !_dejaNavigue;
  _dejaNavigue = true;
  const afficher = () => {
    render();
    updatePageMeta();
    // Une page vue par navigation, une fois le titre de la nouvelle page posé (render() est aussi
    // rappelé sans navigation, ex. changement de BTS : il ne doit pas compter de page vue).
    if (!['admin', 'connexion'].includes(view) && typeof trackPageView === 'function') trackPageView();
    if (!premiere) _focusApresNavigation(memeModule || memeSujet);
    _markRouteReady(view);
  };
  if (loadPromise) {
    document.getElementById('app').innerHTML = renderLoading();
    updatePageMeta();
    // Échec absorbé : la vue affiche un message d'indisponibilité, sans signal de pré-rendu.
    loadPromise.catch(err => console.error('Loader error:', err)).then(() => { if (_navSequence === seq) afficher(); });
  } else {
    afficher();
  }

  if (!options.garderDefilement) window.scrollTo(0, 0);
  if (state.theme) alOuvrirTheme(state.theme);
}

/* ── Dynamic page metadata (SEO: title, description, canonical, OG, JSON-LD) ── */
const SITE_BASE_URL = 'https://sparklearning.fr';
const SITE_DEFAULT_DESCRIPTION = 'Cours, quiz, exercices et sujets d\'entraînement pour le BTS : génie climatique, physique-chimie et mathématiques. Gratuit et sans compte.';
const SITE_DEFAULT_OG_IMAGE = SITE_BASE_URL + '/images/Logo_noir.jpeg';
// Vues privées/éphémères sans intérêt pour l'indexation (comptes ou liens à usage unique)
const NOINDEX_VIEWS = ['admin', 'connexion', 'introuvable'];

/* Adresse sans contenu : route inconnue, cours ou sujet absent du catalogue (cours retiré exclu :
   il a sa propre page), TD inconnu. Ces pages portent noindex, et le pré-rendu ne les publie
   jamais (window.__sparkIntrouvable, lu par scripts/prerender.js:isValidRender). */
function _estIntrouvable() {
  switch (state.view) {
    case 'introuvable': return true;
    case 'module':      return !getModuleInfo(state.moduleId) && !isModuleRetire(state.moduleId);
    case 'sujet':       return !getSujetInfo(state.sujetId);
    case 'btsfed':      return !!state.btsTd && !!window.BTS_FED && !isBtsFedClosedForViewer() && !getBtsFedTd(state.btsTd);
    default:            return false;
  }
}
// Libellé de la section « Génie climatique » dans les titres (adresses /bts-fed inchangées).
const BTS_FED_SUFFIX = 'Génie climatique';

function _setMetaTag(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function _setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function _updateJsonLd(mod) {
  let el = document.getElementById('ld-json');
  if (!mod) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = 'ld-json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: mod.title,
    description: mod.subtitle || SITE_DEFAULT_DESCRIPTION,
    learningResourceType: 'Cours interactif',
    educationalLevel: 'BTS',
    about: getSubjectDef(mod.subject).label,
    url: SITE_BASE_URL + buildPath('module', { moduleId: mod.id, tab: 'cours' }),
    isAccessibleForFree: true,
    inLanguage: 'fr'
  });
}

function updatePageMeta() {
  const base = 'Spark Learning';
  let title = base;
  let description = SITE_DEFAULT_DESCRIPTION;
  let jsonLdModule = null;

  switch (state.view) {
    case 'modules': {
      const s = getSubjectDef(state.subject);
      title = `${s.label} : cours et exercices — ${base}`;
      description = `${s.label} pour le BTS : cours, quiz, exercices et problèmes corrigés, classés par thème.`;
      break;
    }
    case 'sujets': {
      const s = getSubjectDef(state.subject);
      title = `${s.label} : sujets d'entraînement — ${base}`;
      description = `${s.label} pour le BTS : sujets complets avec correction détaillée, pour s'entraîner en autonomie.`;
      break;
    }
    case 'module': {
      const mod = getModule(state.moduleId);
      if (mod) {
        title = `${mod.title} — ${base}`;
        description = `${mod.subtitle}. Cours, quiz et exercices corrigés (${getSubjectDef(mod.subject).label}, BTS).`;
        jsonLdModule = mod;
      } else if (isModuleRetire(state.moduleId)) title = `Cours retiré — ${base}`;
      else if (!getModuleInfo(state.moduleId)) title = `Page introuvable — ${base}`;
      break;
    }
    case 'sujet': {
      const s = getSujet(state.sujetId);
      if (s) {
        title = `${s.title} : sujet d'entraînement — ${base}`;
        description = `${s.resume} Sujet d'entraînement corrigé (${getSubjectDef(s.subject).label}, BTS).`;
      } else if (!getSujetInfo(state.sujetId)) title = `Page introuvable — ${base}`;
      break;
    }
    case 'admin':    title = `Administration — ${base}`; break;
    case 'introuvable': title = `Page introuvable — ${base}`; break;
    case 'confidentialite':
      title = `Politique de confidentialité — ${base}`;
      description = 'Politique de confidentialité de Spark Learning : données collectées, cookies, contact.';
      break;
    case 'contact':
      title = `Nous contacter — ${base}`;
      description = 'Contactez Spark Learning : question pédagogique, signalement d\'erreur, proposition commerciale, partenariat ou presse.';
      break;
    case 'btsfed': {
      if (isBtsFedClosedForViewer()) {
        title = `Page en maintenance — ${BTS_FED_SUFFIX} — ${base}`;
        description = 'Les TD Revit et ArchiWIZARD de génie climatique sont en maintenance et reviennent très bientôt.';
        break;
      }
      // Tant que js/data/bts-fed.js n'est pas chargé, le titre reste générique : le pré-rendu
      // (isValidRender) refuse alors la page au lieu de publier un titre faux.
      if (!window.BTS_FED) break;
      if (!state.btsTd) {
        title = `TD Revit et ArchiWIZARD — ${BTS_FED_SUFFIX} — ${base}`;
        description = `Génie climatique : ${window.BTS_FED.tds.length} TD Revit 2026 et ArchiWIZARD sur le projet L'Escale, avec énoncés, corrigés, maquettes de départ et corrections en vidéo, et les cours de la formation en modules interactifs.`;
        break;
      }
      const td = getBtsFedTd(state.btsTd);
      if (!td) { title = `TD introuvable — ${BTS_FED_SUFFIX} — ${base}`; break; }
      const nb = td.videos.length;
      title = `TD ${td.num} · ${td.titre} — ${BTS_FED_SUFFIX} — ${base}`;
      description = `TD ${td.num} ${td.logiciel} du projet L'Escale (génie climatique) : ${nb} vidéo${nb > 1 ? 's' : ''} de correction pas à pas, énoncé et corrigé en PDF` +
        (td.maquette ? ', maquette Revit de départ.' : '.');
      break;
    }
    // Accueil : même titre que la coquille d'index.html (« Spark Learning » seul ne dit pas de quoi parle le site).
    case 'home': title = `${base}, génie climatique, maths et physique pour le BTS`; break;
    default: title = base;
  }

  document.title = title;

  // Les rubriques d'un cours et les parties d'un sujet partagent l'adresse de leur première page.
  const url = SITE_BASE_URL + buildPath(state.view, { ...state, tab: 'cours', partie: 0, theme: null });
  window.__sparkIntrouvable = _estIntrouvable();
  const noindex = NOINDEX_VIEWS.includes(state.view) || window.__sparkIntrouvable ||
    (state.view === 'module' && !getModule(state.moduleId)) ||
    (state.view === 'sujet' && !getSujet(state.sujetId)) ||
    (state.view === 'btsfed' && isBtsFedClosedForViewer()) ||
    (state.view === 'btsfed' && !!state.btsTd && !!window.BTS_FED && !getBtsFedTd(state.btsTd));

  _setMetaTag('name', 'description', description);
  _setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
  _setCanonical(url);
  _setMetaTag('property', 'og:type', 'website');
  _setMetaTag('property', 'og:site_name', base);
  _setMetaTag('property', 'og:title', title);
  _setMetaTag('property', 'og:description', description);
  _setMetaTag('property', 'og:url', url);
  _setMetaTag('property', 'og:image', SITE_DEFAULT_OG_IMAGE);
  _setMetaTag('name', 'twitter:card', 'summary_large_image');
  _setMetaTag('name', 'twitter:title', title);
  _setMetaTag('name', 'twitter:description', description);
  _updateJsonLd(jsonLdModule);
}

/* ── Render dispatcher ── */
function render() {
  const app = document.getElementById('app');
  switch (state.view) {
    case 'modules':    app.innerHTML = renderModulesList(); break;
    case 'sujets':     app.innerHTML = renderSujetsList(); break;
    case 'module':     app.innerHTML = isModuleUnavailable(state.moduleId) ? renderIndisponible() : renderModuleDetail(); break;
    case 'sujet':      app.innerHTML = renderSujet(); break;
    case 'admin':      AdminPanel.render(); return;
    case 'confidentialite': app.innerHTML = renderConfidentialite(); break;
    case 'contact':    app.innerHTML = renderContact(); break;
    case 'btsfed':     app.innerHTML = state.btsTd ? renderBtsFedTd(state.btsTd) : renderBtsFedHome(); break;
    case 'connexion':  if (AuthGuard.isAuthenticated()) { navigate('home'); } else { AuthView.render(true); } return;
    case 'introuvable': app.innerHTML = renderIntrouvable(); break;
    default:           app.innerHTML = renderHome();
  }
  alApresRendu(app);
  updateNavActive();
}

function updateNavActive() {
  const actif = ['modules', 'sujets', 'module', 'sujet', 'btsfed'].includes(state.view) ? state.subject : null;
  document.querySelectorAll('#site-header [data-matiere]').forEach(a => a.classList.toggle('active', a.dataset.matiere === actif));
}

/* ── Liens internes [data-nav] et menu du téléphone ── */
function fermerMenu() {
  document.getElementById('site-header')?.classList.remove('menu-ouvert');
  document.getElementById('nav-menu')?.setAttribute('aria-expanded', 'false');
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-nav]');
  if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
    e.preventDefault();
    fermerMenu();
    const route = parsePath(a.getAttribute('href'));
    navigate(route.view, route);
  } else if (!e.target.closest('#nav-menu, .nav')) fermerMenu();
});

/* ── Bannière d'annonce globale ── */
function showAnnouncementBanner(text) {
  var banner = document.getElementById('announcement-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'announcement-banner';
    banner.className = 'ap-announcement-banner';
    banner.innerHTML = '<div class="ap-announcement-track"><span class="ap-announcement-text"></span></div>';
    var header = document.getElementById('site-header');
    if (header && header.parentNode) {
      header.parentNode.insertBefore(banner, header.nextSibling);
    } else {
      document.body.insertBefore(banner, document.body.firstChild);
    }
  }

  var track = banner.querySelector('.ap-announcement-track');
  var textEl = banner.querySelector('.ap-announcement-text');
  textEl.textContent = text;
  banner.style.display = 'block';

  // Défilement horizontal uniquement si le texte ne tient pas sur une ligne
  track.classList.remove('ap-scrolling');
  track.style.animationDuration = '';
  requestAnimationFrame(function() {
    if (textEl.scrollWidth > banner.clientWidth) {
      var speedPxPerSec = 70;
      var duration = (textEl.scrollWidth + banner.clientWidth) / speedPxPerSec;
      track.style.animationDuration = duration + 's';
      track.classList.add('ap-scrolling');
    }
  });
}

function hideAnnouncementBanner() {
  var banner = document.getElementById('announcement-banner');
  if (banner) banner.style.display = 'none';
}

/* ── Toast notifications ── */
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toast.addEventListener('click', () => {
    toast.classList.add('toast-exit');
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 300);
  });
  // Zone role="status" d'index.html : le message est annoncé aux lecteurs d'écran (repli : body).
  (document.getElementById('toasts') || document.body).appendChild(toast);
  // Trigger enter animation
  requestAnimationFrame(() => toast.classList.add('toast-visible'));
  setTimeout(() => {
    if (!toast.parentNode) return;
    toast.classList.add('toast-exit');
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 300);
  }, 4000);
}

/* ── Scroll-to-top button ── */
window.addEventListener('scroll', () => {
  const btn = document.getElementById('scroll-top');
  if (btn) btn.classList.toggle('visible', window.scrollY > 300);
}, { passive: true });

/* ── Keyboard shortcuts ── */
document.addEventListener('keydown', (e) => {
  // Ctrl/Cmd + K: ouvrir la recherche globale
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openGlobalSearchPanel();
    return;
  }

  // Don't intercept if typing in an input (except Escape)
  if (e.key !== 'Escape' &&
      /^(INPUT|TEXTAREA|SELECT|MATH-FIELD)$/.test(e.target.tagName)) return;

  // Échap : ferme la recherche, le panneau de contact, puis le menu
  if (e.key === 'Escape') {
    const globalSearch = document.getElementById('global-search-panel');
    if (globalSearch && globalSearch.classList.contains('open')) {
      e.preventDefault();
      closeGlobalSearchPanel();
      return;
    }

    const panel = document.getElementById('contact-panel');
    if (panel && panel.classList.contains('open')) {
      e.preventDefault();
      closeContactPanel();
      return;
    }
    fermerMenu();
    return;
  }

  // Quiz : 1 à 4 ou A à D
  if (state.view === 'module' && state.tab === 'quiz' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const idx = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
    if (idx !== undefined) document.querySelectorAll('.al-option')[idx]?.click();
  }
});

/* ── Back/forward buttons ── */
window.addEventListener('popstate', () => {
  const route = parsePath(window.location.pathname);
  navigate(route.view, route, { skipUrlSync: true, garderDefilement: true });
});

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  // Déjà posé par le script en tête d'index.html ; ici pour l'étiquette du bouton de thème.
  applyTheme(Storage.getTheme());

  // Bannière de consentement cookies (RGPD/CNIL) — avant toute autre init,
  // indépendant du rôle (invité/élève/enseignant/admin)
  if (typeof Consent !== 'undefined') Consent.init();

  // Auth init
  AuthService.init();

  AuthService.onAuthStateChanged(async function(firebaseUser) {
    if (!firebaseUser) {
      AuthGuard.reset();
      if (await _checkMaintenance()) return;
      await _syncModuleAccess();
      _watchAnnouncement();
      _setupStudentApp();
      return;
    }

    try {
      await AuthGuard.init(firebaseUser);
    } catch (e) {
      AuthView.render();
      return;
    }

    if (!AuthGuard.isAuthenticated()) {
      AuthView.render();
      return;
    }

    var status = AuthGuard.getStatus();
    var role = AuthGuard.getRole();

    if (status === 'pending') {
      AuthView.renderPending();
      return;
    }
    if (status === 'rejected') {
      AuthView.render();
      return;
    }

    // Active user
    await _syncModuleAccess();
    _watchAnnouncement();

    if (role === 'admin') {
      _setupCommonListeners();
      AdminPanel.render();
      return;
    }

    // Vérifier le mode maintenance avant d'afficher l'app aux non-admins
    if (await _checkMaintenance()) return;

    // Autres comptes — app complète
    _setupStudentApp();
  });
});

// Récupère l'état verrouillage/maintenance des modules depuis Firestore (source de vérité serveur),
// nécessaire pour que le verrouillage décidé par un admin s'applique aux autres utilisateurs
// (auparavant stocké uniquement dans le localStorage de l'admin, donc jamais vu par les élèves).
async function _syncModuleAccess() {
  try {
    var remote = await AuthService.getModuleAccess();
    Storage.setAllModuleStatuses(remote);
    state.moduleAccess = remote;
  } catch (e) { /* en cas d'erreur, on garde le cache local existant */ }
}

// Écoute Firestore en temps réel : la bannière apparaît/disparaît pour tout le monde
// (invités compris) dès qu'un admin publie/dépublie, sans attendre un rechargement.
var _announcementUnsub = null;
function _watchAnnouncement() {
  if (_announcementUnsub) { _announcementUnsub(); _announcementUnsub = null; }
  _announcementUnsub = AuthService.watchAnnouncement(function(ann) {
    if (ann && ann.text) showAnnouncementBanner(ann.text);
    else hideAnnouncementBanner();
  });
}

async function _checkMaintenance() {
  try {
    var platformSettings = await AuthService.getPlatformSettings();
    // Mémorisés pour les réglages lus ailleurs (ouverture de la page BTS FED, js/views/btsFed.js).
    window.__sparkPlatformSettings = platformSettings;
    if (platformSettings && platformSettings.maintenanceMode) {
      document.getElementById('app').innerHTML =
        '<div class="maintenance-page">' +
          '<h1 class="maintenance-title">Site en maintenance</h1>' +
          '<p class="maintenance-msg">Spark Learning est temporairement indisponible.<br/>Il sera de nouveau accessible bientôt.</p>' +
        '</div>';
      return true;
    }
  } catch (e) { /* Fail-open assumé : en cas d'erreur Firestore (offline, quota...), on privilégie la
                   disponibilité de l'app plutôt que de bloquer tous les utilisateurs sur une panne
                   du contrôle de maintenance lui-même. */ }
  return false;
}

function _setupCommonListeners() {
  // Visibilité nav selon le statut invité/connecté (recalculée à chaque appel)
  var isGuest = !AuthGuard.isAuthenticated();
  var teacherNav = document.getElementById('nav-teacher');
  if (teacherNav) teacherNav.style.display = (!isGuest && AuthGuard.isAdmin()) ? '' : 'none';
  var signOutBtn = document.getElementById('nav-signout');
  if (signOutBtn) signOutBtn.style.display = isGuest ? 'none' : 'inline-flex';
  // Bandeau connecté (boutons et liens en plus) : sur téléphone, le nom du site s'efface (css/styles.css).
  document.getElementById('site-header')?.classList.toggle('header--connecte', !isGuest);

  if (_setupCommonListeners._done) return;
  _setupCommonListeners._done = true;

  document.getElementById('nav-teacher')?.addEventListener('click', () => { fermerMenu(); AdminPanel.render(); });
  document.getElementById('logo-link')?.addEventListener('click', (e) => {
    e.preventDefault();
    var role = AuthGuard.getRole();
    if (role === 'admin') AdminPanel.render();
    else navigate('home');
  });
  document.getElementById('nav-menu')?.addEventListener('click', (e) => {
    const ouvert = document.getElementById('site-header').classList.toggle('menu-ouvert');
    e.currentTarget.setAttribute('aria-expanded', ouvert);
  });
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);
  document.getElementById('global-search-toggle')?.addEventListener('click', toggleGlobalSearchPanel);
  document.getElementById('scroll-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.getElementById('contact-toggle')?.addEventListener('click', toggleContactPanel);
  document.getElementById('contact-close')?.addEventListener('click', closeContactPanel);
  document.getElementById('contact-form')?.addEventListener('submit', handleContactSubmit);
  document.getElementById('global-search-close')?.addEventListener('click', closeGlobalSearchPanel);
  document.addEventListener('click', (e) => {
    const panel = document.getElementById('contact-panel');
    const btn = document.getElementById('contact-toggle');
    if (panel && panel.classList.contains('open') &&
        !panel.contains(e.target) && !btn.contains(e.target)) {
      closeContactPanel();
    }
  });
  document.addEventListener('click', (e) => {
    const panel = document.getElementById('global-search-panel');
    const toggle = document.getElementById('global-search-toggle');
    if (!panel || !toggle) return;
    if (panel.classList.contains('open') && !panel.contains(e.target) && !toggle.contains(e.target)) {
      closeGlobalSearchPanel();
    }
  });

  signOutBtn?.addEventListener('click', function() {
    if (confirm('Se déconnecter ?')) AuthService.signOut();
  });
}

function _setupStudentApp() {
  _setupCommonListeners();

  // Appelé à chaque changement de connexion : les écouteurs ne sont posés qu'une fois
  // (sinon chaque frappe dans la recherche lancerait plusieurs recherches et navigations).
  const globalSearchInput = document.getElementById('global-module-search');
  if (!_setupStudentApp._done) {
    _setupStudentApp._done = true;
    globalSearchInput?.addEventListener('input', (e) => {
      _renderGlobalSearchResults(e.target.value || '');
    });
    globalSearchInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const first = _findGlobal(globalSearchInput.value || '')[0];
        if (first) {
          e.preventDefault();
          closeGlobalSearchPanel();
          navigate(first.view, first.data);
        }
      }
    });
  }

  // Restore route from URL. Un ancien lien #hash (déjà partagé/en favori) n'a
  // jamais de vrai chemin (pathname reste '/') : on ne le traite comme route
  // legacy que dans ce cas précis, sinon un fragment sans rapport avec le
  // routage (ex. '#app' laissé par le lien d'accessibilité après un clic +
  // rechargement) écraserait un vrai chemin profond via replaceState.
  let route;
  if (window.location.pathname === '/' && window.location.hash) {
    route = parseLegacyHash(window.location.hash);
    history.replaceState(null, '', buildPath(route.view, route));
  } else {
    route = parsePath(window.location.pathname);
  }
  navigate(route.view, route, { skipUrlSync: true });

}
