// Correction (MVP-4) : pré-correction par l'IA lancée par l'enseignant, modification manuelle
// en conservant la proposition de l'IA, validation et note finale. Tout est écrit dans
// devoir_corrections et devoir_copies_prive, que les règles Firestore interdisent aux
// étudiants : la copie lisible par l'étudiant n'est jamais touchée ici (rien avant publication),
// sauf celle d'une auto-évaluation, dont le retour suit la validation (retourAutoeval).
import { onCall } from 'firebase-functions/v2/https';
import { defineSecret } from 'firebase-functions/params';
import {
  db, COL, REGION, Donnees, HttpsError, Timestamp, FieldValue, exigerEnseignant, texte, estActive
} from './commun';
import { finaliserExpirees } from './session';
import {
  Demande, Critere, ImageCapture, VERSION_PROMPT, VERSION_PROMPT_TD, MODELE_PAR_DEFAUT, preCorriger, appelerModele, reponseVide, correctionReponseVide,
  capturePourIa, texteEnonce
} from './ia';
import { getStorage } from 'firebase-admin/storage';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const DevoirTd: any = require('../vendor/devoirTd.js');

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
function appelsMaxParJour(): number {
  const n = parseInt(process.env.DEVOIR_IA_APPELS_MAX_PAR_JOUR || '', 10);
  return n > 0 ? n : 300;
}

const NOTE_SUR = 20;
const ARRONDI_NOTE = 0.5;
const PARALLELE = 3;
const MODIFICATIONS_GARDEES = 20;

// Dans l'émulateur uniquement, l'appel est dirigé vers un faux serveur local : les tests ne
// font aucun appel réel et n'ont besoin d'aucune clé. Hors émulateur, la variable est ignorée.
function urlDeTest(): string | undefined {
  return process.env.FUNCTIONS_EMULATOR === 'true' ? (process.env.DEVOIR_IA_URL_TEST || undefined) : undefined;
}

// Garde-fou de dépense, en plus du plafond réglé chez Anthropic : nombre d'appels par jour.
async function reserverAppel(): Promise<void> {
  const jour = new Date().toISOString().slice(0, 10);
  const ref = db().collection(COL.tentatives).doc('ia_' + jour);
  await db().runTransaction(async (tx) => {
    const d = await tx.get(ref);
    const n = d.exists ? ((d.data() as Donnees).appels || 0) : 0;
    if (n >= appelsMaxParJour()) {
      throw new HttpsError('resource-exhausted', 'Plafond quotidien d\'appels à l\'IA atteint (' + appelsMaxParJour() + '). Réessayez demain ou relevez DEVOIR_IA_APPELS_MAX_PAR_JOUR.');
    }
    tx.set(ref, { appels: n + 1, updated_at: FieldValue.serverTimestamp() }, { merge: true });
  });
}

function finaleDepuis(proposition: Donnees | null, bareme: Critere[]): Donnees {
  const criteres = bareme.map((b) => {
    const c = proposition ? proposition.criteres.find((x: Donnees) => x.critere_id === b.id) : null;
    const critere: Donnees = { critere_id: b.id, label: b.label, points_obtenus: c ? c.points_obtenus : 0, points_max: b.points };
    // « element » : élément attendu d'une question rédigée ; TD : champ, long, capture, justification.
    if (b.nature) critere.nature = b.nature;
    return critere;
  });
  return {
    criteres,
    note: criteres.reduce((s, c) => s + c.points_obtenus, 0),
    note_max: bareme.reduce((s, b) => s + b.points, 0),
    commentaire_pour_etudiant: proposition ? proposition.commentaire_pour_etudiant : '',
    axes_progression: proposition ? proposition.axes_progression : [],
    erreurs: proposition ? proposition.erreurs : []
  };
}

function arrondi(x: number): number { return Math.round(x * 100) / 100; }

