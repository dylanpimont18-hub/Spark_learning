/* =========================================================
   Spark Learning – data/bts/bts-integrales-appliquees.js
   Mathématiques : primitives et calcul intégral appliqué
   ========================================================= */

window.MODULES.push({
  id: 'bts-integrales-appliquees',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Primitives et calcul intégral',
  subtitle: 'Énergie cumulée, volume écoulé et valeur moyenne',
  keywords: ['Primitive', 'Intégrale', 'Aire sous la courbe', 'Énergie cumulée', 'Valeur moyenne', 'Intégration par parties'],

  cours: {
    intro: 'Le lundi matin, une chaufferie relance un collège refroidi par le week-end. Sa puissance est forte au départ, puis elle diminue heure après heure.<br/><br/>L\'exploitant veut connaître l\'énergie consommée pendant cette relance. Multiplier une puissance par une durée ne suffit plus, car la puissance change sans cesse. Il faut une intégrale.',
    principe: 'Une intégrale <strong>additionne</strong> une grandeur qui varie. On découpe la durée en tranches très courtes. Pendant chacune, la puissance est presque constante et l\'énergie vaut puissance × durée. La somme de toutes les tranches est l\'intégrale.<br/><br/>Sur un graphique, c\'est l\'<strong>aire sous la courbe</strong>.<br/><br/>Le même calcul sert partout : l\'intégrale d\'une puissance donne une énergie, celle d\'un débit donne un volume, celle d\'une vitesse donne une distance.<br/><br/><strong>Attention au signe.</strong> Quand la fonction est négative, l\'intégrale compte l\'aire en négatif. Pour un flux de chaleur, cela distingue ce qui entre et ce qui sort.<br/><br/>La <strong>valeur moyenne</strong> est la valeur constante qui donnerait la même intégrale sur la même durée.',
    diagram: {
      title: 'Énergie d\'une relance de chauffage',
      svg: `
        <svg viewBox="0 0 360 260" role="img" aria-labelledby="int-t int-d">
          <title id="int-t">Puissance d'une chaufferie pendant une relance de 6 heures</title>
          <desc id="int-d">La puissance part de 150 kW et diminue vers 60 kW en 6 heures. L'aire hachurée sous la courbe représente l'énergie, 531 kWh. Une droite horizontale à 88,5 kW représente la puissance moyenne.</desc>
          <path class="trait-doux" d="M55.5 49.7V210M67.0 60.4V210M78.5 69.9V210M90.0 78.2V210M101.5 85.6V210M113.0 92.1V210M124.5 97.9V210M136.0 102.9V210M147.5 107.4V210M159.0 111.3V210M170.5 114.8V210M182.0 117.9V210M193.5 120.6V210M205.0 123.0V210M216.5 125.1V210M228.0 127.0V210M239.5 128.6V210M251.0 130.1V210M262.5 131.4V210M274.0 132.5V210M285.5 133.5V210M297.0 134.4V210M308.5 135.2V210"/>
          <path class="axe" d="M44 24V210H350"/>
          <path class="axe" d="M320 135.8V210"/>
          <path class="chaud" d="M44.0 37.5L48.6 42.5L53.2 47.3L57.8 51.9L62.4 56.3L67.0 60.4L71.6 64.3L76.2 68.1L80.8 71.6L85.4 75.0L90.0 78.2L94.6 81.3L99.2 84.2L103.8 87.0L108.4 89.6L113.0 92.1L117.6 94.5L122.2 96.8L126.8 98.9L131.4 101.0L136.0 102.9L140.6 104.8L145.2 106.5L149.8 108.2L154.4 109.8L159.0 111.3L163.6 112.8L168.2 114.2L172.8 115.5L177.4 116.7L182.0 117.9L186.6 119.0L191.2 120.1L195.8 121.1L200.4 122.1L205.0 123.0L209.6 123.9L214.2 124.7L218.8 125.5L223.4 126.3L228.0 127.0L232.6 127.7L237.2 128.3L241.8 128.9L246.4 129.5L251.0 130.1L255.6 130.6L260.2 131.1L264.8 131.6L269.4 132.1L274.0 132.5L278.6 132.9L283.2 133.3L287.8 133.7L292.4 134.0L297.0 134.4L301.6 134.7L306.2 135.0L310.8 135.3L315.4 135.6L320.0 135.8"/>
          <path class="trait" d="M44 108.2H320"/>
          <text class="texte" x="76" y="50" font-size="13">Puissance P(t)</text>
          <text class="accent" x="346" y="98" font-size="13" text-anchor="end">Moyenne : 88,5 kW</text>
          <text class="texte-doux" x="50" y="16" font-size="13">Puissance (kW)</text>
          <text class="texte-doux" x="38" y="42" font-size="13" text-anchor="end">150</text>
          <text class="texte-doux" x="38" y="214" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="182" y="228" font-size="13" text-anchor="middle">3</text>
          <text class="texte-doux" x="320" y="228" font-size="13" text-anchor="middle">6</text>
          <text class="texte-doux" x="350" y="250" font-size="13" text-anchor="end">Temps t (h)</text>
        </svg>`,
      caption: 'L\'aire hachurée est l\'énergie consommée : 531 kWh. Un fonctionnement constant à 88,5 kW donnerait la même énergie.'
    },
    definitions: [
      { term: 'Primitive de $f$', def: 'Fonction $F$ dont la dérivée est $f$. Deux primitives d\'une même fonction diffèrent d\'une constante. Pour vérifier une primitive, on la dérive.' },
      { term: 'Intégrale de $a$ à $b$', def: 'Nombre $F(b) - F(a)$, où $F$ est une primitive de $f$. Si $f$ est positive, c\'est l\'aire entre la courbe et l\'axe horizontal.' },
      { term: 'Aire algébrique', def: 'Aire comptée avec un signe : positive au-dessus de l\'axe, négative en dessous. L\'intégrale est une aire algébrique.' },
      { term: 'Valeur moyenne', def: 'Intégrale divisée par la longueur de l\'intervalle. C\'est la hauteur du rectangle qui a la même aire.' },
      { term: 'Valeur efficace', def: 'Racine carrée de la moyenne du carré d\'un signal sur une période. C\'est elle que l\'on lit sur un voltmètre en courant alternatif, car la moyenne d\'une tension sinusoïdale est nulle.' },
      { term: 'Intégration par parties', def: 'Méthode complémentaire pour intégrer certains produits, comme $t\\,e^{-t}$. Elle remplace l\'intégrale par une autre, plus simple. Vérifie avec ton enseignant si elle est à ton programme.' }
    ],
    formulas: [
      { tex: '\\int_a^b f(t)\\,dt = \\big[F(t)\\big]_a^b = F(b) - F(a)', legende: '$F$ : primitive de $f$<br/>Avec $f$ en kW et $t$ en h, le résultat est en kWh' },
      { tex: '\\mu = \\dfrac{1}{b - a}\\int_a^b f(t)\\,dt', legende: '$\\mu$ : valeur moyenne de $f$ entre $a$ et $b$, dans l\'unité de $f$' },
      { tex: 't^n \\to \\dfrac{t^{n+1}}{n+1} \\qquad e^{at} \\to \\dfrac{e^{at}}{a}', legende: 'À gauche la fonction, à droite une primitive<br/>$n \\neq -1$ et $a \\neq 0$<br/>Pour $\\dfrac{1}{t}$ avec $t > 0$, une primitive est $\\ln t$' },
      { tex: '\\sin(\\omega t) \\to -\\dfrac{\\cos(\\omega t)}{\\omega} \\qquad \\cos(\\omega t) \\to \\dfrac{\\sin(\\omega t)}{\\omega}', legende: '$\\omega \\neq 0$<br/>Calculatrice en radians' },
      { tex: '\\int_a^b u\\,v\'\\,dt = \\big[u\\,v\\big]_a^b - \\int_a^b u\'\\,v\\,dt', legende: 'Intégration par parties (complément)<br/>On prend pour $u$ la partie qui se simplifie quand on la dérive' }
    ],
    method: {
      title: 'Calculer une énergie à partir d\'une puissance variable',
      steps: [
        'Vérifier les unités : une puissance en kW et un temps en heures donnent des kWh.',
        'Écrire l\'intégrale avec ses deux bornes.',
        'Trouver une primitive, puis la dériver pour la contrôler.',
        'Calculer la primitive à la borne du haut moins sa valeur à la borne du bas.',
        'Diviser par la durée pour obtenir la puissance moyenne, et vérifier qu\'elle est entre la plus petite et la plus grande valeur.'
      ]
    },
    example: {
      statement: 'Pendant la relance d\'un collège, la puissance de la chaufferie est $P(t) = 60 + 90e^{-0{,}5t}$, en kW, avec $t$ en heures. La relance dure 6 heures.<br/><br/>Calculer l\'énergie fournie, puis la puissance moyenne.',
      steps: [
        'Une primitive de $e^{-0{,}5t}$ est $\\dfrac{e^{-0{,}5t}}{-0{,}5} = -2e^{-0{,}5t}$. Donc :$$F(t) = 60t - 180e^{-0{,}5t}$$',
        'Valeurs aux deux bornes :$$\\begin{aligned} F(6) &= 360 - 180e^{-3} = 351{,}0 \\\\[8pt] F(0) &= 0 - 180 = -180 \\end{aligned}$$',
        'Énergie :$$\\begin{aligned} E &= F(6) - F(0) \\\\[8pt] E &= 351{,}0 - (-180) = 531\\ \\text{kWh} \\end{aligned}$$',
        'Puissance moyenne :$$\\mu = \\dfrac{531}{6} = 88{,}5\\ \\text{kW}$$Elle est bien comprise entre 60 et 150 kW.'
      ],
      answer: 'La relance demande 531 kWh, soit une puissance moyenne de 88,5 kW.'
    },
    piege: '<strong>Croire que la primitive vaut toujours 0 à la borne du bas.</strong> Pour une exponentielle, $e^0 = 1$. Dans l\'exemple, oublier $F(0)$ donnerait 351 kWh au lieu de 531.<br/><br/>Autre faute voisine : multiplier par le coefficient au lieu de diviser. On multiplie par $a$ quand on dérive $e^{at}$, on divise par $a$ quand on cherche une primitive.',
    recap: [
      'Une intégrale additionne une grandeur qui varie : puissance vers énergie, débit vers volume.',
      'Elle se calcule avec une primitive : valeur à la borne du haut moins valeur à la borne du bas.',
      'Elle compte en négatif les parties situées sous l\'axe.',
      'La valeur moyenne est l\'intégrale divisée par la durée, dans la même unité que la fonction.'
    ]
  },

  quiz: [
    {
      q: 'Que vaut $\\displaystyle\\int_0^2 3x^2\\,dx$ ?',
      options: ['$12$', '$8$', '$6$', '$24$'],
      answer: 1,
      correction: 'Une primitive de $3x^2$ est $x^3$ :$$\\big[x^3\\big]_0^2 = 8 - 0 = 8$$La valeur 12 est celle de $3x^2$ en $x = 2$, sans intégration.'
    },
    {
      q: 'Quelle est la valeur moyenne de $f(x) = 2x$ sur l\'intervalle $[1\\,;\\,3]$ ?',
      options: ['$8$', '$2$', '$6$', '$4$'],
      answer: 3,
      correction: 'On divise l\'intégrale par la longueur 2 :$$\\mu = \\dfrac{1}{2}\\big[x^2\\big]_1^3 = \\dfrac{9 - 1}{2} = 4$$Oublier de diviser par la longueur de l\'intervalle donne 8.'
    },
    {
      q: 'On intègre un débit d\'air, en m³/h, sur une journée exprimée en heures. Qu\'obtient-on ?',
      options: ['Un volume d\'air en m³', 'Un débit moyen en m³/h', 'Une vitesse d\'air en m/s', 'Une puissance en kW'],
      answer: 0,
      correction: 'Des m³/h multipliés par des heures donnent des m³ : c\'est le volume brassé. Pour avoir le débit moyen, il faudrait encore diviser par la durée.'
    },
    {
      q: 'Quelle fonction est une primitive de $e^{-0{,}2t}$ ?',
      options: ['$-0{,}2\\,e^{-0{,}2t}$', '$5\\,e^{-0{,}2t}$', '$-5\\,e^{-0{,}2t}$', '$e^{-0{,}2t}$'],
      answer: 2,
      correction: 'On divise par le coefficient : $\\dfrac{1}{-0{,}2} = -5$. On vérifie en dérivant : $-5 \\times (-0{,}2)\\,e^{-0{,}2t} = e^{-0{,}2t}$. Multiplier par $-0{,}2$ donne la dérivée, pas une primitive.'
    },
    {
      q: 'Une sonde mesure le flux de chaleur qui traverse une paroi, compté positif s\'il entre. Sur une journée, son intégrale est nulle. Que peut-on conclure ?',
      options: [
        'Aucune chaleur n\'a traversé la paroi pendant la journée',
        'La paroi a reçu autant de chaleur qu\'elle en a perdu',
        'La sonde est en panne, car une intégrale est positive',
        'Le flux est resté constant pendant toute la journée'
      ],
      answer: 1,
      correction: 'L\'intégrale est une aire algébrique : les échanges dans les deux sens se compensent. Une intégrale nulle ne veut donc pas dire que le flux est resté nul.'
    },
    {
      q: 'On trouve $\\displaystyle\\int_{-2}^{2}(x^2 - 4)\\,dx = -\\dfrac{32}{3}$. Que vaut l\'aire de la surface entre la courbe et l\'axe horizontal, entre $-2$ et 2 ?',
      options: ['$-\\dfrac{32}{3}$, car la courbe est sous l\'axe', '$0$, car la courbe est symétrique', '$\\dfrac{16}{3}$, car on prend la moitié', '$\\dfrac{32}{3}$, car une aire est positive'],
      answer: 3,
      correction: 'Entre $-2$ et 2, la fonction est négative : son intégrale l\'est aussi. L\'aire de la surface est l\'opposé, $\\dfrac{32}{3}$ unités d\'aire. La symétrie de la courbe ne rend pas l\'intégrale nulle.'
    },
    {
      q: 'Pour calculer $\\displaystyle\\int_0^1 e^{2x}\\,dx$, un étudiant écrit $\\dfrac{e^2}{2} \\approx 3{,}69$. Qu\'a-t-il oublié ?',
      options: ['De multiplier la primitive par 2', 'De soustraire la valeur en 0', 'De diviser par la longueur 1', 'De prendre le logarithme'],
      answer: 1,
      correction: 'La primitive $\\dfrac{e^{2x}}{2}$ est juste, mais sa valeur en 0 est $\\dfrac{1}{2}$, car $e^0 = 1$ :$$\\dfrac{e^2}{2} - \\dfrac{1}{2} \\approx 3{,}19$$'
    },
    {
      q: 'Une tension sinusoïdale a une valeur moyenne nulle sur une période. Pourquoi alimente-t-elle quand même une résistance électrique ?',
      options: [
        'La puissance dépend du carré de la tension',
        'La résistance ne laisse passer que la partie positive',
        'La valeur moyenne réelle est en fait de 230 V',
        'La fréquence de 50 Hz s\'ajoute à la tension'
      ],
      answer: 0,
      correction: 'Le carré de la tension est toujours positif : sa moyenne n\'est pas nulle. La valeur efficace, 230 V sur le réseau, est la racine carrée de cette moyenne. La valeur moyenne, elle, vaut bien 0 V.'
    }
  ],

  exercices: [
    {
      titre: 'Énergie d\'une puissance qui baisse régulièrement',
      source: null,
      generate() {
        const c = pick([
          { t: 'de la chaudière d\'une école primaire', a: [80, 140], T: [3, 5], ctx: 'pendant la relance du matin' },
          { t: 'du groupe froid d\'un supermarché', a: [50, 90], T: [4, 6], ctx: 'en fin de journée, quand la chaleur tombe' },
          { t: 'de la pompe à chaleur d\'une petite mairie', a: [18, 30], T: [3, 5], ctx: 'au fil d\'une matinée ensoleillée' }
        ]);
        const a = rand(c.a[0], c.a[1]), T = rand(c.T[0], c.T[1]);
        const b = parseFloat((a * randFloat(0.4, 0.7, 2) / T).toFixed(1));
        const E = parseFloat((a * T - b * T * T / 2).toFixed(1));
        return {
          statement: `L'enregistreur ${c.t} montre une puissance qui baisse régulièrement ${c.ctx}. Elle est donnée par $P(t) = ${a} - ${fr(b, 1)}t$, en kW, où $t$ est le temps en heures. L'enregistrement dure ${T} heures.<br/><br/><strong>Quelle énergie a été fournie pendant cette durée, en kWh, arrondie au dixième ?</strong>`,
          answer: E, tolerance: Math.max(0.2, 0.003 * E), unit: 'kWh',
          pieges: [a * T, (a - b * T) * T, a * T - b * T * T],
          hint: 'L\'énergie est l\'intégrale de la puissance. Cherche une primitive de chaque terme : le temps devient un carré divisé par deux.',
          solution: [
            `On intègre la puissance sur la durée :$$E = \\int_0^{${T}} (${a} - ${fr(b, 1)}t)\\,dt$$`,
            `Une primitive donne :$$E = \\left[${a}t - ${fr(b, 1)} \\times \\dfrac{t^2}{2}\\right]_0^{${T}}$$`,
            `Calcul :$$\\begin{aligned} E &= ${a} \\times ${T} - ${fr(b, 1)} \\times \\dfrac{${T}^2}{2} \\\\[8pt] E &= ${fr(E, 1)}\\ \\text{kWh} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Énergie d\'une mise en température',
      source: null,
      generate() {
        const c = pick([
          { t: 'un gymnase', A: [40, 80], B: [60, 120] },
          { t: 'une salle des fêtes', A: [20, 35], B: [30, 60] },
          { t: 'un atelier de carrosserie', A: [50, 90], B: [40, 80] }
        ]);
        const A = rand(c.A[0], c.A[1]), B = rand(c.B[0], c.B[1]), k = pick([0.4, 0.5, 0.8]), T = rand(4, 8);
        const E = parseFloat((A * T + B / k * (1 - Math.exp(-k * T))).toFixed(0));
        const q = fr(B / k, 1), v = fr(k, 1);
        return {
          statement: `Le lundi matin, le chauffage remet en température ${c.t}. L'automate enregistre la puissance de chauffage, en kW :$$P(t) = ${A} + ${B}e^{-${v}t}$$où $t$ est le temps en heures. La mise en température dure ${T} heures.<br/><br/><strong>Quelle énergie a été consommée, en kWh, arrondie à l'unité ?</strong>`,
          answer: E, tolerance: Math.max(1, 0.004 * E), unit: 'kWh',
          pieges: [A * T - B / k * Math.exp(-k * T), (A + B) * T, A * T + B * k * (1 - Math.exp(-k * T))],
          hint: 'Pour l\'exponentielle, divise par le coefficient de t, sans oublier son signe moins. La valeur de la primitive à l\'instant 0 n\'est pas nulle.',
          solution: [
            `Une primitive de la puissance est :$$F(t) = ${A}t - \\dfrac{${B}}{${v}}e^{-${v}t} = ${A}t - ${q}e^{-${v}t}$$`,
            `Valeurs aux bornes :$$\\begin{aligned} F(${T}) &= ${A} \\times ${T} - ${q}e^{-${fr(k * T, 1)}} \\\\[8pt] F(${T}) &= ${fr(A * T - B / k * Math.exp(-k * T), 1)} \\\\[8pt] F(0) &= -${q} \\end{aligned}$$`,
            `Énergie :$$\\begin{aligned} E &= ${fr(A * T - B / k * Math.exp(-k * T), 1)} - (-${q}) \\\\[8pt] E &= ${E}\\ \\text{kWh} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Énergie solaire reçue dans la journée',
      source: null,
      generate() {
        const c = pick([
          { t: 'des capteurs solaires thermiques d\'un camping', m: 'en juillet', p: [85, 100], D: [14, 15] },
          { t: 'des panneaux photovoltaïques d\'une ferme', m: 'en mars', p: [65, 80], D: [11, 12] },
          { t: 'des capteurs solaires d\'une maison de retraite', m: 'en décembre', p: [35, 50], D: [8, 9] }
        ]);
        const p = 10 * rand(c.p[0], c.p[1]), D = rand(c.D[0], c.D[1]);
        const E = parseFloat((2 * p * D / Math.PI / 1000).toFixed(2));
        return {
          statement: `Léo étudie l'implantation ${c.t}. Par une belle journée ${c.m}, l'éclairement reçu, en W/m², est proche de :$$G(t) = ${p}\\sin\\left(\\dfrac{\\pi t}{${D}}\\right)$$où $t$ est le temps en heures depuis le lever du soleil. Le jour dure ${D} heures.<br/><br/><strong>Quelle énergie solaire reçoit chaque mètre carré dans la journée, en kWh/m², arrondie au centième ?</strong>`,
          answer: E, tolerance: 0.015 * E, unit: 'kWh/m²',
          pieges: [p * D / Math.PI / 1000, p * D / 1000, p * D / 2000],
          hint: 'Une primitive du sinus est l\'opposé du cosinus, divisé par le coefficient de t. Le cosinus vaut 1 au départ et −1 à la fin de la journée.',
          solution: [
            `Primitive de l'éclairement :$$F(t) = -${p} \\times \\dfrac{${D}}{\\pi}\\cos\\left(\\dfrac{\\pi t}{${D}}\\right)$$`,
            `Entre le lever et le coucher, $\\cos(\\pi) = -1$ et $\\cos(0) = 1$ :$$\\begin{aligned} E &= F(${D}) - F(0) \\\\[8pt] E &= 2 \\times ${p} \\times \\dfrac{${D}}{\\pi} \\\\[8pt] E &= ${(2 * p * D / Math.PI).toFixed(0)}\\ \\text{Wh/m}^{2} \\end{aligned}$$`,
            `En kWh :$$E = ${fr(E, 2)}\\ \\text{kWh/m}^{2}$$`
          ]
        };
      }
    },
    {
      titre: 'Volume d\'eau puisé en une matinée',
      type: 'libre', source: null,
      enonce: 'Dans un internat, le débit d\'eau chaude entre 6 h et 10 h est modélisé par $q(t) = 3t^2 - 12t + 15$, en m³/h, où $t$ est le temps en heures depuis 6 h, donc $0 \\leq t \\leq 4$.<br/><br/>Le gestionnaire veut vérifier la taille du ballon et la durée du puisage de pointe.<br/><br/><strong>1. Calcule le volume total puisé entre 6 h et 10 h.<br/>2. Calcule le débit moyen.<br/>3. À quelle heure le débit est-il le plus faible, et combien vaut-il ?</strong>',
      correction: [
        '<strong>1.</strong> Le volume est l\'intégrale du débit :$$\\begin{aligned} V &= \\int_0^4 (3t^2 - 12t + 15)\\,dt \\\\[8pt] V &= \\big[t^3 - 6t^2 + 15t\\big]_0^4 \\\\[8pt] V &= 64 - 96 + 60 = 28\\ \\text{m}^{3} \\end{aligned}$$',
        '<strong>2.</strong> On divise par la durée :$$\\mu = \\dfrac{28}{4} = 7\\ \\text{m}^{3}\\text{/h}$$',
        '<strong>3.</strong> On cherche où la dérivée s\'annule :$$q\'(t) = 6t - 12 = 0 \\quad \\text{pour} \\quad t = 2$$Elle est négative avant et positive après : c\'est un minimum. À 8 h, le débit vaut :$$q(2) = 12 - 24 + 15 = 3\\ \\text{m}^{3}\\text{/h}$$'
      ]
    },
    {
      titre: 'Un pic de puissance avec une intégration par parties',
      type: 'libre', source: null,
      enonce: '<strong>Exercice de complément.</strong> Au démarrage d\'une étuve de séchage, la puissance électrique appelée est $P(t) = 20t\\,e^{-0{,}5t}$, en kW, où $t$ est le temps en heures. Le cycle dure 8 heures.<br/><br/>Le technicien veut connaître l\'énergie d\'un cycle.<br/><br/><strong>1. Avec $u(t) = t$ et $v\'(t) = e^{-0{,}5t}$, calcule $\\displaystyle\\int_0^8 t\\,e^{-0{,}5t}\\,dt$ par parties.<br/>2. Déduis-en l\'énergie d\'un cycle et la puissance moyenne.</strong>',
      correction: [
        '<strong>1.</strong> On a $u\'(t) = 1$ et $v(t) = -2e^{-0{,}5t}$. La formule donne :$$\\big[-2t\\,e^{-0{,}5t}\\big]_0^8 + 2\\int_0^8 e^{-0{,}5t}\\,dt$$',
        'Premier terme :$$-16e^{-4} - 0 = -16e^{-4}$$Second terme :$$2\\big[-2e^{-0{,}5t}\\big]_0^8 = -4e^{-4} + 4$$Somme :$$4 - 20e^{-4} = 3{,}634$$',
        '<strong>2.</strong> Énergie d\'un cycle :$$E = 20 \\times 3{,}634 = 72{,}7\\ \\text{kWh}$$Puissance moyenne :$$\\mu = \\dfrac{72{,}7}{8} = 9{,}1\\ \\text{kW}$$'
      ]
    }
  ],

  probleme: {
    context: 'Une maison perd 0,8 kW par degré d\'écart entre l\'intérieur et l\'extérieur. L\'intérieur est maintenu à 20 °C. Une journée d\'hiver, la température extérieure est $\\theta(t) = 2 + 5\\sin\\left(\\dfrac{\\pi}{12}(t - 9)\\right)$, en °C, où $t$ est l\'heure, de 0 à 24.<br/><br/>L\'occupant hésite à couper la pompe à chaleur la nuit. Il veut savoir comment les pertes se répartissent dans la journée.',
    tasks: [
      'Montrer que les déperditions, en kW, sont $D(t) = 14{,}4 - 4\\sin\\left(\\dfrac{\\pi}{12}(t - 9)\\right)$. Quelle est leur valeur maximale, et à quelle heure ?',
      'Donner une primitive de $D$.',
      'Calculer l\'énergie perdue sur 24 heures et la puissance moyenne. Que remarque-t-on pour le sinus ?',
      'Calculer l\'énergie perdue entre 9 h et 21 h, puis celle des 12 autres heures. Conclure.'
    ],
    solutions: [
      'On multiplie l\'écart de température par 0,8 :$$\\begin{aligned} D(t) &= 0{,}8 \\times (20 - \\theta(t)) \\\\[8pt] D(t) &= 0{,}8 \\times \\left(18 - 5\\sin\\left(\\dfrac{\\pi}{12}(t - 9)\\right)\\right) \\end{aligned}$$On développe : 0,8 × 18 donne 14,4 et 0,8 × 5 donne 4.<br/><br/>Le maximum est atteint quand le sinus vaut −1, à $t = 3$, donc à 3 h du matin : $14{,}4 + 4 = 18{,}4$ kW.',
      'Le coefficient de $t$ dans le sinus est $\\dfrac{\\pi}{12}$. Une primitive est :$$F(t) = 14{,}4t + \\dfrac{48}{\\pi}\\cos\\left(\\dfrac{\\pi}{12}(t - 9)\\right)$$',
      'Entre 0 et 24 h, le sinus fait un tour complet : le cosinus prend la même valeur aux deux bornes et son terme disparaît.$$E = 14{,}4 \\times 24 = 345{,}6\\ \\text{kWh}$$La puissance moyenne est de 14,4 kW. Sur une période entière, l\'intégrale du sinus est nulle.',
      'Entre 9 h et 21 h, le cosinus passe de 1 à −1 :$$\\begin{aligned} E_1 &= 14{,}4 \\times 12 + \\dfrac{48}{\\pi}(-1 - 1) \\\\[8pt] E_1 &= 172{,}8 - 30{,}6 = 142{,}2\\ \\text{kWh} \\end{aligned}$$Pour les 12 autres heures :$$E_2 = 345{,}6 - 142{,}2 = 203{,}4\\ \\text{kWh}$$'
    ],
    finalAnswer: 'La maison perd 345,6 kWh en 24 heures, dont 203,4 kWh entre 21 h et 9 h, soit 59 %. La nuit est donc la période où elle a le plus besoin de chauffage.'
  }
});
