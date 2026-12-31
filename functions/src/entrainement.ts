// Entraînement en continu (docs/superpowers/specs/2026-12-08-entrainement-td-design.md).
// L'étudiant entre dans l'espace TD (code fixe de sa classe, puis son nom), voit l'entraînement
// ouvert pour sa classe et enchaîne les exercices un à un, sans minuteur : chaque exercice est une
// copie à part (id <séance>_<étudiant>_<rang>), rendue, pré-corrigée et relue comme une copie
// d'évaluation. Le moteur pur js/devoir/devoirEntrainement.js (copié dans functions/vendor/)
// décide de la liste et de l'exercice suivant.
import { onCall } from 'firebase-functions/v2/https';
import {
  db, COL, OPTIONS, Donnees, HttpsError, Timestamp, FieldValue, uidDe, texte,
  refNouvelEvenement, donneesEvenement, estReveil, REVEIL, etudiantsActifs, STATUTS_RENDUS, millisOuNull, millis,
  etudiantDeLaClasse, plafondIaEtudiantAtteint, MESSAGE_PLAFOND_IA_ETUDIANT
} from './commun';
import { chargerExercices, construireAttribution, validerExercice } from './tirage';
import { idCopie } from './session';
import { traiterRetour } from './antitriche';
// Rangs (Task 6) : entrainement.ts dépend de rang.ts, jamais l'inverse (pas de cycle, C7).
import {
  rangsActifs, exigerRangsActifs, refRang, idCase, banquePromo, compterParNiveau, noteDe, ficheEnErreurIa, longueurUtile
} from './rang';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const Entrainement: any = require('../vendor/devoirEntrainement.js');
// eslint-disable-next-line @typescript-eslint/no-var-requires
const Antitriche: any = require('../vendor/devoirAntitriche.js');
// eslint-disable-next-line @typescript-eslint/no-var-requires
const Rang: any = require('../vendor/devoirRang.js');

export const TYPE_ENTRAINEMENT = 'entrainement';
const MESSAGE_FERME = 'Cet entraînement est fermé.';
const MESSAGE_INTROUVABLE = 'Entraînement introuvable.';
// Pas de minuteur : la fin d'une copie d'entraînement est repoussée d'un an (les contrôles de
// temps des brouillons et du rendu restent ceux d'une copie ordinaire).
const SANS_LIMITE_MS = 365 * 24 * 3600 * 1000;
// Copie qui compte comme « en cours » (verrouillée comprise) : moteur partagé avec le panneau.
function enCours(c: Donnees): boolean { return Entrainement.enCours(c); }

// Copie de promotion (rangs) : hors de la liste figée, elle ne compte ni dans « faits » ni dans
// « total » (C8) ; l'étudiant et le front n'en reçoivent que { palier_vise, essai } (C13).
function estObjet(v: any): boolean { return !!v && typeof v === 'object' && !Array.isArray(v); }
function estPromo(c: Donnees | null | undefined): boolean { return !!c && estObjet(c.promo); }
function promoPublique(c: Donnees | null | undefined): Donnees | null {
  return c && estPromo(c) ? { palier_vise: c.promo.palier_vise, essai: c.promo.essai } : null;
}
const MESSAGE_PROMO_ATTENTE = 'Votre copie de promotion est en cours de correction, revenez dans une minute.';
const MESSAGE_PROMO_PREVENIR = 'Votre copie de promotion attend sa correction : prévenez votre enseignant.';
const MESSAGE_PROMO_BANQUE = 'Pas assez d\'exercices pour votre promotion : prévenez votre enseignant.';
const MESSAGE_TERMINEZ = 'Terminez d\'abord votre exercice en cours.';
// Essai suivant d'une promo lancée impossible à créer : la vraie raison, pour startPromotion.
const MESSAGES_PROMO_INDISPONIBLE: Record<string, string> = {
  saison_absente: 'Pas de saison en cours',
  saison_fermee: 'La saison est fermée : votre promotion reprendra à sa réouverture.',
  banque: MESSAGE_PROMO_BANQUE
};

