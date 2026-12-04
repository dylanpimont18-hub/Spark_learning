// Surligneur de l'énoncé, page étudiant (évaluations et TD ; demande de Dylan, 2026-12-04).
// Bouton « Surligneur » : en mode surligneur, un clic sur un mot le surligne (ou le retire), un
// glissé surligne tous les mots parcourus. Ne repose pas sur la sélection du navigateur : il marche
// aussi quand la copie de l'énoncé est bloquée (user-select: none). Les mots surlignés sont gardés
// sur le poste (localStorage), rechargement compris ; l'enseignant ne les voit jamais.
// Global DevoirSurligneur ; chargé par devoir.html avant devoirEleve.js.
var DevoirSurligneur = (function () {
  'use strict';

  var PREFIXE = 'spark_devoir_surligne_';
  // Jamais découpés en mots : zones de réponse, contrôles, formules déjà rendues (un seul bloc).
  var EXCLUS = '.de-eq-pile, .dv-td-capture, textarea, input, select, button, script, style, math-field, .de-surligneur';
  var actifMode = false;
  var glisse = null;   // { conteneur, debut, fin, bouge }

  function lire(cle) {
    try { return JSON.parse(localStorage.getItem(PREFIXE + cle) || '[]') || []; } catch (e) { return []; }
  }
  function ecrire(cle, indices) {
    try {
      if (indices.length) localStorage.setItem(PREFIXE + cle, JSON.stringify(indices));
      else localStorage.removeItem(PREFIXE + cle);
    } catch (e) { /* stockage plein ou refusé : le surlignage reste à l'écran */ }
  }

  // Mots d'un texte : chaque mot garde l'espace qui le suit (surlignage continu d'un mot à l'autre).
  function decouperMots(texte) { return String(texte).match(/\s+|\S+\s*/g) || []; }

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
  function appliquer(conteneur, cle) {
    if (!conteneur) return;
    conteneur._surligneCle = cle;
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
      brancherConteneur(conteneur);
    }
    var garde = lire(cle);
    mots(conteneur).forEach(function (m, i) { m.classList.toggle('de-surligne', garde.indexOf(i) !== -1); });
  }

  function enregistrer(conteneur) {
    var indices = [];
    mots(conteneur).forEach(function (m, i) { if (m.classList.contains('de-surligne')) indices.push(i); });
    ecrire(conteneur._surligneCle, indices);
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
    effacer: effacer,
    basculer: basculer,
    actif: function () { return actifMode; },
    decouperMots: decouperMots
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirSurligneur;
