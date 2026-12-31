// Notes et devoirs : suppression définitive par l'enseignant (Suivi, Évaluations, TD ; décision
// de Dylan du 2026-11-30 : « tout effacer »). Une note supprimée emporte sa copie : copie, partie privée,
// fiches de correction, accès au corrigé du TD et captures. Pour un TD, l'étudiant peut alors le
// refaire (plus aucune copie de ce TD à son nom). Le journal (devoir_evenements) est gardé et
// reçoit un événement « suppression_note ». L'historique des exercices tirés n'est pas touché.
// Suppression d'une classe ou d'un étudiant entiers (deleteClass, deleteStudent, 2026-12-10) :
// là, tout part, journal et historique compris, sauf un événement anonyme de synthèse.
import { onCall } from 'firebase-functions/v2/https';
import {
  db, COL, OPTIONS_LONGUES, Donnees, HttpsError, FieldValue, exigerEnseignant, texte, estActive, refNouvelEvenement, donneesEvenement,
  stockage, pluriel, enParallele, supprimerParLots
} from './commun';
import { refAcces } from './retour';
import { retirerRangCopie, purgerRangEtudiant, purgerRangClasse, rejouerDifferes, RejeuxDifferes } from './rang';

const MESSAGE_ACTIVE = 'Cette copie est en cours de composition : attendez qu\'elle soit rendue.';
const MESSAGE_OUVERTE = 'Ce devoir est encore ouvert : fermez-le avant de le supprimer.';
const MESSAGE_ATTENTE ='Cet étudiant est en salle d\'attente : libérez son nom plutôt que de supprimer la copie.';
// Copies effacées en même temps (chacune dans sa transaction) : une grosse classe tient dans le délai
// de la fonction (OPTIONS_LONGUES, 540 s) sans saturer Firestore. Toute suppression reste rejouable :
// une copie déjà effacée est simplement sautée.
const COPIES_EN_PARALLELE = 10;
// Opérateur « in » de Firestore : 30 valeurs au plus par requête.
const IN_MAX = 30;

// Efface une copie et tout ce qui s'y rattache. Renvoie false si la copie n'existe plus.
// journal = false (suppression d'une classe ou d'un étudiant) : aucun événement par copie, puisque
// le journal de ces copies est lui-même effacé ; un seul événement anonyme résume la suppression.
// rejeux : suppression en série ; les rangs des étudiants touchés sont rejoués une fois, à la fin
// (rejouerDifferes), et non à chaque copie.
async function effacerCopie(copieId: string, detail: string, journal = true, rejeux?: RejeuxDifferes): Promise<boolean> {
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
    if (journal) {
      tx.set(refNouvelEvenement(), donneesEvenement({
        session_id: c.session_id || null, copie_id: copieId, etudiant_id: c.etudiant_id || null, type: 'suppression_note', detail
      }));
    }
    return true;
  });
  if (!existait) return false;
  // Rangs de l'entraînement : l'événement de la copie part (rejeu sauf pour une classe ou un
  // étudiant supprimés entiers). Le jeu ne bloque jamais une suppression.
  try { await retirerRangCopie(copieId, { rejouer: journal, differes: rejeux }); } catch (e) { console.warn('rang : ' + (e as Error).message); }
  // Demandes de pré-correction encore dans la file : elles visaient une copie qui n'existe plus.
  const file = await db().collection(COL.file).where('copie_id', '==', copieId).get();
  if (!file.empty) await supprimerParLots(file.docs.map((d) => d.ref));
  // Captures d'un TD (rien pour une évaluation) : après la transaction, sans bloquer la suppression.
  try {
    await stockage().bucket().deleteFiles({ prefix: 'devoir_td/' + copieId + '/' });
  } catch (e) {
    console.warn('Captures de ' + copieId + ' non supprimées : ' + (e as Error).message);
  }
  return true;
}

