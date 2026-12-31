// Anti-triche (MVP-3) : perte de focus avec délai, invalidation et remplacement de l'exercice,
// verrouillage au-delà du quota, collage bloqué, annulation d'un incident par l'enseignant.
// Le navigateur signale des événements ; c'est ici que la règle est appliquée (§5) : la durée
// d'absence retenue est mesurée par le serveur entre le départ et le retour.
import { onCall } from 'firebase-functions/v2/https';
import {
  db, COL, OPTIONS, Donnees, HttpsError, Timestamp, FieldValue, uidDe, exigerEnseignant, texte,
  millis, estActive, refNouvelEvenement, donneesEvenement, estReveil, REVEIL, pluriel, lireCopieDe, copieDe, ecrirePrive
} from './commun';
import {
  chargerExercices, choisirExercices, construireAttribution, melanger,
  COURS, construireAttributionCours, tirerQuestionsCours, idsTires, tirerDossier
} from './tirage';
// Règles de l'épreuve portées par chaque copie (moteur pur js/devoir/devoirAntitriche.js) :
// sorties interdites (remplacement puis verrouillage), notées (journalisées sans sanction) ou
// libres (ignorées) ; collage bloqué ou permis. Une copie sans « regles » : sorties interdites.
const Antitriche: any = require('../vendor/devoirAntitriche.js');

const ABSENCE_MAX_MS = 4 * 60 * 60 * 1000;
const COLLAGES_JOURNALISES_MAX = 300;   // au-delà, un script qui spamme n'écrit plus rien
// Saisie en rafale (2026-12-15) : la page en envoie au plus une par champ toutes les 30 s ;
// au-delà de ce nombre par copie, plus rien n'est écrit.
const RAFALES_JOURNALISEES_MAX = 100;
// Sorties de page (focus_revenu, 2026-12-31) : au-delà de ce nombre d'événements sans incident par
// copie (absences brèves, tolérées, copie rendue…), elles sont seulement comptées (sorties_non_journalisees),
// sans écrire un événement chacune. Les incidents (remplacement, verrouillage) restent toujours journalisés.
const SORTIES_JOURNALISEES_MAX = 300;

// Source d'une sortie de page : onglet masqué, fenêtre inactive, ou sortie du plein écran
// (2026-12-15, même traitement que les deux autres).
function sourceValide(v: any): 'blur' | 'visibility_hidden' | 'plein_ecran' {
  return v === 'visibility_hidden' || v === 'plein_ecran' ? v : 'blur';
}

function secondes(ms: number): string {
  const s = Math.round(ms / 100) / 10;
  return String(s).replace('.', ',') + ' s';
}

// Messages affichés à l'étudiant à son retour : factuels, sans accusation (§5).
// cours : l'onglet « Questions de cours » était ouvert (trois autres questions le remplacent).
function messageRemplacement(delaiMs: number, restants: number, cours = false, dossier = false): string {
  return 'Vous avez quitté la page de l\'épreuve pendant plus de ' + secondes(delaiMs) + '. ' +
    (cours
      ? 'Vos questions de cours ont été remplacées par trois autres ; vos réponses précédentes sont conservées pour votre enseignant. '
      : dossier
      ? 'Le dossier en cours a été remplacé par un nouveau dossier ; vos réponses au dossier précédent sont conservées pour votre enseignant. '
      : 'L\'exercice en cours a été remplacé par un nouvel exercice ; vos réponses à l\'exercice précédent sont conservées pour votre enseignant. ') +
    (restants > 0
      ? 'Il reste ' + pluriel(restants, 'remplacement') + ' possible' + (restants > 1 ? 's' : '') + ' avant la mise en attente de votre copie.'
      : 'À la prochaine sortie de la page, votre copie sera mise en attente.');
}
const MESSAGE_VERROUILLAGE = 'Vous avez quitté la page de l\'épreuve à plusieurs reprises : votre copie est mise en attente. ' +
  'Vos réponses sont conservées. Levez la main : votre enseignant va venir vous voir.';

