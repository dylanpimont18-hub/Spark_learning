// Rubrique TD (docs/superpowers/specs/2026-11-29-devoirs-td-design.md) : l'étudiant entre avec le
// code fixe de sa classe (BTS1, BTS2…), choisit son nom, voit les TD ouverts de sa classe et
// démarre lui-même son minuteur en cliquant sur « Commencer ». Pas de tirage : chaque partie du
// TD devient une attribution (moteur pur js/devoir/devoirTd.js, copié dans functions/vendor/).
// Pas d'anti-triche : antitriche.ts ignore les copies de type « td ».
import { onCall } from 'firebase-functions/v2/https';
import {
  db, COL, DEFAUTS, GRACE_MS, OPTIONS, Donnees, HttpsError, Timestamp, FieldValue, uidDe, exigerEnseignant,
  texte, entier, millis, estActive, refNouvelEvenement, donneesEvenement
} from './commun';
import { idCopie, figer, normaliserCode, clesTentatives, verifierTentatives, noterEchec } from './session';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const DevoirTd: any = require('../vendor/devoirTd.js');

const MESSAGE_CODE_TD = 'Code de classe inconnu.';
const MESSAGE_AMBIGU = 'Code de classe ambigu : prévenez votre enseignant.';
const MESSAGE_FERME = 'Ce TD n\'est pas ouvert. Voyez avec votre enseignant.';
const MESSAGE_NOM = 'Nom introuvable dans la liste de la classe.';
const MESSAGE_AUTRE_POSTE = 'Ce TD est déjà commencé sur un autre poste. Si c\'est bien le vôtre, demandez à votre enseignant de libérer votre nom.';

type EtatTd = 'a_faire' | 'en_cours' | 'rendu' | 'corrige';

function etudiantsActifs(classe: Donnees): Donnees[] {
  return (classe.etudiants || []).filter((s: Donnees) => s.actif !== false);
}

// État vu par l'étudiant : le retour publié (champ « retour ») prime sur le statut de la copie.
function etatCopie(c: Donnees | null): EtatTd {
  if (!c) return 'a_faire';
  if (c.retour) return 'corrige';
  return estActive(c) ? 'en_cours' : 'rendu';
}

// Copie dont le temps est écoulé (poste éteint, onglet fermé) : rendue au moment où on la regarde.
async function constaterExpiration(ref: FirebaseFirestore.DocumentReference): Promise<Donnees> {
  return db().runTransaction(async (tx) => {
    const frais = (await tx.get(ref)).data() as Donnees;
    if (estActive(frais) && Date.now() > millis(frais.fin) + GRACE_MS) {
      return Object.assign({}, frais, figer(tx, ref, frais, 'rendue_auto', 'timeout', 'temps écoulé (constaté à l\'ouverture de l\'espace TD)'));
    }
    return frais;
  });
}

