// Correction au pouce sur téléphone (2026-12-19) : page ouverte à la place de la relecture
// ordinateur (DevoirCorrection) sur un écran étroit tactile, pour les évaluations et l'entraînement
// (jamais un TD). Une copie à la fois, exercices en défilement continu, réponse de l'étudiant en haut,
// critères « à voir » ouverts et « sûrs » repliés, barre fixe sous le pouce, écran récap.
// Spec : docs/superpowers/specs/2026-12-18-correction-telephone-bareme-papier-design.md §5.3, §6.3, §10.
//
// Hors connexion = survivre à une coupure (spec §10, décision 1) : toutes les copies et fiches du
// devoir sont déjà chargées par l'écoute de DevoirCorrection ; chaque toucher est écrit dans le
// stockage du téléphone (FileLocale) puis envoyé (saveCorrection) dès que le réseau le permet ; une
// validation demandée attend ses choix et le réseau. Pas de service worker.
// Global DevoirCorrectionMobile (navigateur) + module.exports (parties pures, tests Node :
// node scripts/test-devoir-correction-mobile.js).
var DevoirCorrectionMobile = (function () {
  'use strict';

  var PARTIELS = { partiel: true, trois_quarts: true, moitie: true };
  var COURTS = { methode: 'Formule', calcul: 'A.N.', resultat: 'Résultat', unite: 'Unités' };
  // Codes d'erreur d'un appel qui peut réussir plus tard (coupure, délai, serveur occupé, session à
  // rafraîchir) : le choix reste en file. Les autres sont des refus du serveur.
  var CODES_RESEAU = { internal: true, unavailable: true, 'deadline-exceeded': true, unknown: true, cancelled: true, unauthenticated: true, 'resource-exhausted': true, aborted: true };
  var RELANCE_MS = 10000;   // nouvel essai d'envoi tant qu'il reste des choix en file
  var GARDE_MS = 600;       // après un changement d'écran, le bouton principal ne répond pas encore

  function ech(critere) { return (DevoirEngine.ECHELLES || {})[critere && critere.echelle] || []; }

  // ── Pures ────────────────────────────────────────────────────────────────────

  // Critères d'une fiche : « à voir » (proposition incertaine, choix partiel — Partielle, ¾, ½ —,
  // critère sans proposition ou sans choix) et « sûrs ». Une proposition d'un autre identifiant ou
  // hors de l'échelle du critère (fiche convertie, ancien format) compte comme absente. Ordre du
  // barème gardé dans chaque groupe.
  function trier(criteresFinale, criteresIa) {
    var ia = Array.isArray(criteresIa) ? criteresIa : [];
    var r = { aVoir: [], surs: [] };
    (Array.isArray(criteresFinale) ? criteresFinale : []).forEach(function (c) {
      if (!c) return;
      var p = ia.find(function (x) { return x && x.critere_id === c.critere_id; });
      var propose = !!p && ech(c).indexOf(p.statut) !== -1;
      var aVoir = !propose || p.incertain === true || !c.choix || PARTIELS[c.choix] === true;
      (aVoir ? r.aVoir : r.surs).push(c);
    });
    return r;
  }

  // Fiche telle qu'affichée : les choix en attente (critère → choix) remplacent ceux du serveur,
  // points et note recalculés. Rien à poser : la fiche elle-même.
  function appliquerChoix(fiche, choix) {
    var cles = Object.keys(choix || {});
    if (!fiche || !fiche.finale || !Array.isArray(fiche.finale.criteres) || !cles.length) return fiche;
    var vue = JSON.parse(JSON.stringify(fiche));
    // Horodatages (Timestamp Firestore) : gardés tels quels, la copie JSON les aplatirait.
    vue.updated_at = fiche.updated_at;
    var change = false;
    vue.finale.criteres.forEach(function (c) {
      var v = choix[c.critere_id];
      if (v === undefined || ech(c).indexOf(v) === -1) return;
      c.choix = v;
      c.points_obtenus = DevoirEngine.pointsDuChoix(v, { points: c.points_max, echelle: c.echelle });
      change = true;
    });
    if (!change) return fiche;
    vue.finale.note = Math.round(vue.finale.criteres.reduce(function (s, c) { return s + (c.points_obtenus || 0); }, 0) * 100) / 100;
    return vue;
  }

  function plafondDe(f) {
    if (f && f.plafond > 0) return f.plafond;
    return f && f.finale && f.finale.plafond > 0 ? f.finale.plafond : null;
  }

  // Deux choix équivalents à l'écran (« absent » et « invalide » s'affichent tous deux « Non »).
  function memeChoix(a, b) {
    var n = function (x) { return x === 'absent' ? 'invalide' : x; };
    return n(a) === n(b);
  }

  function titreAttribution(a) {
    var lib = DevoirEngine.libelleAttribution(a);
    return a && (a.cours || a.dossier) ? lib : lib + (a && a.titre ? ' — ' + a.titre : '');
  }

  // Récap d'une copie (fiches telles qu'affichées, choix en attente compris) : note sur 20 comme la
  // validation (somme des exercices comptés, dossier ramené sur 6, au demi-point), note de chaque
  // exercice, critères dont le choix diffère de la proposition de la pré-correction.
  function recap(fiches, attributions) {
    var liste = Array.isArray(fiches) ? fiches.filter(function (f) { return f && f.finale; }) : [];
    var exercices = [];
    (attributions || []).forEach(function (a) {
      var f = liste.find(function (x) { return x.id === a.id; });
      if (!f) return;
      exercices.push({ id: a.id, titre: titreAttribution(a), note: f.finale.note || 0, max: f.finale.note_max || 0, plafond: plafondDe(f), compte: f.compte_dans_note !== false });
    });
    var lignes = liste.filter(function (f) { return f.compte_dans_note !== false; }).map(function (f) {
      return { points: f.finale.note || 0, max: f.finale.note_max || 0, plafond: plafondDe(f) };
    });
    var changes = 0;
    liste.forEach(function (f) {
      var ia = (f.ia && Array.isArray(f.ia.criteres)) ? f.ia.criteres : [];
      (f.finale.criteres || []).forEach(function (c) {
        var p = ia.find(function (x) { return x && x.critere_id === c.critere_id; });
        if (!p || !c.choix || ech(c).indexOf(p.statut) === -1) return;
        if (!memeChoix(p.statut, c.choix)) changes++;
      });
    });
    return { note20: DevoirEngine.noteSur20Papier(lignes, 0.5), exercices: exercices, changes: changes };
  }

  // Membres d'une équation séparés par les « = » de premier niveau (hors {…} ; « \{ » ne compte pas).
  function membres(latex) {
    var sortie = [];
    var prof = 0;
    var debut = 0;
    for (var i = 0; i < latex.length; i++) {
      var ch = latex.charAt(i);
      if (ch === '\\') { i++; continue; }
      if (ch === '{') prof++;
      else if (ch === '}') prof--;
      else if (ch === '=' && prof === 0) { sortie.push(latex.slice(debut, i).trim()); debut = i + 1; }
    }
    sortie.push(latex.slice(debut).trim());
    return sortie;
  }

  // Équation longue coupée aux « = » (maquette de la spec §5.3) : le premier membre et sa première
  // égalité sur la première ligne, puis chaque « = » de premier niveau commence une ligne, alignée.
  // Rien n'est coupé dans {…} ; une égalité simple ou une équation déjà en plusieurs lignes reste telle quelle.
  function couperEquation(latex) {
    var s = String(latex === undefined || latex === null ? '' : latex);
    if (/\\begin|\\\\/.test(s)) return s;
    var m = membres(s);
    if (m.length < 3 || m.some(function (x) { return !x; })) return s;
    return '\\begin{aligned}' + m[0] + ' &= ' + m.slice(1).join(' \\\\ &= ') + '\\end{aligned}';
  }

  // Ligne de texte à plusieurs « = » (calcul tapé sans le mode équation) : même coupe.
  function couperTexte(texte) {
    return String(texte === undefined || texte === null ? '' : texte).split('\n').map(function (ligne) {
      var morceaux = ligne.split('=');
      if (morceaux.length < 3 || morceaux.some(function (x) { return !x.trim(); })) return ligne;
      return morceaux[0].trim() + ' = ' + morceaux.slice(1).map(function (x) { return x.trim(); }).join('\n= ');
    }).join('\n');
  }

  // Libellé court d'un critère sûr, sur la ligne repliée (« ✓ Formule ✓ A.N. »).
  function libelleCourt(c) {
    var id = String((c && c.critere_id) || '');
    var m = /^(?:q(\d+)_)?(methode|calcul|resultat|unite)$/.exec(id);
    if (m) return (m[1] ? 'Q' + m[1] + ' ' : '') + COURTS[m[2]];
    if (c && c.surlignage === true) return 'Données';
    var l = String((c && c.label) || id);
    return l.length > 20 ? l.slice(0, 19).trim() + '…' : l;
  }

  // Erreurs de la réponse d'un exercice (2026-12-19.2) : celles de la pré-correction (une phrase et
  // le passage cité) ; à défaut, celles de l'ancienne correction gardée à la conversion au barème
  // papier. null : rien à montrer (pas de pré-correction, réponse vide, ancienne fiche sans liste).
  function erreursDe(fiche) {
    if (!fiche) return null;
    var ia = fiche.ia || null;
    if (ia && (ia.alertes || []).indexOf('reponse_vide') !== -1) return null;
    var liste = ia && Array.isArray(ia.erreurs) ? ia.erreurs
      : fiche.finale_avant_papier && Array.isArray(fiche.finale_avant_papier.erreurs) ? fiche.finale_avant_papier.erreurs : null;
    if (!liste) return null;
    return liste.filter(function (x) { return x && typeof x.description === 'string' && x.description.trim(); }).map(function (x) {
      return { description: x.description.trim(), extrait: typeof x.extrait_reponse === 'string' ? x.extrait_reponse.trim() : '' };
    });
  }

  // Corrigé d'un exercice (variante de l'étudiant), en entier : résultat, étapes, éléments attendus,
  // réponse rédigée ; dossier : question par question. Texte de l'enseignant (HTML et formules) non
  // échappé, comme sur la page ordinateur ; formules rendues ensuite par KaTeX (_katex).
  function htmlCorrection(a, corrige) {
    var e = DevoirOutils.esc;
    if (!corrige) return '';
    var partie = function (c, elements, sansNumero) {
      if (!c && !(elements || []).length) return '';
      var parts = [];
      if (c && c.valeur_affichee !== undefined && c.valeur_affichee !== null && String(c.valeur_affichee) !== '') {
        parts.push('<p class="dcm-ligne"><span class="dcm-cle">Résultat :</span> <strong>' + e(c.valeur_affichee) + (c.unite ? ' ' + e(c.unite) : '') + '</strong></p>');
      }
      var etapes = c && Array.isArray(c.etapes) ? c.etapes.filter(function (x) { return typeof x === 'string' && x.trim(); }) : [];
      if (etapes.length) parts.push('<ol class="dcm-etapes">' + etapes.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>');
      var els = (elements || []).filter(function (el) { return el && (el.attendu || el.label); });
      if (els.length) {
        parts.push('<ul class="dcm-elements">' + els.map(function (el) {
          var label = String(el.label || '');
          if (sansNumero) label = label.replace(/^Q\d+\s*—\s*/, '');
          return '<li>' + (label ? '<strong>' + e(label) + '</strong>' + (el.attendu ? ' — ' : '') : '') + (el.attendu || '') + '</li>';
        }).join('') + '</ul>');
      }
      if (c && c.reponse_modele) parts.push('<p class="dcm-ligne dcm-modele">' + c.reponse_modele + '</p>');
      return parts.join('');
    };
    var elements = Array.isArray(corrige.elements) ? corrige.elements : [];
    var corps;
    if (a && a.dossier && Array.isArray(a.questions) && a.questions.length) {
      var detail = Array.isArray(corrige.questions) ? corrige.questions : [];
      var ids = a.questions.map(function (q) { return q.id; });
      corps = a.questions.map(function (q, i) {
        var n = q.numero || i + 1;
        var c = detail.find(function (d) { return d && Number(d.numero) === Number(n); }) || null;
        var html = partie(c, elements.filter(function (el) { return el.bloc === q.id; }), true);
        return html ? '<div class="dcm-correction-question"><div class="dcm-bloc-label">Question ' + e(n) + '</div>' + html + '</div>' : '';
      }).join('') + partie(null, elements.filter(function (el) { return !el.bloc || ids.indexOf(el.bloc) === -1; }), false);
    } else {
      corps = partie(corrige, elements, false);
    }
    return corps ? '<div class="dcm-section dcm-correction"><div class="dcm-section-titre">Correction</div>' + corps + '</div>' : '';
  }

  // Bloc « Erreurs » d'un exercice : liste, « Aucune erreur relevée. », ou rien (erreursDe null).
  function htmlErreurs(fiche) {
    var e = DevoirOutils.esc;
    var liste = erreursDe(fiche);
    if (!liste) return '';
    return '<div class="dcm-section dcm-erreurs"><div class="dcm-section-titre">Erreurs</div>' +
      (liste.length ? '<ul class="dcm-erreurs-liste">' + liste.map(function (x) {
        return '<li>' + e(x.description) + (x.extrait ? ' <span class="dcm-extrait">« ' + e(x.extrait) + ' »</span>' : '') + '</li>';
      }).join('') + '</ul>' : '<p class="dcm-message">Aucune erreur relevée.</p>') + '</div>';
  }

  // Erreur d'appel due au réseau (le choix reste en file) ou refus du serveur (non rejouable).
  function erreurReseau(err, enLigne) {
    if (enLigne === false) return true;
    var code = String((err && err.code) || '').replace(/^functions\//, '');
    return !code || CODES_RESEAU[code] === true;
  }

  // ── File locale (stockage du téléphone) ──────────────────────────────────────
  // Une entrée par copie, clé « spark_devoir_corr_<copie> » : { choix: [{ ficheId, critereId, choix,
  // vueLe, a }], valider, note, dernier }. note : note sur 20 du récap au moment de « Valider »
  // (envoyée en note_attendue : le serveur refuse la validation si la note a changé depuis). a : horodatage strictement croissant (un choix touché pendant son
  // envoi n'est pas retiré à la réponse). Stockage illisible ou plein : gardé en mémoire (persistant()
  // le dit), jamais perdu pendant la vie de la page.
  var FileLocale = {
    PREFIXE: 'spark_devoir_corr_',
    _stockage: null,
    _memoire: {},
    _persistant: true,

    utiliser: function (stockage) { FileLocale._stockage = stockage; FileLocale._memoire = {}; FileLocale._persistant = true; },
    _s: function () {
      if (FileLocale._stockage) return FileLocale._stockage;
      try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch (e) { return null; }
    },
    persistant: function () { return FileLocale._persistant; },

    _lire: function (copieId) {
      var cle = FileLocale.PREFIXE + copieId;
      var brut = null;
      if (Object.prototype.hasOwnProperty.call(FileLocale._memoire, cle)) brut = FileLocale._memoire[cle];
      else { try { var s = FileLocale._s(); brut = s ? s.getItem(cle) : null; } catch (e) { brut = null; } }
      var d = null;
      try { d = brut ? JSON.parse(brut) : null; } catch (e) { d = null; }
      if (!d || typeof d !== 'object') d = {};
      return {
        choix: Array.isArray(d.choix) ? d.choix : [], valider: d.valider === true,
        note: d.valider === true && typeof d.note === 'number' && isFinite(d.note) ? d.note : null,
        dernier: typeof d.dernier === 'number' ? d.dernier : 0
      };
    },
    _ecrire: function (copieId, d) {
      var cle = FileLocale.PREFIXE + copieId;
      var vide = !d.choix.length && !d.valider;
      var s = FileLocale._s();
      if (vide) {
        delete FileLocale._memoire[cle];
        try { if (s) s.removeItem(cle); } catch (e) { /* rien à effacer */ }
        return;
      }
      var json = JSON.stringify(d);
      try {
        if (!s) throw new Error('stockage absent');
        s.setItem(cle, json);
        delete FileLocale._memoire[cle];
        FileLocale._persistant = true;
      } catch (e) {
        FileLocale._memoire[cle] = json;
        FileLocale._persistant = false;
      }
    },

    noter: function (copieId, ficheId, critereId, choix, vueLe) {
      var d = FileLocale._lire(copieId);
      var a = Math.max(Date.now(), d.dernier + 1);
      d.dernier = a;
      d.choix = d.choix.filter(function (x) { return !(x.ficheId === ficheId && x.critereId === critereId); });
      var e = { ficheId: ficheId, critereId: critereId, choix: choix, vueLe: typeof vueLe === 'number' && vueLe > 0 ? vueLe : null, a: a };
      d.choix.push(e);
      FileLocale._ecrire(copieId, d);
      return e;
    },
    enAttente: function (copieId) {
      return FileLocale._lire(copieId).choix.map(function (x) { return Object.assign({}, x); });
    },
    // critereIds envoyés ; jusqua (facultatif) : seules les entrées notées au plus tard à cet instant
    // sont retirées (un nouveau toucher pendant l'envoi reste en file).
    retirer: function (copieId, ficheId, critereIds, jusqua) {
      var d = FileLocale._lire(copieId);
      var ids = critereIds || [];
      d.choix = d.choix.filter(function (x) {
        if (x.ficheId !== ficheId || ids.indexOf(x.critereId) === -1) return true;
        return typeof jusqua === 'number' && x.a > jusqua;
      });
      FileLocale._ecrire(copieId, d);
    },
    // Fiche enregistrée à majLe : les choix encore en file pour elle partent avec cette date (vue_le),
    // pour qu'un envoi en plusieurs fois ne se signale pas lui-même comme un conflit.
    majVueLe: function (copieId, ficheId, majLe) {
      if (typeof majLe !== 'number') return;
      var d = FileLocale._lire(copieId);
      var change = false;
      d.choix.forEach(function (x) {
        if (x.ficheId === ficheId && (x.vueLe || 0) < majLe) { x.vueLe = majLe; change = true; }
      });
      if (change) FileLocale._ecrire(copieId, d);
    },
    // note20 (facultatif) : note sur 20 affichée par le récap quand l'enseignant a touché « Valider ».
    demanderValidation: function (copieId, note20) {
      var d = FileLocale._lire(copieId);
      d.valider = true;
      d.note = typeof note20 === 'number' && isFinite(note20) ? note20 : null;
      FileLocale._ecrire(copieId, d);
    },
    validationDemandee: function (copieId) { return FileLocale._lire(copieId).valider; },
    // Note sur 20 vue au récap pour la validation en file (null : pas de validation, ou pas de note gardée).
    noteValidation: function (copieId) { return FileLocale._lire(copieId).note; },
    oublierValidation: function (copieId) {
      var d = FileLocale._lire(copieId);
      d.valider = false;
      d.note = null;
      FileLocale._ecrire(copieId, d);
    },
    // Copies qui ont des choix ou une validation en attente (tous devoirs confondus).
    copies: function () {
      var ids = {};
      var p = FileLocale.PREFIXE;
      try {
        var s = FileLocale._s();
        for (var i = 0; s && i < s.length; i++) {
          var k = s.key(i);
          if (k && k.indexOf(p) === 0) ids[k.slice(p.length)] = true;
        }
      } catch (e) { /* stockage illisible : la mémoire suffit */ }
      Object.keys(FileLocale._memoire).forEach(function (k) { if (k.indexOf(p) === 0) ids[k.slice(p.length)] = true; });
      return Object.keys(ids).filter(function (id) { var d = FileLocale._lire(id); return d.choix.length > 0 || d.valider; });
    },
    // Nombre de choix et de validations en attente (indicateur).
    compte: function () {
      var n = { choix: 0, validations: 0 };
      FileLocale.copies().forEach(function (id) {
        var d = FileLocale._lire(id);
        n.choix += d.choix.length;
        if (d.valider) n.validations++;
      });
      return n;
    }
  };

  // ── Page (navigateur) ────────────────────────────────────────────────────────
  var M = {
    trier: trier, appliquerChoix: appliquerChoix, recap: recap, couperEquation: couperEquation, couperTexte: couperTexte,
    libelleCourt: libelleCourt, erreurReseau: erreurReseau, FileLocale: FileLocale,
    erreursDe: erreursDe, htmlCorrection: htmlCorrection, htmlErreurs: htmlErreurs,
    // Doigt et écran étroit ; en paysage, l'iPhone garde la page téléphone (faible hauteur).
    MEDIA: '(pointer: coarse) and (max-width: 700px), (pointer: coarse) and (max-height: 500px)',

    _copieVue: null,     // copie pour laquelle valent l'écran, les replis et les groupes ci-dessous
    _ecran: 'copie',     // 'copie' | 'recap'
    _defilement: 0,      // position dans la copie avant l'ouverture du récap
    _ouverts: {},        // replis ouverts (sûrs d'une fiche, « pourquoi » d'un critère, énoncé)
    _groupes: {},        // fiche → identifiants des critères « à voir », figés à l'ouverture de la copie
    _conflits: {},       // fiche → vrai : modifiée ailleurs entre-temps (bandeau)
    _envoyes: {},        // fiche → { majLe, choix } : envoyés, pas encore revenus par l'écoute
    _valideesIci: {},    // copie → true : validée depuis ce téléphone, l'écoute ne l'a peut-être pas encore vu
    _confirmees: {},     // copie validée dont l'enseignant a accepté de retirer la note
    _envoye: false,      // au moins un envoi réussi depuis l'ouverture
    _horsLigne: false,   // dernier envoi tombé sur une coupure
    _echec: false,       // le téléphone se dit en ligne mais le serveur ne répond pas
    _gardeJusqua: 0,     // instant avant lequel « Valider et copie suivante » ne répond pas
    _minuteurGarde: null,
    _envoi: null,
    _relance: false,
    _minuteur: null,
    _pose: false,
    _theme: null,        // { mq, ecoute, garde } tant que la page suit le réglage clair/sombre du téléphone

    // Téléphone : écran étroit et pointeur grossier (doigt), sauf choix « Version ordinateur ».
    materielTelephone: function () {
      return typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(M.MEDIA).matches;
    },
    estTelephone: function () {
      var pref = null;
      try { pref = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('dc_version') : null; } catch (e) { pref = null; }
      return M.materielTelephone() && pref !== 'ordinateur';
    },
    _version: function (v) {
      try { if (v) sessionStorage.setItem('dc_version', v); else sessionStorage.removeItem('dc_version'); } catch (e) { /* préférence non gardée */ }
      DevoirCorrection._afficher();
      M._defiler(0);
    },
    _versionOrdinateur: function () { M._version('ordinateur'); },
    _versionTelephone: function () { M._version(null); },

    // Liste des copies affichée : la prochaine copie ouverte repart de son début (écran, replis).
    quitterCopie: function () { M._copieVue = null; },

    // Chargement du panneau et ouverture de la correction : écoute du réseau, envoi de ce qui attend
    // (y compris ce qu'une appli fermée par le téléphone avait laissé en file).
    demarrer: function () {
      if (!M._pose && typeof window !== 'undefined') {
        M._pose = true;
        window.addEventListener('online', function () { M._horsLigne = false; M._majEtat(); M.envoyerTout(); });
        window.addEventListener('offline', function () { M._horsLigne = true; M._majEtat(); });
        // iOS rate souvent « online » : retour sur la page (appli rouverte, onglet repris) = nouvel essai.
        window.addEventListener('pageshow', function () { M.envoyerTout(); });
        if (typeof document !== 'undefined') {
          document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') M.envoyerTout(); });
        }
      }
      M.envoyerTout();
    },

    // Raison d'un refus du serveur, sans point final (l'avis ajoute le sien).
    raison: function (err) { return String((err && err.message) || 'refusé par le serveur').replace(/\.+\s*$/, ''); },

    _enLigne: function () { return typeof navigator === 'undefined' || navigator.onLine !== false; },

    // ── Envoi de la file ──
    envoyerTout: function () {
      if (M._envoi) { M._relance = true; return M._envoi; }
      if (!FileLocale.copies().length) { M._echec = false; M._majEtat(); return Promise.resolve(); }
      if (!M._enLigne()) { M._horsLigne = true; M._majEtat(); M._planifier(); return Promise.resolve(); }
      M._envoi = (async function () {
        try {
          do {
            M._relance = false;
            var echec = false;
            var ids = FileLocale.copies();
            for (var i = 0; i < ids.length; i++) {
              if ((await M._envoyerCopie(ids[i])) !== 'reseau') continue;
              if (!M._enLigne()) { M._horsLigne = true; M._echec = false; return; }
              // En ligne mais le serveur ne répond pas : cette copie attend, les autres sont tentées.
              echec = true;
            }
            M._horsLigne = false;
            M._echec = echec;
          } while (M._relance);
        } finally {
          M._envoi = null;
          if (FileLocale.copies().length) M._planifier();
          M._majEtat();
        }
      })();
      return M._envoi;
    },

    // Nouvel essai tant qu'il reste quelque chose en file (Safari annonce parfois le réseau à tort).
    _planifier: function () {
      if (M._minuteur) return;
      M._minuteur = setTimeout(function () { M._minuteur = null; M.envoyerTout(); }, RELANCE_MS);
    },

    _copie: function (copieId) { return DevoirCorrection._copies.find(function (c) { return c.id === copieId; }) || null; },
    _nom: function (copieId) { var c = M._copie(copieId); return c ? c.nom : 'une copie'; },

    // Choix d'une copie, fiche par fiche (un appel par fiche), puis sa validation si elle est demandée.
    _envoyerCopie: async function (copieId) {
      var C = DevoirCorrection;
      var attente = FileLocale.enAttente(copieId);
      var parFiche = [];
      attente.forEach(function (x) {
        var g = parFiche.find(function (y) { return y.ficheId === x.ficheId; });
        if (!g) parFiche.push(g = { ficheId: x.ficheId, entrees: [] });
        g.entrees.push(x);
      });
      for (var i = 0; i < parFiche.length; i++) {
        var g = parFiche[i];
        var ids = g.entrees.map(function (x) { return x.critereId; });
        var jusqua = Math.max.apply(null, g.entrees.map(function (x) { return x.a; }));
        var vues = g.entrees.map(function (x) { return x.vueLe; }).filter(function (v) { return typeof v === 'number' && v > 0; });
        var donnees = { attribution_id: g.ficheId, criteres: g.entrees.map(function (x) { return { critere_id: x.critereId, choix: x.choix }; }) };
        if (vues.length) donnees.vue_le = Math.min.apply(null, vues);
        var r;
        try {
          r = await DevoirFirebase.appeler('saveCorrection', donnees);
        } catch (err) {
          if (M.erreurReseau(err, M._enLigne())) return 'reseau';
          console.error('[DevoirCorrectionMobile] saveCorrection :', err);
          FileLocale.retirer(copieId, g.ficheId, ids, jusqua);
          // La copie n'est plus celle du récap : sa validation demandée ne part pas.
          var annulee = FileLocale.validationDemandee(copieId);
          if (annulee) FileLocale.oublierValidation(copieId);
          DevoirAdmin._toast('Choix non enregistré (copie de ' + M._nom(copieId) + ') : ' + M.raison(err) + '.' +
            (annulee ? ' Validation annulée : revoyez la copie.' : ''), 'error');
          // Copie à l'écran : le choix refusé disparaît, le bouton ne promet plus de validation. Sur le
          // récap, tout est recalculé (note, critères changés) et « Valider » attend de nouveau.
          if (C._copieId === copieId && copieId === M._copieVue) {
            if (M._ecran === 'recap') { M.marquerChangement(); C._afficher(); }
            else { M._rendreExercice(g.ficheId); M._rendreBarre(); }
          }
          continue;
        }
        FileLocale.retirer(copieId, g.ficheId, ids, jusqua);
        var choix = {};
        g.entrees.forEach(function (x) { choix[x.critereId] = x.choix; });
        if (r && typeof r.maj_le === 'number') {
          FileLocale.majVueLe(copieId, g.ficheId, r.maj_le);
          C._majLe[g.ficheId] = Math.max(C._majLe[g.ficheId] || 0, r.maj_le);
          var deja = M._envoyes[g.ficheId];
          M._envoyes[g.ficheId] = { majLe: r.maj_le, choix: Object.assign({}, deja ? deja.choix : {}, choix) };
        }
        if (r && r.conflit) {
          M._conflits[g.ficheId] = true;
          DevoirAdmin._toast('Cette copie a été modifiée ailleurs entre-temps ; votre choix a été enregistré (le dernier envoyé l\'emporte).', 'info');
          if (C._copieId === copieId) M._rendreExercice(g.ficheId);
        }
        M._envoye = true;
        M._majEtat();
      }
      if (!FileLocale.validationDemandee(copieId) || FileLocale.enAttente(copieId).length) return 'ok';
      try {
        // Note vue au récap : le serveur refuse si les fiches ont changé ailleurs depuis (note différente).
        var demande = { copie_id: copieId };
        var noteVue = FileLocale.noteValidation(copieId);
        if (noteVue !== null) demande.note_attendue = noteVue;
        var v = await DevoirFirebase.appeler('validateCorrection', demande);
        FileLocale.oublierValidation(copieId);
        M._valideesIci[copieId] = true;
        M._envoye = true;
        DevoirAdmin._toast('Copie de ' + M._nom(copieId) + ' validée : ' + DevoirOutils.fr(v.note_finale) + ' / ' + v.note_sur + '.', 'success');
      } catch (err) {
        if (M.erreurReseau(err, M._enLigne())) return 'reseau';
        console.error('[DevoirCorrectionMobile] validateCorrection :', err);
        FileLocale.oublierValidation(copieId);
        DevoirAdmin._toast('Copie de ' + M._nom(copieId) + ' non validée : ' + M.raison(err) + '.', 'error');
      }
      // Liste ou récap : l'état de la validation change à l'écran.
      if (C._zone && !C._copieId) C._afficher();
      else if (C._copieId === copieId) M._rendreBarre();
      return 'ok';
    },

    // ── Indicateur d'envoi ──
    _texteEtat: function () {
      var n = FileLocale.compte();
      var hors = !M._enLigne() || M._horsLigne;
      var principal = '';
      if (n.choix || n.validations) {
        var detail = [];
        if (n.choix) detail.push(n.choix + ' choix');
        if (n.validations) detail.push(n.validations + ' validation' + (n.validations > 1 ? 's' : ''));
        principal = (FileLocale.persistant() ? 'Enregistré sur le téléphone' : 'Gardé sur cette page (stockage du téléphone indisponible)') + ' · ' + detail.join(', ') + ' à envoyer';
      } else if (M._envoye) principal = 'Envoyé';
      return { principal: principal, hors: hors, echec: !hors && M._echec && (n.choix + n.validations) > 0 };
    },
    _htmlEtat: function () {
      var t = M._texteEtat();
      var e = DevoirOutils.esc;
      return (t.hors ? '<span class="dcm-hors">Hors connexion</span>' : '') +
        (t.echec ? '<span class="dcm-hors">Envoi en échec, nouvel essai…</span>' : '') +
        (t.principal ? '<span class="dcm-etat-texte">' + e(t.principal) + '</span>' : '');
    },
    _majEtat: function () {
      if (typeof document === 'undefined') return;
      var z = document.getElementById('dcm-etat');
      if (z) {
        z.innerHTML = M._htmlEtat();
        z.classList.toggle('dcm-etat--attente', FileLocale.copies().length > 0);
      }
      var l = document.getElementById('dc-file-locale');
      if (l) {
        var n = FileLocale.compte();
        l.hidden = !(n.choix || n.validations);
        var t = M._texteEtat();
        l.textContent = n.choix || n.validations ? t.principal + (t.hors ? ' (hors connexion)' : t.echec ? ' (envoi en échec, nouvel essai bientôt)' : '') + '.' : '';
      }
    },
    // Ligne de la liste des copies (page ordinateur comme téléphone) : rien de perdu, envoi en attente.
    htmlFileListe: function () {
      return '<p class="dv-aide dcm-file-liste" id="dc-file-locale" role="status" hidden></p>';
    },

    // ── Données affichées ──
    _choixEnAttente: function (copieId, ficheId) {
      var r = {};
      FileLocale.enAttente(copieId).forEach(function (x) { if (x.ficheId === ficheId) r[x.critereId] = x.choix; });
      return r;
    },
    // Fiche du serveur + choix envoyés pas encore revenus par l'écoute + choix en file.
    _vueFiche: function (copieId, fiche) {
      if (!fiche) return fiche;
      var envoyes = M._envoyes[fiche.id];
      var base = fiche;
      if (envoyes) {
        if (DevoirOutils.ms(fiche.updated_at) >= envoyes.majLe) delete M._envoyes[fiche.id];
        else base = appliquerChoix(fiche, envoyes.choix);
      }
      return appliquerChoix(base, M._choixEnAttente(copieId, fiche.id));
    },
    _fichesVues: function (copie) {
      return DevoirCorrection._fichesDe(copie.id).map(function (f) { return M._vueFiche(copie.id, f); });
    },
    _attributions: function (copie) {
      return (copie.attributions || []).slice().sort(function (a, b) { return a.rang - b.rang || (a.statut === 'invalidee' ? -1 : 1); });
    },
    _ordre: function () {
      var C = DevoirCorrection;
      return C._ordre().filter(function (c) { return C._etat(c).code !== 'en_cours'; });
    },
    // Copie suivante à corriger : pré-corrigée, pas validée ni en attente de validation, après la
    // copie affichée dans l'ordre de la liste (entraînement : le même étudiant d'abord).
    _prochaine: function (copieId) {
      var C = DevoirCorrection;
      var ordre = M._ordre();
      var i = ordre.findIndex(function (c) { return c.id === copieId; });
      var tour = i === -1 ? ordre : ordre.slice(i + 1).concat(ordre.slice(0, i));
      var ok = function (c) {
        return c.id !== copieId && C._etat(c).code === 'a_relire' && !FileLocale.validationDemandee(c.id) && !M._valideesIci[c.id];
      };
      // Dès que l'écoute montre la validation, son état fait foi (la copie peut être rouverte ensuite).
      Object.keys(M._valideesIci).forEach(function (id) {
        var c = M._copie(id);
        if (!c || C._etat(c).code === 'validee') delete M._valideesIci[id];
      });
      var courante = M._copie(copieId);
      if (C._parEtudiant() && courante) {
        var meme = tour.find(function (c) { return ok(c) && c.etudiant_id === courante.etudiant_id; });
        if (meme) return meme;
      }
      return tour.find(ok) || null;
    },

    // ── Rendu de la copie (appelé par DevoirCorrection._afficher) ──
    html: function () {
      var C = DevoirCorrection;
      var e = DevoirOutils.esc;
      var copie = M._copie(C._copieId);
      if (!copie) return '<div class="dcm-page"><p class="dv-vide">Copie introuvable.</p><button class="dv-btn-secondaire" onclick="DevoirCorrection._relire(null)">← Liste des copies</button></div>';
      if (M._copieVue !== copie.id) {
        M.marquerChangement();
        M._copieVue = copie.id;
        M._ecran = 'copie';
        M._ouverts = {};
        M._groupes = {};
      }
      var etat = C._etat(copie);
      var ordre = M._ordre();
      var rang = ordre.findIndex(function (c) { return c.id === copie.id; });
      var conflits = C._fichesDe(copie.id).filter(function (f) { return M._conflits[f.id]; }).length;
      var corps;
      if (etat.code === 'en_file') {
        corps = '<p class="dv-vide dcm-message">' + (((C._prives[copie.id] || {}).pre_correction || {}).etat === 'en_lot'
          ? 'Pré-correction économique en cours : prête en général en moins d\'une heure, au pire le lendemain. Cette copie ne se corrige pas encore.'
          : 'Pré-correction en cours : cette copie s\'affichera ici dès qu\'elle sera prête.') + '</p>';
      } else if (etat.code === 'a_faire') {
        corps = '<p class="dv-vide dcm-message">Cette copie n\'a pas encore de fiche de correction : lancez la pré-correction depuis la liste des copies.</p>';
      } else if (M._ecran === 'recap') {
        corps = M._htmlRecap(copie);
      } else {
        corps = M._attributions(copie).map(function (a) { return M._htmlExercice(copie, a); }).join('');
      }
      return '<div class="dcm-page" data-copie="' + e(copie.id) + '">' +
        '<div class="dcm-tete">' +
          '<button type="button" class="dv-btn-lien dcm-lien" onclick="DevoirCorrection._relire(null)">← Liste</button>' +
          '<button type="button" class="dv-btn-lien dcm-lien" id="dcm-version" onclick="DevoirCorrectionMobile._versionOrdinateur()">Version ordinateur</button>' +
        '</div>' +
        '<h3 class="dcm-titre">' + e(copie.nom) + ' <span class="dcm-rang">· copie ' + (rang + 1) + '/' + ordre.length + '</span></h3>' +
        '<p class="dcm-sous-titre"><span class="dv-etat dv-etat--' + etat.classe + '">' + e(etat.libelle) + '</span>' +
          (etat.code === 'validee' ? ' <strong>' + e(DevoirOutils.fr(etat.note)) + ' / 20</strong>' : '') + '</p>' +
        (conflits ? '<div class="dv-msg dv-msg--avert dcm-conflit" role="status">Cette copie a été modifiée ailleurs entre-temps ; vos choix ont été enregistrés (le dernier envoyé l\'emporte).</div>' : '') +
        corps +
        '<div class="dcm-barre" id="dcm-barre">' + M._htmlBarre(copie, etat, ordre, rang) + '</div>' +
      '</div>';
    },

    // Copie corrigeable ici : pré-corrigée (ou validée), fiches au barème papier, sans erreur.
    _bloquee: function (copie) {
      var fiches = DevoirCorrection._fichesDe(copie.id);
      if (fiches.some(function (f) { return f.statut === 'erreur_ia'; })) return 'Un exercice est en erreur de pré-correction : corrigez-le sur la version ordinateur.';
      if (fiches.some(function (f) { return f.statut !== 'non_notee' && !DevoirCorrection.estFichePapier(f); })) return 'Cette copie suit l\'ancien barème en points : corrigez-la sur la version ordinateur.';
      if (fiches.some(function (f) { return f.statut !== 'non_notee' && (!f.finale || !Array.isArray(f.finale.criteres)); })) return 'Une fiche de correction est incomplète : voir la version ordinateur.';
      return '';
    },

    _htmlBarre: function (copie, etat, ordre, rang) {
      var e = DevoirOutils.esc;
      var precedente = ordre[rang - 1];
      var suivante = ordre[rang + 1];
      var milieu;
      if (M._ecran === 'recap') {
        var demandee = FileLocale.validationDemandee(copie.id);
        var bloque = M._bloquee(copie);
        var enAttente = FileLocale.enAttente(copie.id).length > 0;
        var validable = !bloque && !demandee && M.validationPermise(copie.id) && (etat.code === 'a_relire' || (etat.code === 'validee' && enAttente));
        if (etat.code === 'validee' && !enAttente && !demandee) {
          var p = M._prochaine(copie.id);
          milieu = p ? '<button type="button" class="ap-save-btn dcm-principal" onclick="DevoirCorrectionMobile._aller(\'' + e(p.id) + '\')">Copie suivante à corriger</button>'
            : '<button type="button" class="dv-btn-secondaire dcm-principal" onclick="DevoirCorrection._relire(null)">Liste des copies</button>';
        } else {
          milieu = '<button type="button" class="ap-save-btn dcm-principal" id="dcm-valider" onclick="DevoirCorrectionMobile._validerEtSuivante()"' + (validable ? '' : ' disabled') + '>' +
            (demandee ? 'Validation en attente du réseau' : 'Valider et copie suivante') + '</button>';
        }
      } else {
        milieu = '<button type="button" class="ap-save-btn dcm-principal" id="dcm-recap" onclick="DevoirCorrectionMobile._recap(true)"' + (M.gardePassee() ? '' : ' disabled') + '>Récap</button>';
      }
      return '<div class="dcm-etat" id="dcm-etat" role="status" aria-live="polite">' + M._htmlEtat() + '</div>' +
        '<div class="dcm-barre-boutons">' +
          '<button type="button" class="dv-btn-secondaire dcm-fleche" id="dcm-precedente" aria-label="Copie précédente"' + (precedente ? ' onclick="DevoirCorrectionMobile._aller(\'' + e(precedente.id) + '\')"' : ' disabled') + '>‹</button>' +
          milieu +
          '<button type="button" class="dv-btn-secondaire dcm-fleche" id="dcm-suivante" aria-label="Copie suivante"' + (suivante ? ' onclick="DevoirCorrectionMobile._aller(\'' + e(suivante.id) + '\')"' : ' disabled') + '>›</button>' +
        '</div>';
    },
    _rendreBarre: function () {
      var C = DevoirCorrection;
      var b = typeof document !== 'undefined' && document.getElementById('dcm-barre');
      var copie = M._copie(C._copieId);
      // Copie suivante encore en chargement (_relire) : l'écran montre toujours l'ancienne.
      if (!b || !copie || copie.id !== M._copieVue) return;
      var ordre = M._ordre();
      b.innerHTML = M._htmlBarre(copie, C._etat(copie), ordre, ordre.findIndex(function (c) { return c.id === copie.id; }));
    },

    // Réponse de l'étudiant : texte échappé, équations rendues (KaTeX) et coupées aux « = ».
    _htmlReponse: function (texte) {
      var e = DevoirOutils.esc;
      if (typeof DevoirEquation === 'undefined') return '<span class="dv-eq-texte">' + e(couperTexte(texte)) + '</span>';
      return DevoirEquation.decouper(texte).map(function (s) {
        if (s.type === 'equation') {
          var coupee = couperEquation(s.latex);
          if (coupee !== s.latex) return '<div class="dv-eq-ligne dcm-eq">' + DevoirEquation.htmlEquation(coupee, false) + '</div>';
          if (s.enLigne) return '<span class="dv-eq-inline">' + DevoirEquation.htmlEquation(s.latex, true) + '</span>';
          return '<div class="dv-eq-ligne dcm-eq">' + DevoirEquation.htmlEquation(s.latex) + '</div>';
        }
        return s.texte ? '<span class="dv-eq-texte">' + e(couperTexte(s.texte)) + '</span>' : '';
      }).join('');
    },

    _htmlExercice: function (copie, a) {
      var C = DevoirCorrection;
      var e = DevoirOutils.esc;
      var pa = ((C._prives[copie.id] || {}).attributions || {})[a.id] || {};
      var brute = C._fichesDe(copie.id).find(function (f) { return f.id === a.id; }) || null;
      var fiche = M._vueFiche(copie.id, brute);
      var papier = !!fiche && C.estFichePapier(fiche) && !!fiche.finale && Array.isArray(fiche.finale.criteres);
      var marque = C.LIBELLES_ATTRIBUTION[a.statut];
      var reponses = ((copie.reponses || {})[a.id] || {}).blocs || {};
      var plafond = fiche ? C._plafond(fiche, pa) : null;
      var note = papier ? '<span class="dcm-exo-note" id="dcm-note-' + e(a.id) + '">' + e(C.totalPapier(fiche.finale.note || 0, fiche.finale.note_max || 0, plafond)) + '</span>' : '';
      var cleEnonce = 'en:' + a.id;
      var corps;
      if (!fiche) corps = '<p class="dcm-message">Pas de fiche de correction pour cet exercice.</p>';
      else if (fiche.statut === 'erreur_ia') corps = '<div class="dv-msg dv-msg--erreur">Erreur de pré-correction : cet exercice se corrige sur la version ordinateur. <button type="button" class="dv-btn-lien" onclick="DevoirCorrectionMobile._versionOrdinateur()">Version ordinateur</button></div>';
      else if (fiche.statut === 'non_notee') corps = '<div class="dv-msg dv-msg--avert">Exercice écarté pendant l\'épreuve, non pré-corrigé : il ne compte pas dans la note. À décider sur la version ordinateur.</div>';
      else if (!papier) corps = '<div class="dv-msg dv-msg--avert">Cet exercice suit l\'ancien barème en points : corrigez-le sur la version ordinateur. <button type="button" class="dv-btn-lien" onclick="DevoirCorrectionMobile._versionOrdinateur()">Version ordinateur</button></div>';
      else corps = M._htmlCriteres(copie, a, fiche, pa);
      return '<section class="dcm-exo' + (marque ? ' dcm-exo--ecarte' : '') + '" data-att="' + e(a.id) + '" data-ancre="' + e(a.id) + '">' +
        '<header class="dcm-exo-tete"><h4 class="dcm-exo-titre">' + e(a.cours ? a.titre : C.libelleExercice(copie, a) + (a.dossier ? '' : ' — ' + a.titre)) + '</h4>' + note + '</header>' +
        (marque ? '<p class="dcm-message"><span class="dv-etat dv-etat--avert">' + e(marque) + (a.motif ? ' : ' + e(a.motif) : '') + '</span></p>' : '') +
        (fiche && fiche.compte_dans_note === false && fiche.statut !== 'non_notee' ? '<p class="dcm-message">Ne compte pas dans la note.</p>' : '') +
        '<details class="dcm-repli dcm-enonce" data-repli="' + e(cleEnonce) + '"' + (M._ouverts[cleEnonce] ? ' open' : '') + ' ontoggle="DevoirCorrectionMobile._replier(\'' + e(cleEnonce) + '\', this.open)"><summary>Énoncé</summary>' +
          // Énoncé rédigé par l'enseignant (HTML et formules), comme dans la banque : non échappé.
          '<div class="dv-enonce">' + (a.enonce || '') + '</div></details>' +
        '<div class="dcm-reponse">' + (a.blocs || []).map(function (b) {
          var t = reponses[b.id] || '';
          return '<div class="dcm-bloc"><div class="dcm-bloc-label">' + e(b.label) + '</div>' +
            (t.trim() ? '<div class="dcm-bloc-texte">' + M._htmlReponse(t) + '</div>' : '<div class="dcm-bloc-texte dcm-vide">laissé vide</div>') + '</div>';
        }).join('') + '</div>' +
        // Réponse, puis ses erreurs, puis la correction, puis les choix (demande de Dylan, 2026-12-19).
        htmlErreurs(fiche) +
        htmlCorrection(a, pa.corrige) +
        corps +
      '</section>';
    },

    // Groupes figés à la première vue de la copie : un critère touché ne saute pas d'un groupe à l'autre.
    _htmlCriteres: function (copie, a, fiche, pa) {
      var e = DevoirOutils.esc;
      var ia = fiche.ia && Array.isArray(fiche.ia.criteres) ? fiche.ia.criteres : [];
      if (!M._groupes[fiche.id]) M._groupes[fiche.id] = trier(fiche.finale.criteres, ia).aVoir.map(function (c) { return c.critere_id; });
      var aVoir = M._groupes[fiche.id];
      var bareme = {};
      ((pa && pa.bareme) || []).forEach(function (b) { if (b) bareme[b.id] = b; });
      var html = function (c) { return M._htmlCritere(copie, fiche, c, ia, bareme[c.critere_id] || {}, pa, aVoir.indexOf(c.critere_id) !== -1); };
      var ouverts = fiche.finale.criteres.filter(function (c) { return aVoir.indexOf(c.critere_id) !== -1; });
      var surs = fiche.finale.criteres.filter(function (c) { return aVoir.indexOf(c.critere_id) === -1; });
      var cle = 'surs:' + fiche.id;
      return '<div class="dcm-criteres">' + ouverts.map(html).join('') +
        (surs.length ? '<details class="dcm-repli dcm-surs" data-repli="' + e(cle) + '"' + (M._ouverts[cle] ? ' open' : '') + ' ontoggle="DevoirCorrectionMobile._replier(\'' + e(cle) + '\', this.open)">' +
          '<summary><span class="dcm-surs-titre">Sûrs (' + surs.length + ')</span> ' + surs.map(function (c) {
            var ok = c.choix === 'valide' || c.choix === 'tout';
            return '<span class="dcm-sur dcm-sur--' + (ok ? 'ok' : 'ko') + '">' + (ok ? '✓' : '✗') + ' ' + e(libelleCourt(c)) + '</span>';
          }).join(' ') + '</summary>' + surs.map(html).join('') + '</details>' : '') +
      '</div>';
    },

    _htmlCritere: function (copie, fiche, c, ia, b, pa, aVoir) {
      var C = DevoirCorrection;
      var e = DevoirOutils.esc;
      var p = ia.find(function (x) { return x && x.critere_id === c.critere_id; }) || null;
      var propose = !!p && ech(c).indexOf(p.statut) !== -1;
      var nom = 'dcm-' + fiche.id + '-' + c.critere_id;
      var options = C.OPTIONS_CHOIX[c.echelle] || [];
      var radios = options.map(function (v) {
        // « Non » garde la valeur « absent » si c'est le choix enregistré (pas de faux changement).
        var valeur = v === 'invalide' && c.choix === 'absent' ? 'absent' : v;
        var estPropose = propose && memeChoix(p.statut, valeur);
        return '<label class="dcm-option dcm-option--' + C.CLASSES_CHOIX[valeur] + (estPropose ? ' dcm-option--propose' : '') + '">' +
          '<input type="radio" class="dcm-radio" name="' + e(nom) + '" value="' + valeur + '" data-fiche="' + e(fiche.id) + '" data-critere="' + e(c.critere_id) + '"' +
            (c.choix === valeur ? ' checked' : '') + ' onchange="DevoirCorrectionMobile._choisir(this)" />' +
          '<span>' + e(C.libelleChoix(valeur)) + (estPropose ? '<small>proposé</small>' : '') + '</span></label>';
      }).join('');
      var attendu = DevoirEngine.attenduCritere({ critere_id: c.critere_id, attendu: b.attendu }, (pa || {}).corrige);
      var signe = aVoir ? '<span class="dcm-signe" aria-hidden="true">⚠</span> ' : '';
      return '<div class="dcm-critere' + (aVoir ? ' dcm-critere--avoir' : '') + '" data-critere="' + e(c.critere_id) + '" data-ancre="' + e(fiche.id + '|' + c.critere_id) + '">' +
        '<div class="dcm-critere-tete"><span class="dcm-critere-nom" id="' + e(nom) + '-nom">' + signe + e(c.label) +
          (p && p.incertain ? ' <span class="dv-etat dv-etat--avert">incertain</span>' : '') + '</span>' +
          '<span class="dcm-pts"><strong>' + e(DevoirOutils.fr(c.points_obtenus || 0)) + '</strong> / ' + e(DevoirOutils.fr(c.points_max)) + ' pt' + (c.points_max > 1 ? 's' : '') + '</span></div>' +
        (p && p.a_voulu_dire ? '<p class="dcm-ligne"><span class="dcm-cle">Il a voulu dire :</span> ' + e(p.a_voulu_dire) + '</p>' : '') +
        // Texte du corrigé : non échappé (HTML et formules de l'enseignant), comme la page ordinateur.
        (attendu ? '<p class="dcm-ligne dcm-attendu"><span class="dcm-cle">Attendu :</span> ' + String(attendu).replace(/\r?\n/g, '<br>') + '</p>' : '') +
        // « Pourquoi » retiré (2026-12-19.2) : les erreurs de l'exercice sont listées sous la réponse.
        '<div class="dcm-choix" role="radiogroup" aria-labelledby="' + e(nom) + '-nom">' + radios + '</div>' +
      '</div>';
    },

    _htmlRecap: function (copie) {
      var C = DevoirCorrection;
      var e = DevoirOutils.esc;
      var fiches = M._fichesVues(copie);
      var r = recap(fiches, M._attributions(copie).map(function (a) {
        // Entraînement : numéro fixe de l'exercice (celui du tableau des notes).
        return copie.type === 'entrainement' && copie.numero ? Object.assign({}, a, { rang: copie.numero }) : a;
      }));
      var etat = C._etat(copie);
      var demandee = FileLocale.validationDemandee(copie.id);
      var enAttente = FileLocale.enAttente(copie.id).length;
      var bloque = M._bloquee(copie);
      var avis = bloque ? '<div class="dv-msg dv-msg--avert">' + e(bloque) + ' <button type="button" class="dv-btn-lien" onclick="DevoirCorrectionMobile._versionOrdinateur()">Version ordinateur</button></div>'
        : demandee ? '<p class="dcm-message">Validation demandée : elle partira avec vos choix dès que le réseau le permettra.</p>'
        : etat.code === 'validee' && !enAttente ? '<p class="dcm-message">Copie validée : ' + e(DevoirOutils.fr(etat.note)) + ' / 20.</p>'
        : etat.code === 'validee' ? '<p class="dcm-message">Copie validée, puis modifiée : validez-la de nouveau.</p>' : '';
      // Copie à rendre (DevoirCopiePdf), comme dans la liste : copie validée, rien en attente.
      var pdf = etat.code === 'validee' && !enAttente && !demandee && !bloque && C._aCopiePdf(copie)
        ? '<div class="dcm-recap-pdf">' + C._htmlBoutonCopiePdf(copie, 'dcm-copie-pdf') + '</div>' : '';
      return '<section class="dcm-recap" id="dcm-recap-ecran">' +
        '<button type="button" class="dv-btn-lien dcm-lien" onclick="DevoirCorrectionMobile._recap(false)">← Revenir à la copie</button>' +
        '<div class="dcm-recap-note"><span>Note</span><strong id="dcm-note20">' + e(DevoirOutils.fr(r.note20)) + ' / 20</strong></div>' +
        '<ul class="dcm-recap-exos">' + r.exercices.map(function (x) {
          return '<li><span>' + e(x.titre) + (x.compte ? '' : ' <span class="dv-carte-meta">(ne compte pas)</span>') + '</span>' +
            '<strong>' + e(C.totalPapier(x.note, x.max, x.plafond)) + '</strong></li>';
        }).join('') + '</ul>' +
        '<p class="dcm-recap-changes" id="dcm-changes">' + (r.changes
          ? r.changes + ' critère' + (r.changes > 1 ? 's' : '') + ' changé' + (r.changes > 1 ? 's' : '') + ' par rapport à la pré-correction.'
          : 'Aucun critère changé par rapport à la pré-correction.') + '</p>' +
        avis + pdf +
      '</section>';
    },

    // ── Gestes ──
    _replier: function (cle, ouvert) {
      if (ouvert) M._ouverts[cle] = true;
      else delete M._ouverts[cle];
    },
    // Replis lus dans la page juste avant une reconstruction : l'événement « toggle » part après le
    // toucher, une écoute arrivée entre les deux refermerait le repli tout juste ouvert.
    _lireReplis: function (racine) {
      if (!racine) return;
      Array.prototype.forEach.call(racine.querySelectorAll('details[data-repli]'), function (d) {
        M._replier(d.getAttribute('data-repli'), d.open);
      });
    },

    // Un toucher sur un choix : écrit sur le téléphone d'abord, puis envoyé si le réseau le permet.
    _choisir: function (input) {
      var C = DevoirCorrection;
      var copieId = C._copieId;
      var ficheId = input.getAttribute('data-fiche');
      var critereId = input.getAttribute('data-critere');
      var fiche = C._fiches.find(function (f) { return f.id === ficheId; });
      if (!copieId || !fiche) return;
      // Copie validée : modifier retire la note finale ; l'enseignant le confirme une fois par copie.
      if (C._copieValidee(copieId) && !M._confirmees[copieId] && !FileLocale.enAttente(copieId).length) {
        if (!C._confirmerRetraitNote(copieId)) { M._rendreExercice(ficheId); return; }
        M._confirmees[copieId] = true;
      }
      var r = M.noterChoix(copieId, ficheId, critereId, input.value, C.vueLe(fiche, C._majLe[ficheId]));
      if (r.validationAnnulee) {
        DevoirAdmin._toast('Validation annulée : revoyez le récap de cette copie.', 'info');
        M._rendreBarre();
      }
      M._rendreExercice(ficheId, input.name);
      M._majEtat();
      M.envoyerTout();
    },

    // Exercice reconstruit seul (points, total) ; le focus revient sur le choix touché.
    _rendreExercice: function (ficheId, focusNom) {
      var C = DevoirCorrection;
      if (typeof document === 'undefined' || !C._zone) return;
      var copie = M._copie(C._copieId);
      if (!copie || copie.id !== M._copieVue) return;
      var section = C._zone.querySelector('.dcm-exo[data-att="' + ficheId + '"]');
      var a = copie && (copie.attributions || []).find(function (x) { return x.id === ficheId; });
      if (!section || !a) return;
      M._lireReplis(section);
      var tmp = document.createElement('div');
      tmp.innerHTML = M._htmlExercice(copie, a);
      var neuve = tmp.firstChild;
      section.parentNode.replaceChild(neuve, section);
      M._katex(neuve);
      if (focusNom) {
        var coche = neuve.querySelector('input[name="' + focusNom + '"]:checked');
        if (coche) { try { coche.focus({ preventScroll: true }); } catch (err) { coche.focus(); } }
      }
    },

    // Choix noté sur le téléphone. Une validation demandée pour cette copie est annulée : la note
    // qui partirait ne serait plus celle que l'enseignant a vue au récap.
    noterChoix: function (copieId, ficheId, critereId, choix, vueLe) {
      var annulee = FileLocale.validationDemandee(copieId);
      if (annulee) FileLocale.oublierValidation(copieId);
      delete M._valideesIci[copieId];
      FileLocale.noter(copieId, ficheId, critereId, choix, vueLe);
      return { validationAnnulee: annulee };
    },

    // Changement d'écran (récap, autre copie) : le bouton principal ne répond pas avant GARDE_MS,
    // pour qu'un double toucher sur « Récap » ne valide pas la copie (même emplacement).
    marquerChangement: function (maintenant) {
      M._gardeJusqua = (maintenant || Date.now()) + GARDE_MS;
      if (typeof document === 'undefined') return;
      ['dcm-valider', 'dcm-recap'].forEach(function (id) { var b = document.getElementById(id); if (b) b.disabled = true; });
      if (M._minuteurGarde) clearTimeout(M._minuteurGarde);
      M._minuteurGarde = setTimeout(function () { M._minuteurGarde = null; M._rendreBarre(); }, GARDE_MS + 20);
    },
    gardePassee: function (maintenant) { return (maintenant || Date.now()) >= M._gardeJusqua; },
    // Validation possible : récap de cette copie à l'écran (la copie réellement affichée), garde passée.
    validationPermise: function (copieId, maintenant) {
      return !!copieId && M._ecran === 'recap' && copieId === M._copieVue && M.gardePassee(maintenant);
    },

    // Récap et retour : la copie reprend là où l'enseignant l'avait laissée.
    _recap: function (ouvrir) {
      // Double toucher sur « Valider et copie suivante » : pas de récap de la copie suivante.
      if (ouvrir && !M.gardePassee()) return;
      if (ouvrir && M._ecran === 'copie') M._defilement = window.scrollY || 0;
      M.marquerChangement();
      M._ecran = ouvrir ? 'recap' : 'copie';
      DevoirCorrection._afficher();
      if (ouvrir) M.allerEnHaut(); else M._defiler(M._defilement);
    },

    _aller: function (copieId) {
      DevoirCorrection._relire(copieId);
    },

    // « Valider et copie suivante » : la validation part avec les choix (tout de suite, ou au retour
    // du réseau) ; la copie suivante à corriger s'affiche sans attendre.
    _validerEtSuivante: function () {
      var C = DevoirCorrection;
      var copie = M._copie(C._copieId);
      // Seule la copie dont le récap est réellement à l'écran, et pas dans la foulée d'un changement
      // d'écran (double toucher sur « Récap », copie suivante encore en chargement).
      if (!copie || !M.validationPermise(copie.id) || M._bloquee(copie)) return;
      var bouton = typeof document !== 'undefined' && document.getElementById('dcm-valider');
      if (bouton) bouton.disabled = true;
      M.marquerChangement();
      // La note affichée par le récap part avec la validation (note_attendue).
      FileLocale.demanderValidation(copie.id, recap(M._fichesVues(copie), M._attributions(copie)).note20);
      var suivante = M._prochaine(copie.id);
      M.envoyerTout();
      if (suivante) C._relire(suivante.id);
      else {
        DevoirAdmin._toast('Plus d\'autre copie à corriger pour l\'instant.', 'info');
        C._relire(null);
      }
    },

    // Défilement immédiat : le site défile en douceur (scroll-behavior: smooth), ce qui ferait
    // glisser la page à chaque reconstruction par l'écoute.
    _defiler: function (y) {
      try { window.scrollTo({ top: y, left: 0, behavior: 'instant' }); } catch (err) { window.scrollTo(0, y); }
    },

    // Début de la page téléphone, sous le bandeau fixe du site (le haut du panneau d'administration
    // n'a rien à faire à l'écran pendant la correction).
    allerEnHaut: function () {
      var p = typeof document !== 'undefined' && document.querySelector('.dcm-page');
      if (!p) { M._defiler(0); return; }
      var entete = document.getElementById('site-header');
      var h = entete ? entete.getBoundingClientRect().height : 0;
      M._defiler(Math.max(0, window.scrollY + p.getBoundingClientRect().top - h - 8));
    },

    // ── Après le rendu ──
    _katex: function (el) {
      if (typeof window === 'undefined' || !window.renderMathInElement || !el) return;
      // Formule mal formée : texte laissé tel quel (DevoirOutils.rendreMaths n'échoue jamais).
      Array.prototype.forEach.call(el.querySelectorAll('.dcm-attendu, .dv-enonce, .dcm-erreurs, .dcm-correction'), function (x) {
        DevoirOutils.rendreMaths(x);
      });
    },

    // Repère avant une reconstruction par l'écoute : premier critère ou exercice visible, et choix
    // qui a le focus. Rien si la copie ou l'écran change (retour en haut).
    ancre: function (zone) {
      if (!zone || typeof document === 'undefined') return null;
      var page = zone.querySelector('.dcm-page');
      if (!page || page.getAttribute('data-copie') !== DevoirCorrection._copieId) return null;
      M._lireReplis(page);
      var r = { ecran: M._ecran, cle: null, haut: 0, focus: null };
      var el = Array.prototype.find.call(zone.querySelectorAll('[data-ancre]'), function (x) {
        var b = x.getBoundingClientRect();
        return b.height > 0 && b.bottom > 0;
      });
      if (el) { r.cle = el.getAttribute('data-ancre'); r.haut = el.getBoundingClientRect().top; }
      var actif = document.activeElement;
      if (actif && actif.classList && actif.classList.contains('dcm-radio') && zone.contains(actif)) r.focus = actif.name;
      return r;
    },

    apresRendu: function (zone, ancre) {
      M._katex(zone);
      M.theme(true);
      M._majEtat();
      if (!ancre || ancre.ecran !== M._ecran) return;
      if (ancre.cle) {
        var el = Array.prototype.find.call(zone.querySelectorAll('[data-ancre]'), function (x) { return x.getAttribute('data-ancre') === ancre.cle; });
        if (el) M._defiler(window.scrollY + el.getBoundingClientRect().top - ancre.haut);
      }
      if (ancre.focus) {
        var coche = zone.querySelector('input[name="' + ancre.focus + '"]:checked');
        if (coche) { try { coche.focus({ preventScroll: true }); } catch (err) { /* focus perdu, sans gravité */ } }
      }
    },

    // ── Apparence : suit le réglage clair/sombre du téléphone tant que la page est affichée ──
    // Le thème du site (bouton du bandeau, gardé dans sparkTheme) n'est pas modifié : il est
    // rétabli en quittant la page téléphone.
    theme: function (actif) {
      if (typeof window === 'undefined' || !window.matchMedia || typeof document === 'undefined') return;
      var html = document.documentElement;
      var poser = function (t) {
        if (typeof applyTheme === 'function') applyTheme(t);
        else html.setAttribute('data-theme', t);
      };
      if (actif) {
        if (M._theme) return;
        var mq = window.matchMedia('(prefers-color-scheme: dark)');
        var suivre = function () { poser(mq.matches ? 'dark' : 'light'); };
        // La page téléphone peut disparaître sans passer par DevoirCorrection (navigation du site) :
        // un observateur du document le remarque (2026-12-31 ; avant : une lecture du DOM chaque
        // seconde). Une page absente n'est constatée qu'après une seconde, comme avant : une
        // reconstruction de la page téléphone (écran intermédiaire) ne fait pas clignoter le thème.
        var verifier = function () {
          if (!M._theme || M._theme.attente || document.querySelector('.dcm-page')) return;
          M._theme.attente = setTimeout(function () {
            if (!M._theme) return;
            M._theme.attente = null;
            if (!document.querySelector('.dcm-page')) M.theme(false);
          }, 1000);
        };
        M._theme = { mq: mq, ecoute: suivre, attente: null, observateur: null, garde: null };
        if (typeof MutationObserver === 'function' && document.body) {
          M._theme.observateur = new MutationObserver(verifier);
          M._theme.observateur.observe(document.body, { childList: true, subtree: true });
        } else {
          M._theme.garde = setInterval(function () { if (!document.querySelector('.dcm-page')) M.theme(false); }, 1000);
        }
        if (mq.addEventListener) mq.addEventListener('change', suivre); else if (mq.addListener) mq.addListener(suivre);
        html.classList.add('dcm-actif');
        suivre();
        return;
      }
      if (!M._theme) return;
      var t = M._theme;
      M._theme = null;
      if (t.observateur) t.observateur.disconnect();
      if (t.garde) clearInterval(t.garde);
      if (t.attente) clearTimeout(t.attente);
      if (t.mq.removeEventListener) t.mq.removeEventListener('change', t.ecoute); else if (t.mq.removeListener) t.mq.removeListener(t.ecoute);
      html.classList.remove('dcm-actif');
      var enregistre = null;
      try { enregistre = localStorage.getItem('sparkTheme'); } catch (e) { enregistre = null; }
      poser(enregistre || 'light');
    }
  };

  return M;
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirCorrectionMobile;
