// Fausse API Anthropic pour les tests et l'essai local du module devoir : un petit serveur HTTP
// qui répond à POST /v1/messages comme le ferait l'API, sans aucun appel réel ni aucune clé.
// Dans l'émulateur, runPreCorrection est dirigé vers ce serveur (variable DEVOIR_IA_URL_TEST,
// ignorée hors émulateur). La « correction » rendue est mécanique et ne juge rien — elle sert à
// vérifier le circuit (envoi, contrôles du serveur, relecture, validation) :
//   - évaluation et entraînement (barème papier, 2026-12-19) : statut « valide » (échelle « oui_non »)
//     ou « tout » (échelle « paliers ») si le bloc du critère est rempli, « absent » ou « zero » sinon ;
//     « a_voulu_dire » = début du bloc (« rien » s'il est vide). Aucun point : le serveur les calcule ;
//     une erreur par critère non rempli (liste « erreurs », 2026-12-19.2) ;
//   - TD : tous les points d'un critère si le bloc est rempli, zéro sinon (format d'avant, inchangé).
//
// Des mots-clés dans la réponse de l'étudiant déclenchent les cas d'erreur à tester :
//   IA_JSON_INVALIDE_UNE_FOIS  → 1re réponse illisible, 2e correcte (vérifie le nouvel essai)
//   IA_TOUJOURS_INVALIDE       → réponses hors schéma (vérifie le statut « erreur IA »)
//   IA_SOMME_FAUSSE            → évaluation : statut hors de l'échelle du 1er critère, à chaque essai
//                                (« erreur IA ») ; TD : note incohérente et points au-dessus du maximum
//   IA_CONFIANCE_BASSE         → confiance 0,3 et alerte « incoherence »
//   IA_INCERTAIN               → éléments attendus marqués « incertain »
//   IA_CITATION_INVENTEE       → citation absente de la copie (le serveur doit le relever)
//   IA_SANS_CITATION           → élément validé sans passage cité (idem)
//   IA_ERREUR_UNITE            → TD : dans un bloc, zéro sur ce critère et une erreur « conversion
//                                d'unités » qui le cite dans critere_ids (dédoublonnage d'une copie)
//
// Critère « Choix des données » (2026-12-16, « source » : « passages_surlignes ») : « valide » si des
// passages sont surlignés (cités, séparés par « … »), « absent » sinon ; les mots-clés ci-dessus ne le
// touchent pas.
//
// Partie de TD (« mode »: "td" dans <donnees>) : le contenu peut être une liste de blocs (texte puis
// captures en image) ; les erreurs portent critere_ids et « etapes » reste vide.
//
// Traitement groupé (pré-correction « économique », 2026-12-19) : POST /v1/messages/batches crée un
// lot, aussitôt terminé (chaque requête corrigée comme un appel immédiat, notée au journal avec
// lot: <id>) ; GET /v1/messages/batches/:id le décrit ; GET …/results rend les résultats en JSONL ;
// POST …/cancel l'annule (requêtes « canceled »). Mots-clés propres aux lots :
//   IA_LOT_ERREUR    → la requête du lot est « errored » (la fiche doit être refaite en immédiat)
//   IA_LOT_SANS_FIN  → le lot reste « in_progress » jusqu'à son annulation
//   IA_LOT_REFUSE    → le lot entier est refusé à l'envoi (400) : la copie part en appels immédiats
const http = require('http');
const { PORTS, HOTE } = require('./devoir-emulateur.js');

const journal = [];          // requêtes reçues : { cle, modele, systeme, systemeBlocs, message, images, passages, corps, lot? }
const dejaVues = {};         // attribution_id → nombre d'appels
const lots = {};             // id → { id, termine, annule, resultats: [{ custom_id, result }] }
const annulations = [];      // identifiants des lots annulés

function extraire(message, balise) {
  const m = new RegExp('<' + balise + '>([\\s\\S]*?)</' + balise + '>').exec(message);
  return m ? JSON.parse(m[1]) : null;
}
// Passages surlignés : dernier bloc du message (la consigne « Choix des données » cite la balise).
function passagesSurlignes(message) {
  const debut = message.lastIndexOf('<passages_surlignes>\n');
  const fin = message.lastIndexOf('\n</passages_surlignes>');
  if (debut === -1 || fin < debut) return [];
  try { return JSON.parse(message.slice(debut + '<passages_surlignes>\n'.length, fin)); } catch (e) { return []; }
}

