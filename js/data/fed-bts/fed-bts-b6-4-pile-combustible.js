/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b6-4-pile-combustible.js
   Génie climatique : pile à combustible
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b6-4-pile-combustible',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Pile à combustible',
  subtitle: 'De l\'électricité et de la chaleur à partir du dihydrogène',
  keywords: ['Pile à combustible', 'Dihydrogène', 'Rendement électrique', 'PEMFC', 'Électrolyse'],

  cours: {
    intro: 'Un relais de télécommunication en montagne doit continuer à fonctionner pendant une coupure du réseau électrique. L\'exploitant veut remplacer le groupe électrogène, bruyant, par une pile à combustible alimentée en dihydrogène.<br/><br/>Le technicien doit prévoir combien de dihydrogène stocker, et ce que devient la chaleur produite.',
    principe: 'Une pile à combustible fait réagir du dihydrogène avec le dioxygène de l\'air, <strong>sans flamme</strong>. Les deux gaz ne se mélangent pas : une membrane les sépare.<br/><br/><strong>À l\'anode</strong>, chaque molécule de dihydrogène se sépare en deux ions H⁺ et deux électrons :$$\\text{H}_2 \\rightarrow 2\\,\\text{H}^+ + 2\\,\\text{e}^-$$Les ions traversent la membrane. Les électrons ne le peuvent pas : ils passent par le circuit extérieur. C\'est le courant électrique.<br/><br/><strong>À la cathode</strong>, le dioxygène, les ions et les électrons forment de l\'eau :$$\\dfrac{1}{2}\\,\\text{O}_2 + 2\\,\\text{H}^+ + 2\\,\\text{e}^- \\rightarrow \\text{H}_2\\text{O}$$La réaction dégage aussi de la <strong>chaleur</strong>. On peut l\'évacuer, ou la récupérer pour le chauffage : la pile fonctionne alors en cogénération.<br/><br/>Le courant produit est continu. Un onduleur est nécessaire pour alimenter des appareils en courant alternatif.',
    diagram: {
      title: 'Le fonctionnement d\'une pile à membrane',
      svg: `
        <svg viewBox="0 0 360 262" role="img" aria-labelledby="pc-t pc-d">
          <title id="pc-t">Principe d'une pile à combustible à membrane</title>
          <desc id="pc-d">Le dihydrogène arrive à l'anode, à gauche. Les ions H plus traversent la membrane vers la cathode, à droite, où arrive l'air. Les électrons passent par le circuit extérieur, en haut, à travers un récepteur. L'eau sort côté cathode et la chaleur est évacuée en bas.</desc>
          <path class="trait" d="M100 90H156V206H100ZM204 90H260V206H204Z"/>
          <path class="trait-doux" d="M156 90H204M156 206H204"/>
          <path class="trait-doux" d="M128 90V46H160M200 46H232V90"/>
          <circle class="trait" cx="180" cy="46" r="20"/>
          <path class="trait-doux" d="M166 32L194 60M194 32L166 60"/>
          <path class="trait" d="M140 41.500L148 46L140 50.500M212 41.500L220 46L212 50.500"/>
          <text class="texte" x="116" y="40" font-size="13" text-anchor="end">Électrons e⁻</text>
          <text class="texte" x="128" y="110" font-size="13" text-anchor="middle">Anode</text>
          <text class="texte" x="232" y="110" font-size="13" text-anchor="middle">Cathode</text>
          <text class="texte-doux" x="180" y="82" font-size="13" text-anchor="middle">Membrane</text>
          <text class="texte" x="180" y="140" font-size="13" text-anchor="middle">H⁺</text>
          <path class="trait" d="M160 150H200M193 145.500L201 150L193 154.500"/>
          <path class="trait-doux" d="M20 150H98M91 145.500L99 150L91 154.500"/>
          <text class="texte" x="16" y="140" font-size="13">H₂</text>
          <path class="froid" d="M340 134H262M269 129.500L261 134L269 138.500"/>
          <text class="texte" x="282" y="124" font-size="13">Air (O₂)</text>
          <path class="froid" d="M260 182H338M331 177.500L339 182L331 186.500"/>
          <text class="texte" x="282" y="202" font-size="13">Eau</text>
          <path class="chaud" d="M180 206V236M175.500 229L180 237L184.500 229"/>
          <text class="texte" x="180" y="254" font-size="13" text-anchor="middle">Chaleur</text>
        </svg>`,
      caption: 'Les ions H⁺ traversent la membrane, les électrons passent par le circuit extérieur : c\'est ce courant qui alimente l\'appareil.'
    },
    definitions: [
      { term: 'Pile à combustible', def: 'Générateur qui transforme directement l\'énergie chimique d\'un combustible en électricité et en chaleur, par une réaction électrochimique. Il fonctionne tant qu\'il est alimenté en gaz.' },
      { term: 'PEMFC', def: 'Pile à membrane échangeuse de protons. Elle fonctionne vers 60 à 80 °C, démarre vite et demande un dihydrogène très pur. Elle convient aux véhicules, au secours électrique et aux petites installations.' },
      { term: 'SOFC', def: 'Pile à oxyde solide. Elle fonctionne à haute température, environ 600 à 1 000 °C, et démarre lentement. Elle convient aux installations fixes qui tournent longtemps, et accepte d\'autres combustibles, comme le gaz naturel transformé.' },
      { term: 'PCI du dihydrogène', def: 'Énergie libérée par 1 kg de dihydrogène, sans compter la condensation de l\'eau : 33,3 kWh/kg, soit 120 MJ/kg. C\'est environ 2,5 fois plus que le gaz naturel à masse égale, mais environ 3 fois moins à volume égal dans les mêmes conditions.' },
      { term: 'Électrolyse de l\'eau', def: 'Réaction inverse : un courant électrique sépare l\'eau en dihydrogène et en dioxygène. Elle permet de produire du dihydrogène à partir d\'électricité.' }
    ],
    formulas: [
      { tex: 'P_{\\text{chim}} = q_{\\text{H}_2} \\times PCI', legende: '$P_{\\text{chim}}$ : puissance chimique fournie à la pile (kW)<br/>$q_{\\text{H}_2}$ : débit massique de dihydrogène (kg/h)<br/>$PCI$ : 33,3 kWh/kg' },
      { tex: '\\eta_{\\text{él}} = \\dfrac{P_{\\text{él}}}{P_{\\text{chim}}}', legende: '$\\eta_{\\text{él}}$ : rendement électrique, souvent 40 à 60 %<br/>$P_{\\text{él}}$ : puissance électrique fournie (kW)' },
      { tex: 'P_{\\text{th}} \\approx P_{\\text{chim}} - P_{\\text{él}}', legende: '$P_{\\text{th}}$ : puissance dégagée sous forme de chaleur (kW)<br/>Une partie seulement peut être récupérée.' }
    ],
    method: {
      title: 'Prévoir la masse de dihydrogène à stocker',
      steps: [
        'Relever la puissance électrique à fournir et la durée de fonctionnement.',
        'Calculer l\'énergie électrique nécessaire, en kWh.',
        'Diviser par le rendement électrique pour obtenir l\'énergie chimique.',
        'Diviser par le PCI, 33,3 kWh/kg, pour obtenir la masse de dihydrogène.',
        'En déduire le nombre de bouteilles, arrondi à l\'entier supérieur.'
      ]
    },
    example: {
      statement: 'Une pile à combustible consomme 0,5 kg de dihydrogène par heure et fournit 7,5 kW d\'électricité.<br/><br/>Calculer son rendement électrique et la puissance dégagée sous forme de chaleur.',
      steps: [
        'Puissance chimique :$$\\begin{aligned} P_{\\text{chim}} &= q_{\\text{H}_2} \\times PCI \\\\[8pt] P_{\\text{chim}} &= 0{,}5 \\times 33{,}3 = 16{,}65\\ \\text{kW} \\end{aligned}$$',
        'Rendement électrique :$$\\eta_{\\text{él}} = \\dfrac{7{,}5}{16{,}65} = 45\\ \\%$$',
        'Puissance dégagée en chaleur :$$P_{\\text{th}} \\approx 16{,}65 - 7{,}5 = 9{,}15\\ \\text{kW}$$'
      ],
      answer: 'Le rendement électrique est de 45 %. La pile dégage environ 9,2 kW de chaleur, qu\'il faut évacuer ou récupérer.'
    },
    piege: '<strong>Confondre le rendement de la pile et celui de toute la chaîne.</strong> Le dihydrogène n\'existe presque pas seul dans la nature : il faut le produire, puis le comprimer et le transporter. Chaque étape perd de l\'énergie.<br/><br/>Avec un rendement de pile de 50 %, il ne reste souvent qu\'environ 30 % de l\'électricité utilisée au départ pour l\'électrolyse. Attention aussi à l\'abréviation PAC : dans le métier, elle désigne la pompe à chaleur.',
    recap: [
      'Une pile à combustible produit de l\'électricité et de la chaleur à partir de dihydrogène et d\'air, sans combustion.',
      'Les ions H⁺ traversent la membrane ; les électrons passent par le circuit extérieur.',
      'Le seul produit de la réaction est de l\'eau. Le bilan carbone dépend de la façon dont le dihydrogène a été fabriqué.',
      'Le rendement électrique compare la puissance électrique à la puissance chimique du dihydrogène, calculée avec 33,3 kWh/kg.',
      'Récupérer la chaleur augmente beaucoup le rendement global.'
    ]
  },

  quiz: [
    {
      q: 'Comment une pile à combustible produit-elle de l\'électricité ?',
      options: [
        'En brûlant du dihydrogène pour faire tourner un alternateur',
        'En libérant l\'électricité stockée pendant une recharge',
        'En faisant réagir deux gaz séparés par une membrane',
        'En chauffant de l\'eau pour entraîner une turbine'
      ],
      answer: 2,
      correction: 'La réaction est électrochimique : il n\'y a ni flamme ni pièce tournante dans le cœur de la pile. Une batterie, elle, contient ses réactifs et doit être rechargée. La pile fonctionne tant que le gaz arrive.'
    },
    {
      q: 'Pourquoi les électrons passent-ils par le circuit extérieur ?',
      options: [
        'Parce que la membrane ne les laisse pas passer',
        'Parce que l\'air les attire hors de la cathode',
        'Parce que l\'eau produite les repousse vers l\'anode',
        'Parce que la chaleur les chasse de la membrane'
      ],
      answer: 0,
      correction: 'La membrane laisse passer les ions H⁺, mais pas les électrons. Ils doivent emprunter le circuit extérieur pour rejoindre la cathode, et alimentent au passage l\'appareil branché.'
    },
    {
      q: 'Que rejette, à l\'endroit où elle est utilisée, une pile alimentée en dihydrogène pur ?',
      options: [
        'Du dioxyde de carbone et de l\'eau',
        'De l\'eau et de la chaleur',
        'Du méthane et de la chaleur',
        'Des fumées à haute température'
      ],
      answer: 1,
      correction: 'Le dihydrogène ne contient pas de carbone : la réaction ne forme que de l\'eau. Du dioxyde de carbone a pu être émis avant, pendant la fabrication du dihydrogène, par exemple à partir de gaz naturel.'
    },
    {
      q: 'Une pile consomme 0,6 kg/h de dihydrogène et fournit 10 kW électriques. Le PCI est de 33,3 kWh/kg. Quel est son rendement électrique ?',
      options: ['6 %', '30 %', '60 %', '50 %'],
      answer: 3,
      correction: 'Puissance chimique :$$0{,}6 \\times 33{,}3 = 20\\ \\text{kW}$$Rendement :$$\\dfrac{10}{20} = 50\\ \\%$$La valeur 30 % vient de la division de 10 par 33,3, sans tenir compte du débit.'
    },
    {
      q: 'Une pile fonctionne avec un rendement électrique de 45 %. Que devient l\'essentiel de l\'énergie restante ?',
      options: [
        'Elle devient de la chaleur',
        'Elle reste dans la membrane',
        'Elle forme du dioxyde de carbone',
        'Elle redevient du dihydrogène'
      ],
      answer: 0,
      correction: 'L\'énergie se conserve : ce qui n\'est pas transformé en électricité est dégagé sous forme de chaleur. On peut la récupérer pour chauffer un bâtiment ou de l\'eau sanitaire.'
    },
    {
      q: 'Pour le secours électrique d\'un local qui doit repartir vite, quelle technologie est la mieux adaptée ?',
      options: [
        'La SOFC, car elle fonctionne à haute température',
        'La SOFC, car elle accepte plusieurs combustibles',
        'La PEMFC, car elle démarre rapidement',
        'La PEMFC, car elle fonctionne sans dihydrogène'
      ],
      answer: 2,
      correction: 'La PEMFC fonctionne sous 100 °C et démarre vite. La SOFC doit d\'abord monter à plusieurs centaines de degrés : elle convient à un fonctionnement long et régulier. Les qualités citées pour elle sont exactes, mais ne répondent pas au besoin.'
    },
    {
      q: 'À masse égale, le dihydrogène contient beaucoup plus d\'énergie que le gaz naturel. Pourquoi son stockage reste-t-il difficile ?',
      options: [
        'Parce qu\'il devient solide à la température ambiante',
        'Parce qu\'il occupe un très grand volume à pression normale',
        'Parce qu\'il perd son énergie après quelques heures de stockage',
        'Parce qu\'il est plus lourd que l\'air et s\'accumule au sol'
      ],
      answer: 1,
      correction: 'Le dihydrogène est très léger : 1 kg occupe environ 11 m³ à 0 °C et à la pression atmosphérique. Il faut le comprimer fortement ou le liquéfier. Plus léger que l\'air, il s\'accumule en partie haute d\'un local mal ventilé.'
    },
    {
      q: 'Une chaîne comprend une électrolyse (rendement 65 %), une compression (90 %) et une pile (50 %). Quel est son rendement électrique total ?',
      options: ['68 %', '50 %', '25 %', '29 %'],
      answer: 3,
      correction: 'Les étapes se suivent : on multiplie les rendements.$$0{,}65 \\times 0{,}90 \\times 0{,}50 = 0{,}29$$La valeur 68 % est la moyenne des trois rendements. Elle n\'a pas de sens ici, car le total est toujours plus faible que l\'étape la moins efficace.'
    }
  ],

  exercices: [
    {
      titre: 'Contrôler le rendement d\'une pile',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'la pile à combustible qui secourt un relais téléphonique', q: [0.15, 0.45] },
          { t: 'la pile à combustible d\'un refuge isolé', q: [0.25, 0.6] },
          { t: 'un banc d\'essai de pile à combustible dans un lycée technique', q: [0.1, 0.3] }
        ]);
        const q = randFloat(lieu.q[0], lieu.q[1], 2), pc = parseFloat((q * 33.3).toFixed(2));
        const pe = parseFloat((pc * randFloat(0.41, 0.56, 3)).toFixed(1));
        const r = parseFloat((100 * pe / pc).toFixed(1));
        return {
          statement: `Pendant un essai, Nadia contrôle ${lieu.t}. Le débitmètre indique une consommation de ${nb(q, 2)} kg de dihydrogène par heure. Le wattmètre indique une puissance électrique de ${nb(pe, 1)} kW.<br/><br/>Elle doit vérifier que le rendement n'a pas baissé depuis la mise en service. Le PCI du dihydrogène est de 33,3 kWh/kg.<br/><br/><strong>Quel est le rendement électrique de la pile, en %, arrondi au dixième ?</strong>`,
          answer: r, tolerance: 0.3, unit: '%',
          pieges: [100 * pe / 33.3, 100 * q / pe],
          hint: 'Calcule d\'abord la puissance chimique apportée par le dihydrogène : débit massique multiplié par le PCI. Compare ensuite la puissance électrique à cette valeur.',
          solution: [
            `Puissance chimique :$$P_{\\text{chim}} = ${fr(q, 2)} \\times 33{,}3 = ${fr(pc, 2)}\\ \\text{kW}$$`,
            `Rendement électrique :$$\\begin{aligned} \\eta_{\\text{él}} &= \\dfrac{P_{\\text{él}}}{P_{\\text{chim}}} \\\\[8pt] \\eta_{\\text{él}} &= \\dfrac{${fr(pe, 1)}}{${fr(pc, 2)}} = ${fr(r, 1)}\\ \\% \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Masse de dihydrogène pour une coupure',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un centre de données', p: [20, 60], h: [4, 12] },
          { t: 'd\'une station de pompage d\'eau potable', p: [8, 25], h: [6, 24] },
          { t: 'd\'un relais radio de montagne', p: [2, 6], h: [24, 72] }
        ]);
        const p = rand(lieu.p[0], lieu.p[1]), h = rand(lieu.h[0], lieu.h[1]), r = rand(42, 54);
        const Ee = p * h, Ec = parseFloat((Ee / r * 100).toFixed(1)), m = parseFloat((Ec / 33.3).toFixed(1));
        return {
          statement: `Une pile à combustible assure le secours électrique ${lieu.t}. Pendant une coupure du réseau, elle doit fournir ${p} kW pendant ${h} heures. Son rendement électrique est de ${r} %.<br/><br/>Le responsable du site doit prévoir le stock de dihydrogène. Le PCI est de 33,3 kWh/kg.<br/><br/><strong>Quelle masse de dihydrogène faut-il stocker, en kg, arrondie au dixième ?</strong>`,
          answer: m, tolerance: Math.max(0.1, 0.008 * m), unit: 'kg',
          pieges: [Ee / 33.3, Ee * r / 100 / 33.3, p / r * 100 / 33.3],
          hint: 'Calcule l\'énergie électrique à fournir. L\'énergie chimique à stocker est plus grande : il faut diviser par le rendement. Termine avec le PCI.',
          solution: [
            `Énergie électrique à fournir :$$E_{\\text{él}} = ${p} \\times ${h} = ${Ee}\\ \\text{kWh}$$`,
            `Énergie chimique nécessaire :$$E_{\\text{chim}} = \\dfrac{${Ee}}{${fr(r / 100, 2)}} = ${fr(Ec, 1)}\\ \\text{kWh}$$`,
            `Masse de dihydrogène :$$m = \\dfrac{${fr(Ec, 1)}}{33{,}3} = ${fr(m, 1)}\\ \\text{kg}$$`
          ]
        };
      }
    },
    {
      titre: 'Une pile pour chauffer un pavillon',
      type: 'libre',
      source: null,
      enonce: 'Un fabricant propose une pile à combustible pour maison individuelle. Elle consomme 0,06 kg/h de dihydrogène. Elle fournit 0,8 kW d\'électricité et 0,95 kW de chaleur pour l\'eau chaude sanitaire. Le PCI du dihydrogène est de 33,3 kWh/kg.<br/><br/><strong>1. Calcule le rendement électrique, puis le rendement global.<br/>2. Explique l\'intérêt de placer cette pile dans la maison plutôt que dans une centrale éloignée.<br/>3. La réaction produit 9 kg d\'eau pour 1 kg de dihydrogène. Quelle masse d\'eau faut-il évacuer en 24 heures ?</strong>',
      correction: [
        '<strong>1.</strong> Puissance chimique :$$0{,}06 \\times 33{,}3 = 2\\ \\text{kW}$$Rendement électrique :$$\\dfrac{0{,}8}{2} = 40\\ \\%$$Rendement global :$$\\dfrac{0{,}8 + 0{,}95}{2} = 87{,}5\\ \\%$$',
        '<strong>2.</strong> Près du besoin, la chaleur de la pile sert à produire l\'eau chaude. Dans une centrale éloignée, elle serait difficile à transporter et souvent perdue. C\'est le principe de la cogénération.',
        '<strong>3.</strong> Masse de dihydrogène consommée en 24 heures :$$0{,}06 \\times 24 = 1{,}44\\ \\text{kg}$$Masse d\'eau produite :$$1{,}44 \\times 9 = 13\\ \\text{kg}$$Il faut donc prévoir une évacuation pour environ 13 litres d\'eau par jour. Une partie sort sous forme de vapeur avec l\'air rejeté.'
      ]
    },
    {
      titre: 'Stocker le surplus solaire : dihydrogène ou batterie ?',
      type: 'libre',
      source: null,
      enonce: 'Un bâtiment dispose de 100 kWh d\'électricité solaire en trop. Deux solutions sont étudiées pour l\'utiliser plus tard.<br/><br/>La première passe par le dihydrogène : électrolyse de rendement 65 %, compression de rendement 90 %, puis pile de rendement 50 %. La seconde utilise une batterie, de rendement 90 % entre la charge et la décharge.<br/><br/><strong>1. Quelle énergie électrique récupère-t-on avec chaque solution ?<br/>2. Où passe l\'énergie perdue dans la première solution ?<br/>3. Dans quel cas le dihydrogène peut-il rester intéressant ?</strong>',
      correction: [
        '<strong>1.</strong> Avec le dihydrogène :$$\\begin{aligned} E &= 100 \\times 0{,}65 \\times 0{,}90 \\times 0{,}50 \\\\[8pt] E &= 29\\ \\text{kWh} \\end{aligned}$$Avec la batterie :$$E = 100 \\times 0{,}90 = 90\\ \\text{kWh}$$',
        '<strong>2.</strong> Elle est dégagée surtout sous forme de chaleur, dans l\'électrolyseur, le compresseur et la pile. Une partie peut être récupérée si un besoin de chaleur existe à proximité.',
        '<strong>3.</strong> La batterie rend trois fois plus d\'électricité : elle convient pour stocker du jour à la nuit.<br/><br/>Le dihydrogène peut convenir pour un stockage de longue durée, de l\'été à l\'hiver, ou pour un site isolé, car on peut augmenter la réserve en ajoutant seulement des bouteilles.'
      ]
    }
  ],

  probleme: {
    context: 'Un relais de télécommunication est secouru par une pile à combustible. En fonctionnement, elle consomme 0,8 kg de dihydrogène par heure, avec un rendement électrique de 48 %. Le PCI du dihydrogène est de 33,3 kWh/kg.<br/><br/>La plus longue coupure prévue dure 6 heures. Le dihydrogène est livré en bouteilles qui contiennent chacune 0,7 kg utilisable. Elles sont stockées à l\'extérieur.',
    tasks: [
      'Calculer la puissance chimique, puis la puissance électrique fournie.',
      'Calculer la puissance dégagée sous forme de chaleur, en supposant que toute l\'énergie restante devient de la chaleur.',
      'Calculer la masse de dihydrogène et l\'énergie électrique fournie pour une coupure de 6 heures.',
      'Déterminer le nombre de bouteilles à prévoir.',
      'Le dihydrogène est inflammable et plus léger que l\'air. Où faut-il placer les ouvertures de ventilation et le détecteur de gaz dans le local de la pile ?'
    ],
    solutions: [
      'Puissance chimique :$$P_{\\text{chim}} = 0{,}8 \\times 33{,}3 = 26{,}64\\ \\text{kW}$$Puissance électrique :$$P_{\\text{él}} = 0{,}48 \\times 26{,}64 = 12{,}8\\ \\text{kW}$$',
      'Puissance dégagée en chaleur :$$P_{\\text{th}} = 26{,}64 - 12{,}8 = 13{,}8\\ \\text{kW}$$Il faut l\'évacuer, sinon la température du local monte vite.',
      'Masse de dihydrogène :$$m = 0{,}8 \\times 6 = 4{,}8\\ \\text{kg}$$Énergie électrique :$$E = 12{,}8 \\times 6 = 77\\ \\text{kWh}$$',
      'Nombre de bouteilles :$$\\dfrac{4{,}8}{0{,}7} = 6{,}9$$On arrondit à l\'entier supérieur : 7 bouteilles.',
      'Le dihydrogène monte et s\'accumule sous le plafond. Le détecteur et la sortie d\'air doivent être placés en partie haute. Une entrée d\'air en partie basse permet le balayage du local.'
    ],
    finalAnswer: 'La pile fournit 12,8 kW, soit 77 kWh pendant les 6 heures. Il faut 4,8 kg de dihydrogène, donc 7 bouteilles, et une ventilation haute capable d\'évacuer une fuite de gaz.'
  }
});
