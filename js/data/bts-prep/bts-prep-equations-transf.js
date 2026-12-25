/* =========================================================
   Spark Learning – data/bts-prep/bts-prep-equations-transf.js
   Remise à niveau : équations avec carré, racine, exponentielle et logarithme
   ========================================================= */

window.MODULES.push({
  id: 'bts-prep-equations-transf',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Équations avec carré, racine, exponentielle et logarithme',
  subtitle: 'Retrouver l\'inconnue avec l\'opération inverse',
  keywords: ['Équation', 'Racine carrée', 'Carré', 'Exponentielle', 'Logarithme népérien', 'Logarithme décimal', 'Opération inverse'],

  cours: {
    intro: 'Un technicien mesure la pression dynamique de l\'air dans une gaine : 20 Pa. Il connaît la formule $p_d = \\dfrac{1}{2} \\times \\rho \\times v^2$, mais c\'est la vitesse qu\'il cherche, et elle est au carré.<br/><br/>Plus tard, il se demande au bout de combien d\'heures un ballon d\'eau chaude sera trop froid. Cette fois, le temps est dans une exponentielle.<br/><br/>Dans les deux cas, il faut savoir défaire l\'opération qui entoure l\'inconnue.',
    principe: 'Chaque opération a une <strong>opération inverse</strong>, qui ramène au point de départ :<br/>• le carré et la racine carrée ;<br/>• l\'exponentielle $e^x$ et le logarithme népérien $\\ln$ ;<br/>• la puissance de 10 et le logarithme décimal $\\log$.<br/><br/>On commence toujours par <strong>isoler le bloc</strong> qui contient l\'inconnue : $v^2$, $e^{-\\frac{t}{\\tau}}$ ou $\\log(x)$. On applique ensuite l\'opération inverse aux deux membres.<br/><br/>Sur la figure, les courbes de $e^x$ et de $\\ln x$ sont symétriques par rapport à la droite $y = x$. Si l\'une passe par le point $(1\\,;\\,2{,}72)$, l\'autre passe par $(2{,}72\\,;\\,1)$ : ce que l\'une fait, l\'autre le défait.',
    diagram: {
      title: 'L\'exponentielle et le logarithme népérien',
      svg: `
        <svg viewBox="0 0 360 264" role="img" aria-labelledby="pet-t pet-d">
          <title id="pet-t">Courbes de l'exponentielle et du logarithme népérien</title>
          <desc id="pet-d">Les courbes de exponentielle x et de logarithme népérien x sont symétriques par rapport à la droite y égale x. Le point A, de coordonnées 1 et 2,72, est sur la première. Le point B, de coordonnées 2,72 et 1, est sur la seconde.</desc>
          <path class="axe" d="M52 170H318M311 165L319 170L311 175M140 254V8M135 16L140 7L145 16"/>
          <path class="axe" d="M100 167V173M180 167V173M220 167V173M260 167V173M300 167V173M137 210H143M137 130H143M137 90H143M137 50H143"/>
          <path class="pointille" d="M60 250L300 10"/>
          <path class="trait" d="M60 164.6L64.5 163.9L69 163.2L73.5 162.4L78 161.5L82.5 160.5L87 159.4L91.5 158.1L96.1 156.7L100.6 155.1L105.1 153.3L109.6 151.3L114.1 149.1L118.6 146.6L123.1 143.8L127.6 140.7L132.1 137.2L136.6 133.2L141.1 128.9L145.6 124L150.1 118.5L154.6 112.3L159.1 105.4L163.7 97.7L168.2 89.1L172.7 79.5L177.2 68.7L181.7 56.6L186.2 43.1L190.7 27.9L195.2 11"/>
          <path class="froid" d="M145.6 248.8L146.2 244.3L147 239.9L147.8 235.4L148.7 230.9L149.8 226.4L150.9 222L152.2 217.5L153.7 213L155.3 208.5L157.1 204.1L159.1 199.6L161.4 195.1L163.9 190.6L166.7 186.2L169.9 181.7L173.4 177.2L177.4 172.7L181.8 168.3L186.7 163.8L192.3 159.3L198.4 154.8L205.4 150.4L213.1 145.9L221.8 141.4L231.4 136.9L242.2 132.5L254.4 128L267.9 123.5L283 119L300 114.6"/>
          <circle class="point" cx="180" cy="61.300" r="4.500"/>
          <circle class="point" cx="248.700" cy="130" r="4.500"/>
          <text class="texte" x="166" y="60" font-size="13" text-anchor="end">A</text>
          <text class="texte" x="249" y="120" font-size="13" text-anchor="middle">B</text>
          <text class="texte" x="200" y="24" font-size="13">y = eˣ</text>
          <text class="texte" x="282" y="140" font-size="13">y = ln x</text>
          <text class="texte-doux" x="306" y="18" font-size="13">y = x</text>
          <text class="texte-doux" x="180" y="189" font-size="13" text-anchor="middle">1</text>
          <text class="texte-doux" x="220" y="189" font-size="13" text-anchor="middle">2</text>
          <text class="texte-doux" x="260" y="189" font-size="13" text-anchor="middle">3</text>
          <text class="texte-doux" x="300" y="189" font-size="13" text-anchor="middle">4</text>
          <text class="texte-doux" x="100" y="189" font-size="13" text-anchor="middle">−1</text>
          <text class="texte-doux" x="131" y="94" font-size="13" text-anchor="end">2</text>
          <text class="texte-doux" x="326" y="175" font-size="13">x</text>
          <text class="texte-doux" x="122" y="16" font-size="13">y</text>
        </svg>`,
      caption: 'Le point A (1 ; 2,72) de l\'exponentielle et le point B (2,72 ; 1) du logarithme sont symétriques.'
    },
    definitions: [
      { term: 'Racine carrée $\\sqrt{a}$', def: 'Nombre positif dont le carré vaut $a$. Elle n\'existe que si $a$ est positif ou nul. Exemple : $\\sqrt{25} = 5$.' },
      { term: 'Exponentielle $e^x$', def: 'Fonction de base $e \\approx 2{,}718$. Son résultat est toujours strictement positif. L\'écriture $e^{-\\frac{t}{\\tau}}$ décrit un refroidissement ou une décharge : la valeur diminue vite au début, puis de plus en plus lentement.' },
      { term: 'Logarithme népérien $\\ln(x)$', def: 'Fonction réciproque de l\'exponentielle : $\\ln(e^x) = x$. Elle n\'existe que pour $x$ strictement positif. Elle est négative quand $x$ est entre 0 et 1.' },
      { term: 'Logarithme décimal $\\log(x)$', def: 'Fonction réciproque des puissances de 10 : $\\log(10^x) = x$. Elle sert pour les décibels et pour le pH.' },
      { term: 'Constante de temps $\\tau$', def: 'Durée qui caractérise la vitesse d\'un phénomène exponentiel, dans la même unité que $t$. Après une durée $\\tau$, il reste 37 % environ de l\'écart de départ.' }
    ],
    formulas: [
      { tex: 'x^2 = a \\ \\Rightarrow\\ x = \\sqrt{a}\\ \\text{ ou }\\ x = -\\sqrt{a}', legende: 'Pour $a$ positif. Une vitesse, une longueur ou un débit est positif : on garde alors $\\sqrt{a}$.' },
      { tex: '\\sqrt{x} = a \\ \\Rightarrow\\ x = a^2', legende: 'Pour $a$ positif ou nul. Si $a$ est négatif, il n\'y a pas de solution.' },
      { tex: 'x^n = a \\ \\Rightarrow\\ x = a^{\\frac{1}{n}}', legende: 'Pour $a$ et $x$ positifs. Exemple : $x^3 = 125$ donne $x = 125^{\\frac{1}{3}} = 5$.' },
      { tex: 'e^x = a \\ \\Rightarrow\\ x = \\ln(a)', legende: 'Pour $a$ strictement positif.' },
      { tex: '\\ln(x) = a \\ \\Rightarrow\\ x = e^a', legende: 'Le résultat est toujours positif, même si $a$ est négatif.' },
      { tex: '\\log(x) = a \\ \\Rightarrow\\ x = 10^a', legende: 'Utile pour les décibels. En puissance, un niveau s\'écrit $L = 10 \\times \\log\\left(\\dfrac{P}{P_0}\\right)$.' }
    ],
    method: {
      title: 'Résoudre une équation avec l\'opération inverse',
      steps: [
        'Repérer l\'opération qui entoure l\'inconnue : carré, racine, exponentielle ou logarithme.',
        'Isoler ce bloc, avec des additions, des soustractions, des multiplications ou des divisions.',
        'Appliquer l\'opération inverse aux deux membres.',
        'Finir d\'isoler l\'inconnue.',
        'Vérifier : écarter une valeur impossible, puis remettre le résultat dans l\'équation de départ.'
      ]
    },
    example: {
      statement: 'Une chaudière est arrêtée. L\'eau de son ballon est à 60 °C, dans un local à 20 °C. Sa température suit la loi :$$\\theta(t) = 20 + 40 \\times e^{-\\frac{t}{50}}$$avec $t$ en heures et $\\theta$ en °C. Au bout de combien de temps l\'eau sera-t-elle à 45 °C ?',
      steps: [
        'On écrit l\'équation :$$20 + 40 \\times e^{-\\frac{t}{50}} = 45$$',
        'On isole l\'exponentielle : on soustrait 20, puis on divise par 40.$$\\begin{aligned} 40 \\times e^{-\\frac{t}{50}} &= 25 \\\\[4pt] e^{-\\frac{t}{50}} &= \\dfrac{25}{40} = 0{,}625 \\end{aligned}$$',
        'On applique le logarithme népérien aux deux membres :$$-\\dfrac{t}{50} = \\ln(0{,}625) \\approx -0{,}470$$',
        'On multiplie par $-50$ :$$t \\approx 50 \\times 0{,}470 = 23{,}5\\ \\text{h}$$'
      ],
      answer: 'L\'eau sera à 45 °C au bout de 23,5 h environ. Vérification : $20 + 40 \\times e^{-0{,}47} \\approx 45$ °C.'
    },
    piege: '<strong>Appliquer l\'opération inverse trop tôt.</strong> Dans $20 + 40 \\times e^{-\\frac{t}{50}} = 45$, on ne peut pas prendre le logarithme de chaque terme : $\\ln(a + b)$ n\'est pas égal à $\\ln(a) + \\ln(b)$. Il faut d\'abord isoler l\'exponentielle.<br/><br/><strong>Oublier le nombre devant le carré.</strong> Avec $\\dfrac{1}{2} \\times \\rho \\times v^2 = 20$, on multiplie par 2 et on divise par $\\rho$ avant de prendre la racine.<br/><br/><strong>Confondre les touches ln et log.</strong> $\\ln$ défait $e^x$, $\\log$ défait $10^x$.',
    recap: [
      'On isole d\'abord le bloc qui contient l\'inconnue, puis on applique l\'opération inverse.',
      'Le carré se défait avec la racine, $e^x$ avec $\\ln$, $10^x$ avec $\\log$.',
      'Une équation $x^2 = a$ a deux solutions si $a$ est positif : on garde celle qui a un sens physique.',
      'On vérifie en remettant le résultat dans l\'équation de départ.'
    ]
  },

  quiz: [
    {
      q: 'La section carrée d\'une gaine a une aire de 144 dm². Quelle est la longueur de son côté ?',
      options: ['12 dm', '36 dm', '72 dm', '20 736 dm'],
      answer: 0,
      correction: 'On cherche $c$ tel que $c^2 = 144$, donc $c = \\sqrt{144} = 12$ dm. Diviser par 2 donne 72, et diviser par 4 donne 36 : ce ne sont pas des racines carrées.'
    },
    {
      q: 'La pression dynamique de l\'air est $p_d = \\dfrac{1}{2} \\times \\rho \\times v^2$. Quelle expression donne la vitesse ?',
      options: [
        '$v = \\sqrt{\\dfrac{p_d}{2 \\times \\rho}}$',
        '$v = \\dfrac{4 \\times p_d^2}{\\rho^2}$',
        '$v = \\sqrt{\\dfrac{2 \\times p_d}{\\rho}}$',
        '$v = \\sqrt{\\dfrac{p_d}{\\rho}}$'
      ],
      answer: 2,
      correction: 'On multiplie par 2, on divise par $\\rho$, puis on prend la racine de tout l\'ensemble. Écrire $v = \\sqrt{\\dfrac{p_d}{\\rho}}$ revient à oublier le facteur $\\dfrac{1}{2}$.'
    },
    {
      q: 'On résout $e^{2x} = 7$. Quelle est la solution ?',
      options: ['$x = \\dfrac{7}{2}$', '$x = \\dfrac{\\ln(7)}{2}$', '$x = \\ln\\left(\\dfrac{7}{2}\\right)$', '$x = 2 \\times \\ln(7)$'],
      answer: 1,
      correction: 'On prend le logarithme népérien : $2x = \\ln(7)$. On divise ensuite par 2, ce qui donne 0,97 environ. Le 2 est dans l\'exposant : on ne peut pas diviser 7 par 2 avant de prendre le logarithme.'
    },
    {
      q: 'On sait que $\\ln(x) = -1$. Que vaut $x$ ?',
      options: ['Une valeur négative, −2,72 environ', 'Il n\'y a pas de solution', '0,1 exactement', '0,37 environ'],
      answer: 3,
      correction: '$x = e^{-1} \\approx 0{,}37$. Un logarithme peut être négatif, mais $x$ reste positif. La valeur 0,1 est la solution de $\\log(x) = -1$.'
    },
    {
      q: 'Pour résoudre $20 + 40 \\times e^{-\\frac{t}{50}} = 30$, quelle est la première étape ?',
      options: [
        'Prendre le logarithme népérien de chaque terme',
        'Diviser les deux membres par 50',
        'Soustraire 20 aux deux membres',
        'Additionner 20 et 40 pour simplifier'
      ],
      answer: 2,
      correction: 'On isole d\'abord le bloc $e^{-\\frac{t}{50}}$. On soustrait donc 20, puis on divise par 40. Additionner 20 et 40 n\'est pas possible : 40 multiplie l\'exponentielle.'
    },
    {
      q: 'Un silencieux réduit le bruit d\'un ventilateur de 20 dB en puissance. Par combien la puissance sonore est-elle divisée ?',
      options: ['Par 100', 'Par 20', 'Par 10', 'Par 2'],
      answer: 0,
      correction: 'On écrit $20 = 10 \\times \\log(r)$, donc $\\log(r) = 2$ et $r = 10^2 = 100$. Les décibels ne sont pas des pourcentages : 10 dB divisent la puissance par 10, et 3 dB par 2 environ.'
    },
    {
      q: 'On résout $\\sqrt{2x + 1} = 5$. Quelle est la solution ?',
      options: ['$x = 2$', '$x = 12$', '$x = 13$', '$x = 24$'],
      answer: 1,
      correction: 'On élève au carré : $2x + 1 = 25$, donc $2x = 24$ et $x = 12$. Oublier le carré donne 2, et oublier la dernière division donne 24.'
    },
    {
      q: 'Un chariot de maintenance de 200 kg a une énergie cinétique de 2 500 J, avec $E_c = \\dfrac{1}{2} \\times m \\times v^2$. Quelle est sa vitesse ?',
      options: ['25 m/s', '12,5 m/s', '3,5 m/s', '5 m/s'],
      answer: 3,
      correction: '$$v = \\sqrt{\\dfrac{2 \\times 2500}{200}} = \\sqrt{25} = 5\\ \\text{m/s}$$La valeur 25 est le carré de la vitesse, et 3,5 oublie le facteur 2.'
    },
    {
      q: 'Les condensats d\'une chaudière ont un pH de 4, avec $pH = -\\log[H^+]$. Quelle est la concentration $[H^+]$ ?',
      options: ['$10^{4}$ mol/L', '$10^{-4}$ mol/L', '$4 \\times 10^{-1}$ mol/L', '$e^{-4}$ mol/L'],
      answer: 1,
      correction: 'On a $\\log[H^+] = -4$, donc $[H^+] = 10^{-4}$ mol/L. L\'exponentielle ne convient pas : le pH utilise le logarithme décimal.'
    },
    {
      q: 'L\'impédance d\'une bobine est $Z = \\sqrt{R^2 + X^2}$. On connaît $Z = 130\\ \\Omega$ et $X = 50\\ \\Omega$. Que vaut la résistance $R$ ?',
      options: ['$80\\ \\Omega$', '$139\\ \\Omega$', '$120\\ \\Omega$', '$9\\ \\Omega$'],
      answer: 2,
      correction: 'On élève au carré, puis on isole $R^2$ :$$\\begin{aligned} R &= \\sqrt{Z^2 - X^2} \\\\[4pt] R &= \\sqrt{16\\,900 - 2500} = 120\\ \\Omega \\end{aligned}$$Soustraire directement $130 - 50$ donne 80, ce qui ne respecte pas les carrés.'
    },
    {
      q: 'Dans une salle, l\'écart de température avec l\'extérieur suit une exponentielle de constante de temps 40 h. Quelle part de l\'écart reste-t-il après 40 h ?',
      options: ['37 % environ', '50 % exactement', '63 % environ', '0 %, l\'écart est annulé'],
      answer: 0,
      correction: 'Après une durée égale à $\\tau$, il reste $e^{-1} \\approx 0{,}37$, soit 37 % de l\'écart. La valeur 63 % est la part perdue. En théorie, l\'écart ne s\'annule jamais tout à fait.'
    },
    {
      q: 'L\'équation $x^2 = 9$ donne le débit d\'un réseau, en m³/h. Que doit-on garder ?',
      options: [
        'Seulement −3, car on prend l\'opposé de la racine',
        'Les deux valeurs 3 et −3, car elles vérifient l\'équation',
        'Seulement 4,5, car le carré se défait en divisant par 2',
        'Seulement 3, car un débit est ici un nombre positif'
      ],
      answer: 3,
      correction: 'L\'équation a bien deux solutions, 3 et −3. Mais l\'inconnue est un débit : seule la valeur positive a un sens ici. Diviser par 2 ne défait pas un carré.'
    },
    {
      q: 'Un ballon cubique a un volume de 0,125 m³. Quelle est la longueur de son arête ?',
      options: ['0,042 m', '0,35 m', '0,5 m', '0,25 m'],
      answer: 2,
      correction: 'On cherche $a$ tel que $a^3 = 0{,}125$, donc $a = 0{,}125^{\\frac{1}{3}} = 0{,}5$ m. Vérification : $0{,}5 \\times 0{,}5 \\times 0{,}5 = 0{,}125$. La racine carrée donnerait 0,35, et une division par 3 donnerait 0,042.'
    }
  ],

  exercices: [
    {
      titre: 'Vitesse de l\'air dans une gaine',
      source: null,
      generate() {
        const c = pick([
          { t: 'la gaine principale d\'une centrale de traitement d\'air', p: [15, 40] },
          { t: 'la gaine d\'extraction d\'une cuisine de restaurant', p: [30, 60] },
          { t: 'un conduit terminal de bureau', p: [3, 10] }
        ]);
        const p = rand(c.p[0], c.p[1]), v2 = parseFloat((2 * p / 1.2).toFixed(2)), v = parseFloat(Math.sqrt(v2).toFixed(1));
        return {
          statement: `Avec un tube de Pitot, Emma mesure une pression dynamique de ${p} Pa dans ${c.t}. Elle veut en déduire la vitesse de l'air, pour vérifier ensuite le débit.<br/><br/>La pression dynamique est donnée par $p_d = \\dfrac{1}{2} \\times \\rho \\times v^2$. La masse volumique de l'air est de 1,2 kg/m³.<br/><br/><strong>Quelle est la vitesse de l'air, en m/s, arrondie au dixième ?</strong>`,
          answer: v, tolerance: 0.1, unit: 'm/s',
          pieges: [Math.sqrt(p / 1.2), v2, Math.sqrt(p / 2.4), Math.sqrt(2 * p) / 1.2],
          hint: 'Isole d\'abord $v^2$ : multiplie par 2, puis divise par la masse volumique. Prends la racine carrée à la fin.',
          solution: [
            'On isole $v^2$ :$$\\begin{aligned} p_d &= \\dfrac{1}{2} \\times \\rho \\times v^2 \\\\[8pt] v^2 &= \\dfrac{2 \\times p_d}{\\rho} \\end{aligned}$$',
            `On remplace par les valeurs :$$v^2 = \\dfrac{2 \\times ${p}}{1{,}2} \\approx ${fr(v2, 2)}$$`,
            `On prend la racine carrée, positive car une vitesse est positive :$$v = \\sqrt{${fr(v2, 2)}} \\approx ${fr(v, 1)}\\ \\text{m/s}$$`
          ]
        };
      }
    },
    {
      titre: 'Débit dans un réseau dont on connaît les pertes',
      source: null,
      generate() {
        const c = pick([
          { t: 'du réseau de radiateurs d\'une école', k: [4, 12], q: [25, 45] },
          { t: 'du circuit d\'eau glacée d\'une clinique', k: [1, 3], q: [35, 70] },
          { t: 'd\'une boucle de plancher chauffant collectif', k: [20, 60], q: [15, 28] }
        ]);
        const k = rand(c.k[0], c.k[1]) / 10, q0 = rand(c.q[0], c.q[1]) / 10;
        const dp = Math.round(k * q0 * q0), x = parseFloat((dp / k).toFixed(2)), q = parseFloat(Math.sqrt(x).toFixed(1));
        return {
          statement: `Noé relève une perte de charge de ${nb(dp)} kPa entre l'entrée et la sortie ${c.t}. Il n'y a pas de débitmètre sur l'installation.<br/><br/>Dans le dossier, il trouve la loi du réseau : $\\Delta p = ${fr(k, 1)} \\times q^2$, avec $\\Delta p$ en kPa et $q$ en m³/h.<br/><br/><strong>Quel est le débit dans le réseau, en m³/h, arrondi au dixième ?</strong>`,
          answer: q, tolerance: 0.1, unit: 'm³/h',
          pieges: [x, Math.sqrt(dp), Math.sqrt(dp) / k, Math.sqrt(dp * k)].filter(z => Math.abs(z - q) > 0.25),
          hint: 'Le carré porte seulement sur le débit. Il faut diviser par le coefficient avant de prendre la racine.',
          solution: [
            `On isole $q^2$ :$$q^2 = \\dfrac{${dp}}{${fr(k, 1)}} \\approx ${fr(x, 2)}$$`,
            `On prend la racine carrée :$$q = \\sqrt{${fr(x, 2)}} \\approx ${fr(q, 1)}\\ \\text{m}^3\\text{/h}$$`,
            'La solution négative est écartée : on cherche un débit positif.'
          ]
        };
      }
    },
    {
      titre: 'Combien de temps avant que ce soit trop froid ?',
      source: null,
      generate() {
        const c = pick([
          { t: 'Le ballon tampon d\'une chaufferie est à l\'arrêt', o: 'L\'eau', a: [15, 20], d: [60, 75], f: [44, 50], tau: [40, 90], m: 'du local' },
          { t: 'Le chauffage d\'une salle de classe s\'arrête le vendredi soir', o: 'L\'air de la salle', a: [2, 7], d: [19, 21], f: [14, 16], tau: [30, 80], m: 'extérieure' }
        ]);
        const a = rand(c.a[0], c.a[1]), d = rand(c.d[0], c.d[1]), f = rand(c.f[0], c.f[1]), tau = 5 * rand(c.tau[0] / 5, c.tau[1] / 5);
        const r = parseFloat(((f - a) / (d - a)).toFixed(3)), l = parseFloat((-Math.log(r)).toFixed(3)), t = parseFloat((tau * l).toFixed(1));
        return {
          statement: `${c.t}. ${c.o} est à ${d} °C et la température ${c.m} est de ${a} °C. L'exploitant modélise le refroidissement par la loi suivante, avec $t$ en heures :$$\\theta(t) = ${a} + ${d - a} \\times e^{-\\frac{t}{${tau}}}$$Il veut relancer le chauffage avant que la température descende sous ${f} °C.<br/><br/><strong>Au bout de combien d'heures la température atteint-elle ${f} °C ? Arrondis au dixième.</strong>`,
          answer: t, tolerance: Math.max(0.1, 0.008 * t), unit: 'h',
          pieges: [-tau * Math.log(f / d), l, tau * l / Math.LN10],
          hint: `Remplace $\\theta(t)$ par ${f}, puis isole l'exponentielle : une soustraction, puis une division. Le logarithme népérien vient après.`,
          solution: [
            `On isole l'exponentielle :$$\\begin{aligned} ${d - a} \\times e^{-\\frac{t}{${tau}}} &= ${f} - ${a} \\\\[8pt] e^{-\\frac{t}{${tau}}} &= \\dfrac{${f - a}}{${d - a}} \\approx ${fr(r, 3)} \\end{aligned}$$`,
            `On applique $\\ln$ aux deux membres :$$-\\dfrac{t}{${tau}} = \\ln(${fr(r, 3)}) \\approx -${fr(l, 3)}$$`,
            `On multiplie par $-${tau}$ :$$t = ${tau} \\times ${fr(l, 3)} \\approx ${fr(t, 1)}\\ \\text{h}$$`
          ]
        };
      }
    },
    {
      titre: 'Ce qui traverse un silencieux',
      source: null,
      generate() {
        const c = pick([
          { t: 'le soufflage d\'une salle de spectacle', d: [90, 160] },
          { t: 'l\'extraction d\'un logement collectif', d: [50, 100] },
          { t: 'la prise d\'air neuf d\'une école', d: [70, 130] }
        ]);
        const d = rand(c.d[0], c.d[1]) / 10, x = parseFloat(Math.pow(10, -d / 10).toFixed(4)), a = parseFloat((100 * x).toFixed(1));
        return {
          statement: `Inès pose un silencieux dans la gaine qui dessert ${c.t}. La fiche technique annonce un affaiblissement de ${nb(d, 1)} dB. Le client demande quelle part de la puissance sonore passe encore.<br/><br/>L'affaiblissement est lié à la puissance sonore avant le silencieux ($P_1$) et après ($P_2$) :$$10 \\times \\log\\left(\\dfrac{P_2}{P_1}\\right) = -${fr(d, 1)}$$<strong>Quel pourcentage de la puissance sonore traverse le silencieux, arrondi au dixième ?</strong>`,
          answer: a, tolerance: 0.1, unit: '%',
          pieges: [100 * Math.pow(10, -d / 20), 100 - a, 100 * Math.exp(-d / 10), 100 - d],
          hint: 'Divise d\'abord par 10 pour isoler le logarithme décimal. Quelle fonction défait $\\log$ ?',
          solution: [
            `On isole le logarithme :$$\\log\\left(\\dfrac{P_2}{P_1}\\right) = \\dfrac{-${fr(d, 1)}}{10} = -${fr(d / 10, 2)}$$`,
            `On applique la puissance de 10 :$$\\dfrac{P_2}{P_1} = 10^{-${fr(d / 10, 2)}} \\approx ${fr(x, 4)}$$`,
            `En pourcentage :$$${fr(x, 4)} \\times 100 \\approx ${fr(a, 1)}\\ \\%$$`
          ]
        };
      }
    },
    {
      titre: 'Temps de réponse d\'une sonde',
      type: 'libre',
      source: null,
      enonce: 'Pour régler un régulateur, une technicienne plonge une sonde de température dans de l\'eau à 60 °C. La sonde était à 20 °C. La température qu\'elle affiche suit la loi :$$\\theta(t) = 60 - 40 \\times e^{-\\frac{t}{8}}$$avec $t$ en secondes.<br/><br/><strong>1. Quelle température la sonde affiche-t-elle au bout de 8 s ?<br/>2. Au bout de combien de temps affiche-t-elle 55 °C ?<br/>3. La technicienne relève la valeur après 10 s. Est-ce suffisant pour une mesure à 1 °C près ?</strong>',
      correction: [
        '<strong>1.</strong> On remplace $t$ par 8 :$$\\begin{aligned} \\theta(8) &= 60 - 40 \\times e^{-1} \\\\[4pt] \\theta(8) &\\approx 60 - 14{,}7 = 45{,}3\\ \\text{°C} \\end{aligned}$$',
        '<strong>2.</strong> On isole l\'exponentielle :$$\\begin{aligned} 60 - 40 \\times e^{-\\frac{t}{8}} &= 55 \\\\[4pt] 40 \\times e^{-\\frac{t}{8}} &= 5 \\\\[4pt] e^{-\\frac{t}{8}} &= 0{,}125 \\end{aligned}$$On applique le logarithme népérien :$$\\begin{aligned} -\\dfrac{t}{8} &= \\ln(0{,}125) \\approx -2{,}079 \\\\[8pt] t &\\approx 8 \\times 2{,}079 \\approx 16{,}6\\ \\text{s} \\end{aligned}$$',
        '<strong>3.</strong> Après 10 s, l\'écart avec la température de l\'eau est encore de :$$40 \\times e^{-\\frac{10}{8}} \\approx 11{,}5\\ \\text{°C}$$C\'est beaucoup trop. Pour un écart de 1 °C, il faut résoudre :$$\\begin{aligned} 40 \\times e^{-\\frac{t}{8}} &= 1 \\\\[4pt] t &= 8 \\times \\ln(40) \\approx 29{,}5\\ \\text{s} \\end{aligned}$$Il faut attendre une trentaine de secondes.'
      ]
    },
    {
      titre: 'Trois équations dans une chaufferie',
      type: 'libre',
      source: null,
      enonce: 'Pendant l\'entretien d\'une chaufferie, trois calculs sont à faire.<br/><br/><strong>1. La bobine d\'une électrovanne a une impédance de 500 Ω et une réactance de 400 Ω. On sait que $Z = \\sqrt{R^2 + X^2}$. Quelle est sa résistance ?<br/>2. Les condensats de la chaudière ont un pH de 3,7, et leur pH doit être remonté à 7 avant le rejet. On sait que $pH = -\\log[H^+]$. Calcule les deux concentrations, puis leur rapport.<br/>3. Une machine a un niveau de puissance sonore de 85 dB. On sait que $L = 10 \\times \\log\\left(\\dfrac{W}{10^{-12}}\\right)$, avec $W$ en watts. Quelle est sa puissance sonore ?</strong>',
      correction: [
        '<strong>1.</strong> On élève au carré, puis on isole $R^2$ :$$\\begin{aligned} R^2 &= Z^2 - X^2 \\\\[4pt] R^2 &= 500^2 - 400^2 = 90\\,000 \\\\[4pt] R &= \\sqrt{90\\,000} = 300\\ \\Omega \\end{aligned}$$',
        '<strong>2.</strong> On a $\\log[H^+] = -pH$, donc $[H^+] = 10^{-pH}$ :$$\\begin{aligned} \\text{condensats : } & 10^{-3{,}7} \\approx 2{,}0 \\times 10^{-4}\\ \\text{mol/L} \\\\[4pt] \\text{après : } & 10^{-7}\\ \\text{mol/L} \\end{aligned}$$Le rapport vaut $10^{7 - 3{,}7} = 10^{3{,}3} \\approx 2000$. Les condensats sont 2 000 fois plus concentrés en ions $H^+$.',
        '<strong>3.</strong> On isole le logarithme, puis on applique la puissance de 10 :$$\\begin{aligned} \\log\\left(\\dfrac{W}{10^{-12}}\\right) &= 8{,}5 \\\\[8pt] W &= 10^{8{,}5} \\times 10^{-12} \\\\[4pt] W &= 10^{-3{,}5} \\approx 3{,}2 \\times 10^{-4}\\ \\text{W} \\end{aligned}$$Cela fait 0,32 mW : une puissance sonore très faible suffit pour faire beaucoup de bruit.'
      ]
    }
  ],

  probleme: {
    context: 'Un local de stockage doit être ventilé avec un débit de 500 m³/h. L\'air sort par un conduit circulaire. Pour limiter le bruit, le cahier des charges impose une vitesse d\'air de 4 m/s au plus.<br/><br/>Le fournisseur propose des conduits de 160, 200, 250 et 315 mm de diamètre. On prend 1,2 kg/m³ pour la masse volumique de l\'air.',
    figure: {
      svg: `
        <svg viewBox="0 0 360 180" role="img" aria-labelledby="petp-t petp-d">
          <title id="petp-t">Extraction de l'air d'un local par un conduit circulaire</title>
          <desc id="petp-d">L'air quitte un local par un conduit horizontal. Le débit est de 500 m³/h et la vitesse doit rester inférieure ou égale à 4 m/s. Le diamètre D du conduit est inconnu.</desc>
          <path class="trait-doux" d="M170 60V20H16V160H170V120"/>
          <path class="trait" d="M170 60H344M170 120H344"/>
          <text class="texte" x="93" y="50" font-size="13" text-anchor="middle">Local</text>
          <path class="froid" d="M60 90H258M249 85L259 90L249 95"/>
          <text class="texte" x="93" y="112" font-size="13" text-anchor="middle">500 m³/h</text>
          <text class="texte" x="214" y="78" font-size="13" text-anchor="middle">v ≤ 4 m/s</text>
          <path class="trait-doux" d="M300 62V118M296 69L300 61L304 69M296 111L300 119L304 111"/>
          <text class="texte" x="310" y="95" font-size="13">D = ?</text>
        </svg>`,
      caption: 'Le conduit doit être assez large pour que l\'air ne dépasse pas 4 m/s.'
    },
    tasks: [
      'Convertir le débit en m³/s, puis calculer la section minimale du conduit avec $q_v = v \\times S$.',
      'On sait que $S = \\dfrac{\\pi \\times D^2}{4}$. Isoler $D$, calculer le diamètre minimal, puis choisir un conduit.',
      'Calculer la vitesse réelle dans le conduit choisi.',
      'À la mise en service, on mesure une pression dynamique de 3,0 Pa dans le conduit. Calculer la vitesse et le débit réels, puis conclure.'
    ],
    solutions: [
      'Débit :$$q_v = \\dfrac{500}{3600} \\approx 0{,}1389\\ \\text{m}^3\\text{/s}$$Section minimale, pour la vitesse maximale :$$S = \\dfrac{0{,}1389}{4} \\approx 0{,}0347\\ \\text{m}^2$$',
      'On multiplie par 4, on divise par $\\pi$, puis on prend la racine :$$\\begin{aligned} D &= \\sqrt{\\dfrac{4 \\times S}{\\pi}} \\\\[8pt] D &= \\sqrt{\\dfrac{4 \\times 0{,}0348}{\\pi}} \\approx 0{,}210\\ \\text{m} \\end{aligned}$$Le diamètre doit dépasser 210 mm. Le conduit de 200 mm est trop petit : on choisit 250 mm.',
      'Section du conduit de 250 mm :$$S = \\dfrac{\\pi \\times 0{,}250^2}{4} \\approx 0{,}0491\\ \\text{m}^2$$Vitesse :$$v = \\dfrac{0{,}139}{0{,}0491} \\approx 2{,}8\\ \\text{m/s}$$La limite de 4 m/s est respectée.',
      'On isole la vitesse dans $p_d = \\dfrac{1}{2} \\times \\rho \\times v^2$ :$$\\begin{aligned} v &= \\sqrt{\\dfrac{2 \\times 3{,}0}{1{,}2}} \\\\[8pt] v &= \\sqrt{5} \\approx 2{,}24\\ \\text{m/s} \\end{aligned}$$Débit réel :$$\\begin{aligned} q_v &= 2{,}24 \\times 0{,}0491 \\approx 0{,}1100\\ \\text{m}^3\\text{/s} \\\\[4pt] q_v &= 0{,}110 \\times 3600 = 396\\ \\text{m}^3\\text{/h} \\end{aligned}$$Le débit est inférieur aux 500 m³/h demandés : il faut augmenter la vitesse du ventilateur ou revoir le réglage du réseau.'
    ],
    finalAnswer: 'Il faut un conduit de 250 mm. L\'air y circule à 2,8 m/s pour 500 m³/h. La mesure montre un débit réel de 396 m³/h environ : l\'installation doit être réglée de nouveau.'
  }
});
