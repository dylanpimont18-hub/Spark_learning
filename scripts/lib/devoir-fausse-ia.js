// Fausse API Anthropic pour les tests et l'essai local du module devoir : un petit serveur HTTP
// qui répond à POST /v1/messages comme le ferait l'API, sans aucun appel réel ni aucune clé.
// Dans l'émulateur, runPreCorrection est dirigé vers ce serveur (variable DEVOIR_IA_URL_TEST,
// ignorée hors émulateur). La « correction » rendue est mécanique et ne juge rien — elle sert à
// vérifier le circuit (envoi, contrôles du serveur, relecture, validation) :
//   - évaluation et entraînement (barème papier, 2026-12-19) : statut « valide » (échelle « oui_non »)
//     ou « tout » (échelle « paliers ») si le bloc du critère est rempli, « absent » ou « zero » sinon ;
//     « a_voulu_dire » = début du bloc (« rien » s'il est vide). Aucun point : le serveur les calcule ;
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
const http = require('http');
const { PORTS, HOTE } = require('./devoir-emulateur.js');

const journal = [];          // requêtes reçues : { cle, modele, systeme, systemeBlocs, message, images, passages, corps }
const dejaVues = {};         // attribution_id → nombre d'appels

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
  return JSON.stringify({
    attribution_id: donnees.attribution_id,
    criteres,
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

function demarrer() {
  journal.length = 0;                                   // chaque suite de tests repart d'un journal vide
  Object.keys(dejaVues).forEach((k) => { delete dejaVues[k]; });
  const serveur = http.createServer((req, res) => {
    let corps = '';
    req.on('data', (c) => { corps += c; });
    req.on('end', () => {
      if (req.method !== 'POST' || !/\/v1\/messages/.test(req.url)) { res.writeHead(404); return res.end(); }
      let demande;
      try { demande = JSON.parse(corps); } catch (e) { res.writeHead(400); return res.end(); }
      // Contenu texte, ou liste de blocs (partie de TD avec captures) : texte des blocs « text » mis
      // bout à bout, blocs « image » comptés.
      const contenu = demande.messages[0].content;
      const message = typeof contenu === 'string' ? contenu : contenu.filter((b) => b.type === 'text').map((b) => b.text || '').join('\n');
      const images = typeof contenu === 'string' ? 0 : contenu.filter((b) => b.type === 'image').length;
      // Le SDK envoie une vraie clé « sk-ant-… » dans x-api-key, toute autre valeur en jeton Bearer.
      const cle = req.headers['x-api-key'] || String(req.headers.authorization || '').replace(/^Bearer /, '');
      // Prompt système : liste de blocs mis en cache (2026-12-16), texte mis bout à bout pour les
      // tests ; la liste reçue reste dans « systemeBlocs ».
      const systeme = Array.isArray(demande.system) ? demande.system.map((b) => (b && b.text) || '').join('\n') : demande.system;
      journal.push({ cle, modele: demande.model, systeme, systemeBlocs: demande.system, message, images, passages: passagesSurlignes(message), corps: demande });
      const texte = corriger(message);
      res.writeHead(200, { 'Content-Type': 'application/json', 'request-id': 'req_test_' + journal.length });
      res.end(JSON.stringify({
        id: 'msg_test_' + journal.length, type: 'message', role: 'assistant', model: demande.model,
        content: [{ type: 'text', text: texte }], stop_reason: 'end_turn', stop_sequence: null,
        usage: { input_tokens: 100, output_tokens: 100 }
      }));
    });
  });
  serveur.listen(PORTS.ia, HOTE);
  return serveur;
}

module.exports = { demarrer, journal };
