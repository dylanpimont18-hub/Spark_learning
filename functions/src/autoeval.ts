// Auto-évaluation en autonomie (docs/superpowers/specs/2026-11-30-devoir-autoevaluation-design.md).
// L'étudiant entre par l'espace TD (code fixe de la classe, puis son nom), voit les auto-évaluations
// ouvertes de sa classe et démarre lui-même son minuteur. Les exercices viennent de la banque, tirés
// comme pour une évaluation (variantes) ; la correction est celle des évaluations. Deux essais au
// plus : le second seulement une fois la note du premier validée par l'enseignant (la meilleure des
// deux est retenue, côté Suivi). Copie d'essai 1 : idCopie(session, étudiant) ; d'essai 2 : même
// identifiant suffixé « _2 ». Pas d'anti-triche (antitriche.ts : sansAntitriche).
import { onCall } from 'firebase-functions/v2/https';
import {
  db, COL, DEFAUTS, OPTIONS, Donnees, HttpsError, Timestamp, FieldValue, uidDe, texte, entier, millis, estActive,
  refNouvelEvenement, donneesEvenement
} from './commun';
import { idCopie, figer, expiree, constaterExpiration, surPapier, DEFAUTS_AUTO } from './session';
import { chargerExercices, choisirExercices, construireAttribution, Attribution } from './tirage';

const MESSAGE_INTROUVABLE = 'Auto-évaluation introuvable.';
const MESSAGE_FERMEE = 'Cette auto-évaluation n\'est pas ouverte. Voyez avec votre enseignant.';
const MESSAGE_NOM = 'Nom introuvable dans la liste de la classe.';
const MESSAGE_AUTRE_POSTE = 'Cette auto-évaluation est déjà commencée sur un autre poste. Si c\'est bien la vôtre, demandez à votre enseignant de libérer votre nom.';
const MESSAGE_PAS_VALIDE = 'Votre premier essai n\'est pas encore corrigé : vous pourrez retenter quand votre enseignant aura validé votre note.';
const MESSAGE_DEUX_ESSAIS = 'Vous avez déjà fait vos deux essais pour cette auto-évaluation.';
const MESSAGE_PAS_ASSEZ = 'Cette auto-évaluation n\'a pas assez d\'exercices disponibles. Prévenez votre enseignant.';
export const ESSAIS_MAX = 2;

export function idEssai(sessionId: string, etudiantId: string, tentative: number): string {
  return idCopie(sessionId, etudiantId) + (tentative > 1 ? '_' + tentative : '');
}

type EtatEssai = 'a_faire' | 'en_cours' | 'rendu' | 'corrige';

function etatEssai(c: Donnees | null): EtatEssai {
  if (!c) return 'a_faire';
  if (c.retour) return 'corrige';
  return estActive(c) ? 'en_cours' : 'rendu';
}

// ── Liste vue par l'étudiant (joinTdSpace) ───────────────────────────────────
// Auto-évaluations ouvertes de la classe, et fermées où l'étudiant a au moins une note validée.
// Une note n'est renvoyée que pour une copie tenue par ce poste : rien d'autre ne sort, ni la
// réponse, ni la note d'un essai composé ailleurs (« Libérer le nom » pour la relire ici).
export async function lignesAutoeval(sessions: FirebaseFirestore.QueryDocumentSnapshot[], etudiantId: string, uid: string): Promise<Donnees[]> {
  const lignes: Donnees[] = [];
  for (const doc of sessions) {
    const s = doc.data() as Donnees;
    const refs = [1, 2].map((t) => db().collection(COL.copies).doc(idEssai(doc.id, etudiantId, t)));
    const lues = await db().getAll(...refs);
    const copies: (Donnees | null)[] = [];
    for (let i = 0; i < lues.length; i++) {
      let c: Donnees | null = lues[i].exists ? lues[i].data() as Donnees : null;
      if (c && expiree(c)) c = await constaterExpiration(refs[i], 'temps écoulé (constaté à l\'ouverture de l\'espace TD)');
      copies.push(c);
    }
    const ouverte = s.statut === 'ouverte';
    if (!ouverte && !copies.some((c) => c && c.retour)) continue;
    const essais = copies.map((c, i) => {
      const e: Donnees = { tentative: i + 1, etat: etatEssai(c) };
      if (!c) return e;
      e.copie_id = refs[i].id;
      e.sur_ce_poste = c.uid === uid;
      if (!c.uid) e.libre = true;
      if (e.etat === 'en_cours') e.fin = millis(c.fin);
      if (e.etat === 'corrige' && c.uid === uid) e.note = c.retour.note;
      return e;
    }).filter((e, i) => copies[i] || (i === 0 && !copies[1]));   // essais existants (sinon : essai 1 « à faire »)
    // Note retenue : la meilleure des notes validées (à égalité, la première).
    let retenue: number | null = null;
    let meilleure = -1;
    copies.forEach((c, i) => {
      if (c && c.retour && typeof c.retour.note === 'number' && c.retour.note > meilleure) { meilleure = c.retour.note; retenue = i + 1; }
    });
    let action: string | null = null;
    if (copies.some((c) => c && estActive(c))) action = 'reprendre';
    else if (ouverte && !copies[0] && !copies[1]) action = 'commencer';
    else if (ouverte && copies[0] && copies[0].retour && !copies[1]) action = 'retenter';
    lignes.push({
      session_id: doc.id, titre: s.titre, chapitre: s.chapitre || null, statut: s.statut,
      exercices_par_etudiant: s.exercices_par_etudiant, duree_minutes: s.duree_minutes,
      essais, retenue, action
    });
  }
  lignes.sort((a, b) => String(a.chapitre || a.titre).localeCompare(String(b.chapitre || b.titre), 'fr', { numeric: true }));
  return lignes;
}

