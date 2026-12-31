// Rubrique TD (docs/superpowers/specs/2026-11-29-devoirs-td-design.md) : l'étudiant entre avec le
// code fixe de sa classe (BTS1, BTS2…), choisit son nom, voit les TD ouverts de sa classe et
// démarre lui-même son minuteur en cliquant sur « Commencer ». Pas de tirage : chaque partie du
// TD devient une attribution (moteur pur js/devoir/devoirTd.js, copié dans functions/vendor/).
// Pas d'anti-triche : antitriche.ts ignore les copies de type « td ».
import { onCall } from 'firebase-functions/v2/https';
import {
  db, COL, DEFAUTS, GRACE_MS, OPTIONS, Donnees, HttpsError, Timestamp, FieldValue, uidDe, exigerEnseignant,
  texte, entier, millis, estActive, refNouvelEvenement, donneesEvenement, stockage, estReveil, REVEIL, etudiantsActifs,
  lireCopieDe, ecrirePrive, etudiantDeLaClasse
} from './commun';
import {
  idCopie, figer, normaliserCode, clesTentatives, clesDuPoste, verifierTentatives, noterEchec, enregistrerVersion, OPTIONS_TENTATIVES
} from './session';
import { accesPermis, poserAcces, refAcces } from './retour';
import { ligneEspace, CacheExercices } from './entrainement';
import { vueRang } from './rang';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const DevoirTd: any = require('../vendor/devoirTd.js');

const MESSAGE_CODE_TD = 'Code de classe inconnu.';
const MESSAGE_AMBIGU = 'Code de classe ambigu : prévenez votre enseignant.';
const MESSAGE_FERME = 'Ce TD n\'est pas ouvert. Voyez avec votre enseignant.';
const MESSAGE_NOM = 'Nom introuvable dans la liste de la classe.';
const MESSAGE_AUTRE_POSTE = 'Ce TD est déjà commencé sur un autre poste. Si c\'est bien le vôtre, demandez à votre enseignant de libérer votre nom.';
const MESSAGE_DEJA_COMPOSE = 'Vous avez déjà une copie de ce TD dans une autre séance. Voyez avec votre enseignant.';
const MESSAGE_RAZ_CORRIGEE = 'Cette copie a déjà une correction : elle ne peut plus être réinitialisée.';

type EtatTd = 'a_faire' | 'en_cours' | 'rendu' | 'corrige';

// État vu par l'étudiant : le retour publié (champ « retour ») prime sur le statut de la copie.
function etatCopie(c: Donnees | null): EtatTd {
  if (!c) return 'a_faire';
  if (c.retour) return 'corrige';
  return estActive(c) ? 'en_cours' : 'rendu';
}

function expiree(c: Donnees): boolean {
  return estActive(c) && Date.now() > millis(c.fin) + GRACE_MS;
}

// Copie dont le temps est écoulé (poste éteint, onglet fermé) : rendue au moment où on la regarde.
// Copie supprimée entre-temps (note effacée, remise à zéro) : null.
async function constaterExpiration(ref: FirebaseFirestore.DocumentReference, detail: string): Promise<Donnees | null> {
  return db().runTransaction(async (tx) => {
    const lu = await tx.get(ref);
    if (!lu.exists) return null;
    const frais = lu.data() as Donnees;
    if (expiree(frais)) return Object.assign({}, frais, figer(tx, ref, frais, 'rendue_auto', 'timeout', detail));
    return frais;
  });
}

