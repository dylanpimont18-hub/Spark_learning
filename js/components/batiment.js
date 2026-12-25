/* =========================================================
   Spark Learning – components/batiment.js
   Le bâtiment en coupe de l'accueil : chaque installation ouvre les cours de son thème.
   Les repères du dessin renvoient à la liste placée à côté, comme sur un plan.
   Styles : css/al.css.
   ========================================================= */

/* repere : centre de la pastille ; zone : surface à toucher [x, y, largeur, hauteur]. */
const BATIMENT_ZONES = {
  'fed-1': { repere: [112, 142], zone: [98, 96, 30, 176], dessin: `
    <path class="trait" d="M128 96v274M136 96v274M128 96h392M136 104h376M512 104v266M520 96v274"/>
    <path class="trait-doux" d="M128 110l8-8M128 126l8-8M128 142l8-8M128 158l8-8M128 174l8-8M128 190l8-8M128 206l8-8M128 222l8-8M128 238l8-8M128 254l8-8M128 270l8-8M128 286l8-8M128 302l8-8M128 318l8-8M128 334l8-8M128 350l8-8M128 366l8-8"/>
    <path class="trait-doux" d="M136 188h246M418 188h94M136 194h246M418 194h94M136 280h246M418 280h94M136 286h246M418 286h94"/>` },
  'fed-2': { repere: [168, 304], zone: [140, 288, 72, 82], dessin: `
    <path class="trait" d="M152 318h36v48h-36zM158 326h24v12h-24z"/>
    <path class="chaud" d="M170 360c-6-4-5-9 0-14 5 5 6 10 0 14z"/>
    <path class="chaud flux" d="M188 324h18v-22h178"/>
    <path class="froid flux" d="M384 310H212v48h-24"/>
    <path class="trait" d="M446 250h46v24h-46zM454 250v24M462 250v24M470 250v24M478 250v24M486 250v24"/>
    <path class="chaud flux" d="M398 254h48"/><path class="froid flux" d="M446 270h-48"/>` },
  'fed-3': { repere: [252, 346], zone: [214, 316, 84, 54], dessin: `
    <path class="trait" d="M226 330q0-8 12-8h28q12 0 12 8v32q0 4-4 4h-44q-4 0-4-4z"/>
    <path class="trait" d="M152 262h34q0 12-10 12h-14q-10 0-10-12zM169 274v6M176 262v-10h-8v4M204 280v-62h20v6M218 224h14"/>
    <path class="froid" d="M221 230v8M225 230v8M229 230v8M221 244v8M225 244v8M229 244v8"/>` },
  'fed-4': { repere: [386, 52], zone: [312, 38, 150, 58], dessin: `
    <path class="trait" d="M322 62h128v34H322zM354 62v34M386 62v34"/>
    <path class="trait-doux" d="M328 66l20 26M328 92l20-26M362 62v34M370 62v34M378 62v34"/>
    <circle class="trait" cx="420" cy="79" r="11"/><path class="trait" d="M420 79q7-8 10-3M420 79q3 10-4 10M420 79q-10-2-7-9"/>
    <path class="froid" d="M298 72h20M312 68l6 4-6 4"/>
    <path class="trait" d="M446 118h34M450 124h26"/><path class="froid" d="M456 130v8M463 130v12M470 130v8"/>` },
  'fed-5': { repere: [400, 236], zone: [382, 104, 36, 266], dessin: `
    <path class="trait" d="M382 104v266M418 104v266M408 96v22h38"/>
    <path class="chaud flux" d="M390 366V112"/><path class="froid flux" d="M397 112v254"/>` },
  'fed-6': { repere: [574, 312], zone: [540, 296, 84, 74], dessin: `
    <path class="trait" d="M548 326h64v40h-64zM598 326v40M552 366v4M608 366v4"/>
    <g class="ventilateur"><circle class="trait" cx="573" cy="346" r="15"/><path class="trait" d="M573 346q9-11 13-4M573 346q4 14-6 13M573 346q-13-3-9-11"/></g>
    <path class="trait-doux" d="M548 336h-28M548 356h-28"/>` },
  'fed-7': { repere: [488, 224], zone: [470, 206, 40, 40], dessin: `
    <path class="trait" d="M434 214h26v20h-26z"/><path class="trait-doux" d="M439 228l5-6 5 3 6-7M460 224h18"/>` },
  'fed-8': { repere: [330, 142], zone: [296, 104, 80, 60], dessin: `
    <path class="trait" d="M330 104v10M310 114h40v7h-40z"/>
    <path class="trait-doux" d="M314 127l-7 12M322 127l-3 12M338 127l3 12M346 127l7 12"/>` },
  'fed-9': { repere: [220, 50], zone: [148, 34, 146, 62], dessin: `
    <path class="trait" d="M156 92l24-26h26l-24 26zM204 92l24-26h26l-24 26zM252 92l24-26h26l-24 26z"/>
    <path class="trait-doux" d="M168 79h26M181 92l24-26M216 79h26M229 92l24-26M264 79h26M277 92l24-26M182 92v4M230 92v4M278 92v4"/>` },
  'fed-10': { repere: [480, 304], zone: [440, 290, 70, 80], dessin: `
    <path class="trait" d="M446 318h36v48h-36zM446 330h36M446 342h36M446 354h36"/>
    <path class="trait-doux" d="M452 324h12M452 336h12M452 348h12M476 324h1M476 336h1M476 348h1M464 318v-32"/>` },
  'fed-11': { repere: [214, 126], zone: [150, 108, 130, 80], dessin: `
    <path class="trait" d="M164 164h92M172 164v24M248 164v24M182 160l8-20h50l-8 20z"/>
    <path class="trait-doux" d="M194 154h16l3-8M218 154h12M221 146h12"/>` },
  'fed-12': { repere: [62, 182], zone: [12, 60, 84, 310], dessin: `
    <path class="trait" d="M42 370V84M54 370V84M12 84h84M48 66L12 84M48 66l48 18M48 66v18M32 370h32"/>
    <path class="trait-doux" d="M42 370l12-22-12-22 12-22-12-22 12-22-12-22 12-22-12-22 12-22-12-22 12-22-12-22 12-22M84 84v34"/>
    <path class="trait" d="M74 118h20v10H74z"/>` }
};