// cours : questions de cours de la session (remplacement de l'onglet « Questions de cours »).
interface Candidats { exercices: Donnees[]; dejaFaits: string[]; unique: boolean; cours: Donnees[]; nbCours: number; dossiers: Donnees[] }

async function chargerCandidats(copie: Donnees): Promise<Candidats> {
  const session = await db().collection(COL.sessions).doc(copie.session_id).get();
  const ids: string[] = session.exists ? ((session.data() as Donnees).exercice_ids || []) : [];
  const unique = session.exists && (session.data() as Donnees).format_reponse === 'unique';
  const exercices = (await chargerExercices(ids)).filter((ex) => ex.actif !== false);
  const sc = session.exists ? (session.data() as Donnees).cours : null;
  const cours = sc && Array.isArray(sc.ids) ? (await chargerExercices(sc.ids)).filter((q) => q.actif !== false) : [];
  const sd = session.exists ? (session.data() as Donnees).dossiers : null;
  const dossiers = sd && Array.isArray(sd.ids) ? (await chargerExercices(sd.ids)).filter((x) => x.actif !== false) : [];
  const hist = await db().collection(COL.historique).doc(copie.etudiant_id).get();
  return { exercices, dejaFaits: hist.exists ? ((hist.data() as Donnees).exercice_ids || []) : [], unique, cours, nbCours: (sc && sc.nb) || COURS.nb, dossiers };
}

// Invalide l'attribution et lui attribue un remplaçant (même rang). Renvoie l'identifiant du
// remplaçant et les identifiants de banque tirés (pour l'historique), ou null si la sélection
// de la session n'offre plus aucun exercice. Onglet « Questions de cours » : 3 autres questions.
function remplacerDans(copie: Donnees, prive: Donnees, attributionId: string, motif: string, cand: Candidats,
  majCopie: Donnees, majPrive: Donnees): { remplacementId: string | null; exerciceIds: string[] } {
  const attributions: Donnees[] = (copie.attributions || []).map((a: Donnees) => Object.assign({}, a));
  const cible = attributions.find((a) => a.id === attributionId);
  if (!cible) throw new HttpsError('not-found', 'Exercice introuvable dans cette copie.');
  const privees: Donnees = prive.attributions || {};
  if (cible.cours) {
    // Jamais vues d'abord, aucune déjà tirée dans cette copie ; liste trop courte : on complète
    // jusqu'à trois (la partie garde son poids), avec d'autres questions que celles de l'onglet
    // remplacé, puis, en dernier recours, avec celles-ci.
    const dejaTirees = Object.keys(privees).reduce((t: string[], k) => t.concat(idsTires(privees[k])), []);
    let tirees = tirerQuestionsCours(cand.cours, cand.dejaFaits, dejaTirees, cand.nbCours);
    if (tirees.length < cand.nbCours) {
      const remplacees = idsTires(privees[cible.id]);
      const choisies = tirees.map((q) => q.id);
      const reste = cand.cours.filter((q) => choisies.indexOf(q.id) === -1);
      tirees = tirees.concat(melanger(reste.filter((q) => remplacees.indexOf(q.id) === -1)), melanger(reste.filter((q) => remplacees.indexOf(q.id) !== -1))).slice(0, cand.nbCours);
    }
    if (!tirees.length) return { remplacementId: null, exerciceIds: [] };
    const nouvelleCours = construireAttributionCours(tirees, cible.id, cible.rang);
    cible.statut = 'invalidee';
    cible.motif = motif;
    attributions.push(nouvelleCours.publique);
    majCopie.attributions = attributions;
    majCopie.exercice_courant = nouvelleCours.publique.id;
    majPrive['attributions.' + nouvelleCours.publique.id] = nouvelleCours.privee;
    return { remplacementId: nouvelleCours.publique.id, exerciceIds: tirees.map((q) => q.id) };
  }
  const dansCopie = Object.keys(privees).map((k) => privees[k].exercice_id);
  if (cible.dossier) {
    // Dossier type examen : un autre dossier (jamais vu d'abord), sinon le même avec d'autres valeurs.
    const nouveau = tirerDossier(cand.dossiers, cand.dejaFaits, dansCopie, cible.id, cible.rang);
    if (!nouveau) return { remplacementId: null, exerciceIds: [] };
    cible.statut = 'invalidee';
    cible.motif = motif;
    attributions.push(nouveau.publique);
    majCopie.attributions = attributions;
    majCopie.exercice_courant = nouveau.publique.id;
    majPrive['attributions.' + nouveau.publique.id] = nouveau.privee;
    return { remplacementId: nouveau.publique.id, exerciceIds: [nouveau.privee.exercice_id] };
  }
  // Priorité : un exercice jamais attribué à cet étudiant ; à défaut, un exercice de la session
  // absent de cette copie ; en dernier recours, un exercice déjà vu (hors exercices encore
  // actifs), avec de nouvelles valeurs (§5 et §12).
  let choix = choisirExercices(cand.exercices, cand.dejaFaits, dansCopie, 1)[0];
  if (!choix) {
    const encoreActifs = attributions.filter((a) => a.statut === 'active' && a.id !== attributionId).map((a) => privees[a.id].exercice_id);
    choix = melanger(cand.exercices.filter((ex) => encoreActifs.indexOf(ex.id) === -1))[0];
  }
  if (!choix) return { remplacementId: null, exerciceIds: [] };
  const nouvelle = construireAttribution(choix, cible.rang, cible.id, cand.unique);
  cible.statut = 'invalidee';
  cible.motif = motif;
  attributions.push(nouvelle.publique);
  majCopie.attributions = attributions;
  majCopie.exercice_courant = nouvelle.publique.id;
  majPrive['attributions.' + nouvelle.publique.id] = nouvelle.privee;
  return { remplacementId: nouvelle.publique.id, exerciceIds: [choix.id] };
}

