// Onglet « Devoirs » du panneau admin (module d'évaluation en classe) :
// banque d'exercices paramétrés (éditeur JSON + prévisualisation de variantes), classes,
// évaluations (sous-onglet délégué à DevoirSessions, js/devoir/devoirSessions.js), TD
// (DevoirTdAdmin, js/devoir/devoirTdAdmin.js) et suivi (DevoirSuivi).
// Données : DevoirStore (Firestore) ; calculs : DevoirEngine + mathjs, chargé à la demande.
var DevoirAdmin = {
  MATHJS_URL: 'https://cdn.jsdelivr.net/npm/mathjs@15.3.0/lib/browser/math.js',
  NB_VARIANTES: 3,

  _container: null,
  _vue: 'banque',          // 'banque' | 'classes' | 'sessions' (« Évaluations ») | 'td' | 'suivi' | 'consignes' (« Pré-correction »)
  _classes: [],
  _exercices: [],
  _calc: null,
  _mathPromise: null,
  _edition: null,          // { type: 'exercice', original, brouillon? } | { type: 'classe', classe }
  FILE_KEY: 'spark_devoir_file_import',
  LIBELLES_TYPE: { chiffre: 'Calcul', redige: 'Question rédigée', mixte: 'Calcul et rédaction' },
  // Libellé d'un exercice de la banque : une question de cours (2026-12-12) se distingue d'une question rédigée.
  libelleType: function (ex) {
    if (DevoirEngine.estDossier(ex)) return 'Dossier d\'examen';
    return DevoirEngine.estQuestionCours(ex) ? 'Question de cours' : DevoirAdmin.LIBELLES_TYPE[DevoirEngine.typeExercice(ex)];
  },
  _filtreGenre: '',   // '' = tout, 'cours' = questions de cours, 'exercices' = le reste

  // Alias gardés pour les appels de ce fichier et de devoirCorrectionMobile ; les sous-onglets passent
  // directement par DevoirOutils (esc, toast).
  _esc: function (s) { return DevoirOutils.esc(s); },

  _toast: function (msg, type) { DevoirOutils.toast(msg, type); },

  // Appel d'une Cloud Function depuis un sous-onglet du panneau : toast de succès (si un message est
  // donné), toast d'erreur et null en cas d'échec. Les fonctions appelées renvoient toujours un
  // objet ; une réponse vide devient {} (les appelants ne testent que sa vérité).
  // origine : nom du fichier appelant, pour la console.
  _action: async function (nom, donnees, succes, origine) {
    try {
      var r = await DevoirFirebase.appeler(nom, donnees);
      if (succes) DevoirAdmin._toast(succes, 'success');
      return r || {};
    } catch (err) {
      console.error('[' + (origine || 'DevoirAdmin') + '] ' + nom + ' :', err);
      DevoirAdmin._toast(err.message || 'Action impossible.', 'error');
      return null;
    }
  },
  _katex: function () { if (typeof renderMath === 'function') renderMath(); },

  _anneeScolaire: function () {
    var d = new Date();
    var y = d.getFullYear();
    return d.getMonth() >= 7 ? y + '-' + (y + 1) : (y - 1) + '-' + y;
  },

  _ensureCalc: function () {
    if (DevoirAdmin._calc) return Promise.resolve(DevoirAdmin._calc);
    if (!DevoirAdmin._mathPromise) {
      // Empreinte SRI de mathjs : DevoirOutils.SRI (même version épinglée que package.json).
      DevoirAdmin._mathPromise = (window.math && window.math.create ? Promise.resolve()
        : DevoirOutils.chargerScript(DevoirAdmin.MATHJS_URL, 'mathjs indisponible (réseau ?)')).then(function () {
        DevoirAdmin._calc = DevoirEngine.creerCalculateur(window.math);
        return DevoirAdmin._calc;
      }, function (err) { DevoirAdmin._mathPromise = null; throw err; });
    }
    return DevoirAdmin._mathPromise;
  },

  // Réveil anticipé (2026-12-19) : fonctions dont l'enseignant se sert depuis le panneau, réveillées
  // une fois par chargement de page à l'entrée dans « Devoirs » (le serveur répond aussitôt à
  // { ping: true }, sans rien lire ni écrire : functions/src/commun.ts, estReveil).
  FONCTIONS_ENSEIGNANT: ['saveCorrection', 'validateCorrection', 'queuePreCorrection', 'createSession', 'updateSession', 'syncSession'],
  _reveille: false,
  _banqueLue: false,          // banque et classes lues au moins une fois depuis l'ouverture de la page
  _lecture: null,             // lecture de la banque et des classes en cours (partagée)

  // ── Point d'entrée (appelé par AdminPanel._loadTab('devoirs')) ──
  // estAJour (facultatif) : faux si un autre onglet du panneau a été demandé entre-temps.
  render: async function (container, estAJour) {
    var A = DevoirAdmin;
    A._container = container;
    A._edition = null;
    // Corrections faites sur le téléphone et pas encore parties (appli fermée par le système) : envoi.
    if (typeof DevoirCorrectionMobile !== 'undefined') DevoirCorrectionMobile.demarrer();
    if (!A._reveille) { A._reveille = true; DevoirFirebase.reveiller(A.FONCTIONS_ENSEIGNANT); }
    // mathjs ne sert qu'à l'éditeur et à la file d'import : chargé en arrière-plan, attendu par
    // _renderVue seulement quand l'écran en a besoin (_besoinCalc).
    A._ensureCalc().catch(function (err) { console.warn('[DevoirAdmin] mathjs :', err.message); });
    var lecture = A._lireBanque();
    if (A._banqueLue) {
      // Déjà lues : affichage immédiat de ce qu'on a, puis mise à jour discrète.
      A._renderVue();
      lecture.then(function () { if (A._container === container && document.body.contains(container)) A._apresRelecture(); }, function () {});
      return;
    }
    container.innerHTML = '<div class="ap-loading">Chargement...</div>';
    await lecture;
    if (estAJour && !estAJour()) return;
    A._renderVue();
  },

  // Lecture de la banque et des classes ; un second appel pendant la lecture la partage.
  _lireBanque: function () {
    var A = DevoirAdmin;
    if (A._lecture) return A._lecture;
    A._lecture = Promise.all([DevoirStore.listExercices(), DevoirStore.listClasses()]).then(function (res) {
      A._exercices = res[0];
      A._classes = res[1];
      A._banqueLue = true;
      A._lecture = null;
    }, function (err) { A._lecture = null; throw err; });
    return A._lecture;
  },

  // Banque relue en arrière-plan : seuls les compteurs des sous-onglets et la liste de la banque
  // sont refaits ; rien d'autre ne bouge sous le doigt (éditeur, création d'un devoir, saisie).
  _apresRelecture: function () {
    var A = DevoirAdmin;
    var bq = document.querySelector('.dv-subtab[data-vue="banque"]');
    if (bq) bq.textContent = 'Banque d\'exercices (' + A._exercices.length + ')';
    var cl = document.querySelector('.dv-subtab[data-vue="classes"]');
    if (cl) cl.textContent = 'Classes (' + A._classes.length + ')';
    if (A._edition) return;
    if (A._vue === 'banque') A._majListeBanque();
  },

  // Écran qui appelle mathjs (DevoirEngine.valider…) : éditeur d'exercice, file d'import de la banque.
  _besoinCalc: function () {
    var A = DevoirAdmin;
    if (A._edition && A._edition.type === 'exercice') return true;
    return A._vue === 'banque' && !A._edition && A._lireFile().length > 0;
  },

  // ── Bandeau « à corriger » : copies rendues, toutes séances non archivées (évaluations et TD) ──
  // Lecture lourde (toutes les copies rendues et leurs corrections) : gardée en mémoire et relue
  // au plus toutes les 2 minutes en changeant de sous-onglet (2026-12-19) ; relue aussitôt après
  // toute action envoyée au serveur (DevoirFirebase.apresAppel) ou si force.
  ACORRIGER_FRAIS_MS: 120000,
  _aCorriger: null,           // { aPreCorriger: [{id, nom, session_id, titre}], aValider: [id], enCours: [id] }
  _aCorrigerLuA: 0,           // horodatage de la dernière lecture (0 : à relire)
  _aCorrigerEnVol: null,      // lecture en cours (partagée)
  _preCorrection: null,       // texte d'avancement pendant « Tout pré-corriger », null sinon

  _majACorriger: function (force) {
    var A = DevoirAdmin;
    if (A._aCorrigerEnVol) {
      // Une lecture partie avant l'action qui force ne la voit peut-être pas : on relit après.
      return force ? A._aCorrigerEnVol.then(function () { return A._majACorriger(true); }) : A._aCorrigerEnVol;
    }
    if (!force && A._aCorriger && Date.now() - A._aCorrigerLuA < A.ACORRIGER_FRAIS_MS) {
      A._afficherACorriger();
      return Promise.resolve();
    }
    A._aCorrigerEnVol = DevoirStore.listACorriger().then(function (r) {
      A._aCorriger = r;
      A._aCorrigerLuA = Date.now();
      A._aCorrigerEnVol = null;
      A._afficherACorriger();
    }, function (err) {
      A._aCorrigerEnVol = null;
      console.error('[DevoirAdmin] copies à corriger :', err);
    });
    return A._aCorrigerEnVol;
  },

  // Toute action envoyée au serveur (correction, validation, pré-correction, séance…) peut changer
  // les chiffres du bandeau : la prochaine lecture se fera pour de bon.
  invaliderACorriger: function () { DevoirAdmin._aCorrigerLuA = 0; },

  _afficherACorriger: function () {
    var A = DevoirAdmin;
    var zone = document.getElementById('dv-a-corriger');
    if (!zone || !A._aCorriger) return;
    var n = A._aCorriger.aPreCorriger.length;
    var m = A._aCorriger.aValider.length;
    var k = (A._aCorriger.enCours || []).length;
    if (!n && !m && !k && !A._preCorrection) { zone.hidden = true; return; }
    zone.hidden = false;
    zone.innerHTML =
      '<span><strong>' + n + '</strong> copie' + (n > 1 ? 's' : '') + ' à pré-corriger · ' + (k ? '<strong>' + k + '</strong> en cours de pré-correction · ' : '') + '<strong>' + m + '</strong> à valider</span>' +
      (n && !A._preCorrection ? '<button class="ap-save-btn" onclick="DevoirAdmin._toutPreCorriger()">Tout pré-corriger (' + n + ')</button>' : '') +
      (A._preCorrection ? '<span class="dv-a-corriger-avancement" role="status">' + A._esc(A._preCorrection) + '</span>' : '');
  },

  // Pré-correction de toutes les copies rendues non pré-corrigées, toutes séances confondues,
  // seulement après confirmation : elles partent dans la file d'attente du serveur (par paquets
  // de 200), la page peut être fermée.
  _toutPreCorriger: async function () {
    var A = DevoirAdmin;
    if (A._preCorrection || !A._aCorriger) return;
    var cibles = A._aCorriger.aPreCorriger.slice();
    if (!cibles.length) return;
    var seances = cibles.map(function (c) { return c.session_id; }).filter(function (x, i, t) { return t.indexOf(x) === i; }).length;
    if (!confirm('Lancer la pré-correction pour ' + cibles.length + ' copie(s) rendue(s), sur ' + seances + ' séance(s) ?\n\n' +
      'Elle se poursuit même si vous fermez cette page.')) return;
    A._preCorrection = 'Envoi de ' + cibles.length + ' copie(s)…';
    A._afficherACorriger();
    var envoyees = 0;
    try {
      for (var i = 0; i < cibles.length; i += 200) {
        var r = await DevoirFirebase.appeler('queuePreCorrection', { copie_ids: cibles.slice(i, i + 200).map(function (c) { return c.id; }) });
        envoyees += r.en_file || 0;
      }
      A._toast('Pré-correction lancée pour ' + envoyees + ' copie(s). Vous pouvez fermer cette page ; il restera à les relire et les valider.', 'success');
    } catch (err) {
      console.error('[DevoirAdmin] queuePreCorrection :', err);
      A._toast('Pré-correction non lancée : ' + (err.message || err.code) + '.', 'error');
    }
    A._preCorrection = null;
    await A._majACorriger(true);
  },

  _setVue: function (vue) {
    DevoirSessions.quitter();          // arrête les écoutes en direct du tableau de bord
    DevoirTdAdmin.quitter();
    if (vue === 'sessions') DevoirSessions._vue = 'liste';
    if (vue === 'td') DevoirTdAdmin._vue = 'liste';
    DevoirAdmin._vue = vue;
    DevoirAdmin._edition = null;
    DevoirAdmin._renderVue();
  },

  _renderVue: function () {
    var c = DevoirAdmin._container;
    if (!c) return;
    // mathjs (chargé en arrière-plan par render) : attendu ici seulement si l'écran s'en sert.
    if (!DevoirAdmin._calc && DevoirAdmin._besoinCalc()) {
      c.innerHTML = '<div class="ap-loading">Chargement...</div>';
      DevoirAdmin._ensureCalc().then(function () { DevoirAdmin._renderVue(); }, function (err) {
        c.innerHTML = '<p class="dv-vide">Outil de calcul indisponible (réseau ?) : ' + DevoirAdmin._esc(err.message) + '</p>' +
          '<div class="dv-boutons"><button class="ap-save-btn" onclick="DevoirAdmin._renderVue()">Réessayer</button>' +
          '<button class="dv-btn-secondaire" onclick="DevoirAdmin._edition = null; DevoirAdmin._setVue(\'sessions\')">Évaluations</button></div>';
      });
      return;
    }
    var v = DevoirAdmin._vue;
    var nav =
      '<div class="dv-subtabs" role="tablist">' +
        '<button class="dv-subtab' + (v === 'banque' ? ' active' : '') + '" data-vue="banque" onclick="DevoirAdmin._setVue(\'banque\')">Banque d\'exercices (' + DevoirAdmin._exercices.length + ')</button>' +
        '<button class="dv-subtab' + (v === 'classes' ? ' active' : '') + '" data-vue="classes" onclick="DevoirAdmin._setVue(\'classes\')">Classes (' + DevoirAdmin._classes.length + ')</button>' +
        '<button class="dv-subtab' + (v === 'sessions' ? ' active' : '') + '" data-vue="sessions" onclick="DevoirAdmin._setVue(\'sessions\')">Évaluations</button>' +
        '<button class="dv-subtab' + (v === 'td' ? ' active' : '') + '" data-vue="td" onclick="DevoirAdmin._setVue(\'td\')">TD</button>' +
        '<button class="dv-subtab' + (v === 'suivi' ? ' active' : '') + '" data-vue="suivi" onclick="DevoirAdmin._setVue(\'suivi\')">Suivi</button>' +
        '<button class="dv-subtab' + (v === 'consignes' ? ' active' : '') + '" data-vue="consignes" onclick="DevoirAdmin._setVue(\'consignes\')">Pré-correction</button>' +
      '</div>';
    var corps;
    if (DevoirAdmin._edition && DevoirAdmin._edition.type === 'exercice') corps = DevoirAdmin._htmlEditeurExercice();
    else if (DevoirAdmin._edition && DevoirAdmin._edition.type === 'classe') corps = DevoirAdmin._htmlEditeurClasse();
    else if (v === 'sessions') corps = '<div id="dv-sessions"></div>';
    else if (v === 'td') corps = '<div id="dv-td-adm"></div>';
    else if (v === 'suivi') corps = '<div id="dv-suivi"></div>';
    else if (v === 'consignes') corps = '<div id="dv-consignes"></div>';
    else if (v === 'classes') corps = DevoirAdmin._htmlListeClasses();
    else corps = DevoirAdmin._htmlListeExercices();
    c.innerHTML = '<div class="dv-root">' + nav + '<div id="dv-a-corriger" class="dv-a-corriger" hidden></div>' + corps + '</div>';
    // Derniers chiffres connus affichés tout de suite : le bandeau n'apparaît pas en différé en
    // décalant la page sous le curseur (clic manqué) ; ils sont ensuite rafraîchis.
    DevoirAdmin._afficherACorriger();
    DevoirAdmin._majACorriger();
    if (DevoirAdmin._edition && DevoirAdmin._edition.type === 'exercice') DevoirAdmin._previsualiser();
    else if (v === 'sessions' && !DevoirAdmin._edition) DevoirSessions.render(document.getElementById('dv-sessions'));
    else if (v === 'td' && !DevoirAdmin._edition) DevoirTdAdmin.render(document.getElementById('dv-td-adm'));
    else if (v === 'suivi' && !DevoirAdmin._edition) DevoirSuivi.render(document.getElementById('dv-suivi'));
    else if (v === 'consignes' && !DevoirAdmin._edition) DevoirConsignes.render(document.getElementById('dv-consignes'));
    else DevoirAdmin._katex();
  },

  // ══ Banque d'exercices ═════════════════════════════════════════════════════
  // Recherche texte (2026-12-15) : titre, identifiant, étiquettes et chapitre ; sans casse ni
  // accents, combinée aux filtres chapitre et genre. La liste est refiltrée dans la page, sans
  // relire Firestore ni reconstruire l'onglet à chaque frappe.
  _recherche: '',
  _minuterieRecherche: null,

  // Pure (testée : scripts/test-devoir-admin.js) : texte comparable, sans casse, accents ni
  // espaces en trop ; apostrophe typographique et ligatures ramenées à leur forme simple.
  normaliserRecherche: function (s) {
    return String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '')
      .toLowerCase().replace(/[’‘`]/g, '\'').replace(/œ/g, 'oe').replace(/æ/g, 'ae')
      .replace(/\s+/g, ' ').trim();
  },

  // Pure (testée) : chaque mot de la recherche figure dans le titre, l'identifiant, les étiquettes
  // ou le chapitre (numéro et intitulé) de l'exercice. Recherche vide : tout correspond.
  correspondRecherche: function (ex, recherche) {
    var A = DevoirAdmin;
    var mots = A.normaliserRecherche(recherche).split(' ').filter(Boolean);
    if (!mots.length) return true;
    if (!ex) return false;
    var chapitre = typeof DevoirEngine !== 'undefined' && DevoirEngine.libelleChapitre ? DevoirEngine.libelleChapitre(ex.chapitre) : '';
    var texte = A.normaliserRecherche([ex.titre, ex.id, Array.isArray(ex.tags) ? ex.tags.join(' ') : '', ex.chapitre, chapitre].join(' '));
    return mots.every(function (m) { return texte.indexOf(m) !== -1; });
  },

  // Exercices de la banque retenus par les filtres (chapitre, genre) et la recherche.
  _exercicesFiltres: function () {
    var A = DevoirAdmin;
    var filtre = A._filtreChapitre || '';
    var genre = A._filtreGenre || '';
    return A._exercices.filter(function (x) {
      if (filtre && x.chapitre !== filtre) return false;
      // Genre : 'cours', 'dossier' (dossiers type examen, 2026-12-17) ou 'exercices' (le reste).
      var g = DevoirEngine.estQuestionCours(x) ? 'cours' : DevoirEngine.estDossier(x) ? 'dossier' : 'exercices';
      if (genre && g !== genre) return false;
      return A.correspondRecherche(x, A._recherche);
    });
  },

  // Saisie dans le champ de recherche : liste refiltrée après une courte pause de frappe.
  _surRecherche: function (valeur) {
    DevoirAdmin._recherche = valeur;
    clearTimeout(DevoirAdmin._minuterieRecherche);
    DevoirAdmin._minuterieRecherche = setTimeout(DevoirAdmin._majListeBanque, 150);
  },

  // Filtre chapitre ou genre changé : seule la liste est reconstruite (le champ de recherche garde le focus).
  _surFiltre: function (champ, valeur) {
    DevoirAdmin[champ] = valeur;
    DevoirAdmin._majListeBanque();
  },

  _majListeBanque: function () {
    var zone = document.getElementById('dv-banque-liste');
    if (!zone) return;
    zone.innerHTML = DevoirAdmin._htmlCartesExercices();
    DevoirAdmin._katex();
  },

  _htmlListeExercices: function () {
    var e = DevoirAdmin._esc;
    var compte = {};
    DevoirAdmin._exercices.forEach(function (x) { compte[x.chapitre] = (compte[x.chapitre] || 0) + 1; });
    var filtre = DevoirAdmin._filtreChapitre || '';
    var genre = DevoirAdmin._filtreGenre || '';
    var nbCours = DevoirAdmin._exercices.filter(function (x) { return DevoirEngine.estQuestionCours(x); }).length;
    var nbDossiers = DevoirAdmin._exercices.filter(function (x) { return DevoirEngine.estDossier(x); }).length;
    var options = '<option value="">Tous les chapitres (' + DevoirAdmin._exercices.length + ')</option>' +
      DevoirEngine.CHAPITRES.map(function (c) {
        return '<option value="' + e(c.id) + '"' + (c.id === filtre ? ' selected' : '') + '>' + e(c.id + ' · ' + c.titre) + ' (' + (compte[c.id] || 0) + ')</option>';
      }).join('');
    var html = '<div class="dv-toolbar">' +
        '<input type="search" class="dv-input dv-recherche" id="dv-recherche" value="' + e(DevoirAdmin._recherche) + '" placeholder="Rechercher : titre, identifiant, étiquette, chapitre" aria-label="Rechercher dans la banque (titre, identifiant, étiquette, chapitre)" autocomplete="off" spellcheck="false" oninput="DevoirAdmin._surRecherche(this.value)" />' +
        '<select class="dv-input dv-filtre" aria-label="Filtrer par chapitre" onchange="DevoirAdmin._surFiltre(\'_filtreChapitre\', this.value)">' + options + '</select>' +
        '<select class="dv-input dv-filtre" id="dv-filtre-genre" aria-label="Filtrer par genre" onchange="DevoirAdmin._surFiltre(\'_filtreGenre\', this.value)">' +
          '<option value=""' + (genre === '' ? ' selected' : '') + '>Exercices et questions de cours</option>' +
          '<option value="exercices"' + (genre === 'exercices' ? ' selected' : '') + '>Exercices seulement</option>' +
          '<option value="cours"' + (genre === 'cours' ? ' selected' : '') + '>Questions de cours seulement (' + nbCours + ')</option>' +
          '<option value="dossier"' + (genre === 'dossier' ? ' selected' : '') + '>Dossiers d\'examen seulement (' + nbDossiers + ')</option></select>' +
        '<label class="dv-btn-secondaire dv-fichier">Importer un lot (JSON)<input type="file" accept=".json,application/json" onchange="DevoirAdmin._importerLot(this)" /></label>' +
        '<button class="ap-save-btn" onclick="DevoirAdmin._ouvrirExercice(null)">+ Nouvel exercice</button>' +
        '<button class="dv-btn-secondaire" onclick="DevoirAdmin._ouvrirExercice(null, true)">+ Nouvelle question rédigée</button>' +
        '<button class="dv-btn-secondaire" id="dv-nouvelle-cours" onclick="DevoirAdmin._ouvrirExercice(null, \'cours\')" title="Tirée en tête de chaque évaluation de son chapitre (3 par étudiant, 1 point chacune, ajoutés aux exercices ; la note est ramenée sur 20)">+ Nouvelle question de cours</button>' +
      '</div>' + DevoirAdmin._htmlFile();
    return html + '<div id="dv-banque-liste">' + DevoirAdmin._htmlCartesExercices() + '</div>';
  },

  // Cartes de la banque retenues par les filtres et la recherche (zone #dv-banque-liste).
  _htmlCartesExercices: function () {
    var e = DevoirAdmin._esc;
    var liste = DevoirAdmin._exercicesFiltres();
    var filtre = DevoirAdmin._filtreChapitre || '';
    var genre = DevoirAdmin._filtreGenre || '';
    var recherche = DevoirAdmin.normaliserRecherche(DevoirAdmin._recherche);
    var html = '';
    if (!DevoirAdmin._exercices.length) {
      return '<p class="dv-vide">La banque est vide. Elle accueille les exercices des chapitres que vous enseignez (dossier cours/Dylan, de 01 à 16). Créez un premier exercice paramétré : ses valeurs seront tirées au hasard pour chaque étudiant, et son corrigé recalculé automatiquement.</p>';
    }
    if (!liste.length) {
      return '<p class="dv-vide">' + (genre === 'cours' ? 'Aucune question de cours' : 'Aucun exercice') + (filtre ? ' pour ce chapitre' : '') +
        (recherche ? ' ne correspond à « ' + e(String(DevoirAdmin._recherche).trim()) + ' »' : '') + '.</p>';
    }
    if (filtre || genre || recherche) {
      html += '<p class="dv-aide dv-banque-compte" role="status">' + liste.length + ' exercice' + (liste.length > 1 ? 's' : '') + ' sur ' + DevoirAdmin._exercices.length + '</p>';
    }
    html += '<div class="dv-liste">';
    liste.forEach(function (ex) {
      var possibles = DevoirEngine.nombreVariantes(ex);
      html +=
        '<div class="dv-carte' + (ex.actif === false ? ' dv-carte--inactive' : '') + '">' +
          '<div class="dv-carte-info">' +
            '<div class="dv-carte-titre">' + e(ex.titre) + (ex.actif === false ? ' <span class="dv-badge">inactif</span>' : '') +
              (DevoirEngine.typeExercice(ex) !== 'chiffre' ? ' <span class="dv-etat dv-etat--' + (DevoirEngine.estQuestionCours(ex) ? 'ok' : 'info') + '">' + e(DevoirAdmin.libelleType(ex).toLowerCase()) + '</span>' : '') + '</div>' +
            '<div class="dv-carte-meta">' + e(DevoirEngine.libelleChapitre(ex.chapitre)) + ' · ' + e(ex.id) + ' · difficulté ' + e(ex.difficulte || '—') + ' · ' + possibles.toLocaleString('fr-FR') + ' variante' + (possibles > 1 ? 's' : '') + ' possible' + (possibles > 1 ? 's' : '') +
              ((ex.tags || []).length ? ' · ' + (ex.tags || []).map(e).join(', ') : '') + '</div>' +
          '</div>' +
          '<div class="dv-carte-actions">' +
            '<button class="ap-save-btn" onclick="DevoirAdmin._ouvrirExercice(\'' + e(ex.id) + '\')">Modifier</button>' +
            '<button class="dv-btn-secondaire" onclick="DevoirAdmin._basculerActif(\'' + e(ex.id) + '\')">' + (ex.actif === false ? 'Activer' : 'Désactiver') + '</button>' +
            '<button class="ap-reject-btn" onclick="DevoirAdmin._supprimerExercice(\'' + e(ex.id) + '\')">Supprimer</button>' +
          '</div>' +
        '</div>';
    });
    return html + '</div>';
  },

  // ── File d'import : lots produits à partir des sources Typst (dépôt BTS FED), relus un à un ──
  // Stockée dans le localStorage du navigateur de l'enseignant (corrigés compris : poste admin).
  _lireFile: function () {
    try { return JSON.parse(localStorage.getItem(DevoirAdmin.FILE_KEY) || '[]'); } catch (e) { return []; }
  },
  _ecrireFile: function (file) {
    if (file.length) localStorage.setItem(DevoirAdmin.FILE_KEY, JSON.stringify(file));
    else localStorage.removeItem(DevoirAdmin.FILE_KEY);
  },

  // ── Motifs exécutables dans un exercice (2026-12-31, audit de sécurité) ──
  // Énoncé, étapes du corrigé, éléments attendus… sont du HTML écrit par l'enseignant, inséré tel
  // quel dans la page d'épreuve et dans ce panneau : <strong>, <br/>, tableaux, <img>, <svg> y sont
  // attendus et restent permis. Un lot venu d'ailleurs ne doit pas y glisser de code : il est refusé
  // en entier, avec l'exercice et le champ en cause, plutôt que « nettoyé » en silence (la source
  // doit être corrigée, sinon le même lot reviendrait). Purs, testés : scripts/test-devoir-admin.js.
  MOTIFS_EXECUTABLES: [
    { re: /<\s*(script|iframe|object|embed)\b/i, libelle: function (m) { return 'balise <' + m[1].toLowerCase() + '>'; } },
    // Attribut d'événement (onclick=, onerror=, onload=…) dans une balise : « <img src=x onerror=… ».
    // Il doit suivre le nom d'une balise : « une onde = 3 m » dans le texte reste permis.
    { re: /<[a-z][a-z0-9-]*\b[^>]*?[\s/"']on[a-z]+\s*=/i, libelle: function () { return 'attribut d\'événement (on…=)'; } },
    { re: /javascript\s*:/i, libelle: function () { return 'adresse « javascript: »'; } },
    { re: /\bsrcdoc\s*=/i, libelle: function () { return 'attribut srcdoc'; } }
  ],

  // Libellé du premier motif exécutable trouvé dans un texte, '' s'il n'y en a aucun.
  motifExecutable: function (texte) {
    if (typeof texte !== 'string' || !texte) return '';
    var motifs = DevoirAdmin.MOTIFS_EXECUTABLES;
    for (var i = 0; i < motifs.length; i++) {
      var m = motifs[i].re.exec(texte);
      if (m) return motifs[i].libelle(m);
    }
    return '';
  },

  // Tous les champs texte d'un exercice qui portent un motif exécutable : [{ champ, motif }], le
  // champ écrit comme dans le JSON (« enonce », « corrige.etapes[2] », « questions[0].enonce »).
  champsExecutables: function (ex) {
    var trouves = [];
    (function parcourir(v, chemin, profondeur) {
      if (profondeur > 20) return;   // garde-fou : un exercice n'a jamais cette profondeur
      if (typeof v === 'string') {
        var motif = DevoirAdmin.motifExecutable(v);
        if (motif) trouves.push({ champ: chemin || '(valeur)', motif: motif });
      } else if (Array.isArray(v)) {
        v.forEach(function (x, i) { parcourir(x, chemin + '[' + i + ']', profondeur + 1); });
      } else if (v && typeof v === 'object') {
        Object.keys(v).forEach(function (k) { parcourir(v[k], chemin ? chemin + '.' + k : k, profondeur + 1); });
      }
    })(ex, '', 0);
    return trouves;
  },

  // « Exercice « Titre » (id), champ « enonce » : balise <script>. »
  texteMotif: function (ex, t) {
    var nom = ex && (ex.titre || ex.id) ? '« ' + (ex.titre || ex.id) + ' »' + (ex.titre && ex.id ? ' (' + ex.id + ')' : '') : 'sans identifiant';
    return 'Exercice ' + nom + ', champ « ' + t.champ + ' » : ' + t.motif + '.';
  },

  // Refus d'un lot : '' s'il est sain, sinon le message (trois cas cités au plus, puis leur nombre).
  refusLot: function (exercices) {
    var cas = [];
    (exercices || []).forEach(function (ex) {
      DevoirAdmin.champsExecutables(ex).forEach(function (t) { cas.push(DevoirAdmin.texteMotif(ex, t)); });
    });
    if (!cas.length) return '';
    return 'Lot refusé : il contient du code exécutable, interdit dans un exercice. ' + cas.slice(0, 3).join(' ') +
      (cas.length > 3 ? ' Et ' + (cas.length - 3) + ' autre(s) cas.' : '') + ' Corrigez le fichier source, puis importez-le de nouveau.';
  },

  _importerLot: function (input) {
    var f = input.files && input.files[0];
    if (!f) return;
    var lecteur = new FileReader();
    lecteur.onload = function () {
      var lot;
      try { lot = JSON.parse(lecteur.result); } catch (err) { DevoirAdmin._toast('Fichier illisible : ' + err.message, 'error'); return; }
      var exercices = Array.isArray(lot) ? lot : (lot && lot.exercices);
      if (!Array.isArray(exercices) || !exercices.length) { DevoirAdmin._toast('Aucun exercice dans ce fichier.', 'error'); return; }
      // Avant toute mise en file (donc avant tout aperçu) : un seul champ suspect refuse le lot entier.
      var refus = DevoirAdmin.refusLot(exercices);
      if (refus) { input.value = ''; console.error('[DevoirAdmin] ' + refus); DevoirAdmin._toast(refus, 'error'); return; }
      var file = DevoirAdmin._lireFile();
      var dejaEnFile = {};
      file.forEach(function (x) { dejaEnFile[x.id] = true; });
      var ajoutes = 0;
      exercices.forEach(function (ex) { if (ex && !dejaEnFile[ex.id]) { file.push(ex); ajoutes++; } });
      DevoirAdmin._ecrireFile(file);
      DevoirAdmin._toast(ajoutes + ' exercice(s) ajouté(s) à la file à valider.', 'success');
      DevoirAdmin._renderVue();
    };
    lecteur.readAsText(f);
  },

  _htmlFile: function () {
    var file = DevoirAdmin._lireFile();
    if (!file.length) return '';
    var e = DevoirAdmin._esc;
    var enBanque = {};
    DevoirAdmin._exercices.forEach(function (x) { enBanque[x.id] = true; });
    var lignes = file.map(function (ex, i) {
      var r = DevoirEngine.valider(ex, DevoirAdmin._calc);
      // Exercice mis en file avant le contrôle des motifs exécutables : signalé, jamais enregistré d'un coup.
      var suspects = DevoirAdmin.champsExecutables(ex).length;
      var etat = enBanque[ex.id] ? '<span class="dv-etat dv-etat--info">déjà en banque</span>'
        : suspects ? '<span class="dv-etat dv-etat--ko">code exécutable : à retirer</span>'
        : r.erreurs.length ? '<span class="dv-etat dv-etat--ko">' + r.erreurs.length + ' erreur(s)</span>'
        : '<span class="dv-etat dv-etat--ok">prêt à relire</span>';
      return '<li class="dv-file-ligne">' +
        '<span class="dv-file-titre">' + e(ex.titre || ex.id) + '<span class="dv-carte-meta"> · ' + e(DevoirEngine.libelleChapitre(ex.chapitre)) + '</span></span>' + etat +
        '<span class="dv-carte-actions">' +
          '<button class="ap-save-btn" onclick="DevoirAdmin._ouvrirBrouillon(' + i + ')">Relire</button>' +
          '<button class="dv-btn-lien" onclick="DevoirAdmin._retirerDeFile(' + i + ')">Retirer</button>' +
        '</span></li>';
    }).join('');
    return '<section class="dv-file"><div class="dv-file-entete"><strong>À valider (' + file.length + ')</strong>' +
      '<span class="dv-aide">Exercices importés, pas encore dans la banque. Relisez les variantes de chacun avant de l\'enregistrer.</span>' +
      '<button class="ap-save-btn" id="dv-tout-enregistrer" onclick="DevoirAdmin._enregistrerTousPrets()">Enregistrer tous les exercices prêts</button>' +
      '<button class="dv-btn-lien" onclick="DevoirAdmin._viderFile()">Vider la file</button></div>' +
      '<ul class="dv-file-liste">' + lignes + '</ul></section>';
  },

  _ouvrirBrouillon: function (i) {
    var ex = DevoirAdmin._lireFile()[i];
    if (!ex) return;
    DevoirAdmin._edition = { type: 'exercice', original: null, brouillon: ex };
    DevoirAdmin._renderVue();
  },

  _retirerDeFile: function (i) {
    var file = DevoirAdmin._lireFile();
    file.splice(i, 1);
    DevoirAdmin._ecrireFile(file);
    DevoirAdmin._renderVue();
  },

  // Enregistre d'un coup les exercices de la file sans erreur (garde-fou compris) et absents de
  // la banque. Les autres restent dans la file. Chaque exercice reste modifiable ou désactivable.
  _enregistrerTousPrets: async function () {
    var enBanque = {};
    DevoirAdmin._exercices.forEach(function (x) { enBanque[x.id] = true; });
    var file = DevoirAdmin._lireFile();
    var prets = file.filter(function (ex) {
      return !enBanque[ex.id] && !DevoirAdmin.champsExecutables(ex).length && !DevoirEngine.valider(ex, DevoirAdmin._calc).erreurs.length;
    });
    if (!prets.length) { DevoirAdmin._toast('Aucun exercice prêt à enregistrer.', 'error'); return; }
    if (!confirm('Enregistrer ' + prets.length + ' exercice(s) dans la banque sans relecture individuelle ?\n\n' +
      'Ils ont passé la validation et le garde-fou (résultat du corrigé d\'origine retrouvé). Vous pourrez les modifier ou les désactiver ensuite.')) return;
    var btn = document.getElementById('dv-tout-enregistrer');
    if (btn) btn.disabled = true;
    var ok = [];
    var echecs = 0;
    for (var i = 0; i < prets.length; i++) {
      if (btn) btn.textContent = 'Enregistrement ' + (i + 1) + ' / ' + prets.length + '…';
      try { await DevoirStore.saveExercice(prets[i], true, null); ok.push(prets[i].id); }
      catch (err) { echecs++; console.error('[DevoirAdmin] enregistrement de ' + prets[i].id + ' :', err); }
    }
    DevoirAdmin._ecrireFile(DevoirAdmin._lireFile().filter(function (x) { return ok.indexOf(x.id) === -1; }));
    DevoirAdmin._exercices = await DevoirStore.listExercices();
    DevoirAdmin._toast(ok.length + ' exercice(s) enregistré(s)' + (echecs ? ', ' + echecs + ' échec(s) : voir la console' : '') + '.', echecs ? 'error' : 'success');
    DevoirAdmin._renderVue();
  },

  _viderFile: function () {
    if (!confirm('Retirer tous les exercices de la file à valider ? La banque n\'est pas touchée.')) return;
    DevoirAdmin._ecrireFile([]);
    DevoirAdmin._renderVue();
  },

  _exerciceSansMeta: function (ex) {
    var copie = JSON.parse(JSON.stringify(ex));
    delete copie.actif; delete copie.created_at; delete copie.updated_at;
    return copie;
  },

  // redige : part du gabarit d'une question rédigée (éléments attendus) plutôt que d'un calcul ;
  // 'cours' : du gabarit d'une question de cours.
  _ouvrirExercice: function (id, redige) {
    var original = id ? DevoirAdmin._exercices.find(function (x) { return x.id === id; }) : null;
    var gabarit = redige === 'cours' ? DevoirEngine.nouvelleQuestionCours() : redige ? DevoirEngine.nouvelExerciceRedige() : null;
    DevoirAdmin._edition = { type: 'exercice', original: original || null, gabarit: gabarit };
    DevoirAdmin._renderVue();
  },

  _htmlEditeurExercice: function () {
    var e = DevoirAdmin._esc;
    var original = DevoirAdmin._edition.original;
    var brouillon = DevoirAdmin._edition.brouillon;
    var json = JSON.stringify(original ? DevoirAdmin._exerciceSansMeta(original) : (brouillon || DevoirAdmin._edition.gabarit || DevoirEngine.nouvelExercice()), null, 2);
    return '<div class="dv-editeur">' +
      '<div class="dv-editeur-entete">' +
        '<h3 class="dv-h3">' + (original ? 'Modifier « ' + e(original.titre) + ' »' : brouillon ? 'Relire l\'exercice importé' : 'Nouvel exercice') + '</h3>' +
        (brouillon && brouillon.origine ? '<p class="dv-aide">Source : ' + e(brouillon.origine.source) + ' — ' + e(brouillon.origine.exercice) + '. Le garde-fou recalcule le résultat avec les valeurs d\'origine.</p>' : '') +
        '<p class="dv-aide"><strong>Chapitres que vous enseignez uniquement</strong> : <code>chapitre</code> obligatoire parmi ' +
          DevoirEngine.CHAPITRES.map(function (c) { return '<code title="' + e(c.titre) + '">' + e(c.id) + '</code>'; }).join(', ') + ' (numérotation du dossier cours/Dylan).</p>' +
        '<p class="dv-aide">Paramètres : plage <code>{ nom, min, max, pas }</code>, liste <code>{ nom, valeurs: [..] }</code> ou ligne de catalogue <code>{ nom, colonnes: [{ nom }], lignes: [[..]] }</code>. ' +
          'Dans l\'énoncé et les étapes du corrigé, <code>{{nom}}</code> est remplacé par la valeur tirée (virgule française automatique). ' +
          'Fonctions de calcul autorisées : ' + DevoirEngine.FONCTIONS.join(', ') + ', pi.</p>' +
        '<p class="dv-aide"><strong>Question rédigée</strong> : <code>"type": "redige"</code>, pas de <code>corrige.resultat</code>, et <code>corrige.elements: [{ id, label, attendu, points }]</code> ' +
          '(un critère noté par élément attendu ; reprendre les arguments de votre corrigé). <strong>Calcul suivi d\'une conclusion</strong> : <code>"type": "mixte"</code>, ' +
          'blocs de calcul notés, un bloc <code>"long": true</code> pour la rédaction, et les mêmes <code>elements</code>. Le barème total fait 100 points.</p>' +
      '</div>' +
      '<div class="dv-editeur-grille">' +
        '<div class="dv-editeur-source">' +
          '<label class="dv-label" for="dv-json">Exercice (JSON)</label>' +
          '<textarea id="dv-json" class="dv-json" spellcheck="false">' + e(json) + '</textarea>' +
          '<label class="ap-toggle-row"><span>Exercice actif (proposé au tirage)</span><input type="checkbox" id="dv-actif"' + (!original || original.actif !== false ? ' checked' : '') + ' /></label>' +
          '<div class="dv-boutons">' +
            '<button class="dv-btn-secondaire" onclick="DevoirAdmin._previsualiser()">Vérifier et prévisualiser</button>' +
            '<button class="ap-save-btn" id="dv-enregistrer" onclick="DevoirAdmin._enregistrerExercice()">Enregistrer</button>' +
            '<button class="dv-btn-secondaire" onclick="DevoirAdmin._setVue(\'banque\')">Annuler</button>' +
          '</div>' +
        '</div>' +
        '<div class="dv-editeur-apercu" id="dv-apercu" aria-live="polite"></div>' +
      '</div>' +
    '</div>';
  },

  _lireJson: function () {
    var ta = document.getElementById('dv-json');
    try { return { ex: JSON.parse(ta.value) }; }
    catch (err) { return { erreur: 'JSON invalide : ' + err.message }; }
  },

  _htmlMessages: function (erreurs, avertissements) {
    var e = DevoirAdmin._esc;
    var h = '';
    if (erreurs.length) h += '<div class="dv-msg dv-msg--erreur"><strong>À corriger avant d\'enregistrer</strong><ul>' + erreurs.map(function (m) { return '<li>' + e(m) + '</li>'; }).join('') + '</ul></div>';
    if (avertissements.length) h += '<div class="dv-msg dv-msg--avert"><strong>À vérifier</strong><ul>' + avertissements.map(function (m) { return '<li>' + e(m) + '</li>'; }).join('') + '</ul></div>';
    return h;
  },

  _uniteDe: function (ex, nom) {
    var u = '';
    (ex.parametres || []).forEach(function (p) {
      if (p.nom === nom && p.unite) u = p.unite;
      (p.colonnes || []).forEach(function (c) { if (c.nom === nom && c.unite) u = c.unite; });
    });
    (ex.donnees_calculees || []).forEach(function (d) { if (d.nom === nom && d.unite) u = d.unite; });
    return u;
  },

  _htmlValeurs: function (ex, valeurs) {
    var e = DevoirAdmin._esc;
    return Object.keys(valeurs).map(function (k) {
      var v = valeurs[k];
      var aff = typeof v === 'number' ? DevoirEngine.formaterNombre(v, undefined, false) : v;
      var u = DevoirAdmin._uniteDe(ex, k);
      return '<span class="dv-valeur"><span class="dv-valeur-nom">' + e(k) + '</span> = ' + e(aff) + (u ? ' ' + e(u) : '') + '</span>';
    }).join('');
  },

  _htmlVariante: function (ex, v, i) {
    var e = DevoirAdmin._esc;
    var donnees = Object.keys(v.donnees).map(function (k) {
      var def = (ex.donnees_calculees || []).find(function (d) { return d.nom === k; }) || {};
      return '<li>' + e(k) + ' = ' + e(DevoirEngine.formaterNombre(v.donnees[k], def.decimales, false)) + (def.unite ? ' ' + e(def.unite) : '') + '</li>';
    }).join('');
    return '<article class="dv-variante">' +
      '<div class="dv-variante-titre">Variante ' + (i + 1) + '</div>' +
      '<div class="dv-valeurs">' + DevoirAdmin._htmlValeurs(ex, v.valeurs) + '</div>' +
      // L'énoncé est du HTML rédigé par l'enseignant (comme le contenu des modules) : non échappé.
      '<div class="dv-enonce">' + v.enonce + '</div>' +
      '<div class="dv-corrige">' +
        '<div class="dv-corrige-titre">Corrigé (jamais envoyé à l\'étudiant)</div>' +
        (v.corrige.resultat ? '<div class="dv-resultat">Résultat attendu : <strong>' + e(v.corrige.resultat) + ' = ' + e(v.corrige.valeur_affichee) + (v.corrige.unite ? ' ' + e(v.corrige.unite) : '') + '</strong></div>' : '') +
        (v.corrige.etapes.length ? '<ol class="dv-etapes">' + v.corrige.etapes.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' : '') +
        // Question rédigée ou mixte : les éléments attendus, chacun avec ses points (texte de l'enseignant, non échappé).
        ((v.corrige.elements || []).length ? '<div class="dv-corrige-titre">Éléments de réponse attendus</div><ul class="dv-elements">' + v.corrige.elements.map(function (el) {
          return '<li><strong>' + e(el.label) + '</strong> <span class="dv-carte-meta">(' + e(el.points) + ' pts)</span> — ' + el.attendu + '</li>';
        }).join('') + '</ul>' : '') +
        (v.corrige.reponse_modele ? '<p class="dv-aide">Réponse rédigée du corrigé : ' + v.corrige.reponse_modele + '</p>' : '') +
        (donnees ? '<details class="dv-details"><summary>Toutes les données calculées</summary><ul>' + donnees + '</ul></details>' : '') +
      '</div>' +
    '</article>';
  },

  _previsualiser: function () {
    var zone = document.getElementById('dv-apercu');
    if (!zone) return false;
    var lu = DevoirAdmin._lireJson();
    if (lu.erreur) { zone.innerHTML = DevoirAdmin._htmlMessages([lu.erreur], []); return false; }
    var ex = lu.ex;
    // Motif exécutable (lot importé avant ce contrôle, ou collé dans l'éditeur) : aucun aperçu, le
    // HTML ne doit pas entrer dans la page ; l'enregistrement est refusé (_enregistrerExercice).
    var suspects = DevoirAdmin.champsExecutables(ex).map(function (t) { return DevoirAdmin.texteMotif(ex, t) + ' Retirez ce code : il est interdit dans un exercice.'; });
    if (suspects.length) { zone.innerHTML = DevoirAdmin._htmlMessages(suspects, []); return false; }
    var r = DevoirEngine.valider(ex, DevoirAdmin._calc);
    var html = DevoirAdmin._htmlMessages(r.erreurs, r.avertissements);
    if (!r.erreurs.length && DevoirEngine.estDossier(ex)) {
      // Dossier type examen (2026-12-17) : deux variantes complètes (énoncé, corrigé, barème de 400 points).
      var esc = DevoirAdmin._esc;
      html += '<div class="dv-apercu-entete"><span>Dossier d\'examen — ' + DevoirEngine.nombreVariantes(ex).toLocaleString('fr-FR') + ' variante(s) possible(s) — 4 questions, 400 points</span>' +
        '<button class="dv-btn-secondaire" onclick="DevoirAdmin._previsualiser()">Autres variantes</button></div>';
      [0, 1].forEach(function (i) {
        var d = DevoirEngine.assemblerDossier(ex, DevoirAdmin._calc);
        html += '<article class="dv-variante"><div class="dv-variante-titre">Variante ' + (i + 1) + '</div><div class="dv-enonce">' + d.enonce + '</div>' +
          '<div class="dv-corrige"><ol class="dv-etapes">' + d.corrige.etapes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol>' +
          '<div class="dv-corrige-titre">Barème</div><ul class="dv-elements">' + d.bareme.map(function (c) {
            return '<li><strong>' + esc(c.label) + '</strong> <span class="dv-carte-meta">(' + esc(c.points) + ' pts)</span> — ' + c.attendu + '</li>';
          }).join('') + '</ul></div></article>';
      });
    } else if (!r.erreurs.length) {
      var res = DevoirEngine.variantesDistinctes(ex, DevoirAdmin._calc, DevoirAdmin.NB_VARIANTES);
      var e = DevoirAdmin._esc;
      html += '<div class="dv-apercu-entete"><span>' + e(DevoirAdmin.libelleType(ex)) + ' — ' + res.possibles.toLocaleString('fr-FR') + ' variante(s) possible(s) — barème : ' +
        DevoirEngine.baremeDe(ex).map(function (b) { return e(b.label) + ' ' + e(b.points); }).join(' · ') + '</span>' +
        '<button class="dv-btn-secondaire" onclick="DevoirAdmin._previsualiser()">Autres variantes</button></div>';
      html += res.variantes.map(function (v, i) { return DevoirAdmin._htmlVariante(ex, v, i); }).join('');
    }
    zone.innerHTML = html;
    DevoirAdmin._katex();
    return !r.erreurs.length;
  },

  _enregistrerExercice: async function () {
    if (!DevoirAdmin._previsualiser()) { DevoirAdmin._toast('Corrigez les erreurs signalées avant d\'enregistrer.', 'error'); return; }
    var ex = DevoirAdmin._lireJson().ex;
    var original = DevoirAdmin._edition.original;
    var actif = document.getElementById('dv-actif').checked;
    var btn = document.getElementById('dv-enregistrer');
    if (original && ex.id !== original.id) {
      DevoirAdmin._toast('L\'identifiant d\'un exercice enregistré ne change pas (il restera lié aux copies). Remettez « ' + original.id + ' ».', 'error');
      return;
    }
    btn.disabled = true;
    try {
      if (!original && await DevoirStore.exerciceExiste(ex.id)) {
        DevoirAdmin._toast('Un exercice porte déjà l\'identifiant « ' + ex.id + ' ».', 'error');
        btn.disabled = false;
        return;
      }
      await DevoirStore.saveExercice(ex, actif, original ? original.created_at : null);
      if (DevoirAdmin._edition.brouillon) {
        // Retiré de la file par identifiant (l'id a pu être corrigé dans l'éditeur)
        var idFile = DevoirAdmin._edition.brouillon.id;
        DevoirAdmin._ecrireFile(DevoirAdmin._lireFile().filter(function (x) { return x.id !== idFile && x.id !== ex.id; }));
      }
      DevoirAdmin._toast('Exercice enregistré.', 'success');
      DevoirAdmin._exercices = await DevoirStore.listExercices();
      DevoirAdmin._setVue('banque');
    } catch (err) {
      console.error('[DevoirAdmin] enregistrement exercice :', err);
      DevoirAdmin._toast('Échec de l\'enregistrement : ' + (err.message || err.code), 'error');
      btn.disabled = false;
    }
  },

  _basculerActif: async function (id) {
    var ex = DevoirAdmin._exercices.find(function (x) { return x.id === id; });
    if (!ex) return;
    try {
      await DevoirStore.setExerciceActif(id, ex.actif === false);
      ex.actif = ex.actif === false;
      DevoirAdmin._renderVue();
    } catch (err) {
      DevoirAdmin._toast('Échec : ' + (err.message || err.code), 'error');
    }
  },

  // ══ Confirmation des suppressions définitives ═══════════════════════════════
  // Décision de Dylan (2026-12-10) : une suppression ne part jamais sur un simple « OK ». Il faut
  // taper « supprimer », suivi du nom quand l'élément est une personne ou une classe
  // (« supprimer Xavier X. »). Majuscules et espaces en trop ne comptent pas.
  _saisieConforme: function (saisie, attendu) {
    // Accents indifférents (2026-12-17) : « supprimer 2 entrainements » vaut « supprimer 2 entraînements ».
    var n = function (x) { return String(x == null ? '' : x).trim().replace(/\s+/g, ' ').toLocaleLowerCase('fr').normalize('NFD').replace(/[̀-ͯ]/g, ''); };
    return saisie !== null && saisie !== undefined && n(saisie) === n(attendu);
  },
  // question : ce qui sera effacé ; nom : facultatif. Vrai si la saisie correspond ; sinon, message
  // et rien n'est fait (Annuler : aucun message).
  _confirmerSuppression: function (question, nom) {
    var attendu = 'supprimer' + (nom ? ' ' + String(nom).trim() : '');
    var saisie = prompt(question + '\n\nPour confirmer, tapez : ' + attendu);
    if (saisie === null) return false;
    if (!DevoirAdmin._saisieConforme(saisie, attendu)) {
      DevoirAdmin._toast('Vous n\'avez pas tapé « ' + attendu + ' » : rien n\'a été supprimé.', 'error');
      return false;
    }
    return true;
  },

  // ── Suppression de plusieurs séances à la fois (2026-12-17) ────────────────────
  // Listes Évaluations, séances de TD, entraînements : une case par séance supprimable (jamais une
  // séance ouverte, que deleteSession refuse), « Tout sélectionner », « Supprimer la sélection (N) ».
  // groupe : 'eval', 'td' ou 'ent' ; la sélection survit aux reconstructions de la liste.
  _selection: {},

  _selectionDe: function (groupe) {
    var D = DevoirAdmin;
    if (!D._selection[groupe]) D._selection[groupe] = {};
    return D._selection[groupe];
  },

  // Séance supprimable : tout statut sauf « ouverte ».
  _supprimable: function (s) { return !!s && s.statut !== 'ouverte'; },

  // Ne garde que les séances encore présentes et supprimables (liste relue, séance rouverte…).
  _nettoyerSelection: function (groupe, sessions) {
    var D = DevoirAdmin;
    var sel = D._selectionDe(groupe);
    var valides = {};
    (sessions || []).forEach(function (s) { if (D._supprimable(s)) valides[s.id] = true; });
    Object.keys(sel).forEach(function (id) { if (!valides[id]) delete sel[id]; });
    return sel;
  },

  _htmlCaseSelection: function (groupe, s) {
    var D = DevoirAdmin;
    var e = D._esc;
    // Séance ouverte : place gardée, pour que les titres de la liste restent alignés.
    if (!D._supprimable(s)) return '<span class="dv-sel-case dv-sel-case--vide" aria-hidden="true"></span>';
    var coche = !!D._selectionDe(groupe)[s.id];
    return '<label class="dv-sel-case" title="Sélectionner pour supprimer">' +
      '<input type="checkbox" data-groupe="' + e(groupe) + '" data-id="' + e(s.id) + '"' + (coche ? ' checked' : '') +
      ' onchange="DevoirAdmin._basculerSelection(\'' + e(groupe) + '\', \'' + e(s.id) + '\', this.checked)"' +
      ' aria-label="Sélectionner « ' + e(s.titre || '') + ' »" /></label>';
  },

  // Barre au-dessus de la liste ; rien s'il n'y a aucune séance supprimable. fonction : nom global
  // de la fonction de suppression du module (ex. 'DevoirSessions._supprimerSelection').
  _htmlBarreSelection: function (groupe, sessions, fonction) {
    var D = DevoirAdmin;
    var e = D._esc;
    var supprimables = (sessions || []).filter(D._supprimable);
    if (!supprimables.length) return '';
    var sel = D._nettoyerSelection(groupe, sessions);
    var n = Object.keys(sel).length;
    return '<div class="dv-sel-barre" data-groupe="' + e(groupe) + '">' +
      '<label class="dv-sel-tout"><input type="checkbox" id="dv-sel-tout-' + e(groupe) + '"' +
        (n && n === supprimables.length ? ' checked' : '') +
        ' onchange="DevoirAdmin._toutSelectionner(\'' + e(groupe) + '\', this.checked)" /> Tout sélectionner</label>' +
      '<button type="button" class="ap-reject-btn dv-sel-supprimer" id="dv-sel-supprimer-' + e(groupe) + '"' + (n ? '' : ' disabled') +
        ' onclick="' + e(fonction) + '()">Supprimer la sélection (' + n + ')</button>' +
      '<span class="dv-aide dv-sel-aide">Une séance ouverte ne se supprime pas : fermez-la d\'abord.</span>' +
    '</div>';
  },

  _basculerSelection: function (groupe, id, coche) {
    var sel = DevoirAdmin._selectionDe(groupe);
    if (coche) sel[id] = true; else delete sel[id];
    DevoirAdmin._majBarreSelection(groupe);
  },

  _toutSelectionner: function (groupe, coche) {
    var D = DevoirAdmin;
    var sel = D._selectionDe(groupe);
    Array.prototype.forEach.call(document.querySelectorAll('.dv-sel-case input[data-groupe="' + groupe + '"]'), function (c) {
      c.checked = coche;
      var id = c.getAttribute('data-id');
      if (coche) sel[id] = true; else delete sel[id];
    });
    D._majBarreSelection(groupe);
  },

  // Compteur du bouton et case « Tout sélectionner », sans reconstruire la liste.
  _majBarreSelection: function (groupe) {
    var cases = document.querySelectorAll('.dv-sel-case input[data-groupe="' + groupe + '"]');
    var n = Array.prototype.filter.call(cases, function (c) { return c.checked; }).length;
    var bouton = document.getElementById('dv-sel-supprimer-' + groupe);
    if (bouton) { bouton.textContent = 'Supprimer la sélection (' + n + ')'; bouton.disabled = !n; }
    var tout = document.getElementById('dv-sel-tout-' + groupe);
    if (tout) tout.checked = n > 0 && n === cases.length;
  },

  // Séances choisies du groupe, dans l'ordre de la liste.
  _selectionnees: function (groupe, sessions) {
    var sel = DevoirAdmin._nettoyerSelection(groupe, sessions);
    return (sessions || []).filter(function (s) { return sel[s.id]; });
  },

  // Confirmation unique en tapant « supprimer N <pluriel> » (règle des suppressions, 2026-12-10),
  // puis deleteSession une à une. Renvoie null si rien n'a été tenté (aucune séance, confirmation
  // refusée), sinon le nombre de séances supprimées (la liste est alors à relire).
  // libelle : { singulier, pluriel, detail, feminin } (detail : ce qui est effacé avec chaque séance).
  _supprimerSessions: async function (groupe, choisies, libelle) {
    var D = DevoirAdmin;
    if (!choisies.length) return null;
    var n = choisies.length;
    var mot = n > 1 ? libelle.pluriel : libelle.singulier;
    var liste = choisies.slice(0, 15).map(function (s) { return '• ' + (s.titre || '') + (s.classe_nom ? ' (' + s.classe_nom + ')' : ''); }).join('\n') +
      (n > 15 ? '\n… et ' + (n - 15) + ' autre(s)' : '');
    if (!D._confirmerSuppression('Supprimer définitivement ' + n + ' ' + mot + ' ?\n\n' + liste + '\n\n' + libelle.detail, n + ' ' + mot)) return null;
    var bouton = document.getElementById('dv-sel-supprimer-' + groupe);
    if (bouton) { bouton.disabled = true; bouton.textContent = 'Suppression en cours…'; }
    var faites = 0;
    var echecs = [];
    for (var i = 0; i < choisies.length; i++) {
      try {
        await DevoirFirebase.appeler('deleteSession', { session_id: choisies[i].id });
        faites++;
        delete D._selectionDe(groupe)[choisies[i].id];
      } catch (err) {
        console.error('[DevoirAdmin] deleteSession ' + choisies[i].id + ' :', err);
        echecs.push((choisies[i].titre || choisies[i].id) + ' : ' + (err.message || 'refusé'));
      }
    }
    if (faites) D._toast(faites + ' ' + (faites > 1 ? libelle.pluriel : libelle.singulier) + ' supprimé' + (libelle.feminin ? 'e' : '') + (faites > 1 ? 's' : '') + '.', 'success');
    if (echecs.length) D._toast('Non supprimé' + (echecs.length > 1 ? 's' : '') + ' : ' + echecs.join(' ; '), 'error');
    return faites;
  },

  _supprimerExercice: async function (id) {
    if (!DevoirAdmin._confirmerSuppression('Supprimer définitivement l\'exercice « ' + id + ' » de la banque ?\n\nPour le retirer du tirage sans le perdre, préférez « Désactiver ».')) return;
    try {
      await DevoirStore.deleteExercice(id);
      DevoirAdmin._exercices = DevoirAdmin._exercices.filter(function (x) { return x.id !== id; });
      DevoirAdmin._renderVue();
    } catch (err) {
      DevoirAdmin._toast('Échec : ' + (err.message || err.code), 'error');
    }
  },

  // ══ Classes ════════════════════════════════════════════════════════════════
  _htmlListeClasses: function () {
    var e = DevoirAdmin._esc;
    var html = '<div class="dv-toolbar"><button class="ap-save-btn" onclick="DevoirAdmin._ouvrirClasse(null)">+ Nouvelle classe</button></div>';
    if (!DevoirAdmin._classes.length) return html + '<p class="dv-vide">Aucune classe. Créez-en une et collez la liste des noms, un par ligne.</p>';
    html += '<div class="dv-liste">';
    DevoirAdmin._classes.forEach(function (c) {
      var etu = c.etudiants || [];
      var actifs = etu.filter(function (s) { return s.actif !== false; }).length;
      html +=
        '<div class="dv-carte">' +
          '<div class="dv-carte-info">' +
            '<div class="dv-carte-titre">' + e(c.nom) + '</div>' +
            '<div class="dv-carte-meta">' + e(c.annee_scolaire) + ' · ' + actifs + ' étudiant' + (actifs > 1 ? 's' : '') + ' actif' + (actifs > 1 ? 's' : '') +
              (c.code_td ? ' · code des TD : ' + e(c.code_td) : '') + '</div>' +
          '</div>' +
          '<div class="dv-carte-actions">' +
            '<button class="ap-save-btn" onclick="DevoirAdmin._ouvrirClasse(\'' + e(c.id) + '\')">Modifier</button>' +
            '<button class="ap-reject-btn" onclick="DevoirAdmin._supprimerClasse(\'' + e(c.id) + '\')">Supprimer</button>' +
          '</div>' +
        '</div>';
    });
    return html + '</div>';
  },

  _ouvrirClasse: function (id) {
    var c = id ? DevoirAdmin._classes.find(function (x) { return x.id === id; }) : null;
    var copie = c ? JSON.parse(JSON.stringify({ id: c.id, nom: c.nom, annee_scolaire: c.annee_scolaire, code_td: c.code_td || '', etudiants: c.etudiants || [] }))
      : { id: null, nom: '', annee_scolaire: DevoirAdmin._anneeScolaire(), code_td: '', etudiants: [] };
    DevoirAdmin._edition = { type: 'classe', classe: copie };
    DevoirAdmin._renderVue();
  },

  _htmlEditeurClasse: function () {
    var e = DevoirAdmin._esc;
    var c = DevoirAdmin._edition.classe;
    // Un étudiant déjà enregistré peut avoir des copies : on ne le « retire » pas de la liste (ses
    // données resteraient, sans plus aucun moyen de les effacer), on le supprime avec ses données.
    var enregistre = DevoirAdmin._etudiantEnregistre;
    var lignes = c.etudiants.map(function (s, i) {
      return '<tr>' +
        '<td><input class="dv-input" aria-label="Nom affiché" value="' + e(s.nom) + '" oninput="DevoirAdmin._majEtudiant(' + i + ', \'nom\', this.value)" /></td>' +
        '<td class="dv-centre"><input type="checkbox" aria-label="Actif"' + (s.actif !== false ? ' checked' : '') + ' onchange="DevoirAdmin._majEtudiant(' + i + ', \'actif\', this.checked)" /></td>' +
        '<td>' + (enregistre(c.id, s.id)
          ? '<button class="dv-btn-lien dv-supprimer-etudiant" data-etudiant="' + e(s.id) + '" onclick="DevoirAdmin._supprimerEtudiant(\'' + e(s.id) + '\')">Supprimer ses données</button>'
          : '<button class="dv-btn-lien" onclick="DevoirAdmin._retirerEtudiant(' + i + ')">Retirer</button>') + '</td>' +
      '</tr>';
    }).join('');
    return '<div class="dv-editeur">' +
      '<h3 class="dv-h3">' + (c.id ? 'Modifier la classe' : 'Nouvelle classe') + '</h3>' +
      '<div class="dv-champs">' +
        '<label class="dv-label">Nom de la classe<input class="dv-input" id="dv-classe-nom" value="' + e(c.nom) + '" placeholder="BTS FED 2e année" oninput="DevoirAdmin._edition.classe.nom = this.value" /></label>' +
        '<label class="dv-label">Année scolaire<input class="dv-input" id="dv-classe-annee" value="' + e(c.annee_scolaire) + '" placeholder="2026-2027" oninput="DevoirAdmin._edition.classe.annee_scolaire = this.value" /></label>' +
      '</div>' +
      '<label class="dv-label dv-label--court">Code des TD<input class="dv-input" id="dv-classe-code-td" value="' + e(c.code_td) + '" placeholder="BTS1" maxlength="20" autocomplete="off" spellcheck="false" oninput="DevoirAdmin._edition.classe.code_td = this.value" /></label>' +
      '<p class="dv-aide">Code fixe que les étudiants de la classe tapent pour entrer dans l\'espace TD (2 à 12 lettres ou chiffres, par exemple BTS1). Laissez vide si la classe ne fait pas de TD.</p>' +
      (c.etudiants.length
        ? '<table class="dv-table"><thead><tr><th>Nom affiché (prénom et initiale suffisent)</th><th>Actif</th><th></th></tr></thead><tbody>' + lignes + '</tbody></table>' +
          '<p class="dv-aide">Pour un étudiant qui quitte la classe en cours d\'année, décochez « Actif » : ses copies et ses notes restent rattachées à son nom. ' +
          '« Supprimer ses données » l\'efface définitivement, avec ses copies, notes et corrections de tous les devoirs, TD et entraînements de la classe.</p>'
        : '<p class="dv-vide">Aucun étudiant pour l\'instant.</p>') +
      '<label class="dv-label" for="dv-ajout-noms">Ajouter des étudiants (un nom par ligne)</label>' +
      '<textarea id="dv-ajout-noms" class="dv-textarea" rows="4" placeholder="Alice M.&#10;Bilal K."></textarea>' +
      '<div class="dv-boutons">' +
        '<button class="dv-btn-secondaire" onclick="DevoirAdmin._ajouterEtudiants()">Ajouter à la liste</button>' +
      '</div>' +
      '<div class="dv-boutons dv-boutons--fin">' +
        '<button class="ap-save-btn" id="dv-enregistrer-classe" onclick="DevoirAdmin._enregistrerClasse()">Enregistrer la classe</button>' +
        '<button class="dv-btn-secondaire" onclick="DevoirAdmin._setVue(\'classes\')">Annuler</button>' +
      '</div>' +
    '</div>';
  },

  _majEtudiant: function (i, champ, valeur) {
    var s = DevoirAdmin._edition.classe.etudiants[i];
    if (s) s[champ] = valeur;
  },

  _retirerEtudiant: function (i) {
    DevoirAdmin._edition.classe.etudiants.splice(i, 1);
    DevoirAdmin._renderVue();
  },

  _ajouterEtudiants: function () {
    var ta = document.getElementById('dv-ajout-noms');
    var noms = ta.value.split(/\r?\n/).map(function (n) { return n.trim(); }).filter(Boolean);
    if (!noms.length) return;
    noms.forEach(function (nom) {
      DevoirAdmin._edition.classe.etudiants.push({ id: DevoirStore.nouvelId('devoir_classes'), nom: nom, actif: true });
    });
    DevoirAdmin._renderVue();
  },

  // Code des TD tel qu'il est enregistré et comparé : sans espaces autour, en majuscules.
  _normaliserCodeTd: function (code) { return String(code || '').trim().toUpperCase(); },

  // classes : liste à jour des classes enregistrées (unicité du code des TD).
  _validerClasse: function (c, classes) {
    var erreurs = [];
    if (!c.nom.trim()) erreurs.push('Le nom de la classe est obligatoire.');
    if (!/^\d{4}-\d{4}$/.test(c.annee_scolaire.trim())) erreurs.push('Année scolaire au format 2026-2027.');
    var code = DevoirAdmin._normaliserCodeTd(c.code_td);
    if (code && !/^[A-Z0-9]{2,12}$/.test(code)) erreurs.push('Code des TD : 2 à 12 lettres ou chiffres, sans espace.');
    else if (code) {
      var autre = (classes || []).find(function (x) { return x.id !== c.id && DevoirAdmin._normaliserCodeTd(x.code_td) === code; });
      if (autre) erreurs.push('Ce code est déjà utilisé par la classe ' + autre.nom + '.');
    }
    var vus = {};
    c.etudiants.forEach(function (s, i) {
      var cle = s.nom.trim().toLocaleLowerCase('fr');
      if (!cle) erreurs.push('Ligne ' + (i + 1) + ' : nom vide.');
      else if (vus[cle]) erreurs.push('« ' + s.nom.trim() + ' » apparaît deux fois : les étudiants doivent pouvoir se reconnaître dans la liste.');
      vus[cle] = true;
    });
    return erreurs;
  },

  _enregistrerClasse: async function () {
    var c = DevoirAdmin._edition.classe;
    var reste = document.getElementById('dv-ajout-noms');
    if (reste && reste.value.trim()) { DevoirAdmin._toast('Des noms restent dans la zone d\'ajout : cliquez d\'abord sur « Ajouter à la liste ».', 'error'); return; }
    var btn = document.getElementById('dv-enregistrer-classe');
    btn.disabled = true;
    try {
      // Liste relue juste avant : le code des TD doit être unique parmi les classes enregistrées.
      var erreurs = DevoirAdmin._validerClasse(c, await DevoirStore.listClasses());
      if (erreurs.length) { DevoirAdmin._toast(erreurs[0], 'error'); btn.disabled = false; return; }
      await DevoirStore.saveClasse({
        id: c.id,
        nom: c.nom.trim(),
        annee_scolaire: c.annee_scolaire.trim(),
        code_td: DevoirAdmin._normaliserCodeTd(c.code_td) || null,
        // « Mode Dys » retiré (2026-12-15, case sans effet) : une classe enregistrée avec l'ancien
        // champ mode_dys reste lisible ; il disparaît au prochain enregistrement.
        etudiants: c.etudiants.map(function (s) { return { id: s.id, nom: s.nom.trim(), actif: s.actif !== false }; })
      });
      DevoirAdmin._toast('Classe enregistrée.', 'success');
      DevoirAdmin._classes = await DevoirStore.listClasses();
      DevoirAdmin._setVue('classes');
    } catch (err) {
      console.error('[DevoirAdmin] enregistrement classe :', err);
      DevoirAdmin._toast('Échec de l\'enregistrement : ' + (err.message || err.code), 'error');
      btn.disabled = false;
    }
  },

  // Vrai si l'étudiant figure dans la classe telle qu'elle est enregistrée (et pas seulement
  // dans l'éditeur, comme un nom tout juste ajouté).
  _etudiantEnregistre: function (classeId, etudiantId) {
    var c = classeId && DevoirAdmin._classes.find(function (x) { return x.id === classeId; });
    return !!(c && (c.etudiants || []).some(function (s) { return s.id === etudiantId; }));
  },

  // Suppression d'une classe ou d'un étudiant avec toutes leurs données (fonctions deleteClass et
  // deleteStudent, décision de Dylan du 2026-12-10) : confirmées en tapant « supprimer » et le nom.
  _supprimerClasse: async function (id) {
    var c = DevoirAdmin._classes.find(function (x) { return x.id === id; });
    if (!c) return;
    if (!DevoirAdmin._confirmerSuppression('Supprimer la classe « ' + c.nom + ' » et toutes ses données ?\n\n' +
      'Tout est effacé définitivement : la liste des noms, les évaluations, TD et entraînements de la classe, avec leurs copies, notes, corrections, captures et leur journal. ' +
      'Les devoirs encore ouverts doivent d\'abord être fermés.', c.nom)) return;
    try {
      var r = await DevoirFirebase.appeler('deleteClass', { classe_id: id }) || {};
      var n = r.devoirs_supprimes || 0, m = r.copies_supprimees || 0;
      DevoirAdmin._toast('Classe « ' + c.nom + ' » supprimée avec ses données (' + n + ' devoir' + (n > 1 ? 's' : '') + ', ' + m + ' copie' + (m > 1 ? 's' : '') + ').', 'success');
      DevoirAdmin._classes = await DevoirStore.listClasses();
      DevoirAdmin._renderVue();
    } catch (err) {
      console.error('[DevoirAdmin] suppression de la classe :', err);
      DevoirAdmin._toast(err.message || 'Suppression impossible.', 'error');
    }
  },

  _supprimerEtudiant: async function (etudiantId) {
    var ed = DevoirAdmin._edition && DevoirAdmin._edition.classe;
    var c = ed && DevoirAdmin._classes.find(function (x) { return x.id === ed.id; });
    var s = c && (c.etudiants || []).find(function (x) { return x.id === etudiantId; });
    if (!s) return;
    if (!DevoirAdmin._confirmerSuppression('Supprimer « ' + s.nom + ' » et toutes ses données ?\n\n' +
      'Sont effacés définitivement : ses copies de toutes les évaluations, TD et entraînements de la classe, avec notes, corrections et captures, son journal, ' +
      'et son nom dans la classe et dans les devoirs passés.', s.nom)) return;
    try {
      var r = await DevoirFirebase.appeler('deleteStudent', { classe_id: ed.id, etudiant_id: etudiantId }) || {};
      var m = r.copies_supprimees || 0;
      DevoirAdmin._toast('« ' + s.nom + ' » supprimé avec ses données (' + m + ' copie' + (m > 1 ? 's' : '') + ').', 'success');
      // Les autres modifications en cours dans l'éditeur sont gardées : seul ce nom disparaît.
      ed.etudiants = ed.etudiants.filter(function (x) { return x.id !== etudiantId; });
      DevoirAdmin._classes = await DevoirStore.listClasses();
      DevoirAdmin._renderVue();
    } catch (err) {
      console.error('[DevoirAdmin] suppression de l\'étudiant :', err);
      DevoirAdmin._toast(err.message || 'Suppression impossible.', 'error');
    }
  }
};

// Action envoyée au serveur (DevoirFirebase.appeler, chargé avant ce fichier) : bandeau à relire,
// et liste des évaluations relue avant d'être réaffichée (pas d'ancien état montré après une
// suppression, un archivage, une création…).
if (typeof DevoirFirebase !== 'undefined' && DevoirFirebase.apresAppel) DevoirFirebase.apresAppel(function () {
  DevoirAdmin.invaliderACorriger();
  if (typeof DevoirSessions !== 'undefined') DevoirSessions._sessionsLues = false;
});
if (typeof module !== 'undefined' && module.exports) module.exports = DevoirAdmin;
