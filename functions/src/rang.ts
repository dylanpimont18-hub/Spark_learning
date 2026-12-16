// Rangs de l'entraînement (docs/rang/CAHIER-DES-CHARGES-RANGS.md, plan docs/rang/PLAN-IMPLEMENTATION-RANGS.md).
// Partie interne du serveur : interrupteur par classe, événements, cases de difficulté, rejeu de
// l'état d'un étudiant, import de l'historique et purges. Le moteur pur js/devoir/devoirRang.js
// (copié dans functions/vendor/) décide de tout ; ce fichier ne fait que lire et écrire Firestore.
//
// Règles fixées par le plan :
// - Interrupteur (D1) : devoir_config/rangs = { classes: { [classeId]: { actif, maj_a } }, pauses: { [classeId]: [{ debut, fin }] } },
//   écrit par le serveur seul. Classe éteinte : majRangCopie n'écrit rien, aucun document devoir_rang* créé.
// - Un événement par copie (id = celui de la copie) : une copie notée plusieurs fois (estimée,
//   re-sauvée, validée, dévalidée) garde un seul événement ; le b de sa case n'est mis à jour
//   qu'à la création de l'événement (Review Focus 1).
// - Aucune requête à index composite (C10) : égalité sur un seul champ, le reste filtré en mémoire
//   (pas de firestore.indexes.json dans le dépôt, et l'émulateur ne vérifie pas les index).
// - Les appelants (correction, suppressions) entourent chaque appel d'un try/catch : le jeu ne
//   casse jamais une note.
// Toutes ces collections sont réservées au serveur : firestore.rules n'en mentionne aucune, donc
// tout accès client est refusé par défaut.
import {
  db, COL, Donnees, HttpsError, Timestamp, FieldValue, STATUTS_RENDUS, etudiantsActifs, millis
} from './commun';
import { chargerExercices } from './tirage';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const Rang: any = require('../vendor/devoirRang.js');
// eslint-disable-next-line @typescript-eslint/no-var-requires
const Entrainement: any = require('../vendor/devoirEntrainement.js');

const TYPE_ENTRAINEMENT = 'entrainement';
const NOTE_SUR = 20;
const LOT_MAX = 400;

function refConfig() { return db().collection(COL.config).doc('rangs'); }
function idRang(classeId: string, etudiantId: string): string { return classeId + '_' + etudiantId; }
function refRang(classeId: string, etudiantId: string) { return db().collection(COL.rang).doc(idRang(classeId, etudiantId)); }
export function idCase(chapitre: string, niveau: number): string { return 'ch' + chapitre + '_' + niveau; }

function estObjet(v: any): boolean { return !!v && typeof v === 'object' && !Array.isArray(v); }
function arrondi1(x: number): number { return Math.round(x * 10) / 10; }

// Date en ms : Timestamp Firestore, Date ou nombre ; null si absente. Une valeur d'un autre type
// est une donnée corrompue : on lève plutôt que de rejouer sur des dates inventées.
function ms(v: any, quoi: string): number | null {
  if (v === null || v === undefined) return null;
  if (typeof v === 'number' && isFinite(v)) return v;
  if (v instanceof Date) return v.getTime();
  if (typeof v.toMillis === 'function') return v.toMillis();
  throw new Error(quoi + ' : date illisible');
}

// ── Interrupteur ─────────────────────────────────────────────────────────────
function actifDans(config: Donnees | null, classeId: string): boolean {
  const classes = config && config.classes;
  const c = estObjet(classes) ? classes[classeId] : null;
  return estObjet(c) && c.actif === true;
}

export async function rangsActifs(classeId: string): Promise<boolean> {
  const snap = await refConfig().get();
  return actifDans(snap.exists ? snap.data() as Donnees : null, classeId);
}

// ── Contexte d'une classe pour le rejeu ──────────────────────────────────────
// Saisons, pauses, taille et comptes hebdomadaires de la classe (raid). Lu une fois et partagé
// quand on rejoue toute une classe (import, fermeture de saison).
export interface ContexteClasse {
  saisons: Donnees[];
  pauses: { debut: number; fin: number | null }[];
  classe: { taille: number; comptes_semaine: Record<string, number>; reglages?: Donnees };
}

