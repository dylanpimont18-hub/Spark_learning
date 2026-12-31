// File d'attente de la pré-correction (2026-12-08) : le serveur pré-corrige sans navigateur ouvert.
//
//   devoir_file/{id} : { copie_id, session_id, etat, origine, essais, message, created_at, maj_a,
//                        traitement_a (début du traitement par traiterFile), pause_jour, pause_plafond }
//     etat : en_file (à traiter) · en_pause (plafond du jour atteint) · echec (abandonnée)
//
// - onCopieEcrite : une copie vient d'être rendue → si la séance est une évaluation à
//   pré-correction automatique et que toute la classe a rendu, ses copies entrent dans la file.
// - traiterFile : chaque document créé dans la file pré-corrige une copie (une exécution par copie),
//   une fois arrivée la dernière saisie de sa page (attendreDerniereSaisie).
// - balayerDevoirs : toutes les 5 minutes, fige les copies au temps écoulé (personne n'a d'écran
//   ouvert), relance les copies en pause ou restées en plan, relève les lots de la pré-correction
//   « économique » (correction.ts, releverLots).
// - queuePreCorrection : les boutons de l'enseignant déposent des copies dans la même file.
//
// Collection serveur seule : aucune règle Firestore ne l'ouvre. L'état lisible par le panneau
// enseignant est recopié dans devoir_copies_prive.pre_correction.
import { onDocumentWritten, onDocumentCreated } from 'firebase-functions/v2/firestore';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { onCall } from 'firebase-functions/v2/https';
import { defineSecret } from 'firebase-functions/params';
import {
  db, COL, REGION, OPTIONS, GRACE_MS, DELAI_BROUILLONS_FIN_MS, finBrouillonsTardifs, Donnees, HttpsError, FieldValue,
  exigerEnseignant, estActive, millis, STATUTS_RENDUS, estReveil, REVEIL, Timestamp, jourIa
} from './commun';
import { finaliserExpirees, finCommune } from './session';

// Même secret que runPreCorrection (correction.ts), déclaré ici pour ne pas charger correction.ts
// au démarrage de ce module (import circulaire avec session.ts).
const CLE_IA = defineSecret('ANTHROPIC_API_KEY');

const COPIES_MAX_PAR_APPEL = 200;
const ESSAIS_MAX = 3;
// Un document dont le traitement a commencé (traitement_a) depuis plus longtemps que le délai d'une
// exécution (540 s) est en plan : relancé, essai compté (trois au plus, puis « echec »).
const EN_PLAN_MS = 15 * 60000;
// Un document jamais commencé attend son tour (au plus 2 exécutions à la fois) : il n'est jamais
// mis en échec ; au-delà de ce délai, il est seulement redéposé, sans compter d'essai (déclenchement
// perdu). Un document créé avant le champ traitement_a est traité de même.
const ATTENTE_RELANCE_MS = 60 * 60000;

// Chargé au premier usage : correction.ts importe session.ts, qui importe ce module.
// eslint-disable-next-line @typescript-eslint/no-var-requires
function correction(): any { return require('./correction'); }

function estRendue(c: Donnees): boolean { return STATUTS_RENDUS.indexOf(c.statut) !== -1; }

// Pure. Copies à pré-corriger maintenant pour une évaluation à pré-correction automatique.
// - Tant que le temps court et que la séance est ouverte : rien, sauf si toutes les copies
//   démarrées sont rendues (une copie verrouillée peut encore être déverrouillée : on attend).
// - Séance fermée ou temps écoulé : les copies rendues et les copies verrouillées.
// Une copie en salle d'attente (jamais démarrée) ne compte pas.
export function copiesADeclencher(session: Donnees, copies: Donnees[], maintenant: number): Donnees[] {
  if (!session || session.type === 'td' || session.pre_correction_auto !== true) return [];
  // Entraînement : chaque exercice rendu part seul (onCopieEcrite) ; ici, à la fermeture ou au
  // balayage, toutes les copies rendues ou verrouillées qui n'y sont pas encore.
  if (session.type === 'entrainement') return copies.filter((c) => estRendue(c) || (c.statut === 'verrouillee' && session.statut !== 'ouverte'));
  if (!session.lancee_a) return [];
  const demarrees = copies.filter((c) => c.statut !== 'en_attente');
  const rendues = demarrees.filter(estRendue);
  const finie = session.statut === 'terminee' || session.statut === 'archivee' || maintenant > finCommune(session) + GRACE_MS;
  if (finie) return demarrees.filter((c) => estRendue(c) || c.statut === 'verrouillee');
  return rendues.length > 0 && rendues.length === demarrees.length ? rendues : [];
}

