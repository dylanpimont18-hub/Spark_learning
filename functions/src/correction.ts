// Correction (MVP-4) : pré-correction par l'IA lancée par l'enseignant, modification manuelle
// en conservant la proposition de l'IA, validation et note finale. Tout est écrit dans
// devoir_corrections et devoir_copies_prive, que les règles Firestore interdisent aux
// étudiants : la copie lisible par l'étudiant n'est jamais touchée ici (rien avant publication).
import { onCall } from 'firebase-functions/v2/https';
import { defineSecret } from 'firebase-functions/params';
import {
  db, COL, REGION, Donnees, HttpsError, Timestamp, FieldValue, exigerEnseignant, texte, estActive, stockage, millis,
  NOTE_SUR, stable, estReveil, REVEIL, enParallele, jourIa, refPlafondIaEtudiant, appelsMaxEntrainementEtudiant,
  MESSAGE_PLAFOND_IA_ETUDIANT
} from './commun';
import { finaliserExpirees } from './session';
import { majRangCopie } from './rang';
import { consignesEnVigueur, EnVigueur } from './consignes';
import {
  Demande, Critere, ImageCapture, MODELE_PAR_DEFAUT, preCorriger, appelerModele, reponseVide, correctionReponseVide,
  capturePourIa, texteEnonce, AppelIa, cumulerAppels, VERSION_PROMPT, VERSION_PROMPT_TD, Reglages, ResultatLot,
  soumettreLot, lireLot, annulerLot, idRequete, validerSortie, controler, messageErreurApi
} from './ia';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const DevoirTd: any = require('../vendor/devoirTd.js');
// Notes sur 20 (barème papier, ancienne pondération du cours) : moteur partagé avec le navigateur.
// eslint-disable-next-line @typescript-eslint/no-var-requires
const Moteur: any = require('../vendor/devoirEngine.js');

// Clé lue dans le gestionnaire de secrets : firebase functions:secrets:set ANTHROPIC_API_KEY.
// Elle n'est accessible qu'à runPreCorrection, jamais au navigateur ni au dépôt.
const CLE_IA = defineSecret('ANTHROPIC_API_KEY');
// Modèle et plafond modifiables sans toucher au code : variables d'environnement lues dans le
// fichier functions/.env (non versionné, voir functions/.env.example), puis redéploiement.
// Simples variables plutôt que des « paramètres » Firebase : ceux-ci posent une question au
// clavier à chaque lancement de l'émulateur et à chaque déploiement.
function modeleIa(): string {
  return (process.env.DEVOIR_MODELE_IA || '').trim() || MODELE_PAR_DEFAUT;
}
export function appelsMaxParJour(): number {
  const n = parseInt(process.env.DEVOIR_IA_APPELS_MAX_PAR_JOUR || '', 10);
  return n > 0 ? n : 300;
}

const ARRONDI_NOTE = 0.5;
const PARALLELE = 3;
const MODIFICATIONS_GARDEES = 20;
// Une copie en cours de pré-correction est réservée : une seconde exécution (déclencheur et
// bouton en même temps) la saute au lieu de payer deux fois. Au-delà, la réservation est caduque.
const RESERVATION_MS = 10 * 60000;

// Dans l'émulateur uniquement, l'appel est dirigé vers un faux serveur local : les tests ne
// font aucun appel réel et n'ont besoin d'aucune clé. Hors émulateur, la variable est ignorée.
function urlDeTest(): string | undefined {
  return process.env.FUNCTIONS_EMULATOR === 'true' ? (process.env.DEVOIR_IA_URL_TEST || undefined) : undefined;
}

// Part du plafond quotidien ouverte à l'entraînement (audit du 2026-12-08) : des exercices rendus
// en boucle ne doivent pas épuiser les pré-corrections des évaluations.
export function appelsMaxEntrainement(): number {
  const n = parseInt(process.env.DEVOIR_IA_APPELS_MAX_ENTRAINEMENT || '', 10);
  return n > 0 ? n : Math.floor(appelsMaxParJour() / 2);
}

// Garde-fou de dépense, en plus du plafond réglé chez Anthropic : nombre d'appels par jour.
// Un exercice d'entraînement compte aussi sur son propre compteur, plafonné plus bas, et sur celui de
// son étudiant (classe, étudiant, jour : appelsMaxEntrainementEtudiant, commun.ts), tous réservés
// dans la même transaction. Chaque essai d'un appel (reprise d'une erreur passagère comprise,
// preCorriger) passe par ici.
// n : appels réservés d'un coup (un lot de la pré-correction économique : une réservation par demande) ;
// négatif : réservations rendues (lot refusé à l'envoi), sans contrôle du plafond.
// Plafond atteint : resource-exhausted, avec details.plafond = 'jour' | 'entrainement' | 'etudiant'
// (file.ts : la demande attend le lendemain).
export interface EtudiantIa { classeId: string; etudiantId: string }
async function reserverAppel(entrainement: boolean, n = 1, etudiant?: EtudiantIa | null): Promise<void> {
  const jour = jourIa();
  const ref = db().collection(COL.tentatives).doc('ia_' + jour);
  const refEnt = db().collection(COL.tentatives).doc('ia_entrainement_' + jour);
  const refEtu = entrainement && etudiant && etudiant.classeId && etudiant.etudiantId
    ? refPlafondIaEtudiant(etudiant.classeId, etudiant.etudiantId, jour) : null;
  await db().runTransaction(async (tx) => {
    const d = await tx.get(ref);
    const e = entrainement ? await tx.get(refEnt) : null;
    const u = refEtu ? await tx.get(refEtu) : null;
    const deja = d.exists ? ((d.data() as Donnees).appels || 0) : 0;
    if (n > 0 && deja + n > appelsMaxParJour()) {
      throw new HttpsError('resource-exhausted', 'Plafond quotidien de pré-corrections atteint (' + appelsMaxParJour() + '). Réessayez demain.', { plafond: 'jour' });
    }
    if (e) {
      const ne = e.exists ? ((e.data() as Donnees).appels || 0) : 0;
      if (n > 0 && ne + n > appelsMaxEntrainement()) {
        throw new HttpsError('resource-exhausted', 'Plafond quotidien des pré-corrections d\'entraînement atteint (' + appelsMaxEntrainement() + ') : reprise demain. Les évaluations ne sont pas concernées.', { plafond: 'entrainement' });
      }
      if (u && refEtu) {
        const nu = u.exists ? ((u.data() as Donnees).appels || 0) : 0;
        if (n > 0 && nu + n > appelsMaxEntrainementEtudiant()) {
          throw new HttpsError('resource-exhausted', MESSAGE_PLAFOND_IA_ETUDIANT, { plafond: 'etudiant' });
        }
        tx.set(refEtu, { appels: Math.max(0, nu + n), updated_at: FieldValue.serverTimestamp() }, { merge: true });
      }
      tx.set(refEnt, { appels: Math.max(0, ne + n), updated_at: FieldValue.serverTimestamp() }, { merge: true });
    }
    tx.set(ref, { appels: Math.max(0, deja + n), updated_at: FieldValue.serverTimestamp() }, { merge: true });
  });
}

// ── Coût réel de l'IA (2026-12-15) ───────────────────────────────────────────────────────────
// Chaque appel facturé est cumulé dans le document de la séance (évaluation, TD ou entraînement),
// champ ia_cout, par incréments atomiques : plusieurs copies pré-corrigées en parallèle n'écrasent
// rien. Affiché à l'enseignant dans le Suivi (js/devoir/devoirSuivi.js). Une écriture impossible
// (séance supprimée entre-temps) est journalisée sans interrompre la pré-correction.
function incrementsCout(appel: AppelIa): Donnees {
  const j = appel.jetons;
  const inc = FieldValue.increment;
  return {
    'ia_cout.appels': inc(1),
    'ia_cout.jetons_entree': inc(j.entree),
    'ia_cout.jetons_sortie': inc(j.sortie),
    'ia_cout.jetons_cache_ecriture': inc(j.cache_ecriture_5m + j.cache_ecriture_1h),
    'ia_cout.jetons_cache_lecture': inc(j.cache_lecture),
    'ia_cout.cout_usd': inc(appel.cout_usd === null ? 0 : appel.cout_usd),
    'ia_cout.appels_sans_prix': inc(appel.cout_usd === null ? 1 : 0),
    'ia_cout.maj_a': FieldValue.serverTimestamp()
  };
}

async function noterAppelSession(sessionId: string, appel: AppelIa): Promise<void> {
  if (!sessionId) return;
  try {
    await db().collection(COL.sessions).doc(sessionId).update(incrementsCout(appel));
  } catch (e) {
    console.warn('Coût IA non cumulé sur la séance ' + sessionId + ' : ' + (e as Error).message);
  }
}

// Appel d'un lot (pré-correction économique) porté au coût de la séance une seule fois, même si le
// relevé est repris (plafond du jour, panne avant la suppression du lot) : le document du lot tient la
// liste « comptes » des requêtes (custom_id) déjà portées, mise à jour dans la même transaction.
async function noterAppelLot(lotRef: FirebaseFirestore.DocumentReference, cle: string, sessionId: string, appel: AppelIa): Promise<void> {
  if (!sessionId) return;
  try {
    await db().runTransaction(async (tx) => {
      const l = await tx.get(lotRef);
      if (!l.exists) return;
      const comptes: string[] = Array.isArray((l.data() as Donnees).comptes) ? (l.data() as Donnees).comptes : [];
      if (comptes.indexOf(cle) !== -1) return;
      tx.update(lotRef, { comptes: FieldValue.arrayUnion(cle) });
      tx.update(db().collection(COL.sessions).doc(sessionId), incrementsCout(appel));
    });
  } catch (e) {
    console.warn('Coût IA du lot non cumulé sur la séance ' + sessionId + ' : ' + (e as Error).message);
  }
}