// Retour de l'étudiant sur la page (ou reconnexion avec une absence en cours) : mesure la durée
// et applique la règle. uid : identité de l'appelant, qui doit être le titulaire de la copie.
export async function traiterRetour(copieId: string, uid: string,
  o: { dureeClientMs?: any; source?: any; attributionId?: any; detail?: string }): Promise<Donnees> {
  const priveRef = db().collection(COL.prive).doc(copieId);
  const c0 = await copieDe(copieId, uid);
  // Copie de TD : aucun anti-triche (étudiants adultes, logiciel ouvert à côté) — sans effet.
  if (c0.type === 'td') return { incident: false, ignore: true };
  const declaree = typeof o.dureeClientMs === 'number' && isFinite(o.dureeClientMs)
    ? Math.min(Math.max(0, Math.round(o.dureeClientMs)), ABSENCE_MAX_MS) : 0;
  // La banque n'est lue que si un remplacement est plausible (une absence brève est fréquente).
  const p0 = ((await priveRef.get()).data() || {}) as Donnees;
  const mesure0 = p0.absence ? Date.now() - millis(p0.absence.debut) : 0;
  const r0 = Antitriche.deCopie(c0);
  // Copie de promotion (rangs) : jamais remplacée par un exercice de la liste (autre niveau) ;
  // l'incident compte, l'exercice reste (même chemin que « sélection épuisée », voir plus bas).
  const cand = !c0.promo && r0.sorties === 'interdites' && estActive(c0) && Math.max(mesure0, declaree) >= r0.delai_perte_focus_ms - 500 && c0.changements_utilises < r0.quota_remplacements
    ? await chargerCandidats(c0) : null;

  return db().runTransaction(async (tx) => {
    // Copie supprimée ou reprise par un autre poste entre-temps : refus propre (permission-denied).
    const { copieRef, copie, prive, priveExiste } = await lireCopieDe(tx, copieId, uid);
    const regles = Antitriche.deCopie(copie);
    const absence = prive.absence || null;
    // Partie privée absente (copie en salle d'attente) : rien à y effacer. Les écritures qui portent
    // un exercice tiré (remplacement) la recréent au besoin.
    const ecrirePriveSiPresente = (maj: Donnees, creer = false) => ecrirePrive(tx, priveRef, priveExiste, maj, creer);
    // Événement sans incident : journalisé jusqu'au plafond par copie, compté seulement au-delà.
    const consigner = (ev: Donnees, majCopie: Donnees): void => {
      if ((copie.sorties_journalisees || 0) < SORTIES_JOURNALISEES_MAX) {
        tx.set(refNouvelEvenement(), donneesEvenement(ev as any));
        majCopie.sorties_journalisees = FieldValue.increment(1);
      } else {
        majCopie.sorties_non_journalisees = FieldValue.increment(1);
      }
    };
    // Sorties libres (règle posée avant ou pendant l'absence) : rien n'est compté ni journalisé.
    if (regles.sorties === 'libres') {
      if (absence || copie.absence_depuis) {
        tx.update(copieRef, { absence_depuis: null, updated_at: FieldValue.serverTimestamp() });
        ecrirePriveSiPresente({ absence: null, updated_at: FieldValue.serverTimestamp() });
      }
      return { incident: false, ignore: true };
    }
    if (!absence && !declaree) return { incident: false };
    // Durée retenue : celle que le serveur a mesurée entre le départ et le retour. La durée
    // déclarée par le navigateur ne sert que si le signal de départ n'est jamais arrivé.
    const mesuree = absence ? Math.min(Date.now() - millis(absence.debut), ABSENCE_MAX_MS) : 0;
    const duree = Math.max(mesuree, declaree);
    const type = sourceValide((absence && absence.source) || o.source);
    const actives: Donnees[] = (copie.attributions || []).filter((a: Donnees) => a.statut === 'active');
    const souhaitee = [absence && absence.attribution_id, o.attributionId, copie.exercice_courant];
    const premiere = souhaitee.find((x) => actives.some((b) => b.id === x));
    const cible = actives.find((a) => a.id === premiere) || actives[0] || null;
    const base = {
      session_id: copie.session_id, copie_id: copieId, etudiant_id: copie.etudiant_id, type,
      attribution_id: cible ? cible.id : null, duree_absence_ms: duree, detail: o.detail || null
    };
    const majCopie: Donnees = { absence_depuis: null, updated_at: FieldValue.serverTimestamp() };
    const majPrive: Donnees = { absence: null, updated_at: FieldValue.serverTimestamp() };
    const evRef = refNouvelEvenement();

    if (!estActive(copie) || !cible) {
      // Copie déjà rendue ou en attente : l'événement est consigné, sans conséquence.
      consigner(Object.assign(base, { bref: duree < regles.delai_perte_focus_ms, incident: false }), majCopie);
      tx.update(copieRef, majCopie); ecrirePriveSiPresente(majPrive);
      return { incident: false };
    }
    if (regles.sorties === 'notees') {
      // Sorties tolérées : l'absence est journalisée pour l'enseignant, sans remplacement, sans
      // verrouillage et sans message à l'étudiant (une absence sous le délai reste « brève »).
      const breve = duree < regles.delai_perte_focus_ms;
      consigner(Object.assign(base, breve ? { bref: true, incident: false } : { bref: false, incident: false, effet: 'tolere' }), majCopie);
      tx.update(copieRef, majCopie); ecrirePriveSiPresente(majPrive);
      return breve ? { incident: false, bref: true } : { incident: false, tolere: true };
    }
    if (duree < regles.delai_perte_focus_ms) {
      // Retour avant la fin du délai : aucun incident, mais l'absence brève est journalisée.
      consigner(Object.assign(base, { bref: true, incident: false }), majCopie);
      tx.update(copieRef, majCopie); ecrirePriveSiPresente(majPrive);
      return { incident: false, bref: true };
    }

    const numero = (copie.changements_utilises || 0) + 1;
    majCopie.changements_utilises = numero;
    // Copie de promotion : dans le quota, jamais de remplacement ni de verrouillage — l'incident
    // compte et l'exercice reste (chemin « sélection épuisée ») ; au-delà, verrouillage comme toute copie.
    if (numero <= regles.quota_remplacements && (cand || copie.promo)) {
      const r = cand && !copie.promo
        ? remplacerDans(copie, prive, cible.id, 'sortie de la page (' + secondes(duree) + ')', cand, majCopie, majPrive)
        : { remplacementId: null, exerciceIds: [] as string[] };
      if (r.remplacementId) {
        majCopie.message = { type: 'remplacement', texte: messageRemplacement(regles.delai_perte_focus_ms, regles.quota_remplacements - numero, !!cible.cours, !!cible.dossier), a: Timestamp.now() };
        tx.set(db().collection(COL.historique).doc(copie.etudiant_id), { exercice_ids: FieldValue.arrayUnion(...r.exerciceIds), updated_at: FieldValue.serverTimestamp() }, { merge: true });
        tx.set(evRef, donneesEvenement(Object.assign(base, { bref: false, incident: true, numero, effet: 'remplacement', remplacement_id: r.remplacementId, annule: false })));
        tx.update(copieRef, majCopie); ecrirePriveSiPresente(majPrive, true);
        return { incident: true, effet: 'remplacement', numero };
      }
      // Sélection épuisée : l'incident compte et reste visible de l'enseignant, l'exercice reste.
      majCopie.message = { type: 'remplacement', texte: 'Vous avez quitté la page de l\'épreuve. Votre enseignant en est informé.', a: Timestamp.now() };
      tx.set(evRef, donneesEvenement(Object.assign(base, { bref: false, incident: true, numero, effet: 'sans_remplacement', annule: false })));
      tx.update(copieRef, majCopie); ecrirePriveSiPresente(majPrive);
      return { incident: true, effet: 'sans_remplacement', numero };
    }
    // Quota épuisé (3e incident par défaut) : plus de remplacement, copie verrouillée et signalée.
    majCopie.statut = 'verrouillee';
    majCopie.statut_avant_verrou = copie.statut;
    majCopie.message = { type: 'verrouillage', texte: MESSAGE_VERROUILLAGE, a: Timestamp.now() };
    tx.set(evRef, donneesEvenement(Object.assign(base, { bref: false, incident: true, numero, effet: 'verrouillage', annule: false })));
    tx.update(copieRef, majCopie); ecrirePriveSiPresente(majPrive);
    return { incident: true, effet: 'verrouillage', numero };
  });
}

