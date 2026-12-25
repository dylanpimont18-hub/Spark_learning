/* =========================================================
   Spark Learning – data/bts/bts-eq-diff-1.js
   Maths : équations différentielles du premier ordre
   ========================================================= */

window.MODULES.push({
  id: 'bts-eq-diff-1',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Équations différentielles du premier ordre',
  subtitle: 'Réponse thermique d\'un ballon, d\'un local, d\'une sonde',
  keywords: ['Équation différentielle', 'Constante de temps', 'Condition initiale', 'Régime transitoire', 'Refroidissement', 'Exponentielle'],

  cours: {
    intro: 'Vendredi soir, le chauffage d\'une école s\'arrête. La température des classes baisse vite au début, puis de plus en plus lentement.<br/><br/>L\'exploitant veut savoir quelle température il trouvera lundi matin et à quelle heure relancer la chaudière. Une équation différentielle du premier ordre répond à ces deux questions.',
    principe: 'Une <strong>équation différentielle</strong> relie une fonction inconnue à sa dérivée. Ici, la fonction est une température $\\theta(t)$ et sa dérivée $\\theta\'(t)$ est sa vitesse de variation.<br/><br/><strong>D\'où vient l\'équation ?</strong> Un local perd de la chaleur en proportion de l\'écart entre sa température et celle de l\'extérieur. Plus l\'écart est grand, plus la température varie vite. Quand l\'écart diminue, la variation ralentit.<br/><br/><strong>Forme à reconnaître.</strong> Dans ce chapitre, on se ramène le plus souvent à $y\' + a\\,y = b$, avec $a$ et $b$ constants et $a$ positif.<br/><br/><strong>Forme de la solution.</strong> C\'est la somme d\'une valeur finale constante et d\'un écart qui s\'éteint selon une exponentielle. La <strong>condition initiale</strong>, c\'est-à-dire la valeur au départ, fixe la taille de cet écart.',
    diagram: {
      title: 'Montée en température après une relance',
      svg: `
        <svg viewBox="0 0 360 250" role="img" aria-labelledby="ed1-t ed1-d">
          <title id="ed1-t">Montée en température d\'un local vers sa température finale</title>
          <desc id="ed1-d">En abscisse le temps, gradué en constantes de temps ; en ordonnée la température. La courbe part de la température initiale, monte vite, puis s\'approche de la température finale sans la dépasser. Après une constante de temps, 63 % de l\'écart est parcouru.</desc>
          <path class="axe" d="M50 14V206H350"/>
          <path class="pointille" d="M50 50H346"/>
          <path class="pointille" d="M120 206V101.500H50"/>
          <path class="pointille" d="M260 206V57"/>
          <path class="trait-doux" d="M50 190L120 50"/>
          <path class="trait" d="M50 190L57 176.7L64 164.6L71 153.7L78 143.8L85 134.9L92 126.8L99 119.5L106 112.9L113 106.9L120 101.5L127 96.6L134 92.2L141 88.2L148 84.5L155 81.2L162 78.3L169 75.6L176 73.1L183 70.9L190 68.9L197 67.1L204 65.5L211 64L218 62.7L225 61.5L232 60.4L239 59.4L246 58.5L253 57.7L260 57L267 56.3L274 55.7L281 55.2L288 54.7L295 54.2L302 53.8L309 53.5L316 53.1L323 52.8L330 52.6L337 52.3L344 52.1"/>
          <circle class="point" cx="50" cy="190" r="4.500"/>
          <circle class="point" cx="120" cy="101.500" r="4.500"/>
          <text class="texte" x="344" y="40" font-size="13" text-anchor="end">Température finale</text>
          <text class="texte" x="66" y="195" font-size="13">θ₀</text>
          <text class="texte" x="44" y="55" font-size="13" text-anchor="end">θf</text>
          <text class="accent" x="132" y="116" font-size="13">63 % parcourus</text>
          <text class="texte" x="120" y="223" font-size="13" text-anchor="middle">τ</text>
          <text class="texte" x="260" y="223" font-size="13" text-anchor="middle">3τ</text>
          <text class="texte-doux" x="350" y="243" font-size="13" text-anchor="end">Temps t</text>
          <text class="texte-doux" x="58" y="22" font-size="13">θ (°C)</text>
        </svg>`,
      caption: 'La tangente au départ atteint la température finale au bout d\'une constante de temps τ ; la courbe, elle, a parcouru 63 % de l\'écart.'
    },
    definitions: [
      { term: 'Équation différentielle du premier ordre', def: 'Équation dont l\'inconnue est une fonction et qui fait intervenir cette fonction et sa dérivée première, mais aucune dérivée suivante.' },
      { term: 'Équation homogène', def: 'La même équation avec un second membre nul : $y\' + a\\,y = 0$. Ses solutions sont les fonctions $K\\,\\mathrm{e}^{-at}$, où $K$ est une constante quelconque.' },
      { term: 'Solution particulière', def: 'Une fonction qui vérifie l\'équation complète. Quand le second membre $b$ est constant, la constante $\\dfrac{b}{a}$ convient : sa dérivée est nulle.' },
      { term: 'Condition initiale', def: 'Valeur connue de la fonction au départ, souvent $\\theta(0) = \\theta_0$. Elle permet de calculer $K$ et de n\'obtenir qu\'une seule solution.' },
      { term: 'Constante de temps $\\tau$', def: 'Durée au bout de laquelle 63 % de l\'écart entre la valeur initiale et la valeur finale est parcouru. Pour $y\' + a\\,y = b$, elle vaut $\\dfrac{1}{a}$.' },
      { term: 'Régime transitoire, régime permanent', def: 'Le régime transitoire est la phase de variation. Le régime permanent commence quand la grandeur ne change presque plus. L\'écart restant est de 5 % après $3\\tau$ et de moins de 1 % après $5\\tau$.' }
    ],
    formulas: [
      { tex: 'y\' + a\\,y = b \\quad\\Rightarrow\\quad y(t) = K\\,\\mathrm{e}^{-at} + \\dfrac{b}{a}', legende: '$a$ : constante positive (inverse d\'un temps)<br/>$b$ : second membre constant<br/>$K$ : constante calculée avec la condition initiale' },
      { tex: '\\theta(t) = \\theta_{\\text{f}} + (\\theta_0 - \\theta_{\\text{f}})\\,\\mathrm{e}^{-\\frac{t}{\\tau}}', legende: '$\\theta_0$ : température initiale (°C)<br/>$\\theta_{\\text{f}} = \\dfrac{b}{a}$ : température finale (°C)<br/>$\\tau = \\dfrac{1}{a}$ : constante de temps, dans la même unité que $t$' },
      { tex: 't = \\tau \\times \\ln\\left(\\dfrac{\\theta_0 - \\theta_{\\text{f}}}{\\theta - \\theta_{\\text{f}}}\\right)', legende: '$t$ : durée nécessaire pour passer de $\\theta_0$ à $\\theta$<br/>$\\theta$ : température visée, comprise entre $\\theta_0$ et $\\theta_{\\text{f}}$' },
      { tex: 'C\\,\\theta\' = P - G\\,(\\theta - \\theta_{\\text{a}})', legende: 'Bilan de puissance d\'un local ou d\'un ballon<br/>$C$ : capacité thermique (Wh/K)<br/>$P$ : puissance de chauffage (W)<br/>$G$ : coefficient de déperdition (W/K)<br/>$\\theta_{\\text{a}}$ : température ambiante autour du système (°C)<br/>On en tire $\\tau = \\dfrac{C}{G}$, en heures, et $\\theta_{\\text{f}} = \\theta_{\\text{a}} + \\dfrac{P}{G}$' }
    ],
    method: {
      title: 'Résoudre une équation du premier ordre',
      steps: [
        'Écrire l\'équation sous la forme $y\' + a\\,y = b$. S\'il y a un coefficient devant $y\'$, diviser toute l\'équation par ce coefficient.',
        'Résoudre l\'équation homogène : $K\\,\\mathrm{e}^{-at}$.',
        'Trouver une solution particulière : la constante $\\dfrac{b}{a}$ si $b$ est constant. Sinon, vérifier la fonction donnée dans l\'énoncé en la remplaçant dans l\'équation.',
        'Ajouter les deux : on obtient toutes les solutions.',
        'Remplacer $t$ par 0 et utiliser la condition initiale pour calculer $K$.',
        'Contrôler : la formule redonne la valeur initiale à $t = 0$ et tend vers une valeur finale réaliste.'
      ]
    },
    example: {
      statement: 'La résistance d\'un ballon d\'eau chaude tombe en panne. L\'eau est alors à 60 °C et le local technique reste à 20 °C. La température de l\'eau, en °C, vérifie $\\theta\' + 0{,}01\\,\\theta = 0{,}2$, avec $t$ en heures.<br/><br/>Exprimer $\\theta(t)$, calculer la température après 24 h, puis la durée au bout de laquelle l\'eau est à 50 °C.',
      steps: [
        'Équation homogène $\\theta\' + 0{,}01\\,\\theta = 0$ :$$\\theta_{\\text{h}}(t) = K\\,\\mathrm{e}^{-0{,}01t}$$',
        'Solution particulière constante :$$\\dfrac{b}{a} = \\dfrac{0{,}2}{0{,}01} = 20\\ \\text{°C}$$C\'est la température du local, ce qui est logique : l\'eau finit par s\'y mettre.',
        'Solutions, puis condition initiale $\\theta(0) = 60$ :$$\\begin{aligned} \\theta(t) &= K\\,\\mathrm{e}^{-0{,}01t} + 20 \\\\[4pt] 60 &= K + 20 \\\\[4pt] K &= 40 \\end{aligned}$$Donc $\\theta(t) = 40\\,\\mathrm{e}^{-0{,}01t} + 20$.',
        'Température après 24 h :$$\\begin{aligned} \\theta(24) &= 40\\,\\mathrm{e}^{-0{,}24} + 20 \\\\[4pt] \\theta(24) &= 40 \\times 0{,}7866 + 20 \\\\[4pt] \\theta(24) &= 51{,}5\\ \\text{°C} \\end{aligned}$$',
        'Durée pour atteindre 50 °C :$$\\begin{aligned} 40\\,\\mathrm{e}^{-0{,}01t} + 20 &= 50 \\\\[4pt] \\mathrm{e}^{-0{,}01t} &= 0{,}75 \\\\[4pt] -0{,}01t &= \\ln(0{,}75) \\\\[4pt] t &= 28{,}8\\ \\text{h} \\end{aligned}$$'
      ],
      answer: 'L\'eau est à 51,5 °C après une journée. Elle atteint 50 °C au bout d\'environ 28,8 h.'
    },
    piege: '<strong>Appliquer l\'exponentielle à toute la température.</strong> Dans l\'exemple, écrire $60\\,\\mathrm{e}^{-0{,}01t}$ donnerait 47,2 °C après 24 h. L\'eau finirait même à 0 °C, ce qui est impossible dans un local à 20 °C.<br/><br/>C\'est l\'<strong>écart</strong> avec la température finale qui décroît, pas la température elle-même. Contrôle toujours la valeur vers laquelle tend ta formule.',
    recap: [
      'L\'équation $y\' + a\\,y = b$ a pour solutions $K\\,\\mathrm{e}^{-at} + \\dfrac{b}{a}$ ; la condition initiale donne $K$.',
      'La valeur finale se trouve en annulant la dérivée : $\\theta_{\\text{f}} = \\dfrac{b}{a}$.',
      'La constante de temps vaut $\\dfrac{1}{a}$. L\'écart restant est de 37 % après $\\tau$, de 5 % après $3\\tau$ et de moins de 1 % après $5\\tau$.',
      'Un local lourd et bien isolé a une grande constante de temps : il se refroidit et se réchauffe lentement.'
    ]
  },

  quiz: [
    {
      q: 'La température d\'un local vérifie $\\theta\' + 0{,}2\\,\\theta = 4$, avec $t$ en heures. Vers quelle température tend-elle ?',
      options: ['4 °C', '0,8 °C', '5 °C', '20 °C'],
      answer: 3,
      correction: 'En régime permanent, la dérivée est nulle : $0{,}2\\,\\theta = 4$, donc $\\theta = 20$ °C. La valeur 5 est $\\dfrac{1}{a}$ : c\'est la constante de temps, en heures, pas une température.'
    },
    {
      q: 'La température d\'une sonde vérifie $\\theta\' + 0{,}05\\,\\theta = 1$, avec $t$ en minutes. Quelle est sa constante de temps ?',
      options: ['0,05 min', '20 min', '1 min', '100 min'],
      answer: 1,
      correction: 'La constante de temps est l\'inverse du coefficient de $\\theta$ :$$\\tau = \\dfrac{1}{0{,}05} = 20\\ \\text{min}$$La valeur 100 min correspond à $5\\tau$, durée au bout de laquelle le régime permanent est presque atteint.'
    },
    {
      q: 'Quelle fonction vérifie $\\theta\' + 0{,}1\\,\\theta = 2$ avec $\\theta(0) = 50$ ?',
      options: [
        '$50\\,\\mathrm{e}^{-0{,}1t}$',
        '$50\\,\\mathrm{e}^{-0{,}1t} + 20$',
        '$30\\,\\mathrm{e}^{-0{,}1t} + 20$',
        '$30\\,\\mathrm{e}^{0{,}1t} + 20$'
      ],
      answer: 2,
      correction: 'La valeur finale est $\\dfrac{2}{0{,}1} = 20$ et $K = 50 - 20 = 30$. Prendre $K = 50$ donnerait 70 °C au départ : $K$ est l\'écart initial, pas la température initiale.'
    },
    {
      q: 'Un local passe de 15 °C vers une température finale de 20 °C. Quelle température a-t-il au bout d\'une constante de temps ?',
      options: ['18,2 °C', '17,5 °C', '16,8 °C', '20 °C'],
      answer: 0,
      correction: 'Après une constante de temps, 63 % de l\'écart de 5 °C est parcouru : $15 + 0{,}63 \\times 5 = 18{,}2$ °C. La valeur 16,8 °C vient des 37 %, qui sont l\'écart restant et non l\'écart parcouru.'
    },
    {
      q: 'Deux salles ont le même coefficient de déperdition. La salle A a une capacité thermique deux fois plus grande que la salle B. On coupe le chauffage. Que se passe-t-il ?',
      options: [
        'La salle A se refroidit deux fois plus vite',
        'La salle A met deux fois plus de temps à parcourir la même part de l\'écart',
        'Les deux salles se refroidissent au même rythme, car leurs pertes sont égales',
        'La salle A se stabilise à une température deux fois plus élevée que la salle B'
      ],
      answer: 1,
      correction: 'La constante de temps vaut $\\dfrac{C}{G}$ : elle double avec la capacité thermique. La température finale, elle, ne change pas : c\'est celle de l\'extérieur.'
    },
    {
      q: 'Une sonde de température a une constante de temps de 8 s. On la plonge dans l\'eau d\'un ballon. Quelle durée laisse un écart inférieur à 1 % de l\'écart de départ ?',
      options: ['8 s', '16 s', '24 s', '40 s'],
      answer: 3,
      correction: 'Il reste 37 % de l\'écart après 8 s, 14 % après 16 s, 5 % après 24 s et 0,7 % après 40 s, soit $5\\tau$. Lire la valeur après une seule constante de temps donne une mesure très fausse.'
    },
    {
      q: 'L\'air d\'un local vérifie $\\theta\' = -0{,}3\\,(\\theta - 20)$, avec $t$ en heures. À quelle vitesse varie sa température au moment où elle vaut 35 °C ?',
      options: ['−10,5 °C par heure', '−6 °C par heure', '−4,5 °C par heure', '+4,5 °C par heure'],
      answer: 2,
      correction: 'On remplace : $\\theta\' = -0{,}3 \\times (35 - 20) = -4{,}5$ °C par heure. Le signe négatif indique une baisse. La valeur −10,5 vient de l\'oubli des 20 °C dans l\'écart.'
    },
    {
      q: 'On résout l\'équation d\'un local et on trouve $\\theta(t) = K\\,\\mathrm{e}^{-0{,}5t} + 20$. Au départ, le local est à 8 °C. Combien vaut $K$ ?',
      options: ['−12', '8', '12', '28'],
      answer: 0,
      correction: 'À $t = 0$, l\'exponentielle vaut 1 : $8 = K + 20$, donc $K = -12$. Une valeur négative est normale quand la température monte.'
    },
    {
      q: 'Un logement à 19 °C n\'est plus chauffé. Il fait 3 °C dehors et la constante de temps du logement est de 40 h. Quelle est sa température après 40 h ?',
      options: ['7,0 °C', '8,9 °C', '11,0 °C', '13,1 °C'],
      answer: 1,
      correction: 'Il reste 37 % de l\'écart de 16 °C :$$\\theta = 3 + 16 \\times 0{,}368 = 8{,}9\\ \\text{°C}$$La valeur 7,0 °C applique les 37 % à la température de 19 °C au lieu de l\'écart.'
    }
  ],

  exercices: [
    {
      titre: 'Température finale à partir de l\'équation',
      source: null,
      generate() {
        const cas = pick([
          { d: 'Un ballon tampon n\'est plus chauffé depuis l\'arrêt de la chaudière. Malik suit la température de l\'eau', a: [1, 2], t0: [55, 65], ta: [14, 20], s: 'l\'eau du ballon', lieu: 'du local technique' },
          { d: 'Le chauffage d\'un atelier est coupé pour les congés d\'hiver. Malik suit la température de l\'air', a: [2, 5], t0: [18, 20], ta: [4, 9], s: 'l\'air de l\'atelier', lieu: 'de l\'extérieur' },
          { d: 'Le groupe frigorifique d\'une chambre froide est arrêté pour réparation. Malik suit la température de l\'air', a: [3, 6], t0: [2, 4], ta: [21, 27], s: 'l\'air de la chambre froide', lieu: 'de la réserve voisine' }
        ]);
        const a = rand(cas.a[0], cas.a[1]), ta = rand(cas.ta[0], cas.ta[1]), t0 = rand(cas.t0[0], cas.t0[1]);
        const b = a * ta / 100;
        return {
          statement: `${cas.d}, en °C, avec un enregistreur. Au moment de l\'arrêt, elle vaut ${t0} °C. Le bureau d\'études lui donne le modèle suivant, où $t$ est en heures :$$\\theta\' + ${fr(a / 100, 2)}\\,\\theta = ${fr(b, 2)}$$Malik veut vérifier que ce modèle est réaliste.<br/><br/><strong>Vers quelle température, en °C, arrondie à l\'unité, tend ${cas.s} ?</strong>`,
          answer: ta, tolerance: 0.35, unit: '°C',
          pieges: [b, t0, 100 / a === ta ? b * a : 100 / a],
          hint: 'Quand la température ne varie plus, sa dérivée est nulle. Que devient alors l\'équation ?',
          solution: [
            'En régime permanent, la température est constante, donc $\\theta\' = 0$.',
            `L\'équation devient :$$\\begin{aligned} ${fr(a / 100, 2)}\\,\\theta_{\\text{f}} &= ${fr(b, 2)} \\\\[4pt] \\theta_{\\text{f}} &= \\dfrac{${fr(b, 2)}}{${fr(a / 100, 2)}} = ${ta}\\ \\text{°C} \\end{aligned}$$`,
            `Ce résultat est réaliste : ${cas.s} finit par prendre la température ${cas.lieu}.`
          ]
        };
      }
    },
    {
      titre: 'Constante de temps d\'un bâtiment ou d\'un ballon',
      source: null,
      generate() {
        const cas = pick([
          { d: 'une maison ancienne aux murs de pierre', c: [12, 20, 0], g: [15, 25, 10] },
          { d: 'un atelier à ossature métallique', c: [10, 18, 0], g: [40, 70, 10] },
          { d: 'un ballon d\'eau chaude de grande capacité', c: [0.5, 1.2, 2], g: [2, 5, 1] }
        ]);
        let c, g, tau;
        do {
          c = cas.c[2] ? randFloat(cas.c[0], cas.c[1], 2) : rand(cas.c[0], cas.c[1]);
          g = rand(cas.g[0], cas.g[1]) * cas.g[2];
          tau = Math.round(1000 * c / g);
        } while (Math.abs(g / c - tau) < 3);
        const ct = cas.c[2] ? fr(c, 2) : c, wh = Math.round(1000 * c);
        return {
          statement: `Pour programmer les coupures de chauffage, Sarah modélise ${cas.d}. Sa capacité thermique est de ${cas.c[2] ? nb(c, 2) : c} kWh/K et son coefficient de déperdition de ${g} W/K. Sans chauffage, le bilan de puissance s\'écrit $C\\,\\theta\' = -G\\,(\\theta - \\theta_{\\text{a}})$.<br/><br/>Sarah a besoin de la constante de temps, inverse du coefficient de $\\theta$ dans l\'équation $\\theta\' + a\\,\\theta = b$.<br/><br/><strong>Quelle est cette constante de temps, en heures, arrondie à l\'unité ?</strong>`,
          answer: tau, tolerance: Math.max(0.6, 0.005 * tau), unit: 'h',
          pieges: [c / g, g / c, 1000 * c / g / 3.6],
          hint: 'Divise le bilan par $C$ pour isoler $\\theta\'$, puis repère le coefficient $a$. Attention : $C$ est en kWh/K et $G$ en W/K.',
          solution: [
            `On divise le bilan par $C$ :$$\\theta\' + \\dfrac{G}{C}\\,\\theta = \\dfrac{G}{C}\\,\\theta_{\\text{a}}$$Le coefficient de $\\theta$ est $a = \\dfrac{G}{C}$.`,
            `Même unité d\'énergie pour les deux grandeurs :$$C = ${ct}\\ \\text{kWh/K} = ${wh}\\ \\text{Wh/K}$$`,
            `Constante de temps :$$\\begin{aligned} \\tau &= \\dfrac{1}{a} = \\dfrac{C}{G} \\\\[8pt] \\tau &= \\dfrac{${wh}}{${g}} = ${tau}\\ \\text{h} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Température après une coupure',
      source: null,
      generate() {
        const ar = (x, d) => parseFloat(x.toFixed(d));
        const cas = pick([
          { d: 'Le chauffage d\'une école primaire s\'arrête le vendredi soir', o: 'des classes', m: 'l\'air extérieur reste à', t0: [19, 21], tf: [1, 8], tau: [40, 80], t: [36, 62], q: 'au moment de la relance' },
          { d: 'Une panne électrique arrête la résistance d\'un ballon d\'eau chaude dans un hôtel', o: 'de l\'eau', m: 'le local technique reste à', t0: [58, 63], tf: [16, 22], tau: [80, 130], t: [10, 30], q: 'à l\'arrivée du dépanneur' },
          { d: 'Le groupe froid d\'une réserve de fruits tombe en panne pendant la nuit', o: 'de la réserve', m: 'l\'air autour reste à', t0: [3, 5], tf: [20, 27], tau: [15, 30], t: [5, 10], q: 'à l\'ouverture du magasin' }
        ]);
        let t0, tf, tau, t, e, ans, pieges;
        do {
          t0 = rand(cas.t0[0], cas.t0[1]); tf = rand(cas.tf[0], cas.tf[1]);
          tau = rand(cas.tau[0], cas.tau[1]); t = rand(cas.t[0], cas.t[1]);
          e = ar(Math.exp(-t / tau), 4);
          ans = ar(tf + (t0 - tf) * e, 1);
          pieges = [t0 * e, t0 + (tf - t0) * e, t0 + (tf - t0) * t / tau];
        } while (pieges.some(p => Math.abs(p - ans) < 0.4));
        const ec = t0 - tf;
        return {
          statement: `${cas.d}. À cet instant, la température ${cas.o} est de ${t0} °C et ${cas.m} ${tf} °C. La constante de temps est de ${tau} h, et la température suit la loi$$\\theta(t) = K\\,\\mathrm{e}^{-\\frac{t}{${tau}}} + ${tf}$$L\'exploitant veut prévoir la température ${cas.q}, ${t} h plus tard.<br/><br/><strong>Quelle est cette température, en °C, arrondie au dixième ?</strong>`,
          answer: ans, tolerance: 0.15, unit: '°C', pieges,
          hint: 'Calcule d\'abord $K$ avec la température au départ : à $t = 0$, l\'exponentielle vaut 1. Remplace ensuite $t$ par la durée écoulée.',
          solution: [
            `Condition initiale :$$\\begin{aligned} ${t0} &= K + ${tf} \\\\[4pt] K &= ${t0} - ${tf} = ${ec} \\end{aligned}$$`,
            `Température après ${t} h :$$\\begin{aligned} \\theta(${t}) &= ${ec} \\times \\mathrm{e}^{-\\frac{${t}}{${tau}}} + ${tf} \\\\[4pt] \\theta(${t}) &= ${ec} \\times ${fr(e, 4)} + ${tf} \\\\[4pt] \\theta(${t}) &= ${fr(ans, 1)}\\ \\text{°C} \\end{aligned}$$`,
            `Vérification : le résultat est bien compris entre ${Math.min(t0, tf)} °C et ${Math.max(t0, tf)} °C.`
          ]
        };
      }
    },
    {
      titre: 'Durée pour atteindre une température',
      source: null,
      generate() {
        const ar = (x, d) => parseFloat(x.toFixed(d));
        const cas = pick([
          { d: 'Un lundi matin, la chaudière d\'un immeuble de bureaux redémarre à puissance constante', o: 'Les bureaux sont à', f: 'Si rien ne l\'arrêtait, cette puissance les amènerait à', t0: [11, 14], tf: [28, 34], tau: [10, 20], c: [19, 20], b: 'Le gestionnaire doit savoir combien de temps avant l\'arrivée des salariés relancer la chaudière', v: 'les bureaux atteignent' },
          { d: 'Dans un gymnase, le ballon d\'eau chaude n\'est plus chauffé depuis la coupure du brûleur', o: 'L\'eau est à', f: 'Le local technique est à', t0: [58, 64], tf: [16, 21], tau: [70, 110], c: [48, 52], b: 'Le technicien veut savoir de combien de temps il dispose pour réparer', v: 'l\'eau descende à' },
          { d: 'Le compresseur d\'une chambre froide de fleuriste vient de s\'arrêter', o: 'L\'air intérieur est à', f: 'L\'air de la boutique est à', t0: [3, 4], tf: [20, 24], tau: [15, 30], c: [8, 10], b: 'Le frigoriste veut savoir de combien de temps il dispose pour intervenir', v: 'la chambre froide atteigne' }
        ]);
        let t0, tf, tau, c, r, t, pieges;
        do {
          t0 = rand(cas.t0[0], cas.t0[1]); tf = rand(cas.tf[0], cas.tf[1]);
          tau = rand(cas.tau[0], cas.tau[1]); c = rand(cas.c[0], cas.c[1]);
          r = (t0 - tf) / (c - tf);
          t = ar(tau * Math.log(r), 1);
          pieges = [tau * (c - t0) / (tf - t0), tau * Math.log10(r), tau * Math.abs(Math.log(c / t0))];
        } while (pieges.some(p => Math.abs(p - t) < 0.35));
        return {
          statement: `${cas.d}. ${cas.o} ${t0} °C. ${cas.f} ${tf} °C, et la constante de temps vaut ${tau} h. La température suit donc la loi$$\\theta(t) = ${tf} ${t0 < tf ? '-' : '+'} ${Math.abs(t0 - tf)}\\,\\mathrm{e}^{-\\frac{t}{${tau}}}$$${cas.b}.<br/><br/><strong>Quelle durée faut-il pour que ${cas.v} ${c} °C ? Donne-la en heures, arrondie au dixième.</strong>`,
          answer: t, tolerance: 0.15, unit: 'h', pieges,
          hint: 'Écris $\\theta(t)$ égal à la température visée, isole l\'exponentielle, puis applique le logarithme népérien aux deux membres.',
          solution: [
            `On isole l\'exponentielle :$$\\begin{aligned} ${tf} ${t0 < tf ? '-' : '+'} ${Math.abs(t0 - tf)}\\,\\mathrm{e}^{-\\frac{t}{${tau}}} &= ${c} \\\\[4pt] \\mathrm{e}^{-\\frac{t}{${tau}}} &= \\dfrac{${c} - ${tf}}{${t0} - ${tf}} = \\dfrac{${Math.abs(c - tf)}}{${Math.abs(t0 - tf)}} \\end{aligned}$$`,
            `On applique le logarithme népérien :$$\\begin{aligned} -\\dfrac{t}{${tau}} &= \\ln\\left(\\dfrac{${Math.abs(c - tf)}}{${Math.abs(t0 - tf)}}\\right) \\\\[8pt] t &= ${tau} \\times \\ln\\left(\\dfrac{${Math.abs(t0 - tf)}}{${Math.abs(c - tf)}}\\right) \\\\[8pt] t &= ${fr(t, 1)}\\ \\text{h} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Le retard d\'une sonde',
      type: 'libre',
      source: null,
      enonce: 'Pendant l\'essai d\'une batterie chaude, la température de l\'air soufflé augmente régulièrement : elle vaut $18 + 0{,}5\\,t$, en °C, avec $t$ en minutes. La sonde placée dans la gaine ne suit pas tout de suite. Sa température $\\theta$ vérifie$$4\\,\\theta\' + \\theta = 18 + 0{,}5\\,t$$Au début de l\'essai, la sonde indique 18 °C.<br/><br/><strong>1. Vérifie que la fonction $g(t) = 0{,}5\\,t + 16$ est une solution particulière.<br/>2. Résous l\'équation homogène, puis donne toutes les solutions de l\'équation.<br/>3. Calcule la solution qui correspond à l\'essai.<br/>4. Après une longue durée, quel écart reste-t-il entre l\'air et la sonde ?</strong>',
      correction: [
        '<strong>1.</strong> La dérivée de $g$ est $g\'(t) = 0{,}5$. On remplace dans le premier membre :$$\\begin{aligned} 4\\,g\'(t) + g(t) &= 4 \\times 0{,}5 + 0{,}5\\,t + 16 \\\\[4pt] 4\\,g\'(t) + g(t) &= 18 + 0{,}5\\,t \\end{aligned}$$On retrouve le second membre : $g$ est bien une solution particulière.',
        '<strong>2.</strong> On divise l\'équation homogène par 4 :$$\\theta\' + 0{,}25\\,\\theta = 0$$Ses solutions sont $K\\,\\mathrm{e}^{-0{,}25t}$. Les solutions de l\'équation complète sont donc :$$\\theta(t) = K\\,\\mathrm{e}^{-0{,}25t} + 0{,}5\\,t + 16$$',
        '<strong>3.</strong> Au départ, $\\theta(0) = 18$ :$$\\begin{aligned} 18 &= K + 16 \\\\[4pt] K &= 2 \\end{aligned}$$Donc $\\theta(t) = 2\\,\\mathrm{e}^{-0{,}25t} + 0{,}5\\,t + 16$.',
        '<strong>4.</strong> Après une longue durée, l\'exponentielle est presque nulle. La sonde indique $0{,}5\\,t + 16$ alors que l\'air est à $0{,}5\\,t + 18$.<br/><br/>La sonde indique donc 2 °C de moins que l\'air. Cet écart est le produit de la vitesse de montée par la constante de temps : $0{,}5 \\times 4 = 2$ °C.'
      ]
    }
  ],

  probleme: {
    context: 'Le chauffage d\'une école s\'arrête le vendredi à 18 h. Les classes sont à 20 °C et l\'air extérieur reste à 4 °C tout le week-end. La capacité thermique du bâtiment est $C = 15$ kWh/K et son coefficient de déperdition est $G = 0{,}3$ kW/K.<br/><br/>Le lundi à 6 h, la chaudière redémarre et fournit en continu 9 kW. L\'exploitant veut 19 °C dans les classes à 8 h. Le temps $t$ est en heures.',
    tasks: [
      'Sans chauffage, le bilan s\'écrit $15\\,\\theta\' = -0{,}3\\,(\\theta - 4)$. Mettre cette équation sous la forme $\\theta\' + a\\,\\theta = b$ et donner la constante de temps.',
      'Résoudre l\'équation avec la condition initiale $\\theta(0) = 20$.',
      'Calculer la température des classes le lundi à 6 h, au dixième.',
      'Pendant la relance, le bilan devient $15\\,\\theta\' = 9 - 0{,}3\\,(\\theta - 4)$. Exprimer la température en fonction du temps, en prenant $t = 0$ le lundi à 6 h.',
      'Calculer la durée nécessaire pour atteindre 19 °C et conseiller l\'exploitant.'
    ],
    solutions: [
      'On divise par 15 :$$\\begin{aligned} \\theta\' &= -0{,}02\\,(\\theta - 4) \\\\[4pt] \\theta\' + 0{,}02\\,\\theta &= 0{,}08 \\end{aligned}$$La constante de temps est l\'inverse de 0,02 :$$\\tau = \\dfrac{1}{0{,}02} = 50\\ \\text{h}$$',
      'Solution particulière constante :$$\\dfrac{0{,}08}{0{,}02} = 4\\ \\text{°C}$$Les solutions sont $K\\,\\mathrm{e}^{-0{,}02t} + 4$. La condition initiale donne $20 = K + 4$, donc $K = 16$ :$$\\theta(t) = 16\\,\\mathrm{e}^{-0{,}02t} + 4$$',
      'Du vendredi 18 h au lundi 6 h, il s\'écoule 60 h :$$\\begin{aligned} \\theta(60) &= 16\\,\\mathrm{e}^{-1{,}2} + 4 \\\\[4pt] \\theta(60) &= 16 \\times 0{,}3012 + 4 \\\\[4pt] \\theta(60) &= 8{,}8\\ \\text{°C} \\end{aligned}$$',
      'On divise par 15 et on regroupe :$$\\theta\' + 0{,}02\\,\\theta = 0{,}68$$Température finale :$$\\dfrac{0{,}68}{0{,}02} = 34\\ \\text{°C}$$Condition initiale : $8{,}8 = K + 34$, donc $K = -25{,}2$ :$$\\theta(t) = 34 - 25{,}2\\,\\mathrm{e}^{-0{,}02t}$$',
      'On cherche $t$ tel que $\\theta(t) = 19$ :$$\\begin{aligned} 34 - 25{,}2\\,\\mathrm{e}^{-0{,}02t} &= 19 \\\\[4pt] \\mathrm{e}^{-0{,}02t} &= \\dfrac{15}{25{,}2} \\\\[8pt] t &= 50 \\times \\ln\\left(\\dfrac{25{,}2}{15}\\right) \\\\[8pt] t &= 25{,}9\\ \\text{h} \\end{aligned}$$La relance de 6 h est beaucoup trop tardive : elle ne laisse que 2 h. L\'exploitant peut garder une température réduite pendant le week-end, relancer dès le dimanche, ou disposer d\'une puissance plus grande.'
    ],
    finalAnswer: 'Les classes sont à 8,8 °C le lundi à 6 h. Avec 9 kW, il faut environ 26 h pour revenir à 19 °C : une relance le matin même ne suffit pas. Un chauffage réduit pendant le week-end évite cette longue remontée.'
  }
});
