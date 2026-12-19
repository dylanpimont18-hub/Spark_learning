// Tests de la copie à rendre en PDF (js/devoir/devoirCopiePdf.js), sans navigateur.
// Lancer : node scripts/test-devoir-copie-pdf.js
'use strict';
const assert = require('assert');
const path = require('path');
global.DevoirOutils = require('../js/devoir/devoirOutils.js');     // esc, fr, ms
global.DevoirEngine = require('../js/devoir/devoirEngine.js');     // libellés « Exercice 2 », « Questions de cours »
global.DevoirEquation = require('../js/devoir/devoirEquation.js'); // équations (repli lisible sans KaTeX sous Node)
const P = require(path.join(__dirname, '..', 'js', 'devoir', 'devoirCopiePdf.js'));

let ok = 0;
function test(nom, f) {
  try { f(); ok++; console.log('  ✓ ' + nom); } catch (e) { console.error('  ✗ ' + nom + '\n    ' + e.message); process.exitCode = 1; }
}

const crit = (id, label, pts, max, echelle, choix, bloc) => Object.assign({ critere_id: id, label, points_obtenus: pts, points_max: max, echelle, choix }, bloc ? { bloc } : {});

// Copie validée : questions de cours, un calcul, un dossier (plafond 6).
function jeu() {
  const copie = {
    id: 'c1', nom: 'EL HAMRI Yanis', etudiant_id: 'e1', statut: 'rendue', type: 'evaluation', rendue_a: Date.UTC(2026, 11, 18, 10),
    attributions: [
      { id: 'a2', rang: 1, titre: 'Déperditions', statut: 'rendue', enonce: '<p>Calculez $\\Phi = U \\cdot S \\cdot \\Delta T$ avec $U = 0{,}35$ W/(m²·K).</p>',
        blocs: [{ id: 'formule', label: 'Formule' }, { id: 'resultat', label: 'Résultat' }], medias: [] },
      { id: 'a0', rang: 0, cours: true, titre: 'Questions de cours', statut: 'rendue', enonce: '<div class="de-cours-question"><span>Question 1</span> Qu\'est-ce qu\'un pont thermique ?</div>',
        blocs: [{ id: 'q1', label: 'Réponse à la question 1', long: true }], medias: [] },
      { id: 'a3', rang: 2, dossier: true, titre: 'École de Domarin', statut: 'rendue',
        enonce: '<div class="de-dossier-contexte">Contexte</div>', contexte: '<p>Une école de $420$ m².</p>',
        questions: [{ id: 'q1', numero: 1, enonce: '<p>Calculez $Q$.</p>' }, { id: 'q2', numero: 2, enonce: '<p>Concluez.</p>' }],
        blocs: [{ id: 'q1', label: 'Réponse à la question 1', long: true }, { id: 'q2', label: 'Réponse à la question 2', long: true }], medias: [] },
      { id: 'ax', rang: 3, titre: 'Remplacé', statut: 'invalidee', enonce: '<p>INVALIDE_NE_PAS_MONTRER</p>', blocs: [], medias: [] }
    ],
    reponses: {
      a2: { blocs: { formule: '$$\\Phi=U\\cdot S\\cdot\\Delta T$$\nDonc <script>alert(1)</script>', resultat: '382' } },
      a0: { blocs: { q1: 'Une zone où la chaleur passe plus facilement.' } },
      a3: { blocs: { q1: 'Q = $\\frac{420}{2}$ = 210', q2: '' } }
    }
  };
  const prive = {
    correction: { statut: 'validee', note_finale: 16.5 },
    attributions: {
      a2: { corrige: { resultat: 'Phi', valeur_affichee: '382,2', unite: 'W', etapes: ['$\\Phi = 0{,}35 \\times 42 \\times 26$', 'Soit <strong>382,2 W</strong>.'] } },
      a0: { cours: true, corrige: { etapes: [], elements: [{ id: 'q1_def', label: 'Définition', bloc: 'q1', attendu: 'Zone de <strong>moindre résistance</strong> thermique.' }],
        reponse_modele: '<strong>Question 1.</strong> Un pont thermique est une zone de faiblesse.' } },
      a3: { dossier: true, plafond: 6, corrige: { etapes: [], elements: [], questions: [
        { numero: 1, type: 'calcul', valeur_affichee: '210', unite: 'kWh', etapes: ['$Q = \\frac{420}{2}$'], reponse_modele: '' },
        { numero: 2, type: 'redige', valeur_affichee: '', unite: '', etapes: [], reponse_modele: 'CORRIGE_Q2 : le besoin est modéré.' }
      ] } }
    }
  };
  const fiches = [
    { id: 'a2', copie_id: 'c1', statut: 'validee', compte_dans_note: true, bareme_papier: true, plafond: null,
      finale: { note: 4, note_max: 5, criteres: [
        crit('methode', 'Formule littérale', 2, 2, 'oui_non', 'valide'),
        crit('calcul', 'Application numérique', 1, 1, 'oui_non', 'valide'),
        crit('resultat', 'Résultat', 1, 1, 'oui_non', 'valide'),
        crit('unite', 'Unités', 0, 1, 'oui_non', 'absent')
      ] } },
    { id: 'a0', copie_id: 'c1', statut: 'validee', compte_dans_note: true, bareme_papier: true, cours: true,
      finale: { note: 0.75, note_max: 1, criteres: [crit('q1', 'Question 1', 0.75, 1, 'paliers', 'trois_quarts', 'q1')] } },
    { id: 'a3', copie_id: 'c1', statut: 'validee', compte_dans_note: true, bareme_papier: true, plafond: 6,
      finale: { note: 6.5, note_max: 7, criteres: [
        crit('donnees', 'Choix des données', 0.5, 1, 'oui_non', 'partiel'),
        crit('q1_methode', 'Q1 — Formule littérale', 2, 2, 'oui_non', 'valide', 'q1'),
        crit('q1_calcul', 'Q1 — Application numérique', 1, 1, 'oui_non', 'valide', 'q1'),
        crit('q1_resultat', 'Q1 — Résultat', 1, 1, 'oui_non', 'valide', 'q1'),
        crit('q1_unite', 'Q1 — Unités', 0, 1, 'oui_non', 'invalide', 'q1'),
        crit('q2_conclusion', 'Q2 — Conclusion', 0.5, 1, 'paliers', 'moitie', 'q2')
      ] } }
  ];
  return {
    session: { titre: 'Acoustique appliquée', classe_nom: 'FED2', type: 'evaluation', lancee_a: Date.UTC(2026, 11, 18, 8), exercices: [{ chapitre: '12' }] },
    classe: { nom: 'FED2' }, etudiant: { id: 'e1', nom: 'EL HAMRI Yanis' }, copie, prive, fiches, base: ''
  };
}