// ── Enseignant : création (appelée par createSession, type « entrainement ») ─────
export async function creerSessionEntrainement(d: Donnees): Promise<Donnees> {
  const classeId = texte(d.classe_id, 'classe_id');
  const chapitres: string[] = Array.isArray(d.chapitres)
    ? Array.from(new Set(d.chapitres.filter((c: any) => typeof c === 'string' && c.trim() && c.length <= 20).map((c: string) => c.trim())))
    : [];
  if (!chapitres.length || chapitres.length > 30) throw new HttpsError('invalid-argument', 'Choisissez au moins un chapitre.');
  const classe = await db().collection(COL.classes).doc(classeId).get();
  if (!classe.exists) throw new HttpsError('not-found', 'Classe introuvable.');
  const cl = classe.data() as Donnees;
  if (!cl.code_td) throw new HttpsError('failed-precondition', 'Donnez d\'abord un code des TD à cette classe : les étudiants entrent avec ce code.');
  const etudiants = etudiantsActifs(cl).map((s: Donnees) => ({ id: s.id, nom: s.nom }));
  if (!etudiants.length) throw new HttpsError('failed-precondition', 'La classe ne contient aucun étudiant actif.');

  // Liste figée à l'ouverture : la banque peut changer ensuite sans changer cet entraînement.
  const banque = await db().collection(COL.exercices).where('chapitre', 'in', chapitres.slice(0, 30)).get();
  const exercices = Entrainement.candidats(banque.docs.map((doc) => Object.assign({}, doc.data(), { id: doc.id })), chapitres);
  if (!exercices.length) throw new HttpsError('failed-precondition', 'Aucun exercice facile ou moyen dans ce chapitre.');
  const charges = await chargerExercices(exercices.map((x: Donnees) => x.id));
  for (const ex of charges) {
    const erreurs = validerExercice(ex);
    if (erreurs.length) throw new HttpsError('failed-precondition', 'L\'exercice « ' + ex.id + ' » ne passe pas la validation : ' + erreurs[0]);
  }
  // Par défaut, le modèle « Entraînement » : sorties libres, collage permis.
  const regles = Antitriche.normaliser(d.regles && typeof d.regles === 'object' ? d.regles : Antitriche.MODELES.entrainement.regles);
  const ref = db().collection(COL.sessions).doc();
  await ref.set({
    type: TYPE_ENTRAINEMENT,
    titre: Entrainement.titre(chapitres),
    classe_id: classeId, classe_nom: cl.nom || '', etudiants, chapitres,
    exercice_ids: charges.map((ex) => ex.id),
    exercices: charges.map((ex) => ({ id: ex.id, titre: ex.titre, chapitre: ex.chapitre || null, difficulte: ex.difficulte || 1 })),
    code: null, statut: 'brouillon', lancee_a: null,
    duree_minutes: null, exercices_par_etudiant: 1,
    regles, quota_remplacements: regles.quota_remplacements, delai_perte_focus_ms: regles.delai_perte_focus_ms,
    format_reponse: 'unique',
    // Chaque exercice rendu part aussitôt à la pré-correction (file.ts, onCopieEcrite).
    pre_correction_auto: true,
    ouverte_a: null, fermee_a: null,
    created_at: FieldValue.serverTimestamp(), updated_at: FieldValue.serverTimestamp()
  });
  return { session_id: ref.id, total: charges.length, avertissement: null };
}

// ── Avancement d'un étudiant ─────────────────────────────────────────────────
// Copies de cet étudiant pour cet entraînement, et exercices déjà faits (lus dans les parties
// privées : un exercice remplacé par l'anti-triche compte aussi comme vu).
function requeteCopies(sessionId: string, etudiantId: string) {
  return db().collection(COL.copies).where('session_id', '==', sessionId).where('etudiant_id', '==', etudiantId);
}

async function faitsDe(docs: FirebaseFirestore.QueryDocumentSnapshot[], tx?: FirebaseFirestore.Transaction): Promise<string[]> {
  const refsPrives = docs.map((doc) => db().collection(COL.prive).doc(doc.id));
  const prives = refsPrives.length ? (tx ? await tx.getAll(...refsPrives) : await db().getAll(...refsPrives)) : [];
  const faits: string[] = [];
  prives.forEach((p, i) => {
    // Copie de promotion : la liste de l'entraînement n'est pas touchée (C8).
    if (estPromo(docs[i].data())) return;
    const atts = ((p.data() || {}) as Donnees).attributions || {};
    Object.keys(atts).forEach((k) => { if (atts[k] && atts[k].exercice_id && faits.indexOf(atts[k].exercice_id) === -1) faits.push(atts[k].exercice_id); });
  });
  return faits;
}

async function lireCopiesEtudiant(sessionId: string, etudiantId: string, tx?: FirebaseFirestore.Transaction) {
  const q = requeteCopies(sessionId, etudiantId);
  const snap = tx ? await tx.get(q) : await q.get();
  return { docs: snap.docs, faits: await faitsDe(snap.docs, tx) };
}

// Exercices de la banque lus une seule fois par appel, même pour plusieurs entraînements (espace TD) :
// identifiant → exercice (null : absent de la banque). Les promesses sont gardées, pour que deux
// lignes calculées en même temps ne relisent pas les mêmes documents.
export type CacheExercices = Map<string, Promise<Donnees | null>>;
async function exercicesEnCache(ids: string[], cache?: CacheExercices): Promise<Donnees[]> {
  if (!cache) return chargerExercices(ids);
  const manquants = Array.from(new Set(ids.filter((id) => !cache.has(id))));
  if (manquants.length) {
    const lus = chargerExercices(manquants);
    manquants.forEach((id) => cache.set(id, lus.then((liste) => liste.find((ex) => ex.id === id) || null)));
  }
  const tous = await Promise.all(ids.map((id) => cache.get(id) as Promise<Donnees | null>));
  return tous.filter((ex): ex is Donnees => !!ex);
}

async function idsActifs(session: Donnees, cache?: CacheExercices): Promise<string[]> {
  return (await exercicesEnCache(session.exercice_ids || [], cache)).filter((ex) => ex.actif !== false).map((ex) => ex.id);
}

// Ligne de l'espace TD (joinTdSpace) pour un entraînement. Fermé et sans aucun exercice rendu, il
// n'est pas affiché (td.ts) : ni parties privées ni banque ne sont lues pour lui.
export async function ligneEspace(sessionId: string, session: Donnees, etudiantId: string, cache?: CacheExercices): Promise<Donnees> {
  const docs = (await requeteCopies(sessionId, etudiantId).get()).docs;
  const courante = docs.find((doc) => enCours(doc.data()));
  // Exercices rendus, dont l'étudiant peut relire le corrigé (getTrainingCorrection).
  const rendus = docs.filter((doc) => STATUTS_RENDUS.indexOf(doc.data().statut) !== -1).length;
  if (session.statut !== 'ouverte' && !rendus) {
    return {
      session_id: sessionId, titre: session.titre, statut: session.statut,
      faits: 0, total: (session.exercice_ids || []).length, en_cours: courante ? courante.id : null, rendus: 0, termine: false
    };
  }
  const [faitsLus, actifs] = await Promise.all([faitsDe(docs), idsActifs(session, cache)]);
  const av = Entrainement.avancement(session.exercice_ids || [], faitsLus, actifs);
  // Exercice en cours compté comme « fait » dans les parties privées : on ne compte que les rendus
  // (une copie de promotion n'y est jamais comptée).
  const faits = Math.max(0, av.faits - (courante && !estPromo(courante.data()) ? 1 : 0));
  return {
    session_id: sessionId, titre: session.titre, statut: session.statut,
    faits, total: av.total, en_cours: courante ? courante.id : null,
    rendus,
    termine: !courante && Entrainement.suivant(session.exercice_ids || [], faitsLus, actifs, () => 0) === null
  };
}

