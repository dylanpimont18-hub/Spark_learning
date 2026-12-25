/* =========================================================
   Spark Learning – data/bts/bts-fonctions-reelles.js
   Mathématiques : fonctions d'une variable réelle
   ========================================================= */

window.MODULES.push({
  id: 'bts-fonctions-reelles',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Fonctions d\'une variable réelle',
  subtitle: 'Domaine, limites, asymptotes et variations',
  keywords: ['Fonction', 'Domaine de définition', 'Limite', 'Asymptote', 'Tableau de variations', 'Déperditions'],

  cours: {
    intro: 'Un client demande : « Si je double encore l\'épaisseur d\'isolant, est-ce que je divise encore mes pertes par deux ? »<br/><br/>Pour répondre, on étudie le coefficient de transmission du mur comme une fonction de l\'épaisseur : où elle existe, dans quel sens elle varie et vers quelle valeur elle se dirige.',
    principe: 'Étudier une fonction, c\'est répondre à quatre questions.<br/><br/><strong>Où existe-t-elle ?</strong> On retire les valeurs interdites : un dénominateur nul, une racine carrée d\'un nombre négatif, le logarithme d\'un nombre négatif ou nul. On garde ensuite les valeurs qui ont un sens technique.<br/><br/><strong>Que fait-elle aux extrémités ?</strong> Les limites décrivent ce comportement. Si la fonction se rapproche d\'une valeur fixe, sa courbe a une asymptote horizontale : c\'est une stabilisation. Si elle devient aussi grande que l\'on veut près d\'un point, elle a une asymptote verticale.<br/><br/><strong>Dans quel sens varie-t-elle ?</strong> Le signe de la dérivée le donne.<br/><br/><strong>Que veut dire le résultat ?</strong> On traduit chaque limite et chaque variation dans la situation réelle.',
    diagram: {
      title: 'Coefficient de transmission d\'un mur isolé',
      svg: `
        <svg viewBox="0 0 360 260" role="img" aria-labelledby="fr-t fr-d">
          <title id="fr-t">Coefficient U d'un mur en fonction de l'épaisseur d'isolant</title>
          <desc id="fr-d">La courbe part de 2,5 sans isolant, chute très vite, vaut 0,34 à 10 cm et 0,19 à 20 cm, puis se rapproche de l'axe horizontal sans l'atteindre.</desc>
          <path class="axe" d="M44 24V210H350"/>
          <path class="trait" d="M44.0 40.0L47.3 69.3L50.7 90.0L54.0 105.4L57.3 117.3L60.7 126.7L64.0 134.4L67.3 140.8L70.7 146.3L74.0 150.9L77.3 154.9L80.7 158.4L84.0 161.4L87.3 164.2L90.7 166.6L94.0 168.8L97.3 170.8L100.7 172.6L104.0 174.2L107.3 175.7L110.7 177.1L114.0 178.4L117.3 179.6L120.7 180.6L124.0 181.7L127.3 182.6L130.7 183.5L134.0 184.3L137.3 185.1L140.7 185.9L144.0 186.6L147.3 187.2L150.7 187.8L154.0 188.4L157.3 189.0L160.7 189.5L164.0 190.0L167.3 190.5L170.7 190.9L174.0 191.4L177.3 191.8L180.7 192.2L184.0 192.6L187.3 192.9L190.7 193.3L194.0 193.6L197.3 193.9L200.7 194.2L204.0 194.5L207.3 194.8L210.7 195.1L214.0 195.4L217.3 195.6L220.7 195.9L224.0 196.1L227.3 196.4L230.7 196.6L234.0 196.8L237.3 197.0L240.7 197.2L244.0 197.4L247.3 197.6L250.7 197.8L254.0 198.0L257.3 198.1L260.7 198.3L264.0 198.5L267.3 198.6L270.7 198.8L274.0 198.9L277.3 199.1L280.7 199.2L284.0 199.4L287.3 199.5L290.7 199.6L294.0 199.8L297.3 199.9L300.7 200.0L304.0 200.1L307.3 200.3L310.7 200.4L314.0 200.5L317.3 200.6L320.7 200.7L324.0 200.8L327.3 200.9L330.7 201.0L334.0 201.1L337.3 201.2L340.7 201.3L344.0 201.4"/>
          <path class="pointille" d="M144 186.6V210M244 197.4V210"/>
          <circle class="point" cx="44" cy="40" r="4.500"/>
          <circle class="point" cx="144" cy="186.6" r="4.500"/>
          <circle class="point" cx="244" cy="197.4" r="4.500"/>
          <text class="texte" x="56" y="44" font-size="13">Sans isolant : 2,5</text>
          <text class="texte" x="144" y="172" font-size="13" text-anchor="middle">0,34</text>
          <text class="texte" x="244" y="182" font-size="13" text-anchor="middle">0,19</text>
          <text class="accent" x="348" y="150" font-size="13" text-anchor="end">Asymptote : U = 0</text>
          <text class="texte-doux" x="50" y="16" font-size="13">U (W/(m²·K))</text>
          <text class="texte-doux" x="38" y="214" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="144" y="228" font-size="13" text-anchor="middle">10</text>
          <text class="texte-doux" x="244" y="228" font-size="13" text-anchor="middle">20</text>
          <text class="texte-doux" x="344" y="228" font-size="13" text-anchor="middle">30</text>
          <text class="texte-doux" x="350" y="250" font-size="13" text-anchor="end">Épaisseur x (cm)</text>
        </svg>`,
      caption: 'Les premiers centimètres d\'isolant font presque tout le travail. La courbe se rapproche ensuite de zéro sans l\'atteindre.'
    },
    definitions: [
      { term: 'Domaine de définition', def: 'Ensemble des valeurs de $x$ pour lesquelles $f(x)$ peut être calculé. En pratique, on le réduit aux valeurs possibles dans la situation : une épaisseur ou une durée est positive.' },
      { term: 'Limite', def: 'Valeur dont $f(x)$ s\'approche autant que l\'on veut quand $x$ se rapproche d\'un nombre, ou devient très grand. Elle peut aussi être infinie.' },
      { term: 'Asymptote horizontale', def: 'Droite d\'équation $y = L$, quand $f(x)$ tend vers le nombre $L$ pour $x$ très grand. Elle traduit une stabilisation.' },
      { term: 'Asymptote verticale', def: 'Droite d\'équation $x = a$, quand $f(x)$ tend vers $+\\infty$ ou $-\\infty$ pour $x$ proche de $a$.' },
      { term: 'Asymptote oblique', def: 'Droite d\'équation $y = ax + b$, quand l\'écart $f(x) - (ax + b)$ tend vers 0 pour $x$ très grand.' },
      { term: 'Trou dans une courbe', def: 'Point exclu du domaine, mais où la limite est un nombre. La courbe n\'a pas d\'asymptote verticale : il lui manque un seul point.' }
    ],
    formulas: [
      { tex: '\\lim_{x \\to +\\infty} \\dfrac{1}{x} = 0 \\qquad \\lim_{x \\to +\\infty} e^{-ax} = 0', legende: '$a$ : nombre strictement positif<br/>Ces deux limites suffisent dans la plupart des cas rencontrés en génie climatique' },
      { tex: '\\lim_{x \\to +\\infty} \\dfrac{ax + b}{cx + d} = \\dfrac{a}{c}', legende: '$c \\neq 0$<br/>Pour une fraction de polynômes, on garde les termes de plus haut degré' },
      { tex: '\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2} \\qquad \\left(\\dfrac{1}{v}\\right)\' = -\\dfrac{v\'}{v^2}', legende: '$u$, $v$ : fonctions de $x$, avec $v(x) \\neq 0$' },
      { tex: 'e^{y} = k \\iff y = \\ln k', legende: '$k$ : nombre strictement positif<br/>Le logarithme permet de trouver une durée placée en exposant' }
    ],
    method: {
      title: 'Étudier une fonction',
      steps: [
        'Déterminer le domaine : valeurs interdites, puis valeurs possibles dans la situation.',
        'Calculer les limites aux bornes du domaine et en déduire les asymptotes.',
        'Calculer la dérivée et étudier son signe.',
        'Dresser le tableau de variations avec les limites et les valeurs utiles.',
        'Traduire chaque résultat par une phrase sur l\'installation.'
      ]
    },
    example: {
      statement: 'Un mur a une résistance thermique de 0,4 m²·K/W. On lui ajoute $x$ centimètres d\'un isolant qui apporte 0,25 m²·K/W par centimètre. Son coefficient de transmission est :$$U(x) = \\dfrac{1}{0{,}4 + 0{,}25x}$$Étudier cette fonction pour $x \\geq 0$ et répondre au client.',
      steps: [
        'Domaine : le dénominateur vaut au moins 0,4. Il ne s\'annule jamais, donc $U$ est définie pour tout $x \\geq 0$.',
        'Limite : quand $x$ devient très grand, le dénominateur aussi, donc :$$\\lim_{x \\to +\\infty} U(x) = 0$$La droite $y = 0$ est asymptote horizontale.',
        'Dérivée :$$U\'(x) = -\\dfrac{0{,}25}{(0{,}4 + 0{,}25x)^2}$$Elle est toujours négative : $U$ diminue quand l\'épaisseur augmente.',
        'Quelques valeurs :$$\\begin{aligned} U(0) &= \\dfrac{1}{0{,}4} = 2{,}5 \\\\[8pt] U(10) &= \\dfrac{1}{2{,}9} = 0{,}345 \\\\[8pt] U(20) &= \\dfrac{1}{5{,}4} = 0{,}185 \\end{aligned}$$en W/(m²·K).'
      ],
      answer: 'Les pertes diminuent toujours, mais de moins en moins. Les 10 premiers centimètres font gagner 2,16 W/(m²·K), les 10 suivants seulement 0,16. Les pertes ne deviennent jamais nulles.'
    },
    piege: '<strong>Voir une asymptote verticale à chaque valeur interdite.</strong> La fonction $f(x) = \\dfrac{x^2 - 9}{x - 3}$ n\'est pas définie en 3. Pourtant, pour $x \\neq 3$, elle est égale à $x + 3$ et sa limite en 3 vaut 6.<br/><br/>Sa courbe est une droite avec un trou. Il n\'y a une asymptote verticale que si la limite est infinie : il faut donc toujours calculer cette limite.',
    recap: [
      'Trois interdits : dénominateur nul, racine d\'un nombre négatif, logarithme d\'un nombre négatif ou nul.',
      'Une limite finie pour $x$ très grand donne une asymptote horizontale : la grandeur se stabilise.',
      'Une limite infinie en un point donne une asymptote verticale. Une limite finie en un point exclu donne un simple trou.',
      'Le signe de la dérivée donne le sens de variation, et chaque résultat se traduit dans la situation réelle.'
    ]
  },

  quiz: [
    {
      q: 'Quel est le domaine de définition de $f(x) = \\ln(2x - 4)$ ?',
      options: ['Tous les nombres réels', '$]2\\,;\\,+\\infty[$', '$[2\\,;\\,+\\infty[$', '$]0\\,;\\,+\\infty[$'],
      answer: 1,
      correction: 'Le logarithme demande un nombre strictement positif : $2x - 4 > 0$, donc $x > 2$. La valeur 2 est exclue, car $\\ln 0$ n\'existe pas. Répondre $]0\\,;\\,+\\infty[$ revient à regarder $x$ au lieu de $2x - 4$.'
    },
    {
      q: 'Que vaut la limite de $\\dfrac{3x^2 + 1}{x^2 - 2}$ quand $x$ tend vers $+\\infty$ ?',
      options: ['$0$', '$+\\infty$', '$-0{,}5$', '$3$'],
      answer: 3,
      correction: 'Pour $x$ très grand, seuls les termes en $x^2$ comptent : le quotient se rapproche de $\\dfrac{3x^2}{x^2} = 3$. La valeur $-0{,}5$ est celle de la fonction en $x = 0$.'
    },
    {
      q: 'La température d\'un local en relance suit $\\theta(t) = 24 - 8e^{-0{,}5t}$, avec $t$ en heures. Que se passe-t-il si le chauffage reste en marche très longtemps ?',
      options: [
        'La température se rapproche de 16 °C',
        'La température augmente sans limite',
        'La température se rapproche de 24 °C',
        'La température finit par redescendre'
      ],
      answer: 2,
      correction: 'L\'exponentielle $e^{-0{,}5t}$ tend vers 0, donc $\\theta(t)$ tend vers 24 °C. La valeur 16 °C est la température de départ, obtenue pour $t = 0$.'
    },
    {
      q: 'La fonction $f(x) = \\dfrac{x^2 - 4}{x - 2}$ a-t-elle une asymptote verticale en $x = 2$ ?',
      options: [
        'Oui, car la fonction n\'est pas définie en 2',
        'Non, car sa limite en 2 est égale à 4',
        'Oui, car sa limite en 2 est infinie',
        'Non, car la fonction est nulle en 2'
      ],
      answer: 1,
      correction: 'Pour $x \\neq 2$, on a $f(x) = x + 2$ : la limite en 2 vaut 4. La courbe a un trou, pas une asymptote. Être exclue du domaine ne suffit pas, il faut une limite infinie.'
    },
    {
      q: 'L\'efficacité d\'un échangeur est donnée par $E(S) = \\dfrac{100S}{S + 5}$, en %, où $S$ est sa surface en m². Que devient l\'efficacité si l\'on augmente beaucoup la surface ?',
      options: [
        'Elle se rapproche de 100 % sans l\'atteindre',
        'Elle dépasse 100 % à partir d\'une surface de 5 m²',
        'Elle se rapproche de 20 % sans l\'atteindre',
        'Elle double chaque fois que la surface double'
      ],
      answer: 0,
      correction: 'La limite est $\\dfrac{100}{1} = 100$. Le dénominateur reste plus grand que $S$, donc l\'efficacité reste sous 100 %. Elle n\'est pas proportionnelle à la surface : à 5 m² elle vaut 50 %, à 10 m² seulement 67 %.'
    },
    {
      q: 'Sur $]0\\,;\\,+\\infty[$, la dérivée d\'une fonction $f$ est $f\'(x) = -\\dfrac{200}{x^3}$. Que peut-on dire de $f$ ?',
      options: ['Elle a un minimum en 0', 'Elle est négative', 'Elle est croissante', 'Elle est décroissante'],
      answer: 3,
      correction: 'Pour $x > 0$, la dérivée est négative : la fonction est décroissante. Le signe de la dérivée renseigne sur le sens de variation, pas sur le signe de la fonction.'
    },
    {
      q: 'Quelle droite est asymptote à la courbe de $f(x) = 7x + \\dfrac{6300}{x}$ quand $x$ tend vers $+\\infty$ ?',
      options: ['La droite $y = 0$', 'La droite $y = 7x$', 'La droite $y = 6300$', 'La droite $x = 7$'],
      answer: 1,
      correction: 'L\'écart entre $f(x)$ et $7x$ est $\\dfrac{6300}{x}$, qui tend vers 0. La courbe se rapproche donc de la droite $y = 7x$. La fonction tend vers $+\\infty$ : elle n\'a pas d\'asymptote horizontale.'
    },
    {
      q: 'Un technicien lit sur une courbe que la température d\'une chambre froide tend vers −18 °C. Quelle phrase est juste ?',
      options: [
        'La température baisse de 18 °C à chaque heure',
        'La température est exactement de −18 °C au départ',
        'L\'écart avec −18 °C devient aussi petit que l\'on veut',
        'La température passe sous −18 °C puis y revient'
      ],
      answer: 2,
      correction: 'Une limite décrit une valeur dont on s\'approche autant que l\'on veut. Elle ne donne ni la vitesse de variation, ni la valeur de départ.'
    }
  ],

  exercices: [
    {
      titre: 'Valeur stabilisée d\'une mesure',
      source: null,
      generate() {
        const c = pick([
          { t: 'la pression du réseau de chauffage d\'un lycée pendant son remplissage, en bar', u: 'bar', L: [1.4, 2.6], b: [0.5, 1.5] },
          { t: 'la température de soufflage d\'une CTA après son démarrage, en °C', u: '°C', L: [19, 28], b: [8, 14] },
          { t: 'la pression d\'un vase d\'expansion que l\'on regonfle, en bar', u: 'bar', L: [1.2, 2.2], b: [0.6, 1] }
        ]);
        let k, a, b, d, x;
        do {
          k = pick([2, 4, 5]); d = rand(3, 9);
          a = parseFloat((randFloat(c.L[0], c.L[1], 1) * k).toFixed(1));
          b = parseFloat((randFloat(c.b[0], c.b[1], 1) * d).toFixed(1));
          x = parseFloat((a / k).toFixed(1));
        } while (Math.abs((a + b) / (k + d) - x) < 0.3 || Math.abs(b / d - x) < 0.3);
        return {
          statement: `Un technicien enregistre ${c.t}. Le logiciel propose le modèle suivant, où $t$ est le temps en minutes :$$f(t) = \\dfrac{${fr(a, 1)}\\,t + ${fr(b, 1)}}{${k}t + ${d}}$$Il veut savoir vers quelle valeur la mesure va se stabiliser.<br/><br/><strong>Quelle est cette valeur, en ${c.u}, arrondie au dixième ?</strong>`,
          answer: x, tolerance: 0.06, unit: c.u,
          pieges: [a, b / d, (a + b) / (k + d)],
          hint: 'Cherche la limite quand le temps devient très grand. Divise le numérateur et le dénominateur par t, ou garde seulement les termes de plus haut degré.',
          solution: [
            `On divise le haut et le bas par $t$ :$$f(t) = \\dfrac{${fr(a, 1)} + \\dfrac{${fr(b, 1)}}{t}}{${k} + \\dfrac{${d}}{t}}$$`,
            `Quand $t$ tend vers $+\\infty$, les deux petites fractions tendent vers 0 :$$\\lim_{t \\to +\\infty} f(t) = \\dfrac{${fr(a, 1)}}{${k}} = ${fr(x, 1)}\\ \\text{${c.u}}$$`,
            `Au départ, la mesure valait ${nb(b / d, 1)} ${c.u}. Elle se stabilise vers ${nb(x, 1)} ${c.u}.`
          ]
        };
      }
    },
    {
      titre: 'Surface d\'un échangeur',
      source: null,
      generate() {
        const c = pick([
          { t: 'la VMC double flux d\'un pavillon', b: [2, 5], d: 1 },
          { t: 'la CTA d\'une piscine', b: [40, 90], d: 0 }
        ]);
        const b = c.d ? randFloat(c.b[0], c.b[1], 1) : rand(c.b[0], c.b[1]);
        const E = pick([70, 75, 80, 85]);
        const s = parseFloat((E * b / (100 - E)).toFixed(1));
        return {
          statement: `Un fabricant conçoit l'échangeur de ${c.t}. Son efficacité, en %, dépend de la surface d'échange $S$, en m² :$$E(S) = \\dfrac{100S}{S + ${fr(b)}}$$Le client demande une efficacité de ${E} %.<br/><br/><strong>Quelle surface d'échange faut-il prévoir, en m², arrondie au dixième ?</strong>`,
          answer: s, tolerance: Math.max(0.06, 0.006 * s), unit: 'm²',
          pieges: [E * b / 100, (100 - E) * b / E, E * b / (100 + E)],
          hint: 'Remplace l\'efficacité par sa valeur, puis multiplie les deux côtés par le dénominateur. Regroupe ensuite les termes qui contiennent la surface.',
          solution: [
            `On écrit l'équation :$$\\dfrac{100S}{S + ${fr(b)}} = ${E}$$`,
            `On multiplie par le dénominateur, puis on regroupe :$$\\begin{aligned} 100S &= ${E}S + ${E} \\times ${fr(b)} \\\\[8pt] ${100 - E}S &= ${fr(E * b, 1)} \\end{aligned}$$`,
            `Résultat :$$S = \\dfrac{${fr(E * b, 1)}}{${100 - E}} = ${fr(s, 1)}\\ \\text{m}^{2}$$`,
            'La limite de cette fonction est 100 % : chaque point d\'efficacité demande de plus en plus de surface.'
          ]
        };
      }
    },
    {
      titre: 'Durée d\'une remontée en température',
      source: null,
      generate() {
        const c = pick([
          { t: 'le ballon d\'eau chaude d\'un camping', A: [66, 72], B: [48, 55], v: [55, 60], c: [0.3, 0.6], fin: 'l\'eau atteint' },
          { t: 'une salle de classe après le week-end', A: [23, 26], B: [9, 12], v: [19, 20], c: [0.3, 0.7], fin: 'l\'air atteint' }
        ]);
        let A, B, v, k, t, pieges;
        do {
          A = rand(c.A[0], c.A[1]); B = rand(c.B[0], c.B[1]); v = rand(c.v[0], c.v[1]); k = randFloat(c.c[0], c.c[1], 2);
          t = parseFloat((Math.log(B / (A - v)) / k).toFixed(1));
          pieges = [(A - v) / B / k, Math.log(B / (A - v)), Math.log(A / v) / k];
        } while (t < 1 || pieges.some(p => Math.abs(p - t) < 0.2));
        return {
          statement: `À 5 h, le chauffage redémarre pour ${c.t}. La température, en °C, suit :$$\\theta(t) = ${A} - ${B}e^{-${fr(k, 2)}t}$$où $t$ est le temps en heures depuis 5 h. L'exploitant veut savoir à quel moment ${c.fin} ${v} °C.<br/><br/><strong>Combien de temps faut-il, en heures, arrondi au dixième ?</strong>`,
          answer: t, tolerance: Math.max(0.06, 0.02 * t), unit: 'h',
          pieges,
          hint: 'Isole d\'abord l\'exponentielle. Le logarithme permet ensuite de faire descendre l\'exposant.',
          solution: [
            `On isole l'exponentielle :$$\\begin{aligned} ${A} - ${B}e^{-${fr(k, 2)}t} &= ${v} \\\\[8pt] e^{-${fr(k, 2)}t} &= \\dfrac{${A} - ${v}}{${B}} \\end{aligned}$$`,
            `On applique le logarithme :$$-${fr(k, 2)}t = \\ln\\left(\\dfrac{${A - v}}{${B}}\\right)$$`,
            `Résultat :$$\\begin{aligned} t &= -\\dfrac{1}{${fr(k, 2)}} \\times \\ln\\left(\\dfrac{${A - v}}{${B}}\\right) \\\\[8pt] t &= ${fr(t, 1)}\\ \\text{h} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Niveau sonore d\'une pompe à chaleur',
      type: 'libre', source: null,
      enonce: 'Une grosse pompe à chaleur est posée au sol, sur le parking d\'un hôtel. Loin des murs, son niveau de pression sonore, en dB(A), est donné par $L(r) = 77 - 20\\log(r)$, où $r$ est la distance en mètres. Ce modèle est utilisé pour $r \\geq 1$.<br/><br/>Le cahier des charges impose 45 dB(A) au plus devant les fenêtres des chambres.<br/><br/><strong>1. Quel est le domaine de définition de la fonction ? Pourquoi la limite-t-on à $r \\geq 1$ ?<br/>2. Donne le sens de variation et la limite pour $r$ très grand.<br/>3. De combien le niveau baisse-t-il quand la distance double ?<br/>4. À quelle distance minimale des fenêtres faut-il placer la machine ?</strong>',
      correction: [
        '<strong>1.</strong> Le logarithme demande $r > 0$. Près de 0, la formule donne un niveau infini, ce qui n\'a pas de sens : tout près de la machine, le modèle n\'est plus valable.',
        '<strong>2.</strong> La fonction $\\log$ est croissante. Avec le facteur $-20$, $L$ est décroissante : le bruit baisse quand on s\'éloigne.<br/><br/>Mathématiquement, $L(r)$ tend vers $-\\infty$. En réalité, le bruit de fond du lieu finit par couvrir la machine.',
        '<strong>3.</strong> On compare les deux niveaux :$$\\begin{aligned} L(2r) &= 77 - 20\\log(2r) \\\\[8pt] L(2r) &= 77 - 20\\log(r) - 20\\log(2) \\\\[8pt] L(2r) &= L(r) - 6{,}0 \\end{aligned}$$Le niveau baisse de 6 dB à chaque doublement de la distance.',
        '<strong>4.</strong> On résout $L(r) \\leq 45$ :$$\\begin{aligned} 20\\log(r) &\\geq 32 \\\\[8pt] \\log(r) &\\geq 1{,}6 \\\\[8pt] r &\\geq 10^{1{,}6} = 39{,}8\\ \\text{m} \\end{aligned}$$Il faut placer la machine à 40 m au moins, ou réduire le bruit à la source.'
      ]
    },
    {
      titre: 'Quand l\'isolant devient trop épais',
      type: 'libre', source: null,
      enonce: 'Pour un mètre carré de toiture, l\'énergie totale liée à l\'isolation est $f(x) = 7x + \\dfrac{6300}{x}$, en kWh, où $x > 0$ est l\'épaisseur en cm. Le premier terme vient de la fabrication de l\'isolant, le second des pertes de chaleur.<br/><br/>Un stagiaire doit expliquer l\'allure de la courbe à un client.<br/><br/><strong>1. Calcule la limite de $f$ quand $x$ tend vers 0, puis quand $x$ tend vers $+\\infty$.<br/>2. Montre que la droite $y = 7x$ est asymptote à la courbe.<br/>3. Traduis ces trois résultats par des phrases sur l\'isolation.</strong>',
      correction: [
        '<strong>1.</strong> Quand $x$ tend vers 0 par valeurs positives, $\\dfrac{6300}{x}$ tend vers $+\\infty$, donc $f(x)$ aussi.<br/><br/>Quand $x$ tend vers $+\\infty$, c\'est $7x$ qui tend vers $+\\infty$, donc $f(x)$ aussi.',
        '<strong>2.</strong> On calcule l\'écart avec la droite :$$f(x) - 7x = \\dfrac{6300}{x}$$Cet écart tend vers 0 quand $x$ tend vers $+\\infty$. La droite $y = 7x$ est donc asymptote oblique.',
        '<strong>3.</strong> Presque sans isolant, les pertes deviennent énormes : la droite $x = 0$ est asymptote verticale.<br/><br/>Avec beaucoup d\'isolant, les pertes ne comptent presque plus : le total suit l\'énergie de fabrication.<br/><br/>Comme le total est très grand des deux côtés, il passe par un minimum entre les deux.'
      ]
    }
  ],

  probleme: {
    context: 'Une chaudière gaz fournit une puissance utile $x$, en kW, comprise entre 0 et 24. Elle perd en permanence 0,6 kW, et son brûleur transmet 92 % de l\'énergie du gaz. La puissance de gaz consommée est donc $\\dfrac{x + 0{,}6}{0{,}92}$.<br/><br/>L\'exploitant se demande pourquoi le rendement est mauvais en mi-saison, quand la chaudière travaille peu.',
    tasks: [
      'Montrer que le rendement est $R(x) = \\dfrac{0{,}92x}{x + 0{,}6}$, et préciser son domaine de définition dans cette situation.',
      'Calculer la limite de $R$ quand $x$ tend vers $+\\infty$. Que représente cette valeur ?',
      'Calculer $R\'(x)$ et en déduire le sens de variation du rendement.',
      'Calculer $R(1)$, $R(3)$ et $R(24)$, puis expliquer le problème de la mi-saison.',
      'À partir de quelle puissance utile le rendement atteint-il 85 % ?'
    ],
    solutions: [
      'Le rendement est la puissance utile divisée par la puissance de gaz :$$\\begin{aligned} R(x) &= x \\times \\dfrac{0{,}92}{x + 0{,}6} \\\\[8pt] R(x) &= \\dfrac{0{,}92x}{x + 0{,}6} \\end{aligned}$$Le dénominateur ne s\'annule pas pour une puissance positive. On étudie $R$ pour $x$ compris entre 0 exclu et 24.',
      'On garde les termes de plus haut degré :$$\\lim_{x \\to +\\infty} R(x) = 0{,}92$$C\'est le rendement du brûleur seul. Les pertes permanentes deviennent négligeables quand la puissance est très grande. La chaudière ne peut pas dépasser cette valeur.',
      'Avec la dérivée d\'un quotient :$$\\begin{aligned} R\'(x) &= \\dfrac{0{,}92(x + 0{,}6) - 0{,}92x}{(x + 0{,}6)^2} \\\\[8pt] R\'(x) &= \\dfrac{0{,}552}{(x + 0{,}6)^2} \\end{aligned}$$La dérivée est positive : le rendement augmente avec la puissance utile.',
      'Valeurs :$$\\begin{aligned} R(1) &= \\dfrac{0{,}92}{1{,}6} = 0{,}575 \\\\[8pt] R(3) &= \\dfrac{2{,}76}{3{,}6} = 0{,}767 \\\\[8pt] R(24) &= \\dfrac{22{,}08}{24{,}6} = 0{,}898 \\end{aligned}$$En mi-saison, le besoin est faible. Les 0,6 kW perdus en permanence pèsent alors lourd face à la puissance utile.',
      'On résout $R(x) \\geq 0{,}85$ :$$\\begin{aligned} 0{,}92x &\\geq 0{,}85(x + 0{,}6) \\\\[8pt] 0{,}07x &\\geq 0{,}51 \\\\[8pt] x &\\geq 7{,}3\\ \\text{kW} \\end{aligned}$$'
    ],
    finalAnswer: 'Le rendement augmente avec la puissance et se rapproche de 92 %. Il tombe à 57,5 % pour un besoin de 1 kW. Pour rester au-dessus de 85 %, la chaudière doit fournir au moins 7,3 kW.'
  }
});
