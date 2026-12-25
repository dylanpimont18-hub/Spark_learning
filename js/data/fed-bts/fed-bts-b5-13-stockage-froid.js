/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b5-13-stockage-froid.js
   Génie climatique : stockage de froid par la glace
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b5-13-stockage-froid',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Stockage de froid par la glace',
  subtitle: 'Chaleur latente, lissage de la puissance et ballon tampon',
  keywords: ['Stockage de froid', 'Accumulation de glace', 'Chaleur latente', 'Chaleur sensible', 'Lissage', 'Ballon tampon'],

  cours: {
    intro: 'Un centre commercial a besoin de beaucoup de froid entre 12 h et 18 h, et de presque rien la nuit. Un groupe choisi pour l\'après-midi serait trop gros le reste du temps.<br/><br/>On peut faire travailler un groupe plus petit jour et nuit. La nuit, il fabrique de la glace. L\'après-midi, la glace fond et apporte le froid qui manque.',
    principe: 'Pour fondre, la glace prend beaucoup de chaleur, sans changer de température : elle reste à 0 °C. C\'est la <strong>chaleur latente de fusion</strong>. Il faut 334 kJ pour faire fondre 1 kg de glace.<br/><br/>Refroidir de l\'eau sans la geler utilise la <strong>chaleur sensible</strong>. De 12 °C à 6 °C, 1 kg d\'eau n\'emmagasine que 25 kJ. À masse égale, la glace stocke environ treize fois plus : le ballon est bien plus petit.<br/><br/><strong>La charge</strong> se fait aux heures creuses. Un fluide antigel plus froid que 0 °C gèle l\'eau du ballon. <strong>La décharge</strong> se fait à la pointe : l\'eau de retour du bâtiment se refroidit en faisant fondre la glace.<br/><br/>Il y a une contrepartie. Pour geler l\'eau, le groupe doit évaporer bien en dessous de 0 °C, au lieu de quelques degrés au-dessus. Sa puissance et son efficacité baissent. L\'économie vient surtout d\'un groupe plus petit, d\'un abonnement électrique plus faible et du prix de l\'électricité la nuit.',
    diagram: {
      title: 'Une journée avec stockage',
      svg: `
        <svg viewBox="0 0 360 266" role="img" aria-labelledby="gl-t gl-d">
          <title id="gl-t">Demande de froid et production constante sur 24 heures</title>
          <desc id="gl-d">Puissance en fonction de l'heure. La demande vaut 45 kilowatts de 0 à 8 h, 120 de 8 h à 12 h, 190 de 12 h à 18 h et 70 de 18 h à minuit. Le groupe froid produit 100 kilowatts en permanence. Quand la demande est plus faible, le stock se charge. Quand elle est plus forte, il se décharge.</desc>
          <path class="axe" d="M44 230H352M44 230V32M39.500 39L44 31L48.500 39M345 225.500L353 230L345 234.500"/>
          <path class="axe" d="M144 230V235M194 230V235M269 230V235M344 230V235M39 189.500H44M39 140H44M39 122H44M39 59H44M39 167H44"/>
          <path class="trait" d="M44 189.500H144V122H194V59H269V167H344V230"/>
          <path class="froid" d="M44 140H344"/>
          <text class="texte" x="36" y="194" font-size="13" text-anchor="end">45</text><text class="texte" x="36" y="171" font-size="13" text-anchor="end">70</text><text class="texte" x="36" y="147" font-size="13" text-anchor="end">100</text><text class="texte" x="36" y="126" font-size="13" text-anchor="end">120</text><text class="texte" x="36" y="63" font-size="13" text-anchor="end">190</text>
          <text class="texte" x="44" y="252" font-size="13" text-anchor="middle">0 h</text><text class="texte" x="144" y="252" font-size="13" text-anchor="middle">8 h</text><text class="texte" x="194" y="252" font-size="13" text-anchor="middle">12 h</text><text class="texte" x="269" y="252" font-size="13" text-anchor="middle">18 h</text><text class="texte" x="340" y="252" font-size="13" text-anchor="middle">24 h</text>
          <text class="texte-doux" x="8" y="20" font-size="13">Puissance (kW)</text>
          <text class="texte" x="94" y="170" font-size="13" text-anchor="middle">Charge</text><text class="texte" x="231" y="105" font-size="13" text-anchor="middle">Décharge</text><text class="texte" x="306" y="158" font-size="13" text-anchor="middle">Charge</text>
          <text class="texte" x="278" y="56" font-size="13">Demande</text><text class="texte" x="278" y="132" font-size="13">Groupe</text>
        </svg>`,
      caption: 'Le groupe de 100 kW couvre une pointe de 190 kW, grâce au stock.'
    },
    definitions: [
      { term: 'Chaleur latente de fusion $L_f$', def: 'Énergie nécessaire pour faire fondre 1 kg de glace à 0 °C, sans changer sa température. Pour l\'eau, elle vaut 334 kJ/kg.' },
      { term: 'Chaleur sensible', def: 'Énergie échangée quand la température d\'un corps change, sans changement d\'état.' },
      { term: 'Charge', def: 'Période où le groupe produit plus de froid que la demande et fabrique de la glace.' },
      { term: 'Décharge', def: 'Période où la glace fond et fournit du froid au bâtiment.' },
      { term: 'Lissage', def: 'Étalement de la production sur la journée. Le groupe travaille à puissance presque constante au lieu de suivre la pointe.' },
      { term: 'Bac à glace', def: 'Réservoir d\'eau dans lequel la glace se forme autour de tubes refroidis. Une variante utilise des nodules, des petites boules remplies d\'eau qui gèle.' },
      { term: 'Ballon tampon', def: 'Réserve d\'eau glacée, sans glace. Il allonge la durée de marche du compresseur et évite les démarrages trop rapprochés.' }
    ],
    formulas: [
      { tex: 'Q = m \\times L_f', legende: '$Q$ : énergie stockée dans la glace (kJ)<br/>$m$ : masse de glace (kg)<br/>$L_f = 334$ kJ/kg' },
      { tex: 'Q_{\\text{sens}} = m \\times c \\times \\Delta\\theta', legende: '$Q_{\\text{sens}}$ : énergie stockée dans l\'eau, sans glace (kJ)<br/>$c = 4{,}18$ kJ/(kg·K)<br/>$\\Delta\\theta$ : variation de température (°C)' },
      { tex: 'E = \\dfrac{Q}{3600}', legende: '$E$ : énergie (kWh), avec $Q$ en kJ<br/>1 kWh = 3 600 kJ' },
      { tex: 'P_{\\text{charge}} = \\dfrac{E}{t}', legende: '$P_{\\text{charge}}$ : puissance frigorifique moyenne pendant la charge (kW)<br/>$t$ : durée de la charge (h)' }
    ],
    method: {
      title: 'Dimensionner un stockage de glace',
      steps: [
        'Tracer la demande de froid heure par heure.',
        'Calculer l\'énergie de la journée, puis la puissance moyenne sur 24 heures.',
        'Additionner l\'énergie des périodes où la demande dépasse la production : c\'est le froid à stocker.',
        'Convertir cette énergie en kJ et calculer la masse de glace.',
        'Choisir un nombre entier de ballons, puis vérifier que la charge tient dans les heures creuses.'
      ]
    },
    example: {
      statement: 'Le bac à glace d\'une laiterie contient 800 kg de glace à la fin de la nuit. La charge a duré 8 heures.<br/><br/>Quelle énergie frigorifique est disponible pour la journée ? Quelle puissance moyenne le groupe a-t-il fournie pour fabriquer cette glace, l\'eau étant déjà à 0 °C au départ ?',
      steps: [
        'Énergie stockée :$$\\begin{aligned} Q &= m \\times L_f \\\\[8pt] Q &= 800 \\times 334 = 267200\\ \\text{kJ} \\end{aligned}$$',
        'Conversion en kWh :$$E = \\dfrac{267200}{3600} = 74{,}2\\ \\text{kWh}$$',
        'Puissance moyenne de charge :$$P_{\\text{charge}} = \\dfrac{74{,}2}{8} = 9{,}3\\ \\text{kW}$$'
      ],
      answer: 'Le bac peut fournir 74,2 kWh de froid. Le groupe a produit en moyenne 9,3 kW de froid pendant les 8 heures de charge.'
    },
    piege: '<strong>Utiliser la chaleur latente pour un ballon d\'eau glacée.</strong> Si l\'eau reste liquide, il n\'y a pas de fusion : on utilise la formule avec la variation de température. À l\'inverse, pendant que la glace fond, sa température ne change pas, donc cette formule donnerait zéro.<br/><br/>Avant de calculer, demande-toi si l\'eau change d\'état.',
    recap: [
      'Faire fondre 1 kg de glace prend 334 kJ, à 0 °C constant.',
      'À masse égale, la glace stocke bien plus de froid que l\'eau glacée.',
      'La glace se fabrique aux heures creuses et fond pendant la pointe.',
      'Le groupe est choisi près de la demande moyenne, et non pour la pointe.',
      'Fabriquer de la glace demande une évaporation plus froide : l\'efficacité du groupe baisse.'
    ]
  },

  quiz: [
    {
      q: 'Que devient la température de la glace pendant qu\'elle fond dans le ballon ?',
      options: [
        'Elle monte peu à peu de 0 °C à 6 °C',
        'Elle descend un peu, car le froid s\'en va',
        'Elle reste à 0 °C jusqu\'à la fin de la fusion',
        'Elle suit la température de l\'eau du bâtiment'
      ],
      answer: 2,
      correction: 'La chaleur reçue sert à changer l\'état de l\'eau, pas à la réchauffer. La température ne remonte qu\'une fois toute la glace fondue.'
    },
    {
      q: 'Un bac contient 500 kg de glace. Quelle énergie faut-il pour la faire fondre ?',
      options: ['167 000 kJ', '46 400 kJ', '2 090 kJ', '167 kJ'],
      answer: 0,
      correction: 'On multiplie la masse par la chaleur latente :$$Q = 500 \\times 334 = 167000\\ \\text{kJ}$$La valeur 2 090 kJ vient de la chaleur sensible, pour 1 °C de variation.'
    },
    {
      q: 'Quel bâtiment a le plus intérêt à stocker de la glace ?',
      options: [
        'Un centre de données, avec un besoin constant',
        'Un entrepôt frigorifique, avec un besoin constant',
        'Une maison qui n\'est pas climatisée',
        'Une salle de spectacle, avec un besoin de quelques heures'
      ],
      answer: 3,
      correction: 'Le stockage est utile quand la pointe est courte et forte. Avec un besoin constant, la puissance moyenne est égale à la pointe : le stock ne permet pas de réduire le groupe.'
    },
    {
      q: 'Pourquoi l\'efficacité du groupe baisse-t-elle quand il fabrique de la glace ?',
      options: [
        'Parce que l\'air extérieur est plus froid la nuit',
        'Parce que l\'évaporation doit être bien plus froide',
        'Parce que la glace réchauffe le condenseur',
        'Parce que le compresseur tourne sans interruption'
      ],
      answer: 1,
      correction: 'Pour geler l\'eau, le fluide doit s\'évaporer sous 0 °C. L\'écart avec la condensation augmente et le compresseur travaille davantage. L\'air frais de la nuit compense seulement une partie de cette perte.'
    },
    {
      q: 'Pour stocker 1 kWh de froid, quelle masse de glace faut-il environ ?',
      options: ['11 kg', '93 kg', '334 kg', '3 600 kg'],
      answer: 0,
      correction: 'Un kWh vaut 3 600 kJ :$$m = \\dfrac{3600}{334} = 10{,}8\\ \\text{kg}$$Avec de l\'eau liquide et 6 °C d\'écart, il faudrait environ 144 kg.'
    },
    {
      q: 'La demande de froid d\'un hôtel est de 1 200 kWh en 24 heures, avec une pointe à 110 kW. Quelle puissance constante suffit si le stockage est assez grand ?',
      options: ['110 kW', '100 kW', '50 kW', '11 kW'],
      answer: 2,
      correction: 'La puissance moyenne est l\'énergie divisée par la durée :$$\\dfrac{1200}{24} = 50\\ \\text{kW}$$En réalité, on ajoute une marge, car le groupe perd de la puissance quand il fabrique de la glace.'
    },
    {
      q: 'Quel est le rôle principal d\'un ballon tampon d\'eau glacée de quelques centaines de litres ?',
      options: [
        'Fournir le froid de toute une journée',
        'Filtrer les impuretés de l\'eau glacée',
        'Remplacer le vase d\'expansion du circuit',
        'Éviter des démarrages trop rapprochés du compresseur'
      ],
      answer: 3,
      correction: 'Quand la demande est faible, le ballon absorbe l\'excès de puissance et le compresseur tourne assez longtemps. Il ne stocke que quelques minutes de production. Il ne remplace pas le vase, qui absorbe la dilatation de l\'eau.'
    },
    {
      q: 'Quel liquide circule entre le groupe froid et le bac pour fabriquer la glace ?',
      options: [
        'De l\'eau pure, car elle transporte mieux le froid',
        'De l\'eau glycolée, car elle reste liquide sous 0 °C',
        'De l\'eau salée du réseau, car elle gèle plus vite',
        'De l\'huile du compresseur, car elle ne gèle pas'
      ],
      answer: 1,
      correction: 'Le liquide doit être plus froid que 0 °C pour geler l\'eau du bac, sans geler lui-même. On ajoute donc un antigel, le glycol. L\'eau pure bloquerait les tubes en gelant.'
    }
  ],

  exercices: [
    {
      titre: 'Masse de glace pour une pointe',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un théâtre pendant une représentation', p: [60, 140], h: [2, 4] },
          { t: 'd\'une laiterie au moment de la traite', p: [15, 40], h: [2, 3] },
          { t: 'd\'un centre de congrès pendant l\'après-midi', p: [120, 260], h: [4, 6] }
        ]);
        const p = rand(lieu.p[0], lieu.p[1]), h = rand(lieu.h[0], lieu.h[1]);
        const m = Math.round(p * h * 3600 / 334);
        return {
          statement: `Le groupe froid ${lieu.t} ne suffit pas. Il manque ${p} kW de froid pendant ${h} heures. Un bac à glace, chargé la nuit précédente, doit fournir ce complément.<br/><br/>On prend 334 kJ/kg pour la chaleur latente de fusion de la glace. On suppose que toute la glace fond et on néglige les pertes du bac.<br/><br/><strong>Quelle masse de glace faut-il, en kg, arrondie à l'unité ?</strong>`,
          answer: m, tolerance: Math.max(1, 0.01 * m), unit: 'kg',
          pieges: [p * h * 1000 / 334, p * 3600 / 334, p * h * 3600 / (4.18 * 6)],
          hint: 'Calcule l\'énergie à fournir en kWh, puis convertis-la en kJ. Chaque kilogramme de glace en prend une quantité connue.',
          solution: [
            `Énergie à fournir :$$\\begin{aligned} E &= ${p} \\times ${h} = ${p * h}\\ \\text{kWh} \\\\[8pt] Q &= ${p * h} \\times 3600 = ${p * h * 3600}\\ \\text{kJ} \\end{aligned}$$`,
            `Masse de glace :$$m = \\dfrac{Q}{L_f} = \\dfrac{${p * h * 3600}}{334} = ${m}\\ \\text{kg}$$`
          ]
        };
      }
    },
    {
      titre: 'Puissance pour recharger le bac',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un hôpital', m: [60, 140] },
          { t: 'd\'une brasserie artisanale', m: [12, 40] },
          { t: 'd\'un immeuble de bureaux', m: [40, 90] }
        ]);
        const m = 50 * rand(lieu.m[0], lieu.m[1]), h = rand(6, 10);
        const e = parseFloat((m * 334 / 3600).toFixed(1)), p = parseFloat((e / h).toFixed(1));
        return {
          statement: `Chaque soir, le bac à glace ${lieu.t} est vide : il ne contient plus que de l'eau à 0 °C. Pendant les ${h} heures creuses, le groupe froid doit fabriquer ${nb(m)} kg de glace pour le lendemain.<br/><br/>On prend 334 kJ/kg pour la chaleur latente de fusion, qui est aussi l'énergie à retirer pour geler l'eau. On néglige les pertes.<br/><br/><strong>Quelle puissance frigorifique moyenne le groupe doit-il fournir, en kW, arrondie au dixième ?</strong>`,
          answer: p, tolerance: Math.max(0.1, 0.01 * p), unit: 'kW',
          pieges: [e, m * 334 / 3600 / 24, m * 334 / h / 60],
          hint: 'Cherche d\'abord l\'énergie à retirer à l\'eau, en kWh. La puissance est cette énergie divisée par la durée en heures.',
          solution: [
            `Énergie à retirer :$$Q = ${m} \\times 334 = ${m * 334}\\ \\text{kJ}$$`,
            `Conversion en kWh :$$E = \\dfrac{${m * 334}}{3600} = ${fr(e, 1)}\\ \\text{kWh}$$`,
            `Puissance moyenne :$$P_{\\text{charge}} = \\dfrac{${fr(e, 1)}}{${h}} = ${fr(p, 1)}\\ \\text{kW}$$`
          ]
        };
      }
    },
    {
      titre: 'Autonomie d\'un stock en cas de panne',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'Une salle informatique', p: [12, 35], m: [5, 16] },
          { t: 'Le bloc opératoire d\'une clinique', p: [30, 60], m: [16, 40] },
          { t: 'Un laboratoire de chocolaterie', p: [8, 20], m: [4, 12] }
        ]);
        const p = rand(lieu.p[0], lieu.p[1]), m = 100 * rand(lieu.m[0], lieu.m[1]);
        const e = parseFloat((m * 334 / 3600).toFixed(1)), t = Math.round(e / p * 60);
        return {
          statement: `${lieu.t} garde ${nb(m)} kg de glace en secours. Si le groupe froid tombe en panne, une petite pompe envoie l'eau du bac vers les batteries froides. Le besoin de froid est de ${p} kW et ne change pas.<br/><br/>On prend 334 kJ/kg pour la chaleur latente de fusion, et on ne compte que la fusion de la glace. Le technicien veut savoir de combien de temps il dispose pour réparer.<br/><br/><strong>Combien de minutes le stock peut-il tenir, avec un arrondi à la minute ?</strong>`,
          answer: t, tolerance: Math.max(1, 0.01 * t), unit: 'min',
          pieges: [e / p, m * 334 / p / 3600 * 100, m / p],
          hint: 'Une puissance de 1 kW consomme 1 kJ chaque seconde. Tu peux aussi passer par les kWh et les heures.',
          solution: [
            `Énergie du stock :$$\\begin{aligned} Q &= ${m} \\times 334 = ${m * 334}\\ \\text{kJ} \\\\[8pt] E &= \\dfrac{${m * 334}}{3600} = ${fr(e, 1)}\\ \\text{kWh} \\end{aligned}$$`,
            `Durée :$$t = \\dfrac{${fr(e, 1)}}{${p}} \\times 60 = ${t}\\ \\text{min}$$`
          ]
        };
      }
    },
    {
      titre: 'Le ballon tampon d\'une piscine',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2018',
      enonce: 'La pompe à chaleur d\'une piscine produit 76 kW de froid. Son eau glacée part à 5 °C et revient à 11 °C. Un ballon tampon est placé sur ce circuit d\'eau glacée.<br/><br/>Le constructeur demande que le compresseur tourne au moins 5 minutes à chaque démarrage. Dans le pire des cas, aucune batterie ne demande de froid pendant ce temps. L\'eau du ballon peut alors se refroidir de 6 °C.<br/><br/><strong>1. Quelle est la fonction de ce ballon ?<br/>2. Calcule le volume d\'eau nécessaire.<br/>3. Quelle masse de glace stockerait la même énergie ? Pourquoi ne remplace-t-on pas ce ballon par de la glace ?<br/>4. Calcule le débit d\'eau glacée nécessaire, en m³/h.</strong>',
      correction: [
        '<strong>1.</strong> Il évite les cycles trop courts. Quand la demande est faible, le ballon reçoit le froid en trop, et le compresseur ne s\'arrête pas aussitôt.',
        '<strong>2.</strong> Énergie produite en 5 minutes, soit 300 s :$$Q = 76 \\times 300 = 22800\\ \\text{kJ}$$Masse d\'eau :$$\\begin{aligned} m &= \\dfrac{Q}{c \\times \\Delta\\theta} \\\\[8pt] m &= \\dfrac{22800}{4{,}18 \\times 6} \\\\[8pt] m &= 909\\ \\text{kg} \\end{aligned}$$Il faut environ 910 L, donc un ballon de 1 000 L. L\'eau contenue dans les tuyaux peut être déduite de ce volume.',
        '<strong>3.</strong> Masse de glace :$$m = \\dfrac{22800}{334} = 68\\ \\text{kg}$$C\'est treize fois moins. Mais il faudrait produire de l\'eau glycolée sous 0 °C, alors que ce circuit fonctionne en eau pure à 5 °C. L\'efficacité de la pompe à chaleur baisserait toute l\'année, pour un ballon qui ne sert que quelques minutes.',
        '<strong>4.</strong> Débit d\'eau glacée :$$q_m = \\dfrac{76}{4{,}18 \\times (11 - 5)} = 3{,}03\\ \\text{kg/s}$$En volume, avec 1 kg par litre :$$\\dfrac{3{,}03 \\times 3600}{1000} = 10{,}9\\ \\text{m}^3\\text{/h}$$La pompe doit donc fournir environ 11 m³/h.'
      ]
    },
    {
      titre: 'Glace ou eau glacée ?',
      type: 'libre',
      source: null,
      enonce: 'Un collège veut stocker 60 kWh de froid pour climatiser son gymnase pendant les examens. Deux solutions sont proposées.<br/><br/>Solution 1 : un bac à glace.<br/><br/>Solution 2 : une cuve d\'eau glacée, refroidie de 12 °C à 6 °C par le groupe existant, qui ne peut pas descendre sous 4 °C.<br/><br/>Le local technique a une surface libre de 4 m sur 3 m et une hauteur de 2,5 m.<br/><br/><strong>1. Calcule la masse de glace et la masse d\'eau nécessaires.<br/>2. Compare les volumes à celui du local. On prendra 1 000 kg/m³ pour l\'eau et on ajoutera 50 % au volume de la glace pour les tubes et l\'eau autour. La glace a une masse volumique de 917 kg/m³.<br/>3. Quelle solution conseilles-tu ? Quelle dépense faut-il prévoir ?</strong>',
      correction: [
        '<strong>1.</strong> Énergie à stocker :$$Q = 60 \\times 3600 = 216000\\ \\text{kJ}$$Masse de glace :$$m = \\dfrac{216000}{334} = 647\\ \\text{kg}$$Masse d\'eau glacée :$$m = \\dfrac{216000}{4{,}18 \\times 6} = 8612\\ \\text{kg}$$',
        '<strong>2.</strong> Volume du bac à glace :$$V = 1{,}5 \\times \\dfrac{647}{917} = 1{,}06\\ \\text{m}^3$$Volume de la cuve d\'eau :$$V = \\dfrac{8612}{1000} = 8{,}6\\ \\text{m}^3$$Le local mesure 30 m³. La cuve y entre, mais occupe presque un tiers du volume, sans compter l\'isolation et les accès.',
        '<strong>3.</strong> Les deux choix se défendent. La glace prend huit fois moins de place, mais le groupe existant ne peut pas descendre sous 0 °C : il faudrait le remplacer. Ici, la cuve d\'eau glacée est plus raisonnable si le sol supporte sa masse, car elle garde le groupe actuel et sa bonne efficacité. Il faut prévoir la cuve, son isolation et une pompe.'
      ]
    }
  ],

  probleme: {
    context: 'Un centre commercial demande du froid selon ce profil : 45 kW de 0 h à 8 h, 120 kW de 8 h à 12 h, 190 kW de 12 h à 18 h et 70 kW de 18 h à 24 h.<br/><br/>L\'exploitant veut installer un groupe qui produit la même puissance toute la journée, avec des ballons à glace. Chaque ballon contient 1 500 kg de glace utile. On prend 334 kJ/kg pour la chaleur latente de fusion et on néglige les pertes.',
    tasks: [
      'Calculer l\'énergie demandée en 24 heures, puis la puissance constante du groupe.',
      'Calculer l\'énergie que le stock doit fournir entre 8 h et 18 h.',
      'Vérifier que la charge pendant le reste de la journée apporte cette énergie.',
      'Calculer la masse de glace, puis le nombre de ballons.',
      'De combien la puissance du groupe est-elle réduite par rapport à une installation sans stockage ? Citer une limite de ce calcul.'
    ],
    solutions: [
      'Énergie de la journée :$$\\begin{aligned} E &= 45 \\times 8 + 120 \\times 4 + 190 \\times 6 + 70 \\times 6 \\\\[8pt] E &= 360 + 480 + 1140 + 420 \\\\[8pt] E &= 2400\\ \\text{kWh} \\end{aligned}$$Puissance moyenne :$$\\dfrac{2400}{24} = 100\\ \\text{kW}$$',
      'Le stock fournit ce qui dépasse 100 kW :$$(120 - 100) \\times 4 + (190 - 100) \\times 6 = 620\\ \\text{kWh}$$',
      'Le groupe produit trop de 0 h à 8 h et de 18 h à 24 h :$$(100 - 45) \\times 8 + (100 - 70) \\times 6 = 620\\ \\text{kWh}$$La charge est égale à la décharge : le bilan est équilibré.',
      'Masse de glace :$$m = \\dfrac{620 \\times 3600}{334} = 6683\\ \\text{kg}$$Nombre de ballons :$$\\dfrac{6683}{1500} = 4{,}5$$Il faut 5 ballons.',
      'Sans stockage, il faudrait 190 kW. La réduction est de :$$\\dfrac{190 - 100}{190} \\times 100 = 47\\ \\%$$En réalité, le groupe est moins puissant quand il fabrique de la glace, et le bac perd un peu de froid. Il faut donc un groupe un peu plus gros que 100 kW en régime normal.'
    ],
    finalAnswer: 'Un groupe de 100 kW et 5 ballons de 1 500 kg de glace couvrent une pointe de 190 kW. Le stock fournit 620 kWh entre 8 h et 18 h. La puissance installée baisse de 47 %, avant d\'ajouter une marge pour la fabrication de la glace.'
  }
});