// ── Étudiant : entrée dans l'espace TD de sa classe ──────────────────────────
// Sans etudiant_id : liste des noms de la classe. Avec : TD ouverts de la classe et état de la
// copie de cet étudiant. Rien d'autre ne sort : ni réponse, ni note, ni copie d'un autre.
export const joinTdSpace = onCall(OPTIONS_TENTATIVES, async (req) => {
  if (estReveil(req)) return REVEIL;
  const uid = uidDe(req);
  const d = req.data || {};
  const code = normaliserCode(d.code);
  const cles = clesTentatives(req, uid);
  // Comme joinSession : le poste est vérifié d'emblée ; l'adresse seulement pour un code inconnu.
  // Les échecs venus du réseau du lycée ne bloquent jamais la classe qui tape le bon code.
  await verifierTentatives(clesDuPoste(cles));

  const trouvees = code.length >= 2 ? await db().collection(COL.classes).where('code_td', '==', code).limit(2).get() : null;
  if (!trouvees || trouvees.empty) {
    await verifierTentatives(cles);
    await noterEchec(cles);
    throw new HttpsError('not-found', MESSAGE_CODE_TD);
  }
  // L'unicité du code est vérifiée à l'enregistrement de la classe ; par prudence, on ne choisit pas.
  if (trouvees.size > 1) throw new HttpsError('failed-precondition', MESSAGE_AMBIGU);
  const classeDoc = trouvees.docs[0];
  const classe = classeDoc.data() as Donnees;
  const etudiants = etudiantsActifs(classe);

  if (d.etudiant_id === undefined || d.etudiant_id === null) {
    return {
      etape: 'choix', classe_nom: classe.nom || '', maintenant: Date.now(),
      etudiants: etudiants.map((s) => ({ id: s.id, nom: s.nom }))
    };
  }

  const etudiantId = texte(d.etudiant_id, 'etudiant_id');
  const etudiant = etudiants.find((s) => s.id === etudiantId);
  if (!etudiant) throw new HttpsError('not-found', MESSAGE_NOM);

  // TD ouverts, et TD fermés où cet étudiant a un retour publié (reconsultable après la fermeture).
  const [ouvertes, fermees] = await Promise.all(['ouverte', 'terminee'].map((statut) =>
    db().collection(COL.sessions).where('classe_id', '==', classeDoc.id).where('statut', '==', statut).get()));
  const sessions = ouvertes.docs.concat(fermees.docs).filter((doc) => doc.data().type === 'td');
  const copies = sessions.length ? await db().getAll(...sessions.map((s) => db().collection(COL.copies).doc(idCopie(s.id, etudiantId)))) : [];
  const tds: Donnees[] = [];
  for (let i = 0; i < sessions.length; i++) {
    const s = sessions[i].data();
    let c: Donnees | null = copies[i].exists ? copies[i].data() as Donnees : null;
    if (s.statut !== 'ouverte' && !(c && c.retour)) continue;
    if (c && expiree(c)) c = await constaterExpiration(copies[i].ref, 'temps écoulé (constaté à l\'ouverture de l\'espace TD)');
    if (s.statut !== 'ouverte' && !(c && c.retour)) continue;   // copie supprimée entre-temps
    const etat = etatCopie(c);
    const ligne: Donnees = { session_id: sessions[i].id, titre: s.titre, duree_minutes: s.duree_minutes, etat, sur_ce_poste: !!c && c.uid === uid };
    // Nom libéré par l'enseignant : la copie peut être reprise depuis ce poste (startTdCopy).
    if (c && !c.uid) ligne.libre = true;
    if (c) ligne.copie_id = copies[i].id;
    if (c && etat === 'en_cours') ligne.fin = millis(c.fin);
    tds.push(ligne);
  }
  tds.sort((a, b) => String(a.titre).localeCompare(String(b.titre), 'fr', { numeric: true }));
  // Entraînements de la classe (entrainement.ts) : avancement de cet étudiant. Un entraînement fermé
  // reste dans la liste tant que l'étudiant y a rendu un exercice, pour en relire les corrigés.
  // Exercices de la banque lus une fois pour tous les entraînements de l'appel (cache).
  const cacheEx: CacheExercices = new Map();
  const lignesEnt = await Promise.all(ouvertes.docs.concat(fermees.docs).filter((doc) => doc.data().type === 'entrainement')
    .map((doc) => ligneEspace(doc.id, doc.data(), etudiantId, cacheEx)));
  const entrainements = lignesEnt.filter((x) => x.statut === 'ouverte' || x.rendus > 0);
  entrainements.sort((a, b) => (a.statut === 'ouverte' ? 0 : 1) - (b.statut === 'ouverte' ? 0 : 1) ||
    String(a.titre).localeCompare(String(b.titre), 'fr', { numeric: true }));
  // Rang de l'entraînement (functions/src/rang.ts) : null si les rangs sont éteints pour cette classe
  // (rien n'est écrit) ; une panne du jeu ne bloque jamais l'espace TD.
  let rang: Donnees | null = null;
  try { rang = await vueRang(classeDoc.id, etudiantId); } catch (e) { console.warn('rang : espace TD : ' + (e as Error).message); }
  return { etape: 'tds', classe_nom: classe.nom || '', etudiant: { id: etudiant.id, nom: etudiant.nom }, tds, entrainements, rang, maintenant: Date.now() };
});