// Texte visible du corps (balises retirées), pour les contrôles de contenu.
function texte(html) {
  const corps = html.slice(html.indexOf('<body'), html.lastIndexOf('<script'));
  return corps.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
}

test('en-tête : nom, classe, devoir, date, note « 16,5 / 20 »', () => {
  const html = P.construire(jeu());
  const t = texte(html);
  assert.ok(t.includes('EL HAMRI Yanis'), 'nom');
  assert.ok(t.includes('FED2'), 'classe');
  assert.ok(t.includes('Acoustique appliquée'), 'devoir');
  assert.ok(t.includes('18/12/2026'), 'date');
  assert.ok(t.includes('16,5 / 20'), 'note sur 20');
});

test('symboles ✓ / ½ / ✗ et paliers ¾, avec les points à la française', () => {
  const t = texte(P.construire(jeu()));
  ['✓', '½', '✗', '¾'].forEach((s) => assert.ok(t.includes(s), 'symbole ' + s));
  assert.ok(t.includes('0,75 / 1'), 'points du palier ¾');
  assert.ok(t.includes('0,5 / 1'), 'points d\'une partielle');
  assert.ok(!/\d\.\d/.test(t.replace(/\d{2}\/\d{2}\/\d{4}/g, '')), 'aucune décimale anglaise');
});

