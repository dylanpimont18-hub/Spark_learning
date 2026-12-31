// Sous-onglet « Évaluations » de l'onglet Devoirs (panneau admin) : création d'une session de
// devoir, ouverture (code à donner à la classe) et tableau de bord en direct pendant l'épreuve.
// Les séances de TD (type « td ») ont leur propre sous-onglet : DevoirTdAdmin.
// Lecture : DevoirStore (Firestore, temps réel). Toute action passe par une Cloud Function
// (DevoirFirebase.appeler) : le serveur décide du code, du temps et des statuts.
var DevoirSessions = {
  _zone: null,
  _vue: 'liste',           // 'liste' | 'creation' | 'direct' | 'correction' (DevoirCorrection)
  _sessions: [],
  _sessionsLues: false,    // liste lue au moins une fois : affichée tout de suite au retour
  _session: null,          // session affichée dans le tableau de bord
  _copies: [],
  _evenements: [],
  _ecoutes: [],
  _tic: null,
  _dernierSync: 0,
  _selection: {},          // exercices cochés dans le formulaire de création
  _filtre: '',
  _origine: '',   // '' = tous, 'ds' = questions de devoir surveillé, 'td' = entraînement
  _niveau: '',    // clé de NIVEAUX
  _genre: '',     // '' = calculs et questions rédigées, 'calcul', 'redige'
  _papier: false, // inclure les exercices à diagramme papier
  _titreAuto: true,
  _reglesCreation: null,   // règles anti-triche du formulaire de création (DevoirAntitriche.normaliser)
  _prefill: null,          // devoir dupliqué : { titre, classe_id, n, duree }
  _echecsDepart: null,     // départs impossibles au lancement : { session_id, liste: [{ copie_id, nom, message }] }
  // Suivi en direct (2026-12-15) : copie d'un étudiant affichée dans le panneau « Voir » (#ds-voir,
  // hors de la zone reconstruite à chaque brouillon) ; repères dépliés ; dernier HTML posé.
  _voirEtudiant: null,
  _voirOuverts: {},
  _voirHtml: '',

  LIBELLES_STATUT: { brouillon: 'brouillon', ouverte: 'ouverte', terminee: 'terminée', archivee: 'archivée' },
  LIBELLES_COPIE: { en_attente: 'prêt', connecte: 'connecté', en_cours: 'en cours', rendue: 'rendu', rendue_auto: 'rendu (temps écoulé)', verrouillee: 'verrouillé' },

  _esc: function (s) { return DevoirOutils.esc(s); },
  _toast: function (m, t) { DevoirOutils.toast(m, t); },
  _ms: function (ts) { return DevoirOutils.ms(ts); },
  _heure: function (ts) {
    var ms = DevoirSessions._ms(ts);
    return ms ? new Date(ms).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '';
  },
  _secondes: function (ms) {
    if (!ms && ms !== 0) return '';
    return ms < 60000 ? String(Math.round(ms / 100) / 10).replace('.', ',') + ' s' : DevoirSessions._duree(ms);
  },
  _duree: function (ms) {
    var s = Math.max(0, Math.ceil(ms / 1000));
    return (s >= 3600 ? Math.floor(s / 3600) + ' h ' : '') + String(Math.floor((s % 3600) / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  },

  _action: function (nom, donnees, succes) { return DevoirAdmin._action(nom, donnees, succes, 'DevoirSessions'); },

  // ── Entrée et sortie (appelées par DevoirAdmin) ──────────────────────────────
  render: async function (zone) {
    DevoirSessions._zone = zone;
    if (DevoirSessions._vue === 'direct' && DevoirSessions._session) return DevoirSessions._ouvrirDirect(DevoirSessions._session.id);
    if (DevoirSessions._vue === 'correction') DevoirSessions._vue = 'liste';
    // Liste déjà lue (2026-12-19) : affichée tout de suite, puis relue ; refaite seulement si elle
    // a changé et si l'écran est toujours cette liste (rien ne bouge sous le doigt sinon).
    var deja = DevoirSessions._sessionsLues && DevoirSessions._vue === 'liste';
    if (deja) DevoirSessions._afficher();
    else zone.innerHTML = '<div class="ap-loading">Chargement...</div>';
    var avant = deja ? JSON.stringify(DevoirSessions._sessions) : null;
    var lues;
    try {
      // TD et entraînements ont leur place dans le sous-onglet « TD ».
      lues = (await DevoirStore.listSessions()).filter(function (s) { return s.type !== 'td' && s.type !== 'entrainement'; });
    } catch (err) {
      if (deja) { console.error('[DevoirSessions] relecture de la liste :', err); return; }
      if (DevoirSessions._zone === zone) zone.innerHTML = '<p class="dv-vide">Impossible de lire les sessions : ' + DevoirSessions._esc(err.message || err.code) + '</p>';
      return;
    }
    // Entre-temps, autre écran (devoir ouvert, création, autre sous-onglet) : il garde la main.
    if (DevoirSessions._zone !== zone || !document.body.contains(zone)) return;
    if (deja && DevoirSessions._vue !== 'liste') { DevoirSessions._sessions = lues; return; }
    DevoirSessions._sessions = lues;
    DevoirSessions._sessionsLues = true;
    if (deja && JSON.stringify(lues) === avant) return;
    DevoirSessions._afficher();
  },

  quitter: function () {
    DevoirSessions._ecoutes.forEach(function (stop) { stop(); });
    DevoirSessions._ecoutes = [];
    if (DevoirSessions._tic) { clearInterval(DevoirSessions._tic); DevoirSessions._tic = null; }
    DevoirSessions._retirerVoir();
    DevoirCorrection.quitter();
  },

  _afficher: function () {
    var S = DevoirSessions;
    if (!S._zone || !document.body.contains(S._zone)) { S.quitter(); return; }
    if (S._vue === 'correction') return;      // écran tenu par DevoirCorrection
    if (S._vue === 'creation') S._zone.innerHTML = S._htmlCreation();
    else if (S._vue === 'direct') {
      // Le tableau se reconstruit à chaque brouillon reçu : une saisie en cours dans le bloc des
      // règles (délai, remplacements) garde sa valeur et le focus.
      var actif = document.activeElement;
      var garde = actif && actif.id && actif.closest && actif.closest('.ds-regles') ? { id: actif.id, valeur: actif.value } : null;
      S._zone.innerHTML = S._htmlDirect();
      S._majTemps();
      var champ = garde && document.getElementById(garde.id);
      if (champ) { if (champ.type === 'number') champ.value = garde.valeur; champ.focus(); }
      S._majVoir();   // panneau « Voir » : hors du tableau, remis à jour s'il a changé
    }
    else S._zone.innerHTML = S._htmlListe();
  },

  _retourListe: function () {
    DevoirSessions.quitter();
    DevoirSessions._vue = 'liste';
    DevoirSessions._session = null;
    DevoirSessions._voirEtudiant = null;
    DevoirSessions.render(DevoirSessions._zone);
  },

  // ── Liste ──────────────────────────────────────────────────────────────────
  _htmlListe: function () {
    var S = DevoirSessions;
    var e = S._esc;
    var html = '<div class="dv-toolbar"><button class="ap-save-btn" onclick="DevoirSessions._nouvelle()">+ Nouveau devoir</button></div>';
    if (!S._sessions.length) {
      return html + '<p class="dv-vide">Aucune session. Une session associe une classe, une sélection d\'exercices et une durée ; à son ouverture, elle reçoit un code à donner aux étudiants.</p>';
    }
    html += DevoirAdmin._htmlBarreSelection('eval', S._sessions, 'DevoirSessions._supprimerSelection');
    html += '<div class="dv-liste">';
    S._sessions.forEach(function (s) {
      var actions = '';
      if (s.statut === 'brouillon') {
        actions = '<button class="ap-save-btn" onclick="DevoirSessions._ouvrir(\'' + e(s.id) + '\')">Ouvrir la session</button>' +
          '<button class="ap-reject-btn" onclick="DevoirSessions._supprimer(\'' + e(s.id) + '\')">Supprimer</button>';
      } else {
        actions = '<button class="ap-save-btn" onclick="DevoirSessions._ouvrirDirect(\'' + e(s.id) + '\')">' + (s.statut === 'ouverte' ? 'Tableau de bord' : 'Voir les copies') + '</button>';
        actions += '<button class="ap-save-btn" onclick="DevoirSessions._corriger(\'' + e(s.id) + '\')">Corriger</button>';
        if (s.statut === 'terminee') actions += '<button class="dv-btn-secondaire" onclick="DevoirSessions._archiver(\'' + e(s.id) + '\')">Archiver</button>';
        if (s.statut !== 'ouverte') actions += '<button class="ap-reject-btn dv-supprimer-devoir" onclick="DevoirSessions._supprimerDevoir(\'' + e(s.id) + '\')">Supprimer</button>';
      }
      actions += '<button class="dv-btn-secondaire" onclick="DevoirSessions._dupliquer(\'' + e(s.id) + '\')" title="Nouveau devoir avec les mêmes exercices et les mêmes règles">Dupliquer</button>';
      html +=
        '<div class="dv-carte' + (s.statut === 'archivee' ? ' dv-carte--inactive' : '') + '" data-session="' + e(s.id) + '">' +
          DevoirAdmin._htmlCaseSelection('eval', s) +
          '<div class="dv-carte-info">' +
            '<div class="dv-carte-titre">' + e(s.titre) + ' <span class="dv-etat dv-etat--' + (s.statut === 'ouverte' ? 'ok' : 'info') + '">' + e(S.LIBELLES_STATUT[s.statut] || s.statut) + '</span>' +
              (s.statut === 'ouverte' && s.code ? ' <span class="dv-code-mini">' + e(s.code) + '</span>' : '') + '</div>' +
            '<div class="dv-carte-meta">' + e(s.classe_nom) + ' · ' + (s.etudiants || []).length + ' étudiants · ' + e(s.exercices_par_etudiant) + ' exercice(s) parmi ' + (s.exercice_ids || []).length +
              (s.cours && (s.cours.ids || []).length ? ' · ' + e(s.cours.nb || 3) + ' questions de cours parmi ' + s.cours.ids.length : '') +
              ' · ' + e(s.duree_minutes) + ' min</div>' +
            '<div class="dv-carte-meta">' + e(DevoirAntitriche.resume(DevoirAntitriche.deCopie(s))) + '</div>' +
          '</div>' +
          '<div class="dv-carte-actions">' + actions + '</div>' +
        '</div>';
    });
    return html + '</div>';
  },

  _ouvrir: async function (id) {
    if (!confirm('Ouvrir cette session ? Elle recevra un code, et les étudiants pourront choisir leur nom. L\'épreuve ne démarre que lorsque vous la lancez.')) return;
    var r = await DevoirSessions._action('updateSession', { session_id: id, action: 'ouvrir' }, 'Session ouverte.');
    if (r) DevoirSessions._ouvrirDirect(id);
  },

  _supprimer: async function (id) {
    var s = DevoirSessions._sessions.find(function (x) { return x.id === id; }) || {};
    if (!DevoirAdmin._confirmerSuppression('Supprimer la session en brouillon « ' + (s.titre || '') + ' » ?')) return;
    if (await DevoirSessions._action('updateSession', { session_id: id, action: 'supprimer' }, 'Session supprimée.')) DevoirSessions._retourListe();
  },

  // Devoir fermé ou archivé (essai, erreur…) : séance et copies effacées définitivement (deleteSession).
  _supprimerDevoir: async function (id) {
    var s = DevoirSessions._sessions.find(function (x) { return x.id === id; }) || {};
    if (!DevoirAdmin._confirmerSuppression('Supprimer définitivement le devoir « ' + (s.titre || '') + ' » (' + (s.classe_nom || '') + ') ?\n\n' +
      'Toutes ses copies, corrections et notes seront effacées, et disparaîtront du Suivi.')) return;
    var r = await DevoirSessions._action('deleteSession', { session_id: id }, 'Devoir supprimé.');
    if (r) DevoirSessions._retourListe();
  },

  // Plusieurs devoirs cochés dans la liste (2026-12-17) : une seule confirmation « supprimer N devoirs ».
  _supprimerSelection: async function () {
    var choisies = DevoirAdmin._selectionnees('eval', DevoirSessions._sessions);
    var faites = await DevoirAdmin._supprimerSessions('eval', choisies, {
      singulier: 'devoir', pluriel: 'devoirs',
      detail: 'Toutes leurs copies, corrections et notes seront effacées, et disparaîtront du Suivi.'
    });
    if (faites !== null) DevoirSessions._retourListe();
  },

  _archiver: async function (id) {
    if (await DevoirSessions._action('updateSession', { session_id: id, action: 'archiver' }, 'Session archivée.')) DevoirSessions._retourListe();
  },

  // Relecture et validation des copies (MVP-4) : js/devoir/devoirCorrection.js.
  _corriger: function (id) {
    var S = DevoirSessions;
    var session = S._sessions.find(function (s) { return s.id === id; });
    if (!session) return;
    S.quitter();
    S._vue = 'correction';
    S._session = null;
    DevoirCorrection.ouvrir(S._zone, session);
  },

  // ── Création ────────────────────────────────────────────────────────────────
  // Parcours court : chapitre, difficulté, nombre d'exercices, temps imparti. Les exercices qui
  // correspondent sont tous proposés au tirage ; la session est créée puis ouverte, et le code
  // s'affiche. Le choix exercice par exercice reste possible dans « Réglages avancés ».
  NIVEAUX: {
    '': { libelle: 'Toutes les difficultés', min: 1, max: 5 },
    facile: { libelle: 'Facile (niveaux 1 et 2)', min: 1, max: 2 },
    moyen: { libelle: 'Moyenne (niveaux 2 et 3)', min: 2, max: 3 },
    difficile: { libelle: 'Difficile (niveaux 3 à 5)', min: 3, max: 5 }
  },

  _nouvelle: function () {
    var S = DevoirSessions;
    S._vue = 'creation';
    S._selection = {};
    S._filtre = '';        // '' = aucun chapitre choisi, '*' = tous les chapitres, sinon l'identifiant
    S._niveau = '';
    S._genre = '';
    S._papier = false;
    S._origine = '';
    S._titreAuto = true;
    S._prefill = null;
    // Sans choix de l'enseignant : les règles d'avant (sorties interdites, collage bloqué).
    S._reglesCreation = DevoirAntitriche.normaliser(null);
    S._afficher();
  },

  // Nouveau devoir prérempli à partir d'un devoir existant : mêmes exercices (encore actifs),
  // même classe, même nombre, même durée, mêmes règles.
  _dupliquer: function (id) {
    var S = DevoirSessions;
    var s = S._sessions.find(function (x) { return x.id === id; });
    if (!s) return;
    S.quitter();
    S._nouvelle();
    var actifs = {};
    S._exercicesActifs().forEach(function (x) { actifs[x.id] = x; });
    var ids = (s.exercice_ids || []).filter(function (x) { return actifs[x]; });
    var chapitres = ids.map(function (x) { return actifs[x].chapitre; }).filter(function (c, i, t) { return t.indexOf(c) === i; });
    S._filtre = chapitres.length === 1 ? chapitres[0] : '*';
    S._selection = {};
    ids.forEach(function (x) { S._selection[x] = true; });
    S._papier = ids.some(function (x) { return S._surPapier(actifs[x]); });
    S._titreAuto = false;
    S._prefill = { titre: s.titre || '', classe_id: s.classe_id, n: s.exercices_par_etudiant, duree: s.duree_minutes, pre_correction_auto: s.pre_correction_auto !== false, pre_correction_mode: s.pre_correction_mode === 'economique' ? 'economique' : 'rapide' };
    S._reglesCreation = DevoirAntitriche.deCopie(s);
    S._afficher();
    var perdus = (s.exercice_ids || []).length - ids.length;
    S._toast('Devoir dupliqué' + (perdus ? ' (' + perdus + ' exercice(s) retiré(s) de la banque depuis)' : '') + ' : vérifiez la classe et le titre, puis créez-le.', perdus ? 'error' : 'success');
  },

  // ── Règles anti-triche (création et tableau de bord) ─────────────────────────
  // prefixe : 'dsr' (création, gardé dans _reglesCreation) ou 'dsd' (tableau de bord : chaque
  // changement est enregistré aussitôt et appliqué en direct aux copies).
  _htmlRegles: function (regles, prefixe) {
    var S = DevoirSessions;
    var e = S._esc;
    var r = DevoirAntitriche.normaliser(regles);
    var modele = DevoirAntitriche.modeleDe(r);
    var direct = prefixe === 'dsd';
    var modeles = Object.keys(DevoirAntitriche.MODELES).map(function (k) {
      return '<button type="button" class="ds-modele' + (modele === k ? ' active' : '') + '" aria-pressed="' + (modele === k) + '" onclick="DevoirSessions._choisirModele(\'' + prefixe + '\', \'' + k + '\')">' + e(DevoirAntitriche.MODELES[k].libelle) + '</button>';
    }).join('');
    var radio = function (valeur, libelle) {
      return '<label class="ds-regles-choix"><input type="radio" id="' + prefixe + '-sorties-' + valeur + '" name="' + prefixe + '-sorties" value="' + valeur + '"' + (r.sorties === valeur ? ' checked' : '') +
        ' onchange="DevoirSessions._surRegles(\'' + prefixe + '\')" /> ' + libelle + '</label>';
    };
    var interdites = r.sorties === 'interdites';
    return '<fieldset class="ds-regles" id="' + prefixe + '-regles">' +
      '<legend>Règles de l\'épreuve' + (direct ? ' <span class="dv-carte-meta">(modifiables pendant l\'épreuve, appliquées aussitôt)</span>' : '') + '</legend>' +
      '<div class="ds-modeles" role="group" aria-label="Modèles">' + modeles + '</div>' +
      '<div class="ds-regles-ligne"><span class="ds-regles-titre">Sortie de la page</span>' +
        radio('interdites', 'interdite : l\'exercice est remplacé, puis la copie verrouillée') +
        radio('notees', 'tolérée, mais notée dans le suivi') +
        radio('libres', 'libre') +
      '</div>' +
      (interdites ? '<div class="ds-regles-ligne ds-regles-ligne--detail">' +
        '<label class="dv-label ds-regles-nombre">Délai toléré (s)<input class="dv-input" id="' + prefixe + '-delai" type="number" min="0.5" max="60" step="0.5" value="' + (r.delai_perte_focus_ms / 1000) + '" onchange="DevoirSessions._surRegles(\'' + prefixe + '\')" /></label>' +
        '<label class="dv-label ds-regles-nombre">Remplacements possibles<input class="dv-input" id="' + prefixe + '-quota" type="number" min="0" max="5" step="1" value="' + r.quota_remplacements + '" onchange="DevoirSessions._surRegles(\'' + prefixe + '\')" /></label>' +
      '</div>' : '') +
      '<label class="ds-regles-choix"><input type="checkbox" id="' + prefixe + '-collage"' + (r.collage === 'bloque' ? ' checked' : '') + ' onchange="DevoirSessions._surRegles(\'' + prefixe + '\')" /> Collage dans la copie bloqué</label>' +
      // Énoncé toujours protégé (2026-12-15) : plus de case, un rappel.
      '<p class="ds-regles-choix">Copie du texte de l\'énoncé toujours bloquée ' +
        '<span class="dv-carte-meta">(un frein, pas un verrou : une photo ou une saisie reste possible)</span></p>' +
      '<p class="dv-aide ds-regles-eleve">Les étudiants lisent : « ' + e(DevoirAntitriche.phrasesEtudiant(r).join(' ')) + ' »</p>' +
    '</fieldset>';
  },

  // Règles telles qu'affichées dans le bloc ; délai et quota gardent leur valeur quand ils sont masqués.
  _lireRegles: function (prefixe, avant) {
    var champ = function (n) { return document.getElementById(prefixe + '-' + n); };
    var coche = document.querySelector('input[name="' + prefixe + '-sorties"]:checked');
    var delai = champ('delai') ? Math.round(parseFloat(String(champ('delai').value).replace(',', '.')) * 1000) : avant.delai_perte_focus_ms;
    var quota = champ('quota') ? parseInt(champ('quota').value, 10) : avant.quota_remplacements;
    return DevoirAntitriche.normaliser({
      sorties: coche ? coche.value : avant.sorties,
      delai_perte_focus_ms: isNaN(delai) ? avant.delai_perte_focus_ms : delai,
      quota_remplacements: isNaN(quota) ? avant.quota_remplacements : quota,
      collage: champ('collage') ? (champ('collage').checked ? 'bloque' : 'permis') : avant.collage,
      copie_enonce: 'bloquee'
    });
  },

  _surRegles: function (prefixe) {
    var S = DevoirSessions;
    // Bloc des règles d'un entraînement (sous-onglet TD) : même bloc, autre propriétaire.
    if (prefixe === 'den' && window.DevoirEntrainementAdmin) return DevoirEntrainementAdmin.surRegles();
    if (prefixe === 'dsr') return S._poserReglesCreation(S._lireRegles('dsr', S._reglesCreation));
    if (S._session) S._enregistrerRegles(S._lireRegles('dsd', DevoirAntitriche.deCopie(S._session)));
  },

  _choisirModele: function (prefixe, cle) {
    var S = DevoirSessions;
    if (prefixe === 'den' && window.DevoirEntrainementAdmin) return DevoirEntrainementAdmin.choisirModele(cle);
    var regles = DevoirAntitriche.normaliser(DevoirAntitriche.MODELES[cle].regles);
    if (prefixe === 'dsr') S._poserReglesCreation(regles);
    else S._enregistrerRegles(regles);
  },

  _poserReglesCreation: function (regles) {
    var S = DevoirSessions;
    S._reglesCreation = regles;
    var bloc = document.getElementById('dsr-regles');
    if (bloc) bloc.outerHTML = S._htmlRegles(regles, 'dsr');
    var r = document.getElementById('ds-resume');
    if (r) r.innerHTML = S._htmlResume();
  },

  _enregistrerRegles: async function (regles) {
    var S = DevoirSessions;
    var s = S._session;
    if (!s) return;
    var r = await S._action('updateSession', { session_id: s.id, action: 'regles', regles: regles });
    if (r) S._toast('Règles appliquées à ' + r.copies + ' copie(s) : ' + DevoirAntitriche.resume(r.regles) + '.', 'success');
    else S._afficher();   // refus : le bloc revient aux règles enregistrées
  },

  // Exercices proposables au tirage : actifs, hors questions de cours (tirées à part).
  _exercicesActifs: function () {
    return DevoirAdmin._exercices.filter(function (x) { return x.actif !== false && !DevoirEngine.estQuestionCours(x) && !DevoirEngine.estDossier(x); });
  },

  // Dossiers type examen (2026-12-17) : actifs, du chapitre choisi. « Dossier d'examen : 1 » →
  // chaque étudiant en reçoit un, tiré parmi eux ; il compte comme quatre exercices.
  _avecDossier: false,
  _dossiers: function () {
    var S = DevoirSessions;
    if (!S._filtre) return [];
    return DevoirAdmin._exercices.filter(function (x) {
      return x.actif !== false && DevoirEngine.estDossier(x) && (S._filtre === '*' || x.chapitre === S._filtre);
    });
  },

  _htmlDossier: function () {
    var S = DevoirSessions;
    var e = S._esc;
    var d = S._dossiers();
    if (!S._filtre) return '';
    if (!d.length) return '<p class="ds-resume ds-resume--dossier" id="ds-dossier"><span class="dv-etat dv-etat--info">pas de dossier d\'examen</span> Aucun dossier type examen pour ce chapitre.</p>';
    var durees = d.map(function (x) { return x.duree_estimee; }).filter(function (m) { return m > 0; });
    var duree = durees.length ? Math.round(durees.reduce(function (t, m) { return t + m; }, 0) / durees.length) : null;
    return '<div class="ds-resume ds-resume--dossier" id="ds-dossier">' +
      '<label class="dv-label">Dossier d\'examen<select class="dv-input" id="ds-avec-dossier" onchange="DevoirSessions._avecDossier = this.value === \'1\'; DevoirSessions._majSelection()">' +
        '<option value="0"' + (S._avecDossier ? '' : ' selected') + '>Aucun</option>' +
        '<option value="1"' + (S._avecDossier ? ' selected' : '') + '>1 dossier par étudiant, tiré parmi ' + d.length + '</option></select></label>' +
      (S._avecDossier ? '<p class="dv-aide">Contexte, documents techniques et <strong>4 questions liées</strong>, valeurs propres à chaque étudiant ; il compte comme <strong>4 exercices</strong> dans la note' +
        (duree ? ' et demande environ <strong>' + e(duree) + ' minutes</strong> : prévoyez-les dans le temps imparti' : '') + '. Vous pouvez mettre 0 exercice court.</p>' : '') +
    '</div>';
  },

  // Questions de cours (2026-12-12) : actives, des chapitres des exercices retenus. Le serveur
  // fige la même liste à la création ; il en faut au moins COURS.nb pour une partie cours.
  _questionsCours: function () {
    var S = DevoirSessions;
    var chapitres = {};
    DevoirAdmin._exercices.forEach(function (x) { if (S._selection[x.id]) chapitres[x.chapitre] = true; });
    return DevoirAdmin._exercices.filter(function (x) {
      return x.actif !== false && DevoirEngine.estQuestionCours(x) && chapitres[x.chapitre];
    });
  },

  _htmlCours: function () {
    var S = DevoirSessions;
    var C = DevoirEngine.COURS;
    if (!Object.keys(S._selection).length) return '';
    var n = S._questionsCours().length;
    if (n >= C.nb) {
      return '<p class="ds-resume ds-resume--cours" id="ds-cours"><strong>+ ' + C.nb + ' questions de cours</strong> en tête de copie, tirées pour chaque étudiant parmi ' + n +
        ', à expliquer avec ses mots. Elles comptent pour <strong>' + C.points + ' points</strong> (1 par question), ajoutés aux exercices ; la note est ramenée sur 20.</p>';
    }
    return '<p class="ds-resume ds-resume--cours" id="ds-cours"><span class="dv-etat dv-etat--info">pas de questions de cours</span> ' +
      (n ? 'Seulement ' + n + ' question' + (n > 1 ? 's' : '') + ' de cours pour ' : 'Aucune question de cours pour ') +
      'ces chapitres (il en faut ' + C.nb + ') : ce devoir n\'aura que des exercices, notés sur 20.</p>';
  },

  // Un exercice issu d'un devoir surveillé porte un tag « DS NN » (lots chapitre-NN-ds).
  _estDS: function (x) { return (x.tags || []).some(function (t) { return /^DS /.test(t); }); },
  // Les exercices de lecture se font avec le diagramme distribué sur papier (énoncé : « fourni sur papier »).
  _surPapier: function (x) { return /fourni sur papier/.test(x.enonce_modele || ''); },

  // Exercices du chapitre, de la difficulté et de l'origine choisis (diagramme papier compris).
  _candidats: function () {
    var S = DevoirSessions;
    if (!S._filtre) return [];
    var niveau = S.NIVEAUX[S._niveau] || S.NIVEAUX[''];
    return S._exercicesActifs().filter(function (x) {
      if (S._filtre !== '*' && x.chapitre !== S._filtre) return false;
      var d = x.difficulte || 1;
      if (d < niveau.min || d > niveau.max) return false;
      if (S._genre === 'calcul' && S._estRedige(x)) return false;
      if (S._genre === 'redige' && !S._estRedige(x)) return false;
      if (S._origine === 'ds') return S._estDS(x);
      if (S._origine === 'td') return !S._estDS(x);
      return true;
    });
  },

  // Question à rédiger, ou calcul suivi d'une rédaction : corrigée élément attendu par élément attendu.
  _estRedige: function (x) { return DevoirEngine.typeExercice(x) !== 'chiffre'; },

  // Exercices proposés : les candidats, sans ceux à diagramme papier si la case n'est pas cochée.
  _visibles: function () {
    var S = DevoirSessions;
    return S._candidats().filter(function (x) { return S._papier || !S._surPapier(x); });
  },

  // Après un changement de chapitre, de difficulté ou d'origine : tous les exercices proposés sont retenus.
  _recalculer: function () {
    var S = DevoirSessions;
    S._selection = {};
    S._visibles().forEach(function (x) { S._selection[x.id] = true; });
    if (S._titreAuto) {
      var champ = document.getElementById('ds-titre');
      var c = DevoirEngine.chapitreDe(S._filtre);
      if (champ) champ.value = c ? 'Devoir — ' + c.titre : (S._filtre === '*' ? 'Devoir — tous les chapitres' : '');
    }
    S._majSelection();
  },

  _htmlCreation: function () {
    var S = DevoirSessions;
    var e = S._esc;
    var classes = DevoirAdmin._classes;
    var tous = S._exercicesActifs();
    if (!classes.length || !tous.length) {
      return '<div class="dv-editeur"><h3 class="dv-h3">Nouveau devoir</h3><p class="dv-vide">Il faut d\'abord au moins une classe et un exercice actif dans la banque.</p>' +
        '<div class="dv-boutons"><button class="dv-btn-secondaire" onclick="DevoirSessions._retourListe()">Retour</button></div></div>';
    }
    var compte = {};
    tous.forEach(function (x) { compte[x.chapitre] = (compte[x.chapitre] || 0) + 1; });
    var p = S._prefill || {};
    if (!S._reglesCreation) S._reglesCreation = DevoirAntitriche.normaliser(null);
    var chapitres = '<option value="">— Choisir un chapitre —</option>' + DevoirEngine.CHAPITRES.filter(function (c) { return compte[c.id]; }).map(function (c) {
      return '<option value="' + e(c.id) + '"' + (S._filtre === c.id ? ' selected' : '') + '>' + e(c.id + ' · ' + c.titre) + ' (' + compte[c.id] + ' exercices)</option>';
    }).join('') + '<option value="*"' + (S._filtre === '*' ? ' selected' : '') + '>Tous les chapitres (' + tous.length + ' exercices)</option>';
    var niveaux = Object.keys(S.NIVEAUX).map(function (k) { return '<option value="' + k + '">' + e(S.NIVEAUX[k].libelle) + '</option>'; }).join('');
    return '<div class="dv-editeur">' +
      '<h3 class="dv-h3">Nouveau devoir</h3>' +
      '<div class="dv-champs">' +
        '<label class="dv-label">Chapitre<select class="dv-input" id="ds-chapitre" onchange="DevoirSessions._filtre = this.value; DevoirSessions._recalculer()">' + chapitres + '</select></label>' +
        '<label class="dv-label">Classe<select class="dv-input" id="ds-classe">' + classes.map(function (c) { return '<option value="' + e(c.id) + '"' + (p.classe_id === c.id ? ' selected' : '') + '>' + e(c.nom) + ' (' + e(c.annee_scolaire) + ')</option>'; }).join('') + '</select></label>' +
      '</div>' +
      '<div class="dv-champs dv-champs--trois">' +
        '<label class="dv-label">Difficulté souhaitée<select class="dv-input" id="ds-niveau" onchange="DevoirSessions._niveau = this.value; DevoirSessions._recalculer()">' + niveaux + '</select></label>' +
        '<label class="dv-label">Nombre d\'exercices par étudiant<input class="dv-input" id="ds-n" type="number" min="0" max="10" value="' + e(p.n || 3) + '" oninput="DevoirSessions._majSelection()" /></label>' +
        '<label class="dv-label">Temps imparti (minutes)<input class="dv-input" id="ds-duree" type="number" min="1" max="480" value="' + e(p.duree || 60) + '" /></label>' +
      '</div>' +
      '<div id="ds-resume">' + S._htmlResume() + '</div>' +
      '<label class="dv-label">Titre du devoir<input class="dv-input" id="ds-titre" maxlength="120" placeholder="Devoir — Bilan thermique" value="' + e(p.titre || '') + '" oninput="DevoirSessions._titreAuto = false" /></label>' +
      S._htmlRegles(S._reglesCreation, 'dsr') +
      '<label class="ap-toggle-row"><span>Pré-corriger automatiquement quand tout le monde a rendu <span class="dv-aide">(ou à la fin du temps ; sans garder cette page ouverte)</span></span>' +
        '<input type="checkbox" id="ds-auto"' + (p.pre_correction_auto === false ? '' : ' checked') + ' /></label>' +
      // Pré-correction économique (2026-12-19) : traitement groupé, moitié prix, prête en général en
      // moins d'une heure, au pire le lendemain.
      '<label class="dv-label">Pré-correction<select class="dv-input" id="ds-mode-pc">' +
        '<option value="rapide"' + (p.pre_correction_mode === 'economique' ? '' : ' selected') + '>Rapide (quelques minutes)</option>' +
        '<option value="economique"' + (p.pre_correction_mode === 'economique' ? ' selected' : '') + '>Économique (jusqu\'à 24 h, moitié prix)</option>' +
      '</select><span class="dv-aide">Économique : prête en général en moins d\'une heure, au pire le lendemain.</span></label>' +
      '<details class="ds-avance">' +
        '<summary>Réglages avancés : choisir les exercices un par un</summary>' +
        '<div class="dv-champs">' +
          '<label class="dv-label">Origine des exercices<select class="dv-input" id="ds-origine" onchange="DevoirSessions._origine = this.value; DevoirSessions._recalculer()">' +
            '<option value="">Devoirs surveillés et entraînement</option><option value="ds">Questions de devoirs surveillés seulement</option><option value="td">Entraînement seulement</option></select></label>' +
          '<label class="dv-label">Type de questions<select class="dv-input" id="ds-genre" onchange="DevoirSessions._genre = this.value; DevoirSessions._recalculer()">' +
            '<option value="">Calculs et questions rédigées</option><option value="calcul">Calculs seulement</option><option value="redige">Questions rédigées seulement (avec ou sans calcul)</option></select></label>' +
        '</div>' +
        '<div class="dv-label">Exercices proposés au tirage</div>' +
        '<div id="ds-exercices">' + S._htmlChoixExercices() + '</div>' +
      '</details>' +
      '<div class="dv-boutons dv-boutons--fin">' +
        '<button class="ap-save-btn" id="ds-creer" onclick="DevoirSessions._creer()">Créer le devoir et afficher le code</button>' +
        '<button class="dv-btn-secondaire" onclick="DevoirSessions._retourListe()">Annuler</button>' +
      '</div>' +
    '</div>';
  },

  // Ce que le réglage courant donne : nombre d'exercices retenus, avertissements, diagramme papier.
  _htmlResume: function () {
    var S = DevoirSessions;
    if (!S._filtre) return '<p class="ds-resume">Choisissez un chapitre : les exercices qui correspondent seront tirés au hasard pour chaque étudiant, avec des valeurs différentes.</p>';
    var nb = Object.keys(S._selection).length;
    var champN = parseInt((document.getElementById('ds-n') || {}).value, 10);
    var n = champN >= 0 ? champN : 3;
    // Remplacements à prévoir seulement si une sortie de page remplace l'exercice.
    var regles = S._reglesCreation || DevoirAntitriche.normaliser(null);
    var quota = regles.sorties === 'interdites' ? regles.quota_remplacements : 0;
    var papier = S._candidats().filter(S._surPapier).length;
    var avis = nb < n ? ' <span class="dv-etat dv-etat--ko">il en faut au moins ' + n + ' : élargissez la difficulté ou baissez le nombre d\'exercices</span>'
      : nb < n + quota ? ' <span class="dv-etat dv-etat--info">peu de choix : les remplacements anti-triche pourront manquer</span>' : '';
    var rediges = DevoirAdmin._exercices.filter(function (x) { return S._selection[x.id] && S._estRedige(x); }).length;
    return '<p class="ds-resume"><strong>' + nb + ' exercice' + (nb > 1 ? 's' : '') + '</strong> ' + (nb > 1 ? 'correspondent' : 'correspond') +
        (rediges ? ', dont <strong id="ds-nb-rediges">' + rediges + '</strong> à rédiger' : '') + '. Chaque étudiant en recevra ' + n +
        ', tirés au hasard, avec ses propres valeurs.' + avis + '</p>' +
      S._htmlDossier() +
      S._htmlCours() +
      (papier ? '<label class="ds-resume ds-resume--case"><input type="checkbox" id="ds-papier"' + (S._papier ? ' checked' : '') +
        ' onchange="DevoirSessions._papier = this.checked; DevoirSessions._recalculer()" /> Inclure les ' + papier +
        ' exercice' + (papier > 1 ? 's' : '') + ' de lecture, à faire avec le <strong>diagramme distribué sur papier</strong></label>' : '');
  },

  _htmlChoixExercices: function () {
    var S = DevoirSessions;
    var e = S._esc;
    var visibles = S._visibles();
    if (!S._filtre) return '<p class="dv-vide">Choisissez d\'abord un chapitre.</p>';
    if (!visibles.length) return '<p class="dv-vide">Aucun exercice ne correspond à ces réglages.</p>';
    return '<div class="dv-toolbar">' +
        '<span class="dv-aide"><strong>' + Object.keys(S._selection).length + '</strong> exercice(s) retenu(s) sur ' + visibles.length + '</span>' +
        '<button class="dv-btn-secondaire" onclick="DevoirSessions._toutCocher(true)">Tout cocher</button>' +
        '<button class="dv-btn-secondaire" onclick="DevoirSessions._toutCocher(false)">Tout décocher</button>' +
      '</div>' +
      '<div class="ds-choix">' + visibles.map(function (x) {
        return '<label class="ds-choix-ligne"><input type="checkbox" value="' + e(x.id) + '"' + (S._selection[x.id] ? ' checked' : '') + ' onchange="DevoirSessions._cocher(this.value, this.checked)" />' +
          '<span>' + e(x.titre) + '<span class="dv-carte-meta"> · chapitre ' + e(x.chapitre) + ' · difficulté ' + e(x.difficulte || '—') +
            (S._estRedige(x) ? ' · ' + e(DevoirAdmin.LIBELLES_TYPE[DevoirEngine.typeExercice(x)].toLowerCase()) : '') +
            (S._surPapier(x) ? ' · <strong>diagramme papier à distribuer</strong>' : '') + '</span></span></label>';
      }).join('') + '</div>';
  },

  _majSelection: function () {
    var r = document.getElementById('ds-resume');
    if (r) r.innerHTML = DevoirSessions._htmlResume();
    var z = document.getElementById('ds-exercices');
    if (z) z.innerHTML = DevoirSessions._htmlChoixExercices();
  },

  _cocher: function (id, coche) {
    if (coche) DevoirSessions._selection[id] = true; else delete DevoirSessions._selection[id];
    DevoirSessions._majSelection();
  },

  _toutCocher: function (coche) {
    var S = DevoirSessions;
    S._visibles()
      .forEach(function (x) { if (coche) S._selection[x.id] = true; else delete S._selection[x.id]; });
    S._majSelection();
  },

  // Crée la session, l'ouvre aussitôt et affiche le tableau de bord, où figure le code à donner.
  _creer: async function () {
    var S = DevoirSessions;
    if (!S._filtre) { S._toast('Choisissez un chapitre.', 'error'); return; }
    var ids = Object.keys(S._selection);
    var n = parseInt(document.getElementById('ds-n').value, 10);
    var dossiers = S._avecDossier ? S._dossiers().map(function (x) { return x.id; }) : [];
    if (!(n >= (dossiers.length ? 0 : 1))) { S._toast('Indiquez le nombre d\'exercices par étudiant.', 'error'); return; }
    if (ids.length < n) { S._toast('Il faut au moins ' + n + ' exercices : élargissez la difficulté ou baissez le nombre d\'exercices.', 'error'); return; }
    var titre = document.getElementById('ds-titre').value.trim();
    if (!titre) { S._toast('Donnez un titre au devoir.', 'error'); return; }
    var btn = document.getElementById('ds-creer');
    btn.disabled = true;
    var r = await S._action('createSession', {
      titre: titre,
      classe_id: document.getElementById('ds-classe').value,
      exercice_ids: ids,
      duree_minutes: parseInt(document.getElementById('ds-duree').value, 10),
      exercices_par_etudiant: n,
      dossier_ids: dossiers,
      regles: S._lireRegles('dsr', S._reglesCreation),
      pre_correction_auto: document.getElementById('ds-auto').checked,
      pre_correction_mode: document.getElementById('ds-mode-pc').value === 'economique' ? 'economique' : 'rapide'
    });
    if (!r) { btn.disabled = false; return; }
    if (r.avertissement) alert(r.avertissement);
    // Ouverture immédiate : la session reçoit son code. L'épreuve ne démarre qu'au lancement par l'enseignant.
    var o = await S._action('updateSession', { session_id: r.session_id, action: 'ouvrir' }, 'Devoir créé : donnez le code aux étudiants.');
    if (!o) { S._retourListe(); return; }   // la session reste en brouillon dans la liste
    S._ouvrirDirect(r.session_id);
  },

  // ── Tableau de bord en direct ────────────────────────────────────────────────
  _ouvrirDirect: function (id) {
    var S = DevoirSessions;
    S.quitter();
    S._vue = 'direct';
    // Le panneau « Voir » reste sur le même étudiant si l'on rouvre le même devoir.
    if (!S._session || S._session.id !== id) S._voirEtudiant = null;
    S._session = S._sessions.find(function (s) { return s.id === id; }) || { id: id };
    S._copies = [];
    S._evenements = [];
    var erreur = function (err) { console.error('[DevoirSessions] écoute :', err); S._toast('Lecture en direct interrompue : ' + (err.message || err.code), 'error'); };
    S._ecoutes.push(DevoirStore.ecouterSession(id, function (s) { if (s) { S._session = s; S._afficher(); } }, erreur));
    S._ecoutes.push(DevoirStore.ecouterCopies(id, function (copies) { S._copies = copies; S._afficher(); }, erreur));
    S._ecoutes.push(DevoirStore.ecouterEvenements(id, function (evts) { S._evenements = evts; S._afficher(); }, erreur));
    S._tic = setInterval(S._majTemps, 1000);
    S._afficher();
  },

  _estActive: function (c) { return DevoirOutils.estActive(c); },

  _htmlDirect: function () {
    var S = DevoirSessions;
    var e = S._esc;
    var s = S._session;
    if (!s || !s.titre) return '<div class="ap-loading">Chargement...</div>';
    var parEtudiant = {};
    S._copies.forEach(function (c) { parEtudiant[c.etudiant_id] = c; });
    var ouverte = s.statut === 'ouverte';
    if (ouverte && !s.lancee_a) return S._htmlAttente();
    var compte = { absent: 0, actif: 0, rendu: 0, verrouille: 0 };
    var lignes = (s.etudiants || []).map(function (etu) {
      var c = parEtudiant[etu.id];
      if (!c) { compte.absent++; return '<tr class="ds-ligne ds-ligne--absent"><td>' + e(etu.nom) + '</td><td><span class="dv-etat dv-etat--info">absent</span></td><td colspan="5"></td></tr>'; }
      if (S._estActive(c)) compte.actif++; else if (c.statut === 'verrouillee') compte.verrouille++; else compte.rendu++;
      var visibles = (c.attributions || []).filter(function (a) { return a.statut === 'active' || a.statut === 'rendue'; }).sort(function (a, b) { return a.rang - b.rang; });
      var rang = visibles.findIndex(function (a) { return a.id === c.exercice_courant; });
      var courant = visibles[rang];
      var remplis = 0;
      var total = 0;
      visibles.forEach(function (a) {
        total += (a.blocs || []).length;
        var rep = ((c.reponses || {})[a.id] || {}).blocs || {};
        remplis += (a.blocs || []).filter(function (b) { return (rep[b.id] || '').trim(); }).length;
      });
      var classeEtat = S._estActive(c) ? 'ok' : c.statut === 'verrouillee' ? 'ko' : 'info';
      var incidents = S._evenements.filter(function (ev) { return ev.copie_id === c.id && ev.incident && !ev.annule; })
        .sort(function (a, b) { return (b.numero || 0) - (a.numero || 0); });
      var breves = S._evenements.filter(function (ev) { return ev.copie_id === c.id && ev.bref; }).length;
      // Sorties tolérées (règle « notées ») : nombre et temps passé hors de la page, sans sanction.
      var tolerees = S._evenements.filter(function (ev) { return ev.copie_id === c.id && ev.effet === 'tolere'; });
      var horsPage = tolerees.reduce(function (t, ev) { return t + (ev.duree_absence_ms || 0); }, 0);
      var cellule = [];
      if (c.retard_ms) cellule.push('<span class="dv-carte-meta ds-retard">entré ' + Math.max(1, Math.round(c.retard_ms / 60000)) + ' min après le lancement</span>');
      if (c.changements_utilises) cellule.push('<span class="dv-etat dv-etat--' + (c.changements_utilises > c.quota_remplacements ? 'ko' : 'avert') + '">' + c.changements_utilises + ' sortie' + (c.changements_utilises > 1 ? 's' : '') + ' de page</span>');
      if (tolerees.length) cellule.push('<span class="dv-etat dv-etat--info">' + tolerees.length + ' sortie' + (tolerees.length > 1 ? 's' : '') + ' tolérée' + (tolerees.length > 1 ? 's' : '') + ', ' + e(S._secondes(horsPage)) + ' hors de la page</span>');
      if (breves) cellule.push('<span class="dv-carte-meta">' + breves + ' brève' + (breves > 1 ? 's' : '') + '</span>');
      if (c.collages_bloques) cellule.push('<span class="dv-etat dv-etat--avert">' + c.collages_bloques + ' collage' + (c.collages_bloques > 1 ? 's' : '') + ' bloqué' + (c.collages_bloques > 1 ? 's' : '') + '</span>');
      // Saisie en rafale (2026-12-15) : long texte apparu en quelques secondes ; signal seulement.
      if (c.saisies_rafale) cellule.push('<span class="dv-etat dv-etat--avert ds-rafale" title="Un long texte est apparu en quelques secondes dans une réponse : voir le journal">' + c.saisies_rafale + ' saisie' + (c.saisies_rafale > 1 ? 's' : '') + ' en rafale</span>');
      if (c.absence_depuis && S._estActive(c)) cellule.push('<span class="dv-etat dv-etat--ko ds-absence" data-depuis="' + S._ms(c.absence_depuis) + '">hors de la page</span>');
      if (incidents.length) {
        cellule.push('<span class="dv-carte-meta">dernière : ' + e(S._heure(incidents[0].horodatage)) + ', ' + e(S._secondes(incidents[0].duree_absence_ms)) + '</span>');
      }
      var actions = '';
      // Suivi en direct : la copie telle qu'elle est arrivée au serveur (dernier envoi de la page).
      if ((c.attributions || []).length) {
        actions += '<button class="dv-btn-secondaire ds-voir-btn' + (S._voirEtudiant === etu.id ? ' active' : '') + '" data-etudiant="' + e(etu.id) + '" onclick="DevoirSessions._voir(\'' + e(etu.id) + '\')" title="Afficher sa copie en direct : exercice en cours, réponses, surlignages">Voir</button>';
      }
      // Lancée, mais le départ de cette copie a échoué (tirage impossible) : relance possible.
      if (ouverte && s.lancee_a && c.statut === 'en_attente' && c.uid) actions += '<button class="ap-save-btn" onclick="DevoirSessions._relancerDepart()" title="Tire de nouveau ses exercices ; il finit à la même heure que la classe">Relancer le départ</button>';
      if (incidents.length) actions += '<button class="dv-btn-secondaire" onclick="DevoirSessions._annulerIncident(\'' + e(incidents[0].id) + '\')" title="Faux positif : rétablit l\'exercice d\'origine et décrémente le compteur">Annuler le dernier incident</button>';
      if (c.statut === 'verrouillee' && ouverte) actions += '<button class="ap-save-btn" onclick="DevoirSessions._deverrouiller(\'' + e(c.id) + '\')">Déverrouiller</button>';
      if (ouverte && c.uid) actions += '<button class="dv-btn-secondaire" onclick="DevoirSessions._liberer(\'' + e(c.id) + '\')" title="Permet à l\'étudiant de reprendre sa copie sur un autre poste">Libérer le nom</button>';
      if (!c.uid) actions += '<span class="dv-etat dv-etat--info">nom libéré</span>';
      return '<tr class="ds-ligne' + (S._voirEtudiant === etu.id ? ' ds-ligne--vue' : '') + '">' +
        '<td>' + e(etu.nom) + '</td>' +
        '<td><span class="dv-etat dv-etat--' + classeEtat + '">' + e(S.LIBELLES_COPIE[c.statut] || c.statut) + '</span></td>' +
        '<td>' + (courant && S._estActive(c) ? (rang + 1) + ' / ' + visibles.length + ' <span class="dv-carte-meta">' + e(courant.titre) + '</span>' : '—') + '</td>' +
        '<td>' + remplis + ' / ' + total + '</td>' +
        '<td class="ds-temps" data-fin="' + (S._estActive(c) ? S._ms(c.fin) : 0) + '">' + (S._estActive(c) ? '' : '—') + '</td>' +
        '<td class="ds-incidents">' + (cellule.join(' ') || '—') + '</td>' +
        '<td class="dv-carte-actions">' + actions + '</td>' +
      '</tr>';
    }).join('');
    return '<div class="ds-direct">' +
      '<div class="ds-entete">' +
        '<div><button class="dv-btn-lien ds-retour" onclick="DevoirSessions._retourListe()">← Évaluations</button>' +
          '<h3 class="dv-h3">' + e(s.titre) + ' <span class="dv-etat dv-etat--' + (ouverte ? 'ok' : 'info') + '">' + e(S.LIBELLES_STATUT[s.statut] || s.statut) + '</span></h3>' +
          '<p class="dv-aide">' + e(s.classe_nom) + ' · ' + e(s.exercices_par_etudiant) + ' exercice(s) par étudiant · ' + e(s.duree_minutes) + ' min · ' +
            compte.actif + ' en cours, ' + compte.rendu + ' rendu(s), ' + compte.absent + ' absent(s)' + (compte.verrouille ? ', ' + compte.verrouille + ' verrouillé(s)' : '') + '</p>' +
          (ouverte ? '' : '<p class="dv-aide">' + e(DevoirAntitriche.resume(DevoirAntitriche.deCopie(s))) + '</p>') + '</div>' +
        (ouverte ? '<div class="ds-code" aria-label="Code de la session"><span class="ds-code-label">sparklearning.fr/devoirs · code</span><span class="ds-code-valeur" id="ds-code">' + e(s.code) + '</span></div>' : '') +
      '</div>' +
      (ouverte ? '<div class="dv-boutons">' +
        '<button class="dv-btn-secondaire" onclick="DevoirSessions._prolonger()">Prolonger la durée…</button>' +
        '<button class="ap-reject-btn" onclick="DevoirSessions._fermer()">Fermer la session</button>' +
      '</div>' : '') +
      (ouverte ? S._htmlEchecsDepart() : '') +
      (ouverte ? S._htmlRegles(DevoirAntitriche.deCopie(s), 'dsd') : '') +
      '<table class="dv-table ds-table"><thead><tr><th>Étudiant</th><th>État</th><th>Exercice en cours</th><th>Blocs remplis</th><th>Temps restant</th><th>Incidents</th><th></th></tr></thead><tbody>' + lignes + '</tbody></table>' +
      S._htmlJournal() +
    '</div>';
  },

  // Salle d'attente : session ouverte, épreuve pas encore lancée. Une tuile par étudiant, pour
  // voir d'un coup d'œil qui a choisi son nom ; le lancement tire les exercices et démarre le temps.
  _htmlAttente: function () {
    var S = DevoirSessions;
    var e = S._esc;
    var s = S._session;
    var parEtudiant = {};
    S._copies.forEach(function (c) { parEtudiant[c.etudiant_id] = c; });
    var prets = 0;
    var tuiles = (s.etudiants || []).map(function (etu) {
      var c = parEtudiant[etu.id];
      var pret = !!(c && c.uid);
      if (pret) prets++;
      return '<div class="ds-tuile' + (pret ? ' ds-tuile--pret' : '') + '" data-etudiant="' + e(etu.id) + '">' +
        '<span class="ds-tuile-nom">' + e(etu.nom) + '</span>' +
        '<span class="ds-tuile-etat">' + (pret ? 'prêt' : 'en attente') + '</span>' +
        (pret ? '<button class="dv-btn-lien" onclick="DevoirSessions._liberer(\'' + e(c.id) + '\')" title="L\'étudiant s\'est trompé de nom : il pourra en choisir un autre">Libérer</button>' : '') +
      '</div>';
    }).join('');
    var total = (s.etudiants || []).length;
    return '<div class="ds-direct">' +
      '<div class="ds-entete">' +
        '<div><button class="dv-btn-lien ds-retour" onclick="DevoirSessions._retourListe()">← Évaluations</button>' +
          '<h3 class="dv-h3">' + e(s.titre) + ' <span class="dv-etat dv-etat--avert">salle d\'attente</span></h3>' +
          '<p class="dv-aide">' + e(s.classe_nom) + ' · ' + e(s.exercices_par_etudiant) + ' exercice(s) par étudiant · ' + e(s.duree_minutes) + ' min</p></div>' +
        '<div class="ds-code" aria-label="Code de la session"><span class="ds-code-label">sparklearning.fr/devoirs · ' + e(s.classe_nom) + ' · code</span><span class="ds-code-valeur" id="ds-code">' + e(s.code) + '</span></div>' +
      '</div>' +
      '<p class="ds-prets" id="ds-prets"><strong>' + prets + ' / ' + total + '</strong> ' + (prets > 1 ? 'étudiants prêts' : 'étudiant prêt') + '</p>' +
      '<div class="ds-tuiles">' + tuiles + '</div>' +
      '<div class="dv-boutons">' +
        // Désactivé tant qu'un lancement est en cours (le tableau est reconstruit pendant l'appel).
        '<button class="ap-save-btn ds-lancer" id="ds-lancer" onclick="DevoirSessions._lancer()"' + (S._lancement ? ' disabled' : '') + '>Lancer l\'épreuve</button>' +
        '<button class="ap-reject-btn" onclick="DevoirSessions._fermer()">Fermer la session</button>' +
      '</div>' +
      S._htmlRegles(DevoirAntitriche.deCopie(s), 'dsd') +
    '</div>';
  },

  // Un seul lancement à la fois (2026-12-31) : le bouton désactivé ne suffit pas, le tableau est
  // reconstruit (bouton neuf, actif) à chaque instantané reçu pendant l'appel.
  _lancement: false,

  _lancer: async function () {
    var S = DevoirSessions;
    var s = S._session;
    if (S._lancement || !s) return;
    var prets = S._copies.filter(function (c) { return c.statut === 'en_attente' && c.uid; }).length;
    var manquants = (s.etudiants || []).length - prets;
    var texte = 'Lancer l\'épreuve pour ' + prets + ' étudiant(s) ? Les exercices sont tirés et le temps (' + s.duree_minutes + ' min) démarre maintenant, pour tous en même temps.';
    if (manquants > 0) texte += '\n\n' + manquants + ' étudiant(s) n\'ont pas encore choisi leur nom. Ils pourront entrer après le lancement : ils composeront sur le temps restant et finiront en même temps que les autres.';
    if (!confirm(texte)) return;
    var bouton = document.getElementById('ds-lancer');
    if (bouton) bouton.disabled = true;
    S._lancement = true;
    try {
      var r = await S._action('updateSession', { session_id: s.id, action: 'lancer' });
      if (!r) { bouton = document.getElementById('ds-lancer'); if (bouton) bouton.disabled = false; return; }
      S._apresDepart(s.id, r, 'Épreuve lancée');
    } finally {
      S._lancement = false;
    }
  },

  // Relance le départ des copies restées en salle d'attente après un échec du tirage (même
  // action « lancer » : le serveur ne reprend que ces copies, avec la fin commune de la classe).
  _relancerDepart: async function () {
    var S = DevoirSessions;
    var s = S._session;
    if (!s) return;
    var r = await S._action('updateSession', { session_id: s.id, action: 'lancer' });
    if (r) S._apresDepart(s.id, r, 'Départ relancé');
  },

  // Bilan d'un lancement : les copies parties, et celles dont le départ a échoué, gardées à
  // l'écran (bandeau au-dessus du tableau) tant qu'elles restent en salle d'attente.
  _apresDepart: function (sessionId, r, intitule) {
    var S = DevoirSessions;
    var echecs = r.echecs || [];
    S._echecsDepart = echecs.length ? { session_id: sessionId, liste: echecs } : null;
    if (echecs.length) {
      S._toast(intitule + ' : ' + (r.copies_lancees || 0) + ' copie(s) démarrée(s), ' + echecs.length + ' départ(s) impossible(s) — voir le détail au-dessus du tableau.', 'error');
    } else {
      S._toast(intitule + (r.copies_lancees ? ' : ' + r.copies_lancees + ' copie(s) démarrée(s).' : '.'), 'success');
    }
    if (S._vue === 'direct' && S._zone && S._session && S._session.id === sessionId) S._zone.innerHTML = S._htmlDirect();
  },

  // Bandeau des départs impossibles : seulement les copies encore en salle d'attente (une copie
  // relancée, ou démarrée par le rechargement de la page de l'étudiant, en sort d'elle-même).
  _htmlEchecsDepart: function () {
    var S = DevoirSessions;
    var e = S._esc;
    var info = S._echecsDepart;
    if (!info || !S._session || info.session_id !== S._session.id) return '';
    var enAttente = {};
    S._copies.forEach(function (c) { if (c.statut === 'en_attente' && c.uid) enAttente[c.id] = true; });
    var restants = info.liste.filter(function (x) { return enAttente[x.copie_id]; });
    if (!restants.length) return '';
    return '<div class="dv-msg dv-msg--avert" role="status"><strong>Départ impossible pour ' + restants.length + ' étudiant' + (restants.length > 1 ? 's' : '') +
      '</strong> : ' + (restants.length > 1 ? 'ils attendent' : 'il attend') + ' toujours, sans minuteur. Les autres composent normalement.<ul>' +
      restants.map(function (x) { return '<li>' + e(x.nom) + ' <span class="dv-carte-meta">(' + e(x.message) + ')</span></li>'; }).join('') +
      '</ul><div class="dv-boutons"><button class="ap-save-btn" onclick="DevoirSessions._relancerDepart()">Relancer le départ</button></div></div>';
  },

  // Journal de la session, du plus récent au plus ancien (entrées, reconnexions, rendus).
  _htmlJournal: function () {
    var S = DevoirSessions;
    var e = S._esc;
    if (!S._evenements.length) return '';
    var noms = {};
    ((S._session && S._session.etudiants) || []).forEach(function (x) { noms[x.id] = x.nom; });
    var LIB = {
      join: 'entrée', depart: 'début de l\'épreuve', nom_rendu: 'nom rendu par l\'étudiant', reconnect: 'reconnexion', submit: 'copie rendue', timeout: 'rendu automatique', nom_libere: 'nom libéré',
      blur: 'fenêtre inactive', visibility_hidden: 'onglet masqué', plein_ecran: 'sortie du plein écran', paste_blocked: 'collage bloqué', drop_blocked: 'glisser-déposer bloqué',
      saisie_rafale: 'saisie en rafale (long texte apparu en quelques secondes)',
      incident_annule: 'incident annulé', copie_deverrouillee: 'copie déverrouillée', remplacement_manuel: 'exercice remplacé par l\'enseignant',
      regles: 'règles modifiées', depart_echec: 'départ impossible (tirage des exercices)',
      brouillons_fin: 'dernière saisie reçue après la fin', brouillons_refuses: 'dernière saisie non enregistrée'
    };
    var EFFET = { remplacement: 'exercice remplacé', verrouillage: 'copie verrouillée', sans_remplacement: 'incident compté, plus d\'exercice de remplacement' };
    noms[''] = 'Enseignant';   // événements de la session elle-même (changement des règles)
    var lignes = S._evenements.slice(0, 80).map(function (ev) {
      var precisions = [];
      if (ev.duree_absence_ms) precisions.push('absence de ' + S._secondes(ev.duree_absence_ms));
      if (ev.bref) precisions.push('brève, sans conséquence');
      if (ev.effet === 'tolere') precisions.push('tolérée par les règles du devoir');
      if (ev.incident) precisions.push('incident n° ' + ev.numero + ' : ' + (EFFET[ev.effet] || ev.effet));
      if (ev.detail) precisions.push(ev.detail);
      return '<li' + (ev.incident && !ev.annule ? ' class="ds-journal-incident"' : '') + '><span class="ds-journal-heure">' + e(S._heure(ev.horodatage)) + '</span> <strong>' + e(noms[ev.etudiant_id] || ev.etudiant_id) + '</strong> — ' +
        e(LIB[ev.type] || ev.type) + (precisions.length ? ' <span class="dv-carte-meta">(' + e(precisions.join(' ; ')) + ')</span>' : '') +
        (ev.annule ? ' <span class="dv-etat dv-etat--info">annulé</span>' : '') + '</li>';
    }).join('');
    return '<details class="ds-journal"><summary>Journal de la session (' + S._evenements.length + ' événement' + (S._evenements.length > 1 ? 's' : '') + ')</summary><ul>' + lignes + '</ul></details>';
  },

  // Rafraîchit les minuteurs sans reconstruire le tableau ; déclenche le rendu automatique des
  // copies dont le temps est écoulé (étudiant parti sans rendre).
  _majTemps: function () {
    var S = DevoirSessions;
    if (!S._zone || !document.body.contains(S._zone)) { S.quitter(); return; }
    var maintenant = Date.now();
    var expiree = false;
    Array.prototype.forEach.call(S._zone.querySelectorAll('.ds-temps'), function (td) {
      var fin = Number(td.getAttribute('data-fin'));
      if (!fin) return;
      td.textContent = S._duree(fin - maintenant);
      td.classList.toggle('ds-temps--fin', fin - maintenant < 5 * 60 * 1000);
      if (fin - maintenant < -8000) expiree = true;
    });
    Array.prototype.forEach.call(S._zone.querySelectorAll('.ds-absence'), function (el) {
      el.textContent = 'hors de la page depuis ' + S._duree(maintenant - Number(el.getAttribute('data-depuis')));
    });
    S._majDepuisVoir(maintenant);
    if (expiree && maintenant - S._dernierSync > 10000 && S._session) {
      S._dernierSync = maintenant;
      DevoirFirebase.appeler('syncSession', { session_id: S._session.id }).catch(function (err) { console.error('[DevoirSessions] syncSession :', err); });
    }
  },

  // ── Suivi en direct : la copie d'un étudiant (2026-12-15) ────────────────────────
  // Bouton « Voir » d'une ligne du tableau : panneau latéral #ds-voir (dans <body>, hors de la zone
  // reconstruite à chaque brouillon reçu). Il montre la copie telle qu'elle est sur le serveur
  // (la page de l'étudiant l'envoie toutes les 30 s au plus tard si elle a changé) et se remet à
  // jour tout seul, seulement quand son contenu change (défilement et repères dépliés gardés).

  // Pure : ce que le panneau montre d'une copie. Exercices dans l'ordre de l'étudiant (questions
  // de cours en tête), puis les exercices remplacés (réponses conservées). Surlignages : champ
  // « surlignages.<attribution> = { indices, passages } » s'il existe (null sinon).
  donneesVoir: function (copie) {
    var ms = DevoirOutils.ms;
    copie = copie || {};
    var reponses = copie.reponses || {};
    var surlignages = copie.surlignages || null;
    var active = DevoirOutils.estActive(copie);
    var parRang = (copie.attributions || []).slice().sort(function (a, b) { return (a.rang || 0) - (b.rang || 0); });
    var visibles = parRang.filter(function (a) { return a.statut === 'active' || a.statut === 'rendue'; });
    var ecartes = parRang.filter(function (a) { return a.statut !== 'active' && a.statut !== 'rendue'; });
    var avant = visibles.filter(function (a) { return a.cours; }).length;
    var dernier = 0;
    var decrire = function (a, libelle, ecarte) {
      var r = reponses[a.id] || {};
      var blocs = r.blocs || {};
      var quand = ms(r.sauvegardee_a);
      if (quand > dernier) dernier = quand;
      var s = surlignages && surlignages[a.id];
      var passages = s && Array.isArray(s.passages)
        ? s.passages.map(function (p) { return typeof p === 'string' ? p : (p && (p.texte || p.passage)) || ''; }).filter(function (p) { return String(p).trim(); })
        : null;
      return {
        id: a.id, libelle: libelle, titre: a.titre || '', statut: a.statut, ecarte: ecarte,
        enCours: active && !ecarte && a.id === copie.exercice_courant,
        enonce: a.enonce || '',
        blocs: (a.blocs || []).map(function (b) { return { id: b.id, label: b.label || b.id, long: !!b.long, texte: typeof blocs[b.id] === 'string' ? blocs[b.id] : '' }; }),
        passages: passages,
        envoye_a: quand
      };
    };
    var exercices = visibles.map(function (a, i) {
      return decrire(a, a.cours ? 'Questions de cours' : 'Exercice ' + (i + 1 - avant), false);
    }).concat(ecartes.map(function (a) { return decrire(a, 'Exercice remplacé', true); }));
    return { nom: copie.nom || '', statut: copie.statut || '', active: active, exercices: exercices, dernier_envoi: dernier || ms(copie.updated_at) };
  },

  _voir: function (etudiantId) {
    var S = DevoirSessions;
    S._voirEtudiant = S._voirEtudiant === etudiantId ? null : etudiantId;
    S._voirHtml = '';
    S._afficher();
    var fermer = document.querySelector('#ds-voir .ds-voir-fermer');
    if (fermer) fermer.focus();
  },

  _fermerVoir: function () {
    var S = DevoirSessions;
    var etudiant = S._voirEtudiant;
    S._voirEtudiant = null;
    S._retirerVoir();
    S._afficher();
    var bouton = etudiant && document.querySelector('.ds-voir-btn[data-etudiant="' + etudiant + '"]');
    if (bouton) bouton.focus();
  },

  _retirerVoir: function () {
    var el = document.getElementById('ds-voir');
    if (el && el.parentNode) el.parentNode.removeChild(el);
    DevoirSessions._voirHtml = '';
  },

  _htmlVoir: function () {
    var S = DevoirSessions;
    var e = S._esc;
    var s = S._session || {};
    var etu = (s.etudiants || []).find(function (x) { return x.id === S._voirEtudiant; }) || { nom: '' };
    var copie = S._copies.find(function (c) { return c.etudiant_id === S._voirEtudiant; });
    var tete = function (nom, ligne) {
      return '<div class="ds-voir-tete"><div class="ds-voir-titre"><h3 class="dv-h3">' + e(nom) + '</h3>' + ligne + '</div>' +
        '<button class="dv-btn-secondaire ds-voir-fermer" onclick="DevoirSessions._fermerVoir()" aria-label="Fermer la copie en direct">Fermer</button></div>';
    };
    if (!copie) return tete(etu.nom, '<p class="dv-aide">Pas encore de copie pour cet étudiant.</p>');
    var d = S.donneesVoir(copie);
    var ouvert = function (cle) { return S._voirOuverts[cle] ? ' open' : ''; };
    var reponse = function (b) {
      if (!b.texte.trim()) return '<div class="dc-bloc-texte dc-bloc-texte--vide">rien de saisi pour l\'instant</div>';
      var html = typeof DevoirEquation !== 'undefined' ? DevoirEquation.htmlReponse(b.texte) : e(b.texte);
      return '<div class="dc-bloc-texte">' + html + '</div>';
    };
    var carte = function (x) {
      return '<section class="ds-voir-ex' + (x.enCours ? ' ds-voir-ex--courant' : '') + (x.ecarte ? ' ds-voir-ex--ecarte' : '') + '" data-att="' + e(x.id) + '">' +
        '<div class="ds-voir-ex-titre"><strong>' + e(x.libelle) + '</strong> <span class="dv-carte-meta">' + e(x.titre) + '</span>' +
          (x.enCours ? ' <span class="dv-etat dv-etat--ok">en cours</span>' : '') +
          (x.ecarte ? ' <span class="dv-etat dv-etat--info">remplacé, réponses conservées</span>' : '') +
          (x.envoye_a ? ' <span class="dv-carte-meta">envoyé à ' + e(S._heure(x.envoye_a)) + '</span>' : '') + '</div>' +
        // Énoncé rédigé par l'enseignant (HTML et formules), comme dans l'écran de correction.
        '<details class="dv-details ds-voir-enonce" data-cle="enonce|' + e(x.id) + '"' + ouvert('enonce|' + x.id) + '><summary>Énoncé</summary><div class="dv-enonce">' + x.enonce + '</div></details>' +
        x.blocs.map(function (b) {
          return '<div class="dc-bloc' + (b.long ? ' dc-bloc--long' : '') + '"><div class="dc-bloc-label">' + e(b.label) + '</div>' + reponse(b) + '</div>';
        }).join('') +
        (x.passages === null ? '' : '<div class="ds-voir-surlignages"><div class="dc-bloc-label">Données surlignées dans l\'énoncé</div>' +
          (x.passages.length ? '<ul class="ds-voir-passages">' + x.passages.map(function (p) { return '<li>' + e(p) + '</li>'; }).join('') + '</ul>'
            : '<p class="dv-aide">Aucune donnée surlignée pour l\'instant.</p>') + '</div>') +
      '</section>';
    };
    var courants = d.exercices.filter(function (x) { return !x.ecarte; });
    var ecartes = d.exercices.filter(function (x) { return x.ecarte; });
    var ligne = '<p class="dv-aide">' + e(S.LIBELLES_COPIE[d.statut] || d.statut) +
      (d.dernier_envoi ? ' · dernier envoi à ' + e(S._heure(d.dernier_envoi)) + ' <span class="ds-voir-depuis" data-depuis="' + d.dernier_envoi + '"></span>' : ' · rien d\'envoyé pour l\'instant') + '</p>' +
      '<p class="dv-aide ds-voir-aide">Réponses telles qu\'elles sont arrivées au serveur : la page de l\'étudiant les envoie au plus tard toutes les 30 secondes.</p>';
    return tete(d.nom || etu.nom, ligne) +
      '<div class="ds-voir-corps">' + courants.map(carte).join('') +
        (ecartes.length ? '<details class="dv-details ds-voir-ecartes" data-cle="ecartes"' + ouvert('ecartes') + '><summary>Exercices remplacés (' + ecartes.length + ')</summary>' + ecartes.map(carte).join('') + '</details>' : '') +
      '</div>';
  },

  // Pose ou met à jour le panneau, seulement si son contenu a changé.
  _majVoir: function () {
    var S = DevoirSessions;
    if (!S._voirEtudiant || S._vue !== 'direct' || !S._session || !S._session.titre) { S._retirerVoir(); return; }
    var el = document.getElementById('ds-voir');
    if (!el) {
      el = document.createElement('aside');
      el.id = 'ds-voir';
      el.className = 'ds-voir';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'false');
      el.setAttribute('aria-label', 'Copie en direct');
      // Repères dépliés (énoncés, exercices remplacés) : gardés d'une mise à jour à l'autre.
      el.addEventListener('toggle', function (ev) {
        var cle = ev.target && ev.target.getAttribute && ev.target.getAttribute('data-cle');
        if (cle) S._voirOuverts[cle] = ev.target.open;
      }, true);
      document.body.appendChild(el);
      S._voirHtml = '';
    }
    var html = S._htmlVoir();
    if (html === S._voirHtml) return;
    var corps = el.querySelector('.ds-voir-corps');
    var haut = corps ? corps.scrollTop : 0;
    el.innerHTML = html;
    S._voirHtml = html;
    corps = el.querySelector('.ds-voir-corps');
    if (corps) corps.scrollTop = haut;
    // Formules des énoncés ; les réponses sont déjà rendues (DevoirEquation) et restent telles quelles.
    // Un énoncé mal formé ne bloque pas le suivi (DevoirOutils.rendreMaths n'échoue jamais).
    DevoirOutils.rendreMaths(el, ['dc-bloc-texte', 'ds-voir-passages', 'ds-voir-tete']);
    S._majDepuisVoir(Date.now());
  },

  _majDepuisVoir: function (maintenant) {
    var el = document.querySelector('#ds-voir .ds-voir-depuis');
    if (!el) return;
    var s = Math.max(0, Math.round((maintenant - Number(el.getAttribute('data-depuis'))) / 1000));
    el.textContent = '(il y a ' + (s < 60 ? s + ' s' : Math.floor(s / 60) + ' min ' + String(s % 60).padStart(2, '0') + ' s') + ')';
  },

  _prolonger: async function () {
    var saisie = prompt('Prolonger toutes les copies en cours de combien de minutes ?', '5');
    if (saisie === null) return;
    var minutes = parseInt(saisie, 10);
    if (!(minutes >= 1 && minutes <= 120)) { DevoirSessions._toast('Entre 1 et 120 minutes.', 'error'); return; }
    var r = await DevoirSessions._action('updateSession', { session_id: DevoirSessions._session.id, action: 'prolonger', minutes: minutes });
    if (r) DevoirSessions._toast(r.copies_prolongees + ' copie(s) prolongée(s) de ' + minutes + ' min.', 'success');
  },

  _fermer: async function () {
    var actives = DevoirSessions._copies.filter(DevoirSessions._estActive).length;
    if (!confirm('Fermer la session ?' + (actives ? '\n\n' + actives + ' copie(s) encore en cours seront rendues automatiquement, en l\'état.' : '') + '\n\nPlus aucun étudiant ne pourra entrer.')) return;
    await DevoirSessions._action('updateSession', { session_id: DevoirSessions._session.id, action: 'fermer' }, 'Session fermée.');
  },

  _annulerIncident: async function (evenementId) {
    if (!confirm('Annuler cet incident (faux positif) ?\n\nL\'exercice d\'origine est rétabli avec les réponses de l\'étudiant, l\'exercice de remplacement est conservé dans la copie sans être noté, et le compteur de sorties est décrémenté.')) return;
    var r = await DevoirSessions._action('cancelIncident', { evenement_id: evenementId });
    if (r) DevoirSessions._toast('Incident annulé : ' + r.effet + '.', 'success');
  },

  _deverrouiller: async function (copieId) {
    if (!confirm('Déverrouiller cette copie ? L\'étudiant pourra continuer. Le compteur d\'incidents est conservé : une nouvelle sortie de page la verrouillera de nouveau.')) return;
    await DevoirSessions._action('unlockCopy', { copie_id: copieId }, 'Copie déverrouillée.');
  },

  _liberer: async function (copieId) {
    if (!confirm('Libérer ce nom ? L\'étudiant pourra le choisir à nouveau depuis un autre poste et reprendre sa copie là où elle en était. Le poste actuel perd la main.')) return;
    await DevoirSessions._action('releaseName', { copie_id: copieId }, 'Nom libéré.');
  }
};

// Tests Node des fonctions pures (donneesVoir) : node scripts/test-devoir-direct.js
if (typeof module !== 'undefined' && module.exports) module.exports = DevoirSessions;
