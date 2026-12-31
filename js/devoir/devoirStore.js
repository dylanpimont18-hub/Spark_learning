// Accès Firestore du module « devoir », côté enseignant (compte admin).
// Classes et banque (devoir_classes, devoir_exercices) : lecture et écriture directes, admin seul.
// Passage en classe (devoir_sessions, devoir_copies, devoir_copies_prive, devoir_evenements,
// devoir_corrections) : lecture seule ici, en temps réel ; toute écriture passe par une Cloud
// Function (DevoirFirebase.appeler). Voir firestore.rules.
var DevoirStore = {
  _db: function () { return firebase.firestore(); },
  _now: function () { return firebase.firestore.FieldValue.serverTimestamp(); },

  nouvelId: function (collection) { return this._db().collection(collection).doc().id; },

  // ── Classes : { nom, annee_scolaire, etudiants: [{ id, nom, actif }] } ──
  // (Ancien champ mode_dys, retiré le 2026-12-15 : ignoré à la lecture, absent au prochain enregistrement.)
  listClasses: async function () {
    var snap = await this._db().collection('devoir_classes').get();
    return snap.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); })
      .sort(function (a, b) { return (b.annee_scolaire || '').localeCompare(a.annee_scolaire || '') || (a.nom || '').localeCompare(b.nom || '', 'fr'); });
  },

  // code_td : code fixe de l'espace TD (« BTS1 »), déjà normalisé et vérifié unique par l'appelant
  // (DevoirAdmin._enregistrerClasse) ; null : la classe ne fait pas de TD.
  saveClasse: async function (classe) {
    var id = classe.id || this.nouvelId('devoir_classes');
    var data = {
      nom: classe.nom,
      annee_scolaire: classe.annee_scolaire,
      etudiants: classe.etudiants,
      code_td: classe.code_td || null,
      updated_at: this._now()
    };
    if (!classe.id) data.created_at = this._now();
    await this._db().collection('devoir_classes').doc(id).set(data, { merge: true });
    return id;
  },

  // Pas de suppression directe d'une classe : elle passe par la fonction deleteClass, qui efface
  // aussi ses devoirs, copies, journal et historique (DevoirAdmin._supprimerClasse).

  // ── Banque d'exercices : un document par exercice, id = ex.id (slug) ──
  listExercices: async function () {
    var snap = await this._db().collection('devoir_exercices').get();
    return snap.docs.map(function (d) { return DevoirEngine.depuisStockage(Object.assign({}, d.data(), { id: d.id })); })
      .sort(function (a, b) { return (a.titre || '').localeCompare(b.titre || '', 'fr'); });
  },

  exerciceExiste: async function (id) {
    var doc = await this._db().collection('devoir_exercices').doc(id).get();
    return doc.exists;
  },

  // ex : objet au format du moteur (DevoirEngine), déjà validé. actif : booléen.
  // Écriture complète (sans merge) : un champ retiré dans l'éditeur doit disparaître du document.
  // createdAt : horodatage d'origine à conserver lors d'une modification (null pour une création).
  saveExercice: async function (ex, actif, createdAt) {
    // pourStockage : les lignes de catalogue (tableaux de tableaux) sont refusées telles quelles par Firestore.
    var data = DevoirEngine.pourStockage(JSON.parse(JSON.stringify(ex)));
    data.actif = actif !== false;
    data.updated_at = this._now();
    data.created_at = createdAt || this._now();
    await this._db().collection('devoir_exercices').doc(ex.id).set(data);
  },

  setExerciceActif: async function (id, actif) {
    await this._db().collection('devoir_exercices').doc(id).update({ actif: actif, updated_at: this._now() });
  },

  deleteExercice: async function (id) {
    await this._db().collection('devoir_exercices').doc(id).delete();
  },

  // ── Rubrique TD : sujets importés (devoir_td) et corrigés (devoir_td_corriges + PDF) ──
  listTd: async function () {
    var snap = await this._db().collection('devoir_td').get();
    return snap.docs.map(this._avecId).sort(function (a, b) {
      return String(a.serie || '').localeCompare(String(b.serie || ''), 'fr') || (a.numero || 0) - (b.numero || 0) ||
        String(a.titre || '').localeCompare(String(b.titre || ''), 'fr', { numeric: true });
    });
  },

  CHEMIN_PDF_TD: function (id) { return 'devoir_td_corriges/' + id + '/corrige.pdf'; },
  TAILLE_MAX_PDF_TD: 30 * 1024 * 1024,

  // lot : objet « spark-devoir-td/1 » (scripts/build-devoir-td.js) ; fichierPdf : File du corrigé.
  // Refus (exception, err.erreurs = liste) si le lot ne passe pas DevoirTd.validerLot. Un TD déjà
  // importé dans une autre version n'est remplacé qu'avec options.remplacer (sinon err.code
  // 'version', err.ancienne, err.nouvelle) : les copies déjà commencées gardent leur énoncé.
  // Ordre d'écriture : PDF, corrigé, puis sujet — un sujet présent a toujours son corrigé.
  saveLotTd: async function (lot, fichierPdf, options) {
    var refus = function (message, erreurs) { var err = new Error(message); err.erreurs = erreurs || [message]; return err; };
    var erreurs = DevoirTd.validerLot(lot);
    if (!erreurs.length && !/^[A-Za-z0-9_-]{1,100}$/.test(String(lot.id))) erreurs.push('Identifiant (id) invalide : lettres, chiffres, « - » et « _ » seulement.');
    if (erreurs.length) throw refus(erreurs[0], erreurs);
    if (!fichierPdf) throw refus('Joignez le PDF du corrigé.');
    if (!(fichierPdf.type === 'application/pdf' || /\.pdf$/i.test(fichierPdf.name || ''))) throw refus('Le corrigé doit être un fichier PDF.');
    if (fichierPdf.size > this.TAILLE_MAX_PDF_TD) throw refus('PDF du corrigé trop lourd (30 Mo au plus).');
    var db = this._db();
    var refTd = db.collection('devoir_td').doc(lot.id);
    var existant = await refTd.get();
    var avant = existant.exists ? existant.data() : null;
    if (avant && String(avant.version || '') !== String(lot.version || '') && !(options && options.remplacer)) {
      var err = refus('Ce TD est déjà importé dans une autre version.');
      err.code = 'version';
      err.ancienne = avant.version || '(sans version)';
      err.nouvelle = lot.version || '(sans version)';
      throw err;
    }
    var chemin = this.CHEMIN_PDF_TD(lot.id);
    await (await DevoirFirebase.stockage()).ref(chemin).put(fichierPdf, { contentType: 'application/pdf' });
    var sujet = JSON.parse(JSON.stringify(lot));
    var corrige = sujet.corrige;
    delete sujet.corrige;
    await db.collection('devoir_td_corriges').doc(lot.id).set(Object.assign(corrige, {
      td_id: lot.id, version: lot.version || null, pdf_chemin: chemin, updated_at: this._now()
    }));
    await refTd.set(Object.assign(sujet, {
      importe_a: this._now(), updated_at: this._now(), created_at: (avant && avant.created_at) || this._now()
    }));
    return { id: lot.id, version: lot.version || null, remplace: !!avant };
  },

  // ── Sessions et copies (lecture seule) ──
  _avecId: function (d) { return Object.assign({}, d.data(), { id: d.id }); },
  _ms: function (ts) { return DevoirOutils.ms(ts); },

  listSessions: async function () {
    var self = this;
    var snap = await this._db().collection('devoir_sessions').get();
    return snap.docs.map(this._avecId).sort(function (a, b) { return self._ms(b.created_at) - self._ms(a.created_at); });
  },

  // Les trois écoutes renvoient la fonction qui les arrête.
  ecouterSession: function (id, surDonnees, surErreur) {
    var self = this;
    return this._db().collection('devoir_sessions').doc(id).onSnapshot(function (d) { surDonnees(d.exists ? self._avecId(d) : null); }, surErreur);
  },

  ecouterCopies: function (sessionId, surDonnees, surErreur) {
    var self = this;
    return this._db().collection('devoir_copies').where('session_id', '==', sessionId).onSnapshot(function (snap) {
      surDonnees(snap.docs.map(self._avecId).sort(function (a, b) { return (a.nom || '').localeCompare(b.nom || '', 'fr'); }));
    }, surErreur);
  },

  // Du plus récent au plus ancien. Tri côté navigateur : pas d'index composite à déployer.
  ecouterEvenements: function (sessionId, surDonnees, surErreur) {
    var self = this;
    return this._db().collection('devoir_evenements').where('session_id', '==', sessionId).onSnapshot(function (snap) {
      surDonnees(snap.docs.map(self._avecId).sort(function (a, b) { return self._ms(b.horodatage) - self._ms(a.horodatage); }));
    }, surErreur);
  },

  // Fiches de correction de la session (proposition de pré-correction, correction de l'enseignant).
  ecouterCorrections: function (sessionId, surDonnees, surErreur) {
    var self = this;
    return this._db().collection('devoir_corrections').where('session_id', '==', sessionId).onSnapshot(function (snap) {
      surDonnees(snap.docs.map(self._avecId));
    }, surErreur);
  },

  // Parties privées en direct : état de la pré-correction (file d'attente du serveur), note
  // estimée, note finale.
  ecouterPrives: function (sessionId, surDonnees, surErreur) {
    var self = this;
    return this._db().collection('devoir_copies_prive').where('session_id', '==', sessionId).onSnapshot(function (snap) {
      surDonnees(snap.docs.map(self._avecId));
    }, surErreur);
  },

  // Parties privées de toutes les copies d'une session (corrigés, barèmes, notes finales).
  listPrives: async function (sessionId) {
    var snap = await this._db().collection('devoir_copies_prive').where('session_id', '==', sessionId).get();
    return snap.docs.map(this._avecId);
  },

  // ── Suivi dans le temps (devoirSuivi.js) : seulement ce que l'enseignant a validé ──
  // Fiches de correction validées, toutes sessions confondues.
  listFichesValidees: async function () {
    var snap = await this._db().collection('devoir_corrections').where('statut', '==', 'validee').get();
    return snap.docs.map(this._avecId);
  },

  // Parties privées des copies dont la correction est validée (note finale sur 20).
  listCopiesValidees: async function () {
    var snap = await this._db().collection('devoir_copies_prive').where('correction.statut', '==', 'validee').get();
    return snap.docs.map(this._avecId);
  },

  // Partie privée d'une copie : valeurs tirées, corrigé calculé, barème, historique de brouillon.
  lirePrive: async function (copieId) {
    var d = await this._db().collection('devoir_copies_prive').doc(copieId).get();
    return d.exists ? this._avecId(d) : null;
  },

  // ── Copies à corriger (bandeau de l'onglet Devoirs), toutes séances non archivées ──
  // Pure : une copie rendue sans correction est « à pré-corriger » (« en cours » si elle attend
  // déjà dans la file du serveur) ; pré-corrigée mais pas
  // validée, « à valider ». Séance la plus récente d'abord, puis ordre alphabétique.
  trierACorriger: function (sessions, copies, prives) {
    var ms = DevoirOutils.ms;
    var parSession = {};
    (sessions || []).forEach(function (s) { if (s.statut !== 'archivee') parSession[s.id] = s; });
    var correction = {};
    var enFile = {};
    (prives || []).forEach(function (p) {
      correction[p.id] = p.correction || null;
      // Copie déjà dans la file d'attente du serveur, ou partie dans un lot (pré-correction
      // économique, 2026-12-19) : plus rien à lancer pour elle.
      enFile[p.id] = !!p.pre_correction && ['en_file', 'en_cours', 'en_lot'].indexOf(p.pre_correction.etat) !== -1;
    });
    var rendues = (copies || []).filter(function (c) {
      return parSession[c.session_id] && (c.statut === 'rendue' || c.statut === 'rendue_auto');
    }).sort(function (a, b) {
      return ms(parSession[b.session_id].created_at) - ms(parSession[a.session_id].created_at) || (a.nom || '').localeCompare(b.nom || '', 'fr');
    });
    var aPreCorriger = [];
    var aValider = [];
    var enCours = [];
    rendues.forEach(function (c) {
      var corr = correction[c.id];
      if (!corr && enFile[c.id]) enCours.push(c.id);
      else if (!corr) aPreCorriger.push({ id: c.id, nom: c.nom || '', session_id: c.session_id, titre: parSession[c.session_id].titre || '' });
      else if (corr.statut !== 'validee') aValider.push(c.id);
    });
    return { aPreCorriger: aPreCorriger, aValider: aValider, enCours: enCours };
  },

  // Séances lues d'abord, puis les seules copies des séances non archivées (2026-12-31 ; avant :
  // toutes les copies rendues depuis toujours, archives comprises, écartées ensuite par
  // trierACorriger). Une copie ne dit pas si sa séance est archivée (l'archivage ne touche que la
  // séance, functions/src/session.ts) : la requête porte sur session_id, par paquets de 30 séances
  // (limite de « in »), et le statut « rendue » est filtré ici. Même résultat affiché.
  PAQUET_IN: 30,

  listACorriger: async function () {
    var self = this;
    var sessions = (await this.listSessions()).filter(function (s) { return s.statut !== 'archivee' && s.statut !== 'brouillon'; });
    var ids = sessions.map(function (s) { return s.id; });
    var paquets = [];
    for (var i = 0; i < ids.length; i += this.PAQUET_IN) paquets.push(ids.slice(i, i + this.PAQUET_IN));
    var lus = await Promise.all(paquets.map(function (p) { return self._db().collection('devoir_copies').where('session_id', 'in', p).get(); }));
    var copies = [].concat.apply([], lus.map(function (snap) { return snap.docs.map(self._avecId); }))
      .filter(function (c) { return c.statut === 'rendue' || c.statut === 'rendue_auto'; });
    var avecCopies = sessions.filter(function (s) { return copies.some(function (c) { return c.session_id === s.id; }); });
    var prives = [].concat.apply([], await Promise.all(avecCopies.map(function (s) { return self.listPrives(s.id); })));
    return this.trierACorriger(sessions, copies, prives);
  }
};

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirStore;