test('symboles : correspondance des choix', () => {
  assert.strictEqual(P.symbole('valide'), '✓');
  assert.strictEqual(P.symbole('partiel'), '½');
  assert.strictEqual(P.symbole('invalide'), '✗');
  assert.strictEqual(P.symbole('absent'), '✗');
  assert.strictEqual(P.symbole('tout'), '✓');
  assert.strictEqual(P.symbole('trois_quarts'), '¾');
  assert.strictEqual(P.symbole('moitie'), '½');
  assert.strictEqual(P.symbole('zero'), '✗');
  assert.strictEqual(P.symbole(null), '');
});

test('totaux : exercice « 4 / 5 », dossier ramené « 6,5 / 7 → 5,6 / 6 »', () => {
  const t = texte(P.construire(jeu()));
  assert.ok(t.includes('4 / 5'), 'total du calcul');
  assert.ok(t.includes('6,5 / 7 → 5,6 / 6'), t.slice(0, 2000));
  assert.strictEqual(P.total({ note: 15.5, note_max: 21 }, 6), '15,5 / 21 → 4,4 / 6');
  assert.strictEqual(P.total({ note: 3, note_max: 5 }, null), '3 / 5');
});

test('ordre de la copie, cours en tête ; exercice invalidé absent', () => {
  const html = P.construire(jeu());
  const t = texte(html);
  const iCours = t.indexOf('Questions de cours');
  const iEx = t.indexOf('Exercice 1');
  const iDossier = t.indexOf('Dossier — École de Domarin');
  assert.ok(iCours >= 0 && iEx > iCours && iDossier > iEx, [iCours, iEx, iDossier].join(','));
  assert.ok(!t.includes('INVALIDE_NE_PAS_MONTRER'));
});

test('corrigé de la variante : résultat, étapes, éléments, réponse modèle, corrigé du dossier par question', () => {
  const t = texte(P.construire(jeu()));
  assert.ok(t.includes('382,2 W'), 'résultat');
  assert.ok(t.includes('moindre résistance'), 'élément attendu du cours');
  assert.ok(t.includes('Un pont thermique est une zone de faiblesse'), 'réponse modèle');
  assert.ok(t.includes('CORRIGE_Q2'), 'corrigé de la question 2 du dossier');
  assert.ok(t.includes('210 kWh'), 'résultat de la question 1 du dossier');
});

test('réponse <script> échappée : une seule balise <script>, la nôtre', () => {
  const html = P.construire(jeu());
  assert.strictEqual((html.match(/<script/gi) || []).length, 1, 'une seule balise script (impression)');
  assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'), 'réponse échappée');
});

test('aucun LaTeX brut : ni « $ », ni commande « \\ » dans le texte', () => {
  const t = texte(P.construire(jeu()));
  assert.ok(!t.includes('$'), 'dollar : ' + t.slice(Math.max(0, t.indexOf('$') - 80), t.indexOf('$') + 80));
  assert.ok(!/\\[A-Za-z]/.test(t), 'commande LaTeX : ' + (t.match(/.{0,60}\\[A-Za-z].{0,60}/) || [''])[0]);
  assert.ok(!t.includes('{,}'), 'virgule LaTeX');
});

test('aucune mention de pré-correction ni d\'IA', () => {
  const html = P.construire(jeu());
  assert.ok(!/pr[ée]-?correction/i.test(html));
  assert.ok(!/\bIA\b/.test(texte(html)));
});

