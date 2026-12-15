// Tests du moteur pur de la rubrique TD (js/devoir/devoirTd.js) et des fonctions pures de l'écran
// étudiant (js/devoir/devoirEleveTd.js).
// Usage : node scripts/test-devoir-td.js
const assert = require('assert');
const fs = require('fs');
const path = require('path');
global.DevoirOutils = require('../js/devoir/devoirOutils.js');   // fonctions communes (esc, ms, fr, duree…)
const T = require('../js/devoir/devoirTd.js');
const EcranTd = require('../js/devoir/devoirEleveTd.js');

let passes = 0;
function test(nom, fn) {
  try { fn(); passes++; console.log('  ok  ' + nom); }
  catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; }
}
const eq = assert.deepStrictEqual;
const lot = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'devoir-td', 'lot-mini.json'), 'utf8'));
function copieLot() { return JSON.parse(JSON.stringify(lot)); }
function sansCorrige(l) { const c = copieLot(); delete c.corrige; return c; }

test('comparerChamp : nombres', () => {
  eq(T.comparerChamp('3,60', '3.6'), 'juste');
  eq(T.comparerChamp('63,47 m²', '63,5'), 'a_voir');   // dans les 0,5 %, mais au-delà de la demi-unité
  eq(T.comparerChamp('63,47 m²', '64'), 'faux');
  eq(T.comparerChamp('12', '12 portes'), 'juste');
  eq(T.comparerChamp('12', '13'), 'faux');
  eq(T.comparerChamp('9,05 m (Revit affiche 9,0490)', '9,049'), 'juste');
  eq(T.comparerChamp('3,00 m', '300 cm'), 'a_voir');
  eq(T.comparerChamp('12', ''), 'faux');
  eq(T.comparerChamp('12', 'beaucoup'), 'a_voir');
  eq(T.comparerChamp('9,05 m', 'Mur 12 : 9,05 m'), 'a_voir');
  eq(T.comparerChamp('12', '15 portes dont 12'), 'a_voir');
  eq(T.comparerChamp('5', '5/0'), 'a_voir');
  eq(T.comparerChamp('2,5 m²', '2,5 m2'), 'juste');
  eq(T.comparerChamp('2,5 m2', '2,5 m²'), 'juste');
  eq(T.comparerChamp('0,129', '0,13'), 'a_voir');
});
test('comparerChamp : « juste » à moins d\'une demi-unité de la dernière décimale de l\'attendu', () => {
  eq(T.comparerChamp('63,47 m²', '63,47'), 'juste');
  eq(T.comparerChamp('63,47 m²', '63,474'), 'juste');     // dans la demi-unité (0,005)
  eq(T.comparerChamp('63,47 m²', '63,2'), 'a_voir');      // 0,4 % d'écart : à vérifier, plus « juste »
  eq(T.comparerChamp('63,47 m²', '63,48'), 'a_voir');     // 0,01 d'écart > 0,005
  eq(T.comparerChamp('9,05', '9,049'), 'juste');
  eq(T.comparerChamp('1 250', '1250'), 'juste');
  eq(T.comparerChamp('1 250', '1 250,4'), 'juste');       // demi-unité de l'entier : 0,5
  eq(T.comparerChamp('1 250', '1 251'), 'a_voir');        // 0,08 % : voisin, pas égal
  eq(T.comparerChamp('2', '2,4'), 'a_voir');              // plus précis que l'attendu, s'arrondit sur lui
  eq(T.comparerChamp('2', '2,6'), 'faux');
  eq(T.comparerChamp('0,00012', '0,00012'), 'juste');
});
test('comparerChamp : point employé comme séparateur de milliers → à voir, jamais faux', () => {
  eq(T.comparerChamp('1 250', '1.250'), 'a_voir');
  eq(T.comparerChamp('1 250 m²', '1.250 m²'), 'a_voir');
  eq(T.comparerChamp('1 250', '1.300'), 'faux');           // 1 300 : un autre nombre
  eq(T.comparerChamp('1,25', '1.250'), 'juste');          // vraie décimale à l'anglaise
});
test('comparerChamp : attendu composé → à voir quelle que soit la réponse', () => {
  const att = '4 couches : enduit, isolant PSE, béton, plâtre (de l\'extérieur vers l\'intérieur)';
  eq(T.comparerChamp(att, '4'), 'a_voir');
  eq(T.comparerChamp(att, '4 couches : béton, plâtre'), 'a_voir');
  eq(T.comparerChamp(att, '7'), 'a_voir');
  eq(T.comparerChamp('3,60 / 7,20', '3,60'), 'a_voir');
  eq(T.comparerChamp(att, ''), 'faux');
});
test('comparerChamp : unité d\'un seul côté et nombres différents → à voir', () => {
  eq(T.comparerChamp('3,60', '3600 mm'), 'a_voir');
  eq(T.comparerChamp('3,60', '3,8 m'), 'a_voir');
  eq(T.comparerChamp('3,60 m', '3600'), 'a_voir');
  eq(T.comparerChamp('3,60', '3,6 m'), 'juste');
  // gardés : un seul côté avec unité mais même nombre, ou nombre nu manifestement faux
  eq(T.comparerChamp('9,05 m (Revit affiche 9,0490)', '9,049'), 'juste');
  eq(T.comparerChamp('12', '12 portes'), 'juste');
  eq(T.comparerChamp('63,47 m²', '64'), 'faux');
  eq(T.comparerChamp('12', '13'), 'faux');
});
test('comparerChamp : textes', () => {
  eq(T.comparerChamp('ARRIÈRE (nord)', 'arriere'), 'juste');
  eq(T.comparerChamp('ARRIÈRE (nord)', 'Nord'), 'juste');
  eq(T.comparerChamp('VOILE-BA-20', 'voile ba 20'), 'juste');
  eq(T.comparerChamp('sud', 'le sud'), 'juste');
  eq(T.comparerChamp('Filaire', 'mode fil de fer'), 'a_voir');
  eq(T.comparerChamp('mur / cloison', 'Cloison'), 'juste');
  eq(T.comparerChamp('sud', 'ouest'), 'a_voir');
});
test('cleErreur', () => {
  eq(T.cleErreur('  Conversion   d\'unités.'), "conversion d'unités");
  eq(T.cleErreur(null), '');
  eq(T.cleErreur('Conversion d’unités . '), "conversion d'unités");
});
test('validerLot : le fixture est valide', () => { eq(T.validerLot(copieLot()), []); });
test('validerLot : défauts détectés', () => {
  let l = copieLot(); l.format = 'x'; assert.ok(T.validerLot(l).length > 0);
  l = copieLot(); l.parties[1].blocs[0].id = 'c1'; assert.ok(T.validerLot(l).length > 0);
  l = copieLot(); delete l.corrige.champs.c3; assert.ok(T.validerLot(l).length > 0);
  l = copieLot(); l.corrige.champs.c2.depend = ['zz']; assert.ok(T.validerLot(l).length > 0);
  l = copieLot(); l.duree_minutes = 10; assert.ok(T.validerLot(l).length > 0);
  l = copieLot(); l.corrige.bareme_defaut.long = -1; assert.ok(T.validerLot(l).length > 0);
  l = copieLot(); l.parties = []; assert.ok(T.validerLot(l).length > 0);
});
test('attributionsTd : 2 attributions, barème et privée', () => {
  const l = copieLot();
  const a = T.attributionsTd(sansCorrige(), l.corrige);
  eq(a.length, 2);
  const A = a[0], B = a[1];
  eq(A.publique.rang, 1); eq(B.publique.rang, 2);
  eq(A.publique.statut, 'active'); eq(A.publique.partie, 'A'); eq(B.publique.bonus, true);
  eq(A.publique.enonce, l.parties[0].html); eq(A.publique.medias, []); eq(A.publique.remplace, null);
  eq(A.publique.blocs.map(b => b.id), ['c1', 'c2', 'j3', 'k1', 'c3']);
  eq(A.publique.blocs.map(b => !!b.long), [false, false, true, false, true]);
  eq(A.publique.blocs[3].type, 'capture');
  eq(A.privee.exercice_id, 'td-fixture#A'); eq(A.privee.td_id, 'td-fixture'); eq(A.privee.type, 'td');
  eq(A.privee.chapitre, null); eq(A.privee.valeurs, {}); eq(A.privee.donnees, {}); eq(A.privee.bonus, false);
  eq(A.privee.bareme.map(b => [b.id, b.points, b.nature]),
    [['c1', 1, 'champ'], ['c2', 1, 'champ'], ['j3', 1, 'justification'], ['k1', 2, 'capture'], ['c3', 2, 'long']]);
  eq(A.privee.bareme[0].attendu, '3,60'); eq(A.privee.bareme[3].attendu, 'Capture de la vue 3D filtrée');
  assert.ok(!('attendu' in A.privee.bareme[2]));
  eq(A.privee.depend, { c2: ['c1'] });
  const ids = A.publique.blocs.map(b => b.id);
  Object.keys(A.privee.corrige).forEach(k => assert.ok(ids.indexOf(k) >= 0, k));
  assert.ok(!('j3' in A.privee.corrige));
  eq(B.privee.bareme.map(b => b.points), [1, 1]); eq(B.privee.bonus, true);
});
test('corrigerAuto : juste, dépendance faux', () => {
  const p = T.attributionsTd(sansCorrige(), copieLot().corrige)[0].privee;
  let r = T.corrigerAuto(p, { c1: '3.6', c2: 'arrière' });
  eq(r.decides.c1.points_obtenus, 1); eq(r.decides.c1.statut, 'valide');
  eq(r.decides.c2.statut, 'valide'); eq(r.a_voir, []);
  r = T.corrigerAuto(p, { c1: '7', c2: 'arrière' });
  eq(r.decides.c1.points_obtenus, 0); eq(r.decides.c1.statut, 'invalide');
  eq(r.decides.c1.justification, 'Comparaison automatique : 3,60 attendu.');
  assert.ok(!('c2' in r.decides)); eq(r.a_voir, ['c2']);
  eq(Object.keys(r.decides).sort(), ['c1']);
});
test('dedoublonner : erreur déjà vue rendue', () => {
  const f = [
    { attribution_id: 'B', rang: 2, finale: { criteres: [{ critere_id: 'c4', points_obtenus: 0, points_max: 1 }] },
      ia: { erreurs: [{ etiquette: 'Conversion d’unités', critere_ids: ['c4'], propagee: false }] } },
    { attribution_id: 'A', rang: 1, finale: { criteres: [{ critere_id: 'c1', points_obtenus: 0, points_max: 1 }] },
      ia: { erreurs: [{ etiquette: 'conversion d\'unités', critere_ids: ['c1'], propagee: false }] } },
    { attribution_id: 'C', rang: 3, finale: { criteres: [] }, ia: null }
  ];
  const copie = JSON.stringify(f);
  const r = T.dedoublonner(f);
  eq(r, [{ attribution_id: 'B', critere_id: 'c4', etiquette: 'Conversion d’unités', avant: 0, apres: 1, deja_comptee_dans: 'A' }]);
  eq(JSON.stringify(f), copie);
  // une autre erreur nouvelle sur le même critère : pas de remise
  f[0].ia.erreurs.push({ etiquette: 'Autre faute', critere_ids: ['c4'], propagee: false });
  eq(T.dedoublonner(f), []);
  // erreur propagée ignorée
  f[0].ia.erreurs = [{ etiquette: 'Conversion d\'unités', critere_ids: ['c4'], propagee: true }];
  eq(T.dedoublonner(f), []);
  // une erreur sans critère perdu n'est pas « déjà vue » : la même étiquette plus loin reste pénalisée
  f[0].ia.erreurs = [{ etiquette: 'Conversion d\'unités', critere_ids: ['c4'], propagee: false }];
  f[1].ia.erreurs = [{ etiquette: 'conversion d\'unités', critere_ids: [], propagee: false }];
  eq(T.dedoublonner(f), []);
});
test('erreurPubliee : seulement une erreur qui a coûté des points dans la finale', () => {
  const fiche = { compte_dans_note: true, finale: { criteres: [
    { critere_id: 'c3', points_obtenus: 0, points_max: 2 },
    { critere_id: 'j3', points_obtenus: 1, points_max: 1 }
  ] } };
  const e = (ids, propagee) => ({ etiquette: 'x', description: 'y', critere_ids: ids, propagee: !!propagee });
  eq(T.erreurPubliee(e(['c3']), fiche), true);
  eq(T.erreurPubliee(e(['j3', 'c3']), fiche), true, 'un critère perdu suffit');
  eq(T.erreurPubliee(e(['j3']), fiche), false, 'points rendus (dédoublonnage ou enseignant)');
  eq(T.erreurPubliee(e([]), fiche), false, 'aucun critère cité');
  eq(T.erreurPubliee(e(['zz']), fiche), false, 'critère inconnu');
  eq(T.erreurPubliee(e(['c3'], true), fiche), false, 'propagée');
  eq(T.erreurPubliee(e(['c3']), Object.assign({}, fiche, { compte_dans_note: false })), false, 'fiche non comptée');
});
test('noteTd : bonus et plafond', () => {
  eq(T.noteTd([{ compte_dans_note: true, bonus: false, finale: { note: 15, note_max: 20 } },
               { compte_dans_note: true, bonus: true, finale: { note: 3, note_max: 5 } }]),
     { note: 18, points: 18, points_max: 20 });
  eq(T.noteTd([{ compte_dans_note: true, bonus: false, finale: { note: 19, note_max: 20 } },
               { compte_dans_note: true, bonus: true, finale: { note: 4, note_max: 5 } }]).note, 20);
  eq(T.noteTd([{ compte_dans_note: false, bonus: false, finale: { note: 5, note_max: 10 } }]).note, 0);
  eq(T.noteTd([]).note, 0);
});
test('reduireImage ramène la largeur à 1600 px (hauteur proportionnelle)', () => {
  eq(EcranTd.reduireImage(3840, 2160), { largeur: 1600, hauteur: 900 });
  eq(EcranTd.reduireImage(1200, 800), { largeur: 1200, hauteur: 800 });
  // Capture haute et étroite (page entière) : largeur déjà sous 1600, image inchangée.
  eq(EcranTd.reduireImage(1000, 4000), { largeur: 1000, hauteur: 4000 });
  eq(EcranTd.reduireImage(2400, 300), { largeur: 1600, hauteur: 200 });
  eq(EcranTd.reduireImage(3000, 1000, 1000), { largeur: 1000, hauteur: 333 });
  eq(EcranTd.reduireImage(1600, 1600), { largeur: 1600, hauteur: 1600 });
});

