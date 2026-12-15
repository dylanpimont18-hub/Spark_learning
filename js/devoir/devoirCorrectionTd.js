// Relecture d'une copie de TD (panneau enseignant), appelée par DevoirCorrection pour les copies
// de type « td ». Chaque partie est montrée comme l'étudiant l'a vue : chaque zone de réponse
// ([data-bloc] de l'énoncé) est remplacée par ce qu'il a saisi (texte toujours échappé), le
// verdict (auto juste, auto faux, proposé, à voir), les points modifiables et l'attendu. Les captures
// sont lues dans le stockage (lecture réservée à l'enseignant par storage.rules), agrandissables.
// Écriture : DevoirCorrection (saveCorrection, validateCorrection), via les Cloud Functions.
var DevoirCorrectionTd = {
  _urls: {},          // chemin d'une capture → adresse de téléchargement (déjà demandée)
  _loupe: null,       // { element, retour } : capture agrandie

  LIBELLES_NATURE: { champ: 'Réponse', long: 'Réponse rédigée', capture: 'Capture', justification: 'Justification' },

  _esc: function (s) { return DevoirAdmin._esc(s); },
  _fr: function (x) { return DevoirCorrection._fr(x); },

  // « Partie A », « Exercice 1 » : mêmes noms que sur l'écran de l'étudiant (DevoirEleveTd._libelles).
  libelles: function (copie) {
    var libelles = {};
    var bonus = 0;
    (copie.attributions || []).slice().sort(function (a, b) { return a.rang - b.rang; }).forEach(function (a) {
      libelles[a.id] = a.bonus ? 'Exercice ' + (++bonus) : 'Partie ' + (a.partie || a.rang);
    });
    return libelles;
  },

  _propositionsParCritere: function (fiche) {
    var ia = {};
    ((fiche && fiche.ia && fiche.ia.criteres) || []).forEach(function (p) { ia[p.critere_id] = p; });
    return ia;
  },

  // Points de chaque critère avant la première modification de l'enseignant (instantané
  // modifications[0].avant), ou null si la fiche n'a jamais été modifiée.
  _initiaux: function (fiche) {
    var premiere = ((fiche && fiche.modifications) || [])[0];
    if (!premiere || !premiere.avant || !Array.isArray(premiere.avant.criteres)) return null;
    var points = {};
    premiere.avant.criteres.forEach(function (k) { points[k.critere_id] = k.points_obtenus; });
    return points;
  },

  // Verdict d'un critère : noté par l'enseignant (ses points ont changé depuis la proposition),
  // décidé par la comparaison automatique, pré-corrigé, ou encore à voir (proposition
  // incertaine, absente ou en erreur). Critère par critère : une modification ailleurs dans la partie ne change rien.
  verdict: function (c, p, fiche) {
    var initiaux = DevoirCorrectionTd._initiaux(fiche);
    if (initiaux && initiaux[c.critere_id] !== undefined && initiaux[c.critere_id] !== c.points_obtenus) return { code: 'enseignant', libelle: 'noté par vous', classe: 'info' };
    if (c.source === 'auto') return c.statut === 'valide' ? { code: 'auto_juste', libelle: 'auto juste', classe: 'ok' } : { code: 'auto_faux', libelle: 'auto faux', classe: 'ko' };
    if (p && !p.incertain) return { code: 'propose', libelle: 'proposé', classe: 'info' };
    return { code: 'a_voir', libelle: 'à voir', classe: 'avert' };
  },

  // Une partie a-t-elle encore un point à regarder avant de valider la copie ? Une partie qui ne
  // compte pas dans la note n'en a pas (sauf erreur de pré-correction, que validateCorrection refuse).
  aDesPointsAVoir: function (fiche) {
    if (!fiche) return true;
    if (fiche.statut === 'erreur_ia') return true;
    if (fiche.compte_dans_note === false) return false;
    if (fiche.prioritaire === true) return true;
    var T = DevoirCorrectionTd;
    var ia = T._propositionsParCritere(fiche);
    return ((fiche.finale && fiche.finale.criteres) || []).some(function (c) { return T.verdict(c, ia[c.critere_id], fiche).code === 'a_voir'; });
  },

  // Chemin de stockage d'une capture de cette copie (déposée par uploadCapture), sinon null.
  _cheminCapture: function (copieId, valeur) {
    return typeof valeur === 'string' && valeur.indexOf('devoir_td/' + copieId + '/') === 0 ? valeur : null;
  },

  // Une zone de réponse : verdict, réponse de l'étudiant (échappée), points, attendu, proposition.
  _htmlReponse: function (copie, fiche, c, p, pa, valeur) {
    var T = DevoirCorrectionTd;
    var e = T._esc;
    var v = T.verdict(c, p, fiche);
    var nature = c.nature || 'champ';
    var contenu;
    if (nature === 'capture') {
      var chemin = T._cheminCapture(copie.id, valeur);
      contenu = chemin
        ? '<span class="dv-td-corr-capture"><img class="dv-td-corr-img" data-chemin="' + e(chemin) + '" alt="Capture déposée par l\'étudiant" title="Cliquer pour agrandir" tabindex="0" role="button" />' +
          '<span class="dv-td-corr-chargement">Chargement de la capture…</span></span>'
        : '<span class="dv-td-corr-texte dv-td-corr-texte--vide">aucune capture déposée</span>';
    } else {
      var t = typeof valeur === 'string' ? valeur : '';
      // Justification ou réponse longue : lignes d'équation rendues par KaTeX (jamais de LaTeX brut).
      var html = t.trim() && nature !== 'champ' && typeof DevoirEquation !== 'undefined' ? DevoirEquation.htmlReponse(t, {}) : e(t);
      contenu = '<span class="dv-td-corr-texte' + (t.trim() ? '' : ' dv-td-corr-texte--vide') + '">' + (t.trim() ? html : 'vide') + '</span>';
    }
    // Points modifiables seulement sur une fiche complète (une fiche sans « finale » ne s'enregistre pas).
    var points = fiche && fiche.finale
      ? '<span class="dc-critere-points dv-td-corr-points"><input class="dv-input dc-points" type="number" inputmode="decimal" min="0" max="' + e(c.points_max) + '" step="0.5" value="' + e(c.points_obtenus) +
        '" data-critere="' + e(c.critere_id) + '" aria-label="Points : ' + e(c.label) + '" oninput="DevoirCorrection._touche(\'' + e(fiche.id) + '\')" /> / ' + e(T._fr(c.points_max)) + '</span>'
      : '';
    var badge = '<span class="dv-etat dv-etat--' + v.classe + ' dv-td-corr-badge">' + e(v.libelle) + '</span>';
    var attendu = ((pa || {}).corrige || {})[c.critere_id];
    var htmlAttendu = attendu !== undefined && attendu !== null && String(attendu).trim()
      ? '<span class="dv-td-corr-attendu">' + (nature === 'capture' ? 'Consigne : ' : 'Attendu : ') + e(attendu) + '</span>' : '';
    var avis = p && c.source !== 'auto'
      ? '<span class="dv-td-corr-prop">Proposé : ' + e(T._fr(p.points_obtenus)) + ' — ' + e(p.justification) + (p.incertain ? ' <span class="dv-etat dv-etat--avert">incertain</span>' : '') + '</span>' : '';
    var enLigne = nature === 'champ';
    return '<span class="dv-td-corr-rep dv-td-corr-rep--' + e(nature) + ' dv-td-corr-rep--' + v.code + '" data-critere="' + e(c.critere_id) + '" title="' + e(c.label) + '">' +
      '<span class="dv-td-corr-ligne">' + badge +
        (enLigne ? contenu : '<span class="dv-td-corr-label">' + e(T.LIBELLES_NATURE[nature] || 'Réponse') + '</span>') + points + '</span>' +
      (enLigne ? '' : contenu) + htmlAttendu + avis +
    '</span>';
  },

  // Énoncé de la partie, chaque [data-bloc] remplacé par la réponse de l'étudiant. Les critères
  // sans zone dans l'énoncé sont listés à la suite.
  htmlPartie: function (copie, attribution, privee, fiche) {
    var T = DevoirCorrectionTd;
    var a = attribution;
    var pa = privee || {};
    var reponses = ((copie.reponses || {})[a.id] || {}).blocs || {};
    var criteres = fiche && fiche.finale ? fiche.finale.criteres : (pa.bareme || []).map(function (b) {
      return { critere_id: b.id, label: b.label, points_obtenus: 0, points_max: b.points, nature: b.nature };
    });
    var parId = {};
    criteres.forEach(function (c) { parId[c.critere_id] = c; });
    var ia = T._propositionsParCritere(fiche);
    var vus = {};
    var modele = document.createElement('template');
    // Énoncé rédigé par l'enseignant (HTML extrait du Typst), comme sur l'écran de l'étudiant.
    modele.innerHTML = a.enonce || '';
    Array.prototype.forEach.call(modele.content.querySelectorAll('[data-bloc]'), function (el) {
      var id = el.getAttribute('data-bloc');
      var c = parId[id];
      var morceau = document.createElement('template');
      morceau.innerHTML = c ? T._htmlReponse(copie, fiche, c, ia[id], pa, reponses[id])
        : '<span class="dv-td-corr-inconnu">zone sans critère de notation</span>';
      el.parentNode.replaceChild(morceau.content, el);
      vus[id] = true;
    });
    var restants = criteres.filter(function (c) { return !vus[c.critere_id]; });
    return '<div class="dv-td-corr-enonce dv-td-texte">' + modele.innerHTML + '</div>' +
      (restants.length
        ? '<div class="dv-td-corr-autres"><div class="dc-sous-titre">Autres réponses de la partie</div>' + restants.map(function (c) {
            return '<div class="dv-td-corr-autre"><span class="dc-critere-label">' + T._esc(c.label) + '</span>' + T._htmlReponse(copie, fiche, c, ia[c.critere_id], pa, reponses[c.critere_id]) + '</div>';
          }).join('') + '</div>'
        : '');
  },

  // Colonne de droite : origine de la proposition, note de la partie, erreurs relevées (une erreur
  // répétée n'est pénalisée qu'une fois), commentaire, prise en compte, enregistrement.
  htmlFiche: function (copie, a, pa, fiche) {
    var T = DevoirCorrectionTd;
    var C = DevoirCorrection;
    var e = T._esc;
    if (!fiche) return '<div class="dc-colonne-titre">Correction</div><p class="dv-vide">Pas encore de fiche pour cette partie : lancez la pré-correction depuis la liste des copies.</p>';
    // Fiche sans « finale » (document incomplet) : signalée au lieu de faire planter l'écran.
    if (!fiche.finale) return C._htmlFicheIncomplete(fiche, '');
    var ia = fiche.ia;
    var parIa = T._propositionsParCritere(fiche);
    var criteres = (fiche.finale && fiche.finale.criteres) || [];
    var compte = { auto_juste: 0, auto_faux: 0, propose: 0, enseignant: 0, a_voir: 0 };
    criteres.forEach(function (c) { compte[T.verdict(c, parIa[c.critere_id], fiche).code]++; });
    var entete;
    if (fiche.statut === 'erreur_ia') {
      entete = '<div class="dv-msg dv-msg--erreur"><strong>Erreur de pré-correction</strong> — ' + e(fiche.erreur_ia) + ' Les réponses « à voir » sont à noter à la main.</div>';
    } else if (fiche.statut === 'non_notee') {
      entete = '<div class="dv-msg dv-msg--avert">Partie non notée. À vous de décider si elle compte dans la note.</div>';
    } else if (ia) {
      var signaux = [];
      if (ia.confiance < 0.6) signaux.push('confiance basse');
      (ia.alertes || []).forEach(function (x) { signaux.push(C.LIBELLES_ALERTE[x] || x); });
      if (ia.incertains) signaux.push(ia.incertains + ' réponse' + (ia.incertains > 1 ? 's' : '') + ' où la proposition est incertaine');
      entete = '<div class="dc-prop-meta">Proposition sur les réponses pré-corrigées : <strong>' + e(T._fr(ia.note_proposee)) + ' / ' + e(T._fr(ia.note_max)) + '</strong> · confiance ' + Math.round(ia.confiance * 100) + ' %' +
        (signaux.length ? ' · ' + signaux.map(function (s) { return '<span class="dv-etat dv-etat--avert">' + e(s) + '</span>'; }).join(' ') : '') +
        '</div>' +
        ((ia.ecarts || []).length ? '<div class="dv-msg dv-msg--avert"><strong>À vérifier</strong><ul>' + ia.ecarts.map(function (x) { return '<li>' + e(x) + '</li>'; }).join('') + '</ul></div>' : '');
    } else if (fiche.source === 'auto') {
      entete = '<div class="dc-prop-meta">Réponses courtes comparées automatiquement' + (compte.a_voir ? ' ; le reste est à noter à la main.' : '.') + '</div>';
    } else {
      entete = '<div class="dc-prop-meta">Correction à la main.</div>';
    }
    var resume = [];
    if (compte.auto_juste) resume.push(compte.auto_juste + ' auto juste');
    if (compte.auto_faux) resume.push(compte.auto_faux + ' auto faux');
    if (compte.propose) resume.push(compte.propose + ' pré-corrigée' + (compte.propose > 1 ? 's' : ''));
    if (compte.enseignant) resume.push(compte.enseignant + ' notée' + (compte.enseignant > 1 ? 's' : '') + ' par vous');
    if (compte.a_voir) resume.push('<strong>' + compte.a_voir + ' à voir</strong>');
    var libelleDe = function (id) { var c = criteres.find(function (k) { return k.critere_id === id; }); return c ? c.label : id; };
    var erreurs = ia && (ia.erreurs || []).length
      ? '<div class="dc-sous-titre">Erreurs relevées</div><ul class="dc-liste dv-td-corr-erreurs">' + ia.erreurs.map(function (x) {
          // Publiée seulement si elle coûte des points dans la note enregistrée (même règle que le
          // retour construit par le serveur : DevoirTd.erreurPubliee).
          var publiee = DevoirTd.erreurPubliee(x, fiche);
          return '<li><strong>' + e(x.etiquette) + '</strong> (' + e(x.gravite) + (x.propagee ? ', propagée' : '') + ') — ' + e(x.description) +
            ((x.critere_ids || []).length ? ' <span class="dv-carte-meta">· ' + x.critere_ids.map(function (id) { return e(libelleDe(id)); }).join(', ') + '</span>' : '') +
            ' <span class="dv-etat dv-etat--' + (publiee ? 'info' : 'avert') + ' dv-td-corr-publication" data-publiee="' + (publiee ? '1' : '0') + '"' +
              (publiee ? '' : ' title="Aucun point perdu sur les réponses qu\'elle cite (points rendus, partie non comptée ou erreur propagée) : l\'étudiant ne la verra pas"') + '>' +
              (publiee ? 'sera publiée' : 'ne sera pas publiée') + '</span></li>';
        }).join('') + '</ul>'
      : '';
    var libelles = T.libelles(copie);
    var dedoublonnage = (fiche.dedoublonnage || []).length
      ? '<div class="dc-sous-titre">Erreurs déjà comptées dans une autre partie</div><div class="dv-td-corr-dedoublonnage">' + fiche.dedoublonnage.map(function (x) {
          var c = criteres.find(function (k) { return k.critere_id === x.critere_id; });
          var retablie = !!c && c.points_obtenus === x.avant && x.avant !== x.apres;
          var ailleurs = (libelles[x.deja_comptee_dans] || 'une autre partie').replace(/^Partie /, 'partie ').replace(/^Exercice /, 'exercice ');
          return '<div class="dv-td-corr-dedoublon" data-critere="' + e(x.critere_id) + '"><span><strong>' + e(x.etiquette) + '</strong> — ' + e(libelleDe(x.critere_id)) + ' : ' +
            (retablie ? 'Pénalité rétablie (' + e(T._fr(x.avant)) + ' point' + (x.avant > 1 ? 's' : '') + ').'
              : 'pénalisée une seule fois (déjà comptée en ' + e(ailleurs) + ') : ' + e(T._fr(x.apres)) + ' point' + (x.apres > 1 ? 's' : '') + ' au lieu de ' + e(T._fr(x.avant)) + '.') + '</span>' +
            (retablie ? '' : '<button class="dv-btn-lien dv-td-corr-retablir" onclick="DevoirCorrectionTd.retablir(\'' + e(fiche.id) + '\', \'' + e(x.critere_id) + '\')">Rétablir la pénalité</button>') +
          '</div>';
        }).join('') + '</div>'
      : '';
    return '<div class="dc-colonne-titre">Correction' + ((fiche.modifications || []).length ? ' <span class="dv-etat dv-etat--info">modifiée par vous</span>' : '') +
        (fiche.statut === 'validee' ? ' <span class="dv-etat dv-etat--ok">validée</span>' : '') + '</div>' +
      entete +
      (resume.length ? '<p class="dv-td-corr-resume">' + resume.join(' · ') + '</p>' : '') +
      '<div class="dc-total">Note de la partie : <strong id="dc-total-' + e(fiche.id) + '">' + e(T._fr(fiche.finale.note || 0)) + '</strong> / ' + e(T._fr(fiche.finale.note_max || 0)) +
        (fiche.bonus ? ' <span class="dv-carte-meta">· bonus : ses points s\'ajoutent sans compter dans le maximum</span>' : '') + '</div>' +
      erreurs + dedoublonnage +
      '<label class="dv-label">Commentaire pour l\'étudiant<textarea class="dv-textarea dc-commentaire" rows="3" oninput="DevoirCorrection._touche(\'' + e(fiche.id) + '\')">' + e(fiche.finale.commentaire_pour_etudiant) + '</textarea></label>' +
      (ia && ia.note_pour_enseignant ? '<p class="dv-aide"><strong>Remarque pour vous :</strong> ' + e(ia.note_pour_enseignant) + '</p>' : '') +
      '<label class="ap-toggle-row"><span>Compter cette partie dans la note finale</span><input type="checkbox" class="dc-compte"' + (fiche.compte_dans_note ? ' checked' : '') + ' onchange="DevoirCorrection._touche(\'' + e(fiche.id) + '\')" /></label>' +
      '<div class="dv-boutons"><button class="dv-btn-secondaire dc-enregistrer" onclick="DevoirCorrection._enregistrer(\'' + e(fiche.id) + '\', true)">Enregistrer mes modifications</button>' +
        '<span class="dv-aide dc-etat-fiche" aria-live="polite"></span></div>';
  },

  // Carte complète d'une partie (DevoirCorrection._htmlExercice) : même conteneur .dc-exercice,
  // pour que la saisie des points et l'enregistrement passent par DevoirCorrection.
  htmlCarte: function (copie, a, pa, fiche) {
    var T = DevoirCorrectionTd;
    var e = T._esc;
    var libelle = T.libelles(copie)[a.id] || 'Partie ' + a.rang;
    return '<article class="dc-exercice dv-td-corr" data-att="' + e(a.id) + '">' +
      '<div class="dc-exercice-titre">' + e(libelle) + ' — ' + e(a.titre) + (a.bonus ? ' <span class="dv-td-bonus">bonus</span>' : '') + '</div>' +
      '<div class="dv-td-corr-grille">' +
        '<div class="dc-colonne"><div class="dc-colonne-titre">Copie de l\'étudiant, chaque réponse à sa place</div>' + T.htmlPartie(copie, a, pa, fiche) + '</div>' +
        '<div class="dc-colonne dv-td-corr-fiche">' + T.htmlFiche(copie, a, pa, fiche) + '</div>' +
      '</div>' +
    '</article>';
  },

  // Après chaque affichage : captures lues dans le stockage, clic pour agrandir.
  apresRendu: function (zone) {
    var T = DevoirCorrectionTd;
    Array.prototype.forEach.call(zone.querySelectorAll('img.dv-td-corr-img[data-chemin]'), function (img) {
      var chemin = img.getAttribute('data-chemin');
      var etat = img.parentNode.querySelector('.dv-td-corr-chargement');
      img.addEventListener('load', function () { if (etat) etat.hidden = true; });
      img.addEventListener('click', function () { T.agrandir(img); });
      img.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); T.agrandir(img); } });
      if (T._urls[chemin]) { img.src = T._urls[chemin]; return; }
      DevoirFirebase.stockage().then(function (st) { return st.ref(chemin).getDownloadURL(); }).then(function (url) {
        T._urls[chemin] = url;
        img.src = url;
      }).catch(function (err) {
        console.error('[DevoirCorrectionTd] capture ' + chemin + ' :', err);
        if (etat) etat.textContent = 'Capture introuvable dans le stockage.';
      });
    });
  },

  agrandir: function (img) {
    var T = DevoirCorrectionTd;
    if (!img.src) return;
    T.fermerLoupe();
    var loupe = document.createElement('div');
    loupe.className = 'dv-td-corr-loupe';
    loupe.setAttribute('role', 'dialog');
    loupe.setAttribute('aria-modal', 'true');
    loupe.setAttribute('aria-label', 'Capture agrandie');
    loupe.innerHTML = '<button type="button" class="dv-td-corr-loupe-fermer" aria-label="Fermer">Fermer ✕</button><img alt="" />';
    loupe.querySelector('img').src = img.src;
    loupe.querySelector('img').alt = img.alt;
    loupe.addEventListener('click', T.fermerLoupe);
    document.body.appendChild(loupe);
    document.addEventListener('keydown', T._surTouche);
    T._loupe = { element: loupe, retour: img };
    loupe.querySelector('button').focus();
  },

  _surTouche: function (ev) { if (ev.key === 'Escape') DevoirCorrectionTd.fermerLoupe(); },

  fermerLoupe: function () {
    var T = DevoirCorrectionTd;
    if (!T._loupe) return;
    var l = T._loupe;
    T._loupe = null;
    document.removeEventListener('keydown', T._surTouche);
    if (l.element.parentNode) l.element.parentNode.removeChild(l.element);
    if (l.retour && document.body.contains(l.retour)) l.retour.focus();
  },

  // Partie qu'une nouvelle pré-correction reprendrait sans forcer (runPreCorrection) :
  // pas encore pré-corrigée, jamais modifiée ni validée, des réponses non décidées automatiquement.
  aReprendre: function (fiche) {
    if (!fiche || fiche.ia || (fiche.modifications || []).length) return false;
    if (fiche.statut === 'validee' || fiche.statut === 'non_notee') return false;
    return ((fiche.finale && fiche.finale.criteres) || []).some(function (c) { return c.source !== 'auto'; });
  },

  // « Pré-corriger ce qui reste » (copie corrigée à la main) : les parties modifiées par
  // l'enseignant ne sont pas touchées.
  preCorrigerReste: async function (copieId) {
    var C = DevoirCorrection;
    if (Object.keys(C._modifie).length) { C._toast('Enregistrez d\'abord vos modifications.', 'error'); return; }
    var n = C._fichesDe(copieId).filter(DevoirCorrectionTd.aReprendre).length;
    if (!n || C._enCours) return;
    if (!confirm('Pré-corriger les réponses encore à juger (' + n + ' partie' + (n > 1 ? 's' : '') + ') ?\n\n' +
      'Les parties que vous avez modifiées ne sont pas touchées.')) return;
    C._enCours = true;
    var bouton = document.getElementById('dc-relancer-reste');
    if (bouton) bouton.disabled = true;
    try {
      var r = await DevoirFirebase.appeler('runPreCorrection', { copie_id: copieId });
      C._toast((r.corrigees || 0) + ' partie' + ((r.corrigees || 0) > 1 ? 's' : '') + ' pré-corrigée' + ((r.corrigees || 0) > 1 ? 's' : '') +
        (r.erreurs ? ', ' + r.erreurs + ' en erreur (à corriger à la main)' : '') + '.', r.erreurs ? 'error' : 'success');
    } catch (err) {
      console.error('[DevoirCorrectionTd] runPreCorrection :', err);
      C._toast(err.message || 'Pré-correction impossible.', 'error');
    }
    C._enCours = false;
    await C._chargerPrives();
    C._afficher();
  },

  // « Rétablir la pénalité » : le critère reprend ses points d'avant le dédoublonnage. La fiche
  // devient « modifiée par vous » : une pré-correction relancée ne la touche plus. Rien n'est envoyé
  // si le critère a déjà ces points ; sur une copie validée, l'enseignant confirme d'abord que la
  // note finale sera retirée jusqu'à la prochaine validation.
  retablir: async function (ficheId, critereId) {
    var C = DevoirCorrection;
    if (C._modifie[ficheId]) { C._toast('Enregistrez d\'abord vos modifications de cette partie.', 'error'); return; }
    var fiche = C._fiches.find(function (f) { return f.id === ficheId; });
    var ligne = fiche && (fiche.dedoublonnage || []).find(function (x) { return x.critere_id === critereId; });
    if (!ligne || !fiche.finale) return;
    var critere = (fiche.finale.criteres || []).find(function (k) { return k.critere_id === critereId; });
    if (!critere) return;
    if (!C.ficheModifiee(fiche, { attribution_id: ficheId, criteres: [{ critere_id: critereId, points_obtenus: ligne.avant }] })) {
      C._toast('Cette pénalité est déjà rétablie (' + DevoirCorrectionTd._fr(ligne.avant) + ' point' + (ligne.avant > 1 ? 's' : '') + ').', 'info');
      return;
    }
    if (!C._confirmerRetraitNote(fiche.copie_id)) return;
    try {
      await DevoirFirebase.appeler('saveCorrection', { attribution_id: ficheId, criteres: [{ critere_id: critereId, points_obtenus: ligne.avant }] });
    } catch (err) {
      console.error('[DevoirCorrectionTd] saveCorrection :', err);
      C._toast(err.message || 'Enregistrement impossible.', 'error');
      return;
    }
    await C._chargerPrives();
    C._toast('Pénalité rétablie. La note de la partie est recalculée.', 'success');
    if (!Object.keys(C._modifie).length) C._afficher();
  }
};
