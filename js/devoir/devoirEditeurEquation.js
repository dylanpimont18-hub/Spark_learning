// Éditeur de réponse de la page étudiant (devoir.html seulement) : un seul cadre de saisie où le
// texte et les équations se suivent, « comme dans Word » (2026-12-04 ; avant : une pile de lignes de
// texte et de lignes d'équation). Le cadre est une zone contenteditable ; chaque équation y est une
// île non éditable qui porte un <math-field> de MathLive (éditeur visuel « à la NumWorks »). La
// valeur du bloc reste une chaîne : texte et équations « $…$ » (format : js/devoir/devoirEquation.js).
// L'éditeur ne calcule jamais rien : ni Compute Engine, ni menu, ni clavier virtuel ; une barre à
// onglets (Structures, Grec, Opérateurs, Fonctions), entièrement utilisable à la souris, écrit
// fractions, sommes, intégrales, unités et symboles.
// MathLive est chargé à la demande (jamais bloquant) ; s'il manque (réseau filtré, navigateur
// trop ancien), les équations déjà saisies restent affichées par KaTeX, en lecture seule, et le
// texte reste modifiable.
var DevoirEditeurEquation = (function () {
  'use strict';

  var VERSION = '0.111.4';
  var URL_MATHLIVE = 'https://cdn.jsdelivr.net/npm/mathlive@' + VERSION + '/mathlive.min.js';
  var URL_POLICES = 'https://cdn.jsdelivr.net/npm/mathlive@' + VERSION + '/fonts/';
  var DELAI_MS = 8000;
  var INDISPONIBLE = 'Éditeur d\'équations indisponible : écrivez vos formules en texte.';
  var INSECABLE = ' ';

  var ONGLETS = [
    { id: 'structures', titre: 'Structures' },
    { id: 'grec', titre: 'Grec' },
    { id: 'operateurs', titre: 'Opérateurs' },
    { id: 'fonctions', titre: 'Fonctions' }
  ];

  // cmd : identifiant (tests) ; latex : insertion en mode maths ; texte : caractère écrit tel quel
  // dans le texte de la réponse ou dans une unité. Un bouton sans « texte », cliqué hors équation,
  // crée une équation à l'endroit du curseur.
  function grec(cmd, car, nom) { return { cmd: cmd, onglet: 'grec', html: car, titre: nom, latex: '\\' + cmd, texte: car }; }
  function op(cmd, car, titre, latex) { return { cmd: cmd, onglet: 'operateurs', html: car, titre: titre, latex: latex, texte: car }; }
  function fn(nom) { return { cmd: nom, onglet: 'fonctions', html: nom, titre: 'Fonction ' + nom, latex: '\\' + nom + '\\left(#?\\right)', classe: 'de-eq-btn--fonction' }; }
  var BOUTONS = [
    { cmd: 'fraction', onglet: 'structures', html: '<span class="de-eq-icone-frac"><span>□</span><span>□</span></span>', titre: 'Fraction', latex: '\\frac{#@}{#?}' },
    { cmd: 'puissance', onglet: 'structures', html: 'x<sup>n</sup>', titre: 'Puissance', latex: '^{#?}' },
    { cmd: 'indice', onglet: 'structures', html: 'x<sub>n</sub>', titre: 'Indice', latex: '_{#?}' },
    { cmd: 'carre', onglet: 'structures', html: '²', titre: 'Au carré', latex: '^{2}', texte: '²' },
    { cmd: 'cube', onglet: 'structures', html: '³', titre: 'Au cube', latex: '^{3}', texte: '³' },
    { cmd: 'racine', onglet: 'structures', html: '√x', titre: 'Racine carrée', latex: '\\sqrt{#?}' },
    { cmd: 'racinen', onglet: 'structures', html: '<sup>n</sup>√x', titre: 'Racine n-ième', latex: '\\sqrt[#?]{#?}' },
    { cmd: 'parentheses', onglet: 'structures', html: '( )', titre: 'Parenthèses', latex: '\\left(#?\\right)' },
    { cmd: 'somme', onglet: 'structures', html: '∑<sub>i</sub><sup>n</sup>', titre: 'Somme (Σ) avec bornes', latex: '\\sum_{#?}^{#?}' },
    { cmd: 'produit', onglet: 'structures', html: '∏<sub>i</sub><sup>n</sup>', titre: 'Produit (Π) avec bornes', latex: '\\prod_{#?}^{#?}' },
    { cmd: 'integrale', onglet: 'structures', html: '∫<sub>a</sub><sup>b</sup>', titre: 'Intégrale avec bornes', latex: '\\int_{#?}^{#?}' },
    { cmd: 'absolue', onglet: 'structures', html: '|x|', titre: 'Valeur absolue', latex: '\\left|#?\\right|' },
    { cmd: 'vecteur', onglet: 'structures', html: 'v⃗', titre: 'Vecteur', latex: '\\vec{#?}' },
    { cmd: 'barre', onglet: 'structures', html: 'x̄', titre: 'Barre (moyenne)', latex: '\\overline{#?}' },
    { cmd: 'unite', onglet: 'structures', html: 'unité', titre: 'Écrire une unité (W, m², kWh…) ; cliquer à nouveau pour revenir à la formule', classe: 'de-eq-btn--unite' },
    grec('alpha', 'α', 'alpha'), grec('beta', 'β', 'bêta'), grec('gamma', 'γ', 'gamma'), grec('delta', 'δ', 'delta'),
    grec('varepsilon', 'ε', 'epsilon'), grec('zeta', 'ζ', 'zêta'), grec('eta', 'η', 'êta'), grec('theta', 'θ', 'thêta'),
    grec('iota', 'ι', 'iota'), grec('kappa', 'κ', 'kappa'), grec('lambda', 'λ', 'lambda'), grec('mu', 'µ', 'mu'),
    grec('nu', 'ν', 'nu'), grec('xi', 'ξ', 'xi'), grec('pi', 'π', 'pi'), grec('rho', 'ρ', 'rhô'),
    grec('sigma', 'σ', 'sigma'), grec('tau', 'τ', 'tau'), grec('upsilon', 'υ', 'upsilon'), grec('varphi', 'φ', 'phi'),
    grec('chi', 'χ', 'khi'), grec('psi', 'ψ', 'psi'), grec('omega', 'ω', 'oméga'),
    grec('Gamma', 'Γ', 'Gamma'), grec('Delta', 'Δ', 'Delta'), grec('Theta', 'Θ', 'Thêta'), grec('Lambda', 'Λ', 'Lambda'),
    grec('Xi', 'Ξ', 'Xi'), grec('Pi', 'Π', 'Pi'), grec('Sigma', 'Σ', 'Sigma'), grec('Upsilon', 'Υ', 'Upsilon'),
    grec('Phi', 'Φ', 'Phi'), grec('Psi', 'Ψ', 'Psi'), grec('Omega', 'Ω', 'Oméga'),
    op('fois', '×', 'Multiplié par', '\\times'), op('point', '·', 'Point de multiplication', '\\cdot'), op('divise', '÷', 'Divisé par', '\\div'),
    op('plusmoins', '±', 'Plus ou moins', '\\pm'), op('egal', '=', 'Égal', '='), op('different', '≠', 'Différent', '\\neq'),
    op('environ', '≈', 'Environ égal', '\\approx'), op('inf', '≤', 'Inférieur ou égal', '\\leq'), op('sup', '≥', 'Supérieur ou égal', '\\geq'),
    op('fleche', '→', 'Flèche', '\\rightarrow'), op('implique', '⇒', 'Donc (implique)', '\\Rightarrow'), op('infini', '∞', 'Infini', '\\infty'),
    op('partielle', '∂', 'Dérivée partielle', '\\partial'), op('nabla', '∇', 'Nabla', '\\nabla'), op('degre', '°', 'Degré', '\\degree'),
    op('pourcent', '%', 'Pour cent', '\\%'), op('pourmille', '‰', 'Pour mille', '\\text{‰}'),
    fn('ln'), fn('log'), fn('exp'), fn('sin'), fn('cos'), fn('tan')
  ];

  var etat = 'attente';     // 'attente' | 'pret' | 'indispo'
  var chargement = null;
  var barre = null;          // une seule barre, déplacée sous le cadre actif
  var onglet = 'structures';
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

  // ── HTML d'un cadre ────────────────────────────────────────────────────────
  function htmlEquationFixe(latex) {
    return '<span class="de-eq-inline de-eq-inline--fixe" contenteditable="false" data-latex="' + esc(latex) + '">' +
      DevoirEquation.htmlEquation(latex, true) + '</span>';
  }

  // Contenu du cadre depuis la valeur enregistrée. Une ancienne ligne « $$…$$ » devient une
  // équation seule sur sa ligne ; un saut de ligne final garde sa ligne vide (<br> de fin).
  function htmlContenu(valeur) {
    var h = '';
    var apresLigne = false;
    DevoirEquation.decouper(valeur).forEach(function (s) {
      if (s.type === 'equation') {
        if (!s.enLigne && h && !/<br>$/.test(h)) h += '<br>';
        else if (apresLigne) h += '<br>';
        h += htmlEquationFixe(s.latex);
        apresLigne = !s.enLigne;
        return;
      }
      if (!s.texte) return;
      h += (apresLigne ? '<br>' : '') + esc(s.texte).replace(/\n/g, '<br>');
      apresLigne = false;
    });
    return /<br>$/.test(h) ? h + '<br>' : h;
  }

  // o : { classes (cadre), rows (hauteur), maxLength (longueur du bloc), placeholder, etiquette }
  function htmlPile(blocId, valeur, opts) {
    var o = opts || {};
    var vide = !String(valeur || '').trim();
    var hauteur = (o.rows || 3) * 1.9 + 1.3;
    return '<div class="de-eq-pile" data-pile="' + esc(blocId) + '" data-max="' + (o.maxLength || 2000) + '"' +
      (o.etiquette ? ' data-etiquette="' + esc(o.etiquette) + '"' : '') + '>' +
      '<div class="' + esc(o.classes || 'de-champ') + ' de-eq-zone' + (vide ? ' de-eq-vide' : '') + '" contenteditable="true" role="textbox" aria-multiline="true"' +
        ' spellcheck="false" autocapitalize="off" data-bloc="' + esc(blocId) + '" style="min-height:' + hauteur + 'em"' +
        (o.etiquette ? ' aria-label="' + esc(o.etiquette) + '"' : '') +
        (o.placeholder ? ' data-placeholder="' + esc(o.placeholder) + '"' : '') + '>' + htmlContenu(valeur) + '</div>' +
      '<div class="de-eq-actions">' +
        '<button type="button" class="de-eq-ajout" data-type="equation" data-pile="' + esc(blocId) + '"' + (disponible() ? '' : ' hidden') + '>+ Équation dans le texte</button>' +
        '<span class="de-eq-indispo"' + (etat === 'indispo' ? '' : ' hidden') + '>' + INDISPONIBLE + '</span>' +
      '</div>' +
    '</div>';
  }

  function zoneDe(pile) { return pile.querySelector('.de-eq-zone'); }
  function equationsDe(pile) { return Array.prototype.slice.call(zoneDe(pile).querySelectorAll('.de-eq-inline')); }

  // ── Valeur d'un cadre ──────────────────────────────────────────────────────
  function latexDe(span) {
    var mf = span.querySelector('math-field');
    return mf ? DevoirEquation.normaliserLatex(mf.getValue('latex-without-placeholders')) : (span.getAttribute('data-latex') || '');
  }

  function segmentsDe(zone) {
    var segs = [];
    function texte(t) {
      if (!t) return;
      var d = segs[segs.length - 1];
      if (d && d.type === 'texte') d.texte += t;
      else segs.push({ type: 'texte', texte: t });
    }
    function finitParSaut() { var d = segs[segs.length - 1]; return !d || (d.type === 'texte' && /\n$/.test(d.texte)); }
    (function parcourir(noeud) {
      Array.prototype.forEach.call(noeud.childNodes, function (n) {
        if (n.nodeType === 3) { texte(n.nodeValue.replace(/ /g, ' ').replace(/​/g, '')); return; }
        if (n.nodeType !== 1) return;
        if (n.classList.contains('de-eq-inline')) {
          var latex = latexDe(n);
          if (latex) segs.push({ type: 'equation', latex: latex, enLigne: true });
          return;
        }
        if (n.tagName === 'BR') { texte('\n'); return; }
        // Bloc créé par le navigateur (collage, ancien Entrée) : une nouvelle ligne.
        if (/^(DIV|P|LI)$/.test(n.tagName) && segs.length && !finitParSaut()) texte('\n');
        parcourir(n);
      });
    })(zone);
    // <br> de fin : invisible dans un cadre éditable, il ne fait pas une ligne de plus.
    var d = segs[segs.length - 1];
    if (d && d.type === 'texte' && zone.lastChild && zone.lastChild.nodeName === 'BR') d.texte = d.texte.replace(/\n$/, '');
    return segs;
  }

  function valeur(pile) { return DevoirEquation.assembler(segmentsDe(zoneDe(pile))); }

  // ── Câblage ────────────────────────────────────────────────────────────────
  // opts : {
  //   surChange(blocId, valeur, pile), surSortie(blocId) — à chaque modification, en quittant le cadre
  //   surLimite(blocId) — longueur maximale atteinte
  //   brancherTexte(zone) — l'hôte pose ses écouteurs (focus, collage…) sur le cadre
  //   collage(type, blocId) | null — collage ou dépôt dans une équation (contrôles seulement) :
  //     appelé avant blocage ; renvoie false pour laisser passer (collage permis par le devoir)
  //   barre — montrer tout de suite la barre sous le premier cadre (copie d'évaluation)
  // }
  // conteneur : un cadre, ou un élément qui en contient (chacun n'est branché qu'une fois).
  function brancher(conteneur, opts) {
    var piles = conteneur.classList && conteneur.classList.contains('de-eq-pile') ? [conteneur] : conteneur.querySelectorAll('.de-eq-pile');
    Array.prototype.forEach.call(piles, function (pile) {
      if (pile._eq) return;
      pile._eq = opts || {};
      var zone = zoneDe(pile);
      // L'hôte d'abord : s'il refuse un collage (règles du devoir), l'éditeur ne l'insère pas.
      if (pile._eq.brancherTexte) pile._eq.brancherTexte(zone);
      brancherZone(pile, zone);
      Array.prototype.forEach.call(pile.querySelectorAll('.de-eq-ajout'), function (b) {
        b.addEventListener('mousedown', function (ev) { ev.preventDefault(); });   // le curseur reste dans le texte
        b.addEventListener('click', function () { insererEquation(pile, ''); });
      });
      pile.addEventListener('focusout', function (ev) {
        if (ev.relatedTarget && pile.contains(ev.relatedTarget)) return;
        if (pile._eq.surSortie) pile._eq.surSortie(pile.getAttribute('data-pile'));
      });
      activerPile(pile);
    });
    if (opts && opts.barre && piles.length && !piles[0]._fige) montrerBarre(piles[0]);
    if (etat === 'attente') charger();
  }

  function depuisZone(zone, ev) { return ev.target === zone; }

  function brancherZone(pile, zone) {
    zone.addEventListener('input', function (ev) { if (depuisZone(zone, ev)) changer(pile, zone); });
    zone.addEventListener('focus', function () { actif = null; pile._dernier = zone; montrerBarre(pile); majUnite(); });
    ['keyup', 'mouseup', 'input'].forEach(function (t) { zone.addEventListener(t, function () { memoriser(pile); }); });
    zone.addEventListener('beforeinput', function (ev) {
      if (!depuisZone(zone, ev) || ev.defaultPrevented) return;
      var ajout = /^insert(Text|ReplacementText|CompositionText)$/.test(ev.inputType) ? (ev.data || '').length
        : /^insert(LineBreak|Paragraph)$/.test(ev.inputType) ? 1 : 0;
      if (ajout && depasse(pile, ajout)) { ev.preventDefault(); limite(pile); }
    });
    zone.addEventListener('keydown', function (ev) {
      if (!depuisZone(zone, ev)) return;
      if (ev.key === 'Enter') {
        // Une ligne = un <br> (jamais de <div> du navigateur), même valeur que la saisie relue.
        ev.preventDefault();
        if (depasse(pile, 1)) { limite(pile); return; }
        document.execCommand('insertLineBreak');
        return;
      }
      var r = rangeActuel(zone);
      if (!r || !r.collapsed) return;
      var voisin;
      if (ev.key === 'ArrowRight' || ev.key === 'Delete') voisin = noeudVoisin(r, 1);
      else if (ev.key === 'ArrowLeft' || ev.key === 'Backspace') voisin = noeudVoisin(r, -1);
      if (!voisin || !voisin.classList || !voisin.classList.contains('de-eq-inline')) return;
      ev.preventDefault();
      if (ev.key === 'Backspace' || ev.key === 'Delete') { supprimerEquation(pile, voisin); return; }
      var mf = voisin.querySelector('math-field');
      if (mf && !pile._fige) focaliser(mf, ev.key === 'ArrowRight' ? 0 : 'fin');
      else placerCurseur(zone, voisin, ev.key === 'ArrowRight' ? 'apres' : 'avant');
    });
    // Collage permis : du texte seul, coupé à la place qui reste (jamais de mise en forme copiée).
    zone.addEventListener('paste', function (ev) {
      if (!depuisZone(zone, ev) && !zone.contains(ev.target)) return;
      if (ev.defaultPrevented || (ev.target.closest && ev.target.closest('math-field'))) return;
      ev.preventDefault();
      var t = ((ev.clipboardData && ev.clipboardData.getData('text/plain')) || '').replace(/\r\n?/g, '\n');
      inserTexte(pile, t);
    });
    zone.addEventListener('drop', function (ev) {
      if (ev.defaultPrevented || (ev.target.closest && ev.target.closest('math-field'))) return;
      ev.preventDefault();
      var t = ((ev.dataTransfer && ev.dataTransfer.getData('text/plain')) || '').replace(/\r\n?/g, '\n');
      if (t) inserTexte(pile, t);
    });
  }

  // Place qui reste dans le bloc : le serveur refuse une réponse plus longue (texte et LaTeX).
  function depasse(pile, ajout) {
    var max = Number(pile.getAttribute('data-max')) || 0;
    return !!max && valeur(pile).length + ajout > max;
  }
  function limite(pile) { if (pile._eq && pile._eq.surLimite) pile._eq.surLimite(pile.getAttribute('data-pile')); }

  function inserTexte(pile, t) {
    var max = Number(pile.getAttribute('data-max')) || 0;
    var reste = max ? Math.max(0, max - valeur(pile).length) : t.length;
    if (t.length > reste) { t = t.slice(0, reste); limite(pile); }
    if (!t) return;
    var zone = zoneDe(pile);
    zone.focus();
    restaurerRange(pile);
    document.execCommand('insertText', false, t);
  }

  // source : le cadre ou l'équation qui vient de changer. Une équation qui ferait dépasser la
  // longueur admise revient à sa dernière valeur admise (le texte, lui, est arrêté avant la frappe).
  function changer(pile, source) {
    var max = Number(pile.getAttribute('data-max')) || 0;
    var mf = source && source.tagName === 'MATH-FIELD' ? source : null;
    var v = valeur(pile);
    var bloque = false;
    if (max && v.length > max && mf) { mf.value = mf._admis || ''; v = valeur(pile); bloque = true; }
    if (mf) mf._admis = mf.value;
    if (max && v.length >= max) bloque = true;
    var zone = zoneDe(pile);
    zone.classList.toggle('de-eq-vide', !v.trim() && !zone.querySelector('.de-eq-inline'));
    if (bloque) limite(pile);
    if (pile._eq && pile._eq.surChange) pile._eq.surChange(pile.getAttribute('data-pile'), v, pile);
  }

  // Équations fixes (KaTeX) → éditeurs MathLive (si chargé) ; bouton et message selon l'état.
  function activerPile(pile) {
    if (!pile._eq) return;
    var ajout = pile.querySelector('.de-eq-ajout');
    var indispo = pile.querySelector('.de-eq-indispo');
    if (ajout) ajout.hidden = !disponible();
    if (indispo) indispo.hidden = etat !== 'indispo';
    if (!disponible()) return;
    Array.prototype.forEach.call(pile.querySelectorAll('.de-eq-inline--fixe'), function (span) {
      monterChamp(pile, span, span.getAttribute('data-latex') || '');
    });
  }

  function monterChamp(pile, span, latex) {
    span.classList.remove('de-eq-inline--fixe');
    span.innerHTML = '';
    var mf = new window.MathfieldElement();
    mf.className = 'de-eq-math de-eq-math--inline';
    mf.setAttribute('data-bloc-eq', pile.getAttribute('data-pile'));
    mf.setAttribute('aria-label', pile.getAttribute('data-etiquette') ? 'Équation : ' + pile.getAttribute('data-etiquette') : 'Équation');
    span.appendChild(mf);
    // Un éditeur, pas une calculatrice : ni menu, ni clavier virtuel, ni raccourcis surprises.
    mf.mathVirtualKeyboardPolicy = 'manual';
    mf.menuItems = [];
    mf.inlineShortcuts = {};
    mf.mathModeSpace = '\\,';
    mf.value = latex || '';
    mf._admis = mf.value;
    if (pile._fige) mf.readOnly = true;
    mf.addEventListener('input', function () { changer(pile, mf); });
    var surFocus = function () { pile._dernier = span; actif = mf; montrerBarre(pile); majUnite(); };
    mf.addEventListener('focus', surFocus);
    mf.addEventListener('focusin', surFocus);
    mf.addEventListener('blur', function () { if (actif === mf) actif = null; });
    mf.addEventListener('mode-change', majUnite);
    mf.addEventListener('keydown', function (ev) {
      if (ev.key === 'Backspace' && !mf.value) { ev.preventDefault(); supprimerEquation(pile, span); }
    });
    // Flèche au bord de l'équation : le curseur revient dans le texte, juste avant ou après elle.
    mf.addEventListener('move-out', function (ev) {
      var d = ev.detail && ev.detail.direction;
      if (d !== 'forward' && d !== 'backward') return;
      ev.preventDefault();
      var zone = zoneDe(pile);
      // Par la droite : après l'espace qui suit l'équation, sinon la phrase s'y collerait.
      var t = span.nextSibling;
      if (d === 'forward' && t && t.nodeType === 3 && /^[\s ]/.test(t.nodeValue)) {
        var r = document.createRange();
        r.setStart(t, 1);
        r.collapse(true);
        zone.focus();
        poserRange(r);
        return;
      }
      placerCurseur(zone, span, d === 'forward' ? 'apres' : 'avant');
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

  // Nouvelle équation à l'endroit du curseur (sinon en fin de réponse), focus dedans ; latex :
  // structure à y écrire tout de suite (bouton de la barre cliqué depuis le texte).
  function insererEquation(pile, latex) {
    if (!disponible() || pile._fige) return null;
    if (depasse(pile, 4)) { limite(pile); return null; }
    var zone = zoneDe(pile);
    var r = rangePour(pile);
    var span = document.createElement('span');
    span.className = 'de-eq-inline';
    span.setAttribute('contenteditable', 'false');
    r.deleteContents();
    r.insertNode(span);
    // Une espace après l'équation : le curseur peut toujours s'y poser pour continuer la phrase.
    var suivant = span.nextSibling;
    if (!suivant || suivant.nodeType !== 3 || !/^[\s ]/.test(suivant.nodeValue)) span.parentNode.insertBefore(document.createTextNode(INSECABLE), span.nextSibling);
    zone.classList.remove('de-eq-vide');
    var mf = monterChamp(pile, span, '');
    pile._dernier = span;
    focaliser(mf, null, latex ? function () {
      mf.executeCommand(['insert', latex, { selectionMode: 'placeholder' }]);
      changer(pile, mf);
    } : null);
    changer(pile);
    return mf;
  }

  function supprimerEquation(pile, span) {
    var zone = zoneDe(pile);
    if (span.querySelector('math-field') === actif) actif = null;
    var r = document.createRange();
    r.setStartBefore(span);
    r.collapse(true);
    span.parentNode.removeChild(span);
    zone.focus();
    poserRange(r);
    memoriser(pile);
    changer(pile);
  }

  // Un <math-field> qui vient d'être monté n'accepte le focus qu'à l'image suivante (vérifié :
  // un focus immédiat est perdu et la frappe de l'étudiant avec).
  function focaliser(mf, position, ensuite) {
    actif = mf;
    requestAnimationFrame(function () {
      if (!document.body.contains(mf)) return;
      mf.focus();
      try {
        if (position === 'fin') mf.position = mf.lastOffset;
        else if (typeof position === 'number') mf.position = position;
      } catch (e) { /* hors formule */ }
      if (ensuite) ensuite();
    });
  }

  // ── Curseur dans le cadre ──────────────────────────────────────────────────
  function poserRange(r) {
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(r);
  }

  function rangeActuel(zone) {
    var sel = window.getSelection();
    if (!sel.rangeCount) return null;
    var r = sel.getRangeAt(0);
    if (!zone.contains(r.startContainer)) return null;
    var dans = r.startContainer.nodeType === 1 ? r.startContainer : r.startContainer.parentNode;
    if (dans && dans.closest && dans.closest('.de-eq-inline')) return null;
    return r;
  }

  function memoriser(pile) {
    var r = rangeActuel(zoneDe(pile));
    if (r) pile._range = r.cloneRange();
  }

  function restaurerRange(pile) {
    var zone = zoneDe(pile);
    if (rangeActuel(zone)) return;
    poserRange(rangePour(pile));
  }

  // Où insérer : le curseur du cadre, sinon sa dernière position connue, sinon la fin de la réponse.
  function rangePour(pile) {
    var zone = zoneDe(pile);
    var r = rangeActuel(zone);
    if (r) return r;
    if (pile._range && zone.contains(pile._range.startContainer)) return pile._range;
    r = document.createRange();
    if (zone.lastChild && zone.lastChild.nodeName === 'BR') r.setStartBefore(zone.lastChild);
    else { r.selectNodeContents(zone); r.collapse(false); }
    r.collapse(true);
    return r;
  }

  function placerCurseur(zone, noeud, cote) {
    var r = document.createRange();
    if (cote === 'apres') r.setStartAfter(noeud); else r.setStartBefore(noeud);
    r.collapse(true);
    zone.focus();
    poserRange(r);
  }

  // Nœud juste après (sens 1) ou avant (sens -1) un curseur replié, en sautant les textes vides.
  function noeudVoisin(r, sens) {
    var c = r.startContainer, o = r.startOffset, n;
    if (c.nodeType === 3) {
      if (sens > 0 ? o < c.nodeValue.length : o > 0) return null;
      n = sens > 0 ? c.nextSibling : c.previousSibling;
    } else {
      n = sens > 0 ? c.childNodes[o] : c.childNodes[o - 1];
    }
    while (n && n.nodeType === 3 && !n.nodeValue.length) n = sens > 0 ? n.nextSibling : n.previousSibling;
    return n || null;
  }

  // Position linéaire dans le cadre (texte : un par caractère ; saut de ligne et équation : un),
  // pour remettre le curseur après une reconstruction de l'écran.
  function atomes(zone) {
    var liste = [];
    (function parcourir(noeud) {
      Array.prototype.forEach.call(noeud.childNodes, function (n) {
        if (n.nodeType === 3) liste.push({ n: n, l: n.nodeValue.length });
        else if (n.nodeType === 1 && (n.nodeName === 'BR' || n.classList.contains('de-eq-inline'))) {
          if (n.nodeName === 'BR' || latexDe(n)) liste.push({ n: n, l: 1 });
        } else if (n.nodeType === 1) parcourir(n);
      });
    })(zone);
    return liste;
  }

  function positionDe(zone, conteneur, offset) {
    var cible = conteneur.nodeType === 3 ? conteneur : (conteneur.childNodes[offset] || null);
    var pos = 0;
    var liste = atomes(zone);
    for (var i = 0; i < liste.length; i++) {
      var a = liste[i];
      if (a.n === cible) return pos + (conteneur.nodeType === 3 ? offset : 0);
      if (cible && a.n.nodeType === 1 && a.n !== cible && a.n.contains && a.n.contains(cible)) return pos;
      if (cible && (cible.compareDocumentPosition(a.n) & Node.DOCUMENT_POSITION_FOLLOWING)) return pos;
      pos += a.l;
    }
    return pos;
  }

  function placerA(zone, pos) {
    var liste = atomes(zone);
    var r = document.createRange();
    var vu = 0;
    for (var i = 0; i < liste.length; i++) {
      var a = liste[i];
      if (a.n.nodeType === 3 && pos <= vu + a.l) { r.setStart(a.n, pos - vu); r.collapse(true); poserRange(r); return; }
      if (a.n.nodeType === 1 && pos <= vu) { r.setStartBefore(a.n); r.collapse(true); poserRange(r); return; }
      vu += a.l;
    }
    r.selectNodeContents(zone);
    r.collapse(false);
    poserRange(r);
  }

  // ── Barre à onglets ────────────────────────────────────────────────────────
  function creerBarre() {
    var b = document.createElement('div');
    b.className = 'de-eq-barre';
    b.setAttribute('role', 'toolbar');
    b.setAttribute('aria-label', 'Écrire une formule');
    b.hidden = true;
    b.innerHTML =
      '<div class="de-eq-onglets" role="tablist">' + ONGLETS.map(function (o) {
        return '<button type="button" class="de-eq-onglet' + (o.id === onglet ? ' actif' : '') + '" data-onglet="' + o.id + '" role="tab" aria-selected="' + (o.id === onglet) + '" tabindex="-1">' + o.titre + '</button>';
      }).join('') + '</div>' +
      ONGLETS.map(function (o) {
        return '<div class="de-eq-panneau" data-onglet="' + o.id + '" role="tabpanel"' + (o.id === onglet ? '' : ' hidden') + '>' +
          BOUTONS.filter(function (x) { return x.onglet === o.id; }).map(function (x) {
            return '<button type="button" class="de-eq-btn' + (x.classe ? ' ' + x.classe : '') + '" data-cmd="' + x.cmd + '" title="' + esc(x.titre) + '" aria-label="' + esc(x.titre) + '" tabindex="-1">' + x.html + '</button>';
          }).join('') + '</div>';
      }).join('');
    Array.prototype.forEach.call(b.querySelectorAll('button'), function (btn) {
      btn.addEventListener('mousedown', function (ev) { ev.preventDefault(); });   // le curseur reste où il est
    });
    Array.prototype.forEach.call(b.querySelectorAll('.de-eq-onglet'), function (btn) {
      btn.addEventListener('click', function () { choisirOnglet(btn.getAttribute('data-onglet')); });
    });
    Array.prototype.forEach.call(b.querySelectorAll('.de-eq-btn'), function (btn) {
      btn.addEventListener('click', function () { commande(btn.getAttribute('data-cmd')); });
    });
    return b;
  }

  function choisirOnglet(id) {
    onglet = id;
    if (!barre) return;
    Array.prototype.forEach.call(barre.querySelectorAll('.de-eq-onglet'), function (x) {
      var oui = x.getAttribute('data-onglet') === id;
      x.classList.toggle('actif', oui);
      x.setAttribute('aria-selected', oui ? 'true' : 'false');
    });
    Array.prototype.forEach.call(barre.querySelectorAll('.de-eq-panneau'), function (p) { p.hidden = p.getAttribute('data-onglet') !== id; });
  }

  function montrerBarre(pile) {
    if (!barre) barre = creerBarre();
    var actions = pile.querySelector('.de-eq-actions');
    if (barre.parentNode !== pile || barre.nextSibling !== actions) pile.insertBefore(barre, actions);   // sous le cadre actif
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

  // Équation qui a le focus : celle que suivent les événements, sinon l'élément actif du document.
  function equationActive() {
    if (actif && document.body.contains(actif)) return actif;
    var el = document.activeElement;
    return el && el.tagName === 'MATH-FIELD' && el.closest('.de-eq-pile') ? el : null;
  }

  // Cadre où agit la barre : celui de l'équation active, du focus, sinon celui sous lequel elle est.
  function pileActive() {
    var mf = equationActive();
    if (mf) return mf.closest('.de-eq-pile');
    var el = document.activeElement;
    var p = el && el.closest ? el.closest('.de-eq-pile') : null;
    return p || (barre && barre.parentNode && barre.parentNode.classList && barre.parentNode.classList.contains('de-eq-pile') ? barre.parentNode : null);
  }

  function commande(cmd) {
    var b = BOUTONS.find(function (x) { return x.cmd === cmd; });
    if (!b) return;
    var mf = equationActive();
    if (mf) {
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
      var p = mf.closest('.de-eq-pile');
      if (p) changer(p, mf);
      return;
    }
    // Dans le texte : un symbole s'y écrit tel quel ; une structure ouvre une équation au curseur.
    var pile = pileActive();
    if (!pile || pile._fige || cmd === 'unite') return;
    if (b.texte) inserTexte(pile, b.texte);
    else insererEquation(pile, b.latex);
  }

  // Symbole de la palette générale de la page : dans l'équation active, sinon dans le cadre actif.
  function inserer(symbole) {
    var mf = equationActive();
    if (mf) {
      mf.executeCommand(['typedText', symbole]);
      mf.focus();
      var p = mf.closest('.de-eq-pile');
      if (p) changer(p, mf);
      return true;
    }
    var el = document.activeElement;
    var pile = el && el.classList && el.classList.contains('de-eq-zone') ? el.closest('.de-eq-pile') : null;
    if (!pile) return false;
    inserTexte(pile, symbole);
    return true;
  }

  // ── Fin de copie, reprise ──────────────────────────────────────────────────
  function figer(conteneur, fige) {
    if (!conteneur) return;
    Array.prototype.forEach.call(conteneur.querySelectorAll('.de-eq-pile'), function (pile) {
      pile._fige = !!fige;
      var zone = zoneDe(pile);
      if (zone) zone.setAttribute('contenteditable', fige ? 'false' : 'true');
      Array.prototype.forEach.call(pile.querySelectorAll('math-field'), function (mf) { mf.readOnly = !!fige; });
      Array.prototype.forEach.call(pile.querySelectorAll('.de-eq-ajout'), function (b) { b.disabled = !!fige; });
    });
    if (fige) cacherBarre();
  }

  // Élément de saisie actif : { bloc, type: 'texte', pos } ou { bloc, type: 'equation', rang, position },
  // pour le remettre après une reconstruction de l'écran (le cadre reconstruit vient de la valeur
  // enregistrée : les équations vides n'y sont plus, d'où le rang compté parmi les équations remplies).
  function foyer() {
    var el = actif && document.body.contains(actif) ? actif : document.activeElement;
    var pile = el && el.closest ? el.closest('.de-eq-pile') : null;
    if (!pile) return null;
    var f = { bloc: pile.getAttribute('data-pile') };
    if (el.tagName === 'MATH-FIELD') {
      var span = el.closest('.de-eq-inline');
      f.type = 'equation';
      f.rang = equationsDe(pile).filter(function (s) { return latexDe(s); }).indexOf(span);
      f.position = el.position;
      if (f.rang === -1) { f.type = 'texte'; f.pos = positionDe(zoneDe(pile), span, 0); }
      return f;
    }
    var zone = zoneDe(pile);
    var r = rangeActuel(zone);
    f.type = 'texte';
    f.pos = r ? positionDe(zone, r.startContainer, r.startOffset) : null;
    return f;
  }

  function restaurer(conteneur, f) {
    if (!f) return false;
    var pile = conteneur.querySelector('.de-eq-pile[data-pile="' + f.bloc + '"]');
    if (!pile) return false;
    var zone = zoneDe(pile);
    if (f.type === 'equation') {
      var spans = equationsDe(pile);
      var span = spans[f.rang] || spans[spans.length - 1];
      var mf = span && span.querySelector('math-field');
      if (mf) { focaliser(mf, f.position); return true; }
    }
    zone.focus();
    if (typeof f.pos === 'number') placerA(zone, f.pos);
    memoriser(pile);
    return true;
  }

  return {
    charger: charger,
    disponible: disponible,
    htmlPile: htmlPile,
    htmlContenu: htmlContenu,
    brancher: brancher,
    valeur: valeur,
    figer: figer,
    foyer: foyer,
    restaurer: restaurer,
    inserer: inserer,
    insererEquation: insererEquation,
    BOUTONS: BOUTONS,
    ONGLETS: ONGLETS
  };
})();
