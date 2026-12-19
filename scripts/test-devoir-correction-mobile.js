// Tests de la partie pure de js/devoir/devoirCorrectionMobile.js (page de correction sur téléphone,
// 2026-12-19) : critères « à voir » et « sûrs », file locale des choix (hors connexion), récap de la
// copie, équations coupées aux « = ».
// Usage : node scripts/test-devoir-correction-mobile.js
const assert = require('assert');
global.DevoirOutils = require('../js/devoir/devoirOutils.js');
global.DevoirEngine = require('../js/devoir/devoirEngine.js');
const M = require('../js/devoir/devoirCorrectionMobile.js');

let passes = 0;
function test(nom, fn) {
  try { fn(); passes++; console.log('  ok  ' + nom); }
  catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; }
}

// Faux stockage du téléphone (même interface que localStorage).
function fauxStockage() {
  const d = {};
  return {
    getItem: (k) => (Object.prototype.hasOwnProperty.call(d, k) ? d[k] : null),
    setItem: (k, v) => { d[k] = String(v); },
    removeItem: (k) => { delete d[k]; },
    key: (i) => Object.keys(d)[i] || null,
    get length() { return Object.keys(d).length; },
    _d: d
  };
}

// ── trier ─────────────────────────────────────────────────────────────────────
const calcul = (choix) => ['methode', 'calcul', 'resultat', 'unite'].map((id, i) => ({
  critere_id: id, label: id, points_max: [2, 1, 1, 1][i], echelle: 'oui_non', choix: choix[i]
}));
const prop = (statuts, incertains) => ['methode', 'calcul', 'resultat', 'unite'].map((id, i) => ({
  critere_id: id, statut: statuts[i], incertain: !!(incertains && incertains[i])
}));

test('trier : tout sûr quand les choix sont tranchés et la proposition certaine', () => {
  const r = M.trier(calcul(['valide', 'valide', 'invalide', 'absent']), prop(['valide', 'valide', 'invalide', 'absent']));
  assert.deepStrictEqual(r.aVoir.map((c) => c.critere_id), []);
  assert.deepStrictEqual(r.surs.map((c) => c.critere_id), ['methode', 'calcul', 'resultat', 'unite']);
});
test('trier : incertain, partiel, critère sans proposition → à voir, ordre du barème gardé', () => {
  const finale = calcul(['valide', 'partiel', 'valide', 'invalide']);
  const ia = prop(['valide', 'partiel', 'valide', 'invalide'], [false, false, false, true]).filter((c) => c.critere_id !== 'resultat');
  const r = M.trier(finale, ia);
  assert.deepStrictEqual(r.aVoir.map((c) => c.critere_id), ['calcul', 'resultat', 'unite']);
  assert.deepStrictEqual(r.surs.map((c) => c.critere_id), ['methode']);
});
test('trier : paliers ¾ et ½ à voir, Tout et 0 sûrs', () => {
  const finale = ['q1', 'q2', 'q3', 'q4'].map((id, i) => ({ critere_id: id, echelle: 'paliers', choix: ['tout', 'trois_quarts', 'moitie', 'zero'][i] }));
  const ia = finale.map((c) => ({ critere_id: c.critere_id, statut: c.choix }));
  const r = M.trier(finale, ia);
  assert.deepStrictEqual(r.aVoir.map((c) => c.critere_id), ['q2', 'q3']);
  assert.deepStrictEqual(r.surs.map((c) => c.critere_id), ['q1', 'q4']);
});
test('trier : fiche convertie (propositions q1_* d\'avant, aucune proposition) → tout à voir, sans erreur', () => {
  const finale = [{ critere_id: 'q1', echelle: 'paliers', choix: 'tout' }, { critere_id: 'q2', echelle: 'paliers', choix: 'zero' }];
  assert.deepStrictEqual(M.trier(finale, [{ critere_id: 'q1_a', statut: 'valide' }]).aVoir.length, 2);
  assert.deepStrictEqual(M.trier(finale, null).aVoir.length, 2);
  assert.deepStrictEqual(M.trier(null, null), { aVoir: [], surs: [] });
});
test('trier : proposition hors de l\'échelle du critère (ancien format) → à voir', () => {
  const r = M.trier([{ critere_id: 'q1', echelle: 'paliers', choix: 'tout' }], [{ critere_id: 'q1', statut: 'valide' }]);
  assert.deepStrictEqual(r.aVoir.map((c) => c.critere_id), ['q1']);
});
test('trier : critère sans choix (fiche à la main) → à voir', () => {
  const r = M.trier([{ critere_id: 'methode', echelle: 'oui_non', choix: null }], [{ critere_id: 'methode', statut: 'valide' }]);
  assert.deepStrictEqual(r.aVoir.map((c) => c.critere_id), ['methode']);
});

