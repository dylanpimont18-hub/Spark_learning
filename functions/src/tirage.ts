// Tirage côté serveur : choix des exercices d'un étudiant, valeurs de la variante et corrigé.
// Le calcul est fait par le moteur partagé avec le navigateur (js/devoir/devoirEngine.js, copié
// dans functions/vendor/ au build). Le corrigé et le barème ne quittent jamais la partie privée.
import { randomInt } from 'crypto';
import { db, COL, Donnees, HttpsError } from './commun';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const Moteur: any = require('../vendor/devoirEngine.js');

// mathjs (la plus lourde des dépendances) n'est chargé qu'au premier calcul : les fonctions qui
// ne tirent ni ne valident d'exercice démarrent sans lui (voir stockage() dans commun.ts).
let _calc: any = null;
function calc(): any {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  if (!_calc) _calc = Moteur.creerCalculateur(require('mathjs'));
  return _calc;
}

// Aléa cryptographique : un étudiant ne peut pas prédire la variante de son voisin.
function alea(): number {
  return randomInt(0, 0x100000000) / 0x100000000;
}

export function melanger<T>(liste: T[]): T[] {
  const t = liste.slice();
  for (let i = t.length - 1; i > 0; i--) {
    const j = randomInt(0, i + 1);
    const tmp = t[i]; t[i] = t[j]; t[j] = tmp;
  }
  return t;
}

// Surlignages d'un exercice envoyés par la page (2026-12-16) : { indices, passages } contrôlés par
// le moteur partagé (tableaux bornés, entiers ≥ 0, passages courts) ; invalid-argument sinon.
export function normaliserSurlignage(v: any): { indices: number[]; passages: string[] } {
  try {
    return Moteur.validerSurlignage(v);
  } catch (e) {
    throw new HttpsError('invalid-argument', (e as Error).message || 'Surlignage invalide.');
  }
}

export function validerExercice(ex: Donnees): string[] {
  return Moteur.valider(ex, calc()).erreurs;
}

export async function chargerExercices(ids: string[]): Promise<Donnees[]> {
  if (!ids.length) return [];
  const refs = ids.map((id) => db().collection(COL.exercices).doc(id));
  const docs = await db().getAll(...refs);
  return docs.filter((d) => d.exists).map((d) => Moteur.depuisStockage(Object.assign({}, d.data(), { id: d.id })));
}

// Choisit n exercices parmi les candidats (hors « exclus »), en priorité ceux que l'étudiant n'a
// jamais faits lors d'un devoir précédent (§12). Un exercice déjà vu peut être réutilisé si la
// sélection est trop petite : ses valeurs seront de toute façon retirées.
// profil (2026-12-15) : difficultés à respecter, communes à toute la classe
// (Moteur.profilDifficultes) ; il prime sur la nouveauté, qui départage les exercices d'un même
// niveau. Sans profil (questions de cours, remplacement) : le tirage d'avant.
export function choisirExercices(candidats: Donnees[], dejaFaits: string[], exclus: string[], n: number, profil?: number[]): Donnees[] {
  const libres = candidats.filter((ex) => exclus.indexOf(ex.id) === -1);
  const neufs = melanger(libres.filter((ex) => dejaFaits.indexOf(ex.id) === -1));
  const vus = melanger(libres.filter((ex) => dejaFaits.indexOf(ex.id) !== -1));
  const ordre = neufs.concat(vus);
  if (!profil || !profil.length) return ordre.slice(0, n);
  // Ordre des exercices dans la copie : au hasard, comme avant (pas du plus facile au plus dur).
  return melanger(Moteur.choisirSelonProfil(ordre, profil.slice(0, n)) as Donnees[]);
}

export function profilDifficultes(exercices: Donnees[], n: number): number[] {
  return Moteur.profilDifficultes(exercices, n);
}

// Tirage complet des exercices d'une copie (2026-12-15). Le moteur refait déjà plusieurs tirages
// de valeurs (Moteur.instancier) ; un exercice dont aucune variante ne se calcule est ici écarté
// et remplacé par un autre, ESSAIS_TIRAGE fois au plus, avant de renvoyer l'erreur.
const ESSAIS_TIRAGE = 3;
// premierRang (2026-12-17) : 2 quand un dossier type examen occupe le rang 1.
export function tirerAttributions(exercices: Donnees[], dejaFaits: string[], n: number, unique: boolean, premierRang = 1): Attribution[] {
  const profil = profilDifficultes(exercices, n);
  const ecartes: string[] = [];
  let erreur = '';
  for (let essai = 0; essai < ESSAIS_TIRAGE; essai++) {
    const choisis = choisirExercices(exercices, dejaFaits, ecartes, n, profil);
    if (choisis.length < n) break;
    const attributions: Attribution[] = [];
    let ecarte: string | null = null;
    for (let i = 0; i < choisis.length && !ecarte; i++) {
      try {
        attributions.push(construireAttribution(choisis[i], i + premierRang, null, unique));
      } catch (e) {
        ecarte = choisis[i].id;
        erreur = 'exercice « ' + choisis[i].id + ' » : ' + ((e as Error).message || String(e));
        console.error('[devoir] tirage impossible, ' + erreur);
      }
    }
    if (!ecarte) return attributions;
    ecartes.push(ecarte as string);
  }
  throw new HttpsError('failed-precondition', erreur
    ? 'Tirage des exercices impossible (' + erreur + '). Prévenez votre enseignant.'
    : 'La session n\'a plus assez d\'exercices disponibles. Appelez votre enseignant.');
}

