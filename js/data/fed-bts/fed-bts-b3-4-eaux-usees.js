/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b3-4-eaux-usees.js
   Génie climatique : évacuation des eaux usées et récupération de chaleur
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b3-4-eaux-usees',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Eaux usées',
  subtitle: 'Évacuation, ventilation des chutes et récupération de chaleur',
  keywords: ['Eaux ménagères', 'Eaux vannes', 'Siphon', 'Ventilation primaire', 'Pente', 'Récupération de chaleur', 'Eaux grises'],

  cours: {
    intro: 'Les eaux des lavabos, des douches et des toilettes doivent quitter le bâtiment sans stagner et sans laisser entrer d\'odeurs.<br/><br/>L\'eau des douches part encore tiède à l\'égout. Un échangeur peut récupérer une partie de cette chaleur pour préchauffer l\'eau froide.',
    principe: '<strong>Les types d\'eaux.</strong> Les eaux ménagères, ou eaux grises, viennent des lavabos, douches, éviers et machines à laver. Les eaux vannes viennent des toilettes. Ensemble, elles forment les eaux usées. Les eaux de pluie sont une catégorie à part.<br/><br/><strong>L\'écoulement.</strong> L\'eau descend par son poids. Les conduites horizontales ont une pente régulière, d\'au moins 1 cm par mètre. Trop peu de pente favorise les dépôts. Si l\'égout est plus haut que les appareils, il faut une pompe de relevage.<br/><br/><strong>Les odeurs.</strong> Chaque appareil a un siphon : un peu d\'eau y reste et bloque les gaz de l\'égout. Quand l\'eau tombe dans la chute, elle crée une dépression qui peut vider ces siphons. On prolonge donc la chute au-dessus du toit par un évent : c\'est la <strong>ventilation primaire</strong>.<br/><br/><strong>La récupération de chaleur.</strong> Les eaux grises tièdes traversent un échangeur et cèdent de la chaleur à l\'eau froide qui va vers les douches ou vers la production d\'eau chaude. Les deux eaux ne se mélangent jamais. Le système est efficace quand l\'eau tiède s\'écoule au moment où l\'on a besoin d\'eau chaude, comme pour des douches.',
    diagram: {
      title: 'Chute d\'eaux usées et sa ventilation',
      svg: `
        <svg viewBox="0 0 360 238" role="img" aria-labelledby="eu-t eu-d">
          <title id="eu-t">Évacuation d'un lavabo et de toilettes par une chute ventilée</title>
          <desc id="eu-d">Le lavabo, avec son siphon, et les toilettes sont raccordés à une chute verticale. La chute se prolonge au-dessus de la toiture par un évent. En bas, un collecteur en pente conduit les eaux usées à l'égout.</desc>
          <path class="trait" d="M190 12V188C190 196 194 200 202 200.500L350 208M341 202.500L351 208L341 212.500"/>
          <path class="axe" d="M10 50H182M198 50H350"/>
          <path class="trait-doux" d="M42 88H98C96 106 82 108 70 108C58 108 44 106 42 88Z"/>
          <path class="froid" d="M70 108V126C70 138 86 138 86 126V122C86 116 92 116 98 117L190 124"/>
          <path class="trait-doux" d="M262 88H312C310 106 296 110 288 112H278C268 108 264 104 262 88Z"/>
          <path class="froid" d="M278 112V118L190 134"/>
          <text class="texte" x="202" y="26" font-size="13">Évent</text>
          <text class="texte-doux" x="10" y="42" font-size="13">Toiture</text>
          <text class="texte" x="70" y="80" font-size="13" text-anchor="middle">Lavabo</text>
          <text class="texte" x="288" y="80" font-size="13" text-anchor="middle">Toilettes</text>
          <text class="texte" x="78" y="154" font-size="13" text-anchor="middle">Siphon</text>
          <text class="texte" x="180" y="166" font-size="13" text-anchor="end">Chute</text>
          <text class="texte" x="212" y="188" font-size="13">Collecteur en pente</text>
          <text class="texte" x="350" y="230" font-size="13" text-anchor="end">Vers l'égout</text>
        </svg>`,
      caption: 'L\'évent laisse entrer l\'air dans la chute. Les siphons gardent leur eau et bloquent les odeurs. Celui des toilettes est moulé dans la cuvette.'
    },
    definitions: [
      { term: 'Eaux ménagères (eaux grises)', def: 'Eaux des lavabos, douches, baignoires, éviers et machines à laver.' },
      { term: 'Eaux vannes', def: 'Eaux des toilettes. Elles contiennent des matières fécales et de l\'urine.' },
      { term: 'Siphon et garde d\'eau', def: 'Le siphon est un coude qui retient de l\'eau. La hauteur d\'eau retenue, la garde d\'eau, bloque les gaz de l\'égout.' },
      { term: 'Ventilation primaire', def: 'Prolongement de la chute au-dessus du toit, avec une section au moins égale à celle de la chute.' },
      { term: 'Réseau unitaire', def: 'Réseau public qui reçoit ensemble les eaux usées et les eaux de pluie.' },
      { term: 'Réseau séparatif', def: 'Réseau public qui a une conduite pour les eaux usées et une autre pour les eaux de pluie.' },
      { term: 'Poste de relevage', def: 'Cuve et pompe qui remontent les eaux usées quand l\'égout est plus haut que les appareils.' }
    ],
    formulas: [
      { tex: 'h = p \\times L', legende: '$h$ : différence de hauteur entre les deux extrémités (cm)<br/>$p$ : pente (cm/m)<br/>$L$ : longueur horizontale de la conduite (m)' },
      { tex: '\\eta = \\dfrac{\\theta_{\\text{pré}} - \\theta_f}{\\theta_g - \\theta_f}', legende: '$\\eta$ : efficacité du récupérateur, à débits égaux<br/>$\\theta_{\\text{pré}}$ : eau froide préchauffée, en sortie (°C)<br/>$\\theta_f$ : eau froide à l\'entrée (°C)<br/>$\\theta_g$ : eaux grises à l\'entrée (°C)' },
      { tex: 'E = \\dfrac{1{,}163 \\times V \\times (\\theta_{\\text{pré}} - \\theta_f)}{1000}', legende: '$E$ : énergie récupérée (kWh)<br/>$V$ : volume d\'eau froide préchauffée (L)' }
    ],
    method: {
      title: 'Évaluer un récupérateur de chaleur sur eaux grises',
      steps: [
        'Vérifier que les eaux grises tièdes et le besoin d\'eau chaude ont lieu en même temps.',
        'Relever la température des eaux grises, celle de l\'eau froide et l\'efficacité de l\'échangeur.',
        'Calculer la température de l\'eau préchauffée.',
        'Calculer l\'énergie récupérée par jour, puis par an.',
        'Comparer l\'économie au prix de l\'échangeur, en comptant son nettoyage.'
      ]
    },
    example: {
      statement: 'Dans un vestiaire, l\'eau froide entre à 11 °C dans un récupérateur et en sort à 23 °C. Les eaux grises arrivent à 36 °C. L\'échangeur préchauffe 1 000 L d\'eau par jour.<br/><br/>Calculer l\'efficacité du récupérateur et l\'énergie récupérée chaque jour.',
      steps: [
        'Efficacité :$$\\begin{aligned} \\eta &= \\dfrac{\\theta_{\\text{pré}} - \\theta_f}{\\theta_g - \\theta_f} \\\\[8pt] \\eta &= \\dfrac{23 - 11}{36 - 11} = \\dfrac{12}{25} = 0{,}48 \\end{aligned}$$',
        'Énergie récupérée :$$\\begin{aligned} E &= \\dfrac{1{,}163 \\times 1000 \\times (23 - 11)}{1000} \\\\[8pt] E &= 14\\ \\text{kWh} \\end{aligned}$$'
      ],
      answer: 'L\'efficacité est de 48 %. Le récupérateur économise environ 14 kWh de chaleur par jour.'
    },
    piege: '<strong>Diviser la température obtenue par celle des eaux grises.</strong> Dans l\'exemple, 23 divisé par 36 donnerait 64 %.<br/><br/>L\'eau froide était déjà à 11 °C avant l\'échangeur. L\'efficacité compare des échauffements, donc des écarts à partir de la température de l\'eau froide.',
    recap: [
      'Eaux usées = eaux ménagères + eaux vannes. Les eaux de pluie sont à part.',
      'Une conduite horizontale a une pente régulière d\'au moins 1 cm par mètre.',
      'Le siphon bloque les odeurs ; l\'évent protège le siphon en laissant entrer l\'air.',
      'Un récupérateur préchauffe l\'eau froide avec les eaux grises, sans mélange.',
      'L\'énergie récupérée dépend du volume d\'eau et de l\'élévation de température de l\'eau froide.'
    ]
  },

  quiz: [
    {
      q: 'D\'où viennent les eaux vannes ?',
      options: ['Des douches', 'Des toilettes', 'Des éviers', 'Des gouttières'],
      answer: 1,
      correction: 'Les eaux vannes viennent des toilettes. Les douches et les éviers produisent des eaux ménagères. Les gouttières reçoivent des eaux de pluie, qui ne sont pas des eaux usées.'
    },
    {
      q: 'À quoi sert le siphon d\'un lavabo ?',
      options: [
        'À accélérer l\'écoulement vers la chute',
        'À récupérer la chaleur de l\'eau usée',
        'À régler la température de l\'eau',
        'À bloquer les gaz venant de l\'égout'
      ],
      answer: 3,
      correction: 'L\'eau qui reste dans le siphon forme un bouchon : les gaz ne remontent pas dans la pièce. Le siphon ralentit plutôt l\'écoulement, il ne l\'accélère pas.'
    },
    {
      q: 'Pourquoi la chute d\'eaux usées est-elle prolongée au-dessus du toit ?',
      options: [
        'Pour laisser entrer l\'air et protéger les siphons',
        'Pour évacuer les eaux de pluie de la toiture',
        'Pour refroidir les eaux usées avant l\'égout',
        'Pour augmenter la pression de l\'eau froide'
      ],
      answer: 0,
      correction: 'L\'eau qui tombe crée une dépression derrière elle. L\'air qui entre par l\'évent la compense, et les siphons gardent leur eau. L\'évent n\'est pas une descente de gouttière : les eaux de pluie ont leur propre évacuation.'
    },
    {
      q: 'Une rue est équipée d\'un réseau public séparatif. Où raccorde-t-on les eaux de l\'immeuble ?',
      options: [
        'Toutes les eaux dans la même conduite publique',
        'Les eaux vannes seules, le reste dans le jardin',
        'Les eaux usées et les eaux de pluie dans deux conduites',
        'Les eaux ménagères avec les eaux de pluie, dans une conduite'
      ],
      answer: 2,
      correction: 'Un réseau séparatif a une conduite pour les eaux usées, ménagères et vannes, et une autre pour les eaux de pluie. Une seule conduite pour tout correspond à un réseau unitaire.'
    },
    {
      q: 'Une conduite horizontale de 8 m a une pente de 2 cm par mètre. Quelle est la différence de hauteur entre ses extrémités ?',
      options: ['4 cm', '10 cm', '160 cm', '16 cm'],
      answer: 3,
      correction: '$$h = 2 \\times 8 = 16\\ \\text{cm}$$Diviser la longueur par la pente donne 4, une valeur sans signification.'
    },
    {
      q: 'L\'eau froide entre à 10 °C dans un récupérateur et en sort à 22 °C. Les eaux grises arrivent à 34 °C. Quelle est l\'efficacité ?',
      options: ['65 %', '50 %', '45 %', '35 %'],
      answer: 1,
      correction: '$$\\eta = \\dfrac{22 - 10}{34 - 10} = \\dfrac{12}{24} = 0{,}50$$65 % vient du rapport 22 sur 34, qui oublie la température de l\'eau froide à l\'entrée.'
    },
    {
      q: 'Un récupérateur a une efficacité de 60 %. L\'eau froide arrive à 9 °C et les eaux grises à 36 °C. À quelle température sort l\'eau préchauffée ?',
      options: ['25,2 °C', '16,2 °C', '21,6 °C', '27 °C'],
      answer: 0,
      correction: '$$\\begin{aligned} \\theta_{\\text{pré}} &= 9 + 0{,}6 \\times (36 - 9) \\\\[4pt] \\theta_{\\text{pré}} &= 25{,}2\\ \\text{°C} \\end{aligned}$$16,2 °C est l\'échauffement seul : il faut l\'ajouter à 9 °C. 21,6 °C vient de 60 % de 36 °C.'
    },
    {
      q: 'Pour quel usage la récupération instantanée sur eaux grises est-elle la plus intéressante ?',
      options: [
        'Des toilettes de bureaux, utilisées toute la journée',
        'Des gouttières de toiture, pendant un orage d\'été',
        'Des douches collectives, utilisées en continu le soir',
        'Des lavabos alimentés seulement avec de l\'eau froide'
      ],
      answer: 2,
      correction: 'Pendant une douche, l\'eau tiède s\'écoule au moment où l\'on a besoin d\'eau chaude, avec un grand volume. Les toilettes et les lavabos à eau froide rejettent une eau presque froide.'
    },
    {
      q: 'Les douches d\'un sous-sol sont plus basses que l\'égout de la rue. Que faut-il prévoir ?',
      options: [
        'Une pente plus forte entre les douches et l\'égout',
        'Un poste de relevage avec une cuve et une pompe',
        'Un évent supplémentaire au-dessus de la toiture',
        'Un siphon plus profond sous chacune des douches'
      ],
      answer: 1,
      correction: 'L\'eau ne peut pas remonter seule jusqu\'à l\'égout : il faut la pomper. Aucune pente descendante n\'est possible entre un point bas et un égout plus haut.'
    },
    {
      q: 'Quand quelqu\'un tire la chasse à l\'étage, le siphon du lavabo du dessous fait du bruit et se vide. Quelle est la cause la plus probable ?',
      options: [
        'Une pression trop forte de l\'eau froide',
        'Un mitigeur de lavabo mal réglé',
        'Un joint de robinet qui laisse couler l\'eau',
        'Un évent bouché en haut de la chute'
      ],
      answer: 3,
      correction: 'Si l\'air n\'entre plus par l\'évent, la chute aspire l\'air à travers les siphons et les vide. L\'eau froide et les robinets n\'agissent pas sur la pression dans la chute.'
    }
  ],

  exercices: [
    {
      titre: 'Profondeur d\'arrivée à l\'égout',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'une boulangerie', r: 'Le regard d\'égout de la rue est peu profond et il faut éviter une pompe de relevage.' },
          { t: 'd\'une école maternelle', r: 'La tranchée traverse la cour et l\'entreprise doit connaître sa profondeur.' },
          { t: 'd\'un atelier de mécanique', r: 'Une dalle en béton limite la profondeur possible en sortie de bâtiment.' }
        ]);
        let l1, l2, p1, p2;
        do { l1 = rand(5, 14); l2 = rand(8, 25); p1 = randFloat(1, 2, 1); p2 = randFloat(1.5, 3, 1); } while (Math.abs(p1 - p2) < 0.4);
        const h0 = 5 * rand(6, 12);
        const a = parseFloat((l1 * p1).toFixed(1)), b = parseFloat((l2 * p2).toFixed(1));
        const h = Math.round(h0 + a + b);
        return {
          statement: `Gabriel trace l'évacuation des eaux usées ${lieu.t}. ${lieu.r}<br/><br/>Le collecteur part à ${h0} cm sous le niveau du sol. Il parcourt ${l1} m dans le bâtiment avec une pente de ${nb(p1, 1)} cm/m, puis ${l2} m dehors avec une pente de ${nb(p2, 1)} cm/m. Le terrain est plat.<br/><br/><strong>À quelle profondeur le collecteur arrive-t-il à l'égout, en cm, arrondie à l'unité ?</strong>`,
          answer: h, tolerance: 1, unit: 'cm',
          pieges: [a + b, h0 + (l1 + l2) * p1, h0 + (l1 + l2) * p2],
          hint: 'Chaque tronçon a sa propre pente. Calcule la descente de chacun, puis ajoute la profondeur de départ.',
          solution: [
            `Descente dans le bâtiment :$$${l1} \\times ${fr(p1, 1)} = ${fr(a, 1)}\\ \\text{cm}$$`,
            `Descente à l'extérieur :$$${l2} \\times ${fr(p2, 1)} = ${fr(b, 1)}\\ \\text{cm}$$`,
            `Profondeur d'arrivée :$$${h0} + ${fr(a, 1)} + ${fr(b, 1)} = ${fr(h0 + a + b, 1)}\\ \\text{cm}$$soit ${h} cm à l'unité.`
          ]
        };
      }
    },
    {
      titre: 'Efficacité d\'un récupérateur sur eaux grises',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'une salle d\'escalade', r: 'L\'échangeur n\'a pas été nettoyé depuis un an et elle craint un encrassement.' },
          { t: 'd\'un camping', r: 'Le gérant veut savoir si l\'appareil acheté cet hiver tient ses promesses.' },
          { t: 'd\'une résidence universitaire', r: 'Le résultat servira à calculer l\'économie de l\'année.' }
        ]);
        const tf = rand(8, 15), tg = rand(31, 37);
        const tp = parseFloat((tf + randFloat(0.35, 0.65, 2) * (tg - tf)).toFixed(1));
        const eta = Math.round(100 * (tp - tf) / (tg - tf));
        return {
          statement: `Jade contrôle le récupérateur de chaleur placé sous les douches ${lieu.t}. ${lieu.r}<br/><br/>L'eau froide entre à ${tf} °C et sort préchauffée à ${nb(tp, 1)} °C. Les eaux grises arrivent à ${tg} °C. Les deux débits sont égaux.<br/><br/><strong>Quelle est l'efficacité du récupérateur, en %, arrondie à l'unité ?</strong>`,
          answer: eta, tolerance: 1, unit: '%',
          pieges: [100 * tp / tg, 100 * (tp - tf) / tg],
          hint: 'Compare l\'échauffement réel de l\'eau froide à l\'échauffement maximal, celui qui l\'amènerait à la température des eaux grises.',
          solution: [
            `Échauffement réel :$$${fr(tp, 1)} - ${tf} = ${fr(tp - tf, 1)}\\ \\text{°C}$$`,
            `Échauffement maximal :$$${tg} - ${tf} = ${tg - tf}\\ \\text{°C}$$`,
            `Efficacité :$$\\eta = \\dfrac{${fr(tp - tf, 1)}}{${tg - tf}} = ${fr(eta / 100, 2)}$$soit ${eta} %.`
          ]
        };
      }
    },
    {
      titre: 'Énergie récupérée sur les douches',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un internat', u: 'douches par jour', n: [60, 140], l: [35, 50] },
          { t: 'd\'un club de judo', u: 'douches par jour', n: [30, 80], l: [30, 45] },
          { t: 'd\'une piscine', u: 'douches par jour', n: [150, 400], l: [20, 35] }
        ]);
        const n = rand(lieu.n[0], lieu.n[1]), l = rand(lieu.l[0], lieu.l[1]), v = n * l;
        const tf = rand(9, 14), tg = rand(31, 36), eta = 5 * rand(8, 12);
        const d = parseFloat((eta / 100 * (tg - tf)).toFixed(1)), e = parseFloat((1.163 * v * d / 1000).toFixed(1));
        return {
          statement: `Le gestionnaire ${lieu.t} envisage un récupérateur de chaleur. Il compte ${n} ${lieu.u}, avec ${l} L par douche. Tout ce volume d'eau passe dans l'échangeur, côté eau froide comme côté eaux grises.<br/><br/>L'eau froide est à ${tf} °C, les eaux grises arrivent à ${tg} °C et l'efficacité annoncée est de ${eta} %. Il faut 1,163 Wh pour chauffer 1 L d'eau de 1 °C.<br/><br/><strong>Quelle énergie récupère-t-on chaque jour, en kWh, arrondie au dixième ?</strong>`,
          answer: e, tolerance: Math.max(0.2, 0.01 * e), unit: 'kWh',
          pieges: [1.163 * v * (tg - tf) / 1000, 1.163 * v * eta / 100 * tg / 1000, v * d / 1000],
          hint: 'Trouve d\'abord de combien de degrés l\'eau froide est réchauffée. L\'énergie dépend de cet échauffement et du volume total de la journée.',
          solution: [
            `Volume d'eau par jour :$$${n} \\times ${l} = ${v}\\ \\text{L}$$`,
            `Échauffement de l'eau froide :$$${fr(eta / 100, 2)} \\times (${tg} - ${tf}) = ${fr(d, 1)}\\ \\text{°C}$$`,
            `Énergie récupérée :$$\\begin{aligned} E &= \\dfrac{1{,}163 \\times ${v} \\times ${fr(d, 1)}}{1000} \\\\[8pt] E &= ${fr(e, 1)}\\ \\text{kWh} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Récupérer la chaleur d\'un centre aquatique',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2025',
      enonce: 'Dans un centre aquatique, les eaux grises sont rejetées entre 30 et 35 °C. Elles traversent par gravité un échangeur vertical et préchauffent l\'eau sanitaire. Un by-pass permet de contourner l\'échangeur.<br/><br/>Un compteur d\'énergie mesure 10 m³/h d\'eau sanitaire. Elle entre à 12 °C et sort à 24 °C.<br/><br/><strong>1. Quel est l\'intérêt d\'un écoulement par gravité pour les eaux grises ?<br/>2. À quoi sert le by-pass ?<br/>3. Quelles grandeurs le compteur doit-il mesurer pour calculer l\'énergie ?<br/>4. Calcule la puissance récupérée. On prend 1,163 kWh/(m³·K).</strong>',
      correction: [
        '<strong>1.</strong> Il n\'y a pas besoin de pompe pour les eaux grises : pas de consommation électrique, et moins de risques de bouchage par les cheveux et les saletés.',
        '<strong>2.</strong> Il permet de nettoyer ou de réparer l\'échangeur sans arrêter la production d\'eau chaude. L\'eau sanitaire passe alors directement vers la suite de l\'installation.',
        '<strong>3.</strong> Il mesure le débit et les deux températures, à l\'entrée et à la sortie. Il calcule la puissance, puis l\'additionne dans le temps pour obtenir l\'énergie.',
        '<strong>4.</strong> Puissance récupérée :$$\\begin{aligned} P &= 1{,}163 \\times q_v \\times \\Delta\\theta \\\\[4pt] P &= 1{,}163 \\times 10 \\times (24 - 12) \\\\[4pt] P &= 140\\ \\text{kW} \\end{aligned}$$'
      ]
    },
    {
      titre: 'Diagnostiquer des odeurs d\'égout',
      type: 'libre',
      source: null,
      enonce: 'Le gérant d\'un petit hôtel signale deux problèmes.<br/><br/><strong>Problème A.</strong> Une odeur d\'égout apparaît dans une chambre qui n\'a pas été louée depuis deux mois.<br/><strong>Problème B.</strong> Depuis des travaux de toiture, plusieurs lavabos font du bruit et sentent mauvais quand on tire une chasse d\'eau.<br/><br/><strong>1. Donne la cause la plus probable du problème A et une solution simple.<br/>2. Donne la cause la plus probable du problème B et la vérification à faire.<br/>3. Le gérant propose de boucher définitivement les évacuations qui sentent. Que réponds-tu ?</strong>',
      correction: [
        '<strong>1.</strong> L\'eau du siphon s\'est évaporée : les gaz de l\'égout passent. Il suffit de faire couler de l\'eau dans la douche et le lavabo, puis de le refaire régulièrement quand la chambre est vide.<br/><br/>Cela renouvelle aussi l\'eau des conduites, ce qui limite les légionelles.',
        '<strong>2.</strong> L\'évent a sans doute été bouché ou coupé pendant les travaux. L\'air n\'entre plus dans la chute, qui aspire l\'eau des siphons.<br/><br/>Il faut contrôler la sortie de la chute au-dessus du toit et la dégager.',
        '<strong>3.</strong> Boucher les évacuations rendrait les lavabos inutilisables et ne supprimerait pas la cause. La dépression viderait d\'autres siphons. Il faut rétablir l\'entrée d\'air, puis remettre de l\'eau dans les siphons.'
      ]
    }
  ],

  probleme: {
    context: 'Une salle de sport consomme 1 000 L d\'eau de douche par jour, 320 jours par an. L\'eau froide est à 12 °C et l\'eau des douches à 38 °C. Les eaux grises arrivent à 35 °C au récupérateur, qui a une efficacité de 55 %.<br/><br/>L\'eau préchauffée alimente à la fois les mitigeurs et la production d\'eau chaude : le même volume passe donc des deux côtés de l\'échangeur. La chaleur coûte 0,11 € par kWh. L\'installation du récupérateur coûte 3 200 €.',
    figure: {
      svg: `
        <svg viewBox="0 0 360 210" role="img" aria-labelledby="eup-t eup-d">
          <title id="eup-t">Récupérateur de chaleur sur les eaux grises d'une salle de sport</title>
          <desc id="eup-d">Les eaux grises entrent en haut du récupérateur à 35 °C et descendent vers l'égout. L'eau froide entre en bas à 12 °C, monte et sort préchauffée en haut, vers les douches.</desc>
          <rect class="trait" x="140" y="54" width="80" height="106"/>
          <path class="chaud" d="M160 10V198M155.500 190L160 199L164.500 190"/>
          <path class="froid" d="M350 144H200V72H346M337 67.500L347 72L337 76.500"/>
          <text class="texte" x="150" y="26" font-size="13" text-anchor="end">Eaux grises, 35 °C</text>
          <text class="texte" x="130" y="112" font-size="13" text-anchor="end">Récupérateur</text>
          <text class="texte" x="150" y="192" font-size="13" text-anchor="end">Égout</text>
          <text class="texte" x="350" y="62" font-size="13" text-anchor="end">Eau préchauffée</text>
          <text class="texte" x="350" y="164" font-size="13" text-anchor="end">Eau froide, 12 °C</text>
        </svg>`,
      caption: 'Les deux eaux circulent en sens inverse et ne se mélangent pas.'
    },
    tasks: [
      'Calculer la température de l\'eau préchauffée.',
      'Calculer l\'énergie récupérée par jour, puis par an.',
      'Calculer la part de l\'énergie des douches économisée grâce au récupérateur.',
      'Calculer l\'économie annuelle et le temps de retour. Conclure en citant une contrainte d\'entretien.'
    ],
    solutions: [
      'Température de l\'eau préchauffée :$$\\begin{aligned} \\theta_{\\text{pré}} &= 12 + 0{,}55 \\times (35 - 12) \\\\[4pt] \\theta_{\\text{pré}} &= 24{,}65\\ \\text{°C} \\end{aligned}$$',
      'Énergie récupérée par jour :$$\\begin{aligned} E &= \\dfrac{1{,}163 \\times 1000 \\times (24{,}65 - 12)}{1000} \\\\[8pt] E &= 14{,}7\\ \\text{kWh} \\end{aligned}$$Par an :$$14{,}7 \\times 320 = 4704\\ \\text{kWh}$$',
      'Sans récupérateur, l\'eau doit passer de 12 à 38 °C, soit 26 °C. Le récupérateur en fournit 12,65 °C :$$\\dfrac{12{,}65}{26} = 0{,}49$$Il économise environ 49 % de l\'énergie des douches.',
      'Économie annuelle :$$4704 \\times 0{,}11 = 517\\ \\text{€}$$Temps de retour :$$\\dfrac{3200}{517} = 6{,}2\\ \\text{ans}$$Il faut nettoyer l\'échangeur régulièrement : les savons et les cheveux l\'encrassent et font baisser son efficacité.'
    ],
    finalAnswer: 'Le récupérateur porte l\'eau froide à 24,65 °C et économise environ 4 700 kWh par an, soit près de la moitié de l\'énergie des douches. L\'investissement est remboursé en un peu plus de 6 ans si l\'efficacité est maintenue par un nettoyage régulier.'
  }
});
