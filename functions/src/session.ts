// Passage en classe (MVP-2) : sessions, entrée par code et nom, brouillon, rendu.
// Principe du cahier des charges (§3) : le serveur décide du temps, du tirage et des statuts ;
// le navigateur de l'étudiant n'affiche et ne transmet que des demandes.
import { createHash, createHmac, randomInt } from 'crypto';
import { onCall, CallableRequest } from 'firebase-functions/v2/https';
import { defineSecret } from 'firebase-functions/params';
import {
  db, COL, DEFAUTS, GRACE_MS, DELAI_BROUILLONS_FIN_MS, finBrouillonsTardifs,
  LONGUEUR_MAX_BLOC, LONGUEUR_MAX_BLOC_LONG, VERSIONS_BROUILLON, OPTIONS, Donnees,
  HttpsError, Timestamp, FieldValue, uidDe, exigerEnseignant, texte, entier, millis, estActive, etudiantsActifs,
  journaliser, refNouvelEvenement, donneesEvenement, estReveil, REVEIL, lireCopieDe, ecrirePrive, enParallele,
  PLAFOND_DOCUMENT_OCTETS, tailleOctets
} from './commun';
import {
  chargerExercices, tirerAttributions, validerExercice, normaliserSurlignage,
  COURS, estQuestionCours, construireAttributionCours, chargerQuestionsCours, tirerQuestionsCours, idsTires,
  estDossier, tirerDossier
} from './tirage';
import { traiterRetour } from './antitriche';
import { refAcces } from './retour';
import { declencherSession } from './file';
// entrainement.ts importe ce module : chargé à l'appel, pour ne pas dépendre de l'ordre d'import.
// eslint-disable-next-line @typescript-eslint/no-var-requires
function entrainement(): any { return require('./entrainement'); }
const TYPES_SANS_CODE = ['td', 'entrainement'];
// Règles anti-triche d'une évaluation (moteur pur js/devoir/devoirAntitriche.js, copié dans functions/vendor/).
const Antitriche: any = require('../vendor/devoirAntitriche.js');

const MESSAGE_CODE = 'Code invalide ou session fermée.';
// Sans I, L, O, 0 ni 1 : un code se lit au tableau et se tape sans ambiguïté.
const ALPHABET_CODE = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const LONGUEUR_CODE = 6;
const FENETRE_TENTATIVES_MS = 10 * 60 * 1000;
const ECHECS_MAX_UID = 5;
// Toute la classe, voire tout le lycée, sort par la même adresse IP : seuil large, sur les seuls
// échecs, pour qu'une classe qui se trompe en tapant le code ne soit jamais bloquée (deviner un
// code de 6 caractères parmi ~887 millions reste hors de portée).
const ECHECS_MAX_IP = 300;

function genererCode(): string {
  let c = '';
  for (let i = 0; i < LONGUEUR_CODE; i++) c += ALPHABET_CODE.charAt(randomInt(0, ALPHABET_CODE.length));
  return c;
}

export function normaliserCode(v: any): string {
  return typeof v === 'string' ? v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12) : '';
}

export function idCopie(sessionId: string, etudiantId: string): string {
  return sessionId + '_' + etudiantId;
}

// ── Limitation des tentatives de code (§8) ───────────────────────────────────
// Partagée avec l'entrée de l'espace TD (td.ts : joinTdSpace) : mêmes seuils, mêmes compteurs.
// L'adresse IP n'est jamais stockée en clair : HMAC-SHA256 avec le secret DEVOIR_SEL_IP (un simple
// SHA-256 d'une adresse IPv4 se retrouve en essayant les 4 milliards d'adresses). Chaque fonction
// qui appelle clesTentatives déclare ce secret (OPTIONS_TENTATIVES). Valeur absente ou vide (tests
// hors émulateur) : SHA-256 sans sel, comme avant.
export const SEL_IP = defineSecret('DEVOIR_SEL_IP');
export const OPTIONS_TENTATIVES = Object.assign({}, OPTIONS, { secrets: [SEL_IP] });

function selIp(): string {
  // Lu seulement s'il est fourni à la fonction : value() journalise un avertissement sinon.
  return process.env.DEVOIR_SEL_IP ? SEL_IP.value() : '';
}

export function empreinteIp(ip: string): string {
  const sel = selIp();
  const h = sel ? createHmac('sha256', sel) : createHash('sha256');
  return h.update(String(ip)).digest('hex').slice(0, 32);
}

export function clesTentatives(req: CallableRequest<any>, uid: string): { cle: string; max: number }[] {
  const cles = [{ cle: 'uid_' + uid, max: ECHECS_MAX_UID }];
  const ip = req.rawRequest && (req.rawRequest.ip || '');
  if (ip) cles.push({ cle: 'ip_' + empreinteIp(String(ip)), max: ECHECS_MAX_IP });
  return cles;
}

// Clés du poste seul : vérifiées d'emblée ; l'adresse ne bloque que les échecs (code faux), pour que
// les échecs venus du réseau du lycée ne bloquent jamais une classe devant le bon code.
export function clesDuPoste(cles: { cle: string; max: number }[]): { cle: string; max: number }[] {
  return cles.filter((c) => c.cle.indexOf('uid_') === 0);
}

// Échecs encore dans la fenêtre de 10 min, plus le nouveau. On en garde jusqu'au seuil (et non
// moins : un plafond plus bas que le seuil empêcherait tout blocage).
export function echecsApres(echecs: number[], maintenant: number, max: number): number[] {
  return echecs.filter((t) => t > maintenant - FENETRE_TENTATIVES_MS).concat([maintenant]).slice(-max);
}

export function estBloque(echecs: number[], maintenant: number, max: number): boolean {
  return echecs.filter((t) => t > maintenant - FENETRE_TENTATIVES_MS).length >= max;
}

export async function verifierTentatives(cles: { cle: string; max: number }[]): Promise<void> {
  const maintenant = Date.now();
  const docs = await db().getAll(...cles.map((c) => db().collection(COL.tentatives).doc(c.cle)));
  docs.forEach((d, i) => {
    const echecs: number[] = d.exists ? ((d.data() as Donnees).echecs || []) : [];
    if (estBloque(echecs, maintenant, cles[i].max)) {
      throw new HttpsError('resource-exhausted', 'Trop de tentatives. Patientez quelques minutes ou appelez votre enseignant.');
    }
  });
}

export async function noterEchec(cles: { cle: string; max: number }[]): Promise<void> {
  await Promise.all(cles.map((c) => db().runTransaction(async (tx) => {
    const ref = db().collection(COL.tentatives).doc(c.cle);
    const d = await tx.get(ref);
    const echecs: number[] = d.exists ? ((d.data() as Donnees).echecs || []) : [];
    tx.set(ref, { echecs: echecsApres(echecs, Date.now(), c.max), updated_at: FieldValue.serverTimestamp() });
  })));
}

// ── Fin d'une copie ────────────────────────────────────────────────────────
// Fige une copie : statut final, exercices actifs marqués « rendue ». À appeler dans une
// transaction qui a déjà lu la copie. Renvoie les champs écrits.
export function figer(tx: FirebaseFirestore.Transaction, ref: FirebaseFirestore.DocumentReference,
  copie: Donnees, statut: 'rendue' | 'rendue_auto', typeEvenement: string, detail: string | null): Donnees {
  const maj: Donnees = {
    statut,
    rendue_a: FieldValue.serverTimestamp(),
    updated_at: FieldValue.serverTimestamp(),
    attributions: (copie.attributions || []).map((a: Donnees) => a.statut === 'active' ? Object.assign({}, a, { statut: 'rendue' }) : a)
  };
  tx.update(ref, maj);
  tx.set(refNouvelEvenement(), donneesEvenement({
    session_id: copie.session_id, copie_id: ref.id, etudiant_id: copie.etudiant_id, type: typeEvenement, detail
  }));
  return maj;
}

// Rend automatiquement les copies dont le temps est écoulé (étudiant parti sans rendre, poste
// éteint…). Appelée à la fermeture, depuis le tableau de bord et avant la pré-correction.
export async function finaliserExpirees(sessionId: string, toutes: boolean, detail: string): Promise<number> {
  const snap = await db().collection(COL.copies).where('session_id', '==', sessionId).get();
  let n = 0;
  for (const doc of snap.docs) {
    const c = doc.data();
    if (!estActive(c) && c.statut !== 'verrouillee') continue;
    if (c.statut === 'verrouillee' && !toutes) continue;
    if (!toutes && Date.now() <= millis(c.fin) + GRACE_MS) continue;
    const fait = await db().runTransaction(async (tx) => {
      const frais = await tx.get(doc.ref);
      if (!frais.exists) return false;   // copie supprimée entre-temps
      const cc = frais.data() as Donnees;
      if (cc.statut === 'verrouillee') {
        // Une copie verrouillée reste verrouillée : on fige seulement ses exercices.
        tx.update(doc.ref, {
          attributions: (cc.attributions || []).map((a: Donnees) => a.statut === 'active' ? Object.assign({}, a, { statut: 'rendue' }) : a),
          updated_at: FieldValue.serverTimestamp()
        });
        return false;
      }
      if (!estActive(cc)) return false;
      figer(tx, doc.ref, cc, 'rendue_auto', 'timeout', detail);
      return true;
    });
    if (fait) n++;
  }
  return n;
}