// Sérialisation à clés triées : deux lectures Firestore d'un même objet se comparent sans
// dépendre de l'ordre des champs.
function stable(v: any): string {
  if (Array.isArray(v)) return '[' + v.map(stable).join(',') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + stable(v[k])).join(',') + '}';
  return JSON.stringify(v === undefined ? null : v);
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
    const [contenu] = await getStorage().bucket().file(chemin).download();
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
  const f = finaleDepuis(proposition, bareme);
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

async function enParallele<T>(taches: (() => Promise<T>)[], limite: number): Promise<T[]> {
  const resultats: T[] = new Array(taches.length);
  let suivant = 0;
  async function ouvrier(): Promise<void> {
    while (suivant < taches.length) {
      const i = suivant++;
      resultats[i] = await taches[i]();
    }
  }
  await Promise.all(Array.from({ length: Math.min(limite, taches.length) }, ouvrier));
  return resultats;
}

// Exercices notés par défaut : ceux que l'étudiant a rendus. Un exercice invalidé (anti-triche)
// ou un remplacement annulé reste dans la copie, non noté : l'enseignant décide (§12).
function estNotable(copie: Donnees, a: Donnees): boolean {
  return a.statut === 'rendue' || (copie.statut === 'verrouillee' && a.statut === 'active');
}