// ── Création d'une copie d'exercice (liste ou promotion) ──────────────────────
// Extrait de nextTrainingExercise : copie, partie privée, historique, événement « depart » et,
// au besoin, « changement_poste ». Partagé avec la promotion (startPromotion, essais suivants).
// tx.create : deux demandes simultanées ne créent pas deux fois le même rang ; la seconde échoue,
// est rejouée et retrouve alors l'exercice en cours.
export function creerCopieExercice(tx: FirebaseFirestore.Transaction, p: {
  sessionId: string; session: Donnees; etudiant: Donnees; uid: string; exercice: Donnees;
  rang: number; numero: number | null; precedente: Donnees | null; promo?: Donnees | null; maintenant?: number
}): { copie_id: string } {
  const { sessionId, session, etudiant, uid, exercice: ex, rang, numero, precedente } = p;
  const etudiantId: string = etudiant.id;
  const copieId = idCopie(sessionId, etudiantId) + '_' + rang;
  const a = construireAttribution(ex, 1, null, session.format_reponse === 'unique');
  const maintenant = p.maintenant || Date.now();
  const copie: Donnees = {
    type: TYPE_ENTRAINEMENT, session_id: sessionId, etudiant_id: etudiantId, nom: etudiant.nom, uid, rang, numero,
    titre: session.titre,
    statut: 'connecte',
    debut: Timestamp.fromMillis(maintenant),
    fin: Timestamp.fromMillis(maintenant + SANS_LIMITE_MS),
    rendue_a: null,
    attributions: [a.publique],
    reponses: {},
    exercice_courant: a.publique.id,
    changements_utilises: 0,
    collages_bloques: 0,
    quota_remplacements: session.quota_remplacements,
    delai_perte_focus_ms: session.delai_perte_focus_ms,
    regles: Antitriche.deCopie(session),
    message: null,
    absence_depuis: null,
    created_at: FieldValue.serverTimestamp(), updated_at: FieldValue.serverTimestamp()
  };
  // Copie de promotion : { saison_id, palier_vise, essai, niveau, seuil, difficulte } (C9).
  if (p.promo) copie.promo = p.promo;
  tx.create(db().collection(COL.copies).doc(copieId), copie);
  tx.set(db().collection(COL.prive).doc(copieId), {
    session_id: sessionId, etudiant_id: etudiantId,
    attributions: { [a.publique.id]: a.privee }, historique: {}, absence: null,
    created_at: FieldValue.serverTimestamp(), updated_at: FieldValue.serverTimestamp()
  });
  // Historique de l'étudiant : une évaluation suivante préférera les exercices jamais vus.
  tx.set(db().collection(COL.historique).doc(etudiantId), { exercice_ids: FieldValue.arrayUnion(ex.id), updated_at: FieldValue.serverTimestamp() }, { merge: true });
  tx.set(refNouvelEvenement(), donneesEvenement({
    session_id: sessionId, copie_id: copieId, etudiant_id: etudiantId, type: 'depart',
    detail: p.promo ? 'essai ' + p.promo.essai + ' de la promotion' : 'exercice ' + rang + ' de l\'entraînement'
  }));
  // Nouvel exercice sur un autre poste que le précédent : journalisé aussi (un camarade qui aurait
  // pris le nom d'un autre entre deux exercices se voit dans le suivi).
  if (precedente && precedente.uid && precedente.uid !== uid) {
    tx.set(refNouvelEvenement(), donneesEvenement({
      session_id: sessionId, copie_id: copieId, etudiant_id: etudiantId, type: 'changement_poste', detail: 'nouvel exercice sur un autre poste'
    }));
  }
  return { copie_id: copieId };
}

// Rang suivant le plus haut (et non le nombre de copies) : une note supprimée par l'enseignant
// laisse un trou, que le rang ne doit pas réutiliser.
function rangSuivant(docs: FirebaseFirestore.QueryDocumentSnapshot[]): { rang: number; precedente: Donnees | null } {
  const precedente = docs.reduce((m: Donnees | null, doc) => (!m || (doc.data().rang || 0) > (m.rang || 0)) ? doc.data() : m, null);
  return { rang: (precedente ? (precedente.rang || 0) : 0) + 1, precedente };
}

// Changement de poste sur une copie reprise : l'exercice suit l'étudiant, l'ancien poste perd la main.
function reprendreSurCePoste(tx: FirebaseFirestore.Transaction, doc: FirebaseFirestore.DocumentSnapshot, uid: string, etudiantId: string): void {
  const c = doc.data() as Donnees;
  if (c.uid === uid) return;
  tx.update(doc.ref, { uid, updated_at: FieldValue.serverTimestamp() });
  tx.set(refNouvelEvenement(), donneesEvenement({
    session_id: c.session_id, copie_id: doc.id, etudiant_id: etudiantId, type: 'changement_poste', detail: 'reprise sur un autre poste'
  }));
}

// ── Promotion (rangs, Task 6) ────────────────────────────────────────────────
// Banque d'un chapitre lue hors transaction, une fois par appel (indicative, comme la liste).
type Banques = Map<string, Donnees[]>;
async function banqueDe(cache: Banques, chapitre: string): Promise<Donnees[]> {
  if (!cache.has(chapitre)) cache.set(chapitre, await banquePromo(chapitre));
  return cache.get(chapitre) as Donnees[];
}

