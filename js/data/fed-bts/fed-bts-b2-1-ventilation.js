/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b2-1-ventilation.js
   Génie climatique : ventilation
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b2-1-ventilation',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Ventilation',
  subtitle: 'Débit d\'air neuf, simple flux, double flux et récupération de chaleur',
  keywords: ['Air neuf', 'VMC', 'Simple flux', 'Double flux', 'Récupérateur de chaleur', 'Efficacité', 'CO₂'],

  cours: {
    intro: 'Ventiler, c\'est remplacer l\'air d\'un local par de l\'air neuf pris dehors. On évacue ainsi le CO₂, l\'humidité, les odeurs et les polluants.<br/><br/>En hiver, cet air neuf est froid et il faut le chauffer. Un bon projet apporte le débit nécessaire aux occupants, puis récupère la chaleur de l\'air évacué.',
    principe: '<strong>Le débit d\'air neuf.</strong> Il dépend du nombre d\'occupants et de leur activité. Le code du travail fixe un minimum pour les salariés : 25 m³/h par personne dans un bureau, 30 m³/h dans un local de restauration, de vente ou de réunion, 45 m³/h dans un atelier avec travail physique léger. Pour le public, le règlement sanitaire départemental donne ses propres valeurs.<br/><br/><strong>Simple flux.</strong> Un ventilateur extrait l\'air des pièces humides. L\'air neuf entre par des entrées d\'air dans les pièces sèches, à la température extérieure. Toute la chaleur de l\'air extrait part dehors.<br/><br/><strong>Double flux.</strong> Un ventilateur extrait l\'air et un autre souffle l\'air neuf. Les deux airs traversent un échangeur sans se mélanger : l\'air extrait préchauffe l\'air neuf.<br/><br/><strong>Deux familles de récupérateurs.</strong> L\'échangeur à plaques sépare bien les deux airs, mais il peut givrer par grand froid. L\'échangeur rotatif est souvent plus efficace, et il peut transférer aussi de l\'humidité. Il laisse passer un peu d\'air extrait vers l\'air neuf : on l\'évite quand l\'air extrait est pollué ou vient de sanitaires.',
    diagram: {
      title: 'Le double flux en hiver',
      svg: `
        <svg viewBox="0 0 360 212" role="img" aria-labelledby="ve-t ve-d">
          <title id="ve-t">Échangeur d'une ventilation double flux en hiver</title>
          <desc id="ve-d">L'air extrait du local, à 19 °C, traverse l'échangeur vers la gauche et sort rejeté à 2,5 °C. L'air neuf, à -3 °C, traverse l'échangeur vers la droite et arrive soufflé à 13,5 °C. La chaleur passe de l'air extrait à l'air neuf.</desc>
          <rect class="trait" x="125" y="52" width="110" height="128"/>
          <path class="trait-doux" d="M125 116H235"/>
          <path class="chaud" d="M350 84H14M23 79L13 84L23 89"/>
          <path class="froid" d="M10 148H346M337 143L347 148L337 153"/>
          <path class="chaud" d="M150 92V138M145.500 131L150 139L154.500 131"/>
          <text class="texte" x="164" y="111" font-size="13">Chaleur</text>
          <text class="texte-doux" x="10" y="20" font-size="13">Extérieur</text>
          <text class="texte-doux" x="350" y="20" font-size="13" text-anchor="end">Local</text>
          <text class="texte" x="180" y="42" font-size="13" text-anchor="middle">Échangeur</text>
          <text class="texte" x="10" y="72" font-size="13">Air rejeté</text>
          <text class="texte" x="10" y="104" font-size="13">2,5 °C</text>
          <text class="texte" x="350" y="72" font-size="13" text-anchor="end">Air extrait</text>
          <text class="texte" x="350" y="104" font-size="13" text-anchor="end">19 °C</text>
          <text class="texte" x="10" y="136" font-size="13">Air neuf</text>
          <text class="texte" x="10" y="168" font-size="13">-3 °C</text>
          <text class="texte" x="350" y="136" font-size="13" text-anchor="end">Air soufflé</text>
          <text class="texte" x="350" y="168" font-size="13" text-anchor="end">13,5 °C</text>
        </svg>`,
      caption: 'Les deux airs se croisent dans l\'échangeur sans se mélanger. Ici, l\'efficacité est de 75 %.'
    },
    definitions: [
      { term: 'Air neuf', def: 'Air pris à l\'extérieur et amené dans le local. Un air recyclé, même filtré, n\'est pas de l\'air neuf.' },
      { term: 'Taux d\'air neuf', def: 'Part de l\'air neuf dans le débit total soufflé par une centrale, en pourcentage.' },
      { term: 'Efficacité $\\eta$ d\'un récupérateur', def: 'Rapport entre l\'échauffement réel de l\'air neuf et l\'échauffement maximal possible, qui l\'amènerait à la température de l\'air extrait. On la compare à débits égaux.' },
      { term: 'By-pass', def: 'Passage qui contourne l\'échangeur. Il sert quand récupérer la chaleur est inutile, par exemple une nuit d\'été.' },
      { term: 'Free cooling', def: 'Rafraîchissement gratuit d\'un local avec de l\'air extérieur plus frais que l\'air intérieur. En français : surventilation.' },
      { term: 'Concentration en CO₂', def: 'Indicateur du renouvellement d\'air, en ppm (parties par million). Le règlement sanitaire départemental fixe un maximum de 1 000 ppm, avec une tolérance à 1 300 ppm dans les locaux non-fumeurs.' }
    ],
    formulas: [
      { tex: 'q_{v,\\text{AN}} = n \\times q_{\\text{pers}}', legende: '$q_{v,\\text{AN}}$ : débit d\'air neuf (m³/h)<br/>$n$ : nombre d\'occupants<br/>$q_{\\text{pers}}$ : débit d\'air neuf par personne (m³/h)' },
      { tex: 'P = 0{,}34 \\times q_v \\times (\\theta_i - \\theta_e)', legende: '$P$ : puissance pour chauffer l\'air neuf, sans récupération (W)<br/>$q_v$ : débit d\'air neuf (m³/h)<br/>$\\theta_i$, $\\theta_e$ : températures intérieure et extérieure (°C)<br/>$0{,}34\\ \\text{Wh/(m}^3\\text{·K)}$ : chaleur volumique de l\'air' },
      { tex: '\\eta = \\dfrac{\\theta_{\\text{souf}} - \\theta_{\\text{ext}}}{\\theta_{\\text{extr}} - \\theta_{\\text{ext}}}', legende: '$\\theta_{\\text{souf}}$ : air neuf à la sortie de l\'échangeur (°C)<br/>$\\theta_{\\text{ext}}$ : air extérieur (°C)<br/>$\\theta_{\\text{extr}}$ : air extrait du local, à l\'entrée de l\'échangeur (°C)' },
      { tex: 'P_{\\text{récup}} = P \\times (1 - \\eta)', legende: '$P_{\\text{récup}}$ : puissance qui reste à fournir avec un récupérateur (W)<br/>$\\eta$ : efficacité en valeur décimale (0,75 pour 75 %)' }
    ],
    method: {
      title: 'Choisir un débit d\'air neuf et évaluer la récupération',
      steps: [
        'Compter les occupants et relever le débit d\'air neuf par personne imposé pour ce local.',
        'Calculer le débit d\'air neuf total et le comparer au débit de l\'installation.',
        'Calculer la puissance pour chauffer cet air sans récupération.',
        'Relever les températures de l\'air extérieur, de l\'air soufflé et de l\'air extrait, puis calculer l\'efficacité.',
        'Calculer la puissance qui reste à fournir, puis tenir compte de la consommation des ventilateurs avant de conclure.'
      ]
    },
    example: {
      statement: 'Un logement chauffé à 19 °C est ventilé par une VMC double flux de 120 m³/h. Il fait -3 °C dehors. Le technicien mesure 13,5 °C sur l\'air neuf à la sortie de l\'échangeur.<br/><br/>Déterminer l\'efficacité de l\'échangeur, puis la puissance qu\'il économise.',
      steps: [
        'Efficacité de l\'échangeur :$$\\begin{aligned} \\eta &= \\dfrac{\\theta_{\\text{souf}} - \\theta_{\\text{ext}}}{\\theta_{\\text{extr}} - \\theta_{\\text{ext}}} \\\\[8pt] \\eta &= \\dfrac{13{,}5 - (-3)}{19 - (-3)} \\\\[8pt] \\eta &= \\dfrac{16{,}5}{22} = 0{,}75 \\end{aligned}$$',
        'Puissance sans récupération :$$\\begin{aligned} P &= 0{,}34 \\times 120 \\times 22 \\\\[4pt] P &= 898\\ \\text{W} \\end{aligned}$$',
        'Puissance qui reste à fournir :$$\\begin{aligned} P_{\\text{récup}} &= 898 \\times (1 - 0{,}75) \\\\[4pt] P_{\\text{récup}} &= 224\\ \\text{W} \\end{aligned}$$'
      ],
      answer: 'L\'échangeur a une efficacité de 75 %. Il économise environ 674 W par cette température extérieure.'
    },
    piege: '<strong>Prendre l\'air rejeté à la place de l\'air extrait.</strong> L\'air extrait sort du local et entre dans l\'échangeur : c\'est l\'air le plus chaud en hiver. L\'air rejeté sort de l\'échangeur vers l\'extérieur, déjà refroidi.<br/><br/>Dans l\'exemple, prendre 2,5 °C au lieu de 19 °C donnerait une efficacité de 300 %, ce qui est impossible.',
    recap: [
      'Le débit d\'air neuf se calcule avec le nombre d\'occupants et le débit imposé par personne.',
      'En simple flux, toute la chaleur de l\'air extrait est perdue. En double flux, un échangeur en récupère une grande partie.',
      'L\'efficacité compare l\'échauffement réel de l\'air neuf à l\'échauffement maximal possible.',
      'Avec un récupérateur, il reste à fournir la fraction $1 - \\eta$ de la puissance.',
      'Le double flux a deux ventilateurs et des filtres : on compare toujours le gain de chaleur à la consommation électrique et à l\'entretien.'
    ]
  },

  quiz: [
    {
      q: 'Dans une VMC double flux, que font l\'air extrait et l\'air neuf dans l\'échangeur ?',
      options: [
        'Ils se mélangent, puis le mélange est soufflé dans le local',
        'Ils échangent de la chaleur à travers une paroi',
        'Ils sont chauffés tous les deux par une résistance électrique',
        'Ils circulent l\'un après l\'autre dans les mêmes canaux filtrés'
      ],
      answer: 1,
      correction: 'Dans un échangeur à plaques de VMC, l\'air extrait cède sa chaleur à l\'air neuf à travers une paroi, sans mélange. Mélanger les deux airs, c\'est faire du recyclage : l\'air soufflé ne serait plus entièrement neuf.'
    },
    {
      q: 'En hiver, un technicien mesure 2 °C dehors, 20 °C sur l\'air extrait et 15 °C sur l\'air soufflé. Quelle est l\'efficacité de l\'échangeur ?',
      options: ['28 %', '65 %', '72 %', '75 %'],
      answer: 2,
      correction: '$$\\eta = \\dfrac{15 - 2}{20 - 2} = \\dfrac{13}{18} = 0{,}72$$La valeur 75 % vient du rapport 15 sur 20, qui oublie la température extérieure. La valeur 28 % correspond à la chaleur non récupérée.'
    },
    {
      q: 'Une VMC double flux de 100 m³/h a une efficacité de 80 %. Il fait 19 °C dedans et -1 °C dehors. Quelle puissance de chauffage l\'air neuf demande-t-il encore ?',
      options: ['136 W', '544 W', '680 W', '122 W'],
      answer: 0,
      correction: 'Il reste 20 % de la puissance à fournir :$$\\begin{aligned} P &= 0{,}34 \\times 100 \\times 0{,}2 \\times 20 \\\\[4pt] P &= 136\\ \\text{W} \\end{aligned}$$544 W est la puissance récupérée, 680 W la puissance sans récupération. 122 W vient d\'un écart de 18 °C, avec le signe de -1 °C oublié.'
    },
    {
      q: 'Une salle de réunion accueille 14 personnes. Le débit imposé est de 30 m³/h par personne. Quel débit d\'air neuf faut-il prévoir ?',
      options: ['30 m³/h', '44 m³/h', '210 m³/h', '420 m³/h'],
      answer: 3,
      correction: 'Le débit est donné par personne :$$14 \\times 30 = 420\\ \\text{m}^3\\text{/h}$$30 m³/h ne suffirait qu\'à un seul occupant.'
    },
    {
      q: 'La concentration en CO₂ d\'une salle de classe monte à 1 800 ppm en fin de matinée. Quelle est la conclusion la plus probable ?',
      options: [
        'Le chauffage de la salle est trop puissant pour sa surface',
        'Le débit d\'air neuf est trop faible pour cette occupation',
        'L\'humidité relative de la salle dépasse la limite admise',
        'Le filtre de l\'air neuf laisse entrer du CO₂ de l\'extérieur'
      ],
      answer: 1,
      correction: 'Le CO₂ vient de la respiration des occupants. S\'il s\'accumule, c\'est que l\'air est trop peu renouvelé. Le CO₂ ne renseigne pas directement sur l\'humidité, et un filtre à poussières n\'arrête pas les gaz.'
    },
    {
      q: 'Pourquoi évite-t-on un échangeur rotatif lorsque l\'air extrait vient de sanitaires ?',
      options: [
        'L\'humidité des sanitaires bloque la rotation de la roue',
        'L\'air des sanitaires est trop chaud pour ce type de roue',
        'La roue ramène un peu d\'air extrait dans l\'air neuf',
        'La roue ne fonctionne qu\'avec deux débits différents'
      ],
      answer: 2,
      correction: 'La roue passe d\'un air à l\'autre et transporte un peu d\'air extrait vers le soufflage. Avec un air pollué ou malodorant, c\'est un risque sanitaire. L\'échangeur à plaques sépare mieux les deux airs.'
    },
    {
      q: 'Une nuit d\'été, il fait 27 °C dans des bureaux vides et 17 °C dehors. Que doit faire la centrale double flux ?',
      options: [
        'Ouvrir le by-pass et souffler l\'air extérieur',
        'Récupérer la chaleur de l\'air extrait à 100 %',
        'Arrêter les ventilateurs jusqu\'à l\'ouverture des bureaux',
        'Recycler tout l\'air intérieur sans prendre d\'air neuf'
      ],
      answer: 0,
      correction: 'L\'air extérieur est plus frais que les locaux : on le souffle directement pour évacuer la chaleur. En passant par l\'échangeur, l\'air extrait à 27 °C réchaufferait l\'air neuf et ferait perdre ce rafraîchissement gratuit.'
    },
    {
      q: 'Une centrale souffle 8 000 m³/h, dont 6 000 m³/h d\'air recyclé. Quel est le taux d\'air neuf ?',
      options: ['75 %', '33 %', '20 %', '25 %'],
      answer: 3,
      correction: 'L\'air neuf complète l\'air recyclé :$$\\dfrac{8000 - 6000}{8000} = 0{,}25$$75 % est le taux d\'air recyclé. 33 % compare l\'air neuf à l\'air recyclé, alors qu\'il faut le comparer au débit total.'
    },
    {
      q: 'Dans une ventilation simple flux par extraction, où place-t-on les entrées d\'air neuf ?',
      options: [
        'Dans la cuisine et la salle de bains, près des bouches',
        'Dans les pièces sèches, comme le séjour et les chambres',
        'Dans le caisson du ventilateur, avant le rejet en toiture',
        'Dans les toilettes, pour évacuer plus vite les odeurs'
      ],
      answer: 1,
      correction: 'L\'air neuf entre dans les pièces de vie, traverse le logement, puis il est extrait dans les pièces humides. Une entrée d\'air près d\'une bouche d\'extraction créerait un court-circuit : les pièces de vie ne seraient plus ventilées.'
    },
    {
      q: 'Par grand froid, l\'échangeur à plaques d\'une VMC se couvre de givre. D\'où vient l\'eau qui gèle ?',
      options: [
        'De la neige aspirée par la prise d\'air neuf',
        'D\'une fuite du circuit de chauffage du logement',
        'De l\'air neuf, qui se condense en se réchauffant',
        'De l\'air extrait, qui se condense en refroidissant'
      ],
      answer: 3,
      correction: 'L\'air extrait est chaud et humide. En cédant sa chaleur, il passe sous son point de rosée : la vapeur se condense, puis l\'eau gèle si la paroi est sous 0 °C. L\'air neuf qui se réchauffe, lui, s\'éloigne de la condensation.'
    }
  ],

  exercices: [
    {
      titre: 'Débit d\'air neuf d\'un local',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un restaurant', a: 'clients', da: 22, b: 'salariés', db: 30, na: [40, 90], nb: [4, 10] },
          { t: 'd\'une bibliothèque', a: 'lecteurs', da: 18, b: 'employés', db: 25, na: [30, 80], nb: [3, 9] },
          { t: 'd\'un magasin de sport', a: 'clients', da: 22, b: 'vendeurs', db: 30, na: [25, 70], nb: [3, 8] }
        ]);
        const na = rand(lieu.na[0], lieu.na[1]), ne = rand(lieu.nb[0], lieu.nb[1]);
        const q1 = na * lieu.da, q2 = ne * lieu.db, q = q1 + q2;
        return {
          statement: `Léa prépare le projet de ventilation ${lieu.t}. Le local peut recevoir en même temps ${na} ${lieu.a} et ${ne} ${lieu.b}.<br/><br/>Le cahier des charges impose ${lieu.da} m³/h d'air neuf par personne pour les ${lieu.a} et ${lieu.db} m³/h par personne pour les ${lieu.b}. Léa doit choisir la prise d'air neuf.<br/><br/><strong>Quel débit d'air neuf faut-il prévoir, en m³/h, à l'unité ?</strong>`,
          answer: q, tolerance: 1, unit: 'm³/h',
          pieges: [(na + ne) * lieu.da, (na + ne) * lieu.db, q1],
          hint: 'Calcule séparément le débit de chaque groupe, avec sa propre valeur par personne. Ajoute ensuite les deux débits.',
          solution: [
            `Débit pour les ${lieu.a} :$$${na} \\times ${lieu.da} = ${q1}\\ \\text{m}^3\\text{/h}$$`,
            `Débit pour les ${lieu.b} :$$${ne} \\times ${lieu.db} = ${q2}\\ \\text{m}^3\\text{/h}$$`,
            `Débit d'air neuf total :$$${q1} + ${q2} = ${q}\\ \\text{m}^3\\text{/h}$$`
          ]
        };
      }
    },
    {
      titre: 'Efficacité d\'un récupérateur',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'une crèche', r: 'Le fabricant annonce une valeur, que le technicien veut comparer à ses mesures.' },
          { t: 'd\'un immeuble de logements', r: 'Les habitants trouvent l\'air soufflé trop froid et le syndic demande un contrôle.' },
          { t: 'd\'un cabinet médical', r: 'Les filtres viennent d\'être changés et il faut remplir le carnet d\'entretien.' }
        ]);
        let te, tx, ts, eta, p1, p2;
        do {
          te = rand(-6, 7); tx = rand(19, 23);
          ts = Math.round((te + randFloat(0.6, 0.86, 2) * (tx - te)) * 2) / 2;
          eta = Math.round(100 * (ts - te) / (tx - te));
          p1 = 100 * ts / tx; p2 = 100 * (tx - ts) / (tx - te);
        } while (te === 0 || Math.abs(p1 - eta) < 3 || Math.abs(p2 - eta) < 3);
        const s = te < 0 ? `(${te})` : te;
        return {
          statement: `Yanis contrôle la ventilation double flux ${lieu.t}. ${lieu.r}<br/><br/>Il mesure ${te} °C sur l'air extérieur, ${tx} °C sur l'air extrait du local et ${nb(ts, 1)} °C sur l'air neuf à la sortie de l'échangeur. Les deux débits sont égaux.<br/><br/><strong>Quelle est l'efficacité de l'échangeur, en %, arrondie à l'unité ?</strong>`,
          answer: eta, tolerance: 1, unit: '%',
          pieges: [p1, p2],
          hint: 'Compare deux échauffements qui partent tous les deux de la température extérieure : celui que l\'air neuf a vraiment reçu, et celui qu\'il aurait au mieux.',
          solution: [
            `Échauffement réel de l'air neuf :$$${fr(ts, 1)} - ${s} = ${fr(ts - te, 1)}\\ \\text{°C}$$`,
            `Échauffement maximal, jusqu'à la température de l'air extrait :$$${tx} - ${s} = ${tx - te}\\ \\text{°C}$$`,
            `Efficacité :$$\\eta = \\dfrac{${fr(ts - te, 1)}}{${tx - te}} = ${fr(eta / 100, 2)}$$soit ${eta} %.`
          ]
        };
      }
    },
    {
      titre: 'Puissance à fournir avec un double flux',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'une école', q: [12, 30] },
          { t: 'd\'un immeuble de bureaux', q: [30, 60] },
          { t: 'd\'une maison de santé', q: [9, 15] }
        ]);
        const qv = 100 * rand(lieu.q[0], lieu.q[1]), te = -rand(3, 9), ti = rand(19, 21), eta = rand(70, 85);
        const d = ti - te, p0 = Math.round(0.34 * qv * d), reste = parseFloat((1 - eta / 100).toFixed(2));
        const p = Math.round(p0 * reste) / 1000, rep = parseFloat(p.toFixed(1));
        return {
          statement: `Sofia dimensionne le chauffage ${lieu.t}, avec une température intérieure de ${ti} °C et une température extérieure de ${te} °C. Le débit d'air neuf est de ${nb(qv)} m³/h.<br/><br/>La centrale double flux a une efficacité de ${eta} %. Sofia veut savoir quelle puissance ajouter au bilan pour finir de chauffer l'air neuf jusqu'à ${ti} °C.<br/><br/><strong>Quelle puissance reste à fournir, en kW, arrondie au dixième ?</strong>`,
          answer: rep, tolerance: Math.max(0.06, 0.015 * rep), unit: 'kW',
          pieges: [p0 / 1000, p0 * eta / 100000, 0.34 * qv * (ti + te) * reste / 1000],
          hint: 'Calcule d\'abord la puissance sans récupération, en faisant attention au signe de la température extérieure. Garde ensuite seulement la part que l\'échangeur ne fournit pas.',
          solution: [
            `Écart de température :$$${ti} - (${te}) = ${d}\\ \\text{°C}$$`,
            `Puissance sans récupération :$$\\begin{aligned} P &= 0{,}34 \\times ${qv} \\times ${d} \\\\[4pt] P &= ${p0}\\ \\text{W} \\end{aligned}$$`,
            `Part non récupérée :$$1 - ${fr(eta / 100, 2)} = ${fr(reste, 2)}$$`,
            `Puissance qui reste à fournir :$$${p0} \\times ${fr(reste, 2)} = ${Math.round(p0 * reste)}\\ \\text{W}$$soit ${nb(rep, 1)} kW.`
          ]
        };
      }
    },
    {
      titre: 'Air neuf et air recyclé dans un atelier',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2022',
      enonce: 'Dans un complexe industriel, 50 personnes travaillent dans un atelier avec un travail physique léger. Le débit d\'air neuf imposé est alors de 45 m³/h par personne.<br/><br/>La CTA de l\'atelier souffle 16 000 m³/h, dont 13 750 m³/h d\'air recyclé.<br/><br/><strong>1. Quel débit d\'air neuf faut-il au minimum ?<br/>2. La CTA le fournit-elle ? Calcule aussi le taux d\'air neuf.<br/>3. L\'exploitant veut réduire l\'air neuf pour économiser du chauffage. Que lui réponds-tu ?</strong>',
      correction: [
        '<strong>1.</strong> Débit minimal d\'air neuf :$$50 \\times 45 = 2250\\ \\text{m}^3\\text{/h}$$',
        '<strong>2.</strong> L\'air neuf est la différence entre l\'air soufflé et l\'air recyclé :$$16\\,000 - 13\\,750 = 2250\\ \\text{m}^3\\text{/h}$$Le minimum est respecté, sans aucune marge. Taux d\'air neuf :$$\\dfrac{2250}{16\\,000} = 0{,}14\\ \\text{, soit } 14\\ \\%$$',
        '<strong>3.</strong> Avec 50 personnes présentes, il ne peut pas réduire ce débit : l\'installation est exactement au minimum.<br/><br/>Il peut par contre adapter l\'air neuf au nombre réel de personnes, avec une sonde de CO₂ par exemple, ou installer un récupérateur sur l\'air rejeté.'
      ]
    },
    {
      titre: 'Choisir le récupérateur d\'un centre aquatique',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2025',
      enonce: 'Un centre aquatique peut recevoir 800 personnes. Pour dimensionner la CTA des vestiaires, le bureau d\'études retient une présence simultanée de 35 % des personnes. Le débit d\'air neuf est de 22 m³/h par personne, augmenté de 3 m³/h par personne à la demande du client.<br/><br/>Deux récupérateurs sont proposés. En hiver, l\'efficacité est de 78,5 % pour une roue et de 54 % pour un échangeur à plaques. La batterie chaude fournirait 16 kW avec la roue en marche, mais le bureau d\'études choisit une batterie de 80 kW.<br/><br/><strong>1. Calcule le débit d\'air neuf de la CTA.<br/>2. À débit et températures identiques, combien de fois plus de chaleur reste-t-il à fournir avec les plaques qu\'avec la roue ?<br/>3. Pourquoi choisir une batterie de 80 kW alors que 16 kW suffisent avec la roue ?</strong>',
      correction: [
        '<strong>1.</strong> Nombre de personnes présentes en même temps :$$800 \\times 0{,}35 = 280$$Débit d\'air neuf :$$\\begin{aligned} q_v &= 280 \\times (22 + 3) \\\\[4pt] q_v &= 7000\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
        '<strong>2.</strong> On compare les parts non récupérées :$$\\dfrac{1 - 0{,}54}{1 - 0{,}785} = \\dfrac{0{,}46}{0{,}215} = 2{,}1$$Il reste environ deux fois plus de chaleur à fournir avec l\'échangeur à plaques.',
        '<strong>3.</strong> Si la roue tombe en panne par grand froid, l\'air neuf arrive sur la batterie à la température extérieure. La batterie de 80 kW peut alors chauffer seule tout l\'air neuf.<br/><br/>Le centre reste ouvert pendant la réparation, et la batterie ne gèle pas.<br/><br/><strong>Attention :</strong> une roue renvoie un peu d\'air extrait vers l\'air neuf. L\'air des toilettes doit donc partir par un réseau séparé, sans passer par la roue.'
      ]
    }
  ],

  probleme: {
    context: 'Une entreprise rénove un plateau de bureaux occupé par 48 personnes et chauffé à 20 °C. Le débit d\'air neuf imposé est de 25 m³/h par personne. La température extérieure de base est de -5 °C.<br/><br/>L\'ancienne ventilation est un simple flux. Le bureau d\'études propose un double flux d\'efficacité 75 %, qui consomme 0,45 kW électrique de plus que l\'ancienne installation. La ventilation fonctionne 2 000 h pendant la saison de chauffe, avec une température extérieure moyenne de 8 °C.',
    tasks: [
      'Calculer le débit d\'air neuf du plateau.',
      'Calculer la puissance pour chauffer l\'air neuf à la température de base, avec le simple flux puis avec le double flux.',
      'Calculer la température de l\'air soufflé par le double flux à la température de base. Expliquer pourquoi il faut encore une batterie chaude ou des radiateurs.',
      'Calculer l\'énergie de chauffage économisée pendant la saison, puis l\'énergie électrique consommée en plus. Conclure pour l\'entreprise.'
    ],
    solutions: [
      'Débit d\'air neuf :$$q_v = 48 \\times 25 = 1200\\ \\text{m}^3\\text{/h}$$',
      'Avec le simple flux :$$\\begin{aligned} P &= 0{,}34 \\times 1200 \\times (20 - (-5)) \\\\[4pt] P &= 10\\,200\\ \\text{W} = 10{,}2\\ \\text{kW} \\end{aligned}$$Avec le double flux, il reste 25 % de cette puissance :$$10{,}2 \\times 0{,}25 = 2{,}55\\ \\text{kW}$$',
      'L\'échangeur réalise 75 % de l\'échauffement maximal :$$\\begin{aligned} \\theta_{\\text{souf}} &= -5 + 0{,}75 \\times (20 - (-5)) \\\\[4pt] \\theta_{\\text{souf}} &= 13{,}75\\ \\text{°C} \\end{aligned}$$L\'air arrive plus froid que les bureaux. Une batterie chaude ou les radiateurs doivent encore l\'amener à 20 °C.',
      'Puissance moyenne récupérée pendant la saison :$$\\begin{aligned} P &= 0{,}34 \\times 1200 \\times (20 - 8) \\times 0{,}75 \\\\[4pt] P &= 3672\\ \\text{W} \\approx 3{,}67\\ \\text{kW} \\end{aligned}$$Chaleur économisée :$$3{,}67 \\times 2000 = 7340\\ \\text{kWh}$$Électricité consommée en plus :$$0{,}45 \\times 2000 = 900\\ \\text{kWh}$$Le double flux économise environ huit fois plus de chaleur qu\'il ne consomme d\'électricité en plus.'
    ],
    finalAnswer: 'Le double flux divise par quatre la puissance de chauffage de l\'air neuf et économise environ 7 340 kWh de chaleur par saison, pour 900 kWh d\'électricité en plus. Avant de décider, l\'entreprise doit aussi compter le prix des travaux, le prix de chaque énergie et le remplacement des filtres.'
  }
});
