// Socle commun des Cloud Functions du module devoir : accès Firestore (SDK admin, qui contourne
// les règles de sécurité), contrôle du rôle enseignant, journal d'événements, constantes.
import { initializeApp, getApps } from 'firebase-admin/app';
import { getFirestore, Firestore, Timestamp, FieldValue } from 'firebase-admin/firestore';
import { HttpsError, CallableRequest } from 'firebase-functions/v2/https';
import type { Storage } from 'firebase-admin/storage';

if (!getApps().length) initializeApp();

// Démarrage à froid : chaque fonction est un service qui charge tout lib/index.js à son réveil.
// Les bibliothèques lourdes ne sont donc chargées qu'au premier usage, par les seules fonctions
// qui s'en servent : Storage ici, mathjs dans tirage.ts, le SDK Anthropic dans ia.ts
// (scripts/test-devoir-demarrage.js le vérifie).
export function stockage(): Storage {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  return require('firebase-admin/storage').getStorage();
}

// Réveil anticipé : la page étudiant appelle ses fonctions avec { ping: true } dès son ouverture
// (js/devoir/devoirEleve.js), pour que le clic de l'étudiant ne paie pas leur démarrage à froid.
// Testé en tout premier dans la fonction : ni compte exigé, ni lecture, ni écriture, ni tentative.
export function estReveil(req: CallableRequest): boolean {
  return !!req.data && req.data.ping === true;
}
export const REVEIL = { pong: true };

let _db: Firestore | null = null;
export function db(): Firestore {
  if (!_db) {
    _db = getFirestore();
    _db.settings({ ignoreUndefinedProperties: true });
  }
  return _db;
}

export { Timestamp, FieldValue, HttpsError };

// Région des fonctions (Belgique). Le front appelle la même région : js/devoir/devoirFirebase.js.
export const REGION = 'europe-west1';
export const OPTIONS = { region: REGION, maxInstances: 10 };
// Fonctions qui rejouent toute une classe (import de l'historique, saisons des rangs) : délai long,
// le délai par défaut (60 s) ne suffit pas pour une grosse classe. Les autres gardent OPTIONS.
export const OPTIONS_LONGUES = { region: REGION, maxInstances: 10, timeoutSeconds: 540 };

export const COL = {
  classes: 'devoir_classes',
  exercices: 'devoir_exercices',
  sessions: 'devoir_sessions',
  codes: 'devoir_codes',
  copies: 'devoir_copies',
  prive: 'devoir_copies_prive',
  evenements: 'devoir_evenements',
  historique: 'devoir_historique',
  tentatives: 'devoir_tentatives',
  corrections: 'devoir_corrections',
  // Rubrique TD : sujet importé (sans réponse), corrigé à part, accès au corrigé après publication.
  td: 'devoir_td',
  tdCorriges: 'devoir_td_corriges',
  tdAcces: 'devoir_td_acces',
  // Réglages de l'enseignant (consignes de la pré-correction) : serveur seulement.
  config: 'devoir_config',
  // File d'attente de la pré-correction (functions/src/file.ts) : serveur seul.
  file: 'devoir_file',
  // Lots de la pré-correction économique (functions/src/correction.ts, releverLots) : serveur seul.
  lots: 'devoir_lots',
  // Rangs de l'entraînement (functions/src/rang.ts, docs/rang/) : serveur seul, aucune règle client.
  // L'interrupteur par classe est le document devoir_config/rangs.
  rang: 'devoir_rang',                        // état rejoué d'un étudiant d'une classe
  rangEvenements: 'devoir_rang_evenements',   // une ligne par copie d'entraînement notée (id = copie)
  rangSaisons: 'devoir_rang_saisons',
  rangCases: 'devoir_rang_cases'              // difficulté b par chapitre × niveau (id 'ch05_3')
};

// Valeurs par défaut du cahier des charges (§11).
export const DEFAUTS = {
  duree_minutes: 60,
  exercices_par_etudiant: 3,
  quota_remplacements: 2,
  delai_perte_focus_ms: 2000,
  // Un TD : 3 h par étudiant, à partir de son clic sur « Commencer » (réglable de 30 à 480).
  duree_td_minutes: 180
};

// Tolérance réseau après la fin du temps : un dernier enregistrement parti à la dernière seconde
// est encore accepté. Au-delà, le serveur refuse toute écriture de l'étudiant.
export const GRACE_MS = 5000;

// Dernière saisie de la page en fin d'épreuve (2026-12-15). Le rendu automatique (submitCopy,
// auto: true) emporte ce qui n'était pas encore enregistré ; or la fonction démarre souvent à
// froid (~7 s) et un TD attend jusqu'à 10 s une capture en route : GRACE_MS ne suffisait pas, et
// cette saisie était perdue. Elle est désormais acceptée pendant ce délai après la fin du temps,
// pour un rendu automatique ou pour une copie déjà close par le temps ou par l'enseignant (le
// rendu volontaire garde GRACE_MS). La pré-correction attend la fin de ce délai (file.ts).
// 90 s en production ; l'émulateur des tests le raccourcit (DEVOIR_DELAI_BROUILLONS_FIN_MS, .env.local),
// sans quoi chaque copie close par le temps retiendrait la file de pré-correction 90 s.
export const DELAI_BROUILLONS_FIN_MS = Number(process.env.DEVOIR_DELAI_BROUILLONS_FIN_MS) > 0
  ? Number(process.env.DEVOIR_DELAI_BROUILLONS_FIN_MS) : 90000;

