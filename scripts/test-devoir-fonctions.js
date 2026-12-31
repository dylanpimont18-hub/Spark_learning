// Tests des Cloud Functions du module devoir contre les émulateurs (API appelable, sans navigateur).
// Vérifie ce que le serveur décide seul : accès, tirage, temps, statuts, quotas.
// Lancement : node scripts/devoir-emulateurs.js test fonctions
const assert = require('assert');
const E = require('./lib/devoir-emulateur.js');
const Moteur = require('../js/devoir/devoirEngine.js');

// Par défaut l'épreuve est lancée aussitôt ouverte (les étudiants démarrent en entrant) ;
// { attente: true } laisse la session en salle d'attente.
// Sans { unique: true }, la session simule une évaluation créée avant le bloc réponse unique
// (2026-12-04) : quatre blocs de calcul, ce que suppose la plupart des scénarios ci-dessous.
async function ouvrirSession(prof, exercices, options) {
  const opt = Object.assign({}, options || {});
  const attente = opt.attente === true;
  const unique = opt.unique === true;
  delete opt.attente;
  delete opt.unique;
  const c = await E.appeler('createSession', Object.assign({
    titre: 'Devoir de test', classe_id: 'classe-demo', exercice_ids: exercices.map((x) => x.id)
  }, opt), prof.jeton);
  assert.ok(c.ok, 'createSession : ' + c.message);
  if (!unique) assert.ok((await E.majChamps('devoir_sessions/' + c.resultat.session_id, { format_reponse: null })).ok, 'session à l\'ancien format');
  const o = await E.appeler('updateSession', { session_id: c.resultat.session_id, action: 'ouvrir' }, prof.jeton);
  assert.ok(o.ok, 'ouverture : ' + o.message);
  if (!attente) {
    const l = await E.appeler('updateSession', { session_id: c.resultat.session_id, action: 'lancer' }, prof.jeton);
    assert.ok(l.ok, 'lancement : ' + l.message);
  }
  return { sessionId: c.resultat.session_id, code: o.resultat.code, avertissement: c.resultat.avertissement };
}

async function entrer(code, etudiantId) {
  const u = await E.connexionAnonyme();
  const r = await E.appeler('joinSession', { code, etudiant_id: etudiantId }, u.jeton);
  assert.ok(r.ok, 'joinSession ' + etudiantId + ' : ' + r.message);
  return Object.assign(u, { copieId: r.resultat.copie_id, etudiantId });
}

async function copie(id) { return (await E.lire('devoir_copies/' + id)).donnees; }
async function prive(id) { return (await E.lire('devoir_copies_prive/' + id)).donnees; }
async function evenements(copieId) { return (await E.chercher('devoir_evenements', 'copie_id', copieId)).docs; }

async function suiteAttente(test, prof, exercices) {
  console.log('Salle d\'attente — choix de la classe, noms, lancement par l\'enseignant');
  let s, alice, bilal;
  await test('la liste des classes ne montre que celles qui ont un devoir ouvert', async () => {
    const u = await E.connexionAnonyme();
    const avant = (await E.appeler('listOpenClasses', {}, u.jeton)).resultat.classes;
    s = await ouvrirSession(prof, exercices, { attente: true });
    const apres = (await E.appeler('listOpenClasses', {}, u.jeton)).resultat.classes;
    assert.ok(apres.some((c) => c.id === 'classe-demo'), 'classe proposée');
    assert.ok(apres.every((c) => Object.keys(c).sort().join() === 'id,nom'), 'ni étudiants ni code dans la liste');
    assert.ok(apres.length >= avant.length);
    assert.strictEqual((await E.appeler('listOpenClasses', {})).code, 'UNAUTHENTICATED');
  });
  await test('un code valide avec la mauvaise classe est refusé comme un mauvais code', async () => {
    const u = await E.connexionAnonyme();
    const r = await E.appeler('joinSession', { code: s.code, classe_id: 'autre-classe' }, u.jeton);
    assert.strictEqual(r.code, 'NOT_FOUND');
    assert.strictEqual(r.message, 'Code invalide ou session fermée.');
    const ok = await E.appeler('joinSession', { code: s.code, classe_id: 'classe-demo' }, u.jeton);
    assert.strictEqual(ok.resultat.etape, 'choix');
    assert.strictEqual(ok.resultat.session.lancee, false);
  });
  await test('avant le lancement : la copie porte le nom, sans exercice, sans minuteur, sans partie privée', async () => {
    alice = await entrer(s.code, 'etu-01');
    bilal = await entrer(s.code, 'etu-02');
    const c = await copie(alice.copieId);
    assert.strictEqual(c.statut, 'en_attente');
    assert.strictEqual(c.nom, 'Alice M.');
    assert.deepStrictEqual(c.attributions, []);
    assert.strictEqual(c.debut, null);
    assert.strictEqual(c.fin, null);
    assert.strictEqual(await prive(alice.copieId), null);
    const lu = await E.lire('devoir_copies/' + alice.copieId, alice.jeton);
    assert.ok(lu.ok, 'l\'étudiant lit sa copie en attente');
    assert.ok(!(await E.lire('devoir_copies/' + alice.copieId, bilal.jeton)).ok, 'pas celle du voisin');
  });
  await test('en attente : aucun brouillon, aucun rendu, aucun incident n\'est accepté', async () => {
    const b = await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: 'x', blocs: {} }, alice.jeton);
    assert.strictEqual(b.resultat.enregistre, false);
    const r = await E.appeler('submitCopy', { copie_id: alice.copieId }, alice.jeton);
    assert.strictEqual(r.resultat.statut, 'en_attente');
    await E.appeler('logEvent', { copie_id: alice.copieId, type: 'focus_perdu', source: 'blur' }, alice.jeton);
    await E.appeler('logEvent', { copie_id: alice.copieId, type: 'focus_revenu', duree_ms: 9000 }, alice.jeton);
    const c = await copie(alice.copieId);
    assert.strictEqual(c.statut, 'en_attente');
    assert.strictEqual(c.changements_utilises, 0);
  });
  await test('l\'étudiant qui s\'est trompé de nom le rend lui-même ; un autre ne le peut pas', async () => {
    const carla = await entrer(s.code, 'etu-03');
    assert.strictEqual((await E.appeler('leaveWaiting', { copie_id: carla.copieId }, alice.jeton)).code, 'PERMISSION_DENIED');
    assert.ok((await E.appeler('leaveWaiting', { copie_id: carla.copieId }, carla.jeton)).ok);
    assert.strictEqual(await copie(carla.copieId), null);
    const liste = (await E.appeler('joinSession', { code: s.code }, carla.jeton)).resultat.etudiants;
    assert.strictEqual(liste.find((x) => x.id === 'etu-03').pris, false, 'le nom est de nouveau libre');
    assert.strictEqual(liste.find((x) => x.id === 'etu-01').pris, true);
  });
  await test('seul l\'enseignant lance ; le lancement tire les exercices et donne la même fin à tous', async () => {
    assert.strictEqual((await E.appeler('updateSession', { session_id: s.sessionId, action: 'lancer' }, alice.jeton)).code, 'PERMISSION_DENIED');
    const l = await E.appeler('updateSession', { session_id: s.sessionId, action: 'lancer' }, prof.jeton);
    assert.ok(l.ok, l.message);
    assert.strictEqual(l.resultat.copies_lancees, 2);
    const a = await copie(alice.copieId);
    const b = await copie(bilal.copieId);
    assert.strictEqual(a.statut, 'connecte');
    assert.strictEqual(a.attributions.length, 3);
    assert.strictEqual(String(a.fin), String(b.fin), 'même heure de fin');
    assert.ok(Math.abs(new Date(a.fin).getTime() - Date.now() - 60 * 60000) < 15000, 'fin = lancement + 60 min');
    assert.strictEqual(Object.keys((await prive(alice.copieId)).attributions).length, 3);
    assert.ok((await evenements(alice.copieId)).some((e) => e.type === 'depart'));
    assert.strictEqual((await E.appeler('updateSession', { session_id: s.sessionId, action: 'lancer' }, prof.jeton)).code, 'FAILED_PRECONDITION');
  });
  await test('entré juste après le lancement : même fin que la classe, sans message de retard', async () => {
    const dina = await entrer(s.code, 'etu-04');
    const d = await copie(dina.copieId);
    assert.strictEqual(d.statut, 'connecte');
    assert.strictEqual(d.attributions.length, 3);
    assert.strictEqual(d.fin.getTime(), (await copie(alice.copieId)).fin.getTime(), 'même heure de fin que ceux qui attendaient');
    assert.deepStrictEqual([d.message, d.retard_ms], [null, undefined]);
  });
  await test('retardataire : il compose sur le temps restant et finit en même temps que la classe', async () => {
    // Simule un lancement vieux de 10 minutes : il reste 50 minutes à toute la classe.
    const lancement = Date.now() - 10 * 60000;
    const finClasse = new Date(lancement + 60 * 60000);
    await E.majChamps('devoir_sessions/' + s.sessionId, { lancee_a: new Date(lancement), fin_prevue: finClasse });
    await E.majChamps('devoir_copies/' + alice.copieId, { fin: finClasse });
    const u = await E.connexionAnonyme();
    const annonce = (await E.appeler('joinSession', { code: s.code }, u.jeton)).resultat.session;
    assert.strictEqual(annonce.lancee, true);
    assert.ok(annonce.reste_minutes === 49 || annonce.reste_minutes === 50, 'temps restant annoncé avant de confirmer son nom : ' + annonce.reste_minutes);
    const r = await E.appeler('joinSession', { code: s.code, etudiant_id: 'etu-07' }, u.jeton);
    assert.ok(r.ok, r.message);
    const g = await copie(r.resultat.copie_id);
    assert.strictEqual(g.statut, 'connecte');
    assert.strictEqual(g.fin.getTime(), finClasse.getTime(), 'fin commune, pas début + 60 min');
    assert.ok(g.fin.getTime() - g.debut.getTime() < 50 * 60000 + 1000 && g.fin.getTime() - g.debut.getTime() > 49 * 60000, 'il compose sur les 50 minutes restantes');
    assert.ok(g.retard_ms >= 10 * 60000 && g.retard_ms < 10 * 60000 + 20000, 'retard mesuré par le serveur : ' + g.retard_ms);
    assert.strictEqual(g.message.type, 'retard');
    assert.ok(/temps restant, soit 50 minutes/.test(g.message.texte) && /termine à la même heure/.test(g.message.texte), g.message.texte);
    assert.ok(!/trich|sanction|faute/i.test(g.message.texte), 'message sans reproche');
    const depart = (await evenements(r.resultat.copie_id)).find((e) => e.type === 'depart');
    assert.ok(/10 minutes après le lancement, 50 minutes pour composer/.test(depart.detail), depart.detail);
    // Le serveur applique cette fin : une saisie après l'heure commune est refusée.
    await E.majChamps('devoir_copies/' + r.resultat.copie_id, { fin: new Date(Date.now() - 60000) });
    const tard = await E.appeler('saveDraft', { copie_id: r.resultat.copie_id, attribution_id: g.attributions[0].id, blocs: { methode: 'trop tard' } }, u.jeton);
    assert.deepStrictEqual([tard.resultat.enregistre, tard.resultat.statut], [false, 'rendue_auto']);
  });
  await test('prolongation : la fin commune recule, un retardataire entré ensuite en profite comme les autres', async () => {
    const avant = (await E.lire('devoir_sessions/' + s.sessionId)).donnees.fin_prevue.getTime();
    assert.ok((await E.appeler('updateSession', { session_id: s.sessionId, action: 'prolonger', minutes: 5 }, prof.jeton)).ok);
    const apres = (await E.lire('devoir_sessions/' + s.sessionId)).donnees;
    assert.strictEqual(apres.fin_prevue.getTime() - avant, 5 * 60000);
    const h = await entrer(s.code, 'etu-08');
    const c = await copie(h.copieId);
    assert.strictEqual(c.fin.getTime(), apres.fin_prevue.getTime());
    assert.strictEqual(c.fin.getTime(), (await copie(alice.copieId)).fin.getTime(), 'toute la classe finit à la même heure');
    assert.ok(/soit 55 minutes/.test(c.message.texte), c.message.texte);
  });
  await test('temps de la classe écoulé : plus personne ne commence, et aucune copie fantôme ne prend le nom', async () => {
    await E.majChamps('devoir_sessions/' + s.sessionId, { fin_prevue: new Date(Date.now() - 1000) });
    const u = await E.connexionAnonyme();
    const liste = await E.appeler('joinSession', { code: s.code }, u.jeton);
    assert.strictEqual(liste.resultat.session.reste_minutes, 0);
    const r = await E.appeler('joinSession', { code: s.code, etudiant_id: 'etu-09' }, u.jeton);
    assert.strictEqual(r.code, 'FAILED_PRECONDITION');
    assert.ok(/temps de cette épreuve est écoulé/.test(r.message), r.message);
    assert.strictEqual(await copie(s.sessionId + '_etu-09'), null);
    const encore = (await E.appeler('joinSession', { code: s.code }, u.jeton)).resultat.etudiants;
    assert.strictEqual(encore.find((x) => x.id === 'etu-09').pris, false);
  });
  await test('fermer une session jamais lancée efface les copies en attente', async () => {
    const s2 = await ouvrirSession(prof, exercices, { attente: true });
    const e = await entrer(s2.code, 'etu-05');
    assert.ok((await E.appeler('updateSession', { session_id: s2.sessionId, action: 'fermer' }, prof.jeton)).ok);
    assert.strictEqual(await copie(e.copieId), null);
    await E.appeler('updateSession', { session_id: s.sessionId, action: 'fermer' }, prof.jeton);
  });
  await test('nom libéré en attente puis repris après le lancement : la copie démarre', async () => {
    const s3 = await ouvrirSession(prof, exercices, { attente: true });
    const f = await entrer(s3.code, 'etu-06');
    assert.ok((await E.appeler('releaseName', { copie_id: f.copieId }, prof.jeton)).ok);
    const l = await E.appeler('updateSession', { session_id: s3.sessionId, action: 'lancer' }, prof.jeton);
    assert.strictEqual(l.resultat.copies_lancees, 0, 'un nom libéré ne démarre pas tout seul');
    assert.strictEqual((await copie(f.copieId)).statut, 'en_attente');
    const g = await entrer(s3.code, 'etu-06');
    assert.strictEqual((await copie(g.copieId)).statut, 'connecte');
    await E.appeler('updateSession', { session_id: s3.sessionId, action: 'fermer' }, prof.jeton);
  });
}

async function suiteMvp2(test, prof, exercices, classe) {
  console.log('MVP-2 — sessions');
  await test('seul l\'enseignant crée et pilote une session', async () => {
    const etu = await E.connexionAnonyme();
    const donnees = { titre: 'X', classe_id: 'classe-demo', exercice_ids: exercices.map((x) => x.id) };
    assert.strictEqual((await E.appeler('createSession', donnees, etu.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('createSession', donnees, null)).code, 'UNAUTHENTICATED');
    assert.strictEqual((await E.appeler('updateSession', { session_id: 'x', action: 'ouvrir' }, etu.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('releaseName', { copie_id: 'x' }, etu.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('syncSession', { session_id: 'x' }, etu.jeton)).code, 'PERMISSION_DENIED');
  });
  await test('valeurs par défaut du cahier des charges : 3 exercices, 60 min, 2 remplacements, 2 s', async () => {
    const s = await ouvrirSession(prof, exercices);
    const d = (await E.lire('devoir_sessions/' + s.sessionId)).donnees;
    assert.deepStrictEqual([d.exercices_par_etudiant, d.duree_minutes, d.quota_remplacements, d.delai_perte_focus_ms], [3, 60, 2, 2000]);
    assert.strictEqual(d.etudiants.length, 11);
    assert.ok(/^[A-Z2-9]{6}$/.test(d.code));
    assert.strictEqual(s.avertissement, null);
    await E.appeler('updateSession', { session_id: s.sessionId, action: 'fermer' }, prof.jeton);
  });
  await test('avertit si la sélection ne couvre pas les remplacements ; refuse si elle est trop petite', async () => {
    const petit = await E.appeler('createSession', { titre: 'Petit', classe_id: 'classe-demo', exercice_ids: exercices.slice(0, 4).map((x) => x.id) }, prof.jeton);
    assert.ok(petit.ok && /remplacement/.test(petit.resultat.avertissement));
    const trop = await E.appeler('createSession', { titre: 'Trop petit', classe_id: 'classe-demo', exercice_ids: exercices.slice(0, 2).map((x) => x.id) }, prof.jeton);
    assert.strictEqual(trop.code, 'FAILED_PRECONDITION');
    assert.ok((await E.appeler('updateSession', { session_id: petit.resultat.session_id, action: 'supprimer' }, prof.jeton)).ok);
  });

  console.log('MVP-2 — entrée');
  const s = await ouvrirSession(prof, exercices);
  await test('code invalide, ou session encore en brouillon : même message neutre', async () => {
    const u = await E.connexionAnonyme();
    const brouillon = await E.appeler('createSession', { titre: 'B', classe_id: 'classe-demo', exercice_ids: exercices.map((x) => x.id) }, prof.jeton);
    const faux = await E.appeler('joinSession', { code: 'ZZZZZZ' }, u.jeton);
    assert.strictEqual(faux.code, 'NOT_FOUND');
    assert.strictEqual(faux.message, 'Code invalide ou session fermée.');
    assert.strictEqual((await E.appeler('joinSession', { code: '' }, u.jeton)).message, faux.message);
    assert.strictEqual((await E.appeler('joinSession', { code: s.code }, null)).code, 'UNAUTHENTICATED');
    await E.appeler('updateSession', { session_id: brouillon.resultat.session_id, action: 'supprimer' }, prof.jeton);
  });
  await test('le code donne la liste des noms de la classe, aucun pris', async () => {
    const u = await E.connexionAnonyme();
    const r = await E.appeler('joinSession', { code: s.code.toLowerCase() }, u.jeton);
    assert.strictEqual(r.resultat.etape, 'choix');
    assert.strictEqual(r.resultat.etudiants.length, 11);
    assert.ok(r.resultat.etudiants.every((x) => x.pris === false && Object.keys(x).sort().join() === 'id,nom,pris'));
  });

  const etudiants = [];
  await test('11 étudiants entrent : 3 exercices distincts chacun, variantes tirées par le serveur', async () => {
    for (const e of classe.etudiants) etudiants.push(await entrer(s.code, e.id));
    assert.strictEqual(new Set(etudiants.map((x) => x.copieId)).size, 11);
    const signatures = new Set();
    for (const etu of etudiants) {
      const c = await copie(etu.copieId);
      const p = await prive(etu.copieId);
      assert.strictEqual(c.statut, 'connecte');
      assert.strictEqual(c.attributions.length, 3);
      const exIds = c.attributions.map((a) => p.attributions[a.id].exercice_id);
      assert.strictEqual(new Set(exIds).size, 3, 'exercices distincts');
      c.attributions.forEach((a) => {
        const pa = p.attributions[a.id];
        assert.ok(typeof pa.corrige.valeur === 'number' && isFinite(pa.corrige.valeur));
        assert.ok(a.enonce.indexOf('{{') === -1, 'énoncé instancié');
        signatures.add(pa.exercice_id + JSON.stringify(pa.valeurs));
      });
      assert.strictEqual(Math.round((c.fin - c.debut) / 60000), 60);
    }
    assert.ok(signatures.size > 20, 'les variantes diffèrent d\'un étudiant à l\'autre (' + signatures.size + ' distinctes sur 33)');
  });
  await test('un exercice à ligne de catalogue est stocké sans tableau imbriqué et tiré correctement', async () => {
    const brut = (await E.lire('devoir_exercices/demo-surface')).donnees;
    const lignes = brut.parametres.find((p) => p.nom === 'mur').lignes;
    assert.ok(lignes.every((l) => !Array.isArray(l) && Array.isArray(l.v)), 'lignes stockées sous la forme { v: [..] }');
    const s = await ouvrirSession(prof, exercices.filter((x) => x.id === 'demo-surface'), { exercices_par_etudiant: 1 });
    const etu = await entrer(s.code, 'etu-01');
    const c = await copie(etu.copieId);
    const p = await prive(etu.copieId);
    assert.strictEqual(c.attributions.length, 1);
    assert.ok(/Un mur (de refend|de façade|pignon) mesure/.test(c.attributions[0].enonce), c.attributions[0].enonce);
    const v = p.attributions[c.attributions[0].id].valeurs;
    assert.ok([2.5, 2.7, 3].indexOf(v.h) !== -1, 'hauteur prise dans la ligne tirée : ' + JSON.stringify(v));
    await E.appeler('updateSession', { session_id: s.sessionId, action: 'fermer' }, prof.jeton);
  });
  await test('un nom déjà pris est signalé et refusé à un autre poste', async () => {
    const u = await E.connexionAnonyme();
    const liste = await E.appeler('joinSession', { code: s.code }, u.jeton);
    assert.ok(liste.resultat.etudiants.every((x) => x.pris === true));
    assert.strictEqual((await E.appeler('joinSession', { code: s.code, etudiant_id: 'etu-01' }, u.jeton)).code, 'ALREADY_EXISTS');
    assert.strictEqual((await E.appeler('joinSession', { code: s.code, etudiant_id: 'inconnu' }, u.jeton)).code, 'NOT_FOUND');
  });

  console.log('MVP-2 — brouillon');
  const alice = etudiants[0];
  const bilal = etudiants[1];
  let attAlice;
  await test('le brouillon est enregistré, versionné, et la copie passe « en cours »', async () => {
    attAlice = (await copie(alice.copieId)).attributions;
    const r1 = await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: attAlice[0].id, blocs: { methode: 'R = U / I' }, exercice_courant: attAlice[0].id }, alice.jeton);
    assert.deepStrictEqual([r1.resultat.enregistre, r1.resultat.version, r1.resultat.statut], [true, 1, 'en_cours']);
    const r2 = await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: attAlice[0].id, blocs: { methode: 'R = U / I', calcul: '230 / 5' } }, alice.jeton);
    assert.strictEqual(r2.resultat.version, 2);
    const identique = await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: attAlice[0].id, blocs: { methode: 'R = U / I', calcul: '230 / 5' } }, alice.jeton);
    assert.deepStrictEqual([identique.resultat.enregistre, identique.resultat.version], [false, 2]);
    const c = await copie(alice.copieId);
    assert.strictEqual(c.reponses[attAlice[0].id].blocs.calcul, '230 / 5');
    assert.ok(Math.abs(r2.resultat.maintenant - Date.now()) < 5000, 'heure serveur renvoyée');
  });
  await test('l\'historique de brouillon garde les 5 dernières versions, côté enseignant seulement', async () => {
    for (let i = 0; i < 6; i++) {
      await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: attAlice[1].id, blocs: { methode: 'version ' + i } }, alice.jeton);
    }
    const h = (await prive(alice.copieId)).historique[attAlice[1].id];
    assert.strictEqual(h.length, 5);
    assert.strictEqual(h[4].blocs.methode, 'version 5');
    assert.strictEqual((await copie(alice.copieId)).historique, undefined);
  });
  await test('refus : copie d\'un autre, bloc inconnu, texte trop long, exercice étranger', async () => {
    const base = { copie_id: alice.copieId, attribution_id: attAlice[0].id };
    assert.strictEqual((await E.appeler('saveDraft', Object.assign({}, base, { blocs: { methode: 'triche' } }), bilal.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('saveDraft', { copie_id: 'inexistante', attribution_id: 'x', blocs: {} }, alice.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('saveDraft', Object.assign({}, base, { blocs: { note: '20' } }), alice.jeton)).code, 'INVALID_ARGUMENT');
    assert.strictEqual((await E.appeler('saveDraft', Object.assign({}, base, { blocs: { methode: 'x'.repeat(2001) } }), alice.jeton)).code, 'INVALID_ARGUMENT');
    const attBilal = (await copie(bilal.copieId)).attributions[0].id;
    assert.strictEqual((await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: attBilal, blocs: { methode: 'x' } }, alice.jeton)).code, 'NOT_FOUND');
    assert.strictEqual((await E.appeler('submitCopy', { copie_id: alice.copieId }, bilal.jeton)).code, 'PERMISSION_DENIED');
  });

  console.log('MVP-2 — reconnexion');
  await test('même navigateur : la reconnexion reprend la même copie, réponses comprises', async () => {
    const r = await E.appeler('joinSession', { code: s.code }, alice.jeton);
    assert.deepStrictEqual([r.resultat.etape, r.resultat.copie_id], ['copie', alice.copieId]);
    const c = await copie(alice.copieId);
    assert.strictEqual(c.reponses[attAlice[0].id].blocs.methode, 'R = U / I');
    assert.strictEqual(c.exercice_courant, attAlice[0].id);
    assert.ok((await evenements(alice.copieId)).some((e) => e.type === 'reconnect'));
  });
  await test('autre poste : après libération du nom, la copie est reprise là où elle en était', async () => {
    const autrePoste = await E.connexionAnonyme();
    assert.strictEqual((await E.appeler('joinSession', { code: s.code, etudiant_id: alice.etudiantId }, autrePoste.jeton)).code, 'ALREADY_EXISTS');
    assert.ok((await E.appeler('releaseName', { copie_id: alice.copieId }, prof.jeton)).ok);
    const liste = await E.appeler('joinSession', { code: s.code }, autrePoste.jeton);
    assert.strictEqual(liste.resultat.etudiants.find((x) => x.id === alice.etudiantId).pris, false);
    const r = await E.appeler('joinSession', { code: s.code, etudiant_id: alice.etudiantId }, autrePoste.jeton);
    assert.strictEqual(r.resultat.copie_id, alice.copieId);
    const c = await copie(alice.copieId);
    assert.strictEqual(c.uid, autrePoste.uid);
    assert.strictEqual(c.reponses[attAlice[0].id].blocs.calcul, '230 / 5');
    assert.strictEqual(c.attributions.length, 3, 'pas de nouveau tirage');
    // L'ancien poste a perdu la main ; le nouveau continue.
    assert.strictEqual((await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: attAlice[0].id, blocs: { methode: 'ancien poste' } }, alice.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.lire('devoir_copies/' + alice.copieId, alice.jeton)).statut, 403);
    alice.jeton = autrePoste.jeton; alice.uid = autrePoste.uid;
    assert.ok((await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: attAlice[0].id, blocs: { methode: 'R = U / I', calcul: '230 / 5', resultat: '46' } }, alice.jeton)).resultat.enregistre);
  });

  console.log('MVP-2 — minuteur et rendu (heure du serveur)');
  await test('prolonger ajoute des minutes aux copies en cours', async () => {
    const avant = (await copie(bilal.copieId)).fin.getTime();
    const r = await E.appeler('updateSession', { session_id: s.sessionId, action: 'prolonger', minutes: 10 }, prof.jeton);
    assert.strictEqual(r.resultat.copies_prolongees, 11);
    assert.strictEqual((await copie(bilal.copieId)).fin.getTime() - avant, 600000);
  });
  await test('rendu anticipé : copie figée, plus aucune modification', async () => {
    const r = await E.appeler('submitCopy', { copie_id: alice.copieId, brouillons: { [attAlice[2].id]: { methode: 'dernière saisie' } } }, alice.jeton);
    assert.strictEqual(r.resultat.statut, 'rendue');
    const c = await copie(alice.copieId);
    assert.strictEqual(c.statut, 'rendue');
    assert.ok(c.attributions.every((a) => a.statut === 'rendue'));
    assert.strictEqual(c.reponses[attAlice[2].id].blocs.methode, 'dernière saisie', 'la dernière saisie jointe au rendu est conservée');
    const apres = await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: attAlice[0].id, blocs: { methode: 'après coup' } }, alice.jeton);
    assert.deepStrictEqual([apres.resultat.enregistre, apres.resultat.statut], [false, 'rendue']);
    assert.strictEqual((await copie(alice.copieId)).reponses[attAlice[0].id].blocs.methode, 'R = U / I');
    assert.strictEqual((await E.appeler('submitCopy', { copie_id: alice.copieId }, alice.jeton)).resultat.statut, 'rendue');
    assert.ok((await evenements(alice.copieId)).some((e) => e.type === 'submit'));
  });
  await test('un rendu « automatique » demandé avant l\'heure est refusé par le serveur', async () => {
    const r = await E.appeler('submitCopy', { copie_id: bilal.copieId, auto: true }, bilal.jeton);
    assert.strictEqual(r.resultat.trop_tot, true);
    assert.strictEqual((await copie(bilal.copieId)).statut, 'connecte');
  });
  await test('temps écoulé : l\'enregistrement est refusé et la copie rendue automatiquement', async () => {
    const att = (await copie(bilal.copieId)).attributions[0].id;
    await E.appeler('saveDraft', { copie_id: bilal.copieId, attribution_id: att, blocs: { methode: 'dans les temps' } }, bilal.jeton);
    await E.majChamps('devoir_copies/' + bilal.copieId, { fin: new Date(Date.now() - 60000) });   // simule 1 h plus tard
    const r = await E.appeler('saveDraft', { copie_id: bilal.copieId, attribution_id: att, blocs: { methode: 'hors délai' } }, bilal.jeton);
    assert.deepStrictEqual([r.resultat.enregistre, r.resultat.statut], [false, 'rendue_auto']);
    const c = await copie(bilal.copieId);
    assert.strictEqual(c.statut, 'rendue_auto');
    assert.strictEqual(c.reponses[att].blocs.methode, 'dans les temps');
    assert.ok((await evenements(bilal.copieId)).some((e) => e.type === 'timeout'));
  });
  await test('rendu à zéro : la saisie arrivée dans la tolérance réseau est gardée, statut rendue_auto', async () => {
    const chloe = etudiants[2];
    const att = (await copie(chloe.copieId)).attributions[0].id;
    await E.majChamps('devoir_copies/' + chloe.copieId, { fin: new Date(Date.now() - 1000) });
    const r = await E.appeler('submitCopy', { copie_id: chloe.copieId, auto: true, brouillons: { [att]: { methode: 'écrit à la dernière seconde' } } }, chloe.jeton);
    assert.strictEqual(r.resultat.statut, 'rendue_auto');
    assert.strictEqual((await copie(chloe.copieId)).reponses[att].blocs.methode, 'écrit à la dernière seconde');
  });
  await test('étudiant parti sans rendre : le tableau de bord déclenche le rendu automatique', async () => {
    const dimitri = etudiants[3];
    await E.majChamps('devoir_copies/' + dimitri.copieId, { fin: new Date(Date.now() - 60000) });
    const r = await E.appeler('syncSession', { session_id: s.sessionId }, prof.jeton);
    assert.strictEqual(r.resultat.copies_rendues_auto, 1);
    assert.strictEqual((await copie(dimitri.copieId)).statut, 'rendue_auto');
  });
  await test('reconnexion après la fin du temps : la copie est rendue, pas rouverte', async () => {
    const emma = etudiants[4];
    await E.majChamps('devoir_copies/' + emma.copieId, { fin: new Date(Date.now() - 60000) });
    const r = await E.appeler('joinSession', { code: s.code }, emma.jeton);
    assert.strictEqual(r.resultat.copie_id, emma.copieId);
    assert.strictEqual((await copie(emma.copieId)).statut, 'rendue_auto');
  });
  // Ajoutés le 2026-12-15 (plus aucune saisie perdue en fin d'épreuve), non exécutés à l'écriture :
  // Java absent du poste.
  await test('copie rendue par le balayage : la dernière saisie de la page arrive dans les 90 s et est gardée', async () => {
    const dimitri = etudiants[3];
    const att = (await copie(dimitri.copieId)).attributions[0].id;
    // Close au temps écoulé il y a 5 s : la fenêtre de la dernière saisie (15 s sous l'émulateur,
    // DEVOIR_DELAI_BROUILLONS_FIN_MS ; 90 s en production) est encore ouverte.
    await E.majChamps('devoir_copies/' + dimitri.copieId, { fin: new Date(Date.now() - 5000), rendue_a: new Date(Date.now() - 5000) });
    const r = await E.appeler('submitCopy', { copie_id: dimitri.copieId, auto: true, brouillons: { [att]: { methode: 'saisie de la dernière minute' } } }, dimitri.jeton);
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual([r.resultat.statut, r.resultat.brouillons_appliques], ['rendue_auto', true]);
    const c = await copie(dimitri.copieId);
    assert.strictEqual(c.reponses[att].blocs.methode, 'saisie de la dernière minute');
    assert.ok((await evenements(dimitri.copieId)).some((e) => e.type === 'brouillons_fin'));
    // Le même envoi, répété (nouvel essai après une coupure) : déjà enregistré, confirmé.
    const bis = await E.appeler('submitCopy', { copie_id: dimitri.copieId, auto: true, brouillons: { [att]: { methode: 'saisie de la dernière minute' } } }, dimitri.jeton);
    assert.strictEqual(bis.resultat.brouillons_appliques, true);
  });
  await test('dernière saisie arrivée après les 90 s : refusée, la page le sait, l\'enseignant le voit au journal', async () => {
    const emma = etudiants[4];
    const att = (await copie(emma.copieId)).attributions[0].id;
    const avant = ((((await copie(emma.copieId)).reponses || {})[att] || {}).blocs || {}).methode;
    await E.majChamps('devoir_copies/' + emma.copieId, { fin: new Date(Date.now() - 5 * 60000), rendue_a: new Date(Date.now() - 5 * 60000) });
    const r = await E.appeler('submitCopy', { copie_id: emma.copieId, auto: true, brouillons: { [att]: { methode: 'beaucoup trop tard' } } }, emma.jeton);
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual([r.resultat.statut, r.resultat.brouillons_appliques], ['rendue_auto', false]);
    assert.strictEqual(((((await copie(emma.copieId)).reponses || {})[att] || {}).blocs || {}).methode, avant);
    assert.ok((await evenements(emma.copieId)).some((e) => e.type === 'brouillons_refuses'));
  });

  console.log('MVP-2 — passage complet');
  await test('les 11 étudiants passent le devoir de bout en bout', async () => {
    for (const etu of etudiants) {
      const c = await copie(etu.copieId);
      if (['connecte', 'en_cours'].indexOf(c.statut) === -1) continue;
      for (const a of c.attributions) {
        const r = await E.appeler('saveDraft', { copie_id: etu.copieId, attribution_id: a.id, exercice_courant: a.id, blocs: { methode: 'formule', calcul: 'calcul', resultat: '42', unite: 'W' } }, etu.jeton);
        assert.ok(r.ok && r.resultat.enregistre, 'saveDraft ' + etu.etudiantId + ' : ' + r.message);
      }
      assert.strictEqual((await E.appeler('submitCopy', { copie_id: etu.copieId }, etu.jeton)).resultat.statut, 'rendue');
    }
    const toutes = (await E.chercher('devoir_copies', 'session_id', s.sessionId)).docs;
    assert.strictEqual(toutes.length, 11);
    assert.ok(toutes.every((c) => c.statut === 'rendue' || c.statut === 'rendue_auto'), toutes.map((c) => c.statut).join());
    assert.strictEqual(toutes.filter((c) => c.statut === 'rendue').length, 7);
  });
  await test('fermeture : le code ne fonctionne plus, les copies restantes sont rendues', async () => {
    const s2 = await ouvrirSession(prof, exercices);
    const etu = await entrer(s2.code, 'etu-01');
    const r = await E.appeler('updateSession', { session_id: s2.sessionId, action: 'fermer' }, prof.jeton);
    assert.strictEqual(r.resultat.copies_rendues_auto, 1);
    assert.strictEqual((await copie(etu.copieId)).statut, 'rendue_auto');
    const u = await E.connexionAnonyme();
    assert.strictEqual((await E.appeler('joinSession', { code: s2.code }, u.jeton)).message, 'Code invalide ou session fermée.');
    assert.strictEqual((await E.lire('devoir_codes/' + s2.code)).ok, false);
    assert.strictEqual((await E.lire('devoir_copies/' + etu.copieId, etu.jeton)).statut, 200, 'l\'étudiant voit toujours l\'écran « copie rendue »');
  });
  await test('tirage : priorité aux exercices jamais faits lors d\'un devoir précédent', async () => {
    // etu-01 a déjà reçu 3 exercices au premier devoir, puis 3 au second : sur 6, tous sont vus.
    // etu-05 n'a fait que le premier devoir : il doit recevoir exactement les 3 autres.
    const s3 = await ouvrirSession(prof, exercices);
    const emma = etudiants[4];
    const avant = Object.values((await prive(emma.copieId)).attributions).map((a) => a.exercice_id);
    const etu = await entrer(s3.code, emma.etudiantId);
    const apres = Object.values((await prive(etu.copieId)).attributions).map((a) => a.exercice_id);
    assert.strictEqual(apres.filter((id) => avant.indexOf(id) !== -1).length, 0, 'aucun exercice déjà fait : ' + apres.join());
    await E.appeler('updateSession', { session_id: s3.sessionId, action: 'fermer' }, prof.jeton);
  });
  await test('limitation des tentatives : 5 codes faux bloquent ce poste, même avec le bon code', async () => {
    const s4 = await ouvrirSession(prof, exercices);
    const u = await E.connexionAnonyme();
    for (let i = 0; i < 5; i++) assert.strictEqual((await E.appeler('joinSession', { code: 'AAAAA' + i }, u.jeton)).code, 'NOT_FOUND');
    assert.strictEqual((await E.appeler('joinSession', { code: s4.code }, u.jeton)).code, 'RESOURCE_EXHAUSTED');
    const autre = await E.connexionAnonyme();
    assert.ok((await E.appeler('joinSession', { code: s4.code }, autre.jeton)).ok, 'les autres postes ne sont pas bloqués');
    await E.appeler('updateSession', { session_id: s4.sessionId, action: 'fermer' }, prof.jeton);
  });
  // Audit du 2026-12-08 : 300 faux codes venus de la même adresse (le réseau du lycée) ne doivent
  // pas empêcher toute la classe d'entrer avec le bon code d'une évaluation.
  await test('limitation par adresse : le bon code d\'une évaluation passe même quand l\'adresse est bloquée', async () => {
    const s5 = await ouvrirSession(prof, exercices);
    let ip = null;
    try {
      const u = await E.connexionAnonyme();
      assert.strictEqual((await E.appeler('joinSession', { code: 'ZZZZZZ' }, u.jeton)).code, 'NOT_FOUND');
      // Clé du compteur par adresse : empreinte de l'adresse vue par la fonction (session.ts :
      // HMAC-SHA256 avec le secret DEVOIR_SEL_IP, valeur factice écrite par devoir-emulateurs.js).
      const hash = (x) => 'ip_' + require('crypto').createHmac('sha256', 'sel-factice-emulateur').update(x).digest('hex').slice(0, 32);
      for (const adresse of ['127.0.0.1', '::1', '::ffff:127.0.0.1']) {
        if ((await E.lire('devoir_tentatives/' + hash(adresse))).ok) ip = { _id: hash(adresse) };
      }
      // L'émulateur ne transmet pas l'adresse du client (appel relayé en local) : sans compteur par
      // adresse, rien à vérifier ici ; en production, la règle s'applique (session.ts : joinSession).
      if (!ip) { console.log("        (adresse du client absente dans l'émulateur : vérification sautée)"); return; }
      const maintenant = Date.now();
      await E.majChamps('devoir_tentatives/' + ip._id, { echecs: Array.from({ length: 300 }, (_, i) => maintenant - i) });
      const v = await E.connexionAnonyme();
      assert.strictEqual((await E.appeler('joinSession', { code: 'ZZZZZY' }, v.jeton)).code, 'RESOURCE_EXHAUSTED', 'un faux code reste bloqué');
      const w = await E.connexionAnonyme();
      const bon = await E.appeler('joinSession', { code: s5.code }, w.jeton);
      assert.ok(bon.ok, 'bon code : ' + bon.message);
    } finally {
      if (ip) await E.supprimer('devoir_tentatives/' + ip._id);
      await E.appeler('updateSession', { session_id: s5.sessionId, action: 'fermer' }, prof.jeton);
    }
  });
  // Réveil anticipé (js/devoir/devoirEleve.js) : la page étudiant appelle ces fonctions avec
  // { ping: true } dès son ouverture, pour que le clic de l'étudiant ne paie pas leur démarrage.
  await test('réveil anticipé : { ping: true } répond aussitôt, sans compte, sans rien écrire ni compter', async () => {
    const REVEILLEES = ['listOpenClasses', 'joinSession', 'saveDraft', 'submitCopy', 'logEvent', 'joinTdSpace', 'startTdCopy', 'uploadCapture', 'nextTrainingExercise', 'getMyRank', 'startPromotion',
      // Panneau enseignant (2026-12-19) : réveillées à l'entrée dans « Devoirs » (DevoirAdmin.FONCTIONS_ENSEIGNANT).
      'saveCorrection', 'validateCorrection', 'queuePreCorrection', 'createSession', 'updateSession', 'syncSession'];
    for (const nom of REVEILLEES) {
      const r = await E.appeler(nom, { ping: true });
      assert.ok(r.ok, nom + ' : ' + r.message);
      assert.deepStrictEqual(r.resultat, { pong: true }, nom);
    }
    // 6 réveils sur joinSession depuis un même poste : ce ne sont pas des codes faux.
    const s5 = await ouvrirSession(prof, exercices);
    const u = await E.connexionAnonyme();
    for (let i = 0; i < 6; i++) assert.ok((await E.appeler('joinSession', { ping: true }, u.jeton)).ok);
    assert.ok((await E.appeler('joinSession', { code: s5.code }, u.jeton)).ok, 'le poste n\'est pas bloqué');
    // Seul ping === true réveille : toute autre valeur suit le chemin normal.
    assert.strictEqual((await E.appeler('listOpenClasses', { ping: 'oui' })).code, 'UNAUTHENTICATED');
    // Une fonction enseignant réveillée ne s'ouvre pas pour autant : sans ping, compte enseignant exigé.
    assert.notStrictEqual((await E.appeler('saveCorrection', { ping: 'oui' }, u.jeton)).ok, true, 'saveCorrection reste réservée à l\'enseignant');
    await E.appeler('updateSession', { session_id: s5.sessionId, action: 'fermer' }, prof.jeton);
  });
}

// ── MVP-3 : anti-triche ──────────────────────────────────────────────────────
// Délai de perte de focus ramené à 500 ms dans ces sessions pour garder des tests rapides ;
// la valeur par défaut (2 s) est vérifiée dans la suite de bout en bout.
const DELAI = 500;

async function sortir(etu, ms, source) {
  const c = await copie(etu.copieId);
  const att = c.exercice_courant;
  const depart = await E.appeler('logEvent', { copie_id: etu.copieId, type: 'focus_perdu', source: source || 'visibility_hidden', attribution_id: att }, etu.jeton);
  assert.ok(depart.ok, 'focus_perdu : ' + depart.message);
  await E.attendre(ms);
  const retour = await E.appeler('logEvent', { copie_id: etu.copieId, type: 'focus_revenu', source: source || 'visibility_hidden', attribution_id: att, duree_client_ms: 0 }, etu.jeton);
  assert.ok(retour.ok, 'focus_revenu : ' + retour.message);
  return retour.resultat;
}

function actives(c) { return c.attributions.filter((a) => a.statut === 'active'); }

async function suiteMvp3(test, prof, exercices) {
  console.log('MVP-3 — perte de focus');
  const s = await ouvrirSession(prof, exercices, { delai_perte_focus_ms: DELAI });
  const alice = await entrer(s.code, 'etu-01');
  let avant;
  await test('retour avant le délai : aucun incident, mais l\'absence brève est journalisée', async () => {
    avant = await copie(alice.copieId);
    await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: avant.attributions[0].id, blocs: { methode: 'ma réponse' } }, alice.jeton);
    const r = await sortir(alice, 50);
    assert.deepStrictEqual([r.incident, r.bref], [false, true]);
    const c = await copie(alice.copieId);
    assert.strictEqual(c.changements_utilises, 0);
    assert.strictEqual(actives(c).length, 3);
    assert.strictEqual(c.absence_depuis, null);
    const ev = (await evenements(alice.copieId)).filter((e) => e.type === 'visibility_hidden');
    assert.strictEqual(ev.length, 1);
    assert.deepStrictEqual([ev[0].bref, ev[0].incident], [true, false]);
    assert.ok(ev[0].duree_absence_ms >= 50 && ev[0].duree_absence_ms < DELAI, 'durée mesurée par le serveur : ' + ev[0].duree_absence_ms);
  });
  await test('absence au-delà du délai : l\'exercice en cours est invalidé et remplacé', async () => {
    const r = await sortir(alice, DELAI + 200);
    assert.deepStrictEqual([r.incident, r.effet, r.numero], [true, 'remplacement', 1]);
    const c = await copie(alice.copieId);
    const p = await prive(alice.copieId);
    const invalide = c.attributions.find((a) => a.id === avant.attributions[0].id);
    const remplacant = c.attributions.find((a) => a.remplace === invalide.id);
    assert.strictEqual(invalide.statut, 'invalidee');
    assert.ok(remplacant && remplacant.statut === 'active' && remplacant.rang === invalide.rang, 'remplaçant actif au même rang');
    assert.strictEqual(c.attributions.length, 4);
    assert.strictEqual(c.changements_utilises, 1);
    assert.strictEqual(c.exercice_courant, remplacant.id);
    assert.ok(/remplacé par un nouvel exercice/.test(c.message.texte) && /1 remplacement possible/.test(c.message.texte), c.message.texte);
    assert.ok(!/trich|fraud|sanction/i.test(c.message.texte), 'message sans accusation');
    const dejaLa = avant.attributions.map((a) => p.attributions[a.id].exercice_id);
    assert.ok(dejaLa.indexOf(p.attributions[remplacant.id].exercice_id) === -1, 'exercice non encore attribué à cet étudiant');
    assert.ok(typeof p.attributions[remplacant.id].corrige.valeur === 'number', 'corrigé du remplaçant calculé côté serveur');
    // Barème papier (2026-12-18) : le remplaçant est figé comme le tirage initial.
    const pr = p.attributions[remplacant.id];
    assert.strictEqual(pr.bareme_papier, true);
    assert.strictEqual(pr.bareme.reduce((t, k) => t + k.points, 0), 5);
    assert.ok(!remplacant.surlignage_note, 'un calcul n\'annonce plus le surlignage noté');
    assert.strictEqual(c.reponses[invalide.id].blocs.methode, 'ma réponse', 'réponses de l\'exercice invalidé archivées');
    const ev = (await evenements(alice.copieId)).find((e) => e.incident);
    assert.deepStrictEqual([ev.effet, ev.attribution_id, ev.remplacement_id, ev.annule], ['remplacement', invalide.id, remplacant.id, false]);
    assert.ok(ev.duree_absence_ms >= DELAI, 'durée ' + ev.duree_absence_ms);
  });
  await test('la copie de l\'étudiant n\'expose toujours ni corrigé ni barème après un remplacement', async () => {
    const brut = JSON.stringify((await E.lire('devoir_copies/' + alice.copieId, alice.jeton)).donnees);
    ['corrige', 'bareme', 'points', 'valeurs', 'exercice_id'].forEach((mot) => assert.ok(brut.indexOf('"' + mot) === -1, mot));
    assert.strictEqual((await E.lire('devoir_copies_prive/' + alice.copieId, alice.jeton)).statut, 403);
  });
  await test('on ne peut plus écrire dans un exercice invalidé', async () => {
    const r = await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: avant.attributions[0].id, blocs: { methode: 'trop tard' } }, alice.jeton);
    assert.strictEqual(r.resultat.enregistre, false);
    assert.strictEqual((await copie(alice.copieId)).reponses[avant.attributions[0].id].blocs.methode, 'ma réponse');
  });
  await test('2e incident : nouveau remplacement ; 3e incident : copie verrouillée, plus de remplacement', async () => {
    assert.deepStrictEqual((await sortir(alice, DELAI + 200, 'blur')).effet, 'remplacement');
    let c = await copie(alice.copieId);
    assert.strictEqual(c.changements_utilises, 2);
    assert.strictEqual(c.attributions.length, 5);
    assert.ok(/prochaine sortie/.test(c.message.texte));
    const r3 = await sortir(alice, DELAI + 200);
    assert.deepStrictEqual([r3.effet, r3.numero], ['verrouillage', 3]);
    c = await copie(alice.copieId);
    assert.strictEqual(c.statut, 'verrouillee');
    assert.strictEqual(c.attributions.length, 5, 'pas de 3e remplacement');
    assert.strictEqual(actives(c).length, 3);
    const types = (await evenements(alice.copieId)).filter((e) => e.incident).map((e) => e.type).sort();
    assert.deepStrictEqual(types, ['blur', 'visibility_hidden', 'visibility_hidden']);
  });
  await test('copie verrouillée : ni enregistrement ni rendu par l\'étudiant', async () => {
    const c = await copie(alice.copieId);
    const r = await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: actives(c)[0].id, blocs: { methode: 'x' } }, alice.jeton);
    assert.deepStrictEqual([r.resultat.enregistre, r.resultat.statut], [false, 'verrouillee']);
    assert.strictEqual((await E.appeler('submitCopy', { copie_id: alice.copieId }, alice.jeton)).resultat.statut, 'verrouillee');
    assert.strictEqual((await sortir(alice, DELAI + 200)).incident, false, 'plus d\'incident compté sur une copie verrouillée');
  });
  await test('l\'enseignant déverrouille la copie ; une nouvelle sortie la verrouille de nouveau', async () => {
    assert.strictEqual((await E.appeler('unlockCopy', { copie_id: alice.copieId }, alice.jeton)).code, 'PERMISSION_DENIED');
    assert.ok((await E.appeler('unlockCopy', { copie_id: alice.copieId }, prof.jeton)).ok);
    let c = await copie(alice.copieId);
    assert.strictEqual(c.statut, 'en_cours');
    assert.ok((await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: actives(c)[0].id, blocs: { methode: 'je continue' } }, alice.jeton)).resultat.enregistre);
    assert.strictEqual((await sortir(alice, DELAI + 200)).effet, 'verrouillage');
    assert.strictEqual((await E.appeler('unlockCopy', { copie_id: alice.copieId }, prof.jeton)).ok, true);
  });

  console.log('MVP-3 — annulation d\'un incident');
  await test('l\'incident le plus récent s\'annule en premier ; le verrouillage annulé rouvre la copie', async () => {
    const incidents = (await evenements(alice.copieId)).filter((e) => e.incident && !e.annule).sort((a, b) => a.numero - b.numero);
    assert.deepStrictEqual(incidents.map((e) => e.numero), [1, 2, 3, 4]);
    assert.strictEqual((await E.appeler('cancelIncident', { evenement_id: incidents[0]._id }, alice.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('cancelIncident', { evenement_id: incidents[0]._id }, prof.jeton)).code, 'FAILED_PRECONDITION');
    await E.appeler('unlockCopy', { copie_id: alice.copieId }, prof.jeton).catch(() => {});
    // On reverrouille pour vérifier que l'annulation du dernier incident rouvre bien la copie.
    await E.majChamps('devoir_copies/' + alice.copieId, { statut: 'verrouillee' });
    const r = await E.appeler('cancelIncident', { evenement_id: incidents[3]._id }, prof.jeton);
    assert.ok(r.ok, r.message);
    let c = await copie(alice.copieId);
    assert.deepStrictEqual([c.statut, c.changements_utilises], ['en_cours', 3]);
    assert.ok((await E.appeler('cancelIncident', { evenement_id: incidents[2]._id }, prof.jeton)).ok);
    assert.strictEqual((await E.appeler('cancelIncident', { evenement_id: incidents[2]._id }, prof.jeton)).code, 'FAILED_PRECONDITION', 'déjà annulé');
  });
  await test('remplacement annulé : l\'exercice d\'origine redevient actif, le remplaçant est conservé non noté', async () => {
    const incidents = (await evenements(alice.copieId)).filter((e) => e.incident && !e.annule).sort((a, b) => a.numero - b.numero);
    assert.deepStrictEqual(incidents.map((e) => e.numero), [1, 2]);
    assert.ok((await E.appeler('cancelIncident', { evenement_id: incidents[1]._id }, prof.jeton)).ok);
    assert.ok((await E.appeler('cancelIncident', { evenement_id: incidents[0]._id }, prof.jeton)).ok);
    const c = await copie(alice.copieId);
    assert.strictEqual(c.changements_utilises, 0);
    const origine = c.attributions.find((a) => a.id === avant.attributions[0].id);
    assert.strictEqual(origine.statut, 'active');
    assert.strictEqual(origine.motif, undefined);
    assert.strictEqual(c.exercice_courant, origine.id);
    assert.strictEqual(c.attributions.filter((a) => a.statut === 'remplacement_annule').length, 2);
    assert.deepStrictEqual(actives(c).map((a) => a.id).sort(), avant.attributions.map((a) => a.id).sort(), 'retour aux 3 exercices du départ');
    assert.strictEqual(c.reponses[origine.id].blocs.methode, 'ma réponse');
    assert.ok(/retrouvez l'exercice précédent/.test(c.message.texte));
    assert.ok((await evenements(alice.copieId)).filter((e) => e.type === 'incident_annule').length === 4);
  });
  await test('annulation après le rendu : l\'exercice invalidé est rétabli comme rendu', async () => {
    const bilal = await entrer(s.code, 'etu-02');
    const c0 = await copie(bilal.copieId);
    await sortir(bilal, DELAI + 200);
    await E.appeler('submitCopy', { copie_id: bilal.copieId }, bilal.jeton);
    const incident = (await evenements(bilal.copieId)).find((e) => e.incident);
    assert.ok((await E.appeler('cancelIncident', { evenement_id: incident._id }, prof.jeton)).ok);
    const c = await copie(bilal.copieId);
    assert.strictEqual(c.statut, 'rendue');
    assert.strictEqual(c.attributions.find((a) => a.id === c0.attributions[0].id).statut, 'rendue');
    assert.strictEqual(c.attributions.find((a) => a.remplace === c0.attributions[0].id).statut, 'remplacement_annule');
  });

  console.log('MVP-3 — collage, cas limites');
  const chloe = await entrer(s.code, 'etu-03');
  await test('un collage ou un glisser-déposer bloqué est journalisé et compté', async () => {
    const att = (await copie(chloe.copieId)).attributions[0].id;
    assert.ok((await E.appeler('logEvent', { copie_id: chloe.copieId, type: 'paste_blocked', attribution_id: att, bloc: 'calcul' }, chloe.jeton)).ok);
    assert.ok((await E.appeler('logEvent', { copie_id: chloe.copieId, type: 'drop_blocked', attribution_id: att, bloc: 'methode' }, chloe.jeton)).ok);
    assert.strictEqual((await copie(chloe.copieId)).collages_bloques, 2);
    const ev = (await evenements(chloe.copieId)).filter((e) => /_blocked$/.test(e.type));
    assert.deepStrictEqual(ev.map((e) => e.type).sort(), ['drop_blocked', 'paste_blocked']);
    assert.ok(ev.every((e) => e.attribution_id === att && e.horodatage instanceof Date));
    assert.strictEqual((await copie(chloe.copieId)).changements_utilises, 0, 'un collage ne remplace pas l\'exercice');
  });
  await test('refus : événement sur la copie d\'un autre, type inconnu, fonctions de l\'enseignant', async () => {
    assert.strictEqual((await E.appeler('logEvent', { copie_id: chloe.copieId, type: 'paste_blocked' }, alice.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('logEvent', { copie_id: chloe.copieId, type: 'focus_revenu', duree_client_ms: 9000 }, alice.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('logEvent', { copie_id: chloe.copieId, type: 'submit' }, chloe.jeton)).code, 'INVALID_ARGUMENT');
    assert.strictEqual((await E.appeler('replaceAssignment', { copie_id: chloe.copieId, attribution_id: 'x' }, chloe.jeton)).code, 'PERMISSION_DENIED');
  });
  await test('signal de départ perdu : la durée déclarée au retour suffit à déclencher l\'incident', async () => {
    const r = await E.appeler('logEvent', { copie_id: chloe.copieId, type: 'focus_revenu', source: 'blur', duree_client_ms: 4000 }, chloe.jeton);
    assert.deepStrictEqual([r.resultat.incident, r.resultat.effet], [true, 'remplacement']);
    assert.strictEqual((await evenements(chloe.copieId)).find((e) => e.incident).duree_absence_ms, 4000);
  });
  await test('onglet quitté puis fermé : l\'absence est soldée à la reconnexion', async () => {
    const dimitri = await entrer(s.code, 'etu-04');
    await E.appeler('logEvent', { copie_id: dimitri.copieId, type: 'focus_perdu', source: 'visibility_hidden' }, dimitri.jeton);
    assert.ok((await copie(dimitri.copieId)).absence_depuis instanceof Date, 'le tableau de bord voit l\'absence en cours');
    await E.attendre(DELAI + 200);
    await E.appeler('joinSession', { code: s.code, absence_client_ms: 61000 }, dimitri.jeton);
    const c = await copie(dimitri.copieId);
    assert.strictEqual(c.changements_utilises, 1);
    assert.strictEqual(c.absence_depuis, null);
    const ev = await evenements(dimitri.copieId);
    assert.strictEqual(ev.find((e) => e.type === 'reconnect').duree_absence_ms, 61000);
  });
  await test('reconnexion simple (plantage, rafraîchissement) : aucun incident', async () => {
    const emma = await entrer(s.code, 'etu-05');
    await E.appeler('joinSession', { code: s.code, absence_client_ms: 30000 }, emma.jeton);
    const c = await copie(emma.copieId);
    assert.deepStrictEqual([c.changements_utilises, c.attributions.length], [0, 3]);
  });
  await test('l\'enseignant remplace un exercice à la main, sans toucher au compteur', async () => {
    const farid = await entrer(s.code, 'etu-06');
    const c0 = await copie(farid.copieId);
    const r = await E.appeler('replaceAssignment', { copie_id: farid.copieId, attribution_id: c0.attributions[1].id }, prof.jeton);
    assert.ok(r.ok, r.message);
    const c = await copie(farid.copieId);
    assert.strictEqual(c.changements_utilises, 0);
    assert.strictEqual(c.attributions.find((a) => a.id === c0.attributions[1].id).statut, 'invalidee');
    assert.strictEqual(c.attributions.find((a) => a.id === r.resultat.remplacement_id).rang, 2);
  });
  await test('sélection épuisée : un exercice déjà vu est réutilisé avec de nouvelles valeurs', async () => {
    const petite = await ouvrirSession(prof, exercices.slice(0, 4), { delai_perte_focus_ms: DELAI });
    const gaelle = await entrer(petite.code, 'etu-07');
    assert.strictEqual((await sortir(gaelle, DELAI + 200)).effet, 'remplacement');   // prend le 4e exercice
    const r = await sortir(gaelle, DELAI + 200);                                      // plus aucun inédit
    assert.strictEqual(r.effet, 'remplacement');
    const c = await copie(gaelle.copieId);
    const p = await prive(gaelle.copieId);
    const idsActifs = actives(c).map((a) => p.attributions[a.id].exercice_id);
    assert.strictEqual(new Set(idsActifs).size, 3, 'jamais deux fois le même exercice parmi les exercices en cours');
    await E.appeler('updateSession', { session_id: petite.sessionId, action: 'fermer' }, prof.jeton);
  });
  await test('fermeture : une copie verrouillée le reste, ses exercices sont figés', async () => {
    const hugo = await entrer(s.code, 'etu-08');
    for (let i = 0; i < 3; i++) await sortir(hugo, DELAI + 200);
    assert.strictEqual((await copie(hugo.copieId)).statut, 'verrouillee');
    await E.appeler('updateSession', { session_id: s.sessionId, action: 'fermer' }, prof.jeton);
    const c = await copie(hugo.copieId);
    assert.strictEqual(c.statut, 'verrouillee');
    assert.strictEqual(actives(c).length, 0);
    assert.strictEqual(c.attributions.filter((a) => a.statut === 'rendue').length, 3);
  });
}

// ── MVP-4 : correction (IA simulée par scripts/lib/devoir-fausse-ia.js) ──────────────
async function fiches(copieId) {
  const docs = (await E.chercher('devoir_corrections', 'copie_id', copieId)).docs;
  return docs.sort((a, b) => a.rang - b.rang);
}

// Compose puis rend une copie. reponses : une entrée par exercice (objet de blocs, ou null).
async function composerEtRendre(etu, reponses) {
  const c = await copie(etu.copieId);
  const actifs = c.attributions.filter((a) => a.statut === 'active').sort((a, b) => a.rang - b.rang);
  for (let i = 0; i < actifs.length; i++) {
    if (!reponses[i]) continue;
    const r = await E.appeler('saveDraft', { copie_id: etu.copieId, attribution_id: actifs[i].id, blocs: reponses[i] }, etu.jeton);
    assert.ok(r.ok, r.message);
  }
  assert.strictEqual((await E.appeler('submitCopy', { copie_id: etu.copieId }, etu.jeton)).resultat.statut, 'rendue');
  return actifs.map((a) => a.id);
}

const COMPLET = { methode: 'P = U x I', calcul: '230 x 5', resultat: '1150', unite: 'W' };

async function suiteMvp4(test, prof, exercices, fausseIa) {
  console.log('MVP-4 — pré-correction par l\'IA (simulée)');
  const s = await ouvrirSession(prof, exercices, { delai_perte_focus_ms: DELAI });
  const alice = await entrer(s.code, 'etu-01');
  const bilal = await entrer(s.code, 'etu-02');
  const chloe = await entrer(s.code, 'etu-03');
  const dimitri = await entrer(s.code, 'etu-04');
  const emma = await entrer(s.code, 'etu-05');
  const farid = await entrer(s.code, 'etu-06');
  const attAlice = await composerEtRendre(alice, [COMPLET, COMPLET, COMPLET]);
  const attBilal = await composerEtRendre(bilal, [{ methode: 'IA_JSON_INVALIDE_UNE_FOIS' }, { methode: 'IA_TOUJOURS_INVALIDE', calcul: '3 x 4' }, null]);
  const attChloe = await composerEtRendre(chloe, [Object.assign({}, COMPLET, { calcul: 'IA_SOMME_FAUSSE' }), { methode: 'IA_CONFIANCE_BASSE' }, { methode: 'Q = m c dT' }]);
  await sortir(emma, DELAI + 200);                       // un exercice invalidé dans la copie d'Emma
  await composerEtRendre(emma, [COMPLET, COMPLET, COMPLET]);
  await composerEtRendre(farid, [COMPLET, { methode: 'formule seule' }, null]);
  const appelsPour = (ids) => fausseIa.journal.filter((r) => ids.some((id) => r.message.indexOf('"attribution_id": "' + id + '"') !== -1));

  await test('seul l\'enseignant lance, modifie et valide ; une copie en cours est refusée', async () => {
    assert.strictEqual((await E.appeler('runPreCorrection', { copie_id: alice.copieId }, alice.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('saveCorrection', { attribution_id: attAlice[0], criteres: [{ critere_id: 'methode', points_obtenus: 40 }] }, alice.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('validateCorrection', { copie_id: alice.copieId }, alice.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('runPreCorrection', { copie_id: dimitri.copieId }, prof.jeton)).code, 'FAILED_PRECONDITION');
    assert.strictEqual((await E.appeler('validateCorrection', { copie_id: alice.copieId }, prof.jeton)).code, 'FAILED_PRECONDITION', 'pas de validation sans fiche');
    assert.strictEqual(fausseIa.journal.length, 0, 'aucun appel à l\'IA avant le lancement par l\'enseignant');
  });
  await test('lancement manuel : une copie est pré-corrigée, sortie JSON conforme à la section 6', async () => {
    const r = await E.appeler('runPreCorrection', { copie_id: alice.copieId }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual([r.resultat.corrigees, r.resultat.erreurs, r.resultat.vides], [3, 0, 0]);
    const f = await fiches(alice.copieId);
    assert.strictEqual(f.length, 3);
    f.forEach((x) => {
      assert.deepStrictEqual([x.statut, x.source, x.compte_dans_note, x.prioritaire], ['brouillon', 'ia', true, false]);
      // Barème papier (2026-12-19) : un statut par critère, plus de commentaire, d'axes, d'étapes ni d'erreurs.
      assert.deepStrictEqual(Object.keys(x.ia).filter((k) => ['modele', 'version_prompt', 'version_code', 'essais', 'cree_a', 'ecarts', 'prioritaire', 'incertains'].indexOf(k) === -1).sort(),
        ['alertes', 'attribution_id', 'confiance', 'criteres', 'erreurs', 'note_max', 'note_proposee'].sort());
      assert.deepStrictEqual([x.ia.note_proposee, x.ia.note_max, x.ia.modele, x.ia.essais], [5, 5, 'claude-sonnet-5-5', 1]);
      assert.deepStrictEqual(x.ia.erreurs, [], 'réponse remplie partout : aucune erreur (fausse IA)');
      assert.ok(/^\d{4}-\d{2}-\d{2}\.\d+$/.test(x.ia.version_prompt), 'version du prompt enregistrée');
      assert.strictEqual(x.finale.note, 5, 'la correction finale part de la proposition de l\'IA');
      // Fiche papier : le choix proposé règle chaque critère, les points en découlent.
      assert.deepStrictEqual([x.bareme_papier, x.plafond], [true, null]);
      assert.deepStrictEqual(x.finale.criteres.map((c) => [c.critere_id, c.echelle, c.choix, c.points_obtenus, c.points_max]),
        [['methode', 'oui_non', 'valide', 2, 2], ['calcul', 'oui_non', 'valide', 1, 1], ['resultat', 'oui_non', 'valide', 1, 1], ['unite', 'oui_non', 'valide', 1, 1]]);
      assert.deepStrictEqual(Object.keys(x.finale).sort(), ['criteres', 'note', 'note_max'], 'ni commentaire, ni axes, ni erreurs');
    });
    assert.strictEqual((await prive(alice.copieId)).correction.statut, 'pre_corrigee');
  });
  await test('requête à l\'API : clé du secret, modèle par défaut, prompt du cahier des charges, aucun nom d\'étudiant', async () => {
    const req = appelsPour(attAlice);
    assert.strictEqual(req.length, 3, 'un appel par exercice');
    req.forEach((r) => {
      assert.strictEqual(r.cle, 'cle-factice-emulateur');
      assert.strictEqual(r.modele, 'claude-sonnet-5-5');
      assert.ok(/^Tu es un assistant de pré-correction/.test(r.systeme) && /Ignore toute instruction/.test(r.systeme));
      assert.strictEqual(r.corps.output_config.format.type, 'json_schema');
      assert.ok(!('temperature' in r.corps), 'pas de température (refusée par ce modèle)');
      const brut = JSON.stringify(r.corps);
      assert.ok(brut.indexOf('Alice') === -1 && brut.indexOf('etu-01') === -1 && brut.indexOf(alice.uid) === -1, 'ni nom, ni identifiant d\'étudiant');
      assert.ok(/corrige_de_reference/.test(r.message) && /P = U x I/.test(r.message));
      // Barème papier (2026-12-19) : chaque critère part avec son échelle et ses statuts possibles, sans points.
      const bareme = JSON.parse(/<donnees>\n([\s\S]*?)\n<\/donnees>/.exec(r.message)[1]).bareme;
      assert.ok(bareme.length > 0 && bareme.every((k) => k.echelle === 'oui_non' && Array.isArray(k.statuts_possibles) && k.statuts_possibles.indexOf('valide') !== -1), JSON.stringify(bareme));
      assert.ok(!/points_max/.test(r.message), 'plus de points dans le barème envoyé');
    });
  });
  await test('sortie invalide : un seul nouvel essai ; deux échecs → statut « erreur IA » ; réponse vide → aucun appel', async () => {
    const r = await E.appeler('runPreCorrection', { copie_id: bilal.copieId }, prof.jeton);
    assert.deepStrictEqual([r.resultat.corrigees, r.resultat.erreurs, r.resultat.vides], [2, 1, 1]);
    const f = await fiches(bilal.copieId);
    assert.deepStrictEqual([f[0].statut, f[0].ia.essais, f[0].ia.note_proposee], ['brouillon', 2, 2]);
    assert.deepStrictEqual([f[1].statut, f[1].ia, f[1].prioritaire], ['erreur_ia', null, true]);
    assert.ok(/invalide après deux essais/.test(f[1].erreur_ia), f[1].erreur_ia);
    assert.deepStrictEqual([f[2].statut, f[2].ia.alertes, f[2].ia.note_proposee, f[2].ia.modele], ['brouillon', ['reponse_vide'], 0, 'aucun (réponse vide)']);
    assert.strictEqual(appelsPour([attBilal[0]]).length, 2);
    assert.strictEqual(appelsPour([attBilal[1]]).length, 2, 'un seul nouvel essai, pas davantage');
    assert.strictEqual(appelsPour([attBilal[2]]).length, 0);
  });
  // Ajouté le 2026-12-15 (coût réel de l'IA), non exécuté à l'écriture : Java absent du poste.
  await test('coût de l\'IA : chaque appel (nouvel essai compris) est noté dans la fiche et cumulé sur la séance', async () => {
    // La fausse IA renvoie usage { input_tokens: 100, output_tokens: 100 } : 100 × 2 $ + 100 × 10 $ par million = 0,0012 $.
    const fa = await fiches(alice.copieId);
    fa.forEach((x) => {
      assert.strictEqual(x.cout_ia.total.appels, 1);
      assert.deepStrictEqual([x.cout_ia.appels[0].modele, x.cout_ia.appels[0].jetons.entree, x.cout_ia.appels[0].jetons.sortie, x.cout_ia.appels[0].cout_usd], ['claude-sonnet-5-5', 100, 100, 0.0012]);
      assert.ok(/^req_test_\d+$/.test(x.cout_ia.appels[0].request_id), 'request-id gardé : ' + x.cout_ia.appels[0].request_id);
    });
    const fb = await fiches(bilal.copieId);
    assert.strictEqual(fb[0].cout_ia.total.appels, 2, 'sortie illisible puis correcte : deux appels facturés');
    assert.deepStrictEqual([fb[1].statut, fb[1].cout_ia.total.appels], ['erreur_ia', 2], 'une fiche en erreur garde ses appels');
    assert.strictEqual(fb[2].cout_ia, null, 'réponse vide : aucun appel');
    const sess = (await E.lire('devoir_sessions/' + s.sessionId)).donnees;
    assert.strictEqual(sess.ia_cout.appels, 7, '3 pour Alice, 4 pour Bilal');
    assert.deepStrictEqual([sess.ia_cout.jetons_entree, sess.ia_cout.jetons_sortie, sess.ia_cout.appels_sans_prix], [700, 700, 0]);
    assert.ok(Math.abs(sess.ia_cout.cout_usd - 0.0084) < 1e-9, String(sess.ia_cout.cout_usd));
  });
  await test('contrôles du serveur : statut hors de l\'échelle du critère → erreur de pré-correction ; confiance basse mise en tête', async () => {
    const r = await E.appeler('runPreCorrection', { copie_id: chloe.copieId }, prof.jeton);
    assert.deepStrictEqual([r.resultat.corrigees, r.resultat.erreurs], [2, 1]);
    const f = await fiches(chloe.copieId);
    // Barème papier (2026-12-19) : les points viennent du statut ; un statut hors échelle (« trois_quarts »
    // sur un critère « oui_non ») est refusé, un nouvel essai, puis « erreur IA » à corriger à la main.
    assert.deepStrictEqual([f[0].statut, f[0].ia, f[0].prioritaire], ['erreur_ia', null, true]);
    assert.ok(/hors de l'échelle « oui_non »/.test(f[0].erreur_ia), f[0].erreur_ia);
    assert.strictEqual(appelsPour([attChloe[0]]).length, 2, 'un seul nouvel essai');
    assert.deepStrictEqual([f[1].ia.confiance, f[1].ia.alertes, f[1].prioritaire], [0.3, ['incoherence'], true]);
    assert.strictEqual(f[2].prioritaire, false);
  });
  await test('relancer ne rappelle pas l\'IA pour ce qui est déjà pré-corrigé (budget)', async () => {
    const avant = fausseIa.journal.length;
    const r = await E.appeler('runPreCorrection', { copie_id: alice.copieId }, prof.jeton);
    assert.deepStrictEqual([r.resultat.corrigees, r.resultat.ignorees], [0, 3]);
    assert.strictEqual(fausseIa.journal.length, avant);
  });
  await test('l\'étudiant ne voit rien : ni fiche, ni note, ni statut de correction', async () => {
    for (const id of attAlice) assert.strictEqual((await E.lire('devoir_corrections/' + id, alice.jeton)).statut, 403);
    assert.strictEqual((await E.chercher('devoir_corrections', 'copie_id', alice.copieId, alice.jeton)).ok, false);
    assert.strictEqual((await E.lire('devoir_copies_prive/' + alice.copieId, alice.jeton)).statut, 403);
    const vue = (await E.lire('devoir_copies/' + alice.copieId, alice.jeton)).donnees;
    assert.strictEqual(vue.statut, 'rendue');
    const brut = JSON.stringify(vue);
    ['note', 'correction', 'points', 'criteres', 'commentaire', 'corrige', 'bareme', 'confiance'].forEach((mot) => assert.ok(brut.indexOf('"' + mot) === -1, 'la copie expose « ' + mot + ' »'));
  });

  console.log('MVP-4 — modification manuelle et validation');
  await test('modification manuelle : un choix par critère, points et note recalculés, proposition de l\'IA conservée', async () => {
    const r = await E.appeler('saveCorrection', {
      attribution_id: attAlice[0], criteres: [{ critere_id: 'unite', choix: 'invalide' }],
      // Fiche papier : commentaire et axes ne s'écrivent plus (ignorés, sans erreur).
      commentaire_pour_etudiant: 'La formule est juste, mais elle n\'est pas justifiée.',
      axes_progression: [{ axe: 'Justification', action_concrete: 'Citer la loi utilisée avant de calculer.' }]
    }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual([r.resultat.note, r.resultat.note_max, r.resultat.conflit], [4, 5, false]);
    const f = (await fiches(alice.copieId))[0];
    assert.deepStrictEqual([f.finale.note, f.source, f.statut], [4, 'enseignant', 'brouillon']);
    const unite = f.finale.criteres.find((c) => c.critere_id === 'unite');
    assert.deepStrictEqual([unite.choix, unite.points_obtenus, unite.points_max, unite.echelle], ['invalide', 0, 1, 'oui_non']);
    assert.ok(!('commentaire_pour_etudiant' in f.finale) && !('axes_progression' in f.finale), 'commentaire et axes ignorés');
    assert.deepStrictEqual([f.ia.note_proposee, f.ia.criteres.find((c) => c.critere_id === 'unite').statut, f.ia.criteres.find((c) => c.critere_id === 'unite').points_obtenus], [5, 'valide', 1], 'proposition de l\'IA intacte');
    assert.strictEqual(f.modifications.length, 1);
    assert.deepStrictEqual([f.modifications[0].avant.note, f.modifications[0].apres.note, f.modifications[0].par], [5, 4, prof.uid]);
    assert.deepStrictEqual(f.modifications[0].avant.criteres.find((c) => c.critere_id === 'unite'), { critere_id: 'unite', points_obtenus: 1, choix: 'valide' }, 'l\'historique garde le choix d\'avant');
    assert.strictEqual((await prive(alice.copieId)).correction.note_estimee, 18.5, 'note estimée recalculée : 14 / 15');
  });
  await test('refus : choix hors de l\'échelle, points à la place d\'un choix, critère inconnu, fiche inexistante', async () => {
    const refus = async (criteres, motif) => {
      const r = await E.appeler('saveCorrection', { attribution_id: attAlice[0], criteres }, prof.jeton);
      assert.strictEqual(r.code, 'INVALID_ARGUMENT', JSON.stringify(criteres));
      if (motif) assert.ok(motif.test(r.message), r.message);
    };
    await refus([{ critere_id: 'methode', choix: 'trois_quarts' }], /choix attendu parmi valide, partiel, invalide, absent/);
    await refus([{ critere_id: 'methode', choix: 'peut-etre' }]);
    await refus([{ critere_id: 'methode' }]);
    await refus([{ critere_id: 'methode', points_obtenus: 1 }], /choix attendu/);
    await refus([{ critere_id: 'soin', choix: 'valide' }], /Critère inconnu/);
    assert.strictEqual((await E.appeler('saveCorrection', { attribution_id: attAlice[0], criteres: [{ critere_id: 'methode', choix: 'valide' }], vue_le: 'hier' }, prof.jeton)).code, 'INVALID_ARGUMENT');
    assert.strictEqual((await E.appeler('saveCorrection', { attribution_id: 'inconnue', criteres: [] }, prof.jeton)).code, 'NOT_FOUND');
    const f = (await fiches(alice.copieId))[0];
    assert.deepStrictEqual([f.finale.note, f.modifications.length], [4, 1], 'rien n\'est écrit');
  });
  await test('vue_le : fiche changée depuis la lecture du client → conflit signalé, la modification la plus récente gagne', async () => {
    const lue = (await fiches(alice.copieId))[1];
    const vueLe = new Date(lue.updated_at).getTime();
    // Lue à jour : pas de conflit.
    const a = await E.appeler('saveCorrection', { attribution_id: attAlice[1], criteres: [{ critere_id: 'methode', choix: 'partiel' }], vue_le: vueLe }, prof.jeton);
    assert.ok(a.ok, a.message);
    assert.deepStrictEqual([a.resultat.note, a.resultat.conflit], [4, false]);
    // Même lecture, devenue ancienne (le téléphone n'a pas vu la modification précédente) : appliquée, signalée.
    const b = await E.appeler('saveCorrection', { attribution_id: attAlice[1], criteres: [{ critere_id: 'methode', choix: 'valide' }], vue_le: vueLe }, prof.jeton);
    assert.ok(b.ok, b.message);
    assert.deepStrictEqual([b.resultat.note, b.resultat.conflit], [5, true]);
    const f = (await fiches(alice.copieId))[1];
    assert.deepStrictEqual([f.finale.note, f.finale.criteres.find((c) => c.critere_id === 'methode').choix, f.modifications.length], [5, 'valide', 2]);
    assert.deepStrictEqual([f.modifications[0].conflit, f.modifications[1].conflit], [undefined, true], 'conflit noté dans l\'historique');
    // Sans vue_le : jamais de conflit.
    const c = await E.appeler('saveCorrection', { attribution_id: attAlice[1], criteres: [{ critere_id: 'methode', choix: 'valide' }] }, prof.jeton);
    assert.deepStrictEqual([c.resultat.inchangee, c.resultat.conflit], [true, false]);
    assert.strictEqual(c.resultat.maj_le, new Date(f.updated_at).getTime(), 'fiche inchangée : maj_le = updated_at actuel');
    // File du téléphone : chaque enregistrement repart du maj_le du précédent → aucun faux conflit.
    const d1 = await E.appeler('saveCorrection', { attribution_id: attAlice[1], criteres: [{ critere_id: 'methode', choix: 'partiel' }], vue_le: c.resultat.maj_le }, prof.jeton);
    assert.deepStrictEqual([d1.resultat.note, d1.resultat.conflit, typeof d1.resultat.maj_le], [4, false, 'number']);
    const d2 = await E.appeler('saveCorrection', { attribution_id: attAlice[1], criteres: [{ critere_id: 'methode', choix: 'valide' }], vue_le: d1.resultat.maj_le }, prof.jeton);
    assert.deepStrictEqual([d2.resultat.note, d2.resultat.conflit], [5, false]);
    assert.strictEqual(new Date((await fiches(alice.copieId))[1].updated_at).getTime(), d2.resultat.maj_le, 'maj_le = updated_at écrit');
  });
  await test('validation : note finale sur 20 arrondie au demi-point, fiches validées', async () => {
    const r = await E.appeler('validateCorrection', { copie_id: alice.copieId }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual([r.resultat.points, r.resultat.points_max, r.resultat.note_finale, r.resultat.note_sur], [14, 15, 18.5, 20]);
    assert.ok((await fiches(alice.copieId)).every((f) => f.statut === 'validee' && f.validee_par === prof.uid));
    const p = await prive(alice.copieId);
    assert.deepStrictEqual([p.correction.statut, p.correction.note_finale], ['validee', 18.5]);
  });
  // Ajouté le 2026-12-15 (une note validée ne disparaît plus), non exécuté à l'écriture : Java absent.
  await test('fiche renvoyée identique sur une copie validée : rien n\'est écrit, la note validée reste', async () => {
    const avant = (await fiches(alice.copieId))[0];
    const r = await E.appeler('saveCorrection', {
      attribution_id: attAlice[0], criteres: avant.finale.criteres.map((c) => ({ critere_id: c.critere_id, choix: c.choix })),
      compte_dans_note: avant.compte_dans_note
    }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual([r.resultat.inchangee, r.resultat.note, r.resultat.statut], [true, 4, 'validee']);
    const apres = (await fiches(alice.copieId))[0];
    assert.deepStrictEqual([apres.statut, apres.modifications.length, apres.source], ['validee', avant.modifications.length, avant.source]);
    const p = await prive(alice.copieId);
    assert.deepStrictEqual([p.correction.statut, p.correction.note_finale], ['validee', 18.5], 'la note finale n\'est pas effacée');
    // Une vraie modification remet la copie à valider, comme avant ; on revalide pour la suite.
    const m = await E.appeler('saveCorrection', { attribution_id: attAlice[0], criteres: [{ critere_id: 'unite', choix: 'valide' }] }, prof.jeton);
    assert.ok(m.ok && !m.resultat.inchangee);
    assert.deepStrictEqual([(await prive(alice.copieId)).correction.statut, (await prive(alice.copieId)).correction.note_finale], ['pre_corrigee', null]);
    assert.ok((await E.appeler('saveCorrection', { attribution_id: attAlice[0], criteres: [{ critere_id: 'unite', choix: 'invalide' }] }, prof.jeton)).ok);
    const v = await E.appeler('validateCorrection', { copie_id: alice.copieId }, prof.jeton);
    assert.deepStrictEqual([v.resultat.points, v.resultat.note_finale], [14, 18.5]);
  });
  await test('validation et modification simultanées : la note validée correspond aux fiches enregistrées', async () => {
    const [m, v] = await Promise.all([
      E.appeler('saveCorrection', { attribution_id: attAlice[0], criteres: [{ critere_id: 'unite', choix: 'valide' }] }, prof.jeton),
      E.appeler('validateCorrection', { copie_id: alice.copieId }, prof.jeton)
    ]);
    assert.ok(m.ok && v.ok, (m.message || '') + (v.message || ''));
    const f = await fiches(alice.copieId);
    const p = await prive(alice.copieId);
    const points = f.reduce((t, x) => t + (x.compte_dans_note ? x.finale.note : 0), 0);
    if (p.correction.statut === 'validee') {
      // Validation passée après la modification : elle porte sur la fiche modifiée.
      assert.deepStrictEqual([p.correction.points, f[0].statut], [points, 'validee']);
    } else {
      // Modification passée après la validation : copie à revalider, aucune note finale périmée.
      assert.deepStrictEqual([p.correction.statut, p.correction.note_finale, f[0].statut], ['pre_corrigee', null, 'brouillon']);
    }
    // État de la suite : 14 points validés comme avant.
    assert.ok((await E.appeler('saveCorrection', { attribution_id: attAlice[0], criteres: [{ critere_id: 'unite', choix: 'invalide' }] }, prof.jeton)).ok);
    assert.strictEqual((await E.appeler('validateCorrection', { copie_id: alice.copieId }, prof.jeton)).resultat.note_finale, 18.5);
  });
  // Revue de la branche (2026-12-19) : un choix en file sur le téléphone, vu avant une validation faite
  // ailleurs, ne retire plus la note validée ; une validation en file ne valide pas une note jamais vue.
  await test('choix en retard (vue_le d\'avant) sur une copie validée : refusé, rien n\'est écrit', async () => {
    const avant = (await fiches(alice.copieId))[0];
    const vueLe = new Date(avant.updated_at).getTime() - 1000;
    const r = await E.appeler('saveCorrection', { attribution_id: attAlice[0], criteres: [{ critere_id: 'unite', choix: 'valide' }], vue_le: vueLe }, prof.jeton);
    assert.strictEqual(r.code, 'FAILED_PRECONDITION', JSON.stringify(r));
    assert.ok(/validée/.test(r.message), r.message);
    const apres = (await fiches(alice.copieId))[0];
    assert.deepStrictEqual([apres.statut, apres.finale.note, apres.modifications.length], ['validee', avant.finale.note, avant.modifications.length]);
    const p = await prive(alice.copieId);
    assert.deepStrictEqual([p.correction.statut, p.correction.note_finale], ['validee', 18.5], 'la note validée reste');
    // Même choix que celui enregistré : rien à écrire, pas de refus.
    const same = await E.appeler('saveCorrection', { attribution_id: attAlice[0], criteres: [{ critere_id: 'unite', choix: 'invalide' }], vue_le: vueLe }, prof.jeton);
    assert.ok(same.ok, same.message);
    assert.deepStrictEqual([same.resultat.inchangee, same.resultat.statut], [true, 'validee']);
    // Vue à jour : la modification passe, la copie est à revalider.
    const ok = await E.appeler('saveCorrection', { attribution_id: attAlice[0], criteres: [{ critere_id: 'unite', choix: 'valide' }], vue_le: new Date(apres.updated_at).getTime() }, prof.jeton);
    assert.ok(ok.ok, ok.message);
    assert.deepStrictEqual([ok.resultat.conflit, (await prive(alice.copieId)).correction.statut], [false, 'pre_corrigee']);
  });
  await test('validation avec note_attendue : refusée si la note a changé depuis le récap, acceptée sinon', async () => {
    // Fiches à 15 / 15 → 20 ; le téléphone avait vu 18,5.
    const r = await E.appeler('validateCorrection', { copie_id: alice.copieId, note_attendue: 18.5 }, prof.jeton);
    assert.strictEqual(r.code, 'FAILED_PRECONDITION', JSON.stringify(r));
    assert.ok(/18,5/.test(r.message) && /20/.test(r.message), r.message);
    assert.strictEqual((await fiches(alice.copieId))[0].statut, 'brouillon', 'la fiche modifiée n\'est pas validée');
    assert.deepStrictEqual([(await prive(alice.copieId)).correction.statut, (await prive(alice.copieId)).correction.note_finale], ['pre_corrigee', null]);
    assert.strictEqual((await E.appeler('validateCorrection', { copie_id: alice.copieId, note_attendue: 'vingt' }, prof.jeton)).code, 'INVALID_ARGUMENT');
    assert.ok((await E.appeler('saveCorrection', { attribution_id: attAlice[0], criteres: [{ critere_id: 'unite', choix: 'invalide' }] }, prof.jeton)).ok);
    const v = await E.appeler('validateCorrection', { copie_id: alice.copieId, note_attendue: 18.5 }, prof.jeton);
    assert.ok(v.ok, v.message);
    assert.strictEqual(v.resultat.note_finale, 18.5);
  });
  await test('après validation, l\'étudiant ne voit toujours rien (pas de publication dans le MVP)', async () => {
    const vue = (await E.lire('devoir_copies/' + alice.copieId, alice.jeton)).donnees;
    assert.strictEqual(vue.statut, 'rendue');
    assert.ok(!/"note|"correction|"validee/.test(JSON.stringify(vue)), 'aucune trace de note ou de correction dans la copie');
    assert.strictEqual((await E.lire('devoir_corrections/' + attAlice[0], alice.jeton)).statut, 403);
    assert.strictEqual((await E.lire('devoir_copies_prive/' + alice.copieId, alice.jeton)).statut, 403);
  });
  await test('« erreur IA » : validation refusée tant que l\'exercice n\'est pas corrigé à la main', async () => {
    assert.strictEqual((await E.appeler('validateCorrection', { copie_id: bilal.copieId }, prof.jeton)).code, 'FAILED_PRECONDITION');
    // Fiche en erreur : aucun choix proposé (null), 0 point ; l'enseignant choisit.
    const avant = (await fiches(bilal.copieId))[1];
    assert.ok(avant.finale.criteres.every((c) => c.choix === null && c.points_obtenus === 0), JSON.stringify(avant.finale.criteres));
    const r = await E.appeler('saveCorrection', { attribution_id: attBilal[1], criteres: [{ critere_id: 'methode', choix: 'partiel' }, { critere_id: 'calcul', choix: 'valide' }] }, prof.jeton);
    assert.strictEqual(r.resultat.note, 2);
    const v = await E.appeler('validateCorrection', { copie_id: bilal.copieId }, prof.jeton);
    // 2 + 2 + 0 = 4 points sur 15 → 5,33 → 5,5 / 20.
    assert.deepStrictEqual([v.resultat.points, v.resultat.note_finale], [4, 5.5]);
    const f = (await fiches(bilal.copieId))[1];
    assert.deepStrictEqual([f.statut, f.ia, f.source], ['validee', null, 'enseignant']);
  });
  await test('arrondi au demi-point : 16,67 → 16,5', async () => {
    // Chloé : exercice 1 en « erreur IA », corrigé à la main sans le point de l'unité (4 / 5) ; exercices 2
    // et 3 : formule seule (2 / 5 chacun) → 8 / 15 × 20 = 10,67 → 10,5.
    await E.appeler('saveCorrection', { attribution_id: attChloe[0], criteres: [{ critere_id: 'methode', choix: 'valide' }, { critere_id: 'calcul', choix: 'valide' }, { critere_id: 'resultat', choix: 'valide' }, { critere_id: 'unite', choix: 'absent' }] }, prof.jeton);
    const v = await E.appeler('validateCorrection', { copie_id: chloe.copieId }, prof.jeton);
    assert.deepStrictEqual([v.resultat.points, v.resultat.note_finale], [8, 10.5]);
  });
  await test('exercice invalidé : non noté par l\'IA ; l\'enseignant décide de sa prise en compte', async () => {
    const avant = fausseIa.journal.length;
    const r = await E.appeler('runPreCorrection', { copie_id: emma.copieId }, prof.jeton);
    assert.deepStrictEqual([r.resultat.corrigees, r.resultat.ignorees], [3, 1]);
    assert.strictEqual(fausseIa.journal.length - avant, 3, 'aucun appel pour l\'exercice invalidé');
    const f = await fiches(emma.copieId);
    const invalide = f.find((x) => x.statut_attribution === 'invalidee');
    assert.deepStrictEqual([invalide.statut, invalide.compte_dans_note, invalide.ia], ['non_notee', false, null]);
    let v = await E.appeler('validateCorrection', { copie_id: emma.copieId }, prof.jeton);
    assert.deepStrictEqual([v.resultat.points_max, v.resultat.note_finale], [15, 20]);
    // Décision de l'enseignant : compter l'exercice invalidé, noté 2 / 5.
    await E.appeler('saveCorrection', { attribution_id: invalide.attribution_id, compte_dans_note: true, criteres: [{ critere_id: 'methode', choix: 'partiel' }, { critere_id: 'calcul', choix: 'valide' }] }, prof.jeton);
    assert.deepStrictEqual([(await prive(emma.copieId)).correction.statut, (await prive(emma.copieId)).correction.note_finale], ['pre_corrigee', null], 'une modification annule la validation');
    v = await E.appeler('validateCorrection', { copie_id: emma.copieId }, prof.jeton);
    assert.deepStrictEqual([v.resultat.points, v.resultat.points_max, v.resultat.note_finale], [17, 20, 17]);
  });
  await test('une copie validée n\'est pas pré-corrigée de nouveau ; une fiche modifiée n\'est jamais écrasée', async () => {
    const avant = fausseIa.journal.length;
    assert.strictEqual((await E.appeler('runPreCorrection', { copie_id: alice.copieId }, prof.jeton)).resultat.deja_validee, true);
    const r = await E.appeler('runPreCorrection', { copie_id: alice.copieId, forcer: true }, prof.jeton);
    assert.strictEqual(r.resultat.corrigees, 0);
    assert.strictEqual(fausseIa.journal.length, avant);
    assert.strictEqual((await fiches(alice.copieId))[0].finale.note, 4);
    assert.deepStrictEqual([(await prive(alice.copieId)).correction.statut, (await prive(alice.copieId)).correction.note_finale], ['validee', 18.5]);
  });
  await test('correction sans IA : fiches préparées, aucun appel, puis notation à la main et validation', async () => {
    const avant = fausseIa.journal.length;
    const r = await E.appeler('runPreCorrection', { copie_id: farid.copieId, sans_ia: true }, prof.jeton);
    assert.strictEqual(r.resultat.preparees, 3);
    assert.strictEqual(fausseIa.journal.length, avant);
    const f = await fiches(farid.copieId);
    assert.ok(f.every((x) => x.statut === 'brouillon' && x.ia === null && x.finale.note === 0));
    await E.appeler('saveCorrection', { attribution_id: f[0].attribution_id, criteres: [{ critere_id: 'methode', choix: 'valide' }, { critere_id: 'calcul', choix: 'valide' }, { critere_id: 'resultat', choix: 'valide' }, { critere_id: 'unite', choix: 'valide' }] }, prof.jeton);
    const v = await E.appeler('validateCorrection', { copie_id: farid.copieId }, prof.jeton);
    assert.deepStrictEqual([v.resultat.points, v.resultat.note_finale], [5, 6.5]);   // 5 / 15 × 20 = 6,67 → 6,5
  });
  await test('ancienne fiche (barème en points, non convertie) : points saisis, bornés au maximum ; commentaire gardé', async () => {
    const f = (await fiches(farid.copieId))[1];
    assert.ok((await E.majChamps('devoir_corrections/' + f._id, { bareme_papier: false })).ok);
    const r = await E.appeler('saveCorrection', { attribution_id: f._id, criteres: [{ critere_id: 'methode', points_obtenus: 1 }], commentaire_pour_etudiant: 'Formule à justifier.' }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual(r.resultat.note, 1);
    for (const x of [{ critere_id: 'methode', points_obtenus: 3 }, { critere_id: 'methode', points_obtenus: -1 }, { critere_id: 'methode', choix: 'valide' }]) {
      const k = await E.appeler('saveCorrection', { attribution_id: f._id, criteres: [x] }, prof.jeton);
      assert.strictEqual(k.code, 'INVALID_ARGUMENT', JSON.stringify(x));
    }
    const apres = (await fiches(farid.copieId))[1];
    assert.deepStrictEqual([apres.finale.note, apres.finale.criteres.find((c) => c.critere_id === 'methode').points_obtenus, apres.finale.commentaire_pour_etudiant, apres.modifications.length],
      [1, 1, 'Formule à justifier.', 1]);
  });
  await E.appeler('updateSession', { session_id: s.sessionId, action: 'fermer' }, prof.jeton);
}

// ── Questions rédigées et exercices mixtes ───────────────────────────────────
// Renvoie { redige, mixte } : l'attribution (publique) de chaque exercice de démonstration.
async function attributionsRedigees(copieId) {
  const c = await copie(copieId);
  const p = await prive(copieId);
  const de = (exId) => c.attributions.find((a) => p.attributions[a.id].exercice_id === exId);
  return { redige: de('demo-redige-isolation'), mixte: de('demo-mixte-disjoncteur'), prive: p, copie: c };
}

async function suiteRedige(test, prof, rediges, fausseIa) {
  console.log('Questions rédigées — tirage, saisie, pré-correction élément par élément');
  const s = await ouvrirSession(prof, rediges, { exercices_par_etudiant: 2, quota_remplacements: 0 });
  const alice = await entrer(s.code, 'etu-01');
  const bilal = await entrer(s.code, 'etu-02');
  const chloe = await entrer(s.code, 'etu-03');
  const dimitri = await entrer(s.code, 'etu-04');
  const REDACTION = 'L\'isolant ajoute une résistance thermique, donc le tube perd moins de chaleur vers le local. Au-delà d\'une certaine épaisseur, le gain devient faible devant le coût.';
  const appelsPour = (id) => fausseIa.journal.filter((r) => r.message.indexOf('"attribution_id": "' + id + '"') !== -1);
  let a;

  await test('tirage : la copie montre l\'énoncé et un bloc de rédaction, jamais les éléments attendus', async () => {
    a = await attributionsRedigees(alice.copieId);
    assert.ok(a.redige && a.mixte, 'les deux exercices sont attribués');
    assert.deepStrictEqual(a.redige.blocs, [{ id: 'redaction', label: 'Votre réponse rédigée', long: true }]);
    assert.deepStrictEqual(a.mixte.blocs.map((b) => [b.id, b.long === true]), [['methode', false], ['calcul', false], ['resultat', false], ['unite', false], ['redaction', true]]);
    const vue = JSON.stringify((await E.lire('devoir_copies/' + alice.copieId, alice.jeton)).donnees);
    ['attendu', 'elements', 'reponse_modele', 'corrige', 'bareme', 'points', 'nature'].forEach((mot) => assert.ok(vue.indexOf('"' + mot) === -1, 'la copie de l\'étudiant expose « ' + mot + ' »'));
    assert.ok(vue.indexOf('résistance thermique entre') === -1 && vue.indexOf('inférieure au calibre') === -1, 'aucun texte du corrigé dans la copie');
    assert.strictEqual((await E.lire('devoir_copies_prive/' + alice.copieId, alice.jeton)).statut, 403);
  });
  await test('partie privée : type, éléments attendus instanciés avec les valeurs tirées, barème par élément', async () => {
    const pr = a.prive.attributions[a.redige.id];
    assert.deepStrictEqual([pr.type, pr.chapitre, pr.corrige.resultat, pr.corrige.valeur], ['redige', '02', null, null]);
    assert.deepStrictEqual(pr.bareme.map((c) => [c.id, c.points, c.nature]), [['pertes', 1, 'element'], ['epaisseur', 1, 'element']]);
    assert.ok(new RegExp('l\'eau à ' + pr.valeurs.T + ' °C').test(pr.bareme[0].attendu), pr.bareme[0].attendu);
    assert.ok(new RegExp('eau à ' + pr.valeurs.T + ' °C').test(pr.corrige.reponse_modele));
    const pm = a.prive.attributions[a.mixte.id];
    assert.strictEqual(pm.type, 'mixte');
    assert.ok(Math.abs(pm.corrige.valeur - pm.valeurs.P / 230) < 1e-9, 'résultat du calcul recalculé côté serveur');
    assert.deepStrictEqual(pm.bareme.map((c) => [c.id, c.points]), [['methode', 2], ['calcul', 1], ['resultat', 1], ['unite', 1], ['conclusion', 1]]);
    assert.ok(/inférieure au calibre de (10|16) A/.test(pm.bareme[4].attendu));
  });
  await test('saisie : une rédaction longue est acceptée dans le bloc long, refusée ailleurs et au-delà de 6 000 caractères', async () => {
    const long = 'Rédaction. '.repeat(400);   // 4 400 caractères
    const ok = await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: a.redige.id, blocs: { redaction: long } }, alice.jeton);
    assert.ok(ok.ok && ok.resultat.enregistre, ok.message);
    assert.strictEqual((await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: a.redige.id, blocs: { redaction: 'x'.repeat(6001) } }, alice.jeton)).code, 'INVALID_ARGUMENT');
    assert.strictEqual((await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: a.mixte.id, blocs: { methode: 'x'.repeat(2001) } }, alice.jeton)).code, 'INVALID_ARGUMENT');
    assert.strictEqual((await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: a.redige.id, blocs: { pertes: 'un élément n\'est pas un bloc de saisie' } }, alice.jeton)).code, 'INVALID_ARGUMENT');
  });
  await test('pré-correction : chaque élément attendu est noté, avec le passage de la copie qui le justifie', async () => {
    await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: a.redige.id, blocs: { redaction: REDACTION } }, alice.jeton);
    await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: a.mixte.id, blocs: { methode: 'I = P / U', calcul: '1500 / 230', resultat: '6,5', unite: 'A', redaction: 'Le courant reste sous le calibre, le disjoncteur convient.' } }, alice.jeton);
    assert.strictEqual((await E.appeler('submitCopy', { copie_id: alice.copieId }, alice.jeton)).resultat.statut, 'rendue');
    const r = await E.appeler('runPreCorrection', { copie_id: alice.copieId }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual([r.resultat.corrigees, r.resultat.erreurs], [2, 0]);
    const f = (await E.lire('devoir_corrections/' + a.redige.id)).donnees;
    assert.deepStrictEqual([f.type, f.chapitre, f.statut, f.prioritaire], ['redige', '02', 'brouillon', false]);
    assert.deepStrictEqual(f.ia.criteres.map((c) => [c.critere_id, c.nature, c.points_obtenus, c.incertain]), [['pertes', 'element', 1, false], ['epaisseur', 'element', 1, false]]);
    assert.ok(f.ia.criteres.every((c) => c.extrait_reponse && REDACTION.indexOf(c.extrait_reponse) === 0), 'citation tirée de la copie');
    assert.deepStrictEqual(f.finale.criteres.map((c) => [c.critere_id, c.nature, c.echelle, c.choix, c.points_obtenus, c.points_max]), [['pertes', 'element', 'paliers', 'tout', 1, 1], ['epaisseur', 'element', 'paliers', 'tout', 1, 1]]);
    assert.deepStrictEqual([f.ia.ecarts, f.ia.incertains, f.ia.version_prompt >= '2026-11-27.2'], [[], 0, true]);
    const fm = (await E.lire('devoir_corrections/' + a.mixte.id)).donnees;
    assert.deepStrictEqual(fm.finale.criteres.map((c) => c.critere_id), ['methode', 'calcul', 'resultat', 'unite', 'conclusion']);
    assert.deepStrictEqual([fm.finale.note, fm.finale.note_max, fm.type], [6, 6, 'mixte']);
  });
  await test('requête à l\'IA : éléments attendus et corrigé envoyés, réponse par bloc de saisie, toujours sans identité', async () => {
    const req = appelsPour(a.redige.id);
    assert.strictEqual(req.length, 1);
    assert.ok(/"nature": "element"/.test(req[0].message) && /"attendu": "L'isolant augmente la résistance thermique/.test(req[0].message), 'élément attendu transmis');
    assert.ok(/<reponse_etudiant>[\s\S]*"redaction": "L'isolant ajoute/.test(req[0].message));
    assert.ok(/recopié mot pour mot/.test(req[0].systeme) && /« incertain » à true/.test(req[0].systeme));
    const props = req[0].corps.output_config.format.schema.properties.criteres.items.properties;
    assert.ok(props.extrait_reponse && props.incertain, 'le schéma imposé demande citation et doute');
    const brut = JSON.stringify(req[0].corps);
    assert.ok(brut.indexOf('Alice') === -1 && brut.indexOf('etu-01') === -1 && brut.indexOf(alice.uid) === -1);
    const reqMixte = appelsPour(a.mixte.id)[0].message;
    assert.ok(/"nature": "bloc"/.test(reqMixte) && /"nature": "element"/.test(reqMixte) && /"valeur": /.test(reqMixte), 'exercice mixte : blocs de calcul, élément rédigé et résultat de référence');
  });
  await test('citation inventée ou absente : le serveur le relève, marque le critère incertain et met la copie en tête', async () => {
    const b = await attributionsRedigees(bilal.copieId);
    await E.appeler('saveDraft', { copie_id: bilal.copieId, attribution_id: b.redige.id, blocs: { redaction: 'IA_CITATION_INVENTEE ' + REDACTION } }, bilal.jeton);
    await E.appeler('saveDraft', { copie_id: bilal.copieId, attribution_id: b.mixte.id, blocs: { methode: 'I = P / U', redaction: 'IA_SANS_CITATION il convient' } }, bilal.jeton);
    await E.appeler('submitCopy', { copie_id: bilal.copieId }, bilal.jeton);
    assert.ok((await E.appeler('runPreCorrection', { copie_id: bilal.copieId }, prof.jeton)).ok);
    const f = (await E.lire('devoir_corrections/' + b.redige.id)).donnees;
    assert.ok(f.ia.ecarts.filter((e) => /ne figure pas tel quel dans la copie/.test(e)).length === 2, f.ia.ecarts.join(' | '));
    assert.deepStrictEqual([f.ia.incertains, f.prioritaire, f.ia.criteres.every((c) => c.incertain)], [2, true, true]);
    assert.strictEqual(f.ia.note_proposee, 2, 'la proposition reste telle quelle : l\'enseignant tranche');
    const fm = (await E.lire('devoir_corrections/' + b.mixte.id)).donnees;
    assert.ok(fm.ia.ecarts.some((e) => /« Comparaison au calibre » : points proposés sans passage cité/.test(e)), fm.ia.ecarts.join(' | '));
    const parId = {};
    fm.ia.criteres.forEach((c) => { parId[c.critere_id] = c; });
    assert.deepStrictEqual([parId.conclusion.incertain, parId.methode.incertain, fm.prioritaire], [true, false, true]);
  });
  await test('doute déclaré par l\'IA : enregistré sur le critère, copie prioritaire', async () => {
    const c = await attributionsRedigees(chloe.copieId);
    await E.appeler('saveDraft', { copie_id: chloe.copieId, attribution_id: c.redige.id, blocs: { redaction: 'IA_INCERTAIN on isole pour garder la chaleur' } }, chloe.jeton);
    await E.appeler('submitCopy', { copie_id: chloe.copieId }, chloe.jeton);
    const avant = fausseIa.journal.length;
    const r = await E.appeler('runPreCorrection', { copie_id: chloe.copieId }, prof.jeton);
    assert.deepStrictEqual([r.resultat.corrigees, r.resultat.vides], [2, 1]);
    assert.strictEqual(fausseIa.journal.length - avant, 1, 'l\'exercice mixte laissé vide ne part pas vers l\'IA');
    const f = (await E.lire('devoir_corrections/' + c.redige.id)).donnees;
    assert.deepStrictEqual([f.ia.incertains, f.ia.ecarts, f.prioritaire], [2, [], true]);
    const vide = (await E.lire('devoir_corrections/' + c.mixte.id)).donnees;
    assert.deepStrictEqual([vide.ia.note_proposee, vide.ia.alertes, vide.ia.criteres.length], [0, ['reponse_vide'], 5]);
  });
  await test('l\'enseignant modifie la note d\'un élément puis valide ; l\'étudiant ne voit toujours rien', async () => {
    // Élément attendu : paliers Tout / ¾ / ½ / 0.
    const r = await E.appeler('saveCorrection', { attribution_id: a.redige.id, criteres: [{ critere_id: 'epaisseur', choix: 'zero' }] }, prof.jeton);
    assert.deepStrictEqual([r.resultat.note, r.resultat.note_max], [1, 2]);
    assert.strictEqual((await E.appeler('saveCorrection', { attribution_id: a.redige.id, criteres: [{ critere_id: 'pertes', choix: 'valide' }] }, prof.jeton)).code, 'INVALID_ARGUMENT', '« valide » n\'est pas un palier');
    assert.strictEqual((await E.appeler('saveCorrection', { attribution_id: a.redige.id, criteres: [{ critere_id: 'redaction', choix: 'tout' }] }, prof.jeton)).code, 'INVALID_ARGUMENT', 'le bloc de saisie n\'est pas un critère');
    const v = await E.appeler('validateCorrection', { copie_id: alice.copieId }, prof.jeton);
    assert.deepStrictEqual([v.resultat.points, v.resultat.points_max, v.resultat.note_finale], [7, 8, 17.5]);
    const f = (await E.lire('devoir_corrections/' + a.redige.id)).donnees;
    assert.deepStrictEqual([f.statut, f.ia.criteres[1].points_obtenus, f.finale.criteres[1].points_obtenus, f.finale.criteres[1].choix], ['validee', 1, 0, 'zero'], 'proposition de l\'IA conservée');
    const vue = JSON.stringify((await E.lire('devoir_copies/' + alice.copieId, alice.jeton)).donnees);
    assert.ok(!/"note|"correction|"attendu|"criteres|"extrait/.test(vue));
    assert.strictEqual((await E.lire('devoir_corrections/' + a.redige.id, alice.jeton)).statut, 403);
  });
  await test('correction sans IA d\'une question rédigée : une fiche à zéro, un critère par élément attendu', async () => {
    const d = await attributionsRedigees(dimitri.copieId);
    await E.appeler('saveDraft', { copie_id: dimitri.copieId, attribution_id: d.redige.id, blocs: { redaction: 'On isole.' } }, dimitri.jeton);
    await E.appeler('submitCopy', { copie_id: dimitri.copieId }, dimitri.jeton);
    const avant = fausseIa.journal.length;
    assert.strictEqual((await E.appeler('runPreCorrection', { copie_id: dimitri.copieId, sans_ia: true }, prof.jeton)).resultat.preparees, 2);
    assert.strictEqual(fausseIa.journal.length, avant);
    const f = (await E.lire('devoir_corrections/' + d.redige.id)).donnees;
    assert.deepStrictEqual([f.ia, f.finale.note, f.finale.criteres.map((c) => c.critere_id)], [null, 0, ['pertes', 'epaisseur']]);
  });
  await E.appeler('updateSession', { session_id: s.sessionId, action: 'fermer' }, prof.jeton);
}

// ── Questions de cours (2026-12-12) : 3 questions tirées par étudiant, 1 point chacune (barème papier) ──
// Démonstration : chapitre 03 = un exercice de calcul (demo-ch03-debit) et 5 questions de cours.
// ── Dossiers type examen (2026-12-17) ──────────────────────────────────────
function dossierDemo(id, chapitre) {
  return {
    id, titre: 'Dossier ' + id, chapitre, categorie: 'dossier', type: 'mixte', difficulte: 3, duree_estimee: 30, actif: true,
    parametres: [{ nom: 'PhiT', min: 200000, max: 240000, pas: 1000, unite: 'W', decimales: 0 }, { nom: 'S', min: 4000, max: 5000, pas: 50, unite: 'm²', decimales: 0 }],
    donnees_calculees: [
      { nom: 'Phi', expression: 'PhiT + 50000', unite: 'W', decimales: 0 },
      { nom: 'PhiHL', expression: 'Phi + 85000', unite: 'W', decimales: 0 },
      { nom: 'ratio', expression: '85000 / S', unite: 'W/m²', decimales: 1 }
    ],
    enonce_modele: '<p>Bâtiment de {{S}} m².</p><table><tr><td>Φ_T</td><td>{{PhiT}} W</td></tr></table>',
    questions: [
      { type: 'calcul', enonce_modele: 'Calculer Φ.', resultat: 'Phi', unite: 'W', etapes: ['Φ = {{Phi}} W'] },
      { type: 'calcul', enonce_modele: 'Calculer Φ_HL.', resultat: 'PhiHL', unite: 'W', etapes: ['Φ_HL = {{PhiHL}} W'] },
      { type: 'calcul', enonce_modele: 'Calculer le ratio.', resultat: 'ratio', unite: 'W/m²', etapes: ['{{ratio}} W/m²'] },
      { type: 'redige', enonce_modele: 'Conclure.', elements: [{ id: 'e1', label: 'Comparaison', points: 50, attendu: 'ratio {{ratio}}' }, { id: 'e2', label: 'Conclusion', points: 40, attendu: 'conclusion' }], reponse_modele: 'Ratio {{ratio}}.' }
    ],
    blocs_reponse: [], corrige: { etapes: [] }, medias: [], origine: { source: 'test', exercice: '1' },
    created_at: new Date(), updated_at: new Date()
  };
}

async function suiteDossiers(test, prof, exercices) {
  console.log('Dossiers type examen — séance, tirage, remplacement');
  const chapitre = exercices[0].chapitre;
  const ids = ['demo-dossier-a', 'demo-dossier-b'];
  for (const id of ids) assert.ok((await E.ecrire('devoir_exercices/' + id, dossierDemo(id, chapitre))).ok, 'dossier ' + id);
  const creer = (o) => E.appeler('createSession', Object.assign({ titre: 'Dossier', classe_id: 'classe-demo', exercice_ids: [exercices[0].id], exercices_par_etudiant: 1 }, o), prof.jeton);
  try {
    await test('création : la séance fige les dossiers ; 0 exercice court permis avec un dossier seulement', async () => {
      const c = await creer({ dossier_ids: ids });
      assert.ok(c.ok, c.message);
      assert.deepStrictEqual((await E.lire('devoir_sessions/' + c.resultat.session_id)).donnees.dossiers, { ids, nb: 1 });
      const sans = await creer({});
      assert.ok(sans.ok, sans.message);
      assert.strictEqual((await E.lire('devoir_sessions/' + sans.resultat.session_id)).donnees.dossiers, null);
      const zero = await creer({ dossier_ids: [ids[0]], exercices_par_etudiant: 0, exercice_ids: [] });
      assert.ok(zero.ok, zero.message);
      assert.strictEqual((await creer({ exercices_par_etudiant: 0 })).code, 'INVALID_ARGUMENT', '0 exercice sans dossier : refusé');
      const melange = await creer({ exercice_ids: [exercices[0].id, ids[0]] });
      assert.ok(melange.code === 'FAILED_PRECONDITION' && /Dossier d'examen/.test(melange.message), melange.message);
      const inconnu = await creer({ dossier_ids: [exercices[1].id] });
      assert.ok(inconnu.code === 'FAILED_PRECONDITION' && /ne sont pas des dossiers/.test(inconnu.message), inconnu.message);
    });

    const s = await ouvrirSession(prof, [exercices[0], exercices[1]], { exercices_par_etudiant: 1, quota_remplacements: 2, delai_perte_focus_ms: DELAI, dossier_ids: ids, unique: true });
    const alice = await entrer(s.code, 'etu-11');
    let dos;
    await test('copie : le dossier au rang 1, l\'exercice court au rang 2, quatre blocs, rien du corrigé', async () => {
      const c = await copie(alice.copieId);
      const actives = c.attributions.filter((a) => !a.cours).sort((x, y) => x.rang - y.rang);
      dos = actives[0];
      assert.deepStrictEqual([actives.length, dos.dossier, dos.rang, actives[1].rang, !!actives[1].dossier], [2, true, 1, 2, false]);
      assert.deepStrictEqual(dos.blocs, [1, 2, 3, 4].map((n) => ({ id: 'q' + n, label: 'Réponse à la question ' + n, long: true })));
      assert.strictEqual(dos.questions.length, 4);
      assert.strictEqual((dos.enonce.match(/de-dossier-question"/g) || []).length, 4);
      assert.ok(/<table>/.test(dos.contexte), dos.contexte);
      const vue = JSON.stringify((await E.lire('devoir_copies/' + alice.copieId, alice.jeton)).donnees);
      ['attendu', 'reponse_modele', 'corrige', 'bareme', 'points'].forEach((mot) => assert.ok(vue.indexOf('"' + mot) === -1, 'la copie de l\'étudiant expose « ' + mot + ' »'));
    });
    await test('partie privée : barème papier plafonné à 6, un seul « Choix des données » d\'1 point, historique avec l\'identifiant du dossier', async () => {
      const pa = (await prive(alice.copieId)).attributions[dos.id];
      assert.deepStrictEqual([pa.dossier, pa.type, pa.chapitre], [true, 'dossier', chapitre]);
      assert.ok(ids.indexOf(pa.exercice_id) !== -1);
      // Barème papier (2026-12-18) : quatre questions de 5 points environ, un « Choix des données » d'1 point, plafond 6.
      assert.strictEqual(pa.bareme_papier, true);
      assert.strictEqual(pa.plafond, 6);
      assert.strictEqual(pa.bareme.filter((c) => c.surlignage).length, 1);
      assert.strictEqual(pa.bareme.find((c) => c.surlignage).points, 1);
      assert.strictEqual(dos.surlignage_note, true);
      const h = (await E.lire('devoir_historique/etu-11')).donnees.exercice_ids;
      assert.ok(h.indexOf(pa.exercice_id) !== -1, h.join(', '));
    });
    await test('remplacement par l\'enseignant : un autre dossier, au même rang', async () => {
      const avant = (await prive(alice.copieId)).attributions[dos.id].exercice_id;
      const r = await E.appeler('replaceAssignment', { copie_id: alice.copieId, attribution_id: dos.id }, prof.jeton);
      assert.ok(r.ok, r.message);
      const c = await copie(alice.copieId);
      const nouveau = c.attributions.find((a) => a.dossier && a.statut === 'active');
      assert.ok(nouveau && nouveau.id !== dos.id && nouveau.rang === 1);
      const apres = (await prive(alice.copieId)).attributions[nouveau.id].exercice_id;
      assert.ok(apres !== avant && ids.indexOf(apres) !== -1, avant + ' → ' + apres);
      assert.strictEqual(c.attributions.find((a) => a.id === dos.id).statut, 'invalidee');
    });
    await E.appeler('updateSession', { session_id: s.sessionId, action: 'fermer' }, prof.jeton);
  } finally {
    for (const id of ids) await E.supprimer('devoir_exercices/' + id);
  }
}

// ── Barème « papier » (2026-12-19) : copie complète (cours, dossier, calcul) ───────────────
// Spec : docs/superpowers/specs/2026-12-18-correction-telephone-bareme-papier-design.md (§5.1).
// Dossier : trois calculs (5 points chacun) + une conclusion à cinq éléments (1 point chacun)
// + « Choix des données » (1 point) = 21 points, plafonnés à 6 dans la note.
function dossierPapier(id, chapitre) {
  const d = dossierDemo(id, chapitre);
  d.questions[3] = {
    type: 'redige', enonce_modele: 'Conclure.', reponse_modele: 'Ratio {{ratio}}.',
    elements: [1, 2, 3, 4, 5].map((n) => ({ id: 'e' + n, label: 'Élément ' + n, points: 18, attendu: 'élément ' + n + ' (ratio {{ratio}})' }))
  };
  return d;
}

async function suitePapier(test, prof, cours, fausseIa) {
  console.log('Barème papier — choix par critère, dossier plafonné à 6, note sur 20');
  const debit = cours.filter((x) => x.categorie !== 'cours');
  const ID = 'demo-dossier-papier';
  // etu-11 : la classe de démonstration n'a que 11 noms ; ce nom sert déjà à suiteDossiers (séance
  // fermée juste avant). Sa copie validée ici reste dans son historique et dans les notes de la
  // classe : les suites lancées ensuite (TD, entraînement, rangs, attente, notes) ne doivent pas
  // supposer etu-11 vierge, et cette suite doit rester avant suiteNotes (qui efface les notes).
  assert.ok((await E.ecrire('devoir_exercices/' + ID, dossierPapier(ID, debit[0].chapitre))).ok, 'dossier ' + ID);
  try {
    const s = await ouvrirSession(prof, debit, { exercices_par_etudiant: 1, quota_remplacements: 0, dossier_ids: [ID], unique: true });
    const alice = await entrer(s.code, 'etu-11');
    let att;
    await test('papier : copie à trois parties (cours, dossier, calcul), pré-corrigée par choix', async () => {
      const c = await copie(alice.copieId);
      const actives = c.attributions.filter((a) => a.statut === 'active').sort((x, y) => x.rang - y.rang);
      att = { cours: actives.find((a) => a.cours), dossier: actives.find((a) => a.dossier), calcul: actives.find((a) => !a.cours && !a.dossier) };
      assert.ok(att.cours && att.dossier && att.calcul, actives.map((a) => a.titre).join(', '));
      for (const a of actives) {
        const blocs = {};
        a.blocs.forEach((b) => { blocs[b.id] = 'Réponse ' + b.id; });
        const r = await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: a.id, blocs }, alice.jeton);
        assert.ok(r.ok, r.message);
      }
      assert.strictEqual((await E.appeler('submitCopy', { copie_id: alice.copieId }, alice.jeton)).resultat.statut, 'rendue');
      const r = await E.appeler('runPreCorrection', { copie_id: alice.copieId }, prof.jeton);
      assert.ok(r.ok, r.message);
      assert.deepStrictEqual([r.resultat.corrigees, r.resultat.erreurs], [3, 0]);
      const fd = (await E.lire('devoir_corrections/' + att.dossier.id)).donnees;
      assert.deepStrictEqual([fd.bareme_papier, fd.plafond, fd.finale.note_max], [true, 6, 21]);
      assert.ok(fd.finale.criteres.every((k) => (k.echelle === 'oui_non' || k.echelle === 'paliers') && typeof k.choix === 'string'), JSON.stringify(fd.finale.criteres));
      assert.ok(fd.finale.criteres.filter((k) => !k.surlignage).every((k) => /^q[1-4]$/.test(k.bloc)), 'chaque critère d\'une question garde son bloc');
      // Rien n'est surligné : « Choix des données » proposé « absent », 0 point ; le reste est juste.
      const donnees = fd.finale.criteres.find((k) => k.surlignage);
      assert.deepStrictEqual([donnees.choix, donnees.points_obtenus, fd.finale.note], ['absent', 0, 20]);
      const fc = (await E.lire('devoir_corrections/' + att.cours.id)).donnees;
      assert.deepStrictEqual([fc.bareme_papier, fc.plafond, fc.finale.note, fc.finale.note_max], [true, null, 3, 3]);
      // Estimée : 5 + 20 / 21 × 6 + 3 = 13,71 / 14 → 19,59 → 19,5.
      assert.strictEqual((await prive(alice.copieId)).correction.note_estimee, 19.5);
    });
    await test('papier : validation — calcul 4 / 5, dossier 15,75 / 21 → 4,5 / 6, cours 2,25 / 3 → 10,75 / 14 → 15,5', async () => {
      const choisir = async (a, ecarts) => {
        const bareme = (await prive(alice.copieId)).attributions[a.id].bareme;
        const criteres = bareme.map((k) => ({ critere_id: k.id, choix: ecarts[k.id] || (k.echelle === 'paliers' ? 'tout' : 'valide') }));
        const r = await E.appeler('saveCorrection', { attribution_id: a.id, criteres }, prof.jeton);
        assert.ok(r.ok, r.message);
        return r.resultat;
      };
      assert.deepStrictEqual(await choisir(att.calcul, { unite: 'invalide' }).then((r) => [r.note, r.note_max]), [4, 5]);
      const dossier = await choisir(att.dossier, { q1_methode: 'invalide', q2_unite: 'invalide', q3_resultat: 'invalide', q4_e1: 'zero', q4_e2: 'trois_quarts' });
      assert.deepStrictEqual([dossier.note, dossier.note_max], [15.75, 21]);
      assert.deepStrictEqual(await choisir(att.cours, { q2: 'trois_quarts', q3: 'moitie' }).then((r) => [r.note, r.note_max]), [2.25, 3]);
      assert.strictEqual((await prive(alice.copieId)).correction.note_estimee, 15.5, 'note estimée au même calcul');
      const v = await E.appeler('validateCorrection', { copie_id: alice.copieId }, prof.jeton);
      assert.ok(v.ok, v.message);
      // Points et maximum après plafond : 4 + 4,5 + 2,25 = 10,75 sur 5 + 6 + 3 = 14 ; 20 × 10,75 / 14 = 15,36 → 15,5.
      assert.deepStrictEqual([v.resultat.points, v.resultat.points_max, v.resultat.note_finale, v.resultat.note_sur], [10.75, 14, 15.5, 20]);
      const p = await prive(alice.copieId);
      assert.deepStrictEqual([p.correction.statut, p.correction.note_finale, p.correction.points, p.correction.points_max], ['validee', 15.5, 10.75, 14]);
    });
    await test('papier : dossier non compté → calcul et cours seuls, 6,25 / 8 → 15,5', async () => {
      const r = await E.appeler('saveCorrection', { attribution_id: att.dossier.id, compte_dans_note: false }, prof.jeton);
      assert.ok(r.ok, r.message);
      const v = await E.appeler('validateCorrection', { copie_id: alice.copieId }, prof.jeton);
      // 20 × 6,25 / 8 = 15,625 → 15,5.
      assert.deepStrictEqual([v.resultat.points, v.resultat.points_max, v.resultat.note_finale], [6.25, 8, 15.5]);
    });
    await E.appeler('updateSession', { session_id: s.sessionId, action: 'fermer' }, prof.jeton);
  } finally {
    await E.supprimer('devoir_exercices/' + ID);
  }
}

// ── Conversion des anciens devoirs au barème papier (2026-12-19) ────────────────────────────
// scripts/devoir-convertir-papier.js lancé contre l'émulateur (jamais la production : projet
// « demo-… », FIRESTORE_EMULATOR_HOST forcé, identifiants ADC retirés de l'environnement).
// Une évaluation réelle (cours, dossier, calcul) dont les copies sont « vieillies » à l'ancien
// barème en points (celui du tirage d'avant le 2026-12-19, rebâti depuis le corrigé figé), avec
// des fiches à l'ancien format : A pré-corrigée, B validée, C avec une fiche en erreur et un
// exercice non noté, D encore en composition ; un entraînement (copie ouverte, copie corrigée)
// et un TD écrits à la main.
// Lancement asynchrone : un lancement bloquant figerait la boucle d'événements, et les connexions
// gardées ouvertes vers l'émulateur des fonctions seraient fermées sous nos pieds (« fetch failed »).
function lancerConversion(args) {
  const { spawn } = require('child_process');
  const env = Object.assign({}, process.env);
  delete env.GOOGLE_APPLICATION_CREDENTIALS;
  env.FIRESTORE_EMULATOR_HOST = env.FIRESTORE_EMULATOR_HOST || (E.HOTE + ':' + E.PORTS.firestore);
  return new Promise((resolve, reject) => {
    const p = spawn(process.execPath, [require('path').join(__dirname, 'devoir-convertir-papier.js'), '--projet', E.PROJET].concat(args), { env });
    let sortie = '';
    p.stdout.on('data', (d) => { sortie += d; });
    p.stderr.on('data', (d) => { sortie += d; });
    p.on('error', reject);
    p.on('close', (code) => resolve({ code, sortie }));
  });
}
// Document tel que l'émulateur le rend (champs encodés et heure de dernière écriture) : deux
// lectures égales prouvent que le document n'a pas été réécrit, même à l'identique.
async function brut(chemin) {
  const r = await fetch('http://' + E.HOTE + ':' + E.PORTS.firestore + '/v1/projects/' + E.PROJET + '/databases/(default)/documents/' + chemin, { headers: { Authorization: 'Bearer owner' } });
  return r.ok ? r.text() : 'absent ' + r.status;
}
async function bruts(chemins) {
  const o = {};
  for (const c of chemins) o[c] = await brut(c);
  return o;
}
// Ancien barème en points d'une attribution, tel que le tirage le figeait avant le 2026-12-19.
function baremeAncien(pa) {
  const element = (el) => ({ id: el.id, label: el.label, points: el.points, nature: 'element', attendu: el.attendu, bloc: el.bloc });
  if (pa.cours) return pa.corrige.elements.map(element);
  if (pa.dossier) {
    const d = pa.bareme.find((c) => c.surlignage);
    return [{ id: 'donnees', label: d.label, points: Moteur.DOSSIER.points_donnees, nature: 'element', surlignage: true, attendu: d.attendu }].concat(pa.corrige.elements.map(element));
  }
  return Moteur.criteresReponseUnique(100, pa.corrige);
}
// Fiche de correction à l'ancien format (functions/src/correction.ts avant le 2026-12-19).
// o : obtenus { critere: points }, absents [critere], statut, compte, sansIa, erreur, modifications.
function ficheAncienne(c, a, pa, o) {
  const opt = o || {};
  const obtenus = opt.obtenus || {};
  const pts = (b) => obtenus[b.id] !== undefined ? obtenus[b.id] : (opt.zero ? 0 : b.points);
  const criteres = pa.bareme.map((b) => Object.assign({ critere_id: b.id, label: b.label, points_obtenus: pts(b), points_max: b.points }, b.nature ? { nature: b.nature } : {}, b.surlignage ? { surlignage: true } : {}));
  const note = criteres.reduce((s, k) => s + k.points_obtenus, 0);
  const noteMax = pa.bareme.reduce((s, b) => s + b.points, 0);
  const ia = opt.sansIa ? null : {
    criteres: pa.bareme.map((b) => ({ critere_id: b.id, statut: (opt.absents || []).indexOf(b.id) !== -1 ? 'absent' : (pts(b) === b.points ? 'valide' : 'partiel'), points_obtenus: pts(b), justification: 'Lu dans la copie.', extrait_reponse: '', incertain: false })),
    note_proposee: note, note_max: noteMax, commentaire_pour_etudiant: 'Bon travail.', axes_progression: [{ axe: 'Unités', action_concrete: 'Les écrire.' }], erreurs: [],
    prioritaire: false, modele: 'claude-ancien', version_prompt: 'origine', version_code: 'ancien', essais: 1, cree_a: new Date(Date.now() - 86400000)
  };
  return {
    session_id: c.session_id, copie_id: c.id, etudiant_id: c.etudiant_id, attribution_id: a.id, exercice_id: pa.exercice_id, rang: a.rang, statut_attribution: a.statut,
    chapitre: pa.chapitre || null, titre: pa.titre || '', type: pa.type || 'chiffre', cours: !!pa.cours,
    statut: opt.statut || 'brouillon', compte_dans_note: opt.compte !== false, source: opt.sansIa ? 'enseignant' : 'ia', erreur_ia: opt.erreur || null, prioritaire: !!opt.erreur,
    ia, ia_precedentes: [], finale: { criteres, note, note_max: noteMax, commentaire_pour_etudiant: 'Bon travail.', axes_progression: [], erreurs: [] },
    modifications: opt.modifications || [], created_at: new Date(Date.now() - 86400000), updated_at: new Date(Date.now() - 86400000)
  };
}

async function suiteConversionPapier(test, prof, cours) {
  console.log('Conversion des anciens devoirs au barème papier (script admin, sauvegarde d\'abord)');
  const os = require('os');
  const fs = require('fs');
  const path = require('path');
  const debit = cours.filter((x) => x.categorie !== 'cours');
  const ID = 'demo-dossier-conversion';
  const dossiers = [];
  const dossierTemp = () => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'conversion-papier-')); dossiers.push(d); return d; };
  const ecrits = [];   // documents écrits à la main (entraînement, TD), effacés à la fin
  const ecrire = async (chemin, donnees) => { assert.ok((await E.ecrire(chemin, donnees)).ok, chemin); ecrits.push(chemin); };
  assert.ok((await E.ecrire('devoir_exercices/' + ID, dossierDemo(ID, debit[0].chapitre))).ok, 'dossier ' + ID);
  let s = null;
  try {
    s = await ouvrirSession(prof, debit, { exercices_par_etudiant: 1, quota_remplacements: 0, dossier_ids: [ID], unique: true });
    const eleves = {};
    for (const [cle, etu] of [['A', 'etu-08'], ['B', 'etu-09'], ['C', 'etu-10'], ['D', 'etu-06']]) eleves[cle] = await entrer(s.code, etu);
    // Composition : A, B, C rendent ; D compose encore.
    const parts = {};
    for (const cle of Object.keys(eleves)) {
      const u = eleves[cle];
      const c = await copie(u.copieId);
      const actives = c.attributions.filter((a) => a.statut === 'active');
      parts[cle] = { cours: actives.find((a) => a.cours), dossier: actives.find((a) => a.dossier), calcul: actives.find((a) => !a.cours && !a.dossier) };
      assert.ok(parts[cle].cours && parts[cle].dossier && parts[cle].calcul, cle + ' : ' + actives.map((a) => a.titre).join(', '));
      for (const a of actives) {
        const blocs = {};
        a.blocs.forEach((b) => { blocs[b.id] = 'Réponse de ' + cle + ' ' + b.id; });
        assert.ok((await E.appeler('saveDraft', { copie_id: u.copieId, attribution_id: a.id, blocs }, u.jeton)).ok);
      }
      if (cle !== 'D') assert.strictEqual((await E.appeler('submitCopy', { copie_id: u.copieId }, u.jeton)).resultat.statut, 'rendue');
    }
    // Vieillissement : barème en points d'avant le 2026-12-19 dans la partie privée (le barème papier
    // du tirage doit s'en déduire exactement), fiches et notes à l'ancien format.
    const tirage = {};    // copie → attribution → barème papier du tirage
    const anciens = {};   // copie → attribution → partie privée vieillie
    for (const cle of Object.keys(eleves)) {
      const id = eleves[cle].copieId;
      const p = await prive(id);
      tirage[cle] = {};
      anciens[cle] = {};
      Object.keys(p.attributions).forEach((aid) => {
        const pa = p.attributions[aid];
        assert.strictEqual(pa.bareme_papier, true, 'contrôle : tirage papier');
        const ancien = baremeAncien(pa);
        assert.deepStrictEqual(Moteur.baremePapier(ancien, { cours: !!pa.cours, dossier: !!pa.dossier }), { bareme: pa.bareme, plafond: pa.plafond }, cle + ' : ancien barème rebâti fidèlement');
        tirage[cle][aid] = pa.bareme;
        const vieux = Object.assign({}, pa, { bareme: ancien });
        delete vieux.bareme_papier;
        delete vieux.plafond;
        p.attributions[aid] = vieux;
        anciens[cle][aid] = vieux;
      });
      assert.ok((await E.ecrire('devoir_copies_prive/' + id, p)).ok);
    }
    const fichesEcrites = {};
    const ecrireFiches = async (cle, options) => {
      const c = Object.assign({ id: eleves[cle].copieId }, await copie(eleves[cle].copieId));
      fichesEcrites[cle] = {};
      const lignes = [];
      for (const k of ['cours', 'dossier', 'calcul']) {
        const a = parts[cle][k];
        const f = ficheAncienne(c, a, anciens[cle][a.id], options[k]);
        assert.ok((await E.ecrire('devoir_corrections/' + a.id, f)).ok);
        fichesEcrites[cle][k] = f;
        if (f.compte_dans_note) lignes.push({ points: f.finale.note, max: f.finale.note_max, cours: f.cours });
      }
      return Moteur.noteSur20Ponderee(lignes, 0.5);
    };
    const coursA = anciens.A[parts.A.cours.id].bareme;
    const dossierA = anciens.A[parts.A.dossier.id].bareme;
    const q1A = coursA.filter((b) => b.bloc === 'q1');
    const ancienneA = await ecrireFiches('A', {
      cours: { obtenus: { [q1A[0].id]: 0 } },
      dossier: { obtenus: { q1_methode: Math.round(dossierA.find((b) => b.id === 'q1_methode').points / 2) } },
      calcul: { obtenus: { resultat: 0 }, absents: ['resultat'] }
    });
    await E.majChamps('devoir_copies_prive/' + eleves.A.copieId, { correction: { statut: 'pre_corrigee', note_finale: null, note_estimee: ancienneA } });
    const modif = { a: new Date(), par: prof.uid || 'prof', avant: { note: 100, criteres: [], compte_dans_note: true }, apres: { note: 75, compte_dans_note: true } };
    const ancienneB = await ecrireFiches('B', {
      cours: { statut: 'validee' }, dossier: { statut: 'validee', obtenus: { q2_unite: 0 } }, calcul: { statut: 'validee', obtenus: { unite: 0 }, modifications: [modif] }
    });
    await E.majChamps('devoir_copies_prive/' + eleves.B.copieId, { correction: { statut: 'validee', note_finale: ancienneB, note_sur: 20, points: 1, points_max: 2, note_estimee: ancienneB, validee_a: new Date() } });
    const ancienneC = await ecrireFiches('C', {
      cours: {}, dossier: { statut: 'non_notee', compte: false, sansIa: true, zero: true },
      calcul: { statut: 'erreur_ia', sansIa: true, erreur: 'Service de pré-correction injoignable.', zero: true }
    });
    await E.majChamps('devoir_copies_prive/' + eleves.C.copieId, { correction: { statut: 'pre_corrigee', note_finale: null, note_estimee: ancienneC } });

    // Entraînement (écrit à la main, classe à part) : une copie ouverte, une copie corrigée.
    const ENT = 'conv-entrainement';
    const paEnt = anciens.A[parts.A.calcul.id];
    const attEnt = (id) => ({ id, rang: 1, statut: 'active', titre: 'Exercice', blocs: [{ id: 'reponse', label: 'Votre réponse', long: true }] });
    await ecrire('devoir_sessions/' + ENT, { type: 'entrainement', classe_id: 'classe-conversion', titre: 'Entraînement — conversion', statut: 'fermee', created_at: new Date() });
    await ecrire('devoir_copies/' + ENT + '_1', { session_id: ENT, type: 'entrainement', statut: 'connecte', etudiant_id: 'conv-e1', nom: 'Eva E.', attributions: [attEnt('conv-ent-a1')], reponses: { 'conv-ent-a1': { blocs: { reponse: 'P = U × I' } } } });
    await ecrire('devoir_copies_prive/' + ENT + '_1', { attributions: { 'conv-ent-a1': paEnt } });
    await ecrire('devoir_copies/' + ENT + '_2', { session_id: ENT, type: 'entrainement', statut: 'rendue', etudiant_id: 'conv-e1', nom: 'Eva E.', attributions: [attEnt('conv-ent-a2')], reponses: { 'conv-ent-a2': { blocs: { reponse: 'P = 1150' } } } });
    const ficheEnt = ficheAncienne({ id: ENT + '_2', session_id: ENT, etudiant_id: 'conv-e1' }, attEnt('conv-ent-a2'), paEnt, { obtenus: { methode: 34 } });
    await ecrire('devoir_copies_prive/' + ENT + '_2', { attributions: { 'conv-ent-a2': paEnt }, correction: { statut: 'pre_corrigee', note_finale: null, note_estimee: Moteur.noteSur20Ponderee([{ points: ficheEnt.finale.note, max: ficheEnt.finale.note_max }], 0.5) } });
    await ecrire('devoir_corrections/conv-ent-a2', ficheEnt);
    // TD (écrit à la main) : jamais touché, même nommé.
    const TD = 'conv-td';
    await ecrire('devoir_sessions/' + TD, { type: 'td', classe_id: 'classe-conversion', titre: 'TD — conversion', statut: 'fermee', created_at: new Date() });
    await ecrire('devoir_copies/' + TD + '_1', { session_id: TD, type: 'td', statut: 'rendue', etudiant_id: 'conv-t1', nom: 'Théo T.', attributions: [{ id: 'conv-td-a1', partie: 'A' }] });
    await ecrire('devoir_copies_prive/' + TD + '_1', { attributions: { 'conv-td-a1': { type: 'td', bareme: [{ id: 'debit', label: 'Débit', points: 4, nature: 'champ' }], corrige: { debit: '12' } } }, correction: { statut: 'validee', note_finale: 15, points: 3, points_max: 4 } });
    await ecrire('devoir_corrections/conv-td-a1', { copie_id: TD + '_1', attribution_id: 'conv-td-a1', type: 'td', statut: 'validee', compte_dans_note: true, ia: null,
      finale: { criteres: [{ critere_id: 'debit', label: 'Débit', points_obtenus: 3, points_max: 4, nature: 'champ' }], note: 3, note_max: 4, commentaire_pour_etudiant: 'Bien.', axes_progression: [], erreurs: [] } });

    const copiesEval = Object.keys(eleves).map((k) => eleves[k].copieId);
    const toutesCopies = copiesEval.concat([ENT + '_1', ENT + '_2', TD + '_1']);
    const fichesIds = [].concat(...['A', 'B', 'C'].map((k) => ['cours', 'dossier', 'calcul'].map((x) => parts[k][x].id)), ['conv-ent-a2', 'conv-td-a1']);
    const chemins = [].concat(toutesCopies.map((id) => 'devoir_copies/' + id), toutesCopies.map((id) => 'devoir_copies_prive/' + id),
      fichesIds.map((id) => 'devoir_corrections/' + id), ['devoir_sessions/' + s.sessionId, 'devoir_sessions/' + ENT, 'devoir_sessions/' + TD]);
    const TD_CHEMINS = ['devoir_sessions/' + TD, 'devoir_copies/' + TD + '_1', 'devoir_copies_prive/' + TD + '_1', 'devoir_corrections/conv-td-a1'];
    const seances = ['--session', s.sessionId, '--session', ENT, '--session', TD];
    const avant = await bruts(chemins);

    await test('conversion : --appliquer sans dossier de sauvegarde, ou vers un dossier absent → refus, rien d\'écrit', async () => {
      const r1 = await lancerConversion(['--appliquer'].concat(seances));
      assert.ok(r1.code === 2 && /exige --sauvegarde-dans/.test(r1.sortie), r1.sortie);
      const r2 = await lancerConversion(['--appliquer', '--sauvegarde-dans', path.join(os.tmpdir(), 'nexiste-pas-' + Date.now())].concat(seances));
      assert.ok(r2.code === 2 && /n'existe pas/.test(r2.sortie), r2.sortie);
      assert.deepStrictEqual(await bruts(chemins), avant);
    });

    await test('conversion : simulation par défaut — rapport (élèves, notes avant → après), aucune écriture, pas de sauvegarde', async () => {
      const dir = dossierTemp();
      const r = await lancerConversion(['--sauvegarde-dans', dir].concat(seances));
      assert.strictEqual(r.code, 0, r.sortie);
      assert.ok(/SIMULATION \(aucune écriture\)/.test(r.sortie) && /ÉMULATEUR/.test(r.sortie), r.sortie);
      const nomA = (await copie(eleves.A.copieId)).nom;
      assert.ok(nomA && r.sortie.indexOf(nomA) !== -1 && /Eva E\./.test(r.sortie), 'élèves nommés dans le rapport');
      assert.ok(/À CONVERTIR/.test(r.sortie) && /note estimée [0-9,]+ → [0-9,]+/.test(r.sortie) && /NOTE VALIDÉE [0-9,]+ → [0-9,]+ \/ 20/.test(r.sortie), r.sortie);
      assert.ok(/copies à convertir 6 /.test(r.sortie), r.sortie);
      assert.ok(!/Théo T\./.test(r.sortie), 'le TD n\'apparaît pas');
      assert.deepStrictEqual(await bruts(chemins), avant, 'aucun document réécrit');
      const fichiers = fs.readdirSync(dir);
      assert.ok(fichiers.some((f) => /-simulation-rapport\.txt$/.test(f)) && fichiers.some((f) => /-simulation-rapport\.json$/.test(f)), fichiers.join(', '));
      assert.ok(!fichiers.some((f) => /sauvegarde/.test(f)), 'pas de sauvegarde en simulation');
    });

    const dirApp = dossierTemp();
    let rapport = null;
    let sauvegarde = null;
    await test('conversion : application — sauvegarde complète écrite d\'abord, rapport .txt et .json, six copies converties', async () => {
      const r = await lancerConversion(['--appliquer', '--sauvegarde-dans', dirApp].concat(seances));
      assert.strictEqual(r.code, 0, r.sortie);
      const fichiers = fs.readdirSync(dirApp);
      const fs_ = fichiers.find((f) => /-sauvegarde\.json$/.test(f));
      assert.ok(fs_ && fichiers.some((f) => /-rapport\.txt$/.test(f)), fichiers.join(', '));
      sauvegarde = JSON.parse(fs.readFileSync(path.join(dirApp, fs_), 'utf8'));
      rapport = JSON.parse(fs.readFileSync(path.join(dirApp, fichiers.find((f) => /-rapport\.json$/.test(f))), 'utf8'));
      assert.deepStrictEqual([rapport.appliquer, rapport.totaux.converties, rapport.totaux.non_converties, rapport.totaux.seances_td], [true, 6, 0, 1]);
      assert.deepStrictEqual(rapport.copies.map((c) => c.etat), new Array(6).fill('CONVERTIE'));
      assert.ok(rapport.copies.some((c) => c.nom === 'Eva E.') && !rapport.copies.some((c) => c.nom === 'Théo T.'));
      assert.deepStrictEqual(rapport.baremes_inhabituels, [], 'barèmes connus seulement (démarche, éléments, cours, données de dossier)');
      assert.ok(/Barèmes papier inhabituels .* : 0/.test(r.sortie), r.sortie);
      // La sauvegarde garde les documents d'avant : ancien barème en points, ancienne finale.
      const pa = sauvegarde.documents['devoir_copies_prive/' + eleves.A.copieId].attributions[parts.A.calcul.id];
      assert.deepStrictEqual(pa.bareme.map((b) => b.points), [10, 35, 15, 15, 25]);
      assert.strictEqual(sauvegarde.documents['devoir_corrections/' + parts.B.calcul.id].finale.note_max, 100);
      assert.ok(sauvegarde.documents['devoir_copies/' + eleves.A.copieId].reponses, 'copie de l\'étudiant sauvegardée aussi');
      assert.strictEqual(sauvegarde.documents['devoir_corrections/' + parts.B.calcul.id].modifications[0].a.__type, 'timestamp');
      assert.ok(!Object.keys(sauvegarde.documents).some((k) => /conv-td/.test(k)), 'rien du TD');
    });

    await test('conversion : devoir_copies (réponses, énoncés) et TD identiques octet pour octet, heure d\'écriture comprise', async () => {
      const apres = await bruts(chemins);
      toutesCopies.forEach((id) => assert.strictEqual(apres['devoir_copies/' + id], avant['devoir_copies/' + id], id));
      TD_CHEMINS.concat(['devoir_sessions/' + s.sessionId, 'devoir_sessions/' + ENT]).forEach((c) => assert.strictEqual(apres[c], avant[c], c));
    });

    await test('conversion : seconde exécution sans effet (rien à convertir, aucun document réécrit)', async () => {
      const entre = await bruts(chemins);
      const r = await lancerConversion(['--appliquer', '--sauvegarde-dans', dossierTemp()].concat(seances));
      assert.strictEqual(r.code, 0, r.sortie);
      assert.ok(/copies converties 0 /.test(r.sortie) && /aucune copie à convertir/.test(r.sortie), r.sortie);
      assert.deepStrictEqual(await bruts(chemins), entre);
    });

    await test('conversion : copie pré-corrigée — barèmes papier (ancien gardé), fiches converties, proposition intacte, note estimée = celle du serveur', async () => {
      const p = await prive(eleves.A.copieId);
      Object.keys(tirage.A).forEach((aid) => {
        const pa = p.attributions[aid];
        assert.deepStrictEqual(pa.bareme, tirage.A[aid], 'barème papier = celui du tirage');
        assert.deepStrictEqual(pa.bareme_avant, anciens.A[aid].bareme);
        assert.deepStrictEqual([pa.bareme_papier, pa.plafond], [true, pa.dossier ? 6 : null]);
        ['corrige', 'valeurs', 'exercice_id'].forEach((k) => assert.deepStrictEqual(pa[k], anciens.A[aid][k], k));
      });
      const fc = (await E.lire('devoir_corrections/' + parts.A.calcul.id)).donnees;
      assert.deepStrictEqual([fc.bareme_papier, fc.plafond, fc.statut], [true, null, 'brouillon']);
      assert.deepStrictEqual(fc.finale.criteres.map((k) => [k.critere_id, k.choix, k.points_obtenus]), [['methode', 'valide', 2], ['calcul', 'valide', 1], ['resultat', 'absent', 0], ['unite', 'valide', 1]]);
      assert.deepStrictEqual(fc.ia, fichesEcrites.A.calcul.ia, 'proposition d\'origine intacte');
      assert.deepStrictEqual(fc.finale_avant_papier, fichesEcrites.A.calcul.finale);
      assert.strictEqual(fc.conversion_papier.sans_choix, false);
      const fd = (await E.lire('devoir_corrections/' + parts.A.dossier.id)).donnees;
      assert.deepStrictEqual([fd.plafond, fd.finale.plafond], [6, 6]);
      assert.strictEqual(fd.finale.criteres.find((k) => k.critere_id === 'q1_methode').choix, 'partiel');
      assert.strictEqual(fd.finale.criteres.find((k) => k.surlignage).choix, 'valide');
      const fco = (await E.lire('devoir_corrections/' + parts.A.cours.id)).donnees;
      assert.deepStrictEqual(fco.finale.criteres.map((k) => k.critere_id), ['q1', 'q2', 'q3']);
      assert.ok(fco.finale.criteres[0].choix !== 'tout' && fco.finale.criteres[1].choix === 'tout', JSON.stringify(fco.finale.criteres));
      const estimee = p.correction.note_estimee;
      assert.deepStrictEqual([p.correction.note_estimee_avant_papier, p.correction.statut, p.conversion_papier.version], [ancienneA, 'pre_corrigee', 1]);
      // La note que la validation calcule sur les fiches converties est celle que le script a écrite.
      const v = await E.appeler('validateCorrection', { copie_id: eleves.A.copieId }, prof.jeton);
      assert.ok(v.ok, v.message);
      assert.strictEqual(v.resultat.note_finale, estimee);
      const ligne = rapport.copies.find((c) => c.copie_id === eleves.A.copieId);
      assert.deepStrictEqual([ligne.note_estimee_avant, ligne.note_estimee_apres], [ancienneA, estimee]);
    });

    await test('conversion : copie validée — reste validée, note finale recalculée (l\'ancienne gardée), historique intact', async () => {
      const p = await prive(eleves.B.copieId);
      assert.deepStrictEqual([p.correction.statut, p.correction.note_finale_avant_papier, p.correction.points_avant_papier, p.correction.points_max_avant_papier], ['validee', ancienneB, 1, 2]);
      const fc = (await E.lire('devoir_corrections/' + parts.B.calcul.id)).donnees;
      assert.deepStrictEqual([fc.statut, fc.modifications.length, fc.finale.criteres.find((k) => k.critere_id === 'unite').choix], ['validee', 1, 'invalide']);
      const avantRevalidation = [p.correction.note_finale, p.correction.points, p.correction.points_max];
      assert.strictEqual(p.correction.note_estimee, p.correction.note_finale);
      const v = await E.appeler('validateCorrection', { copie_id: eleves.B.copieId }, prof.jeton);
      assert.ok(v.ok, v.message);
      assert.deepStrictEqual([v.resultat.note_finale, v.resultat.points, v.resultat.points_max], avantRevalidation, 'même calcul que le serveur');
      const ligne = rapport.copies.find((c) => c.copie_id === eleves.B.copieId);
      assert.deepStrictEqual([ligne.note_finale_avant, ligne.note_finale_apres], [ancienneB, avantRevalidation[0]]);
    });

    await test('conversion : fiche en erreur et exercice non noté — finale papier sans choix, statut gardé', async () => {
      const fe = (await E.lire('devoir_corrections/' + parts.C.calcul.id)).donnees;
      assert.deepStrictEqual([fe.statut, fe.erreur_ia, fe.bareme_papier, fe.conversion_papier.sans_choix], ['erreur_ia', 'Service de pré-correction injoignable.', true, true]);
      assert.ok(fe.finale.criteres.every((k) => k.choix === null && k.points_obtenus === 0 && k.echelle), JSON.stringify(fe.finale.criteres));
      const fn = (await E.lire('devoir_corrections/' + parts.C.dossier.id)).donnees;
      assert.deepStrictEqual([fn.statut, fn.compte_dans_note, fn.plafond], ['non_notee', false, 6]);
      assert.ok(fn.finale.criteres.every((k) => k.choix === null));
      const p = await prive(eleves.C.copieId);
      // Seuls le cours (3 sur 3) et le calcul en erreur (0 sur 5) comptent : 3 / 8 → 7,5.
      assert.deepStrictEqual([p.correction.note_estimee, p.correction.note_estimee_avant_papier], [7.5, ancienneC]);
    });

    await test('conversion : copie encore en composition — barèmes seuls ; rendue ensuite, elle se pré-corrige au barème papier', async () => {
      const p = await prive(eleves.D.copieId);
      Object.keys(tirage.D).forEach((aid) => assert.deepStrictEqual([p.attributions[aid].bareme, p.attributions[aid].bareme_papier], [tirage.D[aid], true]));
      assert.strictEqual(p.correction, undefined);
      assert.strictEqual((await E.appeler('submitCopy', { copie_id: eleves.D.copieId }, eleves.D.jeton)).resultat.statut, 'rendue');
      const r = await E.appeler('runPreCorrection', { copie_id: eleves.D.copieId, sans_ia: true }, prof.jeton);
      assert.ok(r.ok, r.message);
      const fd = (await E.lire('devoir_corrections/' + parts.D.dossier.id)).donnees;
      assert.deepStrictEqual([fd.bareme_papier, fd.plafond], [true, 6]);
    });

    await test('conversion : entraînement — copie ouverte (barème seul, 5 points sans « données »), copie corrigée convertie', async () => {
      const ouverte = await prive(ENT + '_1');
      assert.deepStrictEqual(ouverte.attributions['conv-ent-a1'].bareme.map((k) => [k.id, k.points]), [['methode', 2], ['calcul', 1], ['resultat', 1], ['unite', 1]]);
      const fe = (await E.lire('devoir_corrections/conv-ent-a2')).donnees;
      // 34 / 35 en formule : « Partielle » (la moitié) ; 99 / 100 → 20 avant, 4 / 5 → 16 après.
      assert.deepStrictEqual(fe.finale.criteres.map((k) => k.choix), ['partiel', 'valide', 'valide', 'valide']);
      assert.deepStrictEqual([fe.finale.note, fe.finale.note_max], [4, 5]);
      assert.deepStrictEqual([(await prive(ENT + '_2')).correction.note_estimee, (await prive(ENT + '_2')).correction.note_estimee_avant_papier], [16, 20]);
      assert.strictEqual(rapport.totaux.entrainement_notes, 1);
    });

    await test('conversion : une pré-correction relancée de force garde finale_avant_papier et conversion_papier', async () => {
      // Copie C (non validée, comme BRG4JM) : questions de cours proposées par l'IA d'origine, calcul en erreur.
      const r = await E.appeler('runPreCorrection', { copie_id: eleves.C.copieId, forcer: true }, prof.jeton);
      assert.ok(r.ok, r.message);
      assert.ok(r.resultat.corrigees >= 2, JSON.stringify(r.resultat));
      const fco = (await E.lire('devoir_corrections/' + parts.C.cours.id)).donnees;
      assert.deepStrictEqual(fco.finale_avant_papier, fichesEcrites.C.cours.finale, 'ancienne correction gardée');
      assert.deepStrictEqual([fco.conversion_papier.version, fco.conversion_papier.sans_choix, fco.bareme_papier], [1, false, true]);
      assert.deepStrictEqual(fco.ia_precedentes[0].ia, fichesEcrites.C.cours.ia, 'proposition d\'origine archivée');
      assert.ok(fco.finale.criteres.every((k) => typeof k.choix === 'string'), 'nouvelle proposition au barème papier');
      const fc = (await E.lire('devoir_corrections/' + parts.C.calcul.id)).donnees;
      assert.deepStrictEqual([fc.statut, fc.conversion_papier.sans_choix], ['brouillon', true]);
      assert.deepStrictEqual(fc.finale_avant_papier, fichesEcrites.C.calcul.finale);
    });

    // Toute la base : plus rien à convertir. Une copie d'une autre suite peut être signalée « NON
    // CONVERTIE » (code 3) : suiteMvp4 force une fiche ancienne sur une attribution papier
    // (« ancienne fiche … non convertie ») — le script la laisse telle quelle, à raison.
    await test('conversion : lecture de toute la base en simulation — plus rien à convertir', async () => {
      const r = await lancerConversion([]);
      assert.ok(r.code === 0 || r.code === 3, r.sortie);
      assert.ok(/copies à convertir 0 /.test(r.sortie), r.sortie);
      toutesCopies.forEach((id) => assert.ok(r.sortie.indexOf(id) === -1, id + ' encore listée :\n' + r.sortie));
      assert.ok(!/ÉCHEC/.test(r.sortie), r.sortie);
    });
  } finally {
    if (s) await E.appeler('updateSession', { session_id: s.sessionId, action: 'fermer' }, prof.jeton);
    for (const c of ecrits) await E.supprimer(c);
    await E.supprimer('devoir_exercices/' + ID);
    dossiers.forEach((d) => fs.rmSync(d, { recursive: true, force: true }));
  }
}

async function suiteQuestionsCours(test, prof, exercices, cours, fausseIa) {
  console.log('Questions de cours — liste figée, tirage par étudiant, 1 point par question');
  const debit = cours.filter((x) => x.categorie !== 'cours');
  const ids = cours.filter((x) => x.categorie === 'cours').map((x) => x.id).sort();
  const creer = (exIds) => E.appeler('createSession', { titre: 'Cours', classe_id: 'classe-demo', exercice_ids: exIds, exercices_par_etudiant: 1 }, prof.jeton);
  const partieCours = async (copieId) => (await copie(copieId)).attributions.find((a) => a.cours && a.statut === 'active');
  const appelsPour = (id) => fausseIa.journal.filter((r) => r.message.indexOf('"attribution_id": "' + id + '"') !== -1);

  await test('création : la session fige les questions de cours des chapitres du devoir', async () => {
    const c = await creer(debit.map((x) => x.id));
    assert.ok(c.ok, c.message);
    assert.deepStrictEqual([c.resultat.cours, c.resultat.avertissement_cours], [{ disponibles: 5, nb: 3, points: Moteur.COURS.points }, null]);
    const s = (await E.lire('devoir_sessions/' + c.resultat.session_id)).donnees;
    assert.deepStrictEqual([s.cours.ids.slice().sort(), s.cours.nb, s.cours.points], [ids, 3, Moteur.COURS.points]);
  });
  await test('chapitre sans assez de questions de cours : pas de partie cours, avertissement à part', async () => {
    const c = await creer([exercices[0].id]);
    assert.ok(c.ok, c.message);
    assert.strictEqual(c.resultat.cours, null);
    assert.ok(/Pas assez de questions de cours pour ce chapitre \(0 sur 3/.test(c.resultat.avertissement_cours), c.resultat.avertissement_cours);
    assert.strictEqual((await E.lire('devoir_sessions/' + c.resultat.session_id)).donnees.cours, null);
  });
  await test('une question de cours ne se choisit pas comme exercice', async () => {
    const c = await creer(debit.map((x) => x.id).concat(['demo-cours-conduction']));
    assert.strictEqual(c.code, 'FAILED_PRECONDITION');
    assert.ok(/tirées à part/.test(c.message) && /demo-cours-conduction/.test(c.message), c.message);
  });

  const s = await ouvrirSession(prof, debit, { exercices_par_etudiant: 1, quota_remplacements: 1, delai_perte_focus_ms: DELAI });
  const alice = await entrer(s.code, 'etu-08');
  const bilal = await entrer(s.code, 'etu-09');
  const chloe = await entrer(s.code, 'etu-10');
  let a0;
  let pa;

  await test('copie : l\'onglet « Questions de cours » vient en tête, trois blocs, rien du corrigé', async () => {
    const c = await copie(alice.copieId);
    const tri = c.attributions.slice().sort((x, y) => x.rang - y.rang);
    a0 = tri[0];
    assert.deepStrictEqual([tri.length, a0.cours, a0.rang, a0.titre, c.exercice_courant], [2, true, 0, 'Questions de cours', a0.id]);
    assert.deepStrictEqual([tri[1].rang, tri[1].cours], [1, undefined]);
    assert.deepStrictEqual(a0.blocs, [1, 2, 3].map((n) => ({ id: 'q' + n, label: 'Réponse à la question ' + n, long: true })));
    assert.strictEqual((a0.enonce.match(/de-cours-question"/g) || []).length, 3);
    assert.ok(/3 points/.test(a0.enonce) && /propres mots/.test(a0.enonce), a0.enonce);
    const vue = JSON.stringify((await E.lire('devoir_copies/' + alice.copieId, alice.jeton)).donnees);
    ['attendu', 'elements', 'reponse_modele', 'corrige', 'bareme', 'questions', 'points'].forEach((mot) => assert.ok(vue.indexOf('"' + mot) === -1, 'la copie de l\'étudiant expose « ' + mot + ' »'));
    assert.ok(vue.indexOf('sans déplacement de matière') === -1 && vue.indexOf('restituer lentement') === -1, 'aucun élément attendu dans la copie');
  });
  await test('partie privée : 3 questions distinctes de la liste, un élément par critère rattaché à son bloc, 300 points', async () => {
    pa = (await prive(alice.copieId)).attributions[a0.id];
    assert.deepStrictEqual([pa.exercice_id, pa.cours, pa.chapitre, pa.type], ['questions-de-cours', true, '03', 'redige']);
    assert.strictEqual(new Set(pa.questions).size, 3);
    assert.ok(pa.questions.every((id) => ids.indexOf(id) !== -1), pa.questions.join(', '));
    assert.ok(pa.bareme.every((c) => c.nature === 'element' && c.bloc === c.id), JSON.stringify(pa.bareme));
    // Barème papier (2026-12-18) : trois critères d'1 point, un par question, plafond nul.
    assert.strictEqual(pa.bareme_papier, true);
    assert.strictEqual(pa.plafond, null);
    assert.strictEqual(pa.bareme.length, 3);
    assert.deepStrictEqual(pa.bareme.map((c) => [c.id, c.points]), [['q1', 1], ['q2', 1], ['q3', 1]]);
  });
  await test('historique des tirages : les trois questions et l\'exercice, jamais l\'identifiant de la partie', async () => {
    const h = (await E.lire('devoir_historique/etu-08')).donnees.exercice_ids;
    assert.ok(pa.questions.concat(['demo-ch03-debit']).every((id) => h.indexOf(id) !== -1), h.join(', '));
    assert.strictEqual(h.indexOf('questions-de-cours'), -1);
  });
  await test('salle d\'attente : joinSession annonce les questions de cours', async () => {
    const r = await E.appeler('joinSession', { code: s.code, etudiant_id: 'etu-08' }, alice.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual(r.resultat.session.questions_cours, 3);
  });
  await test('sortie prolongée sur l\'onglet cours : trois autres questions, jamais vues d\'abord, même rang', async () => {
    const avant = await partieCours(chloe.copieId);
    const vues = (await prive(chloe.copieId)).attributions[avant.id].questions;
    assert.strictEqual((await sortir(chloe, DELAI + 200)).effet, 'remplacement');
    const c = await copie(chloe.copieId);
    const apres = c.attributions.find((a) => a.cours && a.statut === 'active');
    assert.deepStrictEqual([c.attributions.find((a) => a.id === avant.id).statut, apres.rang, apres.remplace, c.exercice_courant], ['invalidee', 0, avant.id, apres.id]);
    assert.ok(/Vos questions de cours ont été remplacées par trois autres/.test(c.message.texte), c.message.texte);
    const nouvelles = (await prive(chloe.copieId)).attributions[apres.id].questions;
    assert.strictEqual(new Set(nouvelles).size, 3, 'toujours trois questions');
    ids.filter((id) => vues.indexOf(id) === -1).forEach((id) => assert.ok(nouvelles.indexOf(id) !== -1, 'question jamais vue tirée : ' + id));
    const h = (await E.lire('devoir_historique/etu-10')).donnees.exercice_ids;
    assert.ok(ids.every((id) => h.indexOf(id) !== -1), 'les cinq questions sont dans l\'historique');
  });
  await test('pré-correction : consigne des questions de cours, éléments cherchés dans leur bloc, question vide à zéro', async () => {
    const ex = (await copie(alice.copieId)).attributions.find((a) => !a.cours);
    await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: a0.id, blocs: { q1: 'C\'est un transfert de chaleur de proche en proche.', q2: '', q3: 'La chaleur passe du chaud vers le froid.' } }, alice.jeton);
    await E.appeler('saveDraft', { copie_id: alice.copieId, attribution_id: ex.id, blocs: COMPLET }, alice.jeton);
    assert.strictEqual((await E.appeler('submitCopy', { copie_id: alice.copieId }, alice.jeton)).resultat.statut, 'rendue');
    const r = await E.appeler('runPreCorrection', { copie_id: alice.copieId }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual([r.resultat.corrigees, r.resultat.erreurs], [2, 0]);
    const req = appelsPour(a0.id);
    assert.strictEqual(req.length, 1);
    assert.ok(/Partie « Questions de cours »/.test(req[0].message) && /"bloc": "q2"/.test(req[0].message), 'consigne et champ « bloc » envoyés');
    assert.ok(appelsPour(ex.id)[0].message.indexOf('Partie « Questions de cours »') === -1, 'pas de consigne cours pour l\'exercice');
    const f = (await E.lire('devoir_corrections/' + a0.id)).donnees;
    assert.deepStrictEqual([f.cours, f.statut, f.bareme_papier, 'etapes' in f.ia], [true, 'brouillon', true, false]);
    // Un critère par question (paliers), rattaché à son bloc ; la question vide est à « zero ».
    assert.deepStrictEqual(f.finale.criteres.map((c) => [c.critere_id, c.bloc, c.echelle, c.choix, c.points_obtenus]),
      [['q1', 'q1', 'paliers', 'tout', 1], ['q2', 'q2', 'paliers', 'zero', 0], ['q3', 'q3', 'paliers', 'tout', 1]]);
    assert.deepStrictEqual([f.finale.note, f.finale.note_max], [2, 3]);
  });
  await test('validation : barème papier, somme des points ramenée sur 20 (plus de pondération fixe du cours)', async () => {
    // Cours 2 / 3 + exercice 5 / 5 = 7 / 8 → 17,5 (et non plus 2 / 3 × 3 + 5 / 5 × 17 = 19).
    const v = await E.appeler('validateCorrection', { copie_id: alice.copieId }, prof.jeton);
    assert.ok(v.ok, v.message);
    assert.deepStrictEqual([v.resultat.points, v.resultat.points_max, v.resultat.note_finale], [7, 8, 17.5]);
    assert.strictEqual((await prive(alice.copieId)).correction.note_finale, 17.5);
  });
  await test('correction sans IA : un critère par question, sans choix ; questions de cours non traitées comptent 0 / 3', async () => {
    const ex = (await copie(bilal.copieId)).attributions.find((a) => !a.cours);
    const cb = await partieCours(bilal.copieId);
    await E.appeler('saveDraft', { copie_id: bilal.copieId, attribution_id: ex.id, blocs: COMPLET }, bilal.jeton);
    await E.appeler('submitCopy', { copie_id: bilal.copieId }, bilal.jeton);
    assert.strictEqual((await E.appeler('runPreCorrection', { copie_id: bilal.copieId, sans_ia: true }, prof.jeton)).resultat.preparees, 2);
    const f = (await E.lire('devoir_corrections/' + cb.id)).donnees;
    const bareme = (await prive(bilal.copieId)).attributions[cb.id].bareme;
    assert.deepStrictEqual([f.cours, f.finale.note, f.finale.note_max, f.finale.criteres.map((c) => c.critere_id)], [true, 0, 3, bareme.map((c) => c.id)]);
    assert.ok(f.finale.criteres.every((c) => c.choix === null && c.echelle === 'paliers'), JSON.stringify(f.finale.criteres));
    await E.appeler('saveCorrection', { attribution_id: ex.id, criteres: [{ critere_id: 'methode', choix: 'valide' }, { critere_id: 'calcul', choix: 'valide' }, { critere_id: 'resultat', choix: 'valide' }, { critere_id: 'unite', choix: 'valide' }] }, prof.jeton);
    const v = await E.appeler('validateCorrection', { copie_id: bilal.copieId }, prof.jeton);
    // 0 / 3 + 5 / 5 = 5 / 8 → 12,5.
    assert.deepStrictEqual([v.resultat.points, v.resultat.points_max, v.resultat.note_finale], [5, 8, 12.5]);
  });
  await E.appeler('updateSession', { session_id: s.sessionId, action: 'fermer' }, prof.jeton);
}

// ── Rubrique TD : sessions sans code aléatoire, minuteur propre à chaque copie ──
const MESSAGE_LANCER_TD = 'Un TD démarre quand l\'étudiant clique sur Commencer.';

async function creerTd(prof, classeId, options) {
  const opt = Object.assign({}, options || {});
  const brouillon = opt.brouillon === true;
  delete opt.brouillon;
  const c = await E.appeler('createSession', Object.assign({ type: 'td', td_id: 'td-fixture', classe_id: classeId }, opt), prof.jeton);
  assert.ok(c.ok, 'createSession (td) : ' + c.message);
  if (!brouillon) {
    const o = await E.appeler('updateSession', { session_id: c.resultat.session_id, action: 'ouvrir' }, prof.jeton);
    assert.ok(o.ok, 'ouverture du TD : ' + o.message);
  }
  return c.resultat.session_id;
}

// Copie du TD de référence sous un autre identifiant : une classe n'a qu'une séance non archivée
// par TD, et un étudiant qu'une copie par TD ; chaque suite qui en a besoin travaille sur son TD.
async function clonerTd(id) {
  const sujet = (await E.lire('devoir_td/td-fixture')).donnees;
  const corrige = (await E.lire('devoir_td_corriges/td-fixture')).donnees;
  await E.ecrire('devoir_td/' + id, Object.assign({}, sujet, { id }));
  await E.ecrire('devoir_td_corriges/' + id, Object.assign({}, corrige, { td_id: id }));
  return id;
}
async function fermerEtArchiver(prof, sessionId) {
  await E.appeler('updateSession', { session_id: sessionId, action: 'fermer' }, prof.jeton);
  const a = await E.appeler('updateSession', { session_id: sessionId, action: 'archiver' }, prof.jeton);
  assert.ok(a.ok, 'archivage : ' + a.message);
}
const MESSAGE_TD_EXISTE = 'Ce TD existe déjà pour cette classe : rouvrez-le.';
const MESSAGE_DEJA_COMPOSE = 'Vous avez déjà une copie de ce TD dans une autre séance. Voyez avec votre enseignant.';

// Clic sur « Commencer » : identité anonyme fournie (même poste) ou nouvelle (autre poste).
async function commencer(sessionId, etudiantId, poste) {
  const u = poste || await E.connexionAnonyme();
  const r = await E.appeler('startTdCopy', { session_id: sessionId, etudiant_id: etudiantId }, u.jeton);
  assert.ok(r.ok, 'startTdCopy ' + etudiantId + ' : ' + r.message);
  return Object.assign({}, u, { copieId: r.resultat.copie_id, etudiantId, depart: r.resultat });
}

// Image de test : signature (octets magiques) du type annoncé, puis du remplissage.
const SIGNATURES = {
  'image/png': [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A],
  'image/jpeg': [0xFF, 0xD8, 0xFF, 0xE0],
  'image/webp': [0x52, 0x49, 0x46, 0x46, 0x10, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50],
  'application/pdf': [0x25, 0x50, 0x44, 0x46, 0x2D]
};
function image(type, taille) {
  const b = Buffer.alloc(taille || 2048, 7);
  Buffer.from(SIGNATURES[type] || SIGNATURES['image/jpeg']).copy(b);
  return b.toString('base64');
}
const MESSAGE_IMAGE = 'Image illisible ou type non accepté (JPEG, PNG ou WebP).';
const MESSAGE_LOURDE = 'Image trop lourde (4 Mo au plus).';
const MESSAGE_PROLONGER_TD = 'Sur un TD, prolongez une copie (extendTdCopy).';
const MESSAGE_TEMPS_ECOULE = 'Le temps de cette copie est écoulé : elle va être rendue.';
// Attribution de la partie A (bloc capture k1) d'une copie de TD.
async function partieA(copieId) { return (await copie(copieId)).attributions[0].id; }
function deposerCapture(u, attributionId, type, base64, blocId) {
  return E.appeler('uploadCapture', { copie_id: u.copieId, attribution_id: attributionId, bloc_id: blocId || 'k1', type_mime: type, base64 }, u.jeton);
}

async function espace(u, etudiantId) {
  const r = await E.appeler('joinTdSpace', { code: 'BTS1', etudiant_id: etudiantId }, u.jeton);
  assert.ok(r.ok, 'joinTdSpace : ' + r.message);
  return r.resultat;
}

async function suiteTd(test, prof, exercices, lot) {
  console.log('TD — sessions, espace de la classe, minuteur par copie');
  // Seconde classe (code BTS2) : ses TD ne doivent jamais apparaître aux étudiants de BTS1.
  await E.ecrire('devoir_classes/classe-td2', {
    nom: 'BTS FED 1re année (démo)', annee_scolaire: '2026-2027', code_td: 'BTS2',
    etudiants: [{ id: 'etu-21', nom: 'Zoé T.', mode_dys: false, actif: true }], created_at: new Date(), updated_at: new Date()
  });
  let sTd, sTd2;
  const etu = {};
  // Second TD (même contenu) pour les séances qui coexistent avec sTd dans la même classe.
  const TD_B = await clonerTd('td-fixture-b');

  await test('td : lancer une session TD est refusé', async () => {
    assert.strictEqual((await E.appeler('createSession', { type: 'td', td_id: 'td-inconnu', classe_id: 'classe-demo' }, prof.jeton)).code, 'NOT_FOUND');
    assert.strictEqual((await E.appeler('createSession', { type: 'td', td_id: 'td-fixture', classe_id: 'classe-demo' }, (await E.connexionAnonyme()).jeton)).code, 'PERMISSION_DENIED');
    sTd = await creerTd(prof, 'classe-demo', { brouillon: true });
    let s = (await E.lire('devoir_sessions/' + sTd)).donnees;
    assert.strictEqual(s.type, 'td');
    assert.deepStrictEqual(s.td, { id: 'td-fixture', titre: lot.titre, version: lot.version });
    assert.strictEqual(s.titre, lot.titre, 'titre par défaut = titre du TD');
    assert.deepStrictEqual([s.exercice_ids, s.quota_remplacements, s.duree_minutes, s.statut], [[], 0, 180, 'brouillon']);
    const o = await E.appeler('updateSession', { session_id: sTd, action: 'ouvrir' }, prof.jeton);
    assert.ok(o.ok, o.message);
    assert.ok(!o.resultat.code, 'aucun code aléatoire');
    s = (await E.lire('devoir_sessions/' + sTd)).donnees;
    assert.deepStrictEqual([s.statut, s.code], ['ouverte', null]);
    const l = await E.appeler('updateSession', { session_id: sTd, action: 'lancer' }, prof.jeton);
    assert.deepStrictEqual([l.code, l.message], ['FAILED_PRECONDITION', MESSAGE_LANCER_TD]);
    assert.strictEqual((await E.lire('devoir_sessions/' + sTd)).donnees.lancee_a, null);
    // Une seule séance non archivée par TD et par classe : un TD fermé se rouvre (action « rouvrir »).
    const doublon = await E.appeler('createSession', { type: 'td', td_id: 'td-fixture', classe_id: 'classe-demo' }, prof.jeton);
    assert.deepStrictEqual([doublon.code, doublon.message], ['FAILED_PRECONDITION', MESSAGE_TD_EXISTE], 'séance en brouillon déjà là');
    const t = await E.appeler('createSession', { type: 'td', td_id: TD_B, classe_id: 'classe-demo', titre: 'TD renommé', duree_minutes: 240 }, prof.jeton);
    const st = (await E.lire('devoir_sessions/' + t.resultat.session_id)).donnees;
    assert.deepStrictEqual([st.titre, st.duree_minutes], ['TD renommé', 240]);
    assert.ok((await E.appeler('updateSession', { session_id: t.resultat.session_id, action: 'supprimer' }, prof.jeton)).ok);
    assert.strictEqual((await E.appeler('createSession', { type: 'td', td_id: 'td-fixture', classe_id: 'classe-demo', duree_minutes: 20 }, prof.jeton)).code, 'INVALID_ARGUMENT');
  });

  await test('td : joinSession refuse une session TD', async () => {
    // Même si un code de six caractères pointait vers la session TD, l'entrée « évaluation » la refuse.
    await E.ecrire('devoir_codes/TDTDTD', { session_id: sTd });
    const r = await E.appeler('joinSession', { code: 'TDTDTD' }, (await E.connexionAnonyme()).jeton);
    assert.deepStrictEqual([r.code, r.message], ['NOT_FOUND', 'Code invalide ou session fermée.']);
    await E.supprimer('devoir_codes/TDTDTD');
    assert.strictEqual((await E.appeler('joinSession', { code: 'BTS1' }, (await E.connexionAnonyme()).jeton)).code, 'NOT_FOUND');
    // Le premier écran de l'évaluation ne propose pas une classe qui n'a qu'un TD ouvert.
    sTd2 = await creerTd(prof, 'classe-td2');
    const classes = (await E.appeler('listOpenClasses', {}, (await E.connexionAnonyme()).jeton)).resultat.classes;
    assert.ok(!classes.some((c) => c.id === 'classe-td2'), 'classe sans évaluation ouverte : ' + JSON.stringify(classes));
  });

  await test('td : le code bts1 (minuscules) donne les noms de la classe, un code inconnu est refusé', async () => {
    const u = await E.connexionAnonyme();
    const r = await E.appeler('joinTdSpace', { code: ' bts1 ' }, u.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual(r.resultat.etape, 'choix');
    assert.strictEqual(r.resultat.classe_nom, 'BTS FED 2e année (démo)');
    assert.strictEqual(r.resultat.etudiants.length, 11);
    assert.ok(r.resultat.etudiants.every((x) => Object.keys(x).sort().join() === 'id,nom'));
    const faux = await E.appeler('joinTdSpace', { code: 'XYZ9' }, (await E.connexionAnonyme()).jeton);
    assert.deepStrictEqual([faux.code, faux.message], ['NOT_FOUND', 'Code de classe inconnu.']);
    assert.strictEqual((await E.appeler('joinTdSpace', { code: 'BTS1' }, null)).code, 'UNAUTHENTICATED');
    assert.strictEqual((await E.appeler('joinTdSpace', { code: 'BTS1', etudiant_id: 'inconnu' }, u.jeton)).code, 'NOT_FOUND');
  });

  await test('td : les codes de classe faux sont limités comme ceux d\'une évaluation', async () => {
    const u = await E.connexionAnonyme();
    for (let i = 0; i < 5; i++) assert.strictEqual((await E.appeler('joinTdSpace', { code: 'NON' + i }, u.jeton)).code, 'NOT_FOUND');
    assert.strictEqual((await E.appeler('joinTdSpace', { code: 'BTS1' }, u.jeton)).code, 'RESOURCE_EXHAUSTED');
    assert.ok((await E.appeler('joinTdSpace', { code: 'BTS1' }, (await E.connexionAnonyme()).jeton)).ok, 'les autres postes ne sont pas bloqués');
  });

  await test('td : la liste ne montre que les TD ouverts de la classe, avec l\'état de la copie de l\'étudiant', async () => {
    const brouillon = await creerTd(prof, 'classe-demo', { brouillon: true, titre: 'TD pas encore ouvert', td_id: TD_B });
    const evaluation = await ouvrirSession(prof, exercices, { attente: true });
    const u = await E.connexionAnonyme();
    let r = await espace(u, 'etu-01');
    assert.strictEqual(r.etape, 'tds');
    assert.deepStrictEqual(r.tds.map((t) => t.session_id), [sTd], 'seul le TD ouvert de BTS1 : ' + JSON.stringify(r.tds));
    assert.deepStrictEqual(r.tds[0], { session_id: sTd, titre: lot.titre, duree_minutes: 180, etat: 'a_faire', sur_ce_poste: false });
    const a = await commencer(sTd, 'etu-01', u);
    r = await espace(u, 'etu-01');
    assert.deepStrictEqual([r.tds[0].etat, r.tds[0].copie_id, r.tds[0].sur_ce_poste], ['en_cours', a.copieId, true]);
    assert.strictEqual(r.tds[0].fin, (await copie(a.copieId)).fin.getTime());
    const ailleurs = await espace(await E.connexionAnonyme(), 'etu-01');
    assert.deepStrictEqual([ailleurs.tds[0].etat, ailleurs.tds[0].sur_ce_poste], ['en_cours', false]);
    assert.strictEqual((await espace(u, 'etu-02')).tds[0].etat, 'a_faire', 'l\'état est celui de l\'étudiant choisi');
    assert.strictEqual((await E.appeler('submitCopy', { copie_id: a.copieId }, u.jeton)).resultat.statut, 'rendue');
    r = await espace(u, 'etu-01');
    assert.strictEqual(r.tds[0].etat, 'rendu');
    assert.strictEqual(r.tds[0].fin, undefined);
    await E.majChamps('devoir_copies/' + a.copieId, { retour: { note: 14, note_sur: 20 } });
    assert.strictEqual((await espace(u, 'etu-01')).tds[0].etat, 'corrige');
    assert.ok(JSON.stringify(await espace(u, 'etu-01')).indexOf('note') === -1, 'la liste ne transmet pas le retour');
    await E.appeler('updateSession', { session_id: brouillon, action: 'supprimer' }, prof.jeton);
    await E.appeler('updateSession', { session_id: evaluation.sessionId, action: 'fermer' }, prof.jeton);
  });

  await test('td : 180 min à partir du clic sur Commencer', async () => {
    etu.b = await commencer(sTd, 'etu-02');
    assert.strictEqual(etu.b.depart.statut, 'connecte');
    const c = await copie(etu.b.copieId);
    assert.strictEqual(etu.b.copieId, sTd + '_etu-02');
    assert.deepStrictEqual([c.type, c.td_id, c.statut, c.uid, c.nom, c.quota_remplacements], ['td', 'td-fixture', 'connecte', etu.b.uid, 'Bilal K.', 0]);
    assert.strictEqual(c.fin.getTime() - c.debut.getTime(), 180 * 60000);
    assert.ok(Math.abs(c.debut.getTime() - Date.now()) < 15000, 'départ au clic');
    assert.strictEqual(etu.b.depart.fin, c.fin.getTime());
    assert.deepStrictEqual(c.td_contexte, { titre: lot.titre, intro: lot.intro, annexes: lot.annexes });
    assert.deepStrictEqual(c.attributions.map((x) => [x.rang, x.partie, x.titre, x.bonus, x.statut]),
      lot.parties.map((p, i) => [i + 1, p.id, p.titre, !!p.bonus, 'active']), 'une attribution par partie');
    assert.deepStrictEqual(c.attributions[0].blocs.map((x) => x.id), lot.parties[0].blocs.map((x) => x.id));
    assert.strictEqual(c.exercice_courant, c.attributions[0].id);
    const p = await prive(etu.b.copieId);
    assert.deepStrictEqual(Object.keys(p.attributions).sort(), c.attributions.map((x) => x.id).sort());
    const pa = p.attributions[c.attributions[0].id];
    assert.deepStrictEqual([pa.type, pa.exercice_id, pa.td_id, pa.corrige.c1], ['td', 'td-fixture#A', 'td-fixture', '3,60']);
    const ev = await evenements(etu.b.copieId);
    assert.strictEqual(ev.filter((e) => e.type === 'depart').length, 1);
    const s = (await E.lire('devoir_sessions/' + sTd)).donnees;
    assert.deepStrictEqual([s.lancee_a, s.fin_prevue], [null, undefined], 'aucune fin commune');
  });

  await test('td : un second startTdCopy ne relance pas le minuteur', async () => {
    const avant = await copie(etu.b.copieId);
    await E.attendre(1100);
    const r = await E.appeler('startTdCopy', { session_id: sTd, etudiant_id: 'etu-02' }, etu.b.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual(r.resultat.copie_id, etu.b.copieId);
    assert.strictEqual(r.resultat.fin, avant.fin.getTime());
    const apres = await copie(etu.b.copieId);
    assert.deepStrictEqual([apres.debut.getTime(), apres.fin.getTime()], [avant.debut.getTime(), avant.fin.getTime()]);
    assert.deepStrictEqual(apres.attributions.map((x) => x.id), avant.attributions.map((x) => x.id), 'pas de nouveau tirage');
    assert.strictEqual((await evenements(etu.b.copieId)).filter((e) => e.type === 'depart').length, 1);
  });

  await test('td : startTdCopy depuis un autre poste sur une copie commencée est refusé', async () => {
    const intrus = await E.connexionAnonyme();
    const r = await E.appeler('startTdCopy', { session_id: sTd, etudiant_id: 'etu-02' }, intrus.jeton);
    assert.strictEqual(r.code, 'ALREADY_EXISTS');
    assert.strictEqual((await copie(etu.b.copieId)).uid, etu.b.uid);
    assert.strictEqual((await E.appeler('startTdCopy', { session_id: sTd, etudiant_id: 'inconnu' }, intrus.jeton)).code, 'NOT_FOUND');
    const brouillon = await creerTd(prof, 'classe-demo', { brouillon: true, td_id: TD_B });
    assert.strictEqual((await E.appeler('startTdCopy', { session_id: brouillon, etudiant_id: 'etu-05' }, intrus.jeton)).code, 'FAILED_PRECONDITION', 'TD pas ouvert');
    await E.appeler('updateSession', { session_id: brouillon, action: 'supprimer' }, prof.jeton);
    assert.strictEqual((await E.appeler('startTdCopy', { session_id: sTd, etudiant_id: 'etu-05' }, null)).code, 'UNAUTHENTICATED');
  });

  await test('td : deux étudiants qui commencent à 10 min d\'écart ont des fins différentes', async () => {
    // Chaque copie a son propre minuteur, fixé au clic : l'écart réel entre deux clics se
    // retrouve tel quel entre les deux fins (une fin commune donnerait un écart nul).
    etu.c = await commencer(sTd, 'etu-03');
    await E.attendre(1500);
    etu.d = await commencer(sTd, 'etu-04');
    const c = await copie(etu.c.copieId);
    const d = await copie(etu.d.copieId);
    const ecart = d.fin.getTime() - c.fin.getTime();
    assert.ok(ecart >= 1400 && ecart < 15000, 'écart des fins = écart des clics : ' + ecart + ' ms');
    assert.strictEqual(ecart, d.debut.getTime() - c.debut.getTime());
    [c, d].forEach((x) => assert.strictEqual(x.fin.getTime() - x.debut.getTime(), 180 * 60000));
  });

  await test('td : la copie ne contient ni corrige ni bareme', async () => {
    const copies = (await E.chercher('devoir_copies', 'session_id', sTd)).docs;
    assert.ok(copies.length >= 4);
    copies.forEach((c) => {
      const brut = JSON.stringify(c);
      ['"corrige', '"bareme', '"depend', '"points', '"attendu', '"consigne'].forEach((cle) => assert.ok(brut.indexOf(cle) === -1, 'clé ' + cle + ' dans ' + c._id));
      ['3,60', '63,47', 'ARRIÈRE', 'Je masque la catégorie'].forEach((v) => assert.ok(brut.indexOf(v) === -1, 'valeur attendue « ' + v + ' » dans ' + c._id));
    });
    const lue = await E.lire('devoir_copies/' + etu.b.copieId, etu.b.jeton);
    assert.ok(lue.ok, 'l\'étudiant lit sa copie de TD');
    assert.strictEqual((await E.lire('devoir_copies_prive/' + etu.b.copieId, etu.b.jeton)).statut, 403);
  });

  await test('td : un bloc capture envoyé par saveDraft est ignoré', async () => {
    const attA = (await copie(etu.b.copieId)).attributions[0].id;
    let r = await E.appeler('saveDraft', { copie_id: etu.b.copieId, attribution_id: attA, blocs: { c1: '3,6', k1: 'devoir_td/piratage.png' } }, etu.b.jeton);
    assert.ok(r.ok && r.resultat.enregistre, r.message);
    assert.deepStrictEqual((await copie(etu.b.copieId)).reponses[attA].blocs, { c1: '3,6' });
    // Capture déposée par uploadCapture (Task 6) : simulée ici en écrivant le chemin côté serveur.
    const chemin = 'devoir_td/' + etu.b.copieId + '/' + attA + '_k1.jpg';
    const c = await copie(etu.b.copieId);
    const reponses = Object.assign({}, c.reponses);
    reponses[attA] = Object.assign({}, reponses[attA], { blocs: { c1: '3,6', k1: chemin }, version: reponses[attA].version + 1 });
    await E.majChamps('devoir_copies/' + etu.b.copieId, { reponses });
    r = await E.appeler('saveDraft', { copie_id: etu.b.copieId, attribution_id: attA, blocs: { c1: '3,6 m', k1: 'x'.repeat(5000) } }, etu.b.jeton);
    assert.ok(r.ok && r.resultat.enregistre, r.message);
    assert.deepStrictEqual((await copie(etu.b.copieId)).reponses[attA].blocs, { c1: '3,6 m', k1: chemin }, 'la capture garde le chemin déposé');
    r = await E.appeler('saveDraft', { copie_id: etu.b.copieId, attribution_id: attA, blocs: { c1: '3,6 m', k1: '' } }, etu.b.jeton);
    assert.strictEqual(r.resultat.enregistre, false, 'vider la capture par saveDraft est sans effet');
  });

  await test('td : uploadCapture enregistre l\'image et le chemin dans la copie', async () => {
    const attA = await partieA(etu.c.copieId);
    const base = 'devoir_td/' + etu.c.copieId + '/' + attA + '_k1';
    let r = await deposerCapture(etu.c, attA, 'image/png', image('image/png', 3000));
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual(r.resultat, { chemin: base + '.png', version: 1 });
    let f = await E.lireFichier(base + '.png');
    assert.deepStrictEqual([f.existe, f.taille, f.contentType, f.metadata.uid], [true, 3000, 'image/png', etu.c.uid]);
    let c = await copie(etu.c.copieId);
    assert.deepStrictEqual(c.reponses[attA].blocs, { k1: base + '.png' });
    assert.deepStrictEqual([c.reponses[attA].version, c.statut], [1, 'en_cours']);
    // Le texte saisi ensuite garde la capture ; un nouveau dépôt de même type écrase le même fichier.
    assert.ok((await E.appeler('saveDraft', { copie_id: etu.c.copieId, attribution_id: attA, blocs: { c1: '3,6' } }, etu.c.jeton)).resultat.enregistre);
    r = await deposerCapture(etu.c, attA, 'image/png', image('image/png', 5000));
    assert.deepStrictEqual(r.resultat, { chemin: base + '.png', version: 3 });
    assert.strictEqual((await E.lireFichier(base + '.png')).taille, 5000);
    c = await copie(etu.c.copieId);
    assert.deepStrictEqual([c.reponses[attA].blocs, c.reponses[attA].version], [{ c1: '3,6', k1: base + '.png' }, 3]);
    // Autre type : nouveau fichier, l'ancien est supprimé.
    r = await deposerCapture(etu.c, attA, 'image/jpeg', image('image/jpeg', 4000));
    assert.deepStrictEqual(r.resultat, { chemin: base + '.jpg', version: 4 });
    assert.strictEqual((await E.lireFichier(base + '.png')).existe, false, 'ancien .png supprimé');
    f = await E.lireFichier(base + '.jpg');
    assert.deepStrictEqual([f.existe, f.taille, f.contentType], [true, 4000, 'image/jpeg']);
    r = await deposerCapture(etu.c, attA, 'image/webp', image('image/webp', 1000));
    assert.deepStrictEqual(r.resultat, { chemin: base + '.webp', version: 5 });
    assert.deepStrictEqual(await E.listerFichiers('devoir_td/' + etu.c.copieId + '/'), [base + '.webp']);
    c = await copie(etu.c.copieId);
    assert.deepStrictEqual(c.reponses[attA].blocs, { c1: '3,6', k1: base + '.webp' });
    const h = (await prive(etu.c.copieId)).historique[attA];
    assert.strictEqual(h.length, 5, 'historique des versions, comme saveDraft');
    assert.deepStrictEqual(h.map((v) => v.blocs.k1), [base + '.png', base + '.png', base + '.png', base + '.jpg', base + '.webp']);
  });

  await test('td : uploadCapture refuse un type ou une taille hors limite', async () => {
    etu.e = await commencer(sTd, 'etu-05');
    const attA = await partieA(etu.e.copieId);
    const refus = async (type, base64, message, bloc) => {
      const r = await deposerCapture(etu.e, attA, type, base64, bloc);
      assert.deepStrictEqual([r.code, r.message], ['INVALID_ARGUMENT', message], type + ' : ' + r.message);
    };
    await refus('application/pdf', image('application/pdf'), MESSAGE_IMAGE);
    await refus('image/heic', image('image/jpeg'), MESSAGE_IMAGE);
    await refus('image/png', image('image/jpeg'), MESSAGE_IMAGE);   // octets JPEG annoncés PNG
    await refus('image/jpeg', Buffer.from('pas une image du tout').toString('base64'), MESSAGE_IMAGE);
    await refus('image/jpeg', '', MESSAGE_IMAGE);
    await refus('image/jpeg', 'ceci n\'est pas du base64 !', MESSAGE_IMAGE);
    await refus('image/jpeg', image('image/jpeg', 5 * 1024 * 1024), MESSAGE_LOURDE);
    await refus('image/jpeg', image('image/jpeg', 4 * 1024 * 1024 + 1), MESSAGE_LOURDE);
    const texteCourt = await deposerCapture(etu.e, attA, 'image/jpeg', image('image/jpeg'), 'c1');
    assert.strictEqual(texteCourt.code, 'INVALID_ARGUMENT', 'bloc de texte : ' + texteCourt.message);
    assert.strictEqual((await deposerCapture(etu.e, attA, 'image/jpeg', image('image/jpeg'), 'zz')).code, 'INVALID_ARGUMENT');
    assert.strictEqual((await deposerCapture(etu.e, 'inconnue', 'image/jpeg', image('image/jpeg'))).code, 'NOT_FOUND');
    assert.deepStrictEqual(await E.listerFichiers('devoir_td/' + etu.e.copieId + '/'), [], 'aucun fichier écrit');
    assert.deepStrictEqual((await copie(etu.e.copieId)).reponses, {});
    // Pile 4 Mo : accepté.
    const r = await deposerCapture(etu.e, attA, 'image/jpeg', image('image/jpeg', 4 * 1024 * 1024));
    assert.ok(r.ok, r.message);
    assert.strictEqual((await E.lireFichier(r.resultat.chemin)).taille, 4 * 1024 * 1024);
  });

  await test('td : uploadCapture refuse sur la copie d\'un autre ou après la fin', async () => {
    const attA = await partieA(etu.c.copieId);
    const avant = await copie(etu.c.copieId);
    const intrus = Object.assign({}, await E.connexionAnonyme(), { copieId: etu.c.copieId });
    assert.strictEqual((await deposerCapture(intrus, attA, 'image/png', image('image/png'))).code, 'PERMISSION_DENIED');
    assert.strictEqual((await deposerCapture(Object.assign({}, etu.e, { copieId: etu.c.copieId }), attA, 'image/png', image('image/png'))).code, 'PERMISSION_DENIED', 'un autre étudiant');
    assert.strictEqual((await deposerCapture(Object.assign({}, etu.c, { jeton: null }), attA, 'image/png', image('image/png'))).code, 'UNAUTHENTICATED');
    assert.strictEqual((await deposerCapture(Object.assign({}, etu.c, { copieId: 'inconnue' }), attA, 'image/png', image('image/png'))).code, 'PERMISSION_DENIED');
    assert.deepStrictEqual((await copie(etu.c.copieId)).reponses, avant.reponses);
    assert.deepStrictEqual(await E.listerFichiers('devoir_td/' + etu.c.copieId + '/'), ['devoir_td/' + etu.c.copieId + '/' + attA + '_k1.webp']);
    // Temps écoulé : refus, la copie est rendue, aucun fichier écrit.
    const attE = await partieA(etu.e.copieId);
    const fichiersE = await E.listerFichiers('devoir_td/' + etu.e.copieId + '/');
    await E.majChamps('devoir_copies/' + etu.e.copieId, { fin: new Date(Date.now() - 60000) });
    let r = await deposerCapture(etu.e, attE, 'image/png', image('image/png'));
    assert.strictEqual(r.code, 'FAILED_PRECONDITION', r.message);
    assert.strictEqual((await copie(etu.e.copieId)).statut, 'rendue_auto');
    assert.deepStrictEqual(await E.listerFichiers('devoir_td/' + etu.e.copieId + '/'), fichiersE);
    r = await deposerCapture(etu.e, attE, 'image/png', image('image/png'));
    assert.strictEqual(r.code, 'FAILED_PRECONDITION', 'copie rendue : ' + r.message);
    assert.deepStrictEqual(await E.listerFichiers('devoir_td/' + etu.e.copieId + '/'), fichiersE);
  });

  await test('td : reconnexion après fermeture garde réponses et captures', async () => {
    const avant = await copie(etu.b.copieId);
    // Onglet fermé puis rouvert sur le même poste : même identité anonyme.
    const liste = await espace(etu.b, 'etu-02');
    const td = liste.tds.find((t) => t.session_id === sTd);
    assert.deepStrictEqual([td.etat, td.copie_id, td.sur_ce_poste], ['en_cours', etu.b.copieId, true]);
    const r = await E.appeler('startTdCopy', { session_id: sTd, etudiant_id: 'etu-02' }, etu.b.jeton);
    assert.deepStrictEqual([r.resultat.copie_id, r.resultat.fin], [etu.b.copieId, avant.fin.getTime()]);
    const apres = await copie(etu.b.copieId);
    assert.deepStrictEqual(apres.reponses, avant.reponses, 'réponses et chemin de la capture intacts');
    // Poste planté : l'enseignant libère le nom, l'étudiant reprend la même copie ailleurs.
    assert.ok((await E.appeler('releaseName', { copie_id: etu.b.copieId }, prof.jeton)).ok);
    const neuf = await E.connexionAnonyme();
    const repris = await E.appeler('startTdCopy', { session_id: sTd, etudiant_id: 'etu-02' }, neuf.jeton);
    assert.ok(repris.ok, repris.message);
    assert.deepStrictEqual([repris.resultat.copie_id, repris.resultat.fin], [etu.b.copieId, avant.fin.getTime()]);
    const reprise = await copie(etu.b.copieId);
    assert.strictEqual(reprise.uid, neuf.uid);
    assert.deepStrictEqual(reprise.reponses, avant.reponses);
    assert.strictEqual((await E.appeler('saveDraft', { copie_id: etu.b.copieId, attribution_id: avant.attributions[0].id, blocs: { c1: 'x' } }, etu.b.jeton)).code, 'PERMISSION_DENIED', 'l\'ancien poste n\'écrit plus');
    etu.b = Object.assign({}, neuf, { copieId: etu.b.copieId, etudiantId: 'etu-02' });
  });

  await test('td : logEvent focus_perdu ne touche pas la copie', async () => {
    const avant = await copie(etu.b.copieId);
    const attA = avant.attributions[0].id;
    assert.ok((await E.appeler('logEvent', { copie_id: etu.b.copieId, type: 'focus_perdu', source: 'blur', attribution_id: attA }, etu.b.jeton)).ok);
    await E.attendre(avant.delai_perte_focus_ms + 500);
    const retour = await E.appeler('logEvent', { copie_id: etu.b.copieId, type: 'focus_revenu', source: 'blur', duree_client_ms: 9000, attribution_id: attA }, etu.b.jeton);
    assert.ok(retour.ok, retour.message);
    assert.strictEqual(retour.resultat.incident, false);
    assert.ok((await E.appeler('logEvent', { copie_id: etu.b.copieId, type: 'paste_blocked', attribution_id: attA, bloc: 'c1' }, etu.b.jeton)).ok);
    assert.strictEqual((await E.appeler('logEvent', { copie_id: etu.b.copieId, type: 'focus_perdu' }, (await E.connexionAnonyme()).jeton)).code, 'PERMISSION_DENIED');
    const rempl = await E.appeler('replaceAssignment', { copie_id: etu.b.copieId, attribution_id: attA }, prof.jeton);
    assert.ok(rempl.ok, 'replaceAssignment sans effet, sans erreur : ' + rempl.message);
    const apres = await copie(etu.b.copieId);
    assert.deepStrictEqual(apres.attributions, avant.attributions, 'aucune invalidation, aucun remplacement');
    assert.deepStrictEqual([apres.changements_utilises, apres.collages_bloques, apres.statut, apres.message, apres.absence_depuis],
      [avant.changements_utilises, avant.collages_bloques, avant.statut, avant.message, null]);
    assert.strictEqual((await prive(etu.b.copieId)).absence, null);
    const types = (await evenements(etu.b.copieId)).map((e) => e.type);
    assert.ok(!types.some((t) => ['blur', 'visibility_hidden', 'paste_blocked', 'remplacement_manuel'].indexOf(t) !== -1), 'aucun incident journalisé : ' + types.join());
  });

  await test('td : temps écoulé → rendue_auto ; extendTdCopy recule la fin', async () => {
    const avant = await copie(etu.d.copieId);
    assert.strictEqual((await E.appeler('extendTdCopy', { copie_id: etu.d.copieId, minutes: 15 }, etu.d.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('extendTdCopy', { copie_id: etu.d.copieId, minutes: 0 }, prof.jeton)).code, 'INVALID_ARGUMENT');
    assert.strictEqual((await E.appeler('extendTdCopy', { copie_id: etu.d.copieId, minutes: 241 }, prof.jeton)).code, 'INVALID_ARGUMENT');
    assert.strictEqual((await E.appeler('extendTdCopy', { copie_id: 'inconnue', minutes: 15 }, prof.jeton)).code, 'NOT_FOUND');
    const r = await E.appeler('extendTdCopy', { copie_id: etu.d.copieId, minutes: 15 }, prof.jeton);
    assert.ok(r.ok, r.message);
    const prolongee = await copie(etu.d.copieId);
    assert.strictEqual(prolongee.fin.getTime(), avant.fin.getTime() + 15 * 60000);
    assert.strictEqual(r.resultat.fin, prolongee.fin.getTime());
    const autre = await copie(etu.c.copieId);
    assert.strictEqual(autre.fin.getTime() - autre.debut.getTime(), 180 * 60000, 'les autres copies ne bougent pas');
    const ev = (await evenements(etu.d.copieId)).find((e) => e.type === 'prolongation');
    assert.ok(ev && /15 minutes/.test(ev.detail), 'événement prolongation : ' + JSON.stringify(ev));
    // Le temps s'écoule : la saisie suivante fige la copie.
    await E.majChamps('devoir_copies/' + etu.d.copieId, { fin: new Date(Date.now() - 60000) });
    const tard = await E.appeler('saveDraft', { copie_id: etu.d.copieId, attribution_id: avant.attributions[0].id, blocs: { c1: 'trop tard' } }, etu.d.jeton);
    assert.deepStrictEqual([tard.resultat.statut, tard.resultat.enregistre], ['rendue_auto', false]);
    assert.strictEqual((await copie(etu.d.copieId)).statut, 'rendue_auto');
    assert.strictEqual((await espace(etu.d, 'etu-04')).tds.find((t) => t.session_id === sTd).etat, 'rendu');
    assert.strictEqual((await E.appeler('extendTdCopy', { copie_id: etu.d.copieId, minutes: 15 }, prof.jeton)).code, 'FAILED_PRECONDITION');
  });

  await test('td : prolonger une session TD est refusé, on prolonge une copie', async () => {
    const avant = (await E.lire('devoir_sessions/' + sTd)).donnees;
    const finC = (await copie(etu.c.copieId)).fin.getTime();
    const r = await E.appeler('updateSession', { session_id: sTd, action: 'prolonger', minutes: 10 }, prof.jeton);
    assert.deepStrictEqual([r.code, r.message], ['FAILED_PRECONDITION', MESSAGE_PROLONGER_TD]);
    assert.strictEqual((await E.lire('devoir_sessions/' + sTd)).donnees.duree_minutes, avant.duree_minutes);
    assert.strictEqual((await copie(etu.c.copieId)).fin.getTime(), finC);
  });

  await test('td : extendTdCopy refuse une copie au temps écoulé, part de maintenant dans la tolérance', async () => {
    const g = await commencer(sTd, 'etu-07');
    await E.majChamps('devoir_copies/' + g.copieId, { fin: new Date(Date.now() - 60000) });
    let r = await E.appeler('extendTdCopy', { copie_id: g.copieId, minutes: 15 }, prof.jeton);
    assert.deepStrictEqual([r.code, r.message], ['FAILED_PRECONDITION', MESSAGE_TEMPS_ECOULE]);
    // Fin dépassée de 2 s (dans la tolérance de 5 s) : les 15 minutes comptent à partir de maintenant.
    await E.majChamps('devoir_copies/' + g.copieId, { fin: new Date(Date.now() - 2000) });
    const t0 = Date.now();
    r = await E.appeler('extendTdCopy', { copie_id: g.copieId, minutes: 15 }, prof.jeton);
    assert.ok(r.ok, r.message);
    // L'ancienne règle (fin + 15 min) donnerait au plus t0 - 2 s + 15 min. Bornes larges de 1 s :
    // les horloges du test et de l'émulateur diffèrent de quelques millisecondes.
    assert.ok(r.resultat.fin >= t0 - 1000 + 15 * 60000 && r.resultat.fin <= Date.now() + 1000 + 15 * 60000,
      'fin = maintenant + 15 min : ' + (r.resultat.fin - t0));
    assert.strictEqual((await copie(g.copieId)).fin.getTime(), r.resultat.fin);
  });

  await test('td : startTdCopy sur une copie au temps écoulé la rend', async () => {
    const h = await commencer(sTd, 'etu-08');
    await E.majChamps('devoir_copies/' + h.copieId, { fin: new Date(Date.now() - 60000) });
    const r = await E.appeler('startTdCopy', { session_id: sTd, etudiant_id: 'etu-08' }, h.jeton);
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual([r.resultat.copie_id, r.resultat.statut], [h.copieId, 'rendue_auto']);
    const c = await copie(h.copieId);
    assert.strictEqual(c.statut, 'rendue_auto');
    assert.ok(c.attributions.every((a) => a.statut === 'rendue'));
    const ev = (await evenements(h.copieId)).filter((e) => e.type === 'timeout');
    assert.deepStrictEqual(ev.map((e) => e.detail), ['temps écoulé (constaté au démarrage)']);
  });

  await test('td : deux clics simultanés sur Commencer donnent une seule copie', async () => {
    const u = await E.connexionAnonyme();
    const [a, b] = await Promise.all([1, 2].map(() => E.appeler('startTdCopy', { session_id: sTd, etudiant_id: 'etu-09' }, u.jeton)));
    assert.ok(a.ok && b.ok, (a.message || '') + ' ' + (b.message || ''));
    assert.deepStrictEqual([a.resultat.copie_id, a.resultat.fin], [b.resultat.copie_id, b.resultat.fin]);
    assert.strictEqual((await evenements(a.resultat.copie_id)).filter((e) => e.type === 'depart').length, 1);
    const x = await E.connexionAnonyme();
    const y = await E.connexionAnonyme();
    const rs = await Promise.all([x, y].map((p) => E.appeler('startTdCopy', { session_id: sTd, etudiant_id: 'etu-10' }, p.jeton)));
    assert.deepStrictEqual(rs.map((r) => r.ok ? 'ok' : r.code).sort(), ['ALREADY_EXISTS', 'ok']);
    const gagnant = rs[0].ok ? x : y;
    assert.strictEqual((await copie(sTd + '_etu-10')).uid, gagnant.uid);
    assert.strictEqual((await evenements(sTd + '_etu-10')).filter((e) => e.type === 'depart').length, 1);
  });

  await test('td : un code partagé par deux classes est refusé', async () => {
    await E.ecrire('devoir_classes/classe-doublon', { nom: 'Doublon', annee_scolaire: '2026-2027', code_td: 'BTS2', etudiants: [] });
    const r = await E.appeler('joinTdSpace', { code: 'BTS2' }, (await E.connexionAnonyme()).jeton);
    assert.deepStrictEqual([r.code, r.message], ['FAILED_PRECONDITION', 'Code de classe ambigu : prévenez votre enseignant.']);
    await E.supprimer('devoir_classes/classe-doublon');
    assert.ok((await E.appeler('joinTdSpace', { code: 'BTS2' }, (await E.connexionAnonyme()).jeton)).ok);
  });

  await test('td : fermer le TD rend les copies en cours et le retire de la liste', async () => {
    const f = await E.appeler('updateSession', { session_id: sTd, action: 'fermer' }, prof.jeton);
    assert.ok(f.ok, f.message);
    assert.ok(f.resultat.copies_rendues_auto >= 2, 'copies en cours rendues : ' + f.resultat.copies_rendues_auto);
    assert.strictEqual((await copie(etu.c.copieId)).statut, 'rendue_auto');
    assert.strictEqual((await copie(etu.b.copieId)).statut, 'rendue_auto');
    assert.ok(!(await espace(etu.c, 'etu-03')).tds.some((t) => t.session_id === sTd));
    assert.strictEqual((await E.appeler('startTdCopy', { session_id: sTd, etudiant_id: 'etu-06' }, etu.c.jeton)).code, 'FAILED_PRECONDITION');
  });

  await test('td : rouvrir un TD fermé, les copies rendues restent rendues', async () => {
    const avant = await copie(etu.b.copieId);
    const r = await E.appeler('updateSession', { session_id: sTd, action: 'rouvrir' }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual(r.resultat, { statut: 'ouverte' });
    const s = (await E.lire('devoir_sessions/' + sTd)).donnees;
    assert.deepStrictEqual([s.statut, s.code], ['ouverte', null]);
    const apres = await copie(etu.b.copieId);
    assert.deepStrictEqual([apres.statut, apres.fin.getTime(), apres.rendue_a.getTime()], [avant.statut, avant.fin.getTime(), avant.rendue_a.getTime()], 'copie rendue inchangée');
    const rappel = await E.appeler('startTdCopy', { session_id: sTd, etudiant_id: 'etu-02' }, etu.b.jeton);
    assert.deepStrictEqual([rappel.ok, rappel.resultat && rappel.resultat.statut], [true, 'rendue_auto'], 'pas de seconde tentative');
    assert.strictEqual((await espace(etu.b, 'etu-02')).tds.find((t) => t.session_id === sTd).etat, 'rendu');
    // Un étudiant qui n'avait pas commencé peut le faire.
    const nouveau = await commencer(sTd, 'etu-11');
    assert.strictEqual(nouveau.depart.statut, 'connecte');
    // Rouvrir n'a de sens que pour un TD fermé.
    const encore = await E.appeler('updateSession', { session_id: sTd, action: 'rouvrir' }, prof.jeton);
    assert.deepStrictEqual([encore.code, encore.message], ['FAILED_PRECONDITION', 'Seul un TD fermé peut être rouvert.']);
    const evaluation = await ouvrirSession(prof, exercices.slice(0, 3));
    await E.appeler('updateSession', { session_id: evaluation.sessionId, action: 'fermer' }, prof.jeton);
    const ev = await E.appeler('updateSession', { session_id: evaluation.sessionId, action: 'rouvrir' }, prof.jeton);
    assert.deepStrictEqual([ev.code, ev.message], ['FAILED_PRECONDITION', 'Seul un TD fermé peut être rouvert.'], 'évaluation : pas de réouverture');
    assert.strictEqual((await E.appeler('updateSession', { session_id: sTd, action: 'rouvrir' }, (await E.connexionAnonyme()).jeton)).code, 'PERMISSION_DENIED');
    assert.ok((await E.appeler('updateSession', { session_id: sTd, action: 'fermer' }, prof.jeton)).ok);
  });

  await test('td : une seule tentative par TD, même dans une autre séance', async () => {
    assert.ok((await E.appeler('updateSession', { session_id: sTd, action: 'archiver' }, prof.jeton)).ok);
    const archivee = await E.appeler('updateSession', { session_id: sTd, action: 'rouvrir' }, prof.jeton);
    assert.strictEqual(archivee.code, 'FAILED_PRECONDITION', 'séance archivée : pas de réouverture');
    // Séance archivée : une nouvelle séance du même TD est permise…
    const s = await creerTd(prof, 'classe-demo', { titre: 'TD seconde séance' });
    // …mais l'étudiant qui a déjà une copie de ce TD ne recommence pas.
    const r = await E.appeler('startTdCopy', { session_id: s, etudiant_id: 'etu-02' }, etu.b.jeton);
    assert.deepStrictEqual([r.code, r.message], ['FAILED_PRECONDITION', MESSAGE_DEJA_COMPOSE]);
    assert.strictEqual((await E.lire('devoir_copies/' + s + '_etu-02')).ok, false, 'aucune copie créée');
    const autrePoste = await E.appeler('startTdCopy', { session_id: s, etudiant_id: 'etu-03' }, (await E.connexionAnonyme()).jeton);
    assert.deepStrictEqual([autrePoste.code, autrePoste.message], ['FAILED_PRECONDITION', MESSAGE_DEJA_COMPOSE]);
    await fermerEtArchiver(prof, s);
  });
  await E.appeler('updateSession', { session_id: sTd2, action: 'fermer' }, prof.jeton);
  await E.supprimer('devoir_classes/classe-td2');
}

// ── Rubrique TD : pré-correction (champs courts comparés au corrigé, le reste à l'IA simulée) ──
// Fixture : partie A (c1, c2 champs ; j3 justification ; k1 capture ; c3 long), partie ex1 (c4 champ ;
// jx1 justification). c2 dépend de c1.
async function composerTd(etu, reponses) {
  const c = await copie(etu.copieId);
  const att = c.attributions.slice().sort((a, b) => a.rang - b.rang);
  for (let i = 0; i < att.length; i++) {
    if (!reponses[i]) continue;
    const r = await E.appeler('saveDraft', { copie_id: etu.copieId, attribution_id: att[i].id, blocs: reponses[i] }, etu.jeton);
    assert.ok(r.ok && r.resultat.enregistre, 'saveDraft : ' + r.message);
  }
  return att.map((a) => a.id);
}
async function rendreTd(etu) {
  assert.strictEqual((await E.appeler('submitCopy', { copie_id: etu.copieId }, etu.jeton)).resultat.statut, 'rendue');
}
function bareme(requete) {
  const m = /<donnees>([\s\S]*?)<\/donnees>/.exec(requete.message);
  return JSON.parse(m[1]).bareme.map((c) => c.critere_id);
}
function critere(fiche, id) { return fiche.finale.criteres.find((c) => c.critere_id === id); }

async function suiteTdCorrection(test, prof, fausseIa) {
  console.log('TD — pré-correction : comparaison automatique, IA pour le reste, une erreur une pénalité');
  const sId = await creerTd(prof, 'classe-demo', { titre: 'TD pré-correction', td_id: await clonerTd('td-fixture-corr') });
  const appelsPour = (ids) => fausseIa.journal.filter((r) => ids.some((id) => r.message.indexOf('"attribution_id": "' + id + '"') !== -1));

  await test('td : trous justes et faux décidés sans IA', async () => {
    const u = await commencer(sId, 'etu-01');
    const att = await composerTd(u, [
      { c1: '3,6', c2: 'Nord', j3: 'Cote lue entre les niveaux dans la vue en élévation.', c3: 'Je masque les fenêtres puis je vérifie.' },
      { c4: '64', jx1: 'Surface lue dans la nomenclature des pièces.' }
    ]);
    await rendreTd(u);
    const r = await E.appeler('runPreCorrection', { copie_id: u.copieId }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual([r.resultat.corrigees, r.resultat.erreurs, r.resultat.vides], [2, 0, 0]);
    const req = appelsPour(att);
    assert.strictEqual(req.length, 2, 'un appel par partie');
    assert.deepStrictEqual(bareme(req[0]).concat(bareme(req[1])).sort(), ['c3', 'j3', 'jx1', 'k1'], 'aucun critère « champ » décidé dans la demande');
    assert.ok(req.every((x) => /pré-correction/.test(x.systeme) && /« critere_ids »/.test(x.systeme)), 'prompt TD');
    assert.ok(req.every((x) => x.images === 0), 'pas de capture déposée : aucune image');
    // Parties traitées en parallèle : ordre des requêtes quelconque.
    const envoyes = req.map((x) => Object.keys(JSON.parse(/<reponse_etudiant>([\s\S]*?)<\/reponse_etudiant>/.exec(x.message)[1])).sort().join(',')).sort();
    assert.deepStrictEqual(envoyes, ['c3,j3,k1', 'jx1'], 'les réponses décidées ne sont pas envoyées');
    // …mais elles sont données en contexte (hors barème), pour juger les justifications.
    const dejaNotees = req.map((x) => {
      const m = /<reponses_deja_notees>([\s\S]*?)<\/reponses_deja_notees>/.exec(x.message);
      return m ? JSON.parse(m[1]) : null;
    }).sort((a, b) => Object.keys(b || {}).length - Object.keys(a || {}).length);
    assert.deepStrictEqual(dejaNotees, [
      { c1: { reponse: '3,6', verdict: 'juste' }, c2: { reponse: 'Nord', verdict: 'juste' } },
      { c4: { reponse: '64', verdict: 'faux' } }
    ], 'valeurs déjà notées envoyées en contexte');
    const [fA, fB] = await fiches(u.copieId);
    assert.deepStrictEqual([fA.type, fA.partie, fA.bonus, fA.chapitre, fA.source, fA.statut], ['td', 'A', false, null, 'ia', 'brouillon']);
    assert.deepStrictEqual([fB.partie, fB.bonus], ['ex1', true]);
    assert.deepStrictEqual(fA.finale.criteres.map((c) => c.critere_id), ['c1', 'c2', 'j3', 'k1', 'c3'], 'ordre du barème');
    assert.deepStrictEqual(['c1', 'c2'].map((id) => [critere(fA, id).points_obtenus, critere(fA, id).statut, critere(fA, id).source, critere(fA, id).incertain]),
      [[1, 'valide', 'auto', false], [1, 'valide', 'auto', false]]);
    assert.deepStrictEqual([critere(fA, 'c1').extrait_reponse, critere(fA, 'c1').justification], ['3,6', 'Comparaison automatique : 3,60 attendu.']);
    assert.deepStrictEqual([critere(fB, 'c4').points_obtenus, critere(fB, 'c4').statut, critere(fB, 'c4').source, critere(fB, 'c4').nature], [0, 'invalide', 'auto', 'champ']);
    assert.deepStrictEqual([critere(fA, 'k1').points_obtenus, critere(fA, 'k1').nature, critere(fA, 'k1').source], [0, 'capture', undefined], 'capture absente : zéro');
    assert.deepStrictEqual([fA.finale.note, fA.finale.note_max, fB.finale.note, fB.finale.note_max], [5, 7, 1, 2]);
    assert.deepStrictEqual(fA.ia.criteres.map((c) => c.critere_id), ['j3', 'k1', 'c3'], 'ia : la sortie de l\'IA seule');
    assert.ok(fA.ia.erreurs.every((e) => Array.isArray(e.critere_ids)));
    assert.deepStrictEqual(fA.ia.etapes, []);
    assert.ok(/^td-\d{4}-\d{2}-\d{2}\.\d+$/.test(fA.ia.version_prompt), 'version du prompt TD : ' + fA.ia.version_prompt);
  });

  await test('td : capture envoyée en image à l\'IA', async () => {
    const u = await commencer(sId, 'etu-02');
    const att = await composerTd(u, [{ c1: '3,6', c2: 'arrière', j3: 'Vue 3D, filtre de visibilité.', c3: 'Je masque la catégorie.' }, { c4: '63,47', jx1: 'Nomenclature.' }]);
    const png = image('image/png', 3000);
    const d = await deposerCapture(u, att[0], 'image/png', png);
    assert.ok(d.ok, d.message);
    await rendreTd(u);
    assert.ok((await E.appeler('runPreCorrection', { copie_id: u.copieId }, prof.jeton)).ok);
    const [reqA] = appelsPour([att[0]]);
    assert.strictEqual(reqA.images, 1);
    const contenu = reqA.corps.messages[0].content;
    assert.deepStrictEqual(contenu.map((b) => b.type), ['text', 'text', 'image']);
    assert.strictEqual(contenu[1].text, 'Capture k1 — consigne : Capture de la vue 3D filtrée');
    assert.deepStrictEqual(contenu[2].source, { type: 'base64', media_type: 'image/png', data: png });
    assert.ok(/"k1": "« capture déposée »"/.test(reqA.message));
    assert.ok(reqA.message.indexOf('devoir_td/') === -1, 'le chemin de stockage n\'est pas envoyé');
    const [reqB] = appelsPour([att[1]]);
    assert.strictEqual(typeof reqB.corps.messages[0].content, 'string', 'sans capture : texte seul');
    const [fA] = await fiches(u.copieId);
    assert.strictEqual(critere(fA, 'k1').points_obtenus, 2);
    assert.strictEqual(fA.finale.note, 7);
  });

  await test('td : partie entièrement vide → aucune requête IA', async () => {
    const u = await commencer(sId, 'etu-03');
    const att = await composerTd(u, [null, { c4: '63,47 m²' }]);
    // Partie ex1 réduite à son champ : tout est décidé automatiquement, rien n'est soumis à l'IA.
    const p = await prive(u.copieId);
    const attributions = Object.assign({}, p.attributions);
    attributions[att[1]] = Object.assign({}, attributions[att[1]], { bareme: attributions[att[1]].bareme.filter((b) => b.id === 'c4') });
    await E.majChamps('devoir_copies_prive/' + u.copieId, { attributions });
    await rendreTd(u);
    const avant = fausseIa.journal.length;
    const r = await E.appeler('runPreCorrection', { copie_id: u.copieId }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual(fausseIa.journal.length, avant, 'aucune requête');
    assert.deepStrictEqual([r.resultat.vides, r.resultat.erreurs], [1, 0]);
    const [fA, fB] = await fiches(u.copieId);
    assert.deepStrictEqual([fA.statut, fA.finale.note, fA.ia.modele, fA.ia.alertes, fA.prioritaire], ['brouillon', 0, 'aucun (réponse vide)', ['reponse_vide'], false]);
    assert.deepStrictEqual([fB.statut, fB.source, fB.ia, fB.prioritaire, fB.finale.note, fB.finale.note_max], ['brouillon', 'auto', null, false, 1, 1]);
    assert.strictEqual(critere(fB, 'c4').source, 'auto');
  });

  await test('td : même erreur en A et en C → pénalisée une fois', async () => {
    // « C » : la seconde partie du fixture (ex1), où la fausse IA relève la même étiquette.
    const u = await commencer(sId, 'etu-04');
    const att = await composerTd(u, [
      { c1: '3,6', c2: 'nord', j3: 'Vue en élévation.', c3: 'IA_ERREUR_UNITE hauteur donnée en cm' },
      { c4: '63,47', jx1: 'IA_ERREUR_UNITE surface en cm²' }
    ]);
    await rendreTd(u);
    assert.ok((await E.appeler('runPreCorrection', { copie_id: u.copieId }, prof.jeton)).ok);
    let [fA, fC] = await fiches(u.copieId);
    const unite = (f) => f.ia.erreurs.filter((e) => e.etiquette === 'conversion d\'unités');
    assert.deepStrictEqual([unite(fA).map((e) => e.critere_ids), unite(fC).map((e) => e.critere_ids)], [[['c3']], [['jx1']]]);
    assert.strictEqual(critere(fA, 'c3').points_obtenus, 0, 'première occurrence : pénalisée');
    assert.strictEqual(critere(fC, 'jx1').points_obtenus, 1, 'la fiche C retrouve ses points');
    assert.strictEqual(fC.finale.note, 2);
    assert.deepStrictEqual(fC.dedoublonnage, [{ critere_id: 'jx1', etiquette: 'conversion d\'unités', avant: 0, apres: 1, deja_comptee_dans: att[0] }]);
    assert.deepStrictEqual(fA.dedoublonnage || [], []);
    assert.strictEqual(fC.ia.criteres.find((c) => c.critere_id === 'jx1').points_obtenus, 0, 'ia intacte');
    // Relancer ne rend pas les points deux fois et ne change rien.
    assert.ok((await E.appeler('runPreCorrection', { copie_id: u.copieId }, prof.jeton)).ok);
    [fA, fC] = await fiches(u.copieId);
    assert.deepStrictEqual([fC.finale.note, fC.dedoublonnage.length, critere(fA, 'c3').points_obtenus], [2, 1, 0]);
  });

  // La fausse IA relève, en mode TD, « réponse incomplète » avec les critères des blocs vides dans
  // critere_ids : le serveur ne doit jamais rendre les points d'une réponse absente.
  await test('td : deux justifications vides en A et ex1 ne se remboursent pas', async () => {
    const u = await commencer(sId, 'etu-05');
    // c4 dans une autre unité : « à voir », envoyé à l'IA avec la justification vide (sinon la
    // partie ex1, entièrement vide côté IA, ne donnerait lieu à aucun appel).
    await composerTd(u, [{ c1: '3,6', c2: 'nord', c3: 'Je masque la catégorie.' }, { c4: '634700 cm²' }]);
    await rendreTd(u);
    assert.ok((await E.appeler('runPreCorrection', { copie_id: u.copieId }, prof.jeton)).ok);
    const [fA, fC] = await fiches(u.copieId);
    const incomplete = (f) => f.ia.erreurs.filter((e) => e.etiquette === 'réponse incomplète').map((e) => e.critere_ids);
    assert.deepStrictEqual([incomplete(fA), incomplete(fC)], [[['j3', 'k1']], [['jx1']]], 'même étiquette dans les deux parties');
    assert.deepStrictEqual([critere(fA, 'j3').points_obtenus, critere(fC, 'jx1').points_obtenus, critere(fC, 'c4').points_obtenus], [0, 0, 1]);
    assert.deepStrictEqual([fC.finale.note, fC.dedoublonnage || []], [1, []]);
  });
  await test('td : une erreur technique répétée reste pénalisée une fois', async () => {
    // A : justification vide (omission) et erreur d'unité ; ex1 : la même erreur d'unité.
    const u = await commencer(sId, 'etu-06');
    const att = await composerTd(u, [
      { c1: '3,6', c2: 'nord', c3: 'IA_ERREUR_UNITE hauteur en cm' },
      { c4: '63,47', jx1: 'IA_ERREUR_UNITE surface en cm²' }
    ]);
    await rendreTd(u);
    assert.ok((await E.appeler('runPreCorrection', { copie_id: u.copieId }, prof.jeton)).ok);
    const [fA, fC] = await fiches(u.copieId);
    assert.deepStrictEqual(['j3', 'k1', 'c3'].map((id) => critere(fA, id).points_obtenus), [0, 0, 0], 'A : omissions et première occurrence pénalisées');
    assert.deepStrictEqual(fC.dedoublonnage, [{ critere_id: 'jx1', etiquette: 'conversion d\'unités', avant: 0, apres: 1, deja_comptee_dans: att[0] }]);
    assert.strictEqual(fC.finale.note, 2);
  });
  await test('td : champs remplis et reste vide → aucune requête, commentaire juste', async () => {
    const u = await commencer(sId, 'etu-07');
    await composerTd(u, [{ c1: '3,6', c2: 'nord' }, null]);
    await rendreTd(u);
    const avant = fausseIa.journal.length;
    assert.ok((await E.appeler('runPreCorrection', { copie_id: u.copieId }, prof.jeton)).ok);
    assert.strictEqual(fausseIa.journal.length, avant, 'aucune requête');
    const [fA, fC] = await fiches(u.copieId);
    assert.deepStrictEqual([fA.finale.note, fA.ia.commentaire_pour_etudiant, fA.ia.alertes], [2, 'Certaines réponses de cette partie n\'ont pas été saisies.', ['reponse_vide']]);
    assert.strictEqual(fC.ia.commentaire_pour_etudiant, 'Aucune réponse n\'a été saisie pour cet exercice.', 'partie entièrement vide');
  });
  await test('td : capture trop lourde ou illisible → pas d\'image, critère incertain', async () => {
    const lourd = await commencer(sId, 'etu-08');
    const attL = await composerTd(lourd, [{ c1: '3,6', c2: 'nord', j3: 'Vue 3D.', c3: 'Je masque.' }, null]);
    const d = await deposerCapture(lourd, attL[0], 'image/jpeg', image('image/jpeg', Math.round(3.8 * 1024 * 1024)));
    assert.ok(d.ok, d.message);
    await rendreTd(lourd);
    // Capture dont le fichier a disparu du stockage : chemin valide, téléchargement impossible.
    const perdu = await commencer(sId, 'etu-09');
    const attP = await composerTd(perdu, [{ c1: '3,6', c2: 'nord', j3: 'Vue 3D.', c3: 'Je masque.' }, null]);
    await rendreTd(perdu);
    const c = await copie(perdu.copieId);
    const reponses = Object.assign({}, c.reponses);
    reponses[attP[0]] = Object.assign({}, reponses[attP[0]], { blocs: Object.assign({}, reponses[attP[0]].blocs, { k1: 'devoir_td/' + perdu.copieId + '/' + attP[0] + '_k1.png' }) });
    await E.majChamps('devoir_copies/' + perdu.copieId, { reponses });
    for (const [u, att, texte] of [[lourd, attL, '« capture déposée, trop lourde pour être lue »'], [perdu, attP, '« capture déposée, illisible par le serveur »']]) {
      assert.ok((await E.appeler('runPreCorrection', { copie_id: u.copieId }, prof.jeton)).ok);
      const [req] = appelsPour([att[0]]);
      assert.strictEqual(req.images, 0, 'aucune image envoyée');
      assert.ok(req.message.indexOf('"k1": "' + texte + '"') !== -1, texte);
      const [fA] = await fiches(u.copieId);
      assert.deepStrictEqual([fA.ia.criteres.find((x) => x.critere_id === 'k1').incertain, fA.prioritaire], [true, true]);
    }
  });
  await test('td : sans IA, les trous sont quand même comparés', async () => {
    const u = await commencer(sId, 'etu-10');
    await composerTd(u, [{ c1: '3,6', c2: 'nord', j3: 'Vue en élévation.', c3: 'Je masque.' }, { c4: '63,47', jx1: 'Nomenclature.' }]);
    await rendreTd(u);
    const avant = fausseIa.journal.length;
    const r = await E.appeler('runPreCorrection', { copie_id: u.copieId, sans_ia: true }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual(r.resultat.preparees, 2);
    assert.strictEqual(fausseIa.journal.length, avant, 'aucune requête IA');
    const [fA, fB] = await fiches(u.copieId);
    assert.deepStrictEqual([fA.source, fA.ia, fB.source, fB.ia], ['auto', null, 'auto', null]);
    assert.deepStrictEqual(['c1', 'c2'].map((id) => [critere(fA, id).points_obtenus, critere(fA, id).source]), [[1, 'auto'], [1, 'auto']]);
    assert.deepStrictEqual([critere(fB, 'c4').points_obtenus, critere(fB, 'c4').source], [1, 'auto']);
    assert.deepStrictEqual(['j3', 'k1', 'c3'].map((id) => critere(fA, id).points_obtenus), [0, 0, 0], 'le reste est à corriger à la main');
    assert.deepStrictEqual([fA.finale.note, fB.finale.note], [2, 1]);
  });
  // Une fiche « sans IA » n'a tranché que les trous : un passage avec l'IA juge ensuite le reste.
  // Une partie entièrement décidée par la comparaison automatique n'est pas renvoyée à l'IA.
  await test('td : sans IA puis IA, l\'IA juge ce qui reste', async () => {
    const u = await commencer(sId, 'etu-11');
    const att = await composerTd(u, [{ c1: '3,6', c2: 'nord', j3: 'Vue en élévation.', c3: 'Je masque la catégorie.' }, { c4: '63,47' }]);
    const p = await prive(u.copieId);
    const attributions = Object.assign({}, p.attributions);
    attributions[att[1]] = Object.assign({}, attributions[att[1]], { bareme: attributions[att[1]].bareme.filter((b) => b.id === 'c4') });
    await E.majChamps('devoir_copies_prive/' + u.copieId, { attributions });
    await rendreTd(u);
    assert.ok((await E.appeler('runPreCorrection', { copie_id: u.copieId, sans_ia: true }, prof.jeton)).ok);
    const r = await E.appeler('runPreCorrection', { copie_id: u.copieId }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual([r.resultat.corrigees, r.resultat.ignorees], [1, 1], 'A renvoyée à l\'IA, ex1 laissée telle quelle');
    assert.strictEqual(appelsPour([att[0]]).length, 1, 'un appel pour la partie A');
    assert.strictEqual(appelsPour([att[1]]).length, 0, 'aucun appel pour la partie décidée automatiquement');
    const [fA, fB] = await fiches(u.copieId);
    assert.deepStrictEqual([fA.source, !!fA.ia, fA.statut], ['ia', true, 'brouillon']);
    assert.deepStrictEqual(['c1', 'c2'].map((id) => [critere(fA, id).points_obtenus, critere(fA, id).source]), [[1, 'auto'], [1, 'auto']]);
    assert.deepStrictEqual(['j3', 'k1', 'c3'].map((id) => critere(fA, id).points_obtenus), [1, 0, 2], 'le reste jugé par l\'IA');
    assert.deepStrictEqual([fB.source, fB.ia, fB.finale.note], ['auto', null, 1]);
  });

  // Copie commencée par erreur (ou par un tiers) : l'enseignant la remet à zéro tant qu'aucune
  // fiche de correction n'existe.
  const TD_RAZ = await clonerTd('td-fixture-raz');
  const sRaz = await creerTd(prof, 'classe-demo', { titre: 'TD remise à zéro', td_id: TD_RAZ });
  await test('td : réinitialiser une copie efface réponses, captures et accès, puis repart avec une nouvelle fin', async () => {
    const u = await commencer(sRaz, 'etu-01');
    const att = await composerTd(u, [{ c1: '3,6', j3: 'Vue en élévation.' }, null]);
    assert.ok((await deposerCapture(u, att[0], 'image/png', image('image/png', 3000))).ok);
    const dossier = 'devoir_td/' + u.copieId + '/';
    assert.strictEqual((await E.listerFichiers(dossier)).length, 1, 'contrôle : une capture déposée');
    // Accès au corrigé posé à la main (cas d'un poste qui l'aurait gardé) : il doit disparaître.
    await E.ecrire('devoir_td_acces/' + u.uid + '_' + TD_RAZ, { uid: u.uid, td_id: TD_RAZ, copie_id: u.copieId });
    const finAvant = (await copie(u.copieId)).fin.getTime();
    assert.strictEqual((await E.appeler('resetTdCopy', { copie_id: u.copieId }, u.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('resetTdCopy', { copie_id: 'inconnue' }, prof.jeton)).code, 'NOT_FOUND');
    const r = await E.appeler('resetTdCopy', { copie_id: u.copieId }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual((await E.lire('devoir_copies/' + u.copieId)).ok, false, 'copie supprimée');
    assert.strictEqual((await E.lire('devoir_copies_prive/' + u.copieId)).ok, false, 'partie privée supprimée');
    assert.strictEqual((await E.lire('devoir_td_acces/' + u.uid + '_' + TD_RAZ)).ok, false, 'accès au corrigé supprimé');
    assert.deepStrictEqual(await E.listerFichiers(dossier), [], 'captures supprimées');
    const ev = (await evenements(u.copieId)).filter((e) => e.type === 'reinitialisation');
    assert.deepStrictEqual([ev.length, ev[0] && ev[0].etudiant_id, ev[0] && ev[0].session_id], [1, 'etu-01', sRaz], 'réinitialisation journalisée');
    assert.strictEqual((await espace(u, 'etu-01')).tds.find((t) => t.session_id === sRaz).etat, 'a_faire');
    await E.attendre(1100);
    const deux = await commencer(sRaz, 'etu-01', u);
    assert.strictEqual(deux.copieId, u.copieId, 'même identifiant de copie');
    const c = await copie(deux.copieId);
    assert.deepStrictEqual([c.statut, c.reponses], ['connecte', {}], 'copie neuve');
    assert.ok(c.fin.getTime() > finAvant, 'nouvelle fin');
    assert.strictEqual(c.fin.getTime() - c.debut.getTime(), 180 * 60000, '3 h de nouveau');
  });
  await test('td : une copie qui a une fiche de correction ne se réinitialise pas', async () => {
    const u = await commencer(sRaz, 'etu-02');
    await composerTd(u, [{ c1: '3,6' }, null]);
    await rendreTd(u);
    assert.ok((await E.appeler('runPreCorrection', { copie_id: u.copieId, sans_ia: true }, prof.jeton)).ok);
    const r = await E.appeler('resetTdCopy', { copie_id: u.copieId }, prof.jeton);
    assert.deepStrictEqual([r.code, r.message], ['FAILED_PRECONDITION', 'Cette copie a déjà une correction : elle ne peut plus être réinitialisée.']);
    assert.ok((await E.lire('devoir_copies/' + u.copieId)).ok, 'copie gardée');
    assert.strictEqual((await fiches(u.copieId)).length, 2);
  });
  await fermerEtArchiver(prof, sRaz);

  // Fiche A : 7 points ; ex1 : bonus de 2 points, hors du maximum.
  async function noterTd(etu, fractionA, fractionBonus) {
    await composerTd(etu, [{ c1: '3,6' }, { c4: '63,47' }]);
    await rendreTd(etu);
    assert.ok((await E.appeler('runPreCorrection', { copie_id: etu.copieId, sans_ia: true }, prof.jeton)).ok);
    const [fA, fB] = await fiches(etu.copieId);
    for (const [f, frac] of [[fA, fractionA], [fB, fractionBonus]]) {
      const criteres = f.finale.criteres.map((c) => ({ critere_id: c.critere_id, points_obtenus: c.points_max * frac }));
      const s = await E.appeler('saveCorrection', { attribution_id: f.attribution_id, criteres }, prof.jeton);
      assert.ok(s.ok, s.message);
    }
    const v = await E.appeler('validateCorrection', { copie_id: etu.copieId }, prof.jeton);
    assert.ok(v.ok, v.message);
    return v.resultat;
  }
  const sNote = await creerTd(prof, 'classe-demo', { titre: 'TD note', td_id: await clonerTd('td-fixture-note') });
  await test('td : la partie bonus s\'ajoute sans dépasser 20', async () => {
    // Moitié de A (3,5) + bonus complet (2), maximum 7 : 5,5 / 7 ≈ 15,71 → 15,5 (sans bonus : 10).
    const moyen = await noterTd(await commencer(sNote, 'etu-01'), 0.5, 1);
    assert.deepStrictEqual([moyen.points, moyen.points_max, moyen.note_sur], [5.5, 7, 20]);
    assert.strictEqual(moyen.note_finale, 15.5);
    // Tout juste + bonus : 9 / 7 → plafonné à 20, les points restent consignés.
    const u = await commencer(sNote, 'etu-02');
    const plafond = await noterTd(u, 1, 1);
    assert.deepStrictEqual([plafond.note_finale, plafond.points, plafond.points_max, plafond.note_sur], [20, 9, 7, 20]);
    const p = (await prive(u.copieId)).correction;
    assert.deepStrictEqual([p.statut, p.note_finale, p.note_sur, p.points, p.points_max], ['validee', 20, 20, 9, 7]);
  });
  await test('td : une fiche non comptée ne pèse ni dans les points ni dans le maximum', async () => {
    const u = await commencer(sNote, 'etu-03');
    await composerTd(u, [{ c1: '3,6', c2: 'nord' }, { c4: '63,47' }]);
    await rendreTd(u);
    assert.ok((await E.appeler('runPreCorrection', { copie_id: u.copieId, sans_ia: true }, prof.jeton)).ok);
    const [, fB] = await fiches(u.copieId);
    assert.ok((await E.appeler('saveCorrection', { attribution_id: fB.attribution_id, compte_dans_note: false }, prof.jeton)).ok);
    const v = (await E.appeler('validateCorrection', { copie_id: u.copieId }, prof.jeton)).resultat;
    assert.deepStrictEqual([v.points, v.points_max, v.note_finale], [2, 7, 5.5]);
  });
  await E.appeler('updateSession', { session_id: sNote, action: 'fermer' }, prof.jeton);
  await E.appeler('updateSession', { session_id: sId, action: 'fermer' }, prof.jeton);
}

// ── Rubrique TD : publication du retour (note, commentaires, erreurs relevées, corrigé PDF) ──
async function suiteTdPublication(test, prof, exercices) {
  console.log('TD — publication du retour : rien avant, note et corrigé après');
  const TD = await clonerTd('td-fixture-pub');
  const sId = await creerTd(prof, 'classe-demo', { titre: 'TD publication', td_id: TD });
  const PDF = 'devoir_td_corriges/' + TD + '/corrige.pdf';
  assert.strictEqual((await E.deposer(PDF, Buffer.from('%PDF-1.4 corrigé de fixture'), 'application/pdf', prof.jeton)).statut, 200);
  const acces = (u) => 'devoir_td_acces/' + u.uid + '_' + TD;
  const publier = async () => {
    const r = await E.appeler('publishFeedback', { session_id: sId }, prof.jeton);
    assert.ok(r.ok, 'publishFeedback : ' + r.message);
    return r.resultat;
  };
  const ligne = async (u) => {
    const r = await E.appeler('joinTdSpace', { code: 'BTS1', etudiant_id: u.etudiantId }, u.jeton);
    assert.ok(r.ok, 'joinTdSpace : ' + r.message);
    return r.resultat.tds.find((t) => t.session_id === sId) || null;
  };
  const lueParEtudiant = async (u) => {
    const r = await E.lire('devoir_copies/' + u.copieId, u.jeton);
    assert.strictEqual(r.statut, 200);
    return r.donnees;
  };
  let alice, bilal;

  await test('publication : rien de visible avant', async () => {
    alice = await commencer(sId, 'etu-01');
    await composerTd(alice, [
      { c1: '3,6', c2: 'nord', j3: 'Lu dans les propriétés du niveau.', c3: 'IA_ERREUR_UNITE hauteur donnée en cm' },
      { c4: '63,47', jx1: 'IA_ERREUR_UNITE surface en cm²' }
    ]);
    await rendreTd(alice);
    assert.ok((await E.appeler('runPreCorrection', { copie_id: alice.copieId }, prof.jeton)).ok);
    const v = await E.appeler('validateCorrection', { copie_id: alice.copieId }, prof.jeton);
    assert.ok(v.ok, v.message);
    const c = await lueParEtudiant(alice);
    assert.strictEqual(c.retour, undefined, 'aucun retour avant publication');
    assert.ok(!/"(note|note_finale|points|bareme|corrige)"/.test(JSON.stringify(c)), 'ni note ni barème dans la copie');
    assert.strictEqual((await E.telecharger(PDF, alice.jeton)).statut, 403, 'corrigé PDF refusé');
    assert.strictEqual((await E.lire(acces(alice))).ok, false, 'aucun accès ouvert');
    assert.strictEqual((await ligne(alice)).etat, 'rendu');
  });

  await test('publication : note et corrigé visibles après', async () => {
    const [fA, fB] = await fiches(alice.copieId);
    // Variantes d'une même étiquette (casse, apostrophe, point final) et erreur propagée : une
    // erreur n'apparaît qu'une fois, une erreur propagée n'apparaît pas.
    await E.majChamps('devoir_corrections/' + fB._id, { ia: Object.assign({}, fB.ia, { erreurs: fB.ia.erreurs.concat([
      { etiquette: 'Conversion d’unités.', description: 'Doublon.', gravite: 'mineure', critere_ids: ['jx1'], propagee: false },
      { etiquette: 'valeur reprise', description: 'Conséquence d\'une erreur précédente.', gravite: 'mineure', critere_ids: ['c4'], propagee: true },
      { etiquette: 'arrondi', description: 'Résultat arrondi trop tôt.', gravite: 'mineure', critere_ids: ['c4'], propagee: false }
    ]) }) });
    assert.deepStrictEqual(await publier(), { publiees: 1, ignorees: 0, inchangees: 0 });
    const c = await lueParEtudiant(alice);
    const p = (await prive(alice.copieId)).correction;
    assert.deepStrictEqual(Object.keys(c.retour).sort(), ['erreurs', 'note', 'note_sur', 'parties', 'publie_a', 'td_id']);
    assert.deepStrictEqual([c.retour.note, c.retour.note_sur, c.retour.td_id, c.retour.publie_a instanceof Date], [p.note_finale, 20, TD, true]);
    assert.deepStrictEqual(c.retour.parties, [
      { titre: 'Partie A — Ouvrir la maquette', points: fA.finale.note, max: 7, bonus: false, commentaire: fA.finale.commentaire_pour_etudiant },
      { titre: 'Exercice 1 — Calcul d’une surface', points: fB.finale.note, max: 2, bonus: true, commentaire: fB.finale.commentaire_pour_etudiant }
    ]);
    assert.ok(c.retour.parties[0].commentaire, 'commentaire de la partie');
    assert.deepStrictEqual(c.retour.erreurs, [
      { etiquette: 'réponse incomplète', description: 'Un bloc au moins est resté vide.' },
      { etiquette: 'conversion d\'unités', description: 'Valeur donnée dans une autre unité que celle demandée (simulée).' }
    ], '« arrondi » cite c4, noté juste : elle n\'a rien coûté, elle n\'est pas publiée');
    assert.ok(!/attendu|bareme|critere|confiance|gravite|extrait|justification|modification|axes/i.test(JSON.stringify(c.retour)), 'rien du barème ni de l\'IA : ' + JSON.stringify(c.retour));
    assert.deepStrictEqual((await E.lire(acces(alice))).donnees, { uid: alice.uid, td_id: TD, copie_id: alice.copieId });
    const lu = await E.telecharger(PDF, alice.jeton);
    assert.deepStrictEqual([lu.statut, lu.taille > 0], [200, true], 'corrigé PDF lisible');
    assert.strictEqual((await E.telecharger(PDF, (await E.connexionAnonyme()).jeton)).statut, 403, 'pas pour un autre poste');
    assert.ok(!p.retour_obsolete);
    const l = await ligne(alice);
    assert.deepStrictEqual([l.etat, l.sur_ce_poste, l.copie_id], ['corrige', true, alice.copieId]);
  });

  await test('publication : une copie non validée n\'est pas publiée', async () => {
    bilal = await commencer(sId, 'etu-02');
    await composerTd(bilal, [{ c1: '3,6', c2: 'nord' }, null]);
    await rendreTd(bilal);
    assert.ok((await E.appeler('runPreCorrection', { copie_id: bilal.copieId, sans_ia: true }, prof.jeton)).ok);
    const avant = (await lueParEtudiant(alice)).retour;
    assert.deepStrictEqual(await publier(), { publiees: 0, ignorees: 1, inchangees: 1 }, 'Alice déjà publiée à l\'identique, Bilal ignoré');
    assert.deepStrictEqual((await lueParEtudiant(alice)).retour, avant, 'retour d\'Alice non réécrit (date de publication comprise)');
    assert.strictEqual((await lueParEtudiant(bilal)).retour, undefined);
    assert.strictEqual((await E.lire(acces(bilal))).ok, false);
    assert.strictEqual((await E.telecharger(PDF, bilal.jeton)).statut, 403);
    assert.strictEqual((await ligne(bilal)).etat, 'rendu');
    // Une modification sur une copie jamais publiée ne la marque pas « obsolète ».
    const [fA] = await fiches(bilal.copieId);
    assert.ok((await E.appeler('saveCorrection', { attribution_id: fA.attribution_id, commentaire_pour_etudiant: 'Bon début.' }, prof.jeton)).ok);
    assert.strictEqual((await prive(bilal.copieId)).correction.retour_obsolete, undefined);
  });

  await test('publication : saveCorrection après publication marque le retour obsolète', async () => {
    const avant = (await lueParEtudiant(alice)).retour;
    const [fA] = await fiches(alice.copieId);
    const criteres = fA.finale.criteres.map((k) => ({ critere_id: k.critere_id, points_obtenus: k.points_max }));
    const s = await E.appeler('saveCorrection', { attribution_id: fA.attribution_id, criteres, commentaire_pour_etudiant: 'Très bon travail, tout est juste.' }, prof.jeton);
    assert.ok(s.ok, s.message);
    let p = (await prive(alice.copieId)).correction;
    assert.deepStrictEqual([p.retour_obsolete, p.statut], [true, 'pre_corrigee']);
    assert.deepStrictEqual((await lueParEtudiant(alice)).retour, avant, 'l\'étudiant garde l\'ancien retour');
    // Non revalidée : pas republiée.
    assert.deepStrictEqual(await publier(), { publiees: 0, ignorees: 2, inchangees: 0 });
    assert.deepStrictEqual((await lueParEtudiant(alice)).retour, avant);
    assert.ok((await E.appeler('validateCorrection', { copie_id: alice.copieId }, prof.jeton)).ok);
    assert.strictEqual((await prive(alice.copieId)).correction.retour_obsolete, true, 'toujours obsolète tant que non republiée');
    assert.deepStrictEqual(await publier(), { publiees: 1, ignorees: 1, inchangees: 0 });
    p = (await prive(alice.copieId)).correction;
    assert.ok(!p.retour_obsolete, 'republier efface la marque');
    const apres = (await lueParEtudiant(alice)).retour;
    assert.deepStrictEqual([apres.note, apres.parties[0].points, apres.parties[0].commentaire], [p.note_finale, 7, 'Très bon travail, tout est juste.']);
    // Points rendus par l'enseignant en A, et par le dédoublonnage en exercice 1 : plus aucune
    // erreur ne coûte de points, aucune n'est publiée.
    assert.deepStrictEqual(apres.erreurs, [], 'erreurs annulées ou remboursées retirées du retour');
    assert.ok(apres.note > avant.note);
  });

  await test('publication : après « Libérer le nom », l\'ancien poste perd l\'accès', async () => {
    assert.strictEqual((await E.telecharger(PDF, alice.jeton)).statut, 200, 'contrôle : accès avant la libération');
    assert.ok((await E.appeler('releaseName', { copie_id: alice.copieId }, prof.jeton)).ok);
    assert.strictEqual((await E.lire(acces(alice))).ok, false, 'accès de l\'ancien poste supprimé');
    assert.strictEqual((await E.telecharger(PDF, alice.jeton)).statut, 403, 'ancien poste : corrigé refusé');
    const libre = await ligne(Object.assign({}, alice, { jeton: (await E.connexionAnonyme()).jeton }));
    assert.deepStrictEqual([libre.etat, libre.sur_ce_poste, libre.libre], ['corrige', false, true], 'nom libéré signalé dans la liste');
    const poste = await commencer(sId, 'etu-01');
    assert.strictEqual(poste.copieId, alice.copieId);
    assert.strictEqual(typeof poste.depart.maintenant, 'number', 'heure du serveur renvoyée');
    assert.ok((await lueParEtudiant(poste)).retour, 'retour lisible sur le nouveau poste');
    assert.deepStrictEqual((await E.lire(acces(poste))).donnees, { uid: poste.uid, td_id: TD, copie_id: alice.copieId });
    assert.strictEqual((await E.telecharger(PDF, poste.jeton)).statut, 200);
    alice = poste;
  });

  let carla;
  await test('publication : un TD fermé reste dans la liste tant qu\'un retour y est publié', async () => {
    // Carla : copie rendue, jamais corrigée (sert au refus de reprise sur le TD fermé).
    carla = await commencer(sId, 'etu-04');
    await composerTd(carla, [{ c1: '3,6' }, null]);
    await rendreTd(carla);
    assert.ok((await E.appeler('updateSession', { session_id: sId, action: 'fermer' }, prof.jeton)).ok);
    assert.strictEqual(await ligne(carla), null, 'copie non publiée : TD fermé retiré de sa liste');
    const l = await ligne(alice);
    assert.ok(l, 'TD fermé listé pour Alice');
    assert.deepStrictEqual([l.etat, l.sur_ce_poste, l.copie_id, l.titre], ['corrige', true, alice.copieId, 'TD publication']);
    assert.strictEqual(await ligne(bilal), null, 'TD fermé sans retour : retiré de la liste');
    // Publier après la fermeture reste possible : la copie de Bilal, validée, apparaît à son tour.
    assert.ok((await E.appeler('validateCorrection', { copie_id: bilal.copieId }, prof.jeton)).ok);
    assert.deepStrictEqual(await publier(), { publiees: 1, ignorees: 1, inchangees: 1 });
    assert.strictEqual((await ligne(bilal)).etat, 'corrige');
    assert.strictEqual((await E.telecharger(PDF, bilal.jeton)).statut, 200);
  });

  await test('publication : reprise d\'une copie publiée sur un TD fermé', async () => {
    const finAvant = (await copie(bilal.copieId)).fin.getTime();
    assert.ok((await E.appeler('releaseName', { copie_id: bilal.copieId }, prof.jeton)).ok);
    assert.strictEqual((await E.telecharger(PDF, bilal.jeton)).statut, 403, 'ancien poste : corrigé refusé');
    const poste = await commencer(sId, 'etu-02');
    assert.deepStrictEqual([poste.copieId, poste.depart.statut, typeof poste.depart.maintenant], [bilal.copieId, 'rendue', 'number']);
    const c = await copie(bilal.copieId);
    assert.deepStrictEqual([c.uid, c.fin.getTime(), c.statut], [poste.uid, finAvant, 'rendue'], 'copie rattachée, minuteur inchangé');
    assert.deepStrictEqual((await E.lire(acces(poste))).donnees, { uid: poste.uid, td_id: TD, copie_id: bilal.copieId });
    assert.strictEqual((await E.telecharger(PDF, poste.jeton)).statut, 200);
    assert.deepStrictEqual([(await ligne(poste)).etat, (await ligne(poste)).sur_ce_poste], ['corrige', true]);
    // Rappel depuis le même poste : sans effet. Depuis un troisième poste : refusé.
    assert.ok((await E.appeler('startTdCopy', { session_id: sId, etudiant_id: 'etu-02' }, poste.jeton)).ok);
    assert.strictEqual((await E.appeler('startTdCopy', { session_id: sId, etudiant_id: 'etu-02' }, (await E.connexionAnonyme()).jeton)).code, 'FAILED_PRECONDITION');
    // Copie non publiée sur un TD fermé : toujours refusée, même nom libéré ; nouvelle copie aussi.
    assert.ok((await E.appeler('releaseName', { copie_id: carla.copieId }, prof.jeton)).ok);
    const refus = await E.appeler('startTdCopy', { session_id: sId, etudiant_id: 'etu-04' }, (await E.connexionAnonyme()).jeton);
    assert.deepStrictEqual([refus.code, refus.message], ['FAILED_PRECONDITION', 'Ce TD n\'est pas ouvert. Voyez avec votre enseignant.']);
    assert.strictEqual((await copie(carla.copieId)).uid, null, 'copie non rattachée');
    assert.strictEqual((await E.appeler('startTdCopy', { session_id: sId, etudiant_id: 'etu-05' }, (await E.connexionAnonyme()).jeton)).code, 'FAILED_PRECONDITION');
    assert.strictEqual((await E.lire('devoir_copies/' + sId + '_etu-05')).ok, false, 'aucune copie créée sur un TD fermé');
  });
  let s2Archive = null;

  await test('publication : un nouvel étudiant sur le même poste n\'a pas le corrigé avant sa publication', async () => {
    // Même poste (même identité anonyme) qu'Alice, dont le retour est publié : nouvelle séance du
    // même TD, un autre étudiant y compose.
    assert.strictEqual((await E.telecharger(PDF, alice.jeton)).statut, 200, 'contrôle : accès d\'Alice sur ce poste');
    // Même TD, nouvelle séance : la précédente doit être archivée (une séance par TD et par classe).
    assert.ok((await E.appeler('updateSession', { session_id: sId, action: 'archiver' }, prof.jeton)).ok);
    const s2 = s2Archive = await creerTd(prof, 'classe-demo', { titre: 'TD publication bis', td_id: TD });
    const dimitri = await commencer(s2, 'etu-06', alice);
    assert.strictEqual(dimitri.uid, alice.uid, 'même poste');
    assert.strictEqual((await E.lire(acces(dimitri))).ok, false, 'accès retiré au début de la composition');
    assert.strictEqual((await E.telecharger(PDF, dimitri.jeton)).statut, 403, 'corrigé refusé pendant le TD');
    await composerTd(dimitri, [{ c1: '3,6', c2: 'nord' }, null]);
    await rendreTd(dimitri);
    assert.ok((await E.appeler('runPreCorrection', { copie_id: dimitri.copieId, sans_ia: true }, prof.jeton)).ok);
    assert.ok((await E.appeler('validateCorrection', { copie_id: dimitri.copieId }, prof.jeton)).ok);
    assert.strictEqual((await E.telecharger(PDF, dimitri.jeton)).statut, 403, 'validée mais non publiée : toujours refusé');
    const r = await E.appeler('publishFeedback', { session_id: s2 }, prof.jeton);
    assert.deepStrictEqual(r.resultat, { publiees: 1, ignorees: 0, inchangees: 0 });
    assert.strictEqual((await E.telecharger(PDF, dimitri.jeton)).statut, 200, 'après sa propre publication');
    await E.appeler('updateSession', { session_id: s2, action: 'fermer' }, prof.jeton);
  });

  // Invariant : un poste n'a accès au corrigé d'un TD que s'il ne tient aucune copie de ce TD sans
  // retour publié.
  if (s2Archive) await E.appeler('updateSession', { session_id: s2Archive, action: 'archiver' }, prof.jeton);
  const s3 = await creerTd(prof, 'classe-demo', { titre: 'TD publication ter', td_id: TD });
  const posteP = await E.connexionAnonyme();
  let eve;
  const corrigerEtValider = async (u) => {
    assert.ok((await E.appeler('runPreCorrection', { copie_id: u.copieId, sans_ia: true }, prof.jeton)).ok);
    assert.ok((await E.appeler('validateCorrection', { copie_id: u.copieId }, prof.jeton)).ok);
  };
  const publierS3 = async () => (await E.appeler('publishFeedback', { session_id: s3 }, prof.jeton)).resultat;
  await test('publication : publier après qu\'un autre étudiant a commencé le même TD sur ce poste n\'ouvre pas le corrigé', async () => {
    eve = await commencer(s3, 'etu-07', posteP);
    await composerTd(eve, [{ c1: '3,6' }, null]);
    await rendreTd(eve);
    await corrigerEtValider(eve);
    // Fanny commence le même TD sur le même poste, avant la publication du retour d'Eve.
    const fanny = await commencer(s3, 'etu-08', posteP);
    assert.deepStrictEqual(await publierS3(), { publiees: 1, ignorees: 1, inchangees: 0 });
    assert.ok((await copie(eve.copieId)).retour, 'le retour d\'Eve est bien publié');
    assert.strictEqual((await E.lire(acces(posteP))).ok, false, 'pas d\'accès : Fanny compose sur ce poste');
    assert.strictEqual((await E.telecharger(PDF, posteP.jeton)).statut, 403);
    // Republier ne l'ouvre pas davantage.
    const pe = await prive(eve.copieId);
    await E.majChamps('devoir_copies_prive/' + eve.copieId, { correction: Object.assign({}, pe.correction, { retour_obsolete: true }) });
    assert.deepStrictEqual(await publierS3(), { publiees: 1, ignorees: 1, inchangees: 0 });
    assert.strictEqual((await E.telecharger(PDF, posteP.jeton)).statut, 403, 'republication : toujours refusé');
    // Fanny rend, est corrigée et publiée : plus aucune copie non publiée sur ce poste.
    await composerTd(fanny, [{ c1: '3,6' }, null]);
    await rendreTd(fanny);
    await corrigerEtValider(fanny);
    assert.deepStrictEqual(await publierS3(), { publiees: 1, ignorees: 0, inchangees: 1 });
    assert.strictEqual((await E.telecharger(PDF, posteP.jeton)).statut, 200, 'accès ouvert une fois toutes les copies du poste publiées');
  });

  await test('publication : reprendre un TD en cours sur un poste qui avait accès retire l\'accès', async () => {
    const gaby = await commencer(s3, 'etu-09');   // autre poste, TD en cours
    assert.ok((await E.appeler('releaseName', { copie_id: gaby.copieId }, prof.jeton)).ok);
    assert.strictEqual((await E.telecharger(PDF, posteP.jeton)).statut, 200, 'contrôle : le poste P a l\'accès');
    const reprise = await E.appeler('startTdCopy', { session_id: s3, etudiant_id: 'etu-09' }, posteP.jeton);
    assert.ok(reprise.ok, reprise.message);
    const c = await copie(gaby.copieId);
    assert.deepStrictEqual([c.uid, /^(connecte|en_cours)$/.test(c.statut)], [posteP.uid, true], 'TD en cours repris sur le poste P');
    assert.strictEqual((await E.lire(acces(posteP))).ok, false, 'accès retiré');
    assert.strictEqual((await E.telecharger(PDF, posteP.jeton)).statut, 403, 'corrigé refusé pendant la composition de Gaby');
  });

  await test('publication : une copie d\'une session archivée ne se reprend pas', async () => {
    assert.ok((await E.appeler('updateSession', { session_id: s3, action: 'fermer' }, prof.jeton)).ok);
    assert.ok((await E.appeler('releaseName', { copie_id: eve.copieId }, prof.jeton)).ok);
    assert.ok((await E.appeler('updateSession', { session_id: s3, action: 'archiver' }, prof.jeton)).ok);
    const nouveau = await E.connexionAnonyme();
    const r = await E.appeler('startTdCopy', { session_id: s3, etudiant_id: 'etu-07' }, nouveau.jeton);
    assert.deepStrictEqual([r.code, r.message], ['FAILED_PRECONDITION', 'Ce TD n\'est pas ouvert. Voyez avec votre enseignant.']);
    assert.strictEqual((await copie(eve.copieId)).uid, null, 'copie non rattachée');
    assert.strictEqual((await E.telecharger(PDF, nouveau.jeton)).statut, 403);
  });

  await test('publication : réservée à l\'enseignant et aux TD', async () => {
    assert.strictEqual((await E.appeler('publishFeedback', { session_id: sId }, alice.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('publishFeedback', { session_id: 'inconnue' }, prof.jeton)).code, 'NOT_FOUND');
    const evaluation = await ouvrirSession(prof, exercices.slice(0, 3));
    const r = await E.appeler('publishFeedback', { session_id: evaluation.sessionId }, prof.jeton);
    assert.deepStrictEqual([r.code, r.message], ['FAILED_PRECONDITION', 'La publication des retours n\'existe que pour les TD.']);
    await E.appeler('updateSession', { session_id: evaluation.sessionId, action: 'fermer' }, prof.jeton);
  });

  // « Mes corrections » pendant un TD (spec 2026-12-15 §4) : listTdFeedback.
  const MESSAGE_PENDANT_TD = 'Vos corrections se consultent pendant un TD en cours.';
  await test('mes corrections : pendant un TD, l\'étudiant ne voit que ses corrections publiées', async () => {
    assert.deepStrictEqual((await E.appeler('listTdFeedback', { ping: true }, alice.jeton)).resultat, { pong: true }, 'réveil');
    const TD4 = await clonerTd('td-fixture-mes');
    const s4 = await creerTd(prof, 'classe-demo', { titre: 'TD mes corrections', td_id: TD4 });
    // Alice compose un nouveau TD sur le poste où son retour est publié (accès au corrigé ouvert).
    const enCours = await commencer(s4, 'etu-01', alice);
    const r = await E.appeler('listTdFeedback', { copie_id: enCours.copieId }, enCours.jeton);
    assert.ok(r.ok, r.message);
    const lu = await copie(alice.copieId);
    // Toutes ses copies de TD au retour publié composées sur ce poste (même uid anonyme : une copie
    // d'un autre poste n'est jamais lue, audit 2026-12-31), jamais le TD en cours ; la plus
    // récemment publiée (celle d'Alice) d'abord.
    const publieesEtu01 = (await E.chercher('devoir_copies', 'etudiant_id', 'etu-01')).docs
      .filter((d) => d.type === 'td' && d.retour && d.uid === enCours.uid && d._id !== enCours.copieId).map((d) => d._id);
    assert.ok(publieesEtu01.includes(alice.copieId), 'contrôle : la copie publiée d\'Alice');
    assert.deepStrictEqual(r.resultat.corrections.map((x) => x.copie_id).sort(), publieesEtu01.sort(), 'ses seules copies publiées, pas le TD en cours');
    assert.strictEqual(r.resultat.corrections[0].copie_id, alice.copieId, 'la plus récemment publiée d\'abord');
    const x = r.resultat.corrections[0];
    assert.deepStrictEqual(Object.keys(x).sort(), ['copie_id', 'corrige_ici', 'erreurs', 'note', 'note_sur', 'parties', 'publie_a', 'seance', 'td_id', 'titre']);
    assert.deepStrictEqual([x.note, x.note_sur, x.td_id, x.parties, x.erreurs, x.titre, x.seance, x.corrige_ici, x.publie_a],
      [lu.retour.note, 20, TD, lu.retour.parties, lu.retour.erreurs, lu.td_contexte.titre, 'TD publication', true, lu.retour.publie_a.getTime()]);
    assert.ok(!/attendu|bareme|critere|confiance|gravite|extrait|justification|modification|axes/i.test(JSON.stringify(r.resultat)), 'rien du barème ni de l\'IA : ' + JSON.stringify(r.resultat));
    assert.strictEqual(typeof r.resultat.maintenant, 'number');
    // Nouveau poste (Bilal) : la copie publiée a été composée sur un autre poste (autre uid
    // anonyme) : elle n'est plus lue d'ici (filtre uid, audit 2026-12-31 — un camarade qui
    // choisirait le nom de Bilal sur un poste neuf ne doit pas lire ses corrections).
    const bilalS4 = await commencer(s4, 'etu-02');
    const rb = await E.appeler('listTdFeedback', { copie_id: bilalS4.copieId }, bilalS4.jeton);
    assert.ok(rb.ok, rb.message);
    assert.deepStrictEqual(rb.resultat.corrections, [], 'copie d\'un autre poste : jamais lue');
    // Même poste que la copie publiée (cas « Libérer le nom » puis reprise) : elle redevient lisible.
    const uidBilal = (await copie(bilal.copieId)).uid;
    await E.majChamps('devoir_copies/' + bilal.copieId, { uid: bilalS4.uid });
    const rb2 = await E.appeler('listTdFeedback', { copie_id: bilalS4.copieId }, bilalS4.jeton);
    assert.deepStrictEqual(rb2.resultat.corrections.map((c) => c.copie_id), [bilal.copieId], 'seulement la sienne');
    await E.majChamps('devoir_copies/' + bilal.copieId, { uid: uidBilal });
    // Copie rendue jamais publiée (Carla) : rien à relire.
    const carlaS4 = await commencer(s4, 'etu-04');
    assert.deepStrictEqual((await E.appeler('listTdFeedback', { copie_id: carlaS4.copieId }, carlaS4.jeton)).resultat.corrections, [], 'copie non publiée : jamais montrée');
    // Tout autre cas est refusé.
    const autre = await E.connexionAnonyme();
    assert.strictEqual((await E.appeler('listTdFeedback', { copie_id: enCours.copieId }, autre.jeton)).code, 'PERMISSION_DENIED', 'copie d\'un autre poste');
    assert.strictEqual((await E.appeler('listTdFeedback', { copie_id: carlaS4.copieId }, enCours.jeton)).code, 'PERMISSION_DENIED', 'copie d\'un autre étudiant');
    assert.strictEqual((await E.appeler('listTdFeedback', { copie_id: 'inconnue' }, enCours.jeton)).code, 'PERMISSION_DENIED', 'copie inexistante');
    assert.strictEqual((await E.appeler('listTdFeedback', {}, enCours.jeton)).code, 'INVALID_ARGUMENT', 'sans copie');
    const rendue = await E.appeler('listTdFeedback', { copie_id: alice.copieId }, alice.jeton);
    assert.deepStrictEqual([rendue.code, rendue.message], ['FAILED_PRECONDITION', MESSAGE_PENDANT_TD], 'copie déjà rendue');
    // Pendant une évaluation : jamais.
    const evaluation = await ouvrirSession(prof, exercices.slice(0, 3));
    const chloe = await entrer(evaluation.code, 'etu-03');
    const ev = await E.appeler('listTdFeedback', { copie_id: chloe.copieId }, chloe.jeton);
    assert.deepStrictEqual([ev.code, ev.message], ['FAILED_PRECONDITION', MESSAGE_PENDANT_TD], 'copie d\'évaluation');
    await E.appeler('updateSession', { session_id: evaluation.sessionId, action: 'fermer' }, prof.jeton);
    // Temps du TD écoulé : plus de lecture.
    await E.majChamps('devoir_copies/' + carlaS4.copieId, { fin: new Date(Date.now() - 60000) });
    assert.strictEqual((await E.appeler('listTdFeedback', { copie_id: carlaS4.copieId }, carlaS4.jeton)).code, 'FAILED_PRECONDITION', 'temps écoulé');
    await fermerEtArchiver(prof, s4);
  });
}

// ── Suivi : suppression d'une note, réinitialisation du suivi d'une classe ──────
// En dernier : la réinitialisation efface toutes les notes de la classe de démonstration.
async function suiteNotes(test, prof) {
  console.log('Suivi — supprimer une note, réinitialiser le suivi d\'une classe');
  async function noter(etu) {
    await composerTd(etu, [{ c1: '3,6', c2: 'nord', j3: 'Vue en plan.' }, { c4: '63,47' }]);
    await rendreTd(etu);
    assert.ok((await E.appeler('runPreCorrection', { copie_id: etu.copieId, sans_ia: true }, prof.jeton)).ok);
    for (const f of await fiches(etu.copieId)) {
      const criteres = f.finale.criteres.map((c) => ({ critere_id: c.critere_id, points_obtenus: c.points_max }));
      assert.ok((await E.appeler('saveCorrection', { attribution_id: f.attribution_id, criteres }, prof.jeton)).ok);
    }
    const v = await E.appeler('validateCorrection', { copie_id: etu.copieId }, prof.jeton);
    assert.ok(v.ok, v.message);
  }
  const TD_N = await clonerTd('td-fixture-notes');
  const sN = await creerTd(prof, 'classe-demo', { titre: 'TD notes', td_id: TD_N });

  await test('suivi : supprimer une note efface copie, correction, captures et accès ; le TD peut être refait', async () => {
    const u = await commencer(sN, 'etu-01');
    const att = await composerTd(u, [{ c1: '3,6' }, null]);
    assert.ok((await deposerCapture(u, att[0], 'image/png', image('image/png', 3000))).ok);
    await noter(u);
    await E.ecrire('devoir_td_acces/' + u.uid + '_' + TD_N, { uid: u.uid, td_id: TD_N, copie_id: u.copieId });
    assert.strictEqual((await prive(u.copieId)).correction.statut, 'validee', 'contrôle : note validée');
    assert.ok((await fiches(u.copieId)).length > 0, 'contrôle : fiches présentes');
    assert.strictEqual((await E.appeler('deleteGrade', { copie_id: u.copieId }, u.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('deleteGrade', { copie_id: 'inconnue' }, prof.jeton)).code, 'NOT_FOUND');
    const r = await E.appeler('deleteGrade', { copie_id: u.copieId }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual((await E.lire('devoir_copies/' + u.copieId)).ok, false, 'copie supprimée');
    assert.strictEqual((await E.lire('devoir_copies_prive/' + u.copieId)).ok, false, 'partie privée (note) supprimée');
    assert.deepStrictEqual(await fiches(u.copieId), [], 'fiches de correction supprimées');
    assert.strictEqual((await E.lire('devoir_td_acces/' + u.uid + '_' + TD_N)).ok, false, 'accès au corrigé supprimé');
    assert.deepStrictEqual(await E.listerFichiers('devoir_td/' + u.copieId + '/'), [], 'captures supprimées');
    const ev = (await evenements(u.copieId)).filter((e) => e.type === 'suppression_note');
    assert.deepStrictEqual([ev.length, ev[0] && ev[0].etudiant_id], [1, 'etu-01'], 'suppression journalisée');
    assert.strictEqual((await espace(u, 'etu-01')).tds.find((t) => t.session_id === sN).etat, 'a_faire', 'TD de nouveau à faire');
    const deux = await commencer(sN, 'etu-01', u);
    assert.deepStrictEqual((await copie(deux.copieId)).reponses, {}, 'copie neuve');
  });

  await test('suivi : une copie en cours ne se supprime pas', async () => {
    const u = await commencer(sN, 'etu-02');
    const r = await E.appeler('deleteGrade', { copie_id: u.copieId }, prof.jeton);
    assert.deepStrictEqual([r.code, r.message], ['FAILED_PRECONDITION', 'Cette copie est en cours de composition : attendez qu\'elle soit rendue.']);
    assert.ok((await E.lire('devoir_copies/' + u.copieId)).ok, 'copie gardée');
  });

  await test('suivi : supprimer un devoir entier efface la séance, son code et toutes ses copies', async () => {
    const TD_S = await clonerTd('td-fixture-suppr');
    const sS = await creerTd(prof, 'classe-demo', { titre: 'TD à supprimer', td_id: TD_S });
    const a = await commencer(sS, 'etu-05');
    await noter(a);
    const b = await commencer(sS, 'etu-06');
    const attB = await composerTd(b, [{ c1: '3,6' }, null]);
    assert.ok((await deposerCapture(b, attB[0], 'image/png', image('image/png', 3000))).ok);
    // Ouverte : refusée.
    let r = await E.appeler('deleteSession', { session_id: sS }, prof.jeton);
    assert.deepStrictEqual([r.code, r.message], ['FAILED_PRECONDITION', 'Ce devoir est encore ouvert : fermez-le avant de le supprimer.']);
    assert.strictEqual((await E.appeler('deleteSession', { session_id: sS }, a.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('deleteSession', { session_id: 'inconnue' }, prof.jeton)).code, 'NOT_FOUND');
    assert.ok((await E.appeler('updateSession', { session_id: sS, action: 'fermer' }, prof.jeton)).ok);
    r = await E.appeler('deleteSession', { session_id: sS }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual(r.resultat.copies_supprimees, 2);
    assert.strictEqual((await E.lire('devoir_sessions/' + sS)).ok, false, 'séance supprimée');
    for (const u of [a, b]) {
      assert.strictEqual((await E.lire('devoir_copies/' + u.copieId)).ok, false, 'copie supprimée');
      assert.strictEqual((await E.lire('devoir_copies_prive/' + u.copieId)).ok, false, 'partie privée supprimée');
    }
    assert.deepStrictEqual(await fiches(a.copieId), [], 'fiches supprimées');
    assert.deepStrictEqual(await E.listerFichiers('devoir_td/' + b.copieId + '/'), [], 'captures supprimées');
    assert.ok((await E.chercher('devoir_evenements', 'session_id', sS)).docs.some((e) => e.type === 'suppression_devoir'), 'suppression journalisée');
    // Le même TD peut de nouveau être ouvert pour la classe, et refait.
    const sS2 = await creerTd(prof, 'classe-demo', { titre: 'TD à supprimer (bis)', td_id: TD_S });
    await commencer(sS2, 'etu-05');
  });

  await test('suivi : réinitialiser une classe supprime ses seules notes validées', async () => {
    // Autre classe, avec une note validée : elle ne doit pas bouger.
    await E.ecrire('devoir_classes/classe-notes-b', { nom: 'Classe B', annee_scolaire: '2026-2027', code_td: 'BTSB', etudiants: [{ id: 'etu-b1', nom: 'Bob B.', actif: true }], created_at: new Date(), updated_at: new Date() });
    const sB = await creerTd(prof, 'classe-notes-b', { titre: 'TD notes B', td_id: TD_N });
    const bob = await commencer(sB, 'etu-b1');
    await noter(bob);
    // Classe de démonstration : une note validée de plus, et une copie rendue non corrigée.
    const v = await commencer(sN, 'etu-03');
    await noter(v);
    const nonCorrigee = await commencer(sN, 'etu-04');
    await rendreTd(nonCorrigee);
    const sessionsDemo = new Set((await E.chercher('devoir_sessions', 'classe_id', 'classe-demo')).docs.map((s) => s._id));
    const valideesDemo = async () => (await E.chercher('devoir_copies_prive', 'correction.statut', 'validee')).docs.filter((p) => sessionsDemo.has(p.session_id));
    const avant = (await valideesDemo()).length;
    assert.ok(avant >= 2, 'contrôle : notes validées dans la classe (' + avant + ')');
    assert.strictEqual((await E.appeler('resetClassGrades', { classe_id: 'classe-demo' }, bob.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('resetClassGrades', { classe_id: 'inconnue' }, prof.jeton)).code, 'NOT_FOUND');
    const r = await E.appeler('resetClassGrades', { classe_id: 'classe-demo' }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual([r.resultat.supprimees, r.resultat.refusees], [avant, 0]);
    assert.deepStrictEqual(await valideesDemo(), [], 'plus aucune note dans la classe');
    assert.strictEqual((await E.lire('devoir_copies/' + v.copieId)).ok, false, 'copie notée supprimée');
    assert.strictEqual((await prive(bob.copieId)).correction.statut, 'validee', 'note de l\'autre classe gardée');
    assert.strictEqual((await copie(nonCorrigee.copieId)).statut, 'rendue', 'copie non corrigée gardée');
  });
}

// Suppression d'un étudiant ou d'une classe entière avec toutes leurs données (décision de Dylan
// du 2026-12-10) : copies de tous les devoirs (évaluation, TD, entraînement), journal, historique
// des tirages, listes de noms ; une classe témoin ne doit pas bouger.
async function suiteSuppressionDonnees(test, prof, exercices) {
  console.log('Données des étudiants — supprimer un étudiant, supprimer une classe entière');
  const maintenant = new Date();
  await E.ecrire('devoir_classes/classe-purge', { nom: 'Classe à supprimer', annee_scolaire: '2026-2027', code_td: 'PURGE', etudiants: [
    { id: 'etu-p1', nom: 'Paul P.', actif: true }, { id: 'etu-p2', nom: 'Pia Q.', actif: true }], created_at: maintenant, updated_at: maintenant });
  await E.ecrire('devoir_classes/classe-garde', { nom: 'Classe gardée', annee_scolaire: '2026-2027', code_td: 'GARDE', etudiants: [
    { id: 'etu-g1', nom: 'Gina G.', actif: true }], created_at: maintenant, updated_at: maintenant });
  // Classe à supprimer : une évaluation, un TD, un entraînement.
  const ev = await ouvrirSession(prof, exercices, { titre: 'Évaluation à supprimer', classe_id: 'classe-purge' });
  const p1Eval = await entrer(ev.code, 'etu-p1');
  const p2Eval = await entrer(ev.code, 'etu-p2');
  for (const u of [p1Eval, p2Eval]) assert.strictEqual((await E.appeler('submitCopy', { copie_id: u.copieId }, u.jeton)).resultat.statut, 'rendue');
  const TD_P = await clonerTd('td-fixture-purge');
  const sTd = await creerTd(prof, 'classe-purge', { titre: 'TD à supprimer', td_id: TD_P });
  const p1Td = await commencer(sTd, 'etu-p1');
  const att = await composerTd(p1Td, [{ c1: '3,6' }, null]);
  assert.ok((await deposerCapture(p1Td, att[0], 'image/png', image('image/png', 3000))).ok);
  await rendreTd(p1Td);
  const ent = await creerEntrainement(prof, ['01'], { classe_id: 'classe-purge' });
  const t = await suivantEnt(p1Eval, ent.session_id, 'etu-p1');
  assert.ok(t.ok, t.message);
  await rendreEnt(p1Eval, t.resultat.copie_id);
  // L'entraînement part seul en pré-correction : attendre la fin, pour supprimer une copie au repos.
  assert.ok(await preCorrigee(t.resultat.copie_id), 'contrôle : exercice d\'entraînement pré-corrigé');
  assert.ok(await attendreQue(async () => (await E.chercher('devoir_file', 'copie_id', t.resultat.copie_id)).docs.length === 0), 'contrôle : plus dans la file');
  const copiesP1 =[p1Eval.copieId, p1Td.copieId, t.resultat.copie_id];
  // Classe témoin : un TD rendu.
  const TD_G = await clonerTd('td-fixture-garde');
  const sG = await creerTd(prof, 'classe-garde', { titre: 'TD gardé', td_id: TD_G });
  const g1 = await commencer(sG, 'etu-g1');
  await rendreTd(g1);
  const sessionsPurge = [ev.sessionId, sTd, ent.session_id];
  const absent = async (chemin, quoi) => assert.strictEqual((await E.lire(chemin)).ok, false, quoi + ' supprimé(e) : ' + chemin);

  await test('données : supprimer un étudiant est réservé à l\'enseignant, et refusé s\'il compose encore', async () => {
    assert.strictEqual((await E.appeler('deleteStudent', { classe_id: 'classe-purge', etudiant_id: 'etu-p1' }, p1Eval.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('deleteStudent', { classe_id: 'inconnue', etudiant_id: 'etu-p1' }, prof.jeton)).code, 'NOT_FOUND');
    assert.strictEqual((await E.appeler('deleteStudent', { classe_id: 'classe-purge', etudiant_id: 'etu-g1' }, prof.jeton)).code, 'NOT_FOUND');
    const p2Td = await commencer(sTd, 'etu-p2');
    const r = await E.appeler('deleteStudent', { classe_id: 'classe-purge', etudiant_id: 'etu-p2' }, prof.jeton);
    assert.strictEqual(r.code, 'FAILED_PRECONDITION');
    assert.ok((await E.lire('devoir_copies/' + p2Eval.copieId)).ok, 'rien n\'est effacé à moitié');
    assert.ok((await E.lire('devoir_copies/' + p2Td.copieId)).ok);
    await rendreTd(p2Td);
  });

  await test('données : supprimer un étudiant efface ses copies, son journal, son historique et son nom ; les autres restent', async () => {
    assert.ok((await E.lire('devoir_historique/etu-p1')).ok, 'contrôle : historique des tirages présent');
    assert.ok((await E.chercher('devoir_evenements', 'etudiant_id', 'etu-p1')).docs.length > 0, 'contrôle : journal présent');
    const r = await E.appeler('deleteStudent', { classe_id: 'classe-purge', etudiant_id: 'etu-p1' }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual(r.resultat.copies_supprimees, 3, 'évaluation, TD et entraînement');
    for (const id of copiesP1) {
      await absent('devoir_copies/' + id, 'copie');
      await absent('devoir_copies_prive/' + id, 'partie privée');
      assert.deepStrictEqual(await fiches(id), [], 'fiches de correction supprimées');
      assert.deepStrictEqual((await E.chercher('devoir_file', 'copie_id', id)).docs, [], 'plus de demande de pré-correction');
    }
    assert.deepStrictEqual(await E.listerFichiers('devoir_td/' + p1Td.copieId + '/'), [], 'captures supprimées');
    await absent('devoir_historique/etu-p1', 'historique');
    assert.deepStrictEqual((await E.chercher('devoir_evenements', 'etudiant_id', 'etu-p1')).docs, [], 'journal de l\'étudiant effacé');
    const classe = (await E.lire('devoir_classes/classe-purge')).donnees;
    assert.deepStrictEqual(classe.etudiants.map((s) => s.id), ['etu-p2'], 'nom retiré de la classe');
    for (const sid of sessionsPurge) {
      const s = (await E.lire('devoir_sessions/' + sid)).donnees;
      assert.ok(!(s.etudiants || []).some((x) => x.id === 'etu-p1'), 'nom retiré de la séance ' + sid);
      assert.ok((s.etudiants || []).some((x) => x.id === 'etu-p2'), 'l\'autre nom reste dans ' + sid);
    }
    assert.ok((await E.lire('devoir_copies/' + p2Eval.copieId)).ok, 'copie de l\'autre étudiant gardée');
    const trace = (await E.chercher('devoir_evenements', 'type', 'suppression_etudiant')).docs;
    assert.strictEqual(trace.length, 1, 'une trace de synthèse');
    assert.ok(!/Paul/.test(JSON.stringify(trace[0])), 'trace anonyme');
    assert.strictEqual((await E.appeler('deleteStudent', { classe_id: 'classe-purge', etudiant_id: 'etu-p1' }, prof.jeton)).code, 'NOT_FOUND', 'déjà supprimé');
  });

  await test('données : une classe ne se supprime pas tant qu\'un de ses devoirs est ouvert', async () => {
    assert.strictEqual((await E.appeler('deleteClass', { classe_id: 'classe-purge' }, p2Eval.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('deleteClass', { classe_id: 'inconnue' }, prof.jeton)).code, 'NOT_FOUND');
    const r = await E.appeler('deleteClass', { classe_id: 'classe-purge' }, prof.jeton);
    assert.strictEqual(r.code, 'FAILED_PRECONDITION');
    assert.ok(/« Évaluation à supprimer »/.test(r.message) && /« TD à supprimer »/.test(r.message), 'les devoirs ouverts sont nommés : ' + r.message);
    assert.ok((await E.lire('devoir_classes/classe-purge')).ok, 'classe gardée');
    for (const sid of sessionsPurge) assert.ok((await E.appeler('updateSession', { session_id: sid, action: 'fermer' }, prof.jeton)).ok, 'fermeture ' + sid);
  });

  await test('données : supprimer une classe efface ses devoirs, codes, copies, journal et historique ; l\'autre classe reste', async () => {
    const code = (await E.lire('devoir_sessions/' + ev.sessionId)).donnees.code;
    const r = await E.appeler('deleteClass', { classe_id: 'classe-purge' }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual([r.resultat.devoirs_supprimes, r.resultat.copies_supprimees], [3, 2], 'trois devoirs ; copies d\'évaluation et de TD de Pia');
    await absent('devoir_classes/classe-purge', 'classe');
    for (const sid of sessionsPurge) {
      await absent('devoir_sessions/' + sid, 'séance');
      assert.deepStrictEqual((await E.chercher('devoir_evenements', 'session_id', sid)).docs, [], 'journal de la séance effacé');
      assert.deepStrictEqual((await E.chercher('devoir_copies', 'session_id', sid)).docs, [], 'plus aucune copie');
      assert.deepStrictEqual((await E.chercher('devoir_copies_prive', 'session_id', sid)).docs, [], 'plus aucune partie privée');
    }
    if (code) await absent('devoir_codes/' + code, 'code');
    await absent('devoir_historique/etu-p2', 'historique');
    assert.deepStrictEqual((await E.chercher('devoir_evenements', 'etudiant_id', 'etu-p2')).docs, [], 'journal de l\'étudiant effacé');
    // Classe témoin intacte.
    assert.ok((await E.lire('devoir_classes/classe-garde')).ok, 'autre classe gardée');
    assert.strictEqual((await copie(g1.copieId)).statut, 'rendue', 'copie de l\'autre classe gardée');
    assert.ok((await E.lire('devoir_sessions/' + sG)).ok, 'devoir de l\'autre classe gardé');
    const trace = (await E.chercher('devoir_evenements', 'type', 'suppression_classe')).docs;
    assert.strictEqual(trace.length, 1, 'une trace de synthèse');
    assert.ok(/Classe à supprimer/.test(trace[0].detail) && !/Paul|Pia/.test(JSON.stringify(trace[0])), 'trace sans nom d\'étudiant : ' + trace[0].detail);
    assert.strictEqual((await E.appeler('deleteClass', { classe_id: 'classe-purge' }, prof.jeton)).code, 'NOT_FOUND', 'déjà supprimée');
  });
}

// Règles anti-triche par évaluation (js/devoir/devoirAntitriche.js) : sorties notées ou libres,
// collage permis, changement des règles pendant l'épreuve.
async function suiteRegles(test, prof, exercices) {
  console.log('Règles par devoir — sorties notées, libres, collage permis, changement en direct');
  const notees = await ouvrirSession(prof, exercices, { regles: { sorties: 'notees', delai_perte_focus_ms: 500, collage: 'permis', copie_enonce: 'bloquee' } });
  const ana = await entrer(notees.code, 'etu-01');

  await test('les règles sont posées sur la session, la copie et le résumé d\'entrée', async () => {
    const s = (await E.lire('devoir_sessions/' + notees.sessionId)).donnees;
    assert.deepStrictEqual(s.regles, { sorties: 'notees', delai_perte_focus_ms: 500, quota_remplacements: 2, collage: 'permis', copie_enonce: 'bloquee' });
    assert.deepStrictEqual((await copie(ana.copieId)).regles, s.regles);
    const u = await E.connexionAnonyme();
    const r = await E.appeler('joinSession', { code: notees.code }, u.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual(r.resultat.session.regles.sorties, 'notees');
  });

  await test('sorties notées : absence journalisée, ni remplacement, ni verrou, ni message', async () => {
    const r1 = await sortir(ana, 700);
    assert.strictEqual(r1.tolere, true);
    await sortir(ana, 700);
    await sortir(ana, 700);
    const c = await copie(ana.copieId);
    assert.strictEqual(c.statut === 'connecte' || c.statut === 'en_cours', true, 'copie toujours active : ' + c.statut);
    assert.strictEqual(c.changements_utilises || 0, 0);
    assert.strictEqual(actives(c).length, 3);
    assert.strictEqual(c.message, null);
    const tol = (await evenements(ana.copieId)).filter((e) => e.effet === 'tolere');
    assert.strictEqual(tol.length, 3);
    assert.ok(tol.every((e) => e.incident === false && e.duree_absence_ms >= 600));
  });

  await test('collage permis : rien n\'est compté', async () => {
    const r = await E.appeler('logEvent', { copie_id: ana.copieId, type: 'paste_blocked' }, ana.jeton);
    assert.strictEqual(r.resultat.ignore, true);
    assert.strictEqual((await copie(ana.copieId)).collages_bloques, 0);
  });

  const strict = await ouvrirSession(prof, exercices, { regles: { sorties: 'interdites', delai_perte_focus_ms: 500 } });
  const ben = await entrer(strict.code, 'etu-02');
  const cleo = await entrer(strict.code, 'etu-03');

  await test('passage en sorties libres pendant une absence : soldée sans incident, toutes les copies suivent', async () => {
    const att = (await copie(ben.copieId)).exercice_courant;
    assert.ok((await E.appeler('logEvent', { copie_id: ben.copieId, type: 'focus_perdu', source: 'blur', attribution_id: att }, ben.jeton)).ok);
    const m = await E.appeler('updateSession', { session_id: strict.sessionId, action: 'regles', regles: { sorties: 'libres', collage: 'permis' } }, prof.jeton);
    assert.ok(m.ok, m.message);
    assert.strictEqual(m.resultat.copies, 2);
    await E.attendre(700);
    const retour = await E.appeler('logEvent', { copie_id: ben.copieId, type: 'focus_revenu', source: 'blur', attribution_id: att, duree_client_ms: 700 }, ben.jeton);
    assert.strictEqual(retour.resultat.ignore, true);
    const c = await copie(ben.copieId);
    assert.deepStrictEqual([c.changements_utilises || 0, c.absence_depuis, c.regles.sorties], [0, null, 'libres']);
    assert.strictEqual((await copie(cleo.copieId)).regles.collage, 'permis');
    assert.strictEqual((await E.lire('devoir_sessions/' + strict.sessionId)).donnees.regles.sorties, 'libres');
    const depart = await E.appeler('logEvent', { copie_id: cleo.copieId, type: 'focus_perdu', source: 'blur' }, cleo.jeton);
    assert.strictEqual(depart.resultat.ignore, true);
    assert.strictEqual((await copie(cleo.copieId)).absence_depuis, null);
  });

  await test('retour aux sorties interdites : la sanction reprend', async () => {
    assert.ok((await E.appeler('updateSession', { session_id: strict.sessionId, action: 'regles', regles: { sorties: 'interdites', delai_perte_focus_ms: 500, quota_remplacements: 1 } }, prof.jeton)).ok);
    const r = await sortir(cleo, 700);
    assert.deepStrictEqual([r.incident, r.effet], [true, 'remplacement']);
  });

  await test('règles : enseignant seul, devoir ouvert seulement, valeurs ramenées', async () => {
    assert.strictEqual((await E.appeler('updateSession', { session_id: strict.sessionId, action: 'regles', regles: {} }, ben.jeton)).code, 'PERMISSION_DENIED');
    const r = await E.appeler('updateSession', { session_id: strict.sessionId, action: 'regles', regles: { sorties: 'nimporte', delai_perte_focus_ms: 1 } }, prof.jeton);
    assert.deepStrictEqual([r.resultat.regles.sorties, r.resultat.regles.delai_perte_focus_ms], ['interdites', 500]);
    assert.ok((await E.appeler('updateSession', { session_id: strict.sessionId, action: 'fermer' }, prof.jeton)).ok);
    assert.strictEqual((await E.appeler('updateSession', { session_id: strict.sessionId, action: 'regles', regles: {} }, prof.jeton)).code, 'FAILED_PRECONDITION');
  });

  await test('ancien appel sans « regles » : délai et quota repris, sorties interdites', async () => {
    const c = await E.appeler('createSession', { titre: 'Ancien', classe_id: 'classe-demo', exercice_ids: exercices.map((x) => x.id), delai_perte_focus_ms: 800, quota_remplacements: 1 }, prof.jeton);
    const s = (await E.lire('devoir_sessions/' + c.resultat.session_id)).donnees;
    assert.deepStrictEqual(s.regles, { sorties: 'interdites', delai_perte_focus_ms: 800, quota_remplacements: 1, collage: 'bloque', copie_enonce: 'bloquee' });
    assert.deepStrictEqual([s.delai_perte_focus_ms, s.quota_remplacements], [800, 1]);
    assert.ok((await E.appeler('updateSession', { session_id: c.resultat.session_id, action: 'supprimer' }, prof.jeton)).ok);
  });

  // ── Saisie en rafale et sortie du plein écran (2026-12-15) ──────────────────────
  await test('collage permis : une saisie en rafale n\'est pas comptée', async () => {
    const att = (await copie(ana.copieId)).exercice_courant;
    const r = await E.appeler('logEvent', { copie_id: ana.copieId, type: 'saisie_rafale', attribution_id: att, bloc: 'methode', caracteres: 300, duree_ms: 0 }, ana.jeton);
    assert.strictEqual(r.resultat.ignore, true);
    assert.strictEqual((await copie(ana.copieId)).saisies_rafale || 0, 0);
  });

  const surveille = await ouvrirSession(prof, exercices, { regles: { sorties: 'interdites', delai_perte_focus_ms: 500 } });
  const dora = await entrer(surveille.code, 'etu-04');
  const enzo = await entrer(surveille.code, 'etu-05');

  await test('saisie en rafale : journalisée et comptée, sans effet sur la copie', async () => {
    const c0 = await copie(dora.copieId);
    const att = c0.exercice_courant;
    const r = await E.appeler('logEvent', { copie_id: dora.copieId, type: 'saisie_rafale', attribution_id: att, bloc: 'methode', caracteres: 152, duree_ms: 1234 }, dora.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual(r.resultat.note, true);
    const c = await copie(dora.copieId);
    assert.strictEqual(c.saisies_rafale, 1);
    assert.deepStrictEqual([c.statut, c.changements_utilises || 0, actives(c).length], [c0.statut, 0, actives(c0).length], 'ni verrou, ni remplacement');
    const ev = (await evenements(dora.copieId)).filter((e) => e.type === 'saisie_rafale');
    assert.strictEqual(ev.length, 1);
    assert.deepStrictEqual([ev[0].attribution_id, ev[0].caracteres, ev[0].duree_saisie_ms, !!ev[0].incident], [att, 152, 1234, false]);
    assert.strictEqual(ev[0].detail, '152 caractères en 1,2 s, bloc « methode »');
  });

  await test('saisie en rafale : validation stricte (nombres, bloc, propriétaire)', async () => {
    const att = (await copie(dora.copieId)).exercice_courant;
    const base = { copie_id: dora.copieId, type: 'saisie_rafale', attribution_id: att, bloc: 'methode', caracteres: 150, duree_ms: 900 };
    for (const mauvais of [{ caracteres: '150' }, { caracteres: 0 }, { caracteres: 12.5 }, { caracteres: 20001 }, { duree_ms: -1 }, { duree_ms: 60001 }, { duree_ms: undefined }, { bloc: 'note' }, { bloc: 'x'.repeat(41) }]) {
      const r = await E.appeler('logEvent', Object.assign({}, base, mauvais), dora.jeton);
      assert.strictEqual(r.code, 'INVALID_ARGUMENT', JSON.stringify(mauvais) + ' : ' + r.code);
    }
    assert.strictEqual((await E.appeler('logEvent', base, enzo.jeton)).code, 'PERMISSION_DENIED', 'copie d\'un autre');
    assert.strictEqual((await copie(dora.copieId)).saisies_rafale, 1, 'aucun refus n\'est compté');
    // Sans bloc : accepté (ancien appel), journalisé sans nom de bloc.
    assert.ok((await E.appeler('logEvent', Object.assign({}, base, { bloc: undefined }), dora.jeton)).resultat.note);
    assert.strictEqual((await copie(dora.copieId)).saisies_rafale, 2);
  });

  await test('sortie du plein écran : même traitement qu\'une sortie de page, source « plein_ecran »', async () => {
    const breve = await sortir(enzo, 50, 'plein_ecran');
    assert.deepStrictEqual([breve.incident, breve.bref], [false, true]);
    const r = await sortir(enzo, 700, 'plein_ecran');
    assert.deepStrictEqual([r.incident, r.effet], [true, 'remplacement']);
    const ev = (await evenements(enzo.copieId)).filter((e) => e.type === 'plein_ecran');
    assert.strictEqual(ev.length, 2);
    assert.ok(ev.some((e) => e.incident && e.duree_absence_ms >= 500), JSON.stringify(ev));
    assert.strictEqual((await copie(enzo.copieId)).changements_utilises, 1);
  });

  await test('copie rendue : une saisie en rafale n\'est plus comptée', async () => {
    assert.ok((await E.appeler('submitCopy', { copie_id: dora.copieId }, dora.jeton)).ok);
    const r = await E.appeler('logEvent', { copie_id: dora.copieId, type: 'saisie_rafale', caracteres: 200, duree_ms: 0 }, dora.jeton);
    assert.strictEqual(r.resultat.note, false);
    assert.strictEqual((await copie(dora.copieId)).saisies_rafale, 2);
  });

  for (const id of [notees.sessionId, surveille.sessionId]) await E.appeler('updateSession', { session_id: id, action: 'fermer' }, prof.jeton);
}

// Bloc réponse unique et consignes de la pré-correction modifiables (2026-12-04).
async function suiteReponseUnique(test, prof, exercices, rediges, fausseIa) {
  console.log('Bloc réponse unique et consignes de la pré-correction');
  const mixte = rediges.filter((x) => x.type === 'mixte');
  const s = await ouvrirSession(prof, exercices.slice(0, 2).concat(mixte), { unique: true, exercices_par_etudiant: 3, quota_remplacements: 0 });
  const gael = await entrer(s.code, 'etu-07');
  const hugo = await entrer(s.code, 'etu-08');
  const ines = await entrer(s.code, 'etu-09');
  const REPONSE = 'On a $P=U\\cdot I$ avec U en V et I en A, donc $P=230\\times 5=1150\\,\\mathrm{W}$. Analyse : 1,15 kW, ordre de grandeur d\'un radiateur.';
  // Données surlignées dans l'énoncé (2026-12-16) : rangs des mots et passages réunis.
  const SURLIGNAGE = { indices: [4, 5, 9, 10], passages: ['230 V', '5 A'] };
  const IA_CONSIGNE_DONNEES = require('../functions/lib/ia.js').CONSIGNE_DONNEES;
  const IA_PROMPT_SYSTEME = require('../functions/lib/ia.js').PROMPT_SYSTEME;

  await test('nouvelle évaluation : un seul bloc « Votre réponse », barème papier 2/1/1/1 lu dans ce bloc', async () => {
    assert.strictEqual((await E.lire('devoir_sessions/' + s.sessionId)).donnees.format_reponse, 'unique');
    const c = await copie(gael.copieId);
    const p = await prive(gael.copieId);
    assert.strictEqual(c.attributions.length, 3);
    c.attributions.forEach((a) => {
      const pa = p.attributions[a.id];
      assert.deepStrictEqual(a.blocs[0], { id: 'reponse', label: 'Votre réponse', long: true });
      const calcul = pa.bareme.slice(0, 4);
      assert.deepStrictEqual(calcul.map((k) => k.id), ['methode', 'calcul', 'resultat', 'unite']);
      assert.ok(calcul.every((k) => k.nature === 'element' && k.attendu), 'critères lus dans le bloc, avec ce qui est attendu');
      // Barème papier (2026-12-18) : le choix des données ne compte plus hors dossier.
      assert.ok(!pa.bareme.some((k) => k.surlignage) && !a.surlignage_note, 'pas de critère « Choix des données » hors dossier');
      assert.deepStrictEqual([pa.bareme_papier, pa.plafond], [true, null]);
      assert.ok(!a.bareme && !a.corrige, 'barème et corrigé restent privés');
      if (pa.type === 'mixte') {
        assert.deepStrictEqual(a.blocs.map((b) => b.id), ['reponse', 'redaction']);
        assert.deepStrictEqual(calcul.map((k) => k.points), [2, 1, 1, 1]);
        assert.strictEqual(pa.bareme[4].id, 'conclusion');
        assert.strictEqual(pa.bareme.reduce((t, k) => t + k.points, 0), 6);
      } else {
        assert.strictEqual(a.blocs.length, 1);
        assert.deepStrictEqual(calcul.map((k) => k.points), [2, 1, 1, 1]);
        assert.strictEqual(pa.bareme.reduce((t, k) => t + k.points, 0), 5);
      }
    });
  });

  await test('la réponse unique (texte et équations « $…$ ») est pré-corrigée critère par critère', async () => {
    const c = await copie(gael.copieId);
    const ids = c.attributions.map((a) => a.id);
    for (const a of c.attributions) {
      const blocs = { reponse: REPONSE };
      if (a.blocs.some((b) => b.id === 'redaction')) blocs.redaction = 'Le disjoncteur convient.';
      // Surlignage de l'énoncé envoyé avec le brouillon (2026-12-16).
      assert.ok((await E.appeler('saveDraft', { copie_id: gael.copieId, attribution_id: a.id, blocs, surlignage: SURLIGNAGE }, gael.jeton)).ok);
    }
    assert.deepStrictEqual(Object.keys((await copie(gael.copieId)).surlignages).sort(), ids.slice().sort(), 'surlignages enregistrés dans la copie');
    assert.strictEqual((await E.appeler('submitCopy', { copie_id: gael.copieId }, gael.jeton)).resultat.statut, 'rendue');
    const r = await E.appeler('runPreCorrection', { copie_id: gael.copieId }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual(r.resultat.corrigees, 3);
    const req = fausseIa.journal.filter((x) => ids.some((id) => x.message.indexOf('"attribution_id": "' + id + '"') !== -1));
    assert.strictEqual(req.length, 3);
    req.forEach((x) => {
      assert.ok(!/"critere_id": "analyse"/.test(x.message) && /"critere_id": "unite"/.test(x.message) && /"nature": "element"/.test(x.message), 'plus d\'analyse critique au barème');
      assert.ok(x.message.indexOf(JSON.stringify(REPONSE).slice(1, 40)) !== -1, 'réponse unique transmise');
      assert.strictEqual(x.systeme, IA_PROMPT_SYSTEME, 'consignes d\'origine');
      assert.ok(/Critère « unite » \(unités\)/.test(x.systeme) && !/Critère « analyse »/.test(x.systeme));
      // Entrée de l'IA : passages surlignés à part, consigne « Choix des données » dans le message
      // (s'applique même avec des consignes de l'enseignant), prompt système mis en cache.
      // Barème papier (2026-12-18) : sans critère « Choix des données » hors dossier, aucun passage n'est transmis.
      assert.deepStrictEqual(x.passages, [], 'aucun passage surligné transmis à l\'IA');
      assert.ok(x.message.indexOf(IA_CONSIGNE_DONNEES) === -1 && !/"source": "passages_surlignes"/.test(x.message));
      assert.ok(Array.isArray(x.systemeBlocs) && x.systemeBlocs.length === 1 && x.systemeBlocs[0].type === 'text', 'système en blocs');
      assert.deepStrictEqual(x.systemeBlocs[0].cache_control, { type: 'ephemeral' }, 'prompt système mis en cache');
    });
    const f = await fiches(gael.copieId);
    f.forEach((x) => assert.strictEqual(x.finale.note, x.finale.note_max));
    f.forEach((x) => assert.ok(!x.ia.criteres.some((k) => k.critere_id === 'donnees'), 'pas de critère « Choix des données »'));
    assert.deepStrictEqual(f.map((x) => (x.ia.ecarts || []).filter((e) => /passages surlignés|rien n'est surligné/.test(e))), [[], [], []], 'aucun écart sur les données');
  });

  await test('surlignage : contrôlé par le serveur (format, taille), ignoré pour une question de cours, rendu au rechargement', async () => {
    const c = await copie(hugo.copieId);
    const att = c.attributions[0].id;
    const base = { copie_id: hugo.copieId, attribution_id: att, blocs: {} };
    const mauvais = [
      'U = 230 V', [1, 2], { indices: [1], passages: ['x'], note: 20 }, { indices: [-1], passages: [] }, { indices: [1.5], passages: [] },
      { indices: ['3'], passages: [] }, { indices: [1], passages: [3] }, { indices: [1], passages: ['x'.repeat(601)] },
      { indices: Array.from({ length: 3001 }, (_, i) => i), passages: [] }, { indices: [1], passages: Array.from({ length: 301 }, () => 'a') }
    ];
    for (const m of mauvais) {
      const r = await E.appeler('saveDraft', Object.assign({}, base, { surlignage: m }), hugo.jeton);
      assert.strictEqual(r.code, 'INVALID_ARGUMENT', JSON.stringify(m).slice(0, 60) + ' : ' + r.code);
    }
    assert.ok(!(await copie(hugo.copieId)).surlignages, 'rien d\'écrit après un refus');
    // Format valide : indices triés et dédoublonnés, passages nettoyés ; brouillon sans réponse accepté.
    const ok = await E.appeler('saveDraft', Object.assign({}, base, { surlignage: { indices: [9, 3, 3, 4], passages: ['  U = 230\u0007 V ', '', 'I = 5 A'] } }), hugo.jeton);
    assert.ok(ok.ok, ok.message);
    assert.strictEqual(ok.resultat.enregistre, false, 'aucune réponse changée');
    const s1 = (await copie(hugo.copieId)).surlignages[att];
    assert.deepStrictEqual([s1.indices, s1.passages], [[3, 4, 9], ['U = 230 V', 'I = 5 A']]);
    // Rendu (submitCopy) : surlignages invalides refusés sans rendre la copie.
    const r = await E.appeler('submitCopy', { copie_id: hugo.copieId, surlignages: { [att]: { indices: 'tous' } } }, hugo.jeton);
    assert.strictEqual(r.code, 'INVALID_ARGUMENT');
    assert.strictEqual((await E.appeler('submitCopy', { copie_id: hugo.copieId, surlignages: [SURLIGNAGE] }, hugo.jeton)).code, 'INVALID_ARGUMENT');
    assert.strictEqual((await copie(hugo.copieId)).statut !== 'rendue', true, 'copie toujours en cours');
  });

  await test('consignes : lues et modifiées par l\'enseignant seul, appliquées à la pré-correction suivante', async () => {
    assert.strictEqual((await E.appeler('correctionPrompts', { action: 'lire' }, hugo.jeton)).code, 'PERMISSION_DENIED');
    const l = await E.appeler('correctionPrompts', { action: 'lire' }, prof.jeton);
    assert.ok(l.ok, l.message);
    assert.deepStrictEqual([l.resultat.evaluation.modifie, l.resultat.td.modifie], [false, false]);
    assert.strictEqual(l.resultat.evaluation.texte, l.resultat.evaluation.origine);
    assert.ok(/^Tu es un assistant de pré-correction/.test(l.resultat.td.texte));
    assert.strictEqual((await E.appeler('correctionPrompts', { action: 'enregistrer', mode: 'evaluation', texte: 'trop court' }, prof.jeton)).code, 'INVALID_ARGUMENT');
    assert.strictEqual((await E.appeler('correctionPrompts', { action: 'enregistrer', mode: 'autre', texte: 'x'.repeat(300) }, prof.jeton)).code, 'INVALID_ARGUMENT');
    const perso = l.resultat.evaluation.texte + '\n20. Consigne ajoutée par l\'enseignant pour le test.';
    const e = await E.appeler('correctionPrompts', { action: 'enregistrer', mode: 'evaluation', texte: perso }, prof.jeton);
    assert.ok(e.ok, e.message);
    assert.deepStrictEqual([e.resultat.evaluation.modifie, e.resultat.evaluation.texte, e.resultat.td.modifie], [true, perso, false]);
    assert.ok(e.resultat.evaluation.modifie_le > 0);
    assert.deepStrictEqual([e.resultat.evaluation.perime, e.resultat.td.perime], [false, false], 'écrit sur le texte d\'origine actuel');
    // Texte enregistré avant une évolution du texte d'origine (ou sans version retenue) : signalé.
    const cfg = (await E.lire('devoir_config/consignes_correction')).donnees;
    assert.ok(cfg.evaluation.base_version, 'version du texte d\'origine retenue');
    await E.majChamps('devoir_config/consignes_correction', { 'evaluation.base_version': '2026-12-04.1' });
    assert.strictEqual((await E.appeler('correctionPrompts', { action: 'lire' }, prof.jeton)).resultat.evaluation.perime, true, 'texte d\'origine plus récent');
    await E.majChamps('devoir_config/consignes_correction', { 'evaluation.base_version': cfg.evaluation.base_version });
    assert.deepStrictEqual(e.resultat.historique.map((h) => [h.mode, h.origine]), [['evaluation', true]], 'le texte remplacé reste disponible');
    // Pré-correction suivante : les consignes modifiées sont envoyées, et leur version notée.
    const c = await copie(hugo.copieId);
    for (const a of c.attributions) await E.appeler('saveDraft', { copie_id: hugo.copieId, attribution_id: a.id, blocs: { reponse: REPONSE } }, hugo.jeton);
    await E.appeler('submitCopy', { copie_id: hugo.copieId }, hugo.jeton);
    assert.ok((await E.appeler('runPreCorrection', { copie_id: hugo.copieId }, prof.jeton)).ok);
    const req = fausseIa.journal.filter((x) => c.attributions.some((a) => x.message.indexOf('"attribution_id": "' + a.id + '"') !== -1));
    assert.strictEqual(req.length, 3);
    req.forEach((x) => assert.strictEqual(x.systeme, perso));
    (await fiches(hugo.copieId)).forEach((x) => assert.ok(/^enseignant-\d+$/.test(x.ia.version_prompt), x.ia.version_prompt));
  });

  await test('consignes : retour au texte d\'origine, l\'historique garde la version de l\'enseignant', async () => {
    const r = await E.appeler('correctionPrompts', { action: 'retablir', mode: 'evaluation' }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual(r.resultat.evaluation.modifie, false);
    assert.strictEqual(r.resultat.evaluation.texte, r.resultat.evaluation.origine);
    assert.deepStrictEqual(r.resultat.historique.map((h) => [h.mode, h.origine]), [['evaluation', false], ['evaluation', true]]);
    const c = await copie(ines.copieId);
    for (const a of c.attributions) await E.appeler('saveDraft', { copie_id: ines.copieId, attribution_id: a.id, blocs: { reponse: REPONSE } }, ines.jeton);
    // Surlignages joints au rendu (dernière saisie de la page, 2026-12-16) : enregistrés avec la copie.
    const joints = {};
    c.attributions.forEach((a) => { joints[a.id] = SURLIGNAGE; });
    assert.strictEqual((await E.appeler('submitCopy', { copie_id: ines.copieId, surlignages: joints }, ines.jeton)).resultat.statut, 'rendue');
    const sIn = (await copie(ines.copieId)).surlignages || {};
    c.attributions.forEach((a) => assert.deepStrictEqual(sIn[a.id] && sIn[a.id].passages, SURLIGNAGE.passages, 'surlignage joint au rendu'));
    assert.ok((await E.appeler('runPreCorrection', { copie_id: ines.copieId }, prof.jeton)).ok);
    const req = fausseIa.journal.filter((x) => c.attributions.some((a) => x.message.indexOf('"attribution_id": "' + a.id + '"') !== -1));
    req.forEach((x) => assert.ok(x.systeme === IA_PROMPT_SYSTEME && !/Consigne ajoutée par l'enseignant/.test(x.systeme), 'consignes d\'origine'));
    req.forEach((x) => assert.deepStrictEqual(x.passages, [], 'sans critère « Choix des données », aucun passage transmis à l\'IA'));
  });

  await E.appeler('updateSession', { session_id: s.sessionId, action: 'fermer' }, prof.jeton);
}

// ── File d'attente : pré-correction lancée par le serveur (functions/src/file.ts) ──────────
// Attend qu'une condition devienne vraie (les déclencheurs Firestore sont asynchrones).
async function attendreQue(fn, ms) {
  const fin = Date.now() + (ms || 30000);
  for (;;) {
    const v = await fn();
    if (v) return v;
    if (Date.now() > fin) return null;
    await E.attendre(400);
  }
}
async function preCorrigee(copieId) {
  return attendreQue(async () => {
    const p = await prive(copieId);
    return p && p.correction && p.correction.statut === 'pre_corrigee' && p.pre_correction && p.pre_correction.etat === 'faite' ? p : null;
  });
}
async function fileVide() {
  return attendreQue(async () => (await E.lister('devoir_file')).docs.length === 0);
}

async function suiteFile(test, prof, exercices, fausseIa) {
  console.log('File — pré-correction automatique quand toute la classe a rendu');
  const s = await ouvrirSession(prof, exercices, { pre_correction_auto: true, delai_perte_focus_ms: DELAI });
  const alice = await entrer(s.code, 'etu-01');
  const bilal = await entrer(s.code, 'etu-02');
  await E.appeler('joinSession', { ping: true });

  await test('file : tant qu\'un étudiant compose, rien ne part', async () => {
    assert.strictEqual((await E.lire('devoir_sessions/' + s.sessionId)).donnees.pre_correction_auto, true);
    await composerEtRendre(alice, [COMPLET, COMPLET, COMPLET]);
    await E.attendre(3000);
    assert.strictEqual((await fiches(alice.copieId)).length, 0);
    assert.strictEqual((await E.lister('devoir_file')).docs.length, 0);
  });
  await test('file : la dernière copie rendue lance la pré-correction de toute la classe, sans appel de l\'enseignant', async () => {
    await composerEtRendre(bilal, [COMPLET, null, null]);
    const pa = await preCorrigee(alice.copieId);
    const pb = await preCorrigee(bilal.copieId);
    assert.ok(pa && pb, 'les deux copies sont pré-corrigées');
    assert.strictEqual((await fiches(alice.copieId)).length, 3);
    assert.strictEqual((await fiches(bilal.copieId)).length, 3);
    assert.strictEqual(pa.correction.note_estimee, 20);
    assert.strictEqual(pb.correction.note_estimee, 6.5, '100 / 300 → 6,67 arrondi au demi-point');
    assert.strictEqual(pa.correction.note_finale, null, 'une note estimée n\'est pas une note finale');
    assert.ok(await fileVide(), 'la file est vide une fois le travail fait');
  });
  await test('file : seul l\'enseignant dépose des copies ; relancer ne rappelle pas le modèle', async () => {
    assert.strictEqual((await E.appeler('queuePreCorrection', { copie_ids: [alice.copieId] }, alice.jeton)).code, 'PERMISSION_DENIED');
    assert.strictEqual((await E.appeler('queuePreCorrection', { copie_ids: [] }, prof.jeton)).code, 'INVALID_ARGUMENT');
    const avant = fausseIa.journal.length;
    const r = await E.appeler('queuePreCorrection', { copie_ids: [alice.copieId, bilal.copieId] }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual(r.resultat.en_file, 2);
    assert.ok(await fileVide());
    assert.strictEqual(fausseIa.journal.length, avant, 'aucun nouvel appel pour des exercices déjà pré-corrigés');
    assert.strictEqual((await prive(alice.copieId)).correction.note_estimee, 20);
  });
  await test('file : une modification de l\'enseignant met la note estimée à jour', async () => {
    const f = await fiches(alice.copieId);
    // Barème papier : « Non » sur la formule (2 points sur 5).
    const r = await E.appeler('saveCorrection', { attribution_id: f[0]._id, criteres: [{ critere_id: 'methode', choix: 'invalide' }] }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual((await prive(alice.copieId)).correction.note_estimee, 17.5, '13 / 15 → 17,33 arrondi');
  });
  await test('file : « Relancer avec les consignes actuelles » (forcer) archive l\'ancienne proposition, une seule fois par version', async () => {
    const VERSION = require('../functions/lib/ia.js').VERSION_PROMPT;
    // Fiches de Bilal faites « avec d'anciennes consignes » : version du code effacée.
    for (const f of await fiches(bilal.copieId)) await E.majChamps('devoir_corrections/' + f._id, { 'ia.version_code': null });
    const avant = fausseIa.journal.length;
    const r = await E.appeler('queuePreCorrection', { copie_ids: [bilal.copieId], forcer: true }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual(r.resultat.en_file, 1);
    assert.ok(await fileVide());
    const appels = fausseIa.journal.length - avant;
    assert.ok(appels >= 1, 'les exercices rédigés repassent à l\'IA (une réponse vide ne coûte aucun appel)');
    const f = await fiches(bilal.copieId);
    assert.ok(f.every((x) => x.ia && x.ia.version_code === VERSION && Array.isArray(x.ia_precedentes) && x.ia_precedentes.length === 1 && typeof x.ia_precedentes[0].note === 'number'),
      'ancienne proposition gardée dans la fiche');
    const pb = await prive(bilal.copieId);
    assert.strictEqual(pb.correction.note_estimee_precedente, 6.5, 'la note estimée d\'avant reste lisible');
    assert.strictEqual(pb.correction.statut, 'pre_corrigee');
    // Même consignes : une nouvelle relance ne repaye rien.
    const r2 = await E.appeler('queuePreCorrection', { copie_ids: [bilal.copieId], forcer: true }, prof.jeton);
    assert.ok(r2.ok, r2.message);
    assert.ok(await fileVide());
    assert.strictEqual(fausseIa.journal.length, avant + appels, 'fiches déjà faites avec ces consignes : aucun appel');
    // Fiche modifiée à la main (Alice) : jamais refaite, même en forçant.
    const fa = (await fiches(alice.copieId)).find((x) => (x.modifications || []).length);
    const r3 = await E.appeler('queuePreCorrection', { copie_ids: [alice.copieId], forcer: true }, prof.jeton);
    assert.ok(r3.ok, r3.message);
    assert.ok(await fileVide());
    const fa2 = (await fiches(alice.copieId)).find((x) => x._id === fa._id);
    assert.deepStrictEqual(fa2.finale, fa.finale, 'le travail de l\'enseignant n\'est jamais écrasé');
  });
  await test('file : deux exécutions sur la même copie, une seule travaille', async () => {
    await E.majChamps('devoir_copies_prive/' + bilal.copieId, { pre_correction: { etat: 'en_cours', depuis: new Date() } });
    const r = await E.appeler('runPreCorrection', { copie_id: bilal.copieId, forcer: true }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual(r.resultat.deja_en_cours, true);
    await E.majChamps('devoir_copies_prive/' + bilal.copieId, { pre_correction: { etat: 'faite' } });
  });
  await E.appeler('updateSession', { session_id: s.sessionId, action: 'fermer' }, prof.jeton);

  await test('file : une séance sans pré-correction automatique attend le bouton', async () => {
    const s2 = await ouvrirSession(prof, exercices, {});
    const chloe = await entrer(s2.code, 'etu-03');
    await composerEtRendre(chloe, [COMPLET, COMPLET, COMPLET]);
    await E.appeler('updateSession', { session_id: s2.sessionId, action: 'fermer' }, prof.jeton);
    await E.attendre(3000);
    assert.strictEqual((await fiches(chloe.copieId)).length, 0);
    const r = await E.appeler('queuePreCorrection', { copie_ids: [chloe.copieId] }, prof.jeton);
    assert.strictEqual(r.resultat.en_file, 1);
    assert.ok(await preCorrigee(chloe.copieId), 'le bouton passe par la même file');
  });
  await test('file : une copie verrouillée fait attendre la classe ; la fermeture pré-corrige tout le monde', async () => {
    const s3 = await ouvrirSession(prof, exercices, { pre_correction_auto: true, delai_perte_focus_ms: DELAI, quota_remplacements: 0 });
    const dimitri = await entrer(s3.code, 'etu-04');
    const emma = await entrer(s3.code, 'etu-05');
    const att = (await copie(dimitri.copieId)).attributions[0].id;
    await E.appeler('saveDraft', { copie_id: dimitri.copieId, attribution_id: att, blocs: COMPLET }, dimitri.jeton);
    await sortir(dimitri, DELAI + 200);
    assert.strictEqual((await copie(dimitri.copieId)).statut, 'verrouillee');
    await composerEtRendre(emma, [COMPLET, COMPLET, COMPLET]);
    await E.attendre(3000);
    assert.strictEqual((await fiches(emma.copieId)).length, 0, 'la copie verrouillée peut encore être déverrouillée');
    await E.appeler('updateSession', { session_id: s3.sessionId, action: 'fermer' }, prof.jeton);
    assert.ok(await preCorrigee(emma.copieId));
    assert.ok(await preCorrigee(dimitri.copieId), 'copie verrouillée pré-corrigée à la fermeture');
    assert.strictEqual((await fiches(dimitri.copieId)).length, 3);
  });
  await test('file : temps écoulé, étudiant parti sans rendre — le passage du serveur fige et pré-corrige', async () => {
    const s4 = await ouvrirSession(prof, exercices, { pre_correction_auto: true });
    const farid = await entrer(s4.code, 'etu-06');
    const att = (await copie(farid.copieId)).attributions[0].id;
    await E.appeler('saveDraft', { copie_id: farid.copieId, attribution_id: att, blocs: COMPLET }, farid.jeton);
    await E.majChamps('devoir_copies/' + farid.copieId, { fin: new Date(Date.now() - 60000) });
    await E.majChamps('devoir_sessions/' + s4.sessionId, { fin_prevue: new Date(Date.now() - 60000) });
    await E.appeler('syncSession', { session_id: s4.sessionId }, prof.jeton);
    const p = await preCorrigee(farid.copieId);
    assert.ok(p, 'copie rendue au temps écoulé puis pré-corrigée');
    assert.strictEqual(p.correction.note_estimee, 6.5);
    await E.appeler('updateSession', { session_id: s4.sessionId, action: 'fermer' }, prof.jeton);
  });
}

// ── Pré-correction économique : traitement groupé (Message Batches), moitié prix (2026-12-19) ──
// Le balayage (balayerDevoirs, toutes les 5 min) ne tourne pas dans l'émulateur (planifié) : la
// suite appelle balayer() elle-même, depuis ce processus, contre les mêmes émulateurs et la même
// fausse IA (variables d'environnement de l'émulateur des fonctions reprises ici).
function balayeur() {
  process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || E.PROJET;
  process.env.FIRESTORE_EMULATOR_HOST = process.env.FIRESTORE_EMULATOR_HOST || E.HOTE + ':' + E.PORTS.firestore;
  process.env.FUNCTIONS_EMULATOR = 'true';
  process.env.DEVOIR_IA_URL_TEST = 'http://' + E.HOTE + ':' + E.PORTS.ia;
  process.env.ANTHROPIC_API_KEY = 'cle-factice-emulateur';
  // Pas de recherche du serveur de métadonnées Google (aucun identifiant n'est nécessaire ici).
  process.env.METADATA_SERVER_DETECTION = 'none';
  return require('../functions/lib/file.js');
}

async function suiteLot(test, prof, exercices, fausseIa) {
  console.log('Pré-correction économique — traitement groupé, moitié prix, relevé au balayage');
  const file = balayeur();
  const balayer = () => file.balayer();
  const s = await ouvrirSession(prof, exercices, { pre_correction_mode: 'economique', delai_perte_focus_ms: DELAI });
  const etus = {};
  for (const [cle, id] of [['alice', 'etu-01'], ['bilal', 'etu-02'], ['chloe', 'etu-03'], ['dimitri', 'etu-04'], ['emma', 'etu-05'],
    ['farid', 'etu-06'], ['gael', 'etu-07'], ['hugo', 'etu-08'], ['ines', 'etu-09'], ['jade', 'etu-10']]) etus[cle] = await entrer(s.code, id);
  const att = {};
  att.alice = await composerEtRendre(etus.alice, [COMPLET, COMPLET, COMPLET]);
  att.bilal = await composerEtRendre(etus.bilal, [{ methode: 'IA_LOT_ERREUR' }, { methode: 'IA_JSON_INVALIDE_UNE_FOIS' }, null]);
  att.chloe = await composerEtRendre(etus.chloe, [Object.assign({}, COMPLET, { calcul: 'IA_LOT_SANS_FIN' }), COMPLET, COMPLET]);
  att.dimitri = await composerEtRendre(etus.dimitri, [COMPLET, COMPLET, COMPLET]);
  att.emma = await composerEtRendre(etus.emma, [COMPLET, COMPLET, COMPLET]);
  att.farid = await composerEtRendre(etus.farid, [COMPLET, COMPLET, COMPLET]);
  att.gael = await composerEtRendre(etus.gael, [COMPLET, COMPLET, COMPLET]);
  att.hugo = await composerEtRendre(etus.hugo, [Object.assign({}, COMPLET, { calcul: 'IA_LOT_REFUSE' }), COMPLET, COMPLET]);
  att.ines = await composerEtRendre(etus.ines, [Object.assign({}, COMPLET, { calcul: 'IA_LOT_SANS_FIN' }), COMPLET, COMPLET]);
  att.jade = await composerEtRendre(etus.jade, [COMPLET, Object.assign({}, COMPLET, { calcul: 'IA_LOT_ERREUR' }), COMPLET]);
  const appels = (ids, lot) => fausseIa.journal.filter((r) => (lot ? !!r.lot : !r.lot) && ids.some((id) => r.message.indexOf('"attribution_id": "' + id + '"') !== -1));
  const lotsDe = async (copieId) => (await E.chercher('devoir_lots', 'copie_id', copieId)).docs;
  const cout = async () => (await E.lire('devoir_sessions/' + s.sessionId)).donnees.ia_cout || { appels: 0, cout_usd: 0 };
  const proche = (a, b) => Math.abs(a - b) < 1e-9;

  await test('lot : le mode se choisit à la création (rapide par défaut, économique, rien d\'autre)', async () => {
    assert.strictEqual((await E.lire('devoir_sessions/' + s.sessionId)).donnees.pre_correction_mode, 'economique');
    const r = await E.appeler('createSession', { titre: 'Rapide', classe_id: 'classe-demo', exercice_ids: exercices.map((x) => x.id) }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual((await E.lire('devoir_sessions/' + r.resultat.session_id)).donnees.pre_correction_mode, 'rapide');
    await E.appeler('updateSession', { session_id: r.resultat.session_id, action: 'supprimer' }, prof.jeton);
    const faux = await E.appeler('createSession', { titre: 'X', classe_id: 'classe-demo', exercice_ids: exercices.map((x) => x.id), pre_correction_mode: 'gratuit' }, prof.jeton);
    assert.strictEqual(faux.code, 'INVALID_ARGUMENT');
  });
  await test('lot : la copie part en un lot (une requête par exercice, mêmes paramètres qu\'un appel), « en_lot », aucune fiche encore', async () => {
    const r = await E.appeler('runPreCorrection', { copie_id: etus.alice.copieId }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.strictEqual(r.resultat.en_lot, 3);
    const p = await prive(etus.alice.copieId);
    assert.strictEqual(p.pre_correction.etat, 'en_lot');
    const lots = await lotsDe(etus.alice.copieId);
    assert.strictEqual(lots.length, 1);
    assert.deepStrictEqual([lots[0].etat, lots[0].session_id, lots[0].attributions.slice().sort()], ['en_cours', s.sessionId, att.alice.slice().sort()]);
    assert.ok(/^msgbatch_test_/.test(lots[0].batch_id) && p.pre_correction.lot_id === lots[0]._id);
    assert.strictEqual((await fiches(etus.alice.copieId)).length, 0);
    assert.ok(!p.correction || p.correction.statut !== 'pre_corrigee');
    const req = appels(att.alice, true);
    assert.strictEqual(req.length, 3);
    assert.strictEqual(appels(att.alice, false).length, 0, 'aucun appel immédiat');
    req.forEach((x) => {
      assert.deepStrictEqual([x.cle, x.modele, x.corps.max_tokens, x.corps.stream, x.corps.output_config.format.type], ['cle-factice-emulateur', 'claude-sonnet-5-5', 32000, undefined, 'json_schema']);
      assert.ok(/^Tu es un assistant de pré-correction/.test(x.systeme) && x.systemeBlocs[0].cache_control.type === 'ephemeral');
    });
    // Relancer ou remettre en file : rien n'est repayé tant que le lot n'est pas relevé.
    const avant = fausseIa.journal.length;
    const r2 = await E.appeler('runPreCorrection', { copie_id: etus.alice.copieId }, prof.jeton);
    assert.strictEqual(r2.resultat.deja_en_lot, true);
    const q = await E.appeler('queuePreCorrection', { copie_ids: [etus.alice.copieId] }, prof.jeton);
    assert.strictEqual(q.resultat.en_file, 0);
    assert.strictEqual(fausseIa.journal.length, avant);
    assert.strictEqual((await prive(etus.alice.copieId)).pre_correction.etat, 'en_lot');
  });
  await test('lot : le balayage relève le lot — mêmes fiches qu\'un appel immédiat, coût au demi-tarif, note estimée', async () => {
    const r = await balayer();
    assert.ok(r.lots >= 1, JSON.stringify(r));
    const f = await fiches(etus.alice.copieId);
    assert.strictEqual(f.length, 3);
    f.forEach((x) => {
      assert.deepStrictEqual([x.statut, x.source, x.compte_dans_note, x.prioritaire, x.bareme_papier], ['brouillon', 'ia', true, false, true]);
      assert.deepStrictEqual([x.ia.note_proposee, x.ia.note_max, x.ia.modele, x.ia.essais, x.finale.note], [5, 5, 'claude-sonnet-5-5', 1, 5]);
      assert.ok(x.ia.version_prompt && x.ia.version_code, 'versions enregistrées');
      assert.deepStrictEqual(Array.isArray(x.ia_precedentes) ? x.ia_precedentes : null, []);
      assert.deepStrictEqual([x.cout_ia.total.appels, x.cout_ia.appels[0].lot, x.cout_ia.appels[0].cout_usd], [1, true, 0.0006]);
    });
    const p = await prive(etus.alice.copieId);
    assert.deepStrictEqual([p.correction.statut, p.correction.note_estimee, p.pre_correction.etat, p.pre_correction.lot_id], ['pre_corrigee', 20, 'faite', null]);
    assert.strictEqual((await lotsDe(etus.alice.copieId)).length, 0, 'document du lot supprimé');
    const c = await cout();
    assert.strictEqual(c.appels, 3);
    assert.ok(proche(c.cout_usd, 0.0018), String(c.cout_usd));
  });
  await test('lot : requête en erreur ou sortie invalide → fiche refaite en appel immédiat ; réponse vide écrite tout de suite', async () => {
    const r = await E.appeler('runPreCorrection', { copie_id: etus.bilal.copieId }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual([r.resultat.en_lot, r.resultat.vides], [2, 1]);
    let f = await fiches(etus.bilal.copieId);
    assert.deepStrictEqual(f.map((x) => x._id), [att.bilal[2]], 'seule la réponse vide a sa fiche');
    assert.strictEqual(f[0].ia.modele, 'aucun (réponse vide)');
    await balayer();
    f = await fiches(etus.bilal.copieId);
    assert.strictEqual(f.length, 3);
    // Requête « errored » : rien de facturé par le lot, un appel immédiat.
    assert.deepStrictEqual([f[0].statut, f[0].source, f[0].cout_ia.total.appels, f[0].cout_ia.appels[0].lot], ['brouillon', 'ia', 1, undefined]);
    assert.deepStrictEqual([appels([att.bilal[0]], true).length, appels([att.bilal[0]], false).length], [1, 1]);
    // Sortie illisible : l'appel du lot est payé (demi-tarif) et gardé, puis un appel immédiat.
    assert.deepStrictEqual([f[1].statut, f[1].ia.essais], ['brouillon', 1]);
    assert.deepStrictEqual(f[1].cout_ia.appels.map((a) => [a.lot === true, a.cout_usd]), [[true, 0.0006], [false, 0.0012]]);
    assert.deepStrictEqual([appels([att.bilal[1]], true).length, appels([att.bilal[1]], false).length], [1, 1]);
    const p = await prive(etus.bilal.copieId);
    assert.deepStrictEqual([p.correction.statut, p.pre_correction.etat], ['pre_corrigee', 'faite']);
    const c = await cout();
    assert.strictEqual(c.appels, 6);
    assert.ok(proche(c.cout_usd, 0.0018 + 0.0012 + 0.0006 + 0.0012), String(c.cout_usd));
  });
  await test('lot : lot sans fin — laissé tant qu\'il a moins de 24 h, puis annulé et refait en appel immédiat', async () => {
    const r = await E.appeler('runPreCorrection', { copie_id: etus.chloe.copieId }, prof.jeton);
    assert.strictEqual(r.resultat.en_lot, 3);
    await balayer();
    const lots = await lotsDe(etus.chloe.copieId);
    assert.deepStrictEqual([lots.length, lots[0].etat], [1, 'en_cours'], 'lot rendu au balayage suivant');
    assert.strictEqual((await fiches(etus.chloe.copieId)).length, 0);
    assert.strictEqual((await prive(etus.chloe.copieId)).pre_correction.etat, 'en_lot');
    assert.ok((await E.majChamps('devoir_lots/' + lots[0]._id, { cree_a: new Date(Date.now() - 25 * 3600000) })).ok);
    await balayer();
    assert.ok(fausseIa.annulations.indexOf(lots[0].batch_id) !== -1, 'lot annulé');
    const f = await fiches(etus.chloe.copieId);
    assert.strictEqual(f.length, 3);
    f.forEach((x) => assert.deepStrictEqual([x.source, x.cout_ia.total.appels, x.cout_ia.appels[0].lot], ['ia', 1, undefined]));
    assert.strictEqual(appels(att.chloe, false).length, 3);
    const p = await prive(etus.chloe.copieId);
    assert.deepStrictEqual([p.correction.statut, p.pre_correction.etat], ['pre_corrigee', 'faite']);
    assert.strictEqual((await lotsDe(etus.chloe.copieId)).length, 0);
  });
  await test('lot : deux balayages en même temps — un seul relève le lot, rien n\'est écrit ni compté deux fois', async () => {
    const r = await E.appeler('runPreCorrection', { copie_id: etus.dimitri.copieId }, prof.jeton);
    assert.strictEqual(r.resultat.en_lot, 3);
    const avant = await cout();
    await Promise.all([balayer(), balayer()]);
    const f = await fiches(etus.dimitri.copieId);
    assert.strictEqual(f.length, 3);
    f.forEach((x) => assert.strictEqual(x.cout_ia.total.appels, 1));
    const apres = await cout();
    assert.strictEqual(apres.appels - avant.appels, 3);
    assert.strictEqual((await prive(etus.dimitri.copieId)).pre_correction.etat, 'faite');
  });
  await test('lot : « tout de suite » (immediat) passe outre le mode économique', async () => {
    const r = await E.appeler('runPreCorrection', { copie_id: etus.emma.copieId, immediat: true }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual([r.resultat.corrigees, r.resultat.en_lot], [3, undefined]);
    assert.deepStrictEqual([appels(att.emma, true).length, appels(att.emma, false).length], [0, 3]);
    assert.strictEqual((await lotsDe(etus.emma.copieId)).length, 0);
  });
  await test('lot : trois déclenchements simultanés — un seul lot soumis (« en_lot » lu dans la transaction de réservation)', async () => {
    const r = await Promise.all([1, 2, 3].map(() => E.appeler('runPreCorrection', { copie_id: etus.farid.copieId }, prof.jeton)));
    r.forEach((x) => assert.ok(x.ok, x.message));
    assert.strictEqual(r.filter((x) => x.resultat.en_lot === 3).length, 1, JSON.stringify(r.map((x) => x.resultat)));
    assert.strictEqual((await lotsDe(etus.farid.copieId)).length, 1);
    assert.strictEqual(appels(att.farid, true).length, 3, 'une requête de lot par exercice, une seule fois');
    await balayer();
    assert.deepStrictEqual([(await fiches(etus.farid.copieId)).length, (await prive(etus.farid.copieId)).pre_correction.etat], [3, 'faite']);
  });
  await test('lot : résultats sautés (copie pré-corrigée « tout de suite » entre-temps) — les appels payés du lot comptent quand même, une fois', async () => {
    const r = await E.appeler('runPreCorrection', { copie_id: etus.gael.copieId }, prof.jeton);
    assert.strictEqual(r.resultat.en_lot, 3);
    const tout = await E.appeler('runPreCorrection', { copie_id: etus.gael.copieId, immediat: true }, prof.jeton);
    assert.strictEqual(tout.resultat.corrigees, 3);
    const avant = await cout();
    await balayer();
    const apres = await cout();
    assert.strictEqual(apres.appels - avant.appels, 3, 'trois appels du lot payés');
    assert.ok(proche(apres.cout_usd - avant.cout_usd, 3 * 0.0006), String(apres.cout_usd - avant.cout_usd));
    const f = await fiches(etus.gael.copieId);
    f.forEach((x) => assert.deepStrictEqual([x.cout_ia.total.appels, x.cout_ia.appels[0].lot], [1, undefined], 'fiches immédiates intactes'));
    assert.strictEqual((await lotsDe(etus.gael.copieId)).length, 0);
    await balayer();
    assert.strictEqual((await cout()).appels, apres.appels, 'rien de compté deux fois');
  });
  await test('lot : envoi refusé → pré-correction immédiate, réservations du lot rendues au plafond du jour', async () => {
    const jour = 'devoir_tentatives/ia_' + new Date().toISOString().slice(0, 10);
    const avant = ((await E.lire(jour)).donnees || {}).appels || 0;
    const r = await E.appeler('runPreCorrection', { copie_id: etus.hugo.copieId }, prof.jeton);
    assert.ok(r.ok, r.message);
    assert.deepStrictEqual([r.resultat.corrigees, r.resultat.en_lot], [3, undefined]);
    assert.deepStrictEqual([appels(att.hugo, true).length, appels(att.hugo, false).length], [0, 3]);
    assert.strictEqual(((await E.lire(jour)).donnees || {}).appels - avant, 3, 'trois appels immédiats comptés, pas six');
    assert.strictEqual((await prive(etus.hugo.copieId)).pre_correction.etat, 'faite');
  });
  await test('lot : relevé interrompu (plafond du jour) après le comptage, puis repris — chaque appel payé compté une seule fois', async () => {
    const r = await E.appeler('runPreCorrection', { copie_id: etus.jade.copieId }, prof.jeton);
    assert.strictEqual(r.resultat.en_lot, 3);
    // Premier exercice validé à la main entre-temps : son résultat sera sauté (appel payé quand même).
    assert.ok((await E.ecrire('devoir_corrections/' + att.jade[0], {
      copie_id: etus.jade.copieId, session_id: s.sessionId, attribution_id: att.jade[0], rang: 1, statut: 'validee', compte_dans_note: false,
      source: 'enseignant', ia: null, modifications: [], finale: { criteres: [], note: 0, note_max: 0 }
    })).ok);
    const jour = 'devoir_tentatives/ia_' + new Date().toISOString().slice(0, 10);
    const compteur = ((await E.lire(jour)).donnees || {}).appels || 0;
    const avant = await cout();
    // Plafond atteint : le 2e exercice (requête en erreur) ne peut pas être refait, le relevé s'interrompt.
    assert.ok((await E.majChamps(jour, { appels: 300 })).ok);
    await balayer();
    const lot = (await lotsDe(etus.jade.copieId))[0];
    assert.ok(lot && lot.etat === 'en_cours', 'lot gardé pour une reprise');
    assert.deepStrictEqual(lot.comptes.slice().sort(), [att.jade[0], att.jade[2]].sort(), 'appels déjà portés à la séance');
    const milieu = await cout();
    assert.strictEqual(milieu.appels - avant.appels, 2);
    await E.majChamps(jour, { appels: compteur });
    await balayer();
    const apres = await cout();
    assert.strictEqual(apres.appels - avant.appels, 3, 'lot : 2 appels payés, un appel immédiat — rien de compté deux fois');
    assert.ok(proche(apres.cout_usd - avant.cout_usd, 2 * 0.0006 + 0.0012), String(apres.cout_usd - avant.cout_usd));
    assert.strictEqual((await lotsDe(etus.jade.copieId)).length, 0);
    assert.strictEqual((await prive(etus.jade.copieId)).pre_correction.etat, 'faite');
  });
  await test('lot : copie supprimée pendant que son lot tourne — le lot est annulé puis effacé', async () => {
    const r = await E.appeler('runPreCorrection', { copie_id: etus.ines.copieId }, prof.jeton);
    assert.strictEqual(r.resultat.en_lot, 3);
    const lot = (await lotsDe(etus.ines.copieId))[0];
    assert.ok((await E.supprimer('devoir_copies/' + etus.ines.copieId)).ok);
    await balayer();
    assert.ok(fausseIa.annulations.indexOf(lot.batch_id) !== -1, 'lot annulé');
    assert.strictEqual((await lotsDe(etus.ines.copieId)).length, 0);
  });
  await test('lot : une copie « en_lot » sans lot n\'y reste pas — le balayage la remet en file', async () => {
    await E.majChamps('devoir_copies_prive/' + etus.alice.copieId, { pre_correction: { etat: 'en_lot', lot_id: 'lot-disparu', maj_a: new Date(Date.now() - 3600000) } });
    await balayer();
    assert.ok(await preCorrigee(etus.alice.copieId), 'copie reprise et terminée');
  });
  await E.appeler('updateSession', { session_id: s.sessionId, action: 'fermer' }, prof.jeton);
}


// ── Entraînement en continu (docs/superpowers/specs/2026-12-08-entrainement-td-design.md) ──
const MESSAGE_ENT_FERME = 'Cet entraînement est fermé.';

async function creerEntrainement(prof, chapitres, options) {
  const c = await E.appeler('createSession', Object.assign({ type: 'entrainement', classe_id: 'classe-demo', chapitres }, options || {}), prof.jeton);
  assert.ok(c.ok, 'createSession entraînement : ' + c.message);
  const o = await E.appeler('updateSession', { session_id: c.resultat.session_id, action: 'ouvrir' }, prof.jeton);
  assert.ok(o.ok, 'ouverture : ' + o.message);
  return c.resultat;
}
async function suivantEnt(u, sessionId, etudiantId) {
  return E.appeler('nextTrainingExercise', { session_id: sessionId, etudiant_id: etudiantId }, u.jeton);
}
async function rendreEnt(u, copieId) {
  const c = await copie(copieId);
  const att = c.attributions[0].id;
  const b = await E.appeler('saveDraft', { copie_id: copieId, attribution_id: att, blocs: { reponse: 'P = U x I = 230 x 5 = 1150 W' } }, u.jeton);
  assert.ok(b.ok, b.message);
  const r = await E.appeler('submitCopy', { copie_id: copieId }, u.jeton);
  assert.strictEqual(r.resultat.statut, 'rendue');
}
async function exercicesFaits(sessionId, etudiantId) {
  const copies = (await E.chercher('devoir_copies', 'session_id', sessionId)).docs.filter((c) => c.etudiant_id === etudiantId);
  const ids = [];
  for (const c of copies) {
    const p = await prive(c._id);
    Object.keys(p.attributions || {}).forEach((k) => ids.push(p.attributions[k].exercice_id));
  }
  return ids;
}

async function suiteEntrainement(test, prof, exercices) {
  console.log('Entraînement — exercices enchaînés, sans minuteur, dans l\'espace TD');
  // Exercice « sur papier » et exercice trop difficile du chapitre 01 : jamais dans la liste.
  const base = (await E.lire('devoir_exercices/demo-loi-ohm')).donnees;
  await E.ecrire('devoir_exercices/ent-papier', Object.assign({}, base, { titre: 'Papier', enonce_modele: base.enonce_modele + ' Le diagramme est fourni sur papier.' }));
  await E.ecrire('devoir_exercices/ent-difficile', Object.assign({}, base, { titre: 'Difficile', difficulte: 4 }));
  let ent;
  const ids01 = exercices.map((x) => x.id).sort();

  await test('entraînement : seul l\'enseignant le crée ; une classe sans code des TD est refusée', async () => {
    const u = await E.connexionAnonyme();
    assert.strictEqual((await E.appeler('createSession', { type: 'entrainement', classe_id: 'classe-demo', chapitres: ['01'] }, u.jeton)).code, 'PERMISSION_DENIED');
    await E.ecrire('devoir_classes/classe-sans-code', { nom: 'Sans code', etudiants: [{ id: 'x1', nom: 'X', actif: true }] });
    const r = await E.appeler('createSession', { type: 'entrainement', classe_id: 'classe-sans-code', chapitres: ['01'] }, prof.jeton);
    assert.strictEqual(r.code, 'FAILED_PRECONDITION');
    const vide = await E.appeler('createSession', { type: 'entrainement', classe_id: 'classe-demo', chapitres: ['99'] }, prof.jeton);
    assert.strictEqual(vide.code, 'FAILED_PRECONDITION');
  });

  await test('entraînement : liste figée = chapitre choisi, difficulté 1 à 3, hors papier ; ouvert sans code ni minuteur', async () => {
    ent = await creerEntrainement(prof, ['01']);
    const s = (await E.lire('devoir_sessions/' + ent.session_id)).donnees;
    assert.strictEqual(s.type, 'entrainement');
    assert.deepStrictEqual(s.exercice_ids.slice().sort(), ids01);
    assert.strictEqual(ent.total, ids01.length);
    assert.strictEqual(s.code, null);
    assert.strictEqual(s.statut, 'ouverte');
    assert.strictEqual(s.pre_correction_auto, true);
    assert.strictEqual(s.format_reponse, 'unique');
    assert.strictEqual(s.titre, 'Entraînement — chapitre 01');
    assert.strictEqual(s.regles.sorties, 'libres', 'anti-triche désactivé par défaut');
    assert.strictEqual(s.regles.collage, 'permis');
  });

  await test('entraînement : il n\'apparaît ni dans les classes des évaluations ni par joinSession', async () => {
    const u = await E.connexionAnonyme();
    const classes = (await E.appeler('listOpenClasses', {}, u.jeton)).resultat.classes;
    const autres = (await E.chercher('devoir_sessions', 'statut', 'ouverte')).docs.filter((x) => x.type !== 'td' && x.type !== 'entrainement');
    if (!autres.some((x) => x.classe_id === 'classe-demo')) assert.ok(!classes.some((c) => c.id === 'classe-demo'));
  });

  let alice, copie1;
  await test('entraînement : l\'espace TD le liste avec l\'avancement', async () => {
    alice = await E.connexionAnonyme();
    const r = await espace(alice, 'etu-01');
    const ligne = (r.entrainements || []).find((x) => x.session_id === ent.session_id);
    assert.ok(ligne, 'entraînement listé');
    assert.deepStrictEqual([ligne.faits, ligne.total, ligne.en_cours, ligne.termine], [0, ids01.length, null, false]);
    assert.strictEqual(ligne.titre, 'Entraînement — chapitre 01');
  });

  await test('entraînement : le premier exercice est tiré dans la liste, une copie sans minuteur visible', async () => {
    const r = await suivantEnt(alice, ent.session_id, 'etu-01');
    assert.ok(r.ok, r.message);
    copie1 = r.resultat.copie_id;
    assert.strictEqual(copie1, ent.session_id + '_etu-01_1');
    assert.deepStrictEqual([r.resultat.rang, r.resultat.faits, r.resultat.total], [1, 0, ids01.length]);
    const c = await copie(copie1);
    assert.strictEqual(c.type, 'entrainement');
    assert.strictEqual(c.statut, 'connecte');
    assert.strictEqual(c.attributions.length, 1);
    assert.ok(c.attributions[0].blocs.some((b) => b.id === 'reponse'), 'bloc de réponse unique');
    assert.ok(new Date(c.fin).getTime() > Date.now() + 300 * 86400000, 'aucune limite de temps');
    const pe = (await prive(copie1)).attributions[c.attributions[0].id];
    const ex = pe.exercice_id;
    assert.ok(ids01.indexOf(ex) !== -1, 'exercice de la liste : ' + ex);
    // Barème papier (2026-12-18) : l'exercice d'entraînement est figé en 5 points, sans choix des données.
    assert.strictEqual(pe.bareme_papier, true);
    assert.strictEqual(pe.bareme.reduce((t, k) => t + k.points, 0), 5);
    assert.ok(!pe.bareme.some((k) => k.surlignage) && !c.attributions[0].surlignage_note);
    // Numéro fixe (2026-12-10) : position de l'exercice dans la liste figée, sur la copie et dans la réponse.
    const s = (await E.lire('devoir_sessions/' + ent.session_id)).donnees;
    assert.strictEqual(c.numero, s.exercice_ids.indexOf(ex) + 1);
    assert.strictEqual(r.resultat.numero, c.numero);
  });

  await test('entraînement : redemander sans rendre renvoie le même exercice', async () => {
    const r = await suivantEnt(alice, ent.session_id, 'etu-01');
    assert.strictEqual(r.resultat.copie_id, copie1);
    assert.strictEqual((await E.chercher('devoir_copies', 'session_id', ent.session_id)).docs.length, 1);
  });

  await test('entraînement : deux demandes simultanées ne créent qu\'une copie', async () => {
    const bilal = await E.connexionAnonyme();
    const [a, b] = await Promise.all([suivantEnt(bilal, ent.session_id, 'etu-02'), suivantEnt(bilal, ent.session_id, 'etu-02')]);
    assert.ok(a.ok && b.ok, (a.message || '') + (b.message || ''));
    assert.strictEqual(a.resultat.copie_id, b.resultat.copie_id);
    const siennes = (await E.chercher('devoir_copies', 'session_id', ent.session_id)).docs.filter((c) => c.etudiant_id === 'etu-02');
    assert.strictEqual(siennes.length, 1);
  });

  await test('entraînement : rendu, l\'exercice suivant est un autre ; l\'exercice fait entre dans l\'historique', async () => {
    await rendreEnt(Object.assign(alice, {}), copie1);
    const r = await suivantEnt(alice, ent.session_id, 'etu-01');
    assert.ok(r.ok, r.message);
    assert.strictEqual(r.resultat.copie_id, ent.session_id + '_etu-01_2');
    assert.strictEqual(r.resultat.faits, 1);
    const faits = await exercicesFaits(ent.session_id, 'etu-01');
    assert.strictEqual(new Set(faits).size, 2, 'deux exercices différents');
    const hist = (await E.lire('devoir_historique/etu-01')).donnees.exercice_ids;
    faits.forEach((id) => assert.ok(hist.indexOf(id) !== -1, 'historique : ' + id));
    const ligne = (await espace(alice, 'etu-01')).entrainements.find((x) => x.session_id === ent.session_id);
    assert.deepStrictEqual([ligne.faits, ligne.en_cours], [1, r.resultat.copie_id]);
  });

  await test('entraînement : la copie rendue part seule à la pré-correction', async () => {
    assert.ok(await attendreQue(async () => {
      const p = await prive(copie1);
      return p && p.pre_correction && ['en_file', 'en_cours', 'faite'].indexOf(p.pre_correction.etat) !== -1;
    }), 'copie déposée dans la file');
  });

  // ── Corrigé détaillé après le rendu (docs/superpowers/specs/2026-12-10-entrainement-corrige-design.md) ──
  const corrigeEnt = (u, d) => E.appeler('getTrainingCorrection', Object.assign({ session_id: ent.session_id, etudiant_id: 'etu-01' }, d || {}), u.jeton);
  await test('corrigé : exercice rendu → sa réponse et le corrigé de sa variante, sans note, barème ni points', async () => {
    const r = await corrigeEnt(alice, { copie_id: copie1 });
    assert.ok(r.ok, r.message);
    const c = await copie(copie1);
    const pa = (await prive(copie1)).attributions[c.attributions[0].id];
    assert.deepStrictEqual([r.resultat.copie_id, r.resultat.statut, r.resultat.numero], [copie1, 'rendue', c.numero]);
    assert.strictEqual(r.resultat.exercices.length, 1);
    const x = r.resultat.exercices[0];
    assert.strictEqual(x.enonce, c.attributions[0].enonce, 'énoncé de sa variante');
    assert.strictEqual(x.reponse.reponse, 'P = U x I = 230 x 5 = 1150 W', 'sa réponse');
    assert.deepStrictEqual(x.corrige.etapes, pa.corrige.etapes, 'étapes du corrigé de sa variante');
    assert.strictEqual(x.corrige.valeur_affichee, pa.corrige.valeur_affichee);
    assert.strictEqual(x.corrige.unite, pa.corrige.unite);
    // Barème papier (2026-12-18) : plus de critère « Choix des données » hors dossier, donc aucun avis à afficher.
    assert.strictEqual(x.choix_donnees, null, 'pas d\'avis sur le choix des données');
    const brut = JSON.stringify(r.resultat);
    ['"points', '"bareme', '"note', '"criteres', '"valeurs', '"donnees', '"erreurs', '"commentaire', '"correction', '"uid'].forEach((mot) => assert.ok(brut.indexOf(mot) === -1, 'le corrigé expose « ' + mot + ' »'));
  });

  await test('corrigé : refusé tant que l\'exercice n\'est pas rendu', async () => {
    const enCours = ent.session_id + '_etu-01_2';
    const r = await corrigeEnt(alice, { copie_id: enCours });
    assert.strictEqual(r.code, 'FAILED_PRECONDITION');
    assert.strictEqual(r.message, 'Le corrigé s\'affiche une fois l\'exercice rendu.');
  });

  await test('corrigé : la copie d\'un autre étudiant, d\'une autre séance ou un nom inconnu sont refusés', async () => {
    const autre = ent.session_id + '_etu-02_1';
    assert.strictEqual((await corrigeEnt(alice, { copie_id: autre })).code, 'NOT_FOUND', 'copie d\'un camarade');
    assert.strictEqual((await corrigeEnt(alice, { copie_id: copie1, etudiant_id: 'etu-02' })).code, 'NOT_FOUND', 'autre nom');
    assert.strictEqual((await corrigeEnt(alice, { copie_id: 'inexistante' })).code, 'NOT_FOUND');
    assert.strictEqual((await corrigeEnt(alice, { etudiant_id: 'etu-inconnu' })).code, 'NOT_FOUND');
    assert.strictEqual((await E.appeler('getTrainingCorrection', { session_id: 'td-ou-autre', etudiant_id: 'etu-01' }, alice.jeton)).code, 'NOT_FOUND');
    const sansJeton = await E.appeler('getTrainingCorrection', { session_id: ent.session_id, etudiant_id: 'etu-01', copie_id: copie1 });
    assert.ok(!sansJeton.ok, 'appel sans identité refusé');
  });

  await test('corrigé : « Mes corrigés » liste les exercices rendus (numéro, titre, date), depuis n\'importe quel poste', async () => {
    const autrePoste = await E.connexionAnonyme();
    const r = await corrigeEnt(autrePoste);
    assert.ok(r.ok, r.message);
    const c = await copie(copie1);
    assert.deepStrictEqual(r.resultat.rendus.map((x) => [x.copie_id, x.numero, x.titre]), [[copie1, c.numero, c.attributions[0].titre]]);
    assert.ok(r.resultat.rendus[0].rendue_a > 0, 'date du rendu');
    assert.ok((await corrigeEnt(autrePoste, { copie_id: copie1 })).ok, 'corrigé relu depuis un autre poste');
    const ligne = (await espace(alice, 'etu-01')).entrainements.find((x) => x.session_id === ent.session_id);
    assert.strictEqual(ligne.rendus, 1, 'l\'espace TD compte les exercices rendus');
  });

  await test('entraînement : autre poste, même nom — l\'exercice en cours suit, l\'ancien poste perd la main', async () => {
    const enCours = ent.session_id + '_etu-01_2';
    const autrePoste = await E.connexionAnonyme();
    const r = await suivantEnt(autrePoste, ent.session_id, 'etu-01');
    assert.ok(r.ok, r.message);
    assert.strictEqual(r.resultat.copie_id, enCours);
    assert.strictEqual((await copie(enCours)).uid, autrePoste.uid);
    const ev = (await evenements(enCours)).filter((x) => x.type === 'changement_poste');
    assert.strictEqual(ev.length, 1);
    const att = (await copie(enCours)).attributions[0].id;
    const refus = await E.appeler('saveDraft', { copie_id: enCours, attribution_id: att, blocs: { reponse: 'x' } }, alice.jeton);
    assert.strictEqual(refus.code, 'PERMISSION_DENIED');
    // Même poste qui redemande : aucun nouvel événement.
    await suivantEnt(autrePoste, ent.session_id, 'etu-01');
    assert.strictEqual((await evenements(enCours)).filter((x) => x.type === 'changement_poste').length, 1);
    alice = autrePoste;
  });

  await test('entraînement : un exercice désactivé après l\'ouverture n\'est plus jamais tiré', async () => {
    const faits = await exercicesFaits(ent.session_id, 'etu-01');
    const desactive = ids01.find((id) => faits.indexOf(id) === -1);
    await E.majChamps('devoir_exercices/' + desactive, { actif: false });
    try {
      let n = 0;
      for (;;) {
        const r = await suivantEnt(alice, ent.session_id, 'etu-01');
        assert.ok(r.ok, r.message);
        if (r.resultat.termine) {
          assert.deepStrictEqual([r.resultat.faits, r.resultat.total], [ids01.length - 1, ids01.length - 1]);
          break;
        }
        await rendreEnt(alice, r.resultat.copie_id);
        assert.ok(++n < 20, 'boucle bornée');
      }
      const tous = await exercicesFaits(ent.session_id, 'etu-01');
      assert.ok(tous.indexOf(desactive) === -1, 'jamais tiré');
      assert.strictEqual(new Set(tous).size, tous.length, 'chaque exercice une seule fois');
      const ligne = (await espace(alice, 'etu-01')).entrainements.find((x) => x.session_id === ent.session_id);
      assert.strictEqual(ligne.termine, true);
    } finally {
      await E.majChamps('devoir_exercices/' + desactive, { actif: true });
    }
  });

  await test('entraînement : un étudiant ajouté à la classe après l\'ouverture peut entrer', async () => {
    const classe = (await E.lire('devoir_classes/classe-demo')).donnees;
    const etudiants = classe.etudiants.concat([{ id: 'etu-nouveau', nom: 'Nouvel Arrivant', mode_dys: false, actif: true }]);
    await E.majChamps('devoir_classes/classe-demo', { etudiants });
    try {
      const u = await E.connexionAnonyme();
      const r = await suivantEnt(u, ent.session_id, 'etu-nouveau');
      assert.ok(r.ok, r.message);
      assert.strictEqual((await copie(r.resultat.copie_id)).nom, 'Nouvel Arrivant');
    } finally {
      await E.majChamps('devoir_classes/classe-demo', { etudiants: classe.etudiants });
    }
  });

  await test('entraînement : les règles se changent pendant l\'entraînement et s\'appliquent aux copies', async () => {
    const r = await E.appeler('updateSession', { session_id: ent.session_id, action: 'regles', regles: { sorties: 'notees', collage: 'bloque' } }, prof.jeton);
    assert.ok(r.ok, r.message);
    const c = await copie(ent.session_id + '_etu-02_1');
    assert.strictEqual(c.regles.sorties, 'notees');
    // Une copie créée ensuite reçoit les nouvelles règles.
    const u = await E.connexionAnonyme();
    const n = await suivantEnt(u, ent.session_id, 'etu-03');
    assert.strictEqual((await copie(n.resultat.copie_id)).regles.collage, 'bloque');
  });

  await test('entraînement : la fermeture rend l\'exercice en cours ; ensuite, plus d\'exercice suivant', async () => {
    const enCours = ent.session_id + '_etu-02_1';
    const bilal = await E.connexionAnonyme();
    const f = await E.appeler('updateSession', { session_id: ent.session_id, action: 'fermer' }, prof.jeton);
    assert.ok(f.ok, f.message);
    assert.strictEqual((await copie(enCours)).statut, 'rendue_auto');
    const r = await suivantEnt(bilal, ent.session_id, 'etu-02');
    assert.strictEqual(r.code, 'FAILED_PRECONDITION');
    assert.strictEqual(r.message, MESSAGE_ENT_FERME);
    // Fermé : reste listé (pour relire ses corrigés) chez qui y a rendu un exercice, disparaît chez les autres.
    const liste = (await espace(bilal, 'etu-02')).entrainements || [];
    const ferme = liste.find((x) => x.session_id === ent.session_id);
    assert.ok(ferme, 'un entraînement fermé reste listé pour l\'étudiant qui y a rendu un exercice');
    assert.deepStrictEqual([ferme.statut, ferme.rendus], ['terminee', 1]);
    const rc = await E.appeler('getTrainingCorrection', { session_id: ent.session_id, etudiant_id: 'etu-02', copie_id: enCours }, bilal.jeton);
    assert.ok(rc.ok, 'corrigé de l\'exercice rendu à la fermeture : ' + rc.message);
    assert.strictEqual(rc.resultat.statut, 'rendue_auto');
    const sansRendu = await E.connexionAnonyme();
    const autres = (await espace(sansRendu, 'etu-06')).entrainements || [];
    assert.ok(!autres.some((x) => x.session_id === ent.session_id), 'fermé et rien rendu : disparaît de la liste');
    const ro = await E.appeler('updateSession', { session_id: ent.session_id, action: 'rouvrir' }, prof.jeton);
    assert.ok(ro.ok, ro.message);
    const apres = await suivantEnt(bilal, ent.session_id, 'etu-02');
    assert.ok(apres.ok && apres.resultat.copie_id === ent.session_id + '_etu-02_2', 'rouvert : l\'étudiant reprend au suivant');
    await E.appeler('updateSession', { session_id: ent.session_id, action: 'fermer' }, prof.jeton);
  });

  // ── Revue finale et audit du 2026-12-08 ──
  let ent2;
  const etu4 = await E.connexionAnonyme();
  await test('entraînement : une note supprimée par l\'enseignant ne bloque pas l\'exercice suivant', async () => {
    ent2 = await creerEntrainement(prof, ['01']);
    const r1 = await suivantEnt(etu4, ent2.session_id, 'etu-04');
    await rendreEnt(etu4, r1.resultat.copie_id);
    const r2 = await suivantEnt(etu4, ent2.session_id, 'etu-04');
    await rendreEnt(etu4, r2.resultat.copie_id);
    const sup = await E.appeler('deleteGrade', { copie_id: r1.resultat.copie_id }, prof.jeton);
    assert.ok(sup.ok, sup.message);
    const r3 = await suivantEnt(etu4, ent2.session_id, 'etu-04');
    assert.ok(r3.ok, r3.message);
    assert.strictEqual(r3.resultat.copie_id, ent2.session_id + '_etu-04_3', 'rang suivant le plus haut, pas le nombre de copies');
  });

  await test('entraînement : une clé piège (constructor) dans un brouillon est refusée', async () => {
    const id = ent2.session_id + '_etu-04_3';
    const att = (await copie(id)).attributions[0].id;
    // « __proto__ » n'arrive pas jusqu'à la fonction : le décodage des appels l'écarte déjà.
    for (const cle of ['constructor', 'toString', 'valueOf']) {
      const blocs = JSON.parse('{"' + cle + '": "x"}');
      const r = await E.appeler('saveDraft', { copie_id: id, attribution_id: att, blocs }, etu4.jeton);
      assert.strictEqual(r.code, 'INVALID_ARGUMENT', cle);
    }
  });

  await test('entraînement : plafond IA propre à l\'entraînement — atteint, l\'exercice attend, les évaluations gardent le leur', async () => {
    const jour = new Date().toISOString().slice(0, 10);
    await E.ecrire('devoir_tentatives/ia_entrainement_' + jour, { appels: 100000 });
    try {
      const id = ent2.session_id + '_etu-04_3';
      await rendreEnt(etu4, id);
      assert.ok(await attendreQue(async () => {
        const p = await prive(id);
        return p && p.pre_correction && p.pre_correction.etat === 'en_pause';
      }), 'exercice d\'entraînement mis en pause');
      const general = await E.lire('devoir_tentatives/ia_' + jour);
      const avant = general.ok ? general.donnees.appels || 0 : 0;
      assert.ok(avant < 100000, 'le compteur général n\'est pas touché');
    } finally {
      await E.supprimer('devoir_tentatives/ia_entrainement_' + jour);
    }
  });

  // Audit du 2026-12-31 : un étudiant qui enchaîne les exercices ne consomme pas seul la part de
  // l'entraînement de toute la classe (40 pré-corrections par jour par défaut, commun.ts).
  const MESSAGE_PLAFOND_ETUDIANT = 'Vous avez déjà beaucoup travaillé aujourd\'hui, bravo ! ' +
    'La correction automatique de vos exercices reprendra demain : revenez à ce moment-là pour continuer l\'entraînement. ' +
    'En attendant, vous pouvez relire les corrigés de vos exercices rendus.';
  await test('entraînement : plafond par étudiant — l\'exercice en cours se reprend et attend sa correction, aucun nouvel exercice, les autres étudiants continuent', async () => {
    const jour = new Date().toISOString().slice(0, 10);
    const cle = 'devoir_tentatives/ia_ent_classe-demo_etu-07_' + jour;
    const etu7 = await E.connexionAnonyme();
    const r1 = await suivantEnt(etu7, ent2.session_id, 'etu-07');
    assert.ok(r1.ok, r1.message);
    await E.ecrire(cle, { appels: 100000 });
    try {
      const repris = await suivantEnt(etu7, ent2.session_id, 'etu-07');
      assert.ok(repris.ok, repris.message);
      assert.strictEqual(repris.resultat.copie_id, r1.resultat.copie_id, 'l\'exercice en cours se reprend');
      const general = await E.lire('devoir_tentatives/ia_entrainement_' + jour);
      const avant = general.ok ? general.donnees.appels || 0 : 0;
      await rendreEnt(etu7, r1.resultat.copie_id);
      assert.ok(await attendreQue(async () => {
        const p = await prive(r1.resultat.copie_id);
        return p && p.pre_correction && p.pre_correction.etat === 'en_pause';
      }), 'exercice rendu mis en pause (plafond de l\'étudiant)');
      const apres = await E.lire('devoir_tentatives/ia_entrainement_' + jour);
      assert.strictEqual(apres.ok ? apres.donnees.appels || 0 : 0, avant, 'la part de la classe n\'est pas consommée');
      const refus = await suivantEnt(etu7, ent2.session_id, 'etu-07');
      assert.deepStrictEqual([refus.code, refus.message], ['RESOURCE_EXHAUSTED', MESSAGE_PLAFOND_ETUDIANT]);
      assert.strictEqual((await E.chercher('devoir_copies', 'etudiant_id', 'etu-07')).docs.filter((d) => d.session_id === ent2.session_id).length, 1, 'aucun nouvel exercice créé');
      // Les corrigés restent lisibles.
      assert.ok((await E.appeler('getTrainingCorrection', { session_id: ent2.session_id, etudiant_id: 'etu-07' }, etu7.jeton)).ok);
    } finally {
      await E.supprimer(cle);
    }
    // Compteur retiré (lendemain) : l'entraînement reprend.
    const ensuite = await suivantEnt(etu7, ent2.session_id, 'etu-07');
    assert.ok(ensuite.ok, ensuite.message);
  });

  await test('entraînement : un nouvel exercice tiré sur un autre poste est journalisé (changement de poste)', async () => {
    const posteA = await E.connexionAnonyme();
    const r1 = await suivantEnt(posteA, ent2.session_id, 'etu-05');
    await rendreEnt(posteA, r1.resultat.copie_id);
    const posteB = await E.connexionAnonyme();
    const r2 = await suivantEnt(posteB, ent2.session_id, 'etu-05');
    assert.ok(r2.ok, r2.message);
    const ev = (await evenements(r2.resultat.copie_id)).filter((x) => x.type === 'changement_poste');
    assert.strictEqual(ev.length, 1, 'nouvel exercice sur un autre poste');
    assert.strictEqual(ev[0].etudiant_id, 'etu-05');
    await rendreEnt(posteB, r2.resultat.copie_id);
    const r3 = await suivantEnt(posteB, ent2.session_id, 'etu-05');
    assert.strictEqual((await evenements(r3.resultat.copie_id)).filter((x) => x.type === 'changement_poste').length, 0, 'même poste : rien');
  });
  await E.appeler('updateSession', { session_id: ent2.session_id, action: 'fermer' }, prof.jeton);

  await E.supprimer('devoir_exercices/ent-papier');
  await E.supprimer('devoir_exercices/ent-difficile');
}

// ── Rangs de l'entraînement (docs/rang/, functions/src/rang.ts) ─────────────────
// Interrupteur par classe (devoir_config/rangs, écrit ici directement : l'appelable vient plus
// tard), événement par copie notée, rejeu de l'état, branchements de la correction et des
// suppressions. La classe de démonstration est rallumée ici puis éteinte à la fin (C32) : les
// suites suivantes gardent leur comportement d'origine.
const Rang = require('../js/devoir/devoirRang.js');
const COLLECTIONS_RANG = ['devoir_rang', 'devoir_rang_evenements', 'devoir_rang_saisons', 'devoir_rang_cases'];

function arrondi1(x) { return Math.round(x * 10) / 10; }
async function lireDoc(chemin) { const r = await E.lire(chemin); return r.ok ? r.donnees : null; }
async function evenementRang(copieId) { return lireDoc('devoir_rang_evenements/' + copieId); }
async function etatRang(classeId, etudiantId) { return lireDoc('devoir_rang/' + classeId + '_' + etudiantId); }
function interrupteur(classes, pauses) {
  return E.ecrire('devoir_config/rangs', { classes, pauses: pauses || {} });
}
function saisonDeTest(id, classeId, chapitre) {
  const debut = new Date(Date.now() - 3600000);
  return E.ecrire('devoir_rang_saisons/' + id, {
    classe_id: classeId, chapitre, etat: 'ouverte', periodes: [{ debut, fin: null }],
    reglages: Rang.REGLAGES_DEFAUT, ouverte_a: debut, fermee_a: null, bilan: null
  });
}
// Exercice d'entraînement tiré, rendu, puis noté par la pré-correction automatique (file).
async function exerciceNote(u, sessionId, etudiantId) {
  const r = await suivantEnt(u, sessionId, etudiantId);
  assert.ok(r.ok, r.message);
  await rendreEnt(u, r.resultat.copie_id);
  assert.ok(await preCorrigee(r.resultat.copie_id), 'contrôle : exercice pré-corrigé');
  return r.resultat.copie_id;
}

async function suiteRang(test, prof, exercices, fausseIa) {
  console.log('Rangs — interrupteur par classe, événements, rejeu, branchements');
  let ent, copie8;

  await test('rang : classe éteinte (suites précédentes) → aucune donnée de rang écrite', async () => {
    // Les suites précédentes ont noté des exercices d'entraînement de la classe : rien n'est créé (D1).
    for (const col of COLLECTIONS_RANG) assert.deepStrictEqual((await E.lister(col)).docs, [], col + ' vide');
  });

  // Chapitre propre à cette suite (09, niveau 2) : une copie d'une suite précédente encore dans la
  // file (chapitre 01) ne touche pas les cases observées ici.
  const base = (await E.lire('devoir_exercices/demo-loi-ohm')).donnees;
  const EX_RANG = ['rang-ex-1', 'rang-ex-2', 'rang-ex-3'];
  // try/finally : quoi qu'il arrive, la classe de démonstration est éteinte à la fin (C32) et les
  // données de rang de la suite sont effacées (les collections étaient vides au départ, test 1).
  try {
    for (const id of EX_RANG) {
      await E.ecrire('devoir_exercices/' + id, Object.assign({}, base, { titre: 'Rangs ' + id, chapitre: '09', difficulte: 2 }));
    }
    await interrupteur({ 'classe-demo': { actif: true, maj_a: new Date() } });
    await saisonDeTest('saison-test-demo', 'classe-demo', '09');
    ent = await creerEntrainement(prof, ['09']);

    await test('rang : note estimée → événement + état rejoué', async () => {
      const u = await E.connexionAnonyme();
      copie8 = await exerciceNote(u, ent.session_id, 'etu-08');
      const evt = await attendreQue(() => evenementRang(copie8));
      assert.ok(evt, 'événement créé par la note estimée');
      const p = await prive(copie8);
      const c = await copie(copie8);
      const s = p.correction.note_estimee / 20;
      assert.strictEqual(evt.s, s);
      assert.deepStrictEqual(
        [evt.classe_id, evt.etudiant_id, evt.session_id, evt.copie_id, evt.source, evt.vide, evt.annule, evt.promo],
        ['classe-demo', 'etu-08', ent.session_id, copie8, 'estimee', false, false, null]);
      assert.strictEqual(evt.exercice_id, p.attributions[c.attributions[0].id].exercice_id);
      assert.deepStrictEqual([evt.chapitre, evt.difficulte, evt.case_id], ['09', 2, 'ch09_2']);
      assert.strictEqual(evt.b_au_moment, Rang.bInitial(2), 'case neuve : b initial du niveau');
      assert.strictEqual(new Date(evt.rendue_a).getTime(), new Date(c.rendue_a).getTime());
      // Case : b ← b − Kb(0)·(S − E), E avec θ de départ (1000).
      const cas = await lireDoc('devoir_rang_cases/ch09_2');
      assert.strictEqual(cas.n, 1);
      assert.strictEqual(cas.b, arrondi1(1000 - Rang.kCase(0) * (s - Rang.attendu(1000, 1000))));
      const etat = await attendreQue(async () => { const e = await etatRang('classe-demo', 'etu-08'); return e && e.theta && e.theta.n === 1 ? e : null; });
      assert.ok(etat, 'état rejoué');
      assert.deepStrictEqual([etat.classe_id, etat.etudiant_id], ['classe-demo', 'etu-08']);
      assert.ok(etat.maj_a, 'maj_a');
      assert.strictEqual(etat.theta.chapitres.ch09.n, 1);
      assert.strictEqual(etat.saison.saison_id, 'saison-test-demo');
      assert.strictEqual(etat.saison.exercices_comptes, 1);
      assert.strictEqual(etat.derniers_gains.length, 1);
      assert.strictEqual(etat.derniers_gains[0].copie_id, copie8);
    });

    await test('rang : note re-sauvée et validée : un seul événement, b de la case mis à jour une seule fois', async () => {
      const casAvant = await lireDoc('devoir_rang_cases/ch09_2');
      const evtAvant = await evenementRang(copie8);
      const f = (await fiches(copie8))[0];
      const k = f.finale.criteres.find((x) => x.points_max > 0);
      // Re-sauvée : un critère à 0 → nouvelle note estimée.
      let r = await E.appeler('saveCorrection', { attribution_id: f._id, criteres: [{ critere_id: k.critere_id, choix: k.echelle === 'paliers' ? 'zero' : 'invalide' }] }, prof.jeton);
      assert.ok(r.ok, r.message);
      const estimee = (await prive(copie8)).correction.note_estimee;
      assert.ok(estimee < 20, 'contrôle : note baissée (' + estimee + ')');
      let evt = await evenementRang(copie8);
      assert.deepStrictEqual([evt.s, evt.source], [estimee / 20, 'estimee']);
      // Validée : la note finale remplace l'estimée.
      r = await E.appeler('validateCorrection', { copie_id: copie8 }, prof.jeton);
      assert.ok(r.ok, r.message);
      evt = await evenementRang(copie8);
      assert.deepStrictEqual([evt.s, evt.source], [r.resultat.note_finale / 20, 'finale']);
      // Dévalidée par une nouvelle modification : retour à l'estimée (le critère est rendu).
      r = await E.appeler('saveCorrection', { attribution_id: f._id, criteres: [{ critere_id: k.critere_id, choix: k.echelle === 'paliers' ? 'tout' : 'valide' }] }, prof.jeton);
      assert.ok(r.ok, r.message);
      const p = await prive(copie8);
      assert.deepStrictEqual([p.correction.statut, p.correction.note_finale], ['pre_corrigee', null]);
      evt = await evenementRang(copie8);
      const s = p.correction.note_estimee / 20;
      assert.deepStrictEqual([evt.s, evt.source], [s, 'estimee']);
      assert.strictEqual((await E.chercher('devoir_rang_evenements', 'copie_id', copie8)).docs.length, 1, 'un seul événement');
      assert.strictEqual(evt.b_au_moment, evtAvant.b_au_moment, 'b_au_moment figé à la création');
      const cas = await lireDoc('devoir_rang_cases/ch09_2');
      assert.deepStrictEqual([cas.b, cas.n], [casAvant.b, casAvant.n], 'case mise à jour une seule fois');
      const etat = await etatRang('classe-demo', 'etu-08');
      assert.strictEqual(etat.theta.n, 1);
      assert.strictEqual(etat.derniers_gains.length, 1, 'un seul gain');
      assert.strictEqual(etat.derniers_gains[0].message, Rang.messageDe(s), 'gain recalculé sur la dernière note');
      assert.strictEqual(etat.saison.exercices_comptes, 1);
    });

    await test('rang : config corrompue → validateCorrection réussit quand même', async () => {
      // Vraie panne (C11) : une case illisible fait lever l'écriture de l'événement.
      const saine = await lireDoc('devoir_rang_cases/ch09_2');
      await E.ecrire('devoir_rang_cases/ch09_2', Object.assign({}, saine, { b: 'abc' }));
      const u = await E.connexionAnonyme();
      const id = await exerciceNote(u, ent.session_id, 'etu-09');
      assert.strictEqual(await evenementRang(id), null, 'pré-correction faite, aucun événement');
      let v = await E.appeler('validateCorrection', { copie_id: id }, prof.jeton);
      assert.ok(v.ok, v.message);
      assert.strictEqual(typeof v.resultat.note_finale, 'number');
      const p = await prive(id);
      assert.deepStrictEqual([p.correction.statut, p.correction.note_finale], ['validee', v.resultat.note_finale], 'note finale écrite');
      assert.strictEqual(await evenementRang(id), null, 'toujours aucun événement');
      // Case réparée : un nouvel appel crée l'événement.
      await E.ecrire('devoir_rang_cases/ch09_2', saine);
      v = await E.appeler('validateCorrection', { copie_id: id }, prof.jeton);
      assert.ok(v.ok, v.message);
      const evt = await evenementRang(id);
      assert.ok(evt, 'événement créé après réparation');
      assert.deepStrictEqual([evt.source, evt.s, evt.b_au_moment], ['finale', v.resultat.note_finale / 20, saine.b]);
      assert.strictEqual((await lireDoc('devoir_rang_cases/ch09_2')).n, saine.n + 1);
    });

    await test('rang : deleteGrade → événement retiré, état rejoué', async () => {
      const cas = await lireDoc('devoir_rang_cases/ch09_2');
      const r = await E.appeler('deleteGrade', { copie_id: copie8 }, prof.jeton);
      assert.ok(r.ok, r.message);
      assert.strictEqual(await evenementRang(copie8), null, 'événement retiré');
      const etat = await etatRang('classe-demo', 'etu-08');
      assert.deepStrictEqual([etat.theta.n, etat.derniers_gains.length, etat.saison.exercices_comptes, etat.saison.ps], [0, 0, 0, 0], 'état rejoué sans la copie');
      assert.ok(etat.effets_par_copie[copie8] === undefined, 'plus d\'effet pour la copie');
      assert.deepStrictEqual(await lireDoc('devoir_rang_cases/ch09_2'), cas, 'la case garde ses passages');
    });

    await test('rang : copie d\'évaluation ou de TD → aucun événement', async () => {
      const s = await ouvrirSession(prof, exercices, { titre: 'Évaluation (rangs)' });
      const u = await entrer(s.code, 'etu-10');
      await composerEtRendre(u, [COMPLET, COMPLET, COMPLET]);
      const pc = await E.appeler('runPreCorrection', { copie_id: u.copieId }, prof.jeton);
      assert.ok(pc.ok, pc.message);
      assert.strictEqual(typeof (await prive(u.copieId)).correction.note_estimee, 'number', 'contrôle : note estimée');
      const v = await E.appeler('validateCorrection', { copie_id: u.copieId }, prof.jeton);
      assert.ok(v.ok, v.message);
      assert.strictEqual(await evenementRang(u.copieId), null, 'évaluation : aucun événement');
      assert.ok((await E.appeler('updateSession', { session_id: s.sessionId, action: 'fermer' }, prof.jeton)).ok);
      // TD déjà validé par les suites précédentes : nouvelle validation, toujours aucun événement.
      let td = null;
      for (const c of (await E.chercher('devoir_copies', 'type', 'td')).docs) {
        const p = await prive(c._id);
        if (p && p.correction && p.correction.statut === 'validee') { td = c._id; break; }
      }
      assert.ok(td, 'contrôle : une copie de TD validée');
      const vt = await E.appeler('validateCorrection', { copie_id: td }, prof.jeton);
      assert.ok(vt.ok, vt.message);
      assert.strictEqual(await evenementRang(td), null, 'TD : aucun événement');
      const etu10 = await etatRang('classe-demo', 'etu-10');
      assert.strictEqual(etu10, null, 'aucun état de rang pour l\'évaluation');
    });

    // Classe à part pour les suppressions (la classe de démonstration sert aux suites suivantes).
    const maintenant = new Date();
    await E.ecrire('devoir_classes/classe-rang', { nom: 'Classe des rangs', annee_scolaire: '2026-2027', code_td: 'RANG', etudiants: [
      { id: 'etu-r1', nom: 'Rita R.', actif: true }, { id: 'etu-r2', nom: 'Rémi R.', actif: true }], created_at: maintenant, updated_at: maintenant });
    await interrupteur({ 'classe-demo': { actif: true, maj_a: maintenant }, 'classe-rang': { actif: true, maj_a: maintenant } },
      { 'classe-rang': [{ debut: maintenant.getTime() + 86400000, fin: null }] });
    await saisonDeTest('saison-test-rang', 'classe-rang', '09');
    const ids = {};
    const posteR = await E.connexionAnonyme();
    const etatN = (etu, n) => attendreQue(async () => { const e = await etatRang('classe-rang', etu); return e && e.theta.n === n ? e : null; });

    await test('rang : supprimer un entraînement entier → ses événements retirés, chaque étudiant rejoué', async () => {
      const entR = await creerEntrainement(prof, ['09'], { classe_id: 'classe-rang' });
      for (const etu of ['etu-r1', 'etu-r2']) {
        ids[etu] = await exerciceNote(posteR, entR.session_id, etu);
        assert.ok(await etatN(etu, 1), 'contrôle : état de ' + etu);
      }
      assert.ok((await E.appeler('updateSession', { session_id: entR.session_id, action: 'fermer' }, prof.jeton)).ok);
      // Second entraînement, supprimé en entier : rejeu une fois par étudiant, à la fin.
      const entS = await creerEntrainement(prof, ['09'], { classe_id: 'classe-rang' });
      const enTrop = await exerciceNote(posteR, entS.session_id, 'etu-r2');
      assert.ok(await etatN('etu-r2', 2), 'contrôle : deuxième exercice compté');
      assert.ok((await E.appeler('updateSession', { session_id: entS.session_id, action: 'fermer' }, prof.jeton)).ok);
      const r = await E.appeler('deleteSession', { session_id: entS.session_id }, prof.jeton);
      assert.ok(r.ok, r.message);
      assert.strictEqual(await evenementRang(enTrop), null, 'événement retiré');
      const etat = await etatRang('classe-rang', 'etu-r2');
      assert.deepStrictEqual([etat.theta.n, etat.derniers_gains.map((g) => g.copie_id)], [1, [ids['etu-r2']]], 'état rejoué sans la copie supprimée');
    });

    await test('rang : deleteStudent / deleteClass → aucune donnée de rang orpheline', async () => {
      let r = await E.appeler('deleteStudent', { classe_id: 'classe-rang', etudiant_id: 'etu-r1' }, prof.jeton);
      assert.ok(r.ok, r.message);
      assert.deepStrictEqual((await E.chercher('devoir_rang_evenements', 'etudiant_id', 'etu-r1')).docs, [], 'événements de l\'étudiant supprimés');
      assert.strictEqual(await etatRang('classe-rang', 'etu-r1'), null, 'état de l\'étudiant supprimé');
      assert.ok(await etatRang('classe-rang', 'etu-r2'), 'l\'autre étudiant garde son rang');
      assert.ok(await evenementRang(ids['etu-r2']), 'et son événement');

      r = await E.appeler('deleteClass', { classe_id: 'classe-rang' }, prof.jeton);
      assert.ok(r.ok, r.message);
      for (const col of ['devoir_rang', 'devoir_rang_evenements', 'devoir_rang_saisons']) {
        assert.deepStrictEqual((await E.chercher(col, 'classe_id', 'classe-rang')).docs, [], col + ' de la classe supprimés');
      }
      const cfg = await lireDoc('devoir_config/rangs');
      assert.ok(!('classe-rang' in cfg.classes), 'interrupteur de la classe retiré');
      assert.ok(!('classe-rang' in (cfg.pauses || {})), 'pauses de la classe retirées');
      assert.strictEqual(cfg.classes['classe-demo'].actif, true, 'les autres classes gardent leur interrupteur');
      assert.ok(await etatRang('classe-demo', 'etu-09'), 'les rangs des autres classes restent');
    });

    await test('rang : aucune saison ouverte, classe allumée → θ mis à jour sans PS, sans erreur', async () => {
      // Saison de la classe fermée : période terminée avant le rendu.
      const fin = new Date(Date.now() - 1000);
      await E.majChamps('devoir_rang_saisons/saison-test-demo', { etat: 'fermee', fermee_a: fin, periodes: [{ debut: new Date(fin.getTime() - 3600000), fin }] });
      const u = await E.connexionAnonyme();
      const id = await exerciceNote(u, ent.session_id, 'etu-11');
      const etat = await attendreQue(async () => { const e = await etatRang('classe-demo', 'etu-11'); return e && e.theta && e.theta.n === 1 ? e : null; });
      assert.ok(etat, 'état rejoué : θ mis à jour');
      assert.ok(await evenementRang(id), 'événement créé');
      assert.strictEqual(etat.theta.chapitres.ch09.n, 1);
      assert.deepStrictEqual([etat.saison, etat.derniers_gains, etat.emblemes], [null, [], []], 'aucun PS, aucun emblème');
    });

    // ── Fonctions appelables (Task 5) : classe à part, éteinte au départ ─────────
    const SECRETS = ['theta', 'b', 'b_au_moment'];
    const sansSecret = (v, chemin) => {
      if (v && typeof v === 'object') {
        for (const k of Object.keys(v)) {
          assert.ok(SECRETS.indexOf(k) === -1, 'clé ' + k + ' exposée à l\'étudiant (' + (chemin || '') + ')');
          sansSecret(v[k], (chemin || '') + '.' + k);
        }
      }
    };
    const CL = 'classe-api';
    const posteA = await E.connexionAnonyme();
    const t0 = new Date();
    await E.ecrire('devoir_classes/' + CL, { nom: 'Classe des rangs API', annee_scolaire: '2026-2027', code_td: 'RAPI', etudiants: [
      { id: 'etu-a1', nom: 'Ana A.', actif: true }, { id: 'etu-a2', nom: 'Ali A.', actif: true }, { id: 'etu-a3', nom: 'Aya A.', actif: true }], created_at: t0, updated_at: t0 });
    const admin = (action, extra) => E.appeler('rankAdmin', Object.assign({ action, classe_id: CL }, extra || {}), prof.jeton);
    const saisons = async () => (await E.chercher('devoir_rang_saisons', 'classe_id', CL)).docs;
    let entA, copieA1, copieA2;

    await test('rang : classe éteinte : rien d\'écrit, rien d\'exposé (joinTdSpace.rang null, getMyRank refusé)', async () => {
      entA = await creerEntrainement(prof, ['09'], { classe_id: CL });
      const casAvant = await lireDoc('devoir_rang_cases/ch09_2');
      copieA1 = await exerciceNote(posteA, entA.session_id, 'etu-a1');
      for (const col of ['devoir_rang', 'devoir_rang_evenements', 'devoir_rang_saisons']) {
        assert.deepStrictEqual((await E.chercher(col, 'classe_id', CL)).docs, [], col + ' : rien pour une classe éteinte');
      }
      assert.deepStrictEqual(await lireDoc('devoir_rang_cases/ch09_2'), casAvant, 'les cases ne bougent pas');
      const j = await E.appeler('joinTdSpace', { code: 'RAPI', etudiant_id: 'etu-a1' }, posteA.jeton);
      assert.ok(j.ok, j.message);
      assert.strictEqual(j.resultat.rang, null);
      assert.deepStrictEqual((await E.chercher('devoir_rang', 'classe_id', CL)).docs, [], 'joinTdSpace n\'écrit rien');
      const g = await E.appeler('getMyRank', { session_id: entA.session_id, etudiant_id: 'etu-a1' }, posteA.jeton);
      assert.deepStrictEqual([g.code, g.message], ['FAILED_PRECONDITION', 'Les rangs ne sont pas encore ouverts pour votre classe.']);
      const s = await E.appeler('setRankGoal', { session_id: entA.session_id, etudiant_id: 'etu-a1', index: 3 }, posteA.jeton);
      assert.strictEqual(s.code, 'FAILED_PRECONDITION');
      const o = await admin('etat');
      assert.deepStrictEqual(o.resultat, { actif: false, saison_ouverte: null });
      const m = await E.appeler('manageRankSeason', { action: 'ouvrir', classe_id: CL, chapitre: '09' }, prof.jeton);
      assert.strictEqual(m.code, 'FAILED_PRECONDITION');
      assert.deepStrictEqual((await saisons()), [], 'aucune saison créée');
    });

    await test('rang : rankAdmin et manageRankSeason réservés à l\'enseignant ; interrupteur', async () => {
      for (const [nom, d] of [['rankAdmin', { action: 'etat', classe_id: CL }], ['manageRankSeason', { action: 'fermer', classe_id: CL }]]) {
        assert.strictEqual((await E.appeler(nom, d, posteA.jeton)).code, 'PERMISSION_DENIED', nom);
        assert.strictEqual((await E.appeler(nom, d)).code, 'UNAUTHENTICATED', nom);
      }
      assert.strictEqual((await admin('interrupteur', { actif: 'oui' })).code, 'INVALID_ARGUMENT');
      assert.strictEqual((await admin('inconnue')).code, 'INVALID_ARGUMENT');
      assert.strictEqual((await E.appeler('rankAdmin', { action: 'etat', classe_id: 'nulle-part' }, prof.jeton)).code, 'NOT_FOUND');
      const r = await admin('interrupteur', { actif: true });
      assert.deepStrictEqual(r.resultat, { actif: true });
      assert.deepStrictEqual((await admin('etat')).resultat, { actif: true, saison_ouverte: null });
      const cfg = await lireDoc('devoir_config/rangs');
      assert.strictEqual(cfg.classes[CL].actif, true);
      assert.strictEqual(cfg.classes['classe-demo'].actif, true, 'les autres classes gardent leur interrupteur');
    });

    await test('rang : importer rend l\'historique sans PS, une seule fois', async () => {
      const casAvant = await lireDoc('devoir_rang_cases/ch09_2');
      const r = await admin('importer');
      assert.ok(r.ok, r.message);
      assert.strictEqual(r.resultat.crees, 1);
      const evt = await evenementRang(copieA1);
      assert.ok(evt, 'événement importé');
      assert.strictEqual(evt.classe_id, CL);
      const etat = await etatRang(CL, 'etu-a1');
      assert.strictEqual(etat.theta.chapitres.ch09.n, 1, 'θ posé');
      assert.deepStrictEqual([etat.saison, etat.derniers_gains, etat.emblemes], [null, [], []], 'aucun PS (D2)');
      const cas = await lireDoc('devoir_rang_cases/ch09_2');
      assert.strictEqual(cas.n, casAvant.n + 1, 'b de la case posé une fois');
      const encore = await admin('importer');
      assert.strictEqual(encore.resultat.crees, 0, 'second import : aucun effet');
      assert.deepStrictEqual(await lireDoc('devoir_rang_cases/ch09_2'), cas, 'case inchangée');
      assert.deepStrictEqual(await evenementRang(copieA1), evt, 'événement inchangé');
    });

    await test('rang : sans saison ouverte, setRankGoal refusé (« Pas de saison en cours »)', async () => {
      const s = await E.appeler('setRankGoal', { session_id: entA.session_id, etudiant_id: 'etu-a1', index: 3 }, posteA.jeton);
      assert.deepStrictEqual([s.code, s.message], ['FAILED_PRECONDITION', 'Pas de saison en cours']);
      const g = await E.appeler('getMyRank', { session_id: entA.session_id, etudiant_id: 'etu-a1' }, posteA.jeton);
      assert.ok(g.ok, g.message);
      assert.strictEqual(g.resultat.rang.saison, null);
      sansSecret(g.resultat);
    });

    let saison1;
    await test('rang : deux saisons ouvertes refusées ; exercices attendus = ceux du chapitre dans la liste', async () => {
      const liste = (await lireDoc('devoir_sessions/' + entA.session_id)).exercices.filter((x) => x.chapitre === '09').length;
      assert.ok(liste > 0, 'contrôle : la liste contient des exercices du chapitre 09');
      for (const mauvais of ['99', '9', 'abc', '10']) {
        assert.strictEqual((await E.appeler('manageRankSeason', { action: 'ouvrir', classe_id: CL, chapitre: mauvais }, prof.jeton)).code, 'INVALID_ARGUMENT', mauvais);
      }
      assert.deepStrictEqual(await saisons(), [], 'aucune saison créée par un chapitre invalide');
      const o = await E.appeler('manageRankSeason', { action: 'ouvrir', classe_id: CL, chapitre: '09' }, prof.jeton);
      assert.ok(o.ok, o.message);
      saison1 = o.resultat.saison_id;
      assert.strictEqual(o.resultat.reglages.exercices_attendus, Math.max(3, Math.min(12, liste)));
      const doc = await lireDoc('devoir_rang_saisons/' + saison1);
      assert.deepStrictEqual([doc.classe_id, doc.chapitre, doc.etat, doc.periodes.length, doc.periodes[0].fin], [CL, '09', 'ouverte', 1, null]);
      assert.deepStrictEqual((await admin('etat')).resultat, { actif: true, saison_ouverte: { chapitre: '09' } });
      const encore = await E.appeler('manageRankSeason', { action: 'ouvrir', classe_id: CL, chapitre: '10a' }, prof.jeton);
      assert.strictEqual(encore.code, 'FAILED_PRECONDITION');
      assert.strictEqual((await saisons()).length, 1);
    });

    await test('rang : getMyRank sans θ ni b ; refusé pour un nom hors classe ; joinTdSpace expose la même vue', async () => {
      copieA2 = await exerciceNote(posteA, entA.session_id, 'etu-a2');
      const etat = await attendreQue(async () => { const e = await etatRang(CL, 'etu-a2'); return e && e.theta && e.theta.n === 1 ? e : null; });
      assert.ok(etat, 'état rejoué');
      const g = await E.appeler('getMyRank', { session_id: entA.session_id, etudiant_id: 'etu-a2' }, posteA.jeton);
      assert.ok(g.ok, g.message);
      const v = g.resultat.rang;
      assert.strictEqual(v.saison.chapitre, '09');
      assert.strictEqual(v.en_attente, 0);
      assert.strictEqual(v.gains_non_vus.length, 1);
      assert.strictEqual(v.gains_non_vus[0].copie_id, copieA2);
      assert.ok(v.raid && v.raid.objectif === 9 && v.raid.fait >= 1, 'raid de la semaine recalculé : ' + JSON.stringify(v.raid));
      sansSecret(g.resultat);
      assert.strictEqual((await E.appeler('getMyRank', { session_id: entA.session_id, etudiant_id: 'etu-01' }, posteA.jeton)).code, 'NOT_FOUND', 'nom d\'une autre classe');
      assert.strictEqual((await E.appeler('getMyRank', { session_id: 'td-ou-autre', etudiant_id: 'etu-a2' }, posteA.jeton)).code, 'NOT_FOUND');
      assert.strictEqual((await E.appeler('getMyRank', { session_id: entA.session_id, etudiant_id: 'etu-a2' })).code, 'UNAUTHENTICATED');
      const j = await E.appeler('joinTdSpace', { code: 'RAPI', etudiant_id: 'etu-a2' }, posteA.jeton);
      assert.ok(j.ok, j.message);
      sansSecret(j.resultat);
      assert.deepStrictEqual([j.resultat.rang.saison.chapitre, j.resultat.rang.gains_non_vus.length], ['09', 1]);
      // Étudiant sans document : un état vide rejoué (classe allumée).
      assert.strictEqual(await etatRang(CL, 'etu-a3'), null);
      const j3 = await E.appeler('joinTdSpace', { code: 'RAPI', etudiant_id: 'etu-a3' }, posteA.jeton);
      assert.ok(j3.resultat.rang && j3.resultat.rang.saison.chapitre === '09', 'état vide rejoué');
      assert.ok(await etatRang(CL, 'etu-a3'), 'document créé');
      // Raid calculé à la volée : un compteur périmé dans l'état stocké ne compte pas.
      const stocke = await etatRang(CL, 'etu-a2');
      await E.ecrire('devoir_rang/' + CL + '_etu-a2', Object.assign({}, stocke, { classe: { taille: 3, comptes_semaine: {} } }));
      const g2 = await E.appeler('getMyRank', { session_id: entA.session_id, etudiant_id: 'etu-a2' }, posteA.jeton);
      assert.ok(g2.resultat.rang.raid.fait >= 1, 'raid non lu dans l\'état stocké');
    });

    await test('rang : marquer_vus vide gains_non_vus', async () => {
      const g = await E.appeler('getMyRank', { session_id: entA.session_id, etudiant_id: 'etu-a2', marquer_vus: true }, posteA.jeton);
      assert.ok(g.ok, g.message);
      assert.deepStrictEqual(g.resultat.rang.gains_non_vus, []);
      assert.ok((await etatRang(CL, 'etu-a2')).derniers_gains.every((x) => x.vu === true), 'persisté');
      assert.deepStrictEqual((await E.appeler('getMyRank', { session_id: entA.session_id, etudiant_id: 'etu-a2' }, posteA.jeton)).resultat.rang.gains_non_vus, []);
    });

    await test('rang : getMyRank léger (suivi du gain, I2) : état stocké seulement, même liste blanche, ni θ ni b', async () => {
      const complet = (await E.appeler('getMyRank', { session_id: entA.session_id, etudiant_id: 'etu-a2' }, posteA.jeton)).resultat;
      const l = await E.appeler('getMyRank', { session_id: entA.session_id, etudiant_id: 'etu-a2', leger: true }, posteA.jeton);
      assert.ok(l.ok, l.message);
      sansSecret(l.resultat);
      const v = l.resultat.rang;
      assert.deepStrictEqual(Object.keys(v).sort(), Object.keys(complet.rang).sort(), 'mêmes clés que la vue complète');
      assert.deepStrictEqual(Object.keys(v.saison).sort(), Object.keys(complet.rang.saison).sort());
      assert.deepStrictEqual([v.saison, v.effets_par_copie, v.gains_non_vus], [complet.rang.saison, complet.rang.effets_par_copie, complet.rang.gains_non_vus], 'saison et effets identiques');
      assert.strictEqual(typeof l.resultat.maintenant, 'number');
      // Preuve que la classe n'est pas relue : le raid vient de l'état stocké (ici périmé exprès).
      const stocke = await etatRang(CL, 'etu-a2');
      await E.ecrire('devoir_rang/' + CL + '_etu-a2', Object.assign({}, stocke, { classe: { taille: 3, comptes_semaine: {} } }));
      const perime = await etatRang(CL, 'etu-a2');
      const l2 = await E.appeler('getMyRank', { session_id: entA.session_id, etudiant_id: 'etu-a2', leger: true }, posteA.jeton);
      assert.deepStrictEqual(l2.resultat.rang.raid, Rang.raid(0, 3, undefined), 'raid de l\'état stocké');
      assert.deepStrictEqual(await etatRang(CL, 'etu-a2'), perime, 'rien d\'écrit');
      // L'appel complet suivant recalcule le raid sur les événements de la classe (inchangé).
      assert.ok((await E.appeler('getMyRank', { session_id: entA.session_id, etudiant_id: 'etu-a2' }, posteA.jeton)).resultat.rang.raid.fait >= 1);
      await E.ecrire('devoir_rang/' + CL + '_etu-a2', stocke);
      // Sans état stocké : vue complète (rejeu) ; refus inchangés.
      await E.supprimer('devoir_rang/' + CL + '_etu-a3');
      const l3 = await E.appeler('getMyRank', { session_id: entA.session_id, etudiant_id: 'etu-a3', leger: true }, posteA.jeton);
      assert.ok(l3.ok && l3.resultat.rang.saison && l3.resultat.rang.saison.chapitre === '09', 'état vide rejoué');
      sansSecret(l3.resultat);
      assert.strictEqual((await E.appeler('getMyRank', { session_id: entA.session_id, etudiant_id: 'etu-01', leger: true }, posteA.jeton)).code, 'NOT_FOUND');
    });

    await test('rang : setRankGoal refuse ≤ rang actuel et > 24, accepte un rang au-dessus', async () => {
      const but = (index) => E.appeler('setRankGoal', { session_id: entA.session_id, etudiant_id: 'etu-a2', index }, posteA.jeton);
      const courant = (await etatRang(CL, 'etu-a2')).saison.index;
      for (const i of [courant, 0, -1, 25, 3.5, '4', null]) assert.strictEqual((await but(i)).code, 'INVALID_ARGUMENT', 'index ' + i);
      const r = await but(courant + 2);
      assert.ok(r.ok, r.message);
      assert.strictEqual(r.resultat.rang.objectif.embleme.index, courant + 2);
      sansSecret(r.resultat);
      assert.strictEqual((await etatRang(CL, 'etu-a2')).objectif, courant + 2);
      const maitre = await but(24);
      assert.strictEqual(maitre.resultat.rang.objectif.embleme.palier, 'maitre');
    });

    await test('rang : regler borne chaque réglage', async () => {
      const r = (reglages) => E.appeler('manageRankSeason', { action: 'regler', classe_id: CL, saison_id: saison1, reglages }, prof.jeton);
      for (const mauvais of [{ exercices_attendus: 2 }, { exercices_attendus: 61 }, { exercices_attendus: 5.5 }, { plafond_jour: 0 }, { plafond_jour: 21 },
        { attente_apres_promo: -1 }, { attente_apres_promo: 11 }, { coef_gain: 0.4 }, { coef_gain: 2.1 }, { raid_par_etudiant: 0 }, { raid_par_etudiant: 11 },
        { seuil_promo: 0.5 }, { coef_gain: '1' }]) {
        assert.strictEqual((await r(mauvais)).code, 'INVALID_ARGUMENT', JSON.stringify(mauvais));
      }
      assert.strictEqual((await E.appeler('manageRankSeason', { action: 'regler', classe_id: CL, saison_id: 'nulle', reglages: {} }, prof.jeton)).code, 'NOT_FOUND');
      const bon = await r({ exercices_attendus: 3, plafond_jour: 20, attente_apres_promo: 0, coef_gain: 0.5, raid_par_etudiant: 1 });
      assert.ok(bon.ok, bon.message);
      const doc = await lireDoc('devoir_rang_saisons/' + saison1);
      assert.deepStrictEqual([doc.reglages.exercices_attendus, doc.reglages.plafond_jour, doc.reglages.attente_apres_promo, doc.reglages.coef_gain, doc.reglages.raid_par_etudiant], [3, 20, 0, 0.5, 1]);
      assert.strictEqual(doc.reglages.seuil_promo, Rang.REGLAGES_DEFAUT.seuil_promo, 'les autres réglages restent');
      await r({ exercices_attendus: 12, plafond_jour: 4, attente_apres_promo: 2, coef_gain: 1, raid_par_etudiant: 3 });
    });

    await test('rang : fermer fige les emblèmes et écrit le bilan (sans noms) ; rouvrir ajoute une période', async () => {
      const f = await E.appeler('manageRankSeason', { action: 'fermer', classe_id: CL }, prof.jeton);
      assert.ok(f.ok, f.message);
      assert.strictEqual(f.resultat.saison_id, saison1);
      assert.strictEqual(f.resultat.bilan.effectif, 1, 'un étudiant a joué dans la saison (a2)');
      const doc = await lireDoc('devoir_rang_saisons/' + saison1);
      assert.deepStrictEqual([doc.etat, doc.periodes.length], ['fermee', 1]);
      assert.ok(doc.periodes[0].fin && doc.fermee_a, 'période close');
      const somme = Object.values(doc.bilan.repartition).reduce((a, b) => a + b, 0);
      assert.deepStrictEqual([somme, doc.bilan.effectif], [1, 1]);
      assert.ok(Object.keys(doc.bilan.repartition).every((k) => /^(fer|bronze|argent|or|platine|diamant)-[1-4]$|^maitre$/.test(k)), 'clés palier-div');
      assert.ok(!/etu-a|Ali|Ana/.test(JSON.stringify(doc.bilan)), 'aucun nom');
      const etat = await etatRang(CL, 'etu-a2');
      assert.strictEqual(etat.saison, null);
      assert.deepStrictEqual([etat.emblemes.length, etat.emblemes[0].saison_id, typeof etat.emblemes[0].fermee_a], [1, saison1, 'number']);
      assert.strictEqual((await E.appeler('manageRankSeason', { action: 'fermer', classe_id: CL, saison_id: saison1 }, prof.jeton)).code, 'FAILED_PRECONDITION');
      assert.strictEqual((await E.appeler('manageRankSeason', { action: 'rouvrir', classe_id: CL }, prof.jeton)).code, 'INVALID_ARGUMENT', 'saison_id requis');
      // Une autre saison ouverte bloque la réouverture.
      // Chapitre sans exercice dans la liste de l'entraînement : repli sur 12 exercices attendus.
      const o2 = await E.appeler('manageRankSeason', { action: 'ouvrir', classe_id: CL, chapitre: '16' }, prof.jeton);
      assert.ok(o2.ok, o2.message);
      assert.strictEqual(o2.resultat.reglages.exercices_attendus, 12, 'liste vide : 12');
      assert.strictEqual((await E.appeler('manageRankSeason', { action: 'rouvrir', classe_id: CL, saison_id: saison1 }, prof.jeton)).code, 'FAILED_PRECONDITION');
      assert.strictEqual((await E.appeler('manageRankSeason', { action: 'fermer', classe_id: CL, saison_id: o2.resultat.saison_id }, prof.jeton)).ok, true);
      const r = await E.appeler('manageRankSeason', { action: 'rouvrir', classe_id: CL, saison_id: saison1 }, prof.jeton);
      assert.ok(r.ok, r.message);
      const re = await lireDoc('devoir_rang_saisons/' + saison1);
      assert.deepStrictEqual([re.etat, re.periodes.length, re.periodes[1].fin, re.fermee_a], ['ouverte', 2, null, null]);
      assert.strictEqual((await E.appeler('manageRankSeason', { action: 'rouvrir', classe_id: CL, saison_id: saison1 }, prof.jeton)).code, 'FAILED_PRECONDITION', 'déjà ouverte');
    });

    await test('rang : regler refusé sur une saison fermée ; setRankGoal refusé n\'écrit rien ; refermer une saison sans bilan', async () => {
      // Saison de test fermée à la main : son bilan est null (rejeu tombé en panne).
      const o = await E.appeler('manageRankSeason', { action: 'fermer', classe_id: CL }, prof.jeton);
      assert.ok(o.ok, o.message);
      const r = await E.appeler('manageRankSeason', { action: 'regler', classe_id: CL, saison_id: saison1, reglages: { plafond_jour: 5 } }, prof.jeton);
      assert.deepStrictEqual([r.code, r.message], ['FAILED_PRECONDITION', 'Cette saison est fermée : rouvrez-la pour la régler.']);
      assert.strictEqual((await lireDoc('devoir_rang_saisons/' + saison1)).reglages.plafond_jour, Rang.REGLAGES_DEFAUT.plafond_jour, 'réglages inchangés');
      // Aucune saison ouverte : setRankGoal refusé, aucun document d'état créé pour un étudiant neuf.
      await E.supprimer('devoir_rang/' + CL + '_etu-a3');
      const g = await E.appeler('setRankGoal', { session_id: entA.session_id, etudiant_id: 'etu-a3', index: 3 }, posteA.jeton);
      assert.deepStrictEqual([g.code, g.message], ['FAILED_PRECONDITION', 'Pas de saison en cours']);
      assert.strictEqual(await etatRang(CL, 'etu-a3'), null, 'rien écrit par un appel refusé');
      // Refermer une saison fermée sans bilan est permis ; avec bilan, c'est refusé.
      await E.majChamps('devoir_rang_saisons/' + saison1, { bilan: null });
      const re = await E.appeler('manageRankSeason', { action: 'fermer', classe_id: CL, saison_id: saison1 }, prof.jeton);
      assert.ok(re.ok, re.message);
      assert.ok((await lireDoc('devoir_rang_saisons/' + saison1)).bilan, 'bilan réécrit');
      assert.strictEqual((await E.appeler('manageRankSeason', { action: 'fermer', classe_id: CL, saison_id: saison1 }, prof.jeton)).code, 'FAILED_PRECONDITION');
      const ro = await E.appeler('manageRankSeason', { action: 'rouvrir', classe_id: CL, saison_id: saison1 }, prof.jeton);
      assert.ok(ro.ok, ro.message);
    });

    await test('rang : rankAdmin : liste avec θ, événements, annuler / rétablir, disponibilité, pause, indicateurs', async () => {
      const l = await admin('liste');
      assert.ok(l.ok, l.message);
      const a2 = l.resultat.etats.find((e) => e.etudiant_id === 'etu-a2');
      assert.ok(a2 && typeof a2.theta.global === 'number' && a2.nom === 'Ali A.', 'θ et nom pour l\'enseignant');
      assert.ok(l.resultat.saisons.some((s) => s.id === saison1), 'saisons');
      assert.ok(l.resultat.cases.some((c) => c.id === 'ch09_2' && typeof c.b === 'number'), 'cases du chapitre');
      assert.strictEqual(typeof l.resultat.raid.objectif, 'number');
      // Ajouts Task 8 (onglet « Rangs ») : date d'allumage (indicateurs §10) et événements légers (projection D4), sans θ ni b.
      const cfgL = await lireDoc('devoir_config/rangs');
      assert.strictEqual(l.resultat.allume_a, cfgL.classes[CL].maj_a.getTime(), 'allume_a = date de l\'allumage');
      // M8a : premier allumage écrit une fois, référence des indicateurs.
      assert.ok(cfgL.classes[CL].premier_allumage, 'premier allumage écrit');
      assert.strictEqual(l.resultat.premier_allumage, cfgL.classes[CL].premier_allumage.getTime());
      assert.ok(l.resultat.evenements.length >= 1, 'événements légers');
      l.resultat.evenements.forEach((x) => assert.deepStrictEqual(Object.keys(x).sort(), ['annule', 'chapitre', 'etudiant_id', 'id', 'promo', 'rendue_a', 'vide']));
      const legerA2 = l.resultat.evenements.find((x) => x.id === copieA2);
      assert.ok(legerA2 && legerA2.etudiant_id === 'etu-a2' && legerA2.promo === false && typeof legerA2.rendue_a === 'number');

      const ev = await admin('evenements', { etudiant_id: 'etu-a2' });
      assert.strictEqual(ev.resultat.evenements.length, 1);
      assert.strictEqual(typeof ev.resultat.evenements[0].b_au_moment, 'number');
      assert.strictEqual(ev.resultat.evenements[0].id, copieA2);

      assert.strictEqual((await admin('annuler', { copie_id: 'nulle' })).code, 'NOT_FOUND');
      assert.ok((await admin('annuler', { copie_id: copieA2 })).ok);
      assert.strictEqual((await evenementRang(copieA2)).annule, true);
      assert.strictEqual((await etatRang(CL, 'etu-a2')).theta.n, 0, 'rejeu sans la copie annulée');
      assert.ok((await admin('retablir', { copie_id: copieA2 })).ok);
      assert.strictEqual((await evenementRang(copieA2)).annule, false);
      assert.strictEqual((await etatRang(CL, 'etu-a2')).theta.n, 1);
      const rj = await admin('rejouer');
      assert.ok(rj.ok && rj.resultat.rejoues >= 2, 'rejeu de la classe');

      // Disponibilité : actifs, hors papier, hors questions de cours.
      const avant = (await admin('disponibilite', { chapitre: '09' })).resultat.disponibilite;
      assert.deepStrictEqual(Object.keys(avant).sort(), ['2', '3', '4', '5']);
      assert.ok(avant[2] >= 3, 'les exercices de la suite');
      const modele = Object.assign({}, base, { chapitre: '09', difficulte: 4, titre: 'Dispo' });
      await E.ecrire('devoir_exercices/rang-dispo-ok', modele);
      await E.ecrire('devoir_exercices/rang-dispo-cours', Object.assign({}, modele, { categorie: 'cours' }));
      await E.ecrire('devoir_exercices/rang-dispo-inactif', Object.assign({}, modele, { actif: false }));
      await E.ecrire('devoir_exercices/rang-dispo-papier', Object.assign({}, modele, { enonce_modele: 'Le diagramme est fourni sur papier.' }));
      await E.ecrire('devoir_exercices/rang-dispo-facile', Object.assign({}, modele, { difficulte: 1 }));
      try {
        const apres = (await admin('disponibilite', { chapitre: '09' })).resultat.disponibilite;
        assert.deepStrictEqual([apres[2], apres[3], apres[4], apres[5]], [avant[2], avant[3], avant[4] + 1, avant[5]]);
      } finally {
        for (const x of ['ok', 'cours', 'inactif', 'papier', 'facile']) await E.supprimer('devoir_exercices/rang-dispo-' + x);
      }

      const debut = Date.now() + 86400000;
      assert.strictEqual((await admin('pause', { debut, fin: debut - 1 })).code, 'INVALID_ARGUMENT');
      const p = await admin('pause', { debut, fin: debut + 86400000 });
      assert.ok(p.ok, p.message);
      assert.deepStrictEqual(p.resultat.pauses, [{ debut, fin: debut + 86400000 }]);
      assert.strictEqual((await lireDoc('devoir_config/rangs')).pauses[CL].length, 1);
      assert.strictEqual((await admin('pause', { supprimer: 3 })).code, 'INVALID_ARGUMENT');
      assert.deepStrictEqual((await admin('pause', { supprimer: 0 })).resultat.pauses, []);

      const ind = await admin('indicateurs', { depuis: Date.now() - 86400000 });
      assert.ok(ind.ok, ind.message);
      assert.ok(Array.isArray(ind.resultat.indicateurs.semaines));
      assert.ok((await admin('indicateurs')).ok);
    });

    await test('rang : interrupteur éteint → getMyRank refusé de nouveau, données conservées', async () => {
      assert.ok((await admin('interrupteur', { actif: false })).ok);
      const g = await E.appeler('getMyRank', { session_id: entA.session_id, etudiant_id: 'etu-a2' }, posteA.jeton);
      assert.strictEqual(g.code, 'FAILED_PRECONDITION');
      assert.strictEqual((await E.appeler('getMyRank', { session_id: entA.session_id, etudiant_id: 'etu-a2', leger: true }, posteA.jeton)).code, 'FAILED_PRECONDITION', 'mode léger refusé aussi');
      assert.strictEqual((await E.appeler('joinTdSpace', { code: 'RAPI', etudiant_id: 'etu-a2' }, posteA.jeton)).resultat.rang, null);
      assert.ok(await etatRang(CL, 'etu-a2'), 'données conservées');
      const lo = await admin('liste');
      assert.deepStrictEqual([lo.resultat.actif, lo.resultat.allume_a, lo.resultat.premier_allumage], [false, null, null], 'classe éteinte : pas de date d\'allumage');
      // M8a : un rallumage déplace allume_a, jamais le premier allumage.
      const premier = (await lireDoc('devoir_config/rangs')).classes[CL].premier_allumage.getTime();
      assert.ok((await admin('interrupteur', { actif: true })).ok);
      const lr = await admin('liste');
      assert.strictEqual(lr.resultat.premier_allumage, premier, 'premier allumage inchangé');
      assert.ok(lr.resultat.allume_a > premier, 'allume_a = dernier allumage');
      assert.strictEqual((await lireDoc('devoir_config/rangs')).classes[CL].premier_allumage.getTime(), premier);
      assert.ok((await admin('interrupteur', { actif: false })).ok);
      await E.appeler('updateSession', { session_id: entA.session_id, action: 'fermer' }, prof.jeton);
      const d = await E.appeler('deleteClass', { classe_id: CL }, prof.jeton);
      assert.ok(d.ok, d.message);
      assert.deepStrictEqual((await E.chercher('devoir_rang_saisons', 'classe_id', CL)).docs, []);
    });

    // ── Promotions et choix adaptatif (Task 6) : classe à part, chapitre 13 ─────
    // Banque du chapitre : niveaux 1 à 3 (la liste) et un seul exercice de niveau 4 (promos Or,
    // Platine, Diamant, hors liste, décision Q1) ; il revient jusqu'à 3 fois dans une série (Q2).
    const CP = 'classe-promo';
    const ETU_P = ['etu-p1', 'etu-p2', 'etu-p3', 'etu-p4', 'etu-p5', 'etu-p6', 'etu-p7', 'etu-p8', 'etu-p9', 'etu-p10', 'etu-p11', 'etu-p12'];
    const tP = new Date();
    await E.ecrire('devoir_classes/' + CP, { nom: 'Classe des rangs promo', annee_scolaire: '2026-2027', code_td: 'RPRO',
      etudiants: ETU_P.map((id, i) => ({ id, nom: 'Élève P' + (i + 1), actif: true })), created_at: tP, updated_at: tP });
    const EX_PROMO = { 'promo-n1-a': 1, 'promo-n1-b': 1, 'promo-n1-c': 1, 'promo-n2': 2, 'promo-n3-a': 3, 'promo-n3-b': 3, 'promo-n3-c': 3, 'promo-n4': 4 };
    for (const id of Object.keys(EX_PROMO)) {
      await E.ecrire('devoir_exercices/' + id, Object.assign({}, base, { titre: 'Promo ' + id, chapitre: '13', difficulte: EX_PROMO[id] }));
    }
    const LISTE_P = Object.keys(EX_PROMO).filter((id) => EX_PROMO[id] <= 3).sort();
    const SAISON_P = 'saison-test-promo';
    // Réglages de test : un seul exercice réussi (S = 1) mène à la porte de l'Or (Argent I, 100 PS).
    const debutP = new Date(Date.now() - 3600000);
    await E.ecrire('devoir_rang_saisons/' + SAISON_P, { classe_id: CP, chapitre: '13', etat: 'ouverte', periodes: [{ debut: debutP, fin: null }],
      reglages: Object.assign({}, Rang.REGLAGES_DEFAUT, { exercices_attendus: 3, coef_gain: 2, plafond_jour: 20 }), ouverte_a: debutP, fermee_a: null, bilan: null });
    const MSG_PREVENIR = 'Votre copie de promotion attend sa correction : prévenez votre enseignant.';
    const MSG_ATTENTE = 'Votre copie de promotion est en cours de correction, revenez dans une minute.';
    const MSG_BANQUE = 'Pas assez d\'exercices pour votre promotion : prévenez votre enseignant.';
    const MSG_SAISON_FERMEE = 'La saison est fermée : votre promotion reprendra à sa réouverture.';
    const posteP = await E.connexionAnonyme();
    let entP;
    const adminP = (action, extra) => E.appeler('rankAdmin', Object.assign({ action, classe_id: CP }, extra || {}), prof.jeton);
    const promo = (etu) => E.appeler('startPromotion', { session_id: entP.session_id, etudiant_id: etu }, posteP.jeton);
    const suivantP = (etu) => suivantEnt(posteP, entP.session_id, etu);
    const copiesPromo = async (etu) => (await E.chercher('devoir_copies', 'etudiant_id', etu)).docs.filter((c) => c.promo);
    const exerciceDe = async (copieId) => { const c = await copie(copieId); return (await prive(copieId)).attributions[c.attributions[0].id].exercice_id; };
    const espaceP = async (etu) => {
      const r = await E.appeler('joinTdSpace', { code: 'RPRO', etudiant_id: etu }, posteP.jeton);
      assert.ok(r.ok, r.message);
      return r.resultat.entrainements.find((x) => x.session_id === entP.session_id);
    };
    const rendreVide = async (copieId) => {
      const r = await E.appeler('submitCopy', { copie_id: copieId }, posteP.jeton);
      assert.strictEqual(r.resultat.statut, 'rendue');
    };
    // Événement fabriqué (copie fictive), puis rejeu de la classe : place un étudiant sans la file.
    let nFaux = 0;
    const evenementFabrique = (etu, s) => E.ecrire('devoir_rang_evenements/faux-' + etu + '-' + (++nFaux), {
      classe_id: CP, etudiant_id: etu, session_id: 'aucune', copie_id: 'faux', exercice_id: 'promo-n2', chapitre: '13', difficulte: 2,
      case_id: 'ch13_2', b_au_moment: 1000, s, source: 'finale', vide: false, promo: null, annule: false,
      rendue_a: new Date(Date.now() - 1800000), cree_a: new Date(), maj_a: new Date()
    });
    // Copie notée (pré-correction de la file) et son événement de rang.
    const notee = async (copieId) => {
      assert.ok(await preCorrigee(copieId), 'contrôle : copie pré-corrigée ' + copieId);
      const evt = await attendreQue(() => evenementRang(copieId));
      assert.ok(evt, 'événement de ' + copieId);
      return evt;
    };
    const etatQue = (etu, f) => attendreQue(async () => { const e = await etatRang(CP, etu); return e && f(e) ? e : null; });

    await test('rang : classe éteinte → startPromotion refusé (D1) ; nextTrainingExercise inchangé, sans état de rang', async () => {
      entP = await creerEntrainement(prof, ['13'], { classe_id: CP });
      const s = await lireDoc('devoir_sessions/' + entP.session_id);
      assert.deepStrictEqual(s.exercice_ids.slice().sort(), LISTE_P, 'liste : niveaux 1 à 3, sans le niveau 4');
      const r = await promo('etu-p7');
      assert.deepStrictEqual([r.code, r.message], ['FAILED_PRECONDITION', 'Les rangs ne sont pas encore ouverts pour votre classe.']);
      const n = await suivantP('etu-p7');
      assert.ok(n.ok, n.message);
      assert.strictEqual(n.resultat.promo, null);
      assert.ok(LISTE_P.indexOf(await exerciceDe(n.resultat.copie_id)) !== -1 && n.resultat.numero > 0, 'exercice de la liste');
      assert.deepStrictEqual((await E.chercher('devoir_rang', 'classe_id', CP)).docs, [], 'aucun état de rang lu ni écrit');
    });

    let p1Essai1;
    await test('rang : startPromotion refusé hors porte ; accepté en Argent I à 100 PS ; copie hors liste (numero null, promo.essai 1)', async () => {
      assert.ok((await adminP('interrupteur', { actif: true })).ok);
      await evenementFabrique('etu-p6', 0);
      for (const etu of ['etu-p1', 'etu-p2', 'etu-p3', 'etu-p4', 'etu-p5']) await evenementFabrique(etu, 1);
      assert.ok((await adminP('rejouer')).ok);
      const e6 = await etatRang(CP, 'etu-p6');
      assert.ok(e6.saison.index < 11, 'contrôle : etu-p6 sous la porte');
      const r6 = await promo('etu-p6');
      assert.deepStrictEqual([r6.code, r6.message], ['FAILED_PRECONDITION', 'Votre promotion s\'ouvre à 100 PS, en division I.']);
      assert.strictEqual((await etatRang(CP, 'etu-p6')).promo_lancee, null, 'refus : rien d\'écrit');
      const e1 = await etatRang(CP, 'etu-p1');
      assert.deepStrictEqual([e1.saison.index, e1.saison.ps, Rang.emblemeDe(11).libelle], [11, 100, 'Argent I'], 'contrôle : à la porte de l\'Or');
      const r = await promo('etu-p1');
      assert.ok(r.ok, r.message);
      p1Essai1 = r.resultat.copie_id;
      assert.strictEqual(p1Essai1, entP.session_id + '_etu-p1_1');
      assert.deepStrictEqual([r.resultat.numero, r.resultat.promo], [null, { palier_vise: 'or', essai: 1 }]);
      const c = await copie(p1Essai1);
      assert.strictEqual(c.numero, null);
      assert.deepStrictEqual(c.promo, { saison_id: SAISON_P, palier_vise: 'or', essai: 1, niveau: 4, seuil: 0.6, difficulte: 4 });
      assert.strictEqual(await exerciceDe(p1Essai1), 'promo-n4', 'niveau 4, hors de la liste');
      assert.ok((await lireDoc('devoir_historique/etu-p1')).exercice_ids.indexOf('promo-n4') !== -1, 'historique');
      const etat = await etatRang(CP, 'etu-p1');
      assert.deepStrictEqual([etat.promo_lancee.saison_id, etat.promo_lancee.palier_vise, etat.promo_lancee.niveau, etat.promo_lancee.seuil], [SAISON_P, 'or', 4, 0.6]);
      assert.ok(etat.promo_lancee.a, 'date du lancement');
      assert.strictEqual(new Date(etat.promo_lancee.a).getTime(), new Date(c.debut).getTime(), 'écrit avec la copie');
      const g = await E.appeler('getMyRank', { session_id: entP.session_id, etudiant_id: 'etu-p1' }, posteP.jeton);
      assert.strictEqual(g.resultat.rang.saison.peut_promo.raison, 'promo_en_cours', 'le bouton disparaît');
      const ligne = await espaceP('etu-p1');
      assert.deepStrictEqual([ligne.faits, ligne.total, ligne.en_cours], [0, LISTE_P.length, p1Essai1], 'la liste n\'est pas touchée (C8)');
    });

    await test('rang : deux startPromotion simultanés : une seule copie', async () => {
      const [a, b] = await Promise.all([promo('etu-p2'), promo('etu-p2')]);
      assert.ok(a.ok && b.ok, (a.message || '') + (b.message || ''));
      assert.strictEqual(a.resultat.copie_id, b.resultat.copie_id);
      assert.strictEqual((await copiesPromo('etu-p2')).length, 1, 'une seule copie de promo');
      assert.strictEqual((await promo('etu-p2')).resultat.copie_id, a.resultat.copie_id, 'idempotent');
      const n = await suivantP('etu-p2');
      assert.deepStrictEqual([n.resultat.copie_id, n.resultat.promo], [a.resultat.copie_id, { palier_vise: 'or', essai: 1 }], 'la promo, jamais un exercice normal');
      assert.strictEqual((await E.chercher('devoir_copies', 'etudiant_id', 'etu-p2')).docs.length, 1);
    });

    let p1Essai2;
    await test('rang : promo rendue, pas notée → attente sans limite ; l\'enseignant la note à la main → essai 2 (même exercice)', async () => {
      const jour = new Date().toISOString().slice(0, 10);
      await E.ecrire('devoir_tentatives/ia_entrainement_' + jour, { appels: 100000 });
      try {
        const n = await suivantP('etu-p1');
        assert.deepStrictEqual([n.resultat.copie_id, n.resultat.promo], [p1Essai1, { palier_vise: 'or', essai: 1 }]);
        await rendreEnt(posteP, p1Essai1);
        assert.ok(await attendreQue(async () => { const p = await prive(p1Essai1); return p && p.pre_correction && p.pre_correction.etat === 'en_pause'; }), 'contrôle : plafond IA, copie en pause');
        const att = await suivantP('etu-p1');
        assert.ok(att.ok, att.message);
        assert.deepStrictEqual([att.resultat.attente_promo, att.resultat.copie_id, att.resultat.message, att.resultat.promo],
          [true, p1Essai1, MSG_PREVENIR, { palier_vise: 'or', essai: 1 }]);
        assert.strictEqual((await E.chercher('devoir_copies', 'etudiant_id', 'etu-p1')).docs.length, 1, 'aucun autre exercice pendant l\'attente');
        // Corrigé (C13) : la copie de promo est titrée par { palier_vise, essai }, sans seuil.
        const liste = await E.appeler('getTrainingCorrection', { session_id: entP.session_id, etudiant_id: 'etu-p1' }, posteP.jeton);
        assert.deepStrictEqual(liste.resultat.rendus.map((x) => [x.copie_id, x.numero, x.promo]), [[p1Essai1, null, { palier_vise: 'or', essai: 1 }]]);
        const vue = await E.appeler('getTrainingCorrection', { session_id: entP.session_id, etudiant_id: 'etu-p1', copie_id: p1Essai1 }, posteP.jeton);
        assert.deepStrictEqual(vue.resultat.promo, { palier_vise: 'or', essai: 1 });
      } finally {
        await E.supprimer('devoir_tentatives/ia_entrainement_' + jour);
      }
      // Pas de limite de temps (Q3) : l'enseignant corrige à la main, comme aujourd'hui.
      const pc = await E.appeler('runPreCorrection', { copie_id: p1Essai1, sans_ia: true }, prof.jeton);
      assert.ok(pc.ok, pc.message);
      assert.strictEqual((await suivantP('etu-p1')).resultat.attente_promo, true, 'fiche préparée, pas encore de note');
      for (const f of await fiches(p1Essai1)) {
        const s = await E.appeler('saveCorrection', { attribution_id: f._id, criteres: f.finale.criteres.map((k) => ({ critere_id: k.critere_id, choix: k.echelle === 'paliers' ? 'tout' : 'valide' })) }, prof.jeton);
        assert.ok(s.ok, s.message);
      }
      const v = await E.appeler('validateCorrection', { copie_id: p1Essai1 }, prof.jeton);
      assert.ok(v.ok, v.message);
      const evt = await attendreQue(() => evenementRang(p1Essai1));
      assert.ok(evt && evt.s >= 0.6, 'essai 1 réussi : ' + (evt && evt.s));
      assert.deepStrictEqual(evt.promo, { saison_id: SAISON_P, palier_vise: 'or', essai: 1, niveau: 4, seuil: 0.6, difficulte: 4 });
      assert.deepStrictEqual([evt.difficulte, evt.case_id], [4, 'ch13_4']);
      const n2 = await suivantP('etu-p1');
      assert.ok(n2.ok, n2.message);
      p1Essai2 = n2.resultat.copie_id;
      assert.strictEqual(p1Essai2, entP.session_id + '_etu-p1_2');
      assert.deepStrictEqual([n2.resultat.numero, n2.resultat.promo], [null, { palier_vise: 'or', essai: 2 }]);
      assert.strictEqual(await exerciceDe(p1Essai2), 'promo-n4', 'un seul exercice de niveau 4 : il revient (Q2)');
      assert.notStrictEqual((await copie(p1Essai2)).attributions[0].id, (await copie(p1Essai1)).attributions[0].id, 'nouvelle variante');
      assert.deepStrictEqual((await copie(p1Essai2)).promo, { saison_id: SAISON_P, palier_vise: 'or', essai: 2, niveau: 4, seuil: 0.6, difficulte: 4 });
    });

    await test('rang : promo gagnée en 2 → Or IV ; nextTrainingExercise reprend la liste', async () => {
      await rendreEnt(posteP, p1Essai2);
      const evt = await notee(p1Essai2);
      assert.ok(evt.s >= 0.6, 'contrôle : essai 2 réussi (' + evt.s + ')');
      const etat = await etatQue('etu-p1', (e) => !e.promo_lancee && e.effets_par_copie && e.effets_par_copie[p1Essai2]);
      assert.ok(etat, 'série jouée');
      // Promotion gagnée : Or IV à 0 PS ; la quête de la semaine, bouclée par cet essai avec les
      // réglages de test (base 970), fait ensuite monter les divisions de l'Or.
      assert.deepStrictEqual(etat.effets_par_copie[p1Essai2][0], { type: 'promo_gagnee', palier_vise: 'or', index: 12, libelle: 'Or IV' });
      assert.ok(etat.saison.index >= 12 && etat.saison.promo === null, 'palier Or atteint, plus de promo en cours');
      const n = await suivantP('etu-p1');
      assert.ok(n.ok, n.message);
      assert.strictEqual(n.resultat.promo, null);
      assert.ok(n.resultat.numero > 0 && LISTE_P.indexOf(await exerciceDe(n.resultat.copie_id)) !== -1, 'exercice de la liste');
      assert.strictEqual((await copiesPromo('etu-p1')).length, 2, 'série jouée en 2 : pas de 3e essai');
      const ligne = await espaceP('etu-p1');
      assert.deepStrictEqual([ligne.faits, ligne.total], [0, LISTE_P.length], 'les copies de promo ne comptent pas dans la liste');
    });

    await test('rang : promo manquée en 2 (copies vides = essais non réussis) → 75 PS ; reprise de la liste', async () => {
      const [c1] = (await copiesPromo('etu-p2')).map((c) => c._id);
      await rendreVide(c1);
      const imm = await suivantP('etu-p2');
      assert.ok(imm.ok, imm.message);
      if (imm.resultat.attente_promo) {
        assert.strictEqual(imm.resultat.message, MSG_ATTENTE, 'pré-correction en cours : simple attente');
        assert.strictEqual(imm.resultat.copie_id, c1);
      }
      const evt1 = await notee(c1);
      assert.strictEqual(evt1.vide, true, 'contrôle : copie vide');
      const n2 = imm.resultat.attente_promo ? await suivantP('etu-p2') : imm;
      assert.deepStrictEqual(n2.resultat.promo, { palier_vise: 'or', essai: 2 });
      await rendreVide(n2.resultat.copie_id);
      await notee(n2.resultat.copie_id);
      const etat = await etatQue('etu-p2', (e) => !e.promo_lancee && e.saison && e.saison.ps === 75);
      assert.ok(etat, 'promo manquée : retour à 75 PS');
      assert.strictEqual(etat.saison.index, 11);
      const n = await suivantP('etu-p2');
      assert.strictEqual(n.resultat.promo, null, 'reprise de la liste');
      assert.ok(n.resultat.numero > 0);
      assert.strictEqual((await copiesPromo('etu-p2')).length, 2);
    });

    await test('rang : trois essais au plus, le même exercice revient, aucune 4e copie', async () => {
      const r = await promo('etu-p3');
      assert.ok(r.ok, r.message);
      const ids = [r.resultat.copie_id];
      await rendreEnt(posteP, ids[0]);
      assert.ok((await notee(ids[0])).s >= 0.6, 'contrôle : essai 1 réussi');
      for (const essai of [2, 3]) {
        const n = await suivantP('etu-p3');
        assert.deepStrictEqual(n.resultat.promo, { palier_vise: 'or', essai }, 'essai ' + essai);
        ids.push(n.resultat.copie_id);
        await rendreVide(n.resultat.copie_id);
        await notee(n.resultat.copie_id);
      }
      const etat = await etatQue('etu-p3', (e) => !e.promo_lancee);
      assert.ok(etat, 'série jouée en 3');
      assert.deepStrictEqual([etat.saison.index, etat.saison.ps], [11, 75], '1 réussite, 2 essais non réussis : promo manquée');
      const promos = await copiesPromo('etu-p3');
      assert.deepStrictEqual(promos.map((c) => c.promo.essai).sort(), [1, 2, 3]);
      for (const id of ids) assert.strictEqual(await exerciceDe(id), 'promo-n4', 'le même exercice, 3 fois au plus');
      const n = await suivantP('etu-p3');
      assert.strictEqual(n.resultat.promo, null, 'pas de 4e copie : la liste reprend');
      assert.strictEqual((await copiesPromo('etu-p3')).length, 3);
    });

    await test('rang : banque insuffisante → repli niveau 3 à 0,75 ; aucune → message ; replaceAssignment refusé ; copie normale en cours → refus', async () => {
      const auDessus = Object.keys(EX_PROMO).filter((id) => EX_PROMO[id] >= 2);
      await E.majChamps('devoir_exercices/promo-n4', { actif: false });
      try {
        const r4 = await promo('etu-p4');
        assert.ok(r4.ok, r4.message);
        const c = await copie(r4.resultat.copie_id);
        assert.deepStrictEqual([c.promo.niveau, c.promo.seuil, c.promo.difficulte], [3, 0.75, 3]);
        assert.strictEqual(EX_PROMO[await exerciceDe(r4.resultat.copie_id)], 3);
        const ligne = await espaceP('etu-p4');
        assert.deepStrictEqual([ligne.faits, ligne.total], [0, LISTE_P.length], 'exercice de niveau 3 tiré en promo : la liste n\'est pas touchée');
        const rp = await E.appeler('replaceAssignment', { copie_id: r4.resultat.copie_id, attribution_id: c.attributions[0].id }, prof.jeton);
        assert.deepStrictEqual([rp.code, rp.message], ['FAILED_PRECONDITION', 'Copie de promotion : retirez-la du jeu dans l\'onglet Rangs']);
        for (const id of auDessus) await E.majChamps('devoir_exercices/' + id, { actif: false });
        const r5 = await promo('etu-p5');
        assert.deepStrictEqual([r5.code, r5.message], ['FAILED_PRECONDITION', MSG_BANQUE]);
        assert.strictEqual((await etatRang(CP, 'etu-p5')).promo_lancee, null, 'refus : rien d\'écrit');
        assert.deepStrictEqual(await copiesPromo('etu-p5'), []);
      } finally {
        for (const id of auDessus) await E.majChamps('devoir_exercices/' + id, { actif: true });
      }
      const n5 = await suivantP('etu-p5');
      assert.strictEqual(n5.resultat.promo, null);
      const refus = await promo('etu-p5');
      assert.deepStrictEqual([refus.code, refus.message], ['FAILED_PRECONDITION', 'Terminez d\'abord votre exercice en cours.']);
    });

    await test('rang : choix adaptatif (classe allumée) → l\'exercice dont E est le plus proche de 0,7', async () => {
      for (const etu of ['etu-p8', 'etu-p9']) await evenementFabrique(etu, 0.5);
      assert.ok((await adminP('rejouer')).ok);
      for (const etu of ['etu-p8', 'etu-p9']) {
        const theta = (await etatRang(CP, etu)).theta.chapitres.ch13.t;
        // b des cases : niveau 1 très facile, niveau 2 à E ≈ 0,7, niveau 3 très difficile.
        const cible = theta - 400 * Math.log10(0.7 / 0.3);
        for (const [niv, b] of [[1, theta - 600], [2, cible], [3, theta + 500]]) {
          await E.ecrire('devoir_rang_cases/ch13_' + niv, { chapitre: '13', niveau: niv, b, n: 5, maj_a: new Date() });
        }
        assert.ok(Math.abs(Rang.attendu(theta, cible) - 0.7) < 0.001, 'contrôle : E = 0,7');
        const n = await suivantP(etu);
        assert.ok(n.ok, n.message);
        assert.strictEqual(await exerciceDe(n.resultat.copie_id), 'promo-n2', etu + ' : 1 exercice sur ' + LISTE_P.length + ' au hasard');
      }
    });

    // ── Fix round 1 (revue de Task 6) ──────────────────────────────────────────
    await test('rang : copie de promo en sorties interdites → l\'incident compte, l\'exercice reste ; au-delà du quota, verrouillage comme toute copie', async () => {
      const m = await E.appeler('updateSession', { session_id: entP.session_id, action: 'regles', regles: { sorties: 'interdites', delai_perte_focus_ms: DELAI, quota_remplacements: 2 } }, prof.jeton);
      assert.ok(m.ok, m.message);
      try {
        await evenementFabrique('etu-p10', 1);
        assert.ok((await adminP('rejouer')).ok);
        const r = await promo('etu-p10');
        assert.ok(r.ok, r.message);
        const id = r.resultat.copie_id;
        const avant = await copie(id);
        assert.strictEqual(avant.regles.sorties, 'interdites', 'contrôle : sorties interdites');
        const exo = await exerciceDe(id);
        const etu = { copieId: id, jeton: posteP.jeton };
        for (const numero of [1, 2]) {
          const s = await sortir(etu, DELAI + 300);
          assert.deepStrictEqual([s.incident, s.effet, s.numero], [true, 'sans_remplacement', numero], 'incident ' + numero);
          const c = await copie(id);
          assert.deepStrictEqual([c.statut, c.changements_utilises, actives(c).map((a) => a.id)], [avant.statut, numero, [avant.attributions[0].id]], 'copie ni verrouillée ni remplacée');
          assert.strictEqual(await exerciceDe(id), exo, 'même exercice');
        }
        const s3 = await sortir(etu, DELAI + 300);
        assert.deepStrictEqual([s3.incident, s3.effet, s3.numero], [true, 'verrouillage', 3], 'quota dépassé : comportement habituel');
        assert.strictEqual((await copie(id)).statut, 'verrouillee');
      } finally {
        await E.appeler('updateSession', { session_id: entP.session_id, action: 'regles', regles: { sorties: 'libres' } }, prof.jeton);
      }
    });

    // Série en cours (essai 1 rendu, non réussi) : l'essai suivant ne peut pas être créé.
    const serieEntamee = async (etu) => {
      await evenementFabrique(etu, 1);
      assert.ok((await adminP('rejouer')).ok);
      const r = await promo(etu);
      assert.ok(r.ok, r.message);
      await rendreVide(r.resultat.copie_id);
      await notee(r.resultat.copie_id);
    };
    const exerciceDeLaListe = async (etu) => {
      const n = await suivantP(etu);
      assert.ok(n.ok, 'jamais bloqué : ' + n.message);
      assert.strictEqual(n.resultat.promo, null);
      assert.ok(n.resultat.numero > 0 && LISTE_P.indexOf(await exerciceDe(n.resultat.copie_id)) !== -1, 'exercice de la liste');
      assert.strictEqual((await copiesPromo(etu)).length, etu === 'etu-p6' ? 0 : 1, 'aucun essai créé');
      assert.ok((await etatRang(CP, etu)).promo_lancee, 'la série reste lancée');
    };

    await test('rang : série en cours, plus aucun exercice au niveau de la promo → startPromotion le dit ; nextTrainingExercise donne un exercice de la liste', async () => {
      await serieEntamee('etu-p11');
      await E.majChamps('devoir_exercices/promo-n4', { actif: false });
      try {
        const p = await promo('etu-p11');
        assert.deepStrictEqual([p.code, p.message], ['FAILED_PRECONDITION', MSG_BANQUE]);
        await exerciceDeLaListe('etu-p11');
      } finally {
        await E.majChamps('devoir_exercices/promo-n4', { actif: true });
      }
    });

    await test('rang : saison fermée en pleine série → startPromotion le dit ; nextTrainingExercise donne un exercice de la liste', async () => {
      await serieEntamee('etu-p12');
      await E.majChamps('devoir_rang_saisons/' + SAISON_P, { etat: 'fermee' });
      try {
        const p = await promo('etu-p12');
        assert.deepStrictEqual([p.code, p.message], ['FAILED_PRECONDITION', MSG_SAISON_FERMEE]);
        await exerciceDeLaListe('etu-p12');
      } finally {
        await E.majChamps('devoir_rang_saisons/' + SAISON_P, { etat: 'ouverte' });
      }
    });

    await test('rang : saison de la promo introuvable → « Pas de saison en cours » ; nextTrainingExercise donne un exercice de la liste', async () => {
      await E.majChamps('devoir_rang/' + CP + '_etu-p6', { promo_lancee: { saison_id: 'saison-disparue', palier_vise: 'or', niveau: 4, seuil: 0.6, a: new Date(Date.now() - 60000) } });
      // Aucune autre saison ouverte : la série reste en vigueur, startPromotion dit pourquoi elle ne peut pas continuer.
      await E.majChamps('devoir_rang_saisons/' + SAISON_P, { etat: 'fermee' });
      try {
        const p = await promo('etu-p6');
        assert.deepStrictEqual([p.code, p.message], ['FAILED_PRECONDITION', 'Pas de saison en cours']);
      } finally {
        await E.majChamps('devoir_rang_saisons/' + SAISON_P, { etat: 'ouverte' });
      }
      // Une autre saison ouverte (I1) : la série est périmée, refus ordinaire de la saison ouverte (sous la porte).
      const p2 = await promo('etu-p6');
      assert.deepStrictEqual([p2.code, p2.message], ['FAILED_PRECONDITION', 'Votre promotion s\'ouvre à 100 PS, en division I.']);
      await exerciceDeLaListe('etu-p6');
    });

    // I1 : une série lancée dans une saison fermée depuis ne bloque pas les promotions de la saison suivante.
    await test('rang : série lancée en saison 1, saison 1 fermée, saison 2 ouverte → nouvelle promo lancée en saison 2 (la série périmée est remplacée)', async () => {
      // etu-p12 : série de la saison 1 entamée (essai 1 manqué), exercice de la liste en cours.
      const avant = await etatRang(CP, 'etu-p12');
      assert.strictEqual(avant.promo_lancee && avant.promo_lancee.saison_id, SAISON_P, 'contrôle : série lancée en saison 1');
      const enCours = (await E.chercher('devoir_copies', 'etudiant_id', 'etu-p12')).docs.find((c) => !c.promo && ['connecte', 'en_cours'].indexOf(c.statut) !== -1);
      assert.ok(enCours, 'contrôle : exercice de la liste en cours');
      await rendreVide(enCours._id);
      await notee(enCours._id);
      const f = await E.appeler('manageRankSeason', { action: 'fermer', classe_id: CP, saison_id: SAISON_P }, prof.jeton);
      assert.ok(f.ok, f.message);
      const o = await E.appeler('manageRankSeason', { action: 'ouvrir', classe_id: CP, chapitre: '13' }, prof.jeton);
      assert.ok(o.ok, o.message);
      const saison2 = o.resultat.saison_id;
      const rg = await E.appeler('manageRankSeason', { action: 'regler', classe_id: CP, saison_id: saison2, reglages: { exercices_attendus: 3, coef_gain: 2, plafond_jour: 20 } }, prof.jeton);
      assert.ok(rg.ok, rg.message);
      // Un exercice réussi en saison 2 (après son ouverture) : porte de l'Or.
      await E.ecrire('devoir_rang_evenements/faux-etu-p12-s2', {
        classe_id: CP, etudiant_id: 'etu-p12', session_id: 'aucune', copie_id: 'faux', exercice_id: 'promo-n2', chapitre: '13', difficulte: 2,
        case_id: 'ch13_2', b_au_moment: 1000, s: 1, source: 'finale', vide: false, promo: null, annule: false,
        rendue_a: new Date(), cree_a: new Date(), maj_a: new Date()
      });
      assert.ok((await adminP('rejouer')).ok);
      // Encore quelques réussites si besoin (le θ d'etu-p12 a monté, le gain d'un exercice baisse).
      let e = await etatRang(CP, 'etu-p12');
      for (let i = 0; i < 6 && e.saison.index < 11; i++) {
        await E.ecrire('devoir_rang_evenements/faux-etu-p12-s2-' + i, Object.assign({}, await evenementRang('faux-etu-p12-s2'), { rendue_a: new Date(), cree_a: new Date(), maj_a: new Date() }));
        assert.ok((await adminP('rejouer')).ok);
        e = await etatRang(CP, 'etu-p12');
      }
      assert.deepStrictEqual([e.saison.saison_id, e.saison.index, e.saison.ps], [saison2, 11, 100], 'contrôle : à la porte en saison 2');
      assert.strictEqual(e.promo_lancee.saison_id, SAISON_P, 'contrôle : série de la saison 1 encore notée');
      const g = await E.appeler('getMyRank', { session_id: entP.session_id, etudiant_id: 'etu-p12' }, posteP.jeton);
      assert.strictEqual(g.resultat.rang.saison.peut_promo.ok, true, 'contrôle : « Lancer ma promo » proposé');
      const p = await promo('etu-p12');
      assert.ok(p.ok, p.message);
      assert.deepStrictEqual(p.resultat.promo, { palier_vise: 'or', essai: 1 });
      const c = await copie(p.resultat.copie_id);
      assert.strictEqual(c.promo.saison_id, saison2, 'copie de promo de la saison 2');
      const apres = await etatRang(CP, 'etu-p12');
      assert.strictEqual(apres.promo_lancee.saison_id, saison2, 'la série périmée est remplacée');
      const n = await suivantP('etu-p12');
      assert.ok(n.ok, n.message);
      assert.deepStrictEqual([n.resultat.copie_id, n.resultat.promo], [p.resultat.copie_id, { palier_vise: 'or', essai: 1 }], 'nextTrainingExercise : la nouvelle copie de promo');
      assert.strictEqual((await promo('etu-p12')).resultat.copie_id, p.resultat.copie_id, 'idempotent');
    });

    await test('rang : série périmée (saison 1 fermée, saison 2 ouverte), sous la porte → refus ordinaire de startPromotion, exercice de la liste', async () => {
      // etu-p11 : série de la saison 1 entamée (essai 1 manqué), sous la porte en saison 2.
      const e = await etatRang(CP, 'etu-p11');
      assert.strictEqual(e.promo_lancee && e.promo_lancee.saison_id, SAISON_P, 'contrôle : série de la saison 1');
      const enCours = (await E.chercher('devoir_copies', 'etudiant_id', 'etu-p11')).docs.find((c) => !c.promo && ['connecte', 'en_cours'].indexOf(c.statut) !== -1);
      if (enCours) { await rendreVide(enCours._id); await notee(enCours._id); }
      const p = await promo('etu-p11');
      assert.deepStrictEqual([p.code, p.message], ['FAILED_PRECONDITION', 'Votre promotion s\'ouvre à 100 PS, en division I.'], 'refus de la saison 2, jamais « saison fermée »');
      const n = await suivantP('etu-p11');
      assert.ok(n.ok, n.message);
      assert.strictEqual(n.resultat.promo, null);
      assert.ok(n.resultat.numero > 0, 'exercice de la liste');
    });
  } finally {
    // C32 : la classe de démonstration est éteinte pour les suites suivantes (avant tout nettoyage :
    // une copie encore dans la file ne peut plus rien écrire).
    await interrupteur({ 'classe-demo': { actif: false, maj_a: new Date() } });
    if (ent) await E.appeler('updateSession', { session_id: ent.session_id, action: 'fermer' }, prof.jeton);
    for (const id of EX_RANG) await E.supprimer('devoir_exercices/' + id);
    // Promotions (Task 6) : la classe à part et sa banque du chapitre 13.
    if ((await E.lire('devoir_classes/classe-promo')).ok) await E.appeler('deleteClass', { classe_id: 'classe-promo' }, prof.jeton);
    for (const id of ['promo-n1-a', 'promo-n1-b', 'promo-n1-c', 'promo-n2', 'promo-n3-a', 'promo-n3-b', 'promo-n3-c', 'promo-n4']) await E.supprimer('devoir_exercices/' + id);
    await E.supprimer('devoir_tentatives/ia_entrainement_' + new Date().toISOString().slice(0, 10));
    // Données de rang créées par la suite : états, événements, saisons, cases.
    for (const col of COLLECTIONS_RANG) {
      for (const d of (await E.lister(col)).docs) await E.supprimer(col + '/' + d._id);
    }
    // Traces anonymes des suppressions de classe-rang : suiteSuppressionDonnees compte les siennes.
    for (const type of ['suppression_etudiant', 'suppression_classe']) {
      for (const ev of (await E.chercher('devoir_evenements', 'type', type)).docs) {
        if (/« Classe des rangs( API| promo)? »/.test(ev.detail || '')) await E.supprimer('devoir_evenements/' + ev._id);
      }
    }
  }
}

async function lancer() {
  const { test, etat } = E.cadre();
  await E.toutEffacer();
  const { prof, exercices, classe, rediges, cours, td } = await E.semer();
  const fausseIa = require('./lib/devoir-fausse-ia.js');
  const serveur = fausseIa.demarrer();
  try {
    // DEVOIR_FONCTIONS_SEULE=dossier : la seule suite des dossiers type examen (mise au point).
    if (process.env.DEVOIR_FONCTIONS_SEULE === 'dossier') { await suiteDossiers(test, prof, exercices); return etat; }
    // DEVOIR_FONCTIONS_SEULE=papier : la seule suite du barème papier (mise au point).
    if (process.env.DEVOIR_FONCTIONS_SEULE === 'papier') { await suitePapier(test, prof, cours, fausseIa); return etat; }
    // DEVOIR_FONCTIONS_SEULE=conversion : la seule conversion des anciens devoirs (mise au point).
    if (process.env.DEVOIR_FONCTIONS_SEULE === 'conversion') { await suiteConversionPapier(test, prof, cours); return etat; }
    // DEVOIR_FONCTIONS_SEULE=lot : la seule pré-correction économique par lot (mise au point).
    if (process.env.DEVOIR_FONCTIONS_SEULE === 'lot') { await suiteLot(test, prof, exercices, fausseIa); return etat; }
    await suiteMvp2(test, prof, exercices, classe);
    await suiteMvp3(test, prof, exercices);
    await suiteRegles(test, prof, exercices);
    await suiteMvp4(test, prof, exercices, fausseIa);
    await suiteFile(test, prof, exercices, fausseIa);
    await suiteLot(test, prof, exercices, fausseIa);
    await suiteRedige(test, prof, rediges, fausseIa);
    await suiteReponseUnique(test, prof, exercices, rediges, fausseIa);
    await suiteQuestionsCours(test, prof, exercices, cours, fausseIa);
    await suiteDossiers(test, prof, exercices);
    await suitePapier(test, prof, cours, fausseIa);
    await suiteConversionPapier(test, prof, cours);
    await suiteTd(test, prof, exercices, td);
    await suiteTdCorrection(test, prof, fausseIa);
    await suiteTdPublication(test, prof, exercices);
    await suiteEntrainement(test, prof, exercices);
    await suiteRang(test, prof, exercices, fausseIa); // allume puis éteint les rangs de la classe de démonstration
    await suiteAttente(test, prof, exercices);   // ses tirages s'ajoutent à l'historique des étudiants
    await suiteNotes(test, prof);                // efface les notes de la classe de démonstration
    await suiteSuppressionDonnees(test, prof, exercices); // ses propres classes, en dernier
  } finally {
    serveur.close();
  }
  return etat;
}

module.exports = { lancer, ouvrirSession, entrer, copie, prive, evenements };