// ── Salle d'attente ──────────────────────────────────────────────────────────
// Tant que l'enseignant n'a pas lancé l'épreuve, une copie est « en_attente » : elle porte le
// nom de l'étudiant, mais aucun exercice et aucun minuteur. Le tirage et le départ du temps se
// font ici, au lancement (ou à l'arrivée d'un retardataire, une fois l'épreuve lancée).
//
// Fin commune : toute la classe finit à la même heure. Un étudiant qui entre après le lancement
// compose sur le temps qui reste ; il ne reçoit pas la durée entière. C'est le serveur qui fixe
// cette heure ; le navigateur ne fait que l'afficher.
const RETARD_SIGNALE_MS = 60000;   // en dessous, l'étudiant est entré « avec les autres »
const MESSAGE_TROP_TARD = 'Le temps de cette épreuve est écoulé : il n\'est plus possible de commencer. Voyez avec votre enseignant.';

export function finCommune(session: Donnees): number {
  if (session.fin_prevue) return millis(session.fin_prevue);
  // Session lancée avant l'ajout de fin_prevue : même calcul, à partir de l'heure de lancement.
  return session.lancee_a ? millis(session.lancee_a) + session.duree_minutes * 60000 : 0;
}

function exigerTempsRestant(session: Donnees): void {
  if (session.lancee_a && Date.now() >= finCommune(session)) throw new HttpsError('failed-precondition', MESSAGE_TROP_TARD);
}

function minutesEnTexte(ms: number): string {
  const m = Math.max(1, Math.round(ms / 60000));
  return m + ' minute' + (m > 1 ? 's' : '');
}

// debutMs fourni : lancement par l'enseignant (départ commun). Absent : entrée après le lancement.
// coursCharges : questions de cours de la session déjà lues (lancement de toute la classe).
// relance : départ refait par l'enseignant pour une copie restée en salle d'attente après un échec
// du tirage (updateSession « lancer » de nouveau) : fin commune, sans le message « vous êtes entré
// après le lancement » (l'étudiant attendait bien avec les autres).
export async function demarrerCopie(sessionId: string, session: Donnees, copieId: string,
  debutMs?: number, exercicesCharges?: Donnees[], coursCharges?: Donnees[], relance = false, dossiersCharges?: Donnees[]): Promise<boolean> {
  const copieRef = db().collection(COL.copies).doc(copieId);
  const avant = await copieRef.get();
  if (!avant.exists || (avant.data() as Donnees).statut !== 'en_attente') return false;
  const etudiantId: string = (avant.data() as Donnees).etudiant_id;
  const histRef = db().collection(COL.historique).doc(etudiantId);
  const exercices = (exercicesCharges || await chargerExercices(session.exercice_ids || [])).filter((ex) => ex.actif !== false);
  const hist = await histRef.get();
  const dejaFaits: string[] = hist.exists ? ((hist.data() as Donnees).exercice_ids || []) : [];
  // Même profil de difficultés pour toute la classe ; un exercice incalculable est remplacé.
  // Dossier type examen (2026-12-17) : rang 1, les exercices courts suivent (rangs 2…).
  const idsDossiers: string[] = session.dossiers && Array.isArray(session.dossiers.ids) ? session.dossiers.ids : [];
  const dossiers = idsDossiers.length ? (dossiersCharges || await chargerExercices(idsDossiers)).filter((x) => x.actif !== false) : [];
  const dossier = dossiers.length ? tirerDossier(dossiers, dejaFaits, [], null, 1) : null;
  const attributions = tirerAttributions(exercices, dejaFaits, session.exercices_par_etudiant, session.format_reponse === 'unique', dossier ? 2 : 1);
  if (dossier) attributions.unshift(dossier);
  // Questions de cours (2026-12-12) : en tête de copie, 3 questions tirées pour cet étudiant.
  const idsCours: string[] = session.cours && Array.isArray(session.cours.ids) ? session.cours.ids : [];
  if (idsCours.length) {
    const candidates = (coursCharges || await chargerExercices(idsCours)).filter((q) => q.actif !== false);
    const tirees = tirerQuestionsCours(candidates, dejaFaits, [], session.cours.nb || COURS.nb);
    if (tirees.length) attributions.unshift(construireAttributionCours(tirees, null));
  }
  // Aucun exercice à donner (exercices de la sélection désactivés ou supprimés depuis la création) :
  // refus clair, la copie reste en salle d'attente, sans minuteur.
  if (!attributions.length) {
    throw new HttpsError('failed-precondition', 'Aucun exercice disponible pour démarrer cette copie : les exercices de ce devoir ont été désactivés ou supprimés. Prévenez votre enseignant.');
  }
  return db().runTransaction(async (tx) => {
    const frais = await tx.get(copieRef);
    if (!frais.exists || (frais.data() as Donnees).statut !== 'en_attente') return false;
    const debut = debutMs || Date.now();
    // Retardataire : la fin est celle de toute la classe (prolongations comprises), relue ici
    // dans la transaction pour ne pas manquer une prolongation décidée entre-temps.
    let fin = debut + session.duree_minutes * 60000;
    let retard = 0;
    if (!debutMs) {
      const fraiche = ((await tx.get(db().collection(COL.sessions).doc(sessionId))).data() || session) as Donnees;
      const commune = finCommune(fraiche);
      if (commune) {
        if (debut >= commune) throw new HttpsError('failed-precondition', MESSAGE_TROP_TARD);
        fin = commune;
        retard = Math.max(0, debut - millis(fraiche.lancee_a));
      }
    }
    const enRetard = !relance && retard >= RETARD_SIGNALE_MS;
    const privees: Donnees = {};
    attributions.forEach((a) => { privees[a.publique.id] = a.privee; });
    const maj: Donnees = {
      statut: 'connecte',
      debut: Timestamp.fromMillis(debut),
      fin: Timestamp.fromMillis(fin),
      attributions: attributions.map((a) => a.publique),
      exercice_courant: attributions[0].publique.id,
      updated_at: FieldValue.serverTimestamp()
    };
    if (enRetard) {
      maj.retard_ms = retard;
      maj.message = {
        type: 'retard', a: Timestamp.now(),
        texte: 'Vous êtes entré après le lancement de l\'épreuve : vous disposez du temps restant, soit ' + minutesEnTexte(fin - debut) +
          '. Toute la classe termine à la même heure.'
      };
    }
    tx.update(copieRef, maj);
    tx.set(db().collection(COL.prive).doc(copieId), {
      session_id: sessionId, etudiant_id: etudiantId,
      attributions: privees, historique: {}, absence: null,
      created_at: FieldValue.serverTimestamp(), updated_at: FieldValue.serverTimestamp()
    });
    tx.set(histRef, { exercice_ids: FieldValue.arrayUnion(...attributions.reduce((t: string[], a) => t.concat(idsTires(a.privee)), [])), updated_at: FieldValue.serverTimestamp() }, { merge: true });
    tx.set(refNouvelEvenement(), donneesEvenement({
      session_id: sessionId, copie_id: copieId, etudiant_id: etudiantId, type: 'depart',
      detail: relance ? 'départ relancé par l\'enseignant après un échec du tirage, ' + minutesEnTexte(fin - debut) + ' pour composer'
        : enRetard ? 'entrée ' + minutesEnTexte(retard) + ' après le lancement, ' + minutesEnTexte(fin - debut) + ' pour composer' : null
    }));
    return true;
  });
}

