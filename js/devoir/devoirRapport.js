// Rapport détaillé d'un devoir (évaluation ou séance de TD), à télécharger en PDF
// par l'enseignant pour l'archiver chez lui (demande de Dylan du 2026-11-30 : « je le télécharge
// moi-même », pas d'e-mail). Ouvert depuis la liste des copies (DevoirCorrection) : une page
// imprimable s'ouvre, le navigateur l'enregistre en PDF (« Enregistrer au format PDF »).
// Seules les copies validées par l'enseignant y figurent en détail ; une copie non validée n'a
// ni note ni commentaire dans le rapport.
// Mise en page : charte des cours BTS FED (BTS_FED/cours/template/fiche-template.typ) — bandeau
// orange du lycée, titre noir, encadré gris, pied de page à deux logos, Segoe UI. Le rapport est un
// document autonome (nouvelle fenêtre, sans styles.css) : sa palette est donc déclarée une fois,
// en variables CSS, dans PALETTE ci-dessous.
// `construire(donnees)` est pur (testable sous Node : `node scripts/test-devoir-rapport.js`).
var DevoirRapport = (function () {
  'use strict';

  // Charte des cours (fiche-template.typ : c-marque-orange, c-marque-noir, c-sit).
  var PALETTE = ':root{--r-orange:#D6752B;--r-noir:#171717;--r-brun:#92400E;--r-gris:#6B7280;--r-gris-clair:#F3F4F6;' +
    '--r-bord:#D1D5DB;--r-ok:#16A34A;--r-ko:#DC2626;--r-avert:#B45309;--r-fond:#FFFFFF}';

  var STATUTS = { rendue: 'rendue', rendue_auto: 'rendue (temps écoulé)', verrouillee: 'verrouillée', en_cours: 'en cours', connecte: 'en cours', en_attente: 'salle d\'attente' };
  var TYPES = { td: 'Séance de TD' };

  function esc(s) {
    return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // Virgule française, deux décimales au plus.
  function fr(x) { return String(Math.round(Number(x) * 100) / 100).replace('.', ','); }
  // Horodatage Firestore (navigateur), objet {seconds} ou nombre de millisecondes (tests).
  function ms(ts) {
    if (!ts) return 0;
    if (typeof ts === 'number') return ts;
    if (typeof ts.toMillis === 'function') return ts.toMillis();
    if (typeof ts.seconds === 'number') return ts.seconds * 1000;
    return 0;
  }
  function dateFr(m) {
    if (!m) return '';
    var d = new Date(m);
    var z = function (n) { return (n < 10 ? '0' : '') + n; };
    return z(d.getDate()) + '/' + z(d.getMonth() + 1) + '/' + d.getFullYear();
  }
  function dateIso(m) {
    var d = new Date(m || Date.now());
    var z = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate());
  }

  // Bandeau du haut : « BTS FED · Chapitre 05 » (comme les cours), ou le type de séance.
  function surtitre(session) {
    var chapitres = [];
    if (session.chapitre) chapitres.push(session.chapitre);
    (session.exercices || []).forEach(function (x) { if (x.chapitre && chapitres.indexOf(x.chapitre) < 0) chapitres.push(x.chapitre); });
    var type = TYPES[session.type] || 'Devoir';
    if (!chapitres.length) return 'BTS FED · ' + type;
    return 'BTS FED · ' + type + ' · Chapitre' + (chapitres.length > 1 ? 's ' : ' ') + chapitres.join(', ');
  }

  // Note finale validée d'une copie, ou null.
  function noteValidee(prive) {
    var c = prive && prive.correction;
    return c && c.statut === 'validee' && typeof c.note_finale === 'number' ? c.note_finale : null;
  }

  // Attributions notées d'une copie, dans l'ordre, avec leur fiche validée.
  function exercicesDe(copie, fiches) {
    return (copie.attributions || []).filter(function (a) { return a.statut !== 'invalidee'; })
      .slice().sort(function (a, b) { return (a.rang || 0) - (b.rang || 0); })
      .map(function (a) {
        var fiche = fiches.find(function (f) { return f.copie_id === copie.id && f.id === a.id; }) || null;
        return { a: a, fiche: fiche && fiche.finale ? fiche : null };
      });
  }

  function statistiques(notes) {
    if (!notes.length) return null;
    var somme = notes.reduce(function (s, n) { return s + n; }, 0);
    return { moyenne: somme / notes.length, min: Math.min.apply(null, notes), max: Math.max.apply(null, notes) };
  }

  // Taux de réussite par exercice (ou partie) : regroupés par rang, sur les fiches validées comptées.
  function parExercice(copies, fiches, prives) {
    var groupes = {};
    copies.forEach(function (c) {
      if (noteValidee(prives[c.id]) === null) return;
      exercicesDe(c, fiches).forEach(function (x) {
        if (!x.fiche || x.fiche.compte_dans_note === false || !x.fiche.finale.note_max) return;
        var cle = String(x.a.rang || 0);
        var g = groupes[cle] || (groupes[cle] = { rang: x.a.rang || 0, cours: !!x.a.cours, titres: [], points: 0, max: 0, n: 0 });
        if (x.a.titre && g.titres.indexOf(x.a.titre) < 0) g.titres.push(x.a.titre);
        g.points += x.fiche.finale.note;
        g.max += x.fiche.finale.note_max;
        g.n++;
      });
    });
    return Object.keys(groupes).map(function (k) { return groupes[k]; }).sort(function (a, b) { return a.rang - b.rang; });
  }

  function htmlCritere(c) {
    return '<tr><td>' + esc(c.label) + '</td><td class="r-num">' + esc(fr(c.points_obtenus)) + ' / ' + esc(fr(c.points_max)) + '</td></tr>';
  }

  function htmlEtudiant(copie, note, fiches, libelleExercice) {
    var blocs = exercicesDe(copie, fiches).map(function (x) {
      var f = x.fiche;
      // Questions de cours (2026-12-12) : « Questions de cours (4 points sur 20) », sans numéro.
      var tete = '<div class="r-ex-titre">' + (x.a.cours ? esc(x.a.titre || 'Questions de cours') + ' (' + esc(typeof DevoirEngine !== 'undefined' ? DevoirEngine.COURS.points : 4) + ' points sur 20)'
        : esc(libelleExercice) + ' ' + esc(x.a.rang) + (x.a.titre ? ' — ' + esc(x.a.titre) : '')) +
        (f ? '<span class="r-ex-note">' + esc(fr(f.finale.note)) + ' / ' + esc(fr(f.finale.note_max)) + (f.compte_dans_note === false ? ' · non compté' : '') + '</span>' : '') + '</div>';
      if (!f) return '<div class="r-ex">' + tete + '<p class="r-vide">Pas de fiche de correction.</p></div>';
      var axes = (f.finale.axes_progression || []).filter(function (y) { return y && (y.axe || y.action_concrete); });
      return '<div class="r-ex">' + tete +
        ((f.finale.criteres || []).length ? '<table class="r-table r-criteres"><tbody>' + f.finale.criteres.map(htmlCritere).join('') + '</tbody></table>' : '') +
        (f.finale.commentaire_pour_etudiant ? '<p class="r-commentaire"><strong>Commentaire —</strong> ' + esc(f.finale.commentaire_pour_etudiant) + '</p>' : '') +
        (axes.length ? '<ul class="r-axes">' + axes.map(function (y) { return '<li><strong>' + esc(y.axe) + '</strong>' + (y.action_concrete ? ' : ' + esc(y.action_concrete) : '') + '</li>'; }).join('') + '</ul>' : '') +
      '</div>';
    }).join('');
    return '<section class="r-etudiant">' +
      '<h2 class="r-h2">' + esc(copie.nom) + '<span class="r-h2-note">' + esc(fr(note)) + ' / 20</span></h2>' +
      '<p class="r-meta">Copie ' + esc(STATUTS[copie.statut] || copie.statut || '') +
        (copie.tentative > 1 ? ' · deuxième essai' : '') +
        (copie.changements_utilises ? ' · ' + esc(copie.changements_utilises) + ' sortie(s) de page' : '') + '</p>' +
      blocs +
    '</section>';
  }

  // donnees : { session, copies, prives: {copieId: prive}, fiches, base, maintenant }
  // base : préfixe des images (« / » sur le site, « » dans les tests).
  function construire(donnees) {
    var session = donnees.session || {};
    var copies = (donnees.copies || []).slice().sort(function (a, b) { return (a.nom || '').localeCompare(b.nom || '', 'fr'); });
    var prives = donnees.prives || {};
    var fiches = donnees.fiches || [];
    var base = donnees.base === undefined ? '/' : donnees.base;
    var estTd = session.type === 'td';
    var libelleExercice = estTd ? 'Partie' : 'Exercice';

    var validees = copies.filter(function (c) { return noteValidee(prives[c.id]) !== null; });
    var notes = validees.map(function (c) { return noteValidee(prives[c.id]); });
    var stats = statistiques(notes);
    var date = ms(session.lancee_a) || ms(session.ouverte_a) || ms(session.created_at);
    var titre = 'Rapport — ' + (session.titre || 'Devoir');

    var infos = [
      ['Classe', session.classe_nom || ''],
      ['Date', dateFr(date)],
      ['Durée', session.duree_minutes ? session.duree_minutes + ' min' + (estTd ? ' par copie' : '') : ''],
      ['Copies', copies.length + ' (' + validees.length + ' validée' + (validees.length > 1 ? 's' : '') + ')'],
      ['Moyenne', stats ? fr(stats.moyenne) + ' / 20' : '—'],
      ['Notes', stats ? 'de ' + fr(stats.min) + ' à ' + fr(stats.max) : '—']
    ].filter(function (x) { return x[1] !== ''; });

    var synthese = copies.map(function (c) {
      var n = noteValidee(prives[c.id]);
      return '<tr><td>' + esc(c.nom) + '</td><td>' + esc(STATUTS[c.statut] || c.statut || '') + '</td>' +
        '<td class="r-num">' + (n === null ? '<span class="r-vide">non validée</span>' : '<strong>' + esc(fr(n)) + '</strong> / 20') + '</td></tr>';
    }).join('');

    var groupes = parExercice(copies, fiches, prives);
    var reussite = groupes.map(function (g) {
      var taux = g.max ? Math.round(100 * g.points / g.max) : 0;
      var classe = taux >= 70 ? 'ok' : taux >= 45 ? 'avert' : 'ko';
      return '<tr><td>' + (g.cours ? 'Cours' : esc(libelleExercice) + ' ' + esc(g.rang)) + '</td><td>' + esc(g.titres.join(' / ')) + '</td>' +
        '<td class="r-num">' + esc(fr(g.points / g.n)) + ' / ' + esc(fr(g.max / g.n)) + '</td>' +
        '<td class="r-num"><span class="r-taux r-taux--' + classe + '">' + taux + ' %</span></td></tr>';
    }).join('');

    var details = validees.map(function (c) { return htmlEtudiant(c, noteValidee(prives[c.id]), fiches, libelleExercice); }).join('');

    var nomFichier = 'Rapport - ' + (session.titre || 'devoir') + ' - ' + (session.classe_nom || '') + ' - ' + dateIso(date || donnees.maintenant);

    return '<!doctype html><html lang="fr"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">' +
      '<title>' + esc(nomFichier) + '</title><style>' + PALETTE + STYLES + piedDePage(session) + '</style></head><body>' +
      '<header class="r-entete"><div><div class="r-surtitre">' + esc(surtitre(session)) + '</div>' +
        '<h1 class="r-h1">' + esc(titre) + '</h1></div>' +
        '<img class="r-logo" src="' + esc(base) + 'images/devoir/logo_lycee.jpg" alt="Lycée Gaudier-Brzeska"></header>' +
      '<div class="r-filet"></div>' +
      '<div class="r-encadre">' + infos.map(function (x) { return '<span><strong>' + esc(x[0]) + ' :</strong> ' + esc(x[1]) + '</span>'; }).join('') + '</div>' +
      '<p class="r-aide no-print">Pour l\'enregistrer : dans la fenêtre d\'impression, choisissez « Enregistrer au format PDF ». ' +
        '<button type="button" onclick="window.print()">Imprimer / enregistrer en PDF</button></p>' +
      '<h2 class="r-titre-bandeau">Synthèse de la classe</h2>' +
      (copies.length ? '<table class="r-table"><thead><tr><th>Étudiant</th><th>Copie</th><th class="r-num">Note</th></tr></thead><tbody>' + synthese + '</tbody></table>'
        : '<p class="r-vide">Aucune copie.</p>') +
      (groupes.length ? '<h2 class="r-titre-bandeau">Réussite par ' + (estTd ? 'partie' : 'exercice') + '</h2>' +
        '<table class="r-table"><thead><tr><th></th><th>Sujet</th><th class="r-num">Moyenne</th><th class="r-num">Réussite</th></tr></thead><tbody>' + reussite + '</tbody></table>' : '') +
      (validees.length < copies.length ? '<p class="r-meta">' + (copies.length - validees.length) + ' copie(s) non validée(s) : ni note ni commentaire dans ce rapport.</p>' : '') +
      (details ? '<h2 class="r-titre-bandeau r-saut">Détail par étudiant</h2>' + details : '') +
      '<script>window.addEventListener("load",function(){var im=[].slice.call(document.images);Promise.all(im.map(function(i){return i.complete?0:new Promise(function(r){i.onload=i.onerror=r;});})).then(function(){setTimeout(function(){window.print();},150);});});<\/script>' +
      '</body></html>';
  }

  var STYLES =
    '@page{size:A4;margin:18mm 16mm 20mm 16mm}' +
    '*{box-sizing:border-box}body{font-family:"Segoe UI",Arial,sans-serif;font-size:10.5pt;color:var(--r-noir);background:var(--r-fond);margin:0 auto;max-width:190mm;padding:12mm 0 26mm;line-height:1.45}' +
    '.r-entete{display:flex;justify-content:space-between;align-items:flex-start;gap:12mm}' +
    '.r-surtitre{color:var(--r-orange);font-weight:700;font-size:8.5pt;margin-bottom:5mm}' +
    '.r-h1{font-size:16pt;margin:0;font-weight:700}' +
    '.r-logo{height:17mm}' +
    '.r-filet{border-top:1pt solid var(--r-orange);margin:5mm 0}' +
    '.r-encadre{background:var(--r-gris-clair);border:0.5pt solid var(--r-bord);border-radius:4pt;padding:3mm 4mm;display:grid;grid-template-columns:1fr 1fr;gap:1.5mm 8mm;margin-bottom:5mm}' +
    '.r-titre-bandeau{background:var(--r-orange);color:var(--r-fond);font-size:12pt;font-weight:700;padding:1.5mm 3mm;border-radius:3pt;margin:7mm 0 3mm;break-after:avoid}' +
    '.r-saut{break-before:page}' +
    '.r-table{width:100%;border-collapse:collapse;margin-bottom:3mm}' +
    '.r-table th,.r-table td{border-bottom:0.5pt solid var(--r-bord);padding:1.5mm 2mm;text-align:left;vertical-align:top}' +
    '.r-table th{font-size:9pt;color:var(--r-gris);font-weight:700}' +
    '.r-table tr{break-inside:avoid}' +
    '.r-num{text-align:right!important;white-space:nowrap}' +
    '.r-taux{font-weight:700}.r-taux--ok{color:var(--r-ok)}.r-taux--avert{color:var(--r-avert)}.r-taux--ko{color:var(--r-ko)}' +
    '.r-etudiant{break-before:page}.r-etudiant:first-of-type{break-before:auto}' +
    '.r-h2{font-size:13pt;border-bottom:1pt solid var(--r-orange);padding-bottom:1.5mm;margin:6mm 0 1mm;display:flex;justify-content:space-between}' +
    '.r-h2-note{color:var(--r-orange)}' +
    '.r-meta{color:var(--r-gris);font-size:9pt;margin:0 0 3mm}' +
    '.r-ex{border-left:3pt solid var(--r-noir);background:var(--r-gris-clair);padding:2.5mm 4mm;margin:0 0 4mm;border-radius:0 3pt 3pt 0;break-inside:avoid}' +
    '.r-ex-titre{font-weight:700;display:flex;justify-content:space-between;gap:4mm;margin-bottom:1.5mm}' +
    '.r-ex-note{white-space:nowrap}' +
    '.r-criteres td{font-size:9.5pt;border-bottom-color:var(--r-bord)}' +
    '.r-commentaire{margin:2mm 0 0;padding:2mm 3mm;background:var(--r-fond);border:0.5pt solid var(--r-bord);border-left:3pt solid var(--r-brun);border-radius:0 3pt 3pt 0}' +
    '.r-axes{margin:2mm 0 0;padding-left:5mm;font-size:9.5pt}' +
    '.r-vide{color:var(--r-gris);font-style:italic}' +
    '.r-aide{font-size:9pt;color:var(--r-gris);background:var(--r-gris-clair);padding:2mm 3mm;border-radius:3pt}' +
    '@media print{.no-print{display:none}body{padding:0;max-width:none}}';

  // Pied de page des cours (filet orange, numéro de page au centre), dans les marges de la page :
  // répété sur chaque page par le navigateur. Texte seul (une image n'y prend pas de taille réglable).
  function piedDePage(session) {
    // Chaîne CSS sûre : ni guillemet, ni barre oblique inverse, ni chevron (« </style> »), ni retour à la ligne.
    var chaine = function (t) { return '"' + String(t).replace(/["\\<>\r\n]/g, ' ') + '"'; };
    // Les boîtes de marge ne voient pas les variables de :root : couleurs de PALETTE recopiées.
    var boite = 'font:8pt "Segoe UI",Arial,sans-serif;color:#6B7280;border-top:0.6pt solid #D6752B;vertical-align:top;padding-top:2mm';
    return '@page{' +
      '@bottom-left{content:' + chaine('Spark Learning · ' + (session.titre || '') + ' · ' + (session.classe_nom || '')) + ';' + boite + ';text-align:left}' +
      '@bottom-center{content:"Page " counter(page) " / " counter(pages);' + boite + ';text-align:center}' +
      '@bottom-right{content:"Lycée Gaudier-Brzeska";' + boite + ';text-align:right}}';
  }

  // Navigateur : ouvre le rapport de la session affichée par DevoirCorrection.
  function ouvrir(donnees) {
    var fenetre = window.open('', '_blank');
    if (!fenetre) { if (typeof DevoirAdmin !== 'undefined') DevoirAdmin._toast('Fenêtre bloquée : autorisez les fenêtres surgissantes pour ce site.', 'error'); return false; }
    var html = construire(Object.assign({ base: window.location.origin + '/', maintenant: Date.now() }, donnees));
    fenetre.document.open();
    fenetre.document.write(html);
    fenetre.document.close();
    return true;
  }

  return { construire: construire, ouvrir: ouvrir, surtitre: surtitre, parExercice: parExercice };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirRapport;
