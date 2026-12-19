// Tests de l'agrégation du suivi dans le temps (js/devoir/devoirSuivi.js, fonction pure agreger).
// Usage : node scripts/test-devoir-suivi.js
const assert = require('assert');
global.DevoirOutils = require('../js/devoir/devoirOutils.js');   // fonctions communes (esc, ms, fr, duree…)
global.DevoirAdmin = { _esc: (s) => String(s) };   // seul l'écran s'en sert ; agreger n'y touche pas
const S = require('../js/devoir/devoirSuivi.js');

let passes = 0;
function test(nom, fn) {
  try { fn(); passes++; console.log('  ok  ' + nom); }
  catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; }
}

const sessions = [
  { id: 's1', titre: 'Devoir — Bilan thermique', classe_id: 'c1', lancee_a: 1000 },
  { id: 's2', titre: 'Devoir — DJU', classe_id: 'c1', lancee_a: 2000 },
  { id: 's3', titre: 'Devoir — Combustion', classe_id: 'c1', lancee_a: 3000 }
];
function fiche(etu, session, chapitre, criteres, erreurs, plus) {
  return Object.assign({
    id: etu + session + chapitre + Math.random(), etudiant_id: etu, session_id: session, exercice_id: 'ex-' + chapitre, chapitre,
    titre: 'Exercice ' + chapitre, statut: 'validee', compte_dans_note: true,
    finale: {
      criteres, erreurs: erreurs || [],
      note: criteres.reduce((s, c) => s + c.points_obtenus, 0), note_max: criteres.reduce((s, c) => s + c.points_max, 0)
    }
  }, plus || {});
}
const calcul = (m, c, r, u) => [
  { critere_id: 'methode', label: 'Méthode ou formule', points_obtenus: m, points_max: 40 },
  { critere_id: 'calcul', label: 'Calcul', points_obtenus: c, points_max: 30 },
  { critere_id: 'resultat', label: 'Résultat', points_obtenus: r, points_max: 20 },
  { critere_id: 'unite', label: 'Unité', points_obtenus: u, points_max: 10 }
];
const unite = { etiquette: 'Unité oubliée', description: 'Résultat sans unité.', gravite: 'mineure' };
const conversion = { etiquette: 'conversion d\'unités', description: 'kW pris pour des W.', gravite: 'majeure' };

const fiches = [
  fiche('alice', 's1', '05', calcul(40, 30, 20, 0), [unite]),
  fiche('alice', 's1', '05', calcul(40, 15, 0, 0), [Object.assign({}, unite, { etiquette: 'unité oubliée.' }), conversion]),
  fiche('alice', 's2', '06', calcul(20, 30, 20, 0), [{ etiquette: '  Unité   oubliée ', description: 'Encore sans unité.', gravite: 'mineure' }]),
  fiche('alice', 's3', '09', [
    { critere_id: 'exces', label: 'Rôle de l\'excès d\'air', points_obtenus: 10, points_max: 60, nature: 'element' },
    { critere_id: 'co', label: 'Risque de CO', points_obtenus: 40, points_max: 40, nature: 'element' }
  ], []),
  fiche('bilal', 's1', '05', calcul(40, 30, 20, 10), [conversion]),
  // Ne comptent pas : fiche non validée, exercice écarté de la note.
  fiche('bilal', 's2', '06', calcul(0, 0, 0, 0), [unite], { statut: 'brouillon' }),
  fiche('bilal', 's2', '06', calcul(0, 0, 0, 0), [unite], { compte_dans_note: false }),
  // Fiche ancienne, sans chapitre : retrouvé par la banque.
  fiche('bilal', 's2', null, calcul(20, 15, 10, 5), [], { exercice_id: 'ex-ancien', chapitre: undefined })
];
const copies = [
  { id: 's1_alice', session_id: 's1', etudiant_id: 'alice', correction: { statut: 'validee', note_finale: 12, note_sur: 20 } },
  { id: 's2_alice', session_id: 's2', etudiant_id: 'alice', correction: { statut: 'validee', note_finale: 14, note_sur: 20 } },
  { id: 's3_alice', session_id: 's3', etudiant_id: 'alice', correction: { statut: 'validee', note_finale: 10, note_sur: 20 } },
  { id: 's1_bilal', session_id: 's1', etudiant_id: 'bilal', correction: { statut: 'validee', note_finale: 20, note_sur: 20 } },
  { id: 's2_bilal', session_id: 's2', etudiant_id: 'bilal', correction: { statut: 'pre_corrigee', note_finale: null } }
];
const D = S.agreger(fiches, copies, sessions, [{ id: 'ex-ancien', chapitre: '06' }], (t) => t || 0);

