// Publication du retour d'un TD (docs/superpowers/specs/2026-11-29-devoirs-td-design.md, §9.2) :
// l'enseignant publie d'un geste les copies validées d'une séance. Chaque copie reçoit, dans le
// document que l'étudiant lit (devoir_copies), un champ « retour » : note sur 20, une ligne par
// partie comptée (points, commentaire), erreurs relevées qui ont coûté des points. Le corrigé PDF devient lisible par le
// poste qui tient la copie (devoir_td_acces, consulté par storage.rules). Rien d'autre ne sort :
// ni attendu, ni barème, ni détail des critères, ni confiance de l'IA, ni note pour l'enseignant.
// Republier remplace le retour et efface la marque « retour_obsolete » posée par saveCorrection ;
// une copie déjà publiée à l'identique n'est pas réécrite (comptée dans « inchangees »).
import { onCall } from 'firebase-functions/v2/https';
import {
  db, COL, OPTIONS, Donnees, HttpsError, FieldValue, exigerEnseignant, texte, estActive, NOTE_SUR, stable,
  estReveil, REVEIL, uidDe, millis, millisOuNull, GRACE_MS, copieDe
} from './commun';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const DevoirTd: any = require('../vendor/devoirTd.js');

const MESSAGE_PAS_TD = 'La publication des retours n\'existe que pour les TD.';

// Document d'accès au corrigé PDF : un par poste (uid anonyme) et par TD.
export function refAcces(uid: string, tdId: string) {
  return db().collection(COL.tdAcces).doc(uid + '_' + tdId);
}

// Invariant : un poste (uid) n'a accès au corrigé d'un TD que s'il ne tient AUCUNE copie de ce TD
// sans retour publié (copieId : la copie qu'on publie ou qu'on rattache, comptée comme publiée).
// À lire dans la transaction, avant toute écriture.
export async function accesPermis(tx: FirebaseFirestore.Transaction, uid: string, tdId: string, copieId: string): Promise<boolean> {
  const tenues = await tx.get(db().collection(COL.copies).where('uid', '==', uid).where('td_id', '==', tdId));
  return tenues.docs.every((d) => d.id === copieId || !!(d.data() as Donnees).retour);
}

// Ouvre l'accès si l'invariant le permet, sinon le retire (poste partagé : un accès ouvert pour un
// autre étudiant est révoqué ; celui-ci se récupère par « Libérer le nom » puis reprise).
export function poserAcces(tx: FirebaseFirestore.Transaction, uid: string, tdId: string, copieId: string, permis: boolean): void {
  if (permis) tx.set(refAcces(uid, tdId), { uid, td_id: tdId, copie_id: copieId });
  else tx.delete(refAcces(uid, tdId));
}

// Retour lisible par l'étudiant, construit à partir des fiches de correction de la copie.
// Les parties suivent l'ordre du sujet et gardent le libellé de l'écran de composition
// (« Partie A », puis « Exercice 1 » pour les parties bonus) ; une partie non comptée est omise.
export function construireRetour(copie: Donnees, correction: Donnees, fiches: Donnees[]): Donnees {
  const triees = fiches.slice().sort((a, b) => (a.rang || 0) - (b.rang || 0));
  let numeroBonus = 0;
  const parties: Donnees[] = [];
  const erreurs: Donnees[] = [];
  const vues: Record<string, boolean> = {};
  triees.forEach((f) => {
    const libelle = f.bonus ? 'Exercice ' + (++numeroBonus) : 'Partie ' + (f.partie || '');
    if (f.compte_dans_note === false) return;
    const finale: Donnees = f.finale || {};
    parties.push({
      titre: libelle + (f.titre ? ' — ' + f.titre : ''),
      points: typeof finale.note === 'number' ? finale.note : 0,
      max: typeof finale.note_max === 'number' ? finale.note_max : 0,
      bonus: !!f.bonus,
      commentaire: typeof finale.commentaire_pour_etudiant === 'string' ? finale.commentaire_pour_etudiant : ''
    });
    // Erreurs relevées par l'IA : une seule fois chacune (même normalisation que le
    // dédoublonnage), et seulement celles qui ont coûté des points dans la note finale
    // (DevoirTd.erreurPubliee) : ni erreur propagée, ni erreur dont les points ont été rendus
    // par le dédoublonnage ou par l'enseignant.
    ((f.ia || {}).erreurs || []).forEach((e: Donnees) => {
      if (!DevoirTd.erreurPubliee(e, f)) return;
      const cle = DevoirTd.cleErreur(e.etiquette);
      if (!cle || vues[cle]) return;
      vues[cle] = true;
      erreurs.push({ etiquette: String(e.etiquette || ''), description: String(e.description || '') });
    });
  });
  return {
    note: correction.note_finale,
    note_sur: NOTE_SUR,
    publie_a: FieldValue.serverTimestamp(),
    parties,
    erreurs,
    td_id: copie.td_id || null
  };
}