// ── Étudiant : entrée dans l'espace TD de sa classe ──────────────────────────
// Sans etudiant_id : liste des noms de la classe. Avec : TD ouverts de la classe et état de la
// copie de cet étudiant. Rien d'autre ne sort : ni réponse, ni note, ni copie d'un autre.
export const joinTdSpace = onCall(OPTIONS, async (req) => {
  const uid = uidDe(req);
  const d = req.data || {};
  const code = normaliserCode(d.code);
  const cles = clesTentatives(req, uid);
  await verifierTentatives(cles);

  const trouvees = code.length >= 2 ? await db().collection(COL.classes).where('code_td', '==', code).limit(2).get() : null;
  if (!trouvees || trouvees.empty) {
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

  const ouvertes = await db().collection(COL.sessions).where('classe_id', '==', classeDoc.id).where('statut', '==', 'ouverte').get();
  const sessions = ouvertes.docs.filter((doc) => doc.data().type === 'td');
  const copies = sessions.length ? await db().getAll(...sessions.map((s) => db().collection(COL.copies).doc(idCopie(s.id, etudiantId)))) : [];
  const tds: Donnees[] = [];
  for (let i = 0; i < sessions.length; i++) {
    const s = sessions[i].data();
    let c: Donnees | null = copies[i].exists ? copies[i].data() as Donnees : null;
    if (c && estActive(c) && Date.now() > millis(c.fin) + GRACE_MS) c = await constaterExpiration(copies[i].ref);
    const etat = etatCopie(c);
    const ligne: Donnees = { session_id: sessions[i].id, titre: s.titre, duree_minutes: s.duree_minutes, etat, sur_ce_poste: !!c && c.uid === uid };
    if (c) ligne.copie_id = copies[i].id;
    if (c && etat === 'en_cours') ligne.fin = millis(c.fin);
    tds.push(ligne);
  }
  tds.sort((a, b) => String(a.titre).localeCompare(String(b.titre), 'fr', { numeric: true }));
  return { etape: 'tds', classe_nom: classe.nom || '', etudiant: { id: etudiant.id, nom: etudiant.nom }, tds, maintenant: Date.now() };
});

// ── Étudiant : clic sur « Commencer » ────────────────────────────────────────
// Crée la copie (une par session et par étudiant) et démarre SON minuteur : fin = clic + durée.
// Rappel sur une copie déjà commencée (onglet rouvert, reprise après libération du nom) : la copie
// existante est renvoyée telle quelle, sans redémarrer le minuteur.
export const startTdCopy = onCall(OPTIONS, async (req) => {
  const uid = uidDe(req);
  const d = req.data || {};
  const sessionId = texte(d.session_id, 'session_id');
  const etudiantId = texte(d.etudiant_id, 'etudiant_id');
  const sessionRef = db().collection(COL.sessions).doc(sessionId);
  const ss = await sessionRef.get();
  if (!ss.exists || (ss.data() as Donnees).type !== 'td') throw new HttpsError('not-found', 'TD introuvable.');
  const session = ss.data() as Donnees;
  if (session.statut !== 'ouverte') throw new HttpsError('failed-precondition', MESSAGE_FERME);
  // Liste de la classe à jour (un TD reste ouvert longtemps) ; à défaut, celle de la session.
  const classe = await db().collection(COL.classes).doc(session.classe_id).get();
  const etudiants: Donnees[] = classe.exists ? etudiantsActifs(classe.data() as Donnees) : (session.etudiants || []);
  const etudiant = etudiants.find((s) => s.id === etudiantId);
  if (!etudiant) throw new HttpsError('not-found', MESSAGE_NOM);

  const copieId = idCopie(sessionId, etudiantId);
  const copieRef = db().collection(COL.copies).doc(copieId);
  const priveRef = db().collection(COL.prive).doc(copieId);
  const tdId: string = (session.td || {}).id;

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
    const fraiche = fs.data() as Donnees;
    if (fraiche.statut !== 'ouverte') throw new HttpsError('failed-precondition', MESSAGE_FERME);

    if (cs.exists) {
      const c = cs.data() as Donnees;
      if (c.uid && c.uid !== uid) throw new HttpsError('already-exists', MESSAGE_AUTRE_POSTE);
      if (!c.uid) {
        // Nom libéré par l'enseignant (poste planté) : la copie est reprise telle quelle.
        tx.update(copieRef, { uid, updated_at: FieldValue.serverTimestamp() });
        tx.set(refNouvelEvenement(), donneesEvenement({
          session_id: sessionId, copie_id: copieId, etudiant_id: etudiantId, type: 'reconnect', detail: 'reprise après libération du nom'
        }));
      }
      return { copie_id: copieId, statut: c.statut, fin: millis(c.fin), maintenant: Date.now() };
    }
    if (!sujet) throw new HttpsError('aborted', 'Réessayez.');   // copie supprimée entre-temps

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
    const fin = millis(c.fin) + minutes * 60000;
    tx.update(ref, { fin: Timestamp.fromMillis(fin), updated_at: FieldValue.serverTimestamp() });
    tx.set(refNouvelEvenement(), donneesEvenement({
      session_id: c.session_id, copie_id: copieId, etudiant_id: c.etudiant_id, type: 'prolongation',
      detail: '+' + minutes + ' minutes, par l\'enseignant'
    }));
    return { fin };
  });
});
