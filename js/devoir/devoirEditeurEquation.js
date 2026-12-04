// Éditeur d'équations de la page étudiant (devoir.html seulement) : une réponse libre devient une
// pile de segments, lignes de texte (textarea) et lignes d'équation (<math-field> de MathLive,
// éditeur visuel « à la NumWorks »). La valeur du bloc reste une chaîne (format :
// js/devoir/devoirEquation.js). L'éditeur ne calcule jamais rien : ni Compute Engine, ni menu, ni
// clavier virtuel ; une barre de boutons, entièrement utilisable à la souris, écrit fractions,
// puissances, indices, racines, unités et symboles.
// MathLive est chargé à la demande (jamais bloquant) ; s'il manque (réseau filtré, navigateur
// trop ancien), les équations déjà saisies restent affichées par KaTeX, en lecture seule, et la
// copie reste composable en texte.
var DevoirEditeurEquation = (function () {
  'use strict';

  var VERSION = '0.111.4';
  var URL_MATHLIVE = 'https://cdn.jsdelivr.net/npm/mathlive@' + VERSION + '/mathlive.min.js';
  var URL_POLICES = 'https://cdn.jsdelivr.net/npm/mathlive@' + VERSION + '/fonts/';
  var DELAI_MS = 8000;
  var INDISPONIBLE = 'Éditeur d\'équations indisponible : écrivez vos formules en texte.';

  // cmd : identifiant (tests) ; latex : insertion en mode maths ; texte : caractère tapé dans une unité.
  var BOUTONS = [
    { cmd: 'fraction', html: '<span class="de-eq-icone-frac"><span>□</span><span>□</span></span>', titre: 'Fraction', latex: '\\frac{#@}{#?}' },
    { cmd: 'puissance', html: 'x<sup>n</sup>', titre: 'Puissance', latex: '^{#?}' },
    { cmd: 'indice', html: 'x<sub>n</sub>', titre: 'Indice', latex: '_{#?}' },
    { cmd: 'racine', html: '√x', titre: 'Racine carrée', latex: '\\sqrt{#?}' },
    { cmd: 'parentheses', html: '( )', titre: 'Parenthèses', latex: '\\left(#?\\right)' },
    { cmd: 'unite', html: 'unité', titre: 'Écrire une unité (W, m², kWh…) ; cliquer à nouveau pour revenir à la formule', classe: 'de-eq-btn--unite' },
    { cmd: 'carre', html: '²', titre: 'Au carré', latex: '^{2}', texte: '²' },
    { cmd: 'cube', html: '³', titre: 'Au cube', latex: '^{3}', texte: '³' },
    { cmd: 'fois', html: '×', titre: 'Multiplié par', latex: '\\times', texte: '×' },
    { cmd: 'point', html: '·', titre: 'Point de multiplication', latex: '\\cdot', texte: '·' },
    { cmd: 'environ', html: '≈', titre: 'Environ égal', latex: '\\approx', texte: '≈' },
    { cmd: 'inf', html: '≤', titre: 'Inférieur ou égal', latex: '\\leq', texte: '≤' },
    { cmd: 'sup', html: '≥', titre: 'Supérieur ou égal', latex: '\\geq', texte: '≥' },
    { cmd: 'degre', html: '°', titre: 'Degré', latex: '\\degree', texte: '°' },
    { cmd: 'Delta', html: 'Δ', titre: 'Delta', latex: '\\Delta' },
    { cmd: 'alpha', html: 'α', titre: 'alpha', latex: '\\alpha' },
    { cmd: 'lambda', html: 'λ', titre: 'lambda', latex: '\\lambda' },
    { cmd: 'eta', html: 'η', titre: 'êta', latex: '\\eta' },
    { cmd: 'rho', html: 'ρ', titre: 'rhô', latex: '\\rho' },
    { cmd: 'theta', html: 'θ', titre: 'thêta', latex: '\\theta' },
    { cmd: 'Phi', html: 'Φ', titre: 'Phi', latex: '\\Phi' },
    { cmd: 'pi', html: 'π', titre: 'pi', latex: '\\pi' },
    { cmd: 'Omega', html: 'Ω', titre: 'Oméga', latex: '\\Omega' },
    { cmd: 'mu', html: 'µ', titre: 'mu', latex: '\\mu' },
    { cmd: 'sigma', html: 'σ', titre: 'sigma', latex: '\\sigma' }
  ];

  var etat = 'attente';     // 'attente' | 'pret' | 'indispo'
  var chargement = null;
  var barre = null;          // une seule barre de boutons, déplacée sous l'équation active
  var actif = null;          // <math-field> qui a le focus

  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // ── Chargement de MathLive ─────────────────────────────────────────────────
  function configurer() {
    var M = window.MathfieldElement;
    M.fontsDirectory = URL_POLICES;     // à poser avant le premier champ (sinon polices introuvables)
    M.soundsDirectory = null;
    M.decimalSeparator = ',';
  }

  function charger() {
    if (chargement) return chargement;
    chargement = new Promise(function (resolve) {
      var fini = false;
      function finir(ok) {
        // Seul retour admis après la décision : MathLive arrivé après le délai (réseau de salle
        // chargé) ; l'éditeur s'active alors au lieu de rester indisponible toute l'épreuve.
        if (fini && !(ok && etat === 'indispo')) return;
        fini = true;
        if (ok) { try { configurer(); } catch (e) { ok = false; } }
        etat = ok ? 'pret' : 'indispo';
        Array.prototype.forEach.call(document.querySelectorAll('.de-eq-pile'), activerPile);
        resolve(ok);
      }
      if (!window.customElements) { finir(false); return; }
      if (!window.MathfieldElement) {
        var s = document.createElement('script');
        s.src = URL_MATHLIVE;
        s.async = true;
        s.onerror = function () { finir(false); };
        document.head.appendChild(s);
      }
      customElements.whenDefined('math-field').then(function () { finir(true); });
      setTimeout(function () { finir(false); }, DELAI_MS);
    });
    return chargement;
  }

  function disponible() { return etat === 'pret'; }

  // ── HTML d'une pile ────────────────────────────────────────────────────────
  // o : { classes (champs de texte), rows (premier champ), maxLength (longueur du bloc), placeholder,
  //       etiquette (libellé du bloc, lu par les lecteurs d'écran) }
  // Seul le premier champ a la hauteur du bloc ; les suivants sont des lignes de suite, basses.
  function htmlTexte(blocId, texte, o, premier) {
    return '<textarea class="' + esc(o.classes || 'de-champ') + ' de-eq-texte' + (premier ? '' : ' de-eq-texte--suite') + '" data-bloc="' + esc(blocId) + '" rows="' + (premier ? (o.rows || 3) : 2) +
      '" maxlength="' + (o.maxLength || 2000) + '" spellcheck="false" autocomplete="off"' +
      (o.etiquette ? ' aria-label="' + esc(o.etiquette) + '"' : '') +
      (o.placeholder && premier ? ' placeholder="' + esc(o.placeholder) + '"' : '') + '>' + esc(texte) + '</textarea>';
  }

  // Réglages d'un champ de texte ajouté après coup, relus sur la pile.
  function optionsPile(pile) {
    return { classes: pile.getAttribute('data-classes'), maxLength: Number(pile.getAttribute('data-max')), etiquette: pile.getAttribute('data-etiquette') || '' };
  }

  function htmlLigneFixe(latex) {
    return '<div class="de-eq-ligne de-eq-ligne--fixe" data-latex="' + esc(latex) + '">' + DevoirEquation.htmlEquation(latex) + '</div>';
  }

  function htmlPile(blocId, valeur, opts) {
    var o = opts || {};
    var segments = DevoirEquation.decouper(valeur);
    var premier = true;
    var corps = segments.map(function (s) {
      if (s.type === 'equation') return htmlLigneFixe(s.latex);
      var h = htmlTexte(blocId, s.texte, o, premier);
      premier = false;
      return h;
    }).join('');
    return '<div class="de-eq-pile" data-pile="' + esc(blocId) + '" data-max="' + (o.maxLength || 2000) + '" data-classes="' + esc(o.classes || 'de-champ') + '"' +
      (o.etiquette ? ' data-etiquette="' + esc(o.etiquette) + '"' : '') + '>' +
      '<div class="de-eq-segments">' + corps + '</div>' +
      '<div class="de-eq-actions">' +
        '<button type="button" class="de-eq-ajout" data-type="texte" data-pile="' + esc(blocId) + '">+ Texte</button>' +
        '<button type="button" class="de-eq-ajout" data-type="equation" data-pile="' + esc(blocId) + '"' + (disponible() ? '' : ' hidden') + '>+ Équation</button>' +
        '<span class="de-eq-indispo"' + (etat === 'indispo' ? '' : ' hidden') + '>' + INDISPONIBLE + '</span>' +
      '</div>' +
    '</div>';
  }

  // ── Valeur d'une pile ──────────────────────────────────────────────────────
  function valeur(pile) {
    var segments = [];
    Array.prototype.forEach.call(pile.querySelector('.de-eq-segments').children, function (el) {
      if (el.tagName === 'TEXTAREA') { if (el.value.trim()) segments.push({ type: 'texte', texte: el.value }); return; }
      var mf = el.querySelector('math-field');
      var latex = mf ? DevoirEquation.normaliserLatex(mf.getValue('latex-without-placeholders')) : (el.getAttribute('data-latex') || '');
      segments.push({ type: 'equation', latex: latex });
    });
    return DevoirEquation.assembler(segments);
  }

  // ── Câblage ────────────────────────────────────────────────────────────────
  // opts : {
  //   surChange(blocId, valeur, pile), surSortie(blocId) — à chaque modification, en quittant la pile
  //   brancherTexte(textarea) — l'hôte pose ses écouteurs (focus, collage…) sur un champ de texte
  //   collage(type, blocId) | null — collage ou dépôt dans une équation (contrôles seulement) :
  //     appelé avant blocage ; renvoie false pour laisser passer (collage permis par le devoir)
  // }
  // conteneur : une pile, ou un élément qui en contient (chacune n'est branchée qu'une fois).
  function brancher(conteneur, opts) {
    var piles = conteneur.classList && conteneur.classList.contains('de-eq-pile') ? [conteneur] : conteneur.querySelectorAll('.de-eq-pile');
    Array.prototype.forEach.call(piles, function (pile) {
      if (pile._eq) return;
      pile._eq = opts || {};
      Array.prototype.forEach.call(pile.querySelectorAll('textarea.de-eq-texte'), function (t) { brancherTexte(pile, t); });
      Array.prototype.forEach.call(pile.querySelectorAll('.de-eq-ajout'), function (b) {
        b.addEventListener('mousedown', function (ev) { ev.preventDefault(); });
        b.addEventListener('click', function () { ajouter(pile, b.getAttribute('data-type')); });
      });
      pile.addEventListener('focusout', function (ev) {
        if (ev.relatedTarget && pile.contains(ev.relatedTarget)) return;
        if (pile._eq.surSortie) pile._eq.surSortie(pile.getAttribute('data-pile'));
      });
      activerPile(pile);
    });
    if (etat === 'attente') charger();
  }

  // mf : équation qui vient de changer. Une pile ne dépasse jamais la longueur que le serveur
  // accepte pour le bloc (texte et LaTeX compris) : l'équation revient à sa dernière valeur
  // admise, et chaque champ de texte ne peut plus grandir que de ce qui reste.
  function changer(pile, source) {
    var max = Number(pile.getAttribute('data-max')) || 0;
    var v = valeur(pile);
    var bloque = false;
    var mf = source && source.tagName !== 'TEXTAREA' ? source : null;
    if (max && v.length > max && source) {
      if (mf) mf.value = mf._admis || '';
      else source.value = source.value.slice(0, Math.max(0, source.value.length - (v.length - max)));
      v = valeur(pile);
      bloque = true;
    }
    if (mf) mf._admis = mf.value;
    if (max) {
      var reste = Math.max(0, max - v.length);
      Array.prototype.forEach.call(pile.querySelectorAll('textarea.de-eq-texte'), function (t) { t.maxLength = t.value.length + reste; });
      if (reste === 0) bloque = true;
    }
    if (bloque && pile._eq && pile._eq.surLimite) pile._eq.surLimite(pile.getAttribute('data-pile'));
    if (pile._eq && pile._eq.surChange) pile._eq.surChange(pile.getAttribute('data-pile'), v, pile);
  }

  // Symbole de la palette générale de la page : va dans l'équation active s'il y en a une.
  // Budget des champs de texte d'une pile (sans signaler de changement) : posé au montage.
  function majBudget(pile) {
    var max = Number(pile.getAttribute('data-max')) || 0;
    if (!max) return;
    var reste = Math.max(0, max - valeur(pile).length);
    Array.prototype.forEach.call(pile.querySelectorAll('textarea.de-eq-texte'), function (t) { t.maxLength = t.value.length + reste; });
  }

  function inserer(symbole) {
    var mf = equationActive();
    if (!mf) return false;
    mf.executeCommand(['typedText', symbole]);
    mf.focus();
    var pile = mf.closest('.de-eq-pile');
    if (pile) changer(pile, mf);
    return true;
  }

  function brancherTexte(pile, t) {
    if (t._eqBranche) return;
    t._eqBranche = true;
    t.addEventListener('input', function () { changer(pile, t); });
    t.addEventListener('focus', function () { pile._dernier = t; cacherBarre(); });
    t.addEventListener('keydown', function (ev) {
      // Retour arrière dans une ligne de texte vide : elle disparaît (sauf s'il ne reste qu'elle).
      if (ev.key !== 'Backspace' || t.value !== '' || pile.querySelector('.de-eq-segments').children.length < 2) return;
      ev.preventDefault();
      supprimer(pile, t);
    });
    if (pile._eq.brancherTexte) pile._eq.brancherTexte(t);
  }

  // Lignes fixes → éditeurs MathLive (si chargé) ; boutons et message selon l'état.
  function activerPile(pile) {
    if (!pile._eq) return;
    var ajout = pile.querySelector('.de-eq-ajout[data-type="equation"]');
    var indispo = pile.querySelector('.de-eq-indispo');
    if (ajout) ajout.hidden = !disponible();
    if (indispo) indispo.hidden = etat !== 'indispo';
    majBudget(pile);
    if (!disponible()) return;
    Array.prototype.forEach.call(pile.querySelectorAll('.de-eq-ligne--fixe'), function (ligne) {
      var latex = ligne.getAttribute('data-latex') || '';
      ligne.classList.remove('de-eq-ligne--fixe');
      ligne.innerHTML = '';
      monterChamp(pile, ligne, latex);
    });
  }

  function monterChamp(pile, ligne, latex) {
    var mf = new window.MathfieldElement();
    mf.className = 'de-eq-math';
    mf.setAttribute('data-bloc-eq', pile.getAttribute('data-pile'));
    mf.setAttribute('aria-label', pile.getAttribute('data-etiquette') ? 'Équation : ' + pile.getAttribute('data-etiquette') : 'Équation');
    ligne.appendChild(mf);
    var suppr = document.createElement('button');
    suppr.type = 'button';
    suppr.className = 'de-eq-suppr';
    suppr.title = 'Supprimer cette équation';
    suppr.setAttribute('aria-label', 'Supprimer cette équation');
    suppr.textContent = '×';
    suppr.addEventListener('mousedown', function (ev) { ev.preventDefault(); });
    suppr.addEventListener('click', function () { supprimer(pile, ligne); });
    ligne.appendChild(suppr);
    // Un éditeur, pas une calculatrice : ni menu, ni clavier virtuel, ni raccourcis surprises.
    mf.mathVirtualKeyboardPolicy = 'manual';
    mf.menuItems = [];
    mf.inlineShortcuts = {};
    mf.mathModeSpace = '\\,';
    mf.value = latex || '';
    mf._admis = mf.value;
    if (pile._fige) mf.readOnly = true;
    mf.addEventListener('input', function () { changer(pile, mf); });
    var surFocus = function () { pile._dernier = ligne; actif = mf; montrerBarre(pile, mf); };
    mf.addEventListener('focus', surFocus);
    mf.addEventListener('focusin', surFocus);
    mf.addEventListener('blur', function () { if (actif === mf) { actif = null; setTimeout(function () { if (!actif) cacherBarre(); }, 0); } });
    mf.addEventListener('mode-change', majUnite);
    mf.addEventListener('keydown', function (ev) {
      if (ev.key === 'Backspace' && !mf.value) { ev.preventDefault(); supprimer(pile, ligne); }
    });
    if (pile._eq.collage) {
      // Phase de capture sur l'hôte : l'événement n'atteint jamais la zone de saisie interne.
      var bloquer = function (type) {
        return function (ev) {
          if (type === 'beforeinput' && !/^insertFrom(Paste|PasteAsQuotation|Drop|Yank)$/.test(ev.inputType || '')) return;
          // L'hôte décide à chaque geste : false = collage permis (règle du devoir), on laisse passer.
          if (pile._eq.collage(type === 'drop' || ev.inputType === 'insertFromDrop' ? 'drop_blocked' : 'paste_blocked', pile.getAttribute('data-pile')) === false) return;
          ev.preventDefault();
          ev.stopImmediatePropagation();
        };
      };
      mf.addEventListener('paste', bloquer('paste'), true);
      mf.addEventListener('drop', bloquer('drop'), true);
      mf.addEventListener('beforeinput', bloquer('beforeinput'), true);
    }
    return mf;
  }

  // Nouvelle ligne après la dernière ligne touchée de la pile (sinon en fin), focus dedans.
  function ajouter(pile, type) {
    var segments = pile.querySelector('.de-eq-segments');
    var apres = pile._dernier && segments.contains(pile._dernier) ? pile._dernier : segments.lastElementChild;
    var el;
    if (type === 'equation') {
      if (!disponible()) return;
      el = document.createElement('div');
      el.className = 'de-eq-ligne';
      placer(segments, el, apres);
      var mf = monterChamp(pile, el, '');
      pile._dernier = el;
      focaliser(mf);
    } else {
      var gabarit = document.createElement('div');
      gabarit.innerHTML = htmlTexte(pile.getAttribute('data-pile'), '', optionsPile(pile), false);
      el = gabarit.firstChild;
      placer(segments, el, apres);
      brancherTexte(pile, el);
      el.focus();
    }
    changer(pile);
  }

  // Un <math-field> qui vient d'être monté n'accepte le focus qu'à l'image suivante (vérifié :
  // un focus immédiat est perdu et la frappe de l'étudiant avec).
  function focaliser(mf, position) {
    actif = mf;
    requestAnimationFrame(function () {
      if (!document.body.contains(mf)) return;
      mf.focus();
      if (typeof position === 'number') { try { mf.position = position; } catch (e) { /* hors formule */ } }
    });
  }

  // Équation qui a le focus : celle que suivent les événements, sinon l'élément actif du document.
  function equationActive() {
    if (actif && document.body.contains(actif)) return actif;
    var el = document.activeElement;
    return el && el.tagName === 'MATH-FIELD' && el.closest('.de-eq-pile') ? el : null;
  }

  function placer(parent, el, apres) {
    if (apres && apres.nextSibling) parent.insertBefore(el, apres.nextSibling);
    else parent.appendChild(el);
  }

  function supprimer(pile, el) {
    var precedent = el.previousElementSibling || el.nextElementSibling;
    if (el.querySelector && el.querySelector('math-field') === actif) { actif = null; cacherBarre(); }
    el.parentNode.removeChild(el);
    if (!pile.querySelector('.de-eq-segments').children.length) {
      var g = document.createElement('div');
      g.innerHTML = htmlTexte(pile.getAttribute('data-pile'), '', optionsPile(pile), true);
      pile.querySelector('.de-eq-segments').appendChild(g.firstChild);
      brancherTexte(pile, pile.querySelector('textarea.de-eq-texte'));
      precedent = pile.querySelector('textarea.de-eq-texte');
    }
    pile._dernier = precedent;
    changer(pile);
    if (precedent) {
      var cible = precedent.tagName === 'TEXTAREA' ? precedent : precedent.querySelector('math-field');
      if (cible) cible.focus();
    }
  }

  // ── Barre de boutons ───────────────────────────────────────────────────────
  function creerBarre() {
    var b = document.createElement('div');
    b.className = 'de-eq-barre';
    b.setAttribute('role', 'toolbar');
    b.setAttribute('aria-label', 'Écrire une formule');
    b.hidden = true;
    b.innerHTML = BOUTONS.map(function (x) {
      return '<button type="button" class="de-eq-btn' + (x.classe ? ' ' + x.classe : '') + '" data-cmd="' + x.cmd + '" title="' + esc(x.titre) + '" aria-label="' + esc(x.titre) + '" tabindex="-1">' + x.html + '</button>';
    }).join('');
    Array.prototype.forEach.call(b.querySelectorAll('.de-eq-btn'), function (btn) {
      btn.addEventListener('mousedown', function (ev) { ev.preventDefault(); });   // le curseur reste dans l'équation
      btn.addEventListener('click', function () { commande(btn.getAttribute('data-cmd')); });
    });
    return b;
  }

  function montrerBarre(pile, mf) {
    if (!barre) barre = creerBarre();
    var actions = pile.querySelector('.de-eq-actions');
    if (barre.nextSibling !== actions) pile.insertBefore(barre, actions);   // sous les lignes de la pile active
    barre.hidden = !!pile._fige;
    majUnite();
  }

  function cacherBarre() { if (barre) barre.hidden = true; }

  function majUnite() {
    if (!barre) return;
    var u = barre.querySelector('[data-cmd="unite"]');
    var dansUnite = !!(actif && actif.mode === 'text');
    u.classList.toggle('actif', dansUnite);
    u.setAttribute('aria-pressed', dansUnite ? 'true' : 'false');
  }

  function commande(cmd) {
    var mf = equationActive();
    if (!mf) return;
    var b = BOUTONS.find(function (x) { return x.cmd === cmd; });
    if (!b) return;
    if (cmd === 'unite') {
      // Unité : petite espace puis texte droit (« / », « · », « ² » s'y écrivent tels quels).
      if (mf.mode === 'text') mf.executeCommand(['switchMode', 'math']);
      else { mf.executeCommand(['insert', '\\,']); mf.executeCommand(['switchMode', 'text']); }
    } else if (mf.mode === 'text' && b.texte) {
      mf.executeCommand(['typedText', b.texte]);
    } else {
      if (mf.mode === 'text') mf.executeCommand(['switchMode', 'math']);
      mf.executeCommand(['insert', b.latex, { selectionMode: 'placeholder' }]);
    }
    mf.focus();
    majUnite();
    var pile = mf.closest('.de-eq-pile');
    if (pile) changer(pile, mf);
  }

  // ── Fin de copie, reprise ──────────────────────────────────────────────────
  function figer(conteneur, fige) {
    if (!conteneur) return;
    Array.prototype.forEach.call(conteneur.querySelectorAll('.de-eq-pile'), function (pile) {
      pile._fige = !!fige;
      Array.prototype.forEach.call(pile.querySelectorAll('math-field'), function (mf) { mf.readOnly = !!fige; });
      Array.prototype.forEach.call(pile.querySelectorAll('.de-eq-ajout, .de-eq-suppr'), function (b) { b.disabled = !!fige; });
    });
    if (fige) cacherBarre();
  }

  // Élément de saisie actif (texte ou équation) : { bloc, rang, debut, fin }, pour le remettre
  // après une reconstruction de l'écran.
  // La pile reconstruite vient de la valeur enregistrée : lignes de texte vides et équations vides
  // n'y sont plus. Le rang se compte donc parmi les lignes qui survivent.
  function survit(el) {
    if (el.tagName === 'TEXTAREA') return !!el.value.trim();
    var mf = el.querySelector('math-field');
    return !!String(mf ? mf.value : el.getAttribute('data-latex') || '').trim();
  }

  function foyer() {
    var el = actif && document.body.contains(actif) ? actif : document.activeElement;
    var pile = el && el.closest ? el.closest('.de-eq-pile') : null;
    if (!pile) return null;
    var segment = el.tagName === 'TEXTAREA' ? el : el.closest('.de-eq-ligne');
    var rang = 0;
    Array.prototype.some.call(pile.querySelector('.de-eq-segments').children, function (x) {
      if (x === segment) return true;
      if (survit(x)) rang++;
      return false;
    });
    var f = { bloc: pile.getAttribute('data-pile'), rang: rang, type: el.tagName === 'TEXTAREA' ? 'texte' : 'equation' };
    if (f.type === 'texte') { f.debut = el.selectionStart; f.fin = el.selectionEnd; } else f.position = el.position;
    return f;
  }

  function restaurer(conteneur, f) {
    if (!f) return false;
    var pile = conteneur.querySelector('.de-eq-pile[data-pile="' + f.bloc + '"]');
    if (!pile) return false;
    var enfants = pile.querySelector('.de-eq-segments').children;
    var estDuType = function (x) { return (x.tagName === 'TEXTAREA') === (f.type === 'texte'); };
    var segment = enfants[f.rang] && estDuType(enfants[f.rang]) ? enfants[f.rang] : null;
    for (var i = enfants.length - 1; !segment && i >= 0; i--) if (estDuType(enfants[i])) segment = enfants[i];
    segment = segment || enfants[enfants.length - 1];
    if (!segment) return false;
    if (segment.tagName === 'TEXTAREA') {
      segment.focus();
      if (typeof f.debut === 'number') segment.setSelectionRange(Math.min(f.debut, segment.value.length), Math.min(f.fin, segment.value.length));
      return true;
    }
    var mf = segment.querySelector('math-field');
    if (!mf) return false;
    focaliser(mf, f.position);
    return true;
  }

  return {
    charger: charger,
    disponible: disponible,
    htmlPile: htmlPile,
    brancher: brancher,
    valeur: valeur,
    figer: figer,
    foyer: foyer,
    restaurer: restaurer,
    inserer: inserer,
    BOUTONS: BOUTONS
  };
})();