export interface Attribution {
  publique: Donnees;   // ce que l'étudiant reçoit : énoncé instancié et libellés des blocs
  privee: Donnees;     // valeurs tirées, corrigé calculé, barème : enseignant seulement
}

// unique : évaluation au format « bloc réponse unique » (session.format_reponse) ; l'exercice est
// converti s'il a le barème de calcul par défaut (Moteur.versReponseUnique).
export function construireAttribution(exBanque: Donnees, rang: number, remplace: string | null, unique = false): Attribution {
  const id = db().collection(COL.copies).doc().id;
  const ex = unique ? Moteur.versReponseUnique(exBanque) : exBanque;
  const v = Moteur.instancier(ex, calc(), { rng: alea });
  // Barème papier (2026-12-18) : figé à la copie, points ronds (calcul 5, élément 1) ; le choix des
  // données ne compte que dans un dossier, donc plus pour un exercice ordinaire.
  const p = Moteur.baremePapier(v.bareme, {});
  const publique: Donnees = {
    id,
    rang,
    statut: 'active',
    titre: ex.titre,
    enonce: v.enonce,
    // long : bloc de rédaction (zone de saisie plus grande, limite de longueur relevée).
    blocs: (ex.blocs_reponse || []).map((b: Donnees) => b.long === true ? { id: b.id, label: b.label, long: true } : { id: b.id, label: b.label }),
    medias: (ex.medias || []).map((m: Donnees) => ({ type: m.type, ref: m.ref, legende: m.legende || '' })),
    remplace
  };
  // Choix des données noté (2026-12-16) : la page de l'étudiant le prévient dans l'énoncé. Le
  // barème lui-même reste dans la partie privée.
  if (Moteur.aCritereDonnees(p.bareme)) publique.surlignage_note = true;
  return {
    publique,
    privee: {
      exercice_id: ex.id,
      titre: ex.titre,
      chapitre: ex.chapitre || null,
      type: v.type,
      valeurs: v.valeurs,
      donnees: v.donnees,
      corrige: v.corrige,
      // Critères notés : blocs de calcul et, pour une question rédigée ou mixte, éléments attendus
      // (nature « element », avec le texte attendu de cette variante ; « surlignage » : choix des
      // données, jugé sur les passages surlignés dans l'énoncé).
      bareme: p.bareme,
      bareme_papier: true,
      plafond: p.plafond
    }
  };
}

// ── Questions de cours (2026-12-12) ──────────────────────────────────────────
// Chaque évaluation commence par un onglet « Questions de cours » : 3 questions tirées pour
// l'étudiant dans la liste figée de la session (session.cours.ids), réunies en une attribution
// (rang 0, cours: true) par Moteur.assemblerQuestionsCours. Barème papier : 3 points (1 par
// question), ajoutés aux exercices, total ramené sur 20 (Moteur.noteSur20Papier). Spec : docs/superpowers/specs/2026-12-12-questions-de-cours-design.md
export const COURS: { nb: number; points: number; titre: string; exercice_id: string } = Moteur.COURS;

export function estQuestionCours(ex: Donnees): boolean {
  return Moteur.estQuestionCours(ex);
}

export function construireAttributionCours(questions: Donnees[], remplace: string | null, rang = 0): Attribution {
  const id = db().collection(COL.copies).doc().id;
  const a = Moteur.assemblerQuestionsCours(questions, calc(), { rng: alea });
  const p = Moteur.baremePapier(a.bareme, { cours: true });
  const chapitres = Array.from(new Set(questions.map((q) => q.chapitre).filter(Boolean)));
  return {
    publique: {
      id,
      rang,
      statut: 'active',
      cours: true,
      titre: a.titre,
      enonce: a.enonce,
      blocs: a.blocs.map((b: Donnees) => ({ id: b.id, label: b.label, long: true })),
      medias: [],
      remplace
    },
    privee: {
      exercice_id: COURS.exercice_id,
      cours: true,
      // Questions tirées, dans l'ordre des blocs q1, q2, q3 (historique des tirages, relecture).
      questions: a.questions.map((q: Donnees) => q.id),
      questions_detail: a.questions,
      titre: a.titre,
      // Suivi par chapitre : le chapitre des questions quand elles en partagent un, sinon le premier.
      chapitre: chapitres[0] || null,
      type: a.type,
      valeurs: {},
      donnees: {},
      corrige: a.corrige,
      bareme: p.bareme,
      bareme_papier: true,
      plafond: p.plafond
    }
  };
}