console.log('Suivi — agrégation');
test('notes finales : seules les copies validées, dans l\'ordre des devoirs, avec la moyenne', () => {
  const a = D.etudiants.alice;
  assert.deepStrictEqual(a.devoirs.map((d) => [d.titre, d.note]), [['Devoir — Bilan thermique', 12], ['Devoir — DJU', 14], ['Devoir — Combustion', 10]]);
  assert.strictEqual(a.moyenne, 12);
  assert.deepStrictEqual(D.etudiants.bilal.devoirs.map((d) => d.note), [20], 'la copie seulement pré-corrigée ne compte pas');
});
test('par chapitre : points cumulés, nombre d\'exercices et de devoirs', () => {
  const c = D.etudiants.alice.chapitres;
  assert.deepStrictEqual([c['05'].points, c['05'].max, c['05'].n, Object.keys(c['05'].sessions).length], [145, 200, 2, 1]);
  assert.strictEqual(S.sur20(c['05'].points, c['05'].max), 14.5);
  assert.deepStrictEqual(D.chapitres, ['05', '06', '09']);
});
test('une fiche non validée ou écartée de la note ne compte pas ; le chapitre d\'une fiche ancienne vient de la banque', () => {
  const b = D.etudiants.bilal;
  assert.deepStrictEqual(Object.keys(b.chapitres).sort(), ['05', '06']);
  assert.deepStrictEqual([b.chapitres['06'].points, b.chapitres['06'].n], [50, 1]);
  assert.strictEqual(Object.keys(b.erreurs).length, 1, 'les erreurs des fiches écartées ne remontent pas');
});
test('critères : part des points par critère du barème, éléments rédigés regroupés', () => {
  const k = D.etudiants.alice.criteres;
  assert.deepStrictEqual([k.unite.points, k.unite.max, k.unite.n], [0, 30, 3]);
  assert.deepStrictEqual([k.methode.points, k.methode.max], [100, 120]);
  assert.deepStrictEqual([k[S.CLE_ELEMENTS].points, k[S.CLE_ELEMENTS].max, k[S.CLE_ELEMENTS].n, k[S.CLE_ELEMENTS].label], [50, 100, 2, 'Éléments rédigés']);
});
test('erreur qui revient : même étiquette (casse, espaces, point final) sur au moins deux devoirs', () => {
  const a = D.etudiants.alice;
  assert.strictEqual(a.recurrentes.length, 1);
  const r = a.recurrentes[0];
  assert.deepStrictEqual([r.etiquette, r.n, r.devoirs, Object.keys(r.chapitres).sort(), r.derniere_ms], ['Unité oubliée', 3, 2, ['05', '06'], 2000]);
  assert.deepStrictEqual(r.exemples, ['Résultat sans unité.', 'Encore sans unité.']);
  assert.deepStrictEqual(a.isolees.map((x) => [x.etiquette, x.majeures, x.recurrent]), [['conversion d\'unités', 1, false]]);
});
test('deux fois dans le même devoir ne fait pas une erreur « qui revient »', () => {
  const d = S.agreger([fiche('chloe', 's1', '05', calcul(0, 0, 0, 0), [unite]), fiche('chloe', 's1', '05', calcul(0, 0, 0, 0), [unite])], [], sessions, [], (t) => t || 0);
  assert.deepStrictEqual([d.etudiants.chloe.recurrentes.length, d.etudiants.chloe.isolees[0].n], [0, 2]);
  assert.strictEqual(d.etudiants.chloe.moyenne, null);
});
test('argument attendu non acquis : élément rédigé sous la moitié de ses points', () => {
  const m = D.etudiants.alice.manquants;
  assert.deepStrictEqual(m.map((x) => [x.label, x.chapitre, x.points, x.max]), [['Rôle de l\'excès d\'air', '09', 10, 60]]);
});
test('erreurs partagées dans la classe : classées par nombre d\'étudiants', () => {
  const f = S.frequentes(D, ['alice', 'bilal', 'inconnu']);
  assert.deepStrictEqual(f.map((g) => [g.etiquette, g.etudiants, g.occurrences]), [['conversion d\'unités', 2, 2], ['Unité oubliée', 1, 3]]);
});
test('démarche du technicien : étapes relevées par l\'IA, comptées sur les copies validées seulement', () => {
  const etapes = (a, b, c) => ({ etapes: [{ libelle: 'Choisir la méthode', statut: a }, { libelle: 'Calculer', statut: b }, { libelle: 'Contrôler', statut: c }, { libelle: 'Étape libre d\'une ancienne fiche', statut: 'validee' }] });
  const d = S.agreger([
    fiche('dina', 's1', '05', calcul(40, 20, 15, 25), [], { ia: etapes('validee', 'validee', 'absente') }),
    fiche('dina', 's2', '06', calcul(20, 20, 0, 0), [], { ia: etapes('erreur', 'validee', 'absente') }),
    fiche('dina', 's3', '09', calcul(40, 20, 15, 25), [], { ia: etapes('validee', 'validee', 'validee') }),
    fiche('dina', 's3', '09', calcul(0, 0, 0, 0), [], { ia: etapes('absente', 'absente', 'absente'), statut: 'brouillon' }),
    fiche('dina', 's3', '09', calcul(10, 0, 0, 0), [], { ia: null })
  ], [], sessions, [], (t) => t || 0).etudiants.dina.demarche;
  assert.deepStrictEqual(Object.keys(d), ['Choisir la méthode', 'Calculer', 'Contrôler'], 'seuls les cinq libellés de la grille comptent');
  assert.deepStrictEqual([d['Choisir la méthode'].validee, d['Choisir la méthode'].erreur, d['Choisir la méthode'].n], [2, 1, 3]);
  assert.deepStrictEqual([d['Contrôler'].validee, d['Contrôler'].absente, d['Contrôler'].n], [1, 2, 3], 'ne contrôle son résultat qu\'une fois sur trois');
  assert.deepStrictEqual(S.ETAPES, ['Analyser', 'Choisir la méthode', 'Calculer', 'Contrôler', 'Conclure']);
});
// ── TD (séances de type « td ») ──────────────────────────────────────────────
const sessionsTd = sessions.concat([
  { id: 't1', type: 'td', td: { id: 'td-a', titre: 'TD 1 — Bilan', version: 1 }, classe_id: 'c1', lancee_a: 5000 },
  { id: 't2', type: 'td', td: { id: 'td-b', titre: 'TD 2 — DJU', version: 1 }, classe_id: 'c1', lancee_a: 4000 }
]);
const ficheTd = (etu, session, copie, note, max, plus) => fiche(etu, session, null, [
  { critere_id: 'q', label: 'Q', points_obtenus: note, points_max: max }], [], Object.assign({ type: 'td', copie_id: copie, partie: 'A', bonus: false, rang: 1 }, plus || {}));
