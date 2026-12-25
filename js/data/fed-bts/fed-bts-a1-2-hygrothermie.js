/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-a1-2-hygrothermie.js
   Génie climatique : hygrothermie
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-a1-2-hygrothermie',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Hygrothermie',
  subtitle: 'Condensation sur une paroi, dans une paroi, et moyens de l\'éviter',
  keywords: ['Point de rosée', 'Humidité relative', 'Condensation', 'Pression de vapeur saturante', 'Pont thermique', 'Pare-vapeur'],

  cours: {
    intro: 'Dans une chambre, des taches noires apparaissent chaque hiver dans un angle de mur et au-dessus de la fenêtre. Le reste du mur est sec.<br/><br/>Il n\'y a pas forcément de fuite. La respiration, la cuisine et les douches chargent l\'air en vapeur d\'eau, et cette vapeur devient liquide sur les surfaces les plus froides. Le technicien doit savoir prévoir ce phénomène et l\'éviter.',
    principe: 'L\'air contient de la vapeur d\'eau, mais pas en quantité illimitée. Le maximum possible dépend de la température : il est élevé dans l\'air chaud et faible dans l\'air froid.<br/><br/><strong>Condensation superficielle.</strong> L\'air de la pièce se refroidit au contact d\'une surface froide. Si cette surface est plus froide que le <strong>point de rosée</strong> de l\'air, une partie de la vapeur devient liquide : la surface se mouille.<br/><br/><strong>Quelle température comparer ?</strong> Celle de la surface intérieure du mur, et non celle de l\'air de la pièce. Moins le mur est isolé, plus sa surface est froide.<br/><br/><strong>Condensation dans la paroi.</strong> En hiver, la vapeur traverse aussi le mur, de l\'intérieur vers l\'extérieur. Si elle rencontre une zone trop froide, elle se condense dans le mur, sans que l\'on voie rien. On l\'arrête avec un <strong>pare-vapeur</strong>, posé du côté chaud de l\'isolant.',
    diagram: {
      title: 'Température à travers un mur',
      svg: `
        <svg viewBox="0 0 360 270" role="img" aria-labelledby="hy-t hy-d">
          <title id="hy-t">Température à travers un mur et point de rosée</title>
          <desc id="hy-d">La température passe de 20 °C dans la pièce à 19 °C sur la surface intérieure du mur, puis descend jusqu'à 0,3 °C sur la surface extérieure et 0 °C dehors. Une ligne pointillée marque le point de rosée, 12 °C. La surface intérieure est au-dessus de cette ligne.</desc>
          <path class="axe" d="M20 224H345"/>
          <path class="trait-doux" d="M130 34V224M240 34V224"/>
          <path class="pointille" d="M20 118H345"/>
          <path class="chaud" d="M20 58H104Q120 58 130 65.500L240 205.500Q250 208 266 208H345"/>
          <circle class="point" cx="130" cy="65.500" r="5"/>
          <text class="texte" x="20" y="46" font-size="13">θi = 20 °C</text>
          <text class="accent" x="140" y="62" font-size="13">θsi = 19 °C</text>
          <text class="texte" x="252" y="110" font-size="13">Rosée 12 °C</text>
          <text class="texte" x="212" y="211" font-size="13" text-anchor="end">θse = 0,3 °C</text>
          <text class="texte" x="345" y="198" font-size="13" text-anchor="end">θe = 0 °C</text>
          <text class="texte-doux" x="75" y="246" font-size="13" text-anchor="middle">Pièce</text>
          <text class="texte-doux" x="185" y="246" font-size="13" text-anchor="middle">Mur</text>
          <text class="texte-doux" x="292" y="246" font-size="13" text-anchor="middle">Extérieur</text>
        </svg>`,
      caption: 'La surface intérieure, à 19 °C, reste plus chaude que le point de rosée : elle ne se mouille pas.'
    },
    definitions: [
      { term: 'Pression de vapeur saturante $p_{\\text{sat}}$', def: 'Pression de vapeur maximale possible à une température donnée. Elle augmente vite avec la température : 1 228 Pa à 10 °C, 1 706 Pa à 15 °C, 2 339 Pa à 20 °C, 3 169 Pa à 25 °C.' },
      { term: 'Humidité relative $HR$', def: 'Rapport, en pourcentage, entre la pression de vapeur de l\'air et la pression de vapeur saturante à la même température.' },
      { term: 'Point de rosée $\\theta_{\\text{r}}$', def: 'Température à laquelle la vapeur commence à se condenser quand on refroidit l\'air sans changer sa quantité d\'eau. Il dépend seulement de la pression de vapeur.' },
      { term: 'Condensation superficielle', def: 'Dépôt d\'eau sur la surface intérieure d\'une paroi, quand cette surface est plus froide que le point de rosée de l\'air de la pièce.' },
      { term: 'Condensation dans la paroi', def: 'Dépôt d\'eau à l\'intérieur du mur, là où la pression de vapeur atteint la pression saturante. L\'isolant mouillé perd son efficacité.' },
      { term: 'Pont thermique', def: 'Zone de l\'enveloppe où l\'isolation est interrompue ou plus faible : about de plancher, linteau, tableau de fenêtre. La surface intérieure y est plus froide qu\'ailleurs.' },
      { term: 'Pare-vapeur', def: 'Membrane qui freine fortement le passage de la vapeur. En climat froid, elle se pose du côté chaud de l\'isolant, sans trou ni interruption.' }
    ],
    formulas: [
      { tex: 'p_{\\text{v}} = \\dfrac{HR}{100} \\times p_{\\text{sat}}(\\theta_{\\text{i}})', legende: '$p_{\\text{v}}$ : pression de vapeur de l\'air de la pièce (Pa)<br/>$HR$ : humidité relative (%)<br/>$p_{\\text{sat}}(\\theta_{\\text{i}})$ : pression saturante à la température de la pièce (Pa)' },
      { tex: '\\theta_{\\text{si}} = \\theta_{\\text{i}} - \\dfrac{R_{\\text{si}}}{R_{\\text{tot}}}\\,(\\theta_{\\text{i}} - \\theta_{\\text{e}})', legende: '$\\theta_{\\text{si}}$ : température de la surface intérieure (°C)<br/>$\\theta_{\\text{i}}$, $\\theta_{\\text{e}}$ : températures intérieure et extérieure (°C)<br/>$R_{\\text{si}}$ : résistance superficielle intérieure, 0,13 m²·K/W pour un mur<br/>$R_{\\text{tot}}$ : résistance totale de la paroi, surfaces comprises (m²·K/W)' },
      { tex: 'p_{\\text{sat}}(\\theta) = 611 \\times \\text{e}^{\\frac{17{,}27\\,\\theta}{\\theta + 237{,}3}}', legende: 'Formule de Magnus : $\\theta$ en °C, de 0 à 60 °C ; $p_{\\text{sat}}$ en Pa' },
      { tex: '\\theta_{\\text{r}} = \\dfrac{237{,}3 \\times A}{17{,}27 - A}', legende: '$\\theta_{\\text{r}}$ : point de rosée (°C)<br/>$A = \\ln\\left(\\dfrac{p_{\\text{v}}}{611}\\right)$, avec $p_{\\text{v}}$ en Pa<br/>On peut aussi lire le point de rosée sur le diagramme de l\'air humide.' }
    ],
    method: {
      title: 'Vérifier qu\'une paroi ne se mouille pas',
      steps: [
        'Calculer la température de la surface intérieure $\\theta_{\\text{si}}$, à l\'endroit le moins isolé.',
        'Calculer la pression de vapeur de l\'air avec l\'humidité relative et la pression saturante.',
        'Déterminer le point de rosée $\\theta_{\\text{r}}$, par la formule ou sur le diagramme de l\'air humide.',
        'Comparer : si $\\theta_{\\text{si}} < \\theta_{\\text{r}}$, la vapeur se condense sur la paroi.',
        'S\'il y a un risque, réchauffer la surface (isolation continue, rupteur) ou retirer de la vapeur (ventilation).'
      ]
    },
    example: {
      statement: 'Un séjour est à 20 °C avec une humidité relative de 60 %. Il fait 0 °C dehors. Le mur a une résistance totale de 2,5 m²·K/W.<br/><br/>La vapeur d\'eau se condense-t-elle sur le mur ?',
      steps: [
        'Température de la surface intérieure :$$\\begin{aligned} \\theta_{\\text{si}} &= 20 - \\dfrac{0{,}13}{2{,}5} \\times (20 - 0) \\\\[8pt] \\theta_{\\text{si}} &= 20 - 1{,}04 = 19{,}0\\ \\text{°C} \\end{aligned}$$',
        'Pression de vapeur de l\'air :$$p_{\\text{v}} = 0{,}60 \\times 2339 = 1403\\ \\text{Pa}$$',
        'Point de rosée :$$\\begin{aligned} A &= \\ln\\left(\\dfrac{1403}{611}\\right) = 0{,}831 \\\\[8pt] \\theta_{\\text{r}} &= \\dfrac{237{,}3 \\times 0{,}831}{17{,}27 - 0{,}831} \\\\[8pt] \\theta_{\\text{r}} &= 12{,}0\\ \\text{°C} \\end{aligned}$$'
      ],
      answer: 'La surface du mur est à 19 °C, au-dessus du point de rosée de 12 °C : la vapeur ne se condense pas. Au droit d\'un pont thermique, la surface serait plus froide et il faudrait refaire la vérification.'
    },
    piege: '<strong>Comparer la température de l\'air de la pièce au point de rosée.</strong> L\'air de la pièce est toujours plus chaud que son point de rosée, sauf s\'il est déjà saturé : on conclurait qu\'il n\'y a jamais de risque.<br/><br/>C\'est la surface de la paroi qui refroidit l\'air. Il faut donc comparer $\\theta_{\\text{si}}$ au point de rosée, à l\'endroit le plus froid.',
    recap: [
      'L\'air froid contient au maximum moins de vapeur que l\'air chaud.',
      'La vapeur se condense sur une surface plus froide que le point de rosée de l\'air.',
      'Un pont thermique est la zone la plus exposée, car sa surface est la plus froide.',
      'Le pare-vapeur se pose du côté chaud de l\'isolant, pour éviter la condensation dans la paroi.',
      'Trois actions se complètent : isoler sans interruption, chauffer régulièrement et ventiler.'
    ]
  },

  quiz: [
    {
      q: 'Qu\'est-ce que le point de rosée de l\'air d\'une pièce ?',
      options: [
        'La température du mur le plus froid de la pièce',
        'La température où sa vapeur commence à se condenser',
        'La température où l\'eau liquide commence à geler',
        'La température extérieure qui provoque la buée'
      ],
      answer: 1,
      correction: 'Le point de rosée dépend de la vapeur contenue dans l\'air. Il ne dépend ni du mur ni du temps qu\'il fait dehors. C\'est en le comparant à la température du mur que l\'on prévoit la condensation.'
    },
    {
      q: 'Pour savoir si la vapeur se condense sur un mur, quelle température compare-t-on au point de rosée de l\'air de la pièce ?',
      options: [
        'Celle de l\'air de la pièce',
        'Celle de l\'air extérieur',
        'Celle du milieu du mur',
        'Celle de la surface intérieure'
      ],
      answer: 3,
      correction: 'L\'air de la pièce se refroidit au contact de la surface intérieure : c\'est elle qui décide. Le milieu du mur concerne un autre phénomène, la condensation dans la paroi.'
    },
    {
      q: 'Pourquoi les moisissures apparaissent-elles souvent près d\'un pont thermique ?',
      options: [
        'La surface intérieure y est plus froide qu\'ailleurs',
        'L\'air extérieur humide y entre directement',
        'La vapeur d\'eau y est produite en plus grande quantité',
        'La peinture y sèche moins vite que sur le reste du mur'
      ],
      answer: 0,
      correction: 'L\'isolation y est plus faible : la surface intérieure se rapproche de la température extérieure et peut passer sous le point de rosée. Un pont thermique laisse passer de la chaleur, pas forcément de l\'air.'
    },
    {
      q: 'L\'air d\'un bureau est à 22 °C avec 55 % d\'humidité relative. La pression saturante à 22 °C est de 2 645 Pa. Combien vaut la pression de vapeur ?',
      options: ['1 190 Pa', '2 645 Pa', '1 455 Pa', '4 809 Pa'],
      answer: 2,
      correction: 'On prend 55 % de la pression saturante :$$p_{\\text{v}} = 0{,}55 \\times 2645 = 1455\\ \\text{Pa}$$La valeur 4 809 Pa vient d\'une division par 0,55 : elle dépasserait la pression saturante, ce qui est impossible.'
    },
    {
      q: 'On chauffe une chambre de 16 à 20 °C, sans produire ni retirer de vapeur. Que devient le point de rosée de l\'air ?',
      options: [
        'Il augmente de 4 °C, comme l\'air',
        'Il ne change pas',
        'Il diminue, car l\'air est plus sec',
        'Il devient égal à 20 °C'
      ],
      answer: 1,
      correction: 'Le point de rosée dépend de la quantité de vapeur, qui n\'a pas changé. L\'humidité relative diminue, elle, parce que la pression saturante augmente avec la température.'
    },
    {
      q: 'Dans un mur isolé par l\'intérieur, de quel côté pose-t-on le pare-vapeur, en climat froid ?',
      options: [
        'Entre l\'isolant et le mur extérieur',
        'Sur la face extérieure du mur',
        'Au milieu de l\'épaisseur d\'isolant',
        'Entre l\'isolant et la pièce chauffée'
      ],
      answer: 3,
      correction: 'Il faut arrêter la vapeur avant qu\'elle atteigne les zones froides, donc du côté chaud. Placé entre l\'isolant et le mur, il bloquerait la vapeur au point froid : elle se condenserait dans l\'isolant.'
    },
    {
      q: 'La surface d\'une vitre est à 9 °C. Dans quel cas la vapeur d\'eau se condense-t-elle dessus ?',
      options: [
        'L\'air de la pièce a un point de rosée de 12 °C',
        'L\'air de la pièce a un point de rosée de 6 °C',
        'L\'air de la pièce est à 18 °C, quelle que soit son humidité',
        'L\'air extérieur est à une température plus basse que 9 °C'
      ],
      answer: 0,
      correction: 'La surface doit être plus froide que le point de rosée : 9 °C est inférieur à 12 °C. La température de l\'air ne suffit pas à conclure, il faut aussi connaître sa quantité de vapeur.'
    },
    {
      q: 'Un mur a une résistance totale de 2,6 m²·K/W, dont 0,13 pour la surface intérieure. Il fait 20 °C dedans et 0 °C dehors. Quelle est la température de la surface intérieure ?',
      options: ['1 °C', '10 °C', '19 °C', '20 °C'],
      answer: 2,
      correction: 'La surface intérieure prend une part de l\'écart égale à sa part de la résistance :$$\\theta_{\\text{si}} = 20 - \\dfrac{0{,}13}{2{,}6} \\times 20 = 19\\ \\text{°C}$$La valeur 1 °C est la baisse de température, pas la température de surface.'
    },
    {
      q: 'Un occupant bouche les entrées d\'air de son logement pour ne plus sentir le froid. Quel est l\'effet le plus probable en hiver ?',
      options: [
        'L\'air devient plus sec, donc la buée disparaît',
        'La vapeur s\'accumule, donc le point de rosée monte',
        'La surface des murs devient plus chaude que l\'air',
        'La pression saturante diminue dans toutes les pièces'
      ],
      answer: 1,
      correction: 'La ventilation évacue la vapeur produite par les occupants. Sans elle, la pression de vapeur augmente et le point de rosée aussi : davantage de surfaces passent sous ce seuil.'
    }
  ],

  exercices: [
    {
      titre: 'Température de surface d\'une paroi',
      source: null,
      generate() {
        const a = (x, d) => parseFloat(x.toFixed(d));
        const cas = pick([
          { t: 'Dans une maison ancienne, les murs en pierre ne sont pas isolés', p: 'du mur', R: [0.5, 0.9] },
          { t: 'Dans une école, les fenêtres ont encore leur premier double vitrage', p: 'du vitrage', R: [0.32, 0.4] },
          { t: 'Dans une maison des années 1990, les murs ont une isolation moyenne', p: 'du mur', R: [1.8, 2.8] }
        ]);
        const R = randFloat(cas.R[0], cas.R[1], 2), ti = rand(19, 21), te = rand(-6, 4), d = ti - te;
        const chute = a(0.13 / R * d, 2), rep = a(ti - chute, 1), s = te < 0 ? `(${te})` : te;
        return {
          statement: `${cas.t}. Un matin d'hiver, il fait ${ti} °C dans la pièce et ${String(te).replace('-', '−')} °C dehors. La résistance totale ${cas.p} est de ${nb(R, 2)} m²·K/W, dont 0,13 m²·K/W pour la surface intérieure.<br/><br/>Avant de chercher l'origine de l'humidité, Sofia calcule la température de la surface côté pièce.<br/><br/><strong>Quelle est la température de la surface intérieure, en °C, arrondie au dixième ?</strong>`,
          answer: rep, tolerance: 0.15, unit: '°C',
          pieges: [te + chute, chute, ti - 0.04 / R * d, ti - 0.13 * d],
          hint: 'La température baisse à travers chaque couche en proportion de sa résistance. Cherche la part de la surface intérieure dans la résistance totale.',
          solution: [
            `Écart de température entre l'intérieur et l'extérieur :$$${ti} - ${s} = ${d}\\ \\text{°C}$$`,
            `Baisse de température dans la couche d'air intérieure :$$\\dfrac{0{,}13}{${fr(R, 2)}} \\times ${d} = ${fr(chute, 2)}\\ \\text{°C}$$`,
            `Température de la surface intérieure :$$\\theta_{\\text{si}} = ${ti} - ${fr(chute, 2)} = ${fr(rep, 1)}\\ \\text{°C}$$`
          ]
        };
      }
    },
    {
      titre: 'Point de rosée de l\'air d\'une pièce',
      source: null,
      generate() {
        const a = (x, d) => parseFloat(x.toFixed(d));
        const PS = { 18: 2065, 19: 2198, 20: 2339, 21: 2488, 22: 2645, 23: 2810, 24: 2985, 25: 3169, 26: 3363 };
        const lieu = pick([
          { t: 'la salle de bains d\'un appartement, juste après une douche', th: [21, 24], hr: [70, 85] },
          { t: 'la chambre d\'un nourrisson, au réveil', th: [18, 20], hr: [50, 65] },
          { t: 'la cuisine d\'un restaurant, pendant le service', th: [23, 26], hr: [55, 70] }
        ]);
        const th = rand(lieu.th[0], lieu.th[1]), hr = rand(lieu.hr[0], lieu.hr[1]);
        const pv = Math.round(PS[th] * hr / 100), A = a(Math.log(pv / 611), 3), tr = a(237.3 * A / (17.27 - A), 1);
        return {
          statement: `Yanis mesure l'état de l'air dans ${lieu.t} : ${th} °C et ${hr} % d'humidité relative. À cette température, la pression de vapeur saturante est de ${nb(PS[th])} Pa.<br/><br/>Il veut savoir à partir de quelle température une surface se couvrira de buée.<br/><br/><strong>Quel est le point de rosée de cet air, en °C, arrondi au dixième ?</strong>`,
          answer: tr, tolerance: 0.2, unit: '°C',
          pieges: [th, th * hr / 100, 237.3 * Math.log(PS[th] / 611 * 0.5) / (17.27 - Math.log(PS[th] / 611 * 0.5))].filter(p => Math.abs(p - tr) > 0.4),
          hint: 'Calcule d\'abord la pression de vapeur de l\'air à partir de l\'humidité relative. Calcule ensuite A avec la touche « ln », puis le point de rosée.',
          solution: [
            `Pression de vapeur de l'air :$$p_{\\text{v}} = \\dfrac{${hr}}{100} \\times ${PS[th]} = ${pv}\\ \\text{Pa}$$`,
            `Calcul de l'intermédiaire A :$$A = \\ln\\left(\\dfrac{${pv}}{611}\\right) = ${fr(A, 3)}$$`,
            `Point de rosée :$$\\begin{aligned} \\theta_{\\text{r}} &= \\dfrac{237{,}3 \\times ${fr(A, 3)}}{17{,}27 - ${fr(A, 3)}} \\\\[8pt] \\theta_{\\text{r}} &= ${fr(tr, 1)}\\ \\text{°C} \\end{aligned}$$`,
            `Toute surface plus froide que ${nb(tr, 1)} °C se couvrira de buée.`
          ]
        };
      }
    },
    {
      titre: 'Humidité à ne pas dépasser',
      source: null,
      generate() {
        const PS = { 8: 1073, 9: 1148, 10: 1228, 11: 1313, 12: 1403, 13: 1498, 14: 1599, 15: 1706, 18: 2065, 19: 2198, 20: 2339, 21: 2488, 22: 2645, 23: 2810 };
        const lieu = pick([
          { t: 'Dans une salle d\'archives, le point le plus froid est l\'angle d\'un mur', ts: [12, 15] },
          { t: 'Dans un atelier de couture, le point le plus froid est une vitre ancienne', ts: [8, 11] },
          { t: 'Dans un logement rénové, le point le plus froid est un linteau en béton', ts: [10, 14] }
        ]);
        let ts, ti, hr;
        do { ts = rand(lieu.ts[0], lieu.ts[1]); ti = rand(18, 23); hr = Math.round(PS[ts] / PS[ti] * 100); } while (Math.abs(ts / ti * 100 - hr) < 2.5);
        return {
          statement: `${lieu.t}. Une sonde y relève ${ts} °C, alors que l'air de la pièce est à ${ti} °C. La pression de vapeur saturante vaut ${nb(PS[ts])} Pa à ${ts} °C et ${nb(PS[ti])} Pa à ${ti} °C.<br/><br/>La technicienne règle l'alarme d'humidité pour éviter toute condensation à cet endroit.<br/><br/><strong>Quelle humidité relative de l'air ne faut-il pas dépasser, en %, arrondie à l'unité ?</strong>`,
          answer: hr, tolerance: 1, unit: '%',
          pieges: [ts / ti * 100, PS[ti] / PS[ts] * 100, 100 - hr].filter(p => Math.abs(p - hr) > 1.5),
          hint: 'À la limite de la condensation, la pression de vapeur de l\'air est égale à la pression saturante de la surface froide. Compare-la à la pression saturante de l\'air de la pièce.',
          solution: [
            `À la limite, la pression de vapeur de l'air est égale à la pression saturante à ${ts} °C :$$p_{\\text{v}} = ${PS[ts]}\\ \\text{Pa}$$`,
            `Humidité relative correspondante dans la pièce :$$\\begin{aligned} HR &= \\dfrac{p_{\\text{v}}}{p_{\\text{sat}}(\\theta_{\\text{i}})} \\times 100 \\\\[8pt] HR &= \\dfrac{${PS[ts]}}{${PS[ti]}} \\times 100 = ${hr}\\ \\% \\end{aligned}$$`,
            `Au-dessus de ${hr} %, la vapeur se condense sur la surface à ${ts} °C.`
          ]
        };
      }
    },
    {
      titre: 'Un plafond rafraîchissant en été',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2020',
      enonce: 'Des bureaux sont rafraîchis par des panneaux de plafond où circule de l\'eau à 15 °C. La surface des panneaux descend au minimum à 15 °C.<br/><br/>Dans les grands bureaux, l\'air contient autant d\'eau que l\'air extérieur, qui est à 31 °C avec 35 % d\'humidité relative. Dans une petite salle de réunion pleine, l\'air se stabilise à 26 °C avec 60 % d\'humidité relative.<br/><br/>La pression de vapeur saturante vaut 4 494 Pa à 31 °C et 3 363 Pa à 26 °C.<br/><br/><strong>1. Calcule le point de rosée dans les grands bureaux et conclus.<br/>2. Fais de même pour la petite salle de réunion.<br/>3. Propose deux solutions pour cette salle.</strong>',
      correction: [
        '<strong>1.</strong> Grands bureaux :$$\\begin{aligned} p_{\\text{v}} &= 0{,}35 \\times 4494 = 1573\\ \\text{Pa} \\\\[8pt] A &= \\ln\\left(\\dfrac{1573}{611}\\right) = 0{,}946 \\\\[8pt] \\theta_{\\text{r}} &= \\dfrac{237{,}3 \\times 0{,}946}{17{,}27 - 0{,}946} \\\\[8pt] \\theta_{\\text{r}} &= 13{,}8\\ \\text{°C} \\end{aligned}$$Les panneaux sont à 15 °C au minimum, au-dessus du point de rosée : la vapeur ne se condense pas. La marge est faible, à peine plus de 1 °C.',
        '<strong>2.</strong> Petite salle de réunion :$$\\begin{aligned} p_{\\text{v}} &= 0{,}60 \\times 3363 = 2018\\ \\text{Pa} \\\\[8pt] A &= \\ln\\left(\\dfrac{2018}{611}\\right) = 1{,}195 \\\\[8pt] \\theta_{\\text{r}} &= \\dfrac{237{,}3 \\times 1{,}195}{17{,}27 - 1{,}195} \\\\[8pt] \\theta_{\\text{r}} &= 17{,}6\\ \\text{°C} \\end{aligned}$$Les panneaux à 15 °C sont plus froids que le point de rosée : de l\'eau se dépose sur le plafond et peut goutter.',
        '<strong>3.</strong> On peut augmenter le débit d\'air neuf, pour évacuer la vapeur produite par les occupants.<br/><br/>On peut aussi poser une sonde de condensation sur l\'arrivée d\'eau du panneau, le point le plus froid. Elle ferme la vanne avant l\'apparition de l\'eau. Relever la température de l\'eau est une autre solution.'
      ]
    },
    {
      titre: 'La jonction entre un mur et un plancher',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'Un lycée est isolé par l\'intérieur. À chaque étage, la dalle en béton touche le mur de façade en béton : l\'isolant s\'arrête au plancher et reprend au-dessus.<br/><br/>Le bureau d\'études a prévu un rupteur, c\'est-à-dire un élément isolant traversé par des armatures en acier, placé au bout de la dalle.<br/><br/><strong>1. Comment appelle-t-on cette jonction, et que s\'y passe-t-il ?<br/>2. Quel est le rôle de l\'isolant du rupteur ? Et celui des armatures ?<br/>3. Quel est l\'effet du rupteur sur le risque de moisissures ?</strong>',
      correction: [
        '<strong>1.</strong> C\'est un pont thermique. À cet endroit, l\'enveloppe est moins isolée que les parties voisines : il y passe plus de chaleur.',
        '<strong>2.</strong> L\'isolant du rupteur relie l\'isolation de l\'étage du dessous à celle de l\'étage du dessus. L\'isolation devient continue.<br/><br/>Les armatures relient mécaniquement la dalle à la façade : elles transmettent les charges.',
        '<strong>3.</strong> Le bout de la dalle perd moins de chaleur : la surface intérieure est plus chaude dans l\'angle. Elle risque moins de passer sous le point de rosée, donc de se mouiller et de moisir.'
      ]
    },
    {
      titre: 'De l\'eau cachée dans un mur',
      type: 'libre',
      source: null,
      enonce: 'Un mur en béton est isolé par l\'intérieur, sans pare-vapeur. Il fait 20 °C dans la pièce et 0 °C dehors.<br/><br/>De la pièce vers l\'extérieur, les résistances thermiques sont, en m²·K/W : surface intérieure 0,13 ; plaque de plâtre 0,05 ; isolant 3,00 ; béton 0,09 ; surface extérieure 0,04.<br/><br/>Une étude donne la pression de vapeur entre l\'isolant et le béton : 1 390 Pa sans pare-vapeur, 604 Pa avec un pare-vapeur posé derrière la plaque de plâtre.<br/><br/><strong>1. Calcule la température entre l\'isolant et le béton.<br/>2. Calcule la pression de vapeur saturante à cet endroit.<br/>3. Conclus dans les deux cas.</strong>',
      correction: [
        '<strong>1.</strong> Résistance totale :$$\\begin{aligned} R_{\\text{tot}} &= 0{,}13 + 0{,}05 + 3{,}00 + 0{,}09 + 0{,}04 \\\\ R_{\\text{tot}} &= 3{,}31\\ \\text{m}^2\\text{·K/W} \\end{aligned}$$Entre la pièce et la face froide de l\'isolant, la chaleur traverse 0,13 + 0,05 + 3,00 = 3,18 m²·K/W :$$\\begin{aligned} \\theta &= 20 - \\dfrac{3{,}18}{3{,}31} \\times (20 - 0) \\\\[8pt] \\theta &= 0{,}8\\ \\text{°C} \\end{aligned}$$',
        '<strong>2.</strong> Pression saturante à 0,8 °C :$$\\begin{aligned} p_{\\text{sat}} &= 611 \\times \\text{e}^{\\frac{17{,}27 \\times 0{,}8}{0{,}8 + 237{,}3}} \\\\[8pt] p_{\\text{sat}} &= 647\\ \\text{Pa} \\end{aligned}$$',
        '<strong>3.</strong> Sans pare-vapeur, la pression de vapeur atteindrait 1 390 Pa, bien plus que le maximum de 647 Pa. C\'est impossible : la vapeur en trop se condense entre l\'isolant et le béton.<br/><br/>Avec le pare-vapeur, 604 Pa reste inférieur à 647 Pa : la vapeur ne se condense pas. La marge est faible, donc la membrane doit être posée sans trou, avec des joints collés.'
      ]
    }
  ],

  probleme: {
    context: 'Une chambre est à 19 °C avec 65 % d\'humidité relative. La nuit, il fait −3 °C dehors. Le mur a une résistance totale de 1,8 m²·K/W. Le linteau en béton, au-dessus de la fenêtre, n\'est pas isolé : sa résistance totale est de 0,35 m²·K/W seulement.<br/><br/>L\'occupant voit des taches noires sur le linteau, mais pas sur le mur. On prend 0,13 m²·K/W pour la surface intérieure et 2 198 Pa pour la pression saturante à 19 °C.',
    tasks: [
      'Calculer la température de la surface intérieure du mur, puis celle du linteau.',
      'Calculer la pression de vapeur de l\'air, puis son point de rosée.',
      'Expliquer pourquoi les taches apparaissent seulement sur le linteau.',
      'Calculer l\'humidité relative à ne pas dépasser pour que le linteau reste sec, sachant que la pression saturante à sa surface vaut 1 296 Pa.',
      'Proposer une solution pour la construction et une solution pour l\'usage du logement.'
    ],
    solutions: [
      'L\'écart de température vaut 19 − (−3) = 22 °C.<br/><br/>Mur :$$\\theta_{\\text{si}} = 19 - \\dfrac{0{,}13}{1{,}8} \\times 22 = 17{,}4\\ \\text{°C}$$Linteau :$$\\theta_{\\text{si}} = 19 - \\dfrac{0{,}13}{0{,}35} \\times 22 = 10{,}8\\ \\text{°C}$$',
      'Pression de vapeur :$$p_{\\text{v}} = 0{,}65 \\times 2198 = 1429\\ \\text{Pa}$$Point de rosée :$$\\begin{aligned} A &= \\ln\\left(\\dfrac{1429}{611}\\right) = 0{,}850 \\\\[8pt] \\theta_{\\text{r}} &= \\dfrac{237{,}3 \\times 0{,}850}{17{,}27 - 0{,}850} = 12{,}3\\ \\text{°C} \\end{aligned}$$',
      'Le mur est à 17,4 °C, au-dessus de 12,3 °C : il reste sec. Le linteau est à 10,8 °C, sous le point de rosée : la vapeur s\'y condense et les moisissures s\'y développent.',
      'À la limite, la pression de vapeur de l\'air vaut 1 296 Pa :$$HR = \\dfrac{1296}{2198} \\times 100 = 59\\ \\%$$',
      'Pour la construction : isoler le linteau, si possible en continuité avec l\'isolation du mur.<br/><br/>Pour l\'usage : vérifier la ventilation, déboucher les entrées d\'air et chauffer régulièrement la chambre.'
    ],
    finalAnswer: 'Le linteau est un pont thermique : sa surface, à 10,8 °C, passe sous le point de rosée de 12,3 °C. Le mur, à 17,4 °C, n\'est pas concerné. Il faut isoler le linteau et garder une humidité relative inférieure à 59 %.'
  }
});
