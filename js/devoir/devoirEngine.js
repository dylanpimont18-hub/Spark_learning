// Moteur de variantes du module « devoir » (évaluation notée en classe).
// Logique pure, sans DOM : tourne dans le navigateur (panneau admin, prévisualisation) et sous
// Node (tests, puis Cloud Functions au MVP-2, où le tirage et le corrigé seront calculés côté
// serveur). Pas d'import/export ES (pas de bundler) : global `DevoirEngine` + module.exports.
//
// Format d'un exercice : docs/evaluation/CAHIER-DES-CHARGES.md §11, étendu (QUESTIONS.md Q2) avec
// deux types de paramètres en plus de la plage { nom, min, max, pas } :
//   - liste   : { nom, valeurs: [..], unite?, decimales? }
//   - ligne de catalogue : { nom, colonnes: [{ nom, unite?, decimales? }], lignes: [[..], ..] }
//     (une ligne tirée fixe toutes ses colonnes ensemble ; une colonne peut contenir du texte)
//
// Périmètre (décisions du 2026-11-26) : uniquement l'enseignement technique et professionnel du
// BTS FED, et plus précisément les chapitres que Dylan enseigne (dossier Desktop/cours/Dylan,
// numérotation qui fait foi). Chaque exercice porte un `chapitre` obligatoire parmi CHAPITRES ;
// savoir et notion du référentiel s'en déduisent. Ajouter ici un chapitre quand son fascicule
// rejoint cours/Dylan (11, 14, 17 à 21 sont encore « à migrer »).
var DevoirEngine = (function () {
  'use strict';

  var NOM_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;
  var ID_RE = /^[a-z0-9][a-z0-9-]{2,79}$/;
  var PLACEHOLDER_RE = /\{\{\s*([A-Za-z_][A-Za-z0-9_]*)\s*\}\}/g;
  // Seules fonctions et constantes autorisées dans une expression : tout autre symbole doit être
  // une variable déclarée. Sans cette liste blanche, mathjs résoudrait silencieusement un nom
  // oublié comme une unité (« m » = mètre) ou appellerait une fonction arbitraire.
  var FONCTIONS = ['sqrt', 'cbrt', 'exp', 'log', 'log10', 'log2', 'abs', 'min', 'max', 'round',
    'floor', 'ceil', 'pow', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'atan2', 'mod'];
  var CONSTANTES = ['pi', 'e'];
  var NOEUDS_AUTORISES = ['ConstantNode', 'SymbolNode', 'OperatorNode', 'ParenthesisNode',
    'FunctionNode', 'ConditionalNode'];
  var TYPES_MEDIA = ['image', 'tableau', 'graphique'];
  // Types d'exercice. Absent = « chiffre » (tous les exercices d'avant le 2026-11-27) : un résultat
  // numérique, quatre blocs notés. « redige » : une question à rédiger, notée élément attendu par
  // élément attendu (corrige.elements), sans résultat numérique. « mixte » : un calcul suivi
  // d'une question rédigée (« … Conclure. ») : blocs de calcul notés + éléments attendus.
  var TYPES = ['chiffre', 'redige', 'mixte'];
  function typeExercice(ex) { return ex && TYPES.indexOf(ex.type) !== -1 ? ex.type : 'chiffre'; }
  var MAX_ENUMERATION = 5000;
  var CHAPITRES = [
    { id: '01', titre: 'Boîte à outils du technicien', savoir: 'remise à niveau', notion: 'chapitre-00' },
    { id: '02', titre: 'Thermique des tubes', savoir: 'S8-A', notion: 'A1-1' },
    { id: '03', titre: 'Hygrothermie', savoir: 'S8-A', notion: 'A1-2' },
    { id: '04', titre: 'Diagramme de l\'air humide', savoir: 'S8-A', notion: 'A4-1' },
    { id: '05', titre: 'Bilan thermique', savoir: 'S8-A', notion: 'A2-3' },
    { id: '06', titre: 'DJU et besoin en énergie utile', savoir: 'S8-A', notion: 'A2-4' },
    { id: '07', titre: 'Réglementation thermique RE2020', savoir: 'S5', notion: 'S5-1' },
    { id: '08', titre: 'Dynamique des fluides', savoir: 'S8-A', notion: 'A3' },
    { id: '09', titre: 'Combustion appliquée', savoir: 'S8-A', notion: 'A8' },
    { id: '10a', titre: 'Diagramme enthalpique (p-h)', savoir: 'S8-A', notion: 'A5-0' },
    { id: '10b', titre: 'Thermodynamique — Mollier, méthode', savoir: 'S8-A', notion: 'A5-1' },
    { id: '10c', titre: 'Thermodynamique — Mollier, R134a', savoir: 'S8-A', notion: 'A5-2' },
    { id: '12', titre: 'Acoustique appliquée', savoir: 'S8-A', notion: 'A7' },
    { id: '13', titre: 'Réglementation acoustique', savoir: 'S5', notion: 'S5-2' },
    { id: '15', titre: 'Émission chauffage', savoir: 'S8-B', notion: 'B1-2' },
    { id: '16', titre: 'Production chauffage', savoir: 'S8-B', notion: 'B1-1' }
  ];
  function chapitreDe(id) { return CHAPITRES.find(function (c) { return c.id === id; }) || null; }
  function libelleChapitre(id) {
    var c = chapitreDe(id);
    return c ? c.id + ' · ' + c.titre + ' (' + c.savoir + ', ' + c.notion + ')' : 'chapitre « ' + String(id) + ' » inconnu';
  }

  // ── Calculateur mathjs restreint (recommandation sécurité de mathjs) ──────────
  function creerCalculateur(math) {
    var m = math.create(math.all);
    var parse = m.parse;
    function interdit(nom) { return function () { throw new Error('Fonction désactivée : ' + nom); }; }
    m.import({
      'import': interdit('import'), createUnit: interdit('createUnit'), reviver: interdit('reviver'),
      evaluate: interdit('evaluate'), parse: interdit('parse'), simplify: interdit('simplify'),
      derivative: interdit('derivative'), resolve: interdit('resolve')
    }, { override: true });
    return { parse: parse };
  }

  // ── Utilitaires numériques ────────────────────────────────────────────────
  function nbDecimales(x) {
    var s = String(x);
    if (s.indexOf('e-') !== -1) return parseInt(s.split('e-')[1], 10);
    return (s.split('.')[1] || '').length;
  }

  function nettoyer(x, d) { return Number(x.toFixed(Math.min(d, 12))); }

  // Arrondi d'affichage « à la main » : la moitié s'arrondit en s'éloignant de zéro. toFixed seul
  // affiche 9,45 → « 9,4 » et 14,25 → « 14,2 » (9,45 vaut 9,4499… en binaire), alors que le corrigé
  // papier écrit 9,5 et 14,3. On efface d'abord le bruit flottant (10 décimales), puis on arrondit
  // en base 10 par décalage d'exposant.
  function arrondiFixe(x, d) {
    var propre = nettoyer(x, 10), a = Math.abs(propre);
    if (String(a).indexOf('e') !== -1) return x.toFixed(d);
    var r = Number(Math.round(Number(a + 'e' + d)) + 'e-' + d);
    return (propre < 0 && r !== 0 ? '-' : '') + r.toFixed(d);
  }

  function grouperMilliers(entier, sep) {
    if (entier.length < 5) return entier;
    return entier.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  }

  // Nombre à la française. enMaths : dans $…$ (KaTeX) → « {,} » et « \, » ; sinon « , » et
  // espace fine insécable. decimales absent → représentation la plus courte (6 décimales max) ;
  // une valeur trop petite pour ces 6 décimales (1,2·10⁻⁷ s'affichait « 0 ») ou trop grande passe
  // en écriture scientifique (formaterScientifique).
  function formaterNombre(x, decimales, enMaths) {
    var sansDecimales = decimales === undefined || decimales === null;
    if (sansDecimales && enScientifique(x)) return formaterScientifique(x, enMaths);
    var s = sansDecimales
      ? String(nettoyer(x, 6))
      : arrondiFixe(x, decimales);
    var signe = '';
    // Hors maths : vrai signe moins (U+2212), pas le trait d'union ; KaTeX le fait de lui-même.
    if (s.charAt(0) === '-') { signe = enMaths ? '-' : '−'; s = s.slice(1); }
    if (/^0(\.0+)?$/.test(s)) signe = '';
    var parties = s.split('.');
    var entier = grouperMilliers(parties[0], enMaths ? '\\,' : ' ');
    var virgule = enMaths ? '{,}' : ',';
    return signe + entier + (parties[1] !== undefined ? virgule + parties[1] : '');
  }

  // Écriture scientifique (2026-12-15) : sous 0,0001 en valeur absolue, 6 décimales ne gardent
  // qu'un ou deux chiffres significatifs (voire aucun) ; au-delà de 10²¹, JavaScript écrirait
  // « 1e+21 ». Une valeur nulle ou non finie garde l'écriture ordinaire.
  var SEUIL_SCIENTIFIQUE = 1e-4;
  var EXPOSANTS = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  function enScientifique(x) {
    if (typeof x !== 'number' || !isFinite(x) || x === 0) return false;
    return Math.abs(x) < SEUIL_SCIENTIFIQUE || String(nettoyer(x, 6)).indexOf('e') !== -1;
  }

  // Mantisse à 6 chiffres significatifs au plus, virgule française. Le contexte d'affichage décide
  // de l'écriture : dans les maths (KaTeX) « 1{,}2 \times 10^{-7} » ; dans le texte de l'énoncé ou
  // d'un corrigé (HTML, sans KaTeX) « 1,2 × 10⁻⁷ », exposant en chiffres supérieurs Unicode.
  function formaterScientifique(x, enMaths) {
    var parties = x.toExponential(5).split('e');
    var mantisse = formaterNombre(Number(parties[0]), undefined, enMaths);
    var exposant = String(parseInt(parties[1], 10));
    if (enMaths) return mantisse + ' \\times 10^{' + exposant + '}';
    return mantisse + ' × 10' + exposant.replace(/[-0-9]/g, function (c) { return EXPOSANTS[c]; });
  }

  // Générateur pseudo-aléatoire à graine (mulberry32) — pour des tests reproductibles.
  function rngGraine(graine) {
    var a = graine >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function entierAleatoire(rng, n) { return Math.min(n - 1, Math.floor(rng() * n)); }

  // ── Paramètres ─────────────────────────────────────────────────────────────
  function typeParametre(p) {
    if (p && Array.isArray(p.lignes)) return 'ligne';
    if (p && Array.isArray(p.valeurs)) return 'liste';
    return 'plage';
  }

  function nbValeursPlage(p) { return Math.round((p.max - p.min) / p.pas) + 1; }

  function valeurPlage(p, k) {
    var d = Math.max(nbDecimales(p.min), nbDecimales(p.pas));
    return nettoyer(p.min + k * p.pas, d);
  }

  function nbValeurs(p) {
    var t = typeParametre(p);
    if (t === 'ligne') return p.lignes.length;
    if (t === 'liste') return p.valeurs.length;
    return nbValeursPlage(p);
  }

  // Applique le choix n° k du paramètre p dans l'objet valeurs.
  function appliquerChoix(p, k, valeurs) {
    var t = typeParametre(p);
    if (t === 'ligne') {
      p.colonnes.forEach(function (c, j) { valeurs[c.nom] = p.lignes[k][j]; });
    } else if (t === 'liste') {
      valeurs[p.nom] = p.valeurs[k];
    } else {
      valeurs[p.nom] = valeurPlage(p, k);
    }
  }

  function nombreVariantes(ex) {
    return (ex.parametres || []).reduce(function (acc, p) { return acc * nbValeurs(p); }, 1);
  }

  // Table nom → { decimales, numerique } de toutes les variables (paramètres, colonnes, données).
  function definitionsVariables(ex) {
    var defs = {};
    (ex.parametres || []).forEach(function (p) {
      if (typeParametre(p) === 'ligne') {
        (p.colonnes || []).forEach(function (c, j) {
          var numerique = (p.lignes || []).every(function (l) { return typeof l[j] === 'number'; });
          defs[c.nom] = { decimales: c.decimales, numerique: numerique, unite: c.unite };
        });
      } else if (typeParametre(p) === 'liste') {
        defs[p.nom] = {
          decimales: p.decimales, unite: p.unite,
          numerique: p.valeurs.every(function (v) { return typeof v === 'number'; })
        };
      } else {
        defs[p.nom] = { decimales: p.decimales, numerique: true, unite: p.unite };
      }
    });
    (ex.donnees_calculees || []).forEach(function (d) {
      defs[d.nom] = { decimales: d.decimales, numerique: true, unite: d.unite, calculee: true };
    });
    return defs;
  }

  // ── Expressions ─────────────────────────────────────────────────────────────
  // Renvoie la liste des problèmes d'une expression, compte tenu des variables numériques connues.
  function verifierExpression(calc, expr, connues) {
    var noeud;
    try { noeud = calc.parse(String(expr)); } catch (e) { return ['syntaxe invalide (' + e.message + ')']; }
    var problemes = [];
    noeud.traverse(function (n, chemin, parent) {
      if (NOEUDS_AUTORISES.indexOf(n.type) === -1) {
        problemes.push('construction non autorisée (' + n.type + ')');
      } else if (n.type === 'ConstantNode' && typeof n.value !== 'number') {
        problemes.push('seuls les nombres sont autorisés comme constantes');
      } else if (n.type === 'FunctionNode' && (!n.fn || n.fn.type !== 'SymbolNode')) {
        problemes.push('appel de fonction non autorisé');
      } else if (n.type === 'SymbolNode') {
        var estFonction = parent && parent.type === 'FunctionNode' && chemin === 'fn';
        if (estFonction) {
          if (FONCTIONS.indexOf(n.name) === -1) problemes.push('fonction non autorisée : ' + n.name);
        } else if (CONSTANTES.indexOf(n.name) === -1 && !connues[n.name]) {
          problemes.push('variable inconnue ou non numérique : ' + n.name);
        }
      }
    });
    return problemes;
  }

  function evaluer(calc, expr, scope) {
    var r = calc.parse(String(expr)).compile().evaluate(scope);
    if (typeof r !== 'number') throw new Error("le résultat n'est pas un nombre");
    return r;
  }

  // ── Rendu des gabarits ─────────────────────────────────────────────────────
  // Remplace {{nom}} par la valeur formatée selon le contexte : dans $…$ ou $$…$$ → notation
  // KaTeX ({,}) ; hors maths → virgule simple (sinon « {,} » s'afficherait tel quel).
  function rendreGabarit(gabarit, valeurs, defs) {
    var s = String(gabarit || '');
    var sortie = '';
    var enMaths = false;
    var i = 0;
    while (i < s.length) {
      var c = s.charAt(i);
      if (c === '\\' && s.charAt(i + 1) === '$') { sortie += '\\$'; i += 2; continue; }
      if (c === '$') {
        var double = s.charAt(i + 1) === '$';
        sortie += double ? '$$' : '$';
        i += double ? 2 : 1;
        enMaths = !enMaths;
        continue;
      }
      if (c === '{' && s.charAt(i + 1) === '{') {
        PLACEHOLDER_RE.lastIndex = i;
        var m = PLACEHOLDER_RE.exec(s);
        if (m && m.index === i) {
          sortie += valeurAffichee(m[1], valeurs, defs, enMaths);
          i += m[0].length;
          continue;
        }
      }
      sortie += c;
      i++;
    }
    return sortie;
  }

  function valeurAffichee(nom, valeurs, defs, enMaths) {
    var v = valeurs[nom];
    if (typeof v === 'number') return formaterNombre(v, defs[nom] ? defs[nom].decimales : undefined, enMaths);
    return v === undefined ? '{{' + nom + '}}' : String(v);
  }

  function placeholders(texte) {
    var noms = [];
    String(texte || '').replace(PLACEHOLDER_RE, function (_, nom) { noms.push(nom); return _; });
    return noms;
  }

  // ── Calcul d'une variante ──────────────────────────────────────────────────
  function calculerDonnees(ex, calc, valeurs) {
    var scope = {};
    Object.keys(valeurs).forEach(function (k) { if (typeof valeurs[k] === 'number') scope[k] = valeurs[k]; });
    var donnees = {};
    (ex.donnees_calculees || []).forEach(function (d) {
      var r = evaluer(calc, d.expression, scope);
      if (!isFinite(r)) throw new Error('la donnée ' + d.nom + " n'est pas un nombre fini");
      scope[d.nom] = r;
      donnees[d.nom] = r;
    });
    return donnees;
  }

  function construireVariante(ex, calc, valeurs) {
    var defs = definitionsVariables(ex);
    var donnees = calculerDonnees(ex, calc, valeurs);
    var tout = {};
    Object.keys(valeurs).forEach(function (k) { tout[k] = valeurs[k]; });
    Object.keys(donnees).forEach(function (k) { tout[k] = donnees[k]; });
    var corr = ex.corrige || {};
    var type = typeExercice(ex);
    var etapes = (corr.etapes || []).map(function (e) { return rendreGabarit(e, tout, defs); });
    var corrige;
    if (type === 'redige') {
      // Pas de résultat numérique : la correction porte sur les éléments attendus.
      corrige = { resultat: null, valeur: null, valeur_affichee: '', unite: '', etapes: etapes };
    } else {
      var nomRes = corr.resultat;
      var valeurRes = tout[nomRes];
      corrige = {
        resultat: nomRes,
        valeur: valeurRes,
        valeur_affichee: typeof valeurRes === 'number'
          ? formaterNombre(valeurRes, defs[nomRes] ? defs[nomRes].decimales : undefined, false)
          : String(valeurRes),
        unite: corr.unite || (defs[nomRes] && defs[nomRes].unite) || '',
        etapes: etapes
      };
    }
    if (type !== 'chiffre') {
      corrige.elements = (corr.elements || []).map(function (el) {
        return { id: el.id, label: el.label, points: el.points, attendu: rendreGabarit(el.attendu, tout, defs) };
      });
      if (typeof corr.reponse_modele === 'string' && corr.reponse_modele) corrige.reponse_modele = rendreGabarit(corr.reponse_modele, tout, defs);
    }
    return {
      type: type,
      valeurs: valeurs,
      donnees: donnees,
      enonce: rendreGabarit(ex.enonce_modele, tout, defs),
      corrige: corrige,
      bareme: ex.format_reponse === 'unique' ? baremeUnique(ex, corrige) : baremeDe(ex, corrige.elements)
    };
  }

  // Critères de notation d'un exercice, dans l'ordre d'affichage : les blocs de réponse notés,
  // puis les éléments attendus (nature « element », avec le texte attendu). Pour un exercice
  // chiffré, tous les blocs sont des critères (comportement d'origine). elements : éléments déjà
  // instanciés (valeurs remplacées) ; à défaut, ceux du gabarit.
  function baremeDe(ex, elements) {
    var type = typeExercice(ex);
    var criteres = [];
    (ex.blocs_reponse || []).forEach(function (b) {
      if (type === 'chiffre' || b.points > 0) criteres.push({ id: b.id, label: b.label, points: b.points });
    });
    if (type !== 'chiffre') {
      (elements || (ex.corrige && ex.corrige.elements) || []).forEach(function (el) {
        criteres.push({ id: el.id, label: el.label, points: el.points, nature: 'element', attendu: el.attendu });
      });
    }
    return criteres;
  }

  function tirerValeurs(ex, rng) {
    var valeurs = {};
    (ex.parametres || []).forEach(function (p) { appliquerChoix(p, entierAleatoire(rng, nbValeurs(p)), valeurs); });
    return valeurs;
  }

  // Tire une variante. opts.rng : fonction [0,1) (Math.random par défaut ; crypto côté serveur).
  // Une combinaison incalculable (division par zéro sur une combinaison rare que valider() n'a pas
  // essayée) ne fait pas échouer le tirage : de nouvelles valeurs sont tirées, ESSAIS_INSTANCIATION
  // fois au plus (opts.essais), avant de renvoyer l'erreur.
  var ESSAIS_INSTANCIATION = 10;
  function instancier(ex, calc, opts) {
    var rng = (opts && opts.rng) || Math.random;
    var essais = (opts && opts.essais) || ESSAIS_INSTANCIATION;
    var derniere = null;
    for (var i = 0; i < essais; i++) {
      try { return construireVariante(ex, calc, tirerValeurs(ex, rng)); } catch (e) { derniere = e; }
    }
    throw new Error('aucune variante calculable en ' + essais + ' tirage' + (essais > 1 ? 's' : '') + ' (' + (derniere && derniere.message) + ')');
  }

  // Jusqu'à n variantes aux valeurs toutes différentes (moins si l'exercice en offre moins).
  function variantesDistinctes(ex, calc, n, opts) {
    var rng = (opts && opts.rng) || Math.random;
    var possibles = nombreVariantes(ex);
    var cible = Math.min(n, possibles);
    var vues = {};
    var variantes = [];
    for (var essai = 0; variantes.length < cible && essai < n * 50; essai++) {
      var valeurs = tirerValeurs(ex, rng);
      var cle = JSON.stringify(valeurs);
      if (vues[cle]) continue;
      vues[cle] = true;
      variantes.push(construireVariante(ex, calc, valeurs));
    }
    return { variantes: variantes, possibles: possibles };
  }

  // ── Équilibre des difficultés du tirage (2026-12-15) ───────────────────────
  // Une session qui pioche dans plus d'exercices qu'il n'en faut par étudiant donnait à l'un trois
  // exercices faciles, à son voisin trois difficiles. Toute la classe reçoit désormais le même
  // profil de difficultés, quand la banque de la session le permet. Sans difficulté : niveau 1
  // (même lecture que le formulaire de création, js/devoir/devoirSessions.js).
  function difficulteDe(ex) {
    var d = ex && ex.difficulte;
    return typeof d === 'number' && d % 1 === 0 && d >= 1 && d <= 5 ? d : 1;
  }

  // Profil commun : n difficultés prises à intervalles réguliers dans la liste triée des exercices
  // de la session (le milieu de chaque tranche). Chaque difficulté y figure au plus autant de fois
  // que la banque a d'exercices de ce niveau : le profil est toujours réalisable sans exclusion.
  function profilDifficultes(exercices, n) {
    var t = (exercices || []).map(difficulteDe).sort(function (a, b) { return a - b; });
    if (!(n > 0)) return [];
    if (t.length <= n) return t;
    var profil = [];
    for (var i = 0; i < n; i++) profil.push(t[Math.floor((i + 0.5) * t.length / n)]);
    return profil;
  }

  // candidats : dans l'ordre de priorité (jamais faits d'abord, déjà mélangés par l'appelant). Un
  // exercice par difficulté du profil, le premier de ce niveau dans l'ordre ; une difficulté qui
  // manque (exercice écarté après un échec de tirage, exercice désactivé) est prise au plus près.
  function choisirSelonProfil(candidats, profil) {
    var restants = (candidats || []).slice();
    var choisis = [];
    var manquants = [];
    (profil || []).forEach(function (d) {
      var k = restants.findIndex(function (ex) { return difficulteDe(ex) === d; });
      if (k === -1) manquants.push(d);
      else choisis.push(restants.splice(k, 1)[0]);
    });
    manquants.forEach(function (d) {
      if (!restants.length) return;
      var meilleur = 0;
      restants.forEach(function (ex, k) {
        if (Math.abs(difficulteDe(ex) - d) < Math.abs(difficulteDe(restants[meilleur]) - d)) meilleur = k;
      });
      choisis.push(restants.splice(meilleur, 1)[0]);
    });
    return choisis;
  }

  // Combinaisons à contrôler : toutes si l'exercice en a peu ; sinon les extrêmes, un échantillon,
  // puis les bornes de chaque paramètre (2026-12-15) : une division par zéro se cache souvent à la
  // borne d'un seul paramètre (température intérieure = extérieure…), que l'échantillon manque.
  var COINS_MAX_PARAMETRES = 10;   // 2^10 = 1 024 associations min/max au plus
  var BORNES_PAR_PARAMETRE = 20;   // par paramètre : 10 fois au minimum, 10 fois au maximum
  function combinaisonsAControler(ex) {
    var params = ex.parametres || [];
    var tailles = params.map(nbValeurs);
    var combos = [];
    if (nombreVariantes(ex) <= MAX_ENUMERATION) {
      (function rec(i, choix) {
        if (i === params.length) { combos.push(choix.slice()); return; }
        for (var k = 0; k < tailles[i]; k++) { choix[i] = k; rec(i + 1, choix); }
      })(0, []);
    } else {
      combos.push(tailles.map(function () { return 0; }));
      combos.push(tailles.map(function (t) { return t - 1; }));
      var rng = rngGraine(1);
      for (var s = 0; s < 500; s++) combos.push(tailles.map(function (t) { return entierAleatoire(rng, t); }));
      // Coins : chaque paramètre à son minimum ou à son maximum, toutes les associations.
      if (params.length <= COINS_MAX_PARAMETRES) {
        for (var masque = 0; masque < (1 << params.length); masque++) {
          combos.push(tailles.map(function (t, i) { return (masque >> i) & 1 ? t - 1 : 0; }));
        }
      }
      // Bornes d'un paramètre, les autres tirés au hasard (graine fixe : validation reproductible).
      var rngBornes = rngGraine(2);
      tailles.forEach(function (t, i) {
        for (var b = 0; b < BORNES_PAR_PARAMETRE; b++) {
          var choix = tailles.map(function (u) { return entierAleatoire(rngBornes, u); });
          choix[i] = b % 2 ? t - 1 : 0;
          combos.push(choix);
        }
      });
    }
    return combos.map(function (choix) {
      var valeurs = {};
      params.forEach(function (p, i) { appliquerChoix(p, choix[i], valeurs); });
      return valeurs;
    });
  }

  function decrireValeurs(valeurs) {
    return Object.keys(valeurs).map(function (k) { return k + ' = ' + valeurs[k]; }).join(', ');
  }

  // ex.origine = { source, exercice, valeurs: { nom: valeur d'origine }, resultat, tolerance? }
  // tolerance : écart relatif admis (1 % par défaut : le corrigé d'origine arrondit ses calculs
  // intermédiaires). Renvoie { erreurs, avertissements, obtenu }.
  function verifierOrigine(ex, calc) {
    var o = ex.origine;
    var res = { erreurs: [], avertissements: [], obtenu: null };
    if (typeExercice(ex) === 'redige') {
      // Question rédigée : rien à recalculer. L'origine sert à retrouver le corrigé qui fait foi.
      if (!o || typeof o !== 'object' || typeof o.source !== 'string' || !o.source || typeof o.exercice !== 'string' || !o.exercice) {
        res.erreurs.push('origine : objet { source, exercice } attendu (le corrigé d\'origine fait foi).');
      }
      return res;
    }
    if (!o || typeof o !== 'object' || !o.valeurs || typeof o.valeurs !== 'object') {
      res.erreurs.push('origine : objet { source, exercice, valeurs, resultat } attendu.');
      return res;
    }
    if (typeof o.resultat !== 'number' || !isFinite(o.resultat)) {
      res.erreurs.push('origine.resultat : résultat numérique du corrigé d\'origine attendu.');
      return res;
    }
    var defs = definitionsVariables(ex);
    var manquantes = Object.keys(defs).filter(function (k) { return !defs[k].calculee && o.valeurs[k] === undefined; });
    if (manquantes.length) {
      res.erreurs.push('origine.valeurs : il manque ' + manquantes.join(', ') + '.');
      return res;
    }
    (ex.parametres || []).forEach(function (p) {
      if (typeParametre(p) !== 'plage') return;
      var v = o.valeurs[p.nom];
      if (typeof v === 'number' && (v < p.min || v > p.max)) {
        res.avertissements.push('La valeur d\'origine ' + p.nom + ' = ' + v + ' sort de la plage tirée [' + p.min + ' ; ' + p.max + '].');
      }
    });
    var tout;
    try {
      tout = calculerDonnees(ex, calc, o.valeurs);
    } catch (e) {
      res.erreurs.push('Garde-fou : calcul impossible avec les valeurs d\'origine (' + e.message + ').');
      return res;
    }
    var nomRes = ex.corrige && ex.corrige.resultat;
    var obtenu = tout[nomRes] !== undefined ? tout[nomRes] : o.valeurs[nomRes];
    res.obtenu = obtenu;
    var tol = typeof o.tolerance === 'number' ? o.tolerance : 0.01;
    var ecart = Math.abs(obtenu - o.resultat) / Math.max(Math.abs(o.resultat), 1e-12);
    if (!(ecart <= tol)) {
      res.erreurs.push('Garde-fou : avec les valeurs d\'origine, la formule donne ' + nomRes + ' = ' + nettoyer(obtenu, 6) +
        ' alors que le corrigé d\'origine donne ' + o.resultat + ' (écart ' + (ecart * 100).toFixed(1) + ' %, toléré ' + (tol * 100) + ' %).');
    }
    return res;
  }

  // ── Validation ───────────────────────────────────────────────────────────────
  function valider(ex, calc) {
    var erreurs = [];
    var avert = [];
    if (!ex || typeof ex !== 'object' || Array.isArray(ex)) return { erreurs: ["L'exercice doit être un objet JSON."], avertissements: [] };
    if (estDossier(ex)) return validerDossier(ex, calc);

    if (typeof ex.id !== 'string' || !ID_RE.test(ex.id)) {
      erreurs.push('id : 3 à 80 caractères, minuscules, chiffres et tirets (ex. « bilan-thermique-salle »).');
    }
    if (typeof ex.titre !== 'string' || !ex.titre.trim()) erreurs.push('titre : obligatoire.');
    if (!chapitreDe(ex.chapitre)) {
      erreurs.push('chapitre : obligatoire, parmi ' + CHAPITRES.map(function (c) { return c.id; }).join(', ') +
        '. Les devoirs ne portent que sur les chapitres que vous enseignez (dossier cours/Dylan).');
    }
    if (ex.tags !== undefined && (!Array.isArray(ex.tags) || ex.tags.some(function (t) { return typeof t !== 'string'; }))) {
      erreurs.push('tags : liste de textes.');
    }
    if (ex.difficulte !== undefined && !(Number.isInteger(ex.difficulte) && ex.difficulte >= 1 && ex.difficulte <= 5)) {
      erreurs.push('difficulte : entier de 1 à 5.');
    }
    if (ex.type !== undefined && TYPES.indexOf(ex.type) === -1) {
      erreurs.push('type : parmi ' + TYPES.join(', ') + ' (absent = chiffre).');
    }
    var type = typeExercice(ex);
    // Question de cours (2026-12-12) : une explication seule, tirée dans l'onglet « Questions de
    // cours » d'une évaluation avec deux autres ; jamais proposée comme exercice.
    if (ex.categorie !== undefined && ex.categorie !== CATEGORIE_COURS) erreurs.push('categorie : « ' + CATEGORIE_COURS + ' » ou absente.');
    if (estQuestionCours(ex)) {
      if (type !== 'redige') erreurs.push('Question de cours : type « redige » obligatoire (une explication, sans calcul).');
      if (Array.isArray(ex.parametres) && ex.parametres.length) erreurs.push('Question de cours : aucun paramètre (la question est la même pour tous ; seul le tirage des questions change).');
      if (Array.isArray(ex.blocs_reponse) && ex.blocs_reponse.length !== 1) erreurs.push('Question de cours : un seul bloc de réponse (long).');
      if (Array.isArray(ex.medias) && ex.medias.length) erreurs.push('Question de cours : aucun média (l\'onglet réunit trois questions).');
    }

    // Paramètres
    var noms = {};
    function declarer(nom, ou) {
      if (typeof nom !== 'string' || !NOM_RE.test(nom)) { erreurs.push(ou + ' : nom invalide « ' + nom + ' » (lettres, chiffres, _).'); return; }
      if (FONCTIONS.indexOf(nom) !== -1 || CONSTANTES.indexOf(nom) !== -1) { erreurs.push(ou + ' : « ' + nom + ' » est réservé (fonction ou constante).'); return; }
      if (noms[nom]) { erreurs.push(ou + ' : « ' + nom + ' » est déclaré deux fois.'); return; }
      noms[nom] = true;
    }
    if (!Array.isArray(ex.parametres)) {
      erreurs.push('parametres : liste obligatoire (éventuellement vide).');
    } else {
      ex.parametres.forEach(function (p, i) {
        var ou = 'parametres[' + i + ']';
        if (!p || typeof p !== 'object') { erreurs.push(ou + ' : objet attendu.'); return; }
        var t = typeParametre(p);
        if (t === 'ligne') {
          if (!Array.isArray(p.colonnes) || !p.colonnes.length) { erreurs.push(ou + ' : colonnes obligatoires.'); return; }
          p.colonnes.forEach(function (c) { declarer(c && c.nom, ou + '.colonnes'); });
          if (!p.lignes.length) erreurs.push(ou + ' : au moins une ligne.');
          p.lignes.forEach(function (l, j) {
            if (!Array.isArray(l) || l.length !== p.colonnes.length) erreurs.push(ou + '.lignes[' + j + '] : ' + p.colonnes.length + ' valeur(s) attendue(s).');
          });
        } else if (t === 'liste') {
          declarer(p.nom, ou);
          if (!p.valeurs.length) erreurs.push(ou + ' : au moins une valeur.');
          if (p.valeurs.some(function (v) { return typeof v !== 'number' && typeof v !== 'string'; })) erreurs.push(ou + ' : valeurs numériques ou textes uniquement.');
        } else {
          declarer(p.nom, ou);
          var ok = [p.min, p.max, p.pas].every(function (x) { return typeof x === 'number' && isFinite(x); });
          if (!ok) { erreurs.push(ou + ' : min, max et pas doivent être des nombres (ou utiliser « valeurs »).'); return; }
          if (p.pas <= 0) { erreurs.push(ou + ' : le pas doit être positif.'); return; }
          if (p.max < p.min) { erreurs.push(ou + ' : max inférieur à min.'); return; }
          var n = (p.max - p.min) / p.pas;
          if (Math.abs(n - Math.round(n)) > 1e-9) erreurs.push(ou + ' : (max − min) doit être un multiple du pas.');
          else if (n + 1 > 100000) erreurs.push(ou + ' : plus de 100 000 valeurs possibles, augmenter le pas.');
        }
        if (p.decimales !== undefined && !(Number.isInteger(p.decimales) && p.decimales >= 0 && p.decimales <= 10)) {
          erreurs.push(ou + ' : decimales entre 0 et 10.');
        }
      });
    }

    // Données calculées (dans l'ordre : une donnée peut utiliser les précédentes)
    var defs = erreurs.length ? null : definitionsVariables(ex);
    var numeriques = {};
    if (defs) Object.keys(defs).forEach(function (k) { if (defs[k].numerique && !defs[k].calculee) numeriques[k] = true; });
    if (ex.donnees_calculees !== undefined && !Array.isArray(ex.donnees_calculees)) {
      erreurs.push('donnees_calculees : liste attendue.');
    } else {
      (ex.donnees_calculees || []).forEach(function (d, i) {
        var ou = 'donnees_calculees[' + i + ']';
        if (!d || typeof d !== 'object') { erreurs.push(ou + ' : objet attendu.'); return; }
        declarer(d.nom, ou);
        if (typeof d.expression !== 'string' || !d.expression.trim()) { erreurs.push(ou + ' : expression obligatoire.'); return; }
        if (calc) {
          verifierExpression(calc, d.expression, numeriques).forEach(function (pb) { erreurs.push(ou + ' (' + d.nom + ') : ' + pb + '.'); });
        }
        numeriques[d.nom] = true;
      });
    }

    // Gabarits
    // Un caractère de contrôle trahit une barre oblique perdue à l'écriture du JSON : « \times »
    // ou « \text » devenus tabulation, « \frac » saut de page, « \nu » retour à la ligne…
    var CONTROLE_RE = /[\u0000-\u001f]/;
    var elementsBruts = (ex.corrige && Array.isArray(ex.corrige.elements)) ? ex.corrige.elements : [];
    [['enonce_modele', ex.enonce_modele], ['corrige.reponse_modele', ex.corrige && ex.corrige.reponse_modele]]
      .concat(((ex.corrige && Array.isArray(ex.corrige.etapes) && ex.corrige.etapes) || []).map(function (t, i) { return ['corrige.etapes[' + i + ']', t]; }))
      .concat(elementsBruts.map(function (el, i) { return ['corrige.elements[' + i + '].attendu', el && el.attendu]; }))
      .forEach(function (paire) {
        if (typeof paire[1] === 'string' && CONTROLE_RE.test(paire[1])) {
          erreurs.push(paire[0] + ' : caractère de contrôle (tabulation, retour à la ligne…) : une commande LaTeX a sans doute perdu sa barre oblique (\\times, \\text, \\frac…).');
        }
      });
    var toutesVariables = defs ? defs : {};
    if (typeof ex.enonce_modele === 'string') {
      placeholders(ex.enonce_modele).forEach(function (nom) {
        if (!toutesVariables[nom]) erreurs.push('enonce_modele : {{' + nom + '}} ne correspond à aucune variable.');
      });
    }
    var corr = ex.corrige;
    if (!corr || typeof corr !== 'object') {
      erreurs.push('corrige : objet obligatoire ({ resultat, unite, etapes } ; { elements } pour une question rédigée).');
    } else {
      if (type === 'redige') {
        if (corr.resultat !== undefined && corr.resultat !== null) erreurs.push('corrige.resultat : une question rédigée n\'a pas de résultat numérique (utiliser le type « mixte » pour un calcul suivi d\'une rédaction).');
      } else if (!toutesVariables[corr.resultat] || !toutesVariables[corr.resultat].numerique) {
        erreurs.push('corrige.resultat : « ' + corr.resultat + ' » doit être une variable numérique déclarée.');
      }
      if (corr.etapes !== undefined && !Array.isArray(corr.etapes)) erreurs.push('corrige.etapes : liste attendue.');
      (Array.isArray(corr.etapes) ? corr.etapes : []).forEach(function (e, i) {
        placeholders(e).forEach(function (nom) {
          if (!toutesVariables[nom]) erreurs.push('corrige.etapes[' + i + '] : {{' + nom + '}} ne correspond à aucune variable.');
        });
      });
      // Éléments de réponse attendus (questions rédigées et mixtes) : un critère noté par élément.
      if (type === 'chiffre') {
        if (corr.elements !== undefined) erreurs.push('corrige.elements : réservé aux types « redige » et « mixte » (ajouter le champ type).');
      } else if (!Array.isArray(corr.elements) || !corr.elements.length) {
        erreurs.push('corrige.elements : au moins un élément de réponse attendu ({ id, label, attendu, points }).');
      } else {
        var idsEl = {};
        corr.elements.forEach(function (el, i) {
          var ou = 'corrige.elements[' + i + ']';
          if (!el || typeof el !== 'object') { erreurs.push(ou + ' : objet attendu.'); return; }
          if (typeof el.id !== 'string' || !NOM_RE.test(el.id)) erreurs.push(ou + ' : id invalide.');
          else if (idsEl[el.id]) erreurs.push(ou + ' : id « ' + el.id + ' » en double.');
          else idsEl[el.id] = true;
          if (typeof el.label !== 'string' || !el.label.trim()) erreurs.push(ou + ' : label obligatoire (intitulé court de l\'élément).');
          if (typeof el.attendu !== 'string' || !el.attendu.trim()) erreurs.push(ou + ' : attendu obligatoire (ce que la copie doit dire, repris du corrigé).');
          if (typeof el.points !== 'number' || !(el.points > 0)) erreurs.push(ou + ' : points strictement positifs.');
          placeholders(el.attendu).forEach(function (nom) {
            if (!toutesVariables[nom]) erreurs.push(ou + ' : {{' + nom + '}} ne correspond à aucune variable.');
          });
        });
        if (corr.reponse_modele !== undefined && typeof corr.reponse_modele !== 'string') erreurs.push('corrige.reponse_modele : texte attendu.');
        placeholders(corr.reponse_modele).forEach(function (nom) {
          if (!toutesVariables[nom]) erreurs.push('corrige.reponse_modele : {{' + nom + '}} ne correspond à aucune variable.');
        });
      }
    }

    // Blocs de réponse et barème
    if (!Array.isArray(ex.blocs_reponse) || !ex.blocs_reponse.length) {
      erreurs.push('blocs_reponse : au moins un bloc.');
    } else {
      var ids = {};
      var total = 0;
      ex.blocs_reponse.forEach(function (b, i) {
        var ou = 'blocs_reponse[' + i + ']';
        if (!b || typeof b.id !== 'string' || !NOM_RE.test(b.id)) erreurs.push(ou + ' : id invalide.');
        else if (ids[b.id]) erreurs.push(ou + ' : id « ' + b.id + ' » en double.');
        else ids[b.id] = true;
        if (!b || typeof b.label !== 'string' || !b.label.trim()) erreurs.push(ou + ' : label obligatoire.');
        if (!b || typeof b.points !== 'number' || b.points < 0) erreurs.push(ou + ' : points positifs ou nuls.');
        else total += b.points;
        if (b && b.long !== undefined && typeof b.long !== 'boolean') erreurs.push(ou + ' : long doit être true ou false.');
      });
      if (type === 'chiffre') {
        if (ex.blocs_reponse.length < 3 || ex.blocs_reponse.length > 4) avert.push('Le cahier des charges prévoit 3 à 4 blocs de réponse (ici ' + ex.blocs_reponse.length + ').');
      } else {
        // Les critères portent des identifiants uniques : un élément ne reprend pas l'id d'un bloc.
        elementsBruts.forEach(function (el) {
          if (el && ids[el.id]) erreurs.push('corrige.elements : l\'id « ' + el.id + ' » est déjà celui d\'un bloc de réponse.');
          if (el && typeof el.points === 'number') total += el.points;
        });
        if (!ex.blocs_reponse.some(function (b) { return b && b.long === true; })) avert.push('Aucun bloc de réponse « long » : prévoir un bloc de rédaction (long: true).');
        if (type === 'redige' && ex.blocs_reponse.some(function (b) { return b && b.points > 0; })) avert.push('Question rédigée : les points se portent sur les éléments attendus, pas sur les blocs.');
        if (type === 'mixte' && !ex.blocs_reponse.some(function (b) { return b && b.points > 0; })) avert.push('Exercice mixte : aucun bloc de calcul noté.');
      }
      if (Math.abs(total - 100) > 1e-9) avert.push('Le barème totalise ' + total + ' points au lieu de 100.');
    }

    if (ex.medias !== undefined) {
      if (!Array.isArray(ex.medias)) erreurs.push('medias : liste attendue.');
      else ex.medias.forEach(function (m, i) {
        if (!m || TYPES_MEDIA.indexOf(m.type) === -1) erreurs.push('medias[' + i + '] : type parmi ' + TYPES_MEDIA.join(', ') + '.');
        if (!m || typeof m.ref !== 'string' || !m.ref) erreurs.push('medias[' + i + '] : ref obligatoire.');
      });
    }

    // Calcul effectif sur les combinaisons possibles (division par zéro, racine d'un négatif…)
    if (!erreurs.length && calc) {
      var combos = combinaisonsAControler(ex);
      for (var c = 0; c < combos.length; c++) {
        try {
          calculerDonnees(ex, calc, combos[c]);
        } catch (e) {
          erreurs.push('Calcul impossible pour ' + decrireValeurs(combos[c]) + ' : ' + e.message + '.');
          break;
        }
      }
      var possibles = nombreVariantes(ex);
      if (possibles < 6 && type !== 'redige') avert.push('Seulement ' + possibles + ' variante(s) possible(s) : élargir les plages pour limiter les copies identiques.');
    }

    // Garde-fou d'import : avec les valeurs de l'énoncé d'origine, la formule paramétrée doit
    // retrouver le résultat du corrigé d'origine (détecte une formule mal transcrite).
    if (!erreurs.length && calc && ex.origine !== undefined) {
      var g = verifierOrigine(ex, calc);
      g.erreurs.forEach(function (m) { erreurs.push(m); });
      g.avertissements.forEach(function (m) { avert.push(m); });
    }

    return { erreurs: erreurs, avertissements: avert };
  }

  // Barème par défaut, « démarche du technicien » (décision de Dylan, 2026-11-27) : la formule
  // littérale écrite avec ses unités pèse le plus, les unités comptent beaucoup, le résultat seul
  // compte peu. Avant : méthode 40, calcul 30, résultat 20, unité 10. Un exercice où le résultat
  // est la question (lecture de diagramme) garde son propre barème dans son lot.
  var PARTS_DEMARCHE = { methode: 0.40, calcul: 0.20, resultat: 0.15 };   // unités : le reste (0,25)
  var LIBELLES_BLOCS = {
    methode: 'Formule littérale, avec les unités', calcul: 'Application numérique',
    resultat: 'Résultat', unite: 'Unité du résultat'
  };
  function blocsDemarche(total) {
    var m = Math.round(total * PARTS_DEMARCHE.methode), c = Math.round(total * PARTS_DEMARCHE.calcul), r = Math.round(total * PARTS_DEMARCHE.resultat);
    return [
      { id: 'methode', label: LIBELLES_BLOCS.methode, points: m },
      { id: 'calcul', label: LIBELLES_BLOCS.calcul, points: c },
      { id: 'resultat', label: LIBELLES_BLOCS.resultat, points: r },
      { id: 'unite', label: LIBELLES_BLOCS.unite, points: total - m - c - r }
    ];
  }
  function blocsParDefaut() { return blocsDemarche(100); }

  // Question rédigée : un seul bloc long, non noté (les points sont sur les éléments attendus).
  function blocsRedige(label) {
    return [{ id: 'redaction', label: label || 'Votre réponse rédigée', points: 0, long: true }];
  }

  // Exercice mixte : les quatre blocs de calcul se partagent (100 − pointsElements) points dans
  // les proportions du barème par défaut (40/20/15/25), suivis d'un bloc long pour la question rédigée.
  function blocsMixte(pointsElements, label) {
    return blocsDemarche(100 - pointsElements).concat([
      { id: 'redaction', label: label || 'Conclusion rédigée', points: 0, long: true }
    ]);
  }

  // ── Bloc réponse unique (décision de Dylan, 2026-12-04) ────────────────────
  // L'étudiant rédige son calcul dans un seul bloc « Votre réponse », texte et équations mêlés ;
  // le barème garde des critères distincts, tous lus dans ce bloc (nature « element ») :
  // formule 40, application numérique 20, résultat 15, unités 25 (le reste).
  // 2026-12-10 (Dylan) : analyse critique retirée du barème (ses 10 points reviennent aux unités,
  // comme dans la banque), et un oubli d'unité ne coûte qu'une fois : la formule est jugée sans
  // les unités, « unite » juge celles des grandeurs et celle du résultat.
  // Conversion faite au tirage, pour les évaluations créées depuis (session.format_reponse) : la
  // banque garde ses quatre blocs, et un exercice qui a son propre barème (lecture de diagramme)
  // n'est pas converti.
  // 2026-12-16 (Dylan) : critère « Choix des données » ajouté en tête : l'étudiant surligne dans
  // l'énoncé les données utiles au calcul, l'IA juge ce choix sur les passages surlignés.
  // Données 10, formule littérale 35, application numérique 15, résultat 15, unités 25 (le reste).
  // Seulement pour les exercices tirés depuis (le barème est figé dans la copie au tirage) : une
  // copie tirée avant garde 40/20/15/25 sans critère données (PARTS_REPONSE_UNIQUE_SANS_DONNEES),
  // et la correction accepte les deux barèmes.
  var IDS_DEMARCHE = ['methode', 'calcul', 'resultat', 'unite'];
  var PARTS_REPONSE_UNIQUE = { donnees: 0.10, methode: 0.35, calcul: 0.15, resultat: 0.15 };   // unités : le reste (0,25)
  var PARTS_REPONSE_UNIQUE_SANS_DONNEES = { methode: 0.40, calcul: 0.20, resultat: 0.15 };   // copies tirées avant le 2026-12-16
  var CRITERE_DONNEES = 'donnees';
  var BLOC_REPONSE_UNIQUE = { id: 'reponse', label: 'Votre réponse', points: 0, long: true };

  // Les quatre blocs de calcul d'un barème par défaut, dans l'ordre : l'actuel (40/20/15/25) ou
  // celui d'avant le 2026-11-27 (40/30/20/10) ; les autres blocs (conclusion rédigée d'un exercice
  // mixte) ne sont pas notés. Tout autre partage est un barème propre à l'exercice.
  var PARTS_ANCIENNES = { methode: 0.40, calcul: 0.30, resultat: 0.20 };
  function partage(total, parts) {
    var m = Math.round(total * parts.methode), c = Math.round(total * parts.calcul), r = Math.round(total * parts.resultat);
    return [m, c, r, total - m - c - r];
  }
  function estDemarcheStandard(blocs) {
    var calc = (blocs || []).filter(function (b) { return b && IDS_DEMARCHE.indexOf(b.id) !== -1; });
    if (calc.map(function (b) { return b.id; }).join(',') !== IDS_DEMARCHE.join(',')) return false;
    if ((blocs || []).some(function (b) { return IDS_DEMARCHE.indexOf(b.id) === -1 && b.points > 0; })) return false;
    var total = calc.reduce(function (s, b) { return s + (b.points || 0); }, 0);
    var points = calc.map(function (b) { return b.points; }).join(',');
    return total > 0 && (points === partage(total, PARTS_DEMARCHE).join(',') || points === partage(total, PARTS_ANCIENNES).join(','));
  }

  // Copie de l'exercice au format « bloc réponse unique » ; l'exercice tel quel s'il ne s'y prête pas.
  function versReponseUnique(ex) {
    if (!ex || typeExercice(ex) === 'redige' || ex.format_reponse === 'unique' || !estDemarcheStandard(ex.blocs_reponse)) return ex;
    var copie = {};
    Object.keys(ex).forEach(function (k) { copie[k] = ex[k]; });
    var autres = ex.blocs_reponse.filter(function (b) { return IDS_DEMARCHE.indexOf(b.id) === -1; });
    copie.points_demarche = ex.blocs_reponse.filter(function (b) { return IDS_DEMARCHE.indexOf(b.id) !== -1; })
      .reduce(function (s, b) { return s + b.points; }, 0);
    copie.blocs_reponse = [Object.assign({}, BLOC_REPONSE_UNIQUE)].concat(autres);
    copie.format_reponse = 'unique';
    return copie;
  }

  // Critères du bloc unique, avec ce que la copie doit montrer pour cette variante. Même principe
  // d'arrondi qu'avant : chaque part arrondie au point, les unités prennent le reste (total exact).
  // sansDonnees : barème des copies tirées avant le 2026-12-16 (40/20/15/25, sans « Choix des données »).
  function criteresReponseUnique(total, corrige, sansDonnees) {
    var c = corrige || {};
    var parts = sansDonnees ? PARTS_REPONSE_UNIQUE_SANS_DONNEES : PARTS_REPONSE_UNIQUE;
    var p = {};
    var somme = 0;
    Object.keys(parts).forEach(function (id) { p[id] = Math.round(total * parts[id]); somme += p[id]; });
    var resultat = c.valeur_affichee ? c.valeur_affichee + (c.unite ? ' ' + c.unite : '') : 'la valeur du corrigé';
    // surlignage : critère jugé sur les passages de l'énoncé surlignés par l'étudiant (pas dans sa réponse).
    var donnees = sansDonnees ? [] : [
      { id: CRITERE_DONNEES, label: 'Choix des données', points: p.donnees, nature: 'element', surlignage: true,
        attendu: 'Les données de l\'énoncé utiles au calcul, surlignées dans l\'énoncé : toutes celles que le corrigé utilise, sans donnée inutile.' }
    ];
    return donnees.concat([
      { id: 'methode', label: 'Formule littérale', points: p.methode, nature: 'element',
        attendu: 'La relation écrite en lettres, avec le symbole de chaque grandeur, avant toute valeur numérique (les unités sont jugées à part).' },
      { id: 'calcul', label: LIBELLES_BLOCS.calcul, points: p.calcul, nature: 'element',
        attendu: 'Les valeurs de l\'énoncé remplacées dans la relation, cohérentes entre elles (conversions faites).' },
      { id: 'resultat', label: LIBELLES_BLOCS.resultat, points: p.resultat, nature: 'element',
        attendu: 'Le résultat final juste : ' + resultat + ' (arrondi raisonnable toléré).' },
      { id: 'unite', label: 'Unités', points: total - somme, nature: 'element',
        attendu: 'L\'unité de chaque grandeur utilisée (dans la formule, une légende ou l\'application numérique) et l\'unité juste du résultat final' + (c.unite ? ' : ' + c.unite : '') + '.' }
    ]);
  }

  function baremeUnique(ex, corrige) {
    var total = typeof ex.points_demarche === 'number' ? ex.points_demarche : 100;
    var elements = typeExercice(ex) === 'chiffre' ? [] : (corrige && corrige.elements) || [];
    // Un élément attendu qui porterait déjà l'identifiant « donnees » : barème d'avant (pas de doublon).
    var collision = elements.some(function (el) { return el && el.id === CRITERE_DONNEES; });
    return criteresReponseUnique(total, corrige, collision).concat(elements.map(function (el) {
      return { id: el.id, label: el.label, points: el.points, nature: 'element', attendu: el.attendu };
    }));
  }

  // Le barème (figé au tirage) note-t-il le choix des données surlignées ? Faux pour une copie
  // tirée avant le 2026-12-16, une question de cours ou un TD.
  function aCritereDonnees(bareme) {
    return (bareme || []).some(function (b) { return b && b.surlignage === true; });
  }

  // ── Surlignages envoyés avec la copie (2026-12-16) ─────────────────────────
  // Par exercice : { indices: [n…], passages: ['mots consécutifs réunis', …] }. indices : rang des
  // mots (span.de-mot) de l'énoncé, pour les replacer à l'écran de l'enseignant ; passages : texte
  // des suites de mots consécutifs, lu par l'IA. Contrôle strict côté serveur (saveDraft,
  // submitCopy) : renvoie la valeur normalisée (indices entiers triés sans doublon, passages
  // nettoyés), ou lève une Error au message français.
  var SURLIGNAGE = { indices_max: 3000, indice_max: 100000, passages_max: 300, passage_max: 600 };
  function validerSurlignage(v) {
    if (!v || typeof v !== 'object' || Array.isArray(v)) throw new Error('Surlignage invalide.');
    var cles = Object.keys(v);
    if (cles.some(function (k) { return k !== 'indices' && k !== 'passages'; })) throw new Error('Surlignage invalide : champ inconnu.');
    var indices = v.indices === undefined ? [] : v.indices;
    var passages = v.passages === undefined ? [] : v.passages;
    if (!Array.isArray(indices) || !Array.isArray(passages)) throw new Error('Surlignage invalide : listes attendues.');
    if (indices.length > SURLIGNAGE.indices_max) throw new Error('Surlignage invalide : trop de mots surlignés.');
    if (passages.length > SURLIGNAGE.passages_max) throw new Error('Surlignage invalide : trop de passages.');
    var vus = {};
    var propres = [];
    indices.forEach(function (n) {
      if (typeof n !== 'number' || !isFinite(n) || Math.floor(n) !== n || n < 0 || n > SURLIGNAGE.indice_max) {
        throw new Error('Surlignage invalide : numéro de mot incorrect.');
      }
      if (!vus[n]) { vus[n] = true; propres.push(n); }
    });
    propres.sort(function (a, b) { return a - b; });
    var textes = [];
    passages.forEach(function (p) {
      if (typeof p !== 'string' || p.length > SURLIGNAGE.passage_max) throw new Error('Surlignage invalide : passage trop long ou incorrect.');
      // Caractères de contrôle retirés (hors saut de ligne et tabulation, ramenés à une espace).
      var t = p.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim();
      if (t) textes.push(t);
    });
    return { indices: propres, passages: textes };
  }

  // ── Questions de cours (décision de Dylan, 2026-12-12) ─────────────────────
  // Chaque évaluation commence par un onglet « Questions de cours » : 3 questions tirées pour
  // chaque étudiant parmi celles des chapitres du devoir, à expliquer avec ses mots. Barème papier
  // (2026-12-19) : 3 points (1 par question), ajoutés aux points des exercices, le total étant
  // ramené sur 20 (noteSur20Papier). Spec :
  // docs/superpowers/specs/2026-12-12-questions-de-cours-design.md
  var CATEGORIE_COURS = 'cours';
  var COURS = { nb: 3, points: 3, titre: 'Questions de cours', exercice_id: 'questions-de-cours' };
  function estQuestionCours(ex) { return !!ex && ex.categorie === CATEGORIE_COURS; }

  // Les questions tirées, réunies en une attribution : un bloc par question (q1, q2, q3), un
  // critère par élément attendu, identifié q<N>_<élément> et rattaché à son bloc (l'IA le cherche
  // dans la réponse à cette question seulement). Les points de chaque question restent les siens
  // (100 dans la banque) : les trois questions pèsent autant.
  function assemblerQuestionsCours(questions, calc, opts) {
    var blocs = [];
    var elements = [];
    var modeles = [];
    var enonce = '<p class="de-cours-intro">Expliquez chaque phénomène <strong>avec vos propres mots</strong>, comme vous le feriez devant un client ou un collègue : une explication juste compte, même simple.<br/>Une formule seule ne suffit pas. Cette partie est notée sur <strong>' + COURS.points + ' points</strong>, 1 par question.</p>';
    (questions || []).forEach(function (q, i) {
      var n = i + 1;
      var bloc = 'q' + n;
      var v = instancier(q, calc, opts);
      enonce += '<div class="de-cours-question"><span class="de-cours-numero">Question ' + n + '</span>' + v.enonce + '</div>';
      blocs.push({ id: bloc, label: 'Réponse à la question ' + n, points: 0, long: true });
      (v.corrige.elements || []).forEach(function (el) {
        elements.push({ id: bloc + '_' + el.id, label: 'Q' + n + ' — ' + el.label, points: el.points, attendu: el.attendu, bloc: bloc });
      });
      if (v.corrige.reponse_modele) modeles.push('<strong>Question ' + n + '.</strong> ' + v.corrige.reponse_modele);
    });
    var corrige = { resultat: null, valeur: null, valeur_affichee: '', unite: '', etapes: [], elements: elements };
    if (modeles.length) corrige.reponse_modele = modeles.join('<br/><br/>');
    return {
      type: 'redige',
      titre: COURS.titre,
      enonce: enonce,
      blocs: blocs,
      corrige: corrige,
      bareme: elements.map(function (el) {
        return { id: el.id, label: el.label, points: el.points, nature: 'element', attendu: el.attendu, bloc: el.bloc };
      }),
      questions: (questions || []).map(function (q) { return { id: q.id, titre: q.titre, chapitre: q.chapitre || null }; })
    };
  }

  // ── Dossiers type examen (2026-12-17) ───────────────────────────────────────
  // Un dossier : un contexte de bâtiment et ses documents techniques (DT) puis exactement quatre
  // questions liées, sur des valeurs tirées une seule fois. Réuni en une attribution (comme les
  // questions de cours) : blocs q1…q4, critères qN_<critère> rattachés à leur bloc, un critère
  // « Choix des données » commun. 400 points : il pèse quatre exercices courts dans la note.
  // Spec : docs/superpowers/specs/2026-12-17-dossiers-examen-design.md
  var CATEGORIE_DOSSIER = 'dossier';
  var DOSSIER = { nb_questions: 4, points_question: 90, points_donnees: 40 };
  function estDossier(ex) { return !!ex && ex.categorie === CATEGORIE_DOSSIER; }

  // Exercice ordinaire équivalent à une question du dossier (mêmes paramètres et données) : sert à
  // la validation et au calcul de la variante de chaque question.
  function exerciceDeQuestion(ex, q) {
    var calcul = !!q && q.type === 'calcul';
    var corrige = calcul
      ? { resultat: q.resultat, unite: q.unite, etapes: q.etapes || [] }
      : { etapes: (q && q.etapes) || [], elements: q && q.elements };
    if (!calcul && q && q.reponse_modele !== undefined) corrige.reponse_modele = q.reponse_modele;
    return {
      id: ex.id, titre: ex.titre, chapitre: ex.chapitre, tags: ex.tags,
      type: calcul ? 'chiffre' : 'redige',
      parametres: ex.parametres, donnees_calculees: ex.donnees_calculees,
      enonce_modele: (q && q.enonce_modele) || '',
      corrige: corrige,
      blocs_reponse: calcul ? blocsParDefaut() : blocsRedige()
    };
  }

  function validerDossier(ex, calc) {
    var erreurs = [];
    var avert = [];
    if (typeof ex.id !== 'string' || !ID_RE.test(ex.id)) erreurs.push('id : 3 à 80 caractères, minuscules, chiffres et tirets.');
    if (typeof ex.titre !== 'string' || !ex.titre.trim()) erreurs.push('titre : obligatoire.');
    if (!chapitreDe(ex.chapitre)) erreurs.push('chapitre : obligatoire, parmi ' + CHAPITRES.map(function (c) { return c.id; }).join(', ') + '.');
    if (typeof ex.enonce_modele !== 'string' || !ex.enonce_modele.trim()) erreurs.push('Dossier : contexte (enonce_modele) obligatoire.');
    if (ex.duree_estimee !== undefined && !(Number.isInteger(ex.duree_estimee) && ex.duree_estimee > 0 && ex.duree_estimee <= 240)) {
      erreurs.push('duree_estimee : nombre entier de minutes (1 à 240).');
    }
    if (!Array.isArray(ex.questions) || ex.questions.length !== DOSSIER.nb_questions) {
      erreurs.push('Dossier : exactement ' + DOSSIER.nb_questions + ' questions (ici ' + (Array.isArray(ex.questions) ? ex.questions.length : 0) + ').');
      return { erreurs: erreurs, avertissements: avert };
    }
    var vues = {};
    function ajouter(liste, m) { if (!vues[m]) { vues[m] = true; liste.push(m); } }
    // Le contexte, contrôlé une fois (gabarits, caractères de contrôle).
    var contexte = valider({
      id: ex.id, titre: ex.titre || 'x', chapitre: ex.chapitre, type: 'redige', parametres: ex.parametres,
      donnees_calculees: ex.donnees_calculees, enonce_modele: ex.enonce_modele,
      corrige: { elements: [{ id: 'e1', label: 'x', points: 100, attendu: 'x' }] }, blocs_reponse: blocsRedige()
    }, calc);
    contexte.erreurs.forEach(function (m) { ajouter(erreurs, 'Contexte : ' + m); });
    ex.questions.forEach(function (q, i) {
      var ou = 'Question ' + (i + 1) + ' : ';
      if (!q || (q.type !== 'calcul' && q.type !== 'redige')) { erreurs.push(ou + 'type « calcul » ou « redige ».'); return; }
      if (typeof q.enonce_modele !== 'string' || !q.enonce_modele.trim()) erreurs.push(ou + 'énoncé (enonce_modele) obligatoire.');
      if (q.type === 'redige') {
        var somme = (Array.isArray(q.elements) ? q.elements : []).reduce(function (s, el) { return s + ((el && el.points) || 0); }, 0);
        if (Math.abs(somme - DOSSIER.points_question) > 1e-9) erreurs.push(ou + 'les éléments attendus totalisent ' + somme + ' points au lieu de ' + DOSSIER.points_question + '.');
      }
      var r = valider(exerciceDeQuestion(ex, q), calc);
      if (q.type === 'calcul' && q.reponse_modele !== undefined) {
        if (typeof q.reponse_modele !== 'string') erreurs.push(ou + 'reponse_modele : texte attendu.');
        else placeholders(q.reponse_modele).forEach(function (nom) {
          var defs = definitionsVariables(ex);
          if (!defs[nom]) erreurs.push(ou + 'reponse_modele : {{' + nom + '}} ne correspond à aucune variable.');
        });
      }
      r.erreurs.forEach(function (m) { ajouter(erreurs, (/^parametres|^donnees_calculees|^Calcul impossible/.test(m) ? '' : ou) + m); });
      r.avertissements.forEach(function (m) {
        if (/^Le barème totalise/.test(m)) return;   // 90 points par question : voulu
        ajouter(avert, (/variante/.test(m) ? '' : ou) + m);
      });
    });
    return { erreurs: erreurs, avertissements: avert };
  }

  // Variante complète d'un dossier pour des valeurs données (exception si un calcul échoue).
  function construireDossier(ex, calc, valeurs) {
    var ctx = construireVariante({
      parametres: ex.parametres, donnees_calculees: ex.donnees_calculees, type: 'redige',
      enonce_modele: ex.enonce_modele, corrige: { elements: [] }, blocs_reponse: []
    }, calc, valeurs);
    var enonce = '<div class="de-dossier-contexte">' + ctx.enonce + '</div>';
    var questions = [];
    var blocs = [];
    var etapes = [];
    var elements = [];
    var modeles = [];
    var detail = [];
    var bareme = [{
      id: CRITERE_DONNEES, label: 'Choix des données', points: DOSSIER.points_donnees, nature: 'element', surlignage: true,
      attendu: 'Les données utiles aux quatre questions, lues dans le contexte et les documents techniques (DT), surlignées : celles que le corrigé utilise, sans donnée inutile.'
    }];
    ex.questions.forEach(function (q, i) {
      var n = i + 1;
      var bloc = 'q' + n;
      var qex = exerciceDeQuestion(ex, q);
      var v = construireVariante(qex, calc, valeurs);
      var modele = q.reponse_modele ? rendreGabarit(q.reponse_modele, Object.assign({}, valeurs, v.donnees), definitionsVariables(qex)) : '';
      questions.push({ id: bloc, numero: n, enonce: v.enonce });
      enonce += '<div class="de-dossier-question"><span class="de-dossier-numero">Question ' + n + '</span>' + v.enonce + '</div>';
      blocs.push({ id: bloc, label: 'Réponse à la question ' + n, points: 0, long: true });
      etapes.push('<strong>Question ' + n + '</strong>');
      v.corrige.etapes.forEach(function (e) { etapes.push(e); });
      var criteres = q.type === 'calcul'
        ? criteresReponseUnique(DOSSIER.points_question, v.corrige, true)
        : (v.corrige.elements || []).map(function (el) { return { id: el.id, label: el.label, points: el.points, nature: 'element', attendu: el.attendu }; });
      criteres.forEach(function (c) {
        var critere = { id: bloc + '_' + c.id, label: 'Q' + n + ' — ' + c.label, points: c.points, nature: 'element', attendu: c.attendu, bloc: bloc };
        bareme.push(critere);
        elements.push({ id: critere.id, label: critere.label, points: critere.points, attendu: critere.attendu, bloc: bloc });
      });
      if (modele) modeles.push('<strong>Question ' + n + '.</strong> ' + modele);
      detail.push({ numero: n, type: q.type, valeur_affichee: v.corrige.valeur_affichee || '', unite: v.corrige.unite || '', etapes: v.corrige.etapes, reponse_modele: modele });
    });
    var corrige = { resultat: null, valeur: null, valeur_affichee: '', unite: '', etapes: etapes, elements: elements, questions: detail };
    if (modeles.length) corrige.reponse_modele = modeles.join('<br/><br/>');
    return {
      type: 'dossier', titre: ex.titre, enonce: enonce, contexte: ctx.enonce, questions: questions, blocs: blocs,
      corrige: corrige, bareme: bareme, valeurs: valeurs, donnees: ctx.donnees
    };
  }

  // Tire les valeurs une fois pour tout le dossier (ESSAIS_INSTANCIATION essais, comme instancier).
  function assemblerDossier(ex, calc, opts) {
    var rng = (opts && opts.rng) || Math.random;
    var essais = (opts && opts.essais) || ESSAIS_INSTANCIATION;
    var derniere = null;
    for (var i = 0; i < essais; i++) {
      try { return construireDossier(ex, calc, tirerValeurs(ex, rng)); } catch (e) { derniere = e; }
    }
    throw new Error('aucune variante calculable en ' + essais + ' tirage' + (essais > 1 ? 's' : '') + ' (' + (derniere && derniere.message) + ')');
  }

  // Note sur 20 d'une copie d'évaluation à l'ANCIEN barème (points sur 100, avant le papier du
  // 2026-12-19 : copies non converties). lignes : [{ points, max, cours }] des fiches comptées.
  // Avec une partie cours et des exercices : COURS.points × cours + (20 − COURS.points) × exercices ;
  // sinon 20 × points / max, comme avant le 2026-12-12. Arrondi au pas donné (0,5 par défaut).
  function noteSur20Ponderee(lignes, pas) {
    var c = { p: 0, m: 0 };
    var x = { p: 0, m: 0 };
    (lignes || []).forEach(function (l) {
      var t = l && l.cours ? c : x;
      t.p += (l && l.points) || 0;
      t.m += (l && l.max) || 0;
    });
    var note;
    if (c.m > 0 && x.m > 0) note = COURS.points * c.p / c.m + (20 - COURS.points) * x.p / x.m;
    else if (c.m > 0) note = 20 * c.p / c.m;
    else if (x.m > 0) note = 20 * x.p / x.m;
    else return 0;
    var arrondi = pas > 0 ? pas : 0.5;
    return Math.round(note / arrondi) * arrondi;
  }

  // Intitulé d'une attribution dans le panneau et le rapport : « Questions de cours », sinon
  // « Exercice 2 » (mot : « Partie » pour un TD). Rang absent : « Exercice ».
  function libelleAttribution(a, mot) {
    if (a && a.cours) return COURS.titre;
    if (a && a.dossier) return 'Dossier — ' + (a.titre || '');
    return (mot || 'Exercice') + ' ' + (a && a.rang !== undefined && a.rang !== null ? a.rang : '');
  }

  // Exemple de départ d'une question de cours (chapitre 02) : trois éléments attendus.
  function nouvelleQuestionCours() {
    return {
      id: 'ch02-cours-nouvelle-question',
      type: 'redige',
      categorie: CATEGORIE_COURS,
      titre: 'Conductivité thermique',
      chapitre: '02',
      tags: ['cours'],
      difficulte: 1,
      enonce_modele: 'Qu\'est-ce que la <strong>conductivité thermique</strong> d\'un matériau ? Donnez son symbole et son unité, puis dites ce qu\'elle vaut pour un bon isolant.',
      parametres: [],
      blocs_reponse: blocsRedige('Votre explication'),
      corrige: {
        elements: [
          { id: 'definition', label: 'Définition', points: 50,
            attendu: 'L\'aptitude d\'un matériau à laisser passer la chaleur par conduction (le flux qui traverse un mètre de matériau pour un degré d\'écart).' },
          { id: 'symbole_unite', label: 'Symbole et unité', points: 25, attendu: 'λ (lambda), en W/(m·K).' },
          { id: 'isolant', label: 'Cas d\'un isolant', points: 25, attendu: 'Un bon isolant a une conductivité faible (de l\'ordre de 0,03 à 0,04 W/(m·K)).' }
        ]
      },
      origine: { source: 'cours/Dylan/02 - Thermique des tubes', exercice: 'exemple' },
      medias: []
    };
  }

  // Exemple de départ d'une question rédigée (chapitre 05) : deux éléments attendus.
  function nouvelExerciceRedige() {
    return {
      id: 'nouvelle-question-redigee',
      type: 'redige',
      titre: 'Rôle de la température extérieure de base',
      chapitre: '05',
      tags: ['bilan thermique', 'question rédigée'],
      difficulte: 2,
      enonce_modele: 'Un bilan thermique de chauffage se calcule pour la <strong>température extérieure de base</strong> du site, et non pour la température moyenne de l\'hiver.<br/><br/>' +
        'Expliquer ce choix et dire ce qu\'il implique pour le fonctionnement de l\'installation le reste de la saison.',
      parametres: [],
      blocs_reponse: blocsRedige(),
      corrige: {
        elements: [
          { id: 'dimensionnement', label: 'Dimensionner pour le jour le plus froid', points: 50,
            attendu: 'La température de base est la température froide de référence du site : l\'installation doit maintenir la consigne ce jour-là, on dimensionne donc pour elle.' },
          { id: 'charge_partielle', label: 'Fonctionnement à charge partielle', points: 50,
            attendu: 'Le reste de la saison, il fait plus doux : l\'installation fonctionne à charge partielle, d\'où l\'importance de la régulation.' }
        ]
      },
      medias: []
    };
  }

  // Exemple de départ : déperditions par transmission à travers une paroi (chapitre 05).
  // Valeurs d'énoncé dans des ordres de grandeur courants, pas des valeurs réglementaires.
  function nouvelExercice() {
    return {
      id: 'nouvel-exercice',
      titre: 'Déperditions par transmission d\'un mur',
      chapitre: '05',
      tags: ['bilan thermique', 'déperditions'],
      difficulte: 1,
      enonce_modele: 'Le mur extérieur d\'un bureau a une surface de {{A}} m² et un coefficient de transmission surfacique $U = {{U}}$ W/(m²·K).<br/><br/>' +
        'La température intérieure de consigne est de {{Ti}} °C et la température extérieure de base de {{Tb}} °C.<br/><br/>' +
        'Calculer les <strong>déperditions par transmission</strong> $\\Phi$ à travers ce mur.',
      parametres: [
        { nom: 'A', min: 20, max: 40, pas: 2, unite: 'm²', decimales: 0 },
        { nom: 'U', min: 0.2, max: 0.4, pas: 0.05, unite: 'W/(m²·K)', decimales: 2 },
        { nom: 'Ti', valeurs: [19, 20], unite: '°C' },
        { nom: 'Tb', min: -15, max: -5, pas: 1, unite: '°C' }
      ],
      donnees_calculees: [
        { nom: 'dT', expression: 'Ti - Tb', unite: 'K', decimales: 0 },
        { nom: 'Phi', expression: 'U * A * dT', unite: 'W', decimales: 0 }
      ],
      blocs_reponse: blocsParDefaut(),
      corrige: {
        resultat: 'Phi',
        unite: 'W',
        etapes: [
          'Écart de température : $\\Delta T = T_i - T_b = {{Ti}} - ({{Tb}}) = {{dT}}$ K',
          'Déperditions : $\\Phi = U \\times A \\times \\Delta T = {{U}} \\times {{A}} \\times {{dT}} = {{Phi}}$ W'
        ]
      },
      medias: []
    };
  }

  // ── Stockage Firestore ───────────────────────────────────────────────────────
  // Firestore refuse un tableau placé directement dans un tableau : les `lignes` d'un paramètre
  // « ligne de catalogue » ([[..], ..]) sont donc enregistrées sous la forme [{ v: [..] }, ..].
  // Toute écriture d'un exercice passe par pourStockage, toute lecture par depuisStockage
  // (qui accepte aussi un exercice déjà au format du moteur).
  function _convertirLignes(ex, convertir) {
    if (!ex || !Array.isArray(ex.parametres)) return ex;
    var copie = Object.assign({}, ex);
    copie.parametres = ex.parametres.map(function (p) {
      if (!p || !Array.isArray(p.lignes)) return p;
      return Object.assign({}, p, { lignes: p.lignes.map(convertir) });
    });
    return copie;
  }
  // ── Barème « papier » (2026-12-18) ─────────────────────────────────────────
  // Points ronds comme sur une copie papier : chaque critère est jugé d'un choix (Oui / Partielle /
  // Non, ou des paliers pour un élément à expliquer), jamais d'une note sur 100. Spec :
  // docs/superpowers/specs/2026-12-18-correction-telephone-bareme-papier-design.md
  var PAPIER = {
    calcul: { methode: 2, calcul: 1, resultat: 1, unite: 1 },
    element: 1, question_cours: 1, donnees_dossier: 1, plafond_dossier: 6
  };
  var ECHELLES = {
    oui_non: ['valide', 'partiel', 'invalide', 'absent'],
    paliers: ['tout', 'trois_quarts', 'moitie', 'zero']
  };
  var FRACTION_CHOIX = { valide: 1, partiel: 0.5, invalide: 0, absent: 0, tout: 1, trois_quarts: 0.75, moitie: 0.5, zero: 0 };
  var CHAMPS_CRITERE = ['id', 'label', 'points', 'echelle', 'nature', 'attendu', 'bloc', 'surlignage'];

  // Vrai si le barème est déjà au format papier (chaque critère porte son échelle de choix).
  function estBaremePapier(bareme) {
    return Array.isArray(bareme) && bareme.length > 0 && bareme.every(function (c) { return !!c && !!c.echelle; });
  }

  // Identifiant d'un critère de la démarche d'un calcul : methode, calcul, resultat, unite,
  // éventuellement préfixé par la question d'un dossier (q1_methode…).
  function idDemarche(id) {
    var m = /^(?:q\d+_)?(methode|calcul|resultat|unite)$/.exec(String(id || ''));
    return m ? m[1] : null;
  }

  function criterePapier(c, points, echelle) {
    var r = {};
    CHAMPS_CRITERE.forEach(function (k) { if (c[k] !== undefined) r[k] = c[k]; });
    r.points = points;
    r.echelle = echelle;
    return r;
  }

  // Barème papier d'une attribution (figée ou non) : { bareme, plafond }. Idempotent.
  // o : { cours, dossier }. plafond : points maximum que le dossier peut peser dans la note (6).
  function baremePapier(bareme, o) {
    var opts = o || {};
    var plafond = opts.dossier ? PAPIER.plafond_dossier : null;
    var liste = bareme || [];
    if (estBaremePapier(liste)) return { bareme: liste, plafond: plafond };
    var propres = liste.filter(function (c) {
      return c && !idDemarche(c.id) && c.surlignage !== true && !(opts.cours && c.bloc) && c.nature !== 'element';
    });
    var total = propres.reduce(function (s, c) { return s + (c.points || 0); }, 0);
    var sortie = [];
    var blocsVus = {};
    liste.forEach(function (c) {
      if (!c) return;
      var d = idDemarche(c.id);
      if (d) { sortie.push(criterePapier(c, PAPIER.calcul[d], 'oui_non')); return; }
      if (c.surlignage === true) {
        if (opts.dossier) sortie.push(criterePapier(c, PAPIER.donnees_dossier, 'oui_non'));
        return;
      }
      if (opts.cours && c.bloc) {
        if (blocsVus[c.bloc]) return;
        blocsVus[c.bloc] = true;
        var elements = liste.filter(function (x) { return x && x.bloc === c.bloc; });
        var n = /\d+/.exec(c.bloc);
        sortie.push({
          id: c.bloc,
          label: 'Question ' + (n ? n[0] : Object.keys(blocsVus).length),
          points: PAPIER.question_cours,
          attendu: elements.map(function (x) { return '• ' + (x.attendu || x.label || ''); }).join('\n'),
          nature: 'element',
          bloc: c.bloc,
          echelle: 'paliers'
        });
        return;
      }
      if (c.nature === 'element') { sortie.push(criterePapier(c, PAPIER.element, 'paliers')); return; }
      var part = total > 0 ? Math.round(((c.points || 0) * 5 / total) * 2) / 2 : 0.5;
      sortie.push(criterePapier(c, Math.max(0.5, part), 'oui_non'));
    });
    return { bareme: sortie, plafond: plafond };
  }

  // Membres d'une formule « $…$ » séparés par les « = » hors accolades (pour couper « I = P/U = 1750/230 = 7,6 »).
  function membresEgalite(latex) {
    var membres = [];
    var prof = 0;
    var debut = 0;
    for (var i = 0; i < latex.length; i++) {
      var ch = latex.charAt(i);
      if (ch === '{') prof++;
      else if (ch === '}') prof--;
      else if (ch === '=' && prof === 0) { membres.push(latex.slice(debut, i).trim()); debut = i + 1; }
    }
    membres.push(latex.slice(debut).trim());
    return membres;
  }

  // Formule littérale et application numérique lues dans une étape du corrigé de la forme
  // « $G = formule = valeurs = résultat$ unité » ; null si l'étape n'a pas cette forme.
  function formuleEtValeurs(etape) {
    var m = /\$([^$]+)\$/.exec(String(etape || ''));
    if (!m) return null;
    var membres = membresEgalite(m[1]);
    if (membres.length < 3 || membres.some(function (x) { return !x; })) return null;
    // Littéral : des lettres une fois les commandes LaTeX ôtées (« \dfrac{P_u}{P_a} \times 100 ») ;
    // numérique : des chiffres et plus aucune lettre (« \dfrac{19}{26} \times 100 »).
    var lettres = function (x) { return /[A-Za-z]/.test(x.replace(/\\[A-Za-z]+/g, '')); };
    if (!lettres(membres[1])) return null;   // le 2e membre doit être la formule littérale
    var numeriques = membres.slice(2).filter(function (x) { return !lettres(x) && /\d/.test(x); });
    // L'application numérique précède le résultat : un seul membre numérique, c'est le résultat.
    var valeurs = numeriques.length > 1 ? numeriques[0] : '';
    return {
      formule: '$' + membres[0] + ' = ' + membres[1] + '$',
      calcul: valeurs ? '$' + membres[0] + ' = ' + valeurs + '$' : ''
    };
  }

  // Texte « Attendu » d'un critère, sous le sélecteur de la relecture (pages ordinateur et
  // téléphone). Critère de démarche d'un calcul (methode, calcul, resultat, unite ; qN_* d'un
  // dossier, lu dans le corrigé de la question N) : ce que le corrigé de la variante montre —
  // formule littérale, application numérique, valeur et unité du résultat, unité — plutôt que la
  // règle générale du barème ; sinon critere.attendu (élément rédigé, question de cours, données) ;
  // '' si rien de fiable. Les formules restent entre « $…$ », rendues par KaTeX comme le corrigé.
  function attenduCritere(critere, corrige) {
    var c = critere || {};
    var propre = typeof c.attendu === 'string' ? c.attendu : '';
    var d = idDemarche(c.critere_id || c.id);
    var corr = corrige || null;
    if (!d || !corr) return propre;
    var q = /^q(\d+)_/.exec(String(c.critere_id || c.id || ''));
    if (q) corr = (Array.isArray(corr.questions) ? corr.questions : []).find(function (x) { return x && Number(x.numero) === Number(q[1]); }) || null;
    if (!corr) return propre;
    var unite = typeof corr.unite === 'string' ? corr.unite.trim() : '';
    var etapes = Array.isArray(corr.etapes) ? corr.etapes.filter(function (x) { return typeof x === 'string' && x.trim(); }) : [];
    var texte = '';
    if (d === 'resultat') texte = corr.valeur_affichee ? String(corr.valeur_affichee) + (unite ? ' ' + unite : '') : '';
    else if (d === 'unite') texte = unite;
    else if (etapes.length) {
      var lu = formuleEtValeurs(etapes[0]);
      if (d === 'methode') texte = lu ? lu.formule : etapes[0];
      else texte = lu && lu.calcul ? lu.calcul : (etapes[1] || etapes[0]);
    }
    return texte || propre;
  }

  // Points obtenus pour le choix fait sur un critère (arrondi au centième).
  function pointsDuChoix(choix, critere) {
    var echelle = ECHELLES[critere && critere.echelle];
    if (!echelle || echelle.indexOf(choix) === -1) {
      throw new Error('Choix « ' + choix + ' » impossible pour l\'échelle « ' + (critere && critere.echelle) + ' ».');
    }
    return Math.round(critere.points * FRACTION_CHOIX[choix] * 100) / 100;
  }

  // Choix le plus proche d'une fraction des points (0 à 1) ; absent : le zéro est « absent » et non « invalide ».
  function choixDepuisFraction(fraction, echelle, absent) {
    if (echelle === 'paliers') {
      var meilleur = 'tout';
      ['tout', 'trois_quarts', 'moitie', 'zero'].forEach(function (k) {
        if (Math.abs(fraction - FRACTION_CHOIX[k]) < Math.abs(fraction - FRACTION_CHOIX[meilleur])) meilleur = k;
      });
      return meilleur;
    }
    if (fraction >= 0.999) return 'valide';
    if (fraction <= 0.001) return absent ? 'absent' : 'invalide';
    return 'partiel';
  }

  // Note sur 20 d'une copie au barème papier. lignes : [{ points, max, plafond }] ; un dossier
  // (plafond 6) pèse au plus 6 points, ramené au prorata. Arrondi au pas donné (0,5 par défaut).
  function noteSur20Papier(lignes, pas) {
    var p = 0;
    var m = 0;
    (lignes || []).forEach(function (l) {
      if (!l) return;
      var pts = l.points || 0;
      var max = l.max || 0;
      if (l.plafond > 0 && max > 0) { pts = pts * l.plafond / max; max = l.plafond; }
      p += pts;
      m += max;
    });
    if (m <= 0) return 0;
    var arrondi = pas > 0 ? pas : 0.5;
    return Math.round((20 * p / m) / arrondi) * arrondi;
  }

  // Conversion d'une ancienne correction finale (barème en points) au barème papier (2026-12-19,
  // scripts/devoir-convertir-papier.js). Par critère papier : fraction = points obtenus / maximum
  // des critères anciens correspondants (même identifiant ; question de cours : tous les critères
  // de son bloc), puis choix le plus proche (choixDepuisFraction ; « absent » si la proposition
  // d'origine jugeait tous ces critères absents) et points du choix. Critère sans origine (ou
  // finale absente) : aucun choix (null), 0 point, comme une fiche sans proposition.
  // finale : ancienne finale ({ criteres: [{ critere_id, points_obtenus, points_max }] }) ou null ;
  // iaCriteres : critères de l'ancienne proposition (statut) ; baremeAncien : barème figé d'avant ;
  // papier : { bareme, plafond } (baremePapier). Même forme que la finale papier de la
  // pré-correction (functions/src/correction.ts, finaleDepuis), plus le plafond.
  function convertirFinalePapier(finale, iaCriteres, baremeAncien, papier) {
    var anciens = {};
    ((finale && finale.criteres) || []).forEach(function (c) { if (c && c.critere_id) anciens[c.critere_id] = c; });
    var statuts = {};
    (iaCriteres || []).forEach(function (c) { if (c && c.critere_id) statuts[c.critere_id] = c.statut; });
    var bareme = baremeAncien || [];
    function sources(b) {
      if (bareme.some(function (x) { return x && x.id === b.id; }) || anciens[b.id]) return [b.id];
      if (!b.bloc || b.id !== b.bloc) return [];
      var ids = bareme.filter(function (x) { return x && x.bloc === b.bloc; }).map(function (x) { return x.id; });
      return ids.length ? ids : Object.keys(anciens).filter(function (id) { return id.indexOf(b.bloc + '_') === 0; });
    }
    var criteres = ((papier && papier.bareme) || []).map(function (b) {
      var critere = { critere_id: b.id, label: b.label || b.id, points_obtenus: 0, points_max: b.points };
      if (b.nature) critere.nature = b.nature;
      if (b.surlignage === true) critere.surlignage = true;
      critere.echelle = b.echelle;
      critere.choix = null;
      var ids = sources(b).filter(function (id) { return !!anciens[id]; });
      var obtenu = 0;
      var max = 0;
      ids.forEach(function (id) {
        var c = anciens[id];
        var m = typeof c.points_max === 'number' ? c.points_max : 0;
        max += m;
        obtenu += Math.min(m, Math.max(0, typeof c.points_obtenus === 'number' ? c.points_obtenus : 0));
      });
      if (ids.length && max > 0) {
        var absent = ids.every(function (id) { return statuts[id] === 'absent'; });
        critere.choix = choixDepuisFraction(obtenu / max, b.echelle, absent);
        critere.points_obtenus = pointsDuChoix(critere.choix, b);
      }
      if (b.bloc) critere.bloc = b.bloc;
      return critere;
    });
    var arrondi = function (x) { return Math.round(x * 100) / 100; };
    return {
      criteres: criteres,
      note: arrondi(criteres.reduce(function (s, c) { return s + c.points_obtenus; }, 0)),
      note_max: arrondi(((papier && papier.bareme) || []).reduce(function (s, b) { return s + b.points; }, 0)),
      plafond: papier && typeof papier.plafond === 'number' ? papier.plafond : null
    };
  }

  function pourStockage(ex) {
    return _convertirLignes(ex, function (l) { return Array.isArray(l) ? { v: l } : l; });
  }
  function depuisStockage(ex) {
    return _convertirLignes(ex, function (l) { return l && !Array.isArray(l) && Array.isArray(l.v) ? l.v : l; });
  }

  return {
    pourStockage: pourStockage,
    depuisStockage: depuisStockage,
    creerCalculateur: creerCalculateur,
    valider: valider,
    instancier: instancier,
    variantesDistinctes: variantesDistinctes,
    difficulteDe: difficulteDe,
    profilDifficultes: profilDifficultes,
    choisirSelonProfil: choisirSelonProfil,
    nombreVariantes: nombreVariantes,
    verifierOrigine: verifierOrigine,
    formaterNombre: formaterNombre,
    rendreGabarit: rendreGabarit,
    rngGraine: rngGraine,
    blocsParDefaut: blocsParDefaut,
    blocsRedige: blocsRedige,
    blocsMixte: blocsMixte,
    nouvelExercice: nouvelExercice,
    nouvelExerciceRedige: nouvelExerciceRedige,
    typeExercice: typeExercice,
    baremeDe: baremeDe,
    versReponseUnique: versReponseUnique,
    estDemarcheStandard: estDemarcheStandard,
    criteresReponseUnique: criteresReponseUnique,
    baremeUnique: baremeUnique,
    PARTS_REPONSE_UNIQUE: PARTS_REPONSE_UNIQUE,
    PARTS_REPONSE_UNIQUE_SANS_DONNEES: PARTS_REPONSE_UNIQUE_SANS_DONNEES,
    CRITERE_DONNEES: CRITERE_DONNEES,
    aCritereDonnees: aCritereDonnees,
    SURLIGNAGE: SURLIGNAGE,
    validerSurlignage: validerSurlignage,
    CATEGORIE_COURS: CATEGORIE_COURS,
    COURS: COURS,
    estQuestionCours: estQuestionCours,
    assemblerQuestionsCours: assemblerQuestionsCours,
    CATEGORIE_DOSSIER: CATEGORIE_DOSSIER,
    DOSSIER: DOSSIER,
    estDossier: estDossier,
    assemblerDossier: assemblerDossier,
    construireDossier: construireDossier,
    noteSur20Ponderee: noteSur20Ponderee,
    PAPIER: PAPIER,
    ECHELLES: ECHELLES,
    FRACTION_CHOIX: FRACTION_CHOIX,
    estBaremePapier: estBaremePapier,
    baremePapier: baremePapier,
    pointsDuChoix: pointsDuChoix,
    attenduCritere: attenduCritere,
    choixDepuisFraction: choixDepuisFraction,
    noteSur20Papier: noteSur20Papier,
    convertirFinalePapier: convertirFinalePapier,
    libelleAttribution: libelleAttribution,
    nouvelleQuestionCours: nouvelleQuestionCours,
    TYPES: TYPES,
    libelleChapitre: libelleChapitre,
    chapitreDe: chapitreDe,
    CHAPITRES: CHAPITRES,
    FONCTIONS: FONCTIONS
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirEngine;
