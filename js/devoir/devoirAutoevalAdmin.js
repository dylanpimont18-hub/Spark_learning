// Auto-évaluations dans le sous-onglet « TD » de l'onglet Devoirs (panneau admin), section placée
// sous les séances de TD (docs/superpowers/specs/2026-11-30-devoir-autoevaluation-design.md).
// L'enseignant ouvre, pour une classe (qui a un code des TD) et un chapitre, une courte évaluation
// que chaque étudiant passe seul depuis l'espace TD, quand il veut : exercices de la banque du
// chapitre, hors diagrammes papier, tirés avec leurs variantes ; minuteur propre à chaque copie ;
// deux essais au plus (le second une fois la première note validée). Suivi en direct (essai 1,
// essai 2, note retenue), correction par DevoirCorrection (retour « ← TD »).
// Écran tenu dans la zone de DevoirTdAdmin quand DevoirTdAdmin._vue === 'auto'.
// Lecture : DevoirStore ; actions : Cloud Functions (createSession, updateSession, extendTdCopy,
// releaseName, deleteSession).
var DevoirAutoevalAdmin = {
  _vue: 'ouvrir',          // 'ouvrir' | 'suivi'
  _session: null,          // auto-évaluation affichée dans le suivi
  _copies: [],
  _ecoutes: [],
  _tic: null,
  _dernierSync: 0,
  _compteurs: {},          // sessionId → { copies, aCorriger } (cartes de la liste)
  _form: null,             // { classe_id, chapitre, n, duree } : valeurs du formulaire

  N_DEFAUT: 2,
  DUREE_DEFAUT: 45,
  PROLONGATION_MINUTES: 15,

  _esc: function (s) { return DevoirAdmin._esc(s); },
  _T: function () { return DevoirTdAdmin; },
  _sessions: function () { return DevoirTdAdmin._autoevals || []; },

  quitter: function () {
    var A = DevoirAutoevalAdmin;
    A._ecoutes.forEach(function (stop) { stop(); });
    A._ecoutes = [];
    if (A._tic) { clearInterval(A._tic); A._tic = null; }
  },

  // Exercices utilisables seul, éventuellement chez soi : actifs, du chapitre, sans diagramme papier.
  _utilisables: function (chapitre) {
    return (DevoirAdmin._exercices || []).filter(function (x) {
      return x.chapitre === chapitre && x.actif !== false && !DevoirSessions._surPapier(x);
    });
  },

  // ── Section de la liste du sous-onglet TD ───────────────────────────────────
  htmlSection: function () {
    var A = DevoirAutoevalAdmin;
    var T = A._T();
    var e = A._esc;
    var sessions = A._sessions().slice().sort(function (a, b) {
      return (a.statut === 'ouverte' ? 0 : 1) - (b.statut === 'ouverte' ? 0 : 1) || T._ms(b.created_at) - T._ms(a.created_at);
    });
    var cartes = sessions.map(function (s) {
      var c = A._compteurs[s.id];
      var actions = s.statut === 'brouillon'
        ? '<button class="ap-save-btn" onclick="DevoirAutoevalAdmin._ouvrirBrouillon(\'' + e(s.id) + '\')">Ouvrir</button>'
        : '<button class="ap-save-btn" onclick="DevoirAutoevalAdmin._ouvrirSuivi(\'' + e(s.id) + '\')">Suivi</button>' +
          '<button class="ap-save-btn" onclick="DevoirAutoevalAdmin._corriger(\'' + e(s.id) + '\')">Corriger</button>' +
          (s.statut === 'ouverte' ? '<button class="ap-reject-btn" onclick="DevoirAutoevalAdmin._fermer(\'' + e(s.id) + '\')">Fermer</button>' : '') +
          (s.statut === 'terminee' ? '<button class="dv-btn-secondaire" onclick="DevoirAutoevalAdmin._rouvrir(\'' + e(s.id) + '\')">Rouvrir</button>' : '') +
          (s.statut !== 'ouverte' ? '<button class="ap-reject-btn dv-supprimer-devoir" onclick="DevoirAutoevalAdmin._supprimer(\'' + e(s.id) + '\')">Supprimer</button>' : '');
      return '<div class="dv-carte dv-auto-adm-carte' + (s.statut === 'archivee' ? ' dv-carte--inactive' : '') + '" data-session="' + e(s.id) + '">' +
        '<div class="dv-carte-info">' +
          '<div class="dv-carte-titre">' + e(s.titre) + ' <span class="dv-etat dv-etat--' + (s.statut === 'ouverte' ? 'ok' : 'info') + '">' + e(A._libelleStatut(s.statut)) + '</span></div>' +
          '<div class="dv-carte-meta">' + e(s.classe_nom) + ' · ' + e(s.exercices_par_etudiant) + ' exercice' + (s.exercices_par_etudiant > 1 ? 's' : '') + ' par copie · ' +
            e(T._duree(s.duree_minutes || A.DUREE_DEFAUT)) + ' par copie</div>' +
          '<div class="dv-carte-meta dv-auto-adm-compteur" data-compteur="' + e(s.id) + '">' + (c ? A._texteCompteur(c) : (s.statut === 'brouillon' ? 'pas encore ouverte' : '…')) + '</div>' +
        '</div>' +
        '<div class="dv-carte-actions">' + actions + '</div>' +
      '</div>';
    }).join('');
    return '<section class="dv-auto-adm" id="dv-auto-adm">' +
      '<h3 class="dv-h3">Auto-évaluations</h3>' +
      '<p class="dv-aide">Une courte évaluation que l\'étudiant passe seul, quand il veut, depuis l\'espace TD de sa classe (même code). ' +
        'Exercices tirés de la banque du chapitre, avec leurs variantes, hors diagrammes papier ; pas d\'anti-triche. ' +
        'Deux essais : le second une fois la première note validée ; la meilleure note est retenue dans le Suivi. L\'étudiant voit sa note dès que vous validez sa copie.</p>' +
      '<div class="dv-boutons"><button class="ap-save-btn" id="dv-auto-adm-nouvelle" onclick="DevoirAutoevalAdmin._preparer()">Ouvrir une auto-évaluation</button></div>' +
      (cartes ? '<div class="dv-liste">' + cartes + '</div>' : '<p class="dv-vide">Aucune auto-évaluation pour l\'instant.</p>') +
    '</section>';
  },

  _libelleStatut: function (statut) {
    return { brouillon: 'brouillon', ouverte: 'ouverte', terminee: 'fermée', archivee: 'archivée' }[statut] || statut;
  },

  _texteCompteur: function (c) {
    return c.copies + ' copie' + (c.copies > 1 ? 's' : '') + ' · ' + (c.aCorriger ? c.aCorriger + ' à corriger' : 'rien à corriger');
  },

  _estRendue: function (c) { return c.statut === 'rendue' || c.statut === 'rendue_auto' || c.statut === 'verrouillee'; },

  // Compteurs des cartes, lus après l'affichage de la liste : copies, et copies rendues dont la
  // note n'est pas encore validée (une copie validée porte son « retour »).
  chargerCompteurs: function () {
    var A = DevoirAutoevalAdmin;
    A._sessions().filter(function (s) { return s.statut !== 'brouillon'; }).forEach(function (s) {
      DevoirStore.listCopies(s.id).then(function (copies) {
        var c = { copies: copies.length, aCorriger: copies.filter(function (x) { return A._estRendue(x) && !x.retour; }).length };
        A._compteurs[s.id] = c;
        var z = document.querySelector('.dv-auto-adm-compteur[data-compteur="' + s.id + '"]');
        if (z) z.textContent = A._texteCompteur(c);
      }).catch(function (err) { console.error('[DevoirAutoevalAdmin] copies :', err); });
    });
  },

  // ── Écrans tenus dans la zone du sous-onglet TD ──────────────────────────────
  _afficher: function () {
    var A = DevoirAutoevalAdmin;
    var T = A._T();
    if (!T._zone || !document.body.contains(T._zone)) { T.quitter(); return; }
    if (A._vue === 'suivi') { T._zone.innerHTML = A._htmlSuivi(); A._majTemps(); }
    else { T._zone.innerHTML = A._htmlOuvrir(); A._majResume(); }
  },

  _preparer: function () {
    var A = DevoirAutoevalAdmin;
    var T = A._T();
    T.quitter();
    T._vue = 'auto';
    A._vue = 'ouvrir';
    A._session = null;
    var avecCode = T._classes.filter(function (c) { return c.code_td; });
    if (!A._form) A._form = { classe_id: avecCode.length ? avecCode[0].id : '', chapitre: DevoirEngine.CHAPITRES[0].id, n: A.N_DEFAUT, duree: A.DUREE_DEFAUT };
    A._afficher();
  },

  _htmlOuvrir: function () {
    var A = DevoirAutoevalAdmin;
    var T = A._T();
    var e = A._esc;
    var f = A._form;
    var avecCode = T._classes.filter(function (c) { return c.code_td; });
    if (!avecCode.length) {
      return '<div class="dv-editeur"><h3 class="dv-h3">Ouvrir une auto-évaluation</h3>' +
        '<p class="dv-vide">Aucune classe n\'a de code des TD : renseignez-le dans le sous-onglet « Classes » (fiche de la classe).</p>' +
        '<div class="dv-boutons"><button class="dv-btn-secondaire" onclick="DevoirTdAdmin._retourListe()">Retour</button></div></div>';
    }
    return '<div class="dv-editeur dv-auto-adm-form">' +
      '<h3 class="dv-h3">Ouvrir une auto-évaluation</h3>' +
      '<div class="dv-champs">' +
        '<label class="dv-label">Classe<select class="dv-input" id="dv-auto-adm-classe" onchange="DevoirAutoevalAdmin._lireForm()">' + T._classes.map(function (c) {
          return '<option value="' + e(c.id) + '"' + (c.code_td ? '' : ' disabled') + (c.id === f.classe_id ? ' selected' : '') + '>' + e(c.nom) + ' (' + (c.code_td ? 'code ' + e(c.code_td) : 'pas de code des TD') + ')</option>';
        }).join('') + '</select></label>' +
        '<label class="dv-label">Chapitre<select class="dv-input" id="dv-auto-adm-chapitre" onchange="DevoirAutoevalAdmin._lireForm()">' + DevoirEngine.CHAPITRES.map(function (c) {
          return '<option value="' + e(c.id) + '"' + (c.id === f.chapitre ? ' selected' : '') + '>' + e(DevoirEngine.libelleChapitre(c.id)) + ' (' + A._utilisables(c.id).length + ')</option>';
        }).join('') + '</select></label>' +
        '<label class="dv-label">Exercices par copie<input class="dv-input" id="dv-auto-adm-n" type="number" min="1" max="5" value="' + e(f.n) + '" oninput="DevoirAutoevalAdmin._lireForm()" /></label>' +
        '<label class="dv-label">Durée par copie (minutes)<input class="dv-input" id="dv-auto-adm-duree" type="number" min="10" max="120" value="' + e(f.duree) + '" oninput="DevoirAutoevalAdmin._lireForm()" /></label>' +
      '</div>' +
      '<p class="dv-aide" id="dv-auto-adm-resume" aria-live="polite"></p>' +
      '<p class="dv-aide">Chaque étudiant dispose de cette durée à partir de son clic sur « Commencer ». L\'auto-évaluation reste ouverte jusqu\'à ce que vous la fermiez.</p>' +
      '<div class="dv-boutons dv-boutons--fin">' +
        '<button class="ap-save-btn" id="dv-auto-adm-ouvrir" onclick="DevoirAutoevalAdmin._ouvrir()">Ouvrir l\'auto-évaluation</button>' +
        '<button class="dv-btn-secondaire" onclick="DevoirTdAdmin._retourListe()">Annuler</button>' +
      '</div>' +
    '</div>';
  },

  _lireForm: function () {
    var A = DevoirAutoevalAdmin;
    var v = function (id) { var el = document.getElementById(id); return el ? el.value : ''; };
    A._form = { classe_id: v('dv-auto-adm-classe'), chapitre: v('dv-auto-adm-chapitre'), n: parseInt(v('dv-auto-adm-n'), 10), duree: parseInt(v('dv-auto-adm-duree'), 10) };
    A._majResume();
  },

  // Nombre d'exercices utilisables ; il en faut au moins n, et 2n pour que le second essai porte
  // sur d'autres exercices.
  _majResume: function () {
    var A = DevoirAutoevalAdmin;
    var z = document.getElementById('dv-auto-adm-resume');
    var bouton = document.getElementById('dv-auto-adm-ouvrir');
    if (!z || !A._form) return;
    var nb = A._utilisables(A._form.chapitre).length;
    var n = A._form.n;
    var avis = '';
    if (!(n >= 1 && n <= 5)) avis = ' <span class="dv-etat dv-etat--ko">de 1 à 5 exercices par copie</span>';
    else if (nb < n) avis = ' <span class="dv-etat dv-etat--ko">il en faut au moins ' + n + '</span>';
    else if (nb < 2 * n) avis = ' <span class="dv-etat dv-etat--avert">peu de choix : le second essai reprendra des exercices déjà vus, avec d\'autres valeurs</span>';
    z.innerHTML = '<strong id="dv-auto-adm-nb">' + nb + '</strong> exercice' + (nb > 1 ? 's' : '') + ' utilisable' + (nb > 1 ? 's' : '') +
      ' (actifs, hors diagramme papier).' + avis;
    if (bouton) bouton.disabled = !(n >= 1 && n <= 5) || nb < n;
  },

  _ouvrir: async function () {
    var A = DevoirAutoevalAdmin;
    var T = A._T();
    A._lireForm();
    var f = A._form;
    var classe = T._classe(f.classe_id);
    if (!classe || !classe.code_td) { T._toast('Choisissez une classe qui a un code des TD.', 'error'); return; }
    if (!(f.duree >= 10 && f.duree <= 120)) { T._toast('Durée : de 10 à 120 minutes.', 'error'); return; }
    var ids = A._utilisables(f.chapitre).map(function (x) { return x.id; });
    if (!(f.n >= 1 && f.n <= 5) || ids.length < f.n) { T._toast('Pas assez d\'exercices utilisables dans ce chapitre.', 'error'); return; }
    // Une seule auto-évaluation non archivée par classe et par chapitre (vérifié aussi par le serveur).
    var existante = A._sessions().find(function (s) { return s.statut !== 'archivee' && s.classe_id === f.classe_id && s.chapitre === f.chapitre; });
    if (existante && existante.statut === 'ouverte') { T._toast('Cette auto-évaluation est déjà ouverte pour cette classe.', 'error'); A._ouvrirSuivi(existante.id); return; }
    if (existante && existante.statut === 'brouillon') { A._ouvrirBrouillon(existante.id); return; }
    if (existante && existante.statut === 'terminee') { A._rouvrir(existante.id); return; }
    var bouton = document.getElementById('dv-auto-adm-ouvrir');
    if (bouton) bouton.disabled = true;
    var r = await T._action('createSession', { type: 'autoeval', classe_id: f.classe_id, chapitre: f.chapitre, exercice_ids: ids, exercices_par_etudiant: f.n, duree_minutes: f.duree });
    if (!r) { if (bouton) bouton.disabled = false; return; }
    if (r.avertissement) T._toast(r.avertissement, 'info');
    var o = await T._action('updateSession', { session_id: r.session_id, action: 'ouvrir' }, 'Auto-évaluation ouverte : les étudiants la trouvent dans l\'espace TD (code ' + classe.code_td + ').');
    if (!o) { T._retourListe(); return; }
    A._ouvrirSuivi(r.session_id);
  },

  _ouvrirBrouillon: async function (id) {
    if (await DevoirAutoevalAdmin._T()._action('updateSession', { session_id: id, action: 'ouvrir' }, 'Auto-évaluation ouverte.')) DevoirAutoevalAdmin._ouvrirSuivi(id);
  },

  // ── Suivi d'une auto-évaluation ──────────────────────────────────────────────
  _ouvrirSuivi: function (id) {
    var A = DevoirAutoevalAdmin;
    var T = A._T();
    T.quitter();
    T._vue = 'auto';
    A._vue = 'suivi';
    A._session = A._sessions().find(function (s) { return s.id === id; }) || { id: id };
    A._copies = [];
    var erreur = function (err) { console.error('[DevoirAutoevalAdmin] écoute :', err); T._toast('Lecture en direct interrompue : ' + (err.message || err.code), 'error'); };
    A._ecoutes.push(DevoirStore.ecouterSession(id, function (s) { if (s) { A._session = s; A._afficher(); } }, erreur));
    A._ecoutes.push(DevoirStore.ecouterCopies(id, function (copies) { A._copies = copies; A._afficher(); }, erreur));
    DevoirStore.listClasses().then(function (cl) { T._classes = cl; DevoirAdmin._classes = cl; if (T._vue === 'auto') A._afficher(); }).catch(function (err) { console.error(err); });
    A._tic = setInterval(A._majTemps, 1000);
    A._afficher();
  },

  // Étudiants actifs de la classe, puis ceux qui ont une copie sans y figurer ; essais 1 et 2.
  _lignes: function () {
    var A = DevoirAutoevalAdmin;
    var T = A._T();
    var s = A._session;
    var classe = T._classe(s.classe_id);
    var etudiants = (classe ? (classe.etudiants || []).filter(function (x) { return x.actif !== false; }) : (s.etudiants || []))
      .map(function (x) { return { id: x.id, nom: x.nom }; });
    var vus = {};
    etudiants.forEach(function (x) { vus[x.id] = true; });
    var essais = {};
    A._copies.forEach(function (c) {
      (essais[c.etudiant_id] || (essais[c.etudiant_id] = {}))[c.tentative || 1] = c;
      if (!vus[c.etudiant_id]) { vus[c.etudiant_id] = true; etudiants.push({ id: c.etudiant_id, nom: c.nom || c.etudiant_id }); }
    });
    return etudiants.map(function (x) { var k = essais[x.id] || {}; return { etudiant: x, essais: [k[1] || null, k[2] || null] }; });
  },

  _htmlEssai: function (c, ouverte) {
    var A = DevoirAutoevalAdmin;
    var T = A._T();
    var e = A._esc;
    if (!c) return '<td><span class="dv-carte-meta">pas commencé</span></td>';
    var etat;
    var actions = '';
    if (T._estActive(c)) {
      etat = '<span class="dv-etat dv-etat--ok">en cours</span> <span class="ds-temps" data-fin="' + T._ms(c.fin) + '"></span>';
      if (ouverte) actions += '<button class="dv-btn-secondaire dv-auto-adm-plus" onclick="DevoirAutoevalAdmin._prolonger(\'' + e(c.id) + '\')">+ ' + A.PROLONGATION_MINUTES + ' min</button>';
    } else if (c.retour) {
      etat = '<span class="dv-etat dv-etat--ok">noté · ' + e(T._fr(c.retour.note)) + ' / 20</span>';
    } else {
      etat = '<span class="dv-etat dv-etat--info">' + e(T.LIBELLES_COPIE[c.statut] || c.statut) + '</span>';
    }
    if (c.uid) actions += '<button class="dv-btn-secondaire dv-auto-adm-liberer" onclick="DevoirAutoevalAdmin._liberer(\'' + e(c.id) + '\')" title="Permet à l\'étudiant de reprendre sa copie, ou de relire sa correction, depuis un autre poste">Libérer le nom</button>';
    else actions += '<span class="dv-etat dv-etat--info">nom libéré</span>';
    return '<td class="dv-auto-adm-essai" data-copie="' + e(c.id) + '">' + etat + '<div class="dv-carte-actions">' + actions + '</div></td>';
  },

  _htmlSuivi: function () {
    var A = DevoirAutoevalAdmin;
    var T = A._T();
    var e = A._esc;
    var s = A._session;
    if (!s || !s.titre) return '<div class="ap-loading">Chargement...</div>';
    var ouverte = s.statut === 'ouverte';
    var classe = T._classe(s.classe_id);
    var compte = { aucun: 0, actif: 0, aCorriger: 0 };
    var lignes = A._lignes().map(function (l) {
      var notes = l.essais.filter(function (c) { return c && c.retour; }).map(function (c) { return c.retour.note; });
      if (!l.essais[0] && !l.essais[1]) compte.aucun++;
      l.essais.forEach(function (c) {
        if (c && T._estActive(c)) compte.actif++;
        if (c && A._estRendue(c) && !c.retour) compte.aCorriger++;
      });
      var retenue = notes.length ? Math.max.apply(null, notes) : null;
      return '<tr class="ds-ligne' + (l.essais[0] || l.essais[1] ? '' : ' ds-ligne--absent') + '" data-etudiant="' + e(l.etudiant.id) + '">' +
        '<td>' + e(l.etudiant.nom) + '</td>' + A._htmlEssai(l.essais[0], ouverte) + A._htmlEssai(l.essais[1], ouverte) +
        '<td class="dc-note">' + (retenue === null ? '—' : '<strong>' + e(T._fr(retenue)) + '</strong> / 20') + '</td></tr>';
    }).join('');
    var code = classe && classe.code_td;
    return '<div class="ds-direct dv-auto-adm-suivi" data-session="' + e(s.id) + '">' +
      '<div class="ds-entete">' +
        '<div><button class="dv-btn-lien ds-retour" onclick="DevoirTdAdmin._retourListe()">← TD</button>' +
          '<h3 class="dv-h3">' + e(s.titre) + ' <span class="dv-etat dv-etat--' + (ouverte ? 'ok' : 'info') + '">' + e(A._libelleStatut(s.statut)) + '</span></h3>' +
          '<p class="dv-aide">' + e(s.classe_nom) + ' · ' + e(s.exercices_par_etudiant) + ' exercice' + (s.exercices_par_etudiant > 1 ? 's' : '') + ' et ' +
            e(T._duree(s.duree_minutes || A.DUREE_DEFAUT)) + ' par copie · ' + compte.aucun + ' pas commencé' + (compte.aucun > 1 ? 's' : '') + ', ' +
            compte.actif + ' en cours, ' + compte.aCorriger + ' à corriger</p></div>' +
        (ouverte && code ? '<div class="ds-code" aria-label="Code de la classe"><span class="ds-code-label">sparklearning.fr/devoirs · TD · code de la classe</span><span class="ds-code-valeur">' + e(code) + '</span></div>' : '') +
      '</div>' +
      (ouverte && !code ? '<div class="dv-msg dv-msg--avert">Cette classe n\'a plus de code des TD : les étudiants ne peuvent pas entrer. Renseignez-le dans la fiche de la classe.</div>' : '') +
      '<div class="dv-boutons">' +
        (ouverte ? '<button class="ap-reject-btn" id="dv-auto-adm-fermer" onclick="DevoirAutoevalAdmin._fermer(\'' + e(s.id) + '\')">Fermer l\'auto-évaluation</button>' : '') +
        (s.statut === 'terminee' ? '<button class="dv-btn-secondaire" id="dv-auto-adm-rouvrir" onclick="DevoirAutoevalAdmin._rouvrir(\'' + e(s.id) + '\')">Rouvrir</button>' : '') +
        '<button class="ap-save-btn" id="dv-auto-adm-corriger" onclick="DevoirAutoevalAdmin._corriger(\'' + e(s.id) + '\')">Corriger</button>' +
      '</div>' +
      '<p class="dv-aide">La note d\'un essai devient visible pour l\'étudiant dès que vous validez sa copie. Le second essai n\'est possible qu\'ensuite ; la meilleure des deux notes est retenue.</p>' +
      '<table class="dv-table ds-table"><thead><tr><th>Étudiant</th><th>Essai 1</th><th>Essai 2</th><th>Note retenue</th></tr></thead><tbody>' + lignes + '</tbody></table>' +
    '</div>';
  },

  // Minuteurs rafraîchis sans reconstruire le tableau ; une copie au temps écoulé est rendue par le serveur.
  _majTemps: function () {
    var A = DevoirAutoevalAdmin;
    var T = A._T();
    if (!T._zone || !document.body.contains(T._zone)) { T.quitter(); return; }
    var maintenant = Date.now();
    var expiree = false;
    Array.prototype.forEach.call(T._zone.querySelectorAll('.dv-auto-adm-suivi .ds-temps'), function (z) {
      var fin = Number(z.getAttribute('data-fin'));
      if (!fin) return;
      z.textContent = T._temps(fin - maintenant);
      z.classList.toggle('ds-temps--fin', fin - maintenant < 5 * 60 * 1000);
      if (fin - maintenant < -8000) expiree = true;
    });
    if (expiree && maintenant - A._dernierSync > 10000 && A._session) {
      A._dernierSync = maintenant;
      DevoirFirebase.appeler('syncSession', { session_id: A._session.id }).catch(function (err) { console.error('[DevoirAutoevalAdmin] syncSession :', err); });
    }
  },

  _nomCopie: function (copieId) {
    var c = DevoirAutoevalAdmin._copies.find(function (x) { return x.id === copieId; });
    return c ? c.nom + ' (essai ' + (c.tentative || 1) + ')' : '';
  },

  _prolonger: async function (copieId) {
    var A = DevoirAutoevalAdmin;
    await A._T()._action('extendTdCopy', { copie_id: copieId, minutes: A.PROLONGATION_MINUTES }, A._nomCopie(copieId) + ' : ' + A.PROLONGATION_MINUTES + ' minutes de plus.');
  },

  _liberer: async function (copieId) {
    var A = DevoirAutoevalAdmin;
    var nom = A._nomCopie(copieId);
    var c = A._copies.find(function (x) { return x.id === copieId; });
    var suite = c && A._T()._estActive(c)
      ? 'L\'étudiant pourra reprendre sa copie sur un autre poste. Le poste actuel perd la main ; le minuteur continue.'
      : 'L\'étudiant pourra relire sa correction depuis un autre poste.';
    if (!confirm('Libérer le nom de ' + nom + ' ? ' + suite)) return;
    await A._T()._action('releaseName', { copie_id: copieId }, 'Nom libéré : ' + nom + '.');
  },

  _fermer: async function (id) {
    var A = DevoirAutoevalAdmin;
    var T = A._T();
    var actives = A._session && A._session.id === id ? A._copies.filter(T._estActive).length : 0;
    if (!confirm('Fermer l\'auto-évaluation ?' + (actives ? '\n\n' + actives + ' copie(s) encore en cours seront rendues en l\'état.' : '') +
      '\n\nPlus aucun étudiant ne pourra la commencer ni la retenter ; les notes validées restent consultables.')) return;
    if (!(await T._action('updateSession', { session_id: id, action: 'fermer' }, 'Auto-évaluation fermée.'))) return;
    if (T._vue !== 'auto') T._retourListe();
  },

  // Auto-évaluation fermée rouverte (même séance) : les essais déjà faits restent faits.
  _rouvrir: async function (id) {
    var A = DevoirAutoevalAdmin;
    var T = A._T();
    if (!confirm('Rouvrir cette auto-évaluation ?\n\nLes essais déjà faits restent faits ; les étudiants pourront commencer ou retenter.')) return;
    if (!(await T._action('updateSession', { session_id: id, action: 'rouvrir' }, 'Auto-évaluation rouverte.'))) return;
    var s = A._sessions().find(function (x) { return x.id === id; });
    if (s) s.statut = 'ouverte';
    A._ouvrirSuivi(id);
  },

  // Fermée ou en brouillon (essai, erreur…) : séance et copies effacées définitivement (deleteSession).
  _supprimer: async function (id) {
    var A = DevoirAutoevalAdmin;
    var s = A._sessions().find(function (x) { return x.id === id; }) || {};
    if (!confirm('Supprimer définitivement « ' + (s.titre || '') + ' » (' + (s.classe_nom || '') + ') ?\n\n' +
      'Toutes ses copies, corrections et notes seront effacées, et disparaîtront du Suivi.')) return;
    if (await A._T()._action('deleteSession', { session_id: id }, 'Auto-évaluation supprimée.')) A._T()._retourListe();
  },

  // Relecture et validation des copies : DevoirCorrection, retour vers le sous-onglet TD.
  _corriger: function (id) {
    var A = DevoirAutoevalAdmin;
    var T = A._T();
    var session = (A._session && A._session.id === id && A._session.titre ? A._session : null) || A._sessions().find(function (s) { return s.id === id; });
    if (!session) return;
    T.quitter();
    T._vue = 'correction';
    A._session = null;
    DevoirCorrection.ouvrir(T._zone, session, { retour: 'DevoirTdAdmin._retourListe()', libelle: '← TD' });
  }
};