// promo_lancee de devoir_rang, ou null si elle est périmée (I1) : sa saison a été fermée et une
// AUTRE saison de la classe est ouverte depuis. La série n'a plus de suite possible (sa saison
// ne peut plus être rouverte tant que l'autre l'est) : elle ne bloque ni l'entraînement ni une
// nouvelle promo, que startPromotion écrit à sa place. Sans saison ouverte, la série reste
// lancée (elle reprendra à la réouverture de sa saison). Lecture seule (transaction).
async function promoEnVigueur(tx: FirebaseFirestore.Transaction, classeId: string, etat: Donnees | null): Promise<Donnees | null> {
  const pl = etat && estObjet(etat.promo_lancee) ? etat.promo_lancee as Donnees : null;
  if (!pl) return null;
  const saisons = await tx.get(db().collection(COL.rangSaisons).where('classe_id', '==', classeId));
  const autreOuverte = saisons.docs.some((d) => d.id !== pl.saison_id && (d.data() as Donnees).etat === 'ouverte');
  return autreOuverte ? null : pl;
}

interface ContextePromo {
  sessionId: string; session: Donnees; etudiant: Donnees; uid: string;
  docsSeance: FirebaseFirestore.QueryDocumentSnapshot[];    // copies de l'étudiant dans cette séance
  pl: Donnees;                                               // promo_lancee de devoir_rang
  banques: Banques;
}

// Suite d'une promo lancée : copie de promo en cours (quelle que soit la séance), attente de sa
// note (sans limite de temps, Q3), essai suivant (même niveau, même seuil), null quand la série
// est jouée (reprise normale), ou { indisponible } quand l'essai suivant ne peut pas être créé.
// Lectures seulement avant les écritures (transaction).
async function etapePromo(tx: FirebaseFirestore.Transaction, x: ContextePromo): Promise<Donnees | null> {
  const etudiantId: string = x.etudiant.id;
  const pl = x.pl;
  const depuis = millis(pl.a);
  // Copies de la série : copies de promo de l'étudiant pour cette saison et ce palier, créées
  // depuis le lancement (une série manquée plus tôt dans la saison n'en fait pas partie).
  const toutes = await tx.get(db().collection(COL.copies).where('etudiant_id', '==', etudiantId));
  const serie = toutes.docs.filter((doc) => {
    const c = doc.data() as Donnees;
    return c.type === TYPE_ENTRAINEMENT && estPromo(c) && c.promo.saison_id === pl.saison_id && c.promo.palier_vise === pl.palier_vise &&
      millis(c.debut) >= depuis;
  }).sort((a, b) => ((a.data().promo.essai || 0) - (b.data().promo.essai || 0)) || (millis(a.data().debut) - millis(b.data().debut)));
  const rendues = serie.filter((doc) => STATUTS_RENDUS.indexOf(doc.data().statut) !== -1);
  // Parties privées de toute la série (exercice tiré, note, état de la pré-correction) et
  // événements des copies rendues (un essai retiré du jeu par l'enseignant ne compte pas).
  const prives = serie.length ? await tx.getAll(...serie.map((doc) => db().collection(COL.prive).doc(doc.id))) : [];
  const evts = rendues.length ? await tx.getAll(...rendues.map((doc) => db().collection(COL.rangEvenements).doc(doc.id))) : [];
  const erreursIa: boolean[] = [];
  for (const doc of rendues) erreursIa.push(await ficheEnErreurIa(doc.id, tx));
  const priveDe = (i: number): Donnees => (prives[i].exists ? prives[i].data() : {}) as Donnees;
  const essais = serie.map((doc, k) => {
    const c = doc.data() as Donnees;
    const i = rendues.indexOf(doc);
    if (i === -1) return { copie_id: doc.id, en_cours: enCours(c), s: null, vide: false, annule: false, bloquee: false };
    const p = priveDe(k);
    const note = noteDe(p.correction, erreursIa[i]);
    const s = note ? Math.min(1, Math.max(0, note.note / 20)) : null;
    const etat = estObjet(p.pre_correction) ? p.pre_correction.etat : null;
    return {
      copie_id: doc.id, en_cours: false, s, vide: s !== null && Rang.estVide(s, longueurUtile(c.reponses)),
      annule: evts[i].exists && (evts[i].data() as Donnees).annule === true,
      // Pré-correction en échec, en pause (plafond IA du jour) ou fiche en erreur : l'enseignant doit agir.
      bloquee: erreursIa[i] || etat === 'echec' || etat === 'en_pause'
    };
  });
  const suite = Rang.suitePromo(essais, pl.seuil);
  if (suite.action === 'terminee') return null;
  if (suite.action === 'reprendre' || suite.action === 'attendre') {
    const doc = serie.find((d) => d.id === suite.copie_id) as FirebaseFirestore.QueryDocumentSnapshot;
    const c = doc.data() as Donnees;
    if (suite.action === 'attendre') {
      return { attente_promo: true, copie_id: doc.id, promo: promoPublique(c), message: suite.bloquee ? MESSAGE_PROMO_PREVENIR : MESSAGE_PROMO_ATTENTE };
    }
    reprendreSurCePoste(tx, doc, x.uid, etudiantId);
    return { copie_id: doc.id, session_id: c.session_id, rang: c.rang || null, numero: null, promo: promoPublique(c), reprise: true };
  }
  // Essai suivant : chapitre de la saison de la promo, même niveau et même seuil que l'essai 1.
  // Impossible à créer (saison disparue ou fermée, plus d'exercice à ce niveau) : on le signale à
  // l'appelant, sans rien écrire — nextTrainingExercise ne bloque jamais l'entraînement pour ça.
  const saison = await tx.get(db().collection(COL.rangSaisons).doc(pl.saison_id));
  if (!saison.exists) return { indisponible: 'saison_absente' };
  if ((saison.data() as Donnees).etat !== 'ouverte') return { indisponible: 'saison_fermee' };
  const banque = (await banqueDe(x.banques, String((saison.data() as Donnees).chapitre))).filter((e) => (e.difficulte || 1) === pl.niveau);
  if (!banque.length) return { indisponible: 'banque' };
  const hist = await tx.get(db().collection(COL.historique).doc(etudiantId));
  const dejaSerie = serie.map((doc, k) => {
    const retenu = Entrainement.exerciceDeCopie((doc.data() as Donnees).attributions, priveDe(k).attributions || {});
    return retenu ? retenu.exercice_id : null;
  }).filter(Boolean);
  const id = Rang.exercicePromo(banque, hist.exists ? ((hist.data() as Donnees).exercice_ids || []) : [], dejaSerie, Math.random);
  if (!id) return { indisponible: 'banque' };
  const ex = banque.find((e) => e.id === id) as Donnees;
  return creerEssaiPromo(tx, x, ex, suite.essai, pl);
}

