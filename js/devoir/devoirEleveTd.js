// Vue étudiant de la rubrique TD (page devoir.html, entrée « TD » du premier écran).
// Code fixe de la classe (BTS1, BTS2…) → nom → liste des TD ouverts → démarrage par l'étudiant
// (son minuteur à lui, fixé par le serveur : functions/src/td.ts) → composition dans le fil du
// sujet → rendu. Brouillon, minuteur et rendu sont ceux de l'évaluation (DevoirEleve) ; ce
// fichier ne fait que l'affichage propre au TD et le dépôt des captures d'écran.
// Pas d'anti-triche en TD : ni signalement des sorties de page, ni collage bloqué (coller une
// capture est justement le geste attendu). La page ne reçoit ni corrigé, ni barème, ni note
// avant la publication par l'enseignant (publishFeedback, functions/src/retour.ts) : la copie
// porte alors un champ « retour » (note, commentaire par partie, erreurs relevées) et le poste
// qui tient la copie peut lire le corrigé PDF (storage.rules).
// Fonction pure reduireImage exportée pour les tests Node (scripts/test-devoir-td.js).
var DevoirEleveTd = {
  LARGEUR_MAX: 1600,          // largeur ramenée à 1 600 px : lisible pour l'enseignant, léger à envoyer
  ATTENTE_ENVOI_MS: 10000,    // fin du temps : le rendu automatique attend au plus 10 s une capture en route
  QUALITE_JPEG: 0.85,
  MESSAGE_IMAGE: 'Image illisible ou type non accepté (JPEG, PNG ou WebP).',
  MESSAGE_RESEAU: 'Envoi impossible pour le moment : vérifiez le réseau, puis recommencez.',

  _code: '',             // code de classe tapé
  _classeNom: '',
  _etudiants: [],        // liste de la classe (écran des noms)
  _etudiant: null,       // { id, nom } : nom choisi
  _apercus: {},          // 'attribution/bloc' → adresse locale de la dernière image déposée d'ici
  _envoisCapture: {},    // 'attribution/bloc' → dépôt en cours
  _capturesEchouees: {}, // 'copie|attribution/bloc' → dernier dépôt refusé ou interrompu (écran de fin)
  _edites: {},           // 'attribution/bloc' → dernière image validée dans l'éditeur (« Modifier »)
  _entrainements: [],    // entraînements ouverts de la classe (joinTdSpace), sous les TD
  _rang: null,           // vue publique du rang de l'étudiant (joinTdSpace, getMyRank) ; null : classe éteinte
  _corrections: [],      // « Mes corrections » : corrections publiées (listTdFeedback), la plus récente d'abord
  _corrJeton: 0,         // demande listTdFeedback en cours (une réponse périmée est ignorée)
  _corrDefilement: 0,    // position de la page dans le TD, rendue au retour
  _collageBranche: false,
  _glisserBranche: false,

  // ── Fonction pure ──────────────────────────────────────────────────────────
  // Dimensions de l'image envoyée : la LARGEUR ramenée à « max » pixels, hauteur proportionnelle.
  // Une capture haute et étroite (page entière) dont la largeur ne dépasse pas « max » est gardée.
  reduireImage: function (largeur, hauteur, max) {
    var limite = max || DevoirEleveTd.LARGEUR_MAX;
    var l = Number(largeur) || 0;
    var h = Number(hauteur) || 0;
    if (l <= 0 || h <= 0) return { largeur: 0, hauteur: 0 };
    var echelle = Math.min(1, limite / l);
    return { largeur: Math.max(1, Math.round(l * echelle)), hauteur: Math.max(1, Math.round(h * echelle)) };
  },

  // 180 → « 3 h » ; 90 → « 1 h 30 » ; 45 → « 45 min ».
  _duree: function (minutes) { return DevoirOutils.duree(minutes); },

  // Reprise après rafraîchissement d'une copie en cours : code et nom mémorisés avec la copie.
  restaurer: function (m) {
    DevoirEleveTd._code = m.code_td || '';
    DevoirEleveTd._etudiant = m.etudiant_id ? { id: m.etudiant_id, nom: m.nom || '' } : null;
  },

  // ── Entrée : code de la classe, nom, liste des TD ────────────────────────────
  ecranCode: function (erreur) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    // Poste partagé : plus rien du rang de l'étudiant précédent (couleur, vue, suivi).
    if (window.DevoirEleveRang) DevoirEleveRang.oublier();
    D._racine.innerHTML =
      '<main class="de-centre"><form class="de-carte" id="dv-td-form-code" autocomplete="off">' +
        '<h1 class="de-titre">TD</h1>' +
        '<label class="de-label" for="dv-td-code">Code de votre classe, donné par votre enseignant (par exemple BTS1)</label>' +
        '<input class="de-code" id="dv-td-code" name="code" inputmode="text" maxlength="12" autocapitalize="characters" spellcheck="false" value="' + D._esc(T._code) + '" />' +
        '<p class="de-erreur" id="dv-td-erreur" role="alert">' + D._esc(erreur || '') + '</p>' +
        '<button class="de-btn" type="submit" id="dv-td-valider-code">Continuer</button>' +
        '<button class="de-lien" type="button" id="dv-td-retour-accueil">Retour au premier écran</button>' +
      '</form></main>';
    document.getElementById('dv-td-retour-accueil').addEventListener('click', function () { D._ecranAccueil(); });
    var champ = document.getElementById('dv-td-code');
    champ.focus();
    champ.addEventListener('input', function () { champ.value = champ.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); });
    document.getElementById('dv-td-form-code').addEventListener('submit', function (ev) {
      ev.preventDefault();
      T._code = champ.value;
      if (T._code.length < 2) { document.getElementById('dv-td-erreur').textContent = 'Saisissez le code de votre classe.'; return; }
      document.getElementById('dv-td-valider-code').disabled = true;
      DevoirFirebase.appeler('joinTdSpace', { code: T._code }).then(function (r) {
        D._caler(r.maintenant);
        T._classeNom = r.classe_nom || '';
        T._etudiants = r.etudiants || [];
        T.ecranNoms();
      }).catch(function (err) { T.ecranCode(D._messageErreur(err)); });
    });
  },

  ecranNoms: function (erreur) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var e = D._esc;
    if (window.DevoirEleveRang) DevoirEleveRang.oublier();
    D._racine.innerHTML =
      '<main class="de-centre"><div class="de-carte de-carte--large">' +
        '<h1 class="de-titre">' + e(T._classeNom || 'TD') + '</h1>' +
        '<p class="de-label">Choisissez votre nom dans la liste</p>' +
        '<p class="de-erreur" role="alert">' + e(erreur || '') + '</p>' +
        '<div class="de-noms">' + T._etudiants.map(function (x) {
          return '<button class="de-nom" data-id="' + e(x.id) + '">' + e(x.nom) + '</button>';
        }).join('') + '</div>' +
        '<button class="de-lien" id="dv-td-retour-code">Changer de code</button>' +
      '</div></main>';
    document.getElementById('dv-td-retour-code').addEventListener('click', function () { T.ecranCode(); });
    Array.prototype.forEach.call(D._racine.querySelectorAll('.de-nom'), function (b) {
      b.addEventListener('click', function () {
        T._etudiant = T._etudiants.find(function (x) { return x.id === b.getAttribute('data-id'); }) || null;
        T._chargerListe();
      });
    });
  },

  _chargerListe: function () {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    if (!T._code || !T._etudiant) return T.ecranCode();
    D._ecranMessage('Chargement…');
    DevoirFirebase.appeler('joinTdSpace', { code: T._code, etudiant_id: T._etudiant.id }).then(function (r) {
      D._caler(r.maintenant);
      T._classeNom = r.classe_nom || T._classeNom;
      if (r.etudiant) T._etudiant = r.etudiant;
      T._entrainements = r.entrainements || [];
      // Rang de l'entraînement : null si la classe est éteinte (aucun widget, aucune couleur).
      T._rang = r.rang || null;
      if (window.DevoirEleveRang) DevoirEleveRang.poserCouleur(DevoirEleveRang.palierVise(T._rang));
      T.ecranListe(r.tds || []);
    }).catch(function (err) { T.ecranCode(D._messageErreur(err)); });
  },

  _libelleEtat: function (td) {
    var D = DevoirEleve;
    if (td.etat === 'en_cours') {
      var reste = typeof td.fin === 'number' ? Math.max(0, Math.round((td.fin - D._maintenant()) / 60000)) : null;
      return 'En cours' + (reste === null ? '' : ' · il reste environ ' + DevoirEleveTd._duree(reste));
    }
    if (td.etat === 'rendu') return 'Rendu';
    if (td.etat === 'corrige') return 'Corrigé';
    return 'À faire · ' + DevoirEleveTd._duree(td.duree_minutes);
  },

  // Un TD par ligne avec son état. « Reprendre » et « Voir la correction » seulement sur le poste
  // où il a été commencé (la copie, donc le retour, n'est lisible que de ce poste), ou n'importe
  // où une fois le nom libéré par l'enseignant (td.libre).
  ecranListe: function (tds, erreur) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var e = D._esc;
    var entrainements = window.DevoirEleveEntrainement ? T._entrainements : [];
    var lignes = tds.map(function (td) {
      var action = '';
      if (td.etat === 'a_faire') action = '<button class="de-btn dv-td-commencer" data-session="' + e(td.session_id) + '">Commencer</button>';
      else if (td.etat === 'en_cours' && (td.sur_ce_poste || td.libre)) action = '<button class="de-btn dv-td-reprendre" data-session="' + e(td.session_id) + '">Reprendre</button>';
      else if (td.etat === 'en_cours') action = '<span class="dv-td-ailleurs">En cours sur un autre poste : demandez à votre enseignant</span>';
      else if (td.etat === 'corrige' && (td.sur_ce_poste || td.libre)) action = '<button class="de-btn dv-td-voir" data-session="' + e(td.session_id) + '">Voir la correction</button>';
      else if (td.etat === 'corrige') action = '<span class="dv-td-ailleurs">Correction consultable sur le poste où vous avez composé : sinon, demandez à votre enseignant</span>';
      return '<li class="dv-td-ligne" data-session="' + e(td.session_id) + '">' +
        '<span class="dv-td-ligne-texte"><strong class="dv-td-ligne-titre">' + e(td.titre) + '</strong>' +
        '<span class="dv-td-ligne-etat dv-td-ligne-etat--' + e(td.etat) + '">' + e(T._libelleEtat(td)) + '</span></span>' + action + '</li>';
    }).join('');
    D._racine.innerHTML =
      '<main class="de-centre"><div class="de-carte de-carte--large">' +
        '<h1 class="de-titre">Vos TD</h1>' +
        '<p class="de-info">' + e(T._etudiant ? T._etudiant.nom : '') + (T._classeNom ? ' · ' + e(T._classeNom) : '') + '</p>' +
        '<p class="de-erreur" role="alert">' + e(erreur || '') + '</p>' +
        (tds.length
          ? '<ul class="dv-td-liste">' + lignes + '</ul>'
          : entrainements.length ? '' : '<p class="de-info dv-td-liste">Aucun TD n\'est ouvert pour le moment. Attendez le signal de votre enseignant.</p>') +
        (entrainements.length ? DevoirEleveEntrainement.htmlSection(entrainements, window.DevoirEleveRang ? T._rang : null) : '') +
        '<div class="de-actions"><button class="de-btn de-btn--secondaire" id="dv-td-actualiser">Actualiser</button></div>' +
        // Information sur les données (2026-12-31) : repliée, l'écran revient à chaque séance.
        D._htmlDonnees(entrainements.length ? 'espace' : 'td', true) +
        '<button class="de-lien" id="dv-td-pas-moi">Ce n\'est pas mon nom</button>' +
        // Vers une évaluation sans repasser par le nom et le code (2026-12-17).
        '<button class="de-lien" id="dv-td-liste-accueil">Retour au premier écran (Évaluation ou TD)</button>' +
      '</div></main>';
    document.getElementById('dv-td-liste-accueil').addEventListener('click', function () { D._ecranAccueil(); });
    document.getElementById('dv-td-actualiser').addEventListener('click', function () { T._chargerListe(); });
    if (entrainements.length) DevoirEleveEntrainement.brancher(D._racine);
    if (entrainements.length && T._rang && window.DevoirEleveRang && T._etudiant) {
      DevoirEleveRang.brancher(D._racine, { session_id: DevoirEleveRang.sessionDe(entrainements), etudiant_id: T._etudiant.id });
    }
    document.getElementById('dv-td-pas-moi').addEventListener('click', function () {
      T._etudiant = null;
      if (window.DevoirEleveRang) DevoirEleveRang.oublier();
      if (T._etudiants.length) T.ecranNoms(); else T.ecranCode();
    });
    Array.prototype.forEach.call(D._racine.querySelectorAll('.dv-td-commencer, .dv-td-reprendre, .dv-td-voir'), function (b) {
      b.addEventListener('click', function () {
        var td = tds.find(function (x) { return x.session_id === b.getAttribute('data-session'); });
        if (!td) return;
        // Copie de ce poste : rouverte telle quelle (composition, ou écran du retour si publié).
        if ((td.etat === 'en_cours' || td.etat === 'corrige') && td.sur_ce_poste) T._ouvrir(td.copie_id);
        // Nom libéré par l'enseignant : la copie est d'abord rattachée à ce poste (startTdCopy).
        else if (td.etat === 'en_cours' || td.etat === 'corrige') T._reprendreIci(td, tds, b);
        else T.ecranDemarrage(td);
      });
    });
  },

  // Copie dont le nom a été libéré : startTdCopy la rattache à ce poste (sans toucher au minuteur ;
  // TD fermé : seulement une copie au retour publié), puis elle s'ouvre.
  _reprendreIci: function (td, tds, bouton) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    if (bouton) bouton.disabled = true;
    DevoirFirebase.appeler('startTdCopy', { session_id: td.session_id, etudiant_id: T._etudiant.id }).then(function (r) {
      D._caler(r.maintenant);
      T._ouvrir(r.copie_id);
    }).catch(function (err) { T.ecranListe(tds, D._messageErreur(err)); });
  },

  ecranDemarrage: function (td) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var e = D._esc;
    D._racine.innerHTML =
      '<main class="de-centre"><div class="de-carte">' +
        '<h1 class="de-titre">TD — ' + e(td.titre) + '</h1>' +
        '<p class="de-info" id="dv-td-annonce">Vous aurez ' + e(T._duree(td.duree_minutes)) + '. Le minuteur ne s\'arrête pas, même si vous fermez la page.</p>' +
        '<p class="de-info">Vos réponses sont enregistrées automatiquement au fil du TD. Vous pourrez rendre avant la fin.</p>' +
        D._htmlDonnees('td') +
        '<div class="de-actions" id="dv-td-actions-demarrage"><button class="de-btn" id="dv-td-commencer">Commencer le TD</button>' +
        '<button class="de-btn de-btn--secondaire" id="dv-td-retour">Revenir à la liste</button></div>' +
        '<div id="dv-td-confirmation"></div>' +
        '<p class="de-erreur" id="dv-td-erreur-demarrage" role="alert"></p>' +
      '</div></main>';
    document.getElementById('dv-td-retour').addEventListener('click', function () { T._chargerListe(); });
    document.getElementById('dv-td-commencer').addEventListener('click', function () {
      var actions = document.getElementById('dv-td-actions-demarrage');
      var zone = document.getElementById('dv-td-confirmation');
      actions.hidden = true;
      zone.innerHTML =
        '<div class="de-confirmation" role="dialog" aria-label="Confirmation du démarrage">' +
          '<p>Le minuteur démarre dès que vous confirmez. <strong>Commencer maintenant ?</strong></p>' +
          '<div class="de-actions"><button class="de-btn" id="dv-td-confirmer">Oui, commencer</button>' +
          '<button class="de-btn de-btn--secondaire" id="dv-td-annuler">Pas maintenant</button></div>' +
        '</div>';
      document.getElementById('dv-td-annuler').addEventListener('click', function () { zone.innerHTML = ''; actions.hidden = false; });
      document.getElementById('dv-td-confirmer').addEventListener('click', function () { T._commencer(td); });
      document.getElementById('dv-td-confirmer').focus();
    });
  },

  _commencer: function (td) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var bouton = document.getElementById('dv-td-confirmer');
    if (bouton) bouton.disabled = true;
    DevoirFirebase.appeler('startTdCopy', { session_id: td.session_id, etudiant_id: T._etudiant.id }).then(function (r) {
      D._caler(r.maintenant);
      T._ouvrir(r.copie_id);
    }).catch(function (err) {
      if (bouton) bouton.disabled = false;
      var zone = document.getElementById('dv-td-erreur-demarrage');
      if (zone) zone.textContent = D._messageErreur(err);
    });
  },

  _ouvrir: function (copieId) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    D._memoire(D.CLE, { type: 'td', code_td: T._code, etudiant_id: T._etudiant ? T._etudiant.id : '', nom: T._etudiant ? T._etudiant.nom : '', copie_id: copieId });
    D._ecranMessage('Ouverture du TD…');
    D._ouvrirCopie(copieId);
  },

  // ── Composition ──────────────────────────────────────────────────────────────
  // Chaque état reçu de la copie passe ici (DevoirEleve._surCopie). L'énoncé n'est construit
  // qu'une fois : les mises à jour suivantes ne touchent qu'au sommaire, aux captures et au
  // message, jamais aux champs où l'étudiant est peut-être en train d'écrire.
  surCopie: function (copie) {
    var cadre = document.getElementById('dv-td-composition');
    if (cadre && cadre.getAttribute('data-copie') === DevoirEleve._copieId) DevoirEleveTd.majCopie(copie);
    else DevoirEleveTd.ecranComposition(copie, DevoirEleve._racine);
  },

  _libelles: function (parties) {
    var libelles = {};
    var bonus = 0;
    parties.forEach(function (a) { libelles[a.id] = a.bonus ? 'Exercice ' + (++bonus) : 'Partie ' + a.partie; });
    return libelles;
  },

  ecranComposition: function (copie, zone) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var e = D._esc;
    var contexte = copie.td_contexte || {};
    var annexes = Array.isArray(contexte.annexes) ? contexte.annexes : [];
    var parties = D._exercicesVisibles(copie);
    var libelles = T._libelles(parties);
    var sommaire =
      '<nav class="dv-td-sommaire" aria-label="Sommaire du TD">' +
        '<p class="dv-td-sommaire-titre">Sommaire</p>' +
        '<ul>' + parties.map(function (a) {
          return '<li><button type="button" class="dv-td-partie" data-att="' + e(a.id) + '">' +
            '<span class="dv-td-partie-nom">' + e(libelles[a.id]) + (a.bonus ? ' <span class="dv-td-bonus">bonus</span>' : '') + '</span>' +
            '<span class="dv-td-partie-titre">' + e(a.titre) + '</span>' +
            '<span class="dv-td-partie-etat"></span></button></li>';
        }).join('') + '</ul>' +
        (annexes.length
          ? '<p class="dv-td-sommaire-titre">Annexes</p><ul>' + annexes.map(function (x, i) {
              return '<li><button type="button" class="dv-td-lien-annexe" data-annexe="' + i + '">' + e(x.titre || 'Annexe ' + (i + 1)) + '</button></li>';
            }).join('') + '</ul>'
          : '') +
      '</nav>';
    var enonces = parties.map(function (a, i) {
      var suivante = parties[i + 1];
      return '<section class="dv-td-enonce" data-att="' + e(a.id) + '" aria-labelledby="dv-td-h-' + i + '"' + (a.id === D._courant ? '' : ' hidden') + '>' +
        // Sujet rédigé par l'enseignant (HTML extrait du Typst, sans corrigé) : inséré tel quel.
        (i === 0 && contexte.intro ? '<div class="dv-td-intro dv-td-texte">' + contexte.intro + '</div>' : '') +
        '<h2 class="de-h2" id="dv-td-h-' + i + '">' + e(libelles[a.id]) + ' — ' + e(a.titre) + (a.bonus ? ' <span class="dv-td-bonus">bonus</span>' : '') + '</h2>' +
        '<div class="dv-td-texte">' + a.enonce + '</div>' +
        (suivante ? '<div class="dv-td-suite"><button type="button" class="de-btn de-btn--secondaire dv-td-aller" data-att="' + e(suivante.id) + '">Passer à : ' + e(libelles[suivante.id]) + ' →</button></div>' : '') +
      '</section>';
    }).join('');
    var blocAnnexes = annexes.length
      ? '<section class="dv-td-annexes" aria-label="Annexes">' + annexes.map(function (x, i) {
          return '<details class="dv-td-annexe" id="dv-td-annexe-' + i + '"><summary>' + e(x.titre || 'Annexe ' + (i + 1)) + '</summary><div class="dv-td-texte">' + (x.html || '') + '</div></details>';
        }).join('') + '</section>'
      : '';
    zone.innerHTML =
      '<header class="de-entete">' +
        '<div class="de-entete-titre"><strong>' + e(contexte.titre || copie.titre || 'TD') + '</strong><span>' + e(copie.nom) + '</span></div>' +
        '<div class="de-etat" id="de-etat" aria-live="polite"></div>' +
        '<div class="de-minuteur" id="de-minuteur" role="timer" aria-label="Temps restant"></div>' +
        '<span class="dv-td-rendre-aide" id="dv-td-rendre-aide" role="status" hidden>Envoi de capture en cours…</span>' +
        // « Mes corrections » (2026-12-15) : relire ses TD corrigés sans quitter celui-ci.
        '<button type="button" class="de-btn de-btn--secondaire dv-td-mes-corr" id="dv-td-mes-corrections" aria-expanded="false" aria-controls="dv-td-corrections">Mes corrections</button>' +
        (window.DevoirSurligneur ? DevoirSurligneur.htmlBouton() : '') +
        '<button class="de-btn" id="de-rendre">Rendre le TD</button>' +
        // Quitter sans rendre (2026-12-17) : le TD reste en cours, « Reprendre » le rouvre.
        '<button type="button" class="de-btn de-btn--secondaire" id="de-quitter">Quitter le TD</button>' +
      '</header>' +
      '<div class="de-bandeau" id="de-bandeau" role="status"></div>' +
      '<div id="dv-td-message"></div>' +
      '<div class="dv-td-cadre" id="dv-td-composition" data-copie="' + e(D._copieId) + '">' + sommaire +
        '<main class="dv-td-copie">' + enonces + blocAnnexes + '</main>' +
      '</div>' +
      '<section class="dv-td-mescorr" id="dv-td-corrections" aria-label="Mes corrections" hidden></section>' +
      '<div id="de-modale"></div>';
    document.body.classList.remove('dv-td-corrections-ouvert');
    D._katex();
    parties.forEach(function (a) {
      var section = zone.querySelector('.dv-td-enonce[data-att="' + a.id + '"]');
      if (section) T._brancherPartie(section, a);
      // Surligneur : le texte du sujet de la partie, hors zones de réponse.
      if (section && window.DevoirSurligneur) DevoirSurligneur.appliquer(section, D._copieId + '_' + a.id);
    });
    if (window.DevoirSurligneur) DevoirSurligneur.brancherBoutons(zone);
    Array.prototype.forEach.call(zone.querySelectorAll('.dv-td-partie, .dv-td-aller'), function (b) {
      b.addEventListener('click', function () { T.afficherPartie(b.getAttribute('data-att')); });
    });
    Array.prototype.forEach.call(zone.querySelectorAll('.dv-td-lien-annexe'), function (b) {
      b.addEventListener('click', function () {
        var d = document.getElementById('dv-td-annexe-' + b.getAttribute('data-annexe'));
        if (!d) return;
        d.open = true;
        d.scrollIntoView({ block: 'start' });
        d.querySelector('summary').focus();
      });
    });
    document.getElementById('de-rendre').addEventListener('click', D._demanderRendu);
    document.getElementById('de-quitter').addEventListener('click', D._demanderSortie);
    document.getElementById('dv-td-mes-corrections').addEventListener('click', T.basculerCorrections);
    // Réveil anticipé de la fonction de « Mes corrections » (premier clic sans démarrage à froid).
    DevoirFirebase.reveiller(['listTdFeedback']);
    if (!T._collageBranche) {
      T._collageBranche = true;
      document.addEventListener('paste', T._surCollageGlobal);
    }
    if (!T._glisserBranche) {
      T._glisserBranche = true;
      document.addEventListener('dragover', T._surGlisserGlobal);
      document.addEventListener('drop', T._surGlisserGlobal);
    }
    T.majCopie(copie);
    T._majRendre();
    D._majEtat();
  },

  // Fichier glissé hors d'une zone de capture : le navigateur l'ouvrirait à la place du TD (la
  // page serait quittée). Neutralisé tant que la composition est à l'écran ; un texte glissé dans
  // un champ de saisie reste permis.
  _surGlisserGlobal: function (ev) {
    if (!document.getElementById('dv-td-composition')) return;
    var cible = ev.target;
    if (cible && cible.closest && cible.closest('.dv-td-capture-zone')) return;
    var types = ev.dataTransfer && ev.dataTransfer.types ? Array.prototype.slice.call(ev.dataTransfer.types) : [];
    var fichier = types.indexOf('Files') !== -1;
    if (!fichier && cible && /^(INPUT|TEXTAREA)$/.test(cible.tagName)) return;
    ev.preventDefault();
    if (ev.type === 'dragover' && ev.dataTransfer) ev.dataTransfer.dropEffect = 'none';
  },

  // Une capture en cours d'envoi : « Rendre le TD » attend qu'elle soit arrivée.
  envoisEnCours: function () { return Object.keys(DevoirEleveTd._envoisCapture).length > 0; },

  _majRendre: function () {
    var T = DevoirEleveTd;
    var envoi = T.envoisEnCours();
    var bouton = document.getElementById('de-rendre');
    var aide = document.getElementById('dv-td-rendre-aide');
    if (bouton && document.getElementById('dv-td-composition') && !DevoirEleve._renduEnCours) bouton.disabled = envoi;
    if (aide) aide.hidden = !envoi;
  },

  // Résolue quand plus aucune capture n'est en route, ou au bout de « ms » millisecondes.
  attendreEnvois: function (ms) {
    var T = DevoirEleveTd;
    var limite = Date.now() + (ms || T.ATTENTE_ENVOI_MS);
    return new Promise(function (resolve) {
      (function verifier() {
        if (!T.envoisEnCours() || Date.now() >= limite) resolve();
        else setTimeout(verifier, 200);
      })();
    });
  },

  _brancherPartie: function (section, att) {
    var T = DevoirEleveTd;
    var blocs = {};
    (att.blocs || []).forEach(function (b) { blocs[b.id] = b; });
    Array.prototype.forEach.call(section.querySelectorAll('[data-bloc]'), function (el) {
      var bloc = blocs[el.getAttribute('data-bloc')];
      if (!bloc) { if ('disabled' in el) el.disabled = true; return; }   // zone inconnue du serveur : non enregistrable
      if (bloc.type === 'capture' || el.classList.contains('sl-capture')) T._brancherCapture(el, att, bloc);
      else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') T._brancherChamp(el, att, bloc);
    });
  },

  _brancherChamp: function (el, att, bloc) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    if (window.DevoirEditeurEquation && DevoirEquation.estBlocEquation(bloc) && el.tagName === 'TEXTAREA') return T._brancherPile(el, att, bloc);
    el.classList.add('dv-td-champ');
    el.value = (D._brouillons[att.id] || {})[bloc.id] || '';
    el.maxLength = bloc.long ? 6000 : 2000;
    el.setAttribute('spellcheck', 'false');
    el.setAttribute('autocomplete', 'off');
    el.setAttribute('aria-label', bloc.label || 'Réponse');
    if (el.classList.contains('sl-justif')) {
      el.setAttribute('placeholder', 'Où avez-vous trouvé ces valeurs, et comment les avez-vous obtenues ?');
      el.insertAdjacentHTML('beforebegin', '<span class="dv-td-justif-label" aria-hidden="true">Justification</span>');
    }
    el.addEventListener('input', function () { D._majBloc(att.id, bloc.id, el.value); T._majSommaire(); });
    el.addEventListener('blur', function () { D._envoyer(att.id); });
    el.addEventListener('focus', function () { D._champActif = el; });
  },

  // Justification ou réponse longue : la zone du sujet devient une pile de lignes de texte et
  // d'équations (js/devoir/devoirEditeurEquation.js). Pas d'anti-triche en TD : collage permis.
  _brancherPile: function (el, att, bloc) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var justif = el.classList.contains('sl-justif');
    if (justif) el.insertAdjacentHTML('beforebegin', '<span class="dv-td-justif-label" aria-hidden="true">Justification</span>');
    var gabarit = document.createElement('div');
    gabarit.innerHTML = DevoirEditeurEquation.htmlPile(bloc.id, (D._brouillons[att.id] || {})[bloc.id] || '', {
      classes: (el.getAttribute('class') || '') + ' dv-td-champ',
      rows: Number(el.getAttribute('rows')) || 3,
      maxLength: bloc.long || bloc.type === 'long' ? 6000 : 2000,
      placeholder: justif ? 'Où avez-vous trouvé ces valeurs, et comment les avez-vous obtenues ?' : '',
      etiquette: bloc.label || 'Réponse'
    });
    var pile = gabarit.firstChild;
    el.parentNode.replaceChild(pile, el);
    DevoirEditeurEquation.brancher(pile, {
      surChange: function (blocId, valeur) { D._majBloc(att.id, bloc.id, valeur); T._majSommaire(); },
      surSortie: function () { D._envoyer(att.id); },
      surLimite: D._signalerLimite,
      brancherTexte: function (t) {
        t.addEventListener('focus', function () { D._champActif = t; });
      },
      collage: null
    });
  },

  // Zone de capture : la consigne reste affichée ; dépôt par collage (clic droit > Coller, ou
  // Ctrl+V après Win+Maj+S), par le bouton « Coller la capture », par fichier ou par
  // glisser-déposer. Chaque image passe par l'éditeur (rogner, encadrer) avant l'envoi.
  // Le clic droit n'offre « Coller » que sur une zone éditable : une couche éditable et
  // transparente couvre donc la zone ; toute frappe y est bloquée, seul le collage compte.
  _brancherCapture: function (el, att, bloc) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var e = D._esc;
    var consigne = el.textContent.trim() || bloc.label || 'Capture d\'écran';
    el.classList.add('dv-td-capture');
    el.innerHTML =
      '<p class="dv-td-capture-consigne">' + e(consigne) + '</p>' +
      '<div class="dv-td-capture-zone">' +
        '<img class="dv-td-capture-apercu" alt="Aperçu de votre capture" hidden />' +
        '<p class="dv-td-capture-aide">Faites votre capture avec <kbd>Win</kbd> + <kbd>Maj</kbd> + <kbd>S</kbd>, puis <strong>clic droit dans ce cadre &gt; Coller</strong> (ou <kbd>Ctrl</kbd> + <kbd>V</kbd>). Vous pourrez ensuite la rogner et encadrer le détail à montrer.</p>' +
        '<div class="dv-td-capture-coller" contenteditable="true" spellcheck="false" role="textbox" aria-label="Zone de collage de la capture : clic droit puis Coller, ou Ctrl + V"></div>' +
      '</div>' +
      '<div class="dv-td-capture-actions">' +
        '<button type="button" class="de-btn de-btn--secondaire dv-td-capture-presse">Coller la capture</button>' +
        '<button type="button" class="de-btn de-btn--secondaire dv-td-capture-modifier" hidden>Modifier</button>' +
        '<label class="de-btn de-btn--secondaire dv-td-capture-btn"><input type="file" class="dv-td-capture-fichier dv-td-champ" accept="image/png,image/jpeg,image/webp" />' +
        '<span class="dv-td-capture-btn-texte">Choisir un fichier</span></label>' +
        '<p class="dv-td-capture-etat" role="status" aria-live="polite"></p>' +
      '</div>';
    var zone = el.querySelector('.dv-td-capture-zone');
    var coller = el.querySelector('.dv-td-capture-coller');
    var fichier = el.querySelector('.dv-td-capture-fichier');
    // Rien ne s'écrit dans la couche de collage : ni frappe, ni texte collé, ni dépôt de texte.
    coller.addEventListener('beforeinput', function (ev) { ev.preventDefault(); });
    coller.addEventListener('input', function () { coller.textContent = ''; });
    el.querySelector('.dv-td-capture-presse').addEventListener('click', function () { T._collerPressePapiers(att.id, bloc.id); });
    el.querySelector('.dv-td-capture-modifier').addEventListener('click', function () {
      var image = T._edites[att.id + '/' + bloc.id];
      if (image) T._deposer(att.id, bloc.id, image);
    });
    fichier.addEventListener('change', function () {
      var f = fichier.files && fichier.files[0];
      fichier.value = '';
      if (f) T._deposer(att.id, bloc.id, f);
    });
    zone.addEventListener('paste', function (ev) {
      ev.stopPropagation();   // le collage global ne le traite pas une seconde fois
      var f = T._imageDe(ev.clipboardData);
      ev.preventDefault();
      if (f) T._deposer(att.id, bloc.id, f);
      else T._etatCapture(att.id, bloc.id, 'Le presse-papiers ne contient pas d\'image : faites d\'abord la capture (Win + Maj + S).', 'erreur');
    });
    zone.addEventListener('dragover', function (ev) { ev.preventDefault(); zone.classList.add('dv-td-capture-zone--survol'); });
    zone.addEventListener('dragleave', function () { zone.classList.remove('dv-td-capture-zone--survol'); });
    zone.addEventListener('drop', function (ev) {
      ev.preventDefault();
      zone.classList.remove('dv-td-capture-zone--survol');
      var f = T._imageDe(ev.dataTransfer);
      if (f) T._deposer(att.id, bloc.id, f);
    });
  },

  // Collage d'une image hors d'un champ de saisie : elle va dans l'unique zone de capture de la
  // partie affichée (s'il y en a plusieurs, l'étudiant clique d'abord dans la bonne).
  _surCollageGlobal: function (ev) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var cible = ev.target;
    if (typeof DevoirEditeurCapture !== 'undefined' && DevoirEditeurCapture.ouvert()) return;
    // « Mes corrections » ouvert : la partie est masquée, rien n'y est déposé à l'insu de l'étudiant.
    if (T.correctionsOuvertes()) return;
    if (cible && cible.closest && (cible.closest('.dv-td-capture') || cible.closest('math-field') || /^(INPUT|TEXTAREA)$/.test(cible.tagName))) return;
    var section = document.querySelector('.dv-td-enonce[data-att="' + D._courant + '"]');
    if (!section) return;
    var zones = section.querySelectorAll('.dv-td-capture[data-bloc]');
    var f = T._imageDe(ev.clipboardData);
    if (!f || zones.length !== 1) return;
    ev.preventDefault();
    T._deposer(D._courant, zones[0].getAttribute('data-bloc'), f);
  },

  // Bouton « Coller la capture » : lecture du presse-papiers (Chrome demande l'autorisation une
  // fois). Refus ou navigateur sans cette fonction : on indique le clic droit.
  _collerPressePapiers: function (attId, blocId) {
    var T = DevoirEleveTd;
    var repli = 'Faites un clic droit dans le cadre de la capture, puis « Coller » (ou Ctrl + V).';
    if (!navigator.clipboard || !navigator.clipboard.read) { T._etatCapture(attId, blocId, repli, 'erreur'); return; }
    navigator.clipboard.read().then(function (items) {
      for (var i = 0; i < items.length; i++) {
        var type = (items[i].types || []).find(function (t) { return /^image\//.test(t); });
        if (type) return items[i].getType(type);
      }
      return null;
    }).then(function (blob) {
      if (blob) T._deposer(attId, blocId, blob);
      else T._etatCapture(attId, blocId, 'Le presse-papiers ne contient pas d\'image : faites d\'abord la capture (Win + Maj + S).', 'erreur');
    }).catch(function () { T._etatCapture(attId, blocId, repli, 'erreur'); });
  },

  _imageDe: function (transfert) {
    if (!transfert) return null;
    var items = transfert.items ? Array.prototype.slice.call(transfert.items) : [];
    for (var i = 0; i < items.length; i++) {
      if (items[i].kind === 'file' && /^image\//.test(items[i].type)) { var f = items[i].getAsFile(); if (f) return f; }
    }
    var fichiers = transfert.files ? Array.prototype.slice.call(transfert.files) : [];
    return fichiers.find(function (x) { return /^image\//.test(x.type); }) || null;
  },

  // Image → JPEG (qualité 0,85), largeur ramenée à 1 600 px. Renvoie le base64 brut
  // (sans le préfixe « data:image/jpeg;base64, ») et une adresse locale pour l'aperçu.
  _versJpeg: function (fichier) {
    var T = DevoirEleveTd;
    return new Promise(function (resolve, reject) {
      var source = URL.createObjectURL(fichier);
      var img = new Image();
      img.onload = function () {
        var t = T.reduireImage(img.naturalWidth, img.naturalHeight);
        if (!t.largeur) { URL.revokeObjectURL(source); reject(new Error(T.MESSAGE_IMAGE)); return; }
        var toile = document.createElement('canvas');
        toile.width = t.largeur;
        toile.height = t.hauteur;
        var c = toile.getContext('2d');
        // Fond blanc sous les zones transparentes d'un PNG (le JPEG n'a pas de transparence) :
        // une donnée de l'image envoyée, pas une couleur de l'interface.
        c.fillStyle = '#ffffff';
        c.fillRect(0, 0, t.largeur, t.hauteur);
        c.drawImage(img, 0, 0, t.largeur, t.hauteur);
        URL.revokeObjectURL(source);
        toile.toBlob(function (blob) {
          if (!blob) { reject(new Error(T.MESSAGE_IMAGE)); return; }
          var lecteur = new FileReader();
          lecteur.onload = function () {
            resolve({ base64: String(lecteur.result).replace(/^data:[^,]*;base64,/, ''), url: URL.createObjectURL(blob) });
          };
          lecteur.onerror = function () { reject(new Error(T.MESSAGE_IMAGE)); };
          lecteur.readAsDataURL(blob);
        }, 'image/jpeg', T.QUALITE_JPEG);
      };
      img.onerror = function () { URL.revokeObjectURL(source); reject(new Error(T.MESSAGE_IMAGE)); };
      img.src = source;
    });
  },

  // Toute image (collée, choisie, glissée, ou reprise par « Modifier ») passe par l'éditeur ;
  // seule l'image validée est envoyée. « Abandonner » ne change rien à la capture déjà déposée.
  _deposer: function (attId, blocId, fichier) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var cle = attId + '/' + blocId;
    if (T._envoisCapture[cle] || !D._active(D._copie) || D._renduEnCours) return;
    if (!fichier || !/^image\/(png|jpeg|webp|gif|bmp)$/.test(fichier.type)) { T._etatCapture(attId, blocId, T.MESSAGE_IMAGE, 'erreur'); return; }
    if (typeof DevoirEditeurCapture === 'undefined') { T._envoyerCapture(attId, blocId, fichier); return; }
    DevoirEditeurCapture.ouvrir(fichier).then(function (image) {
      if (!image) return;
      T._edites[cle] = image;
      T._envoyerCapture(attId, blocId, image);
    }).catch(function () { T._etatCapture(attId, blocId, T.MESSAGE_IMAGE, 'erreur'); });
  },

  _envoyerCapture: function (attId, blocId, fichier) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var cle = attId + '/' + blocId;
    var copieId = D._copieId;
    if (T._envoisCapture[cle] || !D._active(D._copie) || D._renduEnCours) return;
    T._envoisCapture[cle] = true;
    T._majRendre();
    T._etatCapture(attId, blocId, 'Préparation de l\'image…');
    var apercu = null;
    T._versJpeg(fichier).then(function (r) {
      apercu = r.url;
      T._etatCapture(attId, blocId, 'Envoi de la capture…');
      return DevoirFirebase.appeler('uploadCapture', { copie_id: copieId, attribution_id: attId, bloc_id: blocId, type_mime: 'image/jpeg', base64: r.base64 });
    }).then(function (res) {
      delete T._envoisCapture[cle];
      delete T._capturesEchouees[copieId + '|' + cle];
      T._majRendre();
      if (T._apercus[cle]) URL.revokeObjectURL(T._apercus[cle]);
      T._apercus[cle] = apercu;
      // Le serveur a déjà enregistré le chemin : le brouillon le reflète sans être « à envoyer ».
      if (!D._brouillons[attId]) D._brouillons[attId] = {};
      D._brouillons[attId][blocId] = res.chemin;
      T._majCapture(attId, blocId, true);
      T._majSommaire();
    }).catch(function (err) {
      delete T._envoisCapture[cle];
      T._capturesEchouees[copieId + '|' + cle] = true;
      T._majRendre();
      if (apercu) URL.revokeObjectURL(apercu);
      var code = (err && err.code) || '';
      var message = /invalid-argument|failed-precondition|permission-denied|not-found/.test(code) || (err && err.message === T.MESSAGE_IMAGE)
        ? err.message : T.MESSAGE_RESEAU;
      T._majCapture(attId, blocId);
      T._etatCapture(attId, blocId, message, 'erreur');
    });
  },

  _capture: function (attId, blocId) {
    return document.querySelector('.dv-td-enonce[data-att="' + attId + '"] .dv-td-capture[data-bloc="' + blocId + '"]');
  },

  _etatCapture: function (attId, blocId, texte, genre) {
    var el = DevoirEleveTd._capture(attId, blocId);
    var etat = el && el.querySelector('.dv-td-capture-etat');
    if (!etat) return;
    etat.textContent = texte || '';
    etat.className = 'dv-td-capture-etat' + (genre ? ' dv-td-capture-etat--' + genre : '');
  },

  // Chemin enregistré (copie reçue du serveur, sinon brouillon) → « Capture déposée », aperçu
  // local s'il vient de ce poste, sinon relu dans Storage (lecture réservée à son auteur).
  _majCapture: function (attId, blocId, force) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var cle = attId + '/' + blocId;
    var el = T._capture(attId, blocId);
    if (!el || (T._envoisCapture[cle] && !force)) return;
    var serveur = (((D._copie || {}).reponses || {})[attId] || {}).blocs || {};
    var chemin = serveur[blocId] || (D._brouillons[attId] || {})[blocId] || '';
    var img = el.querySelector('.dv-td-capture-apercu');
    el.classList.toggle('dv-td-capture--deposee', !!chemin);
    el.querySelector('.dv-td-capture-btn-texte').textContent = chemin ? 'Remplacer' : 'Choisir un fichier';
    // « Modifier » reprend l'image validée sur ce poste (une image relue dans le stockage ne peut
    // pas être retouchée dans le navigateur : on la remplace).
    el.querySelector('.dv-td-capture-modifier').hidden = !(chemin && T._edites[cle]);
    if (!chemin) { T._etatCapture(attId, blocId, 'Aucune capture pour le moment.'); return; }
    T._etatCapture(attId, blocId, 'Capture déposée', 'ok');
    if (T._apercus[cle]) {
      if (img.getAttribute('src') !== T._apercus[cle]) img.setAttribute('src', T._apercus[cle]);
      img.hidden = false;
    } else if (img.getAttribute('data-chemin') !== chemin) {
      img.setAttribute('data-chemin', chemin);
      // SDK Storage chargé à la première capture à relire (DevoirFirebase.stockage, 2026-12-31) :
      // l'étudiant en évaluation ne le télécharge plus.
      DevoirFirebase.stockage().then(function (st) { return st.ref(chemin).getDownloadURL(); }).then(function (url) {
        if (T._apercus[cle]) return;   // une nouvelle image a été déposée entre-temps
        img.setAttribute('src', url);
        img.hidden = false;
      }).catch(function () { /* aperçu indisponible (réseau, SDK Storage) : la capture reste bien déposée */ });
    }
  },

  _etatPartie: function (att) {
    var valeurs = DevoirEleve._brouillons[att.id] || {};
    var blocs = att.blocs || [];
    var remplis = blocs.filter(function (b) { return String(valeurs[b.id] || '').trim(); }).length;
    if (blocs.length && remplis === blocs.length) return 'rempli';
    return remplis ? 'partiel' : 'vide';
  },

  _majSommaire: function () {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    if (!D._copie) return;
    D._exercicesVisibles(D._copie).forEach(function (a) {
      var b = document.querySelector('.dv-td-partie[data-att="' + a.id + '"]');
      if (!b) return;
      var etat = T._etatPartie(a);
      b.classList.toggle('active', a.id === D._courant);
      if (a.id === D._courant) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.classList.toggle('dv-td-partie--partiel', etat === 'partiel');
      b.classList.toggle('dv-td-partie--rempli', etat === 'rempli');
      b.querySelector('.dv-td-partie-etat').textContent = etat === 'rempli' ? 'remplie' : (etat === 'partiel' ? 'commencée' : '');
    });
  },

  afficherPartie: function (attId) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    if (!attId || attId === D._courant) return;
    var quitte = D._courant;
    D._courant = attId;
    Array.prototype.forEach.call(document.querySelectorAll('.dv-td-enonce'), function (s) { s.hidden = s.getAttribute('data-att') !== attId; });
    T._majSommaire();
    var section = document.querySelector('.dv-td-enonce[data-att="' + attId + '"]');
    if (section) section.scrollIntoView({ block: 'start' });
    // Enregistre la partie quittée et signale au serveur la partie affichée.
    D._envoyer(quitte, true);
  },

  // Nouvel état de la copie, composition déjà à l'écran : message, captures, sommaire.
  majCopie: function (copie) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var zone = document.getElementById('dv-td-message');
    if (zone) {
      var texte = copie.message && copie.message.texte ? copie.message.texte : '';
      if (zone.getAttribute('data-texte') !== texte) {
        zone.setAttribute('data-texte', texte);
        zone.innerHTML = texte ? '<div class="de-message" role="alert">' + D._esc(texte) + '</div>' : '';
      }
    }
    D._exercicesVisibles(copie).forEach(function (a) {
      (a.blocs || []).forEach(function (b) { if (b.type === 'capture') T._majCapture(a.id, b.id); });
    });
    T._majSommaire();
  },

  // Rendu refusé (horloge du poste en avance) : la composition reprend, sans être reconstruite.
  reactiver: function () {
    Array.prototype.forEach.call(DevoirEleve._racine.querySelectorAll('.dv-td-champ, .de-btn'), function (x) { x.disabled = false; });
    if (window.DevoirEditeurEquation) DevoirEditeurEquation.figer(DevoirEleve._racine, false);
    DevoirEleveTd._majRendre();
    DevoirEleve._bandeau('');
  },

  // ── « Mes corrections » pendant le TD (spec 2026-12-15-surligneur-suivi-antitriche §4) ──────────
  // Décision de Dylan : pendant un TD, l'étudiant peut relire les corrections déjà publiées de ses
  // TD précédents. La composition est seulement MASQUÉE, jamais reconstruite : saisie, captures,
  // partie affichée, brouillon pas encore envoyé et historique d'annulation restent tels quels ; le
  // minuteur continue dans l'en-tête et l'état de la copie continue d'arriver (majCopie). Aucun
  // anti-triche en TD : rien n'est signalé ni compté. Jamais en évaluation : le bouton n'existe que
  // dans l'écran du TD, et listTdFeedback (functions/src/retour.ts) refuse toute autre copie.
  correctionsOuvertes: function () {
    var p = document.getElementById('dv-td-corrections');
    return !!p && !p.hidden;
  },

  basculerCorrections: function () {
    var T = DevoirEleveTd;
    if (T.correctionsOuvertes()) T.fermerCorrections(); else T.ouvrirCorrections();
  },

  _majBoutonCorrections: function (ouvert) {
    var b = document.getElementById('dv-td-mes-corrections');
    if (!b) return;
    b.textContent = ouvert ? 'Revenir à mon TD' : 'Mes corrections';
    b.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
    b.classList.toggle('de-btn--secondaire', !ouvert);
  },

  ouvrirCorrections: function () {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var panneau = document.getElementById('dv-td-corrections');
    var cadre = document.getElementById('dv-td-composition');
    if (!panneau || !cadre || T.correctionsOuvertes()) return;
    T._corrDefilement = window.pageYOffset || 0;
    // Ce qui vient d'être tapé part tout de suite, comme en quittant une case.
    if (D._courant) D._envoyer(D._courant);
    cadre.hidden = true;
    panneau.hidden = false;
    document.body.classList.add('dv-td-corrections-ouvert');
    T._majBoutonCorrections(true);
    T._chargerCorrections();
  },

  fermerCorrections: function () {
    var T = DevoirEleveTd;
    var panneau = document.getElementById('dv-td-corrections');
    var cadre = document.getElementById('dv-td-composition');
    T._corrJeton++;   // une liste encore en route n'est plus affichée
    document.body.classList.remove('dv-td-corrections-ouvert');
    if (!panneau || !cadre) return;
    panneau.hidden = true;
    panneau.innerHTML = '';
    cadre.hidden = false;
    T._majBoutonCorrections(false);
    window.scrollTo(0, T._corrDefilement || 0);
    var b = document.getElementById('dv-td-mes-corrections');
    if (b) { try { b.focus({ preventScroll: true }); } catch (err) { b.focus(); } }
  },

  // Bandeau du panneau : rappel que le TD continue, « Revenir à mon TD » toujours à portée.
  _htmlBarreCorrections: function () {
    return '<div class="dv-td-mescorr-barre">' +
        '<div class="dv-td-mescorr-intro">' +
          '<h1 class="de-h2" id="dv-td-mescorr-titre">Mes corrections</h1>' +
          '<p class="de-info">Votre TD continue pendant ce temps : le minuteur tourne toujours, et tout ce que vous avez saisi vous attend.</p>' +
        '</div>' +
        '<button type="button" class="de-btn dv-td-mescorr-revenir" id="dv-td-revenir">Revenir à mon TD</button>' +
      '</div>' +
      '<div class="dv-td-mescorr-corps" id="dv-td-mescorr-corps" aria-live="polite"></div>';
  },

  _brancherRevenir: function (racine) {
    Array.prototype.forEach.call(racine.querySelectorAll('.dv-td-mescorr-revenir'), function (b) {
      b.addEventListener('click', DevoirEleveTd.fermerCorrections);
    });
  },

  _chargerCorrections: function () {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var panneau = document.getElementById('dv-td-corrections');
    if (!panneau) return;
    panneau.innerHTML = T._htmlBarreCorrections();
    T._brancherRevenir(panneau);
    document.getElementById('dv-td-mescorr-corps').innerHTML = '<p class="de-info">Chargement de vos corrections…</p>';
    window.scrollTo(0, 0);
    var jeton = ++T._corrJeton;
    var copieId = D._copieId;
    DevoirFirebase.appeler('listTdFeedback', { copie_id: copieId }).then(function (r) {
      if (jeton !== T._corrJeton || !T.correctionsOuvertes() || D._copieId !== copieId) return;
      if (typeof r.maintenant === 'number') D._caler(r.maintenant);
      T._corrections = Array.isArray(r.corrections) ? r.corrections : [];
      T._afficherListeCorrections();
    }).catch(function (err) {
      if (jeton !== T._corrJeton || !T.correctionsOuvertes()) return;
      var corps = document.getElementById('dv-td-mescorr-corps');
      if (!corps) return;
      corps.innerHTML = '<p class="de-erreur" role="alert" id="dv-td-mescorr-erreur">' + D._esc(D._messageErreur(err)) + '</p>' +
        '<div class="de-actions"><button type="button" class="de-btn de-btn--secondaire" id="dv-td-mescorr-reessayer">Réessayer</button></div>';
      document.getElementById('dv-td-mescorr-reessayer').addEventListener('click', T._chargerCorrections);
    });
  },

  // « Publiée le 12 décembre 2026 » (heure du poste : seule la date compte ici).
  _datePublication: function (ms) {
    if (typeof ms !== 'number' || !ms) return '';
    try {
      return 'Publiée le ' + new Date(ms).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (err) { return ''; }
  },

  _noteCorrection: function (c) {
    return typeof c.note === 'number' ? DevoirEleveTd._fr(c.note) + ' / ' + (c.note_sur || 20) : '';
  },

  _afficherListeCorrections: function () {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var e = D._esc;
    var corps = document.getElementById('dv-td-mescorr-corps');
    if (!corps) return;
    var liste = T._corrections;
    corps.innerHTML = liste.length
      ? '<ul class="dv-td-mescorr-liste" aria-labelledby="dv-td-mescorr-titre">' + liste.map(function (c) {
          return '<li><button type="button" class="dv-td-mescorr-item" data-copie="' + e(c.copie_id) + '">' +
            '<span class="dv-td-mescorr-item-texte"><strong class="dv-td-mescorr-item-titre">' + e(c.titre || 'TD') + '</strong>' +
            '<span class="dv-td-mescorr-date">' + e(T._datePublication(c.publie_a)) + '</span></span>' +
            '<span class="dv-td-mescorr-note">' + e(T._noteCorrection(c)) + '</span>' +
            '<span class="dv-td-mescorr-voir" aria-hidden="true">Lire →</span>' +
          '</button></li>';
        }).join('') + '</ul>'
      : '<p class="de-info" id="dv-td-mescorr-vide">Aucune correction publiée pour le moment. Dès que votre enseignant publiera la correction d\'un TD, vous la retrouverez ici.</p>';
    Array.prototype.forEach.call(corps.querySelectorAll('.dv-td-mescorr-item'), function (b) {
      b.addEventListener('click', function () { T._afficherCorrection(b.getAttribute('data-copie')); });
    });
  },

  // Une correction : même rendu que l'écran du retour (note, parties, commentaires, erreurs), équations
  // rendues par KaTeX, puis le corrigé PDF si ce poste peut le lire.
  _afficherCorrection: function (copieId) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var e = D._esc;
    var corps = document.getElementById('dv-td-mescorr-corps');
    var c = T._corrections.find(function (x) { return x.copie_id === copieId; });
    if (!corps || !c) return T._afficherListeCorrections();
    corps.innerHTML =
      '<button type="button" class="de-lien dv-td-mescorr-retour-liste" id="dv-td-mescorr-liste">← Toutes mes corrections</button>' +
      '<article class="dv-td-retour dv-td-mescorr-detail" id="dv-td-mescorr-detail" data-copie="' + e(c.copie_id) + '">' +
        '<h2 class="de-titre">' + e(c.titre || 'TD') + '</h2>' +
        (c.publie_a ? '<p class="de-info">' + e(T._datePublication(c.publie_a)) + '</p>' : '') +
        (typeof c.note === 'number'
          ? '<p class="dv-td-retour-note" id="dv-td-mescorr-note" aria-label="Note du TD"><strong>' + e(T._fr(c.note)) + '</strong><span> / ' + e(c.note_sur || 20) + '</span></p>'
          : '') +
        T._htmlRetourCorps(c, 'dv-td-mescorr') +
        '<section class="dv-td-retour-bloc">' +
          '<h2 class="de-h2">Corrigé du TD</h2>' +
          (c.corrige_ici
            ? '<div class="de-actions" id="dv-td-mescorr-corrige"><span class="de-info">Préparation du corrigé…</span></div>'
            : '<p class="de-info" id="dv-td-mescorr-corrige-ailleurs">Le corrigé PDF de ce TD se télécharge sur le poste où vous l\'avez composé. Vous pouvez aussi le demander à votre enseignant.</p>') +
        '</section>' +
      '</article>' +
      '<div class="de-actions"><button type="button" class="de-btn dv-td-mescorr-revenir">Revenir à mon TD</button></div>';
    document.getElementById('dv-td-mescorr-liste').addEventListener('click', function () {
      T._afficherListeCorrections();
      window.scrollTo(0, 0);
    });
    T._brancherRevenir(corps);
    T._katexDans(corps);
    if (c.corrige_ici) T._lienCorrige(c.td_id, 'dv-td-mescorr-corrige');
    window.scrollTo(0, 0);
  },

  // KaTeX limité au panneau : le sujet du TD, déjà rendu, n'est pas repris.
  // Un commentaire mal formé reste lisible en texte (DevoirOutils.rendreMaths n'échoue jamais).
  _katexDans: function (el) {
    DevoirOutils.rendreMaths(el);
  },

  // Écran final : confirmation seule, aucune note, tant que le retour n'est pas publié.
  ecranFin: function (copie) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var e = D._esc;
    var contexte = copie.td_contexte || {};
    // Copie rendue (ou temps écoulé) pendant une retouche : l'éditeur se ferme sans rien envoyer.
    if (typeof DevoirEditeurCapture !== 'undefined') DevoirEditeurCapture.fermer(null);
    // Rendu (ou temps écoulé) pendant la lecture de « Mes corrections » : le panneau part avec l'écran.
    document.body.classList.remove('dv-td-corrections-ouvert');
    if (copie.retour) return T.ecranRetour(copie);
    T._oublierCopie();
    // « Avec tout ce que vous aviez saisi » seulement si le serveur a toute la saisie ; sinon la
    // saisie reste gardée sur ce poste et l'étudiant est invité à prévenir (DevoirEleve._rendre).
    var incomplete = D._saisieIncomplete();
    // Capture encore en route après l'attente du rendu, ou dont le dernier dépôt a échoué.
    var prefixe = D._copieId + '|';
    var capturePerdue = T.envoisEnCours() || Object.keys(T._capturesEchouees).some(function (k) { return k.indexOf(prefixe) === 0; });
    D._racine.innerHTML =
      '<main class="de-centre"><div class="de-carte">' +
        '<h1 class="de-titre">TD — ' + e(contexte.titre || copie.titre || '') + '</h1>' +
        (copie.statut === 'rendue_auto' ? '<p class="de-info">Le temps est écoulé : votre TD a été rendu automatiquement' + (incomplete || capturePerdue ? '.' : ', avec tout ce que vous aviez saisi.') + '</p>' : '') +
        (incomplete ? '<p class="de-info" role="alert">' + e(D.MESSAGE_SAISIE_PERDUE) + '</p>' : '') +
        (capturePerdue ? '<p class="de-info" role="alert">Une capture n\'a pas pu être envoyée : prévenez votre enseignant.</p>' : '') +
        '<p class="de-info" id="dv-td-fin">TD rendu. Votre enseignant vous enverra la correction.</p>' +
        '<p class="de-nom-final">' + e(copie.nom) + '</p>' +
        '<button class="de-btn de-btn--secondaire" id="dv-td-retour-liste">Retour à la liste des TD</button>' +
      '</div></main>';
    document.getElementById('dv-td-retour-liste').addEventListener('click', T._retourListe);
  },

  // Poste partagé : la copie n'est gardée en mémoire sur le poste que tant qu'elle est en cours.
  // Écran de fin et écran du retour l'effacent ; un rafraîchissement ramène au premier écran, et
  // un retour se reconsulte par le code et le nom (« Voir la correction »).
  _oublierCopie: function () {
    var D = DevoirEleve;
    D._memoire(D.CLE, null);
    if (D._copieId) D._memoire(D.CLE_VIE + D._copieId, null);
  },

  // « Retour à la liste » : la liste des TD du même étudiant (code et nom gardés, demande de
  // Dylan du 2026-11-30 : chacun a son poste). « Ce n'est pas mon nom » reste sur la liste.
  _retourListe: function () {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    T._oublierCopie();
    document.body.classList.remove('dv-td-corrections-ouvert');
    if (window.DevoirEleveRang) DevoirEleveRang.arreter();
    D._arreter();
    D._copie = null;
    D._copieId = null;
    D._courant = null;
    T._chargerListe();
  },

  // 14.5 → « 14,5 » (virgule française) ; valeur absente : « 0 ».
  _fr: function (n) { return DevoirOutils.fr(Number(n) || 0); },

  CHEMIN_CORRIGE: function (tdId) { return 'devoir_td_corriges/' + tdId + '/corrige.pdf'; },
  MESSAGE_CORRIGE_INDISPONIBLE: 'Le corrigé n\'est pas encore disponible. Réessayez un peu plus tard, ou demandez-le à votre enseignant.',

  // Retour publié par l'enseignant : note sur 20, une carte par partie (points, commentaire),
  // erreurs relevées, et le corrigé PDF (lecture ouverte par le serveur à ce poste).
  // Cœur du retour publié, commun à l'écran du retour et à « Mes corrections » : une carte par
  // partie (points, commentaire), puis les erreurs relevées. prefixe : identifiants uniques.
  _htmlRetourCorps: function (r, prefixe) {
    var T = DevoirEleveTd;
    var e = DevoirEleve._esc;
    var parties = Array.isArray(r.parties) ? r.parties : [];
    var erreurs = Array.isArray(r.erreurs) ? r.erreurs : [];
    var cartes = parties.map(function (p) {
      return '<section class="dv-td-retour-partie">' +
        '<div class="dv-td-retour-partie-tete">' +
          '<h2 class="de-h2 dv-td-retour-partie-titre">' + e(p.titre) + (p.bonus ? ' <span class="dv-td-bonus">bonus</span>' : '') + '</h2>' +
          '<span class="dv-td-retour-points">' + e(T._fr(p.points)) + ' / ' + e(T._fr(p.max)) + '</span>' +
        '</div>' +
        (p.commentaire ? '<p class="dv-td-retour-commentaire">' + e(p.commentaire) + '</p>' : '') +
      '</section>';
    }).join('');
    var blocErreurs = erreurs.length
      ? '<ul class="dv-td-retour-erreurs">' + erreurs.map(function (x) {
          return '<li><strong>' + e(x.etiquette) + '</strong>' + (x.description ? ' — ' + e(x.description) : '') + '</li>';
        }).join('') + '</ul>'
      : '<p class="de-info">Aucune erreur particulière n\'a été relevée dans votre copie.</p>';
    return cartes +
      '<section class="dv-td-retour-bloc" aria-labelledby="' + prefixe + '-erreurs-titre">' +
        '<h2 class="de-h2" id="' + prefixe + '-erreurs-titre">Erreurs relevées</h2>' + blocErreurs +
      '</section>';
  },

  ecranRetour: function (copie) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var e = D._esc;
    var r = copie.retour || {};
    var contexte = copie.td_contexte || {};
    T._oublierCopie();
    document.body.classList.remove('dv-td-corrections-ouvert');
    D._racine.innerHTML =
      '<main class="de-centre dv-td-retour-page"><div class="de-carte de-carte--large dv-td-retour" id="dv-td-retour">' +
        '<h1 class="de-titre">TD — ' + e(contexte.titre || copie.titre || '') + '</h1>' +
        '<p class="de-nom-final">' + e(copie.nom) + '</p>' +
        '<p class="dv-td-retour-note" id="dv-td-retour-note" aria-label="Note du TD"><strong>' + e(T._fr(r.note)) + '</strong><span> / ' + e(r.note_sur || 20) + '</span></p>' +
        '<p class="de-info">Voici le retour de votre enseignant. Prenez le temps de relire chaque partie : les commentaires vous montrent ce qui est réussi et ce qui peut encore progresser.</p>' +
        T._htmlRetourCorps(r, 'dv-td-retour') +
        '<section class="dv-td-retour-bloc">' +
          '<h2 class="de-h2">Corrigé du TD</h2>' +
          '<p class="de-info">Comparez votre démarche à celle du corrigé, partie par partie.</p>' +
          '<div class="de-actions" id="dv-td-corrige"><span class="de-info">Préparation du corrigé…</span></div>' +
        '</section>' +
        '<button class="de-btn de-btn--secondaire" id="dv-td-retour-liste">Retour à la liste des TD</button>' +
      '</div></main>';
    D._katex();   // formules éventuelles des commentaires
    document.getElementById('dv-td-retour-liste').addEventListener('click', T._retourListe);
    T._lienCorrige(r.td_id || copie.td_id);
  },

  // Adresse du PDF demandée dès l'affichage : le bouton devient un lien direct (pas de fenêtre
  // bloquée par le navigateur). Échec (accès pas encore ouvert, réseau) : un message apaisant.
  // zoneId : « dv-td-corrige » (écran du retour, par défaut) ou la zone d'une correction de
  // « Mes corrections » ; lien et message d'échec prennent un identifiant dérivé.
  _lienCorrige: function (tdId, zoneId) {
    var T = DevoirEleveTd;
    var zid = zoneId || 'dv-td-corrige';
    var idLien = zoneId ? zid + '-lien' : 'dv-td-telecharger';
    var echec = function () {
      var z = document.getElementById(zid);
      if (z) z.innerHTML = '<p class="de-info" id="' + zid + '-indisponible">' + DevoirEleve._esc(T.MESSAGE_CORRIGE_INDISPONIBLE) + '</p>';
    };
    if (!document.getElementById(zid)) return;
    if (!tdId) return echec();
    // SDK Storage chargé à la demande (DevoirFirebase.stockage) ; son absence vaut un corrigé indisponible.
    DevoirFirebase.stockage().then(function (st) { return st.ref(T.CHEMIN_CORRIGE(tdId)).getDownloadURL(); }).then(function (url) {
      var z = document.getElementById(zid);
      if (!z) return;
      z.innerHTML = '<a class="de-btn" id="' + idLien + '" target="_blank" rel="noopener" download="corrige.pdf">Télécharger le corrigé</a>';
      z.querySelector('a').setAttribute('href', url);
    }).catch(echec);
  }
};

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirEleveTd;
