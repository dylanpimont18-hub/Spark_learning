// Test de bout en bout du module devoir, dans de vrais navigateurs (Puppeteer) contre les
// émulateurs : l'enseignant crée et ouvre une session depuis le panneau admin, 11 étudiants
// passent le devoir sur /devoir, chacun dans son propre contexte de navigation.
// Lancement (synchrone) : node scripts/devoir-emulateurs.js test e2e
const assert = require('assert');
const puppeteer = require('puppeteer');
const E = require('./lib/devoir-emulateur.js');

const ATTENTE = 20000;

// DEVOIR_CAPTURES=<dossier> : enregistre quelques captures d'écran pour une relecture visuelle.
async function capture(page, nom) {
  if (!process.env.DEVOIR_CAPTURES) return;
  await page.screenshot({ path: require('path').join(process.env.DEVOIR_CAPTURES, nom + '.png'), fullPage: true });
}

async function texte(page, selecteur) {
  return page.$eval(selecteur, (el) => el.textContent.trim());
}

async function cliquerTexte(page, selecteur, libelle) {
  await page.waitForFunction((sel, lib) => Array.from(document.querySelectorAll(sel)).some((b) => b.textContent.trim().indexOf(lib) === 0 && !b.disabled), { timeout: ATTENTE }, selecteur, libelle);
  await page.evaluate((sel, lib) => {
    Array.from(document.querySelectorAll(sel)).find((b) => b.textContent.trim().indexOf(lib) === 0 && !b.disabled).click();
  }, selecteur, libelle);
}

// ── Enseignant ───────────────────────────────────────────────────────────────
async function ouvrirPanneauDevoirs(navigateur) {
  const page = await navigateur.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  page.on('dialog', (d) => d.accept());           // confirm() et alert() du panneau admin
  page.on('pageerror', (e) => console.error('    [erreur page enseignant] ' + e.message));
  await page.goto(E.URL_SITE + '/connexion', { waitUntil: 'networkidle2' });
  await page.waitForSelector('#login-email', { timeout: ATTENTE });
  await page.type('#login-email', E.ENSEIGNANT.email);
  await page.type('#login-password', E.ENSEIGNANT.motDePasse);
  await page.click('#login-submit');
  await page.waitForFunction(() => typeof AuthGuard !== 'undefined' && AuthGuard.isAdmin(), { timeout: ATTENTE });
  await page.goto(E.URL_SITE + '/admin', { waitUntil: 'networkidle2' });
  // Le bandeau de consentement recouvre le bas de l'écran et masque des boutons.
  await page.evaluate(() => { const b = document.getElementById('consent-banner'); if (b) b.remove(); });
  await page.waitForSelector('[data-tab="devoirs"]', { timeout: ATTENTE });
  await page.click('[data-tab="devoirs"]');
  await cliquerTexte(page, '.dv-subtab', 'Évaluations');
  await page.waitForSelector('#dv-sessions .dv-toolbar', { timeout: ATTENTE });
  return page;
}

// lancer === false : la session reste en salle d'attente (les étudiants choisissent leur nom).
// options : { chapitre: '01', n: nombre d'exercices par étudiant (3 par défaut) }.
async function creerEtOuvrirSession(page, titre, lancer, options) {
  const opt = Object.assign({ chapitre: '01', n: null }, options || {});
  // Parcours court : chapitre, puis « Créer le devoir et afficher le code » (création et ouverture enchaînées).
  await cliquerTexte(page, '#dv-sessions button', '+ Nouveau devoir');
  await page.waitForSelector('#ds-chapitre', { timeout: ATTENTE });
  // Après la rubrique TD, une seconde classe existe : { classe: 'nom' } choisit la bonne.
  if (opt.classe) {
    const id = await page.$eval('#ds-classe', (el, nom) => { const o = Array.from(el.options).find((x) => x.text.indexOf(nom) === 0); return o ? o.value : ''; }, opt.classe);
    assert.ok(id, 'classe proposée : ' + opt.classe);
    await page.select('#ds-classe', id);
  }
  await page.select('#ds-chapitre', opt.chapitre);
  // { dossier: true } : « Dossier d'examen : 1 dossier par étudiant » (2026-12-17).
  if (opt.dossier) {
    await page.waitForSelector('#ds-avec-dossier', { timeout: ATTENTE });
    await page.select('#ds-avec-dossier', '1');
  }
  if (opt.n) {
    await page.$eval('#ds-n', (el) => { el.focus(); el.select(); });
    await page.keyboard.type(String(opt.n));
  }
  await capture(page, 'creation-devoir-' + opt.chapitre);
  await page.$eval('#ds-titre', (el) => { el.value = ''; });
  await page.type('#ds-titre', titre);
  // Pré-correction automatique : cochée par défaut. Les parcours écrits avant (lancement par le
  // bouton) la décochent ; { auto: true } la garde.
  assert.ok(await page.$eval('#ds-auto', (el) => el.checked), 'pré-correction automatique cochée par défaut');
  if (!opt.auto) await page.click('#ds-auto');
  await page.click('#ds-creer');
  try { await page.waitForSelector('#ds-code', { timeout: ATTENTE }); } catch (e) {
    throw new Error('devoir non créé — ' + await page.evaluate(() => { const c = document.getElementById('ds-classe'); return 'classe : ' + (c ? c.options[c.selectedIndex].text : 'écran quitté') + ' ; écran : ' + document.getElementById('dv-sessions').innerText.slice(-400); }));
  }
  const code = await texte(page, '#ds-code');
  // Depuis le 2026-12-04, une nouvelle évaluation a un seul bloc de réponse. Les parcours écrits
  // avant gardent leurs quatre blocs (comme les séances déjà ouvertes à la mise en ligne) ;
  // { unique: true } garde le nouveau format. Le tirage se fait à l'entrée de l'étudiant, après.
  if (!opt.unique) {
    for (const s of (await E.lister('devoir_sessions')).docs) {
      if (s.titre === titre && s.format_reponse === 'unique') await E.majChamps('devoir_sessions/' + s._id, { format_reponse: null });
    }
  }
  if (lancer !== false) await lancerEpreuve(page);
  return code;
}

// Valeur d'un champ de réponse : champ de texte, ou cadre de l'éditeur (texte et équations).
function lireChamp(t) {
  const pile = t.closest('.de-eq-pile');
  return pile ? window.DevoirEditeurEquation.valeur(pile) : t.value;
}

async function valeurChamp(page, bloc) {
  return page.$eval('.de-champ[data-bloc="' + bloc + '"]', lireChamp);
}

// Curseur en fin de champ (champ de texte ou cadre éditable).
function curseurEnFin(t) {
  t.focus();
  if (!t.isContentEditable) { t.setSelectionRange(t.value.length, t.value.length); return; }
  const r = document.createRange();
  r.selectNodeContents(t);
  r.collapse(false);
  const s = window.getSelection();
  s.removeAllRanges();
  s.addRange(r);
}

// Clic sur un bouton d'un écran tenu à jour en direct (tableau de bord, liste des copies). Ces
// écrans sont reconstruits à chaque donnée reçue : entre la recherche du bouton et le clic de
// Puppeteer (page.click), le bouton peut avoir été remplacé — « Node is detached from document »,
// ou clic perdu. C'était la cause de l'échec intermittent de « nouvelle session, deux étudiants
// entrent » (clic sur « Lancer l'épreuve » pendant l'arrivée des premières données de la session).
// Ici la recherche et le clic se font dans la page, en un seul geste.
async function cliquerEnDirect(page, selecteur) {
  await page.waitForFunction((sel) => { const b = document.querySelector(sel); return b && !b.disabled; }, { timeout: ATTENTE }, selecteur);
  const fait = await page.evaluate((sel) => { const b = document.querySelector(sel); if (!b || b.disabled) return false; b.click(); return true; }, selecteur);
  if (!fait) return cliquerEnDirect(page, selecteur);
}

async function lancerEpreuve(page) {
  await cliquerEnDirect(page, '#ds-lancer');            // le confirm() est accepté d'office
  await page.waitForSelector('.ds-table', { timeout: ATTENTE });
}

async function ligneTableau(page, nom) {
  return page.evaluate((n) => {
    const tr = Array.from(document.querySelectorAll('.ds-table tbody tr')).find((r) => r.cells[0].textContent.trim() === n);
    return tr ? Array.from(tr.cells).map((c) => c.textContent.trim()) : null;
  }, nom);
}

// ── Étudiant ───────────────────────────────────────────────────────────────
// options.pleinEcran : faux plein écran pilotable (suiteDirect) ; sinon le navigateur est présenté
// sans plein écran : rien n'est imposé à l'étudiant, comme sur un navigateur qui ne l'offre pas.
async function nouvelEtudiant(navigateur, options) {
  const contexte = await navigateur.createBrowserContext();   // stockage et identité séparés
  const page = await contexte.newPage();
  await preparerPage(page, options);
  return { contexte, page };
}

async function preparerPage(page, options) {
  await page.setViewport({ width: 1100, height: 850 });
  page.on('pageerror', (e) => console.error('    [erreur page étudiant] ' + e.message));
  await page.evaluateOnNewDocument((faux) => {
    if (!faux) {
      Object.defineProperty(Document.prototype, 'fullscreenEnabled', { configurable: true, get: () => false });
      return;
    }
    // Faux plein écran (headless) : demandes comptées, sortie déclenchée par le test.
    let element = null;
    const changer = () => setTimeout(() => document.dispatchEvent(new Event('fullscreenchange')), 0);
    window.__demandesPleinEcran = 0;
    Object.defineProperty(Document.prototype, 'fullscreenEnabled', { configurable: true, get: () => true });
    Object.defineProperty(Document.prototype, 'fullscreenElement', { configurable: true, get: () => element });
    Element.prototype.requestFullscreen = function () { window.__demandesPleinEcran++; element = this; changer(); return Promise.resolve(); };
    Document.prototype.exitFullscreen = function () { element = null; changer(); return Promise.resolve(); };
  }, !!(options && options.pleinEcran));
  await premierPlan(page, true);
}

// En classe, chaque étudiant a son poste, et sa page est au premier plan. Ici les 11 pages
// partagent un seul navigateur : on demande à Chrome de considérer chacune comme active, sauf
// pendant une sortie de page volontaire (quitterPage).
async function premierPlan(page, actif) {
  const cdp = await page.createCDPSession();
  await cdp.send('Emulation.setFocusEmulationEnabled', { enabled: actif });
  await cdp.detach();
}

// L'étudiant ouvre un autre onglet pendant « ms » millisecondes, puis revient à sa copie.
async function quitterPage(etu, ms) {
  await premierPlan(etu.page, false);
  const autre = await etu.contexte.newPage();
  await autre.goto('about:blank');
  await autre.bringToFront();
  const masquee = await etu.page.evaluate(() => document.hidden || !document.hasFocus());
  assert.ok(masquee, 'la page de l\'épreuve doit avoir perdu le premier plan');
  await E.attendre(ms);
  await etu.page.bringToFront();
  await premierPlan(etu.page, true);
  await etu.page.evaluate(() => window.focus());
  await autre.close();
}

async function copieDe(etudiantId, sessionId) {
  const docs = (await E.chercher('devoir_copies', 'etudiant_id', etudiantId)).docs.filter((c) => c.session_id === sessionId);
  return docs[0];
}

async function attendreCopie(etudiantId, sessionId, condition, quoi) {
  for (let i = 0; i < 60; i++) {
    const c = await copieDe(etudiantId, sessionId);
    if (c && condition(c)) return c;
    await E.attendre(250);
  }
  throw new Error('délai dépassé : ' + quoi);
}

async function saisirCode(page, code) {
  await choisirClasse(page);
  await page.type('#de-code', code);
  await page.click('#de-valider-code');
  await page.waitForSelector('.de-noms', { timeout: ATTENTE });
}

// Premier écran de l'étudiant : « Évaluation » ou « TD ». Puis, pour une évaluation, sa classe
// (seules celles qui ont un devoir ouvert sont proposées).
async function choisirClasse(page) {
  await page.goto(E.URL_SITE + '/devoirs', { waitUntil: 'networkidle2' });
  await page.waitForSelector('#de-entree-evaluation', { timeout: ATTENTE });
  await page.click('#de-entree-evaluation');
  await page.waitForSelector('.de-classe[data-id="classe-demo"]', { timeout: ATTENTE });
  await page.click('.de-classe[data-id="classe-demo"]');
  await page.waitForSelector('#de-code', { timeout: ATTENTE });
}

// attente === true : l'épreuve n'est pas lancée, l'étudiant arrive sur l'écran d'attente.
async function entrer(navigateur, code, etudiant, attente, options) {
  const etu = await nouvelEtudiant(navigateur, options);
  await saisirCode(etu.page, code);
  await etu.page.click('.de-nom[data-id="' + etudiant.id + '"]');
  await etu.page.waitForSelector('#de-confirmer', { timeout: ATTENTE });
  await etu.page.click('#de-confirmer');
  await etu.page.waitForSelector(attente ? '#de-attente-nom' : '.de-champ', { timeout: ATTENTE });
  return Object.assign(etu, etudiant);
}

async function attendreEnregistre(page) {
  await page.waitForFunction(() => { const e = document.getElementById('de-etat'); return e && e.textContent === 'Enregistré'; }, { timeout: ATTENTE });
}

// L'en-tête de la copie est collant (minuteur, pense-bête : 200 px environ) : un élément défilé
// sous lui reste « à l'écran » pour Puppeteer, qui clique alors sur l'en-tête. Le champ qui a le
// focus ramène la page vers lui : on le quitte, puis on centre l'élément avant le clic.
async function cliquerCentre(page, selecteur) {
  await page.$eval(selecteur, (el) => {
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    el.scrollIntoView({ block: 'center' });
  });
  await page.click(selecteur);
}

async function remplir(page, bloc, valeur) {
  // Curseur placé en fin de champ, puis frappe au clavier (comme un étudiant).
  await page.$eval('.de-champ[data-bloc="' + bloc + '"]', curseurEnFin);
  // « - » par la touche du clavier principal (code Minus) : le clavier de Puppeteer prend celle du
  // pavé numérique, qui écrit le vrai signe moins « − » dans le mode équation.
  const morceaux = String(valeur).split('-');
  for (let i = 0; i < morceaux.length; i++) {
    if (i) await page.keyboard.press('Minus');
    if (morceaux[i]) await page.keyboard.type(morceaux[i]);
  }
}

// Remplit les blocs de l'exercice affiché puis quitte le dernier champ (déclenche l'enregistrement).
async function composer(page, reponses) {
  for (const bloc of Object.keys(reponses)) await remplir(page, bloc, reponses[bloc]);
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  await attendreEnregistre(page);
}

async function allerExercice(page, numero) {
  await page.evaluate((n) => document.querySelectorAll('.de-onglet')[n - 1].click(), numero);
  await page.waitForFunction((n) => { const o = document.querySelectorAll('.de-onglet')[n - 1]; return o && o.classList.contains('active'); }, { timeout: ATTENTE }, numero);
}

async function rendre(page) {
  await page.click('#de-rendre');
  await page.waitForSelector('#de-confirmer-rendu', { timeout: ATTENTE });
  await page.click('#de-confirmer-rendu');
  await page.waitForFunction(() => { const t = document.querySelector('.de-titre'); return t && t.textContent === 'Copie rendue'; }, { timeout: ATTENTE });
}

async function suiteMvp2(test, ctx) {
  console.log('MVP-2 — passage en classe dans le navigateur');
  await test('l\'enseignant crée une session dans le panneau admin et obtient un code', async () => {
    ctx.prof = await ouvrirPanneauDevoirs(ctx.navigateur);
    ctx.code = await creerEtOuvrirSession(ctx.prof, 'Devoir E2E', false);
    assert.ok(/^[A-Z2-9]{6}$/.test(ctx.code), 'code affiché : ' + ctx.code);
    assert.strictEqual(await ctx.prof.$$eval('.ds-tuile', (l) => l.length), 11, 'une tuile par étudiant');
    assert.strictEqual(await ctx.prof.$$eval('.ds-tuile--pret', (l) => l.length), 0);
    assert.ok(/^0 \/ 11/.test(await texte(ctx.prof, '#ds-prets')));
  });
  await test('un code faux affiche un message neutre', async () => {
    const etu = await nouvelEtudiant(ctx.navigateur);
    await choisirClasse(etu.page);
    await etu.page.type('#de-code', 'zzzzzz');
    await etu.page.click('#de-valider-code');
    await etu.page.waitForFunction(() => document.getElementById('de-erreur') && document.getElementById('de-erreur').textContent.length > 0, { timeout: ATTENTE });
    assert.strictEqual(await texte(etu.page, '#de-erreur'), 'Code invalide ou session fermée.');
    await etu.contexte.close();
  });
  await test('salle d\'attente : 11 étudiants choisissent classe, code et nom ; chacun voit son nom en grand, sans exercice', async () => {
    ctx.etudiants = [];
    for (const e of ctx.classe.etudiants) ctx.etudiants.push(await entrer(ctx.navigateur, ctx.code, e, true));
    for (const etu of ctx.etudiants) {
      assert.strictEqual(await texte(etu.page, '#de-attente-nom'), etu.nom);
      assert.strictEqual(await etu.page.$$eval('.de-champ, .de-enonce, #de-minuteur', (l) => l.length), 0, 'ni énoncé ni minuteur avant le lancement');
    }
    const taille = await ctx.etudiants[0].page.$eval('#de-attente-nom', (n) => parseFloat(getComputedStyle(n).fontSize));
    assert.ok(taille >= 40, 'nom affiché en grand : ' + taille + ' px');
    // Consigne générale : la démarche du technicien, annoncée dès la salle d'attente.
    const consigne = await texte(ctx.etudiants[0].page, '#de-consigne');
    assert.ok(/expliquez tout/.test(consigne) && /formule en lettres, avec les unités/.test(consigne) && /compte très peu/.test(consigne), consigne);
    await capture(ctx.etudiants[0].page, 'attente-etudiant');
  });
  await test('salle d\'attente : l\'enseignant voit les 11 prêts ; un rafraîchissement garde l\'étudiant en attente', async () => {
    await ctx.prof.waitForFunction(() => document.querySelectorAll('.ds-tuile--pret').length === 11, { timeout: ATTENTE });
    assert.ok(/^11 \/ 11/.test(await texte(ctx.prof, '#ds-prets')));
    await capture(ctx.prof, 'attente-enseignant');
    const carla = ctx.etudiants[2];
    await carla.page.reload({ waitUntil: 'networkidle2' });
    await carla.page.waitForSelector('#de-attente-nom', { timeout: ATTENTE });
    assert.strictEqual(await texte(carla.page, '#de-attente-nom'), carla.nom);
  });
  await test('salle d\'attente : « Ce n\'est pas mon nom » libère le nom, qui peut être repris', async () => {
    const dina = ctx.etudiants[3];
    await dina.page.click('#de-pas-moi');
    await dina.page.waitForSelector('#de-code', { timeout: ATTENTE });
    await ctx.prof.waitForFunction(() => document.querySelectorAll('.ds-tuile--pret').length === 10, { timeout: ATTENTE });
    await dina.page.type('#de-code', ctx.code);
    await dina.page.click('#de-valider-code');
    await dina.page.waitForSelector('.de-nom[data-id="' + dina.id + '"]:not(:disabled)', { timeout: ATTENTE });
    await dina.page.click('.de-nom[data-id="' + dina.id + '"]');
    await dina.page.waitForSelector('#de-confirmer', { timeout: ATTENTE });
    await dina.page.click('#de-confirmer');
    await dina.page.waitForSelector('#de-attente-nom', { timeout: ATTENTE });
    await ctx.prof.waitForFunction(() => document.querySelectorAll('.ds-tuile--pret').length === 11, { timeout: ATTENTE });
  });
  await test('l\'enseignant lance l\'épreuve : les 11 voient 3 exercices, un minuteur, 4 blocs', async () => {
    await lancerEpreuve(ctx.prof);
    for (const etu of ctx.etudiants) await etu.page.waitForSelector('.de-champ', { timeout: ATTENTE });
    for (const etu of ctx.etudiants) {
      assert.strictEqual(await etu.page.$$eval('.de-onglet', (l) => l.length), 3);
      assert.strictEqual(await etu.page.$$eval('.de-champ', (l) => l.length), 4);
      assert.ok(/^(\d:)?\d{1,2}:\d{2}$/.test(await texte(etu.page, '#de-minuteur')), 'minuteur');
    }
    assert.ok(/formule en lettres, avec les unités/.test(await texte(ctx.etudiants[0].page, '#de-consigne')), 'consigne rappelée sur la copie');
    const m = await texte(ctx.etudiants[10].page, '#de-minuteur');
    assert.ok(/^(59:5\d|1:00:00)$/.test(m), 'le minuteur démarre à 60 min (heure du serveur) : ' + m);
  });
  await test('l\'énoncé est rendu (formules KaTeX) et ne contient ni corrigé ni barème', async () => {
    const page = ctx.etudiants[0].page;
    assert.ok(await page.$('.de-enonce .katex'), 'formules rendues');
    // L'intro des questions de cours (<p class="de-cours-intro">, produite par assemblerQuestionsCours) annonce
    // volontairement « 3 points » : on la retire avant de chercher toute trace de barème ailleurs.
    const html = (await page.content()).replace(/<p class="de-cours-intro"[^>]*>[\s\S]*?<\/p>/g, '');
    assert.ok(!/corrig|barème|bareme|points/i.test(html), 'aucune trace de corrigé ou de barème dans la page');
  });
  await test('un nom pris est grisé pour un autre poste', async () => {
    const etu = await nouvelEtudiant(ctx.navigateur);
    await saisirCode(etu.page, ctx.code);
    assert.strictEqual(await etu.page.$$eval('.de-nom:disabled', (l) => l.length), 11);
    await etu.contexte.close();
  });
  await test('chaque étudiant compose : le brouillon est enregistré automatiquement', async () => {
    for (const [i, etu] of ctx.etudiants.entries()) {
      // Farid (6e) : mot-clé qui fait rendre une confiance basse à la fausse IA du MVP-4.
      await composer(etu.page, { methode: (i === 5 ? 'IA_CONFIANCE_BASSE ' : '') + 'Formule de ' + etu.nom, calcul: '12 x ' + (i + 1), resultat: String(12 * (i + 1)), unite: 'W' });
    }
    const alice = ctx.etudiants[0];
    await allerExercice(alice.page, 2);
    await composer(alice.page, { methode: 'Deuxième exercice' });
  });
  await test('le tableau de bord suit la classe en direct', async () => {
    await ctx.prof.waitForFunction(() => Array.from(document.querySelectorAll('.ds-table tbody tr')).filter((r) => r.cells[1].textContent.trim() === 'en cours').length === 11, { timeout: ATTENTE });
    const alice = await ligneTableau(ctx.prof, 'Alice M.');
    assert.ok(/^2 \/ 3/.test(alice[2]), 'exercice en cours d\'Alice : ' + alice[2]);
    assert.strictEqual(alice[3], '5 / 12');
    await capture(ctx.prof, 'mvp2-tableau-de-bord');
    await capture(ctx.etudiants[2].page, 'mvp2-copie-etudiant');
    assert.strictEqual((await ligneTableau(ctx.prof, 'Bilal K.'))[3], '4 / 12');
    assert.ok(/^(5\d|60):\d{2}$/.test(alice[4]), 'temps restant : ' + alice[4]);
  });
  await test('reconnexion : après un rafraîchissement, la copie reprend au même exercice, réponses comprises', async () => {
    const alice = ctx.etudiants[0];
    await alice.page.reload({ waitUntil: 'networkidle2' });
    await alice.page.waitForSelector('.de-champ', { timeout: ATTENTE });
    // Libellé visible de l'onglet : sans le texte réservé aux lecteurs d'écran (« commencé », .sr-only).
    assert.strictEqual(await alice.page.$eval('.de-onglet.active', (o) => { const c = o.cloneNode(true); c.querySelectorAll('.sr-only').forEach((n) => n.remove()); return c.textContent.trim(); }), 'Exercice 2');
    assert.strictEqual(await valeurChamp(alice.page, 'methode'), 'Deuxième exercice');
    await allerExercice(alice.page, 1);
    assert.strictEqual(await valeurChamp(alice.page, 'calcul'), '12 x 1');
  });
  await test('reconnexion : onglet fermé puis rouvert, la saisie non encore envoyée est retrouvée', async () => {
    const bilal = ctx.etudiants[1];
    // Saisie sans quitter le champ : pas encore envoyée au serveur, seulement gardée sur le poste.
    await remplir(bilal.page, 'methode', ' + suite');
    await bilal.page.close({ runBeforeUnload: false });
    bilal.page = await bilal.contexte.newPage();
    await preparerPage(bilal.page);
    await bilal.page.goto(E.URL_SITE + '/devoirs', { waitUntil: 'networkidle2' });
    await bilal.page.waitForSelector('.de-champ', { timeout: ATTENTE });
    assert.strictEqual(await valeurChamp(bilal.page, 'methode'), 'Formule de Bilal K. + suite');
    await attendreEnregistre(bilal.page);
    const copies = (await E.chercher('devoir_copies', 'etudiant_id', 'etu-02')).docs;
    assert.strictEqual(copies.length, 1, 'une seule copie pour Bilal');
    const rep = copies[0].reponses[copies[0].attributions[0].id];
    assert.strictEqual(rep.blocs.methode, 'Formule de Bilal K. + suite');
    // La page signale sa reprise en arrière-plan (joinSession) : le journal peut suivre l'enregistrement.
    let journalisee = false;
    for (let i = 0; i < 40 && !journalisee; i++) {
      journalisee = (await E.chercher('devoir_evenements', 'copie_id', copies[0]._id)).docs.some((e) => e.type === 'reconnect');
      if (!journalisee) await E.attendre(250);
    }
    assert.ok(journalisee, 'reconnexion journalisée');
  });
  await test('rendu anticipé : écran de confirmation seul, sans note ni corrigé', async () => {
    for (const etu of ctx.etudiants.slice(0, 10)) await rendre(etu.page);
    const html = await ctx.etudiants[0].page.content();
    assert.ok(!/corrig|barème|note|\/ ?20/i.test(html.replace(/<head[\s\S]*<\/head>/, '')), 'écran final sans note ni corrigé');
    // Copie rendue : l'étudiant n'est plus bloqué sur l'écran de fin. Un rafraîchissement ramène
    // au premier écran, et le bouton « Retour au premier écran » aussi.
    await ctx.etudiants[0].page.reload({ waitUntil: 'networkidle2' });
    await ctx.etudiants[0].page.waitForSelector('#de-entree-evaluation', { timeout: ATTENTE });
    assert.strictEqual(await ctx.etudiants[0].page.evaluate(() => localStorage.getItem('spark_devoir_eleve')), null, 'copie rendue oubliée du poste');
    const page = ctx.etudiants[1].page;
    assert.strictEqual(await texte(page, '#de-fin-accueil'), 'Retour au premier écran');
    await page.click('#de-fin-accueil');
    await page.waitForSelector('#de-entree-td', { timeout: ATTENTE });
    // Il peut repartir vers les TD, et la copie rendue ne réapparaît pas.
    await page.click('#de-entree-td');
    await page.waitForSelector('#dv-td-code', { timeout: ATTENTE });
    assert.strictEqual(await page.$('.de-nom-final'), null, 'écran de fin quitté');
  });
  await test('fin du temps : la copie du dernier étudiant est rendue automatiquement', async () => {
    const kenza = ctx.etudiants[10];
    await remplir(kenza.page, 'methode', ' (dernière seconde)');
    const copies = (await E.chercher('devoir_copies', 'etudiant_id', kenza.id)).docs;
    await E.majChamps('devoir_copies/' + copies[0]._id, { fin: new Date(Date.now() + 3000) });   // il reste 3 secondes
    await kenza.page.waitForFunction(() => { const t = document.querySelector('.de-titre'); return t && t.textContent === 'Copie rendue'; }, { timeout: ATTENTE });
    assert.ok(/automatiquement/.test(await texte(kenza.page, '.de-info')));
    const c = (await E.lire('devoir_copies/' + copies[0]._id)).donnees;
    assert.strictEqual(c.statut, 'rendue_auto');
    assert.ok(/\(dernière seconde\)$/.test(c.reponses[c.attributions[0].id].blocs.methode), 'la saisie de la dernière seconde est dans la copie');
  });
  await test('11 copies rendues ; l\'enseignant ferme la session', async () => {
    await ctx.prof.waitForFunction(() => Array.from(document.querySelectorAll('.ds-table tbody tr')).filter((r) => /^rendu/.test(r.cells[1].textContent.trim())).length === 11, { timeout: ATTENTE });
    await cliquerTexte(ctx.prof, '#dv-sessions button', 'Fermer la session');
    await ctx.prof.waitForFunction(() => !document.getElementById('ds-code'), { timeout: ATTENTE });
    const sessions = (await E.lister('devoir_sessions')).docs;
    ctx.sessionId = sessions[0]._id;
    assert.strictEqual(sessions[0].statut, 'terminee');
    const copies = (await E.chercher('devoir_copies', 'session_id', ctx.sessionId)).docs;
    assert.deepStrictEqual(copies.map((c) => c.statut).sort(), Array(10).fill('rendue').concat(['rendue_auto']));
  });
}

async function suiteMvp3(test, ctx) {
  console.log('MVP-3 — anti-triche dans le navigateur (délai par défaut : 2 s)');
  let alice, bilal, sessionId, titreAvant;
  await test('nouvelle session, deux étudiants entrent', async () => {
    await cliquerTexte(ctx.prof, '#dv-sessions button', '← Évaluations');
    ctx.code3 = await creerEtOuvrirSession(ctx.prof, 'Devoir anti-triche');
    sessionId = (await E.lister('devoir_sessions')).docs.find((s) => s.titre === 'Devoir anti-triche')._id;
    ctx.sessionId3 = sessionId;
    alice = await entrer(ctx.navigateur, ctx.code3, ctx.classe.etudiants[0]);
    bilal = await entrer(ctx.navigateur, ctx.code3, ctx.classe.etudiants[1]);
    await composer(alice.page, { methode: 'Réponse avant la sortie', calcul: '6 x 7' });
    titreAvant = await texte(alice.page, '.de-enonce .de-h2');
  });
  await test('un passage de moins de 2 s sur un autre onglet ne change rien, mais il est journalisé', async () => {
    await quitterPage(alice, 500);
    const c = await attendreCopie(alice.id, sessionId, (x) => x.absence_depuis === null, 'retour constaté');
    const ev = await E.chercher('devoir_evenements', 'copie_id', c._id);
    for (let i = 0; i < 40 && !(await E.chercher('devoir_evenements', 'copie_id', c._id)).docs.some((e) => e.bref); i++) await E.attendre(250);
    const breves = (await E.chercher('devoir_evenements', 'copie_id', c._id)).docs.filter((e) => e.bref);
    assert.strictEqual(breves.length, 1, 'une absence brève journalisée (' + ev.docs.map((e) => e.type).join() + ')');
    assert.ok(breves[0].duree_absence_ms < 2000, 'durée ' + breves[0].duree_absence_ms);
    assert.strictEqual((await copieDe(alice.id, sessionId)).changements_utilises, 0);
    assert.strictEqual(await texte(alice.page, '.de-enonce .de-h2'), titreAvant);
    assert.strictEqual(await valeurChamp(alice.page, 'methode'), 'Réponse avant la sortie');
  });
  await test('un changement d\'onglet de plus de 2 s remplace l\'exercice en cours', async () => {
    await quitterPage(alice, 2600);
    const c = await attendreCopie(alice.id, sessionId, (x) => x.changements_utilises === 1, 'incident compté');
    const invalide = c.attributions.find((a) => a.statut === 'invalidee');
    const remplacant = c.attributions.find((a) => a.remplace === invalide.id);
    assert.ok(invalide && remplacant && remplacant.statut === 'active');
    assert.strictEqual(c.reponses[invalide.id].blocs.methode, 'Réponse avant la sortie', 'réponses archivées');
    const incident = (await E.chercher('devoir_evenements', 'copie_id', c._id)).docs.find((e) => e.incident);
    assert.ok(incident.duree_absence_ms >= 2000 && incident.effet === 'remplacement', JSON.stringify(incident));
    // À l'écran : message clair et sans accusation, nouvel énoncé, blocs vides.
    await alice.page.waitForSelector('.de-message', { timeout: ATTENTE });
    const message = await texte(alice.page, '.de-message');
    assert.ok(/remplacé par un nouvel exercice/.test(message) && !/trich|fraud/i.test(message), message);
    await alice.page.waitForFunction((t) => document.querySelector('.de-enonce .de-h2').textContent.trim() !== t, { timeout: ATTENTE }, titreAvant);
    assert.strictEqual(await valeurChamp(alice.page, 'methode'), '');
    assert.strictEqual(await alice.page.$$eval('.de-onglet', (l) => l.length), 3, 'toujours 3 exercices');
    await capture(alice.page, 'mvp3-exercice-remplace');
  });
  await test('un collage est refusé et journalisé', async () => {
    await remplir(bilal.page, 'methode', 'tapé au clavier');
    // Vrai copier-coller au clavier : Ctrl+C dans un champ étranger à l'épreuve, Ctrl+V dans la réponse.
    await bilal.page.evaluate(() => {
      window.__collages = [];
      document.addEventListener('paste', (ev) => window.__collages.push(ev.defaultPrevented), false);
      const source = document.createElement('input');
      source.id = 'source-test';
      source.value = 'TEXTE COLLÉ DEPUIS AILLEURS';
      document.body.appendChild(source);
      source.focus();
      source.select();
    });
    await bilal.page.keyboard.down('Control');
    await bilal.page.keyboard.press('KeyC');
    await bilal.page.keyboard.up('Control');
    await bilal.page.$eval('.de-champ[data-bloc="methode"]', curseurEnFin);
    await bilal.page.keyboard.down('Control');
    await bilal.page.keyboard.press('KeyV');
    await bilal.page.keyboard.up('Control');
    await E.attendre(300);
    let reel = (await bilal.page.evaluate(() => window.__collages)).length > 0;
    if (!reel) {
      // Navigateur sans presse-papiers pilotable : même geste par un événement « paste » construit.
      await bilal.page.$eval('.de-champ[data-bloc="methode"]', (t) => {
        const dt = new DataTransfer();
        dt.setData('text/plain', 'TEXTE COLLÉ DEPUIS AILLEURS');
        t.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
      });
    }
    console.log('        (collage ' + (reel ? 'réel, Ctrl+V' : 'simulé par événement') + ')');
    assert.deepStrictEqual(await bilal.page.evaluate(() => window.__collages), [true], 'le collage a été intercepté et annulé');
    assert.strictEqual(await valeurChamp(bilal.page, 'methode'), 'tapé au clavier', 'rien n\'a été inséré');
    assert.ok(/collage est désactivé/.test(await texte(bilal.page, '#de-bandeau')));
    // Glisser-déposer : même refus. Second geste, compté à part : il vient plus de 400 ms après le
    // collage (en deçà, collage et dépôt passent pour un seul geste, voir _collageBloque).
    await E.attendre(450);
    await bilal.page.$eval('.de-champ[data-bloc="calcul"]', (t) => {
      const dt = new DataTransfer();
      dt.setData('text/plain', 'TEXTE DÉPOSÉ');
      window.__depot = !t.dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true }));
    });
    await E.attendre(500);
    const c = await attendreCopie(bilal.id, sessionId, (x) => x.collages_bloques === 2, 'collage et dépôt comptés');
    const evs = (await E.chercher('devoir_evenements', 'copie_id', c._id)).docs;
    const ev = evs.filter((e) => e.type === 'paste_blocked');
    assert.strictEqual(ev.length, 1);
    assert.strictEqual(ev[0].detail, 'bloc « methode »');
    const depot = evs.filter((e) => e.type === 'drop_blocked');
    assert.strictEqual(depot.length, 1);
    assert.strictEqual(depot[0].detail, 'bloc « calcul »');
    assert.strictEqual(await bilal.page.evaluate(() => window.__depot), true, 'dépôt annulé');
    assert.strictEqual(await valeurChamp(bilal.page, 'calcul'), '');
    assert.strictEqual(c.changements_utilises, 0);
  });
  await test('le tableau de bord affiche les incidents et le collage bloqué', async () => {
    await ctx.prof.waitForFunction(() => {
      const lignes = Array.from(document.querySelectorAll('.ds-table tbody tr'));
      const a = lignes.find((r) => r.cells[0].textContent.trim() === 'Alice M.');
      const b = lignes.find((r) => r.cells[0].textContent.trim() === 'Bilal K.');
      return a && b && /1 sortie de page/.test(a.cells[5].textContent) && /1 brève/.test(a.cells[5].textContent) && /2 collages bloqués/.test(b.cells[5].textContent);
    }, { timeout: ATTENTE });
    await ctx.prof.evaluate(() => { document.querySelector('.ds-journal').open = true; });
    const journal = await texte(ctx.prof, '.ds-journal');
    assert.ok(/onglet masqué|fenêtre inactive/.test(journal) && /incident n° 1 : exercice remplacé/.test(journal) && /collage bloqué/.test(journal) && /glisser-déposer bloqué/.test(journal), journal.slice(0, 400));
    await capture(ctx.prof, 'mvp3-tableau-de-bord');
  });
  await test('l\'enseignant annule l\'incident : l\'étudiant retrouve son exercice et ses réponses', async () => {
    await cliquerTexte(ctx.prof, '.ds-table button', 'Annuler le dernier incident');
    const c = await attendreCopie(alice.id, sessionId, (x) => x.changements_utilises === 0, 'incident annulé');
    assert.strictEqual(c.attributions.filter((a) => a.statut === 'remplacement_annule').length, 1);
    await alice.page.waitForFunction((t) => document.querySelector('.de-enonce .de-h2').textContent.trim() === t, { timeout: ATTENTE }, titreAvant);
    assert.strictEqual(await valeurChamp(alice.page, 'methode'), 'Réponse avant la sortie');
    assert.ok(/annulé le remplacement/.test(await texte(alice.page, '.de-message')));
  });
  await test('3 sorties de plus de 2 s : 2 remplacements, puis copie verrouillée ; l\'enseignant déverrouille', async () => {
    for (let n = 1; n <= 3; n++) {
      await quitterPage(alice, 2400);
      await attendreCopie(alice.id, sessionId, (x) => x.changements_utilises === n, 'incident n° ' + n);
    }
    const c = await copieDe(alice.id, sessionId);
    assert.strictEqual(c.statut, 'verrouillee');
    assert.strictEqual(c.attributions.filter((a) => a.statut === 'invalidee').length, 2, 'deux remplacements au plus');
    await alice.page.waitForFunction(() => { const t = document.querySelector('.de-titre'); return t && t.textContent === 'Copie en attente'; }, { timeout: ATTENTE });
    assert.ok(/Levez la main/.test(await texte(alice.page, '.de-info')));
    await capture(alice.page, 'mvp3-copie-en-attente');
    await cliquerTexte(ctx.prof, '.ds-table button', 'Déverrouiller');
    await alice.page.waitForSelector('.de-champ', { timeout: ATTENTE });
    assert.strictEqual((await copieDe(alice.id, sessionId)).statut, 'en_cours');
    await composer(alice.page, { resultat: '42' });
  });
  await test('rafraîchir la page n\'est pas compté comme une sortie', async () => {
    const avant = (await copieDe(bilal.id, sessionId)).changements_utilises;
    await bilal.page.reload({ waitUntil: 'networkidle2' });
    await bilal.page.waitForSelector('.de-champ', { timeout: ATTENTE });
    await E.attendre(1500);
    const c = await copieDe(bilal.id, sessionId);
    assert.strictEqual(c.changements_utilises, avant);
    assert.strictEqual(c.absence_depuis, null);
    await rendre(bilal.page);
    await rendre(alice.page);
  });
}

async function suiteMvp4(test, ctx) {
  console.log('MVP-4 — correction dans le navigateur (IA simulée, aucun appel réel)');
  const prof = ctx.prof;
  const farid = ctx.etudiants[5];
  let copieFarid, ficheId;
  await test('l\'enseignant ouvre la correction de la session : 11 copies à pré-corriger, rien n\'est lancé tout seul', async () => {
    // La suite précédente (règles) peut déjà avoir ramené la liste des évaluations.
    const retour = await prof.$$eval('#dv-sessions button', (l) => l.some((b) => b.textContent.trim() === '← Évaluations'));
    if (retour) await cliquerTexte(prof, '#dv-sessions button', '← Évaluations');
    await prof.waitForSelector('#dv-sessions .dv-carte', { timeout: ATTENTE });
    await prof.evaluate(() => {
      const carte = Array.from(document.querySelectorAll('#dv-sessions .dv-carte')).find((c) => c.querySelector('.dv-carte-titre').textContent.indexOf('Devoir E2E') === 0);
      Array.from(carte.querySelectorAll('button')).find((b) => b.textContent.trim() === 'Corriger').click();
    });
    await prof.waitForFunction(() => document.querySelectorAll('.ds-table tbody tr').length === 11, { timeout: ATTENTE });
    assert.strictEqual(await texte(prof, '#dc-lancer'), 'Lancer la pré-correction (11 copies)');
    await E.attendre(500);
    assert.strictEqual(ctx.fausseIa.journal.length, 0, 'aucun appel à l\'IA sans action de l\'enseignant');
    assert.strictEqual((await E.lister('devoir_corrections')).docs.length, 0);
  });
  await test('lancement manuel : les 11 copies sont pré-corrigées, sans envoyer le nom des étudiants', async () => {
    await cliquerEnDirect(prof, '#dc-lancer');
    await prof.waitForFunction(() => Array.from(document.querySelectorAll('.ds-table tbody tr')).filter((r) => /pré-corrigée, à relire/.test(r.cells[2].textContent)).length === 11, { timeout: 120000 });
    // 12 réponses non vides (11 premiers exercices + le 2e exercice d'Alice) : 12 appels, pas 33.
    assert.strictEqual(ctx.fausseIa.journal.length, 12, 'un appel par exercice réellement rempli');
    const envoye = JSON.stringify(ctx.fausseIa.journal.map((r) => r.corps));
    ctx.classe.etudiants.forEach((e) => {
      // Le nom tapé par l'étudiant dans sa réponse (« Formule de Alice M. ») fait partie de la
      // copie ; on vérifie que le serveur, lui, n'ajoute ni nom ni identifiant.
      assert.ok(envoye.indexOf('"' + e.nom + '"') === -1 && envoye.indexOf(e.id) === -1, 'identité envoyée : ' + e.nom);
    });
    assert.ok(ctx.fausseIa.journal.every((r) => r.modele === 'claude-sonnet-5-5'));
    assert.strictEqual((await E.chercher('devoir_corrections', 'session_id', ctx.sessionId)).docs.length, 33);
  });
  await test('la copie à confiance basse est en tête de la liste de relecture', async () => {
    const premiere = await prof.$eval('.ds-table tbody tr', (r) => Array.from(r.cells).map((c) => c.textContent.trim()));
    assert.strictEqual(premiere[0], 'Farid B.');
    assert.ok(/^≈ /.test(premiere[3]), 'note estimée dans la liste : ' + premiere[3]);
    await capture(prof, 'mvp4-liste-copies');
  });
  await test('écran de relecture : réponse de l\'étudiant à gauche, critères au sélecteur (barème papier) à droite', async () => {
    await cliquerTexte(prof, '.ds-table button', 'Relire');
    await prof.waitForSelector('.dc-exercice', { timeout: ATTENTE });
    copieFarid = (await E.chercher('devoir_copies', 'etudiant_id', farid.id)).docs.find((c) => c.session_id === ctx.sessionId);
    ficheId = copieFarid.attributions.find((a) => a.rang === 1).id;
    assert.strictEqual(await prof.$eval('.dc-copie .dv-h3', (h) => h.childNodes[0].textContent.trim()), 'Farid B.');
    const carte = '.dc-exercice[data-att="' + ficheId + '"]';
    assert.ok(/IA_CONFIANCE_BASSE Formule de Farid B\./.test(await texte(prof, carte + ' .dc-bloc-texte')));
    assert.ok(/Résultat attendu/.test(await texte(prof, carte + ' .dc-corrige')), 'corrigé visible de l\'enseignant');
    const meta = await texte(prof, carte + ' .dc-prop-meta');
    assert.ok(/Proposition : 5 \/ 5/.test(meta) && /confiance 30 %/.test(meta) && !/claude|sonnet|prompt/i.test(meta), meta);
    const corpsProf = await prof.$eval('body', (b) => b.innerText);
    const mention = /.{0,60}(\bIA\b|Anthropic|claude).{0,60}/.exec(corpsProf);
    assert.ok(!mention, 'mention de l\'IA sur la page enseignant : ' + (mention && mention[0]));
    // Barème papier : un groupe de boutons radio par critère (Oui / Partielle / Non), pré-réglé.
    assert.strictEqual(await prof.$$eval(carte + ' .dc-choix[role="radiogroup"]', (l) => l.length), 4, 'formule, application numérique, résultat, unités');
    assert.deepStrictEqual(await prof.$$eval(carte + ' .dc-critere[data-critere="unite"] .dc-choix-option', (l) => l.map((x) => x.textContent.trim())), ['Oui', 'Partielle', 'Non']);
    assert.strictEqual(await prof.$eval(carte + ' .dc-choix-radio[data-critere="unite"]:checked', (i) => i.value), 'valide');
    assert.strictEqual(await texte(prof, '#dc-total-' + ficheId), '5 / 5');
    assert.ok(/Il a voulu dire :/.test(await texte(prof, carte + ' .dc-critere[data-critere="methode"]')), '« Il a voulu dire » face au critère');
    // « Attendu » lu dans le corrigé de la variante, sous chaque critère de calcul.
    for (const id of ['methode', 'calcul', 'resultat', 'unite']) {
      assert.ok(await prof.$(carte + ' .dc-critere[data-critere="' + id + '"] .dc-critere-attendu'), 'attendu sous « ' + id + ' »');
    }
    assert.ok(/^Attendu : \S/.test(await texte(prof, carte + ' .dc-critere[data-critere="resultat"] .dc-critere-attendu')));
    assert.ok(await prof.$(carte + ' .dc-critere[data-critere="methode"] .dc-critere-attendu .katex'), 'formule littérale rendue par KaTeX');
    assert.strictEqual(await prof.$$eval('.dc-copie .dc-pas, .dc-copie .dc-points, .dc-copie .dc-commentaire, .dc-copie .dc-axes, .dc-copie .dc-demarche', (l) => l.length), 0, 'ni −/+, ni points à saisir, ni commentaire, axes ou démarche');
    assert.strictEqual(await prof.$$eval('.dc-exercice', (l) => l.length), 3);
    await capture(prof, 'mvp4-relecture');
  });
  await test('modification manuelle : un critère passé de Oui à Non, la note change, la proposition reste affichée et enregistrée', async () => {
    const carte = '.dc-exercice[data-att="' + ficheId + '"]';
    const unite = carte + ' .dc-critere[data-critere="unite"]';
    await cliquerCentre(prof, unite + ' .dc-choix-option--ko');
    assert.strictEqual(await prof.$eval(carte + ' .dc-choix-radio[data-critere="unite"]:checked', (i) => i.value), 'invalide');
    assert.strictEqual(await texte(prof, '#dc-total-' + ficheId), '4 / 5', 'total de l\'exercice recalculé à l\'écran');
    assert.strictEqual(await texte(prof, unite + ' .dc-critere-obtenus'), '0');
    // Clavier : flèches dans le groupe radio (Partielle), puis retour sur Non.
    await prof.focus(carte + ' .dc-choix-radio[data-critere="unite"]:checked');
    await prof.keyboard.press('ArrowLeft');
    assert.strictEqual(await prof.$eval(carte + ' .dc-choix-radio[data-critere="unite"]:checked', (i) => i.value), 'partiel');
    assert.strictEqual(await texte(prof, '#dc-total-' + ficheId), '4,5 / 5');
    await prof.keyboard.press('ArrowRight');
    assert.strictEqual(await texte(prof, '#dc-total-' + ficheId), '4 / 5');
    await capture(prof, 'mvp4-papier-modifie');
    await prof.click(carte + ' .dc-enregistrer');
    await prof.waitForFunction((sel) => /modifiée par vous/.test(document.querySelector(sel + ' .dc-colonne-titre:not(:first-child), ' + sel).textContent), { timeout: ATTENTE }, carte);
    const f = (await E.lire('devoir_corrections/' + ficheId)).donnees;
    assert.deepStrictEqual([f.finale.note, f.finale.note_max, f.source, f.statut, f.modifications.length], [4, 5, 'enseignant', 'brouillon', 1]);
    const u = f.finale.criteres.find((c) => c.critere_id === 'unite');
    assert.deepStrictEqual([u.choix, u.points_obtenus], ['invalide', 0]);
    assert.strictEqual(f.modifications[0].conflit, undefined, 'pas de conflit : la fiche n\'a pas changé ailleurs');
    assert.deepStrictEqual([f.ia.note_proposee, f.ia.criteres.find((c) => c.critere_id === 'unite').statut, f.ia.confiance], [5, 'valide', 0.3], 'proposition de l\'IA conservée');
    assert.ok(/Proposé : Oui/.test(await texte(prof, unite + ' .dc-critere-prop')), 'la proposition reste lisible à côté du choix modifié');
    assert.strictEqual(await prof.$eval(carte + ' .dc-choix-radio[data-critere="unite"]:checked', (i) => i.value), 'invalide');
    assert.strictEqual(await texte(prof, '#dc-total-' + ficheId), '4 / 5');
  });
  await test('validation : note finale sur 20, enregistrée côté enseignant', async () => {
    await prof.click('#dc-valider');
    await prof.waitForSelector('#dc-note-finale', { timeout: ATTENTE });
    // Barème papier : 4 points sur 15 (deux exercices laissés vides) → 5,33 → 5,5 / 20.
    assert.ok(/5,5 \/ 20/.test(await texte(prof, '#dc-note-finale')), await texte(prof, '#dc-note-finale'));
    const p = (await E.lire('devoir_copies_prive/' + copieFarid._id)).donnees;
    assert.deepStrictEqual([p.correction.statut, p.correction.note_finale, p.correction.points, p.correction.points_max], ['validee', 5.5, 4, 15]);
    const f = (await E.chercher('devoir_corrections', 'copie_id', copieFarid._id)).docs;
    assert.ok(f.length === 3 && f.every((x) => x.statut === 'validee'));
    // Copie validée : « Copie à rendre (PDF) » aussi sur la fiche (pas seulement dans la liste).
    assert.strictEqual(await texte(prof, '#dc-copie-pdf'), 'Copie à rendre (PDF)');
    await capture(prof, 'mvp4-copie-validee');
  });
  await test('l\'étudiant ne voit rien avant publication : ni note, ni correction, ni corrigé', async () => {
    // Copie rendue : un rechargement ramène au premier écran (la copie n'est plus gardée sur le poste).
    await farid.page.reload({ waitUntil: 'networkidle2' });
    await farid.page.waitForSelector('#de-entree-evaluation', { timeout: ATTENTE });
    const html = (await farid.page.content()).replace(/<head[\s\S]*<\/head>/, '');
    assert.ok(!/5,5|\/ ?20|note|corrig|barème|justification/i.test(html), 'écran de l\'étudiant sans note ni correction');
    // Depuis le navigateur de l'étudiant, avec sa propre identité : tout accès direct est refusé.
    const acces = await farid.page.evaluate(async (copieId, attId) => {
      const db = firebase.app('devoir').firestore();
      const essai = async (ref) => { try { await ref.get(); return 'lu'; } catch (e) { return e.code; } };
      const copie = (await db.collection('devoir_copies').doc(copieId).get()).data();
      return {
        correction: await essai(db.collection('devoir_corrections').doc(attId)),
        corrections: await essai(db.collection('devoir_corrections').where('copie_id', '==', copieId)),
        prive: await essai(db.collection('devoir_copies_prive').doc(copieId)),
        exercices: await essai(db.collection('devoir_exercices')),
        copie: JSON.stringify(copie)
      };
    }, copieFarid._id, ficheId);
    assert.deepStrictEqual([acces.correction, acces.corrections, acces.prive, acces.exercices], ['permission-denied', 'permission-denied', 'permission-denied', 'permission-denied']);
    assert.ok(!/"note|"correction|"points|"corrige|"bareme|"validee/.test(acces.copie), 'la copie lue par l\'étudiant ne porte ni note ni correction');
    const refus = await farid.page.evaluate(async (copieId) => {
      try { await DevoirFirebase.appeler('validateCorrection', { copie_id: copieId }); return 'accepté'; } catch (e) { return e.code; }
    }, copieFarid._id);
    assert.strictEqual(refus, 'functions/permission-denied');
  });
  await test('navigation entre les copies, puis retour à la liste : la copie validée affiche sa note', async () => {
    // Validée, la copie de Farid est passée en fin de liste : on remonte vers la précédente.
    assert.ok(await prof.$('#dc-suivante[disabled]'), 'dernière copie : pas de suivante');
    const precedente = await prof.$('#dc-precedente:not([disabled])');
    assert.ok(precedente, 'bouton « Précédente » actif');
    await precedente.click();
    await prof.waitForFunction(() => document.querySelector('.dc-copie .dv-h3').childNodes[0].textContent.trim() !== 'Farid B.', { timeout: ATTENTE });
    await cliquerTexte(prof, '.dc-nav button', '← Liste des copies');
    await prof.waitForFunction(() => {
      const r = Array.from(document.querySelectorAll('.ds-table tbody tr')).find((x) => x.cells[0].textContent.trim() === 'Farid B.');
      return r && /validée/.test(r.cells[2].textContent) && /5,5 \/ 20/.test(r.cells[4].textContent);
    }, { timeout: ATTENTE });
    const derniere = await prof.$eval('.ds-table tbody tr:last-child', (r) => r.cells[0].textContent.trim());
    assert.strictEqual(derniere, 'Farid B.', 'une copie validée passe en fin de liste');
  });
  await test('copie à rendre (PDF) : seule la copie validée a le bouton ; la page reprend sa note, sans mention de pré-correction', async () => {
    const boutons = await prof.$$eval('.ds-table tbody tr', (l) => l.filter((r) => r.querySelector('.dc-copie-pdf')).map((r) => r.cells[0].textContent.trim()));
    assert.deepStrictEqual(boutons, ['Farid B.'], 'bouton sur la seule copie validée');
    const nouvelle = new Promise((ok) => prof.browserContext().once('targetcreated', (t) => ok(t.page())));
    await prof.click('.ds-table tbody tr:last-child .dc-copie-pdf');
    const pdf = await nouvelle;
    await pdf.waitForFunction(() => document.title.startsWith('Devoir-') && /Farid-B$/.test(document.title) && document.querySelector('.p-ex'), { timeout: ATTENTE });
    const corps = await pdf.evaluate(() => document.body.innerText);
    assert.ok(/Farid B\./.test(corps), 'nom');
    assert.ok(/5,5 \/ 20/.test(corps), 'note sur 20 : ' + corps.slice(0, 400));
    assert.ok(/Corrigé/.test(corps), 'corrigé');
    assert.ok(!/pré-correction|\bIA\b/i.test(corps), 'aucune mention de pré-correction');
    assert.ok(!/\$/.test(corps), 'aucun LaTeX brut');
    await pdf.close();
  });
}

// ── Questions rédigées, retardataire et suivi ────────────────────────────────
const REDACTION_ALICE = 'L\'isolant ajoute une résistance thermique : le tube perd moins de chaleur. Au-delà d\'une certaine épaisseur, le gain ne vaut plus le coût.';

// Affiche l'exercice de la copie qui a (ou non) un seul bloc de saisie : la question rédigée.
async function allerExerciceRedige(page, redige) {
  const n = await page.$$eval('.de-onglet', (l) => l.length);
  for (let i = 1; i <= n; i++) {
    await allerExercice(page, i);
    // Blocs, pas champs : un bloc rédigé peut contenir plusieurs lignes de texte.
    const blocs = await page.$$eval('.de-champ', (l) => new Set(l.map((t) => t.getAttribute('data-bloc'))).size);
    if ((blocs === 1) === redige) return i;
  }
  throw new Error('exercice ' + (redige ? 'rédigé' : 'mixte') + ' introuvable dans la copie');
}

async function suiteRedige(test, ctx) {
  console.log('Questions rédigées, retardataire et suivi dans le navigateur');
  const prof = ctx.prof;
  let alice, bilal, sessionId, copieAlice, ficheRedige;
  await test('nouveau devoir sur un chapitre à questions rédigées : le résumé les annonce', async () => {
    await cliquerTexte(prof, '#dv-sessions button', '← Évaluations');
    await prof.waitForSelector('#dv-sessions .dv-toolbar', { timeout: ATTENTE });
    await cliquerTexte(prof, '#dv-sessions button', '+ Nouveau devoir');
    await prof.waitForSelector('#ds-chapitre', { timeout: ATTENTE });
    await prof.select('#ds-chapitre', '02');
    assert.strictEqual(await texte(prof, '#ds-nb-rediges'), '2', 'les deux exercices du chapitre sont à rédiger');
    await prof.select('#ds-genre', 'calcul');
    assert.ok(/0 exercice/.test(await texte(prof, '#ds-resume')), 'filtre « calculs seulement » : plus rien sur ce chapitre');
    await cliquerTexte(prof, '#dv-sessions button', 'Annuler');
    await prof.waitForSelector('#dv-sessions .dv-toolbar', { timeout: ATTENTE });
    ctx.codeR = await creerEtOuvrirSession(prof, 'Devoir rédigé', false, { chapitre: '02', n: 2 });
    sessionId = (await E.lister('devoir_sessions')).docs.find((s) => s.titre === 'Devoir rédigé')._id;
    alice = await entrer(ctx.navigateur, ctx.codeR, ctx.classe.etudiants[0], true);
    await lancerEpreuve(prof);
    await alice.page.waitForSelector('.de-champ', { timeout: ATTENTE });
  });
  await test('question rédigée : une grande zone de saisie, sans rien du corrigé dans la page', async () => {
    await allerExerciceRedige(alice.page, true);
    assert.strictEqual(await alice.page.$$eval('.de-champ', (l) => l.length), 1, 'un seul bloc : la rédaction');
    const zone = await alice.page.$eval('.de-champ--long', (t) => ({ editable: t.isContentEditable, max: t.closest('.de-eq-pile').getAttribute('data-max'), hauteur: t.getBoundingClientRect().height }));
    assert.ok(zone.editable && zone.max === '6000' && zone.hauteur >= 150, JSON.stringify(zone));
    assert.ok(/réponse rédigée/.test(await texte(alice.page, '.de-bloc-label')));
    const html = await alice.page.content();
    assert.ok(!/corrig|barème|bareme|points|attendu|résistance thermique entre/i.test(html), 'ni corrigé, ni barème, ni élément attendu dans la page');
    await composer(alice.page, { redaction: REDACTION_ALICE });
    // Un seul cadre, libellé pour les lecteurs d'écran ; les équations s'y insèrent au fil du texte.
    assert.ok(/réponse rédigée/i.test(await alice.page.$eval('.de-champ--long', (t) => t.getAttribute('aria-label') || '')), 'cadre libellé');
    await alice.page.waitForSelector('.de-eq-ajout[data-type="equation"][data-pile="redaction"]:not([hidden])', { timeout: ATTENTE });
    assert.strictEqual(await valeurChamp(alice.page, 'redaction'), REDACTION_ALICE);
    await capture(alice.page, 'redige-saisie-etudiant');
  });
  await test('exercice mixte : quatre blocs de calcul et un bloc de conclusion rédigée', async () => {
    await allerExerciceRedige(alice.page, false);
    assert.deepStrictEqual(await alice.page.$$eval('.de-champ', (l) => l.map((t) => [t.getAttribute('data-bloc'), t.classList.contains('de-champ--long')])),
      [['methode', false], ['calcul', false], ['resultat', false], ['unite', false], ['redaction', true]]);
    const sansLibelle = await alice.page.$$eval('textarea.de-champ', (l) => l.filter((t) => !t.getAttribute('aria-label') && !t.closest('label')).map((t) => t.getAttribute('data-bloc')));
    assert.deepStrictEqual(sansLibelle, [], 'chaque champ de texte a un libellé lisible par un lecteur d\'écran');
    await composer(alice.page, { methode: 'I = P / U', calcul: '1500 / 230', resultat: '6,5', unite: 'A', redaction: 'IA_INCERTAIN Le courant reste sous le calibre : le disjoncteur convient.' });
    await capture(alice.page, 'mixte-saisie-etudiant');
  });
  await test('retardataire : prévenu du temps restant avant de confirmer, il finit en même temps que la classe', async () => {
    // Simule un lancement vieux de 12 minutes : il reste 48 minutes à toute la classe.
    const lancement = Date.now() - 12 * 60000;
    const finClasse = new Date(lancement + 60 * 60000);
    copieAlice = await copieDe(alice.id, sessionId);
    await E.majChamps('devoir_sessions/' + sessionId, { lancee_a: new Date(lancement), fin_prevue: finClasse });
    await E.majChamps('devoir_copies/' + copieAlice._id, { fin: finClasse });
    bilal = await nouvelEtudiant(ctx.navigateur);
    Object.assign(bilal, ctx.classe.etudiants[1]);
    await saisirCode(bilal.page, ctx.codeR);
    await bilal.page.click('.de-nom[data-id="' + bilal.id + '"]');
    await bilal.page.waitForSelector('#de-confirmer', { timeout: ATTENTE });
    const annonce = await texte(bilal.page, '.de-confirmation');
    assert.ok(/déjà lancée : il reste environ 4[78] minutes/.test(annonce) && /terminerez en même temps que la classe/.test(annonce), annonce);
    await capture(bilal.page, 'retardataire-confirmation');
    await bilal.page.click('#de-confirmer');
    await bilal.page.waitForSelector('.de-champ', { timeout: ATTENTE });
    const message = await texte(bilal.page, '.de-message');
    assert.ok(/entré après le lancement/.test(message) && /soit 48 minutes/.test(message) && /même heure/.test(message), message);
    const m = await texte(bilal.page, '#de-minuteur');
    assert.ok(/^4[78]:\d{2}$/.test(m), 'minuteur du retardataire : ' + m);
    await alice.page.waitForFunction(() => /^4[78]:\d{2}$/.test(document.getElementById('de-minuteur').textContent), { timeout: ATTENTE });
    const c = await copieDe(bilal.id, sessionId);
    assert.strictEqual(c.fin.getTime(), finClasse.getTime(), 'même heure de fin, fixée par le serveur');
    await capture(bilal.page, 'retardataire-copie');
    await prof.waitForFunction(() => { const r = document.querySelector('.ds-retard'); return r && /entré 12 min après le lancement/.test(r.textContent); }, { timeout: ATTENTE });
    await capture(prof, 'retardataire-tableau-de-bord');
  });
  await test('rendu puis pré-correction : chaque élément attendu est noté, avec le passage cité', async () => {
    await allerExerciceRedige(bilal.page, true);
    await composer(bilal.page, { redaction: 'IA_CITATION_INVENTEE On isole le tube pour garder la chaleur.' });
    await rendre(alice.page);
    await rendre(bilal.page);
    await cliquerTexte(prof, '#dv-sessions button', 'Fermer la session');
    await prof.waitForFunction(() => !document.getElementById('ds-code'), { timeout: ATTENTE });
    await cliquerTexte(prof, '#dv-sessions button', '← Évaluations');
    await prof.waitForSelector('#dv-sessions .dv-carte', { timeout: ATTENTE });
    await prof.evaluate(() => {
      const carte = Array.from(document.querySelectorAll('#dv-sessions .dv-carte')).find((c) => c.querySelector('.dv-carte-titre').textContent.indexOf('Devoir rédigé') === 0);
      Array.from(carte.querySelectorAll('button')).find((b) => b.textContent.trim() === 'Corriger').click();
    });
    await prof.waitForFunction(() => document.querySelectorAll('.ds-table tbody tr').length === 2, { timeout: ATTENTE });
    await cliquerEnDirect(prof, '#dc-lancer');
    await prof.waitForFunction(() => Array.from(document.querySelectorAll('.ds-table tbody tr')).filter((r) => /pré-corrigée, à relire/.test(r.cells[2].textContent)).length === 2, { timeout: 120000 });
    const lignes = await prof.$$eval('.ds-table tbody tr', (l) => l.map((r) => Array.from(r.cells).map((c) => c.textContent.trim())));
    const ligneBilal = lignes.find((r) => r[0] === 'Bilal K.');
    const ligneAlice = lignes.find((r) => r[0] === 'Alice M.');
    // Les signalements ne sont plus dans la liste (colonne « À regarder » retirée) : ils restent
    // dans l'écran de la copie. La liste donne la note estimée.
    assert.ok(/^≈ /.test(ligneBilal[3]) && /^≈ /.test(ligneAlice[3]), 'note estimée : ' + ligneBilal[3] + ' / ' + ligneAlice[3]);
    await capture(prof, 'redige-liste-copies');
  });
  await test('relecture : élément attendu, texte du corrigé, passage cité surligné dans la copie, doute affiché', async () => {
    await prof.evaluate(() => {
      const r = Array.from(document.querySelectorAll('.ds-table tbody tr')).find((x) => x.cells[0].textContent.trim() === 'Alice M.');
      r.querySelector('button').click();
    });
    await prof.waitForSelector('.dc-exercice', { timeout: ATTENTE });
    copieAlice = await copieDe(alice.id, sessionId);
    const p = (await E.lire('devoir_copies_prive/' + copieAlice._id)).donnees;
    ficheRedige = copieAlice.attributions.find((a) => p.attributions[a.id].exercice_id === 'demo-redige-isolation').id;
    const ficheMixte = copieAlice.attributions.find((a) => a.id !== ficheRedige).id;
    const carte = '.dc-exercice[data-att="' + ficheRedige + '"]';
    assert.strictEqual(await prof.$$eval(carte + ' .dc-critere--element', (l) => l.length), 2, 'un critère par élément attendu');
    const critere = await texte(prof, carte + ' .dc-critere[data-critere="pertes"]');
    assert.ok(/Élément attendu/.test(critere) && /Réduire les pertes thermiques/.test(critere) && /Attendu : L'isolant augmente la résistance thermique/.test(critere), critere);
    assert.ok(/Passage cité : « L'isolant ajoute une résistance/.test(critere), critere);
    // Barème papier : élément à 1 point, paliers Tout / ¾ / ½ / 0, pré-réglé sur la proposition.
    assert.deepStrictEqual(await prof.$$eval(carte + ' .dc-critere[data-critere="pertes"] .dc-choix-option', (l) => l.map((x) => x.textContent.trim())), ['Tout', '¾', '½', '0']);
    assert.strictEqual(await prof.$eval(carte + ' .dc-choix-radio[data-critere="pertes"]:checked', (i) => i.value), 'tout');
    assert.strictEqual(await texte(prof, '#dc-total-' + ficheRedige), '2 / 2');
    assert.ok(/^L'isolant ajoute une résistance/.test(await texte(prof, carte + ' .dc-bloc-texte mark.dc-cite')), 'passage surligné dans la réponse de l\'étudiant');
    assert.ok(/Éléments de réponse attendus/.test(await texte(prof, carte + ' .dc-corrige')) && !/Résultat attendu/.test(await texte(prof, carte + ' .dc-corrige')), 'corrigé sans résultat numérique');
    const mixte = '.dc-exercice[data-att="' + ficheMixte + '"]';
    assert.ok(/Résultat attendu : I = /.test(await texte(prof, mixte + ' .dc-corrige')), 'exercice mixte : résultat du calcul dans le corrigé');
    assert.strictEqual(await prof.$$eval(mixte + ' .dc-critere', (l) => l.length), 5, 'quatre blocs de calcul et un élément rédigé');
    assert.ok(/incertain/.test(await texte(prof, mixte + ' .dc-critere--incertain')), 'doute de l\'IA affiché sur le critère');
    // Barème papier : plus de démarche du technicien relevée.
    assert.strictEqual(await prof.$$eval(mixte + ' .dc-demarche', (l) => l.length), 0, 'démarche retirée');
    await capture(prof, 'redige-relecture');
  });
  await test('l\'enseignant passe un élément à ½ et valide : note finale calculée', async () => {
    const carte = '.dc-exercice[data-att="' + ficheRedige + '"]';
    await cliquerCentre(prof, carte + ' .dc-choix-radio[data-critere="epaisseur"][value="moitie"]');
    assert.strictEqual(await texte(prof, '#dc-total-' + ficheRedige), '1,5 / 2');
    await prof.click('#dc-valider');
    await prof.waitForSelector('#dc-note-finale', { timeout: ATTENTE });
    // Barème papier : 1,5 + 6 points sur 8 → 18,75 → 19 / 20.
    assert.ok(/19 \/ 20/.test(await texte(prof, '#dc-note-finale')), await texte(prof, '#dc-note-finale'));
    const f = (await E.lire('devoir_corrections/' + ficheRedige)).donnees;
    assert.deepStrictEqual([f.statut, f.finale.note, f.ia.note_proposee, f.chapitre], ['validee', 1.5, 2, '02']);
    assert.strictEqual(f.finale.criteres.find((c) => c.critere_id === 'epaisseur').choix, 'moitie');
  });
  await test('l\'étudiant ne voit toujours ni note, ni élément attendu, ni citation', async () => {
    // Copie rendue : un rechargement ramène au premier écran (la copie n'est plus gardée sur le poste).
    await alice.page.reload({ waitUntil: 'networkidle2' });
    await alice.page.waitForSelector('#de-entree-evaluation', { timeout: ATTENTE });
    const html = (await alice.page.content()).replace(/<head[\s\S]*<\/head>/, '');
    assert.ok(!/19|\/ ?20|note|corrig|attendu|cité/i.test(html), 'écran de l\'étudiant sans note ni correction');
    const brut = await alice.page.evaluate(async (copieId) => JSON.stringify((await firebase.app('devoir').firestore().collection('devoir_copies').doc(copieId).get()).data()), copieAlice._id);
    assert.ok(!/"attendu|"elements|"criteres|"extrait|"note|"correction/.test(brut));
  });
  await test('suivi : par étudiant et par chapitre, à partir des seules copies validées', async () => {
    await cliquerTexte(prof, '.dv-subtab', 'Suivi');
    await prof.waitForSelector('.su-table', { timeout: ATTENTE });
    const lignes = await prof.$$eval('.su-table tbody tr', (l) => l.map((r) => Array.from(r.cells).map((c) => c.textContent.trim())));
    const entetes = await prof.$$eval('.su-table thead th', (l) => l.map((c) => c.textContent.trim()));
    // Fiches papier : aucune erreur relevée, la colonne « Erreurs » n'est pas affichée (revue du 2026-12-19).
    assert.deepStrictEqual(entetes, ['Étudiant', 'Moyenne des devoirs', 'TD (moy.)', '01', '02']);
    const a = lignes.find((r) => r[0] === 'Alice M.');
    assert.ok(/^19,0\s+1 devoir$/.test(a[1]), 'moyenne d\'Alice : ' + a[1]);
    assert.ok(a[2] === '—' && a[3] === '—' && /^18,8\s+2 ex\.$/.test(a[4]), 'TD et chapitres d\'Alice : ' + a.join(' | '));
    const f = lignes.find((r) => r[0] === 'Farid B.');
    assert.ok(/^5,5\s+1 devoir$/.test(f[1]) && /3 ex\./.test(f[3]) && f[4] === '—', 'Farid (validé au MVP-4, chapitre 01) : ' + f.join(' | '));
    assert.ok(/aucune copie validée/.test(lignes.find((r) => r[0] === 'Bilal K.')[1]), 'copie pré-corrigée mais non validée : absente du suivi');
    await capture(prof, 'suivi-classe');
    await cliquerTexte(prof, '.su-nom', 'Alice M.');
    await prof.waitForSelector('.su-etudiant[data-etudiant="etu-01"]', { timeout: ATTENTE });
    const detail = await texte(prof, '.su-etudiant');
    assert.ok(/Devoir rédigé/.test(detail) && /19,0 \/ 20/.test(detail) && /Éléments rédigés/.test(detail) && /Où les points se perdent/.test(detail), detail.slice(0, 400));
    assert.strictEqual(await prof.$('#su-recurrentes'), null, 'fiches papier : pas de bloc « Erreurs qui reviennent » vide');
    // Barème papier : part des points = moyenne des choix. Éléments rédigés : « pertes » Tout (1),
    // « épaisseur » ½ (0,5), conclusion du mixte Tout (1) → 2,5 / 3 = 83 %. Calcul du mixte : tout juste.
    const taux = await prof.$$eval('.su-critere[data-critere]', (l) => l.map((x) => x.getAttribute('data-critere') + ' ' + x.querySelector('.su-critere-taux').textContent.trim()));
    assert.deepStrictEqual(taux, ['methode 100 %', 'calcul 100 %', 'resultat 100 %', 'unite 100 %', '__elements 83 %'], 'critères dans le suivi : ' + taux.join(' | '));
    assert.strictEqual(await prof.$('#su-demarche'), null, 'fiches papier : plus de démarche du technicien');
    await capture(prof, 'suivi-etudiant');
  });
  await test('suivi : l\'enseignant supprime une note, puis réinitialise le suivi de la classe', async () => {
    // Toute suppression se confirme en tapant « supprimer » (et le nom) : une simple validation ne suffit pas.
    const repondre = (reponse) => prof.evaluate((rep) => { window.__question = ''; window.prompt = (q) => { window.__question = q; return rep; }; }, reponse);
    // Une note : « Supprimer » dans le détail de Farid.
    await cliquerTexte(prof, '.su-nom', 'Farid B.');
    await prof.waitForSelector('.su-etudiant[data-etudiant="etu-06"] .su-supprimer', { timeout: ATTENTE });
    const copieFarid = await prof.$eval('.su-etudiant .su-supprimer', (b) => b.closest('tr').getAttribute('data-copie'));
    await repondre('');                                   // « OK » sans rien taper : rien ne part
    await prof.click('.su-etudiant .su-supprimer');
    await attendreToast(prof, /^Vous n'avez pas tapé « supprimer Farid B\. » : rien n'a été supprimé\.$/, 'confirmation vide');
    assert.ok((await E.lire('devoir_copies/' + copieFarid)).ok, 'copie de Farid gardée');
    await repondre('  SUPPRIMER   farid b.  ');          // majuscules et espaces en trop : acceptés
    await prof.click('.su-etudiant .su-supprimer');
    await prof.waitForFunction(() => Array.from(document.querySelectorAll('.su-table tbody tr')).some((r) => r.cells[0].textContent.trim() === 'Farid B.' && /aucune copie validée/.test(r.textContent)), { timeout: ATTENTE });
    assert.strictEqual((await E.lire('devoir_copies/' + copieFarid)).ok, false, 'copie de Farid supprimée');
    assert.strictEqual((await E.lire('devoir_copies_prive/' + copieFarid)).ok, false, 'note de Farid supprimée');
    // Toute la classe : « supprimer » suivi du nom de la classe. Le nom seul ne suffit pas.
    const nomClasse = await prof.evaluate(() => DevoirAdmin._classes.find((c) => c.id === DevoirSuivi._classeId).nom);
    await repondre(nomClasse);
    await prof.click('#su-reinitialiser');
    await attendreToast(prof, /^Vous n'avez pas tapé « supprimer .+ » : rien n'a été supprimé\.$/, 'nom seul');
    assert.ok(await prof.$('.su-table'), 'suivi intact');
    await repondre('supprimer ' + nomClasse);
    await prof.click('#su-reinitialiser');
    await prof.waitForSelector('#su-vide', { timeout: ATTENTE });
    const question = await prof.evaluate(() => window.__question);
    assert.ok(/^Réinitialiser le suivi de « /.test(question) && /seront supprimées définitivement/.test(question) && question.endsWith('Pour confirmer, tapez : supprimer ' + nomClasse), question);
    assert.strictEqual(await prof.$('#su-reinitialiser'), null, 'plus de bouton sans note');
  });
  await test('évaluations : l\'enseignant supprime un devoir fermé (séance et copies)', async () => {
    await cliquerTexte(prof, '.dv-subtab', 'Évaluations');
    await prof.waitForSelector('.dv-supprimer-devoir', { timeout: ATTENTE });
    assert.ok(!(await prof.$$eval('.dv-carte', (l) => l.filter((c) => /Ouverte/.test(c.textContent) && c.querySelector('.dv-supprimer-devoir')).length)), 'pas de suppression d\'un devoir ouvert');
    const avant = await prof.$$eval('.dv-supprimer-devoir', (l) => l.length);
    const sessionId = await prof.$eval('.dv-supprimer-devoir', (b) => /'([^']+)'/.exec(b.getAttribute('onclick'))[1]);
    const copies = (await E.chercher('devoir_copies', 'session_id', sessionId)).docs;
    await prof.evaluate(() => { window.prompt = () => 'oui'; });
    await prof.click('.dv-supprimer-devoir');
    await attendreToast(prof, /^Vous n'avez pas tapé « supprimer » : rien n'a été supprimé\.$/, 'confirmation fausse');
    assert.ok((await E.lire('devoir_sessions/' + sessionId)).ok, 'séance gardée');
    await prof.evaluate(() => { window.__question = ''; window.prompt = (q) => { window.__question = q; return 'supprimer'; }; });
    await prof.click('.dv-supprimer-devoir');
    await attendreToast(prof, /^Devoir supprimé\.$/, 'suppression du devoir');
    assert.ok(/^Supprimer définitivement le devoir « /.test(await prof.evaluate(() => window.__question)), 'question posée');
    await prof.waitForFunction((n) => document.querySelectorAll('.dv-supprimer-devoir').length === n - 1, { timeout: ATTENTE }, avant);
    assert.strictEqual((await E.lire('devoir_sessions/' + sessionId)).ok, false, 'séance supprimée');
    assert.deepStrictEqual((await E.chercher('devoir_copies', 'session_id', sessionId)).docs, [], copies.length + ' copie(s) supprimée(s)');
  });
}

// ── Mode équation : éditeur visuel (MathLive), sauvegarde, repli, correction ──

async function valeurEquation(page, bloc) {
  return page.$eval('math-field[data-bloc-eq="' + bloc + '"]', (m) => m.getValue('latex-without-placeholders'));
}

// Comme l'étudiant, qui attend de voir le curseur dans l'équation avant de taper.
async function attendreFocusEquation(page, bloc) {
  await page.waitForFunction((b) => { const a = document.activeElement; return a && a.getAttribute('data-bloc-eq') === b; }, { timeout: ATTENTE }, bloc);
}

// Réveil anticipé : une fonction inutilisée met ~7 s à démarrer. La page étudiant les réveille
// toutes en arrière-plan dès son ouverture, pendant que l'étudiant lit le premier écran.
// ── Questions de cours (2026-12-12) : 3 questions tirées par étudiant, 1 point chacune (barème papier) ──
// Démonstration : chapitre 03 = un exercice de calcul et 5 questions de cours.
async function suiteCours(test, ctx) {
  console.log('Questions de cours dans le navigateur (création, onglet en tête de copie, banque)');
  if (!ctx.prof) ctx.prof = await ouvrirPanneauDevoirs(ctx.navigateur);
  const prof = ctx.prof;
  let etu, sessionId;
  await test('cours : le formulaire de création annonce la partie cours, ou son absence', async () => {
    await cliquerTexte(prof, '.dv-subtab', 'Évaluations');
    await prof.waitForSelector('#dv-sessions .dv-toolbar', { timeout: ATTENTE });
    await cliquerTexte(prof, '#dv-sessions button', '+ Nouveau devoir');
    await prof.waitForSelector('#ds-chapitre', { timeout: ATTENTE });
    await prof.select('#ds-chapitre', '01');
    await prof.waitForSelector('#ds-cours', { timeout: ATTENTE });
    assert.ok(/pas de questions de cours/.test(await texte(prof, '#ds-cours')) && /notés sur 20/.test(await texte(prof, '#ds-cours')), await texte(prof, '#ds-cours'));
    await prof.select('#ds-chapitre', '03');
    await prof.waitForFunction(() => /3 questions de cours/.test((document.getElementById('ds-cours') || {}).textContent || ''), { timeout: ATTENTE });
    const t = await texte(prof, '#ds-cours');
    assert.ok(/parmi 5/.test(t) && /3 points\s+\(1 par question\)/.test(t) && /ramenée sur 20/.test(t) && !/pour 17/.test(t), t);
    await capture(prof, 'cours-creation');
    await cliquerTexte(prof, '#dv-sessions button', 'Annuler');
    await prof.waitForSelector('#dv-sessions .dv-toolbar', { timeout: ATTENTE });
  });
  await test('cours : salle d\'attente, puis onglet « Questions de cours » en tête, trois cadres, rien du corrigé', async () => {
    const code = await creerEtOuvrirSession(prof, 'Devoir avec cours', false, { chapitre: '03', n: 1 });
    sessionId = (await E.lister('devoir_sessions')).docs.find((s) => s.titre === 'Devoir avec cours')._id;
    assert.deepStrictEqual((await E.lire('devoir_sessions/' + sessionId)).donnees.cours.nb, 3);
    // Écran du choix du nom : « … · 3 questions de cours · 1 exercice · … minutes ».
    etu = Object.assign(await nouvelEtudiant(ctx.navigateur), ctx.classe.etudiants[7]);
    await saisirCode(etu.page, code);
    assert.ok(/3 questions de cours · 1 exercice/.test(await texte(etu.page, '.de-carte .de-info')), await texte(etu.page, '.de-carte .de-info'));
    await etu.page.click('.de-nom[data-id="' + etu.id + '"]');
    await etu.page.waitForSelector('#de-confirmer', { timeout: ATTENTE });
    await etu.page.click('#de-confirmer');
    await etu.page.waitForSelector('#de-attente-nom', { timeout: ATTENTE });
    await lancerEpreuve(prof);
    await etu.page.waitForSelector('.de-champ[data-bloc="q1"]', { timeout: ATTENTE });
    assert.deepStrictEqual(await etu.page.$$eval('.de-onglet', (l) => l.map((o) => [o.textContent.replace(/\s+/g, ' ').trim(), o.classList.contains('de-onglet--cours')])),
      [['Questions de cours', true], ['Exercice 1', false]]);
    assert.deepStrictEqual(await etu.page.$$eval('.de-champ', (l) => Array.from(new Set(l.map((t) => t.getAttribute('data-bloc'))))), ['q1', 'q2', 'q3']);
    assert.strictEqual(await etu.page.$$eval('.de-cours-question', (l) => l.length), 3);
    assert.ok(/propres mots/.test(await texte(etu.page, '.de-cours-intro')) && /notée sur 3 points, 1 par question/.test(await texte(etu.page, '.de-cours-intro')));
    // L'intro annonce « 3 points, 1 par question » (spec) : retirée avant la recherche, comme pour la page de la réponse unique.
    const html = (await etu.page.content()).replace(/<p class="de-cours-intro"[^>]*>[\s\S]*?<\/p>/g, '');
    const mot = /corrig|barème|bareme|points|attendu|sans déplacement de matière|restituer lentement/i.exec(html);
    assert.ok(!mot, 'ni corrigé, ni barème, ni élément attendu dans la page : « ' + (mot && html.slice(Math.max(0, mot.index - 80), mot.index + 40)) + ' »');
    await capture(etu.page, 'cours-onglet-etudiant');
  });
  await test('cours : réponses enregistrées bloc par bloc, exercice puis rendu', async () => {
    await composer(etu.page, { q1: 'Un transfert de chaleur de proche en proche.', q2: 'Un fluide qui bouge emporte la chaleur.', q3: 'La chaleur passe du chaud vers le froid.' });
    await allerExercice(etu.page, 2);
    await etu.page.waitForSelector('.de-champ[data-bloc="methode"]', { timeout: ATTENTE });
    await composer(etu.page, { methode: 'qv = V / t', calcul: '4 / 2', resultat: '2', unite: 'm3/h' });
    const c = await copieDe(etu.id, sessionId);
    const cours = c.attributions.find((a) => a.cours);
    assert.deepStrictEqual(Object.keys(c.reponses[cours.id].blocs).sort(), ['q1', 'q2', 'q3']);
    assert.strictEqual(c.reponses[cours.id].blocs.q2, 'Un fluide qui bouge emporte la chaleur.');
    await rendre(etu.page);
  });
  await test('cours : la banque filtre les questions de cours et propose d\'en créer une', async () => {
    await cliquerTexte(prof, '.dv-subtab', 'Banque d\'exercices');
    await prof.waitForSelector('#dv-filtre-genre', { timeout: ATTENTE });
    await prof.select('#dv-filtre-genre', 'cours');
    await prof.waitForFunction(() => document.querySelectorAll('.dv-liste .dv-carte').length === 5, { timeout: ATTENTE });
    assert.ok((await prof.$$eval('.dv-liste .dv-carte-titre', (l) => l.map((t) => t.textContent))).every((t) => /question de cours/.test(t)));
    await prof.select('#dv-filtre-genre', 'exercices');
    await prof.waitForFunction(() => !/question de cours/.test(document.querySelector('.dv-liste') ? document.querySelector('.dv-liste').textContent : 'x'), { timeout: ATTENTE });
    await prof.click('#dv-nouvelle-cours');
    await prof.waitForSelector('#dv-json', { timeout: ATTENTE });
    const gabarit = JSON.parse(await prof.$eval('#dv-json', (t) => t.value));
    assert.deepStrictEqual([gabarit.type, gabarit.categorie, gabarit.parametres.length, gabarit.blocs_reponse.length], ['redige', 'cours', 0, 1]);
    await cliquerTexte(prof, '.dv-editeur button', 'Annuler');
    await prof.select('#dv-filtre-genre', '');
    await cliquerTexte(prof, '.dv-subtab', 'Évaluations');
    await prof.waitForSelector('#dv-sessions .dv-toolbar', { timeout: ATTENTE });
  });
  if (etu) await etu.contexte.close();
}

async function suiteReveil(test, ctx) {
  console.log('Réveil anticipé des fonctions de l\'étudiant');
  await test('réveil : l\'ouverture de /devoirs réveille les fonctions de l\'étudiant, sans gêner l\'accueil', async () => {
    const contexte = await ctx.navigateur.createBrowserContext();
    const page = await contexte.newPage();
    const reveillees = [];
    page.on('request', (r) => {
      const m = /\/europe-west1\/([A-Za-z]+)$/.exec(r.url());
      if (m && r.method() === 'POST' && /"ping":true/.test(r.postData() || '')) reveillees.push(m[1]);
    });
    await page.goto(E.URL_SITE + '/devoirs', { waitUntil: 'networkidle2' });
    await page.waitForSelector('#de-entree-evaluation', { timeout: ATTENTE });
    assert.deepStrictEqual(reveillees.slice().sort(),
      ['getMyRank', 'getTrainingCorrection', 'joinSession', 'joinTdSpace', 'listOpenClasses', 'logEvent', 'nextTrainingExercise', 'saveDraft', 'startTdCopy', 'submitCopy', 'uploadCapture']);
    // L'accueil reste utilisable : l'écran des classes s'affiche normalement, sans erreur.
    await page.click('#de-entree-evaluation');
    await page.waitForSelector('#de-retour-accueil', { timeout: ATTENTE });
    assert.strictEqual(await page.$eval('.de-erreur', (p) => p.textContent), '');
    await contexte.close();
  });
}

async function suiteEquation(test, ctx) {
  console.log('Bloc de réponse unique dans le navigateur (texte et équations, palette « Formules », surligneur, repli, correction)');
  if (!ctx.prof) ctx.prof = await ouvrirPanneauDevoirs(ctx.navigateur);
  const prof = ctx.prof;
  let alice, sessionId, attId, code;
  const enregistre = async () => (await copieDe(alice.id, sessionId)).reponses[attId].blocs.reponse;
  await test('réponse unique : un seul cadre ; texte, puis fraction et unité posées à la souris au fil du texte', async () => {
    if (await prof.$('#dv-sessions .dv-toolbar') === null) {
      await cliquerTexte(prof, '.dv-subtab', 'Évaluations');
      await prof.waitForSelector('#dv-sessions .dv-toolbar', { timeout: ATTENTE });
    }
    code = await creerEtOuvrirSession(prof, 'Devoir équations', false, { chapitre: '01', n: 1, unique: true });
    sessionId = (await E.lister('devoir_sessions')).docs.find((s) => s.titre === 'Devoir équations')._id;
    assert.strictEqual((await E.lire('devoir_sessions/' + sessionId)).donnees.format_reponse, 'unique', 'nouvelle évaluation : bloc unique');
    alice = await entrer(ctx.navigateur, code, ctx.classe.etudiants[3], true);
    await lancerEpreuve(prof);
    await alice.page.waitForSelector('.de-champ[data-bloc="reponse"]', { timeout: ATTENTE });
    assert.deepStrictEqual(await alice.page.$$eval('.de-champ', (l) => l.map((t) => [t.getAttribute('data-bloc'), t.isContentEditable])), [['reponse', true]]);
    assert.ok(!/analyse critique/.test(await texte(alice.page, '#de-consigne')), 'consigne : plus d\'analyse critique demandée (2026-12-10)');
    assert.strictEqual(await alice.page.$('.de-symboles'), null, 'pas d\'ancienne palette de symboles : la palette « Formules » la remplace');
    await alice.page.waitForSelector('.de-eq-palette:not([hidden])', { timeout: ATTENTE });
    assert.deepStrictEqual(await alice.page.$$eval('.de-eq-palette .de-eq-section', (l) => l.map((o) => o.getAttribute('data-section'))), ['recents', 'structures', 'operateurs', 'fonctions', 'grec']);
    assert.strictEqual(await alice.page.$('.de-eq-onglet'), null, 'plus d\'onglets : tout est affiché');
    assert.deepStrictEqual(await alice.page.$eval('.de-eq-palette', (p) => [p.querySelectorAll('[data-section="recents"] .de-eq-btn').length, !p.querySelector('.de-eq-recents-vide').hidden, p.querySelector('.de-eq-palette-cible').textContent]), [0, true, 'Cliquez dans un cadre de réponse.'], 'aucun récent au départ, aucun cadre touché');
    const c0 = await copieDe(alice.id, sessionId);
    attId = c0.attributions[0].id;
    assert.deepStrictEqual(c0.attributions[0].blocs.map((b) => b.id), ['reponse'], 'attribution tirée au format unique');
    await remplir(alice.page, 'reponse', 'P = ');
    await alice.page.waitForSelector('.de-eq-ajout[data-type="equation"][data-pile="reponse"]:not([hidden])', { timeout: ATTENTE });
    await alice.page.click('.de-eq-ajout[data-type="equation"][data-pile="reponse"]');
    await attendreFocusEquation(alice.page, 'reponse');
    await alice.page.click('.de-eq-palette [data-section="structures"] [data-cmd="fraction"]');
    await alice.page.keyboard.type('0,35');
    await alice.page.keyboard.press('ArrowDown');
    await alice.page.keyboard.type('0,29');
    await alice.page.keyboard.press('ArrowRight');
    await alice.page.click('.de-eq-palette [data-cmd="unite"]');
    await alice.page.keyboard.type('W');
    // Sortie de l'équation par la droite : la phrase continue dans le texte.
    await alice.page.click('.de-eq-palette [data-cmd="unite"]');
    await alice.page.keyboard.press('End');
    await alice.page.keyboard.press('ArrowRight');
    await alice.page.waitForFunction(() => document.activeElement && document.activeElement.classList.contains('de-eq-zone'), { timeout: ATTENTE });
    await alice.page.keyboard.type('donc environ 1,2 W');
    await capture(alice.page, 'equation-saisie');
    await alice.page.evaluate(() => document.activeElement && document.activeElement.blur());
    await attendreEnregistre(alice.page);
    const v = await enregistre();
    assert.ok(/^P = \$\\frac\{0\{,\}35\}\{0\{,\}29\}\\,\\mathrm\{W\}\$ donc environ 1,2 W$/.test(v), 'bloc réponse enregistré : ' + JSON.stringify(v));
    // Ce n'est pas une calculatrice : ni menu, ni clavier virtuel, aucun résultat proposé.
    assert.deepStrictEqual(await alice.page.$eval('math-field[data-bloc-eq="reponse"]', (m) => [m.menuItems.length, m.mathVirtualKeyboardPolicy]), [0, 'manual']);
  });
  await test('réponse unique : le collage y est bloqué et signalé, dans l\'équation comme dans le texte', async () => {
    const avant = await enregistre();
    await alice.page.$eval('math-field[data-bloc-eq="reponse"]', (m) => {
      m.focus();
      const dt = new DataTransfer();
      dt.setData('text/plain', '\\frac{9}{9}');
      m.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true, composed: true }));
    });
    await attendreTexte(alice.page, '#de-bandeau', /^Le collage est désactivé/, 'bandeau de collage');
    assert.ok(!/\{9\}/.test(await valeurEquation(alice.page, 'reponse')), 'rien de collé dans l\'équation');
    await E.attendre(500);   // deux gestes distincts (un même geste n'est compté qu'une fois)
    await alice.page.$eval('.de-champ[data-bloc="reponse"]', (t) => {
      const dt = new DataTransfer();
      dt.setData('text/plain', 'TEXTE COLLÉ');
      t.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
    });
    assert.strictEqual(await valeurChamp(alice.page, 'reponse'), avant, 'rien de collé dans le texte');
    for (let i = 0; i < 40; i++) {
      const ev = (await E.chercher('devoir_evenements', 'copie_id', (await copieDe(alice.id, sessionId))._id)).docs;
      if (ev.filter((e) => e.type === 'paste_blocked').length >= 2) return;
      await E.attendre(250);
    }
    throw new Error('collage dans le cadre de réponse non signalé');
  });
  await test('réponse unique : rechargement, texte et équation reviennent à leur place', async () => {
    const avant = await enregistre();
    await alice.page.reload({ waitUntil: 'networkidle2' });
    await alice.page.waitForSelector('math-field[data-bloc-eq="reponse"]', { timeout: ATTENTE });
    assert.strictEqual(await valeurChamp(alice.page, 'reponse'), avant);
    assert.ok(/^\\frac\{0\{,\}35\}\{0\{,\}29\}\\,\\mathrm\{W\}$/.test(await valeurEquation(alice.page, 'reponse')), await valeurEquation(alice.page, 'reponse'));
    // Récemment utilisés : gardés sur le poste (la fraction ; jamais « unité », qui est un interrupteur).
    assert.deepStrictEqual(await alice.page.$$eval('.de-eq-palette [data-section="recents"] .de-eq-btn', (l) => l.map((b) => b.getAttribute('data-cmd'))), ['fraction']);
  });
  await test('réponse unique : la palette « Formules », fixe à gauche, montre tout et écrit dans l\'équation active ou dans le texte', async () => {
    // Tous les boutons visibles d'emblée (sans onglet) ; la palette ne défile pas avec la copie.
    assert.ok(await alice.page.$eval('.de-eq-palette [data-section="grec"] [data-cmd="Phi"]', (b) => b.getClientRects().length > 0), 'Φ visible sans changer d\'onglet');
    const pos = await alice.page.$eval('.de-eq-palette', (p) => {
      const r = p.getBoundingClientRect();
      const c = document.querySelector('.de-copie').getBoundingClientRect();
      return { position: getComputedStyle(p).position, gauche: r.left, haut: r.top, finPalette: r.right, debutCopie: c.left };
    });
    assert.ok(pos.position === 'fixed' && pos.gauche === 0 && pos.haut === 0 && pos.debutCopie >= pos.finPalette, 'palette fixe à gauche, la copie à côté : ' + JSON.stringify(pos));
    await alice.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    assert.strictEqual(await alice.page.$eval('.de-eq-palette', (p) => p.getBoundingClientRect().top), 0, 'palette toujours en place après défilement');
    // Dans le texte : un symbole s'écrit tel quel au curseur.
    await remplir(alice.page, 'reponse', ' ; ');
    assert.ok(/Réponse|réponse/.test(await texte(alice.page, '.de-eq-palette-cible')), 'cadre visé nommé : ' + await texte(alice.page, '.de-eq-palette-cible'));
    await alice.page.click('.de-eq-palette [data-section="grec"] [data-cmd="Delta"]');
    assert.ok(/ ; Δ$/.test(await valeurChamp(alice.page, 'reponse')), 'Δ dans le texte : ' + await valeurChamp(alice.page, 'reponse'));
    // Dans une équation : la commande LaTeX ; une structure (Σ) ouverte depuis le texte crée l'équation.
    await alice.page.click('.de-eq-palette [data-section="structures"] [data-cmd="somme"]');
    await alice.page.waitForFunction(() => document.querySelectorAll('math-field[data-bloc-eq="reponse"]').length === 2, { timeout: ATTENTE });
    await attendreFocusEquation(alice.page, 'reponse');
    await alice.page.click('.de-eq-palette [data-section="grec"] [data-cmd="Phi"]');
    const latex = await alice.page.evaluate(() => document.activeElement.getValue('latex-without-placeholders'));
    assert.ok(/\\sum/.test(latex) && /\\Phi/.test(latex), 'Σ et Φ dans la nouvelle équation : ' + latex);
    // Récemment utilisés : le dernier en tête, sans doublon.
    const recents = () => alice.page.$$eval('.de-eq-palette [data-section="recents"] .de-eq-btn', (l) => l.map((b) => b.getAttribute('data-cmd')));
    assert.deepStrictEqual(await recents(), ['Phi', 'somme', 'Delta', 'fraction']);
    // Focus perdu (énoncé relu) : un clic dans la palette reprend l'équation touchée en dernier, à sa fin.
    await alice.page.evaluate(() => document.activeElement && document.activeElement.blur());
    await alice.page.click('.de-eq-palette [data-section="recents"] [data-cmd="Delta"]');
    await alice.page.waitForFunction(() => { const m = document.activeElement; return m && m.tagName === 'MATH-FIELD' && /\\Delta/.test(m.getValue('latex-without-placeholders')); }, { timeout: ATTENTE });
    assert.ok(/\\Phi.*\\Delta/.test(await alice.page.evaluate(() => document.activeElement.getValue('latex-without-placeholders'))), 'Δ écrit à la suite, dans la même équation');
    assert.deepStrictEqual(await recents(), ['Delta', 'Phi', 'somme', 'fraction']);
    await alice.page.evaluate(() => document.activeElement && document.activeElement.blur());
    await attendreEnregistre(alice.page);
    assert.ok(/ ; Δ\s*\$\\sum.*\\Phi.*\\Delta.*\$\s*$/.test(await enregistre()), JSON.stringify(await enregistre()));
  });
  await test('réponse unique : un message de l\'enseignant pendant la frappe ne fait pas perdre l\'équation en cours', async () => {
    await remplir(alice.page, 'reponse', ' ');
    await alice.page.click('.de-eq-ajout[data-type="equation"][data-pile="reponse"]');
    await attendreFocusEquation(alice.page, 'reponse');
    await alice.page.keyboard.type('a');
    const c = await copieDe(alice.id, sessionId);
    await E.majChamps('devoir_copies/' + c._id, { message: { texte: 'Il reste 10 minutes.', a: new Date() } });
    await alice.page.waitForSelector('.de-message', { timeout: ATTENTE });
    await attendreFocusEquation(alice.page, 'reponse');   // focus rendu à l'équation après la reconstruction
    await alice.page.keyboard.type('b');
    assert.strictEqual(await alice.page.evaluate(() => document.activeElement.getValue('latex-without-placeholders')), 'ab', 'la frappe continue au même endroit');
    assert.strictEqual(await alice.page.$$eval('math-field[data-bloc-eq="reponse"]', (l) => l.length), 3, 'les autres équations sont toujours là');
    await alice.page.evaluate(() => document.activeElement && document.activeElement.blur());
    await attendreEnregistre(alice.page);
  });
  await test('réponse unique : au pavé numérique, le vrai signe (× −, virgule décimale), dans le texte comme dans l\'équation', async () => {
    // Le point du pavé passe par Chrome lui-même : le clavier de Puppeteer n'en donne pas le caractère.
    const cdp = await alice.page.createCDPSession();
    const pointPave = async () => {
      const k = { code: 'NumpadDecimal', key: '.', text: '.', unmodifiedText: '.', windowsVirtualKeyCode: 110, location: 3 };
      await cdp.send('Input.dispatchKeyEvent', Object.assign({ type: 'keyDown' }, k));
      await cdp.send('Input.dispatchKeyEvent', Object.assign({ type: 'keyUp' }, k));
    };
    await remplir(alice.page, 'reponse', ' 2');
    for (const t of ['NumpadMultiply', '3', 'NumpadSubtract', '1', pointPave, '5', 'NumpadAdd', '4', 'NumpadDivide', '2']) {
      if (typeof t === 'function') await t(); else await alice.page.keyboard.press(t);
    }
    assert.ok(/ 2×3−1,5\+4\/2$/.test(await valeurChamp(alice.page, 'reponse')), 'texte : ' + await valeurChamp(alice.page, 'reponse'));
    // Dans l'équation : × (jamais l'astérisque), virgule {,} ; « / » du pavé y reste une fraction.
    await alice.page.click('.de-eq-ajout[data-type="equation"][data-pile="reponse"]');
    await attendreFocusEquation(alice.page, 'reponse');
    for (const t of ['3', 'NumpadMultiply', '2', pointPave, '5', '*', '7']) {
      if (typeof t === 'function') await t(); else if (t === '*') await alice.page.keyboard.type(t); else await alice.page.keyboard.press(t);
    }
    assert.strictEqual(await alice.page.evaluate(() => document.activeElement.getValue('latex-without-placeholders')), '3\\times2{,}5\\times7');
    await cdp.detach();
    await alice.page.evaluate(() => document.activeElement && document.activeElement.blur());
    await attendreEnregistre(alice.page);
    assert.ok(/ 2×3−1,5\+4\/2\s*\$3\\times\s*2\{,\}5\\times\s*7\$\s*$/.test(await enregistre()), JSON.stringify(await enregistre()));
  });
  await test('réponse unique : le surligneur marque l\'énoncé, sans toucher à la réponse, et tient au rechargement', async () => {
    // Barème papier (2026-12-19) : le choix des données n'est noté que dans les dossiers ; hors
    // dossier, le surligneur reste un outil, sans phrase « compte dans la note » (spec §10.3).
    assert.strictEqual(await alice.page.$('.de-enonce-donnees'), null, 'pas de phrase sur un surlignage noté hors dossier');
    await cliquerCentre(alice.page, '.de-surligneur');
    await alice.page.waitForFunction(() => document.body.classList.contains('de-surligneur-actif'), { timeout: ATTENTE });
    const mots = await alice.page.$$('.de-enonce-texte .de-mot');
    assert.ok(mots.length > 5, 'énoncé découpé en mots : ' + mots.length);
    await mots[1].click();
    await mots[3].click();
    assert.strictEqual(await alice.page.$$eval('.de-enonce-texte .de-surligne', (l) => l.length), 2);
    // Un mot surligné recliqué est effacé.
    await mots[3].click();
    assert.strictEqual(await alice.page.$$eval('.de-enonce-texte .de-surligne', (l) => l.length), 1);
    await cliquerCentre(alice.page, '.de-surligneur');
    // Surlignage rouge (variable --surligneur-donnees), jamais l'ancien jaune.
    // Couleur lue par un canevas (color-mix peut donner « color(srgb …) » plutôt que « rgb(…) »).
    const fond = await alice.page.$eval('.de-enonce-texte .de-surligne', (m) => {
      const cx = document.createElement('canvas').getContext('2d');
      cx.fillStyle = getComputedStyle(m).backgroundColor;
      cx.fillRect(0, 0, 1, 1);
      return Array.from(cx.getImageData(0, 0, 1, 1).data);
    });
    assert.ok(fond[3] > 0 && fond[0] > fond[1] + 40 && fond[0] > fond[2] + 40, 'surlignage rouge : ' + fond.join(','));
    // Envoyé avec le brouillon (sans attendre la minuterie de 30 s) et enregistré dans la copie.
    const motSurligne = await alice.page.$eval('.de-enonce-texte .de-surligne', (m) => m.textContent.replace(/\s+/g, ' ').trim());
    await alice.page.evaluate(() => DevoirEleve._toutEnvoyer());
    let sl = null;
    for (let i = 0; i < 80; i++) {
      sl = ((await copieDe(alice.id, sessionId)).surlignages || {})[attId] || null;
      if (sl && sl.indices.length === 1) break;
      await E.attendre(250);
    }
    assert.ok(sl && sl.indices.length === 1, 'surlignage envoyé avec le brouillon : ' + JSON.stringify(sl));
    assert.strictEqual(sl.passages.length, 1, 'un passage');
    if (!/^\$/.test(sl.passages[0])) assert.strictEqual(sl.passages[0], motSurligne, 'passage = mot surligné');
    const avant = await enregistre();
    await alice.page.reload({ waitUntil: 'networkidle2' });
    await alice.page.waitForSelector('.de-enonce-texte .de-surligne', { timeout: ATTENTE });
    assert.strictEqual(await alice.page.$$eval('.de-enonce-texte .de-surligne', (l) => l.length), 1, 'surlignage gardé sur ce poste');
    assert.strictEqual(await enregistre(), avant, 'la copie n\'a pas changé');
    // Autre poste (mémoire du navigateur vide) : le serveur rend le surlignage.
    await alice.page.evaluate(() => Object.keys(localStorage).filter((k) => k.indexOf('spark_devoir_surligne_') === 0).forEach((k) => localStorage.removeItem(k)));
    await alice.page.reload({ waitUntil: 'networkidle2' });
    await alice.page.waitForSelector('.de-enonce-texte .de-surligne', { timeout: ATTENTE });
    assert.strictEqual(await alice.page.$$eval('.de-enonce-texte .de-surligne', (l) => l.length), 1, 'surlignage rendu par le serveur');
    await capture(alice.page, 'surligneur');
  });
  await test('réponse unique : une réponse ne dépasse jamais la longueur que le serveur accepte', async () => {
    await alice.page.$eval('.de-champ[data-bloc="reponse"]', curseurEnFin);
    await alice.page.$eval('.de-champ[data-bloc="reponse"]', (t) => {
      document.execCommand('insertText', false, ' ' + 'x'.repeat(5989 - window.DevoirEditeurEquation.valeur(t.closest('.de-eq-pile')).length));
    });
    assert.strictEqual((await valeurChamp(alice.page, 'reponse')).length, 5990, 'bloc unique : 6 000 caractères au plus, comme le serveur');
    await alice.page.keyboard.type('yyyyyyyyyyyyyyyyyyyy');
    await cliquerCentre(alice.page, 'math-field[data-bloc-eq="reponse"]');
    await attendreFocusEquation(alice.page, 'reponse');
    await alice.page.keyboard.press('End');
    await alice.page.keyboard.type('cdefghijklmnop');
    await attendreTexte(alice.page, '#de-bandeau', /longueur maximale/, 'message de longueur');
    await alice.page.evaluate(() => document.activeElement && document.activeElement.blur());
    await attendreEnregistre(alice.page);
    const v = await enregistre();
    assert.ok(v.length <= 6000 && v.length > 5990, 'longueur enregistrée : ' + v.length);
  });
  await test('réponse unique : MathLive arrivé en retard (réseau lent), l\'éditeur s\'active quand même', async () => {
    const carla = await nouvelEtudiant(ctx.navigateur);
    Object.assign(carla, ctx.classe.etudiants[5]);
    await carla.page.setRequestInterception(true);
    carla.page.on('request', (r) => (/mathlive\.min\.js/.test(r.url()) ? setTimeout(() => r.continue(), 9500) : r.continue()));
    await saisirCode(carla.page, code);
    await carla.page.click('.de-nom[data-id="' + carla.id + '"]');
    await carla.page.waitForSelector('#de-confirmer', { timeout: ATTENTE });
    await carla.page.click('#de-confirmer');
    await carla.page.waitForSelector('.de-eq-ajout[data-type="equation"][data-pile="reponse"]:not([hidden])', { timeout: 30000 });
    assert.strictEqual(await carla.page.$$eval('.de-eq-indispo:not([hidden])', (l) => l.length), 0, 'message d\'indisponibilité retiré');
    await rendre(carla.page);
    await carla.contexte.close();
  });
  await test('réponse unique : éditeur indisponible (MathLive bloqué), la copie reste composable sans LaTeX visible', async () => {
    const bilal = await nouvelEtudiant(ctx.navigateur);
    Object.assign(bilal, ctx.classe.etudiants[4]);
    await bilal.page.setRequestInterception(true);
    bilal.page.on('request', (r) => (/mathlive/.test(r.url()) ? r.abort() : r.continue()));
    await saisirCode(bilal.page, code);
    await bilal.page.click('.de-nom[data-id="' + bilal.id + '"]');
    await bilal.page.waitForSelector('#de-confirmer', { timeout: ATTENTE });
    await bilal.page.click('#de-confirmer');
    await bilal.page.waitForSelector('.de-champ[data-bloc="reponse"]', { timeout: ATTENTE });
    const c = await copieDe(bilal.id, sessionId);
    const att = c.attributions[0].id;
    const reponses = c.reponses || {};
    reponses[att] = Object.assign({}, reponses[att], { blocs: { reponse: 'Je pose $\\frac{1}{2}$ puis :\n$$\\Delta T$$' } });
    await E.majChamps('devoir_copies/' + c._id, { reponses });
    await bilal.page.reload({ waitUntil: 'networkidle2' });
    await bilal.page.waitForSelector('.de-champ[data-bloc="reponse"]', { timeout: ATTENTE });
    await attendreTexte(bilal.page, '.de-eq-indispo', /Éditeur d'équations indisponible/, 'message de repli');
    assert.strictEqual(await bilal.page.$$eval('.de-eq-ajout[data-type="equation"]:not([hidden])', (l) => l.length), 0, 'pas de « + Équation »');
    assert.deepStrictEqual(await bilal.page.$eval('.de-eq-palette', (p) => [p.hidden, p.querySelector('[data-section="structures"] [data-cmd="fraction"]').disabled, p.querySelector('[data-action="equation"]').disabled, p.querySelector('[data-section="grec"] [data-cmd="Delta"]').disabled]), [false, true, true, false], 'palette : seuls les symboles restent utilisables');
    assert.strictEqual(await bilal.page.$$eval('.de-eq-pile[data-pile="reponse"] .de-eq-inline .katex', (l) => l.length), 2, 'équations existantes (en ligne et ancienne ligne) rendues par KaTeX');
    // innerText : le texte affiché (l'annotation LaTeX cachée du rendu KaTeX n'en fait pas partie).
    const visible = await bilal.page.$eval('.de-copie', (x) => x.innerText);
    assert.ok(!/\\frac|\\Delta|\$\\/.test(visible), 'aucun LaTeX visible : ' + visible.slice(0, 300));
    await remplir(bilal.page, 'reponse', ' P = U × I');
    await bilal.page.evaluate(() => document.activeElement && document.activeElement.blur());
    await attendreEnregistre(bilal.page);
    const apres = (await copieDe(bilal.id, sessionId)).reponses[att].blocs.reponse;
    // L'ancienne ligne « $$…$$ » reste une équation seule en tête de ligne (écrite en ligne désormais).
    assert.ok(/^Je pose \$\\frac\{1\}\{2\}\$ puis :\n\$\$?\\Delta T\$\$?\n? ?P = U × I$/.test(apres), 'équations non modifiables conservées telles quelles : ' + JSON.stringify(apres));
    await rendre(bilal.page);
    // Copie rendue : la palette s'efface, la page reprend toute la largeur.
    await bilal.page.waitForFunction(() => document.querySelector('.de-eq-palette').hidden && !document.body.classList.contains('de-avec-palette'), { timeout: ATTENTE });
    await bilal.contexte.close();
  });
  await test('réponse unique : à la correction, la formule est rendue dans la phrase (jamais de LaTeX brut)', async () => {
    await rendre(alice.page);
    await cliquerTexte(prof, '#dv-sessions button', 'Fermer la session');
    await prof.waitForFunction(() => !document.getElementById('ds-code'), { timeout: ATTENTE });
    await cliquerTexte(prof, '#dv-sessions button', '← Évaluations');
    await prof.waitForSelector('#dv-sessions .dv-carte', { timeout: ATTENTE });
    await prof.evaluate(() => {
      const carte = Array.from(document.querySelectorAll('#dv-sessions .dv-carte')).find((c) => c.querySelector('.dv-carte-titre').textContent.indexOf('Devoir équations') === 0);
      Array.from(carte.querySelectorAll('button')).find((b) => b.textContent.trim() === 'Corriger').click();
    });
    await prof.waitForFunction(() => document.querySelectorAll('.ds-table tbody tr').length === 3, { timeout: ATTENTE });   // Dimitri, Emma, Farid
    await prof.evaluate((nom) => {
      const r = Array.from(document.querySelectorAll('.ds-table tbody tr')).find((x) => x.cells[0].textContent.trim() === nom);
      r.querySelector('button').click();
    }, alice.nom);
    await prof.waitForSelector('.dc-exercice', { timeout: ATTENTE });
    assert.ok(await prof.$('.dc-bloc-texte .dv-eq-inline .katex'), 'équation rendue par KaTeX dans la phrase');
    // Feuille de style KaTeX (chargée à la demande) appliquée : sans elle, la copie LaTeX cachée de
    // chaque formule (.katex-mathml) fait encore partie du texte affiché.
    await prof.waitForFunction(() => Array.from(document.querySelectorAll('.dc-bloc-texte .katex-mathml')).every((m) => getComputedStyle(m).position === 'absolute'), { timeout: ATTENTE });
    const t = await prof.$$eval('.dc-bloc-texte', (l) => l.map((x) => x.innerText).join(' | '));
    assert.ok(!/\\frac|\\mathrm|\$\\/.test(t), 'aucun LaTeX brut : ' + t);
    assert.ok(/donc environ 1,2 W/.test(t), t);
    // Données surlignées par l'étudiant : en rouge dans l'énoncé (mêmes mots) et en liste.
    await prof.waitForSelector('.dc-enonce-surligne .de-surligne', { timeout: ATTENTE });
    assert.strictEqual(await prof.$$eval('.dc-enonce-surligne .de-surligne', (l) => l.length), 1, 'mot surligné replacé dans l\'énoncé');
    assert.strictEqual(await prof.$$eval('.dc-passages-liste li', (l) => l.length), 1, 'liste des passages surlignés');
    // Barème papier : hors dossier, données surlignées montrées mais non notées.
    assert.ok(/non notées : le choix des données ne compte que dans les dossiers/.test(await texte(prof, '.dc-passages .dv-carte-meta')), 'données non notées hors dossier');
    await capture(prof, 'equation-correction');
  });
  await test('pré-correction : l\'enseignant lit et modifie les consignes, sans mention de l\'IA à l\'écran', async () => {
    await cliquerTexte(prof, '.dv-subtab', 'Pré-correction');
    await prof.waitForSelector('#dvc-texte', { timeout: ATTENTE });
    const origine = await prof.$eval('#dvc-texte', (t) => t.value);
    assert.ok(origine.length > 1000 && /Critère « unite »/.test(origine), 'consignes d\'évaluation affichées : ' + origine.length + ' caractères');
    const corps = await prof.$eval('body', (b) => b.innerText);
    const mention = /.{0,60}(\bIA\b|Anthropic|claude).{0,60}/.exec(corps);
    assert.ok(!mention, 'mention de l\'IA sur la page enseignant : ' + (mention && mention[0]));
    assert.strictEqual(await prof.$eval('#dvc-enregistrer', (b) => b.disabled), true, 'rien à enregistrer tant que rien ne change');
    await prof.$eval('#dvc-texte', (t) => { t.focus(); t.setSelectionRange(t.value.length, t.value.length); });
    await prof.keyboard.type('\nConsigne ajoutée par l\'enseignant.');
    await prof.click('#dvc-enregistrer');
    await attendreTexte(prof, '.dv-consignes .dv-msg', /^Consignes enregistrées/, 'enregistrement des consignes');
    const doc = (await E.lire('devoir_config/consignes_correction')).donnees;
    assert.ok(/Consigne ajoutée par l'enseignant\.$/.test(doc.evaluation.texte), 'consignes enregistrées côté serveur');
    assert.ok(/modifiées/.test(await texte(prof, '.dv-consignes-modes [data-mode="evaluation"]')));
    await capture(prof, 'consignes-correction');
    await prof.click('#dvc-origine');   // confirm() accepté par la page enseignant
    await attendreTexte(prof, '.dv-consignes .dv-msg', /^Texte d'origine rétabli/, 'retour au texte d\'origine');
    assert.strictEqual(await prof.$eval('#dvc-texte', (t) => t.value), origine);
    assert.ok(/Versions précédentes \(\d+\)/.test(await texte(prof, '.dv-consignes-historique summary')));
    await cliquerTexte(prof, '.dv-subtab', 'Évaluations');
    await prof.waitForSelector('#dv-sessions .dv-toolbar', { timeout: ATTENTE });
  });
}

// ── Rubrique TD : l'étudiant démarre seul, compose, dépose une capture, rend ──
// PNG valide de largeur × hauteur pixels (RVB, compressé par zlib), généré sans dépendance.
function pngTest(largeur, hauteur) {
  const zlib = require('zlib');
  const table = [];
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; table[n] = c >>> 0; }
  const crc = (b) => { let c = 0xFFFFFFFF; for (const x of b) c = table[(c ^ x) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  const morceau = (type, donnees) => {
    const t = Buffer.from(type, 'latin1');
    const l = Buffer.alloc(4); l.writeUInt32BE(donnees.length);
    const c = Buffer.alloc(4); c.writeUInt32BE(crc(Buffer.concat([t, donnees])));
    return Buffer.concat([l, t, donnees, c]);
  };
  const entete = Buffer.alloc(13);
  entete.writeUInt32BE(largeur, 0); entete.writeUInt32BE(hauteur, 4);
  entete[8] = 8; entete[9] = 2;   // 8 bits par canal, RVB
  const lignes = Buffer.alloc((largeur * 3 + 1) * hauteur);
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      const i = y * (largeur * 3 + 1) + 1 + x * 3;
      lignes[i] = (x * 7) & 0xFF; lignes[i + 1] = (y * 5) & 0xFF; lignes[i + 2] = 128;
    }
  }
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]),
    morceau('IHDR', entete), morceau('IDAT', zlib.deflateSync(lignes)), morceau('IEND', Buffer.alloc(0))]);
}

// Espace TD : premier écran « TD », code fixe de la classe, nom, liste des TD ouverts.
async function entrerTd(navigateur, etudiant) {
  const etu = await nouvelEtudiant(navigateur);
  await entrerSurPage(etu.page, etudiant);
  return Object.assign(etu, etudiant);
}
// Même parcours sur une page déjà ouverte (poste partagé).
async function entrerSurPage(page, etudiant) {
  await page.goto(E.URL_SITE + '/devoirs', { waitUntil: 'networkidle2' });
  await page.waitForSelector('#de-entree-td', { timeout: ATTENTE });
  await page.click('#de-entree-td');
  await page.waitForSelector('#dv-td-code', { timeout: ATTENTE });
  await page.type('#dv-td-code', 'bts1');
  await page.click('#dv-td-valider-code');
  await page.waitForSelector('.de-nom[data-id="' + etudiant.id + '"]', { timeout: ATTENTE });
  await page.click('.de-nom[data-id="' + etudiant.id + '"]');
  await page.waitForSelector('.dv-td-liste', { timeout: ATTENTE });
}

async function attendreTexte(page, selecteur, motif, quoi) {
  try {
    await page.waitForFunction((sel, src) => { const el = document.querySelector(sel); return !!el && new RegExp(src).test(el.textContent.trim()); }, { timeout: ATTENTE }, selecteur, motif.source);
  } catch (e) {
    const vu = await page.$eval(selecteur, (el) => el.textContent.trim()).catch(() => '(absent)');
    throw new Error('délai dépassé : ' + quoi + ' — « ' + vu + ' »');
  }
}

// Toute capture déposée ouvre l'éditeur (rogner, encadrer) : on la valide telle quelle.
async function validerEditeur(page) {
  await page.waitForSelector('.dv-td-editeur #dv-ed-valider', { timeout: ATTENTE });
  await page.click('#dv-ed-valider');
  await page.waitForFunction(() => !document.querySelector('.dv-td-editeur'), { timeout: ATTENTE });
}

// Trace un rectangle sur la toile de l'éditeur, en fractions de sa taille affichée.
async function tracer(page, x1, y1, x2, y2) {
  const b = await page.$eval('#dv-ed-toile', (t) => { const r = t.getBoundingClientRect(); return { x: r.left, y: r.top, l: r.width, h: r.height }; });
  await page.mouse.move(b.x + b.l * x1, b.y + b.h * y1);
  await page.mouse.down();
  await page.mouse.move(b.x + b.l * ((x1 + x2) / 2), b.y + b.h * ((y1 + y2) / 2), { steps: 3 });
  await page.mouse.move(b.x + b.l * x2, b.y + b.h * y2, { steps: 3 });
  await page.mouse.up();
}

async function suiteTd(test, ctx) {
  console.log('Rubrique TD dans le navigateur (minuteur par copie, captures, sans anti-triche)');
  const prof = ctx.profCompte;
  const lot = require('./fixtures/devoir-td/lot-mini.json');
  let sessionId, alice, copieId, attA;
  await test('td : premier écran à deux entrées ; code BTS1, nom, liste des TD ouverts', async () => {
    const c = await E.appeler('createSession', { type: 'td', td_id: 'td-fixture', classe_id: 'classe-demo' }, prof.jeton);
    assert.ok(c.ok, 'createSession (td) : ' + c.message);
    sessionId = c.resultat.session_id;
    const o = await E.appeler('updateSession', { session_id: sessionId, action: 'ouvrir' }, prof.jeton);
    assert.ok(o.ok, 'ouverture du TD : ' + o.message);
    // Code faux : message du serveur, pas d'accès.
    const intrus = await nouvelEtudiant(ctx.navigateur);
    await intrus.page.goto(E.URL_SITE + '/devoirs', { waitUntil: 'networkidle2' });
    await intrus.page.waitForSelector('#de-entree-td', { timeout: ATTENTE });
    assert.deepStrictEqual(await intrus.page.$$eval('.dv-td-entree', (l) => l.map((b) => b.querySelector('.dv-td-entree-titre').textContent.trim())), ['Évaluation', 'TD']);
    await capture(intrus.page, 'td-accueil');
    await intrus.page.click('#de-entree-td');
    await intrus.page.waitForSelector('#dv-td-code', { timeout: ATTENTE });
    await intrus.page.type('#dv-td-code', 'ZZZ9');
    await intrus.page.click('#dv-td-valider-code');
    await attendreTexte(intrus.page, '#dv-td-erreur', /^Code de classe inconnu\.$/, 'message de code faux');
    await intrus.contexte.close();
    alice = await entrerTd(ctx.navigateur, ctx.classe.etudiants[0]);
    const lignes = await alice.page.$$eval('.dv-td-ligne', (l) => l.map((x) => x.textContent.replace(/\s+/g, ' ').trim()));
    assert.strictEqual(lignes.length, 1, JSON.stringify(lignes));
    assert.ok(/TD de fixture/.test(lignes[0]) && /À faire/.test(lignes[0]) && /Commencer/.test(lignes[0]), lignes[0]);
    await capture(alice.page, 'td-liste');
  });
  await test('td : écran de démarrage, confirmation, puis composition avec minuteur de 3 h', async () => {
    await alice.page.click('.dv-td-ligne .dv-td-commencer');
    await alice.page.waitForSelector('#dv-td-commencer', { timeout: ATTENTE });
    assert.strictEqual(await texte(alice.page, '.de-titre'), 'TD — ' + lot.titre);
    assert.strictEqual(await texte(alice.page, '#dv-td-annonce'), 'Vous aurez 3 h. Le minuteur ne s\'arrête pas, même si vous fermez la page.');
    assert.strictEqual(await texte(alice.page, '#dv-td-commencer'), 'Commencer le TD');
    assert.strictEqual((await E.chercher('devoir_copies', 'session_id', sessionId)).docs.length, 0, 'rien ne démarre avant la confirmation');
    await capture(alice.page, 'td-demarrage');
    await alice.page.click('#dv-td-commencer');
    await alice.page.waitForSelector('#dv-td-confirmer', { timeout: ATTENTE });
    await alice.page.click('#dv-td-confirmer');
    await alice.page.waitForSelector('.dv-td-enonce [data-bloc="c1"]', { timeout: ATTENTE });
    const c = await copieDe(alice.id, sessionId);
    copieId = c._id;
    attA = c.attributions.find((a) => a.partie === 'A').id;
    assert.strictEqual(c.type, 'td');
    await alice.page.waitForFunction(() => /\d/.test(document.getElementById('de-minuteur').textContent), { timeout: ATTENTE });
    const m = await texte(alice.page, '#de-minuteur');
    assert.ok(/^(2:59:5\d|3:00:00)$/.test(m), 'minuteur de 3 h : ' + m);
    assert.strictEqual(await texte(alice.page, '#de-rendre'), 'Rendre le TD');
    // Sommaire : les deux parties ; mise en situation en tête de la première ; annexe repliée.
    assert.deepStrictEqual(await alice.page.$$eval('.dv-td-partie', (l) => l.map((b) => b.getAttribute('data-att'))), c.attributions.map((a) => a.id));
    assert.ok(/MISE EN SITUATION/.test(await texte(alice.page, '.dv-td-enonce[data-att="' + attA + '"] .dv-td-intro')), 'mise en situation');
    assert.strictEqual(await alice.page.$eval('.dv-td-annexe', (d) => d.open), false, 'annexe repliée');
    await alice.page.click('.dv-td-lien-annexe');
    assert.strictEqual(await alice.page.$eval('.dv-td-annexe', (d) => d.open), true, 'annexe ouverte depuis le sommaire');
    assert.ok(/Altitude/.test(await texte(alice.page, '.dv-td-annexe')));
    // Zone de capture : la consigne reste visible, un bouton de fichier et la zone de collage.
    assert.ok(/Capture de la vue 3D filtrée/.test(await texte(alice.page, '.dv-td-capture[data-bloc="k1"]')));
    assert.ok(await alice.page.$('.dv-td-capture[data-bloc="k1"] input[type="file"]'), 'bouton de fichier');
    const html = (await alice.page.content()).replace(/<head[\s\S]*<\/head>/, '');
    assert.ok(!/corrig|barème|bareme|3,60|ARRIÈRE|63,47/i.test(html), 'ni corrigé, ni barème, ni réponse attendue dans la page');
  });
  await test('td : commencer, remplir un trou, coller une capture, rendre', async () => {
    const page = alice.page;
    await page.$eval('.dv-td-enonce [data-bloc="c1"]', (t) => t.focus());
    await page.keyboard.type('3,6');
    await page.$eval('.dv-td-enonce [data-bloc="j3"]', (t) => t.focus());
    await page.keyboard.type('Lu dans le panneau Propriétés du niveau R+1.');
    await page.evaluate(() => document.activeElement && document.activeElement.blur());
    await attendreEnregistre(page);
    assert.ok(/partiel/.test(await page.$eval('.dv-td-partie[data-att="' + attA + '"]', (b) => b.className)), 'partie A partiellement remplie');
    // Capture par le bouton de fichier : image de 2400 px, réduite dans le navigateur avant l'envoi.
    const fichier = require('path').join(require('os').tmpdir(), 'spark-td-capture-' + process.pid + '.png');
    require('fs').writeFileSync(fichier, pngTest(2400, 300));
    // Le clic droit propose « Coller » : la zone porte une couche éditable.
    assert.strictEqual(await page.$eval('.dv-td-capture[data-bloc="k1"] .dv-td-capture-coller', (z) => z.isContentEditable), true, 'couche de collage éditable');
    const entree = await page.$('.dv-td-capture[data-bloc="k1"] input[type="file"]');
    await entree.uploadFile(fichier);
    await validerEditeur(page);
    await attendreTexte(page, '.dv-td-capture[data-bloc="k1"] .dv-td-capture-etat', /^Capture déposée/, 'capture déposée');
    require('fs').unlinkSync(fichier);
    assert.ok(await page.$eval('.dv-td-capture[data-bloc="k1"] .dv-td-capture-apercu', (i) => !i.hidden && !!i.getAttribute('src')), 'aperçu affiché');
    assert.ok(/Remplacer/.test(await texte(page, '.dv-td-capture[data-bloc="k1"] .dv-td-capture-btn')), 'bouton « Remplacer »');
    let c = await attendreCopie(alice.id, sessionId, (x) => /_k1\.jpg$/.test((((x.reponses || {})[attA] || {}).blocs || {}).k1 || ''), 'chemin de la capture dans la copie');
    const chemin = c.reponses[attA].blocs.k1;
    assert.strictEqual(chemin, 'devoir_td/' + copieId + '/' + attA + '_k1.jpg');
    const f = await E.lireFichier(chemin);
    assert.ok(f.existe && f.contentType === 'image/jpeg', JSON.stringify(f));
    const version = c.reponses[attA].version;
    // Collage d'une image (Ctrl+V après Win+Maj+S) : même geste par un événement « paste » construit.
    await page.$eval('.dv-td-capture[data-bloc="k1"] .dv-td-capture-zone', async (zone) => {
      const toile = document.createElement('canvas');
      toile.width = 3200; toile.height = 400;
      const blob = await new Promise((r) => toile.toBlob(r, 'image/png'));
      const dt = new DataTransfer();
      dt.items.add(new File([blob], 'collage.png', { type: 'image/png' }));
      const couche = zone.querySelector('.dv-td-capture-coller');
      couche.focus();
      couche.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
    });
    // Éditeur : rogner à 40 % de la largeur, tracer un cadre rouge, Ctrl+Z, un cadre bleu, valider.
    await page.waitForSelector('#dv-ed-toile', { timeout: ATTENTE });
    assert.strictEqual(await page.$eval('#dv-ed-toile', (t) => t.width), 3200, 'image collée en taille réelle dans l\'éditeur');
    await page.click('.dv-td-editeur-outil[data-outil="rogner"]');
    await tracer(page, 0.1, 0.02, 0.5, 0.98);
    await page.waitForSelector('#dv-ed-appliquer:not([hidden])', { timeout: ATTENTE });
    await page.click('#dv-ed-appliquer');
    const larg = await page.$eval('#dv-ed-toile', (t) => t.width);
    assert.ok(larg > 1150 && larg < 1400, 'image rognée à ~40 % : ' + larg);
    assert.strictEqual(await page.$eval('.dv-td-editeur-outil[data-outil="rouge"]', (b) => b.getAttribute('aria-pressed')), 'true', 'cadre rouge choisi après le rognage');
    await tracer(page, 0.2, 0.2, 0.6, 0.7);
    await page.keyboard.down('Control'); await page.keyboard.press('z'); await page.keyboard.up('Control');
    assert.strictEqual(await page.$eval('#dv-ed-toile', (t) => t.width), larg, 'Ctrl+Z annule le cadre, pas le rognage');
    await page.click('.dv-td-editeur-outil[data-outil="bleu"]');
    await tracer(page, 0.3, 0.3, 0.7, 0.8);
    const pixel = await page.$eval('#dv-ed-toile', (t) => { const r = t.getBoundingClientRect(); const x = Math.round(t.width * 0.3) + 3; const y = Math.round(t.height * 0.55); return Array.from(t.getContext('2d').getImageData(x, y, 1, 1).data.slice(0, 3)); });
    assert.ok(pixel[2] > 180 && pixel[0] < 80, 'trait bleu dessiné sur l\'image : ' + pixel);
    await validerEditeur(page);
    c = await attendreCopie(alice.id, sessionId, (x) => x.reponses[attA].version > version, 'capture remplacée par collage');
    assert.strictEqual(c.reponses[attA].blocs.k1, chemin);
    await attendreTexte(page, '.dv-td-capture[data-bloc="k1"] .dv-td-capture-etat', /^Capture déposée/, 'capture collée déposée');
    await capture(page, 'td-composition');
    // Changement d'onglet de plusieurs secondes : aucun anti-triche en TD.
    await quitterPage(alice, 2600);
    await E.attendre(800);
    assert.strictEqual(await page.$eval('#de-bandeau', (b) => b.classList.contains('visible') ? b.textContent : ''), '', 'aucune bannière');
    assert.strictEqual(await page.$('.de-message'), null);
    const ev = (await E.chercher('devoir_evenements', 'copie_id', copieId)).docs.map((e) => e.type);
    assert.ok(!ev.some((t) => /focus|paste|drop/.test(t)), 'aucune sortie de page ni collage journalisé : ' + ev.join());
    c = await copieDe(alice.id, sessionId);
    assert.deepStrictEqual([c.changements_utilises, c.statut, c.attributions.every((a) => a.statut === 'active')], [0, 'en_cours', true]);
    // Une mise à jour de la copie venue du serveur ne réécrit pas l'énoncé (saisie en cours gardée).
    await page.$eval('.dv-td-enonce [data-bloc="c2"]', (t) => { t.__marque = 1; t.focus(); });
    await page.keyboard.type('arrière');
    await E.majChamps('devoir_copies/' + copieId, { fin: new Date(c.fin.getTime() - 60000) });
    await page.waitForFunction(() => /^2:5[78]:\d{2}$/.test(document.getElementById('de-minuteur').textContent), { timeout: ATTENTE });
    assert.deepStrictEqual(await page.$eval('.dv-td-enonce [data-bloc="c2"]', (t) => [t.__marque, t.value, document.activeElement === t]), [1, 'arrière', true], 'champ intact');
    // Rafraîchissement : retour direct sur la composition, réponses et capture comprises.
    await page.evaluate(() => document.activeElement && document.activeElement.blur());
    await attendreEnregistre(page);
    await page.reload({ waitUntil: 'networkidle2' });
    await page.waitForSelector('.dv-td-enonce [data-bloc="c1"]', { timeout: ATTENTE });
    assert.deepStrictEqual(await page.$eval('.dv-td-enonce', (s) => ['c1', 'c2', 'j3'].map((b) => {
      const t = s.querySelector('[data-bloc="' + b + '"]');
      const pile = t.closest('.de-eq-pile');
      return pile ? window.DevoirEditeurEquation.valeur(pile) : t.value;
    })),
      ['3,6', 'arrière', 'Lu dans le panneau Propriétés du niveau R+1.']);
    // Mode équation dans une justification : « + Équation », puis une puissance au clavier.
    await page.waitForSelector('.de-eq-ajout[data-type="equation"][data-pile="j3"]:not([hidden])', { timeout: ATTENTE });
    await page.click('.de-eq-ajout[data-type="equation"][data-pile="j3"]');
    await attendreFocusEquation(page, 'j3');
    await page.keyboard.type('x^2');
    assert.ok(/^x\^\{?2\}?$/.test(await valeurEquation(page, 'j3')), 'équation saisie : ' + await valeurEquation(page, 'j3'));
    assert.ok(/R\+1\.\s*\$x\^\{?2\}?\$\s*$/.test(await page.evaluate((att) => (DevoirEleve._brouillons[att] || {}).j3 || '', attA)), 'brouillon de la justification : ' + await page.evaluate((att) => JSON.stringify(DevoirEleve._brouillons[att]), attA));
    await page.evaluate(() => document.activeElement && document.activeElement.blur());
    await attendreEnregistre(page);
    await attendreTexte(page, '.dv-td-capture[data-bloc="k1"] .dv-td-capture-etat', /^Capture déposée/, 'capture retrouvée après rafraîchissement');
    try {
      await page.waitForFunction(() => { const i = document.querySelector('.dv-td-capture[data-bloc="k1"] .dv-td-capture-apercu'); return i && !i.hidden && i.complete && i.naturalWidth > 0; }, { timeout: ATTENTE });
    } catch (e) {
      throw new Error('aperçu de la capture non relu depuis le stockage : ' + await page.$eval('.dv-td-capture[data-bloc="k1"]', (z) => z.innerHTML.slice(0, 300)));
    }
    const largeurEnvoyee = await page.$eval('.dv-td-capture[data-bloc="k1"] .dv-td-capture-apercu', (i) => i.naturalWidth);
    assert.ok(largeurEnvoyee > 1150 && largeurEnvoyee < 1400, 'image envoyée = image rognée (sous 1 600 px, non agrandie) : ' + largeurEnvoyee);
    // Rendu.
    await page.click('#de-rendre');
    await page.waitForSelector('#de-confirmer-rendu', { timeout: ATTENTE });
    await page.click('#de-confirmer-rendu');
    await attendreTexte(page, '#dv-td-fin', /TD rendu\. Votre enseignant vous enverra la correction\./, 'écran de fin du TD');
    const corps = (await page.content()).replace(/<head[\s\S]*<\/head>/, '');
    assert.ok(!/\bnote\b|\/ ?20|barème|points/i.test(corps), 'écran de fin sans note');
    await capture(page, 'td-fin');
    c = await copieDe(alice.id, sessionId);
    assert.strictEqual(c.statut, 'rendue');
    assert.strictEqual(c.reponses[attA].blocs.c1, '3,6', 'valeur du trou dans la copie');
    assert.strictEqual(c.reponses[attA].blocs.c2, 'arrière');
    assert.ok(/^Lu dans le panneau Propriétés du niveau R\+1\.\s*\$x\^\{?2\}?\$\s*$/.test(c.reponses[attA].blocs.j3), 'justification (texte + équation) dans la copie : ' + JSON.stringify(c.reponses[attA].blocs.j3));
    assert.strictEqual(c.reponses[attA].blocs.k1, chemin, 'chemin de la capture dans la copie');
    // Poste partagé : la mémoire locale de la copie s'efface dès l'écran de fin.
    assert.strictEqual(await page.evaluate(() => localStorage.getItem('spark_devoir_eleve')), null, 'mémoire locale effacée à l\'écran de fin');
  });
  await test('td : après le rendu, retour à sa liste de TD ; l\'étudiant suivant repart de l\'écran d\'entrée', async () => {
    const page = alice.page;
    // « Retour à la liste » : sa propre liste de TD, sans ressaisir code ni nom ; le TD y est « Rendu ».
    await page.click('#dv-td-retour-liste');
    await page.waitForSelector('.dv-td-ligne[data-session="' + sessionId + '"]', { timeout: ATTENTE });
    assert.ok(/Rendu/.test(await texte(page, '.dv-td-ligne[data-session="' + sessionId + '"]')), 'TD rendu dans sa liste');
    assert.ok(/Alice/.test(await texte(page, '.de-info')), 'sa liste, à son nom');
    assert.ok(await page.$('#dv-td-pas-moi'), '« Ce n\'est pas mon nom » reste proposé');
    // L'étudiant suivant rafraîchit la page : premier écran, rien de la copie précédente.
    await page.reload({ waitUntil: 'networkidle2' });
    await page.waitForSelector('#de-entree-td', { timeout: ATTENTE });
    assert.strictEqual(await page.$('#dv-td-fin'), null, 'pas l\'écran de fin du précédent');
    assert.ok(!/Alice/.test(await page.evaluate(() => document.body.textContent)), 'aucun nom du précédent');
    // Il entre avec son propre nom : sa liste, TD à faire.
    await entrerSurPage(page, ctx.classe.etudiants[5]);
    assert.ok(/À faire/.test(await texte(page, '.dv-td-ligne[data-session="' + sessionId + '"]')));
    assert.ok(await page.$('.dv-td-ligne[data-session="' + sessionId + '"] .dv-td-commencer'), 'il peut commencer le TD');
    await capture(page, 'td-poste-partage');
    // Alice revient sur ce poste : son nom, puis sa copie rendue dans la liste.
    await page.click('#dv-td-pas-moi');
    await page.waitForSelector('.de-nom[data-id="' + alice.id + '"]', { timeout: ATTENTE });
    await page.click('.de-nom[data-id="' + alice.id + '"]');
    await page.waitForSelector('.dv-td-liste', { timeout: ATTENTE });
  });
  await test('td : la liste montre le TD rendu ; un TD commencé ailleurs n\'est pas repris ici ; « Reprendre » garde le minuteur', async () => {
    const page = alice.page;
    assert.ok(/Rendu/.test(await texte(page, '.dv-td-ligne')), await texte(page, '.dv-td-ligne'));
    assert.strictEqual(await page.$('.dv-td-commencer'), null, 'un TD rendu ne se recommence pas');
    // Bilal a commencé le TD sur un autre poste.
    const autrePoste = await E.connexionAnonyme();
    assert.ok((await E.appeler('startTdCopy', { session_id: sessionId, etudiant_id: 'etu-02' }, autrePoste.jeton)).ok);
    const bilal = await entrerTd(ctx.navigateur, ctx.classe.etudiants[1]);
    assert.strictEqual(await texte(bilal.page, '.dv-td-ligne .dv-td-ailleurs'), 'En cours sur un autre poste : demandez à votre enseignant');
    assert.strictEqual(await bilal.page.$('.dv-td-ligne button'), null, 'ni « Commencer » ni « Reprendre »');
    await capture(bilal.page, 'td-autre-poste');
    await bilal.contexte.close();
    // Même poste, mémoire locale effacée : « Reprendre » rouvre la composition sans relancer le minuteur.
    const carla = await entrerTd(ctx.navigateur, ctx.classe.etudiants[2]);
    await carla.page.click('.dv-td-commencer');
    await carla.page.waitForSelector('#dv-td-commencer', { timeout: ATTENTE });
    await carla.page.click('#dv-td-commencer');
    await carla.page.waitForSelector('#dv-td-confirmer', { timeout: ATTENTE });
    await carla.page.click('#dv-td-confirmer');
    await carla.page.waitForSelector('.dv-td-enonce [data-bloc="c1"]', { timeout: ATTENTE });
    const finAvant = (await copieDe(carla.id, sessionId)).fin.getTime();
    await carla.page.evaluate(() => localStorage.clear());
    await carla.page.goto(E.URL_SITE + '/devoirs', { waitUntil: 'networkidle2' });
    await carla.page.waitForSelector('#de-entree-td', { timeout: ATTENTE });
    await carla.page.click('#de-entree-td');
    await carla.page.waitForSelector('#dv-td-code', { timeout: ATTENTE });
    await carla.page.type('#dv-td-code', 'BTS1');
    await carla.page.click('#dv-td-valider-code');
    await carla.page.waitForSelector('.de-nom[data-id="' + carla.id + '"]', { timeout: ATTENTE });
    await carla.page.click('.de-nom[data-id="' + carla.id + '"]');
    await carla.page.waitForSelector('.dv-td-reprendre', { timeout: ATTENTE });
    assert.ok(/En cours/.test(await texte(carla.page, '.dv-td-ligne')));
    await carla.page.click('.dv-td-reprendre');
    await carla.page.waitForSelector('.dv-td-enonce [data-bloc="c1"]', { timeout: ATTENTE });
    assert.strictEqual((await copieDe(carla.id, sessionId)).fin.getTime(), finAvant, 'minuteur inchangé');
    // 2026-12-17 : « Quitter le TD » sans le rendre (poste repris, évaluation qui commence…).
    await carla.page.click('#de-quitter');
    await carla.page.waitForSelector('#de-sortie-liste', { timeout: ATTENTE });
    assert.ok(/minuteur, lui, continue/.test(await texte(carla.page, '#de-modale')), 'le minuteur continue');
    await carla.page.click('#de-sortie-liste');
    await carla.page.waitForSelector('.dv-td-reprendre', { timeout: ATTENTE });
    const apres = await copieDe(carla.id, sessionId);
    assert.ok(['connecte', 'en_cours'].includes(apres.statut), 'TD non rendu : ' + apres.statut);
    assert.strictEqual(apres.fin.getTime(), finAvant, 'minuteur inchangé');
    await carla.page.click('#dv-td-liste-accueil');
    await carla.page.waitForSelector('#de-entree-evaluation', { timeout: ATTENTE });
    await carla.page.reload({ waitUntil: 'networkidle2' });
    await carla.page.waitForSelector('#de-entree-evaluation', { timeout: ATTENTE });
    await carla.contexte.close();
    await alice.contexte.close();
  });
  await test('td : horloge du poste recalée au rechargement ; fichier glissé hors zone neutralisé ; rendu retenu par une capture en route', async () => {
    const etu = await entrerTd(ctx.navigateur, ctx.classe.etudiants[3]);
    const page = etu.page;
    await page.click('.dv-td-ligne[data-session="' + sessionId + '"] .dv-td-commencer');
    await page.waitForSelector('#dv-td-commencer', { timeout: ATTENTE });
    await page.click('#dv-td-commencer');
    await page.waitForSelector('#dv-td-confirmer', { timeout: ATTENTE });
    await page.click('#dv-td-confirmer');
    await page.waitForSelector('.dv-td-enonce [data-bloc="c1"]', { timeout: ATTENTE });
    const depart = await copieDe(etu.id, sessionId);
    const att = depart.attributions.find((a) => a.partie === 'A').id;
    // 1. Horloge du poste en avance de 10 minutes : après un rechargement, le minuteur est recalé
    //    sur l'heure du serveur (sinon il afficherait environ 2:50).
    await page.evaluateOnNewDocument(() => { const vrai = Date.now; Date.now = () => vrai() + 10 * 60000; });
    await page.reload({ waitUntil: 'networkidle2' });
    await page.waitForSelector('.dv-td-enonce [data-bloc="c1"]', { timeout: ATTENTE });
    try {
      await page.waitForFunction(() => /^(2:59:\d{2}|3:00:00)$/.test(document.getElementById('de-minuteur').textContent), { timeout: ATTENTE });
    } catch (e) {
      throw new Error('minuteur non recalé sur le serveur : ' + await texte(page, '#de-minuteur'));
    }
    // 2. Un fichier lâché hors d'une zone de capture ne fait pas quitter la page ; un texte glissé
    //    dans un champ reste permis.
    const glisser = await page.evaluate(() => {
      const fichier = new DataTransfer();
      fichier.items.add(new File(['x'], 'plan.png', { type: 'image/png' }));
      const evenement = (type, cible, dt) => { const ev = new DragEvent(type, { dataTransfer: dt, bubbles: true, cancelable: true }); cible.dispatchEvent(ev); return ev.defaultPrevented; };
      const texteGlisse = new DataTransfer();
      texteGlisse.setData('text/plain', 'Nord');
      const champ = document.querySelector('.dv-td-enonce [data-bloc="c1"]');
      return {
        survolPage: evenement('dragover', document.body, fichier),
        lacherPage: evenement('drop', document.querySelector('.dv-td-texte'), fichier),
        lacherChamp: evenement('drop', champ, fichier),
        texteChamp: evenement('dragover', champ, texteGlisse)
      };
    });
    assert.deepStrictEqual(glisser, { survolPage: true, lacherPage: true, lacherChamp: true, texteChamp: false });
    assert.ok(/\/devoirs/.test(page.url()), 'toujours sur la page du TD');
    // 3. Capture en route : « Rendre le TD » est désactivé ; la fin du temps attend l'envoi.
    const retenues = [];
    const soumissions = [];
    let retenir = true;
    const surRequete = (req) => {
      const url = req.url().split('?')[0];
      // Le réveil anticipé de submitCopy (2 min avant la fin, { ping: true }) n'est pas un rendu.
      if (/\/submitCopy$/.test(url) && req.method() === 'POST' && !/"ping":\s*true/.test(req.postData() || '')) soumissions.push(Date.now());
      if (retenir && /\/uploadCapture$/.test(url) && req.method() === 'POST') { retenues.push(req); return; }
      req.continue();
    };
    await page.setRequestInterception(true);
    page.on('request', surRequete);
    try {
      await page.$eval('.dv-td-capture[data-bloc="k1"] .dv-td-capture-zone', async (zone) => {
        const toile = document.createElement('canvas');
        toile.width = 800; toile.height = 300;
        const blob = await new Promise((r) => toile.toBlob(r, 'image/png'));
        const dt = new DataTransfer();
        dt.items.add(new File([blob], 'collage.png', { type: 'image/png' }));
        zone.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
      });
      await validerEditeur(page);
      await page.waitForFunction(() => document.getElementById('de-rendre').disabled, { timeout: ATTENTE });
      const deadline = Date.now() + ATTENTE;
      while (!retenues.length && Date.now() < deadline) await E.attendre(100);
      assert.strictEqual(retenues.length, 1, 'envoi de la capture retenu');
      assert.deepStrictEqual(await page.$eval('#dv-td-rendre-aide', (a) => [a.hidden, a.textContent.trim()]), [false, 'Envoi de capture en cours…']);
      assert.strictEqual(await page.$eval('#de-rendre', (b) => b.disabled), true, '« Rendre le TD » désactivé');
      // Fin du temps pendant l'envoi (dans la tolérance du serveur) : le rendu automatique attend
      // la capture au lieu de partir sans elle.
      await E.majChamps('devoir_copies/' + depart._id, { fin: new Date(Date.now() + 500) });
      await page.waitForFunction(() => document.getElementById('de-minuteur').textContent === '0:00', { timeout: ATTENTE });
      await E.attendre(800);
      assert.strictEqual(soumissions.length, 0, 'aucun rendu avant la fin de l\'envoi');
      assert.ok(/^Envoi de capture en cours/.test(await texte(page, '#de-bandeau')), await texte(page, '#de-bandeau'));
      retenir = false;
      retenues.forEach((r) => r.continue());
      await attendreTexte(page, '#dv-td-fin', /TD rendu\./, 'TD rendu une fois la capture arrivée');
      assert.strictEqual(soumissions.length, 1, 'un seul rendu');
    } finally {
      retenir = false;
      page.off('request', surRequete);
      await page.setRequestInterception(false).catch(() => null);
    }
    const c = await copieDe(etu.id, sessionId);
    assert.ok(/^rendue/.test(c.statut), c.statut);
    assert.strictEqual(c.reponses[att].blocs.k1, 'devoir_td/' + c._id + '/' + att + '_k1.jpg', 'capture comprise dans la copie rendue');
    await etu.contexte.close();
  });
}

// ── Rubrique TD, côté enseignant : import du lot, ouverture, suivi, correction ──
// PDF minimal valide (une page vide), généré sans dépendance.
function pdfTest() {
  const objets = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>', '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] >>'];
  let corps = '%PDF-1.4\n';
  const positions = objets.map((o, i) => { const p = corps.length; corps += (i + 1) + ' 0 obj\n' + o + '\nendobj\n'; return p; });
  const xref = corps.length;
  corps += 'xref\n0 4\n0000000000 65535 f \n' + positions.map((p) => String(p).padStart(10, '0') + ' 00000 n \n').join('') +
    'trailer\n<< /Size 4 /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
  return Buffer.from(corps, 'latin1');
}

async function attendreToast(page, motif, quoi) {
  try {
    await page.waitForFunction((src) => Array.from(document.querySelectorAll('.toast')).some((t) => new RegExp(src).test(t.textContent)), { timeout: ATTENTE }, motif.source);
  } catch (e) {
    const vus = await page.$$eval('.toast', (l) => l.map((t) => t.textContent)).catch(() => []);
    throw new Error('délai dépassé : ' + quoi + ' — toasts : ' + JSON.stringify(vus));
  }
}

async function ligneSuiviTd(page, etudiantId) {
  return page.evaluate((id) => {
    const tr = document.querySelector('.dv-td-adm-suivi tbody tr[data-etudiant="' + id + '"]');
    return tr ? Array.from(tr.cells).map((c) => c.textContent.replace(/\s+/g, ' ').trim()) : null;
  }, etudiantId);
}

async function attendreLigneSuivi(page, etudiantId, motif, quoi) {
  try {
    await page.waitForFunction((id, src) => {
      const tr = document.querySelector('.dv-td-adm-suivi tbody tr[data-etudiant="' + id + '"]');
      return !!tr && new RegExp(src).test(Array.from(tr.cells).map((c) => c.textContent.replace(/\s+/g, ' ').trim()).join(' '));
    }, { timeout: ATTENTE }, etudiantId, motif.source);
  } catch (e) {
    throw new Error('délai dépassé : ' + quoi + ' — ' + JSON.stringify(await ligneSuiviTd(page, etudiantId)));
  }
}

// Copie de TD composée par l'API (autre poste) : réponses par partie, dans l'ordre des parties.
async function composerTdApi(sessionId, etudiantId, reponses) {
  const poste = await E.connexionAnonyme();
  const r = await E.appeler('startTdCopy', { session_id: sessionId, etudiant_id: etudiantId }, poste.jeton);
  assert.ok(r.ok, 'startTdCopy : ' + r.message);
  const copieId = r.resultat.copie_id;
  const c = (await E.lire('devoir_copies/' + copieId)).donnees;
  const att = c.attributions.slice().sort((a, b) => a.rang - b.rang);
  for (let i = 0; i < att.length; i++) {
    if (!reponses || !reponses[i]) continue;
    const s = await E.appeler('saveDraft', { copie_id: copieId, attribution_id: att[i].id, blocs: reponses[i] }, poste.jeton);
    assert.ok(s.ok, 'saveDraft : ' + s.message);
  }
  return Object.assign({}, poste, { copieId });
}

async function suiteTdEnseignant(test, ctx) {
  console.log('Rubrique TD dans le panneau enseignant (code de classe, import, suivi, correction)');
  const fs = require('fs');
  const os = require('os');
  const path = require('path');
  const dossier = fs.mkdtempSync(path.join(os.tmpdir(), 'spark-td-import-'));
  const base = require('./fixtures/devoir-td/lot-mini.json');
  const ecrireLot = (nom, modif) => {
    const f = path.join(dossier, nom);
    fs.writeFileSync(f, JSON.stringify(Object.assign(JSON.parse(JSON.stringify(base)), modif)));
    return f;
  };
  const lotV1 = ecrireLot('td-import-v1.json', { id: 'td-import', titre: 'TD importé', version: 'v1' });
  const lotV2 = ecrireLot('td-import-v2.json', { id: 'td-import', titre: 'TD importé', version: 'v2' });
  const lotFaux = ecrireLot('td-faux.json', { id: 'td-faux', format: 'autre/1' });
  const pdf = path.join(dossier, 'corrige.pdf');
  fs.writeFileSync(pdf, pdfTest());
  const capturePng = path.join(dossier, 'capture.png');
  fs.writeFileSync(capturePng, pngTest(2400, 300));
  const dialogues = [];
  let prof, sessionId, copieAlice, attA, attB, bilal, chloe, aliceTd;

  await test('td : la page publique ne télécharge pas le SDK Storage', async () => {
    const contexte = await ctx.navigateur.createBrowserContext();
    const page = await contexte.newPage();
    const vues = [];
    page.on('request', (r) => vues.push(r.url()));
    await page.goto(E.URL_SITE + '/', { waitUntil: 'networkidle2' });
    assert.ok(vues.some((u) => /firebase-firestore-compat/.test(u)), 'contrôle : SDK Firestore chargé');
    assert.ok(!vues.some((u) => /firebase-storage/.test(u)), 'aucune requête vers firebase-storage : ' + vues.filter((u) => /gstatic/.test(u)).join(' | '));
    assert.strictEqual(await page.evaluate(() => typeof firebase.storage), 'undefined');
    await contexte.close();
  });

  await test('td : code des TD de la classe : affiché, mis en majuscules, unique', async () => {
    // Suite complète : l'enseignant est déjà connecté dans ce navigateur (page des suites précédentes).
    prof = ctx.prof || await ouvrirPanneauDevoirs(ctx.navigateur);
    ctx.prof = prof;
    prof.on('dialog', (d) => dialogues.push(d.message()));
    await cliquerTexte(prof, '.dv-subtab', 'Évaluations');
    await prof.waitForSelector('#dv-sessions .dv-toolbar', { timeout: ATTENTE });
    assert.deepStrictEqual(await prof.$$eval('.dv-subtab', (l) => l.map((b) => b.textContent.replace(/\s*\(\d+\)$/, '').trim())),
      ['Banque d\'exercices', 'Classes', 'Évaluations', 'TD', 'Suivi', 'Pré-correction']);
    // Les séances de TD n'apparaissent pas parmi les évaluations.
    assert.ok(!/TD de fixture/.test(await texte(prof, '#dv-sessions')), 'aucune séance de TD dans « Évaluations »');
    await cliquerTexte(prof, '.dv-subtab', 'Classes');
    await cliquerTexte(prof, '.dv-carte .ap-save-btn', 'Modifier');
    await prof.waitForSelector('#dv-classe-code-td', { timeout: ATTENTE });
    assert.strictEqual(await prof.$eval('#dv-classe-code-td', (i) => i.value), 'BTS1');
    await cliquerTexte(prof, '.dv-editeur button', 'Annuler');
    await cliquerTexte(prof, '.dv-toolbar button', '+ Nouvelle classe');
    await prof.waitForSelector('#dv-classe-nom', { timeout: ATTENTE });
    await prof.type('#dv-classe-nom', 'BTS FED 1re année (démo)');
    await prof.type('#dv-classe-code-td', ' bts1 ');
    await prof.click('#dv-enregistrer-classe');
    await attendreToast(prof, /^Ce code est déjà utilisé par la classe BTS FED 2e année \(démo\)\.$/, 'code en double refusé');
    assert.strictEqual((await E.lister('devoir_classes')).docs.length, 1, 'rien n\'est enregistré');
    await prof.$eval('#dv-classe-code-td', (i) => { i.value = ''; });
    await prof.type('#dv-classe-code-td', 'bts 2');
    await prof.click('#dv-enregistrer-classe');
    await attendreToast(prof, /^Code des TD : 2 à 12 lettres ou chiffres, sans espace\.$/, 'code invalide refusé');
    await prof.$eval('#dv-classe-code-td', (i) => { i.value = ''; });
    await prof.type('#dv-classe-code-td', ' bts2 ');
    await prof.click('#dv-enregistrer-classe');
    await attendreToast(prof, /^Classe enregistrée\.$/, 'classe enregistrée');
    const nouvelle = (await E.lister('devoir_classes')).docs.find((c) => c._id !== 'classe-demo');
    assert.strictEqual(nouvelle.code_td, 'BTS2', 'code normalisé');
    await prof.waitForFunction(() => Array.from(document.querySelectorAll('.dv-carte-meta')).some((x) => /code des TD : BTS2$/.test(x.textContent)), { timeout: ATTENTE });
  });

  await test('td : l\'enseignant importe le lot, ouvre le TD, corrige et valide une copie', async () => {
    // 1. Import : un lot invalide est refusé avec ses erreurs, rien n'est écrit.
    await cliquerTexte(prof, '.dv-subtab', 'TD');
    await prof.waitForSelector('#dv-td-adm-lot', { timeout: ATTENTE });
    const importer = async (lot) => {
      await (await prof.$('#dv-td-adm-lot')).uploadFile(lot);
      await (await prof.$('#dv-td-adm-pdf')).uploadFile(pdf);
      await prof.click('#dv-td-adm-importer');
    };
    await importer(lotFaux);
    await attendreTexte(prof, '#dv-td-adm-import-msg', /Format inconnu/, 'erreurs du lot affichées');
    assert.strictEqual((await E.lire('devoir_td/td-faux')).ok, false, 'lot invalide non écrit');
    // Lot valide : sujet sans corrigé, corrigé à part, PDF dans le stockage.
    await importer(lotV1);
    await attendreTexte(prof, '#dv-td-adm-import-msg', /^TD importé : « TD importé », version v1\.$/, 'import réussi');
    assert.strictEqual(await prof.evaluate(() => typeof firebase.storage), 'function', 'SDK Storage chargé à la demande pour l\'enseignant');
    await prof.waitForSelector('.dv-td-adm-td[data-td="td-import"]', { timeout: ATTENTE });
    // Nouvelle version du même TD : remplacement après confirmation.
    await importer(lotV2);
    await attendreTexte(prof, '#dv-td-adm-import-msg', /version v2\.$/, 'nouvelle version importée');
    assert.ok(dialogues.some((m) => /^Remplacer la version v1 par v2 \?/.test(m) && /copies déjà commencées gardent/.test(m)), JSON.stringify(dialogues));
    const sujet = (await E.lire('devoir_td/td-import')).donnees;
    assert.deepStrictEqual([sujet.version, sujet.titre, sujet.corrige, sujet.parties.length], ['v2', 'TD importé', undefined, 2]);
    const corrige = (await E.lire('devoir_td_corriges/td-import')).donnees;
    assert.deepStrictEqual([corrige.version, corrige.td_id, corrige.champs.c1.attendu], ['v2', 'td-import', '3,60']);
    const f = await E.lireFichier('devoir_td_corriges/td-import/corrige.pdf');
    assert.ok(f.existe && f.contentType === 'application/pdf', JSON.stringify(f));
    const carteTd = await texte(prof, '.dv-td-adm-td[data-td="td-import"]');
    assert.ok(/version v2/.test(carteTd), 'carte du TD à la version v2 : ' + carteTd);

    // 2. Ouverture pour une classe : rappel du code de la classe, tableau de suivi.
    await prof.click('.dv-td-adm-td[data-td="td-import"] .dv-td-adm-ouvrir');
    await prof.waitForSelector('#dv-td-adm-classe', { timeout: ATTENTE });
    assert.strictEqual(await prof.$eval('#dv-td-adm-duree', (i) => i.value), '180');
    await prof.select('#dv-td-adm-classe', 'classe-demo');
    await prof.click('#dv-td-adm-ouvrir-confirmer');
    await prof.waitForSelector('.dv-td-adm-suivi[data-session]', { timeout: ATTENTE });
    sessionId = await prof.$eval('.dv-td-adm-suivi', (x) => x.getAttribute('data-session'));
    assert.strictEqual(await texte(prof, '#dv-td-adm-code'), 'BTS1');
    await attendreLigneSuivi(prof, 'etu-01', /pas commencé/, 'Alice pas commencé');
    assert.strictEqual(await prof.$$eval('.dv-td-adm-suivi tbody tr', (l) => l.length), 11, 'liste de la classe');
    const s = (await E.lire('devoir_sessions/' + sessionId)).donnees;
    assert.deepStrictEqual([s.type, s.statut, s.duree_minutes, s.td.id], ['td', 'ouverte', 180, 'td-import']);

    // 3. Alice compose dans son navigateur : trous, justification, capture ; puis rend.
    const alice = await entrerTd(ctx.navigateur, ctx.classe.etudiants[0]);
    await alice.page.click('.dv-td-ligne[data-session="' + sessionId + '"] .dv-td-commencer');
    await alice.page.waitForSelector('#dv-td-commencer', { timeout: ATTENTE });
    await alice.page.click('#dv-td-commencer');
    await alice.page.waitForSelector('#dv-td-confirmer', { timeout: ATTENTE });
    await alice.page.click('#dv-td-confirmer');
    await alice.page.waitForSelector('.dv-td-enonce [data-bloc="c1"]', { timeout: ATTENTE });
    const c = await copieDe(alice.id, sessionId);
    copieAlice = c._id;
    attA = c.attributions.find((a) => a.partie === 'A').id;
    attB = c.attributions.find((a) => a.partie === 'ex1').id;
    await attendreLigneSuivi(prof, 'etu-01', /en cours (2:59:\d{2}|3:00:00)/, 'Alice en cours, temps restant');
    const saisir = async (bloc, valeur) => {
      await alice.page.$eval('.dv-td-enonce [data-bloc="' + bloc + '"]', (t) => t.focus());
      await alice.page.keyboard.type(valeur);
    };
    await saisir('c1', '3,6');
    await saisir('c2', 'nord');
    await saisir('j3', 'Lu dans les propriétés <b>du niveau</b>.');
    await saisir('c3', 'IA_ERREUR_UNITE hauteur donnée en cm');
    await alice.page.evaluate(() => document.activeElement && document.activeElement.blur());
    await attendreEnregistre(alice.page);
    await (await alice.page.$('.dv-td-capture[data-bloc="k1"] input[type="file"]')).uploadFile(capturePng);
    await validerEditeur(alice.page);
    await attendreTexte(alice.page, '.dv-td-capture[data-bloc="k1"] .dv-td-capture-etat', /^Capture déposée/, 'capture déposée');
    await alice.page.click('.dv-td-partie[data-att="' + attB + '"]');
    await saisir('c4', '64');
    await saisir('jx1', 'IA_ERREUR_UNITE surface en cm²');
    await alice.page.evaluate(() => document.activeElement && document.activeElement.blur());
    await attendreEnregistre(alice.page);
    await alice.page.click('#de-rendre');
    await alice.page.waitForSelector('#de-confirmer-rendu', { timeout: ATTENTE });
    await alice.page.click('#de-confirmer-rendu');
    await attendreTexte(alice.page, '#dv-td-fin', /TD rendu\./, 'TD rendu');
    aliceTd = alice;   // reste ouverte sur l'écran de fin : le retour y apparaîtra à la publication
    await attendreLigneSuivi(prof, 'etu-01', /rendu/, 'Alice rendu');

    // 4. Bilal (autre poste) : + 15 min, puis nom libéré ; Chloé : une copie où l'IA doute.
    bilal = await composerTdApi(sessionId, 'etu-02', null);
    chloe = await composerTdApi(sessionId, 'etu-03', [{ c1: '3,6', c3: 'IA_CONFIANCE_BASSE je masque' }, null]);
    assert.strictEqual((await E.appeler('submitCopy', { copie_id: chloe.copieId }, chloe.jeton)).resultat.statut, 'rendue');
    await attendreLigneSuivi(prof, 'etu-02', /en cours/, 'Bilal en cours');
    const finAvant = (await E.lire('devoir_copies/' + bilal.copieId)).donnees.fin.getTime();
    await cliquerEnDirect(prof, '.dv-td-adm-suivi tr[data-etudiant="etu-02"] .dv-td-adm-plus');
    await attendreToast(prof, /^Bilal K\. : 15 minutes de plus\.$/, 'prolongation');
    const finApres = (await E.lire('devoir_copies/' + bilal.copieId)).donnees.fin.getTime();
    assert.ok(Math.abs(finApres - finAvant - 15 * 60000) < 2000, 'fin reculée de 15 min : ' + (finApres - finAvant));
    await cliquerEnDirect(prof, '.dv-td-adm-suivi tr[data-etudiant="etu-02"] .dv-td-adm-liberer');
    await attendreLigneSuivi(prof, 'etu-02', /nom libéré/, 'nom de Bilal libéré');
    assert.strictEqual((await E.lire('devoir_copies/' + bilal.copieId)).donnees.uid, null);

    // 5. Fermeture : les copies en cours sont rendues.
    await cliquerEnDirect(prof, '#dv-td-adm-fermer');
    await attendreLigneSuivi(prof, 'etu-02', /rendu \(temps écoulé\)|rendu/, 'copie de Bilal rendue à la fermeture');
    assert.ok(dialogues.some((m) => /^Fermer le TD \?/.test(m)), 'fermeture confirmée');
    assert.strictEqual((await E.lire('devoir_sessions/' + sessionId)).donnees.statut, 'terminee');
    assert.ok(!(await E.lire('devoir_copies/' + bilal.copieId)).donnees.statut.match(/connecte|en_cours/), 'copie de Bilal rendue');

    // 6. Correction : pré-correction IA, puis relecture de la copie d'Alice.
    await cliquerEnDirect(prof, '#dv-td-adm-corriger');
    await prof.waitForSelector('#dc-lancer', { timeout: ATTENTE });
    await cliquerEnDirect(prof, '#dc-lancer');
    await prof.waitForFunction(() => Array.from(document.querySelectorAll('.ds-table tbody tr')).filter((r) => /pré-corrigée, à relire/.test(r.cells[2].textContent)).length === 3, { timeout: 120000 });
    await cliquerEnDirect(prof, '.ds-table tr[data-copie="' + copieAlice + '"] button');
    const carteA = '.dc-exercice[data-att="' + attA + '"]';
    const carteB = '.dc-exercice[data-att="' + attB + '"]';
    await prof.waitForSelector(carteA + ' .dv-td-corr-enonce', { timeout: ATTENTE });
    const rep = async (carte, id) => prof.$eval(carte + ' .dv-td-corr-rep[data-critere="' + id + '"]', (el) => ({
      badge: el.querySelector('.dv-td-corr-badge').textContent.trim(),
      texte: (el.querySelector('.dv-td-corr-texte') || { textContent: '' }).textContent.trim(),
      attendu: (el.querySelector('.dv-td-corr-attendu') || { textContent: '' }).textContent.trim(),
      gras: !!el.querySelector('.dv-td-corr-texte b')
    }));
    assert.deepStrictEqual(await rep(carteA, 'c1'), { badge: 'auto juste', texte: '3,6', attendu: 'Attendu : 3,60', gras: false });
    assert.deepStrictEqual((await rep(carteB, 'c4')).badge, 'auto faux');
    const j3 = await rep(carteA, 'j3');
    assert.deepStrictEqual([j3.badge, j3.texte, j3.gras], ['proposé', 'Lu dans les propriétés <b>du niveau</b>.', false], 'réponse de l\'étudiant échappée');
    assert.ok(/Hauteur entre niveaux/.test(await texte(prof, carteA + ' .dv-td-corr-enonce')), 'énoncé de la partie');
    assert.strictEqual(await prof.$$eval('.dv-td-corr-enonce .sl-champ, .dv-td-corr-enonce .sl-justif, .dv-td-corr-enonce .sl-capture', (l) => l.length), 0, 'chaque zone remplacée par la réponse');
    // Capture : chargée depuis le stockage, agrandissable.
    try {
      await prof.waitForFunction((sel) => { const i = document.querySelector(sel + ' .dv-td-corr-img'); return i && i.complete && i.naturalWidth > 0; }, { timeout: ATTENTE }, carteA);
    } catch (e) {
      throw new Error('capture non chargée : ' + await prof.$eval(carteA + ' .dv-td-corr-rep[data-critere="k1"]', (x) => x.innerHTML.slice(0, 300)));
    }
    assert.strictEqual(await prof.$eval(carteA + ' .dv-td-corr-img', (i) => i.naturalWidth), 1600);
    await prof.click(carteA + ' .dv-td-corr-img');
    await prof.waitForSelector('.dv-td-corr-loupe img', { visible: true, timeout: ATTENTE });
    await capture(prof, 'td-correction-loupe');
    await prof.keyboard.press('Escape');
    await prof.waitForFunction(() => !document.querySelector('.dv-td-corr-loupe'), { timeout: ATTENTE });
    // Une erreur répétée : pénalisée une seule fois, pénalité rétablie à la demande.
    await attendreTexte(prof, carteB + ' .dv-td-corr-dedoublonnage', /pénalisée une seule fois \(déjà comptée en partie A\)/, 'dédoublonnage affiché');
    assert.strictEqual(await prof.$eval(carteB + ' .dc-points[data-critere="jx1"]', (i) => i.value), '1');
    // Ce que l'étudiant verra : une erreur n'est publiée que si elle coûte des points.
    const publication = (carte) => prof.$$eval(carte + ' .dv-td-corr-erreurs li', (l) => l.map((li) =>
      [li.querySelector('strong').textContent, li.querySelector('.dv-td-corr-publication').textContent]));
    assert.ok((await publication(carteA)).some((x) => x[0] === 'conversion d\'unités' && x[1] === 'sera publiée'), 'A : pénalisée, publiée');
    assert.deepStrictEqual((await publication(carteB)).filter((x) => x[0] === 'conversion d\'unités'), [['conversion d\'unités', 'ne sera pas publiée']], 'B : points rendus, non publiée');
    await capture(prof, 'td-correction');
    await cliquerEnDirect(prof, carteB + ' .dv-td-corr-retablir');
    await attendreToast(prof, /^Pénalité rétablie\./, 'pénalité rétablie');
    await attendreTexte(prof, carteB + ' .dv-td-corr-dedoublonnage', /Pénalité rétablie/, 'ligne mise à jour');
    assert.deepStrictEqual((await publication(carteB)).filter((x) => x[0] === 'conversion d\'unités'), [['conversion d\'unités', 'sera publiée']], 'B : pénalité rétablie, publiée');
    const fB =(await E.lire('devoir_corrections/' + attB)).donnees;
    assert.deepStrictEqual([fB.finale.criteres.find((x) => x.critere_id === 'jx1').points_obtenus, fB.modifications.length, fB.source], [0, 1, 'enseignant']);
    // Validation : A 5 / 7, bonus 0 → 14,5 / 20.
    await cliquerEnDirect(prof, '#dc-valider');
    await attendreTexte(prof, '#dc-note-finale', /14,5 \/ 20/, 'note finale');
    assert.strictEqual((await E.lire('devoir_copies_prive/' + copieAlice)).donnees.correction.note_finale, 14.5);
    // Copie validée : « Copie suivante à corriger » (focus) ouvre une copie encore à relire.
    await prof.waitForSelector('#dc-prochaine', { timeout: ATTENTE });
    const resteAValider = await texte(prof, '#dc-prochaine + .dv-aide');
    assert.ok(/copies? pré-corrigées? encore à valider/.test(resteAValider), 'copies restantes annoncées : ' + resteAValider);
    await prof.waitForFunction(() => document.activeElement && document.activeElement.id === 'dc-prochaine', { timeout: ATTENTE });
    const prochaine = (await texte(prof, '#dc-prochaine')).replace(/^Copie suivante à corriger : /, '').replace(/ →$/, '');
    await cliquerEnDirect(prof, '#dc-prochaine');
    await attendreTexte(prof, '.dc-copie h3', /pré-corrigée, à relire/, 'copie suivante ouverte');
    assert.strictEqual((await texte(prof, '.dc-copie h3')).indexOf(prochaine), 0, 'copie annoncée : ' + prochaine);
    assert.strictEqual(await prof.$('#dc-prochaine'), null, 'copie à relire : pas encore de suivante');
  });

  await test('td : « Valider les copies sans point à voir » laisse de côté les copies où l\'IA doute', async () => {
    await cliquerTexte(prof, 'button', '← Liste des copies');
    await prof.waitForSelector('#dc-valider-sans-doute', { timeout: ATTENTE });
    assert.strictEqual(await texte(prof, '#dc-valider-sans-doute'), 'Valider les copies sans point à voir (1)');
    await cliquerEnDirect(prof, '#dc-valider-sans-doute');
    await attendreToast(prof, /^1 copie validée\.$/, 'validation groupée');
    assert.ok(dialogues.some((m) => /^Valider 1 copie sans point à voir \?/.test(m)), JSON.stringify(dialogues.slice(-2)));
    assert.strictEqual((await E.lire('devoir_copies_prive/' + bilal.copieId)).donnees.correction.statut, 'validee');
    assert.notStrictEqual((await E.lire('devoir_copies_prive/' + chloe.copieId)).donnees.correction.statut, 'validee', 'copie où l\'IA doute : à relire');
    await prof.waitForFunction(() => !document.querySelector('#dc-valider-sans-doute') || document.querySelector('#dc-valider-sans-doute').disabled, { timeout: ATTENTE });
    // Retour à la rubrique TD : la séance est listée, terminée.
    await cliquerTexte(prof, 'button', '← TD');
    await prof.waitForSelector('.dv-td-adm-seance[data-session="' + sessionId + '"]', { timeout: ATTENTE });
    assert.ok(/terminé/.test(await texte(prof, '.dv-td-adm-seance[data-session="' + sessionId + '"]')));
  });

  // Ouvre le tableau de la séance (TD fermé : « Voir les copies ») depuis la liste de la rubrique.
  const voirCopies = async () => {
    await cliquerTexte(prof, '.dv-subtab', 'TD');
    await prof.waitForSelector('.dv-td-adm-seance[data-session="' + sessionId + '"]', { timeout: ATTENTE });
    await cliquerTexte(prof, '.dv-td-adm-seance[data-session="' + sessionId + '"] button', 'Voir les copies');
    await prof.waitForSelector('.dv-td-adm-suivi[data-session="' + sessionId + '"] #dv-td-adm-publier', { timeout: ATTENTE });
  };
  await test('td : publication du retour ; l\'étudiante voit sa note, les commentaires, les erreurs relevées et le corrigé', async () => {
    const page = aliceTd.page;
    assert.strictEqual(await page.$('#dv-td-retour'), null, 'rien avant la publication');
    // 1. Tableau de la séance : deux copies validées, à publier.
    await voirCopies();
    await attendreLigneSuivi(prof, 'etu-01', /validée, à publier · 14,5 \/ 20/, 'Alice validée, à publier');
    await attendreTexte(prof, '#dv-td-adm-publier', /^Publier les copies validées \(2\)$/, 'deux copies à publier');
    await cliquerEnDirect(prof, '#dv-td-adm-publier');
    await attendreToast(prof, /^2 copies publiées\.$/, 'publication');
    assert.ok(dialogues.some((m) => /^Publier 2 copies \?/.test(m) && /note, les commentaires, les erreurs relevées et le corrigé/.test(m)), JSON.stringify(dialogues.slice(-2)));
    await attendreLigneSuivi(prof, 'etu-01', /publiée · 14,5 \/ 20/, 'Alice publiée');
    // Copie rendue et publiée : le nom peut être libéré (reprise depuis un autre poste) ;
    // celui de Bilal l'est déjà.
    assert.strictEqual(await texte(prof, '.dv-td-adm-suivi tr[data-etudiant="etu-01"] .dv-td-adm-liberer'), 'Libérer le nom');
    assert.ok(/nom libéré/.test((await ligneSuiviTd(prof, 'etu-02')).join(' ')), 'Bilal : nom libéré');
    await attendreTexte(prof, '#dv-td-adm-publier', /\(0\)$/, 'plus rien à publier');
    assert.ok((await E.lire('devoir_copies/' + chloe.copieId)).donnees.retour === undefined, 'copie non validée : non publiée');
    // 2. L'écran de fin de l'étudiante devient l'écran du retour, sans rien du barème.
    await attendreTexte(page, '#dv-td-retour-note', /^14,5 \/ 20$/, 'note du TD');
    assert.deepStrictEqual(await page.$$eval('.dv-td-retour-partie-titre', (l) => l.map((h) => h.textContent.replace(/\s+/g, ' ').trim())),
      ['Partie A — ' + base.parties[0].titre, 'Exercice 1 — ' + base.parties[1].titre + ' bonus']);
    assert.deepStrictEqual(await page.$$eval('.dv-td-retour-points', (l) => l.map((x) => x.textContent.trim())), ['5 / 7', '0 / 2']);
    assert.ok(/Correction simulée/.test(await texte(page, '.dv-td-retour-commentaire')), 'commentaire de la partie');
    const erreurs = await page.$$eval('.dv-td-retour-erreurs li', (l) => l.map((x) => x.textContent.trim()));
    assert.ok(erreurs.length >= 1 && erreurs.filter((x) => /^conversion d'unités/.test(x)).length === 1, 'erreur répétée listée une fois : ' + JSON.stringify(erreurs));
    const corps = (await page.content()).replace(/<head[\s\S]*<\/head>/, '');
    assert.ok(!/Attendu|3,60|barème|confiance|note pour l/i.test(corps), 'ni attendu, ni barème, ni note pour l\'enseignant');
    // 3. Le corrigé PDF : lien direct, lisible par ce poste.
    try {
      await page.waitForSelector('#dv-td-telecharger[href]', { timeout: ATTENTE });
    } catch (e) {
      throw new Error('lien du corrigé absent : ' + await texte(page, '#dv-td-corrige'));
    }
    assert.strictEqual(await texte(page, '#dv-td-telecharger'), 'Télécharger le corrigé');
    const pdfLu = await page.$eval('#dv-td-telecharger', async (a) => { const r = await fetch(a.href); return [r.status, (await r.arrayBuffer()).byteLength]; });
    assert.deepStrictEqual([pdfLu[0], pdfLu[1] > 100], [200, true], 'PDF du corrigé téléchargé : ' + JSON.stringify(pdfLu));
    await capture(page, 'td-retour');
    // 4. Modification après publication : badge côté enseignant, ancien retour gardé côté étudiant.
    const fA = (await E.lire('devoir_corrections/' + attA)).donnees;
    const criteres = fA.finale.criteres.map((k) => ({ critere_id: k.critere_id, points_obtenus: k.critere_id === 'c3' ? k.points_max : k.points_obtenus }));
    assert.ok((await E.appeler('saveCorrection', { attribution_id: attA, criteres }, ctx.profCompte.jeton)).ok);
    await voirCopies();
    await attendreLigneSuivi(prof, 'etu-01', /Modifiée depuis la publication/, 'badge de copie modifiée');
    assert.ok(/1 copie modifiée depuis la publication/.test(await texte(prof, '.dv-td-adm-suivi .dv-msg--avert')));
    await attendreTexte(prof, '#dv-td-adm-publier', /\(0\)$/, 'copie à revalider avant de republier');
    assert.strictEqual(await texte(page, '#dv-td-retour-note'), '14,5 / 20', 'l\'étudiante garde l\'ancien retour');
    assert.ok((await E.appeler('validateCorrection', { copie_id: copieAlice }, ctx.profCompte.jeton)).ok);
    await voirCopies();
    await attendreTexte(prof, '#dv-td-adm-publier', /^Publier les copies validées \(1\)$/, 'copie modifiée à republier');
    await cliquerEnDirect(prof, '#dv-td-adm-publier');
    await attendreToast(prof, /^1 copie publiée\.$/, 'republication');
    const note = (await E.lire('devoir_copies_prive/' + copieAlice)).donnees.correction.note_finale;
    assert.ok(note > 14.5, 'nouvelle note : ' + note);
    await attendreTexte(page, '#dv-td-retour-note', new RegExp('^' + String(note).replace('.', ',') + ' \\/ 20$'), 'nouvelle note visible');
    await attendreLigneSuivi(prof, 'etu-01', /publiée · /, 'badge retiré');
    // 5. Rien ne reste en mémoire, « Retour à la liste » ramène à sa liste de TD ;
    //    « Voir la correction » y rouvre le retour (TD fermé toujours listé).
    assert.strictEqual(await page.evaluate(() => localStorage.getItem('spark_devoir_eleve')), null, 'mémoire locale effacée à l\'écran du retour');
    await page.click('#dv-td-retour-liste');
    await page.waitForSelector('.dv-td-ligne[data-session="' + sessionId + '"] .dv-td-voir', { timeout: ATTENTE });
    assert.ok(/Corrigé/.test(await texte(page, '.dv-td-ligne[data-session="' + sessionId + '"]')));
    assert.strictEqual(await texte(page, '.dv-td-ligne[data-session="' + sessionId + '"] .dv-td-voir'), 'Voir la correction');
    await page.click('.dv-td-ligne[data-session="' + sessionId + '"] .dv-td-voir');
    await page.waitForSelector('#dv-td-retour-note', { timeout: ATTENTE });
    // Rafraîchir (l'étudiant suivant) : premier écran, le retour ne reste pas affiché.
    await page.reload({ waitUntil: 'networkidle2' });
    await page.waitForSelector('#de-entree-td', { timeout: ATTENTE });
    assert.strictEqual(await page.$('#dv-td-retour-note'), null, 'retour non réaffiché après rafraîchissement');
    await aliceTd.contexte.close();
  });

  // « Mes corrections » pendant un TD (spec 2026-12-15 §4) : la composition est masquée, jamais
  // reconstruite ; le minuteur continue ; aucune sortie de page n'est comptée.
  await test('td : « Mes corrections » pendant un TD affiche la correction publiée ; « Revenir à mon TD » retrouve la saisie intacte, le minuteur a continué', async () => {
    // Un autre TD pour la classe (une séance non archivée par TD) : Alice le compose sur un nouveau
    // poste, pendant qu'elle relit le retour publié du TD importé.
    for (const col of ['devoir_td', 'devoir_td_corriges']) {
      const d = (await E.lire(col + '/td-import')).donnees;
      await E.ecrire(col + '/td-import-c', Object.assign({}, d, col === 'devoir_td' ? { id: 'td-import-c', titre: 'TD suivant' } : { td_id: 'td-import-c' }));
    }
    const cs = await E.appeler('createSession', { type: 'td', td_id: 'td-import-c', classe_id: 'classe-demo', titre: 'TD suivant' }, ctx.profCompte.jeton);
    assert.ok(cs.ok, cs.message);
    const sid = cs.resultat.session_id;
    assert.ok((await E.appeler('updateSession', { session_id: sid, action: 'ouvrir' }, ctx.profCompte.jeton)).ok);
    const alice = await entrerTd(ctx.navigateur, ctx.classe.etudiants[0]);
    const page = alice.page;
    await page.click('.dv-td-ligne[data-session="' + sid + '"] .dv-td-commencer');
    await page.waitForSelector('#dv-td-commencer', { timeout: ATTENTE });
    await page.click('#dv-td-commencer');
    await page.waitForSelector('#dv-td-confirmer', { timeout: ATTENTE });
    await page.click('#dv-td-confirmer');
    await page.waitForSelector('.dv-td-enonce [data-bloc="c1"]', { timeout: ATTENTE });
    const copieC = (await copieDe(alice.id, sid))._id;
    const cC = await copieDe(alice.id, sid);
    // La copie publiée a été composée sur un autre poste : « Mes corrections » ne lit que les copies
    // tenues par ce poste (même uid, audit 2026-12-31). On simule « Libérer le nom » puis reprise
    // sur ce poste (startTdCopy rattache la copie) ; l'accès au corrigé PDF, lui, reste à l'autre poste.
    await E.majChamps('devoir_copies/' + copieAlice, { uid: cC.uid });
    const attBc = cC.attributions.find((a) => a.partie === 'ex1').id;
    // Saisie : un trou et une justification de la partie A, puis la partie B, où la case reste active.
    await page.$eval('.dv-td-enonce [data-bloc="c1"]', (t) => { t.__marque = 'c1'; t.focus(); });
    await page.keyboard.type('3,6');
    await page.$eval('.dv-td-enonce [data-bloc="j3"]', (t) => { t.__marque = 'j3'; t.focus(); });
    await page.keyboard.type('Lu dans les propriétés.');
    await page.click('.dv-td-partie[data-att="' + attBc + '"]');
    await page.$eval('.dv-td-enonce [data-bloc="c4"]', (t) => { t.__marque = 'c4'; t.focus(); });
    await page.keyboard.type('63');
    const secondes = (t) => t.split(':').map(Number).reduce((s, x) => s * 60 + x, 0);
    const minuteurAvant = secondes(await texte(page, '#de-minuteur'));
    assert.strictEqual(await texte(page, '#dv-td-mes-corrections'), 'Mes corrections');

    // 1. « Mes corrections » : la copie est masquée, le minuteur reste à l'écran.
    await page.click('#dv-td-mes-corrections');
    await page.waitForSelector('#dv-td-corrections:not([hidden]) .dv-td-mescorr-item', { timeout: ATTENTE });
    assert.deepStrictEqual(await page.evaluate(() => [
      document.getElementById('dv-td-composition').hidden,
      document.body.classList.contains('dv-td-corrections-ouvert'),
      document.getElementById('dv-td-mes-corrections').textContent,
      document.getElementById('dv-td-mes-corrections').getAttribute('aria-expanded'),
      !!document.getElementById('de-minuteur').offsetParent,
      !!document.getElementById('de-rendre').offsetParent
    ]), [true, true, 'Revenir à mon TD', 'true', true, false], 'copie masquée, minuteur visible, « Rendre » masqué');
    const retourPublie = (await E.lire('devoir_copies/' + copieAlice)).donnees.retour;
    const noteAttendue = await page.evaluate((n) => DevoirOutils.fr(n) + ' / 20', retourPublie.note);
    const items = await page.$$eval('.dv-td-mescorr-item', (l) => l.map((b) => [b.getAttribute('data-copie'),
      b.querySelector('.dv-td-mescorr-item-titre').textContent.trim(), b.querySelector('.dv-td-mescorr-note').textContent.trim(),
      /^Publiée le \d{1,2} \S+ \d{4}$/.test(b.querySelector('.dv-td-mescorr-date').textContent.trim())]));
    assert.deepStrictEqual(items, [[copieAlice, 'TD importé', noteAttendue, true]], 'seule la correction publiée d\'Alice (pas le TD en cours)');

    // 2. Détail : même rendu que l'écran du retour, rien du barème ; corrigé PDF : autre poste.
    await page.click('.dv-td-mescorr-item[data-copie="' + copieAlice + '"]');
    await page.waitForSelector('#dv-td-mescorr-detail', { timeout: ATTENTE });
    assert.strictEqual(await texte(page, '#dv-td-mescorr-note'), noteAttendue);
    assert.deepStrictEqual(await page.$$eval('#dv-td-mescorr-detail .dv-td-retour-partie-titre', (l) => l.map((h) => h.textContent.replace(/\s+/g, ' ').trim())),
      ['Partie A — ' + base.parties[0].titre, 'Exercice 1 — ' + base.parties[1].titre + ' bonus']);
    assert.deepStrictEqual(await page.$$eval('#dv-td-mescorr-detail .dv-td-retour-points', (l) => l.map((x) => x.textContent.trim())),
      await page.evaluate((ps) => ps.map((p) => DevoirOutils.fr(p.points) + ' / ' + DevoirOutils.fr(p.max)), retourPublie.parties));
    assert.ok(await page.$('#dv-td-mescorr-corrige-ailleurs'), 'nouveau poste : le corrigé PDF se lit là où le TD a été composé');
    const textePanneau = await texte(page, '#dv-td-corrections');
    assert.ok(!/Attendu|3,60|barème|confiance/i.test(textePanneau), 'ni attendu ni barème : ' + textePanneau.slice(0, 200));
    await capture(page, 'td-mes-corrections');
    // Le minuteur a continué pendant la lecture.
    await E.attendre(2200);
    const minuteurPendant = secondes(await texte(page, '#de-minuteur'));
    assert.ok(minuteurPendant <= minuteurAvant - 2, 'minuteur : ' + minuteurAvant + ' s → ' + minuteurPendant + ' s');
    // Aucune sortie de page ni collage journalisé pour la copie du TD en cours.
    const ev = (await E.chercher('devoir_evenements', 'copie_id', copieC)).docs.map((e) => e.type);
    assert.ok(!ev.some((t) => /focus|paste|drop/.test(t)), 'rien de signalé : ' + ev.join());

    // 3. « Revenir à mon TD » : même partie, mêmes champs (jamais reconstruits), saisie intacte.
    await page.click('#dv-td-revenir');
    await page.waitForFunction(() => document.getElementById('dv-td-corrections').hidden && !document.getElementById('dv-td-composition').hidden, { timeout: ATTENTE });
    assert.deepStrictEqual(await page.evaluate((attB) => [
      document.body.classList.contains('dv-td-corrections-ouvert'),
      document.getElementById('dv-td-mes-corrections').textContent,
      !document.querySelector('.dv-td-enonce[data-att="' + attB + '"]').hidden,
      DevoirEleve._courant === attB,
      !!document.getElementById('de-rendre').offsetParent
    ], attBc), [false, 'Mes corrections', true, true, true], 'partie B toujours affichée');
    assert.deepStrictEqual(await page.$eval('.dv-td-enonce', () => ['c1', 'j3', 'c4'].map((b) => {
      const t = document.querySelector('.dv-td-enonce [data-bloc="' + b + '"]');
      const pile = t.closest('.de-eq-pile');
      return [t.__marque, pile ? window.DevoirEditeurEquation.valeur(pile) : t.value];
    })), [['c1', '3,6'], ['j3', 'Lu dans les propriétés.'], ['c4', '63']], 'mêmes éléments, mêmes valeurs');
    assert.ok(secondes(await texte(page, '#de-minuteur')) <= minuteurPendant, 'le minuteur poursuit');
    // La saisie part au serveur comme d'habitude.
    await attendreEnregistre(page);
    const lu = await copieDe(alice.id, sid);
    const attAc = lu.attributions.find((a) => a.partie === 'A').id;
    assert.deepStrictEqual([lu.reponses[attAc].blocs.c1, lu.reponses[attBc].blocs.c4], ['3,6', '63']);

    // 4. Rouvert puis refermé par le bouton de l'en-tête ; Alice rend, la séance est fermée.
    await page.click('#dv-td-mes-corrections');
    await page.waitForSelector('#dv-td-corrections:not([hidden]) .dv-td-mescorr-item', { timeout: ATTENTE });
    await page.click('#dv-td-mes-corrections');
    await page.waitForFunction(() => document.getElementById('dv-td-corrections').hidden, { timeout: ATTENTE });
    await page.click('#de-rendre');
    await page.waitForSelector('#de-confirmer-rendu', { timeout: ATTENTE });
    await page.click('#de-confirmer-rendu');
    await attendreTexte(page, '#dv-td-fin', /TD rendu\./, 'TD rendu');
    assert.strictEqual(await page.evaluate(() => document.body.classList.contains('dv-td-corrections-ouvert')), false);
    assert.ok((await E.appeler('updateSession', { session_id: sid, action: 'fermer' }, ctx.profCompte.jeton)).ok);
    await alice.contexte.close();
  });

  await test('td : sans IA, une seule note saisie ne rend pas la copie validable « sans point à voir » ; « Valider toutes les copies » la valide sans toucher aux copies en cours', async () => {
    // Une classe n'a qu'une séance non archivée par TD : ce test travaille sur une copie du TD importé.
    for (const col of ['devoir_td', 'devoir_td_corriges']) {
      const d = (await E.lire(col + '/td-import')).donnees;
      await E.ecrire(col + '/td-import-b', Object.assign({}, d, col === 'devoir_td' ? { id: 'td-import-b' } : { td_id: 'td-import-b' }));
    }
    const c = await E.appeler('createSession', { type: 'td', td_id: 'td-import-b', classe_id: 'classe-demo', titre: 'TD sans IA' }, ctx.profCompte.jeton);
    assert.ok(c.ok, c.message);
    const sid = c.resultat.session_id;
    assert.ok((await E.appeler('updateSession', { session_id: sid, action: 'ouvrir' }, ctx.profCompte.jeton)).ok);
    const dimitri = await composerTdApi(sid, 'etu-04', [{ c1: '3,6', c2: 'nord', j3: 'Vue en élévation.', c3: 'Je masque la catégorie.' }, { c4: '63,47', jx1: 'Nomenclature.' }]);
    assert.strictEqual((await E.appeler('submitCopy', { copie_id: dimitri.copieId }, dimitri.jeton)).resultat.statut, 'rendue');
    assert.ok((await E.appeler('updateSession', { session_id: sid, action: 'fermer' }, ctx.profCompte.jeton)).ok);
    await cliquerTexte(prof, '.dv-subtab', 'TD');
    await prof.waitForSelector('.dv-td-adm-seance[data-session="' + sid + '"]', { timeout: ATTENTE });
    await cliquerTexte(prof, '.dv-td-adm-seance[data-session="' + sid + '"] button', 'Corriger');
    await cliquerEnDirect(prof, '#dc-a-la-main');
    await prof.waitForFunction(() => Array.from(document.querySelectorAll('.ds-table tbody tr')).some((r) => /pré-corrigée, à relire/.test(r.cells[2].textContent)), { timeout: ATTENTE });
    assert.strictEqual(await texte(prof, '#dc-valider-sans-doute'), 'Valider les copies sans point à voir (0)');
    const copie = (await E.lire('devoir_copies/' + dimitri.copieId)).donnees;
    const attA = copie.attributions.find((a) => a.partie === 'A').id;
    const attB = copie.attributions.find((a) => a.partie === 'ex1').id;
    const carteA = '.dc-exercice[data-att="' + attA + '"]';
    const carteB = '.dc-exercice[data-att="' + attB + '"]';
    const badge = (carte, id) => prof.$eval(carte + ' .dv-td-corr-rep[data-critere="' + id + '"] .dv-td-corr-badge', (b) => b.textContent.trim());
    await cliquerEnDirect(prof, '.ds-table tr[data-copie="' + dimitri.copieId + '"] button');
    await prof.waitForSelector(carteA + ' .dv-td-corr-enonce', { timeout: ATTENTE });
    assert.deepStrictEqual([await badge(carteA, 'c1'), await badge(carteA, 'j3'), await badge(carteA, 'k1'), await badge(carteA, 'c3')], ['auto juste', 'à voir', 'à voir', 'à voir']);
    // Une seule note saisie (justification de A) : les autres réponses de A restent « à voir ».
    await prof.$eval(carteA + ' .dc-points[data-critere="j3"]', (i) => { i.value = '1'; i.dispatchEvent(new Event('input', { bubbles: true })); });
    await prof.click(carteA + ' .dc-enregistrer');
    await attendreToast(prof, /^Modifications enregistrées/, 'note enregistrée');
    await prof.waitForFunction((sel) => { const b = document.querySelector(sel + ' .dv-td-corr-rep[data-critere="j3"] .dv-td-corr-badge'); return b && b.textContent.trim() === 'noté par vous'; }, { timeout: ATTENTE }, carteA);
    assert.deepStrictEqual([await badge(carteA, 'c1'), await badge(carteA, 'k1'), await badge(carteA, 'c3')], ['auto juste', 'à voir', 'à voir'], 'les autres réponses restent à voir');
    // L'IA reprend ce qui reste : la partie modifiée n'est pas touchée.
    assert.ok(/1 partie sans proposition/.test(await texte(prof, '#dc-relancer-reste + .dv-aide')));
    await cliquerEnDirect(prof, '#dc-relancer-reste');
    await attendreToast(prof, /^1 partie pré-corrigée\.$/, 'relance de l\'IA');
    await prof.waitForFunction((sel) => { const b = document.querySelector(sel + ' .dv-td-corr-rep[data-critere="jx1"] .dv-td-corr-badge'); return b && b.textContent.trim() === 'proposé'; }, { timeout: ATTENTE }, carteB);
    assert.deepStrictEqual([await badge(carteA, 'j3'), await badge(carteA, 'k1')], ['noté par vous', 'à voir'], 'partie A intacte');
    assert.strictEqual(await prof.$('#dc-relancer-reste'), null, 'plus rien à relancer');
    const fA = (await E.lire('devoir_corrections/' + attA)).donnees;
    assert.deepStrictEqual([fA.ia, fA.modifications.length], [null, 1], 'partie modifiée non renvoyée à l\'IA');
    await cliquerTexte(prof, 'button', '← Liste des copies');
    await attendreTexte(prof, '#dc-valider-sans-doute', /\(0\)$/, 'copie avec des réponses à voir : non comptée');
    assert.strictEqual(await texte(prof, '#dc-valider-tout'), 'Valider toutes les copies (1)', '« Valider toutes les copies » compte aussi les copies à voir');
    // Une partie retirée de la note ne retient plus la copie.
    await cliquerEnDirect(prof, '.ds-table tr[data-copie="' + dimitri.copieId + '"] button');
    await prof.waitForSelector(carteA + ' .dc-compte', { timeout: ATTENTE });
    // La barre Valider / Suivante reste collée en bas de l'écran, et la page défile en douceur :
    // la case est amenée au milieu, sans animation, avant le clic.
    await prof.$eval(carteA + ' .dc-compte', (i) => i.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await prof.click(carteA + ' .dc-compte');
    await prof.click(carteA + ' .dc-enregistrer');
    await attendreToast(prof, /^Modifications enregistrées/, 'partie retirée de la note');
    await cliquerTexte(prof, 'button', '← Liste des copies');
    await attendreTexte(prof, '#dc-valider-sans-doute', /\(1\)$/, 'partie non comptée ignorée');
    // « Valider toutes les copies » : valide d'un coup, sans toucher à une copie encore en
    // composition dans la même séance (ni validée ni perdue).
    assert.ok((await E.appeler('updateSession', { session_id: sid, action: 'rouvrir' }, ctx.profCompte.jeton)).ok);
    const emma = await composerTdApi(sid, 'etu-05', [{ c1: '3,6' }, null]);
    const avant = (await E.chercher('devoir_copies', 'session_id', sid)).docs.length;
    await prof.waitForFunction((id) => !!document.querySelector('.ds-table tr[data-copie="' + id + '"]'), { timeout: ATTENTE }, emma.copieId);
    await attendreTexte(prof, '#dc-valider-tout', /^Valider toutes les copies \(1\)$/, 'copie en cours non comptée');
    await cliquerEnDirect(prof, '#dc-valider-tout');
    await attendreToast(prof, /^1 copie validée\.$/, 'validation de toutes les copies');
    const message = dialogues.filter((m) => /^Valider 1 copie \?/.test(m)).pop() || '';
    assert.ok(/Aucune copie n'est supprimée/.test(message) && /Non touchées : 1 encore en cours de composition\./.test(message), message);
    assert.strictEqual((await E.lire('devoir_copies_prive/' + dimitri.copieId)).donnees.correction.statut, 'validee');
    const copieEmma = (await E.lire('devoir_copies/' + emma.copieId)).donnees;
    assert.ok(copieEmma && copieEmma.statut !== 'rendue' && copieEmma.statut !== 'rendue_auto', 'copie en cours intacte : ' + (copieEmma && copieEmma.statut));
    assert.strictEqual((await E.chercher('devoir_copies', 'session_id', sid)).docs.length, avant, 'aucune copie perdue');
    assert.strictEqual(avant, 2, 'Dimitri et Emma');
    await attendreTexte(prof, '#dc-valider-tout', /\(0\)$/, 'plus rien à valider');
    // Copie validée sans suivante à corriger : message, retour à la liste.
    await cliquerEnDirect(prof, '.ds-table tr[data-copie="' + dimitri.copieId + '"] button');
    await attendreTexte(prof, '#dc-plus-rien', /^Toutes les copies pré-corrigées sont validées\./, 'plus de copie à corriger');
    fs.rmSync(dossier, { recursive: true, force: true });
    if (prof !== ctx.prof) await prof.close();
  });
}

// Après un échec, décrit l'état des pages ouvertes : un test instable laisse ainsi une trace
// exploitable (adresse, texte affiché) au lieu d'un simple délai dépassé.
async function diagnostic(ctx) {
  try {
    for (const page of await ctx.navigateur.pages()) {
      const corps = await page.evaluate(() => document.body ? document.body.innerText.replace(/\s+/g, ' ').slice(0, 300) : '').catch(() => '(page inaccessible)');
      if (!/^Copie rendue/.test(corps) && page.url() !== 'about:blank') console.error('        [page] ' + page.url() + ' — ' + corps);
    }
  } catch (e) { /* le diagnostic ne doit pas masquer l'échec d'origine */ }
}

// Règles anti-triche par devoir, dans le navigateur : modèle à la création, ligne lue par
// l'étudiant, énoncé protégé, sortie tolérée, règles changées en direct, « Dupliquer ».
async function suiteRegles(test, ctx) {
  console.log('Règles par devoir — modèle « Cours ouvert », changement en direct, duplication');
  if (!ctx.prof) ctx.prof = await ouvrirPanneauDevoirs(ctx.navigateur);
  const prof = ctx.prof;
  let code, sessionId, etu;
  await test('création avec le modèle « Cours ouvert » : règles enregistrées sur la session', async () => {
    await cliquerTexte(prof, '.dv-subtab', 'Évaluations');
    await cliquerTexte(prof, '#dv-sessions button', '+ Nouveau devoir');
    await prof.waitForSelector('#dsr-regles', { timeout: ATTENTE });
    await prof.select('#ds-chapitre', '01');
    await cliquerTexte(prof, '.ds-modele', 'Cours ouvert');
    await prof.waitForFunction(() => document.getElementById('dsr-sorties-notees').checked && document.querySelector('.ds-modele.active').textContent === 'Cours ouvert', { timeout: ATTENTE });
    assert.ok(!(await prof.$('#dsr-quota')), 'délai et remplacements masqués hors sorties interdites');
    assert.ok(/consulter votre cours/.test(await texte(prof, '#dsr-regles .ds-regles-eleve')));
    await capture(prof, 'regles-creation-cours-ouvert');
    await prof.$eval('#ds-titre', (el) => { el.value = ''; });
    await prof.type('#ds-titre', 'Devoir cours ouvert');
    await prof.click('#ds-auto');
    await prof.click('#ds-creer');
    await prof.waitForSelector('#ds-code', { timeout: ATTENTE });
    code = await texte(prof, '#ds-code');
    sessionId = (await E.lister('devoir_sessions')).docs.find((s) => s.titre === 'Devoir cours ouvert')._id;
    const s = (await E.lire('devoir_sessions/' + sessionId)).donnees;
    assert.deepStrictEqual([s.regles.sorties, s.regles.collage, s.regles.copie_enonce], ['notees', 'bloque', 'bloquee']);
    await lancerEpreuve(prof);
  });
  await test('l\'étudiant lit les règles et ne peut pas copier l\'énoncé', async () => {
    etu = await entrer(ctx.navigateur, code, ctx.classe.etudiants[2]);
    assert.ok(/consulter votre cours/.test(await texte(etu.page, '#de-regles')));
    assert.ok(!/\bIA\b/.test(await texte(etu.page, '#de-regles')));
    const bloque = await etu.page.evaluate(() => {
      const ev = new ClipboardEvent('copy', { bubbles: true, cancelable: true });
      document.querySelector('.de-enonce .de-enonce-texte').dispatchEvent(ev);
      return ev.defaultPrevented && document.getElementById('devoir').classList.contains('de-enonce-protege');
    });
    assert.ok(bloque, 'copie de l\'énoncé refusée');
    await attendreTexte(etu.page, '#de-bandeau', /énoncé ne peut pas être copié/, 'bandeau énoncé');
  });
  await test('sortie tolérée : ni remplacement ni message, mais visible au tableau de bord', async () => {
    const titre = await texte(etu.page, '.de-enonce .de-h2');
    await quitterPage(etu, 2600);
    const c = await attendreCopie(etu.id, sessionId, (x) => x.absence_depuis === null, 'retour constaté');
    for (let i = 0; i < 40 && !(await E.chercher('devoir_evenements', 'copie_id', c._id)).docs.some((e) => e.effet === 'tolere'); i++) await E.attendre(250);
    assert.ok((await E.chercher('devoir_evenements', 'copie_id', c._id)).docs.some((e) => e.effet === 'tolere'), 'sortie tolérée journalisée');
    assert.strictEqual((await copieDe(etu.id, sessionId)).changements_utilises, 0);
    assert.strictEqual(await texte(etu.page, '.de-enonce .de-h2'), titre);
    assert.strictEqual(await etu.page.$('.de-message'), null);
    await prof.waitForFunction((n) => {
      const tr = Array.from(document.querySelectorAll('.ds-table tbody tr')).find((r) => r.cells[0].textContent.trim() === n);
      return tr && /1 sortie tolérée/.test(tr.cells[5].textContent);
    }, { timeout: ATTENTE }, etu.nom);
  });
  await test('modèle « Entraînement » au tableau de bord : appliqué en direct, collage permis', async () => {
    await cliquerEnDirect(prof, '#dsd-regles .ds-modele:nth-child(3)');
    await attendreTexte(etu.page, '#de-regles', /quitter cette page/, 'règles mises à jour chez l\'étudiant');
    // Décision du 2026-12-15 : l'énoncé reste protégé contre la copie, quel que soit le modèle.
    assert.ok(await etu.page.evaluate(() => document.getElementById('devoir').classList.contains('de-enonce-protege')), 'énoncé toujours protégé');
    // Cadre de réponse : l'éditeur insère lui-même le texte collé (sans mise en forme) ;
    // champ de texte simple : le navigateur le fait, si rien n'empêche l'événement.
    const colle = await etu.page.evaluate(() => {
      const t = document.querySelector('.de-champ');
      t.focus();
      const dt = new DataTransfer();
      dt.setData('text/plain', 'collé');
      const ev = new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true });
      t.dispatchEvent(ev);
      const pile = t.closest('.de-eq-pile');
      return pile ? window.DevoirEditeurEquation.valeur(pile) : (ev.defaultPrevented ? '' : 'collé');
    });
    assert.ok(/collé/.test(colle), 'collage laissé passer : ' + JSON.stringify(colle));
    assert.strictEqual((await copieDe(etu.id, sessionId)).regles.sorties, 'libres');
    await capture(prof, 'regles-tableau-de-bord');
  });
  await test('« Dupliquer » préremplit titre, exercices et règles', async () => {
    await cliquerTexte(prof, '#dv-sessions button', '← Évaluations');
    await prof.waitForFunction(() => Array.from(document.querySelectorAll('.dv-carte')).some((c) => /Devoir cours ouvert/.test(c.textContent)), { timeout: ATTENTE });
    await prof.evaluate(() => {
      const carte = Array.from(document.querySelectorAll('.dv-carte')).find((c) => /Devoir cours ouvert/.test(c.textContent));
      Array.from(carte.querySelectorAll('button')).find((b) => b.textContent === 'Dupliquer').click();
    });
    await prof.waitForSelector('#dsr-regles', { timeout: ATTENTE });
    assert.strictEqual(await prof.$eval('#ds-titre', (el) => el.value), 'Devoir cours ouvert');
    assert.strictEqual(await texte(prof, '.ds-modele.active'), 'Entraînement');
    assert.ok(/<strong>\d+ exercice/.test(await prof.$eval('#ds-resume', (el) => el.innerHTML)));
    assert.ok(!/<strong>0 exercice/.test(await prof.$eval('#ds-resume', (el) => el.innerHTML)), 'exercices repris');
    await cliquerTexte(prof, '#dv-sessions button', 'Annuler');
    await E.appeler('updateSession', { session_id: sessionId, action: 'fermer' }, ctx.profCompte.jeton);
    await etu.contexte.close();
  });
}

// ── Pré-correction automatique et relecture sur téléphone (2026-12-08) ──────────────────
async function suiteAuto(test, ctx) {
  console.log('Pré-correction automatique — toute la classe a rendu ; relecture sur téléphone');
  if (!ctx.prof) ctx.prof = await ouvrirPanneauDevoirs(ctx.navigateur);
  const prof = ctx.prof;
  // Chaîne vide si la page tient dans la largeur ; sinon les éléments qui dépassent.
  const debordement = () => prof.evaluate(() => {
    if (document.documentElement.scrollWidth <= window.innerWidth + 1) return '';
    const rogne = (el) => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { if (getComputedStyle(p).overflowX !== 'visible') return true; } return false; };
    return Array.from(document.querySelectorAll('body *')).filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1 && el.offsetParent !== null && !rogne(el))
      .slice(0, 12).map((el) => el.tagName.toLowerCase() + '.' + String(el.className).split(' ').join('.') + '(' + Math.round(el.getBoundingClientRect().right) + ')').join(' ');
  });
  let sessionId;
  await test('auto : la case est cochée par défaut ; la dernière copie rendue lance la pré-correction sans aucun clic', async () => {
    await cliquerTexte(prof, '.dv-subtab', 'Évaluations');
    const code = await creerEtOuvrirSession(prof, 'Devoir automatique', true, { auto: true, classe: ctx.classe.nom });
    sessionId = (await E.lister('devoir_sessions')).docs.find((s) => s.titre === 'Devoir automatique')._id;
    assert.strictEqual((await E.lire('devoir_sessions/' + sessionId)).donnees.pre_correction_auto, true);
    const avant = ctx.fausseIa.journal.length;
    const alice = await entrer(ctx.navigateur, code, ctx.classe.etudiants[0]);
    const bilal = await entrer(ctx.navigateur, code, ctx.classe.etudiants[1]);
    await composer(alice.page, { methode: 'P = U x I' });
    await rendre(alice.page);
    await E.attendre(2500);
    assert.strictEqual(ctx.fausseIa.journal.length, avant, 'rien ne part tant qu\'un étudiant compose');
    await composer(bilal.page, { methode: 'Formule seule' });
    await rendre(bilal.page);
    await alice.contexte.close();
    await bilal.contexte.close();
    // L'enseignant n'a rien ouvert : le serveur a travaillé seul.
    for (let i = 0; i < 100 && (await E.chercher('devoir_corrections', 'session_id', sessionId)).docs.length < 6; i++) await E.attendre(300);
    assert.strictEqual((await E.chercher('devoir_corrections', 'session_id', sessionId)).docs.length, 6);
    assert.strictEqual(ctx.fausseIa.journal.length, avant + 2, 'un appel par exercice rempli');
  });
  await test('auto : la liste montre la note estimée, sans colonne « À regarder », et rien à lancer', async () => {
    await cliquerTexte(prof, '#dv-sessions button', '← Évaluations');
    await prof.waitForSelector('#dv-sessions .dv-carte', { timeout: ATTENTE });
    await prof.evaluate(() => {
      const carte = Array.from(document.querySelectorAll('#dv-sessions .dv-carte')).find((c) => c.querySelector('.dv-carte-titre').textContent.indexOf('Devoir automatique') === 0);
      Array.from(carte.querySelectorAll('button')).find((b) => b.textContent.trim() === 'Corriger').click();
    });
    await prof.waitForFunction(() => Array.from(document.querySelectorAll('.dc-table tbody tr')).filter((r) => /pré-corrigée, à relire/.test(r.cells[2].textContent)).length === 2, { timeout: ATTENTE });
    const entetes = await prof.$$eval('.dc-table thead th', (l) => l.map((x) => x.textContent.trim()));
    assert.deepStrictEqual(entetes, ['Étudiant', 'Copie', 'Correction', 'Note estimée', 'Note finale', '']);
    const lignes = await prof.$$eval('.dc-table tbody tr', (l) => l.map((r) => Array.from(r.cells).map((c) => c.textContent.trim())));
    const alice = lignes.find((r) => r[0] === ctx.classe.etudiants[0].nom);
    assert.strictEqual(alice[3], '≈ 2,5 / 20', 'barème papier : formule seule, 2 points sur 15 → 2,67, arrondi au demi-point');
    assert.strictEqual(alice[4], '—', 'pas de note finale avant validation');
    assert.ok(await prof.$eval('#dc-lancer', (b) => b.disabled), 'plus rien à lancer');
    const html = await prof.$eval('#dv-sessions', (el) => el.textContent);
    assert.ok(!/À regarder/.test(html) && !/\bIA\b/.test(html), 'ni « À regarder » ni « IA » à l\'écran');
    assert.ok(/part seule dès que toute la classe a rendu/.test(html));
    await capture(prof, 'auto-liste-copies');
  });
  await test('téléphone (402 px) : liste en cartes, sans défilement horizontal', async () => {
    await prof.setViewport({ width: 402, height: 874, deviceScaleFactor: 3 });
    await E.attendre(300);
    await capture(prof, 'auto-telephone-liste-brut');
    assert.strictEqual(await debordement(), '', 'la liste déborde en largeur');
    assert.strictEqual(await prof.$eval('.dc-table thead', (el) => getComputedStyle(el).display), 'none');
    assert.strictEqual(await prof.$eval('.dc-table tbody tr', (el) => getComputedStyle(el).display), 'grid');
    await capture(prof, 'auto-telephone-liste');
  });
  // Écran étroit à la souris (fenêtre réduite, pas un téléphone) : la page ordinateur, au sélecteur.
  // La page au pouce d'un vrai téléphone (écran tactile) est testée par suiteMobile.
  await test('écran étroit à la souris (402 px) : page ordinateur au sélecteur, corrigé replié, validation depuis la barre fixe', async () => {
    const aliceId = (await E.chercher('devoir_copies', 'session_id', sessionId)).docs.find((c) => c.etudiant_id === ctx.classe.etudiants[0].id)._id;
    assert.strictEqual(await prof.evaluate(() => DevoirCorrectionMobile.estTelephone()), false, 'pointeur fin : pas la page téléphone');
    await cliquerEnDirect(prof, '.dc-table tr[data-copie="' + aliceId + '"] button');
    await prof.waitForSelector('.dc-barre-mobile .dc-barre-valider', { timeout: ATTENTE });
    assert.strictEqual(await prof.$$eval('.dcm-page', (l) => l.length), 0);
    await capture(prof, 'auto-telephone-copie-brut');
    assert.strictEqual(await debordement(), '', 'la copie déborde en largeur');
    assert.strictEqual(await prof.$eval('.dc-barre-mobile', (el) => getComputedStyle(el).position), 'fixed');
    assert.ok(await prof.$$eval('.dc-corrige', (l) => l.every((d) => !d.open)), 'corrigé replié sur écran étroit');
    assert.strictEqual(await prof.$$eval('.dc-copie .dc-pas, .dc-copie .dc-points', (l) => l.length), 0, 'plus de − / + ni de points à saisir');
    assert.ok(await prof.$$eval('.dc-choix-option span', (l) => l.length > 0 && l.every((x) => x.getBoundingClientRect().height >= 44)), 'choix de 44 px au moins');
    const carte = await prof.$eval('.dc-exercice', (el) => el.getAttribute('data-att'));
    const total = async () => texte(prof, '#dc-total-' + carte);
    const avant = parseFloat((await total()).replace(',', '.'));
    await cliquerCentre(prof, '.dc-exercice[data-att="' + carte + '"] .dc-critere[data-critere="methode"] .dc-choix-option--ko');
    assert.strictEqual(parseFloat((await total()).replace(',', '.')), avant - 2, 'formule passée à Non : 2 points de moins');
    await capture(prof, 'auto-telephone-copie');
    await prof.$eval('.dc-barre-valider', (b) => b.click());
    await attendreTexte(prof, '.dc-barre-etat', /^Validée : /, 'copie validée depuis la barre');
    const p = (await E.lire('devoir_copies_prive/' + aliceId)).donnees;
    assert.strictEqual(p.correction.statut, 'validee');
    assert.strictEqual(typeof p.correction.note_estimee, 'number', 'la note estimée reste à côté de la note finale');
    await prof.setViewport({ width: 1400, height: 900 });
    await prof.evaluate(() => DevoirCorrection._relire(null));
    await prof.waitForSelector('.dc-table', { timeout: ATTENTE });
    await cliquerTexte(prof, '#dv-sessions button', '← Évaluations');
    await E.appeler('updateSession', { session_id: sessionId, action: 'fermer' }, ctx.profCompte.jeton);
  });
}


// ── Correction au pouce sur téléphone (2026-12-19) ───────────────────────────
// iPhone (390 × 844, tactile) : la page téléphone s'ouvre à la place de la relecture ordinateur ;
// chaque toucher est gardé sur le téléphone et part dès que le réseau le permet (coupure simulée).
const TELEPHONE = { width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true };

// DEVOIR_CAPTURES_TELEPHONE=<dossier> : captures clair, sombre et récap de la page téléphone.
async function captureTelephone(page, nom) {
  if (!process.env.DEVOIR_CAPTURES_TELEPHONE) return;
  await page.screenshot({ path: require('path').join(process.env.DEVOIR_CAPTURES_TELEPHONE, nom + '.png') });
}

// Bandeau du site : logo, liens et boutons côte à côte, sans chevauchement (2026-12-19 : à 390 px,
// connecté, « Spark » recouvrait « Pré-bac »). Chaîne vide si tout tient ; sinon les positions.
function chevauchementBandeau(page) {
  return page.evaluate(() => {
    const visibles = (sel) => Array.from(document.querySelectorAll(sel)).filter((x) => x.getBoundingClientRect().width > 0 && getComputedStyle(x).display !== 'none');
    const logo = Math.max.apply(null, visibles('#logo-link > *').map((x) => x.getBoundingClientRect().right));
    const liens = visibles('#site-header .nav-link').map((x) => x.getBoundingClientRect());
    const actions = document.querySelector('#site-header .header-actions').getBoundingClientRect();
    if (!liens.length) return '';
    const ok = liens[0].left >= logo - 0.5 && liens[liens.length - 1].right <= actions.left + 0.5;
    return ok ? '' : JSON.stringify({ logo, liens: liens.map((b) => [Math.round(b.left), Math.round(b.right)]), actions: Math.round(actions.left) });
  });
}

// Chaîne vide si la page tient dans la largeur ; sinon les éléments qui dépassent.
function debordementPage(page) {
  return page.evaluate(() => {
    if (document.documentElement.scrollWidth <= window.innerWidth + 1) return '';
    const rogne = (el) => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { if (getComputedStyle(p).overflowX !== 'visible') return true; } return false; };
    return Array.from(document.querySelectorAll('body *')).filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1 && el.offsetParent !== null && !rogne(el))
      .slice(0, 12).map((el) => el.tagName.toLowerCase() + '.' + String(el.className).split(' ').join('.') + '(' + Math.round(el.getBoundingClientRect().right) + ')').join(' ');
  });
}

// Panneau enseignant (session déjà ouverte dans ce navigateur) → correction d'un devoir.
async function ouvrirCorrection(page, titre) {
  await page.waitForFunction(() => typeof AuthGuard !== 'undefined' && AuthGuard.isAdmin(), { timeout: ATTENTE });
  await page.evaluate(() => { const b = document.getElementById('consent-banner'); if (b) b.remove(); });
  await page.waitForSelector('[data-tab="devoirs"]', { timeout: ATTENTE });
  await page.evaluate(() => document.querySelector('[data-tab="devoirs"]').click());
  await cliquerTexte(page, '.dv-subtab', 'Évaluations');
  await page.waitForFunction((t) => Array.from(document.querySelectorAll('#dv-sessions .dv-carte')).some((c) => c.querySelector('.dv-carte-titre').textContent.indexOf(t) === 0), { timeout: ATTENTE }, titre);
  await page.evaluate((t) => {
    const carte = Array.from(document.querySelectorAll('#dv-sessions .dv-carte')).find((c) => c.querySelector('.dv-carte-titre').textContent.indexOf(t) === 0);
    Array.from(carte.querySelectorAll('button')).find((b) => b.textContent.trim() === 'Corriger').click();
  }, titre);
  await page.waitForSelector('.dc-table', { timeout: ATTENTE });
}

// Toucher du doigt : l'élément est d'abord amené au milieu de l'écran (hors de la barre fixe).
async function toucher(page, selecteur) {
  // Bouton désactivé un instant après un changement d'écran (garde contre le double toucher).
  await page.waitForSelector(selecteur + ':not([disabled])', { timeout: ATTENTE });
  await page.$eval(selecteur, (el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.tap(selecteur);
}

// Repli (« Sûrs », « Pourquoi ») ouvert d'un toucher sur son titre.
async function deplier(page, selecteur) {
  await toucher(page, selecteur + ' > summary');
  await page.waitForFunction((sel) => document.querySelector(sel).open, { timeout: ATTENTE }, selecteur);
}

async function suiteMobile(test, ctx) {
  console.log('Correction au pouce sur téléphone — hors connexion comprise');
  if (!ctx.prof) ctx.prof = await ouvrirPanneauDevoirs(ctx.navigateur);
  const prof = ctx.prof;
  const titre = 'Devoir téléphone';
  let tel, sessionId, alice, bilal, exAlice, exBilal;
  const choixEnBase = async (ficheId, critere) => (await E.lire('devoir_corrections/' + ficheId)).donnees.finale.criteres.find((c) => c.critere_id === critere).choix;
  const etat = () => tel.$eval('#dcm-etat', (el) => el.textContent.trim());
  const sansMentionIa = async () => {
    const corps = await tel.$eval('body', (b) => b.innerText);
    const mention = /.{0,60}(\bIA\b|Anthropic|claude).{0,60}/.exec(corps);
    assert.ok(!mention, 'mention de l\'IA sur la page téléphone : ' + (mention && mention[0]));
  };

  // Vitesse du panneau (2026-12-19) : ouvert sur « Devoirs » sans les ~250 fichiers du catalogue de
  // cours, liste des évaluations affichée de mémoire au retour, un onglet quitté pendant son
  // chargement n'écrase plus l'onglet affiché.
  await test('panneau : ouvert sur « Devoirs » sans le catalogue ; « Évaluations » de mémoire ; « Modules » quitté en cours n\'écrase rien', async () => {
    const p = await ctx.navigateur.newPage();
    await p.setViewport(TELEPHONE);
    p.on('dialog', (d) => d.accept());
    await p.goto(E.URL_SITE + '/admin', { waitUntil: 'networkidle2' });   // session de l'enseignant déjà ouverte (ctx.prof)
    await p.waitForSelector('.dv-subtabs', { timeout: ATTENTE });
    assert.strictEqual(await p.$eval('.ap-tab.active', (t) => t.dataset.tab), 'devoirs');
    const catalogue = () => p.evaluate(() => performance.getEntriesByType('resource')
      .filter((r) => /\/js\/data\//.test(r.name) && !/\/js\/data\/(helpers|index-al)\.js/.test(r.name)).length);
    assert.strictEqual(await catalogue(), 0, 'aucun fichier du catalogue chargé');
    // Évaluations, une première fois (lue), puis TD, puis retour : la liste est là dès le toucher.
    await cliquerTexte(p, '.dv-subtab', 'Évaluations');
    await p.waitForSelector('#dv-sessions .dv-toolbar', { timeout: ATTENTE });
    await cliquerTexte(p, '.dv-subtab', 'TD');
    await p.waitForSelector('#dv-td-adm', { timeout: ATTENTE });
    const immediat = await p.evaluate(() => {
      Array.from(document.querySelectorAll('.dv-subtab')).find((b) => b.textContent.trim().indexOf('Évaluations') === 0).click();
      return !!document.querySelector('#dv-sessions .dv-toolbar') && !document.querySelector('#dv-sessions .ap-loading');
    });
    assert.strictEqual(immediat, true, 'liste des évaluations affichée sans attendre');
    // « Modules » puis « Devoirs » aussitôt : le catalogue fini ensuite n'écrase pas les devoirs.
    await p.evaluate(() => { AdminPanel._switchTab('modules'); AdminPanel._switchTab('devoirs'); });
    await p.waitForFunction(() => window.AL_INDEX && window.AL_INDEX.modules.length > 0, { timeout: 60000 });
    await p.waitForSelector('#ap-content .dv-subtabs', { timeout: ATTENTE });
    await E.attendre(500);
    assert.ok(await p.$('#ap-content .dv-subtabs'), 'l\'onglet Devoirs est toujours affiché');
    assert.strictEqual(await p.$eval('.ap-tab.active', (t) => t.dataset.tab), 'devoirs');
    await p.close();
  });

  await test('téléphone : deux copies pré-corrigées (une équation à plusieurs « = », un critère incertain)', async () => {
    await cliquerTexte(prof, '.dv-subtab', 'Évaluations');
    const code = await creerEtOuvrirSession(prof, titre, true, { auto: true, classe: ctx.classe.nom });
    sessionId = (await E.lister('devoir_sessions')).docs.find((s) => s.titre === titre)._id;
    const a = await entrer(ctx.navigateur, code, ctx.classe.etudiants[0]);
    const b = await entrer(ctx.navigateur, code, ctx.classe.etudiants[1]);
    await composer(a.page, { methode: 'P = U x I', unite: 'W' });
    await rendre(a.page);
    await composer(b.page, { methode: 'Formule seule' });
    await rendre(b.page);
    await a.contexte.close();
    await b.contexte.close();
    for (let i = 0; i < 100 && (await E.chercher('devoir_corrections', 'session_id', sessionId)).docs.length < 6; i++) await E.attendre(300);
    assert.strictEqual((await E.chercher('devoir_corrections', 'session_id', sessionId)).docs.length, 6);
    alice = await copieDe(ctx.classe.etudiants[0].id, sessionId);
    bilal = await copieDe(ctx.classe.etudiants[1].id, sessionId);
    exAlice = Object.keys(alice.reponses).find((k) => (alice.reponses[k].blocs || {}).methode);
    exBilal = Object.keys(bilal.reponses).find((k) => (bilal.reponses[k].blocs || {}).methode);
    // Équation de l'éditeur (ligne « $$…$$ ») à trois « = » : coupée à la ligne sur le téléphone.
    const reponses = JSON.parse(JSON.stringify(alice.reponses));
    reponses[exAlice].blocs.methode = '$$\\Phi=U\\cdot S\\cdot\\Delta T=0{,}35\\times 42\\times 26=382$$';
    assert.ok((await E.majChamps('devoir_copies/' + alice._id, { reponses })).ok);
    // Unités proposées « Oui » mais incertaines : un critère à voir, ouvert.
    const fiche = (await E.lire('devoir_corrections/' + exAlice)).donnees;
    assert.strictEqual(fiche.bareme_papier, true);
    const ia = fiche.ia;
    ia.criteres.find((c) => c.critere_id === 'unite').incertain = true;
    delete ia.cree_a;
    assert.ok((await E.majChamps('devoir_corrections/' + exAlice, { 'ia.criteres': ia.criteres })).ok);
  });

  await test('téléphone (390 × 844, tactile) : la page au pouce s\'ouvre ; à voir ouvert, sûrs repliés, équation coupée, sans débordement', async () => {
    tel = await ctx.navigateur.newPage();
    await tel.setViewport(TELEPHONE);
    tel.on('dialog', (d) => d.accept());
    tel.on('pageerror', (e) => console.error('    [erreur page téléphone] ' + e.message));
    await tel.goto(E.URL_SITE + '/admin', { waitUntil: 'networkidle2' });
    await ouvrirCorrection(tel, titre);
    assert.strictEqual(await tel.evaluate(() => DevoirCorrectionMobile.estTelephone()), true, 'écran étroit tactile reconnu');
    // Barre des sous-onglets (Évaluations, TD…) : on la glisse sans entraîner la page (iPhone, 2026-12-19).
    const barre = await tel.$eval('.dv-subtabs', (b) => { const s = getComputedStyle(b); return { touch: s.touchAction, bout: s.overscrollBehaviorX, defile: b.scrollWidth > b.clientWidth }; });
    assert.deepStrictEqual(barre, { touch: 'pan-x', bout: 'contain', defile: true }, JSON.stringify(barre));
    assert.strictEqual(await tel.$eval('.ap-container', (c) => getComputedStyle(c).overflowX), 'clip');
    const glisse = await tel.evaluate(() => ({ page: window.scrollX, avant: document.querySelector('.dv-subtabs').scrollLeft }));
    const cadre = await tel.$eval('.dv-subtabs', (b) => { const r = b.getBoundingClientRect(); return { x: r.right - 20, y: r.top + r.height / 2 }; });
    const cdp = await tel.target().createCDPSession();
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [cadre] });
    for (let i = 1; i <= 15; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: cadre.x - i * 20, y: cadre.y + i * 3 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await tel.waitForFunction((x) => document.querySelector('.dv-subtabs').scrollLeft > x, { timeout: ATTENTE }, glisse.avant);
    assert.strictEqual(await tel.evaluate(() => window.scrollX), glisse.page, 'la page ne bouge pas de côté');
    await cdp.detach();
    await tel.evaluate(() => { document.querySelector('.dv-subtabs').scrollLeft = 0; });
    await cliquerEnDirect(tel, '.dc-table tr[data-copie="' + alice._id + '"] button');
    await tel.waitForSelector('.dcm-page[data-copie="' + alice._id + '"]', { timeout: ATTENTE });
    const exo = '.dcm-exo[data-att="' + exAlice + '"]';
    assert.ok(/copie 1\/2/.test(await texte(tel, '.dcm-titre')), await texte(tel, '.dcm-titre'));
    assert.strictEqual(await tel.$$eval('.dcm-exo', (l) => l.length), 3, 'exercices en défilement continu');
    // Critère à voir : ouvert, « Il a voulu dire », « Attendu », sélecteur pré-réglé.
    const unite = exo + ' .dcm-critere--avoir[data-critere="unite"]';
    assert.ok(await tel.$(unite), 'unités : à voir');
    assert.ok(/Il a voulu dire : W/.test(await texte(tel, unite)) && /Attendu :/.test(await texte(tel, unite)));
    assert.strictEqual(await tel.$eval(unite + ' .dcm-radio:checked', (i) => i.value), 'valide');
    assert.deepStrictEqual(await tel.$$eval(unite + ' .dcm-option', (l) => l.map((x) => x.firstChild.nextSibling.childNodes[0].textContent)), ['Oui', 'Partielle', 'Non']);
    // Sûrs : repliés sur une ligne.
    assert.strictEqual(await tel.$eval(exo + ' .dcm-surs', (d) => d.open), false);
    assert.ok(/Sûrs \(3\)\s*✓ Formule\s*✗ A\.N\.\s*✗ Résultat/.test(await texte(tel, exo + ' .dcm-surs > summary')), await texte(tel, exo + ' .dcm-surs > summary'));
    assert.strictEqual(await texte(tel, '#dcm-note-' + exAlice), '3 / 5');
    // Réponse de l'élève en haut, équation coupée aux « = » (KaTeX, environnement aligné).
    assert.ok(await tel.$(exo + ' .dcm-reponse .dcm-eq .katex .mtable'), 'équation coupée en lignes');
    // Réponse, puis ses erreurs, puis la correction (corrigé complet), puis les choix ; plus de « Pourquoi ».
    const ordre = await tel.$eval(exo, (el) => ['.dcm-reponse', '.dcm-erreurs', '.dcm-correction', '.dcm-critere'].map((s) => {
      const x = el.querySelector(s);
      return x ? x.getBoundingClientRect().top : -1;
    }));
    assert.ok(ordre.every((y, i) => y >= 0 && (i === 0 || y > ordre[i - 1])), 'ordre réponse → erreurs → correction → choix : ' + ordre.join(', '));
    assert.ok(/rien dans la copie/.test(await texte(tel, exo + ' .dcm-erreurs')), await texte(tel, exo + ' .dcm-erreurs'));
    assert.ok(/Correction[\s\S]*Résultat :/.test(await texte(tel, exo + ' .dcm-correction')), await texte(tel, exo + ' .dcm-correction'));
    assert.strictEqual(await tel.$(exo + ' .dcm-pourquoi'), null, 'plus de « Pourquoi »');
    assert.strictEqual(await debordementPage(tel), '', 'la page téléphone déborde en largeur');
    assert.strictEqual(await chevauchementBandeau(tel), '', 'bandeau du site : logo, liens et boutons se chevauchent');
    // Barre fixe sous le pouce, au-dessus de la barre d'accueil ; cibles d'au moins 44 px.
    assert.strictEqual(await tel.$eval('.dcm-barre', (el) => getComputedStyle(el).position), 'fixed');
    const safe = await tel.evaluate(() => Array.from(document.styleSheets).some((s) => { try { return Array.from(s.cssRules).some((r) => r.selectorText === '.dcm-barre' && /safe-area-inset-bottom/.test(r.cssText)); } catch (e) { return false; } }));
    assert.ok(safe, 'barre fixe : env(safe-area-inset-bottom)');
    const petites = await tel.$$eval('.dcm-option, .dcm-barre button, .dcm-repli > summary', (l) => l.filter((x) => x.getBoundingClientRect().height < 44 && x.offsetParent !== null).length);
    assert.strictEqual(petites, 0, 'cibles tactiles de 44 px au moins');
    await sansMentionIa();
    // Capture : le critère à voir à l'écran, en clair puis en sombre (réglage du téléphone).
    await tel.$eval(exo, (el) => window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 12, behavior: 'instant' }));
    await captureTelephone(tel, 'telephone-clair');
    const avant = await tel.evaluate(() => localStorage.getItem('sparkTheme'));
    await tel.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
    await tel.waitForFunction(() => document.documentElement.getAttribute('data-theme') === 'dark', { timeout: ATTENTE });
    await E.attendre(600);   // fin de la transition des couleurs du site
    await captureTelephone(tel, 'telephone-sombre');
    await tel.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
    await tel.waitForFunction(() => document.documentElement.getAttribute('data-theme') === 'light', { timeout: ATTENTE });
    assert.strictEqual(await tel.evaluate(() => localStorage.getItem('sparkTheme')), avant, 'réglage du site inchangé');
  });

  await test('téléphone : un critère passé à Non est enregistré puis envoyé', async () => {
    await toucher(tel, '.dcm-exo[data-att="' + exAlice + '"] .dcm-critere[data-critere="unite"] .dcm-option--ko');
    assert.strictEqual(await texte(tel, '#dcm-note-' + exAlice), '2 / 5', 'total recalculé au toucher');
    await attendreTexte(tel, '#dcm-etat', /^Envoyé$/, 'choix envoyé');
    assert.strictEqual(await choixEnBase(exAlice, 'unite'), 'invalide');
  });

  await test('hors connexion : un second changement reste « Enregistré sur le téléphone »', async () => {
    await tel.setOfflineMode(true);
    await tel.waitForFunction(() => navigator.onLine === false, { timeout: ATTENTE });
    await deplier(tel, '.dcm-exo[data-att="' + exAlice + '"] .dcm-surs');
    await toucher(tel, '.dcm-exo[data-att="' + exAlice + '"] .dcm-critere[data-critere="methode"] .dcm-option--part');
    await attendreTexte(tel, '#dcm-etat', /Enregistré sur le téléphone/, 'choix gardé sur le téléphone');
    assert.ok(/Hors connexion/.test(await etat()), await etat());
    assert.strictEqual(await texte(tel, '#dcm-note-' + exAlice), '1 / 5');
    const file = await tel.evaluate((id) => DevoirCorrectionMobile.FileLocale.enAttente(id), alice._id);
    assert.deepStrictEqual(file.map((x) => [x.critereId, x.choix]), [['methode', 'partiel']]);
    assert.strictEqual(await choixEnBase(exAlice, 'methode'), 'valide', 'rien n\'est parti');
    assert.strictEqual(await tel.$$eval('.toast', (l) => l.filter((t) => /Lecture interrompue/.test(t.textContent)).length).catch(() => 0), 0, 'pas d\'alerte en boucle hors connexion');
  });

  let bloquees = 0;
  const bloquer = (req) => {
    if (/\/saveCorrection$/.test(req.url())) { bloquees++; req.abort('internetdisconnected'); } else req.continue();
  };
  await test('rechargement (réseau revenu, envoi encore impossible) : le choix est toujours là, en attente', async () => {
    // Envoi bloqué avant le retour du réseau : l'événement « online » tente l'envoi aussitôt.
    await tel.setRequestInterception(true);
    tel.on('request', bloquer);
    await tel.setOfflineMode(false);
    await tel.reload({ waitUntil: 'networkidle2' });
    await ouvrirCorrection(tel, titre);
    await cliquerEnDirect(tel, '.dc-table tr[data-copie="' + alice._id + '"] button');
    await tel.waitForSelector('.dcm-page[data-copie="' + alice._id + '"]', { timeout: ATTENTE });
    await tel.waitForFunction(() => /Enregistré sur le téléphone/.test(document.getElementById('dcm-etat').textContent), { timeout: ATTENTE });
    assert.strictEqual(await tel.$eval('.dcm-exo[data-att="' + exAlice + '"] .dcm-radio[data-critere="methode"]:checked', (i) => i.value), 'partiel', 'choix du téléphone affiché');
    assert.strictEqual(await tel.$eval('.dcm-exo[data-att="' + exAlice + '"] .dcm-radio[data-critere="unite"]:checked', (i) => i.value), 'invalide', 'choix déjà envoyé, relu du serveur');
    assert.strictEqual(await texte(tel, '#dcm-note-' + exAlice), '1 / 5');
    for (let i = 0; i < 40 && !bloquees; i++) await E.attendre(250);
    assert.ok(bloquees > 0, 'un envoi a été tenté');
    // En ligne, mais le serveur ne répond pas : pas « Hors connexion ».
    await attendreTexte(tel, '#dcm-etat', /Envoi en échec, nouvel essai/, 'échec d\'envoi signalé');
    assert.ok(!/Hors connexion/.test(await etat()), await etat());
    assert.strictEqual(await choixEnBase(exAlice, 'methode'), 'valide');
  });

  await test('envoi débloqué : « Envoyé », la fiche en base a les deux changements, sans faux conflit', async () => {
    tel.off('request', bloquer);
    await tel.setRequestInterception(false);
    await tel.waitForFunction(() => /^Envoyé$/.test(document.getElementById('dcm-etat').textContent.trim()), { timeout: 45000 });
    assert.strictEqual(await choixEnBase(exAlice, 'methode'), 'partiel');
    assert.strictEqual(await choixEnBase(exAlice, 'unite'), 'invalide');
    const f = (await E.lire('devoir_corrections/' + exAlice)).donnees;
    assert.deepStrictEqual([f.finale.note, f.modifications.length], [1, 2]);
    assert.ok(f.modifications.every((m) => !m.conflit), 'pas de conflit : vue_le enchaîné');
    assert.deepStrictEqual(await tel.evaluate(() => DevoirCorrectionMobile.FileLocale.copies()), []);
  });

  await test('double toucher sur « Récap » : le second toucher ne valide pas la copie (même emplacement)', async () => {
    const boite = await (await tel.$('#dcm-recap')).boundingBox();
    const x = boite.x + boite.width / 2;
    const y = boite.y + boite.height / 2;
    await tel.touchscreen.tap(x, y);
    await tel.touchscreen.tap(x, y);
    await tel.waitForSelector('#dcm-recap-ecran', { timeout: ATTENTE });
    await E.attendre(900);
    assert.strictEqual(await tel.evaluate((id) => DevoirCorrectionMobile.FileLocale.validationDemandee(id), alice._id), false, 'aucune validation demandée');
    assert.notStrictEqual(((await E.lire('devoir_copies_prive/' + alice._id)).donnees.correction || {}).statut, 'validee');
    assert.ok(await tel.$('.dcm-page[data-copie="' + alice._id + '"]'), 'toujours sur la copie d\'Alice');
    assert.strictEqual(await tel.$eval('#dcm-valider', (b) => b.disabled), false, 'bouton de nouveau actif après la garde');
    await tel.evaluate(() => DevoirCorrectionMobile._recap(false));
    await tel.waitForSelector('#dcm-recap', { timeout: ATTENTE });
  });

  await test('récap : note sur 20, notes des exercices, critères changés ; « Valider et copie suivante »', async () => {
    await toucher(tel, '#dcm-recap');
    await tel.waitForSelector('#dcm-recap-ecran', { timeout: ATTENTE });
    // 1 point sur 15 (deux exercices laissés vides) → 1,33 → 1,5 / 20.
    assert.strictEqual(await texte(tel, '#dcm-note20'), '1,5 / 20');
    assert.deepStrictEqual(await tel.$$eval('.dcm-recap-exos strong', (l) => l.map((x) => x.textContent)), ['1 / 5', '0 / 5', '0 / 5']);
    assert.ok(/^2 critères changés/.test(await texte(tel, '#dcm-changes')), await texte(tel, '#dcm-changes'));
    assert.strictEqual(await texte(tel, '#dcm-valider'), 'Valider et copie suivante');
    assert.strictEqual(await debordementPage(tel), '');
    await sansMentionIa();
    await tel.waitForSelector('#dcm-valider:not([disabled])', { timeout: ATTENTE });
    await captureTelephone(tel, 'telephone-recap');
    await toucher(tel, '#dcm-valider');
    await tel.waitForSelector('.dcm-page[data-copie="' + bilal._id + '"]', { timeout: ATTENTE });
    for (let i = 0; i < 60; i++) {
      const p = (await E.lire('devoir_copies_prive/' + alice._id)).donnees;
      if (p.correction && p.correction.statut === 'validee') break;
      await E.attendre(250);
    }
    const p = (await E.lire('devoir_copies_prive/' + alice._id)).donnees;
    assert.deepStrictEqual([p.correction.statut, p.correction.note_finale], ['validee', 1.5]);
  });

  await test('hors connexion : la validation demandée part après les choix, au retour du réseau', async () => {
    await tel.setOfflineMode(true);
    await tel.waitForFunction(() => navigator.onLine === false, { timeout: ATTENTE });
    const exo = '.dcm-exo[data-att="' + exBilal + '"]';
    await deplier(tel, exo + ' .dcm-surs');
    await toucher(tel, exo + ' .dcm-critere[data-critere="methode"] .dcm-option--ko');
    await attendreTexte(tel, '#dcm-etat', /Enregistré sur le téléphone/, 'choix gardé sur le téléphone');
    await toucher(tel, '#dcm-recap');
    await tel.waitForSelector('#dcm-recap-ecran', { timeout: ATTENTE });
    assert.strictEqual(await texte(tel, '#dcm-note20'), '0 / 20');
    await toucher(tel, '#dcm-valider');
    // Plus d'autre copie à corriger : retour à la liste, la validation attend le réseau.
    await tel.waitForSelector('.dc-table', { timeout: ATTENTE });
    assert.strictEqual(await tel.evaluate((id) => DevoirCorrectionMobile.FileLocale.validationDemandee(id), bilal._id), true);
    assert.ok(/Enregistré sur le téléphone/.test(await texte(tel, '#dc-file-locale')), 'liste : envoi en attente signalé');
    await E.attendre(500);
    assert.notStrictEqual(((await E.lire('devoir_copies_prive/' + bilal._id)).donnees.correction || {}).statut, 'validee', 'rien n\'est parti hors connexion');
    await tel.setOfflineMode(false);
    for (let i = 0; i < 120; i++) {
      const p = (await E.lire('devoir_copies_prive/' + bilal._id)).donnees;
      if (p.correction && p.correction.statut === 'validee' && !(await tel.evaluate(() => DevoirCorrectionMobile.FileLocale.copies().length))) break;
      await E.attendre(250);
    }
    const p = (await E.lire('devoir_copies_prive/' + bilal._id)).donnees;
    assert.strictEqual(p.correction.statut, 'validee', 'validée au retour du réseau');
    assert.strictEqual(p.correction.note_finale, 0);
    assert.strictEqual(await choixEnBase(exBilal, 'methode'), 'invalide', 'le choix est parti avant la validation (sinon il l\'aurait annulée)');
    const fiches = (await E.chercher('devoir_corrections', 'copie_id', bilal._id)).docs;
    assert.ok(fiches.every((f) => f.statut === 'validee'));
    assert.deepStrictEqual(await tel.evaluate(() => DevoirCorrectionMobile.FileLocale.copies()), []);
  });

  await tel.close();
  await E.appeler('updateSession', { session_id: sessionId, action: 'fermer' }, ctx.profCompte.jeton);
}

// ── Entraînement en continu (espace TD) ───────────────────────────────────────
async function rendreExercice(page) {
  await page.click('#de-rendre');
  await page.waitForSelector('#de-confirmer-rendu', { timeout: ATTENTE });
  await page.click('#de-confirmer-rendu');
  await page.waitForFunction(() => { const t = document.querySelector('.de-titre'); return t && /^Exercice rendu/.test(t.textContent); }, { timeout: ATTENTE });
  // Puis la comparaison avec le corrigé de sa variante (2026-12-10).
  await page.waitForSelector('.de-ent-comparaison', { timeout: ATTENTE });
}

async function suiteEntrainement(test, ctx) {
  console.log('Entraînement — l\'étudiant enchaîne les exercices, sans minuteur');
  let sessionId, prof;
  await test('entraînement : l\'enseignant l\'ouvre depuis le sous-onglet TD (chapitre, règles libres par défaut)', async () => {
    prof = ctx.prof || await ouvrirPanneauDevoirs(ctx.navigateur);
    ctx.prof = prof;
    await cliquerTexte(prof, '.dv-subtab', 'TD');
    await prof.waitForSelector('#dv-ent-adm-nouveau', { timeout: ATTENTE });
    await prof.click('#dv-ent-adm-nouveau');
    await prof.waitForSelector('.dv-ent-adm-creer input[data-chapitre="01"]', { timeout: ATTENTE });
    await prof.select('#dv-ent-adm-classe', ctx.classe.id);
    await prof.click('.dv-ent-adm-creer input[data-chapitre="01"]');
    await attendreTexte(prof, '#dv-ent-adm-resume', /^6 exercices faciles et moyens/, 'résumé de la liste');
    assert.ok(await prof.$eval('#den-sorties-libres', (r) => r.checked), 'sorties libres par défaut');
    // Rangs (Task 8) : classe éteinte → aucune case « Ouvrir la saison » (rankAdmin « etat » lu sans bloquer).
    await prof.waitForSelector('#dv-ent-adm-rang', { timeout: ATTENTE });
    assert.strictEqual(await prof.$('#dv-ent-adm-saison'), null, 'classe éteinte : pas de case de saison');
    await cliquerEnDirect(prof, '#dv-ent-adm-ouvrir');
    await prof.waitForSelector('.dv-ent-adm-suivi', { timeout: ATTENTE });
    assert.strictEqual(await texte(prof, '#dv-ent-adm-code'), 'BTS1');
    sessionId = await prof.$eval('.dv-ent-adm-suivi', (d) => d.getAttribute('data-session'));
    const sess = (await E.lire('devoir_sessions/' + sessionId)).donnees;
    assert.deepStrictEqual([sess.type, sess.statut, sess.exercice_ids.length], ['entrainement', 'ouverte', 6]);
  });
  const etudiant = ctx.classe.etudiants[9];
  let etu;
  const copiesDe = async () => (await E.chercher('devoir_copies', 'session_id', sessionId)).docs.filter((x) => x.etudiant_id === etudiant.id);

  await test('entraînement : la liste de l\'espace TD montre l\'entraînement et l\'avancement', async () => {
    etu = await entrerTd(ctx.navigateur, etudiant);
    await etu.page.waitForSelector('.dv-ent-liste .dv-ent-lancer', { timeout: ATTENTE });
    const ligne = await etu.page.$eval('.dv-ent-liste .dv-td-ligne', (l) => l.textContent);
    assert.ok(/Entraînement — chapitre 01/.test(ligne) && /0 exercice fait sur 6/.test(ligne), ligne);
    assert.strictEqual(await texte(etu.page, '.dv-ent-lancer'), 'Commencer');
  });

  await test('entraînement : un exercice s\'ouvre, sans minuteur, avec « Rendre l\'exercice »', async () => {
    await etu.page.click('.dv-ent-lancer');
    await etu.page.waitForSelector('.de-champ[data-bloc="reponse"]', { timeout: ATTENTE });
    assert.strictEqual(await etu.page.$('#de-minuteur'), null, 'aucun minuteur');
    assert.strictEqual(await texte(etu.page, '#de-rendre'), 'Rendre l\'exercice');
    await remplir(etu.page, 'reponse', 'P = U x I');
    await etu.page.evaluate(() => document.activeElement && document.activeElement.blur());
    await attendreEnregistre(etu.page);
  });

  await test('entraînement : un rechargement de la page rouvre l\'exercice en cours', async () => {
    await etu.page.reload({ waitUntil: 'networkidle2' });
    await etu.page.waitForSelector('.de-champ[data-bloc="reponse"]', { timeout: ATTENTE });
    const copies = await copiesDe();
    assert.strictEqual(copies.length, 1);
    assert.ok(/P = U x I/.test(await etu.page.$eval('.de-champ[data-bloc="reponse"]', (t) => t.textContent)), 'saisie retrouvée');
    // Barème papier : plus de critère « données » hors dossier, donc plus de phrase sur le surlignage.
    assert.strictEqual(await etu.page.$('.de-enonce-donnees'), null, 'entraînement : pas de phrase sur le surlignage');
  });

  // 2026-12-17 : un étudiant qui reprenait son poste restait enfermé dans l'exercice en cours (seule
  // sortie : le rendre), sans pouvoir aller à l'évaluation. « Quitter l'exercice » le laisse en cours.
  await test('entraînement : « Quitter l\'exercice » mène au premier écran sans rendre, la saisie est gardée', async () => {
    await remplir(etu.page, 'reponse', ' ; U = 230 V');
    await etu.page.click('#de-quitter');
    await etu.page.waitForSelector('#de-sortie-accueil', { timeout: ATTENTE });
    assert.ok(/reste en cours/.test(await texte(etu.page, '#de-modale')), 'l\'exercice reste en cours');
    await etu.page.click('#de-sortie-accueil');
    await etu.page.waitForSelector('#de-entree-evaluation', { timeout: ATTENTE });
    const copies = await copiesDe();
    assert.strictEqual(copies.length, 1);
    assert.strictEqual(copies[0].statut, 'en_cours', 'pas rendu');
    assert.ok(/U = 230 V/.test(JSON.stringify(copies[0].reponses || {})), 'saisie envoyée avant la sortie');
    // Plus de reprise automatique : un rechargement laisse le premier écran (vers l'évaluation).
    await etu.page.reload({ waitUntil: 'networkidle2' });
    await etu.page.waitForSelector('#de-entree-evaluation', { timeout: ATTENTE });
  });

  await test('entraînement : « Continuer » rouvre le même exercice ; « Revenir à la liste » y ramène', async () => {
    await entrerSurPage(etu.page, etudiant);
    await etu.page.waitForSelector('.dv-ent-lancer', { timeout: ATTENTE });
    assert.strictEqual(await texte(etu.page, '.dv-ent-lancer'), 'Continuer');
    assert.ok(await etu.page.$('#dv-td-liste-accueil'), 'retour au premier écran depuis la liste');
    await etu.page.click('.dv-ent-lancer');
    await etu.page.waitForSelector('.de-champ[data-bloc="reponse"]', { timeout: ATTENTE });
    assert.strictEqual((await copiesDe()).length, 1, 'aucun nouvel exercice tiré');
    assert.ok(/U = 230 V/.test(await etu.page.$eval('.de-champ[data-bloc="reponse"]', (t) => t.textContent)), 'saisie retrouvée');
    await etu.page.click('#de-quitter');
    await etu.page.waitForSelector('#de-sortie-liste', { timeout: ATTENTE });
    await etu.page.click('#de-sortie-liste');
    await etu.page.waitForSelector('.dv-ent-lancer', { timeout: ATTENTE });
    await etu.page.click('.dv-ent-lancer');
    await etu.page.waitForSelector('.de-champ[data-bloc="reponse"]', { timeout: ATTENTE });
  });

  await test('entraînement : rendu, l\'étudiant compare sa réponse au corrigé détaillé de sa variante, sans note', async () => {
    await rendreExercice(etu.page);
    const premier = (await copiesDe())[0];
    assert.strictEqual(premier.statut, 'rendue');
    assert.deepStrictEqual(await etu.page.$$eval('.de-ent-colonne-titre', (l) => l.map((x) => x.textContent)), ['Votre réponse', 'Corrigé détaillé']);
    assert.ok(new RegExp('^Exercice rendu — Exercice ' + premier.numero + ' : ').test(await texte(etu.page, '.de-titre')), 'titre avec le numéro fixe');
    assert.ok(/P = U x I/.test(await texte(etu.page, '.de-ent-reponse')), 'sa réponse, telle qu\'il l\'a écrite');
    assert.ok(await etu.page.$$eval('.de-ent-etapes li', (l) => l.length) >= 1, 'étapes du corrigé');
    assert.ok(await etu.page.$('.de-ent-colonne--corrige .katex'), 'formules du corrigé rendues');
    assert.ok(/Comparez votre démarche/.test(await texte(etu.page, '.de-ent-consigne')));
    // Barème papier (2026-12-19) : « Choix des données » noté dans les dossiers seulement, donc plus
    // d'encadré « Vos données surlignées » après un exercice d'entraînement (spec §10.3).
    assert.strictEqual(await etu.page.$('.de-ent-donnees'), null, 'plus d\'encadré « Choix des données »');
    const page = await texte(etu.page, '.de-ent-page');
    assert.ok(!/\/\s*20|\bpoints?\b|\bnote\b|barème/i.test(page.replace(/votre enseignant notera/i, '')), 'ni note, ni points, ni barème : ' + page.slice(0, 200));
    await capture(etu.page, 'entrainement-corrige');
  });

  await test('entraînement : « Exercice suivant » ouvre un autre exercice', async () => {
    await etu.page.click('#dv-ent-suivant');
    await etu.page.waitForSelector('.de-champ[data-bloc="reponse"]', { timeout: ATTENTE });
    const copies = await copiesDe();
    assert.strictEqual(copies.length, 2);
    const second = copies.find((c) => c.rang === 2);
    assert.ok(second.numero >= 1 && second.numero <= 6);
    assert.ok(new RegExp('Exercice ' + second.numero + '\\b').test(await texte(etu.page, '.de-onglet')), 'numéro fixe de l\'exercice dans la liste de l\'entraînement');
  });

  await test('entraînement : retour à la liste, l\'avancement compte l\'exercice rendu', async () => {
    await rendreExercice(etu.page);
    await etu.page.click('#dv-ent-retour');
    await etu.page.waitForSelector('.dv-ent-liste', { timeout: ATTENTE });
    const ligne = await etu.page.$eval('.dv-ent-liste .dv-td-ligne', (l) => l.textContent);
    assert.ok(/2 exercices faits sur 6/.test(ligne), ligne);
    assert.strictEqual(await texte(etu.page, '.dv-ent-lancer'), 'Continuer');
  });

  await test('entraînement : « Mes corrigés » liste les exercices rendus et rouvre chaque corrigé', async () => {
    assert.strictEqual(await texte(etu.page, '.dv-ent-corriges'), 'Mes corrigés (2)');
    await etu.page.click('.dv-ent-corriges');
    await etu.page.waitForSelector('.dv-ent-voir', { timeout: ATTENTE });
    assert.strictEqual(await etu.page.$$eval('.dv-ent-voir', (l) => l.length), 2);
    const rendues = (await copiesDe()).filter((c) => c.statut === 'rendue').sort((a, b) => b.rang - a.rang);
    assert.deepStrictEqual(await etu.page.$$eval('.dv-ent-voir', (l) => l.map((b) => b.getAttribute('data-copie'))), rendues.map((c) => c._id), 'du plus récent au plus ancien');
    await etu.page.click('.dv-ent-voir[data-copie="' + rendues[1]._id + '"]');
    await etu.page.waitForSelector('.de-ent-comparaison', { timeout: ATTENTE });
    assert.ok(new RegExp('^Exercice ' + rendues[1].numero + ' : ').test(await texte(etu.page, '.de-titre')));
    assert.ok(/P = U x I/.test(await texte(etu.page, '.de-ent-reponse')), 'la réponse du premier exercice');
    await etu.page.click('#dv-ent-mes-corriges');
    await etu.page.waitForSelector('.dv-ent-voir', { timeout: ATTENTE });
    await etu.page.click('#dv-ent-retour-liste');
    await etu.page.waitForSelector('.dv-ent-liste', { timeout: ATTENTE });
  });

  await test('entraînement : le suivi de l\'enseignant compte les exercices faits, sans aucune durée', async () => {
    const ligne = '.dv-ent-adm-table tr[data-etudiant="' + etudiant.id + '"]';
    await prof.waitForFunction((sel) => { const tr = document.querySelector(sel); return !!tr && tr.cells[1].textContent.trim() === '2 / 6'; }, { timeout: ATTENTE }, ligne);
    assert.strictEqual(await prof.$eval(ligne, (tr) => tr.cells[0].textContent.trim()), etudiant.nom);
    assert.ok(!/minute|temps restant/i.test(await texte(prof, '.dv-ent-adm-table')), 'aucune durée affichée');
  });

  // Revue finale du 2026-12-08 : un exercice verrouillé par l'anti-triche se débloque depuis le suivi.
  await test('entraînement : un exercice verrouillé se déverrouille depuis le suivi de l\'enseignant', async () => {
    await etu.page.click('.dv-ent-lancer');
    await etu.page.waitForSelector('.de-champ[data-bloc="reponse"]', { timeout: ATTENTE });
    const enCours = (await copiesDe()).find((c) => c.statut === 'connecte' || c.statut === 'en_cours');
    await E.majChamps('devoir_copies/' + enCours._id, { statut: 'verrouillee', statut_avant_verrou: 'en_cours' });
    const bouton = '.dv-ent-adm-table tr[data-etudiant="' + etudiant.id + '"] .dv-ent-adm-deverrouiller';
    await cliquerEnDirect(prof, bouton);
    let statut = 'verrouillee';
    for (let i = 0; i < 50 && statut !== 'en_cours'; i++) {
      await new Promise((r) => setTimeout(r, 200));
      statut = (await E.lire('devoir_copies/' + enCours._id)).donnees.statut;
    }
    assert.strictEqual(statut, 'en_cours', 'copie déverrouillée');
    await prof.waitForFunction((sel) => !document.querySelector(sel), { timeout: ATTENTE }, bouton);
    // L'étudiant reprend la main : il rend l'exercice et revient à la liste.
    await etu.page.waitForSelector('#de-rendre', { timeout: ATTENTE });
    await rendreExercice(etu.page);
    await etu.page.click('#dv-ent-retour');
    await etu.page.waitForSelector('.dv-ent-liste', { timeout: ATTENTE });
  });

  await test('entraînement : onglet Notes — une ligne par étudiant, une colonne par exercice numéroté, note validée', async () => {
    await cliquerEnDirect(prof, '#dv-ent-adm-onglet-notes');
    await prof.waitForSelector('.dv-ent-adm-grille', { timeout: ATTENTE });
    assert.deepStrictEqual(await prof.$$eval('.dv-ent-adm-grille thead th', (l) => l.map((x) => x.textContent.trim())),
      ['Étudiant', '1', '2', '3', '4', '5', '6', 'Notés', 'Moyenne']);
    const ligne = '.dv-ent-adm-grille tr[data-etudiant="' + etudiant.id + '"]';
    const rendues = (await copiesDe()).filter((c) => c.statut === 'rendue');
    assert.strictEqual(rendues.length, 3);
    await prof.waitForFunction((sel) => document.querySelectorAll(sel + ' .dv-ent-adm-case--a-relire, ' + sel + ' .dv-ent-adm-case--note').length === 3, { timeout: ATTENTE }, ligne);
    // L'enseignant valide une note : elle apparaît dans la colonne du numéro de l'exercice.
    const choisie = rendues[0];
    await E.majChamps('devoir_copies_prive/' + choisie._id, { 'correction.statut': 'validee', 'correction.note_finale': 14.5 });
    await prof.waitForFunction((sel, n) => { const tr = document.querySelector(sel); return !!tr && tr.cells[n].textContent.trim() === '14,5'; }, { timeout: ATTENTE }, ligne, choisie.numero);
    const cellules = await prof.$eval(ligne, (tr) => Array.from(tr.cells).map((c) => c.textContent.trim()));
    assert.deepStrictEqual(cellules.slice(-2), ['1', '14,5'], 'notés et moyenne');
    assert.strictEqual(await prof.$('#dv-ent-adm-csv'), null, 'pas d\'export : le tableau reste sur le site');
    assert.strictEqual(await prof.$$eval('.dv-ent-adm-legende-liste li', (l) => l.length), 6, 'légende des 6 exercices');
    await capture(prof, 'entrainement-notes');
    // Une case ouvre la correction de cette copie ; « ← Notes » ramène au tableau.
    await prof.$eval(ligne + ' .dv-ent-adm-case--a-relire .dv-ent-adm-case-btn', (b) => b.click());
    await prof.waitForFunction(() => Array.from(document.querySelectorAll('button')).some((b) => b.textContent.trim() === '← Notes'), { timeout: ATTENTE });
    await cliquerTexte(prof, 'button', '← Notes');
    await prof.waitForSelector('.dv-ent-adm-grille', { timeout: ATTENTE });
    // Onglet « Rangs » (Task 8) : lu par rankAdmin « liste » ; classe éteinte → seul l'interrupteur, rien n'est allumé.
    await cliquerEnDirect(prof, '#dv-ent-adm-onglet-rangs');
    await prof.waitForSelector('#dv-rang-adm [data-bloc="interrupteur"]', { timeout: ATTENTE });
    assert.ok(/Rangs pour cette classe : éteints/.test(await texte(prof, '#dv-rang-adm')), 'interrupteur éteint');
    assert.strictEqual(await prof.$('#dv-rang-adm [data-bloc="saison"]'), null, 'classe éteinte : pas de saison');
    assert.ok(await prof.$('#dv-rang-adm-allumer'), 'bouton « Allumer les rangs »');
    const cfgRangs = (await E.lire('devoir_config/rangs')).donnees;
    assert.ok(!cfgRangs || !cfgRangs.classes || !cfgRangs.classes[ctx.classe.id] || cfgRangs.classes[ctx.classe.id].actif !== true, 'aucun allumage automatique');
    await capture(prof, 'entrainement-rangs');
    await cliquerEnDirect(prof, '#dv-ent-adm-onglet-suivi');
    await prof.waitForSelector('.dv-ent-adm-table', { timeout: ATTENTE });
  });

  await test('entraînement : fermé par l\'enseignant, il reste listé (Fermé) pour relire ses corrigés', async () => {
    await cliquerEnDirect(prof, '#dv-ent-adm-fermer');
    await prof.waitForSelector('#dv-ent-adm-rouvrir', { timeout: ATTENTE });
    assert.strictEqual((await E.lire('devoir_sessions/' + sessionId)).donnees.statut, 'terminee');
    await etu.page.click('#dv-td-actualiser');
    await etu.page.waitForFunction(() => { const f = document.querySelector('.dv-ent-liste .dv-ent-ferme'); return !!f && !document.querySelector('.dv-ent-lancer'); }, { timeout: ATTENTE });
    assert.strictEqual(await texte(etu.page, '.dv-ent-corriges'), 'Mes corrigés (3)');
    await etu.contexte.close();
  });

  await test('entraînement : absent des évaluations ; la relecture montre le titre de chaque exercice', async () => {
    await cliquerEnDirect(prof, '#dv-ent-adm-corriger');
    await prof.waitForSelector('.dc-liste-copies', { timeout: ATTENTE });
    await prof.waitForSelector('.dc-liste-copies td[data-label="Copie"]', { timeout: ATTENTE });
    assert.ok(/Chaque exercice rendu part seul/.test(await texte(prof, '.dc-liste-copies .dv-aide')));
    assert.ok(/^Démo — .+ · rendue/.test(await prof.$eval('.dc-liste-copies td[data-label="Copie"]', (td) => td.textContent.trim())));
    await cliquerTexte(prof, '.dv-subtab', 'Évaluations');
    await prof.waitForSelector('#dv-sessions .dv-toolbar', { timeout: ATTENTE });
    assert.ok(!/Entraînement — chapitre 01/.test(await texte(prof, '#dv-sessions')));
  });
}

// ── Rangs de l'entraînement (docs/rang/, Task 9) ─────────────────────────────────
// L'enseignant allume la classe et ouvre la saison du chapitre 01 en créant l'entraînement ;
// un étudiant voit son widget (Fer IV), le bandeau de gain après un rendu, change d'objectif
// (couleur du palier visé), puis entre dans une évaluation (couleur retirée). Un second étudiant,
// placé à la porte de l'Or par des événements écrits directement, lance sa promotion. Enfin la
// classe éteinte n'affiche plus rien du jeu. La classe de démonstration est TOUJOURS rendue
// éteinte à la fin (try/finally) : les autres rubriques gardent leur comportement d'origine.
// Version de cache minimale : la rubrique échoue tant que les pages chargent l'ancien ?v (120).
const VERSION_CACHE_MIN = 125;

// Version ?v des balises locales d'une page (script src, link href) : une seule attendue.
function versionsCache(chemin) {
  const html = require('fs').readFileSync(require('path').join(__dirname, '..', chemin), 'utf8');
  const versions = new Set();
  const re = /<(?:script|link)\b[^>]*\b(?:src|href)="(?!https?:|\/\/)([^"]+?)\?v=(\d+)"/g;
  let m;
  while ((m = re.exec(html))) versions.add(Number(m[2]));
  return Array.from(versions);
}

async function suiteRang(test, ctx) {
  console.log('Rangs de l\'entraînement — widget, bandeau de gain, objectif, promotion, classe éteinte');
  const jeton = ctx.profCompte.jeton;
  const CLASSE = ctx.classe.id;
  const ID_N4 = 'e2e-rang-promo-n4';
  const TEXTE_ATTENTE = 'Vos PS arrivent dès que votre copie est corrigée…';
  const etudiant = ctx.classe.etudiants[10];     // widget, bandeau, objectif, évaluation, classe éteinte
  const promu = ctx.classe.etudiants[8];         // promotion (événements écrits directement)
  const contextes = [];
  let prof, sessionId, saisonId, evaluationId, etu;
  const corps = (page) => page.evaluate(() => document.body.getAttribute('data-palier-vise'));
  const attendreLibelle = (page, motif, quoi) => attendreTexte(page, '.dv-rang-widget .dv-rang-libelle', motif, quoi);

  try {
    await test('rang : index.html et devoir.html chargent leurs scripts locaux avec un seul ?v, ' + VERSION_CACHE_MIN + ' ou plus', async () => {
      for (const page of ['index.html', 'devoir.html']) {
        const v = versionsCache(page);
        assert.strictEqual(v.length, 1, page + ' : une seule version de cache (' + v.join(', ') + ')');
        assert.ok(v[0] >= VERSION_CACHE_MIN, page + ' : ?v=' + v[0] + ' — incrémentez le cache (≥ ' + VERSION_CACHE_MIN + ')');
      }
      assert.deepStrictEqual(versionsCache('index.html'), versionsCache('devoir.html'), 'même version sur les deux pages');
    });

    await test('rang : l\'enseignant allume la classe (onglet Rangs), puis crée l\'entraînement du chapitre 01, case « Ouvrir la saison » cochée', async () => {
      prof = ctx.prof || await ouvrirPanneauDevoirs(ctx.navigateur);
      ctx.prof = prof;
      const nouveau = async () => {
        await cliquerTexte(prof, '.dv-subtab', 'TD');
        await prof.waitForSelector('#dv-ent-adm-nouveau', { timeout: ATTENTE });
        await prof.click('#dv-ent-adm-nouveau');
        await prof.waitForSelector('.dv-ent-adm-creer input[data-chapitre="01"]', { timeout: ATTENTE });
        await prof.select('#dv-ent-adm-classe', CLASSE);
        await prof.click('.dv-ent-adm-creer input[data-chapitre="01"]');
        await attendreTexte(prof, '#dv-ent-adm-resume', /^6 exercices faciles et moyens/, 'résumé de la liste');
      };
      // Classe éteinte : pas de case ; l'onglet « Rangs » d'un entraînement sert à l'allumer.
      await nouveau();
      await prof.waitForSelector('#dv-ent-adm-rang', { timeout: ATTENTE });
      // État des rangs (rankAdmin « etat ») lu sans bloquer : on attend sa réponse (classe éteinte).
      await prof.waitForFunction((c) => {
        const r = window.DevoirEntrainementAdmin && DevoirEntrainementAdmin._rangEtat;
        return !!r && r.classe_id === c && r.actif === false;
      }, { timeout: ATTENTE }, CLASSE);
      assert.strictEqual(await prof.$('#dv-ent-adm-saison'), null, 'classe éteinte : pas de case de saison');
      await cliquerEnDirect(prof, '#dv-ent-adm-ouvrir');
      await prof.waitForSelector('.dv-ent-adm-suivi', { timeout: ATTENTE });
      const amorce = await prof.$eval('.dv-ent-adm-suivi', (d) => d.getAttribute('data-session'));
      await cliquerEnDirect(prof, '#dv-ent-adm-onglet-rangs');
      await cliquerEnDirect(prof, '#dv-rang-adm-allumer');   // confirm() (allumer, importer) acceptés d'office
      await attendreTexte(prof, '#dv-rang-adm .dv-rang-adm-interrupteur', /Rangs pour cette classe : allumés/, 'classe allumée');
      const cfg = (await E.lire('devoir_config/rangs')).donnees;
      assert.strictEqual(cfg.classes[CLASSE].actif, true, 'interrupteur écrit par le serveur');
      // Cet entraînement n'a servi qu'à atteindre l'onglet : fermé.
      await cliquerEnDirect(prof, '#dv-ent-adm-onglet-suivi');
      await cliquerEnDirect(prof, '#dv-ent-adm-fermer');
      await prof.waitForSelector('#dv-ent-adm-rouvrir', { timeout: ATTENTE });
      assert.strictEqual((await E.lire('devoir_sessions/' + amorce)).donnees.statut, 'terminee');
      await cliquerTexte(prof, '.ds-retour', '← TD');
      // Classe allumée, un chapitre, aucune saison : la case est proposée, cochée par défaut.
      await nouveau();
      await prof.waitForSelector('#dv-ent-adm-saison', { timeout: ATTENTE });
      assert.ok(await prof.$eval('#dv-ent-adm-saison', (c) => c.checked), 'case cochée par défaut');
      assert.ok(/Ouvrir la saison du chapitre 01 pour cette classe/.test(await texte(prof, '#dv-ent-adm-rang')));
      await cliquerEnDirect(prof, '#dv-ent-adm-ouvrir');
      await prof.waitForSelector('.dv-ent-adm-suivi', { timeout: ATTENTE });
      sessionId = await prof.$eval('.dv-ent-adm-suivi', (d) => d.getAttribute('data-session'));
      let saisons = [];
      for (let i = 0; i < 40 && !saisons.length; i++) {
        saisons = (await E.chercher('devoir_rang_saisons', 'classe_id', CLASSE)).docs.filter((s) => s.etat === 'ouverte');
        if (!saisons.length) await E.attendre(250);
      }
      assert.strictEqual(saisons.length, 1, 'une saison ouverte');
      assert.strictEqual(saisons[0].chapitre, '01');
      saisonId = saisons[0]._id;
    });

    await test('rang : l\'étudiant entre dans l\'espace TD — widget « Fer IV · 0 PS », couleur du palier visé (fer)', async () => {
      etu = await entrerTd(ctx.navigateur, etudiant);
      contextes.push(etu.contexte);
      etu.page.on('dialog', (d) => d.accept());
      await etu.page.waitForSelector('.dv-rang-widget', { timeout: ATTENTE });
      assert.strictEqual(await texte(etu.page, '.dv-rang-widget .dv-rang-libelle'), 'Fer IV · 0 PS');
      assert.ok(/Saison du chapitre 01/.test(await texte(etu.page, '.dv-rang-widget .dv-rang-chapitre')));
      assert.strictEqual(await corps(etu.page), 'fer', 'objectif par défaut : Fer III');
      assert.ok(/Objectif : Fer III/.test(await texte(etu.page, '.dv-rang-objectif-texte')));
      const widget = await texte(etu.page, '.dv-rang-widget');
      assert.ok(!/\btheta\b|θ|\bb\s*=/.test(widget), 'ni θ ni b à l\'écran');
      await capture(etu.page, 'rang-widget');
    });

    await test('rang : exercice rendu — bandeau « Vos PS arrivent… », puis « +… PS » après la fausse IA', async () => {
      await etu.page.click('.dv-ent-lancer[data-session="' + sessionId + '"]');
      await etu.page.waitForSelector('.de-champ[data-bloc="reponse"]', { timeout: ATTENTE });
      await remplir(etu.page, 'reponse', 'P = U x I donc P = 230 x 10 = 2300 W');
      await etu.page.evaluate(() => document.activeElement && document.activeElement.blur());
      await attendreEnregistre(etu.page);
      // Chaque texte du bandeau est relevé : l'attente peut ne durer qu'un instant.
      await etu.page.evaluate(() => {
        window.__bandeaux = [];
        new MutationObserver(() => {
          const z = document.getElementById('dv-rang-bandeau');
          const t = z ? z.textContent.trim() : '';
          if (t && window.__bandeaux[window.__bandeaux.length - 1] !== t) window.__bandeaux.push(t);
        }).observe(document.body, { childList: true, subtree: true, characterData: true });
      });
      await rendreExercice(etu.page);
      await etu.page.waitForFunction(() => (window.__bandeaux || []).some((t) => /^\+\d+ PS · /.test(t)), { timeout: 90000 })
        .catch(async () => { throw new Error('gain jamais affiché — bandeaux : ' + JSON.stringify(await etu.page.evaluate(() => window.__bandeaux))); });
      const vus = await etu.page.evaluate(() => window.__bandeaux);
      assert.strictEqual(vus[0], TEXTE_ATTENTE, 'attente d\'abord : ' + JSON.stringify(vus));
      assert.ok(/^\+\d+ PS · /.test(await texte(etu.page, '#dv-rang-bandeau .dv-rang-effet--gain')), 'ligne du gain');
      assert.ok(/ · \d+ PS$/.test(await texte(etu.page, '#dv-rang-bandeau .dv-rang-bandeau-rang')), 'rang à jour sous le gain');
      const copie = (await E.chercher('devoir_copies', 'session_id', sessionId)).docs.find((c) => c.etudiant_id === etudiant.id);
      assert.ok((await E.lire('devoir_rang_evenements/' + copie._id)).ok, 'événement de rang de la copie');
      await capture(etu.page, 'rang-bandeau');
    });

    await test('rang : « Changer » d\'objectif — body[data-palier-vise] passe du palier visé par défaut à argent', async () => {
      await etu.page.click('#dv-ent-retour');
      await etu.page.waitForSelector('.dv-rang-widget', { timeout: ATTENTE });
      // Après le premier gain, l'objectif par défaut est la division suivante de l'état stocké.
      const Rang = require('../js/devoir/devoirRang.js');
      const stocke = (await E.lire('devoir_rang/' + CLASSE + '_' + etudiant.id)).donnees;
      assert.ok(stocke && stocke.saison && stocke.objectif === null, 'contrôle : état rejoué, aucun objectif choisi');
      const attendu = Rang.emblemeDe(Math.min(stocke.saison.index + 1, Rang.INDEX_MAITRE)).palier;
      const avant = await corps(etu.page);
      assert.strictEqual(avant, attendu, 'palier visé par défaut : division suivante (' + attendu + ')');
      await etu.page.click('.dv-rang-changer');
      await etu.page.waitForSelector('.dv-rang-cible[data-index="8"]', { timeout: ATTENTE });
      await etu.page.click('.dv-rang-cible[data-index="8"]');
      await etu.page.waitForFunction(() => document.body.getAttribute('data-palier-vise') === 'argent', { timeout: ATTENTE });
      assert.notStrictEqual(await corps(etu.page), avant, 'couleur changée');
      await attendreTexte(etu.page, '.dv-rang-objectif-texte', /^Objectif : Argent IV$/, 'objectif affiché');
      const etat = (await E.lire('devoir_rang/' + CLASSE + '_' + etudiant.id)).donnees;
      assert.strictEqual(etat.objectif && (etat.objectif.index !== undefined ? etat.objectif.index : etat.objectif), 8, 'objectif enregistré');
    });

    await test('rang : entrée dans une évaluation — l\'attribut data-palier-vise est retiré', async () => {
      const c = await E.appeler('createSession', { titre: 'Évaluation sans couleur', classe_id: CLASSE, exercice_ids: ctx.exercices.map((x) => x.id) }, jeton);
      assert.ok(c.ok, c.message);
      evaluationId = c.resultat.session_id;
      const o = await E.appeler('updateSession', { session_id: evaluationId, action: 'ouvrir' }, jeton);
      assert.ok(o.ok, o.message);
      assert.ok((await E.appeler('updateSession', { session_id: evaluationId, action: 'lancer' }, jeton)).ok);
      assert.strictEqual(await corps(etu.page), 'argent');
      // Même page, sans rechargement : premier écran, puis Évaluation.
      await etu.page.click('#dv-td-pas-moi');
      await etu.page.waitForSelector('#dv-td-retour-code', { timeout: ATTENTE });
      await etu.page.click('#dv-td-retour-code');
      await etu.page.waitForSelector('#dv-td-retour-accueil', { timeout: ATTENTE });
      await etu.page.click('#dv-td-retour-accueil');
      await etu.page.waitForSelector('#de-entree-evaluation', { timeout: ATTENTE });
      await etu.page.click('#de-entree-evaluation');
      await etu.page.waitForSelector('.de-classe[data-id="' + CLASSE + '"]', { timeout: ATTENTE });
      await etu.page.click('.de-classe[data-id="' + CLASSE + '"]');
      await etu.page.waitForSelector('#de-code', { timeout: ATTENTE });
      await etu.page.type('#de-code', o.resultat.code);
      // Couleur restée d'un écran précédent : l'entrée dans l'évaluation la retire quand même.
      await etu.page.evaluate(() => document.body.setAttribute('data-palier-vise', 'argent'));
      await etu.page.click('#de-valider-code');
      await etu.page.waitForSelector('.de-nom[data-id="' + etudiant.id + '"]', { timeout: ATTENTE });
      await etu.page.click('.de-nom[data-id="' + etudiant.id + '"]');
      await etu.page.waitForSelector('#de-confirmer', { timeout: ATTENTE });
      await etu.page.click('#de-confirmer');
      await etu.page.waitForSelector('.de-champ', { timeout: ATTENTE });
      assert.strictEqual(await corps(etu.page), null, 'évaluation neutre : aucune couleur de palier');
      assert.strictEqual(await etu.page.$('.dv-rang-widget'), null);
      await etu.contexte.close();
      contextes.splice(contextes.indexOf(etu.contexte), 1);
    });

    await test('rang : promotion — Argent I à 100 PS (événements écrits), « Lancer ma promo vers Or » ouvre « Promotion vers Or · essai 1/3 »', async () => {
      // Promotion vers l'Or : niveau 4, hors de la liste (décision Q1) ; la banque de démonstration
      // n'a que des exercices de niveau 1 : un exercice de niveau 4 est ajouté pour la rubrique.
      const Moteur = require('../js/devoir/devoirEngine.js');
      const modele = require('./lib/devoir-demo.js').EXERCICES[0];
      await E.ecrire('devoir_exercices/' + ID_N4, Object.assign({}, Moteur.pourStockage(Object.assign({}, modele, { id: ID_N4, titre: 'Promotion — niveau 4', difficulte: 4 })),
        { actif: true, created_at: new Date(), updated_at: new Date() }));
      const dispo = await E.appeler('rankAdmin', { action: 'disponibilite', classe_id: CLASSE, chapitre: '01' }, jeton);
      assert.ok(dispo.ok && dispo.resultat.disponibilite[4] >= 1, 'banque : au moins un exercice de niveau 4 — ' + JSON.stringify(dispo));
      // 15 exercices réussis (S = 1), dans la saison ouverte : la porte de l'Or (le rejeu bloque à 100 PS).
      const maintenant = Date.now();
      for (let i = 0; i < 15; i++) {
        await E.ecrire('devoir_rang_evenements/e2e-rang-' + promu.id + '-' + i, {
          classe_id: CLASSE, etudiant_id: promu.id, session_id: sessionId, copie_id: 'e2e-rang-' + promu.id + '-' + i, exercice_id: 'demo-loi-ohm',
          chapitre: '01', difficulte: 2, case_id: 'ch01_2', b_au_moment: 1000, s: 1, source: 'finale', vide: false, promo: null, annule: false,
          rendue_a: new Date(maintenant - 2000 + i), cree_a: new Date(), maj_a: new Date()
        });
      }
      // Sans rejeu, devoir_rang ne bouge pas : « Recalculer la classe » côté serveur.
      const r = await E.appeler('rankAdmin', { action: 'rejouer', classe_id: CLASSE }, jeton);
      assert.ok(r.ok, r.message);
      const etat = (await E.lire('devoir_rang/' + CLASSE + '_' + promu.id)).donnees;
      assert.deepStrictEqual([etat.saison.index, etat.saison.ps], [11, 100], 'contrôle : Argent I à 100 PS');
      const p = await entrerTd(ctx.navigateur, promu);
      contextes.push(p.contexte);
      await p.page.waitForSelector('.dv-rang-widget .dv-rang-promo-lancer', { timeout: ATTENTE });
      assert.strictEqual(await texte(p.page, '.dv-rang-widget .dv-rang-libelle'), 'Argent I · 100 PS');
      assert.strictEqual(await texte(p.page, '.dv-rang-promo-lancer'), 'Lancer ma promo vers Or');
      assert.ok(/Votre promo vous attend/.test(await texte(p.page, '.dv-rang-promo-etat')));
      await p.page.click('.dv-rang-promo-lancer');
      await p.page.waitForSelector('.dv-rang-confirmation .de-confirmation', { timeout: ATTENTE });
      assert.ok(/^3 exercices de niveau 4 au maximum, 2 réussites pour passer\./.test(await texte(p.page, '.dv-rang-confirmation .de-confirmation p')));
      await capture(p.page, 'rang-promo-confirmation');
      await p.page.click('.dv-rang-promo-confirmer');
      await p.page.waitForSelector('.de-champ[data-bloc="reponse"]', { timeout: ATTENTE });
      await attendreTexte(p.page, '.de-onglet.active', /^Promotion vers Or · essai 1\/3$/, 'titre de la copie de promotion');
      const copie = (await E.chercher('devoir_copies', 'etudiant_id', promu.id)).docs.find((c) => c.promo);
      assert.ok(copie, 'copie de promotion créée');
      assert.deepStrictEqual([copie.promo.palier_vise, copie.promo.essai, copie.promo.niveau], ['or', 1, 4]);
      const prive = (await E.lire('devoir_copies_prive/' + copie._id)).donnees;
      assert.strictEqual(prive.attributions[copie.attributions[0].id].exercice_id, ID_N4, 'exercice de niveau 4, hors de la liste');
      await capture(p.page, 'rang-promo-copie');
    });

    await test('rang : classe éteinte (onglet Rangs) — ni widget, ni couleur, ni bandeau', async () => {
      await cliquerEnDirect(prof, '#dv-ent-adm-onglet-rangs');
      await cliquerEnDirect(prof, '#dv-rang-adm-eteindre');
      await attendreTexte(prof, '#dv-rang-adm .dv-rang-adm-interrupteur', /Rangs pour cette classe : éteints/, 'classe éteinte');
      assert.strictEqual((await E.lire('devoir_config/rangs')).donnees.classes[CLASSE].actif, false);
      const x = await entrerTd(ctx.navigateur, etudiant);
      contextes.push(x.contexte);
      await x.page.waitForSelector('.dv-ent-liste .dv-ent-lancer[data-session="' + sessionId + '"]', { timeout: ATTENTE });
      assert.strictEqual(await x.page.$('.dv-rang-widget'), null, 'aucun widget');
      assert.strictEqual(await corps(x.page), null, 'aucune couleur');
      await x.page.click('.dv-ent-lancer[data-session="' + sessionId + '"]');
      await x.page.waitForSelector('.de-champ[data-bloc="reponse"]', { timeout: ATTENTE });
      assert.strictEqual(await corps(x.page), null);
      await remplir(x.page, 'reponse', 'Rangs éteints : rien du jeu ne doit paraître.');
      await x.page.evaluate(() => document.activeElement && document.activeElement.blur());
      await attendreEnregistre(x.page);
      await rendreExercice(x.page);
      // Écran de comparaison affiché (c'est lui qui poserait le bandeau), puis la copie notée par la
      // fausse IA : classe éteinte, aucun événement de rang n'est écrit.
      await x.page.waitForSelector('#dv-ent-retour', { timeout: ATTENTE });
      assert.strictEqual(await x.page.$('#dv-rang-bandeau, .dv-rang-bandeau, .dv-rang-widget'), null, 'aucun bandeau');
      const rendue = (await E.chercher('devoir_copies', 'session_id', sessionId)).docs
        .filter((c) => c.etudiant_id === etudiant.id && c.statut === 'rendue').sort((a, b) => b.rang - a.rang)[0];
      assert.ok(rendue, 'copie rendue');
      let notee = false;
      for (let i = 0; i < 240 && !notee; i++) {
        const pr = await E.lire('devoir_copies_prive/' + rendue._id);
        notee = !!(pr.ok && pr.donnees.correction && typeof pr.donnees.correction.note_estimee === 'number');
        if (!notee) await E.attendre(250);
      }
      assert.ok(notee, 'copie notée par la fausse IA');
      assert.strictEqual((await E.lire('devoir_rang_evenements/' + rendue._id)).ok, false, 'classe éteinte : aucun événement de rang');
      assert.strictEqual(await corps(x.page), null);
      await x.page.click('#dv-ent-retour');
      await x.page.waitForSelector('.dv-ent-liste', { timeout: ATTENTE });
      assert.strictEqual(await x.page.$('.dv-rang-widget'), null, 'toujours aucun widget');
      await capture(x.page, 'rang-eteint');
    });
  } finally {
    // La classe de démonstration revient à son état d'origine, quoi qu'il arrive : éteinte, saison
    // fermée, entraînement et évaluation fermés, exercice de niveau 4 retiré de la banque.
    const essayer = async (quoi, f) => { try { await f(); } catch (e) { console.error('    [rang : remise en état] ' + quoi + ' : ' + e.message); } };
    for (const c of contextes) await essayer('contexte', () => c.close());
    if (saisonId) await essayer('saison', () => E.appeler('manageRankSeason', { action: 'fermer', classe_id: CLASSE, saison_id: saisonId }, jeton));
    await essayer('interrupteur', async () => {
      const r = await E.appeler('rankAdmin', { action: 'interrupteur', classe_id: CLASSE, actif: false }, jeton);
      if (!r.ok) throw new Error(r.message);
    });
    for (const id of [sessionId, evaluationId]) if (id) await essayer('séance ' + id, () => E.appeler('updateSession', { session_id: id, action: 'fermer' }, jeton));
    await essayer('exercice de niveau 4', () => E.supprimer('devoir_exercices/' + ID_N4));
    if (prof) await essayer('panneau', async () => { await cliquerTexte(prof, '.dv-subtab', 'Évaluations'); });
  }
}

// Données des étudiants (décision de Dylan du 2026-12-10) : supprimer un étudiant, puis une classe
// entière, depuis le sous-onglet Classes, en tapant le nom pour confirmer.
async function suiteDonnees(test, ctx) {
  console.log('Données des étudiants — supprimer un étudiant, puis la classe, depuis l\'onglet Classes');
  const jeton = ctx.profCompte.jeton;
  const maintenant = new Date();
  const NOM_CLASSE = 'Classe à effacer';
  await E.ecrire('devoir_classes/classe-e2e-efface', { nom: NOM_CLASSE, annee_scolaire: '2026-2027', code_td: 'EFFACE', etudiants: [
    { id: 'etu-x1', nom: 'Xavier X.', actif: true }, { id: 'etu-x2', nom: 'Yasmine Y.', actif: true }], created_at: maintenant, updated_at: maintenant });
  // Un TD de la classe, une copie rendue pour chacun.
  const tdId = require('./fixtures/devoir-td/lot-mini.json').id;
  const c = await E.appeler('createSession', { type: 'td', td_id: tdId, classe_id: 'classe-e2e-efface', titre: 'TD à effacer' }, jeton);
  assert.ok(c.ok, c.message);
  const sessionId = c.resultat.session_id;
  assert.ok((await E.appeler('updateSession', { session_id: sessionId, action: 'ouvrir' }, jeton)).ok);
  const copies = {};
  for (const id of ['etu-x1', 'etu-x2']) {
    const u = await E.connexionAnonyme();
    const r = await E.appeler('startTdCopy', { session_id: sessionId, etudiant_id: id }, u.jeton);
    assert.ok(r.ok, r.message);
    copies[id] = r.resultat.copie_id;
    assert.strictEqual((await E.appeler('submitCopy', { copie_id: copies[id] }, u.jeton)).resultat.statut, 'rendue');
  }
  let prof;
  const repondre = (page, reponse) => page.evaluate((rep) => { window.__question = ''; window.prompt = (q) => { window.__question = q; return rep; }; }, reponse);
  const ouvrirClasses = async () => {
    // La classe est créée directement dans Firestore : un panneau déjà ouvert (run complet) relit la liste.
    await prof.evaluate(async () => { DevoirAdmin._classes = await DevoirStore.listClasses(); });
    await cliquerTexte(prof, '.dv-subtab', 'Classes');
    await prof.waitForFunction((nom) => Array.from(document.querySelectorAll('.dv-carte-titre')).some((t) => t.textContent.trim() === nom), { timeout: ATTENTE }, NOM_CLASSE);
  };
  const cliquerDansCarte = (selecteur) => prof.evaluate((nom, sel) => {
    const carte = Array.from(document.querySelectorAll('.dv-carte')).find((x) => x.querySelector('.dv-carte-titre').textContent.trim() === nom);
    carte.querySelector(sel).click();
  }, NOM_CLASSE, selecteur);

  await test('données : un étudiant enregistré se supprime avec ses données ; un nom tout juste ajouté se retire', async () => {
    prof = ctx.prof || await ouvrirPanneauDevoirs(ctx.navigateur);
    ctx.prof = prof;
    await ouvrirClasses();
    await cliquerDansCarte('.ap-save-btn');
    await prof.waitForSelector('.dv-supprimer-etudiant[data-etudiant="etu-x1"]', { timeout: ATTENTE });
    // Un nom ajouté mais pas encore enregistré n'a pas de données : simple « Retirer ».
    await prof.type('#dv-ajout-noms', 'Zoé Z.');
    await cliquerTexte(prof, '.dv-btn-secondaire', 'Ajouter à la liste');
    await prof.waitForFunction(() => Array.from(document.querySelectorAll('.dv-table tbody tr')).some((r) => r.querySelector('input').value === 'Zoé Z.' && /Retirer/.test(r.textContent)), { timeout: ATTENTE });
    assert.ok(/« Supprimer ses données » l'efface définitivement/.test(await texte(prof, '.dv-editeur')), 'aide affichée');
    // Le nom seul ne suffit pas : il faut taper « supprimer Xavier X. ».
    await repondre(prof, 'Xavier X.');
    await prof.click('.dv-supprimer-etudiant[data-etudiant="etu-x1"]');
    await attendreToast(prof, /^Vous n'avez pas tapé « supprimer Xavier X\. » : rien n'a été supprimé\.$/, 'nom seul');
    assert.ok((await E.lire('devoir_copies/' + copies['etu-x1'])).ok, 'copie gardée');
    // Bonne saisie : l'étudiant et sa copie partent ; Zoé, pas encore enregistrée, reste dans l'éditeur.
    await repondre(prof, 'supprimer Xavier X.');
    await prof.click('.dv-supprimer-etudiant[data-etudiant="etu-x1"]');
    await attendreToast(prof, /^« Xavier X\. » supprimé avec ses données \(1 copie\)\.$/, 'suppression de l\'étudiant');
    const question = await prof.evaluate(() => window.__question);
    assert.ok(/^Supprimer « Xavier X\. » et toutes ses données \?/.test(question) && /Pour confirmer, tapez : supprimer Xavier X\.$/.test(question), question);
    await prof.waitForFunction(() => !document.querySelector('.dv-supprimer-etudiant[data-etudiant="etu-x1"]'), { timeout: ATTENTE });
    const noms = await prof.$$eval('.dv-table tbody tr input.dv-input', (l) => l.map((i) => i.value));
    assert.deepStrictEqual(noms, ['Yasmine Y.', 'Zoé Z.'], 'éditeur à jour, ajout en cours gardé');
    assert.strictEqual((await E.lire('devoir_copies/' + copies['etu-x1'])).ok, false, 'copie de Xavier supprimée');
    assert.strictEqual((await E.lire('devoir_copies_prive/' + copies['etu-x1'])).ok, false, 'partie privée supprimée');
    assert.deepStrictEqual((await E.lire('devoir_classes/classe-e2e-efface')).donnees.etudiants.map((s) => s.id), ['etu-x2'], 'classe enregistrée sans Xavier');
    await cliquerTexte(prof, '.dv-btn-secondaire', 'Annuler');
  });

  await test('données : une classe se supprime avec ses données, une fois ses devoirs fermés', async () => {
    await ouvrirClasses();
    // « supprimer » sans le nom : rien ne part.
    await repondre(prof, 'supprimer');
    await cliquerDansCarte('.ap-reject-btn');
    await attendreToast(prof, /^Vous n'avez pas tapé « supprimer Classe à effacer » : rien n'a été supprimé\.$/, 'nom manquant');
    // TD encore ouvert : le serveur refuse et le nomme.
    await repondre(prof, 'supprimer ' + NOM_CLASSE);
    await cliquerDansCarte('.ap-reject-btn');
    await attendreToast(prof, /^Fermez d'abord ce devoir, toujours ouvert : « TD à effacer »\.$/, 'devoir ouvert');
    assert.ok((await E.lire('devoir_classes/classe-e2e-efface')).ok, 'classe gardée');
    const question = await prof.evaluate(() => window.__question);
    assert.ok(/^Supprimer la classe « Classe à effacer » et toutes ses données \?/.test(question) && /doivent d'abord être fermés/.test(question), question);
    // Fermé : tout part.
    assert.ok((await E.appeler('updateSession', { session_id: sessionId, action: 'fermer' }, jeton)).ok);
    await cliquerDansCarte('.ap-reject-btn');
    await attendreToast(prof, /^Classe « Classe à effacer » supprimée avec ses données \(1 devoir, 1 copie\)\.$/, 'suppression de la classe');
    await prof.waitForFunction((nom) => !Array.from(document.querySelectorAll('.dv-carte-titre')).some((t) => t.textContent.trim() === nom), { timeout: ATTENTE }, NOM_CLASSE);
    assert.strictEqual((await E.lire('devoir_classes/classe-e2e-efface')).ok, false, 'classe supprimée');
    assert.strictEqual((await E.lire('devoir_sessions/' + sessionId)).ok, false, 'TD supprimé');
    assert.strictEqual((await E.lire('devoir_copies/' + copies['etu-x2'])).ok, false, 'copie de Yasmine supprimée');
    assert.ok((await E.lire('devoir_classes/' + ctx.classe.id)).ok, 'la classe de démonstration reste');
  });
}

// ── Suivi en direct et anti-triche (2026-12-15) ──────────────────────────────────
// Faux plein écran (headless) : requestFullscreen / exitFullscreen simulés dans la page.
async function suiteDirect(test, ctx) {
  console.log('Suivi en direct et anti-triche — « Voir », saisie en rafale, plein écran, voile');
  if (!ctx.prof) ctx.prof = await ouvrirPanneauDevoirs(ctx.navigateur);
  const prof = ctx.prof;
  let sessionId, etu;
  const ligneIncidents = (nom, motif) => prof.waitForFunction((n, src) => {
    const tr = Array.from(document.querySelectorAll('.ds-table tbody tr')).find((r) => r.cells[0].textContent.trim() === n);
    return tr && new RegExp(src).test(tr.cells[5].textContent);
  }, { timeout: ATTENTE }, nom, motif.source);
  const journal = async () => {
    await prof.evaluate(() => { const j = document.querySelector('.ds-journal'); if (j) j.open = true; });
    return texte(prof, '.ds-journal');
  };

  await test('entrée : plein écran demandé au clic « Oui, c\'est moi », nom en filigrane, règles annoncées', async () => {
    await cliquerTexte(prof, '.dv-subtab', 'Évaluations');
    // Un tableau de bord ou une correction peut être resté ouvert : retour à la liste.
    for (let i = 0; i < 4; i++) {
      await prof.waitForFunction(() => document.querySelector('#dv-sessions .dv-toolbar, #dv-sessions .ds-retour'), { timeout: ATTENTE });
      if (await prof.$('#dv-sessions .dv-toolbar')) break;
      await cliquerEnDirect(prof, '#dv-sessions .ds-retour');
    }
    const code = await creerEtOuvrirSession(prof, 'Devoir suivi en direct', true, { classe: ctx.classe.nom });
    sessionId = (await E.lister('devoir_sessions')).docs.find((s) => s.titre === 'Devoir suivi en direct')._id;
    etu = await entrer(ctx.navigateur, code, ctx.classe.etudiants[3], false, { pleinEcran: true });
    assert.strictEqual(await etu.page.evaluate(() => window.__demandesPleinEcran), 1, 'une demande, au clic');
    assert.ok(await etu.page.evaluate(() => !!document.fullscreenElement), 'en plein écran');
    assert.strictEqual(await etu.page.$('#de-voile-ae'), null, 'aucun voile');
    const f = await etu.page.$eval('.de-enonce .de-filigrane', (el) => ({ texte: el.textContent, clic: getComputedStyle(el).pointerEvents, sel: getComputedStyle(el).userSelect }));
    assert.ok(f.texte.indexOf(etu.nom) === 0, 'filigrane : ' + f.texte.slice(0, 40));
    assert.deepStrictEqual([f.clic, f.sel], ['none', 'none']);
    const regles = await texte(etu.page, '#de-regles');
    assert.ok(/peut voir votre copie pendant l'épreuve/.test(regles) && /plein écran/.test(regles), regles);
  });

  await test('« Voir » : la copie en direct, mise à jour à chaque envoi sans nouveau clic', async () => {
    await composer(etu.page, { methode: 'Premier jet' });
    await cliquerEnDirect(prof, '.ds-voir-btn[data-etudiant="' + etu.id + '"]');
    await prof.waitForSelector('#ds-voir', { timeout: ATTENTE });
    await attendreTexte(prof, '#ds-voir', /Premier jet/, 'réponse dans le panneau');
    const panneau = await texte(prof, '#ds-voir');
    assert.ok(panneau.indexOf(etu.nom) !== -1 && /en cours/.test(panneau) && /dernier envoi à/.test(panneau), panneau.slice(0, 300));
    assert.ok(await prof.$('#ds-voir .ds-voir-ex--courant details.ds-voir-enonce:not([open])'), 'énoncé replié');
    await composer(etu.page, { methode: ' puis la suite' });
    await attendreTexte(prof, '#ds-voir', /Premier jet puis la suite/, 'panneau mis à jour');
    // Équation au fil du texte : rendue par KaTeX dans le panneau.
    await etu.page.evaluate(() => { DevoirEleve._majBloc(DevoirEleve._courant, 'unite', 'en $\\mathrm{W}$'); return DevoirEleve._envoyer(DevoirEleve._courant); });
    await prof.waitForFunction(() => !!document.querySelector('#ds-voir .ds-voir-ex--courant .dc-bloc-texte .katex'), { timeout: ATTENTE });
    assert.ok(await prof.$('#ds-voir'), 'le panneau reste ouvert pendant les reconstructions du tableau');
  });

  await test('saisie en rafale : signalée (tableau de bord, journal), la copie n\'est pas bloquée', async () => {
    const long = 'Texte apparu d\'un coup dans la réponse. '.repeat(5);
    await etu.page.$eval('.de-champ[data-bloc="calcul"]', curseurEnFin);
    await etu.page.keyboard.sendCharacter(long);
    const c = await attendreCopie(etu.id, sessionId, (x) => x.saisies_rafale === 1, 'saisie en rafale comptée');
    const ev = (await E.chercher('devoir_evenements', 'copie_id', c._id)).docs.filter((e) => e.type === 'saisie_rafale');
    assert.strictEqual(ev.length, 1);
    assert.ok(ev[0].caracteres >= 120 && /bloc « calcul »/.test(ev[0].detail), JSON.stringify(ev[0]));
    assert.strictEqual(c.changements_utilises || 0, 0, 'aucune sortie comptée');
    assert.ok((await valeurChamp(etu.page, 'calcul')).indexOf('Texte apparu') !== -1, 'le texte reste dans la réponse');
    await ligneIncidents(etu.nom, /1 saisie en rafale/);
    assert.ok(/saisie en rafale/.test(await journal()));
    // Frappe ordinaire au clavier : rien de plus.
    await composer(etu.page, { resultat: '42' });
    await E.attendre(500);
    assert.strictEqual((await copieDe(etu.id, sessionId)).saisies_rafale, 1);
  });

  await test('sortie du plein écran : écran « Revenir », comptée comme une sortie, rétablie au premier clic', async () => {
    await etu.page.evaluate(() => document.exitFullscreen());
    await etu.page.waitForSelector('#de-voile-ae[data-motif="plein_ecran"]', { timeout: ATTENTE });
    assert.ok(/Revenir en plein écran/.test(await texte(etu.page, '#de-voile-ae')));
    await attendreCopie(etu.id, sessionId, (x) => !!x.absence_depuis, 'absence constatée par le serveur');
    await E.attendre(2600);
    await etu.page.click('#de-voile-ae');
    await etu.page.waitForFunction(() => !!document.fullscreenElement && !document.getElementById('de-voile-ae'), { timeout: ATTENTE });
    const c = await attendreCopie(etu.id, sessionId, (x) => x.changements_utilises === 1, 'sortie comptée');
    const incident = (await E.chercher('devoir_evenements', 'copie_id', c._id)).docs.find((e) => e.incident);
    assert.deepStrictEqual([incident.type, incident.effet], ['plein_ecran', 'remplacement'], JSON.stringify(incident));
    await ligneIncidents(etu.nom, /1 sortie de page/);
    assert.ok(/sortie du plein écran/.test(await journal()));
  });

  await test('rechargement : écran « Revenir en plein écran », sans sortie comptée de plus', async () => {
    etu.page.on('dialog', (d) => d.accept());   // « Quitter la page ? » (épreuve surveillée)
    await etu.page.reload({ waitUntil: 'networkidle2' });
    await etu.page.waitForSelector('#de-voile-ae[data-motif="plein_ecran"]', { timeout: ATTENTE });
    await E.attendre(1500);
    let c = await copieDe(etu.id, sessionId);
    assert.deepStrictEqual([c.changements_utilises, c.absence_depuis], [1, null]);
    await etu.page.keyboard.press('Shift');   // première touche : plein écran redemandé
    await etu.page.waitForFunction(() => !!document.fullscreenElement && !document.getElementById('de-voile-ae'), { timeout: ATTENTE });
    await E.attendre(500);
    c = await copieDe(etu.id, sessionId);
    assert.strictEqual(c.changements_utilises, 1);
  });

  await test('page plus au premier plan : énoncé voilé, puis rendu au retour', async () => {
    await premierPlan(etu.page, false);
    const autre = await etu.contexte.newPage();
    await autre.goto('about:blank');
    await autre.bringToFront();
    await etu.page.waitForSelector('#de-voile-ae[data-motif="focus"]', { timeout: ATTENTE });
    assert.ok(/Énoncé masqué/.test(await texte(etu.page, '#de-voile-ae')));
    await etu.page.bringToFront();
    await premierPlan(etu.page, true);
    await etu.page.evaluate(() => window.focus());
    await autre.close();
    await etu.page.waitForFunction(() => !document.getElementById('de-voile-ae'), { timeout: ATTENTE });
  });

  await test('copie rendue : plein écran quitté ; l\'enseignant ferme le panneau', async () => {
    await rendre(etu.page);
    assert.strictEqual(await etu.page.evaluate(() => !!document.fullscreenElement), false);
    await cliquerEnDirect(prof, '#ds-voir .ds-voir-fermer');
    await prof.waitForFunction(() => !document.getElementById('ds-voir'), { timeout: ATTENTE });
    await E.appeler('updateSession', { session_id: sessionId, action: 'fermer' }, ctx.profCompte.jeton);
    await etu.contexte.close();
  });
}

// ── Suppression de plusieurs séances à la fois (2026-12-17) ──────────────────────
// Évaluations, séances de TD, entraînements : cases, « Tout sélectionner », une seule confirmation
// « supprimer N … » (accents indifférents) ; une séance ouverte n'a pas de case.
// ── Dossier type examen (2026-12-17) ────────────────────────────────────────
function dossierE2e(id) {
  return {
    id, titre: 'Dossier — musée de test', chapitre: '03', categorie: 'dossier', type: 'mixte', difficulte: 3, duree_estimee: 30, actif: true,
    parametres: [{ nom: 'PhiT', min: 200000, max: 240000, pas: 1000, unite: 'W', decimales: 0 }, { nom: 'S', min: 4000, max: 5000, pas: 50, unite: 'm²', decimales: 0 }],
    donnees_calculees: [
      { nom: 'Phi', expression: 'PhiT + 50000', unite: 'W', decimales: 0 },
      { nom: 'PhiHL', expression: 'Phi + 85000', unite: 'W', decimales: 0 },
      { nom: 'ratio', expression: '85000 / S', unite: 'W/m²', decimales: 1 }
    ],
    enonce_modele: '<p>Le musée de test ({{S}} m²) est rénové. <em>Comment dimensionner le chauffage ?</em></p><p><strong>DT1 : déperditions</strong></p><table><tr><th>Poste</th><th>Valeur</th></tr><tr><td>Transmission $\\Phi_T$</td><td>{{PhiT}} W</td></tr><tr><td>Relance</td><td>85 000 W</td></tr></table>',
    questions: [
      { type: 'calcul', enonce_modele: 'Calculer les déperditions totales $\\Phi$ (renouvellement d\'air : 50 000 W).', resultat: 'Phi', unite: 'W', etapes: ['$\\Phi = \\Phi_T + 50\\,000 = {{Phi}}$ W'] },
      { type: 'calcul', enonce_modele: 'En déduire la puissance à installer $\\Phi_{HL}$.', resultat: 'PhiHL', unite: 'W', etapes: ['$\\Phi_{HL} = {{PhiHL}}$ W'] },
      { type: 'calcul', enonce_modele: 'Calculer le ratio de relance par m².', resultat: 'ratio', unite: 'W/m²', etapes: ['{{ratio}} W/m²'] },
      { type: 'redige', enonce_modele: 'Comparer ce ratio aux 16 W/m² de la norme. Conclure.', elements: [{ id: 'e1', label: 'Comparaison', points: 50, attendu: 'ratio {{ratio}} supérieur à 16' }, { id: 'e2', label: 'Conclusion', points: 40, attendu: 'relance surdimensionnée' }], reponse_modele: 'Ratio {{ratio}} W/m².' }
    ],
    blocs_reponse: [], corrige: { etapes: [] }, medias: [], origine: { source: 'test', exercice: '1' },
    created_at: new Date(), updated_at: new Date()
  };
}

async function suiteDossier(test, ctx) {
  console.log('Dossier type examen dans le navigateur (création, onglet, questions et réponses entrelacées)');
  const ID = 'e2e-dossier-musee';
  assert.ok((await E.ecrire('devoir_exercices/' + ID, dossierE2e(ID))).ok, 'dossier semé');
  // Panneau (re)chargé après l'ajout : la banque chargée contient le dossier. Déjà connecté (autres
  // rubriques avant) : /connexion n'affiche plus le formulaire, on recharge seulement /admin.
  let prof;
  if (ctx.prof) {
    prof = ctx.prof;
    await prof.goto(E.URL_SITE + '/admin', { waitUntil: 'networkidle2' });
    await prof.evaluate(() => { const b = document.getElementById('consent-banner'); if (b) b.remove(); });
    await prof.waitForSelector('[data-tab="devoirs"]', { timeout: ATTENTE });
    await prof.click('[data-tab="devoirs"]');
  } else {
    prof = ctx.prof = await ouvrirPanneauDevoirs(ctx.navigateur);
  }
  let alice, sessionId;
  try {
    await test('dossier : le formulaire propose « 1 dossier par étudiant » et la séance le fige', async () => {
      await cliquerTexte(prof, '.dv-subtab', 'Évaluations');
      await prof.waitForSelector('#dv-sessions .dv-toolbar', { timeout: ATTENTE });
      const code = await creerEtOuvrirSession(prof, 'Devoir avec dossier', false, { chapitre: '03', n: 1, unique: true, dossier: true, classe: ctx.classe.nom });
      sessionId = (await E.lister('devoir_sessions')).docs.find((s) => s.titre === 'Devoir avec dossier')._id;
      assert.deepStrictEqual((await E.lire('devoir_sessions/' + sessionId)).donnees.dossiers, { ids: [ID], nb: 1 });
      alice = Object.assign(await nouvelEtudiant(ctx.navigateur), ctx.classe.etudiants[9]);
      await saisirCode(alice.page, code);
      assert.ok(/1 dossier d'examen · 1 exercice/.test(await texte(alice.page, '.de-carte .de-info')), await texte(alice.page, '.de-carte .de-info'));
      await alice.page.click('.de-nom[data-id="' + alice.id + '"]');
      await alice.page.waitForSelector('#de-confirmer', { timeout: ATTENTE });
      await alice.page.click('#de-confirmer');
      await alice.page.waitForSelector('#de-attente-nom', { timeout: ATTENTE });
      await lancerEpreuve(prof);
    });
    await test('dossier : onglet « Dossier d\'examen », contexte et DT, chaque question au-dessus de sa réponse, rien du corrigé', async () => {
      await alice.page.waitForSelector('.de-onglet--dossier', { timeout: ATTENTE });
      const onglets = await alice.page.$$eval('.de-onglet', (l) => l.map((o) => o.textContent.replace(/\s+/g, ' ').trim()));
      assert.deepStrictEqual(onglets.filter((t) => t !== 'Questions de cours'), ['Dossier d\'examen', 'Exercice 1']);
      await alice.page.click('.de-onglet--dossier');
      await alice.page.waitForSelector('.de-champ[data-bloc="q4"]', { timeout: ATTENTE });
      assert.ok(await alice.page.$('.de-enonce-texte table'), 'DT en tableau dans l\'énoncé');
      // Ordre : question 1, cadre q1, question 2, cadre q2…
      const ordre = await alice.page.$$eval('.de-reponse .de-dossier-question, .de-reponse .de-champ[data-bloc]', (l) => l.map((x) => x.classList.contains('de-dossier-question') ? 'Q' : x.getAttribute('data-bloc')));
      assert.deepStrictEqual(ordre.filter((x, i) => i === 0 || x !== ordre[i - 1]), ['Q', 'q1', 'Q', 'q2', 'Q', 'q3', 'Q', 'q4']);
      assert.ok(/Comparer ce ratio/.test(await texte(alice.page, '.de-reponse')));
      const html = await alice.page.content();
      assert.ok(!/barème|bareme|attendu|relance surdimensionnée/i.test(html), 'ni barème ni élément attendu dans la page');
      await capture(alice.page, 'dossier-etudiant');
    });
    await test('dossier : réponses enregistrées question par question, rendu, barème papier privé (18 points plafonnés à 6)', async () => {
      await composer(alice.page, { q1: 'Phi = PhiT + 50000 W', q4: 'Le ratio dépasse 16 W/m² : la relance est surdimensionnée.' });
      const c = await copieDe(alice.id, sessionId);
      const dos = c.attributions.find((a) => a.dossier);
      assert.ok(/PhiT/.test(c.reponses[dos.id].blocs.q1) && /surdimensionnée/.test(c.reponses[dos.id].blocs.q4));
      const pa = (await E.lire('devoir_copies_prive/' + c._id)).donnees.attributions[dos.id];
      // Barème papier : 3 calculs × 5 + 2 éléments × 1 + choix des données 1 = 18, plafonné à 6 dans la note.
      assert.strictEqual(pa.bareme.reduce((t, x) => t + x.points, 0), 18);
      assert.ok(pa.bareme.every((x) => x.echelle) && pa.plafond === 6, JSON.stringify({ plafond: pa.plafond }));
      await rendre(alice.page);
    });
  } finally {
    await E.supprimer('devoir_exercices/' + ID);
    if (alice) await alice.contexte.close();
  }
}

async function suiteSelection(test, ctx) {
  console.log('Sélection — supprimer plusieurs devoirs, séances de TD et entraînements');
  const prof = ctx.prof || await ouvrirPanneauDevoirs(ctx.navigateur);
  ctx.prof = prof;
  const base = { classe_id: ctx.classe.id, classe_nom: ctx.classe.nom, etudiants: [], exercice_ids: [], exercices_par_etudiant: 1, duree_minutes: 60, regles: { sorties: 'libres', collage: 'permis', copie_enonce: 'bloquee' } };
  const seances = [
    { id: 'sel-eval-1', type: 'evaluation', statut: 'terminee', titre: 'Sélection — devoir A' },
    { id: 'sel-eval-2', type: 'evaluation', statut: 'archivee', titre: 'Sélection — devoir B' },
    { id: 'sel-eval-3', type: 'evaluation', statut: 'ouverte', titre: 'Sélection — devoir ouvert', code: 'SELOUV' },
    { id: 'sel-td-1', type: 'td', statut: 'terminee', titre: 'Sélection — TD A', td: { id: 'td-x', version: '1' } },
    { id: 'sel-td-2', type: 'td', statut: 'terminee', titre: 'Sélection — TD B', td: { id: 'td-x', version: '1' } },
    { id: 'sel-ent-1', type: 'entrainement', statut: 'terminee', titre: 'Sélection — entraînement A' },
    { id: 'sel-ent-2', type: 'entrainement', statut: 'terminee', titre: 'Sélection — entraînement B' }
  ];
  for (let i = 0; i < seances.length; i++) {
    const s = seances[i];
    await E.ecrire('devoir_sessions/' + s.id, Object.assign({}, base, s, { created_at: new Date(Date.now() + i * 1000), updated_at: new Date() }));
  }
  // Une copie rendue du devoir A : effacée avec lui.
  await E.ecrire('devoir_copies/sel-eval-1_etu', { session_id: 'sel-eval-1', etudiant_id: ctx.classe.etudiants[0].id, nom: ctx.classe.etudiants[0].nom, statut: 'rendue', attributions: [], reponses: {} });
  const existe = async (id) => (await E.lire('devoir_sessions/' + id)).ok;
  const bouton = (g) => texte(prof, '#dv-sel-supprimer-' + g);

  await test('sélection : évaluations — cases sur les devoirs fermés seulement, compteur, mauvaise confirmation refusée', async () => {
    await cliquerTexte(prof, '.dv-subtab', 'TD');
    await cliquerTexte(prof, '.dv-subtab', 'Évaluations');
    await prof.waitForSelector('.dv-carte[data-session="sel-eval-1"] .dv-sel-case input', { timeout: ATTENTE });
    assert.strictEqual(await prof.$('.dv-carte[data-session="sel-eval-3"] .dv-sel-case input'), null, 'pas de case sur un devoir ouvert');
    assert.strictEqual(await bouton('eval'), 'Supprimer la sélection (0)');
    assert.ok(await prof.$eval('#dv-sel-supprimer-eval', (b) => b.disabled), 'bouton grisé sans sélection');
    await prof.click('.dv-carte[data-session="sel-eval-1"] .dv-sel-case input');
    await prof.click('.dv-carte[data-session="sel-eval-2"] .dv-sel-case input');
    assert.strictEqual(await bouton('eval'), 'Supprimer la sélection (2)');
    await capture(prof, 'selection-evaluations');
    await prof.evaluate(() => { window.prompt = () => 'supprimer'; });
    await prof.click('#dv-sel-supprimer-eval');
    await attendreToast(prof, /^Vous n'avez pas tapé « supprimer 2 devoirs » : rien n'a été supprimé\.$/, 'confirmation incomplète');
    assert.ok(await existe('sel-eval-1') && await existe('sel-eval-2'), 'rien de supprimé');
  });

  await test('sélection : évaluations — « supprimer 2 devoirs » efface les deux devoirs et leurs copies, pas le devoir ouvert', async () => {
    await prof.evaluate(() => { window.__question = ''; window.prompt = (q) => { window.__question = q; return 'Supprimer  2 devoirs '; }; });
    await prof.click('#dv-sel-supprimer-eval');
    await attendreToast(prof, /^2 devoirs supprimés\.$/, 'suppression groupée');
    const q = await prof.evaluate(() => window.__question);
    assert.ok(/^Supprimer définitivement 2 devoirs \?/.test(q) && /Sélection — devoir A/.test(q) && /Sélection — devoir B/.test(q), q);
    await prof.waitForFunction(() => !document.querySelector('.dv-carte[data-session="sel-eval-1"]'), { timeout: ATTENTE });
    assert.strictEqual(await existe('sel-eval-1'), false);
    assert.strictEqual(await existe('sel-eval-2'), false);
    assert.strictEqual(await existe('sel-eval-3'), true, 'devoir ouvert intact');
    assert.deepStrictEqual((await E.chercher('devoir_copies', 'session_id', 'sel-eval-1')).docs, [], 'copie effacée');
  });

  await test('sélection : séances de TD — « Tout sélectionner », confirmation sans accents', async () => {
    await cliquerTexte(prof, '.dv-subtab', 'TD');
    await prof.waitForSelector('#dv-sel-tout-td', { timeout: ATTENTE });
    await prof.click('#dv-sel-tout-td');
    const cochees = await prof.$$eval('.dv-sel-case input[data-groupe="td"]', (l) => l.filter((c) => c.checked).length);
    assert.ok(cochees >= 2, cochees + ' séance(s) cochée(s)');
    // Seules les séances de ce test sont gardées dans la sélection.
    await prof.$$eval('.dv-sel-case input[data-groupe="td"]', (l) => l.forEach((c) => {
      if (!/^sel-td-/.test(c.getAttribute('data-id'))) { c.checked = false; c.dispatchEvent(new Event('change')); }
    }));
    assert.strictEqual(await bouton('td'), 'Supprimer la sélection (2)');
    await capture(prof, 'selection-td');
    await prof.evaluate(() => { window.prompt = () => 'supprimer 2 seances'; });
    await prof.click('#dv-sel-supprimer-td');
    await attendreToast(prof, /^2 séances supprimées\.$/, 'séances supprimées');
    await prof.waitForFunction(() => !document.querySelector('.dv-carte[data-session="sel-td-1"]'), { timeout: ATTENTE });
    assert.strictEqual(await existe('sel-td-1'), false);
    assert.strictEqual(await existe('sel-td-2'), false);
  });

  await test('sélection : entraînements — une seule case cochée, « supprimer 1 entraînement »', async () => {
    await prof.waitForSelector('.dv-carte[data-session="sel-ent-1"] .dv-sel-case input', { timeout: ATTENTE });
    await prof.click('.dv-carte[data-session="sel-ent-1"] .dv-sel-case input');
    assert.strictEqual(await bouton('ent'), 'Supprimer la sélection (1)');
    await prof.evaluate(() => { window.prompt = () => 'supprimer 1 entrainement'; });
    await prof.click('#dv-sel-supprimer-ent');
    await attendreToast(prof, /^1 entraînement supprimé\.$/, 'entraînement supprimé');
    await prof.waitForFunction(() => !document.querySelector('.dv-carte[data-session="sel-ent-1"]'), { timeout: ATTENTE });
    assert.strictEqual(await existe('sel-ent-1'), false);
    assert.strictEqual(await existe('sel-ent-2'), true, 'l\'autre entraînement reste');
  });
  // Ménage : les séances restantes du test ne gênent pas les autres rubriques.
  await E.supprimer('devoir_sessions/sel-eval-3');
  await E.supprimer('devoir_sessions/sel-ent-2');
}

async function lancer() {
  const cadre = E.cadre();
  const etat = cadre.etat;
  let ctxDiagnostic = null;
  const test = async (nom, fn) => {
    const avant = etat.echecs;
    await cadre.test(nom, fn);
    if (etat.echecs > avant && ctxDiagnostic) await diagnostic(ctxDiagnostic);
  };
  await E.toutEffacer();
  const semis = await E.semer();
  const navigateur = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const fausseIa = require('./lib/devoir-fausse-ia.js');
  const serveurIa = fausseIa.demarrer();
  const ctx = { navigateur, classe: semis.classe, exercices: semis.exercices, profCompte: semis.prof, fausseIa };
  ctxDiagnostic = ctx;
  try {
    // DEVOIR_E2E_SEULE=td : la seule rubrique TD (mise au point rapide ; elle ne dépend pas des autres).
    // DEVOIR_E2E_SEULE=equation : le seul mode équation des évaluations.
    // DEVOIR_E2E_SEULE=cours : les seules questions de cours (création, onglet, banque).
    // DEVOIR_E2E_SEULE=reveil : le seul réveil anticipé des fonctions de l'étudiant.
    // DEVOIR_E2E_SEULE=regles : les seules règles anti-triche par devoir.
    // DEVOIR_E2E_SEULE=auto : la seule pré-correction automatique et la relecture sur téléphone.
    // DEVOIR_E2E_SEULE=entrainement : le seul entraînement en continu (espace TD).
    // DEVOIR_E2E_SEULE=donnees : la seule suppression d'un étudiant et d'une classe (onglet Classes).
    // DEVOIR_E2E_SEULE=rang : les seuls rangs de l'entraînement (widget, bandeau de gain, objectif,
    //   promotion, classe éteinte) ; la classe de démonstration est rendue éteinte à la fin.
    // Plusieurs rubriques : DEVOIR_E2E_SEULE=td,auto
    const seules = (process.env.DEVOIR_E2E_SEULE || '').split(',').filter(Boolean);
    const seule = seules.length > 0;
    const veut = (nom) => !seules.length || seules.indexOf(nom) !== -1;
    if (veut('reveil')) await suiteReveil(test, ctx);
    // DEVOIR_E2E_SEULE=mvp : les seuls passage complet (MVP-2), anti-triche (MVP-3) et relecture
    // des copies au barème papier (MVP-4, copie à rendre comprise).
    if (!seule || veut('mvp')) {
      await suiteMvp2(test, ctx);
      await suiteMvp3(test, ctx);
    }
    if (veut('regles')) await suiteRegles(test, ctx);
    if (!seule || veut('mvp')) await suiteMvp4(test, ctx);
    // DEVOIR_E2E_SEULE=mvp,redige : questions rédigées et suivi en plus (après MVP-4, dont elles dépendent).
    if (!seule || veut('redige')) await suiteRedige(test, ctx);
    if (veut('equation')) await suiteEquation(test, ctx);
    if (veut('cours')) await suiteCours(test, ctx);
    if (veut('td')) {
      await suiteTd(test, ctx);
      await suiteTdEnseignant(test, ctx);
    }
    if (veut('auto')) await suiteAuto(test, ctx);
    // DEVOIR_E2E_SEULE=mobile : la seule page de correction au pouce sur téléphone (2026-12-19).
    if (veut('mobile')) await suiteMobile(test, ctx);
    if (veut('entrainement')) await suiteEntrainement(test, ctx);
    if (veut('rang')) await suiteRang(test, ctx);
    if (veut('donnees')) await suiteDonnees(test, ctx);
    // DEVOIR_E2E_SEULE=direct : le seul suivi en direct et anti-triche du 2026-12-15 (« Voir »,
    // saisie en rafale, plein écran, voile).
    if (veut('direct')) await suiteDirect(test, ctx);
    // DEVOIR_E2E_SEULE=selection : la seule suppression de plusieurs séances à la fois (2026-12-17).
    if (veut('selection')) await suiteSelection(test, ctx);
    // DEVOIR_E2E_SEULE=dossier : le seul dossier type examen (2026-12-17).
    if (veut('dossier')) await suiteDossier(test, ctx);
  } finally {
    await navigateur.close();
    serveurIa.close();
  }
  return etat;
}

module.exports = { lancer };