const APPELS_GARDES = 20;
// Champ cout_ia d'une fiche : les appels de ce passage ajoutés à ceux des passages précédents
// (pré-correction relancée), 20 derniers détaillés, total sur tous.
// Propositions précédentes d'une fiche (2026-12-18) : avant qu'une nouvelle pré-correction ne
// remplace la proposition de l'IA (relance avec d'autres consignes), l'ancienne est gardée pour
// comparer. Les 3 dernières, la plus récente d'abord.
export const PROPOSITIONS_GARDEES = 3;
export function archiverProposition(dejaLa: Donnees | null | undefined): Donnees[] {
  const avant: Donnees[] = (dejaLa && Array.isArray(dejaLa.ia_precedentes)) ? dejaLa.ia_precedentes : [];
  if (!dejaLa || (!dejaLa.ia && !dejaLa.erreur_ia)) return avant.slice(0, PROPOSITIONS_GARDEES);
  const ia = dejaLa.ia || null;
  return [{
    ia, erreur_ia: dejaLa.erreur_ia || null,
    note: ia && typeof ia.note_proposee === 'number' ? ia.note_proposee : null,
    note_max: ia && typeof ia.note_max === 'number' ? ia.note_max : null,
    version_prompt: ia ? (ia.version_prompt || null) : null,
    version_code: ia ? (ia.version_code || null) : null,
    cree_a: ia ? (ia.cree_a || null) : null,
    archivee_a: Timestamp.now()
  } as Donnees].concat(avant).slice(0, PROPOSITIONS_GARDEES);
}

function coutIaFiche(avant: Donnees | null | undefined, nouveaux: AppelIa[]): Donnees | null {
  const anciens: Donnees[] = (avant && Array.isArray(avant.appels)) ? avant.appels : [];
  if (!nouveaux.length && !anciens.length) return null;
  const nouveau = cumulerAppels(nouveaux);
  const total: Donnees = Object.assign({}, nouveau);
  const t = (avant && avant.total) || null;
  if (t) {
    ['appels', 'jetons_entree', 'jetons_sortie', 'jetons_cache_ecriture', 'jetons_cache_lecture', 'appels_sans_prix'].forEach((k) => { total[k] += (t[k] || 0); });
    total.cout_usd = Math.round((total.cout_usd + (t.cout_usd || 0)) * 1e6) / 1e6;
  }
  const horodates = nouveaux.map((a) => Object.assign({}, a, { a: Timestamp.now() }));
  return { appels: anciens.concat(horodates).slice(-APPELS_GARDES), total };
}

// Passages de l'énoncé surlignés par l'étudiant pour un exercice (copie.surlignages, écrit par
// saveDraft / submitCopy) ; liste vide si rien n'a été surligné ou envoyé.
export function passagesSurlignes(copie: Donnees, attributionId: string): string[] {
  const s = ((copie && copie.surlignages) || {})[attributionId];
  return s && Array.isArray(s.passages) ? s.passages.filter((p: any) => typeof p === 'string' && p.trim()) : [];
}

// Barème papier (2026-12-19) : chaque critère porte son échelle de choix (Oui / Partielle / Non,
// ou paliers) ; les points se déduisent du choix (Moteur.pointsDuChoix), jamais d'une saisie libre.
// Choix proposé par l'IA pour un critère papier : son statut, s'il appartient à l'échelle du
// critère ; null sinon (pas de proposition : l'enseignant choisira).
function choixPropose(c: Donnees | null | undefined, echelle: string | undefined): string | null {
  const possibles: string[] = (Moteur.ECHELLES as Record<string, string[]>)[echelle || ''] || [];
  return c && typeof c.statut === 'string' && possibles.indexOf(c.statut) !== -1 ? c.statut : null;
}

// Correction finale de départ d'une fiche, tirée de la proposition (ou vide). TD et anciennes
// copies (barème en points) : points proposés, commentaire, axes et erreurs comme avant. Barème
// papier : par critère, l'échelle, le choix proposé et les points qui en découlent ; plus de
// commentaire, d'axes ni d'erreurs.
function finaleDepuis(proposition: Donnees | null, bareme: Critere[], td = false): Donnees {
  const papier = !td && Moteur.estBaremePapier(bareme);
  const criteres = bareme.map((b) => {
    const c = proposition ? proposition.criteres.find((x: Donnees) => x.critere_id === b.id) : null;
    const critere: Donnees = { critere_id: b.id, label: b.label, points_obtenus: c ? c.points_obtenus : 0, points_max: b.points };
    // « element » : élément attendu d'une question rédigée ; TD : champ, long, capture, justification.
    if (b.nature) critere.nature = b.nature;
    if (b.surlignage === true) critere.surlignage = true;   // choix des données (2026-12-16)
    if (papier) {
      const choix = choixPropose(c, b.echelle);
      critere.echelle = b.echelle;
      critere.choix = choix;
      critere.points_obtenus = choix ? Moteur.pointsDuChoix(choix, b) : 0;
      if (b.bloc) critere.bloc = b.bloc;
    }
    return critere;
  });
  if (papier) {
    return {
      criteres,
      note: arrondi(criteres.reduce((s, c) => s + c.points_obtenus, 0)),
      note_max: arrondi(bareme.reduce((s, b) => s + b.points, 0))
    };
  }
  return {
    criteres,
    note: criteres.reduce((s, c) => s + c.points_obtenus, 0),
    note_max: bareme.reduce((s, b) => s + b.points, 0),
    // Ancien barème et TD : l'IA d'évaluation n'écrit plus ces champs (vides par défaut).
    commentaire_pour_etudiant: (proposition && proposition.commentaire_pour_etudiant) || '',
    axes_progression: (proposition && proposition.axes_progression) || [],
    erreurs: (proposition && proposition.erreurs) || []
  };
}

function arrondi(x: number): number { return Math.round(x * 100) / 100; }

// Champs laissés par la conversion au barème papier (2026-12-19), reportés tels quels quand une
// pré-correction (relance forcée comprise) réécrit la fiche : sans eux, l'ancienne correction
// disparaîtrait de la fiche. correction_avant_relance : correction de l'enseignant (choix, statut,
// modifications) archivée quand une copie validée est remise à revalider pour une nouvelle
// pré-correction (relance du 2026-12-19 : erreurs par exercice).
const CHAMPS_CONVERSION = ['finale_avant_papier', 'conversion_papier', 'correction_avant_relance'];
export function traceConversion(dejaLa: Donnees | null | undefined): Donnees {
  const t: Donnees = {};
  if (!dejaLa) return t;
  CHAMPS_CONVERSION.forEach((k) => { if (dejaLa[k] !== undefined) t[k] = dejaLa[k]; });
  return t;
}

// ── TD : comparaison automatique des champs courts, puis l'IA pour le reste ──────────────────

const NATURES_TD = ['champ', 'long', 'capture', 'justification'];
const TYPES_IMAGE: Record<string, ImageCapture['type_mime']> = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };

function critereTd(b: Donnees): Critere {
  const c: Critere = { id: b.id, label: b.label, points: b.points, nature: NATURES_TD.indexOf(b.nature) !== -1 ? b.nature : 'champ' };
  if (b.attendu) c.attendu = String(b.attendu);
  return c;
}

// Chemin d'une capture déposée par uploadCapture : seul le dossier de cette copie est accepté.
function cheminCapture(copieId: string, chemin: any): string | null {
  if (typeof chemin !== 'string' || chemin.indexOf('devoir_td/' + copieId + '/') !== 0) return null;
  return TYPES_IMAGE[(chemin.split('.').pop() || '').toLowerCase()] ? chemin : null;
}

// null : aucune capture déposée ; 'illisible' : déposée mais impossible à télécharger.
async function lireCapture(copieId: string, valeur: any): Promise<{ type_mime: ImageCapture['type_mime']; contenu: Buffer } | 'illisible' | null> {
  const chemin = cheminCapture(copieId, valeur);
  if (!chemin) return null;
  try {
    const [contenu] = await stockage().bucket().file(chemin).download();
    return contenu.length ? { type_mime: TYPES_IMAGE[(chemin.split('.').pop() || '').toLowerCase()], contenu } : 'illisible';
  } catch (e) {
    console.warn('Capture illisible (' + chemin + ') : ' + (e as Error).message);
    return 'illisible';
  }
}

// Réponse de l'étudiant à un critère de TD : vide (capture : aucun fichier déposé) ou non.
function reponseTdVide(copieId: string, nature: string | undefined, valeur: any): boolean {
  if (nature === 'capture') return !cheminCapture(copieId, valeur);
  return !(typeof valeur === 'string' && valeur.trim());
}

interface PreparationTd { auto: Record<string, Donnees>; demande: Demande | null }

// Critères décidés par la comparaison automatique, et demande à l'IA pour les autres (null si
// tout est décidé). La demande ne porte que sur les critères non décidés ; les champs décidés y
// figurent en contexte (reponses_deja_notees), hors barème.
function decisionsAuto(pa: Donnees, bareme: Critere[], reponses: Donnees): { r: Donnees; auto: Record<string, Donnees> } {
  const r = DevoirTd.corrigerAuto(pa, reponses);
  const auto: Record<string, Donnees> = {};
  bareme.forEach((b) => {
    const dec = r.decides[b.id];
    if (!dec) return;
    auto[b.id] = {
      critere_id: b.id, label: b.label, points_obtenus: dec.points_obtenus, points_max: b.points, nature: b.nature,
      statut: dec.statut, justification: dec.justification,
      extrait_reponse: typeof reponses[b.id] === 'string' ? reponses[b.id].slice(0, 400) : '',
      incertain: false, source: 'auto'
    };
  });
  return { r, auto };
}

