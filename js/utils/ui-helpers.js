/* =========================================================
   Spark Learning – utils/ui-helpers.js
   Helpers de rendu
   ========================================================= */

function escapeHtml(str) {
  return String(str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

function renderLoading() {
  return '<div class="al al-cadre al-chargement" role="status"><p>Chargement…</p></div>';
}
