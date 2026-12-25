/* =========================================================
   Spark Learning – data/bts/statistiques.js
   Mathématiques : statistique descriptive et mesures de chantier
   ========================================================= */

window.MODULES.push({
  id: 'statistiques',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Statistiques et incertitudes de mesure',
  subtitle: 'Résumer une série de relevés et écrire un résultat',
  keywords: ['Moyenne', 'Médiane', 'Écart type', 'Quartiles', 'Incertitude-type', 'Mesures de chantier'],

  cours: {
    intro: 'Tu mesures cinq fois le débit d\'une bouche de soufflage et tu obtiens cinq valeurs différentes. Laquelle faut-il écrire dans le rapport ?<br/><br/>Aucune des cinq en particulier. On résume la série par une valeur centrale, et on indique à quel point les mesures sont dispersées.',
    principe: 'Deux questions suffisent pour résumer une série de mesures.<br/><br/><strong>Autour de quelle valeur les mesures se placent-elles ?</strong> La moyenne et la médiane répondent. La moyenne est sensible aux valeurs extrêmes, la médiane beaucoup moins.<br/><br/><strong>Sont-elles serrées ou étalées ?</strong> L\'étendue, l\'écart interquartile et l\'écart type répondent. Deux installations peuvent avoir la même moyenne et un comportement très différent.<br/><br/>Quand on répète une mesure, le hasard compense une partie des écarts : la moyenne est plus sûre qu\'une mesure seule. On le chiffre par l\'<strong>incertitude-type</strong>, égale à l\'écart type divisé par $\\sqrt{n}$.',
    diagram: {
      title: 'Cinq mesures du même débit',
      svg: `
        <svg viewBox="0 0 360 200" role="img" aria-labelledby="st-t st-d">
          <title id="st-t">Cinq mesures de débit, leur moyenne et leur écart type</title>
          <desc id="st-d">Sur un axe gradué de 112 à 128 m³/h, cinq points sont placés à 115, 118, 120, 122 et 125. La moyenne est 120. Un segment montre l'intervalle d'un écart type de chaque côté, de 116,2 à 123,8.</desc>
          <path class="axe" d="M20 110H340M20 105V115M100 105V115M180 105V115M260 105V115M340 105V115"/>
          <path class="pointille" d="M180 44V110"/>
          <path class="froid" d="M104 66H256M104 60V72M256 60V72"/>
          <circle class="point" cx="80" cy="110" r="5"/>
          <circle class="point" cx="140" cy="110" r="5"/>
          <circle class="point" cx="180" cy="110" r="5"/>
          <circle class="point" cx="220" cy="110" r="5"/>
          <circle class="point" cx="280" cy="110" r="5"/>
          <text class="accent" x="180" y="34" font-size="13" text-anchor="middle">Moyenne : 120 m³/h</text>
          <text class="texte" x="142" y="86" font-size="13" text-anchor="middle">s = 3,8</text>
          <text class="texte" x="218" y="86" font-size="13" text-anchor="middle">s = 3,8</text>
          <text class="texte-doux" x="20" y="134" font-size="13" text-anchor="middle">112</text>
          <text class="texte-doux" x="100" y="134" font-size="13" text-anchor="middle">116</text>
          <text class="texte-doux" x="180" y="134" font-size="13" text-anchor="middle">120</text>
          <text class="texte-doux" x="260" y="134" font-size="13" text-anchor="middle">124</text>
          <text class="texte-doux" x="338" y="134" font-size="13" text-anchor="middle">128</text>
          <text class="texte-doux" x="340" y="164" font-size="13" text-anchor="end">Débit mesuré (m³/h)</text>
        </svg>`,
      caption: 'L\'écart type mesure la dispersion autour de la moyenne. Ici, trois mesures sur cinq sont à moins d\'un écart type.'
    },
    definitions: [
      { term: 'Moyenne $\\bar{x}$', def: 'Somme des valeurs divisée par leur nombre. Une seule valeur aberrante peut la déplacer beaucoup.' },
      { term: 'Médiane', def: 'Valeur qui partage la série rangée en deux moitiés. Pour un nombre pair de valeurs, on prend la moyenne des deux valeurs centrales.' },
      { term: 'Quartiles $Q_1$ et $Q_3$', def: '$Q_1$ est la plus petite valeur de la série telle qu\'au moins 25 % des valeurs lui soient inférieures ou égales. Pour $Q_3$, on prend 75 %.' },
      { term: 'Étendue et écart interquartile', def: 'L\'étendue est la plus grande valeur moins la plus petite. L\'écart interquartile est $Q_3 - Q_1$ : il ignore les valeurs extrêmes.' },
      { term: 'Écart type', def: 'Dispersion autour de la moyenne, dans l\'unité de la mesure. On divise par $n$ pour décrire une série complète, par $n - 1$ quand quelques mesures servent à estimer une dispersion plus générale.' },
      { term: 'Incertitude-type $u$', def: 'Écart type estimé de la moyenne. Elle diminue quand on répète les mesures, mais ne corrige pas un appareil mal étalonné.' },
      { term: 'Incertitude élargie $U$', def: 'Incertitude-type multipliée par un facteur $k$, souvent égal à 2. C\'est la valeur que l\'on écrit après le signe ±.' }
    ],
    formulas: [
      { tex: '\\bar{x} = \\dfrac{x_1 + x_2 + \\dots + x_n}{n}', legende: '$n$ : nombre de mesures' },
      { tex: 's = \\sqrt{\\dfrac{(x_1 - \\bar{x})^2 + \\dots + (x_n - \\bar{x})^2}{n - 1}}', legende: '$s$ : écart type estimé à partir de $n$ mesures répétées<br/>Sur la calculatrice, il est souvent noté $s_x$ ; l\'écart type avec $n$ est noté $\\sigma_x$' },
      { tex: 'u = \\dfrac{s}{\\sqrt{n}} \\qquad U = k \\times u', legende: '$u$ : incertitude-type de la moyenne ; $U$ : incertitude élargie<br/>$k$ : facteur d\'élargissement, donné par l\'énoncé ou la procédure de mesure' }
    ],
    method: {
      title: 'Écrire le résultat d\'une série de mesures',
      steps: [
        'Ranger les valeurs et repérer celles qui semblent anormales. Chercher leur cause avant de les écarter.',
        'Calculer la moyenne et l\'écart type $s$ avec la calculatrice, en choisissant la version $n - 1$.',
        'Diviser $s$ par $\\sqrt{n}$ pour obtenir l\'incertitude-type.',
        'Multiplier par le facteur $k$ demandé.',
        'Écrire $\\bar{x} \\pm U$ avec l\'unité et le facteur $k$, en gardant le même nombre de décimales pour les deux nombres.'
      ]
    },
    example: {
      statement: 'Un technicien mesure cinq fois le débit d\'une bouche de soufflage : 118 ; 122 ; 120 ; 125 ; 115 m³/h.<br/><br/>Donner la moyenne, l\'écart type et le résultat de la mesure, avec un facteur $k = 2$.',
      steps: [
        'Moyenne :$$\\bar{x} = \\dfrac{118 + 122 + 120 + 125 + 115}{5} = 120\\ \\text{m}^{3}\\text{/h}$$',
        'Somme des carrés des écarts :$$(-2)^2 + 2^2 + 0^2 + 5^2 + (-5)^2 = 58$$',
        'Écart type, avec $n - 1 = 4$ :$$s = \\sqrt{\\dfrac{58}{4}} = 3{,}81\\ \\text{m}^{3}\\text{/h}$$',
        'Incertitudes :$$\\begin{aligned} u &= \\dfrac{3{,}81}{\\sqrt{5}} = 1{,}70\\ \\text{m}^{3}\\text{/h} \\\\[8pt] U &= 2 \\times 1{,}70 = 3{,}4\\ \\text{m}^{3}\\text{/h} \\end{aligned}$$'
      ],
      answer: 'Le débit est de $120{,}0 \\pm 3{,}4$ m³/h, avec $k = 2$.'
    },
    piege: '<strong>Confondre l\'écart type et l\'incertitude-type.</strong> L\'écart type décrit la dispersion d\'une mesure. L\'incertitude-type décrit la précision de la moyenne : elle est $\\sqrt{n}$ fois plus petite.<br/><br/>Faire plus de mesures ne réduit pas l\'écart type, qui dépend de l\'appareil et de la méthode. Cela réduit seulement l\'incertitude de la moyenne. Et si l\'appareil affiche toujours 10 m³/h de trop, la moyenne sera fausse de 10 m³/h, même avec cent mesures.',
    recap: [
      'Une série se résume par une valeur centrale et une dispersion.',
      'La médiane et l\'écart interquartile résistent aux valeurs extrêmes ; la moyenne et l\'étendue y sont sensibles.',
      'L\'incertitude-type de la moyenne est $\\dfrac{s}{\\sqrt{n}}$ : pour la diviser par 2, il faut 4 fois plus de mesures.',
      'Un résultat s\'écrit avec sa valeur, son incertitude, son unité et le facteur $k$.'
    ]
  },

  quiz: [
    {
      q: 'On relève cinq températures : 19 ; 20 ; 20 ; 21 ; 35 °C. La sonde à 35 °C était au soleil. Quelle grandeur décrit le mieux la température habituelle du local ?',
      options: ['La moyenne, 23 °C', 'La médiane, 20 °C', 'L\'étendue, 16 °C', 'Le maximum, 35 °C'],
      answer: 1,
      correction: 'La médiane n\'est presque pas touchée par la valeur anormale. La moyenne monte à 23 °C, plus que quatre des cinq mesures. L\'étendue décrit la dispersion, pas la position.'
    },
    {
      q: 'Quatre mesures de pression donnent 2,0 ; 2,2 ; 2,4 et 2,8 bar. Que vaut la médiane ?',
      options: ['2,2 bar', '2,4 bar', '2,35 bar', '2,3 bar'],
      answer: 3,
      correction: 'Avec un nombre pair de valeurs, on prend la moyenne des deux valeurs centrales : $\\dfrac{2{,}2 + 2{,}4}{2} = 2{,}3$ bar. La valeur 2,35 bar est la moyenne des quatre mesures.'
    },
    {
      q: 'Deux locaux ont la même température moyenne, 20 °C. L\'écart type est de 0,3 °C dans le premier et de 2,1 °C dans le second. Que peut-on conclure ?',
      options: [
        'La température est plus stable dans le premier',
        'Le premier local est plus froid que le second',
        'La sonde du second local est mal étalonnée',
        'Le second local est toujours à plus de 22 °C'
      ],
      answer: 0,
      correction: 'Un petit écart type indique des valeurs proches de la moyenne. Il ne dit rien sur l\'étalonnage : une sonde peut être très stable et fausse. Dans le second local, la température passe au-dessus et au-dessous de 20 °C.'
    },
    {
      q: 'On passe de 4 à 16 mesures, avec le même appareil et le même écart type. Que devient l\'incertitude-type de la moyenne ?',
      options: ['Elle est divisée par 4', 'Elle ne change pas', 'Elle est divisée par 2', 'Elle est divisée par 16'],
      answer: 2,
      correction: 'Elle varie comme $\\dfrac{1}{\\sqrt{n}}$. On a quatre fois plus de mesures, et $\\sqrt{4} = 2$ : elle est divisée par 2. Diviser par 4 revient à oublier la racine carrée.'
    },
    {
      q: 'Un débitmètre affiche toujours 5 % de trop. Un technicien fait 50 mesures et calcule la moyenne. Que devient ce défaut ?',
      options: [
        'Il disparaît, car les erreurs se compensent',
        'Il reste entier, car il est le même à chaque mesure',
        'Il est divisé par la racine carrée de 50',
        'Il se voit dans l\'écart type des mesures'
      ],
      answer: 1,
      correction: 'Répéter réduit seulement l\'effet du hasard. Un décalage identique à chaque mesure reste dans la moyenne. Il ne se voit pas non plus dans la dispersion : il faut comparer l\'appareil à un étalon.'
    },
    {
      q: 'On obtient une moyenne de 21,46 °C et une incertitude élargie de 0,3 °C, avec $k = 2$. Quelle écriture convient ?',
      options: ['$21{,}46 \\pm 0{,}3$ °C', '$21 \\pm 0{,}3$ °C', '$21{,}5 \\pm 0{,}3$ °C', '$21{,}460 \\pm 0{,}300$ °C'],
      answer: 2,
      correction: 'On garde le même nombre de décimales pour les deux nombres, ici une. Écrire 21,46 affiche une précision que la mesure n\'a pas. Écrire 21 perd une information utile.'
    },
    {
      q: 'On a mesuré 6 fois une vitesse d\'air pour estimer la dispersion de la méthode de mesure. Par quel nombre divise-t-on la somme des carrés des écarts ?',
      options: ['Par 6', 'Par $\\sqrt{6}$', 'Par 7', 'Par 5'],
      answer: 3,
      correction: 'Pour estimer une dispersion à partir de quelques mesures, on divise par $n - 1 = 5$. Diviser par 6 décrit seulement ces six valeurs, et sous-estime un peu la dispersion de la méthode.'
    },
    {
      q: 'Pour une série de 40 relevés, $Q_1 = 18{,}5$ °C et $Q_3 = 20{,}1$ °C. Que peut-on affirmer ?',
      options: [
        'Au moins la moitié des relevés sont entre 18,5 et 20,1 °C',
        'La température moyenne est de 19,3 °C exactement',
        'Aucun relevé n\'est au-dessous de 18,5 °C',
        'L\'écart type des relevés est de 1,6 °C'
      ],
      answer: 0,
      correction: 'Environ un quart des valeurs est sous $Q_1$ et un quart au-dessus de $Q_3$ : la moitié centrale est entre les deux. La valeur 1,6 °C est l\'écart interquartile, qui n\'est pas l\'écart type.'
    }
  ],

  exercices: [
    {
      titre: 'Moyenne pondérée d\'un relevé',
      source: null,
      generate() {
        const c = pick([
          { t: 'le débit d\'air extrait dans les logements d\'une résidence', u: 'm³/h', v: [60, 90], p: 5, o: 'logements' },
          { t: 'la température des classes d\'un collège à 8 h', u: '°C', v: [16, 18], p: 1, o: 'salles' },
          { t: 'la pression au pied des colonnes d\'un immeuble', u: 'kPa', v: [150, 200], p: 10, o: 'colonnes' }
        ]);
        let v, n, N, m, simple;
        do {
          const v0 = c.p * rand(c.v[0] / c.p, c.v[1] / c.p);
          v = [0, 1, 2, 3].map(i => v0 + i * c.p);
          n = [rand(2, 5), rand(4, 9), rand(8, 15), rand(3, 12)];
          N = n[0] + n[1] + n[2] + n[3];
          m = parseFloat((v.reduce((s, x, i) => s + x * n[i], 0) / N).toFixed(1));
          simple = (v[0] + v[3]) / 2;
        } while (Math.abs(m - simple) < 0.15 * c.p || Math.abs(m - v[2]) < 0.12);
        return {
          statement: `Pendant un audit, Nadia relève ${c.t}. Elle trouve ${v[0]} ${c.u} dans ${n[0]} ${c.o}, ${v[1]} ${c.u} dans ${n[1]} ${c.o}, ${v[2]} ${c.u} dans ${n[2]} ${c.o} et ${v[3]} ${c.u} dans ${n[3]} ${c.o}.<br/><br/><strong>Quelle est la moyenne de tous ces relevés, en ${c.u}, arrondie au dixième ?</strong>`,
          answer: m, tolerance: 0.06, unit: c.u,
          pieges: [simple, v[2], m * N / 4],
          hint: 'Une valeur trouvée quinze fois compte plus qu\'une valeur trouvée deux fois. Multiplie chaque valeur par son effectif.',
          solution: [
            `Nombre de relevés :$$${n.join(' + ')} = ${N}$$`,
            `Somme des valeurs, chacune multipliée par son effectif :$$\\begin{aligned} S &= ${v[0]} \\times ${n[0]} + ${v[1]} \\times ${n[1]} \\\\[8pt] &\\quad + ${v[2]} \\times ${n[2]} + ${v[3]} \\times ${n[3]} \\\\[8pt] S &= ${v.reduce((s, x, i) => s + x * n[i], 0)} \\end{aligned}$$`,
            `Moyenne :$$\\bar{x} = \\dfrac{${v.reduce((s, x, i) => s + x * n[i], 0)}}{${N}} = ${fr(m, 1)}$$soit ${nb(m, 1)} ${c.u}.`
          ]
        };
      }
    },
    {
      titre: 'Dispersion d\'une série de mesures',
      source: null,
      generate() {
        const c = pick([
          { t: 'la vitesse de l\'air dans une gaine, en m/s', u: 'm/s', b: [40, 70], d: 1, e: 5 },
          { t: 'le débit d\'une bouche de soufflage, en m³/h', u: 'm³/h', b: [90, 180], d: 0, e: 7 },
          { t: 'la température de départ d\'un plancher chauffant, en °C', u: '°C', b: [320, 380], d: 1, e: 9 }
        ]);
        const k = Math.pow(10, c.d);
        let x, m, S, s, sn, pieges;
        do {
          const b = rand(c.b[0], c.b[1]);
          x = [0, 0, 0, 0, 0].map(() => (b + rand(-c.e, c.e)) / k);
          m = x.reduce((p, q) => p + q) / 5;
          S = x.reduce((p, q) => p + (q - m) * (q - m), 0);
          s = parseFloat(Math.sqrt(S / 4).toFixed(2)); sn = Math.sqrt(S / 5);
          pieges = [sn, S / 4, s / Math.sqrt(5), Math.max(...x) - Math.min(...x)];
        } while (s < (c.d ? 0.3 : 3) || pieges.some(p => Math.abs(p - s) < 0.05 * s));
        return {
          statement: `Pour tester sa méthode, un apprenti mesure cinq fois ${c.t}, sans rien changer aux réglages. Il note : ${x.map(v => nb(v, c.d)).join(' ; ')}.<br/><br/>Ces cinq mesures servent à estimer la dispersion de la méthode : il faut donc diviser par $n - 1$.<br/><br/><strong>Quel est l'écart type $s$, en ${c.u}, arrondi au centième ?</strong>`,
          answer: s, tolerance: 0.03 * s, unit: c.u,
          pieges,
          hint: 'La calculatrice donne deux écarts types. Prends le plus grand des deux : il divise par le nombre de mesures moins un.',
          solution: [
            `Moyenne :$$\\bar{x} = ${fr(m, c.d + 1)}$$`,
            `Somme des carrés des écarts à la moyenne :$$S = ${fr(S, c.d ? 3 : 1)}$$`,
            `Écart type, avec 5 mesures :$$\\begin{aligned} s &= \\sqrt{\\dfrac{${fr(S, c.d ? 3 : 1)}}{5 - 1}} \\\\[8pt] s &= ${fr(s, 2)} \\end{aligned}$$soit ${nb(s, 2)} ${c.u}.`
          ]
        };
      }
    },
    {
      titre: 'Incertitude d\'une moyenne',
      source: null,
      generate() {
        const c = pick([
          { t: 'le débit d\'eau d\'un circuit de radiateurs', u: 'L/h', m: [600, 1200], s: [8, 25], d: 0, a: 1, w: 'au dixième' },
          { t: 'la vitesse de l\'air au centre d\'une gaine', u: 'm/s', m: [4, 7], s: [0.2, 0.6], d: 2, a: 2, w: 'au centième' },
          { t: 'la pression disponible en tête d\'un réseau de ventilation', u: 'Pa', m: [120, 220], s: [4, 12], d: 0, a: 1, w: 'au dixième' }
        ]);
        const n = rand(6, 15), s = c.d ? randFloat(c.s[0], c.s[1], c.d) : rand(c.s[0], c.s[1]);
        const m = c.d ? randFloat(c.m[0], c.m[1], c.d) : rand(c.m[0], c.m[1]);
        const U = parseFloat((2 * s / Math.sqrt(n)).toFixed(c.a));
        return {
          statement: `Un technicien mesure ${n} fois ${c.t}, dans les mêmes conditions. Il obtient une moyenne de ${nb(m, c.d)} ${c.u} et un écart type $s$ de ${nb(s, c.d)} ${c.u}. La procédure de l'entreprise demande un facteur d'élargissement $k = 2$.<br/><br/><strong>Quelle incertitude élargie $U$ doit-il écrire pour la moyenne, en ${c.u}, arrondie ${c.w} ?</strong>`,
          answer: U, tolerance: Math.max(0.03 * U, c.d ? 0.006 : 0.06), unit: c.u,
          pieges: [2 * s, 2 * s / n, s / Math.sqrt(n)],
          hint: 'L\'écart type décrit une seule mesure. Pour la moyenne, il faut d\'abord le diviser par la racine carrée du nombre de mesures.',
          solution: [
            `Incertitude-type de la moyenne :$$u = \\dfrac{s}{\\sqrt{n}} = \\dfrac{${fr(s, c.d)}}{\\sqrt{${n}}} = ${fr(s / Math.sqrt(n), c.a + 1)}$$`,
            `Incertitude élargie :$$U = 2 \\times ${fr(s / Math.sqrt(n), c.a + 1)} = ${fr(U, c.a)}$$soit ${nb(U, c.a)} ${c.u}.`,
            'On remarque que la valeur moyenne ne sert pas dans ce calcul.'
          ]
        };
      }
    },
    {
      titre: 'Deux chambres froides à comparer',
      type: 'libre', source: null,
      enonce: 'Une cantine a deux chambres froides. Le règlement de l\'établissement demande une température entre 0 et 4 °C. On relève 12 températures dans chacune, rangées dans l\'ordre croissant, en °C.<br/><br/>Chambre A : 2,1 ; 2,4 ; 2,6 ; 2,8 ; 3,0 ; 3,1 ; 3,2 ; 3,3 ; 3,5 ; 3,6 ; 3,8 ; 4,0.<br/><br/>Chambre B : 1,0 ; 1,8 ; 2,3 ; 2,7 ; 2,9 ; 3,1 ; 3,3 ; 3,5 ; 3,8 ; 4,3 ; 5,0 ; 5,9.<br/><br/><strong>1. Calcule la moyenne et la médiane de chaque série.<br/>2. Détermine les quartiles, l\'écart interquartile et l\'étendue.<br/>3. Un collègue dit : « Les moyennes sont presque égales, donc les deux chambres fonctionnent aussi bien. » Que lui réponds-tu ?</strong>',
      correction: [
        '<strong>1.</strong> Moyennes :$$\\begin{aligned} \\bar{x}_A &= \\dfrac{37{,}4}{12} = 3{,}1\\ \\text{°C} \\\\[8pt] \\bar{x}_B &= \\dfrac{39{,}6}{12} = 3{,}3\\ \\text{°C} \\end{aligned}$$Médianes, entre la 6<sup>e</sup> et la 7<sup>e</sup> valeur : 3,15 °C pour A et 3,2 °C pour B.',
        '<strong>2.</strong> Un quart de 12 donne 3 : $Q_1$ est la 3<sup>e</sup> valeur et $Q_3$ la 9<sup>e</sup>.<br/><br/>Chambre A : $Q_1 = 2{,}6$ et $Q_3 = 3{,}5$. L\'écart interquartile est de 0,9 °C et l\'étendue de 1,9 °C.<br/><br/>Chambre B : $Q_1 = 2{,}3$ et $Q_3 = 3{,}8$. L\'écart interquartile est de 1,5 °C et l\'étendue de 4,9 °C.',
        '<strong>3.</strong> Les moyennes sont proches, mais la dispersion de B est bien plus grande. Trois relevés de B dépassent 4 °C, alors qu\'aucun relevé de A ne dépasse cette limite.<br/><br/>La chambre B doit être vérifiée : régulation, joint de porte, dégivrage ou ouvertures trop fréquentes.'
      ]
    },
    {
      titre: 'Un compte rendu à corriger',
      type: 'libre', source: null,
      enonce: 'Un technicien a mesuré 25 fois la température de l\'eau au départ d\'une sous-station. La moyenne est de 62,38 °C et l\'écart type $s$ de 1,0 °C. Il écrit dans son compte rendu :<br/><br/>« La température est de 62,38 ± 1 °C. L\'appareil est donc précis à 1 °C près. Avec 100 mesures, l\'écart type serait divisé par 2. »<br/><br/><strong>1. Calcule l\'incertitude-type de la moyenne, puis l\'incertitude élargie avec $k = 2$.<br/>2. Écris correctement le résultat.<br/>3. Relève et corrige les autres affirmations inexactes.</strong>',
      correction: [
        '<strong>1.</strong> Incertitudes :$$\\begin{aligned} u &= \\dfrac{1{,}0}{\\sqrt{25}} = 0{,}2\\ \\text{°C} \\\\[8pt] U &= 2 \\times 0{,}2 = 0{,}4\\ \\text{°C} \\end{aligned}$$',
        '<strong>2.</strong> Le résultat s\'écrit $62{,}4 \\pm 0{,}4$ °C, avec $k = 2$. On garde une décimale pour les deux nombres.',
        '<strong>3.</strong> La valeur 1 °C est l\'écart type d\'une mesure, pas l\'incertitude de la moyenne.<br/><br/>La dispersion ne dit rien sur l\'étalonnage : un appareil peut donner des valeurs serrées et décalées.<br/><br/>Avec 100 mesures, l\'écart type resterait proche de 1 °C. C\'est l\'incertitude-type de la moyenne qui serait divisée par 2 et passerait à 0,1 °C.'
      ]
    }
  ],

  probleme: {
    context: 'Pour équilibrer un réseau de chauffage, une technicienne mesure cinq fois le débit d\'une vanne : 982 ; 1015 ; 998 ; 1003 ; 1002 L/h.<br/><br/>Le débit prévu est de 1 020 L/h. L\'écart de température entre le départ et le retour est de 10 °C. La procédure utilise un facteur $k = 2$.',
    tasks: [
      'Calculer la moyenne des cinq débits, puis l\'écart type $s$.',
      'Calculer l\'incertitude-type de la moyenne et l\'incertitude élargie. Écrire le résultat de la mesure.',
      'Le débit prévu est-il dans l\'intervalle obtenu ?',
      'Calculer la puissance transportée avec $P = 1{,}163 \\times q \\times \\Delta\\theta$, où $q$ est en m³/h et $P$ en kW.',
      'Combien de mesures faudrait-il pour diviser l\'incertitude par 2 ?'
    ],
    solutions: [
      'Moyenne :$$\\bar{x} = \\dfrac{5000}{5} = 1000\\ \\text{L/h}$$Les écarts sont −18 ; 15 ; −2 ; 3 et 2. La somme de leurs carrés est 566.$$s = \\sqrt{\\dfrac{566}{4}} = 11{,}9\\ \\text{L/h}$$',
      'Incertitudes :$$\\begin{aligned} u &= \\dfrac{11{,}9}{\\sqrt{5}} = 5{,}3\\ \\text{L/h} \\\\[8pt] U &= 2 \\times 5{,}3 = 10{,}6\\ \\text{L/h} \\end{aligned}$$On arrondit à l\'unité : $1000 \\pm 11$ L/h, avec $k = 2$.',
      'L\'intervalle va de 989 à 1 011 L/h. Le débit prévu, 1 020 L/h, n\'est pas dedans : l\'écart ne s\'explique pas seulement par la dispersion des mesures.',
      'Le débit est de 1 m³/h :$$P = 1{,}163 \\times 1 \\times 10 = 11{,}6\\ \\text{kW}$$',
      'L\'incertitude varie comme $\\dfrac{1}{\\sqrt{n}}$. Pour la diviser par 2, il faut 4 fois plus de mesures : $4 \\times 5 = 20$ mesures.'
    ],
    finalAnswer: 'Le débit est de 1000 ± 11 L/h, un peu au-dessous des 1 020 L/h prévus. La puissance transportée est de 11,6 kW. L\'écart n\'est que de 2 % : avant de retoucher la vanne, il faut consulter la tolérance du cahier des charges.'
  }
});