// ── Étudiant : « Commencer », « Reprendre », « Retenter (dernier essai) » ──────
// Sans « tentative » : l'essai en cours est renvoyé tel quel (mêmes règles de poste qu'un TD) ;
// sinon l'essai suivant est créé, s'il est permis. Avec « tentative » (1 ou 2) : rattache à ce poste
// la copie de cet essai si le nom a été libéré (relire sa correction depuis un autre poste).
export const startAutoevalCopy = onCall(OPTIONS, async (req) => {
  const uid = uidDe(req);
  const d = req.data || {};
  const sessionId = texte(d.session_id, 'session_id');
  const etudiantId = texte(d.etudiant_id, 'etudiant_id');
  const demandee = d.tentative === undefined || d.tentative === null ? null : entier(d.tentative, 'tentative', 1, ESSAIS_MAX);
  const sessionRef = db().collection(COL.sessions).doc(sessionId);
  const ss = await sessionRef.get();
  if (!ss.exists || (ss.data() as Donnees).type !== 'autoeval') throw new HttpsError('not-found', MESSAGE_INTROUVABLE);
  const session = ss.data() as Donnees;
  const classe = await db().collection(COL.classes).doc(session.classe_id).get();
  const etudiants: Donnees[] = classe.exists
    ? ((classe.data() as Donnees).etudiants || []).filter((s: Donnees) => s.actif !== false)
    : (session.etudiants || []);
  const etudiant = etudiants.find((s) => s.id === etudiantId);
  if (!etudiant) throw new HttpsError('not-found', MESSAGE_NOM);

  const refs = [1, 2].map((t) => db().collection(COL.copies).doc(idEssai(sessionId, etudiantId, t)));
  if (demandee) return reprendre(refs[demandee - 1], uid, sessionId, etudiantId, session.statut, false);

  const lues = await db().getAll(...refs);
  const copies = lues.map((x) => x.exists ? x.data() as Donnees : null);
  const enCours = copies.findIndex((c) => c && estActive(c));
  if (enCours !== -1) return reprendre(refs[enCours], uid, sessionId, etudiantId, session.statut, true);
  if (session.statut !== 'ouverte') throw new HttpsError('failed-precondition', MESSAGE_FERMEE);
  // Essai 2 présent (même si l'enseignant a supprimé le premier) : jamais d'essai de plus.
  let tentative: number;
  if (copies[1]) throw new HttpsError('failed-precondition', MESSAGE_DEUX_ESSAIS);
  else if (!copies[0]) tentative = 1;
  else if (!copies[0].retour) throw new HttpsError('failed-precondition', MESSAGE_PAS_VALIDE);
  else tentative = 2;

  // Tirage hors transaction (lecture de la banque) : exercices actifs de la session, jamais un
  // exercice à diagramme papier ; priorité aux exercices jamais faits ; au second essai, ceux du
  // premier essai sont écartés tant qu'il en reste assez (sinon ils reviennent, avec d'autres valeurs).
  const n: number = session.exercices_par_etudiant || DEFAUTS_AUTO.exercices_par_etudiant;
  const candidats = (await chargerExercices(session.exercice_ids || [])).filter((ex) => ex.actif !== false && !surPapier(ex));
  const hist = await db().collection(COL.historique).doc(etudiantId).get();
  const dejaFaits: string[] = hist.exists ? ((hist.data() as Donnees).exercice_ids || []) : [];
  let premier: string[] = [];
  if (tentative === 2) {
    const p = (await db().collection(COL.prive).doc(refs[0].id).get()).data() as Donnees | undefined;
    premier = Object.keys((p && p.attributions) || {}).map((k) => p!.attributions[k].exercice_id).filter((x: any) => typeof x === 'string');
  }
  let choisis = choisirExercices(candidats, dejaFaits, premier, n);
  if (choisis.length < n) {
    const deja = choisis.map((ex) => ex.id);
    choisis = choisis.concat(choisirExercices(candidats.filter((ex) => deja.indexOf(ex.id) === -1), [], [], n - choisis.length));
  }
  if (choisis.length < n) throw new HttpsError('failed-precondition', MESSAGE_PAS_ASSEZ);
  const attributions: Attribution[] = choisis.map((ex, i) => construireAttribution(ex, i + 1, null));
  const copieRef = refs[tentative - 1];
  const priveRef = db().collection(COL.prive).doc(copieRef.id);
  const histRef = db().collection(COL.historique).doc(etudiantId);

  return db().runTransaction(async (tx) => {
    const [fs, c1, c2] = await Promise.all([tx.get(sessionRef), tx.get(refs[0]), tx.get(refs[1])]);
    const fraiche = fs.data() as Donnees;
    if (!fs.exists || fraiche.statut !== 'ouverte') throw new HttpsError('failed-precondition', MESSAGE_FERMEE);
    // L'état des essais a pu changer depuis la première lecture (double clic, autre poste) :
    // on ne crée rien, l'étudiant recommence son geste.
    const avant = [c1.exists ? c1.data() as Donnees : null, c2.exists ? c2.data() as Donnees : null];
    if (avant[1] || avant[tentative - 1] || (tentative === 2 && !(avant[0] && avant[0].retour))) throw new HttpsError('aborted', 'Réessayez.');

    const debut = Date.now();
    const duree: number = fraiche.duree_minutes || DEFAUTS_AUTO.duree_minutes;
    const fin = debut + duree * 60000;
    const privees: Donnees = {};
    attributions.forEach((a) => { privees[a.publique.id] = a.privee; });
    tx.set(copieRef, {
      session_id: sessionId, etudiant_id: etudiantId, nom: etudiant.nom, uid,
      titre: fraiche.titre, type: 'autoeval', tentative, chapitre: fraiche.chapitre || null,
      statut: 'connecte',
      debut: Timestamp.fromMillis(debut),
      fin: Timestamp.fromMillis(fin),
      rendue_a: null,
      attributions: attributions.map((a) => a.publique),
      reponses: {},
      exercice_courant: attributions[0].publique.id,
      changements_utilises: 0,
      collages_bloques: 0,
      quota_remplacements: 0,
      delai_perte_focus_ms: fraiche.delai_perte_focus_ms || DEFAUTS.delai_perte_focus_ms,
      message: null,
      absence_depuis: null,
      created_at: FieldValue.serverTimestamp(), updated_at: FieldValue.serverTimestamp()
    });
    tx.set(priveRef, {
      session_id: sessionId, etudiant_id: etudiantId, type: 'autoeval', tentative, chapitre: fraiche.chapitre || null,
      attributions: privees, historique: {}, absence: null,
      created_at: FieldValue.serverTimestamp(), updated_at: FieldValue.serverTimestamp()
    });
    tx.set(histRef, { exercice_ids: FieldValue.arrayUnion(...attributions.map((a) => a.privee.exercice_id)), updated_at: FieldValue.serverTimestamp() }, { merge: true });
    tx.set(refNouvelEvenement(), donneesEvenement({
      session_id: sessionId, copie_id: copieRef.id, etudiant_id: etudiantId, type: 'depart',
      detail: 'auto-évaluation commencée par l\'étudiant (essai ' + tentative + '), ' + duree + ' minutes'
    }));
    return { copie_id: copieRef.id, tentative, statut: 'connecte', fin, maintenant: Date.now() };
  });
});