// ── Étudiant : clic sur « Commencer » ────────────────────────────────────────
// Crée la copie (une par session et par étudiant) et démarre SON minuteur : fin = clic + durée.
// Rappel sur une copie déjà commencée (onglet rouvert, reprise après libération du nom) : la copie
// existante est renvoyée telle quelle, sans redémarrer le minuteur. TD fermé : seule la reprise
// d'une copie au retour publié dont le nom a été libéré est acceptée (reprendreCopiePubliee).
export const startTdCopy = onCall(OPTIONS, async (req) => {
  if (estReveil(req)) return REVEIL;
  const uid = uidDe(req);
  const d = req.data || {};
  const sessionId = texte(d.session_id, 'session_id');
  const etudiantId = texte(d.etudiant_id, 'etudiant_id');
  const sessionRef = db().collection(COL.sessions).doc(sessionId);
  const ss = await sessionRef.get();
  if (!ss.exists || (ss.data() as Donnees).type !== 'td') throw new HttpsError('not-found', 'TD introuvable.');
  const session = ss.data() as Donnees;
  // Liste de la classe à jour (un TD reste ouvert longtemps) ; à défaut, celle de la session.
  const etudiant = await etudiantDeLaClasse(session, etudiantId);

  const copieId = idCopie(sessionId, etudiantId);
  const copieRef = db().collection(COL.copies).doc(copieId);
  const priveRef = db().collection(COL.prive).doc(copieId);
  const tdId: string = (session.td || {}).id;

  // TD fermé : seule la reprise d'une copie au retour publié, dont le nom a été libéré, est permise.
  if (session.statut !== 'ouverte') return reprendreCopiePubliee(copieRef, uid, sessionId, etudiantId, session.statut);

  // Première fois : le sujet et le corrigé sont lus hors transaction, les attributions préparées.
  let sujet: Donnees | null = null;
  let attributions: { publique: Donnees; privee: Donnees }[] = [];
  if (!(await copieRef.get()).exists) {
    const [td, corrige] = await db().getAll(db().collection(COL.td).doc(tdId), db().collection(COL.tdCorriges).doc(tdId));
    if (!td.exists || !corrige.exists) throw new HttpsError('failed-precondition', 'Le sujet de ce TD est introuvable. Voyez avec votre enseignant.');
    sujet = td.data() as Donnees;
    attributions = DevoirTd.attributionsTd(sujet, corrige.data()).map((a: Donnees) => ({
      // Identifiant attribué ici, comme construireAttribution (tirage.ts) le fait pour un exercice.
      publique: Object.assign({ id: db().collection(COL.copies).doc().id }, a.publique),
      privee: a.privee
    }));
    if (!attributions.length) throw new HttpsError('failed-precondition', 'Ce TD ne contient aucune partie.');
  }

  return db().runTransaction(async (tx) => {
    const [cs, fs] = await Promise.all([tx.get(copieRef), tx.get(sessionRef)]);
    const fraiche = fs.data() as Donnees | undefined;
    if (!fraiche || fraiche.statut !== 'ouverte') throw new HttpsError('failed-precondition', MESSAGE_FERME);

    if (cs.exists) {
      const c = cs.data() as Donnees;
      if (c.uid && c.uid !== uid) throw new HttpsError('already-exists', MESSAGE_AUTRE_POSTE);
      // Temps écoulé pendant l'absence (onglet fermé, poste éteint) : la copie est rendue, pas rouverte.
      if (expiree(c)) {
        figer(tx, copieRef, c, 'rendue_auto', 'timeout', 'temps écoulé (constaté au démarrage)');
        return { copie_id: copieId, statut: 'rendue_auto', fin: millis(c.fin), maintenant: Date.now() };
      }
      if (!c.uid) {
        // Nom libéré par l'enseignant (poste planté) : la copie est reprise telle quelle. Accès au
        // corrigé : ouvert seulement pour une copie publiée (invariant d'accesPermis), retiré sinon
        // (copie en cours ou non publiée : le poste ne garde pas l'accès d'un autre étudiant).
        const permis = c.retour && c.td_id ? await accesPermis(tx, uid, c.td_id, copieId) : false;
        tx.update(copieRef, { uid, updated_at: FieldValue.serverTimestamp() });
        if (c.td_id) poserAcces(tx, uid, c.td_id, copieId, permis);
        tx.set(refNouvelEvenement(), donneesEvenement({
          session_id: sessionId, copie_id: copieId, etudiant_id: etudiantId, type: 'reconnect', detail: 'reprise après libération du nom'
        }));
      }
      return { copie_id: copieId, statut: c.statut, fin: millis(c.fin), maintenant: Date.now() };
    }
    if (!sujet) throw new HttpsError('aborted', 'Réessayez.');   // copie supprimée entre-temps
    // Une seule tentative par TD : une copie de ce TD dans une autre séance (même archivée) bloque
    // la création. L'enseignant rouvre la séance d'origine, ou réinitialise la copie (resetTdCopy).
    const dejaComposees = await tx.get(db().collection(COL.copies).where('etudiant_id', '==', etudiantId).where('td_id', '==', tdId));
    if (dejaComposees.docs.some((x) => x.id !== copieId)) throw new HttpsError('failed-precondition', MESSAGE_DEJA_COMPOSE);
    // Une nouvelle composition ne commence jamais avec l'accès au corrigé (poste partagé : un
    // accès ouvert pour l'étudiant précédent sur ce même TD est retiré).
    poserAcces(tx, uid, tdId, copieId, false);

    const debut = Date.now();
    const duree: number = fraiche.duree_minutes || DEFAUTS.duree_td_minutes;
    const fin = debut + duree * 60000;
    const privees: Donnees = {};
    attributions.forEach((a) => { privees[a.publique.id] = a.privee; });
    tx.set(copieRef, {
      session_id: sessionId, etudiant_id: etudiantId, nom: etudiant.nom, uid,
      titre: fraiche.titre,
      type: 'td', td_id: tdId,
      // Ce que l'écran du TD affiche autour des parties : jamais rien du corrigé.
      td_contexte: {
        titre: sujet.titre || '',
        intro: sujet.intro || '',
        annexes: (Array.isArray(sujet.annexes) ? sujet.annexes : []).map((a: Donnees) => ({ titre: a.titre || '', html: a.html || '' }))
      },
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
      session_id: sessionId, etudiant_id: etudiantId, td_id: tdId,
      attributions: privees, historique: {}, absence: null,
      created_at: FieldValue.serverTimestamp(), updated_at: FieldValue.serverTimestamp()
    });
    tx.set(refNouvelEvenement(), donneesEvenement({
      session_id: sessionId, copie_id: copieId, etudiant_id: etudiantId, type: 'depart',
      detail: 'TD commencé par l\'étudiant, ' + duree + ' minutes'
    }));
    return { copie_id: copieId, statut: 'connecte', fin, maintenant: Date.now() };
  });
});

