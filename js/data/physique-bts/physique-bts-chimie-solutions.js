/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-chimie-solutions.js
   Physique-chimie : chimie des solutions
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-chimie-solutions',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Chimie des solutions',
  subtitle: 'Dissolution, concentration et pH de l\'eau de chauffage et de piscine',
  keywords: ['Concentration', 'Dissolution', 'Dilution', 'pH', 'Acide et base', 'Titrage'],

  cours: {
    intro: 'L\'eau d\'un réseau de chauffage ou d\'une piscine n\'est jamais pure. Elle contient des ions, des gaz dissous et des produits de traitement.<br/><br/>Une eau trop acide attaque les métaux. Une eau de piscine trop basique rend le chlore peu efficace. Le technicien doit donc savoir lire une analyse d\'eau, préparer une solution et interpréter un pH.',
    principe: '<strong>Dissoudre.</strong> Quand on met un solide dans l\'eau, ses molécules ou ses ions se dispersent. Le solide dissous est le soluté, l\'eau est le solvant. Le sel $\\text{NaCl}$ donne par exemple des ions $\\text{Na}^+$ et $\\text{Cl}^-$.<br/><br/><strong>Diluer.</strong> Ajouter de l\'eau augmente le volume, mais ne change pas la quantité de soluté. La concentration diminue.<br/><br/><strong>Acide ou basique.</strong> Un acide cède des ions $\\text{H}^+$, une base en capte. Dans l\'eau, ces ions s\'accrochent aux molécules d\'eau et forment des ions oxonium $\\text{H}_3\\text{O}^+$. Plus ils sont nombreux, plus le pH est bas.<br/><br/><strong>Fort ou faible.</strong> Un acide fort réagit entièrement avec l\'eau. Un acide faible ne réagit qu\'en partie : l\'acide et sa base sont alors présents ensemble, dans des proportions qui dépendent du pH.',
    diagram: {
      title: 'L\'échelle de pH et quelques eaux de l\'installation',
      svg: `
        <svg viewBox="0 0 360 180" role="img" aria-labelledby="chs-a-t chs-a-d">
          <title id="chs-a-t">Échelle de pH à 25 °C avec quatre exemples</title>
          <desc id="chs-a-d">Sur un axe de 0 à 14, un détartrant acide se place vers 1, les condensats d'une chaudière vers 4, l'eau de piscine un peu au-dessus de 7 et l'eau de Javel vers 12.</desc>
          <path class="axe" d="M30 80H330M30 73V87M180 73V87M330 73V87"/>
          <path class="chaud" d="M30 80H176"/>
          <path class="froid" d="M184 80H330"/>
          <path class="pointille" d="M51 85V118M116 75V46M190 85V118M287 75V46"/>
          <circle class="point" cx="51" cy="80" r="4"/>
          <circle class="point" cx="116" cy="80" r="4"/>
          <circle class="point" cx="190" cy="80" r="4"/>
          <circle class="point" cx="287" cy="80" r="4"/>
          <text class="texte" x="30" y="66" font-size="13" text-anchor="middle">0</text>
          <text class="texte" x="180" y="66" font-size="13" text-anchor="middle">7</text>
          <text class="texte" x="330" y="66" font-size="13" text-anchor="middle">14</text>
          <text class="texte" x="116" y="38" font-size="13" text-anchor="middle">Condensats</text>
          <text class="texte" x="282" y="38" font-size="13" text-anchor="middle">Eau de Javel</text>
          <text class="texte" x="14" y="134" font-size="13">Détartrant acide</text>
          <text class="texte" x="198" y="134" font-size="13" text-anchor="middle">Eau de piscine</text>
          <text class="texte-doux" x="100" y="166" font-size="13" text-anchor="middle">Acide</text>
          <text class="texte-doux" x="262" y="166" font-size="13" text-anchor="middle">Basique</text>
        </svg>`,
      caption: 'En dessous de 7, l\'eau est acide. Au-dessus, elle est basique. Les positions sont des ordres de grandeur.'
    },
    diagrams: [
      {
        title: 'Le chlore d\'une piscine dépend du pH',
        svg: `
        <svg viewBox="0 0 360 170" role="img" aria-labelledby="chs-b-t chs-b-d">
          <title id="chs-b-t">Diagramme de prédominance de l'acide hypochloreux et de l'ion hypochlorite</title>
          <desc id="chs-b-d">Sur un axe de pH, l'acide hypochloreux HClO domine en dessous de 7,5. L'ion hypochlorite ClO moins domine au-dessus de 7,5.</desc>
          <path class="axe" d="M20 110H345M336 105L346 110L336 115"/>
          <path class="trait" d="M180 30V118"/>
          <text class="texte" x="100" y="54" font-size="14" text-anchor="middle">HClO domine</text>
          <text class="texte" x="262" y="54" font-size="14" text-anchor="middle">ClO⁻ domine</text>
          <text class="texte-doux" x="100" y="78" font-size="13" text-anchor="middle">désinfecte vite</text>
          <text class="texte-doux" x="262" y="78" font-size="13" text-anchor="middle">désinfecte peu</text>
          <text class="texte" x="180" y="138" font-size="13" text-anchor="middle">pKa = 7,5</text>
          <text class="texte" x="345" y="138" font-size="13" text-anchor="end">pH</text>
        </svg>`,
        caption: 'Quand le pH est égal au pKa, les deux formes sont en quantités égales. C\'est pourquoi on règle le pH avant d\'ajouter du chlore.'
      },
      {
        title: 'Titrer un acide fort par de la soude',
        svg: `
        <svg viewBox="0 0 360 250" role="img" aria-labelledby="chs-c-t chs-c-d">
          <title id="chs-c-t">Courbe de titrage d'un acide fort par une base forte</title>
          <desc id="chs-c-d">Le pH part d'une valeur basse, augmente lentement, puis saute brusquement autour du volume équivalent, où il vaut 7. Il se stabilise ensuite à une valeur élevée.</desc>
          <path class="axe" d="M50 16V205H350"/>
          <path class="trait" d="M50 187C130 185 190 180 197 140L203 84C210 46 270 43 340 41"/>
          <path class="pointille" d="M50 112H200V205"/>
          <circle class="point" cx="200" cy="112" r="4.500"/>
          <text class="texte" x="214" y="117" font-size="13">Équivalence</text>
          <text class="texte" x="42" y="116" font-size="13" text-anchor="end">7</text>
          <text class="texte" x="200" y="222" font-size="13" text-anchor="middle">V à l'équivalence</text>
          <text class="texte-doux" x="58" y="24" font-size="13">pH</text>
          <text class="texte-doux" x="350" y="244" font-size="13" text-anchor="end">Volume de soude versé</text>
        </svg>`,
        caption: 'L\'équivalence se trouve au milieu du saut de pH. Elle est à pH 7 seulement si l\'acide et la base sont forts.'
      }
    ],
    definitions: [
      { term: 'Mole', def: 'Quantité de matière qui contient environ $6{,}02 \\times 10^{23}$ particules. Elle permet de compter des atomes, des ions ou des molécules.' },
      { term: 'Masse molaire $M$', def: 'Masse d\'une mole d\'une espèce chimique, en g/mol. Pour une molécule, on additionne les masses molaires de ses atomes.' },
      { term: 'Concentration molaire $c$', def: 'Quantité de matière de soluté par litre de solution, en mol/L.' },
      { term: 'Concentration massique $t$', def: 'Masse de soluté par litre de solution, en g/L ou en mg/L. C\'est la grandeur des étiquettes et des analyses d\'eau.' },
      { term: 'pH', def: 'Nombre sans unité qui mesure l\'acidité d\'une solution. À 25 °C, une solution neutre a un pH de 7.' },
      { term: 'pKa', def: 'Nombre propre à un couple acide-base. Quand le pH est égal au pKa, il y a autant d\'acide que de base.' },
      { term: 'Équivalence', def: 'Moment d\'un titrage où les réactifs ont été introduits dans les proportions exactes de la réaction. Il n\'en reste plus aucun en excès.' }
    ],
    formulas: [
      { tex: 'n = \\dfrac{m}{M} \\qquad c = \\dfrac{n}{V} \\qquad t = c \\times M', legende: '$n$ : quantité de matière (mol)<br/>$m$ : masse de soluté (g)<br/>$M$ : masse molaire (g/mol)<br/>$V$ : volume de la solution (L)<br/>$t$ : concentration massique (g/L)' },
      { tex: 'c_1 \\times V_1 = c_2 \\times V_2', legende: 'Dilution : la quantité de soluté ne change pas<br/>$c_1$, $V_1$ : solution prélevée<br/>$c_2$, $V_2$ : solution finale, dont le volume contient l\'eau ajoutée' },
      { tex: '\\begin{aligned} \\text{pH} &= -\\log\\,[\\text{H}_3\\text{O}^+] \\\\[4pt] [\\text{H}_3\\text{O}^+] &= 10^{-\\text{pH}} \\end{aligned}', legende: '$[\\text{H}_3\\text{O}^+]$ : concentration en ions oxonium (mol/L)<br/>Pour un monoacide fort de concentration $c$ : $\\text{pH} = -\\log c$' },
      { tex: 'K_e = [\\text{H}_3\\text{O}^+] \\times [\\text{HO}^-]', legende: '$K_e$ : produit ionique de l\'eau, égal à $10^{-14}$ à 25 °C<br/>$[\\text{HO}^-]$ : concentration en ions hydroxyde (mol/L)' },
      { tex: '\\text{pH} = \\text{pKa} + \\log\\dfrac{[\\text{base}]}{[\\text{acide}]}', legende: 'Pour un couple acide faible et base associée<br/>Une solution qui contient les deux en quantités proches est une solution tampon : son pH varie peu.' },
      { tex: 'c_A \\times V_A = c_B \\times V_{B,\\text{éq}}', legende: 'Équivalence d\'un titrage où une mole d\'acide réagit avec une mole de base<br/>$V_A$ : volume de la solution titrée<br/>$V_{B,\\text{éq}}$ : volume versé à l\'équivalence, dans la même unité que $V_A$' }
    ],
    method: {
      title: 'Préparer une solution de concentration donnée',
      steps: [
        'Noter la concentration et le volume voulus, puis vérifier leurs unités.',
        'Pour un solide, calculer la quantité de matière, puis la masse à peser avec la masse molaire.',
        'Pour une solution concentrée, calculer le volume à prélever avec la conservation de la quantité de soluté.',
        'Mettre d\'abord de l\'eau dans le récipient, verser le produit dans l\'eau, puis compléter au volume voulu.',
        'Mélanger, étiqueter et contrôler le résultat, par exemple avec un pH-mètre.'
      ]
    },
    example: {
      statement: 'Une piscine privée de 40 m³ est traitée par électrolyse du sel. La notice demande 4,0 g de sel par litre d\'eau. L\'eau de départ ne contient presque pas de sel.<br/><br/>Le sel est du chlorure de sodium $\\text{NaCl}$, de masse molaire 58,5 g/mol.<br/><br/>Calculer la masse de sel à verser, puis la concentration molaire en ions sodium.',
      steps: [
        'Le bassin contient 40 000 L :$$\\begin{aligned} m &= t \\times V \\\\[4pt] m &= 4{,}0 \\times 40\\,000 \\\\[4pt] m &= 160\\,000\\ \\text{g} = 160\\ \\text{kg} \\end{aligned}$$',
        'Concentration molaire en sel dissous :$$c = \\dfrac{t}{M} = \\dfrac{4{,}0}{58{,}5} = 0{,}068\\ \\text{mol/L}$$',
        'Équation de dissolution :$$\\text{NaCl} \\rightarrow \\text{Na}^+ + \\text{Cl}^-$$Une mole de sel libère une mole d\'ions sodium :$$[\\text{Na}^+] = 0{,}068\\ \\text{mol/L}$$'
      ],
      answer: 'Il faut verser 160 kg de sel. L\'eau contient alors 0,068 mol/L d\'ions sodium et autant d\'ions chlorure.'
    },
    piege: '<strong>Croire qu\'une petite variation de pH est sans importance.</strong> L\'échelle de pH est logarithmique : quand le pH baisse de 1, la concentration en ions oxonium est multipliée par 10.<br/><br/>Une eau à pH 5 est donc 100 fois plus acide qu\'une eau à pH 7, et non un peu plus acide.',
    recap: [
      'La concentration molaire compte des moles par litre, la concentration massique compte des grammes par litre.',
      'Diluer ne change pas la quantité de soluté : seul le volume augmente.',
      'Plus il y a d\'ions oxonium, plus le pH est bas. Une unité de pH correspond à un facteur 10.',
      'En dessous du pKa, l\'acide domine. Au-dessus, c\'est la base.',
      'À l\'équivalence d\'un titrage, les réactifs sont dans les proportions de la réaction. Le pH n\'y vaut pas toujours 7.'
    ]
  },

  quiz: [
    {
      q: 'Les condensats d\'une chaudière ont un pH de 4, l\'eau du robinet un pH de 7. Comment comparer leurs concentrations en ions oxonium ?',
      options: ['Elle est 3 fois plus grande dans les condensats', 'Elle est 1 000 fois plus grande dans les condensats', 'Elle est 3 fois plus petite dans les condensats', 'Elle est 1 000 fois plus petite dans les condensats'],
      answer: 1,
      correction: 'L\'écart est de 3 unités de pH : $10^3 = 1000$. Un pH plus bas correspond à davantage d\'ions oxonium. Répondre 3 revient à oublier que l\'échelle est logarithmique.'
    },
    {
      q: 'Une solution d\'acide chlorhydrique, acide fort, a une concentration de 0,001 mol/L. Quel est son pH ?',
      options: ['0,001', '1', '11', '3'],
      answer: 3,
      correction: 'L\'acide est fort : $[\\text{H}_3\\text{O}^+] = 10^{-3}\\ \\text{mol/L}$, donc le pH vaut 3. La valeur 11 est celle d\'une base forte de même concentration.'
    },
    {
      q: 'On dilue 100 fois une solution d\'acide fort de pH 2. Quel est le nouveau pH ?',
      options: ['4', '0,02', '2', '200'],
      answer: 0,
      correction: 'La concentration est divisée par 100, soit $10^2$ : le pH augmente de 2 unités. Diluer un acide rapproche son pH de 7, sans jamais le dépasser.'
    },
    {
      q: 'On dissout 5,85 g de chlorure de sodium, de masse molaire 58,5 g/mol, dans 0,5 L de solution. Quelle est la concentration molaire ?',
      options: ['0,05 mol/L', '0,1 mol/L', '0,2 mol/L', '11,7 mol/L'],
      answer: 2,
      correction: 'Quantité de matière, puis concentration :$$n = \\dfrac{5{,}85}{58{,}5} = 0{,}1\\ \\text{mol} \\qquad c = \\dfrac{0{,}1}{0{,}5} = 0{,}2\\ \\text{mol/L}$$La valeur 11,7 est la concentration massique en g/L, et non en mol/L.'
    },
    {
      q: 'Une analyse indique 80 mg/L d\'ions calcium, de masse molaire 40 g/mol. Quelle est la concentration molaire ?',
      options: ['0,5 mmol/L', '2,0 mmol/L', '3,2 mmol/L', '2,0 mol/L'],
      answer: 1,
      correction: '$$c = \\dfrac{0{,}080}{40} = 2{,}0 \\times 10^{-3}\\ \\text{mol/L}$$Cela fait 2,0 mmol/L. Oublier de convertir les milligrammes en grammes donne 2,0 mol/L, une valeur impossible pour une eau potable.'
    },
    {
      q: 'On titre 20 mL d\'un détartrant dilué par de la soude à 0,1 mol/L. L\'équivalence est atteinte pour 16 mL. Quelle est la concentration de l\'acide ?',
      options: ['0,125 mol/L', '0,1 mol/L', '0,032 mol/L', '0,08 mol/L'],
      answer: 3,
      correction: '$$c_A = \\dfrac{c_B \\times V_{B,\\text{éq}}}{V_A} = \\dfrac{0{,}1 \\times 16}{20} = 0{,}08\\ \\text{mol/L}$$Inverser les deux volumes donne 0,125 mol/L.'
    },
    {
      q: 'Le pKa du couple de l\'acide hypochloreux est de 7,5. Dans une piscine à pH 8,2, quelle forme du chlore est majoritaire ?',
      options: ['L\'acide HClO, car l\'eau contient du chlore', 'L\'ion hypochlorite, car le pH dépasse le pKa', 'Les deux formes, en quantités égales', 'L\'acide HClO, car 8,2 est proche de 7,5'],
      answer: 1,
      correction: 'Au-dessus du pKa, la forme basique domine. C\'est aussi la moins désinfectante : il faut faire baisser le pH pour que le chlore soit efficace.'
    },
    {
      q: 'Une solution contient deux fois plus de base que d\'acide associé. Le pKa du couple est de 4,8. Quel est son pH ?',
      options: ['2,4', '4,5', '5,1', '9,6'],
      answer: 2,
      correction: '$$\\text{pH} = 4{,}8 + \\log 2 = 4{,}8 + 0{,}3 = 5{,}1$$Il y a plus de base que d\'acide : le pH est au-dessus du pKa. La valeur 4,5 correspond au rapport inversé.'
    },
    {
      q: 'On titre un acide faible par de la soude. Que peut-on dire du pH à l\'équivalence ?',
      options: ['Il est égal à 7', 'Il est inférieur à 7', 'Il est égal au pKa', 'Il est supérieur à 7'],
      answer: 3,
      correction: 'À l\'équivalence, il ne reste que la base associée à l\'acide faible : la solution est basique. Le pH ne vaut 7 que pour un acide fort titré par une base forte. Il est égal au pKa à la moitié du volume équivalent.'
    },
    {
      q: 'Un technicien prépare un bain de détartrage à partir d\'un acide concentré. Dans quel ordre doit-il procéder ?',
      options: ['Verser l\'acide dans l\'eau, lentement', 'Verser l\'eau dans l\'acide, lentement', 'Verser les deux en même temps', 'Verser l\'acide seul, puis de l\'eau de Javel'],
      answer: 0,
      correction: 'La dilution d\'un acide concentré dégage de la chaleur. Dans un grand volume d\'eau, elle se répartit. L\'eau versée sur l\'acide peut bouillir et projeter du liquide. Mélanger un acide et de l\'eau de Javel libère du dichlore, un gaz toxique.'
    }
  ],

  exercices: [
    {
      titre: 'Lire une analyse d\'eau',
      source: null,
      generate() {
        const lieu = pick(['le réseau d\'eau chaude d\'un hôtel', 'le remplissage d\'un circuit de chauffage', 'le bassin d\'un centre aquatique']);
        const ion = pick([
          { n: 'ions calcium', f: '\\text{Ca}^{2+}', M: 40.1, t: [50, 120] },
          { n: 'ions magnésium', f: '\\text{Mg}^{2+}', M: 24.3, t: [5, 35] },
          { n: 'ions hydrogénocarbonate', f: '\\text{HCO}_3^-', M: 61, t: [150, 380] }
        ]);
        const t = rand(...ion.t), c = parseFloat((t / ion.M).toFixed(2)), d = ion.M === 61 ? 0 : 1;
        return {
          statement: `Avant de choisir un traitement, Paul lit l'analyse de l'eau qui alimente ${lieu}. Elle contient ${t} mg/L d'${ion.n}. La masse molaire de ces ions est de ${nb(ion.M, d)} g/mol.<br/><br/>Pour comparer les ions entre eux, il a besoin de leur concentration molaire.<br/><br/><strong>Quelle est la concentration molaire de ces ions, en mmol/L, arrondie au centième ?</strong>`,
          answer: c, tolerance: Math.max(0.006, 0.01 * c), unit: 'mmol/L',
          pieges: [t / 1000 * ion.M, t / ion.M / 1000, ion.M / t],
          hint: 'Divise la concentration massique par la masse molaire. Des milligrammes divisés par des g/mol donnent directement des millimoles.',
          solution: [
            `Concentration massique en g/L :$$t = ${t}\\ \\text{mg/L} = ${fr(t / 1000, 3)}\\ \\text{g/L}$$`,
            `Concentration molaire :$$\\begin{aligned} [${ion.f}] &= \\dfrac{t}{M} \\\\[8pt] [${ion.f}] &= \\dfrac{${fr(t / 1000, 3)}}{${fr(ion.M, d)}} \\\\[8pt] [${ion.f}] &= ${fr(c, 2)} \\times 10^{-3}\\ \\text{mol/L} \\end{aligned}$$`,
            `Le résultat est donc de ${nb(c, 2)} mmol/L.`
          ]
        };
      }
    },
    {
      titre: 'Diluer un antigel',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le circuit de capteurs solaires d\'une résidence', v: [30, 90] },
          { t: 'le circuit extérieur d\'un groupe d\'eau glacée', v: [120, 400] },
          { t: 'la batterie d\'air neuf d\'une école', v: [40, 120] }
        ]);
        let v, x, y, v1;
        do {
          v = 2 * rand(cas.v[0] / 2, cas.v[1] / 2); x = pick([60, 70, 80]); y = pick([25, 30, 35, 40]);
          v1 = parseFloat((v * y / x).toFixed(1));
        } while (Math.abs(v - 2 * v1) < 0.08 * v1);
        return {
          statement: `Aïcha doit remplir ${cas.t}. Il contient ${v} L de liquide. Le cahier des charges demande une solution à ${y} % de monopropylène glycol en volume. Elle ne dispose que de bidons à ${x} %, qu'elle doit diluer avec de l'eau.<br/><br/>On considère que les volumes s'ajoutent.<br/><br/><strong>Quel volume de solution à ${x} % doit-elle prélever, en litres, arrondi au dixième ?</strong>`,
          answer: v1, tolerance: Math.max(0.1, 0.01 * v1), unit: 'L',
          pieges: [v - v1, v * y / 100, v * x / 100],
          hint: 'La quantité de glycol est la même avant et après l\'ajout d\'eau. Le volume final est celui de tout le circuit.',
          solution: [
            `Conservation du glycol, avec $V_1$ le volume prélevé :$$${x} \\times V_1 = ${y} \\times ${v}$$`,
            `Volume à prélever :$$V_1 = \\dfrac{${y} \\times ${v}}{${x}} = ${fr(v1, 1)}\\ \\text{L}$$`,
            `Elle complète avec ${nb(v - v1, 1)} L d'eau, puis contrôle la protection obtenue avec un réfractomètre.`
          ]
        };
      }
    },
    {
      titre: 'pH après dilution d\'un acide fort',
      source: null,
      generate() {
        const cas = pick([
          { t: 'un bain pour nettoyer des sondes de pH entartrées', v: [5, 40], V: [2, 5] },
          { t: 'une solution de rinçage pour un bac en plastique', v: [100, 400], V: [20, 60] }
        ]);
        const C = pick([0.5, 1, 2]), v = 5 * rand(cas.v[0] / 5, cas.v[1] / 5), V = rand(...cas.V);
        const c3 = parseFloat((C * v / V).toFixed(2));
        const ph = parseFloat((-Math.log10(c3 / 1000)).toFixed(1));
        return {
          statement: `Au laboratoire d'un centre aquatique, Tom prépare ${cas.t}. Il verse ${v} mL d'acide chlorhydrique à ${nb(C, 1)} mol/L dans de l'eau déminéralisée, puis complète jusqu'à ${V} L de solution.<br/><br/>L'acide chlorhydrique est un acide fort. Tom veut prévoir la valeur que son pH-mètre doit afficher.<br/><br/><strong>Quel est le pH de la solution préparée, arrondi au dixième ?</strong>`,
          answer: ph, tolerance: 0.07, unit: '',
          pieges: [-Math.log10(C), -Math.log10(C * v / 1000), 14 - ph],
          hint: 'Calcule d\'abord la quantité d\'acide versée, puis sa concentration dans le volume final. Le pH est l\'opposé du logarithme décimal de cette concentration.',
          solution: [
            `Concentration après dilution :$$\\begin{aligned} c &= \\dfrac{${fr(C, 1)} \\times ${v} \\times 10^{-3}}{${V}} \\\\[8pt] c &= ${fr(c3, 2)} \\times 10^{-3}\\ \\text{mol/L} \\end{aligned}$$`,
            `L'acide est fort, donc $[\\text{H}_3\\text{O}^+] = c$ :$$\\begin{aligned} \\text{pH} &= -\\log\\,(${fr(c3, 2)} \\times 10^{-3}) \\\\[4pt] \\text{pH} &= ${fr(ph, 1)} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Titrer une solution acide',
      source: null,
      generate() {
        const lieu = pick(['un détartrant déjà utilisé, pour savoir s\'il est encore actif', 'une eau de rinçage acide avant son rejet', 'une solution d\'acide préparée la veille, pour vérifier sa concentration']);
        let va, veq, cb, ca;
        do {
          va = pick([10, 20, 25]); veq = randFloat(8, 24, 1); cb = pick([0.05, 0.1, 0.2]);
          ca = parseFloat((cb * veq / va).toFixed(3));
        } while (Math.abs(veq - va) < 1.5);
        return {
          statement: `Une technicienne contrôle ${lieu}. Elle prélève ${va} mL de cette solution, qui contient un monoacide fort. Elle y verse de la soude à ${nb(cb, 2)} mol/L. L'indicateur coloré change de couleur pour ${nb(veq, 1)} mL de soude versés.<br/><br/>Une mole d'acide réagit avec une mole de soude.<br/><br/><strong>Quelle est la concentration de l'acide, en mol/L, arrondie au millième ?</strong>`,
          answer: ca, tolerance: Math.max(0.0006, 0.01 * ca), unit: 'mol/L',
          pieges: [cb * va / veq, cb],
          hint: 'À l\'équivalence, la quantité de soude versée est égale à la quantité d\'acide prélevée. Garde la même unité pour les deux volumes.',
          solution: [
            'À l\'équivalence :$$c_A \\times V_A = c_B \\times V_{B,\\text{éq}}$$',
            `Concentration de l'acide :$$\\begin{aligned} c_A &= \\dfrac{${fr(cb, 2)} \\times ${fr(veq, 1)}}{${va}} \\\\[8pt] c_A &= ${fr(ca, 3)}\\ \\text{mol/L} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Doser les ions hydrogénocarbonate d\'une eau',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2018',
      enonce: 'Une ville fait analyser l\'eau de sa future piscine pour prévoir l\'entartrage des tuyaux. Un laboratoire dose les ions hydrogénocarbonate $\\text{HCO}_3^-$ de 25,0 mL d\'eau avec de l\'acide chlorhydrique à $1{,}0 \\times 10^{-2}\\ \\text{mol/L}$. L\'indicateur coloré vire pour 8,7 mL d\'acide versé.<br/><br/>Masses molaires, en g/mol : H : 1,0 ; C : 12,0 ; O : 16,0.<br/><br/><strong>1. Écris l\'équation de la réaction entre $\\text{HCO}_3^-$ et $\\text{H}_3\\text{O}^+$. Elle produit du dioxyde de carbone et de l\'eau.<br/>2. Calcule la concentration molaire en ions hydrogénocarbonate.<br/>3. Déduis-en leur concentration massique, en mg/L.</strong>',
      correction: [
        '<strong>1.</strong> L\'ion hydrogénocarbonate joue ici le rôle de base :$$\\text{HCO}_3^- + \\text{H}_3\\text{O}^+ \\rightarrow \\text{CO}_2 + 2\\,\\text{H}_2\\text{O}$$',
        '<strong>2.</strong> Une mole d\'ions hydrogénocarbonate réagit avec une mole d\'ions oxonium :$$\\begin{aligned} c &= \\dfrac{c_A \\times V_{A,\\text{éq}}}{V} \\\\[8pt] c &= \\dfrac{1{,}0 \\times 10^{-2} \\times 8{,}7}{25{,}0} \\\\[8pt] c &= 3{,}5 \\times 10^{-3}\\ \\text{mol/L} \\end{aligned}$$',
        '<strong>3.</strong> Masse molaire de l\'ion :$$M = 1{,}0 + 12{,}0 + 3 \\times 16{,}0 = 61{,}0\\ \\text{g/mol}$$Concentration massique, avec la valeur non arrondie $3{,}48 \\times 10^{-3}\\ \\text{mol/L}$ :$$\\begin{aligned} t &= 3{,}48 \\times 10^{-3} \\times 61{,}0 \\\\[4pt] t &= 0{,}212\\ \\text{g/L} = 212\\ \\text{mg/L} \\end{aligned}$$'
      ]
    },
    {
      titre: 'Détartrer un ballon d\'eau chaude',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'Après trois ans d\'utilisation, le ballon solaire d\'un lycée chauffe mal. On estime à 1,0 kg la masse de calcaire $\\text{CaCO}_3$ déposée à l\'intérieur. Le sujet propose de le dissoudre avec de l\'acide chlorhydrique de pH 1 :$$\\text{CaCO}_3 + 2\\,\\text{H}_3\\text{O}^+ \\rightarrow \\text{Ca}^{2+} + \\text{CO}_2 + 3\\,\\text{H}_2\\text{O}$$Masse molaire du calcaire : 100,1 g/mol.<br/><br/><strong>1. Calcule la quantité de matière de calcaire à dissoudre.<br/>2. Déduis-en la quantité d\'ions oxonium nécessaire.<br/>3. Calcule le volume de solution acide à utiliser.<br/>4. Quelles précautions faut-il prendre ?</strong>',
      correction: [
        '<strong>1.</strong> Quantité de calcaire :$$n = \\dfrac{m}{M} = \\dfrac{1000}{100{,}1} = 10\\ \\text{mol}$$',
        '<strong>2.</strong> L\'équation montre que chaque mole de calcaire réagit avec 2 moles d\'ions oxonium :$$n(\\text{H}_3\\text{O}^+) = 2 \\times 10 = 20\\ \\text{mol}$$',
        '<strong>3.</strong> À pH 1, la concentration est de 0,10 mol/L :$$V = \\dfrac{n}{c} = \\dfrac{20}{0{,}10} = 200\\ \\text{L}$$',
        '<strong>4.</strong> On porte des gants et des lunettes et on aère le local, car la réaction dégage du dioxyde de carbone. On rince et on neutralise la solution avant le rejet.<br/><br/>Il faut aussi vérifier que l\'acide convient à la cuve. L\'acide chlorhydrique attaque de nombreux métaux, et ses ions chlorure peuvent piquer l\'acier inoxydable. En pratique, on suit la notice du fabricant du ballon.'
      ]
    },
    {
      titre: 'Un chlore qui ne désinfecte plus',
      type: 'libre',
      source: null,
      enonce: 'Dans une piscine municipale, l\'eau devient trouble alors que la dose de chlore est correcte. Le pH mesuré est de 8,2. L\'agent technique le ramène à 7,2.<br/><br/>La forme désinfectante du chlore est l\'acide hypochloreux $\\text{HClO}$. Sa base associée est l\'ion $\\text{ClO}^-$. Le pKa du couple est de 7,5.<br/><br/><strong>1. Quelle forme domine à pH 8,2 ? Et à pH 7,2 ?<br/>2. Calcule le rapport entre les concentrations de $\\text{ClO}^-$ et de $\\text{HClO}$ dans les deux cas.<br/>3. Quelle part du chlore est sous la forme $\\text{HClO}$ dans chaque cas ? Conclus.</strong>',
      correction: [
        '<strong>1.</strong> À pH 8,2, le pH dépasse le pKa : la base $\\text{ClO}^-$ domine. À pH 7,2, il est inférieur au pKa : l\'acide $\\text{HClO}$ domine.',
        '<strong>2.</strong> On utilise la relation entre pH et pKa :$$\\dfrac{[\\text{ClO}^-]}{[\\text{HClO}]} = 10^{\\text{pH} - \\text{pKa}}$$À pH 8,2 : $10^{0{,}7} = 5{,}0$. À pH 7,2 : $10^{-0{,}3} = 0{,}50$.',
        '<strong>3.</strong> À pH 8,2, il y a 5 parts de $\\text{ClO}^-$ pour 1 part de $\\text{HClO}$ :$$\\dfrac{1}{1 + 5{,}0} = 0{,}17$$À pH 7,2 :$$\\dfrac{1}{1 + 0{,}50} = 0{,}67$$La part active passe de 17 % à 67 %, soit quatre fois plus, sans ajouter de chlore. Il faut donc corriger le pH avant de changer la dose de chlore.'
      ]
    }
  ],

  probleme: {
    context: 'Le bac tampon d\'une piscine, en polyéthylène, est entartré : il contient environ 300 g de calcaire $\\text{CaCO}_3$. L\'exploitant prépare 20 L d\'une solution d\'acide chlorhydrique à 0,50 mol/L à partir d\'un bidon à 7,0 mol/L.<br/><br/>La réaction de détartrage est :$$\\text{CaCO}_3 + 2\\,\\text{H}_3\\text{O}^+ \\rightarrow \\text{Ca}^{2+} + \\text{CO}_2 + 3\\,\\text{H}_2\\text{O}$$Données : masse molaire du calcaire 100 g/mol ; masse molaire de l\'hydrogénocarbonate de sodium 84 g/mol ; une mole de gaz occupe environ 24 L.',
    tasks: [
      'Calculer le volume d\'acide à prélever dans le bidon et décrire la préparation.',
      'Calculer le pH de la solution préparée.',
      'Montrer que l\'acide suffit pour dissoudre tout le calcaire et calculer la quantité d\'acide restante.',
      'Calculer le volume de dioxyde de carbone dégagé et indiquer la précaution à prendre.',
      'Après le nettoyage, on neutralise l\'acide restant avec de l\'hydrogénocarbonate de sodium, qui réagit mole à mole. Calculer la masse nécessaire.'
    ],
    solutions: [
      'Conservation de la quantité d\'acide :$$V_1 = \\dfrac{c_2 \\times V_2}{c_1} = \\dfrac{0{,}50 \\times 20}{7{,}0} = 1{,}4\\ \\text{L}$$On met d\'abord une quinzaine de litres d\'eau dans le récipient. On y verse lentement l\'acide, puis on complète à 20 L.',
      'L\'acide chlorhydrique est fort, donc $[\\text{H}_3\\text{O}^+] = 0{,}50\\ \\text{mol/L}$ :$$\\text{pH} = -\\log 0{,}50 = 0{,}3$$',
      'Quantité d\'acide disponible :$$n_A = 0{,}50 \\times 20 = 10\\ \\text{mol}$$Quantité de calcaire :$$n = \\dfrac{300}{100} = 3{,}0\\ \\text{mol}$$Il faut 2 moles d\'ions oxonium par mole de calcaire, soit 6,0 mol. L\'acide suffit et il en reste :$$10 - 6{,}0 = 4{,}0\\ \\text{mol}$$',
      'Chaque mole de calcaire libère une mole de dioxyde de carbone :$$V = 3{,}0 \\times 24 = 72\\ \\text{L}$$Ce gaz est plus lourd que l\'air et s\'accumule en bas du bac et du local. Il faut ventiler et ne jamais se pencher dans le bac.',
      'Il reste 4,0 mol d\'acide à neutraliser :$$m = n \\times M = 4{,}0 \\times 84 = 336\\ \\text{g}$$On verse la poudre peu à peu, car la réaction dégage encore du dioxyde de carbone, puis on contrôle le pH avant le rejet.'
    ],
    finalAnswer: 'On prélève 1,4 L d\'acide concentré. La solution, de pH 0,3, dissout les 300 g de calcaire et il reste 4,0 mol d\'acide, neutralisées par environ 340 g d\'hydrogénocarbonate de sodium. Aucun produit chloré ne doit entrer en contact avec l\'acide.'
  }
});
