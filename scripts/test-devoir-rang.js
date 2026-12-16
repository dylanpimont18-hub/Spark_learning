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
  // I3 : la copie est traitée (effets vides) : le bandeau dit « corrigée » au lieu d'attendre 3 min.
  eq(e.effets_par_copie.a, []); eq(e.effets_ordre, ['a']);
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

const SEM0 = 7 * 1440;
test('promo gagnée en 3 (0,7 ; 0,3 ; 0,9)', () => {
  const m = 5000 * JOUR;
  const evts = gravir(11).concat([promoEvt('pa', m, 0.7), promoEvt('pb', m + SEM0, 0.3, { essai: 2 }), promoEvt('pc', m + 2 * SEM0, 0.9, { essai: 3 })]);   // une semaine d'écart : pas de quête commune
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
  eq(e.effets_par_copie.dehors, [], 'hors saison : traitée, sans effet (I3)');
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


// ---------- Rang de l'année, séries, quêtes, raid, badges, choix adaptatif, vues ----------
const W0 = M.semaineParis(T0);   // semaine de T0 (lundi 11 janvier 2027)
const SEM = 7 * JOUR;            // minutes dans une semaine

test('semaines : lundi, semaine précédente/suivante', () => {
  eq(W0, '2027-W02');
  eq(M.semaineAvant('2027-W01'), '2026-W53'); eq(M.semaineApres('2026-W53'), '2027-W01');
  eq(M.semaineAvant(W0), '2027-W01');
});

test('rangAnnee : 2/3 meilleurs, arrondi ; 0 chapitre → null', () => {
  eq(M.rangAnnee([]), null); eq(M.rangAnnee(null), null);
  eq(M.rangAnnee([{ index: 12 }, { index: 4 }, { index: 9 }]), { index: 11, chapitres_comptes: 3 });   // N = 2 → (12+9)/2 = 10,5 → 11
  eq(M.rangAnnee([{ index: 7 }]).index, 7);
  eq(M.rangAnnee([{ index: 8 }, { index: 3 }]).index, 6);   // N = 2 : plafond(4/3) → (8+3)/2 = 5,5 → 6
});

test('série : 3 semaines actives → bonus 1,1 ; une semaine neutre ne casse pas', () => {
  eq(M.serie(['2027-W01', '2027-W02', '2027-W03'], [], '2027-W04'), { longueur: 3, bonus: 1.1 });
  eq(M.serie(['2027-W02', '2027-W03'], [], '2027-W04'), { longueur: 2, bonus: 1 });
  // W02 neutre (vacances) : W01, W03, W04 actives → 3 semaines non neutres actives avant W05
  eq(M.serie(['2027-W01', '2027-W03', '2027-W04'], ['2027-W02'], '2027-W05'), { longueur: 3, bonus: 1.1 });
  // la semaine courante active allonge la série sans changer le bonus
  eq(M.serie(['2027-W01', '2027-W02', '2027-W03', '2027-W04'], [], '2027-W04'), { longueur: 4, bonus: 1.1 });
});

test('série : une semaine inactive casse la série', () => {
  eq(M.serie(['2027-W01', '2027-W03', '2027-W04'], [], '2027-W05'), { longueur: 2, bonus: 1 });
  eq(M.serie([], [], '2027-W05'), { longueur: 0, bonus: 1 });
});

function troisParSemaine(nbSemaines, s) {
  const evts = [];
  for (let w = 0; w < nbSemaines; w++) for (let i = 0; i < 3; i++) evts.push(evt('w' + w + 'i' + i, { s: s === undefined ? 0.5 : s, minute: w * SEM + i }));
  return evts;
}

test('série dans le rejeu : gains × 1,1 après 3 semaines actives (pause = même θ, bonus 1)', () => {
  const evts = troisParSemaine(3).concat([evt('e4', { s: 0.5, minute: 3 * SEM })]);
  const avecSerie = rej(evts);
  const pause = { debut: T0 - 1, fin: T0 + 3 * SEM * 60e3 - 1 };   // couvre les 3 premières semaines : neutres
  const sansSerie = rej(evts, [saison()], { objectif: null, pauses: [pause], vus: {}, classe: null });
  const g = e => e.effets_par_copie.e4.find(x => x.type === 'gain').brut;
  eq(Math.abs(g(avecSerie) / g(sansSerie) - 1.1) < 1e-9, true);
  eq(avecSerie.series.longueur, 3); eq(avecSerie.series.bonus, 1.1);
  eq(sansSerie.series.bonus, 1);
});

test('quête commune achevée au 3e exercice de la semaine : +0,5 × base, une fois', () => {
  const evts = [0, 1, 2, 3].map(i => evt('q' + i, { s: 0, minute: i }));
  const e = rej(evts);
  const quetesFx = [].concat.apply([], evts.map(x => e.effets_par_copie[x.id])).filter(x => x.type === 'quete');
  eq(quetesFx, [{ type: 'quete', id: 'commune', gain_affiche: 60 }]);
  eq(e.effets_par_copie.q2.some(x => x.type === 'quete'), true);
  const brutTotal = evts.reduce((a, x) => a + e.effets_par_copie[x.id].find(f => f.type === 'gain').brut, 0) + 0.5 * M.base(REG);
  eq(e.saison.index * 100 + e.saison.ps, Math.round(brutTotal));
  const q = M.quetes(e, W0);
  eq(q[0], { id: 'commune', libelle: 'Rendez 3 exercices cette semaine', cible: 3, fait: 3, achevee: true });
  eq(q[1].id, 'perso'); eq(q[1].libelle, 'Rendez 2 exercices de niveau 3'); eq(q[1].fait, 0); eq(q[1].achevee, false);
});

test('quête perso : chapitre au θ le plus bas, hors saison, figé au lundi ; repli niveau 3', () => {
  const prec = [
    evt('p5', { chapitre: '05', s: 0, minute: -SEM }),      // chapitre de la saison : exclu même s'il est le plus bas
    evt('p6', { chapitre: '06', s: 0.5, minute: -SEM + 1 }),
    evt('p7', { chapitre: '07', s: 1, minute: -SEM + 2 })
  ];
  const e0 = rej(prec);
  const q0 = M.quetes(e0, W0);
  eq(q0[1], { id: 'perso', libelle: 'Rendez 2 exercices du chapitre 06', cible: 2, fait: 0, achevee: false, chapitre: '06' });
  // 2 exercices du chapitre 06 la semaine courante : quête achevée, et le chapitre reste figé
  // même si θ du chapitre 06 dépasse maintenant celui du chapitre 07
  const e = rej(prec.concat([evt('c1', { chapitre: '06', s: 1, minute: 10 }), evt('c2', { chapitre: '06', s: 1, minute: 11 })]));
  eq(e.theta.chapitres.ch06.t > e.theta.chapitres.ch07.t, true);
  const q = M.quetes(e, W0);
  eq(q[1].chapitre, '06'); eq(q[1].fait, 2); eq(q[1].achevee, true);
  eq(e.effets_par_copie.c2.some(x => x.type === 'quete' && x.id === 'perso'), true);
  // sans chapitre déjà travaillé : repli niveau 3 ; 2 exercices de niveau 3 achèvent la quête
  const e3 = rej([evt('n1', { s: 0.5, difficulte: 3, minute: 0 }), evt('n2', { s: 0.5, difficulte: 3, minute: 1 })]);
  eq(M.quetes(e3, W0)[1], { id: 'perso', libelle: 'Rendez 2 exercices de niveau 3', cible: 2, fait: 2, achevee: true });
  // semaine sans aucun événement : quêtes à zéro, calculées sur le θ final
  const q1 = M.quetes(e0, M.semaineApres(W0));
  eq(q1[0].fait, 0); eq(q1[1].chapitre, '06');
});

test('quête bloquée par une porte : PS plafonnés à 100', () => {
  const evts = gravir(11);
  const m = 9999 * JOUR;
  const e = rej(evts.concat([evt('b1', { s: 1, minute: m }), evt('b2', { s: 1, minute: m + 1 }), evt('b3', { s: 1, minute: m + 2 })]));
  eq(e.saison.index, 11); eq(e.saison.ps, 100);
  eq(e.effets_par_copie.b3.some(x => x.type === 'quete'), true);
});

test('raid : objectif = 3 × taille ; réussi à 60 sur 20', () => {
  eq(M.raid(60, 20, M.REGLAGES_DEFAUT), { objectif: 60, fait: 60, reussi: true });
  eq(M.raid(59, 20, M.REGLAGES_DEFAUT), { objectif: 60, fait: 59, reussi: false });
  eq(M.raid(5, 0, M.REGLAGES_DEFAUT), { objectif: 0, fait: 5, reussi: false });   // classe vide : pas de raid
  eq(M.raid(8, 2, { raid_par_etudiant: 4 }), { objectif: 8, fait: 8, reussi: true });
});

test('raidDeLaSemaine : compteur calculé à la volée sur les événements de la classe', () => {
  const evts = [];
  for (let i = 0; i < 6; i++) evts.push({ id: 'r' + i, etudiant_id: 'e' + (i % 2), rendue_a: T0 + i * 60e3, s: 0.5 });
  evts.push({ id: 'vide', etudiant_id: 'e0', rendue_a: T0, s: 0, vide: true });
  evts.push({ id: 'ann', etudiant_id: 'e0', rendue_a: T0, s: 1, annule: true });
  evts.push({ id: 'r0', etudiant_id: 'e0', rendue_a: T0 + 5 * 60e3, s: 0.9 });   // même id : une seule copie
  evts.push({ id: 'autre', etudiant_id: 'e1', rendue_a: T0 + 20 * SEM * 60e3, s: 0.5 });
  eq(M.comptesSemaineClasse(evts)[W0], 6);
  eq(M.raidDeLaSemaine(evts, W0, 2, M.REGLAGES_DEFAUT), { objectif: 6, fait: 6, reussi: true });
  eq(M.raidDeLaSemaine(evts, W0, 3, M.REGLAGES_DEFAUT).reussi, false);
});

test('badges : maîtrise (θ ≥ 1150, n ≥ 8), une fois par chapitre', () => {
  const huit = []; for (let i = 0; i < 8; i++) huit.push(evt('m' + i, { s: 1, difficulte: 3, minute: i * JOUR }));
  const e = rej(huit);
  eq(e.theta.chapitres.ch05.t >= 1150, true);
  const b = M.badges(e, []);
  eq(b.length, 1);
  eq(b[0], { id: 'maitrise_ch05', libelle: 'Maîtrise · Ch 05', chapitre: '05', obtenu_a: huit[7].rendue_a });
  eq(M.badges(rej(huit.slice(0, 7)), []).length, 0);
  eq(M.badges(rej(huit.concat([evt('m9', { s: 1, difficulte: 3, minute: 9 * JOUR })])), []).length, 1);
});

test('badges : résilience = promo gagnée après une promo manquée de la même saison', () => {
  const m = 5000 * JOUR;
  const ids = e => M.badges(e, []).map(x => x.id).filter(id => id.indexOf('maitrise') !== 0);   // gravir() donne aussi la maîtrise
  const manquee = gravir(11).concat([promoEvt('pa', m, 0.3), promoEvt('pb', m + 1, 0.5, { essai: 2 })]);
  eq(ids(rej(manquee)), []);
  const reprise = manquee.concat([
    evt('x1', { s: 1, minute: m + JOUR }), evt('x2', { s: 1, minute: m + 2 * JOUR }),
    promoEvt('pc', m + 3 * JOUR, 0.7), promoEvt('pd', m + 3 * JOUR + 1, 0.8, { essai: 2 })
  ]);
  const e = rej(reprise);
  eq(e.saison.index, 12);
  eq(ids(e), ['resilience']);
  eq(M.badges(e, []).find(x => x.id === 'resilience').libelle, 'Résilience');
  // promo gagnée du premier coup : pas de badge
  eq(ids(rej(gravir(11).concat([promoEvt('pa', m, 0.7), promoEvt('pb', m + 1, 0.8, { essai: 2 })]))), []);
});

test('badges : régulier = 4 semaines actives de suite', () => {
  eq(M.badges(rej(troisParSemaine(3)), []).map(x => x.id), []);
  const e = rej(troisParSemaine(4));
  eq(M.badges(e, []).map(x => x.id), ['regulier']);
  eq(M.badges(e, [])[0].obtenu_a, T0 + 3 * SEM * 60e3 + 2 * 60e3);
  // une semaine inactive entre les deux casse la série
  const cassee = troisParSemaine(2).concat(troisParSemaine(2).map(x => Object.assign({}, x, { id: 'z' + x.id, rendue_a: x.rendue_a + 3 * SEM * 60e3 })));
  eq(M.badges(rej(cassee), []).length, 0);
});

test('badge régulier : jamais attribué pendant une semaine neutre', () => {
  const evts = troisParSemaine(5);
  const neutre4 = { debut: T0 + 4 * SEM * 60e3 - 60e3, fin: T0 + 5 * SEM * 60e3 - 1 };   // couvre la 5e semaine
  const sans = e => M.badges(e, []).map(x => x.id);
  eq(sans(rej(evts)), ['regulier']);
  // 4e semaine neutre : la série n'est pas allongée par une semaine neutre, le badge n'est pas donné à la 4e
  const e = rej(troisParSemaine(4), [saison()], { objectif: null, pauses: [{ debut: T0 + 3 * SEM * 60e3 - 60e3, fin: T0 + 4 * SEM * 60e3 - 1 }], vus: {}, classe: null });
  eq(sans(e), []);
  // 5 semaines dont la dernière est neutre : badge obtenu à la 4e (non neutre), pas à la 5e
  const e5 = rej(evts, [saison()], { objectif: null, pauses: [neutre4], vus: {}, classe: null });
  eq(M.badges(e5, [])[0].obtenu_a, T0 + 3 * SEM * 60e3 + 2 * 60e3);
});

test('quête après promo manquée : remonte les PS mais jamais au-delà de 100 avant la porte', () => {
  const m = 5000 * JOUR;
  const manquee = gravir(11).concat([promoEvt('pa', m, 0.3), promoEvt('pb', m + 1, 0.5, { essai: 2 })]);
  eq(rej(manquee).saison.ps, 75);
  // 3e exercice de la semaine = la quête commune s'achève : 75 + 60,5 plafonné à 100, pas de division
  const e = rej(manquee.concat([evt('q1', { s: 0, minute: m + 2 })]));
  eq(e.effets_par_copie.q1.some(x => x.type === 'quete' && x.id === 'commune'), true);
  eq(e.saison.index, 11); eq(e.saison.ps, 100);
  eq(M.peutLancerPromo(e.saison).raison, 'attente');   // l'attente de 2 exercices s'applique toujours
});

test('badges : raid réussi (classe) = au moins 1 exercice dans la semaine, une seule fois', () => {
  const opts = (n) => ({ objectif: null, pauses: [], vus: {}, classe: { taille: 20, comptes_semaine: { [W0]: n } } });
  const evts = [evt('r1', { s: 0.5, minute: 0 })];
  eq(M.badges(rej(evts, [saison()], opts(59)), []).length, 0);
  const e = rej(evts, [saison()], opts(60));
  eq(M.badges(e, []).map(x => x.id), ['raid']);
  eq(M.badges(e, []), M.badges(rej(evts, [saison()], opts(60)), []));
  // pas d'exercice cette semaine-là : pas de badge, même si le raid est réussi
  eq(M.badges(rej([evt('r2', { s: 0.5, minute: SEM })], [saison()], opts(60)), []).length, 0);
  // raids passés en argument (semaines réussies)
  eq(M.badges(rej(evts), [W0]).map(x => x.id), ['raid']);
  eq(M.badges(rej(evts), ['2030-W01']).length, 0);
});

test('palier_vise : objectif, sinon index + 1, sinon maître', () => {
  eq(rej([]).saison.palier_vise, 'fer');
  eq(rej(gravir(11)).saison.palier_vise, 'or');
  eq(rej(gravir(11), [saison()], { objectif: 16, pauses: [], vus: {}, classe: null }).saison.palier_vise, 'platine');
  eq(rej(gravir(24)).saison.palier_vise, 'maitre');
});

test('choisirAdaptatif : E le plus proche de 0,7 ; tirage entre ceux de [0,6 ; 0,8] ; sans θ → null', () => {
  const th = { chapitres: { ch05: { t: 1000, n: 3 } } };
  const c = (id, d, ch) => ({ id, chapitre: ch || '05', difficulte: d });
  // E = 0,5 (b 1000), 0,7 (b 850), 0,36 (b 1100)
  const cases = { ch05_1: { b: 850 }, ch05_2: { b: 1000 }, ch05_3: { b: 1100 } };
  eq(M.choisirAdaptatif([c('a', 2), c('b', 1), c('c', 3)], th, cases, () => 0.5), 'b');
  // deux exercices dans la zone [0,6 ; 0,8] : tirage au hasard entre eux
  const zone = { ch05_1: { b: 900 }, ch05_2: { b: 800 }, ch05_3: { b: 1100 } };   // E 0,64 et 0,76 ; 0,36 hors zone
  const l = [c('x', 1), c('y', 2), c('z', 3)];
  eq(M.choisirAdaptatif(l, th, zone, () => 0), 'x'); eq(M.choisirAdaptatif(l, th, zone, () => 0.99), 'y');
  // aucun dans la zone : le plus proche de 0,7 (E 0,85 contre 0,4)
  eq(M.choisirAdaptatif([c('h', 1), c('k', 3)], th, { ch05_1: { b: 700 }, ch05_3: { b: 1060 } }, () => 0), 'h');
  // case inconnue : b initial du niveau ; θ accepté sous forme de carte simple
  eq(M.choisirAdaptatif([c('i', 1)], { ch05: 1000 }, {}, () => 0), 'i');
  // chapitre jamais travaillé : pas de θ connu → null (le tirage actuel continue) ; liste vide → null
  eq(M.choisirAdaptatif([c('u', 2, '09')], th, cases, () => 0), null);
  eq(M.choisirAdaptatif([], th, cases, () => 0), null);
  eq(M.choisirAdaptatif([c('a', 2)], null, cases, () => 0), null);
  // un exercice d'un chapitre travaillé est préféré à un chapitre inconnu (non évaluable)
  eq(M.choisirAdaptatif([c('u', 2, '09'), c('a', 2)], th, cases, () => 0), 'a');
});

test('choisirAdaptatif (M3) : chapitre jamais travaillé → θ global, comme rejouer ; sans aucun événement → null', () => {
  const c = (id, d, ch) => ({ id, chapitre: ch || '05', difficulte: d });
  // θ du ch05 très haut (tout y est trop facile), θ global 1000 : au ch09, le niveau 1 (b 900 → E 0,64) est dans la zone.
  const th = { global: 1000, n: 6, chapitres: { ch05: { t: 1600, n: 6 } } };
  eq(M.choisirAdaptatif([c('a', 1), c('u', 1, '09'), c('v', 3, '09')], th, {}, () => 0), 'u');
  // le θ d'un chapitre de rejouer passe par le θ global : même E que rejouer donnerait
  const e = M.rejouer([evt('x', { s: 1, chapitre: '05' })], [], {});
  eq(M.choisirAdaptatif([c('w', 2, '09')], e.theta, {}, () => 0), 'w');
  // état rejoué sans aucun événement (θ global de départ, jamais estimé) : tirage habituel
  eq(M.choisirAdaptatif([c('u', 1, '09')], M.rejouer([], [], {}).theta, {}, () => 0), null);
});

function feuilles(o, chemin, sortie) {
  sortie = sortie || [];
  if (o !== null && typeof o === 'object') Object.keys(o).forEach(k => feuilles(o[k], chemin.concat(k), sortie));
  else sortie.push({ chemin, valeur: o });
  return sortie;
}

test('vuePublique : aucun θ ni b nulle part (parcours récursif des clés et des valeurs)', () => {
  const s0 = saison({ id: 's0', chapitre: '04', etat: 'fermee', periodes: [{ debut: T0 - 1, fin: T0 + 1e6 }] });
  const evts = gravir(11).concat([
    evt('old', { chapitre: '04', s: 0.37, minute: 5, b: 1062.7 }), evt('autre', { chapitre: '07', s: 0.41, minute: 6, b: 1137.3 }), evt('x5', { chapitre: '05', s: 0.37, minute: 8, b: 1033.3 })
  ]);
  const e = rej(evts, [saison(), s0], { objectif: 16, pauses: [], vus: { n1: true }, classe: { taille: 20, comptes_semaine: { [W0]: 12 } } });
  e.en_attente = 2;
  const maintenant = e.derniers_gains[0].a + 1000;
  const v = M.vuePublique(e, maintenant);
  const interdites = ['theta', 'b', 'b_au_moment', 'brut', 'chapitres_theta', 'theta_semaines'];
  feuilles(v, []).forEach(f => f.chemin.forEach(k => { if (interdites.includes(k)) throw new Error('fuite : ' + f.chemin.join('.')); }));
  // Valeurs secrètes : θ global et par chapitre, b des événements. Seules les clés EXACTES de la liste blanche
  // peuvent légitimement porter un nombre (aucune expression régulière).
  const secrets = [e.theta.global].concat(Object.values(e.theta.chapitres).map(c => c.t), [1062.7, 1137.3, 1033.3]);
  eq(secrets.every(x => x !== 1000 && !Number.isInteger(x)), true);   // décimales particulières : pas de collision légitime
  const blanche = ['ps', 'progression', 'index', 'a', 'fermee_a', 'obtenu_a', 'n', 'gain_affiche', 'affiche', 'longueur', 'bonus', 'niveau', 'essais_ouverts', 'fait', 'cible', 'objectif', 'exercices_comptes', 'en_attente', 'seuil', 'chapitres_comptes', 'restant'];
  feuilles(v, []).forEach(f => {
    const cle = f.chemin[f.chemin.length - 1];
    if (typeof f.valeur === 'number' && secrets.includes(f.valeur) && !blanche.includes(cle)) throw new Error('valeur θ : ' + f.chemin.join('.') + '=' + f.valeur);
  });
  eq(secrets.some(x => feuilles(v, []).some(f => f.valeur === x)), false);   // et même sous une clé autorisée
  if (/theta|b_au_moment/.test(JSON.stringify(v))) throw new Error('theta dans la vue');
  // contenu
  eq(v.saison.chapitre, '05'); eq(v.saison.embleme.libelle, 'Argent I'); eq(v.saison.ps, 100); eq(v.saison.progression, 100);
  eq(v.saison.peut_promo, { ok: true, raison: null, palier_vise: 'or' });
  eq(v.palier_vise, 'platine'); eq(v.objectif.embleme.index, 16);
  eq(v.collection.length, 1); eq(v.collection[0].chapitre, '04'); eq(v.annee.embleme.index, v.collection[0].embleme.index);
  eq(v.raid, { objectif: 60, fait: 12, reussi: false });
  eq(v.en_attente, 2); eq(v.quetes.length, 2); eq(Object.keys(v.serie).sort(), ['bonus', 'longueur']);
  eq(Object.keys(v.effets_par_copie).length <= 10, true);
  v.gains_non_vus.forEach(g => eq(Object.keys(g).sort(), ['a', 'copie_id', 'gain_affiche', 'message']));
  eq(v.gains_non_vus.some(g => g.copie_id === 'n1'), false);
  // pas de saison ni de classe
  const vide = M.vuePublique(rej([]), T0);
  eq(vide.annee, null); eq(vide.objectif, null); eq(vide.raid, null); eq(vide.collection, []); eq(vide.saison.ps, 0);
  eq(M.vuePublique(rej([], []), T0).saison, null);
});

test('vuePublique : effets_par_copie limités aux 10 dernières copies, sans brut', () => {
  const evts = []; for (let i = 0; i < 14; i++) evts.push(evt('g' + i, { s: 0.5, minute: i * JOUR }));
  const v = M.vuePublique(rej(evts), T0 + 20 * JOUR * 60e3);
  eq(Object.keys(v.effets_par_copie).sort(), ['g10', 'g11', 'g12', 'g13', 'g4', 'g5', 'g6', 'g7', 'g8', 'g9']);
  v.effets_par_copie.g13.forEach(x => eq(x.brut, undefined));
  eq(v.effets_par_copie.g13[0].type, 'gain'); eq(typeof v.effets_par_copie.g13[0].affiche, 'number');
});

test('indicateurs : médiane, part d\'actifs, tiers', () => {
  const mk = (id, etu, semaine, k) => ({ id, etudiant_id: etu, rendue_a: T0 + (semaine * SEM + k) * 60e3, s: 0.5 });
  const evts = [];
  // semaine 0 (avant) : a=1, b=3, c=0 ; semaine 1 (après) : a=2, b=4, c=6
  const plan = [['a', 0, 1], ['b', 0, 3], ['a', 1, 2], ['b', 1, 4], ['c', 1, 6]];
  plan.forEach(([etu, w, n]) => { for (let k = 0; k < n; k++) evts.push(mk(etu + w + k, etu, w, k)); });
  const lanc = { a: T0 + SEM * 60e3, etudiants: ['a', 'b', 'c'], theta_depart: { a: 900, b: 1000, c: 1100 } };
  const r = M.indicateurs(evts, [{ s: 0.01, vide: true }, { s: 0.5 }, { s: 0.03 }, { s: 0.9 }], lanc);
  eq(r.semaines.map(x => x.semaine), [W0, M.semaineApres(W0)]);
  eq(r.semaines[0].mediane, 1); eq(r.semaines[1].mediane, 4);
  eq(Math.round(r.semaines[0].part_actifs * 100), 67); eq(r.semaines[1].part_actifs, 1);
  eq(r.semaines[1].par_tiers, { bas: 2, milieu: 4, haut: 6 });
  eq(r.courbe, [{ semaine: W0, total: 4 }, { semaine: M.semaineApres(W0), total: 12 }]);
  eq(r.mediane_avant, 1); eq(r.mediane_apres, 4); eq(r.variation, 3);
  eq(r.tiers, { bas: { avant: 1, apres: 2 }, milieu: { avant: 3, apres: 4 }, haut: { avant: 0, apres: 6 } });
  eq(r.part_veille_ds, null); eq(r.part_vides, 0.5);   // 1 copie vide + 1 copie à S < 0,05 sur 4
  const sansTiers = M.indicateurs(evts, [], { a: lanc.a });
  eq(sansTiers.tiers, null); eq(sansTiers.part_vides, null); eq(sansTiers.semaines[0].par_tiers, null);
  eq(M.indicateurs([], [], {}).semaines, []);
});

// ── Série de promotion côté serveur (Task 6) ──
test('suitePromo : reprise, attente (bloquée ou non), nouvel essai, série jouée', () => {
  const e = (id, o) => Object.assign({ copie_id: id, en_cours: false, s: null, vide: false, annule: false, bloquee: false }, o);
  eq(M.suitePromo([], 0.6), { action: 'nouvel_essai', essai: 1 });
  eq(M.suitePromo([e('a', { en_cours: true })], 0.6), { action: 'reprendre', copie_id: 'a' });
  eq(M.suitePromo([e('a')], 0.6), { action: 'attendre', copie_id: 'a', bloquee: false });
  eq(M.suitePromo([e('a', { bloquee: true })], 0.6), { action: 'attendre', copie_id: 'a', bloquee: true });
  eq(M.suitePromo([e('a', { s: 0.6 })], 0.6), { action: 'nouvel_essai', essai: 2 });
  eq(M.suitePromo([e('a', { s: 0.6 }), e('b', { s: 0.9 })], 0.6), { action: 'terminee', gagnee: true });
  eq(M.suitePromo([e('a', { s: 0.7 }), e('b', { s: 0.7 })], 0.75), { action: 'terminee', gagnee: false }, 'seuil relevé');
  eq(M.suitePromo([e('a', { s: 1 }), e('b', { s: 0, vide: true })], 0.6), { action: 'nouvel_essai', essai: 3 }, 'copie vide = essai non réussi (C19)');
  eq(M.suitePromo([e('a', { s: 1 }), e('b', { s: 0, vide: true }), e('c', { s: 0.2 })], 0.6), { action: 'terminee', gagnee: false });
  // Série jouée : jamais d'autre essai, même si une note arrive en retard sur un essai suivant.
  eq(M.suitePromo([e('a', { s: 1 }), e('b', { s: 1 }), e('c')], 0.6), { action: 'terminee', gagnee: true });
});

test('suitePromo : jamais de 4e copie ; un essai retiré du jeu ne compte pas', () => {
  const e = (id, o) => Object.assign({ copie_id: id, en_cours: false, s: null, vide: false, annule: false, bloquee: false }, o);
  eq(M.suitePromo([e('a', { s: 1 }), e('b', { s: 0.1 }), e('c', { s: 1, annule: true })], 0.6), { action: 'terminee', gagnee: false, incomplete: true });
  eq(M.suitePromo([e('a', { s: 1 }), e('b', { s: 1, annule: true })], 0.6), { action: 'nouvel_essai', essai: 3 });
  eq(M.suitePromo([e('a', { s: 1 }), e('b', { s: 1, annule: true }), e('c', { s: 1 })], 0.6), { action: 'terminee', gagnee: true });
});

test('exercicePromo : jamais fait d\'abord, puis le moins récent, puis le même exercice (3 fois au plus)', () => {
  const x = (id) => ({ id });
  eq(M.exercicePromo([], [], [], () => 0), null);
  eq(M.exercicePromo([x('a'), x('b'), x('c')], ['a', 'c'], [], () => 0), 'b');
  eq(M.exercicePromo([x('a'), x('b'), x('c'), x('d')], ['a'], [], () => 0.99), 'd', 'au hasard parmi les jamais faits');
  eq(M.exercicePromo([x('a'), x('b'), x('c')], ['c', 'b', 'a'], [], () => 0), 'c', 'le moins récent (ordre de l\'historique)');
  eq(M.exercicePromo([x('a'), x('b')], ['b', 'a'], ['b'], () => 0), 'a', 'un exercice de la série passe après les autres');
  eq(M.exercicePromo([x('a')], ['a'], ['a'], () => 0), 'a', 'un seul exercice : il revient');
  eq(M.exercicePromo([x('a'), x('b')], ['a', 'b'], ['a', 'b', 'a'], () => 0), 'b', 'le moins utilisé dans la série');
});

test('htmlEmbleme : chemin, alt échappé, taille', () => {
  const h = M.htmlEmbleme(24, 96, (x) => x);
  if (h.indexOf('images/devoir/emblemes/maitre.webp') === -1 || h.indexOf('alt="Maître"') === -1) throw new Error(h);
  eq(h, '<img class="dv-rang-embleme" src="images/devoir/emblemes/maitre.webp" width="96" height="96" alt="Maître">');
  eq(M.htmlEmbleme(13, 48, (x) => x.toUpperCase()).indexOf('alt="OR III"') > 0, true);
  eq(M.htmlEmbleme(13, 48, (x) => x).indexOf('or-3.webp') > 0, true);
});

// ---------- Front étudiant : widget, bandeau, promotion, objectif, couleur (js/devoir/devoirEleveRang.js) ----------
global.DevoirRang = M;
global.DevoirOutils = require('../js/devoir/devoirOutils.js');
const R = require('../js/devoir/devoirEleveRang.js');
const fs = require('fs');
const path = require('path');
const escH = global.DevoirOutils.esc;
// Texte visible d'un fragment HTML : balises retirées, entités décodées, espaces réduits.
const texteDe = (html) => String(html).replace(/<[^>]*>/g, ' ').replace(/&#39;/g, '\'').replace(/&quot;/g, '"')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const contient = (html, morceau) => { if (texteDe(html).indexOf(morceau) === -1) throw new Error('« ' + morceau + ' » absent de : ' + texteDe(html)); };
const absent = (html, morceau) => { if (texteDe(html).indexOf(morceau) !== -1) throw new Error('« ' + morceau + ' » présent dans : ' + texteDe(html)); };
const vueDe = (o) => Object.assign({
  saison: {
    chapitre: '05', embleme: M.emblemeDe(13), ps: 40, progression: 40, promo: null,
    peut_promo: { ok: false, raison: 'pas_a_la_porte', palier_vise: null }, comptes_du_jour: { jour: '2026-12-16', n: 1 }, exercices_comptes: 5
  },
  annee: null, objectif: null, palier_vise: 'or', collection: [], badges: [], quetes: [],
  serie: { longueur: 0, bonus: 1 }, raid: null, gains_non_vus: [], en_attente: 0, effets_par_copie: {}
}, o);
const saisonDe = (o) => Object.assign({}, vueDe().saison, o);

test('htmlWidget : null → "" ; saison → emblème 96 px, « Or III · 40 PS », barre aria-valuenow 40', () => {
  eq(R.htmlWidget(null, escH), '');
  eq(R.htmlWidget(undefined, escH), '');
  const h = R.htmlWidget(vueDe(), escH);
  if (h.indexOf('images/devoir/emblemes/or-3.webp') === -1 || h.indexOf('width="96"') === -1) throw new Error(h);
  contient(h, 'Or III · 40 PS');
  contient(h, 'Saison du chapitre 05');
  if (!/role="progressbar"[^>]*aria-valuenow="40"/.test(h) && !/aria-valuenow="40"[^>]*role="progressbar"/.test(h)) throw new Error('barre : ' + h);
  if (h.indexOf('aria-valuemax="100"') === -1) throw new Error('aria-valuemax');
});

test('htmlWidget : à l\'entrée sans aucun PS, format normal « Fer IV · 0 PS » (C12)', () => {
  const saisons = [{ id: 's1', chapitre: '05', etat: 'ouverte', ouverte_a: 0, periodes: [{ debut: 0, fin: null }] }];
  const vue = M.vuePublique(M.rejouer([], saisons, {}), Date.UTC(2026, 11, 16, 12));
  const h = R.htmlWidget(vue, escH);
  contient(h, 'Fer IV · 0 PS');
  absent(h, 'Pas de PS');
  if (h.indexOf('aria-valuenow="0"') === -1) throw new Error(h);
});

test('htmlWidget : promo possible → « Votre promo vous attend » + bouton « Lancer ma promo vers Platine »', () => {
  const v = vueDe({ saison: saisonDe({ embleme: M.emblemeDe(15), ps: 100, progression: 100, peut_promo: { ok: true, raison: null, palier_vise: 'platine' } }), palier_vise: 'platine' });
  const h = R.htmlWidget(v, escH);
  contient(h, 'Votre promo vous attend');
  contient(h, 'Lancer ma promo vers Platine');
  if (!/<button[^>]*class="[^"]*dv-rang-promo-lancer[^"]*"[^>]*>Lancer ma promo vers Platine<\/button>/.test(h)) throw new Error(h);
  // Pas à la porte : aucun bouton.
  absent(R.htmlWidget(vueDe(), escH), 'Lancer ma promo');
});

test('htmlWidget : promo en cours → « Promotion vers Platine : ✔ ✖ · encore 1 exercice », bouton Continuer, jamais Lancer', () => {
  const v = vueDe({ saison: saisonDe({ embleme: M.emblemeDe(15), ps: 100, progression: 100,
    promo: { palier_vise: 'platine', niveau: 4, seuil: 0.6, resultats: [true, false], essais_ouverts: 1 },
    peut_promo: { ok: false, raison: 'promo_en_cours', palier_vise: 'platine' } }) });
  const h = R.htmlWidget(v, escH);
  contient(h, 'Promotion vers Platine : ✔ ✖ · encore 1 exercice');
  contient(h, 'Continuer ma promo');
  absent(h, 'Lancer ma promo');
  // Lancée, aucun essai encore corrigé : la promo est en cours (peut_promo dit promo_en_cours).
  const h2 = R.htmlWidget(vueDe({ saison: saisonDe({ embleme: M.emblemeDe(11), ps: 100, peut_promo: { ok: false, raison: 'promo_en_cours', palier_vise: 'or' } }) }), escH);
  contient(h2, 'Promotion vers Or en cours');
  contient(h2, 'Continuer ma promo');
  // Promo manquée : attente avant de retenter.
  const h3 = R.htmlWidget(vueDe({ saison: saisonDe({ embleme: M.emblemeDe(11), ps: 75, peut_promo: { ok: false, raison: 'attente', palier_vise: 'or', restant: 2 } }) }), escH);
  contient(h3, 'Encore 2 exercices avant de retenter votre promo.');
  contient(R.htmlWidget(vueDe({ saison: saisonDe({ embleme: M.emblemeDe(11), ps: 75, peut_promo: { ok: false, raison: 'attente', palier_vise: 'or', restant: 1 } }) }), escH),
    'Encore 1 exercice avant de retenter votre promo.');
});

test('htmlWidget : pas de saison → « Pas de saison en cours » + collection + rang de l\'année, sans barre ni objectif', () => {
  const v = vueDe({ saison: null, palier_vise: null,
    collection: [{ saison_id: 's1', chapitre: '05', fermee_a: 1, embleme: M.emblemeDe(14) }, { saison_id: 's2', chapitre: '06', fermee_a: 2, embleme: M.emblemeDe(9) }] });
  const h = R.htmlWidget(v, escH);
  contient(h, 'Pas de saison en cours');
  contient(h, 'Ma collection (2)');
  contient(h, 'Or II · Chapitre 05');
  contient(h, 'Argent III · Chapitre 06');
  contient(h, 'Rang de l\'année : après votre premier chapitre');
  if (h.indexOf('progressbar') !== -1) throw new Error('barre sans saison');
  absent(h, 'Objectif');
  absent(h, 'Lancer ma promo');
});

test('htmlWidget : rang de l\'année (emblème 40 px) ; objectif par défaut = division suivante ; « Changer »', () => {
  const h = R.htmlWidget(vueDe({ annee: { embleme: M.emblemeDe(14), chapitres_comptes: 2 } }), escH);
  contient(h, 'Rang de l\'année : Or II');
  if (!/or-2\.webp" width="40"/.test(h)) throw new Error(h);
  contient(h, 'Objectif : Or II');
  if (h.indexOf('dv-rang-changer') === -1) throw new Error('bouton Changer');
  contient(R.htmlWidget(vueDe({ objectif: { embleme: M.emblemeDe(16) }, palier_vise: 'platine' }), escH), 'Objectif : Platine IV');
  // Objectif atteint : on propose d'en choisir un autre.
  contient(R.htmlWidget(vueDe({ objectif: { embleme: M.emblemeDe(13) } }), escH), 'Objectif atteint : choisissez un nouvel objectif.');
  // Maître : plus de division au-dessus, pas d'objectif.
  absent(R.htmlWidget(vueDe({ saison: saisonDe({ embleme: M.emblemeDe(24), ps: 340, progression: 100 }) }), escH), 'Objectif');
  contient(R.htmlWidget(vueDe({ saison: saisonDe({ embleme: M.emblemeDe(24), ps: 340, progression: 100 }) }), escH), 'Maître · 340 PS');
});

test('htmlChoixObjectif : les divisions au-dessus du rang actuel, de la suivante à Maître', () => {
  const h = R.htmlChoixObjectif(vueDe(), escH);
  const index = (h.match(/data-index="(\d+)"/g) || []).map((x) => Number(x.replace(/\D/g, '')));
  eq(index, [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24]);
  contient(h, 'Or II');
  contient(h, 'Maître');
  eq(R.htmlChoixObjectif(vueDe({ saison: null }), escH), '');
});

test('htmlWidget : texte échappé (nom de chapitre hostile, message de gain, collection)', () => {
  const hostile = '<img src=x onerror=alert(1)>';
  const v = vueDe({
    saison: saisonDe({ chapitre: hostile }),
    collection: [{ saison_id: 's1', chapitre: hostile, fermee_a: 1, embleme: M.emblemeDe(2) }],
    gains_non_vus: [{ copie_id: 'c1', gain_affiche: 85, message: '<b>x</b>', a: 1 }],
    quetes: [{ id: 'perso', libelle: '<script>q</script>', cible: 2, fait: 1, achevee: false }],
    badges: [{ id: 'regulier', libelle: '<i>B</i>', obtenu_a: 1 }]
  });
  const h = R.htmlWidget(v, escH);
  ['<img src=x', '<b>x</b>', '<script>', '<i>B</i>'].forEach((m) => { if (h.indexOf(m) !== -1) throw new Error('non échappé : ' + m); });
  if (h.indexOf('&lt;img src=x onerror=alert(1)&gt;') === -1) throw new Error('chapitre non affiché échappé');
});

test('htmlWidget : gains non vus, quêtes, série et raid de la classe (sans nom)', () => {
  const v = vueDe({
    gains_non_vus: [{ copie_id: 'c2', gain_affiche: 85, message: 'Belle copie', a: 2 }],
    quetes: [{ id: 'commune', libelle: 'Rendez 3 exercices cette semaine', cible: 3, fait: 1, achevee: false },
      { id: 'perso', libelle: 'Rendez 2 exercices du chapitre 04', cible: 2, fait: 2, achevee: true }],
    serie: { longueur: 4, bonus: 1.1 }, raid: { objectif: 45, fait: 12, reussi: false },
    badges: [{ id: 'regulier', libelle: 'Régulier', obtenu_a: 1 }]
  });
  const h = R.htmlWidget(v, escH);
  contient(h, '+85 PS · Belle copie');
  contient(h, 'Rendez 3 exercices cette semaine : 1/3');
  contient(h, 'Rendez 2 exercices du chapitre 04 : 2/2');
  contient(h, 'Série : 4 semaines actives · gains ×1,1');
  contient(h, 'Raid de la classe : 12/45 exercices cette semaine');
  contient(h, 'Régulier');
});

test('htmlBandeau : attente / tard / gain avec division et promo (textes exacts, au « vous »)', () => {
  const a = R.htmlBandeau({ phase: 'attente' }, escH);
  contient(a, 'Vos PS arrivent dès que votre copie est corrigée…');
  if (a.indexOf('role="status"') === -1) throw new Error('role status');
  contient(R.htmlBandeau({ phase: 'tard' }, escH), 'Vos PS seront ajoutés dès la correction.');
  const g = R.htmlBandeau({ phase: 'gain', effets: [
    { type: 'gain', affiche: 85, message: 'Belle copie' },
    { type: 'division', index: 14, libelle: 'Or II' },
    { type: 'porte', palier_vise: 'platine' },
    { type: 'objectif_atteint', index: 14 },
    { type: 'quete', id: 'commune', gain_affiche: 60 }
  ] }, escH);
  contient(g, '+85 PS · Belle copie');
  contient(g, 'Nouvelle division : Or II');
  if (g.indexOf('or-2.webp') === -1) throw new Error('emblème de la division');
  contient(g, 'Votre promo vous attend');
  contient(g, 'Objectif atteint : Or II');
  contient(g, 'Quête de la semaine accomplie : +60 PS');
  contient(R.htmlBandeau({ phase: 'gain', effets: [{ type: 'palier', palier: 'or', index: 12, libelle: 'Or IV' }] }, escH), 'Nouveau palier : Or IV');
  contient(R.htmlBandeau({ phase: 'gain', effets: [{ type: 'promo_gagnee', palier_vise: 'platine', index: 16, libelle: 'Platine IV' }] }, escH), 'Promotion gagnée : Platine IV');
  contient(R.htmlBandeau({ phase: 'gain', effets: [{ type: 'promo_manquee', palier_vise: 'platine' }] }, escH), 'Pas cette fois : encore deux exercices et vous retentez.');
  contient(R.htmlBandeau({ phase: 'gain', effets: [] }, escH), 'Votre copie est corrigée');
  // Le message vient du serveur : échappé.
  if (R.htmlBandeau({ phase: 'gain', effets: [{ type: 'gain', affiche: 5, message: '<b>m</b>' }] }, escH).indexOf('<b>m</b>') !== -1) throw new Error('non échappé');
  eq(R.htmlBandeau(null, escH), '');
});

test('textes : confirmation au niveau du moteur (Or et Platine au niveau 4), libellé d\'un exercice de promo', () => {
  eq(R.texteConfirmation('platine'), '3 exercices de niveau 4 au maximum, 2 réussites pour passer. Vous pouvez faire une pause entre deux exercices.');
  eq(R.texteConfirmation('or'), '3 exercices de niveau ' + M.PORTES.or + ' au maximum, 2 réussites pour passer. Vous pouvez faire une pause entre deux exercices.');
  eq(R.texteConfirmation('maitre').indexOf('niveau 5') > 0, true);
  eq(R.libellePromo({ palier_vise: 'platine', essai: 2 }), 'Promotion vers Platine · essai 2/3');
  eq(R.libellePromo({ palier_vise: 'or', essai: 1 }), 'Promotion vers Or · essai 1/3');
  eq(R.libellePromo(null), '');
  eq(R.TEXTES.promo_attend, 'Votre promo vous attend');
  eq(R.TEXTES.pas_de_saison, 'Pas de saison en cours');
  eq(R.TEXTES.annee_absente, 'Rang de l\'année : après votre premier chapitre');
  eq(R.TEXTES.attente, 'Vos PS arrivent dès que votre copie est corrigée…');
  eq(R.TEXTES.tard, 'Vos PS seront ajoutés dès la correction.');
  eq(R.TEXTES.promo_manquee, 'Pas cette fois : encore deux exercices et vous retentez.');
});

test('textes : tout au « vous », jamais « tu », jamais punitif', () => {
  const v1 = vueDe({ annee: null, gains_non_vus: [{ copie_id: 'c', gain_affiche: 5, message: 'Belle copie', a: 1 }],
    quetes: [{ id: 'commune', libelle: 'Rendez 3 exercices cette semaine', cible: 3, fait: 0, achevee: false }], serie: { longueur: 2, bonus: 1 }, raid: { objectif: 3, fait: 3, reussi: true } });
  const v2 = vueDe({ saison: null, collection: [{ saison_id: 's', chapitre: '01', fermee_a: 1, embleme: M.emblemeDe(1) }] });
  const v3 = vueDe({ saison: saisonDe({ embleme: M.emblemeDe(15), ps: 100, peut_promo: { ok: true, raison: null, palier_vise: 'platine' } }) });
  const v4 = vueDe({ saison: saisonDe({ promo: { palier_vise: 'or', niveau: 4, seuil: 0.6, resultats: [false], essais_ouverts: 2 }, peut_promo: { ok: false, raison: 'promo_en_cours', palier_vise: 'or' } }) });
  const v5 = vueDe({ saison: saisonDe({ peut_promo: { ok: false, raison: 'attente', palier_vise: 'or', restant: 2 } }), objectif: { embleme: M.emblemeDe(13) } });
  const tout = [R.htmlWidget(v1, escH), R.htmlWidget(v2, escH), R.htmlWidget(v3, escH), R.htmlWidget(v4, escH), R.htmlWidget(v5, escH), R.htmlChoixObjectif(v1, escH),
    R.htmlBandeau({ phase: 'attente' }, escH), R.htmlBandeau({ phase: 'tard' }, escH),
    R.htmlBandeau({ phase: 'gain', effets: ['gain', 'division', 'palier', 'porte', 'promo_gagnee', 'promo_manquee', 'objectif_atteint', 'quete'].map((t) =>
      ({ type: t, affiche: 10, message: 'Belle copie', index: 14, libelle: 'Or II', palier: 'or', palier_vise: 'or', gain_affiche: 60 })) }, escH),
    R.htmlConfirmation('or', escH), R.texteConfirmation('or')].concat(Object.keys(R.TEXTES).map((k) => R.TEXTES[k])).map(texteDe).join(' \n ');
  const tutoiement = /(^|[^a-zà-ÿ'])(tu|toi|ton|ta|tes|te|t'|t’)(?=$|[^a-zà-ÿ])/i;
  const m = tutoiement.exec(tout);
  if (m) throw new Error('tutoiement : « ' + m[0] + ' » dans ' + tout.slice(Math.max(0, m.index - 40), m.index + 40));
  ['Faux', 'Erreur', 'Échec', 'échec'].forEach((mot) => { if (tout.indexOf(mot) !== -1) throw new Error('punitif : ' + mot); });
});

test('htmlConfirmation : texte de confirmation, boutons Lancer et Pas maintenant', () => {
  const h = R.htmlConfirmation('platine', escH);
  contient(h, R.texteConfirmation('platine'));
  if (h.indexOf('dv-rang-promo-confirmer') === -1 || h.indexOf('dv-rang-promo-annuler') === -1) throw new Error(h);
  if (h.indexOf('role="dialog"') === -1) throw new Error('dialog');
});

test('sessionDe : séance d\'entraînement ouverte d\'abord, sinon la première, sinon null', () => {
  eq(R.sessionDe([{ session_id: 'a', statut: 'fermee' }, { session_id: 'b', statut: 'ouverte' }]), 'b');
  eq(R.sessionDe([{ session_id: 'a', statut: 'fermee' }]), 'a');
  eq(R.sessionDe([]), null);
  eq(R.sessionDe(null), null);
});

// Faux document (Node) : body.dataset comme dans le navigateur.
function fauxDocument() { return { body: { dataset: {} } }; }

test('poserCouleur : palier connu posé sur body (data-palier-vise), inconnu ou null → retiré', () => {
  global.document = fauxDocument();
  R.poserCouleur('or');
  eq(global.document.body.dataset.palierVise, 'or');
  R.poserCouleur('maitre');
  eq(global.document.body.dataset.palierVise, 'maitre');
  R.poserCouleur('"><script>');
  eq('palierVise' in global.document.body.dataset, false);
  R.poserCouleur('platine'); R.poserCouleur(null);
  eq('palierVise' in global.document.body.dataset, false);
  eq(R.palierVise(null), null);
  eq(R.palierVise(vueDe({ palier_vise: 'platine' })), 'platine');
  delete global.document;
});

test('oublier (poste partagé, C22) : couleur retirée, T._rang = null, suivi arrêté', () => {
  global.document = fauxDocument();
  global.DevoirEleveTd = { _rang: vueDe() };
  R.poserCouleur('or');
  let annule = 0;
  const planifier = R._planifier, annuler = R._annuler;
  R._planifier = () => 42; R._annuler = (id) => { if (id === 42) annule++; };
  R._minuteur = 42;
  R.oublier();
  eq('palierVise' in global.document.body.dataset, false);
  eq(global.DevoirEleveTd._rang, null);
  eq(annule, 1);
  eq(R._minuteur, null);
  R._planifier = planifier; R._annuler = annuler;
  delete global.document; delete global.DevoirEleveTd;
});

test('classe éteinte (rang null) : rien de visible, couleur retirée', () => {
  global.document = fauxDocument();
  global.document.body.dataset.palierVise = 'or';
  eq(R.htmlWidget(null, escH), '');
  R.poserCouleur(R.palierVise(null));
  eq('palierVise' in global.document.body.dataset, false);
  delete global.document;
});

let ORIGINAUX = null;
// suivreGain : getMyRank toutes les 10 s, 3 min au plus ; horloge et minuteur simulés.
function bancSuivi(reponses) {
  const etat = { appels: [], minuteurs: [], maintenant: 1000000, annules: 0 };
  ORIGINAUX = { _maintenant: R._maintenant, _planifier: R._planifier, _annuler: R._annuler };
  R._maintenant = () => etat.maintenant;
  R._planifier = (fn, ms) => { etat.minuteurs.push({ fn, ms }); return etat.minuteurs.length; };
  R._annuler = (id) => { if (id) etat.annules++; };
  global.DevoirFirebase = { appeler: (nom, d) => { etat.appels.push({ nom, d }); const r = reponses(etat.appels.length, d); return r instanceof Error ? Promise.reject(r) : Promise.resolve(r); } };
  global.DevoirEleveTd = { _rang: null };
  global.document = fauxDocument();
  etat.zone = { innerHTML: '', isConnected: true };
  // Avance d'un tour : exécute le dernier minuteur posé (après 10 s).
  etat.tour = async () => { const m = etat.minuteurs.shift(); if (!m) return false; etat.maintenant += m.ms; m.fn(); await new Promise((r) => setImmediate(r)); return true; };
  return etat;
}
function finBanc() {
  R.arreter();
  Object.assign(R, ORIGINAUX);
  delete global.DevoirFirebase; delete global.DevoirEleveTd; delete global.document;
}
const flush = () => new Promise((r) => setImmediate(r));

const testsAsync = [];
function testAsync(nom, fn) { testsAsync.push([nom, fn]); }

testAsync('suivreGain : attente, puis gain dès que effets_par_copie[copie] arrive ; arrêt, vus marqués, couleur', async () => {
  const sans = { rang: vueDe() };
  const avec = { rang: vueDe({ palier_vise: 'platine', effets_par_copie: { c9: [{ type: 'gain', affiche: 85, message: 'Belle copie' }] } }) };
  const b = bancSuivi((n) => (n <= 2 ? sans : avec));
  try {
    R.suivreGain('c9', { session_id: 's-promo', etudiant_id: 'e1' }, b.zone);
    contient(b.zone.innerHTML, 'Vos PS arrivent dès que votre copie est corrigée…');
    await flush();
    eq(b.appels.length, 1);
    // I2 : suivi en mode léger (état stocké seulement, sans relire la classe).
    eq(b.appels[0], { nom: 'getMyRank', d: { session_id: 's-promo', etudiant_id: 'e1', leger: true } });
    eq(b.minuteurs.length, 1); eq(b.minuteurs[0].ms, 10000);
    await b.tour();               // 2e appel, toujours rien
    contient(b.zone.innerHTML, 'Vos PS arrivent');
    await b.tour();               // 3e appel : les effets sont là
    await flush();
    contient(b.zone.innerHTML, '+85 PS · Belle copie');
    eq(b.minuteurs.length, 0, 'plus aucun minuteur');
    eq(global.DevoirEleveTd._rang.palier_vise, 'platine');
    eq(global.document.body.dataset.palierVise, 'platine');
    const vus = b.appels.filter((x) => x.d.marquer_vus === true);
    eq(vus.length, 1, 'gain vu marqué une fois');
    eq(vus[0].d.leger, undefined, 'marquer_vus : vue complète');
  } finally { finBanc(); }
});

testAsync('suivreGain (I3) : copie traitée sans effet (vide, hors saison) → « Votre copie est corrigée : votre rang est à jour. » dès le premier tour', async () => {
  const b = bancSuivi(() => ({ rang: vueDe({ effets_par_copie: { c5: [] } }) }));
  try {
    R.suivreGain('c5', { session_id: 's', etudiant_id: 'e' }, b.zone);
    await flush(); await flush();
    contient(b.zone.innerHTML, 'Votre copie est corrigée : votre rang est à jour.');
    absent(b.zone.innerHTML, 'Vos PS seront ajoutés');
    eq(b.minuteurs.length, 0, 'plus de suivi');
    eq(b.appels.filter((x) => x.d.leger === true).length, 1, 'un seul appel de suivi');
  } finally { finBanc(); }
});

// Appels en attente contrôlés par le test (réponse tardive sur un poste partagé).
function bancDiffere() {
  const etat = { appels: [] };
  global.DevoirFirebase = { appeler: (nom, d) => new Promise((ok, ko) => { etat.appels.push({ nom, d, ok, ko }); }) };
  global.DevoirEleveTd = { _rang: null };
  global.document = fauxDocument();
  return etat;
}
function finDiffere() { R.arreter(); delete global.DevoirFirebase; delete global.DevoirEleveTd; delete global.document; delete global.DevoirEleve; }

testAsync('poste partagé (I4) : une réponse de charger() arrivée après oublier() ne pose ni la vue ni la couleur', async () => {
  const b = bancDiffere();
  try {
    const p = R.charger({ session_id: 's', etudiant_id: 'e-ancien' });
    eq(b.appels.length, 1);
    R.oublier();                                   // « Ce n'est pas mon nom »
    b.appels[0].ok({ rang: vueDe({ palier_vise: 'platine' }) });
    eq(await p, null, 'réponse périmée ignorée');
    eq(global.DevoirEleveTd._rang, null);
    eq('palierVise' in global.document.body.dataset, false);
    // sans oubli, la réponse est prise
    const q = R.charger({ session_id: 's', etudiant_id: 'e' });
    b.appels[1].ok({ rang: vueDe({ palier_vise: 'or' }) });
    eq((await q).palier_vise, 'or');
    eq(global.document.body.dataset.palierVise, 'or');
  } finally { finDiffere(); }
});

testAsync('poste partagé (I4) : marquer_vus du suivi, répondu après oublier(), n\'écrase pas la vue de l\'étudiant suivant', async () => {
  const b = bancDiffere();
  try {
    const zone = { innerHTML: '', isConnected: true };
    R.suivreGain('c9', { session_id: 's', etudiant_id: 'e-ancien' }, zone);
    b.appels[0].ok({ rang: vueDe({ effets_par_copie: { c9: [{ type: 'gain', affiche: 85, message: 'Belle copie' }] } }) });
    await flush(); await flush();
    const vus = b.appels.filter((x) => x.d.marquer_vus === true);
    eq(vus.length, 1);
    R.oublier();
    const suivant = vueDe({ palier_vise: 'bronze' });
    global.DevoirEleveTd._rang = suivant;          // l'étudiant suivant est entré
    vus[0].ok({ rang: vueDe({ palier_vise: 'platine' }) });
    await flush(); await flush();
    eq(global.DevoirEleveTd._rang, suivant, 'vue de l\'étudiant suivant intacte');
  } finally { finDiffere(); }
});

testAsync('poste partagé (I4) : marquer_vus de brancher(), répondu après oublier(), n\'écrase pas la vue de l\'étudiant suivant', async () => {
  const b = bancDiffere();
  try {
    global.DevoirEleve = { _esc: escH };
    const statut = { textContent: '' };
    const widget = { querySelector: (sel) => (sel === '.dv-rang-statut' ? statut : null) };
    const racine = { querySelector: (sel) => (sel === '.dv-rang-widget' ? widget : null) };
    global.DevoirEleveTd._rang = vueDe({ gains_non_vus: [{ copie_id: 'c1', gain_affiche: 30, message: 'Belle copie', a: 1 }] });
    R.brancher(racine, { session_id: 's', etudiant_id: 'e-ancien' });
    eq(b.appels.length, 1); eq(b.appels[0].d.marquer_vus, true);
    R.oublier();
    const suivant = vueDe({ palier_vise: 'bronze' });
    global.DevoirEleveTd._rang = suivant;
    b.appels[0].ok({ rang: vueDe({ palier_vise: 'platine' }) });
    await flush(); await flush();
    eq(global.DevoirEleveTd._rang, suivant);
  } finally { finDiffere(); }
});

// Zone de statut du widget : classes et texte observés.
function fauxStatut() {
  const classes = new Set();
  return { textContent: '', classes, classList: { add: (c) => classes.add(c), remove: (c) => classes.delete(c), contains: (c) => classes.has(c) } };
}

testAsync('refus de startPromotion et de setRankGoal (I5) : message du serveur en style neutre, jamais en rouge', async () => {
  const b = bancDiffere();
  try {
    global.DevoirEleve = { _esc: escH, _caler: () => {}, _messageErreur: (err) => err.message };
    const statut = fauxStatut();
    const bouton = { disabled: false };
    R._lancerPromo({ session_id: 's', etudiant_id: 'e' }, bouton, statut);
    eq(statut.textContent, R.TEXTES.lancement);
    b.appels[0].ko(Object.assign(new Error('Encore 2 exercices avant de retenter votre promotion.'), { code: 'functions/failed-precondition' }));
    await flush(); await flush();
    eq(statut.textContent, 'Encore 2 exercices avant de retenter votre promotion.');
    eq(Array.from(statut.classes), [], 'aucune classe d\'alerte');
    eq(bouton.disabled, false);
    const statut2 = fauxStatut();
    R._choisirObjectif(9, { session_id: 's', etudiant_id: 'e' }, {}, { disabled: false }, statut2);
    b.appels[1].ko(Object.assign(new Error('Choisissez un rang au-dessus du vôtre.'), { code: 'functions/invalid-argument' }));
    await flush(); await flush();
    eq(statut2.textContent, 'Choisissez un rang au-dessus du vôtre.');
    eq(Array.from(statut2.classes), []);
  } finally { finDiffere(); }
  const source = fs.readFileSync(path.join(__dirname, '..', 'js', 'devoir', 'devoirEleveRang.js'), 'utf8');
  if (/dv-rang-statut--alerte/.test(source) || /dv-rang-statut--alerte/.test(CSS)) throw new Error('style d\'alerte encore présent');
});

testAsync('suivreGain : au-delà de 3 min sans effet → « Vos PS seront ajoutés dès la correction. », plus de minuteur', async () => {
  const b = bancSuivi(() => ({ rang: vueDe() }));
  try {
    R.suivreGain('c1', { session_id: 's', etudiant_id: 'e' }, b.zone);
    await flush();
    let tours = 0;
    while (await b.tour()) { tours++; await flush(); if (tours > 40) throw new Error('jamais arrêté'); }
    contient(b.zone.innerHTML, 'Vos PS seront ajoutés dès la correction.');
    eq(b.appels.length <= 19 && b.appels.length >= 18, true, 'appels : ' + b.appels.length);
    eq(b.minuteurs.length, 0);
  } finally { finBanc(); }
});

testAsync('suivreGain : la page change (zone retirée ou arreter) → plus aucun appel ni minuteur', async () => {
  const b = bancSuivi(() => ({ rang: vueDe() }));
  try {
    R.suivreGain('c1', { session_id: 's', etudiant_id: 'e' }, b.zone);
    await flush();
    b.zone.isConnected = false;
    await b.tour();
    await flush();
    eq(b.appels.length, 1, 'aucun appel après le départ de la page');
    eq(b.minuteurs.length, 0);
    // arreter() annule le minuteur posé.
    b.zone.isConnected = true;
    R.suivreGain('c2', { session_id: 's', etudiant_id: 'e' }, b.zone);
    await flush();
    eq(b.minuteurs.length, 1);
    const annulesAvant = b.annules;
    R.arreter();
    eq(b.annules, annulesAvant + 1);
    const appelsAvant = b.appels.length;
    await b.tour(); await flush();         // un minuteur qui partirait quand même ne fait rien
    eq(b.appels.length, appelsAvant);
  } finally { finBanc(); }
});

testAsync('suivreGain : rangs éteints entre-temps (refus du serveur) → bandeau retiré, couleur retirée, arrêt', async () => {
  const refus = Object.assign(new Error('Rangs fermés'), { code: 'functions/failed-precondition' });
  const b = bancSuivi(() => refus);
  try {
    global.document.body.dataset.palierVise = 'or';
    global.DevoirEleveTd._rang = vueDe();
    R.suivreGain('c1', { session_id: 's', etudiant_id: 'e' }, b.zone);
    await flush(); await flush();
    eq(b.zone.innerHTML, '');
    eq(b.minuteurs.length, 0);
    eq('palierVise' in global.document.body.dataset, false);
    eq(global.DevoirEleveTd._rang, null);
  } finally { finBanc(); }
});

// Couleurs de palier lues dans css/styles.css : contraste AA (≥ 4,5) en clair et en sombre.
const CSS = fs.readFileSync(path.join(__dirname, '..', 'css', 'styles.css'), 'utf8');
function variablesDe(selecteurRe) {
  const vars = {};
  let m;
  const re = new RegExp(selecteurRe.source + '\\s*\\{([^}]*)\\}', 'g');
  while ((m = re.exec(CSS))) {
    m[1].replace(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi, (_, k, v) => { vars[k] = v.trim(); });
  }
  return vars;
}
function luminance(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(h)) throw new Error('couleur non hexadécimale : ' + hex);
  return [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)))
    .reduce((a, c, i) => a + c * [0.2126, 0.7152, 0.0722][i], 0);
}
function contraste(a, b) { const x = luminance(a), y = luminance(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
const PALIERS_COULEUR = ['fer', 'bronze', 'argent', 'or', 'platine', 'diamant', 'maitre'];

test('couleurs de palier : contraste ≥ 4,5 sur --bg-card (et --bg) et avec leur --palier-*-texte, clair et sombre', () => {
  const clair = variablesDe(/:root/);
  const sombre = Object.assign({}, clair, variablesDe(/\[data-theme="dark"\]/));
  [['clair', clair], ['sombre', sombre]].forEach(([nom, v]) => {
    PALIERS_COULEUR.forEach((p) => {
      const accent = v['--palier-' + p], texte = v['--palier-' + p + '-texte'];
      if (!accent || !texte) throw new Error(nom + ' : --palier-' + p + ' ou son -texte manquant');
      [['--bg-card', v['--bg-card']], ['--bg', v['--bg']], ['--palier-' + p + '-texte', texte]].forEach(([fond, valeur]) => {
        const c = contraste(accent, valeur);
        if (c < 4.5) throw new Error(nom + ' : --palier-' + p + ' (' + accent + ') sur ' + fond + ' (' + valeur + ') = ' + c.toFixed(2));
      });
    });
  });
  // Les variables de palier sont bien redéfinies en sombre (pas seulement héritées du clair).
  const dark = variablesDe(/\[data-theme="dark"\]/);
  PALIERS_COULEUR.forEach((p) => { if (!dark['--palier-' + p] || !dark['--palier-' + p + '-texte']) throw new Error('sombre : --palier-' + p); });
});

test('couleur du palier visé : une règle .de-page[data-palier-vise] par palier, --primary ET --on-primary', () => {
  PALIERS_COULEUR.forEach((p) => {
    const re = new RegExp('\\.de-page\\[data-palier-vise="' + p + '"\\]\\s*\\{([^}]*)\\}');
    const m = re.exec(CSS);
    if (!m) throw new Error('règle absente : ' + p);
    if (!new RegExp('--primary\\s*:\\s*var\\(--palier-' + p + '\\)').test(m[1])) throw new Error(p + ' : --primary');
    if (!new RegExp('--on-primary\\s*:\\s*var\\(--palier-' + p + '-texte\\)').test(m[1])) throw new Error(p + ' : --on-primary');
  });
  // Le body de devoir.html porte bien .de-page : c'est lui qui reçoit data-palier-vise.
  const html = fs.readFileSync(path.join(__dirname, '..', 'devoir.html'), 'utf8');
  if (!/<body[^>]*class="[^"]*\bde-page\b/.test(html)) throw new Error('body.de-page absent de devoir.html');
});

test('devoir.html : devoirRang.js puis devoirEleveRang.js, après devoirEleveEntrainement.js ; index.html ne charge pas le widget', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'devoir.html'), 'utf8');
  const pos = (f) => html.indexOf('js/devoir/' + f + '?v=');
  const ent = pos('devoirEleveEntrainement.js'), moteur = pos('devoirRang.js'), widget = pos('devoirEleveRang.js');
  if (ent === -1 || moteur === -1 || widget === -1) throw new Error('balises absentes');
  if (!(moteur < widget && ent < widget)) throw new Error('ordre des balises');
  const v = (f) => (new RegExp('js/devoir/' + f.replace('.', '\\.') + '\\?v=(\\d+)').exec(html) || [])[1];
  eq(v('devoirRang.js'), v('devoirEleveEntrainement.js'));
  eq(v('devoirEleveRang.js'), v('devoirEleveEntrainement.js'));
  const index = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  if (index.indexOf('devoirEleveRang.js') !== -1) throw new Error('index.html charge le widget étudiant');
});

