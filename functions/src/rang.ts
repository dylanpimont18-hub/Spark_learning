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
import { onCall } from 'firebase-functions/v2/https';
import {
  db, COL, OPTIONS, OPTIONS_LONGUES, Donnees, HttpsError, Timestamp, FieldValue, STATUTS_RENDUS, etudiantsActifs, millis, uidDe, exigerEnseignant,
  texte, entier, estReveil, REVEIL
} from './commun';
import { chargerExercices } from './tirage';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const Rang: any = require('../vendor/devoirRang.js');
// eslint-disable-next-line @typescript-eslint/no-var-requires
const Entrainement: any = require('../vendor/devoirEntrainement.js');
// eslint-disable-next-line @typescript-eslint/no-var-requires
const Moteur: any = require('../vendor/devoirEngine.js');

const TYPE_ENTRAINEMENT = 'entrainement';
const NOTE_SUR = 20;
const LOT_MAX = 400;

function refConfig() { return db().collection(COL.config).doc('rangs'); }
function idRang(classeId: string, etudiantId: string): string { return classeId + '_' + etudiantId; }
export function refRang(classeId: string, etudiantId: string) { return db().collection(COL.rang).doc(idRang(classeId, etudiantId)); }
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

// Interrupteur, date du dernier allumage et date du PREMIER allumage (ms ; null si la classe est
// éteinte). Le premier allumage, écrit une seule fois, est la période de référence des indicateurs
// du CdC §10 (onglet « Rangs ») : éteindre puis rallumer ne la déplace pas.
async function interrupteurDe(classeId: string): Promise<{ actif: boolean; allume_a: number | null; premier_allumage: number | null }> {
  const snap = await refConfig().get();
  const config = snap.exists ? snap.data() as Donnees : null;
  const actif = actifDans(config, classeId);
  if (!actif) return { actif, allume_a: null, premier_allumage: null };
  const c = (config as Donnees).classes[classeId];
  return { actif, allume_a: ms(c.maj_a, 'interrupteur'), premier_allumage: ms(c.premier_allumage, 'premier allumage') };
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
export function longueurUtile(reponses: Donnees): number {
  let n = 0;
  Object.keys(estObjet(reponses) ? reponses : {}).forEach((k) => {
    const blocs = estObjet(reponses[k]) && estObjet(reponses[k].blocs) ? reponses[k].blocs : {};
    Object.keys(blocs).forEach((b) => { if (typeof blocs[b] === 'string') n += blocs[b].replace(/\s+/g, '').length; });
  });
  return n;
}

// Note retenue : finale si la copie est validée, sinon estimée ; null sans note.
// erreurIa : une fiche de la copie est en « erreur IA ». Sa note estimée (0 faute de proposition)
// n'est pas une note : la copie attend la correction de l'enseignant (décision Q3, 2026-12-16).
export function noteDe(correction: Donnees | undefined, erreurIa = false): { note: number; source: 'finale' | 'estimee' } | null {
  const c = correction || {};
  if (c.statut === 'validee' && typeof c.note_finale === 'number' && isFinite(c.note_finale)) return { note: c.note_finale, source: 'finale' };
  if (erreurIa) return null;
  if (typeof c.note_estimee === 'number' && isFinite(c.note_estimee)) return { note: c.note_estimee, source: 'estimee' };
  return null;
}

// Fiches de correction d'une copie en « erreur IA » (lues dans la transaction si tx est donné).
export async function ficheEnErreurIa(copieId: string, tx?: FirebaseFirestore.Transaction): Promise<boolean> {
  const q = db().collection(COL.corrections).where('copie_id', '==', copieId);
  const snap = tx ? await tx.get(q) : await q.get();
  return snap.docs.some((d) => (d.data() as Donnees).statut === 'erreur_ia');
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
function copieNotee(cs: FirebaseFirestore.DocumentSnapshot, ps: FirebaseFirestore.DocumentSnapshot, erreurIa: boolean):
  { copie: Donnees; prive: Donnees; note: { note: number; source: 'finale' | 'estimee' } } | null {
  if (!cs.exists) return null;
  const copie = cs.data() as Donnees;
  if (copie.type !== TYPE_ENTRAINEMENT || STATUTS_RENDUS.indexOf(copie.statut) === -1) return null;
  const prive = ps.exists ? ps.data() as Donnees : {};
  const note = noteDe(prive.correction, erreurIa);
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
  const lue = copieNotee(cs0, ps0, false);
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
    const aJour = copieNotee(cs, ps, await ficheEnErreurIa(copieId, tx));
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

// ── Fonctions appelables (Task 5) ────────────────────────────────────────────
const MESSAGE_RANGS_FERMES = 'Les rangs ne sont pas encore ouverts pour votre classe.';
const MESSAGE_SEANCE = 'Entraînement introuvable.';
const MESSAGE_NOM = 'Nom introuvable dans la liste de la classe.';

// Valeur Firestore → JSON pour l'enseignant : Timestamp en ms, récursif.
function enMs(v: any): any {
  if (v === null || v === undefined || typeof v !== 'object') return v;
  if (typeof v.toMillis === 'function') return v.toMillis();
  if (Array.isArray(v)) return v.map(enMs);
  const o: Donnees = {};
  Object.keys(v).forEach((k) => { o[k] = enMs(v[k]); });
  return o;
}

// Copies d'entraînement rendues de l'étudiant dans cette classe qui n'ont encore ni note estimée ni finale.
async function compterEnAttente(classeId: string, etudiantId: string): Promise<number> {
  const sessions = (await db().collection(COL.sessions).where('classe_id', '==', classeId).get()).docs
    .filter((d) => (d.data() as Donnees).type === TYPE_ENTRAINEMENT);
  let n = 0;
  for (const s of sessions) {
    const copies = (await db().collection(COL.copies).where('session_id', '==', s.id).where('etudiant_id', '==', etudiantId).get()).docs
      .filter((d) => STATUTS_RENDUS.indexOf((d.data() as Donnees).statut) !== -1);
    if (!copies.length) continue;
    const prives = await db().getAll(...copies.map((c) => db().collection(COL.prive).doc(c.id)));
    prives.forEach((p) => { if (!noteDe(p.exists ? (p.data() as Donnees).correction : undefined)) n++; });
  }
  return n;
}

// Vue publique de l'état d'un étudiant (jamais θ ni b). Le raid de la semaine est recalculé sur les
// événements de la classe (C25), pas lu dans l'état stocké. Classe éteinte : null, rien n'est écrit.
// o.actifVerifie : l'appelant vient de vérifier l'interrupteur (pas de seconde lecture).
export async function vueRang(classeId: string, etudiantId: string,
  o: { marquer_vus?: boolean; objectif?: number | null; contexte?: ContexteClasse; actifVerifie?: boolean } = {}): Promise<Donnees | null> {
  if (!o.actifVerifie && !(await rangsActifs(classeId))) return null;
  const ctx = o.contexte || await chargerContexteClasse(classeId);
  const snap = await refRang(classeId, etudiantId).get();
  let etat: Donnees;
  if (!snap.exists || o.marquer_vus === true || o.objectif !== undefined) {
    etat = await rejouerEtudiant(classeId, etudiantId, { contexte: ctx, marquer_vus: o.marquer_vus, objectif: o.objectif });
  } else etat = snap.data() as Donnees;
  const en_attente = await compterEnAttente(classeId, etudiantId);
  return Rang.vuePublique(Object.assign({}, etat, { classe: ctx.classe, en_attente }));
}

// Vue légère (suivi du gain après le rendu, I2) : l'état stocké seul, sans relire la classe
// (saisons, événements, séances, copies) ni recompter les copies en attente. Même liste blanche
// (vuePublique) que la vue complète ; le raid est celui du dernier rejeu, en_attente vaut 0.
// Sans état stocké : null (l'appelant prend la vue complète, qui le crée).
async function vueRangLegere(classeId: string, etudiantId: string): Promise<Donnees | null> {
  const snap = await refRang(classeId, etudiantId).get();
  if (!snap.exists) return null;
  const etat = snap.data() as Donnees;
  return Rang.vuePublique(Object.assign({}, etat, { en_attente: 0 }));
}

// Même contrôle d'accès que getTrainingCorrection (C35) : séance d'entraînement + étudiant actif de la classe.
async function accesEntrainement(d: Donnees): Promise<{ sessionId: string; etudiantId: string; classeId: string }> {
  const sessionId = texte(d.session_id, 'session_id');
  const etudiantId = texte(d.etudiant_id, 'etudiant_id');
  const ss = await db().collection(COL.sessions).doc(sessionId).get();
  if (!ss.exists || (ss.data() as Donnees).type !== TYPE_ENTRAINEMENT) throw new HttpsError('not-found', MESSAGE_SEANCE);
  const session = ss.data() as Donnees;
  const classe = await db().collection(COL.classes).doc(session.classe_id).get();
  const etudiants: Donnees[] = classe.exists ? etudiantsActifs(classe.data() as Donnees) : (session.etudiants || []);
  if (!etudiants.some((e) => e.id === etudiantId)) throw new HttpsError('not-found', MESSAGE_NOM);
  return { sessionId, etudiantId, classeId: session.classe_id };
}

export async function exigerRangsActifs(classeId: string): Promise<void> {
  if (!(await rangsActifs(classeId))) throw new HttpsError('failed-precondition', MESSAGE_RANGS_FERMES);
}

export const getMyRank = onCall(OPTIONS, async (req) => {
  if (estReveil(req)) return REVEIL;
  uidDe(req);
  const d = req.data || {};
  const { etudiantId, classeId } = await accesEntrainement(d);
  await exigerRangsActifs(classeId);
  // Mode léger (suivi du gain toutes les 10 s, js/devoir/devoirEleveRang.js) : état stocké seul.
  // marquer_vus écrit : toujours la vue complète.
  const legere = d.leger === true && d.marquer_vus !== true ? await vueRangLegere(classeId, etudiantId) : null;
  const vue = legere || await vueRang(classeId, etudiantId, { marquer_vus: d.marquer_vus === true, actifVerifie: true });
  if (!vue) throw new HttpsError('failed-precondition', MESSAGE_RANGS_FERMES);
  return { rang: vue, maintenant: Date.now() };
});

export const setRankGoal = onCall(OPTIONS, async (req) => {
  if (estReveil(req)) return REVEIL;
  uidDe(req);
  const d = req.data || {};
  const { etudiantId, classeId } = await accesEntrainement(d);
  await exigerRangsActifs(classeId);
  const index = entier(d.index, 'index', 1, Rang.INDEX_MAITRE);
  // Tous les refus avant la moindre écriture : un appel refusé n'écrit rien.
  const ctx = await chargerContexteClasse(classeId);
  if (!ctx.saisons.some((x) => x.etat === 'ouverte')) throw new HttpsError('failed-precondition', 'Pas de saison en cours');
  const stocke = await refRang(classeId, etudiantId).get();
  const saisonStockee = stocke.exists ? (stocke.data() as Donnees).saison : null;
  const rangActuel: number = estObjet(saisonStockee) && typeof saisonStockee.index === 'number' ? saisonStockee.index : 0;
  if (index <= rangActuel) throw new HttpsError('invalid-argument', 'Choisissez un rang au-dessus du vôtre.');
  const vue = await vueRang(classeId, etudiantId, { objectif: index, contexte: ctx, actifVerifie: true });
  return { rang: vue, maintenant: Date.now() };
});

// ── Saisons (enseignant) ─────────────────────────────────────────────────────
const BORNES_REGLAGES: Record<string, { min: number; max: number; entier: boolean }> = {
  exercices_attendus: { min: 3, max: 60, entier: true },
  plafond_jour: { min: 1, max: 20, entier: true },
  attente_apres_promo: { min: 0, max: 10, entier: true },
  coef_gain: { min: 0.5, max: 2, entier: false },
  raid_par_etudiant: { min: 1, max: 10, entier: true }
};

function reglagesValides(brut: any): Donnees {
  if (!estObjet(brut)) throw new HttpsError('invalid-argument', 'Paramètre « reglages » invalide.');
  const sortie: Donnees = {};
  Object.keys(brut).forEach((k) => {
    const b = BORNES_REGLAGES[k];
    const v = brut[k];
    if (!b) throw new HttpsError('invalid-argument', 'Réglage inconnu : ' + k + '.');
    if (typeof v !== 'number' || !isFinite(v) || v < b.min || v > b.max || (b.entier && !Number.isInteger(v))) {
      throw new HttpsError('invalid-argument', 'Réglage « ' + k + ' » : valeur entre ' + b.min + ' et ' + b.max + ' attendue.');
    }
    sortie[k] = v;
  });
  return sortie;
}

async function exigerClasse(classeId: string): Promise<Donnees> {
  const c = await db().collection(COL.classes).doc(classeId).get();
  if (!c.exists) throw new HttpsError('not-found', 'Classe introuvable.');
  return c.data() as Donnees;
}

// Saison visée : celle de saison_id (de cette classe), à défaut l'unique saison ouverte.
async function saisonVisee(classeId: string, saisonId: any): Promise<FirebaseFirestore.DocumentSnapshot> {
  if (saisonId !== undefined && saisonId !== null) {
    const s = await db().collection(COL.rangSaisons).doc(texte(saisonId, 'saison_id')).get();
    if (!s.exists || (s.data() as Donnees).classe_id !== classeId) throw new HttpsError('not-found', 'Saison introuvable.');
    return s;
  }
  const ouvertes = (await db().collection(COL.rangSaisons).where('classe_id', '==', classeId).get()).docs
    .filter((x) => (x.data() as Donnees).etat === 'ouverte');
  if (!ouvertes.length) throw new HttpsError('not-found', 'Aucune saison ouverte pour cette classe.');
  return ouvertes[0];
}

// Exercices attendus par défaut : exercices de CE chapitre dans la liste des entraînements ouverts de la classe.
async function exercicesAttendusDefaut(classeId: string, chapitre: string): Promise<number> {
  const sessions = (await db().collection(COL.sessions).where('classe_id', '==', classeId).get()).docs
    .filter((d) => { const s = d.data() as Donnees; return s.type === TYPE_ENTRAINEMENT && s.statut === 'ouverte'; });
  const ids = new Set<string>();
  sessions.forEach((d) => ((d.data() as Donnees).exercices || []).forEach((x: Donnees) => { if (x && x.chapitre === chapitre) ids.add(x.id); }));
  if (!ids.size) return Rang.REGLAGES_DEFAUT.exercices_attendus;
  return Math.max(BORNES_REGLAGES.exercices_attendus.min, Math.min(Rang.REGLAGES_DEFAUT.exercices_attendus, ids.size));
}

// Répartition d'une saison fermée : « palier-div » → effectif, sans aucun nom.
async function bilanSaison(classeId: string, saisonId: string): Promise<Donnees> {
  const etats = await db().collection(COL.rang).where('classe_id', '==', classeId).get();
  const repartition: Record<string, number> = {};
  let effectif = 0;
  etats.docs.forEach((d) => {
    const e = ((d.data() as Donnees).emblemes || []).find((x: Donnees) => x.saison_id === saisonId);
    if (!e) return;
    const f = Rang.emblemeDe(e.index).fichier;
    repartition[f] = (repartition[f] || 0) + 1;
    effectif++;
  });
  return { repartition, effectif };
}

export const manageRankSeason = onCall(OPTIONS_LONGUES, async (req) => {
  await exigerEnseignant(req);
  const d = req.data || {};
  const action = d.action;
  const classeId = texte(d.classe_id, 'classe_id');
  await exigerClasse(classeId);
  const col = db().collection(COL.rangSaisons);

  if (action === 'ouvrir') {
    const chapitre = texte(d.chapitre, 'chapitre', 20);
    if (!(Moteur.CHAPITRES as Donnees[]).some((c) => c.id === chapitre)) throw new HttpsError('invalid-argument', 'Chapitre inconnu.');
    await exigerRangsActifs(classeId);
    const attendus = await exercicesAttendusDefaut(classeId, chapitre);
    const reglages = Object.assign({}, Rang.REGLAGES_DEFAUT, { exercices_attendus: attendus }, d.reglages !== undefined ? reglagesValides(d.reglages) : {});
    const ref = col.doc();
    await db().runTransaction(async (tx) => {
      const ouvertes = (await tx.get(col.where('classe_id', '==', classeId))).docs.filter((x) => (x.data() as Donnees).etat === 'ouverte');
      if (ouvertes.length) throw new HttpsError('failed-precondition', 'Une saison est déjà ouverte pour cette classe : fermez-la d\'abord.');
      const maintenant = Timestamp.now();
      tx.set(ref, { classe_id: classeId, chapitre, etat: 'ouverte', periodes: [{ debut: maintenant, fin: null }], reglages, ouverte_a: maintenant, fermee_a: null, bilan: null });
    });
    await rejouerClasse(classeId);
    return { saison_id: ref.id, reglages };
  }

  if (action === 'fermer') {
    const s = await saisonVisee(classeId, d.saison_id);
    const sd = s.data() as Donnees;
    // Une saison fermée dont le bilan manque (rejeu tombé en panne) peut être refermée.
    const aRefermer = sd.etat === 'fermee' && !sd.bilan;
    if (sd.etat !== 'ouverte' && !aRefermer) throw new HttpsError('failed-precondition', 'Cette saison est déjà fermée.');
    let fermeeA: any = sd.fermee_a;
    if (!aRefermer) {
      fermeeA = Timestamp.now();
      const periodes: Donnees[] = (sd.periodes as Donnees[]).map((p) => Object.assign({}, p));
      periodes[periodes.length - 1].fin = fermeeA;
      await s.ref.update({ etat: 'fermee', fermee_a: fermeeA, periodes });
    }
    await rejouerClasse(classeId);
    const bilan = await bilanSaison(classeId, s.id);
    await s.ref.update({ bilan: Object.assign(bilan, { fermee_a: millis(fermeeA) }) });
    return { saison_id: s.id, bilan };
  }

  if (action === 'rouvrir') {
    const s = await saisonVisee(classeId, texte(d.saison_id, 'saison_id'));
    await db().runTransaction(async (tx) => {
      const cur = await tx.get(s.ref);
      const sd = cur.data() as Donnees;
      if (sd.etat !== 'fermee') throw new HttpsError('failed-precondition', 'Cette saison n\'est pas fermée.');
      const ouvertes = (await tx.get(col.where('classe_id', '==', classeId))).docs.filter((x) => (x.data() as Donnees).etat === 'ouverte');
      if (ouvertes.length) throw new HttpsError('failed-precondition', 'Une autre saison est déjà ouverte pour cette classe.');
      tx.update(s.ref, { etat: 'ouverte', fermee_a: null, periodes: (sd.periodes as Donnees[]).concat([{ debut: Timestamp.now(), fin: null }]) });
    });
    await rejouerClasse(classeId);
    return { saison_id: s.id };
  }

  if (action === 'regler') {
    const s = await saisonVisee(classeId, d.saison_id);
    if ((s.data() as Donnees).etat !== 'ouverte') throw new HttpsError('failed-precondition', 'Cette saison est fermée : rouvrez-la pour la régler.');
    const maj = reglagesValides(d.reglages);
    const reglages = Object.assign({}, Rang.REGLAGES_DEFAUT, estObjet((s.data() as Donnees).reglages) ? (s.data() as Donnees).reglages : {}, maj);
    await s.ref.update({ reglages });
    await rejouerClasse(classeId);
    return { saison_id: s.id, reglages };
  }
  throw new HttpsError('invalid-argument', 'Action inconnue.');
});

// ── Banque des promotions ────────────────────────────────────────────────────
// Exercices d'un chapitre utilisables en promotion : actifs, hors papier, hors questions de cours,
// niveau 2 à 5 (difficulté absente = 1). Partagé par la disponibilité (enseignant) et startPromotion.
export async function banquePromo(chapitre: string): Promise<Donnees[]> {
  const banque = await db().collection(COL.exercices).where('chapitre', '==', chapitre).get();
  return banque.docs.map((doc) => Object.assign({}, doc.data(), { id: doc.id }) as Donnees).filter((x) => {
    const niv = x.difficulte || 1;
    return x.actif !== false && x.categorie !== 'cours' && !Entrainement.surPapier(x) && niv >= 2 && niv <= 5;
  });
}

export function compterParNiveau(exercices: Donnees[]): Record<string, number> {
  const n: Record<string, number> = { 2: 0, 3: 0, 4: 0, 5: 0 };
  exercices.forEach((x) => { n[x.difficulte || 1]++; });
  return n;
}

// ── Administration (enseignant) ──────────────────────────────────────────────
async function disponibilite(chapitre: string): Promise<Record<string, number>> {
  return compterParNiveau(await banquePromo(chapitre));
}

async function modifierPauses(classeId: string, f: (liste: Donnees[]) => Donnees[]): Promise<Donnees[]> {
  return db().runTransaction(async (tx) => {
    const snap = await tx.get(refConfig());
    const cfg = snap.exists ? snap.data() as Donnees : {};
    const brutes = estObjet(cfg.pauses) && Array.isArray(cfg.pauses[classeId]) ? cfg.pauses[classeId] : [];
    const liste = f(brutes.map((p: Donnees) => ({ debut: ms(p.debut, 'pause'), fin: ms(p.fin, 'pause') })));
    tx.set(refConfig(), { pauses: { [classeId]: liste } }, { merge: true });
    return liste;
  });
}

export const rankAdmin = onCall(OPTIONS_LONGUES, async (req) => {
  await exigerEnseignant(req);
  const d = req.data || {};
  const action = d.action;
  const classeId = texte(d.classe_id, 'classe_id');
  const classe = await exigerClasse(classeId);

  if (action === 'etat') {
    const ouverte = (await db().collection(COL.rangSaisons).where('classe_id', '==', classeId).get()).docs
      .map((x) => x.data() as Donnees).find((x) => x.etat === 'ouverte');
    return { actif: await rangsActifs(classeId), saison_ouverte: ouverte ? { chapitre: ouverte.chapitre } : null };
  }

  if (action === 'interrupteur') {
    if (typeof d.actif !== 'boolean') throw new HttpsError('invalid-argument', 'Paramètre « actif » invalide.');
    // premier_allumage : écrit au premier allumage seulement (référence des indicateurs, M8a) ;
    // maj_a suit chaque changement (date affichée « allumés depuis le … »).
    await db().runTransaction(async (tx) => {
      const snap = await tx.get(refConfig());
      const cfg = snap.exists ? snap.data() as Donnees : {};
      const avant = estObjet(cfg.classes) && estObjet(cfg.classes[classeId]) ? cfg.classes[classeId] : {};
      const entree: Donnees = { actif: d.actif, maj_a: FieldValue.serverTimestamp() };
      if (d.actif && !avant.premier_allumage) entree.premier_allumage = FieldValue.serverTimestamp();
      tx.set(refConfig(), { classes: { [classeId]: entree } }, { merge: true });
    });
    return { actif: d.actif };
  }

  if (action === 'liste') {
    const noms: Record<string, string> = {};
    ((classe.etudiants || []) as Donnees[]).forEach((e) => { noms[e.id] = e.nom; });
    // Événements de la classe lus une seule fois, partagés avec le contexte (M4).
    const evts = await evenementsClasse(classeId);
    const [etats, saisons, ctx] = await Promise.all([
      db().collection(COL.rang).where('classe_id', '==', classeId).get(),
      db().collection(COL.rangSaisons).where('classe_id', '==', classeId).get(),
      chargerContexteClasse(classeId, evts)
    ]);
    const ouverte = saisons.docs.find((x) => (x.data() as Donnees).etat === 'ouverte');
    const chapitre = typeof d.chapitre === 'string' && d.chapitre ? d.chapitre : (ouverte ? (ouverte.data() as Donnees).chapitre : null);
    const cases = chapitre ? (await db().collection(COL.rangCases).where('chapitre', '==', chapitre).get()).docs.map((c) => Object.assign({ id: c.id }, enMs(c.data()))) : [];
    const semaine = Rang.semaineParis(Date.now());
    const inter = await interrupteurDe(classeId);
    return {
      actif: inter.actif,
      allume_a: inter.allume_a,
      premier_allumage: inter.premier_allumage,
      etats: etats.docs.map((x) => { const e = enMs(x.data()); delete e.maj_a; return Object.assign({ nom: noms[e.etudiant_id] || null }, e); }),
      saisons: saisons.docs.map((x) => Object.assign({ id: x.id }, enMs(x.data()))),
      cases,
      raid: Object.assign({ semaine }, Rang.raidDeLaSemaine(evts, semaine, ctx.classe.taille, ctx.classe.reglages)),
      pauses: ctx.pauses,
      // Événements légers : de quoi rattacher chaque gain à sa saison (projection D4), sans s, θ ni b.
      evenements: evts.map((e) => ({ id: e.id, etudiant_id: e.etudiant_id, chapitre: e.chapitre, rendue_a: e.rendue_a, promo: !!e.promo, annule: e.annule, vide: e.vide }))
    };
  }

  if (action === 'evenements') {
    const etudiantId = texte(d.etudiant_id, 'etudiant_id');
    const snap = await db().collection(COL.rangEvenements).where('etudiant_id', '==', etudiantId).get();
    return {
      evenements: snap.docs.filter((x) => (x.data() as Donnees).classe_id === classeId)
        .map((x) => Object.assign({ id: x.id }, enMs(x.data()))).sort((a: Donnees, b: Donnees) => (a.rendue_a || 0) - (b.rendue_a || 0))
    };
  }

  if (action === 'annuler' || action === 'retablir') {
    const copieId = texte(d.copie_id, 'copie_id');
    const ref = db().collection(COL.rangEvenements).doc(copieId);
    const snap = await ref.get();
    if (!snap.exists || (snap.data() as Donnees).classe_id !== classeId) throw new HttpsError('not-found', 'Événement introuvable.');
    await ref.update({ annule: action === 'annuler', maj_a: FieldValue.serverTimestamp() });
    await rejouerClasse(classeId);   // toute la classe : les badges Raid des autres restent justes
    return { copie_id: copieId, annule: action === 'annuler' };
  }

  if (action === 'rejouer') return { rejoues: await rejouerClasse(classeId) };

  if (action === 'disponibilite') return { disponibilite: await disponibilite(texte(d.chapitre, 'chapitre', 20)) };

  if (action === 'importer') return importerHistorique(classeId);

  if (action === 'pause') {
    let liste: Donnees[];
    if (d.supprimer !== undefined) {
      const i = entier(d.supprimer, 'supprimer', 0, 1000);
      liste = await modifierPauses(classeId, (l) => {
        if (i >= l.length) throw new HttpsError('invalid-argument', 'Pause introuvable.');
        return l.filter((_, j) => j !== i);
      });
    } else {
      const debut = entier(d.debut, 'debut', 0, 9e15);
      const fin = d.fin === undefined || d.fin === null ? null : entier(d.fin, 'fin', 0, 9e15);
      if (fin !== null && fin <= debut) throw new HttpsError('invalid-argument', 'La fin doit suivre le début.');
      liste = await modifierPauses(classeId, (l) => l.concat([{ debut, fin }]));
    }
    await rejouerClasse(classeId);
    return { pauses: liste };
  }

  if (action === 'indicateurs') {
    const depuis = d.depuis === undefined || d.depuis === null ? null : entier(d.depuis, 'depuis', 0, 9e15);
    const evts = await evenementsClasse(classeId);
    const actifs = etudiantsActifs(classe).map((e: Donnees) => e.id);
    const thetaDepart: Record<string, number> = {};
    if (depuis !== null) {
      actifs.forEach((id: string) => {
        thetaDepart[id] = Rang.rejouer(evts.filter((e) => e.etudiant_id === id && e.rendue_a < depuis), [], {}).theta.global;
      });
    }
    const lancement = depuis === null ? {} : { a: depuis, etudiants: actifs, theta_depart: thetaDepart };
    return { indicateurs: Rang.indicateurs(evts, evts.map((e) => ({ s: e.s, vide: e.vide })), lancement) };
  }
  throw new HttpsError('invalid-argument', 'Action inconnue.');
});
