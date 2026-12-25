/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b3-3-traitement-eau-sanitaire.js
   Génie climatique : traitement de l'eau sanitaire
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b3-3-traitement-eau-sanitaire',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Traitement de l\'eau sanitaire',
  subtitle: 'Dureté, tartre et adoucisseur à résine',
  keywords: ['Dureté', 'Titre hydrotimétrique', 'Tartre', 'Adoucisseur', 'Résine échangeuse d\'ions', 'Régénération', 'Autonomie'],

  cours: {
    intro: 'Une eau dure contient beaucoup d\'ions calcium et magnésium. Quand on la chauffe, elle dépose du tartre dans les échangeurs, les ballons et les robinets.<br/><br/>L\'adoucisseur remplace ces ions par du sodium. Le technicien doit choisir son volume de résine, régler la dureté de sortie et prévoir la recharge en sel.',
    principe: '<strong>Le tartre.</strong> Chauffée, l\'eau dure forme du carbonate de calcium solide. Ce dépôt conduit mal la chaleur : l\'échangeur perd de la puissance et l\'installation consomme plus.<br/><br/><strong>L\'échange d\'ions.</strong> L\'eau traverse une résine chargée en ions sodium. Un ion calcium ou magnésium porte deux charges positives : la résine le retient et libère deux ions sodium, qui en portent une chacun.<br/><br/><strong>La régénération.</strong> Quand la résine est saturée, on la rince avec de la saumure, une eau très salée. Le sodium reprend sa place et les ions retenus partent à l\'égout. La résine est réutilisée, le sel est consommé.<br/><br/><strong>La dureté résiduelle.</strong> L\'eau qui sort de la résine est proche de 0 °f. Trop douce, elle favorise la corrosion des conduites métalliques. On la mélange donc avec un peu d\'eau dure pour obtenir la dureté voulue.<br/><br/><strong>Les précautions.</strong> L\'eau adoucie contient plus de sodium, ce qui est déconseillé avec un régime sans sel. En immeuble collectif, une arrivée d\'eau froide non traitée doit rester à disposition des occupants. Une protection en amont empêche l\'eau traitée de revenir dans le réseau public.',
    diagram: {
      title: 'Adoucisseur avec réglage de la dureté de sortie',
      svg: `
        <svg viewBox="0 0 360 240" role="img" aria-labelledby="ad-t ad-d">
          <title id="ad-t">Circuit d'eau d'un adoucisseur à résine</title>
          <desc id="ad-d">L'eau dure, à 32 °f, se partage en deux. Une partie traverse la résine et sort à 0 °f. L'autre contourne la résine par une vanne de mélange. Le mélange donne une eau à 8 °f. Un bac à sel alimente la résine pendant la régénération.</desc>
          <path class="froid" d="M6 130H110M190 130H350M341 125.500L351 130L341 134.500"/>
          <path class="froid" d="M72 130V64H143M167 64H262V130"/>
          <path class="trait" d="M143 56V72L167 56V72Z"/>
          <rect class="trait" x="110" y="100" width="80" height="66"/>
          <rect class="trait" x="110" y="196" width="80" height="32"/>
          <path class="pointille" d="M150 196V170"/>
          <path class="axe" d="M145.500 178L150 169L154.500 178"/>
          <text class="texte" x="155" y="44" font-size="13" text-anchor="middle">Vanne de mélange</text>
          <text class="texte" x="150" y="137" font-size="13" text-anchor="middle">Résine</text>
          <text class="texte" x="150" y="217" font-size="13" text-anchor="middle">Bac à sel</text>
          <text class="texte" x="6" y="152" font-size="13">Eau dure</text>
          <text class="texte" x="6" y="170" font-size="13">32 °f</text>
          <text class="texte" x="202" y="120" font-size="13">0 °f</text>
          <text class="texte" x="354" y="152" font-size="13" text-anchor="end">Eau adoucie</text>
          <text class="texte" x="354" y="170" font-size="13" text-anchor="end">8 °f</text>
        </svg>`,
      caption: 'Ici, un quart de l\'eau contourne la résine : le mélange passe de 0 °f à 8 °f.'
    },
    definitions: [
      { term: 'Titre hydrotimétrique (TH)', def: 'Mesure de la dureté de l\'eau, c\'est-à-dire de sa concentration totale en ions calcium et magnésium.' },
      { term: 'Degré français (°f)', def: 'Unité du TH. 1 °f correspond à $10^{-4}\\ \\text{mol/L}$ d\'ions calcium et magnésium. À partir de 30 °f, une eau est généralement qualifiée de dure.' },
      { term: 'Pouvoir d\'échange', def: 'Quantité de dureté que 1 L de résine peut retenir entre deux régénérations, en °f·m³ par litre. Le fabricant la donne : souvent autour de 5 °f·m³/L.' },
      { term: 'Dureté résiduelle', def: 'Dureté de l\'eau distribuée après l\'adoucisseur, obtenue en mélangeant l\'eau de la résine et de l\'eau dure.' },
      { term: 'Autonomie', def: 'Durée, ou volume d\'eau, entre deux régénérations.' },
      { term: 'Saumure', def: 'Eau très concentrée en chlorure de sodium, préparée dans le bac à sel, qui régénère la résine.' }
    ],
    formulas: [
      { tex: 'TH = \\dfrac{[\\text{Ca}^{2+}] + [\\text{Mg}^{2+}]}{10^{-4}}', legende: '$TH$ : dureté (°f)<br/>$[\\text{Ca}^{2+}]$, $[\\text{Mg}^{2+}]$ : concentrations en quantité de matière (mol/L)' },
      { tex: 'C = V_{\\text{résine}} \\times p', legende: '$C$ : capacité de l\'adoucisseur (°f·m³)<br/>$V_{\\text{résine}}$ : volume de résine (L)<br/>$p$ : pouvoir d\'échange (°f·m³/L)' },
      { tex: 't = \\dfrac{C}{(TH_{\\text{e}} - TH_{\\text{s}}) \\times Q_{\\text{j}}}', legende: '$t$ : autonomie (jours)<br/>$TH_{\\text{e}}$, $TH_{\\text{s}}$ : duretés à l\'entrée et à la sortie, après mélange (°f)<br/>$Q_{\\text{j}}$ : consommation d\'eau adoucie par jour (m³)' },
      { tex: '\\text{part non traitée} = \\dfrac{TH_{\\text{s}}}{TH_{\\text{e}}}', legende: 'Part de l\'eau qui contourne la résine, si l\'eau sort de la résine à 0 °f' }
    ],
    method: {
      title: 'Dimensionner un adoucisseur',
      steps: [
        'Relever la dureté de l\'eau, sur une analyse ou à partir des concentrations en calcium et en magnésium.',
        'Choisir la dureté de sortie demandée par le cahier des charges.',
        'Estimer la consommation journalière d\'eau à traiter.',
        'Calculer la dureté à retenir entre deux régénérations, puis le volume de résine.',
        'Choisir l\'appareil juste au-dessus, puis calculer son autonomie réelle et prévoir le sel.'
      ]
    },
    example: {
      statement: 'Un adoucisseur contient 25 L de résine, avec un pouvoir d\'échange de 5 °f·m³/L. L\'eau arrive à 30 °f et doit sortir à 8 °f. La maison d\'hôtes utilise 0,6 m³ d\'eau adoucie par jour.<br/><br/>Calculer l\'autonomie de l\'adoucisseur, puis la part d\'eau qui contourne la résine.',
      steps: [
        'Capacité de l\'adoucisseur :$$C = 25 \\times 5 = 125\\ \\text{°f·m}^3$$',
        'Dureté à retenir chaque jour :$$(30 - 8) \\times 0{,}6 = 13{,}2\\ \\text{°f·m}^3$$',
        'Autonomie :$$t = \\dfrac{125}{13{,}2} = 9{,}5\\ \\text{jours}$$',
        'Part d\'eau non traitée :$$\\dfrac{8}{30} = 0{,}27$$'
      ],
      answer: 'L\'adoucisseur se régénère tous les 9,5 jours environ. 27 % de l\'eau contourne la résine.'
    },
    piege: '<strong>Oublier la dureté résiduelle.</strong> La résine ne retient que la différence entre l\'entrée et la sortie.<br/><br/>Dans l\'exemple, prendre 30 °f au lieu de 22 °f donnerait 6,9 jours d\'autonomie au lieu de 9,5. L\'adoucisseur choisi serait trop gros et consommerait plus de sel que nécessaire.',
    recap: [
      'La dureté mesure les ions calcium et magnésium. 1 °f correspond à $10^{-4}\\ \\text{mol/L}$.',
      'La résine échange un ion calcium ou magnésium contre deux ions sodium.',
      'L\'autonomie dépend du volume de résine, de la dureté à retenir et de la consommation d\'eau.',
      'On garde une dureté résiduelle pour limiter la corrosion.',
      'Un adoucisseur demande du sel, un raccordement à l\'égout, une protection contre les retours d\'eau et un entretien.'
    ]
  },

  quiz: [
    {
      q: 'Quels ions sont responsables de la dureté de l\'eau ?',
      options: [
        'Les ions sodium et chlorure',
        'Les ions calcium et magnésium',
        'Les ions hydrogène et hydroxyde',
        'Les ions nitrate et sulfate'
      ],
      answer: 1,
      correction: 'Le titre hydrotimétrique additionne les ions calcium et magnésium. Le sodium est l\'ion libéré par la résine de l\'adoucisseur : il ne compte pas dans la dureté.'
    },
    {
      q: 'Que se passe-t-il quand un ion calcium se fixe sur la résine ?',
      options: [
        'La résine libère un ion chlorure',
        'La résine libère un ion magnésium',
        'La résine libère deux ions sodium',
        'La résine libère une molécule d\'eau'
      ],
      answer: 2,
      correction: 'L\'ion calcium porte deux charges positives, l\'ion sodium une seule. Il faut donc libérer deux ions sodium pour garder l\'équilibre des charges.'
    },
    {
      q: 'Un adoucisseur a 20 L de résine à 5 °f·m³/L. Il traite 0,5 m³ par jour et fait passer l\'eau de 28 °f à 8 °f. Quelle est son autonomie ?',
      options: ['10 jours', '7,1 jours', '25 jours', '2 jours'],
      answer: 0,
      correction: '$$\\begin{aligned} C &= 20 \\times 5 = 100\\ \\text{°f·m}^3 \\\\[4pt] t &= \\dfrac{100}{(28 - 8) \\times 0{,}5} = 10\\ \\text{jours} \\end{aligned}$$7,1 jours vient de 28 °f au lieu de la différence de 20 °f. 2 jours vient du volume de résine pris à la place de la capacité.'
    },
    {
      q: 'Pourquoi ne distribue-t-on pas une eau à 0 °f dans un réseau métallique ?',
      options: [
        'Elle dépose plus de tartre qu\'une eau dure',
        'Elle bout à une température trop basse',
        'Elle ne traverse plus les mitigeurs',
        'Elle favorise la corrosion des conduites'
      ],
      answer: 3,
      correction: 'Une eau très douce peut attaquer le métal, car aucun dépôt protecteur ne se forme. On garde donc une dureté résiduelle. Le risque de tartre, lui, augmente avec la dureté.'
    },
    {
      q: 'À quoi sert le sel d\'un adoucisseur ?',
      options: [
        'À donner du goût à l\'eau distribuée',
        'À recharger la résine en ions sodium',
        'À filtrer les particules de l\'eau',
        'À tuer les bactéries de la résine'
      ],
      answer: 1,
      correction: 'La saumure apporte beaucoup d\'ions sodium, qui chassent le calcium et le magnésium fixés sur la résine. Elle ne remplace ni un filtre, ni une désinfection.'
    },
    {
      q: 'L\'eau d\'une ville contient au total 0,0025 mol/L d\'ions calcium et magnésium. Quelle est sa dureté ?',
      options: ['2,5 °f', '0,25 °f', '25 °f', '250 °f'],
      answer: 2,
      correction: '$$TH = \\dfrac{0{,}0025}{10^{-4}} = 25\\ \\text{°f}$$1 °f correspond à 0,0001 mol/L. Une erreur sur la puissance de dix multiplie ou divise le résultat par 10.'
    },
    {
      q: 'Quelle est la première conséquence du tartre dans un échangeur à eau chaude sanitaire ?',
      options: [
        'La chaleur traverse moins bien la paroi',
        'La pression de l\'eau froide augmente',
        'La dureté de l\'eau de ville augmente',
        'Le débit de la pompe est multiplié'
      ],
      answer: 0,
      correction: 'Le tartre conduit mal la chaleur : il ajoute une résistance thermique et réduit le passage de l\'eau. L\'échangeur perd de la puissance. La dureté de l\'eau de ville, elle, ne dépend pas de l\'échangeur.'
    },
    {
      q: 'L\'eau arrive à 40 °f et sort de la résine à 0 °f. On veut 10 °f au robinet. Quelle part de l\'eau doit contourner la résine ?',
      options: ['10 %', '75 %', '33 %', '25 %'],
      answer: 3,
      correction: '$$\\dfrac{10}{40} = 0{,}25$$75 % est la part qui traverse la résine. 33 % compare les deux débits entre eux, au lieu de comparer au débit total.'
    },
    {
      q: 'Dans un immeuble collectif équipé d\'un adoucisseur, que faut-il prévoir pour l\'eau froide ?',
      options: [
        'Une arrivée d\'eau froide non adoucie pour les occupants',
        'Une eau froide adoucie à 0 °f dans tous les logements',
        'Un bac à sel dans la cuisine de chaque logement',
        'Une coupure de l\'eau froide pendant la nuit'
      ],
      answer: 0,
      correction: 'Les occupants doivent pouvoir disposer d\'une eau froide non traitée, surtout pour boire et cuisiner. L\'eau adoucie contient plus de sodium, ce qui est déconseillé avec un régime sans sel.'
    },
    {
      q: 'L\'eau distribuée est redevenue aussi dure que l\'eau de ville, alors que l\'adoucisseur est sous tension. Que vérifies-tu en premier ?',
      options: [
        'La température de l\'eau chaude au robinet',
        'La pression du circuit de chauffage',
        'Le niveau de sel et la dernière régénération',
        'Le réglage du mitigeur de la salle de bains'
      ],
      answer: 2,
      correction: 'Sans sel, la régénération ne recharge plus la résine, qui reste saturée. Il faut aussi vérifier que l\'appareil n\'est pas resté en position by-pass. La température de l\'eau ne change pas sa dureté d\'entrée.'
    }
  ],

  exercices: [
    {
      titre: 'Calculer la dureté d\'une eau',
      source: 'D\'après le sujet de BTS FED, session 2026',
      generate() {
        const lieu = pick([
          { t: 'd\'une résidence en rénovation', r: 'Elle veut savoir si un adoucisseur est utile avant de changer le ballon.' },
          { t: 'd\'une laverie', r: 'Les résistances des machines s\'entartrent et le gérant cherche la cause.' },
          { t: 'd\'un hôpital', r: 'Le service technique prépare la protection d\'un échangeur neuf.' }
        ]);
        const ca = rand(60, 130), mg = rand(5, 35);
        const c1 = parseFloat((ca / 40.1).toFixed(2)), c2 = parseFloat((mg / 24.3).toFixed(2));
        const th = parseFloat((10 * (c1 + c2)).toFixed(1));
        return {
          statement: `Lucie étudie l'eau ${lieu.t}. ${lieu.r}<br/><br/>L'analyse indique ${ca} mg/L d'ions calcium et ${mg} mg/L d'ions magnésium. Les masses molaires sont de 40,1 g/mol pour le calcium et de 24,3 g/mol pour le magnésium. 1 °f correspond à 0,1 mmol/L d'ions calcium et magnésium.<br/><br/><strong>Quelle est la dureté de cette eau, en °f, arrondie au dixième ?</strong>`,
          answer: th, tolerance: 0.2, unit: '°f',
          pieges: [10 * c1, (ca + mg) / 10, 10 * (ca + mg) / 40.1],
          hint: 'La dureté compte des ions, pas des milligrammes. Convertis chaque concentration en mmol/L avec sa propre masse molaire, puis additionne.',
          solution: [
            `Ions calcium :$$\\dfrac{${ca}}{40{,}1} = ${fr(c1, 2)}\\ \\text{mmol/L}$$`,
            `Ions magnésium :$$\\dfrac{${mg}}{24{,}3} = ${fr(c2, 2)}\\ \\text{mmol/L}$$`,
            `Dureté :$$TH = \\dfrac{${fr(c1, 2)} + ${fr(c2, 2)}}{0{,}1} = ${fr(th, 1)}\\ \\text{°f}$$`
          ]
        };
      }
    },
    {
      titre: 'Autonomie d\'un adoucisseur',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un salon de coiffure', v: [10, 25], q: [0.4, 1] },
          { t: 'd\'une petite blanchisserie', v: [60, 120], q: [2, 5] },
          { t: 'd\'un gîte rural', v: [15, 30], q: [0.5, 1.2] }
        ]);
        let v, q, te, ts, t;
        do {
          v = 5 * rand(lieu.v[0] / 5, lieu.v[1] / 5); q = randFloat(lieu.q[0], lieu.q[1], 1);
          te = rand(26, 42); ts = rand(6, 12); t = parseFloat((5 * v / ((te - ts) * q)).toFixed(1));
        } while (t < 3 || t > 20 || Math.abs(q - 1) < 0.15);
        const j = parseFloat(((te - ts) * q).toFixed(1));
        return {
          statement: `Omar règle l'adoucisseur ${lieu.t}. L'appareil contient ${v} L de résine, avec un pouvoir d'échange de 5 °f·m³/L.<br/><br/>L'eau de ville est à ${te} °f et la vanne de mélange est réglée pour distribuer une eau à ${ts} °f. On consomme ${nb(q, 1)} m³ d'eau adoucie par jour. Omar doit programmer la régénération avant que la résine soit saturée.<br/><br/><strong>Quelle est l'autonomie de l'adoucisseur, en jours, arrondie au dixième ?</strong>`,
          answer: t, tolerance: 0.1, unit: 'jours',
          pieges: [5 * v / (te * q), v / ((te - ts) * q), 5 * v / (te - ts)],
          hint: 'Calcule la capacité totale de la résine. Chaque jour, elle retient seulement la dureté enlevée à l\'eau, multipliée par le volume consommé.',
          solution: [
            `Capacité de la résine :$$C = ${v} \\times 5 = ${5 * v}\\ \\text{°f·m}^3$$`,
            `Dureté retenue chaque jour :$$(${te} - ${ts}) \\times ${fr(q, 1)} = ${fr(j, 1)}\\ \\text{°f·m}^3$$`,
            `Autonomie :$$t = \\dfrac{${5 * v}}{${fr(j, 1)}} = ${fr(t, 1)}\\ \\text{jours}$$`
          ]
        };
      }
    },
    {
      titre: 'Volume de résine à installer',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un internat', u: 'élèves', n: [40, 90], l: [40, 60] },
          { t: 'd\'une résidence de vacances', u: 'vacanciers', n: [30, 80], l: [60, 90] },
          { t: 'd\'une maison de retraite', u: 'résidents', n: [35, 85], l: [50, 80] }
        ]);
        const n = rand(lieu.n[0], lieu.n[1]), l = 5 * rand(lieu.l[0] / 5, lieu.l[1] / 5);
        const te = rand(28, 42), ts = rand(6, 10), t = rand(5, 9);
        const q = parseFloat((n * l / 1000).toFixed(2)), c = parseFloat(((te - ts) * q * t).toFixed(1));
        const v = Math.round(c / 5);
        return {
          statement: `Manon choisit l'adoucisseur ${lieu.t}. Il doit traiter ${l} L d'eau par personne et par jour, pour ${n} ${lieu.u}. L'eau arrive à ${te} °f et doit être distribuée à ${ts} °f.<br/><br/>Le cahier des charges demande une régénération tous les ${t} jours. La résine a un pouvoir d'échange de 5 °f·m³/L.<br/><br/><strong>Quel volume de résine faut-il au minimum, en L, arrondi à l'unité ?</strong>`,
          answer: v, tolerance: Math.max(1, 0.006 * v), unit: 'L',
          pieges: [te * q * t / 5, c, c * 5, c / t / 5],
          hint: 'Commence par la consommation journalière en m³. Calcule ensuite la dureté à retenir pendant toute la durée entre deux régénérations.',
          solution: [
            `Eau à traiter chaque jour :$$\\dfrac{${n} \\times ${l}}{1000} = ${fr(q, 2)}\\ \\text{m}^3$$`,
            `Dureté à retenir entre deux régénérations :$$(${te} - ${ts}) \\times ${fr(q, 2)} \\times ${t} = ${fr(c, 1)}\\ \\text{°f·m}^3$$`,
            `Volume de résine :$$V = \\dfrac{${fr(c, 1)}}{5} = ${v}\\ \\text{L}$$`
          ]
        };
      }
    },
    {
      titre: 'Masse de sel pour régénérer la résine',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2019',
      enonce: 'L\'adoucisseur d\'un hôtel fait passer la dureté de l\'eau de 25 °f à 10 °f. La résine doit être régénérée après avoir traité 100 m³ d\'eau.<br/><br/>Données : 1 °f correspond à 10⁻⁴ mol/L d\'ions calcium et magnésium. La masse molaire du chlorure de sodium est de 58,5 g/mol.<br/><br/><strong>1. Quelle quantité d\'ions calcium et magnésium la résine a-t-elle retenue, en mol ?<br/>2. Combien de moles d\'ions sodium faut-il pour les remplacer ?<br/>3. Calcule la masse de sel nécessaire en théorie. Pourquoi en consomme-t-on plus en pratique ?</strong>',
      correction: [
        '<strong>1.</strong> La dureté baisse de 15 °f, soit :$$15 \\times 10^{-4} = 1{,}5 \\times 10^{-3}\\ \\text{mol/L}$$100 m³ correspondent à 100 000 L :$$n = 1{,}5 \\times 10^{-3} \\times 100\\,000 = 150\\ \\text{mol}$$',
        '<strong>2.</strong> Chaque ion calcium ou magnésium est remplacé par deux ions sodium :$$2 \\times 150 = 300\\ \\text{mol}$$',
        '<strong>3.</strong> Une mole de chlorure de sodium apporte une mole d\'ions sodium :$$\\begin{aligned} m &= 300 \\times 58{,}5 = 17\\,550\\ \\text{g} \\\\[4pt] m &\\approx 17{,}6\\ \\text{kg} \\end{aligned}$$En pratique, il faut un excès de sodium pour chasser les ions fixés sur la résine. Une partie de la saumure part à l\'égout sans avoir servi.'
      ]
    },
    {
      titre: 'Faut-il un adoucisseur ?',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2016',
      enonce: 'L\'eau d\'un réseau contient 60,3 mg/L d\'ions calcium et 36,6 mg/L d\'ions magnésium. Le cahier des charges demande une eau à 7 °f après traitement.<br/><br/>Données : masses molaires de 40,1 g/mol pour le calcium et 24,3 g/mol pour le magnésium ; 1 °f correspond à 0,1 mmol/L. On considère qu\'une eau est dure entre 30 °f et 40 °f.<br/><br/><strong>1. Calcule la dureté de l\'eau et conclus sur l\'utilité d\'un adoucisseur.<br/>2. L\'eau sort de la résine à 0 °f. Quelle part de l\'eau faut-il laisser contourner la résine ?<br/>3. Pourquoi ne pas distribuer directement l\'eau à 0 °f ?</strong>',
      correction: [
        '<strong>1.</strong> Concentrations en ions :$$\\begin{aligned} \\dfrac{60{,}3}{40{,}1} &= 1{,}50\\ \\text{mmol/L} \\\\[8pt] \\dfrac{36{,}6}{24{,}3} &= 1{,}51\\ \\text{mmol/L} \\end{aligned}$$Dureté :$$TH = \\dfrac{1{,}50 + 1{,}51}{0{,}1} = 30{,}1\\ \\text{°f}$$L\'eau est dure. Un adoucisseur est utile, car elle entartrerait les équipements de chauffage de l\'eau.',
        '<strong>2.</strong> La dureté du mélange vient seulement de l\'eau non traitée :$$\\dfrac{7}{30{,}1} = 0{,}23$$Environ 23 % de l\'eau contourne la résine.',
        '<strong>3.</strong> Une eau sans calcium ni magnésium favorise la corrosion des tubes métalliques. La dureté résiduelle de 7 °f limite ce risque, tout en réduisant fortement l\'entartrage.'
      ]
    }
  ],

  probleme: {
    context: 'Un immeuble de 10 logements compte 2,3 occupants par logement en moyenne. Chaque occupant utilise 110 L d\'eau adoucie par jour. L\'eau de ville est à 32 °f et doit être distribuée à 8 °f.<br/><br/>Le cahier des charges demande une autonomie d\'au moins 12 jours. La résine a un pouvoir d\'échange de 5 °f·m³/L. Les appareils disponibles contiennent 100, 150 ou 200 L de résine.<br/><br/>1 °f·m³ correspond à 0,1 mol d\'ions calcium et magnésium. La masse molaire du sel est de 58,5 g/mol.',
    tasks: [
      'Calculer la consommation journalière d\'eau adoucie.',
      'Calculer le volume de résine nécessaire et choisir un appareil.',
      'Calculer l\'autonomie réelle de l\'appareil choisi, puis la part d\'eau qui contourne la résine.',
      'Calculer la masse théorique de sel pour une régénération complète.',
      'Citer trois points à vérifier à l\'installation.'
    ],
    solutions: [
      'Nombre d\'occupants :$$10 \\times 2{,}3 = 23$$Consommation journalière :$$23 \\times 110 = 2530\\ \\text{L} = 2{,}53\\ \\text{m}^3$$',
      'Dureté à retenir en 12 jours :$$(32 - 8) \\times 2{,}53 \\times 12 = 729\\ \\text{°f·m}^3$$Volume de résine :$$V = \\dfrac{729}{5} = 146\\ \\text{L}$$On choisit l\'appareil de 150 L.',
      'Autonomie réelle :$$\\begin{aligned} C &= 150 \\times 5 = 750\\ \\text{°f·m}^3 \\\\[4pt] t &= \\dfrac{750}{(32 - 8) \\times 2{,}53} = 12{,}4\\ \\text{jours} \\end{aligned}$$Part d\'eau non traitée :$$\\dfrac{8}{32} = 0{,}25\\ \\text{, soit } 25\\ \\%$$',
      'Ions calcium et magnésium retenus :$$750 \\times 0{,}1 = 75\\ \\text{mol}$$Il faut deux fois plus d\'ions sodium :$$\\begin{aligned} m &= 2 \\times 75 \\times 58{,}5 \\\\[4pt] m &= 8775\\ \\text{g} \\approx 8{,}8\\ \\text{kg} \\end{aligned}$$La consommation réelle sera plus élevée.',
      'Une réponse possible :<br/><br/>• une protection contre les retours d\'eau en amont ;<br/>• une arrivée d\'eau froide non adoucie pour les occupants ;<br/>• une évacuation à l\'égout pour la saumure, avec une vanne de by-pass pour l\'entretien.'
    ],
    finalAnswer: 'L\'appareil de 150 L convient, avec une autonomie de 12,4 jours. Un quart de l\'eau contourne la résine pour garder 8 °f. Il faut au moins 8,8 kg de sel par régénération. En oubliant la dureté résiduelle, on aurait calculé 194 L et choisi à tort l\'appareil de 200 L.'
  }
});
