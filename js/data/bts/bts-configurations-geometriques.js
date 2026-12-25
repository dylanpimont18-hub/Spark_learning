/* =========================================================
   Spark Learning – data/bts/bts-configurations-geometriques.js
   Maths : longueurs, aires, volumes et pentes
   ========================================================= */

window.MODULES.push({
  id: 'bts-configurations-geometriques',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Longueurs, aires, volumes et pentes',
  subtitle: 'Métrés de gaines, de tubes et de locaux, pentes d\'évacuation',
  keywords: ['Métré', 'Aire développée', 'Volume', 'Pente', 'Pythagore', 'Thalès', 'Échelle'],

  cours: {
    intro: 'Avant de commander le matériel d\'un chantier, il faut tout mesurer : la tôle des gaines, la longueur des tubes, le volume d\'eau du réseau, le volume d\'air des locaux.<br/><br/>Une confusion entre rayon et diamètre, ou entre millimètres et mètres, et la commande est fausse. Ces calculs simples demandent surtout de la méthode.',
    principe: 'Un métré revient presque toujours à <strong>décomposer</strong> un objet réel en formes simples, puis à additionner.<br/><br/><strong>Aire développée.</strong> On imagine la gaine découpée le long d\'une arête et mise à plat. On obtient un rectangle : un côté est la longueur de la gaine, l\'autre est le périmètre de sa section.<br/><br/><strong>Volume.</strong> Pour une gaine, un tube ou un local de forme constante, le volume est l\'aire de la section multipliée par la longueur.<br/><br/><strong>Pente.</strong> La pente compare le dénivelé à la distance horizontale. Une pente de 2 % signifie 2 cm de descente pour 1 m à l\'horizontale.<br/><br/><strong>Longueur inclinée.</strong> Le tube, l\'horizontale et la verticale forment un triangle rectangle. Le théorème de Pythagore donne la longueur du tube, la tangente donne son angle.<br/><br/><strong>Unités.</strong> Convertis toutes les longueurs en mètres avant de multiplier : c\'est plus sûr que de convertir une aire ou un volume à la fin.',
    diagram: {
      title: 'Pente d\'une évacuation et gaine mise à plat',
      svg: `
        <svg viewBox="0 0 360 330" role="img" aria-labelledby="cg-t cg-d">
          <title id="cg-t">Triangle de la pente, puis développement d\'une gaine rectangulaire</title>
          <desc id="cg-d">En haut, un tube incliné forme un triangle rectangle avec la distance horizontale L et le dénivelé h. En bas, une gaine de section a sur b et de longueur L est dépliée en un rectangle de côtés L et deux fois la somme a plus b.</desc>
          <path class="trait" d="M30 40L300 100"/>
          <path class="pointille" d="M30 40H300"/>
          <path class="trait-doux" d="M300 40V100M290 40V50H300"/>
          <path class="trait-doux" d="M86 40A56 56 0 0 1 84.700 52.100"/>
          <text class="texte" x="165" y="30" font-size="13" text-anchor="middle">Distance horizontale L</text>
          <text class="texte" x="308" y="75" font-size="13">h</text>
          <text class="texte" x="96" y="51" font-size="13">α</text>
          <text class="texte" x="120" y="92" font-size="13" text-anchor="middle">Tube</text>
          <text class="accent" x="165" y="126" font-size="13" text-anchor="middle">pente = h ÷ L = tan α</text>
          <path class="trait" d="M24 216H74V250H24ZM24 216L64 176H114L74 216M114 176V210L74 250"/>
          <text class="texte" x="49" y="267" font-size="13" text-anchor="middle">a</text>
          <text class="texte" x="16" y="238" font-size="13" text-anchor="end">b</text>
          <text class="texte" x="100" y="242" font-size="13">L</text>
          <path class="trait-doux" d="M128 212H156M149 207.500L157 212L149 216.500"/>
          <path class="trait" d="M176 170H336V260H176Z"/>
          <path class="pointille" d="M226 170V260M256 170V260M306 170V260"/>
          <text class="texte" x="201" y="277" font-size="13" text-anchor="middle">a</text>
          <text class="texte" x="241" y="277" font-size="13" text-anchor="middle">b</text>
          <text class="texte" x="281" y="277" font-size="13" text-anchor="middle">a</text>
          <text class="texte" x="321" y="277" font-size="13" text-anchor="middle">b</text>
          <text class="texte" x="342" y="219" font-size="13">L</text>
          <text class="accent" x="180" y="310" font-size="13" text-anchor="middle">aire de tôle = 2 × (a + b) × L</text>
        </svg>`,
      caption: 'En haut, le triangle rectangle d\'une évacuation (pente exagérée). En bas, une gaine rectangulaire dépliée : quatre bandes de même longueur.'
    },
    definitions: [
      { term: 'Pente', def: 'Rapport entre le dénivelé et la distance horizontale. Elle s\'écrit en pourcentage, en cm/m ou en mm/m : 1 % correspond à 1 cm/m.' },
      { term: 'Aire développée', def: 'Aire d\'une gaine ou d\'un tube mis à plat. Elle sert à commander la tôle, l\'isolant ou la peinture.' },
      { term: 'Section', def: 'Forme obtenue en coupant une gaine ou un tube perpendiculairement à sa longueur. Son aire sert à calculer un volume ou une vitesse d\'écoulement.' },
      { term: 'Dénivelé', def: 'Différence de hauteur entre deux points, mesurée à la verticale.' },
      { term: 'Échelle d\'un plan', def: 'Rapport entre une longueur du plan et la longueur réelle. À l\'échelle 1/50, 1 cm sur le plan représente 50 cm en réalité.' },
      { term: 'Dévoiement', def: 'Déviation d\'un conduit pour contourner un obstacle, souvent avec deux coudes à 45° ou à 90°.' }
    ],
    formulas: [
      { tex: '\\text{pente} = \\dfrac{h}{L} = \\tan\\alpha', legende: '$h$ : dénivelé<br/>$L$ : distance horizontale, dans la même unité<br/>$\\alpha$ : angle avec l\'horizontale<br/>Pour une pente en %, multiplier par 100' },
      { tex: '\\ell = \\sqrt{L^2 + h^2}', legende: 'Théorème de Pythagore<br/>$\\ell$ : longueur réelle du tube incliné<br/>Dans l\'espace, avec trois directions perpendiculaires : $\\ell = \\sqrt{x^2 + y^2 + z^2}$' },
      { tex: 'A_{\\text{dév}} = 2\\,(a + b) \\times L \\qquad A_{\\text{dév}} = \\pi D \\times L', legende: 'Aire développée d\'une gaine rectangulaire, puis d\'une gaine circulaire (m²)<br/>$a$, $b$ : côtés de la section (m)<br/>$D$ : diamètre (m)<br/>$L$ : longueur (m)' },
      { tex: 'V = \\dfrac{\\pi d^2}{4} \\times L', legende: 'Volume intérieur d\'un tube ou d\'un cylindre<br/>$d$ : diamètre intérieur (m)<br/>$V$ en m³ ; 1 m³ vaut 1 000 L' },
      { tex: 'V = \\dfrac{h_1 + h_2}{2} \\times \\ell \\times L', legende: 'Volume d\'un local sous un toit à une seule pente<br/>$h_1$, $h_2$ : hauteurs basse et haute (m)<br/>$\\ell$ : largeur, dans le sens de la pente (m)<br/>$L$ : longueur (m)' },
      { tex: 'V_{\\text{boule}} = \\dfrac{4}{3}\\pi r^3 \\qquad V_{\\text{cône}} = \\dfrac{1}{3}\\pi r^2 h', legende: 'Utiles pour les fonds de ballon et les trémies coniques<br/>$r$ : rayon (m) ; $h$ : hauteur (m)<br/>Aire d\'une sphère : $4\\pi r^2$' }
    ],
    method: {
      title: 'Faire un métré sans se tromper',
      steps: [
        'Faire un croquis coté et décomposer l\'ouvrage en formes simples.',
        'Convertir toutes les longueurs en mètres. Vérifier si la donnée est un rayon ou un diamètre, intérieur ou extérieur.',
        'Choisir la bonne grandeur : longueur pour les tubes, aire développée pour la tôle et l\'isolant, volume pour l\'eau et l\'air.',
        'Calculer chaque morceau, puis additionner. Retirer les ouvertures si nécessaire.',
        'Ajouter la marge de chutes demandée et arrondir au-dessus pour une commande.',
        'Contrôler l\'ordre de grandeur : une gaine de 1 m de périmètre demande 1 m² de tôle par mètre.'
      ]
    },
    example: {
      statement: 'Une gaine de soufflage rectangulaire de 600 mm sur 400 mm est posée sur 18 m. On prévoit 10 % de chutes. Les condensats de la centrale partent dans un tube posé avec une pente de 1,5 %, sur une distance horizontale de 12 m.<br/><br/>Calculer l\'aire de tôle à commander, puis le dénivelé du tube et son angle avec l\'horizontale.',
      steps: [
        'Aire développée de la gaine, en mètres :$$\\begin{aligned} A &= 2\\,(a + b) \\times L \\\\[4pt] A &= 2 \\times (0{,}6 + 0{,}4) \\times 18 \\\\[4pt] A &= 36\\ \\text{m}^2 \\end{aligned}$$',
        'Avec 10 % de chutes :$$36 \\times 1{,}10 = 39{,}6\\ \\text{m}^2$$',
        'Dénivelé de l\'évacuation :$$\\begin{aligned} h &= \\text{pente} \\times L \\\\[4pt] h &= 0{,}015 \\times 12 = 0{,}18\\ \\text{m} \\end{aligned}$$',
        'Angle avec l\'horizontale :$$\\begin{aligned} \\tan\\alpha &= 0{,}015 \\\\[4pt] \\alpha &= 0{,}86\\text{°} \\end{aligned}$$'
      ],
      answer: 'Il faut commander 39,6 m² de tôle. Le tube descend de 18 cm entre ses deux extrémités, avec un angle inférieur à 1°.'
    },
    piege: '<strong>Confondre pourcentage et degrés.</strong> Une pente de 2 % n\'est pas un angle de 2°. Sur 10 m, elle descend de 20 cm ; un angle de 2° descendrait de 35 cm.<br/><br/>Une pente de 100 % correspond à 45°, pas à la verticale. Pour passer de l\'une à l\'autre, utilise la tangente.<br/><br/>Autre confusion fréquente : prendre le diamètre pour le rayon. L\'aire de la section est alors multipliée par 4.',
    recap: [
      'L\'aire développée est le périmètre de la section multiplié par la longueur.',
      'Le volume d\'un tube ou d\'une gaine est l\'aire de la section multipliée par la longueur.',
      'Une pente en % donne le nombre de centimètres de dénivelé par mètre horizontal.',
      'Un tube incliné est l\'hypoténuse d\'un triangle rectangle : Pythagore donne sa longueur.',
      'Doubler le diamètre d\'un tube double son aire développée, mais multiplie son volume par 4.'
    ]
  },

  quiz: [
    {
      q: 'Une gaine circulaire a un diamètre de 315 mm et une longueur de 10 m. Quelle est son aire développée ?',
      options: ['0,78 m²', '4,95 m²', '9,90 m²', '19,8 m²'],
      answer: 2,
      correction: 'On multiplie le périmètre par la longueur : $\\pi \\times 0{,}315 \\times 10 = 9{,}90$ m². La valeur 0,78 est l\'aire de la section multipliée par la longueur : c\'est un volume, en m³. La valeur 4,95 utilise le rayon au lieu du diamètre.'
    },
    {
      q: 'Une évacuation de condensats doit avoir une pente de 2 % sur une distance horizontale de 7,5 m. Quel dénivelé faut-il prévoir ?',
      options: ['15 cm', '1,5 cm', '26 cm', '3,75 cm'],
      answer: 0,
      correction: 'Une pente de 2 % donne 2 cm par mètre : $2 \\times 7{,}5 = 15$ cm. La valeur 26 cm correspond à un angle de 2°, ce qui n\'est pas une pente de 2 %.'
    },
    {
      q: 'On remplace un tube par un autre de diamètre intérieur double, sur la même longueur. Par combien le volume d\'eau est-il multiplié ?',
      options: ['Par 2', 'Par 3,14', 'Par 8', 'Par 4'],
      answer: 3,
      correction: 'Le volume dépend du carré du diamètre : $2^2 = 4$. Il ne serait multiplié par 8 que si la longueur doublait aussi.'
    },
    {
      q: 'Pour contourner une poutre, un tube est décalé de 0,80 m par deux coudes à 45°. Quelle est la longueur du tronçon oblique, mesurée sur l\'axe ?',
      options: ['0,80 m', '1,13 m', '1,60 m', '0,57 m'],
      answer: 1,
      correction: 'Le tronçon est l\'hypoténuse d\'un triangle rectangle dont les deux petits côtés valent 0,80 m : $\\sqrt{0{,}8^2 + 0{,}8^2} = 1{,}13$ m. La valeur 1,60 m est la somme des deux côtés, soit un passage à angle droit.'
    },
    {
      q: 'Une gaine rectangulaire mesure 600 mm sur 400 mm. Quelle est l\'aire de sa section ?',
      options: ['0,24 m²', '2,4 m²', '0,024 m²', '2,0 m²'],
      answer: 0,
      correction: 'En mètres : $0{,}6 \\times 0{,}4 = 0{,}24$ m². La valeur 2,0 est le périmètre de la section, en mètres. Un m² contient un million de mm² : il est plus sûr de convertir avant de multiplier.'
    },
    {
      q: 'À quel angle avec l\'horizontale correspond une pente de 100 % ?',
      options: ['100°', '90°', '45°', '57°'],
      answer: 2,
      correction: 'Le dénivelé est égal à la distance horizontale : $\\tan\\alpha = 1$, donc $\\alpha = 45$°. La verticale, à 90°, n\'a pas de pente définie : la distance horizontale y est nulle.'
    },
    {
      q: 'Un plancher chauffant contient 100 m de tube de diamètre intérieur 20 mm. Quel volume d\'eau contient ce tube ?',
      options: ['3,1 L', '31 L', '126 L', '314 L'],
      answer: 1,
      correction: 'Avec un rayon de 0,01 m : $\\pi \\times 0{,}01^2 \\times 100 = 0{,}0314$ m³, soit 31 L. La valeur 126 L vient du diamètre pris à la place du rayon.'
    },
    {
      q: 'Un local sous un toit à une seule pente mesure 5 m de long et 4 m de large. Sa hauteur passe de 2 m à 3 m dans le sens de la largeur. Quel est son volume ?',
      options: ['40 m³', '60 m³', '100 m³', '50 m³'],
      answer: 3,
      correction: 'On utilise la hauteur moyenne, 2,5 m : $5 \\times 4 \\times 2{,}5 = 50$ m³. Prendre la plus grande hauteur donne 60 m³ ; additionner les deux hauteurs sans diviser par 2 donne 100 m³.'
    },
    {
      q: 'Sur un plan à l\'échelle 1/50, un tronçon de gaine mesure 8,4 cm. Quelle est sa longueur réelle ?',
      options: ['4,2 m', '42 m', '1,68 m', '0,42 m'],
      answer: 0,
      correction: 'On multiplie par 50 : $8{,}4 \\times 50 = 420$ cm, soit 4,2 m. Les valeurs 42 m et 0,42 m viennent d\'une conversion mal faite entre centimètres et mètres.'
    },
    {
      q: 'Quelle aire de tôle faut-il pour 4 m de gaine rectangulaire de 500 mm sur 300 mm, sans compter les chutes ?',
      options: ['0,6 m²', '3,2 m²', '6,4 m²', '12,8 m²'],
      answer: 2,
      correction: 'Le périmètre est $2 \\times (0{,}5 + 0{,}3) = 1{,}6$ m, donc l\'aire est $1{,}6 \\times 4 = 6{,}4$ m². La valeur 3,2 m² ne compte que deux faces sur quatre.'
    }
  ],

  exercices: [
    {
      titre: 'Dénivelé d\'une évacuation',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Hugo pose l\'évacuation des condensats d\'une chaudière', l: [30, 90], p: [2, 3, 4], a: 'Le tube traverse le garage' },
          { t: 'Hugo pose l\'évacuation des condensats de cinq climatiseurs, dans un faux plafond', l: [80, 180], p: [1, 1.5, 2], a: 'Le collecteur longe le couloir' },
          { t: 'Hugo raccorde le bac de condensats d\'une centrale de traitement d\'air', l: [40, 120], p: [1.5, 2, 2.5], a: 'Le tube traverse le local technique' }
        ]);
        const l = rand(cas.l[0], cas.l[1]) / 10, p = pick(cas.p);
        const ans = parseFloat((p * l + 1e-9).toFixed(1)), ps = Number.isInteger(p) ? String(p) : fr(p, 1);
        return {
          statement: `${cas.t}. ${cas.a} sur une distance horizontale de ${nb(l, 1)} m. Le plan demande une pente régulière de ${ps.replace('{,}', ',')} %, pour que l\'eau s\'écoule sans stagner.<br/><br/>Avant de percer le mur, Hugo doit repérer la hauteur du point d\'arrivée par rapport au point de départ.<br/><br/><strong>De combien de centimètres le tube descend-il entre ses deux extrémités ? Arrondis au dixième.</strong>`,
          answer: ans, tolerance: Math.max(0.06, 0.005 * ans), unit: 'cm',
          pieges: [ans / 10, ans * 10, 100 * l * Math.tan(p * Math.PI / 180), 100 * l / p],
          hint: 'Une pente de 1 % correspond à 1 cm de descente pour 1 m à l\'horizontale.',
          solution: [
            `Pente sous forme décimale :$$${ps}\\ \\% = ${fr(p / 100, 3)}$$`,
            `Dénivelé, en mètres :$$\\begin{aligned} h &= \\text{pente} \\times L \\\\[4pt] h &= ${fr(p / 100, 3)} \\times ${fr(l, 1)} \\\\[4pt] h &= ${fr(p * l / 100, 4)}\\ \\text{m} \\end{aligned}$$`,
            `En centimètres :$$h = ${fr(ans, 1)}\\ \\text{cm}$$`
          ]
        };
      }
    },
    {
      titre: 'Tôle ou isolant à commander',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Un atelier fabrique une gaine de soufflage pour une salle de sport', q: 'de tôle', a: [600, 1000], b: [400, 600], l: [12, 30] },
          { t: 'Une équipe isole par l\'extérieur une gaine de reprise dans les combles d\'une mairie', q: 'd\'isolant', a: [400, 700], b: [250, 400], l: [15, 35] },
          { t: 'Un artisan fabrique la gaine d\'extraction d\'une cuisine de restaurant', q: 'de tôle', a: [400, 600], b: [300, 400], l: [6, 14] }
        ]);
        const a = 50 * rand(cas.a[0] / 50, cas.a[1] / 50), b = 50 * rand(cas.b[0] / 50, cas.b[1] / 50);
        const l = rand(cas.l[0], cas.l[1]), c = pick([10, 15, 20]);
        const per = 2 * (a + b) / 1000, base = parseFloat((per * l).toFixed(2));
        const ans = parseFloat((base * (1 + c / 100) + 1e-9).toFixed(1));
        return {
          statement: `${cas.t}. La section extérieure est un rectangle de ${nb(a)} mm sur ${nb(b)} mm, et le réseau mesure ${l} m de long.<br/><br/>Le chef d\'équipe ajoute ${c} % à l\'aire calculée, pour les chutes et les recouvrements. On néglige l\'épaisseur du matériau.<br/><br/><strong>Quelle aire ${cas.q} faut-il commander, en m², arrondie au dixième ?</strong>`,
          answer: ans, tolerance: Math.max(0.1, 0.005 * ans), unit: 'm²',
          pieges: [base, base * (1 + c / 100) / 2, a * b / 1e6 * l * (1 + c / 100), base * (1 - c / 100)],
          hint: 'Imagine la gaine mise à plat : un rectangle dont un côté est la longueur du réseau. Quelle est la mesure de l\'autre côté ?',
          solution: [
            `Périmètre de la section, en mètres :$$\\begin{aligned} & 2 \\times (${fr(a / 1000, 2)} + ${fr(b / 1000, 2)}) \\\\[4pt] &= ${fr(per, 2)}\\ \\text{m} \\end{aligned}$$`,
            `Aire développée :$$${fr(per, 2)} \\times ${l} = ${fr(base, 2)}\\ \\text{m}^2$$`,
            `Avec ${c} % en plus :$$${fr(base, 2)} \\times ${fr(1 + c / 100, 2)} = ${fr(ans, 1)}\\ \\text{m}^2$$`
          ]
        };
      }
    },
    {
      titre: 'Volume d\'eau d\'un réseau',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Amina prépare le remplissage d\'un plancher chauffant', d: [13, 16], l: [300, 900], k: 10, w: 'Elle doit doser le produit de protection contre la corrosion' },
          { t: 'Amina prépare la vidange de la boucle d\'eau glacée d\'une clinique', d: [50, 100], l: [60, 180], k: 1, w: 'Elle doit prévoir des cuves assez grandes pour récupérer l\'eau' },
          { t: 'Amina dimensionne le vase d\'expansion d\'un réseau de radiateurs', d: [20, 33], l: [80, 220], k: 1, w: 'Elle a besoin du volume d\'eau contenu dans les tubes' }
        ]);
        const d = rand(cas.d[0], cas.d[1]), l = cas.k * rand(cas.l[0] / cas.k, cas.l[1] / cas.k);
        const v = Math.PI * d * d / 4 * l / 1000, ans = parseFloat(v.toFixed(1));
        return {
          statement: `${cas.t}. Le réseau compte ${l} m de tube, aller et retour compris. Le diamètre intérieur du tube est de ${d} mm.<br/><br/>${cas.w}.<br/><br/><strong>Quel est le volume d\'eau contenu dans ces tubes, en litres, arrondi au dixième ?</strong>`,
          answer: ans, tolerance: Math.max(0.2, 0.004 * ans), unit: 'L',
          pieges: [4 * v, v / 2, v / 1000, Math.PI * d * l / 1000],
          hint: 'Calcule l\'aire de la section en m², avec le diamètre en mètres, puis multiplie par la longueur. Un mètre cube contient 1 000 litres.',
          solution: [
            `Diamètre en mètres :$$d = ${fr(d / 1000, 3)}\\ \\text{m}$$`,
            `Volume, en m³ :$$\\begin{aligned} V &= \\dfrac{\\pi d^2}{4} \\times L \\\\[8pt] V &= \\dfrac{\\pi \\times ${fr(d / 1000, 3)}^2}{4} \\times ${l} \\\\[8pt] V &= ${fr(v / 1000, 5)}\\ \\text{m}^3 \\end{aligned}$$`,
            `En litres :$$V = ${fr(ans, 1)}\\ \\text{L}$$`
          ]
        };
      }
    },
    {
      titre: 'Débit d\'air d\'un local sous toiture',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Un atelier de menuiserie occupe un bâtiment', L: [15, 30], w: [8, 14], h1: [30, 40], dh: [10, 20], n: [3, 5] },
          { t: 'Une salle de danse a été aménagée dans une extension', L: [8, 14], w: [5, 9], h1: [25, 30], dh: [8, 15], n: [4, 6] },
          { t: 'Une réserve de magasin est installée dans un appentis', L: [6, 12], w: [4, 7], h1: [22, 27], dh: [6, 12], n: [1, 2] }
        ]);
        const L = rand(cas.L[0], cas.L[1]), w = rand(cas.w[0], cas.w[1]);
        const h1 = rand(cas.h1[0], cas.h1[1]) / 10, h2 = parseFloat((h1 + rand(cas.dh[0], cas.dh[1]) / 10).toFixed(1)), n = rand(cas.n[0], cas.n[1]);
        const hm = (h1 + h2) / 2, V = L * w * hm, ans = Math.round(V * n + 1e-6);
        return {
          statement: `${cas.t} dont le toit n\'a qu\'une seule pente. Le local mesure ${L} m de long et ${w} m de large. Dans le sens de la largeur, la hauteur passe de ${nb(h1, 1)} m à ${nb(h2, 1)} m.<br/><br/>Le cahier des charges demande de renouveler tout l\'air du local ${n === 1 ? 'une' : n} fois par heure. Il faut choisir le ventilateur.<br/><br/><strong>Quel débit d\'air doit-il fournir, en m³/h, arrondi à l\'unité ?</strong>`,
          answer: ans, tolerance: Math.max(1, 0.005 * ans), unit: 'm³/h',
          pieges: [L * w * h2 * n, L * w * h1 * n, L * w * (h1 + h2) * n],
          hint: 'La section du local est un trapèze : utilise la hauteur moyenne. Multiplie ensuite le volume par le nombre de renouvellements.',
          solution: [
            `Hauteur moyenne :$$\\dfrac{${fr(h1, 1)} + ${fr(h2, 1)}}{2} = ${fr(hm, 2)}\\ \\text{m}$$`,
            `Volume du local :$$${L} \\times ${w} \\times ${fr(hm, 2)} = ${fr(V, 2)}\\ \\text{m}^3$$`,
            `Débit d\'air :$$${fr(V, 2)} \\times ${n} \\approx ${ans}\\ \\text{m}^3\\text{/h}$$`
          ]
        };
      }
    },
    {
      titre: 'Isoler un ballon à fonds bombés',
      type: 'libre',
      source: null,
      enonce: 'Un ballon tampon est formé d\'un cylindre vertical de 0,80 m de diamètre et de 1,50 m de hauteur, fermé en haut et en bas par deux demi-sphères de même diamètre. L\'exploitant veut connaître sa contenance et commander l\'isolant qui le recouvrira entièrement. On néglige l\'épaisseur de la tôle.<br/><br/><strong>1. Calcule le volume du ballon, en litres.<br/>2. Calcule l\'aire à isoler, en m², au dixième.<br/>3. Quelle est la hauteur totale du ballon ? Passe-t-il debout sous un plafond à 2,40 m, avec un socle de 10 cm et 8 cm d\'isolant sur le dessus ?</strong>',
      correction: [
        '<strong>1.</strong> Le rayon vaut 0,40 m. Les deux demi-sphères forment une boule entière.$$\\begin{aligned} V_{\\text{cyl}} &= \\pi \\times 0{,}40^2 \\times 1{,}50 = 0{,}754\\ \\text{m}^3 \\\\[8pt] V_{\\text{boule}} &= \\dfrac{4}{3} \\times \\pi \\times 0{,}40^3 = 0{,}268\\ \\text{m}^3 \\end{aligned}$$Volume total :$$0{,}754 + 0{,}268 = 1{,}022\\ \\text{m}^3$$soit environ 1 020 L.',
        '<strong>2.</strong> Aire latérale du cylindre, puis aire de la sphère :$$\\begin{aligned} A_{\\text{cyl}} &= \\pi \\times 0{,}80 \\times 1{,}50 = 3{,}77\\ \\text{m}^2 \\\\[4pt] A_{\\text{sph}} &= 4 \\times \\pi \\times 0{,}40^2 = 2{,}01\\ \\text{m}^2 \\end{aligned}$$Aire à isoler :$$3{,}77 + 2{,}01 = 5{,}8\\ \\text{m}^2$$',
        '<strong>3.</strong> Chaque demi-sphère ajoute un rayon à la hauteur :$$1{,}50 + 2 \\times 0{,}40 = 2{,}30\\ \\text{m}$$Avec le socle et l\'isolant du dessus :$$2{,}30 + 0{,}10 + 0{,}08 = 2{,}48\\ \\text{m}$$Cette hauteur dépasse 2,40 m : le ballon ne passe pas. Il faut un modèle plus bas et plus large, ou deux ballons plus petits.'
      ]
    },
    {
      titre: 'Mesurer une cheminée sans y monter',
      type: 'libre',
      source: null,
      enonce: 'Pour préparer le tubage d\'un conduit, Samir doit connaître la hauteur d\'une cheminée isolée, posée au sol sur un terrain plat. Il plante un jalon vertical de 1,80 m : son ombre mesure 1,20 m. Au même moment, l\'ombre de la cheminée mesure 5,60 m. Les rayons du soleil sont parallèles.<br/><br/>Le tube est vendu en éléments de 1,00 m de longueur utile.<br/><br/><strong>1. Explique pourquoi les longueurs du jalon et de la cheminée sont proportionnelles à leurs ombres.<br/>2. Calcule la hauteur de la cheminée.<br/>3. Combien d\'éléments faut-il commander pour tuber toute la hauteur ?</strong>',
      correction: [
        '<strong>1.</strong> Le jalon et la cheminée sont verticaux, donc parallèles, et les rayons du soleil sont parallèles. Les deux triangles rectangles formés par l\'objet, son ombre et le rayon ont les mêmes angles. C\'est une situation de Thalès : leurs côtés sont proportionnels.',
        '<strong>2.</strong> On note $H$ la hauteur de la cheminée :$$\\begin{aligned} \\dfrac{H}{1{,}80} &= \\dfrac{5{,}60}{1{,}20} \\\\[8pt] H &= \\dfrac{1{,}80 \\times 5{,}60}{1{,}20} \\\\[8pt] H &= 8{,}40\\ \\text{m} \\end{aligned}$$',
        '<strong>3.</strong> Il faut couvrir 8,40 m avec des éléments de 1,00 m : 8 éléments ne suffisent pas. Samir en commande 9 et recoupe le dernier.'
      ]
    }
  ],

  probleme: {
    context: 'Une chambre froide de 6,00 m de long, 4,00 m de large et 2,80 m de haut (dimensions intérieures) est installée dans la réserve d\'un restaurant. Les murs et le plafond sont en panneaux isolants. La porte mesure 1,20 m sur 2,10 m.<br/><br/>Les condensats de l\'évaporateur rejoignent un siphon situé à 9,50 m, mesurés à l\'horizontale. Le tube ne peut pas descendre de plus de 15 cm au total. Les tubes frigorifiques vont de l\'évaporateur au groupe en suivant trois tronçons à angle droit : 5,00 m, 3,00 m et 2,40 m.',
    tasks: [
      'Calculer le volume intérieur de la chambre froide.',
      'Calculer l\'aire intérieure des panneaux (murs et plafond), sans la porte.',
      'L\'installateur voudrait une pente de 2 % pour les condensats. Est-ce possible ? Calculer la pente maximale, en %.',
      'La liaison frigorifique comprend deux tubes sur le même parcours. Calculer la longueur totale à commander, avec 10 % de marge.',
      'Quelle serait la distance en ligne droite entre l\'évaporateur et le groupe ? Pourquoi ne pas utiliser cette valeur pour la commande ?'
    ],
    solutions: [
      'Volume d\'un pavé droit :$$V = 6{,}00 \\times 4{,}00 \\times 2{,}80 = 67{,}2\\ \\text{m}^3$$',
      'Murs, puis plafond :$$\\begin{aligned} 2 \\times (6{,}00 + 4{,}00) \\times 2{,}80 &= 56{,}0\\ \\text{m}^2 \\\\[4pt] 6{,}00 \\times 4{,}00 &= 24{,}0\\ \\text{m}^2 \\end{aligned}$$Porte :$$1{,}20 \\times 2{,}10 = 2{,}52\\ \\text{m}^2$$Aire des panneaux :$$56{,}0 + 24{,}0 - 2{,}52 = 77{,}5\\ \\text{m}^2$$',
      'Dénivelé pour une pente de 2 % :$$0{,}02 \\times 9{,}50 = 0{,}19\\ \\text{m}$$Il faudrait 19 cm, alors que 15 cm sont disponibles : ce n\'est pas possible. Pente maximale :$$\\dfrac{0{,}15}{9{,}50} = 0{,}0158$$soit 1,58 % environ. L\'installateur peut retenir 1,5 %, ce qui demande 14,25 cm, si le cahier des charges l\'accepte. Sinon, il doit rapprocher le siphon ou poser une pompe de relevage.',
      'Longueur du parcours :$$5{,}00 + 3{,}00 + 2{,}40 = 10{,}40\\ \\text{m}$$Deux tubes, avec 10 % de marge :$$2 \\times 10{,}40 \\times 1{,}10 = 22{,}9\\ \\text{m}$$',
      'Les trois tronçons sont perpendiculaires :$$\\begin{aligned} \\ell &= \\sqrt{5{,}00^2 + 3{,}00^2 + 2{,}40^2} \\\\[4pt] \\ell &= \\sqrt{39{,}76} = 6{,}31\\ \\text{m} \\end{aligned}$$Les tubes suivent les murs et le plafond, pas la ligne droite. Commander d\'après cette distance laisserait plus de 4 m manquants par tube.'
    ],
    finalAnswer: 'La chambre froide a un volume de 67,2 m³ et demande 77,5 m² de panneaux, hors chutes et hors sol. Une pente de 2 % est impossible : le maximum est d\'environ 1,58 %. Il faut commander environ 22,9 m de tube frigorifique, tous diamètres confondus.'
  }
});
