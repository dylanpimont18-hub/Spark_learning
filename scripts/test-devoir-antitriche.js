// Tests du moteur des règles anti-triche d'une évaluation (js/devoir/devoirAntitriche.js, pur).
// Usage : node scripts/test-devoir-antitriche.js
const assert = require('assert');
const A = require('../js/devoir/devoirAntitriche.js');

let passes = 0;
function test(nom, fn) {
  try { fn(); passes++; console.log('  ok  ' + nom); }
  catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; }
}

test('défauts = comportement d\'avant les règles', () => {
  assert.deepStrictEqual(A.normaliser(undefined), {
    sorties: 'interdites', delai_perte_focus_ms: 2000, quota_remplacements: 2, collage: 'bloque', copie_enonce: 'bloquee'
  });
});

test('valeurs inconnues ramenées aux défauts, nombres bornés et entiers', () => {
  const r = A.normaliser({ sorties: 'nimporte', collage: 1, copie_enonce: 'bloquee', delai_perte_focus_ms: 10, quota_remplacements: 9.7 });
  assert.strictEqual(r.sorties, 'interdites');
  assert.strictEqual(r.collage, 'bloque');
  assert.strictEqual(r.copie_enonce, 'bloquee');
  assert.strictEqual(r.delai_perte_focus_ms, 500);
  assert.strictEqual(r.quota_remplacements, 5);
  assert.strictEqual(A.normaliser({ delai_perte_focus_ms: 999999 }).delai_perte_focus_ms, 60000);
  assert.strictEqual(A.normaliser({ quota_remplacements: -3 }).quota_remplacements, 0);
  assert.strictEqual(A.normaliser({ delai_perte_focus_ms: '3000' }).delai_perte_focus_ms, 3000);
  assert.strictEqual(A.normaliser({ delai_perte_focus_ms: 'abc' }).delai_perte_focus_ms, 2000);
});

test('ancienne copie sans règles : ses champs délai et quota sont repris', () => {
  const r = A.deCopie({ delai_perte_focus_ms: 500, quota_remplacements: 0 });
  assert.deepStrictEqual([r.sorties, r.delai_perte_focus_ms, r.quota_remplacements, r.collage], ['interdites', 500, 0, 'bloque']);
  assert.strictEqual(A.deCopie({ regles: { sorties: 'libres' }, quota_remplacements: 1 }).sorties, 'libres');
  assert.strictEqual(A.deCopie(null).sorties, 'interdites');
});

test('modèles : examen strict, cours ouvert, entraînement', () => {
  assert.deepStrictEqual(Object.keys(A.MODELES), ['strict', 'cours', 'entrainement']);
  assert.deepStrictEqual(A.MODELES.cours.regles, { sorties: 'notees', delai_perte_focus_ms: 2000, quota_remplacements: 2, collage: 'bloque', copie_enonce: 'bloquee' });
  assert.deepStrictEqual(A.MODELES.entrainement.regles, { sorties: 'libres', delai_perte_focus_ms: 2000, quota_remplacements: 2, collage: 'permis', copie_enonce: 'bloquee' });
  assert.strictEqual(A.MODELES.strict.regles.copie_enonce, 'bloquee');
  assert.strictEqual(A.normaliser({ copie_enonce: 'permise' }).copie_enonce, 'bloquee', 'un ancien devoir « permise » est protégé');
  assert.strictEqual(A.modeleDe(A.MODELES.cours.regles), 'cours');
  assert.strictEqual(A.modeleDe(Object.assign({}, A.MODELES.cours.regles, { collage: 'permis' })), null);
});

test('modeleDe ignore délai et quota quand les sorties ne sont pas interdites', () => {
  assert.strictEqual(A.modeleDe(Object.assign({}, A.MODELES.cours.regles, { quota_remplacements: 4 })), 'cours');
  assert.strictEqual(A.modeleDe(Object.assign({}, A.MODELES.strict.regles, { quota_remplacements: 4 })), null);
});

test('phrases pour l\'étudiant : une par règle utile, jamais l\'IA', () => {
  const strict = A.phrasesEtudiant(A.MODELES.strict.regles);
  assert.ok(/Ne quittez pas cette page/.test(strict[0]));
  assert.ok(strict.some((p) => /collage est désactivé/.test(p)));
  assert.ok(strict.some((p) => /énoncé ne peut pas être copié/.test(p)));
  assert.ok(/consulter votre cours/.test(A.phrasesEtudiant(A.MODELES.cours.regles)[0]));
  assert.ok(/consignées/.test(A.phrasesEtudiant(A.MODELES.cours.regles)[0]));
  const libre = A.phrasesEtudiant(A.MODELES.entrainement.regles);
  assert.deepStrictEqual(libre, ['Vous pouvez consulter votre cours et quitter cette page.', 'L\'énoncé ne peut pas être copié.']);
  Object.keys(A.MODELES).forEach((k) => A.phrasesEtudiant(A.MODELES[k].regles).forEach((p) => assert.ok(!/\bIA\b|intelligence/i.test(p), p)));
});

test('résumé pour l\'enseignant', () => {
  assert.strictEqual(A.resume(A.MODELES.strict.regles), 'Examen strict · sorties interdites (2 s, 2 remplacements) · collage bloqué · énoncé protégé');
  assert.strictEqual(A.resume(A.MODELES.cours.regles), 'Cours ouvert · sorties notées · collage bloqué · énoncé protégé');
  assert.strictEqual(A.resume({ sorties: 'interdites', delai_perte_focus_ms: 500, quota_remplacements: 1 }), 'sorties interdites (0,5 s, 1 remplacement) · collage bloqué · énoncé protégé');
});

console.log('\n' + passes + ' test(s) réussi(s)');