// Démarre les copies de la salle d'attente (nom choisi, poste présent). Chaque copie a son propre
// essai (2026-12-15) : avant, un tirage impossible pour un étudiant (division par zéro sur une
// combinaison rare) arrêtait la boucle, laissait tous les suivants en salle d'attente, et
// « Lancer » répondait ensuite « déjà lancée ». L'échec est journalisé (« depart_echec ») et
// renvoyé à l'enseignant ; la copie reste en salle d'attente, sans exercice ni minuteur : « Lancer »
// de nouveau la relance (relance = true), et un rechargement de la page de l'étudiant aussi
// (joinSession la démarre comme celle d'un retardataire).
async function demarrerSalleAttente(sessionId: string, s: Donnees, debut: number | undefined, relance: boolean):
  Promise<{ copies_lancees: number; echecs: Donnees[] }> {
  const exercices = await chargerExercices(s.exercice_ids || []);
  const cours = s.cours && Array.isArray(s.cours.ids) ? await chargerExercices(s.cours.ids) : [];
  const dossiers = s.dossiers && Array.isArray(s.dossiers.ids) ? await chargerExercices(s.dossiers.ids) : [];
  const attente = await db().collection(COL.copies).where('session_id', '==', sessionId).where('statut', '==', 'en_attente').get();
  let n = 0;
  const echecs: Donnees[] = [];
  for (const doc of attente.docs) {
    const c = doc.data();
    if (c.statut !== 'en_attente' || !c.uid) continue;   // nom libéré : démarrera quand il sera repris
    try {
      if (await demarrerCopie(sessionId, s, doc.id, debut, exercices, cours, relance, dossiers)) n++;
    } catch (e) {
      const message = String((e as Error).message || e).slice(0, 300);
      console.error('[devoir] départ impossible, copie ' + doc.id + ' :', e);
      echecs.push({ copie_id: doc.id, etudiant_id: c.etudiant_id, nom: c.nom || c.etudiant_id, message });
      await journaliser({ session_id: sessionId, copie_id: doc.id, etudiant_id: c.etudiant_id, type: 'depart_echec', detail: message })
        .catch((err) => console.error('[devoir] journal du départ impossible :', err));
    }
  }
  return { copies_lancees: n, echecs };
}

// ── Enseignant : création et pilotage d'une session ──────────────────────────
// Session de TD : un seul sujet importé (devoir_td), ni tirage ni code aléatoire. Les étudiants
// entrent avec le code fixe de leur classe et chacun démarre son propre minuteur en cliquant sur
// « Commencer » (td.ts : joinTdSpace, startTdCopy).
const MESSAGE_LANCER_TD = 'Un TD démarre quand l\'étudiant clique sur Commencer.';
const MESSAGE_TD_EXISTE = 'Ce TD existe déjà pour cette classe : rouvrez-le.';
const MESSAGE_ROUVRIR = 'Seul un TD fermé peut être rouvert.';

async function creerSessionTd(d: Donnees): Promise<Donnees> {
  const tdId = texte(d.td_id, 'td_id');
  const classeId = texte(d.classe_id, 'classe_id');
  const duree = entier(d.duree_minutes, 'duree_minutes', 30, 480, DEFAUTS.duree_td_minutes);
  const [classe, td, corrige] = await db().getAll(
    db().collection(COL.classes).doc(classeId), db().collection(COL.td).doc(tdId), db().collection(COL.tdCorriges).doc(tdId));
  if (!classe.exists) throw new HttpsError('not-found', 'Classe introuvable.');
  if (!td.exists) throw new HttpsError('not-found', 'TD introuvable.');
  if (!corrige.exists) throw new HttpsError('failed-precondition', 'Le corrigé de ce TD est introuvable : importez-le de nouveau.');
  const cl = classe.data() as Donnees;
  const sujet = td.data() as Donnees;
  const etudiants = etudiantsActifs(cl).map((s: Donnees) => ({ id: s.id, nom: s.nom }));
  if (!etudiants.length) throw new HttpsError('failed-precondition', 'La classe ne contient aucun étudiant actif.');
  const parties = Array.isArray(sujet.parties) ? sujet.parties : [];
  if (!parties.length) throw new HttpsError('failed-precondition', 'Ce TD ne contient aucune partie.');
  const titre = d.titre === undefined || d.titre === null || d.titre === ''
    ? String(sujet.titre || tdId).slice(0, 120)
    : texte(d.titre, 'titre', 120);

  // Une seule séance non archivée par TD et par classe : un TD fermé se rouvre (« rouvrir »), il
  // ne se recrée pas (une nouvelle séance serait une seconde tentative). Requête lue dans la
  // transaction : deux créations simultanées ne passent pas toutes les deux.
  const ref = db().collection(COL.sessions).doc();
  const memes = db().collection(COL.sessions).where('classe_id', '==', classeId).where('td.id', '==', tdId);
  await db().runTransaction(async (tx) => {
    const existantes = await tx.get(memes);
    if (existantes.docs.some((s) => (s.data() as Donnees).type === 'td' && (s.data() as Donnees).statut !== 'archivee')) {
      throw new HttpsError('failed-precondition', MESSAGE_TD_EXISTE);
    }
    tx.set(ref, {
      type: 'td',
      titre, classe_id: classeId, classe_nom: cl.nom || '', etudiants,
      td: { id: tdId, titre: sujet.titre || '', version: sujet.version || null },
      exercice_ids: [], exercices: [],
      code: null, statut: 'brouillon', lancee_a: null,
      duree_minutes: duree, exercices_par_etudiant: parties.length, quota_remplacements: 0,
      delai_perte_focus_ms: DEFAUTS.delai_perte_focus_ms,
      ouverte_a: null, fermee_a: null,
      created_at: FieldValue.serverTimestamp(), updated_at: FieldValue.serverTimestamp()
    });
  });
  return { session_id: ref.id, avertissement: null };
}

const MODES_PRE_CORRECTION = ['rapide', 'economique'];

