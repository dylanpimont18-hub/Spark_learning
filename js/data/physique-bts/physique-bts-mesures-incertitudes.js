/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-mesures-incertitudes.js
   Physique-chimie : mesures et incertitudes
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-mesures-incertitudes',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Mesures et incertitudes',
  subtitle: 'Incertitude-type, écriture d\'un résultat, comparaison de deux valeurs',
  keywords: ['Mesure', 'Incertitude-type', 'Écart-type', 'Écart normalisé', 'Chiffres significatifs', 'Métrologie'],

  cours: {
    intro: 'Une sonde de gestion technique affiche 20,6 °C dans un bureau. Le thermomètre de contrôle du technicien indique 20,3 °C. La sonde est-elle déréglée, ou cet écart est-il normal ?<br/><br/>On ne peut pas répondre avec les deux nombres seuls. Il faut savoir quelle confiance accorder à chaque mesure.',
    principe: 'Si l\'on répète une mesure avec soin, on ne trouve pas toujours la même valeur. L\'instrument, l\'opérateur, le protocole et la grandeur elle-même varient un peu. La <strong>variabilité</strong> est normale : ce n\'est pas une faute.<br/><br/>L\'<strong>incertitude-type</strong>, notée $u$, chiffre cette dispersion. Plus elle est petite, plus la mesure est précise. On l\'évalue de deux façons.<br/><br/><strong>Type A.</strong> On répète la mesure et on utilise la statistique : moyenne et écart-type.<br/><strong>Type B.</strong> On ne fait qu\'une mesure et on utilise une autre information : tolérance de la notice, graduation, dernier chiffre affiché.<br/><br/>Une incertitude ne corrige pas un <strong>décalage systématique</strong>. Une sonde collée à un radiateur donnera des valeurs peu dispersées, mais toutes trop élevées. Répéter la mesure n\'y change rien.<br/><br/>Pour comparer deux valeurs, on rapporte leur écart à leurs incertitudes : c\'est l\'<strong>écart normalisé</strong>.',
    diagram: {
      title: 'Deux valeurs compatibles, deux valeurs incompatibles',
      svg: `
        <svg viewBox="0 0 360 258" role="img" aria-labelledby="mi-t mi-d">
          <title id="mi-t">Comparaison de mesures de température avec leurs incertitudes</title>
          <desc id="mi-d">En haut, deux mesures proches, 20,3 et 20,5 °C, dont les barres se recouvrent largement. En bas, deux mesures éloignées, 20,3 et 20,9 °C, dont les barres ne se recouvrent pas.</desc>
          <path class="axe" d="M30 206H350M342 202L351 206L342 210M40 201V211M180 201V211M320 201V211"/>
          <path class="froid" d="M85 48H163M85 42V54M163 42V54"/>
          <path class="chaud" d="M124 74H236M124 68V80M236 68V80"/>
          <path class="froid" d="M85 142H163M85 136V148M163 136V148"/>
          <path class="chaud" d="M236 168H348M236 162V174M348 162V174"/>
          <circle class="point" cx="124" cy="48" r="4"/>
          <circle class="point" cx="180" cy="74" r="4"/>
          <circle class="point" cx="124" cy="142" r="4"/>
          <circle class="point" cx="292" cy="168" r="4"/>
          <text class="accent" x="30" y="24" font-size="14">Compatibles</text>
          <text class="texte-doux" x="350" y="24" font-size="13" text-anchor="end">écart normalisé 1,6</text>
          <text class="accent" x="30" y="118" font-size="14">Incompatibles</text>
          <text class="texte-doux" x="350" y="118" font-size="13" text-anchor="end">écart normalisé 4,9</text>
          <text class="texte" x="40" y="228" font-size="13" text-anchor="middle">20,0</text>
          <text class="texte" x="180" y="228" font-size="13" text-anchor="middle">20,5</text>
          <text class="texte" x="320" y="228" font-size="13" text-anchor="middle">21,0</text>
          <text class="texte-doux" x="350" y="250" font-size="13" text-anchor="end">Température (°C)</text>
        </svg>`,
      caption: 'Chaque barre s\'étend de deux incertitudes-types de part et d\'autre de la valeur mesurée (0,07 °C pour la première sonde, 0,10 °C pour la seconde).'
    },
    definitions: [
      { term: 'Mesurande', def: 'Grandeur que l\'on veut mesurer, par exemple la température de départ d\'un réseau.' },
      { term: 'Écart-type $s$', def: 'Dispersion d\'une série de mesures autour de leur moyenne. La calculatrice le donne sous le nom $s_x$ ou $\\sigma_{n-1}$.' },
      { term: 'Incertitude-type $u(x)$', def: 'Estimation de la dispersion des valeurs que l\'on peut attribuer à la grandeur $x$. Elle a la même unité que $x$.' },
      { term: 'Incertitude relative', def: 'Rapport $\\dfrac{u(x)}{x}$, sans unité, souvent donné en pourcentage. Il permet de comparer la précision de grandeurs différentes.' },
      { term: 'Décalage systématique', def: 'Écart qui se produit toujours dans le même sens : sonde mal placée, appareil mal étalonné. On l\'élimine en changeant le protocole ou en étalonnant l\'appareil.' },
      { term: 'Écart normalisé $z$', def: 'Écart entre deux valeurs, rapporté à leur incertitude-type commune. S\'il est inférieur à 2, on considère d\'habitude que les deux valeurs sont compatibles.' },
      { term: 'Chiffres significatifs', def: 'Chiffres d\'un nombre qui portent une information. 0,052 en a deux ; 5,20 en a trois.' }
    ],
    formulas: [
      { tex: 'u(\\bar{x}) = \\dfrac{s}{\\sqrt{n}}', legende: 'Type A, sur la moyenne de mesures répétées<br/>$\\bar{x}$ : moyenne des mesures<br/>$s$ : écart-type de la série<br/>$n$ : nombre de mesures' },
      { tex: 'u(x) = \\dfrac{a}{\\sqrt{3}}', legende: 'Type B, à partir d\'une tolérance « ± a » donnée par la notice<br/>$a$ : demi-largeur de l\'intervalle<br/>Pour un affichage numérique, $a$ est la moitié du dernier chiffre affiché.' },
      { tex: 'u(y) = \\sqrt{u(x_1)^2 + u(x_2)^2}', legende: 'Incertitude d\'une somme ou d\'une différence : $y = x_1 + x_2$ ou $y = x_1 - x_2$' },
      { tex: '\\dfrac{u(y)}{y} = \\sqrt{\\left(\\dfrac{u(x_1)}{x_1}\\right)^2 + \\left(\\dfrac{u(x_2)}{x_2}\\right)^2}', legende: 'Incertitude relative d\'un produit ou d\'un quotient : $y = x_1 \\times x_2$ ou $y = \\dfrac{x_1}{x_2}$' },
      { tex: 'z = \\dfrac{|x_1 - x_2|}{\\sqrt{u(x_1)^2 + u(x_2)^2}}', legende: 'Écart normalisé entre deux valeurs<br/>$x_1$, $x_2$ : valeurs à comparer<br/>$u(x_1)$, $u(x_2)$ : leurs incertitudes-types<br/>Pour une valeur de référence exacte, son incertitude-type est nulle.' }
    ],
    method: {
      title: 'Mesurer, écrire le résultat et le comparer',
      steps: [
        'Repérer les sources de variabilité et corriger les décalages connus.',
        'Évaluer l\'incertitude-type : statistique si la mesure est répétée, notice de l\'appareil sinon.',
        'Pour une grandeur calculée, composer les incertitudes avec la formule fournie.',
        'Arrondir l\'incertitude à un ou deux chiffres significatifs, puis la valeur au même rang décimal.',
        'Calculer l\'écart normalisé avec la valeur de comparaison et le situer par rapport à 2.'
      ]
    },
    example: {
      statement: 'Un technicien mesure cinq fois la température d\'un bureau avec un thermomètre de contrôle : 20,1 ; 20,4 ; 20,2 ; 20,5 et 20,3 °C. La sonde de gestion technique indique 20,6 °C, avec une incertitude-type de 0,12 °C.<br/><br/>La sonde est-elle compatible avec le thermomètre de contrôle ?',
      steps: [
        'Moyenne :$$\\bar{x} = \\dfrac{20{,}1 + 20{,}4 + 20{,}2 + 20{,}5 + 20{,}3}{5}$$$$\\bar{x} = 20{,}3\\ \\text{°C}$$',
        'La calculatrice donne l\'écart-type $s = 0{,}158\\ \\text{°C}$. Incertitude-type de la moyenne :$$u(\\bar{x}) = \\dfrac{0{,}158}{\\sqrt{5}} = 0{,}07\\ \\text{°C}$$',
        'Écart normalisé :$$\\begin{aligned} z &= \\dfrac{|20{,}6 - 20{,}3|}{\\sqrt{0{,}12^2 + 0{,}07^2}} \\\\[8pt] z &= \\dfrac{0{,}3}{0{,}139} = 2{,}2 \\end{aligned}$$'
      ],
      answer: 'L\'écart normalisé dépasse 2 : les deux valeurs ne sont pas compatibles. Il faut vérifier l\'emplacement et l\'étalonnage de la sonde.'
    },
    piege: '<strong>Juger un écart sans regarder les incertitudes.</strong> Un écart de 0,3 °C est banal avec deux sondes à 0,3 °C près, mais anormal avec deux sondes à 0,05 °C près.<br/><br/>Autre habitude à perdre : écrire tous les chiffres de la calculatrice. Un débit de 1,234 567 m³/h avec une incertitude-type de 0,02 m³/h s\'écrit 1,23 m³/h.',
    recap: [
      'Une valeur mesurée se donne avec son unité et son incertitude-type.',
      'Répéter les mesures réduit l\'incertitude de la moyenne, comme la racine carrée du nombre de mesures.',
      'Répéter les mesures ne corrige pas un décalage systématique.',
      'On arrondit d\'abord l\'incertitude, puis la valeur au même rang décimal.',
      'Deux valeurs sont considérées comme compatibles si leur écart normalisé est inférieur à 2.'
    ]
  },

  quiz: [
    {
      q: 'Une sonde d\'ambiance est posée au-dessus d\'un radiateur. On répète la mesure 20 fois. Qu\'obtient-on ?',
      options: [
        'Une moyenne juste, car le nombre de mesures est grand',
        'Des valeurs peu dispersées, mais toutes trop élevées',
        'Des valeurs très dispersées autour de la température réelle',
        'Une incertitude nulle, car la sonde ne bouge pas'
      ],
      answer: 1,
      correction: 'Le mauvais emplacement crée un décalage systématique, dans le même sens à chaque mesure. La moyenne garde ce décalage, même avec beaucoup de mesures.'
    },
    {
      q: 'Neuf mesures d\'un débit ont un écart-type de 0,30 m³/h. Quelle est l\'incertitude-type de leur moyenne ?',
      options: ['0,10 m³/h', '0,033 m³/h', '0,30 m³/h', '0,90 m³/h'],
      answer: 0,
      correction: 'On divise par la racine carrée du nombre de mesures :$$u = \\dfrac{0{,}30}{\\sqrt{9}} = 0{,}10\\ \\text{m}^3\\text{/h}$$Diviser par 9 donne 0,033, une valeur trop optimiste.'
    },
    {
      q: 'La notice d\'une sonde indique une tolérance de ± 0,5 °C. Quelle est l\'incertitude-type de type B ?',
      options: ['0,50 °C', '0,87 °C', '0,29 °C', '0,17 °C'],
      answer: 2,
      correction: 'On divise la tolérance par $\\sqrt{3}$ :$$u = \\dfrac{0{,}5}{\\sqrt{3}} = 0{,}29\\ \\text{°C}$$0,87 vient d\'une multiplication par $\\sqrt{3}$, et 0,17 d\'une division par 3.'
    },
    {
      q: 'La calculatrice affiche $p = 2{,}3478\\ \\text{bar}$ et $u(p) = 0{,}0312\\ \\text{bar}$. Quelle écriture convient ?',
      options: [
        '2,3478 bar, avec une incertitude-type de 0,03 bar',
        '2,3 bar, avec une incertitude-type de 0,0312 bar',
        '2 bar, avec une incertitude-type de 0,03 bar',
        '2,35 bar, avec une incertitude-type de 0,03 bar'
      ],
      answer: 3,
      correction: 'L\'incertitude arrondie, 0,03, s\'arrête au centième. La valeur s\'arrondit donc aussi au centième : 2,35 bar. Garder plus de décimales laisse croire à une précision qui n\'existe pas.'
    },
    {
      q: 'Deux débitmètres donnent 5,20 et 5,35 m³/h, avec une incertitude-type de 0,06 m³/h chacun. L\'écart normalisé vaut 1,8. Que conclure ?',
      options: [
        'Les deux valeurs sont compatibles',
        'Le second débitmètre est déréglé',
        'Les deux débitmètres sont exacts',
        'Le débit réel vaut 5,35 m³/h'
      ],
      answer: 0,
      correction: 'Un écart normalisé inférieur à 2 peut s\'expliquer par la dispersion normale des mesures. Cela ne prouve pas que les appareils sont exacts : ils pourraient avoir le même décalage.'
    },
    {
      q: 'Un technicien passe de 4 à 16 mesures, avec le même écart-type. Que devient l\'incertitude-type de la moyenne ?',
      options: [
        'Elle est divisée par 4',
        'Elle ne change pas',
        'Elle est divisée par 2',
        'Elle est divisée par 12'
      ],
      answer: 2,
      correction: 'Elle varie comme $\\dfrac{1}{\\sqrt{n}}$. Le nombre de mesures est multiplié par 4, donc l\'incertitude est divisée par $\\sqrt{4} = 2$. Gagner beaucoup en précision demande vite trop de mesures.'
    },
    {
      q: 'Combien de chiffres significatifs contient la valeur 0,0450 m ?',
      options: ['2', '5', '4', '3'],
      answer: 3,
      correction: 'Les zéros placés à gauche ne comptent pas : ils indiquent seulement le rang. Le zéro final compte, car il montre que ce rang a été mesuré. Il reste 4, 5 et 0.'
    },
    {
      q: 'L\'écart de température entre le départ et le retour vaut 5 °C. Chaque sonde a une incertitude-type de 0,3 °C. Quelle est celle de l\'écart ?',
      options: ['0 °C', '0,42 °C', '0,30 °C', '0,60 °C'],
      answer: 1,
      correction: 'Pour une différence, on compose les incertitudes :$$u = \\sqrt{0{,}3^2 + 0{,}3^2} = 0{,}42\\ \\text{°C}$$Les incertitudes ne se compensent pas, et les ajouter donne 0,60, une valeur trop grande.'
    },
    {
      q: 'Laquelle de ces mesures est la plus précise, en valeur relative ?',
      options: [
        'Un débit de 10 m³/h, à 0,2 m³/h près',
        'Une longueur de 2 m, à 0,02 m près',
        'Une pression de 4 bar, à 0,02 bar près',
        'Une puissance de 50 kW, à 1 kW près'
      ],
      answer: 2,
      correction: 'On compare les rapports : 2 % pour le débit, 1 % pour la longueur, 0,5 % pour la pression et 2 % pour la puissance. Comparer directement 0,02 et 1 n\'a pas de sens, car les unités sont différentes.'
    },
    {
      q: 'L\'histogramme de 50 mesures est étroit et centré sur 19,2 °C. La température de référence est de 20,0 °C. Quel diagnostic poser ?',
      options: [
        'L\'appareil est fidèle, mais il est décalé',
        'L\'appareil est juste, mais il est peu fidèle',
        'Le nombre de mesures est trop faible pour conclure',
        'L\'écart vient seulement du hasard des mesures'
      ],
      answer: 0,
      correction: 'Un histogramme étroit montre une faible dispersion : l\'appareil est fidèle. Son centre est loin de la référence : il y a un décalage systématique, à corriger par un étalonnage.'
    }
  ],

  exercices: [
    {
      titre: 'Incertitude d\'un manomètre',
      source: null,
      generate() {
        const cas = pick([
          { t: 'un manomètre à aiguille, sur le vase d\'expansion d\'une chaufferie', r: [4, 6], c: [1.6, 2.5] },
          { t: 'un manomètre de contrôle, sur une arrivée d\'eau froide', r: [10, 16], c: [1, 1.6] },
          { t: 'un capteur de pression, côté haute pression d\'un groupe froid', r: [30, 40], c: [0.5, 1] }
        ]);
        const r = pick(cas.r), c = pick(cas.c), l = parseFloat((r * randFloat(0.35, 0.7, 2)).toFixed(1));
        const a = parseFloat((c * r * 10).toFixed(1));
        const u = parseFloat((a / Math.sqrt(3)).toFixed(0));
        return {
          statement: `Avant de signer un procès-verbal de mise en service, Yanis relève ${nb(l, 1)} bar sur ${cas.t}. L'appareil est gradué de 0 à ${r} bar.<br/><br/>Sa fiche technique donne une tolérance de ± ${nb(c, 1)} % de l'étendue de mesure, quelle que soit la valeur lue. Yanis n'a fait qu'une lecture : il utilise une évaluation de type B.<br/><br/><strong>Quelle est l'incertitude-type sur la pression, en mbar, arrondie à l'unité ?</strong>`,
          answer: u, tolerance: Math.max(0.6, 0.012 * u), unit: 'mbar',
          pieges: [a, c * l * 10 / Math.sqrt(3), a / 3],
          hint: 'La tolérance porte sur l\'étendue de mesure, pas sur la valeur lue. Convertis-la en mbar, puis passe à l\'incertitude-type.',
          solution: [
            `Tolérance de l'appareil :$$a = \\dfrac{${fr(c, 1)}}{100} \\times ${r} = ${fr(a / 1000, 4)}\\ \\text{bar} = ${fr(a, 1)}\\ \\text{mbar}$$`,
            `Incertitude-type :$$u(p) = \\dfrac{a}{\\sqrt{3}} = \\dfrac{${fr(a, 1)}}{\\sqrt{3}} = ${u}\\ \\text{mbar}$$`,
            `La valeur lue, ${nb(l, 1)} bar, ne sert pas ici. L'incertitude est la même en bas et en haut de l'échelle.`
          ]
        };
      }
    },
    {
      titre: 'Incertitude d\'une moyenne',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la vitesse de l\'air dans une bouche de soufflage', un: 'm/s', x: [2, 4], s: [0.12, 0.3], q: 'de la vitesse moyenne' },
          { t: 'la température de l\'eau à un point de puisage', un: '°C', x: [50, 56], s: [0.3, 0.8], q: 'de la température moyenne' },
          { t: 'le débit d\'un réseau d\'eau glacée avec un débitmètre à ultrasons', un: 'm³/h', x: [12, 25], s: [0.15, 0.45], q: 'du débit moyen' }
        ]);
        const n = rand(5, 12), s = randFloat(...cas.s, 2), x = randFloat(...cas.x, 1);
        const u = parseFloat((s / Math.sqrt(n)).toFixed(3));
        return {
          statement: `Pour un rapport de réglage, une technicienne mesure ${n} fois ${cas.t}, dans les mêmes conditions. Sa calculatrice donne une moyenne de ${nb(x, 1)} ${cas.un} et un écart-type de ${nb(s, 2)} ${cas.un}.<br/><br/>Elle veut indiquer dans le rapport la confiance que l'on peut accorder à cette moyenne.<br/><br/><strong>Quelle est l'incertitude-type ${cas.q}, en ${cas.un}, arrondie au millième ?</strong>`,
          answer: u, tolerance: Math.max(0.001, 0.015 * u), unit: cas.un,
          pieges: [s, s / n, s * Math.sqrt(n)],
          hint: 'L\'écart-type décrit la dispersion d\'une mesure isolée. La moyenne de plusieurs mesures est plus précise : utilise la racine carrée du nombre de mesures.',
          solution: [
            `Évaluation de type A :$$u(\\bar{x}) = \\dfrac{s}{\\sqrt{n}}$$`,
            `Application numérique :$$u(\\bar{x}) = \\dfrac{${fr(s, 2)}}{\\sqrt{${n}}} = ${fr(u, 3)}\\ \\text{${cas.un.split('³')[0]}}${cas.un.includes('³') ? '^3' : ''}\\text{${cas.un.split('³')[1] || ''}}$$`
          ]
        };
      }
    },
    {
      titre: 'Deux appareils sont-ils d\'accord ?',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la température de départ d\'un réseau de chauffage', a: 'la sonde de la régulation', b: 'un thermomètre étalonné', un: '°C', x: [55, 70], d: [0.3, 1.8], ua: [0.3, 0.5], ub: [0.1, 0.2], k: 1 },
          { t: 'le débit d\'air neuf d\'une école', a: 'la sonde de la CTA', b: 'un anémomètre de contrôle', un: 'm³/h', x: [1800, 3200], d: [60, 260], ua: [50, 80], ub: [30, 45], k: 0 },
          { t: 'l\'humidité relative d\'une réserve de musée', a: 'le capteur mural', b: 'un hygromètre étalonné', un: '%', x: [45, 55], d: [1.2, 6], ua: [1.2, 1.8], ub: [0.5, 0.9], k: 1 }
        ]);
        let xb, xa, ua, ub, d, uc, z;
        const pg = () => [d / (ua + ub), d / ua, d / (uc * uc), d];
        do {
          xb = randFloat(...cas.x, cas.k); xa = parseFloat((xb + randFloat(...cas.d, cas.k)).toFixed(cas.k));
          ua = randFloat(...cas.ua, cas.k); ub = randFloat(...cas.ub, cas.k);
          d = parseFloat((xa - xb).toFixed(cas.k)); uc = Math.sqrt(ua * ua + ub * ub);
          z = parseFloat((d / uc).toFixed(1));
        } while (parseFloat((d / parseFloat(uc.toFixed(cas.k + 2))).toFixed(1)) !== z || Math.abs(d / uc - 2) < 0.2 || z < 0.6 || pg().slice(0, 3).filter(p => Math.abs(p - z) > 0.07).length < 1);
        const pieges = pg().filter(p => Math.abs(p - z) > 0.07);
        return {
          statement: `Lors d'une visite d'entretien, on contrôle ${cas.t}. D'un côté, ${cas.a} indique ${nb(xa, cas.k)} ${cas.un}, avec une incertitude-type de ${nb(ua, cas.k)} ${cas.un}. De l'autre, ${cas.b} indique ${nb(xb, cas.k)} ${cas.un}, avec une incertitude-type de ${nb(ub, cas.k)} ${cas.un}.<br/><br/>Le technicien ne veut remplacer le premier appareil que si l'écart est significatif, c'est-à-dire si l'écart normalisé dépasse 2.<br/><br/><strong>Quel est l'écart normalisé, arrondi au dixième ?</strong>`,
          answer: z, tolerance: 0.06, unit: '',
          pieges,
          hint: 'Divise l\'écart entre les deux valeurs par l\'incertitude composée. Les incertitudes se composent avec leurs carrés.',
          solution: [
            `Écart entre les deux valeurs :$$${fr(xa, cas.k)} - ${fr(xb, cas.k)} = ${fr(d, cas.k)}$$`,
            `Incertitude composée :$$\\sqrt{${fr(ua, cas.k)}^2 + ${fr(ub, cas.k)}^2} = ${fr(uc, cas.k + 2)}$$`,
            `Écart normalisé :$$z = \\dfrac{${fr(d, cas.k)}}{${fr(uc, cas.k + 2)}} = ${fr(z, 1)}$$`,
            z < 2 ? 'Il est inférieur à 2 : les deux mesures sont compatibles, l\'appareil peut rester en place.' : 'Il est supérieur à 2 : l\'écart est significatif. Il faut vérifier l\'appareil avant de le remplacer.'
          ]
        };
      }
    },
    {
      titre: 'Une eau vraiment douce ?',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2022',
      enonce: 'Un laboratoire dose un échantillon de 100 mL de l\'eau d\'un réseau avec une solution d\'EDTA à 0,0100 mol/L. Le changement de couleur se produit pour 14,0 mL versés. Le cahier des charges demande un titre hydrotimétrique inférieur à 15 °f. On rappelle que 1 °f correspond à $1{,}0 \\times 10^{-4}\\ \\text{mol/L}$ d\'ions calcium et magnésium.<br/><br/>Le laboratoire donne les incertitudes-types : 1 % sur la concentration d\'EDTA, 0,1 mL sur le volume versé et 0,2 mL sur le volume de l\'échantillon.<br/><br/><strong>1. Calcule la concentration en ions calcium et magnésium, puis le titre hydrotimétrique.<br/>2. Calcule son incertitude-type.<br/>3. Peut-on affirmer que l\'eau respecte le cahier des charges ?<br/>4. Quelle est la principale source d\'incertitude ?</strong>',
      correction: [
        '<strong>1.</strong> Concentration :$$C = \\dfrac{0{,}0100 \\times 14{,}0}{100} = 1{,}40 \\times 10^{-3}\\ \\text{mol/L}$$Titre hydrotimétrique :$$TH = \\dfrac{1{,}40 \\times 10^{-3}}{1{,}0 \\times 10^{-4}} = 14{,}0\\ \\text{°f}$$',
        '<strong>2.</strong> Incertitudes relatives : 1 % pour la concentration, $\\dfrac{0{,}1}{14{,}0} = 0{,}71\\ \\%$ pour le volume versé et $\\dfrac{0{,}2}{100} = 0{,}2\\ \\%$ pour l\'échantillon.$$\\dfrac{u(TH)}{TH} = \\sqrt{1^2 + 0{,}71^2 + 0{,}2^2} = 1{,}24\\ \\%$$$$u(TH) = 0{,}0124 \\times 14{,}0 = 0{,}17\\ \\text{°f}$$',
        '<strong>3.</strong> La limite de 15 °f est une valeur exacte, sans incertitude :$$z = \\dfrac{15 - 14{,}0}{0{,}17} = 5{,}9$$L\'écart est bien supérieur à 2 incertitudes-types. On peut affirmer que l\'eau est sous la limite.',
        '<strong>4.</strong> La concentration de l\'EDTA pèse le plus dans le calcul. Mesurer plus finement le volume de l\'échantillon n\'apporterait presque rien.'
      ]
    },
    {
      titre: 'Un COP calculé et un COP annoncé',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2023',
      enonce: 'Sur le diagramme enthalpique d\'une thermofrigopompe, un étudiant lit une chaleur massique cédée au condenseur de 185 kJ/kg et un travail massique de compression de 30 kJ/kg. La fiche technique annonce un COP de 5,46.<br/><br/>Compte tenu de l\'épaisseur des traits, il estime les incertitudes-types de lecture à 5 kJ/kg pour la chaleur et à 2 kJ/kg pour le travail. La valeur de la fiche est prise comme référence, sans incertitude.<br/><br/><strong>1. Calcule le COP à partir du diagramme.<br/>2. Calcule son incertitude-type.<br/>3. Les deux COP sont-ils compatibles ?<br/>4. Un camarade affirme que l\'écart prouve les pertes de la machine réelle. Que lui réponds-tu ?</strong>',
      correction: [
        '<strong>1.</strong> COP du diagramme :$$COP = \\dfrac{185}{30} = 6{,}17$$',
        '<strong>2.</strong> Le COP est un quotient. On compose les incertitudes relatives :$$\\begin{aligned} \\dfrac{u(COP)}{COP} &= \\sqrt{\\left(\\dfrac{5}{185}\\right)^2 + \\left(\\dfrac{2}{30}\\right)^2} \\\\[8pt] \\dfrac{u(COP)}{COP} &= 0{,}072 \\end{aligned}$$$$u(COP) = 0{,}072 \\times 6{,}17 = 0{,}44$$',
        '<strong>3.</strong> Écart normalisé :$$z = \\dfrac{|6{,}17 - 5{,}46|}{0{,}44} = 1{,}6$$Il est inférieur à 2 : les deux valeurs sont compatibles.',
        '<strong>4.</strong> Il est normal qu\'une machine réelle ait un COP plus faible que le cycle théorique. Mais cette lecture ne suffit pas à le prouver : l\'écart peut venir de la seule lecture du diagramme. Il faudrait des enthalpies plus précises, tirées de tables ou d\'un logiciel.'
      ]
    },
    {
      titre: 'Présenter des résultats de mesure',
      type: 'libre',
      source: null,
      enonce: 'Un stagiaire remet un rapport de mise au point. Il a recopié tous les chiffres de son tableur :<br/><br/><table><tr><th>Grandeur</th><th>Valeur</th><th>Incertitude-type</th></tr><tr><td>Température</td><td>20,3472 °C</td><td>0,0832 °C</td></tr><tr><td>Débit</td><td>1 234,61 L/h</td><td>17,34 L/h</td></tr><tr><td>Pression</td><td>1,84631 bar</td><td>0,02741 bar</td></tr></table><br/>L\'entreprise demande des incertitudes à deux chiffres significatifs.<br/><br/><strong>1. Réécris les trois résultats.<br/>2. Compare la précision relative du débit et celle de la pression. Pourquoi ne pas faire ce calcul pour la température en °C ?<br/>3. Le stagiaire n\'a fait qu\'une mesure de chaque grandeur. Quelle information a-t-il pu utiliser pour les incertitudes ?</strong>',
      correction: [
        '<strong>1.</strong> On arrondit l\'incertitude, puis la valeur au même rang.<br/><br/>Température : 20,347 °C, avec $u = 0{,}083\\ \\text{°C}$.<br/>Débit : 1 235 L/h, avec $u = 17\\ \\text{L/h}$.<br/>Pression : 1,846 bar, avec $u = 0{,}027\\ \\text{bar}$.',
        '<strong>2.</strong> Débit :$$\\dfrac{17}{1235} = 1{,}4\\ \\%$$Pression :$$\\dfrac{0{,}027}{1{,}846} = 1{,}5\\ \\%$$Les deux précisions sont presque les mêmes, un peu meilleure pour le débit.<br/><br/>Le zéro de l\'échelle Celsius est choisi par convention. Un pourcentage calculé sur une température en °C n\'a donc pas de sens physique : la même incertitude donnerait un autre pourcentage en kelvins.',
        '<strong>3.</strong> Il a fait une évaluation de type B, à partir des notices : tolérance de l\'appareil, classe ou dernier chiffre affiché.'
      ]
    }
  ],

  probleme: {
    context: 'Une sous-station de chauffage est mise en service. On veut vérifier le compteur d\'énergie, qui affiche une puissance de 14,9 kW, avec une incertitude-type de 0,3 kW.<br/><br/>Le technicien mesure un débit de 1,20 m³/h, avec une incertitude-type de 0,02 m³/h. Deux sondes indiquent 60,2 °C au départ et 50,1 °C au retour, avec une tolérance de ± 0,3 °C pour chacune. La puissance se calcule par $P = 1{,}16 \\times q_v \\times \\Delta\\theta$, en kW, avec $q_v$ en m³/h. Le coefficient 1,16 est considéré comme exact.',
    tasks: [
      'Calculer la puissance à partir des mesures.',
      'Calculer l\'incertitude-type de chaque sonde, puis celle de l\'écart de température.',
      'Calculer l\'incertitude-type de la puissance et présenter le résultat.',
      'Comparer cette puissance à celle du compteur avec l\'écart normalisé.',
      'Le technicien recommence avec des sondes appariées et trouve les mêmes valeurs. L\'incertitude-type de l\'écart de température n\'est plus que de 0,05 °C. La conclusion change-t-elle ?'
    ],
    solutions: [
      'Écart de température : $60{,}2 - 50{,}1 = 10{,}1\\ \\text{°C}$.$$P = 1{,}16 \\times 1{,}20 \\times 10{,}1 = 14{,}06\\ \\text{kW}$$',
      'Pour chaque sonde :$$u(\\theta) = \\dfrac{0{,}3}{\\sqrt{3}} = 0{,}173\\ \\text{°C}$$Pour l\'écart :$$u(\\Delta\\theta) = \\sqrt{0{,}173^2 + 0{,}173^2} = 0{,}245\\ \\text{°C}$$',
      'La puissance est un produit. On compose les incertitudes relatives :$$\\begin{aligned} \\dfrac{u(P)}{P} &= \\sqrt{\\left(\\dfrac{0{,}02}{1{,}20}\\right)^2 + \\left(\\dfrac{0{,}245}{10{,}1}\\right)^2} \\\\[8pt] \\dfrac{u(P)}{P} &= 0{,}029 \\end{aligned}$$$$u(P) = 0{,}029 \\times 14{,}06 = 0{,}41\\ \\text{kW}$$La puissance mesurée vaut 14,1 kW, avec une incertitude-type de 0,4 kW.',
      'Écart normalisé :$$z = \\dfrac{|14{,}9 - 14{,}06|}{\\sqrt{0{,}3^2 + 0{,}41^2}} = \\dfrac{0{,}84}{0{,}508} = 1{,}65$$Il est inférieur à 2 : la mesure ne permet pas de mettre le compteur en cause.',
      'Nouvelle incertitude :$$\\dfrac{u(P)}{P} = \\sqrt{\\left(\\dfrac{0{,}02}{1{,}20}\\right)^2 + \\left(\\dfrac{0{,}05}{10{,}1}\\right)^2} = 0{,}0174$$$$u(P) = 0{,}0174 \\times 14{,}06 = 0{,}24\\ \\text{kW}$$$$z = \\dfrac{0{,}84}{\\sqrt{0{,}3^2 + 0{,}24^2}} = 2{,}2$$L\'écart devient significatif. Avec des sondes plus précises, on détecte un désaccord que la première mesure ne pouvait pas montrer.'
    ],
    finalAnswer: 'La première mesure, 14,1 kW à 0,4 kW près, est compatible avec le compteur. La seconde, plus précise, ne l\'est plus : il faut contrôler le compteur et la position de ses sondes.'
  }
});
