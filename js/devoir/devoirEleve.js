// Vue étudiant du module « devoir » (page devoir.html, servie sur /devoir).
// Entrée par choix de la classe, code de session puis choix du nom ; salle d'attente (nom affiché
// en grand) jusqu'au lancement par l'enseignant ; composition en blocs de réponse, brouillon
// automatique, minuteur, rendu. Le navigateur n'est qu'un affichage : le temps, le tirage et
// les statuts sont décidés par les Cloud Functions (functions/src/session.ts). Cette page ne
// reçoit jamais ni corrigé, ni barème, ni note (voir firestore.rules).
// Anti-triche (MVP-3) : la page signale au serveur ses sorties (onglet masqué, fenêtre inactive)
// et les collages qu'elle bloque ; c'est le serveur qui mesure l'absence et applique la règle
// (functions/src/antitriche.ts). Le blocage est dissuasif, pas absolu. Chaque évaluation porte
// ses règles (copie.regles, js/devoir/devoirAntitriche.js) : sorties interdites, notées ou libres,
// collage bloqué ou permis, énoncé protégé ou non ; l'enseignant peut les changer en direct.
// Premier écran : « Évaluation » (ce parcours) ou « TD » (js/devoir/devoirEleveTd.js, code fixe de
// la classe). Une copie de TD (copie.type === 'td') reprend le brouillon, le minuteur et le rendu
// de ce fichier, sans aucun anti-triche : ni signalement des sorties, ni collage bloqué.
var DevoirEleve = {
  CLE: 'spark_devoir_eleve',                 // { code, copie_id } : reprise après rafraîchissement
  CLE_BROUILLON: 'spark_devoir_brouillon_',  // + copie_id : saisie conservée hors ligne
  CLE_VIE: 'spark_devoir_vie_',              // + copie_id : dernier signe de vie de la page (ms)
  // La saisie est déjà gardée sur le poste à chaque touche, et part au serveur dès que l'étudiant
  // quitte une case, change d'exercice, quitte la page ou rend. Sinon, toutes les 30 s si elle a
  // changé (2026-12-15, suivi en direct de l'enseignant ; 3 min auparavant).
  AUTOSAVE_MS: 30 * 1000,
  ALERTE_FIN_MS: 5 * 60 * 1000,
  // Réveil anticipé de submitCopy avant la fin du temps : le rendu automatique ne paie pas le
  // démarrage à froid de la fonction (~7 s).
  REVEIL_RENDU_MS: 2 * 60 * 1000,
  // Alertes de temps (bandeau annoncé aux lecteurs d'écran), une seule fois chacune.
  ALERTES_TEMPS: [
    { ms: 5 * 60 * 1000, texte: 'Il reste 5 minutes. Votre copie sera rendue automatiquement à la fin du temps.' },
    { ms: 60 * 1000, texte: 'Il reste 1 minute.' }
  ],
  // Rendu interrompu par une coupure réseau : reprises de plus en plus espacées (2 s, 4 s… 30 s).
  REPRISE_RENDU_MS: 2000,
  REPRISE_RENDU_MAX_MS: 30000,
  // « Quitter » un exercice d'entraînement ou un TD : la saisie part d'abord, la sortie n'attend pas
  // plus que ce délai (coupure réseau : la saisie reste gardée sur ce poste).
  SORTIE_ATTENTE_MS: 8000,
  MESSAGE_SAISIE_PERDUE: 'Une partie de votre saisie n\'a pas pu être envoyée : prévenez votre enseignant. Elle reste gardée sur ce poste.',
  SYMBOLES: ['×', '÷', '²', '³', '√', '·', '≈', '≤', '≥', '→', '°', 'Δ', 'θ', 'λ', 'η', 'ρ', 'Φ', 'π', 'Ω', 'µ'],

  _racine: null,
  _app: null,
  _uid: null,
  _code: '',
  _classe: null,        // { id, nom } : classe choisie au premier écran
  _session: null,        // résumé { titre, classe_nom, duree_minutes, exercices_par_etudiant }
  _copieId: null,
  _copie: null,          // dernier état reçu du serveur
  _decalage: 0,          // heure serveur − heure du poste (ms)
  _brouillons: {},       // { attributionId: { blocId: texte } } : ce qui est à l'écran
  _sales: {},            // attributions modifiées depuis le dernier enregistrement réussi
  _envois: {},           // attributions en cours d'envoi
  _courant: null,
  _horsLigne: false,
  _renduEnCours: false,
  _desabonner: null,
  _tic: null,
  _dernierEnvoi: 0,
  _aRenvoyer: {},
  _champActif: null,
  _absence: null,        // { debut, source, attribution } tant que la page n'est plus au premier plan
  _dechargement: 0,      // heure du dernier beforeunload (rafraîchissement ou fermeture en cours)
  _sortieEnCours: false, // « Quitter » un exercice d'entraînement ou un TD : saisie en cours d'envoi
  _dernierCollage: 0,
  _repriseRendu: null,   // minuterie de la reprise du rendu après une coupure (une seule à la fois)
  _repriseAuto: false,
  _repriseSansSaisie: false,
  _essaisRendu: 0,
  _rendueConfirmee: null, // copie dont le serveur a confirmé le rendu : plus rien à lui envoyer
  _refusRendu: null,     // rendu refusé par le serveur : copie|fin|statut (_cleRefus), le battement ne le relance pas
  _saisieNonEnvoyee: false, // le serveur a refusé une partie de la saisie : copie locale gardée
  _reveilRendu: null,    // copie pour laquelle submitCopy a été réveillée avant la fin
  _resteAvant: null,     // { copie, reste } : temps restant au battement précédent (alertes)
  _alertesFaites: {},    // copie|seuil → true
  _texteASoi: '',        // dernier texte copié ou coupé dans une réponse de cette page (normalisé)
  _collageASoiA: 0,      // heure du dernier collage reconnu comme « texte à soi »
  // Plein écran et saisie en rafale (2026-12-15)
  _sortiePleinEcran: false, // sortie du plein écran constatée pendant la composition (comptée comme une sortie de page)
  _echecsPleinEcran: 0,     // demandes refusées par le navigateur pendant un geste de l'étudiant
  _pleinEcranRefuse: false, // navigateur qui refuse le plein écran : rien n'est imposé
  _clavierVerrouille: false,
  _rafales: {},          // copie|exercice|bloc → état de DevoirAntitriche.rafale
  _annulationA: 0,       // heure du dernier Ctrl+Z / Ctrl+Y (un texte rétabli n'est pas une rafale)
  _focusAvantVoile: null, // élément qui avait le focus avant le voile de l'énoncé (rendu à sa levée)
  _modale: null,         // { zone, origine, origineId, clavier } : fenêtre ouverte dans #de-modale

  _esc: function (s) { return DevoirOutils.esc(s); },

  _maintenant: function () { return Date.now() + DevoirEleve._decalage; },
  _caler: function (heureServeur) { if (typeof heureServeur === 'number') DevoirEleve._decalage = heureServeur - Date.now(); },
  _ms: function (ts) { return DevoirOutils.ms(ts); },
  _active: function (c) { return DevoirOutils.estActive(c); },   // copie absente : non active

  // Un énoncé mal formé ne bloque jamais l'épreuve (DevoirOutils.rendreMaths n'échoue pas).
  _katex: function () {
    // Cadres de réponse, et réponse relue à côté du corrigé d'entraînement : un « $ » tapé par
    // l'étudiant reste du texte (équations déjà rendues).
    DevoirOutils.rendreMaths(DevoirEleve._racine, ['de-eq-pile', 'de-ent-reponse', 'de-filigrane']);
  },

  _memoire: function (cle, valeur) {
    try {
      if (valeur === undefined) return JSON.parse(localStorage.getItem(cle) || 'null');
      if (valeur === null) localStorage.removeItem(cle);
      else localStorage.setItem(cle, JSON.stringify(valeur));
    } catch (e) { /* stockage indisponible : l'épreuve continue sans reprise locale */ }
    // La mémoire de reprise suit aussi l'onglet (_onglet) : un rechargement de cet onglet ne pose
    // jamais la question d'identité.
    if (cle === DevoirEleve.CLE && valeur !== undefined) DevoirEleve._onglet((valeur && valeur.copie_id) || null);
    return null;
  },

  // Copie tenue par CET onglet (sessionStorage : survit à un rechargement, pas à la fermeture de
  // l'onglet ni du navigateur). Sans argument : la lit ; null : l'oublie.
  CLE_ONGLET: 'spark_devoir_onglet',
  _onglet: function (copieId) {
    try {
      if (copieId === undefined) return sessionStorage.getItem(DevoirEleve.CLE_ONGLET);
      if (copieId) sessionStorage.setItem(DevoirEleve.CLE_ONGLET, copieId);
      else sessionStorage.removeItem(DevoirEleve.CLE_ONGLET);
    } catch (e) { /* stockage de l'onglet indisponible : seule la règle du délai s'applique */ }
    return null;
  },

  // ── Démarrage ──────────────────────────────────────────────────────────────
  init: function () {
    var D = DevoirEleve;
    D._racine = document.getElementById('devoir');
    D._ecranMessage('Chargement…');
    // Éditeur d'équations : chargé en arrière-plan dès l'ouverture, sans jamais retenir la page.
    if (window.DevoirEditeurEquation) DevoirEditeurEquation.charger();
    DevoirFirebase.preparer();
    // Application nommée : l'identité anonyme de l'épreuve est séparée de la session du site.
    D._app = firebase.initializeApp(FIREBASE_CONFIG, 'devoir');
    DevoirFirebase.brancher(D._app);
    // En parallèle de la connexion anonyme : les fonctions démarrent pendant que l'étudiant lit.
    DevoirFirebase.reveiller(DevoirFirebase.FONCTIONS_ETUDIANT);
    var pret = false;
    D._app.auth().onAuthStateChanged(function (user) {
      if (!user) {
        D._app.auth().signInAnonymously().catch(function (err) {
          console.error('[DevoirEleve] connexion anonyme :', err);
          D._ecranMessage('Le service est momentanément indisponible. Prévenez votre enseignant.');
        });
        return;
      }
      D._uid = user.uid;
      if (pret) return;
      pret = true;
      D._reprendre();
    });
    window.addEventListener('online', function () {
      // Retour du réseau : un rendu refusé pendant la coupure (session lue hors ligne…) peut repartir.
      D._refusRendu = null;
      // Rendu interrompu par la coupure : il repart tout de suite, sans attendre sa minuterie.
      if (D._repriseRendu) { clearTimeout(D._repriseRendu); D._repriseRendu = null; D._rendre(D._repriseAuto, true, D._repriseSansSaisie); return; }
      D._toutEnvoyer();
    });
    document.addEventListener('visibilitychange', D._surFocus);
    window.addEventListener('blur', D._surFocus);
    window.addEventListener('focus', D._surFocus);
    ['copy', 'cut', 'contextmenu', 'dragstart'].forEach(function (type) { document.addEventListener(type, D._surCopieEnonce, true); });
    // Après la protection de l'énoncé : le texte copié ou coupé dans une réponse est retenu.
    ['copy', 'cut'].forEach(function (type) { document.addEventListener(type, D._surCopieReponse, true); });
    // Plein écran obligatoire (2026-12-15) : sortie suivie ; demandé de nouveau au premier geste ;
    // raccourcis de navigation refusés pendant la composition ; Ctrl+Z repéré (saisie en rafale).
    document.addEventListener('fullscreenchange', D._surPleinEcran);
    document.addEventListener('click', D._surGeste, true);
    document.addEventListener('keydown', D._surGeste, true);
    document.addEventListener('keydown', D._surRaccourci, true);
    document.addEventListener('beforeinput', function (ev) {
      if (/^history(Undo|Redo)$/.test(ev.inputType || '')) D._annulationA = Date.now();
    }, true);
    window.addEventListener('beforeunload', function (e) {
      D._dechargement = Date.now();
      // Épreuve surveillée en plein écran : quitter ou recharger la page est toujours confirmé.
      if (D._active(D._copie) && (Object.keys(D._sales).length || D._pleinEcranExige())) { e.preventDefault(); e.returnValue = ''; }
    });
  },

  // Rafraîchissement ou plantage du navigateur : la copie mémorisée est rouverte directement.
  // Poste partagé (2026-12-31) : une copie encore en cours dont la page s'est tue depuis plus de
  // QUESTION_IDENTITE_MS (page fermée puis rouverte, peut-être par un autre étudiant) n'est rouverte
  // qu'après « Vous êtes bien <nom> ? » (_ecranIdentite). Un rafraîchissement ou un plantage repris
  // aussitôt rouvre la copie sans question.
  // Échec de lecture : la mémoire de reprise n'est oubliée que si la copie n'est plus lisible d'ici
  // (reprise sur un autre poste : permission-denied) ou n'existe plus ; une coupure réseau la garde,
  // avec un bouton « Réessayer ».
  _reprendre: function () {
    var D = DevoirEleve;
    var m = D._memoire(D.CLE);
    if (!m || !m.copie_id) return D._ecranAccueil();
    D._ecranMessage('Chargement…');
    D._app.firestore().collection('devoir_copies').doc(m.copie_id).get().then(function (doc) {
      if (!doc.exists) { var absente = new Error('copie absente'); absente.code = 'not-found'; throw absente; }
      var lue = doc.data();
      if (D._active(lue) && D._questionIdentite(m.copie_id)) return D._ecranIdentite(m, lue);
      D._rouvrir(m, lue);
    }).catch(function (err) {
      var code = (err && err.code) || '';
      if (/permission-denied|not-found/.test(code)) {
        // Copie reprise sur un autre poste, ou session supprimée : retour au premier écran.
        D._memoire(D.CLE, null);
        D._ecranAccueil();
        return;
      }
      console.error('[DevoirEleve] reprise :', err);
      D._ecranRepriseImpossible();
    });
  },

  // Plus de QUESTION_IDENTITE_MS sans signe de vie de la page (ou aucun) : on demande qui est là.
  // Jamais pour un rechargement de l'onglet qui tenait déjà la copie (_onglet), quelle que soit
  // l'heure du poste : seule une page rouverte dans un nouvel onglet ou un navigateur relancé est concernée.
  QUESTION_IDENTITE_MS: 2 * 60 * 1000,
  _questionIdentite: function (copieId) {
    var D = DevoirEleve;
    if (D._onglet() === copieId) return false;
    var vie = D._memoire(D.CLE_VIE + copieId);
    return typeof vie !== 'number' || Date.now() - vie > D.QUESTION_IDENTITE_MS;
  },

  // « Vous êtes bien <nom> ? » : Oui rouvre la copie (le clic sert aussi à demander le plein écran) ;
  // Non revient au premier écran sans rien toucher (ni serveur, ni mémoire de reprise, ni saisie
  // gardée sur le poste) : le vrai titulaire peut encore la reprendre ici.
  _ecranIdentite: function (m, lue) {
    var D = DevoirEleve;
    var e = D._esc;
    D._racine.innerHTML =
      '<main class="de-centre"><div class="de-carte">' +
        '<h1 class="de-titre">' + e(lue.titre || 'Devoir') + '</h1>' +
        '<div class="de-confirmation" role="group" aria-labelledby="de-identite-question">' +
          '<p id="de-identite-question">Une copie est en cours sur ce poste. Vous êtes bien <strong>' + e(lue.nom || '') + '</strong> ?</p>' +
          '<div class="de-actions"><button class="de-btn" id="de-identite-oui">Oui, c\'est moi : reprendre</button>' +
          '<button class="de-btn de-btn--secondaire" id="de-identite-non">Non, ce n\'est pas moi</button></div>' +
        '</div>' +
      '</div></main>';
    document.getElementById('de-identite-oui').addEventListener('click', function () {
      // Épreuve surveillée : le navigateur n'ouvre le plein écran que pendant un geste.
      if (!D._estTd(lue) && DevoirAntitriche.deCopie(lue).sorties !== 'libres') D._demanderPleinEcran();
      D._ecranMessage('Chargement…');
      D._rouvrir(m, lue);
    });
    document.getElementById('de-identite-non').addEventListener('click', function () { D._ecranAccueil(); });
    document.getElementById('de-identite-oui').focus();
  },

  // Lecture de la copie impossible (réseau coupé, service indisponible) : rien n'est oublié.
  _ecranRepriseImpossible: function () {
    var D = DevoirEleve;
    D._racine.innerHTML =
      '<main class="de-centre"><div class="de-carte">' +
        '<h1 class="de-titre">Devoir en classe</h1>' +
        '<p class="de-info" role="alert">Votre copie n\'a pas pu être rouverte : la connexion semble coupée. Vos réponses déjà enregistrées sont conservées.</p>' +
        '<p class="de-info">Réessayez dans un instant. Si cela dure, prévenez votre enseignant.</p>' +
        '<button class="de-btn" id="de-reprise-reessayer">Réessayer</button>' +
      '</div></main>';
    var bouton = document.getElementById('de-reprise-reessayer');
    bouton.addEventListener('click', function () { D._reprendre(); });
    bouton.focus();
  },

  // Copie mémorisée rouverte (lue : son dernier état, déjà lu).
  _rouvrir: function (m, lue) {
    var D = DevoirEleve;
    D._onglet(m.copie_id);
    if ((m.type === 'td' || m.type === 'entrainement') && window.DevoirEleveTd) DevoirEleveTd.restaurer(m);
    D._code = m.code || '';
    D._ouvrirCopie(m.copie_id);
    // Entraînement d'une classe aux rangs allumés (m.rang, posé par DevoirEleveEntrainement._ouvrir) :
    // le rang est relu, pour la couleur du palier visé et le bandeau du gain. Classe éteinte :
    // aucun appel.
    if (m.rang && D._estEntrainement(lue) && m.etudiant_id && window.DevoirEleveRang) {
      DevoirEleveRang.charger({ session_id: lue.session_id, etudiant_id: m.etudiant_id });
    }
    // TD : startTdCopy rappelé sur sa propre copie la renvoie telle quelle (le minuteur n'est
    // jamais relancé, un temps écoulé la rend) avec l'heure du serveur : l'horloge est recalée.
    if (D._active(lue) && D._estEntrainement(lue) && m.etudiant_id) {
      // Entraînement : nextTrainingExercise rappelé sur l'exercice en cours le renvoie tel quel
      // (absence restée ouverte soldée) avec l'heure du serveur.
      DevoirFirebase.appeler('nextTrainingExercise', { session_id: lue.session_id, etudiant_id: m.etudiant_id }).then(function (r) { D._caler(r.maintenant); }).catch(function () {});
    } else if (D._active(lue) && D._estTd(lue) && m.etudiant_id) {
      DevoirFirebase.appeler('startTdCopy', { session_id: lue.session_id, etudiant_id: m.etudiant_id }).then(function (r) { D._caler(r.maintenant); }).catch(function () {});
    } else if (D._active(lue) && D._code) {
      // Fait constater la reconnexion au serveur (journal, temps écoulé) et recale l'horloge.
      // Temps écoulé depuis le dernier signe de vie de la page : consigné pour l'enseignant.
      var vie = D._memoire(D.CLE_VIE + m.copie_id);
      var silence = typeof vie === 'number' ? Math.max(0, Date.now() - vie) : 0;
      DevoirFirebase.appeler('joinSession', { code: D._code, absence_client_ms: silence }).then(function (r) { D._caler(r.maintenant); }).catch(function () {});
    }
  },

  // ── Écrans d'entrée ────────────────────────────────────────────────────────
  _ecranMessage: function (texte) {
    DevoirEleve._racine.innerHTML = '<main class="de-centre"><div class="de-carte"><p class="de-info">' + DevoirEleve._esc(texte) + '</p></div></main>';
  },

  // Premier écran : évaluation (code de session aléatoire) ou TD (code fixe de la classe).
  _ecranAccueil: function () {
    var D = DevoirEleve;
    D._classe = null;
    // Poste partagé : le rang (couleur du palier visé, vue, suivi) de l'étudiant précédent s'efface.
    if (window.DevoirEleveRang) DevoirEleveRang.oublier();
    D._racine.innerHTML =
      '<main class="de-centre"><div class="de-carte de-carte--large">' +
        '<h1 class="de-titre">Devoir en classe</h1>' +
        '<p class="de-label">Que faites-vous aujourd\'hui ?</p>' +
        '<div class="dv-td-entrees">' +
          '<button class="dv-td-entree" id="de-entree-evaluation"><span class="dv-td-entree-titre">Évaluation</span>' +
            '<span class="dv-td-entree-aide">Devoir surveillé : vous entrerez le code de session donné par votre enseignant.</span></button>' +
          '<button class="dv-td-entree" id="de-entree-td"><span class="dv-td-entree-titre">TD</span>' +
            '<span class="dv-td-entree-aide">Travaux dirigés : vous entrerez le code de votre classe (BTS1, BTS2…).</span></button>' +
        '</div>' +
      '</div></main>';
    document.getElementById('de-entree-evaluation').addEventListener('click', function () { D._ecranClasse(); });
    document.getElementById('de-entree-td').addEventListener('click', function () { DevoirEleveTd.ecranCode(); });
  },

  // Évaluation : la classe (seules celles qui ont un devoir ouvert sont proposées).
  _ecranClasse: function (erreur) {
    var D = DevoirEleve;
    var e = D._esc;
    D._classe = null;
    D._ecranMessage('Chargement…');
    DevoirFirebase.appeler('listOpenClasses', {}).then(function (r) {
      var classes = r.classes || [];
      D._racine.innerHTML =
        '<main class="de-centre"><div class="de-carte">' +
          '<h1 class="de-titre">Devoir en classe</h1>' +
          (classes.length
            ? '<p class="de-label">Choisissez votre classe</p>' +
              '<div class="de-classes">' + classes.map(function (c) { return '<button class="de-classe" data-id="' + e(c.id) + '">' + e(c.nom) + '</button>'; }).join('') + '</div>'
            : '<p class="de-info">Aucun devoir n\'est ouvert pour le moment. Attendez le signal de votre enseignant.</p>' +
              '<button class="de-btn" id="de-actualiser">Actualiser</button>') +
          '<p class="de-erreur" role="alert">' + e(erreur || '') + '</p>' +
          '<button class="de-lien" id="de-retour-accueil">Retour au premier écran</button>' +
        '</div></main>';
      document.getElementById('de-retour-accueil').addEventListener('click', function () { D._ecranAccueil(); });
      var actualiser = document.getElementById('de-actualiser');
      if (actualiser) actualiser.addEventListener('click', function () { D._ecranClasse(); });
      Array.prototype.forEach.call(D._racine.querySelectorAll('.de-classe'), function (b) {
        b.addEventListener('click', function () {
          D._classe = classes.find(function (c) { return c.id === b.getAttribute('data-id'); });
          D._ecranCode();
        });
      });
    }).catch(function (err) {
      console.error('[DevoirEleve] classes :', err);
      D._racine.innerHTML = '<main class="de-centre"><div class="de-carte"><p class="de-info">Connexion impossible pour le moment. Vérifiez le réseau.</p>' +
        '<button class="de-btn" id="de-actualiser">Réessayer</button></div></main>';
      document.getElementById('de-actualiser').addEventListener('click', function () { D._ecranClasse(); });
    });
  },

  _ecranCode: function (erreur) {
    var D = DevoirEleve;
    if (!D._classe) return D._ecranClasse(erreur);
    D._racine.innerHTML =
      '<main class="de-centre"><form class="de-carte" id="de-form-code" autocomplete="off">' +
        '<h1 class="de-titre">' + D._esc(D._classe.nom) + '</h1>' +
        '<label class="de-label" for="de-code">Code de la session, donné par votre enseignant</label>' +
        '<input class="de-code" id="de-code" name="code" inputmode="text" maxlength="6" autocapitalize="characters" spellcheck="false" value="' + D._esc(D._code) + '" />' +
        '<p class="de-erreur" id="de-erreur" role="alert">' + D._esc(erreur || '') + '</p>' +
        '<button class="de-btn" type="submit" id="de-valider-code">Continuer</button>' +
        '<button class="de-lien" type="button" id="de-retour-classe">Changer de classe</button>' +
      '</form></main>';
    document.getElementById('de-retour-classe').addEventListener('click', function () { D._ecranClasse(); });
    var champ = document.getElementById('de-code');
    champ.focus();
    champ.addEventListener('input', function () { champ.value = champ.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); });
    document.getElementById('de-form-code').addEventListener('submit', function (e) {
      e.preventDefault();
      D._code = champ.value;
      if (D._code.length < 6) { document.getElementById('de-erreur').textContent = 'Le code comporte 6 caractères.'; return; }
      D._entrer(null);
    });
  },

  // etudiantId absent : demande la liste des noms ; présent : prend ce nom et démarre.
  _entrer: function (etudiantId) {
    var D = DevoirEleve;
    // Une évaluation reste neutre : jamais la couleur du palier visé de l'entraînement.
    if (window.DevoirEleveRang) DevoirEleveRang.oublier();
    var bouton = document.getElementById(etudiantId ? 'de-confirmer' : 'de-valider-code');
    if (bouton) bouton.disabled = true;
    var donnees = { code: D._code };
    if (D._classe) donnees.classe_id = D._classe.id;
    if (etudiantId) donnees.etudiant_id = etudiantId;
    DevoirFirebase.appeler('joinSession', donnees).then(function (r) {
      D._caler(r.maintenant);
      D._session = r.session;
      if (r.etape === 'copie') {
        D._memoire(D.CLE, { code: D._code, copie_id: r.copie_id });
        D._ouvrirCopie(r.copie_id);
      } else {
        D._ecranChoix(r.etudiants, null);
      }
    }).catch(function (err) {
      var message = D._messageErreur(err);
      if (etudiantId) {
        // Nom pris entre-temps : la liste est redemandée pour griser le nom.
        DevoirFirebase.appeler('joinSession', { code: D._code, classe_id: D._classe ? D._classe.id : undefined }).then(function (r) { D._ecranChoix(r.etudiants, message); })
          .catch(function () { D._ecranCode(message); });
      } else {
        D._ecranCode(message);
      }
    });
  },

  _messageErreur: function (err) {
    var code = (err && err.code) || '';
    if (/not-found|already-exists|resource-exhausted|failed-precondition|permission-denied|invalid-argument/.test(code)) return err.message;
    return 'Connexion impossible pour le moment. Vérifiez le réseau, puis réessayez.';
  },

  _ecranChoix: function (etudiants, erreur) {
    var D = DevoirEleve;
    var e = D._esc;
    var s = D._session || {};
    D._racine.innerHTML =
      '<main class="de-centre"><div class="de-carte de-carte--large">' +
        '<h1 class="de-titre">' + e(s.titre || 'Devoir') + '</h1>' +
        '<p class="de-info">' + e(s.classe_nom || '') + ' · ' + (s.questions_cours ? e(s.questions_cours) + ' questions de cours · ' : '') + (s.dossier ? '1 dossier d\'examen · ' : '') + (s.exercices_par_etudiant || !s.dossier ? e(s.exercices_par_etudiant) + ' exercice' + (s.exercices_par_etudiant > 1 ? 's' : '') + ' · ' : '') + e(s.duree_minutes) + ' minutes</p>' +
        '<p class="de-label">Choisissez votre nom dans la liste</p>' +
        '<p class="de-erreur" role="alert">' + e(erreur || '') + '</p>' +
        '<div class="de-noms">' + etudiants.map(function (x) {
          return '<button class="de-nom" data-id="' + e(x.id) + '"' + (x.pris ? ' disabled title="Déjà connecté sur un autre poste"' : '') + '>' + e(x.nom) + (x.pris ? '<span class="de-nom-etat">déjà connecté</span>' : '') + '</button>';
        }).join('') + '</div>' +
        '<div id="de-confirmation"></div>' +
        '<button class="de-lien" id="de-retour-code">Changer de code</button>' +
      '</div></main>';
    document.getElementById('de-retour-code').addEventListener('click', function () { D._ecranCode(); });
    Array.prototype.forEach.call(D._racine.querySelectorAll('.de-nom'), function (b) {
      b.addEventListener('click', function () {
        var etu = etudiants.find(function (x) { return x.id === b.getAttribute('data-id'); });
        D._confirmerNom(etu);
      });
    });
  },

  // Épreuve déjà lancée : l'étudiant compose sur le temps qui reste et finit avec la classe.
  // Le temps annoncé vient du serveur (joinSession) ; c'est lui qui fixe l'heure de fin.
  _texteRetard: function (s) {
    var reste = s.reste_minutes;
    if (typeof reste !== 'number') return 'L\'épreuve est déjà lancée : vous composez dès que vous confirmez, et vous terminez en même temps que la classe.';
    if (reste < 1) return 'L\'épreuve est déjà lancée et son temps est presque écoulé. Voyez avec votre enseignant avant de confirmer.';
    return 'L\'épreuve est déjà lancée : il reste environ ' + reste + ' minute' + (reste > 1 ? 's' : '') +
      '. Vous composerez sur ce temps restant et terminerez en même temps que la classe.';
  },

  // Consigne générale de l'épreuve (décision de Dylan, 2026-11-27) : la démarche du technicien.
  // Elle dit à l'étudiant ce que la correction regarde ; elle ne révèle ni corrigé ni barème.
  // Analyse critique retirée du barème le 2026-12-10 : elle n'est plus demandée.
  CONSIGNE: 'Travaillez comme un technicien : <strong>expliquez tout</strong>. Écrivez toujours la <strong>formule en lettres, avec les unités</strong>, avant le calcul. ' +
    'Contrôlez votre résultat : est-il vraisemblable ? ' +
    'Un résultat seul, sans explication, compte très peu.',

  // Mode contrôle (évaluation seulement ; demande de Dylan, 2026-12-17) : le surligneur rouge sert
  // aux données (critère « Choix des données », noté par la pré-correction), et un pense-bête de la
  // démarche reste affiché en permanence dans l'en-tête collant. Il clignote ; l'étudiant peut
  // arrêter le clignotement (choix gardé sur le poste). Ni l'entraînement ni le TD ne l'affichent.
  CONSIGNE_SURLIGNEUR: 'Avec le <strong>surligneur rouge</strong> (bouton « Surligneur »), surlignez dans l\'énoncé les <strong>données</strong> : ' +
    'le <strong>nom et la valeur</strong> de chaque grandeur utile, ou les éléments qui vous semblent importants. ' +
    'Ce choix est noté : <strong>tout surligner est pénalisé</strong>.',
  PENSE_BETE: ['Données surlignées en rouge', 'Formule littérale', 'Unités de chaque grandeur',
    'Application numérique avec les unités', 'Résultat avec son unité', 'Conclusion'],
  CLE_PENSE_BETE_FIXE: 'spark_devoir_pense_bete_fixe',

  _penseBeteFixe: function () {
    try { return localStorage.getItem(DevoirEleve.CLE_PENSE_BETE_FIXE) === '1'; } catch (e) { return false; }
  },

  _htmlPenseBete: function () {
    var D = DevoirEleve;
    var fixe = D._penseBeteFixe();
    return '<div class="de-pense-bete' + (fixe ? '' : ' de-pense-bete--clignote') + '" id="de-pense-bete" role="note" aria-label="À ne pas oublier">' +
        '<span class="de-pense-bete-titre">À chaque exercice, n\'oubliez pas :</span>' +
        '<ol class="de-pense-bete-liste">' + D.PENSE_BETE.map(function (t) { return '<li>' + D._esc(t) + '</li>'; }).join('') + '</ol>' +
        '<button type="button" class="de-lien de-pense-bete-bouton" id="de-pense-bete-bouton" aria-pressed="' + (fixe ? 'true' : 'false') + '">' +
          (fixe ? 'Faire clignoter' : 'Arrêter le clignotement') + '</button>' +
      '</div>';
  },

  _brancherPenseBete: function () {
    var D = DevoirEleve;
    var bouton = document.getElementById('de-pense-bete-bouton');
    var bloc = document.getElementById('de-pense-bete');
    if (!bouton || !bloc) return;
    bouton.addEventListener('click', function () {
      var fixe = !D._penseBeteFixe();
      try { localStorage.setItem(D.CLE_PENSE_BETE_FIXE, fixe ? '1' : '0'); } catch (e) { /* poste sans stockage : le choix vaut pour cet écran */ }
      bloc.classList.toggle('de-pense-bete--clignote', !fixe);
      bouton.textContent = fixe ? 'Faire clignoter' : 'Arrêter le clignotement';
      bouton.setAttribute('aria-pressed', fixe ? 'true' : 'false');
    });
  },

  _confirmerNom: function (etu) {
    var D = DevoirEleve;
    var zone = document.getElementById('de-confirmation');
    zone.innerHTML =
      '<div class="de-confirmation" role="dialog" aria-label="Confirmation du nom">' +
        '<p>Vous êtes bien <strong>' + D._esc(etu.nom) + '</strong> ?</p>' +
        '<p class="de-info">' + ((D._session || {}).lancee
          ? D._texteRetard(D._session)
          : 'Votre nom s\'affichera en grand, puis l\'épreuve commencera quand votre enseignant la lancera.') +
          ' Pendant l\'épreuve, vos réponses sont enregistrées automatiquement.</p>' +
        D._htmlRegles() +
        D._htmlDonnees('evaluation') +
        '<div class="de-actions"><button class="de-btn" id="de-confirmer">Oui, c\'est moi</button>' +
        '<button class="de-btn de-btn--secondaire" id="de-annuler-nom">Non, revenir à la liste</button></div>' +
      '</div>';
    document.getElementById('de-confirmer').addEventListener('click', function () {
      // Ce clic démarre la composition (ou la salle d'attente) : le plein écran est demandé ici,
      // le navigateur n'accepte de l'ouvrir que pendant un geste de l'étudiant.
      if (D._regles().sorties !== 'libres') D._demanderPleinEcran();
      D._entrer(etu.id);
    });
    document.getElementById('de-annuler-nom').addEventListener('click', function () { zone.innerHTML = ''; });
    document.getElementById('de-confirmer').focus();
  },

  // ── Copie ────────────────────────────────────────────────────────────────
  _ouvrirCopie: function (copieId) {
    var D = DevoirEleve;
    D._copieId = copieId;
    D._copie = null;
    D._saisieNonEnvoyee = false;
    D._refusRendu = null;
    D._texteASoi = '';
    D._sortiePleinEcran = false;   // une sortie ne compte que constatée pendant la composition de cette copie
    if (D._desabonner) D._desabonner();
    D._desabonner = D._app.firestore().collection('devoir_copies').doc(copieId).onSnapshot(function (doc) {
      if (!doc.exists) return;
      D._surCopie(doc.data());
    }, function () {
      var attente = D._copie && D._copie.statut === 'en_attente';
      D._arreter();
      D._memoire(D.CLE, null);
      // En salle d'attente : nom libéré par l'enseignant, ou session fermée avant le lancement.
      if (attente) { D._copie = null; return D._ecranClasse('Votre nom a été libéré. Choisissez-le à nouveau.'); }
      // Le nom a été libéré puis repris sur un autre poste : cette page n'a plus la main.
      D._ecranMessage('Cette copie est maintenant ouverte sur un autre poste. Vous pouvez fermer cette page.');
    });
  },

  // Salle d'attente : le nom en très grand, pour que l'enseignant vérifie chaque poste d'un regard.
  _ecranAttente: function (copie) {
    var D = DevoirEleve;
    var e = D._esc;
    D._racine.innerHTML =
      '<main class="de-centre"><div class="de-attente">' +
        '<p class="de-attente-devoir">' + e(copie.titre || 'Devoir') + (D._session && D._session.classe_nom ? ' · ' + e(D._session.classe_nom) : '') + '</p>' +
        '<p class="de-attente-nom" id="de-attente-nom">' + e(copie.nom) + '</p>' +
        '<p class="de-attente-etat" role="status">Prêt. L\'épreuve commencera quand votre enseignant la lancera.</p>' +
        '<p class="de-consigne de-consigne--attente" id="de-consigne">' + D.CONSIGNE + '</p>' +
        '<p class="de-consigne de-consigne--attente de-consigne--surligneur" id="de-consigne-surligneur">' + D.CONSIGNE_SURLIGNEUR + '</p>' +
        D._htmlRegles('de-regles--attente') +
        '<p class="de-info">Ne fermez pas cette page.</p>' +
        '<button class="de-lien de-attente-lien" id="de-pas-moi">Ce n\'est pas mon nom</button>' +
      '</div></main>';
    document.getElementById('de-pas-moi').addEventListener('click', function () {
      var copieId = D._copieId;
      D._arreter();
      D._copie = null;
      D._memoire(D.CLE, null);
      DevoirFirebase.appeler('leaveWaiting', { copie_id: copieId }).then(function () { D._ecranCode(); })
        .catch(function (err) { D._ecranClasse(D._messageErreur(err)); });
    });
  },

  _exercicesVisibles: function (copie) {
    // Un exercice invalidé (anti-triche) disparaît pour l'étudiant ; son remplaçant prend sa place.
    return (copie.attributions || []).filter(function (a) { return a.statut === 'active' || a.statut === 'rendue'; })
      .sort(function (a, b) { return a.rang - b.rang; });
  },

  // Ce qui impose de reconstruire l'écran. Le passage « connecté » → « en cours » n'en fait pas
  // partie : il arrive pendant que l'étudiant tape sa première réponse.
  _signature: function (copie) {
    return (DevoirEleve._active(copie) ? 'active' : copie.statut) + '|' + (copie.attributions || []).map(function (a) { return a.id + ':' + a.statut; }).join(',') +
      '|' + (copie.message && copie.message.a ? DevoirEleve._ms(copie.message.a) : '');
  },

  _surCopie: function (copie) {
    var D = DevoirEleve;
    var premiere = !D._copie;
    var avant = D._copie ? D._signature(D._copie) : '';
    var td = D._estTd(copie);
    D._copie = copie;
    D._appliquerRegles();
    if (copie.statut === 'en_attente') { if (premiere) D._ecranAttente(copie); return; }
    if (premiere || avant.indexOf('en_attente') === 0) D._initialiserBrouillons(copie);
    if (!D._active(copie)) { D._terminer(copie); return; }
    var visibles = D._exercicesVisibles(copie);
    if (!visibles.some(function (a) { return a.id === D._courant; })) {
      var remplacant = D._courant ? visibles.find(function (a) { return a.remplace === D._courant; }) : null;
      var reprise = visibles.find(function (a) { return a.id === copie.exercice_courant; });
      D._courant = (remplacant || reprise || visibles[0] || {}).id || null;
    }
    // TD : l'énoncé n'est construit qu'une fois ; les états suivants ne mettent à jour que le
    // sommaire, les captures et le message (la saisie en cours n'est jamais effacée).
    if (td) DevoirEleveTd.surCopie(copie);
    else if (premiere || avant !== D._signature(copie)) D._ecranCopie();
    if (!D._tic) D._tic = setInterval(D._battement, 500);
    D._battement();
    D._majVoile();
  },

  _estTd: function (copie) { return !!copie && copie.type === 'td'; },
  // Entraînement en continu : une copie par exercice, sans minuteur (DevoirEleveEntrainement).
  _estEntrainement: function (copie) { return !!copie && copie.type === 'entrainement'; },

  _initialiserBrouillons: function (copie) {
    var D = DevoirEleve;
    D._brouillons = {};
    D._sales = {};
    Object.keys(copie.reponses || {}).forEach(function (attId) {
      D._brouillons[attId] = Object.assign({}, copie.reponses[attId].blocs || {});
    });
    // Saisie restée sur ce poste (coupure réseau, onglet fermé avant l'enregistrement).
    var local = D._memoire(D.CLE_BROUILLON + D._copieId);
    if (local && local.sales) {
      Object.keys(local.sales).forEach(function (attId) {
        if (local.brouillons && local.brouillons[attId]) { D._brouillons[attId] = local.brouillons[attId]; D._sales[attId] = true; }
      });
    }
    // Captures de TD : seul le serveur écrit leur chemin ; il prime sur un brouillon local plus ancien.
    (copie.attributions || []).forEach(function (a) {
      (a.blocs || []).forEach(function (b) {
        var v = (((copie.reponses || {})[a.id] || {}).blocs || {})[b.id];
        if (b.type !== 'capture' || typeof v !== 'string' || !v) return;
        if (!D._brouillons[a.id]) D._brouillons[a.id] = {};
        D._brouillons[a.id][b.id] = v;
      });
    });
  },

  _ecranCopie: function () {
    var D = DevoirEleve;
    var e = D._esc;
    var copie = D._copie;
    if (D._estTd(copie)) {
      // Énoncé du TD déjà à l'écran : il est seulement réactivé, jamais reconstruit.
      if (document.getElementById('dv-td-composition')) return DevoirEleveTd.reactiver();
      return DevoirEleveTd.ecranComposition(copie, D._racine);
    }
    // Mode contrôle : une évaluation (ni entraînement ni TD) ; consigne du surligneur et pense-bête.
    var controle = !D._estEntrainement(copie);
    var visibles = D._exercicesVisibles(copie);
    var att = visibles.find(function (a) { return a.id === D._courant; });
    // Si l'écran est reconstruit pendant la frappe (message du serveur, prolongation…), le
    // curseur est remis où il était.
    var actif = document.activeElement;
    var foyerEq = window.DevoirEditeurEquation ? DevoirEditeurEquation.foyer() : null;
    var foyer = !foyerEq && actif && actif.classList && actif.classList.contains('de-champ')
      ? { bloc: actif.getAttribute('data-bloc'), debut: actif.selectionStart, fin: actif.selectionEnd } : null;
    // Questions de cours (2026-12-12) : onglet en tête, hors de la numérotation des exercices.
    // Dossier type examen (2026-12-17) : onglet « Dossier d'examen », lui aussi hors numérotation.
    var avantExercices = visibles.filter(function (a) { return a.cours || a.dossier; }).length;
    var indiceCourant = visibles.indexOf(att);
    var onglets = visibles.map(function (a, i) {
      var rempli = Object.keys(D._brouillons[a.id] || {}).some(function (k) { return (D._brouillons[a.id][k] || '').trim(); });
      // Onglets accessibles (2026-12-31) : un seul dans l'ordre de tabulation (l'actif), les flèches
      // passent aux autres ; tous commandent le même panneau, #de-panneau-exercice.
      var choisi = a.id === D._courant;
      return '<button class="de-onglet' + (a.cours ? ' de-onglet--cours' : '') + (a.dossier ? ' de-onglet--dossier' : '') + (choisi ? ' active' : '') + '" data-att="' + e(a.id) + '" id="de-onglet-' + i + '"' +
        ' role="tab" aria-selected="' + choisi + '" aria-controls="de-panneau-exercice" tabindex="' + (choisi ? '0' : '-1') + '">' +
        // Entraînement : numéro fixe de l'exercice dans la liste (le même que dans le tableau des
        // notes de l'enseignant), le rang de tirage pour une copie plus ancienne.
        // Copie de promotion (rangs) : « Promotion vers Platine · essai 2/3 ».
        (a.cours ? 'Questions de cours'
          : a.dossier ? 'Dossier d\'examen'
          : D._estEntrainement(copie) && copie.promo && window.DevoirEleveEntrainement ? D._esc(DevoirEleveEntrainement.libelleExercice(copie))
          : 'Exercice ' + (D._estEntrainement(copie) && (copie.numero || copie.rang) ? (copie.numero || copie.rang) : i + 1 - avantExercices)) +
        // Pastille « commencé » : décorative ; le mot est lu par les lecteurs d'écran (texte masqué).
        (rempli ? '<span class="de-onglet-puce" aria-hidden="true"></span><span class="sr-only"> (commencé)</span>' : '') + '</button>';
    }).join('');
    var corps = '';
    if (att) {
      var valeurs = D._brouillons[att.id] || {};
      corps =
        '<section class="de-enonce">' + D._htmlFiligrane(copie.nom) + '<div class="de-enonce-tete"><h2 class="de-h2">' + e(att.titre) + '</h2>' +
          (window.DevoirSurligneur ? DevoirSurligneur.htmlBouton() : '') + '</div>' +
          // Choix des données noté (2026-12-16) : seulement si le barème de l'exercice le contient
          // (attribution tirée depuis) ; hors de .de-enonce-texte, pour ne pas décaler les mots.
          (att.surlignage_note && window.DevoirSurligneur
            ? '<p class="de-enonce-donnees" role="note"><span class="de-surligneur-pastille" aria-hidden="true"></span>' +
              (D._estEntrainement(copie) ? 'Le choix des données surlignées est commenté dans le retour.' : 'Le choix des données surlignées compte dans la note.') + '</p>'
            : '') +
          // Énoncé rédigé par l'enseignant (HTML et formules) : inséré tel quel.
          // Dossier : le contexte et ses DT ici ; chaque question au-dessus de sa zone de réponse.
          '<div class="de-enonce-texte">' + (att.dossier && att.contexte ? att.contexte : att.enonce) + '</div>' + D._htmlMedias(att) +
        '</section>' +
        '<section class="de-reponse" aria-label="Votre réponse">' +
          att.blocs.map(function (b) {
            // Bloc réponse unique (2026-12-04) : tout le calcul, rédigé comme sur une copie.
            var unique = b.id === 'reponse';
            var question = att.dossier && att.questions ? att.questions.filter(function (q) { return q.id === b.id; })[0] : null;
            var avant = question
              ? '<div class="de-dossier-question"><span class="de-dossier-numero">Question ' + e(question.numero) + '</span>' + question.enonce + '</div>' : '';
            var aide = question
              ? '<span class="de-bloc-aide">Écrivez comme sur une copie : formule en lettres, application numérique et résultat avec son unité, ou des phrases complètes pour une question à rédiger.</span>'
              : unique
              ? '<span class="de-bloc-aide">Écrivez comme sur une copie : le texte et les équations se suivent (« + Équation dans le texte » ou la palette « Formules », à gauche).</span>'
              : b.long ? '<span class="de-bloc-aide">Rédigez des phrases complètes : chaque idée juste compte, même formulée simplement.</span>' : '';
            // Bloc libre : un cadre où texte et équations se suivent (éditeur visuel). Un <div>, pas
            // un <label> : un clic sur une équation ne doit pas renvoyer le focus ailleurs.
            if (window.DevoirEditeurEquation && DevoirEquation.estBlocEquation(b)) {
              return avant + '<div class="de-bloc' + (b.long ? ' de-bloc--long' : '') + '" role="group" aria-label="' + e(b.label) + '"><span class="de-bloc-label">' + e(b.label) + '</span>' + aide +
                DevoirEditeurEquation.htmlPile(b.id, valeurs[b.id] || '', {
                  classes: 'de-champ' + (b.long ? ' de-champ--long' : ''), rows: unique ? 10 : b.long ? 8 : 3, maxLength: b.long ? 6000 : 2000, etiquette: b.label,
                  placeholder: unique ? 'Données, formule en lettres avec les unités, application numérique, résultat avec son unité.' : ''
                }) +
              '</div>';
            }
            // Bloc long : question à rédiger (ou conclusion d'un calcul). Zone plus haute, limite relevée.
            return avant + '<label class="de-bloc' + (b.long ? ' de-bloc--long' : '') + '"><span class="de-bloc-label">' + e(b.label) + '</span>' +
              (b.long ? '<span class="de-bloc-aide">Rédigez des phrases complètes : chaque idée juste compte, même formulée simplement.</span>' : '') +
              '<textarea class="de-champ' + (b.long ? ' de-champ--long' : '') + '" data-bloc="' + e(b.id) + '" rows="' + (b.long ? 8 : (b.id === 'unite' || b.id === 'resultat' ? 1 : 3)) +
              '" maxlength="' + (b.long ? 6000 : 2000) + '" spellcheck="false" autocomplete="off">' + e(valeurs[b.id] || '') + '</textarea></label>';
          }).join('') +
          // Palette de symboles : seulement pour les champs simples (copie ouverte avant le bloc unique,
          // éditeur indisponible) ; les cadres de réponse ont la palette « Formules », à gauche de la page.
          (att.blocs.some(function (b) { return !(window.DevoirEditeurEquation && DevoirEquation.estBlocEquation(b)); })
            ? '<div class="de-symboles" aria-label="Symboles">' + D.SYMBOLES.map(function (s) { return '<button type="button" class="de-symbole" data-symbole="' + e(s) + '" tabindex="-1">' + e(s) + '</button>'; }).join('') + '</div>'
            : '') +
        '</section>';
    }
    D._racine.innerHTML =
      '<header class="de-entete">' +
        '<div class="de-entete-titre"><strong>' + e(copie.titre || 'Devoir') + '</strong><span>' + e(copie.nom) + '</span></div>' +
        '<div class="de-etat" id="de-etat" aria-live="polite"></div>' +
        // Entraînement : aucun minuteur, l'étudiant avance à son rythme.
        (D._estEntrainement(copie) ? '' : '<div class="de-minuteur" id="de-minuteur" role="timer" aria-label="Temps restant"></div>') +
        '<button class="de-btn" id="de-rendre">' + (D._estEntrainement(copie) ? 'Rendre l\'exercice' : 'Rendre ma copie') + '</button>' +
        // Entraînement (2026-12-17) : on peut quitter l'exercice sans le rendre (il reste en cours).
        (D._estEntrainement(copie) ? '<button type="button" class="de-btn de-btn--secondaire" id="de-quitter">Quitter l\'exercice</button>' : '') +
        (controle ? D._htmlPenseBete() : '') +
      '</header>' +
      '<div class="de-bandeau" id="de-bandeau" role="status"></div>' +
      (copie.message && copie.message.texte ? '<div class="de-message" role="alert">' + e(copie.message.texte) + '</div>' : '') +
      '<p class="de-consigne" id="de-consigne">' + D.CONSIGNE + '</p>' +
      (controle ? '<p class="de-consigne de-consigne--surligneur" id="de-consigne-surligneur">' + D.CONSIGNE_SURLIGNEUR + '</p>' : '') +
      D._htmlRegles() +
      '<nav class="de-onglets" role="tablist" aria-label="Exercices de la copie">' + onglets + '</nav>' +
      '<main class="de-copie"><div class="de-panneau" id="de-panneau-exercice" role="tabpanel"' +
        (indiceCourant >= 0 ? ' aria-labelledby="de-onglet-' + indiceCourant + '"' : '') + '>' + corps + '</div></main>' +
      '<div id="de-modale"></div>';
    D._katex();
    if (controle) D._brancherPenseBete();
    Array.prototype.forEach.call(D._racine.querySelectorAll('.de-onglet'), function (b) {
      b.addEventListener('click', function () { D._changerExercice(b.getAttribute('data-att')); });
      b.addEventListener('keydown', D._surToucheOnglet);
    });
    Array.prototype.forEach.call(D._racine.querySelectorAll('.de-champ'), function (t) {
      if (t.closest('.de-eq-pile')) return;   // branché par l'éditeur d'équations, ci-dessous
      t.addEventListener('input', function () { D._surSaisie(t); });
      // « À chaque changement de bloc » (§5) : on enregistre en quittant un champ.
      t.addEventListener('blur', function () { D._envoyer(D._courant); });
      D._brancherTexte(t);
    });
    if (window.DevoirEditeurEquation) {
      DevoirEditeurEquation.brancher(D._racine, {
        surChange: function (blocId, valeur) { D._majBloc(D._courant, blocId, valeur); },
        surLimite: D._signalerLimite,
        surSortie: function () { D._envoyer(D._courant); },
        brancherTexte: D._brancherTexte,
        // Ctrl+Z : l'historique d'un cadre survit à la reconstruction de l'écran (changement
        // d'exercice, message de l'enseignant…).
        cleHistorique: function (blocId) { return D._copieId + '|' + D._courant + '|' + blocId; },
        // false : collage permis (règles du devoir, ou texte copié dans une réponse de cette page),
        // l'éditeur le laisse passer. texte : ce qui serait collé (absent : ancien appel).
        collage: function (type, blocId, texte) {
          if (D._collagePermis() || (type === 'paste_blocked' && D._collageASoi(texte))) return false;
          D._collageBloque(type, blocId);
        }
      });
    }
    if (window.DevoirSurligneur && att) {
      // Surlignages envoyés avec la copie (2026-12-16) : ceux du serveur si ce poste n'en a pas
      // (autre poste), et chaque changement programme l'envoi de l'exercice.
      DevoirSurligneur.appliquer(D._racine.querySelector('.de-enonce-texte'), D._copieId + '_' + att.id, {
        serveur: ((copie.surlignages || {})[att.id]) || null,
        surChange: function () { D._surSurlignage(att.id); }
      });
      DevoirSurligneur.brancherBoutons(D._racine);
    }
    Array.prototype.forEach.call(D._racine.querySelectorAll('.de-symbole'), function (b) {
      b.addEventListener('mousedown', function (ev) { ev.preventDefault(); });   // garde le curseur dans le champ
      b.addEventListener('click', function () { D._insererSymbole(b.getAttribute('data-symbole')); });
    });
    document.getElementById('de-rendre').addEventListener('click', D._demanderRendu);
    var quitter = document.getElementById('de-quitter');
    if (quitter) quitter.addEventListener('click', D._demanderSortie);
    if (foyerEq) DevoirEditeurEquation.restaurer(D._racine, foyerEq);
    else if (foyer) {
      var champ = D._racine.querySelector('.de-champ[data-bloc="' + foyer.bloc + '"]');
      if (champ) { champ.focus(); champ.setSelectionRange(foyer.debut, foyer.fin); }
    }
    D._majEtat();
  },

  // Flèches gauche/droite (et Début/Fin) sur un onglet : l'exercice voisin s'ouvre (activation
  // automatique, motif des onglets ARIA) ; l'écran étant reconstruit, le focus est remis sur le
  // nouvel onglet actif.
  _surToucheOnglet: function (ev) {
    var D = DevoirEleve;
    var onglets = Array.prototype.slice.call(D._racine.querySelectorAll('.de-onglet'));
    var i = onglets.indexOf(ev.currentTarget);
    if (i === -1 || onglets.length < 2 || ev.altKey || ev.ctrlKey || ev.metaKey) return;   // Alt+flèche : navigation, refusée ailleurs
    var j = ev.key === 'ArrowRight' ? (i + 1) % onglets.length
      : ev.key === 'ArrowLeft' ? (i - 1 + onglets.length) % onglets.length
      : ev.key === 'Home' ? 0
      : ev.key === 'End' ? onglets.length - 1 : -1;
    if (j === -1 || j === i) return;
    ev.preventDefault();
    var id = onglets[j].getAttribute('data-att');
    if (onglets[j].disabled) return;
    D._changerExercice(id);
    var nouveau = Array.prototype.find.call(D._racine.querySelectorAll('.de-onglet'), function (x) { return x.getAttribute('data-att') === id; });
    if (nouveau) nouveau.focus();
  },

  // Champ de texte d'une réponse (seul, ou ligne de texte d'une pile d'équations) : symboles,
  // collage et glisser-déposer refusés (§5) et signalés.
  _brancherTexte: function (t) {
    var D = DevoirEleve;
    t.addEventListener('focus', function () { D._champActif = t; });
    // Règle lue à chaque geste : un changement en direct par l'enseignant s'applique aussitôt.
    // Couper-coller de son propre texte (2026-12-15) : le texte copié ou coupé dans une réponse de
    // cette page se recolle sans être signalé ; tout autre collage reste bloqué et signalé.
    t.addEventListener('paste', function (ev) {
      if (D._collagePermis() || D._collageASoi(ev.clipboardData ? ev.clipboardData.getData('text/plain') : '')) return;
      ev.preventDefault();
      D._collageBloque('paste_blocked', t);
    });
    t.addEventListener('drop', function (ev) { if (D._collagePermis()) return; ev.preventDefault(); D._collageBloque('drop_blocked', t); });
    t.addEventListener('beforeinput', function (ev) {
      if (D._collagePermis()) return;
      if (/^insertFrom(Paste|PasteAsQuotation|Drop|Yank)$/.test(ev.inputType || '')) {
        // Collage déjà reconnu à l'événement « paste » du même geste (texte lu ici quand il y est).
        if (ev.inputType !== 'insertFromDrop' && D._collageASoi(D._texteSaisi(ev))) return;
        ev.preventDefault();
        D._collageBloque(ev.inputType === 'insertFromDrop' ? 'drop_blocked' : 'paste_blocked', t);
      }
    });
  },

  // Une pile (texte + équations) se mesure entière, LaTeX compris : l'éditeur s'arrête à la
  // longueur que le serveur accepte, et le dit.
  _signalerLimite: function () {
    DevoirEleve._bandeau('Cette réponse a atteint sa longueur maximale : raccourcissez-la pour écrire davantage.');
  },

  _htmlMedias: function (att) {
    var e = DevoirEleve._esc;
    return (att.medias || []).map(function (m) {
      if (m.type === 'image' && /^(https?:\/\/|\/|media\/)/.test(m.ref)) {
        return '<figure class="de-media"><img src="' + e(m.ref) + '" alt="' + e(m.legende || 'Illustration de l\'énoncé') + '" />' + (m.legende ? '<figcaption>' + e(m.legende) + '</figcaption>' : '') + '</figure>';
      }
      return m.legende ? '<p class="de-info">' + e(m.legende) + '</p>' : '';
    }).join('');
  },

  _surSaisie: function (champ) {
    var pile = champ.closest ? champ.closest('.de-eq-pile') : null;
    DevoirEleve._majBloc(DevoirEleve._courant, champ.getAttribute('data-bloc'), pile ? DevoirEditeurEquation.valeur(pile) : champ.value);
  },

  // Saisie d'un bloc (évaluation ou TD) : brouillon à l'écran, copie locale, et envoi programmé
  // (au plus tard AUTOSAVE_MS après, par _battement ; tout de suite en quittant le champ).
  _majBloc: function (attId, blocId, valeur) {
    var D = DevoirEleve;
    if (!attId || !blocId) return;
    if (!D._brouillons[attId]) D._brouillons[attId] = {};
    D._surveillerRafale(attId, blocId, D._brouillons[attId][blocId], valeur);
    D._brouillons[attId][blocId] = valeur;
    D._sales[attId] = true;
    D._memoire(D.CLE_BROUILLON + D._copieId, { brouillons: D._brouillons, sales: D._sales });
    D._majEtat();
    // Changement arrivé alors que le champ n'a plus le focus : MathLive livre parfois ses dernières
    // frappes juste APRÈS la perte du focus, donc après l'envoi déclenché par la sortie du champ.
    // Il part tout de suite (ou dès le retour de l'envoi en cours), comme la sortie elle-même ;
    // sinon il attendrait la minuterie (AUTOSAVE_MS) avec « Enregistré sur ce poste ».
    if (!D._focusDansBloc(blocId)) D._envoyer(attId);
  },

  // Le focus est-il dans le champ du bloc (zone de texte, cadre texte + équations ou une de ses
  // équations) ?
  _focusDansBloc: function (blocId) {
    var a = document.activeElement;
    if (!a || !a.closest || !blocId) return false;
    var b = window.CSS && CSS.escape ? CSS.escape(blocId) : String(blocId).replace(/["\\]/g, '\\$&');
    return !!a.closest('[data-pile="' + b + '"], [data-bloc="' + b + '"], [data-bloc-eq="' + b + '"]');
  },

  _insererSymbole: function (symbole) {
    // Une équation a le focus : le symbole y va (jamais dans un autre champ touché plus tôt).
    if (window.DevoirEditeurEquation && DevoirEditeurEquation.inserer(symbole)) return;
    var t = DevoirEleve._champActif;
    if (!t || !document.body.contains(t)) return;
    t.focus();
    t.setRangeText(symbole, t.selectionStart, t.selectionEnd, 'end');
    DevoirEleve._surSaisie(t);
  },

  _changerExercice: function (attId) {
    var D = DevoirEleve;
    if (attId === D._courant) return;
    var quitte = D._courant;
    D._courant = attId;
    D._ecranCopie();
    // Enregistre l'exercice quitté et signale au serveur l'exercice affiché (tableau de bord).
    D._envoyer(quitte, true);
  },

  // ── Anti-triche : règles du devoir ───────────────────────────────────────────
  // Règles de la copie (celles de la session tant que la copie n'est pas ouverte). Une copie de TD
  // n'en a aucune : tout y est permis.
  _regles: function () {
    var D = DevoirEleve;
    if (D._estTd(D._copie)) return DevoirAntitriche.MODELES.entrainement.regles;
    return D._copie ? DevoirAntitriche.deCopie(D._copie) : DevoirAntitriche.normaliser((D._session || {}).regles);
  },

  _collagePermis: function () { return DevoirEleve._regles().collage === 'permis'; },

  _texteRegles: function () { return DevoirAntitriche.phrasesEtudiant(DevoirEleve._regles()).join(' '); },

  _htmlRegles: function (classe) {
    return '<p class="de-regles' + (classe ? ' ' + classe : '') + '" id="de-regles">' + DevoirEleve._esc(DevoirEleve._texteRegles()) + '</p>';
  },

  // ── Information sur les données (RGPD, 2026-12-31) ─────────────────────────────
  // Ce que deviennent les réponses, dit simplement avant de commencer : écran « Vous êtes bien… ? »
  // de l'évaluation, démarrage d'un TD, liste de l'espace TD (pour l'entraînement, replié). Hors de
  // DevoirAntitriche.phrasesEtudiant (moteur partagé avec le serveur, qui ne parle pas de l'IA).
  // contexte : 'evaluation' | 'td' (aucun signalement en TD) | 'espace' (TD et entraînement).
  // replie : bloc <details> fermé (écran revu souvent).
  _htmlDonnees: function (contexte, replie) {
    var lignes = [
      'Vos réponses sont enregistrées pour la correction.',
      'Elles sont envoyées <strong>sans votre nom</strong> à un service d\'intelligence artificielle (Claude, d\'Anthropic), qui propose une pré-correction. Votre enseignant la relit toujours.'
    ];
    if (contexte === 'evaluation') {
      lignes.push('Selon les règles de l\'épreuve, les sorties de cette page, les collages et une saisie inhabituellement rapide sont signalés à votre enseignant.');
    } else if (contexte === 'espace') {
      lignes.push('En entraînement, selon les règles choisies par votre enseignant, les sorties de cette page, les collages et une saisie inhabituellement rapide peuvent lui être signalés. En TD, rien n\'est signalé.');
    }
    lignes.push('Elles sont conservées pendant l\'année scolaire, puis supprimées par votre enseignant.');
    lignes.push('Une question, ou une demande de suppression : adressez-vous à votre enseignant.');
    var liste = '<ul class="de-donnees-liste">' + lignes.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>';
    var titre = 'Vos réponses et vos données';
    return replie
      ? '<details class="de-donnees"><summary class="de-donnees-titre">' + titre + '</summary>' + liste + '</details>'
      : '<section class="de-donnees" aria-label="' + titre + '"><p class="de-donnees-titre">' + titre + '</p>' + liste + '</section>';
  },

  // Après chaque état reçu : ligne des règles et protection de l'énoncé, sans reconstruire l'écran
  // (une règle changée en direct ne doit pas interrompre la frappe).
  _appliquerRegles: function () {
    var D = DevoirEleve;
    if (!D._racine || D._estTd(D._copie)) return;
    var r = D._regles();
    var ligne = document.getElementById('de-regles');
    if (ligne && ligne.textContent !== D._texteRegles()) ligne.textContent = D._texteRegles();
    D._racine.classList.toggle('de-enonce-protege', r.copie_enonce === 'bloquee');
    if (r.sorties === 'libres') { D._absence = null; D._sortiePleinEcran = false; }
  },

  // Énoncé protégé : copie, coupe, menu contextuel et glisser refusés sur l'énoncé (un frein, pas
  // un verrou). La sélection y est déjà désactivée par la classe « de-enonce-protege ».
  _surCopieEnonce: function (ev) {
    var D = DevoirEleve;
    if (!D._active(D._copie) || D._estTd(D._copie) || D._regles().copie_enonce !== 'bloquee') return;
    var enonce = D._racine && D._racine.querySelector('.de-enonce');
    if (!enonce) return;
    var cible = ev.target && ev.target.nodeType === 1 ? ev.target : (ev.target && ev.target.parentElement);
    var dedans = !!(cible && enonce.contains(cible));
    if (!dedans && (ev.type === 'copy' || ev.type === 'cut')) {
      var sel = window.getSelection ? window.getSelection() : null;
      dedans = !!(sel && sel.rangeCount && !sel.isCollapsed && sel.containsNode(enonce, true));
    }
    if (!dedans) return;
    ev.preventDefault();
    if (ev.type !== 'contextmenu') D._bandeau('L\'énoncé ne peut pas être copié pendant l\'épreuve.');
  },

  // ── Anti-triche : sorties de page et collages ─────────────────────────────────
  _signaler: function (type, donnees, essai) {
    var D = DevoirEleve;
    DevoirFirebase.appeler('logEvent', Object.assign({ copie_id: D._copieId, type: type }, donnees || {})).catch(function (err) {
      var code = (err && err.code) || '';
      // Coupure réseau au retour sur la page : le signalement repart, quelques fois.
      if (type === 'focus_revenu' && !/permission-denied|invalid-argument/.test(code) && (essai || 0) < 5) {
        setTimeout(function () { D._signaler(type, donnees, (essai || 0) + 1); }, 2000);
      }
    });
  },

  // Page masquée (autre onglet, fenêtre réduite), fenêtre inactive (autre application) ou sortie
  // du plein écran pendant la composition (2026-12-15) : une seule absence à la fois, soldée quand
  // tout est rétabli. Le voile de l'énoncé suit le même état.
  _surFocus: function () {
    var D = DevoirEleve;
    D._majVoile();
    // TD : pas d'anti-triche, les sorties de page ne sont ni signalées ni comptées.
    if (!D._active(D._copie) || D._renduEnCours || D._estTd(D._copie)) { D._absence = null; return; }
    // Sorties libres (règle du devoir) : rien n'est signalé.
    if (D._regles().sorties === 'libres') { D._absence = null; return; }
    var absent = document.hidden || !document.hasFocus() || D._sortiePleinEcran;
    if (absent && !D._absence) {
      // Un rafraîchissement ou une fermeture masque aussi la page : ce n'est pas une sortie.
      if (Date.now() - D._dechargement < 3000) return;
      D._absence = { debut: Date.now(), source: document.hidden ? 'visibility_hidden' : !document.hasFocus() ? 'blur' : 'plein_ecran', attribution: D._courant };
      D._envoyer(D._courant);   // la saisie en cours est archivée avant un éventuel remplacement
      D._signaler('focus_perdu', { source: D._absence.source, attribution_id: D._absence.attribution });
    } else if (!absent && D._absence) {
      var a = D._absence;
      D._absence = null;
      D._signaler('focus_revenu', { source: a.source, attribution_id: a.attribution, duree_client_ms: Date.now() - a.debut });
    }
  },

  _collageBloque: function (type, champ) {
    var D = DevoirEleve;
    if (Date.now() - D._dernierCollage < 400) return;   // paste et beforeinput décrivent le même geste
    D._dernierCollage = Date.now();
    D._bandeau('Le collage est désactivé pendant l\'épreuve : saisissez votre réponse au clavier.');
    setTimeout(function () {
      var b = document.getElementById('de-bandeau');
      if (b && /^Le collage/.test(b.textContent)) D._bandeau('');
    }, 5000);
    D._signaler(type, { attribution_id: D._courant, bloc: typeof champ === 'string' ? champ : champ.getAttribute('data-bloc') });
  },

  // ── Plein écran obligatoire, voile de l'énoncé, filigrane, saisie en rafale (2026-12-15) ──────
  // Objectif : que l'étudiant reste sur la page pendant l'épreuve, sans sévérité inutile.
  // - Plein écran exigé dès que les sorties ne sont pas libres (évaluation ou entraînement réglé
  //   ainsi ; jamais en TD). Demandé au clic « Oui, c'est moi », puis au premier clic ou à la
  //   première touche tant qu'il n'est pas rétabli. En sortir pendant la composition compte comme
  //   une sortie de page (source « plein_ecran », même traitement que l'onglet masqué). Après un
  //   rechargement (plein écran perdu), au lancement de l'épreuve ou après un déverrouillage : écran
  //   « Revenir en plein écran », sans sortie comptée (seule une sortie constatée compte).
  //   Navigateur sans plein écran, ou qui le refuse : rien n'est imposé, l'épreuve continue.
  // - Clavier verrouillé en plein écran (Keyboard Lock, Chrome/Edge sur ordinateur : Échap à
  //   maintenir, Alt+Tab, touche Windows…) ; raccourcis de navigation encore captables refusés.
  //   Impossible à empêcher depuis une page : Ctrl+Alt+Suppr, gestes du pavé tactile, Échap
  //   maintenu ; ces sorties sont constatées et comptées.
  // - Voile : énoncé et saisie masqués tant que la page n'est pas au premier plan (capture
  //   d'écran, autre fenêtre) ou que le plein écran exigé n'est pas rétabli. Sorties libres : rien.
  // - Saisie en rafale : signal seulement (journal, tableau de bord), ni blocage ni point retiré.

  // Composition surveillée : copie en cours (hors TD), sorties non libres, pas en train de rendre.
  _compositionSurveillee: function () {
    var D = DevoirEleve;
    return D._active(D._copie) && !D._renduEnCours && !D._estTd(D._copie) && D._regles().sorties !== 'libres';
  },

  _apiPleinEcran: function () {
    var el = document.documentElement;
    return !!(document.fullscreenEnabled && el && typeof el.requestFullscreen === 'function');
  },

  _pleinEcranExige: function () {
    var D = DevoirEleve;
    return D._compositionSurveillee() && D._apiPleinEcran() && !D._pleinEcranRefuse;
  },

  // À n'appeler que pendant un geste de l'étudiant (le navigateur l'exige). Deux refus pendant un
  // vrai geste : le navigateur ne veut pas du plein écran, il n'est plus imposé.
  _demanderPleinEcran: function () {
    var D = DevoirEleve;
    if (!D._apiPleinEcran() || D._pleinEcranRefuse || document.fullscreenElement) return;
    var pendantGeste = !navigator.userActivation || navigator.userActivation.isActive;
    var p;
    try { p = document.documentElement.requestFullscreen({ navigationUI: 'hide' }); } catch (e) { p = Promise.reject(e); }
    if (!p || typeof p.then !== 'function') return;
    p.then(function () { D._echecsPleinEcran = 0; D._verrouillerClavier(); }).catch(function () {
      if (!pendantGeste) return;
      D._echecsPleinEcran++;
      if (D._echecsPleinEcran >= 2) { D._pleinEcranRefuse = true; D._sortiePleinEcran = false; D._surFocus(); }
    });
  },

  // Premier clic ou première touche (écoute en capture sur le document) : plein écran redemandé
  // tant qu'il est exigé et absent. Un clic n'importe où sur l'écran « Revenir » suffit donc.
  _surGeste: function (ev) {
    var D = DevoirEleve;
    if (ev.type === 'keydown' && (ev.key === 'Escape' || ev.repeat)) return;   // Échap n'est pas un geste admis
    if (D._pleinEcranExige() && !document.fullscreenElement) D._demanderPleinEcran();
  },

  _surPleinEcran: function () {
    var D = DevoirEleve;
    if (document.fullscreenElement) {
      D._sortiePleinEcran = false;
      D._verrouillerClavier();
    } else {
      D._libererClavier();
      // Sortie constatée pendant la composition (un rechargement n'en est pas une).
      if (D._pleinEcranExige() && Date.now() - D._dechargement >= 3000) D._sortiePleinEcran = true;
    }
    D._surFocus();
  },

  _verrouillerClavier: function () {
    var D = DevoirEleve;
    var k = navigator.keyboard;
    if (D._clavierVerrouille || !k || typeof k.lock !== 'function' || !document.fullscreenElement || !D._compositionSurveillee()) return;
    D._clavierVerrouille = true;
    try {
      k.lock().catch(function () { D._clavierVerrouille = false; });
    } catch (e) { D._clavierVerrouille = false; }
  },

  _libererClavier: function () {
    var D = DevoirEleve;
    var k = navigator.keyboard;
    D._clavierVerrouille = false;
    if (k && typeof k.unlock === 'function') { try { k.unlock(); } catch (e) { /* rien à libérer */ } }
  },

  // Copie rendue : le clavier et l'écran sont rendus à l'étudiant.
  _quitterPleinEcran: function () {
    var D = DevoirEleve;
    D._sortiePleinEcran = false;
    D._libererClavier();
    if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
      try { var p = document.exitFullscreen(); if (p && p.catch) p.catch(function () {}); } catch (e) { /* déjà sorti */ }
    }
  },

  // Raccourcis de navigation refusés pendant la composition surveillée (ceux que le navigateur
  // laisse à la page ; Ctrl+T/N/W ne le sont qu'avec le clavier verrouillé). Sans arrêter
  // l'événement : les autres écoutes de la page le reçoivent toujours. Ctrl+Z / Ctrl+Y repérés.
  _surRaccourci: function (ev) {
    var D = DevoirEleve;
    var mod = ev.ctrlKey || ev.metaKey;
    var touche = (ev.key || '').toLowerCase();
    if (mod && (touche === 'z' || touche === 'y')) D._annulationA = Date.now();
    if (!D._compositionSurveillee()) return;
    var navigation = (mod && !ev.altKey && ['t', 'n', 'w', 'l', 'r'].indexOf(touche) !== -1) ||
      ev.key === 'F5' || ev.key === 'BrowserBack' || ev.key === 'BrowserForward' || ev.key === 'BrowserRefresh' ||
      (ev.altKey && !mod && (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight'));
    if (navigation) ev.preventDefault();
  },

  // '' (rien), 'plein_ecran' (exigé et absent) ou 'focus' (page pas au premier plan).
  _motifVoile: function () {
    var D = DevoirEleve;
    if (!D._compositionSurveillee()) return '';
    if (D._pleinEcranExige() && !document.fullscreenElement) return 'plein_ecran';
    if (document.hidden || !document.hasFocus()) return 'focus';
    return '';
  },

  // Voile #de-voile-ae (dans <body>, hors de l'écran reconstruit) : couvre énoncé, saisie et
  // palette « Formules » ; rien n'est effacé dessous. Relu à chaque battement et changement d'état.
  _majVoile: function () {
    var D = DevoirEleve;
    var motif = D._motifVoile();
    var voile = document.getElementById('de-voile-ae');
    if (!motif) {
      if (voile && voile.parentNode) {
        // Focus rendu là où l'étudiant écrivait (s'il est resté sur le voile) : il reprend sa frappe.
        var dansVoile = voile.contains(document.activeElement) || document.activeElement === document.body || !document.activeElement;
        voile.parentNode.removeChild(voile);
        var avant = D._focusAvantVoile;
        if (dansVoile && avant && document.body.contains(avant) && typeof avant.focus === 'function') {
          try { avant.focus({ preventScroll: true }); } catch (e) { /* focus perdu, sans gravité */ }
        }
      }
      D._focusAvantVoile = null;
      if (document.body) document.body.classList.remove('de-voile-actif');
      return;
    }
    if (!voile) {
      voile = document.createElement('div');
      voile.id = 'de-voile-ae';
      voile.className = 'de-voile-ae';
      voile.setAttribute('role', 'alertdialog');
      voile.setAttribute('aria-modal', 'true');
      voile.setAttribute('aria-labelledby', 'de-voile-ae-titre');
      document.body.appendChild(voile);
    }
    if (voile.getAttribute('data-motif') !== motif) {
      voile.setAttribute('data-motif', motif);
      voile.innerHTML = '<div class="de-voile-ae-carte">' + (motif === 'plein_ecran'
        ? '<h2 class="de-h2" id="de-voile-ae-titre">Revenir en plein écran</h2>' +
          '<p class="de-info">L\'épreuve se fait en plein écran. L\'énoncé et vos réponses réapparaissent dès qu\'il est rétabli : rien de ce que vous avez saisi n\'est perdu.</p>' +
          '<button class="de-btn" type="button" id="de-voile-ae-bouton">Revenir en plein écran</button>'
        : '<h2 class="de-h2" id="de-voile-ae-titre">Énoncé masqué</h2>' +
          '<p class="de-info">L\'énoncé est masqué quand cette page n\'est plus au premier plan. Cliquez ici pour reprendre votre épreuve : vos réponses sont conservées.</p>') +
        '<p class="de-voile-ae-temps" id="de-voile-ae-temps"></p></div>';
      // Accessibilité (2026-12-31) : le focus entre dans le voile (lecteur d'écran, clavier) ; il
      // reviendra à l'élément d'origine quand le voile tombera.
      if (!voile.contains(document.activeElement)) {
        if (!D._focusAvantVoile) D._focusAvantVoile = document.activeElement;
        var carte = voile.querySelector('.de-voile-ae-carte');
        carte.setAttribute('tabindex', '-1');
        var cible = document.getElementById('de-voile-ae-bouton') || carte;
        try { cible.focus({ preventScroll: true }); } catch (e) { /* focus refusé : le voile reste lisible */ }
      }
    }
    document.body.classList.add('de-voile-actif');
    var temps = document.getElementById('de-voile-ae-temps');
    var m = document.getElementById('de-minuteur');
    var texte = m && m.textContent ? 'Temps restant : ' + m.textContent : '';
    if (temps && temps.textContent !== texte) temps.textContent = texte;
  },

  // Filigrane du nom de l'étudiant en fond de l'énoncé (discret, non sélectionnable, sans clic) :
  // une photo de l'écran porte le nom de son auteur.
  _htmlFiligrane: function (nom) {
    if (!nom) return '';
    return '<div class="de-filigrane" aria-hidden="true">' + new Array(61).join('<span>' + DevoirEleve._esc(nom) + '</span>') + '</div>';
  },

  // Longueur du texte d'une réponse, équations exclues : une équation (éditeur, palette
  // « Formules ») produit d'un coup un long LaTeX, ce n'est pas une rafale.
  _longueurTexte: function (valeur) {
    var v = typeof valeur === 'string' ? valeur : '';
    if (typeof DevoirEquation === 'undefined' || typeof DevoirEquation.decouper !== 'function') return v.length;
    return DevoirEquation.decouper(v).reduce(function (n, s) { return n + (s.type === 'equation' ? 0 : String(s.texte || '').length); }, 0);
  },

  // Saisie d'un champ : texte ajouté compté (DevoirAntitriche.rafale : ≥ 120 caractères en 3 s,
  // un signal par champ toutes les 30 s au plus). Ignoré : TD, collage permis, texte rétabli par
  // Ctrl+Z / Ctrl+Y, ou recollé depuis ses propres réponses.
  _surveillerRafale: function (attId, blocId, avant, apres) {
    var D = DevoirEleve;
    if (!window.DevoirAntitriche || !DevoirAntitriche.rafale || !D._active(D._copie) || D._estTd(D._copie) || D._renduEnCours || D._collagePermis()) return;
    var maintenant = Date.now();
    var ajout = D._longueurTexte(apres) - D._longueurTexte(avant);
    if (maintenant - D._annulationA < 1500 || maintenant - D._collageASoiA < 1500) ajout = 0;
    var cle = D._copieId + '|' + attId + '|' + blocId;
    var r = DevoirAntitriche.rafale(D._rafales[cle], maintenant, ajout);
    D._rafales[cle] = r.etat;
    if (!r.signal) return;
    var R = DevoirAntitriche.RAFALE;
    D._signaler('saisie_rafale', {
      attribution_id: attId, bloc: blocId,
      caracteres: Math.min(r.signal.caracteres, R.max_caracteres), duree_ms: Math.min(r.signal.duree_ms, R.max_duree_ms)
    });
  },

  // ── Couper-coller de son propre texte (2026-12-15) ─────────────────────────────
  // Collage interdit par les règles : l'étudiant peut quand même déplacer sa propre rédaction
  // (Ctrl+X puis Ctrl+V). La page retient le dernier texte copié ou coupé DANS une de ses réponses ;
  // un collage de ce texte (ou d'un morceau) passe sans être signalé. L'énoncé n'alimente jamais
  // ce texte, ni rien de copié hors des réponses : toute nouvelle copie remplace la précédente.
  // Blancs, espaces insécables et « $ » ignorés : le navigateur met « $$ x^2 $$ » dans le
  // presse-papiers pour une équation, et des retours de ligne autour des équations d'un cadre.
  normaliserCollage: function (texte) {
    return String(texte === undefined || texte === null ? '' : texte).normalize('NFC').replace(/[\s  ​⁠﻿$]/g, '');
  },

  _surCopieReponse: function (ev) {
    var D = DevoirEleve;
    D._texteASoi = '';
    if (!D._active(D._copie)) return;
    D._texteASoi = D.normaliserCollage(D._texteCopie(ev));
  },

  // Texte copié ou coupé, s'il vient d'une réponse de cette page : un champ texte, un cadre texte +
  // équations (sélection entièrement dedans) ou une de ses équations. '' sinon (énoncé compris).
  _texteCopie: function (ev) {
    var D = DevoirEleve;
    var cible = ev.target && ev.target.nodeType === 1 ? ev.target : (ev.target && ev.target.parentElement);
    if (!cible || !cible.closest || !D._racine || !D._racine.contains(cible) || cible.closest('.de-enonce')) return '';
    if (cible.tagName === 'MATH-FIELD') {
      if (!cible.closest('.de-eq-pile')) return '';
      try { return String(cible.getValue(cible.selection, 'latex') || ''); } catch (e) { return ''; }
    }
    if (cible.tagName === 'TEXTAREA') {
      return cible.classList.contains('de-champ') ? cible.value.slice(cible.selectionStart, cible.selectionEnd) : '';
    }
    var zone = cible.closest('.de-eq-zone');
    var sel = window.getSelection ? window.getSelection() : null;
    if (!zone || !sel || !sel.rangeCount || sel.isCollapsed) return '';
    var r = sel.getRangeAt(0);
    if (!zone.contains(r.startContainer) || !zone.contains(r.endContainer)) return '';
    return sel.toString();
  },

  // texte : ce qui serait collé ; null quand le navigateur ne le donne pas (même geste que le
  // « paste » déjà reconnu, moins d'une seconde avant).
  _collageASoi: function (texte) {
    var D = DevoirEleve;
    if (texte === null || texte === undefined) return Date.now() - D._collageASoiA < 1000;
    var n = D.normaliserCollage(texte);
    var ok = !!n && !!D._texteASoi && D._texteASoi.indexOf(n) !== -1;
    if (ok) D._collageASoiA = Date.now();
    return ok;
  },

  // Texte d'un « beforeinput » de collage : data (champ texte), dataTransfer (cadre éditable).
  _texteSaisi: function (ev) {
    if (typeof ev.data === 'string' && ev.data) return ev.data;
    var t = ev.dataTransfer ? ev.dataTransfer.getData('text/plain') : '';
    return t || null;
  },

  // ── Surligneur des données (2026-12-16) ─────────────────────────────────────
  // Surlignages d'un exercice à envoyer ({ indices, passages }, DevoirSurligneur.donnees), ou null
  // (rien sur ce poste, onglet « Questions de cours », TD : rien n'est envoyé).
  _surlignage: function (attId) {
    var D = DevoirEleve;
    if (!window.DevoirSurligneur || !D._copieId || D._estTd(D._copie)) return null;
    var att = ((D._copie && D._copie.attributions) || []).find(function (a) { return a.id === attId; });
    if (!att || att.cours) return null;
    return DevoirSurligneur.donnees(D._copieId + '_' + attId);
  },

  // Surlignage ou retrait par l'étudiant : l'exercice est à renvoyer, comme après une saisie
  // (même minuterie, même mémoire du poste).
  _surSurlignage: function (attId) {
    var D = DevoirEleve;
    if (!attId || !D._active(D._copie) || !D._surlignage(attId)) return;
    if (!D._brouillons[attId]) D._brouillons[attId] = {};
    D._sales[attId] = true;
    D._memoire(D.CLE_BROUILLON + D._copieId, { brouillons: D._brouillons, sales: D._sales });
    D._majEtat();
  },

  // ── Brouillon automatique ───────────────────────────────────────────────────
  // force : envoie même sans modification (pour signaler le changement d'exercice).
  _envoyer: function (attId, force) {
    var D = DevoirEleve;
    if (!attId || !D._active(D._copie) || D._renduEnCours) return Promise.resolve();
    if (!D._sales[attId] && !force) return Promise.resolve();
    // Un envoi est déjà parti : ce qui a été saisi depuis repartira dès son retour (sans attendre la minuterie).
    if (D._envois[attId]) { D._aRenvoyer[attId] = true; return D._envois[attId]; }
    var envoye = JSON.stringify(D._brouillons[attId] || {});
    // Surlignages de l'énoncé (2026-12-16) : envoyés avec l'exercice, comparés eux aussi au retour.
    var surlignage = D._surlignage(attId);
    var envoyeSurligne = JSON.stringify(surlignage);
    var demande = { copie_id: D._copieId, attribution_id: attId, blocs: D._brouillons[attId] || {}, exercice_courant: D._courant };
    if (surlignage) demande.surlignage = surlignage;
    var copieId = D._copieId;
    D._dernierEnvoi = Date.now();
    D._envois[attId] = DevoirFirebase.appeler('saveDraft', demande).then(function (r) {
      delete D._envois[attId];
      // Exercice ou TD quitté pendant l'envoi : la page suit une autre copie (ou aucune).
      if (D._copieId !== copieId) return;
      D._caler(r.maintenant);
      D._horsLigne = false;
      // Rien n'a été tapé pendant l'envoi : l'exercice est à jour sur le serveur. Copie close entre-
      // temps (temps écoulé, enseignant) : rien n'a été enregistré, la saisie reste à joindre au rendu.
      if (r.statut === 'en_cours' && JSON.stringify(D._brouillons[attId] || {}) === envoye && JSON.stringify(D._surlignage(attId)) === envoyeSurligne) delete D._sales[attId];
      var encore = D._aRenvoyer[attId] && D._sales[attId];
      delete D._aRenvoyer[attId];
      if (encore) D._envoyer(attId);
      D._memoire(D.CLE_BROUILLON + D._copieId, Object.keys(D._sales).length ? { brouillons: D._brouillons, sales: D._sales } : null);
      D._majEtat();
    }).catch(function (err) {
      delete D._envois[attId];
      delete D._aRenvoyer[attId];
      if (D._copieId !== copieId) return;
      var code = (err && err.code) || '';
      if (/invalid-argument|permission-denied|not-found/.test(code)) {
        console.error('[DevoirEleve] enregistrement refusé :', err);
        D._bandeau('Cet enregistrement a été refusé (' + err.message + '). Prévenez votre enseignant.');
      } else {
        // Coupure réseau : la saisie reste sur ce poste et repart au retour de la connexion.
        D._horsLigne = true;
      }
      D._majEtat();
    });
    return D._envois[attId];
  },

  _toutEnvoyer: function () {
    var D = DevoirEleve;
    return Promise.all(Object.keys(D._sales).map(function (attId) { return D._envoyer(attId); }));
  },

  _bandeau: function (texte) {
    var b = document.getElementById('de-bandeau');
    if (b) { b.textContent = texte || ''; b.classList.toggle('visible', !!texte); }
  },

  _majEtat: function () {
    var D = DevoirEleve;
    var etat = document.getElementById('de-etat');
    if (!etat) return;
    var sale = Object.keys(D._sales).length > 0;
    if (D._horsLigne) {
      etat.textContent = 'Hors connexion';
      etat.className = 'de-etat de-etat--alerte';
      D._bandeau('Connexion perdue : vos réponses sont conservées sur ce poste et seront envoyées dès le retour du réseau. Continuez à composer.');
    } else {
      // Pas encore envoyé : la saisie est déjà conservée sur ce poste (rien d'inquiétant à afficher).
      etat.textContent = sale ? 'Enregistré sur ce poste' : 'Enregistré';
      etat.className = 'de-etat' + (sale ? '' : ' de-etat--ok');
      var b = document.getElementById('de-bandeau');
      if (b && /^Connexion perdue/.test(b.textContent)) D._bandeau('');
    }
  },

  // ── Minuteur (reflet de l'heure de fin fixée par le serveur) ──────────────────
  _battement: function () {
    var D = DevoirEleve;
    if (!D._active(D._copie)) return;
    var reste = D._estEntrainement(D._copie) ? Infinity : D._ms(D._copie.fin) - D._maintenant();
    var m = document.getElementById('de-minuteur');
    if (m) {
      var s = Math.max(0, Math.ceil(reste / 1000));
      m.textContent = (s >= 3600 ? Math.floor(s / 3600) + ':' : '') + String(Math.floor((s % 3600) / 60)).padStart(s >= 3600 ? 2 : 1, '0') + ':' + String(s % 60).padStart(2, '0');
      m.classList.toggle('de-minuteur--fin', reste <= D.ALERTE_FIN_MS);
    }
    D._alerterTemps(reste);
    // Deux minutes avant la fin : submitCopy est réveillée, le rendu automatique partira sans attendre.
    if (reste <= D.REVEIL_RENDU_MS && D._reveilRendu !== D._copieId) {
      D._reveilRendu = D._copieId;
      DevoirFirebase.reveiller(['submitCopy']);
    }
    if (reste <= 0) { D._rendre(true); return; }
    D._memoire(D.CLE_VIE + D._copieId, Date.now());
    // Toutes les 30 s après modification ; toutes les 3 s hors ligne, pour repartir vite.
    var delai = D._horsLigne ? 3000 : D.AUTOSAVE_MS;
    if (Object.keys(D._sales).length && Date.now() - D._dernierEnvoi >= delai) D._toutEnvoyer();
    // Plein écran rétabli pendant la salle d'attente, puis épreuve lancée : clavier verrouillé ;
    // voile tenu à jour (temps restant, focus perdu sans événement).
    if (document.fullscreenElement) D._verrouillerClavier();
    D._majVoile();
  },

  // « Il reste 5 minutes », puis « Il reste 1 minute » : bandeau #de-bandeau (role="status", lu par
  // les lecteurs d'écran), une seule fois chacun. Seulement au passage du seuil, page ouverte : ni
  // à l'ouverture d'une copie déjà sous le seuil, ni pour une épreuve plus courte que le seuil, ni
  // en entraînement (pas de minuteur). Évaluation et TD (même battement).
  _alerterTemps: function (reste) {
    var D = DevoirEleve;
    var copie = D._copie;
    var avant = D._resteAvant && D._resteAvant.copie === D._copieId ? D._resteAvant.reste : null;
    D._resteAvant = { copie: D._copieId, reste: reste };
    if (!copie || D._estEntrainement(copie) || !isFinite(reste) || avant === null || reste <= 0) return;
    var duree = D._ms(copie.fin) - D._ms(copie.debut);
    D.ALERTES_TEMPS.forEach(function (a) {
      var cle = D._copieId + '|' + a.ms;
      if (D._alertesFaites[cle] || !(avant > a.ms && reste <= a.ms)) return;
      D._alertesFaites[cle] = true;
      if (D._ms(copie.debut) && duree <= a.ms) return;
      D._bandeau(a.texte);
      setTimeout(function () {
        var b = document.getElementById('de-bandeau');
        if (b && b.textContent === a.texte) D._bandeau('');
      }, 15000);
    });
  },

  // ── Fenêtres de confirmation de la copie (rendu, sortie) ─────────────────────────
  // Dans la page plutôt qu'une boîte de dialogue du navigateur, qui ferait perdre le focus à la
  // fenêtre. Accessibilité (2026-12-31) : le focus reste dans la fenêtre (Tab, Maj+Tab), Échap vaut
  // le bouton d'annulation (s'il est actif), et le focus revient à l'élément d'origine (« Rendre »,
  // « Quitter ») quand la fenêtre est annulée. html : la fenêtre (.de-voile > [role=dialog]) ;
  // idAnnuler : son bouton d'annulation, qui reçoit le focus.
  _ouvrirModale: function (html, idAnnuler) {
    var D = DevoirEleve;
    var zone = document.getElementById('de-modale');
    if (!zone) return false;
    D._fermerModale(false);
    var origine = document.activeElement;
    zone.innerHTML = html;
    var clavier = function (ev) {
      // Fenêtre partie avec l'écran (nouvel état de la copie, écran de fin) : l'écoute s'en va.
      if (!document.body.contains(zone) || !zone.querySelector('[role="dialog"]')) { D._fermerModale(false); return; }
      if (ev.key === 'Escape') {
        var annuler = document.getElementById(idAnnuler);
        if (annuler && !annuler.disabled) { ev.preventDefault(); annuler.click(); }
        return;
      }
      if (ev.key !== 'Tab') return;
      var focusables = Array.prototype.filter.call(zone.querySelectorAll('button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])'), function (x) {
        return !x.disabled && x.getClientRects().length > 0;
      });
      if (!focusables.length) { ev.preventDefault(); return; }
      var premier = focusables[0];
      var dernier = focusables[focusables.length - 1];
      var actif = document.activeElement;
      if (!zone.contains(actif)) { ev.preventDefault(); (ev.shiftKey ? dernier : premier).focus(); }
      else if (ev.shiftKey && actif === premier) { ev.preventDefault(); dernier.focus(); }
      else if (!ev.shiftKey && actif === dernier) { ev.preventDefault(); premier.focus(); }
    };
    document.addEventListener('keydown', clavier);
    D._modale = { zone: zone, origine: origine, origineId: origine && origine.id ? origine.id : '', clavier: clavier };
    var cible = document.getElementById(idAnnuler);
    if (cible) cible.focus();
    return true;
  },

  // rendreFocus : fenêtre annulée, le focus revient à l'élément d'origine (le même bouton, ou celui
  // qui porte son identifiant si l'écran a été reconstruit entre-temps).
  _fermerModale: function (rendreFocus) {
    var D = DevoirEleve;
    var m = D._modale;
    if (!m) return;
    D._modale = null;
    document.removeEventListener('keydown', m.clavier);
    m.zone.innerHTML = '';
    if (!rendreFocus) return;
    var cible = m.origine && document.body.contains(m.origine) ? m.origine : (m.origineId ? document.getElementById(m.origineId) : null);
    if (cible && typeof cible.focus === 'function' && !cible.disabled) cible.focus();
  },

  // ── Rendu ────────────────────────────────────────────────────────────────
  _demanderRendu: function () {
    var D = DevoirEleve;
    if (!document.getElementById('de-modale')) return;
    var td = D._estTd(D._copie);
    var ent = D._estEntrainement(D._copie);
    D._ouvrirModale(
      '<div class="de-voile"><div class="de-carte" role="dialog" aria-modal="true" aria-labelledby="de-modale-titre">' +
        '<h2 class="de-h2" id="de-modale-titre">' + (td ? 'Rendre le TD ?' : ent ? 'Rendre l\'exercice ?' : 'Rendre votre copie ?') + '</h2>' +
        '<p class="de-info">Après le rendu, vous ne pourrez plus rien modifier.</p>' +
        '<div class="de-actions"><button class="de-btn" id="de-confirmer-rendu">' + (td ? 'Oui, rendre le TD' : ent ? 'Oui, rendre l\'exercice' : 'Oui, rendre ma copie') + '</button>' +
        '<button class="de-btn de-btn--secondaire" id="de-annuler-rendu">Continuer à composer</button></div>' +
      '</div></div>', 'de-annuler-rendu');
    document.getElementById('de-confirmer-rendu').addEventListener('click', function () { D._rendre(false); });
    document.getElementById('de-annuler-rendu').addEventListener('click', function () { D._fermerModale(true); });
  },

  // ── Quitter sans rendre (2026-12-17) ──────────────────────────────────────────
  // Exercice d'entraînement ou TD : l'étudiant n'est jamais enfermé dans la copie (poste repris,
  // évaluation qui commence…). La copie reste en cours sur le serveur : « Continuer » (entraînement)
  // ou « Reprendre » (TD) la rouvre telle quelle. Jamais pendant une évaluation.
  _sortiePermise: function (copie) {
    var D = DevoirEleve;
    return !!copie && (D._estEntrainement(copie) || D._estTd(copie));
  },

  _demanderSortie: function () {
    var D = DevoirEleve;
    if (!document.getElementById('de-modale') || !D._sortiePermise(D._copie) || D._renduEnCours || D._sortieEnCours) return;
    var td = D._estTd(D._copie);
    D._ouvrirModale(
      '<div class="de-voile"><div class="de-carte" role="dialog" aria-modal="true" aria-labelledby="de-modale-titre">' +
        '<h2 class="de-h2" id="de-modale-titre">' + (td ? 'Quitter le TD ?' : 'Quitter l\'exercice ?') + '</h2>' +
        '<p class="de-info">' + (td
          ? 'Votre saisie est enregistrée et le TD reste en cours : vous le retrouverez sur ce poste avec « Reprendre ». Le minuteur, lui, continue de tourner.'
          : 'Votre saisie est enregistrée et l\'exercice reste en cours : vous le retrouverez avec « Continuer ».') + '</p>' +
        '<div class="de-actions de-actions--sortie">' +
          '<button class="de-btn" id="de-sortie-liste">' + (td ? 'Revenir à la liste des TD' : 'Revenir à la liste') + '</button>' +
          '<button class="de-btn de-btn--secondaire" id="de-sortie-accueil">Aller au premier écran (Évaluation ou TD)</button>' +
          '<button class="de-btn de-btn--secondaire" id="de-sortie-annuler">' + (td ? 'Continuer le TD' : 'Continuer l\'exercice') + '</button>' +
        '</div>' +
      '</div></div>', 'de-sortie-annuler');
    document.getElementById('de-sortie-liste').addEventListener('click', function () { D._quitterComposition('liste'); });
    document.getElementById('de-sortie-accueil').addEventListener('click', function () { D._quitterComposition('accueil'); });
    document.getElementById('de-sortie-annuler').addEventListener('click', function () { D._fermerModale(true); });
  },

  // vers : 'liste' (liste des TD et entraînements, code et nom gardés) ou 'accueil' (premier écran).
  // La saisie part d'abord (captures en route comprises, au plus quelques secondes) ; ce qui n'a pas
  // pu partir reste gardé sur ce poste et revient avec la copie. La copie est oubliée de la page
  // AVANT de quitter le plein écran : cette sortie voulue n'est jamais comptée comme une absence.
  _quitterComposition: function (vers) {
    var D = DevoirEleve;
    if (!D._sortiePermise(D._copie) || D._renduEnCours || D._sortieEnCours) return;
    D._sortieEnCours = true;
    D._fermerModale(false);
    var modale = document.getElementById('de-modale');
    if (modale) modale.innerHTML = '';
    Array.prototype.forEach.call(D._racine.querySelectorAll('.de-btn, .de-onglet'), function (x) { x.disabled = true; });
    D._bandeau('Enregistrement de votre saisie…');
    var copieId = D._copieId;
    var td = D._estTd(D._copie);
    var captures = td && window.DevoirEleveTd && DevoirEleveTd.envoisEnCours()
      ? DevoirEleveTd.attendreEnvois(DevoirEleveTd.ATTENTE_ENVOI_MS) : Promise.resolve();
    var limite = new Promise(function (ok) { setTimeout(ok, D.SORTIE_ATTENTE_MS); });
    captures.then(function () { return Promise.race([D._toutEnvoyer(), limite]); }).catch(function () {}).then(function () {
      D._sortieEnCours = false;
      if (D._copieId !== copieId) return;   // la page a déjà changé de copie
      if (Object.keys(D._sales).length) D._memoire(D.CLE_BROUILLON + copieId, { brouillons: D._brouillons, sales: D._sales });
      if (typeof DevoirEditeurCapture !== 'undefined') DevoirEditeurCapture.fermer(null);
      if (window.DevoirEleveRang) DevoirEleveRang.arreter();
      if (document.body) document.body.classList.remove('dv-td-corrections-ouvert');
      D._arreter();
      D._memoire(D.CLE, null);
      D._memoire(D.CLE_VIE + copieId, null);
      D._copie = null;
      D._copieId = null;
      D._courant = null;
      D._absence = null;
      D._brouillons = {};
      D._sales = {};
      D._majVoile();
      D._quitterPleinEcran();
      if (vers === 'liste' && window.DevoirEleveTd) DevoirEleveTd._chargerListe();
      else D._ecranAccueil();
    });
  },

  // Rendu : bouton « Rendre », fin du temps, ou copie close (temps, enseignant) avant que la page
  // ait rendu (_terminer). La saisie pas encore enregistrée part avec le rendu ; la copie locale
  // n'est effacée que si le serveur confirme l'avoir reçue (brouillons_appliques). Sinon elle reste
  // sur le poste et l'étudiant est invité à prévenir son enseignant (_saisieNonEnvoyee).
  // apresAttente : TD, attente des captures en route déjà faite (au plus 10 s), ou sans objet.
  // sansSaisie : second envoi après un refus de la saisie (trop longue…), pour rendre quand même.
  _rendre: function (auto, apresAttente, sansSaisie) {
    var D = DevoirEleve;
    // Un seul rendu à la fois : ni le battement ni un clic ne doublent un envoi ou sa reprise.
    if (D._renduEnCours || D._repriseRendu || D._rendueConfirmee === D._copieId) return;
    // Rendu automatique déjà refusé par le serveur pour cette copie dans cet état : le battement
    // (toutes les 500 ms une fois le temps écoulé) ne renvoie pas submitCopy en rafale. Un nouvel
    // état de la copie (prolongation, réouverture par l'enseignant), le retour du réseau ou la
    // réouverture de la page lèvent ce blocage ; un clic sur « Rendre » n'est jamais bloqué.
    if (auto && D._refusRendu && D._refusRendu === D._cleRefus()) return;
    if (!apresAttente && D._estTd(D._copie) && window.DevoirEleveTd && DevoirEleveTd.envoisEnCours()) {
      // Une capture en cours d'envoi part avant le rendu, sans retenir la copie plus de 10 s.
      D._renduEnCours = true;
      D._bandeau('Envoi de capture en cours… votre TD sera rendu juste après.');
      DevoirEleveTd.attendreEnvois(DevoirEleveTd.ATTENTE_ENVOI_MS).then(function () {
        D._renduEnCours = false;
        D._rendre(auto, true);
      });
      return;
    }
    D._renduEnCours = true;
    D._majVoile();   // l'étudiant voit l'envoi de sa copie, même hors du plein écran
    Array.prototype.forEach.call(D._racine.querySelectorAll('.de-champ, .de-btn, .de-onglet, .dv-td-champ'), function (x) { x.disabled = true; });
    if (window.DevoirEditeurEquation) DevoirEditeurEquation.figer(D._racine, true);
    D._bandeau(!D._active(D._copie) ? 'Envoi de votre dernière saisie…' : auto ? 'Temps écoulé : envoi de votre copie…' : 'Envoi de votre copie…');
    var copieId = D._copieId;
    var brouillons = {};
    if (!sansSaisie) Object.keys(D._sales).forEach(function (attId) { brouillons[attId] = D._brouillons[attId] || {}; });
    var joints = Object.keys(brouillons).length > 0;
    var demande = { copie_id: copieId, auto: !!auto, brouillons: brouillons };
    // Surlignages de l'énoncé des exercices joints (2026-12-16), dernière saisie de fin d'épreuve comprise.
    var surlignages = {};
    Object.keys(brouillons).forEach(function (attId) { var s = D._surlignage(attId); if (s) surlignages[attId] = s; });
    if (Object.keys(surlignages).length) demande.surlignages = surlignages;
    DevoirFirebase.appeler('submitCopy', demande).then(function (r) {
      if (D._copieId !== copieId) return;   // la page est passée à une autre copie
      D._caler(r.maintenant);
      D._renduEnCours = false;
      D._essaisRendu = 0;
      D._horsLigne = false;
      if (r.trop_tot) {
        // L'horloge de ce poste avançait : l'épreuve continue, à l'heure du serveur.
        D._ecranCopie();
        return;
      }
      // Copie verrouillée : rien n'est rendu ; la saisie reste sur le poste (l'enseignant peut la rouvrir).
      if (r.statut !== 'rendue' && r.statut !== 'rendue_auto') {
        if (D._copie && !D._active(D._copie)) D._ecranFin(D._copie);
        return;
      }
      if (joints && r.brouillons_appliques === false) {
        D._saisieNonEnvoyee = true;
      } else if (!sansSaisie) {
        D._sales = {};
        D._memoire(D.CLE_BROUILLON + copieId, null);
      }
      D._rendueConfirmee = copieId;
      // État final déjà reçu : écran de fin ; sinon il s'affichera à sa réception (_surCopie).
      if (D._copie && !D._active(D._copie)) D._ecranFin(D._copie);
    }).catch(function (err) {
      if (D._copieId !== copieId) return;
      D._renduEnCours = false;
      var code = (err && err.code) || '';
      if (/invalid-argument|permission-denied|not-found|failed-precondition|unauthenticated/.test(code)) {
        // Refus du serveur : réessayer ne changerait rien.
        console.error('[DevoirEleve] rendu refusé :', err);
        D._saisieNonEnvoyee = true;
        // Saisie refusée (trop longue…) : la copie est rendue quand même, sans elle.
        if (/invalid-argument/.test(code) && joints) { D._rendre(auto, true, true); return; }
        D._refusRendu = D._cleRefus();
        D._bandeau('Votre copie n\'a pas pu être rendue depuis ce poste. Prévenez votre enseignant : votre saisie reste gardée sur ce poste.');
        return;
      }
      // Coupure réseau : une seule reprise programmée à la fois, de plus en plus espacée (le
      // battement et les clics n'en lancent pas d'autre) ; le retour du réseau la lance aussitôt.
      D._horsLigne = true;
      D._essaisRendu++;
      var delai = Math.min(D.REPRISE_RENDU_MAX_MS, D.REPRISE_RENDU_MS * Math.pow(2, D._essaisRendu - 1));
      D._bandeau('Connexion perdue : votre copie sera envoyée dès le retour du réseau. Ne fermez pas cette page.');
      D._repriseAuto = auto;
      D._repriseSansSaisie = !!sansSaisie;
      D._repriseRendu = setTimeout(function () {
        D._repriseRendu = null;
        if (D._copieId === copieId) D._rendre(auto, true, sansSaisie);
      }, delai);
    });
  },

  // Copie et état dans lesquels le serveur a refusé le rendu : un autre état (fin repoussée, statut
  // changé par l'enseignant) mérite un nouvel essai.
  _cleRefus: function () {
    var D = DevoirEleve;
    var c = D._copie || {};
    return D._copieId + '|' + D._ms(c.fin) + '|' + (c.statut || '');
  },

  // Copie close (rendue, temps écoulé, enseignant, verrouillée). Si la page n'a pas rendu elle-même,
  // sa saisie pas encore enregistrée part d'abord : le serveur l'accepte encore pendant ~90 s
  // après la clôture (submitCopy). Puis l'écran de fin.
  _terminer: function (copie) {
    var D = DevoirEleve;
    if (D._tic) { clearInterval(D._tic); D._tic = null; }
    if (D._renduEnCours || D._repriseRendu) return;   // le retour du rendu affichera l'écran de fin
    if (copie.statut !== 'verrouillee' && D._rendueConfirmee !== D._copieId && Object.keys(D._sales).length) {
      D._rendre(true, true);
      return;
    }
    D._ecranFin(copie);
  },

  // Une partie de la saisie n'est pas sur le serveur (refus, ou rien n'a pu être envoyé).
  _saisieIncomplete: function () {
    var D = DevoirEleve;
    return D._saisieNonEnvoyee || Object.keys(D._sales).length > 0;
  },

  _arreter: function () {
    var D = DevoirEleve;
    if (D._tic) { clearInterval(D._tic); D._tic = null; }
    if (D._desabonner) { D._desabonner(); D._desabonner = null; }
  },

  // Écran final : confirmation seule. Aucune note, aucune correction, aucun corrigé (§5).
  _ecranFin: function (copie) {
    var D = DevoirEleve;
    if (D._tic) { clearInterval(D._tic); D._tic = null; }
    var verrouillee = copie.statut === 'verrouillee';
    // Copie rendue ou mise en attente : plus de voile ; une évaluation rend l'écran et le clavier
    // (l'entraînement garde le plein écran d'un exercice à l'autre).
    D._majVoile();
    if (!D._estEntrainement(copie)) D._quitterPleinEcran();
    // La copie locale de la saisie n'est effacée que si tout est sur le serveur. Copie verrouillée :
    // l'enseignant peut la rouvrir, la saisie pas encore envoyée reste sur le poste.
    var incomplete = !verrouillee && D._saisieIncomplete();
    if (!verrouillee && !incomplete) D._memoire(D.CLE_BROUILLON + D._copieId, null);
    if (window.DevoirSurligneur && D._copieId) DevoirSurligneur.effacer(D._copieId);
    if (D._estTd(copie)) return DevoirEleveTd.ecranFin(copie);
    if (!verrouillee && D._estEntrainement(copie) && window.DevoirEleveEntrainement) {
      DevoirEleveEntrainement.ecranFin(copie);
      if (incomplete) D._racine.insertAdjacentHTML('afterbegin', '<div class="de-message" role="alert">' + D._esc(D.MESSAGE_SAISIE_PERDUE) + '</div>');
      return;
    }
    // Copie rendue : elle n'est plus gardée sur le poste (un rafraîchissement ramène au premier
    // écran, plus à cet écran de fin). Copie verrouillée : l'enseignant peut la rouvrir, la page
    // reste donc à l'écoute, sans bouton de sortie.
    if (!verrouillee) D._memoire(D.CLE, null);
    // « Avec tout ce que vous aviez saisi » : seulement si le serveur a bien toute la saisie.
    var parEnseignant = copie.statut === 'rendue_auto' && D._ms(copie.rendue_a) && D._ms(copie.rendue_a) < D._ms(copie.fin) - 5000;
    var texte = copie.statut !== 'rendue_auto' ? 'Votre copie a bien été rendue.'
      : parEnseignant ? 'Votre enseignant a clos l\'épreuve : votre copie a été rendue' + (incomplete ? '.' : ', avec tout ce que vous aviez saisi.')
      : 'Le temps est écoulé : votre copie a été rendue automatiquement' + (incomplete ? '.' : ', avec tout ce que vous aviez saisi.');
    D._racine.innerHTML =
      '<main class="de-centre"><div class="de-carte">' +
        '<h1 class="de-titre">' + (verrouillee ? 'Copie en attente' : 'Copie rendue') + '</h1>' +
        '<p class="de-info">' + (verrouillee
          ? D._esc((copie.message && copie.message.texte) || 'Votre copie est en attente. Levez la main : votre enseignant va venir vous voir.')
          : D._esc(texte)) + '</p>' +
        (incomplete ? '<p class="de-info" role="alert">' + D._esc(D.MESSAGE_SAISIE_PERDUE) + '</p>' : '') +
        '<p class="de-nom-final">' + D._esc(copie.nom) + '</p>' +
        (!verrouillee ? '<div class="de-actions"><button class="de-btn de-btn--secondaire" id="de-fin-accueil">Retour au premier écran</button></div>'
          // Exercice d'entraînement mis en attente : l'étudiant n'y est pas enfermé ; il le
          // retrouvera avec « Continuer » une fois rouvert par l'enseignant (2026-12-17).
          : D._sortiePermise(copie)
            ? '<p class="de-info">Vous pouvez aussi quitter cet exercice : il vous attendra.</p>' +
              '<div class="de-actions de-actions--sortie"><button class="de-btn de-btn--secondaire" id="de-sortie-liste">Revenir à la liste</button>' +
              '<button class="de-btn de-btn--secondaire" id="de-sortie-accueil">Aller au premier écran (Évaluation ou TD)</button></div>'
            : '') +
      '</div></main>';
    var sortie = document.getElementById('de-fin-accueil');
    if (sortie) sortie.addEventListener('click', D._quitterCopie);
    var versListe = document.getElementById('de-sortie-liste');
    if (versListe) versListe.addEventListener('click', function () { D._quitterComposition('liste'); });
    var versAccueil = document.getElementById('de-sortie-accueil');
    if (versAccueil) versAccueil.addEventListener('click', function () { D._quitterComposition('accueil'); });
  },

  // Sortie de l'écran de fin : la copie n'est plus suivie, retour au choix Évaluation / TD.
  _quitterCopie: function () {
    var D = DevoirEleve;
    D._quitterPleinEcran();
    D._arreter();
    D._memoire(D.CLE, null);
    if (D._copieId) D._memoire(D.CLE_VIE + D._copieId, null);
    D._copie = null;
    D._copieId = null;
    D._courant = null;
    D._ecranAccueil();
  }
};

document.addEventListener('DOMContentLoaded', DevoirEleve.init);
