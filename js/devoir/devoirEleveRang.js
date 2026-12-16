// Vue étudiant des rangs de l'entraînement (page devoir.html, espace TD) : widget en tête de la
// section « Entraînement », bandeau de gain après le rendu d'un exercice, lancement d'une
// promotion, choix de l'objectif et couleur du palier visé (CdC docs/rang/, §6.1 à §6.4).
// Classe éteinte : le serveur renvoie un rang null et RIEN de ce fichier n'apparaît (ni widget,
// ni bandeau, ni couleur). θ et b ne sont jamais reçus ni affichés (vuePublique, devoirRang.js).
// Fonctions HTML pures (htmlWidget, htmlBandeau, htmlChoixObjectif, htmlConfirmation), testées
// en Node : node scripts/test-devoir-rang.js. Dépend de DevoirRang (js/devoir/devoirRang.js),
// chargé avant ce fichier.
// Serveur : getMyRank, setRankGoal (functions/src/rang.ts), startPromotion (entrainement.ts).
var DevoirEleveRang = {
  INTERVALLE_MS: 10000,      // suivi du gain : getMyRank toutes les 10 s…
  DUREE_MAX_MS: 180000,      // … pendant 3 min au plus
  ESSAIS_PROMO: 3,

  // Textes de l'étudiant : toujours au « vous », jamais punitifs (décision de l'enseignant Q4).
  TEXTES: {
    attente: 'Vos PS arrivent dès que votre copie est corrigée…',
    tard: 'Vos PS seront ajoutés dès la correction.',
    promo_attend: 'Votre promo vous attend',
    promo_manquee: 'Pas cette fois : encore deux exercices et vous retentez.',
    pas_de_saison: 'Pas de saison en cours',
    annee_absente: 'Rang de l\'année : après votre premier chapitre',
    corrigee: 'Votre copie est corrigée : votre rang est à jour.',
    objectif_atteint: 'Objectif atteint : choisissez un nouvel objectif.',
    lancement: 'Ouverture de votre promotion…'
  },

  _jeton: 0,           // suivi du gain en cours (un suivi plus récent ou un arrêt l'invalide)
  _generation: 0,      // étudiant du poste : oublier() l'incrémente, une réponse d'avant est ignorée (C22)
  _minuteur: null,
  _observateur: null,

  // Horloge et minuteur (remplacés par les tests).
  _maintenant: function () { return Date.now(); },
  _planifier: function (fn, ms) { return setTimeout(fn, ms); },
  _annuler: function (id) { clearTimeout(id); },

  // ── Textes et petits calculs (purs) ─────────────────────────────────────────
  libellePalier: function (palier) {
    return (DevoirRang.LIBELLES && DevoirRang.LIBELLES[palier]) || String(palier || '');
  },

  // « Promotion vers Platine · essai 2/3 » (copie de promotion : { palier_vise, essai }).
  libellePromo: function (promo) {
    if (!promo || !promo.palier_vise) return '';
    return 'Promotion vers ' + DevoirEleveRang.libellePalier(promo.palier_vise) + ' · essai ' + (Number(promo.essai) || 1) + '/' + DevoirEleveRang.ESSAIS_PROMO;
  },

  // Niveau des exercices de promotion donné par le moteur (Or et Platine : niveau 4, décision Q1).
  texteConfirmation: function (palier) {
    var niveau = DevoirRang.PORTES[palier];
    return DevoirEleveRang.ESSAIS_PROMO + ' exercices de niveau ' + niveau + ' au maximum, 2 réussites pour passer. Vous pouvez faire une pause entre deux exercices.';
  },

  // Palier visé (couleur) d'une vue ; null pour une classe éteinte.
  palierVise: function (vue) { return vue && vue.palier_vise ? vue.palier_vise : null; },

  // Séance d'entraînement qui sert d'accès à getMyRank, setRankGoal et startPromotion : une
  // ouverte d'abord (startPromotion l'exige), sinon la première.
  sessionDe: function (entrainements) {
    var liste = entrainements || [];
    var ouverte = liste.filter(function (x) { return x && x.statut === 'ouverte'; })[0];
    var choisie = ouverte || liste[0];
    return choisie ? choisie.session_id : null;
  },

  _pluriel: function (n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); },

  _fr: function (n) { return typeof DevoirOutils !== 'undefined' ? DevoirOutils.fr(n) : String(n); },

  // ── Widget (HTML pur) ───────────────────────────────────────────────────────
  // vue : vuePublique (getMyRank, joinTdSpace) ; null (classe éteinte) → ''.
  htmlWidget: function (vue, esc) {
    var R = DevoirEleveRang;
    if (!vue) return '';
    var s = vue.saison;
    var tete;
    if (s) {
      var e = s.embleme;
      var progression = Math.max(0, Math.min(100, Number(s.progression) || 0));
      tete =
        '<div class="dv-rang-tete">' +
          DevoirRang.htmlEmbleme(e.index, 96, esc) +
          '<div class="dv-rang-infos">' +
            '<p class="dv-rang-chapitre">Saison du chapitre ' + esc(s.chapitre) + '</p>' +
            '<p class="dv-rang-libelle"><strong>' + esc(e.libelle + ' · ' + (Number(s.ps) || 0) + ' PS') + '</strong></p>' +
            '<div class="dv-rang-barre" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + progression + '" ' +
              'aria-label="' + esc(e.palier === 'maitre' ? 'PS accumulés en Maître' : 'Progression vers la division suivante') + '">' +
              '<span class="dv-rang-barre-remplie" style="width:' + progression + '%"></span></div>' +
            R._htmlAnnee(vue, esc) +
          '</div>' +
        '</div>';
    } else {
      tete =
        '<div class="dv-rang-tete dv-rang-tete--sans-saison">' +
          '<div class="dv-rang-infos">' +
            '<p class="dv-rang-libelle"><strong>' + esc(R.TEXTES.pas_de_saison) + '</strong></p>' +
            R._htmlAnnee(vue, esc) +
          '</div>' +
        '</div>';
    }
    return '<section class="dv-rang-widget" aria-label="Votre rang">' +
      tete +
      R._htmlGains(vue, esc) +
      (s ? R._htmlPromo(s, esc) + R._htmlObjectif(vue, esc) : '') +
      R._htmlSemaine(vue, esc) +
      '<p class="dv-rang-statut" role="status"></p>' +
      R._htmlCollection(vue, esc) +
    '</section>';
  },

  _htmlAnnee: function (vue, esc) {
    if (!vue.annee) return '<p class="dv-rang-annee">' + esc(DevoirEleveRang.TEXTES.annee_absente) + '</p>';
    return '<p class="dv-rang-annee">' + DevoirRang.htmlEmbleme(vue.annee.embleme.index, 40, esc) +
      '<span>' + esc('Rang de l\'année : ' + vue.annee.embleme.libelle) + '</span></p>';
  },

  // Gains arrivés pendant l'absence de l'étudiant (marqués vus par brancher).
  _htmlGains: function (vue, esc) {
    var gains = vue.gains_non_vus || [];
    if (!gains.length) return '';
    return '<ul class="dv-rang-gains">' + gains.slice(0, 3).map(function (g) {
      return '<li class="dv-rang-gain">' + esc('+' + (Number(g.gain_affiche) || 0) + ' PS · ' + (g.message || '')) + '</li>';
    }).join('') + '</ul>';
  },

  _htmlPromo: function (s, esc) {
    var R = DevoirEleveRang;
    var p = s.promo;
    var peut = s.peut_promo || {};
    if (p || peut.raison === 'promo_en_cours') {
      var palier = (p && p.palier_vise) || peut.palier_vise;
      var resultats = (p && p.resultats) || [];
      var texte;
      if (resultats.length) {
        var reste = typeof p.essais_ouverts === 'number' ? p.essais_ouverts : R.ESSAIS_PROMO - resultats.length;
        var marques = resultats.map(function (ok) { return ok ? '✔' : '✖'; }).join(' ');
        texte = 'Promotion vers ' + R.libellePalier(palier) + ' : ' + marques + ' · encore ' + R._pluriel(reste, 'exercice') + (reste > 1 ? ' au plus' : '');
      } else {
        texte = 'Promotion vers ' + R.libellePalier(palier) + ' en cours';
      }
      return '<div class="dv-rang-promo">' +
        '<p class="dv-rang-promo-etat">' + esc(texte) + '</p>' +
        '<button class="de-btn dv-rang-promo-continuer">Continuer ma promo</button>' +
      '</div>';
    }
    if (peut.ok) {
      return '<div class="dv-rang-promo">' +
        '<p class="dv-rang-promo-etat"><strong>' + esc(R.TEXTES.promo_attend) + '</strong></p>' +
        '<button class="de-btn dv-rang-promo-lancer" data-palier="' + esc(peut.palier_vise) + '">' + esc('Lancer ma promo vers ' + R.libellePalier(peut.palier_vise)) + '</button>' +
        '<div class="dv-rang-confirmation"></div>' +
      '</div>';
    }
    if (peut.raison === 'attente' && peut.restant > 0) {
      return '<div class="dv-rang-promo"><p class="dv-rang-promo-etat">' +
        esc('Encore ' + R._pluriel(peut.restant, 'exercice') + ' avant de retenter votre promo.') + '</p></div>';
    }
    return '';
  },

  // Objectif : la division visée (par défaut la suivante) ; atteint → on en propose un autre.
  _htmlObjectif: function (vue, esc) {
    var s = vue.saison;
    var index = s.embleme.index;
    if (index >= DevoirRang.INDEX_MAITRE) return '';
    var cible = vue.objectif ? vue.objectif.embleme : DevoirRang.emblemeDe(index + 1);
    var texte = cible.index <= index ? DevoirEleveRang.TEXTES.objectif_atteint : 'Objectif : ' + cible.libelle;
    return '<div class="dv-rang-objectif">' +
      '<p class="dv-rang-objectif-texte">' + esc(texte) + '</p>' +
      '<button class="de-btn de-btn--secondaire dv-rang-changer" aria-expanded="false">Changer</button>' +
      '<div class="dv-rang-choix" hidden></div>' +
    '</div>';
  },

  // Sélecteur des divisions au-dessus du rang actuel (jusqu'à Maître).
  htmlChoixObjectif: function (vue, esc) {
    if (!vue || !vue.saison) return '';
    var index = vue.saison.embleme.index;
    var boutons = [];
    for (var i = index + 1; i <= DevoirRang.INDEX_MAITRE; i++) {
      var e = DevoirRang.emblemeDe(i);
      boutons.push('<li><button class="dv-rang-cible" data-index="' + i + '">' + DevoirRang.htmlEmbleme(i, 40, esc) + '<span>' + esc(e.libelle) + '</span></button></li>');
    }
    if (!boutons.length) return '';
    return '<p class="dv-rang-choix-titre">Choisissez la division que vous visez :</p><ul class="dv-rang-cibles">' + boutons.join('') + '</ul>';
  },

  // Quêtes de la semaine, série de semaines actives, raid de la classe (compteur commun, sans nom).
  _htmlSemaine: function (vue, esc) {
    var R = DevoirEleveRang;
    var lignes = [];
    (vue.quetes || []).forEach(function (q) {
      lignes.push('<li class="dv-rang-quete' + (q.achevee ? ' dv-rang-quete--faite' : '') + '">' +
        (q.achevee ? '<span class="dv-rang-coche" aria-hidden="true">✔</span>' : '') +
        esc(q.libelle + ' : ' + (Number(q.fait) || 0) + '/' + (Number(q.cible) || 0)) + '</li>');
    });
    var serie = vue.serie || {};
    if (serie.longueur >= 1) {
      lignes.push('<li class="dv-rang-serie">' + esc('Série : ' + R._pluriel(serie.longueur, 'semaine') + ' active' + (serie.longueur > 1 ? 's' : '') +
        (serie.bonus > 1 ? ' · gains ×' + R._fr(serie.bonus) : '')) + '</li>');
    }
    var raid = vue.raid;
    if (raid && raid.objectif > 0) {
      lignes.push('<li class="dv-rang-raid">' + esc('Raid de la classe : ' + (Number(raid.fait) || 0) + '/' + raid.objectif + ' exercices cette semaine' +
        (raid.reussi ? ' · réussi !' : '')) + '</li>');
    }
    if (!lignes.length) return '';
    return '<div class="dv-rang-semaine"><p class="dv-rang-semaine-titre">Cette semaine</p><ul class="dv-rang-semaine-liste">' + lignes.join('') + '</ul></div>';
  },

  _htmlCollection: function (vue, esc) {
    var collection = vue.collection || [];
    var badges = vue.badges || [];
    if (!collection.length && !badges.length) return '';
    return '<details class="dv-rang-collection">' +
      '<summary>Ma collection (' + collection.length + ')</summary>' +
      (collection.length ? '<ul class="dv-rang-collection-liste">' + collection.map(function (c) {
        return '<li>' + DevoirRang.htmlEmbleme(c.embleme.index, 40, esc) + '<span>' + esc(c.embleme.libelle + ' · Chapitre ' + c.chapitre) + '</span></li>';
      }).join('') + '</ul>' : '') +
      (badges.length ? '<p class="dv-rang-badges">' + esc('Badges : ' + badges.map(function (b) { return b.libelle; }).join(', ')) + '</p>' : '') +
    '</details>';
  },

  htmlConfirmation: function (palier, esc) {
    var R = DevoirEleveRang;
    return '<div class="de-confirmation" role="dialog" aria-label="' + esc('Lancer ma promo vers ' + R.libellePalier(palier)) + '">' +
      '<p>' + esc(R.texteConfirmation(palier)) + '</p>' +
      '<div class="de-actions"><button class="de-btn dv-rang-promo-confirmer">Lancer ma promo</button>' +
      '<button class="de-btn de-btn--secondaire dv-rang-promo-annuler">Pas maintenant</button></div>' +
    '</div>';
  },

  // ── Bandeau après le rendu (HTML pur) ───────────────────────────────────────
  // etat : { phase: 'attente' } | { phase: 'tard' } | { phase: 'gain', effets, vue? }.
  htmlBandeau: function (etat, esc) {
    var R = DevoirEleveRang;
    if (!etat) return '';
    if (etat.phase === 'attente') {
      return '<div class="dv-rang-bandeau dv-rang-bandeau--attente" role="status">' +
        '<span class="dv-rang-indicateur" aria-hidden="true"></span>' + esc(R.TEXTES.attente) + '</div>';
    }
    if (etat.phase === 'tard') {
      return '<div class="dv-rang-bandeau dv-rang-bandeau--tard" role="status">' + esc(R.TEXTES.tard) + '</div>';
    }
    if (etat.phase !== 'gain') return '';
    var effets = (etat.effets || []).map(function (fx) { return R._htmlEffet(fx, esc); }).filter(Boolean);
    if (!effets.length) effets = ['<li class="dv-rang-effet">' + esc(R.TEXTES.corrigee) + '</li>'];
    var s = etat.vue && etat.vue.saison;
    var barre = s
      ? '<p class="dv-rang-bandeau-rang">' + esc(s.embleme.libelle + ' · ' + (Number(s.ps) || 0) + ' PS') + '</p>' +
        '<div class="dv-rang-barre dv-rang-barre--anime" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
          Math.max(0, Math.min(100, Number(s.progression) || 0)) + '" aria-label="Progression vers la division suivante">' +
          '<span class="dv-rang-barre-remplie" style="width:' + Math.max(0, Math.min(100, Number(s.progression) || 0)) + '%"></span></div>'
      : '';
    return '<div class="dv-rang-bandeau dv-rang-bandeau--gain" role="status"><ul class="dv-rang-effets">' + effets.join('') + '</ul>' + barre + '</div>';
  },

  // Un effet du rejeu (devoirRang.js, rejouer) en une ligne ; jamais de gain brut.
  _htmlEffet: function (fx, esc) {
    var R = DevoirEleveRang;
    var ligne = function (texte, image) { return '<li class="dv-rang-effet dv-rang-effet--' + esc(fx.type) + '">' + (image || '') + '<span>' + esc(texte) + '</span></li>'; };
    switch (fx && fx.type) {
      case 'gain': return ligne('+' + (Number(fx.affiche) || 0) + ' PS · ' + (fx.message || ''));
      case 'division': return ligne('Nouvelle division : ' + fx.libelle, DevoirRang.htmlEmbleme(fx.index, 48, esc));
      case 'palier': return ligne('Nouveau palier : ' + fx.libelle, DevoirRang.htmlEmbleme(fx.index, 48, esc));
      case 'porte': return ligne(R.TEXTES.promo_attend + ' : promotion vers ' + R.libellePalier(fx.palier_vise) + ', à lancer depuis la liste quand vous voulez.');
      case 'promo_gagnee': return ligne('Promotion gagnée : ' + fx.libelle + ' !', DevoirRang.htmlEmbleme(fx.index, 48, esc));
      case 'promo_manquee': return ligne(R.TEXTES.promo_manquee);
      case 'objectif_atteint': return ligne('Objectif atteint : ' + DevoirRang.emblemeDe(fx.index).libelle + ' ! Choisissez un nouvel objectif dans la liste.');
      case 'quete': return ligne(fx.gain_affiche > 0 ? 'Quête de la semaine accomplie : +' + fx.gain_affiche + ' PS' : 'Quête de la semaine accomplie');
      default: return '';
    }
  },

  // ── Couleur du palier visé ──────────────────────────────────────────────────
  // body.de-page[data-palier-vise] (css/styles.css) : accents de l'espace devoir à la couleur du
  // palier visé. Palier inconnu ou null : attribut retiré (couleurs ordinaires).
  poserCouleur: function (palier) {
    if (typeof document === 'undefined' || !document.body) return;
    var connus = DevoirRang.PALIERS.concat(['maitre']);
    if (palier && connus.indexOf(palier) !== -1) document.body.dataset.palierVise = palier;
    else delete document.body.dataset.palierVise;
  },

  // Nouvelle vue reçue : gardée pour l'espace TD et couleur mise à jour.
  _majVue: function (vue) {
    if (typeof DevoirEleveTd !== 'undefined') DevoirEleveTd._rang = vue || null;
    DevoirEleveRang.poserCouleur(DevoirEleveRang.palierVise(vue));
  },

  // Poste partagé (C22) : rien du rang de l'étudiant précédent ne reste (« Ce n'est pas mon nom »,
  // écran du code, premier écran, entrée dans une évaluation).
  oublier: function () {
    DevoirEleveRang._generation++;
    DevoirEleveRang.arreter();
    DevoirEleveRang._majVue(null);
  },

  // Gains marqués vus (getMyRank marquer_vus) : la vue complète remplace celle de l'espace TD,
  // seulement si le poste a toujours le même étudiant (réponse tardive après oublier()).
  _marquerVus: function (contexte) {
    var R = DevoirEleveRang;
    var generation = R._generation;
    DevoirFirebase.appeler('getMyRank', { session_id: contexte.session_id, etudiant_id: contexte.etudiant_id, marquer_vus: true })
      .then(function (r) {
        if (generation !== R._generation || !r || !r.rang || typeof DevoirEleveTd === 'undefined' || !DevoirEleveTd._rang) return;
        DevoirEleveTd._rang = r.rang;
      })
      .catch(function () {});
  },

  // Rang lu à la reprise d'un exercice d'entraînement (rafraîchissement) : couleur du palier visé.
  // Classe éteinte : le serveur refuse, rien ne change.
  charger: function (contexte) {
    if (!contexte || !contexte.session_id || !contexte.etudiant_id) return Promise.resolve(null);
    var generation = DevoirEleveRang._generation;
    return DevoirFirebase.appeler('getMyRank', { session_id: contexte.session_id, etudiant_id: contexte.etudiant_id }).then(function (r) {
      if (generation !== DevoirEleveRang._generation) return null;   // poste passé à un autre étudiant entre-temps
      DevoirEleveRang._majVue(r && r.rang);
      return r && r.rang;
    }).catch(function () { return null; });
  },

  // ── Liste de l'espace TD : boutons du widget ────────────────────────────────
  // contexte = { session_id, etudiant_id } (une séance d'entraînement de la classe).
  brancher: function (racine, contexte) {
    var R = DevoirEleveRang;
    var widget = racine && racine.querySelector('.dv-rang-widget');
    if (!widget || !contexte || !contexte.session_id || !contexte.etudiant_id) return;
    var vue = typeof DevoirEleveTd !== 'undefined' ? DevoirEleveTd._rang : null;
    var statut = widget.querySelector('.dv-rang-statut');
    var esc = DevoirEleve._esc;

    var lancer = widget.querySelector('.dv-rang-promo-lancer');
    if (lancer) {
      // Promotion possible : le serveur est réveillé d'avance, le clic ne paie pas son démarrage.
      DevoirFirebase.reveiller(['startPromotion']);
      lancer.addEventListener('click', function () {
        var zone = widget.querySelector('.dv-rang-confirmation');
        lancer.hidden = true;
        zone.innerHTML = R.htmlConfirmation(lancer.getAttribute('data-palier'), esc);
        var confirmer = zone.querySelector('.dv-rang-promo-confirmer');
        zone.querySelector('.dv-rang-promo-annuler').addEventListener('click', function () { zone.innerHTML = ''; lancer.hidden = false; lancer.focus(); });
        confirmer.addEventListener('click', function () { R._lancerPromo(contexte, confirmer, statut); });
        confirmer.focus();
      });
    }
    var continuer = widget.querySelector('.dv-rang-promo-continuer');
    if (continuer) continuer.addEventListener('click', function () { R._lancerPromo(contexte, continuer, statut); });

    var changer = widget.querySelector('.dv-rang-changer');
    if (changer) {
      changer.addEventListener('click', function () {
        var choix = widget.querySelector('.dv-rang-choix');
        var ouvrir = choix.hidden;
        choix.hidden = !ouvrir;
        changer.setAttribute('aria-expanded', String(ouvrir));
        if (!ouvrir) return;
        choix.innerHTML = R.htmlChoixObjectif(vue, esc);
        Array.prototype.forEach.call(choix.querySelectorAll('.dv-rang-cible'), function (b) {
          b.addEventListener('click', function () { R._choisirObjectif(Number(b.getAttribute('data-index')), contexte, racine, b, statut); });
        });
        var premier = choix.querySelector('.dv-rang-cible');
        if (premier) premier.focus();
      });
    }

    // Gains arrivés pendant l'absence : affichés une fois, puis marqués vus.
    if (vue && vue.gains_non_vus && vue.gains_non_vus.length) R._marquerVus(contexte);
  },

  // « Lancer ma promo » (après confirmation) ou « Continuer ma promo » : startPromotion renvoie la
  // copie de promotion (en cours, ou l'essai suivant), ou l'attente de la note d'un essai rendu.
  // La copie peut appartenir à une autre séance (C13) : on ouvre celle que le serveur désigne.
  // Un refus (attente, banque, saison fermée) est une information au « vous » : style neutre.
  _lancerPromo: function (contexte, bouton, statut) {
    var D = DevoirEleve;
    var R = DevoirEleveRang;
    if (bouton) bouton.disabled = true;
    if (statut) statut.textContent = R.TEXTES.lancement;
    DevoirFirebase.appeler('startPromotion', { session_id: contexte.session_id, etudiant_id: contexte.etudiant_id }).then(function (r) {
      D._caler(r.maintenant);
      if (r.attente_promo) {
        if (bouton) bouton.disabled = false;
        if (statut) statut.textContent = r.message || '';
        return;
      }
      DevoirEleveEntrainement._ouvrir(r.copie_id, r.session_id || contexte.session_id);
    }).catch(function (err) {
      if (bouton) bouton.disabled = false;
      if (statut) statut.textContent = D._messageErreur(err);
    });
  },

  // Nouvel objectif : setRankGoal renvoie la vue (palier visé et couleur à jour) ; le widget est redessiné.
  _choisirObjectif: function (index, contexte, racine, bouton, statut) {
    var D = DevoirEleve;
    var R = DevoirEleveRang;
    if (bouton) bouton.disabled = true;
    DevoirFirebase.appeler('setRankGoal', { session_id: contexte.session_id, etudiant_id: contexte.etudiant_id, index: index }).then(function (r) {
      D._caler(r.maintenant);
      if (!r.rang) return;
      R._majVue(r.rang);
      var ancien = racine.querySelector('.dv-rang-widget');
      if (!ancien) return;
      var boite = document.createElement('div');
      boite.innerHTML = R.htmlWidget(r.rang, D._esc);
      ancien.parentNode.replaceChild(boite.firstChild, ancien);
      R.brancher(racine, contexte);
      var changer = racine.querySelector('.dv-rang-changer');
      if (changer) changer.focus();
    }).catch(function (err) {
      if (bouton) bouton.disabled = false;
      if (statut) statut.textContent = D._messageErreur(err);
    });
  },

  // ── Bandeau après le rendu : suivi du gain ──────────────────────────────────
  // getMyRank toutes les 10 s, 3 min au plus, en mode léger (état stocké seulement : la classe
  // n'est pas relue à chaque tour) ; s'arrête dès que effets_par_copie[copieId] est là (même vide :
  // copie vide ou hors saison, « corrigée »),
  // dès que la zone quitte la page, ou à l'appel d'arreter(). Jamais de minuteur laissé derrière.
  // contexte : séance DE LA COPIE (C13 : une copie de promo peut venir d'une autre séance).
  suivreGain: function (copieId, contexte, zone) {
    var R = DevoirEleveRang;
    R.arreter();
    if (!copieId || !zone || !contexte || !contexte.session_id || !contexte.etudiant_id) return;
    var jeton = R._jeton;
    var debut = R._maintenant();
    var esc = typeof DevoirEleve !== 'undefined' ? DevoirEleve._esc : DevoirOutils.esc;
    var actif = function () { return jeton === R._jeton && zone.isConnected !== false; };
    zone.innerHTML = R.htmlBandeau({ phase: 'attente' }, esc);
    R._surveiller(zone);
    var suite = function () {
      if (R._maintenant() - debut >= R.DUREE_MAX_MS) {
        zone.innerHTML = R.htmlBandeau({ phase: 'tard' }, esc);
        R.arreter();
        return;
      }
      R._minuteur = R._planifier(tour, R.INTERVALLE_MS);
    };
    var tour = function () {
      R._minuteur = null;
      if (!actif()) { if (jeton === R._jeton) R.arreter(); return; }
      DevoirFirebase.appeler('getMyRank', { session_id: contexte.session_id, etudiant_id: contexte.etudiant_id, leger: true }).then(function (r) {
        if (!actif()) return;
        var vue = r && r.rang;
        if (vue) R._majVue(vue);
        var effets = vue && vue.effets_par_copie ? vue.effets_par_copie[copieId] : null;
        if (effets) {
          zone.innerHTML = R.htmlBandeau({ phase: 'gain', effets: effets, vue: vue }, esc);
          R.arreter();
          // Gain montré : marqué vu (il ne revient pas dans la liste) ; vue complète en retour.
          R._marquerVus(contexte);
          return;
        }
        suite();
      }).catch(function (err) {
        if (!actif()) return;
        // Rangs éteints entre-temps : plus rien du rang à l'écran.
        if (err && /failed-precondition/.test(String(err.code || ''))) {
          zone.innerHTML = '';
          R.oublier();
          return;
        }
        suite();   // réseau : on réessaie au tour suivant, dans la limite des 3 min
      });
    };
    tour();
  },

  // La zone du bandeau quitte la page (écran suivant) : le suivi s'arrête aussitôt.
  _surveiller: function (zone) {
    var R = DevoirEleveRang;
    if (typeof MutationObserver === 'undefined' || typeof document === 'undefined' || !document.body) return;
    R._observateur = new MutationObserver(function () { if (!zone.isConnected) R.arreter(); });
    R._observateur.observe(document.body, { childList: true, subtree: true });
  },

  arreter: function () {
    var R = DevoirEleveRang;
    R._jeton++;
    if (R._minuteur !== null && R._minuteur !== undefined) R._annuler(R._minuteur);
    R._minuteur = null;
    if (R._observateur) { R._observateur.disconnect(); R._observateur = null; }
  }
};

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirEleveRang;