// Pré-corrige une copie (un appel au modèle par exercice rendu). Lancement manuel par
// l'enseignant, copie par copie : le tableau de relecture enchaîne les copies et affiche
// l'avancement. sans_ia : prépare seulement les fiches de correction, à remplir à la main.
export const runPreCorrection = onCall({ region: REGION, secrets: [CLE_IA], timeoutSeconds: 540, memory: '512MiB', maxInstances: 5 }, async (req) => {
  await exigerEnseignant(req);
  const d = req.data || {};
  const copieId = texte(d.copie_id, 'copie_id');
  const sansIa = d.sans_ia === true;
  const forcer = d.forcer === true;
  const copieRef = db().collection(COL.copies).doc(copieId);
  let cs = await copieRef.get();
  if (!cs.exists) throw new HttpsError('not-found', 'Copie introuvable.');
  if (estActive(cs.data() as Donnees)) {
    await finaliserExpirees((cs.data() as Donnees).session_id, false, 'temps écoulé');
    cs = await copieRef.get();
  }
  const copie = cs.data() as Donnees;
  if (estActive(copie)) throw new HttpsError('failed-precondition', 'Cette copie est encore en cours : attendez le rendu ou fermez la session.');
  const prive = ((await db().collection(COL.prive).doc(copieId).get()).data() || {}) as Donnees;
  if (prive.correction && prive.correction.statut === 'validee' && !forcer) {
    return { corrigees: 0, erreurs: 0, vides: 0, ignorees: (copie.attributions || []).length, deja_validee: true };
  }
  const existantes: Record<string, Donnees> = {};
  (await db().collection(COL.corrections).where('copie_id', '==', copieId).get()).docs.forEach((doc) => { existantes[doc.id] = doc.data(); });

  const cle = sansIa ? '' : CLE_IA.value();
  if (!sansIa && !cle) throw new HttpsError('failed-precondition', 'Le secret ANTHROPIC_API_KEY n\'est pas défini.');
  const reglages = { cle, modele: modeleIa(), baseURL: urlDeTest() };
  const bilan = { corrigees: 0, erreurs: 0, vides: 0, ignorees: 0, preparees: 0 };

  const taches = (copie.attributions || []).map((a: Donnees) => async () => {
    const pa = (prive.attributions || {})[a.id];
    const ref = db().collection(COL.corrections).doc(a.id);
    const dejaLa = existantes[a.id];
    if (!pa) { bilan.ignorees++; return; }
    const td = pa.type === 'td';
    const bareme: Critere[] = (pa.bareme || []).map((b: Donnees) => td ? critereTd(b) : b.nature === 'element'
      ? { id: b.id, label: b.label, points: b.points, nature: 'element', attendu: b.attendu || '' }
      : { id: b.id, label: b.label, points: b.points });
    const base: Donnees = {
      session_id: copie.session_id, copie_id: copieId, etudiant_id: copie.etudiant_id, attribution_id: a.id,
      exercice_id: pa.exercice_id, rang: a.rang, statut_attribution: a.statut, updated_at: FieldValue.serverTimestamp(),
      // Pour le suivi par chapitre (panneau admin) : repris de l'exercice au moment du tirage.
      chapitre: pa.chapitre || null, titre: pa.titre || a.titre || '', type: pa.type || 'chiffre'
    };
    // TD : partie du sujet et partie bonus (ses points s'ajoutent sans compter dans le maximum).
    if (td) Object.assign(base, { partie: a.partie || null, bonus: !!pa.bonus });
    if (!estNotable(copie, a)) {
      // Exercice invalidé ou remplacement annulé : fiche créée, non notée par l'IA.
      if (!dejaLa) {
        await ref.set(Object.assign({}, base, {
          statut: 'non_notee', compte_dans_note: false, source: 'enseignant', ia: null, erreur_ia: null, prioritaire: false,
          finale: finaleDepuis(null, bareme), modifications: [], created_at: FieldValue.serverTimestamp()
        }));
      }
      bilan.ignorees++;
      return;
    }
    // Ne jamais écraser le travail de l'enseignant : fiche validée ou déjà modifiée à la main.
    if (dejaLa && (dejaLa.statut === 'validee' || (dejaLa.modifications || []).length)) { bilan.ignorees++; return; }
    // Déjà pré-corrigée : par l'IA, ou entièrement par la comparaison automatique. Une fiche TD
    // préparée « sans IA » (source « auto », des critères encore à 0 faute de jugement) reste à
    // juger : un passage avec l'IA la reprend.
    const toutAuto = (f: Donnees) => ((f.finale || {}).criteres || []).every((k: Donnees) => k.source === 'auto');
    if (dejaLa && (dejaLa.ia || (dejaLa.source === 'auto' && toutAuto(dejaLa))) && !forcer) { bilan.ignorees++; return; }
    if (sansIa) {
      if (!dejaLa) {
        // TD : la comparaison automatique est gratuite, elle s'applique aussi sans IA ; le reste
        // reste à 0 pour la correction manuelle.
        const auto = td ? decisionsAuto(pa, bareme, ((copie.reponses || {})[a.id] || {}).blocs || {}).auto : {};
        await ref.set(Object.assign({}, base, {
          statut: 'brouillon', compte_dans_note: true, source: Object.keys(auto).length ? 'auto' : 'enseignant', ia: null, erreur_ia: null, prioritaire: false,
          finale: td ? finaleTd(auto, null, bareme) : finaleDepuis(null, bareme), modifications: [], created_at: FieldValue.serverTimestamp()
        }));
        bilan.preparees++;
      } else { bilan.ignorees++; }
      return;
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
          finale: finaleTd(auto, null, bareme), modifications: [], created_at: FieldValue.serverTimestamp()
        }));
        bilan.corrigees++;
        return;
      }
      demande = p.demande;
    } else {
      demande = {
        attribution_id: a.id, enonce: a.enonce, valeurs: pa.valeurs || {}, corrige: pa.corrige || {}, bareme,
        blocs: (a.blocs || []).map((b: Donnees) => ({ id: b.id, label: b.label })),
        reponse: reponses
      };
    }
    const finale = (prop: Donnees | null) => td ? finaleTd(auto, prop, bareme) : finaleDepuis(prop, bareme);
    let proposition: Donnees | null = null;
    let erreur: string | null = null;
    let essais = 0;
    let modele = reglages.modele;
    if (reponseVide(demande)) {
      const vide = correctionReponseVide(demande);
      // TD : des champs ont été remplis (et notés automatiquement), seul le reste est vide.
      if (td && Object.keys(auto).some((id) => !reponseTdVide(copieId, auto[id].nature, reponses[id]))) {
        vide.commentaire_pour_etudiant = 'Certaines réponses de cette partie n\'ont pas été saisies.';
      }
      proposition = vide;
      modele = 'aucun (réponse vide)';
      bilan.vides++;
    } else {
      const r = await preCorriger(demande, async (dd) => { await reserverAppel(); return appelerModele(reglages, dd); });
      proposition = r.correction; erreur = r.erreur; essais = r.essais;
    }
    if (proposition) {
      await ref.set(Object.assign({}, base, {
        statut: 'brouillon', compte_dans_note: true, source: 'ia', erreur_ia: null, prioritaire: proposition.prioritaire,
        ia: Object.assign({}, proposition, { modele, version_prompt: td ? VERSION_PROMPT_TD : VERSION_PROMPT, essais, cree_a: Timestamp.now() }),
        finale: finale(proposition), modifications: [], created_at: FieldValue.serverTimestamp()
      }));
      bilan.corrigees++;
    } else {
      // Statut « erreur IA » : la fiche existe, vide (TD : avec les critères décidés
      // automatiquement), pour une correction manuelle (§6).
      await ref.set(Object.assign({}, base, {
        statut: 'erreur_ia', compte_dans_note: true, source: 'enseignant', ia: null, erreur_ia: erreur, prioritaire: true,
        finale: finale(null), modifications: [], created_at: FieldValue.serverTimestamp()
      }));
      bilan.erreurs++;
    }
  });
  await enParallele(taches, PARALLELE);
  // TD : une fois toutes les parties traitées, une erreur répétée d'une partie à l'autre n'est
  // pénalisée qu'une fois.
  if (copie.type === 'td' && !sansIa) await dedoublonnerCopie(copieId, copie);
  // Le statut de la copie n'est touché que si des fiches ont été écrites : relancer sur une copie
  // déjà validée ne lui retire pas sa validation.
  if (bilan.corrigees + bilan.erreurs + bilan.preparees > 0 || !prive.correction) {
    await db().collection(COL.prive).doc(copieId).set({
      correction: { statut: 'pre_corrigee', note_finale: null, pre_corrigee_a: FieldValue.serverTimestamp() }, updated_at: FieldValue.serverTimestamp()
    }, { merge: true });
    // Auto-évaluation repassée à l'IA après validation (forcer) : la note n'est plus validée.
    if (copie.type === 'autoeval' && copie.retour) await copieRef.update({ retour: FieldValue.delete(), updated_at: FieldValue.serverTimestamp() });
  }
  return bilan;
});