// TD fermé : un étudiant dont le nom a été libéré reprend, depuis un autre poste, sa copie au retour
// publié (reconsultation de la correction). Le minuteur n'est pas touché ; l'accès au corrigé est
// ouvert au nouveau poste. Tout autre cas reste refusé.
async function reprendreCopiePubliee(copieRef: FirebaseFirestore.DocumentReference, uid: string, sessionId: string, etudiantId: string, statutSession: string): Promise<Donnees> {
  // Seulement un TD fermé (« terminee ») : ni brouillon, ni séance archivée.
  if (statutSession !== 'terminee') throw new HttpsError('failed-precondition', MESSAGE_FERME);
  return db().runTransaction(async (tx) => {
    const cs = await tx.get(copieRef);
    const c = cs.exists ? cs.data() as Donnees : null;
    if (!c || !c.retour || (c.uid && c.uid !== uid)) throw new HttpsError('failed-precondition', MESSAGE_FERME);
    if (!c.uid) {
      const permis = c.td_id ? await accesPermis(tx, uid, c.td_id, copieRef.id) : false;
      tx.update(copieRef, { uid, updated_at: FieldValue.serverTimestamp() });
      if (c.td_id) poserAcces(tx, uid, c.td_id, copieRef.id, permis);
      tx.set(refNouvelEvenement(), donneesEvenement({
        session_id: sessionId, copie_id: copieRef.id, etudiant_id: etudiantId, type: 'reconnect', detail: 'reprise du retour publié après libération du nom (TD fermé)'
      }));
    }
    return { copie_id: copieRef.id, statut: c.statut, fin: millis(c.fin), maintenant: Date.now() };
  });
}