async function preparerTd(copieId: string, a: Donnees, pa: Donnees, bareme: Critere[], reponses: Donnees): Promise<PreparationTd> {
  const { r, auto } = decisionsAuto(pa, bareme, reponses);
  const restants = bareme.filter((b) => !auto[b.id]);
  if (!restants.length) return { auto, demande: null };

  // Champ « à voir » qui dépend d'une réponse précédente : l'IA reçoit la valeur amont saisie.
  const valeurs: Donnees = {};
  const depend: Donnees = pa.depend || {};
  const corrigePa: Donnees = pa.corrige || {};
  (r.a_voir as string[]).forEach((id) => {
    (depend[id] || []).forEach((amont: string) => {
      valeurs[amont] = { reponse_etudiant: typeof reponses[amont] === 'string' ? reponses[amont] : '', attendu: corrigePa[amont] === undefined ? '' : String(corrigePa[amont]) };
    });
  });
  const corrige: Donnees = {};
  restants.forEach((b) => { if (corrigePa[b.id] !== undefined) corrige[b.id] = corrigePa[b.id]; });
  const libelles: Record<string, string> = {};
  (a.blocs || []).forEach((b: Donnees) => { libelles[b.id] = b.label; });

  const reponse: Record<string, string> = {};
  const images: ImageCapture[] = [];
  const doutes: Record<string, string> = {};
  for (const b of restants) {
    if (b.nature === 'capture') {
      // Capture trop lourde ou illisible : pas d'image, un libellé qui le dit, critère incertain.
      const c = capturePourIa(b.id, b.attendu || b.label, await lireCapture(copieId, reponses[b.id]));
      reponse[b.id] = c.texte;
      if (c.image) images.push(c.image);
      if (c.doute) doutes[b.id] = c.doute;
    } else {
      reponse[b.id] = typeof reponses[b.id] === 'string' ? reponses[b.id] : '';
    }
  }
  const demande: Demande = {
    attribution_id: a.id, mode: 'td', enonce: texteEnonce(a.enonce), valeurs, corrige, bareme: restants,
    blocs: restants.map((b) => ({ id: b.id, label: libelles[b.id] || b.label })), reponse, images
  };
  if (Object.keys(doutes).length) demande.doutes = doutes;
  // Champs déjà notés par la comparaison automatique : hors barème, donnés en contexte pour que
  // l'IA juge les justifications au regard des valeurs qu'elles justifient.
  const dejaNotees: NonNullable<Demande['reponses_deja_notees']> = {};
  Object.keys(auto).forEach((id) => {
    dejaNotees[id] = { reponse: typeof reponses[id] === 'string' ? reponses[id] : '', verdict: auto[id].statut === 'valide' ? 'juste' : 'faux' };
  });
  if (Object.keys(dejaNotees).length) demande.reponses_deja_notees = dejaNotees;
  return { auto, demande };
}

// Finale d'une partie de TD : critères décidés automatiquement (marqués source « auto ») et
// critères de l'IA, dans l'ordre du barème complet.
function finaleTd(auto: Record<string, Donnees>, proposition: Donnees | null, bareme: Critere[]): Donnees {
  const f = finaleDepuis(proposition, bareme, true);
  f.criteres = f.criteres.map((c: Donnees) => auto[c.critere_id] ? Object.assign({}, auto[c.critere_id]) : c);
  f.note = arrondi(f.criteres.reduce((s: number, c: Donnees) => s + c.points_obtenus, 0));
  return f;
}

// Une erreur relevée dans plusieurs parties d'une même copie n'est pénalisée qu'une fois
// (DevoirTd.dedoublonner) : les points rendus sont consignés dans fiche.dedoublonnage, la sortie de
// l'IA (champ « ia ») n'est jamais touchée. Toutes les fiches comptées servent à repérer la première
// occurrence ; seules celles que l'enseignant n'a ni validées ni modifiées sont corrigées. Les points
// rendus lors d'un passage précédent sont d'abord repris : relancer donne le même résultat.
// Seule une erreur technique répétée est remboursée : jamais un critère dont la réponse est vide
// (capture : aucun fichier déposé) ni un critère que l'IA a jugé « absent ».
async function dedoublonnerCopie(copieId: string, copie: Donnees): Promise<void> {
  const docs = (await db().collection(COL.corrections).where('copie_id', '==', copieId).get()).docs;
  const modifiable = (f: Donnees) => f.statut !== 'validee' && !(f.modifications || []).length;
  const entrees = docs.map((doc) => {
    const f = doc.data();
    const finale: Donnees = JSON.parse(JSON.stringify(f.finale || { criteres: [] }));
    if (modifiable(f)) {
      (f.dedoublonnage || []).forEach((x: Donnees) => {
        const c = (finale.criteres || []).find((k: Donnees) => k.critere_id === x.critere_id);
        if (c && c.points_obtenus === x.apres) c.points_obtenus = x.avant;
      });
    }
    return { doc, f, entree: { attribution_id: f.attribution_id, rang: f.rang, finale, ia: f.ia } };
  }).filter((x) => x.f.compte_dans_note !== false);
  const changes: Donnees[] = DevoirTd.dedoublonner(entrees.map((x) => x.entree));
  const remboursable = (f: Donnees, ch: Donnees): boolean => {
    const crit = ((f.finale || {}).criteres || []).find((k: Donnees) => k.critere_id === ch.critere_id) || {};
    const valeur = (((copie.reponses || {})[f.attribution_id] || {}).blocs || {})[ch.critere_id];
    if (reponseTdVide(copieId, crit.nature, valeur)) return false;
    const parIa = ((f.ia || {}).criteres || []).find((k: Donnees) => k.critere_id === ch.critere_id);
    // « absent » contredit par des points (controler l'a signalé, critère incertain) : on ne
    // rembourse pas non plus ; c'est l'enseignant qui tranche ce critère.
    return !(parIa && parIa.statut === 'absent');
  };
  for (const x of entrees) {
    if (!modifiable(x.f)) continue;
    const finale = x.entree.finale;
    const dedoublonnage = changes.filter((ch) => ch.attribution_id === x.f.attribution_id && remboursable(x.f, ch)).map((ch) => {
      const c = finale.criteres.find((k: Donnees) => k.critere_id === ch.critere_id);
      c.points_obtenus = ch.apres;
      return { critere_id: ch.critere_id, etiquette: ch.etiquette, avant: ch.avant, apres: ch.apres, deja_comptee_dans: ch.deja_comptee_dans };
    });
    finale.note = arrondi(finale.criteres.reduce((s: number, k: Donnees) => s + k.points_obtenus, 0));
    if (stable(finale) === stable(x.f.finale) && stable(dedoublonnage) === stable(x.f.dedoublonnage || [])) continue;
    const avant = stable(x.f.finale);
    await db().runTransaction(async (tx) => {
      const frais = (await tx.get(x.doc.ref)).data() as Donnees;
      // Fiche modifiée entre-temps (enseignant, autre passage) : on n'écrase rien.
      if (!frais || !modifiable(frais) || stable(frais.finale) !== avant) return;
      tx.update(x.doc.ref, { finale, dedoublonnage, updated_at: FieldValue.serverTimestamp() });
    });
  }
}

// enParallele : commun.ts (partagé avec les suppressions de notes.ts).

// Exercices notés par défaut : ceux que l'étudiant a rendus. Un exercice invalidé (anti-triche)
// ou un remplacement annulé reste dans la copie, non noté : l'enseignant décide (§12).
function estNotable(copie: Donnees, a: Donnees): boolean {
  return a.statut === 'rendue' || (copie.statut === 'verrouillee' && a.statut === 'active');
}

// Pré-corrige une copie (un appel au modèle par exercice rendu). Lancement manuel par
// l'enseignant, copie par copie : le tableau de relecture enchaîne les copies et affiche
// l'avancement. sans_ia : prépare seulement les fiches de correction, à remplir à la main.
// immediat : pré-correction rapide même dans un devoir « économique » (pas de traitement groupé).
export const runPreCorrection = onCall({ region: REGION, secrets: [CLE_IA], timeoutSeconds: 540, memory: '512MiB', maxInstances: 5 }, async (req) => {
  await exigerEnseignant(req);
  const d = req.data || {};
  return preCorrigerCopie(texte(d.copie_id, 'copie_id'), { sansIa: d.sans_ia === true, forcer: d.forcer === true, immediat: d.immediat === true });
});

// Note sur 20 que donnerait la validation dans l'état actuel des fiches (même calcul que
// validateCorrection). Écrite dans la partie privée : jamais montrée à l'étudiant.
export async function ecrireNoteEstimee(copieId: string): Promise<number | null> {
  const fiches = (await db().collection(COL.corrections).where('copie_id', '==', copieId).get()).docs.map((doc) => doc.data());
  if (!fiches.length) return null;
  let note: number;
  if (fiches.some((f) => f.type === 'td')) {
    note = DevoirTd.noteTd(fiches).note;
  } else {
    note = noteDesFiches(fiches);
  }
  await db().collection(COL.prive).doc(copieId).set({ correction: { note_estimee: note } }, { merge: true });
  // Rangs de l'entraînement : le jeu ne casse jamais une note.
  try { await majRangCopie(copieId); } catch (e) { console.warn('rang : ' + (e as Error).message); }
  return note;
}

// Réserve la copie pour une pré-correction avec appels au modèle. 'en_cours' : une autre exécution
// la tient déjà ; 'en_lot' : un lot est parti pour elle (pré-correction économique), lu dans la même
// transaction pour qu'un double déclenchement ne soumette jamais un second lot (sauf immediat).
async function reserverCopie(copieId: string, immediat: boolean): Promise<'ok' | 'en_cours' | 'en_lot'> {
  const ref = db().collection(COL.prive).doc(copieId);
  return db().runTransaction(async (tx) => {
    const p = ((await tx.get(ref)).data() || {}) as Donnees;
    const pc = p.pre_correction || {};
    if (pc.etat === 'en_cours' && Date.now() - millis(pc.depuis) < RESERVATION_MS) return 'en_cours';
    if (pc.etat === 'en_lot' && !immediat) return 'en_lot';
    tx.set(ref, { pre_correction: { etat: 'en_cours', depuis: Timestamp.now(), message: null } }, { merge: true });
    return 'ok';
  });
}