// Modification manuelle d'une fiche. La proposition de l'IA (champ « ia ») n'est jamais
// réécrite ; chaque modification est ajoutée à l'historique avec l'état précédent.
export const saveCorrection = onCall({ region: REGION, maxInstances: 10 }, async (req) => {
  const uid = await exigerEnseignant(req);
  const d = req.data || {};
  const attributionId = texte(d.attribution_id, 'attribution_id');
  const ref = db().collection(COL.corrections).doc(attributionId);
  return db().runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists) throw new HttpsError('not-found', 'Fiche de correction introuvable : lancez d\'abord la pré-correction (avec ou sans IA).');
    const c = snap.data() as Donnees;
    // Copie déjà publiée (TD) : l'étudiant garde l'ancien retour jusqu'à la prochaine
    // publication ; la marque « retour_obsolete » le signale à l'enseignant.
    const copieLue = await tx.get(db().collection(COL.copies).doc(c.copie_id));
    const publiee = copieLue.exists && !!(copieLue.data() as Donnees).retour;
    // Auto-évaluation : le retour suit la validation. Une modification le retire aussitôt (l'étudiant
    // voit « en cours de correction ») ; la prochaine validation l'écrit de nouveau.
    const autoeval = copieLue.exists && (copieLue.data() as Donnees).type === 'autoeval';
    const finale: Donnees = JSON.parse(JSON.stringify(c.finale));
    if (d.criteres !== undefined) {
      if (!Array.isArray(d.criteres)) throw new HttpsError('invalid-argument', 'criteres : liste attendue.');
      d.criteres.forEach((x: Donnees) => {
        const cible = finale.criteres.find((k: Donnees) => k.critere_id === (x && x.critere_id));
        if (!cible) throw new HttpsError('invalid-argument', 'Critère inconnu du barème.');
        if (typeof x.points_obtenus !== 'number' || !isFinite(x.points_obtenus) || x.points_obtenus < 0 || x.points_obtenus > cible.points_max) {
          throw new HttpsError('invalid-argument', '« ' + cible.label + ' » : entre 0 et ' + cible.points_max + ' points.');
        }
        cible.points_obtenus = Math.round(x.points_obtenus * 100) / 100;
      });
      finale.note = Math.round(finale.criteres.reduce((s: number, k: Donnees) => s + k.points_obtenus, 0) * 100) / 100;
    }
    if (d.commentaire_pour_etudiant !== undefined) {
      if (typeof d.commentaire_pour_etudiant !== 'string' || d.commentaire_pour_etudiant.length > 4000) throw new HttpsError('invalid-argument', 'Commentaire trop long.');
      finale.commentaire_pour_etudiant = d.commentaire_pour_etudiant;
    }
    if (d.axes_progression !== undefined) {
      if (!Array.isArray(d.axes_progression) || d.axes_progression.length > 20) throw new HttpsError('invalid-argument', 'axes_progression : liste attendue.');
      finale.axes_progression = d.axes_progression.map((x: Donnees) => ({
        axe: String((x && x.axe) || '').slice(0, 300), action_concrete: String((x && x.action_concrete) || '').slice(0, 600)
      })).filter((x: Donnees) => x.axe || x.action_concrete);
    }
    const compte = d.compte_dans_note === undefined ? c.compte_dans_note : d.compte_dans_note === true;
    const modification = {
      a: Timestamp.now(), par: uid,
      avant: { note: c.finale.note, criteres: c.finale.criteres.map((k: Donnees) => ({ critere_id: k.critere_id, points_obtenus: k.points_obtenus })), compte_dans_note: c.compte_dans_note },
      apres: { note: finale.note, compte_dans_note: compte }
    };
    tx.update(ref, {
      finale, compte_dans_note: compte, source: 'enseignant',
      // Une fiche modifiée repasse en brouillon : la copie devra être validée de nouveau.
      statut: 'brouillon',
      modifications: (c.modifications || []).concat([modification]).slice(-MODIFICATIONS_GARDEES),
      updated_at: FieldValue.serverTimestamp()
    });
    const correction: Donnees = {};
    if (c.statut === 'validee') Object.assign(correction, { statut: 'pre_corrigee', note_finale: null });
    if (publiee && !autoeval) correction.retour_obsolete = true;
    if (Object.keys(correction).length) tx.set(db().collection(COL.prive).doc(c.copie_id), { correction }, { merge: true });
    if (publiee && autoeval) tx.update(copieLue.ref, { retour: FieldValue.delete(), updated_at: FieldValue.serverTimestamp() });
    return { note: finale.note, note_max: finale.note_max, statut: 'brouillon' };
  });
});

