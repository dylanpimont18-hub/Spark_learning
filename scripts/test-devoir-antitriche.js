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
  assert.deepStrictEqual(libre, ['Vous pouvez consulter votre cours et quitter cette page.', 'L\'énoncé ne peut pas être copié.', 'Votre enseignant peut voir votre copie pendant l\'épreuve.']);
  Object.keys(A.MODELES).forEach((k) => A.phrasesEtudiant(A.MODELES[k].regles).forEach((p) => assert.ok(!/\bIA\b|intelligence/i.test(p), p)));
});

test('suivi en direct et plein écran annoncés à l\'étudiant (2026-12-15)', () => {
  Object.keys(A.MODELES).forEach((k) => {
    const p = A.phrasesEtudiant(A.MODELES[k].regles);
    assert.strictEqual(p[p.length - 1], 'Votre enseignant peut voir votre copie pendant l\'épreuve.', k);
    assert.strictEqual(p.some((x) => /plein écran/.test(x)), k !== 'entrainement', 'plein écran annoncé hors sorties libres : ' + k);
  });
  assert.ok(A.phrasesEtudiant(A.MODELES.strict.regles).some((x) => x === 'L\'épreuve se fait en plein écran : en sortir compte comme une sortie de la page.'));
});

test('saisie en rafale : seuil de 120 caractères en 3 s au plus', () => {
  assert.deepStrictEqual([A.RAFALE.caracteres, A.RAFALE.fenetre_ms, A.RAFALE.intervalle_ms], [120, 3000, 30000]);
  // Frappe humaine rapide (10 caractères par seconde pendant 30 s) : jamais de signal.
  let e = null;
  for (let i = 0; i < 300; i++) {
    const r = A.rafale(e, i * 100, 1);
    assert.strictEqual(r.signal, null, 'frappe humaine signalée à ' + i);
    e = r.etat;
  }
  // Outil qui tape 40 caractères par seconde : signal dès 120 caractères, durée mesurée.
  e = null;
  let signal = null;
  for (let i = 0; i < 200 && !signal; i++) { const r = A.rafale(e, 10000 + i * 25, 1); e = r.etat; signal = r.signal; }
  assert.deepStrictEqual(signal, { caracteres: 120, duree_ms: 119 * 25 });
  // Texte inséré d'un coup : signal, durée nulle.
  assert.deepStrictEqual(A.rafale(null, 5000, 300).signal, { caracteres: 300, duree_ms: 0 });
  // Rien d'ajouté (effacement) : l'état garde ses ajouts récents.
  const r0 = A.rafale({ ajouts: [{ t: 0, n: 50 }] }, 1000, -20);
  assert.strictEqual(r0.signal, null);
  assert.deepStrictEqual(r0.etat.ajouts, [{ t: 0, n: 50 }]);
  // Ajouts hors de la fenêtre de 3 s : oubliés.
  assert.strictEqual(A.rafale({ ajouts: [{ t: 0, n: 100 }] }, 3500, 30).signal, null);
});

test('saisie en rafale : un signal par champ toutes les 30 s au plus', () => {
  const premier = A.rafale(null, 1000, 200);
  assert.ok(premier.signal);
  assert.strictEqual(premier.etat.dernier, 1000);
  assert.strictEqual(A.rafale(premier.etat, 20000, 200).signal, null, 'moins de 30 s après le précédent');
  const r = A.rafale(premier.etat, 31000, 200);
  assert.deepStrictEqual(r.signal, { caracteres: 200, duree_ms: 0 });
});

test('saisie en rafale : validation stricte côté serveur et libellé', () => {
  assert.deepStrictEqual(A.validerRafale({ caracteres: 150, duree_ms: 1200, autre: 'x' }), { caracteres: 150, duree_ms: 1200 });
  [
    {}, { caracteres: 150 }, { caracteres: '150', duree_ms: 10 }, { caracteres: 0, duree_ms: 10 }, { caracteres: 12.5, duree_ms: 10 },
    { caracteres: 150, duree_ms: -1 }, { caracteres: 150, duree_ms: 60001 }, { caracteres: 20001, duree_ms: 10 }, { caracteres: NaN, duree_ms: 1 },
    { caracteres: Infinity, duree_ms: 1 }
  ].forEach((d) => assert.strictEqual(A.validerRafale(d), null, JSON.stringify(d)));
  assert.strictEqual(A.validerRafale(null), null);
  assert.strictEqual(A.texteRafale(152, 1234), '152 caractères en 1,2 s');
  assert.strictEqual(A.texteRafale(300, 0), '300 caractères en moins de 0,1 s');
});

test('résumé pour l\'enseignant', () => {
  assert.strictEqual(A.resume(A.MODELES.strict.regles), 'Examen strict · sorties interdites (2 s, 2 remplacements) · collage bloqué · énoncé protégé');
  assert.strictEqual(A.resume(A.MODELES.cours.regles), 'Cours ouvert · sorties notées · collage bloqué · énoncé protégé');
  assert.strictEqual(A.resume({ sorties: 'interdites', delai_perte_focus_ms: 500, quota_remplacements: 1 }), 'sorties interdites (0,5 s, 1 remplacement) · collage bloqué · énoncé protégé');
});

console.log('\n' + passes + ' test(s) réussi(s)');