// Saison au format du moteur (dates en ms, réglages complétés par les réglages par défaut).
function saisonPourMoteur(id: string, s: Donnees): Donnees {
  if (!Array.isArray(s.periodes)) throw new Error('saison ' + id + ' : périodes illisibles');
  return {
    id, chapitre: s.chapitre, etat: s.etat,
    periodes: s.periodes.map((p: Donnees, i: number) => {
      const debut = ms(p && p.debut, 'saison ' + id + ', période ' + i);
      if (debut === null) throw new Error('saison ' + id + ', période ' + i + ' : début absent');
      return { debut, fin: ms(p.fin, 'saison ' + id + ', période ' + i) };
    }),
    reglages: Object.assign({}, Rang.REGLAGES_DEFAUT, estObjet(s.reglages) ? s.reglages : {}),
    ouverte_a: ms(s.ouverte_a, 'saison ' + id) || 0
  };
}

// Événement stocké → événement du moteur (rendue_a en ms).
function evenementPourMoteur(id: string, e: Donnees): Donnees {
  return {
    id, etudiant_id: e.etudiant_id, chapitre: e.chapitre, difficulte: e.difficulte, case_id: e.case_id,
    b_au_moment: e.b_au_moment, s: e.s, vide: e.vide === true, annule: e.annule === true,
    promo: estObjet(e.promo) ? e.promo : null, rendue_a: ms(e.rendue_a, 'événement ' + id) || 0
  };
}

async function evenementsClasse(classeId: string): Promise<Donnees[]> {
  const snap = await db().collection(COL.rangEvenements).where('classe_id', '==', classeId).get();
  return snap.docs.map((d) => evenementPourMoteur(d.id, d.data()));
}

export async function chargerContexteClasse(classeId: string, evenements?: Donnees[]): Promise<ContexteClasse> {
  const [cfg, saisonsSnap, classe, evts] = await Promise.all([
    refConfig().get(),
    db().collection(COL.rangSaisons).where('classe_id', '==', classeId).get(),
    db().collection(COL.classes).doc(classeId).get(),
    evenements ? Promise.resolve(evenements) : evenementsClasse(classeId)
  ]);
  const config = cfg.exists ? cfg.data() as Donnees : {};
  const brutes = estObjet(config.pauses) ? config.pauses[classeId] : null;
  const pauses = Array.isArray(brutes)
    ? brutes.filter(estObjet).map((p: Donnees, i: number) => ({ debut: ms(p.debut, 'pause ' + i) || 0, fin: ms(p.fin, 'pause ' + i) }))
    : [];
  const saisons = saisonsSnap.docs.map((d) => saisonPourMoteur(d.id, d.data()));
  const ouverte = saisons.find((s) => s.etat === 'ouverte');
  return {
    saisons, pauses,
    classe: {
      taille: classe.exists ? etudiantsActifs(classe.data() as Donnees).length : 0,
      // Tout l'historique de la classe (C10) : un badge Raid ancien ne disparaît pas au rejeu suivant.
      comptes_semaine: Rang.comptesSemaineClasse(evts),
      reglages: ouverte ? ouverte.reglages : undefined
    }
  };
}

