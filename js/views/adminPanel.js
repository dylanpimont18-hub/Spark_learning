var AdminPanel = {
  // Ouverture sur « Devoirs » (2026-12-19) : l'onglet servi presque toujours ; « Modules » charge
  // tout le catalogue de cours (~250 fichiers), seulement quand on l'ouvre.
  _tab: 'devoirs',
  _jetonOnglet: 0,   // onglet demandé en dernier : un chargement plus ancien n'affiche rien
  _settingsOpen: false,
  _allUsersCache: [],
  _roleFilter: 'all',
  _logActionFilter: 'all',
  _logAdminFilter: 'all',
  _logsCache: [],

  // escapeHtml (js/utils/ui-helpers.js) charge après ce fichier dans index.html :
  // wrapper nécessaire, une référence directe échouerait au chargement (ReferenceError).
  _esc: function(str) { return escapeHtml(str); },

  _timeAgo: function(ts) {
    if (!ts) return '—';
    var ms = DevoirOutils.ms(ts);   // js/devoir/devoirOutils.js, chargé avant ce fichier
    if (!ms) return '—';
    var diff = Date.now() - ms;
    if (diff < 60000) return 'à l\'instant';
    if (diff < 3600000) return 'il y a ' + Math.floor(diff / 60000) + ' min';
    if (diff < 86400000) return 'il y a ' + Math.floor(diff / 3600000) + 'h';
    return 'il y a ' + Math.floor(diff / 86400000) + 'j';
  },

  render: async function() {
    document.getElementById('app').innerHTML = '<div class="ap-loading">Chargement...</div>';
    try {
      var statsPromise    = Promise.resolve(null); // plus de statistiques (espace enseignant retiré)
      var settingsPromise = (typeof AuthService.getPlatformSettings === 'function') ? AuthService.getPlatformSettings() : Promise.resolve({});
      var annPromise      = (typeof AuthService.getAnnouncement === 'function')   ? AuthService.getAnnouncement()  : Promise.resolve(null);

      var results = await Promise.allSettled([statsPromise, settingsPromise, annPromise]);
      var stats       = results[0].status === 'fulfilled' ? results[0].value : null;
      var settings    = results[1].status === 'fulfilled' ? results[1].value : {};
      var announcement = results[2].status === 'fulfilled' ? results[2].value : null;

      if (results[0].status === 'rejected') console.error('[AdminPanel] getAdminStats failed:', results[0].reason);
      if (results[1].status === 'rejected') console.error('[AdminPanel] getPlatformSettings failed:', results[1].reason);
      if (results[2].status === 'rejected') console.error('[AdminPanel] getAnnouncement failed:', results[2].reason);

      AdminPanel._renderShell(stats, settings, announcement);
      AdminPanel._loadTab(AdminPanel._tab);
    } catch(e) {
      console.error('[AdminPanel] render error:', e);
      document.getElementById('app').innerHTML = '<div class="ap-container"><div class="ap-error">Erreur de chargement : ' + AdminPanel._esc(e.message || String(e)) + '</div></div>';
    }
  },

  _renderShell: function(stats, settings, announcement) {
    document.getElementById('app').innerHTML =
      '<div class="ap-container">' +
        '<div class="ap-header">' +
          '<h1 class="ap-title">⚙️ Administration</h1>' +
        '</div>' +
        AdminPanel._renderSettingsSection(settings, announcement) +
        '<div class="ap-tabs">' +
          '<button class="ap-tab' + (AdminPanel._tab === 'all' ? ' active' : '') + '" data-tab="all" onclick="AdminPanel._switchTab(\'all\')">Tous les comptes</button>' +
          '<button class="ap-tab' + (AdminPanel._tab === 'modules' ? ' active' : '') + '" data-tab="modules" onclick="AdminPanel._switchTab(\'modules\')">Modules</button>' +
          '<button class="ap-tab' + (AdminPanel._tab === 'logs' ? ' active' : '') + '" data-tab="logs" onclick="AdminPanel._switchTab(\'logs\')">Historique</button>' +
          '<button class="ap-tab' + (AdminPanel._tab === 'devoirs' ? ' active' : '') + '" data-tab="devoirs" onclick="AdminPanel._switchTab(\'devoirs\')">Devoirs</button>' +
        '</div>' +
        '<div id="ap-content"></div>' +
      '</div>';
  },

  /* ── Paramètres & Annonces ── */
  _renderSettingsSection: function(settings, announcement) {
    var announcementText = announcement ? AdminPanel._esc(announcement.text) : '';
    var open = AdminPanel._settingsOpen;
    return '<div class="ap-settings-section">' +
      '<button class="ap-settings-toggle" onclick="AdminPanel._toggleSettings()">' +
        '⚙️ Paramètres &amp; Annonces &nbsp;' + (open ? '▲' : '▼') +
      '</button>' +
      '<div class="ap-settings-body" id="ap-settings-body" style="display:' + (open ? 'flex' : 'none') + '">' +

        '<div class="ap-settings-group">' +
          '<div class="ap-settings-group-title">Annonce globale</div>' +
          '<textarea class="ap-announce-textarea" id="ap-announce-input" placeholder="Message affiché pour tous les utilisateurs connectés...">' + announcementText + '</textarea>' +
          '<div class="ap-settings-row">' +
            '<button class="ap-save-btn" onclick="AdminPanel._saveAnnouncement()">Publier</button>' +
            (announcementText ? '<button class="ap-reject-btn" onclick="AdminPanel._clearAnnouncement()">Supprimer l\'annonce</button>' : '') +
          '</div>' +
        '</div>' +

        '<div class="ap-settings-group">' +
          '<div class="ap-settings-group-title">Paramètres plateforme</div>' +
          '<label class="ap-toggle-row">' +
            '<span>Mode maintenance (site en pause)</span>' +
            '<input type="checkbox" id="ap-maintenance"' + (settings.maintenanceMode ? ' checked' : '') + ' />' +
          '</label>' +
          '<label class="ap-toggle-row">' +
            '<span>Page Génie climatique (/bts-fed) ouverte au public (décochée : page en maintenance, visible des seuls admins)</span>' +
            '<input type="checkbox" id="ap-btsfed-open"' + (settings.btsFedOpen ? ' checked' : '') + ' />' +
          '</label>' +
          '<div class="ap-settings-save-row">' +
            '<button class="ap-save-btn" onclick="AdminPanel._saveSettings()">Enregistrer</button>' +
          '</div>' +
        '</div>' +

      '</div>' +
    '</div>';
  },

  _toggleSettings: function() {
    AdminPanel._settingsOpen = !AdminPanel._settingsOpen;
    var body = document.getElementById('ap-settings-body');
    var btn  = document.querySelector('.ap-settings-toggle');
    if (body) body.style.display = AdminPanel._settingsOpen ? 'flex' : 'none';
    if (btn)  btn.innerHTML = '⚙️ Paramètres &amp; Annonces &nbsp;' + (AdminPanel._settingsOpen ? '▲' : '▼');
  },

  _saveAnnouncement: async function() {
    var input = document.getElementById('ap-announce-input');
    if (!input) return;
    var text = input.value.trim();
    if (!text) { AdminPanel._clearAnnouncement(); return; }
    try {
      await AuthService.setAnnouncement(text);
      await AuthService.logAdminAction('announcement_set', null, text.substring(0, 100));
      if (typeof showAnnouncementBanner === 'function') showAnnouncementBanner(text);
      showToast('Annonce publiée.', 'success');
      AdminPanel.render();
    } catch(e) {
      showToast('Erreur lors de la publication.', 'error');
    }
  },

  _clearAnnouncement: async function() {
    try {
      await AuthService.clearAnnouncement();
      await AuthService.logAdminAction('announcement_cleared', null, null);
      if (typeof hideAnnouncementBanner === 'function') hideAnnouncementBanner();
      showToast('Annonce supprimée.', 'success');
      AdminPanel.render();
    } catch(e) {
      showToast('Erreur lors de la suppression.', 'error');
    }
  },

  _saveSettings: async function() {
    var maintenance   = document.getElementById('ap-maintenance');
    var btsFedOpen    = document.getElementById('ap-btsfed-open');
    if (!maintenance) return;
    var data = {
      maintenanceMode: maintenance.checked,
      btsFedOpen: !!(btsFedOpen && btsFedOpen.checked)
    };
    try {
      await AuthService.savePlatformSettings(data);
      await AuthService.logAdminAction('settings_saved', null, JSON.stringify(data));
      // Réglages lus par la page BTS FED (js/views/btsFed.js) : effet immédiat pour l'admin.
      window.__sparkPlatformSettings = Object.assign({}, window.__sparkPlatformSettings, data);
      showToast('Paramètres enregistrés.', 'success');
    } catch(e) {
      showToast('Erreur lors de l\'enregistrement.', 'error');
    }
  },

  /* ── Onglets ── */
  _switchTab: function(tab) {
    AdminPanel._tab = tab;
    document.querySelectorAll('.ap-tab').forEach(function(t) {
      t.classList.toggle('active', t.dataset.tab === tab);
    });
    AdminPanel._loadTab(tab);
  },

  _loadTab: async function(tab) {
    var content = document.getElementById('ap-content');
    if (!content) return;
    // Onglet changé pendant un chargement (catalogue lent sur téléphone) : l'ancien chargement,
    // une fois fini, n'écrase pas l'onglet affiché depuis.
    var jeton = ++AdminPanel._jetonOnglet;
    var aJour = function() { return jeton === AdminPanel._jetonOnglet; };
    content.innerHTML = '<div class="ap-loading">Chargement...</div>';
    try {
      if (tab === 'all') {
        var users = await AuthService.getAllUsers();
        if (aJour()) AdminPanel._renderAll(users);
      } else if (tab === 'modules') {
        if (aJour()) AdminPanel._renderModulesTab();
      } else if (tab === 'logs') {
        var logs = await AuthService.getAdminLogs(50);
        AdminPanel._logsCache = logs;
        if (aJour()) AdminPanel._renderLogs(logs);
      } else if (tab === 'devoirs') {
        // Module d'évaluation en classe (js/devoir/) : banque d'exercices et classes
        await DevoirAdmin.render(content, aJour);
      }
    } catch(e) {
      console.error('[AdminPanel] _loadTab error:', e);
      if (aJour()) content.innerHTML = '<div class="ap-error">Erreur : ' + AdminPanel._esc(e.message || e.code || 'inconnue') + '</div>';
    }
  },

  /* ── Tab : Modules (verrouillage / maintenance) ── */
  _renderModulesTab: function() {
    var content = document.getElementById('ap-content');
    if (!content) return;

    var modules = window.AL_INDEX.modules;

    if (modules.length === 0) {
      content.innerHTML = '<p class="ap-empty">Aucun module chargé.</p>';
      return;
    }

    var lockedCount = modules.filter(function(m) { return isModuleLocked(m.id); }).length;
    var maintenanceCount = modules.filter(function(m) { return isModuleInMaintenance(m.id); }).length;

    var kpisHtml =
      '<div class="admin-kpis">' +
        '<div class="card-base admin-kpi"><span class="admin-kpi-label">Total modules</span><strong class="admin-kpi-value">' + modules.length + '</strong></div>' +
        '<div class="card-base admin-kpi"><span class="admin-kpi-label">Verrouillés</span><strong class="admin-kpi-value">' + lockedCount + '</strong></div>' +
        '<div class="card-base admin-kpi"><span class="admin-kpi-label">Maintenance</span><strong class="admin-kpi-value">' + maintenanceCount + '</strong></div>' +
      '</div>';

    var subjectControlsHtml = '<div class="admin-subject-controls">' +
      SUBJECT_DEFS.map(function(s) {
        var subjectModules = modules.filter(function(m) { return m.subject === s.id; });
        var lockedAll = subjectModules.length > 0 && subjectModules.every(function(m) { return isModuleLocked(m.id); });
        var maintenanceAll = subjectModules.length > 0 && subjectModules.every(function(m) { return isModuleInMaintenance(m.id); });
        return '<div class="card-base admin-subject-card">' +
          '<div class="admin-subject-header">' +
            '<div><div class="admin-subject-name">' + s.label + '</div><div class="admin-subject-count">' + subjectModules.length + ' modules</div></div>' +
          '</div>' +
          '<div class="admin-module-actions">' +
            '<button class="btn btn-sm ' + (lockedAll ? 'btn-primary' : 'btn-outline') + '" onclick="setSubjectAccessMode(\'' + s.id + '\', ' + (lockedAll ? "'open'" : "'locked'") + ')">' +
              (lockedAll ? '🔓 Déverrouiller tout' : '🔒 Verrouiller tout') +
            '</button>' +
            '<button class="btn btn-sm ' + (maintenanceAll ? 'btn-primary' : 'btn-outline') + '" onclick="setSubjectAccessMode(\'' + s.id + '\', ' + (maintenanceAll ? "'open'" : "'maintenance'") + ')">' +
              (maintenanceAll ? '✅ Retirer maintenance' : '🛠️ Maintenance tout') +
            '</button>' +
          '</div>' +
        '</div>';
      }).join('') +
    '</div>';

    var gridHtml = '<div class="admin-modules-grid">' +
      modules.map(function(m) {
        var subject = getSubjectDef(m.subject);
        var access = getModuleAccess(m.id);
        var statusLabel = access.locked
          ? '<span class="badge badge-admin-locked">🔒 Verrouillé</span>'
          : access.maintenance
            ? '<span class="badge badge-admin-maintenance">🛠️ Maintenance</span>'
            : '<span class="badge badge-admin-open">✅ Actif</span>';
        return '<div class="card-base admin-module-card">' +
          '<div class="admin-module-head">' +
            '<div><div class="admin-module-title">' + AdminPanel._esc(m.title) + '</div>' +
            '<div class="admin-module-meta">' + subject.label + '</div></div>' +
            '<div>' + statusLabel + '</div>' +
          '</div>' +
          '<div class="admin-module-actions">' +
            '<button class="btn btn-sm ' + (access.locked ? 'btn-primary' : 'btn-outline') + '" onclick="setModuleAccessMode(\'' + m.id + '\', \'' + (access.locked ? 'open' : 'locked') + '\')">' + (access.locked ? 'Déverrouiller' : 'Verrouiller') + '</button>' +
            '<button class="btn btn-sm ' + (access.maintenance ? 'btn-primary' : 'btn-outline') + '" onclick="setModuleAccessMode(\'' + m.id + '\', \'' + (access.maintenance ? 'open' : 'maintenance') + '\')">' + (access.maintenance ? 'Retirer maintenance' : 'Mettre en maintenance') + '</button>' +
            '<button class="btn btn-sm btn-secondary" onclick="setModuleAccessMode(\'' + m.id + '\', \'open\')">Rendre actif</button>' +
          '</div>' +
        '</div>';
      }).join('') +
    '</div>';

    content.innerHTML = kpisHtml + subjectControlsHtml + gridHtml;
  },

  /* ── Tab : Tous les comptes ── */
  _renderAll: function(users) {
    var content = document.getElementById('ap-content');
    if (!content) return;

    var roleFilters = [
      { id: 'all', label: 'Tous' },
      { id: 'student', label: 'Élèves' },
      { id: 'admin', label: 'Admins' }
    ];
    var roleFiltersHtml = '<div class="ap-role-filters">' +
      roleFilters.map(function(r) {
        return '<button class="ap-role-filter-btn' + (AdminPanel._roleFilter === r.id ? ' active' : '') + '" data-role="' + r.id + '" onclick="AdminPanel._setRoleFilter(\'' + r.id + '\')">' + r.label + '</button>';
      }).join('') +
    '</div>';

    content.innerHTML =
      roleFiltersHtml +
      '<div class="ap-search-wrap">' +
        '<input class="ap-search-input" type="text" placeholder="Rechercher par nom, email ou téléphone..." oninput="AdminPanel._filterUsers(this.value)" id="ap-search" />' +
      '</div>' +
      '<div id="ap-users-list">' + AdminPanel._renderUsersList(AdminPanel._applyRoleFilter(users)) + '</div>';

    AdminPanel._allUsersCache = users;
  },

  _applyRoleFilter: function(users) {
    if (AdminPanel._roleFilter === 'all') return users;
    return users.filter(function(u) { return u.role === AdminPanel._roleFilter; });
  },

  _setRoleFilter: function(role) {
    AdminPanel._roleFilter = role;
    document.querySelectorAll('.ap-role-filter-btn').forEach(function(b) {
      b.classList.toggle('active', b.dataset.role === role);
    });
    var searchInput = document.getElementById('ap-search');
    AdminPanel._filterUsers(searchInput ? searchInput.value : '');
  },

  _renderUsersList: function(users) {
    if (!users || !users.length) return '<p class="ap-empty">Aucun compte trouvé.</p>';
    var roleLabel   = { student: 'Élève', admin: 'Admin' };
    var statusLabel = { active: '🟢 Actif', pending: '🟡 En attente', rejected: '🔴 Refusé' };
    return users.map(function(u) {
      var name    = AdminPanel._esc(u.displayName || 'Inconnu');
      var contact = AdminPanel._esc(u.phone || u.email || '—');
      var role    = roleLabel[u.role] || u.role;
      var status  = statusLabel[u.status] || u.status;
      var uid     = AdminPanel._esc(u.uid);

      if (u.role === 'admin') {
        return '<div class="ap-user-card">' +
          '<div class="ap-user-info">' +
            '<span class="ap-user-name">' + name + '</span>' +
            '<span class="ap-user-contact">' + contact + '</span>' +
            '<span class="ap-user-meta">' + role + ' · ' + status + '</span>' +
          '</div>' +
        '</div>';
      }

      var actions = '';
      if (u.status !== 'active') actions += '<button class="ap-approve-btn" onclick="AdminPanel._setStatus(\'' + uid + '\',\'active\')">Activer</button>';
      if (u.status === 'active') actions += '<button class="ap-reject-btn" onclick="AdminPanel._setStatus(\'' + uid + '\',\'rejected\')">Désactiver</button>';
      if (u.role === 'student') {
        actions += '<button class="ap-role-btn" onclick="AdminPanel._setRole(\'' + uid + '\',\'admin\')">→ Admin</button>';
      }

      return '<div class="ap-user-card">' +
        '<div class="ap-user-info">' +
          '<span class="ap-user-name">' + name + '</span>' +
          '<span class="ap-user-contact">' + contact + '</span>' +
          '<span class="ap-user-meta">' + role + ' · ' + status + '</span>' +
        '</div>' +
        '<div class="ap-user-actions">' + actions + '</div>' +
      '</div>';
    }).join('');
  },

  _filterUsers: function(query) {
    var list = document.getElementById('ap-users-list');
    if (!list) return;
    var q = query.toLowerCase();
    var filtered = AdminPanel._applyRoleFilter(AdminPanel._allUsersCache).filter(function(u) {
      return (u.displayName || '').toLowerCase().indexOf(q) !== -1 ||
             (u.email || '').toLowerCase().indexOf(q) !== -1 ||
             (u.phone || '').toLowerCase().indexOf(q) !== -1;
    });
    list.innerHTML = AdminPanel._renderUsersList(filtered);
  },

  /* ── Tab : Historique ── */
  // Les libellés teacher_* et class_archived restent pour lire les anciens journaux
  // (espace enseignant supprimé le 2026-11-22).
  _logActionLabels: {
    teacher_approved:    '✅ Enseignant approuvé',
    teacher_rejected:    '❌ Enseignant refusé',
    user_activated:      '🟢 Compte activé',
    user_deactivated:    '🔴 Compte désactivé',
    role_changed:        '🔄 Rôle modifié',
    announcement_set:    '📢 Annonce publiée',
    announcement_cleared:'🗑️ Annonce supprimée',
    settings_saved:      '⚙️ Paramètres modifiés',
    class_archived:      '📦 Classe archivée',
    teacherIds_backfill: '🔧 Migration accès enseignants'
  },

  _renderLogs: function(logs) {
    var content = document.getElementById('ap-content');
    if (!content) return;
    if (!logs || !logs.length) {
      content.innerHTML = '<p class="ap-empty">Aucune action enregistrée pour l\'instant.</p>';
      return;
    }

    var actions = Array.from(new Set(logs.map(function(l) { return l.action; })));
    var admins = Array.from(new Set(logs.map(function(l) { return l.adminName || l.adminUid || '—'; })));

    var actionOptions = '<option value="all">Toutes les actions</option>' +
      actions.map(function(a) {
        var label = AdminPanel._logActionLabels[a] || a;
        return '<option value="' + AdminPanel._esc(a) + '"' + (AdminPanel._logActionFilter === a ? ' selected' : '') + '>' + AdminPanel._esc(label) + '</option>';
      }).join('');
    var adminOptions = '<option value="all">Tous les admins</option>' +
      admins.map(function(a) {
        return '<option value="' + AdminPanel._esc(a) + '"' + (AdminPanel._logAdminFilter === a ? ' selected' : '') + '>' + AdminPanel._esc(a) + '</option>';
      }).join('');

    content.innerHTML =
      '<div class="ap-log-filters">' +
        '<select class="ap-log-filter-select" id="ap-log-action-filter" onchange="AdminPanel._setLogActionFilter(this.value)">' + actionOptions + '</select>' +
        '<select class="ap-log-filter-select" id="ap-log-admin-filter" onchange="AdminPanel._setLogAdminFilter(this.value)">' + adminOptions + '</select>' +
      '</div>' +
      '<div id="ap-logs-list-body"></div>';

    AdminPanel._renderLogsList();
  },

  _setLogActionFilter: function(action) {
    AdminPanel._logActionFilter = action;
    AdminPanel._renderLogsList();
  },

  _setLogAdminFilter: function(admin) {
    AdminPanel._logAdminFilter = admin;
    AdminPanel._renderLogsList();
  },

  _renderLogsList: function() {
    var body = document.getElementById('ap-logs-list-body');
    if (!body) return;
    var filtered = AdminPanel._logsCache.filter(function(log) {
      if (AdminPanel._logActionFilter !== 'all' && log.action !== AdminPanel._logActionFilter) return false;
      if (AdminPanel._logAdminFilter !== 'all' && (log.adminName || log.adminUid || '—') !== AdminPanel._logAdminFilter) return false;
      return true;
    });

    if (!filtered.length) {
      body.innerHTML = '<p class="ap-empty">Aucune action ne correspond à ces filtres.</p>';
      return;
    }

    body.innerHTML = '<div class="ap-logs-list">' +
      filtered.map(function(log) {
        var label   = AdminPanel._logActionLabels[log.action] || AdminPanel._esc(log.action);
        var time    = AdminPanel._timeAgo(log.createdAt);
        var admin   = AdminPanel._esc(log.adminName || log.adminUid || '—');
        var details = log.details ? ' — ' + AdminPanel._esc(String(log.details).substring(0, 100)) : '';
        return '<div class="ap-log-card">' +
          '<div class="ap-log-main">' +
            '<span class="ap-log-action">' + label + '</span>' +
            '<span class="ap-log-details">' + details + '</span>' +
          '</div>' +
          '<div class="ap-log-meta">' +
            '<span class="ap-log-admin">' + admin + '</span>' +
            '<span class="ap-log-time">' + time + '</span>' +
          '</div>' +
        '</div>';
      }).join('') +
    '</div>';
  },

  /* ── Actions ── */
  _setStatus: async function(uid, status) {
    try {
      await AuthService.updateUserProfile(uid, { status: status });
      var action = status === 'active' ? 'user_activated' : 'user_deactivated';
      await AuthService.logAdminAction(action, uid, null);
      showToast('Statut mis à jour.', 'success');
      AdminPanel._loadTab('all');
    } catch(e) {
      showToast('Erreur lors de la mise à jour.', 'error');
    }
  },

  _setRole: async function(uid, role) {
    var roleLabel = { student: 'Élève', admin: 'Admin' }[role] || role;
    try {
      await AuthService.setUserRole(uid, role);
      await AuthService.logAdminAction('role_changed', uid, 'Nouveau rôle : ' + roleLabel);
      showToast('Rôle mis à jour : ' + roleLabel + '.', 'success');
      AdminPanel._loadTab('all');
    } catch(e) {
      showToast('Erreur lors du changement de rôle.', 'error');
    }
  }
};