// ── Étudiant : signalement d'un événement ────────────────────────────────────
export const logEvent = onCall(OPTIONS, async (req) => {
  if (estReveil(req)) return REVEIL;
  const uid = uidDe(req);
  const d = req.data || {};
  const copieId = texte(d.copie_id, 'copie_id');
  const type = texte(d.type, 'type', 30);

  if (type === 'focus_revenu') {
    return traiterRetour(copieId, uid, { dureeClientMs: d.duree_client_ms, source: d.source, attributionId: d.attribution_id });
  }

  if (type === 'focus_perdu') {
    return db().runTransaction(async (tx) => {
      const { copieRef, priveRef, copie, prive, priveExiste } = await lireCopieDe(tx, copieId, uid);
      if (copie.type === 'td') return { note: false, ignore: true };   // TD : pas d'anti-triche
      if (Antitriche.deCopie(copie).sorties === 'libres') return { note: false, ignore: true };
      if (!estActive(copie)) return { note: false };
      // Un départ déjà en cours (retour jamais signalé) garde son heure d'origine.
      if (prive.absence) return { note: true };
      const debut = Timestamp.now();
      const att = (copie.attributions || []).find((a: Donnees) => a.id === d.attribution_id && a.statut === 'active');
      // Partie privée absente (anomalie) : recréée, pour que le retour mesure l'absence.
      ecrirePrive(tx, priveRef, priveExiste, { absence: { debut, source: sourceValide(d.source), attribution_id: att ? att.id : (copie.exercice_courant || null) }, updated_at: FieldValue.serverTimestamp() }, true);
      tx.update(copieRef, { absence_depuis: debut, updated_at: FieldValue.serverTimestamp() });
      return { note: true };
    });
  }

  if (type === 'paste_blocked' || type === 'drop_blocked') {
    return db().runTransaction(async (tx) => {
      const { copieRef, copie } = await lireCopieDe(tx, copieId, uid, false);
      if (copie.type === 'td') return { note: false, ignore: true };   // TD : le collage est permis
      if (Antitriche.deCopie(copie).collage === 'permis') return { note: false, ignore: true };
      if ((copie.collages_bloques || 0) >= COLLAGES_JOURNALISES_MAX) return { note: false };
      const att = (copie.attributions || []).find((a: Donnees) => a.id === d.attribution_id);
      tx.update(copieRef, { collages_bloques: FieldValue.increment(1), updated_at: FieldValue.serverTimestamp() });
      tx.set(refNouvelEvenement(), donneesEvenement({
        session_id: copie.session_id, copie_id: copieId, etudiant_id: copie.etudiant_id, type,
        attribution_id: att ? att.id : null,
        detail: typeof d.bloc === 'string' ? 'bloc « ' + d.bloc.slice(0, 40) + ' »' : null
      }));
      return { note: true };
    });
  }

  // Saisie en rafale : un long texte apparu en quelques secondes dans un champ de réponse. Signal
  // seulement (journal, tableau de bord) : la copie n'est ni bloquée ni pénalisée. Valeurs
  // contrôlées strictement (entiers bornés, bloc de l'exercice) ; TD et collage permis : ignoré.
  if (type === 'saisie_rafale') {
    const mesure = Antitriche.validerRafale(d);
    if (!mesure) throw new HttpsError('invalid-argument', 'Saisie en rafale : nombre de caractères ou durée invalide.');
    const bloc = d.bloc === undefined || d.bloc === null ? null : texte(d.bloc, 'bloc', 40);
    return db().runTransaction(async (tx) => {
      const { copieRef, copie } = await lireCopieDe(tx, copieId, uid, false);
      if (copie.type === 'td') return { note: false, ignore: true };
      if (Antitriche.deCopie(copie).collage === 'permis') return { note: false, ignore: true };
      if (!estActive(copie)) return { note: false };
      const att = (copie.attributions || []).find((a: Donnees) => a.id === d.attribution_id);
      if (bloc !== null && !(att && (att.blocs || []).some((b: Donnees) => b.id === bloc))) {
        throw new HttpsError('invalid-argument', 'Bloc de réponse inconnu.');
      }
      if ((copie.saisies_rafale || 0) >= RAFALES_JOURNALISEES_MAX) return { note: false };
      tx.update(copieRef, { saisies_rafale: FieldValue.increment(1), updated_at: FieldValue.serverTimestamp() });
      tx.set(refNouvelEvenement(), donneesEvenement({
        session_id: copie.session_id, copie_id: copieId, etudiant_id: copie.etudiant_id, type,
        attribution_id: att ? att.id : null, caracteres: mesure.caracteres, duree_saisie_ms: mesure.duree_ms,
        detail: Antitriche.texteRafale(mesure.caracteres, mesure.duree_ms) + (bloc ? ', bloc « ' + bloc + ' »' : '')
      }));
      return { note: true };
    });
  }

  throw new HttpsError('invalid-argument', 'Type d\'événement inconnu.');
});