// Copie existante d'un essai : renvoyée telle quelle à son poste ; reprise après « Libérer le nom »
// (rattachée au nouveau poste, minuteur inchangé) ; au temps écoulé, rendue. Session fermée : seule
// une copie notée se reprend (relire sa correction). enCours : appel sans « tentative ».
async function reprendre(ref: FirebaseFirestore.DocumentReference, uid: string, sessionId: string, etudiantId: string,
  statutSession: string, enCours: boolean): Promise<Donnees> {
  return db().runTransaction(async (tx) => {
    const cs = await tx.get(ref);
    if (!cs.exists) throw new HttpsError('not-found', 'Cet essai n\'existe pas.');
    const c = cs.data() as Donnees;
    if (c.uid && c.uid !== uid) throw new HttpsError('already-exists', MESSAGE_AUTRE_POSTE);
    if (statutSession === 'archivee' || (statutSession !== 'ouverte' && !c.retour && !enCours)) throw new HttpsError('failed-precondition', MESSAGE_FERMEE);
    let statut = c.statut;
    if (expiree(c)) {
      figer(tx, ref, c, 'rendue_auto', 'timeout', 'temps écoulé (constaté à la reprise)');
      statut = 'rendue_auto';
    }
    if (!c.uid) {
      tx.update(ref, { uid, updated_at: FieldValue.serverTimestamp() });
      tx.set(refNouvelEvenement(), donneesEvenement({
        session_id: sessionId, copie_id: ref.id, etudiant_id: etudiantId, type: 'reconnect', detail: 'reprise après libération du nom'
      }));
    }
    return { copie_id: ref.id, tentative: c.tentative || 1, statut, fin: millis(c.fin), maintenant: Date.now() };
  });
}
