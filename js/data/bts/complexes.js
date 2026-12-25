/* =========================================================
   Spark Learning – data/bts/complexes.js
   Mathématiques : nombres complexes et impédances
   ========================================================= */

window.MODULES.push({
  id: 'complexes',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Nombres complexes',
  subtitle: 'Forme algébrique, équation du second degré et impédances',
  keywords: ['Nombre complexe', 'Forme algébrique', 'Conjugué', 'Module', 'Argument', 'Impédance'],

  cours: {
    intro: 'Le moteur d\'un ventilateur absorbe un courant qui n\'est pas en phase avec la tension : il arrive un peu en retard.<br/><br/>Pour décrire ce courant, un seul nombre ordinaire ne suffit pas. Il faut sa valeur et son décalage. Un nombre complexe contient les deux.',
    principe: 'On invente un nombre, noté $j$, dont le carré vaut −1. Un nombre complexe s\'écrit $z = a + jb$ : c\'est la <strong>forme algébrique</strong>. Le nombre $a$ est la partie réelle et $b$ la partie imaginaire.<br/><br/>On calcule comme d\'habitude, en remplaçant $j^2$ par −1.<br/><br/>On place $z$ dans un plan : $a$ sur l\'axe horizontal et $b$ sur l\'axe vertical. La longueur de la flèche est le <strong>module</strong>, son angle avec l\'axe horizontal est l\'<strong>argument</strong>.<br/><br/>Les nombres complexes ont deux usages en BTS. Ils donnent les solutions des équations du second degré quand le discriminant est négatif, ce qui sert pour les équations différentielles. Ils simplifient aussi les calculs en courant alternatif.',
    diagram: {
      title: 'Une impédance dans le plan complexe',
      svg: `
        <svg viewBox="0 0 360 290" role="img" aria-labelledby="cx-t cx-d">
          <title id="cx-t">Le nombre 30 + 40j et son conjugué</title>
          <desc id="cx-d">Dans le plan complexe, Z = 30 + 40j est une flèche de longueur 50 qui monte vers la droite avec un angle de 53 degrés. Son conjugué 30 − 40j est symétrique par rapport à l'axe horizontal.</desc>
          <path class="axe" d="M40 145H340M80 20V270"/>
          <path class="pointille" d="M170 25V265M80 25H170M80 265H170"/>
          <path class="chaud" d="M80 145L170 25"/>
          <path class="froid" d="M80 145L170 265"/>
          <path class="trait" d="M110 145A30 30 0 0 0 98 121"/>
          <circle class="point" cx="170" cy="25" r="4.500"/>
          <circle class="point" cx="170" cy="265" r="4.500"/>
          <text class="texte" x="182" y="30" font-size="13">Z = 30 + 40j</text>
          <text class="texte" x="182" y="270" font-size="13">Conjugué : 30 − 40j</text>
          <text class="accent" x="182" y="72" font-size="13">Module : 50</text>
          <text class="accent" x="182" y="92" font-size="13">Argument : 53°</text>
          <text class="texte-doux" x="180" y="164" font-size="13">30</text>
          <text class="texte-doux" x="72" y="30" font-size="13" text-anchor="end">40</text>
          <text class="texte-doux" x="72" y="270" font-size="13" text-anchor="end">−40</text>
          <text class="texte-doux" x="72" y="164" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="340" y="136" font-size="13" text-anchor="end">Partie réelle</text>
          <text class="texte-doux" x="86" y="14" font-size="13">Partie imaginaire</text>
        </svg>`,
      caption: 'Le module est la longueur de la flèche. Le conjugué est son image dans un miroir placé sur l\'axe horizontal.'
    },
    definitions: [
      { term: 'Nombre $j$', def: 'Nombre tel que $j^2 = -1$. Les mathématiciens le notent souvent $i$ ; en électricité on écrit $j$ pour ne pas le confondre avec un courant.' },
      { term: 'Forme algébrique', def: 'Écriture $z = a + jb$, avec $a$ et $b$ réels. $a$ est la partie réelle, $b$ la partie imaginaire. $b$ est un nombre réel : le $j$ n\'en fait pas partie.' },
      { term: 'Conjugué $\\bar{z}$', def: 'Nombre $a - jb$. Le produit $z \\times \\bar{z} = a^2 + b^2$ est réel, ce qui permet de faire disparaître $j$ d\'un dénominateur.' },
      { term: 'Module $|z|$', def: 'Distance entre l\'origine et le point qui représente $z$. Il est toujours positif ou nul.' },
      { term: 'Argument', def: 'Angle entre l\'axe horizontal et la flèche. Il est positif si $b$ est positif et négatif si $b$ est négatif, quand on le prend entre −180° et 180°.' },
      { term: 'Impédance $Z$', def: 'Nombre complexe qui relie la tension et le courant en régime sinusoïdal. Sa partie réelle est la résistance, sa partie imaginaire est la réactance. Elle s\'exprime en ohms.' }
    ],
    formulas: [
      { tex: '(a + jb)(c + jd) = (ac - bd) + j(ad + bc)', legende: 'On développe, puis on remplace $j^2$ par −1' },
      { tex: '\\dfrac{1}{a + jb} = \\dfrac{a - jb}{a^2 + b^2}', legende: 'On multiplie le haut et le bas par le conjugué du dénominateur' },
      { tex: '|z| = \\sqrt{a^2 + b^2} \\qquad \\arg(z) = \\arctan\\left(\\dfrac{b}{a}\\right)', legende: 'La formule de l\'argument n\'est valable que si $a > 0$<br/>Si $a < 0$, on ajoute ou on retire 180°. Un croquis évite la faute' },
      { tex: '\\Delta = b^2 - 4ac < 0 \\quad \\Rightarrow \\quad z = \\dfrac{-b \\pm j\\sqrt{-\\Delta}}{2a}', legende: 'Solutions de $az^2 + bz + c = 0$, avec $a$, $b$, $c$ réels et $a \\neq 0$<br/>Les deux solutions sont conjuguées' },
      { tex: 'Z_R = R \\qquad Z_L = jL\\omega \\qquad Z_C = \\dfrac{1}{jC\\omega} = -\\dfrac{j}{C\\omega}', legende: '$R$ en Ω, $L$ en H, $C$ en F, $\\omega = 2\\pi f$ en rad/s<br/>En série, les impédances s\'ajoutent' }
    ],
    method: {
      title: 'Calculer un courant avec une impédance',
      steps: [
        'Calculer la pulsation $\\omega = 2\\pi f$ si elle n\'est pas donnée.',
        'Écrire l\'impédance de chaque élément, puis additionner celles qui sont en série.',
        'Regrouper sous la forme $a + jb$.',
        'Calculer le module, puis le courant efficace : $I = \\dfrac{U}{|Z|}$.',
        'Calculer l\'argument. S\'il est positif, le courant est en retard sur la tension ; s\'il est négatif, il est en avance.'
      ]
    },
    example: {
      statement: 'En régime établi, le moteur monophasé d\'un ventilateur équivaut à une impédance $Z = 30 + 40j$, en ohms. Il est alimenté sous 230 V, en 50 Hz.<br/><br/>Calculer le courant efficace, le déphasage et la puissance active absorbée.',
      steps: [
        'Module de l\'impédance :$$|Z| = \\sqrt{30^2 + 40^2} = \\sqrt{2500} = 50\\ \\text{Ω}$$',
        'Courant efficace :$$I = \\dfrac{U}{|Z|} = \\dfrac{230}{50} = 4{,}6\\ \\text{A}$$',
        'Déphasage. La partie réelle est positive :$$\\varphi = \\arctan\\left(\\dfrac{40}{30}\\right) = 53{,}1\\text{°}$$Il est positif : le courant est en retard sur la tension.',
        'Puissance active, avec $\\cos\\varphi = \\dfrac{30}{50} = 0{,}6$ :$$\\begin{aligned} P &= U I \\cos\\varphi \\\\[8pt] P &= 230 \\times 4{,}6 \\times 0{,}6 = 635\\ \\text{W} \\end{aligned}$$'
      ],
      answer: 'Le moteur absorbe 4,6 A et 635 W. Le courant est en retard de 53° sur la tension.'
    },
    piege: '<strong>Additionner les modules.</strong> Le module d\'une somme n\'est pas la somme des modules. Une résistance de 30 Ω en série avec une réactance de 40 Ω donne un module de 50 Ω, pas de 70 Ω.<br/><br/>On additionne d\'abord les nombres complexes, partie réelle avec partie réelle et partie imaginaire avec partie imaginaire. On calcule le module à la fin.',
    recap: [
      'On calcule avec $a + jb$ comme avec des expressions ordinaires, en remplaçant $j^2$ par −1.',
      'Si le discriminant est négatif, l\'équation a deux solutions complexes conjuguées.',
      'Le module donne une longueur, l\'argument donne un angle.',
      'En série, les impédances s\'ajoutent ; le courant efficace est la tension divisée par le module de la somme.',
      'Une bobine met le courant en retard, un condensateur le met en avance.'
    ]
  },

  quiz: [
    {
      q: 'Que vaut le module de $z = 5 + 12j$ ?',
      options: ['$17$', '$13$', '$169$', '$7$'],
      answer: 1,
      correction: 'On calcule $\\sqrt{5^2 + 12^2} = \\sqrt{169} = 13$. Ajouter directement 5 et 12 donne 17, et oublier la racine carrée donne 169.'
    },
    {
      q: 'Quelle est la forme algébrique de $(2 + j)(3 - 2j)$ ?',
      options: ['$6 - 2j$', '$4 - j$', '$8 + 7j$', '$8 - j$'],
      answer: 3,
      correction: 'On développe : $6 - 4j + 3j - 2j^2$. Comme $j^2 = -1$, le dernier terme vaut $+2$, d\'où $8 - j$. Remplacer $j^2$ par 1 donne $4 - j$.'
    },
    {
      q: 'Quelles sont les solutions de $z^2 + 6z + 25 = 0$ ?',
      options: ['$-3 + 4j$ et $-3 - 4j$', '$3 + 4j$ et $3 - 4j$', '$-6 + 8j$ et $-6 - 8j$', 'L\'équation n\'a aucune solution, même complexe'],
      answer: 0,
      correction: 'Le discriminant vaut $36 - 100 = -64$, et $\\sqrt{64} = 8$ :$$z = \\dfrac{-6 \\pm 8j}{2} = -3 \\pm 4j$$Il n\'y a pas de solution réelle, mais il y a deux solutions complexes. Oublier de diviser par 2 donne $-6 \\pm 8j$.'
    },
    {
      q: 'Un condensateur de 100 µF est alimenté à la pulsation 1000 rad/s. Quel est le module de son impédance ?',
      options: ['$0{,}1$ Ω', '$100$ Ω', '$10$ Ω', '$1000$ Ω'],
      answer: 2,
      correction: 'On calcule $C\\omega = 100 \\times 10^{-6} \\times 1000 = 0{,}1$, puis $\\dfrac{1}{0{,}1} = 10$ Ω. S\'arrêter à $C\\omega$ donne 0,1, mais ce n\'est pas une résistance en ohms.'
    },
    {
      q: 'On trouve pour un circuit $Z = 40 - 30j$, en ohms. Que peut-on dire du courant ?',
      options: [
        'Il est en retard sur la tension',
        'Il est en avance sur la tension',
        'Il est en phase avec la tension',
        'Il est nul, car la réactance est négative'
      ],
      answer: 1,
      correction: 'La partie imaginaire est négative : l\'argument est négatif et le courant est en avance. C\'est l\'effet dominant d\'un condensateur. Une bobine donnerait une partie imaginaire positive et un courant en retard.'
    },
    {
      q: 'Dans un circuit série avec une résistance, une bobine et un condensateur, on a $L\\omega = \\dfrac{1}{C\\omega}$. Que vaut alors l\'impédance ?',
      options: ['Elle est égale à 0', 'Elle est infinie', 'Elle est égale à $R + 2jL\\omega$', 'Elle est égale à $R$'],
      answer: 3,
      correction: 'Les deux parties imaginaires se compensent : il reste $R$. C\'est la résonance : l\'impédance est minimale et le courant maximal. Elle n\'est pas nulle, car la résistance limite toujours le courant.'
    },
    {
      q: 'Quel est l\'argument de $z = -1 + j$ ?',
      options: ['−45°', '45°', '135°', '225°'],
      answer: 2,
      correction: 'Le point est à gauche et en haut : l\'angle est entre 90° et 180°. La calculatrice donne $\\arctan(-1) = -45°$, car cette formule suppose une partie réelle positive. On ajoute 180° et on trouve 135°.'
    },
    {
      q: 'Que vaut $z \\times \\bar{z}$ pour $z = 3 - 4j$ ?',
      options: ['$25$', '$-7$', '$9 - 16j$', '$-7 - 24j$'],
      answer: 0,
      correction: 'Le produit d\'un nombre par son conjugué est $a^2 + b^2 = 9 + 16 = 25$. C\'est toujours un réel positif. Le nombre $-7 - 24j$ est le carré de $z$.'
    }
  ],

  exercices: [
    {
      titre: 'Impédance d\'un récepteur',
      source: null,
      generate() {
        const c = pick([
          { t: 'le moteur d\'un extracteur de cuisine', R: [20, 60], L: [80, 250] },
          { t: 'la bobine d\'une électrovanne', R: [150, 400], L: [800, 2000] },
          { t: 'le moteur d\'un circulateur', R: [40, 90], L: [150, 400] }
        ]);
        let R, L, X, Z, pieges;
        do {
          R = rand(c.R[0], c.R[1]); L = 10 * rand(c.L[0] / 10, c.L[1] / 10);
          X = 314 * L / 1000; Z = parseFloat(Math.hypot(R, X).toFixed(0));
          pieges = [R + X, R, X, Math.hypot(R, L)];
        } while (pieges.some(p => Math.abs(p - Z) < 0.02 * Z));
        return {
          statement: `Le réseau électrique, de pulsation 314 rad/s, alimente ${c.t}. En régime établi, ce récepteur équivaut à une résistance de ${R} Ω en série avec une inductance de ${L} mH.<br/><br/>L'électricien veut connaître son impédance avant de choisir la protection.<br/><br/><strong>Quel est le module de l'impédance, en Ω, arrondi à l'unité ?</strong>`,
          answer: Z, tolerance: Math.max(0.6, 0.006 * Z), unit: 'Ω',
          pieges,
          hint: 'Écris d\'abord l\'impédance sous la forme a + jb, avec l\'inductance en henrys. Le module se calcule comme l\'hypoténuse d\'un triangle rectangle.',
          solution: [
            `Réactance de la bobine :$$L\\omega = ${fr(L / 1000, 2)} \\times 314 = ${fr(X, 1)}\\ \\text{Ω}$$`,
            `Impédance :$$Z = ${R} + ${fr(X, 1)}j$$`,
            `Module :$$\\begin{aligned} |Z| &= \\sqrt{${R}^2 + ${fr(X, 1)}^2} \\\\[8pt] |Z| &= ${Z}\\ \\text{Ω} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Solutions complexes d\'une équation',
      source: null,
      generate() {
        const c = pick([
          { t: 'les oscillations d\'un ventilateur posé sur des ressorts', r: 'caisson' },
          { t: 'la réponse d\'une vanne à moteur', r: 'servomoteur' },
          { t: 'la mise en route d\'une régulation de soufflage', r: 'régulateur' }
        ]);
        const a = rand(2, 9);
        let b;
        do { b = rand(2, 15); } while (b === a);
        const B = 2 * a, C = a * a + b * b;
        return {
          statement: `Pour étudier ${c.t}, une ingénieure doit résoudre l'équation suivante, où $r$ est un nombre complexe :$$r^2 + ${B}r + ${C} = 0$$La partie réelle des solutions décrit l'amortissement du ${c.r}. La partie imaginaire positive donne la pulsation des oscillations.<br/><br/><strong>Quelle est cette partie imaginaire positive, en rad/s ?</strong>`,
          answer: b, tolerance: 0.02, unit: 'rad/s',
          pieges: [2 * b, 4 * b * b, Math.sqrt(C), a],
          hint: 'Calcule le discriminant. S\'il est négatif, prends la racine carrée de son opposé, puis n\'oublie pas le dénominateur.',
          solution: [
            `Discriminant :$$\\begin{aligned} \\Delta &= ${B}^2 - 4 \\times 1 \\times ${C} \\\\[8pt] \\Delta &= ${-4 * b * b} \\end{aligned}$$`,
            `Il est négatif, et $\\sqrt{${4 * b * b}} = ${2 * b}$. Les solutions sont :$$r = \\dfrac{-${B} \\pm ${2 * b}j}{2} = -${a} \\pm ${b}j$$`,
            `La partie imaginaire positive est ${b} rad/s.`
          ]
        };
      }
    },
    {
      titre: 'Courant absorbé par un moteur',
      source: null,
      generate() {
        const c = pick([
          { t: 'le ventilateur d\'une VMC collective', R: [40, 90], X: [50, 110] },
          { t: 'la pompe de relevage d\'une chaufferie en sous-sol', R: [15, 35], X: [20, 45] },
          { t: 'le brasseur d\'air d\'un atelier', R: [100, 200], X: [120, 220] }
        ]);
        let R, X, Z, I, pieges;
        do {
          R = rand(c.R[0], c.R[1]); X = rand(c.X[0], c.X[1]); Z = Math.hypot(R, X);
          I = parseFloat((230 / Z).toFixed(2));
          pieges = [230 / (R + X), 230 / R, 230 / X, Z / 230];
        } while (pieges.some(p => Math.abs(p - I) < 0.03 * I));
        return {
          statement: `Le réseau 230 V alimente ${c.t}. En régime établi, le moteur équivaut à une impédance $Z = ${R} + ${X}j$, en ohms.<br/><br/>L'installateur veut comparer le courant absorbé avec la valeur inscrite sur la plaque signalétique.<br/><br/><strong>Quel est le courant efficace absorbé, en A, arrondi au centième ?</strong>`,
          answer: I, tolerance: Math.max(0.006, 0.01 * I), unit: 'A',
          pieges,
          hint: 'Le courant efficace dépend du module de l\'impédance, pas de la somme de ses deux parties.',
          solution: [
            `Module de l'impédance :$$|Z| = \\sqrt{${R}^2 + ${X}^2} = ${fr(Z, 2)}\\ \\text{Ω}$$`,
            `Courant efficace :$$I = \\dfrac{U}{|Z|} = \\dfrac{230}{${fr(Z, 2)}} = ${fr(I, 2)}\\ \\text{A}$$`
          ]
        };
      }
    },
    {
      titre: 'Diviser par un nombre complexe',
      type: 'libre', source: null,
      enonce: 'On reprend le moteur d\'impédance $Z = 30 + 40j$, en ohms, alimenté sous 230 V. Avec la tension prise comme référence, le courant complexe est $\\underline{I} = \\dfrac{230}{Z}$.<br/><br/><strong>1. Écris le conjugué de $Z$ et calcule $Z \\times \\bar{Z}$.<br/>2. Mets $\\dfrac{1}{Z}$ sous forme algébrique.<br/>3. Déduis-en la forme algébrique du courant.<br/>4. Vérifie que son module est de 4,6 A. Que signifie le signe de la partie imaginaire ?</strong>',
      correction: [
        '<strong>1.</strong> Le conjugué est $\\bar{Z} = 30 - 40j$. Le produit est réel :$$Z \\times \\bar{Z} = 30^2 + 40^2 = 2500$$',
        '<strong>2.</strong> On multiplie le haut et le bas par le conjugué :$$\\begin{aligned} \\dfrac{1}{Z} &= \\dfrac{30 - 40j}{2500} \\\\[8pt] \\dfrac{1}{Z} &= 0{,}012 - 0{,}016j \\end{aligned}$$',
        '<strong>3.</strong> On multiplie par 230 :$$\\underline{I} = 2{,}76 - 3{,}68j\\ \\text{A}$$',
        '<strong>4.</strong> Module :$$\\sqrt{2{,}76^2 + 3{,}68^2} = \\sqrt{21{,}16} = 4{,}6\\ \\text{A}$$La partie imaginaire est négative : l\'argument du courant est négatif. Le courant est en retard sur la tension, comme attendu pour un moteur.'
      ]
    },
    {
      titre: 'Trois récepteurs en série',
      type: 'libre', source: null,
      enonce: 'Sur un banc d\'essai, on branche en série trois récepteurs d\'impédances $Z_1 = 40 + 40j$, $Z_2 = 50$ et $Z_3 = 36 - 48j$, en ohms. L\'ensemble est alimenté sous 230 V.<br/><br/>Un étudiant additionne les trois modules et trouve un courant de 1,38 A. L\'ampèremètre affiche 1,82 A.<br/><br/><strong>1. Identifie la nature de chaque récepteur : résistif, plutôt inductif ou plutôt capacitif.<br/>2. Calcule l\'impédance totale, puis son module.<br/>3. Retrouve la valeur de l\'ampèremètre et explique la faute de l\'étudiant.<br/>4. Calcule la tension aux bornes de chaque récepteur. Pourquoi leur somme dépasse-t-elle 230 V ?</strong>',
      correction: [
        '<strong>1.</strong> La partie imaginaire de $Z_1$ est positive : il est plutôt inductif. $Z_2$ est réelle : c\'est une résistance. Celle de $Z_3$ est négative : il est plutôt capacitif.',
        '<strong>2.</strong> On additionne les parties réelles entre elles, puis les parties imaginaires :$$\\begin{aligned} Z &= (40 + 50 + 36) + (40 - 48)j \\\\[8pt] Z &= 126 - 8j \\\\[8pt] |Z| &= \\sqrt{126^2 + 8^2} = 126{,}3\\ \\text{Ω} \\end{aligned}$$',
        '<strong>3.</strong> Courant :$$I = \\dfrac{230}{126{,}3} = 1{,}82\\ \\text{A}$$L\'étudiant a additionné les modules : 56,6 + 50 + 60 = 166,6 Ω. Il a oublié que les effets de la bobine et du condensateur se compensent.',
        '<strong>4.</strong> On multiplie chaque module par 1,82 A :$$\\begin{aligned} U_1 &= 56{,}6 \\times 1{,}82 = 103\\ \\text{V} \\\\[8pt] U_2 &= 50 \\times 1{,}82 = 91\\ \\text{V} \\\\[8pt] U_3 &= 60 \\times 1{,}82 = 109\\ \\text{V} \\end{aligned}$$La somme de ces valeurs est de 303 V. Les trois tensions ne sont pas en phase : ce sont les tensions complexes qui s\'additionnent, pas leurs valeurs efficaces.'
      ]
    }
  ],

  probleme: {
    context: 'Pour filtrer les parasites d\'un variateur de ventilateur, on étudie en laboratoire un circuit série : une résistance $R = 100$ Ω, une bobine $L = 0{,}1$ H et un condensateur $C = 10$ µF. Il est alimenté par une tension sinusoïdale de 10 V efficaces, dont on fait varier la pulsation $\\omega$.',
    tasks: [
      'Écrire l\'impédance totale $Z$ sous la forme $a + jb$, en fonction de $\\omega$.',
      'Calculer $Z$ et le courant efficace pour $\\omega = 1000$ rad/s. Que remarque-t-on ?',
      'Calculer $Z$, son module et le courant efficace pour $\\omega = 500$ rad/s.',
      'Calculer l\'argument de $Z$ pour $\\omega = 500$ rad/s et dire si le courant est en avance ou en retard.'
    ],
    solutions: [
      'Les trois éléments sont en série :$$\\begin{aligned} Z &= R + jL\\omega + \\dfrac{1}{jC\\omega} \\\\[8pt] Z &= R + j\\left(L\\omega - \\dfrac{1}{C\\omega}\\right) \\end{aligned}$$',
      'Réactances :$$\\begin{aligned} L\\omega &= 0{,}1 \\times 1000 = 100\\ \\text{Ω} \\\\[8pt] \\dfrac{1}{C\\omega} &= \\dfrac{1}{10^{-5} \\times 1000} = 100\\ \\text{Ω} \\end{aligned}$$Elles se compensent : $Z = 100$ Ω. Le courant vaut $\\dfrac{10}{100} = 0{,}10$ A. C\'est la résonance.',
      'Réactances :$$\\begin{aligned} L\\omega &= 0{,}1 \\times 500 = 50\\ \\text{Ω} \\\\[8pt] \\dfrac{1}{C\\omega} &= \\dfrac{1}{10^{-5} \\times 500} = 200\\ \\text{Ω} \\end{aligned}$$Impédance et courant :$$\\begin{aligned} Z &= 100 - 150j \\\\[8pt] |Z| &= \\sqrt{100^2 + 150^2} = 180{,}3\\ \\text{Ω} \\\\[8pt] I &= \\dfrac{10}{180{,}3} = 0{,}055\\ \\text{A} \\end{aligned}$$',
      'La partie réelle est positive :$$\\varphi = \\arctan\\left(\\dfrac{-150}{100}\\right) = -56{,}3\\text{°}$$L\'argument est négatif : le courant est en avance sur la tension. Le condensateur l\'emporte.'
    ],
    finalAnswer: 'À 1000 rad/s, le circuit est en résonance et le courant atteint son maximum, 0,10 A. À 500 rad/s, il n\'est plus que de 0,055 A. Ce circuit laisse donc mieux passer les pulsations proches de 1000 rad/s.'
  }
});
