/* =========================================================
   Spark Learning – data/bts-prep/bts-prep-proportionnalite.js
   Remise à niveau : proportionnalité, pourcentages, rendement
   ========================================================= */

window.MODULES.push({
  id: 'bts-prep-proportionnalite',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Proportionnalité et pourcentages',
  subtitle: 'Règle de trois, échelles, rendements et variations',
  keywords: ['Proportionnalité', 'Règle de trois', 'Pourcentage', 'Rendement', 'Échelle de plan', 'Pente', 'COP'],

  cours: {
    intro: 'Sur un chantier, 8 m de tube pèsent 1,6 kg et il en faut 30 m. Au bureau, un plan est à l\'échelle 1/50. Sur une facture, la consommation de gaz a baissé de 15 %.<br/><br/>Ces trois situations se règlent avec le même outil : la proportionnalité.',
    principe: 'Deux grandeurs sont <strong>proportionnelles</strong> quand on passe toujours de l\'une à l\'autre en multipliant par le même nombre. Si la longueur de tube double, sa masse double.<br/><br/>Elles sont <strong>inversement proportionnelles</strong> quand leur produit reste le même. Si le débit d\'une pompe double, le temps de remplissage d\'une cuve est divisé par deux.<br/><br/>Un <strong>pourcentage</strong> est une proportion sur 100 : 15 % signifie 15 pour 100, soit 0,15. Il se rapporte toujours à une valeur de référence, qu\'il faut connaître.<br/><br/>Un <strong>rendement</strong> est la part de la puissance absorbée qui devient utile. Le schéma montre un moteur : ce qui entre se partage entre l\'utile et les pertes.',
    diagram: {
      title: 'Le partage de la puissance dans un moteur',
      svg: `
        <svg viewBox="0 0 360 210" role="img" aria-labelledby="ppr-t ppr-d">
          <title id="ppr-t">Puissance absorbée, puissance utile et pertes d'un moteur</title>
          <desc id="ppr-d">Une bande large de 4,5 kW entre à gauche. Elle se partage en une bande horizontale de 3,6 kW utiles qui sort à droite, et une bande étroite de 0,9 kW de pertes qui descend.</desc>
          <path class="trait" d="M14 40H336M14 107.500H172V180M336 94H185.500V180"/>
          <path class="trait" d="M336 32L354 67L336 102"/>
          <path class="chaud" d="M165 178L178.800 192L192.500 178"/>
          <path class="pointille" d="M150 30V118"/>
          <text class="texte" x="82" y="68" font-size="13" text-anchor="middle">4,5 kW</text>
          <text class="texte" x="82" y="86" font-size="13" text-anchor="middle">absorbés</text>
          <text class="texte" x="250" y="62" font-size="13" text-anchor="middle">3,6 kW utiles</text>
          <text class="accent" x="250" y="80" font-size="13" text-anchor="middle">80 %</text>
          <text class="texte" x="202" y="146" font-size="13">0,9 kW de pertes</text>
          <text class="accent" x="202" y="164" font-size="13">20 %</text>
          <text class="texte-doux" x="150" y="22" font-size="13" text-anchor="middle">Moteur</text>
        </svg>`,
      caption: 'La largeur de chaque bande est proportionnelle à la puissance : 4,5 kW entrent, 3,6 kW sont utiles et 0,9 kW part en chaleur.'
    },
    definitions: [
      { term: 'Coefficient de proportionnalité $k$', def: 'Nombre par lequel on multiplie toujours la première grandeur pour obtenir la seconde. Pour un tube de 0,2 kg par mètre, $k = 0{,}2$ kg/m.' },
      { term: 'Règle de trois', def: 'Calcul d\'une quatrième valeur à partir de trois valeurs connues. On revient à une unité, puis on multiplie par la quantité voulue.' },
      { term: 'Proportionnalité inverse', def: 'Relation où le produit des deux grandeurs reste constant. Quand l\'une est multipliée par 3, l\'autre est divisée par 3.' },
      { term: 'Pourcentage', def: 'Proportion rapportée à 100. 20 % s\'écrit aussi $\\dfrac{20}{100}$ ou 0,20.' },
      { term: 'Coefficient multiplicateur', def: 'Nombre qui applique directement une variation : 1,20 pour une hausse de 20 %, 0,80 pour une baisse de 20 %.' },
      { term: 'Rendement $\\eta$', def: 'Rapport entre la puissance utile et la puissance absorbée. Les pertes empêchent l\'appareil de rendre plus d\'énergie qu\'il n\'en reçoit : le rendement d\'un moteur ou d\'une pompe est inférieur à 1.' },
      { term: 'COP', def: 'Rapport entre la chaleur fournie par une pompe à chaleur et l\'électricité qu\'elle absorbe. Il dépasse 1 sans rien créer : la machine prélève le reste de la chaleur dehors, et ce prélèvement n\'est pas compté au dénominateur.' }
    ],
    formulas: [
      { tex: 'y_2 = y_1 \\times \\dfrac{x_2}{x_1}', legende: 'Grandeurs proportionnelles<br/>$x_1$ et $y_1$ : couple connu<br/>$x_2$ et $y_2$ : couple cherché' },
      { tex: 'y_2 = y_1 \\times \\dfrac{x_1}{x_2}', legende: 'Grandeurs inversement proportionnelles : $x_1 \\times y_1 = x_2 \\times y_2$' },
      { tex: '\\eta = \\dfrac{P_{\\text{utile}}}{P_{\\text{absorbée}}}', legende: '$\\eta$ : rendement, sans unité<br/>$P_{\\text{utile}}$ et $P_{\\text{absorbée}}$ : puissances dans la même unité<br/>Pour deux appareils à la suite, $\\eta = \\eta_1 \\times \\eta_2$.' },
      { tex: 't = \\dfrac{V_1 - V_0}{V_0} \\times 100', legende: '$t$ : variation en %, négative pour une baisse<br/>$V_0$ : valeur de départ, qui sert de référence<br/>$V_1$ : valeur d\'arrivée' },
      { tex: 'V_1 = V_0 \\times \\left(1 + \\dfrac{t}{100}\\right)', legende: 'Application d\'une variation de $t$ %<br/>Pour une baisse, $t$ est négatif : une baisse de 15 % donne $V_1 = V_0 \\times 0{,}85$.' }
    ],
    method: {
      title: 'Résoudre un problème de proportionnalité',
      steps: [
        'Nommer les deux grandeurs et noter le couple de valeurs connu.',
        'Se demander : si la première double, la seconde double-t-elle, ou est-elle divisée par deux ?',
        'Si elle double, multiplier la valeur connue par $\\dfrac{x_2}{x_1}$. Si elle est divisée par deux, multiplier par $\\dfrac{x_1}{x_2}$.',
        'Vérifier que les unités sont les mêmes en haut et en bas de la fraction.',
        'Contrôler le bon sens du résultat : plus long pèse plus lourd, plus de débit remplit plus vite.'
      ]
    },
    example: {
      statement: 'Le moteur d\'un ventilateur absorbe 4,5 kW et fournit 3,6 kW à l\'arbre.<br/><br/>Calculer son rendement, puis la puissance perdue en kW et en pourcentage.',
      steps: [
        'Rendement du moteur :$$\\eta = \\dfrac{P_{\\text{utile}}}{P_{\\text{absorbée}}} = \\dfrac{3{,}6}{4{,}5} = 0{,}80$$Le rendement est donc de 80 %.',
        'Puissance perdue :$$4{,}5 - 3{,}6 = 0{,}9\\ \\text{kW}$$',
        'Part des pertes, rapportée à la puissance absorbée :$$\\dfrac{0{,}9}{4{,}5} \\times 100 = 20\\ \\%$$'
      ],
      answer: 'Le rendement est de 80 %. Les pertes valent 0,9 kW, soit 20 % de la puissance absorbée. Les deux parts font bien 100 %.'
    },
    piege: '<strong>Croire que deux pourcentages contraires s\'annulent.</strong> Une baisse de 20 % suivie d\'une hausse de 20 % ne ramène pas au départ :$$0{,}80 \\times 1{,}20 = 0{,}96$$On a perdu 4 %. La hausse porte sur une valeur déjà diminuée : la référence a changé.<br/><br/>Avant tout calcul de pourcentage, demande-toi : de quelle valeur ?',
    recap: [
      'Grandeurs proportionnelles : le rapport est constant. Grandeurs inversement proportionnelles : le produit est constant.',
      'Un pourcentage n\'a de sens qu\'avec sa valeur de référence.',
      'Une variation s\'applique avec un coefficient multiplicateur ; deux variations successives se multiplient.',
      'Le rendement compare l\'utile à l\'absorbé. Des rendements à la suite se multiplient.',
      'Le COP n\'est pas un rendement : il peut dépasser 1, car la chaleur prise dehors n\'est pas comptée.'
    ]
  },

  quiz: [
    {
      q: '8 m de tube pèsent 1,6 kg. Combien pèsent 30 m du même tube ?',
      options: ['3,75 kg', '6 kg', '23,6 kg', '0,43 kg'],
      answer: 1,
      correction: 'Un mètre pèse $\\dfrac{1{,}6}{8} = 0{,}2$ kg, donc 30 m pèsent $30 \\times 0{,}2 = 6$ kg. La valeur 23,6 vient des 22 m ajoutés aux kilogrammes, et 0,43 du rapport inversé.'
    },
    {
      q: 'Une pompe de 25 m³/h remplit un bassin en 8 h. Combien de temps faut-il avec une pompe de 40 m³/h ?',
      options: ['12,8 h', '23 h', '5 h', '3,2 h'],
      answer: 2,
      correction: 'Le volume ne change pas : $25 \\times 8 = 200$ m³, puis $\\dfrac{200}{40} = 5$ h. La valeur 12,8 h vient d\'une règle de trois directe. Elle est impossible, car une pompe plus forte va plus vite.'
    },
    {
      q: 'Sur un plan à l\'échelle 1/50, une gaine mesure 6,4 cm. Quelle est sa longueur réelle ?',
      options: ['32 m', '12,8 m', '0,128 m', '3,2 m'],
      answer: 3,
      correction: 'La réalité est 50 fois plus grande : $6{,}4 \\times 50 = 320$ cm, soit 3,2 m. La valeur 32 m vient d\'une conversion des centimètres avec un facteur 10 au lieu de 100.'
    },
    {
      q: 'Un moteur absorbe 3 kW avec un rendement de 0,88. Quelle puissance fournit-il à l\'arbre ?',
      options: ['2,64 kW', '3,41 kW', '0,36 kW', '2,12 kW'],
      answer: 0,
      correction: '$3 \\times 0{,}88 = 2{,}64$ kW. La valeur 3,41 kW vient d\'une division : elle dépasserait la puissance absorbée. La valeur 0,36 kW correspond aux pertes.'
    },
    {
      q: 'Un onduleur photovoltaïque de rendement 0,96 délivre 4,8 kW. Quelle puissance reçoit-il des panneaux ?',
      options: ['4,61 kW', '4,99 kW', '5,00 kW', '0,19 kW'],
      answer: 2,
      correction: 'On connaît la sortie et on cherche l\'entrée :$$\\dfrac{4{,}8}{0{,}96} = 5\\ \\text{kW}$$La valeur 4,99 kW ajoute 4 % à la sortie, alors que les pertes se calculent sur l\'entrée. La valeur 4,61 kW multiplie par le rendement au lieu de diviser.'
    },
    {
      q: 'Un moteur de rendement 0,90 entraîne une pompe de rendement 0,75. Quel est le rendement de l\'ensemble ?',
      options: ['0,825', '0,675', '0,150', '1,65'],
      answer: 1,
      correction: 'La pompe ne reçoit que 90 % de la puissance et en utilise 75 % : $0{,}90 \\times 0{,}75 = 0{,}675$. La valeur 0,825 est la moyenne des deux rendements, qui n\'a pas de sens ici.'
    },
    {
      q: 'Un ventilateur souffle 800 m³/h, mais la gaine perd 5 % du débit par des fuites. Quel débit arrive dans le local ?',
      options: ['795 m³/h', '840 m³/h', '40 m³/h', '760 m³/h'],
      answer: 3,
      correction: 'Il reste 95 % du débit : $800 \\times 0{,}95 = 760$ m³/h. La valeur 795 retire 5 m³/h au lieu de 5 %, et 40 m³/h est le débit perdu.'
    },
    {
      q: 'La puissance d\'un radiateur passe de 1 200 W à 1 380 W. Quelle est sa variation ?',
      options: ['+15 %', '+13 %', '+18 %', '+115 %'],
      answer: 0,
      correction: 'La hausse de 180 W se rapporte à la valeur de départ :$$\\dfrac{180}{1200} \\times 100 = 15\\ \\%$$La valeur 13 % vient d\'une division par la valeur d\'arrivée. Le rapport 1,15 correspond à +15 %, pas à +115 %.'
    },
    {
      q: 'Le prix d\'un appareil baisse de 10 %, puis augmente de 10 %. Que devient-il par rapport au prix de départ ?',
      options: ['Il est identique', 'Il est plus haut de 1 %', 'Il est plus bas de 1 %', 'Il est plus bas de 10 %'],
      answer: 2,
      correction: 'Les deux coefficients se multiplient : $0{,}90 \\times 1{,}10 = 0{,}99$. Il reste 99 % du prix. La hausse porte sur un prix déjà réduit, elle ne compense donc pas la baisse.'
    },
    {
      q: 'On mélange 1 volume de glycol pour 4 volumes d\'eau. Quelle est la part de glycol dans le mélange ?',
      options: ['25 %', '20 %', '40 %', '80 %'],
      answer: 1,
      correction: 'Le mélange compte 5 volumes au total, dont 1 de glycol :$$\\dfrac{1}{5} = 20\\ \\%$$La valeur 25 % rapporte le glycol à l\'eau seule, et non au mélange.'
    },
    {
      q: 'Une pompe à chaleur a un COP de 3,5. Elle absorbe 1 kW d\'électricité. Quelle puissance de chauffage fournit-elle ?',
      options: ['0,29 kW', '2,5 kW', '4,5 kW', '3,5 kW'],
      answer: 3,
      correction: 'Le COP multiplie la puissance électrique : $3{,}5 \\times 1 = 3{,}5$ kW. La valeur 2,5 kW est la part prise à l\'air ou au sol : elle s\'ajoute au kilowatt électrique pour donner 3,5 kW.'
    },
    {
      q: 'Une rampe doit franchir 0,60 m de hauteur. Le cahier des charges limite sa pente à 5 %. Quelle longueur horizontale faut-il au minimum ?',
      options: ['12 m', '3 m', '0,03 m', '1,2 m'],
      answer: 0,
      correction: 'Une pente de 5 % signifie 5 m de hauteur pour 100 m à l\'horizontale :$$\\dfrac{0{,}60}{0{,}05} = 12\\ \\text{m}$$La valeur 0,03 m vient d\'une multiplication au lieu d\'une division.'
    },
    {
      q: 'Une chaudière consomme 15 kW de gaz et fournit 13 kW à l\'eau. Quel est son rendement ?',
      options: ['115 %', '13 %', '87 %', '98 %'],
      answer: 2,
      correction: '$\\dfrac{13}{15} \\approx 0{,}87$, soit 87 %. La valeur 115 % vient du rapport inversé. La valeur 13 % est la part des pertes : $\\dfrac{2}{15}$.'
    }
  ],

  exercices: [
    {
      titre: 'Masse de matériel à livrer',
      source: null,
      generate() {
        const cas = pick([
          { t: 'du tube de cuivre pour une rénovation de salle de bains', x1: [5, 10], k: [0.3, 0.8], x2: [22, 48], o: 'prévoir le nombre de personnes à la livraison' },
          { t: 'du tube d\'acier pour une chaufferie', x1: [6, 12], k: [3, 7], x2: [30, 75], o: 'choisir l\'appareil de levage' },
          { t: 'de la gaine en tôle pour une cuisine de restaurant', x1: [3, 6], k: [4, 9], x2: [14, 28], o: 'vérifier la charge du camion' }
        ]);
        let x1, x2, y1;
        do { x1 = pick(cas.x1); x2 = rand(cas.x2[0], cas.x2[1]); y1 = parseFloat((x1 * randFloat(cas.k[0], cas.k[1], 2)).toFixed(1)); } while (x2 % x1 === 0);
        const y2 = parseFloat((y1 * x2 / x1).toFixed(1));
        return {
          statement: `Rachid commande ${cas.t}. D'après la fiche du fournisseur, ${x1} m pèsent ${nb(y1)} kg. Il lui en faut ${x2} m. Avant la livraison, il veut connaître la masse totale pour ${cas.o}.<br/><br/><strong>Quelle est la masse des ${x2} m, en kg, arrondie au dixième ?</strong>`,
          answer: y2, tolerance: Math.max(0.1, 0.01 * y2), unit: 'kg',
          pieges: [y1 * x1 / x2, y1 + x2 - x1, x1 * x2 / y1].filter(p => Math.abs(p - y2) > 0.03 * y2),
          hint: 'Cherche d\'abord la masse d\'un seul mètre, puis multiplie par la longueur voulue.',
          solution: [
            `La masse est proportionnelle à la longueur. On multiplie la masse connue par le rapport des longueurs :$$m = ${fr(y1)} \\times \\dfrac{${x2}}{${x1}}$$`,
            `Résultat :$$m \\approx ${fr(y2)}\\ \\text{kg}$$`,
            `Vérification : ${x2} m, c'est plus que ${x1} m. La masse doit bien être supérieure à ${nb(y1)} kg.`
          ]
        };
      }
    },
    {
      titre: 'Longueur réelle à partir d\'un plan',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Sur le plan d\'un étage de bureaux', o: 'une gaine de soufflage', e: 100, l: [6, 18] },
          { t: 'Sur le plan d\'une chaufferie', o: 'une tuyauterie de départ', e: 50, l: [5, 14] },
          { t: 'Sur le détail d\'un local technique', o: 'un collecteur', e: 20, l: [6, 15] }
        ]);
        const l = randFloat(cas.l[0], cas.l[1], 1), cm = parseFloat((l * cas.e).toFixed(0)), m = parseFloat((cm / 100).toFixed(2));
        return {
          statement: `${cas.t}, à l'échelle 1/${cas.e}, Emma mesure ${cas.o} avec son réglet : ${nb(l)} cm. Elle doit reporter la longueur réelle dans son métré, pour commander la bonne quantité.<br/><br/><strong>Quelle est la longueur réelle, en m, au centimètre près ?</strong>`,
          answer: m, tolerance: 0.01, unit: 'm',
          pieges: [cm, cm / 10, cm / 1000, l / cas.e],
          hint: `À l'échelle 1/${cas.e}, 1 cm sur le plan représente ${cas.e} cm en réalité. Pense ensuite à passer en mètres.`,
          solution: [
            `Longueur réelle en centimètres :$$${fr(l)} \\times ${cas.e} = ${cm}\\ \\text{cm}$$`,
            `On passe en mètres :$$\\dfrac{${cm}}{100} = ${fr(m)}\\ \\text{m}$$`
          ]
        };
      }
    },
    {
      titre: 'Durée de remplissage d\'une installation',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le circuit de chauffage d\'un collège', q1: [20, 40], t1: [40, 90], q2: [45, 70] },
          { t: 'une bâche d\'eau incendie', q1: [150, 250], t1: [100, 200], q2: [300, 450] },
          { t: 'un ballon tampon', q1: [10, 18], t1: [30, 80], q2: [20, 35] }
        ]);
        let q1, t1, q2, t2;
        do { q1 = rand(cas.q1[0], cas.q1[1]); t1 = rand(cas.t1[0], cas.t1[1]); q2 = rand(cas.q2[0], cas.q2[1]); t2 = Math.round(q1 * t1 / q2); } while (t2 < 12);
        return {
          statement: `L'an dernier, une équipe a rempli ${cas.t} en ${t1} minutes, avec un débit de ${q1} L/min. Cette année, le branchement permet un débit de ${q2} L/min. Le volume à remplir n'a pas changé.<br/><br/>Le chef de chantier veut prévoir la durée de l'opération.<br/><br/><strong>Combien de temps durera le remplissage, en min, arrondi à l'unité ?</strong>`,
          answer: t2, tolerance: Math.max(0.6, 0.01 * t2), unit: 'min',
          pieges: [t1 * q2 / q1, t1 - (q2 - q1), t1].filter(p => Math.abs(p - t2) > 0.03 * t2 + 1),
          hint: 'Le débit augmente : la durée doit-elle augmenter ou diminuer ? Le volume d\'eau, lui, reste le même.',
          solution: [
            `Volume à remplir :$$${q1} \\times ${t1} = ${q1 * t1}\\ \\text{L}$$`,
            `Durée avec le nouveau débit :$$\\dfrac{${q1 * t1}}{${q2}} \\approx ${t2}\\ \\text{min}$$`,
            `Vérification : le débit est plus grand, la durée est bien plus courte que ${t1} minutes.`
          ]
        };
      }
    },
    {
      titre: 'Économie après des travaux',
      source: null,
      generate() {
        const cas = pick([
          { t: 'une école', w: 'l\'isolation de la toiture', v: [80, 160], u: 'gaz' },
          { t: 'une maison', w: 'le remplacement de la chaudière', v: [14, 26], u: 'gaz' },
          { t: 'une piscine municipale', w: 'la pose d\'un récupérateur de chaleur', v: [600, 1200], u: 'chaleur' }
        ]);
        const v0 = 1000 * rand(cas.v[0], cas.v[1]);
        const v1 = 100 * Math.round(v0 * (1 - rand(12, 38) / 100) / 100), d = v0 - v1;
        const p = parseFloat((d / v0 * 100).toFixed(1));
        return {
          statement: `Avant ${cas.w}, ${cas.t} consommait ${nb(v0)} kWh de ${cas.u} par an. L'année suivante, avec un hiver comparable, le compteur indique ${nb(v1)} kWh. La personne qui gère le bâtiment prépare un bilan et veut annoncer l'économie en pourcentage.<br/><br/><strong>De quel pourcentage la consommation a-t-elle baissé, arrondi au dixième ?</strong> Donne un nombre positif.`,
          answer: p, tolerance: 0.15, unit: '%',
          pieges: [d / v1 * 100, v1 / v0 * 100].filter(x => Math.abs(x - p) > 0.3),
          hint: 'Calcule d\'abord la baisse en kWh. Rapporte-la ensuite à la consommation d\'avant les travaux, pas à celle d\'après.',
          solution: [
            `Baisse de consommation :$$${v0} - ${v1} = ${d}\\ \\text{kWh}$$`,
            `On la rapporte à la valeur de départ :$$\\dfrac{${d}}{${v0}} \\times 100 \\approx ${fr(p, 1)}\\ \\%$$`
          ]
        };
      }
    },
    {
      titre: 'Puissance électrique d\'une pompe ou d\'un ventilateur',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Le ventilateur d\'une salle de sport', p: [800, 2200], e1: [82, 90], e2: [55, 70], n: 'ventilateur', l: 'à l\'air' },
          { t: 'La pompe d\'un réseau de chaleur', p: [3000, 7000], e1: [88, 94], e2: [68, 80], n: 'pompe', l: 'à l\'eau' },
          { t: 'Le circulateur d\'un petit immeuble', p: [40, 120], e1: [75, 85], e2: [45, 60], n: 'roue', l: 'à l\'eau' }
        ]);
        const pu = 10 * rand(cas.p[0] / 10, cas.p[1] / 10), e1 = rand(cas.e1[0], cas.e1[1]) / 100, e2 = rand(cas.e2[0], cas.e2[1]) / 100;
        const e = parseFloat((e1 * e2).toFixed(3)), pa = Math.round(pu / e);
        return {
          statement: `${cas.t} doit fournir ${nb(pu)} W ${cas.l}. Le rendement de la partie ${cas.n === 'ventilateur' ? 'ventilateur' : 'hydraulique'} est de ${nb(e2)} et celui de son moteur électrique de ${nb(e1)}. L'électricien a besoin de la puissance absorbée sur le réseau pour choisir le câble et la protection.<br/><br/><strong>Quelle puissance électrique l'appareil absorbe-t-il, en W, arrondie à l'unité ?</strong>`,
          answer: pa, tolerance: Math.max(1, 0.005 * pa), unit: 'W',
          pieges: [pu * e, pu / ((e1 + e2) / 2), pu / e2, pu / e1],
          hint: `Les deux rendements se multiplient. L'appareil absorbe plus qu'il ne fournit : le résultat doit être plus grand que ${nb(pu)} W.`,
          solution: [
            `Rendement de l'ensemble :$$\\eta = ${fr(e1)} \\times ${fr(e2)} = ${fr(e, 3)}$$`,
            `Le rendement est le rapport de l'utile sur l'absorbé. On isole la puissance absorbée :$$\\begin{aligned} P_{\\text{absorbée}} &= \\dfrac{P_{\\text{utile}}}{\\eta} \\\\[8pt] P_{\\text{absorbée}} &= \\dfrac{${pu}}{${fr(e, 3)}} \\approx ${pa}\\ \\text{W} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Préparer deux solutions pour un chantier',
      type: 'libre',
      source: null,
      enonce: 'Yasmine prépare l\'entretien d\'une installation solaire et d\'un adoucisseur.<br/><br/>Le circuit solaire contient 60 L de liquide, dont 40 % de glycol pour le protéger du gel. Pour l\'adoucisseur, elle dispose d\'une saumure concentrée à 200 g de sel par litre. Elle veut en tirer 2 L de solution dix fois moins concentrée.<br/><br/><strong>1. Quels volumes de glycol et d\'eau faut-il pour le circuit solaire ?<br/>2. Quelle est la concentration de la solution diluée, et quelle masse de sel contiennent les 2 L ?<br/>3. Quel volume de saumure concentrée doit-elle prélever ?</strong>',
      correction: [
        '<strong>1.</strong> Volume de glycol :$$60 \\times 0{,}40 = 24\\ \\text{L}$$Le reste est de l\'eau :$$60 - 24 = 36\\ \\text{L}$$',
        '<strong>2.</strong> La solution est dix fois moins concentrée :$$\\dfrac{200}{10} = 20\\ \\text{g/L}$$La masse de sel est proportionnelle au volume :$$20 \\times 2 = 40\\ \\text{g}$$',
        '<strong>3.</strong> Ces 40 g viennent de la saumure, qui en contient 200 g par litre :$$\\dfrac{40}{200} = 0{,}2\\ \\text{L}$$Elle prélève 0,2 L de saumure, soit 200 mL, puis complète avec de l\'eau jusqu\'à 2 L.'
      ]
    },
    {
      titre: 'Une facture qui baisse, puis qui remonte',
      type: 'libre',
      source: null,
      enonce: 'Le chauffage d\'un gymnase coûte 8 000 € par an. Un nouveau réglage fait baisser la consommation de 25 %. L\'année suivante, le prix de l\'énergie augmente de 25 %. Le gérant pense que sa facture va retrouver son niveau de départ.<br/><br/><strong>1. Quel est le coût après le réglage, sans changement de prix ?<br/>2. Quel est le coût après la hausse du prix ?<br/>3. Quelle est la variation totale en pourcentage ? Explique au gérant pourquoi les deux 25 % ne se compensent pas.</strong>',
      correction: [
        '<strong>1.</strong> Une baisse de 25 % correspond au coefficient $1 - 0{,}25 = 0{,}75$ :$$8000 \\times 0{,}75 = 6000\\ \\text{€}$$',
        '<strong>2.</strong> Une hausse de 25 % correspond au coefficient 1,25 :$$6000 \\times 1{,}25 = 7500\\ \\text{€}$$',
        '<strong>3.</strong> On compare au coût de départ :$$\\dfrac{7500 - 8000}{8000} \\times 100 = -6{,}25\\ \\%$$La facture reste plus basse de 6,25 %. La baisse a porté sur 8 000 €, soit 2 000 €. La hausse n\'a porté que sur 6 000 €, soit 1 500 €. Les deux pourcentages n\'ont pas la même référence.'
      ]
    }
  ],

  probleme: {
    context: 'Le groupe motopompe d\'un réseau de chauffage absorbe 550 W d\'électricité. Son moteur a un rendement de 0,90 et sa pompe un rendement de 0,72. Il fait circuler 10,8 m³/h d\'eau.<br/><br/>Le propriétaire hésite à le remplacer. Il veut savoir ce que devient l\'électricité payée, et combien elle coûte. Le groupe fonctionne 5 000 heures par an et le kilowattheure est facturé 0,20 €.',
    figure: {
      svg: `
        <svg viewBox="0 0 360 200" role="img" aria-labelledby="ppr-t2 ppr-d2">
          <title id="ppr-t2">Chaîne de puissance d'un groupe motopompe</title>
          <desc id="ppr-d2">La puissance électrique de 550 W entre dans le moteur, de rendement 0,90. La puissance à l'arbre entre dans la pompe, de rendement 0,72, qui fournit la puissance à l'eau. Une flèche de pertes sort de chaque appareil.</desc>
          <path class="trait" d="M80 60H160V110H80ZM220 60H300V110H220Z"/>
          <path class="trait" d="M10 85H78M71 80.500L79 85L71 89.500M160 85H218M211 80.500L219 85L211 89.500M300 85H350M343 80.500L351 85L343 89.500"/>
          <path class="chaud" d="M120 110V148M115.500 141L120 149L124.500 141M260 110V148M255.500 141L260 149L264.500 141"/>
          <text class="texte" x="120" y="82" font-size="13" text-anchor="middle">Moteur</text>
          <text class="accent" x="120" y="100" font-size="13" text-anchor="middle">0,90</text>
          <text class="texte" x="260" y="82" font-size="13" text-anchor="middle">Pompe</text>
          <text class="accent" x="260" y="100" font-size="13" text-anchor="middle">0,72</text>
          <text class="texte" x="40" y="72" font-size="13" text-anchor="middle">550 W</text>
          <text class="texte" x="190" y="50" font-size="13" text-anchor="middle">arbre : ?</text>
          <text class="texte" x="328" y="50" font-size="13" text-anchor="middle">eau : ?</text>
          <text class="texte-doux" x="120" y="168" font-size="13" text-anchor="middle">pertes</text>
          <text class="texte-doux" x="260" y="168" font-size="13" text-anchor="middle">pertes</text>
        </svg>`,
      caption: 'À chaque appareil, une partie de la puissance est perdue. Le rendement indique la part qui continue.'
    },
    tasks: [
      'Calculer la puissance transmise à l\'arbre de la pompe, puis la puissance fournie à l\'eau.',
      'Calculer le rendement global de deux façons différentes.',
      'La pression créée par la pompe est le rapport entre la puissance fournie à l\'eau, en W, et le débit, en m³/s. La calculer en Pa, puis en bar, sachant que 1 bar vaut 100 000 Pa.',
      'Calculer la dépense annuelle d\'électricité. Quelle part de cette somme sert réellement à faire circuler l\'eau ?'
    ],
    solutions: [
      'Puissance à l\'arbre :$$550 \\times 0{,}90 = 495\\ \\text{W}$$Puissance fournie à l\'eau :$$495 \\times 0{,}72 = 356{,}4\\ \\text{W}$$',
      'En multipliant les deux rendements :$$0{,}90 \\times 0{,}72 = 0{,}648$$En comparant la sortie à l\'entrée :$$\\dfrac{356{,}4}{550} = 0{,}648$$Le rendement global est de 64,8 %.',
      'On convertit le débit en m³/s :$$\\dfrac{10{,}8}{3600} = 0{,}003\\ \\text{m}^3\\text{/s}$$Pression créée :$$\\dfrac{356{,}4}{0{,}003} = 118\\,800\\ \\text{Pa}$$En bar :$$\\dfrac{118\\,800}{100\\,000} \\approx 1{,}19\\ \\text{bar}$$',
      'Énergie consommée, avec 550 W = 0,55 kW :$$0{,}55 \\times 5000 = 2750\\ \\text{kWh}$$Dépense annuelle :$$2750 \\times 0{,}20 = 550\\ \\text{€}$$Part utile à l\'eau :$$550 \\times 0{,}648 \\approx 356\\ \\text{€}$$Le reste, environ 194 €, paie les pertes du moteur et de la pompe.'
    ],
    finalAnswer: 'L\'eau reçoit 356,4 W sur les 550 W absorbés, soit un rendement global de 64,8 %. Sur 550 € d\'électricité par an, environ 194 € partent en pertes.'
  }
});
