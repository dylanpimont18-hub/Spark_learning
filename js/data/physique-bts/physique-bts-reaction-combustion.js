/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-reaction-combustion.js
   Physique-chimie : réaction chimique, bilan de matière et combustion
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-reaction-combustion',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Réaction chimique et combustion',
  subtitle: 'Équations, quantités de matière, pouvoir calorifique et CO₂ produit',
  keywords: ['Équation de réaction', 'Quantité de matière', 'Réactif limitant', 'Combustion', 'Pouvoir calorifique', 'Dioxyde de carbone'],

  cours: {
    intro: 'Une chaufferie au gaz a besoin d\'air. S\'il en arrive trop peu, la combustion devient incomplète et produit du monoxyde de carbone, un gaz mortel.<br/><br/>Quel débit d\'air prévoir ? Combien de CO₂ la chaudière rejette-t-elle ? Quelle énergie donne un kilogramme de combustible ? L\'équation de la réaction répond aux trois questions.',
    principe: '<strong>Une réaction réorganise les atomes.</strong> Aucun atome ne disparaît, aucun n\'apparaît. C\'est pourquoi on équilibre une équation : il faut le même nombre d\'atomes de chaque élément avant et après.<br/><br/><strong>Les coefficients comptent des moles.</strong> Une balance mesure des masses, un compteur mesure des volumes, mais l\'équation parle en nombre de molécules. On passe donc toujours par la quantité de matière, en moles.<br/><br/><strong>Combustion complète.</strong> Un combustible fait de carbone et d\'hydrogène réagit avec le dioxygène de l\'air. Tout le carbone devient du CO₂ et tout l\'hydrogène devient de l\'eau. L\'énergie libérée dépend du pouvoir calorifique du combustible.<br/><br/><strong>Combustion incomplète.</strong> Si le dioxygène manque, une partie du carbone forme du monoxyde de carbone CO ou de la suie. On perd de l\'énergie et on crée un danger.',
    diagram: {
      title: 'Combustion complète du méthane',
      svg: `
        <svg viewBox="0 0 360 256" role="img" aria-labelledby="rc-t rc-d">
          <title id="rc-t">Bilan de la combustion d'une mole de méthane</title>
          <desc id="rc-d">En haut, une molécule de méthane et deux molécules de dioxygène, soit 16 grammes et 64 grammes. En bas, une molécule de dioxyde de carbone et deux molécules d'eau, soit 44 grammes et 36 grammes. Le total est de 80 grammes avant et après.</desc>
          <path class="trait-doux" d="M53 41L43 31M71 41L81 31M53 59L43 69M71 59L81 69"/>
          <circle class="trait" cx="62" cy="50" r="13"/>
          <circle class="trait-doux" cx="37" cy="25" r="9"/><circle class="trait-doux" cx="87" cy="25" r="9"/>
          <circle class="trait-doux" cx="37" cy="75" r="9"/><circle class="trait-doux" cx="87" cy="75" r="9"/>
          <text class="texte" x="62" y="55" font-size="13" text-anchor="middle">C</text>
          <text class="texte" x="37" y="30" font-size="13" text-anchor="middle">H</text>
          <text class="texte" x="87" y="30" font-size="13" text-anchor="middle">H</text>
          <text class="texte" x="37" y="80" font-size="13" text-anchor="middle">H</text>
          <text class="texte" x="87" y="80" font-size="13" text-anchor="middle">H</text>
          <text class="texte" x="122" y="55" font-size="16" text-anchor="middle">+</text>
          <circle class="froid" cx="158" cy="50" r="12"/><circle class="froid" cx="182" cy="50" r="12"/>
          <circle class="froid" cx="222" cy="50" r="12"/><circle class="froid" cx="246" cy="50" r="12"/>
          <text class="texte" x="158" y="55" font-size="13" text-anchor="middle">O</text>
          <text class="texte" x="182" y="55" font-size="13" text-anchor="middle">O</text>
          <text class="texte" x="222" y="55" font-size="13" text-anchor="middle">O</text>
          <text class="texte" x="246" y="55" font-size="13" text-anchor="middle">O</text>
          <text class="texte" x="62" y="108" font-size="13" text-anchor="middle">CH₄ : 16 g</text>
          <text class="texte" x="202" y="108" font-size="13" text-anchor="middle">2 O₂ : 64 g</text>
          <text class="accent" x="318" y="108" font-size="13" text-anchor="middle">80 g</text>
          <path class="chaud" d="M126 122V152M121.500 145L126 153L130.500 145"/>
          <text class="texte" x="140" y="142" font-size="13">Combustion et chaleur</text>
          <circle class="froid" cx="38" cy="190" r="12"/><circle class="trait" cx="62" cy="190" r="12"/><circle class="froid" cx="86" cy="190" r="12"/>
          <text class="texte" x="38" y="195" font-size="13" text-anchor="middle">O</text>
          <text class="texte" x="62" y="195" font-size="13" text-anchor="middle">C</text>
          <text class="texte" x="86" y="195" font-size="13" text-anchor="middle">O</text>
          <text class="texte" x="122" y="195" font-size="16" text-anchor="middle">+</text>
          <circle class="froid" cx="168" cy="184" r="12"/><circle class="trait-doux" cx="151" cy="197" r="9"/><circle class="trait-doux" cx="185" cy="197" r="9"/>
          <circle class="froid" cx="236" cy="184" r="12"/><circle class="trait-doux" cx="219" cy="197" r="9"/><circle class="trait-doux" cx="253" cy="197" r="9"/>
          <text class="texte" x="168" y="187" font-size="13" text-anchor="middle">O</text>
          <text class="texte" x="151" y="202" font-size="13" text-anchor="middle">H</text>
          <text class="texte" x="185" y="202" font-size="13" text-anchor="middle">H</text>
          <text class="texte" x="236" y="187" font-size="13" text-anchor="middle">O</text>
          <text class="texte" x="219" y="202" font-size="13" text-anchor="middle">H</text>
          <text class="texte" x="253" y="202" font-size="13" text-anchor="middle">H</text>
          <text class="texte" x="62" y="238" font-size="13" text-anchor="middle">CO₂ : 44 g</text>
          <text class="texte" x="202" y="238" font-size="13" text-anchor="middle">2 H₂O : 36 g</text>
          <text class="accent" x="318" y="238" font-size="13" text-anchor="middle">80 g</text>
        </svg>`,
      caption: 'Pour une mole de méthane : les atomes sont les mêmes avant et après, donc la masse totale aussi.'
    },
    definitions: [
      { term: 'Mole', def: 'Paquet de $6{,}02 \\times 10^{23}$ particules identiques. C\'est l\'unité de la quantité de matière $n$.' },
      { term: 'Masse molaire $M$', def: 'Masse d\'une mole, en g/mol. Pour une molécule, on additionne les masses molaires de tous ses atomes. Exemple : CO₂ a pour masse molaire $12 + 2 \\times 16 = 44$ g/mol.' },
      { term: 'Volume molaire $V_{\\text{m}}$', def: 'Volume d\'une mole de gaz. Il est le même pour tous les gaz, mais il dépend de la température et de la pression : 22,4 L/mol à 0 °C, environ 24 L/mol à 20 °C, sous la pression atmosphérique.' },
      { term: 'Réactif limitant', def: 'Réactif entièrement consommé en premier. Il arrête la réaction et fixe les quantités de produits.' },
      { term: 'Combustible et comburant', def: 'Le combustible est l\'espèce qui brûle (gaz, fioul, bois). Le comburant est l\'espèce qui le fait brûler : en chaufferie, c\'est le dioxygène de l\'air.' },
      { term: 'Pouvoir calorifique inférieur (PCI)', def: 'Énergie libérée par la combustion complète de 1 kg (ou de 1 m³) de combustible, quand l\'eau produite reste à l\'état de vapeur.' },
      { term: 'Pouvoir calorifique supérieur (PCS)', def: 'Même énergie, à laquelle s\'ajoute la chaleur récupérée si toute la vapeur d\'eau produite se condense. Le PCS est donc plus grand que le PCI.' }
    ],
    formulas: [
      { tex: 'n = \\dfrac{m}{M}', legende: '$n$ : quantité de matière (mol)<br/>$m$ : masse (g)<br/>$M$ : masse molaire (g/mol)' },
      { tex: 'n = \\dfrac{V}{V_{\\text{m}}}', legende: 'Pour un gaz<br/>$V$ : volume (L)<br/>$V_{\\text{m}}$ : volume molaire (L/mol)' },
      { tex: '\\text{C}_x\\text{H}_y + \\left(x + \\dfrac{y}{4}\\right)\\text{O}_2 \\rightarrow x\\,\\text{CO}_2 + \\dfrac{y}{2}\\,\\text{H}_2\\text{O}', legende: 'Combustion complète d\'un hydrocarbure<br/>$x$ et $y$ : nombres d\'atomes de carbone et d\'hydrogène' },
      { tex: 'E = m \\times PCI', legende: '$E$ : énergie libérée (MJ)<br/>$m$ : masse de combustible (kg)<br/>$PCI$ : pouvoir calorifique inférieur (MJ/kg)<br/>Rappel : 1 kWh = 3,6 MJ' },
      { tex: 'V_{\\text{air}} = \\dfrac{V_{\\text{O}_2}}{0{,}21}', legende: '$V_{\\text{air}}$ : volume d\'air juste nécessaire<br/>$V_{\\text{O}_2}$ : volume de dioxygène nécessaire, dans la même unité<br/>L\'air contient 21 % de dioxygène en volume' }
    ],
    method: {
      title: 'Passer d\'une masse de combustible à un volume d\'air ou à une masse de CO₂',
      steps: [
        'Écrire l\'équation. Équilibrer d\'abord le carbone, puis l\'hydrogène, et le dioxygène en dernier.',
        'Convertir la masse de combustible en grammes, puis calculer sa quantité de matière.',
        'Utiliser les coefficients de l\'équation pour trouver la quantité de matière de dioxygène ou de CO₂.',
        'Revenir à la grandeur demandée : une masse avec la masse molaire, un volume avec le volume molaire.',
        'Pour l\'air, diviser le volume de dioxygène par 0,21.'
      ]
    },
    example: {
      statement: 'Un générateur d\'air chaud de chantier brûle 1 kg de propane C₃H₈. Le chef de chantier veut connaître le volume d\'air consommé et la masse de CO₂ rejetée.<br/><br/>Données : masses molaires de H, C et O : 1, 12 et 16 g/mol ; volume molaire : 24 L/mol.',
      steps: [
        'Équation équilibrée. Il y a 3 C, donc 3 CO₂ ; 8 H, donc 4 H₂O. Cela fait $3 \\times 2 + 4 = 10$ atomes d\'oxygène, donc 5 O₂ :$$\\text{C}_{3}\\text{H}_{8} + 5\\,\\text{O}_{2} \\rightarrow 3\\,\\text{CO}_{2} + 4\\,\\text{H}_{2}\\text{O}$$',
        'Quantité de matière de propane, avec $M = 3 \\times 12 + 8 \\times 1 = 44$ g/mol :$$\\begin{aligned} n &= \\dfrac{m}{M} \\\\[8pt] n &= \\dfrac{1000}{44} = 22{,}7\\ \\text{mol} \\end{aligned}$$',
        'Volume de dioxygène, 5 moles pour 1 mole de propane :$$\\begin{aligned} V_{\\text{O}_{2}} &= 5 \\times 22{,}7 \\times 24 \\\\[8pt] V_{\\text{O}_{2}} &= 2724\\ \\text{L} = 2{,}72\\ \\text{m}^{3} \\end{aligned}$$',
        'Volume d\'air :$$\\begin{aligned} V_{\\text{air}} &= \\dfrac{2{,}72}{0{,}21} \\\\[8pt] V_{\\text{air}} &= 13{,}0\\ \\text{m}^{3} \\end{aligned}$$',
        'Masse de CO₂, 3 moles pour 1 mole de propane :$$\\begin{aligned} m_{\\text{CO}_{2}} &= 3 \\times 22{,}7 \\times 44 \\\\[8pt] m_{\\text{CO}_{2}} &= 2996\\ \\text{g} \\approx 3{,}0\\ \\text{kg} \\end{aligned}$$'
      ],
      answer: 'Brûler 1 kg de propane consomme environ 13 m³ d\'air et rejette 3 kg de CO₂. Un tel appareil ne s\'utilise jamais dans un local fermé.'
    },
    piege: '<strong>Lire les coefficients comme des kilogrammes.</strong> L\'équation du méthane montre 1 CH₄ pour 2 O₂. Cela ne veut pas dire 2 kg de dioxygène pour 1 kg de méthane.<br/><br/>Les coefficients comptent des moles : 16 g de méthane réagissent avec 64 g de dioxygène, donc 1 kg de méthane en demande 4 kg. Il faut toujours passer par les moles.',
    recap: [
      'Dans une réaction, les atomes sont conservés : on équilibre l\'équation avant tout calcul.',
      'Les coefficients relient des quantités de matière, jamais directement des masses.',
      'Une combustion complète donne du CO₂ et de l\'eau. Si le dioxygène manque, elle produit du CO et de la suie.',
      'L\'énergie libérée est le produit de la masse de combustible par son pouvoir calorifique.',
      'Pour comparer deux combustibles, on compare le CO₂ produit pour la même énergie, pas pour la même masse.'
    ]
  },

  quiz: [
    {
      q: 'On équilibre la combustion complète du propane : $\\text{C}_{3}\\text{H}_{8} + a\\,\\text{O}_{2} \\rightarrow 3\\,\\text{CO}_{2} + 4\\,\\text{H}_{2}\\text{O}$. Que vaut $a$ ?',
      options: ['3', '5', '7', '10'],
      answer: 1,
      correction: 'À droite, il y a $3 \\times 2 + 4 \\times 1 = 10$ atomes d\'oxygène, donc 5 molécules O₂. Répondre 10 revient à compter les atomes d\'oxygène au lieu des molécules.'
    },
    {
      q: 'Quelle quantité de matière contient 1 kg de méthane CH₄, de masse molaire 16 g/mol ?',
      options: ['16 mol', '0,0625 mol', '16 000 mol', '62,5 mol'],
      answer: 3,
      correction: 'La masse doit être en grammes :$$n = \\dfrac{1000}{16} = 62{,}5\\ \\text{mol}$$Sans la conversion, on trouve 0,0625 mol. La multiplication donne 16 000.'
    },
    {
      q: 'L\'arrivée d\'air d\'une chaufferie au gaz est bouchée par des cartons. Quel est le principal danger ?',
      options: [
        'La formation de CO, un gaz toxique et sans odeur',
        'La formation de CO, un gaz toxique à l\'odeur piquante',
        'La formation de vapeur d\'eau, qui éteint la flamme',
        'La formation de dioxygène, qui accélère la combustion'
      ],
      answer: 0,
      correction: 'Le manque de dioxygène provoque une combustion incomplète, qui produit du monoxyde de carbone. Il est incolore et inodore : on ne le remarque pas, d\'où sa gravité et l\'utilité d\'un détecteur.'
    },
    {
      q: 'On mélange 1 mol de méthane et 1,5 mol de dioxygène. L\'équation est $\\text{CH}_{4} + 2\\,\\text{O}_{2} \\rightarrow \\text{CO}_{2} + 2\\,\\text{H}_{2}\\text{O}$. Quel est le réactif limitant ?',
      options: [
        'Le méthane, car il y en a moins',
        'Le méthane, car son coefficient est le plus petit',
        'Le dioxygène, car il en faudrait 2 mol',
        'Il n\'y en a pas, car tout est consommé'
      ],
      answer: 2,
      correction: 'Brûler 1 mol de méthane demande 2 mol de dioxygène ; il n\'y en a que 1,5. Le dioxygène s\'épuise donc en premier. Comparer directement 1 et 1,5 oublie les coefficients.'
    },
    {
      q: 'D\'où vient l\'écart entre le PCS et le PCI d\'un gaz ?',
      options: [
        'De la chaleur perdue par les parois de la chaudière',
        'De la condensation de la vapeur d\'eau produite',
        'De l\'azote de l\'air, chauffé par la flamme',
        'Du gaz qui n\'a pas brûlé dans la chaudière'
      ],
      answer: 1,
      correction: 'Le PCS compte en plus la chaleur libérée par la vapeur d\'eau quand elle se condense. Les pertes et le gaz non brûlé dépendent de la chaudière : ils ne font pas partie du pouvoir calorifique.'
    },
    {
      q: 'Quelle masse de CO₂ produit la combustion complète de 1 kg de méthane ? Masses molaires : CH₄ 16 g/mol ; CO₂ 44 g/mol.',
      options: ['1 kg', '0,36 kg', '2,25 kg', '2,75 kg'],
      answer: 3,
      correction: 'Une mole de méthane donne une mole de CO₂ :$$m = 1 \\times \\dfrac{44}{16} = 2{,}75\\ \\text{kg}$$Le CO₂ est plus lourd que le méthane brûlé, car il contient aussi l\'oxygène pris dans l\'air. 2,25 kg est la masse d\'eau produite.'
    },
    {
      q: 'Dans une chaudière à gaz, quel est le comburant ?',
      options: ['Le dioxygène de l\'air', 'Le gaz naturel', 'L\'étincelle du brûleur', 'Le diazote de l\'air'],
      answer: 0,
      correction: 'Le comburant fait brûler le combustible : c\'est le dioxygène. Le gaz naturel est le combustible, l\'étincelle apporte seulement l\'énergie de départ, et le diazote ne participe presque pas.'
    },
    {
      q: 'On veut comparer l\'impact du gaz et du fioul sur le climat. Quelle grandeur faut-il comparer ?',
      options: [
        'Le CO₂ produit par kilogramme brûlé',
        'Le CO₂ produit par litre brûlé',
        'Le CO₂ produit par kilowattheure fourni',
        'Le CO₂ produit par heure de marche'
      ],
      answer: 2,
      correction: 'Le bâtiment a besoin d\'une énergie, pas d\'une masse de combustible. Un kilogramme de gaz et un kilogramme de fioul ne donnent pas la même énergie : la comparaison par kilogramme est trompeuse.'
    },
    {
      q: 'Une réaction chimique a lieu dans un récipient fermé. Quelle grandeur est toujours conservée ?',
      options: [
        'Le nombre total de molécules',
        'Le volume total des gaz',
        'Le nombre d\'atomes de chaque élément',
        'La masse de chaque réactif'
      ],
      answer: 2,
      correction: 'Les atomes se réorganisent sans se créer ni disparaître. Le nombre de molécules peut changer : la combustion du propane remplace 6 molécules par 7.'
    },
    {
      q: 'Une combustion consomme 4,2 m³ de dioxygène. L\'air contient 21 % de dioxygène. Quel volume d\'air faut-il ?',
      options: ['0,9 m³', '5,1 m³', '20 m³', '88 m³'],
      answer: 2,
      correction: 'Le dioxygène représente 21 % de l\'air :$$V_{\\text{air}} = \\dfrac{4{,}2}{0{,}21} = 20\\ \\text{m}^{3}$$Multiplier par 0,21 donne 0,9 m³ : il est impossible qu\'il faille moins d\'air que de dioxygène.'
    }
  ],

  exercices: [
    {
      titre: 'Masse de CO₂ rejetée par un appareil',
      source: null,
      generate() {
        const c = pick([
          { t: 'Un boulanger chauffe son four', g: 'méthane', f: 'CH₄', M: 16, x: 1, m: [8, 30] },
          { t: 'Un artisan chauffe son atelier bien ventilé', g: 'butane', f: 'C₄H₁₀', M: 58, x: 4, m: [2, 13] },
          { t: 'Un maçon sèche une dalle avec un canon à air chaud', g: 'propane', f: 'C₃H₈', M: 44, x: 3, m: [5, 35] },
          { t: 'Un maraîcher chauffe une petite serre', g: 'propane', f: 'C₃H₈', M: 44, x: 3, m: [10, 50] }
        ]);
        const m = rand(c.m[0], c.m[1]);
        const n = parseFloat((m * 1000 / c.M).toFixed(1)), nc = parseFloat((n * c.x).toFixed(1));
        const r = parseFloat((nc * 44 / 1000).toFixed(1));
        const eq = { 1: '$$\\text{CH}_{4} + 2\\,\\text{O}_{2} \\rightarrow \\text{CO}_{2} + 2\\,\\text{H}_{2}\\text{O}$$', 3: '$$\\text{C}_{3}\\text{H}_{8} + 5\\,\\text{O}_{2} \\rightarrow 3\\,\\text{CO}_{2} + 4\\,\\text{H}_{2}\\text{O}$$', 4: '$$2\\,\\text{C}_{4}\\text{H}_{10} + 13\\,\\text{O}_{2} \\rightarrow 8\\,\\text{CO}_{2} + 10\\,\\text{H}_{2}\\text{O}$$' }[c.x];
        return {
          statement: `${c.t} avec du ${c.g} ${c.f}. Il en brûle ${m} kg dans la journée, avec assez d'air pour une combustion complète. Il veut estimer ses rejets.<br/><br/>Masses molaires de H, C et O : 1, 12 et 16 g/mol.<br/><br/><strong>Quelle masse de CO₂ a été rejetée, en kg, arrondie au dixième ?</strong>`,
          answer: r, tolerance: Math.max(0.15, 0.01 * r), unit: 'kg',
          pieges: [m, m * c.x * 28 / c.M, m * c.M / (44 * c.x)].concat(c.x > 1 ? [m * 44 / c.M] : []),
          hint: 'Calcule d\'abord la quantité de matière de combustible. Tout son carbone se retrouve dans le CO₂ : une molécule qui contient plusieurs atomes de carbone donne autant de molécules de CO₂.',
          solution: [
            `Équation de la combustion complète :${eq}`,
            `Quantité de matière de ${c.g}, de masse molaire ${c.M} g/mol :$$\\begin{aligned} n &= \\dfrac{${m * 1000}}{${c.M}} \\\\[8pt] n &= ${fr(n, 1)}\\ \\text{mol} \\end{aligned}$$`,
            `Chaque molécule contient ${c.x} atome${c.x > 1 ? 's' : ''} de carbone :$$n_{\\text{CO}_{2}} = ${c.x} \\times ${fr(n, 1)} = ${fr(nc, 1)}\\ \\text{mol}$$`,
            `Masse de CO₂, de masse molaire 44 g/mol :$$\\begin{aligned} m_{\\text{CO}_{2}} &= \\dfrac{${fr(nc, 1)} \\times 44}{1000} \\\\[8pt] m_{\\text{CO}_{2}} &= ${fr(r, 1)}\\ \\text{kg} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'CO₂ annuel d\'une chaudière au gaz',
      source: null,
      generate() {
        const c = pick([
          { t: 'un groupe scolaire', E: [150, 400] }, { t: 'une maison individuelle', E: [12, 28] },
          { t: 'une résidence de 30 logements', E: [180, 320] }, { t: 'un gymnase', E: [90, 220] }
        ]);
        const E = rand(c.E[0], c.E[1]);
        const m = Math.round(E * 1000 * 3.6 / 50), r = parseFloat((m * 2.75 / 1000).toFixed(1));
        return {
          statement: `Clara prépare le bilan carbone de l'exploitation ${dElide(c.t)}. La facture de gaz indique une énergie de ${nb(E * 1000)} kWh sur l'année. Elle assimile le gaz naturel à du méthane, de PCI 50 MJ/kg.<br/><br/>Elle a déjà établi que 1 kg de méthane produit 2,75 kg de CO₂ en brûlant.<br/><br/><strong>Quelle masse de CO₂ la chaudière a-t-elle rejetée dans l'année, en tonnes, arrondie au dixième ?</strong>`,
          answer: r, tolerance: Math.max(0.06, 0.01 * r), unit: 't',
          pieges: [E / 50 * 2.75, E * 3.6 / 50, E * 3.6 / 50 / 2.75],
          hint: 'Le PCI est en MJ/kg : convertis d\'abord l\'énergie en mégajoules. Un kilowattheure vaut 3,6 MJ.',
          solution: [
            `Énergie en mégajoules :$$E = ${E * 1000} \\times 3{,}6 = ${fr(parseFloat((E * 3600).toFixed(0)))}\\ \\text{MJ}$$`,
            `Masse de méthane brûlée :$$\\begin{aligned} m &= \\dfrac{E}{PCI} \\\\[8pt] m &= \\dfrac{${E * 3600}}{50} = ${m}\\ \\text{kg} \\end{aligned}$$`,
            `Masse de CO₂ :$$\\begin{aligned} m_{\\text{CO}_{2}} &= 2{,}75 \\times ${m} \\\\[8pt] m_{\\text{CO}_{2}} &= ${Math.round(m * 2.75)}\\ \\text{kg} \\\\[8pt] m_{\\text{CO}_{2}} &= ${fr(r, 1)}\\ \\text{t} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Débit d\'air d\'une chaufferie au gaz',
      source: 'D\'après le sujet de BTS FED, session 2024',
      generate() {
        const c = pick([
          { t: 'd\'un musée', P: [40, 90] }, { t: 'd\'une école', P: [10, 30] },
          { t: 'd\'un hôtel', P: [15, 45] }, { t: 'd\'une piscine municipale', P: [35, 80] }
        ]);
        const P = 10 * rand(c.P[0], c.P[1]);
        const m = parseFloat((P * 3.6 / 50).toFixed(1)), n = Math.round(m * 1000 / 16);
        const vo = parseFloat((2 * n * 0.024).toFixed(1)), va = Math.round(vo / 0.21);
        return {
          statement: `Le bureau d'études vérifie la ventilation de la chaufferie ${c.t}. À plein régime, le gaz apporte une puissance de ${P} kW au brûleur. On l'assimile à du méthane, de PCI 50 MJ/kg et de masse molaire 16 g/mol. Il brûle selon l'équation :$$\\text{CH}_{4} + 2\\,\\text{O}_{2} \\rightarrow \\text{CO}_{2} + 2\\,\\text{H}_{2}\\text{O}$$Le volume molaire des gaz est de 24 L/mol et l'air contient 21 % de dioxygène.<br/><br/><strong>Quel volume d'air la combustion consomme-t-elle en une heure, en m³, arrondi à l'unité ?</strong>`,
          answer: va, tolerance: Math.max(1, Math.round(0.015 * va)), unit: 'm³',
          pieges: [va / 2, vo, vo * 0.21, va * 16 / 32],
          hint: 'Calcule l\'énergie apportée en une heure, en MJ, puis la masse de méthane. Passe ensuite en moles. Attention : il faut 2 moles de dioxygène par mole de méthane.',
          solution: [
            `Énergie apportée en une heure (3 600 s) :$$E = ${P} \\times 3600 = ${P * 3600}\\ \\text{kJ} = ${fr(parseFloat((P * 3.6).toFixed(0)))}\\ \\text{MJ}$$`,
            `Masse de méthane :$$m = \\dfrac{${parseFloat((P * 3.6).toFixed(0))}}{50} = ${fr(m, 1)}\\ \\text{kg}$$`,
            `Quantité de matière de méthane :$$n = \\dfrac{${Math.round(m * 1000)}}{16} = ${n}\\ \\text{mol}$$`,
            `Volume de dioxygène, avec 24 L = 0,024 m³ par mole :$$V_{\\text{O}_{2}} = 2 \\times ${n} \\times 0{,}024 = ${fr(vo, 1)}\\ \\text{m}^{3}$$`,
            `Volume d'air :$$V_{\\text{air}} = \\dfrac{${fr(vo, 1)}}{0{,}21} = ${va}\\ \\text{m}^{3}$$C'est le minimum théorique. En pratique, un brûleur fonctionne avec un excès d'air.`
          ]
        };
      }
    },
    {
      titre: 'L\'air d\'une chaudière au bois',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2021',
      enonce: 'Un magasin de meubles se chauffe avec une chaudière biomasse, qui fonctionne sans arrêt en novembre et décembre, soit 61 jours. Le stock de bois était de 30 t au 1er novembre et de 52 t au 1er janvier. Entre les deux, 138,82 t ont été livrées.<br/><br/>On assimile le bois à de la cellulose, qui brûle selon :$$\\text{C}_{6}\\text{H}_{10}\\text{O}_{5} + 6\\,\\text{O}_{2} \\rightarrow 6\\,\\text{CO}_{2} + 5\\,\\text{H}_{2}\\text{O}$$Données : masses molaires de H, C et O : 1, 12 et 16 g/mol ; volume molaire 24 L/mol ; 21 % de dioxygène dans l\'air.<br/><br/><strong>1. Calcule la masse moyenne de bois brûlée par jour.<br/>2. Calcule le volume de dioxygène consommé par jour.<br/>3. Déduis-en le débit d\'air minimal de la chaufferie, en m³/h.</strong>',
      correction: [
        '<strong>1.</strong> Bois brûlé en 61 jours : stock de départ, plus livraisons, moins stock final.$$\\begin{aligned} m &= 30 + 138{,}82 - 52 \\\\[8pt] m &= 116{,}82\\ \\text{t} \\end{aligned}$$Par jour :$$\\dfrac{116820}{61} = 1915\\ \\text{kg}$$',
        '<strong>2.</strong> Masse molaire de la cellulose :$$M = 6 \\times 12 + 10 \\times 1 + 5 \\times 16 = 162\\ \\text{g/mol}$$Quantité de matière brûlée par jour :$$n = \\dfrac{1915000}{162} = 11821\\ \\text{mol}$$Il faut 6 moles de dioxygène par mole de cellulose :$$\\begin{aligned} V_{\\text{O}_{2}} &= 6 \\times 11821 \\times 0{,}024 \\\\[8pt] V_{\\text{O}_{2}} &= 1702\\ \\text{m}^{3} \\end{aligned}$$',
        '<strong>3.</strong> Volume d\'air par jour :$$V_{\\text{air}} = \\dfrac{1702}{0{,}21} = 8105\\ \\text{m}^{3}$$Débit horaire :$$q_v = \\dfrac{8105}{24} = 338\\ \\text{m}^{3}\\text{/h}$$C\'est un minimum : une chaudière à bois a besoin d\'un excès d\'air pour brûler complètement.'
      ]
    },
    {
      titre: 'Gaz ou bois : quel combustible choisir ?',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2022',
      enonce: 'La chaufferie d\'un site industriel a une chaudière principale à plaquettes forestières et une chaudière de secours au gaz naturel, assimilé à du méthane. On compare leurs rejets de CO₂.<br/><br/>Données : masse molaire du méthane 16 g/mol ; volume molaire 22,4 L/mol ; brûler 1 kg de plaquettes produit 730 L de CO₂. On prend pour PCI 13,9 kWh/kg pour le méthane et 3,7 kWh/kg pour les plaquettes.<br/><br/><strong>1. Écris l\'équation de la combustion complète du méthane.<br/>2. Calcule le volume de CO₂ produit par 1 kg de méthane.<br/>3. Compare les deux combustibles par kilogramme, puis par kilowattheure.<br/>4. Pourquoi le bois reste-t-il considéré comme un bon choix pour le climat ?</strong>',
      correction: [
        '<strong>1.</strong>$$\\text{CH}_{4} + 2\\,\\text{O}_{2} \\rightarrow \\text{CO}_{2} + 2\\,\\text{H}_{2}\\text{O}$$',
        '<strong>2.</strong> Quantité de matière de méthane :$$n = \\dfrac{1000}{16} = 62{,}5\\ \\text{mol}$$Une mole de méthane donne une mole de CO₂ :$$V_{\\text{CO}_{2}} = 62{,}5 \\times 22{,}4 = 1400\\ \\text{L}$$',
        '<strong>3.</strong> Par kilogramme, le bois rejette deux fois moins de CO₂ : 730 L contre 1 400 L. Mais il fournit aussi beaucoup moins d\'énergie.<br/><br/>Par kilowattheure, pour le méthane :$$\\dfrac{1400}{13{,}9} = 101\\ \\text{L/kWh}$$Pour les plaquettes :$$\\dfrac{730}{3{,}7} = 197\\ \\text{L/kWh}$$À énergie égale, la cheminée de la chaudière à bois rejette presque deux fois plus de CO₂.',
        '<strong>4.</strong> Le CO₂ du bois a été pris dans l\'air par l\'arbre pendant sa croissance. Si la forêt est gérée durablement, les arbres qui repoussent l\'absorbent de nouveau. Celui du gaz naturel vient d\'un carbone enfoui depuis des millions d\'années : il s\'ajoute à l\'atmosphère.<br/><br/>Pour le bois, on compte donc surtout l\'énergie dépensée pour le couper, le broyer et le transporter.'
      ]
    },
    {
      titre: 'La chaleur cachée dans les fumées',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'Un lycée possède une chaudière à condensation au gaz. Brûler 1 kg de méthane produit 2,25 kg d\'eau. À la sortie du corps de chauffe, cette eau est de la vapeur à 170 °C. L\'échangeur la refroidit et elle ressort liquide, à 45 °C.<br/><br/>Données : chaleur latente de vaporisation de l\'eau 2 260 kJ/kg ; capacité thermique massique 2,01 kJ/(kg·K) pour la vapeur et 4,20 kJ/(kg·K) pour l\'eau liquide ; PCI du méthane 50 000 kJ/kg. On suppose que toute la vapeur se condense à 100 °C.<br/><br/><strong>1. Retrouve la masse d\'eau produite, avec les masses molaires 16 g/mol pour CH₄ et 18 g/mol pour H₂O.<br/>2. Calcule la chaleur récupérée à chacune des trois étapes.<br/>3. Quelle étape domine ? Compare-la au PCI.</strong>',
      correction: [
        '<strong>1.</strong> Quantité de matière de méthane : 62,5 mol. Chaque mole donne 2 moles d\'eau :$$\\begin{aligned} m &= 2 \\times 62{,}5 \\times 18 \\\\[8pt] m &= 2250\\ \\text{g} = 2{,}25\\ \\text{kg} \\end{aligned}$$',
        '<strong>2.</strong> Refroidissement de la vapeur, de 170 °C à 100 °C :$$Q_1 = 2{,}25 \\times 2{,}01 \\times 70 = 317\\ \\text{kJ}$$Condensation à 100 °C :$$Q_2 = 2{,}25 \\times 2260 = 5085\\ \\text{kJ}$$Refroidissement de l\'eau liquide, de 100 °C à 45 °C :$$Q_3 = 2{,}25 \\times 4{,}20 \\times 55 = 520\\ \\text{kJ}$$',
        '<strong>3.</strong> La condensation domine largement. Rapportée au PCI :$$\\dfrac{5085}{50000} = 0{,}10$$Elle représente environ 10 % du PCI. C\'est l\'écart entre le PCS et le PCI du méthane, et la raison d\'être de ces chaudières.<br/><br/>En réalité, la condensation commence à une température plus basse, un peu sous 60 °C pour le gaz naturel, car la vapeur est mélangée à d\'autres gaz. L\'eau de retour du chauffage doit donc être assez froide.'
      ]
    },
    {
      titre: 'Alerte au monoxyde de carbone',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2024',
      enonce: 'Dans la chaufferie d\'un musée, la grille d\'arrivée d\'air est en partie bouchée. La fiche de sécurité du monoxyde de carbone indique : gaz extrêmement inflammable ; toxique par inhalation ; peut nuire au fœtus ; risque avéré d\'effets graves pour les organes à la suite d\'une exposition prolongée ou répétée.<br/><br/><strong>1. Écris l\'équation de la combustion du méthane qui donne seulement du CO et de l\'eau.<br/>2. Compare la quantité de dioxygène nécessaire avec celle d\'une combustion complète.<br/>3. Rédige une note de quelques lignes pour le gardien du site.</strong>',
      correction: [
        '<strong>1.</strong>$$2\\,\\text{CH}_{4} + 3\\,\\text{O}_{2} \\rightarrow 2\\,\\text{CO} + 4\\,\\text{H}_{2}\\text{O}$$Vérification de l\'oxygène : 6 atomes à gauche, $2 + 4 = 6$ à droite.',
        '<strong>2.</strong> La combustion incomplète consomme 1,5 mole de dioxygène par mole de méthane, contre 2 moles pour la combustion complète. C\'est donc bien le manque de dioxygène qui conduit au CO.',
        '<strong>3.</strong> Exemple de note :<br/><br/>« La grille d\'air de la chaufferie doit rester libre en permanence. Si l\'air manque, la chaudière produit du monoxyde de carbone. Ce gaz ne se voit pas et ne se sent pas. Il est toxique, il peut tuer en peu de temps, il est dangereux pour les femmes enceintes et il est inflammable.<br/><br/>En cas de maux de tête, de nausées ou d\'alarme du détecteur : sortir, aérer si c\'est possible sans s\'exposer, appeler les secours, et ne pas entrer dans le local avant leur accord. »'
      ]
    }
  ],

  probleme: {
    context: 'Une école est chauffée au fioul. Les combustibles apportent 150 000 kWh par an à la chaudière. La commune étudie un passage au gaz naturel et veut connaître le gain en CO₂, à énergie égale.<br/><br/>On assimile le fioul à un hydrocarbure de formule C₁₄H₃₀, de PCI 11,9 kWh/kg, et le gaz naturel à du méthane CH₄, de PCI 13,9 kWh/kg. Masses molaires de H, C et O : 1, 12 et 16 g/mol.',
    tasks: [
      'Écrire et équilibrer l\'équation de la combustion complète de C₁₄H₃₀.',
      'Calculer la masse de CO₂ produite par 1 kg de fioul.',
      'Calculer la masse de fioul brûlée par an, puis la masse de CO₂ rejetée.',
      'Faire le même calcul pour le méthane, sachant que 1 kg de méthane donne 2,75 kg de CO₂.',
      'Calculer la baisse des rejets, en pourcentage, et commenter.'
    ],
    solutions: [
      'Il y a 14 C, donc 14 CO₂, et 30 H, donc 15 H₂O. Cela fait $28 + 15 = 43$ atomes d\'oxygène, soit 21,5 O₂. On double tout pour avoir des nombres entiers :$$2\\,\\text{C}_{14}\\text{H}_{30} + 43\\,\\text{O}_{2} \\rightarrow 28\\,\\text{CO}_{2} + 30\\,\\text{H}_{2}\\text{O}$$',
      'Masse molaire :$$M = 14 \\times 12 + 30 \\times 1 = 198\\ \\text{g/mol}$$Quantité de matière dans 1 kg :$$n = \\dfrac{1000}{198} = 5{,}05\\ \\text{mol}$$Une mole de fioul donne 14 moles de CO₂ :$$\\begin{aligned} m_{\\text{CO}_{2}} &= 14 \\times 5{,}05 \\times 44 \\\\[8pt] m_{\\text{CO}_{2}} &= 3111\\ \\text{g} \\approx 3{,}11\\ \\text{kg} \\end{aligned}$$',
      'Masse de fioul par an :$$m = \\dfrac{150000}{11{,}9} = 12605\\ \\text{kg}$$Masse de CO₂ :$$12605 \\times 3{,}11 = 39202\\ \\text{kg} \\approx 39{,}2\\ \\text{t}$$',
      'Masse de méthane par an :$$m = \\dfrac{150000}{13{,}9} = 10791\\ \\text{kg}$$Masse de CO₂ :$$10791 \\times 2{,}75 = 29675\\ \\text{kg} \\approx 29{,}7\\ \\text{t}$$',
      'Baisse des rejets :$$\\begin{aligned} \\dfrac{39{,}2 - 29{,}7}{39{,}2} &= 0{,}24 \\end{aligned}$$Les rejets de CO₂ diminuent de 24 %. Le méthane contient plus d\'hydrogène par atome de carbone : une plus grande part de l\'énergie vient de la formation d\'eau.'
    ],
    finalAnswer: 'Passer du fioul au gaz éviterait environ 9,5 t de CO₂ par an, soit 24 %. Le gaz reste une énergie fossile. Isoler le bâtiment ou choisir une énergie renouvelable réduirait davantage les rejets.'
  }
});