// ── Enseignant : temps supplémentaire pour une seule copie ───────────────────
export const extendTdCopy = onCall(OPTIONS, async (req) => {
  await exigerEnseignant(req);
  const d = req.data || {};
  const copieId = texte(d.copie_id, 'copie_id');
  const minutes = entier(d.minutes, 'minutes', 1, 240);
  const ref = db().collection(COL.copies).doc(copieId);
  return db().runTransaction(async (tx) => {
    const cs = await tx.get(ref);
    if (!cs.exists) throw new HttpsError('not-found', 'Copie introuvable.');
    const c = cs.data() as Donnees;
    if (c.type !== 'td') throw new HttpsError('failed-precondition', 'Cette copie n\'est pas celle d\'un TD : prolongez la session.');
    if (!estActive(c)) throw new HttpsError('failed-precondition', 'La copie n\'est plus en cours.');
    // Au-delà de la tolérance, la copie est due : on ne la rouvre pas. En deçà (fin tout juste
    // passée), les minutes accordées comptent à partir de maintenant.
    if (expiree(c)) throw new HttpsError('failed-precondition', 'Le temps de cette copie est écoulé : elle va être rendue.');
    const fin = Math.max(millis(c.fin), Date.now()) + minutes * 60000;
    tx.update(ref, { fin: Timestamp.fromMillis(fin), updated_at: FieldValue.serverTimestamp() });
    tx.set(refNouvelEvenement(), donneesEvenement({
      session_id: c.session_id, copie_id: copieId, etudiant_id: c.etudiant_id, type: 'prolongation',
      detail: '+' + minutes + ' minutes, par l\'enseignant'
    }));
    return { fin };
  });
});

// ── Enseignant : remise à zéro d'une copie (commencée par erreur, par un tiers, avant une absence) ──
// Seulement tant qu'aucune fiche de correction n'existe : la copie, sa partie privée et l'accès au
// corrigé du poste qui la tenait sont supprimés ensemble, puis ses captures dans Storage. L'étudiant
// peut ensuite recommencer, avec un nouveau minuteur (startTdCopy crée une copie neuve).
export const resetTdCopy = onCall(OPTIONS, async (req) => {
  await exigerEnseignant(req);
  const copieId = texte((req.data || {}).copie_id, 'copie_id');
  const copieRef = db().collection(COL.copies).doc(copieId);
  const priveRef = db().collection(COL.prive).doc(copieId);
  const fiches = db().collection(COL.corrections).where('copie_id', '==', copieId).limit(1);
  await db().runTransaction(async (tx) => {
    const [cs, fs] = await Promise.all([tx.get(copieRef), tx.get(fiches)]);
    if (!cs.exists) throw new HttpsError('not-found', 'Copie introuvable.');
    const c = cs.data() as Donnees;
    if (c.type !== 'td') throw new HttpsError('failed-precondition', 'Seule une copie de TD peut être réinitialisée.');
    if (!fs.empty) throw new HttpsError('failed-precondition', MESSAGE_RAZ_CORRIGEE);
    tx.delete(copieRef);
    tx.delete(priveRef);
    if (c.uid && c.td_id) tx.delete(refAcces(c.uid, c.td_id));
    tx.set(refNouvelEvenement(), donneesEvenement({
      session_id: c.session_id, copie_id: copieId, etudiant_id: c.etudiant_id, type: 'reinitialisation',
      detail: 'copie réinitialisée par l\'enseignant (réponses et captures effacées)'
    }));
  });
  // Après la transaction : une copie corrigée entre-temps garde ses captures.
  let capturesEffacees = true;
  try {
    await seau().deleteFiles({ prefix: 'devoir_td/' + copieId + '/' });
  } catch (e) {
    capturesEffacees = false;
    console.warn('Captures de ' + copieId + ' non supprimées : ' + (e as Error).message);
  }
  return { ok: true, captures_effacees: capturesEffacees };
});