function creerEssaiPromo(tx: FirebaseFirestore.Transaction, x: ContextePromo, ex: Donnees, essai: number, pl: Donnees, maintenant?: number): Donnees {
  const { rang, precedente } = rangSuivant(x.docsSeance);
  const promo = {
    saison_id: pl.saison_id, palier_vise: pl.palier_vise, essai, niveau: pl.niveau, seuil: pl.seuil,
    difficulte: ex.difficulte || 1
  };
  const r = creerCopieExercice(tx, {
    sessionId: x.sessionId, session: x.session, etudiant: x.etudiant, uid: x.uid, exercice: ex,
    rang, numero: null, precedente, promo,
    // Jamais avant le lancement : la série se reconnaît à debut ≥ promo_lancee.a.
    maintenant: maintenant || Math.max(Date.now(), millis(pl.a))
  });
  return { copie_id: r.copie_id, session_id: x.sessionId, rang, numero: null, promo: promoPublique({ promo }) };
}

// Étudiant et séance d'entraînement d'un appel (liste de la classe à jour : un étudiant ajouté
// après l'ouverture peut entrer).
async function lireAppel(d: Donnees): Promise<{ sessionId: string; etudiantId: string; sessionRef: FirebaseFirestore.DocumentReference; session0: Donnees; etudiant: Donnees }> {
  const sessionId = texte(d.session_id, 'session_id');
  const etudiantId = texte(d.etudiant_id, 'etudiant_id');
  const sessionRef = db().collection(COL.sessions).doc(sessionId);
  const ss = await sessionRef.get();
  if (!ss.exists || (ss.data() as Donnees).type !== TYPE_ENTRAINEMENT) throw new HttpsError('not-found', MESSAGE_INTROUVABLE);
  const session0 = ss.data() as Donnees;
  const etudiant = await etudiantDeLaClasse(session0, etudiantId);
  return { sessionId, etudiantId, sessionRef, session0, etudiant };
}

// Deux demandes simultanées (double clic, deux onglets) : la seconde trouve le rang déjà créé
// et, rejouée, renvoie l'exercice en cours au lieu d'en créer un autre.
async function avecRejeu(essai: () => Promise<Donnees>): Promise<Donnees> {
  let r: Donnees | null = null;
  for (let i = 0; !r; i++) {
    try { r = await essai(); } catch (e) {
      const code = (e as Donnees).code;
      if (i < 3 && (code === 6 || code === 'already-exists' || code === 10 || code === 'aborted')) continue;
      throw e;
    }
  }
  return r;
}

// Reprise (rafraîchissement, autre poste) : une absence restée ouverte est soldée maintenant.
async function finir(r: Donnees, uid: string): Promise<Donnees> {
  if (r.reprise) {
    try { await traiterRetour(r.copie_id, uid, { detail: 'constaté à la reprise de l\'entraînement' }); } catch (e) { /* copie verrouillée ou déjà rendue */ }
    delete r.reprise;
  }
  return Object.assign(r, { maintenant: Date.now() });
}