// ── Rejeu d'un étudiant ──────────────────────────────────────────────────────
// Lecture des événements et de devoir_rang, puis écriture, dans une seule transaction (C21) :
// deux notes simultanées, ou un rejeu et marquer_vus, ne s'écrasent pas.
// o.marquer_vus : les gains déjà présents dans l'état stocké passent « vus ».
// o.objectif : nouvel objectif (index) ; absent : celui de l'état stocké est gardé.
export async function rejouerEtudiant(classeId: string, etudiantId: string,
  o: { contexte?: ContexteClasse; marquer_vus?: boolean; objectif?: number | null } = {}): Promise<Donnees> {
  const ctx = o.contexte || await chargerContexteClasse(classeId);
  const ref = refRang(classeId, etudiantId);
  const requete = db().collection(COL.rangEvenements).where('etudiant_id', '==', etudiantId);
  return db().runTransaction(async (tx) => {
    const [evtsSnap, docSnap] = await Promise.all([tx.get(requete), tx.get(ref)]);
    const avant = docSnap.exists ? docSnap.data() as Donnees : {};
    const evts = evtsSnap.docs.filter((d) => d.data().classe_id === classeId).map((d) => evenementPourMoteur(d.id, d.data()));

    const vus: Record<string, boolean> = {};
    (Array.isArray(avant.derniers_gains) ? avant.derniers_gains : []).forEach((g: Donnees) => {
      if (g && g.copie_id && (g.vu === true || o.marquer_vus === true)) vus[g.copie_id] = true;
    });
    const brut = o.objectif !== undefined ? o.objectif : avant.objectif;
    const objectif = typeof brut === 'number' ? brut : (estObjet(brut) && typeof brut.index === 'number' ? brut.index : null);

    const etat: Donnees = Rang.rejouer(evts, ctx.saisons, {
      objectif, pauses: ctx.pauses, vus, classe: ctx.classe, maintenant: Date.now()
    });

    // Promo lancée (C4) : gardée tant que le rejeu ne montre pas sa série jouée (promo gagnée ou
    // manquée par une copie de promo rendue après le lancement).
    let promoLancee: Donnees | null = estObjet(avant.promo_lancee) ? avant.promo_lancee : null;
    if (promoLancee) {
      const pl = promoLancee;
      const depuis = ms(pl.a, 'promo_lancee') || 0;
      const jouee = evts.some((e) => e.promo && e.promo.saison_id === pl.saison_id && e.promo.palier_vise === pl.palier_vise &&
        e.rendue_a >= depuis && (etat.effets_par_copie[e.id] || []).some((x: Donnees) => x.type === 'promo_gagnee' || x.type === 'promo_manquee'));
      if (jouee) promoLancee = null;
      else if (etat.saison && etat.saison.saison_id === pl.saison_id) etat.saison.promo_lancee = pl;
    }

    const sortie = Object.assign({ classe_id: classeId, etudiant_id: etudiantId }, etat, { promo_lancee: promoLancee });
    tx.set(ref, Object.assign({}, sortie, { maj_a: FieldValue.serverTimestamp() }));
    return sortie;
  });
}

// ── Événement d'une copie ────────────────────────────────────────────────────
// Longueur utile de la réponse : somme des longueurs des blocs, espaces retirés.
function longueurUtile(reponses: Donnees): number {
  let n = 0;
  Object.keys(estObjet(reponses) ? reponses : {}).forEach((k) => {
    const blocs = estObjet(reponses[k]) && estObjet(reponses[k].blocs) ? reponses[k].blocs : {};
    Object.keys(blocs).forEach((b) => { if (typeof blocs[b] === 'string') n += blocs[b].replace(/\s+/g, '').length; });
  });
  return n;
}

// Note retenue : finale si la copie est validée, sinon estimée ; null sans note.
function noteDe(correction: Donnees | undefined): { note: number; source: 'finale' | 'estimee' } | null {
  const c = correction || {};
  if (c.statut === 'validee' && typeof c.note_finale === 'number' && isFinite(c.note_finale)) return { note: c.note_finale, source: 'finale' };
  if (typeof c.note_estimee === 'number' && isFinite(c.note_estimee)) return { note: c.note_estimee, source: 'estimee' };
  return null;
}

function difficulteValide(d: any): number | null {
  return typeof d === 'number' && Number.isInteger(d) && d >= 1 && d <= 5 ? d : null;
}

interface OptionsEcriture {
  creationSeule?: boolean;                       // import : un événement déjà là n'est pas touché
  interrupteurVerifie?: boolean;                 // import : classe déjà vérifiée allumée
  sessions?: Map<string, Donnees | null>;        // import : séances déjà lues
  thetaDe?: (etudiantId: string, chapitre: string, avant: number) => number;  // import : θ avant `avant` (ms), suivi en mémoire
}
interface ResultatEcriture {
  statut: 'cree' | 'maj' | 'ignore';
  classeId?: string;
  etudiantId?: string;
  evenement?: Donnees;
}

