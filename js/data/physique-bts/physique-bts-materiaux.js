/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-materiaux.js
   Physique-chimie : métaux, alliages et polymères
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-materiaux',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Matériaux : métaux et polymères',
  subtitle: 'Structure des métaux, alliages, familles de plastiques et choix d\'un matériau',
  keywords: ['Structure cristalline', 'Maille', 'Alliage', 'Polymère', 'Thermoplastique', 'Thermodurcissable', 'Dilatation'],

  cours: {
    intro: 'Un tube en cuivre se cintre à la main. Un tube en polyéthylène se soude en le chauffant. Une mousse de polyuréthane, elle, ne fond pas : trop chauffée, elle se dégrade.<br/><br/>Ces différences viennent de l\'intérieur de la matière, de la façon dont les atomes sont rangés et liés. Les connaître aide à choisir un tube, un joint ou un isolant.',
    principe: '<strong>Les métaux : un rangement régulier.</strong> Les atomes d\'un métal s\'empilent en répétant toujours le même motif, la maille. Une partie de leurs électrons circule librement dans tout le métal : c\'est pourquoi il conduit bien l\'électricité et la chaleur. Quand on plie un métal, des plans d\'atomes glissent les uns sur les autres sans se séparer : il se déforme avant de casser.<br/><br/><strong>Les alliages.</strong> On mélange un métal avec d\'autres éléments pour améliorer ses propriétés. Les atomes ajoutés gênent le glissement des plans : l\'alliage est souvent plus dur que le métal pur.<br/><br/><strong>Les polymères : de longues chaînes.</strong> Un plastique est fait de molécules géantes, où le même motif se répète des milliers de fois. Tout dépend des liens entre les chaînes. Si les chaînes sont séparées, le plastique fond et se soude. Si elles sont attachées en réseau serré, il ne fond pas.<br/><br/><strong>Choisir un matériau</strong>, c\'est comparer plusieurs critères : température, pression, corrosion, dilatation, prix, et impact sur l\'environnement pendant toute sa vie.',
    diagram: {
      title: 'Deux rangements d\'atomes dans les métaux',
      svg: `
        <svg viewBox="0 0 360 226" role="img" aria-labelledby="ma-cr-t ma-cr-d">
          <title id="ma-cr-t">Mailles cubique centrée et cubique à faces centrées</title>
          <desc id="ma-cr-d">À gauche, un cube avec un atome à chaque coin et un atome au centre : la maille contient 2 atomes. À droite, un cube avec un atome à chaque coin et un atome au centre de chaque face : la maille contient 4 atomes.</desc>
          <path class="trait-doux" d="M30 62H110V142H30ZM30 62L62 36H142V116L110 142M110 62L142 36"/>
          <path class="pointille" d="M62 36V116H142M62 116L30 142"/>
          <circle class="point" cx="30" cy="62" r="5"/><circle class="point" cx="110" cy="62" r="5"/><circle class="point" cx="110" cy="142" r="5"/><circle class="point" cx="30" cy="142" r="5"/>
          <circle class="point" cx="62" cy="36" r="5"/><circle class="point" cx="142" cy="36" r="5"/><circle class="point" cx="142" cy="116" r="5"/><circle class="point" cx="62" cy="116" r="5"/>
          <circle class="chaud" cx="86" cy="89" r="6"/>
          <path class="trait-doux" d="M218 62H298V142H218ZM218 62L250 36H330V116L298 142M298 62L330 36"/>
          <path class="pointille" d="M250 36V116H330M250 116L218 142"/>
          <circle class="point" cx="218" cy="62" r="5"/><circle class="point" cx="298" cy="62" r="5"/><circle class="point" cx="298" cy="142" r="5"/><circle class="point" cx="218" cy="142" r="5"/>
          <circle class="point" cx="250" cy="36" r="5"/><circle class="point" cx="330" cy="36" r="5"/><circle class="point" cx="330" cy="116" r="5"/><circle class="point" cx="250" cy="116" r="5"/>
          <circle class="chaud" cx="259" cy="102" r="6"/><circle class="chaud" cx="289" cy="76" r="6"/><circle class="chaud" cx="234" cy="89" r="6"/>
          <circle class="chaud" cx="314" cy="89" r="6"/><circle class="chaud" cx="274" cy="49" r="6"/><circle class="chaud" cx="274" cy="129" r="6"/>
          <text class="texte" x="86" y="174" font-size="13" text-anchor="middle">Cubique centrée</text>
          <text class="texte" x="274" y="174" font-size="13" text-anchor="middle">Faces centrées</text>
          <text class="accent" x="86" y="194" font-size="13" text-anchor="middle">2 atomes</text>
          <text class="accent" x="274" y="194" font-size="13" text-anchor="middle">4 atomes</text>
          <text class="texte-doux" x="86" y="214" font-size="13" text-anchor="middle">Fer à 20 °C, chrome</text>
          <text class="texte-doux" x="274" y="214" font-size="13" text-anchor="middle">Cuivre, aluminium</text>
        </svg>`,
      caption: 'Chaque atome de coin est partagé entre 8 mailles, chaque atome de face entre 2 mailles. L\'atome du centre appartient à une seule maille.'
    },
    diagrams: [
      {
        title: 'Les trois familles de polymères',
        svg: `
          <svg viewBox="0 0 360 252" role="img" aria-labelledby="ma-po-t ma-po-d">
            <title id="ma-po-t">Liens entre les chaînes dans les trois familles de polymères</title>
            <desc id="ma-po-d">Thermoplastique : des chaînes séparées, le matériau ramollit à chaud. Thermodurcissable : des chaînes reliées par de nombreux liens, le matériau ne fond pas. Élastomère : des chaînes reliées par quelques liens, le matériau s'étire et reprend sa forme.</desc>
            <path class="trait" d="M16 28Q34 14 52 28T88 28T124 28T160 28M16 46Q34 32 52 46T88 46T124 46T160 46M16 64Q34 50 52 64T88 64T124 64T160 64"/>
            <path class="trait" d="M16 108H160M16 126H160M16 144H160"/>
            <path class="chaud" d="M30 108V126M54 108V126M78 108V126M102 108V126M126 108V126M150 108V126M42 126V144M66 126V144M90 126V144M114 126V144M138 126V144"/>
            <path class="trait" d="M16 194Q34 180 52 194T88 194T124 194T160 194M16 226Q34 212 52 226T88 226T124 226T160 226"/>
            <path class="chaud" d="M52 194V226M124 194V226"/>
            <text class="texte" x="184" y="36" font-size="14">Thermoplastique</text>
            <text class="texte-doux" x="184" y="56" font-size="13">Ramollit, se soude</text>
            <text class="texte" x="184" y="120" font-size="14">Thermodurcissable</text>
            <text class="texte-doux" x="184" y="140" font-size="13">Ne fond pas</text>
            <text class="texte" x="184" y="204" font-size="14">Élastomère</text>
            <text class="texte-doux" x="184" y="224" font-size="13">S'étire et revient</text>
          </svg>`,
        caption: 'Plus il y a de liens entre les chaînes, plus le matériau est rigide et moins il peut fondre.'
      }
    ],
    definitions: [
      { term: 'Maille', def: 'Plus petit bloc qui, répété dans les trois directions, reconstruit tout le cristal. Pour beaucoup de métaux, c\'est un cube, de côté $a$.' },
      { term: 'Compacité', def: 'Part du volume de la maille réellement occupée par les atomes. Elle vaut 0,68 pour la maille cubique centrée et 0,74 pour la maille à faces centrées.' },
      { term: 'Alliage', def: 'Mélange d\'un métal avec un ou plusieurs autres éléments. L\'acier est du fer avec un peu de carbone, le laiton du cuivre avec du zinc, le bronze du cuivre avec de l\'étain.' },
      { term: 'Polymère', def: 'Matériau fait de très longues molécules, où un petit motif se répète un grand nombre de fois. Ce nombre est le degré de polymérisation.' },
      { term: 'Thermoplastique', def: 'Polymère à chaînes séparées. Il ramollit à chaud et durcit en refroidissant, et cela peut recommencer : on peut le souder et le recycler, même s\'il s\'abîme un peu à chaque fusion. Exemples : PVC, polyéthylène (PE), polypropylène (PP), polystyrène.' },
      { term: 'Thermodurcissable', def: 'Polymère dont les chaînes forment un réseau serré, créé une fois pour toutes. Il ne fond pas : trop chauffé, il se dégrade. Exemples : résine époxy, mousse de polyuréthane (PUR).' },
      { term: 'Élastomère', def: 'Polymère à chaînes reliées par quelques liens. Il s\'étire beaucoup, puis reprend sa forme. Exemple : l\'EPDM des joints et des membranes de vase d\'expansion.' }
    ],
    formulas: [
      { tex: '\\rho = \\dfrac{N \\times M}{N_{\\text{A}} \\times a^3}', legende: '$\\rho$ : masse volumique (kg/m³)<br/>$N$ : nombre d\'atomes par maille (2 ou 4)<br/>$M$ : masse molaire (kg/mol)<br/>$N_{\\text{A}}$ : constante d\'Avogadro, $6{,}02 \\times 10^{23}$ mol⁻¹<br/>$a$ : côté de la maille (m)' },
      { tex: '4r = a\\sqrt{3} \\quad \\text{ou} \\quad 4r = a\\sqrt{2}', legende: 'Les atomes se touchent sur la diagonale du cube (cubique centrée, avec $\\sqrt{3}$) ou sur la diagonale d\'une face (faces centrées, avec $\\sqrt{2}$)<br/>$r$ : rayon de l\'atome' },
      { tex: 'DP = \\dfrac{M_{\\text{polymère}}}{M_{\\text{motif}}}', legende: '$DP$ : degré de polymérisation, sans unité<br/>$M$ : masses molaires, dans la même unité' },
      { tex: '\\Delta L = \\alpha \\times L \\times \\Delta\\theta', legende: '$\\Delta L$ : allongement (m)<br/>$\\alpha$ : coefficient de dilatation (°C⁻¹)<br/>$L$ : longueur du tube (m)<br/>$\\Delta\\theta$ : variation de température (°C)' }
    ],
    method: {
      title: 'Calculer la masse volumique d\'un métal à partir de sa maille',
      steps: [
        'Compter les atomes qui appartiennent vraiment à la maille : un coin compte pour un huitième, une face pour un demi, le centre pour un.',
        'Convertir le côté de la maille en mètres : $1\\text{ pm} = 10^{-12}\\text{ m}$. Calculer son volume $a^3$.',
        'Convertir la masse molaire en kg/mol, puis calculer la masse des atomes de la maille.',
        'Diviser la masse par le volume.',
        'Vérifier l\'ordre de grandeur : quelques milliers de kg/m³ pour un métal courant.'
      ]
    },
    example: {
      statement: 'Un fabricant de tubes contrôle la pureté d\'un cuivre. La maille est à faces centrées, de côté 361,5 pm. La masse molaire du cuivre est de 63,5 g/mol.<br/><br/>Quelle masse volumique doit-il trouver si le cuivre est pur ?',
      steps: [
        'Atomes par maille : 8 coins et 6 faces.$$N = 8 \\times \\dfrac{1}{8} + 6 \\times \\dfrac{1}{2} = 4$$',
        'Volume de la maille :$$\\begin{aligned} a^3 &= \\left(361{,}5 \\times 10^{-12}\\right)^3 \\\\[8pt] a^3 &= 4{,}724 \\times 10^{-29}\\ \\text{m}^{3} \\end{aligned}$$',
        'Masse des 4 atomes :$$\\begin{aligned} m &= \\dfrac{4 \\times 0{,}0635}{6{,}02 \\times 10^{23}} \\\\[8pt] m &= 4{,}219 \\times 10^{-25}\\ \\text{kg} \\end{aligned}$$',
        'Masse volumique :$$\\begin{aligned} \\rho &= \\dfrac{4{,}219 \\times 10^{-25}}{4{,}724 \\times 10^{-29}} \\\\[8pt] \\rho &= 8931\\ \\text{kg/m}^{3} \\end{aligned}$$'
      ],
      answer: 'Un cuivre pur a une masse volumique d\'environ 8 930 kg/m³. Une valeur nettement plus faible indiquerait un alliage ou des pores dans le métal.'
    },
    piege: '<strong>Compter tous les atomes dessinés.</strong> Sur le dessin d\'une maille à faces centrées, on voit 14 atomes : 8 aux coins et 6 sur les faces. La maille n\'en contient pourtant que 4.<br/><br/>Un atome de coin est partagé entre 8 cubes voisins, un atome de face entre 2. Compter 14 atomes donnerait une masse volumique 3,5 fois trop grande : 31 000 kg/m³ pour le cuivre, plus que n\'importe quel métal connu.',
    recap: [
      'Un métal est un empilement régulier d\'atomes, avec des électrons libres : il conduit et se déforme.',
      'Maille cubique centrée : 2 atomes. Maille à faces centrées : 4 atomes.',
      'Un alliage est souvent plus dur que le métal pur, car les atomes ajoutés gênent le glissement des plans.',
      'Un thermoplastique fond et se soude ; un thermodurcissable ne fond pas ; un élastomère s\'étire et reprend sa forme.',
      'Les tubes en plastique se dilatent bien plus que les tubes métalliques : il faut leur laisser la place de bouger.'
    ]
  },

  quiz: [
    {
      q: 'Pourquoi un métal conduit-il bien le courant électrique ?',
      options: [
        'Ses atomes se déplacent d\'un bout à l\'autre',
        'Une partie de ses électrons circule librement',
        'Ses atomes sont plus lourds que les autres',
        'Ses ions circulent entre les plans d\'atomes'
      ],
      answer: 1,
      correction: 'Dans un métal, certains électrons ne sont attachés à aucun atome en particulier : ils forment le courant dès qu\'une tension est appliquée. Les atomes, eux, restent à leur place.'
    },
    {
      q: 'Combien d\'atomes contient une maille cubique centrée, avec un atome à chaque coin et un au centre ?',
      options: ['1', '9', '4', '2'],
      answer: 3,
      correction: '$$N = 8 \\times \\dfrac{1}{8} + 1 = 2$$On voit 9 atomes sur le dessin, mais chaque coin est partagé entre 8 mailles. La valeur 4 est celle de la maille à faces centrées.'
    },
    {
      q: 'De quoi est fait le laiton d\'un raccord ?',
      options: ['Cuivre et zinc', 'Cuivre et étain', 'Fer et carbone', 'Fer et chrome'],
      answer: 0,
      correction: 'Le laiton est un alliage de cuivre et de zinc. Cuivre et étain donnent le bronze ; fer et carbone, l\'acier ; l\'ajout d\'au moins 10,5 % de chrome donne un acier inoxydable.'
    },
    {
      q: 'Pourquoi l\'acier est-il plus dur que le fer pur ?',
      options: [
        'Le carbone supprime les électrons libres du fer',
        'Le carbone empêche le fer de rouiller',
        'Les atomes de carbone gênent le glissement des plans',
        'Les atomes de carbone forment de longues chaînes'
      ],
      answer: 2,
      correction: 'Le carbone, petit, se loge entre les atomes de fer et déforme leur rangement. Les plans glissent moins facilement. Il ne protège pas de la rouille : l\'acier ordinaire se corrode.'
    },
    {
      q: 'On veut assembler deux tubes de polyéthylène par soudage. Pourquoi est-ce possible ?',
      options: [
        'C\'est un thermodurcissable : la chaleur le durcit',
        'C\'est un thermoplastique : il fond puis redevient solide',
        'C\'est un élastomère : il s\'étire pour s\'emboîter',
        'C\'est un alliage : il fond à basse température'
      ],
      answer: 1,
      correction: 'Les chaînes d\'un thermoplastique sont séparées. À chaud, elles bougent et se mêlent d\'un tube à l\'autre ; en refroidissant, elles se figent ensemble.'
    },
    {
      q: 'Un chalumeau passe trop près d\'un isolant en mousse de polyuréthane. Que risque-t-il de se passer ?',
      options: [
        'La mousse coule, puis reprend sa forme en refroidissant',
        'La mousse devient conductrice de la chaleur, comme un métal',
        'La mousse se contracte, puis se soude au tube en cuivre',
        'La mousse se dégrade et peut brûler avec des fumées toxiques'
      ],
      answer: 3,
      correction: 'Le polyuréthane de ces mousses est un thermodurcissable : il ne fond pas, il se décompose et peut brûler. Ses fumées sont dangereuses. On protège l\'isolant avec un écran avant de braser.'
    },
    {
      q: 'Quel matériau convient le mieux pour la membrane souple d\'un vase d\'expansion ?',
      options: ['Un élastomère, l\'EPDM', 'Un thermoplastique, le PVC', 'Un alliage, le laiton', 'Un thermodurcissable, l\'époxy'],
      answer: 0,
      correction: 'La membrane doit s\'étirer et reprendre sa forme des milliers de fois : c\'est le propre d\'un élastomère. Le PVC et l\'époxy sont trop rigides.'
    },
    {
      q: 'Le motif du polyéthylène a une masse molaire de 28 g/mol. Une chaîne a une masse molaire de 56 000 g/mol. Combien de motifs contient-elle ?',
      options: ['28', '200', '2 000', '1 568 000'],
      answer: 2,
      correction: '$$DP = \\dfrac{56000}{28} = 2000$$Le degré de polymérisation est un rapport de masses molaires. Une multiplication donne 1 568 000, sans signification.'
    },
    {
      q: 'Une colonne d\'évacuation droite en PVC reçoit des eaux chaudes. Quelle précaution prend-on ?',
      options: [
        'On la bloque à chaque étage avec des colliers serrés',
        'On pose un manchon qui laisse le tube s\'allonger',
        'On la peint en blanc pour qu\'elle chauffe moins',
        'On la remplit d\'eau froide avant chaque usage'
      ],
      answer: 1,
      correction: 'Le PVC se dilate environ quatre fois plus que le cuivre. Un manchon de dilatation absorbe l\'allongement. Un tube bloqué partout se déforme ou casse ses fixations.'
    },
    {
      q: 'Que mesure l\'énergie grise d\'un isolant ?',
      options: [
        'L\'énergie qu\'il fait économiser chaque année',
        'L\'énergie qu\'il laisse passer à travers le mur',
        'L\'énergie qu\'il libère s\'il prend feu',
        'L\'énergie dépensée pour le fabriquer, le transporter et l\'éliminer'
      ],
      answer: 3,
      correction: 'L\'énergie grise compte tout le cycle de vie, en dehors de l\'utilisation. On la compare à l\'énergie économisée pour savoir en combien de temps l\'isolant rembourse son propre coût énergétique.'
    }
  ],

  exercices: [
    {
      titre: 'Contrôler un métal par sa masse volumique',
      source: null,
      generate() {
        const m = pick([
          { n: 'cuivre', a: 361.5, M: 63.5, N: 4 }, { n: 'aluminium', a: 405.0, M: 27.0, N: 4 }, { n: 'nickel', a: 352.4, M: 58.7, N: 4 },
          { n: 'argent', a: 408.6, M: 107.9, N: 4 }, { n: 'plomb', a: 495.1, M: 207.2, N: 4 },
          { n: 'fer', a: 286.6, M: 55.8, N: 2 }, { n: 'chrome', a: 288.5, M: 52.0, N: 2 }, { n: 'molybdène', a: 314.7, M: 95.9, N: 2 }
        ]);
        const t = pick([
          'Un laboratoire contrôle un lot de métal avant la fabrication de pièces',
          'Un recycleur vérifie la pureté d\'un lingot refondu',
          'Un groupe d\'étudiants identifie un échantillon à partir de mesures aux rayons X'
        ]);
        const v = parseFloat((Math.pow(m.a / 100, 3) / 10).toFixed(3)), g = parseFloat((m.N * m.M / 60.2).toFixed(3));
        const r = Math.round(g / v * 1e4), str = m.N === 4 ? 'à faces centrées' : 'cubique centrée';
        return {
          statement: `${t}. Le métal attendu est ${/^a/.test(m.n) ? 'de l\'' : 'du '}${m.n} pur. Sa maille est ${str} et son côté mesure ${nb(m.a, 1)} pm.<br/><br/>La masse volumique calculée servira de référence pour la pesée.<br/><br/>Données : masse molaire ${nb(m.M, 1)} g/mol ; $N_{\\text{A}} = 6{,}02 \\times 10^{23}$ mol⁻¹.<br/><br/><strong>Quelle est la masse volumique théorique de ce métal, en kg/m³, arrondie à l'unité ?</strong>`,
          answer: r, tolerance: Math.max(10, Math.round(0.005 * r)), unit: 'kg/m³',
          pieges: [r * (m.N === 4 ? 0.5 : 2), r * (m.N === 4 ? 14 / 4 : 9 / 2), r / m.N],
          hint: m.N === 4 ? 'Compte les atomes : un coin vaut un huitième, une face un demi. Exprime ensuite tout en kilogrammes et en mètres.' : 'Compte les atomes : un coin vaut un huitième, le centre vaut un. Exprime ensuite tout en kilogrammes et en mètres.',
          solution: [
            m.N === 4 ? 'Atomes par maille :$$N = 8 \\times \\dfrac{1}{8} + 6 \\times \\dfrac{1}{2} = 4$$' : 'Atomes par maille :$$N = 8 \\times \\dfrac{1}{8} + 1 = 2$$',
            `Volume de la maille :$$a^3 = \\left(${fr(m.a, 1)} \\times 10^{-12}\\right)^3 = ${fr(v, 3)} \\times 10^{-29}\\ \\text{m}^{3}$$`,
            `Masse des atomes de la maille :$$m = \\dfrac{${m.N} \\times ${fr(parseFloat((m.M / 1000).toFixed(4)))}}{6{,}02 \\times 10^{23}} = ${fr(g, 3)} \\times 10^{-25}\\ \\text{kg}$$`,
            `Masse volumique :$$\\begin{aligned} \\rho &= \\dfrac{${fr(g, 3)} \\times 10^{-25}}{${fr(v, 3)} \\times 10^{-29}} \\\\[8pt] \\rho &= ${r}\\ \\text{kg/m}^{3} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Longueur d\'une chaîne de polymère',
      source: null,
      generate() {
        const p = pick([
          { n: 'polyéthylène', o: 'un tube d\'alimentation en eau', f: 'C₂H₄', d: '2 \\times 12 + 4 \\times 1', M: 28, m: [80, 400] },
          { n: 'polypropylène', o: 'un raccord d\'évacuation', f: 'C₃H₆', d: '3 \\times 12 + 6 \\times 1', M: 42, m: [100, 400] },
          { n: 'polychlorure de vinyle (PVC)', o: 'un tube d\'évacuation', f: 'C₂H₃Cl', d: '2 \\times 12 + 3 \\times 1 + 35{,}5', M: 62.5, m: [40, 100] },
          { n: 'polystyrène', o: 'un panneau isolant', f: 'C₈H₈', d: '8 \\times 12 + 8 \\times 1', M: 104, m: [100, 300] }
        ]);
        const k = rand(p.m[0], p.m[1]), r = Math.round(k * 1000 / p.M);
        return {
          statement: `Un fabricant contrôle la qualité du ${p.n} qui sert à produire ${p.o}. Si les chaînes sont trop courtes, le matériau devient cassant. Une analyse donne une masse molaire moyenne de ${k} kg/mol pour les chaînes. Le motif qui se répète a pour formule ${p.f}.<br/><br/>Masses molaires, en g/mol : H 1 ; C 12 ; Cl 35,5.<br/><br/><strong>Combien de motifs une chaîne contient-elle en moyenne, à l'unité près ?</strong>`,
          answer: r, tolerance: Math.max(1, Math.round(0.003 * r)), unit: 'motifs',
          pieges: [k / p.M, k * 1000 / 12, k * p.M],
          hint: 'Calcule la masse molaire du motif. Exprime ensuite les deux masses molaires dans la même unité avant de les diviser.',
          solution: [
            `Masse molaire du motif ${p.f} :$$M_{\\text{motif}} = ${p.d} = ${fr(p.M)}\\ \\text{g/mol}$$`,
            `Masse molaire de la chaîne : ${k} kg/mol = ${nb(k * 1000)} g/mol.`,
            `Degré de polymérisation :$$\\begin{aligned} DP &= \\dfrac{${k * 1000}}{${fr(p.M)}} \\\\[8pt] DP &= ${r} \\end{aligned}$$Une chaîne contient environ ${nb(r)} motifs.`
          ]
        };
      }
    },
    {
      titre: 'Allongement d\'un tube',
      source: null,
      generate() {
        const c = pick([
          { t: 'Une boucle d\'eau chaude en cuivre longe le couloir d\'un hôtel', a: 17, L: [12, 45], b: [55, 65] },
          { t: 'Un tube de chauffage en acier traverse un sous-sol', a: 12, L: [15, 50], b: [65, 85] },
          { t: 'Une évacuation en PVC descend le long d\'un immeuble', a: 70, L: [8, 25], b: [45, 60] },
          { t: 'Un tube multicouche alimente les radiateurs d\'un plateau de bureaux', a: 25, L: [10, 40], b: [50, 70] }
        ]);
        const L = rand(c.L[0], c.L[1]), t1 = rand(8, 18), t2 = rand(c.b[0], c.b[1]);
        const r = parseFloat((c.a * L * (t2 - t1) / 1000).toFixed(1));
        return {
          statement: `${c.t}, en ligne droite sur ${L} m. Le tube a été posé en hiver, à ${t1} °C. En service, sa température monte à ${t2} °C. L'installateur doit prévoir la place nécessaire pour que le tube bouge librement.<br/><br/>Le coefficient de dilatation du matériau est de $${c.a} \\times 10^{-6}$ °C⁻¹.<br/><br/><strong>De combien le tube s'allonge-t-il, en mm, au dixième ?</strong>`,
          answer: r, tolerance: Math.max(0.15, 0.01 * r), unit: 'mm',
          pieges: [c.a * L * t2 / 1000, c.a * L * (t1 + t2) / 1000, r / 10],
          hint: 'Ce n\'est pas la température finale qui compte, mais l\'écart entre la pose et le service. Le résultat est en mètres : convertis-le.',
          solution: [
            `Écart de température :$$\\Delta\\theta = ${t2} - ${t1} = ${t2 - t1}\\ \\text{°C}$$`,
            `Allongement :$$\\begin{aligned} \\Delta L &= \\alpha \\times L \\times \\Delta\\theta \\\\[8pt] \\Delta L &= ${c.a} \\times 10^{-6} \\times ${L} \\times ${t2 - t1} \\\\[8pt] \\Delta L &= ${fr(parseFloat((c.a * L * (t2 - t1) / 1e6).toFixed(5)))}\\ \\text{m} \\end{aligned}$$`,
            `Soit ${nb(r, 1)} mm. On prévoit un coude libre ou une lyre pour absorber cet allongement.`
          ]
        };
      }
    },
    {
      titre: 'Comparer trois isolants',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2026',
      enonce: 'Un bâtiment de bureaux est isolé par l\'extérieur. Le mur ajouté contient de la ouate de cellulose et de la fibre de bois. Les valeurs suivantes sont données par m² d\'isolant, pour les épaisseurs du projet et une durée de vie de 50 ans.<br/><br/>• Polystyrène : énergie grise 89 kWh ; effet de serre +14 kg de CO₂.<br/>• Ouate de cellulose : énergie grise 2 kWh ; effet de serre −10 kg de CO₂.<br/>• Fibre de bois : énergie grise 31 kWh ; effet de serre −6 kg de CO₂.<br/><br/>La façade mesure 1 366 m². L\'isolation économise environ 28 000 kWh par an.<br/><br/><strong>1. Le polystyrène est un thermoplastique. Que cela implique-t-il s\'il est chauffé ?<br/>2. Que signifie une valeur négative pour l\'effet de serre ?<br/>3. Calcule l\'énergie grise de l\'ensemble ouate et fibre de bois pour toute la façade.<br/>4. En combien de temps cette énergie est-elle remboursée par les économies ?<br/>5. Calcule le bilan en CO₂ de ces deux isolants pour la façade.</strong>',
      correction: [
        '<strong>1.</strong> Ses chaînes ne sont pas reliées entre elles : il ramollit puis fond. Il peut couler et brûler. En contrepartie, on peut le refondre pour le recycler.',
        '<strong>2.</strong> Le matériau stocke plus de CO₂ qu\'il n\'en fait émettre. Le bois et le papier viennent de végétaux, qui ont capté du CO₂ dans l\'air en poussant. Ce stockage dure tant que le matériau n\'est ni brûlé ni décomposé.',
        '<strong>3.</strong> Énergie grise par m² : $2 + 31 = 33$ kWh.$$33 \\times 1366 = 45078\\ \\text{kWh}$$',
        '<strong>4.</strong>$$\\dfrac{45078}{28000} = 1{,}6\\ \\text{an}$$L\'énergie grise est remboursée en moins de deux ans, pour une durée de vie de 50 ans. En toute rigueur, l\'énergie grise est comptée en énergie primaire : on la compare ici directement aux économies pour avoir un ordre de grandeur.',
        '<strong>5.</strong> Par m² : $-10 - 6 = -16$ kg de CO₂.$$-16 \\times 1366 = -21856\\ \\text{kg} \\approx -21{,}9\\ \\text{t}$$La façade stocke environ 22 t de CO₂. Une même surface de polystyrène en aurait fait émettre 19 t.'
      ]
    },
    {
      titre: 'Quel tube pour quel réseau ?',
      type: 'libre',
      source: null,
      enonce: 'Une entreprise équipe un petit immeuble. Elle dispose de quatre types de tube.<br/><br/>• Cuivre : supporte de hautes températures, dilatation $17 \\times 10^{-6}$ °C⁻¹.<br/>• Acier noir : solide et peu cher, mais il rouille si l\'eau est riche en dioxygène ; dilatation $12 \\times 10^{-6}$ °C⁻¹.<br/>• PVC ordinaire : ramollit vers 75 °C, insensible à la corrosion ; dilatation $70 \\times 10^{-6}$ °C⁻¹.<br/>• PER (polyéthylène dont les chaînes sont reliées entre elles) : souple, supporte l\'eau chaude sanitaire ; dilatation environ $180 \\times 10^{-6}$ °C⁻¹.<br/><br/><strong>1. Choisis un tube pour chaque réseau et justifie : évacuation des eaux usées ; boucle de chauffage fermée à 70 °C, visible en chaufferie ; distribution d\'eau chaude sanitaire encastrée dans une dalle.<br/>2. Pourquoi relie-t-on les chaînes du polyéthylène pour fabriquer le PER ?<br/>3. Calcule l\'allongement de 10 m de cuivre, puis de 10 m de PER, pour une hausse de 45 °C. Commente.</strong>',
      correction: [
        '<strong>1.</strong> Évacuation : le PVC. L\'eau n\'est pas sous pression, sa température dépasse rarement 60 °C et le PVC ne se corrode pas.<br/><br/>Boucle de chauffage : l\'acier noir. Dans un circuit fermé et étanche, le dioxygène est vite épuisé et la corrosion s\'arrête presque. Le cuivre convient aussi, mais il coûte plus cher en gros diamètre.<br/><br/>Eau chaude encastrée : le PER, posé dans une gaine. Il est souple, se pose d\'un seul tenant sans raccord caché et ne se corrode pas. L\'acier noir est exclu : l\'eau sanitaire est sans cesse renouvelée et riche en dioxygène.',
        '<strong>2.</strong> Le polyéthylène ordinaire est un thermoplastique : il ramollit à chaud. Les liens entre chaînes forment un réseau qui empêche le tube de fluer sous l\'effet de la pression et de la chaleur. En revanche, le PER ne se soude plus : on utilise des raccords mécaniques.',
        '<strong>3.</strong> Cuivre :$$\\Delta L = 17 \\times 10^{-6} \\times 10 \\times 45 = 0{,}0077\\ \\text{m} = 7{,}7\\ \\text{mm}$$PER :$$\\Delta L = 180 \\times 10^{-6} \\times 10 \\times 45 = 0{,}081\\ \\text{m} = 81\\ \\text{mm}$$Le PER s\'allonge dix fois plus. La gaine lui laisse la place de bouger. Posé en apparent et en ligne droite, il se déformerait.'
      ]
    }
  ],

  probleme: {
    context: 'Un bureau de contrôle étudie l\'acier d\'une ancienne tuyauterie. À température ambiante, le fer cristallise en maille cubique centrée, de côté $a$ = 286,6 pm. Les atomes sont assimilés à des sphères qui se touchent le long de la diagonale du cube.<br/><br/>Données : masse molaire du fer 55,8 g/mol ; $N_{\\text{A}} = 6{,}02 \\times 10^{23}$ mol⁻¹ ; volume d\'une sphère de rayon $r$ : $\\dfrac{4}{3}\\pi r^3$. Le rayon d\'un atome de carbone est d\'environ 77 pm.',
    tasks: [
      'Calculer le nombre d\'atomes de fer par maille.',
      'Calculer le rayon d\'un atome de fer.',
      'Calculer la part du volume de la maille occupée par les atomes (compacité).',
      'Calculer la masse volumique du fer pur.',
      'Un échantillon d\'acier contient un peu de carbone. Expliquer où se logent ces atomes et leur effet sur la dureté.'
    ],
    solutions: [
      'Les 8 coins comptent pour un huitième, le centre pour un :$$N = 8 \\times \\dfrac{1}{8} + 1 = 2$$',
      'La diagonale du cube mesure $a\\sqrt{3}$ et contient 4 rayons :$$\\begin{aligned} r &= \\dfrac{a\\sqrt{3}}{4} \\\\[8pt] r &= \\dfrac{286{,}6 \\times 1{,}732}{4} \\\\[8pt] r &= 124{,}1\\ \\text{pm} \\end{aligned}$$',
      'Volume des 2 atomes :$$2 \\times \\dfrac{4}{3}\\pi \\times 124{,}1^3 = 1{,}601 \\times 10^{7}\\ \\text{pm}^{3}$$Volume de la maille :$$286{,}6^3 = 2{,}354 \\times 10^{7}\\ \\text{pm}^{3}$$Compacité :$$\\dfrac{1{,}601}{2{,}354} = 0{,}68$$Les atomes occupent 68 % du volume ; le reste est vide.',
      'Masse des 2 atomes :$$m = \\dfrac{2 \\times 0{,}0558}{6{,}02 \\times 10^{23}} = 1{,}854 \\times 10^{-25}\\ \\text{kg}$$Volume : $2{,}354 \\times 10^{-29}$ m³.$$\\begin{aligned} \\rho &= \\dfrac{1{,}854 \\times 10^{-25}}{2{,}354 \\times 10^{-29}} \\\\[8pt] \\rho &= 7876\\ \\text{kg/m}^{3} \\end{aligned}$$',
      'L\'atome de carbone est plus petit que celui de fer, mais plus gros que les vides du réseau. Il se loge entre les atomes de fer et les écarte un peu. Cette déformation gêne le glissement des plans d\'atomes : l\'acier est plus dur et plus résistant que le fer pur, mais il devient plus cassant si la teneur en carbone est élevée.'
    ],
    finalAnswer: 'Le fer pur a 2 atomes par maille, une compacité de 0,68 et une masse volumique de 7 876 kg/m³. Un peu de carbone logé dans les vides suffit à le transformer en acier, nettement plus résistant.'
  }
});
