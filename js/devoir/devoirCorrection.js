// Relecture des copies d'une session (MVP-4), dans le sous-onglet « Évaluations » de l'onglet
// Devoirs, ou « TD » pour une séance de TD (rendu d'une partie délégué à DevoirCorrectionTd).
// La pré-correction se fait sur le serveur (file d'attente, functions/src/file.ts) : seule quand
// toute la classe a rendu une évaluation, ou à la demande ; la page peut être fermée. L'enseignant relit copie par copie :
// réponse de l'étudiant à gauche, correction modifiable à droite, proposition conservée
// à côté de chaque note. La validation calcule la note finale. Rien n'est montré à l'étudiant.
// Lecture : DevoirStore (collections réservées à l'enseignant) ; écriture : Cloud Functions.
var DevoirCorrection = {
  _zone: null,
  _session: null,
  _copies: [],
  _fiches: [],            // devoir_corrections de la session
  _prives: {},            // copieId → partie privée (valeurs, corrigé, barème, note finale)
  _copieId: null,         // copie affichée en relecture ; null → liste
  _ecoutes: [],
  _avancement: '',        // texte d'avancement de la pré-correction en cours
  _enCours: false,
  _modifie: {},           // fiches dont un champ a été touché et pas encore enregistré
  _majLe: {},             // barème papier : fiche → updated_at (ms) renvoyé par son dernier enregistrement (maj_le)
  _apresValidation: false, // copie affichée validée à l'instant : focus sur « Copie suivante à corriger »
  _validation: false,     // validation de la copie affichée en cours (bouton, barre ou Ctrl+Entrée)
  _deplies: {},           // entraînement : groupes d'étudiant dépliés dans la liste (clé du groupe → true)
  _clavierPose: false,    // écoute des raccourcis clavier posée (une fois pour toute la page)
  _retour: 'DevoirSessions._retourListe()',   // lien de retour (évaluations ou TD)
  _libelleRetour: '← Évaluations',

  LIBELLES_COPIE: { connecte: 'en cours', en_cours: 'en cours', rendue: 'rendue', rendue_auto: 'rendue (temps écoulé)', verrouillee: 'verrouillée' },
  LIBELLES_ALERTE: { reponse_vide: 'réponse vide', illisible: 'illisible', hors_sujet: 'hors sujet', incoherence: 'incohérence', autre: 'à vérifier' },
  // Sous ce seuil, une proposition de l'IA est signalée « confiance basse » (même valeur que
  // SEUIL_CONFIANCE de functions/src/ia.ts, qui fait remonter la copie en tête de la relecture).
  SEUIL_CONFIANCE: 0.6,
  LIBELLES_ATTRIBUTION: { invalidee: 'exercice invalidé', remplacement_annule: 'remplacement annulé' },

  _esc: function (s) { return DevoirAdmin._esc(s); },
  _toast: function (m, t) { DevoirAdmin._toast(m, t); },
  _fr: function (x) { return DevoirOutils.fr(x); },

  // ── Entrée et sortie (appelées par DevoirSessions et DevoirTdAdmin) ─────────────
  // options.retour : expression appelée par le lien de retour ; options.libelle : son texte.
  ouvrir: function (zone, session, options) {
    var C = DevoirCorrection;
    C.quitter();
    C._zone = zone;
    C._retour = (options && options.retour) || 'DevoirSessions._retourListe()';
    C._libelleRetour = (options && options.libelle) || '← Évaluations';
    C._session = session;
    C._copies = [];
    C._fiches = [];
    C._prives = {};
    C._copieId = null;
    C._modifie = {};
    C._majLe = {};
    C._apresValidation = false;
    C._validation = false;
    C._deplies = {};
    C._poserClavier();
    // Hors connexion, l'écoute s'arrête simplement de suivre (rien à signaler en boucle).
    var erreur = function (err) {
      console.error('[DevoirCorrection] écoute :', err);
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
      C._toast('Lecture interrompue : ' + (err.message || err.code), 'error');
    };
    C._ecoutes.push(DevoirStore.ecouterCopies(session.id, function (copies) { C._copies = copies; C._rafraichir(); }, erreur));
    C._ecoutes.push(DevoirStore.ecouterCorrections(session.id, function (fiches) { C._fiches = fiches; C._rafraichir(); }, erreur));
    // Parties privées en direct : la liste suit la pré-correction faite par le serveur.
    C._ecoutes.push(DevoirStore.ecouterPrives(session.id, function (liste) {
      C._prives = {};
      liste.forEach(function (p) { C._prives[p.id] = p; });
      C._rafraichir();
    }, erreur));
    C._afficher();
    // Téléphone (2026-12-19) : choix gardés sur le téléphone envoyés dès l'ouverture, et au retour du réseau.
    if (typeof DevoirCorrectionMobile !== 'undefined') DevoirCorrectionMobile.demarrer();
  },

  quitter: function () {
    DevoirCorrection._ecoutes.forEach(function (stop) { stop(); });
    DevoirCorrection._ecoutes = [];
    if (typeof DevoirCorrectionMobile !== 'undefined') DevoirCorrectionMobile.theme(false);
  },

  _chargerPrives: async function () {
    var C = DevoirCorrection;
    try {
      var liste = await DevoirStore.listPrives(C._session.id);
      C._prives = {};
      liste.forEach(function (p) { C._prives[p.id] = p; });
    } catch (err) { console.error('[DevoirCorrection] partie privée :', err); }
  },

  // Les données arrivent en direct ; l'écran n'est pas reconstruit pendant que l'enseignant
  // modifie une fiche, pour ne pas effacer sa saisie.
  _rafraichir: function () {
    var C = DevoirCorrection;
    if (!C._zone || !document.body.contains(C._zone)) { C.quitter(); return; }
    if (C._copieId && Object.keys(C._modifie).length) return;
    C._afficher();
  },

  _afficher: function () {
    var C = DevoirCorrection;
    if (!C._zone) return;
    // Téléphone : une copie d'évaluation ou d'entraînement s'ouvre dans la page au pouce
    // (DevoirCorrectionMobile), position de lecture gardée quand l'écoute reconstruit l'écran.
    if (C._telephone()) {
      var ancre = DevoirCorrectionMobile.ancre(C._zone);
      C._zone.innerHTML = DevoirCorrectionMobile.html();
      DevoirCorrectionMobile.apresRendu(C._zone, ancre);
      return;
    }
    if (typeof DevoirCorrectionMobile !== 'undefined') DevoirCorrectionMobile.theme(false);
    C._zone.innerHTML = C._copieId ? C._htmlCopie() : C._htmlListe();
    if (!C._copieId && typeof DevoirCorrectionMobile !== 'undefined') { DevoirCorrectionMobile.quitterCopie(); DevoirCorrectionMobile._majEtat(); }
    DevoirAdmin._katex();
    if (C._copieId && !C._estTd()) C._marquerSurlignages(C._zone);
    if (C._estTd() && C._copieId) DevoirCorrectionTd.apresRendu(C._zone);
    // Copie tout juste validée : « Copie suivante à corriger » prend le focus (Entrée suffit),
    // y compris après les reconstructions provoquées par les écoutes en direct.
    if (C._copieId && C._apresValidation) {
      var suivant = document.getElementById('dc-prochaine');
      if (suivant) { try { suivant.focus({ preventScroll: true }); } catch (err) { suivant.focus(); } }
    }
  },

  // Téléphone : même seuil que la feuille de styles (cartes, barre fixe, corrigé replié).
  _mobile: function () { return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(max-width: 700px)').matches; },

  // Copie affichée dans la page téléphone (écran étroit tactile, pas de « Version ordinateur ») :
  // évaluations et entraînement, jamais un TD (DevoirCorrectionTd garde sa relecture).
  _telephone: function () {
    var C = DevoirCorrection;
    if (!C._copieId || C._estTd() || typeof DevoirCorrectionMobile === 'undefined' || !DevoirCorrectionMobile.estTelephone()) return false;
    var copie = C._copies.find(function (c) { return c.id === C._copieId; });
    return !copie || copie.type !== 'td';
  },

  // Lien de bascule vers la page téléphone (téléphone passé en « Version ordinateur »).
  _htmlVersionTelephone: function () {
    if (DevoirCorrection._estTd() || typeof DevoirCorrectionMobile === 'undefined' || !DevoirCorrectionMobile.materielTelephone() || DevoirCorrectionMobile.estTelephone()) return '';
    return '<button type="button" class="dv-btn-lien" id="dc-version-telephone" onclick="DevoirCorrectionMobile._versionTelephone()">Version téléphone</button>';
  },

  _estTd: function () { return !!(DevoirCorrection._session && DevoirCorrection._session.type === 'td'); },

  // Intitulé d'un exercice dans la relecture (pur). Copie de promotion des rangs (champ promo) :
  // « Promotion vers Platine · essai 2 » ; entraînement : numéro fixe de l'exercice dans la liste
  // (celui du tableau des notes) ; sinon « Exercice <rang> ».
  PALIERS: { fer: 'Fer', bronze: 'Bronze', argent: 'Argent', or: 'Or', platine: 'Platine', diamant: 'Diamant', maitre: 'Maître' },
  libelleExercice: function (copie, a) {
    var p = copie && copie.promo;
    if (p && typeof p === 'object' && p.palier_vise) {
      var palier = (typeof DevoirRang !== 'undefined' && DevoirRang.LIBELLES[p.palier_vise]) || DevoirCorrection.PALIERS[p.palier_vise] || p.palier_vise;
      return 'Promotion vers ' + palier + ' · essai ' + (Number(p.essai) || 1);
    }
    return DevoirEngine.libelleAttribution(copie && copie.type === 'entrainement' && copie.numero ? { rang: copie.numero } : a);
  },

  // Séance du sous-onglet TD (TD ou entraînement) : « Valider toutes les copies » y est proposé.
  _groupeTd: function () {
    var s = DevoirCorrection._session;
    return !!(s && (s.type === 'td' || s.type === 'entrainement'));
  },

  // Écart relevé par le serveur sur une citation (passage introuvable, points sans citation),
  // par opposition à un écart de points (note recalculée).
  _ecartCitation: function (texte) { return /passage cité/.test(texte || ''); },

  // Réponse de l'étudiant avec, surlignés, les passages cités à l'appui de la note proposée.
  // Le texte est échappé morceau par morceau : rien de ce qu'a écrit l'étudiant n'est interprété.
  _surligner: function (texte, extraits) {
    var e = DevoirCorrection._esc;
    var plages = [];
    (extraits || []).forEach(function (x) {
      var cherche = String(x || '').trim();
      if (cherche.length < 4) return;
      var i = texte.toLowerCase().indexOf(cherche.toLowerCase());
      if (i !== -1) plages.push([i, i + cherche.length]);
    });
    plages.sort(function (a, b) { return a[0] - b[0]; });
    var html = '';
    var fin = 0;
    plages.forEach(function (p) {
      if (p[0] < fin) return;   // passages qui se chevauchent : le premier suffit
      html += e(texte.slice(fin, p[0])) + '<mark class="dc-cite">' + e(texte.slice(p[0], p[1])) + '</mark>';
      fin = p[1];
    });
    return html + e(texte.slice(fin));
  },

  // Réponse d'un bloc : lignes de texte échappées, lignes d'équation rendues par KaTeX
  // (js/devoir/devoirEquation.js) ; jamais de LaTeX brut. Seul un bloc rédigé (long) montre les
  // passages cités, texte et équations ensemble.
  _htmlReponse: function (b, texte, extraits) {
    var C = DevoirCorrection;
    if (typeof DevoirEquation === 'undefined') return b.long ? C._surligner(texte, extraits) : C._esc(texte);
    return DevoirEquation.htmlReponse(texte, { extraits: b.long ? extraits : [], surligner: b.long ? C._surligner : null });
  },

  // ── Choix des données (2026-12-16) ─────────────────────────────────────────
  // Pure (testée) : surlignages d'un exercice { indices, passages, note } (note : le barème de la
  // copie a le critère « Choix des données » : dossier au barème papier, ou ancienne copie tirée
  // entre le 16 et le 19/12/2026), ou null s'il n'y a rien à montrer (copie de TD,
  // questions de cours, copie sans surlignage ni critère).
  surlignageDe: function (copie, a, pa) {
    if (!copie || copie.type === 'td' || !a || a.cours) return null;
    var s = ((copie.surlignages || {})[a.id]) || null;
    var note = ((pa && pa.bareme) || []).some(function (b) { return b && b.surlignage === true; });
    var indices = s && Array.isArray(s.indices) ? s.indices.filter(function (n) { return typeof n === 'number' && n >= 0; }) : [];
    var passages = s && Array.isArray(s.passages) ? s.passages.filter(function (p) { return typeof p === 'string' && p.trim(); }) : [];
    if (!note && !indices.length && !passages.length) return null;
    return { indices: indices, passages: passages, note: note };
  },

  // Liste des passages surlignés, sous l'énoncé. Texte de l'énoncé choisi par l'étudiant : échappé
  // (les formules « $…$ » restent lisibles et sont rendues par KaTeX).
  _htmlPassages: function (s) {
    var e = DevoirCorrection._esc;
    return '<div class="dc-passages">' +
      '<div class="dc-bloc-label">Données surlignées par l\'étudiant' + (s.note ? '' : ' <span class="dv-carte-meta">(non notées : le choix des données ne compte que dans les dossiers)</span>') + '</div>' +
      (s.passages.length
        ? '<ul class="dc-liste dc-passages-liste">' + s.passages.map(function (p) { return '<li><mark class="dc-surligne-donnee">' + e(p) + '</mark></li>'; }).join('') + '</ul>'
        : '<p class="dc-bloc-texte dc-bloc-texte--vide">Rien n\'a été surligné dans l\'énoncé.</p>') +
    '</div>';
  },

  // Après le rendu (KaTeX compris) : les mots surlignés en rouge dans l'énoncé, par leurs indices.
  _marquerSurlignages: function (zone) {
    if (typeof DevoirSurligneur === 'undefined' || !zone) return;
    Array.prototype.forEach.call(zone.querySelectorAll('.dv-enonce[data-surligne]'), function (el) {
      var indices;
      try { indices = JSON.parse(el.getAttribute('data-surligne') || '[]'); } catch (err) { indices = []; }
      // Énoncé pas encore rendu par KaTeX (page hors de #app) : même rendu que la page de l'étudiant.
      if (window.renderMathInElement && /\$/.test(el.textContent || '') && !el.querySelector('.katex')) {
        try {
          renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], macros: { '\\cdotp': '⋅' }, throwOnError: false });
        } catch (err) { /* énoncé mal formé : marques posées sur le texte tel quel */ }
      }
      DevoirSurligneur.marquer(el, indices);
    });
  },

  _texteCopie: function (reponses) {
    return Object.keys(reponses || {}).map(function (k) { return typeof reponses[k] === 'string' ? reponses[k] : ''; }).join('\n');
  },

  // Passage cité : une équation citée est rendue, comme dans la copie.
  _htmlCitation: function (extrait, texteCopie) {
    if (typeof DevoirEquation === 'undefined') return DevoirCorrection._esc(extrait);
    return DevoirEquation.htmlCitation(extrait, texteCopie || '');
  },

  // ── État d'une copie ───────────────────────────────────────────────────────
  _estRendue: function (c) { return c.statut === 'rendue' || c.statut === 'rendue_auto' || c.statut === 'verrouillee'; },
  _fichesDe: function (copieId) {
    return DevoirCorrection._fiches.filter(function (f) { return f.copie_id === copieId; });
  },
  _notables: function (c) {
    return (c.attributions || []).filter(function (a) { return a.statut === 'rendue' || (c.statut === 'verrouillee' && a.statut === 'active'); });
  },

  // Copie attendue ou en cours de traitement dans la file du serveur. Une réservation « en_cours »
  // de plus de 10 min est caduque (exécution interrompue). « en_lot » : pré-correction économique
  // partie en traitement groupé, relevée par le serveur (en général en moins d'une heure).
  _enFile: function (c) {
    var pc = (DevoirCorrection._prives[c.id] || {}).pre_correction;
    if (!pc) return false;
    if (pc.etat === 'en_file' || pc.etat === 'en_lot') return true;
    var depuis = DevoirOutils.ms(pc.depuis);
    return pc.etat === 'en_cours' && Date.now() - depuis < 600000;
  },

  // Pure (testée : scripts/test-devoir-correction.js). Bannière de la liste : copies en pré-correction
  // immédiate (quelques minutes) et copies parties en traitement groupé (pré-correction économique).
  texteAvancement: function (immediates, enLot) {
    var s = function (n) { return n > 1 ? 's' : ''; };
    var parts = [];
    if (immediates) parts.push('Pré-correction en cours : ' + immediates + ' copie' + s(immediates) + ' restante' + s(immediates) + '.');
    if (enLot) parts.push(enLot + ' copie' + s(enLot) + ' en pré-correction économique, résultat sous 24 h au plus.');
    if (!parts.length) return '';
    return parts.join(' ') + ' Vous pouvez fermer cette page, elle continue sans vous.';
  },

  // { code, libelle, classe, prioritaire, signalements, note, estimee }
  _etat: function (c) {
    var C = DevoirCorrection;
    var fiches = C._fichesDe(c.id);
    var correction = (C._prives[c.id] || {}).correction || null;
    var pc = (C._prives[c.id] || {}).pre_correction || {};
    var estimee = correction && typeof correction.note_estimee === 'number' ? correction.note_estimee : null;
    // Relance avec d'autres consignes (2026-12-18) : note estimée d'avant, pour comparer.
    var avant = correction && typeof correction.note_estimee_precedente === 'number' ? correction.note_estimee_precedente : null;
    var signalements = [];
    var erreurs = fiches.filter(function (f) { return f.statut === 'erreur_ia'; }).length;
    if (erreurs) signalements.push(erreurs + ' erreur' + (erreurs > 1 ? 's' : '') + ' de pré-correction');
    fiches.forEach(function (f) {
      if (!f.ia) return;
      if (f.ia.confiance < C.SEUIL_CONFIANCE) signalements.push('confiance basse');
      (f.ia.alertes || []).forEach(function (a) { signalements.push(C.LIBELLES_ALERTE[a] || a); });
      if (f.ia.incertains) signalements.push('proposition incertaine');
      if ((f.ia.ecarts || []).some(C._ecartCitation)) signalements.push('citation à vérifier');
      // Barème papier : le serveur ne recalcule plus de note, un autre écart est « à vérifier ».
      if ((f.ia.ecarts || []).some(function (x) { return !C._ecartCitation(x); })) signalements.push(C.estFichePapier(f) ? 'à vérifier' : 'note recalculée');
    });
    // TD : réponses que ni la comparaison automatique ni la pré-correction n'ont tranchées (correction à la main).
    if (c.type === 'td' && fiches.some(function (f) { return !f.ia && f.statut !== 'erreur_ia' && DevoirCorrectionTd.aDesPointsAVoir(f); })) {
      signalements.push('réponses à noter à la main');
    }
    signalements = signalements.filter(function (s, i) { return signalements.indexOf(s) === i; });
    if (!C._estRendue(c)) return { code: 'en_cours', libelle: 'copie en cours', classe: 'info', prioritaire: false, signalements: [], note: null };
    if (correction && correction.statut === 'validee') return { code: 'validee', libelle: 'validée', classe: 'ok', prioritaire: false, signalements: signalements, note: correction.note_finale, estimee: estimee };
    if (C._enFile(c)) return { code: 'en_file', libelle: pc.etat === 'en_lot' ? 'pré-correction économique en cours' : 'pré-correction en cours', classe: 'info', prioritaire: false, signalements: signalements, note: null, estimee: null };
    var notables = C._notables(c);
    var couvertes = notables.filter(function (a) { return fiches.some(function (f) { return f.id === a.id; }); }).length;
    if (!notables.length || couvertes < notables.length) {
      var attente = pc.etat === 'en_pause' ? { libelle: 'en attente : plafond du jour atteint, reprise demain', classe: 'avert' }
        : pc.etat === 'echec' ? { libelle: 'pré-correction interrompue — à relancer', classe: 'ko' }
        : { libelle: 'à pré-corriger', classe: 'info' };
      return { code: 'a_faire', libelle: attente.libelle, classe: attente.classe, prioritaire: false, signalements: signalements, note: null, estimee: null };
    }
    return {
      code: 'a_relire', libelle: erreurs ? 'erreur de pré-correction — à corriger à la main' : 'pré-corrigée, à relire', classe: erreurs ? 'ko' : 'avert',
      prioritaire: fiches.some(function (f) { return f.prioritaire && f.statut !== 'validee'; }), signalements: signalements, note: null, estimee: estimee, avant: avant
    };
  },

  // Ordre de relecture (§6) : copies à confiance basse ou avec alerte en premier, validées en dernier.
  _ordre: function () {
    var C = DevoirCorrection;
    var poids = function (c) {
      var e = C._etat(c);
      if (e.code === 'validee') return 3;
      if (e.code === 'en_cours') return 4;
      return e.prioritaire ? 0 : (e.code === 'a_relire' ? 1 : 2);
    };
    var tri = C._copies.slice().sort(function (a, b) { return poids(a) - poids(b) || (a.nom || '').localeCompare(b.nom || '', 'fr'); });
    // Entraînement : une copie par exercice et par étudiant, regroupées par étudiant ; la liste et
    // la navigation (précédente, suivante) suivent le même ordre.
    if (!C._parEtudiant()) return tri;
    return [].concat.apply([], C.grouperParEtudiant(tri).map(function (g) { return g.copies; }));
  },

  _parEtudiant: function () {
    var s = DevoirCorrection._session;
    return !!(s && s.type === 'entrainement');
  },

  // Pure (testée : scripts/test-devoir-correction.js). copies : déjà triées par priorité. Un groupe
  // par étudiant, dans l'ordre où il apparaît pour la première fois (l'étudiant qui a la copie la
  // plus prioritaire en tête) ; l'ordre de priorité est gardé à l'intérieur de chaque groupe.
  // etatDe (facultatif) : code d'état d'une copie, compté par groupe dans « etats ».
  grouperParEtudiant: function (copies, etatDe) {
    var groupes = [];
    var parCle = {};
    (copies || []).forEach(function (c) {
      var cle = c.etudiant_id ? String(c.etudiant_id) : 'nom:' + (c.nom || '');
      var g = parCle[cle];
      if (!g) {
        g = parCle[cle] = { cle: cle, etudiant_id: c.etudiant_id || null, nom: c.nom || '', copies: [], etats: {}, a_relire: 0, validees: 0 };
        groupes.push(g);
      }
      g.copies.push(c);
      if (!etatDe) return;
      var code = etatDe(c);
      g.etats[code] = (g.etats[code] || 0) + 1;
      if (code === 'a_relire') g.a_relire++;
      if (code === 'validee') g.validees++;
    });
    return groupes;
  },

  // En-tête repliable d'un groupe (entraînement) : nom, copies à relire, total, validées.
  _htmlGroupe: function (g, ouvert) {
    var e = DevoirCorrection._esc;
    var n = g.copies.length;
    var attente = (g.etats.a_faire || 0) + (g.etats.en_file || 0);
    var enCours = g.etats.en_cours || 0;
    return '<tr class="dc-groupe" data-groupe="' + e(g.cle) + '"><td colspan="6">' +
      '<button type="button" class="dc-groupe-bouton" data-groupe="' + e(g.cle) + '" aria-expanded="' + (ouvert ? 'true' : 'false') + '"' +
        ' onclick="DevoirCorrection._basculerGroupe(this.getAttribute(\'data-groupe\'))">' +
        '<span class="dc-groupe-chevron" aria-hidden="true">' + (ouvert ? '▾' : '▸') + '</span>' +
        '<span class="dc-groupe-nom">' + e(g.nom) + '</span>' +
        (g.a_relire
          ? '<span class="dv-etat dv-etat--avert dc-groupe-a-relire">' + g.a_relire + ' à relire</span>'
          : '<span class="dv-etat dv-etat--ok dc-groupe-a-relire">rien à relire</span>') +
        '<span class="dv-carte-meta">' + n + ' copie' + (n > 1 ? 's' : '') + ' · ' + g.validees + ' validée' + (g.validees > 1 ? 's' : '') +
          (attente ? ' · ' + attente + ' en attente de pré-correction' : '') +
          (enCours ? ' · ' + enCours + ' en cours' : '') + '</span>' +
      '</button></td></tr>';
  },

  _basculerGroupe: function (cle) {
    var C = DevoirCorrection;
    if (C._deplies[cle]) delete C._deplies[cle];
    else C._deplies[cle] = true;
    C._afficher();
    var bouton = Array.prototype.find.call(C._zone.querySelectorAll('.dc-groupe-bouton'), function (b) { return b.getAttribute('data-groupe') === cle; });
    if (bouton) bouton.focus();
  },

  _toutDeplier: function (ouvrir) {
    var C = DevoirCorrection;
    C._deplies = {};
    if (ouvrir) C.grouperParEtudiant(C._copies).forEach(function (g) { C._deplies[g.cle] = true; });
    C._afficher();
  },

  // ── Liste des copies ───────────────────────────────────────────────────────
  _htmlListe: function () {
    var C = DevoirCorrection;
    var e = C._esc;
    var copies = C._ordre();
    var aFaire = copies.filter(function (c) { return C._etat(c).code === 'a_faire'; });
    var validees = copies.filter(function (c) { return C._etat(c).code === 'validee'; });
    var sansDoute = C._estTd() ? C._sansDoute() : [];
    var validables = C._groupeTd() ? C._validables() : [];
    var aRelancer = C._aRelancer();
    var coutIa = C._session.ia_cout && C._session.ia_cout.appels > 0 ? C._session.ia_cout : null;
    var enFile = copies.filter(function (c) { return C._etat(c).code === 'en_file'; }).length;
    var enLot = copies.filter(function (c) { return C._etat(c).code === 'en_file' && ((C._prives[c.id] || {}).pre_correction || {}).etat === 'en_lot'; }).length;
    // Séance d'évaluation à pré-correction automatique : rien à lancer, le serveur s'en charge.
    var auto = !C._estTd() && C._session.pre_correction_auto === true;
    var avancement = enFile ? C.texteAvancement(enFile - enLot, enLot) : C._avancement;
    // groupe : la ligne appartient à un groupe d'étudiant (entraînement) ; masquee : groupe replié.
    var ligne = function (c, groupe, masquee) {
      var etat = C._etat(c);
      return '<tr class="ds-ligne' + (groupe ? ' dc-ligne-groupe' : '') + '" data-copie="' + e(c.id) + '"' + (masquee ? ' hidden' : '') + '>' +
        '<td class="dc-cel-nom">' + e(c.nom) + '</td>' +
        // Entraînement : une copie par exercice, son titre devant l'état.
        '<td data-label="Copie">' + (c.type === 'entrainement' ? (c.promo ? '<span class="dv-etat dv-etat--info">' + e(C.libelleExercice(c, null)) + '</span> ' : '') + '<strong>' + e(((c.attributions || [])[0] || {}).titre || '') + '</strong> · ' : '') + e(C.LIBELLES_COPIE[c.statut] || c.statut) + (c.changements_utilises ? ' <span class="dv-carte-meta">· ' + c.changements_utilises + ' sortie(s) de page</span>' : '') + '</td>' +
        '<td data-label="Correction"><span class="dv-etat dv-etat--' + etat.classe + '">' + e(etat.libelle) + '</span></td>' +
        // Note estimée : ce que donnerait la validation en l'état. Jamais une note finale.
        '<td class="dc-note-estimee" data-label="Note estimée">' + (etat.estimee == null ? '—' : '≈ ' + e(C._fr(etat.estimee)) + ' / 20') +
          (etat.avant != null && etat.estimee != null ? ' <span class="dv-carte-meta" title="Note estimée avant la dernière relance de la pré-correction">(avant : ' + e(C._fr(etat.avant)) + ')</span>' : '') + '</td>' +
        '<td class="dc-note" data-label="Note finale">' + (etat.note === null ? '—' : e(C._fr(etat.note)) + ' / 20') + '</td>' +
        '<td class="dv-carte-actions">' + (etat.code === 'en_cours' ? '' : '<button class="ap-save-btn" onclick="DevoirCorrection._relire(\'' + e(c.id) + '\')">Relire</button>') +
          (C._aCopiePdf(c) ? ' ' + C._htmlBoutonCopiePdf(c, null) : '') + '</td>' +
      '</tr>';
    };
    // Entraînement : un groupe repliable par étudiant (replié par défaut), copies à relire comptées.
    var groupes = C._parEtudiant() ? C.grouperParEtudiant(copies, function (c) { return C._etat(c).code; }) : null;
    var lignes = groupes
      ? groupes.map(function (g) {
          var ouvert = !!C._deplies[g.cle];
          return C._htmlGroupe(g, ouvert) + g.copies.map(function (c) { return ligne(c, true, !ouvert); }).join('');
        }).join('')
      : copies.map(function (c) { return ligne(c, false, false); }).join('');
    var nbDeplies = groupes ? groupes.filter(function (g) { return C._deplies[g.cle]; }).length : 0;
    return '<div class="ds-direct dc-liste-copies">' +
      '<div class="ds-entete"><div>' +
        '<button class="dv-btn-lien ds-retour" onclick="' + e(C._retour) + '">' + e(C._libelleRetour) + '</button>' +
        '<h3 class="dv-h3">Correction — ' + e(C._session.titre) + '</h3>' +
        '<p class="dv-aide">' + copies.length + ' copie(s) · ' + validees.length + ' validée(s). La pré-correction est une proposition : vous relisez, modifiez et validez chaque copie. Les étudiants ne voient ni note ni correction.' +
          (C._session.type === 'entrainement' ? ' Chaque exercice rendu part seul à la pré-correction.' : auto ? ' Pour ce devoir, elle part seule dès que toute la classe a rendu.' : '') + '</p>' +
        // Coût de l'IA de ce devoir (2026-12-18), relances comprises : estimation en euros.
        (coutIa ? '<p class="dv-aide" id="dc-cout-ia">Coût de la pré-correction pour ce devoir : <strong>≈ ' + e(DevoirOutils.euros(coutIa.cout_usd)) + '</strong> · ' + coutIa.appels + ' appel' + (coutIa.appels > 1 ? 's' : '') +
          ' (relances comprises ; estimation, la facture d\'Anthropic fait foi).</p>' : '') +
        // Choix faits sur le téléphone pas encore envoyés (DevoirCorrectionMobile, tenu à jour).
        (typeof DevoirCorrectionMobile !== 'undefined' ? DevoirCorrectionMobile.htmlFileListe() : '') +
        C._htmlVersionTelephone() +
      '</div></div>' +
      '<div class="dv-boutons">' +
        '<button class="ap-save-btn" id="dc-lancer" onclick="DevoirCorrection._lancer(false)"' + (aFaire.length && !C._enCours ? '' : ' disabled') + '>Lancer la pré-correction (' + aFaire.length + ' copie' + (aFaire.length > 1 ? 's' : '') + ')</button>' +
        '<button class="dv-btn-secondaire" id="dc-a-la-main" onclick="DevoirCorrection._lancer(true)"' + (aFaire.length && !C._enCours ? '' : ' disabled') + '>Corriger à la main</button>' +
        (C._estTd() ? '<button class="dv-btn-secondaire" id="dc-valider-sans-doute" onclick="DevoirCorrection._validerSansDoute()"' + (sansDoute.length && !C._enCours ? '' : ' disabled') +
          ' title="Copies dont aucune partie n\'a de réponse à voir, d\'erreur de pré-correction ni de doute signalé">Valider les copies sans point à voir (' + sansDoute.length + ')</button>' : '') +
        (C._groupeTd() ? '<button class="dv-btn-secondaire" id="dc-valider-tout" onclick="DevoirCorrection._validerTout()"' + (validables.length && !C._enCours ? '' : ' disabled') +
          ' title="Toutes les copies pré-corrigées et pas encore validées ; les copies en cours, non pré-corrigées ou en erreur de pré-correction ne sont pas touchées">Valider toutes les copies (' + validables.length + ')</button>' : '') +
        (C._estTd() ? '' : '<button class="dv-btn-secondaire" id="dc-relancer-consignes" onclick="DevoirCorrection._relancerConsignes()"' + (aRelancer.length && !C._enCours && !enFile ? '' : ' disabled') +
          ' title="Copies pré-corrigées pas encore validées : nouvelle pré-correction avec les consignes actuelles. Les copies ne changent pas ; l\'ancienne proposition reste dans chaque fiche ; les exercices validés ou modifiés à la main ne sont pas refaits.">Relancer avec les consignes actuelles (' + aRelancer.length + ')</button>') +
        '<span class="dv-aide" id="dc-avancement" aria-live="polite">' + e(avancement) + '</span>' +
      '</div>' +
      (groupes && groupes.length
        ? '<div class="dv-boutons dc-groupes-actions"><span class="dv-aide">' + groupes.length + ' étudiant' + (groupes.length > 1 ? 's' : '') + ' : cliquez sur un nom pour voir ses copies.</span>' +
            '<button class="dv-btn-lien" id="dc-tout-deplier" onclick="DevoirCorrection._toutDeplier(true)"' + (nbDeplies === groupes.length ? ' disabled' : '') + '>Tout déplier</button>' +
            '<button class="dv-btn-lien" id="dc-tout-replier" onclick="DevoirCorrection._toutDeplier(false)"' + (nbDeplies ? '' : ' disabled') + '>Tout replier</button></div>'
        : '') +
      (copies.length
        ? '<table class="dv-table ds-table dc-table"><thead><tr><th>Étudiant</th><th>Copie</th><th>Correction</th><th>Note estimée</th><th>Note finale</th><th></th></tr></thead><tbody>' + lignes + '</tbody></table>'
        : '<p class="dv-vide">Aucune copie dans cette session.</p>') +
    '</div>';
  },

  // Copies qu'une relance avec les consignes actuelles reprendrait : pré-corrigées, pas validées.
  _aRelancer: function () {
    var C = DevoirCorrection;
    return C._ordre().filter(function (c) { return C._etat(c).code === 'a_relire'; });
  },

  // « Relancer avec les consignes actuelles » (2026-12-18) : les copies repartent dans la file du
  // serveur avec forcer. Côté serveur (preCorrigerCopie) : copie jamais modifiée, proposition
  // précédente archivée dans la fiche (ia_precedentes), fiches validées ou modifiées à la main sautées,
  // fiches déjà faites avec ces consignes sautées ; la note estimée d'avant reste affichée.
  _relancerConsignes: async function () {
    var C = DevoirCorrection;
    var cibles = C._aRelancer();
    if (!cibles.length || C._enCours) return;
    var c = C._session.ia_cout;
    var faites = C._copies.filter(function (x) { return C._etat(x).code === 'a_relire' || C._etat(x).code === 'validee'; }).length;
    var estimation = c && c.appels > 0 && faites ? ' Coût estimé : environ ' + DevoirOutils.euros(c.cout_usd * cibles.length / faites) + '.' : '';
    if (!confirm('Relancer la pré-correction de ' + cibles.length + ' copie(s) avec les consignes actuelles ?\n\n' +
      'Les copies des étudiants ne changent pas. L\'ancienne proposition reste dans chaque fiche, et l\'ancienne note estimée reste affichée à côté de la nouvelle. ' +
      'Les exercices déjà validés ou modifiés à la main ne sont pas refaits.' + estimation + '\n\nVous pouvez fermer cette page.')) return;
    C._enCours = true;
    C._avancement = 'Envoi de ' + cibles.length + ' copie(s)…';
    C._majAvancement();
    try {
      var n = 0;
      for (var i = 0; i < cibles.length; i += 200) {
        var r = await DevoirFirebase.appeler('queuePreCorrection', { copie_ids: cibles.slice(i, i + 200).map(function (x) { return x.id; }), forcer: true });
        n += r.en_file || 0;
      }
      C._avancement = '';
      C._toast('Pré-correction relancée pour ' + n + ' copie(s). Vous pouvez fermer cette page.', 'success');
    } catch (err) {
      console.error('[DevoirCorrection] relance :', err);
      C._avancement = 'Relance non lancée : ' + (err.message || 'échec') + '.';
      C._toast(C._avancement, 'error');
    }
    C._enCours = false;
    C._afficher();
  },

  // Copie à rendre (DevoirCopiePdf, 2026-12-19, remplace le rapport du devoir) : une copie
  // validée d'évaluation ou d'entraînement, page imprimable à enregistrer en PDF et à rendre à
  // l'étudiant. Pas pour un TD (hors du barème papier).
  _aCopiePdf: function (c) {
    var C = DevoirCorrection;
    return !C._estTd() && !!c && c.type !== 'td' && C._etat(c).code === 'validee';
  },

  _htmlBoutonCopiePdf: function (c, id) {
    var e = DevoirCorrection._esc;
    return '<button class="dv-btn-secondaire dc-copie-pdf"' + (id ? ' id="' + id + '"' : '') + ' onclick="DevoirCorrection._copiePdf(\'' + e(c.id) + '\')"' +
      ' title="Copie corrigée de ' + e(c.nom) + ' : énoncé, réponses, barème et corrigé, à imprimer ou enregistrer en PDF">Copie à rendre (PDF)</button>';
  },

  // Appelée directement par le clic (sur iPhone, une fenêtre ouverte hors d'un geste est bloquée).
  _copiePdf: function (copieId) {
    var C = DevoirCorrection;
    var copie = C._copies.find(function (c) { return c.id === copieId; });
    if (!C._aCopiePdf(copie)) return;
    DevoirCopiePdf.ouvrir({
      session: C._session, classe: { nom: C._session.classe_nom || '' }, etudiant: { id: copie.etudiant_id, nom: copie.nom },
      copie: copie, prive: C._prives[copie.id] || {}, fiches: C._fichesDe(copie.id)
    });
  },

  // Pré-correction : les copies sont déposées dans la file d'attente du serveur, qui les traite
  // une à une ; la liste suit en direct et la page peut être fermée. « Corriger à la main »
  // (aucun appel au modèle) prépare les fiches tout de suite, copie par copie.
  _lancer: async function (aLaMain) {
    var C = DevoirCorrection;
    var cibles = C._ordre().filter(function (c) { return C._etat(c).code === 'a_faire'; });
    if (!cibles.length || C._enCours) return;
    var exercices = cibles.reduce(function (n, c) { return n + C._notables(c).length; }, 0);
    if (!aLaMain && !confirm('Lancer la pré-correction pour ' + cibles.length + ' copie(s), soit au plus ' + exercices + ' exercice(s) ?\n\nElle se poursuit même si vous fermez cette page.')) return;
    C._enCours = true;
    if (!aLaMain) {
      C._avancement = 'Envoi de ' + cibles.length + ' copie(s)…';
      C._majAvancement();
      try {
        var f = await DevoirFirebase.appeler('queuePreCorrection', { copie_ids: cibles.map(function (c) { return c.id; }) });
        C._avancement = '';
        C._toast('Pré-correction lancée pour ' + f.en_file + ' copie(s). Vous pouvez fermer cette page.', 'success');
      } catch (err) {
        console.error('[DevoirCorrection] queuePreCorrection :', err);
        C._avancement = 'Pré-correction non lancée : ' + (err.message || 'échec') + '.';
        C._toast(C._avancement, 'error');
      }
      C._enCours = false;
      C._afficher();
      return;
    }
    var bilan = { corrigees: 0, erreurs: 0, echecs: 0 };
    for (var i = 0; i < cibles.length; i++) {
      C._avancement = (aLaMain ? 'Préparation' : 'Pré-correction') + ' : copie ' + (i + 1) + ' / ' + cibles.length + ' (' + cibles[i].nom + ')…';
      C._majAvancement();
      try {
        var r = await DevoirFirebase.appeler('runPreCorrection', { copie_id: cibles[i].id, sans_ia: !!aLaMain });
        bilan.corrigees += (r.corrigees || 0) + (r.preparees || 0);
        bilan.erreurs += r.erreurs || 0;
      } catch (err) {
        console.error('[DevoirCorrection] runPreCorrection :', err);
        bilan.echecs++;
        C._avancement = 'Copie de ' + cibles[i].nom + ' : ' + (err.message || 'échec') + '.';
        if (/resource-exhausted|failed-precondition|unauthenticated|permission-denied/.test(err.code || '')) break;   // inutile d'insister
      }
    }
    C._enCours = false;
    await C._chargerPrives();
    C._avancement = aLaMain
      ? bilan.corrigees + ' fiche(s) prête(s) à remplir.'
      : bilan.corrigees + ' exercice(s) pré-corrigé(s)' + (bilan.erreurs ? ', ' + bilan.erreurs + ' en erreur (à corriger à la main)' : '') + (bilan.echecs ? ', ' + bilan.echecs + ' copie(s) en échec : ' + C._avancement : '') + '.';
    C._toast(C._avancement, bilan.erreurs || bilan.echecs ? 'error' : 'success');
    C._afficher();
  },

  _majAvancement: function () {
    var z = document.getElementById('dc-avancement');
    if (z) z.textContent = DevoirCorrection._avancement;
    ['dc-lancer', 'dc-a-la-main', 'dc-valider-sans-doute', 'dc-valider-tout'].forEach(function (id) { var b = document.getElementById(id); if (b) b.disabled = true; });
  },

  // ── Relecture d'une copie ────────────────────────────────────────────────────
  _relire: async function (copieId) {
    var C = DevoirCorrection;
    // Seules les fiches réellement changées comptent (une valeur retapée à l'identique ne retient pas).
    if (C._fichesVraimentModifiees().length && !confirm('Des modifications ne sont pas enregistrées. Les abandonner ?')) return;
    // Téléphone : pendant le chargement de la copie suivante, l'ancien récap ne valide rien.
    if (typeof DevoirCorrectionMobile !== 'undefined') DevoirCorrectionMobile.marquerChangement();
    C._modifie = {};
    C._copieId = copieId;
    C._apresValidation = false;
    // Entraînement : le groupe de l'étudiant reste déplié au retour à la liste.
    var copie = copieId && C._parEtudiant() ? C._copies.find(function (c) { return c.id === copieId; }) : null;
    if (copie) C._deplies[C.grouperParEtudiant([copie])[0].cle] = true;
    if (copieId && !C._prives[copieId]) {
      try { var p = await DevoirStore.lirePrive(copieId); if (p) C._prives[copieId] = p; } catch (err) { console.error(err); }
    }
    C._afficher();
    if (C._telephone()) DevoirCorrectionMobile.allerEnHaut();
    else window.scrollTo(0, 0);
  },

  _htmlCopie: function () {
    var C = DevoirCorrection;
    var e = C._esc;
    var copie = C._copies.find(function (c) { return c.id === C._copieId; });
    if (!copie) return '<p class="dv-vide">Copie introuvable.</p>';
    var prive = C._prives[copie.id] || {};
    var etat = C._etat(copie);
    var ordre = C._ordre().filter(function (c) { return C._etat(c).code !== 'en_cours'; });
    var rang = ordre.findIndex(function (c) { return c.id === copie.id; });
    var precedente = ordre[rang - 1];
    var suivante = ordre[rang + 1];
    var attributions = (copie.attributions || []).slice().sort(function (a, b) { return a.rang - b.rang || (a.statut === 'invalidee' ? -1 : 1); });
    var fiches = C._fichesDe(copie.id);
    var cartes = attributions.map(function (a) {
      return C._htmlExercice(copie, a, (prive.attributions || {})[a.id] || {}, fiches.find(function (f) { return f.id === a.id; }));
    }).join('');
    // Copie suivante encore à corriger (pré-corrigée, pas validée), proposée une fois celle-ci validée.
    var prochaine = etat.code === 'validee' ? C._prochaine(copie.id) : null;
    var pied;
    if (etat.code === 'en_file') {
      pied = (prive.pre_correction || {}).etat === 'en_lot'
        ? '<p class="dv-vide">Pré-correction économique en cours : prête en général en moins d\'une heure, au pire le lendemain. Elle s\'affichera ici dès qu\'elle sera prête.</p>'
        : '<p class="dv-vide">La pré-correction de cette copie est en cours : elle s\'affichera ici dès qu\'elle sera prête.</p>';
    } else if (etat.code === 'validee') {
      var restantes = C._copies.filter(function (c) { return c.id !== copie.id && C._etat(c).code === 'a_relire'; }).length;
      var sansFiche = C._copies.filter(function (c) { var k = C._etat(c).code; return k === 'a_faire' || k === 'en_file'; }).length;
      pied = '<div class="dc-validee" id="dc-note-finale">Copie validée — note finale : <strong>' + e(C._fr(etat.note)) + ' / 20</strong>' +
        '<span class="dv-aide">Modifier une fiche annule la validation : il faudra valider de nouveau.</span></div>' +
        (C._aCopiePdf(copie) ? '<div class="dv-boutons">' + C._htmlBoutonCopiePdf(copie, 'dc-copie-pdf') + '</div>' : '') +
        (prochaine
          ? '<div class="dv-boutons dv-boutons--fin"><button class="ap-save-btn" id="dc-prochaine" onclick="DevoirCorrection._relire(\'' + e(prochaine.id) + '\')">Copie suivante à corriger : ' + e(prochaine.nom) + ' →</button>' +
            '<span class="dv-aide">' + restantes + ' copie' + (restantes > 1 ? 's' : '') + ' pré-corrigée' + (restantes > 1 ? 's' : '') + ' encore à valider.</span></div>'
          : '<div class="dv-boutons dv-boutons--fin"><span class="dv-aide" id="dc-plus-rien">Toutes les copies pré-corrigées sont validées.' +
            (sansFiche ? ' ' + sansFiche + ' copie' + (sansFiche > 1 ? 's' : '') + ' n\'' + (sansFiche > 1 ? 'ont' : 'a') + ' pas encore de pré-correction : voir la liste.' : '') + '</span>' +
            '<button class="dv-btn-secondaire" onclick="DevoirCorrection._relire(null)">← Liste des copies</button></div>');
    } else if (etat.code === 'a_faire') {
      pied = '<p class="dv-vide">Cette copie n\'a pas encore de fiche de correction : revenez à la liste pour lancer la pré-correction (automatique ou à la main).</p>';
    } else {
      // TD corrigé à la main : les réponses encore à juger peuvent repasser en pré-correction.
      var aReprendre = copie.type === 'td' ? fiches.filter(DevoirCorrectionTd.aReprendre).length : 0;
      pied = (aReprendre ? '<div class="dv-boutons"><button class="dv-btn-secondaire" id="dc-relancer-reste" onclick="DevoirCorrectionTd.preCorrigerReste(\'' + e(copie.id) + '\')">Pré-corriger ce qui reste</button>' +
          '<span class="dv-aide">' + aReprendre + ' partie' + (aReprendre > 1 ? 's' : '') + ' sans proposition ; vos parties modifiées ne sont pas touchées.</span></div>' : '') +
        '<div class="dv-boutons dv-boutons--fin"><button class="ap-save-btn" id="dc-valider" onclick="DevoirCorrection._valider()" title="Ctrl+Entrée" aria-keyshortcuts="Control+Enter"' + (C._validation ? ' disabled' : '') + '>Valider la copie</button>' +
        '<span class="dv-aide">Enregistre vos modifications, puis calcule la note finale sur 20 (arrondie au demi-point).</span></div>';
    }
    return '<div class="ds-direct dc-copie">' +
      '<div class="dc-nav">' +
        '<button class="dv-btn-lien ds-retour" onclick="DevoirCorrection._relire(null)">← Liste des copies</button>' +
        C._htmlVersionTelephone() +
        '<span class="dc-nav-fleches">' +
          '<button class="dv-btn-secondaire" id="dc-precedente"' + (precedente ? ' onclick="DevoirCorrection._relire(\'' + e(precedente.id) + '\')"' : ' disabled') + ' title="Alt+←" aria-keyshortcuts="Alt+ArrowLeft">← Précédente</button>' +
          '<span class="dv-aide">' + (rang + 1) + ' / ' + ordre.length + '</span>' +
          '<button class="dv-btn-secondaire" id="dc-suivante"' + (suivante ? ' onclick="DevoirCorrection._relire(\'' + e(suivante.id) + '\')"' : ' disabled') + ' title="Alt+→" aria-keyshortcuts="Alt+ArrowRight">Suivante →</button>' +
        '</span>' +
      '</div>' +
      '<h3 class="dv-h3">' + e(copie.nom) + ' <span class="dv-etat dv-etat--' + etat.classe + '">' + e(etat.libelle) + '</span></h3>' +
      '<p class="dv-aide">Copie ' + e(C.LIBELLES_COPIE[copie.statut] || copie.statut) +
        (copie.changements_utilises ? ' · ' + copie.changements_utilises + ' sortie(s) de page comptée(s)' : '') +
        (copie.collages_bloques ? ' · ' + copie.collages_bloques + ' collage(s) bloqué(s)' : '') + '</p>' +
      cartes + pied +
      // Navigation et validation toujours à portée : barre fixe sous le pouce sur téléphone, collée
      // au bas de l'écran sur ordinateur avec le rappel des raccourcis clavier (2026-12-15).
      '<div class="dc-barre-mobile">' +
        '<button class="dv-btn-secondaire dc-barre-precedente"' + (precedente ? ' onclick="DevoirCorrection._relire(\'' + e(precedente.id) + '\')"' : ' disabled') + ' aria-label="Copie précédente" title="Copie précédente (Alt+←)" aria-keyshortcuts="Alt+ArrowLeft">←</button>' +
        (etat.code === 'a_relire'
          ? '<button class="ap-save-btn dc-barre-valider" onclick="DevoirCorrection._valider()" title="Valider la copie (Ctrl+Entrée)" aria-keyshortcuts="Control+Enter"' + (C._validation ? ' disabled' : '') + '>Valider la copie</button>'
          : '<span class="dc-barre-etat">' + (etat.code === 'validee' ? 'Validée : ' + e(C._fr(etat.note)) + ' / 20' : e(etat.libelle)) + '</span>' +
            (prochaine ? '<button class="ap-save-btn dc-barre-prochaine" onclick="DevoirCorrection._relire(\'' + e(prochaine.id) + '\')" aria-label="Copie suivante à corriger : ' + e(prochaine.nom) + '">Suivante à corriger</button>' : '')) +
        '<button class="dv-btn-secondaire dc-barre-suivante"' + (suivante ? ' onclick="DevoirCorrection._relire(\'' + e(suivante.id) + '\')"' : ' disabled') + ' aria-label="Copie suivante" title="Copie suivante (Alt+→)" aria-keyshortcuts="Alt+ArrowRight">→</button>' +
        '<span class="dc-barre-raccourcis"><kbd>Ctrl</kbd>+<kbd>Entrée</kbd> valider · <kbd>Alt</kbd>+<kbd>←</kbd> / <kbd>Alt</kbd>+<kbd>→</kbd> copie précédente, suivante</span>' +
      '</div>' +
    '</div>';
  },

  _htmlExercice: function (copie, a, pa, fiche) {
    var C = DevoirCorrection;
    var e = C._esc;
    if (copie.type === 'td') return DevoirCorrectionTd.htmlCarte(copie, a, pa, fiche);
    var reponses = ((copie.reponses || {})[a.id] || {}).blocs || {};
    var corrige = pa.corrige || {};
    var marque = C.LIBELLES_ATTRIBUTION[a.statut];
    // Passages cités par la pré-correction : surlignés dans les blocs longs (rédaction).
    var extraits = fiche && fiche.ia ? (fiche.ia.criteres || []).map(function (c) { return c.extrait_reponse; }) : [];
    var elements = corrige.elements || [];
    // Choix des données (2026-12-16) : surlignages envoyés avec la copie, replacés sur l'énoncé
    // (mêmes indices de mots que la page de l'étudiant, _marquerSurlignages après KaTeX).
    var surligne = C.surlignageDe(copie, a, pa);
    // Barème papier : un élément vaut 1 point, les points d'origine du corrigé ne sont plus montrés.
    var papier = !!fiche && C.estFichePapier(fiche);
    var gauche =
      '<div class="dc-colonne">' +
        '<div class="dc-colonne-titre">Réponse de l\'étudiant</div>' +
        // Énoncé rédigé par l'enseignant (HTML et formules), comme dans la banque : non échappé.
        '<div class="dv-enonce' + (surligne && surligne.indices.length ? ' dc-enonce-surligne" data-surligne="' + e(JSON.stringify(surligne.indices)) : '') + '">' + a.enonce + '</div>' +
        (surligne ? C._htmlPassages(surligne) : '') +
        (a.blocs || []).map(function (b) {
          var texte = reponses[b.id] || '';
          return '<div class="dc-bloc' + (b.long ? ' dc-bloc--long' : '') + '"><div class="dc-bloc-label">' + e(b.label) + '</div>' +
            '<div class="dc-bloc-texte' + (texte.trim() ? '' : ' dc-bloc-texte--vide') + '">' +
              (texte.trim() ? C._htmlReponse(b, texte, extraits) : 'bloc laissé vide') + '</div></div>';
        }).join('') +
        (extraits.some(function (x) { return x; }) && (a.blocs || []).some(function (b) { return b.long; })
          ? '<p class="dv-aide dc-legende"><mark class="dc-cite">Surligné</mark> : passages cités pour justifier la note proposée.</p>' : '') +
        '<details class="dv-details dc-corrige"' + (fiche && fiche.statut !== 'validee' && !C._mobile() ? ' open' : '') + '><summary>Corrigé de référence (variante de cet étudiant)</summary>' +
          (corrige.resultat ? '<div class="dv-resultat">Résultat attendu : <strong>' + e(corrige.resultat) + ' = ' + e(corrige.valeur_affichee) + (corrige.unite ? ' ' + e(corrige.unite) : '') + '</strong></div>' : '') +
          ((corrige.etapes || []).length ? '<ol class="dv-etapes">' + corrige.etapes.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' : '') +
          (elements.length ? '<div class="dc-sous-titre">Éléments de réponse attendus</div><ul class="dc-liste dc-elements">' + elements.map(function (el) {
            // Texte du corrigé (rédigé par l'enseignant, formules comprises) : non échappé, comme les étapes.
            return '<li><strong>' + e(el.label) + '</strong> ' + (papier ? '' : '<span class="dv-carte-meta">(' + e(C._fr(el.points)) + ' pts)</span> ') + '— ' + el.attendu + '</li>';
          }).join('') + '</ul>' : '') +
          (corrige.reponse_modele ? '<div class="dc-sous-titre">Réponse rédigée du corrigé</div><p class="dc-modele">' + corrige.reponse_modele + '</p>' : '') +
        '</details>' +
      '</div>';
    // Barème papier : date de la fiche telle qu'affichée (vue_le de saveCorrection, conflit signalé).
    var vue = papier ? C.vueLe(fiche, C._majLe[fiche.id]) : null;
    return '<article class="dc-exercice' + (marque ? ' dc-exercice--ecarte' : '') + '" data-att="' + e(a.id) + '"' + (vue ? ' data-vue-le="' + vue + '"' : '') + '>' +
      // Entraînement : numéro fixe de l'exercice dans la liste (celui du tableau des notes).
      // Questions de cours (2026-12-12) : onglet en tête, 1 point par question (barème papier).
      '<div class="dc-exercice-titre">' + (a.cours
        ? e(a.titre) + ' <span class="dv-etat dv-etat--ok">' + e(DevoirEngine.COURS.points) + ' points, 1 par question</span>'
        : e(C.libelleExercice(copie, a)) + ' — ' + e(a.titre)) +
        (marque ? ' <span class="dv-etat dv-etat--avert">' + e(marque) + (a.motif ? ' : ' + e(a.motif) : '') + '</span>' : '') + '</div>' +
      '<div class="dc-grille">' + gauche + '<div class="dc-colonne">' + C._htmlFiche(a, fiche, pa, C._texteCopie(reponses)) + '</div></div>' +
    '</article>';
  },

  // En-tête d'une proposition de l'IA (évaluation et partie de TD) : note proposée, confiance,
  // signaux (confiance basse, alertes, réponses incertaines) puis écarts relevés par le serveur.
  // o : { intitule (« Proposition »…), unite (« critère » | « réponse »), titreEcarts }.
  _htmlSignauxIa: function (ia, o) {
    var C = DevoirCorrection;
    var e = C._esc;
    var signaux = [];
    if (ia.confiance < C.SEUIL_CONFIANCE) signaux.push('confiance basse');
    (ia.alertes || []).forEach(function (x) { signaux.push(C.LIBELLES_ALERTE[x] || x); });
    if (ia.incertains) signaux.push(ia.incertains + ' ' + o.unite + (ia.incertains > 1 ? 's' : '') + ' où la proposition est incertaine');
    // o.sansNote : proposition notée sur un autre barème (fiche convertie au barème papier).
    // o.total : texte de la note proposée déjà formé (barème papier, dossier ramené sur 6).
    var note = o.total || C._fr(ia.note_proposee) + ' / ' + C._fr(ia.note_max);
    return '<div class="dc-prop-meta">' + o.intitule + (o.sansNote ? '' : ' : <strong>' + e(note) + '</strong>') + ' · confiance ' + Math.round(ia.confiance * 100) + ' %' +
      (signaux.length ? ' · ' + signaux.map(function (s) { return '<span class="dv-etat dv-etat--avert">' + e(s) + '</span>'; }).join(' ') : '') +
      '</div>' +
      ((ia.ecarts || []).length ? '<div class="dv-msg dv-msg--avert"><strong>' + o.titreEcarts + '</strong><ul>' + ia.ecarts.map(function (x) { return '<li>' + e(x) + '</li>'; }).join('') + '</ul></div>' : '');
  },

  _htmlFiche: function (a, fiche, pa, texteCopie) {
    var C = DevoirCorrection;
    var e = C._esc;
    if (!fiche) return '<div class="dc-colonne-titre">Correction</div><p class="dv-vide">Pas encore de fiche pour cet exercice.</p>';
    var ia = fiche.ia;
    var papier = C.estFichePapier(fiche);
    var entete = '';
    if (fiche.statut === 'erreur_ia') {
      entete = '<div class="dv-msg dv-msg--erreur"><strong>Erreur de pré-correction</strong> — ' + e(fiche.erreur_ia) + ' Cet exercice est à corriger à la main.</div>';
    } else if (fiche.statut === 'non_notee') {
      entete = '<div class="dv-msg dv-msg--avert">Exercice non pré-corrigé (écarté pendant l\'épreuve). À vous de décider s\'il compte dans la note.</div>';
    } else if (ia) {
      // Barème papier : la proposition d'une fiche convertie est notée sur l'ancien barème (sa note
      // n'est pas montrée) ; les écarts du serveur ne recalculent plus de note.
      var autreBareme = papier && !!fiche.finale && ia.note_max !== fiche.finale.note_max;
      entete = C._htmlSignauxIa(ia, {
        intitule: autreBareme ? 'Proposition (ancien barème)' : 'Proposition',
        sansNote: autreBareme,
        // Dossier papier : « 15,5 / 21 → 4,4 / 6 », comme le total de l'exercice.
        total: papier && !autreBareme ? C.totalPapier(ia.note_proposee, ia.note_max, C._plafond(fiche, pa)) : null,
        unite: 'critère',
        titreEcarts: (ia.ecarts || []).every(C._ecartCitation) ? 'Citations à vérifier' : papier ? 'À vérifier' : 'Note recalculée par le serveur'
      });
    } else {
      entete = '<div class="dc-prop-meta">Correction à la main (sans proposition).</div>';
    }
    // Propositions précédentes (relance avec d'autres consignes, 2026-12-18) : pour comparer.
    var precedentes = (fiche.ia_precedentes || []).filter(function (x) { return x && (x.note != null || x.erreur_ia); });
    if (precedentes.length && fiche.statut !== 'non_notee') {
      entete += '<div class="dc-prop-meta dc-prop-precedente">Proposition précédente : ' + precedentes.map(function (x) {
        return x.note != null ? '<strong>' + e(C._fr(x.note)) + ' / ' + e(C._fr(x.note_max)) + '</strong>' : 'erreur de pré-correction';
      }).join(' · ') + ' <span class="dv-carte-meta">(avant la relance, autres consignes)</span></div>';
    }
    // Fiche sans « finale » (document incomplet) : signalée, sans rien à saisir ni à enregistrer,
    // plutôt qu'un écran de relecture qui ne s'affiche plus.
    if (!fiche.finale || !Array.isArray(fiche.finale.criteres)) return C._htmlFicheIncomplete(fiche, entete);
    if (papier) return C._htmlFichePapier(fiche, pa, texteCopie, entete);
    var finale = fiche.finale;
    // Texte attendu de chaque élément (question rédigée), pris dans la partie privée de la copie.
    var attendus = {};
    // Choix des données (2026-12-16) : critère jugé sur les passages surlignés de l'énoncé.
    var donnees = {};
    (((pa || {}).bareme) || []).forEach(function (b) {
      if (b.nature === 'element') attendus[b.id] = b.attendu;
      if (b.surlignage === true) donnees[b.id] = true;
    });
    var criteres = finale.criteres.map(function (c) {
      var p = ia ? ia.criteres.find(function (x) { return x.critere_id === c.critere_id; }) : null;
      var element = c.nature === 'element' || attendus[c.critere_id] !== undefined;
      var surligne = c.surlignage === true || donnees[c.critere_id] === true;
      return '<div class="dc-critere' + (element ? ' dc-critere--element' : '') + (surligne ? ' dc-critere--donnees' : '') + (p && p.incertain ? ' dc-critere--incertain' : '') + '" data-critere="' + e(c.critere_id) + '">' +
        '<label class="dc-critere-label" for="dc-' + e(fiche.id) + '-' + e(c.critere_id) + '">' +
          (surligne ? '<span class="dc-puce-element dc-puce-donnees">Données surlignées</span> ' : element ? '<span class="dc-puce-element">Élément attendu</span> ' : '') + e(c.label) + '</label>' +
        '<span class="dc-critere-points">' +
          '<button type="button" class="dc-pas" aria-label="Retirer un demi-point" onclick="DevoirCorrection._pas(this, -0.5)">−</button>' +
          '<input class="dv-input dc-points" id="dc-' + e(fiche.id) + '-' + e(c.critere_id) + '" type="number" inputmode="decimal" min="0" max="' + e(c.points_max) + '" step="0.5" value="' + e(c.points_obtenus) + '" data-critere="' + e(c.critere_id) + '" oninput="DevoirCorrection._touche(\'' + e(fiche.id) + '\')" />' +
          '<button type="button" class="dc-pas" aria-label="Ajouter un demi-point" onclick="DevoirCorrection._pas(this, 0.5)">+</button>' +
          ' / ' + e(c.points_max) + '</span>' +
        // Texte du corrigé : non échappé (HTML et formules de l'enseignant), comme les étapes.
        (attendus[c.critere_id] ? '<span class="dc-critere-attendu">Attendu : ' + attendus[c.critere_id] + '</span>' : '') +
        (p ? '<span class="dc-critere-prop">Proposé : ' + e(C._fr(p.points_obtenus)) + ' (' + e(p.statut) + ')' +
          (p.incertain ? ' <span class="dv-etat dv-etat--avert dc-incertain">incertain</span>' : '') + ' — ' + e(p.justification) +
          (p.extrait_reponse ? '<span class="dc-citation">' + (surligne ? 'Passages surlignés cités' : 'Passage cité') + ' : « ' + C._htmlCitation(p.extrait_reponse, texteCopie) + ' »</span>'
            : (surligne ? '<span class="dc-citation dc-citation--vide">Aucun passage surligné cité.</span>'
              : element ? '<span class="dc-citation dc-citation--vide">Aucun passage de la copie cité pour cet élément.</span>' : '')) +
          '</span>' : '') +
      '</div>';
    }).join('');
    var etapes = ia && (ia.etapes || []).length ? '<div class="dc-sous-titre">Démarche du technicien relevée</div><ul class="dc-liste dc-demarche">' + ia.etapes.map(function (x) {
      var lib = { validee: 'faite', erreur: 'en erreur', absente: 'absente' }[x.statut] || x.statut;
      return '<li data-etape="' + e(x.libelle) + '"><span class="dv-etat dv-etat--' + (x.statut === 'validee' ? 'ok' : x.statut === 'erreur' ? 'ko' : 'avert') + '">' + e(lib) + '</span> <strong>' + e(x.libelle) + '</strong>' + (x.commentaire ? ' — ' + e(x.commentaire) : '') + '</li>';
    }).join('') + '</ul>' : '';
    // Écarts entre la copie et le corrigé, critère par critère (pré-correction, depuis le
    // 2026-12-10) : « dans la copie », « attendu », « ce qui manque ». Pour l'enseignant seul.
    var ecartsCorrige = ia && (ia.ecarts_corrige || []).length ? '<div class="dc-sous-titre">Écarts avec le corrigé</div><ul class="dc-liste dc-ecarts-corrige">' + ia.ecarts_corrige.map(function (x) {
      return '<li class="dc-ecart" data-critere="' + e(x.critere_id) + '"><strong>' + e(x.label || x.critere_id) + '</strong>' +
        '<span class="dc-ecart-ligne"><span class="dc-ecart-cle">Dans la copie</span> ' + e(x.dans_la_copie) + '</span>' +
        '<span class="dc-ecart-ligne"><span class="dc-ecart-cle">Attendu</span> ' + e(x.attendu) + '</span>' +
        '<span class="dc-ecart-ligne dc-ecart-ligne--manque"><span class="dc-ecart-cle">Manque</span> ' + e(x.manque) + '</span></li>';
    }).join('') + '</ul>' : '';
    var erreurs = ia && (ia.erreurs || []).length ? '<div class="dc-sous-titre">Erreurs relevées</div><ul class="dc-liste">' + ia.erreurs.map(function (x) {
      return '<li><strong>' + e(x.etiquette) + '</strong> (' + e(x.gravite) + (x.propagee ? ', propagée' : '') + ') — ' + e(x.description) + (x.extrait_reponse ? ' <span class="dv-carte-meta">« ' + C._htmlCitation(x.extrait_reponse, texteCopie) + ' »</span>' : '') + '</li>';
    }).join('') + '</ul>' : '';
    var axes = C._texteAxes(finale.axes_progression);
    return '<div class="dc-colonne-titre">Correction' + ((fiche.modifications || []).length ? ' <span class="dv-etat dv-etat--info">modifiée par vous</span>' : '') +
        (fiche.statut === 'validee' ? ' <span class="dv-etat dv-etat--ok">validée</span>' : '') + '</div>' +
      entete + criteres +
      '<div class="dc-total">Note de l\'exercice : <strong id="dc-total-' + e(fiche.id) + '">' + e(C._fr(finale.note || 0)) + '</strong> / ' + e(C._fr(finale.note_max || 0)) + '</div>' +
      ecartsCorrige + etapes + erreurs +
      '<label class="dv-label">Commentaire pour l\'étudiant<textarea class="dv-textarea dc-commentaire" rows="3" oninput="DevoirCorrection._touche(\'' + e(fiche.id) + '\')">' + e(finale.commentaire_pour_etudiant) + '</textarea></label>' +
      '<label class="dv-label">Axes de progression (un par ligne, « axe : action concrète »)<textarea class="dv-textarea dc-axes" rows="2" oninput="DevoirCorrection._touche(\'' + e(fiche.id) + '\')">' + e(axes) + '</textarea></label>' +
      (ia && ia.note_pour_enseignant ? '<p class="dv-aide"><strong>Remarque pour vous :</strong> ' + e(ia.note_pour_enseignant) + '</p>' : '') +
      '<label class="ap-toggle-row"><span>Compter cet exercice dans la note finale</span><input type="checkbox" class="dc-compte"' + (fiche.compte_dans_note ? ' checked' : '') + ' onchange="DevoirCorrection._touche(\'' + e(fiche.id) + '\')" /></label>' +
      '<div class="dv-boutons"><button class="dv-btn-secondaire dc-enregistrer" onclick="DevoirCorrection._enregistrer(\'' + e(fiche.id) + '\', true)">Enregistrer mes modifications</button>' +
        '<span class="dv-aide dc-etat-fiche" aria-live="polite"></span></div>';
  },

  // Fiche enregistrée sans « finale » (évaluation ou TD) : message, ni points ni enregistrement.
  _htmlFicheIncomplete: function (fiche, entete) {
    return '<div class="dc-colonne-titre">Correction</div>' + (entete || '') +
      '<div class="dv-msg dv-msg--erreur dc-fiche-incomplete"><strong>Fiche de correction incomplète</strong> — aucune note n\'y est enregistrée, elle ne peut pas être modifiée ici. ' +
        'Revenez à la liste des copies et relancez la pré-correction de cette copie, ou corrigez-la à la main.</div>';
  },

  // ── Barème papier (2026-12-19) : un choix par critère, plus de saisie de points ───────────
  // Spec : docs/superpowers/specs/2026-12-18-correction-telephone-bareme-papier-design.md §5, §6.4.
  // Fiches d'évaluation et d'entraînement pré-corrigées (ou converties) depuis le 2026-12-19 ; les
  // fiches de TD et les anciennes fiches non converties gardent la saisie en points.
  LIBELLES_CHOIX: { valide: 'Oui', partiel: 'Partielle', invalide: 'Non', absent: 'Non', tout: 'Tout', trois_quarts: '¾', moitie: '½', zero: '0' },
  // Boutons du sélecteur, par échelle (DevoirEngine.ECHELLES) ; « absent » s'affiche sur « Non ».
  OPTIONS_CHOIX: { oui_non: ['valide', 'partiel', 'invalide'], paliers: ['tout', 'trois_quarts', 'moitie', 'zero'] },
  // Couleur du bouton coché : réussi, partiel, manqué.
  CLASSES_CHOIX: { valide: 'ok', tout: 'ok', partiel: 'part', trois_quarts: 'part', moitie: 'part', invalide: 'ko', absent: 'ko', zero: 'ko' },

  // Pure (testée) : libellé d'un choix ; chaîne vide pour un choix vide ou inconnu.
  libelleChoix: function (choix) {
    var L = DevoirCorrection.LIBELLES_CHOIX;
    return typeof choix === 'string' && Object.prototype.hasOwnProperty.call(L, choix) ? L[choix] : '';
  },

  // Pure : fiche au barème papier, même règle que le serveur (fichePapier, functions/src/correction.ts).
  estFichePapier: function (fiche) {
    return !!fiche && fiche.bareme_papier === true;
  },

  // Plafond d'une fiche papier (dossier : 6), comme le serveur et la copie à rendre ; null sinon.
  _plafond: function (fiche, pa) {
    var p = fiche && fiche.plafond > 0 ? fiche.plafond : fiche && fiche.finale && fiche.finale.plafond > 0 ? fiche.finale.plafond : pa && pa.plafond > 0 ? pa.plafond : null;
    return p || null;
  },

  // Pure (testée) : date (ms) de la fiche telle que l'enseignant la voit, envoyée en vue_le à
  // saveCorrection ; majLe (réponse du dernier enregistrement) la remplace si elle est plus récente,
  // pour que deux enregistrements à la suite ne se signalent pas l'un l'autre comme un conflit.
  vueLe: function (fiche, majLe) {
    var m = Math.max(DevoirOutils.ms(fiche && fiche.updated_at), typeof majLe === 'number' ? majLe : 0);
    return m > 0 ? m : null;
  },

  // Total d'un exercice, le même que la copie à rendre : « 4 / 5 » ; dossier : « 15,5 / 21 → 4,4 / 6 ».
  totalPapier: function (note, max, plafond) {
    var finale = { note: note, note_max: max };
    if (typeof DevoirCopiePdf !== 'undefined') return DevoirCopiePdf.total(finale, plafond);
    return DevoirCorrection._fr(note) + ' / ' + DevoirCorrection._fr(max);
  },

  _pointsChoix: function (choix, c) {
    try { return DevoirEngine.pointsDuChoix(choix, { points: c.points_max, echelle: c.echelle }); } catch (err) { return 0; }
  },

  // Fiche papier : par critère, libellé et points, « Il a voulu dire » (proposition), « Attendu »
  // (barème figé de la partie privée), sélecteur pré-réglé, « pourquoi » replié (justification et
  // passage cité). Plus d'écarts avec le corrigé, de démarche, de commentaire, d'axes ni de remarque :
  // la pré-correction ne les produit plus. Erreurs de la réponse en tête (liste courte, 2026-12-19.2).
  _htmlFichePapier: function (fiche, pa, texteCopie, entete) {
    var C = DevoirCorrection;
    var e = C._esc;
    var ia = fiche.ia;
    var finale = fiche.finale;
    var attendus = {};
    var donnees = {};
    (((pa || {}).bareme) || []).forEach(function (b) {
      if (!b) return;
      if (b.attendu) attendus[b.id] = b.attendu;
      if (b.surlignage === true) donnees[b.id] = true;
    });
    var criteres = finale.criteres.map(function (c) {
      // Proposition du critère : absente d'une fiche convertie dont l'ancienne proposition a
      // d'autres identifiants (questions de cours : q1_* d'avant).
      var p = ia && Array.isArray(ia.criteres) ? ia.criteres.find(function (x) { return x && x.critere_id === c.critere_id; }) : null;
      var element = c.nature === 'element';
      var surligne = c.surlignage === true || donnees[c.critere_id] === true;
      var nom = 'dc-' + fiche.id + '-' + c.critere_id;
      var options = C.OPTIONS_CHOIX[c.echelle] || [];
      var radios = options.map(function (v) {
        // « Non » garde la valeur « absent » si c'est le choix enregistré : relu tel quel, rien ne change.
        var valeur = v === 'invalide' && c.choix === 'absent' ? 'absent' : v;
        return '<label class="dc-choix-option dc-choix-option--' + C.CLASSES_CHOIX[valeur] + '">' +
          '<input type="radio" class="dc-choix-radio" data-critere="' + e(c.critere_id) + '" name="' + e(nom) + '" value="' + valeur + '" data-points="' + C._pointsChoix(valeur, c) + '"' +
            (c.choix === valeur ? ' checked' : '') + ' onchange="DevoirCorrection._touche(\'' + e(fiche.id) + '\')" />' +
          '<span>' + e(C.libelleChoix(valeur)) + '</span></label>';
      }).join('');
      // Statut proposé lisible sur l'échelle du critère (une ancienne proposition peut en sortir).
      var proposeOk = !!p && (DevoirEngine.ECHELLES[c.echelle] || []).indexOf(p.statut) !== -1;
      var citation = p && p.extrait_reponse
        ? '<span class="dc-citation">' + (surligne ? 'Passages surlignés cités' : 'Passage cité') + ' : « ' + C._htmlCitation(p.extrait_reponse, texteCopie) + ' »</span>'
        : p && surligne ? '<span class="dc-citation dc-citation--vide">Aucun passage surligné cité.</span>'
          : p && element ? '<span class="dc-citation dc-citation--vide">Aucun passage de la copie cité pour cet élément.</span>' : '';
      // Attendu : ce que le corrigé de la variante montre pour ce critère (formule, application
      // numérique, résultat, unité ; dossier : question N), sinon le texte du barème figé.
      var attendu = DevoirEngine.attenduCritere({ critere_id: c.critere_id, attendu: attendus[c.critere_id] }, (pa || {}).corrige);
      return '<div class="dc-critere dc-critere--papier' + (element ? ' dc-critere--element' : '') + (surligne ? ' dc-critere--donnees' : '') + (p && p.incertain ? ' dc-critere--incertain' : '') + '" data-critere="' + e(c.critere_id) + '">' +
        '<span class="dc-critere-label" id="' + e(nom) + '-libelle">' +
          (surligne ? '<span class="dc-puce-element dc-puce-donnees">Données surlignées</span> ' : element ? '<span class="dc-puce-element">Élément attendu</span> ' : '') + e(c.label) + '</span>' +
        '<span class="dc-critere-points"><strong class="dc-critere-obtenus">' + e(C._fr(c.points_obtenus || 0)) + '</strong> / ' + e(C._fr(c.points_max)) + '</span>' +
        (p && p.a_voulu_dire ? '<span class="dc-critere-dit"><span class="dc-critere-cle">Il a voulu dire :</span> ' + e(p.a_voulu_dire) + '</span>' : '') +
        // Texte du corrigé : non échappé (HTML et formules de l'enseignant) ; une ligne par élément (cours).
        (attendu ? '<span class="dc-critere-attendu"><span class="dc-critere-cle">Attendu :</span> ' + String(attendu).replace(/\r?\n/g, '<br>') + '</span>' : '') +
        '<div class="dc-choix" role="radiogroup" aria-labelledby="' + e(nom) + '-libelle">' + radios + '</div>' +
        (proposeOk ? '<span class="dc-critere-prop">Proposé : ' + e(C.libelleChoix(p.statut)) +
          (p.incertain ? ' <span class="dv-etat dv-etat--avert dc-incertain">incertain</span>' : '') + '</span>' : '') +
        (p && (p.justification || citation)
          ? '<details class="dc-pourquoi"><summary>Pourquoi</summary>' + (p.justification ? '<p class="dc-pourquoi-texte">' + e(p.justification) + '</p>' : '') + citation + '</details>' : '') +
      '</div>';
    }).join('');
    var plafond = C._plafond(fiche, pa);
    // Erreurs de la réponse (2026-12-19.2) : une phrase et le passage cité chacune.
    var listeErreurs = ia && Array.isArray(ia.erreurs) && (ia.alertes || []).indexOf('reponse_vide') === -1 ? ia.erreurs.filter(function (x) { return x && String(x.description || '').trim(); }) : null;
    var erreurs = listeErreurs ? '<div class="dc-sous-titre">Erreurs relevées</div>' + (listeErreurs.length ? '<ul class="dc-liste dc-erreurs">' + listeErreurs.map(function (x) {
      return '<li>' + e(x.description) + (x.extrait_reponse ? ' <span class="dv-carte-meta">« ' + C._htmlCitation(x.extrait_reponse, texteCopie) + ' »</span>' : '') + '</li>';
    }).join('') + '</ul>' : '<p class="dv-aide">Aucune erreur relevée.</p>') : '';
    return '<div class="dc-colonne-titre">Correction' + ((fiche.modifications || []).length ? ' <span class="dv-etat dv-etat--info">modifiée par vous</span>' : '') +
        (fiche.statut === 'validee' ? ' <span class="dv-etat dv-etat--ok">validée</span>' : '') + '</div>' +
      entete + erreurs + criteres +
      '<div class="dc-total">Note de l\'exercice : <strong data-max="' + e(finale.note_max || 0) + '" data-plafond="' + e(plafond || '') + '" id="dc-total-' + e(fiche.id) + '">' +
        e(C.totalPapier(finale.note || 0, finale.note_max || 0, plafond)) + '</strong></div>' +
      '<label class="ap-toggle-row"><span>Compter cet exercice dans la note finale</span><input type="checkbox" class="dc-compte"' + (fiche.compte_dans_note ? ' checked' : '') + ' onchange="DevoirCorrection._touche(\'' + e(fiche.id) + '\')" /></label>' +
      '<div class="dv-boutons"><button class="dv-btn-secondaire dc-enregistrer" onclick="DevoirCorrection._enregistrer(\'' + e(fiche.id) + '\', true)">Enregistrer mes modifications</button>' +
        '<span class="dv-aide dc-etat-fiche" aria-live="polite"></span></div>';
  },

  // ── Fiche réellement modifiée ? (pures, testées : scripts/test-devoir-correction.js) ──────
  // Un enregistrement sans changement n'est jamais envoyé : sur une copie validée, le serveur
  // (saveCorrection) retirerait la note finale et la copie repasserait « à relire ».
  _texteNormalise: function (t) { return String(t == null ? '' : t).replace(/\r\n?/g, '\n').trim(); },

  // Axes de progression tels qu'ils s'affichent dans la zone de texte (« axe : action », un par ligne).
  _texteAxes: function (axes) {
    return (axes || []).map(function (x) { return (x && x.axe || '') + ' : ' + (x && x.action_concrete || ''); }).join('\n');
  },

  // Zone de texte → liste d'axes (même lecture que l'enregistrement).
  _lireAxes: function (texte) {
    return String(texte == null ? '' : texte).split(/\r?\n/).map(function (l) {
      var k = l.indexOf(':');
      return k === -1 ? { axe: l.trim(), action_concrete: '' } : { axe: l.slice(0, k).trim(), action_concrete: l.slice(k + 1).trim() };
    }).filter(function (x) { return x.axe || x.action_concrete; });
  },

  // fiche : telle qu'elle est enregistrée ; donnees : lues à l'écran (_lireFiche). Vrai si un point,
  // le commentaire, la prise en compte dans la note ou les axes diffèrent de la fiche enregistrée.
  ficheModifiee: function (fiche, donnees) {
    var C = DevoirCorrection;
    if (!donnees) return false;
    var finale = (fiche && fiche.finale) || {};
    var arrondi = function (x) { return Math.round((Number(x) || 0) * 100) / 100; };
    var avant = {};
    var choixAvant = {};
    (finale.criteres || []).forEach(function (c) {
      avant[c.critere_id] = c.points_obtenus;
      choixAvant[c.critere_id] = typeof c.choix === 'string' ? c.choix : null;
    });
    // Barème papier : le choix est comparé (un critère resté sans choix n'est pas relu).
    if ((donnees.criteres || []).some(function (c) {
      if (!Object.prototype.hasOwnProperty.call(avant, c.critere_id)) return true;
      if (c.choix !== undefined) return (c.choix || null) !== choixAvant[c.critere_id];
      return arrondi(c.points_obtenus) !== arrondi(avant[c.critere_id]);
    })) return true;
    if (donnees.commentaire_pour_etudiant !== undefined &&
      C._texteNormalise(donnees.commentaire_pour_etudiant) !== C._texteNormalise(finale.commentaire_pour_etudiant)) return true;
    if (donnees.compte_dans_note !== undefined && !!donnees.compte_dans_note !== !!(fiche && fiche.compte_dans_note)) return true;
    // Axes : comparés après le même aller-retour par la zone de texte (un « : » dans un axe ne
    // compte pas pour une modification).
    if (donnees.axes_progression !== undefined &&
      JSON.stringify(donnees.axes_progression) !== JSON.stringify(C._lireAxes(C._texteAxes(finale.axes_progression)))) return true;
    return false;
  },

  // Fiches de la copie affichée marquées « à enregistrer » et réellement différentes de la fiche
  // enregistrée.
  _fichesVraimentModifiees: function () {
    var C = DevoirCorrection;
    return Object.keys(C._modifie).filter(function (id) {
      var fiche = C._fiches.find(function (f) { return f.id === id; });
      var donnees = C._zone ? C._lireFiche(id) : null;
      return !donnees || C.ficheModifiee(fiche, donnees);
    });
  },

  _copieValidee: function (copieId) {
    var corr = (DevoirCorrection._prives[copieId] || {}).correction;
    return !!(corr && corr.statut === 'validee');
  },

  // Copie validée : toute modification enregistrée retire la note finale (saveCorrection) jusqu'à
  // la prochaine validation. L'enseignant le confirme ; vrai s'il n'y a rien à confirmer.
  _confirmerRetraitNote: function (copieId) {
    var C = DevoirCorrection;
    if (!C._copieValidee(copieId)) return true;
    var corr = C._prives[copieId].correction;
    var copie = C._copies.find(function (c) { return c.id === copieId; });
    return confirm('Cette copie est validée' + (typeof corr.note_finale === 'number' ? ' (note finale : ' + C._fr(corr.note_finale) + ' / 20)' : '') + '.\n\n' +
      'Enregistrer cette modification retire la note finale : la copie repasse « à relire » et n\'a plus de note, ' +
      'ni dans le Suivi ni dans le rapport, jusqu\'à ce que vous la validiez de nouveau.' +
      (copie && copie.retour ? '\n\nL\'étudiant garde le retour déjà publié jusqu\'à la prochaine publication.' : '') +
      '\n\nEnregistrer quand même ?');
  },

  // Boutons − / + d'un critère (téléphone) : demi-point, borné au barème.
  _pas: function (bouton, delta) {
    var champ = bouton.parentNode.querySelector('.dc-points');
    var carte = bouton.closest('.dc-exercice');
    if (!champ || !carte) return;
    var max = parseFloat(champ.getAttribute('max')) || 0;
    var v = Math.min(max, Math.max(0, (parseFloat(String(champ.value).replace(',', '.')) || 0) + delta));
    champ.value = String(Math.round(v * 100) / 100);
    DevoirCorrection._touche(carte.getAttribute('data-att'));
  },

  // Un champ de la fiche a changé : total recalculé à l'écran, fiche marquée « à enregistrer ».
  // Barème papier : points du choix coché de chaque critère, total au format de la copie à rendre.
  _touche: function (ficheId) {
    var C = DevoirCorrection;
    C._modifie[ficheId] = true;
    var carte = C._zone.querySelector('.dc-exercice[data-att="' + ficheId + '"]');
    if (!carte) return;
    var total = 0;
    var z = document.getElementById('dc-total-' + ficheId);
    if (carte.querySelector('.dc-choix')) {
      Array.prototype.forEach.call(carte.querySelectorAll('.dc-critere--papier'), function (k) {
        var coche = k.querySelector('.dc-choix-radio:checked');
        var pts = coche ? parseFloat(coche.getAttribute('data-points')) || 0 : 0;
        total += pts;
        var o = k.querySelector('.dc-critere-obtenus');
        if (o) o.textContent = C._fr(pts);
      });
      total = Math.round(total * 100) / 100;
      if (z) z.textContent = C.totalPapier(total, parseFloat(z.getAttribute('data-max')) || 0, parseFloat(z.getAttribute('data-plafond')) || null);
    } else {
      Array.prototype.forEach.call(carte.querySelectorAll('.dc-points'), function (i) { total += parseFloat(i.value) || 0; });
      if (z) z.textContent = C._fr(total);
    }
    var etat = carte.querySelector('.dc-etat-fiche');
    if (etat) etat.textContent = 'Modifications non enregistrées.';
  },

  _lireFiche: function (ficheId) {
    var carte = DevoirCorrection._zone.querySelector('.dc-exercice[data-att="' + ficheId + '"]');
    if (!carte) return null;
    // Barème papier : le choix coché de chaque critère (un critère sans choix n'est pas envoyé) et la
    // date de la fiche affichée (vue_le : le serveur signale une modification faite ailleurs).
    if (carte.querySelector('.dc-choix')) {
      var papier = {
        attribution_id: ficheId,
        criteres: Array.prototype.map.call(carte.querySelectorAll('.dc-choix-radio:checked'), function (i) {
          return { critere_id: i.getAttribute('data-critere'), choix: i.value };
        }),
        compte_dans_note: carte.querySelector('.dc-compte').checked
      };
      var vue = Number(carte.getAttribute('data-vue-le'));
      if (vue > 0) papier.vue_le = vue;
      return papier;
    }
    var donnees = {
      attribution_id: ficheId,
      criteres: Array.prototype.map.call(carte.querySelectorAll('.dc-points'), function (i) {
        return { critere_id: i.getAttribute('data-critere'), points_obtenus: parseFloat(String(i.value).replace(',', '.')) || 0 };
      }),
      commentaire_pour_etudiant: carte.querySelector('.dc-commentaire').value,
      compte_dans_note: carte.querySelector('.dc-compte').checked
    };
    // Axes de progression : fiches d'évaluation seulement (la fiche d'un TD n'en affiche pas).
    var axes = carte.querySelector('.dc-axes');
    if (axes) donnees.axes_progression = DevoirCorrection._lireAxes(axes.value);
    return donnees;
  },

  // avecRetour : affiche le résultat et reconstruit l'écran (bouton de la fiche). Rien n'est envoyé
  // si la fiche n'a pas réellement changé ; sur une copie validée, l'enseignant confirme d'abord
  // que la note finale sera retirée jusqu'à la prochaine validation.
  _enregistrer: async function (ficheId, avecRetour) {
    var C = DevoirCorrection;
    var donnees = C._lireFiche(ficheId);
    if (!donnees) return false;
    var fiche = C._fiches.find(function (f) { return f.id === ficheId; });
    if (fiche && !C.ficheModifiee(fiche, donnees)) {
      delete C._modifie[ficheId];
      if (avecRetour) {
        C._toast('Aucune modification à enregistrer : la fiche est inchangée.', 'info');
        if (!Object.keys(C._modifie).length) C._afficher();
      }
      return true;
    }
    if (!C._confirmerRetraitNote(fiche ? fiche.copie_id : C._copieId)) return false;
    var r;
    try {
      r = await DevoirFirebase.appeler('saveCorrection', donnees);
    } catch (err) {
      console.error('[DevoirCorrection] saveCorrection :', err);
      C._toast(err.message || 'Enregistrement impossible.', 'error');
      return false;
    }
    delete C._modifie[ficheId];
    // Barème papier : date renvoyée par le serveur (maj_le), reprise en vue_le à l'enregistrement
    // suivant de la même fiche, même avant que l'écoute n'ait ramené la fiche à jour.
    if (r && typeof r.maj_le === 'number') {
      C._majLe[ficheId] = r.maj_le;
      var carte = C._zone && C._zone.querySelector('.dc-exercice[data-att="' + ficheId + '"]');
      if (carte && carte.hasAttribute('data-vue-le')) carte.setAttribute('data-vue-le', String(r.maj_le));
    }
    // Fiche modifiée ailleurs (téléphone) depuis son affichage : le choix est enregistré quand même
    // (le plus récent gagne) ; l'enseignant en est averti et l'écran est relu.
    var conflit = !!(r && r.conflit);
    if (conflit) C._toast('Cette copie a été modifiée ailleurs entre-temps ; votre choix a été enregistré.', 'info');
    if (avecRetour || conflit) {
      await C._chargerPrives();
      if (avecRetour && !conflit) C._toast('Modifications enregistrées. La proposition initiale est conservée à côté.', 'success');
      if (!Object.keys(C._modifie).length) C._afficher();
    }
    return true;
  },

  // TD : copies pré-corrigées, non validées, dont aucune partie n'a de point à voir (fiche
  // prioritaire, erreur de pré-correction, réponse ni décidée automatiquement ni pré-corrigée).
  _sansDoute: function () {
    var C = DevoirCorrection;
    return C._copies.filter(function (c) {
      if (C._etat(c).code !== 'a_relire') return false;
      return !C._fichesDe(c.id).some(DevoirCorrectionTd.aDesPointsAVoir);
    });
  },

  _validerSansDoute: async function () {
    var C = DevoirCorrection;
    var cibles = C._sansDoute();
    if (!cibles.length || C._enCours) return;
    var n = cibles.length;
    var pluriel = n > 1 ? 's' : '';
    if (!confirm('Valider ' + n + ' copie' + pluriel + ' sans point à voir ?\n\nAucune de leurs parties n\'a de réponse à voir, d\'erreur de pré-correction ni de doute signalé. ' +
      'La note finale de chacune est calculée ; vous pourrez encore modifier une copie, il faudra alors la valider de nouveau.')) return;
    await C._validerLot(cibles);
  },

  // Copies validables d'un coup : pré-corrigées (une fiche pour chaque exercice rendu), pas
  // encore validées, sans erreur de pré-correction (validateCorrection la refuserait). Jamais
  // une copie en cours de composition, en file de pré-correction ou sans fiche.
  _validables: function () {
    var C = DevoirCorrection;
    return C._ordre().filter(function (c) {
      return C._etat(c).code === 'a_relire' && !C._fichesDe(c.id).some(function (f) { return f.statut === 'erreur_ia'; });
    });
  },

  // Copie à corriger qui suit (ordre de la liste : signalées d'abord, puis par nom), hors la copie
  // affichée ; null s'il n'en reste plus.
  // Entraînement : d'abord une autre copie du même étudiant.
  _prochaine: function (saufId) {
    var C = DevoirCorrection;
    var aRelire = function (c) { return c.id !== saufId && C._etat(c).code === 'a_relire'; };
    var ordre = C._ordre();
    if (C._parEtudiant()) {
      var courante = C._copies.find(function (c) { return c.id === saufId; });
      var memeEtudiant = courante && ordre.find(function (c) { return aRelire(c) && c.etudiant_id === courante.etudiant_id; });
      if (memeEtudiant) return memeEtudiant;
    }
    return ordre.find(aRelire) || null;
  },

  // « Valider toutes les copies » (sous-onglet TD : TD et entraînements). Rien n'est supprimé :
  // chaque copie reçoit sa note finale à partir des points inscrits dans ses fiches, et reste
  // modifiable (une modification annule la validation). Les copies non validables sont nommées.
  _validerTout: async function () {
    var C = DevoirCorrection;
    var cibles = C._validables();
    if (!cibles.length || C._enCours) return;
    var n = cibles.length;
    var aVoir = cibles.filter(function (c) {
      return C._estTd() ? C._fichesDe(c.id).some(DevoirCorrectionTd.aDesPointsAVoir) : (C._etat(c).prioritaire || C._etat(c).signalements.length > 0);
    }).length;
    var laissees = { a_faire: 0, en_file: 0, en_cours: 0, erreur: 0 };
    C._copies.forEach(function (c) {
      var k = C._etat(c).code;
      if (k === 'a_relire') { if (cibles.indexOf(c) === -1) laissees.erreur++; }
      else if (laissees[k] !== undefined) laissees[k]++;
    });
    var detail = [
      laissees.en_cours ? laissees.en_cours + ' encore en cours de composition' : '',
      laissees.en_file ? laissees.en_file + ' en pré-correction' : '',
      laissees.a_faire ? laissees.a_faire + ' pas encore pré-corrigée(s)' : '',
      laissees.erreur ? laissees.erreur + ' en erreur de pré-correction (à corriger à la main)' : ''
    ].filter(Boolean);
    var s = n > 1 ? 's' : '';
    if (!confirm('Valider ' + n + ' copie' + s + ' ?\n\n' +
      (aVoir ? aVoir + ' d\'entre elles ' + (aVoir > 1 ? 'ont' : 'a') + ' encore des réponses à voir ou un doute signalé : elles seront notées avec les points actuellement inscrits dans leurs fiches.\n\n' : '') +
      'La note finale de chacune est calculée. Aucune copie n\'est supprimée ; vous pourrez encore modifier une copie, il faudra alors la valider de nouveau.' +
      (detail.length ? '\n\nNon touchées : ' + detail.join(', ') + '.' : ''))) return;
    await C._validerLot(cibles);
  },

  // Validation une à une (validateCorrection). L'état de chaque copie est relu juste avant :
  // une copie déjà validée ou repassée en pré-correction entre-temps est laissée telle quelle.
  _validerLot: async function (cibles) {
    var C = DevoirCorrection;
    var n = cibles.length;
    C._enCours = true;
    var ok = 0;
    var echecs = [];
    var sautees = [];
    for (var i = 0; i < cibles.length; i++) {
      var actuelle = C._copies.find(function (c) { return c.id === cibles[i].id; });
      if (!actuelle || C._etat(actuelle).code !== 'a_relire') { sautees.push(cibles[i].nom); continue; }
      C._avancement = 'Validation : copie ' + (i + 1) + ' / ' + n + ' (' + cibles[i].nom + ')…';
      C._majAvancement();
      try {
        await DevoirFirebase.appeler('validateCorrection', { copie_id: cibles[i].id });
        ok++;
      } catch (err) {
        console.error('[DevoirCorrection] validateCorrection :', err);
        echecs.push(cibles[i].nom + ' : ' + (err.message || 'échec'));
      }
    }
    C._enCours = false;
    await C._chargerPrives();
    C._avancement = ok + ' copie' + (ok > 1 ? 's' : '') + ' validée' + (ok > 1 ? 's' : '') + '.' +
      (echecs.length ? ' Non validée' + (echecs.length > 1 ? 's' : '') + ' : ' + echecs.join(' ; ') + '.' : '') +
      (sautees.length ? ' Laissée' + (sautees.length > 1 ? 's' : '') + ' telle' + (sautees.length > 1 ? 's' : '') + ' quelle' + (sautees.length > 1 ? 's' : '') + ' (état changé entre-temps) : ' + sautees.join(', ') + '.' : '');
    C._toast(C._avancement, echecs.length ? 'error' : 'success');
    C._afficher();
  },

  // Boutons de validation de la copie affichée (fin de page et barre fixe), toujours dans le même
  // état : un échec réseau les réactive tous les deux.
  _boutonsValidation: function (actifs) {
    var C = DevoirCorrection;
    if (!C._zone) return;
    Array.prototype.forEach.call(C._zone.querySelectorAll('#dc-valider, .dc-barre-valider'), function (b) { b.disabled = !actifs; });
  },

  _valider: async function () {
    var C = DevoirCorrection;
    if (C._validation || !C._copieId) return;   // double clic, Ctrl+Entrée répété
    C._validation = true;
    C._boutonsValidation(false);
    var copieId = C._copieId;
    var aEnregistrer = Object.keys(C._modifie);
    for (var i = 0; i < aEnregistrer.length; i++) {
      if (!(await C._enregistrer(aEnregistrer[i], false))) {
        C._validation = false;
        C._boutonsValidation(true);
        return;
      }
    }
    var valide = false;
    try {
      var r = await DevoirFirebase.appeler('validateCorrection', { copie_id: copieId });
      await C._chargerPrives();
      valide = true;
      C._toast('Copie validée : ' + C._fr(r.note_finale) + ' / ' + r.note_sur + '.', 'success');
    } catch (err) {
      console.error('[DevoirCorrection] validateCorrection :', err);
      C._toast(err.message || 'Validation impossible.', 'error');
    }
    C._validation = false;
    if (C._copieId !== copieId) return;   // l'enseignant est passé à une autre copie entre-temps
    if (!valide) C._boutonsValidation(true);
    C._apresValidation = valide;
    C._afficher();
    // Note finale et « Copie suivante à corriger » à l'écran, sous la dernière fiche.
    var fin = valide && document.getElementById('dc-note-finale');
    if (fin && fin.scrollIntoView) fin.scrollIntoView({ block: 'center', behavior: 'smooth' });
  },

  // ── Raccourcis clavier de la relecture d'une copie (évaluations, TD, entraînement) ──────────
  // Ctrl+Entrée (⌘+Entrée sur Mac) : valider la copie ; Alt+→ / Alt+← : copie suivante / précédente.
  // Pendant une saisie (commentaire, points, axes), seul Ctrl+Entrée agit : il enregistre d'abord ce
  // qui est en cours, comme le bouton. Une touche maintenue (répétition) ne déclenche rien.

  // Pure (testée) : action d'une touche, ou null. enSaisie : le focus est dans un champ de saisie.
  raccourci: function (ev, enSaisie) {
    if (!ev || ev.repeat || ev.isComposing) return null;
    if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey) && !ev.altKey && !ev.shiftKey) return 'valider';
    if (enSaisie) return null;
    if (ev.altKey && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey) {
      if (ev.key === 'ArrowRight') return 'suivante';
      if (ev.key === 'ArrowLeft') return 'precedente';
    }
    return null;
  },

  _enSaisie: function (el) {
    if (!el || !el.tagName) return false;
    var t = el.tagName.toLowerCase();
    if (t === 'textarea' || t === 'select' || el.isContentEditable) return true;
    return t === 'input' && !/^(checkbox|radio|button|submit|reset|range|color|file)$/i.test(el.type || '');
  },

  _poserClavier: function () {
    if (DevoirCorrection._clavierPose || typeof document === 'undefined') return;
    DevoirCorrection._clavierPose = true;
    document.addEventListener('keydown', DevoirCorrection._surTouche);
  },

  _surTouche: function (ev) {
    var C = DevoirCorrection;
    if (ev.defaultPrevented) return;
    var action = C.raccourci(ev, C._enSaisie(ev.target));
    if (!action) return;
    // Seulement sur l'écran de relecture d'une copie, et jamais sous la loupe d'une capture.
    if (!C._zone || !document.body.contains(C._zone) || !C._copieId || !C._zone.querySelector('.dc-copie')) return;
    if (typeof DevoirCorrectionTd !== 'undefined' && DevoirCorrectionTd._loupe) return;
    ev.preventDefault();
    if (action === 'valider') {
      if (C._validation) return;
      var valider = document.getElementById('dc-valider');
      if (valider && !valider.disabled) { C._valider(); return; }
      var copie = C._copies.find(function (c) { return c.id === C._copieId; });
      var etat = copie ? C._etat(copie) : null;
      C._toast(etat && etat.code === 'validee' ? 'Cette copie est déjà validée.' : 'Rien à valider sur cette copie' + (etat ? ' (' + etat.libelle + ')' : '') + '.', 'info');
      return;
    }
    var bouton = document.getElementById(action === 'suivante' ? 'dc-suivante' : 'dc-precedente');
    if (bouton && !bouton.disabled) bouton.click();
  }
};

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirCorrection;