// ── Étudiant : « Commencer », « Continuer » ou « Exercice suivant » ──────────
// Renvoie l'exercice en cours de l'étudiant (rattaché à ce poste, même s'il l'a commencé ailleurs)
// ou, s'il n'en a pas, en tire un nouveau parmi ceux qu'il n'a pas encore faits.
// Rangs allumés pour la classe (D9) : promo lancée → copie de promo, attente de sa note ou essai
// suivant, jamais un exercice normal ; sinon choix adaptatif (réussite attendue proche de 0,7),
// et le tirage habituel faute de θ. Classe éteinte : tirage habituel, une seule lecture de plus
// (l'interrupteur).
export const nextTrainingExercise = onCall(OPTIONS, async (req) => {
  if (estReveil(req)) return REVEIL;
  const uid = uidDe(req);
  const { sessionId, etudiantId, sessionRef, session0, etudiant } = await lireAppel(req.data || {});

  const exercices = (await chargerExercices(session0.exercice_ids || [])).filter((ex) => ex.actif !== false);
  const actifs = exercices.map((ex) => ex.id);
  const actif = await rangsActifs(session0.classe_id);
  // Cases (b) des exercices de la liste, indices du choix adaptatif : lues hors transaction.
  const cases: Record<string, Donnees> = {};
  if (actif) {
    const cles = Array.from(new Set(exercices.filter((ex) => ex.chapitre).map((ex) => idCase(String(ex.chapitre), ex.difficulte || 1))));
    if (cles.length) (await db().getAll(...cles.map((k) => db().collection(COL.rangCases).doc(k)))).forEach((doc) => { if (doc.exists) cases[doc.id] = doc.data() as Donnees; });
  }
  const banques: Banques = new Map();
  // Plafond de pré-corrections de l'étudiant pour aujourd'hui (commun.ts) : l'exercice en cours se
  // reprend toujours, mais aucun nouvel exercice de la liste n'est donné (il ne serait pas corrigé
  // avant demain). La promotion (rangs) suit son cours : sa correction attend, comme aujourd'hui.
  const plafondAtteint = await plafondIaEtudiantAtteint(session0.classe_id, etudiantId);

  const r = await avecRejeu(() => db().runTransaction(async (tx) => {
    const session = ((await tx.get(sessionRef)).data() || session0) as Donnees;
    const lu = await lireCopiesEtudiant(sessionId, etudiantId, tx);
    const liste: string[] = session.exercice_ids || [];
    const av = Entrainement.avancement(liste, lu.faits, actifs);
    const courante = lu.docs.find((doc) => enCours(doc.data()));
    if (courante) {
      const c = courante.data();
      reprendreSurCePoste(tx, courante, uid, etudiantId);
      return {
        copie_id: courante.id, rang: c.rang || lu.docs.length, numero: c.numero || null,
        faits: Math.max(0, av.faits - (estPromo(c) ? 0 : 1)), total: av.total, promo: promoPublique(c), reprise: true
      } as Donnees;
    }
    if (session.statut !== 'ouverte') throw new HttpsError('failed-precondition', MESSAGE_FERME);
    let etatRang: Donnees | null = null;
    if (actif) {
      const rs = await tx.get(refRang(session.classe_id || session0.classe_id, etudiantId));
      etatRang = rs.exists ? rs.data() as Donnees : null;
      const pl = await promoEnVigueur(tx, session.classe_id || session0.classe_id, etatRang);
      if (etatRang && pl) {
        const p = await etapePromo(tx, { sessionId, session, etudiant, uid, docsSeance: lu.docs, pl, banques });
        if (p && p.indisponible) {
          // L'étudiant n'est jamais privé d'entraînement : exercice de la liste ; la série reste
          // lancée (startPromotion en donne la raison) jusqu'à ce que l'enseignant y remédie.
          console.warn('[rang] essai de promotion impossible (' + p.indisponible + ') : exercice de la liste',
            { classe_id: session.classe_id || session0.classe_id, etudiant_id: etudiantId, saison_id: etatRang.promo_lancee.saison_id });
        } else if (p) return Object.assign({ faits: av.faits, total: av.total }, p);
      }
    }
    let id: string | null = null;
    if (etatRang && estObjet(etatRang.theta)) {
      const libres = liste.filter((x) => lu.faits.indexOf(x) === -1 && actifs.indexOf(x) !== -1);
      const candidats = libres.map((x) => exercices.find((e) => e.id === x) as Donnees)
        .filter((e) => e && e.chapitre).map((e) => ({ id: e.id, chapitre: String(e.chapitre), difficulte: e.difficulte || 1 }));
      id = Rang.choisirAdaptatif(candidats, etatRang.theta, cases, Math.random);
    }
    if (!id) id = Entrainement.suivant(liste, lu.faits, actifs, Math.random);
    if (!id) return { termine: true, faits: av.faits, total: av.total } as Donnees;
    // Seul un NOUVEL exercice de la liste est refusé (promotion et liste terminée : inchangées).
    if (plafondAtteint) throw new HttpsError('resource-exhausted', MESSAGE_PLAFOND_IA_ETUDIANT);
    const ex = exercices.find((x) => x.id === id) as Donnees;
    const { rang, precedente } = rangSuivant(lu.docs);
    // Numéro fixe de l'exercice dans la liste de l'entraînement (Ex. 1 à N) : le même pour
    // l'enseignant (tableau des notes) et pour l'étudiant, quel que soit l'ordre du tirage.
    const numero = Entrainement.numero(liste, id);
    const cree = creerCopieExercice(tx, { sessionId, session, etudiant, uid, exercice: ex, rang, numero, precedente });
    return { copie_id: cree.copie_id, rang, numero, faits: av.faits, total: av.total, promo: null } as Donnees;
  }));
  return finir(r, uid);
});

// ── Étudiant : « Lancer ma promo » ───────────────────────────────────────────
// Classe allumée, saison ouverte, porte atteinte (peutLancerPromo). Exercice du chapitre de la
// saison au niveau de niveauPromo (hors de la liste, qui s'arrête au niveau 3 : décision Q1),
// jamais fait d'abord. promo_lancee est écrit dans la même transaction que la copie. Idempotent
// (C6, Review Focus 4) : une promo déjà lancée renvoie sa copie en cours (ou son attente, ou son
// essai suivant) ; seule une copie NORMALE en cours dans la séance est refusée.
function messageRefusPromo(p: Donnees): string {
  if (p.raison === 'pas_de_saison') return 'Pas de saison en cours';
  if (p.raison === 'maitre') return 'Vous êtes déjà au rang Maître.';
  if (p.raison === 'attente') return 'Encore ' + p.restant + ' exercice' + (p.restant > 1 ? 's' : '') + ' avant de retenter votre promotion.';
  if (p.raison === 'promo_en_cours') return 'Votre promotion est déjà en cours.';
  return 'Votre promotion s\'ouvre à 100 PS, en division I.';
}

