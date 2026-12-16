// Moteur pur des rangs de l'entraînement (espace TD du module devoir) : aucune dépendance au
// DOM ni à Firestore. Chargé par le navigateur (global DevoirRang) et par les Cloud Functions.
// Spec : docs/rang/CAHIER-DES-CHARGES-RANGS.md
// Règle d'or : tout se recalcule depuis les événements (exercices rendus) ; aucun état dérivé
// n'est une source de vérité.
// Tests : node scripts/test-devoir-rang.js
var DevoirRang = (function () {
  'use strict';

  var PALIERS = ['fer', 'bronze', 'argent', 'or', 'platine', 'diamant'];
  var LIBELLES = { fer: 'Fer', bronze: 'Bronze', argent: 'Argent', or: 'Or', platine: 'Platine', diamant: 'Diamant', maitre: 'Maître' };
  // Palier visé -> niveau des exercices de promotion.
  var PORTES = { or: 2, platine: 3, diamant: 4, maitre: 5 };
  var INDEX_MAITRE = 24;
  var REGLAGES_DEFAUT = { exercices_attendus: 12, plafond_jour: 4, attente_apres_promo: 2, seuil_promo: 0.6, seuil_repli: 0.75, coef_gain: 1, raid_par_etudiant: 3 };
  var THETA_DEPART = 1000;
  var ROMAIN = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' };

  // Difficulté initiale d'un exercice de niveau 1 à 5.
  function bInitial(niveau) { return 1000 + 100 * (niveau - 2); }

  // Probabilité de réussite attendue (Elo).
  function attendu(theta, b) { return 1 / (1 + Math.pow(10, (b - theta) / 400)); }

  function kTheta(n) { return Math.max(16, 64 / (1 + 0.1 * n)); }
  function kCase(n) { return Math.max(8, 32 / (1 + 0.05 * n)); }

  // Copie vide : score quasi nul et réponse très courte.
  function estVide(s, longueurReponse) { return s < 0.05 && longueurReponse < 20; }

  // Emblème d'un index 0..24 : 4 divisions par palier (IV -> I), puis Maître.
  function emblemeDe(index) {
    if (index >= INDEX_MAITRE) return { index: index, palier: 'maitre', division: null, fichier: 'maitre', libelle: LIBELLES.maitre };
    var palier = PALIERS[Math.floor(index / 4)];
    var division = 4 - (index % 4);
    return { index: index, palier: palier, division: division, fichier: palier + '-' + division, libelle: LIBELLES[palier] + ' ' + ROMAIN[division] };
  }

  // Difficulté de référence du palier de l'index.
  function refPalier(index) {
    if (index >= INDEX_MAITRE) return 1300;
    if (index >= 20) return 1200;
    if (index >= 16) return 1100;
    if (index >= 12) return 1000;
    return 900;
  }

  // Palier à porte (promotion) que l'on franchit en sortant de cet index, sinon null.
  function porteAvant(index) {
    return { 11: 'or', 15: 'platine', 19: 'diamant', 23: 'maitre' }[index] || null;
  }

  // Message encourageant selon le score S (jamais punitif).
  function messageDe(s) {
    if (s >= 0.8) return 'Excellente copie';
    if (s >= 0.6) return 'Belle copie';
    if (s >= 0.35) return 'Bon effort, le corrigé va t\'aider';
    return 'Chaque essai compte : relis bien le corrigé';
  }

  function arrondi5(x) { return Math.max(5, Math.round(x / 5) * 5); }

  function base(reglages) {
    var r = reglages || REGLAGES_DEFAUT;
    return Math.round(1455 / r.exercices_attendus) * r.coef_gain;
  }

  // Facteurs du gain (CdC §3.3) ; thetaCh = θ du chapitre avant sa mise à jour.
  function facteurs(thetaCh, b, index) {
    var fDiff = b < thetaCh - 150 ? 0.8 : (b > thetaCh + 100 ? 1.3 : 1);
    var fEcart = Math.min(1.2, Math.max(0.85, 1 + (thetaCh - refPalier(index)) / 500));
    return { fDiff: fDiff, fEcart: fEcart };
  }

  function partiesParis(ms) {
    var p = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Paris' }).format(new Date(ms));
    return p; // AAAA-MM-JJ
  }

  function jourParis(ms) { return partiesParis(ms); }

  // Semaine ISO 8601 de la date de Paris : 'AAAA-Www'.
  function semaineParis(ms) {
    var m = partiesParis(ms).split('-').map(Number);
    var d = new Date(Date.UTC(m[0], m[1] - 1, m[2]));
    var jour = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - jour);   // jeudi de la semaine : donne l'année ISO
    var an = d.getUTCFullYear();
    var n = Math.ceil(((d - Date.UTC(an, 0, 1)) / 86400000 + 1) / 7);
    return an + '-W' + (n < 10 ? '0' : '') + n;
  }

  return {
    PALIERS: PALIERS, LIBELLES: LIBELLES, PORTES: PORTES, INDEX_MAITRE: INDEX_MAITRE,
    REGLAGES_DEFAUT: REGLAGES_DEFAUT, THETA_DEPART: THETA_DEPART,
    bInitial: bInitial, attendu: attendu, kTheta: kTheta, kCase: kCase, estVide: estVide,
    emblemeDe: emblemeDe, refPalier: refPalier, porteAvant: porteAvant, messageDe: messageDe,
    arrondi5: arrondi5, base: base, facteurs: facteurs, jourParis: jourParis, semaineParis: semaineParis
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirRang;
