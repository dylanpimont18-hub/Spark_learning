// Tests du rapport PDF d'un devoir (js/devoir/devoirRapport.js), sans navigateur.
// Lancer : node scripts/test-devoir-rapport.js
'use strict';
const assert = require('assert');
const path = require('path');
global.DevoirOutils = require('../js/devoir/devoirOutils.js');   // fonctions communes (esc, ms, fr, duree…)
global.DevoirEngine = require('../js/devoir/devoirEngine.js');   // libellés « Exercice 2 », « Partie 1 »
const R = require(path.join(__dirname, '..', 'js', 'devoir', 'devoirRapport.js'));

let ok = 0;
function test(nom, f) {
  try { f(); ok++; console.log('  ✓ ' + nom); } catch (e) { console.error('  ✗ ' + nom + '\n    ' + e.message); process.exitCode = 1; }
}

const crit = (l, o, m) => ({ critere_id: l, label: l, points_obtenus: o, points_max: m });
function jeu() {
  const copies = [
    { id: 'c1', nom: 'Bilal K.', statut: 'rendue', attributions: [{ id: 'a1', rang: 1, titre: 'Parois', statut: 'rendue' }, { id: 'a2', rang: 2, titre: 'Générateur', statut: 'rendue' }] },
    { id: 'c2', nom: 'Alice <M.>', statut: 'rendue_auto', attributions: [{ id: 'a1', rang: 1, titre: 'Parois', statut: 'rendue' }, { id: 'a2', rang: 2, titre: 'Générateur', statut: 'rendue' }] },
    { id: 'c3', nom: 'Chloé D.', statut: 'rendue', attributions: [{ id: 'a1', rang: 1, titre: 'Parois', statut: 'rendue' }] }
  ];
  const prives = {
    c1: { correction: { statut: 'validee', note_finale: 12 } },
    c2: { correction: { statut: 'validee', note_finale: 16.5 } },
    c3: { correction: { statut: 'proposee', note_finale: 3 } }
  };
  const fiche = (copie, att, note, extra) => Object.assign({ id: att, copie_id: copie, statut: 'validee', compte_dans_note: true,
    finale: { note, note_max: 5, criteres: [crit('Formule', 1, 1), crit('Calcul', note - 1, 4)], commentaire_pour_etudiant: '', axes_progression: [] } }, extra || {});
  const fiches = [
    fiche('c1', 'a1', 3), fiche('c1', 'a2', 2, { compte_dans_note: false }),
    fiche('c2', 'a1', 5), fiche('c2', 'a2', 4),
    fiche('c3', 'a1', 1, { finale: { note: 1, note_max: 5, criteres: [], commentaire_pour_etudiant: 'SECRET_NON_VALIDE', axes_progression: [] } })
  ];
  fiches[2].finale.commentaire_pour_etudiant = 'Très bien <b>vu</b>';
  fiches[2].finale.axes_progression = [{ axe: 'Unités', action_concrete: 'écrire W' }];
  return { session: { titre: 'DS 05', classe_nom: 'BTS1', duree_minutes: 120, lancee_a: Date.UTC(2026, 10, 28, 9), exercices: [{ chapitre: '05' }] }, copies, prives, fiches, base: '' };
}

test('statistiques sur les seules copies validées', () => {
  const html = R.construire(jeu());
  assert.ok(html.includes('14,25 / 20'), 'moyenne 14,25');
  assert.ok(html.includes('de 12 à 16,5'));
  assert.ok(html.includes('3 (2 validées)'));
});

test('copie non validée : dans la synthèse, sans note ni commentaire', () => {
  const html = R.construire(jeu());
  assert.ok(html.includes('Chloé D.'));
  assert.ok(html.includes('non validée'));
  assert.ok(!html.includes('SECRET_NON_VALIDE'));
  assert.ok(!html.includes('3 / 20'));
});

test('texte échappé (nom, commentaire)', () => {
  const html = R.construire(jeu());
  assert.ok(html.includes('Alice &lt;M.&gt;'));
  assert.ok(html.includes('Très bien &lt;b&gt;vu&lt;/b&gt;'));
  assert.ok(!html.includes('<b>vu</b>'));
});

test('réussite par exercice : exercice non compté écarté', () => {
  const d = jeu();
  const g = R.parExercice(d.copies, d.fiches, d.prives);
  assert.deepStrictEqual(g.map((x) => [x.rang, x.points, x.max, x.n]), [[1, 8, 10, 2], [2, 4, 5, 1]]);
});

test('surtitre comme les cours', () => {
  assert.strictEqual(R.surtitre({ exercices: [{ chapitre: '05' }, { chapitre: '05' }] }), 'BTS FED · Devoir · Chapitre 05');
  assert.strictEqual(R.surtitre({ type: 'td' }), 'BTS FED · Séance de TD');
});

test('pied de page : titre neutralisé dans la feuille de style', () => {
  const d = jeu();
  d.session.titre = 'X"</style><script>alert(1)</script>';
  const html = R.construire(d);
  const style = html.slice(html.indexOf('<style>'), html.indexOf('</style>'));
  assert.ok(!style.includes('<script>'), 'pas de balise dans le style');
  assert.ok(html.indexOf('</style>') === html.lastIndexOf('</style>'), 'une seule fin de style');
});

test('nom du fichier PDF proposé', () => {
  const html = R.construire(jeu());
  assert.ok(html.includes('<title>Rapport - DS 05 - BTS1 - 2026-11-28</title>'));
});

console.log(ok + ' test(s) réussi(s)');
