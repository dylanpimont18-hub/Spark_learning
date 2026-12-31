// Petites fonctions d'affichage communes au module devoir : panneau admin (index.html) et page
// étudiant (devoir.html), chargé par les deux pages AVANT les autres fichiers js/devoir/.
// Aussi : empreintes SRI des CDN et chargement de script à la demande, rendu KaTeX commun, toast.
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

  // Message passager du panneau enseignant (showToast de js/utils/ui-helpers.js) ; sans effet là où
  // il n'existe pas (page étudiant, tests Node). Les sous-onglets passent par ici plutôt que par
  // DevoirAdmin, pour ne pas dépendre de l'ordre de chargement du panneau.
  function toast(msg, type) {
    if (typeof showToast === 'function') showToast(msg, type);
  }

  // ── Ressources des CDN : empreintes SRI (2026-12-31, audit de sécurité) ─────────────────────
  // Un fichier de CDN modifié (CDN compromis, version republiée) est refusé par le navigateur au lieu
  // d'être exécuté dans la page d'épreuve ou le panneau enseignant. Seul endroit où les empreintes
  // sont écrites pour les chargements à la demande ; les balises fixes de devoir.html portent les
  // mêmes valeurs (vérifié par scripts/test-devoir-admin.js). Tous ces serveurs répondent avec
  // « Access-Control-Allow-Origin: * » (vérifié le 31/12/2026), condition pour crossorigin="anonymous" :
  // sans cet en-tête, l'empreinte bloquerait le fichier.
  // Changer une version = recalculer son empreinte depuis l'adresse exacte :
  //   curl -sL <adresse> | openssl dgst -sha384 -binary | openssl base64 -A
  // Les polices de KaTeX et de MathLive, chargées par leurs feuilles de style, ne sont pas concernées.
  var SRI = {
    'https://cdn.jsdelivr.net/npm/katex@0.16.47/dist/katex.min.css': 'sha384-nH0MfJ44wi1dd7w6jinlyBgljjS8EJAh2JBoRad8a3VDw2K69vfaaqm4WnR+gXtA',
    'https://cdn.jsdelivr.net/npm/katex@0.16.47/dist/katex.min.js': 'sha384-CwjPRVHTvLiMBFjEoij+QZViMV5rhTOIp7CJzl24JEqpRDA1sJFHVXXLURktbYYp',
    'https://cdn.jsdelivr.net/npm/katex@0.16.47/dist/contrib/auto-render.min.js': 'sha384-bjyGPfbij8/NDKJhSGZNP/khQVgtHUE5exjm4Ydllo42FwIgYsdLO2lXGmRBf5Mz',
    'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js': 'sha384-AQ3POAMqIhwS81FrUH95ekxqBZHeP5tG2JfEL3+7GuTtfRLWnrRh32UxwzM+//A9',
    'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js': 'sha384-TnlRYaR4JYz/lpaGuaiU61PjNberSA4vjLjtF+oRC/IkohkJqnWxw5EmDSOt1vA1',
    'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js': 'sha384-qn4Jh88HhJA8dplNQyGjOh9OGI4izVhrfj/qIFgaKcdgOE06pXqIKGlsCILZcLAC',
    'https://www.gstatic.com/firebasejs/10.12.2/firebase-functions-compat.js': 'sha384-3IYu+dnH2y9gX1s6p9F4D55XbEmZBfJ3D1Ylh8J6bfdqnJCOmDVSRTq1yhJsBY1H',
    'https://www.gstatic.com/firebasejs/10.12.2/firebase-storage-compat.js': 'sha384-6I0gWsz4FIAr30c0TxIxJnPQuJiZ1FfILdZrgJdjxTH3R8dgPGTvexbyqTvReV6Z',
    'https://cdn.jsdelivr.net/npm/mathjs@15.3.0/lib/browser/math.js': 'sha384-qtAdBaDwtTIu+MqA2/KmdKO8QZsTcH/aH3PMA6yXY+87YNAFQ6OlnRj7VgrvS+QN',
    'https://cdn.jsdelivr.net/npm/mathlive@0.111.4/mathlive.min.js': 'sha384-hj519vrYDxB1rjur97NMghN5V5lnd9OiU+oQfErACNlTzHfjseG1isF/qtuWQ8fs'
  };

  // Empreinte d'une adresse ('' si elle n'est pas dans la table : chargée sans contrôle).
  function integrite(url) { return SRI[url] || ''; }

  // Attributs HTML d'une ressource de CDN (« integrity="…" crossorigin="anonymous" »), précédés d'une
  // espace ; '' hors de la table. Pour les pages construites en texte (copie à rendre en PDF).
  function attributsSri(url) {
    var h = integrite(url);
    return h ? ' integrity="' + h + '" crossorigin="anonymous"' : '';
  }

  // Chargement à la demande d'un script de CDN (SDK Firebase Functions et Storage, mathjs, MathLive) :
  // une seule balise par adresse, empreinte posée si elle est connue. Promesse résolue au chargement ;
  // rejetée (Error(message)) si le réseau échoue ou si l'empreinte ne correspond pas — la promesse est
  // alors oubliée, un nouvel appel retente.
  var scripts = {};
  function chargerScript(src, message) {
    if (scripts[src]) return scripts[src];
    scripts[src] = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      var h = integrite(src);
      if (h) { s.integrity = h; s.crossOrigin = 'anonymous'; }
      s.async = true;
      s.src = src;
      s.onload = function () { resolve(); };
      s.onerror = function () {
        delete scripts[src];
        if (s.parentNode) s.parentNode.removeChild(s);   // la prochaine tentative repart d'une balise neuve
        reject(new Error(message || 'Service indisponible (réseau ?)'));
      };
      document.head.appendChild(s);
    });
    return scripts[src];
  }

  // Formules KaTeX d'un élément (auto-render), mêmes réglages partout dans le module : $$…$$ en
  // bloc, $…$ dans le texte, \cdotp, jamais d'exception. ignorer : classes laissées telles quelles
  // (cadres de réponse déjà rendus, où un « $ » tapé par l'étudiant reste du texte). Renvoie false
  // si KaTeX n'est pas chargé ou si l'élément a résisté (le texte reste alors lisible tel quel).
  function rendreMaths(el, ignorer) {
    if (typeof window === 'undefined' || typeof window.renderMathInElement !== 'function' || !el) return false;
    var options = {
      delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
      // Objet neuf à chaque appel : KaTeX y range les \gdef d'un énoncé, qui ne doivent pas fuir ailleurs.
      macros: { '\\cdotp': '⋅' },
      throwOnError: false
    };
    if (ignorer && ignorer.length) options.ignoredClasses = ignorer;
    try { window.renderMathInElement(el, options); return true; } catch (e) { return false; }
  }

  return {
    ms: ms, estActive: estActive, esc: esc, duree: duree, fr: fr, euros: euros, TAUX_EUR_PAR_USD: TAUX_EUR_PAR_USD, TAUX_RELEVE_LE: TAUX_RELEVE_LE,
    toast: toast, SRI: SRI, integrite: integrite, attributsSri: attributsSri, chargerScript: chargerScript, rendreMaths: rendreMaths
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirOutils;
