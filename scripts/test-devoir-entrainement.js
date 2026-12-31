// Tests du moteur pur de l'entraînement en continu (js/devoir/devoirEntrainement.js).
// Usage : node scripts/test-devoir-entrainement.js
const assert = require('assert');
global.DevoirOutils = require('../js/devoir/devoirOutils.js');   // fonctions communes (esc, ms, fr, duree…)
const M = require('../js/devoir/devoirEntrainement.js');

let passes = 0;
function test(nom, fn) {
  try { fn(); passes++; console.log('  ok  ' + nom); }
  catch (e) { console.error('  ÉCHEC  ' + nom + '\n        ' + e.message); process.exitCode = 1; }
}
const eq = assert.deepStrictEqual;

const banque = [
  { id: 'c05-d', chapitre: '05', difficulte: 3, enonce_modele: 'Calculer.' },
  { id: 'c05-a', chapitre: '05', difficulte: 1, enonce_modele: 'Calculer.' },
  { id: 'c05-sans', chapitre: '05', enonce_modele: 'Sans difficulté renseignée.' },
  { id: 'c05-zero', chapitre: '05', difficulte: 0, enonce_modele: 'Difficulté 0.' },
  { id: 'c05-dur', chapitre: '05', difficulte: 4, enonce_modele: 'Trop difficile.' },
  { id: 'c05-inactif', chapitre: '05', difficulte: 2, actif: false, enonce_modele: 'Retiré.' },
  { id: 'c05-papier', chapitre: '05', difficulte: 2, enonce_modele: 'Le diagramme est fourni sur papier.' },
  { id: 'c06-b', chapitre: '06', difficulte: 2, enonce_modele: 'Autre chapitre.' },
  { id: 'c05-cours', chapitre: '05', difficulte: 1, categorie: 'cours', enonce_modele: 'Question de cours.' }
];

test('DIFFICULTE_MAX vaut 3 (facile 1–2 et moyen 2–3)', () => {
  eq(M.DIFFICULTE_MAX, 3);
});

test('surPapier : énoncé « fourni sur papier »', () => {
  eq(M.surPapier({ enonce_modele: 'Le diagramme est fourni sur papier.' }), true);
  eq(M.surPapier({ enonce_modele: 'Calculer.' }), false);
  eq(M.surPapier({}), false);
});

test('candidats : chapitres choisis, actifs, difficulté 1 à 3 (absente = 1), hors papier et hors questions de cours, triés par id', () => {
  eq(M.candidats(banque, ['05']).map((x) => x.id), ['c05-a', 'c05-d', 'c05-sans', 'c05-zero']);
  eq(M.candidats(banque, ['05', '06']).map((x) => x.id), ['c05-a', 'c05-d', 'c05-sans', 'c05-zero', 'c06-b']);
  eq(M.candidats(banque, []).map((x) => x.id), []);
  eq(M.candidats(null, ['05']), []);
});

test('suivant : jamais un exercice fait ni un exercice désactivé ; null quand tout est fait', () => {
  const liste = ['a', 'b', 'c', 'd'];
  for (let i = 0; i < 50; i++) {
    const id = M.suivant(liste, ['a'], ['a', 'b', 'c'], Math.random);
    assert.ok(id === 'b' || id === 'c', 'tiré : ' + id);
  }
  eq(M.suivant(liste, ['a', 'b', 'c'], ['a', 'b', 'c'], Math.random), null);
  eq(M.suivant([], [], [], Math.random), null);
});

test('suivant : le tirage suit le générateur fourni', () => {
  const liste = ['a', 'b', 'c', 'd'];
  eq(M.suivant(liste, [], liste, () => 0), 'a');
  eq(M.suivant(liste, [], liste, () => 0.99), 'd');
  eq(M.suivant(liste, ['a'], liste, () => 0), 'b');
});

test('avancement : faits sur total ; un exercice désactivé non fait sort du total, fait il reste compté', () => {
  eq(M.avancement(['a', 'b', 'c'], [], ['a', 'b', 'c']), { faits: 0, total: 3 });
  eq(M.avancement(['a', 'b', 'c'], ['a'], ['a', 'b', 'c']), { faits: 1, total: 3 });
  eq(M.avancement(['a', 'b', 'c'], [], ['a', 'b']), { faits: 0, total: 2 });
  eq(M.avancement(['a', 'b', 'c'], ['c'], ['a', 'b']), { faits: 1, total: 3 });
  // Un exercice fait hors de la liste (remplacement par l'anti-triche) compte comme fait.
  eq(M.avancement(['a', 'b'], ['z'], ['a', 'b']), { faits: 1, total: 3 });
});

