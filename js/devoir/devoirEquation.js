// Mode équation du module devoir : format d'une réponse mêlant texte et équations, sans DOM.
// Une réponse reste une chaîne (le serveur n'accepte que des chaînes) ; une ligne entière de la
// forme « $$<latex>$$ » est une équation saisie avec l'éditeur visuel (devoirEditeurEquation.js,
// page étudiant), tout le reste est du texte. L'étudiant ne voit jamais ce LaTeX ; l'enseignant non
// plus : la correction rend les équations avec KaTeX (repli lisible sans KaTeX).
// Chargé par devoir.html et index.html (global DevoirEquation). Tests : node scripts/test-devoir-equation.js
var DevoirEquation = (function () {
  'use strict';

  var LIGNE_EQUATION = /^\s*\$\$(.+)\$\$\s*$/;
  var BLOCS_SIMPLES = { resultat: true, unite: true };   // contrôles : comparés tels quels, jamais d'équation

  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // ── Format ──────────────────────────────────────────────────────────────────
  function decouper(chaine) {
    var segments = [];
    String(chaine === undefined || chaine === null ? '' : chaine).split('\n').forEach(function (ligne) {
      var m = LIGNE_EQUATION.exec(ligne);
      if (m && m[1].trim()) { segments.push({ type: 'equation', latex: m[1].trim() }); return; }
      var dernier = segments[segments.length - 1];
      if (dernier && dernier.type === 'texte') dernier.texte += '\n' + ligne;
      else segments.push({ type: 'texte', texte: ligne });
    });
    return segments;
  }

  function assembler(segments) {
    var lignes = [];
    (segments || []).forEach(function (s) {
      if (!s) return;
      if (s.type === 'equation') { if (String(s.latex || '').trim()) lignes.push('$$' + String(s.latex).trim() + '$$'); }
      else lignes.push(String(s.texte || ''));
    });
    return lignes.join('\n');
  }

  // Groupe d'argument LaTeX à partir de i : « {…} » équilibré, commande « \nom », ou un caractère.
  // Rend [contenu, fin] (fin = indice après le groupe), ou null en fin de chaîne.
  function groupe(s, i) {
    while (i < s.length && s[i] === ' ') i++;
    if (i >= s.length) return null;
    if (s[i] === '{') {
      var prof = 0;
      for (var j = i; j < s.length; j++) {
        if (s[j] === '\\') { j++; continue; }
        if (s[j] === '{') prof++;
        else if (s[j] === '}' && --prof === 0) return [s.slice(i + 1, j), j + 1];
      }
      return [s.slice(i + 1), s.length];
    }
    if (s[i] === '\\') {
      var m = /^\\([A-Za-z]+|.)/.exec(s.slice(i));
      return [m[0], i + m[0].length];
    }
    return [s[i], i + 1];
  }

  // Remplace chaque « \nom » suivi de n arguments par f(args) (commande non suivie d'une lettre).
  function remplacerCommande(s, nom, n, f) {
    var motif = '\\' + nom;
    var sortie = '';
    var i = 0;
    for (;;) {
      var k = s.indexOf(motif, i);
      while (k !== -1 && /[A-Za-z]/.test(s.charAt(k + motif.length))) k = s.indexOf(motif, k + 1);
      if (k === -1) return sortie + s.slice(i);
      var args = [];
      var fin = k + motif.length;
      for (var a = 0; a < n; a++) {
        var g = groupe(s, fin);
        if (!g) break;
        args.push(g[0]);
        fin = g[1];
      }
      sortie += s.slice(i, k) + f(args);
      i = fin;
    }
  }

  // Une seule ligne, virgule « {,} », « * » → ×, unité saisie en mode texte (\text{…}) réécrite en
  // \mathrm{…} : KaTeX refuse « · » en mode texte, et \mathrm garde l'unité droite.
  function normaliserLatex(latex) {
    var s = String(latex === undefined || latex === null ? '' : latex);
    s = s.replace(/\s*[\r\n]+\s*/g, ' ');
    s = s.replace(/\\placeholder\{\}/g, '');
    s = s.replace(/(^|[^\\])\$/g, '$1\\$').replace(/(^|[^\\])\$/g, '$1\\$');
    s = s.replace(/(\d),(?=\d)/g, '$1{,}');
    s = s.replace(/\*/g, '\\times ');
    s = remplacerCommande(s, 'text', 1, function (args) {
      return '\\mathrm{' + String(args[0] || '').replace(/ /g, '\\ ') + '}';
    });
    // « ² », « ³ », « ° » tapés dans une unité : de vrais exposants, lisibles par KaTeX et à la relecture.
    s = s.replace(/²/g, '^{2}').replace(/³/g, '^{3}').replace(/°/g, '^{\\circ}');
    return s.trim();
  }

  // Contrôles : tout bloc libre sauf « resultat » et « unite ». TD : justifications et réponses longues.
  function estBlocEquation(bloc) {
    if (!bloc) return false;
    if (bloc.type === 'capture' || bloc.type === 'court') return false;
    if (bloc.type === 'justification' || bloc.type === 'long') return true;
    return !BLOCS_SIMPLES[bloc.id];
  }

  // ── Repli lisible (sans KaTeX) ──────────────────────────────────────────────
  var SYMBOLES = {
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', eta: 'η', theta: 'θ',
    lambda: 'λ', mu: 'µ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', varphi: 'φ', omega: 'ω',
    Delta: 'Δ', Phi: 'Φ', Omega: 'Ω', Sigma: 'Σ', Theta: 'Θ', Lambda: 'Λ', Pi: 'Π',
    cdot: '·', cdotp: '·', times: '×', div: '÷', approx: '≈', leq: '≤', le: '≤', geq: '≥', ge: '≥',
    neq: '≠', ne: '≠', pm: '±', to: '→', rightarrow: '→', infty: '∞', circ: '°', degree: '°', ell: 'ℓ'
  };
  var EXPOSANTS = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '\\circ': '°', '°': '°' };

  function latexEnTexte(latex) {
    var s = String(latex || '').replace(/\{,\}/g, ',');
    var avant;
    do {
      avant = s;
      s = remplacerCommande(s, 'frac', 2, function (a) { return '(' + (a[0] || '') + ')/(' + (a[1] || '') + ')'; });
      s = remplacerCommande(s, 'sqrt', 1, function (a) { return '√(' + (a[0] || '') + ')'; });
      ['mathrm', 'text', 'mathit', 'mathbf', 'operatorname'].forEach(function (nom) {
        s = remplacerCommande(s, nom, 1, function (a) { return a[0] || ''; });
      });
    } while (s !== avant);
    s = s.replace(/\\left|\\right/g, '').replace(/\\[,;: !]/g, ' ').replace(/\\quad|\\qquad/g, ' ');
    s = s.replace(/\^(\{([^{}]*)\}|\\circ|.)/g, function (tout, g, dedans) {
      var c = dedans !== undefined ? dedans : g;
      if (EXPOSANTS[c]) return EXPOSANTS[c];
      if (/^[0-9-]+$/.test(c)) return c.split('').map(function (x) { return EXPOSANTS[x]; }).join('');
      return '^(' + c + ')';
    });
    s = s.replace(/_\{([^{}]*)\}/g, '_$1');
    s = s.replace(/\\([A-Za-z]+)\s*/g, function (tout, nom) { return SYMBOLES[nom] !== undefined ? SYMBOLES[nom] : nom; });
    s = s.replace(/\\(.)/g, '$1').replace(/[{}]/g, '');
    return s;
  }

  // ── Rendu HTML (correction) ─────────────────────────────────────────────────
  function htmlEquation(latex, enLigne) {
    if (typeof katex !== 'undefined' && katex && typeof katex.renderToString === 'function') {
      try {
        var h = katex.renderToString(String(latex), { displayMode: !enLigne, throwOnError: false, strict: 'ignore' });
        // LaTeX refusé (ligne « $$…$$ » tapée à la main) : KaTeX montrerait le source en rouge.
        if (h.indexOf('katex-error') === -1) return h;
      } catch (e) { /* repli ci-dessous */ }
    }
    return '<span class="dv-eq-repli">' + esc(latexEnTexte(latex)) + '</span>';
  }

  function compact(s) { return String(s || '').toLowerCase().replace(/\$\$/g, '').replace(/\s+/g, ''); }

  function estCitee(latex, extraits) {
    var l = compact(latex);
    return (extraits || []).some(function (x) {
      var c = compact(x);
      return c.length >= 4 && l.length >= 4 && (c.indexOf(l) !== -1 || l.indexOf(c) !== -1);
    });
  }

  // opts : { extraits: [passages cités par la pré-correction], surligner: fonction(texte, extraits) → HTML échappé }
  function htmlReponse(chaine, opts) {
    var o = opts || {};
    return decouper(chaine).map(function (s) {
      if (s.type === 'equation') {
        return '<div class="dv-eq-ligne' + (estCitee(s.latex, o.extraits) ? ' dv-eq-ligne--cite' : '') + '">' + htmlEquation(s.latex) + '</div>';
      }
      if (!s.texte) return '';
      return '<span class="dv-eq-texte">' + (o.surligner ? o.surligner(s.texte, o.extraits || []) : esc(s.texte)) + '</span>';
    }).join('');
  }

  // Passage cité : jamais de LaTeX brut sous les yeux de l'enseignant.
  function htmlCitation(extrait, chaine) {
    var s = String(extrait === undefined || extrait === null ? '' : extrait);
    var equations = decouper(chaine).filter(function (x) { return x.type === 'equation'; });
    // Signes de LaTeX : antislash, « $$ », virgule {,}, exposant ou indice entre accolades ; ou
    // passage pris tel quel dans une équation de la copie (« U=0{,}35 »).
    var dansEquation = compact(s).length >= 4 && equations.some(function (x) { return compact(x.latex).indexOf(compact(s)) !== -1; });
    if (!dansEquation && !/\\|\$\$|\{,\}|[\^_]\{/.test(s)) return esc(s);
    return s.split(/\$\$(.+?)\$\$/).map(function (morceau, i) {
      if (i % 2 === 1) return htmlEquation(morceau.trim(), true);
      if (!/\\|\{,\}|[\^_]\{/.test(morceau) && !dansEquation) return esc(morceau);
      var c = compact(morceau);
      var trouvees = c.length >= 4 ? equations.filter(function (x) { return compact(x.latex).indexOf(c) !== -1; }) : [];
      if (trouvees.length) return trouvees.map(function (x) { return htmlEquation(x.latex, true); }).join(' ');
      return esc(latexEnTexte(morceau));
    }).join('');
  }

  return {
    decouper: decouper,
    assembler: assembler,
    normaliserLatex: normaliserLatex,
    estBlocEquation: estBlocEquation,
    latexEnTexte: latexEnTexte,
    htmlEquation: htmlEquation,
    htmlReponse: htmlReponse,
    htmlCitation: htmlCitation
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirEquation;