// ── Onglet « Rangs » de l'enseignant (Task 8, js/devoir/devoirRangAdmin.js) ─────────────────
// Formats FIGÉS consommés par l'onglet : rankAdmin « liste » (functions/src/rang.ts) et
// rankAdmin « indicateurs » (DevoirRang.indicateurs). Un changement de format côté serveur doit
// casser ces fixtures.
const RA = require('../js/devoir/devoirRangAdmin.js');
// Originaux : certains tests remplacent recharger et _redessiner par des bouchons.
const RA_ORIG = { recharger: RA.recharger, _redessiner: RA._redessiner };
const H = 3600000, J = 86400000;
const T_ALLUME = Date.UTC(2026, 10, 30, 8);          // lundi 30 novembre 2026, 9 h à Paris
const S1_DEBUT = T_ALLUME + 7 * J;                    // saison du chapitre 05, ouverte une semaine après
const MAINTENANT = Date.UTC(2026, 11, 16, 12);        // mercredi 16 décembre 2026
const REG_S1 = { exercices_attendus: 12, plafond_jour: 4, attente_apres_promo: 2, seuil_promo: 0.6, seuil_repli: 0.75, coef_gain: 1.5, raid_par_etudiant: 3 };
const LISTE = {
  actif: true,
  allume_a: T_ALLUME,
  premier_allumage: T_ALLUME,
  etats: [
    {
      nom: 'Ana <b>A.</b>', classe_id: 'c1', etudiant_id: 'e1',
      saison: { saison_id: 'S1', chapitre: '05', index: 13, ps: 40, promo: null, attente: 0, comptes_du_jour: { jour: '2026-12-16', n: 2 }, exercices_comptes: 7, palier_vise: 'platine' },
      emblemes: [{ saison_id: 'S0', chapitre: '04', index: 9, fermee_a: T_ALLUME + 6 * J }],
      objectif: 16,
      theta: { global: 1043.6, n: 12, chapitres: { ch05: { t: 1102.4, n: 7 }, ch04: { t: 990.2, n: 5 } } },
      derniers_gains: [{ copie_id: 'k2', gain_affiche: 80, message: 'Belle copie', a: S1_DEBUT + 2 * H, vu: true }],
      effets_par_copie: {
        k1: [{ type: 'gain', brut: 120.4, affiche: 120, message: 'Belle copie' }],
        k2: [{ type: 'gain', brut: 80, affiche: 80, message: 'Belle copie' }, { type: 'division', index: 13, libelle: 'Or III' }],
        kold: [{ type: 'gain', brut: 300, affiche: 300, message: 'Excellente copie' }]
      },
      effets_ordre: ['kold', 'k1', 'k2'],
      promo_en_cours: null, promo_lancee: null,
      series: { comptes: {}, dernieres: {}, pauses: [], semaine: '2026-W51', longueur: 3, bonus: 1.1 },
      quetes_semaine: {}, theta_semaines: {},
      badges: [{ id: 'regulier', libelle: 'Régulier', obtenu_a: S1_DEBUT }],
      classe: { taille: 2, comptes_semaine: {} }
    },
    {
      nom: 'Ali B.', classe_id: 'c1', etudiant_id: 'e2',
      saison: { saison_id: 'S1', chapitre: '05', index: 11, ps: 100, promo: { palier_vise: 'or', niveau: 4, seuil: 0.6, resultats: [true, false] }, attente: 0, comptes_du_jour: { jour: '2026-12-15', n: 4 }, exercices_comptes: 9, palier_vise: 'or' },
      emblemes: [],
      objectif: null,
      theta: { global: 987.5, n: 9, chapitres: { ch05: { t: 960.2, n: 9 } } },
      derniers_gains: [],
      effets_par_copie: { k3: [{ type: 'gain', brut: 100, affiche: 100, message: 'Belle copie' }], kp: [] },
      effets_ordre: ['k3', 'kp'],
      promo_en_cours: { saison_id: 'S1', palier_vise: 'or', niveau: 4, seuil: 0.6, resultats: [true, false], essais_ouverts: 1 },
      promo_lancee: null,
      series: { comptes: {}, dernieres: {}, pauses: [], semaine: '2026-W51', longueur: 0, bonus: 1 },
      quetes_semaine: {}, theta_semaines: {}, badges: [], classe: { taille: 2, comptes_semaine: {} }
    }
  ],
  saisons: [
    { id: 'S1', classe_id: 'c1', chapitre: '05', etat: 'ouverte', periodes: [{ debut: S1_DEBUT, fin: null }], reglages: REG_S1, ouverte_a: S1_DEBUT, fermee_a: null, bilan: null },
    { id: 'S0', classe_id: 'c1', chapitre: '04', etat: 'fermee', periodes: [{ debut: T_ALLUME, fin: T_ALLUME + 6 * J }],
      reglages: Object.assign({}, REG_S1, { coef_gain: 1 }), ouverte_a: T_ALLUME, fermee_a: T_ALLUME + 6 * J,
      bilan: { repartition: { 'argent-3': 1, 'or-4': 2 }, effectif: 3, fermee_a: T_ALLUME + 6 * J } }
  ],
  cases: [{ id: 'ch05_2', b: 1003.2, n: 4 }],
  raid: { semaine: '2026-W51', objectif: 6, fait: 4, reussi: false },
  pauses: [{ debut: Date.UTC(2026, 11, 19, 11), fin: Date.UTC(2027, 0, 3, 11) }],
  // Événements légers (ajout Task 8) : de quoi rattacher un gain à la saison ouverte, jamais θ ni b.
  evenements: [
    { id: 'kold', etudiant_id: 'e1', chapitre: '04', rendue_a: T_ALLUME + 2 * J, promo: false, annule: false, vide: false },
    { id: 'k1', etudiant_id: 'e1', chapitre: '05', rendue_a: S1_DEBUT + H, promo: false, annule: false, vide: false },
    { id: 'k2', etudiant_id: 'e1', chapitre: '05', rendue_a: S1_DEBUT + 2 * H, promo: false, annule: false, vide: false },
    { id: 'k3', etudiant_id: 'e2', chapitre: '05', rendue_a: S1_DEBUT + 3 * H, promo: false, annule: false, vide: false },
    { id: 'kp', etudiant_id: 'e2', chapitre: '05', rendue_a: S1_DEBUT + 4 * H, promo: true, annule: false, vide: false },
    { id: 'kx', etudiant_id: 'e2', chapitre: '05', rendue_a: S1_DEBUT + 5 * H, promo: false, annule: true, vide: false }
  ]
};
const ETUDIANTS = [{ id: 'e1', nom: 'Ana <b>A.</b>' }, { id: 'e2', nom: 'Ali B.' }, { id: 'e3', nom: 'Zoé C.' }];
// rankAdmin « evenements » (format brut d'un événement, dates en ms).
const EVTS_E1 = [
  { id: 'kold', classe_id: 'c1', etudiant_id: 'e1', session_id: 's0', copie_id: 'kold', exercice_id: 'x0', chapitre: '04', difficulte: 2, case_id: 'ch04_2', b_au_moment: 1000, s: 0.9, source: 'finale', vide: false, promo: null, annule: false, rendue_a: T_ALLUME + 2 * J, maj_a: T_ALLUME + 2 * J },
  { id: 'k1', classe_id: 'c1', etudiant_id: 'e1', session_id: 's1', copie_id: 'k1', exercice_id: 'x1', chapitre: '05', difficulte: 2, case_id: 'ch05_2', b_au_moment: 1003.2, s: 0.72, source: 'estimee', vide: false, promo: null, annule: false, rendue_a: S1_DEBUT + H, maj_a: S1_DEBUT + H },
  { id: 'k2', classe_id: 'c1', etudiant_id: 'e1', session_id: 's1', copie_id: 'k2', exercice_id: 'x2', chapitre: '05', difficulte: 3, case_id: 'ch05_3', b_au_moment: 1100, s: 0.6, source: 'finale', vide: false, promo: null, annule: true, rendue_a: S1_DEBUT + 2 * H, maj_a: S1_DEBUT + 2 * H }
];
// rankAdmin « indicateurs » : sortie réelle du moteur sur 3 étudiants, 4 semaines avant et 4 après l'allumage.
const IND_EVTS = [];
['e1', 'e2', 'e3'].forEach((id, i) => {
  for (let w = -4; w < 4; w++) {
    const n = w < 0 ? 1 : 2 + (i === 0 ? 1 : 0);
    for (let k = 0; k < n; k++) IND_EVTS.push({ id: id + '_' + w + '_' + k, etudiant_id: id, rendue_a: T_ALLUME + w * 7 * J + k * H + J, s: 0.6, vide: false, annule: false });
  }
});
const INDICATEURS = M.indicateurs(IND_EVTS, IND_EVTS.map((e) => ({ s: e.s, vide: e.vide })), { a: T_ALLUME, etudiants: ['e1', 'e2', 'e3'], theta_depart: { e1: 900, e2: 1000, e3: 1100 } });
// Ligne du tableau d'un étudiant (sans la ligne dépliée).
const ligneDe = (h, id) => (new RegExp('<tr[^>]*data-etudiant="' + id + '"[^>]*>([\\s\\S]*?)</tr>').exec(h) || [])[1] || '';
const donneesDe = (o) => Object.assign({
  etat: 'pret', erreur: null, liste: LISTE, etudiants: ETUDIANTS, chapitres_session: ['05'],
  disponibilite: { '05': { 2: 6, 3: 5, 4: 4, 5: 3 } }, indicateurs: INDICATEURS, evenements: {}, deplies: {}, maintenant: MAINTENANT
}, o);

