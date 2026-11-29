// Éditeur de capture d'écran du TD (page étudiant, devoir.html) : après un collage ou un choix de
// fichier, l'étudiant rogne l'image et encadre en rouge ou en bleu le détail à montrer, puis
// valide ; l'image finale (PNG) part ensuite par le circuit habituel (réduction, uploadCapture).
// Global `DevoirEditeurCapture` ; les calculs (rectangles, rognage, cadres) sont des fonctions
// pures exportées pour les tests Node (scripts/test-devoir-td.js). Pas de dépendance.
var DevoirEditeurCapture = (function () {
  // Couleurs des cadres : ce sont des données de l'image produite (comme le fond blanc du JPEG
  // dans devoirEleveTd.js), pas des couleurs d'interface — d'où des valeurs fixes.
  var COULEURS = { rouge: '#e02424', bleu: '#1c64f2' };
  var TAILLE_MIN = 6;   // en pixels de l'image : en dessous, un tracé est un clic involontaire

  // ── Calculs purs ──────────────────────────────────────────────────────────────
  // Rectangle tracé entre deux points (dans n'importe quel sens), ramené dans l'image, en entiers.
  function normaliserRect(x1, y1, x2, y2, largeur, hauteur) {
    var bx = function (v) { return Math.max(0, Math.min(largeur, Math.round(v))); };
    var by = function (v) { return Math.max(0, Math.min(hauteur, Math.round(v))); };
    var ax = bx(Math.min(x1, x2)), bx2 = bx(Math.max(x1, x2));
    var ay = by(Math.min(y1, y2)), by2 = by(Math.max(y1, y2));
    return { x: ax, y: ay, l: bx2 - ax, h: by2 - ay };
  }

  function assezGrand(r) { return r.l >= TAILLE_MIN && r.h >= TAILLE_MIN; }

  // Épaisseur du trait des cadres, proportionnelle à l'image finale (lisible après réduction à
  // 1 600 px de large).
  function epaisseur(largeur, hauteur) {
    return Math.max(3, Math.round(Math.max(largeur, hauteur) / 250));
  }

  // Applique la suite d'opérations à l'image d'origine. Les rectangles d'une opération sont
  // exprimés dans l'image telle qu'elle était affichée à ce moment-là (déjà rognée). Renvoie le
  // rognage final (coordonnées de l'image d'origine) et les cadres dans l'image finale.
  function calculer(ops, largeur, hauteur) {
    var rog = { x: 0, y: 0, l: largeur, h: hauteur };
    var cadres = [];   // en coordonnées de l'image d'origine
    (ops || []).forEach(function (op) {
      var r = op.rect;
      if (op.type === 'rogner') {
        rog = { x: rog.x + r.x, y: rog.y + r.y, l: r.l, h: r.h };
      } else if (op.type === 'cadre') {
        cadres.push({ x: rog.x + r.x, y: rog.y + r.y, l: r.l, h: r.h, couleur: op.couleur });
      }
    });
    var visibles = [];
    cadres.forEach(function (c) {
      // Un cadre coupé par un rognage ultérieur ne garde que sa partie visible.
      var x1 = Math.max(c.x, rog.x), y1 = Math.max(c.y, rog.y);
      var x2 = Math.min(c.x + c.l, rog.x + rog.l), y2 = Math.min(c.y + c.h, rog.y + rog.h);
      if (x2 > x1 && y2 > y1) visibles.push({ x: x1 - rog.x, y: y1 - rog.y, l: x2 - x1, h: y2 - y1, couleur: c.couleur });
    });
    return { rognage: rog, cadres: visibles };
  }

  // ── Interface ─────────────────────────────────────────────────────────────────
  var E = {
    COULEURS: COULEURS,
    normaliserRect: normaliserRect,
    epaisseur: epaisseur,
    calculer: calculer,

    _img: null, _ops: [], _outil: 'rouge', _trace: null, _enAttente: null,
    _resoudre: null, _racine: null, _toile: null, _url: null,

    // Ouvre l'éditeur sur une image (Blob ou File). Promesse : Blob PNG validé, ou null si annulé.
    ouvrir: function (fichier) {
      E.fermer(null);
      return new Promise(function (resolve, reject) {
        var url = URL.createObjectURL(fichier);
        var img = new Image();
        img.onload = function () {
          E._img = img; E._url = url; E._ops = []; E._outil = 'rouge'; E._trace = null; E._enAttente = null;
          E._resoudre = resolve;
          E._construire();
          E._dessiner();
        };
        img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('image illisible')); };
        img.src = url;
      });
    },

    ouvert: function () { return !!E._racine; },

    // Ferme sans valider (fin du temps, nouvel écran) : la promesse reçoit null.
    fermer: function (resultat) {
      if (!E._racine) return;
      document.removeEventListener('keydown', E._surTouche, true);
      E._racine.remove();
      E._racine = null; E._toile = null;
      if (E._url) { URL.revokeObjectURL(E._url); E._url = null; }
      var r = E._resoudre; E._resoudre = null;
      if (r) r(resultat === undefined ? null : resultat);
    },

    _construire: function () {
      var div = document.createElement('div');
      div.className = 'dv-td-editeur';
      div.setAttribute('role', 'dialog');
      div.setAttribute('aria-modal', 'true');
      div.setAttribute('aria-label', 'Préparer la capture');
      div.innerHTML =
        '<div class="dv-td-editeur-barre">' +
          '<span class="dv-td-editeur-titre">Préparez votre capture</span>' +
          '<div class="dv-td-editeur-outils" role="toolbar" aria-label="Outils">' +
            '<button type="button" class="dv-td-editeur-outil" data-outil="rogner" aria-pressed="false">✂ Rogner</button>' +
            // Pastille : la couleur exacte du trait (donnée de l'image, voir COULEURS).
            '<button type="button" class="dv-td-editeur-outil" data-outil="rouge" aria-pressed="true"><span class="dv-td-editeur-pastille" style="border-color:' + COULEURS.rouge + '"></span>Cadre rouge</button>' +
            '<button type="button" class="dv-td-editeur-outil" data-outil="bleu" aria-pressed="false"><span class="dv-td-editeur-pastille" style="border-color:' + COULEURS.bleu + '"></span>Cadre bleu</button>' +
            '<button type="button" class="dv-td-editeur-action" id="dv-ed-appliquer" hidden>Appliquer le rognage</button>' +
            '<button type="button" class="dv-td-editeur-action" id="dv-ed-annuler">↶ Annuler</button>' +
            '<button type="button" class="dv-td-editeur-action" id="dv-ed-recommencer">Tout recommencer</button>' +
          '</div>' +
          '<div class="dv-td-editeur-fin">' +
            '<button type="button" class="de-btn de-btn--secondaire" id="dv-ed-fermer">Abandonner</button>' +
            '<button type="button" class="de-btn" id="dv-ed-valider">Valider la capture</button>' +
          '</div>' +
        '</div>' +
        '<p class="dv-td-editeur-aide" id="dv-ed-aide"></p>' +
        '<div class="dv-td-editeur-scene"><canvas class="dv-td-editeur-toile" id="dv-ed-toile"></canvas></div>';
      document.body.appendChild(div);
      E._racine = div;
      E._toile = div.querySelector('#dv-ed-toile');
      div.querySelectorAll('.dv-td-editeur-outil').forEach(function (b) {
        b.addEventListener('click', function () { E._choisir(b.getAttribute('data-outil')); });
      });
      div.querySelector('#dv-ed-appliquer').addEventListener('click', E._appliquerRognage);
      div.querySelector('#dv-ed-annuler').addEventListener('click', E._annuler);
      div.querySelector('#dv-ed-recommencer').addEventListener('click', function () { E._ops = []; E._enAttente = null; E._dessiner(); });
      div.querySelector('#dv-ed-fermer').addEventListener('click', function () { E.fermer(null); });
      div.querySelector('#dv-ed-valider').addEventListener('click', E._valider);
      var t = E._toile;
      t.addEventListener('pointerdown', E._surAppui);
      t.addEventListener('pointermove', E._surMouvement);
      t.addEventListener('pointerup', E._surRelache);
      t.addEventListener('pointercancel', function () { E._trace = null; E._dessiner(); });
      document.addEventListener('keydown', E._surTouche, true);
      E._choisir('rouge');
      div.querySelector('#dv-ed-valider').focus();
    },

    _surTouche: function (ev) {
      if (!E._racine) return;
      if (ev.key === 'Escape') { ev.preventDefault(); E.fermer(null); }
      else if ((ev.ctrlKey || ev.metaKey) && (ev.key === 'z' || ev.key === 'Z')) { ev.preventDefault(); E._annuler(); }
      else if (ev.key === 'Enter' && E._enAttente) { ev.preventDefault(); E._appliquerRognage(); }
    },

    _choisir: function (outil) {
      E._outil = outil;
      if (outil !== 'rogner') E._enAttente = null;
      E._racine.querySelectorAll('.dv-td-editeur-outil').forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-outil') === outil ? 'true' : 'false');
      });
      E._racine.querySelector('#dv-ed-aide').textContent = outil === 'rogner'
        ? 'Tracez la zone à garder, puis « Appliquer le rognage ».'
        : 'Tracez un rectangle autour du détail à montrer. Vous pouvez en tracer plusieurs.';
      E._dessiner();
    },

    _etat: function () { return calculer(E._ops, E._img.naturalWidth, E._img.naturalHeight); },

    // Position du pointeur en pixels de l'image affichée (la toile est réduite par le CSS).
    _point: function (ev) {
      var b = E._toile.getBoundingClientRect();
      return { x: (ev.clientX - b.left) * (E._toile.width / b.width), y: (ev.clientY - b.top) * (E._toile.height / b.height) };
    },

    _surAppui: function (ev) {
      ev.preventDefault();
      E._toile.setPointerCapture(ev.pointerId);
      var p = E._point(ev);
      E._trace = { x1: p.x, y1: p.y, x2: p.x, y2: p.y };
      E._enAttente = null;
      E._dessiner();
    },
    _surMouvement: function (ev) {
      if (!E._trace) return;
      var p = E._point(ev);
      E._trace.x2 = p.x; E._trace.y2 = p.y;
      E._dessiner();
    },
    _surRelache: function () {
      if (!E._trace) return;
      var t = E._trace; E._trace = null;
      var r = normaliserRect(t.x1, t.y1, t.x2, t.y2, E._toile.width, E._toile.height);
      if (assezGrand(r)) {
        if (E._outil === 'rogner') E._enAttente = r;
        else E._ops.push({ type: 'cadre', rect: r, couleur: E._outil });
      }
      E._dessiner();
    },

    _appliquerRognage: function () {
      if (!E._enAttente) return;
      E._ops.push({ type: 'rogner', rect: E._enAttente });
      E._enAttente = null;
      E._choisir('rouge');
    },
    _annuler: function () {
      if (E._enAttente) E._enAttente = null; else E._ops.pop();
      E._dessiner();
    },

    // Dessine l'image courante (rognée, cadres compris) sur une toile ; « apercu » ajoute le
    // tracé en cours et la zone de rognage en attente.
    _rendre: function (toile, apercu) {
      var s = E._etat();
      var rog = s.rognage;
      toile.width = rog.l; toile.height = rog.h;
      var c = toile.getContext('2d');
      c.drawImage(E._img, rog.x, rog.y, rog.l, rog.h, 0, 0, rog.l, rog.h);
      var ep = epaisseur(rog.l, rog.h);
      c.lineWidth = ep;
      var cadre = function (r, couleur) {
        c.strokeStyle = COULEURS[couleur] || COULEURS.rouge;
        c.strokeRect(r.x + ep / 2, r.y + ep / 2, Math.max(1, r.l - ep), Math.max(1, r.h - ep));
      };
      s.cadres.forEach(function (r) { cadre(r, r.couleur); });
      if (!apercu) return;
      var t = E._trace;
      var enCours = t ? normaliserRect(t.x1, t.y1, t.x2, t.y2, rog.l, rog.h) : null;
      var zone = E._outil === 'rogner' ? (enCours || E._enAttente) : null;
      if (zone) {
        // Rognage : tout ce qui sera coupé est assombri.
        c.save();
        c.fillStyle = 'rgba(0, 0, 0, 0.45)';
        c.beginPath();
        c.rect(0, 0, rog.l, rog.h);
        c.rect(zone.x, zone.y, zone.l, zone.h);
        c.fill('evenodd');
        c.setLineDash([ep * 2, ep * 2]);
        c.strokeStyle = '#ffffff';
        c.lineWidth = Math.max(2, ep / 2);
        c.strokeRect(zone.x, zone.y, zone.l, zone.h);
        c.restore();
      } else if (enCours) {
        cadre(enCours, E._outil);
      }
    },

    _dessiner: function () {
      if (!E._toile || !E._img) return;
      E._rendre(E._toile, true);
      var r = E._racine;
      r.querySelector('#dv-ed-appliquer').hidden = !E._enAttente;
      r.querySelector('#dv-ed-annuler').disabled = !E._ops.length && !E._enAttente;
      r.querySelector('#dv-ed-recommencer').disabled = !E._ops.length;
    },

    _valider: function () {
      var toile = document.createElement('canvas');
      E._rendre(toile, false);
      toile.toBlob(function (blob) { E.fermer(blob || null); }, 'image/png');
    }
  };
  return E;
})();

if (typeof module !== 'undefined' && module.exports) module.exports = DevoirEditeurCapture;
