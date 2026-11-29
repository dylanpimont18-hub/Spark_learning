// Extraction d'un TD Typst (HTML « web » + sortie de `typst query`) en lot JSON « spark-devoir-td/1 ».
// Node natif uniquement, aucune dépendance npm. Voir scripts/build-devoir-td.js pour l'appel à typst.
'use strict';

const FORMAT = 'spark-devoir-td/1';
const BAREME_DEFAUT = { court: 1, long: 2, capture: 2, justification: 1 };
const ANNEXES = ['Données du projet', 'Si ça ne marche pas', 'Glossaire'];

// ---------- Texte ----------

// Contenu Typst (chaîne ou objet JSON de `typst query`) -> texte brut lisible.
function aplatirTexte(n) {
  if (n === null || n === undefined) return '';
  if (typeof n === 'string') return n;
  if (typeof n === 'number' || typeof n === 'boolean') return String(n);
  if (Array.isArray(n)) return n.map(aplatirTexte).join('');
  if (typeof n !== 'object') return '';
  switch (n.func) {
    case 'space': return ' ';
    case 'linebreak': return '\n';
    case 'parbreak': return '\n\n';
    case 'smartquote': return n.double ? '"' : "'";
    case 'text': return n.text === undefined ? '' : String(n.text);
    case 'sequence': return aplatirTexte(n.children || []);
    default: break;
  }
  if (typeof n.text === 'string') return n.text;
  if (n.children) return aplatirTexte(n.children);
  if (n.body !== undefined) return aplatirTexte(n.body);
  // Repli (équations, fractions…) : on parcourt les champs objets.
  return Object.keys(n).filter(k => k !== 'func' && n[k] && typeof n[k] === 'object').map(k => aplatirTexte(n[k])).join('');
}

