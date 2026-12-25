/* =========================================================
   Spark Learning – data/bts/eq-diff-2.js
   Mathématiques : équations différentielles du second ordre
   ========================================================= */

window.MODULES.push({
  id: 'eq-diff-2',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Équations différentielles du second ordre',
  subtitle: 'Oscillations, amortissement et réponse d\'une régulation',
  keywords: ['Équation différentielle', 'Équation caractéristique', 'Discriminant', 'Amortissement', 'Oscillation', 'Régulation'],

  cours: {
    intro: 'Un ventilateur est posé sur des ressorts pour ne pas transmettre ses vibrations au plancher. Si on le pousse, il oscille quelques fois puis s\'arrête.<br/><br/>Une régulation mal réglée se comporte de la même façon : la température dépasse la consigne, redescend, puis se stabilise. Ces deux phénomènes suivent la même équation.',
    principe: 'Dans une équation du premier ordre, la vitesse de variation dépend de la grandeur. Ici, l\'<strong>accélération</strong> intervient aussi : l\'équation contient $y\'\'$. C\'est elle qui permet les oscillations.<br/><br/>On résout en trois temps.<br/><br/><strong>D\'abord sans second membre.</strong> On cherche des solutions en $e^{rt}$. Cela donne une équation du second degré, appelée équation caractéristique. Le signe de son discriminant donne la forme des solutions.<br/><br/><strong>Puis avec le second membre.</strong> On ajoute une solution particulière. Si le second membre est constant, c\'est une constante : la valeur finale du système.<br/><br/><strong>Enfin les conditions initiales.</strong> La valeur et la vitesse au départ fixent les deux constantes.',
    diagram: {
      title: 'Trois réponses à un changement de consigne',
      svg: `
        <svg viewBox="0 0 360 270" role="img" aria-labelledby="ed-t ed-d">
          <title id="ed-t">Réponses avec oscillations, critique et sans oscillation</title>
          <desc id="ed-d">Trois courbes partent de 0 et rejoignent la même valeur finale. La première monte vite et dépasse un peu la valeur finale. La deuxième, au régime critique, la rejoint sans la dépasser. La troisième monte plus lentement.</desc>
          <path class="axe" d="M40 24V200H350"/>
          <path class="pointille" d="M40 64H350"/>
          <path class="chaud" d="M40.0 200.0L43.3 198.9L46.7 195.7L50.0 190.8L53.3 184.6L56.7 177.3L60.0 169.2L63.3 160.6L66.7 151.7L70.0 142.6L73.3 133.6L76.7 124.8L80.0 116.3L83.3 108.2L86.7 100.6L90.0 93.5L93.3 87.0L96.7 81.0L100.0 75.7L103.3 70.9L106.7 66.8L110.0 63.2L113.3 60.1L116.7 57.6L120.0 55.6L123.3 53.9L126.7 52.7L130.0 51.9L133.3 51.4L136.7 51.1L140.0 51.1L143.3 51.4L146.7 51.8L150.0 52.3L153.3 52.9L156.7 53.7L160.0 54.5L163.3 55.3L166.7 56.2L170.0 57.0L173.3 57.9L176.7 58.7L180.0 59.5L183.3 60.2L186.7 60.9L190.0 61.5L193.3 62.1L196.7 62.7L200.0 63.1L203.3 63.6L206.7 63.9L210.0 64.2L213.3 64.5L216.7 64.7L220.0 64.9L223.3 65.0L226.7 65.1L230.0 65.2L233.3 65.2L236.7 65.2L240.0 65.2L243.3 65.2L246.7 65.1L250.0 65.1L253.3 65.0L256.7 64.9L260.0 64.9L263.3 64.8L266.7 64.7L270.0 64.6L273.3 64.5L276.7 64.5L280.0 64.4L283.3 64.3L286.7 64.3L290.0 64.2L293.3 64.1L296.7 64.1L300.0 64.1L303.3 64.0L306.7 64.0L310.0 64.0L313.3 63.9L316.7 63.9L320.0 63.9L323.3 63.9L326.7 63.9L330.0 63.9L333.3 63.9L336.7 63.9L340.0 63.9"/>
          <path class="trait" d="M40.0 200.0L43.3 198.9L46.7 195.9L50.0 191.6L53.3 186.3L56.7 180.4L60.0 174.0L63.3 167.4L66.7 160.7L70.0 154.1L73.3 147.6L76.7 141.4L80.0 135.4L83.3 129.7L86.7 124.3L90.0 119.2L93.3 114.5L96.7 110.1L100.0 105.9L103.3 102.2L106.7 98.6L110.0 95.4L113.3 92.5L116.7 89.8L120.0 87.3L123.3 85.0L126.7 83.0L130.0 81.1L133.3 79.4L136.7 77.9L140.0 76.5L143.3 75.2L146.7 74.0L150.0 73.0L153.3 72.1L156.7 71.2L160.0 70.5L163.3 69.8L166.7 69.2L170.0 68.7L173.3 68.2L176.7 67.7L180.0 67.3L183.3 67.0L186.7 66.6L190.0 66.4L193.3 66.1L196.7 65.9L200.0 65.7L203.3 65.5L206.7 65.3L210.0 65.2L213.3 65.1L216.7 64.9L220.0 64.8L223.3 64.7L226.7 64.7L230.0 64.6L233.3 64.5L236.7 64.5L240.0 64.4L243.3 64.4L246.7 64.3L250.0 64.3L253.3 64.3L256.7 64.2L260.0 64.2L263.3 64.2L266.7 64.2L270.0 64.1L273.3 64.1L276.7 64.1L280.0 64.1L283.3 64.1L286.7 64.1L290.0 64.1L293.3 64.1L296.7 64.1L300.0 64.0L303.3 64.0L306.7 64.0L310.0 64.0L313.3 64.0L316.7 64.0L320.0 64.0L323.3 64.0L326.7 64.0L330.0 64.0L333.3 64.0L336.7 64.0L340.0 64.0"/>
          <path class="froid" d="M40.0 200.0L43.3 198.9L46.7 196.3L50.0 192.7L53.3 188.4L56.7 183.9L60.0 179.2L63.3 174.4L66.7 169.8L70.0 165.2L73.3 160.7L76.7 156.4L80.0 152.3L83.3 148.3L86.7 144.5L90.0 140.8L93.3 137.3L96.7 134.0L100.0 130.8L103.3 127.7L106.7 124.8L110.0 122.0L113.3 119.4L116.7 116.9L120.0 114.4L123.3 112.1L126.7 109.9L130.0 107.8L133.3 105.8L136.7 103.9L140.0 102.1L143.3 100.4L146.7 98.7L150.0 97.1L153.3 95.6L156.7 94.1L160.0 92.8L163.3 91.5L166.7 90.2L170.0 89.0L173.3 87.9L176.7 86.8L180.0 85.7L183.3 84.7L186.7 83.8L190.0 82.9L193.3 82.0L196.7 81.2L200.0 80.4L203.3 79.7L206.7 78.9L210.0 78.3L213.3 77.6L216.7 77.0L220.0 76.4L223.3 75.8L226.7 75.3L230.0 74.8L233.3 74.3L236.7 73.8L240.0 73.4L243.3 72.9L246.7 72.5L250.0 72.1L253.3 71.8L256.7 71.4L260.0 71.1L263.3 70.7L266.7 70.4L270.0 70.1L273.3 69.9L276.7 69.6L280.0 69.3L283.3 69.1L286.7 68.9L290.0 68.6L293.3 68.4L296.7 68.2L300.0 68.0L303.3 67.8L306.7 67.7L310.0 67.5L313.3 67.3L316.7 67.2L320.0 67.0L323.3 66.9L326.7 66.8L330.0 66.6L333.3 66.5L336.7 66.4L340.0 66.3"/>
          <text class="texte-doux" x="46" y="16" font-size="13">Réponse y(t)</text>
          <text class="texte" x="140" y="40" font-size="13">1 : Δ négatif, oscillations</text>
          <text class="texte" x="190" y="140" font-size="13">2 : Δ nul, critique</text>
          <text class="texte" x="190" y="160" font-size="13">3 : Δ positif, plus lent</text>
          <path class="chaud" d="M116 36H134"/>
          <path class="trait" d="M166 136H184"/>
          <path class="froid" d="M166 156H184"/>
          <text class="texte-doux" x="34" y="204" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="34" y="68" font-size="13" text-anchor="end">1</text>
          <text class="texte-doux" x="350" y="222" font-size="13" text-anchor="end">Temps t</text>
          <text class="texte-doux" x="40" y="252" font-size="13">Pointillés : valeur finale</text>
        </svg>`,
      caption: 'Les trois systèmes rejoignent la même valeur. Seul leur amortissement est différent.'
    },
    definitions: [
      { term: 'Équation caractéristique', def: 'Équation $ar^2 + br + c = 0$, obtenue en remplaçant $y\'\'$ par $r^2$, $y\'$ par $r$ et $y$ par 1.' },
      { term: 'Régime apériodique', def: 'Cas $\\Delta > 0$. Le système rejoint l\'équilibre sans osciller, d\'autant plus lentement que l\'amortissement est fort.' },
      { term: 'Régime critique', def: 'Cas $\\Delta = 0$. C\'est la limite entre les deux autres régimes : l\'amortissement est juste suffisant pour éviter les oscillations.' },
      { term: 'Régime pseudo-périodique', def: 'Cas $\\Delta < 0$. Le système oscille autour de l\'équilibre et l\'amplitude diminue, si l\'amortissement est positif.' },
      { term: 'Pulsation propre $\\omega_0$', def: 'Pulsation des oscillations s\'il n\'y avait aucun amortissement, en rad/s.' },
      { term: 'Pseudo-pulsation $\\omega_p$', def: 'Pulsation réelle des oscillations amorties. Elle est toujours plus petite que $\\omega_0$.' },
      { term: 'Solution particulière', def: 'Une solution de l\'équation complète. Quand le second membre est une constante $d$, c\'est $y = \\dfrac{d}{c}$ : l\'état final.' }
    ],
    formulas: [
      { tex: 'ay\'\' + by\' + cy = d \\quad \\rightarrow \\quad ar^2 + br + c = 0', legende: '$a$, $b$, $c$ : constantes, avec $a \\neq 0$<br/>$\\Delta = b^2 - 4ac$' },
      { tex: '\\Delta > 0 : \\quad y = A\\,e^{r_1 t} + B\\,e^{r_2 t}', legende: '$r_1$, $r_2$ : solutions réelles de l\'équation caractéristique<br/>$A$, $B$ : constantes fixées par les conditions initiales' },
      { tex: '\\Delta = 0 : \\quad y = (A + Bt)\\,e^{r_0 t}', legende: '$r_0 = -\\dfrac{b}{2a}$ : solution double' },
      { tex: '\\Delta < 0 : \\quad y = e^{-\\alpha t}\\big(A\\cos(\\omega_p t) + B\\sin(\\omega_p t)\\big)', legende: 'Solutions complexes $r = -\\alpha \\pm j\\omega_p$' },
      { tex: '\\alpha = \\dfrac{b}{2a} \\qquad \\omega_0 = \\sqrt{\\dfrac{c}{a}} \\qquad \\omega_p = \\sqrt{\\omega_0^2 - \\alpha^2}', legende: '$\\alpha$ : coefficient d\'amortissement, en s⁻¹ si $t$ est en secondes<br/>$\\omega_p$ n\'existe que si $\\alpha < \\omega_0$' },
      { tex: 'Q = \\dfrac{\\omega_0}{2\\alpha}', legende: 'Facteur de qualité, sans unité<br/>Il y a des oscillations si $Q > 0{,}5$' }
    ],
    method: {
      title: 'Résoudre une équation du second ordre',
      steps: [
        'Écrire l\'équation caractéristique et calculer $\\Delta$.',
        'Choisir la forme de la solution selon le signe de $\\Delta$.',
        'Si le second membre est une constante $d$, ajouter $\\dfrac{d}{c}$.',
        'Écrire la condition $y(0)$, puis dériver et écrire la condition $y\'(0)$.',
        'Résoudre pour trouver $A$ et $B$, puis vérifier avec les deux conditions.'
      ]
    },
    example: {
      statement: 'Un caisson de ventilation de 50 kg repose sur des plots antivibratiles. Leur raideur totale est de 20 000 N/m et leur coefficient de frottement de 1 200 N·s/m. On abaisse le caisson de 8 mm et on le lâche sans vitesse.<br/><br/>Son déplacement $y$, en mm, vérifie $50y\'\' + 1200y\' + 20000y = 0$. Déterminer $y(t)$, avec $t$ en secondes.',
      steps: [
        'On divise par 50 :$$y\'\' + 24y\' + 400y = 0$$',
        'Équation caractéristique $r^2 + 24r + 400 = 0$ :$$\\Delta = 24^2 - 4 \\times 400 = -1024$$Il est négatif : le caisson oscille. Comme $\\sqrt{1024} = 32$ :$$r = \\dfrac{-24 \\pm 32j}{2} = -12 \\pm 16j$$',
        'Forme de la solution :$$y = e^{-12t}\\big(A\\cos(16t) + B\\sin(16t)\\big)$$',
        'Première condition : $y(0) = 8$ donne $A = 8$.',
        'Deuxième condition. En dérivant, on trouve $y\'(0) = -12A + 16B$. La vitesse est nulle :$$\\begin{aligned} -12 \\times 8 + 16B &= 0 \\\\[8pt] B &= 6 \\end{aligned}$$'
      ],
      answer: '$y(t) = e^{-12t}\\big(8\\cos(16t) + 6\\sin(16t)\\big)$, en mm. L\'amortissement est fort : au premier rebond, vers 0,2 s, le caisson ne dépasse l\'équilibre que de 0,8 mm.'
    },
    piege: '<strong>Croire que $y\'(0) = 0$ donne $B = 0$.</strong> La dérivée du produit contient deux termes, car l\'exponentielle varie aussi. On obtient $y\'(0) = -\\alpha A + \\omega_p B$.<br/><br/>Dans l\'exemple, prendre $B = 0$ donnerait une vitesse initiale de −96 mm/s, alors que le caisson est lâché sans vitesse. Il faut toujours écrire la dérivée avant de remplacer $t$ par 0.',
    recap: [
      'Le signe de $\\Delta$ donne le régime : positif sans oscillation, nul critique, négatif avec oscillations.',
      'La partie réelle des solutions donne l\'amortissement, la partie imaginaire donne la pulsation.',
      'Avec un second membre constant, la valeur finale est $\\dfrac{d}{c}$ si le système est amorti.',
      'Il faut deux conditions initiales, car il y a deux constantes à trouver.'
    ]
  },

  quiz: [
    {
      q: 'On étudie $y\'\' + 6y\' + 25y = 0$. Quel est le régime ?',
      options: [
        'Apériodique, car $\\Delta = 64$',
        'Pseudo-périodique, car $\\Delta = -64$',
        'Critique, car $\\Delta = 0$',
        'Pseudo-périodique, car $\\Delta = 136$'
      ],
      answer: 1,
      correction: 'On calcule $\\Delta = 6^2 - 4 \\times 25 = -64$. Il est négatif : le système oscille en s\'amortissant. Ajouter au lieu de retirer donne 136, et ce nombre positif correspondrait à un régime sans oscillation.'
    },
    {
      q: 'Quelle est la forme générale des solutions de $y\'\' + 4y\' + 4y = 0$ ?',
      options: [
        '$A\\,e^{-2t} + B\\,e^{2t}$',
        '$e^{-2t}(A\\cos 2t + B\\sin 2t)$',
        '$A\\,e^{-4t} + B$',
        '$(A + Bt)\\,e^{-2t}$'
      ],
      answer: 3,
      correction: 'Le discriminant est nul : $16 - 16 = 0$. La solution double est $r_0 = -2$, donc la forme est $(A + Bt)\\,e^{-2t}$. La forme avec cosinus et sinus demande un discriminant négatif.'
    },
    {
      q: 'Un système a un coefficient d\'amortissement $\\alpha = 2$ s⁻¹ et une pulsation propre $\\omega_0 = 5$ rad/s. Quelle est sa pseudo-pulsation ?',
      options: ['Environ 4,58 rad/s', 'Environ 5,39 rad/s', '3 rad/s', '21 rad/s'],
      answer: 0,
      correction: 'On calcule $\\omega_p = \\sqrt{5^2 - 2^2} = \\sqrt{21} \\approx 4{,}58$ rad/s. Elle est plus petite que $\\omega_0$. Ajouter les carrés donne 5,39, et soustraire directement donne 3.'
    },
    {
      q: 'Une régulation suit $y\'\' + 3y\' + 2y = 40$. Vers quelle valeur $y$ tend-elle ?',
      options: ['$40$', '$0$', '$20$', '$13{,}3$'],
      answer: 2,
      correction: 'À l\'équilibre, $y\'$ et $y\'\'$ sont nulles : il reste $2y = 40$, donc $y = 20$. Les exponentielles disparaissent avec le temps. Diviser par 3 revient à utiliser le coefficient de $y\'$.'
    },
    {
      q: 'On augmente peu à peu l\'amortissement d\'un caisson qui oscille sur ses ressorts. À partir de quand n\'oscille-t-il plus ?',
      options: [
        'Quand $\\alpha$ dépasse le double de $\\omega_0$',
        'Quand $\\alpha$ atteint la valeur de $\\omega_0$',
        'Quand $\\alpha$ devient plus petit que $\\omega_0$',
        'Jamais, l\'oscillation est seulement plus lente'
      ],
      answer: 1,
      correction: 'Pour $\\alpha = \\omega_0$, le discriminant est nul : c\'est le régime critique. Au-delà, il n\'y a plus d\'oscillation. Tant que $\\alpha$ est plus petit que $\\omega_0$, le caisson oscille.'
    },
    {
      q: 'Pourquoi faut-il deux conditions initiales pour une équation du second ordre ?',
      options: [
        'Parce que l\'équation a toujours deux solutions réelles',
        'Parce que le second membre change avec le temps',
        'Parce que le système a deux valeurs d\'équilibre',
        'Parce que la solution contient deux constantes'
      ],
      answer: 3,
      correction: 'La solution générale contient $A$ et $B$. Il faut donc deux informations, le plus souvent la valeur et la vitesse au départ. L\'équation caractéristique n\'a pas toujours de solutions réelles, et l\'équilibre est unique.'
    },
    {
      q: 'Les solutions de l\'équation caractéristique sont $-0{,}5 \\pm 3j$. Que décrit le nombre 3 ?',
      options: [
        'La vitesse à laquelle l\'amplitude diminue',
        'La valeur finale atteinte par le système',
        'La pulsation des oscillations amorties',
        'Le nombre d\'oscillations avant l\'arrêt'
      ],
      answer: 2,
      correction: 'La partie imaginaire est la pseudo-pulsation : 3 rad/s si le temps est en secondes. La diminution de l\'amplitude est décrite par la partie réelle, −0,5.'
    },
    {
      q: 'Un système a un facteur de qualité $Q = 0{,}3$. Comment répond-il à un changement de consigne ?',
      options: [
        'Il rejoint la consigne sans osciller',
        'Il oscille longtemps autour de la consigne',
        'Il oscille sans jamais se stabiliser',
        'Il dépasse une seule fois la consigne'
      ],
      answer: 0,
      correction: 'Pour $Q$ plus petit que 0,5, l\'amortissement $\\alpha$ est plus grand que $\\omega_0$ : le régime est apériodique. Un grand facteur de qualité correspond au contraire à de longues oscillations.'
    }
  ],

  exercices: [
    {
      titre: 'Discriminant et régime',
      source: null,
      generate() {
        for (;;) { // nouveau tirage si un piège tombe trop près de la réponse
        const c = pick([
          { t: 'un groupe d\'extraction posé sur des plots antivibratiles', m: [20, 60], q: 'les plots suffisent à empêcher les oscillations' },
          { t: 'une unité extérieure de climatisation fixée sur des silentblocs', m: [30, 80], q: 'l\'appareil va rebondir après un choc' }
        ]);
        const m = rand(c.m[0], c.m[1]), k = 100 * rand(40, 200);
        const f = 10 * Math.round(2 * Math.sqrt(m * k) * randFloat(0.3, 1.6, 2) / 10);
        const D = f * f - 4 * m * k;
        if (Math.abs(D) < 20000) continue;
        return {
          statement: `On étudie les mouvements verticaux d'${c.t}. Sa masse est de ${m} kg. Son déplacement $y$ vérifie l'équation :$$${m}y'' + ${f}y' + ${k}y = 0$$Le bureau d'études veut savoir si ${c.q}.<br/><br/><strong>Quel est le discriminant de l'équation caractéristique, avec son signe ?</strong>`,
          answer: D, tolerance: Math.max(1, Math.abs(D) * 0.001), unit: '',
          pieges: [f * f + 4 * m * k, 4 * m * k - f * f, f * f - m * k, f - 4 * m * k],
          hint: 'Repère les trois coefficients devant y″, y′ et y. Le discriminant est une différence, il peut être négatif.',
          solution: [
            `Équation caractéristique :$$${m}r^2 + ${f}r + ${k} = 0$$`,
            `Discriminant :$$\\begin{aligned} \\Delta &= ${f}^2 - 4 \\times ${m} \\times ${k} \\\\[8pt] \\Delta &= ${D} \\end{aligned}$$`,
            D < 0
              ? 'Il est négatif : le régime est pseudo-périodique. L\'appareil oscille avant de s\'arrêter.'
              : 'Il est positif : le régime est apériodique. L\'appareil revient à l\'équilibre sans osciller.'
          ]
        };
        }
      }
    },
    {
      titre: 'Pulsation des oscillations amorties',
      source: null,
      generate() {
        const c = pick([
          { t: 'la pression d\'un réseau d\'eau glacée après l\'arrêt d\'une pompe', k: 1 },
          { t: 'la position d\'un registre motorisé après un ordre de fermeture', k: 1 },
          { t: 'le mouvement d\'un caisson de VMC après un choc', k: 2 }
        ]);
        const [a, w0] = pick([[3, 5], [4, 5], [6, 10], [8, 10], [5, 13], [12, 13], [9, 15], [8, 17]]).map(v => v * c.k);
        const w = Math.sqrt(w0 * w0 - a * a);
        return {
          statement: `Une carte d'acquisition enregistre ${c.t}. L'écart $y$ avec l'équilibre suit l'équation, où $t$ est en secondes :$$y'' + ${2 * a}y' + ${w0 * w0}y = 0$$L'écart change plusieurs fois de signe avant de disparaître.<br/><br/><strong>Quelle est la pulsation de ces oscillations amorties, en rad/s ?</strong>`,
          answer: w, tolerance: 0.02, unit: 'rad/s',
          pieges: [w0, 2 * w, Math.sqrt(w0 * w0 + a * a), w0 - a],
          hint: 'C\'est la partie imaginaire des solutions de l\'équation caractéristique. Le coefficient devant y′ est le double de l\'amortissement.',
          solution: [
            `Équation caractéristique :$$r^2 + ${2 * a}r + ${w0 * w0} = 0$$`,
            `Discriminant :$$\\begin{aligned} \\Delta &= ${2 * a}^2 - 4 \\times ${w0 * w0} \\\\[8pt] \\Delta &= ${4 * a * a - 4 * w0 * w0} \\end{aligned}$$`,
            `Comme $\\sqrt{${4 * w * w}} = ${2 * w}$, les solutions sont :$$r = \\dfrac{-${2 * a} \\pm ${2 * w}j}{2} = -${a} \\pm ${w}j$$`,
            `La pulsation des oscillations est ${w} rad/s.`
          ]
        };
      }
    },
    {
      titre: 'Pulsation propre d\'un filtre de variateur',
      source: null,
      generate() {
        const c = pick([
          { t: 'le variateur d\'une pompe de forage' },
          { t: 'le variateur du ventilateur d\'une CTA' },
          { t: 'le variateur d\'un compresseur' }
        ]);
        const L = rand(2, 20), C = 50 * rand(2, 20);
        const w = parseFloat((1 / Math.sqrt(L * 1e-3 * C * 1e-6)).toFixed(0));
        return {
          statement: `Entre le réseau et ${c.t}, un filtre est formé d'une bobine de ${L} mH et d'un condensateur de ${C} µF. Si l'on néglige les pertes, la charge $q$ du condensateur vérifie, après une coupure :$$L\\,q'' + \\dfrac{1}{C}\\,q = 0$$<strong>Quelle est la pulsation propre du filtre, en rad/s, arrondie à l'unité ?</strong>`,
          answer: w, tolerance: Math.max(1, 0.004 * w), unit: 'rad/s',
          pieges: [w / (2 * Math.PI), w * w, 1 / Math.sqrt(L * C), w / 1000],
          hint: 'La pulsation propre est la racine carrée du coefficient de q divisé par le coefficient de q″. Convertis la bobine en henrys et le condensateur en farads.',
          solution: [
            'On identifie $a = L$ et $c = \\dfrac{1}{C}$ :$$\\omega_0 = \\sqrt{\\dfrac{c}{a}} = \\dfrac{1}{\\sqrt{LC}}$$',
            `Produit en unités de base :$$\\begin{aligned} LC &= ${L} \\times 10^{-3} \\times ${C} \\times 10^{-6} \\\\[8pt] LC &= ${fr(L * C / 1000, 2)} \\times 10^{-6} \\end{aligned}$$`,
            `Résultat :$$\\omega_0 = \\dfrac{1}{\\sqrt{${fr(L * C / 1000, 2)} \\times 10^{-6}}} = ${w}\\ \\text{rad/s}$$`
          ]
        };
      }
    },
    {
      titre: 'Montée en pression sans dépassement',
      type: 'libre', source: null,
      enonce: 'Au démarrage d\'un surpresseur, la pression supplémentaire $y$, en bar, vérifie $y\'\' + 5y\' + 6y = 12$, où $t$ est en secondes. Au départ, $y(0) = 0$ et $y\'(0) = 0$.<br/><br/>L\'exploitant veut être sûr que la pression ne dépassera pas sa valeur finale.<br/><br/><strong>1. Résous l\'équation sans second membre.<br/>2. Trouve la valeur finale de la pression supplémentaire.<br/>3. Détermine $y(t)$ avec les conditions initiales.<br/>4. Étudie le signe de $y\'(t)$ et réponds à l\'exploitant.</strong>',
      correction: [
        '<strong>1.</strong> Équation caractéristique $r^2 + 5r + 6 = 0$ : $\\Delta = 25 - 24 = 1$. Les solutions sont −2 et −3, donc :$$y_0 = A\\,e^{-2t} + B\\,e^{-3t}$$',
        '<strong>2.</strong> Le second membre est constant : $6y = 12$, donc la valeur finale est de 2 bar.',
        '<strong>3.</strong> On a $y = 2 + A\\,e^{-2t} + B\\,e^{-3t}$. Les conditions donnent :$$\\begin{aligned} A + B &= -2 \\\\[8pt] -2A - 3B &= 0 \\end{aligned}$$On trouve $A = -6$ et $B = 4$ :$$y = 2 - 6e^{-2t} + 4e^{-3t}$$',
        '<strong>4.</strong> Dérivée :$$\\begin{aligned} y\' &= 12e^{-2t} - 12e^{-3t} \\\\[8pt] y\' &= 12e^{-3t}\\left(e^{t} - 1\\right) \\end{aligned}$$Pour $t > 0$, elle est positive. La pression augmente toujours et se rapproche de 2 bar sans les dépasser.'
      ]
    },
    {
      titre: 'Décharge d\'un circuit avec bobine',
      type: 'libre', source: null,
      enonce: 'Dans une carte de commande, un condensateur $C = 100$ µF se décharge dans une bobine $L = 0{,}1$ H en série avec une résistance $R = 40$ Ω. Sa charge vérifie $L\\,q\'\' + R\\,q\' + \\dfrac{1}{C}\\,q = 0$.<br/><br/>Le concepteur veut éviter les oscillations, qui perturbent la mesure.<br/><br/><strong>1. Calcule $\\alpha$ et $\\omega_0$.<br/>2. Y a-t-il des oscillations ? Calcule la pseudo-pulsation et le facteur de qualité.<br/>3. À partir de quelle résistance les oscillations disparaissent-elles ?</strong>',
      correction: [
        '<strong>1.</strong> Avec $a = L$, $b = R$ et $c = \\dfrac{1}{C}$ :$$\\begin{aligned} \\alpha &= \\dfrac{R}{2L} = \\dfrac{40}{0{,}2} = 200\\ \\text{s}^{-1} \\\\[8pt] \\omega_0 &= \\dfrac{1}{\\sqrt{0{,}1 \\times 10^{-4}}} = 316\\ \\text{rad/s} \\end{aligned}$$',
        '<strong>2.</strong> On a $\\alpha < \\omega_0$ : la charge oscille en s\'amortissant.$$\\begin{aligned} \\omega_p &= \\sqrt{100000 - 40000} = 245\\ \\text{rad/s} \\\\[8pt] Q &= \\dfrac{316}{2 \\times 200} = 0{,}79 \\end{aligned}$$Le facteur de qualité est plus grand que 0,5, ce qui confirme les oscillations.',
        '<strong>3.</strong> Au régime critique, $\\alpha = \\omega_0$ :$$\\begin{aligned} \\dfrac{R}{2L} &= 316{,}2 \\\\[8pt] R &= 2 \\times 0{,}1 \\times 316{,}2 = 63{,}2\\ \\text{Ω} \\end{aligned}$$Il faut une résistance d\'au moins 63,3 Ω environ.'
      ]
    }
  ],

  probleme: {
    context: 'L\'air soufflé par une CTA est à 18 °C. À l\'instant $t = 0$, la consigne passe à 22 °C. Avec le réglage actuel, la température $y$, en °C, vérifie $y\'\' + 0{,}6y\' + 0{,}25y = 5{,}5$, où $t$ est en minutes. On a $y(0) = 18$ et $y\'(0) = 0$.<br/><br/>Le cahier des charges accepte un dépassement de 0,5 °C au plus.',
    tasks: [
      'Résoudre l\'équation caractéristique et donner le régime.',
      'Déterminer la solution particulière constante. Que représente-t-elle ?',
      'Montrer que $y(t) = 22 - e^{-0{,}3t}\\big(4\\cos(0{,}4t) + 3\\sin(0{,}4t)\\big)$ avec les conditions initiales.',
      'On admet que $y\'(t) = 2{,}5\\,e^{-0{,}3t}\\sin(0{,}4t)$. Trouver l\'instant du premier maximum et la température atteinte. Le réglage est-il acceptable ?',
      'Avec un autre réglage, le terme $0{,}6y\'$ devient $y\'$. Quel est le nouveau régime, et qu\'est-ce que cela change ?'
    ],
    solutions: [
      'Équation $r^2 + 0{,}6r + 0{,}25 = 0$ :$$\\begin{aligned} \\Delta &= 0{,}36 - 1 = -0{,}64 \\\\[8pt] r &= \\dfrac{-0{,}6 \\pm 0{,}8j}{2} = -0{,}3 \\pm 0{,}4j \\end{aligned}$$Le discriminant est négatif : le régime est pseudo-périodique.',
      'On cherche une constante : $0{,}25y = 5{,}5$, donc $y = 22$. C\'est la température finale, égale à la consigne.',
      'La solution générale est $y = 22 + e^{-0{,}3t}\\big(A\\cos(0{,}4t) + B\\sin(0{,}4t)\\big)$.<br/><br/>La condition $y(0) = 18$ donne $A = -4$. La condition $y\'(0) = 0$ donne :$$\\begin{aligned} -0{,}3A + 0{,}4B &= 0 \\\\[8pt] B &= \\dfrac{0{,}3 \\times (-4)}{0{,}4} = -3 \\end{aligned}$$On retrouve bien l\'expression demandée.',
      'La dérivée s\'annule quand $\\sin(0{,}4t) = 0$. Après le départ, la première fois est :$$t = \\dfrac{\\pi}{0{,}4} = 7{,}9\\ \\text{min}$$Avant, la dérivée est positive ; après, elle est négative : c\'est un maximum. Le cosinus vaut alors −1 et le sinus 0 :$$y = 22 + 4e^{-2{,}36} = 22{,}4\\ \\text{°C}$$Le dépassement est de 0,4 °C : le réglage est acceptable.',
      'Équation $r^2 + r + 0{,}25 = 0$ : $\\Delta = 1 - 1 = 0$. Le régime est critique. La température rejoint 22 °C sans dépassement, mais elle monte moins vite au début.'
    ],
    finalAnswer: 'La température de soufflage atteint au maximum 22,4 °C, au bout de 7,9 minutes environ, puis se stabilise à 22 °C. Le dépassement de 0,4 °C respecte le cahier des charges. Le second réglage le supprimerait.'
  }
});
