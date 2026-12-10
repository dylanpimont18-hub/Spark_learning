/* =========================================================
   Spark Learning – js/views/btsFed.js
   Page « Génie climatique » (ex-« BTS FED », renommée le 2026-12-10) : sommaire des TD du projet L'Escale (/bts-fed) et page
   d'un TD (/bts-fed/tdN). Données : window.BTS_FED, écrit par
   scripts/build-bts-fed.js dans js/data/bts-fed.js et chargé à la demande
   par ensureBtsFedData() (js/loader.js). Réglages : scripts/bts-fed.config.json.
   Le sommaire liste aussi les cours de la matière « fed » (window.MODULES, chargés
   par ensureLevelData('fed', 3)), retirés des modules pré-bac.
   ========================================================= */

/* ── Ouverture au public ──
   Pilotée depuis le panneau admin (case « Page BTS FED ouverte au public »,
   champ btsFedOpen de Firestore config/settings, lu par _checkMaintenance() dans
   js/app.js). Fermée par défaut : champ absent ou lecture impossible = maintenance.
   Un admin connecté voit toujours la page, avec un bandeau. */
function isBtsFedAdmin() {
  return typeof AuthGuard !== 'undefined' && AuthGuard.isAuthenticated() && AuthGuard.isAdmin();
}
function isBtsFedOpen() {
  const s = window.__sparkPlatformSettings;
  return !!(s && s.btsFedOpen);
}
function isBtsFedClosedForViewer() {
  return !isBtsFedOpen() && !isBtsFedAdmin();
}

function renderBtsFedMaintenance() {
  return `
    <div class="container bts-page">
      <div class="page-header">
        <p class="bts-kicker">Génie climatique · BTS FED et BTS GCB</p>
        <h1 class="page-title">Page en maintenance</h1>
        <p class="page-subtitle">Les TD Revit et ArchiWIZARD du projet « L'Escale » reviennent très bientôt.</p>
      </div>
      <p class="hub-intro-text bts-intro">
        Nous mettons à jour les vidéos de correction, les énoncés et les maquettes de départ.
        La page sera de nouveau accessible dans quelques jours, à la même adresse.
        En attendant, votre enseignant reste votre point de contact pour les documents des TD.
      </p>
      ${_btsCourses()}
    </div>`;
}

/* ── Cours de la matière BTS FED (modules), par thème ── */
const BTS_FED_SUBJECT = 'fed';
const BTS_FED_LEVEL = 3;

function btsOpenCourses(themeId) {
  state.selectedTheme = themeId || 'all';
  state.searchQuery = '';
  state.activeKeywords = [];
  navigate('modules', { subject: BTS_FED_SUBJECT, level: BTS_FED_LEVEL });
}

function _btsCourses() {
  const mods = (window.MODULES || []).filter(m => m.subject === BTS_FED_SUBJECT);
  if (!mods.length) return '';
  const freq = {};
  mods.forEach(m => getModuleThemes(m).forEach(t => { freq[t] = (freq[t] || 0) + 1; }));
  const done = mods.filter(m => { const p = getModuleProgress(m.id); return p.done === p.total && p.done > 0; }).length;
  const href = buildPath('modules', { subject: BTS_FED_SUBJECT, level: BTS_FED_LEVEL });
  const card = (themeId, kicker, titre, count) => `
      <a class="card-base bts-td-card" href="${href}" onclick="btsOpenCourses('${themeId}'); return false;">
        <span class="bts-td-num">${kicker}</span>
        <span class="bts-td-title">${escapeHtml(titre)}</span>
        <span class="bts-td-meta"><span>${count} ${pluralize('module', count)}</span></span>
      </a>`;
  const themes = Object.entries(freq).sort((a, b) => a[0].localeCompare(b[0]))
    .map(([id, n]) => {
      const [bloc, titre] = getThemeLabel(id).split(' · ');
      return card(id, titre ? bloc : 'Thème', titre || bloc, n);
    }).join('');
  return `
      <section class="bts-courses" id="bts-cours">
        <h2 class="bts-section-title">Les cours</h2>
        <p class="hub-intro-text bts-intro">
          Thermique, fluides, systèmes CVC : chaque module donne un cours, un quiz, des exercices et une évaluation.
          ${done ? `Vous en avez terminé ${done} sur ${mods.length}.` : ''}
        </p>
        <div class="bts-td-grid">
          ${card('all', 'Tous les cours', 'Tous les thèmes', mods.length)}
          ${themes}
        </div>
      </section>`;
}

