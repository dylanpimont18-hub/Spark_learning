/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-a1-1-thermique-tubes.js
   Génie climatique : thermique des tubes
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-a1-1-thermique-tubes',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Thermique des tubes',
  subtitle: 'Pertes d\'une tuyauterie, calorifuge et chute de température',
  keywords: ['Flux linéique', 'Résistance thermique linéique', 'Calorifuge', 'Conduction cylindrique', 'Chute de température'],

  cours: {
    intro: 'Dans le sous-sol d\'un immeuble, l\'eau de chauffage parcourt des dizaines de mètres de tubes avant d\'arriver aux logements. Chaque mètre de tube cède de la chaleur au sous-sol, qui n\'en a pas besoin.<br/><br/>Avant de choisir l\'épaisseur du calorifuge, c\'est-à-dire de l\'isolant posé autour du tube, le technicien calcule deux choses : la puissance perdue et la température de l\'eau à l\'arrivée.',
    principe: 'La chaleur va du fluide chaud vers l\'air plus froid. Elle traverse le tube, puis l\'isolant, par <strong>conduction</strong>.<br/><br/><strong>La différence avec un mur.</strong> Dans un mur, la chaleur traverse partout la même surface. Autour d\'un tube, elle traverse des cylindres de plus en plus grands. C\'est pour cette raison qu\'un logarithme apparaît dans la résistance thermique.<br/><br/><strong>Le rôle de l\'isolant.</strong> Les résistances des couches s\'ajoutent, comme des résistances électriques en série. Le métal conduit très bien la chaleur : sa résistance est négligeable devant celle de l\'isolant.<br/><br/><strong>Le rôle de l\'air.</strong> La fine couche d\'air au contact de l\'isolant ajoute une petite résistance. On la néglige ici : la perte réelle est un peu plus faible que la perte calculée.<br/><br/><strong>L\'effet sur l\'eau.</strong> L\'eau qui perd de la chaleur refroidit le long du tube. À perte égale, plus son débit est faible, plus sa température baisse.',
    diagram: {
      title: 'Coupe d\'un tube calorifugé',
      svg: `
        <svg viewBox="0 0 360 240" role="img" aria-labelledby="tt-t tt-d">
          <title id="tt-t">Coupe d'un tube calorifugé</title>
          <desc id="tt-d">Deux cercles de même centre. Le petit, de rayon r₁, est le tube où circule l'eau. Le grand, de rayon r₂, est la surface extérieure de l'isolant. Une flèche rouge, le flux φ, va du tube vers l'air ambiant.</desc>
          <circle class="trait" cx="120" cy="120" r="92"/>
          <circle class="trait" cx="120" cy="120" r="46"/>
          <circle class="trait-doux" cx="120" cy="120" r="41"/>
          <path class="axe" d="M120 120V74M120 120H28"/>
          <circle class="point" cx="120" cy="120" r="3"/>
          <path class="chaud" d="M172 120H252M245 115.500L253 120L245 124.500"/>
          <path class="trait-doux" d="M170 70L222 34M152 153L222 206"/>
          <text class="texte" x="126" y="102" font-size="13">r₁</text>
          <text class="texte" x="46" y="112" font-size="13">r₂</text>
          <text class="texte" x="120" y="145" font-size="13" text-anchor="middle">Eau θf</text>
          <text class="texte" x="227" y="36" font-size="13">Isolant (λ)</text>
          <text class="texte" x="227" y="211" font-size="13">Tube en acier</text>
          <text class="accent" x="260" y="124" font-size="13">Flux φ</text>
          <text class="texte" x="260" y="148" font-size="13">Air θa</text>
        </svg>`,
      caption: 'Le rayon r₁ s\'arrête à l\'extérieur du tube nu, le rayon r₂ à l\'extérieur de l\'isolant.'
    },
    definitions: [
      { term: 'Flux linéique $\\varphi$', def: 'Puissance perdue par chaque mètre de tube, en W/m. Il permet de comparer des tubes de longueurs différentes.' },
      { term: 'Conductivité thermique $\\lambda$', def: 'Capacité d\'un matériau à conduire la chaleur, en W/(m·K). Environ 50 pour l\'acier et 380 pour le cuivre, mais seulement 0,03 à 0,04 pour les isolants courants.' },
      { term: 'Résistance thermique linéique $R_{\\text{lin}}$', def: 'Résistance au passage de la chaleur pour 1 m de tube, en m·K/W. Plus elle est grande, plus la perte est faible.' },
      { term: 'Calorifuge', def: 'Isolant posé autour d\'une tuyauterie. Sur un réseau chaud, il limite les pertes. Sur un réseau froid, il limite le réchauffement de l\'eau et évite la condensation sur le tube.' },
      { term: 'Chute de température $\\Delta\\theta$', def: 'Baisse de température de l\'eau entre le début et la fin du tube, en °C, due aux pertes.' }
    ],
    formulas: [
      { tex: 'R_{\\text{lin}} = \\dfrac{\\ln\\left(\\dfrac{r_2}{r_1}\\right)}{2\\pi\\,\\lambda}', legende: '$R_{\\text{lin}}$ : résistance thermique linéique de l\'isolant (m·K/W)<br/>$r_1$ : rayon extérieur du tube nu ; $r_2$ : rayon extérieur de l\'isolant, dans la même unité<br/>$\\lambda$ : conductivité de l\'isolant (W/(m·K))' },
      { tex: '\\varphi = \\dfrac{\\theta_{\\text{f}} - \\theta_{\\text{a}}}{R_{\\text{lin}}}', legende: '$\\varphi$ : flux linéique (W/m)<br/>$\\theta_{\\text{f}}$, $\\theta_{\\text{a}}$ : températures du fluide et de l\'air ambiant (°C)' },
      { tex: 'P = \\varphi \\times L', legende: '$P$ : puissance perdue par le tube entier (W)<br/>$L$ : longueur du tube (m)' },
      { tex: '\\Delta\\theta = \\dfrac{P}{q_m \\times c}', legende: '$\\Delta\\theta$ : chute de température de l\'eau (°C)<br/>$q_m$ : débit massique (kg/s)<br/>$c$ : capacité thermique massique de l\'eau, environ 4 180 J/(kg·K)<br/>Formule valable si la chute reste petite devant l\'écart entre l\'eau et l\'air' }
    ],
    method: {
      title: 'Calculer la perte d\'un tube calorifugé et la température d\'arrivée',
      steps: [
        'Relever le rayon extérieur du tube nu $r_1$. Si l\'on donne un diamètre, le diviser par deux.',
        'Ajouter l\'épaisseur d\'isolant pour obtenir $r_2$.',
        'Calculer la résistance linéique $R_{\\text{lin}}$, avec le logarithme népérien (touche « ln »).',
        'Diviser l\'écart de température entre le fluide et l\'air par $R_{\\text{lin}}$ : c\'est le flux linéique $\\varphi$.',
        'Multiplier par la longueur pour obtenir la puissance perdue, puis calculer la chute de température de l\'eau.'
      ]
    },
    example: {
      statement: 'Un tube en acier de rayon extérieur 30 mm alimente un bâtiment en eau de chauffage à 80 °C. Il mesure 50 m et traverse un local à 15 °C. Il est isolé par 40 mm de laine de verre ($\\lambda = 0{,}04$ W/(m·K)). Le débit d\'eau est de 0,5 kg/s.<br/><br/>Calculer le flux linéique, la puissance perdue, puis la chute de température de l\'eau.',
      steps: [
        'Rayon extérieur de l\'isolant :$$r_2 = 30 + 40 = 70\\ \\text{mm}$$',
        'Résistance thermique linéique :$$\\begin{aligned} R_{\\text{lin}} &= \\dfrac{\\ln\\left(\\dfrac{70}{30}\\right)}{2\\pi \\times 0{,}04} \\\\[8pt] R_{\\text{lin}} &= \\dfrac{0{,}847}{0{,}251} = 3{,}37\\ \\text{m·K/W} \\end{aligned}$$',
        'Flux linéique :$$\\varphi = \\dfrac{80 - 15}{3{,}37} = 19{,}3\\ \\text{W/m}$$',
        'Puissance perdue sur 50 m :$$P = 19{,}3 \\times 50 = 965\\ \\text{W}$$',
        'Chute de température de l\'eau :$$\\Delta\\theta = \\dfrac{965}{0{,}5 \\times 4180} = 0{,}46\\ \\text{°C}$$'
      ],
      answer: 'Le tube perd 19,3 W par mètre, soit 965 W au total. L\'eau arrive avec environ 0,5 °C de moins qu\'au départ.'
    },
    piege: '<strong>Utiliser la formule du mur plan, $\\dfrac{e}{\\lambda}$.</strong> Elle donne une résistance en m²·K/W, pour 1 m² de paroi plane. Elle ne correspond pas à une résistance en m·K/W, pour 1 m de tube.<br/><br/>Pour un tube, c\'est le rapport $\\dfrac{r_2}{r_1}$ qui compte. Vérifie aussi que tu utilises des rayons, et non un diamètre auquel tu ajoutes une seule épaisseur d\'isolant.',
    recap: [
      'La résistance d\'un isolant posé sur un tube dépend du logarithme du rapport des rayons.',
      'Le flux linéique est la puissance perdue par mètre de tube, en W/m.',
      'L\'isolant fait presque toute la résistance ; celle du métal est négligeable.',
      'Doubler l\'épaisseur d\'isolant réduit la perte, mais ne la divise pas par deux.',
      'À perte égale, l\'eau refroidit d\'autant plus que son débit est faible.'
    ]
  },

  quiz: [
    {
      q: 'Pourquoi un logarithme apparaît-il dans la résistance thermique d\'un isolant posé autour d\'un tube ?',
      options: [
        'La conductivité de l\'isolant augmente avec l\'épaisseur posée',
        'La surface traversée par la chaleur augmente avec le rayon',
        'La température de l\'eau diminue le long de la tuyauterie',
        'La chaleur traverse le métal plus vite que l\'isolant'
      ],
      answer: 1,
      correction: 'La chaleur traverse des cylindres de plus en plus grands en s\'éloignant du centre. Dans un mur plan, la surface reste la même. La conductivité, elle, dépend du matériau et non de l\'épaisseur.'
    },
    {
      q: 'Un tube a un diamètre extérieur de 48 mm. On pose 30 mm d\'isolant tout autour. Combien vaut le rayon extérieur $r_2$ ?',
      options: ['39 mm', '78 mm', '54 mm', '108 mm'],
      answer: 2,
      correction: 'Le rayon du tube nu vaut 24 mm :$$r_2 = 24 + 30 = 54\\ \\text{mm}$$La valeur 78 mm ajoute l\'épaisseur au diamètre, et 108 mm est le diamètre extérieur de l\'ensemble.'
    },
    {
      q: 'Un tube de rayon extérieur 25 mm est isolé jusqu\'à un rayon de 55 mm, avec $\\lambda = 0{,}035$ W/(m·K). Quelle est la résistance linéique de l\'isolant ?',
      options: ['0,86 m·K/W', '3,59 m·K/W', '7,17 m·K/W', '22,5 m·K/W'],
      answer: 1,
      correction: 'Calcul :$$\\begin{aligned} R_{\\text{lin}} &= \\dfrac{\\ln\\left(\\dfrac{55}{25}\\right)}{2\\pi \\times 0{,}035} \\\\[8pt] R_{\\text{lin}} &= \\dfrac{0{,}788}{0{,}220} = 3{,}59\\ \\text{m·K/W} \\end{aligned}$$La valeur 0,86 vient de la formule du mur plan. La valeur 22,5 vient de l\'oubli de $2\\pi$.'
    },
    {
      q: 'On double l\'épaisseur d\'isolant autour d\'un tube, sans rien changer d\'autre. Que devient la perte par mètre ?',
      options: [
        'Elle diminue, mais de moins de la moitié',
        'Elle est exactement divisée par deux',
        'Elle est divisée par plus de deux',
        'Elle ne change pas, car le tube est le même'
      ],
      answer: 0,
      correction: 'La résistance dépend du logarithme du rapport des rayons : doubler l\'épaisseur ne double pas la résistance. La division par deux serait juste pour l\'isolant d\'un mur plan, pas pour celui d\'un tube.'
    },
    {
      q: 'Laquelle de ces modifications augmente la perte par mètre d\'un tube de chauffage calorifugé ?',
      options: [
        'Poser un isolant plus épais',
        'Choisir un isolant de conductivité plus faible',
        'Installer le tube dans un local plus chaud',
        'Augmenter la température de l\'eau'
      ],
      answer: 3,
      correction: 'Le flux est proportionnel à l\'écart entre l\'eau et l\'air : une eau plus chaude augmente cet écart. Un local plus chaud le réduit. Une conductivité plus faible augmente la résistance, donc diminue la perte.'
    },
    {
      q: 'Pourquoi calorifuge-t-on les tubes d\'eau glacée à 7 °C dans un local à 25 °C ?',
      options: [
        'Pour éviter que l\'eau glacée gèle dans les tubes',
        'Pour empêcher le froid de dilater les tubes en acier',
        'Pour limiter le réchauffement de l\'eau et la condensation',
        'Pour augmenter la vitesse de l\'eau dans le réseau'
      ],
      answer: 2,
      correction: 'La chaleur du local passe vers l\'eau, qui se réchauffe. De plus, la vapeur d\'eau de l\'air se condense sur un tube nu à 7 °C. Le gel n\'est pas en cause : l\'eau est à 7 °C et l\'air à 25 °C.'
    },
    {
      q: 'Le calcul donne une perte de 12 W/m. Quelle puissance perd une tuyauterie de 40 m ?',
      options: ['0,3 W', '3,3 W', '52 W', '480 W'],
      answer: 3,
      correction: 'Chaque mètre perd 12 W :$$P = 12 \\times 40 = 480\\ \\text{W}$$Diviser 12 par 40 donne 0,3 : c\'est oublier que le flux linéique s\'exprime déjà par mètre.'
    },
    {
      q: 'Pourquoi néglige-t-on la résistance thermique d\'un tube en acier calorifugé ?',
      options: [
        'L\'acier conduit la chaleur bien mieux que l\'isolant',
        'L\'acier est à la même température que l\'air ambiant',
        'L\'acier est toujours plus épais que l\'isolant',
        'L\'acier renvoie la chaleur vers l\'eau du réseau'
      ],
      answer: 0,
      correction: 'La conductivité de l\'acier est environ mille fois plus grande que celle d\'un isolant, et la paroi est fine. Sa résistance est donc minuscule. Le tube est presque à la température de l\'eau, pas à celle de l\'air.'
    },
    {
      q: 'La nuit, le débit d\'une boucle d\'eau chaude est divisé par deux. La puissance perdue reste presque la même. Que devient la chute de température de l\'eau dans la boucle ?',
      options: [
        'Elle est divisée par deux',
        'Elle est multipliée par deux',
        'Elle reste la même',
        'Elle est multipliée par quatre'
      ],
      answer: 1,
      correction: 'La chute de température vaut $\\dfrac{P}{q_m \\times c}$. Pour la même puissance perdue, un débit deux fois plus faible donne une chute deux fois plus grande : chaque kilogramme d\'eau reste plus longtemps dans le tube.'
    }
  ],

  exercices: [
    {
      titre: 'Perte par mètre d\'un tube calorifugé',
      source: null,
      generate() {
        const a = (x, d) => parseFloat(x.toFixed(d));
        const lieu = pick([
          { t: 'la distribution de chauffage qui traverse le vide sanitaire d\'une résidence', tf: [65, 80], ta: [8, 14] },
          { t: 'la boucle d\'eau chaude sanitaire d\'un hôtel, dans un sous-sol', tf: [58, 63], ta: [12, 18] },
          { t: 'le départ de chauffage d\'une école, dans un local technique', tf: [70, 85], ta: [18, 24] }
        ]);
        const iso = pick([{ n: 'laine de verre', l: 0.035 }, { n: 'laine de roche', l: 0.038 }, { n: 'mousse élastomère', l: 0.04 }]);
        const D = pick([34, 42, 48, 60]), ep = pick([20, 25, 30, 40]);
        const tf = rand(lieu.tf[0], lieu.tf[1]), ta = rand(lieu.ta[0], lieu.ta[1]);
        const r1 = D / 2, r2 = r1 + ep, k = 2 * Math.PI * iso.l;
        const ln = a(Math.log(r2 / r1), 3), R = a(Math.log(r2 / r1) / k, 2);
        const phi = a((tf - ta) / R, 1);
        return {
          statement: `Mehdi vérifie ${lieu.t}. Le tube a un diamètre extérieur de ${D} mm. Il est entouré de ${ep} mm de ${iso.n}, de conductivité ${nb(iso.l, 3)} W/(m·K). L'eau est à ${tf} °C et l'air autour du tube à ${ta} °C.<br/><br/>Il veut comparer la perte de ce tube à la valeur annoncée dans l'étude.<br/><br/><strong>Quel est le flux linéique perdu, en W/m, arrondi au dixième ?</strong>`,
          answer: phi, tolerance: Math.max(0.2, a(phi * 0.02, 2)), unit: 'W/m',
          pieges: [(tf - ta) * k / Math.log((D + ep) / D), (tf - ta) * iso.l / Math.log(r2 / r1), tf / R],
          hint: 'Commence par les deux rayons : celui du tube nu est la moitié du diamètre, celui de l\'isolant s\'obtient en ajoutant l\'épaisseur. Calcule ensuite la résistance linéique.',
          solution: [
            `Rayons :$$\\begin{aligned} r_1 &= \\dfrac{${D}}{2} = ${r1}\\ \\text{mm} \\\\[8pt] r_2 &= ${r1} + ${ep} = ${r2}\\ \\text{mm} \\end{aligned}$$`,
            `Résistance thermique linéique :$$\\begin{aligned} R_{\\text{lin}} &= \\dfrac{\\ln\\left(\\dfrac{${r2}}{${r1}}\\right)}{2\\pi \\times ${fr(iso.l, 3)}} \\\\[8pt] R_{\\text{lin}} &= \\dfrac{${fr(ln, 3)}}{${fr(k, 3)}} = ${fr(R, 2)}\\ \\text{m·K/W} \\end{aligned}$$`,
            `Flux linéique :$$\\varphi = \\dfrac{${tf} - ${ta}}{${fr(R, 2)}} = ${fr(phi, 1)}\\ \\text{W/m}$$`
          ]
        };
      }
    },
    {
      titre: 'Température de l\'eau au bout du réseau',
      source: null,
      generate() {
        const a = (x, d) => parseFloat(x.toFixed(d));
        const lieu = pick([
          { t: 'Dans un hôtel, la boucle d\'eau chaude sanitaire part du ballon', fin: 'au retour de la boucle', t0: [58, 63], L: [8, 16], phi: [7, 11], q: [0.12, 0.22] },
          { t: 'Dans un lycée, un réseau enterré relie la chaufferie à l\'internat. L\'eau part de la chaufferie', fin: 'à l\'entrée de l\'internat', t0: [68, 80], L: [18, 32], phi: [14, 22], q: [0.8, 1.6] }
        ]);
        let t0, L, phi, q, P, d;
        do {
          t0 = rand(lieu.t0[0], lieu.t0[1]); L = 10 * rand(lieu.L[0], lieu.L[1]); phi = rand(lieu.phi[0], lieu.phi[1]);
          q = randFloat(lieu.q[0], lieu.q[1], 2); P = phi * L; d = a(P / (q * 4180), 1);
        } while (d < 0.6);
        const t1 = a(t0 - d, 1);
        return {
          statement: `${lieu.t} à ${t0} °C. Le tube calorifugé mesure ${L} m et perd ${phi} W par mètre. Le débit d'eau est de ${nb(q, 2)} kg/s.<br/><br/>L'exploitant veut savoir si l'eau arrive assez chaude. On prend 4 180 J/(kg·K) pour la capacité thermique massique de l'eau.<br/><br/><strong>Quelle est la température de l'eau ${lieu.fin}, en °C, arrondie au dixième ?</strong>`,
          answer: t1, tolerance: 0.15, unit: '°C',
          pieges: [t0 + d, t0 - phi / (q * 4180), d],
          hint: 'Calcule d\'abord la puissance perdue par tout le tube, puis la chute de température de l\'eau. Il reste à la retirer de la température de départ.',
          solution: [
            `Puissance perdue par le tube :$$P = ${phi} \\times ${L} = ${P}\\ \\text{W}$$`,
            `Chute de température de l'eau :$$\\begin{aligned} \\Delta\\theta &= \\dfrac{P}{q_m \\times c} \\\\[8pt] \\Delta\\theta &= \\dfrac{${P}}{${fr(q, 2)} \\times 4180} = ${fr(d, 1)}\\ \\text{°C} \\end{aligned}$$`,
            `Température à l'arrivée :$$\\theta = ${t0} - ${fr(d, 1)} = ${fr(t1, 1)}\\ \\text{°C}$$`
          ]
        };
      }
    },
    {
      titre: 'Énergie économisée par un calorifuge',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'Dans la chaufferie d\'une piscine, un tronçon d\'eau chaude est resté nu après une réparation', h: 8000, nu: [90, 130], iso: [14, 20], L: [6, 18] },
          { t: 'Dans le sous-sol d\'une copropriété, une partie du réseau de chauffage n\'est pas calorifugée', h: 5000, nu: [70, 110], iso: [10, 16], L: [15, 45] },
          { t: 'Dans une cuisine collective, le départ d\'eau chaude sanitaire n\'a jamais été isolé', h: 8760, nu: [45, 70], iso: [8, 12], L: [5, 15] }
        ]);
        const nu = rand(lieu.nu[0], lieu.nu[1]), iso = rand(lieu.iso[0], lieu.iso[1]), L = rand(lieu.L[0], lieu.L[1]);
        const P = (nu - iso) * L, E = Math.round(P * lieu.h / 1000);
        return {
          statement: `${lieu.t}. Ce tronçon mesure ${L} m et perd ${nu} W par mètre. Avec un calorifuge, il ne perdrait plus que ${iso} W par mètre. Le réseau reste chaud ${nb(lieu.h)} h par an.<br/><br/>Léa prépare un devis et veut annoncer le gain d'énergie au client.<br/><br/><strong>Quelle énergie le calorifuge fait-il économiser en un an, en kWh, arrondie à l'unité ?</strong>`,
          answer: E, tolerance: Math.max(1, Math.round(E * 0.005)), unit: 'kWh',
          pieges: [nu * L * lieu.h / 1000, P * lieu.h, iso * L * lieu.h / 1000, (nu - iso) * lieu.h / 1000],
          hint: 'Le gain par mètre est la différence entre les deux pertes. Une puissance en watts multipliée par une durée en heures donne des wattheures.',
          solution: [
            `Puissance économisée :$$(${nu} - ${iso}) \\times ${L} = ${P}\\ \\text{W}$$`,
            `Énergie économisée en un an, en divisant par 1 000 pour passer en kWh :$$\\begin{aligned} E &= \\dfrac{${P} \\times ${lieu.h}}{1000} \\\\[8pt] E &= ${E}\\ \\text{kWh} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Faut-il doubler l\'épaisseur du calorifuge ?',
      type: 'libre',
      source: null,
      enonce: 'Un client demande de doubler l\'épaisseur du calorifuge d\'un réseau de chauffage. Il pense diviser ses pertes par deux.<br/><br/>Le tube a un rayon extérieur de 25 mm. L\'isolant prévu a une conductivité de 0,036 W/(m·K) et une épaisseur de 35 mm. L\'eau est à 70 °C et le local à 15 °C.<br/><br/><strong>1. Calcule le flux linéique perdu avec 35 mm d\'isolant.<br/>2. Calcule-le avec 70 mm.<br/>3. Que réponds-tu au client ?</strong>',
      correction: [
        '<strong>1.</strong> Avec 35 mm, le rayon extérieur vaut 25 + 35 = 60 mm :$$\\begin{aligned} R_{\\text{lin}} &= \\dfrac{\\ln\\left(\\dfrac{60}{25}\\right)}{2\\pi \\times 0{,}036} = 3{,}87\\ \\text{m·K/W} \\\\[8pt] \\varphi &= \\dfrac{70 - 15}{3{,}87} = 14{,}2\\ \\text{W/m} \\end{aligned}$$',
        '<strong>2.</strong> Avec 70 mm, le rayon extérieur vaut 25 + 70 = 95 mm :$$\\begin{aligned} R_{\\text{lin}} &= \\dfrac{\\ln\\left(\\dfrac{95}{25}\\right)}{2\\pi \\times 0{,}036} = 5{,}90\\ \\text{m·K/W} \\\\[8pt] \\varphi &= \\dfrac{70 - 15}{5{,}90} = 9{,}3\\ \\text{W/m} \\end{aligned}$$',
        '<strong>3.</strong> Baisse de la perte :$$\\dfrac{14{,}2 - 9{,}3}{14{,}2} = 0{,}35 = 35\\ \\%$$La perte diminue d\'environ un tiers, pas de moitié. De plus, la couche extérieure est plus grande que la première : il faut presque trois fois plus d\'isolant.<br/><br/>Il faut donc comparer l\'énergie économisée au prix de l\'isolant et à la place disponible autour du tube.'
      ]
    },
    {
      titre: 'Calorifuger un réseau d\'eau glacée',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2018',
      enonce: 'Dans une piscine, la pompe à chaleur produit de l\'eau glacée au régime 5 °C / 11 °C. Le cahier des charges impose de calorifuger totalement le vase d\'expansion de ce circuit.<br/><br/>Dans la halle des bassins, l\'air est à 28 °C avec 65 % d\'humidité relative. Sa vapeur commence à se condenser à 21 °C.<br/><br/><strong>1. Que se passe-t-il sur un tube nu d\'eau glacée placé dans cet air ?<br/>2. Pourquoi faut-il aussi calorifuger le vase d\'expansion ?<br/>3. L\'isolant suffit-il s\'il laisse passer la vapeur d\'eau ?</strong>',
      correction: [
        '<strong>1.</strong> La surface du tube est presque à la température de l\'eau, entre 5 et 11 °C. Elle est plus froide que 21 °C : la vapeur d\'eau de l\'air se condense sur le tube, qui ruisselle.',
        '<strong>2.</strong> Le vase est relié au circuit froid : sa paroi peut descendre sous 21 °C et se couvrir d\'eau, comme les tubes.<br/><br/>Le calorifuge évite cette condensation, donc la corrosion et les gouttes. Il limite aussi le réchauffement de l\'eau glacée.',
        '<strong>3.</strong> Non. La vapeur traverserait l\'isolant et se condenserait contre le métal froid. L\'isolant se remplirait d\'eau et perdrait son efficacité.<br/><br/>Pour un réseau froid, il faut un isolant étanche à la vapeur, avec des joints collés sans interruption.'
      ]
    }
  ],

  probleme: {
    context: 'Le chauffage d\'une résidence passe par 120 m de tube calorifugé dans un vide sanitaire à 12 °C. Le tube en acier a un rayon extérieur de 20 mm. Il est entouré de 30 mm de laine de roche, de conductivité 0,038 W/(m·K). L\'eau est à 75 °C en moyenne, avec un débit de 0,9 kg/s. Le réseau fonctionne 1 800 h par an à ce régime.<br/><br/>Le syndic veut connaître le coût de ces pertes. On prend 0,10 € pour 1 kWh de chaleur et 4 180 J/(kg·K) pour la capacité thermique massique de l\'eau.',
    tasks: [
      'Calculer la résistance thermique linéique de l\'isolant.',
      'Calculer le flux linéique, puis la puissance perdue sur les 120 m.',
      'Calculer la chute de température de l\'eau dans ce tube.',
      'Calculer l\'énergie perdue en un an, puis son coût.'
    ],
    solutions: [
      'Le rayon extérieur de l\'isolant vaut 20 + 30 = 50 mm :$$\\begin{aligned} R_{\\text{lin}} &= \\dfrac{\\ln\\left(\\dfrac{50}{20}\\right)}{2\\pi \\times 0{,}038} \\\\[8pt] R_{\\text{lin}} &= \\dfrac{0{,}916}{0{,}239} = 3{,}83\\ \\text{m·K/W} \\end{aligned}$$',
      'Flux linéique :$$\\varphi = \\dfrac{75 - 12}{3{,}83} = 16{,}4\\ \\text{W/m}$$Puissance perdue :$$P = 16{,}4 \\times 120 = 1968\\ \\text{W}$$',
      'Chute de température :$$\\Delta\\theta = \\dfrac{1968}{0{,}9 \\times 4180} = 0{,}52\\ \\text{°C}$$L\'eau arrive presque à la température de départ : le débit est grand par rapport aux pertes.',
      'Énergie perdue en un an :$$\\begin{aligned} E &= 1{,}968 \\times 1800 \\\\[8pt] E &= 3542\\ \\text{kWh} \\end{aligned}$$Coût :$$3542 \\times 0{,}10 = 354\\ \\text{euros}$$'
    ],
    finalAnswer: 'Le tube perd 16,4 W/m, soit environ 2 kW. L\'eau ne refroidit que de 0,5 °C, mais la perte représente environ 3 540 kWh et 354 € par an. Une petite chute de température peut donc cacher une perte d\'énergie importante.'
  }
});