test('formats figés : rankAdmin liste et indicateurs (fixtures consommées par l\'onglet « Rangs »)', () => {
  eq(Object.keys(LISTE).sort(), ['actif', 'allume_a', 'cases', 'etats', 'evenements', 'pauses', 'premier_allumage', 'raid', 'saisons']);
  eq(Object.keys(LISTE.evenements[0]).sort(), ['annule', 'chapitre', 'etudiant_id', 'id', 'promo', 'rendue_a', 'vide']);
  eq(Object.keys(INDICATEURS).sort(), ['courbe', 'mediane_apres', 'mediane_avant', 'part_veille_ds', 'part_vides', 'semaines', 'tiers', 'variation']);
  eq(Object.keys(INDICATEURS.semaines[0]).sort(), ['mediane', 'par_tiers', 'part_actifs', 'semaine', 'total']);
  eq(Object.keys(INDICATEURS.tiers).sort(), ['bas', 'haut', 'milieu']);
  eq([INDICATEURS.mediane_avant, INDICATEURS.mediane_apres], [1, 2]);
});

test('htmlOnglet : classe éteinte → seul l\'interrupteur + l\'explication', () => {
  const h = RA.htmlOnglet(donneesDe({ liste: Object.assign({}, LISTE, { actif: false, allume_a: null }) }), escH);
  contient(h, 'Rangs pour cette classe : éteints');
  contient(h, 'Allumer les rangs');
  contient(h, 'rien n\'est effacé');
  ['Saison', 'Banque', 'Projection', 'Raid de la semaine', 'Bilan', 'Indicateurs', 'Recalculer la classe', 'Ana', 'Ali B.'].forEach((x) => absent(h, x));
  if (h.indexOf('<table') !== -1) throw new Error('aucun tableau quand la classe est éteinte');
  // Allumée : bouton d'extinction, rien d'automatique.
  const on = RA.htmlOnglet(donneesDe(), escH);
  contient(on, 'Rangs pour cette classe : allumés');
  contient(on, 'Éteindre les rangs');
});