// ── FileLocale ────────────────────────────────────────────────────────────────
test('FileLocale : noter, relire après « rechargement » (même stockage), clé spark_devoir_corr_<copie>', () => {
  const s = fauxStockage();
  M.FileLocale.utiliser(s);
  M.FileLocale.noter('c1', 'f1', 'unite', 'invalide', 1000);
  M.FileLocale.noter('c1', 'f1', 'methode', 'partiel', 1000);
  assert.ok(s.getItem('spark_devoir_corr_c1'), 'écrit dans le stockage du téléphone');
  // Rechargement de la page : nouvel accès au même stockage.
  M.FileLocale.utiliser(s);
  const e = M.FileLocale.enAttente('c1');
  assert.deepStrictEqual(e.map((x) => [x.ficheId, x.critereId, x.choix, x.vueLe]), [['f1', 'unite', 'invalide', 1000], ['f1', 'methode', 'partiel', 1000]]);
  assert.ok(e.every((x) => typeof x.a === 'number' && x.a > 0), 'horodatage');
  assert.ok(e[1].a > e[0].a, 'horodatages croissants');
});
test('FileLocale : un second toucher sur le même critère remplace le premier', () => {
  M.FileLocale.utiliser(fauxStockage());
  M.FileLocale.noter('c1', 'f1', 'unite', 'invalide', 1000);
  M.FileLocale.noter('c1', 'f1', 'unite', 'partiel', 2000);
  const e = M.FileLocale.enAttente('c1');
  assert.deepStrictEqual(e.map((x) => [x.critereId, x.choix, x.vueLe]), [['unite', 'partiel', 2000]]);
});
test('FileLocale : retirer les critères envoyés ; un choix touché pendant l\'envoi reste', () => {
  const s = fauxStockage();
  M.FileLocale.utiliser(s);
  M.FileLocale.noter('c1', 'f1', 'unite', 'invalide', 1000);
  M.FileLocale.noter('c1', 'f2', 'methode', 'valide', 1000);
  const envoyes = M.FileLocale.enAttente('c1').filter((x) => x.ficheId === 'f1');
  // Pendant l'envoi : nouveau toucher sur le même critère.
  M.FileLocale.noter('c1', 'f1', 'unite', 'partiel', 1000);
  M.FileLocale.retirer('c1', 'f1', ['unite'], envoyes[0].a);
  assert.deepStrictEqual(M.FileLocale.enAttente('c1').map((x) => [x.ficheId, x.critereId, x.choix]), [['f2', 'methode', 'valide'], ['f1', 'unite', 'partiel']]);
  M.FileLocale.retirer('c1', 'f1', ['unite']);
  M.FileLocale.retirer('c1', 'f2', ['methode']);
  assert.deepStrictEqual(M.FileLocale.enAttente('c1'), []);
  assert.strictEqual(s.getItem('spark_devoir_corr_c1'), null, 'plus rien en attente : clé effacée');
});
test('FileLocale : validation demandée, gardée au rechargement, puis oubliée', () => {
  const s = fauxStockage();
  M.FileLocale.utiliser(s);
  assert.strictEqual(M.FileLocale.validationDemandee('c2'), false);
  M.FileLocale.demanderValidation('c2');
  M.FileLocale.utiliser(s);
  assert.strictEqual(M.FileLocale.validationDemandee('c2'), true);
  assert.deepStrictEqual(M.FileLocale.copies(), ['c2']);
  M.FileLocale.oublierValidation('c2');
  assert.strictEqual(M.FileLocale.validationDemandee('c2'), false);
  assert.deepStrictEqual(M.FileLocale.copies(), []);
});
test('FileLocale : majVueLe enchaîne vue_le sur la date du dernier enregistrement (pas de faux conflit)', () => {
  M.FileLocale.utiliser(fauxStockage());
  M.FileLocale.noter('c1', 'f1', 'unite', 'invalide', 1000);
  M.FileLocale.noter('c1', 'f2', 'unite', 'invalide', 1000);
  M.FileLocale.majVueLe('c1', 'f1', 5000);
  assert.deepStrictEqual(M.FileLocale.enAttente('c1').map((x) => x.vueLe), [5000, 1000]);
  M.FileLocale.majVueLe('c1', 'f1', 3000);
  assert.strictEqual(M.FileLocale.enAttente('c1')[0].vueLe, 5000, 'jamais en arrière');
});
test('FileLocale : stockage illisible ou plein → gardé en mémoire, rien ne casse', () => {
  const casse = { getItem: () => { throw new Error('refus'); }, setItem: () => { throw new Error('plein'); }, removeItem: () => {}, key: () => null, length: 0 };
  M.FileLocale.utiliser(casse);
  M.FileLocale.noter('c3', 'f1', 'unite', 'invalide', 1);
  assert.deepStrictEqual(M.FileLocale.enAttente('c3').map((x) => x.choix), ['invalide']);
  assert.strictEqual(M.FileLocale.persistant(), false);
  M.FileLocale.utiliser(fauxStockage());
  M.FileLocale.noter('c3', 'f1', 'unite', 'invalide', 1);
  assert.strictEqual(M.FileLocale.persistant(), true);
});
test('FileLocale : copies() liste les copies en attente, sans les autres clés du site', () => {
  const s = fauxStockage();
  s.setItem('sparkTheme', 'dark');
  M.FileLocale.utiliser(s);
  M.FileLocale.noter('a', 'f', 'x', 'valide', 1);
  M.FileLocale.noter('b', 'f', 'x', 'valide', 1);
  assert.deepStrictEqual(M.FileLocale.copies().sort(), ['a', 'b']);
});

// ── appliquerChoix (choix en attente posés sur la fiche affichée) ────────────────
test('appliquerChoix : le choix en attente remplace celui du serveur, points et note recalculés', () => {
  const fiche = { id: 'f1', finale: { note: 5, note_max: 5, criteres: calcul(['valide', 'valide', 'valide', 'valide']).map((c) => Object.assign(c, { points_obtenus: c.points_max })) } };
  const vue = M.appliquerChoix(fiche, { unite: 'invalide', methode: 'partiel', inconnu: 'valide' });
  assert.deepStrictEqual(vue.finale.criteres.map((c) => [c.choix, c.points_obtenus]), [['partiel', 1], ['valide', 1], ['valide', 1], ['invalide', 0]]);
  assert.strictEqual(vue.finale.note, 3);
  assert.strictEqual(fiche.finale.note, 5, 'fiche d\'origine intacte');
  assert.strictEqual(M.appliquerChoix(fiche, {}), fiche, 'rien en attente : même fiche');
});
test('appliquerChoix : choix hors de l\'échelle ignoré', () => {
  const fiche = { id: 'f1', finale: { note: 1, note_max: 1, criteres: [{ critere_id: 'q1', echelle: 'paliers', points_max: 1, points_obtenus: 1, choix: 'tout' }] } };
  assert.strictEqual(M.appliquerChoix(fiche, { q1: 'valide' }).finale.criteres[0].choix, 'tout');
});