/* ── Verrouillage/maintenance par matière ou par module (admin) ──
   IMPORTANT : `config/moduleAccess` est lu par tous les utilisateurs (y compris invités) ;
   on ne met à jour le cache local (et donc l'affichage admin) qu'APRÈS confirmation que
   l'écriture Firestore a réussi. Sinon l'admin croit le verrouillage effectif partout
   alors que seul son propre navigateur l'aurait vu (cache local optimiste, doc distant
   inchangé). */
async function setSubjectAccessMode(subjectId, mode) {
  const modules = window.AL_INDEX.modules.filter(m => m.subject === subjectId);
  const nextAccess = Object.assign({}, Storage.getModuleStatuses());
  modules.forEach(m => {
    if (mode === 'open') delete nextAccess[m.id];
    else if (mode === 'locked') nextAccess[m.id] = { locked: true, maintenance: false };
    else if (mode === 'maintenance') nextAccess[m.id] = { locked: false, maintenance: true };
  });

  try {
    await AuthService.saveModuleAccess(nextAccess);
  } catch (e) {
    console.warn('[moduleAccess] push failed:', e);
    showToast('Échec de la synchronisation : le verrouillage n\'a pas été appliqué. Réessaie.', 'error');
    return;
  }

  Storage.setAllModuleStatuses(nextAccess);
  state.moduleAccess = nextAccess;
  const subjectLabel = getSubjectDef(subjectId).label;
  const modeLabel = { open: 'activée', locked: 'verrouillée', maintenance: 'en maintenance' }[mode] || mode;
  showToast(`Matière « ${subjectLabel} » ${modeLabel} (${modules.length} modules)`, 'info');
  _rafraichirApresAcces();
}