test('htmlOnglet : chargement et erreur', () => {
  contient(RA.htmlOnglet({ etat: 'chargement' }, escH), 'Chargement');
  const e = RA.htmlOnglet({ etat: 'erreur', erreur: 'Classe <introuvable>' }, escH);
  contient(e, 'Classe <introuvable>');
  if (e.indexOf('<introuvable>') !== -1) throw new Error('erreur non échappée');
});

test('htmlOnglet : sections dans l\'ordre (interrupteur, saison, banque, projection, tableau, raid et pauses, bilan, indicateurs, recalcul)', () => {
  const h = RA.htmlOnglet(donneesDe(), escH);
  const blocs = ['interrupteur', 'saison', 'banque', 'projection', 'tableau', 'raid', 'bilan', 'indicateurs', 'recalcul'].map((b) => {
    const i = h.indexOf('data-bloc="' + b + '"');
    if (i === -1) throw new Error('bloc absent : ' + b);
    return i;
  });
  eq(blocs.slice().sort((a, b) => a - b), blocs);
  contient(h, 'Recalculer la classe');
});

test('htmlOnglet : alerte banque « moins de 3 » au niveau 4', () => {
  const h = RA.htmlBanque({ '05': { 2: 1, 3: 2, 4: 2, 5: 6 } }, escH);
  const alertes = h.match(/dv-rang-adm-alerte/g) || [];
  eq(alertes.length, 1, 'une seule alerte : niveau 4 (niveaux 2 et 3 ne servent pas aux promotions)');
  const ligne = /<tr[^>]*dv-rang-adm-alerte[^>]*>([\s\S]*?)<\/tr>/.exec(h);
  if (!ligne) throw new Error('ligne d\'alerte absente');
  contient(ligne[1], 'Niveau 4');
  contient(ligne[1], 'moins de 3');
  contient(h, 'Niveau 5');
  // Niveau 5 sous le seuil aussi : deux alertes.
  eq((RA.htmlBanque({ '05': { 2: 6, 3: 6, 4: 0, 5: 1 } }, escH).match(/dv-rang-adm-alerte/g) || []).length, 2);
  // Dans l'onglet : la banque du chapitre de la saison ouverte.
  const o = RA.htmlOnglet(donneesDe({ disponibilite: { '05': { 2: 1, 3: 2, 4: 2, 5: 6 } } }), escH);
  contient(o, 'moins de 3');
  contient(o, 'chapitre 05');
});