/* ── Données ── */
function getBtsFedTd(id) {
  const data = window.BTS_FED;
  if (!data || !id) return null;
  return data.tds.find(t => t.id === id) || null;
}

// Corrigé, vidéos, valeurs de contrôle et mémo sont retenus jusqu'à la date de
// disponibilité du TD (bts-fed.config.json › disponibleLe). L'admin voit tout.
function _btsDisponible(td) {
  if (!td.disponibleLe || isBtsFedAdmin()) return true;
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  return today >= td.disponibleLe;
}

function _btsDateLongue(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const opts = { weekday: 'long', day: 'numeric', month: 'long' };
  if (y !== new Date().getFullYear()) opts.year = 'numeric';
  return new Date(y, m - 1, d).toLocaleDateString('fr-FR', opts);
}

/* ── Vidéos vues (navigateur uniquement, sans compte) ── */
function _btsSeen() {
  try { return Storage.getBtsFedSeen(); } catch (e) { return {}; }
}
function btsToggleSeen(videoId, seen) {
  try { Storage.setBtsFedSeen(videoId, seen); } catch (e) { /* stockage indisponible : on ne mémorise pas */ }
  document.querySelectorAll(`[data-seen-for="${videoId}"]`).forEach(el => { el.checked = seen; });
  document.getElementById(`v-${videoId}`)?.classList.toggle('is-seen', seen);
  _btsRefreshProgress();
}
function _btsRefreshProgress() {
  const el = document.getElementById('bts-progress');
  if (!el) return;
  const td = getBtsFedTd(el.dataset.td);
  if (td) el.textContent = _btsProgressLabel(td);
}
function _btsProgressLabel(td) {
  const seen = _btsSeen();
  const n = td.videos.filter(v => seen[v.id]).length;
  return `Vues : ${n} / ${td.videos.length}`;
}