test('titre : un ou plusieurs chapitres, dans l\'ordre', () => {
  eq(M.titre(['05']), 'Entraînement — chapitre 05');
  eq(M.titre(['06', '05']), 'Entraînement — chapitres 05, 06');
  eq(M.titre([]), 'Entraînement');
});

// ── Corrigé après le rendu, tableau des notes (2026-12-10) ─────────────────────
test('numero : position fixe dans la liste figée (1 à N), null hors liste', () => {
  eq(M.numero(['a', 'b', 'c'], 'a'), 1);
  eq(M.numero(['a', 'b', 'c'], 'c'), 3);
  eq(M.numero(['a', 'b', 'c'], 'z'), null);
  eq(M.numero(null, 'a'), null);
});

test('exerciceDeCopie : l\'exercice retenu, les exercices écartés par l\'anti-triche à part', () => {
  const pv = { a1: { exercice_id: 'ex-1' }, a2: { exercice_id: 'ex-2' }, a3: { exercice_id: 'ex-3' } };
  eq(M.exerciceDeCopie([{ id: 'a1', statut: 'active' }], pv), { attribution_id: 'a1', exercice_id: 'ex-1', ecartes: [] });
  // Remplacé par l'anti-triche : le remplaçant est retenu, l'exercice d'origine est écarté.
  eq(M.exerciceDeCopie([{ id: 'a1', statut: 'invalidee' }, { id: 'a2', statut: 'active' }], pv), { attribution_id: 'a2', exercice_id: 'ex-2', ecartes: ['ex-1'] });
  // Incident annulé : l'exercice d'origine est rétabli, le remplaçant est écarté.
  eq(M.exerciceDeCopie([{ id: 'a1', statut: 'rendue' }, { id: 'a3', statut: 'remplacement_annule' }], pv), { attribution_id: 'a1', exercice_id: 'ex-1', ecartes: ['ex-3'] });
  eq(M.exerciceDeCopie([], pv), null);
  eq(M.exerciceDeCopie([{ id: 'a1' }], {}), { attribution_id: 'a1', exercice_id: null, ecartes: [] });
});

test('grille : une ligne par étudiant (ordre de la classe, puis partis), une case par exercice numéroté', () => {
  const liste = ['ex-1', 'ex-2', 'ex-3'];
  const etudiants = [{ id: 'durand', nom: 'Durand' }, { id: 'martin', nom: 'Martin' }];
  const copies = [
    { id: 's_martin_1', etudiant_id: 'martin', rang: 1, statut: 'rendue', attributions: [{ id: 'm1', statut: 'rendue' }] },
    { id: 's_martin_2', etudiant_id: 'martin', rang: 2, statut: 'rendue', attributions: [{ id: 'm2', statut: 'rendue' }] },
    { id: 's_durand_1', etudiant_id: 'durand', rang: 1, statut: 'rendue_auto', attributions: [{ id: 'd1', statut: 'rendue' }] },
    { id: 's_durand_2', etudiant_id: 'durand', rang: 2, statut: 'en_cours', attributions: [{ id: 'd2', statut: 'active' }] },
    { id: 's_parti_1', etudiant_id: 'parti', nom: 'Ancien', rang: 1, statut: 'rendue', attributions: [{ id: 'p1', statut: 'invalidee' }, { id: 'p2', statut: 'active' }] }
  ];
  const prives = {
    s_martin_1: { attributions: { m1: { exercice_id: 'ex-1' } }, correction: { statut: 'validee', note_finale: 14 } },
    s_martin_2: { attributions: { m2: { exercice_id: 'ex-3' } }, correction: { statut: 'validee', note_finale: 11.5 } },
    s_durand_1: { attributions: { d1: { exercice_id: 'ex-1' } }, correction: { statut: 'pre_corrigee', note_finale: null } },
    s_durand_2: { attributions: { d2: { exercice_id: 'ex-2' } } },
    s_parti_1: { attributions: { p1: { exercice_id: 'ex-2' }, p2: { exercice_id: 'ex-3' } }, correction: { statut: 'validee', note_finale: 9 } }
  };
  const g = M.grille(etudiants, copies, prives, liste);
  eq(g.map((l) => l.etudiant.nom), ['Durand', 'Martin', 'Ancien']);
  eq(g[0].cases.map((k) => k.etat), ['a_relire', 'en_cours', 'vide']);
  eq([g[0].faits, g[0].notees, g[0].moyenne], [1, 0, null]);
  eq(g[1].cases.map((k) => [k.etat, k.note]), [['note', 14], ['vide', null], ['note', 11.5]]);
  eq(g[1].cases[2].copie_id, 's_martin_2');
  eq([g[1].faits, g[1].notees, g[1].moyenne], [2, 2, 12.75]);
  // Étudiant parti de la classe : gardé, exercice d'origine marqué « écarté ».
  eq(g[2].etudiant.parti, true);
  eq(g[2].cases.map((k) => k.etat), ['vide', 'ecarte', 'note']);
  // Une copie sans partie privée lue (pas encore chargée) n'est placée nulle part.
  eq(M.grille([{ id: 'x', nom: 'X' }], [{ id: 'c', etudiant_id: 'x', statut: 'rendue', attributions: [{ id: 'q', statut: 'rendue' }] }], {}, liste)[0].cases.map((k) => k.etat), ['vide', 'vide', 'vide']);
});

