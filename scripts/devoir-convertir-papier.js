#!/usr/bin/env node
// Conversion des anciens devoirs (évaluations et entraînement) au barème « papier » (2026-12-19).
// Spec : docs/superpowers/specs/2026-12-18-correction-telephone-bareme-papier-design.md (§6.6).
//
//   node scripts/devoir-convertir-papier.js                     → SIMULATION : rapport seul, aucune écriture
//   node scripts/devoir-convertir-papier.js --sauvegarde-dans <dossier>
//                                                               → simulation, rapport écrit aussi dans <dossier>
//   node scripts/devoir-convertir-papier.js --appliquer --sauvegarde-dans <dossier>
//                                                               → sauvegarde JSON complète d'abord, puis écritures
//   Options : --session <id> (répétable : ces séances seulement) · --projet <id>
//
// Cible : l'émulateur si FIRESTORE_EMULATOR_HOST est défini (projet GCLOUD_PROJECT, sinon
// demo-spark-devoir) ; sinon la production, projet par défaut de .firebaserc, avec les identifiants
// ADC (GOOGLE_APPLICATION_CREDENTIALS). firebase-admin est pris dans functions/node_modules.
//
// Ce qui est écrit (rien d'autre) :
//   devoir_copies_prive/{copie}.attributions[a] : bareme (papier), bareme_avant (l'ancien), bareme_papier, plafond ;
//   devoir_copies_prive/{copie}.correction : note_estimee (et note_estimee_avant_papier) ; copie validée :
//     note_finale, points, points_max (et leurs valeurs *_avant_papier) ; conversion_papier (trace) ;
//   devoir_corrections/{a} : finale (convertie), finale_avant_papier, bareme_papier, plafond, conversion_papier.
// Jamais devoir_copies (réponses des étudiants, énoncés), jamais la proposition d'origine (« ia »),
// ni les propositions archivées (ia_precedentes), ni l'historique des modifications. Séances et
// copies TD ignorées. Une copie est convertie en entier (une transaction) ou pas du tout : une
// copie à moitié convertie fausserait sa note (functions/src/correction.ts, noteDesFiches).
// Idempotent : une attribution ou une fiche déjà au barème papier est laissée telle quelle.
// Les rangs de l'entraînement (functions/src/rang.ts) ne sont pas recalculés ici.
'use strict';
const fs = require('fs');
const path = require('path');

const ARRONDI_NOTE = 0.5;        // functions/src/correction.ts
const RESERVATION_MS = 10 * 60000; // pré-correction « en cours » encore valable (correction.ts)
const VERSION = 1;
const COL = { sessions: 'devoir_sessions', copies: 'devoir_copies', prive: 'devoir_copies_prive', corrections: 'devoir_corrections' };

// ── Plan d'une copie (pur, sans Firestore) ──────────────────────────────────────────────────

function arrondi(x) { return Math.round(x * 100) / 100; }
function fichePapier(f) { return !!f && f.bareme_papier === true; }
// Plafond d'une fiche (dossier : 6), lu sur la fiche ou sur sa finale (correction.ts, plafondDe).
function plafondDe(f) {
  if (typeof f.plafond === 'number' && f.plafond > 0) return f.plafond;
  const p = f.finale && f.finale.plafond;
  return typeof p === 'number' && p > 0 ? p : null;
}

// Note sur 20 d'une copie d'après ses fiches : même calcul que functions/src/correction.ts (noteDesFiches).
function noteDesFiches(fiches, M) {
  const comptees = fiches.filter((f) => f.compte_dans_note && f.finale);
  if (fiches.some(fichePapier)) {
    return M.noteSur20Papier(comptees.map((f) => ({ points: f.finale.note, max: f.finale.note_max, plafond: plafondDe(f) })), ARRONDI_NOTE);
  }
  return M.noteSur20Ponderee(comptees.map((f) => ({ points: f.finale.note, max: f.finale.note_max, cours: f.cours === true })), ARRONDI_NOTE);
}

