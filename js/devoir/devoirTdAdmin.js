// Sous-onglet « TD » de l'onglet Devoirs (panneau admin) : import d'un TD (lot JSON
// « spark-devoir-td/1 » et PDF du corrigé), liste des TD et des séances, ouverture d'un TD pour une
// classe (les étudiants entrent avec le code fixe de leur classe et démarrent chacun leur minuteur),
// tableau de suivi en direct, puis correction (DevoirCorrection, rendu des parties par
// DevoirCorrectionTd) et publication du retour aux étudiants (publishFeedback).
// Lecture : DevoirStore ; actions sur les séances : Cloud Functions.
var DevoirTdAdmin = {
  _zone: null,
  _vue: 'liste',           // 'liste' | 'ouvrir' | 'suivi' | 'correction' (DevoirCorrection)
  _tds: [],
  _seances: [],            // sessions de type « td »
  _entrainements: [],      // sessions de type « entrainement » (DevoirEntrainementAdmin)
  _classes: [],
  _td: null,               // TD à ouvrir pour une classe
  _session: null,          // séance affichée dans le tableau de suivi
  _copies: [],
  _prives: {},             // copieId → partie privée (statut de correction, note, retour_obsolete)
  _ecoutes: [],
  _tic: null,
  _dernierSync: 0,
  _message: null,          // { html } : résultat du dernier import, gardé d'un affichage à l'autre
  _enCours: false,

  PROLONGATION_MINUTES: 15,
  DUREE_DEFAUT: 180,
  LIBELLES_SEANCE: { brouillon: 'brouillon', ouverte: 'ouvert', terminee: 'terminé', archivee: 'archivé' },
  LIBELLES_COPIE: { connecte: 'en cours', en_cours: 'en cours', rendue: 'rendu', rendue_auto: 'rendu (temps écoulé)', verrouillee: 'rendu' },

  _esc: function (s) { return DevoirAdmin._esc(s); },
  _toast: function (m, t) { DevoirAdmin._toast(m, t); },
  _ms: function (ts) { return DevoirOutils.ms(ts); },
  _estActive: function (c) { return DevoirOutils.estActive(c); },

  // 2:59:58 — même présentation que le minuteur de l'étudiant.
  _temps: function (ms) {
    var s = Math.max(0, Math.ceil(ms / 1000));
    var h = Math.floor(s / 3600);
    var mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    var ss = String(s % 60).padStart(2, '0');
    return h ? h + ':' + mm + ':' + ss : mm + ':' + ss;
  },
  _duree: function (minutes) { return DevoirOutils.duree(minutes); },

  _action: function (nom, donnees, succes) { return DevoirAdmin._action(nom, donnees, succes, 'DevoirTdAdmin'); },

  // ── Entrée et sortie (appelées par DevoirAdmin) ──────────────────────────────
  render: async function (zone) {
    var T = DevoirTdAdmin;
    T._zone = zone;
    if (T._vue === 'suivi' && T._session) return T._ouvrirSuivi(T._session.id);
    if (T._vue !== 'liste') T._vue = 'liste';
    zone.innerHTML = '<div class="ap-loading">Chargement...</div>';
    try {
      var r = await Promise.all([DevoirStore.listTd(), DevoirStore.listSessions(), DevoirStore.listClasses()]);
      T._tds = r[0];
      T._seances = r[1].filter(function (s) { return s.type === 'td'; });
      T._entrainements = r[1].filter(function (s) { return s.type === 'entrainement'; });
      T._classes = r[2];
      DevoirAdmin._classes = r[2];
    } catch (err) {
      zone.innerHTML = '<p class="dv-vide">Impossible de lire les TD : ' + T._esc(err.message || err.code) + '</p>';
      return;
    }
    T._afficher();
  },

  quitter: function () {
    var T = DevoirTdAdmin;
    T._ecoutes.forEach(function (stop) { stop(); });
    T._ecoutes = [];
    if (T._tic) { clearInterval(T._tic); T._tic = null; }
    DevoirCorrection.quitter();
    if (window.DevoirEntrainementAdmin) DevoirEntrainementAdmin.quitter();
  },

  _afficher: function () {
    var T = DevoirTdAdmin;
    if (!T._zone || !document.body.contains(T._zone)) { T.quitter(); return; }
    if (T._vue === 'correction' || T._vue === 'entrainement') return;      // écran tenu par DevoirCorrection ou DevoirEntrainementAdmin
    if (T._vue === 'ouvrir') T._zone.innerHTML = T._htmlOuvrir();
    else if (T._vue === 'suivi') { T._zone.innerHTML = T._htmlSuivi(); T._majTemps(); }
    else T._zone.innerHTML = T._htmlListe();
  },

  _retourListe: function () {
    var T = DevoirTdAdmin;
    T.quitter();
    T._vue = 'liste';
    T._session = null;
    T.render(T._zone);
  },

  _classe: function (id) { return DevoirTdAdmin._classes.find(function (c) { return c.id === id; }) || null; },

  // ── Liste : import, TD importés, séances ─────────────────────────────────────
  _htmlListe: function () {
    var T = DevoirTdAdmin;
    var e = T._esc;
    var html = (window.DevoirEntrainementAdmin ? DevoirEntrainementAdmin.htmlBloc(T._entrainements) : '') +
      '<section class="dv-td-adm-import">' +
      '<h3 class="dv-h3">Importer un TD</h3>' +
      '<p class="dv-aide">Le lot (fichier .json produit à partir du sujet) contient l\'énoncé et le corrigé de chaque réponse ; le PDF du corrigé est rangé à part. ' +
        'Les étudiants ne voient le TD que lorsque vous l\'ouvrez pour leur classe, et jamais le corrigé.</p>' +
      '<div class="dv-champs">' +
        '<label class="dv-label">Lot du TD (JSON)<input type="file" class="dv-input" id="dv-td-adm-lot" accept=".json,application/json" /></label>' +
        '<label class="dv-label">Corrigé (PDF)<input type="file" class="dv-input" id="dv-td-adm-pdf" accept="application/pdf,.pdf" /></label>' +
      '</div>' +
      '<div class="dv-boutons"><button class="ap-save-btn" id="dv-td-adm-importer" onclick="DevoirTdAdmin._importer()"' + (T._enCours ? ' disabled' : '') + '>Importer le TD</button></div>' +
      '<div id="dv-td-adm-import-msg" aria-live="polite">' + (T._message ? T._message.html : '') + '</div>' +
    '</section>';

    html += '<h3 class="dv-h3">TD importés (' + T._tds.length + ')</h3>';
    if (!T._tds.length) html += '<p class="dv-vide">Aucun TD pour l\'instant : importez un lot et le PDF de son corrigé.</p>';
    else {
      html += '<div class="dv-liste">' + T._tds.map(function (td) {
        var parties = Array.isArray(td.parties) ? td.parties : [];
        var bonus = parties.filter(function (p) { return p.bonus; }).length;
        var ouvertes = T._seances.filter(function (s) { return s.statut === 'ouverte' && (s.td || {}).id === td.id; });
        var etat = ouvertes.length
          ? 'ouvert pour ' + ouvertes.map(function (s) { var c = T._classe(s.classe_id); return e(s.classe_nom || (c && c.nom) || '') + (c && c.code_td ? ' (code ' + e(c.code_td) + ')' : ''); }).join(', ')
          : 'ouvert pour aucune classe';
        return '<div class="dv-carte dv-td-adm-td" data-td="' + e(td.id) + '">' +
          '<div class="dv-carte-info">' +
            '<div class="dv-carte-titre">' + e(td.titre) + (ouvertes.length ? ' <span class="dv-etat dv-etat--ok">ouvert</span>' : '') + '</div>' +
            '<div class="dv-carte-meta">' + e(td.id) + ' · version ' + e(td.version || '—') + ' · ' + parties.length + ' partie' + (parties.length > 1 ? 's' : '') +
              (bonus ? ' dont ' + bonus + ' bonus' : '') + (td.duree_minutes ? ' · ' + e(T._duree(td.duree_minutes)) + ' prévues' : '') + (td.logiciel ? ' · ' + e(td.logiciel) : '') + '</div>' +
            '<div class="dv-carte-meta">' + etat + '</div>' +
          '</div>' +
          '<div class="dv-carte-actions">' +
            '<button class="ap-save-btn dv-td-adm-ouvrir" onclick="DevoirTdAdmin._preparerOuverture(\'' + e(td.id) + '\')">Ouvrir pour une classe</button>' +
            '<button class="dv-btn-secondaire" onclick="DevoirTdAdmin._voirCorrige(\'' + e(td.id) + '\')">Corrigé (PDF)</button>' +
          '</div>' +
        '</div>';
      }).join('') + '</div>';
    }

    var seances = T._seances.slice().sort(function (a, b) {
      return (a.statut === 'ouverte' ? 0 : 1) - (b.statut === 'ouverte' ? 0 : 1) || T._ms(b.created_at) - T._ms(a.created_at);
    });
    if (seances.length) {
      html += '<h3 class="dv-h3">Séances de TD</h3>' + DevoirAdmin._htmlBarreSelection('td', seances, 'DevoirTdAdmin._supprimerSelection') +
        '<div class="dv-liste">' + seances.map(function (s) {
        var actions = s.statut === 'brouillon'
          ? '<button class="ap-save-btn" onclick="DevoirTdAdmin._ouvrirBrouillon(\'' + e(s.id) + '\')">Ouvrir</button>'
          : '<button class="ap-save-btn" onclick="DevoirTdAdmin._ouvrirSuivi(\'' + e(s.id) + '\')">' + (s.statut === 'ouverte' ? 'Suivi' : 'Voir les copies') + '</button>' +
            '<button class="ap-save-btn" onclick="DevoirTdAdmin._corriger(\'' + e(s.id) + '\')">Corriger</button>' +
            (s.statut === 'terminee' ? '<button class="dv-btn-secondaire dv-td-adm-rouvrir" onclick="DevoirTdAdmin._rouvrir(\'' + e(s.id) + '\')">Rouvrir</button>' : '') +
            (s.statut !== 'ouverte' ? '<button class="ap-reject-btn dv-supprimer-devoir" onclick="DevoirTdAdmin._supprimerSeance(\'' + e(s.id) + '\')">Supprimer</button>' : '');
        return '<div class="dv-carte dv-td-adm-seance' + (s.statut === 'archivee' ? ' dv-carte--inactive' : '') + '" data-session="' + e(s.id) + '">' +
          DevoirAdmin._htmlCaseSelection('td', s) +
          '<div class="dv-carte-info">' +
            '<div class="dv-carte-titre">' + e(s.titre) + ' <span class="dv-etat dv-etat--' + (s.statut === 'ouverte' ? 'ok' : 'info') + '">' + e(T.LIBELLES_SEANCE[s.statut] || s.statut) + '</span></div>' +
            '<div class="dv-carte-meta">' + e(s.classe_nom) + ' · ' + e(T._duree(s.duree_minutes || T.DUREE_DEFAUT)) + ' par étudiant · version ' + e((s.td || {}).version || '—') + '</div>' +
          '</div>' +
          '<div class="dv-carte-actions">' + actions + '</div>' +
        '</div>';
      }).join('') + '</div>';
    }
    return html;
  },

  _messageImport: function (html) {
    DevoirTdAdmin._message = { html: html };
    var z = document.getElementById('dv-td-adm-import-msg');
    if (z) z.innerHTML = html;
  },

  _importer: async function () {
    var T = DevoirTdAdmin;
    var e = T._esc;
    var fLot = (document.getElementById('dv-td-adm-lot').files || [])[0];
    var fPdf = (document.getElementById('dv-td-adm-pdf').files || [])[0];
    var erreur = function (titre, lignes) {
      T._messageImport('<div class="dv-msg dv-msg--erreur"><strong>' + e(titre) + '</strong>' +
        (lignes && lignes.length ? '<ul>' + lignes.map(function (m) { return '<li>' + e(m) + '</li>'; }).join('') + '</ul>' : '') + '</div>');
    };
    if (!fLot) { erreur('Choisissez le fichier du lot (JSON).'); return; }
    var lot;
    try { lot = JSON.parse(await fLot.text()); } catch (err) { erreur('Fichier du lot illisible.', [err.message]); return; }
    var bouton = document.getElementById('dv-td-adm-importer');
    if (bouton) bouton.disabled = true;
    T._enCours = true;
    T._messageImport('<p class="dv-aide">Import en cours…</p>');
    var r = null;
    try {
      r = await DevoirStore.saveLotTd(lot, fPdf);
    } catch (err) {
      if (err.code === 'version') {
        if (confirm('Remplacer la version ' + err.ancienne + ' par ' + err.nouvelle + ' ?\n\n' +
          'Les copies déjà commencées gardent leur propre énoncé : seules les copies commencées après le remplacement auront la nouvelle version.')) {
          try { r = await DevoirStore.saveLotTd(lot, fPdf, { remplacer: true }); } catch (err2) { console.error('[DevoirTdAdmin] import :', err2); erreur('Import impossible.', err2.erreurs || [err2.message || err2.code]); }
        } else {
          T._messageImport('<p class="dv-aide">Import annulé : la version ' + e(err.ancienne) + ' est conservée.</p>');
        }
      } else {
        console.error('[DevoirTdAdmin] import :', err);
        erreur(err.erreurs ? 'Lot refusé' : 'Import impossible.', err.erreurs || [err.message || err.code]);
      }
    }
    T._enCours = false;
    if (bouton) bouton.disabled = false;
    if (!r) return;
    // Liste relue AVANT d'annoncer l'import : « TD importé, version v2 » ne s'affiche jamais à côté
    // d'une carte qui montre encore l'ancienne version.
    try { T._tds = await DevoirStore.listTd(); } catch (err) { console.error(err); }
    T._messageImport('<p class="dv-msg dv-msg--ok">TD importé : « ' + e(lot.titre) + ' », version ' + e(lot.version || '—') + '.</p>');
    T._afficher();
  },

  _voirCorrige: async function (tdId) {
    var fenetre = window.open('', '_blank');
    try {
      var url = await (await DevoirFirebase.stockage()).ref(DevoirStore.CHEMIN_PDF_TD(tdId)).getDownloadURL();
      if (fenetre) fenetre.location = url; else window.location.href = url;
    } catch (err) {
      if (fenetre) fenetre.close();
      console.error('[DevoirTdAdmin] corrigé PDF :', err);
      DevoirTdAdmin._toast('PDF du corrigé introuvable : importez de nouveau le TD avec son PDF.', 'error');
    }
  },

  // ── Ouverture pour une classe ────────────────────────────────────────────────
  _preparerOuverture: function (tdId) {
    var T = DevoirTdAdmin;
    T._td = T._tds.find(function (x) { return x.id === tdId; }) || null;
    if (!T._td) return;
    T._vue = 'ouvrir';
    T._afficher();
  },

  _htmlOuvrir: function () {
    var T = DevoirTdAdmin;
    var e = T._esc;
    var td = T._td;
    var avecCode = T._classes.filter(function (c) { return c.code_td; });
    var duree = td.duree_minutes >= 30 && td.duree_minutes <= 480 ? td.duree_minutes : T.DUREE_DEFAUT;
    var corps = avecCode.length
      ? '<div class="dv-champs">' +
          '<label class="dv-label">Classe<select class="dv-input" id="dv-td-adm-classe">' + T._classes.map(function (c) {
            return '<option value="' + e(c.id) + '"' + (c.code_td ? '' : ' disabled') + '>' + e(c.nom) + ' (' + (c.code_td ? 'code ' + e(c.code_td) : 'pas de code des TD') + ')</option>';
          }).join('') + '</select></label>' +
          '<label class="dv-label">Durée pour chaque étudiant (minutes)<input class="dv-input" id="dv-td-adm-duree" type="number" min="30" max="480" value="' + e(duree) + '" /></label>' +
        '</div>' +
        '<p class="dv-aide">Chaque étudiant dispose de cette durée à partir de son clic sur « Commencer ». Le TD reste ouvert jusqu\'à ce que vous le fermiez.</p>' +
        '<div class="dv-boutons dv-boutons--fin">' +
          '<button class="ap-save-btn" id="dv-td-adm-ouvrir-confirmer" onclick="DevoirTdAdmin._ouvrirPourClasse()">Ouvrir le TD</button>' +
          '<button class="dv-btn-secondaire" onclick="DevoirTdAdmin._retourListe()">Annuler</button>' +
        '</div>'
      : '<p class="dv-vide">Aucune classe n\'a de code des TD : renseignez-le dans le sous-onglet « Classes » (fiche de la classe).</p>' +
        '<div class="dv-boutons"><button class="dv-btn-secondaire" onclick="DevoirTdAdmin._retourListe()">Retour</button></div>';
    return '<div class="dv-editeur">' +
      '<h3 class="dv-h3">Ouvrir « ' + e(td.titre) + ' » pour une classe</h3>' + corps +
    '</div>';
  },

  _ouvrirPourClasse: async function () {
    var T = DevoirTdAdmin;
    var td = T._td;
    var classeId = document.getElementById('dv-td-adm-classe').value;
    var classe = T._classe(classeId);
    var duree = parseInt(document.getElementById('dv-td-adm-duree').value, 10);
    if (!classe || !classe.code_td) { T._toast('Choisissez une classe qui a un code des TD.', 'error'); return; }
    if (!(duree >= 30 && duree <= 480)) { T._toast('Durée : de 30 à 480 minutes.', 'error'); return; }
    // Une seule séance non archivée par TD et par classe (le serveur le vérifie aussi) : un TD
    // fermé se rouvre, un brouillon s'ouvre, plutôt qu'une nouvelle séance (seconde tentative).
    var existante = T._seances.find(function (s) { return s.statut !== 'archivee' && s.classe_id === classeId && (s.td || {}).id === td.id; });
    if (existante && existante.statut === 'ouverte') { T._toast('Ce TD est déjà ouvert pour cette classe.', 'error'); return; }
    if (existante && existante.statut === 'brouillon') { T._ouvrirBrouillon(existante.id); return; }
    if (existante && existante.statut === 'terminee') { T._rouvrir(existante.id); return; }
    var bouton = document.getElementById('dv-td-adm-ouvrir-confirmer');
    bouton.disabled = true;
    var r = await T._action('createSession', { type: 'td', td_id: td.id, classe_id: classeId, duree_minutes: duree });
    if (!r) { bouton.disabled = false; return; }
    var o = await T._action('updateSession', { session_id: r.session_id, action: 'ouvrir' }, 'TD ouvert : donnez le code ' + classe.code_td + ' aux étudiants.');
    if (!o) { T._retourListe(); return; }   // la séance reste en brouillon dans la liste
    T._ouvrirSuivi(r.session_id);
  },

  _ouvrirBrouillon: async function (id) {
    if (await DevoirTdAdmin._action('updateSession', { session_id: id, action: 'ouvrir' }, 'TD ouvert.')) DevoirTdAdmin._ouvrirSuivi(id);
  },

  // ── Tableau de suivi ─────────────────────────────────────────────────────────
  _ouvrirSuivi: function (id) {
    var T = DevoirTdAdmin;
    T.quitter();
    T._vue = 'suivi';
    T._session = T._seances.find(function (s) { return s.id === id; }) || { id: id };
    T._copies = [];
    T._prives = {};
    T._chargerPrives(id);
    var erreur = function (err) { console.error('[DevoirTdAdmin] écoute :', err); T._toast('Lecture en direct interrompue : ' + (err.message || err.code), 'error'); };
    T._ecoutes.push(DevoirStore.ecouterSession(id, function (s) { if (s) { T._session = s; T._afficher(); } }, erreur));
    T._ecoutes.push(DevoirStore.ecouterCopies(id, function (copies) { T._copies = copies; T._afficher(); }, erreur));
    // La liste de la classe fait foi (un TD reste ouvert longtemps : arrivées, départs).
    DevoirStore.listClasses().then(function (cl) { T._classes = cl; DevoirAdmin._classes = cl; T._afficher(); }).catch(function (err) { console.error(err); });
    T._tic = setInterval(T._majTemps, 1000);
    T._afficher();
  },

  // Statuts de correction des copies (lus une fois : la correction se fait dans un autre écran).
  _chargerPrives: function (sessionId) {
    var T = DevoirTdAdmin;
    return DevoirStore.listPrives(sessionId).then(function (liste) {
      if (!T._session || T._session.id !== sessionId) return;
      T._prives = {};
      liste.forEach(function (p) { T._prives[p.id] = p; });
      T._afficher();
    }).catch(function (err) { console.error('[DevoirTdAdmin] corrections :', err); });
  },

  _fr: function (x) { return DevoirOutils.fr(Number(x) || 0); },   // valeur absente : « 0 »

  // État du retour d'une copie : à publier (validée), publié, ou modifié depuis la publication.
  _etatRetour: function (c) {
    var T = DevoirTdAdmin;
    var correction = ((T._prives[c.id] || {}).correction) || {};
    var validee = correction.statut === 'validee';
    // Publiée puis modifiée (marque du serveur), ou revalidée avec une autre note.
    if (c.retour && (correction.retour_obsolete || (validee && correction.note_finale !== c.retour.note))) return { code: 'obsolete', aPublier: validee };
    if (c.retour) return { code: 'publiee', aPublier: false };
    if (validee) return { code: 'validee', aPublier: true, note: correction.note_finale };
    return { code: '', aPublier: false };
  },

  _htmlRetour: function (c) {
    var T = DevoirTdAdmin;
    var e = T._esc;
    if (!c) return '<td>—</td>';
    var r = T._etatRetour(c);
    if (r.code === 'obsolete') return '<td><span class="dv-etat dv-etat--avert dv-td-adm-obsolete" title="L\'étudiant voit encore l\'ancien retour : validez la copie, puis publiez de nouveau">Modifiée depuis la publication</span></td>';
    if (r.code === 'publiee') return '<td><span class="dv-etat dv-etat--ok">publiée · ' + e(T._fr(c.retour.note)) + ' / 20</span></td>';
    if (r.code === 'validee') return '<td><span class="dv-etat dv-etat--info">validée, à publier · ' + e(T._fr(r.note)) + ' / 20</span></td>';
    return '<td>—</td>';
  },

  // Publie les copies validées de la séance : note, commentaires, erreurs relevées et corrigé
  // deviennent visibles pour chaque étudiant concerné. Les copies déjà publiées puis modifiées
  // et validées de nouveau sont republiées.
  _publier: async function () {
    var T = DevoirTdAdmin;
    var n = T._copies.filter(function (c) { return T._etatRetour(c).aPublier; }).length;
    if (!n || !T._session) return;
    if (!confirm('Publier ' + n + ' copie' + (n > 1 ? 's' : '') + ' ?\n\nChaque étudiant concerné verra sa note, les commentaires, les erreurs relevées et le corrigé du TD.')) return;
    var bouton = document.getElementById('dv-td-adm-publier');
    if (bouton) bouton.disabled = true;
    var r = await T._action('publishFeedback', { session_id: T._session.id });
    if (r && typeof r.publiees === 'number') T._toast(r.publiees + ' copie' + (r.publiees > 1 ? 's publiées' : ' publiée') + '.', 'success');
    await T._chargerPrives(T._session.id);
  },

  // Étudiants actifs de la classe, puis ceux qui ont une copie sans y figurer (partis depuis).
  _lignes: function () {
    var T = DevoirTdAdmin;
    var s = T._session;
    var classe = T._classe(s.classe_id);
    var etudiants = (classe ? (classe.etudiants || []).filter(function (x) { return x.actif !== false; }) : (s.etudiants || []))
      .map(function (x) { return { id: x.id, nom: x.nom }; });
    var vus = {};
    etudiants.forEach(function (x) { vus[x.id] = true; });
    var parEtudiant = {};
    T._copies.forEach(function (c) {
      parEtudiant[c.etudiant_id] = c;
      if (!vus[c.etudiant_id]) { vus[c.etudiant_id] = true; etudiants.push({ id: c.etudiant_id, nom: c.nom || c.etudiant_id }); }
    });
    return etudiants.map(function (x) { return { etudiant: x, copie: parEtudiant[x.id] || null }; });
  },

  _htmlSuivi: function () {
    var T = DevoirTdAdmin;
    var e = T._esc;
    var s = T._session;
    if (!s || !s.titre) return '<div class="ap-loading">Chargement...</div>';
    var ouverte = s.statut === 'ouverte';
    var classe = T._classe(s.classe_id);
    var compte = { aucun: 0, actif: 0, rendu: 0 };
    var lignes = T._lignes().map(function (l) {
      var c = l.copie;
      var etat, temps, actions = '';
      if (!c) {
        compte.aucun++;
        etat = '<span class="dv-etat dv-etat--info">pas commencé</span>';
        temps = '<td>—</td>';
      } else if (T._estActive(c)) {
        compte.actif++;
        etat = '<span class="dv-etat dv-etat--ok">en cours</span>';
        temps = '<td class="ds-temps" data-fin="' + T._ms(c.fin) + '"></td>';
        if (ouverte) actions += '<button class="dv-btn-secondaire dv-td-adm-plus" onclick="DevoirTdAdmin._prolonger(\'' + e(c.id) + '\')">+ ' + T.PROLONGATION_MINUTES + ' min</button>';
        if (ouverte && c.uid) actions += '<button class="dv-btn-secondaire dv-td-adm-liberer" onclick="DevoirTdAdmin._liberer(\'' + e(c.id) + '\')" title="Permet à l\'étudiant de reprendre son TD sur un autre poste">Libérer le nom</button>';
        if (!c.uid) actions += '<span class="dv-etat dv-etat--info">nom libéré</span>';
      } else {
        compte.rendu++;
        var rendu = T._ms(c.rendue_a);
        etat = '<span class="dv-etat dv-etat--info">' + e(T.LIBELLES_COPIE[c.statut] || c.statut) + '</span>';
        temps = '<td class="dv-carte-meta">' + (rendu ? 'rendu à ' + e(new Date(rendu).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })) : '—') + '</td>';
        // Copie rendue (ou publiée) : l'étudiant pourra l'ouvrir, et relire son retour, depuis un autre poste.
        if (c.uid) actions += '<button class="dv-btn-secondaire dv-td-adm-liberer" onclick="DevoirTdAdmin._liberer(\'' + e(c.id) + '\')" title="Permet à l\'étudiant d\'ouvrir sa copie depuis un autre poste">Libérer le nom</button>';
        else actions += '<span class="dv-etat dv-etat--info">nom libéré</span>';
      }
      // Copie commencée par erreur, par un tiers ou avant une absence : remise à zéro possible tant
      // qu'aucune correction n'a été préparée (le serveur le vérifie aussi).
      if (c && !((T._prives[c.id] || {}).correction)) actions += '<button class="dv-btn-secondaire dv-td-adm-raz" onclick="DevoirTdAdmin._reinitialiser(\'' + e(c.id) + '\')">Réinitialiser la copie</button>';
      return '<tr class="ds-ligne' + (c ? '' : ' ds-ligne--absent') + '" data-etudiant="' + e(l.etudiant.id) + '">' +
        '<td>' + e(l.etudiant.nom) + '</td><td>' + etat + '</td>' + temps + T._htmlRetour(c) + '<td class="dv-carte-actions">' + actions + '</td></tr>';
    }).join('');
    var aPublier = T._copies.filter(function (c) { return T._etatRetour(c).aPublier; }).length;
    var obsoletes = T._copies.filter(function (c) { return T._etatRetour(c).code === 'obsolete'; }).length;
    var code = classe && classe.code_td;
    return '<div class="ds-direct dv-td-adm-suivi" data-session="' + e(s.id) + '">' +
      '<div class="ds-entete">' +
        '<div><button class="dv-btn-lien ds-retour" onclick="DevoirTdAdmin._retourListe()">← TD</button>' +
          '<h3 class="dv-h3">' + e(s.titre) + ' <span class="dv-etat dv-etat--' + (ouverte ? 'ok' : 'info') + '">' + e(T.LIBELLES_SEANCE[s.statut] || s.statut) + '</span></h3>' +
          '<p class="dv-aide">' + e(s.classe_nom) + ' · ' + e(T._duree(s.duree_minutes || T.DUREE_DEFAUT)) + ' par étudiant, à partir de son clic sur « Commencer » · ' +
            compte.aucun + ' pas commencé' + (compte.aucun > 1 ? 's' : '') + ', ' + compte.actif + ' en cours, ' + compte.rendu + ' rendu' + (compte.rendu > 1 ? 's' : '') + '</p></div>' +
        (ouverte && code ? '<div class="ds-code" aria-label="Code de la classe"><span class="ds-code-label">sparklearning.fr/devoirs · TD · code de la classe</span><span class="ds-code-valeur" id="dv-td-adm-code">' + e(code) + '</span></div>' : '') +
      '</div>' +
      (ouverte && !code ? '<div class="dv-msg dv-msg--avert">Cette classe n\'a plus de code des TD : les étudiants ne peuvent pas entrer. Renseignez-le dans la fiche de la classe.</div>' : '') +
      '<div class="dv-boutons">' +
        (ouverte ? '<button class="ap-reject-btn" id="dv-td-adm-fermer" onclick="DevoirTdAdmin._fermer()">Fermer le TD</button>' : '') +
        (s.statut === 'terminee' ? '<button class="dv-btn-secondaire" id="dv-td-adm-rouvrir" onclick="DevoirTdAdmin._rouvrir(\'' + e(s.id) + '\')" title="Les copies déjà rendues restent rendues ; les étudiants qui ne l\'ont pas commencé pourront le faire">Rouvrir le TD</button>' : '') +
        '<button class="ap-save-btn" id="dv-td-adm-corriger" onclick="DevoirTdAdmin._corriger(\'' + e(s.id) + '\')">Corriger</button>' +
        '<button class="ap-save-btn" id="dv-td-adm-publier" onclick="DevoirTdAdmin._publier()"' + (aPublier ? '' : ' disabled') +
          ' title="Les étudiants voient leur note, les commentaires, les erreurs relevées et le corrigé du TD">Publier les copies validées (' + aPublier + ')</button>' +
      '</div>' +
      (obsoletes ? '<div class="dv-msg dv-msg--avert">' + obsoletes + ' copie' + (obsoletes > 1 ? 's modifiées' : ' modifiée') + ' depuis la publication : l\'étudiant voit encore l\'ancien retour. Validez-la' + (obsoletes > 1 ? 's' : '') + ', puis publiez de nouveau.</div>' : '') +
      '<table class="dv-table ds-table"><thead><tr><th>Étudiant</th><th>État</th><th>Temps restant</th><th>Retour</th><th></th></tr></thead><tbody>' + lignes + '</tbody></table>' +
    '</div>';
  },

  // Minuteurs rafraîchis sans reconstruire le tableau ; une copie au temps écoulé (poste éteint)
  // est rendue par le serveur.
  _majTemps: function () {
    var T = DevoirTdAdmin;
    if (!T._zone || !document.body.contains(T._zone)) { T.quitter(); return; }
    var maintenant = Date.now();
    var expiree = false;
    Array.prototype.forEach.call(T._zone.querySelectorAll('.dv-td-adm-suivi .ds-temps'), function (td) {
      var fin = Number(td.getAttribute('data-fin'));
      if (!fin) return;
      td.textContent = T._temps(fin - maintenant);
      td.classList.toggle('ds-temps--fin', fin - maintenant < 5 * 60 * 1000);
      if (fin - maintenant < -8000) expiree = true;
    });
    if (expiree && maintenant - T._dernierSync > 10000 && T._session) {
      T._dernierSync = maintenant;
      DevoirFirebase.appeler('syncSession', { session_id: T._session.id }).catch(function (err) { console.error('[DevoirTdAdmin] syncSession :', err); });
    }
  },

  _nomCopie: function (copieId) {
    var c = DevoirTdAdmin._copies.find(function (x) { return x.id === copieId; });
    return c ? c.nom : '';
  },

  _prolonger: async function (copieId) {
    var T = DevoirTdAdmin;
    await T._action('extendTdCopy', { copie_id: copieId, minutes: T.PROLONGATION_MINUTES }, T._nomCopie(copieId) + ' : ' + T.PROLONGATION_MINUTES + ' minutes de plus.');
  },

  _liberer: async function (copieId) {
    var T = DevoirTdAdmin;
    var nom = T._nomCopie(copieId);
    var c = T._copies.find(function (x) { return x.id === copieId; });
    if (c && !T._estActive(c)) {
      // Copie rendue ou publiée : l'ancien poste perd aussi l'accès au corrigé.
      var suite = c.retour
        ? 'L\'étudiant pourra consulter sa correction depuis un autre poste.'
        : 'L\'étudiant pourra consulter sa correction depuis un autre poste une fois publiée.';
      if (!confirm('Libérer le nom de ' + nom + ' ? ' + suite)) return;
      await T._action('releaseName', { copie_id: copieId }, 'Nom libéré : ' + nom + ' pourra ouvrir sa copie depuis un autre poste.');
      return;
    }
    if (!confirm('Libérer le nom de ' + nom + ' ? L\'étudiant pourra reprendre son TD sur un autre poste. Le poste actuel perd la main ; le minuteur continue.')) return;
    await T._action('releaseName', { copie_id: copieId }, 'Nom libéré : ' + nom + ' peut reprendre son TD sur un autre poste.');
  },

  // Copie effacée (réponses, captures, accès au corrigé) : l'étudiant recommence avec un minuteur neuf.
  // Effacement définitif : confirmé en tapant « supprimer <nom> » (règle des suppressions, 2026-12-10).
  _reinitialiser: async function (copieId) {
    var T = DevoirTdAdmin;
    var nom = T._nomCopie(copieId);
    var duree = T._duree((T._session && T._session.duree_minutes) || T.DUREE_DEFAUT);
    if (!DevoirAdmin._confirmerSuppression('Réinitialiser la copie de ' + (nom || 'cet étudiant') + ' ?\n\n' +
      'Seront effacées définitivement : toutes ses réponses, toutes les captures d\'écran qu\'il a déposées, et l\'accès au corrigé depuis le poste qui tenait la copie. ' +
      'Rien ne pourra être récupéré.\n\n' +
      'Le temps déjà passé ne compte plus : l\'étudiant recommencera le TD depuis le début, avec ' + duree + '.', nom)) return;
    await T._action('resetTdCopy', { copie_id: copieId }, 'Copie de ' + nom + ' réinitialisée.');
  },

  // Séance fermée ou archivée (essai, erreur…) : séance et copies effacées définitivement (deleteSession).
  _supprimerSeance: async function (id) {
    var T = DevoirTdAdmin;
    var s = T._seances.find(function (x) { return x.id === id; }) || {};
    if (!DevoirAdmin._confirmerSuppression('Supprimer définitivement la séance « ' + (s.titre || '') + ' » (' + (s.classe_nom || '') + ') ?\n\n' +
      'Toutes ses copies, captures, corrections et notes seront effacées, et disparaîtront du Suivi. Les étudiants pourront refaire ce TD.')) return;
    if (await T._action('deleteSession', { session_id: id }, 'Séance supprimée.')) T._retourListe();
  },

  // Plusieurs séances cochées (2026-12-17) : une seule confirmation « supprimer N séances ».
  _supprimerSelection: async function () {
    var T = DevoirTdAdmin;
    var faites = await DevoirAdmin._supprimerSessions('td', DevoirAdmin._selectionnees('td', T._seances), {
      singulier: 'séance', pluriel: 'séances', feminin: true,
      detail: 'Toutes leurs copies, captures, corrections et notes seront effacées, et disparaîtront du Suivi. Les étudiants pourront refaire ces TD.'
    });
    if (faites !== null) T._retourListe();
  },

  // TD fermé rouvert (même séance) : les copies rendues restent rendues.
  _rouvrir: async function (id) {
    var T = DevoirTdAdmin;
    if (!confirm('Rouvrir ce TD ?\n\nLes copies déjà rendues restent rendues ; les étudiants qui ne l\'ont pas commencé pourront le faire.')) return;
    if (!(await T._action('updateSession', { session_id: id, action: 'rouvrir' }, 'TD rouvert.'))) return;
    var s = T._seances.find(function (x) { return x.id === id; });
    if (s) s.statut = 'ouverte';
    T._ouvrirSuivi(id);
  },

  _fermer: async function () {
    var T = DevoirTdAdmin;
    var actives = T._copies.filter(T._estActive).length;
    if (!confirm('Fermer le TD ?' + (actives ? '\n\n' + actives + ' copie(s) encore en cours seront rendues en l\'état.' : '') + '\n\nPlus aucun étudiant ne pourra le commencer ni le reprendre.')) return;
    await T._action('updateSession', { session_id: T._session.id, action: 'fermer' }, 'TD fermé.');
  },

  // Relecture et validation des copies : DevoirCorrection, retour vers la rubrique TD.
  _corriger: function (id) {
    var T = DevoirTdAdmin;
    var session = (T._session && T._session.id === id && T._session.titre ? T._session : null) || T._seances.find(function (s) { return s.id === id; });
    if (!session) return;
    T.quitter();
    T._vue = 'correction';
    DevoirCorrection.ouvrir(T._zone, session, { retour: 'DevoirTdAdmin._retourListe()', libelle: '← TD' });
  }
};
