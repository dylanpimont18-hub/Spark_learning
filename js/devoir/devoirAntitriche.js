// Moteur pur des règles anti-triche d'une évaluation : aucune dépendance au DOM ni à Firestore.
// Chargé par le navigateur (global DevoirAntitriche, page étudiant et panneau enseignant) et par
// les Cloud Functions (copié dans functions/vendor/ à la compilation). Le serveur applique la règle
// de la copie ; le navigateur ne fait que l'afficher. Tests : node scripts/test-devoir-antitriche.js
var DevoirAntitriche = (function () {
  'use strict';

  var SORTIES = ['interdites', 'notees', 'libres'];
  var COLLAGE = ['bloque', 'permis'];
  var COPIE_ENONCE = ['permise', 'bloquee'];

  // Valeurs d'avant les règles par devoir : une session ou une copie sans « regles » s'y tient.
  var DEFAUTS = { sorties: 'interdites', delai_perte_focus_ms: 2000, quota_remplacements: 2, collage: 'bloque', copie_enonce: 'bloquee' };

  var MODELES = {
    strict: { libelle: 'Examen strict', regles: { sorties: 'interdites', delai_perte_focus_ms: 2000, quota_remplacements: 2, collage: 'bloque', copie_enonce: 'bloquee' } },
    cours: { libelle: 'Cours ouvert', regles: { sorties: 'notees', delai_perte_focus_ms: 2000, quota_remplacements: 2, collage: 'bloque', copie_enonce: 'bloquee' } },
    entrainement: { libelle: 'Entraînement', regles: { sorties: 'libres', delai_perte_focus_ms: 2000, quota_remplacements: 2, collage: 'permis', copie_enonce: 'bloquee' } }
  };

  function choix(v, permis, defaut) { return permis.indexOf(v) !== -1 ? v : defaut; }

  function entier(v, min, max, defaut) {
    var n = typeof v === 'string' && v.trim() !== '' ? Number(v) : v;
    if (typeof n !== 'number' || !isFinite(n)) return defaut;
    return Math.min(max, Math.max(min, Math.round(n)));
  }

  // Règles complètes et valides, quelle que soit l'entrée (formulaire, appel, ancien document).
  function normaliser(r) {
    r = r && typeof r === 'object' ? r : {};
    return {
      sorties: choix(r.sorties, SORTIES, DEFAUTS.sorties),
      delai_perte_focus_ms: entier(r.delai_perte_focus_ms, 500, 60000, DEFAUTS.delai_perte_focus_ms),
      quota_remplacements: entier(r.quota_remplacements, 0, 5, DEFAUTS.quota_remplacements),
      collage: choix(r.collage, COLLAGE, DEFAUTS.collage),
      // Énoncé toujours protégé contre la copie (décision de Dylan, 2026-12-15 : il ne doit jamais
      // partir vers une IA), y compris pour un devoir enregistré avant avec « permise ».
      copie_enonce: 'bloquee'
    };
  }

  // Règles d'une copie (ou d'une session) : l'objet « regles » prime ; une ancienne copie n'a que
  // ses champs délai et quota.
  function deCopie(copie) {
    copie = copie || {};
    var anciens = {};
    if (copie.delai_perte_focus_ms !== undefined) anciens.delai_perte_focus_ms = copie.delai_perte_focus_ms;
    if (copie.quota_remplacements !== undefined) anciens.quota_remplacements = copie.quota_remplacements;
    return normaliser(Object.assign(anciens, copie.regles || {}));
  }

  // Modèle dont les règles sont celles-ci, ou null. Délai et quota ne comptent que si les sorties
  // sont interdites (ils sont sans effet sinon).
  function modeleDe(r) {
    var n = normaliser(r);
    var cles = Object.keys(MODELES);
    for (var i = 0; i < cles.length; i++) {
      var m = MODELES[cles[i]].regles;
      var meme = m.sorties === n.sorties && m.collage === n.collage && m.copie_enonce === n.copie_enonce &&
        (n.sorties !== 'interdites' || (m.delai_perte_focus_ms === n.delai_perte_focus_ms && m.quota_remplacements === n.quota_remplacements));
      if (meme) return cles[i];
    }
    return null;
  }

  // Ce que l'étudiant lit avant et pendant l'épreuve : factuel, sans accusation, sans parler de
  // la correction.
  function phrasesEtudiant(r) {
    var n = normaliser(r);
    var p = [];
    if (n.sorties === 'interdites') p.push('Ne quittez pas cette page pendant l\'épreuve : les sorties sont consignées pour votre enseignant.');
    else if (n.sorties === 'notees') p.push('Vous pouvez consulter votre cours. Les sorties de cette page sont consignées pour votre enseignant.');
    else p.push('Vous pouvez consulter votre cours et quitter cette page.');
    if (n.collage === 'bloque') p.push('Le collage est désactivé : saisissez vos réponses au clavier.');
    if (n.copie_enonce === 'bloquee') p.push('L\'énoncé ne peut pas être copié.');
    return p;
  }

  function secondes(ms) { return String(Math.round(ms / 100) / 10).replace('.', ',') + ' s'; }

  // Une ligne pour l'enseignant (carte du devoir, tableau de bord).
  function resume(r) {
    var n = normaliser(r);
    var modele = modeleDe(n);
    var morceaux = modele ? [MODELES[modele].libelle] : [];
    if (n.sorties === 'interdites') {
      morceaux.push('sorties interdites (' + secondes(n.delai_perte_focus_ms) + ', ' + n.quota_remplacements + ' remplacement' + (n.quota_remplacements > 1 ? 's' : '') + ')');
    } else {
      morceaux.push(n.sorties === 'notees' ? 'sorties notées' : 'sorties libres');
    }
    morceaux.push(n.collage === 'bloque' ? 'collage bloqué' : 'collage permis');
    if (n.copie_enonce === 'bloquee') morceaux.push('énoncé protégé');
    return morceaux.join(' · ');
  }

  return {
    DEFAUTS: DEFAUTS,
    MODELES: MODELES,
    normaliser: normaliser,
    deCopie: deCopie,
    modeleDe: modeleDe,
    phrasesEtudiant: phrasesEtudiant,
    resume: resume
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirAntitriche;
