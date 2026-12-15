// Éditeur de réponse de la page étudiant (devoir.html seulement) : un seul cadre de saisie où le
// texte et les équations se suivent, « comme dans Word » (2026-12-04 ; avant : une pile de lignes de
// texte et de lignes d'équation). Le cadre est une zone contenteditable ; chaque équation y est une
// île non éditable qui porte un <math-field> de MathLive (éditeur visuel « à la NumWorks »). La
// valeur du bloc reste une chaîne : texte et équations « $…$ » (format : js/devoir/devoirEquation.js).
// L'éditeur ne calcule jamais rien : ni Compute Engine, ni menu, ni clavier virtuel. Une palette
// « Formules », colonne fixe à gauche de l'écran (2026-12-12 ; avant : une barre à onglets sous le
// cadre actif, qu'il fallait aller chercher en bas d'un long énoncé), montre tous les boutons à la
// fois — Récemment utilisés, Structures, Opérateurs, Fonctions, Lettres grecques — et écrit, à la
// souris, dans le dernier cadre de réponse touché.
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

  var CLE_RECENTS = 'devoir.eq.recents';   // localStorage du poste : seulement des noms de boutons
  var MAX_RECENTS = 12;                    // deux lignes de la palette
  var AIDE = 'Survolez un bouton pour voir son nom.';
  // Icônes SVG de la palette (trait, couleur du texte), décoratives.
  function icone(trace) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + trace + '</svg>';
  }
  var ICONES = {
    formules: icone('<path d="M17.5 5H6.5l5.5 7-5.5 7h11"/>'),
    plus: icone('<path d="M12 5v14M5 12h14"/>'),
    unite: icone('<path d="M4 16 16 4l4 4L8 20z"/><path d="m8 12 1.5 1.5M11 9l1.5 1.5M14 6l1.5 1.5"/>'),
    horloge: icone('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>')
  };

  // Rubriques de la palette, toutes ouvertes, dans l'ordre d'affichage.
  var SECTIONS = [
    { id: 'recents', titre: 'Récemment utilisés' },
    { id: 'structures', titre: 'Structures' },
    { id: 'operateurs', titre: 'Opérateurs' },
    { id: 'fonctions', titre: 'Fonctions' },
    { id: 'grec', titre: 'Lettres grecques' }
  ];

  // cmd : identifiant (tests) ; latex : insertion en mode maths ; texte : caractère écrit tel quel
  // dans le texte de la réponse ou dans une unité. Un bouton sans « texte », cliqué hors équation,
  // crée une équation à l'endroit du curseur.
  function grec(cmd, car, nom) { return { cmd: cmd, section: 'grec', html: car, titre: nom, latex: '\\' + cmd, texte: car }; }
  function op(cmd, car, titre, latex) { return { cmd: cmd, section: 'operateurs', html: car, titre: titre, latex: latex, texte: car }; }
  function fn(nom) { return { cmd: nom, section: 'fonctions', html: nom, titre: 'Fonction ' + nom, latex: '\\' + nom + '\\left(#?\\right)', classe: 'de-eq-btn--fonction' }; }
  var BOUTONS = [
    { cmd: 'fraction', section: 'structures', html: '<span class="de-eq-icone-frac"><span>□</span><span>□</span></span>', titre: 'Fraction', latex: '\\frac{#@}{#?}' },
    { cmd: 'puissance', section: 'structures', html: 'x<sup>n</sup>', titre: 'Puissance', latex: '^{#?}' },
    { cmd: 'indice', section: 'structures', html: 'x<sub>n</sub>', titre: 'Indice', latex: '_{#?}' },
    { cmd: 'carre', section: 'structures', html: '²', titre: 'Au carré', latex: '^{2}', texte: '²' },
    { cmd: 'cube', section: 'structures', html: '³', titre: 'Au cube', latex: '^{3}', texte: '³' },
    { cmd: 'racine', section: 'structures', html: '√x', titre: 'Racine carrée', latex: '\\sqrt{#?}' },
    { cmd: 'racinen', section: 'structures', html: '<sup>n</sup>√x', titre: 'Racine n-ième', latex: '\\sqrt[#?]{#?}' },
    { cmd: 'parentheses', section: 'structures', html: '( )', titre: 'Parenthèses', latex: '\\left(#?\\right)' },
    { cmd: 'somme', section: 'structures', html: '∑<sub>i</sub><sup>n</sup>', titre: 'Somme (Σ) avec bornes', latex: '\\sum_{#?}^{#?}' },
    { cmd: 'produit', section: 'structures', html: '∏<sub>i</sub><sup>n</sup>', titre: 'Produit (Π) avec bornes', latex: '\\prod_{#?}^{#?}' },
    { cmd: 'integrale', section: 'structures', html: '∫<sub>a</sub><sup>b</sup>', titre: 'Intégrale avec bornes', latex: '\\int_{#?}^{#?}' },
    { cmd: 'absolue', section: 'structures', html: '|x|', titre: 'Valeur absolue', latex: '\\left|#?\\right|' },
    { cmd: 'vecteur', section: 'structures', html: '<span class="de-eq-icone-vec">v</span>', titre: 'Vecteur', latex: '\\vec{#?}' },
    { cmd: 'barre', section: 'structures', html: 'x̄', titre: 'Barre (moyenne)', latex: '\\overline{#?}' },
    { cmd: 'unite', section: 'actions', html: 'unité', titre: 'Écrire une unité (W, m², kWh…) ; cliquer à nouveau pour revenir à la formule', classe: 'de-eq-btn--unite' },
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
  var palette = null;        // une seule palette, fixée à gauche de la page
  var cible = null;          // dernier cadre touché : celui où écrit la palette
  var recents = lireRecents();
  var observateur = null;
  var synchroPrevue = false;
  var actif = null;          // <math-field> qui a le focus

  // Historique d'annulation (2026-12-15). Le Ctrl+Z du navigateur ne convient pas : il tient une
  // seule pile pour toute la page, où se mêlent le texte et la zone de saisie cachée de chaque
  // équation MathLive, et il ignore les équations insérées ou retirées par l'éditeur. Il sautait
  // donc dans la dernière équation modifiée, la vidait, puis ne faisait plus rien, et ne rendait
  // jamais une équation effacée. Chaque cadre a désormais son historique, texte et équations
  // ensemble : un état = la valeur du cadre et la place du curseur.
  var DELAI_GROUPE_MS = 1000;  // frappe continue = un seul pas d'annulation (coupé aussi à chaque mot)
  var DELAI_NATURE_MS = 800;   // une touche ne qualifie que la modification qui la suit de près
  var MAX_ETATS = 300;
  var historiques = {};        // clé de l'hôte → historique : il survit à la reconstruction de l'écran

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
        prevoirSynchro();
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
  //   collage(type, blocId, texte) | null — collage ou dépôt dans une équation (contrôles seulement) :
  //     appelé avant blocage ; renvoie false pour laisser passer (collage permis par le devoir,
  //     ou texte que l'étudiant a lui-même copié dans sa réponse). texte : le texte collé
  //     (presse-papiers ou dépôt), undefined si le navigateur ne le donne pas
  //   cleHistorique(blocId) | null — clé de l'historique d'annulation : un cadre reconstruit avec
  //     la même clé (et la même valeur) reprend l'historique de l'ancien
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
        oublierChoix(pile);
        if (pile._eq.surSortie) pile._eq.surSortie(pile.getAttribute('data-pile'));
      });
      brancherHistorique(pile, zone);
      activerPile(pile);
      initialiserHistorique(pile);
    });
    // La palette suit la page : visible tant qu'un cadre modifiable y est affiché.
    if (!observateur && window.MutationObserver) {
      observateur = new MutationObserver(prevoirSynchro);
      observateur.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
    }
    synchroniser();
    if (etat === 'attente') charger();
  }

  function depuisZone(zone, ev) { return ev.target === zone; }

  // Pavé numérique (et « * » du clavier) : le vrai signe, comme sur une calculatrice. Dans le texte :
  // × (multiplication), − (vrai moins, pas le trait d'union), virgule décimale. Dans une équation,
  // seuls × et la virgule {,} sont à faire : « - » y est déjà un moins, « / » une fraction. Le « - »
  // du clavier principal reste un trait d'union (pompe-à-chaleur).
  function signeClavier(ev) {
    if (ev.ctrlKey || ev.metaKey || ev.altKey || ev.isComposing) return '';
    if (ev.key === '*') return '×';
    if (ev.code === 'NumpadSubtract' && ev.key === '-') return '−';
    if (ev.code === 'NumpadDecimal' && (ev.key === '.' || ev.key === ',')) return ',';
    return '';
  }

  function brancherZone(pile, zone) {
    zone.addEventListener('input', function (ev) { if (depuisZone(zone, ev)) changer(pile, zone); });
    zone.addEventListener('focus', function () { actif = null; pile._dernier = zone; cibler(pile); majUnite(); });
    ['keyup', 'mouseup', 'input'].forEach(function (t) { zone.addEventListener(t, function () { memoriser(pile); }); });
    zone.addEventListener('beforeinput', function (ev) {
      if (!depuisZone(zone, ev) || ev.defaultPrevented) return;
      var ajout = /^insert(Text|ReplacementText|CompositionText)$/.test(ev.inputType) ? (ev.data || '').length
        : /^insert(LineBreak|Paragraph)$/.test(ev.inputType) ? 1 : 0;
      if (ajout && depasse(pile, ajout)) { ev.preventDefault(); limite(pile); }
    });
    zone.addEventListener('keydown', function (ev) {
      if (!depuisZone(zone, ev)) return;
      var signe = signeClavier(ev);
      if (signe) {
        ev.preventDefault();
        if (depasse(pile, 1)) { limite(pile); return; }
        document.execCommand('insertText', false, signe);
        return;
      }
      if (ev.key === 'Enter') {
        // Une ligne = un <br> (jamais de <div> du navigateur), même valeur que la saisie relue.
        ev.preventDefault();
        if (depasse(pile, 1)) { limite(pile); return; }
        document.execCommand('insertLineBreak');
        return;
      }
      var efface = ev.key === 'Backspace' || ev.key === 'Delete';
      // Équation mise en évidence par un premier appui : le second (pas une répétition de la
      // touche maintenue) la supprime.
      if (efface && pile._choisie) {
        ev.preventDefault();
        var choisie = pile._choisie;
        if (!ev.repeat && choisie.isConnected) supprimerEquation(pile, choisie);
        return;
      }
      var r = rangeActuel(zone);
      if (!r || !r.collapsed) return;
      var voisin;
      if (ev.key === 'ArrowRight' || ev.key === 'Delete') voisin = noeudVoisin(r, 1);
      else if (ev.key === 'ArrowLeft' || ev.key === 'Backspace') voisin = noeudVoisin(r, -1);
      if (!voisin || !voisin.classList || !voisin.classList.contains('de-eq-inline')) return;
      ev.preventDefault();
      // Retour arrière (ou Suppr) contre une équation : elle est d'abord mise en évidence, comme
      // dans Word ; une touche maintenue s'arrête là au lieu d'effacer les équations une à une.
      if (efface) { if (!ev.repeat) choisirEquation(pile, voisin); return; }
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
    couper(pile);   // collage, symbole de la palette : un pas d'annulation à part
    document.execCommand('insertText', false, t);
    couper(pile);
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
    enregistrer(pile, v);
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
    var fixes = pile.querySelectorAll('.de-eq-inline--fixe');
    if (!fixes.length) return;
    var avant = pile._hist ? valeur(pile) : null;
    Array.prototype.forEach.call(fixes, function (span) {
      monterChamp(pile, span, span.getAttribute('data-latex') || '');
    });
    // MathLive arrivé après l'ouverture : il peut écrire le même LaTeX autrement ; l'état courant
    // de l'historique suit, sinon le premier Ctrl+Z ne ferait que défaire cette réécriture.
    var h = pile._hist;
    if (h && h.etats[h.i].v === avant) h.etats[h.i].v = valeur(pile);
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
    var surFocus = function () { pile._dernier = span; actif = mf; cibler(pile); majUnite(); };
    mf.addEventListener('focus', surFocus);
    mf.addEventListener('focusin', surFocus);
    mf.addEventListener('blur', function () { if (actif === mf) actif = null; });
    mf.addEventListener('mode-change', majUnite);
    // Retour arrière dans une équation vide : elle disparaît, mais pas sous une touche maintenue
    // (qui vient de la vider) — sinon l'effacement continuerait dans le texte et les équations d'avant.
    // La valeur est lue avant que MathLive traite la touche : effacer le dernier symbole ne
    // supprime pas l'équation du même coup.
    mf.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Backspace' || mf.readOnly || mf.value) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      if (!ev.repeat) supprimerEquation(pile, span);
    }, true);
    // « * » → ×, point du pavé → virgule {,} (phase de capture : MathLive ne voit jamais la touche).
    // Le « - » du pavé y est déjà un moins. Dans une unité (mode texte), « * » → point médian W·m
    // (sinon \textasteriskcentered, que KaTeX ne sait pas afficher).
    mf.addEventListener('keydown', function (ev) {
      if (mf.readOnly) return;
      var signe = signeClavier(ev);
      var texte = mf.mode === 'text';
      var latex = texte ? { '×': '·' }[signe] : { '×': '\\times', ',': '{,}' }[signe];
      if (!latex) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      mf.executeCommand(texte ? ['insert', latex, { mode: 'text' }] : ['insert', latex]);
    }, true);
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
      // Le texte collé, pour que l'hôte reconnaisse un texte copié dans la réponse elle-même.
      var texteColle = function (ev) {
        var dt = ev.clipboardData || ev.dataTransfer;
        if (dt && dt.getData) {
          try { return dt.getData('text/plain'); } catch (e) { /* presse-papiers illisible */ }
        }
        return typeof ev.data === 'string' ? ev.data : undefined;
      };
      var bloquer = function (type) {
        return function (ev) {
          if (type === 'beforeinput' && !/^insertFrom(Paste|PasteAsQuotation|Drop|Yank)$/.test(ev.inputType || '')) return;
          // L'hôte décide à chaque geste : false = collage permis (règle du devoir), on laisse passer.
          if (pile._eq.collage(type === 'drop' || ev.inputType === 'insertFromDrop' ? 'drop_blocked' : 'paste_blocked', pile.getAttribute('data-pile'), texteColle(ev)) === false) return;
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
  // structure à y écrire tout de suite (bouton de la palette cliqué depuis le texte) ; ensuite(mf) :
  // appelé une fois le focus dans la nouvelle équation.
  function insererEquation(pile, latex, ensuite) {
    if (!disponible() || pile._fige) return null;
    if (depasse(pile, 4)) { limite(pile); return null; }
    var zone = zoneDe(pile);
    // Un pas d'annulation à part : ce qui sera écrit dans la nouvelle équation ne se mêle pas
    // à la frappe du texte d'avant.
    couper(pile);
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
    focaliser(mf, null, latex || ensuite ? function () {
      if (latex) {
        couper(pile);
        mf.executeCommand(['insert', latex, { selectionMode: 'placeholder' }]);
        changer(pile, mf);
      }
      if (ensuite) ensuite(mf);
    } : null);
    // Équation encore vide : pas d'état d'annulation pour elle seule (il ne différerait que d'une
    // espace) ; le premier symbole écrit dedans fera le pas, et l'annuler retirera le cadre.
    pile._sansHistorique = true;
    changer(pile);
    pile._sansHistorique = false;
    return mf;
  }

  function supprimerEquation(pile, span) {
    var zone = zoneDe(pile);
    oublierChoix(pile);
    couper(pile);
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

  // ── Palette « Formules » ───────────────────────────────────────────────────
  // Une colonne fixe à gauche de la page, toujours sous les yeux même au bas d'un long énoncé ;
  // tous les boutons y sont visibles à la fois. Les clics n'y prennent jamais le focus : le
  // curseur reste dans le texte ou l'équation en cours.
  function trouver(cmd) { return BOUTONS.find(function (x) { return x.cmd === cmd; }) || null; }

  function lireRecents() {
    try {
      var l = JSON.parse(window.localStorage.getItem(CLE_RECENTS) || '[]');
      if (!Array.isArray(l)) return [];
      return l.filter(function (c, i) { return typeof c === 'string' && c !== 'unite' && trouver(c) && l.indexOf(c) === i; }).slice(0, MAX_RECENTS);
    } catch (e) { return []; }
  }

  // Bouton utilisé : en tête des récents (gardés sur le poste d'une copie à l'autre). Sans
  // stockage (navigation privée), la liste vit le temps de la page.
  function retenir(cmd) {
    if (cmd === 'unite' || !trouver(cmd)) return;
    recents = [cmd].concat(recents.filter(function (c) { return c !== cmd; })).slice(0, MAX_RECENTS);
    try { window.localStorage.setItem(CLE_RECENTS, JSON.stringify(recents)); } catch (e) { /* stockage refusé */ }
    majRecents(true);
  }

  function htmlBouton(x) {
    return '<button type="button" class="de-eq-btn' + (x.classe ? ' ' + x.classe : '') + '" data-cmd="' + x.cmd + '" title="' + esc(x.titre) + '" aria-label="' + esc(x.titre) + '" tabindex="-1">' + x.html + '</button>';
  }

  function creerPalette() {
    var unite = trouver('unite');
    var p = document.createElement('aside');
    p.className = 'de-eq-palette';
    p.setAttribute('role', 'toolbar');
    p.setAttribute('aria-orientation', 'vertical');
    p.setAttribute('aria-label', 'Formules : symboles et structures à insérer dans la réponse');
    p.hidden = true;
    p.innerHTML =
      '<div class="de-eq-palette-tete">' +
        '<span class="de-eq-palette-logo">' + ICONES.formules + '</span>' +
        '<div class="de-eq-palette-tete-texte">' +
          '<p class="de-eq-palette-titre">Formules</p>' +
          '<p class="de-eq-palette-cible" aria-live="polite"></p>' +
        '</div>' +
      '</div>' +
      '<div class="de-eq-palette-actions">' +
        '<button type="button" class="de-eq-action de-eq-action--equation" data-action="equation" title="Nouvelle équation à l\'endroit du curseur" tabindex="-1">' + ICONES.plus + '<span>Équation</span></button>' +
        '<button type="button" class="de-eq-action de-eq-action--unite" data-cmd="unite" title="' + esc(unite.titre) + '" aria-label="' + esc(unite.titre) + '" aria-pressed="false" tabindex="-1">' + ICONES.unite + '<span>' + unite.html + '</span></button>' +
      '</div>' +
      SECTIONS.map(function (s) {
        return '<section class="de-eq-section de-eq-section--' + s.id + '" data-section="' + s.id + '" aria-label="' + esc(s.titre) + '">' +
          '<h3 class="de-eq-section-titre">' + (s.id === 'recents' ? ICONES.horloge : '') + esc(s.titre) + '</h3>' +
          '<div class="de-eq-grille">' +
            BOUTONS.filter(function (x) { return x.section === s.id; }).map(htmlBouton).join('') +
          '</div>' +
          (s.id === 'recents' ? '<p class="de-eq-recents-vide">Les symboles que vous utilisez viendront se ranger ici.</p>' : '') +
        '</section>';
      }).join('') +
      '<div class="de-eq-palette-aide" aria-hidden="true"><span class="de-eq-aide-apercu"></span><span class="de-eq-aide-nom">' + AIDE + '</span></div>';
    // Ni clic ni glisser n'enlèvent le focus au cadre de réponse.
    p.addEventListener('mousedown', function (ev) { ev.preventDefault(); });
    p.addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('button');
      if (!b || b.disabled || !p.contains(b)) return;
      if (b.getAttribute('data-action') === 'equation') nouvelleEquation();
      else if (b.getAttribute('data-cmd')) commande(b.getAttribute('data-cmd'));
    });
    // Bouton survolé : son symbole en grand et son nom, tout de suite (l'info-bulle du navigateur tarde).
    var aide = p.querySelector('.de-eq-palette-aide');
    var apercu = aide.querySelector('.de-eq-aide-apercu');
    var nom = aide.querySelector('.de-eq-aide-nom');
    var montrer = function (b) {
      apercu.innerHTML = b && b.classList.contains('de-eq-btn') ? b.innerHTML : '';
      apercu.className = 'de-eq-aide-apercu' + (b && b.classList.contains('de-eq-btn--fonction') ? ' de-eq-btn--fonction' : '');
      nom.textContent = b ? b.getAttribute('title') || b.textContent : AIDE;
      aide.classList.toggle('de-eq-palette-aide--active', !!b);
    };
    p.addEventListener('mouseover', function (ev) {
      var b = ev.target.closest && ev.target.closest('button');
      montrer(b && p.contains(b) ? b : null);
    });
    p.addEventListener('mouseleave', function () { montrer(null); });
    document.body.appendChild(p);
    palette = p;
    majRecents();
    return p;
  }

  // nouveau : le premier bouton vient d'être utilisé (petite apparition, sauf mouvements réduits).
  function majRecents(nouveau) {
    if (!palette) return;
    var section = palette.querySelector('[data-section="recents"]');
    var grille = section.querySelector('.de-eq-grille');
    grille.innerHTML = recents.map(function (c) { return htmlBouton(trouver(c)); }).join('');
    if (nouveau && grille.firstChild) grille.firstChild.classList.add('de-eq-btn--nouveau');
    section.querySelector('.de-eq-recents-vide').hidden = recents.length > 0;
    majDispo();
  }

  // Sans MathLive, seuls les symboles (écrits tels quels dans le texte) restent utilisables.
  function majDispo() {
    if (!palette) return;
    var ok = disponible();
    Array.prototype.forEach.call(palette.querySelectorAll('.de-eq-btn, .de-eq-action'), function (b) {
      var x = trouver(b.getAttribute('data-cmd'));
      b.disabled = !ok && !(x && x.texte);
    });
  }

  function utilisable(pile) { return !!(pile && pile.isConnected && pile._eq && !pile._fige && pile.getClientRects().length); }

  // Cadre qui vient d'avoir le focus : la palette écrira dedans, même après un défilement.
  function cibler(pile) {
    cible = pile;
    majCible();
  }

  function majCible() {
    var p = utilisable(cible) ? cible : null;
    Array.prototype.forEach.call(document.querySelectorAll('.de-eq-pile--cible'), function (x) {
      if (x !== p) x.classList.remove('de-eq-pile--cible');
    });
    if (p) p.classList.add('de-eq-pile--cible');
    if (!palette) return;
    var etiquette = p && p.getAttribute('data-etiquette');
    var ligne = palette.querySelector('.de-eq-palette-cible');
    ligne.classList.toggle('de-eq-palette-cible--active', !!p);
    ligne.innerHTML = p
      ? '<span>Écrit dans :</span> <strong>' + esc(etiquette || 'votre réponse') + '</strong>'
      : 'Cliquez dans un cadre de réponse.';
  }

  function prevoirSynchro() {
    if (synchroPrevue) return;
    synchroPrevue = true;
    requestAnimationFrame(function () { synchroPrevue = false; synchroniser(); });
  }

  // Palette visible tant qu'un cadre modifiable est dans la page (copie en cours) ; la page se
  // décale alors pour lui laisser sa colonne.
  function synchroniser() {
    var voir = Array.prototype.some.call(document.querySelectorAll('.de-eq-pile'), function (p) { return p._eq && !p._fige; });
    if (voir && !palette) creerPalette();
    if (palette) palette.hidden = !voir;
    document.body.classList.toggle('de-avec-palette', voir);
    if (cible && !cible.isConnected) cible = null;
    majCible();
    majUnite();
    majDispo();
  }

  function majUnite() {
    if (!palette) return;
    var u = palette.querySelector('[data-cmd="unite"]');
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

  // Cadre où agit la palette : celui de l'équation active ou du focus, sinon le dernier touché,
  // sinon le premier cadre affiché.
  function pileActive() {
    var mf = equationActive();
    if (mf) return mf.closest('.de-eq-pile');
    var el = document.activeElement;
    var p = el && el.closest ? el.closest('.de-eq-pile') : null;
    if (utilisable(p)) return p;
    if (utilisable(cible)) return cible;
    return Array.prototype.find.call(document.querySelectorAll('.de-eq-pile'), utilisable) || null;
  }

  // Focus ailleurs (énoncé relu, défilement) : on reprend là où l'étudiant écrivait — dans
  // l'équation touchée en dernier, à sa fin, sinon au dernier curseur du texte.
  function reprendre(pile, ensuite) {
    var d = pile._dernier;
    var mf = d && d !== zoneDe(pile) && d.isConnected && pile.contains(d) ? d.querySelector('math-field') : null;
    if (mf) { focaliser(mf, 'fin', function () { ensuite(mf); }); return true; }
    return false;
  }

  function commande(cmd) {
    var b = trouver(cmd);
    if (!b) return;
    var mf = equationActive();
    if (mf) {
      if (mf.closest('.de-eq-pile')) couper(mf.closest('.de-eq-pile'));   // un bouton = un pas d'annulation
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
      retenir(cmd);
      return;
    }
    var pile = pileActive();
    if (!pile || pile._fige) return;
    var el = document.activeElement;
    if (!(el && pile.contains(el)) && reprendre(pile, function () { commande(cmd); })) return;
    // Dans le texte : un symbole s'y écrit tel quel ; une structure ouvre une équation au curseur ;
    // « unité » ouvre une équation directement en mode unité.
    if (cmd === 'unite') {
      insererEquation(pile, '', function (m) { m.executeCommand(['switchMode', 'text']); majUnite(); });
    } else if (b.texte) inserTexte(pile, b.texte);
    else insererEquation(pile, b.latex);
    retenir(cmd);
  }

  // « + Équation » de la palette : au curseur du texte, ou juste après l'équation en cours.
  function nouvelleEquation() {
    var pile = pileActive();
    if (!pile || pile._fige) return;
    var mf = equationActive();
    var span = mf && mf.closest('.de-eq-inline');
    if (span && pile.contains(span)) {
      var r = document.createRange();
      var t = span.nextSibling;
      if (t && t.nodeType === 3 && /^[\s ]/.test(t.nodeValue)) r.setStart(t, 1);
      else r.setStartAfter(span);
      r.collapse(true);
      pile._range = r;
      actif = null;
      zoneDe(pile).focus();
      poserRange(r);
    }
    insererEquation(pile, '');
  }

  // Symbole de la palette générale de la page : dans l'équation active, sinon dans le cadre actif.
  function inserer(symbole) {
    var mf = equationActive();
    if (mf) {
      if (mf.closest('.de-eq-pile')) couper(mf.closest('.de-eq-pile'));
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
    synchroniser();
  }

  // Élément de saisie actif : { bloc, type: 'texte', pos } ou { bloc, type: 'equation', rang, position },
  // pour le remettre après une reconstruction de l'écran (le cadre reconstruit vient de la valeur
  // enregistrée : les équations vides n'y sont plus, d'où le rang compté parmi les équations remplies).
  function foyer() {
    var el = actif && document.body.contains(actif) ? actif : document.activeElement;
    var pile = el && el.closest ? el.closest('.de-eq-pile') : null;
    return pile ? foyerDe(pile) : null;
  }

  // Curseur dans un cadre donné, ou null s'il est ailleurs.
  function foyerDe(pile) {
    var el = actif && document.body.contains(actif) && pile.contains(actif) ? actif : document.activeElement;
    if (!el || !pile.contains(el)) return null;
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
    restaurerFoyer(pile, f);
    return true;
  }

  // f : place notée par foyerDe ; sans elle, le curseur va en fin de réponse.
  function restaurerFoyer(pile, f) {
    var zone = zoneDe(pile);
    if (f && f.type === 'equation') {
      var spans = equationsDe(pile);
      var span = spans[f.rang] || spans[spans.length - 1];
      var mf = span && span.querySelector('math-field');
      if (mf) { focaliser(mf, f.position); return; }
    }
    actif = null;
    zone.focus();
    placerA(zone, f && typeof f.pos === 'number' ? f.pos : Infinity);
    memoriser(pile);
  }

  // ── Annulation : Ctrl+Z, Ctrl+Y, Ctrl+Maj+Z ───────────────────────────────
  // Un état : { v: valeur, f: curseur après la modification, avant: curseur juste avant elle }.
  // La frappe continue d'une même nature (saisie ou effacement) remplace l'état du haut ; un mot
  // nouveau, une pause, un déplacement du curseur, ou un geste de l'éditeur (équation insérée ou
  // supprimée, bouton de la palette, collage) ouvre un nouveau pas.
  function initialiserHistorique(pile) {
    var cle = pile._eq.cleHistorique ? pile._eq.cleHistorique(pile.getAttribute('data-pile')) : null;
    var v = valeur(pile);
    var h = cle ? historiques[cle] : null;
    if (!h || h.etats[h.i].v !== v) {
      h = { etats: [{ v: v, f: null, avant: null }], i: 0, ouvert: null, minuterie: null };
      if (cle) historiques[cle] = h;
    }
    h.ouvert = null;
    pile._hist = h;
  }

  // Le pas en cours est clos : la prochaine modification en ouvre un autre.
  function couper(pile) {
    var h = pile._hist;
    if (h) h.ouvert = null;
    pile._nature = null;
  }

  // Nature de la modification qu'une touche va produire, notée avant que l'éditeur (ou MathLive)
  // la traite ; null : un pas à elle seule.
  function natureTouche(pile, zone, ev) {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return null;   // collage, coupe… : un pas à part
    var r = rangeActuel(zone);
    if (r && !r.collapsed) return null;                          // remplace une sélection
    if (ev.key === 'Backspace' || ev.key === 'Delete') return 'effacement';
    // Fin de mot (espace, ligne) : il rejoint le mot qu'il termine, et le pas se clôt après lui.
    if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Tab') { pile._couperApres = true; return 'saisie'; }
    if (ev.key && ev.key.length === 1) return 'saisie';
    couper(pile);                                                // flèches, Début, Fin… : le pas se clôt
    return null;
  }

  function enregistrer(pile, v) {
    var h = pile._hist;
    if (!h || pile._restauration || pile._sansHistorique) return;
    var haut = h.etats[h.i];
    if (haut.v === v) return;
    var nature = pile._nature && Date.now() - pile._natureA < DELAI_NATURE_MS ? pile._nature : null;
    var f = foyerDe(pile);
    if (nature && h.ouvert === nature) {
      haut.v = v;
      haut.f = f;
    } else {
      h.etats = h.etats.slice(0, h.i + 1);
      h.etats.push({ v: v, f: f, avant: pile._foyerAvant || haut.f });
      if (h.etats.length > MAX_ETATS) h.etats.shift();
      h.i = h.etats.length - 1;
      h.ouvert = nature;
    }
    pile._foyerAvant = null;
    if (pile._couperApres) { h.ouvert = null; pile._couperApres = false; }
    clearTimeout(h.minuterie);
    if (h.ouvert) h.minuterie = setTimeout(function () { h.ouvert = null; }, DELAI_GROUPE_MS);
  }

  // Saisie pas encore notée : MathLive signale une frappe un instant après elle ; un Ctrl+Z
  // tapé dans cet intervalle doit défaire cette frappe, pas la précédente.
  function rattraper(pile) {
    var h = pile._hist;
    if (h && valeur(pile) !== h.etats[h.i].v) enregistrer(pile, valeur(pile));
  }

  function annuler(pile) {
    var h = pile._hist;
    if (!h || pile._fige) return;
    rattraper(pile);
    if (h.i === 0) return;
    var defait = h.etats[h.i];
    h.i--;
    appliquerEtat(pile, h.etats[h.i], defait.avant || h.etats[h.i].f);
  }

  function retablir(pile) {
    var h = pile._hist;
    if (!h || pile._fige) return;
    rattraper(pile);
    if (h.i >= h.etats.length - 1) return;
    h.i++;
    appliquerEtat(pile, h.etats[h.i], h.etats[h.i].f);
  }

  // Remet le cadre dans un état de l'historique. Si seule une équation diffère (le cas courant :
  // on annule ce qu'on vient d'y écrire), elle seule est modifiée ; sinon le cadre est reconstruit
  // depuis la valeur, comme à l'ouverture de la copie.
  function appliquerEtat(pile, etat, f) {
    var h = pile._hist;
    var zone = zoneDe(pile);
    couper(pile);
    oublierChoix(pile);
    pile._restauration = true;
    try {
      var seule = equationQuiDiffere(pile, etat.v);
      if (seule) {
        seule.value = seule._latexCible;
        seule._admis = seule.value;
        if (f && f.type === 'equation') restaurerFoyer(pile, f); else focaliser(seule, 'fin');
      } else {
        actif = null;
        pile._range = null;
        zone.innerHTML = htmlContenu(etat.v);
        if (disponible()) {
          Array.prototype.forEach.call(zone.querySelectorAll('.de-eq-inline--fixe'), function (span) {
            monterChamp(pile, span, span.getAttribute('data-latex') || '');
          });
        }
        restaurerFoyer(pile, f);
      }
    } finally {
      pile._restauration = false;
    }
    var v = valeur(pile);
    etat.v = v;   // relue après montage (MathLive peut écrire le LaTeX autrement) : le pas suivant la compare
    zone.classList.toggle('de-eq-vide', !v.trim() && !zone.querySelector('.de-eq-inline'));
    h.ouvert = null;
    if (pile._eq && pile._eq.surChange) pile._eq.surChange(pile.getAttribute('data-pile'), v, pile);
  }

  // L'équation dont il suffit de changer le LaTeX pour obtenir la valeur visée (même texte, mêmes
  // équations ailleurs), ou null. Une équation vide dans le cadre : on reconstruit.
  function equationQuiDiffere(pile, cibleV) {
    var champs = equationsDe(pile).map(function (s) { return s.querySelector('math-field'); });
    if (!champs.length || champs.some(function (m) { return !m; })) return null;
    var estEq = function (s) { return s.type === 'equation'; };
    var segs = segmentsDe(zoneDe(pile));
    var actuelles = segs.filter(estEq);
    var cibles = DevoirEquation.decouper(cibleV).filter(estEq);
    if (actuelles.length !== champs.length || cibles.length !== champs.length) return null;
    var k = -1;
    for (var i = 0; i < cibles.length; i++) {
      if (actuelles[i].latex === cibles[i].latex) continue;
      if (k !== -1) return null;
      k = i;
    }
    if (k === -1) return null;
    var n = -1;
    var essai = segs.map(function (s) {
      if (!estEq(s)) return s;
      n++;
      return n === k ? { type: 'equation', latex: cibles[k].latex, enLigne: s.enLigne } : s;
    });
    if (DevoirEquation.assembler(essai) !== cibleV) return null;
    champs[k]._latexCible = cibles[k].latex;
    return champs[k];
  }

  // Écoute des raccourcis (phase de capture du cadre : avant MathLive et avant le navigateur).
  function brancherHistorique(pile, zone) {
    pile.addEventListener('keydown', function (ev) {
      var touche = (ev.key || '').toLowerCase();
      var mod = (ev.ctrlKey || ev.metaKey) && !ev.altKey;
      var arriere = mod && touche === 'z' && !ev.shiftKey;
      var avant = mod && (touche === 'y' || (touche === 'z' && ev.shiftKey));
      if (arriere || avant) {
        ev.preventDefault();
        ev.stopPropagation();
        if (arriere) annuler(pile); else retablir(pile);
        return;
      }
      if (ev.key !== 'Backspace' && ev.key !== 'Delete') oublierChoix(pile);
      if (/^(Shift|Control|Alt|Meta|CapsLock)$/.test(ev.key)) return;
      pile._couperApres = false;
      pile._nature = natureTouche(pile, zone, ev);
      pile._natureA = Date.now();
      pile._foyerAvant = foyerDe(pile);
    }, true);
    pile.addEventListener('mousedown', function () { couper(pile); oublierChoix(pile); }, true);
    // Menu « Annuler » du navigateur (clic droit, menu Édition) : le même historique.
    zone.addEventListener('beforeinput', function (ev) {
      if (ev.inputType !== 'historyUndo' && ev.inputType !== 'historyRedo') return;
      ev.preventDefault();
      if (ev.inputType === 'historyUndo') annuler(pile); else retablir(pile);
    });
  }

  // Équation mise en évidence avant suppression (premier Retour arrière contre elle).
  function choisirEquation(pile, span) {
    oublierChoix(pile);
    var r = document.createRange();
    r.selectNode(span);
    poserRange(r);
    span.classList.add('de-eq-inline--choisie');
    pile._choisie = span;
  }

  function oublierChoix(pile) {
    if (!pile._choisie) return;
    pile._choisie.classList.remove('de-eq-inline--choisie');
    pile._choisie = null;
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
    SECTIONS: SECTIONS,
    recents: function () { return recents.slice(); }
  };
})();