// ── recap ─────────────────────────────────────────────────────────────────────
const fichePapier = (id, note, max, choix, statuts, o) => Object.assign({
  id, bareme_papier: true, compte_dans_note: true,
  finale: { note, note_max: max, criteres: choix.map((c, i) => ({ critere_id: 'k' + i, echelle: 'oui_non', choix: c, points_max: 1, points_obtenus: c === 'valide' ? 1 : 0 })) },
  ia: { criteres: statuts.map((s, i) => ({ critere_id: 'k' + i, statut: s })) }
}, o || {});

test('recap : notes des exercices, note sur 20 (dossier ramené sur 6), critères changés', () => {
  const attributions = [
    { id: 'a1', rang: 1, titre: 'Déperditions' },
    { id: 'a2', rang: 2, titre: 'Acoustique' },
    { id: 'a3', rang: 3, dossier: true, titre: 'Chaufferie' },
    { id: 'a4', rang: 0, cours: true, titre: 'Questions de cours' }
  ];
  const fiches = [
    fichePapier('a1', 4, 5, ['valide', 'invalide'], ['valide', 'valide']),       // 1 changé
    fichePapier('a2', 5, 5, ['valide', 'absent'], ['valide', 'invalide']),       // Non = Non : pas changé
    fichePapier('a3', 15.5, 21, ['valide'], ['valide'], { plafond: 6 }),
    fichePapier('a4', 2.25, 3, ['partiel', null], ['valide', 'valide'])          // 1 changé, 1 sans choix
  ];
  const r = M.recap(fiches, attributions);
  // 4 + 5 + 15,5 × 6 / 21 + 2,25 = 15,68 sur 19 → 16,5 / 20
  assert.strictEqual(r.note20, 16.5);
  assert.deepStrictEqual(r.exercices.map((x) => [x.titre, x.note, x.max, x.plafond]), [
    ['Exercice 1 — Déperditions', 4, 5, null],
    ['Exercice 2 — Acoustique', 5, 5, null],
    ['Dossier — Chaufferie', 15.5, 21, 6],
    ['Questions de cours', 2.25, 3, null]
  ]);
  assert.strictEqual(r.changes, 2);
});
test('recap : exercice qui ne compte pas hors de la note ; exemple de la spec (16,6 → 16,5)', () => {
  const attributions = [{ id: 'a1', rang: 1, titre: 'A' }, { id: 'a2', rang: 2, titre: 'B' }];
  const fiches = [fichePapier('a1', 4, 5, [], []), fichePapier('a2', 0, 5, [], [], { compte_dans_note: false })];
  const r = M.recap(fiches, attributions);
  assert.strictEqual(r.note20, 16);
  assert.strictEqual(r.exercices[1].compte, false);
  assert.strictEqual(M.recap([], []).note20, 0);
});

// ── Équations coupées aux « = » ──────────────────────────────────────────────────
test('couperEquation : chaque « = » de premier niveau aligné, une ligne par égalité (comme la maquette)', () => {
  const r = M.couperEquation('\\Phi=U\\cdot S=0{,}35\\times 42');
  assert.strictEqual(r, '\\begin{aligned}\\Phi &= U\\cdot S \\\\ &= 0{,}35\\times 42\\end{aligned}');
  assert.strictEqual((r.match(/&=/g) || []).length, 2, 'coupée aux deux « = »');
  assert.strictEqual((r.match(/\\\\/g) || []).length, 1, 'deux lignes : Φ = U·S, puis = 0,35 × 42');
});
test('couperEquation : rien n\'est coupé dans {…}, ni une égalité simple, ni un environnement', () => {
  assert.strictEqual(M.couperEquation('\\frac{a=b}{c}'), '\\frac{a=b}{c}');
  assert.strictEqual(M.couperEquation('\\frac{a=b}{c}=d'), '\\frac{a=b}{c}=d', 'un seul « = » de premier niveau');
  assert.strictEqual(M.couperEquation('P=U\\times I'), 'P=U\\times I');
  assert.strictEqual(M.couperEquation('\\begin{aligned}a&=b\\\\&=c\\end{aligned}'), '\\begin{aligned}a&=b\\\\&=c\\end{aligned}');
  assert.strictEqual(M.couperEquation('\\{a=b\\}=c=d'), '\\begin{aligned}\\{a &= b\\} \\\\ &= c \\\\ &= d\\end{aligned}', 'accolades échappées : pas de profondeur');
  assert.strictEqual(M.couperEquation(''), '');
});
test('couperTexte : ligne de texte à plusieurs « = » coupée, le reste intact', () => {
  assert.strictEqual(M.couperTexte('Φ = U × S × ΔT = 0,35 × 42 × 26 = 382'), 'Φ = U × S × ΔT\n= 0,35 × 42 × 26\n= 382');
  assert.strictEqual(M.couperTexte('P = U × I\nsans égalité'), 'P = U × I\nsans égalité');
});

