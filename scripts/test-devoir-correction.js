// Tests de la partie pure de js/devoir/devoirCorrection.js : fiche réellement modifiée (une note
// validée ne disparaît plus sur un enregistrement sans changement), copies d'entraînement
// regroupées par étudiant, raccourcis clavier de la relecture.
// Usage : node scripts/test-devoir-correction.js
const assert = require('assert');
global.DevoirOutils = require('../js/devoir/devoirOutils.js');   // fonctions communes (esc, ms, fr, duree…)
const C = require('../js/devoir/devoirCorrection.js');

let passes = 0;
function test(nom, fn) {
  try { fn(); passes++; console.log('  ok  ' + nom); }
  catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; }
}

// ── Fiche réellement modifiée ──────────────────────────────────────────────────
const fiche = {
  id: 'att-1', copie_id: 'copie-1', compte_dans_note: true,
  finale: {
    note: 60, note_max: 100,
    criteres: [{ critere_id: 'methode', points_obtenus: 40, points_max: 40 }, { critere_id: 'resultat', points_obtenus: 20, points_max: 60 }],
    commentaire_pour_etudiant: 'Bonne démarche.\r\nUnité oubliée.',
    axes_progression: [{ axe: 'Unités', action_concrete: 'écrire l\'unité à chaque ligne' }, { axe: 'Rédaction', action_concrete: '' }]
  }
};
// Ce que l'écran relit d'une fiche affichée et non touchée (_lireFiche).
const lu = (modif) => Object.assign({
  attribution_id: 'att-1',
  criteres: [{ critere_id: 'methode', points_obtenus: 40 }, { critere_id: 'resultat', points_obtenus: 20 }],
  commentaire_pour_etudiant: 'Bonne démarche.\nUnité oubliée.',
  compte_dans_note: true,
  axes_progression: C._lireAxes(C._texteAxes(fiche.finale.axes_progression))
}, modif || {});

test('fiche affichée puis relue sans rien changer : pas de modification', () => {
  assert.strictEqual(C.ficheModifiee(fiche, lu()), false);
});
test('valeur retapée à l\'identique, au centième près (arrondi du serveur) : pas de modification', () => {
  assert.strictEqual(C.ficheModifiee(fiche, lu({ criteres: [{ critere_id: 'methode', points_obtenus: 40.001 }, { critere_id: 'resultat', points_obtenus: 20 }] })), false);
});
test('un point changé : modification', () => {
  assert.strictEqual(C.ficheModifiee(fiche, lu({ criteres: [{ critere_id: 'methode', points_obtenus: 39.5 }, { critere_id: 'resultat', points_obtenus: 20 }] })), true);
});
test('critère inconnu de la fiche : modification (le serveur tranchera)', () => {
  assert.strictEqual(C.ficheModifiee(fiche, lu({ criteres: [{ critere_id: 'autre', points_obtenus: 0 }] })), true);
});
test('commentaire : fins de ligne et espaces autour ignorés, texte changé détecté', () => {
  assert.strictEqual(C.ficheModifiee(fiche, lu({ commentaire_pour_etudiant: '  Bonne démarche.\r\nUnité oubliée.\n' })), false);
  assert.strictEqual(C.ficheModifiee(fiche, lu({ commentaire_pour_etudiant: 'Bonne démarche.' })), true);
});
test('commentaire absent de la fiche et vide à l\'écran : pas de modification', () => {
  const f = { finale: { criteres: [] }, compte_dans_note: true };
  assert.strictEqual(C.ficheModifiee(f, { criteres: [], commentaire_pour_etudiant: '', compte_dans_note: true }), false);
});
test('« Compter dans la note » décoché : modification ; absent de la fiche = non coché', () => {
  assert.strictEqual(C.ficheModifiee(fiche, lu({ compte_dans_note: false })), true);
  assert.strictEqual(C.ficheModifiee({ finale: { criteres: [] } }, { criteres: [], compte_dans_note: false }), false);
});
test('axes : un « : » dans un axe ne compte pas pour une modification ; un axe ajouté, si', () => {
  const f = { compte_dans_note: true, finale: { criteres: [], axes_progression: [{ axe: 'Débit : unités', action_concrete: 'm³/h' }] } };
  const relus = C._lireAxes(C._texteAxes(f.finale.axes_progression));
  assert.strictEqual(C.ficheModifiee(f, { criteres: [], compte_dans_note: true, axes_progression: relus }), false);
  assert.strictEqual(C.ficheModifiee(f, { criteres: [], compte_dans_note: true, axes_progression: relus.concat([{ axe: 'Nouveau', action_concrete: '' }]) }), true);
});
test('« Rétablir la pénalité » : seul le critère envoyé est comparé', () => {
  assert.strictEqual(C.ficheModifiee(fiche, { criteres: [{ critere_id: 'resultat', points_obtenus: 20 }] }), false, 'déjà à ces points');
  assert.strictEqual(C.ficheModifiee(fiche, { criteres: [{ critere_id: 'resultat', points_obtenus: 30 }] }), true);
});
test('fiche sans « finale » : ne plante pas', () => {
  assert.strictEqual(C.ficheModifiee({ id: 'x' }, { criteres: [], commentaire_pour_etudiant: '', compte_dans_note: false }), false);
  assert.strictEqual(C.ficheModifiee(null, null), false);
});
test('axes : lecture de la zone de texte (lignes vides ignorées, « axe : action »)', () => {
  assert.deepStrictEqual(C._lireAxes('Unités : écrire l\'unité\n\n  Rédaction  \r\n: action seule'), [
    { axe: 'Unités', action_concrete: 'écrire l\'unité' }, { axe: 'Rédaction', action_concrete: '' }, { axe: '', action_concrete: 'action seule' }]);
  assert.strictEqual(C._texteAxes(undefined), '');
});