test('htmlOnglet : θ affiché arrondi à l\'unité, virgule française pour S', () => {
  const h = RA.htmlOnglet(donneesDe({ deplies: { e1: true }, evenements: { e1: EVTS_E1 } }), escH);
  contient(h, '1044');       // θ global 1043,6
  contient(h, '1102');       // θ du chapitre 05
  contient(h, '988');        // θ global de e2 (987,5)
  ['1043,6', '1043.6', '1102,4', '1102.4', '987,5'].forEach((x) => absent(h, x));
  contient(h, '0,72');
  absent(h, '0.72');
  contient(h, '0,6');
  contient(h, 'estimée');
  contient(h, 'validée');
  contient(h, '+120 PS');
  contient(h, 'Retirer du jeu');
  contient(h, 'Remettre');   // événement k2 annulé
  contient(h, 'Or III');     // e1 : index 13
  contient(h, '40 PS');
  contient(h, 'Platine IV'); // objectif de e1 (index 16)
  contient(ligneDe(h, 'e1'), 'Argent III');  // rang de l'année de e1 (un seul emblème, index 9)
  contient(h, 'Régulier');
  contient(h, 'Zoé C.');     // étudiant sans exercice compté : ligne quand même
  // Nom échappé.
  if (h.indexOf('<b>A.</b>') !== -1) throw new Error('nom non échappé');
  // Réglage décimal (coef_gain 1,5) affiché à la française.
  if (!/value="1,5"/.test(h)) throw new Error('coefficient de gain non affiché à la française');
});

