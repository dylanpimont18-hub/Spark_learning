// Tests du moteur pur des rangs de l'entraînement (js/devoir/devoirRang.js).
// Usage : node scripts/test-devoir-rang.js
const assert = require('assert');
const M = require('../js/devoir/devoirRang.js');

let passes = 0;
function test(nom, fn) {
  try { fn(); passes++; console.log('  ok  ' + nom); }
  catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; }
}
const eq = assert.deepStrictEqual;

test('bInitial', () => { eq([1,2,3,4,5].map(M.bInitial), [900,1000,1100,1200,1300]); });
test('attendu à égalité = 0,5 ; +400 = 1/11', () => { eq(M.attendu(1000,1000), 0.5); eq(Math.round(M.attendu(1000,1400)*1e4)/1e4, 0.0909); });
test('kTheta et kCase bornés', () => { eq(M.kTheta(0), 64); eq(M.kTheta(1000), 16); eq(M.kCase(0), 32); eq(M.kCase(1e4), 8); });
test('estVide : S < 0,05 et réponse courte', () => {
  eq(M.estVide(0.04, 19), true); eq(M.estVide(0.05, 0), false); eq(M.estVide(0, 20), false);
});
test('emblemeDe : 0, 13, 23, 24', () => {
  eq(M.emblemeDe(0).fichier, 'fer-4'); eq(M.emblemeDe(13).libelle, 'Or III');
  eq(M.emblemeDe(23).libelle, 'Diamant I'); eq(M.emblemeDe(24).fichier, 'maitre');
});
test('emblemeDe : forme complète', () => {
  eq(M.emblemeDe(13), { index: 13, palier: 'or', division: 3, fichier: 'or-3', libelle: 'Or III' });
  eq(M.emblemeDe(24), { index: 24, palier: 'maitre', division: null, fichier: 'maitre', libelle: 'Maître' });
});
test('refPalier', () => { eq([0,11,12,16,20,24].map(M.refPalier), [900,900,1000,1100,1200,1300]); });
test('porteAvant', () => { eq([10,11,15,19,23,3].map(M.porteAvant), [null,'or','platine','diamant','maitre',null]); });
test('messageDe aux bornes', () => { eq([0.8,0.6,0.35,0.34].map(M.messageDe), ['Excellente copie','Belle copie','Bon effort, le corrigé va vous aider','Chaque essai compte : relisez bien le corrigé']); });
test('arrondi5 : minimum 5', () => { eq([0,2,7.4,7.6,121].map(M.arrondi5), [5,5,5,10,120]); });
test('base : E = 12 → 121', () => { eq(M.base(M.REGLAGES_DEFAUT), 121); });
test('facteurs : fDiff 0,8 / 1 / 1,3 et fÉcart borné', () => {
  eq(M.facteurs(1000, 849, 0).fDiff, 0.8); eq(M.facteurs(1000, 850, 0).fDiff, 1); eq(M.facteurs(1000, 1100, 0).fDiff, 1); eq(M.facteurs(1000, 1101, 0).fDiff, 1.3);
  eq(M.facteurs(2000, 1000, 0).fEcart, 1.2); eq(M.facteurs(0, 1000, 0).fEcart, 0.85);
});
test('jourParis : 23 h 30 UTC le 31/12 = 1er janvier à Paris', () => { eq(M.jourParis(Date.UTC(2026,11,31,23,30)), '2027-01-01'); });
test('semaineParis : ISO', () => { eq(M.semaineParis(Date.UTC(2027,0,1,12)), '2026-W53'); eq(M.semaineParis(Date.UTC(2027,0,4,12)), '2027-W01'); });

console.log('\n' + passes + ' test(s) réussi(s)');
