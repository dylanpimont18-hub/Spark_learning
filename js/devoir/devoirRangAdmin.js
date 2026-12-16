// Rangs de l'entraînement, côté enseignant : troisième onglet « Rangs » du suivi d'un entraînement
// (DevoirEntrainementAdmin._choisirOnglet), et case « Ouvrir la saison » à la création.
// Spec : docs/rang/CAHIER-DES-CHARGES-RANGS.md §6.5, §6.6 et §10.
// Partie pure (aucun DOM) : htmlOnglet(donnees, esc) et ses blocs, projection, lireReglages,
// pauseDepuisDates, htmlCaseSaison — testés sous Node (scripts/test-devoir-rang.js).
// Partie écran : htmlZone (appelée par DevoirEntrainementAdmin._htmlSuivi), chargement et actions,
// toutes par les fonctions rankAdmin et manageRankSeason (réservées à l'enseignant).
// θ (score caché) n'apparaît QUE dans cet onglet enseignant : jamais dans un fichier étudiant.
// Rien ici n'allume une classe sans un clic confirmé de l'enseignant.
var DevoirRangAdmin = {
  NIVEAUX: [2, 3, 4, 5],
  // Bornes des réglages d'une saison : les mêmes que le serveur (functions/src/rang.ts, BORNES_REGLAGES).
  BORNES: {
    exercices_attendus: { min: 3, max: 60, entier: true },
    plafond_jour: { min: 1, max: 20, entier: true },
    attente_apres_promo: { min: 0, max: 10, entier: true },
    coef_gain: { min: 0.5, max: 2, entier: false },
    raid_par_etudiant: { min: 1, max: 10, entier: true }
  },
  LIBELLES_REGLAGES: {
    exercices_attendus: 'Exercices attendus dans la saison (E)',
    plafond_jour: 'Exercices à plein gain par jour',
    attente_apres_promo: 'Attente après une promotion manquée (exercices)',
    coef_gain: 'Coefficient de gain',
    raid_par_etudiant: 'Raid : exercices par étudiant et par semaine'
  },

  // ── Petites fonctions pures ─────────────────────────────────────────────────
  _fr: function (n) { return DevoirOutils.fr(n); },
  _pourcent: function (x) { return Math.round(x * 100) + ' %'; },
  _date: function (ms) {
    return ms ? new Date(ms).toLocaleDateString('fr-FR', { timeZone: 'Europe/Paris', day: '2-digit', month: '2-digit', year: 'numeric' }) : '';
  },
  _dateHeure: function (ms) {
    return ms ? new Date(ms).toLocaleString('fr-FR', { timeZone: 'Europe/Paris', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
  },
  _pluriel: function (n, mot, motPluriel) { return n + ' ' + (n > 1 ? (motPluriel || mot + 's') : mot); },
  // Niveaux des exercices de promotion (décision de l'enseignant : 4 pour Or, Platine, Diamant ; 5 pour Maître).
  niveauxPromo: function () {
    var n = [];
    Object.keys(DevoirRang.PORTES).forEach(function (p) { var v = DevoirRang.PORTES[p]; if (n.indexOf(v) === -1) n.push(v); });
    return n.sort();
  },
  saisonOuverte: function (liste) {
    return ((liste && liste.saisons) || []).filter(function (s) { return s.etat === 'ouverte'; })[0] || null;
  },
  _dansSaison: function (saison, t) {
    return (saison.periodes || []).some(function (p) { return t >= p.debut && (p.fin === null || p.fin === undefined || t <= p.fin); });
  },

  // Projection de fin de saison (D4) : E exercices au gain moyen observé, depuis Fer IV à 0 PS.
  // Divisions franchies avec report ; à une porte (100 PS en division I), la promotion prend
  // 2 exercices (gagnée du premier coup) ; faute d'exercices restants, on reste à la porte.
  simulerSaison: function (psMoyen, exercices) {
    var R = DevoirRang;
    var index = 0, ps = 0, promos = 0, k = 0;
    if (!(psMoyen > 0) || !(exercices > 0)) return { index: 0, ps: 0, promos: 0 };
    while (k < exercices) {
      if (R.porteAvant(index) && ps >= 100) {
        if (exercices - k < 2) break;
        k += 2; index++; ps = 0; promos++;
        continue;
      }
      k++;
      ps += psMoyen;
      while (ps >= 100 && index < R.INDEX_MAITRE) {
        if (R.porteAvant(index)) { ps = 100; break; }
        index++; ps -= 100;
      }
    }
    return { index: index, ps: ps < 100 ? Math.min(99, Math.round(ps)) : Math.round(ps), promos: promos };
  },

  // PS moyen par exercice compté dans la saison ouverte : gains (effets « gain ») des exercices du
  // chapitre de la saison rendus pendant une de ses périodes, hors promotions, retirés et vides.
  // liste : réponse de rankAdmin « liste ». null sans saison ouverte.
  projection: function (liste) {
    var RA = DevoirRangAdmin;
    var s = RA.saisonOuverte(liste);
    if (!s) return null;
    var E = (s.reglages && s.reglages.exercices_attendus) || DevoirRang.REGLAGES_DEFAUT.exercices_attendus;
    var etats = {};
    (liste.etats || []).forEach(function (e) { etats[e.etudiant_id] = e; });
    var total = 0, n = 0;
    (liste.evenements || []).forEach(function (ev) {
      if (ev.promo || ev.annule || ev.vide) return;
      if (String(ev.chapitre) !== String(s.chapitre) || !RA._dansSaison(s, ev.rendue_a)) return;
      var et = etats[ev.etudiant_id];
      var gains = ((et && et.effets_par_copie && et.effets_par_copie[ev.id]) || []).filter(function (x) { return x && x.type === 'gain'; });
      if (!gains.length) return;
      total += gains.reduce(function (a, x) { return a + (Number(x.brut) || 0); }, 0);
      n++;
    });
    var moyenne = n ? total / n : null;
    return { saison_id: s.id, chapitre: s.chapitre, n: n, ps_moyen: moyenne, exercices_attendus: E, fin: n ? RA.simulerSaison(moyenne, E) : null };
  },

  // Réglages saisis (chaînes, virgule française acceptée) → { reglages } ou { erreur }.
  lireReglages: function (brut) {
    var RA = DevoirRangAdmin;
    var reglages = {};
    var cles = Object.keys(brut || {});
    for (var i = 0; i < cles.length; i++) {
      var k = cles[i];
      var b = RA.BORNES[k];
      if (!b) continue;
      var texte = String(brut[k] === undefined || brut[k] === null ? '' : brut[k]).trim().replace(',', '.');
      var v = texte === '' ? NaN : Number(texte);
      if (!isFinite(v) || v < b.min || v > b.max || (b.entier && Math.round(v) !== v)) {
        return { erreur: RA.LIBELLES_REGLAGES[k] + ' : ' + (b.entier ? 'nombre entier' : 'nombre') + ' entre ' + RA._fr(b.min) + ' et ' + RA._fr(b.max) + '.' };
      }
      reglages[k] = v;
    }
    return { reglages: reglages };
  },

  // Pause des séries (vacances, stage) : deux dates « AAAA-MM-JJ » (champs date), jours de Paris
  // inclus. Début à 0 h UTC et fin à 21 h UTC : le même jour à Paris, été comme hiver. null si invalide.
  pauseDepuisDates: function (debut, fin) {
    var lire = function (t, heure) {
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(t || ''));
      if (!m) return null;
      var ms = Date.UTC(+m[1], +m[2] - 1, +m[3], heure);
      return new Date(ms).toISOString().slice(0, 10) === m[0] ? ms : null;
    };
    var d = lire(debut, 0), f = lire(fin, 21);
    if (d === null || f === null || f <= d) return null;
    return { debut: d, fin: f };
  },
  textePause: function (p) {
    var RA = DevoirRangAdmin;
    return p.fin === null || p.fin === undefined ? 'depuis le ' + RA._date(p.debut) : 'du ' + RA._date(p.debut) + ' au ' + RA._date(p.fin);
  },

  // ── Case de la création d'un entraînement (pure) ────────────────────────────
  // etat : rankAdmin « etat » ({ actif, saison_ouverte: { chapitre } | null }) ou null (inconnu).
  // Case cochée par défaut (coche === false : décochée par l'enseignant).
  htmlCaseSaison: function (etat, chapitres, esc, coche) {
    if (!etat || etat.actif !== true) return '';
    if (etat.saison_ouverte) {
      return '<p class="dv-aide dv-rang-adm-case">Saison du chapitre ' + esc(etat.saison_ouverte.chapitre) + ' ouverte : fermez-la d\'abord dans l\'onglet Rangs.</p>';
    }
    if (!chapitres || chapitres.length !== 1) return '';
    return '<label class="ds-regles-choix dv-rang-adm-case"><input type="checkbox" id="dv-ent-adm-saison"' + (coche === false ? '' : ' checked') +
      ' onchange="DevoirEntrainementAdmin._surCaseSaison(this)" /> Ouvrir la saison du chapitre ' + esc(chapitres[0]) + ' pour cette classe</label>';
  },

  // ── Blocs de l'onglet (purs) ────────────────────────────────────────────────
  _bloc: function (cle, titre, corps, esc) {
    return '<section class="dv-rang-adm-bloc" data-bloc="' + cle + '">' + (titre ? '<h4 class="dv-rang-adm-titre">' + esc(titre) + '</h4>' : '') + corps + '</section>';
  },

  htmlInterrupteur: function (liste, esc) {
    var RA = DevoirRangAdmin;
    if (!liste.actif) {
      return RA._bloc('interrupteur', '', '<p class="dv-rang-adm-interrupteur"><strong>Rangs pour cette classe : éteints</strong></p>' +
        '<p class="dv-aide">Les étudiants ne voient rien du jeu et rien n\'est calculé. Une fois allumés, chaque exercice d\'entraînement noté du chapitre de la saison rapporte des points de saison (PS) et fait monter un emblème, de Fer IV à Maître. ' +
          'Vous pourrez les éteindre à tout moment : rien n\'est effacé.</p>' +
        '<div class="dv-boutons"><button class="ap-save-btn" id="dv-rang-adm-allumer" onclick="DevoirRangAdmin._interrupteur(true)">Allumer les rangs</button></div>', esc);
    }
    return RA._bloc('interrupteur', '', '<p class="dv-rang-adm-interrupteur"><strong>Rangs pour cette classe : allumés</strong>' +
        (liste.allume_a ? ' <span class="dv-carte-meta">depuis le ' + esc(RA._date(liste.allume_a)) + '</span>' : '') + '</p>' +
      '<div class="dv-boutons">' +
        '<button class="dv-btn-secondaire" id="dv-rang-adm-importer" onclick="DevoirRangAdmin._importer()">Importer l\'historique</button>' +
        '<button class="ap-reject-btn" id="dv-rang-adm-eteindre" onclick="DevoirRangAdmin._interrupteur(false)">Éteindre les rangs</button>' +
      '</div>', esc);
  },

  // brouillon : saisies non enregistrées ({ reglages: { cle: texte } }), gardées d'un redessin à l'autre.
  htmlSaison: function (liste, chapitresSession, esc, brouillon) {
    var RA = DevoirRangAdmin;
    var tapes = (brouillon && brouillon.reglages) || {};
    var ouverte = RA.saisonOuverte(liste);
    var periodes = function (s) {
      return (s.periodes || []).map(function (p) { return esc(RA.textePause(p)); }).join(', ');
    };
    var html = '';
    if (ouverte) {
      var r = Object.assign({}, DevoirRang.REGLAGES_DEFAUT, ouverte.reglages || {});
      html += '<p><strong>Chapitre ' + esc(ouverte.chapitre) + '</strong> <span class="dv-etat dv-etat--ok">ouverte</span> <span class="dv-carte-meta">' + periodes(ouverte) + '</span></p>' +
        '<div class="dv-rang-adm-reglages">' + Object.keys(RA.BORNES).map(function (k) {
          var b = RA.BORNES[k];
          var valeur = typeof tapes[k] === 'string' ? tapes[k] : b.entier ? String(r[k]) : RA._fr(r[k]);
          return '<label class="dv-label">' + esc(RA.LIBELLES_REGLAGES[k]) +
            '<input class="dv-input" type="text" inputmode="' + (b.entier ? 'numeric' : 'decimal') + '" data-reglage="' + k + '" value="' + esc(valeur) + '" oninput="DevoirRangAdmin._noter(this)" /></label>';
        }).join('') + '</div>' +
        '<div class="dv-boutons">' +
          '<button class="ap-save-btn" id="dv-rang-adm-regler" onclick="DevoirRangAdmin._enregistrerReglages(\'' + esc(ouverte.id) + '\')">Enregistrer les réglages</button>' +
          '<button class="ap-reject-btn" id="dv-rang-adm-fermer" onclick="DevoirRangAdmin._fermerSaison(\'' + esc(ouverte.id) + '\')">Fermer la saison</button>' +
        '</div>' +
        '<p class="dv-aide">Une seule saison ouverte à la fois par classe. À la fermeture, l\'emblème de chaque étudiant est gardé dans sa collection et le rang de l\'année est recalculé.</p>';
    } else {
      html += '<p>Aucune saison ouverte : les exercices ne rapportent pas de PS (le score caché continue d\'évoluer).</p>' +
        ((chapitresSession || []).length ? '<div class="dv-boutons">' + chapitresSession.map(function (ch) {
          return '<button class="ap-save-btn dv-rang-adm-ouvrir" onclick="DevoirRangAdmin._ouvrirSaison(\'' + esc(ch) + '\')">Ouvrir la saison du chapitre ' + esc(ch) + '</button>';
        }).join('') + '</div>' : '');
    }
    var fermees = (liste.saisons || []).filter(function (s) { return s.etat !== 'ouverte'; })
      .sort(function (a, b) { return (b.ouverte_a || 0) - (a.ouverte_a || 0); });
    if (fermees.length) {
      html += '<ul class="dv-rang-adm-saisons">' + fermees.map(function (s) {
        return '<li>Chapitre ' + esc(s.chapitre) + ' <span class="dv-etat dv-etat--info">fermée</span> <span class="dv-carte-meta">' + periodes(s) + '</span>' +
          (ouverte ? '' : ' <button class="dv-btn-secondaire" onclick="DevoirRangAdmin._rouvrirSaison(\'' + esc(s.id) + '\', \'' + esc(s.chapitre) + '\')">Rouvrir</button>') + '</li>';
      }).join('') + '</ul>';
    }
    return RA._bloc('saison', 'Saison', html, esc);
  },

  // dispo : { chapitre: { 2: n, 3: n, 4: n, 5: n } } (rankAdmin « disponibilite »).
  htmlBanque: function (dispo, esc) {
    var RA = DevoirRangAdmin;
    var promo = RA.niveauxPromo();
    var usage = function (niv) {
      var paliers = Object.keys(DevoirRang.PORTES).filter(function (p) { return DevoirRang.PORTES[p] === niv; })
        .map(function (p) { return DevoirRang.LIBELLES[p]; });
      return paliers.length ? 'promotion' + (paliers.length > 1 ? 's' : '') + ' ' + paliers.join(', ') : 'hors promotion';
    };
    var chapitres = Object.keys(dispo || {}).sort();
    var corps = chapitres.length ? chapitres.map(function (ch) {
      var d = dispo[ch] || {};
      return '<table class="dv-table dv-rang-adm-banque"><caption>Banque du chapitre ' + esc(ch) + ' : exercices actifs, hors papier et hors questions de cours</caption>' +
        '<thead><tr><th scope="col">Niveau</th><th scope="col">Exercices</th><th scope="col">Usage</th></tr></thead><tbody>' +
        RA.NIVEAUX.map(function (niv) {
          var n = Number(d[niv]) || 0;
          var alerte = promo.indexOf(niv) !== -1 && n < 3;
          return '<tr' + (alerte ? ' class="dv-rang-adm-alerte"' : '') + '><td>Niveau ' + niv + '</td><td>' + n + '</td><td>' + esc(usage(niv)) +
            (alerte ? ' · moins de 3 : un même exercice pourra revenir dans une promotion, avec d\'autres valeurs' : '') + '</td></tr>';
        }).join('') + '</tbody></table>';
    }).join('') : '<p class="dv-aide">Disponibilité de la banque indisponible pour l\'instant.</p>';
    return RA._bloc('banque', 'Banque des promotions', corps, esc);
  },

  htmlProjection: function (liste, esc) {
    var RA = DevoirRangAdmin;
    var p = RA.projection(liste);
    var corps;
    if (!p) corps = '<p class="dv-aide">Pas de saison ouverte : pas de projection.</p>';
    else if (!p.n) corps = '<p class="dv-aide">Pas encore d\'exercice compté dans la saison du chapitre ' + esc(p.chapitre) + ' : la projection apparaîtra après les premiers exercices.</p>';
    else {
      var e = DevoirRang.emblemeDe(p.fin.index);
      var porte = DevoirRang.porteAvant(p.fin.index);
      corps = '<p>PS moyen par exercice compté dans la saison : <strong>' + esc(RA._fr(Math.round(p.ps_moyen * 10) / 10)) + ' PS</strong> (' + esc(RA._pluriel(p.n, 'exercice')) + ').</p>' +
        '<p class="dv-rang-adm-projection">Rang de fin de saison projeté pour un étudiant régulier (' + esc(p.exercices_attendus) + ' exercices à cette moyenne, promotions gagnées en 2 essais) : ' +
          DevoirRang.htmlEmbleme(p.fin.index, 32, esc) + ' <strong>' + esc(e.libelle + ' · ' + p.fin.ps + ' PS') + '</strong>' +
          (porte && p.fin.ps >= 100 ? ' <span class="dv-carte-meta">(à la porte : ' + esc(DevoirRang.LIBELLES[porte]) + ')</span>' : '') + '</p>' +
        '<p class="dv-aide">Repère du cahier des charges : un étudiant régulier atteint l\'Or vers la fin de la saison. Ajustez E ou le coefficient de gain si la projection s\'en écarte nettement.</p>';
    }
    return RA._bloc('projection', 'Projection', corps, esc);
  },

  // Promotion d'un étudiant (texte court) : série en cours, attente, porte atteinte.
  _textePromo: function (etat) {
    var RA = DevoirRangAdmin;
    var s = etat.saison;
    var pe = etat.promo_en_cours && s && etat.promo_en_cours.saison_id === s.saison_id ? etat.promo_en_cours : (s && s.promo);
    if (pe) {
      var ok = (pe.resultats || []).filter(Boolean).length, ko = (pe.resultats || []).length - ok;
      var lib = DevoirRang.LIBELLES[pe.palier_vise] || pe.palier_vise;
      return 'vers ' + lib + ' : ' + (ok + ko ? [ok ? RA._pluriel(ok, 'réussi') : '', ko ? RA._pluriel(ko, 'non réussi', 'non réussis') : ''].filter(Boolean).join(', ') : 'lancée');
    }
    if (s && s.promo_lancee) return 'vers ' + (DevoirRang.LIBELLES[s.promo_lancee.palier_vise] || s.promo_lancee.palier_vise) + ' : lancée';
    if (s && s.attente > 0) return 'nouvel essai dans ' + RA._pluriel(s.attente, 'exercice');
    var porte = s ? DevoirRang.porteAvant(s.index) : null;
    if (porte && s.ps >= 100) return 'à la porte : ' + DevoirRang.LIBELLES[porte];
    return '—';
  },

  // Exercices d'un étudiant (rankAdmin « evenements ») : date, S, source, gain, retrait du jeu.
  // evts : undefined (chargement), null (échec) ou liste.
  htmlEvenements: function (etudiantId, etat, evts, esc) {
    var RA = DevoirRangAdmin;
    if (evts === undefined) return '<p class="ap-loading">Chargement...</p>';
    if (evts === null) return '<p class="dv-aide">Impossible de lire les exercices de cet étudiant pour l\'instant.</p>';
    if (!evts.length) return '<p class="dv-aide">Aucun exercice compté pour le jeu.</p>';
    var effets = (etat && etat.effets_par_copie) || {};
    var lignes = evts.slice().sort(function (a, b) { return (b.rendue_a || 0) - (a.rendue_a || 0); }).map(function (ev) {
      var fx = effets[ev.id] || [];
      var gain = fx.reduce(function (a, x) { return a + (x.type === 'gain' ? Number(x.affiche) || 0 : x.type === 'quete' ? Number(x.gain_affiche) || 0 : 0); }, 0);
      // Exercice retiré du jeu : ses anciens effets ne comptent plus, on ne les montre pas.
      var notes = ev.annule ? [] : fx.filter(function (x) { return x.libelle && (x.type === 'division' || x.type === 'palier' || x.type === 'promo_gagnee'); })
        .map(function (x) { return 'passage en ' + x.libelle; });
      if (!ev.annule && fx.some(function (x) { return x.type === 'promo_manquee'; })) notes.push('promotion manquée');
      var texteGain = ev.annule ? 'retiré du jeu'
        : ev.promo ? 'promotion vers ' + (DevoirRang.LIBELLES[ev.promo.palier_vise] || ev.promo.palier_vise || '') + (ev.promo.essai ? ' · essai ' + ev.promo.essai : '')
        : gain ? '+' + gain + ' PS'
        : 'score caché seulement';
      var s = ev.vide ? 'copie vide' : (typeof ev.s === 'number' ? RA._fr(Math.round(ev.s * 100) / 100) : '—');
      return '<tr' + (ev.annule ? ' class="dv-rang-adm-retire"' : '') + '><td>' + esc(RA._dateHeure(ev.rendue_a)) + '</td><td>' + esc(ev.chapitre) + '</td><td>' + esc(s) + '</td>' +
        '<td>' + esc(ev.source === 'finale' ? 'validée' : 'estimée') + '</td><td>' + esc(texteGain) + (notes.length ? ' <span class="dv-carte-meta">' + esc(notes.join(', ')) + '</span>' : '') + '</td>' +
        '<td><button class="dv-btn-secondaire" onclick="DevoirRangAdmin._annuler(\'' + esc(ev.id) + '\', \'' + esc(etudiantId) + '\', ' + (ev.annule ? 'false' : 'true') + ')">' + (ev.annule ? 'Remettre' : 'Retirer du jeu') + '</button></td></tr>';
    }).join('');
    return '<table class="dv-table dv-rang-adm-evenements"><thead><tr><th scope="col">Rendu le</th><th scope="col">Chapitre</th><th scope="col">S (note / 20)</th><th scope="col">Source</th><th scope="col">Gain</th><th scope="col"></th></tr></thead><tbody>' + lignes + '</tbody></table>' +
      '<p class="dv-aide">« Retirer du jeu » : l\'exercice ne compte plus pour le rang (PS et score caché). La note n\'est pas touchée ; vous pourrez le remettre.</p>';
  },

  htmlTableau: function (d, esc) {
    var RA = DevoirRangAdmin;
    var liste = d.liste;
    var ouverte = RA.saisonOuverte(liste);
    var jour = DevoirRang.jourParis(d.maintenant || Date.now());
    var etats = {};
    (liste.etats || []).forEach(function (e) { etats[e.etudiant_id] = e; });
    var eleves = (d.etudiants || []).map(function (x) { return { id: x.id, nom: x.nom }; });
    (liste.etats || []).forEach(function (e) {
      if (!eleves.some(function (x) { return x.id === e.etudiant_id; })) eleves.push({ id: e.etudiant_id, nom: e.nom || e.etudiant_id, parti: true });
    });
    var COLONNES = 12;
    var lignes = eleves.map(function (x) {
      var et = etats[x.id];
      var deplie = !!(d.deplies || {})[x.id];
      var bouton = '<button class="dv-btn-lien" aria-expanded="' + deplie + '" onclick="DevoirRangAdmin._deplier(\'' + esc(x.id) + '\')">' + (deplie ? 'Masquer' : 'Détails') + '</button>';
      var nom = '<th scope="row" class="dv-rang-adm-nom">' + esc(x.nom) + (x.parti ? ' <span class="dv-carte-meta">(parti)</span>' : '') + '</th>';
      if (!et) {
        return '<tr data-etudiant="' + esc(x.id) + '">' + nom + '<td colspan="' + (COLONNES - 2) + '" class="dv-carte-meta">Pas encore d\'exercice compté.</td><td>' + bouton + '</td></tr>' +
          (deplie ? '<tr class="dv-rang-adm-detail" data-detail="' + esc(x.id) + '"><td colspan="' + COLONNES + '">' + RA.htmlEvenements(x.id, null, (d.evenements || {})[x.id], esc) + '</td></tr>' : '');
      }
      var s = et.saison;
      var theta = et.theta || {};
      var thetaCh = ouverte && theta.chapitres && theta.chapitres['ch' + ouverte.chapitre];
      var annee = DevoirRang.rangAnnee(et.emblemes || []);
      var serie = et.series && et.series.longueur ? et.series.longueur + ' sem.' + (et.series.bonus > 1 ? ' (+' + Math.round((et.series.bonus - 1) * 100) + ' %)' : '') : '—';
      var badges = (et.badges || []).map(function (b) { return b.libelle; }).join(', ') || '—';
      var rang = s ? DevoirRang.htmlEmbleme(s.index, 32, esc) + ' ' + esc(DevoirRang.emblemeDe(s.index).libelle + ' · ' + s.ps + ' PS') : '<span class="dv-carte-meta">pas de saison</span>';
      var objectif = typeof et.objectif === 'number' ? DevoirRang.emblemeDe(et.objectif).libelle : 'division suivante';
      return '<tr data-etudiant="' + esc(x.id) + '">' + nom +
        '<td data-label="Rang" class="dv-rang-adm-rang">' + rang + '</td>' +
        '<td data-label="Promo">' + esc(RA._textePromo(et)) + '</td>' +
        '<td data-label="Objectif">' + esc(s ? objectif : '—') + '</td>' +
        '<td data-label="Aujourd\'hui">' + (s && s.comptes_du_jour && s.comptes_du_jour.jour === jour ? s.comptes_du_jour.n : 0) + '</td>' +
        '<td data-label="Saison">' + (s ? s.exercices_comptes : 0) + '</td>' +
        '<td data-label="θ chapitre">' + (thetaCh ? Math.round(thetaCh.t) : '—') + '</td>' +
        '<td data-label="θ global">' + (typeof theta.global === 'number' ? Math.round(theta.global) : '—') + '</td>' +
        '<td data-label="Année">' + esc(annee ? DevoirRang.emblemeDe(annee.index).libelle : '—') + '</td>' +
        '<td data-label="Série">' + esc(serie) + '</td>' +
        '<td data-label="Badges">' + esc(badges) + '</td>' +
        '<td>' + bouton + '</td></tr>' +
        (deplie ? '<tr class="dv-rang-adm-detail" data-detail="' + esc(x.id) + '"><td colspan="' + COLONNES + '">' + RA.htmlEvenements(x.id, et, (d.evenements || {})[x.id], esc) + '</td></tr>' : '');
    }).join('');
    return RA._bloc('tableau', 'Étudiants',
      '<p class="dv-aide">θ : score caché (1000 au départ), visible par vous seul ; les étudiants ne le voient jamais. « Aujourd\'hui » : exercices comptés ce jour (heure de Paris), à plein gain jusqu\'au plafond du jour.</p>' +
      '<div class="dv-rang-adm-boite" tabindex="0" aria-label="Tableau des rangs, défilement horizontal"><table class="dv-table dv-rang-adm-table"><thead><tr>' +
        '<th scope="col">Étudiant</th><th scope="col">Rang</th><th scope="col">Promo</th><th scope="col">Objectif</th><th scope="col">Aujourd\'hui</th><th scope="col">Saison</th>' +
        '<th scope="col">θ chapitre</th><th scope="col">θ global</th><th scope="col">Année</th><th scope="col">Série</th><th scope="col">Badges</th><th scope="col"><span class="sr-only">Exercices</span></th>' +
      '</tr></thead><tbody>' + lignes + '</tbody></table></div>', esc);
  },

  htmlRaid: function (liste, esc, brouillon) {
    var RA = DevoirRangAdmin;
    var b = brouillon || {};
    var date = function (cle) { return typeof b[cle] === 'string' && b[cle] ? ' value="' + esc(b[cle]) + '"' : ''; };
    var r = liste.raid;
    var raid = r ? '<p>Raid de la semaine : <strong>' + esc(r.fait + ' exercices sur ' + r.objectif) + '</strong>' + (r.reussi ? ' <span class="dv-etat dv-etat--ok">objectif atteint</span>' : '') + '</p>' : '';
    var pauses = (liste.pauses || []).map(function (p, i) {
      return '<li>' + esc(RA.textePause(p)) + ' <button class="ap-reject-btn" onclick="DevoirRangAdmin._supprimerPause(' + i + ')">Supprimer</button></li>';
    }).join('');
    return RA._bloc('raid', 'Raid de la semaine et pauses des séries', raid +
      '<p class="dv-aide">Une semaine qui touche une pause (vacances, stage) ne casse pas les séries des étudiants.</p>' +
      (pauses ? '<ul class="dv-rang-adm-pauses">' + pauses + '</ul>' : '<p class="dv-aide">Aucune pause.</p>') +
      '<div class="dv-rang-adm-pause-ajout">' +
        '<label class="dv-label">Début<input class="dv-input" type="date" id="dv-rang-adm-pause-debut"' + date('pause_debut') + ' oninput="DevoirRangAdmin._noter(this)" /></label>' +
        '<label class="dv-label">Fin<input class="dv-input" type="date" id="dv-rang-adm-pause-fin"' + date('pause_fin') + ' oninput="DevoirRangAdmin._noter(this)" /></label>' +
        '<button class="dv-btn-secondaire" onclick="DevoirRangAdmin._ajouterPause()">Ajouter la pause</button>' +
      '</div>', esc);
  },

  // Bilan des saisons fermées : répartition des emblèmes de fin de saison, SANS AUCUN NOM.
  htmlBilans: function (liste, esc) {
    var RA = DevoirRangAdmin;
    var indexDe = {};
    for (var i = 0; i <= DevoirRang.INDEX_MAITRE; i++) indexDe[DevoirRang.emblemeDe(i).fichier] = i;
    var fermees = (liste.saisons || []).filter(function (s) { return s.etat !== 'ouverte' && s.bilan; })
      .sort(function (a, b) { return (b.fermee_a || 0) - (a.fermee_a || 0); });
    var corps = fermees.length ? fermees.map(function (s) {
      var rep = s.bilan.repartition || {};
      var cles = Object.keys(rep).filter(function (k) { return k in indexDe; }).sort(function (a, b) { return indexDe[b] - indexDe[a]; });
      var effectif = typeof s.bilan.effectif === 'number' ? s.bilan.effectif : cles.reduce(function (a, k) { return a + rep[k]; }, 0);
      return '<div class="dv-rang-adm-bilan"><p><strong>Chapitre ' + esc(s.chapitre) + '</strong>' + (s.fermee_a ? ' · fermée le ' + esc(RA._date(s.fermee_a)) : '') + ' · ' + esc(RA._pluriel(effectif, 'étudiant')) + '</p>' +
        (cles.length ? '<ul class="dv-rang-adm-repartition">' + cles.map(function (k) {
          return '<li>' + DevoirRang.htmlEmbleme(indexDe[k], 32, esc) + ' <span>' + esc(DevoirRang.emblemeDe(indexDe[k]).libelle) + '</span> <strong>' + esc(rep[k]) + '</strong></li>';
        }).join('') + '</ul>' : '<p class="dv-aide">Aucun emblème : personne n\'a fait d\'exercice dans cette saison.</p>') + '</div>';
    }).join('') : '<p class="dv-aide">Aucune saison fermée pour l\'instant.</p>';
    return RA._bloc('bilan', 'Bilan des saisons fermées', corps, esc);
  },

  // Date de référence des indicateurs : le PREMIER allumage de la classe (un rallumage après une
  // extinction ne la déplace pas) ; à défaut (données d'avant ce champ), la date d'allumage.
  dateReference: function (liste) {
    return (liste && (liste.premier_allumage || liste.allume_a)) || null;
  },

  // Indicateurs du CdC §10 (rankAdmin « indicateurs », depuis = premier allumage). Période de
  // référence : les 4 semaines avant l'allumage, comparées aux 4 qui suivent.
  resumeIndicateurs: function (ind, allumeA) {
    var semL = allumeA ? DevoirRang.semaineParis(allumeA) : null;
    var avant = [], apres = [];
    if (semL) {
      (ind.semaines || []).forEach(function (l) { (l.semaine < semL ? avant : apres).push(l); });
      avant = avant.slice(-4); apres = apres.slice(0, 4);
    }
    var moyenne = function (l) { var v = l.filter(function (x) { return typeof x === 'number'; }); return v.length ? v.reduce(function (a, x) { return a + x; }, 0) / v.length : null; };
    return {
      actifs_avant: moyenne(avant.map(function (l) { return l.part_actifs; })),
      actifs_apres: moyenne(apres.map(function (l) { return l.part_actifs; }))
    };
  },
  htmlIndicateurs: function (ind, allumeA, esc) {
    var RA = DevoirRangAdmin;
    if (!ind) return RA._bloc('indicateurs', 'Indicateurs', '<p class="dv-aide">Indicateurs indisponibles pour l\'instant.</p>', esc);
    var r = RA.resumeIndicateurs(ind, allumeA);
    var nb = function (x) { return x === null || x === undefined ? '—' : RA._fr(Math.round(x * 10) / 10); };
    var pc = function (x) { return x === null || x === undefined ? '—' : RA._pourcent(x); };
    var variation = ind.variation === null || ind.variation === undefined ? '—' : (ind.variation >= 0 ? '+' : '') + RA._pourcent(ind.variation);
    var t = ind.tiers;
    var ligne = function (libelle, avant, apres, repere) {
      return '<tr><th scope="row">' + esc(libelle) + '</th><td>' + esc(avant) + '</td><td>' + esc(apres) + '</td><td>' + esc(repere) + '</td></tr>';
    };
    var verdict = '';
    if (t && t.bas && t.haut && [t.bas.avant, t.bas.apres, t.haut.avant, t.haut.apres].every(function (x) { return typeof x === 'number'; })) {
      verdict = (t.bas.apres - t.bas.avant) >= (t.haut.apres - t.haut.avant)
        ? '<p>Le tiers le plus faible progresse au moins autant que le tiers le plus fort : critère tenu.</p>'
        : '<p>Le tiers le plus faible progresse moins que le tiers le plus fort : critère du cahier des charges non tenu pour l\'instant.</p>';
    }
    var courbe = (ind.semaines || []).map(function (l) {
      return '<tr><td>' + esc(l.semaine) + '</td><td>' + esc(l.total) + '</td><td>' + esc(nb(l.mediane)) + '</td><td>' + esc(pc(l.part_actifs)) + '</td></tr>';
    }).join('');
    return RA._bloc('indicateurs', 'Indicateurs',
      '<p class="dv-aide">Période de référence : les 4 semaines avant l\'allumage' + (allumeA ? ' (le ' + esc(RA._date(allumeA)) + ')' : ' (date d\'allumage inconnue : pas de comparaison)') +
        ', comparées aux 4 semaines qui suivent. Sans import de l\'historique, la période de référence est vide.</p>' +
      '<table class="dv-table dv-rang-adm-indicateurs"><thead><tr><th scope="col">Indicateur</th><th scope="col">Avant</th><th scope="col">Après</th><th scope="col">Repère</th></tr></thead><tbody>' +
        ligne('Médiane d\'exercices rendus par étudiant et par semaine', nb(ind.mediane_avant), nb(ind.mediane_apres), 'variation ' + variation + ' (visé : +30 %)') +
        ligne('Part des étudiants actifs chaque semaine (au moins 1 exercice)', pc(r.actifs_avant), pc(r.actifs_apres), 'visé : au moins 75 %') +
        ligne('Tiers le plus faible (θ global à l\'allumage) : exercices par semaine', nb(t && t.bas ? t.bas.avant : null), nb(t && t.bas ? t.bas.apres : null), 'doit monter au moins autant que le tiers le plus fort') +
        ligne('Tiers le plus fort : exercices par semaine', nb(t && t.haut ? t.haut.avant : null), nb(t && t.haut ? t.haut.apres : null), '') +
        ligne('Copies vides ou bâclées (S < 0,05), sur toute la période', '', pc(ind.part_vides), 'visé : stable') +
        ligne('Exercices faits la veille d\'un DS', '—', '—', 'non mesuré : les dates des DS ne sont pas connues du site') +
      '</tbody></table>' + verdict +
      (courbe ? '<details class="dv-details"><summary>Courbe hebdomadaire</summary><table class="dv-table"><thead><tr><th scope="col">Semaine</th><th scope="col">Exercices rendus</th><th scope="col">Médiane</th><th scope="col">Actifs</th></tr></thead><tbody>' + courbe + '</tbody></table></details>' : '') +
      '<p class="dv-aide">Questionnaire anonyme de la semaine 4 (plaisir, stress, règles comprises, triche perçue) : hors du site.</p>', esc);
  },

  // donnees : { etat: 'chargement' | 'erreur' | 'pret', erreur, liste (rankAdmin « liste »), etudiants,
  // chapitres_session, disponibilite, indicateurs, evenements: { id: liste|null }, deplies, maintenant,
  // brouillon (saisies non enregistrées) }.
  htmlOnglet: function (d, esc) {
    var RA = DevoirRangAdmin;
    if (!d || d.etat === 'chargement' || (d.etat !== 'erreur' && !d.liste)) return '<div class="ap-loading">Chargement...</div>';
    if (d.etat === 'erreur') {
      return '<p class="dv-vide">Impossible de lire les rangs de cette classe : ' + esc(d.erreur || '') + '</p>' +
        '<div class="dv-boutons"><button class="dv-btn-secondaire" onclick="DevoirRangAdmin.recharger()">Réessayer</button></div>';
    }
    var liste = d.liste;
    var html = RA.htmlInterrupteur(liste, esc);
    if (!liste.actif) return html;
    return html +
      RA.htmlSaison(liste, d.chapitres_session || [], esc, d.brouillon) +
      RA.htmlBanque(d.disponibilite, esc) +
      RA.htmlProjection(liste, esc) +
      RA.htmlTableau(d, esc) +
      RA.htmlRaid(liste, esc, d.brouillon) +
      RA.htmlBilans(liste, esc) +
      RA.htmlIndicateurs(d.indicateurs, RA.dateReference(liste), esc) +
      RA._bloc('recalcul', '', '<div class="dv-boutons"><button class="dv-btn-secondaire" id="dv-rang-adm-recalculer" onclick="DevoirRangAdmin._recalculer()">Recalculer la classe</button></div>' +
        '<p class="dv-aide">Rejoue tous les exercices de la classe avec les réglages actuels (utile après un changement de règle). Rien n\'est effacé.</p>', esc);
  },

  // ── Écran ───────────────────────────────────────────────────────────────────
  _classeId: null,
  _session: null,
  _etudiants: [],
  _donnees: null,          // { etat, erreur, liste, disponibilite, indicateurs }
  _evenements: {},         // etudiantId → événements (rankAdmin « evenements ») | null (échec)
  _deplies: {},
  // Saisies non enregistrées (réglages de la saison, dates de pause) : un redessin (déplier un
  // étudiant, rechargement, mise à jour en direct du suivi) ne les efface pas.
  _brouillon: {},

  _esc: function (s) { return DevoirOutils.esc(s); },
  _toast: function (m, t) { DevoirAdmin._toast(m, t); },
  _action: function (nom, donnees, succes) { return DevoirAdmin._action(nom, donnees, succes, 'DevoirRangAdmin'); },

  // Données du moment, complétées par l'écran (étudiants de la classe, chapitres de l'entraînement).
  _vue: function () {
    var R = DevoirRangAdmin;
    return Object.assign({}, R._donnees || { etat: 'chargement' }, {
      etudiants: R._etudiants, chapitres_session: (R._session && R._session.chapitres) || [],
      evenements: R._evenements, deplies: R._deplies, maintenant: Date.now(), brouillon: R._brouillon
    });
  },

  // oninput des champs de l'onglet : la saisie est gardée jusqu'à son enregistrement.
  _noter: function (champ) {
    var R = DevoirRangAdmin;
    var cle = champ.getAttribute && champ.getAttribute('data-reglage');
    if (cle) {
      R._brouillon.reglages = Object.assign({}, R._brouillon.reglages);
      R._brouillon.reglages[cle] = String(champ.value);
      return;
    }
    if (champ.id === 'dv-rang-adm-pause-debut') R._brouillon.pause_debut = String(champ.value);
    if (champ.id === 'dv-rang-adm-pause-fin') R._brouillon.pause_fin = String(champ.value);
  },
  _conteneur: function () {
    var R = DevoirRangAdmin;
    return '<div class="dv-rang-adm" id="dv-rang-adm">' + R.htmlOnglet(R._vue(), R._esc) + '</div>';
  },

  // Appelée par DevoirEntrainementAdmin._htmlSuivi (onglet « Rangs ») : charge la classe au premier affichage.
  htmlZone: function (session, etudiants) {
    var R = DevoirRangAdmin;
    R._session = session;
    R._etudiants = etudiants || [];
    if (R._classeId !== session.classe_id) {
      R._classeId = session.classe_id;
      R._donnees = { etat: 'chargement' };
      R._evenements = {};
      R._deplies = {};
      R._brouillon = {};
      setTimeout(R.recharger, 0);
    }
    return R._conteneur();
  },
  // Onglet rouvert : relecture complète.
  oublier: function () { DevoirRangAdmin._classeId = null; },

  _redessiner: function () {
    var z = typeof document !== 'undefined' && document.getElementById('dv-rang-adm');
    if (z) z.outerHTML = DevoirRangAdmin._conteneur();
  },

  recharger: async function () {
    var R = DevoirRangAdmin;
    var classeId = R._classeId;
    if (!classeId) return;
    if (!R._donnees || R._donnees.etat !== 'pret') { R._donnees = { etat: 'chargement' }; R._redessiner(); }
    var appeler = function (donnees) { return DevoirFirebase.appeler('rankAdmin', Object.assign({ classe_id: classeId }, donnees)); };
    try {
      var liste = await appeler({ action: 'liste' });
      var dispo = null, ind = null;
      if (liste && liste.actif) {
        var ouverte = R.saisonOuverte(liste);
        var chapitres = ouverte ? [ouverte.chapitre] : ((R._session && R._session.chapitres) || []);
        var r = await Promise.all([
          Promise.all(chapitres.map(function (ch) {
            return appeler({ action: 'disponibilite', chapitre: ch }).then(function (x) { return [ch, x && x.disponibilite]; })
              .catch(function (err) { console.warn('[DevoirRangAdmin] disponibilité :', err); return [ch, null]; });
          })),
          appeler(R.dateReference(liste) ? { action: 'indicateurs', depuis: R.dateReference(liste) } : { action: 'indicateurs' })
            .then(function (x) { return x && x.indicateurs; })
            .catch(function (err) { console.warn('[DevoirRangAdmin] indicateurs :', err); return null; })
        ]);
        dispo = {};
        r[0].forEach(function (p) { if (p[1]) dispo[p[0]] = p[1]; });
        ind = r[1] || null;
      }
      if (classeId !== R._classeId) return;
      R._donnees = { etat: 'pret', liste: liste, disponibilite: dispo, indicateurs: ind };
    } catch (err) {
      console.error('[DevoirRangAdmin] liste :', err);
      if (classeId !== R._classeId) return;
      R._donnees = { etat: 'erreur', erreur: err.message || err.code || 'erreur inconnue' };
    }
    R._redessiner();
  },

  _chargerEvenements: async function (etudiantId) {
    var R = DevoirRangAdmin;
    var classeId = R._classeId;
    try {
      var r = await DevoirFirebase.appeler('rankAdmin', { action: 'evenements', classe_id: classeId, etudiant_id: etudiantId });
      if (classeId !== R._classeId) return;
      R._evenements[etudiantId] = (r && r.evenements) || [];
    } catch (err) {
      console.warn('[DevoirRangAdmin] événements :', err);
      R._evenements[etudiantId] = null;
    }
    R._redessiner();
  },

  _deplier: function (etudiantId) {
    var R = DevoirRangAdmin;
    R._deplies[etudiantId] = !R._deplies[etudiantId];
    if (R._deplies[etudiantId]) { delete R._evenements[etudiantId]; R._chargerEvenements(etudiantId); }
    R._redessiner();
  },

  // ── Actions (confirmation simple : rien n'est effacé ; suppression d'une pause : « supprimer ») ──
  _interrupteur: async function (actif) {
    var R = DevoirRangAdmin;
    var classeId = R._classeId;
    if (actif) {
      if (!confirm('Allumer les rangs pour cette classe ?\n\nChaque exercice d\'entraînement noté comptera pour le rang des étudiants. Vous pourrez les éteindre à tout moment : rien n\'est effacé.')) return;
      if (!(await R._action('rankAdmin', { action: 'interrupteur', classe_id: classeId, actif: true }, 'Rangs allumés pour cette classe.'))) return;
      if (confirm('Importer l\'historique de la classe (scores cachés seulement, sans PS) ?\n\nLes exercices d\'entraînement déjà notés calibrent le score caché de chaque étudiant ; ils ne rapportent aucun PS. Vous pourrez aussi l\'importer plus tard.')) {
        var i = await R._action('rankAdmin', { action: 'importer', classe_id: classeId });
        if (i) R._toast('Historique importé : ' + R._pluriel(i.crees || 0, 'exercice') + '.', 'success');
      }
    } else {
      if (!confirm('Éteindre les rangs pour cette classe ?\n\nLes étudiants ne verront plus le jeu. Rien n\'est effacé : vous pourrez les rallumer.')) return;
      if (!(await R._action('rankAdmin', { action: 'interrupteur', classe_id: classeId, actif: false }, 'Rangs éteints pour cette classe.'))) return;
    }
    await R.recharger();
  },

  _importer: async function () {
    var R = DevoirRangAdmin;
    if (!confirm('Importer l\'historique de la classe (scores cachés seulement, sans PS) ?\n\nUn exercice déjà importé ne l\'est pas une seconde fois.')) return;
    var i = await R._action('rankAdmin', { action: 'importer', classe_id: R._classeId });
    if (i) { R._toast('Historique importé : ' + R._pluriel(i.crees || 0, 'exercice') + '.', 'success'); await R.recharger(); }
  },

  _ouvrirSaison: async function (chapitre) {
    var R = DevoirRangAdmin;
    if (await R._action('manageRankSeason', { action: 'ouvrir', classe_id: R._classeId, chapitre: chapitre }, 'Saison du chapitre ' + chapitre + ' ouverte.')) await R.recharger();
  },

  _fermerSaison: async function (saisonId) {
    var R = DevoirRangAdmin;
    var s = ((R._donnees && R._donnees.liste && R._donnees.liste.saisons) || []).filter(function (x) { return x.id === saisonId; })[0] || {};
    if (!confirm('Fermer la saison du chapitre ' + (s.chapitre || '') + ' ?\n\nL\'emblème de chaque étudiant est gardé dans sa collection et le rang de l\'année est recalculé. Rien n\'est effacé : vous pourrez la rouvrir.')) return;
    if (await R._action('manageRankSeason', { action: 'fermer', classe_id: R._classeId, saison_id: saisonId }, 'Saison fermée.')) await R.recharger();
  },

  _rouvrirSaison: async function (saisonId, chapitre) {
    var R = DevoirRangAdmin;
    if (!confirm('Rouvrir la saison du chapitre ' + chapitre + ' ?\n\nElle reprend où elle en était.')) return;
    if (await R._action('manageRankSeason', { action: 'rouvrir', classe_id: R._classeId, saison_id: saisonId }, 'Saison rouverte.')) await R.recharger();
  },

  _enregistrerReglages: async function (saisonId) {
    var R = DevoirRangAdmin;
    var brut = {};
    Array.prototype.forEach.call(document.querySelectorAll('#dv-rang-adm [data-reglage]'), function (champ) { brut[champ.getAttribute('data-reglage')] = champ.value; });
    var r = R.lireReglages(brut);
    if (r.erreur) { R._toast(r.erreur, 'error'); return; }
    if (!(await R._action('manageRankSeason', { action: 'regler', classe_id: R._classeId, saison_id: saisonId, reglages: r.reglages }, 'Réglages enregistrés : la classe est recalculée.'))) return;
    delete R._brouillon.reglages;   // enregistrés : les valeurs du serveur s'affichent
    await R.recharger();
  },

  _annuler: async function (copieId, etudiantId, retirer) {
    var R = DevoirRangAdmin;
    if (!confirm(retirer
      ? 'Retirer cet exercice du jeu ?\n\nIl ne compte plus pour le rang (PS et score caché). La note n\'est pas touchée ; vous pourrez le remettre.'
      : 'Remettre cet exercice dans le jeu ?\n\nIl compte de nouveau pour le rang.')) return;
    var ok = await R._action('rankAdmin', { action: retirer ? 'annuler' : 'retablir', classe_id: R._classeId, copie_id: copieId }, retirer ? 'Exercice retiré du jeu.' : 'Exercice remis dans le jeu.');
    if (!ok) return;
    await R.recharger();
    await R._chargerEvenements(etudiantId);
  },

  _ajouterPause: async function () {
    var R = DevoirRangAdmin;
    var d = document.getElementById('dv-rang-adm-pause-debut'), f = document.getElementById('dv-rang-adm-pause-fin');
    var p = R.pauseDepuisDates(d && d.value, f && f.value);
    if (!p) { R._toast('Choisissez deux dates, la fin le même jour ou après le début.', 'error'); return; }
    if (!(await R._action('rankAdmin', { action: 'pause', classe_id: R._classeId, debut: p.debut, fin: p.fin }, 'Pause ajoutée.'))) return;
    delete R._brouillon.pause_debut; delete R._brouillon.pause_fin;
    await R.recharger();
  },

  // Suppression définitive d'une pause : « supprimer » à taper (règle de l'enseignant).
  _supprimerPause: async function (i) {
    var R = DevoirRangAdmin;
    var p = ((R._donnees && R._donnees.liste && R._donnees.liste.pauses) || [])[i];
    if (!DevoirAdmin._confirmerSuppression('Supprimer définitivement la pause ' + (p ? R.textePause(p) : '') + ' ?\n\nLes semaines de cette période compteront de nouveau pour les séries.')) return;
    if (await R._action('rankAdmin', { action: 'pause', classe_id: R._classeId, supprimer: i }, 'Pause supprimée.')) await R.recharger();
  },

  _recalculer: async function () {
    var R = DevoirRangAdmin;
    if (!confirm('Recalculer la classe ?\n\nTous les exercices sont rejoués avec les réglages actuels. Rien n\'est effacé.')) return;
    var r = await R._action('rankAdmin', { action: 'rejouer', classe_id: R._classeId });
    if (r) { R._toast(R._pluriel(r.rejoues || 0, 'étudiant recalculé', 'étudiants recalculés') + '.', 'success'); await R.recharger(); }
  }
};

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirRangAdmin;
