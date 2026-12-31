/* =========================================================
   Spark Learning – storage.js
   Centralise la logique localStorage. Rien ne quitte le navigateur.
   ========================================================= */

const Storage = {
  // THEME : lu et écrit par getTheme()/setTheme() (js/state.js, js/app.js) et par le script en tête d'index.html.
  // PROGRESS : { idContenu: true | {quiz: true…} } ; l'ancien format est relu comme « déjà vu ».
  KEYS: {
    PROGRESS: 'sparkProgress',
    THEME: 'sparkTheme',
    PROGRAMME: 'sparkProgramme',
    DERNIER: 'sparkDernier',
    REPONSES: 'sparkReponses',
    MODULE_STATUS: 'sparkModuleStatus',
    CONSENT: 'sparkConsent',
    BTS_FED_SEEN: 'sparkBtsFedSeen'
  },

  _get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; }
    catch { return fallback; }
  },
  // Stockage plein ou interdit (navigation privée) : la page continue sans mémoriser.
  _set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  },

  /* ── Thème : chaîne brute 'light' | 'dark' (pas du JSON), relue aussi par le script en tête d'index.html ── */
  getTheme() {
    try { const t = localStorage.getItem(this.KEYS.THEME); return t === 'dark' ? 'dark' : 'light'; }
    catch { return 'light'; }
  },
  setTheme(theme) {
    try { localStorage.setItem(this.KEYS.THEME, theme); return true; }
    catch { return false; }
  },

  /* ── Cours et sujets déjà vus ── */
  getVus() { return this._get(this.KEYS.PROGRESS, {}); },
  setVus(vus) { return this._set(this.KEYS.PROGRESS, vus); },

  /* ── Dernière page de travail : { view: 'module' | 'sujet', id, tab | partie } ── */
  getDernier() { return this._get(this.KEYS.DERNIER, null); },
  setDernier(d) { return this._set(this.KEYS.DERNIER, d); },

  /* ── BTS choisi par l'étudiant : 'fed' (par défaut) ou 'gcb' ── */
  getProgramme() { return this._get(this.KEYS.PROGRAMME, 'fed') === 'gcb' ? 'gcb' : 'fed'; },
  setProgramme(p) { return this._set(this.KEYS.PROGRAMME, p); },

  /* ── Réponses rédigées par l'étudiant : { cle: [{ type: 'texte' | 'equation', valeur }] } ── */
  getReponse(cle) { return this._get(this.KEYS.REPONSES, {})[cle] || null; },
  setReponse(cle, blocs) {
    const toutes = this._get(this.KEYS.REPONSES, {});
    if (blocs && blocs.some(b => b.valeur.trim())) toutes[cle] = blocs; else delete toutes[cle];
    return this._set(this.KEYS.REPONSES, toutes);
  },

  /* ── TD Revit : vidéos vues ({ idVidéo: horodatage }), voir js/views/btsFed.js ── */
  getBtsFedSeen() { return this._get(this.KEYS.BTS_FED_SEEN, {}); },
  setBtsFedSeen(videoId, seen) {
    const all = this.getBtsFedSeen();
    if (seen) all[videoId] = Date.now(); else delete all[videoId];
    this._set(this.KEYS.BTS_FED_SEEN, all);
  },

  /* ── Statut des cours (administration : verrouillé / en maintenance) ── */
  getModuleStatuses() { return this._get(this.KEYS.MODULE_STATUS, {}); },
  // Remplace le cache local par la carte de statuts reçue du serveur (Firestore = source de vérité)
  setAllModuleStatuses(all) { this._set(this.KEYS.MODULE_STATUS, all || {}); },

  /* ── Consentement (RGPD/CNIL, par catégorie) ── */
  CONSENT_MAX_AGE_MS: 1000 * 60 * 60 * 24 * 180, // 6 mois (pratique recommandée CNIL)

  getConsent(category) {
    const record = this._get(this.KEYS.CONSENT, {})[category];
    if (!record) return null;
    const age = Date.now() - new Date(record.decidedAt).getTime();
    if (Number.isNaN(age) || age > this.CONSENT_MAX_AGE_MS) return null;
    return record;
  },
  setConsent(category, granted) {
    const all = this._get(this.KEYS.CONSENT, {});
    all[category] = { granted: !!granted, decidedAt: new Date().toISOString() };
    this._set(this.KEYS.CONSENT, all);
  }
};
