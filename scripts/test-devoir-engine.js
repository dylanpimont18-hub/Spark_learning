// Tests du moteur de variantes du module « devoir » (js/devoir/devoirEngine.js).
// Usage : node scripts/test-devoir-engine.js
// mathjs est une devDependency épinglée sur la même version que le CDN chargé par le panneau admin.
const assert = require('assert');
const math = require('mathjs');
const E = require('../js/devoir/devoirEngine.js');

let passes = 0;
function test(nom, fn) {
  try { fn(); passes++; console.log('  ok  ' + nom); }
  catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; }
}

const calc = E.creerCalculateur(math);

function exerciceOhm() {
  return {
    id: 'loi-ohm-resistance',
    titre: "Résistance d'un radiateur",
    chapitre: '01',
    tags: ['électricité'],
    difficulte: 1,
    enonce_modele: 'Un radiateur est alimenté sous {{U}} V et absorbe {{I}} A.<br/><br/>Calculer sa résistance $R$, sachant que $I = {{I}}\\ \\text{A}$.',
    parametres: [
      { nom: 'U', min: 200, max: 240, pas: 10, unite: 'V', decimales: 0 },
      { nom: 'I', min: 2.5, max: 4, pas: 0.5, unite: 'A' }
    ],
    donnees_calculees: [
      { nom: 'R', expression: 'U / I', unite: 'Ω', decimales: 2 }
    ],
    blocs_reponse: E.blocsParDefaut(),
    corrige: { resultat: 'R', unite: 'Ω', etapes: ['$R = \\dfrac{U}{I} = \\dfrac{{{U}}}{{{I}}} = {{R}}\\ \\Omega$'] },
    medias: []
  };
}

