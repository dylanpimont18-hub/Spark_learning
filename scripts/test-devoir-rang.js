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


// ---------- Rejeu d'une saison et des promotions ----------
const T0 = Date.UTC(2027, 0, 11, 8);
const JOUR = 1440;
const REG = M.REGLAGES_DEFAUT;
let compteur = 0;
function evt(id, o) {
  o = o || {};
  const niveau = o.difficulte || 2;
  return {
    id, chapitre: o.chapitre || '05', difficulte: niveau, case_id: 'ch' + (o.chapitre || '05') + '_' + niveau,
    b_au_moment: o.b !== undefined ? o.b : M.bInitial(niveau), s: o.s, vide: !!o.vide, annule: !!o.annule,
    promo: o.promo || null, rendue_a: T0 + (o.minute || 0) * 60e3
  };
}
function saison(o) { return Object.assign({ id: 's1', chapitre: '05', etat: 'ouverte', periodes: [{ debut: T0 - 1, fin: null }], reglages: REG, ouverte_a: T0 - 1 }, o || {}); }
function rej(evts, saisons, opts) { return M.rejouer(evts, saisons || [saison()], opts || { objectif: null, pauses: [], vus: {}, classe: null }); }
function promoEvt(id, minute, s, o) {
  o = o || {};
  return evt(id, { s, minute, difficulte: o.niveau || 2, promo: { saison_id: 's1', palier_vise: o.palier || 'or', essai: o.essai || 1, niveau: o.niveau || 2, seuil: o.seuil } });
}
// Fabrique des événements (un par jour, S = 1) jusqu'à l'index visé, en lançant les promos au passage.
function gravir(cible, sRegulier) {
  const evts = []; let jour = 0;
  for (let garde = 0; garde < 200; garde++) {
    const etat = rej(evts);
    if (etat.saison.index >= cible && (cible < 24 || etat.saison.index === 24)) return evts;
    const p = M.peutLancerPromo(etat.saison);
    jour++;
    if (p.ok) {
      const niv = M.PORTES[p.palier_vise];
      evts.push(promoEvt('p' + jour + 'a', jour * JOUR, 1, { palier: p.palier_vise, niveau: niv }));
      evts.push(promoEvt('p' + jour + 'b', jour * JOUR + 1, 1, { palier: p.palier_vise, niveau: niv, essai: 2 }));
    } else {
      evts.push(evt('n' + jour, { s: sRegulier === undefined ? 1 : sRegulier, minute: jour * JOUR, difficulte: 3 }));
    }
  }
  throw new Error('gravir : cible non atteinte');
}
const arr1 = x => Math.round(x * 10) / 10;

test('rejeu déterministe : même entrée, même état ; ordre par rendue_a', () => {
  const evts = [evt('a', { s: 0.8, minute: 0 }), evt('b', { s: 0.2, minute: 30 }), evt('c', { s: 1, minute: 60, difficulte: 3 }), evt('d', { s: 0.5, minute: JOUR })];
  const e1 = rej(evts);
  const e2 = rej([evts[2], evts[0], evts[3], evts[1]]);
  eq(e1, e2);
  eq(e1, rej(evts));
  eq(e1.saison.exercices_comptes, 4);
  eq(e1.theta.n, 4);
});

test('copie vide : rien ne bouge', () => {
  const e = rej([evt('a', { s: 0, vide: true })]);
  eq(e.theta.n, 0); eq(e.theta.global, 1000); eq(e.saison.ps, 0); eq(e.saison.exercices_comptes, 0);
  eq(e.effets_par_copie.a, undefined);
});

test('S = 0 rapporte quand même 0,5 × base (θ = b)', () => {
  // θ chapitre = 1000 = b ; fDiff 1 ; fÉcart = 1 + (1000-900)/500 = 1,2 ; brut = 121 × 0,5 × 1,2 = 72,6
  const e = rej([evt('a', { s: 0 })]);
  const g = e.effets_par_copie.a.find(x => x.type === 'gain');
  eq(g.brut, 60.5 * 1.2); eq(g.affiche, 75); eq(g.message, 'Chaque essai compte : relisez bien le corrigé');
  eq(e.saison.ps, 73); eq(e.saison.index, 0);
  // θ chapitre : 1000 + 64 × (0 − 0,5) = 968 ; global : 1000 + 32 × (−0,5) = 984
  eq(e.theta.chapitres.ch05, { t: 968, n: 1 }); eq(e.theta.global, 984); eq(e.theta.n, 1);
});

