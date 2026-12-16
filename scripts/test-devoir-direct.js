// Tests Node du suivi en direct et de l'anti-triche de la page étudiant (2026-12-15), sans
// navigateur ni émulateur : panneau « Voir » (DevoirSessions.donneesVoir, pure) ; saisie en
// rafale, voile et raccourcis de DevoirEleve (chargé dans un bac à sable, DOM simulé).
// Usage : node scripts/test-devoir-direct.js
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

global.DevoirOutils = require('../js/devoir/devoirOutils.js');
global.DevoirEquation = require('../js/devoir/devoirEquation.js');
const DevoirAntitriche = require('../js/devoir/devoirAntitriche.js');
const S = require('../js/devoir/devoirSessions.js');

let passes = 0;
function test(nom, fn) {
  try { fn(); passes++; console.log('  ok  ' + nom); }
  catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + (e && e.stack || e)); process.exitCode = 1; }
}

// ── Panneau « Voir » ─────────────────────────────────────────────────────────────
const COPIE = {
  nom: 'Alice M.', statut: 'en_cours', exercice_courant: 'a2', updated_at: { seconds: 1000 },
  attributions: [
    { id: 'a3', rang: 2, statut: 'active', titre: 'Débit', enonce: '<p>Q</p>', blocs: [{ id: 'reponse', label: 'Réponse' }] },
    { id: 'a1', rang: 1, statut: 'invalidee', titre: 'Ancien', enonce: '<p>A</p>', blocs: [{ id: 'reponse', label: 'Réponse' }] },
    { id: 'a2', rang: 1, statut: 'active', titre: 'Puissance', enonce: '<p>P</p>', blocs: [{ id: 'reponse', label: 'Réponse' }, { id: 'redac', label: 'Rédaction', long: true }] },
    { id: 'c0', rang: 0, statut: 'active', cours: true, titre: 'Questions de cours', enonce: '', blocs: [{ id: 'q1', label: 'Question 1' }] }
  ],
  reponses: {
    a2: { blocs: { reponse: 'P = $U \\times I$' }, version: 3, sauvegardee_a: { seconds: 2000 } },
    a1: { blocs: { reponse: 'archivée' }, version: 1, sauvegardee_a: { seconds: 1500 } }
  },
  surlignages: { a2: { indices: [3, 4], passages: ['230 V', { texte: '5 A' }, '  '] } }
};

test('donneesVoir : ordre de l\'étudiant, exercice en cours, réponses, remplacés à la fin', () => {
  const d = S.donneesVoir(COPIE);
  assert.strictEqual(d.nom, 'Alice M.');
  assert.deepStrictEqual(d.exercices.map((x) => [x.id, x.libelle, x.enCours, x.ecarte]), [
    ['c0', 'Questions de cours', false, false],
    ['a2', 'Exercice 1', true, false],
    ['a3', 'Exercice 2', false, false],
    ['a1', 'Exercice remplacé', false, true]
  ]);
  const a2 = d.exercices[1];
  assert.deepStrictEqual(a2.blocs, [{ id: 'reponse', label: 'Réponse', long: false, texte: 'P = $U \\times I$' }, { id: 'redac', label: 'Rédaction', long: true, texte: '' }]);
  assert.strictEqual(a2.enonce, '<p>P</p>');
  assert.strictEqual(a2.envoye_a, 2000000);
  assert.strictEqual(d.dernier_envoi, 2000000, 'dernier envoi : la réponse la plus récente');
});

test('donneesVoir : surlignages affichés s\'ils existent (champ ajouté à part), null sinon', () => {
  const d = S.donneesVoir(COPIE);
  assert.deepStrictEqual(d.exercices[1].passages, ['230 V', '5 A']);
  assert.strictEqual(d.exercices[2].passages, null);
  assert.strictEqual(S.donneesVoir(Object.assign({}, COPIE, { surlignages: undefined })).exercices[1].passages, null);
  assert.deepStrictEqual(S.donneesVoir(Object.assign({}, COPIE, { surlignages: { a3: { passages: [] } } })).exercices[2].passages, []);
});

test('donneesVoir : copie rendue (aucun exercice « en cours »), copie vide', () => {
  const d = S.donneesVoir(Object.assign({}, COPIE, { statut: 'rendue' }));
  assert.ok(d.exercices.every((x) => !x.enCours));
  assert.strictEqual(d.active, false);
  const vide = S.donneesVoir({ statut: 'connecte', updated_at: { seconds: 5 } });
  assert.deepStrictEqual([vide.exercices.length, vide.dernier_envoi, vide.active], [0, 5000, true]);
});

