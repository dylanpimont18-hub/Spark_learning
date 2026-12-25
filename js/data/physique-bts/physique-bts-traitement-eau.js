/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-traitement-eau.js
   Physique-chimie : analyse de l'eau, dureté, alcalinité, adoucissement
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-traitement-eau',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Analyse et traitement de l\'eau',
  subtitle: 'Dureté, alcalinité, adoucissement et déminéralisation',
  keywords: ['Titre hydrotimétrique (TH)', 'Titre alcalimétrique complet (TAC)', 'Calcaire', 'Résine échangeuse d\'ions', 'Régénération', 'Eau déminéralisée'],

  cours: {
    intro: 'Dans un hôtel, la production d\'eau chaude faiblit d\'année en année. L\'échangeur est couvert de tartre : quelques millimètres de calcaire suffisent à freiner le passage de la chaleur.<br/><br/>L\'analyse de l\'eau aurait permis de le prévoir. Elle donne aussi le bon réglage de l\'adoucisseur, car une eau trop douce pose un autre problème : elle attaque les tubes.',
    principe: '<strong>La dureté.</strong> Une eau dure contient beaucoup d\'ions calcium Ca²⁺ et magnésium Mg²⁺. On la mesure avec le titre hydrotimétrique, ou TH, en degrés français (°f).<br/><br/><strong>L\'alcalinité.</strong> L\'eau contient aussi des ions hydrogénocarbonate HCO₃⁻. On les mesure avec le titre alcalimétrique complet, ou TAC. Quand on chauffe l\'eau, ces ions se combinent au calcium et forment du calcaire CaCO₃, qui se dépose. Il faut donc du calcium <em>et</em> des hydrogénocarbonates pour entartrer.<br/><br/><strong>L\'adoucissement.</strong> L\'eau traverse des billes de résine chargées en ions sodium Na⁺. La résine capte chaque ion Ca²⁺ ou Mg²⁺ et libère 2 ions Na⁺ : la charge électrique est la même avant et après. Quand la résine est saturée, on la rince avec une eau très salée : c\'est la régénération, qui remet des ions Na⁺ sur les billes.<br/><br/><strong>Le bon réglage.</strong> Une eau totalement adoucie ne laisse plus se former la fine couche de calcaire qui protège les tubes, et elle favorise la corrosion. On mélange donc de l\'eau brute à l\'eau adoucie pour garder une dureté modérée.',
    diagram: {
      title: 'L\'échange d\'ions dans un adoucisseur',
      svg: `
        <svg viewBox="0 0 360 270" role="img" aria-labelledby="te-ad-t te-ad-d">
          <title id="te-ad-t">Principe d'un adoucisseur à résine échangeuse d'ions</title>
          <desc id="te-ad-d">À gauche, une colonne remplie de billes de résine : l'eau dure entre en haut, l'eau adoucie sort en bas. À droite, une bille agrandie : un ion calcium arrive sur la bille, deux ions sodium la quittent.</desc>
          <path class="trait" d="M40 66Q40 50 56 50H104Q120 50 120 66V204Q120 220 104 220H56Q40 220 40 204Z"/>
          <path class="froid" d="M80 24V48M75.500 41L80 49L84.500 41M80 222V246M75.500 239L80 247L84.500 239"/>
          <circle class="trait-doux" cx="56" cy="84" r="7"/><circle class="trait-doux" cx="80" cy="80" r="7"/><circle class="trait-doux" cx="104" cy="85" r="7"/>
          <circle class="trait-doux" cx="66" cy="104" r="7"/><circle class="trait-doux" cx="92" cy="104" r="7"/>
          <circle class="trait-doux" cx="55" cy="125" r="7"/><circle class="trait-doux" cx="80" cy="126" r="7"/><circle class="trait-doux" cx="105" cy="124" r="7"/>
          <circle class="trait-doux" cx="66" cy="147" r="7"/><circle class="trait-doux" cx="92" cy="147" r="7"/>
          <circle class="trait-doux" cx="55" cy="168" r="7"/><circle class="trait-doux" cx="80" cy="169" r="7"/><circle class="trait-doux" cx="105" cy="167" r="7"/>
          <circle class="trait-doux" cx="66" cy="190" r="7"/><circle class="trait-doux" cx="92" cy="190" r="7"/>
          <text class="texte" x="94" y="34" font-size="13">Eau dure : Ca²⁺, Mg²⁺</text>
          <text class="texte" x="94" y="246" font-size="13">Eau adoucie : Na⁺</text>
          <path class="pointille" d="M112 124L212 104M112 124L212 172"/>
          <circle class="trait" cx="246" cy="138" r="42"/>
          <text class="texte" x="246" y="134" font-size="13" text-anchor="middle">Bille de</text>
          <text class="texte" x="246" y="151" font-size="13" text-anchor="middle">résine</text>
          <path class="chaud" d="M318 88L284 113M287.500 104.500L283 114L293.500 112"/>
          <path class="froid" d="M284 163L318 188M308.500 187L319 189L314.500 179.500"/>
          <text class="texte" x="330" y="80" font-size="13" text-anchor="middle">1 Ca²⁺</text>
          <text class="texte" x="328" y="206" font-size="13" text-anchor="middle">2 Na⁺</text>
        </svg>`,
      caption: 'Chaque ion Ca²⁺ ou Mg²⁺ capté par la résine est remplacé par deux ions Na⁺ : la charge électrique de l\'eau reste nulle.'
    },
    diagrams: [
      {
        title: 'Quelle forme prend le carbonate selon le pH ?',
        svg: `
          <svg viewBox="0 0 360 150" role="img" aria-labelledby="te-ph-t te-ph-d">
            <title id="te-ph-t">Diagramme de prédominance du dioxyde de carbone, de l'hydrogénocarbonate et du carbonate</title>
            <desc id="te-ph-d">Sur un axe de pH, le dioxyde de carbone dissous domine en dessous de 6,4, l'ion hydrogénocarbonate entre 6,4 et 10,3, l'ion carbonate au-dessus de 10,3. En dessous de pH 8,3, il n'y a pratiquement plus de carbonate et le TA est nul.</desc>
            <path class="axe" d="M16 74H348M340 69.500L349 74L340 78.500"/>
            <path class="trait" d="M112 24V84M244 24V84"/>
            <path class="pointille" d="M176 54V110"/>
            <text class="texte" x="60" y="42" font-size="13" text-anchor="middle">CO₂ dissous</text>
            <text class="texte" x="178" y="42" font-size="13" text-anchor="middle">HCO₃⁻</text>
            <text class="texte" x="294" y="42" font-size="13" text-anchor="middle">CO₃²⁻</text>
            <text class="texte" x="112" y="100" font-size="13" text-anchor="middle">6,4</text>
            <text class="texte" x="244" y="100" font-size="13" text-anchor="middle">10,3</text>
            <text class="texte-doux" x="348" y="98" font-size="13" text-anchor="end">pH</text>
            <text class="accent" x="176" y="128" font-size="13" text-anchor="middle">Sous pH 8,3 : TA = 0</text>
          </svg>`,
        caption: 'L\'eau de ville a souvent un pH compris entre 7 et 8 : l\'ion hydrogénocarbonate y domine, et le TAC le mesure.'
      }
    ],
    definitions: [
      { term: 'Titre hydrotimétrique (TH)', def: 'Mesure de la dureté, due aux ions Ca²⁺ et Mg²⁺. 1 °f correspond à $1{,}0 \\times 10^{-4}$ mol/L de ces ions réunis.' },
      { term: 'Titre alcalimétrique (TA)', def: 'Quantité d\'acide nécessaire pour ramener l\'eau à pH 8,3. Il mesure les ions hydroxyde HO⁻ et la moitié des carbonates CO₃²⁻. Il est nul si le pH de l\'eau est inférieur à 8,3.' },
      { term: 'Titre alcalimétrique complet (TAC)', def: 'Quantité d\'acide nécessaire pour neutraliser tous les ions HO⁻, CO₃²⁻ et HCO₃⁻. Si le pH est inférieur à 8,3, il mesure les seuls ions HCO₃⁻. 1 °f correspond alors à $2{,}0 \\times 10^{-4}$ mol/L, soit 12,2 mg/L.' },
      { term: 'Eau adoucie', def: 'Eau dont les ions Ca²⁺ et Mg²⁺ ont été remplacés par des ions Na⁺. Elle n\'entartre plus, mais elle contient toujours des ions : sa conductivité change peu.' },
      { term: 'Eau déminéralisée', def: 'Eau dont presque tous les ions ont été retirés, positifs et négatifs, par deux types de résine ou par osmose inverse. Elle conduit très peu le courant.' },
      { term: 'Dégazage', def: 'Élimination des gaz dissous, surtout le dioxygène et le dioxyde de carbone, qui provoquent la corrosion. On chauffe l\'eau ou on abaisse sa pression.' }
    ],
    formulas: [
      { tex: '[\\text{X}] = \\dfrac{C_{\\text{m}}}{M}', legende: '$[\\text{X}]$ : concentration en quantité de matière (mol/L, ou mmol/L si $C_{\\text{m}}$ est en mg/L)<br/>$C_{\\text{m}}$ : concentration en masse (g/L ou mg/L)<br/>$M$ : masse molaire (g/mol)' },
      { tex: 'TH = 10^4 \\times \\left([\\text{Ca}^{2+}] + [\\text{Mg}^{2+}]\\right)', legende: '$TH$ en °f, concentrations en mol/L<br/>Avec des concentrations en mmol/L, on multiplie seulement par 10' },
      { tex: 'TAC = \\dfrac{[\\text{HCO}_{3}^{-}]}{2{,}0 \\times 10^{-4}}', legende: '$TAC$ en °f, concentration en mol/L<br/>Valable si le pH est inférieur à 8,3' },
      { tex: 'c_{\\text{A}} \\times V_{\\text{E}} = [\\text{HCO}_{3}^{-}] \\times V', legende: 'Dosage du TAC par un acide, à l\'équivalence<br/>$c_{\\text{A}}$ : concentration de l\'acide (mol/L)<br/>$V_{\\text{E}}$ : volume d\'acide versé<br/>$V$ : volume d\'eau dosé, dans la même unité que $V_{\\text{E}}$' },
      { tex: 'n_{\\text{NaCl}} = 2 \\times \\Delta TH \\times 10^{-4} \\times V', legende: '$n_{\\text{NaCl}}$ : quantité minimale de sel pour régénérer la résine (mol)<br/>$\\Delta TH$ : dureté retirée (°f)<br/>$V$ : volume d\'eau traité (L)' },
      { tex: 'TH_{\\text{mél}} = \\dfrac{V_1 \\times TH_1 + V_2 \\times TH_2}{V_1 + V_2}', legende: '$TH_{\\text{mél}}$ : dureté du mélange de deux eaux<br/>$V_1$, $V_2$ : volumes, ou débits, de chaque eau' }
    ],
    method: {
      title: 'De l\'analyse de l\'eau à la masse de sel',
      steps: [
        'Convertir chaque concentration en masse en concentration en quantité de matière, avec la masse molaire de l\'ion.',
        'Additionner les concentrations de Ca²⁺ et de Mg²⁺, puis calculer le TH.',
        'Comparer le TH au tableau fourni et à la valeur demandée pour l\'installation.',
        'Calculer la quantité d\'ions captés : dureté retirée × 10⁻⁴ × volume d\'eau en litres.',
        'Multiplier par 2 : la résine a libéré deux ions Na⁺ par ion capté.',
        'Convertir en masse de sel avec la masse molaire de NaCl, 58,5 g/mol.'
      ]
    },
    example: {
      statement: 'L\'eau de ville d\'un hôtel contient 90 mg/L d\'ions calcium et 14 mg/L d\'ions magnésium. Un adoucisseur ramène la dureté à 8 °f pour l\'eau chaude, soit 500 m³ par an.<br/><br/>Données : masses molaires de Ca 40,1 g/mol, de Mg 24,3 g/mol et de NaCl 58,5 g/mol.<br/><br/>Calculer le TH de l\'eau de ville, puis la masse minimale de sel à prévoir par an.',
      steps: [
        'Concentrations en quantité de matière :$$[\\text{Ca}^{2+}] = \\dfrac{90}{40{,}1} = 2{,}24\\ \\text{mmol/L}$$$$[\\text{Mg}^{2+}] = \\dfrac{14}{24{,}3} = 0{,}58\\ \\text{mmol/L}$$',
        'Titre hydrotimétrique, avec des concentrations en mmol/L :$$\\begin{aligned} TH &= 10 \\times (2{,}24 + 0{,}58) \\\\[8pt] TH &= 28{,}2\\ \\text{°f} \\end{aligned}$$',
        'Ions captés dans l\'année, pour 500 m³ = 500 000 L :$$\\begin{aligned} n &= (28{,}2 - 8) \\times 10^{-4} \\times 500000 \\\\[8pt] n &= 1010\\ \\text{mol} \\end{aligned}$$',
        'Masse de sel, avec 2 Na⁺ par ion capté :$$\\begin{aligned} m &= 2 \\times 1010 \\times 58{,}5 \\\\[8pt] m &= 118170\\ \\text{g} \\approx 118\\ \\text{kg} \\end{aligned}$$'
      ],
      answer: 'L\'eau de ville a un TH de 28,2 °f. Il faut au moins 118 kg de sel par an. La consommation réelle est plus forte, car la régénération utilise un excès de sel.'
    },
    piege: '<strong>Additionner les milligrammes de calcium et de magnésium.</strong> Dans l\'exemple, 90 + 14 = 104 mg/L ne donne pas le TH.<br/><br/>Un milligramme de magnésium contient plus d\'ions qu\'un milligramme de calcium, car l\'ion est plus léger. Il faut convertir chaque ion en mol/L avec sa propre masse molaire, puis additionner.',
    recap: [
      'La dureté (TH) vient des ions Ca²⁺ et Mg²⁺ ; le TAC mesure surtout les ions HCO₃⁻.',
      'Le calcaire se dépose surtout dans l\'eau chaude : échangeurs, ballons, résistances.',
      'Une résine d\'adoucisseur échange 1 ion Ca²⁺ ou Mg²⁺ contre 2 ions Na⁺. On la régénère avec de l\'eau salée.',
      'Une eau trop douce favorise la corrosion : on garde une dureté résiduelle par mélange avec de l\'eau brute.',
      'Adoucie ne veut pas dire déminéralisée : une eau adoucie contient toujours des ions.'
    ]
  },

  quiz: [
    {
      q: 'Quels ions sont responsables de la dureté d\'une eau ?',
      options: ['Na⁺ et Cl⁻', 'Ca²⁺ et Mg²⁺', 'HCO₃⁻ et CO₃²⁻', 'H₃O⁺ et HO⁻'],
      answer: 1,
      correction: 'Le TH compte les ions calcium et magnésium. Les ions HCO₃⁻ et CO₃²⁻ sont mesurés par le TAC : ils participent aussi au dépôt de calcaire, d\'où la confusion fréquente.'
    },
    {
      q: 'Une eau contient au total $2{,}5 \\times 10^{-3}$ mol/L d\'ions Ca²⁺ et Mg²⁺. Quel est son TH ?',
      options: ['2,5 °f', '12,5 °f', '25 °f', '250 °f'],
      answer: 2,
      correction: '$$TH = 10^4 \\times 2{,}5 \\times 10^{-3} = 25\\ \\text{°f}$$La valeur 12,5 °f vient de la règle du TAC, où 1 °f vaut $2 \\times 10^{-4}$ mol/L.'
    },
    {
      q: 'Pourquoi la résine libère-t-elle deux ions Na⁺ pour chaque ion Ca²⁺ capté ?',
      options: [
        'Pour conserver la charge électrique de l\'eau',
        'Parce que le sodium est deux fois plus léger',
        'Pour conserver le nombre total d\'ions de l\'eau',
        'Parce que le sel contient deux ions Na⁺'
      ],
      answer: 0,
      correction: 'L\'ion Ca²⁺ porte deux charges positives, l\'ion Na⁺ une seule. Il faut deux Na⁺ pour que l\'eau reste neutre. Le nombre d\'ions, lui, augmente. Le sel NaCl ne contient qu\'un ion Na⁺ pour un ion Cl⁻.'
    },
    {
      q: 'Un laboratoire a besoin d\'une eau qui conduit très peu le courant. L\'eau d\'un adoucisseur convient-elle ?',
      options: [
        'Oui, car elle ne contient plus aucun ion',
        'Oui, car le sodium ne conduit pas le courant',
        'Non, car elle contient toujours autant de calcaire',
        'Non, car elle contient des ions Na⁺ et HCO₃⁻'
      ],
      answer: 3,
      correction: 'L\'adoucisseur remplace des ions par d\'autres : l\'eau reste conductrice. Il faut une eau déminéralisée, obtenue avec des résines qui retiennent les ions positifs et négatifs, ou par osmose inverse.'
    },
    {
      q: 'Une eau de ville a un pH de 7,4. Que vaut son titre alcalimétrique TA ?',
      options: [
        'Il est nul, car le pH est inférieur à 8,3',
        'Il est égal au TAC, car l\'eau est presque neutre',
        'Il est égal au TH, car l\'eau est équilibrée',
        'Il vaut 7,4 °f, comme le pH de cette eau'
      ],
      answer: 0,
      correction: 'Le TA mesure l\'acide nécessaire pour descendre à pH 8,3. Cette eau est déjà en dessous : il n\'y a rien à verser. Elle ne contient pratiquement ni CO₃²⁻ ni HO⁻.'
    },
    {
      q: 'Pourquoi le ballon d\'eau chaude s\'entartre-t-il plus que le tube d\'eau froide qui l\'alimente ?',
      options: [
        'L\'eau chaude contient davantage de calcium que l\'eau froide',
        'L\'eau chaude circule moins vite que l\'eau froide',
        'La chaleur dissout le calcaire des tubes vers le ballon',
        'La chaleur favorise la formation du calcaire solide'
      ],
      answer: 3,
      correction: 'Quand on chauffe l\'eau, les ions Ca²⁺ et HCO₃⁻ réagissent, du CO₂ se dégage et du CaCO₃ solide se forme. De plus, le calcaire est moins soluble à chaud qu\'à froid. L\'eau qui entre est pourtant la même.'
    },
    {
      q: 'Quel est le risque d\'une eau adoucie jusqu\'à 0 °f dans des tubes métalliques ?',
      options: [
        'Un dépôt de sel qui bouche les tubes',
        'Une corrosion plus forte des tubes',
        'Un entartrage plus rapide des tubes',
        'Une ébullition à plus basse température'
      ],
      answer: 1,
      correction: 'Sans calcium, la fine couche protectrice de calcaire ne se forme plus, et le métal est attaqué plus facilement. C\'est pourquoi on garde une dureté résiduelle.'
    },
    {
      q: 'Avec quoi régénère-t-on la résine d\'un adoucisseur ?',
      options: ['De l\'acide chlorhydrique', 'De l\'eau de Javel', 'De l\'eau très salée', 'De l\'eau déminéralisée'],
      answer: 2,
      correction: 'Une solution concentrée de chlorure de sodium apporte beaucoup d\'ions Na⁺ : ils reprennent la place des ions Ca²⁺ et Mg²⁺, évacués à l\'égout. L\'acide sert aux résines de déminéralisation.'
    },
    {
      q: 'L\'eau brute est à 30 °f et l\'adoucisseur sort une eau à 0 °f. On veut 10 °f au départ du réseau. Quelle part d\'eau brute faut-il dans le mélange ?',
      options: ['10 %', '33 %', '67 %', '75 %'],
      answer: 1,
      correction: 'Seule l\'eau brute apporte de la dureté :$$\\dfrac{10}{30} = 0{,}33$$67 % est la part d\'eau adoucie.'
    },
    {
      q: 'Une analyse indique 60 mg/L d\'ions calcium, de masse molaire 40 g/mol. Quelle est la concentration en quantité de matière ?',
      options: ['1,5 mmol/L', '0,67 mmol/L', '2,4 mmol/L', '15 mmol/L'],
      answer: 0,
      correction: '$$[\\text{Ca}^{2+}] = \\dfrac{60}{40} = 1{,}5\\ \\text{mmol/L}$$Des milligrammes divisés par des grammes par mole donnent des millimoles. 0,67 vient de la division inversée.'
    }
  ],

  exercices: [
    {
      titre: 'Dureté d\'une eau de ville',
      source: 'D\'après le sujet de BTS FED, session 2024',
      generate() {
        const c = pick([
          { t: 'Le musée d\'une grande ville rénove son chauffage. Le laboratoire a analysé l\'eau du réseau', ca: [95, 125], mg: [3, 12] },
          { t: 'Une piscine municipale prépare le remplissage de ses bassins. Le service des eaux envoie son analyse', ca: [60, 100], mg: [8, 25] },
          { t: 'Dans une ville de montagne, un hôtel hésite à installer un adoucisseur. L\'exploitant consulte l\'analyse de l\'eau', ca: [25, 55], mg: [3, 12] }
        ]);
        const ca = rand(c.ca[0], c.ca[1]), mg = rand(c.mg[0], c.mg[1]);
        const a = parseFloat((ca / 40.1).toFixed(2)), b = parseFloat((mg / 24.3).toFixed(2));
        const th = parseFloat((10 * (a + b)).toFixed(1));
        return {
          statement: `${c.t} : elle contient ${ca} mg/L d'ions calcium Ca²⁺ et ${mg} mg/L d'ions magnésium Mg²⁺.<br/><br/>Avant de décider d'un traitement, il faut connaître la dureté de cette eau.<br/><br/>Masses molaires : 40,1 g/mol pour Ca et 24,3 g/mol pour Mg.<br/><br/><strong>Quel est le TH de cette eau, en °f, arrondi au dixième ?</strong>`,
          answer: th, tolerance: 0.2, unit: '°f',
          pieges: [(ca + mg) / 10, 10 * a, 10 * (ca / 24.3 + mg / 40.1), a + b],
          hint: 'Convertis d\'abord chaque concentration en mmol/L, avec la masse molaire du bon ion. Additionne, puis multiplie par 10.',
          solution: [
            `Ions calcium :$$[\\text{Ca}^{2+}] = \\dfrac{${ca}}{40{,}1} = ${fr(a, 2)}\\ \\text{mmol/L}$$`,
            `Ions magnésium :$$[\\text{Mg}^{2+}] = \\dfrac{${mg}}{24{,}3} = ${fr(b, 2)}\\ \\text{mmol/L}$$`,
            `Titre hydrotimétrique :$$\\begin{aligned} TH &= 10 \\times (${fr(a, 2)} + ${fr(b, 2)}) \\\\[8pt] TH &= ${fr(th, 1)}\\ \\text{°f} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Sel nécessaire pour l\'adoucisseur',
      source: 'D\'après le sujet de BTS FED, session 2019',
      generate() {
        const c = pick([
          { t: 'd\'un hôtel de ville', V: [8, 20] }, { t: 'd\'un hôpital', V: [40, 90] },
          { t: 'd\'une laverie', V: [15, 40] }, { t: 'd\'une résidence étudiante', V: [25, 60] }
        ]);
        const V = 10 * rand(c.V[0], c.V[1]), t1 = rand(24, 42), t2 = rand(7, 12);
        const n = parseFloat(((t1 - t2) * V / 10).toFixed(1)), m = parseFloat((2 * n * 58.5 / 1000).toFixed(1));
        return {
          statement: `L'adoucisseur ${c.t} a traité ${V} m³ d'eau. Il a ramené la dureté de ${t1} °f à ${t2} °f. Le technicien prépare la livraison de sel et veut connaître la masse minimale de chlorure de sodium NaCl à prévoir pour régénérer la résine.<br/><br/>La résine perd deux ions Na⁺ pour chaque ion Ca²⁺ ou Mg²⁺ capté. La masse molaire de NaCl est de 58,5 g/mol, et 1 °f correspond à $1{,}0 \\times 10^{-4}$ mol/L.<br/><br/><strong>Quelle masse de sel faut-il, en kg, arrondie au dixième ?</strong>`,
          answer: m, tolerance: Math.max(0.1, 0.008 * m), unit: 'kg',
          pieges: [m / 2, 2 * t1 * V * 0.1 * 58.5 / 1000, m / 4],
          hint: 'Calcule la dureté retirée, puis la quantité d\'ions captés dans tout le volume, exprimé en litres. N\'oublie pas les deux ions Na⁺ par ion capté.',
          solution: [
            `Dureté retirée :$$\\Delta TH = ${t1} - ${t2} = ${t1 - t2}\\ \\text{°f}$$`,
            `Quantité d'ions captés, dans ${nb(V * 1000)} L :$$\\begin{aligned} n &= ${t1 - t2} \\times 10^{-4} \\times ${V * 1000} \\\\[8pt] n &= ${fr(n)}\\ \\text{mol} \\end{aligned}$$`,
            `Quantité de sel :$$n_{\\text{NaCl}} = 2 \\times ${fr(n)} = ${fr(parseFloat((2 * n).toFixed(1)))}\\ \\text{mol}$$`,
            `Masse de sel :$$\\begin{aligned} m &= ${fr(parseFloat((2 * n).toFixed(1)))} \\times 58{,}5 \\\\[8pt] m &= ${Math.round(2 * n * 58.5)}\\ \\text{g} \\\\[8pt] m &= ${fr(m, 1)}\\ \\text{kg} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Mesurer le TAC par un dosage',
      source: 'D\'après le sujet de BTS FED, session 2018',
      generate() {
        const lieu = pick([
          'Pour une piscine en rénovation, le laboratoire dose l\'eau de remplissage',
          'Un exploitant de chaufferie dose l\'eau d\'appoint de son réseau',
          'En travaux pratiques, un groupe d\'étudiants dose l\'eau du robinet'
        ]);
        const V = pick([25, 50, 100]), c = V === 100 ? 0.02 : pick([0.01, 0.02]);
        const Ve = parseFloat((randFloat(9, 34, 1) * 2e-4 * V / c).toFixed(1));
        const h = parseFloat((c * 1000 * Ve / V).toFixed(2)), tac = parseFloat((h / 0.2).toFixed(1));
        return {
          statement: `${lieu}. Le pH de l'eau est de 7,6 : le TAC mesure donc seulement les ions hydrogénocarbonate HCO₃⁻. Un volume de ${V} mL d'eau est dosé par une solution d'acide chlorhydrique à ${nb(c)} mol/L, selon la réaction :$$\\text{HCO}_{3}^{-} + \\text{H}_{3}\\text{O}^{+} \\rightarrow \\text{CO}_{2} + 2\\,\\text{H}_{2}\\text{O}$$L'indicateur coloré change de couleur pour ${nb(Ve, 1)} mL d'acide versés. Pour les ions HCO₃⁻, 1 °f correspond à 0,20 mmol/L.<br/><br/><strong>Quel est le TAC de cette eau, en °f, arrondi au dixième ?</strong>`,
          answer: tac, tolerance: 0.2, unit: '°f',
          pieges: [10 * h, h, tac / 2],
          hint: 'À l\'équivalence, l\'acide versé a réagi avec tous les ions HCO₃⁻, à raison d\'un pour un. Calcule leur concentration, puis convertis-la en degrés français.',
          solution: [
            `À l'équivalence :$$c_{\\text{A}} \\times V_{\\text{E}} = [\\text{HCO}_{3}^{-}] \\times V$$`,
            `Concentration en ions hydrogénocarbonate :$$\\begin{aligned} [\\text{HCO}_{3}^{-}] &= \\dfrac{${fr(c)} \\times ${fr(Ve, 1)}}{${V}} \\\\[8pt] [\\text{HCO}_{3}^{-}] &= ${fr(parseFloat((h / 1000).toFixed(5)))}\\ \\text{mol/L} = ${fr(h, 2)}\\ \\text{mmol/L} \\end{aligned}$$`,
            `Titre alcalimétrique complet :$$TAC = \\dfrac{${fr(h, 2)}}{0{,}20} = ${fr(tac, 1)}\\ \\text{°f}$$`
          ]
        };
      }
    },
    {
      titre: 'Régler le mélange d\'un adoucisseur',
      source: null,
      generate() {
        const lieu = pick([
          'Dans une maison de retraite, Alix règle la vanne de mélange de l\'adoucisseur',
          'Dans un gymnase, Noé met en service l\'adoucisseur de l\'eau chaude des douches',
          'Dans un restaurant, Mila reprend le réglage de l\'adoucisseur de la cuisine'
        ]);
        let b, r, x;
        do { b = rand(24, 48); r = rand(6, 15); x = Math.round(100 * r / b); } while (Math.abs(x - 50) < 4);
        return {
          statement: `${lieu}. L'eau de ville a une dureté de ${b} °f. La résine la ramène à 0 °f, ce qui est trop bas pour les tubes. Une vanne laisse donc passer une partie de l'eau de ville sans traitement, et les deux eaux se mélangent à la sortie. Le cahier des charges demande ${r} °f après le mélange.<br/><br/><strong>Quelle part du débit total doit rester non traitée, en %, arrondie à l'unité ?</strong>`,
          answer: x, tolerance: 1, unit: '%',
          pieges: [100 - x, 100 * r / (b + r)],
          hint: 'L\'eau traitée n\'apporte aucune dureté. Toute la dureté du mélange vient de la part d\'eau de ville.',
          solution: [
            'On note $x$ la part d\'eau de ville. La part d\'eau traitée est $1 - x$, à 0 °f.',
            `Dureté du mélange :$$x \\times ${b} + (1 - x) \\times 0 = ${r}$$`,
            `On isole $x$ :$$\\begin{aligned} x &= \\dfrac{${r}}{${b}} \\\\[8pt] x &= ${fr(x / 100, 2)} = ${x}\\ \\% \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Faut-il un adoucisseur pour ce bâtiment ?',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2026',
      enonce: 'Un bâtiment de bureaux et d\'ateliers est rénové. L\'eau chaude sanitaire est produite instantanément dans un échangeur. L\'eau de ville contient 82,2 mg/L de calcium, 9,3 mg/L de magnésium, 20,6 mg/L de nitrate et un peu de fluorure. Le projet ne prévoit pas d\'adoucisseur.<br/><br/>Le document technique classe les eaux ainsi : douce de 7 à 15 °f, moyennement dure de 15 à 25 °f, dure de 25 à 45 °f. Il rappelle qu\'une eau trop douce ronge les tubes et qu\'une eau moyennement dure dépose une fine couche protectrice.<br/><br/>Masses molaires : Ca 40,1 g/mol ; Mg 24,3 g/mol.<br/><br/><strong>1. Quels ions du tableau faut-il prendre en compte ? Calcule leur concentration totale.<br/>2. Calcule le TH et classe cette eau.<br/>3. Rédige un court avis pour le client.</strong>',
      correction: [
        '<strong>1.</strong> Seuls les ions calcium et magnésium comptent pour la dureté.$$[\\text{Ca}^{2+}] = \\dfrac{82{,}2}{40{,}1} = 2{,}05\\ \\text{mmol/L}$$$$[\\text{Mg}^{2+}] = \\dfrac{9{,}3}{24{,}3} = 0{,}38\\ \\text{mmol/L}$$Total : 2,43 mmol/L, soit environ $2{,}4 \\times 10^{-3}$ mol/L.',
        '<strong>2.</strong>$$TH = 10 \\times 2{,}43 = 24{,}3\\ \\text{°f}$$L\'eau est moyennement dure, tout près de la limite des eaux dures.',
        '<strong>3.</strong> Exemple d\'avis :<br/><br/>« L\'eau de ville a une dureté de 24,3 °f. Elle est classée moyennement dure. À ce niveau, elle forme dans les tubes une fine couche de calcaire qui les protège de la corrosion. L\'absence d\'adoucisseur est donc acceptable : elle évite un achat, du sel et de l\'entretien.<br/><br/>L\'eau est cependant proche de la classe dure, et le calcaire se dépose surtout à chaud. Nous conseillons de limiter la température de production, de contrôler l\'échangeur chaque année et de le détartrer si ses performances baissent. Si l\'entartrage est rapide, un adoucisseur réservé à l\'eau chaude, réglé pour garder une dureté résiduelle, pourra être ajouté. »'
      ]
    },
    {
      titre: 'Renouveler l\'eau d\'un circuit fermé',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2023',
      enonce: 'Dans un centre aquatique, le laboratoire mesure un TH de 11 °f dans le circuit chaud et de 12 °f dans le circuit froid. La valeur maximale conseillée est de 8 °f. Le laboratoire demande de remplacer une partie de l\'eau par de l\'eau adoucie, à 0 °f.<br/><br/><strong>1. Quelle part de l\'eau faut-il remplacer dans chaque circuit pour arriver à 8 °f ?<br/>2. Rédige une note pour le gestionnaire : pourquoi le faire, et comment l\'adoucisseur fonctionne-t-il ?<br/>3. Quel autre point faut-il surveiller quand on renouvelle l\'eau d\'un circuit fermé ?</strong>',
      correction: [
        '<strong>1.</strong> On note $x$ la part d\'eau remplacée. La dureté restante vient de l\'eau gardée.<br/><br/>Circuit chaud :$$\\begin{aligned} 11 \\times (1 - x) &= 8 \\\\[8pt] x &= 1 - \\dfrac{8}{11} = 0{,}273 \\end{aligned}$$Circuit froid :$$\\begin{aligned} 12 \\times (1 - x) &= 8 \\\\[8pt] x &= 1 - \\dfrac{8}{12} = 0{,}333 \\end{aligned}$$Il faut remplacer au moins 28 % de l\'eau du circuit chaud et 34 % de celle du circuit froid : on arrondit au-dessus pour ne pas dépasser la limite.',
        '<strong>2.</strong> Exemple de note :<br/><br/>« La dureté de vos deux circuits dépasse 8 °f. Le calcaire peut se déposer dans les échangeurs, surtout dans le circuit chaud. Il freine le passage de la chaleur, réduit le débit et augmente la consommation.<br/><br/>L\'eau de remplacement passe dans un adoucisseur. Ses billes de résine retiennent les ions calcium et magnésium et libèrent à leur place des ions sodium, qui ne forment pas de tartre. Quand la résine est saturée, un rinçage à l\'eau salée la régénère. »',
        '<strong>3.</strong> L\'eau neuve apporte du dioxygène dissous, qui attaque l\'acier. On remplace donc seulement la part nécessaire, on purge l\'air, puis on contrôle le pH et l\'inhibiteur de corrosion.'
      ]
    },
    {
      titre: 'Détartrer un ballon à l\'acide',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'Le ballon d\'eau chaude d\'un lycée contient environ 1,0 kg de calcaire CaCO₃. Un agent propose de le dissoudre avec une solution d\'acide chlorhydrique de pH 1,0, selon la réaction :$$\\text{CaCO}_{3} + 2\\,\\text{H}_{3}\\text{O}^{+} \\rightarrow \\text{Ca}^{2+} + \\text{CO}_{2} + 3\\,\\text{H}_{2}\\text{O}$$Masses molaires : Ca 40,1 g/mol ; C 12,0 g/mol ; O 16,0 g/mol.<br/><br/><strong>1. Calcule la quantité de matière de calcaire, puis celle d\'ions H₃O⁺ nécessaire.<br/>2. Calcule le volume de solution acide.<br/>3. Ce nettoyage est-il réaliste ? Que proposes-tu, et avec quelles précautions ?</strong>',
      correction: [
        '<strong>1.</strong> Masse molaire du calcaire :$$M = 40{,}1 + 12{,}0 + 3 \\times 16{,}0 = 100{,}1\\ \\text{g/mol}$$Quantité de calcaire :$$n = \\dfrac{1000}{100{,}1} = 9{,}99\\ \\text{mol}$$Il faut 2 ions H₃O⁺ pour chaque CaCO₃, soit environ 20 mol.',
        '<strong>2.</strong> Concentration en ions H₃O⁺ :$$[\\text{H}_{3}\\text{O}^{+}] = 10^{-1{,}0} = 0{,}10\\ \\text{mol/L}$$Volume :$$V = \\dfrac{20}{0{,}10} = 200\\ \\text{L}$$',
        '<strong>3.</strong> 200 L d\'acide à manipuler et à neutraliser, ce n\'est pas réaliste. On peut utiliser une solution plus concentrée, ou mieux un détartrant prévu pour le métal du ballon : l\'acide chlorhydrique attaque l\'acier inoxydable. On peut aussi retirer le tartre à la main par la trappe de visite.<br/><br/>Précautions : gants, lunettes, aération du local, car du CO₂ se dégage, puis rinçage complet avant remise en service. Pour éviter que le problème revienne, on installe un adoucisseur en amont.'
      ]
    }
  ],

  probleme: {
    context: 'Une résidence consomme 6,0 m³ d\'eau chaude par jour. L\'eau de ville a une dureté de 32 °f et contient déjà 14 mg/L de sodium. Un adoucisseur, avec sa vanne de mélange, fournit une eau à 10 °f.<br/><br/>L\'appareil contient 60 L de résine. Selon sa notice, 1 L de résine peut retirer 5 °f sur 1 m³ d\'eau avant d\'être saturé. Données : masses molaires de Na 23,0 g/mol et de NaCl 58,5 g/mol. La référence de qualité de l\'eau potable est de 200 mg/L de sodium au plus.',
    tasks: [
      'Calculer la quantité d\'ions Ca²⁺ et Mg²⁺ retirée chaque jour, en mol.',
      'Calculer la masse minimale de sel consommée par jour, puis par an.',
      'Calculer le nombre de jours entre deux régénérations.',
      'Calculer la concentration en sodium de l\'eau distribuée et la comparer à la référence.',
      'Un habitant demande pourquoi on ne règle pas l\'appareil à 0 °f. Lui répondre.'
    ],
    solutions: [
      'Dureté retirée : $32 - 10 = 22$ °f. Volume traité : 6 000 L.$$\\begin{aligned} n &= 22 \\times 10^{-4} \\times 6000 \\\\[8pt] n &= 13{,}2\\ \\text{mol} \\end{aligned}$$',
      'La résine libère 2 ions Na⁺ par ion capté :$$\\begin{aligned} m &= 2 \\times 13{,}2 \\times 58{,}5 \\\\[8pt] m &= 1544\\ \\text{g} \\approx 1{,}54\\ \\text{kg} \\end{aligned}$$Par an :$$1{,}54 \\times 365 = 562\\ \\text{kg}$$',
      'Capacité totale de la résine :$$60 \\times 5 = 300\\ \\text{°f·m}^{3}$$Besoin par jour :$$22 \\times 6{,}0 = 132\\ \\text{°f·m}^{3}$$Durée entre deux régénérations :$$\\dfrac{300}{132} = 2{,}3\\ \\text{jours}$$On programme donc une régénération tous les 2 jours.',
      'Sodium ajouté dans chaque litre :$$\\begin{aligned} C &= 2 \\times 22 \\times 10^{-4} \\times 23{,}0 \\\\[8pt] C &= 0{,}101\\ \\text{g/L} = 101\\ \\text{mg/L} \\end{aligned}$$Total :$$14 + 101 = 115\\ \\text{mg/L}$$Cette valeur reste sous la référence de 200 mg/L.',
      'À 0 °f, l\'eau ne dépose plus la fine couche de calcaire qui protège les tubes : elle favorise la corrosion. Elle consommerait aussi plus de sel et contiendrait plus de sodium. Avec 10 °f, on limite le tartre sans abîmer le réseau.'
    ],
    finalAnswer: 'L\'adoucisseur retire 13,2 mol d\'ions par jour. Il consomme au moins 560 kg de sel par an et se régénère tous les 2 jours. L\'eau distribuée contient 115 mg/L de sodium, sous la référence de qualité.'
  }
});