export const createSession = onCall(OPTIONS, async (req) => {
  if (estReveil(req)) return REVEIL;   // réveil anticipé du panneau enseignant (devoirAdmin.js)
  await exigerEnseignant(req);
  const d = req.data || {};
  if (d.type === 'td') return creerSessionTd(d);
  if (d.type === 'entrainement') return entrainement().creerSessionEntrainement(d);
  const titre = texte(d.titre, 'titre', 120);
  const classeId = texte(d.classe_id, 'classe_id');
  const ids: string[] = Array.isArray(d.exercice_ids) ? Array.from(new Set(d.exercice_ids.filter((x: any) => typeof x === 'string'))) : [];
  const duree = entier(d.duree_minutes, 'duree_minutes', 1, 480, DEFAUTS.duree_minutes);
  // Dossiers type examen (2026-12-17) : un tiré par étudiant parmi dossier_ids ; avec un dossier,
  // la copie peut n'avoir aucun exercice court.
  const idsDossiers: string[] = Array.isArray(d.dossier_ids) ? Array.from(new Set(d.dossier_ids.filter((x: any) => typeof x === 'string'))) : [];
  const n = entier(d.exercices_par_etudiant, 'exercices_par_etudiant', idsDossiers.length ? 0 : 1, 10, DEFAUTS.exercices_par_etudiant);
  // Règles de l'épreuve : l'objet « regles » prime ; un appel ancien n'envoie que délai et quota.
  const regles = Antitriche.normaliser(Object.assign({
    quota_remplacements: entier(d.quota_remplacements, 'quota_remplacements', 0, 5, DEFAUTS.quota_remplacements),
    delai_perte_focus_ms: entier(d.delai_perte_focus_ms, 'delai_perte_focus_ms', 500, 60000, DEFAUTS.delai_perte_focus_ms)
  }, d.regles && typeof d.regles === 'object' ? d.regles : {}));
  const quota: number = regles.quota_remplacements;
  const delai: number = regles.delai_perte_focus_ms;
  // Pré-correction « rapide » (un appel par exercice, tout de suite) ou « économique » (traitement
  // groupé, moitié prix, prête en général en moins d'une heure, au pire le lendemain). Évaluations
  // seulement : l'entraînement et les TD restent rapides.
  const modePc = d.pre_correction_mode === undefined || d.pre_correction_mode === null ? 'rapide' : d.pre_correction_mode;
  if (MODES_PRE_CORRECTION.indexOf(modePc) === -1) throw new HttpsError('invalid-argument', 'pre_correction_mode : « rapide » ou « economique ».');

  const classe = await db().collection(COL.classes).doc(classeId).get();
  if (!classe.exists) throw new HttpsError('not-found', 'Classe introuvable.');
  const cl = classe.data() as Donnees;
  const etudiants = etudiantsActifs(cl).map((s: Donnees) => ({ id: s.id, nom: s.nom }));
  if (!etudiants.length) throw new HttpsError('failed-precondition', 'La classe ne contient aucun étudiant actif.');

  const exercices = await chargerExercices(ids);
  const inactifs = exercices.filter((ex) => ex.actif === false).map((ex) => ex.id);
  if (exercices.length !== ids.length || inactifs.length) {
    throw new HttpsError('failed-precondition', 'Certains exercices sont introuvables ou inactifs : ' +
      ids.filter((id) => !exercices.some((ex) => ex.id === id)).concat(inactifs).join(', '));
  }
  for (const ex of exercices) {
    const erreurs = validerExercice(ex);
    if (erreurs.length) throw new HttpsError('failed-precondition', 'L\'exercice « ' + ex.id + ' » ne passe pas la validation : ' + erreurs[0]);
  }
  if (exercices.length < n) {
    throw new HttpsError('failed-precondition', 'Il faut au moins ' + n + ' exercice(s) pour en attribuer ' + n + ' à chaque étudiant.');
  }
  // Questions de cours (2026-12-12) : tirées à part, jamais choisies comme exercices. La liste des
  // questions des chapitres du devoir est figée ici ; trop peu de questions : pas de partie cours.
  const dossiersParmiExercices = exercices.filter(estDossier).map((ex) => ex.id);
  if (dossiersParmiExercices.length) {
    throw new HttpsError('failed-precondition', 'Un dossier d\'examen ne se choisit pas comme exercice court : cochez-le dans la partie « Dossier d\'examen » (' + dossiersParmiExercices.join(', ') + ').');
  }
  const dossiersBanque = await chargerExercices(idsDossiers);
  const dossiersAbsents = idsDossiers.filter((id) => !dossiersBanque.some((x) => x.id === id && x.actif !== false && estDossier(x)));
  if (dossiersAbsents.length) throw new HttpsError('failed-precondition', 'Dossiers introuvables, inactifs ou qui ne sont pas des dossiers : ' + dossiersAbsents.join(', '));
  for (const x of dossiersBanque) {
    const erreurs = validerExercice(x);
    if (erreurs.length) throw new HttpsError('failed-precondition', 'Le dossier « ' + x.id + ' » ne passe pas la validation : ' + erreurs[0]);
  }
  const dossiers = idsDossiers.length ? { ids: idsDossiers, nb: 1 } : null;
  const coursChoisies = exercices.filter(estQuestionCours).map((ex) => ex.id);
  if (coursChoisies.length) {
    throw new HttpsError('failed-precondition', 'Les questions de cours ne se choisissent pas comme exercices : elles sont tirées à part pour chaque étudiant (' + coursChoisies.join(', ') + ').');
  }
  const chapitres = Array.from(new Set(exercices.concat(dossiersBanque).map((ex) => ex.chapitre).filter(Boolean))) as string[];
  const questionsCours = await chargerQuestionsCours(chapitres);
  const cours = questionsCours.length >= COURS.nb
    ? { ids: questionsCours.map((q) => q.id), nb: COURS.nb, points: COURS.points }
    : null;

  const ref = db().collection(COL.sessions).doc();
  await ref.set({
    titre, classe_id: classeId, classe_nom: cl.nom || '', etudiants,
    exercice_ids: ids,
    exercices: exercices.map((ex) => ({ id: ex.id, titre: ex.titre, chapitre: ex.chapitre || null })),
    code: null, statut: 'brouillon', lancee_a: null,
    duree_minutes: duree, exercices_par_etudiant: n, quota_remplacements: quota, delai_perte_focus_ms: delai, regles,
    // Partie « Questions de cours » : liste figée, 3 tirées par étudiant, 1 point chacune (null : aucune).
    cours,
    // Dossier type examen : liste figée, un tiré par étudiant (null : aucun).
    dossiers,
    // Bloc réponse unique (2026-12-04) : les exercices de calcul de cette évaluation se rédigent dans
    // un seul bloc. Une évaluation créée avant ce champ garde ses quatre blocs.
    format_reponse: 'unique',
    // Pré-correction lancée par le serveur quand toute la classe a rendu (functions/src/file.ts).
    // Absent ou false : lancement par le bouton seulement.
    pre_correction_auto: d.pre_correction_auto === true,
    pre_correction_mode: modePc,
    ouverte_a: null, fermee_a: null,
    created_at: FieldValue.serverTimestamp(), updated_at: FieldValue.serverTimestamp()
  });
  // §12 : avertir si la banque sélectionnée ne couvre pas les remplacements possibles.
  const avertissement = regles.sorties === 'interdites' && exercices.length < n + quota
    ? 'La sélection contient ' + exercices.length + ' exercice(s) pour ' + n + ' par étudiant et ' + quota +
      ' remplacement(s) possible(s) : un remplacement pourra manquer d\'exercice inédit.'
    : null;
  const avertissementCours = cours ? null
    : 'Pas assez de questions de cours pour ' + (chapitres.length > 1 ? 'ces chapitres' : 'ce chapitre') + ' (' + questionsCours.length + ' sur ' + COURS.nb +
      ' nécessaires) : ce devoir n\'aura pas de partie « Questions de cours », les exercices sont notés sur 20.';
  // avertissement_cours : déjà affiché dans le formulaire de création (le panneau ne l'alerte pas).
  return { session_id: ref.id, avertissement, avertissement_cours: avertissementCours, cours: cours ? { disponibles: cours.ids.length, nb: cours.nb, points: cours.points } : null };
});

