// Vue étudiant de l'entraînement en continu (page devoir.html, dans l'espace TD).
// Après le code de la classe et le nom, la liste des TD montre aussi les entraînements ouverts
// pour la classe : l'étudiant enchaîne les exercices un à un, sans minuteur, à son rythme.
// Chaque exercice est une copie ordinaire (brouillon, rendu, règles de l'épreuve : DevoirEleve) ;
// ce fichier ne fait que la liste, le passage à l'exercice suivant et l'écran de fin d'exercice.
// Serveur : functions/src/entrainement.ts (nextTrainingExercise). Aucune note n'est montrée.
var DevoirEleveEntrainement = {
  estEntrainement: function (copie) { return !!copie && copie.type === 'entrainement'; },

  // « 4 exercices faits sur 17 ».
  avancement: function (faits, total) {
    var f = Number(faits) || 0;
    var t = Number(total) || 0;
    return f + ' exercice' + (f > 1 ? 's' : '') + ' fait' + (f > 1 ? 's' : '') + ' sur ' + t;
  },

  // Section de la liste de l'espace TD (vide s'il n'y a aucun entraînement ouvert).
  htmlSection: function (entrainements) {
    var D = DevoirEleve;
    var E = DevoirEleveEntrainement;
    var e = D._esc;
    if (!entrainements || !entrainements.length) return '';
    return '<h2 class="de-h2 dv-ent-titre">Entraînement</h2>' +
      '<p class="de-info dv-ent-aide">Les exercices s\'enchaînent un par un, à votre rythme, sans limite de temps.</p>' +
      '<ul class="dv-td-liste dv-ent-liste">' + entrainements.map(function (x) {
        var action = x.termine
          ? '<span class="dv-ent-termine">Terminé</span>'
          : '<button class="de-btn dv-ent-lancer" data-session="' + e(x.session_id) + '">' + (x.en_cours || x.faits ? 'Continuer' : 'Commencer') + '</button>';
        return '<li class="dv-td-ligne" data-session="' + e(x.session_id) + '">' +
          '<span class="dv-td-ligne-texte"><strong class="dv-td-ligne-titre">' + e(x.titre) + '</strong>' +
          '<span class="dv-td-ligne-etat">' + e(E.avancement(x.faits, x.total)) + '</span></span>' + action + '</li>';
      }).join('') + '</ul>';
  },

  brancher: function (racine) {
    Array.prototype.forEach.call(racine.querySelectorAll('.dv-ent-lancer'), function (b) {
      b.addEventListener('click', function () { DevoirEleveEntrainement.lancer(b.getAttribute('data-session'), b); });
    });
  },

  // Exercice en cours (repris tel quel, même commencé sur un autre poste) ou exercice suivant.
  lancer: function (sessionId, bouton, zoneErreur) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var E = DevoirEleveEntrainement;
    if (!T._etudiant) return T.ecranCode();
    if (bouton) bouton.disabled = true;
    DevoirFirebase.appeler('nextTrainingExercise', { session_id: sessionId, etudiant_id: T._etudiant.id }).then(function (r) {
      D._caler(r.maintenant);
      if (r.termine) return E.ecranTermine(r);
      E._ouvrir(r.copie_id, sessionId);
    }).catch(function (err) {
      if (bouton) bouton.disabled = false;
      var zone = zoneErreur || document.querySelector('.de-erreur');
      if (zone) zone.textContent = D._messageErreur(err);
    });
  },

  _ouvrir: function (copieId, sessionId) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    D._memoire(D.CLE, {
      type: 'entrainement', code_td: T._code, etudiant_id: T._etudiant ? T._etudiant.id : '', nom: T._etudiant ? T._etudiant.nom : '',
      session_id: sessionId, copie_id: copieId
    });
    D._arreter();
    D._copie = null;
    D._courant = null;
    D._ecranMessage('Ouverture de l\'exercice…');
    D._ouvrirCopie(copieId);
  },

  ecranTermine: function (r) {
    var D = DevoirEleve;
    var E = DevoirEleveEntrainement;
    D._racine.innerHTML =
      '<main class="de-centre"><div class="de-carte">' +
        '<h1 class="de-titre">Entraînement terminé</h1>' +
        '<p class="de-info" id="dv-ent-termine">Vous avez fait tous les exercices de cet entraînement.</p>' +
        '<p class="de-info">' + D._esc(E.avancement(r.faits, r.total)) + '.</p>' +
        '<button class="de-btn de-btn--secondaire" id="dv-ent-retour-liste">Retour à la liste</button>' +
      '</div></main>';
    document.getElementById('dv-ent-retour-liste').addEventListener('click', DevoirEleveTd._retourListe);
  },

  // Exercice rendu (par l'étudiant, ou à la fermeture de l'entraînement par l'enseignant).
  ecranFin: function (copie) {
    var D = DevoirEleve;
    var E = DevoirEleveEntrainement;
    var e = D._esc;
    DevoirEleveTd._oublierCopie();
    var ferme = copie.statut === 'rendue_auto';
    D._racine.innerHTML =
      '<main class="de-centre"><div class="de-carte">' +
        '<h1 class="de-titre">Exercice rendu</h1>' +
        '<p class="de-info" id="dv-ent-fin">' + (ferme
          ? 'Votre enseignant a fermé l\'entraînement : votre exercice a été rendu avec ce que vous aviez écrit.'
          : 'Votre exercice a bien été rendu. Votre enseignant le corrigera.') + '</p>' +
        '<p class="de-nom-final">' + e(copie.nom) + '</p>' +
        '<p class="de-erreur" id="dv-ent-erreur" role="alert"></p>' +
        '<div class="de-actions">' +
          (ferme ? '' : '<button class="de-btn" id="dv-ent-suivant">Exercice suivant</button>') +
          '<button class="de-btn de-btn--secondaire" id="dv-ent-retour">Retour à la liste</button>' +
        '</div>' +
      '</div></main>';
    var suivant = document.getElementById('dv-ent-suivant');
    if (suivant) {
      suivant.addEventListener('click', function () { E.lancer(copie.session_id, suivant, document.getElementById('dv-ent-erreur')); });
      suivant.focus();
    }
    document.getElementById('dv-ent-retour').addEventListener('click', DevoirEleveTd._retourListe);
  }
};

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirEleveEntrainement;