function sansDate(r: Donnees): Donnees {
  const copie = Object.assign({}, r);
  delete copie.publie_a;
  return copie;
}

export const publishFeedback = onCall(OPTIONS, async (req) => {
  await exigerEnseignant(req);
  const sessionId = texte((req.data || {}).session_id, 'session_id');
  const ss = await db().collection(COL.sessions).doc(sessionId).get();
  if (!ss.exists) throw new HttpsError('not-found', 'Session introuvable.');
  if ((ss.data() as Donnees).type !== 'td') throw new HttpsError('failed-precondition', MESSAGE_PAS_TD);

  const copies = (await db().collection(COL.copies).where('session_id', '==', sessionId).get()).docs;
  const bilan = { publiees: 0, ignorees: 0, inchangees: 0 };
  for (const doc of copies) {
    // Une transaction par copie : correction, copie et fiches relues ensemble. Une copie modifiée
    // entre-temps (repassée en « pré-corrigée ») n'est pas publiée et garde sa marque
    // « retour_obsolete ».
    const issue = await db().runTransaction(async (tx) => {
      const priveRef = db().collection(COL.prive).doc(doc.id);
      const [p, c, f] = await Promise.all([
        tx.get(priveRef), tx.get(doc.ref), tx.get(db().collection(COL.corrections).where('copie_id', '==', doc.id))
      ]);
      const copie = (c.data() || {}) as Donnees;
      const correction: Donnees = ((p.data() || {}) as Donnees).correction || {};
      // Seules les copies validées sont publiées.
      if (!c.exists || correction.statut !== 'validee' || estActive(copie)) return 'ignorees';
      const retour = construireRetour(copie, correction, f.docs.map((x) => x.data()));
      // Déjà publiée à l'identique : rien n'est réécrit (la date de publication reste la vraie).
      if (copie.retour && !correction.retour_obsolete && stable(sansDate(copie.retour)) === stable(sansDate(retour))) return 'inchangees';
      // Le poste qui tient la copie compose peut-être un autre exemplaire de ce TD : pas d'accès alors.
      const permis = copie.uid && copie.td_id ? await accesPermis(tx, copie.uid, copie.td_id, doc.id) : false;
      tx.update(doc.ref, { retour, updated_at: FieldValue.serverTimestamp() });
      tx.update(priveRef, {
        'correction.retour_obsolete': FieldValue.delete(),
        'correction.publiee_a': FieldValue.serverTimestamp(),
        updated_at: FieldValue.serverTimestamp()
      });
      // Nom libéré (uid vide) : l'accès sera ouvert au poste qui reprendra la copie (startTdCopy).
      if (copie.uid && copie.td_id) poserAcces(tx, copie.uid, copie.td_id, doc.id, permis);
      return 'publiees';
    });
    bilan[issue as 'publiees' | 'ignorees' | 'inchangees']++;
  }
  // publiees : retours écrits ; ignorees : copies non validées ; inchangees : déjà publiées à l'identique.
  return bilan;
});