// Évaluation et entraînement (barème papier, 2026-12-19) : un statut par critère, pris dans
// « statuts_possibles » ; « a_voulu_dire » = début du bloc. Pas de points, d'étapes ni de commentaire.
function corrigerEvaluation(donnees, reponse, tout, redaction, passages) {
  const criteres = donnees.bareme.map((c) => {
    const paliers = c.echelle === 'paliers';
    const oui = paliers ? 'tout' : 'valide';
    const non = paliers ? 'zero' : 'absent';
    if (c.source === 'passages_surlignes') {
      const ok = passages.length > 0;
      return {
        critere_id: c.critere_id, statut: ok ? oui : non,
        a_voulu_dire: ok ? passages.join(', ').slice(0, 150) : 'rien',
        justification: ok ? 'Données surlignées (correction simulée).' : 'Rien n\'est surligné dans l\'énoncé (correction simulée).',
        extrait_reponse: passages.join(' … '),
        incertain: false
      };
    }
    const element = c.nature === 'element';
    // Question de cours : l'élément se cherche dans le bloc de sa question (champ « bloc »).
    const source = element ? (c.bloc ? (reponse[c.bloc] || '') : redaction) : (reponse[c.critere_id] || '');
    const rempli = !!source.trim();
    let extrait = source.trim().slice(0, 40);
    if (element && /IA_CITATION_INVENTEE/.test(tout)) extrait = 'un passage que la copie ne contient pas';
    if (element && /IA_SANS_CITATION/.test(tout)) extrait = '';
    return {
      critere_id: c.critere_id, statut: rempli ? oui : non,
      a_voulu_dire: rempli ? source.trim().replace(/\s+/g, ' ').slice(0, 60) : 'rien',
      justification: rempli ? (element ? 'Élément retrouvé dans la rédaction (correction simulée).' : 'Bloc rempli (correction simulée).') : 'Bloc laissé vide.',
      extrait_reponse: extrait,
      incertain: element && /IA_INCERTAIN/.test(tout)
    };
  });
  // Statut hors de l'échelle du critère (« trois_quarts » sur un « oui_non », « valide » sur des
  // paliers) : refusé par le serveur à chaque essai.
  if (/IA_SOMME_FAUSSE/.test(tout) && criteres.length) criteres[0].statut = donnees.bareme[0].echelle === 'paliers' ? 'valide' : 'trois_quarts';
  const basse = /IA_CONFIANCE_BASSE/.test(tout);
  // Erreurs de la réponse (2026-12-19.2) : un critère non rempli donne une erreur, sans passage cité.
  const erreurs = criteres.filter((c) => c.statut === 'absent' || c.statut === 'zero').map((c) => {
    const b = donnees.bareme.find((x) => x.critere_id === c.critere_id) || {};
    return { description: '« ' + (b.libelle || c.critere_id) + ' » : rien dans la copie (correction simulée).', extrait_reponse: '' };
  });
  return JSON.stringify({
    attribution_id: donnees.attribution_id,
    criteres,
    erreurs,
    confiance: basse ? 0.3 : 0.9,
    alertes: basse ? ['incoherence'] : []
  });
}