const copieTd = (id, etu, session, statut, note, quand) => ({ id, etudiant_id: etu, session_id: session, type: 'td', correction: { statut, note_finale: note, note_sur: 20, validee_a: statut === 'validee' ? (quand || 9000) : null } });
test('suivi : deux TD validés apparaissent dans la série de l\'étudiant, hors chapitres', () => {
  const d = S.agreger([
    ficheTd('eva', 't1', 'k1', 12, 20), ficheTd('eva', 't2', 'k2', 7, 10),
    fiche('eva', 's1', '05', calcul(40, 30, 20, 10), [])
  ], [copieTd('k1', 'eva', 't1', 'validee', 12, 9500), copieTd('k2', 'eva', 't2', 'validee', 14, 9100)], sessionsTd, [], (t) => t || 0).etudiants.eva;
  assert.deepStrictEqual(d.td.map((x) => [x.td_id, x.titre, x.note]), [['td-b', 'TD 2 — DJU', 14], ['td-a', 'TD 1 — Bilan', 12]]);
  assert.deepStrictEqual(d.td.map((x) => x.date), [9100, 9500], 'triés par date de validation');
  assert.deepStrictEqual(d.td.map((x) => x.copie_id), ['k2', 'k1'], 'chaque note de TD connaît sa copie (bouton « Supprimer »)');
  assert.deepStrictEqual(Object.keys(d.chapitres), ['05'], 'aucun chapitre issu des TD');
  assert.strictEqual(d.max, 100);
});
test('suivi : une copie de TD non validée est ignorée', () => {
  const d = S.agreger([ficheTd('fan', 't1', 'k3', 5, 20, { statut: 'brouillon' })], [copieTd('k3', 'fan', 't1', 'brouillon', 5)], sessionsTd, [], (t) => t || 0);
  assert.strictEqual(d.etudiants.fan, undefined);
});
test('suivi : les moyennes d\'évaluation ne changent pas quand des fiches et copies de TD sont présentes', () => {
  const seul = S.agreger(fiches, [], sessions, [], (t) => t || 0);
  const evalCopie = { id: 'e1', etudiant_id: 'alice', session_id: 's1', correction: { statut: 'validee', note_finale: 15, note_sur: 20 } };
  const avant = S.agreger(fiches, [evalCopie], sessions, [], (t) => t || 0).etudiants.alice;
  const apres = S.agreger(fiches.concat([ficheTd('alice', 't1', 'k4', 20, 20)]), [evalCopie, copieTd('k4', 'alice', 't1', 'validee', 20)], sessionsTd, [], (t) => t || 0).etudiants.alice;
  assert.strictEqual(apres.moyenne, avant.moyenne);
  assert.strictEqual(apres.devoirs.length, avant.devoirs.length);
  assert.deepStrictEqual([apres.points, apres.max, Object.keys(apres.chapitres)], [avant.points, avant.max, Object.keys(avant.chapitres)]);
  assert.strictEqual(apres.td.length, 1);
  assert.deepStrictEqual(Object.keys(seul.etudiants.alice.chapitres), Object.keys(avant.chapitres));
});
test('aucune donnée : structure vide, sans erreur', () => {
  assert.deepStrictEqual(S.agreger([], [], [], []), { etudiants: {}, chapitres: [] });
});

