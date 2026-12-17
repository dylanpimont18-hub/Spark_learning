// Entraînement en continu, côté enseignant (sous-onglet « TD » du panneau) : ouverture pour une
// classe (chapitres, règles de l'épreuve), suivi par étudiant, fermeture, correction.
// Spec : docs/superpowers/specs/2026-12-08-entrainement-td-design.md
// L'entraînement tient la zone du sous-onglet TD (DevoirTdAdmin._vue = 'entrainement') ; « ← TD »
// rend la main à DevoirTdAdmin. Lecture : DevoirStore ; actions : Cloud Functions.
// Aucune durée n'est mesurée ni affichée : l'étudiant avance à son rythme.
var DevoirEntrainementAdmin = {
  PREFIXE: 'den',          // identifiants du bloc « Règles de l'épreuve » (DevoirSessions._htmlRegles)
  _zone: null,
  _vue: 'creer',           // 'creer' | 'suivi'
  _onglet: 'suivi',        // suivi d'un entraînement : 'suivi' (avancement) | 'notes' (tableau des notes)
  _classes: [],
  _exercices: [],
  _chapitres: {},          // chapitre → coché
  _regles: null,
  _session: null,
  _copies: [],
  _prives: {},
  _evenements: [],
  _ecoutes: [],
  _enCours: false,

  LIBELLES: { brouillon: 'brouillon', ouverte: 'ouvert', terminee: 'fermé', archivee: 'archivé' },

  _esc: function (s) { return DevoirAdmin._esc(s); },
  _toast: function (m, t) { DevoirAdmin._toast(m, t); },
  _ms: function (ts) { return DevoirOutils.ms(ts); },
  _estActive: function (c) { return DevoirOutils.estActive(c); },
  _heure: function (ms) { return ms ? new Date(ms).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : ''; },

  _action: function (nom, donnees, succes) { return DevoirAdmin._action(nom, donnees, succes, 'DevoirEntrainementAdmin'); },

  quitter: function () {
    var A = DevoirEntrainementAdmin;
    A._ecoutes.forEach(function (stop) { stop(); });
    A._ecoutes = [];
  },

  // ── Bloc de la liste du sous-onglet TD ──────────────────────────────────────
  htmlBloc: function (seances) {
    var A = DevoirEntrainementAdmin;
    var e = A._esc;
    var tries = (seances || []).slice().sort(function (a, b) {
      return (a.statut === 'ouverte' ? 0 : 1) - (b.statut === 'ouverte' ? 0 : 1) || A._ms(b.created_at) - A._ms(a.created_at);
    });
    var cartes = tries.map(function (s) {
      var actions = s.statut === 'brouillon'
        ? '<button class="ap-save-btn" onclick="DevoirEntrainementAdmin._ouvrirBrouillon(\'' + e(s.id) + '\')">Ouvrir</button>'
        : '<button class="ap-save-btn" onclick="DevoirEntrainementAdmin.ouvrirSuivi(\'' + e(s.id) + '\')">Suivi</button>' +
          '<button class="ap-save-btn" onclick="DevoirEntrainementAdmin._corriger(\'' + e(s.id) + '\')">Corriger</button>' +
          (s.statut !== 'ouverte' ? '<button class="ap-reject-btn dv-supprimer-devoir" onclick="DevoirEntrainementAdmin._supprimer(\'' + e(s.id) + '\')">Supprimer</button>' : '');
      return '<div class="dv-carte dv-ent-adm-seance' + (s.statut === 'archivee' ? ' dv-carte--inactive' : '') + '" data-session="' + e(s.id) + '">' +
        DevoirAdmin._htmlCaseSelection('ent', s) +
        '<div class="dv-carte-info">' +
          '<div class="dv-carte-titre">' + e(s.titre) + ' <span class="dv-etat dv-etat--' + (s.statut === 'ouverte' ? 'ok' : 'info') + '">' + e(A.LIBELLES[s.statut] || s.statut) + '</span></div>' +
          '<div class="dv-carte-meta">' + e(s.classe_nom) + ' · ' + (s.exercice_ids || []).length + ' exercice' + ((s.exercice_ids || []).length > 1 ? 's' : '') + ' faciles et moyens · ' + e(DevoirAntitriche.resume(DevoirAntitriche.deCopie(s))) + '</div>' +
        '</div>' +
        '<div class="dv-carte-actions">' + actions + '</div>' +
      '</div>';
    }).join('');
    return '<section class="dv-ent-adm">' +
      '<h3 class="dv-h3">Entraînements</h3>' +
      '<p class="dv-aide">Les étudiants enchaînent, à leur rythme et sans limite de temps, les exercices faciles et moyens des chapitres choisis : un à la fois, dans un ordre et avec des valeurs tirés au hasard. ' +
        'Chaque exercice rendu est pré-corrigé et arrive dans votre relecture. Ils entrent avec le code des TD de leur classe.</p>' +
      '<div class="dv-boutons"><button class="ap-save-btn" id="dv-ent-adm-nouveau" onclick="DevoirEntrainementAdmin.preparer()">Ouvrir un entraînement</button></div>' +
      (cartes ? DevoirAdmin._htmlBarreSelection('ent', tries, 'DevoirEntrainementAdmin._supprimerSelection') + '<div class="dv-liste">' + cartes + '</div>' : '') +
    '</section>';
  },

  _prendreZone: function () {
    var A = DevoirEntrainementAdmin;
    DevoirTdAdmin.quitter();
    DevoirTdAdmin._vue = 'entrainement';
    A.quitter();
    A._zone = DevoirTdAdmin._zone;
  },

  _retourTd: function () {
    var A = DevoirEntrainementAdmin;
    A.quitter();
    A._session = null;
    DevoirTdAdmin._vue = 'liste';
    DevoirTdAdmin.render(DevoirTdAdmin._zone);
  },

  _afficher: function () {
    var A = DevoirEntrainementAdmin;
    if (!A._zone || !document.body.contains(A._zone) || DevoirTdAdmin._vue !== 'entrainement') { A.quitter(); return; }
    A._zone.innerHTML = A._vue === 'suivi' ? A._htmlSuivi() : A._htmlCreer();
  },

  // ── Ouverture d'un entraînement ─────────────────────────────────────────────
  preparer: async function () {
    var A = DevoirEntrainementAdmin;
    A._prendreZone();
    A._vue = 'creer';
    A._chapitres = {};
    A._regles = DevoirAntitriche.normaliser(DevoirAntitriche.MODELES.entrainement.regles);
    A._rangEtat = null;
    A._ouvrirSaison = true;
    A._zone.innerHTML = '<div class="ap-loading">Chargement...</div>';
    try {
      var r = await Promise.all([DevoirStore.listExercices(), DevoirStore.listClasses()]);
      A._exercices = r[0];
      A._classes = r[1];
    } catch (err) {
      A._zone.innerHTML = '<p class="dv-vide">Impossible de lire la banque : ' + A._esc(err.message || err.code) + '</p>';
      return;
    }
    var premiere = A._classes.find(function (c) { return c.code_td; });
    A._classeChoisie = premiere ? premiere.id : null;
    A._afficher();
    if (A._classeChoisie) A._chargerEtatRang(A._classeChoisie);
  },

  // ── Rangs à la création (case « Ouvrir la saison du chapitre NN ») ─────────
  // État des rangs de la classe choisie (rankAdmin « etat » : interrupteur et saison ouverte, sans θ).
  // Un échec n'empêche jamais d'ouvrir l'entraînement : la case reste masquée.
  _rangEtat: null,          // { classe_id, actif, saison_ouverte } | null
  _ouvrirSaison: true,      // case cochée par défaut
  _classeChoisie: null,
  _chargerEtatRang: async function (classeId) {
    var A = DevoirEntrainementAdmin;
    A._rangEtat = null;
    A._majRang();
    try {
      var r = await DevoirFirebase.appeler('rankAdmin', { action: 'etat', classe_id: classeId });
      if (A._classeChoisie !== classeId) return;   // classe changée entre-temps
      A._rangEtat = r ? { classe_id: classeId, actif: r.actif === true, saison_ouverte: r.saison_ouverte || null } : null;
    } catch (err) {
      console.warn('[DevoirEntrainementAdmin] état des rangs indisponible :', err);
      A._rangEtat = null;
    }
    A._majRang();
  },
  _htmlRang: function () {
    var A = DevoirEntrainementAdmin;
    var etat = A._rangEtat && A._rangEtat.classe_id === A._classeChoisie ? A._rangEtat : null;
    return DevoirRangAdmin.htmlCaseSaison(etat, A._choisis(), A._esc, A._ouvrirSaison);
  },
  _majRang: function () {
    var z = typeof document !== 'undefined' && document.getElementById('dv-ent-adm-rang');
    if (z) z.innerHTML = DevoirEntrainementAdmin._htmlRang();
  },
  _surClasse: function (select) {
    var A = DevoirEntrainementAdmin;
    A._classeChoisie = select.value;
    A._chargerEtatRang(select.value);
  },
  _surCaseSaison: function (caseACocher) {
    DevoirEntrainementAdmin._ouvrirSaison = caseACocher.checked;
  },

  _choisis: function () {
    var A = DevoirEntrainementAdmin;
    return Object.keys(A._chapitres).filter(function (k) { return A._chapitres[k]; }).sort();
  },

  _htmlResume: function () {
    var A = DevoirEntrainementAdmin;
    var ch = A._choisis();
    if (!ch.length) return 'Cochez au moins un chapitre.';
    var n = DevoirEntrainement.candidats(A._exercices, ch).length;
    return n + ' exercice' + (n > 1 ? 's' : '') + ' faciles et moyens (difficulté 1 à 3, sans les exercices sur papier) : chaque étudiant les fera tous, un par un.';
  },

  _htmlCreer: function () {
    var A = DevoirEntrainementAdmin;
    var e = A._esc;
    var avecCode = A._classes.filter(function (c) { return c.code_td; });
    if (!avecCode.length) {
      return '<div class="dv-editeur"><h3 class="dv-h3">Ouvrir un entraînement</h3>' +
        '<p class="dv-vide">Aucune classe n\'a de code des TD : renseignez-le dans le sous-onglet « Classes » (fiche de la classe).</p>' +
        '<div class="dv-boutons"><button class="dv-btn-secondaire" onclick="DevoirEntrainementAdmin._retourTd()">Retour</button></div></div>';
    }
    var chapitres = DevoirEngine.CHAPITRES.map(function (c) {
      var n = DevoirEntrainement.candidats(A._exercices, [c.id]).length;
      return '<label class="ds-regles-choix dv-ent-adm-chapitre"><input type="checkbox" data-chapitre="' + e(c.id) + '"' + (A._chapitres[c.id] ? ' checked' : '') + (n ? '' : ' disabled') +
        ' onchange="DevoirEntrainementAdmin._surChapitre(this)" /> ' + e(c.id + ' · ' + c.titre) + ' <span class="dv-carte-meta">(' + n + ')</span></label>';
    }).join('');
    return '<div class="dv-editeur dv-ent-adm-creer">' +
      '<button class="dv-btn-lien ds-retour" onclick="DevoirEntrainementAdmin._retourTd()">← TD</button>' +
      '<h3 class="dv-h3">Ouvrir un entraînement</h3>' +
      '<div class="dv-champs">' +
        '<label class="dv-label">Classe<select class="dv-input" id="dv-ent-adm-classe" onchange="DevoirEntrainementAdmin._surClasse(this)">' + A._classes.map(function (c) {
          return '<option value="' + e(c.id) + '"' + (c.code_td ? '' : ' disabled') + (c.id === A._classeChoisie ? ' selected' : '') + '>' + e(c.nom) + ' (' + (c.code_td ? 'code ' + e(c.code_td) : 'pas de code des TD') + ')</option>';
        }).join('') + '</select></label>' +
      '</div>' +
      '<fieldset class="ds-regles"><legend>Chapitres</legend><div class="dv-ent-adm-chapitres">' + chapitres + '</div></fieldset>' +
      '<p class="dv-aide" id="dv-ent-adm-resume" aria-live="polite">' + e(A._htmlResume()) + '</p>' +
      '<div id="dv-ent-adm-rang" aria-live="polite">' + A._htmlRang() + '</div>' +
      DevoirSessions._htmlRegles(A._regles, A.PREFIXE) +
      '<div class="dv-boutons dv-boutons--fin">' +
        '<button class="ap-save-btn" id="dv-ent-adm-ouvrir" onclick="DevoirEntrainementAdmin._ouvrir()"' + (A._enCours ? ' disabled' : '') + '>Ouvrir l\'entraînement</button>' +
        '<button class="dv-btn-secondaire" onclick="DevoirEntrainementAdmin._retourTd()">Annuler</button>' +
      '</div>' +
    '</div>';
  },

  _surChapitre: function (caseACocher) {
    var A = DevoirEntrainementAdmin;
    A._chapitres[caseACocher.getAttribute('data-chapitre')] = caseACocher.checked;
    var r = document.getElementById('dv-ent-adm-resume');
    if (r) r.textContent = A._htmlResume();
    A._majRang();
  },

  // Bloc « Règles de l'épreuve » (DevoirSessions délègue ici pour le préfixe « den ») : à la
  // création, les règles sont gardées ; en suivi, elles s'appliquent aussitôt (action « regles »).
  surRegles: function () {
    var A = DevoirEntrainementAdmin;
    var avant = A._vue === 'suivi' && A._session ? DevoirAntitriche.deCopie(A._session) : A._regles;
    A._poserRegles(DevoirSessions._lireRegles(A.PREFIXE, avant));
  },
  choisirModele: function (cle) {
    DevoirEntrainementAdmin._poserRegles(DevoirAntitriche.normaliser(DevoirAntitriche.MODELES[cle].regles));
  },
  _poserRegles: async function (regles) {
    var A = DevoirEntrainementAdmin;
    if (A._vue === 'suivi' && A._session) {
      await A._action('updateSession', { session_id: A._session.id, action: 'regles', regles: regles }, 'Règles appliquées : ' + DevoirAntitriche.resume(regles) + '.');
      return;   // la session écoutée redessine le bloc
    }
    A._regles = regles;
    var bloc = document.getElementById(A.PREFIXE + '-regles');
    if (bloc) bloc.outerHTML = DevoirSessions._htmlRegles(regles, A.PREFIXE);
  },

  _ouvrir: async function () {
    var A = DevoirEntrainementAdmin;
    var classeId = document.getElementById('dv-ent-adm-classe').value;
    var classe = A._classes.find(function (c) { return c.id === classeId; });
    var chapitres = A._choisis();
    if (!classe || !classe.code_td) { A._toast('Choisissez une classe qui a un code des TD.', 'error'); return; }
    if (!chapitres.length || !DevoirEntrainement.candidats(A._exercices, chapitres).length) { A._toast('Choisissez au moins un chapitre qui contient des exercices faciles ou moyens.', 'error'); return; }
    // Case « Ouvrir la saison » : lue avant tout appel (affichée seulement pour une classe allumée,
    // un seul chapitre et aucune saison ouverte).
    var caseSaison = document.getElementById('dv-ent-adm-saison');
    var ouvrirSaison = !!(caseSaison && caseSaison.checked && chapitres.length === 1);
    A._enCours = true;
    var bouton = document.getElementById('dv-ent-adm-ouvrir');
    if (bouton) bouton.disabled = true;
    var r = await A._action('createSession', { type: 'entrainement', classe_id: classeId, chapitres: chapitres, regles: A._regles });
    if (r) {
      var o = await A._action('updateSession', { session_id: r.session_id, action: 'ouvrir' }, 'Entraînement ouvert : les étudiants entrent avec le code ' + classe.code_td + '.');
      // Après l'ouverture : le nombre d'exercices attendus par défaut compte la liste de cet entraînement.
      // Un refus (classe éteinte entre-temps…) est signalé sans empêcher le suivi.
      if (o && ouvrirSaison) {
        await A._action('manageRankSeason', { action: 'ouvrir', classe_id: classeId, chapitre: chapitres[0] }, 'Saison du chapitre ' + chapitres[0] + ' ouverte pour cette classe.');
      }
      A._enCours = false;
      if (o) return A.ouvrirSuivi(r.session_id);
      return A._retourTd();
    }
    A._enCours = false;
    if (bouton) bouton.disabled = false;
  },

  _ouvrirBrouillon: async function (id) {
    if (await DevoirEntrainementAdmin._action('updateSession', { session_id: id, action: 'ouvrir' }, 'Entraînement ouvert.')) DevoirEntrainementAdmin.ouvrirSuivi(id);
  },

  // ── Suivi ───────────────────────────────────────────────────────────────────
  ouvrirSuivi: function (id) {
    var A = DevoirEntrainementAdmin;
    A._prendreZone();
    A._vue = 'suivi';
    A._session = (DevoirTdAdmin._entrainements || []).find(function (s) { return s.id === id; }) || { id: id };
    A._copies = [];
    A._prives = {};
    A._evenements = [];
    var erreur = function (err) { console.error('[DevoirEntrainementAdmin] écoute :', err); A._toast('Lecture en direct interrompue : ' + (err.message || err.code), 'error'); };
    // Le bloc des règles et l'onglet « Rangs » (réglages, dates de pause) ne sont pas redessinés
    // pendant qu'on y tape (délai, quota, réglages de la saison).
    var redessiner = function () { if (!(document.activeElement && document.activeElement.closest && document.activeElement.closest('#' + A.PREFIXE + '-regles, #dv-rang-adm input, #dv-rang-adm select'))) A._afficher(); };
    A._ecoutes.push(DevoirStore.ecouterSession(id, function (s) { if (s) { A._session = s; redessiner(); } }, erreur));
    A._ecoutes.push(DevoirStore.ecouterCopies(id, function (copies) { A._copies = copies; redessiner(); }, erreur));
    A._ecoutes.push(DevoirStore.ecouterPrives(id, function (liste) {
      A._prives = {};
      liste.forEach(function (p) { A._prives[p.id] = p; });
      redessiner();
    }, erreur));
    A._ecoutes.push(DevoirStore.ecouterEvenements(id, function (ev) { A._evenements = ev; redessiner(); }, erreur));
    DevoirStore.listClasses().then(function (cl) { A._classes = cl; redessiner(); }).catch(function (err) { console.error(err); });
    A._afficher();
  },

  // Pure : une ligne par étudiant (liste de la classe, puis étudiants partis qui ont des copies).
  // copies : copies de l'entraînement ; prives : copieId → partie privée ; evenements : journal.
  // Copies de promotion (rangs) : hors de la liste, comptées à part (promo : leur nombre) et
  // jamais dans « faits » ; « à relire » et « validés » gardent toute la relecture, promotions comprises.
  lignes: function (etudiants, copies, prives, evenements, total) {
    var M = DevoirEntrainement;
    return M.etudiantsDuTableau(etudiants, copies).map(function (x) {
      var siennes = (copies || []).filter(function (c) { return c.etudiant_id === x.id; });
      var enCours = siennes.find(M.enCours) || null;
      var rendues = siennes.filter(function (c) { return !M.enCours(c); });
      var aRelire = rendues.filter(function (c) { var corr = ((prives || {})[c.id] || {}).correction; return !corr || corr.statut !== 'validee'; }).length;
      var postes = (evenements || []).filter(function (ev) { return ev.type === 'changement_poste' && ev.etudiant_id === x.id; });
      return {
        etudiant: x, faits: rendues.filter(function (c) { return !M.estPromo(c); }).length, total: total, en_cours: enCours,
        a_relire: aRelire, validees: rendues.length - aRelire, changements_poste: postes,
        promo: siennes.filter(M.estPromo).length
      };
    });
  },

  _htmlSuivi: function () {
    var A = DevoirEntrainementAdmin;
    var e = A._esc;
    var s = A._session;
    if (!s || !s.titre) return '<div class="ap-loading">Chargement...</div>';
    var ouverte = s.statut === 'ouverte';
    var classe = A._classes.find(function (c) { return c.id === s.classe_id; }) || null;
    var etudiants = classe ? (classe.etudiants || []).filter(function (x) { return x.actif !== false; }) : (s.etudiants || []);
    var total = (s.exercice_ids || []).length;
    var lignes = A.lignes(etudiants, A._copies, A._prives, A._evenements, total);
    // Colonne « Promo » (rangs) : seulement si une copie de promotion existe.
    var avecPromo = lignes.some(function (l) { return l.promo > 0; });
    var corps = lignes.map(function (l) {
      var c = l.en_cours;
      var enCours = c
        ? '<span class="dv-etat dv-etat--' + (c.statut === 'verrouillee' ? 'ko' : 'ok') + '">' + (c.statut === 'verrouillee' ? 'verrouillé' : 'en cours') + '</span> ' +
          e(((c.attributions || [])[0] || {}).titre || '') +
          // Verrouillé par l'anti-triche : sans déverrouillage, l'étudiant ne peut plus avancer.
          (c.statut === 'verrouillee' && ouverte ? ' <button class="ap-save-btn dv-ent-adm-deverrouiller" onclick="DevoirEntrainementAdmin._deverrouiller(\'' + e(c.id) + '\')">Déverrouiller</button>' : '')
        : (l.faits || l.promo ? '—' : '<span class="dv-etat dv-etat--info">pas commencé</span>');
      var dernier = l.changements_poste[0];
      var postes = l.changements_poste.length
        ? l.changements_poste.length + ' (dernier à ' + e(A._heure(A._ms(dernier.horodatage))) + ')'
        : '—';
      return '<tr class="ds-ligne" data-etudiant="' + e(l.etudiant.id) + '">' +
        '<td>' + e(l.etudiant.nom) + '</td>' +
        '<td data-label="Faits">' + l.faits + ' / ' + l.total + '</td>' +
        (avecPromo ? '<td data-label="Promo">' + (l.promo || '—') + '</td>' : '') +
        '<td data-label="En cours">' + enCours + (c && DevoirEntrainement.estPromo(c) ? ' <span class="dv-carte-meta">(promotion)</span>' : '') + '</td>' +
        '<td data-label="À relire">' + (l.a_relire ? '<span class="dv-etat dv-etat--avert">' + l.a_relire + '</span>' : '0') + '</td>' +
        '<td data-label="Validés">' + l.validees + '</td>' +
        '<td data-label="Changements de poste" class="dv-ent-adm-postes">' + postes + '</td>' +
      '</tr>';
    }).join('');
    var code = classe && classe.code_td;
    var modifiables = s.statut === 'brouillon' || ouverte;
    return '<div class="ds-direct dv-ent-adm-suivi" data-session="' + e(s.id) + '">' +
      '<div class="ds-entete">' +
        '<div><button class="dv-btn-lien ds-retour" onclick="DevoirEntrainementAdmin._retourTd()">← TD</button>' +
          '<h3 class="dv-h3">' + e(s.titre) + ' <span class="dv-etat dv-etat--' + (ouverte ? 'ok' : 'info') + '">' + e(A.LIBELLES[s.statut] || s.statut) + '</span></h3>' +
          '<p class="dv-aide">' + e(s.classe_nom) + ' · ' + total + ' exercice' + (total > 1 ? 's' : '') + ' faciles et moyens, un à la fois, sans limite de temps.</p></div>' +
        (ouverte && code ? '<div class="ds-code" aria-label="Code de la classe"><span class="ds-code-label">sparklearning.fr/devoirs · TD · code de la classe</span><span class="ds-code-valeur" id="dv-ent-adm-code">' + e(code) + '</span></div>' : '') +
      '</div>' +
      (ouverte && !code ? '<div class="dv-msg dv-msg--avert">Cette classe n\'a plus de code des TD : les étudiants ne peuvent pas entrer. Renseignez-le dans la fiche de la classe.</div>' : '') +
      '<div class="dv-boutons">' +
        (ouverte ? '<button class="ap-reject-btn" id="dv-ent-adm-fermer" onclick="DevoirEntrainementAdmin._fermer()">Fermer l\'entraînement</button>' : '') +
        (s.statut === 'terminee' ? '<button class="dv-btn-secondaire" id="dv-ent-adm-rouvrir" onclick="DevoirEntrainementAdmin._rouvrir()">Rouvrir l\'entraînement</button>' : '') +
        '<button class="ap-save-btn" id="dv-ent-adm-corriger" onclick="DevoirEntrainementAdmin._corriger(\'' + e(s.id) + '\')">Corriger</button>' +
      '</div>' +
      '<div class="dv-ent-adm-onglets" role="tablist" aria-label="Vue du suivi">' +
        '<button role="tab" class="dv-ent-adm-onglet' + (A._onglet === 'suivi' ? ' active' : '') + '" id="dv-ent-adm-onglet-suivi" aria-selected="' + (A._onglet === 'suivi') + '" onclick="DevoirEntrainementAdmin._choisirOnglet(\'suivi\')">Avancement</button>' +
        '<button role="tab" class="dv-ent-adm-onglet' + (A._onglet === 'notes' ? ' active' : '') + '" id="dv-ent-adm-onglet-notes" aria-selected="' + (A._onglet === 'notes') + '" onclick="DevoirEntrainementAdmin._choisirOnglet(\'notes\')">Notes</button>' +
        '<button role="tab" class="dv-ent-adm-onglet' + (A._onglet === 'rangs' ? ' active' : '') + '" id="dv-ent-adm-onglet-rangs" aria-selected="' + (A._onglet === 'rangs') + '" onclick="DevoirEntrainementAdmin._choisirOnglet(\'rangs\')">Rangs</button>' +
      '</div>' +
      (A._onglet === 'notes'
        ? A._htmlNotes(s, etudiants)
        : A._onglet === 'rangs'
          ? DevoirRangAdmin.htmlZone(s, etudiants)
          : (modifiables ? DevoirSessions._htmlRegles(DevoirAntitriche.deCopie(s), A.PREFIXE) : '') +
            (avecPromo ? '<p class="dv-aide">Promo : copies de promotion des rangs, hors de la liste de l\'entraînement. Elles comptent dans « À relire » et « Validés », pas dans « Faits ».</p>' : '') +
            '<table class="dv-table ds-table dv-ent-adm-table"><thead><tr><th>Étudiant</th><th>Faits</th>' + (avecPromo ? '<th>Promo</th>' : '') + '<th>Exercice en cours</th><th>À relire</th><th>Validés</th><th>Changements de poste</th></tr></thead><tbody>' + corps + '</tbody></table>') +
    '</div>';
  },

  _choisirOnglet: function (onglet) {
    var A = DevoirEntrainementAdmin;
    A._onglet = onglet === 'notes' || onglet === 'rangs' ? onglet : 'suivi';
    if (A._onglet === 'rangs') DevoirRangAdmin.oublier();   // onglet (r)ouvert : données relues
    A._afficher();
  },

  // Exercices de la liste figée, dans l'ordre (numéro = position + 1), avec titre et chapitre.
  _exercicesNumerotes: function (s) {
    var infos = {};
    (s.exercices || []).forEach(function (x) { infos[x.id] = x; });
    return (s.exercice_ids || []).map(function (id, i) {
      var x = infos[id] || {};
      return { id: id, numero: i + 1, titre: x.titre || id, chapitre: x.chapitre || '', difficulte: x.difficulte || null };
    });
  },

  // ── Tableau des notes : une ligne par étudiant, une colonne par exercice numéroté ──
  _htmlNotes: function (s, etudiants) {
    var A = DevoirEntrainementAdmin;
    var e = A._esc;
    var exos = A._exercicesNumerotes(s);
    var lignes = DevoirEntrainement.grille(etudiants, A._copies, A._prives, s.exercice_ids || []);
    var LIBELLES = { a_relire: 'à relire', en_cours: 'en cours', ecarte: 'écarté' };
    // Colonne « Promo » (rangs) : nombre de copies de promotion, hors colonnes et hors moyenne ;
    // un clic ouvre la plus récente. Seulement si une copie de promotion existe.
    var avecPromo = lignes.some(function (l) { return l.promo > 0; });
    var tete = '<tr><th scope="col" class="dv-ent-adm-nom">Étudiant</th>' + exos.map(function (x) {
      return '<th scope="col" class="dv-ent-adm-ex" title="' + e('Ex. ' + x.numero + ' — ' + x.titre) + '">' + x.numero + '</th>';
    }).join('') + '<th scope="col">Notés</th><th scope="col">Moyenne</th>' + (avecPromo ? '<th scope="col" title="Copies de promotion des rangs, hors liste et hors moyenne">Promo</th>' : '') + '</tr>';
    var corps = lignes.map(function (l) {
      return '<tr data-etudiant="' + e(l.etudiant.id) + '"><th scope="row" class="dv-ent-adm-nom">' + e(l.etudiant.nom) + (l.etudiant.parti ? ' <span class="dv-carte-meta">(parti)</span>' : '') + '</th>' +
        l.cases.map(function (k, i) {
          var titre = e('Ex. ' + exos[i].numero + ' — ' + exos[i].titre);
          if (k.etat === 'note') {
            return '<td class="dv-ent-adm-case dv-ent-adm-case--note"><button class="dv-ent-adm-case-btn" title="' + titre + ' : ouvrir la correction" onclick="DevoirEntrainementAdmin._ouvrirCopie(\'' + e(k.copie_id) + '\')">' + e(DevoirEntrainement.noteFr(k.note)) + '</button></td>';
          }
          if (k.etat === 'a_relire') {
            return '<td class="dv-ent-adm-case dv-ent-adm-case--a-relire"><button class="dv-ent-adm-case-btn" title="' + titre + ' : à relire" onclick="DevoirEntrainementAdmin._ouvrirCopie(\'' + e(k.copie_id) + '\')">' + LIBELLES.a_relire + '</button></td>';
          }
          if (k.etat === 'en_cours' || k.etat === 'ecarte') return '<td class="dv-ent-adm-case dv-ent-adm-case--' + (k.etat === 'en_cours' ? 'en-cours' : 'ecarte') + '" title="' + titre + '">' + LIBELLES[k.etat] + '</td>';
          return '<td class="dv-ent-adm-case" title="' + titre + '"></td>';
        }).join('') +
        '<td class="dv-ent-adm-total">' + l.notees + '</td>' +
        '<td class="dv-ent-adm-total">' + (l.moyenne === null ? '—' : e(DevoirEntrainement.noteFr(l.moyenne))) + '</td>' +
        (avecPromo ? '<td class="dv-ent-adm-total">' + (l.promo
          ? '<button class="dv-ent-adm-case-btn" title="Ouvrir la dernière copie de promotion" onclick="DevoirEntrainementAdmin._ouvrirCopie(\'' + e(l.promo_copies[l.promo_copies.length - 1]) + '\')">' + l.promo + '</button>'
          : '') + '</td>' : '') +
      '</tr>';
    }).join('');
    var legende = exos.map(function (x) {
      return '<li><strong>Ex. ' + x.numero + '</strong> — ' + e(x.titre) + (x.chapitre ? ' <span class="dv-carte-meta">(chapitre ' + e(x.chapitre) + (x.difficulte ? ', difficulté ' + e(x.difficulte) : '') + ')</span>' : '') + '</li>';
    }).join('');
    return '<div class="dv-ent-adm-notes">' +
      '<p class="dv-aide">Notes sur 20 des exercices validés. « à relire » : exercice rendu, pas encore validé (cliquez pour le corriger). La moyenne est donnée à titre indicatif : à vous de choisir les exercices qui comptent.' +
        (avecPromo ? ' Promo : copies de promotion des rangs, hors liste et hors moyenne.' : '') + '</p>' +
      '<div class="dv-ent-adm-grille-boite" tabindex="0" aria-label="Tableau des notes, défilement horizontal">' +
        '<table class="dv-table dv-ent-adm-grille"><thead>' + tete + '</thead><tbody>' + corps + '</tbody></table>' +
      '</div>' +
      '<details class="dv-details dv-ent-adm-legende" open><summary>Exercices de l\'entraînement (' + exos.length + ')</summary><ol class="dv-ent-adm-legende-liste">' + legende + '</ol></details>' +
    '</div>';
  },

  // Case du tableau des notes : relecture de cette copie ; « ← Notes » ramène au tableau.
  _ouvrirCopie: function (copieId) {
    var A = DevoirEntrainementAdmin;
    var session = A._session;
    if (!session || !session.titre) return;
    A._onglet = 'notes';
    A._prendreZone();
    DevoirTdAdmin._vue = 'correction';
    DevoirCorrection.ouvrir(A._zone, session, { retour: 'DevoirEntrainementAdmin.ouvrirSuivi(\'' + session.id + '\')', libelle: '← Notes' });
    DevoirCorrection._relire(copieId);
  },

  _fermer: async function () {
    var A = DevoirEntrainementAdmin;
    var actives = A._copies.filter(A._estActive).length;
    if (!confirm('Fermer l\'entraînement ?' + (actives ? '\n\n' + actives + ' exercice(s) en cours seront rendus en l\'état, puis pré-corrigés.' : '') + '\n\nLes étudiants ne pourront plus faire d\'exercice ; vous pourrez le rouvrir.')) return;
    await A._action('updateSession', { session_id: A._session.id, action: 'fermer' }, 'Entraînement fermé.');
  },

  _deverrouiller: async function (copieId) {
    if (!confirm('Déverrouiller cet exercice ? L\'étudiant pourra le continuer. Le compteur d\'incidents est conservé : une nouvelle sortie de page le verrouillera de nouveau.')) return;
    await DevoirEntrainementAdmin._action('unlockCopy', { copie_id: copieId }, 'Exercice déverrouillé.');
  },

  _rouvrir: async function () {
    var A = DevoirEntrainementAdmin;
    await A._action('updateSession', { session_id: A._session.id, action: 'rouvrir' }, 'Entraînement rouvert : chacun reprend où il en était.');
  },

  _supprimer: async function (id) {
    var s = (DevoirTdAdmin._entrainements || []).find(function (x) { return x.id === id; }) || {};
    if (!DevoirAdmin._confirmerSuppression('Supprimer définitivement « ' + (s.titre || '') + ' » (' + (s.classe_nom || '') + ') ?\n\n' +
      'Toutes ses copies, corrections et notes seront effacées, et disparaîtront du Suivi.')) return;
    if (await DevoirEntrainementAdmin._action('deleteSession', { session_id: id }, 'Entraînement supprimé.')) DevoirEntrainementAdmin._retourTd();
  },

  // Plusieurs entraînements cochés (2026-12-17) : une seule confirmation « supprimer N entraînements ».
  _supprimerSelection: async function () {
    var faites = await DevoirAdmin._supprimerSessions('ent', DevoirAdmin._selectionnees('ent', DevoirTdAdmin._entrainements || []), {
      singulier: 'entraînement', pluriel: 'entraînements',
      detail: 'Toutes leurs copies, corrections et notes seront effacées, et disparaîtront du Suivi.'
    });
    if (faites !== null) DevoirEntrainementAdmin._retourTd();
  },

  // Relecture : DevoirCorrection, une copie par exercice rendu ; retour vers le sous-onglet TD.
  _corriger: function (id) {
    var A = DevoirEntrainementAdmin;
    var session = (A._session && A._session.id === id && A._session.titre ? A._session : null) ||
      (DevoirTdAdmin._entrainements || []).find(function (s) { return s.id === id; });
    if (!session) return;
    A._prendreZone();
    DevoirTdAdmin._vue = 'correction';
    DevoirCorrection.ouvrir(A._zone, session, { retour: 'DevoirEntrainementAdmin._retourTd()', libelle: '← TD' });
  }
};

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirEntrainementAdmin;
