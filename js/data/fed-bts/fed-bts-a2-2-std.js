/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-a2-2-std.js
   Génie climatique : simulation thermique dynamique
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-a2-2-std',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Simulation thermique dynamique',
  subtitle: 'Lire les résultats d\'une étude et juger le confort d\'été',
  keywords: ['Simulation thermique dynamique', 'STD', 'Confort d\'été', 'Inertie thermique', 'Heures d\'inconfort', 'Degrés-heures'],

  cours: {
    intro: 'Un collège va être construit, et la direction craint les classes surchauffées en juin et en septembre. Faut-il poser des brise-soleil, ventiler la nuit, ou les deux ?<br/><br/>Le bureau d\'études calcule la température de chaque salle, heure par heure, avant même le début du chantier. C\'est la simulation thermique dynamique (STD). Le technicien doit savoir lire les résultats et choisir la bonne solution.',
    principe: 'Un calcul de déperditions prend une seule température extérieure, la plus froide. Il suffit pour choisir une chaudière, mais il ne dit rien d\'une journée d\'été.<br/><br/>La STD, elle, avance <strong>heure par heure</strong>. À partir d\'une maquette numérique du bâtiment, d\'un fichier météo et d\'horaires d\'occupation, elle calcule la température de chaque local à chaque pas de temps.<br/><br/><strong>Pourquoi le temps compte.</strong> Une dalle ou un mur en béton absorbe de la chaleur pendant le jour, puis la rend plus tard. C\'est l\'<strong>inertie thermique</strong>. Elle limite et retarde le pic de température, à condition de refroidir le béton pendant la nuit.<br/><br/><strong>Un résultat dépend des hypothèses.</strong> Une salle simulée vide ou avec des stores toujours fermés paraîtra confortable. Avant de conclure, on vérifie donc la météo, l\'occupation et le seuil de confort retenus.',
    diagram: {
      title: 'Une journée de canicule dans un bureau',
      svg: `
        <svg viewBox="0 0 360 260" role="img" aria-labelledby="sd-t sd-d">
          <title id="sd-t">Température d'un bureau pendant une journée de canicule</title>
          <desc id="sd-d">La température du bureau descend jusqu'à 23 °C vers 6 h, monte, dépasse le seuil de 28 °C à 12 h, atteint 33 °C vers 15 h, puis repasse sous le seuil à 19 h. L'inconfort dure 7 heures.</desc>
          <path class="axe" d="M44 20V212H346"/>
          <path class="pointille" d="M44 128H346M188 128V212M272 128V212"/>
          <path class="chaud" d="M44 177C70 192 96 198 116 198C134 198 144 184 152 170C164 152 176 146 188 128C200 110 208 58 226 58C244 58 258 108 272 128C288 150 310 164 332 170"/>
          <circle class="point" cx="188" cy="128" r="4.500"/>
          <circle class="point" cx="272" cy="128" r="4.500"/>
          <circle class="point" cx="226" cy="58" r="4.500"/>
          <path class="axe" d="M188 190H272M195 185.500L188 190L195 194.500M265 185.500L272 190L265 194.500"/>
          <text class="accent" x="230" y="180" font-size="13" text-anchor="middle">7 h</text>
          <text class="texte" x="52" y="120" font-size="13">Seuil 28 °C</text>
          <text class="texte" x="226" y="46" font-size="13" text-anchor="middle">33 °C</text>
          <text class="texte-doux" x="52" y="28" font-size="13">θ du bureau (°C)</text>
          <text class="texte-doux" x="44" y="230" font-size="13" text-anchor="middle">0 h</text>
          <text class="texte-doux" x="116" y="230" font-size="13" text-anchor="middle">6 h</text>
          <text class="texte-doux" x="188" y="230" font-size="13" text-anchor="middle">12 h</text>
          <text class="texte-doux" x="272" y="230" font-size="13" text-anchor="middle">19 h</text>
          <text class="texte-doux" x="332" y="230" font-size="13" text-anchor="middle">24 h</text>
        </svg>`,
      caption: 'Le bureau dépasse 28 °C de 12 h à 19 h, avec un pic à 33 °C vers 15 h.'
    },
    definitions: [
      { term: 'Maquette numérique', def: 'Modèle du bâtiment en trois dimensions, avec ses dimensions, ses matériaux et ses vitrages. Elle fournit les données du calcul.' },
      { term: 'Pas de temps', def: 'Durée entre deux calculs de température, souvent une heure ou moins.' },
      { term: 'Inertie thermique', def: 'Capacité d\'un bâtiment à stocker de la chaleur dans ses matériaux lourds. Elle réduit et retarde les variations de température.' },
      { term: 'Seuil de confort', def: 'Température au-dessus de laquelle on considère que l\'occupant a trop chaud. Il est fixé par le cahier des charges ou la réglementation, souvent entre 26 et 28 °C.' },
      { term: 'Heures d\'inconfort', def: 'Nombre d\'heures où la température du local dépasse le seuil de confort. Elles mesurent la durée de l\'inconfort.' },
      { term: 'Degrés-heures $DH$', def: 'Somme des dépassements du seuil, heure après heure, en °C·h. Ils tiennent compte de la durée et de l\'importance de l\'inconfort.' },
      { term: 'Surventilation nocturne', def: 'Ventilation renforcée pendant la nuit, quand l\'air extérieur est plus frais que le bâtiment. Elle refroidit les matériaux lourds avant la journée suivante.' }
    ],
    formulas: [
      { tex: '\\text{part d\'inconfort} = \\dfrac{N_{\\text{inconfort}}}{N_{\\text{total}}} \\times 100', legende: 'part en %<br/>$N_{\\text{inconfort}}$ : nombre d\'heures au-dessus du seuil<br/>$N_{\\text{total}}$ : nombre d\'heures étudiées (période entière ou heures d\'occupation, à préciser)' },
      { tex: 'DH = \\sum (\\theta_{\\text{h}} - \\theta_{\\text{seuil}})', legende: '$DH$ : degrés-heures (°C·h)<br/>$\\theta_{\\text{h}}$ : température du local pendant l\'heure h (°C)<br/>On compte seulement les heures où $\\theta_{\\text{h}}$ dépasse $\\theta_{\\text{seuil}}$.' },
      { tex: 'Q = \\dfrac{\\rho \\times V \\times c \\times \\Delta\\theta}{3{,}6 \\times 10^6}', legende: '$Q$ : chaleur stockée ou rendue par un matériau (kWh)<br/>$\\rho$ : masse volumique (kg/m³) ; $V$ : volume (m³)<br/>$c$ : capacité thermique massique (J/(kg·K))<br/>$\\Delta\\theta$ : variation de température du matériau (°C)' }
    ],
    method: {
      title: 'Exploiter les résultats d\'une simulation',
      steps: [
        'Repérer le local, la période et le fichier météo utilisés.',
        'Relever le seuil de confort et les horaires d\'occupation retenus par l\'étude.',
        'Compter les heures au-dessus du seuil, puis calculer leur part.',
        'Calculer ou relever les degrés-heures, pour connaître l\'importance des dépassements.',
        'Comparer au cahier des charges, puis comparer les variantes entre elles avec les mêmes hypothèses.'
      ]
    },
    example: {
      statement: 'Une simulation donne la température d\'un bureau pendant une journée de canicule. Le seuil de confort est de 28 °C. De 12 h à 19 h, les moyennes de chaque heure sont : 29 ; 31 ; 32,5 ; 32,5 ; 31,5 ; 30 et 28,5 °C. Le reste du temps, le bureau est sous 28 °C.<br/><br/>Calculer la part d\'heures d\'inconfort sur la journée, puis les degrés-heures.',
      steps: [
        'Nombre d\'heures au-dessus de 28 °C : de 12 h à 19 h, soit 7 h.',
        'Part d\'heures d\'inconfort sur 24 h :$$\\dfrac{7}{24} \\times 100 = 29{,}2\\ \\%$$',
        'Dépassement de chaque heure : 1 ; 3 ; 4,5 ; 4,5 ; 3,5 ; 2 et 0,5 °C.',
        'Degrés-heures :$$\\begin{aligned} DH &= 1 + 3 + 4{,}5 + 4{,}5 \\\\[8pt] &\\quad + 3{,}5 + 2 + 0{,}5 \\\\[8pt] DH &= 19\\ \\text{°C·h} \\end{aligned}$$'
      ],
      answer: 'Le bureau est inconfortable 29,2 % de la journée, avec 19 °C·h de dépassement. Il dépasse le seuil de 2,7 °C en moyenne pendant ces 7 heures : il faut agir sur le soleil et sur la ventilation de nuit.'
    },
    piege: '<strong>Comparer deux solutions avec le seul nombre d\'heures.</strong> Dix heures à 28,5 °C et dix heures à 34 °C donnent la même part d\'inconfort, avec un seuil de 28 °C. Les occupants, eux, ne vivent pas la même chose.<br/><br/>Regarde aussi les degrés-heures : 5 °C·h dans le premier cas, 60 °C·h dans le second. Vérifie enfin que les deux calculs portent sur la même période et le même seuil.',
    recap: [
      'La STD calcule la température d\'un local heure par heure, pendant une journée ou une année.',
      'Elle tient compte de l\'inertie, du soleil et de l\'occupation, ce qu\'un calcul à température fixe ne fait pas.',
      'Les heures d\'inconfort mesurent une durée ; les degrés-heures ajoutent l\'importance du dépassement.',
      'L\'inertie améliore le confort d\'été si le bâtiment est refroidi la nuit.',
      'Un résultat n\'a de sens qu\'avec ses hypothèses : météo, occupation, seuil.'
    ]
  },

  quiz: [
    {
      q: 'Qu\'apporte une simulation thermique dynamique par rapport à un calcul de déperditions ?',
      options: [
        'La puissance de la chaudière au jour le plus froid',
        'L\'évolution de la température heure par heure',
        'La température moyenne du local sur une année',
        'La mesure de la température dans le bâtiment construit'
      ],
      answer: 1,
      correction: 'La simulation suit la température au cours du temps. La puissance de chauffage vient du calcul de déperditions, à température extérieure fixe. Une simulation est un calcul : elle ne remplace pas une mesure sur place.'
    },
    {
      q: 'Une salle dépasse le seuil de confort pendant 18 h, sur une période étudiée de 120 h. Quelle est la part d\'heures d\'inconfort ?',
      options: ['6,7 %', '18 %', '85 %', '15 %'],
      answer: 3,
      correction: 'On divise par la durée étudiée :$$\\dfrac{18}{120} \\times 100 = 15\\ \\%$$La valeur 85 % est la part d\'heures confortables. La valeur 6,7 vient du rapport inversé.'
    },
    {
      q: 'Avec un seuil de 28 °C, une salle est à 29 °C, puis 31 °C, puis 27 °C pendant trois heures successives. Combien de degrés-heures compte-t-on ?',
      options: ['4 °C·h', '3 °C·h', '2 °C·h', '87 °C·h'],
      answer: 0,
      correction: 'Les deux premières heures dépassent le seuil de 1 °C et de 3 °C, soit 4 °C·h. L\'heure à 27 °C ne compte pas : retirer 1 donnerait 3, comme si une heure fraîche effaçait une heure trop chaude.'
    },
    {
      q: 'Deux classes ont chacune 40 h d\'inconfort. La première compte 30 °C·h de dépassement, la seconde 120 °C·h. Que peut-on dire ?',
      options: [
        'Les deux classes offrent le même confort en été',
        'La première classe est inconfortable plus longtemps',
        'La seconde classe dépasse davantage le seuil',
        'La seconde classe est occupée par plus d\'élèves'
      ],
      answer: 2,
      correction: 'La durée est la même, mais le dépassement moyen est de 0,75 °C dans la première et de 3 °C dans la seconde. Les degrés-heures ne disent rien, à eux seuls, du nombre d\'occupants.'
    },
    {
      q: 'Quel est l\'effet d\'une forte inertie thermique pendant une journée chaude ?',
      options: [
        'Le pic de température est plus faible et plus tardif',
        'Le pic de température est plus élevé et plus précoce',
        'La température du local reste égale à celle de l\'extérieur',
        'Les vitrages laissent entrer moins de rayonnement solaire'
      ],
      answer: 0,
      correction: 'Les matériaux lourds absorbent une partie de la chaleur, puis la rendent plus tard. L\'inertie n\'arrête pas le soleil : c\'est le rôle des protections solaires.'
    },
    {
      q: 'Pourquoi ventiler fortement un bâtiment en béton pendant les nuits d\'été ?',
      options: [
        'Pour réchauffer l\'air avant l\'arrivée des occupants',
        'Pour augmenter l\'humidité de l\'air des salles',
        'Pour empêcher le soleil de chauffer les vitrages',
        'Pour évacuer la chaleur stockée dans le béton'
      ],
      answer: 3,
      correction: 'L\'air extérieur, plus frais la nuit, refroidit le béton. Le lendemain, il peut de nouveau absorber de la chaleur. La ventilation de nuit n\'a aucun effet sur le rayonnement solaire reçu le jour.'
    },
    {
      q: 'Une étude annonce 2 % d\'heures d\'inconfort dans une salle de classe. Quelle vérification faut-il faire en premier ?',
      options: [
        'Le nom du logiciel et la date du calcul',
        'Le seuil, la météo et l\'occupation retenus',
        'La puissance de la chaudière du bâtiment',
        'La température de la salle au mois de janvier'
      ],
      answer: 1,
      correction: 'Avec un seuil élevé, un été doux ou une salle vide, n\'importe quel bâtiment paraît confortable. La part dépend aussi du total : 8 760 h dans l\'année ou seulement les heures de cours.'
    },
    {
      q: 'Une façade sud très vitrée surchauffe en été. Quelle solution agit directement sur la cause principale ?',
      options: [
        'Augmenter l\'épaisseur d\'isolant de la toiture',
        'Baisser la température de consigne du chauffage',
        'Poser des protections solaires à l\'extérieur',
        'Fermer les entrées d\'air pendant la nuit'
      ],
      answer: 2,
      correction: 'Le soleil entre par les vitrages : une protection extérieure l\'arrête avant la vitre. Fermer les entrées d\'air la nuit empêcherait au contraire d\'évacuer la chaleur.'
    }
  ],

  exercices: [
    {
      titre: 'Part d\'heures d\'inconfort',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un bureau orienté au sud', p: 'une semaine de canicule', N: 168, h: [18, 70] },
          { t: 'd\'une salle de classe au dernier étage', p: 'les heures de cours du mois de juin', N: 120, h: [10, 45] },
          { t: 'd\'une chambre de maison de retraite', p: 'tout le mois de juillet', N: 744, h: [60, 280] }
        ]);
        const s = pick([26, 27, 28]);
        let h; do { h = rand(lieu.h[0], lieu.h[1]); } while (Math.abs(h - lieu.N / 10) < 3 || Math.abs(h - lieu.N / 2) < 3);
        const r = parseFloat((h / lieu.N * 100).toFixed(1));
        return {
          statement: `Le bureau d'études a simulé la température ${lieu.t}. La période étudiée couvre ${lieu.p}, soit ${lieu.N} h. Le seuil de confort est fixé à ${s} °C, et la simulation compte ${h} h au-dessus de ce seuil.<br/><br/>Le cahier des charges fixe un objectif en pourcentage.<br/><br/><strong>Quelle est la part d'heures d'inconfort sur la période, en %, arrondie au dixième ?</strong>`,
          answer: r, tolerance: 0.1, unit: '%',
          pieges: [100 - r, lieu.N / h, h / lieu.N, h / 24],
          hint: 'Compare le nombre d\'heures trop chaudes à toutes les heures étudiées. La température du seuil ne sert pas dans ce calcul.',
          solution: [
            `La part d'inconfort est le rapport entre les heures au-dessus du seuil et les heures étudiées :$$\\dfrac{${h}}{${lieu.N}} \\times 100 = ${fr(r, 1)}\\ \\%$$`
          ]
        };
      }
    },
    {
      titre: 'Degrés-heures d\'un après-midi',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'une salle de réunion vitrée', b: [-0.5, 1, 2.5, 3.5, 2, -1] },
          { t: 'un atelier sous une toiture légère', b: [0.5, 2.5, 4, 4.5, 3, -0.5] },
          { t: 'une classe dont les stores sont restés ouverts', b: [-1, 0.5, 1.5, 3, 2.5, 1] }
        ]);
        const s = pick([26, 27, 28]);
        let e, dh, tout, n;
        do {
          e = lieu.b.map(x => x + 0.5 * rand(-1, 1)); dh = e.filter(x => x > 0).reduce((a, b) => a + b, 0);
          tout = e.reduce((a, b) => a + b, 0); n = e.filter(x => x > 0).length;
        } while (Math.abs(dh - tout) < 0.5 || Math.abs(dh - n) < 0.5 || dh > 20);
        const pos = e.filter(x => x > 0);
        return {
          statement: `Une simulation donne la température moyenne de chaque heure dans ${lieu.t}, un jour de septembre, de 12 h à 18 h : ${e.map(x => nb(s + x, 1)).join(' ; ')} °C. Le seuil de confort est de ${s} °C, et le reste de la journée est sous ce seuil.<br/><br/>Nora veut comparer cette salle à une autre, qui a le même nombre d'heures d'inconfort.<br/><br/><strong>Combien de degrés-heures compte cette journée, en °C·h, au dixième ?</strong>`,
          answer: dh, tolerance: 0.1, unit: '°C·h',
          pieges: [tout, n, Math.max(...e)],
          hint: 'Pour chaque heure, calcule l\'écart avec le seuil. Garde seulement les heures au-dessus du seuil, puis additionne.',
          solution: [
            `Heures au-dessus de ${s} °C : il y en a ${n}. Leurs dépassements sont, en °C : ${pos.map(x => nb(x, 1)).join(' ; ')}.`,
            `Les autres heures ne comptent pas : une heure plus fraîche n'efface pas une heure trop chaude.`,
            `Somme des dépassements :$$DH = ${fr(dh, 1)}\\ \\text{°C·h}$$`
          ]
        };
      }
    },
    {
      titre: 'Chaleur stockée dans une dalle',
      source: null,
      generate() {
        const m = pick([
          { t: 'La dalle en béton d\'une salle de classe reste apparente au plafond', o: 'la dalle', S: [50, 80], e: [0.16, 0.2, 0.22], rho: 2300, c: 1000 },
          { t: 'Dans une bibliothèque, un mur intérieur en brique pleine reçoit le soleil de l\'après-midi', o: 'le mur', S: [20, 45], e: [0.11, 0.22], rho: 1800, c: 900 }
        ]);
        const S = rand(m.S[0], m.S[1]), e = pick(m.e), d = rand(2, 4);
        const V = parseFloat((S * e).toFixed(1)), Q = parseFloat((m.rho * V * m.c * d / 3.6e6).toFixed(1));
        return {
          statement: `${m.t}. Sa surface est de ${S} m² et son épaisseur de ${Math.round(e * 100)} cm. La simulation montre que sa température moyenne augmente de ${d} °C entre le matin et le soir.<br/><br/>Le matériau a une masse volumique de ${nb(m.rho)} kg/m³ et une capacité thermique massique de ${nb(m.c)} J/(kg·K). La ventilation de nuit devra évacuer la chaleur stockée.<br/><br/><strong>Quelle énergie ${m.o} a-t-${m.o === 'la dalle' ? 'elle' : 'il'} stockée, en kWh, arrondie au dixième ?</strong>`,
          answer: Q, tolerance: Math.max(0.1, parseFloat((Q * 0.02).toFixed(2))), unit: 'kWh',
          pieges: [m.rho * V * m.c * d / 1000, Q * 3.6, m.rho * S * m.c * d / 3.6e6],
          hint: 'Calcule le volume avec une épaisseur en mètres, puis la masse. Pour passer des joules aux kilowattheures, divise par 3 600 000.',
          solution: [
            `Volume du matériau :$$V = ${S} \\times ${fr(e, 2)} = ${fr(V, 1)}\\ \\text{m}^3$$`,
            `Énergie stockée, en joules puis en kWh :$$\\begin{aligned} Q &= \\dfrac{\\rho \\times V \\times c \\times \\Delta\\theta}{3{,}6 \\times 10^6} \\\\[8pt] Q &= \\dfrac{${m.rho} \\times ${fr(V, 1)} \\times ${m.c} \\times ${d}}{3{,}6 \\times 10^6} \\\\[8pt] Q &= ${fr(Q, 1)}\\ \\text{kWh} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Chauffer un lycée au bon moment',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'La simulation d\'un lycée très bien isolé montre la température des classes au début de janvier. Pendant les vacances, les salles restent à 15 °C. Le chauffage repart environ 24 h avant la rentrée. Les jours de cours, les salles sont à 19 °C, puis à 17 °C la nuit.<br/><br/>Pour le week-end, la consigne est de 15 °C. Pourtant, la courbe ne descend jamais jusqu\'à cette valeur pendant ces deux jours.<br/><br/><strong>1. Pourquoi baisser la température pendant les vacances et la nuit ?<br/>2. Pourquoi relancer le chauffage un jour avant la rentrée ?<br/>3. Pourquoi les classes n\'atteignent-elles pas 15 °C le week-end ?</strong>',
      correction: [
        '<strong>1.</strong> Les pertes de chaleur sont proportionnelles à l\'écart entre l\'intérieur et l\'extérieur. Quand les salles sont vides, on réduit cet écart, donc la consommation.',
        '<strong>2.</strong> Pendant les vacances, les murs et les dalles ont refroidi. Il faut les réchauffer en même temps que l\'air, ce qui prend du temps à cause de l\'inertie.<br/><br/>La relance permet d\'accueillir les élèves dans des salles à la bonne température.',
        '<strong>3.</strong> Le bâtiment est très bien isolé et son inertie lui fait garder la chaleur. Il se refroidit lentement : deux jours ne suffisent pas pour descendre jusqu\'à 15 °C.<br/><br/>Un calcul à température fixe n\'aurait pas montré ce résultat.'
      ]
    },
    {
      titre: 'Des brasseurs d\'air dans les classes',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'En septembre, la simulation d\'un lycée annonce souvent plus de 28 °C dans les classes. Le bureau d\'études propose deux ventilateurs de plafond par salle.<br/><br/>Un après-midi, l\'air est à 29 °C avec 60 % d\'humidité relative. Le document technique indique que, dans ces conditions, un air à 0,5 m/s fait baisser la température ressentie de 3 °C. L\'objectif est une température ressentie de 26 °C au maximum.<br/><br/><strong>1. Les ventilateurs permettent-ils d\'atteindre l\'objectif ?<br/>2. Refroidissent-ils l\'air de la salle ? Explique leur effet sur les élèves.<br/>3. Pourquoi ne pas régler une vitesse d\'air bien plus élevée ?</strong>',
      correction: [
        '<strong>1.</strong> Température ressentie :$$29 - 3 = 26\\ \\text{°C}$$L\'objectif est atteint, sans marge.',
        '<strong>2.</strong> Non, l\'air de la salle reste à 29 °C.<br/><br/>L\'air en mouvement augmente l\'échange de chaleur par convection à la surface de la peau. Il accélère aussi l\'évaporation de la transpiration, qui prend de la chaleur au corps. Les élèves ont donc moins chaud.',
        '<strong>3.</strong> Un air trop rapide crée une sensation de courant d\'air, fait voler les feuilles et augmente le bruit. Il faut un compromis entre rafraîchissement et confort de travail.'
      ]
    },
    {
      titre: 'Choisir entre trois variantes',
      type: 'libre',
      source: null,
      enonce: 'Pour une médiathèque, une étude compare trois variantes sur la même période d\'été, avec le même seuil de 27 °C et 600 h d\'ouverture.<br/><br/>Variante A, stores intérieurs : 90 h d\'inconfort et 270 °C·h.<br/>Variante B, brise-soleil extérieurs : 48 h et 72 °C·h.<br/>Variante C, brise-soleil extérieurs et surventilation nocturne : 24 h et 24 °C·h.<br/><br/>Le cahier des charges accepte au maximum 5 % d\'heures d\'inconfort.<br/><br/><strong>1. Calcule la part d\'heures d\'inconfort de chaque variante.<br/>2. Calcule le dépassement moyen pendant les heures d\'inconfort.<br/>3. Quelle variante conseilles-tu ? Que faut-il encore vérifier ?</strong>',
      correction: [
        '<strong>1.</strong> Part d\'heures d\'inconfort :$$\\begin{aligned} \\text{A} &: \\dfrac{90}{600} \\times 100 = 15\\ \\% \\\\[8pt] \\text{B} &: \\dfrac{48}{600} \\times 100 = 8\\ \\% \\\\[8pt] \\text{C} &: \\dfrac{24}{600} \\times 100 = 4\\ \\% \\end{aligned}$$',
        '<strong>2.</strong> Dépassement moyen, en divisant les degrés-heures par les heures d\'inconfort :$$\\begin{aligned} \\text{A} &: \\dfrac{270}{90} = 3\\ \\text{°C} \\\\[8pt] \\text{B} &: \\dfrac{72}{48} = 1{,}5\\ \\text{°C} \\\\[8pt] \\text{C} &: \\dfrac{24}{24} = 1\\ \\text{°C} \\end{aligned}$$',
        '<strong>3.</strong> Seule la variante C respecte la limite de 5 %. Ses dépassements sont aussi les plus faibles.<br/><br/>Il faut encore vérifier le coût, le bruit et la sécurité des ouvertures la nuit, la consommation des ventilateurs, ainsi que la météo utilisée dans l\'étude.'
      ]
    }
  ],

  probleme: {
    context: 'Un maître d\'ouvrage compare deux solutions pour un bureau, pendant une semaine de canicule de 168 h. Le seuil de confort est de 28 °C et le bureau est occupé 50 h par semaine.<br/><br/>Sans protection solaire, la simulation donne 52 h d\'inconfort, dont 30 h pendant l\'occupation, et 130 °C·h. Avec des brise-soleil et une surventilation nocturne, elle donne 9 h d\'inconfort, dont 5 h pendant l\'occupation, et 8 °C·h. Le contrat fixe un maximum de 10 % des heures d\'occupation.',
    tasks: [
      'Calculer la part d\'heures d\'inconfort sur la semaine entière, pour chaque solution.',
      'Calculer cette part sur les heures d\'occupation seulement.',
      'Calculer le dépassement moyen du seuil pendant les heures d\'inconfort.',
      'Dire quelle solution respecte le contrat, et expliquer le rôle de chaque équipement.'
    ],
    solutions: [
      'Sans protection :$$\\dfrac{52}{168} \\times 100 = 31{,}0\\ \\%$$Avec brise-soleil et surventilation :$$\\dfrac{9}{168} \\times 100 = 5{,}4\\ \\%$$',
      'Sans protection :$$\\dfrac{30}{50} \\times 100 = 60\\ \\%$$Avec brise-soleil et surventilation :$$\\dfrac{5}{50} \\times 100 = 10\\ \\%$$La part double presque, parce que l\'inconfort tombe surtout pendant les heures de travail.',
      'Sans protection :$$\\dfrac{130}{52} = 2{,}5\\ \\text{°C}$$Avec brise-soleil et surventilation :$$\\dfrac{8}{9} = 0{,}9\\ \\text{°C}$$',
      'Seule la seconde solution respecte le contrat, tout juste, avec 10 % des heures d\'occupation.<br/><br/>Les brise-soleil arrêtent le rayonnement avant qu\'il entre par les vitres. La surventilation évacue la nuit la chaleur stockée dans les murs et les dalles.'
    ],
    finalAnswer: 'Les brise-soleil et la surventilation font passer l\'inconfort de 60 % à 10 % des heures d\'occupation, et le dépassement moyen de 2,5 °C à 0,9 °C. Le contrat est respecté sans marge : une vague de chaleur plus forte suffirait à dépasser la limite.'
  }
});