test('passage de division avec report du surplus', () => {
  // S = 1, θ = b = 1000 : 121 × 1,5 × 1 × 1,2 = 217,8 → Fer IV → Fer II à 17,8 → 18 PS
  const e = rej([evt('a', { s: 1 })]);
  eq(e.saison.index, 2); eq(e.saison.ps, 18);
  eq(e.effets_par_copie.a.map(x => x.type), ['gain', 'division', 'division']);
});

test('changement de palier : effet palier', () => {
  const evts = gravir(4);
  const e = rej(evts);
  const types = [].concat.apply([], Object.values(e.effets_par_copie)).map(x => x.type);
  eq(types.includes('palier'), true);
});

test('plafond du jour : 5e exercice du jour × 0,25 ; le lendemain plein tarif', () => {
  const evts = [0, 1, 2, 3, 4].map(i => evt('e' + i, { s: 0, minute: i }));
  evts.push(evt('lendemain', { s: 0, minute: JOUR }));
  const e = rej(evts);
  // on rejoue θ à la main : chaque exercice à S = 0 fait baisser θ chapitre de kTheta(n) × 0,5
  let t = 1000, n = 0; const brut = [];
  evts.forEach((x, i) => {
    const f = M.facteurs(t, x.b_au_moment, 0);
    const fPlaf = i < 4 ? 1 : (i === 4 ? 0.25 : 1);
    brut.push(M.base(REG) * 0.5 * f.fDiff * f.fEcart * fPlaf);
    t += M.kTheta(n) * (0 - M.attendu(t, x.b_au_moment)); n++;
  });
  evts.forEach((x, i) => eq(e.effets_par_copie[x.id][0].brut, brut[i]));
  eq(e.saison.comptes_du_jour, { jour: '2027-01-12', n: 1 });
});

test('porte de l\'Or : bloqué à 100 PS en Argent I, effet porte sans division', () => {
  const evts = gravir(11);
  const e = rej(evts);
  eq(e.saison.index, 11); eq(e.saison.ps, 100);
  const dernier = evts[evts.length - 1];
  const fx = e.effets_par_copie[dernier.id].map(x => x.type);
  eq(fx[fx.length - 1], 'porte');   // le blocage vient après les éventuelles divisions de l'exercice
  eq(e.effets_par_copie[dernier.id].find(x => x.type === 'porte').palier_vise, 'or');
  // un exercice de plus : toujours 100 PS, le signal n'est pas répété
  const e2 = rej(evts.concat([evt('plus', { s: 1, minute: 9999 * JOUR })]));
  eq(e2.saison.ps, 100); eq(e2.saison.index, 11);
  eq(e2.effets_par_copie.plus.map(x => x.type), ['gain']);
  eq(M.peutLancerPromo(e2.saison), { ok: true, raison: null, palier_vise: 'or' });
});

test('promo gagnée en 2 (S 0,7 ; 0,8) → Or IV à 0 PS, effet promo_gagnee', () => {
  const base0 = gravir(11); const m = 5000 * JOUR;
  const evts = base0.concat([promoEvt('pa', m, 0.7), promoEvt('pb', m + 1, 0.8, { essai: 2 })]);
  const e = rej(evts);
  eq(e.saison.index, 12); eq(e.saison.ps, 0); eq(e.saison.promo, null); eq(e.promo_en_cours, null);
  eq(e.effets_par_copie.pa, []); eq(e.effets_par_copie.pb.map(x => x.type), ['promo_gagnee']);
  // la première copie ouvre la promo
  const e1 = rej(base0.concat([promoEvt('pa', m, 0.7)]));
  eq(e1.promo_en_cours, { saison_id: 's1', palier_vise: 'or', niveau: 2, seuil: 0.6, resultats: [true], essais_ouverts: 2 });
  eq(M.peutLancerPromo(e1.saison).raison, 'promo_en_cours');
});

test('promo gagnée en 3 (0,7 ; 0,3 ; 0,9)', () => {
  const m = 5000 * JOUR;
  const evts = gravir(11).concat([promoEvt('pa', m, 0.7), promoEvt('pb', m + 1, 0.3, { essai: 2 }), promoEvt('pc', m + 2, 0.9, { essai: 3 })]);
  const e = rej(evts);
  eq(e.saison.index, 12); eq(e.saison.ps, 0);
  eq(e.effets_par_copie.pc.map(x => x.type), ['promo_gagnee']);
  eq(e.effets_par_copie.pb, []);
});