// ── Enseignant ───────────────────────────────────────────────────────────────
// Remplacement décidé par l'enseignant (exercice mal posé, par exemple) : même mécanisme que
// l'anti-triche, mais sans toucher au compteur d'incidents de l'étudiant.
export const replaceAssignment = onCall(OPTIONS, async (req) => {
  await exigerEnseignant(req);
  const d = req.data || {};
  const copieId = texte(d.copie_id, 'copie_id');
  const attributionId = texte(d.attribution_id, 'attribution_id');
  const copieRef = db().collection(COL.copies).doc(copieId);
  const priveRef = db().collection(COL.prive).doc(copieId);
  const avant = await copieRef.get();
  if (!avant.exists) throw new HttpsError('not-found', 'Copie introuvable.');
  // Copie de TD : chaque partie est fixe, il n'y a rien à tirer à la place — sans effet.
  if ((avant.data() as Donnees).type === 'td') return { remplacement_id: null, ignore: true };
  // Copie de promotion (rangs) : la liste de la séance n'est pas au niveau de la promo (C29).
  if ((avant.data() as Donnees).promo) throw new HttpsError('failed-precondition', 'Copie de promotion : retirez-la du jeu dans l\'onglet Rangs');
  const cand = await chargerCandidats(avant.data() as Donnees);
  return db().runTransaction(async (tx) => {
    const [cs, ps] = await Promise.all([tx.get(copieRef), tx.get(priveRef)]);
    if (!cs.exists) throw new HttpsError('not-found', 'Copie introuvable.');
    const copie = cs.data() as Donnees;
    if (!estActive(copie)) throw new HttpsError('failed-precondition', 'La copie n\'est plus en cours.');
    const att = (copie.attributions || []).find((a: Donnees) => a.id === attributionId);
    if (!att || att.statut !== 'active') throw new HttpsError('failed-precondition', 'Cet exercice n\'est pas en cours.');
    const majCopie: Donnees = { updated_at: FieldValue.serverTimestamp() };
    const majPrive: Donnees = { updated_at: FieldValue.serverTimestamp() };
    const r = remplacerDans(copie, (ps.data() || {}) as Donnees, attributionId, 'remplacé par l\'enseignant', cand, majCopie, majPrive);
    if (!r.remplacementId) throw new HttpsError('failed-precondition', 'La sélection de la session n\'offre plus d\'exercice de remplacement.');
    majCopie.message = { type: 'remplacement', texte: 'Votre enseignant a remplacé un exercice de votre copie. Vos réponses précédentes sont conservées.', a: Timestamp.now() };
    tx.set(db().collection(COL.historique).doc(copie.etudiant_id), { exercice_ids: FieldValue.arrayUnion(...r.exerciceIds), updated_at: FieldValue.serverTimestamp() }, { merge: true });
    tx.set(refNouvelEvenement(), donneesEvenement({
      session_id: copie.session_id, copie_id: copieId, etudiant_id: copie.etudiant_id, type: 'remplacement_manuel',
      attribution_id: attributionId, remplacement_id: r.remplacementId, detail: 'par l\'enseignant'
    }));
    tx.update(copieRef, majCopie); ecrirePrive(tx, priveRef, ps.exists, majPrive, true);
    return { remplacement_id: r.remplacementId };
  });
});

