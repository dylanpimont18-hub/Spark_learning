// Sous-onglet « Pré-correction » du panneau enseignant (demande de Dylan, 2026-12-04) : lire les
// consignes qui guident la pré-correction des copies, les modifier au fil du temps, revenir à une
// version précédente ou au texte d'origine. Lecture et écriture par la fonction correctionPrompts
// (functions/src/consignes.ts) : le document n'est jamais lu ni écrit directement par le navigateur.
// Global DevoirConsignes ; chargé par index.html avant devoirAdmin.js.
var DevoirConsignes = {
  MODES: [
    { id: 'evaluation', titre: 'Évaluations', aide: 'Copies des évaluations en classe (exercices de calcul et questions rédigées).' },
    { id: 'td', titre: 'TD', aide: 'Parties des TD sur logiciel (justifications, réponses rédigées, captures).' }
  ],
  _zone: null,
  _etat: null,       // réponse de correctionPrompts
  _mode: 'evaluation',
  _brouillons: {},   // texte en cours de modification, par mode (gardé en changeant d'onglet)
  _message: null,    // { type: 'ok' | 'erreur' | 'avert', texte }

  _esc: function (s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  },

  _date: function (ms) {
    if (!ms) return '';
    try {
      return new Date(ms).toLocaleString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return new Date(ms).toISOString(); }
  },

  render: function (zone) {
    var C = DevoirConsignes;
    C._zone = zone;
    C._message = null;
    zone.innerHTML = '<p class="dv-vide">Chargement des consignes…</p>';
    C._appeler({ action: 'lire' });
  },

  _appeler: async function (donnees, messageOk) {
    var C = DevoirConsignes;
    try {
      C._etat = await DevoirFirebase.appeler('correctionPrompts', donnees);
      if (donnees.action !== 'lire') {
        delete C._brouillons[donnees.mode];
        C._message = { type: 'ok', texte: messageOk };
      }
    } catch (err) {
      console.error('[DevoirConsignes] correctionPrompts :', err);
      C._message = { type: 'erreur', texte: (err && err.message) || 'Les consignes n\'ont pas pu être lues ou enregistrées.' };
    }
    C._afficher();
  },

  _texte: function (mode) {
    var C = DevoirConsignes;
    if (Object.prototype.hasOwnProperty.call(C._brouillons, mode)) return C._brouillons[mode];
    return C._etat && C._etat[mode] ? C._etat[mode].texte : '';
  },

  _afficher: function () {
    var C = DevoirConsignes;
    var e = C._esc;
    var z = C._zone;
    if (!z || !document.body.contains(z)) return;
    if (!C._etat) {
      z.innerHTML = '<div class="dv-msg dv-msg--erreur">' + e((C._message && C._message.texte) || 'Consignes indisponibles.') + '</div>';
      return;
    }
    var m = C._mode;
    var info = C._etat[m] || {};
    var mode = C.MODES.find(function (x) { return x.id === m; });
    var texte = C._texte(m);
    var modifie = texte !== info.texte;
    var historique = (C._etat.historique || []).filter(function (h) { return h.mode === m; });
    z.innerHTML =
      '<div class="dv-consignes">' +
        '<p class="dv-aide">Ces consignes guident la pré-correction des copies. Les données de chaque exercice (énoncé, valeurs, corrigé, barème, réponse de l\'étudiant) sont ajoutées automatiquement, et la forme de la proposition reste imposée par le site : modifier ce texte ne peut pas casser la relecture. ' +
          'Un changement vaut pour les prochaines pré-corrections ; les copies déjà pré-corrigées ne changent pas.</p>' +
        '<div class="dv-consignes-modes" role="tablist">' + C.MODES.map(function (x) {
          return '<button type="button" class="dv-subtab' + (x.id === m ? ' active' : '') + '" role="tab" aria-selected="' + (x.id === m) + '" data-mode="' + x.id + '">' + e(x.titre) +
            (C._etat[x.id] && C._etat[x.id].modifie ? ' · modifiées' : '') + '</button>';
        }).join('') + '</div>' +
        '<section class="dv-consignes-carte">' +
          '<p class="dv-carte-meta">' + e(mode.aide) + ' ' +
            (info.modifie ? '<strong>Consignes modifiées le ' + e(C._date(info.modifie_le)) + '.</strong>' : '<strong>Texte d\'origine.</strong>') + '</p>' +
          (info.perime
            ? '<div class="dv-msg dv-msg--avert" id="dvc-perime" role="status">Le texte d\'origine a évolué depuis votre modification' +
              (m === 'evaluation' ? ' (règle 17 : « écarts avec le corrigé », la liste de ce qui manque dans chaque réponse, affichée à la relecture)' : '') +
              ' : vos consignes ne l\'ont pas. Comparez-les au texte d\'origine (« Revenir au texte d\'origine » garde votre version dans les versions précédentes), puis reportez vos ajouts.</div>'
            : '') +
          '<label class="dv-consignes-label" for="dvc-texte">Consignes (' + e(mode.titre) + ')</label>' +
          '<textarea class="dv-json dv-consignes-texte" id="dvc-texte" spellcheck="true">' + e(texte) + '</textarea>' +
          '<div class="dv-consignes-pied">' +
            '<span class="dv-aide" id="dvc-compte">' + texte.length + ' caractères' + (modifie ? ' · changements non enregistrés' : '') + '</span>' +
            '<button type="button" class="dv-btn-secondaire" id="dvc-annuler"' + (modifie ? '' : ' disabled') + '>Annuler les changements</button>' +
            '<button type="button" class="dv-btn-secondaire" id="dvc-origine"' + (info.modifie ? '' : ' disabled') + '>Revenir au texte d\'origine</button>' +
            '<button type="button" class="ap-save-btn" id="dvc-enregistrer"' + (modifie ? '' : ' disabled') + '>Enregistrer</button>' +
          '</div>' +
          (C._message ? '<div class="dv-msg dv-msg--' + (C._message.type === 'ok' ? 'ok' : C._message.type === 'avert' ? 'avert' : 'erreur') + '" role="status">' + e(C._message.texte) + '</div>' : '') +
          '<details class="dv-consignes-historique"' + (historique.length ? '' : ' hidden') + '>' +
            '<summary>Versions précédentes (' + historique.length + ')</summary>' +
            '<ul>' + historique.map(function (h, i) {
              return '<li><span>' + (h.origine ? 'Texte d\'origine' : 'Version du ' + e(C._date(h.modifie_le))) + ' · ' + h.texte.length + ' caractères</span>' +
                '<button type="button" class="dv-btn-secondaire" data-reprendre="' + i + '">Reprendre ce texte</button></li>';
            }).join('') + '</ul>' +
          '</details>' +
        '</section>' +
      '</div>';
    Array.prototype.forEach.call(z.querySelectorAll('[data-mode]'), function (b) {
      b.addEventListener('click', function () { C._mode = b.getAttribute('data-mode'); C._message = null; C._afficher(); });
    });
    var zoneTexte = document.getElementById('dvc-texte');
    zoneTexte.addEventListener('input', function () {
      C._brouillons[m] = zoneTexte.value;
      var change = zoneTexte.value !== info.texte;
      document.getElementById('dvc-compte').textContent = zoneTexte.value.length + ' caractères' + (change ? ' · changements non enregistrés' : '');
      document.getElementById('dvc-enregistrer').disabled = !change;
      document.getElementById('dvc-annuler').disabled = !change;
    });
    document.getElementById('dvc-annuler').addEventListener('click', function () {
      delete C._brouillons[m];
      C._message = null;
      C._afficher();
    });
    document.getElementById('dvc-enregistrer').addEventListener('click', function () {
      var b = document.getElementById('dvc-enregistrer');
      b.disabled = true;
      b.textContent = 'Enregistrement…';
      C._appeler({ action: 'enregistrer', mode: m, texte: zoneTexte.value }, 'Consignes enregistrées : elles s\'appliquent dès la prochaine pré-correction.');
    });
    document.getElementById('dvc-origine').addEventListener('click', function () {
      if (!confirm('Revenir au texte d\'origine des consignes (' + mode.titre + ') ?\n\nLe texte actuel reste disponible dans les versions précédentes.')) return;
      C._appeler({ action: 'retablir', mode: m }, 'Texte d\'origine rétabli.');
    });
    Array.prototype.forEach.call(z.querySelectorAll('[data-reprendre]'), function (b) {
      b.addEventListener('click', function () {
        var h = historique[Number(b.getAttribute('data-reprendre'))];
        if (!h) return;
        C._brouillons[m] = h.texte;
        C._message = { type: 'avert', texte: 'Texte repris dans la zone ci-dessus : relisez-le, puis « Enregistrer » pour l\'appliquer.' };
        C._afficher();
        document.getElementById('dvc-texte').focus();
      });
    });
  }
};