function etatPrive(etat: string, message: string | null): Donnees {
  return { pre_correction: { etat, message, depuis: null, maj_a: FieldValue.serverTimestamp() } };
}

// Dépose des copies dans la file. Sautées : copie déjà dans la file, copie validée ; en mode
// automatique, toute copie qui a déjà une correction (pré-corrigée ou préparée à la main).
// forcer (2026-12-18, « Relancer avec les consignes actuelles ») : la copie est pré-corrigée de nouveau
// même si elle l'est déjà ; preCorrigerCopie archive l'ancienne proposition et ne refait que les fiches
// faites avec d'autres consignes (jamais une fiche validée ou modifiée à la main).
// Copie dont un lot est parti (pré-correction économique, « en_lot ») : sautée, le balayage écrira ses
// fiches ; immediat : elle est pré-corrigée tout de suite quand même.
// Vérification et dépôt dans une même transaction (partie privée et demandes de la copie relues) :
// deux dépôts simultanés de la même copie (déclencheur et bouton, double clic) n'en créent qu'un.
export async function mettreEnFile(copies: { id: string; session_id: string }[], origine: 'auto' | 'manuel', forcer = false, immediat = false): Promise<number> {
  let n = 0;
  for (const c of copies) {
    const priveRef = db().collection(COL.prive).doc(c.id);
    const demandes = db().collection(COL.file).where('copie_id', '==', c.id);
    const depose = await db().runTransaction(async (tx) => {
      const [ps, dans] = await Promise.all([tx.get(priveRef), tx.get(demandes)]);
      const prive = (ps.data() || {}) as Donnees;
      const corr = prive.correction || null;
      if (corr && (origine === 'auto' || corr.statut === 'validee')) return false;
      if (!immediat && prive.pre_correction && prive.pre_correction.etat === 'en_lot') return false;
      // Automatique : un document en échec ou en pause est repris par le balayage, pas ici.
      if (dans.docs.some((doc) => origine === 'auto' || doc.data().etat === 'en_file')) return false;
      dans.docs.forEach((doc) => tx.delete(doc.ref));
      tx.set(db().collection(COL.file).doc(), {
        copie_id: c.id, session_id: c.session_id, etat: 'en_file', origine, essais: 1, message: null,
        forcer: forcer === true, immediat: immediat === true,
        created_at: FieldValue.serverTimestamp(), maj_a: FieldValue.serverTimestamp()
      });
      tx.set(priveRef, etatPrive('en_file', null), { merge: true });
      return true;
    });
    if (depose) n++;
  }
  return n;
}

// Regarde si la séance est prête et dépose ses copies. Sans effet pour un TD, une séance sans
// pré-correction automatique, ou une classe qui compose encore.
export async function declencherSession(sessionId: string): Promise<number> {
  const s = await db().collection(COL.sessions).doc(sessionId).get();
  if (!s.exists) return 0;
  const session = s.data() as Donnees;
  if (session.type === 'td' || session.pre_correction_auto !== true) return 0;
  const snap = await db().collection(COL.copies).where('session_id', '==', sessionId).get();
  const copies = snap.docs.map((doc) => Object.assign({ id: doc.id }, doc.data()) as Donnees);
  const cibles = copiesADeclencher(session, copies, Date.now());
  return mettreEnFile(cibles.map((c) => ({ id: c.id, session_id: sessionId })), 'auto');
}