test('promo manquée (0,3 ; 0,5) → 75 PS, attente 2, peutLancerPromo raison attente puis ok', () => {
  const m = 5000 * JOUR;
  const avant = gravir(11).concat([promoEvt('pa', m, 0.3), promoEvt('pb', m + 1, 0.5, { essai: 2 })]);
  const e = rej(avant);
  eq(e.saison.index, 11); eq(e.saison.ps, 75); eq(e.saison.attente, 2);
  eq(e.effets_par_copie.pb.map(x => x.type), ['promo_manquee']); eq(e.promo_en_cours, null);
  eq(M.peutLancerPromo(e.saison), { ok: false, raison: 'attente', palier_vise: 'or', restant: 2 });
  const n1 = evt('x1', { s: 1, minute: m + JOUR }), n2 = evt('x2', { s: 1, minute: m + 2 * JOUR });
  const e1 = rej(avant.concat([n1]));
  eq(e1.saison.attente, 1); eq(M.peutLancerPromo(e1.saison).restant, 1);
  const e2 = rej(avant.concat([n1, n2]));
  eq(e1.saison.ps, 100); eq(e1.effets_par_copie.x1.some(x => x.type === 'porte'), true);   // 75 + gain ≥ 100 dès n1
  eq(e2.saison.attente, 0); eq(e2.saison.ps, 100);
  eq(M.peutLancerPromo(e2.saison), { ok: true, raison: null, palier_vise: 'or' });
  // la porte est signalée une seule fois après la promo manquée
  eq(e2.effets_par_copie.x2.some(x => x.type === 'porte'), false);
});

test('copie de promotion vide : tentative non réussie, θ et b intacts', () => {
  const m = 5000 * JOUR; const base0 = gravir(11);
  const thetaAvant = rej(base0).theta;
  const e = rej(base0.concat([
    Object.assign(promoEvt('pa', m, 0), { vide: true }), Object.assign(promoEvt('pb', m + 1, 0), { vide: true })
  ]));
  eq(e.theta, thetaAvant);
  eq(e.saison.ps, 75); eq(e.effets_par_copie.pb.map(x => x.type), ['promo_manquee']);
});

test('seuil de repli 0,75 porté par l\'événement', () => {
  const m = 5000 * JOUR;
  // S = 0,7 : réussite à 0,6, manquée à 0,75
  const e = rej(gravir(11).concat([promoEvt('pa', m, 0.7, { seuil: 0.75 }), promoEvt('pb', m + 1, 0.7, { seuil: 0.75, essai: 2 })]));
  eq(e.saison.ps, 75); eq(e.effets_par_copie.pb.map(x => x.type), ['promo_manquee']);
  const e1 = rej(gravir(11).concat([promoEvt('pa', m, 0.7, { seuil: 0.75 })]));
  eq(e1.promo_en_cours.seuil, 0.75);
});

test('événement hors période : θ seul (historique, saison fermée)', () => {
  const s = saison({ etat: 'fermee', periodes: [{ debut: T0 - 1, fin: T0 + 60 * 60e3 }] });
  const e = rej([evt('dedans', { s: 1, minute: 0 }), evt('dehors', { s: 1, minute: 3 * 60 })], [s]);
  eq(e.saison, null); eq(e.theta.n, 2);
  eq(e.effets_par_copie.dehors, undefined);
  eq(e.emblemes, [{ saison_id: 's1', chapitre: '05', index: 2, fermee_a: T0 + 60 * 60e3 }]);
});

test('autre chapitre pendant la saison : θ seul', () => {
  const e = rej([evt('a', { s: 1, chapitre: '06' })]);
  eq(e.saison.ps, 0); eq(e.saison.exercices_comptes, 0);
  eq(e.theta.chapitres.ch06.n, 1); eq(e.theta.n, 1); eq(e.theta.chapitres.ch05, undefined);
  eq(e.derniers_gains, []);
});

test('Maître : PS cumulés au-delà de 100, pas de division', () => {
  const evts = gravir(24);
  const e = rej(evts);
  eq(e.saison.index, 24);
  const plus = evts.concat([evt('m1', { s: 1, minute: 8000 * JOUR, difficulte: 5 }), evt('m2', { s: 1, minute: 8001 * JOUR, difficulte: 5 })]);
  const e2 = rej(plus);
  eq(e2.saison.index, 24); eq(e2.saison.ps > 100, true);
  eq(e2.effets_par_copie.m2.map(x => x.type), ['gain']);
  eq(M.peutLancerPromo(e2.saison).raison, 'maitre');
});

test('événement annulé : ignoré', () => {
  const e = rej([evt('a', { s: 1, annule: true })]);
  eq(e.theta.n, 0); eq(e.saison.ps, 0); eq(e.saison.index, 0);
});

