/* =========================================================
   Spark Learning – data/bts-prep/bts-prep-trigonometrie.js
   Remise à niveau : trigonométrie du triangle et signaux sinusoïdaux
   ========================================================= */

window.MODULES.push({
  id: 'bts-prep-trigonometrie',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Trigonométrie',
  subtitle: 'Sinus, cosinus et tangente, des pentes aux signaux alternatifs',
  keywords: ['Sinus', 'Cosinus', 'Tangente', 'Triangle rectangle', 'Pente', 'Radian', 'Déphasage', 'Pulsation'],

  cours: {
    intro: 'Une évacuation d\'eaux usées doit descendre de 2 cm par mètre. Une gaine doit contourner une poutre en montant à 30°. Un panneau solaire est incliné à 35° sur un toit.<br/><br/>Dans chaque cas, on connaît un angle et une longueur, et il en manque une autre. La trigonométrie permet de la calculer sans la mesurer.',
    principe: 'Dans un triangle rectangle, fixe un angle $\\theta$, autre que l\'angle droit. Si tu agrandis le triangle sans changer cet angle, toutes les longueurs grandissent dans la même proportion. <strong>Le rapport entre deux côtés ne dépend donc que de l\'angle.</strong><br/><br/>Ces rapports ont un nom : <strong>sinus</strong>, <strong>cosinus</strong> et <strong>tangente</strong>. La calculatrice les connaît pour tous les angles.<br/><br/>Pour choisir le bon, il suffit de nommer les côtés depuis l\'angle. Le côté <strong>opposé</strong> est en face de l\'angle. Le côté <strong>adjacent</strong> le touche. L\'<strong>hypoténuse</strong> est en face de l\'angle droit : c\'est toujours le plus long.<br/><br/>Une pente en pourcentage est une tangente : 2 % signifie 2 m de hauteur pour 100 m à l\'horizontale.',
    diagram: {
      title: 'Nommer les côtés depuis l\'angle',
      svg: `
        <svg viewBox="0 0 360 220" role="img" aria-labelledby="ptr-t ptr-d">
          <title id="ptr-t">Triangle rectangle et noms des côtés</title>
          <desc id="ptr-d">Un triangle rectangle dont l'angle droit est en bas à droite. L'angle θ est en bas à gauche. Le côté horizontal est l'adjacent, le côté vertical est l'opposé et le côté incliné est l'hypoténuse.</desc>
          <path class="trait" d="M30 180H290V40Z"/>
          <path class="axe" d="M278 180V168H290"/>
          <path class="chaud" d="M76 180A46 46 0 0 0 70.500 158.200"/>
          <text class="accent" x="86" y="173" font-size="15">θ</text>
          <text class="texte" x="160" y="202" font-size="13" text-anchor="middle">adjacent</text>
          <text class="texte" x="298" y="114" font-size="13">opposé</text>
          <text class="texte" x="148" y="96" font-size="13" text-anchor="end">hypoténuse</text>
          <text class="texte-doux" x="270" y="162" font-size="13" text-anchor="end">angle droit</text>
        </svg>`,
      caption: 'L\'opposé est en face de l\'angle θ, l\'adjacent le touche, l\'hypoténuse est en face de l\'angle droit.'
    },
    definitions: [
      { term: 'Fonctions réciproques', def: 'Touches $\\arcsin$, $\\arccos$ et $\\arctan$, souvent notées $\\sin^{-1}$, $\\cos^{-1}$ et $\\tan^{-1}$ sur la calculatrice. Elles donnent l\'angle à partir du rapport de deux côtés.' },
      { term: 'Pente en pourcentage', def: 'Hauteur gagnée pour 100 de distance horizontale. Une pente de 100 % correspond à un angle de 45°, pas de 90°.' },
      { term: 'Radian', def: 'Autre unité d\'angle. Un tour complet vaut 360° ou $2\\pi$ radians, un angle droit vaut 90° ou $\\dfrac{\\pi}{2}$ radians.' },
      { term: 'Valeurs à connaître', def: '$\\sin 30^\\circ = \\cos 60^\\circ = 0{,}5$<br/>$\\sin 45^\\circ = \\cos 45^\\circ \\approx 0{,}707$<br/>$\\sin 60^\\circ = \\cos 30^\\circ \\approx 0{,}866$<br/>$\\tan 45^\\circ = 1$' },
      { term: 'Cercle trigonométrique', def: 'Cercle de rayon 1. Pour un angle $\\theta$ quelconque, le point du cercle a pour abscisse $\\cos\\theta$ et pour ordonnée $\\sin\\theta$. Il permet de dépasser 90°.' },
      { term: 'Pulsation $\\omega$', def: 'Vitesse à laquelle l\'angle d\'un signal sinusoïdal augmente, en radians par seconde. À 50 Hz, elle vaut environ 314 rad/s.' },
      { term: 'Déphasage $\\varphi$', def: 'Angle qui mesure le retard ou l\'avance d\'un signal sinusoïdal sur un autre de même fréquence, par exemple du courant sur la tension.' }
    ],
    formulas: [
      { tex: '\\sin\\theta = \\dfrac{\\text{opposé}}{\\text{hypoténuse}}', legende: 'À utiliser quand l\'hypoténuse et le côté opposé sont en jeu' },
      { tex: '\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypoténuse}}', legende: 'À utiliser quand l\'hypoténuse et le côté adjacent sont en jeu' },
      { tex: '\\tan\\theta = \\dfrac{\\text{opposé}}{\\text{adjacent}}', legende: 'À utiliser sans l\'hypoténuse. Pour une pente de $p$ %, $\\tan\\theta = \\dfrac{p}{100}$.<br/>Aide-mémoire pour les trois rapports : SOH, CAH, TOA.' },
      { tex: '\\cos^2\\theta + \\sin^2\\theta = 1', legende: 'Vraie pour tous les angles. C\'est le théorème de Pythagore dans un cercle de rayon 1.' },
      { tex: '\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\times \\dfrac{\\pi}{180}', legende: 'Conversion des degrés en radians' },
      { tex: '\\begin{aligned} u(t) &= U_{\\text{max}} \\times \\sin(\\omega t + \\varphi) \\\\[4pt] \\omega &= 2\\pi f \\end{aligned}', legende: '$u(t)$ : tension à l\'instant $t$ (V)<br/>$U_{\\text{max}}$ : valeur maximale (V)<br/>$\\omega$ : pulsation (rad/s)<br/>$f$ : fréquence (Hz)<br/>$\\varphi$ : phase à l\'origine (rad)' }
    ],
    method: {
      title: 'Trouver une longueur ou un angle dans un triangle rectangle',
      steps: [
        'Faire un croquis, repérer l\'angle droit, puis l\'angle connu ou cherché.',
        'Nommer les trois côtés depuis cet angle : opposé, adjacent, hypoténuse.',
        'Noter les deux côtés utiles, celui que l\'on connaît et celui que l\'on cherche, puis choisir sinus, cosinus ou tangente.',
        'Écrire la formule et isoler l\'inconnue. Pour un angle, utiliser la fonction réciproque.',
        'Vérifier que la calculatrice est en degrés et que l\'hypoténuse est bien le plus long côté.'
      ]
    },
    example: {
      statement: 'Une évacuation d\'eaux usées part d\'une salle de bains et rejoint une colonne située à 25 m à l\'horizontale. La pente demandée est de 2 %.<br/><br/>Calculer la dénivellation entre les deux extrémités, puis l\'angle de la conduite avec l\'horizontale.',
      steps: [
        'La distance horizontale est le côté adjacent, la dénivellation est le côté opposé. L\'hypoténuse n\'intervient pas : on utilise la tangente.$$\\tan\\theta = \\dfrac{h}{25} = 0{,}02$$',
        'Dénivellation :$$h = 25 \\times 0{,}02 = 0{,}5\\ \\text{m}$$',
        'Angle, avec la fonction réciproque :$$\\theta = \\arctan(0{,}02) \\approx 1{,}15^\\circ$$'
      ],
      answer: 'La conduite descend de 50 cm sur les 25 m. Elle fait un angle d\'environ 1,15° avec l\'horizontale : à l\'œil, elle paraît presque plate.'
    },
    piege: '<strong>Confondre une pente en pourcentage et un angle en degrés.</strong> Une pente de 5 % ne fait pas 5°, mais environ 2,86°. Une conduite posée à 5° aurait une pente de 8,7 %, presque le double.<br/><br/>L\'autre piège est le mode de la calculatrice. En mode radian, la touche sinus appliquée à 30 donne −0,988 au lieu de 0,5. Fais ce test avant chaque série de calculs.',
    recap: [
      'On nomme toujours les côtés depuis l\'angle choisi : opposé, adjacent, hypoténuse.',
      'Sinus et cosinus utilisent l\'hypoténuse ; la tangente s\'en passe.',
      'Une pente en pourcentage est une tangente, pas un angle.',
      'Pour trouver un angle, on utilise la fonction réciproque, avec la calculatrice en degrés.',
      'Un signal sinusoïdal a une pulsation $\\omega = 2\\pi f$. L\'angle y est en radians.'
    ]
  },

  quiz: [
    {
      q: 'Dans un triangle rectangle, à quel rapport le sinus d\'un angle est-il égal ?',
      options: ['Adjacent sur hypoténuse', 'Opposé sur adjacent', 'Opposé sur hypoténuse', 'Hypoténuse sur opposé'],
      answer: 2,
      correction: 'Le sinus compare le côté opposé à l\'hypoténuse. Le rapport de l\'adjacent sur l\'hypoténuse est le cosinus, et celui de l\'opposé sur l\'adjacent la tangente.'
    },
    {
      q: 'Une gaine droite de 6 m monte avec un angle de 10° par rapport à l\'horizontale. De quelle hauteur s\'élève-t-elle ?',
      options: ['1,0 m', '5,9 m', '0,6 m', '34,6 m'],
      answer: 0,
      correction: 'La gaine est l\'hypoténuse et la hauteur est le côté opposé : $6 \\times \\sin 10^\\circ \\approx 1{,}0$ m. La valeur 5,9 m, avec le cosinus, est la distance horizontale. La valeur 0,6 m confond 10° et 10 %.'
    },
    {
      q: 'Un toit s\'élève de 8 m pour une distance horizontale de 15 m. Quel calcul donne son angle avec l\'horizontale ?',
      options: ['$\\arcsin\\!\\left(\\dfrac{8}{15}\\right)$', '$\\arctan\\!\\left(\\dfrac{15}{8}\\right)$', '$\\arccos\\!\\left(\\dfrac{8}{15}\\right)$', '$\\arctan\\!\\left(\\dfrac{8}{15}\\right)$'],
      answer: 3,
      correction: '8 m est le côté opposé et 15 m le côté adjacent : c\'est une tangente, et l\'angle vaut environ 28,1°. L\'arcsinus conviendrait si 15 m était la longueur du rampant.'
    },
    {
      q: 'Karim affirme qu\'une canalisation posée à 5 % fait un angle de 5° avec l\'horizontale. Que faut-il lui répondre ?',
      options: [
        'C\'est exact, les deux valeurs sont toujours égales',
        'L\'angle est d\'environ 2,9°, car 5 % est une tangente',
        'L\'angle est de 4,5°, car 100 % correspond à 90°',
        'L\'angle est de 50°, car il faut multiplier par 10'
      ],
      answer: 1,
      correction: '$\\arctan(0{,}05) \\approx 2{,}86^\\circ$. Une pente de 100 % correspond à 45°, et non à 90° : hauteur et distance horizontale sont alors égales.'
    },
    {
      q: 'La calculatrice affiche −0,988 pour le sinus de 30. Que s\'est-il passé ?',
      options: [
        'Elle est réglée en radians au lieu de degrés',
        'Elle a calculé le cosinus au lieu du sinus',
        'Le sinus de 30° est réellement négatif',
        'Elle a donné l\'angle au lieu du rapport'
      ],
      answer: 0,
      correction: '$\\sin 30^\\circ = 0{,}5$. En mode radian, la machine calcule le sinus de 30 radians, soit plus de quatre tours et demi. Le cosinus de 30° donnerait 0,866.'
    },
    {
      q: 'Combien vaut $\\cos 60^\\circ$ ?',
      options: ['$0{,}866$', '$0{,}707$', '$0{,}5$', '$1{,}732$'],
      answer: 2,
      correction: '$\\cos 60^\\circ = \\sin 30^\\circ = 0{,}5$. La valeur 0,866 est le sinus de 60° et 1,732 sa tangente. Un cosinus ne dépasse jamais 1.'
    },
    {
      q: 'Une échelle de 5 m est posée contre un mur. Son pied est à 3 m du mur. Quel angle fait-elle avec le sol ?',
      options: ['37°', '59°', '31°', '53°'],
      answer: 3,
      correction: 'L\'échelle est l\'hypoténuse et les 3 m le côté adjacent : $\\arccos\\!\\left(\\dfrac{3}{5}\\right) \\approx 53^\\circ$. La valeur 37° vient du sinus. Les valeurs 31° et 59° viennent de la tangente, qui n\'utilise pas l\'hypoténuse.'
    },
    {
      q: 'Un câble tire avec une force de 500 N, inclinée de 30° par rapport à l\'horizontale. Quelle est la part horizontale de cette force ?',
      options: ['250 N', '433 N', '289 N', '577 N'],
      answer: 1,
      correction: 'La part horizontale est le côté adjacent : $500 \\times \\cos 30^\\circ \\approx 433$ N. La valeur 250 N est la part verticale. La valeur 577 N dépasse la force totale : c\'est impossible.'
    },
    {
      q: 'Combien de radians vaut un angle de 90° ?',
      options: ['$\\dfrac{\\pi}{2}$', '$\\pi$', '$2\\pi$', '$\\dfrac{\\pi}{4}$'],
      answer: 0,
      correction: '$90 \\times \\dfrac{\\pi}{180} = \\dfrac{\\pi}{2} \\approx 1{,}57$ rad. La valeur $\\pi$ correspond à un demi-tour et $2\\pi$ à un tour complet.'
    },
    {
      q: 'Quelle égalité est vraie pour n\'importe quel angle ?',
      options: ['$\\sin\\theta + \\cos\\theta = 1$', '$\\tan\\theta = \\sin\\theta + \\cos\\theta$', '$\\cos^2\\theta + \\sin^2\\theta = 1$', '$\\cos^2\\theta - \\sin^2\\theta = 1$'],
      answer: 2,
      correction: 'C\'est le théorème de Pythagore dans un cercle de rayon 1. Sans les carrés, l\'égalité est fausse : pour 45°, la somme vaut environ 1,41.'
    },
    {
      q: 'Le réseau électrique a une fréquence de 50 Hz. Quelle est la pulsation de la tension ?',
      options: ['50 rad/s', '157 rad/s', '628 rad/s', '314 rad/s'],
      answer: 3,
      correction: '$\\omega = 2\\pi \\times 50 \\approx 314$ rad/s. La valeur 157 vient de l\'oubli du facteur 2.'
    },
    {
      q: 'La plaque d\'un moteur de ventilateur indique $\\cos\\varphi = 0{,}8$. Quel est le déphasage entre la tension et le courant ?',
      options: ['80°', '37°', '53°', '0,6°'],
      answer: 1,
      correction: '$\\varphi = \\arccos(0{,}8) \\approx 37^\\circ$. La valeur 53° vient de l\'arcsinus, et 0,6 est l\'angle exprimé en radians.'
    },
    {
      q: 'Le cosinus d\'un angle est négatif et son sinus est positif. Dans quel intervalle se trouve cet angle ?',
      options: ['Entre 90° et 180°', 'Entre 0° et 90°', 'Entre 180° et 270°', 'Entre 270° et 360°'],
      answer: 0,
      correction: 'Sur le cercle, le cosinus est l\'abscisse et le sinus l\'ordonnée. Le point est donc à gauche et en haut, entre 90° et 180°. Entre 180° et 270°, les deux seraient négatifs.'
    }
  ],

  exercices: [
    {
      titre: 'Dénivellation d\'une conduite gravitaire',
      source: null,
      generate() {
        const cas = pick([
          { t: 'L\'évacuation des condensats d\'un climatiseur', l: [4, 12], p: [1, 2, 3] },
          { t: 'Le collecteur d\'eaux usées d\'un immeuble', l: [12, 30], p: [1, 1.5, 2, 3] },
          { t: 'La conduite d\'eaux pluviales d\'un parking', l: [30, 60], p: [1, 1.5, 2] }
        ]);
        const l = rand(cas.l[0], cas.l[1]), p = pick(cas.p), h = parseFloat((l * p).toFixed(1));
        return {
          statement: `${cas.t} parcourt ${l} m à l'horizontale. Le plan impose une pente de ${nb(p)} % pour que l'eau s'écoule seule. Avant de percer, le plombier doit savoir de combien l'arrivée sera plus basse que le départ.<br/><br/><strong>Quelle est la dénivellation entre les deux extrémités, en cm ?</strong>`,
          answer: h, tolerance: Math.max(0.2, 0.01 * h), unit: 'cm',
          pieges: [100 * l * Math.tan(p * Math.PI / 180), h / 100, h * 10],
          hint: `Une pente de ${nb(p)} % signifie ${nb(p)} m de hauteur pour 100 m à l'horizontale. Passe ensuite en centimètres.`,
          solution: [
            `La pente est le rapport de la hauteur sur la distance horizontale :$$\\tan\\theta = \\dfrac{h}{${l}} = \\dfrac{${fr(p)}}{100}$$`,
            `Dénivellation :$$h = ${l} \\times \\dfrac{${fr(p)}}{100} = ${fr(parseFloat((h / 100).toFixed(4)))}\\ \\text{m}$$`,
            `En centimètres :$$h = ${fr(h)}\\ \\text{cm}$$`
          ]
        };
      }
    },
    {
      titre: 'Angle d\'un toit ou d\'un conduit',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Avant de poser des capteurs solaires, Lina relève un versant de toit', h: [18, 45], d: [40, 60], u: 'L\'inclinaison sert à estimer l\'énergie reçue' },
          { t: 'Pour fabriquer deux coudes, Marc relève le passage d\'une gaine sous une poutre', h: [4, 9], d: [10, 18], u: 'L\'atelier a besoin de l\'angle de la partie inclinée' },
          { t: 'Un chauffagiste mesure une rampe par laquelle il veut descendre une chaudière', h: [8, 16], d: [40, 70], u: 'Le chariot a un angle maximal d\'utilisation' }
        ]);
        let h, d, a;
        do { h = rand(cas.h[0], cas.h[1]) / 10; d = rand(cas.d[0], cas.d[1]) / 10; a = parseFloat((Math.atan(h / d) * 180 / Math.PI).toFixed(1)); }
        while (Math.abs(Math.asin(h / d) * 180 / Math.PI - a) < 0.6 || Math.abs(100 * h / d - a) < 1 || Math.abs(90 - 2 * a) < 2);
        const r = parseFloat((h / d).toFixed(4));
        return {
          statement: `${cas.t}. La hauteur gagnée est de ${nb(h)} m pour une distance horizontale de ${nb(d)} m. ${cas.u}.<br/><br/><strong>Quel est l'angle avec l'horizontale, en degrés, arrondi au dixième ?</strong>`,
          answer: a, tolerance: 0.2, unit: '°',
          pieges: [Math.asin(h / d) * 180 / Math.PI, Math.atan(d / h) * 180 / Math.PI, 100 * h / d, Math.atan(h / d)],
          hint: 'Quels sont les deux côtés connus, vus depuis l\'angle cherché ? L\'hypoténuse n\'est pas donnée. Pense à la touche réciproque.',
          solution: [
            `La hauteur est le côté opposé, la distance horizontale le côté adjacent. On utilise la tangente :$$\\tan\\theta = \\dfrac{${fr(h)}}{${fr(d)}} \\approx ${fr(r, 4)}$$`,
            `On revient à l'angle avec la fonction réciproque :$$\\theta = \\arctan(${fr(r, 4)}) \\approx ${fr(a)}^\\circ$$`
          ]
        };
      }
    },
    {
      titre: 'Longueur d\'un tronçon incliné',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Une gaine doit passer d\'un faux plafond au suivant', h: [6, 18], g: 'gaine' },
          { t: 'Un tube de chauffage doit contourner une poutre', h: [3, 9], g: 'tube' },
          { t: 'Un conduit de fumée doit être décalé en hauteur dans un comble', h: [10, 25], g: 'conduit' }
        ]);
        const h = rand(cas.h[0], cas.h[1]) / 10, a = pick([30, 45, 60]);
        const s = parseFloat(Math.sin(a * Math.PI / 180).toFixed(3)), l = parseFloat((h / s).toFixed(2));
        const r = a * Math.PI / 180;
        return {
          statement: `${cas.t}. Le tronçon incliné doit s'élever de ${nb(h)} m, et les coudes disponibles donnent un angle de ${a}° avec l'horizontale. Sarah prépare la découpe et cherche la longueur droite du tronçon, sans compter les coudes.<br/><br/><strong>Quelle est la longueur du tronçon incliné, en m, arrondie au centième ?</strong>`,
          answer: l, tolerance: Math.max(0.01, 0.005 * l), unit: 'm',
          pieges: [h * Math.sin(r), h / Math.cos(r), h / Math.tan(r)].filter(p => Math.abs(p - l) > 0.02 * l),
          hint: 'Le tronçon est le plus long côté du triangle. La hauteur est en face de l\'angle.',
          solution: [
            `La hauteur est le côté opposé et le tronçon est l'hypoténuse. On utilise le sinus :$$\\sin ${a}^\\circ = \\dfrac{${fr(h)}}{L}$$`,
            `On isole la longueur :$$L = \\dfrac{${fr(h)}}{\\sin ${a}^\\circ} = \\dfrac{${fr(h)}}{${fr(s, 3)}} \\approx ${fr(l, 2)}\\ \\text{m}$$`,
            `Vérification : le tronçon est plus long que la hauteur de ${nb(h)} m, comme toute hypoténuse.`
          ]
        };
      }
    },
    {
      titre: 'Déphasage dans un moteur',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le moteur d\'un ventilateur d\'extraction', r: [30, 60] },
          { t: 'le moteur d\'un circulateur', r: [90, 180] },
          { t: 'la bobine d\'une électrovanne', r: [200, 400] }
        ]);
        let r, x, a;
        do { r = 5 * rand(cas.r[0] / 5, cas.r[1] / 5); x = 5 * Math.round(r * randFloat(0.4, 1.6, 2) / 5); a = parseFloat((Math.atan(x / r) * 180 / Math.PI).toFixed(1)); } while (Math.abs(45 - a) < 3);
        const z = Math.sqrt(r * r + x * x), t = parseFloat((x / r).toFixed(4));
        return {
          statement: `Une électricienne étudie ${cas.t}. Elle le représente par une résistance de ${r} Ω et une réactance de ${x} Ω. Ces deux valeurs sont les côtés de l'angle droit d'un triangle. L'angle entre la résistance et l'hypoténuse est le déphasage entre la tension et le courant.<br/><br/><strong>Quel est ce déphasage, en degrés, arrondi au dixième ?</strong>`,
          answer: a, tolerance: 0.2, unit: '°',
          pieges: [90 - a, a * Math.PI / 180],
          hint: 'Vue depuis l\'angle cherché, la résistance est le côté adjacent et la réactance le côté opposé.',
          solution: [
            `On connaît le côté opposé et le côté adjacent : on utilise la tangente.$$\\tan\\varphi = \\dfrac{${x}}{${r}} \\approx ${fr(t, 4)}$$`,
            `Déphasage :$$\\varphi = \\arctan(${fr(t, 4)}) \\approx ${fr(a)}^\\circ$$`,
            `Pour aller plus loin, l'hypoténuse est l'impédance :$$\\sqrt{${r}^2 + ${x}^2} \\approx ${z.toFixed(0)}\\ \\Omega$$`
          ]
        };
      }
    },
    {
      titre: 'Position d\'une pale de ventilateur',
      type: 'libre',
      source: null,
      enonce: 'Un technicien équilibre une roue de ventilateur. Il doit fixer une petite masse au bout d\'une pale, à 60 cm de l\'axe. La pale est arrêtée à 150° de l\'axe horizontal, comme sur le schéma. Il repère la position par ses coordonnées depuis le centre de la roue.<br/><br/><strong>1. Sans calcul, quels sont les signes du cosinus et du sinus de 150° ?<br/>2. Calcule l\'abscisse et l\'ordonnée du bout de la pale, en cm.<br/>3. Vérifie avec le théorème de Pythagore que la distance au centre est bien de 60 cm.</strong>',
      figure: {
        svg: `
        <svg viewBox="0 0 360 250" role="img" aria-labelledby="ptr-t2 ptr-d2">
          <title id="ptr-t2">Position de la pale sur un cercle</title>
          <desc id="ptr-d2">Un cercle centré sur deux axes perpendiculaires. La pale part du centre vers le haut et la gauche, à 150° de l'axe horizontal. Des pointillés montrent l'abscisse, à gauche du centre, et l'ordonnée, au-dessus.</desc>
          <path class="axe" d="M64 128H308M180 238V18"/>
          <circle class="trait-doux" cx="180" cy="128" r="96"/>
          <path class="trait" d="M180 128L96.900 80"/>
          <path class="pointille" d="M96.900 80V128M96.900 80H180"/>
          <path class="chaud" d="M214 128A34 34 0 0 0 150.600 111"/>
          <circle class="point" cx="96.900" cy="80" r="5"/>
          <text class="accent" x="210" y="100" font-size="13">150°</text>
          <text class="texte" x="88" y="70" font-size="13" text-anchor="end">pale</text>
          <text class="texte" x="284" y="146" font-size="13">0°</text>
          <text class="texte" x="188" y="24" font-size="13">90°</text>
          <text class="texte" x="78" y="146" font-size="13" text-anchor="end">180°</text>
          <text class="texte" x="188" y="240" font-size="13">270°</text>
          <text class="texte-doux" x="134" y="146" font-size="13" text-anchor="middle">abscisse</text>
        </svg>`,
        caption: 'Entre 90° et 180°, le point est à gauche de l\'axe vertical et au-dessus de l\'axe horizontal.'
      },
      correction: [
        '<strong>1.</strong> Le cosinus donne l\'abscisse : le point est à gauche, donc le cosinus est négatif.<br/><br/>Le sinus donne l\'ordonnée : le point est en haut, donc le sinus est positif.',
        '<strong>2.</strong> On multiplie par le rayon de 60 cm :$$\\begin{aligned} x &= 60 \\times \\cos 150^\\circ \\\\[4pt] x &= 60 \\times (-0{,}866) \\approx -52{,}0\\ \\text{cm} \\\\[8pt] y &= 60 \\times \\sin 150^\\circ \\\\[4pt] y &= 60 \\times 0{,}5 = 30\\ \\text{cm} \\end{aligned}$$',
        '<strong>3.</strong> Distance au centre :$$\\sqrt{(-52{,}0)^2 + 30^2} = \\sqrt{3604} \\approx 60\\ \\text{cm}$$La très petite différence vient de l\'arrondi de l\'abscisse.'
      ]
    },
    {
      titre: 'Tension et courant d\'un moteur',
      type: 'libre',
      source: null,
      enonce: 'Un analyseur affiche la tension et le courant d\'un petit moteur de ventilation. La tension s\'écrit $u(t) = 325 \\times \\sin(100\\pi t)$, en volts. Le courant s\'écrit $i(t) = 5{,}66 \\times \\sin\\!\\left(100\\pi t - \\dfrac{\\pi}{6}\\right)$, en ampères. Le temps est en secondes et les angles sont en radians.<br/><br/>Les valeurs efficaces sont de 230 V et 4 A. La puissance active se calcule avec $P = U \\times I \\times \\cos\\varphi$.<br/><br/><strong>1. Quelle est la fréquence de ces signaux, puis leur période en ms ?<br/>2. Quel est le déphasage en degrés ? Le courant est-il en avance ou en retard ?<br/>3. À quel instant après $t = 0$ le courant s\'annule-t-il pour la première fois ?<br/>4. Calcule la puissance active.</strong>',
      figure: {
        svg: `
        <svg viewBox="0 0 360 220" role="img" aria-labelledby="ptr-t3 ptr-d3">
          <title id="ptr-t3">Tension et courant déphasés</title>
          <desc id="ptr-d3">Deux sinusoïdes de même période, 20 millisecondes. Le courant, en bleu, passe par zéro un peu après la tension, en rouge : il est en retard.</desc>
          <path class="axe" d="M30 16V200M30 108H350"/>
          <path class="chaud" d="M30 108L34.7 99.6L39.3 91.4L44 83.3L48.7 75.5L53.3 68L58 61L62.7 54.5L67.3 48.5L72 43.3L76.7 38.7L81.3 34.9L86 31.9L90.7 29.7L95.3 28.4L100 28L104.7 28.4L109.3 29.7L114 31.9L118.7 34.9L123.3 38.7L128 43.3L132.7 48.5L137.3 54.5L142 61L146.7 68L151.3 75.5L156 83.3L160.7 91.4L165.3 99.6L170 108L174.7 116.4L179.3 124.6L184 132.7L188.7 140.5L193.3 148L198 155L202.7 161.5L207.3 167.5L212 172.7L216.7 177.3L221.3 181.1L226 184.1L230.7 186.3L235.3 187.6L240 188L244.7 187.6L249.3 186.3L254 184.1L258.7 181.1L263.3 177.3L268 172.7L272.7 167.5L277.3 161.5L282 155L286.7 148L291.3 140.5L296 132.7L300.7 124.6L305.3 116.4L310 108L314.7 99.6L319.3 91.4L324 83.3L328.7 75.5L333.3 68L338 61"/>
          <path class="froid" d="M30 134L34.7 129.2L39.3 124.1L44 118.8L48.7 113.4L53.3 108L58 102.6L62.7 97.2L67.3 91.9L72 86.8L76.7 82L81.3 77.4L86 73.2L90.7 69.4L95.3 65.9L100 63L104.7 60.5L109.3 58.5L114 57.1L118.7 56.3L123.3 56L128 56.3L132.7 57.1L137.3 58.5L142 60.5L146.7 63L151.3 65.9L156 69.4L160.7 73.2L165.3 77.4L170 82L174.7 86.8L179.3 91.9L184 97.2L188.7 102.6L193.3 108L198 113.4L202.7 118.8L207.3 124.1L212 129.2L216.7 134L221.3 138.6L226 142.8L230.7 146.6L235.3 150.1L240 153L244.7 155.5L249.3 157.5L254 158.9L258.7 159.7L263.3 160L268 159.7L272.7 158.9L277.3 157.5L282 155.5L286.7 153L291.3 150.1L296 146.6L300.7 142.8L305.3 138.6L310 134L314.7 129.2L319.3 124.1L324 118.8L328.7 113.4L333.3 108L338 102.6"/>
          <path class="axe" d="M170 104V112M310 104V112"/>
          <text class="texte" x="122" y="24" font-size="13">tension u</text>
          <text class="texte" x="136" y="136" font-size="13" text-anchor="middle">10 ms</text>
          <text class="texte" x="282" y="100" font-size="13" text-anchor="middle">20 ms</text>
          <text class="texte" x="276" y="184" font-size="13">courant i</text>
          <text class="texte-doux" x="350" y="216" font-size="13" text-anchor="end">Temps</text>
        </svg>`,
        caption: 'Les deux signaux ont la même période. Le courant passe par zéro après la tension.'
      },
      correction: [
        '<strong>1.</strong> La pulsation vaut $100\\pi$ rad/s :$$\\begin{aligned} f &= \\dfrac{\\omega}{2\\pi} = \\dfrac{100\\pi}{2\\pi} = 50\\ \\text{Hz} \\\\[8pt] T &= \\dfrac{1}{f} = \\dfrac{1}{50} = 0{,}02\\ \\text{s} \\end{aligned}$$La période est de 20 ms.',
        '<strong>2.</strong> On convertit $\\dfrac{\\pi}{6}$ en degrés :$$\\dfrac{\\pi}{6} \\times \\dfrac{180}{\\pi} = 30^\\circ$$Le signe moins indique que le courant est en retard de 30° sur la tension.',
        '<strong>3.</strong> Le sinus s\'annule quand son angle vaut zéro :$$\\begin{aligned} 100\\pi t - \\dfrac{\\pi}{6} &= 0 \\\\[8pt] t &= \\dfrac{1}{600} \\approx 0{,}00167\\ \\text{s} \\end{aligned}$$Le courant s\'annule après 1,67 ms. On retrouve ce résultat avec une proportion : 30° sur les 360° d\'une période de 20 ms.',
        '<strong>4.</strong> Puissance active :$$P = 230 \\times 4 \\times \\cos 30^\\circ \\approx 797\\ \\text{W}$$'
      ]
    }
  ],

  probleme: {
    context: 'Un capteur solaire thermique de 2 m² est posé sur un toit incliné à 30°. Un jour de printemps, le soleil est juste en face du toit, à 50° au-dessus de l\'horizon. Une surface placée bien face aux rayons recevrait 850 W/m².<br/><br/>Le capteur n\'est pas exactement face au soleil. Sa puissance reçue dépend de l\'angle $\\gamma$ entre les rayons et la perpendiculaire au capteur : $P = 850 \\times S \\times \\cos\\gamma$. L\'installateur veut comparer cette pose avec un capteur posé à plat.',
    figure: {
      svg: `
        <svg viewBox="0 0 360 230" role="img" aria-labelledby="ptr-t4 ptr-d4">
          <title id="ptr-t4">Capteur incliné et rayons du soleil</title>
          <desc id="ptr-d4">Un capteur est incliné de 30° sur l'horizontale et fait face au soleil, à droite. La perpendiculaire au capteur est en pointillé, à 60° de l'horizontale. Les rayons arrivent à 50° de l'horizontale. L'angle γ entre les deux est petit.</desc>
          <path class="axe" d="M30 190H345"/>
          <path class="trait" d="M61.400 90L234.600 190"/>
          <path class="pointille" d="M148 140L218 18.800M148 140H300"/>
          <path class="chaud" d="M244.4 25.1L151 136.4M159.2 132.7L151 136.4L153.2 127.7"/>
          <path class="axe" d="M190 140A42 42 0 0 0 175 107.800M192.600 190A42 42 0 0 1 198.200 169"/>
          <path class="chaud" d="M193 62.100A90 90 0 0 1 205.900 71.100"/>
          <text class="accent" x="196" y="122" font-size="13">50°</text>
          <text class="accent" x="184" y="184" font-size="13" text-anchor="end">30°</text>
          <text class="accent" x="202" y="60" font-size="13">γ</text>
          <text class="texte" x="246" y="44" font-size="13">rayons</text>
          <text class="texte" x="206" y="22" font-size="13" text-anchor="end">perpendiculaire</text>
          <text class="texte" x="92" y="140" font-size="13" text-anchor="end">capteur</text>
          <text class="texte-doux" x="345" y="210" font-size="13" text-anchor="end">horizontale</text>
        </svg>`,
      caption: 'La perpendiculaire au capteur et les rayons sont presque alignés : l\'angle γ est petit.'
    },
    tasks: [
      'Quel angle la perpendiculaire au capteur fait-elle avec l\'horizontale ? En déduire l\'angle $\\gamma$.',
      'Calculer la puissance reçue par le capteur incliné.',
      'Le rendement du capteur est de 0,72. Quelle puissance donne-t-il à l\'eau ?',
      'Calculer la puissance reçue par le même capteur posé à plat, puis le gain apporté par l\'inclinaison, en pourcentage.'
    ],
    solutions: [
      'Le capteur est à 30° de l\'horizontale. Sa perpendiculaire est donc à :$$90 - 30 = 60^\\circ$$Les rayons arrivent à 50° de l\'horizontale, du même côté :$$\\gamma = 60 - 50 = 10^\\circ$$',
      'Puissance reçue :$$\\begin{aligned} P &= 850 \\times 2 \\times \\cos 10^\\circ \\\\[4pt] P &= 1700 \\times 0{,}985 \\approx 1674\\ \\text{W} \\end{aligned}$$',
      'Puissance donnée à l\'eau :$$1674 \\times 0{,}72 \\approx 1205\\ \\text{W}$$Soit environ 1,2 kW.',
      'La perpendiculaire à un capteur posé à plat est verticale, à 90° de l\'horizontale :$$\\gamma = 90 - 50 = 40^\\circ$$Puissance reçue à plat :$$1700 \\times \\cos 40^\\circ = 1700 \\times 0{,}766 \\approx 1302\\ \\text{W}$$Gain apporté par l\'inclinaison :$$\\dfrac{1674 - 1302}{1302} \\times 100 \\approx 28{,}6\\ \\%$$'
    ],
    finalAnswer: 'Le capteur incliné reçoit 1 674 W et en donne environ 1 205 W à l\'eau. À ce moment de la journée, il reçoit 28,6 % de plus que s\'il était posé à plat.'
  }
});