// ── Libellés courts de la ligne « sûrs » ─────────────────────────────────────────
test('libelleCourt : Formule, A.N., Résultat, Unités ; question de dossier préfixée ; libellé abrégé sinon', () => {
  assert.deepStrictEqual(['methode', 'calcul', 'resultat', 'unite'].map((id) => M.libelleCourt({ critere_id: id, label: 'x' })), ['Formule', 'A.N.', 'Résultat', 'Unités']);
  assert.strictEqual(M.libelleCourt({ critere_id: 'q2_unite', label: 'x' }), 'Q2 Unités');
  assert.strictEqual(M.libelleCourt({ critere_id: 'donnees', label: 'Choix des données', surlignage: true }), 'Données');
  assert.strictEqual(M.libelleCourt({ critere_id: 'q1', label: 'Question 1' }), 'Question 1');
  assert.strictEqual(M.libelleCourt({ critere_id: 'e1', label: 'Le rôle de la résistance thermique de l\'isolant' }), 'Le rôle de la résis…');
});

// ── Erreur de réseau ou refus du serveur ─────────────────────────────────────────
test('erreurReseau : coupure (pas de code, internal, unavailable, délai) gardée en file ; refus du serveur non', () => {
  assert.strictEqual(M.erreurReseau({ message: 'Service indisponible (réseau ?)' }, true), true);
  assert.strictEqual(M.erreurReseau({ code: 'functions/internal' }, true), true);
  assert.strictEqual(M.erreurReseau({ code: 'functions/unavailable' }, true), true);
  assert.strictEqual(M.erreurReseau({ code: 'functions/deadline-exceeded' }, true), true);
  assert.strictEqual(M.erreurReseau({ code: 'functions/unauthenticated' }, true), true);
  assert.strictEqual(M.erreurReseau({ code: 'functions/invalid-argument' }, true), false);
  assert.strictEqual(M.erreurReseau({ code: 'functions/failed-precondition' }, true), false);
  assert.strictEqual(M.erreurReseau({ code: 'functions/invalid-argument' }, false), true, 'navigateur hors ligne : toujours le réseau');
});

// ── Garde de la validation (double toucher sur « Récap », copie suivante en chargement) ──
test('validationPermise : seulement le récap de la copie affichée, et pas dans les 600 ms d\'un changement d\'écran', () => {
  M._ecran = 'recap';
  M._copieVue = 'c1';
  M.marquerChangement(1000);
  assert.strictEqual(M.validationPermise('c1', 1300), false, 'double toucher : trop tôt');
  assert.strictEqual(M.validationPermise('c1', 1600), true);
  assert.strictEqual(M.validationPermise('c2', 5000), false, 'copie suivante en chargement : jamais vue');
  M._ecran = 'copie';
  assert.strictEqual(M.validationPermise('c1', 5000), false, 'pas sur l\'écran de la copie');
  assert.strictEqual(M.gardePassee(1300), false, '« Récap » inerte aussi juste après un changement de copie');
  assert.strictEqual(M.gardePassee(1600), true);
  M._ecran = 'copie'; M._copieVue = null; M._gardeJusqua = 0;
});

// ── Un choix après « Valider » (hors connexion) annule la validation en attente ──
test('noterChoix : un choix sur une copie dont la validation attend le réseau annule cette validation', () => {
  M.FileLocale.utiliser(fauxStockage());
  M.FileLocale.demanderValidation('c1');
  const r = M.noterChoix('c1', 'f1', 'unite', 'invalide', 1000);
  assert.strictEqual(r.validationAnnulee, true);
  assert.strictEqual(M.FileLocale.validationDemandee('c1'), false, 'la note jamais vue ne part pas');
  assert.deepStrictEqual(M.FileLocale.enAttente('c1').map((x) => [x.critereId, x.choix]), [['unite', 'invalide']]);
  assert.strictEqual(M.noterChoix('c1', 'f1', 'methode', 'partiel', 1000).validationAnnulee, false);
});

// ── Envoi (serveur simulé) ─────────────────────────────────────────────────────────
const asynchrones = [];
function testAsync(nom, fn) { asynchrones.push([nom, fn]); }
const toasts = [];
let appels = [];
let repondre = () => ({});
function preparerEnvoi() {
  M.FileLocale.utiliser(fauxStockage());
  toasts.length = 0;
  appels = [];
  global.DevoirAdmin = { _toast: (m, t) => toasts.push([m, t]) };
  global.DevoirCorrection = { _copies: [{ id: 'c1', nom: 'Alice M.' }, { id: 'c2', nom: 'Bilal K.' }], _majLe: {}, _copieId: null, _zone: null };
  global.DevoirFirebase = { appeler: async (nom, d) => { appels.push([nom, d]); return repondre(nom, d); } };
  M._echec = false; M._horsLigne = false; M._envoye = false;
}
function arreterRelance() { if (M._minuteur) { clearTimeout(M._minuteur); M._minuteur = null; } }