function corriger(message) {
  const donnees = extraire(message, 'donnees');
  const reponse = extraire(message, 'reponse_etudiant') || {};
  const tout = Object.keys(reponse).map((k) => reponse[k]).join(' ');
  const id = donnees.attribution_id;
  const td = donnees.mode === 'td';
  dejaVues[id] = (dejaVues[id] || 0) + 1;

  if (/IA_TOUJOURS_INVALIDE/.test(tout)) return JSON.stringify({ attribution_id: id, note: 'vingt sur vingt' });
  if (/IA_JSON_INVALIDE_UNE_FOIS/.test(tout) && dejaVues[id] === 1) return 'Voici ma correction : { "note_proposee": ';

  // Question rédigée : un critère « element » est validé dès qu'une rédaction existe, avec pour
  // citation le début de cette rédaction (mot pour mot, comme le demande le prompt).
  const redaction = Object.keys(reponse).map((k) => reponse[k]).filter((t) => (t || '').trim()).sort((a, b) => b.length - a.length)[0] || '';
  const passages = passagesSurlignes(message);
  if (!td) return corrigerEvaluation(donnees, reponse, tout, redaction, passages);
  // TD : format d'avant le barème papier (points, étapes vides, erreurs avec critere_ids), inchangé.
  const criteres = donnees.bareme.map((c) => {
    if (c.source === 'passages_surlignes') {
      const ok = passages.length > 0;
      return {
        critere_id: c.critere_id, points_obtenus: ok ? c.points_max : 0, points_max: c.points_max,
        statut: ok ? 'valide' : 'absent',
        justification: ok ? 'Vous avez surligné les données utiles (correction simulée).' : 'Rien n\'est surligné dans l\'énoncé (correction simulée).',
        extrait_reponse: passages.join(' … '),
        incertain: false
      };
    }
    const element = c.nature === 'element';
    // Question de cours : l'élément se cherche dans le bloc de sa question (champ « bloc »).
    const source = element ? (c.bloc ? (reponse[c.bloc] || '') : redaction) : (reponse[c.critere_id] || '');
    const rempli = !!source.trim();
    const unite = !element && /IA_ERREUR_UNITE/.test(source);
    let extrait = source.trim().slice(0, 40);
    if (element && /IA_CITATION_INVENTEE/.test(tout)) extrait = 'un passage que la copie ne contient pas';
    if (element && /IA_SANS_CITATION/.test(tout)) extrait = '';
    return {
      critere_id: c.critere_id, points_obtenus: rempli && !unite ? c.points_max : 0, points_max: c.points_max,
      statut: unite ? 'invalide' : (rempli ? 'valide' : 'absent'),
      justification: rempli ? (element ? 'Élément retrouvé dans la rédaction (correction simulée).' : 'Bloc rempli (correction simulée).') : 'Bloc laissé vide.',
      extrait_reponse: extrait,
      incertain: element && /IA_INCERTAIN/.test(tout)
    };
  });
  let note = criteres.reduce((s, c) => s + c.points_obtenus, 0);
  if (/IA_SOMME_FAUSSE/.test(tout)) { criteres[0].points_obtenus = criteres[0].points_max + 25; note = 999; }
  const basse = /IA_CONFIANCE_BASSE/.test(tout);
  return JSON.stringify({
    attribution_id: id,
    note_proposee: note,
    note_max: donnees.bareme.reduce((s, c) => s + c.points_max, 0),
    criteres,
    etapes: [],   // règle 16 du prompt TD
    erreurs: (function () {
      const absents = criteres.filter((c) => c.statut === 'absent').map((c) => c.critere_id);
      const e = absents.length ? [{ etiquette: 'réponse incomplète', description: 'Un bloc au moins est resté vide.', gravite: 'mineure', extrait_reponse: '', propagee: false }] : [];
      if (e.length) e[0].critere_ids = absents;
      donnees.bareme.filter((c) => /IA_ERREUR_UNITE/.test(reponse[c.critere_id] || '')).forEach((c) => {
        e.push({ etiquette: 'conversion d\'unités', description: 'Valeur donnée dans une autre unité que celle demandée (simulée).', gravite: 'mineure', extrait_reponse: '', propagee: false, critere_ids: [c.critere_id] });
      });
      return e;
    })(),
    axes_progression: [{ axe: 'Rédaction', action_concrete: 'Refaire l\'exercice en écrivant chaque étape du calcul.' }],
    commentaire_pour_etudiant: 'Correction simulée : le raisonnement est présent.',
    note_pour_enseignant: 'Proposition simulée des tests.',
    confiance: basse ? 0.3 : 0.9,
    alertes: basse ? ['incoherence'] : []
  });
}

// Requête reçue (appel immédiat ou requête d'un lot) : notée au journal, puis corrigée.
function noter(corpsRequete, cle, lot) {
  // Contenu texte, ou liste de blocs (partie de TD avec captures) : texte des blocs « text » mis
  // bout à bout, blocs « image » comptés.
  const contenu = corpsRequete.messages[0].content;
  const message = typeof contenu === 'string' ? contenu : contenu.filter((b) => b.type === 'text').map((b) => b.text || '').join('\n');
  const images = typeof contenu === 'string' ? 0 : contenu.filter((b) => b.type === 'image').length;
  // Prompt système : liste de blocs mis en cache (2026-12-16), texte mis bout à bout pour les
  // tests ; la liste reçue reste dans « systemeBlocs ».
  const systeme = Array.isArray(corpsRequete.system) ? corpsRequete.system.map((b) => (b && b.text) || '').join('\n') : corpsRequete.system;
  const entree = { cle, modele: corpsRequete.model, systeme, systemeBlocs: corpsRequete.system, message, images, passages: passagesSurlignes(message), corps: corpsRequete };
  if (lot) entree.lot = lot;
  journal.push(entree);
  return { message, numero: journal.length };
}

function messageApi(modele, texte, numero) {
  return {
    id: 'msg_test_' + numero, type: 'message', role: 'assistant', model: modele,
    content: [{ type: 'text', text: texte }], stop_reason: 'end_turn', stop_sequence: null,
    usage: { input_tokens: 100, output_tokens: 100 }
  };
}

