/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b10-stockage-energie.js
   Génie climatique : stockage de l'énergie
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b10-stockage-energie',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Stockage de l\'énergie',
  subtitle: 'Ballon tampon, chaleur latente, batteries',
  keywords: ['Ballon tampon', 'Chaleur sensible', 'Chaleur latente', 'Court cycle', 'Stratification', 'Batterie', 'Alimentation sans interruption'],

  cours: {
    intro: 'Par temps doux, un bâtiment demande peu de chaleur. La pompe à chaleur (PAC) produit alors plus que nécessaire : elle s\'arrête, puis redémarre quelques minutes plus tard, et ainsi de suite.<br/><br/>Ces <strong>courts cycles</strong> usent le compresseur et augmentent la consommation. Un ballon tampon, rempli d\'eau de chauffage, absorbe le surplus et espace les démarrages.',
    principe: 'Stocker de l\'énergie, c\'est la mettre de côté quand elle est disponible pour l\'utiliser plus tard. Dans un bâtiment, on rencontre trois formes de stockage.<br/><br/><strong>Chaleur sensible.</strong> On chauffe ou on refroidit de l\'eau : sa température change. L\'énergie stockée dépend de la masse d\'eau et de l\'écart de température utilisé.<br/><br/><strong>Chaleur latente.</strong> Un corps change d\'état à température constante. La fonte de 1 kg de glace absorbe autant d\'énergie que 1 kg d\'eau qui passe de 0 à 80 °C : le stockage prend beaucoup moins de place.<br/><br/><strong>Stockage électrochimique.</strong> Une batterie garde l\'électricité sous forme chimique. Elle conserve la production de panneaux solaires ou alimente un équipement pendant une coupure.<br/><br/>Dans un ballon, l\'eau chaude reste en haut car elle est plus légère. C\'est la <strong>stratification</strong> : on puise l\'eau chaude en haut et l\'eau glacée en bas.',
    diagram: {
      title: 'Ballon tampon à quatre piquages',
      svg: `
        <svg viewBox="0 0 360 216" role="img" aria-labelledby="st-t st-d">
          <title id="st-t">Ballon tampon entre une pompe à chaleur et des émetteurs</title>
          <desc id="st-d">La pompe à chaleur envoie de l'eau à 45 °C en haut du ballon et reprend de l'eau à 35 °C en bas. De l'autre côté, un second circuit puise l'eau chaude en haut du ballon pour les émetteurs et ramène l'eau refroidie en bas. Chaque circuit a sa propre pompe.</desc>
          <rect class="trait-doux" x="12" y="62" width="72" height="116" rx="4" fill="none"/>
          <rect class="trait-doux" x="272" y="62" width="78" height="116" rx="4" fill="none"/>
          <path class="trait" d="M135 70Q135 48 157 48H203Q225 48 225 70V170Q225 192 203 192H157Q135 192 135 170Z"/>
          <path class="chaud" d="M84 78H135M111 73.500L118 78L111 82.500"/>
          <path class="froid" d="M135 162H119M101 162H84"/>
          <path class="chaud" d="M225 78H240M258 78H272"/>
          <path class="froid" d="M272 162H225M252 157.500L245 162L252 166.500"/>
          <path class="trait" d="M101 162A9 9 0 1 0 119 162A9 9 0 1 0 101 162M115 155.500L101 162L115 168.500"/>
          <path class="trait" d="M240 78A9 9 0 1 0 258 78A9 9 0 1 0 240 78M244 71.500L258 78L244 84.500"/>
          <path class="pointille" d="M137 120H223"/>
          <text class="texte" x="48" y="124" font-size="13" text-anchor="middle">PAC</text>
          <text class="texte" x="311" y="124" font-size="13" text-anchor="middle">Émetteurs</text>
          <text class="texte" x="180" y="38" font-size="13" text-anchor="middle">Ballon tampon</text>
          <text class="texte-doux" x="180" y="88" font-size="13" text-anchor="middle">eau chaude</text>
          <text class="texte-doux" x="180" y="162" font-size="13" text-anchor="middle">eau refroidie</text>
          <text class="texte" x="110" y="62" font-size="13" text-anchor="middle">45 °C</text>
          <text class="texte" x="110" y="190" font-size="13" text-anchor="middle">35 °C</text>
          <text class="texte" x="249" y="62" font-size="13" text-anchor="middle">45 °C</text>
          <text class="texte" x="249" y="190" font-size="13" text-anchor="middle">35 °C</text>
        </svg>`,
      caption: 'Chaque circuit a sa pompe et son débit : le ballon stocke la chaleur et sépare les deux circuits.'
    },
    definitions: [
      { term: 'Ballon tampon', def: 'Réservoir d\'eau de chauffage ou d\'eau glacée, placé entre la production et la distribution. Il augmente le volume d\'eau du circuit et limite les démarrages de la machine.' },
      { term: 'Chaleur sensible', def: 'Énergie échangée quand un corps change de température sans changer d\'état.' },
      { term: 'Chaleur latente $L$', def: 'Énergie échangée par kilogramme quand un corps change d\'état à température constante. Pour la fonte de la glace, elle vaut 334 kJ/kg.' },
      { term: 'Court cycle', def: 'Marche trop brève d\'une machine, suivie d\'un arrêt et d\'un nouveau démarrage. Les fabricants imposent une durée minimale de marche pour protéger le compresseur.' },
      { term: 'Stratification', def: 'Superposition de l\'eau chaude en haut et de l\'eau froide en bas d\'un ballon. Un débit trop fort la détruit en mélangeant l\'eau.' },
      { term: 'Capacité d\'une batterie', def: 'Quantité d\'électricité stockée, en ampères-heures (Ah). Multipliée par la tension, elle donne l\'énergie en wattheures.' },
      { term: 'Alimentation sans interruption (ASI)', def: 'Appareil muni de batteries qui prend le relais du réseau pendant une coupure, par exemple pour l\'automate qui gère la chaufferie.' }
    ],
    formulas: [
      { tex: 'Q = m \\times c \\times \\Delta\\theta', legende: '$Q$ : énergie stockée (kJ)<br/>$m$ : masse d\'eau (kg) ; 1 L d\'eau pèse environ 1 kg<br/>$c$ : capacité thermique massique de l\'eau, 4,18 kJ/(kg·K)<br/>$\\Delta\\theta$ : écart de température utilisé (K)<br/>1 kWh = 3 600 kJ' },
      { tex: 'm = \\dfrac{P \\times t}{c \\times \\Delta\\theta}', legende: 'Masse d\'eau nécessaire pour absorber un surplus<br/>$P$ : puissance en surplus (kW)<br/>$t$ : durée minimale de marche (s)' },
      { tex: 'Q = m \\times L', legende: 'Stockage par changement d\'état<br/>$L$ : chaleur latente (kJ/kg)' },
      { tex: 't = \\dfrac{U \\times C \\times d \\times \\eta}{P}', legende: '$t$ : autonomie sur batterie (h)<br/>$U$ : tension (V) ; $C$ : capacité (Ah)<br/>$d$ : part de la capacité que l\'on peut décharger<br/>$\\eta$ : rendement de l\'onduleur ; $P$ : puissance alimentée (W)' }
    ],
    method: {
      title: 'Choisir le volume d\'un ballon tampon',
      steps: [
        'Relever la puissance minimale de la machine et le besoin le plus faible du bâtiment. Leur différence est le surplus à stocker.',
        'Relever la durée minimale de marche demandée par le fabricant et la convertir en secondes.',
        'Fixer l\'écart de température que le ballon peut accepter sans gêner les émetteurs.',
        'Calculer la masse d\'eau, donc le volume.',
        'Choisir un volume du commerce au moins égal. L\'eau déjà présente dans le circuit peut être déduite.'
      ]
    },
    example: {
      statement: 'Un ballon tampon de 500 L équipe la PAC d\'une petite école. L\'eau y varie entre 35 et 50 °C.<br/><br/>Calculer l\'énergie stockée, puis la durée pendant laquelle le ballon peut fournir 6 kW au chauffage.',
      steps: [
        'Énergie stockée, avec 500 kg d\'eau et un écart de 15 K :$$\\begin{aligned} Q &= m \\times c \\times \\Delta\\theta \\\\[4pt] Q &= 500 \\times 4{,}18 \\times 15 \\\\[4pt] Q &= 31350\\ \\text{kJ} \\end{aligned}$$',
        'Conversion en kWh :$$Q = \\dfrac{31350}{3600} = 8{,}7\\ \\text{kWh}$$',
        'Durée à 6 kW :$$t = \\dfrac{8{,}7}{6} = 1{,}45\\ \\text{h}$$'
      ],
      answer: 'Le ballon stocke 8,7 kWh. Il peut alimenter le chauffage pendant environ 1 h 27 min sans que la PAC tourne.'
    },
    piege: '<strong>Utiliser la température de l\'eau à la place de l\'écart.</strong> Une eau à 50 °C ne libère pas toute sa chaleur jusqu\'à 0 °C : le ballon se vide de son énergie utile dès qu\'il atteint la température minimale acceptée par les émetteurs.<br/><br/>Autre piège : la chaleur latente ne s\'applique pas à un ballon d\'eau de chauffage, car l\'eau y reste liquide.',
    recap: [
      'L\'énergie d\'un ballon dépend de sa masse d\'eau et de l\'écart de température réellement utilisé.',
      'Un ballon tampon espace les démarrages de la machine et protège son compresseur.',
      'On puise l\'eau chaude en haut du ballon et l\'eau glacée en bas.',
      'À énergie égale, un stockage par changement d\'état demande beaucoup moins de volume.',
      'Une batterie ne se décharge pas entièrement : on compte seulement sa capacité utilisable.'
    ]
  },

  quiz: [
    {
      q: 'Pourquoi installe-t-on un ballon tampon sur une pompe à chaleur ?',
      options: [
        'Pour augmenter la puissance maximale de la machine',
        'Pour produire une eau plus chaude que la machine',
        'Pour réduire le nombre de démarrages de la machine',
        'Pour remplacer le vase d\'expansion de la machine'
      ],
      answer: 2,
      correction: 'Le ballon absorbe le surplus de chaleur : la machine tourne plus longtemps à chaque démarrage. Il ne change ni sa puissance ni sa température maximale.'
    },
    {
      q: 'Un ballon de 1 000 L passe de 50 à 40 °C. Quelle énergie a-t-il fournie ?',
      options: ['58,1 kWh', '11,6 kWh', '41 800 kWh', '46,4 kWh'],
      answer: 1,
      correction: 'On utilise l\'écart de 10 K :$$\\dfrac{1000 \\times 4{,}18 \\times 10}{3600} = 11{,}6\\ \\text{kWh}$$La valeur 58,1 kWh utilise 50 à la place de l\'écart, et 41 800 est l\'énergie en kilojoules.'
    },
    {
      q: 'Dans un ballon d\'eau glacée, où faut-il raccorder la pompe qui alimente les climatiseurs ?',
      options: [
        'En haut, là où se trouve l\'eau la plus froide',
        'Au milieu, là où la température est moyenne',
        'En haut, pour éviter les bulles dans la pompe',
        'En bas, là où se trouve l\'eau la plus froide'
      ],
      answer: 3,
      correction: 'L\'eau froide est plus lourde et reste en bas. Pour un ballon d\'eau chaude, c\'est l\'inverse : on puise en haut.'
    },
    {
      q: 'La fonte de la glace absorbe 334 kJ/kg. Quelle masse de glace absorbe autant d\'énergie que 1 000 kg d\'eau qui se réchauffent de 5 K ?',
      options: ['Environ 63 kg', 'Environ 334 kg', 'Environ 1 000 kg', 'Environ 15 kg'],
      answer: 0,
      correction: 'L\'eau absorbe 1 000 × 4,18 × 5 = 20 900 kJ :$$m = \\dfrac{20900}{334} = 62{,}6\\ \\text{kg}$$C\'est l\'intérêt du changement d\'état : seize fois moins de masse. La valeur 15 kg oublie la capacité thermique de l\'eau.'
    },
    {
      q: 'On garde le même ballon, mais l\'eau ne varie plus que de 5 K au lieu de 10 K. Que devient l\'énergie stockée ?',
      options: [
        'Elle est divisée par 2',
        'Elle est multipliée par 2',
        'Elle est divisée par 4',
        'Elle reste la même'
      ],
      answer: 0,
      correction: 'L\'énergie est proportionnelle à l\'écart de température. Pour stocker autant avec un écart deux fois plus petit, il faudrait un ballon deux fois plus grand.'
    },
    {
      q: 'Une batterie de 48 V et 100 Ah peut être déchargée à 80 %. Quelle énergie est utilisable, sans compter l\'onduleur ?',
      options: ['4,80 kWh', '3,84 kWh', '6,00 kWh', '0,96 kWh'],
      answer: 1,
      correction: 'L\'énergie totale est de 48 × 100 = 4 800 Wh. On en utilise 80 %, soit 3 840 Wh. La valeur 0,96 kWh est la part qui reste dans la batterie.'
    },
    {
      q: 'Quel est le rôle principal d\'une alimentation sans interruption dans une chaufferie ?',
      options: [
        'Fournir l\'électricité des pompes pendant tout l\'hiver',
        'Réduire la facture en stockant l\'énergie solaire',
        'Garder l\'automate en marche pendant une coupure',
        'Démarrer la chaudière avec une tension plus élevée'
      ],
      answer: 2,
      correction: 'Une ASI prend le relais tout de suite, mais pour une durée courte. Elle protège les équipements sensibles : automate, serveur, alarmes. Pour une longue coupure, il faut un groupe électrogène.'
    },
    {
      q: 'Dans un ballon, le débit d\'entrée est trop fort et l\'eau se mélange. Quelle est la conséquence ?',
      options: [
        'La pression du ballon augmente fortement',
        'L\'eau puisée en haut est moins chaude',
        'Le ballon stocke deux fois plus d\'énergie',
        'La pompe des émetteurs s\'arrête seule'
      ],
      answer: 1,
      correction: 'Le mélange détruit la stratification : l\'eau est tiède partout. L\'énergie totale est presque la même, mais elle est à une température moins utile pour les émetteurs.'
    }
  ],

  exercices: [
    {
      titre: 'Énergie stockée dans un ballon',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un pavillon, relié à une PAC', v: [2, 6], h: [42, 50], d: [6, 12] },
          { t: 'd\'une chaufferie à bois, dans une ferme', v: [10, 40], h: [75, 85], d: [20, 35] },
          { t: 'd\'un gymnase, relié à une PAC', v: [8, 20], h: [44, 52], d: [6, 14] }
        ]);
        const v = 100 * rand(...lieu.v);
        const h = rand(...lieu.h), d = rand(...lieu.d), b = h - d;
        const kj = Math.round(v * 4.18 * d);
        const e = parseFloat((kj / 3600).toFixed(1));
        return {
          statement: `Le ballon tampon ${lieu.t}, contient ${nb(v)} L d'eau. Quand il est chargé, l'eau est à ${h} °C. Sous ${b} °C, elle n'est plus assez chaude pour les émetteurs.<br/><br/>L'exploitant veut connaître la réserve de chaleur disponible quand la machine est arrêtée. On prend 4,18 kJ/(kg·K) pour la capacité thermique massique de l'eau, et 1 L d'eau pèse 1 kg.<br/><br/><strong>Quelle est l'énergie utilisable, en kWh, arrondie au dixième ?</strong>`,
          answer: e, tolerance: Math.max(0.06, 0.01 * e), unit: 'kWh',
          pieges: [v * 4.18 * h / 3600, kj, kj / 1000],
          hint: 'Seul l\'écart entre l\'eau chargée et la température minimale compte. Le calcul donne des kilojoules : il reste à les convertir en kWh.',
          solution: [
            `Écart de température utilisable :$$\\Delta\\theta = ${h} - ${b} = ${d}\\ \\text{K}$$`,
            `Énergie en kilojoules :$$\\begin{aligned} Q &= m \\times c \\times \\Delta\\theta \\\\[4pt] Q &= ${v} \\times 4{,}18 \\times ${d} \\\\[4pt] Q &= ${kj}\\ \\text{kJ} \\end{aligned}$$`,
            `Conversion en kWh :$$Q = \\dfrac{${kj}}{3600} = ${fr(e, 1)}\\ \\text{kWh}$$`
          ]
        };
      }
    },
    {
      titre: 'Volume d\'un ballon contre les courts cycles',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'une maison de santé', p: [14, 24], b: [3, 6], d: [5, 8] },
          { t: 'd\'une salle polyvalente', p: [25, 45], b: [5, 12], d: [5, 8] },
          { t: 'd\'un petit hôtel', p: [18, 35], b: [6, 10], d: [5, 7] }
        ]);
        const p = rand(...lieu.p), b = rand(...lieu.b), s = p - b, t = pick([6, 8, 10]), d = rand(...lieu.d);
        const v = Math.round(s * t * 60 / (4.18 * d));
        return {
          statement: `La PAC ${lieu.t} ne peut pas descendre sous ${p} kW. Par temps doux, le bâtiment ne demande plus que ${b} kW. Le fabricant exige au moins ${t} minutes de marche à chaque démarrage.<br/><br/>L'installateur prévoit un ballon tampon dont l'eau peut se réchauffer de ${d} K. Il néglige l'eau contenue dans les tuyaux. On prend 4,18 kJ/(kg·K) pour l'eau, et 1 L pèse 1 kg.<br/><br/><strong>Quel volume minimal faut-il, en litres, arrondi à l'unité ?</strong>`,
          answer: v, tolerance: Math.max(2, 0.01 * v), unit: 'L',
          pieges: [p * t * 60 / (4.18 * d), s * t / (4.18 * d), b * t * 60 / (4.18 * d)].filter(x => Math.abs(x - v) > 0.05 * v),
          hint: 'Le ballon reçoit seulement le surplus : ce que la PAC produit moins ce que le bâtiment consomme. Pense à mettre la durée en secondes.',
          solution: [
            `Puissance en surplus :$$P = ${p} - ${b} = ${s}\\ \\text{kW}$$`,
            `Énergie à absorber pendant ${t} minutes, soit ${t * 60} s :$$Q = ${s} \\times ${t * 60} = ${s * t * 60}\\ \\text{kJ}$$`,
            `Masse d'eau nécessaire :$$\\begin{aligned} m &= \\dfrac{Q}{c \\times \\Delta\\theta} \\\\[8pt] m &= \\dfrac{${s * t * 60}}{4{,}18 \\times ${d}} = ${v}\\ \\text{kg} \\end{aligned}$$`,
            `Il faut donc au moins ${v} L. On choisit le volume du commerce juste au-dessus.`
          ]
        };
      }
    },
    {
      titre: 'Autonomie d\'une alimentation sans interruption',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'l\'automate et les alarmes de la chaufferie d\'un hôpital', u: [24, 48], c: [40, 100], p: [15, 45] },
          { t: 'la baie informatique d\'un lycée', u: [48], c: [80, 200], p: [60, 140] },
          { t: 'le poste de supervision d\'un centre aquatique', u: [48], c: [40, 100], p: [30, 70] }
        ]);
        const u = pick(lieu.u), c = 10 * rand(lieu.c[0] / 10, lieu.c[1] / 10), p = 10 * rand(...lieu.p);
        const d = pick([50, 60, 80]), r = pick([88, 90, 92]);
        const e = Math.round(u * c * d / 100 * r / 100);
        const t = Math.round(e / p * 60);
        return {
          statement: `Une alimentation sans interruption protège ${lieu.t}. Ses batteries ont une tension de ${u} V et une capacité de ${c} Ah. Pour les préserver, on ne les décharge jamais de plus de ${d} %. L'onduleur a un rendement de ${r} %, et les appareils consomment ${nb(p)} W.<br/><br/>Le responsable de la maintenance doit savoir de combien de temps il dispose en cas de coupure.<br/><br/><strong>Quelle est l'autonomie, en minutes, arrondie à l'unité ?</strong>`,
          answer: t, tolerance: Math.max(1, 0.015 * t), unit: 'min',
          pieges: [u * c / p * 60, u * c * d / 100 / p * 60, u * c * r / 100 / p * 60].filter(x => Math.abs(x - t) > Math.max(1, 0.015 * t)),
          hint: 'Calcule d\'abord l\'énergie totale des batteries, en Wh. Retire la part que l\'on ne décharge pas, puis les pertes de l\'onduleur.',
          solution: [
            `Énergie totale des batteries :$$${u} \\times ${c} = ${u * c}\\ \\text{Wh}$$`,
            `Énergie disponible pour les appareils :$$${u * c} \\times ${fr(d / 100, 2)} \\times ${fr(r / 100, 2)} = ${e}\\ \\text{Wh}$$`,
            `Autonomie :$$\\begin{aligned} t &= \\dfrac{${e}}{${p}} \\times 60 \\\\[8pt] t &= ${t}\\ \\text{min} \\end{aligned}$$`,
            'Avec des batteries âgées ou très froides, l\'autonomie réelle est plus courte.'
          ]
        };
      }
    },
    {
      titre: 'Le ballon tampon d\'un hôtel de ville',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2019',
      enonce: 'Un hôtel de ville est équipé d\'une PAC réversible. Elle alimente un ballon tampon, qui dessert les ventilo-convecteurs, les radiateurs et la centrale d\'air. En hiver, l\'eau circule à 45 °C ; en été, à 7 °C.<br/><br/>La pompe de la batterie froide de la centrale d\'air est raccordée en bas du ballon. Un stagiaire pense qu\'il s\'agit d\'un défaut de montage.<br/><br/><strong>1. À quoi sert ce ballon ? Que risque la PAC s\'il est supprimé ?<br/>2. Que réponds-tu au stagiaire ?<br/>3. En hiver, où faut-il puiser l\'eau pour les radiateurs ?</strong>',
      correction: [
        '<strong>1.</strong> Le ballon stocke de l\'énergie entre la PAC et les émetteurs. Il évite les courts cycles.<br/><br/>Sans lui, la PAC démarrerait et s\'arrêterait sans cesse quand la demande est faible. Son compresseur s\'userait vite et la consommation augmenterait.',
        '<strong>2.</strong> Le montage est correct. L\'eau froide est plus lourde que l\'eau tiède : elle reste en bas du ballon. La pompe puise donc l\'eau la plus froide. L\'eau réchauffée par la batterie revient en haut.',
        '<strong>3.</strong> En haut du ballon, là où l\'eau est la plus chaude. L\'eau refroidie par les radiateurs revient en bas.'
      ]
    },
    {
      titre: 'L\'eau glacée d\'une piscine municipale',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2018',
      enonce: 'Une PAC déshumidifie l\'air d\'une piscine. Elle produit de l\'eau glacée avec une puissance frigorifique de 76 kW, au régime 5/11 °C. Elle a deux compresseurs identiques, qui démarrent l\'un après l\'autre : elle peut donc fonctionner à 50 % ou à 100 %.<br/><br/>Le bureau d\'études veut au moins 5 minutes de marche avec un seul compresseur, même si la batterie ne demande plus de froid. L\'eau du ballon tampon peut varier de 6 K.<br/><br/><strong>1. Calcule le débit d\'eau glacée à pleine puissance.<br/>2. Calcule le volume minimal du ballon.<br/>3. Avec un seul gros compresseur de 76 kW, quel volume faudrait-il ? Conclus.<br/>4. Pourquoi faut-il calorifuger ce ballon et le vase d\'expansion du circuit ?</strong>',
      correction: [
        '<strong>1.</strong> Débit d\'eau glacée :$$q_m = \\dfrac{76}{4{,}18 \\times (11 - 5)} = 3{,}0\\ \\text{kg/s}$$Soit environ 11 m³/h.',
        '<strong>2.</strong> Un compresseur fournit 38 kW. En 5 minutes, soit 300 s, il faut absorber :$$38 \\times 300 = 11400\\ \\text{kJ}$$Masse d\'eau :$$m = \\dfrac{11400}{4{,}18 \\times 6} = 455\\ \\text{kg}$$Il faut au moins 455 L.',
        '<strong>3.</strong> L\'énergie à absorber double, donc le volume aussi : environ 910 L.<br/><br/>Partager la puissance entre deux compresseurs réduit de moitié la taille du ballon.',
        '<strong>4.</strong> Leur paroi est plus froide que l\'air humide de la piscine : l\'eau de l\'air s\'y condenserait, ferait des gouttes et corroderait le métal. Le calorifuge évite cette condensation et limite aussi les pertes de froid.'
      ]
    }
  ],

  probleme: {
    context: 'Une PAC de 12 kW chauffe une bibliothèque qui demande 5 kW en début de soirée. L\'électricité est chère de 18 h à 20 h : la mairie veut arrêter la PAC pendant ces deux heures et chauffer avec un ballon.<br/><br/>L\'eau du ballon peut passer de 47 à 35 °C. Le fournisseur propose des ballons de 500 L. On prend 4,18 kJ/(kg·K) pour l\'eau, et 1 L pèse 1 kg.',
    tasks: [
      'Calculer l\'énergie à stocker pour les deux heures, en kWh puis en kJ.',
      'Calculer le volume d\'eau nécessaire et le nombre de ballons à installer.',
      'Calculer l\'énergie réellement stockée et la durée d\'arrêt possible.',
      'Après 20 h, la PAC redémarre à 12 kW pendant que la bibliothèque demande toujours 5 kW. Calculer la durée de recharge.',
      'Donner deux inconvénients de cette solution.'
    ],
    solutions: [
      'Énergie à stocker :$$Q = 5 \\times 2 = 10\\ \\text{kWh}$$En kilojoules :$$10 \\times 3600 = 36000\\ \\text{kJ}$$',
      'L\'eau varie de 47 − 35 = 12 K :$$\\begin{aligned} m &= \\dfrac{Q}{c \\times \\Delta\\theta} \\\\[8pt] m &= \\dfrac{36000}{4{,}18 \\times 12} = 718\\ \\text{kg} \\end{aligned}$$Il faut 718 L. Un ballon de 500 L ne suffit pas : il en faut deux, soit 1 000 L.',
      'Énergie stockée dans 1 000 L :$$\\begin{aligned} Q &= \\dfrac{1000 \\times 4{,}18 \\times 12}{3600} \\\\[8pt] Q &= 13{,}9\\ \\text{kWh} \\end{aligned}$$Durée d\'arrêt possible :$$t = \\dfrac{13{,}9}{5} = 2{,}8\\ \\text{h}$$',
      'Pendant les deux heures, le ballon a fourni 10 kWh. La puissance disponible pour le recharger est de 12 − 5 = 7 kW :$$t = \\dfrac{10}{7} = 1{,}4\\ \\text{h}$$La recharge dure environ 1 h 26 min.',
      'La PAC doit chauffer l\'eau à 47 °C pour charger le ballon : son COP baisse par rapport à une eau moins chaude.<br/><br/>Les ballons prennent de la place, coûtent cher et perdent un peu de chaleur, même bien isolés.'
    ],
    finalAnswer: 'Il faut stocker 10 kWh, soit 718 L d\'eau : deux ballons de 500 L conviennent et donnent jusqu\'à 2,8 h d\'arrêt. La recharge prend environ 1 h 26 min. L\'économie dépendra de l\'écart de prix de l\'électricité et de la baisse du COP.'
  }
});
