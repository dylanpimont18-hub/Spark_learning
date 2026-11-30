// Auto-évaluations côté étudiant (page devoir.html, dans l'espace TD : code de classe, puis nom).
// Sous la liste des TD : les auto-évaluations ouvertes de la classe (et fermées où l'étudiant a une
// note validée), chacune avec ses deux essais au plus. Démarrage par l'étudiant (startAutoevalCopy,
// functions/src/autoeval.ts) après un écran de confirmation ; la composition se fait dans l'écran de
// copie des évaluations (DevoirEleve), sans anti-triche ; le minuteur est celui de la copie.
// La note n'apparaît qu'une fois validée par l'enseignant : le serveur écrit alors le champ
// « retour » de la copie (note, commentaire et axes de progression par exercice ; jamais le corrigé).
// Fonctions pures exportées pour les tests Node (scripts/test-devoir-td.js).
var DevoirEleveAuto = {
  _ligne: null,          // ligne de la liste d'où la copie affichée a été ouverte (note retenue)

  // ── Fonctions pures ──────────────────────────────────────────────────────────
  // Texte de l'état d'un essai, tel que l'étudiant le lit dans la liste.
  libelleEssai: function (essai, maintenant, duree) {
    if (essai.etat === 'en_cours') {
      var reste = typeof essai.fin === 'number' ? Math.max(0, Math.round((essai.fin - maintenant) / 60000)) : null;
      return 'en cours' + (reste === null ? '' : ' · il reste environ ' + duree(reste));
    }
    if (essai.etat === 'rendu') return 'rendu, en cours de correction';
    if (essai.etat === 'corrige') return typeof essai.note === 'number' ? 'noté · ' + DevoirEleveAuto.fr(essai.note) + ' / 20' : 'noté';
    return 'à faire';
  },

  // Bouton principal d'une ligne : { classe, texte } ou null (rien à faire pour le moment).
  action: function (ligne) {
    if (ligne.action === 'commencer') return { classe: 'dv-auto-commencer', texte: 'Commencer' };
    if (ligne.action === 'retenter') return { classe: 'dv-auto-retenter', texte: 'Retenter (dernier essai)' };
    if (ligne.action === 'reprendre') {
      var e = (ligne.essais || []).find(function (x) { return x.etat === 'en_cours'; });
      if (e && (e.sur_ce_poste || e.libre)) return { classe: 'dv-auto-reprendre', texte: 'Reprendre' };
    }
    return null;
  },

  // 14.5 → « 14,5 » (virgule française).
  fr: function (n) {
    var x = Math.round((Number(n) || 0) * 100) / 100;
    return String(x).replace('.', ',');
  },

  // ── Liste (sous celle des TD) ────────────────────────────────────────────────
  htmlListe: function (autoevals) {
    var A = DevoirEleveAuto;
    var D = DevoirEleve;
    var e = D._esc;
    if (!autoevals || !autoevals.length) return '';
    return '<section class="dv-auto" aria-labelledby="dv-auto-titre">' +
      '<h2 class="de-h2" id="dv-auto-titre">Auto-évaluations</h2>' +
      '<p class="de-info">Une courte évaluation pour vérifier vos acquis, quand vous le souhaitez. Deux essais au total : la meilleure note est retenue.</p>' +
      '<ul class="dv-auto-liste">' + autoevals.map(function (l) {
        var n = l.exercices_par_etudiant || 1;
        var essais = (l.essais || []).map(function (x) {
          var retenue = l.retenue === x.tentative && (l.essais || []).filter(function (y) { return y.etat === 'corrige'; }).length > 1;
          var voir = '';
          if (x.etat === 'corrige' && (x.sur_ce_poste || x.libre)) {
            voir = '<button class="de-btn de-btn--secondaire dv-auto-voir" data-session="' + e(l.session_id) + '" data-tentative="' + e(x.tentative) + '">Voir ma correction</button>';
          } else if (x.etat === 'corrige') {
            voir = '<span class="dv-auto-ailleurs">Correction consultable sur le poste où vous avez composé : sinon, demandez à votre enseignant</span>';
          } else if (x.etat === 'en_cours' && !x.sur_ce_poste && !x.libre) {
            voir = '<span class="dv-auto-ailleurs">En cours sur un autre poste : demandez à votre enseignant</span>';
          }
          return '<li class="dv-auto-essai" data-tentative="' + e(x.tentative) + '">' +
            '<span class="dv-auto-essai-texte">Essai ' + e(x.tentative) + ' : <span class="dv-auto-ligne-meta dv-auto-etat--' + e(x.etat) + '">' + e(A.libelleEssai(x, D._maintenant(), DevoirEleveTd._duree)) + '</span>' +
            (retenue ? ' <span class="dv-auto-retenue">note retenue</span>' : '') + '</span>' + voir + '</li>';
        }).join('');
        var act = A.action(l);
        return '<li class="dv-auto-ligne" data-session="' + e(l.session_id) + '">' +
          '<div class="dv-auto-ligne-texte"><strong class="dv-auto-ligne-titre">' + e(l.titre) + '</strong>' +
            '<span class="dv-auto-ligne-meta">' + n + ' exercice' + (n > 1 ? 's' : '') + ' · ' + e(DevoirEleveTd._duree(l.duree_minutes)) +
              (l.statut !== 'ouverte' ? ' · fermée' : '') + '</span>' +
            '<ul class="dv-auto-essais">' + essais + '</ul></div>' +
          (act ? '<button class="de-btn ' + act.classe + '" data-session="' + e(l.session_id) + '">' + e(act.texte) + '</button>' : '') +
        '</li>';
      }).join('') + '</ul>' +
    '</section>';
  },

  // Boutons de la liste (après DevoirEleveTd.ecranListe).
  brancher: function (autoevals) {
    var A = DevoirEleveAuto;
    var racine = DevoirEleve._racine;
    var trouver = function (b) { return (autoevals || []).find(function (x) { return x.session_id === b.getAttribute('data-session'); }); };
    Array.prototype.forEach.call(racine.querySelectorAll('.dv-auto-commencer, .dv-auto-retenter'), function (b) {
      b.addEventListener('click', function () { var l = trouver(b); if (l) A.ecranDemarrage(l); });
    });
    Array.prototype.forEach.call(racine.querySelectorAll('.dv-auto-reprendre'), function (b) {
      b.addEventListener('click', function () { var l = trouver(b); if (l) A._demarrer(l, b); });
    });
    Array.prototype.forEach.call(racine.querySelectorAll('.dv-auto-voir'), function (b) {
      b.addEventListener('click', function () { var l = trouver(b); if (l) A._voir(l, Number(b.getAttribute('data-tentative')), b); });
    });
  },

  // ── Démarrage ────────────────────────────────────────────────────────────────
  ecranDemarrage: function (ligne) {
    var D = DevoirEleve;
    var A = DevoirEleveAuto;
    var e = D._esc;
    var n = ligne.exercices_par_etudiant || 1;
    var second = ligne.action === 'retenter';
    D._racine.innerHTML =
      '<main class="de-centre"><div class="de-carte">' +
        '<h1 class="de-titre">' + e(ligne.titre) + '</h1>' +
        (second ? '<p class="de-info dv-auto-second"><strong>Dernier essai.</strong> Vous aurez d\'autres exercices, ou d\'autres valeurs : c\'est l\'occasion de montrer vos progrès.</p>' : '') +
        '<p class="de-info" id="dv-auto-annonce">' + n + ' exercice' + (n > 1 ? 's' : '') + ' · ' + e(DevoirEleveTd._duree(ligne.duree_minutes)) +
          '. Une fois commencé, le temps tourne même si vous fermez la page.</p>' +
        '<p class="de-info">Deux essais au total : la meilleure note est retenue. Votre note apparaîtra ici quand votre enseignant l\'aura validée.</p>' +
        '<p class="de-info">Vos réponses sont enregistrées automatiquement. Vous pourrez rendre avant la fin.</p>' +
        '<div class="de-actions"><button class="de-btn" id="dv-auto-confirmer">Commencer maintenant</button>' +
        '<button class="de-btn de-btn--secondaire" id="dv-auto-retour">Revenir à la liste</button></div>' +
        '<p class="de-erreur" id="dv-auto-erreur" role="alert"></p>' +
      '</div></main>';
    document.getElementById('dv-auto-retour').addEventListener('click', function () { DevoirEleveTd._chargerListe(); });
    document.getElementById('dv-auto-confirmer').addEventListener('click', function () { A._demarrer(ligne, document.getElementById('dv-auto-confirmer')); });
    document.getElementById('dv-auto-confirmer').focus();
  },

  // « Commencer », « Retenter » ou « Reprendre » : le serveur crée l'essai suivant ou renvoie l'essai en cours.
  _demarrer: function (ligne, bouton) {
    var D = DevoirEleve;
    var A = DevoirEleveAuto;
    var T = DevoirEleveTd;
    if (bouton) bouton.disabled = true;
    DevoirFirebase.appeler('startAutoevalCopy', { session_id: ligne.session_id, etudiant_id: T._etudiant.id }).then(function (r) {
      D._caler(r.maintenant);
      A._ouvrir(r.copie_id, ligne);
    }).catch(function (err) {
      if (bouton) bouton.disabled = false;
      var zone = document.getElementById('dv-auto-erreur');
      if (zone) zone.textContent = D._messageErreur(err);
      else T.ecranListe(T._tds || [], D._messageErreur(err));
    });
  },

  // « Voir ma correction » : copie de ce poste ouverte telle quelle ; nom libéré par l'enseignant :
  // la copie est d'abord rattachée à ce poste (startAutoevalCopy avec le numéro de l'essai).
  _voir: function (ligne, tentative, bouton) {
    var D = DevoirEleve;
    var A = DevoirEleveAuto;
    var T = DevoirEleveTd;
    var essai = (ligne.essais || []).find(function (x) { return x.tentative === tentative; });
    if (!essai) return;
    if (essai.sur_ce_poste) { A._ouvrir(essai.copie_id, ligne); return; }
    if (bouton) bouton.disabled = true;
    DevoirFirebase.appeler('startAutoevalCopy', { session_id: ligne.session_id, etudiant_id: T._etudiant.id, tentative: tentative }).then(function (r) {
      D._caler(r.maintenant);
      A._ouvrir(r.copie_id, ligne);
    }).catch(function (err) { T.ecranListe(T._tds || [], D._messageErreur(err)); });
  },

  _ouvrir: function (copieId, ligne) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    DevoirEleveAuto._ligne = ligne || null;
    D._memoire(D.CLE, { type: 'autoeval', code_td: T._code, etudiant_id: T._etudiant ? T._etudiant.id : '', nom: T._etudiant ? T._etudiant.nom : '', copie_id: copieId });
    D._ecranMessage('Ouverture de l\'auto-évaluation…');
    D._ouvrirCopie(copieId);
  },

  // ── Fin et retour ────────────────────────────────────────────────────────────
  // Copie rendue : confirmation seule tant que la note n'est pas validée ; ensuite, le retour.
  ecranFin: function (copie) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var e = D._esc;
    T._oublierCopie();
    if (copie.retour) return DevoirEleveAuto.ecranRetour(copie);
    D._racine.innerHTML =
      '<main class="de-centre"><div class="de-carte">' +
        '<h1 class="de-titre">Copie rendue</h1>' +
        (copie.statut === 'rendue_auto' ? '<p class="de-info">Le temps est écoulé : votre copie a été rendue automatiquement, avec tout ce que vous aviez saisi.</p>' : '') +
        '<p class="de-info" id="dv-auto-fin">Votre note apparaîtra dans l\'espace TD quand votre enseignant l\'aura validée.</p>' +
        '<p class="de-nom-final">' + e(copie.nom) + '</p>' +
        '<button class="de-btn de-btn--secondaire" id="dv-auto-retour-liste">Retour à la liste</button>' +
      '</div></main>';
    document.getElementById('dv-auto-retour-liste').addEventListener('click', T._retourListe);
  },

  // Note sur 20, puis par exercice : titre, points, commentaire, axes de progression. Rien du
  // corrigé ni du barème (le serveur ne les écrit jamais dans la copie).
  ecranRetour: function (copie) {
    var D = DevoirEleve;
    var A = DevoirEleveAuto;
    var T = DevoirEleveTd;
    var e = D._esc;
    var r = copie.retour || {};
    var l = A._ligne && A._ligne.session_id === copie.session_id ? A._ligne : null;
    var notes = l ? (l.essais || []).filter(function (x) { return x.etat === 'corrige'; }).length : 0;
    var retenue = !!l && notes > 1 && l.retenue === (copie.tentative || 1);
    var exercices = Array.isArray(r.exercices) ? r.exercices : [];
    var cartes = exercices.map(function (x) {
      var axes = Array.isArray(x.axes) ? x.axes : [];
      return '<section class="dv-td-retour-partie dv-auto-exercice">' +
        '<div class="dv-td-retour-partie-tete">' +
          '<h2 class="de-h2 dv-td-retour-partie-titre">Exercice ' + e(x.rang) + ' — ' + e(x.titre) + '</h2>' +
          '<span class="dv-td-retour-points">' + e(A.fr(x.note)) + ' / ' + e(A.fr(x.note_max)) + ' pts</span>' +
        '</div>' +
        (x.commentaire ? '<p class="dv-td-retour-commentaire">' + e(x.commentaire) + '</p>' : '') +
        (axes.length ? '<p class="dv-auto-axes-titre">Pour progresser</p><ul class="dv-auto-axes">' + axes.map(function (a) {
          return '<li>' + (a.axe ? '<strong>' + e(a.axe) + '</strong>' : '') + (a.axe && a.action_concrete ? ' : ' : '') + e(a.action_concrete || '') + '</li>';
        }).join('') + '</ul>' : '') +
      '</section>';
    }).join('');
    D._racine.innerHTML =
      '<main class="de-centre dv-td-retour-page"><div class="de-carte de-carte--large dv-td-retour" id="dv-auto-retour">' +
        '<h1 class="de-titre">' + e(copie.titre || 'Auto-évaluation') + '</h1>' +
        '<p class="de-nom-final">' + e(copie.nom) + ' · essai ' + e(copie.tentative || 1) + '</p>' +
        '<p class="dv-td-retour-note" id="dv-auto-note" aria-label="Note de l\'auto-évaluation"><strong>' + e(A.fr(r.note)) + '</strong><span> / ' + e(r.note_sur || 20) + '</span></p>' +
        (retenue ? '<p class="dv-auto-retenue-ligne"><span class="dv-auto-retenue">note retenue</span> C\'est votre meilleure note des deux essais.</p>'
          : (notes > 1 ? '<p class="de-info">La meilleure de vos deux notes est retenue.</p>' : '')) +
        '<p class="de-info">Voici le retour de votre enseignant. Relisez chaque exercice : les commentaires montrent ce qui est réussi et ce qui peut encore progresser.</p>' +
        cartes +
        '<button class="de-btn de-btn--secondaire" id="dv-auto-retour-liste">Retour à la liste</button>' +
      '</div></main>';
    D._katex();
    document.getElementById('dv-auto-retour-liste').addEventListener('click', T._retourListe);
  }
};

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirEleveAuto;
