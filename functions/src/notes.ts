// Notes et devoirs : suppression définitive par l'enseignant (Suivi, Évaluations, TD ; décision
// de Dylan du 2026-11-30 : « tout effacer »). Une note supprimée emporte sa copie : copie, partie privée,
// fiches de correction, accès au corrigé du TD et captures. Pour un TD, l'étudiant peut alors le
// refaire (plus aucune copie de ce TD à son nom). Le journal (devoir_evenements) est gardé et
// reçoit un événement « suppression_note ». L'historique des exercices tirés n'est pas touché.
import { onCall } from 'firebase-functions/v2/https';
import { getStorage } from 'firebase-admin/storage';
import { db, COL, OPTIONS, Donnees, HttpsError, exigerEnseignant, texte, estActive, refNouvelEvenement, donneesEvenement } from './commun';
import { refAcces } from './retour';

const MESSAGE_ACTIVE = 'Cette copie est en cours de composition : attendez qu\'elle soit rendue.';
const MESSAGE_OUVERTE = 'Ce devoir est encore ouvert : fermez-le avant de le supprimer.';
const MESSAGE_ATTENTE ='Cet étudiant est en salle d\'attente : libérez son nom plutôt que de supprimer la copie.';

// Efface une copie et tout ce qui s'y rattache. Renvoie false si la copie n'existe plus.
async function effacerCopie(copieId: string, detail: string): Promise<boolean> {
  const copieRef = db().collection(COL.copies).doc(copieId);
  const priveRef = db().collection(COL.prive).doc(copieId);
  const fichesReq = db().collection(COL.corrections).where('copie_id', '==', copieId);
  const existait = await db().runTransaction(async (tx) => {
    const [cs, ps, fs] = await Promise.all([tx.get(copieRef), tx.get(priveRef), tx.get(fichesReq)]);
    if (!cs.exists && !ps.exists) return false;
    const c = (cs.exists ? cs.data() : ps.data()) as Donnees;
    if (cs.exists && c.statut === 'en_attente') throw new HttpsError('failed-precondition', MESSAGE_ATTENTE);
    if (cs.exists && estActive(c)) throw new HttpsError('failed-precondition', MESSAGE_ACTIVE);
    tx.delete(copieRef);
    tx.delete(priveRef);
    fs.docs.forEach((f) => tx.delete(f.ref));
    if (c.uid && c.td_id) tx.delete(refAcces(c.uid, c.td_id));
    tx.set(refNouvelEvenement(), donneesEvenement({
      session_id: c.session_id || null, copie_id: copieId, etudiant_id: c.etudiant_id || null, type: 'suppression_note', detail
    }));
    return true;
  });
  if (!existait) return false;
  // Captures d'un TD (rien pour une évaluation) : après la transaction, sans bloquer la suppression.
  try {
    await getStorage().bucket().deleteFiles({ prefix: 'devoir_td/' + copieId + '/' });
  } catch (e) {
    console.warn('Captures de ' + copieId + ' non supprimées : ' + (e as Error).message);
  }
  return true;
}

// ── Enseignant : supprimer une note (sa copie et tout ce qui s'y rattache) ────
export const deleteGrade = onCall(OPTIONS, async (req) => {
  await exigerEnseignant(req);
  const copieId = texte((req.data || {}).copie_id, 'copie_id');
  if (!(await effacerCopie(copieId, 'note supprimée par l\'enseignant (copie, correction et captures effacées)'))) {
    throw new HttpsError('not-found', 'Copie introuvable.');
  }
  return { ok: true };
});

// ── Enseignant : supprimer un devoir entier (essai, erreur…) ────────────────
// Évaluation ou séance de TD fermée, archivée ou en brouillon : la séance, son code et toutes ses
// copies (avec corrections, notes et captures). Une séance ouverte doit d'abord être fermée.
export const deleteSession = onCall(OPTIONS, async (req) => {
  await exigerEnseignant(req);
  const sessionId = texte((req.data || {}).session_id, 'session_id');
  const ref = db().collection(COL.sessions).doc(sessionId);
  const snap = await ref.get();
  if (!snap.exists) throw new HttpsError('not-found', 'Devoir introuvable.');
  const s = snap.data() as Donnees;
  if (s.statut === 'ouverte') throw new HttpsError('failed-precondition', MESSAGE_OUVERTE);
  const [copies, prives] = await Promise.all([
    db().collection(COL.copies).where('session_id', '==', sessionId).get(),
    db().collection(COL.prive).where('session_id', '==', sessionId).get()
  ]);
  const ids = new Set(copies.docs.map((c) => c.id).concat(prives.docs.map((p) => p.id)));
  let supprimees = 0;
  for (const id of ids) {
    if (await effacerCopie(id, 'devoir « ' + (s.titre || '') + ' » supprimé par l\'enseignant')) supprimees++;
  }
  const lot = db().batch();
  if (s.code) lot.delete(db().collection(COL.codes).doc(s.code));
  lot.delete(ref);
  lot.set(refNouvelEvenement(), donneesEvenement({
    session_id: sessionId, copie_id: '', etudiant_id: '', type: 'suppression_devoir',
    detail: 'devoir « ' + (s.titre || '') + ' » supprimé (' + supprimees + ' copie' + (supprimees > 1 ? 's' : '') + ')'
  }));
  await lot.commit();
  return { ok: true, copies_supprimees: supprimees };
});

// ── Enseignant : réinitialiser le suivi d'une classe ─────────────────────────
// Toutes les notes de la classe, c'est-à-dire les copies à la correction validée des séances
// de cette classe (évaluations et TD). Les copies non validées restent, prêtes à être corrigées.
export const resetClassGrades = onCall(OPTIONS, async (req) => {
  await exigerEnseignant(req);
  const classeId = texte((req.data || {}).classe_id, 'classe_id');
  const classe = await db().collection(COL.classes).doc(classeId).get();
  if (!classe.exists) throw new HttpsError('not-found', 'Classe introuvable.');
  const sessions = await db().collection(COL.sessions).where('classe_id', '==', classeId).get();
  const ids = new Set(sessions.docs.map((s) => s.id));
  const validees = await db().collection(COL.prive).where('correction.statut', '==', 'validee').get();
  const cibles = validees.docs.filter((p) => ids.has((p.data() as Donnees).session_id)).map((p) => p.id);
  let supprimees = 0;
  const refusees: string[] = [];
  for (const id of cibles) {
    try {
      if (await effacerCopie(id, 'suivi de la classe réinitialisé par l\'enseignant')) supprimees++;
    } catch (e) {
      refusees.push(id);
    }
  }
  return { ok: true, supprimees, refusees: refusees.length };
});