// Annule un incident (faux positif, §5.5) : l'exercice invalidé est rétabli, son remplaçant est
// conservé avec le statut « remplacement_annule » (non noté par défaut), le compteur est
// décrémenté. Seul l'incident le plus récent d'une copie s'annule : les remplacements
// s'enchaînent, on les défait donc dans l'ordre inverse.
export const cancelIncident = onCall(OPTIONS, async (req) => {
  await exigerEnseignant(req);
  const evenementId = texte((req.data || {}).evenement_id, 'evenement_id');
  const evRef = db().collection(COL.evenements).doc(evenementId);
  const avant = await evRef.get();
  if (!avant.exists) throw new HttpsError('not-found', 'Incident introuvable.');
  const copieId = (avant.data() as Donnees).copie_id;
  const autres = await db().collection(COL.evenements).where('copie_id', '==', copieId).get();
  const copieRef = db().collection(COL.copies).doc(copieId);
  return db().runTransaction(async (tx) => {
    const [es, cs] = await Promise.all([tx.get(evRef), tx.get(copieRef)]);
    if (!es.exists || !cs.exists) throw new HttpsError('not-found', 'Incident ou copie introuvable.');
    const ev = es.data() as Donnees;
    const copie = cs.data() as Donnees;
    if (!ev.incident || ev.annule) throw new HttpsError('failed-precondition', 'Cet événement n\'est pas un incident en vigueur.');
    const plusRecent = autres.docs.some((doc) => {
      const e = doc.data();
      return doc.id !== evenementId && e.incident && !e.annule && (e.numero || 0) > (ev.numero || 0);
    });
    if (plusRecent) throw new HttpsError('failed-precondition', 'Annulez d\'abord l\'incident le plus récent de cette copie.');

    const tempsRestant = Date.now() < millis(copie.fin);
    const maj: Donnees = {
      changements_utilises: Math.max(0, (copie.changements_utilises || 0) - 1),
      updated_at: FieldValue.serverTimestamp()
    };
    let effet = 'compteur décrémenté';
    if (ev.effet === 'remplacement') {
      const enCours = estActive(copie) || copie.statut === 'verrouillee';
      maj.attributions = (copie.attributions || []).map((a: Donnees) => {
        // « Rétabli si le temps le permet » : copie encore ouverte → l'exercice redevient actif ;
        // copie déjà rendue → il est rétabli comme rendu, avec les réponses archivées.
        if (a.id === ev.attribution_id) { const r = Object.assign({}, a, { statut: enCours ? 'active' : 'rendue' }); delete r.motif; return r; }
        if (a.id === ev.remplacement_id) return Object.assign({}, a, { statut: 'remplacement_annule' });
        return a;
      });
      if (copie.exercice_courant === ev.remplacement_id) maj.exercice_courant = ev.attribution_id;
      effet = 'exercice d\'origine rétabli';
      if (estActive(copie)) maj.message = { type: 'annulation', texte: 'Votre enseignant a annulé le remplacement : vous retrouvez l\'exercice précédent, avec vos réponses.', a: Timestamp.now() };
    } else if (ev.effet === 'verrouillage' && copie.statut === 'verrouillee') {
      if (tempsRestant) {
        maj.statut = copie.statut_avant_verrou || 'en_cours';
        maj.message = { type: 'annulation', texte: 'Votre enseignant a rouvert votre copie : vous pouvez continuer.', a: Timestamp.now() };
        effet = 'copie déverrouillée';
      } else {
        maj.statut = 'rendue_auto';
        maj.rendue_a = FieldValue.serverTimestamp();
        maj.attributions = (copie.attributions || []).map((a: Donnees) => a.statut === 'active' ? Object.assign({}, a, { statut: 'rendue' }) : a);
        effet = 'copie rendue (temps écoulé)';
      }
    }
    tx.update(copieRef, maj);
    tx.update(evRef, { annule: true, annule_a: FieldValue.serverTimestamp() });
    tx.set(refNouvelEvenement(), donneesEvenement({
      session_id: copie.session_id, copie_id: copieId, etudiant_id: copie.etudiant_id, type: 'incident_annule',
      attribution_id: ev.attribution_id || null, detail: effet
    }));
    return { ok: true, effet };
  });
});