test('cleErreur : apostrophes typographiques et ponctuation finale', () => {
  assert.strictEqual(S.cleErreur('Conversion d’unités . '), "conversion d'unités");
  assert.strictEqual(S.cleErreur("  conversion   d'unités."), S.cleErreur('Conversion d’unités'));
});

console.log('Suivi — entraînement en continu');
const sessionsEnt = sessions.concat([{ id: 'e1', type: 'entrainement', titre: 'Entraînement — chapitre 05', classe_id: 'c1', ouverte_a: 4000 }]);
const copiesEnt = copies.concat([
  { id: 'e1_alice_1', session_id: 'e1', etudiant_id: 'alice', attributions: { a1: { titre: 'Puissance d\'un moteur' } }, correction: { statut: 'validee', note_finale: 15, note_sur: 20, validee_a: 5000 } },
  { id: 'e1_alice_2', session_id: 'e1', etudiant_id: 'alice', attributions: { a2: { titre: 'Débit' } }, correction: { statut: 'pre_corrigee', note_finale: null } }
]);
const fichesEnt = fiches.concat([fiche('alice', 'e1', '05', calcul(0, 0, 0, 0), [unite, conversion])]);
const DE = S.agreger(fichesEnt, copiesEnt, sessionsEnt, [{ id: 'ex-ancien', chapitre: '06' }], (t) => t || 0);

