/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b5-1-compresseurs-volumetriques.js
   Génie climatique : compresseurs volumétriques
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b5-1-compresseurs-volumetriques',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Compresseurs volumétriques',
  subtitle: 'Piston, scroll et vis : cylindrée, débit et puissance frigorifique',
  keywords: ['Compresseur à piston', 'Scroll', 'Compresseur à vis', 'Cylindrée', 'Rendement volumétrique', 'Taux de compression'],

  cours: {
    intro: 'Par une nuit très froide, une pompe à chaleur chauffe moins qu\'en automne. Son compresseur tourne pourtant à la même vitesse.<br/><br/>L\'explication est dans la quantité de fluide frigorigène aspirée à chaque tour. C\'est elle qui fixe la puissance de la machine.',
    principe: 'Un compresseur volumétrique enferme un volume de vapeur, puis réduit ce volume : la pression monte.<br/><br/><strong>Trois technologies.</strong> Dans le compresseur à piston, un piston va et vient dans un cylindre. Dans le scroll, une spirale mobile tourne contre une spirale fixe et pousse des poches de gaz vers le centre. Dans le compresseur à vis, deux rotors hélicoïdaux s\'emboîtent ; il équipe surtout les fortes puissances.<br/><br/><strong>Volume mort.</strong> Le piston ne peut pas toucher le fond du cylindre. Un peu de gaz comprimé y reste. Quand le piston redescend, ce gaz se détend d\'abord et prend la place d\'une partie du gaz neuf. Le débit réel est donc plus petit que le débit balayé.<br/><br/><strong>Effet du taux de compression.</strong> Plus l\'écart entre la haute et la basse pression est grand, plus le gaz resté dans le volume mort prend de place en se détendant. Le rendement volumétrique baisse. Le scroll et la vis, presque sans volume mort, y sont moins sensibles : leurs pertes viennent surtout des fuites internes.<br/><br/><strong>Lubrification et réglage.</strong> L\'huile réduit les frottements et améliore l\'étanchéité ; une partie circule avec le fluide et doit revenir au compresseur. La puissance se règle en arrêtant des compresseurs montés en parallèle, ou en faisant varier la vitesse de rotation.',
    diagram: {
      title: 'Le volume mort d\'un compresseur à piston',
      svg: `
        <svg viewBox="0 0 360 260" role="img" aria-labelledby="cv-t cv-d">
          <title id="cv-t">Compresseur à piston en fin d'aspiration et en fin de refoulement</title>
          <desc id="cv-d">Deux coupes du même cylindre. À gauche, le piston est en bas et le cylindre est rempli de vapeur à basse pression. À droite, le piston est en haut : il reste un petit volume de gaz à haute pression sous la culasse, le volume mort.</desc>
          <path class="trait" d="M40 200V50H58M78 50H92M112 50H130V200"/>
          <path class="froid" d="M68 20V74M63 66L68 74L73 66"/>
          <path class="trait" d="M90 53H114"/>
          <path class="trait" d="M42 150H128V176H42ZM85 176V212"/>
          <text class="texte" x="85" y="108" font-size="13" text-anchor="middle">Vapeur</text>
          <text class="texte" x="85" y="125" font-size="13" text-anchor="middle">aspirée</text>
          <text class="texte-doux" x="60" y="30" font-size="13" text-anchor="end">BP</text>
          <text class="texte" x="85" y="234" font-size="13" text-anchor="middle">Piston en bas :</text>
          <text class="texte" x="85" y="251" font-size="13" text-anchor="middle">aspiration finie</text>
          <path class="trait" d="M200 200V50H218M238 50H252M272 50H290V200"/>
          <path class="chaud" d="M262 58V20M257 28L262 20L267 28"/>
          <path class="trait" d="M216 53H240"/>
          <path class="trait" d="M202 66H288V92H202ZM245 92V212"/>
          <path class="pointille" d="M202 176H288"/>
          <path class="trait-doux" d="M292 58H306M270 96V174M266 104L270 96L274 104M266 166L270 174L274 166"/>
          <text class="accent" x="309" y="55" font-size="13">Volume</text>
          <text class="accent" x="309" y="72" font-size="13">mort</text>
          <text class="texte-doux" x="271" y="30" font-size="13">HP</text>
          <text class="texte" x="298" y="152" font-size="13">Course</text>
          <text class="texte" x="245" y="234" font-size="13" text-anchor="middle">Piston en haut :</text>
          <text class="texte" x="245" y="251" font-size="13" text-anchor="middle">refoulement fini</text>
        </svg>`,
      caption: 'En fin de refoulement, un peu de gaz à haute pression reste dans le volume mort et réduit l\'aspiration suivante.'
    },
    definitions: [
      { term: 'Cylindrée $V_s$', def: 'Volume balayé par le compresseur pendant un tour, en cm³. Elle est fixée par sa géométrie.' },
      { term: 'Débit balayé $q_{\\text{th}}$', def: 'Débit que le compresseur aspirerait si tout le volume balayé se remplissait de vapeur neuve.' },
      { term: 'Volume mort', def: 'Volume qui reste entre le piston et le fond du cylindre en fin de refoulement. On l\'appelle aussi espace nuisible.' },
      { term: 'Rendement volumétrique $\\eta_v$', def: 'Rapport entre le débit réellement aspiré et le débit balayé. Il ne dit rien des pertes du moteur.' },
      { term: 'Taux de compression $\\tau$', def: 'Rapport entre la haute et la basse pression, toutes deux en pression absolue.' },
      { term: 'Volume massique $v_{\\text{asp}}$', def: 'Volume occupé par 1 kg de vapeur à l\'aspiration, en m³/kg. Il augmente quand la basse pression diminue.' }
    ],
    formulas: [
      { tex: 'q_{\\text{th}} = V_s \\times N', legende: '$q_{\\text{th}}$ : débit balayé (m³/h)<br/>$V_s$ : cylindrée (m³ par tour)<br/>$N$ : vitesse de rotation (tours par heure)<br/>1 cm³ vaut $10^{-6}$ m³ ; 1 tr/min vaut 60 tours par heure' },
      { tex: 'q_{\\text{réel}} = \\eta_v \\times q_{\\text{th}}', legende: '$q_{\\text{réel}}$ : débit réellement aspiré (m³/h)<br/>$\\eta_v$ : rendement volumétrique, sans unité' },
      { tex: '\\tau = \\dfrac{p_{\\text{HP}}}{p_{\\text{BP}}}', legende: '$p_{\\text{HP}}$, $p_{\\text{BP}}$ : haute et basse pressions absolues (bar)<br/>Pression absolue = pression lue au manomètre + 1 bar environ' },
      { tex: '\\Phi_0 = q_m \\times \\Delta h_0 \\qquad q_m = \\dfrac{q_{\\text{réel}}}{v_{\\text{asp}}}', legende: '$\\Phi_0$ : puissance frigorifique (kW)<br/>$q_m$ : débit massique de fluide (kg/s), avec $q_{\\text{réel}}$ en m³/s<br/>$\\Delta h_0$ : variation d\'enthalpie du fluide dans l\'évaporateur (kJ/kg)<br/>$v_{\\text{asp}}$ : volume massique à l\'aspiration (m³/kg)' }
    ],
    method: {
      title: 'Passer de la cylindrée à la puissance frigorifique',
      steps: [
        'Relever la cylindrée et la vitesse de rotation, puis calculer le débit balayé en m³/h.',
        'Calculer le taux de compression avec les pressions absolues.',
        'Lire le rendement volumétrique du constructeur pour ce taux de compression et calculer le débit réel.',
        'Diviser le débit réel, en m³/s, par le volume massique à l\'aspiration pour obtenir le débit massique.',
        'Multiplier par la variation d\'enthalpie dans l\'évaporateur pour obtenir la puissance frigorifique.'
      ]
    },
    example: {
      statement: 'Un compresseur à piston a une cylindrée de 50 cm³ et tourne à 1 450 tr/min. À son point de fonctionnement, son rendement volumétrique vaut 0,82.<br/><br/>La vapeur aspirée a un volume massique de 0,070 m³/kg. L\'enthalpie du fluide augmente de 150 kJ/kg dans l\'évaporateur. Calculer la puissance frigorifique.',
      steps: [
        'Débit balayé :$$\\begin{aligned} q_{\\text{th}} &= 50 \\times 10^{-6} \\times 1450 \\times 60 \\\\[4pt] q_{\\text{th}} &= 4{,}35\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
        'Débit réel :$$q_{\\text{réel}} = 0{,}82 \\times 4{,}35 = 3{,}57\\ \\text{m}^3\\text{/h}$$',
        'Débit massique :$$q_m = \\dfrac{3{,}57}{3600 \\times 0{,}070} = 0{,}0142\\ \\text{kg/s}$$',
        'Puissance frigorifique :$$\\Phi_0 = 0{,}0142 \\times 150 = 2{,}1\\ \\text{kW}$$'
      ],
      answer: 'Le compresseur aspire réellement 3,57 m³/h et la machine produit environ 2,1 kW de froid. Les 18 % de débit perdus viennent du volume mort, des fuites internes et de l\'échauffement du gaz aspiré.'
    },
    piege: '<strong>Calculer le taux de compression avec les pressions lues aux manomètres.</strong> Les manomètres de frigoriste indiquent la pression au-dessus de la pression atmosphérique. Il faut ajouter environ 1 bar à chaque valeur avant de faire le rapport.<br/><br/>Avec 2 bar et 8 bar lus, le taux de compression vaut 9 divisé par 3, soit 3, et non 4.',
    recap: [
      'Le piston, le scroll et la vis compriment la vapeur en réduisant le volume où elle est enfermée.',
      'Le débit balayé dépend de la cylindrée et de la vitesse ; le débit réel est plus petit.',
      'Quand le taux de compression augmente, le rendement volumétrique diminue.',
      'Quand la basse pression baisse, la vapeur est aussi moins dense : la masse aspirée chute, donc la puissance frigorifique aussi.',
      'La puissance s\'adapte par étages, avec plusieurs compresseurs, ou en continu, avec un variateur de vitesse.'
    ]
  },

  quiz: [
    {
      q: 'Dans un compresseur à piston, que fait le gaz resté dans le volume mort quand le piston redescend ?',
      options: [
        'Il part aussitôt vers le condenseur par le clapet de refoulement',
        'Il se condense et lubrifie les parois froides du cylindre',
        'Il se détend et retarde l\'arrivée de la vapeur neuve',
        'Il repart vers l\'évaporateur par le clapet d\'aspiration'
      ],
      answer: 2,
      correction: 'Ce gaz est à haute pression : il se détend d\'abord et occupe une partie de la course. Le clapet d\'aspiration ne s\'ouvre que lorsque la pression passe sous la basse pression, donc plus tard.'
    },
    {
      q: 'Un compresseur a une cylindrée de 100 cm³ et tourne à 3 000 tr/min. Quel est son débit balayé ?',
      options: ['18 m³/h', '0,3 m³/h', '300 m³/h', '5 m³/h'],
      answer: 0,
      correction: 'On passe en m³ et en tours par heure :$$100 \\times 10^{-6} \\times 3000 \\times 60 = 18\\ \\text{m}^3\\text{/h}$$Sans le facteur 60, on obtient 0,3 : c\'est le débit en m³ par minute.'
    },
    {
      q: 'Le manomètre basse pression indique 3 bar et le manomètre haute pression 15 bar. Quel est le taux de compression ?',
      options: ['5', '4', '12', '3,75'],
      answer: 1,
      correction: 'On ajoute 1 bar pour obtenir les pressions absolues :$$\\tau = \\dfrac{15 + 1}{3 + 1} = 4$$Le rapport direct des valeurs lues donne 5, et leur différence 12.'
    },
    {
      q: 'Par grand froid, la basse pression d\'une pompe à chaleur air/eau diminue. Quel est l\'effet sur la masse de fluide aspirée à chaque tour ?',
      options: [
        'Elle augmente, car le taux de compression est plus élevé',
        'Elle ne change pas, car la cylindrée est la même',
        'Elle augmente, car la vapeur aspirée est plus dense',
        'Elle diminue, car la vapeur aspirée est moins dense'
      ],
      answer: 3,
      correction: 'Deux effets s\'ajoutent : le rendement volumétrique baisse et la vapeur est moins dense. La cylindrée fixe un volume, pas une masse : c\'est la confusion à éviter.'
    },
    {
      q: 'Quel compresseur utilise une spirale mobile qui tourne contre une spirale fixe ?',
      options: ['Le compresseur à vis', 'Le compresseur scroll', 'Le compresseur à piston', 'Le compresseur centrifuge'],
      answer: 1,
      correction: 'Le scroll pousse des poches de gaz de plus en plus petites vers le centre de ses spirales. La vis utilise deux rotors hélicoïdaux emboîtés, d\'où une confusion fréquente.'
    },
    {
      q: 'Un compresseur a un rendement volumétrique de 0,80. Que signifie cette valeur ?',
      options: [
        'Le moteur transforme 80 % de l\'électricité en travail',
        'La machine produit 80 % de sa puissance frigorifique nominale',
        'Le débit aspiré vaut 80 % du débit balayé',
        'Le volume mort représente 80 % de la cylindrée'
      ],
      answer: 2,
      correction: 'Le rendement volumétrique compare deux débits : le débit réel et le débit balayé. Le rendement du moteur est une autre grandeur, qui compare des puissances.'
    },
    {
      q: 'Une machine frigorifique a deux compresseurs scroll identiques en parallèle, à vitesse fixe. Quels niveaux de puissance peut-elle fournir ?',
      options: [
        '0 %, 50 % ou 100 %',
        'Toute valeur de 0 à 100 %',
        '0 % ou 100 % seulement',
        '0 %, 25 %, 50 % ou 100 %'
      ],
      answer: 0,
      correction: 'Chaque compresseur est soit arrêté, soit en marche à pleine puissance : aucun, un ou deux compresseurs. Pour régler toutes les valeurs intermédiaires, il faut un variateur de vitesse.'
    },
    {
      q: 'Pourquoi l\'huile entraînée par le fluide frigorigène doit-elle revenir au compresseur ?',
      options: [
        'Pour augmenter le volume mort au fond du cylindre',
        'Pour refroidir le condenseur en période de forte chaleur',
        'Pour abaisser la pression mesurée à l\'aspiration',
        'Pour éviter que les pièces mobiles tournent à sec'
      ],
      answer: 3,
      correction: 'L\'huile réduit les frottements et améliore l\'étanchéité. Si elle s\'accumule dans l\'évaporateur, le compresseur en manque et s\'use très vite, et l\'échange de chaleur se dégrade.'
    },
    {
      q: 'On double la vitesse de rotation d\'un compresseur sans changer les pressions. Que devient le débit balayé ?',
      options: [
        'Il double',
        'Il est multiplié par quatre',
        'Il reste le même',
        'Il est divisé par deux'
      ],
      answer: 0,
      correction: 'Le débit balayé est le produit de la cylindrée par la vitesse : il est proportionnel à la vitesse. C\'est le principe des compresseurs à vitesse variable. La cylindrée, elle, reste la même.'
    }
  ],

  exercices: [
    {
      titre: 'Débit réel d\'un compresseur',
      source: null,
      generate() {
        const c = pick([
          { t: 'le compresseur à piston d\'une chambre froide de boucherie', v: [30, 90], n: 1450, e: [0.68, 0.82] },
          { t: 'le compresseur scroll d\'une pompe à chaleur de pavillon', v: [35, 70], n: 2900, e: [0.88, 0.96] },
          { t: 'le compresseur hermétique d\'une vitrine réfrigérée', v: [10, 25], n: 2900, e: [0.65, 0.8] }
        ]);
        const vs = rand(c.v[0], c.v[1]), e = randFloat(c.e[0], c.e[1], 2);
        const qth = parseFloat((vs * 1e-6 * c.n * 60).toFixed(2));
        const q = parseFloat((e * qth).toFixed(2));
        return {
          statement: `Un frigoriste vérifie les performances d'une machine. Il s'agit ici de contrôler ${c.t}. La plaque indique une cylindrée de ${vs} cm³ et une vitesse de ${nb(c.n)} tr/min. Aux pressions relevées, le constructeur donne un rendement volumétrique de ${nb(e, 2)}.<br/><br/><strong>Quel est le débit de vapeur réellement aspiré, en m³/h, arrondi au centième ?</strong>`,
          answer: q, tolerance: Math.max(0.02, 0.01 * q), unit: 'm³/h',
          pieges: [qth, qth / e, q / 60],
          hint: 'Transforme les cm³ en m³ et les tours par minute en tours par heure. Le débit réel est plus petit que le débit balayé.',
          solution: [
            `Débit balayé :$$\\begin{aligned} q_{\\text{th}} &= V_s \\times N \\\\[4pt] q_{\\text{th}} &= ${vs} \\times 10^{-6} \\times ${c.n} \\times 60 \\\\[4pt] q_{\\text{th}} &= ${fr(qth, 2)}\\ \\text{m}^3\\text{/h} \\end{aligned}$$`,
            `Débit réel :$$q_{\\text{réel}} = ${fr(e, 2)} \\times ${fr(qth, 2)} = ${fr(q, 2)}\\ \\text{m}^3\\text{/h}$$`
          ]
        };
      }
    },
    {
      titre: 'Taux de compression au manomètre',
      source: null,
      generate() {
        const c = pick([
          { t: 'une chambre froide au R134a', b: [1.2, 2.2], h: [8, 11] },
          { t: 'une pompe à chaleur au R410A', b: [5, 8], h: [23, 29] },
          { t: 'un petit groupe d\'eau glacée au R290', b: [3.5, 4.5], h: [12, 16] }
        ]);
        let b, h, r;
        do {
          b = randFloat(c.b[0], c.b[1], 1); h = randFloat(c.h[0], c.h[1], 1);
          r = parseFloat(((h + 1) / (b + 1)).toFixed(2));
        } while (Math.abs(h / b - r) < 0.15);
        return {
          statement: `Inès raccorde ses manomètres sur ${c.t}. Elle lit ${nb(b, 1)} bar à l'aspiration du compresseur et ${nb(h, 1)} bar au refoulement. Les manomètres indiquent zéro à l'air libre. On prend 1 bar pour la pression atmosphérique.<br/><br/>Elle cherche le taux de compression pour lire le rendement volumétrique sur la courbe du constructeur.<br/><br/><strong>Quel est le taux de compression, arrondi au centième ?</strong>`,
          answer: r, tolerance: 0.04, unit: '',
          pieges: [h / b, h - b, (h + 1) / b],
          hint: 'Un manomètre qui indique zéro à l\'air libre donne une pression relative. Le taux de compression demande des pressions absolues.',
          solution: [
            `Pressions absolues :$$\\begin{aligned} p_{\\text{BP}} &= ${fr(b, 1)} + 1 = ${fr(b + 1, 1)}\\ \\text{bar} \\\\[4pt] p_{\\text{HP}} &= ${fr(h, 1)} + 1 = ${fr(h + 1, 1)}\\ \\text{bar} \\end{aligned}$$`,
            `Taux de compression :$$\\tau = \\dfrac{${fr(h + 1, 1)}}{${fr(b + 1, 1)}} = ${fr(r, 2)}$$`
          ]
        };
      }
    },
    {
      titre: 'Puissance frigorifique d\'une machine',
      source: null,
      generate() {
        const c = pick([
          { t: 'une vitrine de fromager au R134a', q: [5, 14], v: 0.1, d: [142, 152] },
          { t: 'une pompe à chaleur de pavillon au R410A', q: [6, 12], v: 0.034, d: [152, 164] },
          { t: 'un groupe de laiterie au R290', q: [15, 30], v: 0.115, d: [265, 285] }
        ]);
        const q = randFloat(c.q[0], c.q[1], 1), d = rand(c.d[0], c.d[1]);
        const qm = parseFloat((q / 3600 / c.v).toFixed(4));
        const p = parseFloat((qm * d).toFixed(1));
        return {
          statement: `Le compresseur équipe ${c.t}. Il aspire réellement ${nb(q, 1)} m³/h de vapeur. Dans l'état d'aspiration, le volume massique du fluide vaut ${nb(c.v, 3)} m³/kg. Le diagramme enthalpique montre que le fluide gagne ${d} kJ/kg en traversant l'évaporateur.<br/><br/>Le client veut savoir si la machine couvre ses besoins de froid.<br/><br/><strong>Quelle est la puissance frigorifique, en kW, arrondie au dixième ?</strong>`,
          answer: p, tolerance: Math.max(0.08, 0.012 * p), unit: 'kW',
          pieges: [q / 3600 * d, q / 3600 * c.v * d, qm * d * 3.6],
          hint: 'Il faut d\'abord un débit massique. Convertis le débit volumique en m³/s, puis divise par le volume massique.',
          solution: [
            `Débit massique de fluide :$$\\begin{aligned} q_m &= \\dfrac{q_{\\text{réel}}}{3600 \\times v_{\\text{asp}}} \\\\[8pt] q_m &= \\dfrac{${fr(q, 1)}}{3600 \\times ${fr(c.v, 3)}} \\\\[8pt] q_m &= ${fr(qm, 4)}\\ \\text{kg/s} \\end{aligned}$$`,
            `Puissance frigorifique :$$\\begin{aligned} \\Phi_0 &= q_m \\times \\Delta h_0 \\\\[4pt] \\Phi_0 &= ${fr(qm, 4)} \\times ${d} = ${fr(p, 1)}\\ \\text{kW} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Régler la puissance de deux compresseurs scroll',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2018',
      enonce: 'La pompe à chaleur d\'une piscine produit du froid avec deux compresseurs scroll identiques. Leurs moteurs démarrent en direct. La régulation propose trois niveaux : 100 %, 50 % et 0 %. La puissance frigorifique totale est de 76 kW.<br/><br/><strong>1. Explique le principe de cette régulation.<br/>2. Le besoin de froid est de 50 kW pendant une heure. Comment la machine va-t-elle le couvrir, et quel inconvénient cela présente-t-il ?<br/>3. Propose une autre solution de régulation et donne son avantage.</strong>',
      correction: [
        '<strong>1.</strong> Les deux compresseurs sont en parallèle et fonctionnent en tout ou rien. Selon le besoin, la régulation met en marche zéro, un ou deux compresseurs, l\'un après l\'autre : c\'est une régulation en cascade.',
        '<strong>2.</strong> Un compresseur fournit la moitié de la puissance :$$\\dfrac{76}{2} = 38\\ \\text{kW}$$Le besoin de 50 kW est compris entre 38 et 76 kW. Un compresseur reste en marche et le second démarre et s\'arrête plusieurs fois.<br/><br/>Ces démarrages répétés usent le moteur et le compresseur. Un ballon tampon permet de les espacer.',
        '<strong>3.</strong> On peut faire varier la vitesse d\'un compresseur avec un variateur de fréquence. Le débit de fluide frigorigène suit alors le besoin en continu.<br/><br/>La température d\'eau est plus stable et les démarrages sont moins nombreux.'
      ]
    },
    {
      titre: 'Du débit de fluide au COP',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2021',
      enonce: 'Le compresseur d\'une machine de climatisation de magasin fait circuler 4,20 kg/s de R407C. Le diagramme enthalpique donne 260 kJ/kg à l\'entrée de l\'évaporateur, 420 kJ/kg à l\'aspiration du compresseur et 460 kJ/kg au refoulement.<br/><br/>Le constructeur annonce une puissance frigorifique de 690 kW.<br/><br/><strong>1. Calcule la puissance frigorifique et compare-la à celle du constructeur.<br/>2. Calcule la puissance reçue par le fluide dans le compresseur.<br/>3. Calcule le coefficient de performance en froid. Pourquoi celui du constructeur, mesuré sur la machine, est-il plus faible ?</strong>',
      correction: [
        '<strong>1.</strong> Puissance frigorifique :$$\\begin{aligned} \\Phi_0 &= 4{,}20 \\times (420 - 260) \\\\[4pt] \\Phi_0 &= 672\\ \\text{kW} \\end{aligned}$$L\'écart avec 690 kW est inférieur à 3 %. Il s\'explique par la précision de lecture du diagramme.',
        '<strong>2.</strong> Puissance reçue par le fluide dans le compresseur :$$\\begin{aligned} P &= 4{,}20 \\times (460 - 420) \\\\[4pt] P &= 168\\ \\text{kW} \\end{aligned}$$',
        '<strong>3.</strong> Coefficient de performance en froid :$$\\dfrac{672}{168} = 4{,}0$$Le compresseur réel absorbe plus de puissance que le fluide n\'en reçoit, à cause des frottements et des pertes du moteur. Le rapport mesuré est donc plus petit que 4,0.'
      ]
    }
  ],

  probleme: {
    context: 'Le compresseur à piston d\'une pompe à chaleur air/eau a une cylindrée de 65 cm³ et tourne à 2 900 tr/min. On compare deux périodes.<br/><br/>En intersaison, le rendement volumétrique vaut 0,85 et le volume massique de la vapeur aspirée 0,033 m³/kg. Par grand froid, la basse pression baisse : le rendement volumétrique tombe à 0,68 et le volume massique monte à 0,053 m³/kg.',
    tasks: [
      'Calculer le débit balayé, en m³/h.',
      'Calculer le débit réellement aspiré dans les deux périodes, puis la baisse en pourcentage.',
      'Calculer le débit massique de fluide dans les deux périodes.',
      'Comparer les deux débits massiques et expliquer au client pourquoi sa pompe à chaleur chauffe moins par grand froid.'
    ],
    solutions: [
      'Débit balayé :$$\\begin{aligned} q_{\\text{th}} &= 65 \\times 10^{-6} \\times 2900 \\times 60 \\\\[4pt] q_{\\text{th}} &= 11{,}31\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
      'Intersaison :$$q_{\\text{réel}} = 0{,}85 \\times 11{,}31 = 9{,}61\\ \\text{m}^3\\text{/h}$$Grand froid :$$q_{\\text{réel}} = 0{,}68 \\times 11{,}31 = 7{,}69\\ \\text{m}^3\\text{/h}$$Baisse :$$\\dfrac{9{,}61 - 7{,}69}{9{,}61} = 0{,}20 = 20\\ \\%$$',
      'Intersaison :$$q_m = \\dfrac{9{,}61}{3600 \\times 0{,}033} = 0{,}081\\ \\text{kg/s}$$Grand froid :$$q_m = \\dfrac{7{,}69}{3600 \\times 0{,}053} = 0{,}040\\ \\text{kg/s}$$',
      'Le débit massique est divisé par deux environ, alors que le débit volumique ne baisse que de 20 %. La vapeur aspirée est beaucoup moins dense à basse pression.<br/><br/>Moins de fluide circule, donc moins de chaleur est prise dehors et apportée au chauffage. C\'est au moment où la maison a le plus besoin de chaleur que la machine en fournit le moins : un appoint est souvent prévu.'
    ],
    finalAnswer: 'Entre l\'intersaison et le grand froid, le débit massique passe d\'environ 0,081 à 0,040 kg/s. La puissance baisse fortement pour deux raisons : le rendement volumétrique diminue et la vapeur aspirée est moins dense.'
  }
});