// ── Page étudiant : DevoirEleve dans un bac à sable ────────────────────────────────
function pageEtudiant(opts) {
  const o = Object.assign({ pleinEcran: false, hidden: false, focus: true }, opts || {});
  const signaux = [];
  const docEl = o.pleinEcran ? { requestFullscreen: () => Promise.resolve() } : {};
  const document = {
    hidden: o.hidden, fullscreenEnabled: o.pleinEcran, fullscreenElement: null, documentElement: docEl, body: null,
    hasFocus: () => o.focus, addEventListener() {}, getElementById: () => null, querySelector: () => null
  };
  const bac = {
    console, Date, JSON, Math, Object, Array, String, Number, Promise, setTimeout, clearTimeout, setInterval, clearInterval, RegExp,
    document, navigator: {}, localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    DevoirOutils: global.DevoirOutils, DevoirEquation: global.DevoirEquation, DevoirAntitriche,
    DevoirFirebase: { appeler: () => Promise.resolve({}) }
  };
  bac.window = bac;
  vm.createContext(bac);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', 'devoir', 'devoirEleve.js'), 'utf8'), bac);
  const D = bac.DevoirEleve;
  D._signaler = (type, donnees) => signaux.push(Object.assign({ type }, donnees));
  D._copieId = 'copie1';
  D._copie = { statut: 'en_cours', regles: { sorties: 'interdites', collage: 'bloque' }, attributions: [] };
  return { D, signaux, document };
}

test('longueur du texte d\'une réponse : équations exclues', () => {
  const { D } = pageEtudiant();
  assert.strictEqual(D._longueurTexte('ab $x^2+\\frac{1}{2}$ cd'), 'ab  cd'.length);
  assert.strictEqual(D._longueurTexte(''), 0);
  assert.strictEqual(D._longueurTexte(undefined), 0);
});

test('saisie en rafale : long texte d\'un coup signalé une fois, frappe ordinaire jamais', () => {
  const { D, signaux } = pageEtudiant();
  D._surveillerRafale('a1', 'reponse', '', 'x'.repeat(200));
  assert.deepStrictEqual(signaux, [{ type: 'saisie_rafale', attribution_id: 'a1', bloc: 'reponse', caracteres: 200, duree_ms: 0 }]);
  D._surveillerRafale('a1', 'reponse', 'x'.repeat(200), 'x'.repeat(400));
  assert.strictEqual(signaux.length, 1, 'au plus un signal par champ toutes les 30 s');
  // Autre champ : son propre compteur.
  let v = '';
  for (let i = 0; i < 60; i++) { const n = v + 'a'; D._surveillerRafale('a1', 'calcul', v, n); v = n; }
  assert.strictEqual(signaux.length, 1, '60 caractères : sous le seuil');
});

test('saisie en rafale : ignorée pour une équation, un Ctrl+Z, son propre texte recollé, le collage permis, un TD', () => {
  const cas = [
    ['équation', (D) => D._surveillerRafale('a1', 'reponse', 'P = ', 'P = $' + '\\frac{U}{I}'.repeat(30) + '$')],
    ['Ctrl+Z', (D) => { D._annulationA = Date.now(); D._surveillerRafale('a1', 'reponse', '', 'y'.repeat(300)); }],
    ['texte à soi', (D) => { D._collageASoiA = Date.now(); D._surveillerRafale('a1', 'reponse', '', 'y'.repeat(300)); }],
    ['collage permis', (D) => { D._copie.regles.collage = 'permis'; D._surveillerRafale('a1', 'reponse', '', 'y'.repeat(300)); }],
    ['TD', (D) => { D._copie.type = 'td'; D._surveillerRafale('a1', 'reponse', '', 'y'.repeat(300)); }],
    ['copie rendue', (D) => { D._copie.statut = 'rendue'; D._surveillerRafale('a1', 'reponse', '', 'y'.repeat(300)); }]
  ];
  cas.forEach(([nom, fn]) => {
    const { D, signaux } = pageEtudiant();
    fn(D);
    assert.strictEqual(signaux.length, 0, nom);
  });
});