test('texte échappé : nom de l\'étudiant et titre', () => {
  const d = jeu();
  d.etudiant.nom = 'Alice <b>M.</b>';
  d.session.titre = 'DS "05" </style><script>x</script>';
  const html = P.construire(d);
  assert.ok(html.includes('Alice &lt;b&gt;M.&lt;/b&gt;'));
  assert.strictEqual((html.match(/<script/gi) || []).length, 1);
  assert.strictEqual(html.indexOf('</style>'), html.lastIndexOf('</style>'), 'une seule fin de style');
});

test('copie non convertie (ancien barème, sans échelle ni choix) : points seuls, sans symbole', () => {
  const d = jeu();
  d.fiches = [{ id: 'a2', copie_id: 'c1', statut: 'validee', compte_dans_note: true,
    finale: { note: 60, note_max: 100, criteres: [{ critere_id: 'methode', label: 'Méthode', points_obtenus: 40, points_max: 40 }, { critere_id: 'resultat', label: 'Résultat', points_obtenus: 20, points_max: 60 }] } }];
  d.copie.attributions = [d.copie.attributions[0]];
  const t = texte(P.construire(d));
  assert.ok(t.includes('40 / 40') && t.includes('20 / 60') && t.includes('60 / 100'));
  ['✓', '½', '✗', '¾'].forEach((s) => assert.ok(!t.includes(s), 'pas de symbole ' + s + ' (légende comprise)'));
});

test('questions de cours tirées avant le barème papier : l\'ancienne intro « 4 sur 20 » n\'est pas imprimée, données intactes', () => {
  const d = jeu();
  const cours = d.copie.attributions.find((a) => a.cours);
  const ancienne = '<p class="de-cours-intro">Expliquez chaque phénomène <strong>avec vos propres mots</strong>.<br/>Cette partie compte pour <strong>4 sur 20</strong>, 1 point par question.</p>';
  cours.enonce = ancienne + cours.enonce;
  const avant = cours.enonce;
  const t = texte(P.construire(d));
  assert.ok(!t.includes('4 sur 20') && !t.includes('vos propres mots'), 'intro retirée');
  assert.ok(t.includes('Qu\'est-ce qu\'un pont thermique ?'), 'questions gardées');
  assert.strictEqual(cours.enonce, avant, 'énoncé de la copie non modifié');
  // Exercice qui n'est pas une partie de cours : rien n'est retiré.
  const exo = d.copie.attributions.find((a) => a.id === 'a2');
  exo.enonce = '<p class="de-cours-intro">Texte gardé</p>' + exo.enonce;
  assert.ok(texte(P.construire(d)).includes('Texte gardé'));
});

test('fiches absentes ou partielles : pas d\'exception', () => {
  const d = jeu();
  d.fiches = [];
  d.prive = {};
  const t = texte(P.construire(d));
  assert.ok(t.includes('EL HAMRI Yanis'));
});

test('nom du fichier proposé', () => {
  assert.strictEqual(P.nomFichier({ titre: 'Acoustique appliquée' }, { nom: 'EL HAMRI Yanis' }), 'Devoir-Acoustique-appliquee-EL-HAMRI-Yanis');
  assert.strictEqual(P.nomFichier({ titre: 'Devoir n°3 : cœur' }, { nom: 'Chloé D.' }), 'Devoir-n-3-coeur-Chloe-D');
  const html = P.construire(jeu());
  assert.ok(html.includes('<title>Devoir-Acoustique-appliquee-EL-HAMRI-Yanis</title>'));
});

test('impression A4, pas de coupure au milieu d\'un critère ni d\'un en-tête d\'exercice', () => {
  const html = P.construire(jeu());
  assert.ok(/@page\{size:A4/.test(html));
  assert.ok(/\.p-table tr\{break-inside:avoid/.test(html));
  assert.ok(/window\.print\(\)/.test(html));
});

console.log(ok + ' test(s) réussi(s)');
