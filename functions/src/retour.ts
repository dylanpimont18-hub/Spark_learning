// Publication du retour d'un TD (docs/superpowers/specs/2026-11-29-devoirs-td-design.md, §9.2) :
// l'enseignant publie d'un geste les copies validées d'une séance. Chaque copie reçoit, dans le
// document que l'étudiant lit (devoir_copies), un champ « retour » : note sur 20, une ligne par
// partie comptée (points, commentaire), erreurs relevées. Le corrigé PDF devient lisible par le
// poste qui tient la copie (devoir_td_acces, consulté par storage.rules). Rien d'autre ne sort :
// ni attendu, ni barème, ni détail des critères, ni confiance de l'IA, ni note pour l'enseignant.
// Republier remplace le retour et efface la marque « retour_obsolete » posée par saveCorrection ;
// une copie déjà publiée à l'identique n'est pas réécrite (comptée dans « inchangees »).
import { onCall } from 'firebase-functions/v2/https';
import { db, COL, OPTIONS, Donnees, HttpsError, FieldValue, exigerEnseignant, texte, estActive } from './commun';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const DevoirTd: any = require('../vendor/devoirTd.js');

const NOTE_SUR = 20;
const MESSAGE_PAS_TD = 'La publication des retours n\'existe que pour les TD.';

// Document d'accès au corrigé PDF : un par poste (uid anonyme) et par TD.
export function refAcces(uid: string, tdId: string) {
  return db().collection(COL.tdAcces).doc(uid + '_' + tdId);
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
    // dédoublonnage), sans les erreurs « propagées » (simple conséquence d'une erreur amont).
    ((f.ia || {}).erreurs || []).forEach((e: Donnees) => {
      if (!e || e.propagee === true) return;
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

// Sérialisation à clés triées (comparaison indépendante de l'ordre des champs lus).
function stable(v: any): string {
  if (Array.isArray(v)) return '[' + v.map(stable).join(',') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + stable(v[k])).join(',') + '}';
  return JSON.stringify(v === undefined ? null : v);
}

export const publishFeedback = onCall(OPTIONS, async (req) => {
  await exigerEnseignant(req);
  const sessionId = texte((req.data || {}).session_id, 'session_id');
  const ss = await db().collection(COL.sessions).doc(sessionId).get();
  if (!ss.exists) throw new HttpsError('not-found', 'Session introuvable.');
  if ((ss.data() as Donnees).type !== 'td') throw new HttpsError('failed-precondition', MESSAGE_PAS_TD);

  const copies = (await db().collection(COL.copies).where('session_id', '==', sessionId).get()).docs;
  const prives = copies.length ? await db().getAll(...copies.map((doc) => db().collection(COL.prive).doc(doc.id))) : [];
  let publiees = 0;
  let ignorees = 0;
  let inchangees = 0;
  for (let i = 0; i < copies.length; i++) {
    const copie = copies[i].data();
    const correction: Donnees = ((prives[i].data() || {}) as Donnees).correction || {};
    // Seules les copies validées sont publiées ; une copie modifiée depuis (repassée en
    // « pré-corrigée ») garde son ancien retour jusqu'à sa nouvelle validation.
    if (correction.statut !== 'validee' || estActive(copie)) { ignorees++; continue; }
    const fiches = (await db().collection(COL.corrections).where('copie_id', '==', copies[i].id).get()).docs.map((d) => d.data());
    const retour = construireRetour(copie, correction, fiches);
    // Déjà publiée à l'identique : rien n'est réécrit (la date de publication reste la vraie).
    if (copie.retour && !correction.retour_obsolete && stable(sansDate(copie.retour)) === stable(sansDate(retour))) { inchangees++; continue; }
    // Transaction : une correction modifiée entre la lecture des fiches et l'écriture (copie
    // repassée en « pré-corrigée ») n'est pas publiée, et sa marque « retour_obsolete » reste.
    const ecrite = await db().runTransaction(async (tx) => {
      const [p, c] = await Promise.all([tx.get(prives[i].ref), tx.get(copies[i].ref)]);
      const frais: Donnees = ((p.data() || {}) as Donnees).correction || {};
      if (frais.statut !== 'validee' || frais.note_finale !== correction.note_finale || !c.exists) return false;
      const uid = (c.data() as Donnees).uid;
      tx.update(copies[i].ref, { retour, updated_at: FieldValue.serverTimestamp() });
      tx.update(prives[i].ref, {
        'correction.retour_obsolete': FieldValue.delete(),
        'correction.publiee_a': FieldValue.serverTimestamp(),
        updated_at: FieldValue.serverTimestamp()
      });
      // Nom libéré (uid vide) : l'accès sera ouvert au poste qui reprendra la copie (startTdCopy).
      if (uid && copie.td_id) tx.set(refAcces(uid, copie.td_id), { uid, td_id: copie.td_id, copie_id: copies[i].id });
      return true;
    });
    if (ecrite) publiees++; else ignorees++;
  }
  // publiees : retours écrits ; ignorees : copies non validées ; inchangees : déjà publiées à l'identique.
  return { publiees, ignorees, inchangees };
});
