/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b6-3-cogeneration.js
   Génie climatique : cogénération
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b6-3-cogeneration',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Cogénération',
  subtitle: 'Produire de l\'électricité et de la chaleur avec un seul combustible',
  keywords: ['Cogénération', 'Micro-cogénération', 'Rendement global', 'Récupération de chaleur', 'Économie de combustible'],

  cours: {
    intro: 'Un hôpital a besoin de chaleur toute l\'année pour le chauffage et l\'eau chaude, et d\'électricité jour et nuit. Il peut acheter l\'électricité au réseau et brûler du gaz dans une chaudière.<br/><br/>Il peut aussi installer un moteur à gaz qui produit les deux à la fois. Le technicien doit alors vérifier que cette solution consomme vraiment moins de combustible.',
    principe: 'Un moteur thermique transforme une partie de l\'énergie du combustible en travail. Le reste devient de la chaleur. Dans une centrale électrique seule, l\'essentiel de cette chaleur est rejeté dans l\'air ou dans l\'eau.<br/><br/>En <strong>cogénération</strong>, on produit l\'électricité près d\'un besoin de chaleur, et on récupère cette chaleur. Un moteur à gaz entraîne un <strong>alternateur</strong>. Des échangeurs récupèrent la chaleur de l\'eau de refroidissement, de l\'huile et des fumées, puis la cèdent au réseau de chauffage.<br/><br/>D\'autres machines existent : turbine à gaz ou à vapeur pour les fortes puissances, moteur Stirling ou pile à combustible pour les petites. On parle de <strong>micro-cogénération</strong> pour quelques kilowatts électriques, dans un logement ou un petit bâtiment.<br/><br/><strong>Condition de réussite.</strong> Il faut un besoin de chaleur important et régulier. On choisit donc la puissance de la machine d\'après le besoin de chaleur permanent, et une chaudière couvre les pointes.',
    diagram: {
      title: 'Le bilan d\'un moteur de cogénération',
      svg: `
        <svg viewBox="0 0 360 232" role="img" aria-labelledby="cg-t cg-d">
          <title id="cg-t">Bilan des puissances d'un moteur de cogénération</title>
          <desc id="cg-d">Le moteur reçoit 100 kW de gaz. Il entraîne un alternateur qui fournit 35 kW d'électricité. Un échangeur récupère 50 kW de chaleur utile. Les pertes sont de 15 kW.</desc>
          <path class="trait" d="M100 84H176V132H100Z"/>
          <text class="texte" x="138" y="112" font-size="13" text-anchor="middle">Moteur</text>
          <path class="trait-doux" d="M20 108H98M91 103.500L99 108L91 112.500"/>
          <text class="texte" x="12" y="82" font-size="13">Gaz</text>
          <text class="texte-doux" x="12" y="98" font-size="13">100 kW</text>
          <path class="trait-doux" d="M176 105H206M176 111H206"/>
          <circle class="trait" cx="226" cy="108" r="20"/>
          <text class="texte" x="226" y="107" font-size="13" text-anchor="middle">G</text>
          <text class="texte" x="226" y="121" font-size="13" text-anchor="middle">~</text>
          <path class="trait" d="M246 108H342M335 103.500L343 108L335 112.500"/>
          <text class="texte" x="262" y="82" font-size="13">Électricité</text>
          <text class="accent" x="262" y="98" font-size="13">35 kW</text>
          <text class="texte-doux" x="226" y="146" font-size="13" text-anchor="middle">Alternateur</text>
          <path class="trait-doux" d="M138 84V36M133.500 43L138 35L142.500 43"/>
          <text class="texte" x="150" y="38" font-size="13">Pertes</text>
          <text class="texte-doux" x="150" y="54" font-size="13">15 kW</text>
          <path class="chaud" d="M138 132V166M133.500 159L138 167L142.500 159"/>
          <path class="trait" d="M112 168H164V204H112ZM112 204L164 168"/>
          <path class="chaud" d="M164 186H342M335 181.500L343 186L335 190.500"/>
          <text class="texte" x="104" y="190" font-size="13" text-anchor="end">Échangeur</text>
          <text class="texte" x="198" y="178" font-size="13">Chaleur utile</text>
          <text class="accent" x="292" y="178" font-size="13">50 kW</text>
          <text class="texte-doux" x="198" y="206" font-size="13">Chauffage, eau chaude</text>
        </svg>`,
      caption: 'Pour 100 kW de gaz, ce moteur fournit 35 kW d\'électricité et 50 kW de chaleur utile : 85 % du combustible est valorisé.'
    },
    definitions: [
      { term: 'Rendement électrique $\\eta_{\\text{él}}$', def: 'Part de l\'énergie du combustible transformée en électricité. Pour un moteur à gaz : environ 30 à 40 %, davantage pour les plus gros moteurs.' },
      { term: 'Rendement thermique $\\eta_{\\text{th}}$', def: 'Part de l\'énergie du combustible récupérée sous forme de chaleur <strong>utile</strong>. Souvent 45 à 55 % pour un moteur à gaz.' },
      { term: 'Rendement global $\\eta_{\\text{g}}$', def: 'Somme des deux rendements précédents. Il atteint 80 à 90 % quand toute la chaleur est utilisée. Une centrale électrique seule se situe entre 35 % et 60 %, selon sa technologie.' },
      { term: 'Production séparée', def: 'Solution de comparaison : l\'électricité vient d\'une centrale et la chaleur d\'une chaudière. Elle sert à calculer le combustible économisé.' },
      { term: 'Cogénération à haut rendement', def: 'Qualification réglementaire donnée aux installations qui économisent assez d\'énergie primaire par rapport à la production séparée. Les seuils et la méthode sont fixés par les textes en vigueur.' }
    ],
    formulas: [
      { tex: '\\eta_{\\text{él}} = \\dfrac{P_{\\text{él}}}{P_{\\text{comb}}} \\qquad \\eta_{\\text{th}} = \\dfrac{P_{\\text{th}}}{P_{\\text{comb}}}', legende: '$P_{\\text{él}}$ : puissance électrique produite (kW)<br/>$P_{\\text{th}}$ : puissance thermique utile (kW)<br/>$P_{\\text{comb}}$ : puissance du combustible, calculée avec le PCI (kW)' },
      { tex: '\\eta_{\\text{g}} = \\dfrac{P_{\\text{él}} + P_{\\text{th}}}{P_{\\text{comb}}} = \\eta_{\\text{él}} + \\eta_{\\text{th}}', legende: '$\\eta_{\\text{g}}$ : rendement global (sans unité, ou en %)' },
      { tex: 'P_{\\text{sép}} = \\dfrac{P_{\\text{él}}}{\\eta_{\\text{centrale}}} + \\dfrac{P_{\\text{th}}}{\\eta_{\\text{chaudière}}}', legende: '$P_{\\text{sép}}$ : puissance de combustible nécessaire en production séparée (kW)<br/>$\\eta_{\\text{centrale}}$, $\\eta_{\\text{chaudière}}$ : rendements des deux installations de comparaison' }
    ],
    method: {
      title: 'Juger l\'intérêt d\'une cogénération',
      steps: [
        'Relever la puissance du combustible, la puissance électrique et la chaleur réellement utilisée.',
        'Calculer les rendements électrique, thermique et global.',
        'Calculer le combustible qu\'il faudrait pour produire la même électricité dans une centrale.',
        'Calculer le combustible qu\'il faudrait pour produire la même chaleur dans une chaudière.',
        'Comparer la somme des deux avec le combustible de la cogénération, puis vérifier que le besoin de chaleur dure toute l\'année.'
      ]
    },
    example: {
      statement: 'Un moteur de cogénération consomme 100 kW de gaz. Il fournit 35 kW d\'électricité et 50 kW de chaleur utile.<br/><br/>Calculer ses rendements. Comparer sa consommation avec une production séparée : centrale de rendement 50 % et chaudière de rendement 90 %.',
      steps: [
        'Rendements électrique et thermique :$$\\begin{aligned} \\eta_{\\text{él}} &= \\dfrac{35}{100} = 35\\ \\% \\\\[8pt] \\eta_{\\text{th}} &= \\dfrac{50}{100} = 50\\ \\% \\end{aligned}$$',
        'Rendement global :$$\\eta_{\\text{g}} = 35 + 50 = 85\\ \\%$$',
        'Combustible en production séparée :$$\\begin{aligned} P_{\\text{sép}} &= \\dfrac{35}{0{,}50} + \\dfrac{50}{0{,}90} \\\\[8pt] P_{\\text{sép}} &= 70 + 55{,}6 = 125{,}6\\ \\text{kW} \\end{aligned}$$',
        'Économie de combustible :$$\\dfrac{125{,}6 - 100}{125{,}6} = 20\\ \\%$$'
      ],
      answer: 'Le rendement global est de 85 %. La cogénération consomme environ 20 % de combustible en moins que la production séparée.'
    },
    piege: '<strong>Compter toute la chaleur récupérable comme de la chaleur utile.</strong> En été, si le bâtiment n\'en a pas besoin, la chaleur du moteur est rejetée dehors par un aéroréfrigérant. Elle ne doit pas entrer dans le rendement global.<br/><br/>Il faut aussi se souvenir que l\'électricité et la chaleur n\'ont pas la même valeur : l\'électricité sert à tous les usages, alors que la chaleur n\'est utile qu\'à la bonne température et au bon moment.',
    recap: [
      'La cogénération produit de l\'électricité et récupère la chaleur du moteur : eau de refroidissement, huile et fumées.',
      'Le rendement global est la somme du rendement électrique et du rendement thermique.',
      'Seule la chaleur réellement utilisée compte.',
      'L\'économie se juge en comparant avec une centrale électrique et une chaudière séparées.',
      'La machine est choisie d\'après le besoin de chaleur permanent ; une chaudière couvre les pointes.'
    ]
  },

  quiz: [
    {
      q: 'D\'où vient la chaleur récupérée sur un moteur de cogénération ?',
      options: [
        'Du refroidissement du moteur, de l\'huile et des fumées',
        'D\'une seconde combustion de gaz dans un autre brûleur',
        'Du passage du courant électrique dans une résistance',
        'De l\'air extérieur, grâce à un cycle frigorifique'
      ],
      answer: 0,
      correction: 'Cette chaleur existe de toute façon dès que le moteur tourne. La cogénération évite de la perdre. Prendre la chaleur de l\'air extérieur est le rôle d\'une pompe à chaleur.'
    },
    {
      q: 'Un moteur consomme 150 kW de gaz. Il fournit 50 kW d\'électricité et 75 kW de chaleur utile. Quel est son rendement global ?',
      options: ['33,3 %', '50,0 %', '66,7 %', '83,3 %'],
      answer: 3,
      correction: '$$\\eta_{\\text{g}} = \\dfrac{50 + 75}{150} = 83{,}3\\ \\%$$Les valeurs 33,3 % et 50 % sont les rendements électrique et thermique pris seuls.'
    },
    {
      q: 'Quel bâtiment est le mieux adapté à une cogénération ?',
      options: [
        'Une salle des fêtes chauffée le samedi',
        'Une école fermée pendant l\'été',
        'Un hôpital occupé jour et nuit',
        'Un entrepôt sec et non chauffé'
      ],
      answer: 2,
      correction: 'L\'hôpital a un besoin de chaleur régulier toute l\'année, avec beaucoup d\'eau chaude. La machine tourne donc longtemps et amortit son coût. Une école a des besoins en hiver, mais presque plus pendant les vacances.'
    },
    {
      q: 'En été, la moitié de la chaleur du moteur est évacuée par un aéroréfrigérant. Quel est l\'effet sur le rendement global ?',
      options: [
        'Il augmente, car le moteur est mieux refroidi',
        'Il diminue, car cette chaleur n\'est plus utile',
        'Il ne change pas, car le gaz brûlé est le même',
        'Il devient égal au rendement thermique du moteur'
      ],
      answer: 1,
      correction: 'Le gaz consommé reste le même, mais l\'énergie utile baisse : le rendement global diminue. C\'est pourquoi on évite de choisir une machine trop puissante pour le besoin d\'été.'
    },
    {
      q: 'Sur quel besoin règle-t-on en général la puissance d\'une cogénération pour un bâtiment ?',
      options: [
        'Sur le besoin de chaleur le plus fort de l\'hiver',
        'Sur la puissance souscrite du contrat électrique',
        'Sur le besoin de chaleur présent presque toute l\'année',
        'Sur la somme de tous les besoins de chaleur et de froid'
      ],
      answer: 2,
      correction: 'Une machine calée sur le besoin permanent fonctionne longtemps à pleine charge. Calée sur la pointe d\'hiver, elle serait arrêtée ou en charge partielle la plupart du temps. La chaudière couvre cette pointe.'
    },
    {
      q: 'Pour produire 40 kW d\'électricité dans une centrale de rendement 50 %, quelle puissance de combustible faut-il ?',
      options: ['80 kW', '20 kW', '60 kW', '90 kW'],
      answer: 0,
      correction: 'Le combustible est l\'énergie d\'entrée. On divise donc par le rendement :$$\\dfrac{40}{0{,}50} = 80\\ \\text{kW}$$Multiplier par le rendement donnerait 20 kW : on fournirait moins d\'énergie qu\'on n\'en récupère, ce qui est impossible.'
    },
    {
      q: 'Que désigne la micro-cogénération ?',
      options: [
        'Une cogénération arrêtée la nuit pour limiter le bruit',
        'Une cogénération de quelques kilowatts électriques',
        'Une cogénération qui fournit seulement de la chaleur',
        'Une cogénération placée loin du bâtiment à chauffer'
      ],
      answer: 1,
      correction: 'Le principe est le même, à petite échelle : un logement ou un petit bâtiment. La machine doit au contraire être proche du besoin de chaleur, car la chaleur se transporte mal sur de longues distances.'
    },
    {
      q: 'Deux installations consomment 100 kW de gaz. La première fournit 90 kW de chaleur. La seconde fournit 35 kW d\'électricité et 50 kW de chaleur. Laquelle est la plus intéressante ?',
      options: [
        'La première, car son rendement est le plus grand',
        'La première, car la chaleur se transporte mieux',
        'Elles se valent, car elles brûlent le même gaz',
        'Le rendement seul ne suffit pas pour en décider'
      ],
      answer: 3,
      correction: 'La première a un rendement de 90 %, la seconde de 85 %. Mais produire 35 kW d\'électricité ailleurs demande beaucoup plus de 35 kW de combustible. Il faut comparer à services rendus égaux, selon les besoins et les prix de l\'énergie.'
    }
  ],

  exercices: [
    {
      titre: 'Rendement global d\'une installation',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'la cogénération d\'un réseau de chaleur de quartier', p: [600, 1500], e: [38, 42], h: [43, 47] },
          { t: 'la cogénération au biogaz d\'une exploitation agricole', p: [300, 700], e: [36, 40], h: [40, 46] },
          { t: 'le petit groupe de cogénération d\'une résidence pour personnes âgées', p: [60, 160], e: [28, 34], h: [50, 57] }
        ]);
        const p = 10 * rand(lieu.p[0] / 10, lieu.p[1] / 10);
        const pe = Math.round(p * rand(lieu.e[0], lieu.e[1]) / 100), pt = Math.round(p * rand(lieu.h[0], lieu.h[1]) / 100);
        const g = parseFloat((100 * (pe + pt) / p).toFixed(1));
        return {
          statement: `Un exploitant contrôle ${lieu.t}. Le compteur de combustible correspond à une puissance de ${nb(p)} kW, calculée avec le PCI. L'alternateur fournit ${nb(pe)} kW et le compteur d'énergie thermique indique ${nb(pt)} kW envoyés vers le chauffage.<br/><br/>Le contrat d'entretien demande de suivre la part du combustible réellement valorisée.<br/><br/><strong>Quel est le rendement global de l'installation, en %, arrondi au dixième ?</strong>`,
          answer: g, tolerance: 0.3, unit: '%',
          pieges: [100 * pe / p, 100 * pt / p],
          hint: 'Additionne tout ce qui est utile, électricité et chaleur, puis compare cette somme au combustible consommé.',
          solution: [
            `Puissance utile totale :$$${pe} + ${pt} = ${pe + pt}\\ \\text{kW}$$`,
            `Rendement global :$$\\begin{aligned} \\eta_{\\text{g}} &= \\dfrac{P_{\\text{él}} + P_{\\text{th}}}{P_{\\text{comb}}} \\\\[8pt] \\eta_{\\text{g}} &= \\dfrac{${pe + pt}}{${p}} = ${fr(g, 1)}\\ \\% \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Combustible nécessaire en production séparée',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'Une laiterie', p: [200, 500] },
          { t: 'Un centre aquatique', p: [100, 240] },
          { t: 'Une clinique', p: [80, 200] }
        ]);
        const pe = 5 * rand(lieu.p[0] / 5, lieu.p[1] / 5), pt = 5 * Math.round(pe * randFloat(1.2, 1.5, 2) / 5);
        const rc = pick([45, 50, 55]), rh = pick([88, 90, 92]);
        const a = parseFloat((pe / rc * 100).toFixed(1)), b = parseFloat((pt / rh * 100).toFixed(1));
        const tot = Math.round(a + b);
        return {
          statement: `${lieu.t} hésite à remplacer sa chaudière par une cogénération qui fournirait ${nb(pe)} kW d'électricité et ${nb(pt)} kW de chaleur utile. Aujourd'hui, l'électricité vient du réseau et la chaleur d'une chaudière.<br/><br/>Pour comparer, le bureau d'études suppose que l'électricité du réseau est produite par une centrale à gaz de rendement ${rc} %. La chaudière a un rendement de ${rh} %.<br/><br/><strong>Quelle puissance totale de combustible faut-il aujourd'hui pour fournir les mêmes services, en kW, arrondie à l'unité ?</strong>`,
          answer: tot, tolerance: Math.max(1, 0.005 * tot), unit: 'kW',
          pieges: [pe * rc / 100 + pt * rh / 100, pe + pt, (pe + pt) / ((rc + rh) / 200)],
          hint: 'Traite l\'électricité et la chaleur séparément. Pour remonter de l\'énergie utile au combustible, il faut diviser par le rendement.',
          solution: [
            `Combustible pour l'électricité :$$\\dfrac{${pe}}{${fr(rc / 100, 2)}} = ${fr(a, 1)}\\ \\text{kW}$$`,
            `Combustible pour la chaleur :$$\\dfrac{${pt}}{${fr(rh / 100, 2)}} = ${fr(b, 1)}\\ \\text{kW}$$`,
            `Total :$$${fr(a, 1)} + ${fr(b, 1)} \\approx ${tot}\\ \\text{kW}$$`
          ]
        };
      }
    },
    {
      titre: 'Un moteur qui tourne aussi en été',
      type: 'libre',
      source: null,
      enonce: 'Dans un lycée avec internat, un moteur de cogénération consomme 200 kW de gaz. Il produit 70 kW d\'électricité et 100 kW de chaleur. En hiver, toute la chaleur est utilisée. En juillet, l\'eau chaude ne demande que 40 kW : le reste est rejeté par un aéroréfrigérant.<br/><br/>L\'électricité du réseau peut être produite par une centrale à gaz récente, de rendement 55 %. La chaudière du lycée a un rendement de 90 %.<br/><br/><strong>1. Quel est le rendement global en hiver, puis en juillet ?<br/>2. En juillet, combien de combustible faudrait-il en production séparée ?<br/>3. Que conseilles-tu à l\'exploitant pour l\'été ?</strong>',
      correction: [
        '<strong>1.</strong> En hiver :$$\\eta_{\\text{g}} = \\dfrac{70 + 100}{200} = 85\\ \\%$$En juillet, seuls 40 kW de chaleur sont utiles :$$\\eta_{\\text{g}} = \\dfrac{70 + 40}{200} = 55\\ \\%$$',
        '<strong>2.</strong> Combustible en production séparée, en juillet :$$\\begin{aligned} P_{\\text{sép}} &= \\dfrac{70}{0{,}55} + \\dfrac{40}{0{,}90} \\\\[8pt] P_{\\text{sép}} &= 127{,}3 + 44{,}4 = 171{,}7\\ \\text{kW} \\end{aligned}$$',
        '<strong>3.</strong> En juillet, la cogénération consomme 200 kW, contre 172 kW en production séparée : elle n\'économise plus de combustible.<br/><br/>L\'exploitant peut réduire la charge du moteur, le faire fonctionner par périodes en stockant la chaleur dans un ballon, ou l\'arrêter en été.'
      ]
    },
    {
      titre: 'Où récupérer la chaleur ?',
      type: 'libre',
      source: null,
      enonce: 'Sur un moteur à gaz, les fumées sortent à 450 °C et l\'eau de refroidissement circule à 90 °C. L\'eau de retour du chauffage arrive à 60 °C. Elle doit repartir à 85 °C.<br/><br/>Un apprenti propose de faire passer l\'eau du chauffage d\'abord dans l\'échangeur des fumées, puis dans celui de l\'eau de refroidissement.<br/><br/><strong>1. Dans quel ordre faut-il placer les deux échangeurs ? Justifie.<br/>2. Que se passe-t-il si le retour du chauffage devient trop chaud ?<br/>3. Quel appareil faut-il prévoir pour protéger le moteur dans ce cas ?</strong>',
      correction: [
        '<strong>1.</strong> L\'eau de chauffage passe d\'abord dans l\'échangeur de l\'eau de refroidissement, à 90 °C, puis dans celui des fumées, à 450 °C.<br/><br/>Un échange n\'est possible que si la source est plus chaude que l\'eau à chauffer. On utilise donc la source la moins chaude quand l\'eau est la plus froide. Dans l\'ordre inverse, l\'eau pourrait arriver trop chaude devant le circuit de refroidissement.',
        '<strong>2.</strong> Si le retour est trop chaud, l\'écart de température avec l\'eau de refroidissement devient trop faible. Le moteur n\'est plus assez refroidi et se met en sécurité.',
        '<strong>3.</strong> Il faut un aéroréfrigérant de secours, qui évacue la chaleur dehors. Le moteur est protégé, mais cette chaleur est perdue.'
      ]
    }
  ],

  probleme: {
    context: 'Un hôpital étudie une cogénération au gaz de 250 kW de combustible, calculés avec le PCI. Le constructeur annonce un rendement électrique de 34 % et un rendement thermique de 48 %.<br/><br/>Aujourd\'hui, l\'électricité vient du réseau et la chaleur d\'une chaudière de rendement 90 %. Pour la comparaison, on suppose que l\'électricité est produite par une centrale de rendement 50 %. L\'hôpital a besoin d\'au moins 130 kW de chaleur pendant 7 000 heures par an.',
    tasks: [
      'Calculer la puissance électrique, la puissance thermique et le rendement global de la cogénération.',
      'Calculer la puissance de combustible nécessaire en production séparée pour les mêmes services.',
      'Calculer l\'économie de combustible, en kW puis en %.',
      'La chaleur produite sera-t-elle toujours utilisée pendant ces 7 000 heures ? En déduire l\'énergie économisée en une année, en MWh.'
    ],
    solutions: [
      'Puissance électrique :$$P_{\\text{él}} = 250 \\times 0{,}34 = 85\\ \\text{kW}$$Puissance thermique :$$P_{\\text{th}} = 250 \\times 0{,}48 = 120\\ \\text{kW}$$Rendement global :$$\\eta_{\\text{g}} = \\dfrac{85 + 120}{250} = 82\\ \\%$$',
      'Combustible en production séparée :$$\\begin{aligned} P_{\\text{sép}} &= \\dfrac{85}{0{,}50} + \\dfrac{120}{0{,}90} \\\\[8pt] P_{\\text{sép}} &= 170 + 133{,}3 = 303{,}3\\ \\text{kW} \\end{aligned}$$',
      'Économie de puissance :$$303{,}3 - 250 = 53{,}3\\ \\text{kW}$$Économie relative :$$\\dfrac{53{,}3}{303{,}3} = 17{,}6\\ \\%$$',
      'Le besoin est d\'au moins 130 kW et la machine en fournit 120 kW : toute la chaleur est utilisée.<br/><br/>Énergie économisée en une année :$$\\begin{aligned} E &= 53{,}3 \\times 7\\,000 \\\\[8pt] E &= 373\\,100\\ \\text{kWh} \\\\[8pt] E &\\approx 373\\ \\text{MWh} \\end{aligned}$$'
    ],
    finalAnswer: 'La cogénération a un rendement global de 82 % et économise environ 18 % de combustible, soit 373 MWh par an. Ce résultat suppose que la chaleur est toujours utilisée. Il faut encore comparer le coût de l\'installation et de l\'entretien avec cette économie.'
  }
});