// Points et maximum après plafond (correction.ts, lignesPapier) : ceux qu'écrit validateCorrection.
function pointsPapier(fiches) {
  const lignes = fiches.filter((f) => f.compte_dans_note && f.finale).map((f) => {
    const points = f.finale.note || 0;
    const max = f.finale.note_max || 0;
    const plafond = plafondDe(f);
    return plafond && max > 0 ? { points: arrondi(points * plafond / max), max: plafond } : { points, max };
  });
  return { points: arrondi(lignes.reduce((t, l) => t + l.points, 0)), points_max: arrondi(lignes.reduce((t, l) => t + l.max, 0)) };
}

function nombreOuNull(x) { return typeof x === 'number' && isFinite(x) ? x : null; }

// Critère papier attendu : démarche d'un calcul (methode, calcul, resultat, unite, préfixés qN_ en
// dossier) en oui/non, élément rédigé ou question de cours (qN) en paliers, « Choix des données »
// d'un dossier. Tout autre critère vient d'un barème propre ramené sur 5 (lecture de diagramme,
// ancien critère « analyse »…) : à vérifier par l'enseignant au rapport.
const RE_DEMARCHE = /^(?:q\d+_)?(methode|calcul|resultat|unite)$/;
function critereConnu(c, pa) {
  if (!c) return false;
  if (c.surlignage === true) return !!pa.dossier && c.echelle === 'oui_non';
  if (RE_DEMARCHE.test(String(c.id || ''))) return c.echelle === 'oui_non';
  return c.nature === 'element' && c.echelle === 'paliers';
}

// Ce qu'il faut écrire pour une copie : null si rien (copie TD, déjà au barème papier, sans
// partie privée). Sinon { attributions, fiches, correction, anomalies } ; avec des anomalies, la
// copie ne doit pas être écrite (elle reste entière à l'ancien barème, listée dans le rapport).
// copie : devoir_copies ; prive : devoir_copies_prive ; fiches : devoir_corrections de la copie.
function planifierCopie(copie, prive, fiches, M) {
  if (!copie || copie.type === 'td' || !prive) return null;
  const pas = prive.attributions || {};
  const anomalies = [];
  const attributions = {};   // id → { bareme, bareme_avant, plafond } à écrire
  const inhabituels = [];    // exercices convertis dont le barème papier sort de l'ensemble connu
  const baremes = {};        // id → { ancien, papier: { bareme, plafond } }
  Object.keys(pas).sort().forEach((id) => {
    const pa = pas[id] || {};
    if (pa.type === 'td') return;
    const opts = { cours: !!pa.cours, dossier: !!pa.dossier };
    if (pa.bareme_papier === true || M.estBaremePapier(pa.bareme)) {
      baremes[id] = { ancien: Array.isArray(pa.bareme_avant) ? pa.bareme_avant : null, papier: { bareme: pa.bareme, plafond: nombreOuNull(pa.plafond) } };
      return;
    }
    if (!Array.isArray(pa.bareme) || !pa.bareme.length) { anomalies.push('exercice ' + id + ' : aucun barème figé'); return; }
    const papier = M.baremePapier(pa.bareme, opts);
    attributions[id] = { bareme: papier.bareme, bareme_avant: pa.bareme, plafond: papier.plafond };
    const hors = papier.bareme.filter((c) => !critereConnu(c, pa));
    if (hors.length) {
      inhabituels.push({
        attribution_id: id, exercice_id: pa.exercice_id || null, titre: pa.titre || '',
        criteres: hors.map((c) => {
          const avant = pa.bareme.find((x) => x && x.id === c.id);
          return { id: c.id, label: c.label || c.id, points: c.points, echelle: c.echelle, points_avant: avant ? avant.points : null };
        }),
        total_papier: arrondi(papier.bareme.reduce((t, c) => t + (c.points || 0), 0))
      });
    }
    baremes[id] = { ancien: pa.bareme, papier };
  });

  const aConvertir = [];
  const apres = [];
  (fiches || []).forEach((f) => {
    const id = f.attribution_id || f._id;
    if (f.type === 'td' || fichePapier(f)) { apres.push(f); return; }
    const b = baremes[id];
    if (!b) { anomalies.push('fiche ' + id + ' : aucun exercice correspondant dans la partie privée'); apres.push(f); return; }
    if (!b.ancien) { anomalies.push('fiche ' + id + ' : ancien barème introuvable (bareme_avant)'); apres.push(f); return; }
    // Correction réelle : proposition de l'IA, retouche de l'enseignant ou copie validée. Sinon
    // (erreur de pré-correction, exercice non noté, fiche préparée « sans IA ») : rien n'a été jugé,
    // la fiche repart sans choix, comme une fiche papier sans proposition.
    const corrigee = !!f.ia || (Array.isArray(f.modifications) && f.modifications.length > 0) || f.statut === 'validee';
    const finale = M.convertirFinalePapier(corrigee ? f.finale : null, corrigee && f.ia ? f.ia.criteres : null, b.ancien, b.papier);
    if (corrigee) {
      const sans = finale.criteres.filter((c) => c.choix === null).map((c) => c.critere_id);
      if (sans.length) anomalies.push('fiche ' + id + ' : critère(s) sans correspondance dans l\'ancienne correction (' + sans.join(', ') + ')');
    }
    const plafond = nombreOuNull(b.papier.plafond);
    aConvertir.push({ id: f._id || id, finale, finale_avant_papier: f.finale === undefined ? null : f.finale, plafond, vide: !corrigee });
    apres.push(Object.assign({}, f, { finale, bareme_papier: true, plafond }));
  });

  if (!Object.keys(attributions).length && !aConvertir.length && !anomalies.length) return null;

  // Notes : seulement si des fiches changent, et seulement celles qui existent déjà (une copie
  // préparée « sans IA » n'a pas de note estimée tant que l'enseignant n'a rien choisi).
  let correction = null;
  const corr = prive.correction || null;
  if (aConvertir.length && corr) {
    const note = noteDesFiches(apres, M);
    correction = {};
    if (typeof corr.note_estimee === 'number') Object.assign(correction, { note_estimee: note, note_estimee_avant_papier: corr.note_estimee });
    if (corr.statut === 'validee') {
      const p = pointsPapier(apres);
      Object.assign(correction, {
        note_finale: note, note_finale_avant_papier: nombreOuNull(corr.note_finale),
        points: p.points, points_max: p.points_max,
        points_avant_papier: nombreOuNull(corr.points), points_max_avant_papier: nombreOuNull(corr.points_max)
      });
    }
    if (!Object.keys(correction).length) correction = null;
  }
  return { attributions, fiches: aConvertir, correction, anomalies, inhabituels };
}