// ── Entraînement : copies regroupées par étudiant ─────────────────────────────────
const copies = [   // déjà triées par priorité (DevoirCorrection._ordre)
  { id: 'c1', etudiant_id: 'e2', nom: 'Bilal', p: 'a_relire' },
  { id: 'c2', etudiant_id: 'e1', nom: 'Alice', p: 'a_relire' },
  { id: 'c3', etudiant_id: 'e2', nom: 'Bilal', p: 'a_faire' },
  { id: 'c4', etudiant_id: 'e1', nom: 'Alice', p: 'validee' },
  { id: 'c5', etudiant_id: 'e2', nom: 'Bilal', p: 'validee' },
  { id: 'c6', etudiant_id: 'e3', nom: 'Chloé', p: 'en_cours' }
];
const etat = (c) => c.p;

test('un groupe par étudiant, dans l\'ordre de sa copie la plus prioritaire', () => {
  const g = C.grouperParEtudiant(copies, etat);
  assert.deepStrictEqual(g.map((x) => x.nom), ['Bilal', 'Alice', 'Chloé']);
  assert.deepStrictEqual(g.map((x) => x.cle), ['e2', 'e1', 'e3']);
});
test('ordre de priorité gardé à l\'intérieur d\'un groupe', () => {
  const g = C.grouperParEtudiant(copies, etat);
  assert.deepStrictEqual(g[0].copies.map((c) => c.id), ['c1', 'c3', 'c5']);
  assert.deepStrictEqual(g[1].copies.map((c) => c.id), ['c2', 'c4']);
});
test('copies à relire, validées et états comptés par groupe', () => {
  const g = C.grouperParEtudiant(copies, etat);
  assert.deepStrictEqual([g[0].a_relire, g[0].validees, g[0].etats.a_faire], [1, 1, 1]);
  assert.deepStrictEqual([g[1].a_relire, g[1].validees], [1, 1]);
  assert.deepStrictEqual([g[2].a_relire, g[2].validees, g[2].etats.en_cours], [0, 0, 1]);
});
test('aucune copie perdue ni dupliquée ; sans etatDe, rien n\'est compté', () => {
  const g = C.grouperParEtudiant(copies);
  assert.deepStrictEqual(g.reduce((t, x) => t.concat(x.copies.map((c) => c.id)), []).sort(), copies.map((c) => c.id).sort());
  assert.deepStrictEqual([g[0].a_relire, g[0].etats], [0, {}]);
});
test('copie sans identifiant d\'étudiant : groupée par nom ; liste vide', () => {
  const g = C.grouperParEtudiant([{ id: 'x1', nom: 'Sans id' }, { id: 'x2', nom: 'Sans id' }, { id: 'x3', nom: 'Autre' }]);
  assert.deepStrictEqual(g.map((x) => [x.cle, x.copies.length]), [['nom:Sans id', 2], ['nom:Autre', 1]]);
  assert.deepStrictEqual(C.grouperParEtudiant(null), []);
});