// ── Une copie à pré-corriger, fiche par fiche ────────────────────────────────────────────────
// Le même code prépare et écrit les fiches, que la proposition vienne d'un appel immédiat ou d'un
// lot (pré-correction économique, relevé par le balayage) : archivage de la proposition précédente,
// coût, trace de la conversion au barème papier, priorité, tout est identique.

interface Bilan { corrigees: number; erreurs: number; vides: number; ignorees: number; preparees: number }
type Compte = keyof Bilan;

// Ce qui sert à toutes les fiches d'une copie, lu une fois.
interface Contexte {
  copieId: string;
  copie: Donnees;
  prive: Donnees;
  existantes: Record<string, Donnees>;
  consignes: EnVigueur;
  reglages: Reglages;
  forcer: boolean;
  sansIa: boolean;
  // Copie d'entraînement : classe et étudiant, pour le plafond de pré-corrections par étudiant.
  etudiantIa: EtudiantIa | null;
}

// Fiche prête à recevoir une proposition (demande à envoyer au modèle).
interface FichePrete {
  a: Donnees;
  ref: FirebaseFirestore.DocumentReference;
  dejaLa: Donnees | undefined;
  base: Donnees;
  bareme: Critere[];
  td: boolean;
  auto: Record<string, Donnees>;
  reponses: Donnees;
  demande: Demande;
}

// Consignes en vigueur (modifiées par l'enseignant, sinon celles d'origine) et réglages d'appel.
async function reglagesIa(sansIa: boolean): Promise<{ consignes: EnVigueur; reglages: Reglages }> {
  const cle = sansIa ? '' : CLE_IA.value();
  if (!sansIa && !cle) throw new HttpsError('failed-precondition', 'Le secret ANTHROPIC_API_KEY n\'est pas défini.');
  const consignes = await consignesEnVigueur();
  return { consignes, reglages: { cle, modele: modeleIa(), baseURL: urlDeTest(), systeme: { evaluation: consignes.evaluation.texte, td: consignes.td.texte } } };
}

async function lireContexte(copieId: string, copie: Donnees, o: { forcer: boolean; sansIa: boolean }): Promise<Contexte> {
  const prive = ((await db().collection(COL.prive).doc(copieId).get()).data() || {}) as Donnees;
  const existantes: Record<string, Donnees> = {};
  (await db().collection(COL.corrections).where('copie_id', '==', copieId).get()).docs.forEach((doc) => { existantes[doc.id] = doc.data(); });
  const { consignes, reglages } = await reglagesIa(o.sansIa);
  let etudiantIa: EtudiantIa | null = null;
  if (copie.type === 'entrainement' && copie.session_id && copie.etudiant_id && !o.sansIa) {
    const s = await db().collection(COL.sessions).doc(copie.session_id).get();
    const classeId = s.exists ? (s.data() as Donnees).classe_id : null;
    if (classeId) etudiantIa = { classeId, etudiantId: copie.etudiant_id };
  }
  return { copieId, copie, prive, existantes, consignes, reglages, forcer: o.forcer, sansIa: o.sansIa, etudiantIa };
}

// Prépare la fiche d'un exercice. { fait } : rien à demander au modèle (fiche déjà écrite ici, ou
// laissée telle quelle) ; { fiche } : la demande à envoyer.
async function preparerFiche(ctx: Contexte, a: Donnees): Promise<{ fait: Compte } | { fiche: FichePrete }> {
  const { copieId, copie, prive, consignes, forcer, sansIa } = ctx;
  const pa = (prive.attributions || {})[a.id];
  const ref = db().collection(COL.corrections).doc(a.id);
  const dejaLa = ctx.existantes[a.id];
  if (!pa) return { fait: 'ignorees' };
  const td = pa.type === 'td';
  // Question de cours : chaque élément porte le bloc (q1, q2, q3) où l'IA doit le chercher.
  // Barème papier (2026-12-18) : l'échelle de choix de chaque critère suit jusqu'à l'IA (ia.ts).
  const echelle = (b: Donnees) => b.echelle === 'oui_non' || b.echelle === 'paliers' ? { echelle: b.echelle } : {};
  const bareme: Critere[] = (pa.bareme || []).map((b: Donnees) => td ? critereTd(b) : b.nature === 'element'
    ? Object.assign({ id: b.id, label: b.label, points: b.points, nature: 'element', attendu: b.attendu || '' }, b.bloc ? { bloc: b.bloc } : {}, b.surlignage === true ? { surlignage: true } : {}, echelle(b))
    : Object.assign({ id: b.id, label: b.label, points: b.points }, echelle(b)));
  const base: Donnees = {
    session_id: copie.session_id, copie_id: copieId, etudiant_id: copie.etudiant_id, attribution_id: a.id,
    exercice_id: pa.exercice_id, rang: a.rang, statut_attribution: a.statut, updated_at: FieldValue.serverTimestamp(),
    // Pour le suivi par chapitre (panneau admin) : repris de l'exercice au moment du tirage.
    chapitre: pa.chapitre || null, titre: pa.titre || a.titre || '', type: pa.type || 'chiffre',
    // Onglet « Questions de cours » : 3 points (1 par question) au barème papier, ajoutés aux
    // exercices puis ramenés sur 20 (Moteur.noteSur20Papier) ; ancien barème : noteSur20Ponderee.
    cours: !!pa.cours
  };
  // TD : partie du sujet et partie bonus (ses points s'ajoutent sans compter dans le maximum).
  if (td) Object.assign(base, { partie: a.partie || null, bonus: !!pa.bonus });
  // Évaluation, entraînement : barème papier (choix par critère) ou ancien barème en points
  // (copie tirée avant le 2026-12-19, pas encore convertie). plafond : 6 pour un dossier.
  else {
    const papier = Moteur.estBaremePapier(bareme);
    Object.assign(base, { bareme_papier: papier, plafond: papier && typeof pa.plafond === 'number' ? pa.plafond : null });
  }
  // Fiche convertie au barème papier (scripts/devoir-convertir-papier.js) : l'ancienne correction
  // (finale_avant_papier) et la trace de conversion restent dans la fiche réécrite (spec §6.6).
  Object.assign(base, traceConversion(dejaLa));
  if (!estNotable(copie, a)) {
    // Exercice invalidé ou remplacement annulé : fiche créée, non notée par l'IA.
    if (!dejaLa) {
      await ref.set(Object.assign({}, base, {
        statut: 'non_notee', compte_dans_note: false, source: 'enseignant', ia: null, erreur_ia: null, prioritaire: false,
        finale: finaleDepuis(null, bareme, td), modifications: [], created_at: FieldValue.serverTimestamp()
      }));
    }
    return { fait: 'ignorees' };
  }
  // Ne jamais écraser le travail de l'enseignant : fiche validée ou déjà modifiée à la main.
  if (dejaLa && (dejaLa.statut === 'validee' || (dejaLa.modifications || []).length)) return { fait: 'ignorees' };
  // Déjà pré-corrigée : par l'IA, ou entièrement par la comparaison automatique. Une fiche TD
  // préparée « sans IA » (source « auto », des critères encore à 0 faute de jugement) reste à
  // juger : un passage avec l'IA la reprend.
  const toutAuto = (f: Donnees) => ((f.finale || {}).criteres || []).every((k: Donnees) => k.source === 'auto');
  if (dejaLa && (dejaLa.ia || (dejaLa.source === 'auto' && toutAuto(dejaLa))) && !forcer) return { fait: 'ignorees' };
  // Relance forcée : une proposition déjà faite avec les consignes en vigueur (texte et code) n'est
  // pas refaite (une reprise de la file après une panne ne paie pas deux fois la même fiche).
  if (forcer && dejaLa && dejaLa.ia && dejaLa.ia.version_prompt === (td ? consignes.td.version : consignes.evaluation.version) &&
    dejaLa.ia.version_code === (td ? VERSION_PROMPT_TD : VERSION_PROMPT)) return { fait: 'ignorees' };
  if (sansIa) {
    if (dejaLa) return { fait: 'ignorees' };
    // TD : la comparaison automatique est gratuite, elle s'applique aussi sans IA ; le reste
    // reste à 0 pour la correction manuelle.
    const auto = td ? decisionsAuto(pa, bareme, ((copie.reponses || {})[a.id] || {}).blocs || {}).auto : {};
    await ref.set(Object.assign({}, base, {
      statut: 'brouillon', compte_dans_note: true, source: Object.keys(auto).length ? 'auto' : 'enseignant', ia: null, erreur_ia: null, prioritaire: false,
      finale: td ? finaleTd(auto, null, bareme) : finaleDepuis(null, bareme, td), modifications: [], created_at: FieldValue.serverTimestamp()
    }));
    return { fait: 'preparees' };
  }
  const reponses: Donnees = ((copie.reponses || {})[a.id] || {}).blocs || {};
  let auto: Record<string, Donnees> = {};
  let demande: Demande;
  if (td) {
    const p = await preparerTd(copieId, a, pa, bareme, reponses);
    auto = p.auto;
    if (!p.demande) {
      // Tous les critères tranchés par la comparaison automatique : aucun appel à l'IA.
      await ref.set(Object.assign({}, base, {
        statut: 'brouillon', compte_dans_note: true, source: 'auto', ia: null, erreur_ia: null, prioritaire: false,
        finale: finaleTd(auto, null, bareme), modifications: [], created_at: FieldValue.serverTimestamp(),
        cout_ia: coutIaFiche(dejaLa && dejaLa.cout_ia, [])
      }));
      return { fait: 'corrigees' };
    }
    demande = p.demande;
  } else {
    demande = {
      attribution_id: a.id, enonce: a.enonce, valeurs: pa.valeurs || {}, corrige: pa.corrige || {}, bareme,
      blocs: (a.blocs || []).map((b: Donnees) => ({ id: b.id, label: b.label })),
      reponse: reponses
    };
    if (pa.cours) demande.cours = true;
    if (pa.dossier) demande.dossier = true;
    // Choix des données (2026-12-16) : passages de l'énoncé surlignés par l'étudiant, envoyés avec
    // sa copie (saveDraft, submitCopy). Copie tirée avant ce critère : rien n'est joint.
    if (bareme.some((b) => b.surlignage === true)) demande.surlignage = { passages: passagesSurlignes(copie, a.id) };
  }
  return { fiche: { a, ref, dejaLa, base, bareme, td, auto, reponses, demande } };
}