test('entraînement : une copie validée entre dans le bloc entraînement, avec le titre de l\'exercice', () => {
  const a = DE.etudiants.alice;
  assert.deepStrictEqual(a.entrainement.map((x) => [x.copie_id, x.titre, x.note, x.session_titre]), [['e1_alice_1', 'Puissance d\'un moteur', 15, 'Entraînement — chapitre 05']]);
});
test('entraînement : ni dans les devoirs, ni dans la moyenne, ni dans les chapitres ni les erreurs', () => {
  const a = D.etudiants.alice;
  const ae = DE.etudiants.alice;
  assert.deepStrictEqual(ae.devoirs.map((x) => x.session_id), a.devoirs.map((x) => x.session_id));
  assert.strictEqual(ae.moyenne, a.moyenne);
  assert.deepStrictEqual(ae.chapitres, a.chapitres);
  assert.deepStrictEqual(Object.keys(ae.erreurs).sort(), Object.keys(a.erreurs).sort());
  assert.strictEqual(ae.erreurs[S.cleErreur('Unité oubliée')].n, a.erreurs[S.cleErreur('Unité oubliée')].n);
});
test('export Pronote retiré (2026-12-19)', () => {
  ['notePronote', 'textePronote', 'csvPronote', 'devoirsDeLaClasse', 'notesDuDevoir', '_htmlPronote', '_copierPronote', '_csvPronote']
    .forEach((k) => assert.strictEqual(S[k], undefined, k));
});

test('entraînement : une copie de promotion (rangs) reste dans le bloc entraînement, hors moyenne et hors devoirs', () => {
  const copiesPromo = copiesEnt.concat([{ id: 'e1_alice_p1', session_id: 'e1', etudiant_id: 'alice', type: 'entrainement', promo: { saison_id: 'S', palier_vise: 'or', essai: 1 },
    attributions: { a9: { titre: 'Bilan d\'un local' } }, correction: { statut: 'validee', note_finale: 6, note_sur: 20, validee_a: 6000 } }]);
  const DP = S.agreger(fichesEnt, copiesPromo, sessionsEnt, [{ id: 'ex-ancien', chapitre: '06' }], (t) => t || 0);
  const a = DP.etudiants.alice;
  assert.deepStrictEqual(a.entrainement.map((x) => [x.copie_id, x.note]), [['e1_alice_1', 15], ['e1_alice_p1', 6]]);
  assert.deepStrictEqual(a.devoirs.map((x) => x.session_id), DE.etudiants.alice.devoirs.map((x) => x.session_id));
  assert.strictEqual(a.moyenne, DE.etudiants.alice.moyenne);
});

console.log('Suivi — barème papier (2026-12-19)');
// Fiches au barème papier : chaque critère porte son échelle et le choix validé ; les points
// obtenus en découlent (Oui = tout, Partielle = moitié ; paliers Tout ¾ ½ 0).
const critP = (id, label, points, echelle, choix, plus) => Object.assign({ critere_id: id, label, points_max: points, echelle, choix,
  points_obtenus: Math.round(points * { valide: 1, partiel: 0.5, invalide: 0, absent: 0, tout: 1, trois_quarts: 0.75, moitie: 0.5, zero: 0 }[choix] * 100) / 100 }, plus || {});
const calculP = (m, c, r, u) => [critP('methode', 'Formule littérale', 2, 'oui_non', m), critP('calcul', 'Application numérique', 1, 'oui_non', c),
  critP('resultat', 'Résultat', 1, 'oui_non', r), critP('unite', 'Unités', 1, 'oui_non', u)];
