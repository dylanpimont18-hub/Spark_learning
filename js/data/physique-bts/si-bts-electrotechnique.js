/* =========================================================
   Spark Learning – data/physique-bts/si-bts-electrotechnique.js
   Physique-chimie : transformateurs et moteurs
   ========================================================= */

window.MODULES.push({
  id: 'si-bts-electrotechnique',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Transformateurs et moteurs',
  subtitle: 'Rapport de transformation, glissement, puissance utile et rendement',
  keywords: ['Transformateur', 'Moteur asynchrone', 'Glissement', 'Couple', 'Rendement', 'Variateur de vitesse'],

  cours: {
    intro: 'Dans une chaufferie, un petit transformateur alimente la régulation en 24 V et des moteurs entraînent les pompes et les ventilateurs.<br/><br/>Savoir lire leurs plaques permet de choisir la bonne protection, de vérifier un sens ou une vitesse de rotation et d\'estimer la consommation d\'une installation.',
    principe: '<strong>Le transformateur</strong> change la valeur d\'une tension alternative sans changer sa fréquence. Deux bobines sont enroulées sur le même noyau de fer. La première, le primaire, crée un flux magnétique variable. Ce flux induit une tension dans la seconde, le secondaire. Un transformateur ne fonctionne pas en courant continu.<br/><br/><strong>Le moteur asynchrone</strong> est le plus courant dans le bâtiment. Les bobines fixes, le stator, créent un champ magnétique qui tourne. Ce champ induit des courants dans la partie mobile, le rotor, et l\'entraîne.<br/><br/>Le rotor tourne toujours un peu moins vite que le champ. S\'il le rattrapait, le flux ne varierait plus dans le rotor : il n\'y aurait plus de courant induit, donc plus de force. Cet écart de vitesse s\'appelle le <strong>glissement</strong>.<br/><br/><strong>Le variateur</strong> change la fréquence d\'alimentation du moteur, donc sa vitesse. Il redresse la tension du réseau, puis reconstitue une tension de fréquence réglable. Il fait varier la tension en même temps que la fréquence, pour garder un flux correct dans le moteur.',
    diagram: {
      title: 'Le transformateur',
      svg: `
        <svg viewBox="0 0 360 215" role="img" aria-labelledby="elt-a-t elt-a-d">
          <title id="elt-a-t">Transformateur alimentant une charge</title>
          <desc id="elt-a-d">Une source alternative U1 alimente la bobine primaire, qui compte N1 spires. Un noyau de fer la relie à la bobine secondaire, qui compte N2 spires et alimente une charge sous la tension U2.</desc>
          <path class="axe" d="M50 87V40H150V60M50 123V170H150V150M210 60V40H310V80M210 150V170H310V130"/>
          <circle class="axe" cx="50" cy="105" r="18"/>
          <path class="axe" d="M40 105C43 97 47 97 50 105S57 113 60 105"/>
          <path class="trait" d="M150 60A11.250 11.250 0 0 1 150 82.500A11.250 11.250 0 0 1 150 105A11.250 11.250 0 0 1 150 127.500A11.250 11.250 0 0 1 150 150"/>
          <path class="froid" d="M210 60A11.250 11.250 0 0 0 210 82.500A11.250 11.250 0 0 0 210 105A11.250 11.250 0 0 0 210 127.500A11.250 11.250 0 0 0 210 150"/>
          <path class="axe" d="M175 55V155M185 55V155"/>
          <path class="axe" d="M300 80H320V130H300Z"/>
          <text class="texte" x="78" y="110" font-size="14">U1</text>
          <text class="texte" x="142" y="110" font-size="13" text-anchor="end">N1</text>
          <text class="texte" x="218" y="110" font-size="13">N2</text>
          <text class="texte" x="288" y="110" font-size="14" text-anchor="end">U2</text>
          <text class="texte" x="180" y="30" font-size="13" text-anchor="middle">Noyau de fer</text>
          <text class="texte-doux" x="100" y="195" font-size="13" text-anchor="middle">Primaire</text>
          <text class="texte-doux" x="260" y="195" font-size="13" text-anchor="middle">Secondaire</text>
        </svg>`,
      caption: 'Les deux circuits ne se touchent pas : l\'énergie passe par le champ magnétique du noyau. Moins de spires au secondaire donne une tension plus basse.'
    },
    diagrams: [
      {
        title: 'Le point de fonctionnement d\'un moteur',
        svg: `
        <svg viewBox="0 0 360 240" role="img" aria-labelledby="elt-b-t elt-b-d">
          <title id="elt-b-t">Couple du moteur et couple du ventilateur selon la vitesse</title>
          <desc id="elt-b-d">Le couple du moteur asynchrone monte jusqu'à un maximum, puis tombe à zéro à la vitesse du champ tournant. Le couple du ventilateur augmente avec le carré de la vitesse. Les deux courbes se croisent un peu avant la vitesse du champ : c'est le point de fonctionnement.</desc>
          <path class="axe" d="M45 20V200H345"/>
          <path class="trait" d="M45 122C120 128 190 38 240 42C275 45 291 130 305 200"/>
          <path class="froid" d="M45 200C140 198 230 165 325 96"/>
          <path class="pointille" d="M288 121V200"/>
          <circle class="point" cx="288" cy="121" r="4"/>
          <text class="texte" x="62" y="104" font-size="13">moteur</text>
          <text class="texte" x="130" y="168" font-size="13">ventilateur</text>
          <text class="texte-doux" x="54" y="30" font-size="13">Couple</text>
          <text class="texte" x="282" y="220" font-size="13" text-anchor="middle">n</text>
          <text class="texte" x="309" y="220" font-size="13" text-anchor="middle">ns</text>
          <text class="texte-doux" x="45" y="220" font-size="13">Vitesse de rotation</text>
        </svg>`,
        caption: 'Le moteur se stabilise là où son couple est égal à celui du ventilateur. L\'écart entre n et ns est agrandi ici : il ne vaut en réalité que quelques pour cent.'
      },
      {
        title: 'Le bilan de puissances d\'un moteur',
        svg: `
        <svg viewBox="0 0 360 200" role="img" aria-labelledby="elt-c-t elt-c-d">
          <title id="elt-c-t">Puissance absorbée, puissance utile et pertes</title>
          <desc id="elt-c-d">Un moteur reçoit 1150 watts électriques. Il fournit 940 watts mécaniques à la pompe et perd 210 watts en chaleur.</desc>
          <path class="axe" d="M130 50H230V110H130Z"/>
          <path class="trait" d="M30 80H128M119 74L129 80L119 86M230 80H328M319 74L329 80L319 86"/>
          <path class="chaud" d="M180 110V148M174 139L180 149L186 139"/>
          <text class="texte" x="180" y="85" font-size="14" text-anchor="middle">Moteur</text>
          <text class="texte" x="72" y="66" font-size="13" text-anchor="middle">1 150 W</text>
          <text class="texte" x="284" y="66" font-size="13" text-anchor="middle">940 W</text>
          <text class="texte-doux" x="72" y="104" font-size="13" text-anchor="middle">électrique</text>
          <text class="texte-doux" x="284" y="104" font-size="13" text-anchor="middle">mécanique</text>
          <text class="texte" x="180" y="170" font-size="13" text-anchor="middle">210 W de chaleur</text>
        </svg>`,
        caption: 'La plaque d\'un moteur indique la puissance mécanique, pas la puissance consommée. Ici, le rendement est de 82 %.'
      }
    ],
    definitions: [
      { term: 'Rapport de transformation $m$', def: 'Rapport entre la tension du secondaire et celle du primaire. Il est inférieur à 1 pour un transformateur abaisseur.' },
      { term: 'Vitesse de synchronisme $n_{\\text{s}}$', def: 'Vitesse du champ magnétique tournant, en tours par minute. Elle dépend de la fréquence et du nombre de paires de pôles.' },
      { term: 'Glissement $g$', def: 'Retard relatif du rotor sur le champ tournant, en pourcentage. Il vaut souvent de 2 à 8 % en charge nominale.' },
      { term: 'Couple $C$', def: 'Effet de rotation exercé sur l\'arbre, en newtons-mètres (N·m).' },
      { term: 'Puissance utile $P_{\\text{u}}$', def: 'Puissance mécanique disponible sur l\'arbre. C\'est la puissance écrite en kilowatts sur la plaque.' },
      { term: 'Classe de rendement IE', def: 'Repère international du rendement d\'un moteur. Plus le chiffre est élevé, plus les pertes sont faibles : IE3 est meilleur que IE2.' },
      { term: 'Variateur de vitesse', def: 'Appareil électronique qui règle la fréquence et la tension d\'alimentation d\'un moteur pour choisir sa vitesse.' }
    ],
    formulas: [
      { tex: 'm = \\dfrac{U_2}{U_1} = \\dfrac{N_2}{N_1} \\approx \\dfrac{I_1}{I_2}', legende: 'Transformateur monophasé supposé sans pertes<br/>$U_1$, $I_1$, $N_1$ : tension, courant et nombre de spires du primaire<br/>$U_2$, $I_2$, $N_2$ : mêmes grandeurs au secondaire' },
      { tex: 'S = U_2 \\times I_2', legende: '$S$ : puissance apparente du transformateur (VA)<br/>Elle fixe le courant maximal au secondaire.' },
      { tex: 'n_{\\text{s}} = \\dfrac{60 \\times f}{p}', legende: '$n_{\\text{s}}$ : vitesse de synchronisme (tr/min)<br/>$f$ : fréquence (Hz)<br/>$p$ : nombre de paires de pôles' },
      { tex: 'g = \\dfrac{n_{\\text{s}} - n}{n_{\\text{s}}}', legende: '$g$ : glissement<br/>$n$ : vitesse du rotor (tr/min)' },
      { tex: 'P_{\\text{u}} = C \\times \\Omega \\qquad \\Omega = \\dfrac{2 \\pi \\times n}{60}', legende: '$P_{\\text{u}}$ : puissance utile (W)<br/>$C$ : couple sur l\'arbre (N·m)<br/>$\\Omega$ : vitesse angulaire (rad/s)' },
      { tex: '\\eta = \\dfrac{P_{\\text{u}}}{P_{\\text{a}}} \\qquad P_{\\text{a}} = P_{\\text{u}} + \\text{pertes}', legende: '$\\eta$ : rendement<br/>$P_{\\text{a}}$ : puissance électrique absorbée (W)' },
      { tex: '\\begin{aligned} U &= E + R \\times I \\\\[4pt] E &= k \\times \\Omega \\\\[4pt] C_{\\text{em}} &= k \\times I \\end{aligned}', legende: 'Moteur à courant continu, à flux constant<br/>$E$ : tension induite dans le rotor (V) ; $R$ : résistance du rotor (Ω)<br/>$C_{\\text{em}}$ : couple électromagnétique (N·m) ; $k$ : constante du moteur (V·s/rad)' }
    ],
    method: {
      title: 'Exploiter la plaque d\'un moteur asynchrone',
      steps: [
        'Relever la puissance utile, la vitesse nominale, la fréquence et le rendement.',
        'Trouver la vitesse de synchronisme : c\'est la valeur possible juste au-dessus de la vitesse nominale, soit 3 000, 1 500 ou 1 000 tr/min à 50 Hz.',
        'En déduire le nombre de paires de pôles, puis le glissement.',
        'Convertir la vitesse en rad/s et calculer le couple : $C = \\dfrac{P_{\\text{u}}}{\\Omega}$.',
        'Calculer la puissance absorbée avec le rendement, puis les pertes par différence.'
      ]
    },
    example: {
      statement: 'Le moteur d\'un gros ventilateur tourne à 1 440 tr/min et fournit un couple de 50 N·m. Il est alimenté à 50 Hz et absorbe 8 500 W.<br/><br/>Calculer son glissement, sa puissance utile et son rendement.',
      steps: [
        'La vitesse de synchronisme juste au-dessus de 1 440 tr/min est 1 500 tr/min :$$g = \\dfrac{1500 - 1440}{1500} = 0{,}04 = 4\\ \\%$$',
        'Vitesse angulaire :$$\\Omega = \\dfrac{2 \\pi \\times 1440}{60} = 150{,}8\\ \\text{rad/s}$$',
        'Puissance utile :$$P_{\\text{u}} = 50 \\times 150{,}8 = 7540\\ \\text{W}$$',
        'Rendement :$$\\eta = \\dfrac{7540}{8500} = 0{,}887$$'
      ],
      answer: 'Le moteur a un glissement de 4 % et un rendement de 88,7 %. Les 960 W perdus chauffent le moteur et l\'air qui l\'entoure.'
    },
    piege: '<strong>Prendre la puissance de la plaque pour la puissance consommée.</strong> Un moteur de 2,2 kW fournit 2,2 kW à l\'arbre. Avec un rendement de 85 %, il consomme 2,6 kW.<br/><br/>Il faut donc diviser par le rendement, et non multiplier. Un moteur ne peut pas consommer moins que ce qu\'il fournit.',
    recap: [
      'Un transformateur modifie la tension alternative. Quand il abaisse la tension, le courant disponible augmente.',
      'Un moteur asynchrone tourne un peu moins vite que son champ magnétique : c\'est le glissement.',
      'À 50 Hz, les vitesses de synchronisme sont 3 000, 1 500, 1 000 ou 750 tr/min selon le nombre de pôles.',
      'La puissance utile est le produit du couple et de la vitesse en rad/s.',
      'Le variateur règle la vitesse en changeant la fréquence. Il réduit beaucoup la consommation des ventilateurs et des pompes.'
    ]
  },

  quiz: [
    {
      q: 'Un moteur alimenté à 50 Hz possède 3 paires de pôles. Quelle est sa vitesse de synchronisme ?',
      options: ['500 tr/min', '1 500 tr/min', '1 000 tr/min', '3 000 tr/min'],
      answer: 2,
      correction: '$$n_{\\text{s}} = \\dfrac{60 \\times 50}{3} = 1000\\ \\text{tr/min}$$Utiliser le nombre de pôles, 6, au lieu du nombre de paires donne 500 tr/min.'
    },
    {
      q: 'La plaque d\'un moteur indique 1 455 tr/min à 50 Hz. Quel est son glissement ?',
      options: ['3 %', '30 %', '45 %', '97 %'],
      answer: 0,
      correction: 'La vitesse de synchronisme est de 1 500 tr/min :$$g = \\dfrac{1500 - 1455}{1500} = 0{,}03 = 3\\ \\%$$La valeur 45 est l\'écart en tours par minute, pas un pourcentage. La valeur 97 % compare le rotor au champ, sans calculer l\'écart.'
    },
    {
      q: 'Pourquoi le rotor d\'un moteur asynchrone ne peut-il pas tourner exactement à la vitesse du champ ?',
      options: ['L\'air freine trop fortement le rotor', 'La tension du réseau varie sans cesse', 'Le stator n\'a pas assez de spires', 'Aucun courant ne serait induit dans le rotor'],
      answer: 3,
      correction: 'À la même vitesse, le rotor verrait un champ constant. Sans variation de flux, il n\'y a pas de courant induit, donc pas de couple. Même sans aucun frottement d\'air, il faut un petit écart de vitesse pour vaincre la charge.'
    },
    {
      q: 'Un transformateur 230 V vers 24 V a une puissance de 120 VA. Quel courant maximal fournit-il au secondaire ?',
      options: ['0,52 A', '5 A', '2,9 A', '50 A'],
      answer: 1,
      correction: '$$I_2 = \\dfrac{S}{U_2} = \\dfrac{120}{24} = 5\\ \\text{A}$$Diviser par 230 V donne 0,52 A : c\'est le courant du primaire.'
    },
    {
      q: 'Le primaire d\'un transformateur 230 V vers 23 V a 1 000 spires. Combien le secondaire en a-t-il ?',
      options: ['10 000', '23', '100', '1 000'],
      answer: 2,
      correction: 'Le rapport de transformation vaut 0,1. Le nombre de spires suit la même proportion :$$N_2 = 1000 \\times \\dfrac{23}{230} = 100$$Un transformateur abaisseur a toujours moins de spires au secondaire.'
    },
    {
      q: 'Un moteur de pompe porte l\'indication 0,37 kW et un rendement de 74 %. Quelle puissance électrique absorbe-t-il ?',
      options: ['0,27 kW', '0,37 kW', '0,74 kW', '0,50 kW'],
      answer: 3,
      correction: '$$P_{\\text{a}} = \\dfrac{0{,}37}{0{,}74} = 0{,}50\\ \\text{kW}$$Multiplier donne 0,27 kW : le moteur consommerait moins que ce qu\'il fournit, ce qui est impossible.'
    },
    {
      q: 'Un variateur alimente un moteur à 25 Hz au lieu de 50 Hz. Que devient sa vitesse de synchronisme ?',
      options: ['Elle est divisée par 2', 'Elle est multipliée par 2', 'Elle reste la même', 'Elle est divisée par 4'],
      answer: 0,
      correction: 'La vitesse de synchronisme est proportionnelle à la fréquence. Un moteur à 1 500 tr/min passe donc à 750 tr/min. Le variateur réduit aussi la tension, pour ne pas trop augmenter le flux.'
    },
    {
      q: 'Deux moteurs fournissent la même puissance. Le premier tourne à 1 500 tr/min, le second à 3 000 tr/min. Que peut-on dire de leurs couples ?',
      options: ['Les deux couples sont égaux', 'Le premier a un couple deux fois plus grand', 'Le second a un couple deux fois plus grand', 'Le premier a un couple quatre fois plus grand'],
      answer: 1,
      correction: 'La puissance est le produit du couple et de la vitesse. Pour une même puissance, un moteur deux fois plus lent doit fournir un couple deux fois plus grand.'
    },
    {
      q: 'Un moteur à courant continu reçoit 48 V et 12 A. Son rotor a une résistance de 1 Ω et sa constante vaut 0,4 V·s/rad. Quelle est sa vitesse angulaire ?',
      options: ['120 rad/s', '150 rad/s', '90 rad/s', '14,4 rad/s'],
      answer: 2,
      correction: 'La tension induite vaut $E = 48 - 1 \\times 12 = 36\\ \\text{V}$, donc :$$\\Omega = \\dfrac{36}{0{,}4} = 90\\ \\text{rad/s}$$Oublier la chute de tension dans le rotor donne 120 rad/s.'
    },
    {
      q: 'Un moteur tourne, puis son arbre se bloque. Pourquoi risque-t-il de brûler ?',
      options: ['Il absorbe un courant bien plus grand', 'Il ne reçoit plus aucune tension', 'Il se met à tourner à l\'envers', 'Il fournit une puissance utile trop grande'],
      answer: 0,
      correction: 'À l\'arrêt, le glissement est maximal : les courants induits et le courant absorbé deviennent plusieurs fois plus grands que la normale. La puissance utile est nulle, donc toute l\'énergie devient de la chaleur. Un relais thermique coupe l\'alimentation.'
    }
  ],

  exercices: [
    {
      titre: 'Vérifier un transformateur de commande',
      source: null,
      generate() {
        const cas = pick([
          { t: 'des vannes motorisées', c: 'vannes', w: [4, 12], n: [4, 10] },
          { t: 'des volets de ventilation motorisés', c: 'volets', w: [5, 15], n: [3, 9] }
        ]);
        const w = rand(...cas.w), n = rand(...cas.n);
        const i = parseFloat((w * n / 24).toFixed(2));
        return {
          statement: `Dans l'armoire d'une régulation, un transformateur monophasé 230 V vers 24 V alimente ${cas.t}. Il y a ${n} ${cas.c}, et la notice annonce ${w} VA par appareil. Ils peuvent tous bouger en même temps.<br/><br/>On suppose que les courants des appareils sont en phase.<br/><br/><strong>Quel courant le secondaire doit-il fournir, en ampères, arrondi au centième ?</strong>`,
          answer: i, tolerance: Math.max(0.006, 0.01 * i), unit: 'A',
          pieges: [w * n / 230, w / 24],
          hint: 'Additionne les puissances apparentes de tous les appareils. Le courant du secondaire se calcule avec la tension du secondaire.',
          solution: [
            `Puissance apparente totale :$$S = ${n} \\times ${w} = ${n * w}\\ \\text{VA}$$`,
            `Courant au secondaire :$$I_2 = \\dfrac{S}{U_2} = \\dfrac{${n * w}}{24} = ${fr(i, 2)}\\ \\text{A}$$`,
            `On choisit ensuite un transformateur dont la puissance est supérieure à ${n * w} VA, et on protège le secondaire selon ce courant.`
          ]
        };
      }
    },
    {
      titre: 'Glissement d\'un moteur',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le moteur d\'une tour de refroidissement' },
          { t: 'le moteur d\'une pompe de chauffage urbain' },
          { t: 'le moteur d\'un extracteur de parking' }
        ]);
        const p = pick([1, 2, 3]), ns = 3000 / p;
        let n, g;
        do { n = 5 * rand(Math.ceil(ns * 0.925 / 5), Math.floor(ns * 0.98 / 5)); g = parseFloat(((ns - n) / ns * 100).toFixed(1)); }
        while (Math.abs((ns - n) / n * 100 - g) < 0.07);
        return {
          statement: `Lors d'une visite d'entretien, on mesure au tachymètre la vitesse de rotation ${de(cas.t)} : ${nb(n)} tr/min. Le moteur est asynchrone, branché directement sur le réseau à 50 Hz, et sa plaque indique ${2 * p} pôles. Le technicien compare son glissement à celui de l'année précédente.<br/><br/><strong>Quel est le glissement du moteur, en %, arrondi au dixième ?</strong>`,
          answer: g, tolerance: 0.055, unit: '%',
          pieges: [(ns - n) / n * 100, n / ns * 100],
          hint: 'Attention : la plaque donne le nombre de pôles, pas le nombre de paires. Calcule la vitesse du champ, puis l\'écart relatif.',
          solution: [
            `Le moteur a ${2 * p} pôles, donc ${p} ${p > 1 ? 'paires' : 'paire'} de pôles :$$n_{\\text{s}} = \\dfrac{60 \\times 50}{${p}} = ${ns}\\ \\text{tr/min}$$`,
            `Glissement :$$\\begin{aligned} g &= \\dfrac{${ns} - ${n}}{${ns}} \\\\[8pt] g &= ${fr(g / 100, 3)} = ${fr(g, 1)}\\ \\% \\end{aligned}$$`,
            'Un glissement qui augmente indique souvent que la charge a augmenté ou que la tension est trop basse.'
          ]
        };
      }
    },
    {
      titre: 'Couple sur l\'arbre d\'un moteur',
      source: null,
      generate() {
        const cas = pick([
          { t: 'un ventilateur de désenfumage', p: [4, 5.5, 7.5, 11], n: [1440, 1475] },
          { t: 'une pompe de surpression', p: [1.1, 1.5, 2.2, 3, 4], n: [2860, 2920] },
          { t: 'un ventilateur lent de séchoir', p: [1.1, 1.5, 2.2, 3], n: [930, 965] }
        ]);
        const pu = pick(cas.p), n = 5 * rand(cas.n[0] / 5, cas.n[1] / 5);
        const w = parseFloat((2 * Math.PI * n / 60).toFixed(1)), c = parseFloat((pu * 1000 / w).toFixed(1));
        return {
          statement: `Un mécanicien doit remplacer l'accouplement entre un moteur et ${cas.t}. Le fabricant de la pièce demande le couple transmis en fonctionnement nominal. La plaque du moteur indique ${nb(pu, Number.isInteger(pu) ? 0 : 1)} kW et ${nb(n)} tr/min.<br/><br/><strong>Quel est le couple nominal, en newtons-mètres (N·m), arrondi au dixième ?</strong>`,
          answer: c, tolerance: Math.max(0.06, 0.01 * c), unit: 'N·m',
          pieges: [pu * 1000 / n, pu * 1000 / (n / 60), c / 1000],
          hint: 'La puissance de la plaque est la puissance utile. Convertis la vitesse en rad/s avant de calculer le couple.',
          solution: [
            `Vitesse angulaire :$$\\Omega = \\dfrac{2 \\pi \\times ${n}}{60} = ${fr(w, 1)}\\ \\text{rad/s}$$`,
            `Couple, avec la puissance en watts :$$C = \\dfrac{P_{\\text{u}}}{\\Omega} = \\dfrac{${Math.round(pu * 1000)}}{${fr(w, 1)}} = ${fr(c, 1)}\\ \\text{N·m}$$`,
            'Au démarrage, le couple peut dépasser nettement cette valeur : l\'accouplement se choisit avec une marge.'
          ]
        };
      }
    },
    {
      titre: 'Changer un moteur pour un meilleur rendement',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la ventilation d\'un tunnel piéton', h: [50, 87] },
          { t: 'la pompe d\'un réseau d\'eau glacée', h: [20, 45] },
          { t: 'l\'extraction d\'air d\'une menuiserie', h: [16, 30] }
        ]);
        const pu = pick([2.2, 3, 4, 5.5, 7.5]), h = 100 * rand(...cas.h), e1 = rand(78, 84), e2 = e1 + rand(4, 8);
        const a1 = Math.round(pu * 1e5 / e1), a2 = Math.round(pu * 1e5 / e2);
        const r = Math.round((a1 - a2) * h / 1000);
        return {
          statement: `Le moteur qui assure ${cas.t} est ancien. Il fournit ${nb(pu, Number.isInteger(pu) ? 0 : 1)} kW sur l'arbre avec un rendement de ${e1} %. On propose un modèle de même puissance utile, avec un rendement de ${e2} %. La machine fonctionne ${nb(h)} heures par an, toujours à sa puissance nominale.<br/><br/><strong>Quelle énergie électrique le nouveau moteur économise-t-il chaque année, en kWh, arrondie à l'unité ?</strong>`,
          answer: r, tolerance: Math.max(2, 0.012 * r), unit: 'kWh',
          pieges: [pu * h * (e2 - e1) / 100, pu * h],
          hint: 'Calcule la puissance absorbée par chacun des deux moteurs. L\'économie est leur différence, multipliée par la durée.',
          solution: [
            `Puissance absorbée par l'ancien moteur :$$P_{\\text{a}} = \\dfrac{${Math.round(pu * 1000)}}{${fr(e1 / 100, 2)}} = ${a1}\\ \\text{W}$$`,
            `Puissance absorbée par le nouveau :$$P'_{\\text{a}} = \\dfrac{${Math.round(pu * 1000)}}{${fr(e2 / 100, 2)}} = ${a2}\\ \\text{W}$$`,
            `Énergie économisée :$$E = \\dfrac{(${a1} - ${a2}) \\times ${h}}{1000} = ${r}\\ \\text{kWh}$$`
          ]
        };
      }
    },
    {
      titre: 'La pompe et le transformateur d\'une chaufferie',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'Dans une chaufferie, le moteur d\'une pompe porte les indications suivantes : puissance utile 0,37 kW, rendement 74 %. Sa commande est alimentée en 24 V par un transformateur monophasé, branché sur 400 V.<br/><br/>On suppose que la commande consomme 40 VA et que le transformateur est sans pertes.<br/><br/><strong>1. Calcule la puissance électrique absorbée par le moteur, puis ses pertes.<br/>2. Que deviennent ces pertes ?<br/>3. Calcule le rapport de transformation du transformateur.<br/>4. Calcule le courant au secondaire, puis au primaire.<br/>5. Pourquoi alimente-t-on la commande en 24 V et non en 400 V ?</strong>',
      correction: [
        '<strong>1.</strong> Puissance absorbée :$$P_{\\text{a}} = \\dfrac{0{,}37}{0{,}74} = 0{,}50\\ \\text{kW}$$Pertes :$$500 - 370 = 130\\ \\text{W}$$',
        '<strong>2.</strong> Elles deviennent de la chaleur, dans les bobines, dans le fer et par frottement. Le ventilateur du moteur doit évacuer cette chaleur dans le local.',
        '<strong>3.</strong> Rapport de transformation :$$m = \\dfrac{U_2}{U_1} = \\dfrac{24}{400} = 0{,}060$$',
        '<strong>4.</strong> Courant au secondaire :$$I_2 = \\dfrac{40}{24} = 1{,}67\\ \\text{A}$$Courant au primaire :$$I_1 = \\dfrac{40}{400} = 0{,}10\\ \\text{A}$$La tension est plus basse au secondaire, donc le courant y est plus grand.',
        '<strong>5.</strong> Une très basse tension réduit fortement le risque de choc électrique pour la personne qui intervient sur les boutons, les sondes ou les vannes. Les appareils de régulation sont aussi conçus pour cette tension.'
      ]
    },
    {
      titre: 'Choisir le moteur d\'un ventilateur de soufflage',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2022',
      enonce: 'Le ventilateur de soufflage d\'un hangar est entraîné par un moteur asynchrone à deux pôles, à haut rendement, avec un variateur de fréquence. Sa puissance utile nominale est de 5,5 kW et son rendement de 87 %.<br/><br/><strong>1. Quelle conversion d\'énergie un moteur électrique réalise-t-il ?<br/>2. Calcule la puissance absorbée au point nominal.<br/>3. Quelle est la vitesse de synchronisme à 50 Hz ? Et à 40 Hz ?<br/>4. La puissance demandée par un ventilateur varie comme le cube de sa vitesse. Quelle fraction de la puissance nominale demande-t-il à 80 % de sa vitesse ?<br/>5. Donne deux arguments pour convaincre le client de choisir ce moteur avec son variateur.</strong>',
      correction: [
        '<strong>1.</strong> Il transforme l\'énergie électrique en énergie mécanique. Une partie est perdue en chaleur.',
        '<strong>2.</strong> Puissance absorbée :$$P_{\\text{a}} = \\dfrac{5{,}5}{0{,}87} = 6{,}3\\ \\text{kW}$$',
        '<strong>3.</strong> Deux pôles correspondent à une paire de pôles. À 50 Hz :$$n_{\\text{s}} = \\dfrac{60 \\times 50}{1} = 3000\\ \\text{tr/min}$$À 40 Hz :$$n_{\\text{s}} = 60 \\times 40 = 2400\\ \\text{tr/min}$$',
        '<strong>4.</strong> Fraction de la puissance nominale :$$0{,}80^3 = 0{,}51$$En réduisant la vitesse de 20 %, on divise presque par 2 la puissance mécanique demandée.',
        '<strong>5.</strong> Par exemple :<br/>– un meilleur rendement réduit la facture pendant toute la vie du moteur, qui coûte bien plus que son achat ;<br/>– le variateur adapte le débit au besoin et réduit fortement la consommation à vitesse partielle. Il démarre aussi le moteur en douceur.'
      ]
    }
  ],

  probleme: {
    context: 'Un moteur à courant continu entraîne le tapis d\'alimentation en granulés d\'une chaufferie bois. Il est à aimants permanents, donc son flux est constant. Il reçoit 120 V et absorbe 10 A. Son rotor a une résistance de 2,0 Ω et sa constante vaut 0,50 V·s/rad.<br/><br/>Les pertes mécaniques et les pertes dans le fer valent ensemble 60 W.',
    tasks: [
      'Calculer la tension induite dans le rotor.',
      'Calculer la vitesse angulaire, puis la vitesse en tours par minute.',
      'Calculer le couple électromagnétique et la puissance électromagnétique.',
      'Calculer la puissance utile, puis le couple disponible sur l\'arbre.',
      'Calculer la puissance absorbée, le rendement, et vérifier le bilan de puissances.'
    ],
    solutions: [
      '$$\\begin{aligned} E &= U - R \\times I \\\\[4pt] E &= 120 - 2{,}0 \\times 10 = 100\\ \\text{V} \\end{aligned}$$',
      'Vitesse angulaire :$$\\Omega = \\dfrac{E}{k} = \\dfrac{100}{0{,}50} = 200\\ \\text{rad/s}$$Vitesse de rotation :$$n = \\dfrac{60 \\times 200}{2 \\pi} = 1910\\ \\text{tr/min}$$',
      'Couple électromagnétique :$$C_{\\text{em}} = k \\times I = 0{,}50 \\times 10 = 5{,}0\\ \\text{N·m}$$Puissance électromagnétique :$$P_{\\text{em}} = 5{,}0 \\times 200 = 1000\\ \\text{W}$$On retrouve $E \\times I = 100 \\times 10 = 1000\\ \\text{W}$.',
      'Il faut retirer les pertes mécaniques et les pertes dans le fer :$$P_{\\text{u}} = 1000 - 60 = 940\\ \\text{W}$$Couple sur l\'arbre :$$C_{\\text{u}} = \\dfrac{940}{200} = 4{,}7\\ \\text{N·m}$$',
      'Puissance absorbée :$$P_{\\text{a}} = 120 \\times 10 = 1200\\ \\text{W}$$Rendement :$$\\eta = \\dfrac{940}{1200} = 0{,}783$$Pertes par effet Joule :$$R \\times I^2 = 2{,}0 \\times 10^2 = 200\\ \\text{W}$$Bilan : $940 + 60 + 200 = 1200\\ \\text{W}$. Toute la puissance absorbée est retrouvée.'
    ],
    finalAnswer: 'Le moteur tourne à 1 910 tr/min et fournit 940 W, avec un rendement de 78,3 %. Négliger les 60 W de pertes mécaniques et dans le fer donnerait 83,3 %, une valeur trop optimiste.'
  }
});