// Déverrouille une copie sans annuler d'incident (§1 : « l'enseignant peut la déverrouiller »).
// Le compteur reste au-dessus du quota : une nouvelle sortie de page la verrouille de nouveau.
export const unlockCopy = onCall(OPTIONS, async (req) => {
  await exigerEnseignant(req);
  const copieId = texte((req.data || {}).copie_id, 'copie_id');
  const copieRef = db().collection(COL.copies).doc(copieId);
  return db().runTransaction(async (tx) => {
    const cs = await tx.get(copieRef);
    if (!cs.exists) throw new HttpsError('not-found', 'Copie introuvable.');
    const copie = cs.data() as Donnees;
    if (copie.statut !== 'verrouillee') throw new HttpsError('failed-precondition', 'Cette copie n\'est pas verrouillée.');
    if (Date.now() >= millis(copie.fin)) throw new HttpsError('failed-precondition', 'Le temps de cette copie est écoulé : prolongez d\'abord la durée de la session.');
    tx.update(copieRef, {
      statut: copie.statut_avant_verrou || 'en_cours',
      message: { type: 'annulation', texte: 'Votre enseignant a rouvert votre copie : vous pouvez continuer.', a: Timestamp.now() },
      updated_at: FieldValue.serverTimestamp()
    });
    tx.set(refNouvelEvenement(), donneesEvenement({
      session_id: copie.session_id, copie_id: copieId, etudiant_id: copie.etudiant_id, type: 'copie_deverrouillee', detail: 'par l\'enseignant'
    }));
    return { ok: true };
  });
});
