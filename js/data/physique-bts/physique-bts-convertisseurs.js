/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-convertisseurs.js
   Physique-chimie : convertisseurs statiques
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-convertisseurs',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Convertisseurs statiques',
  subtitle: 'Redresseur, hacheur, onduleur, et leur association dans un variateur de vitesse',
  keywords: ['Redresseur', 'Hacheur', 'Onduleur', 'Gradateur', 'Rapport cyclique', 'Variateur de vitesse'],

  cours: {
    intro: 'Le réseau fournit une tension alternative de 50 Hz et de valeur fixe. Pourtant, l\'automate d\'une chaufferie demande 24 V continus, et la pompe d\'un réseau doit tourner tantôt à 1 500 tr/min, tantôt à 900 tr/min.<br/><br/>Entre le réseau et ces appareils se trouvent des convertisseurs statiques. Ils changent la forme de l\'énergie électrique, sans aucune pièce en mouvement.',
    principe: 'Un convertisseur statique est fait d\'<strong>interrupteurs électroniques</strong> : ils sont soit ouverts, soit fermés. Ouverts, ils ne laissent passer aucun courant ; fermés, ils n\'ont presque aucune tension à leurs bornes. Dans les deux cas, ils dissipent peu : le rendement dépasse souvent 90 %.<br/><br/>Le nom du convertisseur dépend de ce qu\'il reçoit et de ce qu\'il fournit.<br/><br/><strong>Redresseur</strong> : alternatif vers continu.<br/><strong>Hacheur</strong> : continu fixe vers continu réglable.<br/><strong>Onduleur</strong> : continu vers alternatif, de fréquence et de tension réglables.<br/><strong>Gradateur</strong> : alternatif vers alternatif de même fréquence, de valeur efficace réglable.<br/><br/>Le découpage rend les tensions et les courants irréguliers. Une <strong>bobine lisse le courant</strong> qui la traverse. Un <strong>condensateur lisse la tension</strong> à ses bornes.<br/><br/>Un variateur de vitesse associe un redresseur, un condensateur et un onduleur. La vitesse du moteur suit la fréquence fournie par l\'onduleur.',
    diagram: {
      title: 'Les étages d\'un variateur de vitesse',
      svg: `
        <svg viewBox="0 0 360 200" role="img" aria-labelledby="cv-t cv-d">
          <title id="cv-t">Chaîne de conversion d'un variateur de vitesse</title>
          <desc id="cv-d">Le réseau alternatif alimente un redresseur. Celui-ci fournit une tension continue, lissée par un condensateur. Un onduleur la transforme en tension alternative de fréquence réglable pour le moteur.</desc>
          <path class="trait" d="M10 100H60M36 107L44 93M40 107L48 93M32 107L40 93"/>
          <path class="trait" d="M60 72H118V128H60ZM60 128L118 72"/>
          <path class="trait" d="M212 72H270V128H212ZM212 128L270 72"/>
          <path class="chaud" d="M118 82H212"/>
          <path class="froid" d="M118 118H212"/>
          <path class="trait" d="M165 82V96M153 96H177M153 104H177M165 104V118"/>
          <path class="trait" d="M270 100H302"/>
          <circle class="trait" cx="323" cy="100" r="21"/>
          <path class="trait-doux" d="M68 87q5 -8 10 0t10 0M94 111H110M94 117H110M220 83H236M220 89H236M243 115q5 -8 10 0t10 0"/>
          <text class="texte" x="323" y="98" font-size="14" text-anchor="middle">M</text>
          <text class="texte" x="323" y="113" font-size="13" text-anchor="middle">3 ~</text>
          <text class="texte" x="188" y="77" font-size="13">+</text>
          <text class="texte" x="188" y="133" font-size="13">-</text>
          <text class="texte" x="6" y="82" font-size="13">Réseau</text>
          <text class="texte-doux" x="6" y="126" font-size="13">50 Hz</text>
          <text class="accent" x="89" y="154" font-size="13" text-anchor="middle">Redresseur</text>
          <text class="accent" x="165" y="154" font-size="13" text-anchor="middle">Lissage</text>
          <text class="accent" x="241" y="154" font-size="13" text-anchor="middle">Onduleur</text>
          <text class="texte" x="323" y="154" font-size="13" text-anchor="middle">Moteur</text>
          <text class="texte-doux" x="165" y="56" font-size="13" text-anchor="middle">tension continue</text>
          <text class="texte-doux" x="350" y="56" font-size="13" text-anchor="end">f réglable</text>
          <text class="texte-doux" x="180" y="186" font-size="13" text-anchor="middle">L'énergie va du réseau vers le moteur</text>
        </svg>`,
      caption: 'Dans un variateur, le redresseur fournit une tension continue, le condensateur la lisse et l\'onduleur recrée une tension alternative de fréquence réglable.'
    },
    definitions: [
      { term: 'Diode', def: 'Interrupteur non commandé : elle laisse passer le courant dans un seul sens.' },
      { term: 'Thyristor et transistor', def: 'Interrupteurs commandés. Le thyristor se ferme sur un ordre et s\'ouvre quand le courant s\'annule. Le transistor se ferme et s\'ouvre sur ordre.' },
      { term: 'Rapport cyclique $\\alpha$', def: 'Part de la période pendant laquelle l\'interrupteur d\'un hacheur est fermé. Il est compris entre 0 et 1.' },
      { term: 'Valeur moyenne $\\langle u \\rangle$', def: 'Valeur de la tension continue qui donnerait la même aire sous la courbe pendant une période. Un voltmètre la mesure en position continu.' },
      { term: 'Diode de roue libre', def: 'Diode placée aux bornes d\'une bobine, d\'un relais ou d\'un moteur. Elle laisse le courant continuer à circuler quand l\'interrupteur s\'ouvre, et évite une surtension destructrice.' },
      { term: 'Redresseur commandé', def: 'Redresseur à thyristors. En retardant leur amorçage, on diminue la valeur moyenne de la tension de sortie. Un pont de diodes, lui, n\'est pas réglable.' },
      { term: 'Alimentation sans interruption', def: 'Ensemble formé d\'une batterie et d\'un onduleur. En cas de coupure du réseau, il continue d\'alimenter en alternatif les équipements prioritaires.' }
    ],
    formulas: [
      { tex: '\\langle u \\rangle = \\alpha \\times E \\qquad \\alpha = \\dfrac{t_{\\text{f}}}{T}', legende: 'Hacheur série<br/>$\\langle u \\rangle$ : tension moyenne de sortie (V)<br/>$E$ : tension continue d\'entrée (V)<br/>$\\alpha$ : rapport cyclique<br/>$t_{\\text{f}}$ : durée de fermeture pendant une période (s)<br/>$T$ : période de découpage (s)' },
      { tex: '\\langle u \\rangle = \\dfrac{2 \\times \\hat{U}}{\\pi} \\qquad \\hat{U} = \\sqrt{2} \\times U', legende: 'Pont de diodes monophasé, sans condensateur<br/>$\\langle u \\rangle$ : tension moyenne de sortie (V)<br/>$\\hat{U}$ : valeur maximale de la tension alternative (V)<br/>$U$ : valeur efficace de la tension alternative (V)' },
      { tex: '\\langle u \\rangle = \\dfrac{3 \\times \\sqrt{2}}{\\pi} \\times U \\approx 1{,}35 \\times U', legende: 'Pont de diodes triphasé<br/>$U$ : valeur efficace de la tension composée (V)<br/>Sur un réseau de 400 V, on obtient environ 540 V.' },
      { tex: 'n_{\\text{s}} = \\dfrac{60 \\times f}{p}', legende: 'Vitesse du champ tournant d\'un moteur alternatif<br/>$n_{\\text{s}}$ : vitesse de synchronisme (tr/min)<br/>$f$ : fréquence fournie par l\'onduleur (Hz)<br/>$p$ : nombre de paires de pôles' },
      { tex: '\\dfrac{U}{f} = \\text{constante}', legende: 'Commande habituelle d\'un moteur asynchrone par un variateur<br/>$U$ : tension fournie au moteur (V)<br/>$f$ : fréquence (Hz)<br/>Garder ce rapport constant permet de conserver le couple du moteur.' }
    ],
    method: {
      title: 'Reconnaître un convertisseur et calculer sa sortie',
      steps: [
        'Identifier la grandeur d\'entrée, puis celle de sortie : continue ou alternative.',
        'En déduire la fonction : redresseur, hacheur, onduleur ou gradateur.',
        'Repérer la grandeur de commande : rapport cyclique, retard à l\'amorçage ou fréquence.',
        'Choisir la formule de la sortie. Vérifier si la tension donnée est une valeur efficace, maximale ou moyenne.',
        'Contrôler le résultat : un hacheur série ne fournit jamais plus que sa tension d\'entrée.'
      ]
    },
    example: {
      statement: 'Le ventilateur à courant continu d\'un module de confort est alimenté par un hacheur série. Celui-ci reçoit 48 V et découpe à 20 kHz. On veut une tension moyenne de 36 V.<br/><br/>Calculer le rapport cyclique et la durée de fermeture de l\'interrupteur à chaque période.',
      steps: [
        'Rapport cyclique :$$\\alpha = \\dfrac{\\langle u \\rangle}{E} = \\dfrac{36}{48} = 0{,}75$$',
        'Période de découpage :$$T = \\dfrac{1}{f} = \\dfrac{1}{20\\,000} = 5{,}0 \\times 10^{-5}\\ \\text{s} = 50\\ \\mathrm{\\mu}\\text{s}$$',
        'Durée de fermeture :$$t_{\\text{f}} = \\alpha \\times T = 0{,}75 \\times 50 = 37{,}5\\ \\mathrm{\\mu}\\text{s}$$'
      ],
      answer: 'Le rapport cyclique vaut 0,75 : l\'interrupteur est fermé pendant 37,5 µs à chaque période de 50 µs.'
    },
    piege: '<strong>Confondre valeur efficace, valeur maximale et valeur moyenne.</strong> Une tension alternative « de 24 V » a une valeur efficace de 24 V et une valeur maximale de 34 V. Sa valeur moyenne est nulle avant le redressement, et vaut 21,6 V après un pont de diodes.<br/><br/>Avant d\'appliquer une formule, il faut donc repérer de quelle valeur parle l\'énoncé.',
    recap: [
      'Un redresseur donne du continu, un onduleur donne de l\'alternatif, un hacheur règle une tension continue.',
      'La tension moyenne d\'un hacheur série est le produit du rapport cyclique par la tension d\'entrée.',
      'Une bobine lisse le courant, un condensateur lisse la tension.',
      'Un variateur de vitesse associe un redresseur, un condensateur et un onduleur.',
      'La fréquence fournie par l\'onduleur fixe la vitesse du moteur.'
    ]
  },

  quiz: [
    {
      q: 'Des panneaux photovoltaïques fournissent une tension continue. Quel convertisseur permet d\'injecter l\'énergie dans le réseau de 50 Hz ?',
      options: ['Un redresseur', 'Un gradateur', 'Un onduleur', 'Un transformateur'],
      answer: 2,
      correction: 'L\'onduleur transforme le continu en alternatif. Le redresseur fait l\'inverse. Un transformateur ne fonctionne qu\'en alternatif : il ne peut pas être relié directement aux panneaux.'
    },
    {
      q: 'Un hacheur série reçoit 24 V. Son rapport cyclique est de 0,40. Quelle est la tension moyenne de sortie ?',
      options: ['9,6 V', '14,4 V', '60 V', '24 V'],
      answer: 0,
      correction: 'Tension moyenne :$$\\langle u \\rangle = 0{,}40 \\times 24 = 9{,}6\\ \\text{V}$$14,4 V correspond à la durée d\'ouverture. 60 V, obtenu par division, est impossible : un hacheur série abaisse la tension.'
    },
    {
      q: 'Pourquoi un convertisseur à découpage a-t-il un bon rendement ?',
      options: [
        'Ses composants stockent l\'énergie perdue et la rendent ensuite au réseau',
        'Ses interrupteurs ont, à chaque instant, un courant ou une tension presque nuls',
        'Ses composants fonctionnent à une fréquence plus basse que celle du réseau',
        'Ses interrupteurs sont des contacts mécaniques sans aucune résistance'
      ],
      answer: 1,
      correction: 'La puissance dissipée est le produit de la tension par le courant. Interrupteur ouvert, le courant est nul ; fermé, la tension est presque nulle. Il reste surtout des pertes au moment des commutations.'
    },
    {
      q: 'Quel est le rôle du condensateur placé entre le redresseur et l\'onduleur d\'un variateur ?',
      options: ['Régler la fréquence', 'Lisser le courant', 'Inverser la tension', 'Lisser la tension'],
      answer: 3,
      correction: 'Le condensateur s\'oppose aux variations rapides de la tension à ses bornes. C\'est la bobine qui lisse le courant. La fréquence est réglée par la commande de l\'onduleur.'
    },
    {
      q: 'Un relais est commandé par un transistor. À quoi sert la diode placée aux bornes de sa bobine ?',
      options: [
        'À éviter une surtension quand le transistor s\'ouvre',
        'À redresser la tension alternative qui alimente la bobine',
        'À augmenter le courant quand le transistor se ferme',
        'À indiquer par un voyant que le relais est alimenté'
      ],
      answer: 0,
      correction: 'Le courant d\'une bobine ne peut pas s\'annuler d\'un coup. La diode de roue libre lui offre un chemin à l\'ouverture. Sans elle, une surtension détruirait le transistor.'
    },
    {
      q: 'Un variateur alimente un moteur prévu pour 400 V à 50 Hz. Il garde $\\dfrac{U}{f}$ constant. Quelle tension fournit-il à 30 Hz ?',
      options: ['400 V', '667 V', '240 V', '160 V'],
      answer: 2,
      correction: 'Le rapport vaut 8 V par hertz :$$U = \\dfrac{400}{50} \\times 30 = 240\\ \\text{V}$$Garder 400 V à 30 Hz provoquerait un courant magnétisant excessif et un échauffement du moteur.'
    },
    {
      q: 'Un oscilloscope montre, à l\'entrée d\'un convertisseur, une sinusoïde. À la sortie, il montre des arches toutes positives. De quel appareil s\'agit-il ?',
      options: [
        'Un gradateur, car la forme de la tension change',
        'Un hacheur, car la tension de sortie est découpée',
        'Un onduleur, car la fréquence des arches est doublée',
        'Un redresseur, car la tension ne change plus de signe'
      ],
      answer: 3,
      correction: 'La sortie garde toujours le même signe : sa valeur moyenne n\'est plus nulle. C\'est l\'effet d\'un pont de diodes. Un hacheur partirait d\'une tension continue.'
    },
    {
      q: 'Un gradateur règle la puissance d\'une batterie électrique de CTA. Que change-t-il ?',
      options: [
        'La fréquence de la tension de sortie',
        'La valeur efficace de la tension de sortie',
        'La résistance de chacun des éléments chauffants',
        'Le nombre de phases qui alimentent la batterie'
      ],
      answer: 1,
      correction: 'Le gradateur ne laisse passer qu\'une partie de chaque alternance. La valeur efficace baisse, la fréquence reste de 50 Hz. Pour changer la fréquence, il faut un onduleur.'
    },
    {
      q: 'Une régulation doit rester alimentée en 230 V alternatifs pendant une coupure du réseau. Quel ensemble convient ?',
      options: [
        'Une batterie suivie d\'un onduleur',
        'Une batterie suivie d\'un redresseur',
        'Un condensateur suivi d\'un hacheur',
        'Un transformateur suivi d\'une diode'
      ],
      answer: 0,
      correction: 'La batterie fournit du continu, que l\'onduleur transforme en alternatif. Le redresseur sert dans l\'autre sens : il recharge la batterie quand le réseau est présent.'
    },
    {
      q: 'Un moteur à 2 paires de pôles est alimenté par un onduleur réglé sur 40 Hz. Quelle est la vitesse du champ tournant ?',
      options: ['2 400 tr/min', '1 500 tr/min', '600 tr/min', '1 200 tr/min'],
      answer: 3,
      correction: 'Vitesse de synchronisme :$$n_{\\text{s}} = \\dfrac{60 \\times 40}{2} = 1200\\ \\text{tr/min}$$2 400 oublie les paires de pôles, 600 confond le nombre de pôles et le nombre de paires.'
    }
  ],

  exercices: [
    {
      titre: 'Régler un hacheur',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le ventilateur à courant continu d\'une unité intérieure', E: [24, 48], a: [0.35, 0.85] },
          { t: 'la pompe solaire d\'un petit chauffe-eau, reliée à une batterie', E: [12, 24], a: [0.4, 0.9] },
          { t: 'un bandeau lumineux à LED dans un hall d\'accueil', E: [12, 24], a: [0.2, 0.8] }
        ]);
        let E, u, f, T, a, t;
        do {
          E = pick(cas.E); f = pick([5, 10, 20, 25]); T = 1000 / f;
          u = parseFloat((E * randFloat(cas.a[0], cas.a[1], 2)).toFixed(1));
          a = parseFloat((u / E).toFixed(3)); t = parseFloat((a * T).toFixed(1));
        } while (Math.abs(1 - 2 * a) < 0.08);
        return {
          statement: `Un hacheur série alimente ${cas.t}. Il reçoit une tension continue de ${E} V et découpe à ${f} kHz. Pour le réglage souhaité, la tension moyenne de sortie doit être de ${nb(u, 1)} V.<br/><br/>Le programmeur de la carte de commande doit indiquer la durée de fermeture du transistor à chaque période.<br/><br/><strong>Quelle est cette durée, en µs, arrondie au dixième ?</strong>`,
          answer: t, tolerance: Math.max(0.15, 0.008 * t), unit: 'µs',
          pieges: [(1 - a) * T, T, a * f],
          hint: 'Calcule d\'abord le rapport cyclique avec les deux tensions, puis la période avec la fréquence.',
          solution: [
            `Rapport cyclique :$$\\alpha = \\dfrac{\\langle u \\rangle}{E} = \\dfrac{${fr(u, 1)}}{${E}} = ${fr(a, 3)}$$`,
            `Période de découpage :$$T = \\dfrac{1}{${f} \\times 10^{3}}\\ \\text{s} = ${T}\\ \\mathrm{\\mu}\\text{s}$$`,
            `Durée de fermeture :$$t_{\\text{f}} = \\alpha \\times T = ${fr(a, 3)} \\times ${T} = ${fr(t, 1)}\\ \\mathrm{\\mu}\\text{s}$$`
          ]
        };
      }
    },
    {
      titre: 'Choisir la fréquence d\'un variateur',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la pompe d\'un réseau de radiateurs', p: 2, n: [90, 140] },
          { t: 'le ventilateur de soufflage d\'une CTA', p: 1, n: [160, 280] },
          { t: 'le ventilateur d\'une tour de refroidissement', p: 3, n: [50, 95] }
        ]);
        const n = 10 * rand(...cas.n), f = parseFloat((cas.p * n / 60).toFixed(1));
        const U = Math.round(8 * f);
        return {
          statement: `Un variateur alimente le moteur asynchrone qui entraîne ${cas.t}. Le moteur a ${2 * cas.p} pôles et il est prévu pour 400 V à 50 Hz. Après le réglage de l'installation, la vitesse utile est d'environ ${nb(n)} tr/min.<br/><br/>On néglige le glissement : on admet que le moteur tourne à la vitesse du champ tournant.<br/><br/><strong>Quelle fréquence l'onduleur doit-il fournir, en Hz, arrondie au dixième ?</strong>`,
          answer: f, tolerance: 0.15, unit: 'Hz',
          pieges: [2 * cas.p * n / 60, 50 * 60 / n].concat(cas.p > 1 ? [n / 60] : [n / 120]),
          hint: 'Le nombre de paires de pôles est la moitié du nombre de pôles. Pars ensuite de la formule de la vitesse de synchronisme.',
          solution: [
            `Nombre de paires de pôles :$$p = \\dfrac{${2 * cas.p}}{2} = ${cas.p}$$`,
            `Fréquence :$$\\begin{aligned} n_{\\text{s}} &= \\dfrac{60 \\times f}{p} \\\\[8pt] f &= \\dfrac{p \\times n_{\\text{s}}}{60} \\\\[8pt] f &= \\dfrac{${cas.p} \\times ${n}}{60} = ${fr(f, 1)}\\ \\text{Hz} \\end{aligned}$$`,
            `Avec un rapport $\\dfrac{U}{f}$ constant, le variateur fournit alors environ ${U} V.`
          ]
        };
      }
    },
    {
      titre: 'Tension moyenne après un pont de diodes',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le chargeur de la batterie d\'un groupe de secours', u: [12, 30] },
          { t: 'l\'alimentation des électrovannes d\'une chaufferie', u: [18, 28] },
          { t: 'le frein électromagnétique d\'un moteur de store', u: [48, 230] }
        ]);
        const U = rand(...cas.u), Um = parseFloat((U * Math.SQRT2).toFixed(1));
        const m = parseFloat((2 * Um / Math.PI).toFixed(1));
        return {
          statement: `Une technicienne contrôle ${cas.t}. Un pont de diodes y redresse une tension sinusoïdale de valeur efficace ${U} V. Aucun condensateur n'est présent, et la chute de tension dans les diodes est négligée.<br/><br/>Elle branche un voltmètre en position continu à la sortie du pont. Cet appareil affiche la valeur moyenne.<br/><br/><strong>Quelle tension doit-elle lire, en V, arrondie au dixième ?</strong>`,
          answer: m, tolerance: Math.max(0.15, 0.008 * m), unit: 'V',
          pieges: [U, Um, 2 * U / Math.PI, Um / Math.PI],
          hint: 'La formule du pont de diodes utilise la valeur maximale de la sinusoïde. Calcule-la d\'abord à partir de la valeur efficace.',
          solution: [
            `Valeur maximale :$$\\hat{U} = \\sqrt{2} \\times ${U} = ${fr(Um, 1)}\\ \\text{V}$$`,
            `Valeur moyenne après redressement :$$\\langle u \\rangle = \\dfrac{2 \\times ${fr(Um, 1)}}{\\pi} = ${fr(m, 1)}\\ \\text{V}$$`
          ]
        };
      }
    },
    {
      titre: 'Les alimentations d\'une armoire de commande',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'L\'armoire électrique d\'un lycée est alimentée par le réseau triphasé 230 / 400 V. Trois groupes d\'appareils en partent.<br/><br/>Groupe 1 : l\'éclairage et la ventilation de l\'armoire, entre une phase et le neutre.<br/>Groupe 2 : l\'appareil T1, branché entre deux phases, fournit 24 V alternatifs aux capteurs et aux actionneurs.<br/>Groupe 3 : l\'appareil T2, branché entre une phase et le neutre, fournit 24 V continus à l\'automate. Il porte les mentions « redressée, filtrée, régulée ».<br/><br/><strong>1. Sous quelle tension efficace chaque groupe est-il alimenté ?<br/>2. Quel est le rôle de T1 ? Calcule son rapport de transformation.<br/>3. Quel est le rôle de T2 ? Explique chacune des trois mentions.<br/>4. Peut-on brancher l\'automate sur la sortie de T1 ?</strong>',
      correction: [
        '<strong>1.</strong> Groupes 1 et 3 : 230 V, la tension simple, entre une phase et le neutre. Groupe 2 : 400 V, la tension composée, entre deux phases.',
        '<strong>2.</strong> T1 est un transformateur abaisseur : il passe de 400 V à 24 V, toujours en alternatif et à 50 Hz.$$m = \\dfrac{24}{400} = 0{,}06$$',
        '<strong>3.</strong> T2 est une alimentation continue : sa fonction principale est le redressement, de l\'alternatif vers le continu.<br/><br/>Redressée : la tension garde toujours le même signe.<br/>Filtrée : un condensateur réduit ses ondulations.<br/>Régulée : elle reste à 24 V même si le courant demandé ou la tension du réseau varie.',
        '<strong>4.</strong> Non. T1 fournit 24 V alternatifs, l\'automate demande 24 V continus. La valeur affichée est la même, mais la nature de la tension est différente : l\'automate pourrait être détruit.'
      ]
    },
    {
      titre: 'Lire le chronogramme d\'un hacheur',
      type: 'libre',
      source: null,
      enonce: 'Un technicien relève à l\'oscilloscope la tension fournie par un hacheur série au moteur d\'un ventilateur à courant continu.<br/><br/><strong>1. Relève la tension d\'entrée du hacheur, la période et la durée de fermeture de l\'interrupteur.<br/>2. Calcule la fréquence de découpage et le rapport cyclique.<br/>3. Calcule la tension moyenne appliquée au moteur.<br/>4. Comment faire tourner le ventilateur plus vite ? Que se passe-t-il si le rapport cyclique vaut 1 ?</strong>',
      figure: {
        svg: `
          <svg viewBox="0 0 360 216" role="img" aria-labelledby="cv-h-t cv-h-d">
            <title id="cv-h-t">Tension de sortie d'un hacheur série</title>
            <desc id="cv-h-d">La tension vaut 48 volts de 0 à 30 microsecondes, puis 0 volt jusqu'à 50 microsecondes. Le motif se répète à 50 et à 100 microsecondes.</desc>
            <path class="axe" d="M48 26V170H346M338 166L347 170L338 174M48 170V175M156 170V175M264 170V175"/>
            <path class="pointille" d="M113 60V170M221 60V170"/>
            <path class="trait" d="M48 60H113V170H156V60H221V170H264V60H329"/>
            <text class="texte" x="42" y="64" font-size="13" text-anchor="end">48</text>
            <text class="texte" x="42" y="174" font-size="13" text-anchor="end">0</text>
            <text class="texte" x="48" y="191" font-size="13" text-anchor="middle">0</text>
            <text class="texte" x="113" y="191" font-size="13" text-anchor="middle">30</text>
            <text class="texte" x="156" y="191" font-size="13" text-anchor="middle">50</text>
            <text class="texte" x="221" y="191" font-size="13" text-anchor="middle">80</text>
            <text class="texte" x="264" y="191" font-size="13" text-anchor="middle">100</text>
            <text class="texte-doux" x="16" y="16" font-size="13">u (V)</text>
            <text class="texte-doux" x="346" y="210" font-size="13" text-anchor="end">Temps (µs)</text>
          </svg>`,
        caption: 'Tension aux bornes du moteur, relevée à l\'oscilloscope.'
      },
      correction: [
        '<strong>1.</strong> Interrupteur fermé, la sortie est égale à l\'entrée : 48 V. Le motif se répète toutes les 50 µs : c\'est la période. L\'interrupteur est fermé pendant 30 µs.',
        '<strong>2.</strong> Fréquence :$$f = \\dfrac{1}{50 \\times 10^{-6}} = 20\\,000\\ \\text{Hz} = 20\\ \\text{kHz}$$Rapport cyclique :$$\\alpha = \\dfrac{30}{50} = 0{,}60$$',
        '<strong>3.</strong> Tension moyenne :$$\\langle u \\rangle = 0{,}60 \\times 48 = 28{,}8\\ \\text{V}$$',
        '<strong>4.</strong> Il faut augmenter le rapport cyclique : la tension moyenne augmente, et la vitesse d\'un moteur à courant continu suit cette tension. Avec un rapport cyclique de 1, l\'interrupteur reste fermé : le moteur reçoit 48 V en permanence.'
      ]
    },
    {
      titre: 'Du transformateur à la tension continue',
      type: 'libre',
      source: null,
      enonce: 'Un transformateur 230 V / 24 V alimente un pont de diodes. La figure montre la tension à l\'entrée du pont, en pointillé, et la tension de sortie, en trait plein. Les diodes sont supposées parfaites.<br/><br/><strong>1. Vérifie par le calcul la valeur maximale lue sur la figure.<br/>2. Quelle est la période de la tension d\'entrée ? Et celle de la tension de sortie ?<br/>3. Calcule la valeur moyenne de la tension de sortie.<br/>4. On ajoute un gros condensateur à la sortie du pont. Vers quelle valeur monte la tension continue ? Le relais de 24 V branché sur cette sortie risque-t-il quelque chose ?</strong>',
      figure: {
        svg: `
          <svg viewBox="0 0 360 212" role="img" aria-labelledby="cv-r-t cv-r-d">
            <title id="cv-r-t">Tensions à l'entrée et à la sortie d'un pont de diodes</title>
            <desc id="cv-r-d">L'entrée est une sinusoïde de période 20 millisecondes et de valeur maximale 34 volts. La sortie est formée d'arches positives, de même hauteur, qui se répètent toutes les 10 millisecondes.</desc>
            <path class="axe" d="M44 22V170M44 100H346M338 96L347 100L338 104M114 96V104M184 96V104M254 96V104M324 96V104"/>
            <path class="pointille" d="M44 100L49 86.6L54 74L59 62.6L64 53.1L69 45.9L74 41.5L79 40L84 41.5L89 45.9L94 53.1L99 62.6L104 74L109 86.6L114 100L119 113.4L124 126L129 137.4L134 146.9L139 154.1L144 158.5L149 160L154 158.5L159 154.1L164 146.9L169 137.4L174 126L179 113.4L184 100L189 86.6L194 74L199 62.6L204 53.1L209 45.9L214 41.5L219 40L224 41.5L229 45.9L234 53.1L239 62.6L244 74L249 86.6L254 100L259 113.4L264 126L269 137.4L274 146.9L279 154.1L284 158.5L289 160L294 158.5L299 154.1L304 146.9L309 137.4L314 126L319 113.4L324 100"/>
            <path class="trait" d="M44 100L49 86.6L54 74L59 62.6L64 53.1L69 45.9L74 41.5L79 40L84 41.5L89 45.9L94 53.1L99 62.6L104 74L109 86.6L114 100L119 86.6L124 74L129 62.6L134 53.1L139 45.9L144 41.5L149 40L154 41.5L159 45.9L164 53.1L169 62.6L174 74L179 86.6L184 100L189 86.6L194 74L199 62.6L204 53.1L209 45.9L214 41.5L219 40L224 41.5L229 45.9L234 53.1L239 62.6L244 74L249 86.6L254 100L259 86.6L264 74L269 62.6L274 53.1L279 45.9L284 41.5L289 40L294 41.5L299 45.9L304 53.1L309 62.6L314 74L319 86.6L324 100"/>
            <text class="texte" x="38" y="44" font-size="13" text-anchor="end">34</text>
            <text class="texte" x="38" y="104" font-size="13" text-anchor="end">0</text>
            <text class="texte" x="38" y="164" font-size="13" text-anchor="end">-34</text>
            <text class="texte" x="104" y="120" font-size="13" text-anchor="middle">10</text>
            <text class="texte" x="198" y="120" font-size="13" text-anchor="middle">20</text>
            <text class="texte" x="244" y="120" font-size="13" text-anchor="middle">30</text>
            <text class="texte" x="336" y="120" font-size="13" text-anchor="middle">40</text>
            <text class="texte-doux" x="16" y="14" font-size="13">Tension (V)</text>
            <text class="texte-doux" x="346" y="194" font-size="13" text-anchor="end">Temps (ms)</text>
          </svg>`,
        caption: 'Tension d\'entrée du pont (pointillé) et tension de sortie (trait plein).'
      },
      correction: [
        '<strong>1.</strong> 24 V est la valeur efficace :$$\\hat{U} = \\sqrt{2} \\times 24 = 33{,}9\\ \\text{V}$$On lit bien 34 V environ.',
        '<strong>2.</strong> La sinusoïde se répète toutes les 20 ms, soit 50 Hz. Les arches se répètent toutes les 10 ms, soit 100 Hz : le pont redresse aussi les alternances négatives.',
        '<strong>3.</strong> Valeur moyenne :$$\\langle u \\rangle = \\dfrac{2 \\times 33{,}9}{\\pi} = 21{,}6\\ \\text{V}$$',
        '<strong>4.</strong> Le condensateur se charge à la valeur maximale et se vide peu entre deux arches : la tension reste proche de 34 V. Un relais prévu pour 24 V serait en surtension et chaufferait trop. Il faut une alimentation régulée, ou une autre tension au secondaire du transformateur.'
      ]
    },
    {
      titre: 'Maintenir le débit d\'une CTA',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2022',
      enonce: 'La CTA d\'un hangar souffle 13 200 m³/h d\'air neuf. Son ventilateur est entraîné par un moteur asynchrone triphasé à 2 pôles, de puissance nominale 5,5 kW et de rendement 87 %, alimenté par un variateur. Le débit doit rester constant alors que le filtre à air s\'encrasse peu à peu.<br/><br/><strong>1. Quelle conversion d\'énergie réalise le moteur ? Et le variateur ?<br/>2. Calcule la puissance électrique que le moteur absorbe au régime nominal.<br/>3. Filtre propre, le variateur fournit 42 Hz. Calcule la vitesse du champ tournant.<br/>4. Comment le variateur doit-il réagir quand le filtre s\'encrasse ? Pourquoi surveiller malgré tout la perte de pression du filtre ?</strong>',
      correction: [
        '<strong>1.</strong> Le moteur réalise une conversion électromécanique : il transforme l\'énergie électrique en énergie mécanique.<br/><br/>Le variateur transforme une énergie électrique en une autre forme d\'énergie électrique : tension et fréquence fixes en entrée, tension et fréquence réglables en sortie.',
        '<strong>2.</strong> La puissance nominale est la puissance mécanique sur l\'arbre :$$P = \\dfrac{5{,}5}{0{,}87} = 6{,}3\\ \\text{kW}$$',
        '<strong>3.</strong> Avec 2 pôles, le moteur a une paire de pôles :$$n_{\\text{s}} = \\dfrac{60 \\times 42}{1} = 2520\\ \\text{tr/min}$$',
        '<strong>4.</strong> Un filtre encrassé freine l\'air : à vitesse constante, le débit baisserait. Le variateur doit donc augmenter la fréquence pour faire tourner le ventilateur plus vite.<br/><br/>Le débit est maintenu, mais le moteur consomme davantage. La mesure de la perte de pression indique quand changer le filtre, avant que l\'énergie gaspillée ou la limite du moteur ne pose problème.'
      ]
    }
  ],

  probleme: {
    context: 'La pompe d\'un réseau de chauffage est entraînée par un moteur asynchrone à 4 pôles, prévu pour 400 V à 50 Hz. À cette vitesse, la pompe demande 3,0 kW sur l\'arbre et le moteur a un rendement de 87 %.<br/><br/>Aujourd\'hui, un robinet freine le débit pendant 2 500 h par an, sans réduire la puissance de façon notable. On étudie un variateur réglé sur 35 Hz pour ces périodes. Sur ce réseau en circuit fermé, la puissance demandée par la pompe varie comme le cube de la vitesse. À 35 Hz, le moteur a un rendement de 82 % et le variateur de 96 %.',
    tasks: [
      'Citer, dans l\'ordre, les étages du variateur et le rôle de chacun.',
      'Calculer la tension continue moyenne fournie par le pont de diodes triphasé.',
      'Calculer la vitesse du champ tournant et la tension du moteur à 35 Hz, avec un rapport $\\dfrac{U}{f}$ constant.',
      'Calculer la puissance électrique absorbée sans variateur, puis avec le variateur à 35 Hz.',
      'Calculer l\'énergie économisée en un an et conclure.'
    ],
    solutions: [
      'Redresseur : il transforme la tension alternative du réseau en tension continue.<br/>Condensateur : il lisse cette tension.<br/>Onduleur : il fournit au moteur une tension alternative de fréquence et de valeur réglables.',
      'Tension continue moyenne :$$\\langle u \\rangle = 1{,}35 \\times 400 = 540\\ \\text{V}$$Cette tension reste présente quelque temps après la coupure, à cause du condensateur : il faut attendre la durée indiquée par la notice avant d\'intervenir.',
      'Avec 4 pôles, il y a 2 paires de pôles :$$n_{\\text{s}} = \\dfrac{60 \\times 35}{2} = 1050\\ \\text{tr/min}$$Tension du moteur :$$U = \\dfrac{400}{50} \\times 35 = 280\\ \\text{V}$$',
      'Sans variateur :$$P_1 = \\dfrac{3{,}0}{0{,}87} = 3{,}45\\ \\text{kW}$$À 35 Hz, puissance sur l\'arbre :$$3{,}0 \\times \\left(\\dfrac{35}{50}\\right)^3 = 1{,}03\\ \\text{kW}$$Puissance prise au réseau :$$P_2 = \\dfrac{1{,}03}{0{,}82 \\times 0{,}96} = 1{,}31\\ \\text{kW}$$',
      'Énergie économisée :$$\\begin{aligned} E &= (3{,}45 - 1{,}31) \\times 2500 \\\\[4pt] E &= 5350\\ \\text{kWh par an} \\end{aligned}$$La puissance absorbée est réduite de 62 % pendant ces périodes. Le variateur est intéressant, malgré ses propres pertes et la baisse de rendement du moteur.'
    ],
    finalAnswer: 'À 35 Hz, la pompe tourne à environ 1 050 tr/min et l\'installation absorbe 1,31 kW au lieu de 3,45 kW. L\'économie est d\'environ 5 350 kWh par an.'
  }
});