async function lireSession(sessionId: string, o: OptionsEcriture): Promise<Donnees | null> {
  if (o.sessions && o.sessions.has(sessionId)) return o.sessions.get(sessionId) || null;
  const snap = await db().collection(COL.sessions).doc(sessionId).get();
  const s = snap.exists ? snap.data() as Donnees : null;
  if (o.sessions) o.sessions.set(sessionId, s);
  return s;
}

// Copie retenue pour le jeu : entraînement rendu et noté. null sinon.
function copieNotee(cs: FirebaseFirestore.DocumentSnapshot, ps: FirebaseFirestore.DocumentSnapshot):
  { copie: Donnees; prive: Donnees; note: { note: number; source: 'finale' | 'estimee' } } | null {
  if (!cs.exists) return null;
  const copie = cs.data() as Donnees;
  if (copie.type !== TYPE_ENTRAINEMENT || STATUTS_RENDUS.indexOf(copie.statut) === -1) return null;
  const prive = ps.exists ? ps.data() as Donnees : {};
  const note = noteDe(prive.correction);
  return note ? { copie, prive, note } : null;
}

// Crée ou met à jour l'événement d'une copie d'entraînement notée. Ne rejoue pas.
// Première lecture hors transaction : sortie rapide (évaluations, TD, classe éteinte) et recherche
// du chapitre. La copie, sa partie privée et l'événement sont relus DANS la transaction, qui
// recalcule la note : une note estimée en vol n'écrase pas un événement déjà validé (la transaction
// est rejouée sur la note à jour), et une copie supprimée entre-temps (deleteGrade) ne laisse
// aucun événement orphelin.
async function ecrireEvenement(copieId: string, o: OptionsEcriture = {}): Promise<ResultatEcriture> {
  const refCopie = db().collection(COL.copies).doc(copieId);
  const refPrive = db().collection(COL.prive).doc(copieId);
  const [cs0, ps0] = await db().getAll(refCopie, refPrive);
  const lue = copieNotee(cs0, ps0);
  if (!lue) return { statut: 'ignore' };
  const { copie, prive } = lue;
  const session = await lireSession(copie.session_id, o);
  if (!session || !session.classe_id) return { statut: 'ignore' };
  const classeId: string = session.classe_id;
  const etudiantId: string = copie.etudiant_id;
  if (!o.interrupteurVerifie && !(await rangsActifs(classeId))) return { statut: 'ignore' };

  const refEvt = db().collection(COL.rangEvenements).doc(copieId);

  // Exercice retenu (l'exercice écarté par l'anti-triche ne compte pas) ; chapitre et difficulté
  // lus dans la banque, à défaut dans la liste de la séance, puis dans la promo (C9).
  const privees: Donnees = estObjet(prive.attributions) ? prive.attributions : {};
  const retenu = Entrainement.exerciceDeCopie(copie.attributions, privees);
  const exerciceId: string | null = retenu && retenu.exercice_id ? retenu.exercice_id : null;
  const banque = exerciceId ? (await chargerExercices([exerciceId]))[0] || null : null;
  const deSession = exerciceId ? ((session.exercices || []) as Donnees[]).find((x) => x && x.id === exerciceId) || null : null;
  const attPrivee = retenu && retenu.attribution_id ? privees[retenu.attribution_id] || {} : {};
  const chapitreBrut = (banque && banque.chapitre) || (deSession && deSession.chapitre) || attPrivee.chapitre || null;
  if (!chapitreBrut) throw new Error('chapitre introuvable pour la copie ' + copieId);
  const chapitre = String(chapitreBrut);
  const difficulte = difficulteValide(banque && banque.difficulte) || difficulteValide(deSession && deSession.difficulte) ||
    difficulteValide(estObjet(copie.promo) ? copie.promo.niveau : null) || 1;
  const caseId = idCase(chapitre, difficulte);
  const refCase = db().collection(COL.rangCases).doc(caseId);

  const fait = await db().runTransaction(async (tx) => {
    const [cs, ps, evtSnap] = await tx.getAll(refCopie, refPrive, refEvt);
    const aJour = copieNotee(cs, ps);
    if (!aJour) return { statut: 'ignore' as const, b: null, s: 0, vide: false, promo: null, rendue: 0 };
    const note = aJour.note;
    const s = Math.min(1, Math.max(0, note.note / NOTE_SUR));
    const vide: boolean = Rang.estVide(s, longueurUtile(aJour.copie.reponses));
    const promo = estObjet(aJour.copie.promo) ? aJour.copie.promo : null;
    const rendueA = Timestamp.fromMillis(millis(aJour.copie.rendue_a) || Date.now());
    const base = { s, vide, promo, rendue: rendueA.toMillis() };
    if (evtSnap.exists) {
      if (o.creationSeule) return Object.assign({ statut: 'ignore' as const, b: null }, base);
      // Copie notée de nouveau : seule la note change ; b_au_moment et la case restent ceux de la création.
      tx.update(refEvt, { s, source: note.source, vide, promo, maj_a: FieldValue.serverTimestamp() });
      return Object.assign({ statut: 'maj' as const, b: (evtSnap.data() as Donnees).b_au_moment }, base);
    }
    const [casSnap, rangSnap] = await Promise.all([tx.get(refCase), o.thetaDe ? Promise.resolve(null) : tx.get(refRang(classeId, etudiantId))]);
    let b = Rang.bInitial(difficulte);
    let n = 0;
    if (casSnap.exists) {
      const cas = casSnap.data() as Donnees;
      if (typeof cas.b !== 'number' || !isFinite(cas.b)) throw new Error('case ' + caseId + ' : b illisible');
      b = cas.b;
      n = typeof cas.n === 'number' && cas.n >= 0 ? cas.n : 0;
    }
    tx.set(refEvt, {
      classe_id: classeId, etudiant_id: etudiantId, session_id: copie.session_id, copie_id: copieId,
      exercice_id: exerciceId, chapitre, difficulte, case_id: caseId,
      b_au_moment: b, s, source: note.source, vide, promo, annule: false,
      rendue_a: rendueA, cree_a: FieldValue.serverTimestamp(), maj_a: FieldValue.serverTimestamp()
    });
    // Copie vide : ni θ ni b (CdC §3.1).
    if (!vide) {
      let theta = Rang.THETA_DEPART;
      if (o.thetaDe) theta = o.thetaDe(etudiantId, chapitre, rendueA.toMillis());
      else if (rangSnap && rangSnap.exists) {
        const t = (rangSnap.data() as Donnees).theta;
        const tCh = estObjet(t) && estObjet(t.chapitres) ? t.chapitres['ch' + chapitre] : null;
        if (estObjet(tCh) && typeof tCh.t === 'number') theta = tCh.t;
        else if (estObjet(t) && typeof t.global === 'number') theta = t.global;
      }
      const attendu = Rang.attendu(theta, b);
      tx.set(refCase, {
        chapitre, niveau: difficulte, b: arrondi1(b - Rang.kCase(n) * (s - attendu)), n: n + 1, maj_a: FieldValue.serverTimestamp()
      });
    }
    return Object.assign({ statut: 'cree' as const, b }, base);
  });
  if (fait.statut === 'ignore') return { statut: fait.statut, classeId, etudiantId };
  return {
    statut: fait.statut, classeId, etudiantId,
    evenement: { id: copieId, etudiant_id: etudiantId, chapitre, difficulte, case_id: caseId, b_au_moment: fait.b, s: fait.s, vide: fait.vide, promo: fait.promo, annule: false, rendue_a: fait.rendue }
  };
}