test('noteFr : virgule française, vide sans note', () => {
  eq(M.noteFr(12.5), '12,5');
  eq(M.noteFr(14), '14');
  eq(M.noteFr(9.256), '9,26');
  eq(M.noteFr(null), '');
});

test('htmlComparaison (écran étudiant) : sa réponse échappée, le corrigé détaillé, jamais de points', () => {
  const E = require('../js/devoir/devoirEleveEntrainement.js');
  const esc = (s) => String(s === undefined || s === null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const outils = { esc, reponse: (t) => '<span class="rendu">' + esc(t) + '</span>' };
  const html = E.htmlComparaison({
    exercices: [{
      id: 'a1', titre: 'U', enonce: 'Calculer $U$.', blocs: [{ id: 'reponse', label: 'Réponse' }],
      reponse: { reponse: '<script>U = 5</script>' },
      corrige: {
        resultat: 'U', valeur_affichee: '5,78', unite: 'W/(m²·K)',
        etapes: ['<strong>Formule littérale</strong> : $R_T = R_{si} + e/\\lambda + R_{se}$'],
        reponse_modele: 'On retient <strong>12 °C</strong>.',
        elements: [{ label: 'Cas le plus défavorable', attendu: 'On retient 12 °C.' }]
      }
    }]
  }, outils);
  assert.ok(html.indexOf('&lt;script&gt;U = 5&lt;/script&gt;') !== -1, 'réponse de l\'étudiant échappée');
  assert.ok(html.indexOf('<script>') === -1);
  assert.ok(/Votre réponse/.test(html) && /Corrigé détaillé/.test(html));
  assert.ok(html.indexOf('<strong>Formule littérale</strong>') !== -1, 'étapes du corrigé (HTML de l\'enseignant)');
  assert.ok(/Résultat attendu : <strong>5,78 W\/\(m²·K\)<\/strong>/.test(html));
  assert.ok(/Réponse rédigée attendue/.test(html) && /Les idées à retrouver/.test(html) && /Cas le plus défavorable/.test(html));
  assert.ok(!/pts|points|barème|note/i.test(html.replace(/de-ent-[a-z-]+/g, '')), 'ni points, ni barème, ni note');
  // Bloc vide : signalé sans reproche ; corrigé vide : message neutre.
  const vide = E.htmlComparaison({ exercices: [{ id: 'a2', titre: 'T', enonce: '', blocs: [{ id: 'r', label: 'R' }], reponse: {}, corrige: {} }] }, outils);
  assert.ok(/Vous n'avez rien écrit ici/.test(vide) && /ne contient pas encore de détail/.test(vide));
  assert.ok(/n'est pas disponible/.test(E.htmlComparaison({ exercices: [] }, outils)));
  eq(E.libelleExercice({ numero: 12, rang: 3 }), 'Exercice 12');
  eq(E.libelleExercice({ rang: 3 }), 'Exercice 3');
});

// ── Choix des données (2026-12-16) : avis sans points ──────────────────────────
const baremeD = [{ id: 'donnees', points: 10, surlignage: true }, { id: 'methode', points: 35 }];
const ficheIa = (pts, statut) => ({ statut: statut || 'a_relire', ia: { criteres: [{ critere_id: 'donnees', points_obtenus: pts, points_max: 10, justification: 'Il manque la surface.' }] },
  finale: { criteres: [{ critere_id: 'donnees', points_obtenus: pts, points_max: 10 }] } });
test('avisDonnees : rien sans le critère (barème d\'avant), attente puis verdict de la pré-correction', () => {
  eq(M.avisDonnees([{ id: 'methode', points: 40 }], ficheIa(10), ['x']), null);
  eq(M.avisDonnees(baremeD, null, ['U = 0,35', ' ', 3]), { passages: ['U = 0,35'], etat: 'en_attente' });
  eq(M.avisDonnees(baremeD, { statut: 'erreur_ia' }, []), { passages: [], etat: 'indisponible' });
  eq(M.avisDonnees(baremeD, ficheIa(10), ['a']), { passages: ['a'], etat: 'pret', verdict: 'complet', remarque: 'Il manque la surface.' });
  eq(M.avisDonnees(baremeD, ficheIa(4), ['a']).verdict, 'partiel');
  eq(M.avisDonnees(baremeD, ficheIa(0), []).verdict, 'a_revoir');
});
test('avisDonnees : la note de l\'enseignant l\'emporte une fois la fiche validée ou modifiée', () => {
  const f = ficheIa(10, 'validee');
  f.finale.criteres[0].points_obtenus = 3;
  eq(M.avisDonnees(baremeD, f, ['a']).verdict, 'partiel');
  const g = ficheIa(10);
  g.finale.criteres[0].points_obtenus = 0;
  eq(M.avisDonnees(baremeD, g, ['a']).verdict, 'complet', 'fiche non touchée : avis de l\'IA');
  g.modifications = [{ par: 'prof' }];
  eq(M.avisDonnees(baremeD, g, ['a']).verdict, 'a_revoir');
});
test('htmlDonnees (écran étudiant) : passages échappés, verdict et commentaire, jamais de points', () => {
  const E = require('../js/devoir/devoirEleveEntrainement.js');
  global.DevoirEleveEntrainement = E;
  const h = E.htmlDonnees({ passages: ['<b>S</b> = 12 m²'], etat: 'pret', verdict: 'partiel', remarque: 'Il manque <la> surface.' }, DevoirOutils.esc);
  assert.ok(h.indexOf('&lt;b&gt;S&lt;/b&gt; = 12 m²') !== -1 && h.indexOf('<b>') === -1);
  assert.ok(h.indexOf(DevoirOutils.esc(E.TEXTES_DONNEES.partiel)) !== -1 && h.indexOf('Il manque &lt;la&gt; surface.') !== -1);
  assert.ok(!/\bpoints?\b|\/ ?10|pts/.test(h), 'aucun point affiché');
  const attente = E.htmlDonnees({ passages: [], etat: 'en_attente' }, DevoirOutils.esc);
  assert.ok(/rien surligné/.test(attente) && attente.indexOf(DevoirOutils.esc(E.TEXTES_DONNEES.en_attente)) !== -1 && attente.indexOf('de-ent-avis-commentaire') === -1);
  assert.ok(E.htmlDonnees({ passages: ['a'], etat: 'indisponible' }, DevoirOutils.esc).indexOf(DevoirOutils.esc(E.TEXTES_DONNEES.indisponible)) !== -1);
});
test('htmlComparaison : encadré « Vos données surlignées » seulement si le serveur en joint un', () => {
  const E = require('../js/devoir/devoirEleveEntrainement.js');
  const outils = { esc: DevoirOutils.esc, reponse: DevoirOutils.esc, corrige: (c) => '' };
  const x = { id: 'a1', titre: 'T', enonce: '', blocs: [{ id: 'r', label: 'R' }], reponse: { r: 'ok' }, corrige: {} };
  assert.ok(E.htmlComparaison({ exercices: [x] }, outils).indexOf('de-ent-donnees') === -1);
  const avec = E.htmlComparaison({ exercices: [Object.assign({ choix_donnees: { passages: ['a'], etat: 'pret', verdict: 'complet', remarque: '' } }, x)] }, outils);
  assert.ok(avec.indexOf('de-ent-donnees') !== -1 && avec.indexOf(E.TEXTES_DONNEES.complet) !== -1);
});

// ── Rangs (Task 7) : libellé d'un exercice de promotion, widget en tête de la section ──────────
test('libelleExercice : copie de promotion → « Promotion vers X · essai k/3 » ; sinon inchangé', () => {
  const E = require('../js/devoir/devoirEleveEntrainement.js');
  global.DevoirRang = require('../js/devoir/devoirRang.js');
  eq(E.libelleExercice({ numero: null, rang: 7, promo: { palier_vise: 'platine', essai: 2 } }), 'Promotion vers Platine · essai 2/3');
  eq(E.libelleExercice({ rang: 7, promo: { palier_vise: 'or', essai: 1 } }), 'Promotion vers Or · essai 1/3');
  eq(E.libelleExercice({ numero: 12, rang: 3, promo: null }), 'Exercice 12');
  eq(E.libelleExercice(null), 'Exercice');
  delete global.DevoirRang;
});
test('libelleExercice : avec le module des rangs, libellé et nombre d\'essais de DevoirEleveRang (2026-12-31)', () => {
  const E = require('../js/devoir/devoirEleveEntrainement.js');
  global.DevoirRang = require('../js/devoir/devoirRang.js');
  global.DevoirEleveRang = require('../js/devoir/devoirEleveRang.js');
  const promo = { numero: null, rang: 7, promo: { palier_vise: 'platine', essai: 2 } };
  eq(E.libelleExercice(promo), DevoirEleveRang.libellePromo(promo.promo));
  eq(E.libelleExercice(promo), 'Promotion vers Platine · essai 2/3');
  const avant = DevoirEleveRang.ESSAIS_PROMO;
  DevoirEleveRang.ESSAIS_PROMO = 4;   // plus de « /3 » écrit en dur dans la vue de l'entraînement
  try { eq(E.libelleExercice(promo), 'Promotion vers Platine · essai 2/4'); } finally { DevoirEleveRang.ESSAIS_PROMO = avant; }
  eq(E.libelleExercice({ numero: 12, rang: 3, promo: null }), 'Exercice 12');
  delete global.DevoirRang; delete global.DevoirEleveRang;
});
test('htmlSection : le rang est un paramètre ; null (classe éteinte) → aucun élément de rang ; sinon widget en tête', () => {
  const E = require('../js/devoir/devoirEleveEntrainement.js');
  global.DevoirEleve = { _esc: DevoirOutils.esc };
  global.DevoirRang = require('../js/devoir/devoirRang.js');
  global.DevoirEleveRang = require('../js/devoir/devoirEleveRang.js');
  const ents = [{ session_id: 's1', statut: 'ouverte', titre: 'Ch 05', faits: 1, total: 4 }];
  const sans = E.htmlSection(ents, null);
  assert.ok(sans.indexOf('dv-rang') === -1, 'rien du rang quand la classe est éteinte');
  assert.ok(sans.indexOf('Ch 05') !== -1);
  const vue = DevoirRang.vuePublique(DevoirRang.rejouer([], [{ id: 'x', chapitre: '05', etat: 'ouverte', ouverte_a: 0, periodes: [{ debut: 0, fin: null }] }], {}), Date.UTC(2026, 11, 16, 12));
  const avec = E.htmlSection(ents, vue);
  const w = avec.indexOf('dv-rang-widget'), titre = avec.indexOf('Entraînement</h2>'), liste = avec.indexOf('dv-ent-liste');
  assert.ok(w > titre && w < liste, 'widget en tête de la section, avant la liste');
  assert.ok(avec.indexOf('Fer IV · 0 PS') !== -1);
  eq(E.htmlSection([], vue), '');
  delete global.DevoirEleve; delete global.DevoirRang; delete global.DevoirEleveRang;
});

// ── Rangs (Task 8) : copies de promotion hors liste, comptées à part ──────────
test('grille : copie de promotion hors colonnes et hors moyenne, compteur promo', () => {
  const liste = ['ex-1', 'ex-2', 'ex-3'];
  const copies = [
    { id: 'x1', etudiant_id: 'x', rang: 1, statut: 'rendue', attributions: [{ id: 'a1', statut: 'rendue' }] },
    // Promotion sur un exercice qui figure aussi dans la liste (repli de niveau) : jamais dans sa colonne.
    { id: 'p1', etudiant_id: 'x', rang: 2, statut: 'rendue', promo: { saison_id: 'S', palier_vise: 'or', essai: 1 }, attributions: [{ id: 'b1', statut: 'rendue' }] },
    { id: 'p2', etudiant_id: 'x', rang: 3, statut: 'en_cours', promo: { saison_id: 'S', palier_vise: 'or', essai: 2 }, attributions: [{ id: 'b2', statut: 'active' }] },
    { id: 'y1', etudiant_id: 'y', rang: 1, statut: 'rendue', attributions: [{ id: 'c1', statut: 'rendue' }] }
  ];
  const prives = {
    x1: { attributions: { a1: { exercice_id: 'ex-1' } }, correction: { statut: 'validee', note_finale: 14 } },
    p1: { attributions: { b1: { exercice_id: 'ex-2' } }, correction: { statut: 'validee', note_finale: 4 } },
    p2: { attributions: { b2: { exercice_id: 'ex-3' } } },
    y1: { attributions: { c1: { exercice_id: 'ex-2' } }, correction: { statut: 'validee', note_finale: 10 } }
  };
  const g = M.grille([{ id: 'x', nom: 'X' }, { id: 'y', nom: 'Y' }], copies, prives, liste);
  eq(g[0].cases.map((k) => k.etat), ['note', 'vide', 'vide']);
  eq([g[0].faits, g[0].notees, g[0].moyenne, g[0].promo], [1, 1, 14, 2]);
  eq(g[0].promo_copies, ['p1', 'p2']);
  eq([g[1].promo, g[1].promo_copies, g[1].moyenne], [0, [], 10]);
});

test('lignes (onglet Avancement) : copies de promotion hors de « faits », compteur promo', () => {
  global.DevoirEntrainement = M;
  const A = require('../js/devoir/devoirEntrainementAdmin.js');
  const copies = [
    { id: 'x1', etudiant_id: 'x', rang: 1, statut: 'rendue' },
    { id: 'x2', etudiant_id: 'x', rang: 2, statut: 'rendue' },
    { id: 'p1', etudiant_id: 'x', rang: 3, statut: 'rendue', promo: { palier_vise: 'or', essai: 1 } },
    { id: 'p2', etudiant_id: 'x', rang: 4, statut: 'en_cours', promo: { palier_vise: 'or', essai: 2 } }
  ];
  const prives = { x1: { correction: { statut: 'validee', note_finale: 12 } }, p1: { correction: { statut: 'pre_corrigee' } } };
  const l = A.lignes([{ id: 'x', nom: 'X' }, { id: 'y', nom: 'Y' }], copies, prives, [], 10);
  eq([l[0].faits, l[0].total, l[0].promo], [2, 10, 2]);
  eq(l[0].en_cours.id, 'p2');
  // À relire / validés : toute la relecture de l'enseignant, promotions comprises.
  eq([l[0].a_relire, l[0].validees], [2, 1]);
  eq([l[1].faits, l[1].promo], [0, 0]);
  delete global.DevoirEntrainement;
});

test('onglet Avancement (M8c) : un étudiant qui n\'a rendu que des copies de promotion n\'est pas « pas commencé »', () => {
  global.DevoirEntrainement = M;
  global.DevoirOutils = require('../js/devoir/devoirOutils.js');
  global.DevoirAdmin = { _esc: global.DevoirOutils.esc };
  const A = require('../js/devoir/devoirEntrainementAdmin.js');
  const garde = { _session: A._session, _classes: A._classes, _copies: A._copies, _prives: A._prives, _evenements: A._evenements, _onglet: A._onglet };
  try {
    Object.assign(A, {
      _onglet: 'suivi',
      _session: { id: 's1', titre: 'Entraînement', statut: 'terminee', classe_id: 'c1', classe_nom: 'BTS1', exercice_ids: ['a', 'b'] },
      _classes: [{ id: 'c1', etudiants: [{ id: 'x', nom: 'Promu X' }, { id: 'y', nom: 'Novice Y' }] }],
      _copies: [{ id: 'p1', etudiant_id: 'x', rang: 1, statut: 'rendue', promo: { palier_vise: 'or', essai: 1 } }],
      _prives: {}, _evenements: []
    });
    const h = A._htmlSuivi();
    const ligne = (id) => (h.match(new RegExp('<tr class="ds-ligne" data-etudiant="' + id + '">[\\s\\S]*?</tr>')) || [''])[0];
    if (/pas commencé/.test(ligne('x'))) throw new Error('promotion rendue : pas « pas commencé »');
    if (!/pas commencé/.test(ligne('y'))) throw new Error('aucune copie : « pas commencé »');
  } finally {
    Object.assign(A, garde);
    delete global.DevoirEntrainement; delete global.DevoirAdmin; delete global.DevoirOutils;
  }
});

console.log('\n' + passes + ' tests passés');
