// Moteur pur de l'entraînement en continu (espace TD du module devoir) : aucune dépendance au
// DOM ni à Firestore. Chargé par le navigateur (global DevoirEntrainement) et par les Cloud
// Functions (copié dans functions/vendor/ à la compilation).
// Spec : docs/superpowers/specs/2026-12-08-entrainement-td-design.md
// Tests : node scripts/test-devoir-entrainement.js
var DevoirEntrainement = (function () {
  'use strict';

  // Faciles (niveaux 1 et 2) et moyens (2 et 3) : décision de l'enseignant pour l'entraînement.
  var DIFFICULTE_MAX = 3;

  // Exercice de lecture fait avec le diagramme distribué sur papier : exclu de l'entraînement.
  function surPapier(ex) {
    return /fourni sur papier/.test((ex && ex.enonce_modele) || '');
  }

  // Liste d'un entraînement : exercices actifs des chapitres choisis, difficulté 1 à 3 (absente
  // ou nulle = 1), hors papier, triés par identifiant.
  function candidats(exercices, chapitres) {
    var ch = Array.isArray(chapitres) ? chapitres : [];
    return (Array.isArray(exercices) ? exercices : []).filter(function (x) {
      if (!x || x.actif === false || ch.indexOf(x.chapitre) === -1) return false;
      // Questions de cours : réservées à l'onglet « Questions de cours » des évaluations.
      // Dossiers type examen (2026-12-17) : évaluations seulement pour l'instant.
      if (x.categorie === 'cours' || x.categorie === 'dossier') return false;
      if ((x.difficulte || 1) > DIFFICULTE_MAX) return false;
      return !surPapier(x);
    }).sort(function (a, b) { return a.id < b.id ? -1 : a.id > b.id ? 1 : 0; });
  }

  // Prochain exercice : au hasard parmi ceux de la liste encore actifs et pas encore faits.
  function suivant(listeIds, faitsIds, actifsIds, rng) {
    var faits = faitsIds || [];
    var actifs = actifsIds || [];
    var libres = (listeIds || []).filter(function (id) { return faits.indexOf(id) === -1 && actifs.indexOf(id) !== -1; });
    if (!libres.length) return null;
    var r = typeof rng === 'function' ? rng() : Math.random();
    return libres[Math.min(libres.length - 1, Math.floor(r * libres.length))];
  }

  // « 4 exercices faits sur 17 » : le total compte les exercices de la liste encore actifs et
  // tous ceux déjà faits (un exercice fait puis retiré de la banque reste compté).
  function avancement(listeIds, faitsIds, actifsIds) {
    var faits = [];
    (faitsIds || []).forEach(function (id) { if (faits.indexOf(id) === -1) faits.push(id); });
    var actifs = actifsIds || [];
    var total = faits.slice();
    (listeIds || []).forEach(function (id) {
      if (actifs.indexOf(id) !== -1 && total.indexOf(id) === -1) total.push(id);
    });
    return { faits: faits.length, total: total.length };
  }

  // Numéro fixe d'un exercice dans la liste figée de l'entraînement (1 à N), partagé par le tableau
  // des notes de l'enseignant et l'écran de l'étudiant ; null s'il n'y figure pas.
  function numero(listeIds, id) {
    var i = (listeIds || []).indexOf(id);
    return i === -1 ? null : i + 1;
  }

  // Exercice d'une copie d'entraînement : celui de la dernière attribution qui n'a pas été écartée
  // (une attribution « invalidee » a été remplacée par l'anti-triche ; « remplacement_annule » :
  // le remplaçant d'un incident annulé, l'exercice d'origine est rétabli). attributions : liste
  // publique de la copie ; privees : attributions de la partie privée (id → { exercice_id }).
  // Renvoie { attribution_id, exercice_id, ecartes: [exercice_id…] } ou null.
  function exerciceDeCopie(attributions, privees) {
    var atts = Array.isArray(attributions) ? attributions : [];
    var pv = privees || {};
    var retenue = null;
    var ecartes = [];
    atts.forEach(function (a) {
      if (!a) return;
      var exId = pv[a.id] && pv[a.id].exercice_id;
      if (a.statut === 'invalidee' || a.statut === 'remplacement_annule') { if (exId) ecartes.push(exId); return; }
      retenue = { attribution_id: a.id, exercice_id: exId || null };
    });
    if (!retenue) return ecartes.length ? { attribution_id: null, exercice_id: null, ecartes: ecartes } : null;
    retenue.ecartes = ecartes.filter(function (x) { return x !== retenue.exercice_id; });
    return retenue;
  }

  // Copie qui compte comme « en cours » : l'étudiant ne reçoit pas d'autre exercice tant qu'elle
  // dure (une copie verrouillée par l'anti-triche attend l'enseignant). Serveur, tableau des notes
  // et suivi de l'enseignant.
  function enCours(c) {
    return !!c && (c.statut === 'connecte' || c.statut === 'en_cours' || c.statut === 'verrouillee');
  }

  // Copie de promotion des rangs (champ promo posé par le serveur) : hors de la liste figée.
  function estPromo(c) {
    return !!c && !!c.promo && typeof c.promo === 'object';
  }

  // Étudiants des tableaux de l'enseignant : la liste de la classe (ordre de la classe), puis les
  // étudiants partis qui ont des copies dans l'entraînement ({ id, nom, parti: true }).
  function etudiantsDuTableau(etudiants, copies) {
    var vus = {};
    var lignes = (etudiants || []).map(function (x) { vus[x.id] = true; return { id: x.id, nom: x.nom }; });
    (copies || []).forEach(function (c) {
      if (c && !vus[c.etudiant_id]) { vus[c.etudiant_id] = true; lignes.push({ id: c.etudiant_id, nom: c.nom || c.etudiant_id, parti: true }); }
    });
    return lignes;
  }

  // Tableau des notes d'un entraînement (pur) : une ligne par étudiant, une case par exercice de la
  // liste figée. etudiants : [{id, nom}] (ordre de la classe) ; copies : copies de l'entraînement ;
  // prives : copieId → partie privée ; listeIds : exercice_ids de la séance.
  // Case : { etat: 'note' | 'a_relire' | 'en_cours' | 'ecarte' | 'vide', note, copie_id }.
  // Une note est celle de la correction validée (partie privée : correction.note_finale, sur 20).
  // Copies de promotion (rangs, champ promo) : hors de la liste figée, elles n'entrent ni dans les
  // colonnes ni dans la moyenne, même si leur exercice figure dans la liste (repli de niveau) ;
  // promo : leur nombre, promo_copies : leurs identifiants (ordre des rangs).
  function grille(etudiants, copies, prives, listeIds) {
    var liste = listeIds || [];
    return etudiantsDuTableau(etudiants, copies).map(function (x) {
      var cases = liste.map(function () { return { etat: 'vide', note: null, copie_id: null }; });
      var siennes = (copies || []).filter(function (c) { return c && c.etudiant_id === x.id; })
        .sort(function (a, b) { return (a.rang || 0) - (b.rang || 0); });
      var promos = [];
      siennes.forEach(function (c) {
        if (estPromo(c)) { promos.push(c.id); return; }
        var ex = exerciceDeCopie(c.attributions, ((prives || {})[c.id] || {}).attributions);
        if (!ex) return;
        ex.ecartes.forEach(function (id) {
          var j = liste.indexOf(id);
          if (j !== -1 && cases[j].etat === 'vide') cases[j] = { etat: 'ecarte', note: null, copie_id: c.id };
        });
        var i = ex.exercice_id ? liste.indexOf(ex.exercice_id) : -1;
        if (i === -1) return;
        // La correction (statut, note sur 20) est tenue dans la partie privée de la copie.
        var corr = ((prives || {})[c.id] || {}).correction || c.correction;
        if (enCours(c)) cases[i] = { etat: 'en_cours', note: null, copie_id: c.id };
        else if (corr && corr.statut === 'validee' && typeof corr.note_finale === 'number') cases[i] = { etat: 'note', note: corr.note_finale, copie_id: c.id };
        else cases[i] = { etat: 'a_relire', note: null, copie_id: c.id };
      });
      var notes = cases.filter(function (k) { return k.etat === 'note'; }).map(function (k) { return k.note; });
      var faits = cases.filter(function (k) { return k.etat === 'note' || k.etat === 'a_relire'; }).length;
      return {
        etudiant: x, cases: cases, faits: faits, notees: notes.length,
        moyenne: notes.length ? Math.round(notes.reduce(function (s, n) { return s + n; }, 0) / notes.length * 100) / 100 : null,
        promo: promos.length, promo_copies: promos
      };
    });
  }

  // Note à la française pour le tableau des notes : « 12,5 », vide sans note.
  function noteFr(n) {
    return typeof n === 'number' && isFinite(n) ? String(Math.round(n * 100) / 100).replace('.', ',') : '';
  }

  // Avis sur le choix des données surlignées, montré à l'étudiant avec son corrigé (2026-12-16) :
  // jamais de points (l'entraînement n'a pas de note pour l'étudiant). bareme : celui de la partie
  // privée (figé au tirage) ; fiche : fiche de correction de l'exercice (devoir_corrections) ou
  // null ; passages : passages surlignés envoyés avec la copie. null si le barème ne note pas les
  // données (exercice tiré avant ce critère). Sinon { passages, etat: 'en_attente' } tant que la
  // pré-correction n'a rien proposé (« indisponible » si elle a échoué), ou { passages, etat: 'pret', verdict, remarque } :
  // verdict « complet » (tous les points), « partiel », « a_revoir » (zéro) ; la note de
  // l'enseignant (fiche modifiée ou validée) prime sur la proposition.
  function avisDonnees(bareme, fiche, passages) {
    var critere = (bareme || []).filter(function (b) { return b && b.surlignage === true; })[0];
    if (!critere) return null;
    var p = (passages || []).filter(function (x) { return typeof x === 'string' && x.trim(); });
    var ia = fiche && fiche.ia ? (fiche.ia.criteres || []).filter(function (c) { return c && c.critere_id === critere.id; })[0] : null;
    var finale = fiche && fiche.finale ? (fiche.finale.criteres || []).filter(function (c) { return c && c.critere_id === critere.id; })[0] : null;
    var parEnseignant = !!fiche && (fiche.statut === 'validee' || (fiche.modifications || []).length > 0);
    var source = parEnseignant && finale ? finale : ia;
    // Pré-correction en échec : l'avis viendra de l'enseignant (ou jamais), inutile de l'attendre.
    if (!source) return { passages: p, etat: fiche && fiche.statut === 'erreur_ia' ? 'indisponible' : 'en_attente' };
    var max = typeof source.points_max === 'number' ? source.points_max : critere.points;
    var pts = typeof source.points_obtenus === 'number' ? source.points_obtenus : 0;
    var verdict = max > 0 && pts >= max - 1e-9 ? 'complet' : pts > 0 ? 'partiel' : 'a_revoir';
    return { passages: p, etat: 'pret', verdict: verdict, remarque: ia && typeof ia.justification === 'string' ? ia.justification : '' };
  }

  function titre(chapitres) {
    var ch = (Array.isArray(chapitres) ? chapitres : []).slice().sort();
    if (!ch.length) return 'Entraînement';
    return 'Entraînement — chapitre' + (ch.length > 1 ? 's ' : ' ') + ch.join(', ');
  }

  return {
    DIFFICULTE_MAX: DIFFICULTE_MAX,
    surPapier: surPapier,
    candidats: candidats,
    suivant: suivant,
    avancement: avancement,
    numero: numero,
    exerciceDeCopie: exerciceDeCopie,
    enCours: enCours,
    estPromo: estPromo,
    etudiantsDuTableau: etudiantsDuTableau,
    grille: grille,
    noteFr: noteFr,
    avisDonnees: avisDonnees,
    titre: titre
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirEntrainement;
