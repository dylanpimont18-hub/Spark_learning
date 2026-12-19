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

console.log(passes + ' test(s) réussi(s)' + (process.exitCode ? ', des échecs' : '') + '.');
