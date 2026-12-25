/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-statique-fluides.js
   Physique-chimie : statique des fluides
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-statique-fluides',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Statique des fluides',
  subtitle: 'Pression dans un liquide au repos, presse hydraulique et capillarité',
  keywords: ['Pression', 'Hydrostatique', 'Pression relative', 'Théorème de Pascal', 'Poussée d\'Archimède', 'Loi de Jurin'],

  cours: {
    intro: 'Dans un immeuble, le manomètre de la chaufferie indique la pression de l\'eau tout en bas du réseau. Le radiateur le plus haut, lui, reçoit une pression bien plus faible.<br/><br/>Pour régler le remplissage, choisir un vase d\'expansion ou vérifier une trappe de visite, il faut savoir comment la pression varie dans un liquide au repos.',
    principe: 'Un fluide appuie sur toutes les surfaces qu\'il touche. La <strong>pression</strong> est la force exercée sur chaque mètre carré.<br/><br/><strong>Avec la profondeur.</strong> Plus on descend dans un liquide au repos, plus la pression augmente, car la hauteur de liquide au-dessus est plus grande. Seule cette hauteur compte : la largeur du récipient et la masse totale de liquide ne changent rien.<br/><br/><strong>D\'un point à l\'autre.</strong> Si l\'on augmente la pression en un point d\'un liquide enfermé, elle augmente d\'autant partout. C\'est le principe de la presse hydraulique.<br/><br/><strong>Dans un tube très fin.</strong> L\'eau monte toute seule dans les tubes et les pores très fins des matériaux. Cette remontée capillaire explique l\'humidité en bas des murs anciens.',
    diagram: {
      title: 'La pression augmente avec la profondeur',
      svg: `
        <svg viewBox="0 0 360 240" role="img" aria-labelledby="stf-a-t stf-a-d">
          <title id="stf-a-t">Pression dans un réservoir ouvert en fonction de la profondeur</title>
          <desc id="stf-a-d">À gauche, un réservoir ouvert rempli d'eau, avec le point A à la surface et le point B à la profondeur h. À droite, le graphique : la pression part de la pression atmosphérique à la surface et augmente en ligne droite avec la profondeur.</desc>
          <path class="axe" d="M30 40V205H130V40"/>
          <path class="froid" d="M30 60H130"/>
          <circle class="point" cx="100" cy="60" r="4"/>
          <circle class="point" cx="100" cy="180" r="4"/>
          <path class="trait-doux" d="M50 64V176M46 71L50 63L54 71M46 169L50 177L54 169"/>
          <text class="texte" x="58" y="124" font-size="13">h</text>
          <text class="texte" x="100" y="50" font-size="13" text-anchor="middle">A</text>
          <text class="texte" x="112" y="198" font-size="13">B</text>
          <path class="axe" d="M190 210V60H350"/>
          <path class="trait" d="M225 60L305 180"/>
          <path class="pointille" d="M108 180H305M305 180V60"/>
          <circle class="point" cx="225" cy="60" r="4"/>
          <circle class="point" cx="305" cy="180" r="4"/>
          <text class="texte" x="225" y="50" font-size="13" text-anchor="middle">p0</text>
          <text class="texte" x="305" y="50" font-size="13" text-anchor="middle">p0 + ρgh</text>
          <text class="texte-doux" x="350" y="24" font-size="13" text-anchor="end">Pression</text>
          <text class="texte-doux" x="190" y="230" font-size="13">Profondeur</text>
        </svg>`,
      caption: 'Entre la surface et la profondeur h, la pression augmente de ρgh, quelle que soit la largeur du réservoir.'
    },
    diagrams: [
      {
        title: 'La presse hydraulique',
        svg: `
        <svg viewBox="0 0 360 200" role="img" aria-labelledby="stf-b-t stf-b-d">
          <title id="stf-b-t">Presse hydraulique à deux pistons</title>
          <desc id="stf-b-d">Un petit piston et un grand piston ferment deux cylindres reliés par le bas et remplis d'huile. Une petite force vers le bas sur le petit piston crée une grande force vers le haut sur le grand piston.</desc>
          <path class="axe" d="M70 60V175H290V60M100 60V150H190V60"/>
          <path class="trait" d="M70 100H100M190 100H290"/>
          <path class="chaud" d="M85 52V92M80 84L85 93L90 84"/>
          <path class="chaud" d="M240 96V34M234 44L240 33L246 44"/>
          <text class="texte" x="85" y="42" font-size="13" text-anchor="middle">F1</text>
          <text class="texte" x="240" y="24" font-size="13" text-anchor="middle">F2</text>
          <text class="texte" x="60" y="104" font-size="13" text-anchor="end">S1</text>
          <text class="texte" x="300" y="104" font-size="13">S2</text>
          <text class="texte-doux" x="145" y="167" font-size="13" text-anchor="middle">Huile</text>
        </svg>`,
        caption: 'La pression est la même sous les deux pistons. La force est donc plus grande sur la grande surface.'
      },
      {
        title: 'La remontée capillaire',
        svg: `
        <svg viewBox="0 0 360 230" role="img" aria-labelledby="stf-c-t stf-c-d">
          <title id="stf-c-t">Remontée de l'eau dans un tube large et dans un tube fin</title>
          <desc id="stf-c-d">Deux tubes ouverts plongent dans un bac d'eau. L'eau monte un peu dans le tube le plus large et beaucoup plus haut, d'une hauteur h, dans le tube fin.</desc>
          <path class="axe" d="M30 150V215H330V150"/>
          <path class="froid" d="M30 170H105M135 170H215M225 170H330"/>
          <path class="axe" d="M105 45V195M135 45V195M215 45V195M225 45V195"/>
          <path class="froid" d="M105 132Q120 144 135 132M215 70Q220 76 225 70"/>
          <path class="trait-doux" d="M255 76V166M251 84L255 75L259 84M251 158L255 167L259 158"/>
          <path class="pointille" d="M229 73H268"/>
          <text class="texte" x="264" y="126" font-size="13">h</text>
          <text class="texte" x="120" y="34" font-size="13" text-anchor="middle">Tube large</text>
          <text class="texte" x="220" y="34" font-size="13" text-anchor="middle">Tube fin</text>
          <text class="texte-doux" x="60" y="200" font-size="13" text-anchor="middle">Eau</text>
        </svg>`,
        caption: 'Plus le tube est fin, plus l\'eau monte haut. Les pores d\'une brique se comportent comme des tubes très fins.'
      }
    ],
    definitions: [
      { term: 'Pression $p$', def: 'Force exercée perpendiculairement sur chaque mètre carré, en pascals (Pa). $1\\ \\text{bar} = 10^5\\ \\text{Pa}$, ce qui correspond à peu près à 10 m d\'eau.' },
      { term: 'Pression absolue', def: 'Pression comptée à partir du vide. L\'air qui nous entoure appuie avec environ 1 bar absolu : c\'est la pression atmosphérique.' },
      { term: 'Pression relative', def: 'Pression absolue moins la pression atmosphérique. C\'est la valeur lue sur un manomètre de chaufferie : il indique 0 quand il est à l\'air libre.' },
      { term: 'Poussée d\'Archimède $\\Pi$', def: 'Force verticale, dirigée vers le haut, exercée par un fluide sur un corps immergé. Elle est égale au poids du fluide déplacé.' },
      { term: 'Tension superficielle $\\gamma$', def: 'Grandeur, en N/m, qui mesure la tendance d\'un liquide à réduire sa surface libre. Pour l\'eau à 20 °C, elle vaut environ 0,073 N/m.' },
      { term: 'Angle de mouillage $\\theta$', def: 'Angle entre la surface du liquide et la paroi. Il est proche de 0° si le liquide mouille bien la paroi, comme l\'eau sur du verre propre.' }
    ],
    formulas: [
      { tex: 'p = \\dfrac{F}{S}', legende: '$p$ : pression (Pa)<br/>$F$ : force perpendiculaire à la surface (N)<br/>$S$ : surface (m²)' },
      { tex: 'p_B = p_A + \\rho \\times g \\times h', legende: '$p_A$, $p_B$ : pressions en haut et en bas (Pa)<br/>$\\rho$ : masse volumique du liquide (kg/m³)<br/>$g$ : intensité de la pesanteur ($9{,}81\\ \\text{N/kg}$)<br/>$h$ : différence de hauteur entre A et B (m), avec B plus bas que A' },
      { tex: '\\dfrac{F_1}{S_1} = \\dfrac{F_2}{S_2}', legende: 'Presse hydraulique, pistons à la même hauteur<br/>$F_1$, $F_2$ : forces sur les pistons (N)<br/>$S_1$, $S_2$ : surfaces des pistons, dans la même unité' },
      { tex: '\\Pi = \\rho \\times V_{\\text{im}} \\times g', legende: '$\\Pi$ : poussée d\'Archimède (N)<br/>$\\rho$ : masse volumique du fluide, et non du corps (kg/m³)<br/>$V_{\\text{im}}$ : volume immergé du corps (m³)' },
      { tex: 'h = \\dfrac{2 \\times \\gamma \\times \\cos\\theta}{\\rho \\times g \\times r}', legende: 'Loi de Jurin<br/>$h$ : hauteur de la remontée capillaire (m)<br/>$\\gamma$ : tension superficielle (N/m)<br/>$\\theta$ : angle de mouillage<br/>$r$ : rayon du tube ou du pore (m)' }
    ],
    method: {
      title: 'Calculer la pression en un point d\'un réseau à l\'arrêt',
      steps: [
        'Repérer un point où la pression est connue et noter s\'il s\'agit d\'une pression relative ou absolue.',
        'Mesurer la différence de hauteur verticale entre ce point et le point étudié. La longueur du tuyau ne compte pas.',
        'Calculer l\'écart de pression $\\rho \\times g \\times h$, en pascals, avec la hauteur en mètres.',
        'Ajouter cet écart si l\'on descend, le retirer si l\'on monte.',
        'Convertir en bars et comparer à la valeur attendue.'
      ]
    },
    example: {
      statement: 'La chaufferie d\'un immeuble est au sous-sol. Le radiateur le plus haut se trouve 14 m au-dessus du manomètre. L\'exploitant veut garder une pression relative de 0,5 bar au niveau de ce radiateur, pour que l\'air puisse sortir par le purgeur.<br/><br/>L\'eau est froide et le circulateur est arrêté : $\\rho = 1000\\ \\text{kg/m}^3$.<br/><br/>Quelle pression le manomètre doit-il indiquer ?',
      steps: [
        'Écart de pression dû aux 14 m d\'eau :$$\\begin{aligned} \\Delta p &= \\rho \\times g \\times h \\\\[4pt] \\Delta p &= 1000 \\times 9{,}81 \\times 14 \\\\[4pt] \\Delta p &= 137\\,340\\ \\text{Pa} \\end{aligned}$$',
        'Conversion en bars :$$\\Delta p = \\dfrac{137\\,340}{10^5} = 1{,}37\\ \\text{bar}$$',
        'Le manomètre est en bas, on ajoute donc cet écart :$$\\begin{aligned} p_{\\text{bas}} &= p_{\\text{haut}} + \\Delta p \\\\[4pt] p_{\\text{bas}} &= 0{,}5 + 1{,}37 \\\\[4pt] p_{\\text{bas}} &= 1{,}87\\ \\text{bar} \\end{aligned}$$'
      ],
      answer: 'Le manomètre de la chaufferie doit indiquer environ 1,9 bar, réseau froid et circulateur arrêté.'
    },
    piege: '<strong>Mélanger pression relative et pression absolue.</strong> Un manomètre qui indique 1,5 bar ne mesure pas la pression totale : la pression absolue vaut environ 2,5 bar.<br/><br/>Pour une force sur une trappe, on prend la pression relative, car l\'air appuie déjà de l\'autre côté. Pour un calcul sur un gaz, on prend toujours la pression absolue.',
    recap: [
      'La pression augmente avec la profondeur, d\'environ 1 bar tous les 10 m d\'eau.',
      'Seule la différence de hauteur compte. La forme et la largeur du récipient ne changent rien.',
      'Un manomètre donne la pression relative. Pour obtenir la pression absolue, on ajoute la pression atmosphérique.',
      'Dans une presse hydraulique, la pression est la même partout : la force est multipliée par le rapport des surfaces.',
      'Plus un pore est fin, plus la remontée capillaire est haute.'
    ]
  },

  quiz: [
    {
      q: 'Deux réservoirs ouverts contiennent 3 m de hauteur d\'eau. Le premier est deux fois plus large que le second. Que dire de la pression au fond ?',
      options: ['Elle est deux fois plus grande dans le premier', 'Elle est deux fois plus grande dans le second', 'Elle est la même dans les deux réservoirs', 'Elle dépend de la masse totale d\'eau contenue'],
      answer: 2,
      correction: 'La pression au fond ne dépend que de la hauteur d\'eau et de sa masse volumique. Le réservoir large contient plus d\'eau, mais ce poids se répartit sur une surface plus grande.'
    },
    {
      q: 'Un manomètre de chaufferie indique 1,5 bar. La pression atmosphérique est de 1,0 bar. Quelle est la pression absolue de l\'eau ?',
      options: ['2,5 bar', '0,5 bar', '1,5 bar', '15 bar'],
      answer: 0,
      correction: 'Le manomètre donne la pression relative. On ajoute la pression atmosphérique : 1,5 + 1,0 = 2,5 bar. La valeur 0,5 bar vient d\'une soustraction faite dans le mauvais sens.'
    },
    {
      q: 'Sur un réseau d\'eau à l\'arrêt, on déplace un manomètre 10 m plus haut. Comment change sa lecture ?',
      options: ['Elle augmente d\'environ 1 bar', 'Elle baisse d\'environ 0,1 bar', 'Elle ne change pas du tout', 'Elle baisse d\'environ 1 bar'],
      answer: 3,
      correction: 'Pour 10 m d\'eau, $\\rho \\times g \\times h$ vaut environ 98 100 Pa, soit 0,98 bar. En montant, il reste moins d\'eau au-dessus du point de mesure : la pression baisse.'
    },
    {
      q: 'Quelle est la pression absolue à 8 m de profondeur dans une fosse de plongée, si la pression atmosphérique vaut 1,01 bar ?',
      options: ['0,78 bar', '1,80 bar', '1,01 bar', '8,86 bar'],
      answer: 1,
      correction: 'L\'eau ajoute $1000 \\times 9{,}81 \\times 8 = 78\\,480\\ \\text{Pa}$, soit 0,785 bar :$$p = 1{,}01 + 0{,}785 \\approx 1{,}80\\ \\text{bar}$$La réponse 0,78 bar oublie l\'air au-dessus de la fosse.'
    },
    {
      q: 'Les pistons d\'une presse hydraulique ont des surfaces de 8 cm² et 400 cm². On appuie avec 100 N sur le petit. Quelle force obtient-on sur le grand ?',
      options: ['2 N', '100 N', '3 200 N', '5 000 N'],
      answer: 3,
      correction: 'La pression est la même sous les deux pistons :$$F_2 = F_1 \\times \\dfrac{S_2}{S_1} = 100 \\times \\dfrac{400}{8} = 5000\\ \\text{N}$$La réponse 2 N vient du rapport des surfaces inversé.'
    },
    {
      q: 'Une charge de 450 N repose sur une surface de 0,05 m². Quelle pression exerce-t-elle ?',
      options: ['22,5 Pa', '900 Pa', '9 000 Pa', '90 000 Pa'],
      answer: 2,
      correction: 'On divise la force par la surface :$$p = \\dfrac{450}{0{,}05} = 9000\\ \\text{Pa}$$Multiplier au lieu de diviser donne 22,5 Pa.'
    },
    {
      q: 'Dans un mur, le rayon des pores est deux fois plus petit que dans un autre. Que prévoit la loi de Jurin pour la remontée d\'eau ?',
      options: ['Elle est deux fois plus haute', 'Elle est deux fois plus basse', 'Elle est quatre fois plus haute', 'Elle garde la même hauteur'],
      answer: 0,
      correction: 'Le rayon est au dénominateur : si on le divise par 2, la hauteur est multipliée par 2. Croire que l\'eau monte moins dans un pore fin est l\'erreur la plus courante.'
    },
    {
      q: 'Deux objets de même volume, l\'un en acier, l\'autre en plastique plein, sont maintenus sous l\'eau. Sur lequel la poussée d\'Archimède est-elle la plus grande ?',
      options: ['Sur l\'objet en acier, car il est plus lourd', 'Sur le plastique, car il remonte vers la surface', 'Sur aucun : les deux poussées sont égales', 'Cela dépend de la profondeur des deux objets'],
      answer: 2,
      correction: 'La poussée dépend du volume d\'eau déplacé, le même ici, et de la masse volumique de l\'eau. Le plastique remonte parce que son poids est plus faible, pas parce que la poussée est plus forte.'
    },
    {
      q: 'Pour calculer la force qui s\'exerce sur un hublot de piscine, avec un local sec derrière, quelle pression faut-il utiliser ?',
      options: ['La pression atmosphérique du local', 'La pression relative de l\'eau', 'La pression absolue de l\'eau', 'La pression au fond du bassin'],
      answer: 1,
      correction: 'L\'air du local appuie de l\'autre côté du hublot et compense la pression atmosphérique qui s\'exerce sur l\'eau. Il reste la pression relative, prise à la profondeur du hublot.'
    },
    {
      q: 'Le bas d\'un mur ancien est humide à cause des remontées capillaires. Quelle solution bloque l\'eau avant qu\'elle ne monte ?',
      options: ['Une peinture étanche sur la face intérieure', 'Une couche étanche horizontale en bas du mur', 'Un chauffage plus fort dans la pièce', 'Un isolant collé sur la zone humide'],
      answer: 1,
      correction: 'La couche étanche coupe le chemin de l\'eau dans les pores : on parle de coupure de capillarité. Une peinture étanche cache l\'humidité et peut la faire monter plus haut, car le mur sèche moins bien.'
    }
  ],

  exercices: [
    {
      titre: 'Régler la pression de remplissage',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'une maison de trois niveaux', h: [6, 9], qui: 'Lucas' },
          { t: 'un immeuble de logements', h: [11, 19], qui: 'Sarah' },
          { t: 'une résidence étudiante', h: [15, 24], qui: 'Nour' }
        ]);
        const h = rand(lieu.h[0], lieu.h[1]);
        const pt = pick([0.3, 0.4, 0.5]);
        const dp = parseFloat((9810 * h / 1e5).toFixed(2));
        const p = parseFloat((dp + pt).toFixed(2));
        return {
          statement: `${lieu.qui} remplit le réseau de chauffage d'${lieu.t}. Le point le plus haut du réseau se trouve ${h} m au-dessus du manomètre de la chaufferie. Le cahier des charges demande une pression relative de ${nb(pt, 1)} bar à ce point haut.<br/><br/>Le circulateur est arrêté et l'eau est froide : sa masse volumique est de 1 000 kg/m³. On prend 9,81 N/kg pour l'intensité de la pesanteur.<br/><br/><strong>Quelle pression relative le manomètre doit-il indiquer, en bar, arrondie au centième ?</strong>`,
          answer: p, tolerance: 0.02, unit: 'bar',
          pieges: [dp, parseFloat((9.81 * h / 10 + pt).toFixed(2)), Math.abs(dp - pt)],
          hint: 'Calcule d\'abord la pression due à la hauteur d\'eau, en pascals, puis convertis-la en bars. Le manomètre est en bas : il lit cette pression en plus de celle du point haut.',
          solution: [
            `Pression due à la hauteur d'eau :$$\\begin{aligned} \\Delta p &= \\rho \\times g \\times h \\\\[4pt] \\Delta p &= 1000 \\times 9{,}81 \\times ${h} \\\\[4pt] \\Delta p &= ${9810 * h}\\ \\text{Pa} \\end{aligned}$$`,
            `Conversion :$$\\Delta p = \\dfrac{${9810 * h}}{10^5} = ${fr(dp, 2)}\\ \\text{bar}$$`,
            `Pression à lire en bas :$$p = ${fr(pt, 1)} + ${fr(dp, 2)} = ${fr(p, 2)}\\ \\text{bar}$$`
          ]
        };
      }
    },
    {
      titre: 'Force sur une plaque de fermeture',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la trappe de visite d\'un ballon tampon', d: [20, 40], qui: 'Mehdi' },
          { t: 'une bride pleine posée au bout d\'une conduite de chauffage en travaux', d: [10, 25], qui: 'Chloé' }
        ]);
        const d = rand(cas.d[0], cas.d[1]), p = randFloat(1.5, 3, 1);
        const s = parseFloat((Math.PI * d * d / 40000).toFixed(4));
        const f = parseFloat((p * 100 * s).toFixed(2));
        return {
          statement: `Avant de resserrer des boulons, ${cas.qui} veut connaître la force que l'eau exerce sur ${cas.t}. La plaque est circulaire. La partie en contact avec l'eau mesure ${d} cm de diamètre. À cet endroit, la pression relative de l'eau est de ${nb(p, 1)} bar.<br/><br/><strong>Quelle force l'eau exerce-t-elle sur la plaque, en kN, arrondie au centième ?</strong>`,
          answer: f, tolerance: Math.max(0.02, 0.012 * f), unit: 'kN',
          pieges: [4 * f, p * 100 * d * d / 10000, f / 10],
          hint: 'Une force est une pression multipliée par une surface. Convertis la pression en pascals, puis calcule la surface du disque en m² avec le rayon.',
          solution: [
            `Surface du disque, avec un rayon de ${nb(d / 2, d % 2 ? 1 : 0)} cm :$$S = \\pi \\times ${fr(d / 200, d % 2 ? 3 : 2)}^2 = ${fr(s, 4)}\\ \\text{m}^2$$`,
            `Pression en pascals :$$p = ${fr(p, 1)} \\times 10^5\\ \\text{Pa}$$`,
            `Force de l'eau :$$\\begin{aligned} F &= p \\times S \\\\[4pt] F &= ${fr(p, 1)} \\times 10^5 \\times ${fr(s, 4)} \\\\[4pt] F &= ${Math.round(p * 1e5 * s)}\\ \\text{N} = ${fr(f, 2)}\\ \\text{kN} \\end{aligned}$$`,
            `Cette force est celle d'une masse d'environ ${nb(Math.round(f * 1000 / 9.81 / 10) * 10)} kg. On ne desserre jamais une plaque sans avoir fait tomber la pression.`
          ]
        };
      }
    },
    {
      titre: 'Remontée capillaire dans un mur',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le mur en briques d\'une ancienne école', r: [18, 45], qui: 'Une architecte' },
          { t: 'le mur en pierre d\'une grange rénovée', r: [8, 20], qui: 'Un artisan' }
        ]);
        const r = rand(cas.r[0], cas.r[1]);
        const h = parseFloat((0.146 / (9810 * r * 1e-6)).toFixed(2));
        return {
          statement: `${cas.qui} cherche jusqu'où l'eau du sol peut monter dans ${cas.t}. Le laboratoire assimile les pores du matériau à des tubes de ${r} µm de rayon, bien mouillés par l'eau.<br/><br/>On prend 0,073 N/m pour la tension superficielle de l'eau, un angle de mouillage nul, 1 000 kg/m³ et 9,81 N/kg.<br/><br/><strong>Quelle hauteur l'eau peut-elle atteindre, en mètres, arrondie au centième ?</strong>`,
          answer: h, tolerance: 0.02, unit: 'm',
          pieges: [h / 2, h * 2],
          hint: 'Utilise la loi de Jurin. Le cosinus d\'un angle nul vaut 1, et un micromètre vaut un millionième de mètre.',
          solution: [
            'Loi de Jurin, avec $\\cos 0° = 1$ :$$h = \\dfrac{2 \\times \\gamma \\times \\cos\\theta}{\\rho \\times g \\times r}$$',
            `Application numérique :$$h = \\dfrac{2 \\times 0{,}073 \\times 1}{1000 \\times 9{,}81 \\times ${r} \\times 10^{-6}}$$`,
            `Résultat :$$h = ${fr(h, 2)}\\ \\text{m}$$`,
            'C\'est une hauteur maximale théorique. Dans un vrai mur, l\'eau s\'évapore en chemin et les pores n\'ont pas tous la même taille.'
          ]
        };
      }
    },
    {
      titre: 'Force disponible sur un flotteur',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le robinet à flotteur d\'une bâche d\'eau froide', but: 'fermer le robinet quand la bâche est pleine', v: [50, 95] },
          { t: 'le contacteur à flotteur d\'une fosse de relevage', but: 'basculer et démarrer la pompe', v: [30, 60] }
        ]);
        let v, m, pi, po, f;
        do {
          v = 5 * rand(cas.v[0] / 5, cas.v[1] / 5); m = 10 * rand(9, 18);
          pi = parseFloat((v * 0.0981).toFixed(2)); po = parseFloat((m * 0.00981).toFixed(2));
          f = parseFloat((pi - po).toFixed(1));
        } while (f < 1.5 || Math.abs(f - po) < 0.3);
        return {
          statement: `Pendant une maintenance, Yanis remplace ${cas.t}. Le flotteur doit pousser assez fort vers le haut pour ${cas.but}. Quand il est complètement sous l'eau, il déplace ${v} cL d'eau. Sa masse est de ${m} g.<br/><br/>On prend 1 000 kg/m³ pour l'eau et 9,81 N/kg.<br/><br/><strong>Quelle force vers le haut reste disponible une fois le poids du flotteur retiré, en newtons, arrondie au dixième ?</strong>`,
          answer: f, tolerance: 0.1, unit: 'N',
          pieges: [pi, po, pi + po],
          hint: 'Deux forces s\'opposent : la poussée d\'Archimède vers le haut et le poids du flotteur vers le bas. 1 cL correspond à 10 millionièmes de m³.',
          solution: [
            `Poussée d'Archimède, pour ${v} cL, soit ${nb(v / 100, 2)} L :$$\\begin{aligned} \\Pi &= \\rho \\times V_{\\text{im}} \\times g \\\\[4pt] \\Pi &= 1000 \\times ${fr(v / 100, 2)} \\times 10^{-3} \\times 9{,}81 \\\\[4pt] \\Pi &= ${fr(pi, 2)}\\ \\text{N} \\end{aligned}$$`,
            `Poids du flotteur :$$P = ${fr(m / 1000, 2)} \\times 9{,}81 = ${fr(po, 2)}\\ \\text{N}$$`,
            `Force disponible :$$F = ${fr(pi, 2)} - ${fr(po, 2)} = ${fr(f, 1)}\\ \\text{N}$$`
          ]
        };
      }
    },
    {
      titre: 'Remplir une installation solaire en toiture',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2019',
      enonce: 'Des panneaux solaires thermiques sont posés sur le toit d\'un hôtel de ville. Le circuit est rempli d\'eau glycolée depuis le local technique, situé 12 m plus bas que la purge.<br/><br/>Au point de remplissage A, la pression absolue est de 3,0 bar. La masse volumique de l\'eau glycolée est de 1 020 kg/m³. La pression atmosphérique est de 1,00 bar et $g = 9{,}81\\ \\text{N/kg}$.<br/><br/>L\'air ne sort par la purge P que si la pression du liquide y dépasse la pression atmosphérique.<br/><br/><strong>1. Calcule la pression absolue à la purge, système plein et à l\'arrêt.<br/>2. Le remplissage se fait-il correctement ?<br/>3. Quelle pression absolue minimale faudrait-il en A pour que la purge fonctionne encore ?</strong>',
      correction: [
        '<strong>1.</strong> Écart de pression entre A et P :$$\\begin{aligned} \\Delta p &= \\rho \\times g \\times h \\\\[4pt] \\Delta p &= 1020 \\times 9{,}81 \\times 12 \\\\[4pt] \\Delta p &= 1{,}20 \\times 10^5\\ \\text{Pa} = 1{,}20\\ \\text{bar} \\end{aligned}$$La purge est plus haute que A, on retire donc cet écart :$$p_P = 3{,}0 - 1{,}20 = 1{,}80\\ \\text{bar}$$',
        '<strong>2.</strong> La pression à la purge, 1,80 bar, est supérieure à 1,00 bar. Le liquide pousse l\'air dehors : le remplissage est correct.',
        '<strong>3.</strong> À la limite, la pression à la purge serait égale à la pression atmosphérique :$$p_A = 1{,}00 + 1{,}20 = 2{,}20\\ \\text{bar}$$Il faut donc plus de 2,20 bar absolus en A, soit plus de 1,20 bar sur un manomètre. On garde une marge en pratique.'
      ]
    },
    {
      titre: 'Des radiateurs froids au dernier étage',
      type: 'libre',
      source: null,
      enonce: 'Les occupants du dernier étage d\'un immeuble se plaignent : leurs radiateurs restent froids et on y entend de l\'air. Ces radiateurs sont 12 m au-dessus du manomètre de la chaufferie. Circulateur arrêté, ce manomètre indique 0,90 bar.<br/><br/>Tu fais ouvrir le purgeur d\'un radiateur du dernier étage : aucune goutte d\'eau ne sort. On prend 1 000 kg/m³ et 9,81 N/kg.<br/><br/><strong>1. Jusqu\'à quelle hauteur l\'eau peut-elle monter avec cette pression, si le haut du réseau est ouvert à l\'air ?<br/>2. Explique la panne.<br/>3. Que faut-il faire avant de purger de nouveau ?</strong>',
      correction: [
        '<strong>1.</strong> En haut de la colonne d\'eau ouverte à l\'air, la pression relative est nulle :$$\\begin{aligned} h &= \\dfrac{p}{\\rho \\times g} \\\\[8pt] h &= \\dfrac{0{,}90 \\times 10^5}{1000 \\times 9{,}81} \\\\[8pt] h &= 9{,}2\\ \\text{m} \\end{aligned}$$',
        '<strong>2.</strong> L\'eau s\'arrête environ 2,8 m sous les radiateurs du dernier étage. Le haut du réseau est rempli d\'air : l\'eau chaude n\'y circule pas.',
        '<strong>3.</strong> Il faut d\'abord refaire l\'appoint d\'eau. Il faut au moins 1,18 bar pour atteindre 12 m, plus une marge au point haut.<br/><br/>On purge ensuite les radiateurs, puis on contrôle de nouveau le manomètre, car la sortie de l\'air fait baisser la pression. Il reste à chercher la cause de la baisse : fuite ou vase d\'expansion défectueux.'
      ]
    }
  ],

  probleme: {
    context: 'Une fosse de plongée de 20 m de profondeur, ouverte à l\'air, est remplie d\'eau douce. Un hublot circulaire de 50 cm de diamètre permet d\'observer les plongeurs depuis un local sec. Son centre se trouve à 12 m de profondeur.<br/><br/>Le bureau d\'études vérifie la fixation du hublot et le manomètre de la conduite de vidange, placé au niveau du fond. On prend $\\rho = 1000\\ \\text{kg/m}^3$, $g = 9{,}81\\ \\text{N/kg}$ et une pression atmosphérique de 101 300 Pa.',
    tasks: [
      'Calculer la pression relative, puis la pression absolue de l\'eau au centre du hublot.',
      'Expliquer pourquoi la fixation du hublot se calcule avec la pression relative.',
      'Calculer la force que l\'eau exerce sur le hublot, puis la masse qui aurait ce poids.',
      'Donner la valeur que doit indiquer le manomètre de vidange, pompe arrêtée et fosse pleine, en bar.'
    ],
    solutions: [
      'Pression relative :$$\\begin{aligned} p_{\\text{rel}} &= \\rho \\times g \\times h \\\\[4pt] p_{\\text{rel}} &= 1000 \\times 9{,}81 \\times 12 \\\\[4pt] p_{\\text{rel}} &= 117\\,720\\ \\text{Pa} \\end{aligned}$$Pression absolue :$$p_{\\text{abs}} = 101\\,300 + 117\\,720 = 219\\,020\\ \\text{Pa}$$',
      'La pression atmosphérique appuie sur la surface de l\'eau, et l\'eau la transmet jusqu\'au hublot. L\'air du local appuie avec la même pression sur l\'autre face.<br/><br/>Ces deux effets se compensent. Le hublot ne supporte que la différence, donc la pression relative.',
      'Surface du hublot, de rayon 0,25 m :$$S = \\pi \\times 0{,}25^2 = 0{,}196\\ \\text{m}^2$$Force :$$\\begin{aligned} F &= p_{\\text{rel}} \\times S \\\\[4pt] F &= 117\\,720 \\times 0{,}196 \\\\[4pt] F &= 23\\,073\\ \\text{N} \\approx 23{,}1\\ \\text{kN} \\end{aligned}$$Masse équivalente :$$m = \\dfrac{23\\,073}{9{,}81} \\approx 2350\\ \\text{kg}$$Pour un hublot vertical, la pression au centre est aussi la pression moyenne : le calcul est donc juste.',
      'Au fond, la hauteur d\'eau est de 20 m :$$\\begin{aligned} p &= 1000 \\times 9{,}81 \\times 20 \\\\[4pt] p &= 196\\,200\\ \\text{Pa} \\approx 1{,}96\\ \\text{bar} \\end{aligned}$$Une valeur plus faible indiquerait un niveau d\'eau trop bas ou un manomètre déréglé.'
    ],
    finalAnswer: 'L\'eau exerce environ 23 kN sur le hublot, soit le poids de plus de 2 tonnes. Au fond, le manomètre de vidange doit indiquer 1,96 bar.'
  }
});