function decoderEntites(s) {
  return String(s)
    .replace(/&#x([0-9a-f]+);/gi, (m, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (m, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&amp;/g, '&');
}
function texteDeHtml(h) { return decoderEntites(String(h).replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim(); }

// ---------- Découpage ----------

// Renvoie { intro, parties, annexes }. Typst émet `=` et `==` en h1/h2 selon l'export : on accepte les deux.
function decouperTout(html) {
  let corps = String(html);
  const b = corps.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  if (b) corps = b[1];
  const reTitre = /<h([12])>([\s\S]*?)<\/h\1>/g;
  const titres = [];
  let m;
  while ((m = reTitre.exec(corps))) titres.push({ debut: m.index, fin: m.index + m[0].length, titre: texteDeHtml(m[2]) });

  const intro = titres.length ? corps.slice(0, titres[0].debut) : corps;
  const parties = [];
  const annexes = [];
  titres.forEach((t, i) => {
    const contenu = corps.slice(t.fin, i + 1 < titres.length ? titres[i + 1].debut : corps.length);
    const lettre = t.titre.match(/^([A-Z])\s+[—–-]\s+(.+)$/);
    if (lettre) {
      parties.push({ id: lettre[1], titre: lettre[2].trim(), bonus: false, html: contenu });
    } else if (/^Exercices?$/i.test(t.titre)) {
      parties.push(...decouperExercices(contenu));
    } else {
      annexes.push({ titre: t.titre.replace(/\s*\((extrait|résumé)\)\s*$/i, ''), html: contenu });
    }
  });
  return { intro: intro.trim(), parties, annexes };
}

function decouperExercices(contenu) {
  const re = /<h3>(Exercice\s+(\d+)\s*[—–-]\s*([\s\S]*?))<\/h3>/g;
  const reperes = [];
  let m;
  while ((m = re.exec(contenu))) reperes.push({ debut: m.index, fin: m.index + m[0].length, n: m[2], titre: texteDeHtml(m[3]) });
  return reperes.map((r, i) => {
    const bonus = /\(bonus\)/i.test(r.titre);
    return {
      id: 'ex' + r.n,
      titre: r.titre.replace(/\s*\(bonus\)\s*/i, ' ').trim(),
      bonus,
      html: contenu.slice(r.fin, i + 1 < reperes.length ? reperes[i + 1].debut : contenu.length)
    };
  });
}

function decouperParties(html) { return decouperTout(html).parties; }

// ---------- Justifications ----------

const RE_CHAMP = /<(?:input|textarea)\b[^>]*class="sl-champ"[^>]*>|<div\b[^>]*class="sl-capture"[^>]*>/;

// Après chaque <section data-sl-etape="N"> contenant ≥ 1 champ : <textarea class="sl-justif" data-bloc="jN">.
// Une partie « exK » reçoit une « jxK » en fin si elle contient ≥ 1 champ.
function ajouterJustifications(partie) {
  let html = partie.html;
  html = html.replace(/(<section\b[^>]*data-sl-etape="(\d+)"[^>]*>)([\s\S]*?)<\/section>/g, (tout, ouv, n, interieur) => {
    if (!RE_CHAMP.test(interieur)) return tout;
    if (new RegExp('data-bloc="j' + n + '"').test(html)) return tout;
    return tout + '<textarea class="sl-justif" data-bloc="j' + n + '"></textarea>';
  });
  const ex = /^ex(\d+)$/.exec(partie.id);
  if (ex && RE_CHAMP.test(html) && !html.includes('data-bloc="jx' + ex[1] + '"')) {
    html = html.replace(/\s*$/, '') + '<textarea class="sl-justif" data-bloc="jx' + ex[1] + '"></textarea>';
  }
  return Object.assign({}, partie, { html });
}

// ---------- Blocs ----------

function attr(chaine, nom) {
  const m = new RegExp('\\b' + nom + '="([^"]*)"').exec(chaine);
  return m ? m[1] : null;
}

// Parcourt le HTML d'une partie dans l'ordre et liste ses blocs.
function extraireBlocs(partie, parId) {
  const re = /<section\b([^>]*)>|<\/section>|<div\b([^>]*class="sl-capture"[^>]*)>([\s\S]*?)<\/div>|<(input|textarea)\b([^>]*)>/g;
  const blocs = [];
  const compteurs = {};
  const ex = /^ex(\d+)$/.exec(partie.id);
  let etape = null;
  let m;
  const libelleReponse = (cle, lieu) => {
    compteurs[cle] = (compteurs[cle] || 0) + 1;
    return 'Réponse n° ' + compteurs[cle] + ' de ' + lieu;
  };
  while ((m = re.exec(partie.html))) {
    if (m[0].startsWith('<section')) { const e = attr(m[1], 'data-sl-etape'); etape = e === null ? null : Number(e); continue; }
    if (m[0] === '</section>') { etape = null; continue; }
    if (m[0].startsWith('<div')) {
      const id = attr(m[2], 'data-bloc');
      if (!id) continue;
      const consigne = parId[id] ? aplatirTexte(parId[id].consigne) : texteDeHtml(m[3]);
      blocs.push({ id, type: 'capture', etape, label: consigne });
      continue;
    }
    const id = attr(m[5], 'data-bloc');
    if (!id) continue;
    const classe = attr(m[5], 'class') || '';
    if (/\bsl-justif\b/.test(classe)) {
      const j = /^j(?:x)?(\d+)$/.exec(id);
      const estEx = id.startsWith('jx');
      blocs.push({ id, type: 'justification', etape: estEx ? null : Number(j && j[1]), label: 'Justification — ' + (estEx ? 'exercice ' : 'étape ') + (j ? j[1] : '?') });
    } else if (/\bsl-champ\b/.test(classe)) {
      const def = parId[id];
      const type = def ? def.type : (m[4] === 'textarea' ? 'long' : 'court');
      let label;
      if (ex) label = libelleReponse('ex' + ex[1], 'l’exercice ' + ex[1]);
      else if (etape !== null) label = libelleReponse('e' + etape, 'l’étape ' + etape);
      else label = libelleReponse('p' + partie.id, 'la partie ' + partie.id);
      blocs.push({ id, type, etape, label });
    }
  }
  return blocs;
}

// ---------- Médias ----------

function imagesUtilisees(html) {
  const vus = [];
  const re = /\{\{MEDIA\}\}\/([^"'\s<>)]+)/g;
  let m;
  while ((m = re.exec(html))) if (!vus.includes(m[1])) vus.push(m[1]);
  return vus;
}

// ---------- Lot ----------

function extraireTd({ html, champs, meta }) {
  meta = meta || {};
  const mediaBase = meta.mediaBase;
  const reMedia = (h) => (mediaBase ? h.replace(/\{\{MEDIA\}\}/g, mediaBase) : h);
  const parId = {};
  (champs || []).forEach(c => { parId[c.id] = c; });

  const decoupe = decouperTout(html);
  const parties = decoupe.parties.map(p => {
    const avec = ajouterJustifications(p);
    return { id: avec.id, titre: avec.titre, bonus: avec.bonus, html: reMedia(avec.html.trim()), blocs: extraireBlocs(avec, parId) };
  });

  // Cohérence HTML <-> typst query.
  const dansHtml = new Set();
  parties.forEach(p => p.blocs.forEach(b => { if (b.type !== 'justification') dansHtml.add(b.id); }));
  dansHtml.forEach(id => { if (!parId[id]) throw new Error('Le bloc ' + id + ' est dans le HTML mais absent de la sortie typst query.'); });
  (champs || []).forEach(c => { if (!dansHtml.has(c.id)) throw new Error('Le champ ' + c.id + ' figure dans typst query mais pas dans le HTML.'); });

  // Corrigé : réponses attendues, clés et dépendances résolues en identifiants.
  const parCle = {};
  (champs || []).forEach(c => {
    if (!c.cle) return;
    // Une clé en double ferait pointer « depend » vers le mauvais champ, sans alerte.
    if (parCle[c.cle]) throw new Error('Clé « ' + c.cle + ' » en double : champs ' + parCle[c.cle] + ' et ' + c.id + '. Chaque cle doit être unique dans un TD.');
    parCle[c.cle] = c.id;
  });
  const corrigeChamps = {};
  (champs || []).forEach(c => {
    if (c.type === 'capture') { corrigeChamps[c.id] = { consigne: aplatirTexte(c.consigne) }; return; }
    const depend = (c.depend || []).map(cle => {
      if (!parCle[cle]) throw new Error('Champ ' + c.id + ' : depend référence la clé inconnue « ' + cle + ' ».');
      return parCle[cle];
    });
    corrigeChamps[c.id] = { attendu: aplatirTexte(c.attendu), cle: c.cle || null, depend };
  });

  return {
    format: FORMAT,
    id: meta.id || (meta.serie + '-td' + String(meta.numero).padStart(2, '0')),
    serie: meta.serie,
    numero: meta.numero,
    titre: meta.titre,
    logiciel: meta.logiciel || 'Revit 2026',
    duree_minutes: meta.duree_minutes || 180,
    version: meta.version || '',
    intro: reMedia(decoupe.intro),
    annexes: decoupe.annexes.map(a => ({ titre: a.titre, html: reMedia(a.html.trim()) })),
    parties,
    corrige: { champs: corrigeChamps, pdf: meta.pdf || null, bareme_defaut: Object.assign({}, BAREME_DEFAUT) }
  };
}

// ---------- Contrôle de fuite ----------

// Réponses attendues (4 caractères au moins) recopiées telles quelles dans le HTML public de leur
// partie (texte visible ou attribut) : l'étudiant les lirait dans l'énoncé. Les annexes, fournies
// à l'étudiant, ne sont pas examinées. Renvoie [{ id, partie, attendu }] ; avertissement, pas erreur.
function attendusVisibles(lot) {
  const espaces = (s) => String(s).replace(/\s+/g, ' ').trim();
  const champs = (lot.corrige && lot.corrige.champs) || {};
  const trouves = [];
  (lot.parties || []).forEach(p => {
    const brut = espaces(decoderEntites(p.html || ''));
    const visible = texteDeHtml(p.html || '');
    (p.blocs || []).forEach(b => {
      const attendu = espaces((champs[b.id] || {}).attendu || '');
      if (attendu.length < 4) return;
      if (visible.includes(attendu) || brut.includes(attendu)) trouves.push({ id: b.id, partie: p.id, attendu });
    });
  });
  return trouves;
}

module.exports = { FORMAT, BAREME_DEFAUT, ANNEXES, aplatirTexte, decouperTout, decouperParties, ajouterJustifications, extraireBlocs, imagesUtilisees, extraireTd, attendusVisibles };
