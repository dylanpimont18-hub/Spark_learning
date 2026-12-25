/* =========================================================
   Spark Learning – loader.js
   Chargement à la demande des contenus. L'index (js/data/index-al.js, écrit par
   scripts/generer-index-al.js) dit où se trouve chaque cours et chaque sujet, et porte
   leur version : un contenu modifié a une nouvelle adresse, jamais servie par un ancien cache.
   ========================================================= */


function _loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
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
   dès que js/views/adminPanel.js définit le vrai AdminPanel. */
var AdminPanel = {
  _pret: null,
  render() {
    if (!this._pret) {
      document.getElementById('app').innerHTML = renderLoading();
      this._pret = Promise.all([...document.querySelectorAll('script[type="text/differe"]')].map(b => new Promise((ok, ko) => {
        const s = document.createElement('script');
        s.async = false;   // exécution dans l'ordre des balises
        s.src = b.getAttribute('src');
        s.onload = ok;
        s.onerror = () => ko(new Error('Chargement impossible : ' + s.src));
        document.head.appendChild(s);
      })));
      this._pret.then(() => AdminPanel.render()).catch(err => {
        console.error(err);
        document.getElementById('app').innerHTML = '<div class="al al-cadre al-message"><h1>L\'administration n\'a pas pu être chargée</h1><p>Vérifie ta connexion, puis recharge la page.</p></div>';
      });
    }
  }
};