// Écrit la proposition d'une fiche (ou, sans proposition, la fiche « erreur IA » à corriger à la
// main). appels : appels facturés pour cette fiche dans ce passage. versionPrompt : version des
// consignes avec lesquelles la demande est partie (un lot a pu partir avant un changement).
async function ecrireProposition(ctx: Contexte, f: FichePrete, r: {
  proposition: Donnees | null; erreur: string | null; essais: number; modele: string; appels: AppelIa[]; versionPrompt?: string;
}): Promise<Compte> {
  const { td, bareme, auto, base, dejaLa } = f;
  const finale = (prop: Donnees | null) => td ? finaleTd(auto, prop, bareme) : finaleDepuis(prop, bareme);
  if (r.proposition) {
    await f.ref.set(Object.assign({}, base, {
      statut: 'brouillon', compte_dans_note: true, source: 'ia', erreur_ia: null, prioritaire: r.proposition.prioritaire,
      ia: Object.assign({}, r.proposition, {
        modele: r.modele, version_prompt: r.versionPrompt || (td ? ctx.consignes.td.version : ctx.consignes.evaluation.version),
        version_code: td ? VERSION_PROMPT_TD : VERSION_PROMPT, essais: r.essais, cree_a: Timestamp.now()
      }),
      ia_precedentes: archiverProposition(dejaLa),
      finale: finale(r.proposition), modifications: [], created_at: FieldValue.serverTimestamp(),
      cout_ia: coutIaFiche(dejaLa && dejaLa.cout_ia, r.appels)
    }));
    return 'corrigees';
  }
  // Statut « erreur IA » : la fiche existe, vide (TD : avec les critères décidés
  // automatiquement), pour une correction manuelle (§6). Les appels facturés y sont gardés.
  await f.ref.set(Object.assign({}, base, {
    statut: 'erreur_ia', compte_dans_note: true, source: 'enseignant', ia: null, erreur_ia: r.erreur, prioritaire: true,
    ia_precedentes: archiverProposition(dejaLa),
    finale: finale(null), modifications: [], created_at: FieldValue.serverTimestamp(),
    cout_ia: coutIaFiche(dejaLa && dejaLa.cout_ia, r.appels)
  }));
  return 'erreurs';
}

// Réponse laissée vide : proposition « réponse vide », sans aucun appel.
async function ecrireVide(ctx: Contexte, f: FichePrete): Promise<Compte> {
  const vide = correctionReponseVide(f.demande);
  // TD : des champs ont été remplis (et notés automatiquement), seul le reste est vide.
  if (f.td && Object.keys(f.auto).some((id) => !reponseTdVide(ctx.copieId, f.auto[id].nature, f.reponses[id]))) {
    vide.commentaire_pour_etudiant = 'Certaines réponses de cette partie n\'ont pas été saisies.';
  }
  return ecrireProposition(ctx, f, { proposition: vide, erreur: null, essais: 0, modele: 'aucun (réponse vide)', appels: [] });
}

// Pré-correction immédiate d'une fiche (un appel, un nouvel essai si la sortie est invalide, des
// reprises si l'API est passagèrement indisponible : chaque essai réserve son appel).
// dejaFactures : appels déjà payés pour cette fiche dans ce passage (résultat de lot inutilisable),
// gardés dans la fiche. Plafond du jour atteint : resource-exhausted, rien n'est écrit.
async function corrigerMaintenant(ctx: Contexte, f: FichePrete, dejaFactures: AppelIa[] = []): Promise<Compte> {
  const appels: AppelIa[] = dejaFactures.slice();
  const noter = async (appel: AppelIa) => { appels.push(appel); await noterAppelSession(ctx.copie.session_id, appel); };
  const r = await preCorriger(f.demande, async (dd) => {
    await reserverAppel(ctx.copie.type === 'entrainement', 1, ctx.etudiantIa);
    return appelerModele(ctx.reglages, dd, noter);
  });
  return ecrireProposition(ctx, f, { proposition: r.correction, erreur: r.erreur, essais: r.essais, modele: ctx.reglages.modele, appels });
}

// Fin du passage sur une copie : statut de la correction, note estimée, état « faite ».
async function terminerCopie(ctx: Contexte, bilan: Bilan): Promise<void> {
  const { copieId, prive, forcer, sansIa } = ctx;
  // Le statut de la copie n'est touché que si des fiches ont été écrites : relancer sur une copie
  // déjà validée ne lui retire pas sa validation.
  if (bilan.corrigees + bilan.erreurs + bilan.preparees > 0 || !prive.correction) {
    const corr: Donnees = { statut: 'pre_corrigee', note_finale: null, pre_corrigee_a: FieldValue.serverTimestamp() };
    // Relance forcée (2026-12-18) : la note estimée d'avant reste lisible à côté de la nouvelle.
    if (forcer && !sansIa && prive.correction && typeof prive.correction.note_estimee === 'number') {
      corr.note_estimee_precedente = prive.correction.note_estimee;
      corr.relancee_a = FieldValue.serverTimestamp();
    }
    await db().collection(COL.prive).doc(copieId).set({ correction: corr, updated_at: FieldValue.serverTimestamp() }, { merge: true });
  }
  if (!sansIa) await ecrireNoteEstimee(copieId);
  if (!sansIa) await db().collection(COL.prive).doc(copieId).set({ pre_correction: { etat: 'faite', depuis: null, lot_id: null, maj_a: FieldValue.serverTimestamp() } }, { merge: true });
}

// Devoir à pré-correction « économique » (traitement groupé, moitié prix) : évaluations seulement.
// Entraînement et TD restent immédiats.
async function estEconomique(copie: Donnees): Promise<boolean> {
  if (copie.type === 'td' || copie.type === 'entrainement' || !copie.session_id) return false;
  const s = await db().collection(COL.sessions).doc(copie.session_id).get();
  const session = (s.data() || {}) as Donnees;
  return session.type !== 'td' && session.type !== 'entrainement' && session.pre_correction_mode === 'economique';
}

// Pré-corrige les fiches données tout de suite ; s'arrête au plafond du jour (resource-exhausted).
async function corrigerToutDeSuite(ctx: Contexte, fiches: FichePrete[], bilan: Bilan): Promise<void> {
  let quota: unknown = null;
  await enParallele(fiches.map((f) => async () => {
    if (quota) return;
    try {
      bilan[await corrigerMaintenant(ctx, f)]++;
    } catch (e) {
      if ((e as Donnees).code !== 'resource-exhausted') throw e;
      quota = e;
    }
  }), PARALLELE);
  if (quota) throw quota;
}

// Pré-corrige une copie. Appelée par runPreCorrection (bouton) et par la file d'attente
// (functions/src/file.ts). La fonction appelante doit porter le secret ANTHROPIC_API_KEY.
// Devoir « économique » (hors « Corriger à la main » et hors immediat) : les fiches sont préparées
// de la même façon, les réponses vides écrites tout de suite, le reste part en un lot ; la copie
// passe « en_lot » et le balayage écrira les fiches au retour du lot (releverLots).
export async function preCorrigerCopie(copieId: string, o: { sansIa?: boolean; forcer?: boolean; immediat?: boolean }): Promise<Donnees> {
  const sansIa = o.sansIa === true;
  const forcer = o.forcer === true;
  const copieRef = db().collection(COL.copies).doc(copieId);
  let cs = await copieRef.get();
  if (!cs.exists) throw new HttpsError('not-found', 'Copie introuvable.');
  if (estActive(cs.data() as Donnees)) {
    await finaliserExpirees((cs.data() as Donnees).session_id, false, 'temps écoulé');
    cs = await copieRef.get();
    if (!cs.exists) throw new HttpsError('not-found', 'Copie introuvable.');
  }
  const copie = cs.data() as Donnees;
  if (estActive(copie)) throw new HttpsError('failed-precondition', 'Cette copie est encore en cours : attendez le rendu ou fermez la session.');
  const ctx = await lireContexte(copieId, copie, { forcer, sansIa });
  const prive = ctx.prive;
  if (prive.correction && prive.correction.statut === 'validee' && !forcer) {
    return { corrigees: 0, erreurs: 0, vides: 0, ignorees: (copie.attributions || []).length, deja_validee: true };
  }
  const bilan: Bilan = { corrigees: 0, erreurs: 0, vides: 0, ignorees: 0, preparees: 0 };
  // Copie dont un lot est déjà parti : le balayage écrira ses fiches ; rien à refaire ni à repayer.
  if (!sansIa && o.immediat !== true && prive.pre_correction && prive.pre_correction.etat === 'en_lot') {
    return Object.assign(bilan, { deja_en_lot: true });
  }
  const economique = !sansIa && o.immediat !== true && await estEconomique(copie);
  if (!sansIa) {
    const reservee = await reserverCopie(copieId, o.immediat === true);
    if (reservee === 'en_cours') return Object.assign(bilan, { deja_en_cours: true });
    if (reservee === 'en_lot') return Object.assign(bilan, { deja_en_lot: true });
  }
  // Plafond du jour atteint en cours de copie : les exercices restants ne reçoivent pas de fiche
  // en erreur, la copie reste « à pré-corriger » et l'appelant reçoit resource-exhausted.
  try {
    let quota: unknown = null;
    const enLot: FichePrete[] = [];
    await enParallele((copie.attributions || []).map((a: Donnees) => async () => {
      const p = await preparerFiche(ctx, a);
      if ('fait' in p) { bilan[p.fait]++; return; }
      if (reponseVide(p.fiche.demande)) {
        bilan[await ecrireVide(ctx, p.fiche)]++;
        bilan.vides++;
        return;
      }
      if (economique) { enLot.push(p.fiche); return; }
      if (quota) return;
      try {
        bilan[await corrigerMaintenant(ctx, p.fiche)]++;
      } catch (e) {
        if ((e as Donnees).code !== 'resource-exhausted') throw e;
        quota = e;
      }
    }), PARALLELE);
    if (quota) throw quota;
    if (enLot.length) {
      if (await envoyerEnLot(ctx, enLot)) return Object.assign(bilan, { en_lot: enLot.length });
      await corrigerToutDeSuite(ctx, enLot, bilan);
    }
    // TD : une fois toutes les parties traitées, une erreur répétée d'une partie à l'autre n'est
    // pénalisée qu'une fois.
    if (copie.type === 'td' && !sansIa) await dedoublonnerCopie(copieId, copie);
    await terminerCopie(ctx, bilan);
    return bilan;
  } catch (e) {
    // Réservation rendue : la file (ou le bouton) pourra reprendre cette copie.
    if (!sansIa) await db().collection(COL.prive).doc(copieId).set({ pre_correction: { etat: 'interrompue', depuis: null, maj_a: FieldValue.serverTimestamp() } }, { merge: true });
    throw e;
  }
}

