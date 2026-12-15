// Moteur pur de la rubrique « TD » du module devoir : aucune dépendance au DOM ni à Firestore.
// Chargé par le navigateur (global DevoirTd) et par les Cloud Functions (copié dans
// functions/vendor/ à la compilation). Tests : node scripts/test-devoir-td.js
var DevoirTd = (function () {
  'use strict';

  var FORMAT = 'spark-devoir-td/1';
  var NATURE = { court: 'champ', long: 'long', capture: 'capture', justification: 'justification' };
  var TOLERANCE = 0.005; // écart relatif accepté sur un nombre (0,5 %)

  function estNombre(x) { return typeof x === 'number' && isFinite(x); }
  function texte(x) { return x === null || x === undefined ? '' : String(x); }

  // ---------- Validation d'un lot ----------
  function validerLot(lot) {
    var erreurs = [];
    if (!lot || typeof lot !== 'object') return ['Lot absent ou illisible.'];
    if (lot.format !== FORMAT) erreurs.push('Format inconnu : « ' + texte(lot.format) + ' » (attendu : ' + FORMAT + ').');
    if (!texte(lot.id).trim()) erreurs.push('Identifiant (id) manquant.');
    if (!texte(lot.titre).trim()) erreurs.push('Titre manquant.');
    var d = lot.duree_minutes;
    if (typeof d !== 'number' || d % 1 !== 0 || d < 30 || d > 480) erreurs.push('Durée invalide : un entier de 30 à 480 minutes est attendu.');
    var corrige = lot.corrige || {};
    var champs = corrige.champs || {};
    var bd = corrige.bareme_defaut || {};
    ['court', 'long', 'capture', 'justification'].forEach(function (k) {
      if (!estNombre(bd[k]) || bd[k] < 0) erreurs.push('Barème par défaut invalide pour « ' + k + ' » (nombre ≥ 0 attendu).');
    });
    var parties = Array.isArray(lot.parties) ? lot.parties : [];
    if (!parties.length) erreurs.push('Aucune partie dans le TD.');
    var vus = {};
    parties.forEach(function (p) {
      (p && p.blocs ? p.blocs : []).forEach(function (b) {
        var id = texte(b && b.id);
        if (!id) { erreurs.push('Bloc sans identifiant dans la partie « ' + texte(p.id) + ' ».'); return; }
        if (vus[id]) erreurs.push('Identifiant de bloc en double : « ' + id + ' ».');
        vus[id] = true;
        if (!NATURE[b.type]) erreurs.push('Type de bloc inconnu pour « ' + id + ' » : ' + texte(b.type) + '.');
        if (b.type !== 'justification' && !champs[id]) erreurs.push('Le bloc « ' + id + ' » n\'a pas d\'entrée dans le corrigé.');
      });
    });
    Object.keys(champs).forEach(function (id) {
      var dep = champs[id] && champs[id].depend;
      (Array.isArray(dep) ? dep : []).forEach(function (amont) {
        if (!vus[amont]) erreurs.push('Le bloc « ' + id + ' » dépend de « ' + amont + ' », qui n\'existe pas.');
      });
    });
    return erreurs;
  }

  // ---------- Une attribution par partie ----------
  function attributionsTd(td, corrige) {
    var champs = (corrige && corrige.champs) || {};
    var bd = (corrige && corrige.bareme_defaut) || {};
    return (td.parties || []).map(function (partie, i) {
      var blocs = [];
      var bareme = [];
      var cor = {};
      var depend = {};
      (partie.blocs || []).forEach(function (b) {
        var pub = { id: b.id, label: b.label, type: b.type };
        if (b.type === 'long' || b.type === 'justification') pub.long = true;
        blocs.push(pub);
        var ligne = { id: b.id, label: b.label, points: bd[b.type], nature: NATURE[b.type] };
        var entree = champs[b.id] || {};
        if (b.type === 'capture') {
          ligne.attendu = entree.consigne;
          cor[b.id] = entree.consigne;
        } else if (b.type !== 'justification') {
          ligne.attendu = entree.attendu;
          cor[b.id] = entree.attendu;
          if (Array.isArray(entree.depend) && entree.depend.length) depend[b.id] = entree.depend.slice();
        }
        bareme.push(ligne);
      });
      return {
        publique: {
          rang: i + 1, statut: 'active', titre: partie.titre, enonce: partie.html,
          blocs: blocs, medias: [], remplace: null, partie: partie.id, bonus: !!partie.bonus
        },
        privee: {
          exercice_id: td.id + '#' + partie.id, td_id: td.id, titre: partie.titre, chapitre: null,
          type: 'td', valeurs: {}, donnees: {}, corrige: cor, depend: depend,
          bonus: !!partie.bonus, bareme: bareme
        }
      };
    });
  }

  // ---------- Comparaison d'une réponse courte ----------
  // Nombre : virgule ou point décimal, espaces de milliers, signe − ou -.
  var RE_NOMBRE = '[\\u2212-]?\\s?\\d+(?:[ \\u00a0\\u202f]\\d{3}(?!\\d))*(?:[.,]\\d+)?';

  function lireNombre(s, ancre) {
    var m = new RegExp(ancre ? '^\\s*' + RE_NOMBRE : RE_NOMBRE).exec(s);
    if (!m) return null;
    var brut = m[0].replace(/[\s  ]/g, '').replace('−', '-').replace(',', '.');
    var valeur = parseFloat(brut);
    if (!isFinite(valeur)) return null;
    var reste = s.slice(m.index + m[0].length);
    // Unité juste après le nombre, exposant compris : m², m2, m³, m3 s'équivalent.
    var u = /^\s*([^\s\d,;.()=:+\-−*\/]+[23]?)(?!\d)/.exec(reste);
    var unite = u ? u[1].toLowerCase().replace(/²/g, '2').replace(/³/g, '3') : '';
    var dec = /[.,](\d+)$/.exec(m[0]);
    return { valeur: valeur, unite: unite, decimales: dec ? dec[1].length : 0, brut: m[0].trim() };
  }

  // Nombre de nombres distincts dans un texte (un « 2 » ou « 3 » collé à une unité, comme m2, est un exposant).
  function compterNombres(s) {
    var re = new RegExp(RE_NOMBRE, 'g');
    var n = 0, m;
    while ((m = re.exec(s))) {
      var avant = m.index > 0 ? s.charAt(m.index - 1) : '';
      if (/^[23]$/.test(m[0]) && /[A-Za-zµΩ°]/.test(avant)) continue;
      n++;
    }
    return n;
  }

  // Casse, accents, tirets/espaces, apostrophes et article initial (le/la/les/l').
  function normaliser(s) {
    var t = texte(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    t = t.replace(/['’`]/g, ' ').replace(/[-_–—]/g, ' ').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
    return t.replace(/^(les|le|la|l) /, '').trim();
  }

  // Formes acceptables de l'attendu : sans parenthèses, contenu des parenthèses, morceaux « / » ou « ou ».
  function variantes(attendu) {
    var sansParentheses = attendu.replace(/\([^)]*\)/g, ' ');
    var bases = [sansParentheses];
    var re = /\(([^)]*)\)/g, m;
    while ((m = re.exec(attendu))) bases.push(m[1]);
    var v = [attendu.replace(/[()]/g, ' ')];
    bases.forEach(function (base) {
      v.push(base);
      base.split(/\s*\/\s*|\s+ou\s+/i).forEach(function (morceau) { v.push(morceau); });
    });
    return v.map(normaliser).filter(function (x) { return x; });
  }

  // Attendu « nombre + unité » : hors parenthèses, un nombre suivi d'au plus un mot.
  var RE_ATTENDU_SIMPLE = new RegExp('^\\s*' + RE_NOMBRE + '(?:\\s*[^\\s\\d]\\S*)?\\s*$');

  function procheAvecTolerance(a, b) {
    return Math.abs(a - b) <= TOLERANCE * Math.abs(b) + 1e-9;
  }

  // Demi-unité de la dernière décimale écrite : « 63,47 » couvre [63,465 ; 63,475], « 1 250 »
  // couvre [1 249,5 ; 1 250,5]. Marge minuscule pour les erreurs d'arrondi du calcul flottant.
  function demiUnite(n) {
    return 0.5 * Math.pow(10, -n.decimales) + 1e-9 * Math.max(1, Math.abs(n.valeur));
  }

  // Point employé comme séparateur de milliers (« 1.250 » pour 1 250) : la valeur lue sans les
  // points, ou null si l'écriture n'a pas cette forme (groupes de 3 chiffres après chaque point).
  function sansPointsDeMilliers(brut) {
    var t = String(brut || '').replace(/\s/g, '').replace('\u2212', '-');
    if (!/^-?\d{1,3}(\.\d{3})+$/.test(t)) return null;
    return parseFloat(t.replace(/\./g, ''));
  }

  // Les deux nombres ne diffèrent que d'une puissance de 10 (changement d'unité plausible).
  function puissanceDeDix(a, b) {
    for (var k = 1; k <= 6; k++) {
      var f = Math.pow(10, k);
      if (procheAvecTolerance(a * f, b) || procheAvecTolerance(a, b * f)) return true;
    }
    return false;
  }

  // 'juste' | 'faux' | 'a_voir' : seuls un nombre différent ou une réponse vide donnent 'faux'.
  function comparerChamp(attendu, reponse) {
    var att = texte(attendu).trim();
    var rep = texte(reponse).trim();
    if (!rep) return 'faux';
    var na = lireNombre(att, true);
    if (na) {
      // Attendu composé (« 4 couches : enduit, béton… ») : seul le premier nombre serait comparé.
      if (!RE_ATTENDU_SIMPLE.test(att.replace(/\([^)]*\)/g, ' '))) return 'a_voir';
      var nr = lireNombre(rep, false);
      if (!nr || compterNombres(rep) !== 1) return 'a_voir'; // plusieurs nombres : la pré-correction tranche
      if (na.unite && nr.unite && na.unite !== nr.unite) return 'a_voir';
      // « juste » : à moins d'une demi-unité de la dernière décimale écrite de l'attendu (et dans
      // les 0,5 %). Au-delà de cette demi-unité mais dans les 0,5 % (« 63,5 » ou « 63,2 » pour
      // « 63,47 ») : à vérifier — arrondi trop tôt ou valeur voisine, l'enseignant tranche. Une
      // valeur plus précise que l'attendu et qui s'arrondit sur lui (« 2,4 » pour « 2 ») : à vérifier.
      var ecart = Math.abs(nr.valeur - na.valeur);
      var demi = demiUnite(na);
      var tolerance = TOLERANCE * Math.abs(na.valeur) + 1e-9;
      if (ecart <= Math.min(demi, tolerance)) return 'juste';
      if (ecart <= Math.max(demi, tolerance)) return 'a_voir';
      // « 1.250 » pour « 1 250 » : point de milliers à l'anglaise, pas une erreur de calcul.
      var milliers = sansPointsDeMilliers(nr.brut);
      if (milliers !== null && procheAvecTolerance(milliers, na.valeur)) return 'a_voir';
      // Unité d'un seul côté et nombres différents : l'étudiant a peut-être changé d'unité
      // (« 3600 mm » pour « 3,60 »). Réponse nue face à un attendu avec unité : seulement si
      // l'écart est un facteur 10, 100, 1000… (sinon « 64 » pour « 63,47 m² » est faux).
      if (nr.unite && !na.unite) return 'a_voir';
      if (na.unite && !nr.unite && puissanceDeDix(nr.valeur, na.valeur)) return 'a_voir';
      // Arrondi de l'étudiant (attendu arrondi à ses propres décimales) : à vérifier, pas faux.
      var p = Math.pow(10, nr.decimales);
      if (Math.abs(Math.round(na.valeur * p) / p - nr.valeur) < 1e-9) return 'a_voir';
      return 'faux';
    }
    var r = normaliser(rep);
    return r && variantes(att).indexOf(r) >= 0 ? 'juste' : 'a_voir';
  }

  // ---------- Correction automatique des champs courts ----------
  function corrigerAuto(privee, reponse) {
    var rep = reponse || {};
    var bareme = (privee && privee.bareme) || [];
    var depend = (privee && privee.depend) || {};
    var verdicts = {};
    bareme.forEach(function (c) {
      if (c.nature === 'champ') verdicts[c.id] = comparerChamp(c.attendu, rep[c.id]);
    });
    var decides = {};
    var aVoir = [];
    bareme.forEach(function (c) {
      if (c.nature !== 'champ') return;
      var amontFaux = (depend[c.id] || []).some(function (a) { return verdicts[a] === 'faux'; });
      var v = verdicts[c.id];
      if (amontFaux || v === 'a_voir') { aVoir.push(c.id); return; }
      var juste = v === 'juste';
      decides[c.id] = {
        points_obtenus: juste ? c.points : 0,
        statut: juste ? 'valide' : 'invalide',
        justification: 'Comparaison automatique : ' + c.attendu + ' attendu.'
      };
    });
    return { decides: decides, a_voir: aVoir };
  }

  // ---------- Dédoublonnage des erreurs d'une copie ----------
  // Étiquette d'erreur normalisée (casse, apostrophes, espaces, ponctuation finale) ; aussi
  // utilisée par DevoirSuivi.cleErreur pour regrouper les erreurs de l'écran de suivi.
  function cleErreur(etiquette) {
    return String(etiquette || '').toLowerCase().replace(/[’‘ʼ`´]/g, "'").replace(/\s+/g, ' ').trim().replace(/[.;:!]+$/, '').trim();
  }

  // fiches d'une copie ; ne modifie pas l'entrée, renvoie les points à rendre. Chaque change
  // nomme la partie où l'erreur a été comptée la première fois (deja_comptee_dans).
  function dedoublonner(fiches) {
    var tri = (fiches || []).slice().sort(function (a, b) { return a.rang - b.rang; });
    var vues = {};
    var changes = [];
    tri.forEach(function (f) {
      if (!f.ia || !Array.isArray(f.ia.erreurs)) return;
      var erreurs = f.ia.erreurs.filter(function (e) { return !e.propagee; });
      var criteresNouveaux = {};
      erreurs.forEach(function (e) {
        if (vues[cleErreur(e.etiquette)]) return;
        (e.critere_ids || []).forEach(function (id) { criteresNouveaux[id] = true; });
      });
      var rendus = {};
      erreurs.forEach(function (e) {
        if (!vues[cleErreur(e.etiquette)]) return;
        (e.critere_ids || []).forEach(function (id) {
          if (criteresNouveaux[id] || rendus[id]) return;
          var crit = ((f.finale && f.finale.criteres) || []).filter(function (c) { return c.critere_id === id; })[0];
          if (!crit || crit.points_obtenus >= crit.points_max) return;
          rendus[id] = true;
          changes.push({
            attribution_id: f.attribution_id, critere_id: id, etiquette: e.etiquette, avant: crit.points_obtenus, apres: crit.points_max,
            deja_comptee_dans: vues[cleErreur(e.etiquette)].attribution_id
          });
        });
      });
      // Une erreur qui ne fait perdre aucun critère n'a rien coûté : elle n'est pas « déjà vue ».
      erreurs.forEach(function (e) {
        var k = cleErreur(e.etiquette);
        if (!vues[k] && (e.critere_ids || []).length) vues[k] = { attribution_id: f.attribution_id };
      });
    });
    return changes;
  }

  // ---------- Erreurs montrées à l'étudiant ----------
  // Une erreur relevée n'est publiée que si elle a coûté des points dans la note finale :
  // au moins un de ses critères a perdu des points dans une fiche comptée. Une erreur dont les
  // points ont été rendus (dédoublonnage, enseignant) ou propagée ne l'est pas.
  function erreurPubliee(e, fiche) {
    if (!e || e.propagee === true || !fiche || fiche.compte_dans_note === false) return false;
    var criteres = (fiche.finale && fiche.finale.criteres) || [];
    return (Array.isArray(e.critere_ids) ? e.critere_ids : []).some(function (id) {
      var c = criteres.filter(function (k) { return k.critere_id === id; })[0];
      return !!c && c.points_obtenus < c.points_max;
    });
  }

  // ---------- Note du TD ----------
  // Fiches comptées : le bonus s'ajoute aux points seulement ; note sur 20, plafonnée, au demi-point.
  function noteTd(fiches) {
    var points = 0, max = 0;
    (fiches || []).forEach(function (f) {
      if (!f.compte_dans_note || !f.finale) return;
      points += f.finale.note || 0;
      if (!f.bonus) max += f.finale.note_max || 0;
    });
    var note = max > 0 ? Math.min(20, Math.round(points / max * 20 * 2) / 2) : 0;
    return { note: note, points: points, points_max: max };
  }

  return {
    validerLot: validerLot,
    attributionsTd: attributionsTd,
    comparerChamp: comparerChamp,
    corrigerAuto: corrigerAuto,
    cleErreur: cleErreur,
    dedoublonner: dedoublonner,
    erreurPubliee: erreurPubliee,
    noteTd: noteTd
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirTd;