// Une copie passe à « rendue » : la classe a-t-elle fini ?
export const onCopieEcrite = onDocumentWritten({ document: COL.copies + '/{copieId}', region: REGION, maxInstances: 5 }, async (event) => {
  const apres = event.data && event.data.after.exists ? event.data.after.data() as Donnees : null;
  const avant = event.data && event.data.before.exists ? event.data.before.data() as Donnees : null;
  if (!apres || !estRendue(apres) || apres.type === 'td') return;
  if (avant && avant.statut === apres.statut) return;
  // Entraînement : seulement cet exercice (relire toute la séance à chaque rendu coûterait cher).
  if (apres.type === 'entrainement') {
    await mettreEnFile([{ id: event.params.copieId, session_id: apres.session_id }], 'auto');
    return;
  }
  await declencherSession(apres.session_id);
});

// Copie close par le temps ou par l'enseignant avant que sa page ait rendu : la dernière saisie
// de la page peut encore arriver (submitCopy, DELAI_BROUILLONS_FIN_MS). La pré-correction attend
// qu'elle soit arrivée (rendu_par_la_page) ou que le délai soit passé, pour ne jamais corriger une
// copie incomplète. Vaut pour la file automatique comme pour les boutons de l'enseignant. Le délai
// étant une heure fixe, l'attente ne coûte qu'une fois, au plus ~90 s, même pour toute une classe.
const ATTENTE_MAX_MS = DELAI_BROUILLONS_FIN_MS + 30000;
export async function attendreDerniereSaisie(copieId: string): Promise<void> {
  const debut = Date.now();
  for (;;) {
    const snap = await db().collection(COL.copies).doc(copieId).get();
    const reste = snap.exists ? finBrouillonsTardifs(snap.data()) - Date.now() : 0;
    if (reste <= 0 || Date.now() - debut > ATTENTE_MAX_MS) return;
    await new Promise((r) => setTimeout(r, Math.min(5000, reste + 500)));
  }
}

// Pré-corrige la copie d'un document de la file. Aucune reprise automatique par la plateforme :
// le balayage relance ce qui est resté en plan, trois essais au plus.
export const traiterFile = onDocumentCreated({
  document: COL.file + '/{id}', region: REGION, secrets: [CLE_IA], timeoutSeconds: 540, memory: '512MiB', maxInstances: 2
}, async (event) => {
  if (!event.data) return;
  const ref = event.data.ref;
  // Le document est relu au début du traitement, et son début noté (traitement_a), dans une même
  // transaction : une demande retirée ou remplacée entre-temps (relance, copie supprimée), déjà
  // traitée ou en cours de traitement (événement livré deux fois) est ignorée. Le balayage juge
  // « en plan » une demande d'après ce début, jamais d'après sa création.
  const d = await db().runTransaction(async (tx) => {
    const lu = await tx.get(ref);
    const x = lu.exists ? lu.data() as Donnees : null;
    if (!x || x.etat !== 'en_file' || !x.copie_id) return null;
    if (x.traitement_a && Date.now() - millis(x.traitement_a) < EN_PLAN_MS) return null;
    tx.update(ref, { traitement_a: Timestamp.now(), maj_a: FieldValue.serverTimestamp() });
    return x;
  });
  if (!d) return;
  try {
    await attendreDerniereSaisie(d.copie_id);
    await correction().preCorrigerCopie(d.copie_id, { forcer: d.forcer === true, immediat: d.immediat === true });
    await ref.delete();
  } catch (e) {
    // Copie supprimée entre-temps (note, devoir, étudiant ou classe effacés) : rien à signaler,
    // et surtout rien à réécrire, sinon une partie privée orpheline renaîtrait.
    if (!(await db().collection(COL.copies).doc(d.copie_id).get()).exists) {
      await ref.delete();
      return;
    }
    const err = e as Donnees;
    const pause = err.code === 'resource-exhausted';
    const plafond: string | null = pause && err.details && typeof err.details.plafond === 'string' ? err.details.plafond : null;
    const etat = pause ? 'en_pause' : 'echec';
    const message = !pause ? String(err.message || 'Échec de la pré-correction.').slice(0, 300)
      : plafond === 'etudiant' ? 'Plafond du jour de cet étudiant atteint : reprise demain.'
      : 'Plafond du jour atteint : reprise demain.';
    if (!pause) console.error('[devoir] pré-correction en échec, copie ' + d.copie_id + ' :', err);
    const maj: Donnees = { etat, message, maj_a: FieldValue.serverTimestamp() };
    if (pause) { maj.pause_jour = jourIa(); maj.pause_plafond = plafond; }
    // Demande retirée entre-temps (relance, nouveau dépôt) : rien à réécrire, ni ici ni dans la copie.
    try { await ref.update(maj); } catch (x) { return; }
    await db().collection(COL.prive).doc(d.copie_id).set(etatPrive(etat, message), { merge: true });
  }
});

