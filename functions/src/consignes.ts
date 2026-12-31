// Consignes de la pré-correction, lisibles et modifiables par l'enseignant (panneau « Pré-correction »,
// js/devoir/devoirConsignes.js ; demande de Dylan, 2026-12-04). Un document serveur seulement
// (aucune règle Firestore : le client passe par cette fonction) : devoir_config/consignes_correction
//   { evaluation: { texte, version, base_version, modifie_le } | absent, td: idem, historique: [{ mode, texte, version, modifie_le }] }
// base_version : version du texte d'origine au moment de l'enregistrement. Si le texte d'origine
// évolue ensuite (nouvelle règle, ex. 17 « écarts avec le corrigé » du 2026-12-10), l'état le
// signale (perime) : les consignes de l'enseignant n'ont pas la nouveauté tant qu'il ne l'a pas reprise.
// Mode absent = consignes d'origine (ia.ts). Seul le texte des consignes change : les données de
// chaque exercice et le format de la réponse restent ajoutés et imposés par le serveur.
import { onCall } from 'firebase-functions/v2/https';
import { db, COL, OPTIONS, HttpsError, Timestamp, Donnees, exigerEnseignant, estReveil, REVEIL, PLAFOND_DOCUMENT_OCTETS, tailleOctets } from './commun';
import { PROMPT_SYSTEME, PROMPT_SYSTEME_TD, VERSION_PROMPT, VERSION_PROMPT_TD } from './ia';

export const MODES = ['evaluation', 'td'] as const;
export type Mode = typeof MODES[number];
export const TEXTE_MIN = 200;
export const TEXTE_MAX = 40000;
export const HISTORIQUE_MAX = 20;

const ORIGINE: Record<Mode, { texte: string; version: string }> = {
  evaluation: { texte: PROMPT_SYSTEME, version: VERSION_PROMPT },
  td: { texte: PROMPT_SYSTEME_TD, version: VERSION_PROMPT_TD }
};

function ref() { return db().collection(COL.config).doc('consignes_correction'); }

// Consignes en vigueur, pour runPreCorrection : texte et version de chaque mode.
export interface EnVigueur { evaluation: { texte: string; version: string }; td: { texte: string; version: string } }
export function enVigueurDepuis(doc: Donnees | undefined): EnVigueur {
  const r: any = {};
  MODES.forEach((m) => {
    const p = doc && doc[m];
    r[m] = p && typeof p.texte === 'string' && p.texte.trim() ? { texte: p.texte, version: String(p.version || 'enseignant') } : ORIGINE[m];
  });
  return r as EnVigueur;
}
export async function consignesEnVigueur(): Promise<EnVigueur> {
  return enVigueurDepuis((await ref().get()).data());
}

function etat(doc: Donnees | undefined): Donnees {
  const d = doc || {};
  const r: Donnees = { historique: [] };
  MODES.forEach((m) => {
    const p = d[m];
    const perso = !!(p && typeof p.texte === 'string' && p.texte.trim());
    r[m] = {
      origine: ORIGINE[m].texte,
      texte: perso ? p.texte : ORIGINE[m].texte,
      modifie: perso,
      modifie_le: perso && p.modifie_le ? p.modifie_le.toMillis() : null,
      // Texte personnalisé écrit sur une version plus ancienne du texte d'origine (ou avant que
      // la version soit retenue : enregistrements antérieurs au 2026-12-10).
      perime: perso && p.base_version !== ORIGINE[m].version
    };
  });
  r.historique = (d.historique || []).map((h: Donnees) => ({
    mode: h.mode, texte: h.texte, origine: !!h.origine, modifie_le: h.modifie_le ? h.modifie_le.toMillis() : null
  }));
  return r;
}

// Historique borné en taille (2026-12-31) : 20 textes de 40 000 caractères accentués, plus les deux
// textes en vigueur, dépasseraient la limite d'un document Firestore (1 Mio). Les entrées les plus
// anciennes sont retirées tant que le document dépasserait PLAFOND_DOCUMENT_OCTETS ; la plus récente
// est toujours gardée. Cas normal (quelques textes) : inchangé. Pure (testée).
export function historiqueBorne(doc: Donnees, historique: Donnees[], plafond = PLAFOND_DOCUMENT_OCTETS): Donnees[] {
  const reste = tailleOctets(Object.assign({}, doc, { historique: null }));
  const h = historique.slice();
  while (h.length > 1 && reste + tailleOctets(h) > plafond) h.pop();
  return h;
}

// Validation pure (testée) : mode connu, texte de longueur raisonnable.
export function verifierDemande(d: Donnees): { action: string; mode: Mode; texte: string } {
  const action = String(d.action || 'lire');
  if (['lire', 'enregistrer', 'retablir'].indexOf(action) === -1) throw new HttpsError('invalid-argument', 'Action inconnue.');
  if (action === 'lire') return { action, mode: 'evaluation', texte: '' };
  const mode = String(d.mode || '') as Mode;
  if (MODES.indexOf(mode) === -1) throw new HttpsError('invalid-argument', 'Type de consignes inconnu.');
  if (action === 'retablir') return { action, mode, texte: '' };
  const texte = typeof d.texte === 'string' ? d.texte.replace(/\r\n?/g, '\n').trim() : '';
  if (texte.length < TEXTE_MIN) throw new HttpsError('invalid-argument', 'Consignes trop courtes (' + TEXTE_MIN + ' caractères au moins).');
  if (texte.length > TEXTE_MAX) throw new HttpsError('invalid-argument', 'Consignes trop longues (' + TEXTE_MAX + ' caractères au plus).');
  return { action, mode, texte };
}

// { action: 'lire' } | { action: 'enregistrer', mode, texte } | { action: 'retablir', mode }
// Renvoie l'état : pour chaque mode, texte en vigueur, texte d'origine, date ; historique récent.
export const correctionPrompts = onCall(OPTIONS, async (req) => {
  if (estReveil(req)) return REVEIL;
  await exigerEnseignant(req);
  const d = verifierDemande(req.data || {});
  if (d.action === 'lire') return etat((await ref().get()).data());
  const r = ref();
  await db().runTransaction(async (tx) => {
    const avant = ((await tx.get(r)).data() || {}) as Donnees;
    const maintenant = Timestamp.now();
    const precedent = avant[d.mode];
    // L'historique garde le texte remplacé (d'origine compris), pour pouvoir y revenir.
    const remplace = precedent && typeof precedent.texte === 'string' && precedent.texte.trim()
      ? { mode: d.mode, texte: precedent.texte, origine: false, modifie_le: precedent.modifie_le || maintenant }
      : { mode: d.mode, texte: ORIGINE[d.mode].texte, origine: true, modifie_le: maintenant };
    const nouveau = d.action === 'retablir' ? null : { texte: d.texte, version: 'enseignant-' + maintenant.toMillis(), base_version: ORIGINE[d.mode].version, modifie_le: maintenant };
    if ((nouveau ? nouveau.texte : ORIGINE[d.mode].texte) === remplace.texte) return;   // rien ne change
    const maj: Donnees = {};
    maj[d.mode] = nouveau;
    maj.historique = historiqueBorne(Object.assign({}, avant, maj), [remplace].concat(avant.historique || []).slice(0, HISTORIQUE_MAX));
    tx.set(r, maj, { merge: true });
  });
  return etat((await r.get()).data());
});