test('htmlOnglet : promo en cours, exercices du jour (heure de Paris), série, raid', () => {
  const h = RA.htmlOnglet(donneesDe(), escH);
  contient(h, 'vers Or');
  contient(h, '1 réussi');
  contient(h, '1 non réussi');
  // e1 : 2 exercices le 16/12 (aujourd'hui) ; e2 : 4 le 15/12 → 0 aujourd'hui.
  const ligne = (id) => ligneDe(h, id);
  if (!/data-label="Aujourd'hui">2</.test(ligne('e1').replace(/&#39;/g, '\''))) throw new Error('e1 : 2 aujourd\'hui');
  if (!/data-label="Aujourd'hui">0</.test(ligne('e2').replace(/&#39;/g, '\''))) throw new Error('e2 : 0 aujourd\'hui');
  contient(ligne('e1'), '3 sem.');
  contient(h, '4 exercices sur 6');
});

test('projection (D4) : PS moyen des exercices comptés de la saison ouverte, rang de fin projeté', () => {
  const p = RA.projection(LISTE);
  // k1 (120,4) + k2 (80) + k3 (100) ; kold (autre saison), kp (promotion), kx (retiré) exclus.
  eq(p.n, 3);
  eq(Math.round(p.ps_moyen * 100) / 100, 100.13);
  eq(p.exercices_attendus, 12);
  eq(p.chapitre, '05');
  eq(p.fin, { index: 11, ps: 100, promos: 0 });   // Argent I, à la porte de l'Or
  // 150 PS/ex. : porte de l'Or au 8e exercice, promotion (2 exercices), puis Or II → Platine IV au 12e.
  eq(RA.simulerSaison(150, 12), { index: 15, ps: 0, promos: 1 });
  eq(RA.simulerSaison(150, 11), { index: 13, ps: 50, promos: 1 });
  eq(RA.simulerSaison(150, 9), { index: 11, ps: 100, promos: 0 });   // 1 seul exercice restant à la porte : pas de promo
  eq(RA.simulerSaison(0, 12), { index: 0, ps: 0, promos: 0 });
  eq(RA.simulerSaison(5000, 40).index, M.INDEX_MAITRE);
  // Sans saison ouverte : rien.
  eq(RA.projection(Object.assign({}, LISTE, { saisons: [LISTE.saisons[1]] })), null);
  // Saison ouverte sans exercice : n = 0, pas de moyenne.
  eq(RA.projection(Object.assign({}, LISTE, { evenements: [] })).n, 0);
  const h = RA.htmlOnglet(donneesDe(), escH);
  contient(h, '100,1 PS');
  contient(h, 'Argent I · 100 PS');
});

test('Bilan des saisons fermées : répartition des emblèmes, sans aucun nom', () => {
  const h = RA.htmlBilans(LISTE, escH);
  contient(h, 'Chapitre 04');
  contient(h, 'Or IV');
  contient(h, 'Argent III');
  contient(h, '3 étudiants');
  ['Ana', 'Ali', 'Zoé', 'e1', 'e2'].forEach((x) => absent(h, x));
  // Or IV (index 12) avant Argent III (index 9).
  if (texteDe(h).indexOf('Or IV') > texteDe(h).indexOf('Argent III')) throw new Error('répartition du plus haut au plus bas');
  const o = RA.htmlOnglet(donneesDe(), escH);
  const bloc = /data-bloc="bilan"[\s\S]*?(?=data-bloc=")/.exec(o)[0];
  ['Ana', 'Ali', 'Zoé'].forEach((x) => absent(bloc, x));
});

test('Saison : réglages modifiables, fermer, rouvrir seulement sans saison ouverte, ouvrir par chapitre', () => {
  const h = RA.htmlOnglet(donneesDe(), escH);
  ['exercices_attendus', 'plafond_jour', 'attente_apres_promo', 'coef_gain', 'raid_par_etudiant'].forEach((k) => {
    if (h.indexOf('data-reglage="' + k + '"') === -1) throw new Error('réglage absent : ' + k);
  });
  contient(h, 'Fermer la saison');
  absent(h, 'Rouvrir');                       // une saison est ouverte
  absent(h, 'Ouvrir la saison du chapitre');
  const sans = RA.htmlOnglet(donneesDe({ liste: Object.assign({}, LISTE, { saisons: [LISTE.saisons[1]] }), chapitres_session: ['05', '06'] }), escH);
  contient(sans, 'Ouvrir la saison du chapitre 05');
  contient(sans, 'Ouvrir la saison du chapitre 06');
  contient(sans, 'Rouvrir');
  absent(sans, 'Fermer la saison');
});

test('Indicateurs (§10) : période de référence = 4 semaines avant l\'allumage, valeurs à la française', () => {
  const h = RA.htmlIndicateurs(INDICATEURS, T_ALLUME, escH);
  contient(h, '4 semaines avant l\'allumage');
  contient(h, '+100 %');                     // médiane 1 → 2
  contient(h, 'Tiers le plus faible');
  contient(h, 'Tiers le plus fort');
  contient(h, '100 %');                      // part des actifs
  contient(h, 'veille d\'un DS');
  contient(h, 'Copies vides');
  // Le tiers le plus faible (e1, θ 900) progresse plus que le plus fort : critère tenu.
  contient(h, 'au moins autant');
  eq(RA.htmlIndicateurs(null, null, escH).indexOf('<table'), -1);
});

test('htmlCaseSaison (création d\'un entraînement) : case cochée si classe allumée, un seul chapitre, aucune saison ouverte', () => {
  eq(RA.htmlCaseSaison(null, ['05'], escH), '');
  eq(RA.htmlCaseSaison({ actif: false, saison_ouverte: null }, ['05'], escH), '');
  const ok = RA.htmlCaseSaison({ actif: true, saison_ouverte: null }, ['05'], escH);
  contient(ok, 'Ouvrir la saison du chapitre 05 pour cette classe');
  if (!/type="checkbox"[^>]*checked/.test(ok)) throw new Error('case cochée par défaut');
  if (!/<input[^>]*id="dv-ent-adm-saison"/.test(ok)) throw new Error('identifiant de la case');
  eq(/checked/.test(RA.htmlCaseSaison({ actif: true, saison_ouverte: null }, ['05'], escH, false)), false, 'décochée par l\'enseignant : reste décochée');
  eq(RA.htmlCaseSaison({ actif: true, saison_ouverte: null }, ['05', '06'], escH), '');
  eq(RA.htmlCaseSaison({ actif: true, saison_ouverte: null }, [], escH), '');
  const ouverte = RA.htmlCaseSaison({ actif: true, saison_ouverte: { chapitre: '04' } }, ['05'], escH);
  contient(ouverte, 'Saison du chapitre 04 ouverte : fermez-la d\'abord dans l\'onglet Rangs');
  if (ouverte.indexOf('checkbox') !== -1) throw new Error('pas de case quand une saison est ouverte');
});

test('lireReglages : virgule française acceptée, bornes du serveur', () => {
  eq(RA.lireReglages({ exercices_attendus: '10', plafond_jour: '4', attente_apres_promo: '0', coef_gain: '1,5', raid_par_etudiant: '3' }),
    { reglages: { exercices_attendus: 10, plafond_jour: 4, attente_apres_promo: 0, coef_gain: 1.5, raid_par_etudiant: 3 } });
  if (!RA.lireReglages({ exercices_attendus: '2' }).erreur) throw new Error('E < 3 refusé');
  if (!RA.lireReglages({ plafond_jour: '2,5' }).erreur) throw new Error('plafond entier');
  if (!RA.lireReglages({ coef_gain: 'abc' }).erreur) throw new Error('texte refusé');
  if (!RA.lireReglages({ coef_gain: '3' }).erreur) throw new Error('coef ≤ 2');
});

test('pauseDepuisDates : jours de Paris inclus, fin après le début', () => {
  const p = RA.pauseDepuisDates('2026-12-19', '2027-01-03');
  eq(M.jourParis(p.debut), '2026-12-19');
  eq(M.jourParis(p.fin), '2027-01-03');
  const un = RA.pauseDepuisDates('2026-12-19', '2026-12-19');
  if (!(un.fin > un.debut)) throw new Error('pause d\'un jour');
  eq(RA.pauseDepuisDates('2027-01-03', '2026-12-19'), null);
  eq(RA.pauseDepuisDates('', '2026-12-19'), null);
  eq(RA.pauseDepuisDates('n\'importe quoi', '2026-12-19'), null);
});

testAsync('suppression d\'une pause : « supprimer » à taper (_confirmerSuppression), sinon rien n\'est envoyé', async () => {
  const appels = [];
  const questions = [];
  let reponse = false;
  global.DevoirAdmin = {
    _esc: escH, _toast: () => {},
    _confirmerSuppression: (q, nom) => { questions.push([q, nom]); return reponse; },
    _action: async (nom, d) => { appels.push([nom, d]); return { pauses: [] }; }
  };
  RA._classeId = 'c1';
  RA._donnees = donneesDe();
  RA._redessiner = () => {};
  RA.recharger = async () => {};
  await RA._supprimerPause(0);
  eq(appels, [], 'refus : rien envoyé');
  eq(questions.length, 1);
  if (!/pause/i.test(questions[0][0])) throw new Error('la question nomme la pause');
  reponse = true;
  await RA._supprimerPause(0);
  eq(appels, [['rankAdmin', { action: 'pause', classe_id: 'c1', supprimer: 0 }]]);
  delete global.DevoirAdmin;
});

testAsync('interrupteur : jamais allumé sans confirmation ; l\'import de l\'historique est proposé ensuite', async () => {
  const appels = [];
  const confirmations = [];
  let oui = false;
  global.confirm = (q) => { confirmations.push(q); return oui; };
  global.DevoirAdmin = { _esc: escH, _toast: () => {}, _confirmerSuppression: () => true,
    _action: async (nom, d) => { appels.push([nom, d]); return {}; } };
  RA._classeId = 'c1';
  RA._donnees = donneesDe({ liste: Object.assign({}, LISTE, { actif: false }) });
  RA._redessiner = () => {};
  RA.recharger = async () => {};
  await RA._interrupteur(true);
  eq(appels, [], 'refus : rien envoyé');
  oui = true;
  await RA._interrupteur(true);
  eq(appels[0], ['rankAdmin', { action: 'interrupteur', classe_id: 'c1', actif: true }]);
  eq(appels[1], ['rankAdmin', { action: 'importer', classe_id: 'c1' }]);
  if (!/scores cachés seulement, sans PS/.test(confirmations[confirmations.length - 1])) throw new Error('proposition d\'import');
  appels.length = 0;
  await RA._interrupteur(false);
  eq(appels, [['rankAdmin', { action: 'interrupteur', classe_id: 'c1', actif: false }]]);
  if (!/[Rr]ien n'est effacé/.test(confirmations[confirmations.length - 1])) throw new Error('éteindre : rien n\'est effacé');
  delete global.confirm; delete global.DevoirAdmin;
});

testAsync('indicateurs (M8a) : période de référence = PREMIER allumage, pas le dernier rallumage', async () => {
  const appels = [];
  const PREMIER = T_ALLUME, DERNIER = T_ALLUME + 20 * J;
  global.DevoirFirebase = { appeler: async (nom, d) => {
    appels.push(d);
    if (d.action === 'liste') return Object.assign({}, LISTE, { allume_a: DERNIER, premier_allumage: PREMIER });
    if (d.action === 'indicateurs') return { indicateurs: INDICATEURS };
    return { disponibilite: { 2: 1, 3: 1, 4: 1, 5: 1 } };
  } };
  const vu = [];
  const htmlIndicateurs = RA.htmlIndicateurs;
  RA.htmlIndicateurs = function (ind, allumeA, esc) { vu.push(allumeA); return htmlIndicateurs.call(RA, ind, allumeA, esc); };
  try {
    RA._classeId = 'c1';
    RA._donnees = donneesDe();
    RA._redessiner = () => {};
    await RA_ORIG.recharger.call(RA);
    eq(appels.filter((d) => d.action === 'indicateurs'), [{ classe_id: 'c1', action: 'indicateurs', depuis: PREMIER }]);
    RA.htmlOnglet(RA._vue(), escH);
    eq(vu, [PREMIER]);
    // Sans premier allumage connu (données d'avant), repli sur la date d'allumage.
    vu.length = 0;
    RA.htmlOnglet(donneesDe({ liste: Object.assign({}, LISTE, { premier_allumage: null }) }), escH);
    eq(vu, [T_ALLUME]);
  } finally {
    RA.htmlIndicateurs = htmlIndicateurs;
    delete global.DevoirFirebase;
  }
});

test('saisies non enregistrées (M8b) : réglages et dates de pause tapés survivent au redessin', () => {
  RA._brouillon = {};
  RA._noter({ getAttribute: (a) => (a === 'data-reglage' ? 'plafond_jour' : null), id: '', value: '7' });
  RA._noter({ getAttribute: () => null, id: 'dv-rang-adm-pause-debut', value: '2027-02-06' });
  const h = RA.htmlOnglet(Object.assign(donneesDe(), { brouillon: RA._brouillon }), escH);
  if (!/data-reglage="plafond_jour" value="7"/.test(h)) throw new Error('réglage tapé perdu');
  if (!/id="dv-rang-adm-pause-debut"[^>]*value="2027-02-06"/.test(h)) throw new Error('date de pause tapée perdue');
  if (!/oninput="DevoirRangAdmin._noter\(this\)"/.test(h)) throw new Error('saisie suivie');
  // Le redessin de l'écran (déplier un étudiant, rechargement) part de la même vue.
  const avant = RA._donnees;
  RA._donnees = donneesDe();
  if (!/data-reglage="plafond_jour" value="7"/.test(RA._conteneur())) throw new Error('_conteneur : réglage perdu');
  RA._donnees = avant;
  // Valeur enregistrée sans brouillon : celle du serveur.
  RA._brouillon = {};
  if (!/data-reglage="plafond_jour" value="4"/.test(RA.htmlOnglet(Object.assign(donneesDe(), { brouillon: {} }), escH))) throw new Error('valeur du serveur');
});

testAsync('saisies (M8b) : oubliées après un enregistrement réussi, gardées après un refus ; autre classe → oubliées', async () => {
  const resultats = [false, { reglages: {} }];
  global.DevoirAdmin = { _esc: escH, _toast: () => {}, _confirmerSuppression: () => true, _action: async () => resultats.shift() };
  global.document = { querySelectorAll: () => [{ getAttribute: () => 'plafond_jour', value: '7' }], getElementById: () => null };
  RA._classeId = 'c1';
  RA._donnees = donneesDe();
  RA._redessiner = () => {};
  RA.recharger = async () => {};
  try {
    RA._brouillon = { reglages: { plafond_jour: '7' } };
    await RA._enregistrerReglages('s1');
    eq(RA._brouillon.reglages, { plafond_jour: '7' }, 'refus : saisie gardée');
    await RA._enregistrerReglages('s1');
    eq(RA._brouillon.reglages, undefined, 'enregistré : valeur du serveur');
    RA._brouillon = { pause_debut: '2027-02-06', pause_fin: '2027-02-21' };
    global.document.getElementById = (id) => ({ value: id === 'dv-rang-adm-pause-debut' ? '2027-02-06' : '2027-02-21' });
    resultats.push({ pauses: [] });
    await RA._ajouterPause();
    eq([RA._brouillon.pause_debut, RA._brouillon.pause_fin], [undefined, undefined], 'pause ajoutée : dates vidées');
    RA._brouillon = { reglages: { plafond_jour: '7' } };
    RA.htmlZone({ classe_id: 'c2', chapitres: [] }, []);
    eq(RA._brouillon, {}, 'autre classe : rien ne reste');
  } finally {
    delete global.DevoirAdmin; delete global.document;
    RA._classeId = null;
  }
});

test('devoirRangAdmin.js : aucune couleur écrite en dur, aucun texte au tutoiement', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'devoir', 'devoirRangAdmin.js'), 'utf8');
  if (/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/.test(src.replace(/\/\/.*$/gm, ''))) throw new Error('couleur en dur');
  if (/\b(ton|ta|tes|tu|t'as)\b/i.test(src.replace(/\/\/.*$/gm, '').replace(/data-[a-z-]+/g, ''))) throw new Error('tutoiement');
});

test('index.html : devoirRang.js puis devoirRangAdmin.js avant devoirEntrainementAdmin.js, même ?v ; devoir.html ne charge pas l\'onglet enseignant', () => {
  const index = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const pos = (f) => index.indexOf('js/devoir/' + f + '?v=');
  const moteur = pos('devoirRang.js'), onglet = pos('devoirRangAdmin.js'), ent = pos('devoirEntrainementAdmin.js');
  if (moteur === -1 || onglet === -1 || ent === -1) throw new Error('balises absentes');
  if (!(moteur < onglet && onglet < ent)) throw new Error('ordre des balises');
  const v = (f) => (new RegExp('js/devoir/' + f.replace('.', '\\.') + '\\?v=(\\d+)').exec(index) || [])[1];
  eq(v('devoirRang.js'), v('devoirEntrainementAdmin.js'));
  eq(v('devoirRangAdmin.js'), v('devoirEntrainementAdmin.js'));
  const devoir = fs.readFileSync(path.join(__dirname, '..', 'devoir.html'), 'utf8');
  if (devoir.indexOf('devoirRangAdmin.js') !== -1) throw new Error('devoir.html charge l\'onglet enseignant');
});

(async () => {
  for (const [nom, fn] of testsAsync) {
    try { await fn(); passes++; console.log('  ok  ' + nom); }
    catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; }
  }
  console.log('\n' + passes + ' test(s) réussi(s)');
})();