export const updateSession = onCall(OPTIONS, async (req) => {
  if (estReveil(req)) return REVEIL;   // réveil anticipé du panneau enseignant (devoirAdmin.js)
  await exigerEnseignant(req);
  const d = req.data || {};
  const sessionId = texte(d.session_id, 'session_id');
  const action = texte(d.action, 'action', 20);
  const ref = db().collection(COL.sessions).doc(sessionId);

  if (action === 'ouvrir') {
    // TD et entraînement : ouverts sans code aléatoire (l'étudiant tape le code fixe de sa classe).
    const avant = await ref.get();
    if (avant.exists && TYPES_SANS_CODE.indexOf((avant.data() as Donnees).type) !== -1) {
      await db().runTransaction(async (tx) => {
        const s = await tx.get(ref);
        if (!s.exists) throw new HttpsError('not-found', 'Session introuvable.');
        if ((s.data() as Donnees).statut !== 'brouillon') throw new HttpsError('failed-precondition', 'Seule une session en brouillon peut être ouverte.');
        tx.update(ref, { statut: 'ouverte', ouverte_a: FieldValue.serverTimestamp(), updated_at: FieldValue.serverTimestamp() });
      });
      return { statut: 'ouverte', code: null };
    }
    for (let essai = 0; essai < 8; essai++) {
      const code = genererCode();
      const ok = await db().runTransaction(async (tx) => {
        const s = await tx.get(ref);
        if (!s.exists) throw new HttpsError('not-found', 'Session introuvable.');
        if ((s.data() as Donnees).statut !== 'brouillon') throw new HttpsError('failed-precondition', 'Seule une session en brouillon peut être ouverte.');
        const codeRef = db().collection(COL.codes).doc(code);
        if ((await tx.get(codeRef)).exists) return false;   // code déjà utilisé par une session ouverte
        tx.set(codeRef, { session_id: sessionId, created_at: FieldValue.serverTimestamp() });
        tx.update(ref, { statut: 'ouverte', code, ouverte_a: FieldValue.serverTimestamp(), updated_at: FieldValue.serverTimestamp() });
        return true;
      });
      if (ok) return { statut: 'ouverte', code };
    }
    throw new HttpsError('aborted', 'Impossible de générer un code unique, réessayez.');
  }

  const snap = await ref.get();
  if (!snap.exists) throw new HttpsError('not-found', 'Session introuvable.');
  const s = snap.data() as Donnees;

  if (action === 'lancer') {
    if (s.type === 'td') throw new HttpsError('failed-precondition', MESSAGE_LANCER_TD);
    if (s.type === 'entrainement') throw new HttpsError('failed-precondition', 'Un entraînement n\'a pas de lancement : chaque étudiant avance à son rythme.');
    // Épreuve déjà lancée : « Lancer » de nouveau relance seulement les copies restées en salle
    // d'attente après un échec de leur départ (fin commune de la classe). Rien à relancer : refus.
    if (s.lancee_a) {
      if (s.statut !== 'ouverte') throw new HttpsError('failed-precondition', 'La session n\'est pas ouverte.');
      exigerTempsRestant(s);
      const r = await demarrerSalleAttente(sessionId, s, undefined, true);
      if (!r.copies_lancees && !r.echecs.length) throw new HttpsError('failed-precondition', 'L\'épreuve est déjà lancée.');
      return { statut: 'ouverte', lancee: true, relance: true, copies_lancees: r.copies_lancees, echecs: r.echecs };
    }
    // Marque d'abord la session : tout étudiant qui entre ensuite démarre directement.
    // Même heure de départ, donc même heure de fin, pour tous : ceux qui attendaient comme ceux
    // qui entreront ensuite (fin_prevue).
    const debut = Date.now();
    await db().runTransaction(async (tx) => {
      const frais = (await tx.get(ref)).data() as Donnees | undefined;
      if (!frais || frais.statut !== 'ouverte') throw new HttpsError('failed-precondition', 'La session n\'est pas ouverte.');
      if (frais.lancee_a) throw new HttpsError('failed-precondition', 'L\'épreuve est déjà lancée.');
      tx.update(ref, {
        lancee_a: Timestamp.fromMillis(debut), fin_prevue: Timestamp.fromMillis(debut + frais.duree_minutes * 60000),
        updated_at: FieldValue.serverTimestamp()
      });
    });
    const r = await demarrerSalleAttente(sessionId, s, debut, false);
    return { statut: 'ouverte', lancee: true, copies_lancees: r.copies_lancees, echecs: r.echecs };
  }

  if (action === 'fermer') {
    if (s.statut !== 'ouverte') throw new HttpsError('failed-precondition', 'La session n\'est pas ouverte.');
    // La session d'abord (relue en transaction : un double clic ne ferme qu'une fois) : plus aucune
    // entrée possible ensuite.
    await db().runTransaction(async (tx) => {
      const frais = await tx.get(ref);
      if (!frais.exists || (frais.data() as Donnees).statut !== 'ouverte') throw new HttpsError('failed-precondition', 'La session n\'est pas ouverte.');
      const code = (frais.data() as Donnees).code;
      if (code) tx.delete(db().collection(COL.codes).doc(code));
      tx.update(ref, { statut: 'terminee', fermee_a: FieldValue.serverTimestamp(), updated_at: FieldValue.serverTimestamp() });
    });
    // Copies restées en salle d'attente : elles n'ont ni exercice ni réponse, elles disparaissent.
    // Chacune relue dans sa transaction : une copie démarrée entre-temps (retardataire) est gardée.
    const enAttente = await db().collection(COL.copies).where('session_id', '==', sessionId).where('statut', '==', 'en_attente').get();
    await enParallele(enAttente.docs.map((doc) => () => db().runTransaction(async (tx) => {
      const frais = await tx.get(doc.ref);
      if (frais.exists && (frais.data() as Donnees).statut === 'en_attente') tx.delete(doc.ref);
    })), 10);
    const rendues = await finaliserExpirees(sessionId, true, 'fermeture de la session');
    await declencherSession(sessionId);
    return { statut: 'terminee', copies_rendues_auto: rendues };
  }

  if (action === 'rouvrir') {
    // TD fermé rouvert : les copies déjà rendues restent rendues (startTdCopy ne les relance pas),
    // les étudiants qui n'avaient pas commencé peuvent le faire. Pas pour une évaluation, dont le
    // code a été supprimé à la fermeture, ni pour une séance archivée.
    if (TYPES_SANS_CODE.indexOf(s.type) === -1 || s.statut !== 'terminee') throw new HttpsError('failed-precondition', MESSAGE_ROUVRIR);
    await db().runTransaction(async (tx) => {
      const frais = (await tx.get(ref)).data() as Donnees | undefined;
      if (!frais || frais.statut !== 'terminee') throw new HttpsError('failed-precondition', MESSAGE_ROUVRIR);
      tx.update(ref, { statut: 'ouverte', fermee_a: null, rouverte_a: FieldValue.serverTimestamp(), updated_at: FieldValue.serverTimestamp() });
    });
    return { statut: 'ouverte' };
  }

  if (action === 'prolonger') {
    // Un TD n'a pas de fin commune : chaque copie a son minuteur, prolongé une à une.
    if (s.type === 'td') throw new HttpsError('failed-precondition', 'Sur un TD, prolongez une copie (extendTdCopy).');
    if (s.type === 'entrainement') throw new HttpsError('failed-precondition', 'Un entraînement n\'a pas de limite de temps.');
    if (s.statut !== 'ouverte') throw new HttpsError('failed-precondition', 'La session n\'est pas ouverte.');
    const minutes = entier(d.minutes, 'minutes', 1, 120);
    // Tout est relu en transaction : deux prolongations rapprochées (double clic) s'ajoutent, aucune
    // ne se perd. La fin commune recule d'autant : un retardataire entré après la prolongation en
    // profite aussi. Copies en cours relevées AVANT de reculer la fin commune : un retardataire qui
    // démarre ensuite reçoit déjà la fin prolongée, il n'est pas prolongé une seconde fois.
    const copies = await db().collection(COL.copies).where('session_id', '==', sessionId).get();
    const duree = await db().runTransaction(async (tx) => {
      const frais = await tx.get(ref);
      if (!frais.exists || (frais.data() as Donnees).statut !== 'ouverte') throw new HttpsError('failed-precondition', 'La session n\'est pas ouverte.');
      const sf = frais.data() as Donnees;
      const majSession: Donnees = { duree_minutes: sf.duree_minutes + minutes, updated_at: FieldValue.serverTimestamp() };
      if (sf.lancee_a) majSession.fin_prevue = Timestamp.fromMillis(finCommune(sf) + minutes * 60000);
      tx.update(ref, majSession);
      return sf.duree_minutes + minutes;
    });
    const prolongees = await enParallele(copies.docs
      .filter((doc) => estActive(doc.data()) || doc.data().statut === 'verrouillee')
      .map((doc) => () => db().runTransaction(async (tx) => {
        const frais = await tx.get(doc.ref);
        const c = frais.data() as Donnees;
        if (!frais.exists || (!estActive(c) && c.statut !== 'verrouillee')) return 0;
        tx.update(doc.ref, { fin: Timestamp.fromMillis(millis(c.fin) + minutes * 60000), updated_at: FieldValue.serverTimestamp() });
        return 1;
      })), 10);
    return { statut: 'ouverte', copies_prolongees: prolongees.reduce((t: number, x: number) => t + x, 0), duree_minutes: duree };
  }

  if (action === 'regles') {
    // Règles changées avant ou pendant l'épreuve : la session et toutes ses copies, d'un coup.
    // L'étudiant n'écoute que sa copie, il voit le changement en direct ; le serveur applique
    // désormais la nouvelle règle à chaque événement.
    if (s.type === 'td') throw new HttpsError('failed-precondition', 'Un TD n\'a pas de règles anti-triche.');
    if (s.statut !== 'brouillon' && s.statut !== 'ouverte') throw new HttpsError('failed-precondition', 'Ce devoir est fermé : ses règles ne changent plus.');
    const regles = Antitriche.normaliser(d.regles);
    const champs = { regles, quota_remplacements: regles.quota_remplacements, delai_perte_focus_ms: regles.delai_perte_focus_ms };
    const copies = await db().collection(COL.copies).where('session_id', '==', sessionId).get();
    const docs = copies.docs;
    for (let i = 0; i < docs.length; i += 400) {
      const lot = db().batch();
      if (i === 0) lot.update(ref, Object.assign({ updated_at: FieldValue.serverTimestamp() }, champs));
      docs.slice(i, i + 400).forEach((doc) => lot.update(doc.ref, Object.assign({ updated_at: FieldValue.serverTimestamp() }, champs)));
      await lot.commit();
    }
    if (!docs.length) await ref.update(Object.assign({ updated_at: FieldValue.serverTimestamp() }, champs));
    await journaliser({ session_id: sessionId, copie_id: '', etudiant_id: '', type: 'regles', detail: Antitriche.resume(regles) });
    return { regles, copies: docs.length };
  }

  if (action === 'archiver') {
    if (s.statut !== 'terminee') throw new HttpsError('failed-precondition', 'Seule une session terminée peut être archivée.');
    await ref.update({ statut: 'archivee', updated_at: FieldValue.serverTimestamp() });
    return { statut: 'archivee' };
  }

  if (action === 'supprimer') {
    if (s.statut !== 'brouillon') throw new HttpsError('failed-precondition', 'Seule une session en brouillon, sans copie, peut être supprimée.');
    await ref.delete();
    return { statut: 'supprimee' };
  }

  throw new HttpsError('invalid-argument', 'Action inconnue.');
});

// Rend les copies expirées (appelée par le tableau de bord quand un minuteur arrive à zéro).
export const syncSession = onCall(OPTIONS, async (req) => {
  if (estReveil(req)) return REVEIL;   // réveil anticipé du panneau enseignant (devoirAdmin.js)
  await exigerEnseignant(req);
  const sessionId = texte((req.data || {}).session_id, 'session_id');
  const rendues = await finaliserExpirees(sessionId, false, 'temps écoulé');
  await declencherSession(sessionId);
  return { copies_rendues_auto: rendues };
});

// Libère un nom (§5) : l'étudiant dont le poste a planté peut reprendre sa copie depuis un autre
// navigateur. La copie et ses réponses sont conservées.
export const releaseName = onCall(OPTIONS, async (req) => {
  await exigerEnseignant(req);
  const copieId = texte((req.data || {}).copie_id, 'copie_id');
  const ref = db().collection(COL.copies).doc(copieId);
  const snap = await ref.get();
  if (!snap.exists) throw new HttpsError('not-found', 'Copie introuvable.');
  const c = snap.data() as Donnees;
  const lot = db().batch();
  lot.update(ref, { uid: null, updated_at: FieldValue.serverTimestamp() });
  // TD : l'ancien poste perd l'accès au corrigé ; le poste qui reprend la copie l'obtiendra.
  if (c.type === 'td' && c.uid && c.td_id) lot.delete(refAcces(c.uid, c.td_id));
  await lot.commit();
  await journaliser({ session_id: c.session_id, copie_id: copieId, etudiant_id: c.etudiant_id, type: 'nom_libere', detail: 'par l\'enseignant' });
  return { ok: true };
});