async function appelsDuJour(): Promise<number> {
  const jour = new Date().toISOString().slice(0, 10);
  const doc = await db().collection(COL.tentatives).doc('ia_' + jour).get();
  return doc.exists ? ((doc.data() as Donnees).appels || 0) : 0;
}

// Remet un document en tête de file : supprimé puis recréé, pour que traiterFile reparte.
async function relancer(doc: FirebaseFirestore.QueryDocumentSnapshot, essais: number): Promise<void> {
  const d = doc.data();
  const lot = db().batch();
  lot.delete(doc.ref);
  lot.set(db().collection(COL.file).doc(), {
    copie_id: d.copie_id, session_id: d.session_id, etat: 'en_file', origine: d.origine || 'auto', essais, message: null,
    forcer: d.forcer === true, immediat: d.immediat === true,
    created_at: FieldValue.serverTimestamp(), maj_a: FieldValue.serverTimestamp()
  });
  lot.set(db().collection(COL.prive).doc(d.copie_id), etatPrive('en_file', null), { merge: true });
  await lot.commit();
}

// Copies « en_lot » sans document de lot (écriture interrompue, lot effacé à la main) : remises en
// file, pour qu'aucune copie ne reste « en lot » sans fin. Une copie passée « en_lot » il y a moins
// de 10 minutes est laissée (son lot peut être en train d'être relevé).
async function reprendreOrphelines(): Promise<number> {
  const snap = await db().collection(COL.prive).where('pre_correction.etat', '==', 'en_lot').get();
  let n = 0;
  for (const doc of snap.docs) {
    const pc = (doc.data() as Donnees).pre_correction || {};
    if (Date.now() - millis(pc.maj_a) < 10 * 60000) continue;
    if (pc.lot_id && (await db().collection(COL.lots).doc(pc.lot_id).get()).exists) continue;
    const c = await db().collection(COL.copies).doc(doc.id).get();
    if (!c.exists) continue;
    await doc.ref.set(etatPrive('interrompue', null), { merge: true });
    n += await mettreEnFile([{ id: doc.id, session_id: (c.data() as Donnees).session_id }], 'manuel', false);
  }
  return n;
}