// ── Étudiant : dépôt d'une capture d'écran (bloc « capture ») ────────────────
// Le navigateur n'écrit jamais dans Storage (storage.rules le refuse) : l'image passe par cette
// fonction, qui vérifie la copie, le bloc, le type et la taille, puis l'enregistre sous
// devoir_td/<copie>/<attribution>_<bloc>.<ext> et met ce chemin dans les réponses de la copie.
const TYPES_CAPTURE: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
const TAILLE_MAX_CAPTURE = 4 * 1024 * 1024;
const MESSAGE_IMAGE = 'Image illisible ou type non accepté (JPEG, PNG ou WebP).';
const MESSAGE_LOURDE = 'Image trop lourde (4 Mo au plus).';
const MESSAGE_CAPTURE_TARDIVE = 'La copie n\'est plus en cours : la capture n\'a pas été enregistrée.';
const SIGNATURE_PNG = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);

// Les premiers octets doivent être ceux du type annoncé : un PDF renommé .png est refusé.
function signatureConforme(b: Buffer, type: string): boolean {
  if (type === 'image/jpeg') return b.length >= 3 && b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF;
  if (type === 'image/png') return b.length >= 8 && b.subarray(0, 8).equals(SIGNATURE_PNG);
  if (type === 'image/webp') return b.length >= 12 && b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP';
  return false;
}

function decoderCapture(typeMime: any, base64: any): { contenu: Buffer; type: string; ext: string } {
  const type = typeof typeMime === 'string' ? typeMime : '';
  const ext = Object.prototype.hasOwnProperty.call(TYPES_CAPTURE, type) ? TYPES_CAPTURE[type] : '';
  if (!ext || typeof base64 !== 'string') throw new HttpsError('invalid-argument', MESSAGE_IMAGE);
  // Longueur maximale du base64 de 4 Mo : une chaîne plus longue est refusée sans être décodée.
  if (base64.length > Math.ceil(TAILLE_MAX_CAPTURE / 3) * 4) throw new HttpsError('invalid-argument', MESSAGE_LOURDE);
  if (base64.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(base64)) throw new HttpsError('invalid-argument', MESSAGE_IMAGE);
  const contenu = Buffer.from(base64, 'base64');
  if (contenu.length > TAILLE_MAX_CAPTURE) throw new HttpsError('invalid-argument', MESSAGE_LOURDE);
  if (!signatureConforme(contenu, type)) throw new HttpsError('invalid-argument', MESSAGE_IMAGE);
  return { contenu, type, ext };
}

// Bloc de capture d'une partie encore modifiable de la copie (copie active, dans le temps).
function verifierBlocCapture(copie: Donnees, attributionId: string, blocId: string): void {
  const att = (copie.attributions || []).find((a: Donnees) => a.id === attributionId);
  if (!att) throw new HttpsError('not-found', 'Exercice introuvable dans cette copie.');
  if (att.statut !== 'active') throw new HttpsError('failed-precondition', MESSAGE_CAPTURE_TARDIVE);
  if (!(att.blocs || []).some((b: Donnees) => b.id === blocId && b.type === 'capture')) {
    throw new HttpsError('invalid-argument', 'Bloc de capture inconnu.');
  }
}