/* ── Formats ── */
function _btsDuree(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  if (!m) return `${s} s`;
  return s ? `${m} min ${String(s).padStart(2, '0')} s` : `${m} min`;
}
function _btsHorloge(sec) {
  const s = Math.floor(sec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
function _btsTaille(bytes) {
  const mo = bytes / 1048576;
  return (mo < 10 ? mo.toFixed(1) : Math.round(mo).toString()).replace('.', ',') + ' Mo';
}
// Texte des fiches : échappé, seul le gras markdown (**…**) est conservé.
function _btsTexte(str) {
  return escapeHtml(str).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function _btsLink(td, label, cls) {
  const data = td ? { btsTd: td.id } : {};
  const arg = td ? `{btsTd: '${td.id}'}` : '{}';
  return `<a class="${cls}" href="${buildPath('btsfed', data)}" onclick="navigate('btsfed', ${arg}); return false;">${label}</a>`;
}

function _btsUnavailable() {
  return `
    <div class="container bts-page">
      <div class="page-header">
        <h1 class="page-title">Génie climatique</h1>
        <p class="page-subtitle">Les TD sont momentanément indisponibles. Rechargez la page dans un instant.</p>
      </div>
    </div>`;
}

function _btsAdminBanner() {
  if (isBtsFedOpen() || !isBtsFedAdmin()) return '';
  return `<p class="bts-banner bts-banner-admin" role="note">👁️ Page fermée au public : vous la voyez parce que vous êtes connecté en admin. Ouvrez-la depuis le panneau admin, rubrique Paramètres.</p>`;
}

/* ── Lecture : chapitres, suivi ── */
function btsSeek(videoId, t) {
  const v = document.getElementById(`player-${videoId}`);
  if (!v) return;
  if (v.dataset.yt) { _btsYtSeek(v, t); return; }
  const go = () => { v.currentTime = t; };
  if (v.readyState >= 1) go();
  else { v.addEventListener('loadedmetadata', go, { once: true }); v.preload = 'metadata'; }
  const p = v.play();
  if (p && p.catch) p.catch(() => {});
  v.scrollIntoView({ block: 'center', behavior: 'smooth' });
}

function _btsTrack(name, params) {
  if (typeof trackEvent === 'function') trackEvent(name, params);
}

// Suivi commun aux deux lecteurs (fichier <video> et YouTube) : l'élément porte
// data-video-id / data-td / data-title.
const _btsParams = el => ({ video_id: el.dataset.videoId, td: el.dataset.td, video_title: el.dataset.title });
function _btsStarted(el) {
  if (el.dataset.started) return;
  el.dataset.started = '1';
  _btsTrack('video_start', _btsParams(el));
}
function _btsCompleted(el) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  if (!_btsSeen()[el.dataset.videoId]) btsToggleSeen(el.dataset.videoId, true);
  _btsTrack('video_complete', _btsParams(el));
}

/* ── Lecteur YouTube (vidéos envoyées par scripts/youtube-upload.js) ──
   Façade : la vignette du site jusqu'au clic, puis le lecteur youtube-nocookie.com,
   piloté par l'API IFrame pour garder chapitres, case « Vue » et statistiques.
   Rien n'est chargé depuis YouTube avant le clic. */
let _btsYtApiPromise = null;
function _btsYtApi() {
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (!_btsYtApiPromise) {
    _btsYtApiPromise = new Promise((resolve, reject) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (typeof prev === 'function') prev(); resolve(); };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.onerror = () => { _btsYtApiPromise = null; reject(new Error('API YouTube indisponible')); };
      document.head.appendChild(s);
    });
  }
  return _btsYtApiPromise;
}

function btsYtStart(videoId, t) {
  const box = document.getElementById(`player-${videoId}`);
  if (!box || box.dataset.ytState) return;
  box.dataset.ytState = 'loading';
  _btsYtApi().then(() => {
    if (!document.body.contains(box)) return;
    box._ytPlayer = new YT.Player(`yt-${videoId}`, {
      host: 'https://www.youtube-nocookie.com',
      videoId: box.dataset.yt,
      playerVars: { autoplay: 1, start: Math.floor(t || 0), rel: 0, playsinline: 1, cc_load_policy: 1 },
      events: {
        onReady: () => {
          box.dataset.ytState = 'ready';
          if (box._ytPendingSeek != null) { box._ytPlayer.seekTo(box._ytPendingSeek, true); box._ytPendingSeek = null; }
        },
        onStateChange: e => _btsYtState(box, e.data)
      }
    });
  }).catch(() => {
    // YouTube bloqué (réseau, extension) : on rend le fichier du site.
    box.dataset.ytState = '';
    box.outerHTML = _btsFilePlayer(box.dataset);
  });
}

function _btsYtState(box, state) {
  if (state === YT.PlayerState.PLAYING) {
    _btsStarted(box);
    if (!box._ytTimer) {
      box._ytTimer = setInterval(() => {
        const p = box._ytPlayer;
        if (!document.body.contains(box) || !p || !p.getDuration) { clearInterval(box._ytTimer); return; }
        const d = p.getDuration();
        if (d && p.getCurrentTime() / d >= 0.9) _btsCompleted(box);
      }, 1000);
    }
  } else if (state === YT.PlayerState.ENDED) {
    _btsCompleted(box);
  }
}

function _btsYtSeek(box, t) {
  const p = box._ytPlayer;
  if (box.dataset.ytState === 'ready' && p && p.seekTo) { p.seekTo(t, true); p.playVideo(); }
  else if (!box.dataset.ytState) btsYtStart(box.dataset.videoId, t);
  else box._ytPendingSeek = t; // lecteur en cours de chargement : appliqué dans onReady
  box.scrollIntoView({ block: 'center', behavior: 'smooth' });
}

