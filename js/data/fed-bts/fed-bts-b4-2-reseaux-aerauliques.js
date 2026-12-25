/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b4-2-reseaux-aerauliques.js
   Génie climatique : réseaux aérauliques
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b4-2-reseaux-aerauliques',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Réseaux aérauliques',
  subtitle: 'Gaines, ventilateurs et puissance absorbée',
  keywords: ['Gaine', 'Registre', 'Ventilateur centrifuge', 'Ventilateur hélicoïde', 'Puissance aéraulique', 'Vitesse variable'],

  cours: {
    intro: 'Une salle de réunion reçoit trop peu d\'air et la bouche de soufflage siffle. La gaine est-elle trop petite, le filtre encrassé ou le ventilateur mal réglé ?<br/><br/>Pour répondre, le technicien suit le trajet de l\'air, du ventilateur jusqu\'à la bouche, et compare les débits, les vitesses et les pressions aux valeurs prévues.',
    principe: 'Un ventilateur donne de la pression à l\'air. Cette pression compense les pertes de charge des filtres, des batteries, des gaines et des bouches.<br/><br/><strong>Vitesse et bruit.</strong> Pour un même débit, une gaine étroite oblige l\'air à aller plus vite : les pertes de charge et le bruit augmentent. On choisit donc le diamètre à partir d\'une vitesse maximale.<br/><br/><strong>Deux familles de ventilateurs.</strong> Le ventilateur hélicoïde pousse l\'air dans l\'axe de son hélice : il convient aux grands débits sous faible pression, comme une extraction en paroi. Le ventilateur centrifuge aspire l\'air au centre de sa roue et le rejette sur le côté : il donne plus de pression et convient aux réseaux de gaines avec filtres et batteries.<br/><br/><strong>Équilibrage.</strong> Les registres freinent les branches favorisées, proches du ventilateur, pour que chaque bouche reçoive son débit.<br/><br/><strong>Vitesse variable.</strong> Quand on ralentit un ventilateur sur un réseau donné, le débit baisse comme la vitesse, la pression comme son carré et la puissance comme son cube.',
    diagram: {
      title: 'Le trajet de l\'air dans un réseau de soufflage',
      svg: `
        <svg viewBox="0 0 360 230" role="img" aria-labelledby="ra-t ra-d">
          <title id="ra-t">Schéma d'un réseau de soufflage</title>
          <desc id="ra-d">L'air entre à gauche dans une gaine. Il traverse un filtre, une batterie, un ventilateur puis un piège à son. La gaine alimente deux branches verticales. Chaque branche porte un registre et se termine par un diffuseur.</desc>
          <path class="trait-doux" d="M24 70H336V186M24 110H234V186M264 186V110H306V186"/>
          <path class="froid" d="M2 90H20M13 85L20 90L13 95"/>
          <path class="trait" d="M46 70V110M64 70V110M46 70L64 80L46 90L64 100L46 110"/>
          <path class="trait" d="M95 70H115V110H95ZM95 110L115 70"/>
          <circle class="trait" cx="158" cy="90" r="17"/>
          <path class="trait" d="M150 75L175 90L150 105"/>
          <path class="trait" d="M196 70H226V80H196ZM196 100H226V110H196ZM200 80L206 70M210 80L216 70M200 110L206 100M210 110L216 100"/>
          <path class="trait" d="M236 156L262 140M308 156L334 140"/>
          <circle class="point" cx="249" cy="148" r="3"/>
          <circle class="point" cx="321" cy="148" r="3"/>
          <path class="trait" d="M234 186L226 198H272L264 186ZM306 186L298 198H344L336 186Z"/>
          <text class="texte" x="52" y="58" font-size="13" text-anchor="middle">Filtre</text>
          <text class="texte" x="105" y="58" font-size="13" text-anchor="middle">Batterie</text>
          <text class="texte" x="211" y="58" font-size="13" text-anchor="middle">Piège à son</text>
          <text class="texte" x="156" y="128" font-size="13" text-anchor="middle">Ventilateur</text>
          <text class="texte" x="224" y="154" font-size="13" text-anchor="end">Registres</text>
          <text class="texte" x="285" y="218" font-size="13" text-anchor="middle">Diffuseurs</text>
        </svg>`,
      caption: 'Réseau de soufflage : le ventilateur compense les pertes de charge de tous les éléments placés sur le trajet de l\'air.'
    },
    definitions: [
      { term: 'Perte de charge $\\Delta p$', def: 'Baisse de pression de l\'air due aux frottements et aux obstacles, en pascals (Pa). Celle d\'un filtre augmente quand il s\'encrasse.' },
      { term: 'Registre', def: 'Volet réglable, manuel ou motorisé, qui freine l\'air dans une gaine. Il sert à équilibrer le réseau ou à fermer une branche.' },
      { term: 'Diffuseur', def: 'Bouche qui répartit l\'air soufflé dans le local. Son choix évite les courants d\'air et le bruit.' },
      { term: 'Piège à son', def: 'Tronçon de gaine garni d\'un matériau absorbant. Il réduit le bruit du ventilateur transmis dans les gaines.' },
      { term: 'Puissance aéraulique $P_{\\text{aér}}$', def: 'Puissance réellement donnée à l\'air par le ventilateur. Elle dépend du débit et de la pression.' },
      { term: 'Pressostat différentiel', def: 'Appareil qui compare la pression avant et après un filtre et signale un encrassement quand l\'écart dépasse son réglage.' }
    ],
    formulas: [
      { tex: 'q_v = v \\times S \\qquad S = \\dfrac{\\pi \\times d^2}{4}', legende: '$q_v$ : débit volumique (m³/s)<br/>$v$ : vitesse moyenne de l\'air (m/s)<br/>$S$ : section de passage (m²)<br/>$d$ : diamètre intérieur d\'une gaine circulaire (m)' },
      { tex: 'P_{\\text{aér}} = \\Delta p \\times q_v', legende: '$P_{\\text{aér}}$ : puissance aéraulique (W)<br/>$\\Delta p$ : pression fournie par le ventilateur (Pa)<br/>$q_v$ : débit volumique (m³/s)' },
      { tex: 'P_{\\text{abs}} = \\dfrac{P_{\\text{aér}}}{\\eta}', legende: '$P_{\\text{abs}}$ : puissance électrique absorbée (W)<br/>$\\eta$ : rendement global du ventilateur et de son moteur, sans unité' },
      { tex: '\\dfrac{q_{v2}}{q_{v1}} = \\dfrac{n_2}{n_1} \\qquad \\dfrac{P_2}{P_1} = \\left(\\dfrac{n_2}{n_1}\\right)^3', legende: '$n_1$, $n_2$ : vitesses de rotation avant et après le changement (tr/min)<br/>$P_1$, $P_2$ : puissances correspondantes (W)<br/>Valable pour un même réseau et un rendement constant' }
    ],
    method: {
      title: 'Calculer la puissance absorbée par un ventilateur',
      steps: [
        'Relever le débit et la somme des pertes de charge : filtres, batteries, gaines, pièges à son et bouches.',
        'Convertir le débit en m³/s : diviser les m³/h par 3 600.',
        'Multiplier la pression en pascals par le débit en m³/s pour obtenir la puissance aéraulique.',
        'Diviser par le rendement global pour obtenir la puissance absorbée.',
        'Vérifier que la puissance absorbée est plus grande que la puissance aéraulique.'
      ]
    },
    example: {
      statement: 'Le ventilateur d\'une centrale de traitement d\'air souffle 1 500 m³/h dans un réseau dont les pertes de charge totales valent 250 Pa. Son rendement global est de 0,55.<br/><br/>Calculer la puissance donnée à l\'air, puis la puissance électrique absorbée.',
      steps: [
        'Débit en m³/s :$$q_v = \\dfrac{1500}{3600} = 0{,}417\\ \\text{m}^3\\text{/s}$$',
        'Puissance aéraulique :$$\\begin{aligned} P_{\\text{aér}} &= \\Delta p \\times q_v \\\\[4pt] P_{\\text{aér}} &= 250 \\times 0{,}417 = 104\\ \\text{W} \\end{aligned}$$',
        'Puissance absorbée :$$P_{\\text{abs}} = \\dfrac{104}{0{,}55} = 189\\ \\text{W}$$'
      ],
      answer: 'Le ventilateur donne 104 W à l\'air et absorbe environ 189 W. Avec un filtre et une batterie sur le trajet, un ventilateur centrifuge est le choix habituel.'
    },
    piege: '<strong>Reprendre la formule des pompes avec $\\rho \\times g \\times H$ en y mettant des pascals.</strong> Dans une pompe, la hauteur est en mètres : le produit $\\rho \\times g \\times H$ sert justement à la transformer en pression.<br/><br/>Pour l\'air, la pression est déjà donnée en pascals. On la multiplie directement par le débit en m³/s.',
    recap: [
      'Le diamètre d\'une gaine se choisit avec le débit et une vitesse maximale, pour limiter le bruit et les pertes de charge.',
      'L\'hélicoïde convient aux faibles pressions, le centrifuge aux réseaux avec gaines, filtres et batteries.',
      'La puissance aéraulique est le produit de la pression en pascals par le débit en m³/s.',
      'La puissance absorbée s\'obtient en divisant par le rendement : elle est toujours la plus grande.',
      'Réduire un peu la vitesse d\'un ventilateur réduit beaucoup sa consommation, car la puissance varie comme le cube de la vitesse.'
    ]
  },

  quiz: [
    {
      q: 'Un atelier a besoin d\'une extraction en paroi, sans gaine : grand débit et très faible perte de charge. Quel ventilateur convient le mieux ?',
      options: [
        'Un centrifuge, car il fournit le plus de pression',
        'Un hélicoïde, adapté aux faibles pressions',
        'Un centrifuge, car il est le seul à extraire l\'air',
        'Un hélicoïde, car il accepte un filtre très fin'
      ],
      answer: 1,
      correction: 'Sans gaine ni filtre, la pression à vaincre est très faible : l\'hélicoïde donne un grand débit pour un coût réduit. Le centrifuge fonctionnerait, mais sa pression ne servirait pas ici.'
    },
    {
      q: 'Un ventilateur fournit 1 800 m³/h sous 200 Pa. Quelle puissance donne-t-il à l\'air ?',
      options: ['360 W', '9 W', '100 W', '400 W'],
      answer: 2,
      correction: '1 800 m³/h correspondent à 0,5 m³/s :$$P_{\\text{aér}} = 200 \\times 0{,}5 = 100\\ \\text{W}$$La valeur 360 vient du produit de 200 par 1 800 divisé par 1 000, sans conversion en m³/s.'
    },
    {
      q: 'Le filtre d\'une CTA s\'encrasse et le ventilateur tourne toujours à la même vitesse. Que constate-t-on ?',
      options: [
        'La perte de charge du filtre baisse et le débit d\'air monte',
        'La perte de charge du filtre monte et le débit d\'air monte',
        'La perte de charge du filtre baisse et le débit d\'air baisse',
        'La perte de charge du filtre monte et le débit d\'air baisse'
      ],
      answer: 3,
      correction: 'Le filtre encrassé freine davantage l\'air : le réseau devient plus résistant et le point de fonctionnement se déplace vers un débit plus faible. C\'est pourquoi on surveille l\'écart de pression de part et d\'autre du filtre.'
    },
    {
      q: 'On divise par deux le diamètre d\'une gaine circulaire sans changer le débit. Que devient la vitesse de l\'air ?',
      options: [
        'Elle est multipliée par quatre',
        'Elle est multipliée par deux',
        'Elle est divisée par deux',
        'Elle est divisée par quatre'
      ],
      answer: 0,
      correction: 'La section dépend du carré du diamètre : elle est divisée par quatre. À débit égal, la vitesse est donc multipliée par quatre. Le facteur deux vient de l\'oubli du carré.'
    },
    {
      q: 'Un ventilateur à vitesse variable passe de 100 % à 50 % de sa vitesse, sur le même réseau. Vers quelle valeur tend sa puissance ?',
      options: [
        'La moitié de la puissance initiale',
        'Le huitième de la puissance initiale',
        'Le quart de la puissance initiale',
        'Le seizième de la puissance initiale'
      ],
      answer: 1,
      correction: 'La puissance varie comme le cube de la vitesse :$$0{,}5^3 = 0{,}125 = \\dfrac{1}{8}$$Le quart correspond à la pression, qui varie comme le carré. En pratique, le rendement baisse un peu et le gain est légèrement plus faible.'
    },
    {
      q: 'Les bouches proches du ventilateur soufflent trop et les bouches éloignées pas assez. Quel réglage faut-il faire ?',
      options: [
        'Fermer en partie les registres des branches éloignées',
        'Remplacer les pièges à son des branches éloignées',
        'Fermer en partie les registres des branches proches',
        'Réduire la vitesse du ventilateur de l\'installation'
      ],
      answer: 2,
      correction: 'On freine les branches favorisées pour répartir l\'air vers les autres : c\'est l\'équilibrage. Réduire la vitesse du ventilateur ferait baisser tous les débits, y compris ceux qui manquent déjà.'
    },
    {
      q: 'Où faut-il placer les deux prises de pression d\'un pressostat qui surveille un filtre ?',
      options: [
        'Une avant le filtre et une après le filtre',
        'Une avant le ventilateur et une après la batterie',
        'Les deux dans la gaine, juste avant le filtre',
        'Une dans la gaine et une dans le local soufflé'
      ],
      answer: 0,
      correction: 'L\'encrassement se lit sur la perte de charge du filtre seul, donc sur l\'écart entre son amont et son aval. Une prise plus éloignée ajouterait les pertes de charge d\'autres éléments.'
    },
    {
      q: 'Un ventilateur donne 120 W à l\'air et absorbe 200 W sur le réseau électrique. Quel est son rendement global ?',
      options: ['1,67', '0,80', '0,40', '0,60'],
      answer: 3,
      correction: 'Le rendement est la puissance utile divisée par la puissance absorbée :$$\\eta = \\dfrac{120}{200} = 0{,}60$$Le rapport inverse donne 1,67, impossible pour un rendement. La valeur 0,40 est la part perdue.'
    },
    {
      q: 'Pourquoi limite-t-on la vitesse de l\'air dans la gaine qui alimente une bouche de soufflage ?',
      options: [
        'Pour augmenter la pression fournie par le ventilateur',
        'Pour limiter le bruit produit dans le local desservi',
        'Pour diminuer la section de la gaine à installer',
        'Pour réduire le débit d\'air neuf apporté aux occupants'
      ],
      answer: 1,
      correction: 'Une vitesse élevée crée du bruit à la bouche et augmente les pertes de charge. Limiter la vitesse demande au contraire une gaine plus grande ; le débit d\'air neuf, lui, est fixé par le besoin des occupants.'
    }
  ],

  exercices: [
    {
      titre: 'Diamètre d\'une gaine de soufflage',
      source: null,
      generate() {
        const c = pick([
          { t: 'la gaine qui alimente la bouche d\'une salle de réunion', q: [40, 80], v: [2.5, 3, 3.5] },
          { t: 'la gaine principale d\'un restaurant d\'entreprise', q: [200, 400], v: [5, 5.5, 6] },
          { t: 'la gaine de soufflage d\'une bibliothèque', q: [90, 180], v: [3.5, 4, 4.5] }
        ]);
        const q = 10 * rand(c.q[0], c.q[1]), v = pick(c.v);
        const qs = parseFloat((q / 3600).toFixed(3));
        const s = parseFloat((qs / v).toFixed(4));
        const d = Math.round(1000 * Math.sqrt(4 * s / Math.PI));
        return {
          statement: `Yanis dimensionne ${c.t}. Elle doit transporter ${nb(q)} m³/h d'air. Pour limiter le bruit, la vitesse de l'air ne doit pas dépasser ${nb(v, 1)} m/s. La gaine est circulaire.<br/><br/><strong>Quel est le diamètre intérieur minimal de la gaine, en millimètres, arrondi à l'unité ?</strong>`,
          answer: d, tolerance: Math.max(3, 0.012 * d), unit: 'mm',
          pieges: [d / 2, 1000 * Math.sqrt(s), 1000 * s, 1000 * Math.sqrt(4 * s)],
          hint: 'Convertis le débit en m³/s, calcule la section, puis remonte au diamètre avec la formule de l\'aire d\'un disque.',
          solution: [
            `Débit en m³/s :$$q_v = \\dfrac{${q}}{3600} = ${fr(qs, 3)}\\ \\text{m}^3\\text{/s}$$`,
            `Section minimale :$$S = \\dfrac{q_v}{v} = \\dfrac{${fr(qs, 3)}}{${fr(v, 1)}} = ${fr(s, 4)}\\ \\text{m}^2$$`,
            `Diamètre :$$\\begin{aligned} d &= \\sqrt{\\dfrac{4 \\times S}{\\pi}} \\\\[8pt] d &= \\sqrt{\\dfrac{4 \\times ${fr(s, 4)}}{\\pi}} \\\\[8pt] d &= ${fr(d / 1000, 3)}\\ \\text{m} = ${d}\\ \\text{mm} \\end{aligned}$$`,
            'On prend ensuite le diamètre normalisé juste au-dessus : la vitesse sera un peu plus faible que la limite.'
          ]
        };
      }
    },
    {
      titre: 'Puissance absorbée par un ventilateur',
      source: null,
      generate() {
        const c = pick([
          { t: 'le ventilateur de soufflage d\'un plateau de bureaux', q: [30, 80], p: [30, 60], e: [0.5, 0.65] },
          { t: 'le ventilateur d\'extraction d\'une cuisine collective', q: [25, 60], p: [25, 45], e: [0.4, 0.55] },
          { t: 'le ventilateur d\'une salle de classe ventilée en double flux', q: [6, 9], p: [15, 25], e: [0.35, 0.5] }
        ]);
        const q = 100 * rand(c.q[0], c.q[1]), p = 10 * rand(c.p[0], c.p[1]), e = randFloat(c.e[0], c.e[1], 2);
        const qs = parseFloat((q / 3600).toFixed(3));
        const pa = parseFloat((p * qs).toFixed(1));
        const r = Math.round(pa / e);
        return {
          statement: `Emma prépare un audit énergétique. Elle étudie ${c.t}. Il fournit ${nb(q)} m³/h et les pertes de charge totales du réseau atteignent ${p} Pa. Son rendement global est de ${nb(e, 2)}.<br/><br/><strong>Quelle puissance électrique le ventilateur absorbe-t-il, en W, arrondie à l'unité ?</strong>`,
          answer: r, tolerance: Math.max(2, 0.012 * r), unit: 'W',
          pieges: [pa, pa * e, pa / e * 3.6],
          hint: 'Le débit doit être en m³/s et la pression en Pa. Une fois la puissance donnée à l\'air calculée, tiens compte du rendement.',
          solution: [
            `Débit en m³/s :$$q_v = \\dfrac{${q}}{3600} = ${fr(qs, 3)}\\ \\text{m}^3\\text{/s}$$`,
            `Puissance aéraulique :$$P_{\\text{aér}} = ${p} \\times ${fr(qs, 3)} = ${fr(pa, 1)}\\ \\text{W}$$`,
            `Puissance absorbée :$$P_{\\text{abs}} = \\dfrac{${fr(pa, 1)}}{${fr(e, 2)}} = ${r}\\ \\text{W}$$`
          ]
        };
      }
    },
    {
      titre: 'Ralentir un ventilateur',
      source: null,
      generate() {
        const c = pick([
          { t: 'd\'un cinéma', m: 'pendant les séances peu remplies', p: [15, 40] },
          { t: 'd\'un centre commercial', m: 'le matin, avant l\'arrivée des clients', p: [40, 75] },
          { t: 'd\'une salle de sport', m: 'aux heures creuses', p: [8, 18] }
        ]);
        const p = 100 * rand(c.p[0], c.p[1]), k = 5 * rand(12, 18);
        const r = Math.round(p * Math.pow(k / 100, 3));
        return {
          statement: `L'exploitant ${c.t} veut réduire la vitesse du ventilateur de soufflage ${c.m}. À pleine vitesse, ce ventilateur absorbe ${nb(p)} W. Le variateur le ferait tourner à ${k} % de sa vitesse maximale, sur le même réseau. On suppose que le rendement ne change pas.<br/><br/><strong>Quelle puissance le ventilateur absorberait-il à vitesse réduite, en W, arrondie à l'unité ?</strong>`,
          answer: r, tolerance: Math.max(2, 0.01 * r), unit: 'W',
          pieges: [p * k / 100, p * Math.pow(k / 100, 2), p * (1 - Math.pow(k / 100, 3))].filter(x => Math.abs(x - r) > Math.max(2, 0.01 * r)),
          hint: 'Quand la vitesse change, le débit, la pression et la puissance ne varient pas de la même façon. Cherche dans le cours celle qui suit le cube.',
          solution: [
            `Rapport des vitesses :$$\\dfrac{n_2}{n_1} = ${fr(k / 100, 2)}$$`,
            `La puissance varie comme le cube de ce rapport :$$\\begin{aligned} P_2 &= P_1 \\times \\left(\\dfrac{n_2}{n_1}\\right)^3 \\\\[8pt] P_2 &= ${p} \\times ${fr(k / 100, 2)}^3 \\\\[4pt] P_2 &= ${r}\\ \\text{W} \\end{aligned}$$`,
            `Le débit, lui, ne descend qu'à ${k} % de sa valeur initiale.`
          ]
        };
      }
    },
    {
      titre: 'Une bouche trop bruyante',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2020',
      enonce: 'Une salle de réunion accueille 20 personnes. Le bureau d\'études prévoit 30 m³/h d\'air neuf par personne. Pour limiter le bruit, la vitesse de l\'air ne doit pas dépasser 3 m/s dans la gaine circulaire qui arrive à la bouche.<br/><br/>Sur le chantier, l\'installateur ne dispose que d\'une gaine de 200 mm de diamètre.<br/><br/><strong>1. Calcule le débit d\'air à souffler.<br/>2. Calcule le diamètre minimal de la gaine.<br/>3. Calcule la vitesse de l\'air dans la gaine de 200 mm. Que conseilles-tu à l\'installateur ?</strong>',
      correction: [
        '<strong>1.</strong> Débit d\'air :$$q_v = 20 \\times 30 = 600\\ \\text{m}^3\\text{/h}$$soit, en m³/s :$$q_v = \\dfrac{600}{3600} = 0{,}167\\ \\text{m}^3\\text{/s}$$',
        '<strong>2.</strong> Section minimale :$$S = \\dfrac{0{,}167}{3} = 0{,}0557\\ \\text{m}^2$$Diamètre minimal :$$\\begin{aligned} d &= \\sqrt{\\dfrac{4 \\times 0{,}0557}{\\pi}} \\\\[8pt] d &= 0{,}27\\ \\text{m} \\end{aligned}$$',
        '<strong>3.</strong> Section de la gaine de 200 mm :$$S = \\dfrac{\\pi \\times 0{,}2^2}{4} = 0{,}0314\\ \\text{m}^2$$Vitesse de l\'air :$$v = \\dfrac{0{,}167}{0{,}0314} = 5{,}3\\ \\text{m/s}$$La vitesse dépasse nettement 3 m/s : la bouche serait bruyante. Il faut commander une gaine d\'au moins 270 mm, ou répartir l\'air sur deux bouches.'
      ]
    },
    {
      titre: 'Détecter un filtre encrassé',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2025',
      enonce: 'La centrale double flux d\'un centre aquatique souffle 7 000 m³/h. Son filtre est placé dans une conduite horizontale de section constante. La documentation indique que le filtre doit être remplacé quand sa perte de charge atteint 150 Pa.<br/><br/>Un capteur mesure la différence de pression de part et d\'autre du filtre. Le ventilateur a un rendement global de 0,60. On suppose que sa vitesse est réglée pour garder un débit constant.<br/><br/><strong>1. Compare les vitesses de l\'air juste avant et juste après le filtre.<br/>2. Pourquoi la différence de pression suffit-elle à détecter l\'encrassement ?<br/>3. Quelle puissance électrique le ventilateur consomme-t-il pour vaincre un filtre à 150 Pa ?</strong>',
      correction: [
        '<strong>1.</strong> Le débit est le même avant et après le filtre, et la section est constante. La vitesse est donc la même des deux côtés.',
        '<strong>2.</strong> La vitesse et l\'altitude sont identiques avant et après le filtre. D\'après la relation de Bernoulli, la seule cause de la baisse de pression est la perte de charge du filtre.<br/><br/>Quand le filtre s\'encrasse, sa perte de charge augmente, donc la différence de pression mesurée augmente aussi.',
        '<strong>3.</strong> Débit en m³/s :$$q_v = \\dfrac{7000}{3600} = 1{,}94\\ \\text{m}^3\\text{/s}$$Puissance donnée à l\'air pour traverser le filtre :$$P_{\\text{aér}} = 150 \\times 1{,}94 = 291\\ \\text{W}$$Puissance électrique :$$P_{\\text{abs}} = \\dfrac{291}{0{,}60} = 485\\ \\text{W}$$Un filtre encrassé coûte donc cher en électricité : son remplacement est aussi une action d\'économie d\'énergie.'
      ]
    }
  ],

  probleme: {
    context: 'La centrale double flux d\'un bâtiment de bureaux souffle 2 400 m³/h. Les gaines, le filtre propre, la batterie et le récupérateur créent une perte de charge totale de 300 Pa.<br/><br/>Deux ventilateurs centrifuges sont proposés : un modèle standard, de rendement 0,45, et un modèle à haut rendement, de rendement 0,68. La centrale fonctionne 10 h par jour, 250 jours par an.',
    tasks: [
      'Calculer la puissance aéraulique nécessaire.',
      'Calculer la puissance absorbée par chaque ventilateur.',
      'Calculer l\'énergie économisée en un an avec le modèle à haut rendement.',
      'Le filtre s\'encrasse et ajoute 100 Pa. Le variateur maintient le débit. Calculer la nouvelle puissance absorbée par le modèle à haut rendement et conclure pour la maintenance.'
    ],
    solutions: [
      'Débit en m³/s :$$q_v = \\dfrac{2400}{3600} = 0{,}667\\ \\text{m}^3\\text{/s}$$Puissance aéraulique :$$P_{\\text{aér}} = 300 \\times 0{,}667 = 200\\ \\text{W}$$',
      'Modèle standard :$$P_{\\text{abs}} = \\dfrac{200}{0{,}45} = 444\\ \\text{W}$$Modèle à haut rendement :$$P_{\\text{abs}} = \\dfrac{200}{0{,}68} = 294\\ \\text{W}$$',
      'Durée de fonctionnement :$$10 \\times 250 = 2500\\ \\text{h}$$Énergie économisée :$$\\begin{aligned} E &= (444 - 294) \\times 2500 \\\\[4pt] E &= 375\\,000\\ \\text{Wh} = 375\\ \\text{kWh} \\end{aligned}$$',
      'La perte de charge totale devient 400 Pa :$$\\begin{aligned} P_{\\text{aér}} &= 400 \\times 0{,}667 = 267\\ \\text{W} \\\\[4pt] P_{\\text{abs}} &= \\dfrac{267}{0{,}68} = 393\\ \\text{W} \\end{aligned}$$Le ventilateur absorbe 99 W de plus, soit un tiers en plus. Il faut surveiller la perte de charge du filtre et le remplacer à temps.'
    ],
    finalAnswer: 'Le modèle à haut rendement absorbe 294 W au lieu de 444 W et économise 375 kWh par an. Un filtre encrassé fait perdre une bonne partie de ce gain : le choix du matériel et la maintenance comptent tous les deux.'
  }
});