// ── Étudiant : entrée ──────────────────────────────────────────────────────
// Classes qui ont un devoir ouvert en ce moment : premier écran de l'étudiant. Ne renvoie que
// des noms de classe ; la liste des étudiants reste protégée par le code de la session.
export const listOpenClasses = onCall(OPTIONS, async (req) => {
  if (estReveil(req)) return REVEIL;
  uidDe(req);
  const snap = await db().collection(COL.sessions).where('statut', '==', 'ouverte').get();
  const vues: Record<string, boolean> = {};
  const classes: { id: string; nom: string }[] = [];
  snap.docs.forEach((doc) => {
    const s = doc.data();
    // Un TD ouvert ne fait pas apparaître la classe ici : il a sa propre entrée (code de la classe).
    if (TYPES_SANS_CODE.indexOf(s.type) !== -1 || !s.classe_id || vues[s.classe_id]) return;
    vues[s.classe_id] = true;
    classes.push({ id: s.classe_id, nom: s.classe_nom || s.classe_id });
  });
  classes.sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
  return { classes };
});

// L'étudiant s'est trompé de nom : tant que l'épreuve n'est pas lancée, il le rend lui-même.
export const leaveWaiting = onCall(OPTIONS, async (req) => {
  const uid = uidDe(req);
  const copieId = texte((req.data || {}).copie_id, 'copie_id');
  const ref = db().collection(COL.copies).doc(copieId);
  return db().runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists || (snap.data() as Donnees).uid !== uid) throw new HttpsError('permission-denied', 'Cette copie n\'est pas la vôtre.');
    const c = snap.data() as Donnees;
    if (c.statut !== 'en_attente') throw new HttpsError('failed-precondition', 'L\'épreuve a commencé : appelez votre enseignant.');
    tx.delete(ref);
    tx.set(refNouvelEvenement(), donneesEvenement({ session_id: c.session_id, copie_id: copieId, etudiant_id: c.etudiant_id, type: 'nom_rendu', detail: 'par l\'étudiant, avant le lancement' }));
    return { ok: true };
  });
});

export const joinSession = onCall(OPTIONS_TENTATIVES, async (req) => {
  if (estReveil(req)) return REVEIL;
  const uid = uidDe(req);
  const d = req.data || {};
  const code = normaliserCode(d.code);
  const cles = clesTentatives(req, uid);
  // Le poste est vérifié d'emblée ; l'adresse seulement pour un mauvais code : 300 faux codes
  // venus du réseau du lycée ne doivent pas bloquer toute la classe devant le bon (6 caractères
  // tirés au hasard : ce n'est pas la limite par adresse qui les protège).
  await verifierTentatives(clesDuPoste(cles));

  let sessionId: string | null = null;
  let session: Donnees | null = null;
  if (code.length === LONGUEUR_CODE) {
    const codeDoc = await db().collection(COL.codes).doc(code).get();
    if (codeDoc.exists) {
      sessionId = (codeDoc.data() as Donnees).session_id;
      const s = await db().collection(COL.sessions).doc(sessionId as string).get();
      if (s.exists) session = s.data() as Donnees;
    }
  }
  // La classe choisie au premier écran doit être celle de la session : même refus qu'un mauvais code.
  // Une session de TD ne s'ouvre jamais par cette entrée (joinTdSpace) : même refus.
  const classeDemandee = typeof d.classe_id === 'string' ? d.classe_id : null;
  if (!sessionId || !session || session.statut !== 'ouverte' || TYPES_SANS_CODE.indexOf(session.type) !== -1 || (classeDemandee && session.classe_id !== classeDemandee)) {
    await verifierTentatives(cles);
    await noterEchec(cles);
    throw new HttpsError('not-found', MESSAGE_CODE);
  }

  const copies = db().collection(COL.copies);
  const lancee = !!session.lancee_a;
  const resume: Donnees = {
    titre: session.titre, classe_nom: session.classe_nom,
    duree_minutes: session.duree_minutes, exercices_par_etudiant: session.exercices_par_etudiant,
    lancee, regles: Antitriche.deCopie(session),
    // Questions de cours tirées pour chacun (salle d'attente : « 3 questions de cours · 3 exercices »).
    questions_cours: session.cours && Array.isArray(session.cours.ids) && session.cours.ids.length ? (session.cours.nb || COURS.nb) : 0,
    dossier: session.dossiers && Array.isArray(session.dossiers.ids) && session.dossiers.ids.length ? 1 : 0
  };
  // Épreuve déjà lancée : temps qui reste à un étudiant qui entrerait maintenant (affichage).
  if (lancee) resume.reste_minutes = Math.max(0, Math.floor((finCommune(session) - Date.now()) / 60000));

  // Reconnexion (rafraîchissement, plantage du navigateur) : même identité anonyme → même copie.
  const miennes = await copies.where('session_id', '==', sessionId).where('uid', '==', uid).limit(1).get();
  if (!miennes.empty) {
    const doc = miennes.docs[0];
    const c = doc.data();
    if (c.statut === 'en_attente') {
      if (lancee) { exigerTempsRestant(session); await demarrerCopie(sessionId, session, doc.id); }
      return { etape: 'copie', copie_id: doc.id, session: resume, maintenant: Date.now() };
    }
    if (estActive(c) && Date.now() > millis(c.fin) + GRACE_MS) {
      await db().runTransaction(async (tx) => {
        const frais = (await tx.get(doc.ref)).data() as Donnees | undefined;
        if (frais && estActive(frais)) figer(tx, doc.ref, frais, 'rendue_auto', 'timeout', 'temps écoulé (constaté à la reconnexion)');
      });
    } else {
      // Onglet quitté puis fermé sans retour : l'absence encore ouverte est soldée maintenant.
      await traiterRetour(doc.id, uid, { detail: 'constaté à la reconnexion' });
      // Durée pendant laquelle la page n'a plus donné signe de vie, déclarée par le navigateur :
      // consignée pour l'enseignant, sans conséquence automatique (un plantage est légitime, §5).
      const silence = typeof d.absence_client_ms === 'number' && isFinite(d.absence_client_ms)
        ? Math.min(Math.max(0, Math.round(d.absence_client_ms)), 4 * 3600 * 1000) : null;
      await journaliser({ session_id: sessionId, copie_id: doc.id, etudiant_id: c.etudiant_id, type: 'reconnect', duree_absence_ms: silence });
    }
    return { etape: 'copie', copie_id: doc.id, session: resume, maintenant: Date.now() };
  }

  const etudiants: Donnees[] = session.etudiants || [];
  if (d.etudiant_id === undefined || d.etudiant_id === null) {
    const prises = await copies.where('session_id', '==', sessionId).get();
    const pris: Record<string, boolean> = {};
    prises.docs.forEach((doc) => { const c = doc.data(); if (c.uid) pris[c.etudiant_id] = true; });
    return {
      etape: 'choix', session: resume, maintenant: Date.now(),
      etudiants: etudiants.map((s) => ({ id: s.id, nom: s.nom, pris: !!pris[s.id] }))
    };
  }

  const etudiantId = texte(d.etudiant_id, 'etudiant_id');
  const etudiant = etudiants.find((s) => s.id === etudiantId);
  if (!etudiant) throw new HttpsError('not-found', 'Nom introuvable dans la liste de la classe.');
  const copieId = idCopie(sessionId, etudiantId);
  const copieRef = copies.doc(copieId);
  // Temps écoulé pour toute la classe : aucune copie ne commence (une copie déjà commencée et
  // dont le nom a été libéré reste, elle, reprenable : elle sera constatée rendue).
  const existante = await copieRef.get();
  if (!existante.exists || (existante.data() as Donnees).statut === 'en_attente') exigerTempsRestant(session);

  // La copie naît « en_attente », sans exercice ni minuteur ; l'unicité (session, étudiant) est
  // garantie par son identifiant et par la transaction. Le tirage a lieu au lancement.
  await db().runTransaction(async (tx) => {
    const snap = await tx.get(copieRef);
    if (snap.exists) {
      const c = snap.data() as Donnees;
      if (c.uid && c.uid !== uid) {
        throw new HttpsError('already-exists', 'Ce nom est déjà utilisé sur un autre poste. Si c\'est bien le vôtre, demandez à votre enseignant de le libérer.');
      }
      // Nom libéré par l'enseignant : la copie existante est reprise telle quelle.
      tx.update(copieRef, { uid, updated_at: FieldValue.serverTimestamp() });
      tx.set(refNouvelEvenement(), donneesEvenement({
        session_id: sessionId as string, copie_id: copieId, etudiant_id: etudiantId, type: 'reconnect', detail: 'reprise après libération du nom'
      }));
      return;
    }
    tx.set(copieRef, {
      session_id: sessionId, etudiant_id: etudiantId, nom: etudiant.nom, uid,
      titre: session!.titre,
      statut: 'en_attente',
      debut: null,
      fin: null,
      rendue_a: null,
      attributions: [],
      reponses: {},
      exercice_courant: null,
      changements_utilises: 0,
      collages_bloques: 0,
      quota_remplacements: session!.quota_remplacements,
      delai_perte_focus_ms: session!.delai_perte_focus_ms,
      regles: Antitriche.deCopie(session),
      message: null,
      absence_depuis: null,
      created_at: FieldValue.serverTimestamp(), updated_at: FieldValue.serverTimestamp()
    });
    tx.set(refNouvelEvenement(), donneesEvenement({ session_id: sessionId as string, copie_id: copieId, etudiant_id: etudiantId, type: 'join' }));
  });
  // Épreuve déjà lancée (retardataire, nom libéré puis repris) : la copie démarre tout de suite.
  if (lancee) await demarrerCopie(sessionId, session, copieId);
  return { etape: 'copie', copie_id: copieId, session: resume, maintenant: Date.now() };
});