// ── Sauvegarde : valeurs Firestore en JSON typé (dates, références…), relisible pour restaurer ──

function encodeurFirestore(T) {
  function encoder(v) {
    if (v === null || v === undefined) return null;
    if (T.Timestamp && v instanceof T.Timestamp) return { __type: 'timestamp', seconds: v.seconds, nanoseconds: v.nanoseconds };
    if (T.GeoPoint && v instanceof T.GeoPoint) return { __type: 'geopoint', latitude: v.latitude, longitude: v.longitude };
    if (T.DocumentReference && v instanceof T.DocumentReference) return { __type: 'reference', path: v.path };
    if (Buffer.isBuffer(v) || v instanceof Uint8Array) return { __type: 'bytes', base64: Buffer.from(v).toString('base64') };
    if (v instanceof Date) return { __type: 'date', iso: v.toISOString() };
    if (Array.isArray(v)) return v.map(encoder);
    if (typeof v === 'object') {
      const o = {};
      Object.keys(v).sort().forEach((k) => { o[k] = encoder(v[k]); });
      return o;
    }
    return v;
  }
  return encoder;
}

function fr(x) {
  if (typeof x !== 'number') return '—';
  return String(Math.round(x * 100) / 100).replace('.', ',');
}

// ── Exécution ──────────────────────────────────────────────────────────────────────────────

