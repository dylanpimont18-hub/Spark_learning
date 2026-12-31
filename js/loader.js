/* =========================================================
   Spark Learning – loader.js
   Chargement à la demande des contenus. L'index (js/data/index-al.js, écrit par
   scripts/generer-index-al.js) dit où se trouve chaque cours et chaque sujet, et porte
   leur version : un contenu modifié a une nouvelle adresse, jamais servie par un ancien cache.
   ========================================================= */


// integrity : empreinte SRI d'un script tiers (CDN) ; il est alors demandé en CORS anonyme.
function _loadScript(src, integrity) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    if (integrity) { s.integrity = integrity; s.crossOrigin = 'anonymous'; }
    s.src = src;
    s.onload = resolve;
    s.onerror = () => { s.remove(); reject(new Error('Failed to load ' + src)); };
    document.head.appendChild(s);
  });
}

// Un seul téléchargement par fichier ; un échec peut être retenté.
const _chargements = {};
function _chargerUneFois(src) {
  if (!_chargements[src]) {
    _chargements[src] = _loadScript(src).catch(err => {
      delete _chargements[src];
      throw err;
    });
  }
  return _chargements[src];
}

function ensureModuleData(moduleId) {
  const m = getModuleInfo(moduleId);
  if (!m || getModule(moduleId)) return Promise.resolve();
  return _chargerUneFois(`js/data/${m.dossier}/${m.id}.js?v=${m.v}`);
}

function ensureSujetData(sujetId) {
  const s = getSujetInfo(sujetId);
  if (!s || getSujet(sujetId)) return Promise.resolve();
  return _chargerUneFois(`js/data/sujets/${s.id}.js?v=${s.v}`);
}

/**
 * Données de la page des TD (js/data/bts-fed.js, généré par scripts/build-bts-fed.js) :
 * chargées seulement sur /bts-fed*.
 */
function ensureBtsFedData() {
  if (window.BTS_FED) return Promise.resolve();
  return _chargerUneFois('js/data/bts-fed.js');
}

/* Administration et devoirs : leurs scripts (type="text/differe" dans index.html, qui en garde
   l'ordre et la version) ne sont téléchargés que pour un compte admin. Ce remplaçant s'efface
   dès que js/views/adminPanel.js définit le vrai AdminPanel.
   Un échec (réseau coupé) n'est pas définitif : la promesse rejetée est oubliée, et « Réessayer »
   ne retélécharge que les scripts qui manquent (ceux déjà exécutés ne sont pas rejoués). */
let _adminPret = null;
const _adminCharges = new Set();

function chargerAdministration() {
  if (!_adminPret) {
    const manquants = [...document.querySelectorAll('script[type="text/differe"]')]
      .map(b => b.getAttribute('src'))
      .filter(src => !_adminCharges.has(src));
    _adminPret = Promise.all(manquants.map(src => new Promise((ok, ko) => {
      const s = document.createElement('script');
      s.async = false;   // exécution dans l'ordre des balises
      s.src = src;
      s.onload = () => { _adminCharges.add(src); ok(); };
      s.onerror = () => { s.remove(); ko(new Error('Chargement impossible : ' + src)); };
      document.head.appendChild(s);
    })));
    _adminPret.catch(() => { _adminPret = null; });
  }
  return _adminPret;
}

let _adminEnCours = false;
function _ouvrirAdministration() {
  if (_adminEnCours) return;
  _adminEnCours = true;
  document.getElementById('app').innerHTML = renderLoading();
  chargerAdministration().then(() => {
    _adminEnCours = false;
    // adminPanel.js exécuté sans définir le vrai AdminPanel : on s'arrête plutôt que de boucler.
    if (AdminPanel === _AdminPanelRemplacant) throw new Error('AdminPanel absent après chargement');
    AdminPanel.render();
  }).catch(err => {
    _adminEnCours = false;
    console.error(err);
    // AL_ACTIONS (js/components/commun.js) est chargé après ce fichier : action déclarée à l'usage.
    AL_ACTIONS['reessayer-admin'] = _ouvrirAdministration;
    document.getElementById('app').innerHTML = '<div class="al al-cadre al-message"><h1>L\'administration n\'a pas pu être chargée</h1><p>Vérifie ta connexion, puis réessaie.</p>' +
      '<div class="al-suite"><button type="button" class="al-btn al-btn--principal" data-al="reessayer-admin">Réessayer</button></div></div>';
  });
}

const _AdminPanelRemplacant = { render: _ouvrirAdministration };
var AdminPanel = _AdminPanelRemplacant;
