/* =========================================================
   Spark Learning – data/bts/bts-derivation-appliquee.js
   Mathématiques : dérivation appliquée au génie climatique
   ========================================================= */

window.MODULES.push({
  id: 'bts-derivation-appliquee',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Dérivation appliquée',
  subtitle: 'Variations, optimisation et vitesse d\'évolution',
  keywords: ['Dérivée', 'Tableau de variations', 'Optimisation', 'Extremum', 'COP', 'Épaisseur d\'isolant'],

  cours: {
    intro: 'Un bureau d\'études hésite sur l\'épaisseur d\'isolant d\'un mur. Trop mince, le mur laisse passer beaucoup de chaleur. Trop épais, l\'isolant a demandé beaucoup d\'énergie à fabriquer.<br/><br/>Entre les deux, une épaisseur donne le total le plus faible. La dérivée permet de la trouver par le calcul, sans essayer toutes les valeurs.',
    principe: 'La dérivée $f\'(x)$ mesure la <strong>vitesse de variation</strong> de $f$ : de combien $f$ change quand $x$ augmente un peu. Sur la courbe, c\'est la pente de la tangente.<br/><br/><strong>Le signe de la dérivée donne le sens de variation.</strong> Si $f\'(x) > 0$, la fonction augmente. Si $f\'(x) < 0$, elle diminue.<br/><br/><strong>Un extremum se trouve là où la dérivée s\'annule en changeant de signe.</strong> De négative à positive : c\'est un minimum. De positive à négative : c\'est un maximum. La tangente y est horizontale.<br/><br/>Une grandeur technique n\'existe que sur un intervalle : une épaisseur est positive, un débit est limité par la pompe. Il faut donc toujours vérifier que la valeur trouvée est dans cet intervalle, et regarder aussi ses bornes.',
    diagram: {
      title: 'Une épaisseur optimale d\'isolant',
      svg: `
        <svg viewBox="0 0 360 270" role="img" aria-labelledby="der-t der-d">
          <title id="der-t">Énergie totale en fonction de l'épaisseur d'isolant</title>
          <desc id="der-d">En abscisse l'épaisseur d'isolant de 0 à 50 cm, en ordonnée l'énergie par mètre carré de mur. L'énergie de fabrication monte en ligne droite, les pertes diminuent. Leur somme passe par un minimum de 420 kWh à 30 cm, où la tangente est horizontale.</desc>
          <path class="axe" d="M44 24V220H350"/>
          <path class="froid" d="M44.0 220.0L344.0 132.5"/>
          <path class="chaud" d="M95.6 36.9L101.8 56.5L108.0 72.4L114.2 85.4L120.4 96.4L126.6 105.7L132.9 113.7L139.1 120.6L145.3 126.7L151.5 132.1L157.7 136.9L163.9 141.2L170.1 145.1L176.3 148.6L182.5 151.8L188.8 154.7L195.0 157.4L201.2 159.9L207.4 162.2L213.6 164.3L219.8 166.2L226.0 168.1L232.2 169.8L238.4 171.4L244.6 172.9L250.9 174.3L257.1 175.6L263.3 176.9L269.5 178.1L275.7 179.2L281.9 180.3L288.1 181.3L294.3 182.2L300.5 183.2L306.7 184.0L313.0 184.9L319.2 185.7L325.4 186.4L331.6 187.1L337.8 187.8L344.0 188.5"/>
          <path class="trait" d="M101.0 37.6L107.1 51.8L113.2 63.2L119.2 72.4L125.3 80.1L131.4 86.4L137.4 91.6L143.5 96.0L149.6 99.7L155.7 102.8L161.8 105.4L167.8 107.6L173.9 109.4L180.0 110.8L186.1 112.0L192.1 113.0L198.2 113.7L204.3 114.3L210.4 114.7L216.4 114.9L222.5 115.0L228.6 115.0L234.6 114.8L240.7 114.6L246.8 114.3L252.9 113.8L259.0 113.3L265.0 112.8L271.1 112.2L277.2 111.5L283.3 110.7L289.3 109.9L295.4 109.1L301.5 108.2L307.5 107.3L313.6 106.3L319.7 105.3L325.8 104.3L331.9 103.2L337.9 102.1L344.0 101.0"/>
          <path class="pointille" d="M224 115V220M44 115H290"/>
          <circle class="point" cx="224" cy="115" r="5"/>
          <text class="texte" x="224" y="84" font-size="13" text-anchor="middle">Minimum : 420 kWh/m²</text>
          <text class="accent" x="118" y="52" font-size="13">Total f(x)</text>
          <text class="texte" x="52" y="192" font-size="13">Fabrication</text>
          <text class="texte" x="282" y="206" font-size="13">Pertes</text>
          <text class="texte-doux" x="38" y="120" font-size="13" text-anchor="end">420</text>
          <text class="texte-doux" x="38" y="224" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="224" y="238" font-size="13" text-anchor="middle">30</text>
          <text class="texte-doux" x="344" y="238" font-size="13" text-anchor="middle">50</text>
          <text class="texte-doux" x="50" y="16" font-size="13">Énergie (kWh/m²)</text>
          <text class="texte-doux" x="350" y="260" font-size="13" text-anchor="end">Épaisseur x (cm)</text>
        </svg>`,
      caption: 'Le total diminue, passe par un minimum à 30 cm, puis augmente. La tangente au minimum est horizontale.'
    },
    definitions: [
      { term: 'Nombre dérivé $f\'(a)$', def: 'Pente de la tangente à la courbe au point d\'abscisse $a$. Son unité est celle de $f$ divisée par celle de $x$ : pour une température en fonction du temps, des °C par heure.' },
      { term: 'Extremum', def: 'Valeur la plus grande (maximum) ou la plus petite (minimum) de $f$ autour d\'un point. À l\'intérieur de l\'intervalle, la dérivée s\'y annule en changeant de signe.' },
      { term: 'Tableau de variations', def: 'Tableau qui donne le signe de $f\'(x)$, le sens de variation de $f$ et les valeurs aux points importants, bornes comprises.' },
      { term: 'Effet d\'une unité de plus', def: 'Pour une petite variation, $f(x + 1) - f(x) \\approx f\'(x)$. La dérivée donne donc à peu près le gain apporté par un centimètre ou un degré de plus.' },
      { term: 'Dérivée seconde $f\'\'$', def: 'Dérivée de $f\'$. Si $f\'(a) = 0$ et $f\'\'(a) > 0$, $f$ a un minimum en $a$. Si $f\'\'(a) < 0$, c\'est un maximum.' }
    ],
    formulas: [
      { tex: '(x^n)\' = n\\,x^{n-1} \\qquad \\left(\\dfrac{1}{x}\\right)\' = -\\dfrac{1}{x^2}', legende: '$n$ : exposant entier<br/>Pour $\\dfrac{1}{x}$, il faut $x \\neq 0$' },
      { tex: '\\left(e^{ax}\\right)\' = a\\,e^{ax} \\qquad (\\ln x)\' = \\dfrac{1}{x}', legende: '$a$ : nombre réel constant<br/>Pour $\\ln x$, il faut $x > 0$' },
      { tex: '(uv)\' = u\'v + uv\' \\qquad \\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}', legende: '$u$ et $v$ : fonctions de $x$, avec $v(x) \\neq 0$ pour le quotient' },
      { tex: 'f(a + h) \\approx f(a) + f\'(a) \\times h', legende: '$h$ : petite variation autour de $a$<br/>La courbe est remplacée par sa tangente' }
    ],
    method: {
      title: 'Trouver la valeur optimale d\'une grandeur',
      steps: [
        'Écrire la fonction à étudier et l\'intervalle des valeurs possibles.',
        'Calculer la dérivée.',
        'Résoudre $f\'(x) = 0$ et garder les solutions qui sont dans l\'intervalle.',
        'Étudier le signe de $f\'(x)$ de chaque côté, puis dresser le tableau de variations.',
        'Comparer avec les valeurs aux bornes, puis conclure avec une unité et une phrase.'
      ]
    },
    example: {
      statement: 'Pour 1 m² de mur, un bureau d\'études additionne l\'énergie de fabrication de l\'isolant et les pertes de chaleur sur 30 ans. Il obtient $f(x) = 7x + \\dfrac{6300}{x}$, en kWh, où $x$ est l\'épaisseur d\'isolant en cm, entre 10 et 50.<br/><br/>Déterminer l\'épaisseur qui donne l\'énergie totale la plus faible.',
      steps: [
        'Dérivée :$$\\begin{aligned} f\'(x) &= 7 - \\dfrac{6300}{x^2} \\end{aligned}$$',
        'Valeur qui annule la dérivée, avec $x > 0$ :$$\\begin{aligned} x^2 &= \\dfrac{6300}{7} = 900 \\\\[8pt] x &= 30 \\end{aligned}$$',
        'Signe : pour $x < 30$, $\\dfrac{6300}{x^2}$ est plus grand que 7, donc $f\'(x) < 0$. Pour $x > 30$, $f\'(x) > 0$. La fonction diminue puis augmente : c\'est un minimum.',
        'Valeurs utiles :$$\\begin{aligned} f(10) &= 70 + 630 = 700 \\\\[8pt] f(30) &= 210 + 210 = 420 \\\\[8pt] f(50) &= 350 + 126 = 476 \\end{aligned}$$'
      ],
      answer: 'L\'épaisseur optimale est de 30 cm, pour une énergie totale de 420 kWh par mètre carré de mur.'
    },
    piege: '<strong>S\'arrêter à $f\'(x) = 0$.</strong> Cette équation donne un candidat, pas une conclusion.<br/><br/>Il faut encore vérifier que la dérivée change de signe, que la valeur est dans l\'intervalle réel, et ce qui se passe aux bornes. Si la valeur trouvée est hors de l\'intervalle, la meilleure solution est à une borne.',
    recap: [
      'La dérivée est une vitesse de variation, et la pente de la tangente.',
      'Dérivée positive : la fonction augmente. Dérivée négative : elle diminue.',
      'Un extremum à l\'intérieur de l\'intervalle se trouve là où la dérivée s\'annule en changeant de signe.',
      'On compare toujours avec les bornes de l\'intervalle, puis on choisit une valeur réalisable : une épaisseur vendue, un nombre entier d\'appareils.'
    ]
  },

  quiz: [
    {
      q: 'Le COP d\'une pompe à chaleur air/eau est modélisé par une fonction de la température extérieure $\\theta$. À 7 °C, sa dérivée vaut 0,08. Que signifie ce nombre ?',
      options: ['Le COP vaut 0,08 quand il fait 7 °C dehors', 'Le COP gagne environ 0,08 par degré de plus', 'Le COP augmente de 8 % à chaque degré', 'Le COP est maximal quand il fait 7 °C'],
      answer: 1,
      correction: 'La dérivée est une vitesse de variation : autour de 7 °C, un degré de plus apporte environ 0,08 point de COP. Ce n\'est ni la valeur du COP, ni un pourcentage.'
    },
    {
      q: 'Quelle est la dérivée de $f(x) = 5x + \\dfrac{200}{x}$ ?',
      options: ['$5 + \\dfrac{200}{x^2}$', '$5 - \\dfrac{200}{x}$', '$5 - \\dfrac{200}{x^2}$', '$5x - \\dfrac{200}{x^2}$'],
      answer: 2,
      correction: 'La dérivée de $5x$ est 5 et celle de $\\dfrac{1}{x}$ est $-\\dfrac{1}{x^2}$. L\'oubli le plus fréquent est le signe moins, qui empêche de trouver un minimum.'
    },
    {
      q: 'Le rendement d\'un ventilateur a une dérivée positive pour un débit inférieur à 5 000 m³/h et négative au-delà. Que se passe-t-il à 5 000 m³/h ?',
      options: ['Le rendement est maximal', 'Le rendement est minimal', 'Le rendement est nul', 'Le rendement change de signe'],
      answer: 0,
      correction: 'Le rendement augmente avant 5 000 m³/h et diminue après : il passe par un maximum. C\'est la dérivée qui s\'annule et change de signe, pas le rendement.'
    },
    {
      q: 'Une étude donne une épaisseur optimale d\'isolant de 14,7 cm. Le fournisseur propose 12, 14, 16 et 18 cm. Que faut-il faire ?',
      options: [
        'Prendre 14 cm, car c\'est la valeur la plus proche',
        'Comparer les valeurs de la fonction en 14 et en 16',
        'Prendre 18 cm, car plus d\'isolant est toujours mieux',
        'Refaire l\'étude, car 14,7 cm n\'est pas un entier'
      ],
      answer: 1,
      correction: 'La fonction diminue jusqu\'à 14,7 puis augmente. La meilleure épaisseur du commerce est donc 14 ou 16 cm : il faut calculer les deux totaux. La plus proche n\'est pas forcément la meilleure, car la courbe n\'est pas symétrique.'
    },
    {
      q: 'La température d\'un ballon d\'eau chaude, en °C, suit $\\theta(t) = 20 + 40e^{-0{,}01t}$, avec $t$ en heures. Quelle est sa vitesse de variation à l\'instant $t = 0$ ?',
      options: ['$-0{,}01$ °C/h', '$+0{,}4$ °C/h', '$-40$ °C/h', '$-0{,}4$ °C/h'],
      answer: 3,
      correction: 'La dérivée est $\\theta\'(t) = 40 \\times (-0{,}01)\\,e^{-0{,}01t}$, donc $\\theta\'(0) = -0{,}4$ °C/h. Le signe moins indique un refroidissement. Oublier de multiplier par le coefficient $-0{,}01$ donne $-40$ °C/h.'
    },
    {
      q: 'Une fonction $f$ vérifie $f\'(x) = -2x + 24$ sur l\'intervalle $[0\\,;\\,10]$. Où se trouve son maximum sur cet intervalle ?',
      options: ['En $x = 12$', 'En $x = 0$', 'En $x = 10$', 'Elle n\'en a pas'],
      answer: 2,
      correction: 'La dérivée s\'annule en $x = 12$, mais cette valeur est hors de l\'intervalle. Sur $[0\\,;\\,10]$, la dérivée est toujours positive : la fonction augmente et son maximum est à la borne $x = 10$.'
    },
    {
      q: 'La puissance d\'une pompe est donnée par $f(q) = 0{,}1q^3 - 1{,}5q^2 + 10q + 20$, en watts, avec $q$ en m³/h. Combien vaut $f\'(5)$ ?',
      options: ['2,5 W par m³/h', '10 W par m³/h', '45 W par m³/h', '7,5 W par m³/h'],
      answer: 0,
      correction: 'On dérive puis on remplace :$$\\begin{aligned} f\'(q) &= 0{,}3q^2 - 3q + 10 \\\\[8pt] f\'(5) &= 7{,}5 - 15 + 10 = 2{,}5 \\end{aligned}$$La valeur 45 est celle de $f(5)$ : c\'est la puissance elle-même, pas sa vitesse de variation.'
    },
    {
      q: 'En un point $a$ à l\'intérieur de l\'intervalle, on a $f\'(a) = 0$ et $f\'\'(a) > 0$. Que peut-on conclure ?',
      options: ['$f$ a un maximum en $a$', '$f$ a un minimum en $a$', '$f$ est croissante autour de $a$', '$f(a)$ est égal à zéro'],
      answer: 1,
      correction: 'Une dérivée seconde positive signifie que $f\'$ augmente : elle passe de négative à positive en $a$. La fonction diminue puis augmente, c\'est un minimum. La confusion avec le maximum vient du signe « plus ».'
    }
  ],

  exercices: [
    {
      titre: 'Point de meilleur rendement',
      source: null,
      generate() {
        const c = pick([
          { t: 'le ventilateur de soufflage d\'une salle de spectacle', u: 'milliers de m³/h', q: [4, 9] },
          { t: 'la pompe de chauffage d\'une résidence', u: 'm³/h', q: [10, 20] },
          { t: 'la pompe du circuit d\'eau glacée d\'une clinique', u: 'm³/h', q: [25, 45] }
        ]);
        const q0 = randFloat(c.q[0], c.q[1], 1), rmax = rand(55, 72);
        const a = parseFloat((rmax / (q0 * q0)).toFixed(3)), b = parseFloat((2 * rmax / q0).toFixed(1));
        const x = parseFloat((b / (2 * a)).toFixed(1));
        const r = parseFloat((b * b / (4 * a)).toFixed(0));
        return {
          statement: `Nadia choisit ${c.t}. D'après les essais, son rendement, en %, est proche de :$$r(q) = -${fr(a, 3)}\\,q^2 + ${fr(b, 1)}\\,q$$où $q$ est le débit, en ${c.u}. Elle veut que l'appareil travaille au débit où son rendement est maximal.<br/><br/><strong>Quel est ce débit, en ${c.u}, arrondi au dixième ?</strong>`,
          answer: x, tolerance: Math.max(0.06, 0.006 * x), unit: c.u,
          pieges: [b / a, r, b / (4 * a)],
          hint: 'Au maximum, la dérivée du rendement est nulle. Dérive chaque terme, puis résous l\'équation obtenue.',
          solution: [
            `Dérivée du rendement :$$r'(q) = -2 \\times ${fr(a, 3)}\\,q + ${fr(b, 1)}$$`,
            `On cherche où elle s'annule :$$\\begin{aligned} q &= \\dfrac{${fr(b, 1)}}{2 \\times ${fr(a, 3)}} \\\\[8pt] q &= ${fr(x, 1)} \\end{aligned}$$`,
            `Avant ce débit, la dérivée est positive ; après, elle est négative. C'est bien un maximum, avec un rendement d'environ ${r} %.`
          ]
        };
      }
    },
    {
      titre: 'Gain de COP par degré',
      source: null,
      generate() {
        const c = pick([
          { t: 'la pompe à chaleur air/eau d\'un pavillon', th: [5, 12], quand: 'en mi-saison' },
          { t: 'la pompe à chaleur d\'une mairie de montagne', th: [-10, -4], quand: 'en plein hiver' }
        ]);
        const a = pick([0.0004, 0.0005, 0.0006, 0.0008]), b = randFloat(0.06, 0.08, 2), k = randFloat(2.7, 3.2, 1);
        const th = rand(c.th[0], c.th[1]);
        const d = parseFloat((2 * a * th + b).toFixed(4));
        const s = th < 0 ? '(' + th + ')' : th;
        return {
          statement: `Le fabricant fournit le COP de ${c.t} pour une même température de départ. Un technicien l'a modélisé par :$$C(\\theta) = ${fr(a, 4)}\\,\\theta^2 + ${fr(b, 2)}\\,\\theta + ${fr(k, 1)}$$où $\\theta$ est la température extérieure, en °C. Il veut savoir ce qu'un degré de plus apporte ${c.quand}, quand il fait ${th} °C.<br/><br/><strong>Calcule le nombre dérivé $C'(${th})$, avec quatre décimales.</strong>`,
          answer: d, tolerance: 0.0002, unit: 'par °C',
          pieges: [a * th + b, a * th * th + b * th + k, 2 * a * th],
          hint: 'Dérive d\'abord la fonction, terme par terme. Remplace la température seulement à la fin.',
          solution: [
            `Dérivée :$$C'(\\theta) = 2 \\times ${fr(a, 4)}\\,\\theta + ${fr(b, 2)}$$`,
            `Valeur demandée :$$\\begin{aligned} C'(${th}) &= 2 \\times ${fr(a, 4)} \\times ${s} + ${fr(b, 2)} \\\\[8pt] C'(${th}) &= ${fr(d, 4)} \\end{aligned}$$`,
            `Autour de ${th} °C, un degré de plus augmente le COP d'environ ${nb(d, 2)}.`
          ]
        };
      }
    },
    {
      titre: 'Épaisseur optimale d\'isolant',
      source: null,
      generate() {
        const c = pick([
          { t: 'les murs d\'une école', x: [16, 28], a: [6, 9] },
          { t: 'la toiture d\'un gymnase', x: [26, 38], a: [4, 7] },
          { t: 'le plancher bas d\'un immeuble', x: [12, 20], a: [9, 13] }
        ]);
        const a = rand(c.a[0], c.a[1]), x0 = randFloat(c.x[0], c.x[1], 1);
        const b = 50 * Math.round(a * x0 * x0 / 50);
        const x = parseFloat(Math.sqrt(b / a).toFixed(1));
        return {
          statement: `Un bureau d'études choisit l'isolant pour ${c.t}. Pour chaque mètre carré, il additionne l'énergie de fabrication de l'isolant et les pertes de chaleur sur la durée de vie du bâtiment. Le total, en kWh, est :$$f(x) = ${a}x + \\dfrac{${b}}{x}$$où $x$ est l'épaisseur, en cm, entre 5 et 50.<br/><br/><strong>Quelle épaisseur donne le total le plus faible, en cm, arrondie au dixième ?</strong>`,
          answer: x, tolerance: 0.1, unit: 'cm',
          pieges: [b / a, Math.sqrt(a / b), Math.sqrt(b) / a],
          hint: 'La dérivée d\'une somme est la somme des dérivées, et celle de l\'inverse de x porte un signe moins. Cherche ensuite la valeur positive qui annule la dérivée.',
          solution: [
            `Dérivée :$$f'(x) = ${a} - \\dfrac{${b}}{x^2}$$`,
            `Elle s'annule pour une seule valeur positive :$$\\begin{aligned} x^2 &= \\dfrac{${b}}{${a}} \\\\[8pt] x &= \\sqrt{\\dfrac{${b}}{${a}}} = ${fr(x, 1)}\\ \\text{cm} \\end{aligned}$$`,
            'La dérivée est négative avant cette épaisseur et positive après : le total passe bien par un minimum.'
          ]
        };
      }
    },
    {
      titre: 'Le débit de puissance maximale d\'une pompe',
      type: 'libre', source: null,
      enonce: 'Une pompe de relevage fournit une hauteur manométrique $H(q) = 24 - 0{,}02q^2$, en mètres d\'eau, pour un débit $q$ compris entre 0 et 30 m³/h. La puissance donnée à l\'eau est proportionnelle au produit $f(q) = q \\times H(q)$.<br/><br/>Le responsable veut savoir à quel débit cette puissance est la plus grande.<br/><br/><strong>1. Développe $f(q)$ et calcule sa dérivée.<br/>2. Étudie le signe de la dérivée sur $[0\\,;\\,30]$ et dresse le tableau de variations.<br/>3. Donne le débit cherché, puis la puissance hydraulique en watts, avec $P = \\rho \\times g \\times q_v \\times H$, $\\rho = 1\\,000$ kg/m³, $g = 9{,}81$ N/kg et $q_v$ en m³/s.</strong>',
      correction: [
        '<strong>1.</strong> On développe, puis on dérive :$$\\begin{aligned} f(q) &= 24q - 0{,}02q^3 \\\\[8pt] f\'(q) &= 24 - 0{,}06q^2 \\end{aligned}$$',
        '<strong>2.</strong> La dérivée s\'annule pour :$$\\begin{aligned} q^2 &= \\dfrac{24}{0{,}06} = 400 \\\\[8pt] q &= 20 \\end{aligned}$$Elle est positive entre 0 et 20, négative entre 20 et 30. La fonction augmente de $f(0) = 0$ à $f(20) = 320$, puis diminue jusqu\'à $f(30) = 180$.',
        '<strong>3.</strong> La puissance est maximale à 20 m³/h. La hauteur vaut alors :$$H(20) = 24 - 0{,}02 \\times 400 = 16\\ \\text{m}$$Puissance hydraulique :$$\\begin{aligned} P &= 1000 \\times 9{,}81 \\times \\dfrac{20}{3600} \\times 16 \\\\[8pt] P &= 872\\ \\text{W} \\end{aligned}$$'
      ]
    },
    {
      titre: 'Vitesse de refroidissement d\'un ballon',
      type: 'libre', source: null,
      enonce: 'Un ancien ballon d\'eau chaude est coupé un vendredi soir. Sa température, en °C, suit $\\theta(t) = 20 + 40e^{-0{,}01t}$, où $t$ est le temps en heures depuis la coupure.<br/><br/>L\'exploitant veut décrire ce refroidissement dans son rapport.<br/><br/><strong>1. Calcule $\\theta\'(t)$ et justifie le sens de variation.<br/>2. Calcule la vitesse de refroidissement à la coupure, puis 24 heures plus tard.<br/>3. À l\'aide de la tangente en $t = 0$, estime la température après 1 heure. Compare avec la valeur donnée par la formule.</strong>',
      correction: [
        '<strong>1.</strong> On utilise la dérivée de $e^{at}$ :$$\\begin{aligned} \\theta\'(t) &= 40 \\times (-0{,}01)\\,e^{-0{,}01t} \\\\[8pt] \\theta\'(t) &= -0{,}4\\,e^{-0{,}01t} \\end{aligned}$$Une exponentielle est toujours positive, donc $\\theta\'(t) < 0$ : la température diminue sans cesse.',
        '<strong>2.</strong> À la coupure, $\\theta\'(0) = -0{,}4$ °C/h. Après 24 heures :$$\\theta\'(24) = -0{,}4 \\times e^{-0{,}24} = -0{,}31\\ \\text{°C/h}$$Le ballon refroidit moins vite, car l\'écart avec le local a diminué.',
        '<strong>3.</strong> Avec la tangente :$$\\theta(1) \\approx 60 - 0{,}4 \\times 1 = 59{,}6\\ \\text{°C}$$La formule donne $20 + 40e^{-0{,}01} = 59{,}60$ °C. Les deux valeurs sont presque égales, car une heure est une durée courte pour ce ballon.'
      ]
    }
  ],

  probleme: {
    context: 'Une gaine de soufflage rectangulaire doit avoir une section de 0,24 m². On note $x$ sa largeur, en mètres. Sa hauteur vaut donc $\\dfrac{0{,}24}{x}$.<br/><br/>Plus le périmètre est grand, plus il faut de tôle et plus l\'air frotte. L\'entreprise veut donc le périmètre le plus petit possible. Mais le faux plafond ne laisse que 0,30 m de hauteur pour la gaine.',
    tasks: [
      'Montrer que le périmètre de la gaine est $p(x) = 2x + \\dfrac{0{,}48}{x}$.',
      'Calculer $p\'(x)$, puis déterminer la largeur qui donne le périmètre minimal sans tenir compte du faux plafond. Quelle est la forme de cette gaine ?',
      'Cette gaine passe-t-elle dans le faux plafond ? Quelles largeurs sont possibles ?',
      'Déterminer la meilleure largeur possible sous le faux plafond et l\'augmentation du périmètre, en %.'
    ],
    solutions: [
      'Le périmètre d\'un rectangle est deux fois la somme de la largeur et de la hauteur :$$\\begin{aligned} p(x) &= 2\\left(x + \\dfrac{0{,}24}{x}\\right) \\\\[8pt] p(x) &= 2x + \\dfrac{0{,}48}{x} \\end{aligned}$$',
      'Dérivée :$$p\'(x) = 2 - \\dfrac{0{,}48}{x^2}$$Elle s\'annule pour :$$\\begin{aligned} x^2 &= \\dfrac{0{,}48}{2} = 0{,}24 \\\\[8pt] x &= 0{,}49\\ \\text{m} \\end{aligned}$$Elle est négative avant et positive après : c\'est un minimum. La hauteur vaut aussi 0,49 m. La gaine est carrée, avec un périmètre de 1,96 m.',
      'Non : elle mesure 0,49 m de haut pour 0,30 m disponibles. Il faut :$$\\begin{aligned} \\dfrac{0{,}24}{x} &\\leq 0{,}30 \\\\[8pt] x &\\geq \\dfrac{0{,}24}{0{,}30} = 0{,}80\\ \\text{m} \\end{aligned}$$',
      'Pour $x \\geq 0{,}80$, la dérivée est positive : le périmètre augmente avec la largeur. Le minimum est donc à la borne, $x = 0{,}80$ m :$$p(0{,}80) = 1{,}60 + 0{,}60 = 2{,}20\\ \\text{m}$$Augmentation :$$\\dfrac{2{,}20 - 1{,}96}{1{,}96} = 0{,}12$$Le périmètre augmente de 12 %.'
    ],
    finalAnswer: 'La gaine carrée serait la meilleure, mais elle est trop haute. Sous le faux plafond, on choisit 0,80 m sur 0,30 m, avec un périmètre de 2,20 m, soit 12 % de plus que la gaine carrée.'
  }
});
