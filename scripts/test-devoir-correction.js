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

// ── Données surlignées (2026-12-16) ─────────────────────────────────────────────
console.log('Données surlignées par l\'étudiant (énoncé et liste des passages)');
const paDonnees = { bareme: [{ id: 'donnees', points: 10, surlignage: true }, { id: 'methode', points: 35 }] };
const paAncien = { bareme: [{ id: 'methode', points: 40 }] };
test('surlignage d\'une copie : indices et passages, noté si le barème a le critère', () => {
  const copie = { surlignages: { a1: { indices: [3, 4, -1, 'x'], passages: ['U = 0,35', ' ', 12] } } };
  assert.deepStrictEqual(C.surlignageDe(copie, { id: 'a1' }, paDonnees), { indices: [3, 4], passages: ['U = 0,35'], note: true });
  assert.deepStrictEqual(C.surlignageDe(copie, { id: 'a1' }, paAncien), { indices: [3, 4], passages: ['U = 0,35'], note: false });
});
test('rien de surligné : liste vide si le critère compte, rien du tout sinon', () => {
  assert.deepStrictEqual(C.surlignageDe({}, { id: 'a1' }, paDonnees), { indices: [], passages: [], note: true });
  assert.strictEqual(C.surlignageDe({}, { id: 'a1' }, paAncien), null);
  assert.strictEqual(C.surlignageDe({ surlignages: { autre: { indices: [1], passages: ['x'] } } }, { id: 'a1' }, null), null);
});
test('copie de TD, question de cours, copie absente : pas de surlignage', () => {
  const copie = { surlignages: { a1: { indices: [1], passages: ['x'] } } };
  assert.strictEqual(C.surlignageDe(Object.assign({ type: 'td' }, copie), { id: 'a1' }, paDonnees), null);
  assert.strictEqual(C.surlignageDe(copie, { id: 'a1', cours: true }, paDonnees), null);
  assert.strictEqual(C.surlignageDe(null, { id: 'a1' }, paDonnees), null);
});
test('liste des passages : échappée, mention « non notées » hors critère (hors dossier au barème papier)', () => {
  global.DevoirAdmin = global.DevoirAdmin || { _esc: DevoirOutils.esc };   // l'écran échappe par DevoirAdmin
  const h = C._htmlPassages({ indices: [1], passages: ['<b>S</b> = 12 m²'], note: true });
  assert.ok(h.indexOf('&lt;b&gt;S&lt;/b&gt; = 12 m²') !== -1 && h.indexOf('<b>') === -1);
  assert.ok(h.indexOf('non notées') === -1);
  assert.ok(C._htmlPassages({ indices: [1], passages: ['x'], note: false }).indexOf('non notées') !== -1);
  assert.ok(/Rien n'a été surligné/.test(C._htmlPassages({ indices: [], passages: [], note: true })));
});

// ── Rangs (Task 8) : titre d'une copie de promotion ───────────────────────────
test('libelleExercice : copie de promotion → « Promotion vers <Palier> · essai k » ; sinon libellé habituel', () => {
  global.DevoirEngine = require('../js/devoir/devoirEngine.js');
  assert.strictEqual(C.libelleExercice({ type: 'entrainement', numero: null, promo: { palier_vise: 'platine', essai: 2 } }, { rang: 1 }), 'Promotion vers Platine · essai 2');
  assert.strictEqual(C.libelleExercice({ type: 'entrainement', promo: { palier_vise: 'maitre', essai: 1 } }, { rang: 1 }), 'Promotion vers Maître · essai 1');
  assert.strictEqual(C.libelleExercice({ type: 'entrainement', numero: 7, promo: null }, { rang: 1 }), DevoirEngine.libelleAttribution({ rang: 7 }));
  assert.strictEqual(C.libelleExercice({ type: 'evaluation' }, { rang: 3 }), DevoirEngine.libelleAttribution({ rang: 3 }));
  delete global.DevoirEngine;
});

// ── Pré-correction économique (2026-12-19) : bannière de la liste ─────────────
test('texteAvancement : copies immédiates et copies en pré-correction économique distinguées, sans le mot « IA »', () => {
  assert.strictEqual(C.texteAvancement(2, 0), 'Pré-correction en cours : 2 copies restantes. Vous pouvez fermer cette page, elle continue sans vous.');
  assert.strictEqual(C.texteAvancement(0, 1), '1 copie en pré-correction économique, résultat sous 24 h au plus. Vous pouvez fermer cette page, elle continue sans vous.');
  assert.strictEqual(C.texteAvancement(1, 3), 'Pré-correction en cours : 1 copie restante. 3 copies en pré-correction économique, résultat sous 24 h au plus. Vous pouvez fermer cette page, elle continue sans vous.');
  assert.strictEqual(C.texteAvancement(0, 0), '');
  assert.ok(!/\bIA\b/.test(C.texteAvancement(4, 5)));
});

// ── Barème papier (2026-12-19) : relecture ordinateur au sélecteur ─────────────
console.log('Barème papier : libellés des choix, fiche modifiée, rendu d\'une fiche');
global.DevoirAdmin = global.DevoirAdmin || { _esc: DevoirOutils.esc };
global.DevoirEngine = require('../js/devoir/devoirEngine.js');
global.DevoirCopiePdf = require('../js/devoir/devoirCopiePdf.js');

test('libelleChoix : Oui / Partielle / Non, paliers Tout / ¾ / ½ / 0 ; « absent » se lit Non ; inconnu ou vide → chaîne vide', () => {
  assert.deepStrictEqual(['valide', 'partiel', 'invalide', 'absent'].map(C.libelleChoix), ['Oui', 'Partielle', 'Non', 'Non']);
  assert.deepStrictEqual(['tout', 'trois_quarts', 'moitie', 'zero'].map(C.libelleChoix), ['Tout', '¾', '½', '0']);
  assert.deepStrictEqual([null, undefined, '', 'autre'].map(C.libelleChoix), ['', '', '', '']);
});

const fichePapier = {
  id: 'att-p', copie_id: 'copie-p', compte_dans_note: true, bareme_papier: true, statut: 'brouillon',
  updated_at: 1766140000123,
  ia: {
    note_proposee: 5, note_max: 5, confiance: 0.9, alertes: [], ecarts: [], incertains: 1,
    criteres: [
      { critere_id: 'methode', statut: 'valide', a_voulu_dire: 'Φ = U × S × ΔT', justification: 'Formule complète.', extrait_reponse: 'Φ = U × S × ΔT', incertain: false },
      { critere_id: 'unite', statut: 'invalide', a_voulu_dire: '382, sans unité', justification: 'Aucune unité écrite.', extrait_reponse: '', incertain: true }
    ]
  },
  finale: {
    note: 4, note_max: 5,
    criteres: [
      { critere_id: 'methode', label: 'Formule littérale', points_obtenus: 2, points_max: 2, echelle: 'oui_non', choix: 'valide' },
      { critere_id: 'calcul', label: 'Application numérique', points_obtenus: 1, points_max: 1, echelle: 'oui_non', choix: 'valide' },
      { critere_id: 'resultat', label: 'Résultat', points_obtenus: 1, points_max: 1, echelle: 'oui_non', choix: 'valide' },
      { critere_id: 'unite', label: 'Unités', points_obtenus: 0, points_max: 1, echelle: 'oui_non', choix: 'absent' }
    ]
  }
};
const paPapier = { bareme: [
  { id: 'methode', label: 'Formule littérale', points: 2, echelle: 'oui_non' },
  { id: 'calcul', label: 'Application numérique', points: 1, echelle: 'oui_non' },
  { id: 'resultat', label: 'Résultat', points: 1, echelle: 'oui_non' },
  { id: 'unite', label: 'Unités', points: 1, echelle: 'oui_non', attendu: 'W/(m²·K), m², K → W' }
] };
const luPapier = (choix, extra) => Object.assign({
  attribution_id: 'att-p',
  criteres: fichePapier.finale.criteres.map((c) => ({ critere_id: c.critere_id, choix: (choix || {})[c.critere_id] || c.choix })),
  compte_dans_note: true
}, extra || {});

test('ficheModifiee (papier) : mêmes choix → non ; un choix changé → oui ; « Non » relu « absent » → non', () => {
  assert.strictEqual(C.ficheModifiee(fichePapier, luPapier()), false);
  assert.strictEqual(C.ficheModifiee(fichePapier, luPapier({ methode: 'invalide' })), true);
  assert.strictEqual(C.ficheModifiee(fichePapier, luPapier({ unite: 'invalide' })), true, 'absent → invalide : le choix change');
  assert.strictEqual(C.ficheModifiee(fichePapier, luPapier(null, { compte_dans_note: false })), true);
});
test('ficheModifiee (papier) : critère sans choix (pas de proposition) laissé vide → non ; choisi → oui', () => {
  const f = JSON.parse(JSON.stringify(fichePapier));
  f.finale.criteres[0].choix = null;
  assert.strictEqual(C.ficheModifiee(f, { criteres: f.finale.criteres.slice(1).map((c) => ({ critere_id: c.critere_id, choix: c.choix })), compte_dans_note: true }), false);
  assert.strictEqual(C.ficheModifiee(f, { criteres: [{ critere_id: 'methode', choix: 'partiel' }], compte_dans_note: true }), true);
});

const htmlPapier = (fiche, pa) => C._htmlFiche({ id: 'att-p' }, fiche, pa, 'Φ = U × S × ΔT\n382');
test('fiche papier : sélecteur radio par critère, pré-réglé sur le choix enregistré (« absent » coché sur Non)', () => {
  const h = htmlPapier(fichePapier, paPapier);
  assert.strictEqual((h.match(/class="dc-choix"[^>]*role="radiogroup"/g) || []).length, 4, 'un groupe radio par critère');
  assert.ok(/name="dc-att-p-methode" value="valide" data-points="2" checked/.test(h), 'Oui coché sur la formule');
  assert.ok(/name="dc-att-p-unite" value="absent" data-points="0" checked/.test(h), '« absent » : Non coché, valeur gardée');
  assert.ok(/value="partiel" data-points="1"/.test(h), 'Partielle = moitié de 2 points');
  ['Oui', 'Partielle', 'Non'].forEach((l) => assert.ok(h.indexOf('>' + l + '</span>') !== -1, l));
});
test('fiche papier : points du critère, « Il a voulu dire », « Attendu », pourquoi replié avec le passage cité', () => {
  const h = htmlPapier(fichePapier, paPapier);
  assert.ok(/<strong class="dc-critere-obtenus">2<\/strong> \/ 2/.test(h), 'points de la formule');
  const t = h.replace(/<[^>]*>/g, '');
  assert.ok(t.indexOf('Il a voulu dire : 382, sans unité') !== -1);
  assert.ok(t.indexOf('Attendu : W/(m²·K), m², K → W') !== -1);
  assert.ok(/<details class="dc-pourquoi"><summary>Pourquoi<\/summary>[^]*Formule complète\.[^]*Passage cité/.test(h));
  assert.ok(/Proposé : Non/.test(h) && /incertain/.test(h), 'proposition et doute lisibles');
});
test('fiche papier : erreurs de la réponse en tête (une phrase et le passage cité), « Aucune erreur relevée. », rien sur une réponse vide', () => {
  const f = JSON.parse(JSON.stringify(fichePapier));
  f.ia.erreurs = [{ description: 'Unité du résultat oubliée.', extrait_reponse: '382' }, { description: '  ', extrait_reponse: '' }];
  let h = htmlPapier(f, paPapier);
  assert.ok(/Erreurs relevées<\/div><ul class="dc-liste dc-erreurs"><li>Unité du résultat oubliée\. <span class="dv-carte-meta">« [^»]*382[^»]* »<\/span><\/li><\/ul>/.test(h), h.slice(0, 600));
  assert.ok(h.indexOf('Erreurs relevées') < h.indexOf('dc-critere'), 'avant les critères');
  f.ia.erreurs = [];
  assert.ok(htmlPapier(f, paPapier).indexOf('Aucune erreur relevée.') !== -1);
  f.ia.alertes = ['reponse_vide'];
  assert.ok(htmlPapier(f, paPapier).indexOf('Erreurs relevées') === -1, 'réponse vide : rien');
  delete f.ia.erreurs; f.ia.alertes = [];
  assert.ok(htmlPapier(f, paPapier).indexOf('Erreurs relevées') === -1, 'proposition sans liste : rien');
});
test('fiche papier : total « 4 / 5 », ni −/+, ni champ de points, ni commentaire, axes, démarche, écarts, remarque', () => {
  const f = JSON.parse(JSON.stringify(fichePapier));
  Object.assign(f.ia, { ecarts_corrige: [{ critere_id: 'unite', dans_la_copie: 'x', attendu: 'y', manque: 'z' }], etapes: [{ libelle: 'Calculer', statut: 'validee' }],
    erreurs: [{ etiquette: 'unité', gravite: 'mineure', description: 'd' }], note_pour_enseignant: 'Remarque' });
  f.finale.commentaire_pour_etudiant = 'Ancien commentaire';
  const h = htmlPapier(f, paPapier);
  assert.ok(/id="dc-total-att-p">4 \/ 5</.test(h), 'total de l\'exercice');
  ['dc-pas', 'dc-points', 'dc-commentaire', 'dc-axes', 'dc-demarche', 'dc-ecarts-corrige', 'Remarque pour vous', 'Ancien commentaire'].forEach((x) => assert.ok(h.indexOf(x) === -1, x));
  assert.ok(h.indexOf('dc-compte') !== -1 && h.indexOf('dc-enregistrer') !== -1, 'prise en compte et enregistrement gardés');
  assert.ok(!/\bIA\b/.test(h.replace(/<[^>]*>/g, ' ')), 'aucune mention « IA »');
});
test('fiche papier : dossier plafonné → « 15,5 / 21 → 4,4 / 6 » (comme la copie à rendre)', () => {
  const f = JSON.parse(JSON.stringify(fichePapier));
  Object.assign(f.finale, { note: 15.5, note_max: 21 });
  f.plafond = 6;
  assert.ok(/id="dc-total-att-p">15,5 \/ 21 → 4,4 \/ 6</.test(htmlPapier(f, paPapier)));
});
test('fiche papier : paliers d\'une question de cours, attendu sur plusieurs lignes', () => {
  const f = { id: 'att-c', copie_id: 'c', compte_dans_note: true, bareme_papier: true, finale: { note: 0.75, note_max: 1, criteres: [
    { critere_id: 'q1', label: 'Question 1', points_obtenus: 0.75, points_max: 1, echelle: 'paliers', choix: 'trois_quarts', nature: 'element', bloc: 'q1' }] } };
  const h = C._htmlFiche({ id: 'att-c' }, f, { bareme: [{ id: 'q1', points: 1, echelle: 'paliers', attendu: '• La résistance\n• Le flux' }] }, '');
  ['Tout', '¾', '½', '0'].forEach((l) => assert.ok(h.indexOf('>' + l + '</span>') !== -1, l));
  assert.ok(/value="trois_quarts" data-points="0.75" checked/.test(h));
  assert.ok(h.indexOf('• La résistance<br>• Le flux') !== -1, 'attendu en liste');
});
test('fiche convertie (ancienne proposition : ids q1_*, sans « il a voulu dire ») : pas de ligne « Il a voulu dire », pas de plantage', () => {
  const f = { id: 'att-c', copie_id: 'c', compte_dans_note: true, bareme_papier: true,
    ia: { note_proposee: 80, note_max: 100, confiance: 0.9, alertes: [], ecarts: [], criteres: [{ critere_id: 'q1_a', statut: 'valide', points_obtenus: 40, justification: 'ancien' }] },
    finale: { note: 1, note_max: 1, criteres: [{ critere_id: 'q1', label: 'Question 1', points_obtenus: 1, points_max: 1, echelle: 'paliers', choix: 'tout' }] } };
  const h = C._htmlFiche({ id: 'att-c' }, f, {}, '');
  assert.ok(h.indexOf('Il a voulu dire') === -1);
  assert.ok(/value="tout" data-points="1" checked/.test(h));
  assert.ok(h.indexOf('80 / 100') === -1, 'ancienne note sur 100 non montrée en face du barème papier');
});
test('ancienne fiche non convertie : rendu en points inchangé (champ, −/+, commentaire)', () => {
  const h = C._htmlFiche({ id: 'att-1' }, fiche, {}, '');
  assert.ok(h.indexOf('dc-points') !== -1 && h.indexOf('dc-pas') !== -1 && h.indexOf('dc-commentaire') !== -1);
  assert.ok(h.indexOf('role="radiogroup"') === -1);
});
test('fiche papier : « Attendu » des critères de calcul lu dans le corrigé de la variante (DevoirEngine.attenduCritere)', () => {
  const pa = Object.assign({}, paPapier, { corrige: { resultat: 'phi', valeur_affichee: '382', unite: 'W', etapes: ['$\\Phi = U \\cdot S \\cdot \\Delta T = 0{,}35 \\times 42 \\times 26 = 382$ W'] } });
  const t = htmlPapier(fichePapier, pa).replace(/<[^>]*>/g, '');
  assert.ok(t.indexOf('Attendu : $\\Phi = U \\cdot S \\cdot \\Delta T$') !== -1, 'formule littérale');
  assert.ok(t.indexOf('Attendu : $\\Phi = 0{,}35 \\times 42 \\times 26$') !== -1, 'application numérique');
  assert.ok(t.indexOf('Attendu : 382 W') !== -1, 'résultat');
  assert.ok(t.indexOf('Attendu : W') !== -1, 'unité');
});
test('fiche papier : en-tête « Proposition » d\'un dossier ramené sur 6', () => {
  const f = JSON.parse(JSON.stringify(fichePapier));
  Object.assign(f.ia, { note_proposee: 15.5, note_max: 21 });
  Object.assign(f.finale, { note: 15.5, note_max: 21 });
  f.plafond = 6;
  assert.ok(/Proposition : <strong>15,5 \/ 21 → 4,4 \/ 6<\/strong>/.test(htmlPapier(f, paPapier)));
});
test('estFichePapier : même règle que le serveur (bareme_papier === true)', () => {
  assert.strictEqual(C.estFichePapier(fichePapier), true);
  assert.strictEqual(C.estFichePapier({ finale: { criteres: [{ critere_id: 'x', echelle: 'oui_non' }] } }), false);
  assert.strictEqual(C.estFichePapier(null), false);
});
test('vueLe : date de la fiche vue, ou celle renvoyée par le dernier enregistrement si plus récente', () => {
  assert.strictEqual(C.vueLe(fichePapier, null), 1766140000123);
  assert.strictEqual(C.vueLe(fichePapier, 1766140009999), 1766140009999);
  assert.strictEqual(C.vueLe({ updated_at: { toMillis: () => 5 } }, 3), 5);
  assert.strictEqual(C.vueLe({}, null), null);
});

console.log(passes + ' test(s) réussi(s)' + (process.exitCode ? ', des échecs' : '') + '.');
