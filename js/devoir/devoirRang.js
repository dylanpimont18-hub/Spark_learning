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
  // Palier visé -> niveau des exercices de promotion (décision de l'enseignant : Or et Platine au niveau 4,
  // hors de la liste d'entraînement qui s'arrête au niveau 3).
  var PORTES = { or: 4, platine: 4, diamant: 4, maitre: 5 };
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
    if (s >= 0.35) return 'Bon effort, le corrigé va vous aider';
    return 'Chaque essai compte : relisez bien le corrigé';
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

  var FORMAT_JOUR = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Paris' });

  function jourParis(ms) { return FORMAT_JOUR.format(new Date(ms)); }   // AAAA-MM-JJ

  // Semaine ISO 8601 de la date de Paris : 'AAAA-Www'.
  function semaineParis(ms) {
    var m = jourParis(ms).split('-').map(Number);
    var d = new Date(Date.UTC(m[0], m[1] - 1, m[2]));
    var jour = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - jour);   // jeudi de la semaine : donne l'année ISO
    var an = d.getUTCFullYear();
    var n = Math.ceil(((d - Date.UTC(an, 0, 1)) / 86400000 + 1) / 7);
    return an + '-W' + (n < 10 ? '0' : '') + n;
  }

  function arrondi1(x) { return Math.round(x * 10) / 10; }

  function etatSaisonVide(saison) {
    return {
      saison_id: saison.id, chapitre: saison.chapitre, index: 0, ps: 0, promo: null, attente: 0,
      comptes_du_jour: { jour: null, n: 0 }, exercices_comptes: 0, porte_signalee: false, objectif_vu: false
    };
  }

  // Saison dont le chapitre est celui de l'événement et dont une période contient rendue_a.
  function saisonDe(evt, saisons) {
    if (evt.promo) {
      for (var i = 0; i < saisons.length; i++) if (saisons[i].id === evt.promo.saison_id) return saisons[i];
      return null;
    }
    for (var j = 0; j < saisons.length; j++) {
      var s = saisons[j];
      if (String(s.chapitre) !== String(evt.chapitre)) continue;
      var dedans = (s.periodes || []).some(function (p) { return evt.rendue_a >= p.debut && (p.fin === null || p.fin === undefined || evt.rendue_a <= p.fin); });
      if (dedans) return s;
    }
    return null;
  }

  // Rejoue tous les événements d'un étudiant et renvoie l'état complet (format CdC §4.2, sans
  // classe_id, etudiant_id ni maj_a). Déterministe : le résultat ne dépend que du contenu.
  function rejouer(evenements, saisons, options) {
    options = options || {};
    var objectif = options.objectif === undefined ? null : options.objectif;
    var vus = options.vus || {};
    saisons = (saisons || []).slice().sort(function (a, b) { return (a.ouverte_a || 0) - (b.ouverte_a || 0) || (a.id < b.id ? -1 : 1); });

    // Dédoublonnage par id (copie renotée) : on garde le dernier, rendue_a le plus grand, à égalité le dernier du tableau.
    var parId = {};
    (evenements || []).forEach(function (e) {
      var prec = parId[e.id];
      if (!prec || e.rendue_a >= prec.rendue_a) parId[e.id] = e;
    });
    var evts = Object.keys(parId).map(function (k) { return parId[k]; })
      .filter(function (e) { return !e.annule && (e.vide || (typeof e.s === 'number' && isFinite(e.s))); })
      .sort(function (a, b) { return a.rendue_a - b.rendue_a || (a.id < b.id ? -1 : (a.id > b.id ? 1 : 0)); });

    var theta = { global: THETA_DEPART, n: 0, chapitres: {} };
    var etats = {};          // saison.id -> état de la saison
    var effets = {};
    var gains = [];

    evts.forEach(function (evt) {
      var saison = saisonDe(evt, saisons);
      var etat = null;
      if (saison) { etat = etats[saison.id] || (etats[saison.id] = etatSaisonVide(saison)); }
      var reglages = saison ? (saison.reglages || REGLAGES_DEFAUT) : REGLAGES_DEFAUT;
      var fx = [];

      // Promotion : une copie vide compte comme tentative non réussie, sans toucher θ ni b.
      if (evt.vide && !(evt.promo && etat)) return;

      var cle = 'ch' + evt.chapitre;
      var tCh = theta.chapitres[cle] || { t: theta.global, n: 0 };
      var tAvant = tCh.t;      // E, fDiff et fÉcart utilisent θ du chapitre AVANT sa mise à jour

      if (!evt.vide) {
        var E = attendu(tAvant, evt.b_au_moment);
        tCh.t += kTheta(tCh.n) * (evt.s - E);
        tCh.n++;
        theta.chapitres[cle] = tCh;
        theta.global += kTheta(theta.n) / 2 * (evt.s - E);
        theta.n++;
      }

      if (!etat) return;     // pas de saison : θ seul (D2)
      var avant = etat.index;

      if (evt.promo) {
        var p = etat.promo;
        if (!p) {
          p = etat.promo = {
            palier_vise: evt.promo.palier_vise, niveau: evt.promo.niveau !== undefined ? evt.promo.niveau : PORTES[evt.promo.palier_vise],
            seuil: evt.promo.seuil || reglages.seuil_promo || 0.6, resultats: []
          };
        }
        p.resultats.push(!evt.vide && evt.s >= p.seuil);
        etat.exercices_comptes += evt.vide ? 0 : 1;
        var ok = p.resultats.filter(Boolean).length, ko = p.resultats.length - ok;
        if (ok >= 2) {
          if (etat.index < INDEX_MAITRE) etat.index++;
          etat.ps = 0; etat.promo = null; etat.porte_signalee = false;
          fx.push({ type: 'promo_gagnee', palier_vise: p.palier_vise, index: etat.index, libelle: emblemeDe(etat.index).libelle });
        } else if (ko >= 2) {
          etat.ps = 75; etat.attente = reglages.attente_apres_promo; etat.promo = null; etat.porte_signalee = false;
          fx.push({ type: 'promo_manquee', palier_vise: p.palier_vise });
        }
      } else {
        if (etat.attente > 0) etat.attente--;
        var jour = jourParis(evt.rendue_a);
        if (etat.comptes_du_jour.jour !== jour) etat.comptes_du_jour = { jour: jour, n: 0 };
        var f = facteurs(tAvant, evt.b_au_moment, etat.index);
        var fPlafond = etat.comptes_du_jour.n < reglages.plafond_jour ? 1 : 0.25;
        var fSerie = 1;
        var brut = base(reglages) * (0.5 + evt.s) * f.fDiff * f.fEcart * fPlafond * fSerie;
        etat.comptes_du_jour.n++;
        etat.exercices_comptes++;
        etat.ps += brut;
        var affiche = arrondi5(brut);
        fx.push({ type: 'gain', brut: brut, affiche: affiche, message: messageDe(evt.s) });
        gains.push({ copie_id: evt.id, gain_affiche: affiche, message: messageDe(evt.s), a: evt.rendue_a, vu: !!vus[evt.id] });
        while (etat.ps >= 100 && etat.index < INDEX_MAITRE) {
          var porte = porteAvant(etat.index);
          if (porte) {
            etat.ps = 100;
            if (!etat.porte_signalee) { etat.porte_signalee = true; fx.push({ type: 'porte', palier_vise: porte }); }
            break;
          }
          var palierAvant = emblemeDe(etat.index).palier;
          etat.index++; etat.ps -= 100;
          var nouveau = emblemeDe(etat.index);
          fx.push(nouveau.palier !== palierAvant
            ? { type: 'palier', palier: nouveau.palier, index: etat.index, libelle: nouveau.libelle }
            : { type: 'division', index: etat.index, libelle: nouveau.libelle });
        }
      }

      if (objectif !== null && objectif !== undefined && !etat.objectif_vu && avant < objectif && etat.index >= objectif) {
        etat.objectif_vu = true;
        fx.push({ type: 'objectif_atteint', index: etat.index });
      }
      effets[evt.id] = fx;
    });

    function sortieSaison(saison) {
      var e = etats[saison.id] || etatSaisonVide(saison);
      return {
        saison_id: e.saison_id, chapitre: e.chapitre, index: e.index,
        ps: e.ps < 100 ? Math.min(99, Math.round(e.ps)) : Math.round(e.ps),
        promo: e.promo ? { palier_vise: e.promo.palier_vise, niveau: e.promo.niveau, seuil: e.promo.seuil, resultats: e.promo.resultats.slice() } : null,
        attente: e.attente, comptes_du_jour: { jour: e.comptes_du_jour.jour, n: e.comptes_du_jour.n }, exercices_comptes: e.exercices_comptes
      };
    }

    var ouverte = null, emblemes = [], promoEnCours = null;
    saisons.forEach(function (s) {
      var e = etats[s.id];
      if (s.etat === 'ouverte') ouverte = ouverte || sortieSaison(s);
      else if (e && e.exercices_comptes >= 1) {
        var periodes = s.periodes || [];
        var fin = periodes.length ? periodes[periodes.length - 1].fin : null;
        emblemes.push({ saison_id: s.id, chapitre: s.chapitre, index: e.index, fermee_a: fin === undefined ? null : fin });
      }
      if (e && e.promo && (!promoEnCours || s.etat === 'ouverte')) {
        promoEnCours = { saison_id: s.id, palier_vise: e.promo.palier_vise, niveau: e.promo.niveau, seuil: e.promo.seuil,
          resultats: e.promo.resultats.slice(), essais_ouverts: 3 - e.promo.resultats.length };
      }
    });
    emblemes.sort(function (a, b) { return (a.fermee_a || 0) - (b.fermee_a || 0) || (a.saison_id < b.saison_id ? -1 : 1); });

    var chapitres = {};
    Object.keys(theta.chapitres).forEach(function (k) { chapitres[k] = { t: arrondi1(theta.chapitres[k].t), n: theta.chapitres[k].n }; });

    return {
      saison: ouverte,
      emblemes: emblemes,
      theta: { global: arrondi1(theta.global), n: theta.n, chapitres: chapitres },
      derniers_gains: gains.slice(-10).reverse(),
      objectif: objectif === undefined ? null : objectif,
      effets_par_copie: effets,
      promo_en_cours: promoEnCours
    };
  }

  // Le bouton « Lancer ma promo » est-il disponible ? etatSaison = `saison` renvoyée par rejouer.
  function peutLancerPromo(etatSaison) {
    if (!etatSaison) return { ok: false, raison: 'pas_de_saison', palier_vise: null };
    var palier = porteAvant(etatSaison.index);
    if (etatSaison.promo || etatSaison.promo_lancee) return { ok: false, raison: 'promo_en_cours', palier_vise: palier };
    if (etatSaison.index >= INDEX_MAITRE) return { ok: false, raison: 'maitre', palier_vise: null };
    if (palier && etatSaison.attente > 0) return { ok: false, raison: 'attente', palier_vise: palier, restant: etatSaison.attente };
    if (!palier || etatSaison.ps < 100) return { ok: false, raison: 'pas_a_la_porte', palier_vise: palier };
    return { ok: true, raison: null, palier_vise: palier };
  }

  // Niveau et seuil des exercices de promotion ; dispo = { 2: n, 3: n, 4: n, 5: n }.
  function niveauPromo(palierVise, dispo) {
    dispo = dispo || {};
    var exige = PORTES[palierVise];
    // Au moins 1 exercice au niveau exigé : on le garde (le même peut revenir jusqu'à 3 fois), seuil normal.
    if ((dispo[exige] || 0) >= 1) return { niveau: exige, seuil: 0.6 };
    for (var n = exige - 1; n >= 2; n--) if ((dispo[n] || 0) >= 1) return { niveau: n, seuil: 0.75 };
    return null;
  }

  return {
    PALIERS: PALIERS, LIBELLES: LIBELLES, PORTES: PORTES, INDEX_MAITRE: INDEX_MAITRE,
    REGLAGES_DEFAUT: REGLAGES_DEFAUT, THETA_DEPART: THETA_DEPART,
    bInitial: bInitial, attendu: attendu, kTheta: kTheta, kCase: kCase, estVide: estVide,
    emblemeDe: emblemeDe, refPalier: refPalier, porteAvant: porteAvant, messageDe: messageDe,
    arrondi5: arrondi5, base: base, facteurs: facteurs, jourParis: jourParis, semaineParis: semaineParis,
    rejouer: rejouer, peutLancerPromo: peutLancerPromo, niveauPromo: niveauPromo
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirRang;
