/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-a8-combustion.js
   Génie climatique : combustion et rendement des chaudières
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-a8-combustion',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Combustion et rendement des chaudières',
  subtitle: 'Air nécessaire, PCI, PCS et condensation',
  keywords: ['Combustion', 'PCI', 'PCS', 'Rendement', 'Chaudière à condensation', 'Excès d\'air', 'Monoxyde de carbone'],

  cours: {
    intro: 'Le brûleur d\'une chaudière mélange un combustible et de l\'air, puis l\'enflamme. La chaleur des fumées chauffe l\'eau du circuit.<br/><br/>Lors de l\'entretien, le technicien vérifie deux choses : la combustion est complète, donc sans danger, et la plus grande part de l\'énergie du combustible passe bien dans l\'eau.',
    principe: 'La combustion du gaz naturel, presque entièrement composé de méthane, s\'écrit :$$\\text{CH}_4 + 2\\,\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\,\\text{H}_2\\text{O}$$Il faut donc 2 m³ de dioxygène pour brûler 1 m³ de méthane. L\'air n\'en contient que 21 % en volume : il faut près de 10 m³ d\'air. En pratique, on en apporte un peu plus : c\'est l\'<strong>excès d\'air</strong>.<br/><br/>Si l\'air manque, la combustion est incomplète. Elle produit du monoxyde de carbone (CO), un gaz invisible, sans odeur et mortel.<br/><br/>La combustion forme aussi de l\'eau, sous forme de vapeur dans les fumées. Cette vapeur garde une part de l\'énergie. Une <strong>chaudière à condensation</strong> refroidit assez les fumées pour que la vapeur redevienne liquide : elle récupère cette énergie, qu\'une chaudière classique rejette par le conduit.',
    diagram: {
      title: 'Pourquoi un rendement peut dépasser 100 % sur PCI',
      svg: `
        <svg viewBox="0 0 360 236" role="img" aria-labelledby="cb-t cb-d">
          <title id="cb-t">Énergie du gaz naturel et énergie utile de deux chaudières, avec le PCI pour référence</title>
          <desc id="cb-d">Quatre barres horizontales. Le PCI sert de référence et vaut 100 %. Le PCS vaut 111 %. Une chaudière classique fournit 90 %. Une chaudière à condensation fournit 105 %, entre le PCI et le PCS.</desc>
          <path class="pointille" d="M260 26V218M286 26V218"/>
          <path class="axe" d="M20 26V222"/>
          <path class="trait-doux" d="M20 52H260V66H20"/>
          <path class="trait-doux" d="M20 100H286V114H20"/>
          <path class="trait" d="M20 148H236V162H20"/>
          <path class="chaud" d="M20 196H272V210H20"/>
          <text class="texte" x="28" y="45" font-size="13">PCI du gaz : la référence</text>
          <text class="texte" x="28" y="93" font-size="13">PCS du gaz</text>
          <text class="texte" x="28" y="141" font-size="13">Chaudière classique : 90 %</text>
          <text class="texte" x="28" y="189" font-size="13">À condensation : 105 %</text>
          <text class="texte-doux" x="248" y="18" font-size="13" text-anchor="middle">100 %</text>
          <text class="texte-doux" x="300" y="18" font-size="13" text-anchor="middle">111 %</text>
        </svg>`,
      caption: 'Une chaudière à condensation dépasse le PCI, mais jamais le PCS : elle ne crée pas d\'énergie.'
    },
    definitions: [
      { term: 'PCI', def: 'Pouvoir calorifique inférieur : chaleur libérée par la combustion complète d\'une unité de combustible, quand l\'eau formée reste à l\'état de vapeur.' },
      { term: 'PCS', def: 'Pouvoir calorifique supérieur : même chaleur, avec en plus celle que libère la vapeur d\'eau en se condensant. Pour le gaz naturel, le PCS vaut environ 1,11 fois le PCI.' },
      { term: 'Excès d\'air', def: 'Air apporté en plus de l\'air strictement nécessaire. Trop faible, il laisse se former du CO. Trop fort, il refroidit la flamme et emporte de la chaleur par le conduit.' },
      { term: 'Rendement utile $\\eta$', def: 'Puissance reçue par l\'eau, divisée par la puissance apportée par le combustible. Il s\'exprime le plus souvent sur PCI.' },
      { term: 'Point de rosée des fumées', def: 'Température sous laquelle la vapeur d\'eau des fumées se condense, soit environ 55 °C pour le gaz naturel. L\'eau qui revient à la chaudière doit être plus froide pour que la condensation ait lieu.' },
      { term: 'Condensats', def: 'Eau liquide issue de la condensation des fumées. Elle est acide : l\'évacuation doit être prévue avec des matériaux adaptés.' }
    ],
    formulas: [
      { tex: 'P_{\\text{comb}} = q_v \\times \\text{PCI}', legende: '$P_{\\text{comb}}$ : puissance apportée par le combustible (kW)<br/>$q_v$ : débit de gaz (m³/h)<br/>$\\text{PCI}$ : en kWh/m³<br/>Pour un combustible pesé, utiliser le débit en kg/h et le PCI en kWh/kg.' },
      { tex: '\\eta = \\dfrac{P_{\\text{u}}}{P_{\\text{comb}}}', legende: '$\\eta$ : rendement utile, sans unité ou en %<br/>$P_{\\text{u}}$ : puissance reçue par l\'eau (kW)' },
      { tex: 'V_{\\text{air}} = \\dfrac{2 \\times V_{\\text{CH}_4}}{0{,}21} \\times (1 + e)', legende: '$V_{\\text{air}}$, $V_{\\text{CH}_4}$ : volumes d\'air et de méthane, aux mêmes conditions (m³)<br/>$e$ : excès d\'air (0,20 pour 20 %)' }
    ],
    method: {
      title: 'Calculer le rendement d\'une chaudière',
      steps: [
        'Mesurer la consommation de combustible pendant une durée connue, puis en déduire le débit horaire.',
        'Relever le PCI et vérifier que son unité va avec celle du débit : kWh/m³ avec des m³/h, kWh/kg avec des kg/h.',
        'Calculer la puissance apportée par le combustible.',
        'Relever la puissance reçue par l\'eau, puis diviser par la puissance du combustible.',
        'Contrôler l\'ordre de grandeur : un rendement sur PCI supérieur à 100 % n\'est possible qu\'avec la condensation.'
      ]
    },
    example: {
      statement: 'La chaudière au gaz d\'une crèche consomme 2 m³/h de gaz, de PCI 10 kWh/m³. L\'eau du circuit reçoit 18 kW.<br/><br/>Calculer le rendement de la chaudière, puis l\'air à apporter avec un excès d\'air de 20 %. On assimile le gaz à du méthane.',
      steps: [
        'Puissance apportée par le gaz :$$\\begin{aligned} P_{\\text{comb}} &= q_v \\times \\text{PCI} \\\\[4pt] P_{\\text{comb}} &= 2 \\times 10 = 20\\ \\text{kW} \\end{aligned}$$',
        'Rendement sur PCI :$$\\eta = \\dfrac{P_{\\text{u}}}{P_{\\text{comb}}} = \\dfrac{18}{20} = 0{,}90$$',
        'Air strictement nécessaire :$$\\dfrac{2 \\times 2}{0{,}21} = 19{,}0\\ \\text{m}^3\\text{/h}$$',
        'Avec 20 % d\'excès d\'air :$$19{,}0 \\times 1{,}20 = 22{,}8\\ \\text{m}^3\\text{/h}$$'
      ],
      answer: 'Le rendement est de 90 % sur PCI. La chaudière a besoin d\'environ 23 m³/h d\'air : le local doit donc rester ventilé.'
    },
    piege: '<strong>Croire qu\'un rendement de 105 % est impossible.</strong> Ce rendement est calculé sur le PCI, qui ne compte pas la chaleur de condensation de la vapeur d\'eau.<br/><br/>Rapporté au PCS, il devient 105 divisé par 1,11, soit environ 95 %. Aucune énergie n\'est créée. Avant de comparer deux chaudières, vérifie que leurs rendements utilisent la même référence.',
    recap: [
      'Brûler 1 m³ de méthane demande environ 9,5 m³ d\'air, sans excès.',
      'Un manque d\'air produit du monoxyde de carbone, qui est mortel.',
      'Le PCS compte la chaleur de condensation de l\'eau des fumées, le PCI ne la compte pas.',
      'Une chaudière à condensation ne condense que si l\'eau de retour est assez froide.',
      'Le rendement est la puissance reçue par l\'eau, divisée par la puissance du combustible.'
    ]
  },

  quiz: [
    {
      q: 'Quelle énergie supplémentaire le PCS compte-t-il par rapport au PCI ?',
      options: [
        'La chaleur transmise à l\'eau du circuit de chauffage',
        'La chaleur libérée par la vapeur d\'eau qui se condense',
        'La chaleur perdue par les parois de la chaudière',
        'La chaleur apportée par l\'excès d\'air du brûleur'
      ],
      answer: 1,
      correction: 'La combustion forme de la vapeur d\'eau. En redevenant liquide, cette vapeur libère de la chaleur : le PCS la compte, le PCI non. Les pertes par les parois dépendent de la chaudière, pas du combustible.'
    },
    {
      q: 'Une chaudière consomme 4 m³/h de gaz de PCI 10 kWh/m³ et fournit 36 kW à l\'eau. Quel est son rendement ?',
      options: ['111 %', '36 %', '90 %', '40 %'],
      answer: 2,
      correction: 'Le gaz apporte 4 × 10 = 40 kW :$$\\eta = \\dfrac{36}{40} = 0{,}90$$La valeur 111 % vient du rapport inversé.'
    },
    {
      q: 'Pourquoi une combustion avec trop peu d\'air est-elle dangereuse ?',
      options: [
        'Elle produit du monoxyde de carbone, un gaz toxique',
        'Elle produit trop de vapeur d\'eau dans le local',
        'Elle augmente la pression de l\'eau du circuit',
        'Elle rejette de l\'azote pur dans la chaufferie'
      ],
      answer: 0,
      correction: 'Sans assez de dioxygène, le carbone ne s\'oxyde pas complètement et forme du CO. Ce gaz n\'a ni couleur ni odeur : seul un détecteur ou un analyseur le signale.'
    },
    {
      q: 'Une chaudière à condensation alimente des radiateurs avec un retour à 65 °C. Que se passe-t-il ?',
      options: [
        'Elle condense davantage, car l\'eau est très chaude',
        'Elle condense autant qu\'avec un retour à 35 °C',
        'Elle s\'arrête, car le retour est trop chaud',
        'Elle ne condense pas, comme une chaudière classique'
      ],
      answer: 3,
      correction: 'Les fumées ne peuvent pas descendre sous la température de l\'eau de retour. À 65 °C, elles restent au-dessus de leur point de rosée, proche de 55 °C : la vapeur ne se condense pas. La chaudière fonctionne, mais sans son avantage.'
    },
    {
      q: 'Combien de dioxygène faut-il pour brûler complètement 5 m³ de méthane ?',
      options: ['5 m³', '10 m³', '2,5 m³', '47,6 m³'],
      answer: 1,
      correction: 'L\'équation donne 2 molécules de dioxygène pour 1 de méthane, donc 2 volumes pour 1. La valeur 47,6 m³ est le volume d\'air, qui ne contient que 21 % de dioxygène.'
    },
    {
      q: 'Lors d\'un réglage, l\'excès d\'air est beaucoup trop grand. Quel est l\'effet principal ?',
      options: [
        'Le combustible ne brûle plus entièrement, faute de dioxygène',
        'Le pouvoir calorifique du gaz diminue fortement',
        'Les fumées emportent plus de chaleur dans le conduit',
        'La chaudière condense mieux et son rendement augmente'
      ],
      answer: 2,
      correction: 'L\'air en trop est chauffé puis rejeté : il emporte de la chaleur et le rendement baisse. Le manque de dioxygène correspond au cas contraire. Le PCI, lui, ne dépend que du combustible.'
    },
    {
      q: 'Une chaudière à condensation affiche 107 % sur PCI. Quel est son rendement sur PCS, avec un PCS égal à 1,11 fois le PCI ?',
      options: ['Environ 96 %', 'Environ 107 %', 'Environ 119 %', 'Environ 89 %'],
      answer: 0,
      correction: 'L\'énergie utile est la même, mais on la compare à une référence plus grande :$$\\dfrac{107}{1{,}11} = 96\\ \\%$$Multiplier par 1,11 donne 119 %, une valeur impossible sur PCS.'
    },
    {
      q: 'Un brûleur au fioul consomme 3 kg/h. Le PCI du fioul est de 11,8 kWh/kg. Quelle puissance apporte le combustible ?',
      options: ['3,9 kW', '11,8 kW', '14,8 kW', '35,4 kW'],
      answer: 3,
      correction: 'On multiplie le débit par le PCI : 3 × 11,8 = 35,4 kW. Les kilogrammes se simplifient et il reste des kWh par heure, donc des kW. La valeur 3,9 vient d\'une division.'
    }
  ],

  exercices: [
    {
      titre: 'Consommation d\'une chaudière',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'La chaudière au gaz d\'un gymnase', p: [60, 160], pci: 10, u: 'm³/h', ut: 'm}^3\\text{/h', uc: 'kWh/m³', c: 'Le gaz livré', q: 'q_v' },
          { t: 'La chaudière à granulés de bois d\'une école rurale', p: [30, 90], pci: 4.8, u: 'kg/h', ut: 'kg/h', uc: 'kWh/kg', c: 'Le bois livré', q: 'q_m' },
          { t: 'La chaudière au fioul d\'un ancien atelier', p: [35, 100], pci: 11.8, u: 'kg/h', ut: 'kg/h', uc: 'kWh/kg', c: 'Le fioul livré', q: 'q_m' }
        ]);
        const p = 5 * rand(lieu.p[0] / 5, lieu.p[1] / 5), eta = rand(82, 92);
        const pc = parseFloat((p / eta * 100).toFixed(1));
        const r = parseFloat((pc / lieu.pci).toFixed(1));
        const dp = lieu.pci === 10 ? 0 : 1;
        return {
          statement: `${lieu.t} doit fournir ${p} kW à l'eau du chauffage. Son rendement est de ${eta} % sur PCI. ${lieu.c} a un PCI de ${nb(lieu.pci, dp)} ${lieu.uc}.<br/><br/>Le gestionnaire veut prévoir la consommation à pleine puissance.<br/><br/><strong>Quel est le débit de combustible, en ${lieu.u}, arrondi au dixième ?</strong>`,
          answer: r, tolerance: Math.max(0.1, 0.01 * r), unit: lieu.u,
          pieges: [p * eta / 100 / lieu.pci, p / lieu.pci],
          hint: 'La chaudière perd une partie de l\'énergie : le combustible doit donc apporter plus que la puissance utile. Calcule d\'abord cette puissance.',
          solution: [
            `Puissance que le combustible doit apporter :$$\\begin{aligned} P_{\\text{comb}} &= \\dfrac{P_{\\text{u}}}{\\eta} \\\\[8pt] P_{\\text{comb}} &= \\dfrac{${p}}{${fr(eta / 100, 2)}} = ${fr(pc, 1)}\\ \\text{kW} \\end{aligned}$$`,
            `Débit de combustible :$$\\begin{aligned} ${lieu.q} &= \\dfrac{P_{\\text{comb}}}{\\text{PCI}} \\\\[8pt] ${lieu.q} &= \\dfrac{${fr(pc, 1)}}{${fr(lieu.pci, dp)}} = ${fr(r, 1)}\\ \\text{${lieu.ut}} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Rendement mesuré au compteur de gaz',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'une chaudière classique dans une boulangerie', q: [30, 60], e: [84, 93] },
          { t: 'une chaudière à condensation dans une maison de quartier', q: [25, 70], e: [103, 108] },
          { t: 'une chaudière à condensation mal réglée dans une salle des fêtes', q: [40, 90], e: [90, 96] }
        ]);
        const mn = pick([5, 6, 10, 12]);
        const v = rand(...lieu.q) / 10 * mn / 60;
        const vol = parseFloat(v.toFixed(2));
        const qv = parseFloat((vol * 60 / mn).toFixed(2));
        const pc = parseFloat((qv * 10).toFixed(1));
        const pu = parseFloat((pc * rand(...lieu.e) / 100).toFixed(1));
        const eta = Math.round(pu / pc * 100);
        return {
          statement: `Mathis contrôle ${lieu.t}. En ${mn} minutes, le compteur de gaz avance de ${nb(vol, 2)} m³. Pendant ce temps, le compteur de chaleur indique que l'eau reçoit ${nb(pu, 1)} kW.<br/><br/>Le PCI du gaz est de 10 kWh/m³. Mathis doit inscrire le rendement dans le carnet de la chaufferie.<br/><br/><strong>Quel est le rendement sur PCI, en %, arrondi à l'unité ?</strong>`,
          answer: eta, tolerance: 0.8, unit: '%',
          pieges: [pc / pu * 100, pu / (pc * 1.11) * 100],
          hint: `Ramène d'abord le volume de gaz à une heure : une heure contient ${60 / mn} fois ${mn} minutes.`,
          solution: [
            `Débit horaire de gaz :$$q_v = ${fr(vol, 2)} \\times \\dfrac{60}{${mn}} = ${fr(qv, 2)}\\ \\text{m}^3\\text{/h}$$`,
            `Puissance apportée par le gaz :$$P_{\\text{comb}} = ${fr(qv, 2)} \\times 10 = ${fr(pc, 1)}\\ \\text{kW}$$`,
            `Rendement sur PCI :$$\\begin{aligned} \\eta &= \\dfrac{P_{\\text{u}}}{P_{\\text{comb}}} \\\\[8pt] \\eta &= \\dfrac{${fr(pu, 1)}}{${fr(pc, 1)}} \\times 100 = ${eta}\\ \\% \\end{aligned}$$`,
            eta > 100
              ? 'Ce rendement dépasse 100 % sur PCI : la chaudière récupère bien la chaleur de condensation.'
              : 'Ce rendement est inférieur à 100 % : une part de la chaleur part dans les fumées et par les parois.'
          ]
        };
      }
    },
    {
      titre: 'Air nécessaire à un brûleur',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'la chaudière d\'un immeuble de logements', q: [15, 40] },
          { t: 'la chaudière d\'un hôpital', q: [50, 95] },
          { t: 'la chaudière d\'une petite résidence', q: [5, 14] }
        ]);
        const q = rand(...lieu.q), e = 5 * rand(2, 6);
        const th = parseFloat((2 * q / 0.21).toFixed(1));
        const r = Math.round(th * (1 + e / 100));
        return {
          statement: `Un technicien règle le brûleur de ${lieu.t}. Il brûle ${q} m³/h de gaz naturel, assimilé à du méthane. L'air contient 21 % de dioxygène en volume. L'excès d'air conseillé pour ce brûleur est de ${e} %.<br/><br/>Le technicien vérifie ensuite que les grilles de ventilation de la chaufferie laissent passer assez d'air.<br/><br/><strong>Quel débit d'air faut-il au brûleur, en m³/h, arrondi à l'unité ?</strong>`,
          answer: r, tolerance: Math.max(1, 0.01 * r), unit: 'm³/h',
          pieges: [2 * q / 0.21, 2 * q * (1 + e / 100), q / 0.21 * (1 + e / 100)],
          hint: 'Un volume de méthane demande deux volumes de dioxygène. Passe ensuite du dioxygène à l\'air, puis ajoute l\'excès.',
          solution: [
            `Dioxygène nécessaire :$$2 \\times ${q} = ${2 * q}\\ \\text{m}^3\\text{/h}$$`,
            `Air strictement nécessaire :$$\\dfrac{${2 * q}}{0{,}21} = ${fr(th, 1)}\\ \\text{m}^3\\text{/h}$$`,
            `Avec ${e} % d'excès d'air :$$${fr(th, 1)} \\times ${fr(1 + e / 100, 2)} = ${r}\\ \\text{m}^3\\text{/h}$$`
          ]
        };
      }
    },
    {
      titre: 'La chaleur cachée dans les fumées d\'un lycée',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'Un lycée remplace son ancienne chaudière par une chaudière à condensation. Le proviseur demande ce que la condensation apporte.<br/><br/>La combustion du méthane s\'écrit CH₄ + 2 O₂ → CO₂ + 2 H₂O. Les masses molaires sont de 16 g/mol pour le méthane et de 18 g/mol pour l\'eau. La condensation de 1 kg de vapeur d\'eau libère 2 260 kJ. Le PCI du méthane est de 50 000 kJ/kg.<br/><br/><strong>1. Montre que la combustion de 1 kg de méthane forme 2,25 kg d\'eau.<br/>2. Calcule l\'énergie libérée si toute cette eau se condense.<br/>3. Compare cette énergie au PCI.<br/>4. Pourquoi l\'installation doit-elle fonctionner avec de l\'eau de retour peu chaude ?</strong>',
      correction: [
        '<strong>1.</strong> Une mole de méthane, soit 16 g, forme deux moles d\'eau, soit 36 g. Pour 1 kg de méthane :$$m = \\dfrac{36}{16} = 2{,}25\\ \\text{kg}$$',
        '<strong>2.</strong> Énergie de condensation :$$\\begin{aligned} Q &= m \\times L \\\\[4pt] Q &= 2{,}25 \\times 2260 \\\\[4pt] Q &= 5085\\ \\text{kJ} \\end{aligned}$$',
        '<strong>3.</strong> Part du PCI :$$\\dfrac{5085}{50000} = 0{,}10$$La condensation peut apporter environ 10 % d\'énergie en plus. C\'est l\'écart entre le PCI et le PCS.',
        '<strong>4.</strong> La vapeur se condense seulement si les fumées descendent sous leur point de rosée, proche de 55 °C. C\'est l\'eau de retour qui les refroidit : elle doit être nettement plus froide que 55 °C.'
      ]
    },
    {
      titre: 'L\'air de la chaufferie d\'un musée',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2024',
      enonce: 'La chaudière d\'un musée brûle du méthane. La combustion libère 830 kW, jour et nuit, pendant 210 jours. La combustion de 1 kg de méthane libère 52 MJ.<br/><br/>Masse molaire du méthane : 16 g/mol. Volume d\'une mole de gaz : 24 L. On prend 20 % de dioxygène dans l\'air.<br/><br/>Un agent propose de boucher une grille d\'aération de la chaufferie, car il y fait froid.<br/><br/><strong>1. Calcule l\'énergie libérée pendant la saison, puis la masse de méthane brûlée.<br/>2. Calcule le débit d\'air nécessaire à la combustion, en m³/h.<br/>3. Que réponds-tu à l\'agent ?</strong>',
      correction: [
        '<strong>1.</strong> La saison dure 210 × 24 = 5 040 h, soit 1,81 × 10⁷ s.$$\\begin{aligned} Q &= P \\times t \\\\[4pt] Q &= 830 \\times 10^{3} \\times 1{,}81 \\times 10^{7} \\\\[4pt] Q &= 1{,}50 \\times 10^{13}\\ \\text{J} \\end{aligned}$$Masse de méthane :$$m = \\dfrac{1{,}50 \\times 10^{13}}{52 \\times 10^{6}} = 2{,}88 \\times 10^{5}\\ \\text{kg}$$Le musée brûle environ 288 t de méthane.',
        '<strong>2.</strong> Quantité de méthane :$$n = \\dfrac{2{,}88 \\times 10^{8}}{16} = 1{,}80 \\times 10^{7}\\ \\text{mol}$$Il faut deux fois plus de dioxygène, soit 3,60 × 10⁷ mol. Son volume est :$$3{,}60 \\times 10^{7} \\times 0{,}024 = 8{,}64 \\times 10^{5}\\ \\text{m}^3$$Volume d\'air, puis débit :$$\\begin{aligned} V_{\\text{air}} &= \\dfrac{8{,}64 \\times 10^{5}}{0{,}20} \\\\[8pt] V_{\\text{air}} &= 4{,}32 \\times 10^{6}\\ \\text{m}^3 \\\\[8pt] q_v &= \\dfrac{4{,}32 \\times 10^{6}}{5040} = 857\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
        '<strong>3.</strong> Il ne faut jamais boucher cette grille. Le brûleur consomme près de 860 m³ d\'air par heure.<br/><br/>Si l\'air manque, la combustion devient incomplète et produit du monoxyde de carbone, un gaz mortel que l\'on ne sent pas. Le rendement baisse aussi.'
      ]
    }
  ],

  probleme: {
    context: 'Une copropriété consomme 120 000 kWh de chaleur par an pour son chauffage. Sa vieille chaudière au gaz doit être remplacée.<br/><br/><strong>Chaudière A</strong>, classique : pendant l\'essai, elle consomme 3 m³/h de gaz et fournit 27 kW.<br/><strong>Chaudière B</strong>, à condensation : elle consomme aussi 3 m³/h et fournit 31,5 kW. Elle coûte 6 000 € de plus.<br/><br/>Le PCI du gaz est de 10 kWh/m³. Le gaz est facturé 0,09 € par kWh PCI, et sa combustion rejette 0,20 kg de CO₂ par kWh PCI.',
    tasks: [
      'Calculer le rendement sur PCI de chaque chaudière.',
      'Expliquer pourquoi le rendement de la chaudière B est possible.',
      'Calculer la consommation annuelle de gaz avec chaque chaudière, en kWh PCI.',
      'Calculer l\'économie annuelle, le temps de retour et les émissions de CO₂ évitées.',
      'Les radiateurs fonctionnent aujourd\'hui avec un retour à 65 °C. Dire ce que cela change.'
    ],
    solutions: [
      'Dans les deux cas, le gaz apporte :$$P_{\\text{comb}} = 3 \\times 10 = 30\\ \\text{kW}$$Rendements :$$\\begin{aligned} \\eta_{\\text{A}} &= \\dfrac{27}{30} = 0{,}90 \\\\[8pt] \\eta_{\\text{B}} &= \\dfrac{31{,}5}{30} = 1{,}05 \\end{aligned}$$La chaudière A atteint 90 %, la chaudière B 105 %.',
      'Le PCI ne compte pas la chaleur que libère la vapeur d\'eau en se condensant. La chaudière B en récupère une partie, d\'où un rendement supérieur à 100 % sur PCI. Sur PCS, il est d\'environ 95 %.',
      'Consommations annuelles :$$\\begin{aligned} E_{\\text{A}} &= \\dfrac{120000}{0{,}90} = 133333\\ \\text{kWh} \\\\[8pt] E_{\\text{B}} &= \\dfrac{120000}{1{,}05} = 114286\\ \\text{kWh} \\end{aligned}$$',
      'Énergie économisée :$$133333 - 114286 = 19047\\ \\text{kWh}$$Économie et temps de retour :$$\\begin{aligned} 19047 \\times 0{,}09 &= 1714\\ \\text{€ par an} \\\\[8pt] \\dfrac{6000}{1714} &= 3{,}5\\ \\text{ans} \\end{aligned}$$Émissions évitées :$$19047 \\times 0{,}20 = 3809\\ \\text{kg}$$Soit environ 3,8 t de CO₂ par an.',
      'Avec un retour à 65 °C, les fumées restent au-dessus de leur point de rosée, proche de 55 °C. La chaudière B ne condense pas et son rendement est proche de celui de la chaudière A.<br/><br/>Il faut baisser la température de l\'eau, par exemple avec une loi d\'eau, et vérifier que les radiateurs suffisent toujours.'
    ],
    finalAnswer: 'La chaudière B est la plus intéressante : 1 714 € d\'économie par an, soit un surcoût remboursé en 3,5 ans environ. Ce résultat suppose qu\'elle condense toute l\'année. Il faut donc abaisser la température de retour du circuit.'
  }
});