function lireArgs(argv) {
  const o = { appliquer: false, sauvegarde: null, sessions: [], projet: null, aide: false };
  const valeur = (i, nom) => {
    const v = argv[i];
    if (!v || /^--/.test(v)) throw new Error(nom + ' : valeur attendue.');
    return v;
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--appliquer') o.appliquer = true;
    else if (a === '--sauvegarde-dans') o.sauvegarde = valeur(++i, a);
    else if (a === '--session') o.sessions.push(valeur(++i, a));
    else if (a === '--projet') o.projet = valeur(++i, a);
    else if (a === '--aide' || a === '--help' || a === '-h') o.aide = true;
    else throw new Error('option inconnue : ' + a);
  }
  return o;
}

function projetParDefaut() {
  const rc = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '.firebaserc'), 'utf8'));
  const p = rc && rc.projects && rc.projects.default;
  if (!p) throw new Error('.firebaserc : projet par défaut introuvable.');
  return p;
}

function horodatage(d) { return d.toISOString().replace(/\.\d+Z$/, 'Z').replace(/:/g, '-'); }

// Écrit un fichier sans jamais en remplacer un, et le force sur le disque avant de rendre la main.
function ecrireFichierSur(chemin, contenu) {
  const fd = fs.openSync(chemin, 'wx');
  try {
    fs.writeSync(fd, contenu);
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
}

function texteRapport(r) {
  const L = [];
  L.push('Conversion au barème papier — ' + (r.appliquer ? 'APPLICATION' : 'SIMULATION (aucune écriture)'));
  L.push('Cible : ' + r.cible);
  L.push('Date : ' + r.date);
  if (r.sauvegarde) L.push('Sauvegarde : ' + r.sauvegarde);
  L.push('Séances lues : ' + r.totaux.seances + ' (TD ignorées : ' + r.totaux.seances_td + ') · copies lues : ' + r.totaux.copies_lues +
    ' (TD ignorées : ' + r.totaux.copies_td + ', déjà au barème papier ou sans rien à convertir : ' + r.totaux.copies_sans_objet + ')');
  L.push('');
  let seance = null;
  r.copies.forEach((c) => {
    if (c.session_id !== seance) {
      seance = c.session_id;
      L.push('[' + (c.session_type || 'evaluation') + '] ' + (c.session_titre || '(sans titre)') + ' — séance ' + c.session_id);
    }
    const notes = [];
    if (c.note_estimee_avant !== undefined || c.note_estimee_apres !== undefined) notes.push('note estimée ' + fr(c.note_estimee_avant) + ' → ' + fr(c.note_estimee_apres));
    if (c.note_finale_apres !== undefined) notes.push('NOTE VALIDÉE ' + fr(c.note_finale_avant) + ' → ' + fr(c.note_finale_apres) + ' / 20');
    L.push('  ' + (c.nom || c.etudiant_id || '?') + ' — copie ' + c.copie_id + ' (' + (c.statut_copie || '?') + ', correction ' + (c.statut_correction || 'aucune') + ')' +
      ' — barèmes ' + c.baremes + ', fiches ' + c.fiches + (c.fiches_vides ? ' (dont ' + c.fiches_vides + ' sans choix)' : '') +
      (notes.length ? ' — ' + notes.join(' ; ') : '') + ' — ' + c.etat);
    (c.anomalies || []).forEach((a) => L.push('      ! ' + a));
    if (c.erreur) L.push('      ! ' + c.erreur);
  });
  if (!r.copies.length) L.push('  (aucune copie à convertir)');
  L.push('');
  L.push('Barèmes papier inhabituels (critère hors démarche 2/1/1/1, élément, question de cours, données de dossier : barème propre ramené sur 5) : ' + r.baremes_inhabituels.length);
  r.baremes_inhabituels.forEach((x) => {
    L.push('  ' + (x.nom || '?') + ' — copie ' + x.copie_id + ' — exercice ' + (x.exercice_id || x.attribution_id) + (x.titre ? ' « ' + x.titre + ' »' : '') + ' (barème papier total ' + fr(x.total_papier) + ') : ' +
      x.criteres.map((c) => c.label + ' [' + c.id + '] ' + fr(c.points) + ' pt (avant ' + fr(c.points_avant) + ')').join(' ; '));
  });
  L.push('');
  const t = r.totaux;
  L.push('Totaux : copies ' + (r.appliquer ? 'converties ' + t.converties : 'à convertir ' + t.a_convertir) +
    ' · barèmes ' + t.baremes + ' · fiches ' + t.fiches + ' (dont ' + t.fiches_vides + ' sans choix) · notes validées recalculées ' + t.notes_validees +
    ' · copies non converties ' + t.non_converties);
  L.push('Rangs de l\'entraînement : non recalculés par ce script (' + t.entrainement_notes + ' copie(s) d\'entraînement dont la note change ; rangs allumés pour la Classe TEST seulement).');
  return L.join('\n') + '\n';
}

async function principal() {
  let o;
  try { o = lireArgs(process.argv.slice(2)); } catch (e) { console.error('Erreur : ' + e.message); return 2; }
  if (o.aide) { console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 26).map((l) => l.replace(/^\/\/ ?/, '')).join('\n')); return 0; }
  if (o.appliquer && !o.sauvegarde) { console.error('Refus : --appliquer exige --sauvegarde-dans <dossier existant> (sauvegarde complète avant toute écriture).'); return 2; }
  if (o.sauvegarde) {
    let ok = false;
    try { ok = fs.statSync(o.sauvegarde).isDirectory(); } catch (e) { ok = false; }
    if (!ok) { console.error('Refus : le dossier de sauvegarde n\'existe pas : ' + o.sauvegarde); return 2; }
  }

  const M = require('../js/devoir/devoirEngine.js');
  const F = path.join(__dirname, '..', 'functions', 'node_modules');
  const { initializeApp, applicationDefault } = require(require.resolve('firebase-admin/app', { paths: [F] }));
  const FS = require(require.resolve('firebase-admin/firestore', { paths: [F] }));
  const emulateur = process.env.FIRESTORE_EMULATOR_HOST || '';
  const projet = o.projet || (emulateur ? (process.env.GCLOUD_PROJECT || 'demo-spark-devoir') : projetParDefaut());
  initializeApp(emulateur ? { projectId: projet } : { credential: applicationDefault(), projectId: projet });
  const db = FS.getFirestore();
  const cible = emulateur ? 'ÉMULATEUR ' + emulateur + ' (projet ' + projet + ')' : 'PRODUCTION (projet ' + projet + ')';
  console.log('Cible : ' + cible + ' · mode : ' + (o.appliquer ? 'APPLICATION' : 'SIMULATION (aucune écriture)'));
  const encoder = encodeurFirestore(FS);
  const empreinte = (data) => JSON.stringify(encoder(data === undefined ? null : data));

  // 1. Lecture de tout ce qui pourrait changer.
  let sessions;
  if (o.sessions.length) {
    sessions = [];
    for (const id of o.sessions) {
      const s = await db.collection(COL.sessions).doc(id).get();
      if (!s.exists) { console.error('Refus : séance introuvable : ' + id); return 2; }
      sessions.push(s);
    }
  } else {
    sessions = (await db.collection(COL.sessions).get()).docs.slice().sort((a, b) => a.id < b.id ? -1 : 1);
  }
  const maintenant = new Date();
  const rapport = {
    appliquer: o.appliquer, cible, projet, date: maintenant.toISOString(), sauvegarde: null, copies: [], baremes_inhabituels: [],
    totaux: { seances: sessions.length, seances_td: 0, copies_lues: 0, copies_td: 0, copies_sans_objet: 0, a_convertir: 0, converties: 0,
      baremes: 0, fiches: 0, fiches_vides: 0, notes_validees: 0, non_converties: 0, entrainement_notes: 0 }
  };
  const travaux = [];
  for (const s of sessions) {
    const session = s.data() || {};
    if (session.type === 'td') { rapport.totaux.seances_td++; continue; }
    const copies = (await db.collection(COL.copies).where('session_id', '==', s.id).get()).docs.slice().sort((a, b) => a.id < b.id ? -1 : 1);
    for (const cs of copies) {
      rapport.totaux.copies_lues++;
      const copie = cs.data() || {};
      if (copie.type === 'td') { rapport.totaux.copies_td++; continue; }
      const ps = await db.collection(COL.prive).doc(cs.id).get();
      const fs_ = (await db.collection(COL.corrections).where('copie_id', '==', cs.id).get()).docs.slice().sort((a, b) => a.id < b.id ? -1 : 1);
      const prive = ps.exists ? ps.data() : null;
      const plan = planifierCopie(Object.assign({ id: cs.id }, copie), prive, fs_.map((d) => Object.assign({ _id: d.id }, d.data())), M);
      if (!plan) { rapport.totaux.copies_sans_objet++; continue; }
      // Pré-correction en cours sur cette copie : elle écrirait des fiches à l'ancien barème après nous.
      const pc = (prive && prive.pre_correction) || {};
      const depuis = pc.depuis && typeof pc.depuis.toMillis === 'function' ? pc.depuis.toMillis() : 0;
      if (pc.etat === 'en_cours' && Date.now() - depuis < RESERVATION_MS) plan.anomalies.push('pré-correction en cours : relancer le script dans quelques minutes');
      const corr = (prive && prive.correction) || {};
      const ligne = {
        session_id: s.id, session_titre: session.titre || '', session_type: session.type || 'evaluation',
        copie_id: cs.id, nom: copie.nom || '', etudiant_id: copie.etudiant_id || '', statut_copie: copie.statut || '', statut_correction: corr.statut || null,
        baremes: Object.keys(plan.attributions).length, fiches: plan.fiches.length, fiches_vides: plan.fiches.filter((f) => f.vide).length,
        anomalies: plan.anomalies.slice(), etat: plan.anomalies.length ? 'NON CONVERTIE (anomalie)' : (o.appliquer ? 'en attente' : 'À CONVERTIR')
      };
      if (plan.correction && 'note_estimee' in plan.correction) { ligne.note_estimee_avant = plan.correction.note_estimee_avant_papier; ligne.note_estimee_apres = plan.correction.note_estimee; }
      if (plan.correction && 'note_finale' in plan.correction) { ligne.note_finale_avant = plan.correction.note_finale_avant_papier; ligne.note_finale_apres = plan.correction.note_finale; }
      rapport.copies.push(ligne);
      (plan.inhabituels || []).forEach((x) => rapport.baremes_inhabituels.push(Object.assign({ session_id: s.id, session_titre: session.titre || '', copie_id: cs.id, nom: copie.nom || '' }, x)));
      travaux.push({ ref: cs.ref, priveRef: ps.ref, session: s, copie: cs, prive: ps, fiches: fs_, plan, ligne });
    }
  }

  // 2. Sauvegarde complète des documents concernés, écrite et forcée sur le disque AVANT toute écriture.
  const base = o.sauvegarde ? path.join(o.sauvegarde, 'conversion-papier-' + horodatage(maintenant) + (o.appliquer ? '' : '-simulation')) : null;
  const aEcrire = travaux.filter((t) => !t.plan.anomalies.length);
  if (o.appliquer) {
    const docs = {};
    const garder = (snap) => { docs[snap.ref.path] = snap.exists ? encoder(snap.data()) : null; };
    travaux.forEach((t) => { garder(t.session); garder(t.copie); garder(t.prive); t.fiches.forEach(garder); });
    const sauvegarde = { cree_a: maintenant.toISOString(), projet, cible, script: 'scripts/devoir-convertir-papier.js', version: VERSION,
      note: 'Documents tels qu\'ils étaient avant la conversion (valeurs Firestore typées : __type timestamp, reference, bytes, geopoint). devoir_copies et devoir_sessions : copie de sécurité, jamais écrits.',
      documents: docs };
    const chemin = base + '-sauvegarde.json';
    try {
      ecrireFichierSur(chemin, JSON.stringify(sauvegarde, null, 1));
      const relu = JSON.parse(fs.readFileSync(chemin, 'utf8'));
      if (Object.keys(relu.documents).length !== Object.keys(docs).length) throw new Error('sauvegarde relue incomplète');
    } catch (e) {
      console.error('Refus : sauvegarde impossible (' + e.message + ') — aucune écriture faite.');
      return 2;
    }
    rapport.sauvegarde = chemin;
    console.log('Sauvegarde écrite : ' + chemin + ' (' + Object.keys(docs).length + ' documents)');
    if (!emulateur && aEcrire.length) {
      console.log('PRODUCTION : écritures dans 5 secondes (Ctrl+C pour annuler)…');
      await new Promise((r) => setTimeout(r, 5000));
    }
  }

  // 3. Écritures : une transaction par copie, sur des documents relus identiques à la sauvegarde.
  for (const t of travaux) {
    const plan = t.plan;
    const l = t.ligne;
    if (plan.anomalies.length) { rapport.totaux.non_converties++; continue; }
    const compter = () => {
      rapport.totaux.baremes += l.baremes;
      rapport.totaux.fiches += l.fiches;
      rapport.totaux.fiches_vides += l.fiches_vides;
      if (l.note_finale_apres !== undefined && l.note_finale_apres !== l.note_finale_avant) rapport.totaux.notes_validees++;
      if (l.session_type === 'entrainement' && ((l.note_estimee_apres !== l.note_estimee_avant) || (l.note_finale_apres !== l.note_finale_avant))) rapport.totaux.entrainement_notes++;
    };
    if (!o.appliquer) { rapport.totaux.a_convertir++; compter(); continue; }
    try {
      await db.runTransaction(async (tx) => {
        const p = await tx.get(t.priveRef);
        const f = await tx.get(db.collection(COL.corrections).where('copie_id', '==', t.copie.id));
        const lus = f.docs.slice().sort((a, b) => a.id < b.id ? -1 : 1);
        const identique = p.exists === t.prive.exists && empreinte(p.data()) === empreinte(t.prive.data()) &&
          lus.length === t.fiches.length && lus.every((d, i) => d.id === t.fiches[i].id && empreinte(d.data()) === empreinte(t.fiches[i].data()));
        if (!identique) throw Object.assign(new Error('copie modifiée depuis la lecture : non convertie, relancer le script'), { conflit: true });
        const a = FS.Timestamp.fromDate(maintenant);
        const champs = [];
        Object.keys(plan.attributions).forEach((id) => {
          const x = plan.attributions[id];
          champs.push(new FS.FieldPath('attributions', id, 'bareme'), x.bareme,
            new FS.FieldPath('attributions', id, 'bareme_avant'), x.bareme_avant,
            new FS.FieldPath('attributions', id, 'bareme_papier'), true,
            new FS.FieldPath('attributions', id, 'plafond'), x.plafond);
        });
        Object.keys(plan.correction || {}).forEach((k) => champs.push(new FS.FieldPath('correction', k), plan.correction[k]));
        champs.push(new FS.FieldPath('conversion_papier'), { a, version: VERSION, baremes: l.baremes, fiches: l.fiches });
        tx.update(t.priveRef, champs[0], champs[1], ...champs.slice(2));
        plan.fiches.forEach((x) => {
          tx.update(db.collection(COL.corrections).doc(x.id), {
            finale: x.finale, finale_avant_papier: x.finale_avant_papier, bareme_papier: true, plafond: x.plafond,
            conversion_papier: { a, version: VERSION, sans_choix: x.vide }, updated_at: a
          });
        });
      });
      l.etat = 'CONVERTIE';
      rapport.totaux.converties++;
      compter();
    } catch (e) {
      l.etat = e.conflit ? 'NON CONVERTIE (modifiée pendant la conversion)' : 'ÉCHEC';
      l.erreur = e.message;
      rapport.totaux.non_converties++;
    }
  }

  // 4. Rapport : console, et fichiers .txt / .json à côté de la sauvegarde (jamais envoyé ailleurs).
  const texte = texteRapport(rapport);
  console.log('\n' + texte);
  if (base) {
    ecrireFichierSur(base + '-rapport.txt', texte);
    ecrireFichierSur(base + '-rapport.json', JSON.stringify(rapport, null, 1));
    console.log('Rapport écrit : ' + base + '-rapport.txt et .json');
  }
  return rapport.totaux.non_converties ? 3 : 0;
}

module.exports = { planifierCopie, noteDesFiches, pointsPapier, encodeurFirestore, lireArgs };

if (require.main === module) {
  principal().then((code) => { process.exitCode = code; }, (e) => { console.error('Erreur : ' + (e && e.stack || e)); process.exitCode = 1; });
}