// ── Raccourcis clavier ───────────────────────────────────────────────────────────
const t = (key, mods) => Object.assign({ key, ctrlKey: false, metaKey: false, altKey: false, shiftKey: false, repeat: false }, mods || {});
test('Ctrl+Entrée (ou ⌘+Entrée) : valider, même pendant une saisie', () => {
  assert.strictEqual(C.raccourci(t('Enter', { ctrlKey: true }), false), 'valider');
  assert.strictEqual(C.raccourci(t('Enter', { ctrlKey: true }), true), 'valider');
  assert.strictEqual(C.raccourci(t('Enter', { metaKey: true }), true), 'valider');
});
test('Alt+→ / Alt+← : copie suivante / précédente, jamais pendant une saisie', () => {
  assert.strictEqual(C.raccourci(t('ArrowRight', { altKey: true }), false), 'suivante');
  assert.strictEqual(C.raccourci(t('ArrowLeft', { altKey: true }), false), 'precedente');
  assert.strictEqual(C.raccourci(t('ArrowRight', { altKey: true }), true), null);
  assert.strictEqual(C.raccourci(t('ArrowLeft', { altKey: true }), true), null);
});
test('touches voisines sans effet : Entrée seule, Ctrl+Maj+Entrée, flèche seule, Ctrl+Alt+→, touche maintenue', () => {
  assert.strictEqual(C.raccourci(t('Enter'), false), null);
  assert.strictEqual(C.raccourci(t('Enter', { ctrlKey: true, shiftKey: true }), false), null);
  assert.strictEqual(C.raccourci(t('Enter', { ctrlKey: true, altKey: true }), false), null);
  assert.strictEqual(C.raccourci(t('ArrowRight'), false), null);
  assert.strictEqual(C.raccourci(t('ArrowRight', { altKey: true, ctrlKey: true }), false), null);
  assert.strictEqual(C.raccourci(t('Enter', { ctrlKey: true, repeat: true }), false), null);
  assert.strictEqual(C.raccourci(t('ArrowRight', { altKey: true, repeat: true }), false), null);
  assert.strictEqual(C.raccourci(t('Enter', { ctrlKey: true, isComposing: true }), true), null);
});
test('champ de saisie : zone de texte, champ de points, liste ; pas une case à cocher ni un bouton', () => {
  assert.strictEqual(C._enSaisie({ tagName: 'TEXTAREA' }), true);
  assert.strictEqual(C._enSaisie({ tagName: 'INPUT', type: 'number' }), true);
  assert.strictEqual(C._enSaisie({ tagName: 'INPUT', type: 'text' }), true);
  assert.strictEqual(C._enSaisie({ tagName: 'SELECT' }), true);
  assert.strictEqual(C._enSaisie({ tagName: 'DIV', isContentEditable: true }), true);
  assert.strictEqual(C._enSaisie({ tagName: 'INPUT', type: 'checkbox' }), false);
  assert.strictEqual(C._enSaisie({ tagName: 'BUTTON' }), false);
  assert.strictEqual(C._enSaisie(null), false);
});

console.log(passes + ' test(s) réussi(s)' + (process.exitCode ? ', des échecs' : '') + '.');
