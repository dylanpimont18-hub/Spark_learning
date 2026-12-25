/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-changements-etat.js
   Physique-chimie : changements d'état et mélanges
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-changements-etat',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Changements d\'état et mélanges',
  subtitle: 'Chaleur latente, pression de vapeur saturante, eau glycolée et mélanges de fluides',
  keywords: ['Changement d\'état', 'Chaleur latente', 'Pression de vapeur saturante', 'Condensation', 'Eau glycolée', 'Azéotrope'],

  cours: {
    intro: 'Une chaudière à condensation récupère de la chaleur en liquéfiant la vapeur d\'eau de ses fumées. Un bac à glace stocke du froid la nuit pour le restituer le jour. Un fluide frigorigène s\'évapore d\'un côté du circuit et se condense de l\'autre.<br/><br/>Ces trois installations utilisent la même idée : un changement d\'état échange beaucoup d\'énergie, avec peu de matière et peu d\'écart de température.',
    principe: '<strong>Corps pur.</strong> À pression constante, un corps pur change d\'état à température constante. L\'énergie reçue ne sert plus à agiter davantage les molécules : elle sert à rompre les interactions qui les retiennent. L\'énergie est rendue dans le sens inverse, quand la vapeur se condense ou que le liquide se solidifie.<br/><br/><strong>Rôle de la pression.</strong> La température de changement d\'état dépend de la pression. Si la pression augmente, l\'eau bout à une température plus élevée. C\'est ainsi qu\'un compresseur permet à un fluide de se condenser à 45 °C après s\'être évaporé à 0 °C.<br/><br/><strong>Mélange.</strong> Un mélange change d\'état sur une plage de température, et non à une température fixe. Certains mélanges, appelés azéotropes, font exception : ils s\'évaporent comme un corps pur.<br/><br/><strong>Antigel.</strong> Dissoudre du glycol dans l\'eau abaisse la température à laquelle les premiers cristaux de glace apparaissent.',
    diagram: {
      title: 'Les états de l\'eau selon la pression et la température',
      svg: `
        <svg viewBox="0 0 360 262" role="img" aria-labelledby="ce-t ce-d">
          <title id="ce-t">Diagramme pression-température de l'eau</title>
          <desc id="ce-d">En abscisse la température, en ordonnée la pression. Trois courbes partent du point triple et séparent les domaines solide, liquide et vapeur. La courbe entre liquide et vapeur s'arrête au point critique. À 1,013 bar, une ligne horizontale coupe cette courbe à 100 °C.</desc>
          <path class="axe" d="M40 14V214H350"/>
          <path class="froid" d="M46 209Q92 200 120 180"/>
          <path class="froid" d="M120 180L108 22"/>
          <path class="trait" d="M120 180Q230 160 300 60"/>
          <path class="pointille" d="M40 130H340M234 130V214M120 180V214"/>
          <circle class="point" cx="120" cy="180" r="4.500"/>
          <circle class="point" cx="300" cy="60" r="4.500"/>
          <circle class="point" cx="234" cy="130" r="4"/>
          <text class="accent" x="76" y="76" font-size="14" text-anchor="middle">Solide</text>
          <text class="accent" x="176" y="86" font-size="14" text-anchor="middle">Liquide</text>
          <text class="accent" x="296" y="172" font-size="14" text-anchor="middle">Vapeur</text>
          <text class="texte" x="130" y="198" font-size="13">Point triple</text>
          <text class="texte" x="350" y="26" font-size="13" text-anchor="end">Point critique</text>
          <text class="texte-doux" x="350" y="43" font-size="13" text-anchor="end">374 °C ; 221 bar</text>
          <text class="texte" x="45" y="124" font-size="13">1,013 bar</text>
          <text class="texte" x="120" y="231" font-size="13" text-anchor="middle">0 °C</text>
          <text class="texte" x="234" y="231" font-size="13" text-anchor="middle">100 °C</text>
          <text class="texte-doux" x="34" y="14" font-size="13">Pression</text>
          <text class="texte-doux" x="350" y="254" font-size="13" text-anchor="end">Température</text>
        </svg>`,
      caption: 'Diagramme pression-température de l\'eau (échelles non respectées) : chaque courbe donne les conditions d\'équilibre entre deux états.'
    },
    definitions: [
      { term: 'Chaleur latente massique $L$', def: 'Énergie échangée par 1 kg de corps pur qui change d\'état, à pression et température constantes, en kJ/kg. On l\'appelle aussi enthalpie massique de changement d\'état.' },
      { term: 'Chaleur sensible', def: 'Énergie échangée par un corps dont la température varie, sans changement d\'état.' },
      { term: 'Pression de vapeur saturante', def: 'Pression de la vapeur en équilibre avec son liquide, à une température donnée. Elle augmente avec la température. Pour l\'eau, elle vaut 1,013 bar à 100 °C.' },
      { term: 'Point triple', def: 'Seul couple pression-température pour lequel les trois états sont en équilibre. Pour l\'eau : 0,01 °C et 6,1 mbar.' },
      { term: 'Point critique', def: 'Extrémité de la courbe entre liquide et vapeur. Au-delà, on ne distingue plus un liquide d\'un gaz : la condensation est impossible.' },
      { term: 'Glissement de température', def: 'Écart, à pression constante, entre la température où un mélange commence à changer d\'état et celle où il a fini. Il est nul pour un corps pur.' },
      { term: 'Azéotrope', def: 'Mélange qui, pour une composition précise, change d\'état à température constante, comme un corps pur. Le liquide et la vapeur ont alors la même composition.' }
    ],
    formulas: [
      { tex: 'Q = m \\times c \\times (\\theta_2 - \\theta_1)', legende: '$Q$ : énergie échangée sans changement d\'état (kJ)<br/>$m$ : masse (kg)<br/>$c$ : capacité thermique massique, dans l\'état considéré (kJ/(kg·K))<br/>$\\theta_1$, $\\theta_2$ : températures initiale et finale (°C)' },
      { tex: 'Q = m \\times L', legende: '$Q$ : énergie échangée pendant le changement d\'état (kJ)<br/>$m$ : masse qui change d\'état (kg)<br/>$L$ : chaleur latente massique (kJ/kg)<br/>Pour l\'eau : $L \\approx 334\\ \\text{kJ/kg}$ pour la fusion, $L \\approx 2260\\ \\text{kJ/kg}$ pour la vaporisation à 100 °C' },
      { tex: 'P = q_m \\times L', legende: '$P$ : puissance échangée (kW)<br/>$q_m$ : masse qui change d\'état par seconde (kg/s)<br/>$L$ : chaleur latente massique (kJ/kg)' },
      { tex: 'L = T \\times (v_{\\text{v}} - v_{\\text{l}}) \\times \\dfrac{\\mathrm{d}p}{\\mathrm{d}T}', legende: 'Relation de Clapeyron, pour la vaporisation<br/>$L$ : chaleur latente massique (J/kg)<br/>$T$ : température (K)<br/>$v_{\\text{v}}$, $v_{\\text{l}}$ : volumes massiques de la vapeur et du liquide (m³/kg)<br/>$\\dfrac{\\mathrm{d}p}{\\mathrm{d}T}$ : pente de la courbe de vapeur saturante (Pa/K)' },
      { tex: 'C_1 \\times V_1 = C_2 \\times V_2', legende: 'Dilution d\'un antigel : le volume de glycol pur ne change pas<br/>$C_1$, $V_1$ : pourcentage volumique et volume du produit de départ<br/>$C_2$, $V_2$ : pourcentage volumique et volume du mélange préparé' }
    ],
    method: {
      title: 'Calculer l\'énergie échangée quand un corps change d\'état',
      steps: [
        'Repérer la température de changement d\'état à la pression de l\'installation.',
        'Découper la transformation en étapes : variation de température, palier, nouvelle variation de température.',
        'Calculer chaque variation de température avec la capacité thermique de l\'état présent : glace, eau ou vapeur.',
        'Calculer le palier avec la masse et la chaleur latente, sans écart de température.',
        'Additionner les énergies, puis diviser par la durée si l\'on cherche une puissance.'
      ]
    },
    example: {
      statement: 'Un bac à glace contient 500 kg d\'eau à 12 °C. Pendant la nuit, un groupe froid transforme toute cette eau en glace à -4 °C.<br/><br/>Calculer l\'énergie à retirer. On prend 4,18 kJ/(kg·K) pour l\'eau, 2,1 kJ/(kg·K) pour la glace et 334 kJ/kg pour la chaleur latente de solidification.',
      steps: [
        'Refroidissement de l\'eau, de 12 °C à 0 °C :$$\\begin{aligned} Q_1 &= 500 \\times 4{,}18 \\times 12 \\\\[4pt] Q_1 &= 25\\,080\\ \\text{kJ} \\end{aligned}$$',
        'Solidification, à 0 °C :$$\\begin{aligned} Q_2 &= 500 \\times 334 \\\\[4pt] Q_2 &= 167\\,000\\ \\text{kJ} \\end{aligned}$$',
        'Refroidissement de la glace, de 0 °C à -4 °C :$$\\begin{aligned} Q_3 &= 500 \\times 2{,}1 \\times 4 \\\\[4pt] Q_3 &= 4\\,200\\ \\text{kJ} \\end{aligned}$$',
        'Énergie totale, avec 1 kWh = 3 600 kJ :$$\\begin{aligned} Q &= Q_1 + Q_2 + Q_3 \\\\[4pt] Q &= 196\\,280\\ \\text{kJ} \\\\[4pt] Q &= \\dfrac{196\\,280}{3600} = 54{,}5\\ \\text{kWh} \\end{aligned}$$'
      ],
      answer: 'Il faut retirer environ 54,5 kWh. Le changement d\'état représente à lui seul 85 % de cette énergie.'
    },
    piege: '<strong>Chercher un écart de température pendant le changement d\'état.</strong> Sur le palier, la température ne varie pas : la formule $Q = m \\times c \\times (\\theta_2 - \\theta_1)$ donnerait zéro.<br/><br/>Il faut utiliser $Q = m \\times L$ pour le palier. L\'autre oubli fréquent est de garder la capacité thermique de l\'eau pour la glace ou pour la vapeur : elle est environ deux fois plus faible.',
    recap: [
      'Un corps pur change d\'état à température constante si la pression est constante.',
      'L\'énergie du palier se calcule avec la masse et la chaleur latente.',
      'Augmenter la pression élève la température d\'ébullition et de condensation.',
      'Un mélange change d\'état avec un glissement de température, sauf s\'il est azéotrope.',
      'Le glycol abaisse la température de congélation de l\'eau, au prix d\'un fluide plus visqueux et moins bon transporteur de chaleur.'
    ]
  },

  quiz: [
    {
      q: 'De l\'eau bout dans une casserole ouverte. On double la puissance de la plaque. Que devient la température de l\'eau ?',
      options: [
        'Elle reste la même, et l\'eau s\'évapore plus vite',
        'Elle double, car l\'énergie reçue par seconde double',
        'Elle augmente un peu, puis l\'eau cesse de bouillir',
        'Elle diminue, car l\'évaporation refroidit la casserole'
      ],
      answer: 0,
      correction: 'La pression n\'a pas changé : la température d\'ébullition non plus. L\'énergie supplémentaire vaporise plus d\'eau chaque seconde. Associer toujours chaleur reçue et hausse de température est l\'erreur la plus fréquente.'
    },
    {
      q: 'Quelle énergie faut-il pour faire fondre 20 kg de glace à 0 °C et obtenir de l\'eau à 0 °C ? On donne $L = 334\\ \\text{kJ/kg}$.',
      options: ['0 kJ', '16,7 kJ', '6 680 kJ', '24 000 kJ'],
      answer: 2,
      correction: 'La température ne varie pas, mais il faut rompre les interactions entre molécules :$$Q = 20 \\times 334 = 6680\\ \\text{kJ}$$Répondre 0 kJ revient à oublier la chaleur latente. 16,7 vient de la division de $L$ par la masse.'
    },
    {
      q: 'Un compresseur élève la pression d\'un fluide frigorigène avant son entrée dans le condenseur. Quel est l\'effet sur la condensation ?',
      options: [
        'Elle se produit à une température plus basse',
        'Elle se produit à une température plus élevée',
        'Elle se produit toujours à la même température',
        'Elle ne peut plus se produire à haute pression'
      ],
      answer: 1,
      correction: 'Sur la courbe de vapeur saturante, une pression plus forte correspond à une température plus élevée. Le fluide peut alors céder sa chaleur à une eau déjà tiède. La condensation ne devient impossible qu\'au-delà du point critique.'
    },
    {
      q: 'Que se passe-t-il à l\'échelle des molécules quand de l\'eau liquide se vaporise ?',
      options: [
        'Les molécules se cassent en hydrogène et en oxygène',
        'Les molécules gonflent et occupent plus de place',
        'Les molécules perdent l\'énergie qui les agitait',
        'Les molécules s\'éloignent et n\'interagissent presque plus'
      ],
      answer: 3,
      correction: 'La vaporisation rompt les interactions entre molécules, pas les molécules elles-mêmes. La vapeur reste de l\'eau, H₂O. Casser les molécules serait une transformation chimique.'
    },
    {
      q: 'Un déshumidificateur condense 36 kg d\'eau par heure. On prend $L = 2460\\ \\text{kJ/kg}$. Quelle puissance est liée à cette condensation ?',
      options: ['24,6 kW', '68,3 kW', '88,6 kW', '1 476 kW'],
      answer: 0,
      correction: 'Débit massique :$$q_m = \\dfrac{36}{3600} = 0{,}01\\ \\text{kg/s}$$Puissance :$$P = 0{,}01 \\times 2460 = 24{,}6\\ \\text{kW}$$Diviser par 60 au lieu de 3 600 donne 1 476 kW.'
    },
    {
      q: 'À pression constante, un mélange de fluides frigorigènes commence à s\'évaporer à -12 °C et finit à -6 °C. Que peut-on en dire ?',
      options: [
        'C\'est un corps pur, car la pression est constante',
        'C\'est un azéotrope, car il s\'évapore entièrement',
        'Ce mélange a un glissement de température de 6 °C',
        'Ce mélange a une température critique de -6 °C'
      ],
      answer: 2,
      correction: 'Le changement d\'état s\'étale sur 6 °C : c\'est le glissement. Un corps pur ou un azéotrope s\'évaporerait à température constante.'
    },
    {
      q: 'Pourquoi ne met-on pas 60 % de glycol dans tous les circuits exposés au gel ?',
      options: [
        'L\'eau très glycolée gèle à une température plus haute que l\'eau pure',
        'L\'eau très glycolée bout dès la température ambiante du local',
        'L\'eau très glycolée dissout l\'acier et le cuivre des tuyauteries',
        'L\'eau très glycolée est plus visqueuse et transporte moins bien la chaleur'
      ],
      answer: 3,
      correction: 'Le glycol augmente la viscosité, donc les pertes de charge, et diminue la capacité thermique massique. On choisit donc la concentration qui protège du gel avec une marge, sans excès.'
    },
    {
      q: 'Dans un réseau d\'eau chaude sous 4 bar, l\'eau circule à 110 °C sans bouillir. Pourquoi ?',
      options: [
        'L\'eau en mouvement ne peut pas changer d\'état',
        'Sa température d\'ébullition dépasse 110 °C à cette pression',
        'Sa chaleur latente devient nulle au-dessus de 100 °C',
        'Elle est au-delà de son point critique à cette pression'
      ],
      answer: 1,
      correction: 'À 4 bar, l\'eau bout vers 144 °C. Elle reste donc liquide à 110 °C. Le point critique de l\'eau est bien plus loin : 374 °C et 221 bar.'
    },
    {
      q: 'Un technicien dispose d\'un antigel à 60 % en volume. Combien de litres lui faut-il pour préparer 90 L de mélange à 30 % ?',
      options: ['27 L', '30 L', '54 L', '45 L'],
      answer: 3,
      correction: 'Le volume de glycol pur se conserve :$$V_1 = \\dfrac{30 \\times 90}{60} = 45\\ \\text{L}$$On complète avec 45 L d\'eau. 27 L est le volume de glycol pur, mais le produit livré n\'est pas pur.'
    },
    {
      q: 'Une bouteille contient un fluide pur, avec du liquide et de la vapeur en équilibre. La température du local passe de 15 °C à 30 °C. Que fait la pression ?',
      options: [
        'Elle double, car la température en degrés Celsius double',
        'Elle suit la courbe de vapeur saturante et augmente',
        'Elle reste constante, car la masse de fluide ne change pas',
        'Elle diminue, car une partie du liquide s\'évapore'
      ],
      answer: 1,
      correction: 'Tant que liquide et vapeur coexistent, la pression est la pression de vapeur saturante, qui ne dépend que de la température. Elle augmente ici, mais pas en proportion de la température en degrés Celsius.'
    }
  ],

  exercices: [
    {
      titre: 'Puissance de condensation d\'un déshumidificateur',
      source: 'D\'après le sujet de BTS FED, session 2025',
      generate() {
        const lieu = pick([
          { t: 'le hall d\'une piscine municipale', q: [40, 95] },
          { t: 'un séchoir à bois', q: [20, 45] },
          { t: 'le bassin d\'un centre de rééducation', q: [8, 20] }
        ]);
        const m = rand(lieu.q[0], lieu.q[1]);
        const p = parseFloat((m * 2460 / 3600).toFixed(1));
        return {
          statement: `Un technicien choisit le déshumidificateur qui doit équiper ${lieu.t}. L'appareil fait passer l'air sur une batterie froide, et la vapeur d'eau s'y condense. Il doit évacuer ${m} kg d'eau liquide par heure.<br/><br/>À 20 °C, l'enthalpie de vaporisation de l'eau vaut 2,46 MJ/kg. Le technicien veut connaître la puissance frigorifique liée à la condensation seule.<br/><br/><strong>Quelle est cette puissance, en kW, arrondie au dixième ?</strong>`,
          answer: p, tolerance: Math.max(0.1, 0.012 * p), unit: 'kW',
          pieges: [m * 2460 / 60, m * 2.46 / 3.6 / 1000, m * 2.46],
          hint: 'Convertis l\'enthalpie en kJ/kg et le débit d\'eau en kg/s. La puissance est leur produit.',
          solution: [
            `Conversions :$$\\begin{aligned} L &= 2{,}46\\ \\text{MJ/kg} = 2460\\ \\text{kJ/kg} \\\\[4pt] q_m &= \\dfrac{${m}}{3600}\\ \\text{kg/s} \\end{aligned}$$`,
            `Puissance liée à la condensation :$$\\begin{aligned} P &= q_m \\times L \\\\[4pt] P &= \\dfrac{${m} \\times 2460}{3600} \\\\[8pt] P &= ${fr(p, 1)}\\ \\text{kW} \\end{aligned}$$`,
            'La batterie froide devra être plus puissante, car elle refroidit aussi l\'air qui la traverse.'
          ]
        };
      }
    },
    {
      titre: 'Préparer un mélange antigel',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'un champ de capteurs solaires', v: [6, 14], c: [35, 40, 45] },
          { t: 'le circuit extérieur d\'une pompe à chaleur géothermique', v: [20, 50], c: [25, 30] },
          { t: 'le réseau d\'eau glacée d\'un groupe froid en toiture', v: [30, 80], c: [30, 35, 40] }
        ]);
        const c1 = pick([60, 80]), c2 = pick(lieu.c), v2 = 10 * rand(lieu.v[0], lieu.v[1]);
        const v1 = parseFloat((c2 * v2 / c1).toFixed(0));
        return {
          statement: `Avant l'hiver, Léa remplit ${lieu.t}. Le volume total du circuit est de ${nb(v2)} L. Pour la température minimale du site, la notice de l'antigel demande un mélange à ${c2} % de glycol en volume.<br/><br/>Le fournisseur a livré des bidons de glycol déjà dilué, à ${c1} % en volume. Léa doit compléter avec de l'eau.<br/><br/><strong>Quel volume de produit livré doit-elle verser, en litres, arrondi à l'unité ?</strong>`,
          answer: v1, tolerance: Math.max(0.6, 0.006 * v1), unit: 'L',
          pieges: [c2 * v2 / 100, (c1 - c2) * v2 / 100, v2 - c2 * v2 / c1].filter(x => Math.abs(x - v1) > Math.max(1, 0.02 * v1)),
          hint: 'Calcule d\'abord le volume de glycol pur contenu dans le mélange final. Ce volume vient entièrement du produit livré.',
          solution: [
            `Le volume de glycol pur est le même avant et après la dilution :$$C_1 \\times V_1 = C_2 \\times V_2$$`,
            `Volume de produit livré :$$\\begin{aligned} V_1 &= \\dfrac{C_2 \\times V_2}{C_1} \\\\[8pt] V_1 &= \\dfrac{${c2} \\times ${v2}}{${c1}} = ${v1}\\ \\text{L} \\end{aligned}$$`,
            `Elle complète avec de l'eau jusqu'à ${nb(v2)} L. Le produit étant déjà dilué, calculer ${c2} % de ${nb(v2)} L ne suffit pas.`
          ]
        };
      }
    },
    {
      titre: 'Puissance d\'un humidificateur à vapeur',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'un bloc opératoire', q: [15, 40] },
          { t: 'une réserve de musée', q: [6, 15] },
          { t: 'un atelier d\'imprimerie', q: [25, 60] }
        ]);
        const m = rand(lieu.q[0], lieu.q[1]), t1 = rand(8, 18);
        const e1 = parseFloat((4.18 * (100 - t1)).toFixed(0));
        const p = parseFloat((m * (e1 + 2260) / 3600).toFixed(1));
        return {
          statement: `En hiver, l'air soufflé dans ${lieu.t} est trop sec. Un humidificateur produit de la vapeur à 100 °C, à la pression atmosphérique, avec un débit de ${m} kg/h. Il est alimenté par de l'eau froide à ${t1} °C.<br/><br/>L'électricien a besoin de la puissance de l'appareil pour choisir la protection. On prend 4,18 kJ/(kg·K) pour l'eau liquide et 2 260 kJ/kg pour la chaleur latente de vaporisation. Les pertes sont négligées.<br/><br/><strong>Quelle puissance l'humidificateur consomme-t-il, en kW, arrondie au dixième ?</strong>`,
          answer: p, tolerance: Math.max(0.1, 0.012 * p), unit: 'kW',
          pieges: [m * 2260 / 3600, m * e1 / 3600, m * (e1 + 2260) / 60],
          hint: 'Il y a deux étapes pour chaque kilogramme : chauffer l\'eau jusqu\'à 100 °C, puis la vaporiser. Additionne les deux énergies avant de passer à la puissance.',
          solution: [
            `Chauffage de 1 kg d'eau jusqu'à 100 °C :$$4{,}18 \\times (100 - ${t1}) = ${e1}\\ \\text{kJ/kg}$$`,
            `Énergie totale pour 1 kg, avec la vaporisation :$$${e1} + 2260 = ${e1 + 2260}\\ \\text{kJ/kg}$$`,
            `Puissance pour ${m} kg par heure :$$\\begin{aligned} P &= \\dfrac{${m} \\times ${e1 + 2260}}{3600} \\\\[8pt] P &= ${fr(p, 1)}\\ \\text{kW} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Ce que récupère une chaudière à condensation',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'Un lycée est équipé d\'une chaudière à condensation au gaz naturel. La combustion de 1 kg de méthane produit 2,25 kg d\'eau et 2,75 kg de dioxyde de carbone. Les fumées passent dans un échangeur qui les refroidit de 170 °C à 45 °C, et toute leur vapeur d\'eau se condense. On admet que la condensation se fait à 100 °C.<br/><br/>On donne les capacités thermiques massiques de la vapeur d\'eau, 2,01 kJ/(kg·K), de l\'eau liquide, 4,20 kJ/(kg·K), et du dioxyde de carbone, 1,05 kJ/(kg·K). La chaleur latente de vaporisation de l\'eau vaut 2 260 kJ/kg.<br/><br/><strong>1. Calcule l\'énergie cédée par l\'eau à chacune des trois étapes de son refroidissement.<br/>2. Calcule l\'énergie cédée par le dioxyde de carbone.<br/>3. Pourquoi parle-t-on de chaudière « à condensation » et non « à récupération de chaleur » ?</strong>',
      correction: [
        '<strong>1.</strong> Refroidissement de la vapeur, de 170 °C à 100 °C :$$\\begin{aligned} Q_1 &= 2{,}25 \\times 2{,}01 \\times (170 - 100) \\\\[4pt] Q_1 &= 317\\ \\text{kJ} \\end{aligned}$$',
        'Condensation à 100 °C :$$\\begin{aligned} Q_2 &= 2{,}25 \\times 2260 \\\\[4pt] Q_2 &= 5085\\ \\text{kJ} \\end{aligned}$$',
        'Refroidissement de l\'eau liquide, de 100 °C à 45 °C :$$\\begin{aligned} Q_3 &= 2{,}25 \\times 4{,}20 \\times (100 - 45) \\\\[4pt] Q_3 &= 520\\ \\text{kJ} \\end{aligned}$$',
        '<strong>2.</strong> Le dioxyde de carbone reste gazeux :$$\\begin{aligned} Q_4 &= 2{,}75 \\times 1{,}05 \\times (170 - 45) \\\\[4pt] Q_4 &= 361\\ \\text{kJ} \\end{aligned}$$',
        '<strong>3.</strong> La condensation fournit 5 085 kJ, contre 1 198 kJ pour les trois refroidissements réunis. L\'essentiel de l\'énergie récupérée vient donc du changement d\'état de l\'eau.'
      ]
    },
    {
      titre: 'Choisir la concentration d\'un antigel',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2016',
      enonce: 'Le réseau de chauffage d\'un cinéma passe en partie à l\'extérieur, où la température peut descendre à -15 °C. Le cahier des charges impose une marge de 30 % sur cette valeur.<br/><br/>Le fournisseur du monopropylène glycol (MPG) donne les températures de congélation du mélange, à 2 °C près :<br/><br/><table><tr><th>MPG en volume</th><th>Congélation</th></tr><tr><td>25 %</td><td>-10 °C</td></tr><tr><td>30 %</td><td>-13 °C</td></tr><tr><td>35 %</td><td>-18 °C</td></tr><tr><td>40 %</td><td>-22 °C</td></tr><tr><td>45 %</td><td>-30 °C</td></tr></table><br/><strong>1. Quelle température le mélange doit-il supporter sans geler ?<br/>2. Quelle est la plus petite concentration du tableau qui convient à coup sûr ?<br/>3. Pourquoi ne pas choisir directement 45 % ?</strong>',
      correction: [
        '<strong>1.</strong> Température à supporter, avec la marge :$$-15 \\times 1{,}3 = -19{,}5\\ \\text{°C}$$',
        '<strong>2.</strong> Il faut retenir le cas le plus défavorable, soit 2 °C de plus que la valeur du tableau.<br/><br/>À 35 %, le mélange peut geler dès -16 °C : ce n\'est pas suffisant.<br/><br/>À 40 %, il gèle au plus tôt à -20 °C, une température plus basse que -19,5 °C. La plus petite concentration qui convient est 40 %.',
        '<strong>3.</strong> Un mélange plus concentré est plus visqueux et transporte moins de chaleur par litre. La pompe consommerait davantage, pour une protection inutile.'
      ]
    },
    {
      titre: 'Lire le diagramme d\'un mélange de fluides',
      type: 'libre',
      source: null,
      enonce: 'Un frigoriste étudie un mélange de deux fluides, A et B, à pression constante. Le diagramme donne les températures de changement d\'état selon la fraction de A dans le mélange. La bouteille livrée contient 50 % de A.<br/><br/><strong>1. À quelles températures s\'évaporent les fluides B pur et A pur ?<br/>2. Le mélange à 50 % est chauffé depuis -50 °C. À quelle température apparaît la première bulle ? À quelle température disparaît la dernière goutte ?<br/>3. Quel est le glissement de température ? Ce mélange est-il azéotrope ?<br/>4. Pourquoi faut-il charger l\'installation en phase liquide ?</strong>',
      figure: {
        svg: `
          <svg viewBox="0 0 360 268" role="img" aria-labelledby="ce-m-t ce-m-d">
            <title id="ce-m-t">Diagramme isobare d'un mélange de deux fluides A et B</title>
            <desc id="ce-m-d">En abscisse la fraction de A, de 0 à 100 %. En ordonnée la température. Deux courbes se rejoignent à -20 °C pour B pur et à -50 °C pour A pur. À 50 % de A, la courbe du bas est à -38 °C et la courbe du haut à -31 °C.</desc>
            <path class="axe" d="M56 26V226H326M326 226V26"/>
            <path class="chaud" d="M56 50Q191 85 326 200"/>
            <path class="froid" d="M56 50Q191 155 326 200"/>
            <path class="pointille" d="M191 105V226M56 105H191M56 140H191"/>
            <circle class="point" cx="191" cy="105" r="4"/>
            <circle class="point" cx="191" cy="140" r="4"/>
            <text class="accent" x="256" y="80" font-size="14" text-anchor="middle">Vapeur</text>
            <text class="accent" x="112" y="190" font-size="14" text-anchor="middle">Liquide</text>
            <text class="texte" x="50" y="54" font-size="13" text-anchor="end">-20</text>
            <text class="texte" x="50" y="109" font-size="13" text-anchor="end">-31</text>
            <text class="texte" x="50" y="144" font-size="13" text-anchor="end">-38</text>
            <text class="texte" x="50" y="204" font-size="13" text-anchor="end">-50</text>
            <text class="texte" x="56" y="243" font-size="13" text-anchor="middle">0</text>
            <text class="texte" x="191" y="243" font-size="13" text-anchor="middle">50</text>
            <text class="texte" x="326" y="243" font-size="13" text-anchor="middle">100</text>
            <text class="texte-doux" x="16" y="16" font-size="13">Température (°C)</text>
            <text class="texte-doux" x="326" y="262" font-size="13" text-anchor="end">Fraction de A (%)</text>
          </svg>`,
        caption: 'Températures de changement d\'état du mélange A et B, à pression constante.'
      },
      correction: [
        '<strong>1.</strong> On lit les extrémités : B pur s\'évapore à -20 °C et A pur à -50 °C.',
        '<strong>2.</strong> En chauffant, on monte à la verticale de 50 %. On coupe d\'abord la courbe du bas : la première bulle apparaît à -38 °C. On coupe ensuite la courbe du haut : la dernière goutte disparaît à -31 °C.',
        '<strong>3.</strong> Glissement de température :$$-31 - (-38) = 7\\ \\text{°C}$$Un azéotrope s\'évaporerait à température constante. Ce mélange n\'en est donc pas un.',
        '<strong>4.</strong> Entre les deux courbes, la vapeur est plus riche en A que le liquide, car A est le plus volatil. Charger en vapeur introduirait un mélange dont la composition n\'est plus de 50 %.'
      ]
    }
  ],

  probleme: {
    context: 'La chaufferie d\'une école brûle 12 m³ de gaz naturel par heure. La combustion de 1 m³ de gaz produit 1,6 kg de vapeur d\'eau. La vapeur des fumées commence à se condenser quand l\'échangeur les refroidit sous 55 °C.<br/><br/>L\'eau de chauffage revient aujourd\'hui à 60 °C. Le gestionnaire envisage d\'abaisser ce retour à 40 °C : 60 % de la vapeur se condenserait alors. On prend 2 400 kJ/kg pour la chaleur latente de l\'eau à cette température, et 10 kWh pour l\'énergie fournie par 1 m³ de gaz, hors condensation.',
    tasks: [
      'Expliquer pourquoi la chaudière ne condense pas aujourd\'hui.',
      'Calculer la masse d\'eau condensée par heure avec un retour à 40 °C.',
      'Calculer la puissance gagnée grâce à cette condensation.',
      'Comparer ce gain à la puissance fournie par le gaz, hors condensation, et conclure pour le gestionnaire.'
    ],
    solutions: [
      'Les fumées ne peuvent pas être refroidies plus bas que l\'eau qui les refroidit. Avec un retour à 60 °C, elles restent au-dessus de 55 °C : la vapeur d\'eau part dans le conduit sans se condenser.',
      'Masse de vapeur produite par heure :$$12 \\times 1{,}6 = 19{,}2\\ \\text{kg}$$Masse condensée :$$m = 0{,}60 \\times 19{,}2 = 11{,}5\\ \\text{kg}$$',
      'Puissance gagnée :$$\\begin{aligned} P &= \\dfrac{m \\times L}{\\Delta t} \\\\[8pt] P &= \\dfrac{11{,}5 \\times 2400}{3600} \\\\[8pt] P &= 7{,}7\\ \\text{kW} \\end{aligned}$$',
      'Puissance fournie par le gaz, hors condensation :$$12 \\times 10 = 120\\ \\text{kW}$$Gain relatif :$$\\dfrac{7{,}7}{120} = 0{,}064 = 6{,}4\\ \\%$$À consommation égale, la chaudière fournirait environ 6 % de chaleur en plus.'
    ],
    finalAnswer: 'Abaisser le retour à 40 °C permet de condenser environ 11,5 kg d\'eau par heure et de gagner 7,7 kW, soit 6,4 %. Il faut vérifier que les radiateurs suffisent encore avec une eau moins chaude.'
  }
});