// ── Étudiant : brouillon et rendu ────────────────────────────────────────────
function validerBlocs(v: any, attribution: Donnees): Record<string, string> {
  if (!v || typeof v !== 'object' || Array.isArray(v)) throw new HttpsError('invalid-argument', 'Réponse invalide.');
  const limites: Record<string, number> = {};
  (attribution.blocs || []).forEach((b: Donnees) => { limites[b.id] = b.long === true ? LONGUEUR_MAX_BLOC_LONG : LONGUEUR_MAX_BLOC; });
  const blocs: Record<string, string> = {};
  Object.keys(v).forEach((k) => {
    // hasOwnProperty : « constructor », « toString »… ne sont pas des blocs (sinon, aucune limite).
    if (!Object.prototype.hasOwnProperty.call(limites, k)) throw new HttpsError('invalid-argument', 'Bloc de réponse inconnu.');
    if (typeof v[k] !== 'string' || v[k].length > limites[k]) {
      throw new HttpsError('invalid-argument', 'Un bloc de réponse dépasse ' + limites[k] + ' caractères.');
    }
    blocs[k] = v[k];
  });
  return blocs;
}

function memesBlocs(a: Record<string, string>, b: Record<string, string>): boolean {
  const ka = Object.keys(a).filter((k) => a[k] !== '');
  const kb = Object.keys(b).filter((k) => b[k] !== '');
  return ka.length === kb.length && ka.every((k) => a[k] === b[k]);
}

// Blocs proposés par le navigateur pour une attribution, contrôlés (blocs inconnus, longueur), avec
// les captures (TD) reprises de la valeur enregistrée.
function blocsProposes(copie: Donnees, att: Donnees, brut: any): Record<string, string> {
  const precedent = (copie.reponses || {})[att.id] || { blocs: {}, version: 0 };
  // Bloc « capture » (TD) : seul uploadCapture y écrit le chemin du fichier déposé. Une valeur
  // envoyée par le navigateur est écartée avant validation ; la valeur enregistrée est conservée.
  const captures: string[] = (att.blocs || []).filter((b: Donnees) => b.type === 'capture').map((b: Donnees) => b.id);
  let entree = brut;
  if (captures.length && brut && typeof brut === 'object' && !Array.isArray(brut)) {
    entree = Object.assign({}, brut);
    captures.forEach((k) => { delete entree[k]; });
  }
  const blocs = validerBlocs(entree, att);
  captures.forEach((k) => {
    const v = (precedent.blocs || {})[k];
    if (typeof v === 'string') blocs[k] = v;
  });
  return blocs;
}

// Applique un brouillon dans une transaction déjà ouverte. Renvoie les mises à jour à écrire.
// apresCloture : copie déjà close par le temps ou par l'enseignant, dans le délai de la dernière
// saisie (submitCopy) ; ses exercices actifs sont alors « rendue » (figer).
function appliquerBrouillon(copie: Donnees, prive: Donnees, attributionId: string, brut: any, majCopie: Donnees, majPrive: Donnees,
  apresCloture = false): void {
  const att = (copie.attributions || []).find((a: Donnees) => a.id === attributionId);
  if (!att) throw new HttpsError('not-found', 'Exercice introuvable dans cette copie.');
  // Exercice invalidé entre-temps (remplacement) : la saisie tardive est ignorée.
  if (att.statut !== 'active' && !(apresCloture && att.statut === 'rendue')) return;
  const precedent = (copie.reponses || {})[attributionId] || { blocs: {}, version: 0 };
  const blocs = blocsProposes(copie, att, brut);
  if (memesBlocs(precedent.blocs || {}, blocs)) return;
  enregistrerVersion(copie, prive, attributionId, blocs, majCopie, majPrive);
}

// Surlignages de l'énoncé (2026-12-16) : par exercice, { indices, passages } (moteur partagé,
// normaliserSurlignage). Stockés dans la copie (surlignages.<attribution>) : ils replacent les
// marques sur un autre poste et vont à l'IA pour le critère « Choix des données ». Ignorés pour un
// TD et pour l'onglet « Questions de cours » ; même règle de statut que les réponses.
function appliquerSurlignage(copie: Donnees, attributionId: string, s: { indices: number[]; passages: string[] } | null,
  majCopie: Donnees, apresCloture = false): void {
  if (!s || copie.type === 'td') return;
  const att = (copie.attributions || []).find((a: Donnees) => a.id === attributionId);
  if (!att || att.cours) return;
  if (att.statut !== 'active' && !(apresCloture && att.statut === 'rendue')) return;
  const avant = (copie.surlignages || {})[attributionId];
  if (avant && JSON.stringify(avant.indices || []) === JSON.stringify(s.indices) && JSON.stringify(avant.passages || []) === JSON.stringify(s.passages)) return;
  majCopie['surlignages.' + attributionId] = { indices: s.indices, passages: s.passages, a: Timestamp.now() };
}

// Surlignages joints au rendu (submitCopy) : { <attribution>: { indices, passages } }, contrôlés
// avant toute écriture (au plus 20 exercices) ; absent → {}.
export function surlignagesJoints(v: any): Record<string, { indices: number[]; passages: string[] }> {
  if (v === undefined || v === null) return {};
  if (typeof v !== 'object' || Array.isArray(v)) throw new HttpsError('invalid-argument', 'Surlignages invalides.');
  const cles = Object.keys(v);
  if (cles.length > 20) throw new HttpsError('invalid-argument', 'Surlignages invalides : trop d\'exercices.');
  const r: Record<string, { indices: number[]; passages: string[] }> = {};
  cles.forEach((k) => { r[k] = normaliserSurlignage(v[k]); });
  return r;
}

// Dernière saisie de la page (submitCopy) : au plus 20 exercices, ceux de la copie seulement.
function attributionsJointes(copie: Donnees, brouillons: Donnees): string[] {
  return Object.keys(brouillons).slice(0, 20).filter((attId) => (copie.attributions || []).some((a: Donnees) => a.id === attId));
}

// Saisie refusée (hors délai) : est-elle quand même déjà sur le serveur ? Vrai si chaque exercice
// joint a déjà exactement ces réponses (une réponse perdue en route après l'enregistrement, page
// rechargée), ou n'est plus noté (exercice remplacé). Une saisie invalide n'est pas enregistrée.
function dejaEnregistres(copie: Donnees, brouillons: Donnees): boolean {
  return attributionsJointes(copie, brouillons).every((attId) => {
    const att = (copie.attributions || []).find((a: Donnees) => a.id === attId) as Donnees;
    if (att.statut !== 'active' && att.statut !== 'rendue') return true;
    try {
      return memesBlocs(((copie.reponses || {})[attId] || {}).blocs || {}, blocsProposes(copie, att, brouillons[attId]));
    } catch (e) {
      return false;
    }
  });
}

// Nouvelle version des réponses d'un exercice : version + 1 dans la copie, et les
// VERSIONS_BROUILLON dernières dans l'historique privé. Partagée avec uploadCapture (td.ts).
// Plafond de taille (document limité à 1 Mio) : si la partie privée dépasserait
// PLAFOND_DOCUMENT_OCTETS, les versions les plus anciennes de l'historique (tous exercices
// confondus) sont élaguées, la dernière de chaque exercice toujours gardée. Cas normal : inchangé.
export function enregistrerVersion(copie: Donnees, prive: Donnees, attributionId: string, blocs: Record<string, string>,
  majCopie: Donnees, majPrive: Donnees): number {
  const precedent = (copie.reponses || {})[attributionId] || { blocs: {}, version: 0 };
  const quand = Timestamp.now();
  const version = (precedent.version || 0) + 1;
  majCopie['reponses.' + attributionId] = { blocs, version, sauvegardee_a: quand };
  const versions: Donnees[] = ((prive.historique || {})[attributionId] || []).concat([{ blocs, a: quand }]);
  majPrive['historique.' + attributionId] = versions.slice(-VERSIONS_BROUILLON);
  elaguerHistorique(prive, majPrive);
  return version;
}