export const startPromotion = onCall(OPTIONS, async (req) => {
  if (estReveil(req)) return REVEIL;
  const uid = uidDe(req);
  const { sessionId, etudiantId, sessionRef, session0, etudiant } = await lireAppel(req.data || {});
  const classeId: string = session0.classe_id;
  await exigerRangsActifs(classeId);
  if (session0.statut !== 'ouverte') throw new HttpsError('failed-precondition', MESSAGE_FERME);
  const actifs = (await chargerExercices(session0.exercice_ids || [])).filter((ex) => ex.actif !== false).map((ex) => ex.id);
  const banques: Banques = new Map();

  const r = await avecRejeu(() => db().runTransaction(async (tx) => {
    const session = ((await tx.get(sessionRef)).data() || session0) as Donnees;
    if (session.statut !== 'ouverte') throw new HttpsError('failed-precondition', MESSAGE_FERME);
    const lu = await lireCopiesEtudiant(sessionId, etudiantId, tx);
    const av = Entrainement.avancement(session.exercice_ids || [], lu.faits, actifs);
    const ref = refRang(classeId, etudiantId);
    const rs = await tx.get(ref);
    const etat = (rs.exists ? rs.data() : {}) as Donnees;
    const courante = lu.docs.find((doc) => enCours(doc.data()));
    if (courante && !estPromo(courante.data())) throw new HttpsError('failed-precondition', MESSAGE_TERMINEZ);
    const ctx: ContextePromo = { sessionId, session, etudiant, uid, docsSeance: lu.docs, pl: {}, banques };
    // Série périmée (sa saison est fermée, une autre est ouverte) : ignorée, la nouvelle la remplace (I1).
    const enVigueur = await promoEnVigueur(tx, classeId, etat);
    if (enVigueur) {
      const p = await etapePromo(tx, Object.assign(ctx, { pl: enVigueur }));
      if (!p) throw new HttpsError('failed-precondition', 'Votre promotion est jouée : reprenez l\'entraînement.');
      if (p.indisponible) throw new HttpsError('failed-precondition', MESSAGES_PROMO_INDISPONIBLE[p.indisponible as string] || MESSAGE_PROMO_BANQUE);
      return Object.assign({ faits: av.faits, total: av.total }, p);
    }
    if (courante) {
      // Copie de promo en cours sans promo_lancee (état réécrit entre-temps) : on la rend telle quelle.
      const c = courante.data();
      reprendreSurCePoste(tx, courante, uid, etudiantId);
      return { copie_id: courante.id, session_id: sessionId, rang: c.rang || null, numero: null, faits: av.faits, total: av.total, promo: promoPublique(c), reprise: true };
    }
    const saisonEtat = estObjet(etat.saison) ? Object.assign({}, etat.saison, { promo_lancee: null }) : null;
    const peut = Rang.peutLancerPromo(saisonEtat);
    if (!peut.ok) throw new HttpsError('failed-precondition', messageRefusPromo(peut));
    const ss = await tx.get(db().collection(COL.rangSaisons).doc(saisonEtat.saison_id));
    if (!ss.exists || (ss.data() as Donnees).etat !== 'ouverte' || (ss.data() as Donnees).classe_id !== classeId) {
      throw new HttpsError('failed-precondition', 'Pas de saison en cours');
    }
    const banque = await banqueDe(banques, String((ss.data() as Donnees).chapitre));
    const niveau = Rang.niveauPromo(peut.palier_vise, compterParNiveau(banque));
    if (!niveau) throw new HttpsError('failed-precondition', MESSAGE_PROMO_BANQUE);
    const hist = await tx.get(db().collection(COL.historique).doc(etudiantId));
    const auNiveau = banque.filter((e) => (e.difficulte || 1) === niveau.niveau);
    const id = Rang.exercicePromo(auNiveau, hist.exists ? ((hist.data() as Donnees).exercice_ids || []) : [], [], Math.random);
    const ex = auNiveau.find((e) => e.id === id) as Donnees;
    const maintenant = Date.now();
    const pl = { saison_id: saisonEtat.saison_id, palier_vise: peut.palier_vise, niveau: niveau.niveau, seuil: niveau.seuil, a: Timestamp.fromMillis(maintenant) };
    const p = creerEssaiPromo(tx, Object.assign(ctx, { pl }), ex, 1, pl, maintenant);
    // Le rejeu garde promo_lancee tant que la série n'est pas jouée (C4) ; la saison stockée le
    // reçoit aussi : le bouton disparaît sans attendre le prochain rejeu.
    tx.set(ref, { promo_lancee: pl, saison: { promo_lancee: pl } }, { merge: true });
    return Object.assign({ faits: av.faits, total: av.total }, p);
  }));
  return finir(r, uid);
});

// ── Étudiant : corrigé détaillé d'un exercice rendu ─────────────────────────────
// Spec : docs/superpowers/specs/2026-12-10-entrainement-corrige-design.md. Dès qu'un exercice est
// rendu, l'étudiant compare sa réponse au corrigé de SA variante. Il ne reçoit jamais la note, le
// barème, la fiche de correction ni la liste de ses erreurs : seulement l'énoncé, sa réponse et le
// corrigé (étapes, résultat, réponse rédigée modèle, éléments attendus sans leurs points).
// Identification : celle de l'espace TD (séance d'entraînement + étudiant de la classe), sans lien
// au poste : l'étudiant revoit ses corrigés depuis n'importe quel poste, comme il reprend son
// exercice en cours depuis n'importe quel poste (décision du 2026-12-08).
const ATTRIBUTIONS_ECARTEES = ['invalidee', 'remplacement_annule'];
const MESSAGE_CORRIGE_INTROUVABLE = 'Corrigé introuvable.';