// Appelée après chaque note posée (note estimée, validation). Ne lève jamais : une panne du jeu
// ne doit pas faire échouer la correction (Review Focus 2).
export async function majRangCopie(copieId: string): Promise<void> {
  try {
    const r = await ecrireEvenement(copieId);
    if (r.statut !== 'ignore' && r.classeId && r.etudiantId) await rejouerEtudiant(r.classeId, r.etudiantId);
  } catch (e) {
    console.warn('rang : copie ' + copieId + ' non prise en compte : ' + (e as Error).message);
  }
}

// Étudiants à rejouer après une suppression de plusieurs copies : classeId → étudiants.
export type RejeuxDifferes = Map<string, Set<string>>;

// Copie supprimée (note effacée) : son événement part. o.rejouer = false quand l'étudiant ou la
// classe entière est supprimé ensuite (rien à rejouer). o.differes : suppression en série (devoir
// entier, réinitialisation d'une classe) ; l'étudiant est noté pour un seul rejeu à la fin
// (rejouerDifferes) au lieu d'un rejeu par copie. Le b de la case garde ses passages.
export async function retirerRangCopie(copieId: string, o: { rejouer: boolean; differes?: RejeuxDifferes }): Promise<void> {
  const ref = db().collection(COL.rangEvenements).doc(copieId);
  const snap = await ref.get();
  if (!snap.exists) return;
  const e = snap.data() as Donnees;
  await ref.delete();
  if (!o.rejouer || !e.classe_id || !e.etudiant_id) return;
  if (o.differes) {
    if (!o.differes.has(e.classe_id)) o.differes.set(e.classe_id, new Set());
    (o.differes.get(e.classe_id) as Set<string>).add(e.etudiant_id);
    return;
  }
  await rejouerSiUtile(e.classe_id, e.etudiant_id);
}