// Pré-correction économique : les demandes de la copie partent en un lot. Une réservation d'appel
// par demande, prise avant l'envoi (plafond du jour : resource-exhausted, la copie repasse en file
// et attend le lendemain). true : lot parti, copie « en_lot » ; false : envoi refusé (panne, lot
// trop gros…), l'appelant pré-corrige tout de suite.
async function envoyerEnLot(ctx: Contexte, fiches: FichePrete[]): Promise<boolean> {
  await reserverAppel(false, fiches.length);
  let batchId: string;
  try {
    batchId = await soumettreLot(ctx.reglages, fiches.map((f) => f.demande));
  } catch (e) {
    console.warn('[devoir] lot refusé pour la copie ' + ctx.copieId + ', pré-correction immédiate : ' + messageErreurApi(e));
    // Réservations rendues : la pré-correction immédiate réserve ses propres appels.
    await reserverAppel(false, -fiches.length);
    return false;
  }
  // Document du lot écrit avant l'état « en_lot » : une copie « en_lot » a toujours son lot.
  const lotRef = db().collection(COL.lots).doc();
  await lotRef.set({
    batch_id: batchId, copie_id: ctx.copieId, session_id: ctx.copie.session_id, attributions: fiches.map((f) => f.a.id),
    cree_a: Timestamp.now(), etat: 'en_cours', depuis: null, essais: 0,
    forcer: ctx.forcer, modele: ctx.reglages.modele, version_prompt: ctx.consignes.evaluation.version
  });
  await db().collection(COL.prive).doc(ctx.copieId).set({
    pre_correction: { etat: 'en_lot', depuis: null, lot_id: lotRef.id, message: null, maj_a: FieldValue.serverTimestamp() }
  }, { merge: true });
  return true;
}

// ── Relevé des lots (pré-correction économique), à chaque balayage ───────────────────────────
//   devoir_lots/{id} : { batch_id, copie_id, session_id, attributions, cree_a, etat, depuis, essais,
//                        forcer, modele, version_prompt }
//     etat : en_cours (à relire) · traitement (un balayage le tient, depuis)
// Collection serveur seule : aucune règle Firestore ne l'ouvre.
// Lot terminé : chaque résultat valide passe par validerSortie / controler et la même écriture de
// fiche qu'un appel immédiat ; un résultat en erreur, une sortie invalide, un lot expiré ou introuvable
// → la fiche est refaite en appel immédiat. Lot sans fin après 24 h : annulé, fiches refaites en
// immédiat. Puis statut de la copie, note estimée, état « faite », document du lot supprimé.
// Une copie ne reste jamais « en lot » : trois relevés en échec → état « echec » (à relancer).
export const LOT_MAX_MS = 24 * 3600000;
const LOT_TENU_MS = 10 * 60000;   // un balayage interrompu rend le lot au bout de 10 min
const LOT_ESSAIS_MAX = 3;

// Relit tous les lots en cours. limiteMs : pas de nouveau lot entamé au-delà (durée du balayage).
export async function releverLots(limiteMs = 6 * 60000): Promise<{ lus: number; termines: number }> {
  const debut = Date.now();
  const docs = (await db().collection(COL.lots).get()).docs;
  let lus = 0;
  let termines = 0;
  for (const doc of docs) {
    if (Date.now() - debut > limiteMs) break;
    lus++;
    if (await releverLot(doc.id)) termines++;
  }
  return { lus, termines };
}

// Prend le lot dans une transaction : deux balayages simultanés ne le traitent pas deux fois.
async function prendreLot(ref: FirebaseFirestore.DocumentReference): Promise<Donnees | null> {
  return db().runTransaction(async (tx) => {
    const s = await tx.get(ref);
    if (!s.exists) return null;
    const l = s.data() as Donnees;
    if (l.etat === 'traitement' && Date.now() - millis(l.depuis) < LOT_TENU_MS) return null;
    tx.update(ref, { etat: 'traitement', depuis: Timestamp.now() });
    return l;
  });
}

// Annule un lot abandonné (copie supprimée, relevé en échec) : ce qui n'est pas encore traité n'est
// pas facturé. Un lot déjà terminé refuse l'annulation : sans conséquence.
async function annulerSansErreur(lot: Donnees): Promise<void> {
  try {
    const { reglages } = await reglagesIa(false);
    await annulerLot(Object.assign({}, reglages, { modele: lot.modele || reglages.modele }), lot.batch_id);
  } catch (e) {
    console.warn('[devoir] annulation du lot ' + lot.batch_id + ' : ' + messageErreurApi(e));
  }
}

async function rendreLot(ref: FirebaseFirestore.DocumentReference, essais: number | null): Promise<void> {
  const maj: Donnees = { etat: 'en_cours', depuis: null, vu_a: Timestamp.now() };
  if (essais !== null) maj.essais = essais;
  try { await ref.update(maj); } catch (e) { /* lot déjà supprimé */ }
}

// true : lot terminé (fiches écrites, document supprimé).
export async function releverLot(lotId: string): Promise<boolean> {
  const ref = db().collection(COL.lots).doc(lotId);
  const lot = await prendreLot(ref);
  if (!lot) return false;
  try {
    const cs = await db().collection(COL.copies).doc(lot.copie_id).get();
    // Copie supprimée entre-temps (note, devoir, étudiant ou classe effacés) : le lot part, sans rien recréer.
    if (!cs.exists) { await annulerSansErreur(lot); await ref.delete(); return true; }
    const ctx = await lireContexte(lot.copie_id, cs.data() as Donnees, { forcer: lot.forcer === true, sansIa: false });
    const reglagesLot: Reglages = Object.assign({}, ctx.reglages, { modele: lot.modele || ctx.reglages.modele });
    const vieux = Date.now() - millis(lot.cree_a) >= LOT_MAX_MS;
    let resultats: ResultatLot[] | null = null;
    try {
      const lu = await lireLot(reglagesLot, lot.batch_id);
      if (lu.termine) resultats = lu.resultats;
    } catch (e) {
      // Lot introuvable : rien à attendre. Autre panne : nouvelle lecture au prochain balayage.
      if ((e as Donnees).status !== 404 && !vieux) {
        console.warn('[devoir] lot ' + lot.batch_id + ' illisible : ' + messageErreurApi(e));
        await rendreLot(ref, null);
        return false;
      }
      resultats = [];
    }
    if (!resultats) {
      if (!vieux) { await rendreLot(ref, null); return false; }
      // Lot sans fin : annulé, toutes ses fiches refaites en appel immédiat.
      try { await annulerLot(reglagesLot, lot.batch_id); } catch (e) { console.warn('[devoir] annulation du lot ' + lot.batch_id + ' : ' + messageErreurApi(e)); }
      resultats = [];
    }
    await ecrireResultats(ctx, ref, lot, resultats);
    await ref.delete();
    return true;
  } catch (e) {
    const err = e as Donnees;
    if (err.code === 'resource-exhausted') {
      // Plafond du jour atteint pendant les reprises : le lot sera relu (les fiches déjà écrites
      // sont sautées), sans compter un essai.
      await rendreLot(ref, null);
      return false;
    }
    console.error('[devoir] relevé du lot ' + lot.batch_id + ' en échec :', err);
    const essais = (lot.essais || 0) + 1;
    if (essais < LOT_ESSAIS_MAX) { await rendreLot(ref, essais); return false; }
    // Abandon : la copie ne reste pas « en lot », l'enseignant la relance ou la corrige à la main.
    const message = 'Pré-correction interrompue trois fois : relancez-la ou corrigez à la main.';
    await annulerSansErreur(lot);
    await ref.delete();
    if ((await db().collection(COL.copies).doc(lot.copie_id).get()).exists) {
      await db().collection(COL.prive).doc(lot.copie_id).set({ pre_correction: { etat: 'echec', message, depuis: null, lot_id: null, maj_a: FieldValue.serverTimestamp() } }, { merge: true });
    }
    return false;
  }
}

