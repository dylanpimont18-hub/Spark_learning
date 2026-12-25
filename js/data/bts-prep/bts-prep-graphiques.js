/* =========================================================
   Spark Learning – data/bts-prep/bts-prep-graphiques.js
   Remise à niveau : lire et exploiter un graphique
   ========================================================= */

window.MODULES.push({
  id: 'bts-prep-graphiques',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Lecture et exploitation de graphiques',
  subtitle: 'Axes, échelles, pente, interpolation et extrapolation',
  keywords: ['Graphique', 'Courbe de pompe', 'Interpolation', 'Extrapolation', 'Pente', 'Échelle logarithmique', 'Point de fonctionnement'],

  cours: {
    intro: 'Tu remplaces une pompe de chauffage. Le catalogue donne sa hauteur manométrique (HMT) pour 10 m³/h et pour 15 m³/h. Ton installation a besoin de 12 m³/h : cette valeur n\'est pas écrite.<br/><br/>Il faut savoir lire la courbe entre deux points connus, et savoir jusqu\'où cette lecture reste fiable.',
    principe: 'Un graphique relie deux grandeurs. L\'axe horizontal porte celle que l\'on choisit, par exemple le débit. L\'axe vertical porte celle que l\'on obtient, par exemple la HMT.<br/><br/><strong>Lire une valeur.</strong> On part de la valeur connue sur son axe, on rejoint la courbe, puis on tourne à angle droit vers l\'autre axe.<br/><br/><strong>Interpoler.</strong> Entre deux points connus et proches, on remplace la courbe par un segment de droite. Si le débit cherché est aux deux cinquièmes du chemin entre les deux points, la HMT l\'est aussi.<br/><br/><strong>Extrapoler.</strong> En dehors des points connus, on suppose que la tendance continue. Rien ne le garantit : le résultat doit être annoncé comme une estimation.',
    diagram: {
      title: 'Interpoler entre deux points connus',
      svg: `
        <svg viewBox="0 0 360 240" role="img" aria-labelledby="pgr-t pgr-d">
          <title id="pgr-t">Interpolation linéaire sur une courbe de pompe</title>
          <desc id="pgr-d">En abscisse le débit, en ordonnée la hauteur manométrique. Un segment descend du point A (10 ; 38) au point B (15 ; 27). Depuis le débit 12, un trait pointillé monte jusqu'au segment, puis rejoint l'axe vertical à 33,6 mètres.</desc>
          <path class="axe" d="M56 24V200H350"/>
          <path class="pointille" d="M180 200V104H56M120 200V60H56M270 200V170H56"/>
          <path class="trait" d="M120 60L270 170"/>
          <circle class="point" cx="120" cy="60" r="4.500"/>
          <circle class="point" cx="270" cy="170" r="4.500"/>
          <circle class="point" cx="180" cy="104" r="5"/>
          <text class="texte" x="128" y="52" font-size="13">A (10 ; 38)</text>
          <text class="texte" x="276" y="162" font-size="13">B (15 ; 27)</text>
          <text class="accent" x="190" y="100" font-size="13">HMT cherchée</text>
          <text class="texte" x="50" y="64" font-size="13" text-anchor="end">38</text>
          <text class="accent" x="50" y="108" font-size="13" text-anchor="end">33,6</text>
          <text class="texte" x="50" y="174" font-size="13" text-anchor="end">27</text>
          <text class="texte" x="120" y="216" font-size="13" text-anchor="middle">10</text>
          <text class="accent" x="180" y="216" font-size="13" text-anchor="middle">12</text>
          <text class="texte" x="270" y="216" font-size="13" text-anchor="middle">15</text>
          <text class="texte-doux" x="62" y="22" font-size="13">HMT (m)</text>
          <text class="texte-doux" x="350" y="234" font-size="13" text-anchor="end">Débit (m³/h)</text>
        </svg>`,
      caption: 'Pour 12 m³/h, on monte jusqu\'au segment AB, puis on rejoint l\'axe vertical : la HMT vaut environ 33,6 m.'
    },
    definitions: [
      { term: 'Abscisse et ordonnée', def: 'L\'abscisse $x$ se lit sur l\'axe horizontal, l\'ordonnée $y$ sur l\'axe vertical. Un point s\'écrit toujours dans cet ordre : $(x\\,;\\,y)$.' },
      { term: 'Graduation', def: 'Écart entre deux traits voisins d\'un axe. À l\'œil, on admet souvent une incertitude de lecture d\'une demi-graduation, en plus ou en moins.' },
      { term: 'Pente', def: 'Variation de $y$ quand $x$ augmente d\'une unité. Elle est négative si la droite descend. Son unité est celle de $y$ divisée par celle de $x$.' },
      { term: 'Interpolation linéaire', def: 'Estimation d\'une valeur entre deux points connus, en remplaçant la courbe par le segment qui les relie.' },
      { term: 'Extrapolation', def: 'Estimation d\'une valeur en dehors des points connus, en prolongeant la tendance. Elle est moins fiable qu\'une interpolation.' },
      { term: 'Point de fonctionnement', def: 'Intersection de la courbe de la pompe et de la courbe du réseau. C\'est le débit et la HMT que l\'installation atteint réellement.' },
      { term: 'Échelle logarithmique', def: 'Axe sur lequel une même distance représente une même multiplication, et non une même addition. De 1 à 10 et de 10 à 100, la distance est identique.' }
    ],
    formulas: [
      { tex: 'y = y_1 + \\dfrac{x - x_1}{x_2 - x_1} \\times (y_2 - y_1)', legende: 'Interpolation linéaire<br/>$(x_1\\,;\\,y_1)$ et $(x_2\\,;\\,y_2)$ : les deux points connus<br/>$x$ : valeur choisie entre $x_1$ et $x_2$<br/>$y$ : valeur estimée' },
      { tex: 'a = \\dfrac{y_2 - y_1}{x_2 - x_1}', legende: '$a$ : pente de la droite, dans l\'unité de $y$ divisée par celle de $x$' },
      { tex: 'y = a\\,x + b', legende: 'Équation d\'une droite<br/>$a$ : pente<br/>$b$ : valeur de $y$ quand $x = 0$. On la trouve avec un point connu : $b = y_1 - a\\,x_1$' },
      { tex: 'x_{\\text{milieu}} = \\sqrt{x_1 \\times x_2}', legende: 'Valeur située au milieu de deux graduations $x_1$ et $x_2$ d\'un axe logarithmique' }
    ],
    method: {
      title: 'Lire ou estimer une valeur sur un graphique',
      steps: [
        'Lire le nom et l\'unité de chaque axe, puis vérifier si l\'échelle est linéaire ou logarithmique.',
        'Calculer la valeur d\'une graduation sur chaque axe.',
        'Partir de la grandeur connue, rejoindre la courbe, puis aller à angle droit vers l\'autre axe.',
        'Si la valeur est entre deux points connus, calculer la part du chemin parcourue sur $x$, puis l\'appliquer à la variation de $y$.',
        'Vérifier que le résultat est compris entre les deux valeurs connues. Sinon, signaler l\'extrapolation.'
      ]
    },
    example: {
      statement: 'Le catalogue d\'une pompe donne une HMT de 38 m pour 10 m³/h et de 27 m pour 15 m³/h. L\'installation demande 12 m³/h.<br/><br/>Estimer la HMT disponible à ce débit, puis calculer la pente du segment et l\'expliquer.',
      steps: [
        'Part du chemin parcourue entre 10 et 15 m³/h :$$\\dfrac{12 - 10}{15 - 10} = \\dfrac{2}{5} = 0{,}4$$',
        'Variation de la HMT entre les deux points :$$27 - 38 = -11\\ \\text{m}$$',
        'HMT estimée :$$\\begin{aligned} \\text{HMT} &= 38 + 0{,}4 \\times (-11) \\\\[4pt] \\text{HMT} &= 38 - 4{,}4 \\\\[4pt] \\text{HMT} &= 33{,}6\\ \\text{m} \\end{aligned}$$',
        'Pente du segment :$$a = \\dfrac{27 - 38}{15 - 10} = -2{,}2$$Entre ces deux points, la pompe perd environ 2,2 m de HMT quand le débit augmente de 1 m³/h.'
      ],
      answer: 'Pour 12 m³/h, la pompe fournit environ 33,6 m. Cette valeur est bien comprise entre 27 m et 38 m.'
    },
    piege: '<strong>Oublier la valeur de départ.</strong> Dans l\'exemple, $0{,}4 \\times (-11) = -4{,}4$ m est une variation, pas une HMT. Il faut l\'ajouter aux 38 m du premier point.<br/><br/>Le même réflexe évite un autre piège : lire un axe logarithmique comme un axe linéaire. Entre 10 et 100, le milieu ne vaut pas 55 mais environ 31,6.',
    recap: [
      'Avant toute lecture, on vérifie les grandeurs, les unités et le type d\'échelle des deux axes.',
      'On interpole entre deux points connus : la part du chemin sur $x$ est la même que sur $y$.',
      'En dehors des points connus, on extrapole : le résultat est une estimation à signaler.',
      'La pente a une unité et un signe. Une pente négative indique une grandeur qui diminue.',
      'Le point de fonctionnement d\'une pompe est l\'intersection de sa courbe et de celle du réseau.'
    ]
  },

  quiz: [
    {
      q: 'Une pompe donne 42 m pour 8 m³/h et 34 m pour 12 m³/h. Quelle HMT estimes-tu pour 10 m³/h ?',
      options: ['4 m', '38 m', '40 m', '46 m'],
      answer: 1,
      correction: '10 est au milieu de 8 et 12. La HMT est donc au milieu de 42 et 34 :$$42 + 0{,}5 \\times (34 - 42) = 38\\ \\text{m}$$La valeur 4 m est seulement la baisse, et 46 m vient d\'une baisse ajoutée au lieu d\'être retirée.'
    },
    {
      q: 'Tu cherches sur une courbe de pompe la HMT disponible pour un débit de 12 m³/h. Par où commences-tu la lecture ?',
      options: ['Par l\'axe des HMT, au niveau de 12', 'Par le point le plus haut de la courbe', 'Par l\'axe des débits, au niveau de 12', 'Par l\'intersection des deux axes'],
      answer: 2,
      correction: 'On part toujours de la grandeur connue, ici le débit. On monte jusqu\'à la courbe, puis on va vers l\'axe des HMT. Chercher 12 sur l\'axe vertical revient à confondre les deux grandeurs.'
    },
    {
      q: 'La perte de charge d\'un filtre vaut 5 kPa pour 2 m³/h et 17 kPa pour 8 m³/h. Quelle est la pente du segment entre ces deux points ?',
      options: ['0,5 kPa par m³/h', '12 kPa par m³/h', '2,1 kPa par m³/h', '2 kPa par m³/h'],
      answer: 3,
      correction: 'On divise la variation de $y$ par celle de $x$ :$$a = \\dfrac{17 - 5}{8 - 2} = \\dfrac{12}{6} = 2$$La valeur 0,5 vient du rapport inversé. La valeur 2,1 vient de $\\dfrac{17}{8}$, qui oublie le premier point.'
    },
    {
      q: 'Le niveau d\'une cuve passe de 45 cm à 21 cm entre la 3ᵉ et la 9ᵉ minute, de façon régulière. Quelle est la pente de la droite ?',
      options: ['−4 cm/min', '4 cm/min', '−24 cm/min', '−0,25 cm/min'],
      answer: 0,
      correction: 'Calcul de la pente :$$a = \\dfrac{21 - 45}{9 - 3} = \\dfrac{-24}{6} = -4\\ \\text{cm/min}$$Le signe négatif indique que le niveau baisse. La valeur −24 est la baisse totale en 6 minutes.'
    },
    {
      q: 'Le catalogue d\'une pompe s\'arrête à 20 m³/h. Un collègue prolonge la courbe au crayon pour lire la HMT à 24 m³/h. Que faut-il faire de cette valeur ?',
      options: [
        'L\'utiliser telle quelle, car la courbe est régulière',
        'La signaler comme extrapolée et consulter le fabricant',
        'La diviser par deux pour prendre une marge',
        'L\'arrondir à la graduation la plus proche'
      ],
      answer: 1,
      correction: 'Hors de la plage du catalogue, le comportement de la pompe peut changer, par exemple avec l\'apparition de la cavitation. Une division par deux ou un arrondi ne rend pas la valeur plus fiable.'
    },
    {
      q: 'Sur un graphique, une droite passe par les points (5 ; 12) et (15 ; 32). En la prolongeant, quelle valeur obtient-on pour $x = 25$ ?',
      options: ['62', '42', '52', '53,3'],
      answer: 2,
      correction: 'La pente vaut $\\dfrac{32 - 12}{15 - 5} = 2$. Depuis le point (15 ; 32), on avance de 10 :$$32 + 2 \\times 10 = 52$$La valeur 53,3 vient d\'une règle de trois. Elle ne s\'applique pas ici, car la droite ne passe pas par l\'origine.'
    },
    {
      q: 'Un manomètre est gradué de 0 à 100 kPa avec 10 divisions. Quelle incertitude de lecture retient-on si l\'on prend une demi-graduation ?',
      options: ['± 0,5 kPa', '± 1 kPa', '± 10 kPa', '± 5 kPa'],
      answer: 3,
      correction: 'Une division vaut $\\dfrac{100}{10} = 10$ kPa. Une demi-graduation vaut donc 5 kPa. La valeur 0,5 vient de l\'oubli de la conversion des divisions en kilopascals.'
    },
    {
      q: 'Où se lit le point de fonctionnement d\'une pompe installée sur un réseau ?',
      options: [
        'À l\'intersection des courbes de la pompe et du réseau',
        'Au point où la courbe de la pompe coupe l\'axe des débits',
        'Au sommet de la courbe de la pompe, à débit nul',
        'Au point où le rendement de la pompe est maximal'
      ],
      answer: 0,
      correction: 'La pompe fournit exactement la HMT que le réseau consomme : les deux courbes se croisent. Le point de rendement maximal est souhaitable, mais rien n\'oblige l\'installation à fonctionner à cet endroit.'
    },
    {
      q: 'Un axe logarithmique va de 1 à 1 000. Quelle valeur se trouve exactement au milieu de l\'axe ?',
      options: ['Environ 500', 'Exactement 100', 'Environ 31,6', 'Exactement 333'],
      answer: 2,
      correction: 'Sur un axe logarithmique, le milieu est tel que le rapport soit le même de chaque côté :$$\\sqrt{1 \\times 1000} \\approx 31{,}6$$La valeur 500 est la lecture d\'un axe linéaire.'
    },
    {
      q: 'Sur le diagramme d\'un fluide frigorigène, la distance entre 1 et 2 bar est la même qu\'entre 10 et 20 bar. Que peut-on en déduire pour l\'axe des pressions ?',
      options: ['Il est gradué en pressions relatives', 'Son échelle est logarithmique', 'Son échelle est linéaire', 'Il est gradué en degrés Celsius'],
      answer: 1,
      correction: 'Une même distance y représente un même rapport, ici une multiplication par 2 : c\'est une échelle logarithmique. Sur un axe linéaire, l\'écart de 10 à 20 bar serait dix fois plus long que celui de 1 à 2 bar.'
    },
    {
      q: 'Sur un graphique où les deux axes sont logarithmiques, les points de mesure sont alignés. Quel type de loi relie les deux grandeurs ?',
      options: ['$y = a\\,x + b$', '$y = a \\times e^{bx}$', '$y = b - a\\,x$', '$y = a \\times x^n$'],
      answer: 3,
      correction: 'Avec deux axes logarithmiques, une droite traduit une loi puissance. Par exemple, une perte de charge proportionnelle au carré du débit donne une droite. Une loi exponentielle donne une droite quand seul l\'axe vertical est logarithmique.'
    },
    {
      q: 'Une pompe donne 44 m pour 6 m³/h et 32 m pour 9 m³/h. Quelle HMT estimes-tu pour 7 m³/h ?',
      options: ['40 m', '38 m', '36 m', '48 m'],
      answer: 0,
      correction: '7 est au tiers du chemin entre 6 et 9 :$$44 + \\dfrac{1}{3} \\times (32 - 44) = 40\\ \\text{m}$$La valeur 38 m correspond au milieu, et 36 m aux deux tiers du chemin.'
    },
    {
      q: 'Un capteur délivre 2 V pour 1 bar et 8 V pour 4 bar, avec une réponse linéaire. Quelle pression correspond à 5 V ?',
      options: ['2 bar', '3 bar', '2,5 bar', '3,5 bar'],
      answer: 2,
      correction: '5 V est au milieu de 2 V et 8 V. La pression est donc au milieu de 1 bar et 4 bar :$$1 + 0{,}5 \\times (4 - 1) = 2{,}5\\ \\text{bar}$$La valeur 1,5 bar trouvée en chemin est l\'augmentation : il faut l\'ajouter à la valeur de départ.'
    }
  ],

  exercices: [
    {
      titre: 'Hauteur manométrique entre deux points du catalogue',
      source: null,
      generate() {
        const cas = pick([
          { qui: 'Léa remplace le circulateur d\'un immeuble de logements', q1: 5, q2: 10, h1: [9, 12], b: [3, 5] },
          { qui: 'Mehdi choisit une pompe pour le réseau de chauffage d\'un lycée', q1: 20, q2: 30, h1: [16, 22], b: [4, 7] },
          { qui: 'Claire vérifie la pompe d\'eau glacée d\'un hôtel', q1: 30, q2: 50, h1: [20, 28], b: [5, 9] }
        ]);
        const h1 = rand(cas.h1[0], cas.h1[1]), h2 = h1 - rand(cas.b[0], cas.b[1]);
        const part = pick([0.2, 0.3, 0.4, 0.6, 0.7, 0.8]);
        const q = parseFloat((cas.q1 + part * (cas.q2 - cas.q1)).toFixed(1));
        const h = parseFloat((h1 + part * (h2 - h1)).toFixed(1));
        return {
          statement: `${cas.qui}. Le catalogue indique une HMT de ${h1} m pour un débit de ${cas.q1} m³/h, et de ${h2} m pour ${cas.q2} m³/h. L'installation a besoin de ${nb(q)} m³/h, un débit qui n'est pas dans le tableau.<br/><br/><strong>Par interpolation linéaire, quelle HMT la pompe fournit-elle à ce débit, en m, arrondie au dixième ?</strong>`,
          answer: h, tolerance: 0.1, unit: 'm',
          pieges: [h1 - part * (h2 - h1), h2 - part * (h2 - h1), part * (h1 - h2)],
          hint: `Calcule d'abord quelle part du chemin on a parcourue entre ${cas.q1} et ${cas.q2} m³/h. Applique la même part à la baisse de HMT, puis repars de ${h1} m.`,
          solution: [
            `Part du chemin parcourue sur l'axe des débits :$$\\dfrac{${fr(q)} - ${cas.q1}}{${cas.q2} - ${cas.q1}} = ${fr(part)}$$`,
            `Variation de la HMT entre les deux points :$$${h2} - ${h1} = ${h2 - h1}\\ \\text{m}$$`,
            `HMT estimée :$$\\begin{aligned} \\text{HMT} &= ${h1} + ${fr(part)} \\times (${h2 - h1}) \\\\[4pt] \\text{HMT} &= ${fr(h)}\\ \\text{m} \\end{aligned}$$`,
            `Vérification : le résultat est bien compris entre ${h2} m et ${h1} m.`
          ]
        };
      }
    },
    {
      titre: 'Pente d\'une droite de suivi',
      source: null,
      generate() {
        const cas = pick([
          { lieu: 'd\'une école', a: [6, 12], y: [70, 110] },
          { lieu: 'd\'un gymnase', a: [3, 5], y: [40, 60] },
          { lieu: 'd\'une petite mairie', a: [1.2, 2.5], y: [18, 28] }
        ]);
        const x1 = rand(-4, 1), dx = pick([5, 8, 10]), x2 = x1 + dx;
        const a = -randFloat(cas.a[0], cas.a[1], 1);
        const y2 = parseFloat((rand(cas.y[0], cas.y[1]) * 0.4).toFixed(1)), y1 = parseFloat((y2 - a * dx).toFixed(1));
        const dy = parseFloat((y2 - y1).toFixed(1));
        return {
          statement: `Le gestionnaire ${cas.lieu} suit la puissance de chauffage en fonction de la température extérieure. Les points sont presque alignés. Sur la droite, il lit ${nb(y1)} kW pour ${nb(x1)} °C et ${nb(y2)} kW pour ${x2} °C.<br/><br/>La pente lui indique comment la puissance change quand il fait 1 °C de plus dehors.<br/><br/><strong>Quelle est la pente de cette droite, en kW/°C, arrondie au dixième ?</strong> N'oublie pas le signe.`,
          answer: a, tolerance: 0.05, unit: 'kW/°C',
          pieges: [-a, dx / dy, dy],
          hint: 'Divise la variation de puissance par la variation de température, dans le même ordre : deuxième point moins premier point.',
          solution: [
            `Variation de puissance :$$${fr(y2)} - ${fr(y1)} = ${fr(dy)}\\ \\text{kW}$$`,
            `Variation de température :$$${x2} - ${x1 < 0 ? '(' + x1 + ')' : x1} = ${dx}\\ \\text{°C}$$`,
            `Pente :$$a = \\dfrac{${fr(dy)}}{${dx}} = ${fr(a)}\\ \\text{kW/°C}$$`,
            'La pente est négative : plus il fait doux dehors, moins il faut de puissance.'
          ]
        };
      }
    },
    {
      titre: 'Prolonger une droite jusqu\'au grand froid',
      source: null,
      generate() {
        const cas = pick([
          { lieu: 'd\'une maison', a: [0.3, 0.5], base: [2, 3], d: 1 },
          { lieu: 'd\'un petit immeuble', a: [2, 4], base: [14, 22], d: 1 },
          { lieu: 'd\'une crèche', a: [1, 1.8], base: [8, 12], d: 1 }
        ]);
        const x1 = rand(1, 3), x2 = x1 + pick([5, 6, 8]), xe = -rand(5, 9);
        const a = randFloat(cas.a[0], cas.a[1], 1);
        const y2 = rand(cas.base[0], cas.base[1]), y1 = parseFloat((y2 + a * (x2 - x1)).toFixed(1));
        const ye = parseFloat((y1 + a * (x1 - xe)).toFixed(1));
        const dy = parseFloat((y1 - y2).toFixed(1));
        return {
          statement: `Pour choisir le générateur ${cas.lieu}, Sofia a relevé la puissance de chauffage pendant l'automne : ${y2} kW à ${x2} °C dehors, puis ${nb(y1)} kW à ${x1} °C. Elle suppose que la puissance suit une droite.<br/><br/>Le générateur doit suffire par grand froid, à ${nb(xe)} °C. Cette température est hors de la plage mesurée : Sofia extrapole.<br/><br/><strong>Quelle puissance prévoit-elle à ${nb(xe)} °C, en kW, arrondie au dixième ?</strong>`,
          answer: ye, tolerance: Math.max(0.1, 0.01 * ye), unit: 'kW',
          pieges: [y1 + a * (-xe - x1), y1 - a * (x1 - xe), a * (x1 - xe), y2 + a * (x1 - xe)],
          hint: `Cherche d'abord de combien la puissance augmente quand la température baisse de 1 °C. Compte ensuite les degrés entre ${x1} °C et ${nb(xe)} °C.`,
          solution: [
            `Augmentation de puissance pour 1 °C de moins :$$\\dfrac{${fr(y1)} - ${y2}}{${x2} - ${x1}} = \\dfrac{${fr(dy)}}{${x2 - x1}} = ${fr(a)}\\ \\text{kW/°C}$$`,
            `Écart entre la dernière mesure et le grand froid :$$${x1} - (${xe}) = ${x1 - xe}\\ \\text{°C}$$`,
            `Puissance prévue :$$\\begin{aligned} P &= ${fr(y1)} + ${fr(a)} \\times ${x1 - xe} \\\\[4pt] P &= ${fr(ye)}\\ \\text{kW} \\end{aligned}$$`,
            'Cette valeur est extrapolée : il faut l\'annoncer comme une estimation et la comparer à un calcul de déperditions.'
          ]
        };
      }
    },
    {
      titre: 'Incertitude de lecture d\'un appareil à aiguille',
      source: null,
      generate() {
        const cas = pick([
          { t: 'un manomètre sur le départ d\'une chaufferie', u: 'kPa', g: [[400, 20], [600, 30], [250, 25], [1000, 50], [600, 20], [400, 40], [1000, 20]] },
          { t: 'un thermomètre à cadran sur un ballon d\'eau chaude', u: '°C', g: [[120, 60], [120, 24], [100, 50], [160, 40], [100, 20], [160, 80], [120, 12]] },
          { t: 'un débitmètre à aiguille sur une boucle d\'eau glacée', u: 'L/min', g: [[60, 30], [100, 20], [200, 40], [300, 30], [150, 30], [200, 20], [300, 60]] }
        ]);
        const [max, n] = pick(cas.g), grad = max / n, inc = grad / 2;
        return {
          statement: `Pendant une visite d'entretien, Hugo lit ${cas.t}. L'échelle va de 0 à ${nb(max)} ${cas.u} et compte ${n} divisions égales. Il doit noter sa mesure avec son incertitude.<br/><br/>Le carnet de l'entreprise demande de prendre une demi-division comme incertitude de lecture.<br/><br/><strong>Quelle est cette incertitude, en ${cas.u} ?</strong>`,
          answer: inc, tolerance: 0.02 * inc, unit: cas.u,
          pieges: [grad, 0.5 * n, max / 2].filter(p => Math.abs(p - inc) > 0.05 * inc),
          hint: 'Commence par la valeur d\'une seule division : l\'étendue de l\'échelle divisée par le nombre de divisions.',
          solution: [
            `Valeur d'une division :$$\\dfrac{${max}}{${n}} = ${fr(grad)}\\ \\text{${cas.u}}$$`,
            `Incertitude d'une demi-division :$$\\dfrac{${fr(grad)}}{2} = ${fr(inc)}\\ \\text{${cas.u}}$$`
          ]
        };
      }
    },
    {
      titre: 'Lire un axe logarithmique',
      type: 'libre',
      source: null,
      enonce: 'Un abaque de pertes de charge utilise deux axes logarithmiques. Sur l\'axe des débits, les graduations 10 et 100 L/min sont distantes de 60 mm. Nora veut lire un débit repéré par un point situé à 30 mm après la graduation 10.<br/><br/>Sur le même abaque, une droite passe par les points (2 L/min ; 8 Pa) et (20 L/min ; 800 Pa).<br/><br/><strong>1. Quelle valeur lit-on au point situé à 30 mm ?<br/>2. Pourquoi la réponse 55 L/min n\'est-elle pas juste ?<br/>3. Par combien la perte de charge est-elle multipliée quand le débit est multiplié par 10 ? En déduire l\'exposant $n$ de la loi $\\Delta p = a \\times q^n$.</strong>',
      figure: {
        svg: `
        <svg viewBox="0 0 360 110" role="img" aria-labelledby="pgr-t2 pgr-d2">
          <title id="pgr-t2">Axe logarithmique des débits de 10 à 100</title>
          <desc id="pgr-d2">Un axe horizontal gradué de 10 à 100 L/min. Les graduations 20, 30, 50 et 100 se resserrent vers la droite. Un point est placé au milieu, à 30 mm de la graduation 10.</desc>
          <path class="axe" d="M30 60H340"/>
          <path class="axe" d="M30 52V68M330 52V68M120.300 55V65M173.100 55V65M210.600 55V65M239.700 55V65M263.400 55V65M283.500 55V65M300.900 55V65M316.300 55V65"/>
          <path class="pointille" d="M30 34H176"/>
          <circle class="point" cx="180" cy="60" r="5"/>
          <text class="accent" x="103" y="26" font-size="13" text-anchor="middle">30 mm</text>
          <text class="accent" x="190" y="48" font-size="13">débit cherché</text>
          <text class="texte" x="30" y="86" font-size="13" text-anchor="middle">10</text>
          <text class="texte" x="120" y="86" font-size="13" text-anchor="middle">20</text>
          <text class="texte" x="240" y="86" font-size="13" text-anchor="middle">50</text>
          <text class="texte" x="330" y="86" font-size="13" text-anchor="middle">100</text>
          <text class="texte-doux" x="350" y="106" font-size="13" text-anchor="end">Débit (L/min)</text>
        </svg>`,
        caption: 'Sur un axe logarithmique, les graduations 20, 30, 40… se resserrent en approchant de 100.'
      },
      correction: [
        '<strong>1.</strong> Le point est au milieu des graduations 10 et 100. On prend la racine carrée du produit :$$\\begin{aligned} q &= \\sqrt{10 \\times 100} \\\\[4pt] q &= \\sqrt{1000} \\approx 31{,}6\\ \\text{L/min} \\end{aligned}$$',
        '<strong>2.</strong> 55 est la moyenne de 10 et 100. Elle serait au milieu d\'un axe linéaire, où une distance représente une différence.<br/><br/>Sur un axe logarithmique, une distance représente un rapport. Le rapport est bien le même de chaque côté de 31,6 : $\\dfrac{31{,}6}{10} \\approx 3{,}16$ et $\\dfrac{100}{31{,}6} \\approx 3{,}16$.',
        '<strong>3.</strong> Le débit passe de 2 à 20 L/min : il est multiplié par 10. La perte de charge passe de 8 à 800 Pa :$$\\dfrac{800}{8} = 100$$Elle est multipliée par 100, c\'est-à-dire par $10^2$. L\'exposant est donc $n = 2$ : la perte de charge est proportionnelle au carré du débit.'
      ]
    }
  ],

  probleme: {
    context: 'Un surpresseur alimente en eau les étages d\'un immeuble. Le catalogue donne six points de la courbe de la pompe : 52 m à débit nul, 50 m pour 2 m³/h, 46 m pour 4 m³/h, 39 m pour 6 m³/h, 29 m pour 8 m³/h et 14 m pour 10 m³/h.<br/><br/>La hauteur que le réseau demande suit la loi $H = 0{,}3 \\times q^2 + 5$, avec $q$ en m³/h et $H$ en mètres. Le technicien veut connaître le débit que l\'installation atteindra.',
    figure: {
      svg: `
        <svg viewBox="0 0 360 240" role="img" aria-labelledby="pgr-t3 pgr-d3">
          <title id="pgr-t3">Courbe de la pompe et courbe du réseau</title>
          <desc id="pgr-d3">En abscisse le débit de 0 à 10 m³/h, en ordonnée la hauteur. La courbe de la pompe descend de 52 à 14 mètres. La courbe du réseau monte de 5 à 35 mètres. Elles se croisent au point F, entre 8 et 10 m³/h.</desc>
          <path class="axe" d="M45 20V200H350"/>
          <path class="axe" d="M101 196V204M157 196V204M213 196V204M269 196V204M325 196V204M41 140H49M41 80H49"/>
          <path class="trait" d="M45 44L101 50L157 62L213 83L269 113L325 158"/>
          <path class="froid" d="M45 185Q185 185 325 95"/>
          <circle class="point" cx="45" cy="44" r="3.500"/><circle class="point" cx="101" cy="50" r="3.500"/><circle class="point" cx="157" cy="62" r="3.500"/><circle class="point" cx="213" cy="83" r="3.500"/><circle class="point" cx="269" cy="113" r="3.500"/><circle class="point" cx="325" cy="158" r="3.500"/>
          <text class="texte" x="112" y="42" font-size="13">Pompe</text>
          <text class="texte" x="100" y="164" font-size="13">Réseau</text>
          <text class="accent" x="286" y="107" font-size="13" text-anchor="middle">F</text>
          <text class="texte" x="36" y="144" font-size="13" text-anchor="end">20</text>
          <text class="texte" x="36" y="84" font-size="13" text-anchor="end">40</text>
          <text class="texte" x="45" y="218" font-size="13" text-anchor="middle">0</text>
          <text class="texte" x="101" y="218" font-size="13" text-anchor="middle">2</text>
          <text class="texte" x="157" y="218" font-size="13" text-anchor="middle">4</text>
          <text class="texte" x="213" y="218" font-size="13" text-anchor="middle">6</text>
          <text class="texte" x="269" y="218" font-size="13" text-anchor="middle">8</text>
          <text class="texte" x="325" y="218" font-size="13" text-anchor="middle">10</text>
          <text class="texte-doux" x="52" y="22" font-size="13">Hauteur (m)</text>
          <text class="texte-doux" x="350" y="236" font-size="13" text-anchor="end">Débit (m³/h)</text>
        </svg>`,
      caption: 'Les six points de la pompe et la courbe du réseau. Le point de fonctionnement F est à leur croisement.'
    },
    tasks: [
      'Calculer la hauteur demandée par le réseau pour 6, 8 et 10 m³/h.',
      'Comparer la pompe et le réseau à 8 puis à 10 m³/h. Entre quels débits se trouve le point de fonctionnement ?',
      'En remplaçant les deux courbes par des segments entre 8 et 10 m³/h, estimer le débit et la hauteur de fonctionnement.',
      'Le cahier des charges demande au moins 30 m à la pompe pour un débit de 7 m³/h. La pompe convient-elle ?'
    ],
    solutions: [
      'On remplace $q$ dans la formule :$$\\begin{aligned} H(6) &= 0{,}3 \\times 6^2 + 5 = 15{,}8\\ \\text{m} \\\\[4pt] H(8) &= 0{,}3 \\times 8^2 + 5 = 24{,}2\\ \\text{m} \\\\[4pt] H(10) &= 0{,}3 \\times 10^2 + 5 = 35\\ \\text{m} \\end{aligned}$$',
      'À 8 m³/h, la pompe fournit 29 m et le réseau demande 24,2 m. La pompe a encore une réserve de 4,8 m.<br/><br/>À 10 m³/h, la pompe fournit 14 m et le réseau demande 35 m. Il manque 21 m.<br/><br/>Les deux courbes se croisent donc entre 8 et 10 m³/h.',
      'Quand le débit augmente de 1 m³/h, la pompe perd :$$\\dfrac{29 - 14}{10 - 8} = 7{,}5\\ \\text{m}$$Dans le même temps, le réseau demande en plus :$$\\dfrac{35 - 24{,}2}{10 - 8} = 5{,}4\\ \\text{m}$$L\'écart de 4,8 m se réduit donc de $7{,}5 + 5{,}4 = 12{,}9$ m pour chaque m³/h ajouté :$$q = 8 + \\dfrac{4{,}8}{12{,}9} \\approx 8{,}37\\ \\text{m}^3\\text{/h}$$Hauteur au même point, lue sur la pompe :$$H = 29 - 7{,}5 \\times 0{,}37 \\approx 26{,}2\\ \\text{m}$$',
      '7 m³/h est au milieu de 6 et 8 m³/h. La HMT est donc au milieu de 39 et 29 m :$$39 + 0{,}5 \\times (29 - 39) = 34\\ \\text{m}$$La pompe fournit 34 m, soit plus que les 30 m demandés : elle convient.'
    ],
    finalAnswer: 'L\'installation fonctionnera vers 8,4 m³/h et 26,2 m. La pompe convient : à 7 m³/h, elle fournit 34 m pour 30 m demandés.'
  }
});