test('objectif atteint : effet une seule fois', () => {
  const e = rej([evt('a', { s: 1, minute: 0 }), evt('b', { s: 1, minute: 1 }), evt('c', { s: 1, minute: 2 })], [saison()], { objectif: 2, pauses: [], vus: {}, classe: null });
  const n = [].concat.apply([], Object.values(e.effets_par_copie)).filter(x => x.type === 'objectif_atteint').length;
  eq(n, 1); eq(e.effets_par_copie.a.some(x => x.type === 'objectif_atteint'), true);
  eq(e.objectif, 2);
});

test('promo commencée puis saison fermée : la promo finit et fixe l\'emblème', () => {
  const evts = gravir(11);
  const fin = T0 + 4999 * JOUR * 60e3;
  const s = saison({ etat: 'fermee', periodes: [{ debut: T0 - 1, fin }] });
  const m = 5000 * JOUR;
  const tout = evts.concat([promoEvt('pa', m, 0.7), promoEvt('pb', m + 1, 0.8, { essai: 2 })]);
  const e = rej(tout, [s]);
  eq(e.saison, null); eq(e.promo_en_cours, null);
  eq(e.emblemes, [{ saison_id: 's1', chapitre: '05', index: 12, fermee_a: fin }]);
  // promo seulement commencée : elle reste ouverte, l'emblème garde le rang atteint
  const e1 = rej(evts.concat([promoEvt('pa', m, 0.7)]), [s]);
  eq(e1.promo_en_cours.resultats, [true]); eq(e1.emblemes[0].index, 11);
});

test('derniers_gains : 10 au plus, du plus récent au plus ancien, vu', () => {
  const evts = []; for (let i = 0; i < 12; i++) evts.push(evt('g' + i, { s: 0.5, minute: i * JOUR }));
  const e = rej(evts, [saison()], { objectif: null, pauses: [], vus: { g11: true }, classe: null });
  eq(e.derniers_gains.length, 10); eq(e.derniers_gains[0].copie_id, 'g11'); eq(e.derniers_gains[9].copie_id, 'g2');
  eq(e.derniers_gains[0].vu, true); eq(e.derniers_gains[1].vu, false);
  eq(Object.keys(e.derniers_gains[0]).sort(), ['a', 'copie_id', 'gain_affiche', 'message', 'vu']);
});

test('peutLancerPromo : pas de saison, pas à la porte, promo lancée', () => {
  eq(M.peutLancerPromo(null).raison, 'pas_de_saison');
  eq(M.peutLancerPromo(rej([]).saison).raison, 'pas_a_la_porte');
  const e = rej(gravir(11));
  eq(M.peutLancerPromo(Object.assign({}, e.saison, { promo_lancee: true })).raison, 'promo_en_cours');
});

test('niveauPromo : exigé dès 1 exercice, repli vers le bas à 0,75, null', () => {
  eq(M.PORTES, { or: 4, platine: 4, diamant: 4, maitre: 5 });
  eq(M.niveauPromo('platine', {2:9,3:4,4:1,5:0}), { niveau: 4, seuil: 0.6 });
  eq(M.niveauPromo('or', {2:9,3:4,4:3,5:0}), { niveau: 4, seuil: 0.6 });
  eq(M.niveauPromo('diamant', {2:9,3:4,4:0,5:0}), { niveau: 3, seuil: 0.75 });
  eq(M.niveauPromo('maitre', {2:9,3:0,4:0,5:0}), { niveau: 2, seuil: 0.75 });
  eq(M.niveauPromo('or', {2:0,3:0,4:0,5:0}), null);
  eq(M.niveauPromo('or', null), null); eq(M.niveauPromo('or', undefined), null);
});

test('même id : une seule copie, la dernière note compte', () => {
  const a1 = evt('a', { s: 0, minute: 0 }), a2 = evt('a', { s: 1, minute: 5 });
  const e = rej([a2, a1]);
  eq(e.theta.n, 1); eq(e.derniers_gains.length, 1);
  eq(e, rej([evt('a', { s: 1, minute: 5 })]));
  // égalité de rendue_a : le dernier du tableau l'emporte
  eq(rej([evt('b', { s: 0 }), evt('b', { s: 1 })]), rej([evt('b', { s: 1 })]));
});

test('s non fini sur un événement non vide : ignoré', () => {
  const e = rej([evt('a', { s: NaN }), evt('b', { s: undefined, minute: 1 }), evt('c', { s: Infinity, minute: 2 }), evt('d', { s: '0.5', minute: 3 })]);
  eq(e.theta.n, 0); eq(e.saison.ps, 0); eq(e.saison.exercices_comptes, 0); eq(e.effets_par_copie, {});
});

console.log('\n' + passes + ' test(s) réussi(s)');