// Écouteurs posés une fois sur document (phase de capture : play/timeupdate/ended ne
// remontent pas) : la SPA recrée le DOM à chaque navigation.
(function () {
  const isPlayer = el => el && el.tagName === 'VIDEO' && el.classList.contains('bts-video-player');
  document.addEventListener('play', e => {
    if (isPlayer(e.target)) _btsStarted(e.target);
  }, true);
  const onProgress = e => {
    const v = e.target;
    if (!isPlayer(v) || v.dataset.done || !v.duration) return;
    if (e.type === 'ended' || v.currentTime / v.duration >= 0.9) _btsCompleted(v);
  };
  document.addEventListener('timeupdate', onProgress, true);
  document.addEventListener('ended', onProgress, true);
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[data-bts-file]');
    if (a) _btsTrack('bts_download', { file_name: a.dataset.btsFile, td: a.dataset.td });
  });
})();

/* ── Blocs ── */
function _btsVideo(v, i, tdId) {
  const seen = !!_btsSeen()[v.id];
  const list = (items, cls, titre) => items.length ? `
    <div class="bts-notes ${cls}">
      <h4 class="bts-notes-title">${titre}</h4>
      <ul>${items.map(x => `<li>${_btsTexte(x)}</li>`).join('')}</ul>
    </div>` : '';
  const chapitres = v.chapitres && v.chapitres.length ? `
    <details class="bts-chapters">
      <summary>Aller à une étape (${v.chapitres.length})</summary>
      <ol>${v.chapitres.map(c => `
        <li><button type="button" class="bts-chapter" onclick="btsSeek('${v.id}', ${c.t})">
          <span class="bts-chapter-time">${_btsHorloge(c.t)}</span>${escapeHtml(c.titre)}</button></li>`).join('')}
      </ol>
    </details>` : '';
  return `
    <article class="card-base bts-video${seen ? ' is-seen' : ''}" id="v-${v.id}">
      <header class="bts-video-head">
        <h3 class="bts-video-title">${i === null ? '' : `<span class="bts-video-num">${i + 1}</span>`}${escapeHtml(v.titre)}</h3>
        <span class="bts-video-side">
          <span class="bts-video-duree">${_btsDuree(v.duree)}</span>
          <label class="bts-seen"><input type="checkbox" data-seen-for="${v.id}"${seen ? ' checked' : ''} onchange="btsToggleSeen('${v.id}', this.checked)" /> Vue</label>
        </span>
      </header>
      ${v.youtube ? _btsYtPlayer(v, tdId) : _btsFilePlayer({ videoId: v.id, td: tdId, title: v.titre, poster: v.poster, url: v.url })}
      ${chapitres}
      ${v.horsChamp ? `<p class="bts-hors-champ">La vidéo montre le geste une fois ; les éléments répétitifs ont été faits hors champ, avec la même méthode. À vous de les refaire à partir des valeurs de l'énoncé.</p>` : ''}
      ${list(v.retenir, 'bts-notes-retenir', '💡 Points à retenir')}
      ${list(v.pieges, 'bts-notes-pieges', '⚠️ Pièges')}
    </article>`;
}

// Lecteur du fichier hébergé sur le site (aussi le repli si YouTube ne charge pas).
function _btsFilePlayer(d) {
  return `<video class="bts-video-player" id="player-${d.videoId}" controls preload="none" playsinline
        poster="${d.poster}" src="${d.url}"
        data-video-id="${d.videoId}" data-td="${d.td}" data-title="${escapeHtml(d.title)}"></video>`;
}

function _btsYtPlayer(v, tdId) {
  return `<div class="bts-video-player bts-yt" id="player-${v.id}" data-yt="${escapeHtml(v.youtube)}"
        data-video-id="${v.id}" data-td="${tdId}" data-title="${escapeHtml(v.titre)}"
        data-poster="${v.poster}" data-url="${v.url}">
        <div id="yt-${v.id}" class="bts-yt-target">
          <button type="button" class="bts-yt-start" onclick="btsYtStart('${v.id}')" aria-label="Lire la vidéo « ${escapeHtml(v.titre)} »">
            <img src="${v.poster}" alt="" loading="lazy" />
            <span class="bts-yt-play" aria-hidden="true">▶</span>
          </button>
        </div>
      </div>`;
}

function _btsDownload(file, label, extra, cls, tdId) {
  if (!file || !file.url) return '';
  return `
    <a class="btn ${cls} bts-dl" href="${file.url}" download="${escapeHtml(file.nom)}" data-bts-file="${escapeHtml(file.nom)}" data-td="${tdId}">
      ${label}<span class="bts-dl-size">${extra} · ${_btsTaille(file.taille)}</span>
    </a>`;
}

/* ── Sommaire : /bts-fed ── */
function renderBtsFedHome() {
  if (isBtsFedClosedForViewer()) return renderBtsFedMaintenance();
  const data = window.BTS_FED;
  if (!data) return _btsUnavailable();
  const seen = _btsSeen();
  const cards = data.tds.map(td => {
    const total = td.videos.reduce((n, v) => n + v.duree, 0);
    const nb = td.videos.length;
    const vues = td.videos.filter(v => seen[v.id]).length;
    const dispo = _btsDisponible(td);
    const meta = !nb ? 'Énoncé guidé, sans vidéo'
      : !dispo ? `Corrigé le ${_btsDateLongue(td.disponibleLe)}`
      : `${nb} vidéo${nb > 1 ? 's' : ''} · ${_btsDuree(total)}`;
    return `
      <a class="card-base bts-td-card${nb && vues === nb ? ' is-complete' : ''}" href="${buildPath('btsfed', { btsTd: td.id })}" onclick="navigate('btsfed', {btsTd: '${td.id}'}); return false;">
        <span class="bts-td-num">TD ${td.num}${nb && vues === nb ? ' · ✓ terminé' : ''}</span>
        <span class="bts-td-title">${escapeHtml(td.titre)}</span>
        <span class="bts-td-meta">
          <span class="badge">${escapeHtml(td.logiciel)}</span>
          <span>${meta}</span>
          ${nb && vues && vues < nb && dispo ? `<span class="bts-td-progress">${vues} / ${nb} vues</span>` : ''}
        </span>
      </a>`;
  }).join('');

  const pres = data.presentation ? `
    <section class="bts-presentation" id="bts-presentation">
      <h2 class="bts-section-title">Commencer par la présentation du projet</h2>
      ${_btsVideo(data.presentation, null, 'presentation')}
    </section>` : '';

  return `
    <div class="container bts-page">
      ${_btsAdminBanner()}
      <div class="page-header">
        <p class="bts-kicker">Génie climatique · BTS FED et BTS GCB</p>
        <h1 class="page-title">TD Revit et ArchiWIZARD</h1>
        <p class="page-subtitle">Projet « ${escapeHtml(data.projet)} »</p>
      </div>
      <p class="hub-intro-text bts-intro">
        Sept TD pour construire la salle des fêtes « L'Escale » dans Revit, y faire passer la ventilation,
        puis calculer son chauffage dans ArchiWIZARD. Chaque TD vous donne l'énoncé, le corrigé,
        la maquette de départ quand il y en a une, et la correction en vidéo, étape par étape.
        Les vidéos sont courtes : mettez-les en pause et refaites le geste, vous apprendrez plus vite qu'en les regardant d'une traite.
      </p>
      ${pres}
      <h2 class="bts-section-title">Les TD</h2>
      <div class="bts-td-grid">${cards}</div>
      ${_btsCourses()}
    </div>`;
}

/* ── Page d'un TD : /bts-fed/tdN ── */
function renderBtsFedTd(id) {
  if (isBtsFedClosedForViewer()) return renderBtsFedMaintenance();
  const data = window.BTS_FED;
  if (!data) return _btsUnavailable();
  const td = getBtsFedTd(id);
  if (!td) {
    return `
      <div class="container bts-page">
        <div class="page-header">
          <h1 class="page-title">TD introuvable</h1>
          <p class="page-subtitle">Ce TD n'existe pas (encore). Tous les TD publiés sont dans le sommaire.</p>
        </div>
        <p class="bts-center">${_btsLink(null, 'Voir le sommaire des TD', 'btn btn-primary')}</p>
      </div>`;
  }
  const idx = data.tds.indexOf(td);
  const prev = data.tds[idx - 1];
  const next = data.tds[idx + 1];
  const dispo = _btsDisponible(td);
  const sansVoix = td.videos.some(v => !v.voix);
  const adminDate = td.disponibleLe && isBtsFedAdmin()
    ? `<p class="bts-banner bts-banner-admin" role="note">👁️ Corrigé et vidéos réservés jusqu'au ${_btsDateLongue(td.disponibleLe)} : vous les voyez parce que vous êtes connecté en admin.</p>` : '';

  let videosBlock;
  if (!td.videos.length) {
    videosBlock = `
      <p class="bts-empty">Pas de vidéo pour ce TD : l'énoncé vous guide clic par clic, avec des captures numérotées.
      Avant de commencer, regardez le film de présentation du projet, en tête du ${_btsLink(null, 'sommaire', 'bts-inline-link')}.</p>`;
  } else if (!dispo) {
    videosBlock = `<p class="bts-banner" role="note">🔒 Le corrigé, les vidéos et les valeurs de contrôle seront disponibles le ${_btsDateLongue(td.disponibleLe)}. D'ici là, lancez-vous avec l'énoncé !</p>`;
  } else {
    videosBlock = `
      ${sansVoix ? `<p class="bts-banner" role="note">🔇 Vidéos sans voix pour l'instant, légendées ; la voix arrivera.</p>` : ''}
      <div class="bts-videos">${td.videos.map((v, i) => _btsVideo(v, i, td.id)).join('')}</div>`;
  }

  const controles = dispo && td.controles.length ? `
    <section class="card-base bts-controls">
      <h2 class="bts-controls-title">🎯 Valeurs pour vérifier votre travail</h2>
      <ul>${td.controles.map(c => `<li>${_btsTexte(c.texte)} <a class="bts-inline-link" href="#v-${c.video}">voir la vidéo</a></li>`).join('')}</ul>
    </section>` : '';

  const modules = td.modules.length ? `
    <section class="bts-modules">
      <h2 class="bts-section-title">Revoir les notions</h2>
      <div class="bts-modules-list">${td.modules.map(m => `
        <a class="card-base bts-module-link" href="${buildPath('module', { moduleId: m.id, tab: 'cours' })}" onclick="navigate('module', {moduleId: '${m.id}', tab: 'cours'}); return false;">📘 ${escapeHtml(m.titre)}</a>`).join('')}
      </div>
    </section>` : '';

  const complements = td.complements.length ? `
    <div class="bts-complements">
      <p class="bts-complements-title">Fichiers à charger dans Revit pendant le TD :</p>
      <div class="bts-complements-list">${td.complements.map(f => `
        <a class="bts-complement" href="${f.url}" download="${escapeHtml(f.nom)}" data-bts-file="${escapeHtml(f.nom)}" data-td="${td.id}">⬇️ ${escapeHtml(f.nom)} <span class="bts-dl-size">${_btsTaille(f.taille)}</span></a>`).join('')}
      </div>
    </div>` : '';

  return `
    <div class="container bts-page">
      ${_btsAdminBanner()}
      ${adminDate}
      <nav class="module-breadcrumb bts-breadcrumb" aria-label="Fil d'Ariane">
        ${_btsLink(null, 'Génie climatique', 'breadcrumb-link')}
        <span class="breadcrumb-sep">›</span>
        <span>TD ${td.num}</span>
      </nav>

      <header class="bts-td-header">
        <p class="bts-kicker">TD ${td.num} · ${escapeHtml(td.logiciel)}${td.duree ? ` · séance de ${escapeHtml(td.duree)}` : ''}</p>
        <h1 class="bts-td-h1">${escapeHtml(td.titre)}</h1>
        <p class="bts-objectif"><strong>Objectif.</strong> ${escapeHtml(td.objectif.intro)} :</p>
        <ul class="bts-objectif-list">${td.objectif.items.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
        ${td.depart ? `<p class="bts-depart"><strong>Point de départ.</strong> ${escapeHtml(td.depart)}</p>` : ''}
      </header>

      <div class="bts-downloads">
        ${_btsDownload(td.enonce, '📄 Énoncé', 'PDF', 'btn-primary', td.id)}
        ${dispo ? _btsDownload(td.corrige, '✅ Corrigé', 'PDF', 'btn-secondary', td.id) : ''}
        ${_btsDownload(td.maquette, '🧱 Maquette de départ', '.rvt', 'btn-secondary', td.id)}
        ${dispo && td.videos.length ? `<button type="button" class="btn btn-outline bts-dl" onclick="btsPrintMemo('${td.id}')">🖨️ Mémo du TD<span class="bts-dl-size">à imprimer</span></button>` : ''}
      </div>
      ${complements}
      ${controles}

      <div class="bts-videos-head">
        <h2 class="bts-section-title">Les vidéos, étape par étape</h2>
        ${td.videos.length && dispo ? `<span class="bts-td-progress" id="bts-progress" data-td="${td.id}">${_btsProgressLabel(td)}</span>` : ''}
      </div>
      ${videosBlock}
      ${modules}

      <nav class="bts-pager" aria-label="Autres TD">
        ${prev ? _btsLink(prev, `← TD ${prev.num}<span class="bts-pager-sub">${escapeHtml(prev.titre)}</span>`, 'card-base bts-pager-link bts-pager-prev') : '<span></span>'}
        ${_btsLink(null, 'Sommaire', 'card-base bts-pager-link bts-pager-home')}
        ${next ? _btsLink(next, `TD ${next.num} →<span class="bts-pager-sub">${escapeHtml(next.titre)}</span>`, 'card-base bts-pager-link bts-pager-next') : '<span></span>'}
      </nav>
    </div>`;
}

/* ── Mémo imprimable d'un TD ── */
function btsPrintMemo(tdId) {
  const td = getBtsFedTd(tdId);
  if (!td || !_btsDisponible(td)) return;
  let box = document.getElementById('bts-print-memo');
  if (!box) {
    box = document.createElement('div');
    box.id = 'bts-print-memo';
    document.body.appendChild(box);
  }
  const ul = items => items.length ? `<ul>${items.map(x => `<li>${_btsTexte(x)}</li>`).join('')}</ul>` : '';
  box.innerHTML = `
    <h1>TD ${td.num} · ${escapeHtml(td.titre)}</h1>
    <p class="memo-sub">Génie climatique · Projet L'Escale · ${escapeHtml(td.logiciel)} · sparklearning.fr/bts-fed/${td.id}</p>
    ${td.controles.length ? `<h2>Valeurs de contrôle</h2>${ul(td.controles.map(c => c.texte))}` : ''}
    <div class="memo-cols">
      ${td.videos.map((v, i) => `
        <section>
          <h3>${i + 1}. ${escapeHtml(v.titre)}</h3>
          ${ul(v.retenir)}
          ${v.pieges.length ? `<p class="memo-pieges">Pièges</p>${ul(v.pieges)}` : ''}
        </section>`).join('')}
    </div>`;
  const done = () => document.body.classList.remove('bts-printing');
  window.addEventListener('afterprint', done, { once: true });
  document.body.classList.add('bts-printing');
  _btsTrack('bts_print_memo', { td: td.id });
  window.print();
}
