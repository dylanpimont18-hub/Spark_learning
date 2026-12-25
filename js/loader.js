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
