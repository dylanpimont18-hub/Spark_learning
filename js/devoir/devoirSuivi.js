// Suivi dans le temps du module « devoir », pour l'enseignant seul (sous-onglet « Suivi » de
// l'onglet Devoirs). Par étudiant et par chapitre : les notes validées, les critères où les
// points se perdent, les erreurs qui reviennent d'un devoir à l'autre. Par devoir, TD ou
// entraînement de la classe : le coût estimé de la pré-correction par l'IA (champ `ia_cout` des séances).
// Ne lit que des corrections VALIDÉES par l'enseignant (cahier des charges §3, principe 5).
// Rien n'est montré aux étudiants : lecture de collections que les règles Firestore réservent
// à l'admin. Seule écriture : la suppression d'une note ou des notes d'une classe, par les
// Cloud Functions deleteGrade et resetClassGrades (functions/src/notes.ts). Aucun appel
// externe : le regroupement des erreurs se fait sur l'étiquette, telle que l'enseignant l'a validée.
// `agreger` est une fonction pure (testée sous Node : scripts/test-devoir-suivi.js).
var DevoirSuivi = {
  SEUIL_RECURRENT: 2,        // une erreur « revient » à partir de 2 devoirs différents
  SEUIL_MANQUANT: 0.5,       // élément attendu non acquis : moins de la moitié de ses points
  CLE_ELEMENTS: '__elements',
  // Les cinq étapes de la démarche du technicien (mêmes libellés que côté serveur).
  ETAPES: ['Analyser', 'Choisir la méthode', 'Calculer', 'Contrôler', 'Conclure'],

  _zone: null,
  _donnees: null,            // résultat de agreger()
  _sessions: [],
  _classeId: null,
  _etudiantId: null,

  _esc: function (s) { return DevoirAdmin._esc(s); },
  _fr: function (x, d) { return Number(x).toFixed(d === undefined ? 1 : d).replace('.', ','); },
  _ms: function (ts) { return DevoirOutils.ms(ts); },

  // Moteur de la rubrique TD : global dans le navigateur, require sous Node (tests).
  _moteurTd: function () {
    return typeof DevoirTd !== 'undefined' ? DevoirTd : (typeof require === 'function' ? require('./devoirTd.js') : null);
  },

  // Étiquette d'erreur comparable d'une copie à l'autre : casse, espaces et ponctuation finale
  // (même normalisation que la déduplication des erreurs d'un TD : DevoirTd.cleErreur).
  cleErreur: function (etiquette) { return DevoirSuivi._moteurTd().cleErreur(etiquette); },

  // fiches : devoir_corrections ; copies : devoir_copies_prive (avec id) ; sessions :
  // devoir_sessions (avec id) ; exercices : banque (pour retrouver le chapitre d'une fiche
  // ancienne, enregistrée avant que la fiche ne le porte). dateDe : horodatage → millisecondes.
  // TD : une copie validée d'une séance de type « td » donne une entrée de `etudiant.td`
  // ([{ td_id, copie_id, titre, note, date }], par date). La note est DevoirTd.noteTd des fiches validées de la
  // copie (repli : note_finale de la copie). Moteur pris dans le global (navigateur) ou via require
  // (Node). Les TD n'entrent ni dans `devoirs`/`moyenne` ni dans les statistiques par chapitre.
  agreger: function (fiches, copies, sessions, exercices, dateDe) {
    var S = DevoirSuivi;
    var moteurTd = S._moteurTd();
    var ms = dateDe || S._ms;
    var chapitreExo = {};
    (exercices || []).forEach(function (x) { chapitreExo[x.id] = x.chapitre; });
    var parSession = {};
    (sessions || []).forEach(function (s) { parSession[s.id] = s; });
    var etudiants = {};
    var chapitresVus = {};
    function etu(id) {
      if (!etudiants[id]) etudiants[id] = { id: id, devoirs: [], td: [], entrainement: [], chapitres: {}, criteres: {}, demarche: {}, erreurs: {}, manquants: [], points: 0, max: 0 };
      return etudiants[id];
    }
    function dateSession(id) {
      var s = parSession[id] || {};
      return ms(s.lancee_a) || ms(s.ouverte_a) || ms(s.created_at) || 0;
    }

    function estTd(session, c) { return (session && session.type === 'td') || (c && c.type === 'td'); }
    // Entraînement en continu : une note par exercice, à part (ni moyenne, ni chapitres, ni erreurs).
    function estEntrainement(session) { return !!session && session.type === 'entrainement'; }
    var fichesTdParCopie = {};
    (fiches || []).forEach(function (f) {
      if (f.type !== 'td' || f.statut !== 'validee') return;
      (fichesTdParCopie[f.copie_id] || (fichesTdParCopie[f.copie_id] = [])).push(f);
    });

    // Notes finales : une par copie validée.
    (copies || []).forEach(function (c) {
      var corr = c.correction;
      if (!corr || corr.statut !== 'validee' || typeof corr.note_finale !== 'number') return;
      var s = parSession[c.session_id] || {};
      if (estEntrainement(s)) {
        var atts = c.attributions || {};
        var premiere = atts[Object.keys(atts)[0]] || {};
        etu(c.etudiant_id).entrainement.push({
          session_id: c.session_id, copie_id: c.id, session_titre: s.titre || 'Entraînement', titre: premiere.titre || 'Exercice',
          note: corr.note_finale, date: ms(corr.validee_a) || dateSession(c.session_id)
        });
        return;
      }
      if (estTd(s, c)) {
        var fs = fichesTdParCopie[c.id];
        var note = fs && fs.length && moteurTd ? moteurTd.noteTd(fs).note : corr.note_finale;
        var td = s.td || {};
        etu(c.etudiant_id).td.push({
          td_id: td.id || c.td_id || null, session_id: c.session_id, copie_id: c.id, titre: td.titre || s.titre || 'TD', note: note,
          date: ms(corr.validee_a) || dateSession(c.session_id) || ms(c.rendu_a) || ms(c.created_at) || 0
        });
        return;
      }
      etu(c.etudiant_id).devoirs.push({
        session_id: c.session_id, copie_id: c.id, titre: s.titre || 'Devoir', classe_id: s.classe_id || null,
        date_ms: dateSession(c.session_id) || ms(corr.validee_a), note: corr.note_finale, note_sur: corr.note_sur || 20
      });
    });

    // Détail par exercice : fiches validées et comptées dans la note.
    (fiches || []).forEach(function (f) {
      if (f.type === 'td' || estTd(parSession[f.session_id]) || estEntrainement(parSession[f.session_id])) return;
      if (f.statut !== 'validee' || !f.compte_dans_note || !f.finale) return;
      var e = etu(f.etudiant_id);
      var chapitre = f.chapitre || chapitreExo[f.exercice_id] || '?';
      chapitresVus[chapitre] = true;
      var ch = e.chapitres[chapitre] || (e.chapitres[chapitre] = { points: 0, max: 0, n: 0, sessions: {} });
      ch.points += f.finale.note || 0;
      ch.max += f.finale.note_max || 0;
      ch.n++;
      ch.sessions[f.session_id] = true;
      e.points += f.finale.note || 0;
      e.max += f.finale.note_max || 0;
      (f.finale.criteres || []).forEach(function (c) {
        var element = c.nature === 'element';
        var cle = element ? S.CLE_ELEMENTS : c.critere_id;
        var k = e.criteres[cle] || (e.criteres[cle] = { cle: cle, label: element ? 'Éléments rédigés' : c.label, points: 0, max: 0, n: 0 });
        k.points += c.points_obtenus || 0;
        k.max += c.points_max || 0;
        k.n++;
        if (element && c.points_max > 0 && (c.points_obtenus || 0) < S.SEUIL_MANQUANT * c.points_max) {
          e.manquants.push({ label: c.label, chapitre: chapitre, titre: f.titre || f.exercice_id || '', session_id: f.session_id, points: c.points_obtenus || 0, max: c.points_max, date_ms: dateSession(f.session_id) });
        }
      });
      // Démarche du technicien : étapes relevées dans cette copie (cinq libellés imposés).
      ((f.ia && f.ia.etapes) || []).forEach(function (x) {
        if (!x || S.ETAPES.indexOf(x.libelle) === -1) return;
        var d = e.demarche[x.libelle] || (e.demarche[x.libelle] = { libelle: x.libelle, validee: 0, erreur: 0, absente: 0, n: 0 });
        if (d[x.statut] !== undefined) { d[x.statut]++; d.n++; }
      });
      (f.finale.erreurs || []).forEach(function (x) {
        var cle = S.cleErreur(x && x.etiquette);
        if (!cle) return;
        var r = e.erreurs[cle] || (e.erreurs[cle] = { cle: cle, etiquette: String(x.etiquette).trim(), n: 0, majeures: 0, sessions: {}, chapitres: {}, exemples: [], derniere_ms: 0 });
        r.n++;
        if (x.gravite === 'majeure') r.majeures++;
        r.sessions[f.session_id] = true;
        r.chapitres[chapitre] = true;
        if (x.description && r.exemples.length < 3 && r.exemples.indexOf(x.description) === -1) r.exemples.push(x.description);
        r.derniere_ms = Math.max(r.derniere_ms, dateSession(f.session_id));
      });
    });

    Object.keys(etudiants).forEach(function (id) {
      var e = etudiants[id];
      e.devoirs.sort(function (a, b) { return a.date_ms - b.date_ms; });
      e.moyenne = e.devoirs.length ? e.devoirs.reduce(function (s, d) { return s + d.note; }, 0) / e.devoirs.length : null;
      e.td.sort(function (a, b) { return a.date - b.date; });
      e.entrainement.sort(function (a, b) { return a.date - b.date; });
      e.moyenneTd = e.td.length ? e.td.reduce(function (t, x) { return t + x.note; }, 0) / e.td.length : null;
      e.manquants.sort(function (a, b) { return b.date_ms - a.date_ms; });
      var liste = Object.keys(e.erreurs).map(function (k) {
        var r = e.erreurs[k];
        r.devoirs = Object.keys(r.sessions).length;
        r.recurrent = r.devoirs >= S.SEUIL_RECURRENT;
        return r;
      }).sort(function (a, b) { return b.devoirs - a.devoirs || b.n - a.n || a.etiquette.localeCompare(b.etiquette, 'fr'); });
      e.recurrentes = liste.filter(function (r) { return r.recurrent; });
      e.isolees = liste.filter(function (r) { return !r.recurrent; });
    });
    return { etudiants: etudiants, chapitres: Object.keys(chapitresVus).sort() };
  },

  // Note sur 20 d'un cumul de points (affichage ; l'arrondi officiel reste celui de la copie).
  sur20: function (points, max) { return max > 0 ? points / max * 20 : null; },

  // Erreurs les plus répandues dans un groupe d'étudiants : { etiquette, etudiants, occurrences }.
  frequentes: function (donnees, ids) {
    var S = DevoirSuivi;
    var parCle = {};
    ids.forEach(function (id) {
      var e = donnees.etudiants[id];
      if (!e) return;
      Object.keys(e.erreurs).forEach(function (k) {
        var r = e.erreurs[k];
        var g = parCle[k] || (parCle[k] = { etiquette: r.etiquette, etudiants: 0, occurrences: 0 });
        g.etudiants++;
        g.occurrences += r.n;
      });
    });
    return Object.keys(parCle).map(function (k) { return parCle[k]; })
      .sort(function (a, b) { return b.etudiants - a.etudiants || b.occurrences - a.occurrences || a.etiquette.localeCompare(b.etiquette, 'fr'); });
  },

  // ── Export vers Pronote (fonctions pures) ─────────────────────────────────
  // Pronote reçoit une colonne de notes collée dans la colonne d'un devoir : les notes se
  // remplissent dans l'ordre des lignes. Chaque étudiant de la liste a donc une ligne, vide s'il
  // n'a pas de note validée, pour que rien ne se décale.

  // Devoirs (évaluations et TD) de la classe ayant au moins une note validée, du plus ancien au
  // plus récent : [{ session_id, titre, type, date, n, note_sur }].
  devoirsDeLaClasse: function (donnees, sessions, classeId, dateDe) {
    var ms = dateDe || DevoirSuivi._ms;
    var parSession = {};
    Object.keys(donnees.etudiants).forEach(function (id) {
      var d = donnees.etudiants[id];
      d.devoirs.concat(d.td).forEach(function (x) {
        var n = parSession[x.session_id] || (parSession[x.session_id] = { etudiants: {}, note_sur: x.note_sur || 20 });
        n.etudiants[id] = true;
      });
    });
    return (sessions || []).filter(function (s) { return s.classe_id === classeId && parSession[s.id]; }).map(function (s) {
      return {
        session_id: s.id, titre: s.type === 'td' ? ((s.td && s.td.titre) || s.titre || 'TD') : (s.titre || 'Devoir'),
        type: s.type === 'td' ? 'td' : 'evaluation', date: ms(s.lancee_a) || ms(s.ouverte_a) || ms(s.created_at) || 0,
        n: Object.keys(parSession[s.id].etudiants).length, note_sur: parSession[s.id].note_sur
      };
    }).sort(function (a, b) { return a.date - b.date; });
  },

  // Une ligne par étudiant, dans l'ordre de `etudiants` ([{ id, nom }]) : { nom, note } (null : pas
  // de note validée pour ce devoir). Deux copies validées du même devoir : la dernière l'emporte.
  notesDuDevoir: function (donnees, etudiants, sessionId) {
    return etudiants.map(function (x) {
      var d = donnees.etudiants[x.id];
      var note = null;
      if (d) d.devoirs.concat(d.td).forEach(function (n) { if (n.session_id === sessionId && typeof n.note === 'number') note = n.note; });
      return { nom: x.nom, note: note };
    });
  },

  // Note à la française, sans zéro inutile : 12,5 ; 14 ; 13,25. Vide sans note.
  notePronote: function (note) {
    if (typeof note !== 'number' || !isFinite(note)) return '';
    return String(Math.round(note * 100) / 100).replace('.', ',');
  },

  // Colonne à coller dans Pronote : une note par ligne, rien d'autre.
  textePronote: function (lignes) {
    return lignes.map(function (l) { return DevoirSuivi.notePronote(l.note); }).join('\r\n');
  },

  // CSV pour Excel (point-virgule, BOM UTF-8) : nom et note, pour vérifier ou importer.
  csvPronote: function (lignes, titre) {
    function champ(v) { v = String(v); return /[;"\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
    return '﻿' + [champ('Nom') + ';' + champ(titre || 'Note')].concat(lignes.map(function (l) {
      return champ(l.nom) + ';' + DevoirSuivi.notePronote(l.note);
    })).join('\r\n') + '\r\n';
  },

  // ── Coût de l'IA (fonctions pures) ──────────────────────────────────────
  // Chaque séance (évaluation, TD, entraînement) porte `ia_cout`, cumulé par les Cloud Functions à
  // chaque appel facturé (functions/src/correction.ts) : { appels, jetons_entree, jetons_sortie,
  // jetons_cache_ecriture, jetons_cache_lecture, cout_usd, appels_sans_prix }. Le coût est une
  // estimation (jetons × table de prix du serveur) : la facture d'Anthropic fait foi.

  // « IA : ≈ 1,15 € · 45 appels » (dollars convertis par DevoirOutils.euros) ; vide si aucun appel.
  texteCoutIa: function (c) {
    if (!c || !(c.appels > 0)) return '';
    var cout = typeof c.cout_usd === 'number' && isFinite(c.cout_usd) ? c.cout_usd : 0;
    var t = 'IA : ≈ ' + DevoirOutils.euros(cout) + ' · ' + c.appels + ' appel' + (c.appels > 1 ? 's' : '');
    if (c.appels_sans_prix > 0) t += ' (dont ' + c.appels_sans_prix + ' sans prix connu)';
    return t;
  },

  // Séances de la classe qui ont fait appel à l'IA, de la plus ancienne à la plus récente, et total :
  // { lignes: [{ session_id, titre, type: 'evaluation'|'td'|'entrainement', date, cout }], total }.
  coutsIaDeLaClasse: function (sessions, classeId, dateDe) {
    var ms = dateDe || DevoirSuivi._ms;
    var total = { appels: 0, cout_usd: 0, appels_sans_prix: 0, jetons_entree: 0, jetons_sortie: 0 };
    var lignes = (sessions || []).filter(function (s) {
      return s.classe_id === classeId && s.ia_cout && s.ia_cout.appels > 0;
    }).map(function (s) {
      var c = s.ia_cout;
      total.appels += c.appels;
      total.cout_usd += typeof c.cout_usd === 'number' ? c.cout_usd : 0;
      total.appels_sans_prix += c.appels_sans_prix || 0;
      total.jetons_entree += c.jetons_entree || 0;
      total.jetons_sortie += c.jetons_sortie || 0;
      return {
        session_id: s.id,
        titre: s.type === 'td' ? ((s.td && s.td.titre) || s.titre || 'TD') : (s.titre || (s.type === 'entrainement' ? 'Entraînement' : 'Devoir')),
        type: s.type === 'td' ? 'td' : (s.type === 'entrainement' ? 'entrainement' : 'evaluation'),
        date: ms(s.lancee_a) || ms(s.ouverte_a) || ms(s.created_at) || 0,
        cout: c
      };
    }).sort(function (a, b) { return a.date - b.date; });
    total.cout_usd = Math.round(total.cout_usd * 1e6) / 1e6;
    return { lignes: lignes, total: total };
  },

  // Bloc « Coût de l'IA » sous le tableau : une ligne par devoir, TD ou entraînement de la classe.
  _htmlCoutIa: function () {
    var S = DevoirSuivi;
    var e = S._esc;
    var r = S.coutsIaDeLaClasse(S._sessions, S._classeId);
    if (!r.lignes.length) return '';
    var types = { evaluation: 'Évaluation', td: 'TD', entrainement: 'Entraînement' };
    var lignes = r.lignes.map(function (x) {
      return '<tr data-session="' + e(x.session_id) + '"><td>' + e(S._date(x.date)) + '</td><td>' + e(x.titre) + '</td><td>' + types[x.type] + '</td>' +
        '<td class="su-cout-ia">' + e(S.texteCoutIa(x.cout)) + '</td></tr>';
    }).join('');
    return '<section class="su-bloc" id="su-cout-ia"><h4 class="dv-h4">Coût de l\'IA</h4>' +
      '<table class="dv-table"><thead><tr><th>Date</th><th>Devoir</th><th>Type</th><th>Pré-correction</th></tr></thead><tbody>' + lignes + '</tbody>' +
      '<tfoot><tr><td></td><td><strong>Total de la classe</strong></td><td></td><td class="su-cout-ia"><strong>' + e(S.texteCoutIa(r.total)) + '</strong></td></tr></tfoot></table>' +
      '<p class="dv-aide">Estimation en euros (dollars US convertis à ' + e(String(DevoirOutils.TAUX_EUR_PAR_USD).replace('.', ',')) + ' € pour 1 $, taux relevé le ' + e(DevoirOutils.TAUX_RELEVE_LE) + ') d\'après les jetons comptés par l\'API à chaque appel (nouveaux essais et pré-corrections relancées compris) et la table de prix du serveur. ' +
      'La facture d\'Anthropic fait foi. Les pré-corrections faites avant le 15/12/2026 ne sont pas comptées.</p></section>';
  },

  // ── Écran ────────────────────────────────────────────────────────────────
  render: async function (zone) {
    var S = DevoirSuivi;
    S._zone = zone;
    zone.innerHTML = '<div class="ap-loading">Chargement...</div>';
    try {
      var r = await Promise.all([DevoirStore.listFichesValidees(), DevoirStore.listCopiesValidees(), DevoirStore.listSessions()]);
      S._sessions = r[2];
      S._donnees = S.agreger(r[0], r[1], r[2], DevoirAdmin._exercices);
    } catch (err) {
      console.error('[DevoirSuivi] lecture :', err);
      zone.innerHTML = '<p class="dv-vide">Impossible de lire les corrections : ' + S._esc(err.message || err.code) + '</p>';
      return;
    }
    var classes = DevoirAdmin._classes;
    if (!S._classeId || !classes.some(function (c) { return c.id === S._classeId; })) S._classeId = classes.length ? classes[0].id : null;
    S._etudiantId = null;
    S._afficher();
  },

  _etudiantsDeLaClasse: function () {
    var S = DevoirSuivi;
    var classe = DevoirAdmin._classes.find(function (c) { return c.id === S._classeId; });
    var liste = classe ? (classe.etudiants || []).map(function (x) { return { id: x.id, nom: x.nom }; }) : [];
    // Étudiant sorti de la liste depuis, mais qui a des copies validées dans cette classe.
    var connus = {};
    liste.forEach(function (x) { connus[x.id] = true; });
    S._sessions.filter(function (s) { return s.classe_id === S._classeId; }).forEach(function (s) {
      (s.etudiants || []).forEach(function (x) {
        if (!connus[x.id] && S._donnees.etudiants[x.id]) { connus[x.id] = true; liste.push({ id: x.id, nom: x.nom }); }
      });
    });
    return liste.sort(function (a, b) { return a.nom.localeCompare(b.nom, 'fr'); });
  },

  _niveau: function (note) { return note === null ? 'info' : note >= 12 ? 'ok' : note >= 8 ? 'avert' : 'ko'; },

  _afficher: function () {
    var S = DevoirSuivi;
    var e = S._esc;
    if (!S._zone || !document.body.contains(S._zone)) return;
    var classes = DevoirAdmin._classes;
    if (!classes.length) { S._zone.innerHTML = '<p class="dv-vide">Aucune classe pour l\'instant.</p>'; return; }
    var etudiants = S._etudiantsDeLaClasse();
    var D = S._donnees;
    var avecDonnees = etudiants.filter(function (x) { return D.etudiants[x.id]; });
    var chapitres = D.chapitres.filter(function (ch) { return avecDonnees.some(function (x) { return D.etudiants[x.id].chapitres[ch]; }); });
    var entete = '<div class="dv-toolbar"><label class="dv-label su-classe">Classe<select class="dv-input" id="su-classe" onchange="DevoirSuivi._classeId = this.value; DevoirSuivi._etudiantId = null; DevoirSuivi._afficher()">' +
      classes.map(function (c) { return '<option value="' + e(c.id) + '"' + (c.id === S._classeId ? ' selected' : '') + '>' + e(c.nom) + ' (' + e(c.annee_scolaire) + ')</option>'; }).join('') + '</select></label>' +
      (S._nbNotes(avecDonnees) ? '<button class="ap-reject-btn" id="su-reinitialiser" onclick="DevoirSuivi._reinitialiserClasse()" title="Supprime définitivement toutes les notes de cette classe (copies, corrections, captures)">Réinitialiser le suivi de la classe</button>' : '') +
      '</div>' +
      '<p class="dv-aide">Suivi réservé à l\'enseignant : il ne repose que sur les copies que vous avez <strong>validées</strong>, et rien n\'est communiqué aux étudiants. ' +
      'Dans chaque case : la note sur 20 obtenue sur les exercices du chapitre, et le nombre d\'exercices notés.</p>';
    if (!avecDonnees.length) {
      S._zone.innerHTML = entete + '<p class="dv-vide" id="su-vide">Aucune copie validée pour cette classe. Le suivi se remplit à mesure que vous validez des corrections (onglets Évaluations ou TD → Corriger).</p>' + S._htmlCoutIa();
      return;
    }
    var lignes = etudiants.map(function (x) {
      var d = D.etudiants[x.id];
      if (!d) return '<tr class="ds-ligne ds-ligne--absent"><td>' + e(x.nom) + '</td><td colspan="' + (chapitres.length + 3) + '"><span class="dv-carte-meta">aucune copie validée</span></td></tr>';
      var cases = chapitres.map(function (ch) {
        var c = d.chapitres[ch];
        if (!c) return '<td class="su-case">—</td>';
        var note = S.sur20(c.points, c.max);
        return '<td class="su-case" data-chapitre="' + e(ch) + '"><span class="dv-etat dv-etat--' + S._niveau(note) + '">' + e(S._fr(note)) + '</span> <span class="dv-carte-meta">' + c.n + ' ex.</span></td>';
      }).join('');
      var rec = d.recurrentes.length;
      return '<tr class="ds-ligne su-ligne' + (x.id === S._etudiantId ? ' su-ligne--active' : '') + '" data-etudiant="' + e(x.id) + '">' +
        '<td><button class="dv-btn-lien su-nom" onclick="DevoirSuivi._ouvrir(\'' + e(x.id) + '\')">' + e(x.nom) + '</button></td>' +
        '<td class="su-case su-moyenne">' + (d.moyenne === null ? '—' : '<strong>' + e(S._fr(d.moyenne)) + '</strong> <span class="dv-carte-meta">' + d.devoirs.length + ' devoir' + (d.devoirs.length > 1 ? 's' : '') + '</span>') + '</td>' +
        '<td class="su-case su-moyenne-td">' + (d.moyenneTd === null ? '—' : '<span class="dv-etat dv-etat--' + S._niveau(d.moyenneTd) + '">' + e(S._fr(d.moyenneTd)) + '</span>') + '</td>' +
        cases +
        '<td>' + (rec ? '<span class="dv-etat dv-etat--avert">' + rec + ' erreur' + (rec > 1 ? 's' : '') + ' qui revien' + (rec > 1 ? 'nent' : 't') + '</span>' : '<span class="dv-carte-meta">—</span>') + '</td>' +
      '</tr>';
    }).join('');
    var titres = chapitres.map(function (ch) {
      var c = DevoirEngine.chapitreDe(ch);
      return '<th title="' + e(c ? c.titre : 'chapitre inconnu') + '">' + e(ch) + '</th>';
    }).join('');
    var frequentes = S.frequentes(D, avecDonnees.map(function (x) { return x.id; })).filter(function (g) { return g.etudiants >= 2; }).slice(0, 8);
    S._zone.innerHTML = entete +
      '<div class="su-defilement"><table class="dv-table ds-table su-table"><thead><tr><th>Étudiant</th><th>Moyenne des devoirs</th><th>TD (moy.)</th>' + titres + '<th>Erreurs</th></tr></thead><tbody>' + lignes + '</tbody></table></div>' +
      S._htmlPronote(etudiants.length) +
      S._htmlCoutIa() +
      (frequentes.length ? '<section class="su-bloc" id="su-classe-erreurs"><h4 class="dv-h4">Erreurs partagées par plusieurs étudiants</h4><ul class="dc-liste">' + frequentes.map(function (g) {
        return '<li><strong>' + e(g.etiquette) + '</strong> — ' + g.etudiants + ' étudiants, ' + g.occurrences + ' fois</li>';
      }).join('') + '</ul><p class="dv-aide">Utile pour préparer une correction collective.</p></section>' : '') +
      '<div id="su-detail">' + (S._etudiantId ? S._htmlEtudiant(S._etudiantId) : '<p class="dv-aide">Cliquez sur un nom pour voir le détail : devoirs, chapitres, critères, erreurs qui reviennent.</p>') + '</div>';
  },

  // Bloc « Exporter vers Pronote » : un devoir par ligne, copie de la colonne ou CSV.
  _htmlPronote: function (nbEtudiants) {
    var S = DevoirSuivi;
    var e = S._esc;
    var devoirs = S.devoirsDeLaClasse(S._donnees, S._sessions, S._classeId);
    if (!devoirs.length) return '';
    var lignes = devoirs.map(function (x) {
      return '<tr data-session="' + e(x.session_id) + '"><td>' + e(S._date(x.date)) + '</td><td>' + e(x.titre) + '</td>' +
        '<td>' + (x.type === 'td' ? 'TD' : 'Évaluation') + '</td><td>' + x.n + ' / ' + nbEtudiants + (x.note_sur !== 20 ? ' <span class="dv-carte-meta">(sur ' + e(x.note_sur) + ')</span>' : '') + '</td>' +
        '<td class="su-pronote-actions"><button class="dv-btn-lien su-pronote-copier" onclick="DevoirSuivi._copierPronote(\'' + e(x.session_id) + '\')">Copier pour Pronote</button> ' +
        '<button class="dv-btn-lien su-pronote-csv" onclick="DevoirSuivi._csvPronote(\'' + e(x.session_id) + '\')">CSV</button></td></tr>';
    }).join('');
    return '<section class="su-bloc" id="su-pronote"><h4 class="dv-h4">Exporter vers Pronote</h4>' +
      '<table class="dv-table"><thead><tr><th>Date</th><th>Devoir</th><th>Type</th><th>Notes validées</th><th></th></tr></thead><tbody>' + lignes + '</tbody></table>' +
      '<p class="dv-aide"><strong>Copier pour Pronote</strong> met dans le presse-papiers une note par étudiant, dans l\'ordre alphabétique de cette classe. ' +
      'Une case reste vide pour un étudiant sans note validée, pour que rien ne se décale. Dans Pronote, créez le devoir, cliquez sur la case du premier étudiant, puis collez (Ctrl+V). ' +
      'Vérifiez avant de coller que l\'ordre des noms est le même que dans Pronote. Le <strong>CSV</strong> contient les noms et les notes, à ouvrir dans Excel pour contrôler.</p></section>';
  },

  _devoirPronote: function (sessionId) {
    var S = DevoirSuivi;
    var devoir = S.devoirsDeLaClasse(S._donnees, S._sessions, S._classeId).find(function (x) { return x.session_id === sessionId; });
    return { devoir: devoir || { titre: 'Devoir', date: 0 }, lignes: S.notesDuDevoir(S._donnees, S._etudiantsDeLaClasse(), sessionId) };
  },

  _copierPronote: async function (sessionId) {
    var S = DevoirSuivi;
    var x = S._devoirPronote(sessionId);
    var texte = S.textePronote(x.lignes);
    var n = x.lignes.filter(function (l) { return l.note !== null; }).length;
    var ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(texte); ok = true; }
    } catch (err) { ok = false; }
    if (!ok) {
      // Repli (presse-papiers refusé) : sélection d'une zone de texte cachée.
      var t = document.createElement('textarea');
      t.value = texte;
      t.setAttribute('readonly', '');
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.appendChild(t);
      t.select();
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(t);
    }
    if (ok) DevoirAdmin._toast(x.lignes.length + ' ligne' + (x.lignes.length > 1 ? 's' : '') + ' copiée' + (x.lignes.length > 1 ? 's' : '') + ' (' + n + ' note' + (n > 1 ? 's' : '') + '). Collez-les dans Pronote sur la case du premier étudiant.', 'success');
    else DevoirAdmin._toast('Copie impossible dans ce navigateur : utilisez le CSV.', 'error');
  },

  _csvPronote: function (sessionId) {
    var S = DevoirSuivi;
    var x = S._devoirPronote(sessionId);
    var classe = DevoirAdmin._classes.find(function (c) { return c.id === S._classeId; }) || {};
    var nom = [classe.nom || 'classe', x.devoir.titre, x.devoir.date ? new Date(x.devoir.date).toISOString().slice(0, 10) : '']
      .filter(Boolean).join(' - ').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120);
    var blob = new Blob([S.csvPronote(x.lignes, x.devoir.titre)], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = nom + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  },

  _ouvrir: function (id) {
    DevoirSuivi._etudiantId = id;
    DevoirSuivi._afficher();
    var z = document.getElementById('su-detail');
    if (z && z.scrollIntoView) z.scrollIntoView({ block: 'nearest' });
  },

  _date: function (ms) { return ms ? new Date(ms).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' }) : ''; },

  _dateCourte: function (ms) { return ms ? new Date(ms).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' }) : ''; },

  _htmlEtudiant: function (id) {
    var S = DevoirSuivi;
    var e = S._esc;
    var d = S._donnees.etudiants[id];
    var nom = (S._etudiantsDeLaClasse().find(function (x) { return x.id === id; }) || {}).nom || id;
    if (!d) return '<p class="dv-vide">Aucune copie validée pour ' + e(nom) + '.</p>';
    var devoirs = d.devoirs.map(function (x) {
      return '<tr data-copie="' + e(x.copie_id) + '"><td>' + e(S._date(x.date_ms)) + '</td><td>' + e(x.titre) + '</td><td class="dc-note">' + e(S._fr(x.note)) + ' / ' + e(x.note_sur) + '</td>' + S._celluleSupprimer(x.copie_id) + '</tr>';
    }).join('');
    var chapitres = Object.keys(d.chapitres).sort().map(function (ch) {
      var c = d.chapitres[ch];
      var note = S.sur20(c.points, c.max);
      var def = DevoirEngine.chapitreDe(ch);
      return '<tr><td>' + e(ch + (def ? ' · ' + def.titre : '')) + '</td><td>' + c.n + '</td><td>' + Object.keys(c.sessions).length + '</td>' +
        '<td class="dc-note"><span class="dv-etat dv-etat--' + S._niveau(note) + '">' + e(S._fr(note)) + ' / 20</span></td></tr>';
    }).join('');
    var ordre = ['methode', 'calcul', 'resultat', 'unite', S.CLE_ELEMENTS];
    var criteres = Object.keys(d.criteres).sort(function (a, b) {
      var ia = ordre.indexOf(a), ib = ordre.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib) || a.localeCompare(b);
    }).map(function (k) {
      var c = d.criteres[k];
      var taux = c.max > 0 ? Math.round(c.points / c.max * 100) : 0;
      return '<div class="su-critere" data-critere="' + e(k) + '"><span class="su-critere-label">' + e(c.label) + '</span>' +
        '<span class="su-barre" role="img" aria-label="' + taux + ' % des points"><span class="su-barre-plein su-barre-plein--' + (taux >= 60 ? 'ok' : taux >= 40 ? 'avert' : 'ko') + '" style="width:' + taux + '%"></span></span>' +
        '<span class="su-critere-taux">' + taux + ' %</span><span class="dv-carte-meta">' + c.n + ' fois noté</span></div>';
    }).join('');
    var demarche = S.ETAPES.filter(function (k) { return d.demarche[k]; }).map(function (k) {
      var x = d.demarche[k];
      var taux = x.n ? Math.round(x.validee / x.n * 100) : 0;
      return '<div class="su-critere" data-etape="' + e(k) + '"><span class="su-critere-label">' + e(k) + '</span>' +
        '<span class="su-barre" role="img" aria-label="' + taux + ' % des exercices"><span class="su-barre-plein su-barre-plein--' + (taux >= 60 ? 'ok' : taux >= 40 ? 'avert' : 'ko') + '" style="width:' + taux + '%"></span></span>' +
        '<span class="su-critere-taux">' + taux + ' %</span><span class="dv-carte-meta">' + x.validee + ' sur ' + x.n + (x.erreur ? ', ' + x.erreur + ' en erreur' : '') + '</span></div>';
    }).join('');
    var tds = d.td.map(function (x) {
      return '<tr data-copie="' + e(x.copie_id) + '"><td>' + e(S._dateCourte(x.date)) + '</td><td>' + e(x.titre) + '</td><td class="dc-note"><span class="dv-etat dv-etat--' + S._niveau(x.note) + '">' + e(S._fr(x.note)) + ' / 20</span></td>' + S._celluleSupprimer(x.copie_id) + '</tr>';
    }).join('');
    // Entraînement : une ligne par exercice validé (aucune moyenne : la note d'entraînement sera
    // définie plus tard).
    var entrainements = (d.entrainement || []).map(function (x) {
      return '<tr data-copie="' + e(x.copie_id) + '"><td>' + e(S._dateCourte(x.date)) + '</td><td>' + e(x.titre) + ' <span class="dv-carte-meta">' + e(x.session_titre) + '</span></td><td class="dc-note"><span class="dv-etat dv-etat--' + S._niveau(x.note) + '">' + e(S._fr(x.note)) + ' / 20</span></td>' + S._celluleSupprimer(x.copie_id) + '</tr>';
    }).join('');
    function ligneErreur(r) {
      return '<li><strong>' + e(r.etiquette) + '</strong> — ' + r.n + ' fois, sur ' + r.devoirs + ' devoir' + (r.devoirs > 1 ? 's' : '') +
        ' <span class="dv-carte-meta">(chapitre' + (Object.keys(r.chapitres).length > 1 ? 's' : '') + ' ' + e(Object.keys(r.chapitres).sort().join(', ')) +
        (r.majeures ? ' ; ' + r.majeures + ' majeure' + (r.majeures > 1 ? 's' : '') : '') + (r.derniere_ms ? ' ; dernière fois le ' + e(S._date(r.derniere_ms)) : '') + ')</span>' +
        (r.exemples.length ? '<span class="su-exemple">' + e(r.exemples[0]) + '</span>' : '') + '</li>';
    }
    var manquants = d.manquants.slice(0, 12).map(function (m) {
      return '<li><strong>' + e(m.label) + '</strong> <span class="dv-carte-meta">(chapitre ' + e(m.chapitre) + ', ' + e(m.titre) + ' : ' + e(S._fr(m.points, 0)) + ' / ' + e(S._fr(m.max, 0)) + ')</span></li>';
    }).join('');
    return '<section class="su-etudiant" data-etudiant="' + e(id) + '">' +
      '<h4 class="dv-h4" id="su-etudiant-nom">' + e(nom) + (d.moyenne !== null ? ' <span class="dv-carte-meta">moyenne ' + e(S._fr(d.moyenne)) + ' / 20 sur ' + d.devoirs.length + ' devoir' + (d.devoirs.length > 1 ? 's' : '') + '</span>' : '') + '</h4>' +
      '<div class="su-grille">' +
        '<div class="su-bloc"><div class="dc-colonne-titre">Devoirs validés</div>' +
          (devoirs ? '<table class="dv-table"><thead><tr><th>Date</th><th>Devoir</th><th>Note</th><th></th></tr></thead><tbody>' + devoirs + '</tbody></table>' : '<p class="dv-vide">Aucun.</p>') + '</div>' +
        '<div class="su-bloc" id="su-td"><div class="dc-colonne-titre">TD</div>' +
          (tds ? '<table class="dv-table"><thead><tr><th>Date</th><th>TD</th><th>Note</th><th></th></tr></thead><tbody>' + tds + '</tbody></table>' : '<p class="dv-vide">Aucun TD corrigé pour l\'instant.</p>') + '</div>' +
        (entrainements ? '<div class="su-bloc" id="su-entrainement"><div class="dc-colonne-titre">Entraînement (' + d.entrainement.length + ' exercice' + (d.entrainement.length > 1 ? 's' : '') + ' validé' + (d.entrainement.length > 1 ? 's' : '') + ')</div>' +
          '<table class="dv-table"><thead><tr><th>Date</th><th>Exercice</th><th>Note</th><th></th></tr></thead><tbody>' + entrainements + '</tbody></table>' +
          '<p class="dv-aide">Hors moyenne et hors statistiques par chapitre.</p></div>' : '') +
        '<div class="su-bloc"><div class="dc-colonne-titre">Par chapitre</div>' +
          '<table class="dv-table"><thead><tr><th>Chapitre</th><th>Exercices</th><th>Devoirs</th><th>Résultat</th></tr></thead><tbody>' + chapitres + '</tbody></table></div>' +
        '<div class="su-bloc"><div class="dc-colonne-titre">Où les points se perdent</div>' + criteres +
          '<p class="dv-aide">Part des points obtenus sur chaque critère du barème, tous devoirs validés confondus.</p></div>' +
        (demarche ? '<div class="su-bloc" id="su-demarche"><div class="dc-colonne-titre">Démarche du technicien</div>' + demarche +
          '<p class="dv-aide">Part des exercices où l\'étape a été relevée comme faite, dans les copies que vous avez validées. Une étape n\'est comptée que si l\'énoncé l\'appelait.</p></div>' : '') +
        '<div class="su-bloc" id="su-recurrentes"><div class="dc-colonne-titre">Erreurs qui reviennent</div>' +
          (d.recurrentes.length ? '<ul class="dc-liste">' + d.recurrentes.map(ligneErreur).join('') + '</ul>'
            : '<p class="dv-vide">Aucune erreur relevée sur deux devoirs différents.</p>') +
          (d.isolees.length ? '<details class="dv-details"><summary>Erreurs relevées une seule fois (' + d.isolees.length + ')</summary><ul class="dc-liste">' + d.isolees.map(ligneErreur).join('') + '</ul></details>' : '') + '</div>' +
        (manquants ? '<div class="su-bloc" id="su-manquants"><div class="dc-colonne-titre">Arguments attendus non acquis (questions rédigées)</div><ul class="dc-liste">' + manquants + '</ul></div>' : '') +
      '</div></section>';
  },

  // ── Suppression des notes (définitive : copie, correction, captures) ─────────
  _nbNotes: function (etudiants) {
    var D = DevoirSuivi._donnees;
    return etudiants.reduce(function (n, x) { var d = D.etudiants[x.id]; return n + (d ? d.devoirs.length + d.td.length + (d.entrainement || []).length : 0); }, 0);
  },

  _celluleSupprimer: function (copieId) {
    var e = DevoirSuivi._esc;
    return '<td><button class="dv-btn-lien su-supprimer" onclick="DevoirSuivi._supprimerNote(\'' + e(copieId) + '\')">Supprimer</button></td>';
  },

  // Vrai si l'appel a réussi ; le message de succès est construit d'après la réponse.
  _appeler: async function (nom, donnees, succes) {
    var r = await DevoirAdmin._action(nom, donnees, null, 'DevoirSuivi');
    if (!r) return false;
    DevoirAdmin._toast(succes(r), 'success');
    return true;
  },

  _supprimerNote: async function (copieId) {
    var S = DevoirSuivi;
    var d = S._donnees.etudiants[S._etudiantId] || { devoirs: [], td: [], entrainement: [] };
    var note = d.devoirs.concat(d.td, d.entrainement || []).find(function (x) { return x.copie_id === copieId; });
    var nom = (S._etudiantsDeLaClasse().find(function (x) { return x.id === S._etudiantId; }) || {}).nom || '';
    if (!DevoirAdmin._confirmerSuppression('Supprimer la note de ' + nom + (note ? ' (' + note.titre + ' : ' + S._fr(note.note) + ' / 20)' : '') + ' ?\n\n' +
      'La copie, sa correction et ses captures seront effacées définitivement. Pour un TD, l\'étudiant pourra le refaire.', nom)) return;
    if (await S._appeler('deleteGrade', { copie_id: copieId }, function () { return 'Note supprimée.'; })) S.render(S._zone);
  },

  _reinitialiserClasse: async function () {
    var S = DevoirSuivi;
    var classe = DevoirAdmin._classes.find(function (c) { return c.id === S._classeId; });
    if (!classe) return;
    var n = S._nbNotes(S._etudiantsDeLaClasse());
    if (!DevoirAdmin._confirmerSuppression('Réinitialiser le suivi de « ' + classe.nom + ' » ?\n\n' +
      'Les ' + n + ' note' + (n > 1 ? 's' : '') + ' de cette classe (évaluations et TD) seront supprimées définitivement, avec les copies, les corrections et les captures. ' +
      'Les copies pas encore validées restent.', classe.nom)) return;
    var ok = await S._appeler('resetClassGrades', { classe_id: classe.id }, function (r) {
      return r.supprimees + ' note' + (r.supprimees > 1 ? 's supprimées' : ' supprimée') + (r.refusees ? ' ; ' + r.refusees + ' copie(s) en cours laissée(s) de côté' : '') + '.';
    });
    if (ok) S.render(S._zone);
  }
};

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirSuivi;