const DP2 = S.agreger([
  fiche('gael', 's1', '05', calculP('valide', 'partiel', 'valide', 'invalide')),                      // 3,5 / 5
  fiche('gael', 's1', '05', calculP('partiel', 'valide', 'absent', 'valide')),                         // 3 / 5
  fiche('gael', 's1', '06', [critP('q1', 'Question 1', 1, 'paliers', 'trois_quarts', { nature: 'element', bloc: 'q1' }),
    critP('q2', 'Question 2', 1, 'paliers', 'zero', { nature: 'element', bloc: 'q2' })], null, { cours: true }),
  // Dossier : 2 calculs (10) + choix des données (1), plafonné à 6 dans la note.
  fiche('gael', 's2', '07', calculP('valide', 'valide', 'valide', 'valide').map((c) => Object.assign({}, c, { critere_id: 'q1_' + c.critere_id }))
    .concat(calculP('valide', 'partiel', 'invalide', 'valide').map((c) => Object.assign({}, c, { critere_id: 'q2_' + c.critere_id })))
    .concat([critP('donnees', 'Choix des données', 1, 'oui_non', 'partiel', { surlignage: true })]), null, { plafond: 6 })
], [], sessions, [], (t) => t || 0).etudiants.gael;
test('part d\'un critère : points obtenus / points du critère, soit la moyenne pondérée des choix', () => {
  const k = DP2.criteres;
  assert.deepStrictEqual([k.methode.points, k.methode.max, k.methode.n], [3, 4, 2], 'Oui (2) + Partielle (1) sur 2 × 2');
  assert.deepStrictEqual([k.calcul.points, k.calcul.max], [1.5, 2]);
  assert.deepStrictEqual([k.resultat.points, k.resultat.max], [1, 2], 'absent = 0');
  assert.deepStrictEqual([k[S.CLE_ELEMENTS].points, k[S.CLE_ELEMENTS].max, k[S.CLE_ELEMENTS].n], [0.75, 2, 2], 'questions de cours en paliers ¾ et 0');
  assert.deepStrictEqual([k.q2_resultat.points, k.q2_resultat.max, k.donnees.points, k.donnees.max], [0, 1, 0.5, 1], 'critères d\'un dossier et choix des données');
});
test('par chapitre : un dossier pèse son plafond (6), comme dans la note du devoir', () => {
  const c = DP2.chapitres;
  assert.deepStrictEqual([c['05'].points, c['05'].max], [6.5, 10]);
  assert.strictEqual(S.sur20(c['05'].points, c['05'].max), 13);
  // 5 + 3,5 + 0,5 = 9 / 11, ramenés sur 6.
  assert.ok(Math.abs(c['07'].points - 9 * 6 / 11) < 1e-9 && c['07'].max === 6, JSON.stringify(c['07']));
  assert.ok(Math.abs(DP2.max - 18) < 1e-9, 'total : 10 + 2 + 6');
});
test('argument non acquis : une question de cours sous la moitié de son point', () => {
  assert.deepStrictEqual(DP2.manquants.map((x) => [x.label, x.points, x.max]), [['Question 2', 0, 1]]);
});
test('fiches papier : ni démarche ni erreurs relevées', () => {
  assert.deepStrictEqual([Object.keys(DP2.demarche).length, DP2.recurrentes.length, DP2.isolees.length], [0, 0, 0]);
});

// Revue de la branche (2026-12-19) : bloc et colonne « Erreurs » masqués quand rien n'est relevé
// (fiches papier), au lieu d'un bloc toujours vide ; gardés dès qu'une ancienne copie en a.
test('écran : bloc « Erreurs qui reviennent » et colonne « Erreurs » masqués sans aucune erreur relevée', () => {
  global.DevoirEngine = { chapitreDe: () => null };
  const zone = { innerHTML: '' };
  global.document = { body: { contains: () => true } };
  const sauve = [S._zone, S._donnees, S._etudiantsDeLaClasse, S._htmlCoutIa, S._classeId, S._etudiantId];
  DevoirAdmin._classes = [{ id: 'c1', nom: 'FED1', annee_scolaire: '2026-2027' }];
  try {
    S._zone = zone;
    S._classeId = 'c1';
    S._htmlCoutIa = () => '';
    // Classe au barème papier seulement : rien relevé.
    S._donnees = { etudiants: { gael: Object.assign({}, DP2, { devoirs: [], td: [], entrainement: [], moyenne: null, moyenneTd: null }) }, chapitres: ['05', '06', '07'] };
    S._etudiantsDeLaClasse = () => [{ id: 'gael', nom: 'Gaël' }, { id: 'hugo', nom: 'Hugo' }];
    S._etudiantId = 'gael';
    S._afficher();
    assert.ok(!/<th>Erreurs<\/th>/.test(zone.innerHTML), 'pas de colonne Erreurs');
    assert.ok(!/id="su-recurrentes"/.test(zone.innerHTML), 'pas de bloc Erreurs qui reviennent');
    // Ligne sans copie validée : elle couvre toujours toute la largeur du tableau (étudiant, 2 moyennes, 3 chapitres).
    assert.ok(/colspan="5"/.test(zone.innerHTML), 'colspan ajusté');
    // Classe avec d'anciennes copies où des erreurs ont été relevées : colonne et bloc présents.
    S._donnees = D;
    S._etudiantsDeLaClasse = () => [{ id: 'alice', nom: 'Alice' }, { id: 'bilal', nom: 'Bilal' }, { id: 'hugo', nom: 'Hugo' }];
    S._etudiantId = 'alice';
    S._afficher();
    assert.ok(/<th>Erreurs<\/th>/.test(zone.innerHTML) && /id="su-recurrentes"/.test(zone.innerHTML));
    assert.ok(new RegExp('colspan="' + (D.chapitres.length + 3) + '"').test(zone.innerHTML), 'colspan avec la colonne Erreurs');
  } finally {
    [S._zone, S._donnees, S._etudiantsDeLaClasse, S._htmlCoutIa, S._classeId, S._etudiantId] = sauve;
    delete global.document;
  }
});

