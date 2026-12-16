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

  // Semaine ISO 8601 d'un jour 'AAAA-MM-JJ' : 'AAAA-Www'.
  function semaineDeJour(jour) {
    var m = jour.split('-').map(Number);
    var d = new Date(Date.UTC(m[0], m[1] - 1, m[2]));
    var j = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - j);   // jeudi de la semaine : donne l'année ISO
    var an = d.getUTCFullYear();
    var n = Math.ceil(((d - Date.UTC(an, 0, 1)) / 86400000 + 1) / 7);
    return an + '-W' + (n < 10 ? '0' : '') + n;
  }

  // Semaine ISO 8601 de la date de Paris : 'AAAA-Www'.
  function semaineParis(ms) { return semaineDeJour(jourParis(ms)); }

  // Lundi (AAAA-MM-JJ) d'une semaine 'AAAA-Www'.
  function lundiDe(semaine) {
    var m = /^(\d+)-W(\d+)$/.exec(semaine);
    var jan4 = Date.UTC(+m[1], 0, 4);
    var dow = new Date(jan4).getUTCDay() || 7;
    return new Date(jan4 - (dow - 1) * 86400000 + (+m[2] - 1) * 7 * 86400000).toISOString().slice(0, 10);
  }

  function decaleSemaine(semaine, nb) {
    var t = Date.parse(lundiDe(semaine) + 'T00:00:00Z') + nb * 7 * 86400000;
    return semaineDeJour(new Date(t).toISOString().slice(0, 10));
  }
  function semaineAvant(semaine) { return decaleSemaine(semaine, -1); }
  function semaineApres(semaine) { return decaleSemaine(semaine, 1); }

  // Une semaine qui intersecte une pause (jours de Paris, bornes incluses) est neutre.
  function semaineNeutre(semaine, pauses) {
    var lundi = lundiDe(semaine), dimanche = new Date(Date.parse(lundi + 'T00:00:00Z') + 6 * 86400000).toISOString().slice(0, 10);
    return (pauses || []).some(function (p) {
      var d = jourParis(p.debut), f = (p.fin === null || p.fin === undefined) ? '9999-12-31' : jourParis(p.fin);
      return d <= dimanche && f >= lundi;
    });
  }

  function arrondi1(x) { return Math.round(x * 10) / 10; }

  function etatSaisonVide(saison) {
    return {
      saison_id: saison.id, chapitre: saison.chapitre, index: 0, ps: 0, promo: null, attente: 0,
      comptes_du_jour: { jour: null, n: 0 }, exercices_comptes: 0, porte_signalee: false, objectif_vu: false, promo_manquee_vue: false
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
      if (periodeContient(s, evt.rendue_a)) return s;
    }
    return null;
  }

  function periodeContient(saison, t) {
    return (saison.periodes || []).some(function (p) { return t >= p.debut && (p.fin === null || p.fin === undefined || t <= p.fin); });
  }

  // Saison (quel que soit son chapitre) dont une période contient t : celle qui reçoit les PS de quête.
  function saisonActiveA(t, saisons) {
    for (var i = 0; i < saisons.length; i++) if (periodeContient(saisons[i], t)) return saisons[i];
    return null;
  }

  // Rang de l'année (CdC §3.6) : moyenne arrondie des N = plafond(2/3 × chapitres) meilleurs emblèmes de fin de saison.
  function rangAnnee(emblemes) {
    if (!emblemes || !emblemes.length) return null;
    var n = Math.max(1, Math.ceil(2 * emblemes.length / 3));
    var tri = emblemes.map(function (e) { return e.index; }).sort(function (a, b) { return b - a; }).slice(0, n);
    var somme = tri.reduce(function (a, x) { return a + x; }, 0);
    return { index: Math.round(somme / n), chapitres_comptes: emblemes.length };
  }

  // Série (D5). estActive / estNeutre : prédicats sur une semaine ISO.
  // run = semaines non neutres actives consécutives avant la semaine courante (les neutres sont sautées).
  function serieImpl(estActive, estNeutre, courante) {
    var run = 0, w = courante;
    for (var garde = 0; garde < 520; garde++) {
      w = semaineAvant(w);
      if (estNeutre(w)) continue;
      if (estActive(w)) run++; else break;
    }
    var longueur = run + (!estNeutre(courante) && estActive(courante) ? 1 : 0);
    return { longueur: longueur, bonus: run >= 3 ? 1.1 : 1 };
  }

  function serie(semainesActives, semainesNeutres, semaineCourante) {
    var act = semainesActives || [], neu = semainesNeutres || [];
    return serieImpl(function (w) { return act.indexOf(w) !== -1; }, function (w) { return neu.indexOf(w) !== -1; }, semaineCourante);
  }

  // Quêtes d'une semaine (D6). chapitresTheta = θ des chapitres au lundi 00 h de Paris de la semaine ;
  // le chapitre de la quête personnelle est donc figé pour toute la semaine.
  function definirQuetes(chapitresTheta, chapitreSaison) {
    var exclu = chapitreSaison === null || chapitreSaison === undefined ? null : 'ch' + chapitreSaison;
    var choix = null;
    Object.keys(chapitresTheta || {}).sort().forEach(function (k) {
      var c = chapitresTheta[k];
      if (k === exclu || !(c.n >= 1)) return;
      if (choix === null || c.t < chapitresTheta[choix].t) choix = k;
    });
    var perso = choix
      ? { id: 'perso', libelle: 'Rendez 2 exercices du chapitre ' + choix.slice(2), cible: 2, fait: 0, achevee: false, chapitre: choix.slice(2) }
      : { id: 'perso', libelle: 'Rendez 2 exercices de niveau 3', cible: 2, fait: 0, achevee: false };
    return [{ id: 'commune', libelle: 'Rendez 3 exercices cette semaine', cible: 3, fait: 0, achevee: false }, perso];
  }

  function copieQuetes(l) { return l.map(function (q) { return Object.assign({}, q); }); }

  // Rejoue tous les événements d'un étudiant et renvoie l'état complet (format CdC §4.2, sans
  // classe_id, etudiant_id ni maj_a). Déterministe : le résultat ne dépend que du contenu.
  // options : { objectif, pauses: [{debut, fin}], vus, classe: { taille, tailles_semaine?, comptes_semaine, reglages? }, maintenant? }
  function rejouer(evenements, saisons, options) {
    options = options || {};
    var objectif = options.objectif === undefined ? null : options.objectif;
    var vus = options.vus || {};
    var pauses = options.pauses || [];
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

    // Exercices comptés par semaine (D5), tous chapitres confondus, et dernier rendu de chaque semaine.
    var comptesSem = {}, derniereSem = {};
    evts.forEach(function (e) {
      if (e.vide) return;
      var w = semaineParis(e.rendue_a);
      comptesSem[w] = (comptesSem[w] || 0) + 1;
      derniereSem[w] = e.rendue_a;
    });
    var neutres = {};
    function estNeutre(w) { return w in neutres ? neutres[w] : (neutres[w] = semaineNeutre(w, pauses)); }
    function activePassee(w) { return (comptesSem[w] || 0) >= 3; }

    var theta = { global: THETA_DEPART, n: 0, chapitres: {} };
    var etats = {};          // saison.id -> état de la saison
    var effets = {}, ordre = [];
    var gains = [];
    var thetaSem = {}, quetesSem = {}, bonusSem = {}, courant = {};
    var badges = {}, listeBadges = [];
    var semCourante = null;

    function ajouterBadge(id, libelle, chapitre, a) {
      if (badges[id]) return;
      var b = { id: id, libelle: libelle, obtenu_a: a };
      if (chapitre !== null && chapitre !== undefined) b.chapitre = chapitre;
      badges[id] = b; listeBadges.push(b);
    }

    // Montée de division / de palier ; bloque à 100 PS devant une porte.
    function monter(etat, fx) {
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

    function verifierObjectif(etat, avant, fx) {
      if (objectif !== null && objectif !== undefined && !etat.objectif_vu && avant < objectif && etat.index >= objectif) {
        etat.objectif_vu = true;
        fx.push({ type: 'objectif_atteint', index: etat.index });
      }
    }

    evts.forEach(function (evt) {
      var saison = saisonDe(evt, saisons);
      var etat = null;
      if (saison) { etat = etats[saison.id] || (etats[saison.id] = etatSaisonVide(saison)); }
      var reglages = saison ? (saison.reglages || REGLAGES_DEFAUT) : REGLAGES_DEFAUT;
      var fx = [];

      // Nouvelle semaine : θ au lundi 00 h (avant tout événement de la semaine), quêtes figées, bonus de série.
      var sem = semaineParis(evt.rendue_a);
      if (sem !== semCourante) {
        semCourante = sem;
        var instantane = {};
        Object.keys(theta.chapitres).forEach(function (k) { instantane[k] = { t: theta.chapitres[k].t, n: theta.chapitres[k].n }; });
        thetaSem[sem] = instantane;
        var sa = saisonActiveA(evt.rendue_a, saisons);
        quetesSem[sem] = definirQuetes(instantane, sa ? sa.chapitre : null);
        bonusSem[sem] = serieImpl(activePassee, estNeutre, sem).bonus;
      }

      // Toute copie rejouée a ses effets, même vides (copie vide, hors saison) : le bandeau de
      // l'étudiant dit « corrigée » au lieu d'attendre 3 min un effet qui ne viendra pas.
      effets[evt.id] = fx; ordre.push(evt.id);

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
        if (tCh.t >= 1150 && tCh.n >= 8) ajouterBadge('maitrise_' + cle, 'Maîtrise · Ch ' + evt.chapitre, String(evt.chapitre), evt.rendue_a);
        courant[sem] = (courant[sem] || 0) + 1;
        if (courant[sem] === 3 && !estNeutre(sem) && serieImpl(function (w) { return w === sem ? true : activePassee(w); }, estNeutre, sem).longueur >= 4) {
          ajouterBadge('regulier', 'Régulier', null, evt.rendue_a);
        }
      }

      var avant = 0;
      if (etat) {
        avant = etat.index;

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
            if (etat.promo_manquee_vue) ajouterBadge('resilience', 'Résilience', null, evt.rendue_a);
          } else if (ko >= 2) {
            etat.ps = 75; etat.attente = reglages.attente_apres_promo; etat.promo = null; etat.porte_signalee = false;
            etat.promo_manquee_vue = true;
            fx.push({ type: 'promo_manquee', palier_vise: p.palier_vise });
          }
        } else {
          if (etat.attente > 0) etat.attente--;
          var jour = jourParis(evt.rendue_a);
          if (etat.comptes_du_jour.jour !== jour) etat.comptes_du_jour = { jour: jour, n: 0 };
          var f = facteurs(tAvant, evt.b_au_moment, etat.index);
          var fPlafond = etat.comptes_du_jour.n < reglages.plafond_jour ? 1 : 0.25;
          var fSerie = bonusSem[sem];
          var brut = base(reglages) * (0.5 + evt.s) * f.fDiff * f.fEcart * fPlafond * fSerie;
          etat.comptes_du_jour.n++;
          etat.exercices_comptes++;
          etat.ps += brut;
          var affiche = arrondi5(brut);
          fx.push({ type: 'gain', brut: brut, affiche: affiche, message: messageDe(evt.s) });
          gains.push({ copie_id: evt.id, gain_affiche: affiche, message: messageDe(evt.s), a: evt.rendue_a, vu: !!vus[evt.id] });
          monter(etat, fx);
        }
        verifierObjectif(etat, avant, fx);
      }

      // Quêtes de la semaine (D6) : chacune rapporte 0,5 × base une fois, sur la saison ouverte à cet instant.
      if (!evt.vide) {
        quetesSem[sem].forEach(function (q) {
          if (q.achevee) return;
          var compte = q.id === 'commune' || (q.chapitre ? String(evt.chapitre) === q.chapitre : evt.difficulte === 3);
          if (!compte) return;
          q.fait = Math.min(q.cible, q.fait + 1);
          if (q.fait < q.cible) return;
          q.achevee = true;
          var cible = saisonActiveA(evt.rendue_a, saisons);
          if (!cible) { fx.push({ type: 'quete', id: q.id, gain_affiche: 0 }); return; }
          var cibleEtat = etats[cible.id] || (etats[cible.id] = etatSaisonVide(cible));
          var gainQ = 0.5 * base(cible.reglages || REGLAGES_DEFAUT);
          var avantQ = cibleEtat.index;
          cibleEtat.ps += gainQ;
          fx.push({ type: 'quete', id: q.id, gain_affiche: arrondi5(gainQ) });
          monter(cibleEtat, fx);
          verifierObjectif(cibleEtat, avantQ, fx);
        });
      }

    });

    // Raid de classe réussi (D7) : badge si l'étudiant a rendu au moins 1 exercice cette semaine-là.
    var cl = options.classe || null;
    if (cl && cl.comptes_semaine) {
      Object.keys(comptesSem).sort().some(function (w) {
        var taille = cl.tailles_semaine && cl.tailles_semaine[w] !== undefined ? cl.tailles_semaine[w] : cl.taille;
        if (!raid(cl.comptes_semaine[w] || 0, taille, cl.reglages || REGLAGES_DEFAUT).reussi) return false;
        ajouterBadge('raid', 'Raid de classe', null, derniereSem[w]);
        return true;
      });
    }

    function sortieSaison(saison) {
      var e = etats[saison.id] || etatSaisonVide(saison);
      var cible = objectif !== null && objectif !== undefined ? objectif : Math.min(e.index + 1, INDEX_MAITRE);
      return {
        saison_id: e.saison_id, chapitre: e.chapitre, index: e.index,
        ps: e.ps < 100 ? Math.min(99, Math.round(e.ps)) : Math.round(e.ps),
        promo: e.promo ? { palier_vise: e.promo.palier_vise, niveau: e.promo.niveau, seuil: e.promo.seuil, resultats: e.promo.resultats.slice() } : null,
        attente: e.attente, comptes_du_jour: { jour: e.comptes_du_jour.jour, n: e.comptes_du_jour.n }, exercices_comptes: e.exercices_comptes,
        palier_vise: emblemeDe(cible).palier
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
    var thetaSemaines = {};
    Object.keys(thetaSem).forEach(function (w) {
      thetaSemaines[w] = {};
      Object.keys(thetaSem[w]).forEach(function (k) { thetaSemaines[w][k] = { t: arrondi1(thetaSem[w][k].t), n: thetaSem[w][k].n }; });
    });

    var semFin = options.maintenant !== undefined && options.maintenant !== null ? semaineParis(options.maintenant) : semCourante;
    var sr = semFin ? serieImpl(activePassee, estNeutre, semFin) : { longueur: 0, bonus: 1 };
    listeBadges.sort(function (a, b) { return a.obtenu_a - b.obtenu_a || (a.id < b.id ? -1 : 1); });

    var quetesSortie = {};
    Object.keys(quetesSem).forEach(function (w) { quetesSortie[w] = copieQuetes(quetesSem[w]); });

    return {
      saison: ouverte,
      emblemes: emblemes,
      theta: { global: arrondi1(theta.global), n: theta.n, chapitres: chapitres },
      derniers_gains: gains.slice(-10).reverse(),
      objectif: objectif === undefined ? null : objectif,
      effets_par_copie: effets,
      effets_ordre: ordre,
      promo_en_cours: promoEnCours,
      series: { comptes: comptesSem, dernieres: derniereSem, pauses: pauses.map(function (p) { return { debut: p.debut, fin: p.fin === undefined ? null : p.fin }; }),
        semaine: semFin, longueur: sr.longueur, bonus: sr.bonus },
      quetes_semaine: quetesSortie,
      theta_semaines: thetaSemaines,
      badges: listeBadges,
      classe: cl
    };
  }

  // Quêtes d'une semaine : celles du rejeu si la semaine a des événements, sinon quêtes à zéro
  // calculées sur le θ au lundi de cette semaine (le plus proche instantané suivant, sinon θ final).
  function quetes(etat, semaine) {
    if (etat.quetes_semaine && etat.quetes_semaine[semaine]) return copieQuetes(etat.quetes_semaine[semaine]);
    var cles = Object.keys(etat.theta_semaines || {}).filter(function (w) { return w >= semaine; }).sort();
    var chapitres = cles.length ? etat.theta_semaines[cles[0]] : etat.theta.chapitres;
    return definirQuetes(chapitres, etat.saison ? etat.saison.chapitre : null);
  }

  // Raid de classe (D7) : objectif = raid_par_etudiant × étudiants actifs ; le compteur est commun, sans noms.
  function raid(compteClasse, tailleClasse, reglages) {
    var par = (reglages && reglages.raid_par_etudiant) || REGLAGES_DEFAUT.raid_par_etudiant;
    var objectif = par * (tailleClasse || 0);
    return { objectif: objectif, fait: compteClasse || 0, reussi: objectif > 0 && (compteClasse || 0) >= objectif };
  }

  // Exercices comptés de la classe par semaine, à partir des événements bruts (copie renotée dédoublonnée par id).
  function comptesSemaineClasse(evenementsClasse) {
    var parId = {};
    (evenementsClasse || []).forEach(function (e) {
      var prec = parId[e.id];
      if (!prec || e.rendue_a >= prec.rendue_a) parId[e.id] = e;
    });
    var comptes = {};
    Object.keys(parId).forEach(function (k) {
      var e = parId[k];
      if (e.annule || e.vide || !(typeof e.s === 'number' && isFinite(e.s))) return;
      var w = semaineParis(e.rendue_a);
      comptes[w] = (comptes[w] || 0) + 1;
    });
    return comptes;
  }

  // Raid d'une semaine calculé à la volée (jamais lu dans une valeur stockée).
  function raidDeLaSemaine(evenementsClasse, semaine, tailleClasse, reglages) {
    return raid(comptesSemaineClasse(evenementsClasse)[semaine] || 0, tailleClasse, reglages);
  }

  // Badges de l'étudiant (D8). raidsReussis : semaines de raid réussies de la classe (chaînes), en plus de celles de options.classe.
  function badges(etat, raidsReussis) {
    var liste = (etat.badges || []).map(function (b) { return Object.assign({}, b); });
    if (!liste.some(function (b) { return b.id === 'raid'; }) && raidsReussis && raidsReussis.length) {
      var comptes = (etat.series && etat.series.comptes) || {};
      var ok = raidsReussis.slice().sort().filter(function (w) { return (comptes[w] || 0) >= 1; });
      if (ok.length) {
        liste.push({ id: 'raid', libelle: 'Raid de classe', obtenu_a: (etat.series.dernieres || {})[ok[0]] || null });
      }
    }
    return liste;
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

  // Suite d'une série de promotion lancée (serveur, nextTrainingExercise et startPromotion).
  // essais : copies de la série dans l'ordre, { copie_id, en_cours, s (0..1, null sans note), vide,
  // annule (événement retiré du jeu), bloquee (pré-correction en échec ou en pause) }.
  // Même règle que rejouer : réussi si non vide et S ≥ seuil ; une copie vide compte comme un essai
  // non réussi (C19). Trois copies au plus : une 4e ouvrirait une seconde série au rejeu.
  function suitePromo(essais, seuil) {
    essais = essais || [];
    var enCours = essais.filter(function (e) { return e.en_cours; })[0];
    if (enCours) return { action: 'reprendre', copie_id: enCours.copie_id };
    var ok = 0, ko = 0;
    essais.forEach(function (e) {
      if (e.en_cours || e.annule || typeof e.s !== 'number') return;
      if (!e.vide && e.s >= seuil) ok++; else ko++;
    });
    if (ok >= 2 || ko >= 2) return { action: 'terminee', gagnee: ok >= 2 };
    var attente = essais.filter(function (e) { return !e.en_cours && !e.annule && typeof e.s !== 'number'; });
    if (attente.length) return { action: 'attendre', copie_id: attente[0].copie_id, bloquee: attente.some(function (e) { return !!e.bloquee; }) };
    if (essais.length >= 3) return { action: 'terminee', gagnee: false, incomplete: true };
    return { action: 'nouvel_essai', essai: essais.length + 1 };
  }

  // Exercice d'un essai de promotion parmi candidats [{ id }] (déjà filtrés : chapitre, niveau,
  // actifs, hors papier, hors cours). Jamais fait d'abord (au hasard) ; sinon hors de la série, le
  // moins récent dans l'historique ; sinon (banque d'un seul exercice) le moins utilisé de la série.
  function exercicePromo(candidats, historiqueIds, serieIds, rng) {
    var c = candidats || [], hist = historiqueIds || [], serie = serieIds || [];
    if (!c.length) return null;
    var jamais = c.filter(function (x) { return hist.indexOf(x.id) === -1 && serie.indexOf(x.id) === -1; });
    if (jamais.length) return jamais[Math.min(jamais.length - 1, Math.floor((rng ? rng() : Math.random()) * jamais.length))].id;
    function anciennete(x) { var i = hist.indexOf(x.id); return i === -1 ? Infinity : i; }
    function usages(x) { return serie.filter(function (id) { return id === x.id; }).length; }
    return c.slice().sort(function (a, b) { return usages(a) - usages(b) || anciennete(a) - anciennete(b) || (a.id < b.id ? -1 : 1); })[0].id;
  }

  // Choix adaptatif (D9) : parmi les candidats libres, celui dont la réussite attendue E est la plus proche de 0,7 ;
  // tirage au hasard parmi ceux dont E est dans [0,6 ; 0,8]. θ par chapitre sous 'ch05' (θ de rejouer ou carte simple) ;
  // b de la case sous 'ch05_3' (b initial du niveau si la case est inconnue). Chapitre jamais travaillé :
  // θ global, comme rejouer (seulement s'il a été estimé : au moins un événement, theta.n ≥ 1).
  // Aucun θ connu → null (le tirage habituel continue).
  function choisirAdaptatif(candidats, theta, cases, rng) {
    if (!candidats || !candidats.length || !theta) return null;
    var chapitres = theta.chapitres || theta;
    var global = theta.chapitres && typeof theta.global === 'number' && isFinite(theta.global) && theta.n >= 1 ? theta.global : null;
    var evalues = [];
    candidats.forEach(function (c) {
      var th = chapitres['ch' + c.chapitre];
      var t = th !== null && typeof th === 'object' ? th.t : th;
      if ((t === undefined || t === null) && global !== null) t = global;
      if (typeof t !== 'number' || !isFinite(t)) return;
      var cas = cases && cases['ch' + c.chapitre + '_' + c.difficulte];
      var b = cas && typeof cas.b === 'number' ? cas.b : bInitial(c.difficulte);
      evalues.push({ id: c.id, e: attendu(t, b) });
    });
    if (!evalues.length) return null;
    var zone = evalues.filter(function (x) { return x.e >= 0.6 && x.e <= 0.8; });
    if (zone.length) return zone[Math.min(zone.length - 1, Math.floor((rng ? rng() : Math.random()) * zone.length))].id;
    var meilleur = evalues[0];
    evalues.forEach(function (x) { if (Math.abs(x.e - 0.7) < Math.abs(meilleur.e - 0.7)) meilleur = x; });
    return meilleur.id;
  }

  // Ce que l'étudiant reçoit : jamais de θ ni de b (ni le gain brut, qui révélerait la note).
  function vuePublique(etat, maintenant) {
    maintenant = maintenant === undefined || maintenant === null ? Date.now() : maintenant;
    var sem = semaineParis(maintenant), jour = jourParis(maintenant);
    var s = etat.saison;
    var promo = etat.promo_en_cours && s && etat.promo_en_cours.saison_id === s.saison_id
      ? { palier_vise: etat.promo_en_cours.palier_vise, niveau: etat.promo_en_cours.niveau, seuil: etat.promo_en_cours.seuil,
        resultats: etat.promo_en_cours.resultats.slice(), essais_ouverts: etat.promo_en_cours.essais_ouverts }
      : null;
    var saison = s ? {
      chapitre: s.chapitre, embleme: emblemeDe(s.index), ps: s.ps, progression: Math.min(100, s.ps), promo: promo,
      peut_promo: peutLancerPromo(s),
      comptes_du_jour: { jour: jour, n: s.comptes_du_jour.jour === jour ? s.comptes_du_jour.n : 0 },
      exercices_comptes: s.exercices_comptes
    } : null;
    var ra = rangAnnee(etat.emblemes);
    var objectif = etat.objectif !== null && etat.objectif !== undefined ? { embleme: emblemeDe(etat.objectif) } : null;
    var palier = s ? s.palier_vise : (objectif ? objectif.embleme.palier : null);
    var sr = etat.series
      ? serieImpl(function (w) { return ((etat.series.comptes || {})[w] || 0) >= 3; }, function (w) { return semaineNeutre(w, etat.series.pauses); }, sem)
      : { longueur: 0, bonus: 1 };
    var cl = etat.classe;
    var effets = {};
    (etat.effets_ordre || []).slice(-10).forEach(function (id) {
      effets[id] = etat.effets_par_copie[id].map(function (x) { var c = Object.assign({}, x); delete c.brut; return c; });
    });
    return {
      saison: saison,
      annee: ra ? { embleme: emblemeDe(ra.index), chapitres_comptes: ra.chapitres_comptes } : null,
      objectif: objectif,
      palier_vise: palier,
      collection: (etat.emblemes || []).map(function (e) { return { saison_id: e.saison_id, chapitre: e.chapitre, fermee_a: e.fermee_a, embleme: emblemeDe(e.index) }; }),
      badges: badges(etat, null),
      quetes: quetes(etat, sem),
      serie: { longueur: sr.longueur, bonus: sr.bonus },
      raid: cl && cl.comptes_semaine ? raid(cl.comptes_semaine[sem] || 0, cl.tailles_semaine && cl.tailles_semaine[sem] !== undefined ? cl.tailles_semaine[sem] : cl.taille, cl.reglages) : null,
      gains_non_vus: (etat.derniers_gains || []).filter(function (g) { return !g.vu; })
        .map(function (g) { return { copie_id: g.copie_id, gain_affiche: g.gain_affiche, message: g.message, a: g.a }; }),
      en_attente: etat.en_attente || 0,
      effets_par_copie: effets
    };
  }

  function mediane(liste) {
    if (!liste.length) return null;
    var t = liste.slice().sort(function (a, b) { return a - b; }), m = Math.floor(t.length / 2);
    return t.length % 2 ? t[m] : (t[m - 1] + t[m]) / 2;
  }
  function moyenne(liste) { return liste.length ? liste.reduce(function (a, x) { return a + x; }, 0) / liste.length : null; }

  // Indicateurs du CdC §10. evenementsClasse : [{ id, etudiant_id, rendue_a, s, vide, annule }] ; copiesClasse : [{ s, vide }] ;
  // lancement : { a: ms, etudiants: [ids actifs], theta_depart: { id: θ global au lancement } }.
  function indicateurs(evenementsClasse, copiesClasse, lancement) {
    lancement = lancement || {};
    var parId = {};
    (evenementsClasse || []).forEach(function (e) {
      var prec = parId[e.id];
      if (!prec || e.rendue_a >= prec.rendue_a) parId[e.id] = e;
    });
    var evts = Object.keys(parId).map(function (k) { return parId[k]; })
      .filter(function (e) { return !e.annule && !e.vide && typeof e.s === 'number' && isFinite(e.s); });
    var etudiants = lancement.etudiants ? lancement.etudiants.slice() : [];
    var parSemaine = {};
    evts.forEach(function (e) {
      if (etudiants.indexOf(e.etudiant_id) === -1 && !lancement.etudiants) etudiants.push(e.etudiant_id);
      var w = semaineParis(e.rendue_a);
      var c = parSemaine[w] || (parSemaine[w] = {});
      c[e.etudiant_id] = (c[e.etudiant_id] || 0) + 1;
    });
    var semaines = [];
    var cles = Object.keys(parSemaine).sort();
    if (cles.length) for (var w = cles[0]; w <= cles[cles.length - 1]; w = semaineApres(w)) semaines.push(w);

    // Tiers de θ global au lancement (bas, milieu, haut) ; ignoré sans θ de départ.
    var th = lancement.theta_depart || null;
    var tiers = null;
    if (th) {
      var avecTheta = etudiants.filter(function (id) { return typeof th[id] === 'number'; }).sort(function (a, b) { return th[a] - th[b] || (a < b ? -1 : 1); });
      if (avecTheta.length) {
        tiers = { bas: [], milieu: [], haut: [] };
        avecTheta.forEach(function (id, i) { tiers[['bas', 'milieu', 'haut'][Math.floor(i * 3 / avecTheta.length)]].push(id); });
      }
    }
    var lignes = semaines.map(function (w) {
      var c = parSemaine[w] || {};
      var comptes = etudiants.map(function (id) { return c[id] || 0; });
      var total = comptes.reduce(function (a, x) { return a + x; }, 0);
      var par = null;
      if (tiers) {
        par = {};
        Object.keys(tiers).forEach(function (k) { par[k] = tiers[k].length ? moyenne(tiers[k].map(function (id) { return c[id] || 0; })) : null; });
      }
      return { semaine: w, mediane: mediane(comptes), part_actifs: comptes.length ? comptes.filter(function (x) { return x >= 1; }).length / comptes.length : null, total: total, par_tiers: par };
    });

    // Avant / après le lancement : 4 semaines au plus de chaque côté.
    var semLancement = lancement.a !== undefined && lancement.a !== null ? semaineParis(lancement.a) : null;
    var avant = [], apres = [];
    if (semLancement) {
      lignes.forEach(function (l) { (l.semaine < semLancement ? avant : apres).push(l); });
      avant = avant.slice(-4); apres = apres.slice(0, 4);
    }
    var mAvant = avant.length ? moyenne(avant.map(function (l) { return l.mediane; })) : null;
    var mApres = apres.length ? moyenne(apres.map(function (l) { return l.mediane; })) : null;
    var resumeTiers = null;
    if (tiers && semLancement) {
      resumeTiers = {};
      Object.keys(tiers).forEach(function (k) {
        var a = avant.map(function (l) { return l.par_tiers[k]; }).filter(function (x) { return x !== null; });
        var b = apres.map(function (l) { return l.par_tiers[k]; }).filter(function (x) { return x !== null; });
        resumeTiers[k] = { avant: moyenne(a), apres: moyenne(b) };
      });
    }
    var copies = copiesClasse || [];
    var vides = copies.filter(function (c) { return c.vide || (typeof c.s === 'number' && c.s < 0.05); }).length;
    return {
      semaines: lignes,
      mediane_avant: mAvant, mediane_apres: mApres,
      variation: mAvant !== null && mApres !== null && mAvant > 0 ? (mApres - mAvant) / mAvant : null,
      tiers: resumeTiers,
      part_veille_ds: null,   // impossible sans les dates de DS
      part_vides: copies.length ? vides / copies.length : null,
      courbe: lignes.map(function (l) { return { semaine: l.semaine, total: l.total }; })
    };
  }

  // HTML pur d'un emblème (widget étudiant et onglet enseignant) ; esc échappe le texte.
  function htmlEmbleme(index, taille, esc) {
    var e = emblemeDe(index);
    return '<img class="dv-rang-embleme" src="images/devoir/emblemes/' + e.fichier + '.webp" width="' + taille + '" height="' + taille + '" alt="' + esc(e.libelle) + '">';
  }

  return {
    PALIERS: PALIERS, LIBELLES: LIBELLES, PORTES: PORTES, INDEX_MAITRE: INDEX_MAITRE,
    REGLAGES_DEFAUT: REGLAGES_DEFAUT, THETA_DEPART: THETA_DEPART,
    bInitial: bInitial, attendu: attendu, kTheta: kTheta, kCase: kCase, estVide: estVide,
    emblemeDe: emblemeDe, refPalier: refPalier, porteAvant: porteAvant, messageDe: messageDe,
    arrondi5: arrondi5, base: base, facteurs: facteurs, jourParis: jourParis, semaineParis: semaineParis,
    semaineDeJour: semaineDeJour, lundiDe: lundiDe, semaineAvant: semaineAvant, semaineApres: semaineApres, semaineNeutre: semaineNeutre,
    rejouer: rejouer, peutLancerPromo: peutLancerPromo, niveauPromo: niveauPromo, suitePromo: suitePromo, exercicePromo: exercicePromo,
    rangAnnee: rangAnnee, serie: serie, quetes: quetes, raid: raid, comptesSemaineClasse: comptesSemaineClasse, raidDeLaSemaine: raidDeLaSemaine,
    badges: badges, choisirAdaptatif: choisirAdaptatif, vuePublique: vuePublique, indicateurs: indicateurs, htmlEmbleme: htmlEmbleme
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirRang;