testAsync('refus du serveur sur un choix : la validation demandée de la copie est annulée', async () => {
  preparerEnvoi();
  M.FileLocale.noter('c1', 'f1', 'unite', 'invalide', 1000);
  M.FileLocale.demanderValidation('c1');
  DevoirCorrection._copieId = 'c1';
  M._copieVue = 'c1';
  M._ecran = 'copie';
  const rendus = [];
  const [rendreExercice, rendreBarre] = [M._rendreExercice, M._rendreBarre];
  M._rendreExercice = (id) => rendus.push(['exercice', id]);
  M._rendreBarre = () => rendus.push(['barre']);
  repondre = (nom) => { if (nom === 'saveCorrection') { const e = new Error('Critère inconnu'); e.code = 'functions/invalid-argument'; throw e; } return {}; };
  const journal = console.error;
  console.error = () => {};
  try { assert.strictEqual(await M._envoyerCopie('c1'), 'ok'); } finally { console.error = journal; M._rendreExercice = rendreExercice; M._rendreBarre = rendreBarre; }
  assert.deepStrictEqual(appels.map((a) => a[0]), ['saveCorrection'], 'aucune validation envoyée');
  assert.strictEqual(M.FileLocale.validationDemandee('c1'), false);
  assert.deepStrictEqual(M.FileLocale.copies(), []);
  assert.strictEqual(toasts.length, 1, 'un seul avis : ' + JSON.stringify(toasts));
  assert.ok(/Alice M\./.test(toasts[0][0]) && /Critère inconnu/.test(toasts[0][0]) && /Validation annulée/.test(toasts[0][0]), toasts[0][0]);
  assert.deepStrictEqual(rendus, [['exercice', 'f1'], ['barre']], 'copie à l\'écran redessinée');
});

testAsync('refus du serveur pendant le récap de cette copie : récap entier redessiné, « Valider » de nouveau en garde', async () => {
  preparerEnvoi();
  M.FileLocale.noter('c1', 'f1', 'unite', 'invalide', 1000);
  M.FileLocale.demanderValidation('c1');
  const rendus = [];
  DevoirCorrection._copieId = 'c1';
  DevoirCorrection._afficher = () => rendus.push(['tout', M._ecran]);
  M._copieVue = 'c1';
  M._ecran = 'recap';
  M._gardeJusqua = 0;
  const [rendreExercice, rendreBarre] = [M._rendreExercice, M._rendreBarre];
  M._rendreExercice = (id) => rendus.push(['exercice', id]);
  M._rendreBarre = () => rendus.push(['barre']);
  repondre = (nom) => { if (nom === 'saveCorrection') { const e = new Error('Critère inconnu'); e.code = 'functions/invalid-argument'; throw e; } return {}; };
  const journal = console.error;
  console.error = () => {};
  try { await M._envoyerCopie('c1'); } finally { console.error = journal; M._rendreExercice = rendreExercice; M._rendreBarre = rendreBarre; }
  assert.deepStrictEqual(rendus, [['tout', 'recap']], 'le récap entier, pas seulement un exercice');
  assert.strictEqual(M.validationPermise('c1'), false, 'garde réarmée : pas de validation sur le récap d\'avant');
  assert.strictEqual(M.validationPermise('c1', Date.now() + 700), true);
  assert.strictEqual(M.FileLocale.validationDemandee('c1'), false);
  M._ecran = 'copie'; M._copieVue = null; M._gardeJusqua = 0;
});

testAsync('_rendreBarre : rien n\'est redessiné tant que la copie suivante n\'est pas à l\'écran (attente de lirePrive)', async () => {
  preparerEnvoi();
  const barre = { innerHTML: 'ancien récap' };
  global.document = { getElementById: (id) => (id === 'dcm-barre' ? barre : null) };
  const [htmlBarre, ordre] = [M._htmlBarre, M._ordre];
  M._htmlBarre = (copie) => 'barre de ' + copie.id;
  M._ordre = () => DevoirCorrection._copies;
  DevoirCorrection._etat = () => ({ code: 'a_relire' });
  try {
    DevoirCorrection._copieId = 'c2';
    M._copieVue = 'c1';
    M._rendreBarre();
    assert.strictEqual(barre.innerHTML, 'ancien récap', 'copie suivante encore en chargement');
    M._copieVue = 'c2';
    M._rendreBarre();
    assert.strictEqual(barre.innerHTML, 'barre de c2');
  } finally { delete global.document; M._htmlBarre = htmlBarre; M._ordre = ordre; M._copieVue = null; }
});

testAsync('envoi : le choix part avant la validation, qui part ensuite', async () => {
  preparerEnvoi();
  M.FileLocale.noter('c1', 'f1', 'unite', 'invalide', 1000);
  M.FileLocale.demanderValidation('c1');
  repondre = (nom) => (nom === 'saveCorrection' ? { maj_le: 2000 } : { note_finale: 12.5, note_sur: 20 });
  assert.strictEqual(await M._envoyerCopie('c1'), 'ok');
  assert.deepStrictEqual(appels.map((a) => a[0]), ['saveCorrection', 'validateCorrection']);
  assert.deepStrictEqual(appels[0][1].vue_le, 1000);
  assert.deepStrictEqual(M.FileLocale.copies(), []);
});

testAsync('en ligne mais serveur muet (internal) : les autres copies partent, « Envoi en échec » et non « Hors connexion »', async () => {
  preparerEnvoi();
  M.FileLocale.noter('c1', 'f1', 'unite', 'invalide', 1000);
  M.FileLocale.noter('c2', 'f2', 'unite', 'valide', 1000);
  repondre = (nom, d) => { if (d.attribution_id === 'f1') { const e = new Error('internal'); e.code = 'functions/internal'; throw e; } return { maj_le: 3000 }; };
  const enLigne = M._enLigne;
  M._enLigne = () => true;
  try { await M.envoyerTout(); } finally { M._enLigne = enLigne; arreterRelance(); }
  assert.deepStrictEqual(appels.map((a) => a[1].attribution_id), ['f1', 'f2'], 'la seconde copie est tentée');
  assert.deepStrictEqual(M.FileLocale.copies(), ['c1'], 'la première attend toujours');
  const t = M._texteEtat();
  assert.deepStrictEqual([t.hors, t.echec], [false, true]);
});