/* Petits dessins des thèmes : [cadrage, dessin]. Sans dessin, c'est un morceau du bâtiment. */
const PICTOS = {
  'fed-1': ['116 88 48 48'], 'fed-2': ['142 314 56 56'], 'fed-3': ['146 212 90 72'], 'fed-4': ['350 28 102 102', '<path class="trait" d="M352 56h98v46h-98zM384 56v46"/><path class="trait-doux" d="M362 56v46M373 56v46"/><circle class="trait" cx="418" cy="79" r="15"/><path class="trait" d="M418 79q9-11 13-4M418 79q4 14-6 13M418 79q-13-3-9-11"/>'],
  'fed-5': ['0 0 40 40', '<path class="chaud" d="M2 20h9"/><path class="froid" d="M29 20h9"/><circle class="trait" cx="20" cy="20" r="9"/><path class="trait" d="M15.500 12.200L29 20l-13.500 7.800"/>'], 'fed-6': ['544 310 72 72'], 'fed-7': ['430 207 34 34'], 'fed-8': ['304 100 52 44'],
  'fed-9': ['152 56 56 46'], 'fed-10': ['438 314 52 56'], 'fed-11': ['160 124 100 72'], 'fed-12': ['8 60 92 92'],
  'physique-1': ['0 0 40 40', '<path class="trait" d="M7 28a14 14 0 1 1 26 0M20 24l7-9"/><path class="trait-doux" d="M8 21h4M20 9v4M28 21h4"/>'],
  'physique-2': ['0 0 40 40', '<path class="trait" d="M9 6v20a11 8 0 0 0 22 0V6M15 6v20a5 3 0 0 0 10 0V6"/><path class="froid" d="M9 22h6M25 13h6"/>'],
  'physique-3': ['0 0 40 40', '<path class="axe" d="M6 5v29h30"/><path class="chaud" d="M12 12q8 8 20 9"/><path class="froid" d="M12 12q2 13 20 16V21"/>'],
  'physique-4': ['0 0 40 40', '<path class="trait" d="M16 5v11L7 32q-1 3 3 3h20q4 0 3-3l-9-16V5M13 5h14"/><path class="froid" d="M12 25h16"/>'],
  'physique-5': ['0 0 40 40', '<path class="trait" d="M4 20h7l3-7 5 14 5-14 5 14 3-7h4"/>'],
  'physique-6': ['0 0 40 40', '<path class="trait" d="M6 16v8h6l8 7V9l-8 7z"/><path class="trait-doux" d="M25 15q4 5 0 10M30 11q7 9 0 18"/>'],
  'maths-1': ['0 0 40 40', '<path class="trait" d="M9 20h22"/><path class="trait-doux" d="M16 6h8v8h-8zM16 26h8v8h-8z"/>'],
  'maths-2': ['0 0 40 40', '<path class="axe" d="M6 5v29h30"/><path class="trait" d="M9 30Q17 6 33 10"/><path class="trait-doux" d="M8 21L28 5M22 13v21M30 10v24"/>'],
  'maths-3': ['0 0 40 40', '<path class="axe" d="M6 5v29h30"/><path class="chaud" d="M6 8q6 18 28 20"/><path class="pointille" d="M6 30h29"/>'],
  'maths-4': ['0 0 40 40', '<path class="trait" d="M6 32h28L10 8z"/><path class="trait-doux" d="M22 32a13 13 0 0 0-4-10"/>'],
  'maths-5': ['0 0 40 40', '<path class="axe" d="M5 34h31"/><path class="trait" d="M8 34V22h6v12M17 34V10h6v24M26 34V17h6v17"/>'],
  'maths-6': ['0 0 40 40', '<path class="trait" d="M6 20L20 9M6 20l14 11M20 9l13-5M20 9l13 5M20 31l13-5M20 31l13 5"/>'],
  'maths-7': ['0 0 40 40', '<path class="axe" d="M4 32h32"/><path class="trait" d="M4 31c9 0 9-23 16-23s7 23 16 23"/><path class="trait-doux" d="M12 32v-9M28 32v-9"/>']
};