// Seau par défaut : celui de FIREBASE_CONFIG (production comme émulateur, où il vaut
// « <projet>.appspot.com » et où FIREBASE_STORAGE_EMULATOR_HOST redirige le SDK admin).
function seau() {
  try {
    return stockage().bucket();
  } catch (e) {
    throw new HttpsError('failed-precondition', 'Le dépôt des captures n\'est pas configuré : prévenez votre enseignant.');
  }
}

export const uploadCapture = onCall(OPTIONS, async (req) => {
  if (estReveil(req)) return REVEIL;
  const uid = uidDe(req);
  const d = req.data || {};
  const copieId = texte(d.copie_id, 'copie_id');
  const attributionId = texte(d.attribution_id, 'attribution_id');
  const blocId = texte(d.bloc_id, 'bloc_id', 100);

  // 1. Tout est vérifié avant d'écrire le moindre octet : copie de l'appelant, en cours, dans le
  //    temps ; partie et bloc de capture ; type, taille et contenu de l'image.
  const { copieRef, copie } = await db().runTransaction((tx) => lireCopieDe(tx, copieId, uid), { readOnly: true });
  if (expiree(copie)) {
    await constaterExpiration(copieRef, 'temps écoulé (constaté au dépôt d\'une capture)');
    throw new HttpsError('failed-precondition', MESSAGE_CAPTURE_TARDIVE);
  }
  if (!estActive(copie)) throw new HttpsError('failed-precondition', MESSAGE_CAPTURE_TARDIVE);
  verifierBlocCapture(copie, attributionId, blocId);
  const { contenu, type, ext } = decoderCapture(d.type_mime, d.base64);

  // 2. Le fichier : même chemin pour un nouveau dépôt du même type (il est écrasé).
  const chemin = 'devoir_td/' + copieId + '/' + attributionId + '_' + blocId + '.' + ext;
  const fichier = seau().file(chemin);
  await fichier.save(contenu, { resumable: false, contentType: type, metadata: { contentType: type, metadata: { uid } } });

  // 3. La copie, relue dans la transaction : elle a pu être rendue entre-temps.
  const issue = await db().runTransaction(async (tx) => {
    const lu = await lireCopieDe(tx, copieId, uid);
    const precedentes: Donnees = ((lu.copie.reponses || {})[attributionId] || {}).blocs || {};
    const precedent = typeof precedentes[blocId] === 'string' ? precedentes[blocId] as string : '';
    if (expiree(lu.copie)) {
      figer(tx, lu.copieRef, lu.copie, 'rendue_auto', 'timeout', 'temps écoulé (constaté au dépôt d\'une capture)');
      return { refus: new HttpsError('failed-precondition', MESSAGE_CAPTURE_TARDIVE), precedent };
    }
    try {
      if (!estActive(lu.copie)) throw new HttpsError('failed-precondition', MESSAGE_CAPTURE_TARDIVE);
      verifierBlocCapture(lu.copie, attributionId, blocId);
    } catch (e) {
      return { refus: e as HttpsError, precedent };
    }
    const majCopie: Donnees = {};
    const majPrive: Donnees = {};
    const blocs = Object.assign({}, precedentes, { [blocId]: chemin });
    const version = enregistrerVersion(lu.copie, lu.prive, attributionId, blocs, majCopie, majPrive);
    majCopie.statut = 'en_cours';
    majCopie.updated_at = FieldValue.serverTimestamp();
    tx.update(lu.copieRef, majCopie);
    ecrirePrive(tx, lu.priveRef, lu.priveExiste, Object.assign(majPrive, { updated_at: FieldValue.serverTimestamp() }), true);
    return { version, precedent };
  });

  if ('refus' in issue && issue.refus) {
    // Fichier écrit pour rien : supprimé, sauf s'il remplaçait une capture que la copie garde.
    if (issue.precedent !== chemin) await fichier.delete({ ignoreNotFound: true }).catch(() => null);
    throw issue.refus;
  }
  // Autre type qu'au dépôt précédent : l'ancien fichier n'est plus référencé.
  if (issue.precedent && issue.precedent !== chemin && issue.precedent.indexOf('devoir_td/' + copieId + '/') === 0) {
    await seau().file(issue.precedent).delete({ ignoreNotFound: true }).catch(() => null);
  }
  return { chemin, version: (issue as { version: number }).version };
});