testAsync('hors connexion : un nouvel essai est planifié même si l\'événement « online » ne vient pas (iOS)', async () => {
  preparerEnvoi();
  M.FileLocale.noter('c1', 'f1', 'unite', 'invalide', 1000);
  const enLigne = M._enLigne;
  M._enLigne = () => false;
  try {
    await M.envoyerTout();
    assert.ok(M._minuteur, 'relance planifiée');
    assert.strictEqual(appels.length, 0);
    assert.strictEqual(M._texteEtat().hors, true);
  } finally { M._enLigne = enLigne; arreterRelance(); }
});

// ── Contraste des choix sélectionnés (page ordinateur et téléphone), lu dans css/styles.css ──
test('choix sélectionnés Oui / Partielle / Non : texte ≥ 4,5:1 sur leur fond, en clair et en sombre', () => {
  const CSS = require('fs').readFileSync(require('path').join(__dirname, '..', 'css', 'styles.css'), 'utf8');
  const variablesDe = (sel) => {
    const vars = {};
    const re = new RegExp(sel.source + '\\s*\\{([^}]*)\\}', 'g');
    let m;
    while ((m = re.exec(CSS))) m[1].replace(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi, (_, k, v) => { vars[k] = v.trim(); });
    return vars;
  };
  const luminance = (hex) => {
    let h = hex.replace('#', '');
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    if (!/^[0-9a-f]{6}$/i.test(h)) throw new Error('couleur non hexadécimale : ' + hex);
    return [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16) / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)))
      .reduce((t, c, i) => t + c * [0.2126, 0.7152, 0.0722][i], 0);
  };
  const contraste = (a, b) => { const x = luminance(a), y = luminance(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const resoudre = (v, x) => { let r = x; for (let i = 0; i < 5 && /^var\(/.test(r); i++) r = v[/var\((--[a-z0-9-]+)\)/.exec(r)[1]]; return r; };
  const clair = variablesDe(/:root/);
  const sombre = Object.assign({}, clair, variablesDe(/\[data-theme="dark"\]/));
  // Règles réellement appliquées aux choix cochés : fond et texte de chaque option.
  [['dc-choix-option', 'dc-choix-radio'], ['dcm-option', 'dcm-radio']].forEach(([option, radio]) => {
    ['ok', 'part', 'ko'].forEach((k) => {
      const re = new RegExp('\\.' + option + '--' + k + ' \\.' + radio + ':checked \\+ span \\{ background: (var\\(--[a-z0-9-]+\\)); color: (var\\(--[a-z0-9-]+\\)); \\}');
      const m = re.exec(CSS);
      assert.ok(m, 'règle absente : .' + option + '--' + k);
      [['clair', clair], ['sombre', sombre]].forEach(([nom, v]) => {
        const c = contraste(resoudre(v, m[1]), resoudre(v, m[2]));
        assert.ok(c >= 4.5, nom + ' : .' + option + '--' + k + ' ' + m[1] + ' / ' + m[2] + ' = ' + c.toFixed(2));
      });
    });
  });
});

// ── Note vue au récap, envoyée avec la validation (note_attendue) ──
test('FileLocale : la validation demandée garde la note sur 20 du récap ; oubliée avec elle', () => {
  M.FileLocale.utiliser(fauxStockage());
  M.FileLocale.demanderValidation('c1', 13.5);
  assert.strictEqual(M.FileLocale.validationDemandee('c1'), true);
  assert.strictEqual(M.FileLocale.noteValidation('c1'), 13.5);
  M.FileLocale.oublierValidation('c1');
  assert.strictEqual(M.FileLocale.noteValidation('c1'), null);
  M.FileLocale.demanderValidation('c2');
  assert.strictEqual(M.FileLocale.noteValidation('c2'), null, 'sans note : rien d\'inventé');
});

testAsync('validation en file : la note du récap part en note_attendue (absente si non gardée)', async () => {
  preparerEnvoi();
  M.FileLocale.noter('c1', 'f1', 'unite', 'invalide', 1000);
  M.FileLocale.demanderValidation('c1', 12.5);
  M.FileLocale.demanderValidation('c2');
  repondre = (nom) => (nom === 'saveCorrection' ? { maj_le: 2000 } : { note_finale: 12.5, note_sur: 20 });
  await M._envoyerCopie('c1');
  await M._envoyerCopie('c2');
  assert.deepStrictEqual(appels.filter((a) => a[0] === 'validateCorrection').map((a) => a[1]), [
    { copie_id: 'c1', note_attendue: 12.5 },
    { copie_id: 'c2' }
  ]);
});

testAsync('choix refusé (copie validée ailleurs entre-temps, failed-precondition) : choix abandonné, validation annulée, un avis', async () => {
  preparerEnvoi();
  M.FileLocale.noter('c1', 'f1', 'unite', 'invalide', 1000);
  M.FileLocale.demanderValidation('c1', 15);
  repondre = (nom) => {
    if (nom === 'saveCorrection') { const e = new Error('Copie validée entre-temps sur un autre appareil : rouvrez-la.'); e.code = 'functions/failed-precondition'; throw e; }
    return {};
  };
  const journal = console.error;
  console.error = () => {};
  try { assert.strictEqual(await M._envoyerCopie('c1'), 'ok'); } finally { console.error = journal; }
  assert.deepStrictEqual(appels.map((a) => a[0]), ['saveCorrection'], 'aucune validation envoyée');
  assert.deepStrictEqual(M.FileLocale.copies(), [], 'rien ne reste en file');
  assert.strictEqual(toasts.length, 1);
  assert.ok(/validée entre-temps/.test(toasts[0][0]) && /Validation annulée/.test(toasts[0][0]), toasts[0][0]);
  assert.ok(!/\.\./.test(toasts[0][0]), 'un seul point final : ' + toasts[0][0]);
});

testAsync('validation refusée (note différente de celle du récap) : oubliée, un avis, rien ne reste en file', async () => {
  preparerEnvoi();
  delete M._valideesIci.c1;
  M.FileLocale.demanderValidation('c1', 15);
  repondre = (nom) => {
    if (nom === 'validateCorrection') { const e = new Error('La note a changé depuis le récap. Revoyez le récap.'); e.code = 'functions/failed-precondition'; throw e; }
    return {};
  };
  const journal = console.error;
  console.error = () => {};
  try { assert.strictEqual(await M._envoyerCopie('c1'), 'ok'); } finally { console.error = journal; }
  assert.deepStrictEqual(M.FileLocale.copies(), []);
  assert.strictEqual(M._valideesIci.c1, undefined, 'jamais comptée comme validée ici');
  assert.strictEqual(toasts.length, 1);
  assert.ok(/non validée/.test(toasts[0][0]) && /récap/.test(toasts[0][0]), toasts[0][0]);
  assert.ok(!/\.\./.test(toasts[0][0]), 'un seul point final : ' + toasts[0][0]);
});

testAsync('« Valider et copie suivante » : la validation mise en file garde la note sur 20 affichée par le récap', async () => {
  preparerEnvoi();
  const attributions = [{ id: 'a1', rang: 1, titre: 'A' }, { id: 'a2', rang: 2, titre: 'B' }];
  DevoirCorrection._copies = [{ id: 'c1', nom: 'Alice M.', attributions }];
  DevoirCorrection._copieId = 'c1';
  DevoirCorrection._fichesDe = () => [fichePapier('a1', 4, 5, [], []), fichePapier('a2', 3, 5, [], [])];
  DevoirCorrection._etat = () => ({ code: 'a_relire' });
  DevoirCorrection._relire = () => {};
  DevoirCorrection.estFichePapier = (f) => f.bareme_papier === true;
  M._copieVue = 'c1';
  M._ecran = 'recap';
  M._gardeJusqua = 0;
  const [envoyer, prochaine] = [M.envoyerTout, M._prochaine];
  M.envoyerTout = () => Promise.resolve();
  M._prochaine = () => null;
  try { M._validerEtSuivante(); } finally { M.envoyerTout = envoyer; M._prochaine = prochaine; }
  assert.strictEqual(M.FileLocale.validationDemandee('c1'), true);
  // 7 points sur 10 → 14 / 20.
  assert.strictEqual(M.FileLocale.noteValidation('c1'), 14);
  M._ecran = 'copie'; M._copieVue = null; M._gardeJusqua = 0;
});

testAsync('récap : « Copie à rendre (PDF) » seulement pour une copie validée sans rien en attente', async () => {
  preparerEnvoi();
  const copie = { id: 'c1', nom: 'Alice M.', type: 'evaluation', attributions: [{ id: 'a1', rang: 1, titre: 'A' }] };
  let etat = { code: 'validee', note: 16 };
  Object.assign(DevoirCorrection, {
    _copies: [copie], _etat: () => etat, _fichesDe: () => [fichePapier('a1', 4, 5, [], [])],
    estFichePapier: (f) => f.bareme_papier === true, totalPapier: (n, m) => n + ' / ' + m,
    _aCopiePdf: (c) => etat.code === 'validee' && c.type !== 'td',
    _htmlBoutonCopiePdf: (c, id) => '<button id="' + id + '">Copie à rendre (PDF)</button>'
  });
  assert.ok(M._htmlRecap(copie).includes('id="dcm-copie-pdf"'), 'copie validée');
  M.FileLocale.noter('c1', 'a1', 'k0', 'valide', 1000);
  assert.ok(!M._htmlRecap(copie).includes('dcm-copie-pdf'), 'choix en attente : copie à revalider');
  M.FileLocale.utiliser(fauxStockage());
  M.FileLocale.demanderValidation('c1', 16);
  assert.ok(!M._htmlRecap(copie).includes('dcm-copie-pdf'), 'validation en attente du réseau');
  M.FileLocale.utiliser(fauxStockage());
  etat = { code: 'a_relire' };
  assert.ok(!M._htmlRecap(copie).includes('dcm-copie-pdf'), 'copie à valider');
});

// ── Réponse → Erreurs → Correction (2026-12-19.2) ──────────────────────────────────────────
test('erreursDe : liste de la pré-correction, sinon ancienne correction convertie ; rien sur réponse vide ou sans liste', () => {
  assert.deepStrictEqual(M.erreursDe({ ia: { erreurs: [{ description: ' ΔT pris à 20 K ', extrait_reponse: ' 0,35 × 12 × 20 ' }, { description: '', extrait_reponse: 'x' }, null] } }),
    [{ description: 'ΔT pris à 20 K', extrait: '0,35 × 12 × 20' }]);
  assert.deepStrictEqual(M.erreursDe({ ia: { erreurs: [] } }), []);
  assert.deepStrictEqual(M.erreursDe({ ia: { criteres: [] }, finale_avant_papier: { erreurs: [{ etiquette: 'unité', description: 'Unité oubliée.', extrait_reponse: '84' }] } }),
    [{ description: 'Unité oubliée.', extrait: '84' }]);
  assert.strictEqual(M.erreursDe({ ia: { erreurs: [{ description: 'x', extrait_reponse: '' }], alertes: ['reponse_vide'] } }), null);
  assert.strictEqual(M.erreursDe({ ia: { criteres: [] } }), null);
  assert.strictEqual(M.erreursDe(null), null);
});
test('htmlErreurs : description échappée et passage cité ; « Aucune erreur relevée. » ; rien sans liste', () => {
  const h = M.htmlErreurs({ ia: { erreurs: [{ description: 'a < b oublié', extrait_reponse: '<script>' }] } });
  assert.ok(/<div class="dcm-section dcm-erreurs"><div class="dcm-section-titre">Erreurs<\/div><ul class="dcm-erreurs-liste"><li>a &lt; b oublié <span class="dcm-extrait">« &lt;script&gt; »<\/span><\/li><\/ul><\/div>/.test(h), h);
  assert.ok(M.htmlErreurs({ ia: { erreurs: [] } }).includes('Aucune erreur relevée.'));
  assert.strictEqual(M.htmlErreurs({ ia: {} }), '');
});
test('htmlCorrection : résultat, étapes, éléments et réponse rédigée du corrigé, texte de l\'enseignant tel quel', () => {
  const h = M.htmlCorrection({ id: 'a1' }, {
    valeur_affichee: '88,2', unite: 'W', etapes: ['$\\Phi = U \\cdot S \\cdot \\Delta T$', ' '],
    elements: [{ label: 'Isolant', attendu: 'freine le <strong>flux</strong>' }], reponse_modele: 'Le flux vaut 88,2 W.'
  });
  assert.ok(h.startsWith('<div class="dcm-section dcm-correction"><div class="dcm-section-titre">Correction</div>'));
  assert.ok(h.includes('<strong>88,2 W</strong>'), 'résultat');
  assert.ok(h.includes('<ol class="dcm-etapes"><li>$\\Phi = U \\cdot S \\cdot \\Delta T$</li></ol>'), 'une étape, la vide écartée');
  assert.ok(h.includes('<li><strong>Isolant</strong> — freine le <strong>flux</strong></li>'), 'élément, HTML gardé');
  assert.ok(h.includes('Le flux vaut 88,2 W.'), 'réponse rédigée');
  assert.strictEqual(M.htmlCorrection({ id: 'a1' }, null), '');
  assert.strictEqual(M.htmlCorrection({ id: 'a1' }, {}), '');
});
test('htmlCorrection : dossier question par question, éléments rangés par bloc, « Q2 — » retiré', () => {
  const a = { dossier: true, questions: [{ id: 'q1', numero: 1 }, { id: 'q2', numero: 2 }] };
  const h = M.htmlCorrection(a, {
    questions: [{ numero: 1, valeur_affichee: '12', unite: 'kW', etapes: ['P = 12 kW'] }, { numero: 2 }],
    elements: [{ bloc: 'q2', label: 'Q2 — Conclusion', attendu: 'le générateur suffit' }, { label: 'Choix des données', attendu: 'S, U' }]
  });
  const q1 = h.indexOf('Question 1'), q2 = h.indexOf('Question 2'), donnees = h.indexOf('Choix des données');
  assert.ok(q1 !== -1 && q2 > q1 && donnees > q2, h);
  assert.ok(h.includes('<strong>12 kW</strong>') && h.includes('<strong>Conclusion</strong> — le générateur suffit'));
  assert.ok(!h.includes('Q2 —'));
});
test('_htmlExercice : Réponse, puis Erreurs, puis Correction, puis les choix ; plus de « Pourquoi »', () => {
  const stub = global.DevoirCorrection;
  const C = global.DevoirCorrection = require('../js/devoir/devoirCorrection.js');
  const fiche = {
    id: 'att-x', statut: 'brouillon', compte_dans_note: true, bareme_papier: true,
    finale: { note: 1, note_max: 2, criteres: [{ critere_id: 'e1', label: 'Idée', points_max: 1, points_obtenus: 1, echelle: 'oui_non', choix: 'valide', nature: 'element' }] },
    ia: { criteres: [{ critere_id: 'e1', statut: 'valide', a_voulu_dire: 'l\'isolant freine', justification: 'Idée juste.', incertain: false }], erreurs: [{ description: 'Pas de conclusion.', extrait_reponse: '' }] }
  };
  const avant = { prives: C._prives, fichesDe: C._fichesDe, vue: M._vueFiche };
  C._prives = { c9: { attributions: { 'att-x': { bareme: [{ id: 'e1', attendu: 'l\'isolant freine le flux' }], corrige: { elements: [{ label: 'Idée', attendu: 'freine le flux' }] } } } } };
  C._fichesDe = () => [fiche];
  M._vueFiche = (id, f) => f;
  try {
    const h = M._htmlExercice({ id: 'c9', reponses: { 'att-x': { blocs: { redaction: 'Il freine.' } } } }, { id: 'att-x', titre: 'Isolant', enonce: '<p>Q</p>', blocs: [{ id: 'redaction', label: 'Réponse' }] });
    const i = (x) => h.indexOf(x);
    assert.ok(i('dcm-reponse') < i('dcm-erreurs') && i('dcm-erreurs') < i('dcm-correction') && i('dcm-correction') < i('dcm-choix'), 'ordre');
    assert.ok(h.includes('Pas de conclusion.') && h.includes('Il a voulu dire'), 'erreur et « il a voulu dire »');
    assert.ok(!h.includes('Pourquoi') && !h.includes('Idée juste.'), 'plus de « Pourquoi »');
  } finally { C._prives = avant.prives; C._fichesDe = avant.fichesDe; M._vueFiche = avant.vue; global.DevoirCorrection = stub; }
});

(async () => {
  for (const [nom, fn] of asynchrones) {
    try { await fn(); passes++; console.log('  ok  ' + nom); }
    catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; }
  }
  console.log(passes + ' test(s) réussi(s)' + (process.exitCode ? ', des échecs' : '') + '.');
})();