console.log('Suivi — coût de l\'IA par devoir (2026-12-15)');
test('texte du coût : format français, pluriel, moins d\'un centime, appels sans prix', () => {
  assert.strictEqual(S.texteCoutIa({ appels: 45, cout_usd: 1.234 }), 'IA : ≈ 1,15 € · 45 appels');
  assert.strictEqual(S.texteCoutIa({ appels: 1, cout_usd: 0.012 }), 'IA : ≈ 0,01 € · 1 appel');
  assert.strictEqual(S.texteCoutIa({ appels: 2, cout_usd: 0.003 }), 'IA : ≈ moins de 0,01 € · 2 appels');
  assert.strictEqual(S.texteCoutIa({ appels: 3, cout_usd: 0.5, appels_sans_prix: 1 }), 'IA : ≈ 0,47 € · 3 appels (dont 1 sans prix connu)');
  assert.strictEqual(S.texteCoutIa({ appels: 0, cout_usd: 0 }), '');
  assert.strictEqual(S.texteCoutIa(null), '');
});
test('coûts de la classe : évaluations, TD et entraînements qui ont appelé l\'IA, par date, avec le total', () => {
  const ss = [
    { id: 'a', titre: 'Devoir — DJU', classe_id: 'c1', lancee_a: 2000, ia_cout: { appels: 10, cout_usd: 0.4, jetons_entree: 30000, jetons_sortie: 9000 } },
    { id: 'b', type: 'td', td: { titre: 'TD 3 — Revit' }, classe_id: 'c1', created_at: 1000, ia_cout: { appels: 5, cout_usd: 0.25, appels_sans_prix: 1 } },
    { id: 'c', type: 'entrainement', titre: 'Entraînement ch. 05', classe_id: 'c1', created_at: 3000, ia_cout: { appels: 2, cout_usd: 0.05 } },
    { id: 'd', titre: 'Sans IA', classe_id: 'c1', lancee_a: 500 },
    { id: 'e', titre: 'Autre classe', classe_id: 'c2', lancee_a: 100, ia_cout: { appels: 99, cout_usd: 9 } }
  ];
  const r = S.coutsIaDeLaClasse(ss, 'c1', (t) => t || 0);
  assert.deepStrictEqual(r.lignes.map((x) => [x.session_id, x.type, x.titre]), [['b', 'td', 'TD 3 — Revit'], ['a', 'evaluation', 'Devoir — DJU'], ['c', 'entrainement', 'Entraînement ch. 05']]);
  assert.deepStrictEqual(r.total, { appels: 17, cout_usd: 0.7, appels_sans_prix: 1, jetons_entree: 30000, jetons_sortie: 9000 });
  assert.strictEqual(S.texteCoutIa(r.total), 'IA : ≈ 0,65 € · 17 appels (dont 1 sans prix connu)');
  assert.deepStrictEqual(S.coutsIaDeLaClasse(ss, 'c9').lignes, []);
});

console.log('\n' + passes + ' test(s) réussi(s)' + (process.exitCode ? ' — DES TESTS ÉCHOUENT' : ''));