// Retour d'une auto-évaluation, écrit dans la copie (lisible par l'étudiant) à la validation : la
// note sur 20 et, pour chaque exercice compté dans la note, ses points, le commentaire et les axes
// de progression validés par l'enseignant. Jamais le corrigé, le barème ni l'avis de l'IA.
export function retourAutoeval(note: number, fiches: Donnees[]): Donnees {
  return {
    note, note_sur: NOTE_SUR, valide_le: Timestamp.now(),
    exercices: fiches.filter((f) => f.compte_dans_note && f.finale).sort((a, b) => (a.rang || 0) - (b.rang || 0)).map((f) => ({
      rang: f.rang || 0,
      titre: String(f.titre || ''),
      note: f.finale.note || 0,
      note_max: f.finale.note_max || 0,
      commentaire: String(f.finale.commentaire_pour_etudiant || ''),
      axes: (f.finale.axes_progression || []).map((x: Donnees) => ({ axe: String((x && x.axe) || ''), action_concrete: String((x && x.action_concrete) || '') })),
      compte: true
    }))
  };
}

export function noteSur20(points: number, max: number): number {
  if (!(max > 0)) return 0;
  return Math.round((points / max) * NOTE_SUR / ARRONDI_NOTE) * ARRONDI_NOTE;
}