test('voile : page au premier plan sans voile ; focus perdu → « focus » ; sorties libres et TD → rien', () => {
  assert.strictEqual(pageEtudiant().D._motifVoile(), '');
  assert.strictEqual(pageEtudiant({ focus: false }).D._motifVoile(), 'focus');
  assert.strictEqual(pageEtudiant({ hidden: true }).D._motifVoile(), 'focus');
  const libre = pageEtudiant({ focus: false });
  libre.D._copie.regles.sorties = 'libres';
  assert.strictEqual(libre.D._motifVoile(), '');
  const td = pageEtudiant({ focus: false });
  td.D._copie.type = 'td';
  assert.strictEqual(td.D._motifVoile(), '');
});

test('plein écran : exigé seulement si le navigateur l\'offre ; refusé deux fois → plus imposé', () => {
  assert.strictEqual(pageEtudiant().D._pleinEcranExige(), false, 'navigateur sans plein écran : rien d\'imposé');
  const p = pageEtudiant({ pleinEcran: true });
  assert.strictEqual(p.D._pleinEcranExige(), true);
  assert.strictEqual(p.D._motifVoile(), 'plein_ecran');
  p.document.fullscreenElement = {};
  assert.strictEqual(p.D._motifVoile(), '');
  p.D._pleinEcranRefuse = true;
  p.document.fullscreenElement = null;
  assert.strictEqual(p.D._pleinEcranExige(), false);
  assert.strictEqual(p.D._motifVoile(), '');
  const notees = pageEtudiant({ pleinEcran: true });
  notees.D._copie.regles.sorties = 'notees';
  assert.strictEqual(notees.D._pleinEcranExige(), true, 'sorties notées : plein écran aussi');
});

test('sortie du plein écran : comptée pendant la composition seulement', () => {
  const p = pageEtudiant({ pleinEcran: true });
  p.D._majVoile = () => {};
  p.D._envoyer = () => Promise.resolve();
  p.D._surPleinEcran();   // pas en plein écran : sortie constatée
  assert.strictEqual(p.D._sortiePleinEcran, true);
  assert.deepStrictEqual(p.signaux.map((s) => [s.type, s.source]), [['focus_perdu', 'plein_ecran']]);
  p.document.fullscreenElement = {};
  p.D._surPleinEcran();
  assert.strictEqual(p.D._sortiePleinEcran, false);
  assert.deepStrictEqual(p.signaux.map((s) => [s.type, s.source]), [['focus_perdu', 'plein_ecran'], ['focus_revenu', 'plein_ecran']]);
  // Copie en salle d'attente : rien n'est compté.
  const attente = pageEtudiant({ pleinEcran: true });
  attente.D._majVoile = () => {};
  attente.D._copie.statut = 'en_attente';
  attente.D._surPleinEcran();
  assert.deepStrictEqual([attente.D._sortiePleinEcran, attente.signaux.length], [false, 0]);
});

test('raccourcis de navigation refusés pendant la composition surveillée, pas les autres', () => {
  const touche = (D, ev) => { let refuse = false; D._surRaccourci(Object.assign({ key: '', preventDefault: () => { refuse = true; } }, ev)); return refuse; };
  const { D } = pageEtudiant();
  assert.ok(touche(D, { key: 'r', ctrlKey: true }), 'Ctrl+R');
  assert.ok(touche(D, { key: 'F5' }), 'F5');
  assert.ok(touche(D, { key: 'L', ctrlKey: true, shiftKey: true }), 'Ctrl+Maj+L');
  assert.ok(touche(D, { key: 'ArrowLeft', altKey: true }), 'Alt+←');
  assert.ok(touche(D, { key: 'w', metaKey: true }), 'Cmd+W');
  assert.ok(!touche(D, { key: 'z', ctrlKey: true }), 'Ctrl+Z laissé à l\'éditeur');
  assert.ok(Date.now() - D._annulationA < 1000, 'Ctrl+Z repéré');
  assert.ok(!touche(D, { key: 'c', ctrlKey: true }), 'Ctrl+C');
  assert.ok(!touche(D, { key: 'ArrowLeft' }), '← seul');
  D._copie.regles.sorties = 'libres';
  assert.ok(!touche(D, { key: 'r', ctrlKey: true }), 'sorties libres : rien de refusé');
});

console.log('\n' + passes + ' test(s) réussi(s)');