// Écrit les fiches d'un lot terminé (ou abandonné : resultats vide → tout en immédiat).
async function ecrireResultats(ctx: Contexte, lotRef: FirebaseFirestore.DocumentReference, lot: Donnees, resultats: ResultatLot[]): Promise<void> {
  const parId: Record<string, ResultatLot> = {};
  resultats.forEach((r) => { parId[r.custom_id] = r; });
  const bilan: Bilan = { corrigees: 0, erreurs: 0, vides: 0, ignorees: 0, preparees: 0 };
  const ids: string[] = Array.isArray(lot.attributions) ? lot.attributions : [];
  let quota: unknown = null;
  await enParallele(ids.map((attId, i) => async () => {
    const cle = idRequete(attId, i);
    const r = parId[cle] || null;
    const a = (ctx.copie.attributions || []).find((x: Donnees) => x.id === attId);
    // Appel payé du lot : porté au coût de la séance une seule fois (liste « comptes » du lot).
    const compter = async () => { if (r && r.appel) await noterAppelLot(lotRef, cle, ctx.copie.session_id, r.appel); };
    // Résultat sauté (exercice disparu, fiche validée, modifiée à la main, déjà pré-corrigée entre-temps
    // ou écrite par un relevé interrompu) : l'appel du lot a été payé, il est compté quand même.
    const sauter = async (compte: Compte) => { bilan[compte]++; await compter(); };
    if (!a) { await sauter('ignorees'); return; }
    // Même préparation qu'au départ : une fiche validée, modifiée à la main ou déjà pré-corrigée
    // entre-temps (pré-correction « tout de suite ») n'est pas réécrite.
    const p = await preparerFiche(ctx, a);
    if ('fait' in p) { await sauter(p.fait); return; }
    const f = p.fiche;
    if (reponseVide(f.demande)) { bilan[await ecrireVide(ctx, f)]++; bilan.vides++; return; }
    const facture = r && r.appel ? [r.appel] : [];
    if (r && r.texte !== null) {
      const v = validerSortie(r.texte, f.demande);
      if (v.ok) {
        bilan[await ecrireProposition(ctx, f, {
          proposition: controler(v.correction, f.demande), erreur: null, essais: 1, modele: lot.modele || ctx.reglages.modele,
          appels: facture, versionPrompt: lot.version_prompt || undefined
        })]++;
        await compter();
        return;
      }
    }
    // Requête en erreur, sortie invalide ou absente : la fiche est refaite tout de suite.
    if (quota) return;
    try {
      bilan[await corrigerMaintenant(ctx, f, facture)]++;
    } catch (e) {
      if ((e as Donnees).code !== 'resource-exhausted') throw e;
      quota = e;
      return;
    }
    // Appel du lot payé mais inutilisable : compté sur la séance une fois la fiche écrite.
    await compter();
  }), PARALLELE);
  if (quota) throw quota;
  await terminerCopie(ctx, bilan);
}

// Fiche au barème papier : écrite ainsi par la pré-correction depuis le 2026-12-19, ou convertie
// (scripts/devoir-convertir-papier.js). Ses critères se corrigent par un choix, pas par des points.
function fichePapier(f: Donnees): boolean {
  return f.bareme_papier === true;
}

// Plafond d'une fiche (dossier : 6), lu sur la fiche ou, à défaut, sur sa correction finale.
function plafondDe(f: Donnees): number | null {
  if (typeof f.plafond === 'number' && f.plafond > 0) return f.plafond;
  const p = f.finale && f.finale.plafond;
  return typeof p === 'number' && p > 0 ? p : null;
}

// Critère d'une fiche papier corrigé par un choix de l'enseignant : choix validé contre l'échelle
// du critère, points recalculés. false : même choix que celui enregistré, rien n'est touché.
function appliquerChoix(cible: Donnees, x: Donnees): boolean {
  const possibles: string[] = (Moteur.ECHELLES as Record<string, string[]>)[cible.echelle] || [];
  if (!possibles.length) throw new HttpsError('failed-precondition', '« ' + cible.label + ' » : critère sans échelle de choix (fiche à convertir).');
  if (typeof x.choix !== 'string' || possibles.indexOf(x.choix) === -1) {
    throw new HttpsError('invalid-argument', '« ' + cible.label + ' » : choix attendu parmi ' + possibles.join(', ') + '.');
  }
  if (x.choix === cible.choix) return false;
  cible.choix = x.choix;
  cible.points_obtenus = Moteur.pointsDuChoix(x.choix, { points: cible.points_max, echelle: cible.echelle });
  return true;
}

// Critère d'un TD ou d'une ancienne fiche (barème en points) : points saisis entre 0 et le maximum.
function appliquerPoints(cible: Donnees, x: Donnees): boolean {
  if (typeof x.points_obtenus !== 'number' || !isFinite(x.points_obtenus) || x.points_obtenus < 0 || x.points_obtenus > cible.points_max) {
    throw new HttpsError('invalid-argument', '« ' + cible.label + ' » : entre 0 et ' + cible.points_max + ' points.');
  }
  // Même valeur que celle enregistrée (à l'arrondi près) : le critère n'est pas touché.
  if (Math.abs(x.points_obtenus - (cible.points_obtenus || 0)) < 0.005) return false;
  cible.points_obtenus = Math.round(x.points_obtenus * 100) / 100;
  return true;
}

// Modification manuelle d'une fiche. La proposition de l'IA (champ « ia ») n'est jamais
// réécrite ; chaque modification est ajoutée à l'historique avec l'état précédent.
// Fiche papier (2026-12-19) : criteres = [{ critere_id, choix }] ; commentaire et axes ignorés.
// TD et anciennes fiches : criteres = [{ critere_id, points_obtenus }], commentaire, axes.
// vue_le (facultatif) : millisecondes de updated_at de la fiche telle que le client l'a vue
// (téléphone hors connexion). Fiche modifiée depuis : la modification est appliquée quand même
// (la plus récente gagne) et la réponse porte conflit: true, pour que la page le signale.
// maj_le : millisecondes de updated_at après l'appel (valeur actuelle si rien n'a changé), à
// renvoyer en vue_le à l'enregistrement suivant de la même fiche.
// Exception (revue du 2026-12-19) : fiche modifiée depuis ET copie validée (une validation faite
// ailleurs après la lecture du client) → refus failed-precondition, rien n'est écrit : un choix
// resté en file sur le téléphone ne retire pas une note validée que l'enseignant n'a jamais vue.
export const saveCorrection = onCall({ region: REGION, maxInstances: 10 }, async (req) => {
  if (estReveil(req)) return REVEIL;   // réveil anticipé du panneau enseignant (devoirAdmin.js)
  const uid = await exigerEnseignant(req);
  const d = req.data || {};
  const attributionId = texte(d.attribution_id, 'attribution_id');
  if (d.vue_le !== undefined && d.vue_le !== null && (typeof d.vue_le !== 'number' || !isFinite(d.vue_le))) {
    throw new HttpsError('invalid-argument', 'vue_le : date en millisecondes attendue.');
  }
  const vueLe: number | null = typeof d.vue_le === 'number' ? d.vue_le : null;
  const ref = db().collection(COL.corrections).doc(attributionId);
  let copieId = '';
  let inchangee = false;
  const resultat = await db().runTransaction(async (tx) => {
    inchangee = false;
    const snap = await tx.get(ref);
    if (!snap.exists) throw new HttpsError('not-found', 'Fiche de correction introuvable : lancez d\'abord la pré-correction (automatique ou à la main).');
    const c = snap.data() as Donnees;
    copieId = c.copie_id;
    const papier = fichePapier(c);
    // Millisecondes entières des deux côtés : le navigateur lit updated_at à la milliseconde.
    const conflit = vueLe !== null && Math.floor(millis(c.updated_at)) > Math.floor(vueLe);
    // Copie déjà publiée (TD) : l'étudiant garde l'ancien retour jusqu'à la prochaine
    // publication ; la marque « retour_obsolete » le signale à l'enseignant.
    const copieLue = await tx.get(db().collection(COL.copies).doc(c.copie_id));
    const publiee = copieLue.exists && !!(copieLue.data() as Donnees).retour;
    const finale: Donnees = JSON.parse(JSON.stringify(c.finale));
    if (d.criteres !== undefined) {
      if (!Array.isArray(d.criteres)) throw new HttpsError('invalid-argument', 'criteres : liste attendue.');
      let pointsChanges = false;
      d.criteres.forEach((x: Donnees) => {
        const cible = finale.criteres.find((k: Donnees) => k.critere_id === (x && x.critere_id));
        if (!cible) throw new HttpsError('invalid-argument', 'Critère inconnu du barème.');
        if (papier ? appliquerChoix(cible, x) : appliquerPoints(cible, x)) pointsChanges = true;
      });
      if (pointsChanges) finale.note = Math.round(finale.criteres.reduce((s: number, k: Donnees) => s + k.points_obtenus, 0) * 100) / 100;
    }
    if (d.commentaire_pour_etudiant !== undefined && !papier) {
      if (typeof d.commentaire_pour_etudiant !== 'string' || d.commentaire_pour_etudiant.length > 4000) throw new HttpsError('invalid-argument', 'Commentaire trop long.');
      finale.commentaire_pour_etudiant = d.commentaire_pour_etudiant;
    }
    if (d.axes_progression !== undefined && !papier) {
      if (!Array.isArray(d.axes_progression) || d.axes_progression.length > 20) throw new HttpsError('invalid-argument', 'axes_progression : liste attendue.');
      finale.axes_progression = d.axes_progression.map((x: Donnees) => ({
        axe: String((x && x.axe) || '').slice(0, 300), action_concrete: String((x && x.action_concrete) || '').slice(0, 600)
      })).filter((x: Donnees) => x.axe || x.action_concrete);
    }
    const compte = d.compte_dans_note === undefined ? c.compte_dans_note : d.compte_dans_note === true;
    // Fiche envoyée identique à celle enregistrée : rien n'est écrit. Une copie validée garde sa
    // validation et sa note finale (avant le 2026-12-15, elle repassait « pré-corrigée », note effacée).
    if (stable(finale) === stable(c.finale) && compte === c.compte_dans_note) {
      inchangee = true;
      return { note: c.finale.note, note_max: c.finale.note_max, statut: c.statut, inchangee: true, conflit, maj_le: Math.floor(millis(c.updated_at)) };
    }
    if (conflit) {
      let validee = c.statut === 'validee';
      if (!validee) {
        const pv = await tx.get(db().collection(COL.prive).doc(c.copie_id));
        validee = pv.exists && ((pv.data() as Donnees).correction || {}).statut === 'validee';
      }
      if (validee) {
        throw new HttpsError('failed-precondition', 'Copie validée entre-temps sur un autre appareil : ce choix n\'est pas enregistré, la note validée reste. Rouvrez la copie pour la modifier.');
      }
    }
    // État précédent de chaque critère ; fiche papier : son choix aussi (null : pas encore choisi).
    const avantCritere = (k: Donnees): Donnees => papier
      ? { critere_id: k.critere_id, points_obtenus: k.points_obtenus, choix: typeof k.choix === 'string' ? k.choix : null }
      : { critere_id: k.critere_id, points_obtenus: k.points_obtenus };
    const modification: Donnees = {
      a: Timestamp.now(), par: uid,
      avant: { note: c.finale.note, criteres: c.finale.criteres.map(avantCritere), compte_dans_note: c.compte_dans_note },
      apres: { note: finale.note, compte_dans_note: compte }
    };
    if (conflit) modification.conflit = true;
    // Horodatage fixé ici plutôt que serverTimestamp : il est renvoyé (maj_le) pour que le client
    // enchaîne ses enregistrements en file avec vue_le = maj_le, sans faux conflit.
    const maj = Timestamp.now();
    tx.update(ref, {
      finale, compte_dans_note: compte, source: 'enseignant',
      // Une fiche modifiée repasse en brouillon : la copie devra être validée de nouveau.
      statut: 'brouillon',
      modifications: (c.modifications || []).concat([modification]).slice(-MODIFICATIONS_GARDEES),
      updated_at: maj
    });
    const correction: Donnees = {};
    if (c.statut === 'validee') Object.assign(correction, { statut: 'pre_corrigee', note_finale: null });
    if (publiee) correction.retour_obsolete = true;
    if (Object.keys(correction).length) tx.set(db().collection(COL.prive).doc(c.copie_id), { correction }, { merge: true });
    return { note: finale.note, note_max: finale.note_max, statut: 'brouillon', conflit, maj_le: Math.floor(maj.toMillis()) };
  });
  if (!inchangee) await ecrireNoteEstimee(copieId);
  return resultat;
});