const Ed = require('../js/devoir/devoirEditeurCapture.js');

test('éditeur : un rectangle tracé dans n\'importe quel sens est ramené dans l\'image', () => {
  eq(Ed.normaliserRect(10, 20, 110, 70, 1000, 500), { x: 10, y: 20, l: 100, h: 50 });
  eq(Ed.normaliserRect(110, 70, 10, 20, 1000, 500), { x: 10, y: 20, l: 100, h: 50 });
  eq(Ed.normaliserRect(-30, -10, 1200, 600, 1000, 500), { x: 0, y: 0, l: 1000, h: 500 });
  eq(Ed.normaliserRect(10.4, 20.6, 50.5, 40.2, 1000, 500), { x: 10, y: 21, l: 41, h: 19 });
});

test('éditeur : épaisseur du trait proportionnelle, 3 px au moins', () => {
  assert.strictEqual(Ed.epaisseur(3840, 2160), 15);
  assert.strictEqual(Ed.epaisseur(1600, 900), 6);
  assert.strictEqual(Ed.epaisseur(300, 200), 3);
});

test('éditeur : rognages successifs et cadres suivent l\'image affichée', () => {
  // Sans opération : image entière, aucun cadre.
  eq(Ed.calculer([], 1920, 1080), { rognage: { x: 0, y: 0, l: 1920, h: 1080 }, cadres: [] });
  // Rognage, puis cadre tracé dans l'image rognée, puis second rognage dans la première.
  const ops = [
    { type: 'rogner', rect: { x: 100, y: 50, l: 800, h: 600 } },
    { type: 'cadre', couleur: 'rouge', rect: { x: 10, y: 20, l: 100, h: 50 } },
    { type: 'rogner', rect: { x: 5, y: 10, l: 400, h: 300 } }
  ];
  eq(Ed.calculer(ops, 1920, 1080), {
    rognage: { x: 105, y: 60, l: 400, h: 300 },
    cadres: [{ x: 5, y: 10, l: 100, h: 50, couleur: 'rouge' }]
  });
});

test('éditeur : un cadre coupé par un rognage ne garde que sa partie visible ; hors champ, il disparaît', () => {
  const ops = [
    { type: 'cadre', couleur: 'bleu', rect: { x: 50, y: 50, l: 200, h: 100 } },
    { type: 'cadre', couleur: 'rouge', rect: { x: 700, y: 700, l: 50, h: 50 } },
    { type: 'rogner', rect: { x: 100, y: 0, l: 500, h: 500 } }
  ];
  eq(Ed.calculer(ops, 1000, 1000).cadres, [{ x: 0, y: 50, l: 150, h: 100, couleur: 'bleu' }]);
});

console.log('\n' + passes + ' tests passés');