// Passage régulier : ce qui doit arriver même si personne n'a d'écran ouvert.
export async function balayer(): Promise<{ sessions: number; relancees: number; lots: number }> {
  const debut = Date.now();
  let sessions = 0;
  let relancees = 0;
  // 1. Évaluations ouvertes dont le temps est écoulé : copies figées, puis file.
  const ouvertes = await db().collection(COL.sessions).where('statut', '==', 'ouverte').get();
  for (const doc of ouvertes.docs) {
    const s = doc.data();
    if (s.type === 'td' || s.pre_correction_auto !== true || !s.lancee_a) continue;
    if (Date.now() <= finCommune(s) + GRACE_MS) continue;
    await finaliserExpirees(doc.id, false, 'temps écoulé');
    if (await declencherSession(doc.id)) sessions++;
  }
  // 2. Copies en pause (plafond du jour) ou restées en plan.
  const file = await db().collection(COL.file).get();
  const reste = correction().appelsMaxParJour() - (await appelsDuJour());
  for (const doc of file.docs) {
    const d = doc.data();
    // Demande restée pour une copie supprimée : elle part, sans rien recréer.
    if (!d.copie_id || !(await db().collection(COL.copies).doc(d.copie_id).get()).exists) { await doc.ref.delete(); continue; }
    if (d.etat === 'en_pause') {
      // Plafond de l'entraînement ou de l'étudiant atteint aujourd'hui : rien ne changera avant demain
      // (relancer coûterait une exécution toutes les 5 minutes). Plafond général : selon ce qui reste.
      if ((d.pause_plafond === 'entrainement' || d.pause_plafond === 'etudiant') && d.pause_jour === jourIa()) continue;
      if (reste > 0) { await relancer(doc, d.essais || 1); relancees++; }
    } else if (d.etat === 'en_file' && d.traitement_a) {
      // Traitement commencé et jamais terminé (exécution interrompue) : essai compté.
      if (Date.now() - millis(d.traitement_a) <= EN_PLAN_MS) continue;
      if ((d.essais || 1) >= ESSAIS_MAX) {
        const message = 'Pré-correction interrompue trois fois : relancez-la ou corrigez à la main.';
        await doc.ref.set({ etat: 'echec', message, maj_a: FieldValue.serverTimestamp() }, { merge: true });
        await db().collection(COL.prive).doc(d.copie_id).set(etatPrive('echec', message), { merge: true });
      } else { await relancer(doc, (d.essais || 1) + 1); relancees++; }
    } else if (d.etat === 'en_file' && Date.now() - millis(d.created_at) > ATTENTE_RELANCE_MS) {
      // Jamais commencé : il attendait son tour (ou son déclenchement s'est perdu). Redéposé sans
      // compter d'essai ; l'ancien déclenchement, s'il arrive, ne trouvera plus le document.
      await relancer(doc, d.essais || 1); relancees++;
    }
  }
  // 3. Pré-correction économique : lots terminés relevés, lots sans fin annulés (correction.ts).
  // Aucun lot n'est entamé après 6 minutes de balayage : le suivant attend le prochain passage.
  const lots = await correction().releverLots(Math.max(0, 6 * 60000 - (Date.now() - debut)));
  relancees += await reprendreOrphelines();
  return { sessions, relancees, lots: lots.termines };
}

// Secret de l'API : le relevé des lots refait en appel immédiat une fiche dont le résultat manque.
export const balayerDevoirs = onSchedule({ schedule: 'every 5 minutes', region: REGION, secrets: [CLE_IA], timeoutSeconds: 540, memory: '512MiB', maxInstances: 1 }, async () => {
  await balayer();
});

// Boutons « Lancer la pré-correction » et « Tout pré-corriger » : les copies entrent dans la file
// et l'enseignant peut fermer la page.
export const queuePreCorrection = onCall(OPTIONS, async (req) => {
  if (estReveil(req)) return REVEIL;   // réveil anticipé du panneau enseignant (devoirAdmin.js)
  await exigerEnseignant(req);
  const ids: string[] = Array.isArray((req.data || {}).copie_ids)
    ? Array.from(new Set(((req.data || {}).copie_ids as unknown[]).filter((x): x is string => typeof x === 'string' && !!x)))
    : [];
  if (!ids.length || ids.length > COPIES_MAX_PAR_APPEL) {
    throw new HttpsError('invalid-argument', 'copie_ids : de 1 à ' + COPIES_MAX_PAR_APPEL + ' copies.');
  }
  const snaps = await db().getAll(...ids.map((id) => db().collection(COL.copies).doc(id)));
  const cibles: { id: string; session_id: string }[] = [];
  let refusees = 0;
  snaps.forEach((s) => {
    const c = s.exists ? s.data() as Donnees : null;
    // Copie en cours ou en salle d'attente : rien à pré-corriger.
    if (!c || estActive(c) || c.statut === 'en_attente') { refusees++; return; }
    cibles.push({ id: s.id, session_id: c.session_id });
  });
  const enFile = await mettreEnFile(cibles, 'manuel', (req.data || {}).forcer === true, (req.data || {}).immediat === true);
  return { en_file: enFile, refusees, ignorees: cibles.length - enFile };
});
