// Copie à rendre en PDF, une par étudiant (2026-12-19, remplace le rapport du devoir) : l'étudiant
// ne voit rien de ses évaluations sur le site ; l'enseignant imprime (ou enregistre en PDF) sa copie
// corrigée et la lui rend. Spec : docs/superpowers/specs/2026-12-18-correction-telephone-bareme-papier-design.md §5.4, §6.5.
// Ouverte depuis la relecture (DevoirCorrection), pour une copie validée seulement : une page
// imprimable s'ouvre dans une nouvelle fenêtre et l'impression se lance. Sur iPhone, l'aperçu
// d'impression s'enregistre en PDF (bouton de partage, « Enregistrer dans Fichiers »).
// Contenu : en-tête (nom, classe, devoir, date, note sur 20), puis par exercice, dans l'ordre de la
// copie (questions de cours en tête) : énoncé de la variante de l'étudiant, sa réponse (équations
// rendues par KaTeX, jamais de LaTeX brut), critères ✓ / ½ / ✗ (paliers ✓ / ¾ / ½ / ✗) avec leurs
// points, total de l'exercice (dossier ramené sur 6), puis le corrigé de sa variante.
// Mise en page : charte des cours BTS FED (BTS_FED/cours/template/fiche-template.typ), reprise du
// rapport retiré — bandeau orange, titre noir, encadré gris, logo du lycée, pied de page, Segoe UI.
// Document autonome (nouvelle fenêtre, sans styles.css) : sa palette est déclarée une fois, en
// variables CSS, dans PALETTE ci-dessous.
// `construire(donnees)` est pur (testable sous Node : `node scripts/test-devoir-copie-pdf.js`).
var DevoirCopiePdf = (function () {
  'use strict';

  // Charte des cours (fiche-template.typ : c-marque-orange, c-marque-noir, c-sit).
  var PALETTE = ':root{--r-orange:#D6752B;--r-noir:#171717;--r-gris:#6B7280;--r-gris-clair:#F3F4F6;' +
    '--r-bord:#D1D5DB;--r-ok:#16A34A;--r-ko:#DC2626;--r-avert:#B45309;--r-fond:#FFFFFF}';
  // Feuille de KaTeX : même version que index.html (les équations sont rendues par la page qui ouvre
  // la copie, katex.renderToString ; la nouvelle fenêtre n'a besoin que des styles et des polices).
  var KATEX_CSS = 'https://cdn.jsdelivr.net/npm/katex@0.16.47/dist/katex.min.css';

  var TYPES = { entrainement: 'Entraînement', td: 'Séance de TD' };
  // Choix d'un critère (barème papier, DevoirEngine.ECHELLES) → symbole et classe de couleur.
  var SYMBOLES = { valide: '✓', partiel: '½', invalide: '✗', absent: '✗', tout: '✓', trois_quarts: '¾', moitie: '½', zero: '✗' };
  var CLASSES = { valide: 'ok', tout: 'ok', partiel: 'part', trois_quarts: 'part', moitie: 'part', invalide: 'ko', absent: 'ko', zero: 'ko' };
  var MEDIA_SUR = /^(https?:\/\/|\/|media\/)/;

  // Échappement, virgule française et horodatages : js/devoir/devoirOutils.js.
  function esc(s) { return DevoirOutils.esc(s); }
  function fr(x) { return DevoirOutils.fr(x); }
  function ms(ts) { return DevoirOutils.ms(ts); }
  function nombre(x) { return typeof x === 'number' && isFinite(x) ? x : 0; }
  function dateFr(m) {
    if (!m) return '';
    var d = new Date(m);
    var z = function (n) { return (n < 10 ? '0' : '') + n; };
    return z(d.getDate()) + '/' + z(d.getMonth() + 1) + '/' + d.getFullYear();
  }

  function symbole(choix) { return SYMBOLES[choix] || ''; }

  // Total d'un exercice : « 4 / 5 » ; dossier plafonné : « 15,5 / 21 → 4,4 / 6 » (ramené au dixième).
  function total(finale, plafond) {
    var note = nombre(finale && finale.note);
    var max = nombre(finale && finale.note_max);
    var t = fr(note) + ' / ' + fr(max);
    if (plafond > 0 && max > 0 && plafond !== max) t += ' → ' + fr(Math.round(note * plafond / max * 10) / 10) + ' / ' + fr(plafond);
    return t;
  }

  // Nom proposé au PDF (titre de la page) : « Devoir-Acoustique-appliquee-EL-HAMRI-Yanis ».
  function sansAccents(t) {
    return String(t || '').replace(/œ/g, 'oe').replace(/Œ/g, 'OE').replace(/æ/g, 'ae').replace(/Æ/g, 'AE').replace(/ß/g, 'ss')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  function nomFichier(session, etudiant) {
    var titre = sansAccents(session && session.titre);
    var nom = sansAccents(etudiant && etudiant.nom);
    return [/^devoir(-|$)/i.test(titre) ? '' : 'Devoir', titre, nom].filter(Boolean).join('-');
  }

  // Bandeau du haut : « BTS FED · Devoir · Chapitre 05 » (comme les cours).
  function surtitre(session) {
    var chapitres = [];
    if (session.chapitre) chapitres.push(session.chapitre);
    (session.exercices || []).forEach(function (x) { if (x && x.chapitre && chapitres.indexOf(x.chapitre) < 0) chapitres.push(x.chapitre); });
    var type = TYPES[session.type] || 'Devoir';
    if (!chapitres.length) return 'BTS FED · ' + type;
    return 'BTS FED · ' + type + ' · Chapitre' + (chapitres.length > 1 ? 's ' : ' ') + chapitres.join(', ');
  }

  // ── Formules ───────────────────────────────────────────────────────────────
  function equation(latex, enLigne) {
    if (typeof DevoirEquation !== 'undefined') return DevoirEquation.htmlEquation(latex, enLigne);
    return esc(latex);
  }
  function decoderEntites(t) {
    return t.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, '\'').replace(/&amp;/g, '&');
  }
  // Morceau de texte (hors balise) d'un HTML de la banque : « $$…$$ » et « $…$ » rendus (KaTeX, ou
  // repli lisible), « \$ » est un dollar écrit. Un « $ » resté seul s'écrit &#36; (jamais de LaTeX brut).
  function texteFormules(t) {
    var sortie = '';
    var i = 0;
    while (i < t.length) {
      var c = t.charAt(i);
      if (c === '\\' && t.charAt(i + 1) === '$') { sortie += '&#36;'; i += 2; continue; }
      if (c !== '$') { sortie += c; i++; continue; }
      var double = t.charAt(i + 1) === '$';
      var debut = i + (double ? 2 : 1);
      var fin = t.indexOf(double ? '$$' : '$', debut);
      while (fin !== -1 && t.charAt(fin - 1) === '\\') fin = t.indexOf(double ? '$$' : '$', fin + 1);
      var latex = fin === -1 ? '' : t.slice(debut, fin).trim();
      if (!latex) { sortie += '&#36;'; i++; continue; }
      sortie += double ? '<div class="p-eq">' + equation(decoderEntites(latex), false) + '</div>' : equation(decoderEntites(latex), true);
      i = fin + (double ? 2 : 1);
    }
    return sortie;
  }
  // HTML rédigé par l'enseignant (énoncé, corrigé de la banque) : non échappé, comme dans la
  // relecture ; seules ses formules sont rendues. Une formule coupée par une balise n'est pas
  // reconnue (comme le rendu automatique de KaTeX sur le site).
  function formules(html) {
    return String(html === undefined || html === null ? '' : html).split(/(<[^>]*>)/).map(function (m) {
      return m.charAt(0) === '<' ? m : texteFormules(m);
    }).join('');
  }
  // Réponse de l'étudiant : texte échappé, équations rendues (DevoirEquation, comme la relecture).
  function reponse(texte) {
    if (typeof DevoirEquation !== 'undefined') return DevoirEquation.htmlReponse(texte, {});
    return esc(texte);
  }

  // ── Données d'une copie ────────────────────────────────────────────────────
  // Note finale validée, ou null.
  function noteValidee(prive) {
    var c = prive && prive.correction;
    return c && c.statut === 'validee' && typeof c.note_finale === 'number' ? c.note_finale : null;
  }

  // Exercices notés de la copie, questions de cours en tête puis par rang : { a, pa, fiche }.
  // Un exercice invalidé, un remplacement annulé ou une fiche non comptée n'y figure pas.
  function exercicesDe(copie, prive, fiches) {
    var privees = (prive && prive.attributions) || {};
    return (copie.attributions || []).filter(function (a) { return a && a.statut !== 'invalidee' && a.statut !== 'remplacement_annule'; })
      .map(function (a) {
        var fiche = (fiches || []).find(function (f) { return f && f.id === a.id; }) || null;
        return { a: a, pa: privees[a.id] || {}, fiche: fiche && fiche.finale ? fiche : null, nonComptee: !!fiche && fiche.compte_dans_note === false };
      })
      .filter(function (x) { return !x.nonComptee; })
      .sort(function (x, y) { return (y.a.cours ? 1 : 0) - (x.a.cours ? 1 : 0) || (x.a.rang || 0) - (y.a.rang || 0); });
  }

  function plafondDe(x) {
    var f = x.fiche;
    var p = (f && f.plafond) || (f && f.finale && f.finale.plafond) || x.pa.plafond;
    return typeof p === 'number' && p > 0 ? p : null;
  }

  function libelle(copie, a) {
    if (a.cours) return DevoirEngine.COURS.titre;
    if (a.dossier) return DevoirEngine.libelleAttribution(a);
    var base = DevoirEngine.libelleAttribution(copie.type === 'entrainement' && copie.numero ? { rang: copie.numero } : a);
    return base + (a.titre ? ' — ' + a.titre : '');
  }

  // ── Rendu ──────────────────────────────────────────────────────────────────
  // Critère : symbole (choix du barème papier ; rien pour un ancien barème), libellé, points.
  function htmlCritere(c, bareme, sansPrefixe) {
    var b = (bareme || []).find(function (x) { return x && x.id === c.critere_id; }) || {};
    var echelle = c.echelle || b.echelle;
    var s = echelle ? symbole(c.choix) : '';
    var label = String(c.label || b.label || c.critere_id || '');
    if (sansPrefixe) label = label.replace(/^Q\d+\s*—\s*/, '');
    return '<tr><td class="p-symbole' + (s ? ' p-symbole--' + CLASSES[c.choix] : '') + '">' + esc(s) + '</td>' +
      '<td>' + esc(label) + '</td>' +
      '<td class="p-num">' + esc(fr(nombre(c.points_obtenus))) + ' / ' + esc(fr(nombre(c.points_max))) + '</td></tr>';
  }
  function htmlCriteres(criteres, bareme, sansPrefixe) {
    if (!criteres.length) return '';
    return '<table class="p-table"><tbody>' + criteres.map(function (c) { return htmlCritere(c, bareme, sansPrefixe); }).join('') + '</tbody></table>';
  }

  function htmlBloc(b, texte) {
    var vide = !String(texte || '').trim();
    return '<div class="p-bloc"><div class="p-bloc-label">' + esc(b.label) + '</div>' +
      '<div class="p-bloc-texte' + (vide ? ' p-vide' : '') + '">' + (vide ? 'Sans réponse.' : reponse(texte)) + '</div></div>';
  }

  function htmlMedias(a) {
    return (a.medias || []).map(function (m) {
      if (m && m.type === 'image' && MEDIA_SUR.test(m.ref || '')) {
        return '<figure class="p-media"><img src="' + esc(m.ref) + '" alt="' + esc(m.legende || 'Illustration de l\'énoncé') + '">' + (m.legende ? '<figcaption>' + esc(m.legende) + '</figcaption>' : '') + '</figure>';
      }
      return m && m.legende ? '<p class="p-meta">' + esc(m.legende) + '</p>' : '';
    }).join('');
  }

  // Corrigé d'une variante (ou d'une question de dossier) : résultat, étapes, éléments, réponse rédigée.
  function htmlCorrige(c, elements) {
    if (!c) return '';
    var parts = [];
    if (c.valeur_affichee !== undefined && c.valeur_affichee !== null && String(c.valeur_affichee) !== '') {
      parts.push('<p class="p-resultat">Résultat attendu : <strong>' + esc(c.valeur_affichee) + (c.unite ? ' ' + esc(c.unite) : '') + '</strong></p>');
    }
    if ((c.etapes || []).length) parts.push('<ol class="p-etapes">' + c.etapes.map(function (s) { return '<li>' + formules(s) + '</li>'; }).join('') + '</ol>');
    var els = (elements || []).filter(function (el) { return el && (el.attendu || el.label); });
    if (els.length) {
      parts.push('<div class="p-sous-titre">Éléments attendus</div><ul class="p-elements">' + els.map(function (el) {
        return '<li>' + (el.label ? '<strong>' + esc(String(el.label).replace(/^Q\d+\s*—\s*/, '')) + '</strong> — ' : '') + formules(el.attendu) + '</li>';
      }).join('') + '</ul>');
    }
    if (c.reponse_modele) parts.push('<div class="p-sous-titre">Réponse rédigée</div><p class="p-modele">' + formules(c.reponse_modele) + '</p>');
    return parts.length ? '<div class="p-corrige"><div class="p-corrige-titre">Corrigé</div>' + parts.join('') + '</div>' : '';
  }

  // Énoncé imprimé. Questions de cours : l'intro figée dans la copie au tirage (« compte pour 4 sur
  // 20 » avant le barème papier) n'est pas imprimée, le barème 3 × 1 point est déjà visible. Les
  // données de la copie ne sont jamais modifiées.
  function enonceImprime(a) {
    var t = String((a && a.enonce) || '');
    return a && a.cours ? t.replace(/<p class="de-cours-intro">[\s\S]*?<\/p>/g, '') : t;
  }

  function htmlExercice(copie, x) {
    var a = x.a;
    var f = x.fiche;
    var finale = f ? f.finale : null;
    var criteres = (finale && finale.criteres) || [];
    var bareme = x.pa.bareme || [];
    var corrige = x.pa.corrige || null;
    var reponses = ((copie.reponses || {})[a.id] || {}).blocs || {};
    var tete = '<div class="p-ex-titre"><span>' + esc(libelle(copie, a)) + '</span>' +
      (finale ? '<span class="p-ex-note">' + esc(total(finale, plafondDe(x))) + '</span>' : '') + '</div>';
    var corps;
    // Dossier d'un bloc : contexte, puis chaque question avec la réponse, ses critères et son corrigé ;
    // le choix des données (critère sans question) à la fin.
    if (a.dossier && Array.isArray(a.questions) && a.questions.length) {
      var detail = (corrige && corrige.questions) || [];
      var elements = (corrige && corrige.elements) || [];
      corps = '<div class="p-enonce">' + formules(a.contexte || '') + '</div>' + htmlMedias(a) +
        a.questions.map(function (q, i) {
          var n = q.numero || i + 1;
          var bloc = (a.blocs || []).find(function (b) { return b.id === q.id; }) || { id: q.id, label: 'Réponse à la question ' + n };
          var c = detail.find(function (d) { return d && d.numero === n; }) || null;
          return '<div class="p-question"><div class="p-question-titre">Question ' + esc(n) + '</div>' +
            '<div class="p-enonce">' + formules(q.enonce) + '</div>' +
            htmlBloc(bloc, reponses[bloc.id]) +
            htmlCriteres(criteres.filter(function (k) { return k.bloc === q.id; }), bareme, true) +
            htmlCorrige(c, elements.filter(function (el) { return el.bloc === q.id; })) +
          '</div>';
        }).join('') +
        htmlCriteres(criteres.filter(function (k) { return !k.bloc || !a.questions.some(function (q) { return q.id === k.bloc; }); }), bareme, false);
    } else {
      corps = '<div class="p-enonce">' + formules(enonceImprime(a)) + '</div>' + htmlMedias(a) +
        (a.blocs || []).map(function (b) { return htmlBloc(b, reponses[b.id]); }).join('') +
        htmlCriteres(criteres, bareme, false) +
        htmlCorrige(corrige, corrige && corrige.elements);
    }
    if (!finale) corps += '<p class="p-vide">Pas de correction pour cet exercice.</p>';
    return '<section class="p-ex">' + tete + corps + '</section>';
  }

  // donnees : { session, classe, etudiant, copie, prive, fiches, base }
  // base : préfixe des images et des liens relatifs (« https://site/ » dans le navigateur, « » dans les tests).
  function construire(donnees) {
    var d = donnees || {};
    var session = d.session || {};
    var copie = d.copie || {};
    var prive = d.prive || {};
    var etudiant = d.etudiant || { nom: copie.nom };
    var classe = (d.classe && (d.classe.nom || (typeof d.classe === 'string' ? d.classe : ''))) || session.classe_nom || '';
    var base = d.base === undefined ? '/' : d.base;
    var note = noteValidee(prive);
    var date = ms(copie.rendue_a) || ms(session.lancee_a) || ms(session.ouverte_a) || ms(session.created_at);
    var exercices = exercicesDe(copie, prive, d.fiches || []);
    var symboles = exercices.some(function (x) {
      return ((x.fiche && x.fiche.finale.criteres) || []).some(function (c) { return c && c.echelle && symbole(c.choix); });
    });

    var infos = [
      ['Étudiant', etudiant.nom || copie.nom || ''],
      ['Classe', classe],
      ['Date', dateFr(date)]
    ].filter(function (x) { return x[1] !== ''; });

    return '<!doctype html><html lang="fr"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">' +
      (base ? '<base href="' + esc(base) + '">' : '') +
      '<title>' + esc(nomFichier(session, etudiant)) + '</title>' +
      // Empreinte SRI de la feuille (DevoirOutils.SRI) : même contrôle que dans les pages du site.
      '<link rel="stylesheet" href="' + KATEX_CSS + '"' + DevoirOutils.attributsSri(KATEX_CSS) + '>' +
      '<style>' + PALETTE + STYLES + piedDePage(session, etudiant) + '</style></head><body>' +
      '<header class="p-entete"><div><div class="p-surtitre">' + esc(surtitre(session)) + '</div>' +
        '<h1 class="p-h1">' + esc(session.titre || 'Devoir') + '</h1></div>' +
        '<img class="p-logo" src="' + esc(base) + 'images/devoir/logo_lycee.jpg" alt="Lycée Gaudier-Brzeska"></header>' +
      '<div class="p-filet"></div>' +
      '<div class="p-encadre"><div class="p-infos">' + infos.map(function (x) { return '<span><strong>' + esc(x[0]) + ' :</strong> ' + esc(x[1]) + '</span>'; }).join('') + '</div>' +
        '<div class="p-note"><span class="p-note-label">Note</span><span class="p-note-valeur">' + (note === null ? '—' : esc(fr(note)) + ' / 20') + '</span></div></div>' +
      (symboles ? '<p class="p-legende"><span class="p-symbole--ok">✓</span> tous les points · <span class="p-symbole--part">¾</span> trois quarts · <span class="p-symbole--part">½</span> la moitié · <span class="p-symbole--ko">✗</span> aucun point</p>' : '') +
      '<p class="p-aide no-print">Pour l\'enregistrer : dans la fenêtre d\'impression, choisissez « Enregistrer au format PDF » ; sur iPhone, touchez le bouton de partage de l\'aperçu, puis « Enregistrer dans Fichiers ». ' +
        '<button type="button" onclick="window.print()">Imprimer / enregistrer en PDF</button></p>' +
      (exercices.length ? exercices.map(function (x) { return htmlExercice(copie, x); }).join('') : '<p class="p-vide">Aucun exercice corrigé.</p>') +
      // Impression une fois les images et les polices (KaTeX) chargées.
      '<script>window.addEventListener("load",function(){var im=[].slice.call(document.images);var f=document.fonts&&document.fonts.ready?document.fonts.ready:0;' +
        'Promise.all(im.map(function(i){return i.complete?0:new Promise(function(r){i.onload=i.onerror=r;});}).concat([f])).then(function(){setTimeout(function(){window.print();},200);});});<\/script>' +
      '</body></html>';
  }

  var STYLES =
    '@page{size:A4;margin:16mm 15mm 20mm 15mm}' +
    '*{box-sizing:border-box}body{font-family:"Segoe UI",Arial,sans-serif;font-size:10.5pt;color:var(--r-noir);background:var(--r-fond);margin:0 auto;max-width:190mm;padding:10mm 4mm 24mm;line-height:1.45;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
    '.p-entete{display:flex;justify-content:space-between;align-items:flex-start;gap:10mm}' +
    '.p-surtitre{color:var(--r-orange);font-weight:700;font-size:8.5pt;margin-bottom:4mm}' +
    '.p-h1{font-size:16pt;margin:0;font-weight:700}' +
    '.p-logo{height:17mm}' +
    '.p-filet{border-top:1pt solid var(--r-orange);margin:4mm 0}' +
    '.p-encadre{background:var(--r-gris-clair);border:0.5pt solid var(--r-bord);border-radius:4pt;padding:3mm 4mm;display:flex;justify-content:space-between;align-items:center;gap:6mm;margin-bottom:3mm;break-inside:avoid}' +
    '.p-infos{display:flex;flex-direction:column;gap:1mm}' +
    '.p-note{display:flex;flex-direction:column;align-items:flex-end}' +
    '.p-note-label{font-size:8.5pt;color:var(--r-gris);font-weight:700}' +
    '.p-note-valeur{font-size:18pt;font-weight:700;color:var(--r-orange);white-space:nowrap}' +
    '.p-legende{font-size:9pt;color:var(--r-gris);margin:0 0 4mm}' +
    '.p-ex{margin:0 0 6mm}' +
    '.p-ex-titre{background:var(--r-orange);color:var(--r-fond);font-size:12pt;font-weight:700;padding:1.5mm 3mm;border-radius:3pt;margin:5mm 0 3mm;display:flex;justify-content:space-between;gap:4mm;break-after:avoid;break-inside:avoid}' +
    '.p-ex-note{white-space:nowrap}' +
    '.p-enonce{margin:0 0 3mm}.p-enonce p{margin:0 0 2mm}' +
    '.p-question{border-left:3pt solid var(--r-noir);padding:0 0 0 3mm;margin:0 0 4mm}' +
    '.p-question-titre{font-weight:700;margin:0 0 1.5mm;break-after:avoid}' +
    '.p-media{margin:0 0 3mm;text-align:center;break-inside:avoid}.p-media img{max-width:100%;max-height:90mm}.p-media figcaption{font-size:9pt;color:var(--r-gris)}' +
    '.p-bloc{border:0.5pt solid var(--r-bord);border-radius:3pt;padding:2mm 3mm;margin:0 0 2mm;break-inside:avoid}' +
    '.p-bloc-label{font-size:8.5pt;color:var(--r-gris);font-weight:700;margin-bottom:1mm}' +
    '.p-bloc-texte{white-space:pre-wrap;overflow-wrap:anywhere}' +
    '.dv-eq-ligne,.p-eq{margin:1mm 0;overflow:hidden}.dv-eq-ligne .katex-display,.p-eq .katex-display{margin:0.5mm 0;text-align:left}' +
    '.dv-eq-inline .katex{white-space:normal}' +
    '.dv-eq-repli{font-family:"Cambria Math","Times New Roman",serif}' +
    '.p-table{width:100%;border-collapse:collapse;margin:2mm 0 3mm}' +
    '.p-table td{border-bottom:0.5pt solid var(--r-bord);padding:1.2mm 2mm;text-align:left;vertical-align:top;font-size:10pt}' +
    '.p-table tr{break-inside:avoid}' +
    '.p-symbole{width:7mm;text-align:center!important;font-weight:700;font-size:11pt}' +
    '.p-symbole--ok{color:var(--r-ok);font-weight:700}.p-symbole--part{color:var(--r-avert);font-weight:700}.p-symbole--ko{color:var(--r-ko);font-weight:700}' +
    '.p-num{text-align:right!important;white-space:nowrap;width:20mm}' +
    '.p-corrige{background:var(--r-gris-clair);border-left:3pt solid var(--r-orange);border-radius:0 3pt 3pt 0;padding:2mm 4mm;margin:2mm 0 3mm}' +
    '.p-corrige-titre{font-weight:700;color:var(--r-orange);margin-bottom:1mm;break-after:avoid}' +
    '.p-resultat{margin:0 0 1.5mm}' +
    '.p-etapes,.p-elements{margin:0 0 1.5mm;padding-left:5mm}.p-etapes li,.p-elements li{margin-bottom:1mm;break-inside:avoid}' +
    '.p-sous-titre{font-size:9pt;font-weight:700;color:var(--r-gris);margin:1.5mm 0 0.5mm;break-after:avoid}' +
    '.p-modele{margin:0}' +
    '.p-meta{color:var(--r-gris);font-size:9pt}' +
    '.p-vide{color:var(--r-gris);font-style:italic}' +
    '.p-aide{font-size:9pt;color:var(--r-gris);background:var(--r-gris-clair);padding:2mm 3mm;border-radius:3pt}' +
    '@media print{.no-print{display:none}body{padding:0;max-width:none}}';

  // Pied de page des cours (filet orange, numéro de page au centre), dans les marges de la page :
  // répété sur chaque page par le navigateur (Chrome, Edge ; Safari l'ignore). Texte seul.
  function piedDePage(session, etudiant) {
    // Chaîne CSS sûre : ni guillemet, ni barre oblique inverse, ni chevron (« </style> »), ni retour à la ligne.
    var chaine = function (t) { return '"' + String(t).replace(/["\\<>\r\n]/g, ' ') + '"'; };
    // Les boîtes de marge ne voient pas les variables de :root : couleurs de PALETTE recopiées.
    var boite = 'font:8pt "Segoe UI",Arial,sans-serif;color:#6B7280;border-top:0.6pt solid #D6752B;vertical-align:top;padding-top:2mm';
    return '@page{' +
      '@bottom-left{content:' + chaine((session.titre || '') + ' · ' + ((etudiant && etudiant.nom) || '')) + ';' + boite + ';text-align:left}' +
      '@bottom-center{content:"Page " counter(page) " / " counter(pages);' + boite + ';text-align:center}' +
      '@bottom-right{content:"Lycée Gaudier-Brzeska";' + boite + ';text-align:right}}';
  }

  // Navigateur : ouvre la copie à rendre d'un étudiant (appel direct depuis un clic : sur iPhone,
  // une fenêtre ouverte hors d'un geste de l'utilisateur est bloquée).
  function ouvrir(donnees) {
    var fenetre = window.open('', '_blank');
    if (!fenetre) { DevoirOutils.toast('Fenêtre bloquée : autorisez les fenêtres surgissantes pour ce site.', 'error'); return false; }
    var html = construire(Object.assign({ base: window.location.origin + '/' }, donnees));
    fenetre.document.open();
    fenetre.document.write(html);
    fenetre.document.close();
    return true;
  }

  return { construire: construire, ouvrir: ouvrir, nomFichier: nomFichier, symbole: symbole, total: total, surtitre: surtitre, formules: formules };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirCopiePdf;
