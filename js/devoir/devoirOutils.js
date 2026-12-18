// Petites fonctions d'affichage communes au module devoir : panneau admin (index.html) et page
// étudiant (devoir.html), chargé par les deux pages AVANT les autres fichiers js/devoir/.
// Global DevoirOutils (navigateur) + module.exports (tests Node). Jamais copié dans functions/vendor :
// les moteurs purs partagés avec le serveur (devoirEngine, devoirTd, devoirAntitriche,
// devoirEntrainement) n'en dépendent pas.
var DevoirOutils = (function () {
  'use strict';

  // Horodatage → millisecondes : Timestamp Firestore (toMillis), Date, objet { seconds }, ou nombre
  // de millisecondes (tests) ; 0 si la date est absente ou inconnue.
  function ms(ts) {
    if (!ts) return 0;
    if (typeof ts === 'number') return ts;
    if (typeof ts.toMillis === 'function') return ts.toMillis();
    if (ts instanceof Date) return ts.getTime();
    if (typeof ts.seconds === 'number') return ts.seconds * 1000;
    return 0;
  }

  // Copie en cours de composition (une copie absente n'est pas active).
  function estActive(copie) {
    return !!copie && (copie.statut === 'connecte' || copie.statut === 'en_cours');
  }

  // Échappement HTML. Seuls undefined et null deviennent une chaîne vide : esc(0) donne « 0 »
  // (escapeHtml de js/utils/ui-helpers.js ferait disparaître une note de 0).
  function esc(x) {
    return String(x === undefined || x === null ? '' : x)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // Durée en minutes : 180 → « 3 h » ; 90 → « 1 h 30 » ; 65 → « 1 h 05 » ; 45 → « 45 min ».
  // Une valeur non numérique compte pour 0.
  function duree(minutes) {
    var m = Math.max(0, Math.round(Number(minutes) || 0));
    var h = Math.floor(m / 60);
    var r = m % 60;
    if (!h) return m + ' min';
    return h + ' h' + (r ? ' ' + String(r).padStart(2, '0') : '');
  }

  // Nombre affiché à la française : deux décimales au plus, virgule (14.5 → « 14,5 »).
  // Texte simple, pas pour KaTeX (le fr() de js/data/helpers.js produit « {,} »).
  function fr(n) {
    return String(Math.round(Number(n) * 100) / 100).replace('.', ',');
  }

  // Coût de l'IA en euros (2026-12-18, demande de Dylan). Le serveur compte en dollars US (prix de
  // l'API) ; la conversion se fait ici, à un taux fixe relevé à la main : un seul endroit à changer.
  // 18/12/2026 : EUR/USD autour de 1,07 (cours de marché, pas de taux BCE trouvé) → 0,93 € pour 1 $.
  var TAUX_EUR_PAR_USD = 0.93;
  var TAUX_RELEVE_LE = '18/12/2026';

  // 2.447706 $ → « 2,28 € » ; « moins de 0,01 € » ; 0 → « 0,00 € ».
  function euros(usd) {
    var v = typeof usd === 'number' && isFinite(usd) ? usd * TAUX_EUR_PAR_USD : 0;
    if (v > 0 && v < 0.005) return 'moins de 0,01 €';
    return v.toFixed(2).replace('.', ',') + ' €';
  }

  return { ms: ms, estActive: estActive, esc: esc, duree: duree, fr: fr, euros: euros, TAUX_EUR_PAR_USD: TAUX_EUR_PAR_USD, TAUX_RELEVE_LE: TAUX_RELEVE_LE };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirOutils;
