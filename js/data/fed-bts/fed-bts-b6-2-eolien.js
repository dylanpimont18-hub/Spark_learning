/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b6-2-eolien.js
   Génie climatique : éolien
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b6-2-eolien',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Éolien',
  subtitle: 'Puissance du vent, limite de Betz et énergie produite',
  keywords: ['Éolienne', 'Limite de Betz', 'Coefficient de puissance', 'Vitesse du vent', 'Facteur de charge'],

  cours: {
    intro: 'Une commune compare deux terrains pour installer une éolienne. Sur le premier, le vent souffle souvent à 6 m/s. Sur le second, à 9 m/s.<br/><br/>L\'écart paraît modeste. Pourtant, il change complètement l\'intérêt du projet : la puissance du vent dépend du <strong>cube</strong> de sa vitesse.',
    principe: 'L\'air en mouvement possède de l\'énergie cinétique. Les pales en captent une partie et font tourner le <strong>rotor</strong>. Une génératrice transforme cette énergie mécanique en électricité.<br/><br/>La puissance du vent qui traverse le rotor dépend de trois grandeurs : la masse volumique de l\'air, la surface balayée par les pales et la vitesse du vent. Si la vitesse double, il passe deux fois plus d\'air par seconde, et chaque kilogramme d\'air porte quatre fois plus d\'énergie. La puissance est donc multipliée par 8.<br/><br/><strong>Limite de Betz.</strong> Une éolienne ne peut pas capter toute cette puissance : l\'air s\'arrêterait derrière le rotor et bloquerait l\'écoulement. Le maximum théorique est de 16/27, soit 59,3 %.<br/><br/><strong>Fonctionnement réel.</strong> Une grande éolienne démarre vers 3 m/s. Elle atteint sa puissance nominale vers 12 à 15 m/s, puis limite sa puissance en orientant ses pales. Elle s\'arrête par sécurité vers 25 m/s.',
    diagram: {
      title: 'La puissance du vent selon sa vitesse',
      svg: `
        <svg viewBox="0 0 360 244" role="img" aria-labelledby="eo-t eo-d">
          <title id="eo-t">Puissance du vent par mètre carré de rotor selon la vitesse</title>
          <desc id="eo-d">Courbe de la puissance disponible, en watts par mètre carré, selon la vitesse du vent en mètres par seconde. Elle vaut 77 à 5 m/s et 613 à 10 m/s. Une courbe en pointillés, plus basse, montre le maximum récupérable selon Betz.</desc>
          <path class="axe" d="M40 20V206H350"/>
          <path class="trait" d="M40 206L88 205.200L112 203.400L136 199.700L160 193.700L184 184.800L208 172.400L232 155.800L256 134.600L280 108L304 75.600L328 36.700"/>
          <path class="pointille" d="M40 206L112 204.400L136 202.300L160 198.700L184 193.500L208 186.100L232 176.300L256 163.600L280 147.900L304 128.700L328 105.700"/>
          <path class="trait-doux" d="M160 202V210M280 202V210"/>
          <circle class="point" cx="160" cy="193.700" r="4.500"/>
          <circle class="point" cx="280" cy="108" r="4.500"/>
          <text class="texte" x="158" y="180" font-size="13" text-anchor="end">77 W/m²</text>
          <text class="texte" x="268" y="102" font-size="13" text-anchor="end">613 W/m²</text>
          <text class="accent" x="308" y="34" font-size="13" text-anchor="end">Vent disponible</text>
          <text class="texte-doux" x="352" y="172" font-size="13" text-anchor="end">Limite</text>
          <text class="texte-doux" x="352" y="188" font-size="13" text-anchor="end">de Betz</text>
          <text class="texte-doux" x="160" y="224" font-size="13" text-anchor="middle">5 m/s</text>
          <text class="texte-doux" x="280" y="224" font-size="13" text-anchor="middle">10 m/s</text>
          <text class="texte-doux" x="48" y="26" font-size="13">Puissance par m²</text>
          <text class="texte-doux" x="352" y="240" font-size="13" text-anchor="end">Vitesse du vent</text>
        </svg>`,
      caption: 'Quand la vitesse passe de 5 à 10 m/s, la puissance du vent est multipliée par 8.'
    },
    definitions: [
      { term: 'Surface balayée $S$', def: 'Aire du disque décrit par les pales, en m². Pour un rotor à axe horizontal de diamètre $D$ : $S = \\pi \\times \\dfrac{D^2}{4}$.' },
      { term: 'Puissance disponible $P_{\\text{vent}}$', def: 'Puissance cinétique du vent qui traverse la surface balayée, en watts (W).' },
      { term: 'Coefficient de puissance $C_p$', def: 'Rapport entre la puissance captée par le rotor et la puissance disponible. Il reste toujours inférieur à 0,593. Pour une grande éolienne : 0,35 à 0,45 dans une large plage de vent.' },
      { term: 'Limite de Betz', def: 'Valeur maximale théorique du coefficient de puissance, égale à $\\dfrac{16}{27} \\approx 0{,}593$. Aucune éolienne placée librement dans le vent ne peut la dépasser.' },
      { term: 'Puissance nominale $P_{\\text{n}}$', def: 'Puissance électrique maximale que la machine fournit en continu, atteinte lorsque le vent est assez fort.' },
      { term: 'Facteur de charge $F_c$', def: 'Rapport entre l\'énergie produite en un an et celle que la machine produirait en tournant toute l\'année à sa puissance nominale. Pour une éolienne terrestre en France, il est souvent compris entre 20 et 30 %.' }
    ],
    formulas: [
      { tex: 'P_{\\text{vent}} = \\dfrac{1}{2} \\times \\rho \\times S \\times v^3', legende: '$P_{\\text{vent}}$ : puissance disponible (W)<br/>$\\rho$ : masse volumique de l\'air (1,225 kg/m³ à 15 °C, au niveau de la mer)<br/>$S$ : surface balayée (m²)<br/>$v$ : vitesse du vent (m/s)' },
      { tex: 'P = C_p \\times P_{\\text{vent}}', legende: '$P$ : puissance captée par le rotor (W)<br/>$C_p$ : coefficient de puissance (sans unité, inférieur à 0,593)<br/>La puissance électrique est un peu plus faible, à cause des pertes de la transmission et de la génératrice.' },
      { tex: 'E = P_{\\text{n}} \\times 8\\,760 \\times F_c', legende: '$E$ : énergie produite en un an (kWh)<br/>$P_{\\text{n}}$ : puissance nominale (kW)<br/>8 760 : nombre d\'heures d\'une année<br/>$F_c$ : facteur de charge (sans unité)' }
    ],
    method: {
      title: 'Calculer la puissance captée par une éolienne',
      steps: [
        'Calculer la surface balayée à partir du diamètre, en divisant bien par 4.',
        'Exprimer la vitesse du vent en m/s. Si elle est en km/h, la diviser par 3,6.',
        'Calculer la puissance disponible, avec la vitesse au cube.',
        'Multiplier par le coefficient de puissance de la machine à cette vitesse.',
        'Vérifier que le coefficient est inférieur à 0,593 et que le résultat ne dépasse pas la puissance nominale.'
      ]
    },
    example: {
      statement: 'Le rotor d\'une éolienne a un diamètre de 80 m. Le vent souffle à 8 m/s et le coefficient de puissance est de 0,40 à cette vitesse.<br/><br/>Calculer la puissance disponible, puis la puissance captée.',
      steps: [
        'Surface balayée :$$\\begin{aligned} S &= \\pi \\times \\dfrac{D^2}{4} \\\\[8pt] S &= \\pi \\times \\dfrac{80^2}{4} = 5\\,027\\ \\text{m}^2 \\end{aligned}$$',
        'Puissance disponible :$$\\begin{aligned} P_{\\text{vent}} &= \\dfrac{1}{2} \\times \\rho \\times S \\times v^3 \\\\[8pt] P_{\\text{vent}} &= \\dfrac{1}{2} \\times 1{,}225 \\times 5\\,027 \\times 8^3 \\\\[8pt] P_{\\text{vent}} &= 1\\,576\\,000\\ \\text{W} = 1\\,576\\ \\text{kW} \\end{aligned}$$',
        'Puissance captée :$$\\begin{aligned} P &= C_p \\times P_{\\text{vent}} \\\\[8pt] P &= 0{,}40 \\times 1\\,576 = 630\\ \\text{kW} \\end{aligned}$$'
      ],
      answer: 'Le vent apporte environ 1 576 kW au rotor, qui en capte 630 kW.'
    },
    piege: '<strong>Calculer la production avec la seule vitesse moyenne du vent.</strong> À cause du cube, une heure à 4 m/s suivie d\'une heure à 12 m/s apporte 1,75 fois plus d\'énergie que deux heures à 8 m/s. La moyenne est pourtant la même. La puissance calculée à la vitesse moyenne n\'est donc pas la puissance moyenne.<br/><br/>Pour une énergie annuelle, on utilise la répartition des vitesses du site avec la courbe de puissance du constructeur, ou un facteur de charge.',
    recap: [
      'La puissance du vent est proportionnelle à la surface balayée et au cube de la vitesse.',
      'Vitesse doublée : puissance multipliée par 8. Diamètre doublé : puissance multipliée par 4.',
      'La limite de Betz, 59,3 %, est un maximum théorique. Une grande éolienne capte plutôt 35 à 45 % de la puissance du vent.',
      'L\'énergie annuelle se calcule avec la puissance nominale, les 8 760 heures de l\'année et le facteur de charge.',
      'Le choix du site compte plus qu\'une petite amélioration de la machine.'
    ]
  },

  quiz: [
    {
      q: 'La vitesse du vent passe de 4 à 8 m/s. Par combien la puissance disponible est-elle multipliée ?',
      options: ['2', '4', '6', '8'],
      answer: 3,
      correction: 'La puissance dépend du cube de la vitesse : $2^3 = 8$. Répondre 4 revient à utiliser le carré, comme pour l\'énergie cinétique d\'une masse donnée. Ici, la masse d\'air qui passe chaque seconde double aussi.'
    },
    {
      q: 'Que signifie la limite de Betz ?',
      options: [
        'Une éolienne s\'arrête dès que le vent dépasse 59,3 km/h',
        'Un rotor capte au mieux 59,3 % de la puissance du vent',
        'Une éolienne fonctionne en moyenne 59,3 % de l\'année',
        'Une génératrice perd 59,3 % de l\'énergie qu\'elle reçoit'
      ],
      answer: 1,
      correction: 'L\'air doit continuer à s\'écouler derrière le rotor : il garde donc une partie de son énergie. Ce plafond ne concerne ni la durée de fonctionnement, décrite par le facteur de charge, ni les pertes de la génératrice.'
    },
    {
      q: 'On remplace un rotor de 40 m de diamètre par un rotor de 80 m. Le vent et le coefficient de puissance ne changent pas. Que devient la puissance captée ?',
      options: [
        'Elle est multipliée par 4',
        'Elle est multipliée par 2',
        'Elle est multipliée par 8',
        'Elle ne change pas'
      ],
      answer: 0,
      correction: 'La surface balayée dépend du carré du diamètre : $2^2 = 4$. Le facteur 8 correspond à un doublement de la vitesse du vent, pas du diamètre.'
    },
    {
      q: 'Une fiche commerciale annonce un coefficient de puissance de 0,70 pour une petite éolienne placée librement dans le vent. Que faut-il en penser ?',
      options: [
        'C\'est courant pour une machine récente',
        'C\'est possible, mais seulement en mer',
        'C\'est impossible, car supérieur à 0,593',
        'C\'est faible, car inférieur à 0,90'
      ],
      answer: 2,
      correction: 'Aucun rotor placé librement dans le vent ne dépasse 0,593. Cette limite ne dépend ni de la technologie ni du lieu. La valeur annoncée doit être vérifiée, par exemple la surface utilisée dans le calcul.'
    },
    {
      q: 'Une éolienne de 2 000 kW a un facteur de charge de 25 %. Quelle énergie produit-elle en un an ?',
      options: ['500 MWh', '17 520 MWh', '4 380 MWh', '70 080 MWh'],
      answer: 2,
      correction: '$$\\begin{aligned} E &= 2\\,000 \\times 8\\,760 \\times 0{,}25 \\\\[8pt] E &= 4\\,380\\,000\\ \\text{kWh} \\end{aligned}$$Soit 4 380 MWh. La valeur 17 520 MWh suppose un fonctionnement à pleine puissance toute l\'année.'
    },
    {
      q: 'Pourquoi une éolienne s\'arrête-t-elle quand le vent devient très fort ?',
      options: [
        'Pour éviter des efforts dangereux sur la machine',
        'Parce que l\'air trop rapide n\'a plus d\'énergie',
        'Parce que la limite de Betz est alors dépassée',
        'Pour laisser la génératrice recharger le réseau'
      ],
      answer: 0,
      correction: 'Les efforts sur les pales et le mât augmentent fortement avec la vitesse du vent. La machine se met en sécurité, vers 25 m/s en général. Un vent rapide contient au contraire beaucoup d\'énergie.'
    },
    {
      q: 'Le bulletin météo annonce un vent de 36 km/h. Quelle vitesse faut-il utiliser dans le calcul de puissance ?',
      options: ['36 m/s', '3,6 m/s', '130 m/s', '10 m/s'],
      answer: 3,
      correction: 'On divise par 3,6 pour passer des km/h aux m/s :$$\\dfrac{36}{3{,}6} = 10\\ \\text{m/s}$$Oublier cette conversion multiplierait la puissance par environ 47, à cause du cube.'
    },
    {
      q: 'Deux sites ont le même relief, mais l\'un est en altitude, où l\'air est moins dense. À vitesse de vent égale, que devient la puissance disponible ?',
      options: [
        'Elle augmente, car l\'air oppose moins de résistance',
        'Elle diminue, car la masse d\'air est plus faible',
        'Elle ne change pas, car la vitesse est la même',
        'Elle devient nulle au-dessus du niveau de la mer'
      ],
      answer: 1,
      correction: 'La puissance est proportionnelle à la masse volumique de l\'air. Un air moins dense transporte moins d\'énergie à la même vitesse. En pratique, les sites d\'altitude peuvent rester intéressants, car ils sont souvent plus ventés.'
    }
  ],

  exercices: [
    {
      titre: 'Puissance captée par un rotor',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'une éolienne d\'un parc de la plaine champenoise', D: [70, 100], v: [6, 9] },
          { t: 'une éolienne proche du littoral breton', D: [50, 80], v: [7, 10] },
          { t: 'une éolienne de taille moyenne, sur un plateau du Massif central', D: [30, 45], v: [6, 10] }
        ]);
        const D = rand(lieu.D[0], lieu.D[1]), v = rand(lieu.v[0], lieu.v[1]), cp = randFloat(0.36, 0.44, 2);
        const S = Math.round(Math.PI * D * D / 4);
        const Pv = Math.round(0.5 * 1.225 * S * v ** 3 / 1000), P = Math.round(cp * Pv);
        return {
          statement: `Un technicien de maintenance contrôle ${lieu.t}. Le rotor a un diamètre de ${D} m. L'anémomètre indique un vent régulier de ${v} m/s et la documentation donne un coefficient de puissance de ${nb(cp, 2)} à cette vitesse.<br/><br/>Il veut comparer la puissance captée par le rotor avec celle affichée sur l'écran de contrôle. On prend 1,225 kg/m³ pour la masse volumique de l'air.<br/><br/><strong>Quelle puissance le rotor doit-il capter, en kW, arrondie à l'unité ?</strong>`,
          answer: P, tolerance: Math.max(1, 0.01 * P), unit: 'kW',
          pieges: [Pv, cp * 0.5 * 1.225 * S * v * v / 1000, 4 * P, 2 * P],
          hint: 'Calcule d\'abord la surface balayée à partir du diamètre. La puissance du vent dépend du cube de la vitesse. Termine par le coefficient de puissance.',
          solution: [
            `Surface balayée :$$S = \\pi \\times \\dfrac{${D}^2}{4} = ${S}\\ \\text{m}^2$$`,
            `Puissance disponible :$$\\begin{aligned} P_{\\text{vent}} &= \\dfrac{1}{2} \\times 1{,}225 \\times ${S} \\times ${v}^3 \\\\[8pt] P_{\\text{vent}} &= ${Pv}\\ \\text{kW} \\end{aligned}$$`,
            `Puissance captée :$$\\begin{aligned} P &= C_p \\times P_{\\text{vent}} \\\\[8pt] P &= ${fr(cp, 2)} \\times ${Pv} = ${P}\\ \\text{kW} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Énergie produite en une année',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Une coopérative d\'habitants finance une éolienne terrestre', p: [2000, 4200], f: [22, 30] },
          { t: 'Un exploitant prépare le bilan d\'une éolienne installée en mer', p: [6000, 8000], f: [38, 45] },
          { t: 'Un agriculteur étudie une éolienne de taille moyenne pour sa ferme', p: [100, 250], f: [18, 25] }
        ]);
        const p = 50 * rand(cas.p[0] / 50, cas.p[1] / 50), f = rand(cas.f[0], cas.f[1]);
        const E = Math.round(p * 8760 * f / 100 / 1000);
        return {
          statement: `${cas.t}. La machine a une puissance nominale de ${nb(p)} kW. D'après l'étude de vent, son facteur de charge sera de ${f} %.<br/><br/>Il faut estimer l'énergie produite pour prévoir les recettes.<br/><br/><strong>Quelle énergie sera produite en une année de 8 760 heures, en MWh, arrondie à l'unité ?</strong>`,
          answer: E, tolerance: Math.max(1, 0.005 * E), unit: 'MWh',
          pieges: [p * 8.76, p * f / 100, E * 1000],
          hint: 'Calcule l\'énergie que la machine produirait en tournant toute l\'année à sa puissance nominale, puis applique le facteur de charge. Il faut 1 000 kWh pour faire 1 MWh.',
          solution: [
            `Énergie annuelle :$$\\begin{aligned} E &= P_{\\text{n}} \\times 8\\,760 \\times F_c \\\\[8pt] E &= ${p} \\times 8\\,760 \\times ${fr(f / 100, 2)} \\\\[8pt] E &= ${Math.round(p * 8760 * f / 100)}\\ \\text{kWh} \\end{aligned}$$`,
            `Conversion en mégawattheures :$$E = ${E}\\ \\text{MWh}$$`
          ]
        };
      }
    },
    {
      titre: 'Choisir entre un rotor plus grand et un site plus venté',
      type: 'libre',
      source: null,
      enonce: 'Un développeur étudie une éolienne avec un rotor de 90 m de diamètre, sous un vent de 7 m/s. Il peut améliorer son projet de deux façons : choisir un rotor de 99 m, ou déplacer la machine sur une crête où le vent souffle à 7,7 m/s.<br/><br/>Dans les deux cas, la grandeur modifiée augmente de 10 %. Le coefficient de puissance ne change pas.<br/><br/><strong>1. De combien la puissance augmente-t-elle avec le grand rotor ?<br/>2. De combien augmente-t-elle sur la crête ?<br/>3. Quelle solution apporte le plus ? Cite deux points à vérifier avant de choisir.</strong>',
      correction: [
        '<strong>1.</strong> La puissance dépend du carré du diamètre :$$\\left(\\dfrac{99}{90}\\right)^2 = 1{,}1^2 = 1{,}21$$Elle augmente de 21 %.',
        '<strong>2.</strong> La puissance dépend du cube de la vitesse :$$\\left(\\dfrac{7{,}7}{7}\\right)^3 = 1{,}1^3 = 1{,}331$$Elle augmente d\'environ 33 %.',
        '<strong>3.</strong> À augmentation égale, la vitesse du vent apporte plus que le diamètre.<br/><br/>Avant de choisir, il faut vérifier par exemple l\'accès au site et le raccordement au réseau, la distance aux habitations et le bruit, ou la mesure du vent sur une année entière.'
      ]
    },
    {
      titre: 'Répondre à un client séduit par une petite éolienne',
      type: 'libre',
      source: null,
      enonce: 'Un particulier veut poser une petite éolienne sur le pignon de sa maison, en ville. Son rotor a un diamètre de 2 m. Le vendeur lui annonce 1 kW. Le vent mesuré au niveau du toit est de 4 m/s et le coefficient de puissance de la machine est de 0,30. On prend 1,225 kg/m³ pour la masse volumique de l\'air.<br/><br/><strong>1. Quelle puissance le rotor capte-t-il avec un vent de 4 m/s ?<br/>2. Pourquoi le vendeur peut-il quand même annoncer 1 kW ?<br/>3. Quel conseil donnes-tu au client ?</strong>',
      correction: [
        '<strong>1.</strong> Surface balayée :$$S = \\pi \\times \\dfrac{2^2}{4} = 3{,}14\\ \\text{m}^2$$Puissance disponible :$$\\begin{aligned} P_{\\text{vent}} &= \\dfrac{1}{2} \\times 1{,}225 \\times 3{,}14 \\times 4^3 \\\\[8pt] P_{\\text{vent}} &= 123\\ \\text{W} \\end{aligned}$$Puissance captée :$$P = 0{,}30 \\times 123 = 37\\ \\text{W}$$',
        '<strong>2.</strong> La puissance annoncée est la puissance nominale. Elle est atteinte avec un vent fort, vers 12 m/s : la vitesse est alors trois fois plus grande et la puissance 27 fois plus élevée, soit environ 1 kW.',
        '<strong>3.</strong> Ce projet n\'est pas intéressant. En ville, le vent est faible et perturbé par les bâtiments, et les vibrations peuvent se transmettre à la maison.<br/><br/>Il vaut mieux mesurer le vent avant tout achat, ou étudier des panneaux photovoltaïques sur la toiture.'
      ]
    }
  ],

  probleme: {
    context: 'Une communauté de communes compare deux sites pour la même éolienne. Son rotor a un diamètre de 70 m et son coefficient de puissance est de 0,42. Sa puissance nominale est de 1 500 kW.<br/><br/>Un jour de mesures, le vent souffle régulièrement à 6 m/s sur le site A et à 9 m/s sur le site B. L\'étude de vent, faite sur une année, donne un facteur de charge de 17 % sur le site A et de 31 % sur le site B. On prend 1,225 kg/m³ pour la masse volumique de l\'air.',
    tasks: [
      'Calculer la surface balayée par le rotor.',
      'Calculer la puissance captée sur chaque site, le jour des mesures.',
      'Calculer le rapport entre ces deux puissances, puis le retrouver avec les seules vitesses de vent.',
      'Calculer l\'énergie produite en une année sur chaque site.',
      'Conclure pour les élus. Expliquer pourquoi le rapport des énergies annuelles n\'est pas égal au rapport des puissances du jour de mesure.'
    ],
    solutions: [
      'Surface balayée :$$S = \\pi \\times \\dfrac{70^2}{4} = 3\\,848\\ \\text{m}^2$$',
      'Site A :$$\\begin{aligned} P_{\\text{vent}} &= \\dfrac{1}{2} \\times 1{,}225 \\times 3\\,848 \\times 6^3 \\\\[8pt] P_{\\text{vent}} &= 509\\ \\text{kW} \\\\[8pt] P_A &= 0{,}42 \\times 509 = 214\\ \\text{kW} \\end{aligned}$$Site B :$$\\begin{aligned} P_{\\text{vent}} &= \\dfrac{1}{2} \\times 1{,}225 \\times 3\\,848 \\times 9^3 \\\\[8pt] P_{\\text{vent}} &= 1\\,718\\ \\text{kW} \\\\[8pt] P_B &= 0{,}42 \\times 1\\,718 = 722\\ \\text{kW} \\end{aligned}$$',
      'Rapport des puissances :$$\\dfrac{722}{214} = 3{,}37$$Avec les vitesses :$$\\left(\\dfrac{9}{6}\\right)^3 = 1{,}5^3 = 3{,}375$$Les deux résultats sont cohérents.',
      'Site A :$$\\begin{aligned} E_A &= 1\\,500 \\times 8\\,760 \\times 0{,}17 \\\\[8pt] E_A &= 2\\,234\\ \\text{MWh} \\end{aligned}$$Site B :$$\\begin{aligned} E_B &= 1\\,500 \\times 8\\,760 \\times 0{,}31 \\\\[8pt] E_B &= 4\\,073\\ \\text{MWh} \\end{aligned}$$',
      'Le site B produit environ 1,8 fois plus d\'énergie en une année : il est à retenir, si les autres contraintes sont respectées.<br/><br/>Le rapport annuel est plus faible, car le vent change sans cesse. Par vent fort, la machine limite sa puissance à 1 500 kW sur les deux sites. Le jour de mesure ne représente donc pas toute l\'année.'
    ],
    finalAnswer: 'Le site B est le plus favorable : 4 073 MWh par an contre 2 234 MWh sur le site A, avec la même machine.'
  }
});