/* Après un changement d'accès : si le panneau d'administration est affiché, on redessine seulement
   l'onglet Modules (render() redessinerait la vue du routeur, souvent l'accueil, et ferait quitter
   le panneau) ; sinon, la page courante. */
function _rafraichirApresAcces() {
  if (document.getElementById('ap-content')) {
    if (AdminPanel._tab === 'modules') AdminPanel._renderModulesTab();
    return;
  }
  render();
}

async function setModuleAccessMode(moduleId, mode) {
  if (!moduleId || typeof Storage === 'undefined') return;
  const nextAccess = Object.assign({}, Storage.getModuleStatuses());
  if (mode === 'open') delete nextAccess[moduleId];
  else if (mode === 'locked') nextAccess[moduleId] = { locked: true, maintenance: false };
  else if (mode === 'maintenance') nextAccess[moduleId] = { locked: false, maintenance: true };

  try {
    await AuthService.saveModuleAccess(nextAccess);
  } catch (e) {
    console.warn('[moduleAccess] push failed:', e);
    showToast('Échec de la synchronisation : le changement n\'a pas été appliqué. Réessaie.', 'error');
    return;
  }

  Storage.setAllModuleStatuses(nextAccess);
  state.moduleAccess = nextAccess;

  // Cours affiché (hors panneau d'administration) devenu indisponible : retour à la liste des cours.
  if (!document.getElementById('ap-content') && state.view === 'module' && state.moduleId === moduleId && isModuleUnavailable(moduleId)) {
    const mod = getModuleInfo(moduleId);
    if (mod) {
      navigate('modules', { subject: mod.subject });
      showToast('Module désactivé via admin', 'info');
      return;
    }
  }

  const libelle = { open: 'actif', locked: 'verrouillé', maintenance: 'en maintenance' }[mode] || mode;
  showToast(`Cours « ${(getModuleInfo(moduleId) || {}).title || moduleId} » ${libelle}.`, 'info');
  _rafraichirApresAcces();
}