// ── Enseignant : supprimer une note (sa copie et tout ce qui s'y rattache) ────
export const deleteGrade = onCall(OPTIONS_LONGUES, async (req) => {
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
export const deleteSession = onCall(OPTIONS_LONGUES, async (req) => {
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
  const ids = Array.from(new Set(copies.docs.map((c) => c.id).concat(prives.docs.map((p) => p.id))));
  const rejeux: RejeuxDifferes = new Map();
  // Toutes les copies d'abord, la séance ensuite : une suppression interrompue se rejoue.
  const faits = await enParallele(ids.map((id) => () => effacerCopie(id, 'devoir « ' + (s.titre || '') + ' » supprimé par l\'enseignant', true, rejeux)), COPIES_EN_PARALLELE);
  const supprimees = faits.filter(Boolean).length;
  try { await rejouerDifferes(rejeux); } catch (e) { console.warn('rang : ' + (e as Error).message); }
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
export const resetClassGrades = onCall(OPTIONS_LONGUES, async (req) => {
  await exigerEnseignant(req);
  const classeId = texte((req.data || {}).classe_id, 'classe_id');
  const classe = await db().collection(COL.classes).doc(classeId).get();
  if (!classe.exists) throw new HttpsError('not-found', 'Classe introuvable.');
  const sessions = await db().collection(COL.sessions).where('classe_id', '==', classeId).get();
  const sessionIds = sessions.docs.map((s) => s.id);
  // Parties privées des seules séances de la classe (paquets de 30 pour « in »), validées gardées en
  // mémoire : une requête sur toutes les copies validées de toutes les classes coûtait de plus en plus.
  const cibles: string[] = [];
  for (let i = 0; i < sessionIds.length; i += IN_MAX) {
    const snap = await db().collection(COL.prive).where('session_id', 'in', sessionIds.slice(i, i + IN_MAX)).get();
    snap.docs.forEach((p) => { if (((p.data() as Donnees).correction || {}).statut === 'validee') cibles.push(p.id); });
  }
  const refusees: string[] = [];
  const rejeux: RejeuxDifferes = new Map();
  const faits = await enParallele(cibles.map((id) => async () => {
    try {
      return await effacerCopie(id, 'suivi de la classe réinitialisé par l\'enseignant', true, rejeux);
    } catch (e) {
      refusees.push(id);
      return false;
    }
  }), COPIES_EN_PARALLELE);
  const supprimees = faits.filter(Boolean).length;
  try { await rejouerDifferes(rejeux); } catch (e) { console.warn('rang : ' + (e as Error).message); }
  return { ok: true, supprimees, refusees: refusees.length };
});

// ── Suppression d'une classe ou d'un étudiant, avec toutes leurs données ──────
// Décision de Dylan (2026-12-10) : pouvoir effacer les données des étudiants au fur et à mesure,
// quand il le souhaite (classe qui part, étudiant qui quitte la formation). Tout ce qui porte le
// nom ou l'identifiant d'un étudiant disparaît : copies (et partie privée, fiches de correction,
// captures, accès au corrigé, demandes en file), journal, historique des exercices tirés, et les
// listes de noms (classe, séances). Seul reste un événement anonyme qui résume la suppression.

// Suppressions par lots (limite de 500 écritures par lot Firestore) : supprimerParLots (commun.ts).

// Copies (visibles et privées) d'une liste de séances, ou d'un étudiant dans ces séances.
async function copiesDe(sessionIds: Set<string>, etudiantId?: string): Promise<{ id: string; c: Donnees }[]> {
  const parId = new Map<string, Donnees>();
  if (etudiantId) {
    const [copies, prives] = await Promise.all([
      db().collection(COL.copies).where('etudiant_id', '==', etudiantId).get(),
      db().collection(COL.prive).where('etudiant_id', '==', etudiantId).get()
    ]);
    // La partie visible d'abord : c'est elle qui dit si la copie est en cours.
    prives.docs.concat(copies.docs).forEach((d) => { if (sessionIds.has(d.data().session_id)) parId.set(d.id, d.data()); });
  } else {
    for (const sid of sessionIds) {
      const [copies, prives] = await Promise.all([
        db().collection(COL.copies).where('session_id', '==', sid).get(),
        db().collection(COL.prive).where('session_id', '==', sid).get()
      ]);
      prives.docs.concat(copies.docs).forEach((d) => parId.set(d.id, d.data()));
    }
  }
  return Array.from(parId, ([id, c]) => ({ id, c }));
}

// Refuse avant d'effacer quoi que ce soit si une copie est en cours ou en salle d'attente :
// une suppression ne doit jamais s'arrêter à moitié.
function exigerAucuneCopieEnCours(copies: { c: Donnees }[], message: string): void {
  if (copies.some(({ c }) => c.statut === 'en_attente' || estActive(c))) throw new HttpsError('failed-precondition', message);
}

// ── Enseignant : supprimer une classe et toutes ses données ──────────────────
// Toutes ses séances (évaluations, TD, entraînements) doivent être fermées.
export const deleteClass = onCall(OPTIONS_LONGUES, async (req) => {
  await exigerEnseignant(req);
  const classeId = texte((req.data || {}).classe_id, 'classe_id');
  const classeRef = db().collection(COL.classes).doc(classeId);
  const snap = await classeRef.get();
  if (!snap.exists) throw new HttpsError('not-found', 'Classe introuvable.');
  const classe = snap.data() as Donnees;
  const sessions = (await db().collection(COL.sessions).where('classe_id', '==', classeId).get()).docs;
  const ouvertes = sessions.filter((s) => s.data().statut === 'ouverte');
  if (ouvertes.length) {
    throw new HttpsError('failed-precondition', 'Fermez d\'abord ' + (ouvertes.length > 1 ? 'ces devoirs, toujours ouverts' : 'ce devoir, toujours ouvert') + ' : ' +
      ouvertes.map((s) => '« ' + (s.data().titre || s.id) + ' »').join(', ') + '.');
  }
  const sessionIds = new Set(sessions.map((s) => s.id));
  const copies = await copiesDe(sessionIds);
  exigerAucuneCopieEnCours(copies, 'Un étudiant de cette classe compose encore : attendez qu\'il ait rendu.');
  const supprimees = (await enParallele(copies.map(({ id }) => () => effacerCopie(id, '', false)), COPIES_EN_PARALLELE)).filter(Boolean).length;

  const refs: FirebaseFirestore.DocumentReference[] = [];
  for (const s of sessions) {
    const code = s.data().code;
    if (code) refs.push(db().collection(COL.codes).doc(code));
    refs.push(s.ref);
    (await db().collection(COL.evenements).where('session_id', '==', s.id).get()).docs.forEach((d) => refs.push(d.ref));
  }
  for (const etu of (classe.etudiants || []) as Donnees[]) {
    if (!etu || !etu.id) continue;
    refs.push(db().collection(COL.historique).doc(etu.id));
    (await db().collection(COL.evenements).where('etudiant_id', '==', etu.id).get()).docs.forEach((d) => refs.push(d.ref));
  }
  refs.push(classeRef);
  // Un même événement peut avoir été trouvé deux fois (par séance et par étudiant).
  const uniques = Array.from(new Map(refs.map((r) => [r.path, r])).values());
  // Rangs : états, événements, saisons et interrupteur de la classe.
  try { await purgerRangClasse(classeId); } catch (e) { console.warn('rang : ' + (e as Error).message); }
  await supprimerParLots(uniques);
  await refNouvelEvenement().set(donneesEvenement({
    session_id: '', copie_id: '', etudiant_id: '', type: 'suppression_classe',
    detail: 'classe « ' + (classe.nom || classeId) + ' » supprimée avec ses données (' + pluriel(sessions.length, 'devoir') + ', ' + pluriel(supprimees, 'copie') + ')'
  }));
  return { ok: true, devoirs_supprimes: sessions.length, copies_supprimees: supprimees };
});

// ── Enseignant : supprimer un étudiant et toutes ses données ─────────────────
// Ses copies de toutes les séances de la classe, son nom dans la classe et dans les séances.
export const deleteStudent = onCall(OPTIONS_LONGUES, async (req) => {
  await exigerEnseignant(req);
  const d = req.data || {};
  const classeId = texte(d.classe_id, 'classe_id');
  const etudiantId = texte(d.etudiant_id, 'etudiant_id');
  const classeRef = db().collection(COL.classes).doc(classeId);
  const snap = await classeRef.get();
  if (!snap.exists) throw new HttpsError('not-found', 'Classe introuvable.');
  const classe = snap.data() as Donnees;
  if (!((classe.etudiants || []) as Donnees[]).some((s) => s && s.id === etudiantId)) {
    throw new HttpsError('not-found', 'Cet étudiant ne fait pas partie de la classe.');
  }
  const sessions = (await db().collection(COL.sessions).where('classe_id', '==', classeId).get()).docs;
  const copies = await copiesDe(new Set(sessions.map((s) => s.id)), etudiantId);
  exigerAucuneCopieEnCours(copies, 'Cet étudiant compose en ce moment : attendez qu\'il ait rendu, ou libérez son nom.');
  const supprimees = (await enParallele(copies.map(({ id }) => () => effacerCopie(id, '', false)), COPIES_EN_PARALLELE)).filter(Boolean).length;

  const refs: FirebaseFirestore.DocumentReference[] = [db().collection(COL.historique).doc(etudiantId)];
  (await db().collection(COL.evenements).where('etudiant_id', '==', etudiantId).get()).docs.forEach((e) => refs.push(e.ref));
  // Rangs : son état et ses événements dans cette classe.
  try { await purgerRangEtudiant(classeId, etudiantId); } catch (e) { console.warn('rang : ' + (e as Error).message); }
  await supprimerParLots(refs);
  // Son nom dans les listes figées des séances (choix du nom, Suivi, tableau des notes).
  for (const s of sessions) {
    const liste = (s.data().etudiants || []) as Donnees[];
    if (liste.some((x) => x && x.id === etudiantId)) {
      await s.ref.update({ etudiants: liste.filter((x) => !x || x.id !== etudiantId) });
    }
  }
  // Puis dans la classe, relue en transaction : l'enseignant a pu la modifier entre-temps.
  await db().runTransaction(async (tx) => {
    const c = await tx.get(classeRef);
    if (!c.exists) return;
    const etudiants = ((c.data() as Donnees).etudiants || []) as Donnees[];
    tx.update(classeRef, { etudiants: etudiants.filter((x) => !x || x.id !== etudiantId), updated_at: FieldValue.serverTimestamp() });
    tx.set(refNouvelEvenement(), donneesEvenement({
      session_id: '', copie_id: '', etudiant_id: '', type: 'suppression_etudiant',
      detail: 'un étudiant de la classe « ' + (classe.nom || classeId) + ' » supprimé avec ses données (' + pluriel(supprimees, 'copie') + ')'
    }));
  });
  return { ok: true, copies_supprimees: supprimees };
});
