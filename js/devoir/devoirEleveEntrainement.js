// Vue étudiant de l'entraînement en continu (page devoir.html, dans l'espace TD).
// Après le code de la classe et le nom, la liste des TD montre aussi les entraînements de la
// classe : l'étudiant enchaîne les exercices un à un, sans minuteur, à son rythme.
// Chaque exercice est une copie ordinaire (brouillon, rendu, règles de l'épreuve : DevoirEleve) ;
// ce fichier fait la liste, le passage à l'exercice suivant et, une fois l'exercice rendu, la
// comparaison entre la réponse de l'étudiant et le corrigé détaillé de sa variante (spec
// docs/superpowers/specs/2026-12-10-entrainement-corrige-design.md). Aucune note, aucune liste
// d'erreurs n'est montrée : c'est l'enseignant qui note, ensuite.
// Serveur : functions/src/entrainement.ts (nextTrainingExercise, getTrainingCorrection).
var DevoirEleveEntrainement = {
  // Mes corrigés : séance dont la liste est affichée (retour depuis un corrigé).
  _sessionCorriges: null,

  // « 4 exercices faits sur 17 ».
  avancement: function (faits, total) {
    var f = Number(faits) || 0;
    var t = Number(total) || 0;
    return f + ' exercice' + (f > 1 ? 's' : '') + ' fait' + (f > 1 ? 's' : '') + ' sur ' + t;
  },

  // « Exercice 12 » : numéro fixe dans la liste de l'entraînement (le rang de tirage à défaut,
  // pour les copies créées avant la numérotation). Copie de promotion (rangs, hors de la liste) :
  // « Promotion vers Platine · essai 2/3 ».
  libelleExercice: function (x) {
    if (x && x.promo && x.promo.palier_vise) {
      // Libellé et nombre d'essais : ceux du module des rangs (DevoirEleveRang.libellePromo,
      // ESSAIS_PROMO), un seul endroit à changer. Repli sans ce module (page ou test sans les rangs) :
      // même libellé, 3 essais, la règle de promotion du moteur (DevoirRang).
      if (typeof DevoirEleveRang !== 'undefined' && DevoirEleveRang.libellePromo) return DevoirEleveRang.libellePromo(x.promo);
      var palier = (typeof DevoirRang !== 'undefined' && DevoirRang.LIBELLES[x.promo.palier_vise]) || x.promo.palier_vise;
      return 'Promotion vers ' + palier + ' · essai ' + (Number(x.promo.essai) || 1) + '/3';
    }
    var n = x && (x.numero || x.rang);
    return n ? 'Exercice ' + n : 'Exercice';
  },

  // Section de la liste de l'espace TD (vide s'il n'y a aucun entraînement). rang : vue publique
  // du rang de l'étudiant (joinTdSpace), widget en tête de la section ; null (classe éteinte) :
  // rien du rang n'apparaît.
  htmlSection: function (entrainements, rang) {
    var D = DevoirEleve;
    var E = DevoirEleveEntrainement;
    var e = D._esc;
    if (!entrainements || !entrainements.length) return '';
    return '<h2 class="de-h2 dv-ent-titre">Entraînement</h2>' +
      (rang && typeof DevoirEleveRang !== 'undefined' ? DevoirEleveRang.htmlWidget(rang, e) : '') +
      '<p class="de-info dv-ent-aide">Les exercices s\'enchaînent un par un, à votre rythme, sans limite de temps. Après chaque exercice rendu, vous comparez votre réponse au corrigé détaillé.</p>' +
      '<ul class="dv-td-liste dv-ent-liste">' + entrainements.map(function (x) {
        var ouvert = x.statut === 'ouverte';
        var action = !ouvert
          ? '<span class="dv-ent-ferme">Fermé</span>'
          : x.termine
            ? '<span class="dv-ent-termine">Terminé</span>'
            : '<button class="de-btn dv-ent-lancer" data-session="' + e(x.session_id) + '">' + (x.en_cours || x.faits ? 'Continuer' : 'Commencer') + '</button>';
        var corriges = x.rendus
          ? '<button class="de-btn de-btn--secondaire dv-ent-corriges" data-session="' + e(x.session_id) + '">Mes corrigés (' + Number(x.rendus) + ')</button>'
          : '';
        return '<li class="dv-td-ligne" data-session="' + e(x.session_id) + '">' +
          '<span class="dv-td-ligne-texte"><strong class="dv-td-ligne-titre">' + e(x.titre) + '</strong>' +
          '<span class="dv-td-ligne-etat">' + e(E.avancement(x.faits, x.total)) + '</span></span>' +
          '<span class="dv-ent-actions">' + corriges + action + '</span></li>';
      }).join('') + '</ul>';
  },

  brancher: function (racine) {
    Array.prototype.forEach.call(racine.querySelectorAll('.dv-ent-lancer'), function (b) {
      b.addEventListener('click', function () { DevoirEleveEntrainement.lancer(b.getAttribute('data-session'), b); });
    });
    Array.prototype.forEach.call(racine.querySelectorAll('.dv-ent-corriges'), function (b) {
      b.addEventListener('click', function () { DevoirEleveEntrainement.ecranCorriges(b.getAttribute('data-session')); });
    });
  },

  // Exercice en cours (repris tel quel, même commencé sur un autre poste) ou exercice suivant.
  // Promotion lancée (rangs) : la copie de promotion, qui peut venir d'une autre séance (son
  // session_id est renvoyé, C13), ou l'attente de la note d'un essai rendu (sans limite de temps).
  lancer: function (sessionId, bouton, zoneErreur) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var E = DevoirEleveEntrainement;
    if (!T._etudiant) return T.ecranCode();
    if (bouton) bouton.disabled = true;
    var zone = zoneErreur || document.querySelector('.de-erreur');
    if (zone) zone.classList.remove('dv-rang-message');
    DevoirFirebase.appeler('nextTrainingExercise', { session_id: sessionId, etudiant_id: T._etudiant.id }).then(function (r) {
      D._caler(r.maintenant);
      if (r.termine) return E.ecranTermine(r);
      if (r.attente_promo) {
        // Message final du serveur, au « vous » : affiché tel quel, comme une information.
        if (bouton) bouton.disabled = false;
        if (zone) { zone.classList.add('dv-rang-message'); zone.textContent = r.message || ''; }
        return;
      }
      E._ouvrir(r.copie_id, r.session_id || sessionId);
    }).catch(function (err) {
      if (bouton) bouton.disabled = false;
      if (zone) zone.textContent = D._messageErreur(err);
    });
  },

  _ouvrir: function (copieId, sessionId) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    D._memoire(D.CLE, {
      type: 'entrainement', code_td: T._code, etudiant_id: T._etudiant ? T._etudiant.id : '', nom: T._etudiant ? T._etudiant.nom : '',
      session_id: sessionId, copie_id: copieId,
      // Rangs allumés pour la classe : relus à la reprise (couleur, bandeau) ; éteints : aucun appel.
      rang: !!T._rang
    });
    if (window.DevoirEleveRang) DevoirEleveRang.arreter();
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

  // ── Comparaison « Votre réponse » / « Corrigé détaillé » ──────────────────────
  // Pure (testée en Node) : r = réponse de getTrainingCorrection ; outils = { esc, reponse(texte) }
  // (reponse : HTML d'une réponse d'étudiant, équations rendues). L'énoncé, les étapes et la
  // réponse modèle sont écrits par l'enseignant (HTML et formules) : insérés tels quels, comme
  // l'énoncé pendant l'épreuve. La réponse de l'étudiant, les intitulés et titres sont échappés.
  htmlComparaison: function (r, outils) {
    var e = outils.esc;
    var E = DevoirEleveEntrainement;
    var exercices = (r && r.exercices) || [];
    if (!exercices.length) return '<p class="de-info">Le corrigé de cet exercice n\'est pas disponible.</p>';
    return exercices.map(function (x) {
      var c = x.corrige || {};
      var blocs = (x.blocs || []).map(function (b) {
        var texte = String((x.reponse || {})[b.id] || '');
        return '<div class="de-ent-bloc">' +
          ((x.blocs || []).length > 1 || b.label ? '<div class="de-ent-bloc-label">' + e(b.label || '') + '</div>' : '') +
          (texte.trim()
            ? '<div class="de-ent-reponse">' + outils.reponse(texte) + '</div>'
            : '<div class="de-ent-reponse de-ent-reponse--vide">Vous n\'avez rien écrit ici.</div>') +
        '</div>';
      }).join('');
      var etapes = (c.etapes || []).length
        ? '<ol class="de-ent-etapes">' + c.etapes.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' : '';
      var resultat = c.resultat && c.valeur_affichee
        ? '<p class="de-ent-resultat">Résultat attendu : <strong>' + e(c.valeur_affichee) + (c.unite ? ' ' + e(c.unite) : '') + '</strong></p>' : '';
      var modele = c.reponse_modele
        ? '<h3 class="de-ent-h3">Réponse rédigée attendue</h3><div class="de-ent-modele">' + c.reponse_modele + '</div>' : '';
      var idees = (c.elements || []).length
        ? '<h3 class="de-ent-h3">Les idées à retrouver dans votre réponse</h3><ul class="de-ent-idees">' + c.elements.map(function (el) {
          return '<li>' + e(el.label || el.attendu || '') + '</li>';
        }).join('') + '</ul>' : '';
      var corrige = etapes + resultat + modele + idees || '<p class="de-info">Ce corrigé ne contient pas encore de détail.</p>';
      return '<article class="de-ent-exercice">' +
        (exercices.length > 1 ? '<h2 class="de-h2">' + e(x.titre) + '</h2>' : '') +
        '<details class="de-ent-enonce"><summary>Revoir l\'énoncé</summary><div class="de-enonce-texte">' + (x.enonce || '') + '</div>' + (outils.medias ? outils.medias(x) : '') + '</details>' +
        '<div class="de-ent-comparaison">' +
          '<section class="de-ent-colonne" aria-labelledby="de-ent-votre-' + e(x.id) + '">' +
            '<h2 class="de-ent-colonne-titre" id="de-ent-votre-' + e(x.id) + '">Votre réponse</h2>' + blocs +
            (x.choix_donnees ? '<div class="de-ent-donnees" data-att="' + e(x.id) + '">' + E.htmlDonnees(x.choix_donnees, e) + '</div>' : '') +
          '</section>' +
          '<section class="de-ent-colonne de-ent-colonne--corrige" aria-labelledby="de-ent-corrige-' + e(x.id) + '">' +
            '<h2 class="de-ent-colonne-titre" id="de-ent-corrige-' + e(x.id) + '">Corrigé détaillé</h2>' + corrige +
          '</section>' +
        '</div>' +
      '</article>';
    }).join('');
  },

  // Choix des données (2026-12-16), pure (testée) : passages surlignés par l'étudiant et avis de la
  // pré-correction (DevoirEntrainement.avisDonnees côté serveur), jamais de points. Les passages
  // (texte de l'énoncé, formules « $…$ » comprises) sont échappés ; KaTeX rend les formules.
  TEXTES_DONNEES: {
    complet: 'Toutes les données utiles sont surlignées, sans donnée inutile : bravo !',
    partiel: 'Votre choix de données est en partie juste : comparez-le aux données que le corrigé utilise.',
    a_revoir: 'Le choix des données est à retravailler : relisez l\'énoncé et surlignez les valeurs dont la formule a besoin.',
    en_attente: 'L\'avis sur vos données arrive dans un instant…',
    indisponible: 'L\'avis sur vos données n\'est pas disponible pour cet exercice : votre enseignant le verra en corrigeant.'
  },
  htmlDonnees: function (avis, e) {
    var T = DevoirEleveEntrainement.TEXTES_DONNEES;
    var passages = (avis && avis.passages) || [];
    var liste = passages.length
      ? '<ul class="de-ent-passages">' + passages.map(function (p) { return '<li><mark class="de-ent-passage">' + e(p) + '</mark></li>'; }).join('') + '</ul>'
      : '<p class="de-ent-reponse--vide">Vous n\'avez rien surligné dans l\'énoncé.</p>';
    var etat = avis && avis.etat === 'pret' ? avis.verdict : (avis && avis.etat) || 'en_attente';
    return '<h3 class="de-ent-h3">Vos données surlignées</h3>' + liste +
      '<p class="de-ent-avis de-ent-avis--' + e(etat) + '" role="status">' + e(T[etat] || T.en_attente) + '</p>' +
      (avis && avis.etat === 'pret' && avis.remarque ? '<p class="de-ent-avis-commentaire">' + e(avis.remarque) + '</p>' : '');
  },

  // Avis sur les données encore attendu (pré-correction en cours, juste après le rendu) : la page
  // redemande le corrigé toutes les 15 s, 12 fois au plus, et ne remplace que ces encadrés.
  _suivreAvis: function (r, recharger, essai) {
    var E = DevoirEleveEntrainement;
    var D = DevoirEleve;
    var attend = ((r && r.exercices) || []).some(function (x) { return x.choix_donnees && x.choix_donnees.etat === 'en_attente'; });
    if (!attend || !recharger || (essai || 0) >= 12) return;
    setTimeout(function () {
      if (!D._racine.querySelector('.de-ent-donnees')) return;   // l'étudiant a quitté la page
      recharger().then(function (r2) {
        ((r2 && r2.exercices) || []).forEach(function (x) {
          var zone = D._racine.querySelector('.de-ent-donnees[data-att="' + String(x.id).replace(/"/g, '') + '"]');
          if (zone && x.choix_donnees) zone.innerHTML = E.htmlDonnees(x.choix_donnees, D._esc);
        });
        D._katex();
        E._suivreAvis(r2, recharger, (essai || 0) + 1);
      }).catch(function () { E._suivreAvis(r, recharger, (essai || 0) + 1); });
    }, 15000);
  },

  _outils: function () {
    var D = DevoirEleve;
    return {
      esc: D._esc,
      reponse: function (texte) { return typeof DevoirEquation !== 'undefined' ? DevoirEquation.htmlReponse(texte, {}) : D._esc(texte); },
      medias: function (x) { return D._htmlMedias(x); }
    };
  },

  // Page de comparaison : en-tête (message), comparaison, puis les boutons. opts : { titre,
  // message, apres: HTML des boutons, brancher(racine) }.
  _afficherComparaison: function (r, opts) {
    var D = DevoirEleve;
    var E = DevoirEleveEntrainement;
    var e = D._esc;
    D._racine.innerHTML =
      '<main class="de-ent-page">' +
        '<header class="de-ent-entete">' +
          '<h1 class="de-titre">' + e(opts.titre) + '</h1>' +
          (opts.message ? '<p class="de-info de-ent-message">' + opts.message + '</p>' : '') +
          (opts.rang || '') +
          '<p class="de-ent-consigne">Comparez votre démarche au corrigé, étape par étape : <strong>formule</strong>, <strong>conversions</strong>, <strong>calcul</strong>, <strong>unité</strong> et <strong>résultat</strong>. Repérez ce qui vous a manqué : votre enseignant notera l\'exercice.</p>' +
        '</header>' +
        E.htmlComparaison(r, E._outils()) +
        '<p class="de-erreur" id="dv-ent-erreur" role="alert"></p>' +
        '<div class="de-actions de-ent-pied">' + opts.apres + '</div>' +
      '</main>';
    D._katex();
    if (opts.brancher) opts.brancher(D._racine);
    if (opts.recharger) E._suivreAvis(r, opts.recharger, 0);
    window.scrollTo(0, 0);
  },

  // Exercice rendu (par l'étudiant, ou à la fermeture de l'entraînement par l'enseignant) :
  // confirmation, puis la comparaison avec le corrigé de sa variante.
  ecranFin: function (copie) {
    var D = DevoirEleve;
    var E = DevoirEleveEntrainement;
    var e = D._esc;
    // Exercice rendu : plus rien à suivre sur cette copie. Sans cet arrêt, chaque écriture du
    // serveur (pré-correction, validation) redessinerait l'écran pendant que l'étudiant lit son
    // corrigé.
    var copieId = copie.id || D._copieId;
    D._arreter();
    DevoirEleveTd._oublierCopie();
    var ferme = copie.statut === 'rendue_auto';
    var message = ferme
      ? 'Votre enseignant a fermé l\'entraînement : votre exercice a été rendu avec ce que vous aviez écrit.'
      : 'Votre exercice a bien été rendu, ' + e(copie.nom || '') + '.';
    var boutons = (ferme ? '' : '<button class="de-btn" id="dv-ent-suivant">Exercice suivant</button>') +
      '<button class="de-btn de-btn--secondaire" id="dv-ent-retour">Retour à la liste</button>';
    var brancher = function () {
      var suivant = document.getElementById('dv-ent-suivant');
      if (suivant) suivant.addEventListener('click', function () { E.lancer(copie.session_id, suivant, document.getElementById('dv-ent-erreur')); });
      document.getElementById('dv-ent-retour').addEventListener('click', DevoirEleveTd._retourListe);
    };
    var titre = 'Exercice rendu';
    D._racine.innerHTML =
      '<main class="de-centre"><div class="de-carte">' +
        '<h1 class="de-titre">' + titre + '</h1>' +
        '<p class="de-info" id="dv-ent-fin">' + message + '</p>' +
        '<p class="de-info">Chargement du corrigé…</p>' +
      '</div></main>';
    // Rangs allumés (vue connue) avec une saison ouverte, ou copie de promotion : bandeau du gain,
    // suivi sur la séance DE LA COPIE (une copie de promo peut venir d'une autre séance, C13).
    var rang = DevoirEleveTd._rang;
    var bandeau = !!(window.DevoirEleveRang && rang && (rang.saison || copie.promo));
    E._charger(copie.session_id, copie.etudiant_id, copieId).then(function (r) {
      E._afficherComparaison(r, {
        titre: titre + ' — ' + E.libelleExercice(r) + ' : ' + (r.titre || ''),
        message: '<span id="dv-ent-fin">' + message + '</span>',
        rang: bandeau ? '<div class="dv-rang-zone" id="dv-rang-bandeau"></div>' : '',
        apres: boutons,
        brancher: brancher,
        // Avis sur les données surlignées : prêt quelques instants après le rendu (pré-correction).
        recharger: function () { return E._charger(copie.session_id, copie.etudiant_id, copieId); }
      });
      var zoneRang = document.getElementById('dv-rang-bandeau');
      if (zoneRang) DevoirEleveRang.suivreGain(copieId, { session_id: copie.session_id, etudiant_id: copie.etudiant_id }, zoneRang);
      var suivant = document.getElementById('dv-ent-suivant');
      if (suivant) suivant.focus();
    }).catch(function (err) {
      D._racine.innerHTML =
        '<main class="de-centre"><div class="de-carte">' +
          '<h1 class="de-titre">' + titre + '</h1>' +
          '<p class="de-info" id="dv-ent-fin">' + message + '</p>' +
          '<p class="de-erreur" id="dv-ent-erreur" role="alert">Le corrigé n\'a pas pu être chargé : ' + e(D._messageErreur(err)) + '</p>' +
          '<div class="de-actions"><button class="de-btn de-btn--secondaire" id="dv-ent-reessayer">Afficher le corrigé</button>' + boutons + '</div>' +
        '</div></main>';
      document.getElementById('dv-ent-reessayer').addEventListener('click', function () { E.ecranFin(copie); });
      brancher();
    });
  },

  _charger: function (sessionId, etudiantId, copieId) {
    var donnees = { session_id: sessionId, etudiant_id: etudiantId };
    if (copieId) donnees.copie_id = copieId;
    return DevoirFirebase.appeler('getTrainingCorrection', donnees).then(function (r) {
      DevoirEleve._caler(r.maintenant);
      return r;
    });
  },

  // « Mes corrigés » : les exercices rendus de cet entraînement, du plus récent au plus ancien.
  ecranCorriges: function (sessionId) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var E = DevoirEleveEntrainement;
    var e = D._esc;
    if (!T._etudiant) return T.ecranCode();
    E._sessionCorriges = sessionId;
    D._ecranMessage('Chargement de vos corrigés…');
    E._charger(sessionId, T._etudiant.id, null).then(function (r) {
      var lignes = (r.rendus || []).map(function (x) {
        var date = x.rendue_a ? new Date(x.rendue_a).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) : '';
        return '<li class="dv-td-ligne">' +
          '<span class="dv-td-ligne-texte"><strong class="dv-td-ligne-titre">' + e(E.libelleExercice(x)) + ' — ' + e(x.titre) + '</strong>' +
          (date ? '<span class="dv-td-ligne-etat">Rendu le ' + e(date) + '</span>' : '') + '</span>' +
          '<button class="de-btn de-btn--secondaire dv-ent-voir" data-copie="' + e(x.copie_id) + '">Voir le corrigé</button></li>';
      }).join('');
      D._racine.innerHTML =
        '<main class="de-centre"><div class="de-carte de-carte--large">' +
          '<h1 class="de-titre">Mes corrigés</h1>' +
          '<p class="de-info">' + e(r.titre || '') + ' · ' + e(T._etudiant.nom) + '</p>' +
          '<p class="de-erreur" role="alert"></p>' +
          (lignes ? '<ul class="dv-td-liste">' + lignes + '</ul>' : '<p class="de-info">Vous n\'avez encore rendu aucun exercice dans cet entraînement.</p>') +
          '<div class="de-actions"><button class="de-btn de-btn--secondaire" id="dv-ent-retour-liste">Retour à la liste</button></div>' +
        '</div></main>';
      document.getElementById('dv-ent-retour-liste').addEventListener('click', DevoirEleveTd._retourListe);
      Array.prototype.forEach.call(D._racine.querySelectorAll('.dv-ent-voir'), function (b) {
        b.addEventListener('click', function () { E.ecranCorrige(sessionId, b.getAttribute('data-copie'), b); });
      });
    }).catch(function (err) { T._chargerListe(); setTimeout(function () { var z = document.querySelector('.de-erreur'); if (z) z.textContent = D._messageErreur(err); }, 400); });
  },

  // Un corrigé revu depuis « Mes corrigés ».
  ecranCorrige: function (sessionId, copieId, bouton) {
    var D = DevoirEleve;
    var T = DevoirEleveTd;
    var E = DevoirEleveEntrainement;
    if (!T._etudiant) return T.ecranCode();
    if (bouton) bouton.disabled = true;
    E._charger(sessionId, T._etudiant.id, copieId).then(function (r) {
      E._afficherComparaison(r, {
        titre: E.libelleExercice(r) + ' : ' + (r.titre || ''),
        message: r.rendue_a ? 'Rendu le ' + D._esc(new Date(r.rendue_a).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })) + '.' : '',
        apres: '<button class="de-btn de-btn--secondaire" id="dv-ent-mes-corriges">Mes corrigés</button>' +
          '<button class="de-btn de-btn--secondaire" id="dv-ent-retour">Retour à la liste</button>',
        brancher: function () {
          document.getElementById('dv-ent-mes-corriges').addEventListener('click', function () { E.ecranCorriges(sessionId); });
          document.getElementById('dv-ent-retour').addEventListener('click', DevoirEleveTd._retourListe);
        }
      });
    }).catch(function (err) {
      if (bouton) bouton.disabled = false;
      var zone = document.querySelector('.de-erreur');
      if (zone) zone.textContent = D._messageErreur(err);
    });
  }
};

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirEleveEntrainement;