function decrireLot(l, base) {
  const fini = l.termine || l.annule;
  const compte = { processing: 0, succeeded: 0, errored: 0, canceled: 0, expired: 0 };
  if (!fini) compte.processing = l.resultats.length;
  else l.resultats.forEach((r) => { compte[l.annule ? 'canceled' : r.result.type]++; });
  return {
    id: l.id, type: 'message_batch', processing_status: fini ? 'ended' : 'in_progress', request_counts: compte,
    created_at: l.cree, expires_at: new Date(Date.parse(l.cree) + 24 * 3600000).toISOString(),
    ended_at: fini ? new Date().toISOString() : null, cancel_initiated_at: l.annule ? new Date().toISOString() : null, archived_at: null,
    results_url: fini ? base + '/v1/messages/batches/' + l.id + '/results' : null
  };
}

// Routes du traitement groupé ; false : la requête n'en est pas une.
function routeLot(req, res, corps, cle) {
  const m = /^\/v1\/messages\/batches(?:\/([^/?]+))?(?:\/(results|cancel))?(?:\?.*)?$/.exec(req.url);
  if (!m) return false;
  const base = 'http://' + req.headers.host;
  const json = (code, o) => { res.writeHead(code, { 'Content-Type': 'application/json', 'request-id': 'req_lot_' + journal.length }); res.end(JSON.stringify(o)); };
  if (req.method === 'POST' && !m[1]) {
    let demande;
    try { demande = JSON.parse(corps); } catch (e) { json(400, {}); return true; }
    if (JSON.stringify(demande).indexOf('IA_LOT_REFUSE') !== -1) {
      json(400, { type: 'error', error: { type: 'invalid_request_error', message: 'Lot refusé (simulé).' } });
      return true;
    }
    const id = 'msgbatch_test_' + (Object.keys(lots).length + 1);
    const l = { id, cree: new Date().toISOString(), termine: true, annule: false, resultats: [] };
    (demande.requests || []).forEach((r) => {
      const { message, numero } = noter(r.params, cle, id);
      if (/IA_LOT_SANS_FIN/.test(message)) l.termine = false;
      const result = /IA_LOT_ERREUR/.test(message)
        ? { type: 'errored', error: { type: 'error', error: { type: 'api_error', message: 'Panne simulée du traitement groupé.' } } }
        : { type: 'succeeded', message: messageApi(r.params.model, corriger(message), numero) };
      l.resultats.push({ custom_id: r.custom_id, result });
    });
    lots[id] = l;
    json(200, decrireLot(l, base));
    return true;
  }
  const l = lots[m[1]];
  if (!l) { json(404, { type: 'error', error: { type: 'not_found_error', message: 'Lot inconnu.' } }); return true; }
  if (req.method === 'POST' && m[2] === 'cancel') {
    l.annule = true;
    annulations.push(l.id);
    json(200, decrireLot(l, base));
    return true;
  }
  if (req.method === 'GET' && m[2] === 'results') {
    res.writeHead(200, { 'Content-Type': 'application/binary' });
    res.end(l.resultats.map((r) => JSON.stringify(l.annule ? { custom_id: r.custom_id, result: { type: 'canceled' } } : r)).join('\n') + '\n');
    return true;
  }
  if (req.method === 'GET') { json(200, decrireLot(l, base)); return true; }
  return false;
}

function demarrer() {
  journal.length = 0;                                   // chaque suite de tests repart d'un journal vide
  Object.keys(dejaVues).forEach((k) => { delete dejaVues[k]; });
  Object.keys(lots).forEach((k) => { delete lots[k]; });
  annulations.length = 0;
  const serveur = http.createServer((req, res) => {
    let corps = '';
    req.on('data', (c) => { corps += c; });
    req.on('end', () => {
      // Le SDK envoie une vraie clé « sk-ant-… » dans x-api-key, toute autre valeur en jeton Bearer.
      const cle = req.headers['x-api-key'] || String(req.headers.authorization || '').replace(/^Bearer /, '');
      if (routeLot(req, res, corps, cle)) return;
      if (req.method !== 'POST' || !/\/v1\/messages/.test(req.url)) { res.writeHead(404); return res.end(); }
      let demande;
      try { demande = JSON.parse(corps); } catch (e) { res.writeHead(400); return res.end(); }
      const { message, numero } = noter(demande, cle, null);
      const texte = corriger(message);
      res.writeHead(200, { 'Content-Type': 'application/json', 'request-id': 'req_test_' + numero });
      res.end(JSON.stringify(messageApi(demande.model, texte, numero)));
    });
  });
  serveur.listen(PORTS.ia, HOTE);
  return serveur;
}

module.exports = { demarrer, journal, lots, annulations };