// Heure jusqu'à laquelle une copie close accepte encore la dernière saisie de sa page : fin du
// temps (ou clôture par l'enseignant, si elle est arrivée avant) + DELAI_BROUILLONS_FIN_MS.
// 0 : rien à attendre — copie rendue volontairement, verrouillée, encore en cours, ou dont la page
// a déjà rendu elle-même (rendu_par_la_page : sa dernière saisie est arrivée).
export function finBrouillonsTardifs(copie: any): number {
  if (!copie || copie.statut !== 'rendue_auto' || copie.rendu_par_la_page === true) return 0;
  const fin = millis(copie.fin);
  const rendue = millis(copie.rendue_a);
  const base = fin && rendue ? Math.min(fin, rendue) : (fin || rendue);
  return base ? base + DELAI_BROUILLONS_FIN_MS : 0;
}

export const LONGUEUR_MAX_BLOC = 2000;
// Bloc de rédaction (question rédigée ou conclusion d'un exercice mixte).
export const LONGUEUR_MAX_BLOC_LONG = 6000;
export const VERSIONS_BROUILLON = 5;

export const STATUTS_ACTIFS = ['connecte', 'en_cours'];
export function estActive(copie: any): boolean {
  return STATUTS_ACTIFS.indexOf(copie.statut) !== -1;
}
// Copie rendue : par l'étudiant (« rendue ») ou au temps écoulé (« rendue_auto »).
export const STATUTS_RENDUS = ['rendue', 'rendue_auto'];

// Note finale d'une copie (évaluation, TD) : toujours sur 20.
export const NOTE_SUR = 20;

// Étudiants de la liste d'une classe qui n'ont pas été retirés (actif: false).
export function etudiantsActifs(classe: Donnees): Donnees[] {
  return (classe.etudiants || []).filter((s: Donnees) => s.actif !== false);
}

// « 1 collage », « 3 collages ».
export function pluriel(n: number, mot: string): string {
  return n + ' ' + mot + (n > 1 ? 's' : '');
}

// Sérialisation à clés triées : deux lectures Firestore d'un même objet se comparent sans
// dépendre de l'ordre des champs.
export function stable(v: any): string {
  if (Array.isArray(v)) return '[' + v.map(stable).join(',') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + stable(v[k])).join(',') + '}';
  return JSON.stringify(v === undefined ? null : v);
}

export type Donnees = Record<string, any>;

export function uidDe(req: CallableRequest<any>): string {
  if (!req.auth || !req.auth.uid) throw new HttpsError('unauthenticated', 'Connexion requise.');
  return req.auth.uid;
}

// Enseignant = compte dont le profil users/{uid} porte role == 'admin' (même critère que
// isAdmin() dans firestore.rules). Vérifié à chaque appel : aucun jeton personnalisé à gérer.
export async function exigerEnseignant(req: CallableRequest<any>): Promise<string> {
  const uid = uidDe(req);
  const profil = await db().collection('users').doc(uid).get();
  if (!profil.exists || (profil.data() as Donnees).role !== 'admin') {
    throw new HttpsError('permission-denied', 'Action réservée à l\'enseignant.');
  }
  return uid;
}

export function texte(v: any, nom: string, max = 200): string {
  if (typeof v !== 'string' || !v.trim() || v.length > max) {
    throw new HttpsError('invalid-argument', 'Paramètre « ' + nom + ' » invalide.');
  }
  return v.trim();
}

export function entier(v: any, nom: string, min: number, max: number, defaut?: number): number {
  if ((v === undefined || v === null) && defaut !== undefined) return defaut;
  if (typeof v !== 'number' || !Number.isInteger(v) || v < min || v > max) {
    throw new HttpsError('invalid-argument', 'Paramètre « ' + nom + ' » : entier entre ' + min + ' et ' + max + ' attendu.');
  }
  return v;
}

export function millis(ts: any): number {
  return ts && typeof ts.toMillis === 'function' ? ts.toMillis() : 0;
}
// Variante qui renvoie null pour une date absente (date renvoyée telle quelle au navigateur).
export function millisOuNull(ts: any): number | null {
  return ts && typeof ts.toMillis === 'function' ? ts.toMillis() : null;
}

// Journal en ajout seul, horodaté par le serveur. Les règles Firestore n'autorisent aucune
// écriture cliente dans cette collection : seul ce code y écrit.
export interface Evenement {
  session_id: string;
  copie_id: string;
  etudiant_id: string;
  type: string;
  attribution_id?: string | null;
  duree_absence_ms?: number | null;
  detail?: string | null;
  [cle: string]: any;
}

export function refNouvelEvenement() {
  return db().collection(COL.evenements).doc();
}

export function donneesEvenement(e: Evenement): Donnees {
  return Object.assign({ attribution_id: null, duree_absence_ms: null, detail: null }, e, {
    horodatage: FieldValue.serverTimestamp()
  });
}

export async function journaliser(e: Evenement): Promise<string> {
  const ref = refNouvelEvenement();
  await ref.set(donneesEvenement(e));
  return ref.id;
}
