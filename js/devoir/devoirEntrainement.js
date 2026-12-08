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
    titre: titre
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirEntrainement;