// Historique tel qu'il sera après les écritures en attente (majPrive), élagué au besoin : les
// exercices élagués sont réécrits dans majPrive. Pure (testée par scripts/test-devoir-audit-fonctions.js
// via functions/lib).
export function elaguerHistorique(prive: Donnees, majPrive: Donnees, plafond = PLAFOND_DOCUMENT_OCTETS): number {
  const hist: Record<string, Donnees[]> = Object.assign({}, prive.historique || {});
  Object.keys(majPrive).forEach((k) => { if (k.indexOf('historique.') === 0) hist[k.slice('historique.'.length)] = majPrive[k]; });
  const reste = tailleOctets(Object.assign({}, prive, { historique: null }));
  let taille = reste + tailleOctets(hist);
  if (taille <= plafond) return 0;
  const copie: Record<string, Donnees[]> = {};
  Object.keys(hist).forEach((k) => { copie[k] = (hist[k] || []).slice(); });
  let retirees = 0;
  while (taille > plafond) {
    // Version la plus ancienne parmi les exercices qui en ont plus d'une.
    let cible = '';
    let plusAncienne = Infinity;
    for (const k of Object.keys(copie)) {
      if (copie[k].length < 2) continue;
      const v0 = copie[k][0] && copie[k][0].a;
      const a = v0 instanceof Date ? v0.getTime() : millis(v0);
      if (!cible || a < plusAncienne) { cible = k; plusAncienne = a; }
    }
    if (!cible) break;
    const retiree = copie[cible].shift();
    taille -= tailleOctets(retiree) + 1;
    majPrive['historique.' + cible] = copie[cible];
    retirees++;
  }
  if (retirees) console.warn('[devoir] historique privé élagué de ' + retirees + ' version(s) (taille du document)');
  return retirees;
}

export const saveDraft = onCall(OPTIONS, async (req) => {
  if (estReveil(req)) return REVEIL;
  const uid = uidDe(req);
  const d = req.data || {};
  const copieId = texte(d.copie_id, 'copie_id');
  const attributionId = texte(d.attribution_id, 'attribution_id');
  // Surlignages de l'énoncé (2026-12-16), facultatifs : contrôlés avant la transaction.
  const surlignage = d.surlignage === undefined || d.surlignage === null ? null : normaliserSurlignage(d.surlignage);
  return db().runTransaction(async (tx) => {
    const { copieRef, priveRef, copie, prive, priveExiste } = await lireCopieDe(tx, copieId, uid);
    if (!estActive(copie)) return { statut: copie.statut, enregistre: false, maintenant: Date.now() };
    if (Date.now() > millis(copie.fin) + GRACE_MS) {
      figer(tx, copieRef, copie, 'rendue_auto', 'timeout', 'temps écoulé');
      return { statut: 'rendue_auto', enregistre: false, maintenant: Date.now() };
    }
    const majCopie: Donnees = {};
    const majPrive: Donnees = {};
    appliquerBrouillon(copie, prive, attributionId, d.blocs || {}, majCopie, majPrive);
    const enregistre = Object.keys(majCopie).length > 0;
    appliquerSurlignage(copie, attributionId, surlignage, majCopie);
    const courant = (copie.attributions || []).find((a: Donnees) => a.id === d.exercice_courant && a.statut === 'active');
    if (courant) majCopie.exercice_courant = courant.id;
    majCopie.statut = 'en_cours';
    majCopie.updated_at = FieldValue.serverTimestamp();
    tx.update(copieRef, majCopie);
    if (Object.keys(majPrive).length) ecrirePrive(tx, priveRef, priveExiste, Object.assign(majPrive, { updated_at: FieldValue.serverTimestamp() }), true);
    const version = enregistre ? majCopie['reponses.' + attributionId].version : (((copie.reponses || {})[attributionId] || {}).version || 0);
    return { statut: 'en_cours', enregistre, version, maintenant: Date.now() };
  });
});

export const submitCopy = onCall(OPTIONS, async (req) => {
  if (estReveil(req)) return REVEIL;
  const uid = uidDe(req);
  const d = req.data || {};
  const copieId = texte(d.copie_id, 'copie_id');
  const brouillons: Donnees | null = d.brouillons && typeof d.brouillons === 'object' && !Array.isArray(d.brouillons) ? d.brouillons : null;
  const joints = !!brouillons && Object.keys(brouillons).length > 0;
  // Surlignages de l'énoncé joints au rendu (2026-12-16) : contrôlés avant toute écriture.
  const surlignages = surlignagesJoints(d.surlignages);
  return db().runTransaction(async (tx) => {
    const { copieRef, priveRef, copie, prive, priveExiste } = await lireCopieDe(tx, copieId, uid);
    const maintenant = Date.now();
    const fin = millis(copie.fin);
    const majCopie: Donnees = {};
    const majPrive: Donnees = {};
    const ecrire = (): void => {
      if (Object.keys(majCopie).length) tx.update(copieRef, majCopie);
      if (Object.keys(majPrive).length) ecrirePrive(tx, priveRef, priveExiste, Object.assign(majPrive, { updated_at: FieldValue.serverTimestamp() }), true);
    };
    // Saisie refusée : consignée pour l'enseignant (la page dit à l'étudiant de le prévenir).
    const consignerRefus = (raison: string): void => {
      tx.set(refNouvelEvenement(), donneesEvenement({
        session_id: copie.session_id, copie_id: copieId, etudiant_id: copie.etudiant_id, type: 'brouillons_refuses',
        detail: raison + (maintenant >= fin ? ' (' + Math.round((maintenant - fin) / 1000) + ' s après la fin du temps)' : ' (copie close avant la fin du temps)')
      }));
    };
    // brouillons_appliques : toute la saisie jointe est sur le serveur. La page n'efface sa copie
    // locale qu'à cette condition, et ne dit « avec tout ce que vous aviez saisi » que si c'est vrai.
    if (!estActive(copie)) {
      // Copie déjà close par la fin du temps (balayage, tableau de bord, enregistrement tardif) ou
      // par l'enseignant : la dernière saisie de la page est encore reçue pendant le délai dédié.
      if (!joints) return { statut: copie.statut, maintenant, brouillons_appliques: true };
      const limite = finBrouillonsTardifs(copie);
      if (maintenant <= limite) {
        attributionsJointes(copie, brouillons as Donnees).forEach((attId) => {
          appliquerBrouillon(copie, prive, attId, (brouillons as Donnees)[attId], majCopie, majPrive, true);
        });
        Object.keys(surlignages).forEach((attId) => appliquerSurlignage(copie, attId, surlignages[attId], majCopie, true));
        // La page a livré sa dernière saisie : la pré-correction n'a plus à l'attendre (file.ts).
        majCopie.rendu_par_la_page = true;
        ecrire();
        tx.set(refNouvelEvenement(), donneesEvenement({
          session_id: copie.session_id, copie_id: copieId, etudiant_id: copie.etudiant_id, type: 'brouillons_fin',
          detail: 'dernière saisie reçue après la clôture de la copie'
        }));
        return { statut: copie.statut, maintenant, brouillons_appliques: true };
      }
      const deja = dejaEnregistres(copie, brouillons as Donnees);
      if (!deja && copie.statut !== 'verrouillee') consignerRefus('dernière saisie arrivée trop tard, non enregistrée');
      return { statut: copie.statut, maintenant, brouillons_appliques: deja };
    }
    // Rendu « automatique » demandé par un navigateur dont l'horloge avance : le serveur refuse,
    // le navigateur se resynchronise sur l'heure renvoyée.
    if (d.auto === true && maintenant < fin - 3000) return { statut: copie.statut, maintenant, trop_tot: true };
    // Délai de réception de la saisie jointe : celui du rendu automatique (démarrage à froid,
    // capture en route) ; le rendu volontaire garde la tolérance réseau d'avant.
    const limite = fin + (d.auto === true ? DELAI_BROUILLONS_FIN_MS : GRACE_MS);
    let appliques = true;
    if (joints) {
      if (maintenant <= limite) {
        attributionsJointes(copie, brouillons as Donnees).forEach((attId) => {
          appliquerBrouillon(copie, prive, attId, (brouillons as Donnees)[attId], majCopie, majPrive);
        });
      } else {
        appliques = dejaEnregistres(copie, brouillons as Donnees);
        if (!appliques) consignerRefus('saisie jointe au rendu arrivée trop tard, non enregistrée');
      }
    }
    if (maintenant <= limite) Object.keys(surlignages).forEach((attId) => appliquerSurlignage(copie, attId, surlignages[attId], majCopie));
    majCopie.rendu_par_la_page = true;
    ecrire();
    const statut = maintenant >= fin ? 'rendue_auto' : 'rendue';
    figer(tx, copieRef, copie, statut, statut === 'rendue' ? 'submit' : 'timeout', statut === 'rendue' ? 'rendu anticipé' : 'temps écoulé');
    return { statut, maintenant: Date.now(), brouillons_appliques: appliques };
  });
});