// Lignes de note des fiches comptées d'une copie au barème papier : un dossier (plafond 6) est
// ramené sur son plafond. Points et maximum après plafond, au centième.
function lignesPapier(fiches: Donnees[]): { points: number; max: number }[] {
  return fiches.filter((f) => f.compte_dans_note && f.finale).map((f) => {
    const points = f.finale.note || 0;
    const max = f.finale.note_max || 0;
    const plafond = plafondDe(f);
    return plafond && max > 0 ? { points: arrondi(points * plafond / max), max: plafond } : { points, max };
  });
}

// Note d'une copie d'évaluation d'après ses fiches comptées. Barème papier (2026-12-19) : somme des
// points des exercices (dossier ramené sur 6) ramenée sur 20 au demi-point (Moteur.noteSur20Papier).
// Ancien barème en points : l'onglet « Questions de cours » pèse 3 sur 20, les exercices 17 ; sans
// lui, points / maximum ramenés sur 20 au demi-point (Moteur.noteSur20Ponderee).
export function noteDesFiches(fiches: Donnees[]): number {
  if (fiches.some(fichePapier)) {
    return Moteur.noteSur20Papier(fiches.filter((f) => f.compte_dans_note && f.finale)
      .map((f) => ({ points: f.finale.note, max: f.finale.note_max, plafond: plafondDe(f) })), ARRONDI_NOTE);
  }
  return Moteur.noteSur20Ponderee(fiches.filter((f) => f.compte_dans_note && f.finale)
    .map((f) => ({ points: f.finale.note, max: f.finale.note_max, cours: f.cours === true })), ARRONDI_NOTE);
}

// Valide la correction d'une copie : toutes ses fiches deviennent « validée » et la note finale
// (sur 20, arrondie au demi-point) est calculée sur les exercices pris en compte.
// Lecture et écritures dans une même transaction (2026-12-15) : une saveCorrection arrivée entre la
// lecture des fiches et l'écriture de la note ne peut plus être écrasée par une validation calculée
// sur l'ancienne fiche ; Firestore rejoue alors la validation sur les fiches à jour.
// note_attendue (facultatif, 2026-12-19) : note sur 20 que l'enseignant a vue au récap (téléphone,
// validation mise en file). Note calculée différente (fiches changées ailleurs depuis) : refus
// failed-precondition, rien n'est validé. Sans note_attendue : comportement inchangé (ordinateur).
export const validateCorrection = onCall({ region: REGION, maxInstances: 10 }, async (req) => {
  if (estReveil(req)) return REVEIL;   // réveil anticipé du panneau enseignant (devoirAdmin.js)
  const uid = await exigerEnseignant(req);
  const copieId = texte((req.data || {}).copie_id, 'copie_id');
  const na = (req.data || {}).note_attendue;
  if (na !== undefined && na !== null && (typeof na !== 'number' || !isFinite(na))) {
    throw new HttpsError('invalid-argument', 'note_attendue : nombre attendu.');
  }
  const noteAttendue: number | null = typeof na === 'number' ? na : null;
  const copieRef = db().collection(COL.copies).doc(copieId);
  const cs = await copieRef.get();
  if (!cs.exists) throw new HttpsError('not-found', 'Copie introuvable.');
  if (estActive(cs.data() as Donnees)) throw new HttpsError('failed-precondition', 'Cette copie est encore en cours.');
  const resultat = await db().runTransaction(async (tx) => {
    const lue = await tx.get(copieRef);
    if (!lue.exists) throw new HttpsError('not-found', 'Copie introuvable.');
    const copie = lue.data() as Donnees;
    if (estActive(copie)) throw new HttpsError('failed-precondition', 'Cette copie est encore en cours.');
    const fiches = await tx.get(db().collection(COL.corrections).where('copie_id', '==', copieId));
    const parId: Record<string, Donnees> = {};
    fiches.docs.forEach((doc) => { parId[doc.id] = doc.data(); });
    const manquantes = (copie.attributions || []).filter((a: Donnees) => estNotable(copie, a) && !parId[a.id]);
    if (manquantes.length) throw new HttpsError('failed-precondition', 'Tous les exercices rendus doivent avoir une fiche de correction : lancez la pré-correction (automatique ou à la main).');
    const enErreur = fiches.docs.filter((doc) => doc.data().statut === 'erreur_ia');
    if (enErreur.length) throw new HttpsError('failed-precondition', enErreur.length + ' exercice(s) en erreur de pré-correction : corrigez-les à la main avant de valider.');

    let points = 0;
    let max = 0;
    const lues = fiches.docs.map((doc) => doc.data());
    fiches.docs.forEach((doc) => {
      const f = doc.data();
      if (f.compte_dans_note) { points += f.finale.note; max += f.finale.note_max; }
      tx.update(doc.ref, { statut: 'validee', validee_a: FieldValue.serverTimestamp(), validee_par: uid, updated_at: FieldValue.serverTimestamp() });
    });
    // Barème papier : points et maximum après plafond (dossier ramené sur 6), ceux de la note sur 20.
    if (lues.some(fichePapier)) {
      const lignes = lignesPapier(lues);
      points = arrondi(lignes.reduce((t, l) => t + l.points, 0));
      max = arrondi(lignes.reduce((t, l) => t + l.max, 0));
    }
    // Ancien barème : questions de cours 3 sur 20, exercices 17 (sans partie cours, 20 × points / max).
    let note = noteDesFiches(lues);
    // TD : les fiches « bonus » ajoutent leurs points sans compter dans le maximum ; note plafonnée à 20.
    if (copie.type === 'td') {
      const r = DevoirTd.noteTd(fiches.docs.map((doc) => doc.data()));
      note = r.note; points = r.points; max = r.points_max;
    }
    if (noteAttendue !== null && Math.abs(note - noteAttendue) > 0.001) {
      const fr = (n: number) => String(n).replace('.', ',');
      throw new HttpsError('failed-precondition', 'La note a changé depuis le récap (' + fr(noteAttendue) + ' / 20 vue, ' + fr(note) +
        ' / 20 maintenant) : copie non validée. Revoyez le récap.');
    }
    tx.set(db().collection(COL.prive).doc(copieId), {
      correction: { statut: 'validee', note_finale: note, note_sur: NOTE_SUR, points, points_max: max, validee_a: FieldValue.serverTimestamp(), validee_par: uid },
      updated_at: FieldValue.serverTimestamp()
    }, { merge: true });
    return { note_finale: note, note_sur: NOTE_SUR, points, points_max: max };
  });
  // Rangs de l'entraînement : la note validée remplace l'estimée ; le jeu ne casse jamais une note.
  try { await majRangCopie(copieId); } catch (e) { console.warn('rang : ' + (e as Error).message); }
  return resultat;
});