console.log('Validation');
test('un exercice correct ne produit aucune erreur', () => {
  const r = E.valider(exerciceOhm(), calc);
  assert.deepStrictEqual(r.erreurs, []);
});
test('une variable inconnue dans une expression est refusée', () => {
  const ex = exerciceOhm(); ex.donnees_calculees[0].expression = 'U / J';
  assert.ok(E.valider(ex, calc).erreurs.some(m => m.includes('J')));
});
test("un nom d'unité mathjs non déclaré (m) n'est pas résolu silencieusement", () => {
  const ex = exerciceOhm(); ex.donnees_calculees[0].expression = 'U / m';
  assert.ok(E.valider(ex, calc).erreurs.some(m => m.includes('m')));
});
test('une fonction hors liste blanche est refusée', () => {
  const ex = exerciceOhm(); ex.donnees_calculees[0].expression = 'evaluate("1+1")';
  assert.ok(E.valider(ex, calc).erreurs.length > 0);
});
test('une affectation est refusée', () => {
  const ex = exerciceOhm(); ex.donnees_calculees[0].expression = 'x = 3';
  assert.ok(E.valider(ex, calc).erreurs.length > 0);
});
test('un placeholder inconnu dans l’énoncé est refusé', () => {
  const ex = exerciceOhm(); ex.enonce_modele += ' {{P}}';
  assert.ok(E.valider(ex, calc).erreurs.some(m => m.includes('P')));
});
test('corrige.resultat doit désigner une variable', () => {
  const ex = exerciceOhm(); ex.corrige.resultat = 'Z';
  assert.ok(E.valider(ex, calc).erreurs.some(m => m.includes('Z')));
});
test('une plage dont le pas ne tombe pas juste est refusée', () => {
  const ex = exerciceOhm(); ex.parametres[0].pas = 15;
  assert.ok(E.valider(ex, calc).erreurs.length > 0);
});
test('un barème qui ne fait pas 100 donne un avertissement, pas une erreur', () => {
  const ex = exerciceOhm(); ex.blocs_reponse[0].points = 50;
  const r = E.valider(ex, calc);
  assert.deepStrictEqual(r.erreurs, []);
  assert.ok(r.avertissements.length > 0);
});
test('une division par zéro possible est détectée', () => {
  const ex = exerciceOhm(); ex.parametres[1] = { nom: 'I', min: 0, max: 2, pas: 1, unite: 'A' };
  assert.ok(E.valider(ex, calc).erreurs.some(m => /fini/.test(m)));
});
test("sans chapitre, l'exercice est refusé", () => {
  const ex = exerciceOhm(); delete ex.chapitre;
  assert.ok(E.valider(ex, calc).erreurs.some(m => m.startsWith('chapitre')));
});
test("un chapitre que Dylan n'enseigne pas (ou pas encore migré) est refusé", () => {
  for (const c of ['11', '14', '17', '21', '22', 'S8-A', 5]) {
    const ex = exerciceOhm(); ex.chapitre = c;
    assert.ok(E.valider(ex, calc).erreurs.some(m => m.startsWith('chapitre')), String(c));
  }
});
test('les 16 chapitres du dossier cours/Dylan sont acceptés', () => {
  const ids = E.CHAPITRES.map(c => c.id);
  assert.deepStrictEqual(ids, ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10a', '10b', '10c', '12', '13', '15', '16']);
  for (const c of ids) {
    const ex = exerciceOhm(); ex.chapitre = c;
    assert.deepStrictEqual(E.valider(ex, calc).erreurs, [], c);
  }
});
test("l'exercice de départ est valide et relève du chapitre 05", () => {
  const ex = E.nouvelExercice();
  assert.deepStrictEqual(E.valider(ex, calc).erreurs, []);
  assert.strictEqual(E.libelleChapitre(ex.chapitre), '05 · Bilan thermique (S8-A, A2-3)');
  const inst = E.instancier(ex, calc, { rng: E.rngGraine(2) });
  const v = inst.valeurs;
  assert.strictEqual(inst.corrige.valeur, v.U * v.A * (v.Ti - v.Tb));
});
test('une commande LaTeX qui a perdu sa barre oblique (tabulation) est refusée', () => {
  const ex = exerciceOhm(); ex.corrige.etapes = ['$R = U \times I$'];  // « \t » JS = tabulation
  assert.ok(E.valider(ex, calc).erreurs.some(m => m.includes('caractère de contrôle')));
  const ex2 = exerciceOhm(); ex2.enonce_modele = 'Vitesse $\nu$';
  assert.ok(E.valider(ex2, calc).erreurs.some(m => m.includes('caractère de contrôle')));
});
test('un identifiant invalide est refusé', () => {
  const ex = exerciceOhm(); ex.id = 'Loi Ohm';
  assert.ok(E.valider(ex, calc).erreurs.length > 0);
});

test("garde-fou : la formule retrouve le résultat du corrigé d'origine", () => {
  const ex = exerciceOhm(); ex.origine = { source: 'x.typ', exercice: 'Ex. 1', valeurs: { U: 230, I: 2.5 }, resultat: 92 };
  assert.deepStrictEqual(E.valider(ex, calc).erreurs, []);
});
test('garde-fou : une formule mal transcrite est refusée', () => {
  const ex = exerciceOhm(); ex.donnees_calculees[0].expression = 'U * I';
  ex.origine = { source: 'x.typ', exercice: 'Ex. 1', valeurs: { U: 230, I: 2.5 }, resultat: 92 };
  assert.ok(E.valider(ex, calc).erreurs.some(m => m.startsWith('Garde-fou')));
});
test("garde-fou : l'arrondi du corrigé d'origine est toléré à 1 %", () => {
  const ex = exerciceOhm(); ex.origine = { source: 'x.typ', exercice: 'Ex. 1', valeurs: { U: 230, I: 3 }, resultat: 76.7 };
  assert.deepStrictEqual(E.valider(ex, calc).erreurs, []);
  ex.origine.resultat = 78;
  assert.ok(E.valider(ex, calc).erreurs.some(m => m.startsWith('Garde-fou')));
});
test("garde-fou : valeur d'origine manquante refusée, hors plage signalée", () => {
  const ex = exerciceOhm(); ex.origine = { source: 'x.typ', exercice: 'Ex. 1', valeurs: { U: 230 }, resultat: 92 };
  assert.ok(E.valider(ex, calc).erreurs.some(m => m.includes('il manque I')));
  ex.origine.valeurs = { U: 250, I: 2.5 }; ex.origine.resultat = 100;
  const r = E.valider(ex, calc);
  assert.deepStrictEqual(r.erreurs, []);
  assert.ok(r.avertissements.some(m => m.includes('sort de la plage')));
});

console.log('Tirage');
test('les valeurs tirées restent dans la plage et sur le pas', () => {
  const rng = E.rngGraine(42);
  for (let i = 0; i < 200; i++) {
    const v = E.instancier(exerciceOhm(), calc, { rng }).valeurs;
    assert.ok(v.U >= 200 && v.U <= 240 && v.U % 10 === 0, 'U=' + v.U);
    assert.ok([2.5, 3, 3.5, 4].includes(v.I), 'I=' + v.I);
  }
});
test('les décimales flottantes sont nettoyées (0,1 × 3 = 0,3 et non 0,30000000000000004)', () => {
  const ex = exerciceOhm();
  ex.parametres[1] = { nom: 'I', min: 0.1, max: 0.3, pas: 0.1, unite: 'A' };
  const rng = E.rngGraine(1);
  for (let i = 0; i < 50; i++) {
    const I = E.instancier(ex, calc, { rng }).valeurs.I;
    assert.ok([0.1, 0.2, 0.3].includes(I), 'I=' + I);
  }
});
test('le corrigé est recalculé à partir des valeurs tirées', () => {
  const inst = E.instancier(exerciceOhm(), calc, { rng: E.rngGraine(7) });
  assert.strictEqual(inst.corrige.valeur, inst.valeurs.U / inst.valeurs.I);
});
test('paramètre liste : la valeur vient de la liste', () => {
  const ex = exerciceOhm();
  ex.parametres[1] = { nom: 'I', valeurs: [2, 5, 8], unite: 'A' };
  const rng = E.rngGraine(3);
  for (let i = 0; i < 30; i++) assert.ok([2, 5, 8].includes(E.instancier(ex, calc, { rng }).valeurs.I));
});
test('ligne de catalogue : les colonnes sont tirées ensemble', () => {
  const ex = exerciceOhm();
  ex.parametres.push({
    nom: 'isolant',
    colonnes: [{ nom: 'nom_isolant' }, { nom: 'lambda', unite: 'W/(m·K)', decimales: 3 }],
    lignes: [['PIR', 0.022], ['laine de verre', 0.032], ['polystyrène', 0.038]]
  });
  ex.donnees_calculees.push({ nom: 'Rth', expression: '0.1 / lambda', decimales: 2 });
  ex.enonce_modele += ' Isolant : {{nom_isolant}}.';
  assert.deepStrictEqual(E.valider(ex, calc).erreurs, []);
  const rng = E.rngGraine(5);
  const paires = { PIR: 0.022, 'laine de verre': 0.032, 'polystyrène': 0.038 };
  for (let i = 0; i < 30; i++) {
    const v = E.instancier(ex, calc, { rng }).valeurs;
    assert.strictEqual(v.lambda, paires[v.nom_isolant]);
  }
});
test("une colonne texte ne peut pas servir dans un calcul", () => {
  const ex = exerciceOhm();
  ex.parametres.push({ nom: 'iso', colonnes: [{ nom: 'nom_isolant' }], lignes: [['PIR']] });
  ex.donnees_calculees.push({ nom: 'X', expression: 'nom_isolant * 2' });
  assert.ok(E.valider(ex, calc).erreurs.some(m => m.includes('nom_isolant')));
});
test('nombre de variantes possibles', () => {
  assert.strictEqual(E.nombreVariantes(exerciceOhm()), 5 * 4);
});
test('3 variantes distinctes sont proposées', () => {
  const r = E.variantesDistinctes(exerciceOhm(), calc, 3, { rng: E.rngGraine(11) });
  assert.strictEqual(r.variantes.length, 3);
  const sig = new Set(r.variantes.map(v => JSON.stringify(v.valeurs)));
  assert.strictEqual(sig.size, 3);
});

console.log('Rendu');
test('virgule française hors maths, {,} dans les maths', () => {
  const ex = exerciceOhm();
  ex.parametres[1] = { nom: 'I', valeurs: [2.5], unite: 'A' };
  const inst = E.instancier(ex, calc, { rng: E.rngGraine(1) });
  assert.ok(inst.enonce.includes('absorbe 2,5 A'), inst.enonce);
  assert.ok(inst.enonce.includes('$I = 2{,}5\\ \\text{A}$'), inst.enonce);
  assert.ok(!/\d\.\d/.test(inst.enonce), 'point décimal anglais : ' + inst.enonce);
});
test('décimales de la donnée calculée appliquées dans le corrigé', () => {
  const ex = exerciceOhm();
  ex.parametres = [{ nom: 'U', valeurs: [230], unite: 'V' }, { nom: 'I', valeurs: [3], unite: 'A' }];
  const inst = E.instancier(ex, calc, { rng: E.rngGraine(1) });
  assert.strictEqual(inst.corrige.etapes[0], '$R = \\dfrac{U}{I} = \\dfrac{230}{3} = 76{,}67\\ \\Omega$');
  assert.strictEqual(inst.corrige.valeur_affichee, '76,67');
});
test('séparateur de milliers au-delà de 4 chiffres', () => {
  assert.strictEqual(E.formaterNombre(12500, 0, true), '12\\,500');
  assert.strictEqual(E.formaterNombre(12500.5, 1, false), '12 500,5');
  assert.strictEqual(E.formaterNombre(2500, 0, false), '2500');
  assert.strictEqual(E.formaterNombre(-0.25, 2, true), '-0{,}25');
});
test('une moitié s\'arrondit comme sur le papier (9,45 → 9,5 ; pas le 9,4 de toFixed)', () => {
  assert.strictEqual(E.formaterNombre(9.45, 1, false), '9,5');
  assert.strictEqual(E.formaterNombre(14.25, 1, false), '14,3');
  assert.strictEqual(E.formaterNombre(8.25, 1, false), '8,3');
  assert.strictEqual(E.formaterNombre(0.0945 * 100, 1, false), '9,5', 'bruit flottant d\'un calcul');
  assert.strictEqual(E.formaterNombre(1.005, 2, false), '1,01');
  assert.strictEqual(E.formaterNombre(-9.45, 1, false), '−9,5');
  assert.strictEqual(E.formaterNombre(-0.04, 1, false), '0,0', 'pas de « −0,0 »');
  assert.strictEqual(E.formaterNombre(9.44, 1, false), '9,4');
  assert.strictEqual(E.formaterNombre(1234567.5, 0, false), E.formaterNombre(1234568, 0, false));
  assert.strictEqual(E.formaterNombre(2.5e-7, 8, false), '0,00000025');
});
test('un $ échappé ne bascule pas le mode maths', () => {
  const ex = exerciceOhm();
  ex.parametres[1] = { nom: 'I', valeurs: [2.5], unite: 'A' };
  ex.enonce_modele = 'Coût \\$ : {{I}}';
  assert.strictEqual(E.instancier(ex, calc, { rng: E.rngGraine(1) }).enonce, 'Coût \\$ : 2,5');
});
test('$$ … $$ est bien traité comme du mode maths', () => {
  const ex = exerciceOhm();
  ex.parametres[1] = { nom: 'I', valeurs: [2.5], unite: 'A' };
  ex.enonce_modele = '$$I = {{I}}$$ soit {{I}}';
  assert.strictEqual(E.instancier(ex, calc, { rng: E.rngGraine(1) }).enonce, '$$I = 2{,}5$$ soit 2,5');
});
test('stockage : les lignes de catalogue ne sont plus des tableaux de tableaux, et reviennent à l\'identique', () => {
  const ex = exerciceOhm();
  ex.parametres.push({ nom: 'iso', colonnes: [{ nom: 'nom_isolant' }, { nom: 'lambda' }], lignes: [['PIR', 0.022], ['laine', 0.032]] });
  const avant = JSON.stringify(ex);
  const stocke = E.pourStockage(ex);
  assert.deepStrictEqual(stocke.parametres[2].lignes, [{ v: ['PIR', 0.022] }, { v: ['laine', 0.032] }]);
  assert.strictEqual(JSON.stringify(ex), avant, 'l\'exercice d\'origine n\'est pas modifié');
  assert.strictEqual(JSON.stringify(E.depuisStockage(stocke)), avant);
  assert.strictEqual(JSON.stringify(E.depuisStockage(ex)), avant, 'un exercice déjà au format du moteur est laissé tel quel');
  assert.strictEqual(JSON.stringify(E.pourStockage(stocke)), JSON.stringify(stocke), 'pourStockage est idempotent');
});

console.log('Questions rédigées et exercices mixtes');
function exerciceRedige() {
  return {
    id: 'condensation-rendement-pci', type: 'redige', titre: 'Rendement supérieur à 100 % sur PCI', chapitre: '16', difficulte: 2,
    enonce_modele: 'Une chaudière à condensation affiche un rendement de {{eta}} % sur PCI.<br/><br/>Expliquer pourquoi ce n\'est pas contraire à la conservation de l\'énergie.',
    parametres: [{ nom: 'eta', valeurs: [103, 105.5, 107], unite: '%' }],
    blocs_reponse: E.blocsRedige(),
    corrige: {
      elements: [
        { id: 'latente', label: 'Chaleur latente non comptée dans le PCI', points: 60, attendu: 'Le PCI ne compte pas la chaleur latente de la vapeur d\'eau des fumées ; la condensation en récupère une partie, d\'où {{eta}} %.' },
        { id: 'pcs', label: 'Rapporté au PCS, moins de 100 %', points: 40, attendu: 'Rapporté au PCS, le rendement reste inférieur à 100 %.' }
      ],
      reponse_modele: 'Le rendement de {{eta}} % est rapporté au PCI.'
    },
    origine: { source: 'x.typ', exercice: 'Exercice 2, question 1' },
    medias: []
  };
}
function exerciceMixte() {
  const ex = exerciceOhm();
  ex.id = 'loi-ohm-conclure'; ex.type = 'mixte';
  ex.enonce_modele += ' Conclure : le disjoncteur de {{cal}} A convient-il ?';
  ex.parametres.push({ nom: 'cal', valeurs: [10, 16], unite: 'A' });
  ex.blocs_reponse = E.blocsMixte(40);
  ex.corrige.elements = [{ id: 'conclusion', label: 'Comparaison au calibre', points: 40, attendu: 'L\'intensité de {{I}} A est inférieure au calibre de {{cal}} A : le disjoncteur convient.' }];
  return ex;
}
test('un exercice sans champ type reste « chiffre » : même corrigé, même barème de quatre blocs', () => {
  const ex = exerciceOhm();
  assert.strictEqual(E.typeExercice(ex), 'chiffre');
  const v = E.instancier(ex, calc, { rng: E.rngGraine(7) });
  assert.deepStrictEqual(Object.keys(v.corrige), ['resultat', 'valeur', 'valeur_affichee', 'unite', 'etapes']);
  assert.deepStrictEqual(v.bareme, [
    { id: 'methode', label: 'Formule littérale, avec les unités', points: 40 }, { id: 'calcul', label: 'Application numérique', points: 20 },
    { id: 'resultat', label: 'Résultat', points: 15 }, { id: 'unite', label: 'Unité du résultat', points: 25 }]);
  // Démarche du technicien : la formule littérale avec ses unités et les unités pèsent 65 points
  // sur 100, le résultat seul 15.
  assert.ok(v.bareme[0].points + v.bareme[3].points === 65 && v.bareme[2].points === 15);
  assert.strictEqual(v.type, 'chiffre');
});
test('question rédigée : valide sans résultat numérique, barème porté par les éléments attendus', () => {
  const ex = exerciceRedige();
  const r = E.valider(ex, calc);
  assert.deepStrictEqual(r.erreurs, []);
  assert.deepStrictEqual(r.avertissements, []);
  const v = E.instancier(ex, calc, { rng: E.rngGraine(3) });
  assert.strictEqual(v.type, 'redige');
  assert.deepStrictEqual([v.corrige.resultat, v.corrige.valeur, v.corrige.valeur_affichee], [null, null, '']);
  assert.deepStrictEqual(v.bareme.map((c) => [c.id, c.points, c.nature]), [['latente', 60, 'element'], ['pcs', 40, 'element']]);
  assert.ok(!/\{\{/.test(v.corrige.elements[0].attendu), 'valeurs remplacées dans l\'élément attendu');
  assert.ok(v.bareme[0].attendu === v.corrige.elements[0].attendu);
  assert.ok(/^Le rendement de 10[357](,5)? % est rapporté/.test(v.corrige.reponse_modele), v.corrige.reponse_modele);
});
test('question rédigée sans paramètre : une seule variante, sans avertissement', () => {
  const ex = E.nouvelExerciceRedige();
  const r = E.valider(ex, calc);
  assert.deepStrictEqual([r.erreurs, r.avertissements], [[], []]);
  assert.strictEqual(E.nombreVariantes(ex), 1);
  assert.strictEqual(E.instancier(ex, calc).bareme.length, 2);
});
test('question rédigée : refus sans élément, avec un résultat numérique, ou avec un élément mal formé', () => {
  let ex = exerciceRedige(); ex.corrige.elements = [];
  assert.ok(E.valider(ex, calc).erreurs.some((m) => m.startsWith('corrige.elements')));
  ex = exerciceRedige(); ex.corrige.resultat = 'eta';
  assert.ok(E.valider(ex, calc).erreurs.some((m) => m.startsWith('corrige.resultat')));
  ex = exerciceRedige(); ex.corrige.elements[0].points = 0;
  assert.ok(E.valider(ex, calc).erreurs.some((m) => /points strictement positifs/.test(m)));
  ex = exerciceRedige(); ex.corrige.elements[1].id = 'latente';
  assert.ok(E.valider(ex, calc).erreurs.some((m) => /en double/.test(m)));
  ex = exerciceRedige(); ex.corrige.elements[0].attendu = 'Voir {{inconnue}}';
  assert.ok(E.valider(ex, calc).erreurs.some((m) => m.includes('inconnue')));
  ex = exerciceRedige(); ex.corrige.elements[0].attendu = 'Formule $\frac{1}{2}$';   // « \f » JS = saut de page
  assert.ok(E.valider(ex, calc).erreurs.some((m) => m.includes('caractère de contrôle')));
  ex = exerciceRedige(); delete ex.origine.exercice;
  assert.ok(E.valider(ex, calc).erreurs.some((m) => m.startsWith('origine')));
  ex = exerciceRedige(); ex.type = 'dissertation';
  assert.ok(E.valider(ex, calc).erreurs.some((m) => m.startsWith('type')));
});
test('question rédigée : un barème qui ne fait pas 100 est signalé', () => {
  const ex = exerciceRedige(); ex.corrige.elements[1].points = 30;
  const r = E.valider(ex, calc);
  assert.deepStrictEqual(r.erreurs, []);
  assert.ok(r.avertissements.some((m) => /90 points/.test(m)));
});
test('exercice chiffré : des éléments attendus sans champ type sont refusés', () => {
  const ex = exerciceOhm(); ex.corrige.elements = [{ id: 'a', label: 'A', attendu: 'x', points: 10 }];
  assert.ok(E.valider(ex, calc).erreurs.some((m) => m.startsWith('corrige.elements')));
});
test('exercice mixte : résultat calculé, garde-fou, blocs de calcul et élément rédigé au barème (100 points)', () => {
  const ex = exerciceMixte();
  ex.origine = { source: 'x.typ', exercice: 'Ex. 1', valeurs: { U: 230, I: 2.5, cal: 10 }, resultat: 92 };
  const r = E.valider(ex, calc);
  assert.deepStrictEqual([r.erreurs, r.avertissements], [[], []]);
  const v = E.instancier(ex, calc, { rng: E.rngGraine(5) });
  assert.strictEqual(v.corrige.valeur, v.valeurs.U / v.valeurs.I);
  assert.deepStrictEqual(v.bareme.map((c) => [c.id, c.points]), [['methode', 24], ['calcul', 12], ['resultat', 9], ['unite', 15], ['conclusion', 40]]);
  assert.strictEqual(v.bareme.reduce((s, c) => s + c.points, 0), 100);
  assert.ok(new RegExp('inférieure au calibre de ' + v.valeurs.cal + ' A').test(v.corrige.elements[0].attendu));
  ex.donnees_calculees[0].expression = 'U * I';
  assert.ok(E.valider(ex, calc).erreurs.some((m) => m.startsWith('Garde-fou')), 'le garde-fou s\'applique au calcul d\'un exercice mixte');
});
test('exercice mixte : refus sans résultat numérique ou si un élément reprend l\'id d\'un bloc', () => {
  let ex = exerciceMixte(); delete ex.corrige.resultat;
  assert.ok(E.valider(ex, calc).erreurs.some((m) => m.startsWith('corrige.resultat')));
  ex = exerciceMixte(); ex.corrige.elements[0].id = 'calcul';
  assert.ok(E.valider(ex, calc).erreurs.some((m) => /déjà celui d'un bloc/.test(m)));
});
test('blocs mixtes : le calcul se partage le reste des points, quel que soit le poids de la rédaction', () => {
  for (const p of [20, 30, 40, 50, 60]) {
    const b = E.blocsMixte(p);
    assert.strictEqual(b.reduce((s, x) => s + x.points, 0), 100 - p, String(p));
    assert.deepStrictEqual([b[4].id, b[4].long, b[4].points], ['redaction', true, 0]);
  }
});
test('stockage : un exercice rédigé traverse pourStockage / depuisStockage sans changement', () => {
  const ex = exerciceRedige();
  assert.strictEqual(JSON.stringify(E.depuisStockage(E.pourStockage(ex))), JSON.stringify(ex));
});

console.log('Bloc réponse unique (2026-12-04)');
test('exercice chiffré : un seul bloc « Votre réponse », critères 10/35/15/15/25 (choix des données en tête) lus dans ce bloc, sans analyse critique', () => {
  const u = E.versReponseUnique(exerciceOhm());
  assert.strictEqual(u.format_reponse, 'unique');
  assert.deepStrictEqual(u.blocs_reponse, [{ id: 'reponse', label: 'Votre réponse', points: 0, long: true }]);
  const v = E.instancier(u, calc, { rng: E.rngGraine(7) });
  assert.deepStrictEqual(v.bareme.map((c) => [c.id, c.points, c.nature]), [
    ['donnees', 10, 'element'], ['methode', 35, 'element'], ['calcul', 15, 'element'], ['resultat', 15, 'element'], ['unite', 25, 'element']
  ]);
  // Choix des données (2026-12-16) : jugé sur les passages surlignés, un seul critère concerné.
  assert.deepStrictEqual([v.bareme[0].label, v.bareme[0].surlignage], ['Choix des données', true]);
  assert.ok(v.bareme.slice(1).every((c) => c.surlignage === undefined));
  assert.strictEqual(E.aCritereDonnees(v.bareme), true);
  v.bareme.shift();
  assert.ok(v.bareme[2].attendu.indexOf(v.corrige.valeur_affichee + ' Ω') !== -1, 'résultat attendu de la variante');
  assert.ok(/: Ω\.$/.test(v.bareme[3].attendu), 'unité attendue');
  // Un oubli d'unité ne coûte qu'une fois (2026-12-10) : les unités, celles des grandeurs comme
  // celle du résultat, ne sont jugées que dans « unite » ; la formule n'en dépend pas.
  assert.ok(!/unité/i.test(v.bareme[0].label) && /unités sont jugées à part/.test(v.bareme[0].attendu), 'formule jugée sans les unités : ' + v.bareme[0].attendu);
  assert.ok(/chaque grandeur/.test(v.bareme[3].attendu) && /résultat/.test(v.bareme[3].attendu), 'unités des grandeurs et du résultat : ' + v.bareme[3].attendu);
});
test('exercice mixte : bloc unique + conclusion rédigée, le calcul garde sa part des points', () => {
  const u = E.versReponseUnique(exerciceMixte());
  assert.deepStrictEqual(u.blocs_reponse.map((b) => [b.id, b.points, b.long]), [['reponse', 0, true], ['redaction', 0, true]]);
  const v = E.instancier(u, calc, { rng: E.rngGraine(5) });
  assert.deepStrictEqual(v.bareme.map((c) => [c.id, c.points]), [['donnees', 6], ['methode', 21], ['calcul', 9], ['resultat', 9], ['unite', 15], ['conclusion', 40]]);
  assert.strictEqual(v.bareme.reduce((s, c) => s + c.points, 0), 100);
});
test('un barème propre (lecture de diagramme), une question rédigée ou un exercice déjà converti ne changent pas', () => {
  const propre = exerciceOhm();
  propre.blocs_reponse = [{ id: 'methode', label: 'M', points: 20 }, { id: 'calcul', label: 'C', points: 20 }, { id: 'resultat', label: 'R', points: 50 }, { id: 'unite', label: 'U', points: 10 }];
  assert.strictEqual(E.versReponseUnique(propre), propre);
  const r = exerciceRedige();
  assert.strictEqual(E.versReponseUnique(r), r);
  const u = E.versReponseUnique(exerciceOhm());
  assert.strictEqual(E.versReponseUnique(u), u);
  const ohm = exerciceOhm();
  E.versReponseUnique(ohm);
  assert.strictEqual(ohm.blocs_reponse.length, 4, 'l\'exercice de la banque n\'est pas modifié');
});
test('choix des données (2026-12-16) : total exact pour tout total, ancien barème sans critère données encore disponible', () => {
  for (let total = 1; total <= 100; total++) {
    const c = E.criteresReponseUnique(total, { valeur_affichee: '46', unite: 'Ω' });
    assert.strictEqual(c.reduce((s, x) => s + x.points, 0), total, 'total ' + total);
    assert.deepStrictEqual(c.map((x) => x.id), ['donnees', 'methode', 'calcul', 'resultat', 'unite']);
    assert.ok(c.every((x) => x.points >= 0));
    const a = E.criteresReponseUnique(total, {}, true);
    assert.strictEqual(a.reduce((s, x) => s + x.points, 0), total);
    assert.deepStrictEqual(a.map((x) => x.id), ['methode', 'calcul', 'resultat', 'unite']);
  }
  assert.deepStrictEqual(E.criteresReponseUnique(100, {}, true).map((x) => x.points), [40, 20, 15, 25], 'copies tirées avant : 40/20/15/25');
  assert.deepStrictEqual(E.PARTS_REPONSE_UNIQUE, { donnees: 0.10, methode: 0.35, calcul: 0.15, resultat: 0.15 });
  assert.strictEqual(E.aCritereDonnees(E.criteresReponseUnique(100, {}, true)), false);
  assert.strictEqual(E.aCritereDonnees(null), false);
  // Un élément attendu nommé « donnees » dans un exercice mixte : pas de doublon, barème d'avant.
  const ex = E.versReponseUnique(exerciceMixte());
  const b = E.baremeUnique(ex, { elements: [{ id: 'donnees', label: 'Données', points: 40, attendu: 'x' }] });
  assert.deepStrictEqual(b.map((x) => x.id), ['methode', 'calcul', 'resultat', 'unite', 'donnees']);
});
test('surlignages envoyés avec la copie : format contrôlé, indices normalisés, passages nettoyés', () => {
  assert.deepStrictEqual(E.validerSurlignage({ indices: [7, 3, 3, 4], passages: ['  U = 0,35  W/(m².K) ', '', 'S\n= 12 m²'] }),
    { indices: [3, 4, 7], passages: ['U = 0,35 W/(m².K)', 'S = 12 m²'] });
  assert.deepStrictEqual(E.validerSurlignage({}), { indices: [], passages: [] }, 'tout retiré : listes vides');
  const refus = [
    null, [], 'texte', { indices: 'a' }, { passages: 'a' }, { indices: [-1] }, { indices: [1.5] }, { indices: ['2'] },
    { indices: [NaN] }, { indices: [E.SURLIGNAGE.indice_max + 1] }, { passages: [3] }, { passages: ['x'.repeat(E.SURLIGNAGE.passage_max + 1)] },
    { indices: new Array(E.SURLIGNAGE.indices_max + 1).fill(0) }, { passages: new Array(E.SURLIGNAGE.passages_max + 1).fill('a') },
    { indices: [], passages: [], autre: 1 }
  ];
  refus.forEach((v, i) => assert.throws(() => E.validerSurlignage(v), /Surlignage invalide/, 'refus n° ' + i));
});
test('l\'ancien barème par défaut (40/30/20/10) est aussi converti ; un barème sans unité ne l\'est pas', () => {
  const ancien = exerciceOhm();
  ancien.blocs_reponse = [{ id: 'methode', label: 'M', points: 40 }, { id: 'calcul', label: 'C', points: 30 }, { id: 'resultat', label: 'R', points: 20 }, { id: 'unite', label: 'U', points: 10 }];
  assert.strictEqual(E.versReponseUnique(ancien).format_reponse, 'unique');
  const sansUnite = exerciceOhm();
  sansUnite.blocs_reponse = [{ id: 'methode', label: 'M', points: 50 }, { id: 'calcul', label: 'C', points: 30 }, { id: 'resultat', label: 'R', points: 20 }];
  assert.strictEqual(E.versReponseUnique(sansUnite), sansUnite);
});

// ── Questions de cours (2026-12-12) ──────────────────────────────────────────
function questionCours(id, titre, chapitre) {
  const q = E.nouvelleQuestionCours();
  q.id = id; q.titre = titre; if (chapitre) q.chapitre = chapitre;
  q.enonce_modele = 'Expliquer : <strong>' + titre + '</strong>.';
  return q;
}
test('question de cours : la question de départ est valide et reconnue comme telle', () => {
  const q = E.nouvelleQuestionCours();
  assert.deepStrictEqual(E.valider(q, calc), { erreurs: [], avertissements: [] });
  assert.ok(E.estQuestionCours(q));
  assert.ok(!E.estQuestionCours(exerciceRedige()), 'une question rédigée ordinaire n\'est pas une question de cours');
});
test('question de cours : type rédigé, sans paramètre, un seul bloc, sans média ; catégorie inconnue refusée', () => {
  const calcul = Object.assign(exerciceOhm(), { categorie: 'cours' });
  assert.ok(E.valider(calcul, calc).erreurs.some((m) => /type « redige » obligatoire/.test(m)));
  const param = E.nouvelleQuestionCours();
  param.parametres = [{ nom: 'a', valeurs: [1, 2] }];
  assert.ok(E.valider(param, calc).erreurs.some((m) => /aucun paramètre/.test(m)));
  const deux = E.nouvelleQuestionCours();
  deux.blocs_reponse = deux.blocs_reponse.concat([{ id: 'autre', label: 'Autre', points: 0, long: true }]);
  assert.ok(E.valider(deux, calc).erreurs.some((m) => /un seul bloc/.test(m)));
  const media = E.nouvelleQuestionCours();
  media.medias = [{ type: 'image', ref: 'media/x.png' }];
  assert.ok(E.valider(media, calc).erreurs.some((m) => /aucun média/.test(m)));
  const autre = Object.assign(E.nouvelleQuestionCours(), { categorie: 'divers' });
  assert.ok(E.valider(autre, calc).erreurs.some((m) => /categorie/.test(m)));
});
test('questions de cours : trois questions réunies, un bloc chacune, critères rattachés à leur bloc', () => {
  const qs = [questionCours('q-cond', 'Conductivité'), questionCours('q-conv', 'Convection', '05'), questionCours('q-ray', 'Rayonnement')];
  const a = E.assemblerQuestionsCours(qs, calc, { rng: E.rngGraine(1) });
  assert.strictEqual(a.titre, 'Questions de cours');
  assert.strictEqual(a.type, 'redige');
  assert.deepStrictEqual(a.blocs.map((b) => [b.id, b.label, b.long]), [['q1', 'Réponse à la question 1', true], ['q2', 'Réponse à la question 2', true], ['q3', 'Réponse à la question 3', true]]);
  assert.ok(/Question 1<\/span>Expliquer : <strong>Conductivité/.test(a.enonce) && /Question 3<\/span>Expliquer : <strong>Rayonnement/.test(a.enonce), a.enonce);
  assert.ok(/avec vos propres mots/.test(a.enonce) && /3 points/.test(a.enonce), 'consigne lisible : 3 points');
  assert.strictEqual(a.bareme.length, 9);
  assert.deepStrictEqual(a.bareme[0], { id: 'q1_definition', label: 'Q1 — Définition', points: 50, nature: 'element', attendu: qs[0].corrige.elements[0].attendu, bloc: 'q1' });
  assert.deepStrictEqual(a.bareme.slice(3, 6).map((c) => [c.id, c.bloc]), [['q2_definition', 'q2'], ['q2_symbole_unite', 'q2'], ['q2_isolant', 'q2']]);
  assert.strictEqual(a.bareme.reduce((s, c) => s + c.points, 0), 300, 'chaque question garde ses 100 points : elles pèsent autant');
  assert.deepStrictEqual(a.corrige.elements.map((el) => el.id), a.bareme.map((c) => c.id));
  assert.deepStrictEqual(a.questions, [{ id: 'q-cond', titre: 'Conductivité', chapitre: '02' }, { id: 'q-conv', titre: 'Convection', chapitre: '05' }, { id: 'q-ray', titre: 'Rayonnement', chapitre: '02' }]);
  assert.strictEqual(a.corrige.resultat, null);
});
test('note pondérée : cours sur 3, exercices sur 17 ; sans partie cours, la note d\'avant', () => {
  // Cours 150/300 (moitié de 3 = 1,5), exercices 150/200 (3/4 de 17 = 12,75) : 14,25 → 14,5.
  assert.strictEqual(E.noteSur20Ponderee([{ points: 150, max: 300, cours: true }, { points: 80, max: 100 }, { points: 70, max: 100 }]), 14.5);
  assert.strictEqual(E.noteSur20Ponderee([{ points: 80, max: 100 }, { points: 70, max: 100 }]), 15, 'sans cours : 20 × 150 / 200');
  assert.strictEqual(E.noteSur20Ponderee([{ points: 300, max: 300, cours: true }]), 20, 'cours seul (exercices non comptés) : sur 20');
  assert.strictEqual(E.noteSur20Ponderee([]), 0);
  // 3 × 100/300 + 17 × 33/100 = 1 + 5,61 = 6,61 → 6,5 au demi-point.
  assert.strictEqual(E.noteSur20Ponderee([{ points: 100, max: 300, cours: true }, { points: 33, max: 100 }]), 6.5);
  assert.strictEqual(E.noteSur20Ponderee([{ points: 100, max: 300, cours: true }, { points: 33, max: 100 }], 0.25), 6.5);
});
test('intitulé d\'une attribution : « Questions de cours » ou « Exercice N »', () => {
  assert.strictEqual(E.libelleAttribution({ cours: true, rang: 0 }), 'Questions de cours');
  assert.strictEqual(E.libelleAttribution({ rang: 2 }), 'Exercice 2');
  assert.strictEqual(E.libelleAttribution({ rang: 1 }, 'Partie'), 'Partie 1');
});


console.log('\nÉcriture scientifique (valeurs sans « decimales »)');
test('1,2·10⁻⁷ ne s\'affiche plus « 0 » : écriture scientifique, texte ou KaTeX selon le contexte', () => {
  assert.strictEqual(E.formaterNombre(1.2e-7), '1,2\u00a0×\u00a010⁻⁷');
  assert.strictEqual(E.formaterNombre(1.2e-7, undefined, true), '1{,}2 \\times 10^{-7}');
  assert.strictEqual(E.formaterNombre(-3.456789e-9), '−3,45679\u00a0×\u00a010⁻⁹', 'mantisse à 6 chiffres significatifs, vrai signe moins');
  assert.strictEqual(E.formaterNombre(1e22), '1\u00a0×\u00a010²²');
  assert.strictEqual(E.formaterNombre(0.00009999), '9,999\u00a0×\u00a010⁻⁵');
});
test('écriture ordinaire inchangée : zéro, valeurs courantes, decimales imposées', () => {
  assert.strictEqual(E.formaterNombre(0), '0');
  assert.strictEqual(E.formaterNombre(0.0001), '0,0001');
  assert.strictEqual(E.formaterNombre(0.00012), '0,00012');
  assert.strictEqual(E.formaterNombre(12345.5), '12\u202f345,5');
  assert.strictEqual(E.formaterNombre(2.5e-7, 8), '0,00000025', 'decimales imposées : pas d\'écriture scientifique');
});
test('rendreGabarit : le contexte ($…$ ou texte) choisit l\'écriture scientifique', () => {
  const defs = { k: { nom: 'k' } };
  const r = E.rendreGabarit('k = {{k}} et $k = {{k}}$', { k: 1.2e-7 }, defs);
  assert.strictEqual(r, 'k = 1,2\u00a0×\u00a010⁻⁷ et $k = 1{,}2 \\times 10^{-7}$');
});

console.log('\nTirage robuste');
function exerciceCalcul(parametres, expression, enonce) {
  const ex = exerciceOhm();
  ex.id = 'calcul-test';
  ex.parametres = parametres;
  ex.donnees_calculees = [{ nom: 'R', expression: expression, unite: 'Ω', decimales: 3 }];
  ex.enonce_modele = enonce;
  ex.corrige = { resultat: 'R', unite: 'Ω', etapes: ['$R = {{R}}\\ \\Omega$'] };
  return ex;
}
function rngSuite(suite) {
  let i = 0;
  return () => suite[i++ % suite.length];
}
test('instancier : une combinaison incalculable est retirée au sort, le tirage aboutit', () => {
  const ex = exerciceCalcul([{ nom: 'a', min: 0, max: 9, pas: 1, unite: 'm' }], '1 / a', 'Avec $a = {{a}}$.');
  // Premier tirage : a = 0 (division par zéro) ; le second donne a = 5.
  const v = E.instancier(ex, calc, { rng: rngSuite([0, 0.55]) });
  assert.strictEqual(v.valeurs.a, 5);
});
test('instancier : un exercice toujours incalculable échoue après le nombre d\'essais prévu', () => {
  const ex = exerciceCalcul([{ nom: 'a', min: 1, max: 9, pas: 1, unite: 'm' }], '1 / (a - a)', 'Avec $a = {{a}}$.');
  assert.throws(() => E.instancier(ex, calc), /aucune variante calculable en 10 tirages/);
  assert.throws(() => E.instancier(ex, calc, { essais: 3 }), /aucune variante calculable en 3 tirages/);
});
test('valider : une division par zéro cachée dans un coin (a au maximum, b au minimum) est trouvée', () => {
  const ex = exerciceCalcul([
    { nom: 'a', min: 0, max: 1000, pas: 1, unite: 'm' },
    { nom: 'b', min: 0, max: 1000, pas: 1, unite: 'm' }
  ], '1 / ((a - 1000)^2 + b^2)', 'Avec $a = {{a}}$ et $b = {{b}}$.');
  const r = E.valider(ex, calc);
  assert.ok(r.erreurs.some((m) => /Calcul impossible pour a = 1000, b = 0/.test(m)), r.erreurs.join(' | '));
});
test('valider : une division par zéro à la borne d\'un paramètre (les autres quelconques) est trouvée, même au-delà de 10 paramètres', () => {
  const params = [
    { nom: 'a', min: 0, max: 50000, pas: 1, unite: 'm' },
    { nom: 'b', min: 0, max: 2, pas: 1, unite: 'm' }
  ];
  for (let i = 1; i <= 10; i++) params.push({ nom: 'c' + i, min: 0, max: 9, pas: 1, unite: 'm' });
  const ex = exerciceCalcul(params, '1 / ((a - 50000)^2 + (b - 1)^2)', params.map((p) => '$' + p.nom + ' = {{' + p.nom + '}}$').join(', '));
  const r = E.valider(ex, calc);
  assert.ok(r.erreurs.some((m) => /Calcul impossible pour a = 50000, b = 1/.test(m)), r.erreurs.join(' | '));
});
test('valider : un exercice correct à très nombreuses combinaisons reste valide', () => {
  const ex = exerciceCalcul([
    { nom: 'a', min: 1, max: 1000, pas: 1, unite: 'm' },
    { nom: 'b', min: 1, max: 1000, pas: 1, unite: 'm' }
  ], 'a / b', 'Avec $a = {{a}}$ et $b = {{b}}$.');
  assert.deepStrictEqual(E.valider(ex, calc).erreurs, []);
});

console.log('\nÉquilibre des difficultés');
const exD = (id, d) => ({ id: id, difficulte: d });
test('difficulteDe : entier de 1 à 5, sinon 1', () => {
  assert.strictEqual(E.difficulteDe(exD('x', 3)), 3);
  assert.strictEqual(E.difficulteDe(exD('x', 0)), 1);
  assert.strictEqual(E.difficulteDe(exD('x', 2.5)), 1);
  assert.strictEqual(E.difficulteDe({ id: 'x' }), 1);
  assert.strictEqual(E.difficulteDe(null), 1);
});
test('profilDifficultes : difficultés prises à intervalles réguliers dans la banque', () => {
  const banque = [exD('a', 3), exD('b', 1), exD('c', 2), exD('d', 1), exD('e', 3), exD('f', 2)];
  assert.deepStrictEqual(E.profilDifficultes(banque, 3), [1, 2, 3]);
  assert.deepStrictEqual(E.profilDifficultes(banque, 6), [1, 1, 2, 2, 3, 3]);
  assert.deepStrictEqual(E.profilDifficultes(banque.slice(0, 2), 3), [1, 3], 'banque plus petite que n : toute la banque');
  assert.deepStrictEqual(E.profilDifficultes(banque, 0), []);
});
test('choisirSelonProfil : deux étudiants aux ordres différents reçoivent le même profil', () => {
  const banque = [exD('f1', 1), exD('f2', 1), exD('f3', 1), exD('m1', 2), exD('m2', 2), exD('d1', 3), exD('d2', 3), exD('d3', 3)];
  const profil = E.profilDifficultes(banque, 3);
  const rng = E.rngGraine(7);
  const melange = (t) => t.map((x) => [rng(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  const niveaux = (t) => t.map(E.difficulteDe).sort();
  for (let k = 0; k < 20; k++) {
    const choix = E.choisirSelonProfil(melange(banque), profil);
    assert.strictEqual(choix.length, 3);
    assert.deepStrictEqual(niveaux(choix), profil.slice().sort());
    assert.strictEqual(new Set(choix.map((x) => x.id)).size, 3, 'jamais deux fois le même exercice');
  }
});
test('choisirSelonProfil : premier de chaque niveau dans l\'ordre de priorité ; niveau absent → le plus proche', () => {
  const ordre = [exD('m1', 2), exD('f1', 1), exD('d1', 4), exD('f2', 1)];
  assert.deepStrictEqual(E.choisirSelonProfil(ordre, [1, 2]).map((x) => x.id), ['f1', 'm1']);
  assert.deepStrictEqual(E.choisirSelonProfil(ordre, [3]).map((x) => x.id), ['m1'], 'à égale distance (2 et 4) : le premier dans l\'ordre');
  assert.deepStrictEqual(E.choisirSelonProfil(ordre, [5]).map((x) => x.id), ['d1']);
  assert.deepStrictEqual(E.choisirSelonProfil([exD('f1', 1)], [1, 2]).map((x) => x.id), ['f1'], 'banque épuisée : moins d\'exercices, sans erreur');
});

// ── Dossiers type examen (2026-12-17) ──────────────────────────────────────
function dossierExemple() {
  return {
    id: 'ch05-dossier-musee', titre: 'Musée — rénovation', chapitre: '05', categorie: 'dossier', type: 'mixte', difficulte: 3, duree_estimee: 30,
    parametres: [{ nom: 'PhiT', min: 200000, max: 240000, pas: 1000, unite: 'W', decimales: 0 }, { nom: 'S', min: 4000, max: 5000, pas: 50, unite: 'm²', decimales: 0 }],
    donnees_calculees: [
      { nom: 'Phi', expression: 'PhiT + 50000', unite: 'W', decimales: 0 },
      { nom: 'PhiHL', expression: 'Phi + 85000', unite: 'W', decimales: 0 },
      { nom: 'ratio', expression: '85000 / S', unite: 'W/m²', decimales: 1 }
    ],
    enonce_modele: '<p>Musée de {{S}} m².</p><table><tr><td>Φ_T</td><td>{{PhiT}} W</td></tr></table>',
    questions: [
      { type: 'calcul', enonce_modele: 'Calculer Φ.', resultat: 'Phi', unite: 'W', etapes: ['Φ = Φ_T + 50 000 = {{Phi}} W'] },
      { type: 'calcul', enonce_modele: 'Calculer Φ_HL à partir de Φ.', resultat: 'PhiHL', unite: 'W', etapes: ['Φ_HL = {{Phi}} + 85 000 = {{PhiHL}} W'], reponse_modele: 'Φ_HL = {{PhiHL}} W' },
      { type: 'calcul', enonce_modele: 'Calculer le ratio de relance.', resultat: 'ratio', unite: 'W/m²', etapes: ['{{ratio}} W/m²'] },
      { type: 'redige', enonce_modele: 'Comparer à 16 W/m². Conclure.', elements: [{ id: 'e1', label: 'Comparaison', points: 50, attendu: '{{ratio}} > 16' }, { id: 'e2', label: 'Conclusion', points: 40, attendu: 'surdimensionné' }], reponse_modele: 'Ratio {{ratio}} W/m².' }
    ],
    blocs_reponse: [], corrige: { etapes: [] }, medias: [], origine: { source: 'U41 2024', exercice: '1.1-1.4' }
  };
}
test('dossier : estDossier, validation (quatre questions exactement, points des rédigées)', () => {
  const d = dossierExemple();
  assert.ok(E.estDossier(d) && !E.estDossier(exerciceOhm()));
  assert.deepStrictEqual(E.valider(d, calc).erreurs, []);
  const trois = dossierExemple(); trois.questions.pop();
  assert.ok(E.valider(trois, calc).erreurs.some((m) => /exactement 4 questions/.test(m)));
  const inconnue = dossierExemple(); inconnue.questions[0].resultat = 'X';
  assert.ok(E.valider(inconnue, calc).erreurs.some((m) => /Question 1 : corrige.resultat/.test(m)));
  const pts = dossierExemple(); pts.questions[3].elements[1].points = 10;
  assert.ok(E.valider(pts, calc).erreurs.some((m) => /totalisent 60 points au lieu de 90/.test(m)));
  const vide = dossierExemple(); vide.enonce_modele = '';
  assert.ok(E.valider(vide, calc).erreurs.some((m) => /contexte/.test(m)));
  const gab = dossierExemple(); gab.enonce_modele += '{{Z}}';
  assert.ok(E.valider(gab, calc).erreurs.some((m) => /\{\{Z\}\}/.test(m)));
});
test('dossier : une attribution, quatre blocs, 400 points, critères rattachés, valeurs communes', () => {
  const d = dossierExemple();
  const a = E.assemblerDossier(d, calc, { rng: E.rngGraine(3) });
  assert.strictEqual(a.type, 'dossier');
  assert.deepStrictEqual(a.blocs.map((b) => [b.id, b.label, b.long]), [1, 2, 3, 4].map((n) => ['q' + n, 'Réponse à la question ' + n, true]));
  assert.strictEqual(a.bareme.reduce((s, c) => s + c.points, 0), 400);
  assert.strictEqual(a.bareme.filter((c) => c.surlignage).length, 1);
  assert.strictEqual(a.bareme[0].points, 40);
  a.bareme.slice(1).forEach((c) => { assert.ok(/^q[1-4]_/.test(c.id) && c.bloc === c.id.slice(0, 2) && /^Q[1-4] — /.test(c.label), c.id); });
  [1, 2, 3, 4].forEach((n) => assert.strictEqual(a.bareme.filter((c) => c.bloc === 'q' + n).reduce((s, c) => s + c.points, 0), 90));
  const Phi = a.valeurs.PhiT + 50000;
  assert.ok(a.enonce.indexOf(String(a.valeurs.S)) !== -1 || /\d/.test(a.contexte));
  assert.strictEqual(a.corrige.questions[0].valeur_affichee.replace(/\s/g, ''), String(Phi));
  assert.ok(a.corrige.questions[1].etapes[0].replace(/\s/g, '').indexOf(String(Phi)) !== -1, 'Q2 réutilise la valeur de Q1 de la même variante');
  assert.ok(/Question 4<\/span>Comparer/.test(a.enonce) && a.questions.length === 4 && a.questions[3].id === 'q4');
  assert.ok(/Question 2\.<\/strong> Φ_HL/.test(a.corrige.reponse_modele) && /Question 4\./.test(a.corrige.reponse_modele));
  assert.ok(a.corrige.etapes[0] === '<strong>Question 1</strong>');
  assert.deepStrictEqual(a.corrige.elements.map((el) => el.id), a.bareme.slice(1).map((c) => c.id));
});
test('dossier : libellé d\'attribution', () => {
  assert.strictEqual(E.libelleAttribution({ dossier: true, titre: 'Musée' }), 'Dossier — Musée');
  assert.strictEqual(E.libelleAttribution({ rang: 2 }), 'Exercice 2');
});

// ── Barème papier (2026-12-18) : points ronds, choix Oui/Partielle/Non ou paliers ──
const critDemarche = (pref) => [
  { id: pref + 'methode', label: 'Formule', points: 35, nature: 'element', attendu: 'a', bloc: pref ? pref.slice(0, -1) : undefined },
  { id: pref + 'calcul', label: 'Calcul', points: 15, nature: 'element', attendu: 'b', bloc: pref ? pref.slice(0, -1) : undefined },
  { id: pref + 'resultat', label: 'Résultat', points: 15, nature: 'element', attendu: 'c', bloc: pref ? pref.slice(0, -1) : undefined },
  { id: pref + 'unite', label: 'Unités', points: 25, nature: 'element', attendu: 'd', bloc: pref ? pref.slice(0, -1) : undefined }
];
const critDonnees = () => ({ id: 'donnees', label: 'Choix des données', points: 10, nature: 'element', surlignage: true, attendu: 'x' });
test('barème papier : calcul unique 2/1/1/1 en oui/non, sans « donnees »', () => {
  const r = E.baremePapier([critDonnees()].concat(critDemarche('')), {});
  assert.deepStrictEqual(r.bareme.map((c) => [c.id, c.points, c.echelle]), [['methode', 2, 'oui_non'], ['calcul', 1, 'oui_non'], ['resultat', 1, 'oui_non'], ['unite', 1, 'oui_non']]);
  assert.strictEqual(r.plafond, null);
  assert.strictEqual(r.bareme[0].nature, 'element');
  assert.strictEqual(r.bareme[0].attendu, 'a');
});
test('barème papier : dossier — « donnees » gardé à 1 point, plafond 6, 4 calculs = 21', () => {
  let b = [critDonnees()];
  [1, 2, 3, 4].forEach((n) => { b = b.concat(critDemarche('q' + n + '_')); });
  const r = E.baremePapier(b, { dossier: true });
  assert.strictEqual(r.plafond, 6);
  const d = r.bareme.find((c) => c.id === 'donnees');
  assert.ok(d && d.points === 1 && d.echelle === 'oui_non' && d.surlignage === true);
  assert.strictEqual(r.bareme.find((c) => c.id === 'q3_methode').points, 2);
  assert.strictEqual(r.bareme.reduce((s, c) => s + c.points, 0), 21);
});
test('barème papier : questions de cours — un critère par question, paliers', () => {
  const b = [];
  [1, 2, 3].forEach((n) => ['definition', 'symbole', 'isolant'].forEach((k) => b.push({ id: 'q' + n + '_' + k, label: 'Q' + n + ' — ' + k, points: 33, nature: 'element', attendu: 'att ' + n + k, bloc: 'q' + n })));
  const r = E.baremePapier(b, { cours: true });
  assert.deepStrictEqual(r.bareme.map((c) => [c.id, c.label, c.points, c.echelle, c.bloc]), [['q1', 'Question 1', 1, 'paliers', 'q1'], ['q2', 'Question 2', 1, 'paliers', 'q2'], ['q3', 'Question 3', 1, 'paliers', 'q3']]);
  assert.ok(r.bareme[0].attendu.indexOf('• att 1definition') === 0 && r.bareme[0].attendu.split('\n').length === 3, r.bareme[0].attendu);
  assert.strictEqual(r.plafond, null);
});
test('barème papier : rédigé à deux éléments = 2 critères d\'1 point en paliers', () => {
  const r = E.baremePapier([{ id: 'e1', label: 'A', points: 50, nature: 'element', attendu: 'a' }, { id: 'e2', label: 'B', points: 50, nature: 'element', attendu: 'b' }], {});
  assert.deepStrictEqual(r.bareme.map((c) => [c.points, c.echelle]), [[1, 'paliers'], [1, 'paliers']]);
});
test('barème papier : mixte = démarche 2/1/1/1 + éléments à 1 point', () => {
  const r = E.baremePapier(critDemarche('').concat([{ id: 'e1', label: 'A', points: 10, nature: 'element', attendu: 'a' }, { id: 'e2', label: 'B', points: 10, nature: 'element', attendu: 'b' }]), {});
  assert.deepStrictEqual(r.bareme.map((c) => [c.points, c.echelle]), [[2, 'oui_non'], [1, 'oui_non'], [1, 'oui_non'], [1, 'oui_non'], [1, 'paliers'], [1, 'paliers']]);
});
test('barème papier : barème propre ramené sur 5 au demi-point (0,5 minimum)', () => {
  assert.deepStrictEqual(E.baremePapier([{ id: 'lecture', label: 'L', points: 60 }, { id: 'interpretation', label: 'I', points: 40 }], {}).bareme.map((c) => c.points), [3, 2]);
  const r = E.baremePapier([{ id: 'a', label: 'A', points: 90 }, { id: 'b', label: 'B', points: 10 }], {});
  assert.deepStrictEqual(r.bareme.map((c) => [c.points, c.echelle]), [[4.5, 'oui_non'], [0.5, 'oui_non']]);
});
test('barème papier : idempotent', () => {
  [[critDonnees()].concat(critDemarche('')), [{ id: 'a', label: 'A', points: 90 }, { id: 'b', label: 'B', points: 10 }]].forEach((b) => {
    [{}, { dossier: true }].forEach((o) => {
      const r = E.baremePapier(b, o);
      assert.ok(E.estBaremePapier(r.bareme));
      assert.deepStrictEqual(E.baremePapier(r.bareme, o), r);
    });
  });
  assert.strictEqual(E.estBaremePapier([{ id: 'a', points: 1 }]), false);
});
test('barème papier : points d\'un choix', () => {
  assert.strictEqual(E.pointsDuChoix('partiel', { points: 2, echelle: 'oui_non' }), 1);
  assert.strictEqual(E.pointsDuChoix('trois_quarts', { points: 1, echelle: 'paliers' }), 0.75);
  assert.strictEqual(E.pointsDuChoix('valide', { points: 0.5, echelle: 'oui_non' }), 0.5);
  assert.throws(() => E.pointsDuChoix('tout', { points: 2, echelle: 'oui_non' }), /choix/i);
});
test('barème papier : note sur 20 avec plafond du dossier', () => {
  assert.strictEqual(E.noteSur20Papier([{ points: 4, max: 5 }, { points: 5, max: 5 }, { points: 15.75, max: 21, plafond: 6 }, { points: 2.25, max: 3 }]), 16.5);
  assert.strictEqual(E.noteSur20Papier([]), 0);
});
test('barème papier : choix depuis une fraction', () => {
  assert.strictEqual(E.choixDepuisFraction(0.62, 'paliers'), 'moitie');
  assert.strictEqual(E.choixDepuisFraction(0.63, 'paliers'), 'trois_quarts');
  assert.strictEqual(E.choixDepuisFraction(0.625, 'paliers'), 'trois_quarts');
  assert.strictEqual(E.choixDepuisFraction(0, 'oui_non', true), 'absent');
  assert.strictEqual(E.choixDepuisFraction(0, 'oui_non'), 'invalide');
  assert.strictEqual(E.choixDepuisFraction(0.4, 'oui_non'), 'partiel');
  assert.strictEqual(E.choixDepuisFraction(1, 'oui_non'), 'valide');
  assert.strictEqual(E.COURS.points, 3);
});

// ── Conversion des anciennes fiches au barème papier (2026-12-19) ──────────────────────────
// Ancienne correction finale (barème en points) : points obtenus donnés par critère, le maximum sinon.
function ancienneFinale(bareme, obtenus) {
  const criteres = bareme.map((b) => {
    const c = { critere_id: b.id, label: b.label, points_obtenus: obtenus && obtenus[b.id] !== undefined ? obtenus[b.id] : b.points, points_max: b.points };
    if (b.nature) c.nature = b.nature;
    if (b.surlignage === true) c.surlignage = true;
    return c;
  });
  return {
    criteres, note: criteres.reduce((s, c) => s + c.points_obtenus, 0), note_max: bareme.reduce((s, b) => s + b.points, 0),
    commentaire_pour_etudiant: 'Bien.', axes_progression: [{ axe: 'a', action_concrete: 'b' }], erreurs: []
  };
}
const coursAncien = () => {
  const b = [];
  [1, 2, 3].forEach((n) => [['a', 35], ['b', 35], ['c', 30]].forEach(([k, p]) => b.push({ id: 'q' + n + '_' + k, label: 'Q' + n + ' — ' + k, points: p, nature: 'element', attendu: 'att', bloc: 'q' + n })));
  return b;
};
const resume = (f) => f.criteres.map((c) => [c.critere_id, c.choix, c.points_obtenus]);
const CLES_CRITERE = ['critere_id', 'label', 'points_obtenus', 'points_max', 'nature', 'surlignage', 'echelle', 'choix', 'bloc'];

console.log('\nConversion au barème papier');
test('conversion : cours 35/35/30 noté 35/0/30 → 0,65 → trois_quarts (0,75 point), un critère par question', () => {
  const ancien = coursAncien();
  const papier = E.baremePapier(ancien, { cours: true });
  const f = E.convertirFinalePapier(ancienneFinale(ancien, { q1_b: 0, q3_a: 0, q3_b: 0, q3_c: 0 }), [], ancien, papier);
  assert.deepStrictEqual(resume(f), [['q1', 'trois_quarts', 0.75], ['q2', 'tout', 1], ['q3', 'zero', 0]]);
  assert.deepStrictEqual([f.note, f.note_max, f.plafond], [1.75, 3, null]);
  assert.deepStrictEqual(f.criteres.map((c) => [c.echelle, c.bloc, c.points_max, c.label]), [1, 2, 3].map((n) => ['paliers', 'q' + n, 1, 'Question ' + n]));
});
test('conversion : calcul 35/15/0/25 + données 10 → valide, valide, absent (ou invalide), valide ; données retirées', () => {
  const ancien = E.criteresReponseUnique(100, { valeur_affichee: '12', unite: 'W' });
  assert.deepStrictEqual(ancien.map((c) => [c.id, c.points]), [['donnees', 10], ['methode', 35], ['calcul', 15], ['resultat', 15], ['unite', 25]]);
  const papier = E.baremePapier(ancien, {});
  const finale = ancienneFinale(ancien, { resultat: 0 });
  const ia = [{ critere_id: 'resultat', statut: 'absent', points_obtenus: 0 }, { critere_id: 'methode', statut: 'valide', points_obtenus: 35 }];
  const f = E.convertirFinalePapier(finale, ia, ancien, papier);
  assert.deepStrictEqual(resume(f), [['methode', 'valide', 2], ['calcul', 'valide', 1], ['resultat', 'absent', 0], ['unite', 'valide', 1]]);
  assert.deepStrictEqual([f.note, f.note_max, f.plafond], [4, 5, null]);
  assert.ok(!f.criteres.some((c) => c.critere_id === 'donnees' || c.surlignage), 'données retirées hors dossier');
  const sansIa = E.convertirFinalePapier(finale, null, ancien, papier);
  assert.strictEqual(sansIa.criteres.find((c) => c.critere_id === 'resultat').choix, 'invalide');
  // Proposition « absent » contredite par des points de l'enseignant : la fraction l'emporte.
  const g = E.convertirFinalePapier(ancienneFinale(ancien, { resultat: 5 }), ia, ancien, papier);
  assert.deepStrictEqual(resume(g)[2], ['resultat', 'partiel', 0.5]);
});
test('conversion : partiel = tout point strictement entre 0 et le maximum', () => {
  const ancien = E.criteresReponseUnique(100, {}, true);
  const f = E.convertirFinalePapier(ancienneFinale(ancien, { methode: 39, unite: 0.5 }), [], ancien, E.baremePapier(ancien, {}));
  assert.deepStrictEqual(resume(f), [['methode', 'partiel', 1], ['calcul', 'valide', 1], ['resultat', 'valide', 1], ['unite', 'partiel', 0.5]]);
  assert.strictEqual(f.note, 3.5);
});
test('conversion : dossier — « données » gardé, critères qN_ par identifiant, plafond 6 dans la finale', () => {
  let ancien = [critDonnees()];
  [1, 2].forEach((n) => { ancien = ancien.concat(critDemarche('q' + n + '_')); });
  ancien.push({ id: 'q3_e1', label: 'Q3 — e1', points: 50, nature: 'element', attendu: 'x', bloc: 'q3' }, { id: 'q3_e2', label: 'Q3 — e2', points: 40, nature: 'element', attendu: 'y', bloc: 'q3' });
  const papier = E.baremePapier(ancien, { dossier: true });
  const f = E.convertirFinalePapier(ancienneFinale(ancien, { q1_methode: 18, q3_e1: 25, q2_unite: 0 }), [], ancien, papier);
  assert.deepStrictEqual(resume(f), [['donnees', 'valide', 1], ['q1_methode', 'partiel', 1], ['q1_calcul', 'valide', 1], ['q1_resultat', 'valide', 1], ['q1_unite', 'valide', 1],
    ['q2_methode', 'valide', 2], ['q2_calcul', 'valide', 1], ['q2_resultat', 'valide', 1], ['q2_unite', 'invalide', 0], ['q3_e1', 'moitie', 0.5], ['q3_e2', 'tout', 1]]);
  assert.deepStrictEqual([f.note, f.note_max, f.plafond], [10.5, 13, 6]);
  assert.strictEqual(f.criteres[0].surlignage, true);
  assert.deepStrictEqual(f.criteres.slice(1).map((c) => c.bloc), ['q1', 'q1', 'q1', 'q1', 'q2', 'q2', 'q2', 'q2', 'q3', 'q3']);
});
test('conversion : élément rédigé → palier le plus proche ; barème propre → oui/non sur 5', () => {
  const red = [{ id: 'e1', label: 'A', points: 50, nature: 'element', attendu: 'a' }, { id: 'e2', label: 'B', points: 50, nature: 'element', attendu: 'b' }];
  const f = E.convertirFinalePapier(ancienneFinale(red, { e1: 40, e2: 10 }), [], red, E.baremePapier(red, {}));
  assert.deepStrictEqual(resume(f), [['e1', 'trois_quarts', 0.75], ['e2', 'zero', 0]]);
  const propre = [{ id: 'lecture', label: 'L', points: 60 }, { id: 'interpretation', label: 'I', points: 40 }];
  const g = E.convertirFinalePapier(ancienneFinale(propre, { interpretation: 20 }), [], propre, E.baremePapier(propre, {}));
  assert.deepStrictEqual(resume(g), [['lecture', 'valide', 3], ['interpretation', 'partiel', 1]]);
  assert.ok(g.criteres.every((c) => c.nature === undefined), 'pas de nature inventée');
});
test('conversion : sans finale (fiche vide) → aucun choix, 0 point ; forme d\'une fiche papier', () => {
  const ancien = E.criteresReponseUnique(100, {});
  const papier = E.baremePapier(ancien, {});
  const f = E.convertirFinalePapier(null, null, ancien, papier);
  assert.deepStrictEqual(resume(f), [['methode', null, 0], ['calcul', null, 0], ['resultat', null, 0], ['unite', null, 0]]);
  assert.deepStrictEqual(Object.keys(f).sort(), ['criteres', 'note', 'note_max', 'plafond']);
  const g = E.convertirFinalePapier(ancienneFinale(ancien), [], ancien, papier);
  g.criteres.forEach((c) => {
    Object.keys(c).forEach((k) => assert.ok(CLES_CRITERE.indexOf(k) !== -1, 'clé inattendue ' + k));
    assert.strictEqual(c.points_obtenus, E.pointsDuChoix(c.choix, { points: c.points_max, echelle: c.echelle }));
  });
  assert.ok(!('commentaire_pour_etudiant' in g) && !('axes_progression' in g) && !('erreurs' in g));
});
test('conversion : critère papier sans critère d\'origine → choix null (signalé par le script)', () => {
  const ancien = E.criteresReponseUnique(100, {});
  const finale = ancienneFinale(ancien);
  finale.criteres = finale.criteres.filter((c) => c.critere_id !== 'unite');
  const f = E.convertirFinalePapier(finale, [], ancien, E.baremePapier(ancien, {}));
  assert.deepStrictEqual(resume(f)[3], ['unite', null, 0]);
});

// ── Plan de conversion d'une copie (scripts/devoir-convertir-papier.js, sans Firestore) ──────
const Conv = require('./devoir-convertir-papier.js');
function ficheAncienne(id, pa, o) {
  const opt = o || {};
  return Object.assign({
    attribution_id: id, copie_id: 'c1', type: pa.type || 'chiffre', cours: !!pa.cours, statut: 'brouillon', compte_dans_note: true, source: 'ia',
    ia: { criteres: (pa.bareme || []).map((b) => ({ critere_id: b.id, statut: 'valide', points_obtenus: b.points })), note_proposee: 1 },
    erreur_ia: null, modifications: [], finale: ancienneFinale(pa.bareme, opt.obtenus)
  }, opt.champs || {});
}
function copieAncienne() {
  let dossier = [critDonnees()];
  [1, 2].forEach((n) => { dossier = dossier.concat(critDemarche('q' + n + '_')); });
  return {
    copie: { id: 'c1', type: 'evaluation', statut: 'rendue', nom: 'Alice M.', attributions: [{ id: 'a0' }, { id: 'a1' }, { id: 'a2' }] },
    prive: {
      attributions: {
        a0: { cours: true, type: 'redige', bareme: coursAncien() },
        a1: { type: 'chiffre', bareme: E.criteresReponseUnique(100, {}) },
        a2: { dossier: true, type: 'dossier', bareme: dossier }
      },
      correction: { statut: 'pre_corrigee', note_estimee: 17, note_finale: null }
    }
  };
}
test('plan : copie pré-corrigée — barèmes et fiches convertis, note estimée recalculée (note sur 20 papier)', () => {
  const { copie, prive } = copieAncienne();
  const fiches = ['a0', 'a1', 'a2'].map((id) => ficheAncienne(id, prive.attributions[id], { obtenus: id === 'a1' ? { resultat: 0 } : {} }));
  const p = Conv.planifierCopie(copie, prive, fiches, E);
  assert.deepStrictEqual(p.anomalies, []);
  assert.deepStrictEqual(Object.keys(p.attributions).sort(), ['a0', 'a1', 'a2']);
  assert.deepStrictEqual(p.attributions.a2.plafond, 6);
  assert.deepStrictEqual(p.attributions.a1.bareme_avant, prive.attributions.a1.bareme);
  assert.ok(E.estBaremePapier(p.attributions.a0.bareme));
  assert.strictEqual(p.fiches.length, 3);
  const f1 = p.fiches.find((f) => f.id === 'a1');
  assert.deepStrictEqual([f1.finale.note, f1.finale.note_max, f1.plafond, f1.vide], [4, 5, null, false]);
  assert.strictEqual(f1.finale_avant_papier, fiches[1].finale);
  // 3 (cours) + 4 (calcul) + 11 / 11 × 6 (dossier) = 13 / 14 → 18,57 → 18,5.
  assert.deepStrictEqual([p.correction.note_estimee, p.correction.note_estimee_avant_papier], [18.5, 17]);
  assert.strictEqual(p.correction.note_finale, undefined, 'copie non validée : pas de note finale');
});
test('plan : copie validée — note finale, points et maximum recalculés, anciens gardés', () => {
  const { copie, prive } = copieAncienne();
  prive.correction = { statut: 'validee', note_estimee: 16, note_finale: 16, points: 250, points_max: 300, note_sur: 20 };
  const fiches = ['a0', 'a1', 'a2'].map((id) => ficheAncienne(id, prive.attributions[id], { champs: { statut: 'validee' }, obtenus: id === 'a2' ? { q1_methode: 0 } : {} }));
  const p = Conv.planifierCopie(copie, prive, fiches, E);
  // Dossier 9 / 11 → 4,91 / 6 ; 3 + 5 + 4,91 = 12,91 / 14 → 18,44 → 18,5.
  assert.deepStrictEqual(p.correction, {
    note_estimee: 18.5, note_estimee_avant_papier: 16, note_finale: 18.5, note_finale_avant_papier: 16,
    points: 12.91, points_max: 14, points_avant_papier: 250, points_max_avant_papier: 300
  });
});
test('plan : fiche en erreur, fiche non notée, fiche « sans IA » → finale papier vide (choix à faire)', () => {
  const { copie, prive } = copieAncienne();
  const fiches = [
    ficheAncienne('a0', prive.attributions.a0, { champs: { statut: 'erreur_ia', ia: null, erreur_ia: 'panne', source: 'enseignant' }, obtenus: { q1_a: 0, q1_b: 0, q1_c: 0, q2_a: 0, q2_b: 0, q2_c: 0, q3_a: 0, q3_b: 0, q3_c: 0 } }),
    ficheAncienne('a1', prive.attributions.a1, { champs: { statut: 'non_notee', compte_dans_note: false, ia: null, source: 'enseignant' } }),
    ficheAncienne('a2', prive.attributions.a2, { champs: { ia: null, source: 'enseignant' } })
  ];
  const p = Conv.planifierCopie(copie, prive, fiches, E);
  assert.deepStrictEqual(p.anomalies, []);
  p.fiches.forEach((f) => {
    assert.strictEqual(f.vide, true, f.id);
    assert.ok(f.finale.criteres.every((c) => c.choix === null && c.points_obtenus === 0), f.id);
  });
  // Seules a0 et a2 comptent, à 0 point : 0 / 9 → 0.
  assert.strictEqual(p.correction.note_estimee, 0);
});
test('plan : fiche modifiée à la main (sans proposition) → fractions de sa finale', () => {
  const { copie, prive } = copieAncienne();
  const fiches = ['a0', 'a1', 'a2'].map((id) => ficheAncienne(id, prive.attributions[id], { champs: { ia: null, statut: 'brouillon', source: 'enseignant', modifications: [{ avant: {} }] } }));
  const p = Conv.planifierCopie(copie, prive, fiches, E);
  assert.ok(p.fiches.every((f) => !f.vide && f.finale.criteres.every((c) => c.choix === 'valide' || c.choix === 'tout')));
});
test('plan : copie ouverte sans fiche → barèmes seuls ; copie déjà papier, TD → rien', () => {
  const { copie, prive } = copieAncienne();
  delete prive.correction;
  const p = Conv.planifierCopie(Object.assign({}, copie, { statut: 'connecte' }), prive, [], E);
  assert.deepStrictEqual([Object.keys(p.attributions).length, p.fiches.length, p.correction], [3, 0, null]);
  // Deuxième passage : barèmes papier (bareme_avant gardé) → plus rien à faire.
  const apres = { attributions: {} };
  Object.keys(prive.attributions).forEach((id) => {
    apres.attributions[id] = Object.assign({}, prive.attributions[id], p.attributions[id], { bareme_papier: true });
  });
  assert.strictEqual(Conv.planifierCopie(copie, apres, [], E), null);
  assert.strictEqual(Conv.planifierCopie(Object.assign({}, copie, { type: 'td' }), prive, [], E), null);
  const td = { attributions: { a0: { type: 'td', bareme: [{ id: 'x', label: 'x', points: 2, nature: 'champ' }] } } };
  assert.strictEqual(Conv.planifierCopie(copie, td, [], E), null);
});
test('plan : fiche restée à l\'ancien barème d\'une attribution déjà convertie → convertie depuis bareme_avant', () => {
  const { copie, prive } = copieAncienne();
  const ancien = prive.attributions.a1.bareme;
  const pp = { attributions: { a1: Object.assign({}, prive.attributions.a1, E.baremePapier(ancien, {}), { bareme_papier: true, bareme_avant: ancien }) } };
  const p = Conv.planifierCopie(Object.assign({}, copie, { attributions: [{ id: 'a1' }] }), pp, [ficheAncienne('a1', prive.attributions.a1, { obtenus: { unite: 0 } })], E);
  assert.deepStrictEqual(Object.keys(p.attributions), []);
  assert.deepStrictEqual(resume(p.fiches[0].finale).map((x) => x[1]), ['valide', 'valide', 'valide', 'invalide']);
});
test('conversion : critère sans libellé → l\'identifiant sert de libellé (jamais undefined)', () => {
  const ancien = [{ id: 'lecture', points: 60 }, { id: 'interpretation', label: 'I', points: 40 }];
  const f = E.convertirFinalePapier(ancienneFinale(ancien), [], ancien, E.baremePapier(ancien, {}));
  assert.deepStrictEqual(f.criteres.map((c) => c.label), ['lecture', 'I']);
});
test('plan : barèmes papier inhabituels signalés (barème propre, ancien critère « analyse »), rien pour les barèmes connus', () => {
  const { copie, prive } = copieAncienne();
  assert.deepStrictEqual(Conv.planifierCopie(copie, prive, [], E).inhabituels, [], 'cours, calcul et dossier : connus');
  const ancien = [{ id: 'methode', label: 'Formule', points: 40 }, { id: 'calcul', label: 'AN', points: 20 }, { id: 'resultat', label: 'R', points: 15 }, { id: 'unite', label: 'U', points: 15 }, { id: 'analyse', label: 'Analyse critique', points: 10 }];
  const pp = { attributions: { a1: { type: 'chiffre', exercice_id: 'ex-analyse', titre: 'Avec analyse', bareme: ancien } } };
  const p = Conv.planifierCopie(Object.assign({}, copie, { attributions: [{ id: 'a1' }] }), pp, [], E);
  const attendu = E.baremePapier(ancien, {}).bareme.find((c) => c.id === 'analyse');
  assert.deepStrictEqual(p.inhabituels, [{ attribution_id: 'a1', exercice_id: 'ex-analyse', titre: 'Avec analyse',
    criteres: [{ id: 'analyse', label: 'Analyse critique', points: attendu.points, echelle: 'oui_non', points_avant: 10 }], total_papier: 5 + attendu.points }]);
  const donneesHorsDossier = { attributions: { a1: { type: 'chiffre', bareme: [{ id: 'lecture', label: 'L', points: 60 }, { id: 'b', label: 'B', points: 40 }] } } };
  assert.deepStrictEqual(Conv.planifierCopie(copie, donneesHorsDossier, [], E).inhabituels.map((x) => x.criteres.map((c) => [c.id, c.points])), [[['lecture', 3], ['b', 2]]]);
});
test('plan : anomalies → la copie n\'est pas convertie (fiche sans attribution, critère sans origine)', () => {
  const { copie, prive } = copieAncienne();
  const orpheline = ficheAncienne('zz', prive.attributions.a1);
  const p = Conv.planifierCopie(copie, prive, [orpheline], E);
  assert.ok(p.anomalies.length === 1 && /zz/.test(p.anomalies[0]), p.anomalies.join(' | '));
  const f = ficheAncienne('a1', prive.attributions.a1);
  f.finale.criteres = f.finale.criteres.filter((c) => c.critere_id !== 'methode');
  const q = Conv.planifierCopie(copie, prive, [f], E);
  assert.ok(q.anomalies.length === 1 && /methode/.test(q.anomalies[0]), q.anomalies.join(' | '));
});

// ── « Attendu » d'un critère à la relecture (2026-12-19) ──────────────────────
const corrigeCalcul = { resultat: 'I', valeur_affichee: '7,6', unite: 'A', etapes: ['$I = \\dfrac{P}{U} = \\dfrac{1750}{230} = 7{,}6$ A'] };
test('attenduCritere : calcul — formule littérale, application numérique, résultat avec unité, unité', () => {
  assert.strictEqual(E.attenduCritere({ critere_id: 'methode' }, corrigeCalcul), '$I = \\dfrac{P}{U}$');
  assert.strictEqual(E.attenduCritere({ critere_id: 'calcul' }, corrigeCalcul), '$I = \\dfrac{1750}{230}$');
  assert.strictEqual(E.attenduCritere({ critere_id: 'resultat' }, corrigeCalcul), '7,6 A');
  assert.strictEqual(E.attenduCritere({ critere_id: 'unite' }, corrigeCalcul), 'A');
  assert.strictEqual(E.attenduCritere({ id: 'methode', attendu: 'La relation écrite en lettres…' }, corrigeCalcul), '$I = \\dfrac{P}{U}$', 'le corrigé passe avant la règle générale');
});
test('attenduCritere : étape sans « formule = valeurs = résultat » → l\'étape entière ; plusieurs étapes → la 2e pour le calcul', () => {
  const c = { valeur_affichee: '12', unite: 'kW', etapes: ['On applique $P = U \\times I$', '$P = 230 \\times 52$'] };
  assert.strictEqual(E.attenduCritere({ critere_id: 'methode' }, c), 'On applique $P = U \\times I$');
  assert.strictEqual(E.attenduCritere({ critere_id: 'calcul' }, c), '$P = 230 \\times 52$');
});
test('attenduCritere : formule avec un nombre (« × 100 ») et étape sans application numérique', () => {
  const c = { valeur_affichee: '73,1', unite: '%', etapes: ['$\\eta = \\dfrac{P_u}{P_a} \\times 100 = \\dfrac{19}{26} \\times 100 = 73{,}1$ %'] };
  assert.strictEqual(E.attenduCritere({ critere_id: 'methode' }, c), '$\\eta = \\dfrac{P_u}{P_a} \\times 100$');
  assert.strictEqual(E.attenduCritere({ critere_id: 'calcul' }, c), '$\\eta = \\dfrac{19}{26} \\times 100$');
  const r = { valeur_affichee: '7,6', unite: 'A', etapes: ['$I = \\dfrac{P}{U} = 7{,}6$ A'] };
  assert.strictEqual(E.attenduCritere({ critere_id: 'methode' }, r), '$I = \\dfrac{P}{U}$');
  assert.strictEqual(E.attenduCritere({ critere_id: 'calcul' }, r), '$I = \\dfrac{P}{U} = 7{,}6$ A', 'pas d\'application numérique isolable : l\'étape entière');
});
test('attenduCritere : dossier qN_* — corrigé de la question N', () => {
  const dossier = { etapes: ['<strong>Question 1</strong>'], questions: [
    { numero: 1, valeur_affichee: '3,2', unite: 'kW', etapes: ['$\\Phi = U \\cdot S \\cdot \\Delta T = 0{,}35 \\times 42 \\times 26 = 382$ W'] },
    { numero: 2, valeur_affichee: '15', unite: '%', etapes: [] }] };
  assert.strictEqual(E.attenduCritere({ critere_id: 'q1_methode' }, dossier), '$\\Phi = U \\cdot S \\cdot \\Delta T$');
  assert.strictEqual(E.attenduCritere({ critere_id: 'q1_calcul' }, dossier), '$\\Phi = 0{,}35 \\times 42 \\times 26$');
  assert.strictEqual(E.attenduCritere({ critere_id: 'q2_resultat' }, dossier), '15 %');
  assert.strictEqual(E.attenduCritere({ critere_id: 'q2_methode', attendu: 'règle' }, dossier), 'règle', 'question sans étape : attendu propre');
  assert.strictEqual(E.attenduCritere({ critere_id: 'q3_unite' }, dossier), '', 'question absente');
});
test('attenduCritere : attendu propre (élément, cours, données) ; corrigé absent ; rien', () => {
  assert.strictEqual(E.attenduCritere({ critere_id: 'pertes', attendu: 'L\'isolant augmente la résistance' }, corrigeCalcul), 'L\'isolant augmente la résistance');
  assert.strictEqual(E.attenduCritere({ critere_id: 'q1', attendu: '• a\n• b' }, null), '• a\n• b');
  assert.strictEqual(E.attenduCritere({ critere_id: 'methode' }, null), '');
  assert.strictEqual(E.attenduCritere({ critere_id: 'methode', attendu: 'règle' }, undefined), 'règle');
  assert.strictEqual(E.attenduCritere(null, null), '');
  assert.strictEqual(E.attenduCritere({ critere_id: 'resultat' }, { etapes: [] }), '');
});

console.log('\n' + passes + ' test(s) réussi(s)' + (process.exitCode ? ' — DES TESTS ÉCHOUENT' : ''));