// Titre affiché d'une copie : celui de l'exercice retenu (pas celui d'un exercice écarté).
function titreCopie(c: Donnees): string {
  const atts: Donnees[] = (c.attributions || []).filter((a: Donnees) => a && ATTRIBUTIONS_ECARTEES.indexOf(a.statut) === -1);
  return (atts[atts.length - 1] || (c.attributions || [])[0] || {}).titre || 'Exercice';
}

// Corrigé montré à l'étudiant : jamais de points, de barème ni de valeurs brutes de la variante.
export function corrigePourEtudiant(corrige: Donnees | null | undefined): Donnees {
  const c = corrige || {};
  const sortie: Donnees = {
    resultat: typeof c.resultat === 'string' ? c.resultat : null,
    valeur_affichee: typeof c.valeur_affichee === 'string' ? c.valeur_affichee : '',
    unite: typeof c.unite === 'string' ? c.unite : '',
    etapes: Array.isArray(c.etapes) ? c.etapes.filter((x: any) => typeof x === 'string') : [],
    elements: Array.isArray(c.elements) ? c.elements.filter((el: any) => el && typeof el.attendu === 'string')
      .map((el: Donnees) => ({ label: typeof el.label === 'string' ? el.label : '', attendu: el.attendu })) : []
  };
  if (typeof c.reponse_modele === 'string' && c.reponse_modele) sortie.reponse_modele = c.reponse_modele;
  return sortie;
}

export const getTrainingCorrection = onCall(OPTIONS, async (req) => {
  if (estReveil(req)) return REVEIL;
  uidDe(req);
  const d = req.data || {};
  const sessionId = texte(d.session_id, 'session_id');
  const etudiantId = texte(d.etudiant_id, 'etudiant_id');
  const ss = await db().collection(COL.sessions).doc(sessionId).get();
  if (!ss.exists || (ss.data() as Donnees).type !== TYPE_ENTRAINEMENT) throw new HttpsError('not-found', MESSAGE_INTROUVABLE);
  const session = ss.data() as Donnees;
  await etudiantDeLaClasse(session, etudiantId);

  // Sans copie : la liste des exercices rendus, du plus récent au plus ancien.
  if (d.copie_id === undefined || d.copie_id === null) {
    const snap = await db().collection(COL.copies).where('session_id', '==', sessionId).where('etudiant_id', '==', etudiantId).get();
    const rendus = snap.docs.map((doc) => ({ id: doc.id, c: doc.data() as Donnees }))
      .filter((x) => STATUTS_RENDUS.indexOf(x.c.statut) !== -1)
      .map((x) => ({ copie_id: x.id, numero: x.c.numero || null, rang: x.c.rang || null, titre: titreCopie(x.c), rendue_a: millisOuNull(x.c.rendue_a), promo: promoPublique(x.c) }))
      .sort((a, b) => (b.rang || 0) - (a.rang || 0));
    return { session_id: sessionId, titre: session.titre, statut: session.statut, rendus, maintenant: Date.now() };
  }

  const copieId = texte(d.copie_id, 'copie_id');
  const [cs, ps] = await db().getAll(db().collection(COL.copies).doc(copieId), db().collection(COL.prive).doc(copieId));
  const c = cs.exists ? cs.data() as Donnees : null;
  // Même réponse pour une copie inexistante ou celle d'un autre : rien à deviner.
  if (!c || c.type !== TYPE_ENTRAINEMENT || c.session_id !== sessionId || c.etudiant_id !== etudiantId) {
    throw new HttpsError('not-found', MESSAGE_CORRIGE_INTROUVABLE);
  }
  if (STATUTS_RENDUS.indexOf(c.statut) === -1) {
    throw new HttpsError('failed-precondition', 'Le corrigé s\'affiche une fois l\'exercice rendu.');
  }
  const privees: Donnees = (ps.exists ? (ps.data() as Donnees).attributions : null) || {};
  const gardees = (c.attributions || []).filter((a: Donnees) => a && ATTRIBUTIONS_ECARTEES.indexOf(a.statut) === -1 && privees[a.id]);
  // Choix des données (2026-12-16) : avis de la pré-correction (ou de l'enseignant) sur les passages
  // surlignés, sans aucun point ; fiches lues seulement si le barème note les données.
  const avecDonnees = gardees.filter((a: Donnees) => (privees[a.id].bareme || []).some((b: Donnees) => b && b.surlignage === true));
  const fiches: Record<string, Donnees> = {};
  if (avecDonnees.length) {
    (await db().getAll(...avecDonnees.map((a: Donnees) => db().collection(COL.corrections).doc(a.id))))
      .forEach((doc) => { if (doc.exists) fiches[doc.id] = doc.data() as Donnees; });
  }
  const exercices = gardees
    .map((a: Donnees) => ({
      id: a.id,
      titre: a.titre || '',
      enonce: a.enonce || '',
      blocs: (a.blocs || []).map((b: Donnees) => (b.long === true ? { id: b.id, label: b.label, long: true } : { id: b.id, label: b.label })),
      medias: a.medias || [],
      reponse: (((c.reponses || {})[a.id] || {}).blocs) || {},
      type: privees[a.id].type || null,
      corrige: corrigePourEtudiant(privees[a.id].corrige),
      choix_donnees: Entrainement.avisDonnees(privees[a.id].bareme, fiches[a.id] || null, (((c.surlignages || {})[a.id] || {}).passages) || [])
    }));
  return {
    copie_id: copieId, session_id: sessionId, titre: titreCopie(c),
    numero: c.numero || null, rang: c.rang || null, statut: c.statut, rendue_a: millisOuNull(c.rendue_a), promo: promoPublique(c),
    exercices, maintenant: Date.now()
  };
});