/* Dessin et liste liés : survoler ou parcourir l'un éclaire l'autre. */
function renderBatiment() {
  const themes = getThemes('fed');
  const lien = t => buildPath('modules', { subject: 'fed', theme: t.id });
  const absents = Object.keys(BATIMENT_ZONES).filter(id => !themes.some(t => t.id === id));
  return `
    <div class="al-batiment">
      <svg viewBox="0 32 640 354" role="group" aria-label="Bâtiment en coupe : chaque installation ouvre ses cours">
        <path class="axe" d="M4 370h632"/>
        <path class="trait-doux" d="M8 378l8-8M88 378l8-8M168 378l8-8M248 378l8-8M328 378l8-8M408 378l8-8M488 378l8-8M568 378l8-8"/>
        ${absents.map(id => `<g>${BATIMENT_ZONES[id].dessin}</g>`).join('')}
        ${themes.map((t, i) => {
          const z = BATIMENT_ZONES[t.id];
          if (!z) return '';
          const [x, y, l, h] = z.zone;
          return `
        <a data-nav data-theme-lie="${t.id}" href="${lien(t)}" tabindex="-1" aria-hidden="true">
          <rect class="zone" x="${x}" y="${y}" width="${l}" height="${h}" rx="4"/>
          ${z.dessin}
          <circle class="repere" cx="${z.repere[0]}" cy="${z.repere[1]}" r="11"/><text class="repere-texte" x="${z.repere[0]}" y="${z.repere[1]}">${i + 1}</text>
        </a>`;
        }).join('')}
      </svg>
      <ol class="al-reperes">
        ${themes.map((t, i) => `<li><a data-nav data-theme-lie="${t.id}" href="${lien(t)}"><b>${i + 1}</b><span>${t.label}</span></a></li>`).join('')}
      </ol>
    </div>`;
}

function _eclairerTheme(e) {
  const lien = e.target.closest?.('.al-batiment [data-theme-lie]');
  document.querySelectorAll('.al-batiment .eclaire').forEach(x => x.classList.remove('eclaire'));
  if (lien) document.querySelectorAll(`.al-batiment [data-theme-lie="${lien.dataset.themeLie}"]`).forEach(x => x.classList.add('eclaire'));
}
document.addEventListener('pointerover', _eclairerTheme);
document.addEventListener('focusin', _eclairerTheme);