// ── Dossiers type examen (2026-12-17) ────────────────────────────────────────
// Un dossier (contexte + DT + 4 questions liées) réuni en une attribution par
// Moteur.assemblerDossier. Il compte comme un exercice de 400 points dans la note (4 exercices
// courts). Spec : docs/superpowers/specs/2026-12-17-dossiers-examen-design.md
export function estDossier(ex: Donnees): boolean {
  return Moteur.estDossier(ex);
}

export function construireAttributionDossier(ex: Donnees, remplace: string | null, rang = 1): Attribution {
  const id = db().collection(COL.copies).doc().id;
  const a = Moteur.assemblerDossier(ex, calc(), { rng: alea });
  const p = Moteur.baremePapier(a.bareme, { dossier: true });
  return {
    publique: {
      id,
      rang,
      statut: 'active',
      dossier: true,
      titre: a.titre,
      // enonce : contexte + les quatre questions (relecture, rapport, IA, suivi en direct) ;
      // contexte et questions : l'écran de l'étudiant place chaque question au-dessus de sa réponse.
      enonce: a.enonce,
      contexte: a.contexte,
      questions: a.questions,
      blocs: a.blocs.map((b: Donnees) => ({ id: b.id, label: b.label, long: true })),
      medias: (ex.medias || []).map((m: Donnees) => ({ type: m.type, ref: m.ref, legende: m.legende || '' })),
      surlignage_note: Moteur.aCritereDonnees(p.bareme),
      remplace
    },
    privee: {
      exercice_id: ex.id,
      dossier: true,
      titre: a.titre,
      chapitre: ex.chapitre || null,
      type: 'dossier',
      valeurs: a.valeurs,
      donnees: a.donnees,
      corrige: a.corrige,
      bareme: p.bareme,
      bareme_papier: true,
      plafond: p.plafond
    }
  };
}

// Dossier d'une copie : jamais vu d'abord, hors exclus ; à défaut un dossier déjà vu (nouvelles
// valeurs). Un dossier incalculable est écarté (ESSAIS_TIRAGE fois au plus). null : aucun.
export function tirerDossier(dossiers: Donnees[], dejaFaits: string[], exclus: string[], remplace: string | null, rang: number): Attribution | null {
  const echoues: string[] = [];
  let erreur = '';
  for (let essai = 0; essai < ESSAIS_TIRAGE; essai++) {
    // Hors exclus (dossiers déjà dans la copie) ; sinon, en dernier recours, l'un d'eux avec
    // d'autres valeurs. Jamais un dossier dont le calcul vient d'échouer.
    const possibles = dossiers.filter((d) => echoues.indexOf(d.id) === -1);
    const choix = choisirExercices(possibles, dejaFaits, exclus, 1)[0] || melanger(possibles)[0];
    if (!choix) break;
    try {
      return construireAttributionDossier(choix, remplace, rang);
    } catch (e) {
      erreur = 'dossier « ' + choix.id + ' » : ' + ((e as Error).message || String(e));
      console.error('[devoir] tirage impossible, ' + erreur);
      echoues.push(choix.id);
    }
  }
  if (erreur) throw new HttpsError('failed-precondition', 'Tirage du dossier impossible (' + erreur + '). Prévenez votre enseignant.');
  return null;
}

// Identifiants de banque tirés par une attribution : les questions de cours, ou l'exercice.
export function idsTires(privee: Donnees): string[] {
  if (!privee) return [];
  return Array.isArray(privee.questions) ? privee.questions : [privee.exercice_id];
}

// Questions de cours actives et valides des chapitres donnés, dans l'ordre des identifiants.
export async function chargerQuestionsCours(chapitres: string[]): Promise<Donnees[]> {
  if (!chapitres.length) return [];
  const snap = await db().collection(COL.exercices).where('categorie', '==', Moteur.CATEGORIE_COURS).get();
  return snap.docs
    .map((d) => Moteur.depuisStockage(Object.assign({}, d.data(), { id: d.id })) as Donnees)
    .filter((q) => q.actif !== false && chapitres.indexOf(q.chapitre) !== -1 && !validerExercice(q).length)
    .sort((x, y) => (x.id < y.id ? -1 : x.id > y.id ? 1 : 0));
}

// Tire les questions de cours d'un étudiant : jamais vues d'abord, aucune déjà dans sa copie.
// Moins de questions que demandé si la liste est trop courte (une question désactivée depuis).
export function tirerQuestionsCours(candidates: Donnees[], dejaFaits: string[], exclues: string[], n: number = COURS.nb): Donnees[] {
  return choisirExercices(candidates, dejaFaits, exclues, n);
}