// Valide la correction d'une copie : toutes ses fiches deviennent « validée » et la note finale
// (sur 20, arrondie au demi-point) est calculée sur les exercices pris en compte.
export const validateCorrection = onCall({ region: REGION, maxInstances: 10 }, async (req) => {
  const uid = await exigerEnseignant(req);
  const copieId = texte((req.data || {}).copie_id, 'copie_id');
  const copieRef = db().collection(COL.copies).doc(copieId);
  const cs = await copieRef.get();
  if (!cs.exists) throw new HttpsError('not-found', 'Copie introuvable.');
  const copie = cs.data() as Donnees;
  if (estActive(copie)) throw new HttpsError('failed-precondition', 'Cette copie est encore en cours.');
  const fiches = await db().collection(COL.corrections).where('copie_id', '==', copieId).get();
  const parId: Record<string, Donnees> = {};
  fiches.docs.forEach((doc) => { parId[doc.id] = doc.data(); });
  const manquantes = (copie.attributions || []).filter((a: Donnees) => estNotable(copie, a) && !parId[a.id]);
  if (manquantes.length) throw new HttpsError('failed-precondition', 'Tous les exercices rendus doivent avoir une fiche de correction : lancez la pré-correction (avec ou sans IA).');
  const enErreur = fiches.docs.filter((doc) => doc.data().statut === 'erreur_ia');
  if (enErreur.length) throw new HttpsError('failed-precondition', enErreur.length + ' exercice(s) en « erreur IA » : corrigez-les à la main avant de valider.');

  let points = 0;
  let max = 0;
  const lot = db().batch();
  fiches.docs.forEach((doc) => {
    const f = doc.data();
    if (f.compte_dans_note) { points += f.finale.note; max += f.finale.note_max; }
    lot.update(doc.ref, { statut: 'validee', validee_a: FieldValue.serverTimestamp(), validee_par: uid, updated_at: FieldValue.serverTimestamp() });
  });
  let note = noteSur20(points, max);
  // TD : les fiches « bonus » ajoutent leurs points sans compter dans le maximum ; note plafonnée à 20.
  if (copie.type === 'td') {
    const r = DevoirTd.noteTd(fiches.docs.map((doc) => doc.data()));
    note = r.note; points = r.points; max = r.points_max;
  }
  lot.set(db().collection(COL.prive).doc(copieId), {
    correction: { statut: 'validee', note_finale: note, note_sur: NOTE_SUR, points, points_max: max, validee_a: FieldValue.serverTimestamp(), validee_par: uid },
    updated_at: FieldValue.serverTimestamp()
  }, { merge: true });
  // Auto-évaluation : la validation rend la note visible à l'étudiant (copie lisible par lui).
  if (copie.type === 'autoeval') {
    lot.update(copieRef, { retour: retourAutoeval(note, fiches.docs.map((doc) => doc.data())), updated_at: FieldValue.serverTimestamp() });
  }
  await lot.commit();
  return { note_finale: note, note_sur: NOTE_SUR, points, points_max: max };
});