// Classe éteinte depuis : on ne crée rien, mais un état déjà écrit ne doit pas garder une note effacée.
async function rejouerSiUtile(classeId: string, etudiantId: string, contexte?: ContexteClasse): Promise<void> {
  if ((await rangsActifs(classeId)) || (await refRang(classeId, etudiantId).get()).exists) {
    await rejouerEtudiant(classeId, etudiantId, { contexte });
  }
}

// Rejeux notés par retirerRangCopie : un par étudiant, lecture de la classe partagée. Chaque
// étudiant à part : une panne n'empêche pas les autres.
export async function rejouerDifferes(differes: RejeuxDifferes): Promise<void> {
  for (const [classeId, etudiants] of differes) {
    let ctx: ContexteClasse | undefined;
    try { ctx = await chargerContexteClasse(classeId); } catch (e) { console.warn('rang : classe ' + classeId + ' : ' + (e as Error).message); continue; }
    for (const etudiantId of etudiants) {
      try { await rejouerSiUtile(classeId, etudiantId, ctx); } catch (e) { console.warn('rang : ' + etudiantId + ' : ' + (e as Error).message); }
    }
  }
}

// ── Purges ───────────────────────────────────────────────────────────────────
async function supprimerRefs(refs: FirebaseFirestore.DocumentReference[]): Promise<void> {
  for (let i = 0; i < refs.length; i += LOT_MAX) {
    const lot = db().batch();
    refs.slice(i, i + LOT_MAX).forEach((r) => lot.delete(r));
    await lot.commit();
  }
}

// Étudiant supprimé : son état et ses événements dans cette classe. Les cases (anonymes) restent.
export async function purgerRangEtudiant(classeId: string, etudiantId: string): Promise<void> {
  const evts = await db().collection(COL.rangEvenements).where('etudiant_id', '==', etudiantId).get();
  await supprimerRefs(evts.docs.filter((d) => d.data().classe_id === classeId).map((d) => d.ref).concat([refRang(classeId, etudiantId)]));
}