// ── Étudiant : « Mes corrections » pendant un TD (spec 2026-12-15-surligneur-suivi-antitriche §4) ──
// Pendant la composition d'un TD, l'étudiant relit les corrections déjà publiées de ses TD
// précédents. Son identité est celle de la copie de TD qu'il tient EN COURS sur ce poste (même uid) :
// le nom choisi seul ne suffit pas (audit du 2026-12-31) — seules les copies de cet étudiant tenues
// par CE poste sont montrées ; une copie publiée tenue par un autre poste se récupère par « Libérer
// le nom » puis reprise (startTdCopy), qui la rattache à ce poste. Un poste partagé ne montre jamais
// les corrections de l'étudiant précédent. Jamais pendant une évaluation : seule une copie de TD en
// cours ouvre l'accès.
// Rien d'autre que le retour publié ne sort (note, parties, commentaires, erreurs relevées) : ni
// attendu, ni barème, ni copie d'un autre, ni copie non publiée.
const MESSAGE_PENDANT_TD = 'Vos corrections se consultent pendant un TD en cours.';

// Une correction publiée telle que l'étudiant la voit. corrigeIci : le poste peut lire le corrigé
// PDF de ce TD (devoir_td_acces, storage.rules) ; sinon l'écran dit où le trouver.
export function correctionPourEtudiant(copieId: string, c: Donnees, corrigeIci: boolean): Donnees {
  const r: Donnees = c.retour || {};
  return {
    copie_id: copieId,
    titre: String(((c.td_contexte || {}).titre) || c.titre || ''),
    seance: String(c.titre || ''),
    td_id: r.td_id || c.td_id || null,
    note: typeof r.note === 'number' ? r.note : null,
    note_sur: r.note_sur || NOTE_SUR,
    publie_a: millisOuNull(r.publie_a),
    parties: (Array.isArray(r.parties) ? r.parties : []).map((p: Donnees) => ({
      titre: String(p.titre || ''),
      points: typeof p.points === 'number' ? p.points : 0,
      max: typeof p.max === 'number' ? p.max : 0,
      bonus: !!p.bonus,
      commentaire: typeof p.commentaire === 'string' ? p.commentaire : ''
    })),
    erreurs: (Array.isArray(r.erreurs) ? r.erreurs : []).map((e: Donnees) => ({
      etiquette: String(e.etiquette || ''), description: String(e.description || '')
    })),
    corrige_ici: corrigeIci
  };
}

export const listTdFeedback = onCall(OPTIONS, async (req) => {
  if (estReveil(req)) return REVEIL;
  const uid = uidDe(req);
  const copieId = texte((req.data || {}).copie_id, 'copie_id');
  // Même message que la copie soit absente ou à quelqu'un d'autre : rien ne fuit.
  const c = await copieDe(copieId, uid);
  // Un TD en cours, dans son temps : jamais une évaluation, un entraînement ou une copie rendue.
  if (c.type !== 'td' || !c.etudiant_id || !estActive(c) || Date.now() > millis(c.fin) + GRACE_MS) {
    throw new HttpsError('failed-precondition', MESSAGE_PENDANT_TD);
  }
  // Les copies de cet étudiant (identifiant unique, toutes classes et séances confondues) tenues par
  // ce poste : seules celles d'un TD au retour publié sont gardées. Deux égalités : servies sans index
  // composite. L'accès au corrigé PDF (refAcces, même uid) reste cohérent : il ne vaut que pour ce poste.
  const snap = await db().collection(COL.copies).where('etudiant_id', '==', c.etudiant_id).where('uid', '==', uid).get();
  const publiees = snap.docs.filter((d) => {
    const x = d.data() as Donnees;
    return d.id !== copieId && x.type === 'td' && !!x.retour;
  });
  const tdIds = Array.from(new Set(publiees.map((d) => String((d.data() as Donnees).td_id || '')).filter(Boolean)));
  const acces = tdIds.length ? await db().getAll(...tdIds.map((id) => refAcces(uid, id))) : [];
  const ici: Record<string, boolean> = {};
  acces.forEach((a, i) => { ici[tdIds[i]] = a.exists; });
  const corrections = publiees
    .map((d) => correctionPourEtudiant(d.id, d.data() as Donnees, !!ici[String((d.data() as Donnees).td_id || '')]))
    // La plus récemment publiée d'abord.
    .sort((a, b) => (b.publie_a || 0) - (a.publie_a || 0) || String(a.titre).localeCompare(String(b.titre), 'fr', { numeric: true }));
  return { corrections, maintenant: Date.now() };
});
