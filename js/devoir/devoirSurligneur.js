// Surligneur de l'énoncé, page étudiant (évaluations et TD ; demande de Dylan, 2026-12-04).
// Bouton « Surligneur » : en mode surligneur, un clic sur un mot le surligne (ou le retire), un
// glissé surligne tous les mots parcourus. Ne repose pas sur la sélection du navigateur : il marche
// aussi quand la copie de l'énoncé est bloquée (user-select: none). Les mots surlignés sont gardés
// sur le poste (localStorage), rechargement compris.
// 2026-12-16 (Dylan) : surlignage rouge, envoyé avec la copie (évaluation et entraînement) : le
// choix des données est noté par la pré-correction. Par exercice, { indices, passages } : rang des
// mots surlignés (span.de-mot) et suites de mots consécutifs réunies. La page étudiant l'envoie
// (DevoirEleve) ; le serveur le rend au rechargement sur un autre poste (opts.serveur) ; l'écran
// de correction le replace sur l'énoncé (marquer). Un TD ne l'envoie pas.
// Global DevoirSurligneur ; chargé par devoir.html avant devoirEleve.js, et par index.html (écran de
// correction de l'enseignant : marquer, passages).
var DevoirSurligneur = (function () {
  'use strict';

  var PREFIXE = 'spark_devoir_surligne_';
  // Jamais découpés en mots : zones de réponse, contrôles, formules déjà rendues (un seul bloc).
  var EXCLUS = '.de-eq-pile, .dv-td-capture, textarea, input, select, button, script, style, math-field, .de-surligneur';
  var actifMode = false;
  var glisse = null;   // { conteneur, debut, fin, bouge }

  // Mémoire du poste : { indices, passages } (avant le 2026-12-16 : la liste des indices seule).
  // null : rien n'a jamais été surligné sur ce poste pour cette clé (le serveur peut alors fournir
  // les marques) ; { indices: [] } : tout a été retiré ici, ce choix prime.
  function lireDonnees(cle) {
    var v;
    try { v = JSON.parse(localStorage.getItem(PREFIXE + cle) || 'null'); } catch (e) { return null; }
    if (Array.isArray(v)) return { indices: v.filter(entierPositif), passages: null };
    if (v && typeof v === 'object' && Array.isArray(v.indices)) {
      return { indices: v.indices.filter(entierPositif), passages: Array.isArray(v.passages) ? v.passages.filter(function (p) { return typeof p === 'string'; }) : null };
    }
    return null;
  }
  function entierPositif(n) { return typeof n === 'number' && isFinite(n) && Math.floor(n) === n && n >= 0; }
  function ecrire(cle, indices, passages) {
    try { localStorage.setItem(PREFIXE + cle, JSON.stringify({ indices: indices, passages: passages || [] })); }
    catch (e) { /* stockage plein ou refusé : le surlignage reste à l'écran */ }
  }

  // Ce qui part avec la copie pour un exercice : { indices, passages }, ou null si rien n'a été
  // surligné sur ce poste (le serveur garde alors ce qu'il a).
  function donnees(cle) {
    var d = lireDonnees(cle);
    return d ? { indices: d.indices.slice(), passages: (d.passages || []).slice() } : null;
  }

  // Mots d'un texte : chaque mot garde l'espace qui le suit (surlignage continu d'un mot à l'autre).
  function decouperMots(texte) { return String(texte).match(/\s+|\S+\s*/g) || []; }

  // Pure (testée) : suites de mots consécutifs. indices : rangs surlignés (dans n'importe quel
  // ordre) ; textes : texte de chaque mot de l'énoncé, dans l'ordre. Chaque suite devient un passage
  // (mots réunis par une espace) ; un rang sans texte est ignoré.
  function regrouperPassages(indices, textes) {
    var tri = (indices || []).filter(entierPositif).sort(function (a, b) { return a - b; })
      .filter(function (n, i, t) { return i === 0 || t[i - 1] !== n; });
    var passages = [];
    var courant = [];
    var precedent = null;
    tri.forEach(function (n) {
      var t = String((textes || [])[n] == null ? '' : textes[n]).replace(/\s+/g, ' ').trim();
      if (precedent !== null && n !== precedent + 1 && courant.length) { passages.push(courant.join(' ')); courant = []; }
      if (t) courant.push(t);
      precedent = n;
    });
    if (courant.length) passages.push(courant.join(' '));
    return passages;
  }

  // Texte d'un mot à l'écran : une formule rendue par KaTeX redonne sa source entre « $ » (celle de
  // l'énoncé, que la pré-correction lit aussi) ; sinon le texte affiché.
  function texteMot(m) {
    if (m.classList && m.classList.contains('katex')) {
      var a = m.querySelector('annotation');
      if (a && a.textContent.trim()) return '$' + a.textContent.trim() + '$';
    }
    return (m.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function mots(conteneur) { return Array.prototype.slice.call(conteneur.querySelectorAll('.de-mot')); }

  function htmlBouton() {
    return '<button type="button" class="de-surligneur' + (actifMode ? ' actif' : '') + '" aria-pressed="' + actifMode + '" title="Surligner les mots importants du sujet (clic ou glissé ; clic pour retirer)">' +
      '<span class="de-surligneur-pastille" aria-hidden="true"></span><span class="de-surligneur-libelle">' + (actifMode ? 'Surligneur activé' : 'Surligneur') + '</span></button>';
  }

  function majBoutons() {
    document.body.classList.toggle('de-surligneur-actif', actifMode);
    Array.prototype.forEach.call(document.querySelectorAll('.de-surligneur'), function (b) {
      b.classList.toggle('actif', actifMode);
      b.setAttribute('aria-pressed', actifMode ? 'true' : 'false');
      var l = b.querySelector('.de-surligneur-libelle');
      if (l) l.textContent = actifMode ? 'Surligneur activé' : 'Surligneur';
    });
  }

  function basculer() { actifMode = !actifMode; majBoutons(); }

  // Branche les boutons « Surligneur » présents dans racine.
  function brancherBoutons(racine) {
    Array.prototype.forEach.call((racine || document).querySelectorAll('.de-surligneur'), function (b) {
      if (b._surligneur) return;
      b._surligneur = true;
      b.addEventListener('click', basculer);
    });
    majBoutons();
  }

  // Découpe le texte de conteneur en mots cliquables (une fois), remet les mots surlignés de cle.
  // opts (2026-12-16, facultatif) : serveur = { indices, passages } enregistrés avec la copie, repris
  // si ce poste n'a rien en mémoire (autre poste, mémoire effacée) ; surChange(cle, donnees) :
  // appelé à chaque surlignage ou retrait de l'étudiant (la page programme l'envoi).
  function appliquer(conteneur, cle, opts) {
    if (!conteneur) return;
    conteneur._surligneCle = cle;
    conteneur._surligneOpts = opts || {};
    decouper(conteneur, true);
    var local = lireDonnees(cle);
    var serveur = conteneur._surligneOpts.serveur;
    if (!local && serveur && Array.isArray(serveur.indices) && serveur.indices.length) {
      ecrire(cle, serveur.indices.filter(entierPositif), Array.isArray(serveur.passages) ? serveur.passages : []);
      local = lireDonnees(cle);
    }
    var garde = local ? local.indices : [];
    mots(conteneur).forEach(function (m, i) { m.classList.toggle('de-surligne', garde.indexOf(i) !== -1); });
    // Mémoire d'avant le 2026-12-16 (indices seuls) : les passages sont recalculés à l'écran.
    if (local && local.passages === null) ecrire(cle, local.indices, passagesDe(conteneur));
  }

  // Écran de correction (enseignant) : même découpage que la page de l'étudiant, sans rien de
  // cliquable, puis les mots surlignés (indices envoyés avec la copie) en rouge. Le conteneur doit
  // contenir l'énoncé tel que l'étudiant l'a vu, formules déjà rendues par KaTeX.
  function marquer(conteneur, indices) {
    if (!conteneur) return;
    decouper(conteneur, false);
    var garde = (indices || []).filter(entierPositif);
    mots(conteneur).forEach(function (m, i) { m.classList.toggle('de-surligne', garde.indexOf(i) !== -1); });
  }

  // Passages surlignés à l'écran, dans l'ordre de l'énoncé.
  function passagesDe(conteneur) {
    var liste = mots(conteneur);
    var indices = [];
    liste.forEach(function (m, i) { if (m.classList.contains('de-surligne')) indices.push(i); });
    return regrouperPassages(indices, liste.map(texteMot));
  }

  // Découpage en span.de-mot, une seule fois par conteneur ; interactif : surlignage au pointeur.
  function decouper(conteneur, interactif) {
    if (!conteneur._surligneDecoupe) {
      conteneur._surligneDecoupe = true;
      var textes = [];
      var parcours = document.createTreeWalker(conteneur, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
        acceptNode: function (n) {
          if (n.nodeType === 1) {
            if (n.matches(EXCLUS)) return NodeFilter.FILTER_REJECT;
            if (n.classList.contains('katex')) { n.classList.add('de-mot'); return NodeFilter.FILTER_REJECT; }   // formule : un seul « mot »
            return NodeFilter.FILTER_SKIP;
          }
          return /\S/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
      });
      while (parcours.nextNode()) textes.push(parcours.currentNode);
      textes.forEach(function (t) {
        var frag = document.createDocumentFragment();
        decouperMots(t.nodeValue).forEach(function (m) {
          if (!/\S/.test(m)) { frag.appendChild(document.createTextNode(m)); return; }
          var s = document.createElement('span');
          s.className = 'de-mot';
          s.textContent = m;
          frag.appendChild(s);
        });
        t.parentNode.replaceChild(frag, t);
      });
    }
    if (interactif && !conteneur._surligneBranche) {
      conteneur._surligneBranche = true;
      brancherConteneur(conteneur);
    }
  }

  function enregistrer(conteneur) {
    var indices = [];
    mots(conteneur).forEach(function (m, i) { if (m.classList.contains('de-surligne')) indices.push(i); });
    var passages = passagesDe(conteneur);
    ecrire(conteneur._surligneCle, indices, passages);
    var o = conteneur._surligneOpts || {};
    if (typeof o.surChange === 'function') {
      try { o.surChange(conteneur._surligneCle, { indices: indices, passages: passages }); } catch (e) { /* la page garde la main */ }
    }
  }

  function motSous(conteneur, x, y) {
    var el = document.elementFromPoint(x, y);
    var m = el && el.closest ? el.closest('.de-mot') : null;
    return m && conteneur.contains(m) ? m : null;
  }

  function apercu(conteneur) {
    var liste = mots(conteneur);
    var a = liste.indexOf(glisse.debut), b = liste.indexOf(glisse.fin);
    var lo = Math.min(a, b), hi = Math.max(a, b);
    liste.forEach(function (m, i) { m.classList.toggle('de-surligne-apercu', i >= lo && i <= hi); });
  }

  function brancherConteneur(conteneur) {
    conteneur.addEventListener('pointerdown', function (ev) {
      if (!actifMode || ev.button !== 0) return;
      var m = ev.target.closest ? ev.target.closest('.de-mot') : null;
      if (!m || !conteneur.contains(m)) return;
      ev.preventDefault();   // ni sélection de texte, ni focus d'un champ voisin
      glisse = { conteneur: conteneur, debut: m, fin: m, bouge: false };
      try { conteneur.setPointerCapture(ev.pointerId); } catch (e) { /* pointeur déjà relâché */ }
      apercu(conteneur);
    });
    conteneur.addEventListener('pointermove', function (ev) {
      if (!glisse || glisse.conteneur !== conteneur) return;
      var m = motSous(conteneur, ev.clientX, ev.clientY);
      if (m && m !== glisse.fin) { glisse.fin = m; glisse.bouge = true; apercu(conteneur); }
    });
    var finir = function () {
      if (!glisse || glisse.conteneur !== conteneur) return;
      var liste = mots(conteneur);
      var a = liste.indexOf(glisse.debut), b = liste.indexOf(glisse.fin);
      liste.forEach(function (m) { m.classList.remove('de-surligne-apercu'); });
      if (!glisse.bouge) {
        glisse.debut.classList.toggle('de-surligne');   // clic : surligne ou retire ce mot
      } else {
        for (var i = Math.min(a, b); i <= Math.max(a, b); i++) liste[i].classList.add('de-surligne');
      }
      glisse = null;
      enregistrer(conteneur);
    };
    conteneur.addEventListener('pointerup', finir);
    conteneur.addEventListener('pointercancel', function () {
      if (!glisse || glisse.conteneur !== conteneur) return;
      mots(conteneur).forEach(function (m) { m.classList.remove('de-surligne-apercu'); });
      glisse = null;
    });
    // En mode surligneur, un clic sur un mot ne suit ni lien ni libellé.
    conteneur.addEventListener('click', function (ev) {
      if (actifMode && ev.target.closest && ev.target.closest('.de-mot')) ev.preventDefault();
    }, true);
  }

  // Copie rendue ou quittée : ses surlignages quittent le poste (poste partagé).
  function effacer(prefixeCle) {
    try {
      var cles = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(PREFIXE + prefixeCle) === 0) cles.push(k);
      }
      cles.forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) { /* stockage indisponible */ }
  }

  return {
    htmlBouton: htmlBouton,
    brancherBoutons: brancherBoutons,
    appliquer: appliquer,
    marquer: marquer,
    effacer: effacer,
    basculer: basculer,
    actif: function () { return actifMode; },
    donnees: donnees,
    passagesDe: passagesDe,
    regrouperPassages: regrouperPassages,
    decouperMots: decouperMots
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirSurligneur;