// Classe supprimée : états, événements, saisons et son entrée dans devoir_config/rangs.
export async function purgerRangClasse(classeId: string): Promise<void> {
  const [etats, evts, saisons] = await Promise.all([COL.rang, COL.rangEvenements, COL.rangSaisons]
    .map((col) => db().collection(col).where('classe_id', '==', classeId).get()));
  await supprimerRefs(etats.docs.concat(evts.docs, saisons.docs).map((d) => d.ref));
  await db().runTransaction(async (tx) => {
    const snap = await tx.get(refConfig());
    if (!snap.exists) return;
    const cfg = snap.data() as Donnees;
    const maj: Donnees = {};
    ['classes', 'pauses'].forEach((champ) => {
      if (estObjet(cfg[champ]) && classeId in cfg[champ]) {
        const copie = Object.assign({}, cfg[champ]);
        delete copie[classeId];
        maj[champ] = copie;
      }
    });
    if (Object.keys(maj).length) tx.update(refConfig(), maj);
  });
}

// ── Import de l'historique (D3) ─────────────────────────────────────────────
// Crée les événements des copies d'entraînement déjà notées de la classe, une à une dans l'ordre
// de rendue_a (le b des cases dépend de l'ordre), puis rejoue la classe. θ de chaque étudiant
// suivi en mémoire par le moteur, pour calibrer les cases comme en direct. Un second import est
// sans effet : l'id de l'événement est celui de la copie (C34). Aucun PS : les copies importées
// sont antérieures aux saisons (D2).
export async function importerHistorique(classeId: string): Promise<{ crees: number }> {
  if (!(await rangsActifs(classeId))) throw new HttpsError('failed-precondition', 'Allumez d\'abord les rangs de cette classe.');
  const sessions = (await db().collection(COL.sessions).where('classe_id', '==', classeId).get()).docs
    .filter((d) => (d.data() as Donnees).type === TYPE_ENTRAINEMENT);
  const cache = new Map<string, Donnees | null>(sessions.map((d) => [d.id, d.data() as Donnees]));
  const copies: { id: string; a: number }[] = [];
  for (const s of sessions) {
    (await db().collection(COL.copies).where('session_id', '==', s.id).get()).docs.forEach((d) => {
      const c = d.data() as Donnees;
      if (c.type === TYPE_ENTRAINEMENT && STATUTS_RENDUS.indexOf(c.statut) !== -1) copies.push({ id: d.id, a: millis(c.rendue_a) });
    });
  }
  copies.sort((x, y) => x.a - y.a || (x.id < y.id ? -1 : x.id > y.id ? 1 : 0));

  // θ de calibrage d'une copie importée : rejeu des seuls événements importés de l'étudiant rendus
  // strictement avant elle (jamais un événement plus récent, ni une note posée en direct depuis l'allumage).
  const parEtudiant = new Map<string, Donnees[]>();
  const thetaDe = (etudiantId: string, chapitre: string, avant: number): number => {
    const t = Rang.rejouer((parEtudiant.get(etudiantId) || []).filter((e) => e.rendue_a < avant), [], {}).theta;
    const ch = t.chapitres['ch' + chapitre];
    return ch ? ch.t : t.global;
  };
  let crees = 0;
  for (const { id } of copies) {
    const r = await ecrireEvenement(id, { creationSeule: true, interrupteurVerifie: true, sessions: cache, thetaDe });
    if (r.statut !== 'cree' || !r.evenement || !r.etudiantId) continue;
    crees++;
    if (!parEtudiant.has(r.etudiantId)) parEtudiant.set(r.etudiantId, []);
    (parEtudiant.get(r.etudiantId) as Donnees[]).push(r.evenement);
  }
  await rejouerClasse(classeId);
  return { crees };
}

// Rejoue tous les étudiants de la classe qui ont des événements ou un état (lecture de la classe partagée).
export async function rejouerClasse(classeId: string): Promise<number> {
  const evts = await evenementsClasse(classeId);
  const ctx = await chargerContexteClasse(classeId, evts);
  const etats = await db().collection(COL.rang).where('classe_id', '==', classeId).get();
  const ids = new Set<string>(evts.map((e) => e.etudiant_id).concat(etats.docs.map((d) => (d.data() as Donnees).etudiant_id)));
  for (const etudiantId of ids) if (etudiantId) await rejouerEtudiant(classeId, etudiantId, { contexte: ctx });
  return ids.size;
}
