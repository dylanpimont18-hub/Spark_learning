// Fonctions pures ajoutées à l'audit des Cloud Functions du 2026-12-31 (functions/src, compilé dans
// functions/lib/) : élagage de l'historique privé (session.ts), historique des consignes borné
// (consignes.ts), exécution par paquets parallèles, champs pointés dépliés, taille d'un document
// (commun.ts). Sans Firestore ni émulateur.
// Usage : cd functions && npm run build && cd .. && node scripts/test-devoir-audit-fonctions.js
const assert = require('assert');
const path = require('path');
const LIB = path.join(__dirname, '..', 'functions', 'lib');
const C = require(path.join(LIB, 'commun.js'));
const S = require(path.join(LIB, 'session.js'));
const K = require(path.join(LIB, 'consignes.js'));

let passes = 0;
const enAttente = [];
function test(nom, fn) {
  enAttente.push((async () => {
    try { await fn(); passes++; console.log('  ok  ' + nom); }
    catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + (e && e.message)); process.exitCode = 1; }
  })());
}

const T0 = Date.UTC(2026, 11, 31, 8, 0, 0);
// Une version de brouillon (enregistrerVersion) : blocs de réponse et date.
const version = (i, taille) => ({ blocs: { r: 'x'.repeat(taille || 1000) }, a: new Date(T0 + i * 1000) });

test('taille d\'un document : JSON en UTF-8 (accents comptés deux fois)', () => {
  assert.strictEqual(C.tailleOctets({ a: 'é' }), Buffer.byteLength('{"a":"é"}', 'utf8'));
  assert.strictEqual(C.tailleOctets(undefined), 4);
  assert.strictEqual(C.PLAFOND_DOCUMENT_OCTETS, 700 * 1024);
});

test('historique privé sous le plafond : rien n\'est retiré, la mise à jour est inchangée', () => {
  const prive = { attributions: [], historique: { a1: [version(1), version(2)] } };
  const maj = { 'historique.a1': [version(1), version(2), version(3)] };
  const copie = JSON.stringify(maj);
  assert.strictEqual(S.elaguerHistorique(prive, maj), 0);
  assert.strictEqual(JSON.stringify(maj), copie);
});

test('historique privé au-dessus du plafond : les versions les plus anciennes partent d\'abord, tous exercices confondus, une au moins par exercice', () => {
  const avertissements = [];
  const warn = console.warn;
  console.warn = (m) => avertissements.push(String(m));
  try {
    // a1 : versions 1, 3, 5 ; a2 : versions 2, 4 (dans la mise à jour) ; a3 : une seule version, très ancienne.
    const prive = { historique: { a1: [version(1), version(3), version(5)], a3: [version(0)] } };
    const maj = { 'historique.a2': [version(2), version(4)], reponses: 'inchangé' };
    const plafond = C.tailleOctets(Object.assign({}, prive, { historique: null })) + 4 * 1100;
    const n = S.elaguerHistorique(prive, maj, plafond);
    assert.ok(n >= 2, 'au moins deux versions retirées (' + n + ')');
    const restant = Object.assign({}, prive.historique);
    Object.keys(maj).forEach((k) => { if (k.indexOf('historique.') === 0) restant[k.slice(11)] = maj[k]; });
    const dates = (k) => restant[k].map((v) => v.a.getTime() - T0);
    // Les plus anciennes (1 puis 2) d'abord ; a3, qui n'a qu'une version, n'est jamais vidé.
    assert.deepStrictEqual(dates('a3'), [0]);
    assert.ok(dates('a1').indexOf(1000) === -1 && dates('a2').indexOf(2000) === -1, JSON.stringify([dates('a1'), dates('a2')]));
    assert.ok(restant.a1.length >= 1 && restant.a2.length >= 1);
    assert.strictEqual(dates('a1')[dates('a1').length - 1], 5000, 'la plus récente reste');
    assert.ok(C.tailleOctets(Object.assign({}, prive, { historique: restant })) <= plafond + 200, 'taille ramenée vers le plafond');
    assert.strictEqual(maj.reponses, 'inchangé', 'le reste de la mise à jour ne bouge pas');
    assert.ok('historique.a1' in maj, 'exercice élagué écrit dans la mise à jour');
    assert.strictEqual(avertissements.length, 1);
  } finally {
    console.warn = warn;
  }
});

test('historique privé impossible à réduire (une version par exercice) : rien n\'est retiré', () => {
  const warn = console.warn;
  console.warn = () => {};
  try {
    const prive = { historique: { a1: [version(1, 5000)] } };
    const maj = { 'historique.a2': [version(2, 5000)] };
    assert.strictEqual(S.elaguerHistorique(prive, maj, 100), 0);
    assert.strictEqual(maj['historique.a2'].length, 1);
  } finally {
    console.warn = warn;
  }
});

