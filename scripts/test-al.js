/* Spark Learning – scripts/test-al.js : moteurs de l'accès libre, sans navigateur.
   Usage : node scripts/test-al.js */
'use strict';
const assert = require('assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const b = vm.createContext({ Math });
['quizEngine', 'exerciceEngine'].forEach(f => vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', 'engines', f + '.js'), 'utf8'), b));

// Lecture des nombres
[['12', 12], ['1 250,5', 1250.5], ['1\u202f250,5', 1250.5], ['−3', -3], ['0.75', 0.75], [',5', 0.5], ['2,5e-3', 0.0025],
 ['4×10^-3', 0.004], ['4 x 10-3', 0.004], ['4×10⁻³', 0.004], ['', null], ['abc', null], ['12 ou 13', null], ['1,2,3', null], ['-', null]]
  .forEach(([t, v]) => assert.strictEqual(b.lireNombre(t), v, `lireNombre(${JSON.stringify(t)})`));
assert.strictEqual(b.lireNombre('16,4 kW', 'kW'), 16.4);
assert.strictEqual(b.lireNombre('12 %', '%'), 12);
assert.strictEqual(b.lireNombre('35 m³/h', 'm³/h'), 35);
assert.strictEqual(b.lireNombre('16,4 W', 'kW'), null, 'une autre unité n\'est pas ignorée en silence');

// Validation
const ex = { generate: () => ({ answer: 16.4, tolerance: 0.2, unit: 'kW' }) };
let e = b.nouvelEssai(ex);
assert.strictEqual(b.validerEssai(e, 'x').etat, 'illisible');
assert.strictEqual(b.validerEssai(e, 'x').indice, false);
e = b.validerEssai(e, '15');
assert.deepStrictEqual([e.etat, e.indice, e.solution], ['faux', true, false]);
e = b.validerEssai(e, '16,6');
assert.deepStrictEqual([e.etat, e.solution], ['juste', true]);

// Quiz : la bonne réponse occupe chaque place aussi souvent (4 000 tirages, 25 % ± 3)
const mod = { quiz: [{ q: 'Q', options: ['a', 'b', 'c', 'd'], answer: 1, correction: '' }] };
const places = [0, 0, 0, 0];
for (let i = 0; i < 4000; i++) {
  const o = b.tirerQuiz(mod)[0].options;
  assert.strictEqual(o.find(x => x.juste).texte, 'b');
  places[o.findIndex(x => x.juste)]++;
}
places.forEach(n => assert.ok(Math.abs(n / 4000 - 0.25) < 0.03, 'répartition : ' + places));
const pool = b.tirerQuiz(mod), juste = pool[0].options.findIndex(x => x.juste);
assert.strictEqual(b.scoreQuiz(pool, [juste]), 1);
assert.strictEqual(b.scoreQuiz(pool, [(juste + 1) % 4]), 0);
assert.strictEqual(b.scoreQuiz(pool, []), 0);
console.log('test-al : tout est bon.');