test('historique privé : dates Firestore (Timestamp, cas réel) comparées comme des dates', () => {
  const { Timestamp } = require(require.resolve('firebase-admin/firestore', { paths: [path.join(__dirname, '..', 'functions')] }));
  const v = (i) => ({ blocs: { r: 'y'.repeat(1000) }, a: Timestamp.fromMillis(T0 + i * 1000) });
  const warn = console.warn;
  console.warn = () => {};
  try {
    const prive = { historique: { a1: [v(1), v(3)], a2: [v(2), v(4)] } };
    const maj = {};
    const n = S.elaguerHistorique(prive, maj, C.tailleOctets(Object.assign({}, prive, { historique: null })) + 3 * 1100);
    assert.strictEqual(n, 1);
    assert.deepStrictEqual(Object.keys(maj), ['historique.a1'], 'la plus ancienne (a1, version 1) seule');
    assert.deepStrictEqual(maj['historique.a1'].map((x) => x.a.toMillis() - T0), [3000]);
  } finally {
    console.warn = warn;
  }
});

test('historique des consignes : inchangé sous le plafond ; au-dessus, les plus anciennes (en fin de liste) partent, une au moins reste', () => {
  const h = [0, 1, 2, 3].map((i) => ({ mode: 'evaluation', texte: 'c'.repeat(1000) + i, version: 4 - i }));
  const doc = { evaluation: { texte: 'actuel' } };
  assert.deepStrictEqual(K.historiqueBorne(doc, h), h);
  const borne = K.historiqueBorne(doc, h, C.tailleOctets(doc) + 2200);
  assert.deepStrictEqual(borne.map((x) => x.version), [4, 3], 'les deux plus récentes');
  assert.deepStrictEqual(K.historiqueBorne(doc, h, 10).map((x) => x.version), [4], 'une au moins');
  assert.strictEqual(h.length, 4, 'liste d\'origine intacte');
});

test('enParallele : tous les résultats dans l\'ordre, jamais plus de « limite » tâches à la fois', async () => {
  let enCours = 0;
  let pic = 0;
  const taches = Array.from({ length: 25 }, (_, i) => async () => {
    enCours++; pic = Math.max(pic, enCours);
    await new Promise((ok) => setTimeout(ok, (i * 7) % 5));
    enCours--;
    return i * 2;
  });
  const r = await C.enParallele(taches, 4);
  assert.deepStrictEqual(r, Array.from({ length: 25 }, (_, i) => i * 2));
  assert.ok(pic <= 4 && pic >= 2, 'pic ' + pic);
  assert.deepStrictEqual(await C.enParallele([], 10), []);
});

test('enParallele : une tâche en erreur rejette l\'ensemble', async () => {
  await assert.rejects(C.enParallele([async () => 1, async () => { throw new Error('panne'); }], 2), /panne/);
});

test('deplier : champs pointés en objets imbriqués (écriture d\'une partie privée absente)', () => {
  assert.deepStrictEqual(C.deplier({ 'historique.a1': [1], 'surlignage.a1': 'x', statut: 'active', 'a.b.c': 2 }),
    { historique: { a1: [1] }, surlignage: { a1: 'x' }, statut: 'active', a: { b: { c: 2 } } });
});

test('plafond par étudiant : 40 par jour par défaut, réglable, clé par classe, étudiant et jour', () => {
  const avant = process.env.DEVOIR_IA_APPELS_MAX_ENTRAINEMENT_ETUDIANT;
  try {
    delete process.env.DEVOIR_IA_APPELS_MAX_ENTRAINEMENT_ETUDIANT;
    assert.strictEqual(C.appelsMaxEntrainementEtudiant(), 40);
    process.env.DEVOIR_IA_APPELS_MAX_ENTRAINEMENT_ETUDIANT = '12';
    assert.strictEqual(C.appelsMaxEntrainementEtudiant(), 12);
  } finally {
    if (avant === undefined) delete process.env.DEVOIR_IA_APPELS_MAX_ENTRAINEMENT_ETUDIANT; else process.env.DEVOIR_IA_APPELS_MAX_ENTRAINEMENT_ETUDIANT = avant;
  }
  assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(C.jourIa()), C.jourIa());
  assert.ok(!/erreur|faux|interdit/i.test(C.MESSAGE_PLAFOND_IA_ETUDIANT), 'message bienveillant');
});

Promise.all(enAttente).then(() => console.log('\n' + passes + ' tests passés'));
