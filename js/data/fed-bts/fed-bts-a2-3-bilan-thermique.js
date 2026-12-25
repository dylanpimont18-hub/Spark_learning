/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-a2-3-bilan-thermique.js
   Génie climatique : bilan thermique d'un bâtiment
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-a2-3-bilan-thermique',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Bilan thermique',
  subtitle: 'Déperditions d\'hiver, puissance de chauffage et apports d\'été',
  keywords: ['Déperditions', 'Coefficient U', 'Renouvellement d\'air', 'Pont thermique', 'Relance', 'Apports internes', 'GV'],

  cours: {
    intro: 'Un bureau d\'études doit choisir la chaudière d\'une maison en rénovation. Trop petite, elle laissera les occupants au froid en janvier. Trop grosse, elle coûtera plus cher et fonctionnera par à-coups.<br/><br/>Il faut donc calculer la puissance que le bâtiment perd par grand froid. C\'est l\'objet du bilan thermique.',
    principe: 'En hiver, une température intérieure constante signifie que le chauffage fournit exactement ce que le bâtiment perd. Cette chaleur part par deux chemins.<br/><br/><strong>Par l\'enveloppe.</strong> La chaleur traverse les murs, la toiture, le plancher bas et les vitres. Elle passe aussi par les ponts thermiques, là où l\'isolation est interrompue. Ce sont les déperditions par transmission.<br/><br/><strong>Par l\'air.</strong> L\'air neuf entre froid et l\'air extrait sort chaud. Il faut réchauffer l\'air neuf jusqu\'à la température de la pièce. Ce sont les déperditions par renouvellement d\'air.<br/><br/><strong>La relance.</strong> Après une baisse de nuit, il faut remonter la température du bâtiment. On ajoute pour cela une puissance de relance.<br/><br/><strong>En été</strong>, on fait le bilan inverse : on additionne les apports de chaleur du soleil, des occupants, de l\'éclairage et des machines. Les occupants apportent aussi de la vapeur d\'eau, que la climatisation doit retirer.',
    diagram: {
      title: 'Par où part la chaleur en hiver',
      svg: `
        <svg viewBox="0 0 360 262" role="img" aria-labelledby="bt-t bt-d">
          <title id="bt-t">Déperditions d'une maison en hiver</title>
          <desc id="bt-d">Coupe d'une maison. Des flèches rouges sortent par la toiture, les murs, les vitres, le plancher bas, un pont thermique et l'air extrait. Une flèche bleue montre l'air neuf qui entre.</desc>
          <path class="trait" d="M72 112L180 44L288 112M92 112V208H268V112"/>
          <path class="trait-doux" d="M263 164V196M273 164V196"/>
          <path class="chaud" d="M226 68L254 34M246.500 36L254 34L253.500 42"/>
          <path class="chaud" d="M272 136H308M301 131.500L309 136L301 140.500"/>
          <path class="chaud" d="M277 180H308M301 175.500L309 180L301 184.500"/>
          <path class="chaud" d="M180 212V240M175.500 233L180 241L184.500 233"/>
          <path class="chaud" d="M270 210L292 230M289 222.500L292 230L284 228.500"/>
          <path class="froid" d="M28 146H86M79 141.500L87 146L79 150.500"/>
          <path class="chaud" d="M88 180H30M37 175.500L29 180L37 184.500"/>
          <text class="texte" x="260" y="34" font-size="13">Toiture</text>
          <text class="texte" x="314" y="140" font-size="13">Murs</text>
          <text class="texte" x="314" y="184" font-size="13">Vitres</text>
          <text class="texte" x="170" y="240" font-size="13" text-anchor="end">Plancher bas</text>
          <text class="texte" x="352" y="248" font-size="13" text-anchor="end">Pont thermique</text>
          <text class="texte" x="26" y="137" font-size="13">Air neuf</text>
          <text class="texte" x="10" y="202" font-size="13">Air extrait</text>
          <text class="accent" x="180" y="150" font-size="13" text-anchor="middle">Intérieur θi</text>
          <text class="texte-doux" x="20" y="60" font-size="13">Extérieur θe</text>
        </svg>`,
      caption: 'La chaleur part par l\'enveloppe, par les ponts thermiques et avec l\'air extrait.'
    },
    definitions: [
      { term: 'Coefficient de transmission $U$', def: 'Puissance qui traverse 1 m² de paroi pour 1 °C d\'écart, en W/(m²·K). Plus $U$ est petit, plus la paroi est isolante.' },
      { term: 'Température extérieure de base', def: 'Température très froide propre à un lieu, utilisée pour choisir la puissance de chauffage. Elle dépend du département et de l\'altitude.' },
      { term: 'Pont thermique', def: 'Zone où l\'isolation est interrompue. Pour une jonction, on compte une perte par mètre de longueur, notée $\\psi$, en W/(m·K).' },
      { term: 'Coefficient de déperdition $GV$', def: 'Puissance totale perdue par le bâtiment pour 1 °C d\'écart, en W/K. Il décrit le bâtiment et ne dépend pas du temps qu\'il fait.' },
      { term: 'Puissance de relance', def: 'Puissance ajoutée aux déperditions pour remonter la température après une période de chauffage réduit.' },
      { term: 'Apport sensible et apport latent', def: 'L\'apport sensible augmente la température de l\'air. L\'apport latent est lié à la vapeur d\'eau : il augmente l\'humidité.' }
    ],
    formulas: [
      { tex: 'U = \\dfrac{1}{R_{\\text{si}} + \\sum \\dfrac{e}{\\lambda} + R_{\\text{se}}}', legende: '$U$ : coefficient de transmission (W/(m²·K))<br/>$e$ : épaisseur de chaque couche (m) ; $\\lambda$ : sa conductivité (W/(m·K))<br/>$R_{\\text{si}} + R_{\\text{se}}$ : résistances des surfaces, 0,17 m²·K/W pour un mur extérieur' },
      { tex: 'D_{\\text{t}} = \\left(\\sum U A + \\sum \\psi \\ell\\right) \\times (\\theta_{\\text{i}} - \\theta_{\\text{e}})', legende: '$D_{\\text{t}}$ : déperditions par transmission (W)<br/>$A$ : surface de chaque paroi (m²)<br/>$\\psi$ : coefficient d\'un pont thermique (W/(m·K)) ; $\\ell$ : sa longueur (m)' },
      { tex: 'D_{\\text{r}} = 0{,}34 \\times q_v \\times (\\theta_{\\text{i}} - \\theta_{\\text{e}})', legende: '$D_{\\text{r}}$ : déperditions par renouvellement d\'air (W)<br/>$q_v$ : débit d\'air neuf (m³/h)<br/>0,34 Wh/(m³·K) : énergie nécessaire pour chauffer 1 m³ d\'air de 1 °C' },
      { tex: 'GV = \\dfrac{D_{\\text{t}} + D_{\\text{r}}}{\\theta_{\\text{i}} - \\theta_{\\text{e}}}', legende: '$GV$ : coefficient de déperdition du bâtiment (W/K)' },
      { tex: 'P = D_{\\text{t}} + D_{\\text{r}} + S \\times f_{\\text{RH}}', legende: '$P$ : puissance de chauffage à installer (W)<br/>$S$ : surface chauffée (m²)<br/>$f_{\\text{RH}}$ : facteur de relance (W/m²), donné par la norme ou l\'énoncé' }
    ],
    method: {
      title: 'Calculer la puissance de chauffage d\'un bâtiment',
      steps: [
        'Relever la température intérieure voulue et la température extérieure de base, puis calculer l\'écart.',
        'Lister toutes les parois avec leur surface et leur coefficient $U$, sans oublier le plancher bas.',
        'Calculer les déperditions par transmission, ponts thermiques compris.',
        'Calculer les déperditions par renouvellement d\'air avec le débit d\'air neuf.',
        'Additionner, puis ajouter la puissance de relance si le chauffage est réduit la nuit.'
      ]
    },
    example: {
      statement: 'Un séjour est chauffé à 19 °C, avec une température extérieure de base de −5 °C. Il a 40 m² de mur ($U = 0{,}35$), 25 m² de toiture ($U = 0{,}20$) et 8 m² de vitres ($U = 1{,}8$), avec $U$ en W/(m²·K). Le débit d\'air neuf est de 90 m³/h.<br/><br/>Calculer la déperdition totale, puis le coefficient $GV$.',
      steps: [
        'Écart de température :$$\\theta_{\\text{i}} - \\theta_{\\text{e}} = 19 - (-5) = 24\\ \\text{°C}$$',
        'Déperditions par transmission :$$\\begin{aligned} \\text{Mur} &: 40 \\times 0{,}35 \\times 24 = 336\\ \\text{W} \\\\[8pt] \\text{Toiture} &: 25 \\times 0{,}20 \\times 24 = 120\\ \\text{W} \\\\[8pt] \\text{Vitres} &: 8 \\times 1{,}8 \\times 24 = 346\\ \\text{W} \\\\[8pt] D_{\\text{t}} &= 802\\ \\text{W} \\end{aligned}$$',
        'Déperditions par renouvellement d\'air :$$D_{\\text{r}} = 0{,}34 \\times 90 \\times 24 = 734\\ \\text{W}$$',
        'Déperdition totale et coefficient du bâtiment :$$\\begin{aligned} D &= 802 + 734 = 1536\\ \\text{W} \\\\[8pt] GV &= \\dfrac{1536}{24} = 64\\ \\text{W/K} \\end{aligned}$$'
      ],
      answer: 'Le séjour perd environ 1,5 kW par −5 °C, soit 64 W pour chaque degré d\'écart. Les 8 m² de vitres perdent autant que les 40 m² de mur.'
    },
    piege: '<strong>Se tromper dans l\'écart quand il gèle.</strong> Entre 19 °C et −5 °C, l\'écart est de 24 °C, et non de 14 °C : retirer un nombre négatif revient à l\'ajouter.<br/><br/>Vérifie aussi que l\'air neuf est bien compté. Dans l\'exemple, il représente presque la moitié des pertes.',
    recap: [
      'Les déperditions sont la somme des pertes par l\'enveloppe et par le renouvellement d\'air.',
      'Une paroi perd d\'autant plus que son coefficient $U$, sa surface et l\'écart de température sont grands.',
      'Le coefficient $GV$, en W/K, décrit le bâtiment et sert aussi au calcul du besoin annuel.',
      'La puissance installée comprend une part de relance si le chauffage est réduit la nuit.',
      'En été, le bilan additionne les apports du soleil, des occupants et des équipements, ainsi que la vapeur d\'eau.'
    ]
  },

  quiz: [
    {
      q: 'On compare deux murs de même surface. Le premier a un coefficient $U$ de 0,20 W/(m²·K), le second de 0,40 W/(m²·K). Que peut-on dire ?',
      options: [
        'Le premier mur perd deux fois plus de chaleur',
        'Le second mur perd deux fois plus de chaleur',
        'Le second mur est deux fois plus isolant',
        'Les deux murs perdent la même chaleur'
      ],
      answer: 1,
      correction: 'Le coefficient $U$ est la puissance qui traverse 1 m² pour 1 °C d\'écart : le doubler double la perte. Un coefficient $U$ élevé désigne donc une paroi peu isolante, à l\'inverse d\'une résistance thermique.'
    },
    {
      q: 'Une salle est à 20 °C et il fait −7 °C dehors. Quel écart de température utilise-t-on pour les déperditions ?',
      options: ['7 °C', '13 °C', '20 °C', '27 °C'],
      answer: 3,
      correction: 'On retire la température extérieure, qui est négative :$$20 - (-7) = 27\\ \\text{°C}$$La valeur 13 °C vient de l\'oubli du signe : elle correspondrait à +7 °C dehors.'
    },
    {
      q: 'D\'où vient le coefficient 0,34 de la formule des déperditions par renouvellement d\'air ?',
      options: [
        'De l\'énergie nécessaire pour chauffer 1 m³ d\'air de 1 °C',
        'Du rendement moyen d\'une installation de ventilation',
        'Du coefficient de transmission moyen d\'un mur isolé',
        'De la part d\'air neuf dans un logement bien ventilé'
      ],
      answer: 0,
      correction: 'Il se calcule avec la masse volumique et la capacité thermique massique de l\'air :$$\\dfrac{1{,}2 \\times 1004}{3600} = 0{,}34\\ \\text{Wh/(m}^3\\text{·K)}$$La division par 3 600 permet d\'utiliser un débit en m³/h et d\'obtenir des watts.'
    },
    {
      q: 'Un mur de 30 m² a un coefficient $U$ de 0,40 W/(m²·K). Il fait 20 °C dedans et 0 °C dehors. Quelle puissance perd-il ?',
      options: ['12 W', '150 W', '240 W', '1 500 W'],
      answer: 2,
      correction: 'On multiplie les trois grandeurs :$$0{,}40 \\times 30 \\times 20 = 240\\ \\text{W}$$La valeur 12 correspond à la perte pour 1 °C d\'écart. La valeur 1 500 vient d\'une division par $U$ : c\'est juste avec une résistance, pas avec $U$.'
    },
    {
      q: 'La température extérieure passe de −5 °C à +5 °C. Que devient le coefficient $GV$ du bâtiment ?',
      options: [
        'Il diminue, car le bâtiment perd moins de chaleur',
        'Il augmente, car l\'écart de température est plus faible',
        'Il devient nul, car il ne gèle plus à l\'extérieur',
        'Il ne change pas, car il décrit le bâtiment'
      ],
      answer: 3,
      correction: 'Le coefficient $GV$ est une puissance par degré d\'écart. Il dépend des parois et du débit d\'air neuf. C\'est la déperdition totale, en watts, qui diminue quand il fait moins froid.'
    },
    {
      q: 'Un bâtiment perd 2 000 W pour 25 °C d\'écart entre l\'intérieur et l\'extérieur. Combien vaut son coefficient $GV$ ?',
      options: ['80 W/K', '0,0125 W/K', '1 975 W/K', '50 000 W/K'],
      answer: 0,
      correction: 'On ramène la perte à 1 °C d\'écart :$$GV = \\dfrac{2000}{25} = 80\\ \\text{W/K}$$La valeur 0,0125 vient du rapport inversé, et 50 000 d\'une multiplication.'
    },
    {
      q: 'Pourquoi la puissance installée est-elle souvent plus grande que les déperditions calculées ?',
      options: [
        'La chaudière doit aussi chauffer l\'air extérieur',
        'La température intérieure est mal connue en hiver',
        'Il faut remonter la température après un ralenti',
        'Les occupants et les machines refroidissent les salles'
      ],
      answer: 2,
      correction: 'Compenser les pertes maintient seulement la température. Pour la remonter en quelques heures, il faut une puissance de relance. Les occupants et les machines réchauffent les salles : ils ne justifient pas une puissance plus grande.'
    },
    {
      q: 'On remplace les vieilles fenêtres d\'un logement et on renforce l\'isolation des murs, sans toucher à la ventilation. Que devient la part de l\'air neuf dans les déperditions ?',
      options: [
        'Elle augmente, car les autres pertes diminuent',
        'Elle diminue, car le logement est mieux isolé',
        'Elle ne change pas, car le débit d\'air est le même',
        'Elle devient nulle, car les fenêtres sont étanches'
      ],
      answer: 0,
      correction: 'Les watts perdus par l\'air neuf restent les mêmes, mais le total diminue : leur part augmente. C\'est pour cela que la ventilation double flux est intéressante dans un bâtiment très isolé.'
    },
    {
      q: 'Dans une salle de spectacle pleine en été, quel apport est à la fois sensible et latent ?',
      options: [
        'Le rayonnement du soleil à travers les vitres',
        'La chaleur dégagée par les projecteurs',
        'La chaleur et la vapeur dégagées par le public',
        'La chaleur qui traverse la toiture'
      ],
      answer: 2,
      correction: 'Les personnes réchauffent l\'air et y ajoutent de la vapeur d\'eau par la respiration et la transpiration. Le soleil, les projecteurs et la toiture n\'apportent que de la chaleur, sans vapeur.'
    }
  ],

  exercices: [
    {
      titre: 'Coefficient U d\'une paroi',
      source: null,
      generate() {
        const p = pick([
          { t: 'Le mur d\'une école est en béton', s: 'son', rs: 0.17, b: [0.16, 0.18, 0.2], lb: 2, i: 'de laine de verre', li: [0.032, 0.035], e: [0.12, 0.14, 0.16, 0.2] },
          { t: 'Le mur d\'une maison ancienne est en brique pleine', s: 'son', rs: 0.17, b: [0.22, 0.34], lb: 0.8, i: 'de laine de bois', li: [0.036, 0.038], e: [0.1, 0.12, 0.14, 0.16] },
          { t: 'La toiture-terrasse d\'un gymnase est une dalle en béton', s: 'sa', rs: 0.14, b: [0.18, 0.2], lb: 2, i: 'de polyuréthane', li: [0.022, 0.023], e: [0.08, 0.1, 0.12] }
        ]);
        const b = pick(p.b), li = pick(p.li), e = pick(p.e), a = (x, d) => parseFloat(x.toFixed(d));
        const Rb = a(b / p.lb, 2), Ri = a(e / li, 2), R = a(Rb + Ri + p.rs, 2), U = a(1 / R, 3);
        return {
          statement: `${p.t}, sur ${Math.round(b * 100)} cm d'épaisseur, avec une conductivité de ${nb(p.lb)} W/(m·K). Pendant la rénovation, on ajoute ${Math.round(e * 1000)} mm ${p.i}, de conductivité ${nb(li, 3)} W/(m·K). Les deux surfaces de la paroi comptent ensemble pour ${nb(p.rs, 2)} m²·K/W.<br/><br/>L'entreprise doit prouver la performance obtenue.<br/><br/><strong>Quel est le coefficient U de la paroi isolée, en W/(m²·K), arrondi au millième ?</strong>`,
          answer: U, tolerance: 0.003, unit: 'W/(m²·K)',
          pieges: [1 / (Rb + Ri), 1 / Ri, R, 1 / (Rb + p.rs)].filter(x => Math.abs(x - U) > 0.0032),
          hint: 'Calcule la résistance de chaque couche avec une épaisseur en mètres. Ajoute les surfaces, puis prends l\'inverse du total.',
          solution: [
            `Résistance de chaque couche :$$\\begin{aligned} \\dfrac{${fr(b, 2)}}{${fr(p.lb)}} &= ${fr(Rb, 2)}\\ \\text{m}^2\\text{·K/W} \\\\[8pt] \\dfrac{${fr(e, 2)}}{${fr(li, 3)}} &= ${fr(Ri, 2)}\\ \\text{m}^2\\text{·K/W} \\end{aligned}$$`,
            `Résistance totale, avec les surfaces :$$${fr(Rb, 2)} + ${fr(Ri, 2)} + ${fr(p.rs, 2)} = ${fr(R, 2)}\\ \\text{m}^2\\text{·K/W}$$`,
            `Coefficient de transmission :$$U = \\dfrac{1}{${fr(R, 2)}} = ${fr(U, 3)}\\ \\text{W/(m}^2\\text{·K)}$$`
          ]
        };
      }
    },
    {
      titre: 'Déperditions d\'un petit bâtiment',
      source: null,
      generate() {
        const l = pick([
          { t: 'une maison de plain-pied', ti: [19, 20], m: [70, 100], v: [12, 18], h: [80, 110], q: [90, 150] },
          { t: 'un cabinet d\'infirmiers', ti: [20, 22], m: [45, 65], v: [8, 14], h: [50, 70], q: [120, 200] },
          { t: 'un bureau de poste rural', ti: [18, 19], m: [55, 80], v: [10, 16], h: [60, 90], q: [150, 250] }
        ]);
        const ti = rand(l.ti[0], l.ti[1]), te = rand(-12, -4), d = ti - te;
        const Am = rand(l.m[0], l.m[1]), Av = rand(l.v[0], l.v[1]), At = rand(l.h[0], l.h[1]), q = 10 * rand(l.q[0] / 10, l.q[1] / 10);
        const Um = randFloat(0.2, 0.4, 2), Uv = randFloat(1.2, 1.8, 1), Ut = randFloat(0.12, 0.25, 2);
        const H = parseFloat((Um * Am + Uv * Av + Ut * At).toFixed(1)), Dt = Math.round(H * d), Dr = Math.round(0.34 * q * d), D = Dt + Dr;
        return {
          statement: `Une artisane doit remplacer la chaudière qui chauffe ${l.t} à ${ti} °C. La température extérieure de base est de ${String(te).replace('-', '−')} °C. Le bâtiment a ${Am} m² de murs (U = ${nb(Um, 2)}), ${At} m² de toiture (U = ${nb(Ut, 2)}) et ${Av} m² de vitres (U = ${nb(Uv, 1)}), avec U en W/(m²·K). La ventilation apporte ${q} m³/h d'air neuf.<br/><br/>Pour ce premier calcul, on néglige le plancher bas et les ponts thermiques.<br/><br/><strong>Quelle est la déperdition totale, en W, arrondie à l'unité ?</strong>`,
          answer: D, tolerance: Math.round(D * 0.006) + 2, unit: 'W',
          pieges: [Dt, (H + 0.34 * q) * (ti + te), Dt + q * d, H + 0.34 * q],
          hint: 'Calcule d\'abord l\'écart de température, en faisant attention au signe. Additionne ensuite les pertes des trois parois et celles de l\'air neuf.',
          solution: [
            `Écart de température :$$${ti} - (${te}) = ${d}\\ \\text{°C}$$`,
            `Pertes des parois pour 1 °C d'écart :$$\\begin{aligned} \\text{Murs} &: ${fr(Um, 2)} \\times ${Am} = ${fr(Um * Am, 2)} \\\\[8pt] \\text{Toiture} &: ${fr(Ut, 2)} \\times ${At} = ${fr(Ut * At, 2)} \\\\[8pt] \\text{Vitres} &: ${fr(Uv, 1)} \\times ${Av} = ${fr(Uv * Av, 1)} \\\\[8pt] \\text{Total} &: ${fr(H, 1)}\\ \\text{W/K} \\end{aligned}$$`,
            `Déperditions par transmission :$$D_{\\text{t}} = ${fr(H, 1)} \\times ${d} = ${Dt}\\ \\text{W}$$`,
            `Déperditions par renouvellement d'air :$$D_{\\text{r}} = 0{,}34 \\times ${q} \\times ${d} = ${Dr}\\ \\text{W}$$`,
            `Déperdition totale :$$D = ${Dt} + ${Dr} = ${D}\\ \\text{W}$$`
          ]
        };
      }
    },
    {
      titre: 'Apports de chaleur en été',
      source: null,
      generate() {
        const l = pick([
          { t: 'une salle de classe', n: [24, 34], qui: 'élèves', pc: [1, 2], Pp: 70, S: [55, 70], v: [10, 16] },
          { t: 'un plateau de bureaux', n: [10, 20], qui: 'personnes', pc: [10, 20], Pp: 75, S: [110, 180], v: [20, 35] },
          { t: 'une salle informatique', n: [14, 18], qui: 'étudiants', pc: [15, 19], Pp: 70, S: [60, 80], v: [8, 14] }
        ]);
        const n = rand(l.n[0], l.n[1]), pc = rand(l.pc[0], l.pc[1]), S = rand(l.S[0], l.S[1]), v = rand(l.v[0], l.v[1]);
        const Ppc = pick([90, 100, 120]), ecl = pick([5, 6, 8]), sol = pick([90, 110, 130]);
        const a = n * l.Pp, b = pc * Ppc, c = S * ecl, d = v * sol, T = a + b + c + d;
        return {
          statement: `Pour choisir un climatiseur, Hugo fait le bilan d'${l.t} un après-midi de juin. La salle accueille ${n} ${l.qui}, et chaque occupant dégage ${l.Pp} W de chaleur sensible. ${pc > 1 ? `Il y a ${pc} ordinateurs de ${Ppc} W` : `Il y a un ordinateur de ${Ppc} W`}. L'éclairage représente ${ecl} W par mètre carré, pour ${S} m² de sol. Le soleil apporte ${sol} W par mètre carré de vitre, pour ${v} m² de vitres.<br/><br/>On néglige les autres apports.<br/><br/><strong>Quelle est la somme des apports sensibles, en W ?</strong>`,
          answer: T, tolerance: 5, unit: 'W',
          pieges: [T - d, T - a, a + b + ecl + d, a + b + c + sol],
          hint: 'Traite les quatre sources une par une. Les apports donnés par mètre carré doivent être multipliés par la bonne surface : le sol ou les vitres.',
          solution: [
            `Apport de chaque source :$$\\begin{aligned} \\text{Personnes} &: ${n} \\times ${l.Pp} = ${a}\\ \\text{W} \\\\[8pt] \\text{Ordinateurs} &: ${pc} \\times ${Ppc} = ${b}\\ \\text{W} \\\\[8pt] \\text{Éclairage} &: ${S} \\times ${ecl} = ${c}\\ \\text{W} \\\\[8pt] \\text{Soleil} &: ${v} \\times ${sol} = ${d}\\ \\text{W} \\end{aligned}$$`,
            `Total :$$${a} + ${b} + ${c} + ${d} = ${T}\\ \\text{W}$$`
          ]
        };
      }
    },
    {
      titre: 'Vapeur d\'eau dans un restaurant',
      type: 'libre',
      source: null,
      enonce: 'Un soir d\'été, un restaurant accueille 80 personnes. Chacune apporte 90 g de vapeur d\'eau par heure. L\'air soufflé par la climatisation contient 9 g d\'eau par kilogramme d\'air sec, et l\'air de la salle ne doit pas dépasser 12 g/kg.<br/><br/>On prend 2 500 kJ pour condenser 1 kg de vapeur.<br/><br/><strong>1. Quelle masse de vapeur les clients apportent-ils en une heure ?<br/>2. Quel débit d\'air sec faut-il souffler pour l\'évacuer, en kg/s ?<br/>3. Quelle puissance correspond à la condensation de cette vapeur ?</strong>',
      correction: [
        '<strong>1.</strong> Masse de vapeur en une heure :$$80 \\times 90 = 7200\\ \\text{g} = 7{,}2\\ \\text{kg}$$',
        '<strong>2.</strong> Chaque kilogramme d\'air soufflé peut prendre 12 − 9 = 3 g d\'eau :$$\\begin{aligned} q_m &= \\dfrac{7200}{3} = 2400\\ \\text{kg/h} \\\\[8pt] q_m &= \\dfrac{2400}{3600} = 0{,}67\\ \\text{kg/s} \\end{aligned}$$',
        '<strong>3.</strong> Puissance latente, avec 7,2 kg de vapeur en 3 600 s :$$\\begin{aligned} P &= \\dfrac{7{,}2 \\times 2500}{3600} \\\\[8pt] P &= 5\\ \\text{kW} \\end{aligned}$$Cette puissance s\'ajoute aux apports sensibles. L\'oublier conduit à choisir une batterie froide trop petite.'
      ]
    },
    {
      titre: 'Puissance de chauffage d\'un musée',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2024',
      enonce: 'Pour la rénovation d\'un musée, le bureau d\'études a calculé les déperditions de 4 758 m² de locaux : 226 343 W par transmission, 11 684 W par infiltration d\'air et 38 613 W par renouvellement d\'air. Il a ajouté 85 650 W de relance, pour remonter la température de 2 °C en 2 h.<br/><br/>Pour ce cas et une inertie moyenne, la norme indique un facteur de relance de 16 W/m². La sous-station peut fournir 363 kW.<br/><br/><strong>1. Calcule les déperditions totales, puis la puissance à installer.<br/>2. La sous-station suffit-elle ?<br/>3. Compare la relance prévue à la valeur de la norme.</strong>',
      correction: [
        '<strong>1.</strong> Déperditions totales :$$226343 + 11684 + 38613 = 276640\\ \\text{W}$$Puissance à installer, avec la relance :$$276640 + 85650 = 362290\\ \\text{W}$$Soit environ 277 kW de déperditions et 362 kW à installer.',
        '<strong>2.</strong> Oui : 363 kW couvrent les 362 kW demandés. La valeur est très juste, mais elle comprend déjà la relance, qui ne sert que quelques heures.',
        '<strong>3.</strong> Relance prévue par mètre carré :$$\\dfrac{85650}{4758} = 18\\ \\text{W/m}^2$$C\'est un peu plus que les 16 W/m² de la norme. Le bureau d\'études a pris une petite marge : la température remontera plus vite.'
      ]
    },
    {
      titre: 'Isoler une façade par l\'extérieur',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2026',
      enonce: 'La façade d\'un immeuble de bureaux a un coefficient U de 0,407 W/(m²·K). Ses couches ont ensemble une résistance de 2,282 m²·K/W, sans compter les surfaces.<br/><br/>On ajoute à l\'extérieur 220 mm de ouate de cellulose, de conductivité 0,035 W/(m·K), et 60 mm de fibre de bois, de conductivité 0,036 W/(m·K). Les surfaces comptent pour 0,17 m²·K/W.<br/><br/><strong>1. Calcule la résistance des deux isolants ajoutés.<br/>2. Calcule le nouveau coefficient U.<br/>3. De quel pourcentage les pertes de la façade baissent-elles ?</strong>',
      correction: [
        '<strong>1.</strong> Résistance de chaque isolant :$$\\begin{aligned} R_{\\text{ouate}} &= \\dfrac{0{,}220}{0{,}035} = 6{,}286\\ \\text{m}^2\\text{·K/W} \\\\[8pt] R_{\\text{fibre}} &= \\dfrac{0{,}060}{0{,}036} = 1{,}667\\ \\text{m}^2\\text{·K/W} \\end{aligned}$$',
        '<strong>2.</strong> Résistance totale et coefficient U :$$\\begin{aligned} R &= 2{,}282 + 6{,}286 + 1{,}667 + 0{,}17 \\\\[8pt] R &= 10{,}405\\ \\text{m}^2\\text{·K/W} \\\\[8pt] U &= \\dfrac{1}{10{,}405} = 0{,}096\\ \\text{W/(m}^2\\text{·K)} \\end{aligned}$$',
        '<strong>3.</strong> Baisse des pertes, pour la même surface et le même écart de température :$$\\dfrac{0{,}407 - 0{,}096}{0{,}407} \\times 100 = 76\\ \\%$$La façade perd environ quatre fois moins de chaleur qu\'avant.'
      ]
    }
  ],

  probleme: {
    context: 'Un bureau indépendant de 60 m² est chauffé à 20 °C. La température extérieure de base est de −7 °C. Son enveloppe comprend 55 m² de murs ($U = 0{,}30$), 60 m² de toiture ($U = 0{,}18$), 60 m² de plancher bas ($U = 0{,}25$) et 12 m² de vitres ($U = 1{,}6$), avec $U$ en W/(m²·K). Les ponts thermiques mesurent 30 m, avec 0,5 W/(m·K). La ventilation apporte 180 m³/h d\'air neuf.<br/><br/>Le chauffage est réduit la nuit. On prend un facteur de relance de 10 W/m². Le client possède déjà une pompe à chaleur qui fournit 4 kW par −7 °C. On applique à toutes les parois le même écart de température.',
    tasks: [
      'Calculer la perte de l\'enveloppe pour 1 °C d\'écart, ponts thermiques compris.',
      'Calculer la perte due à l\'air neuf pour 1 °C d\'écart, puis le coefficient $GV$.',
      'Calculer la déperdition totale par −7 °C.',
      'Calculer la puissance à installer, puis dire si la pompe à chaleur suffit.',
      'Proposer une amélioration et calculer son effet : une ventilation double flux qui récupère 70 % de la chaleur de l\'air extrait.'
    ],
    solutions: [
      'Parois :$$\\begin{aligned} \\text{Murs} &: 55 \\times 0{,}30 = 16{,}5\\ \\text{W/K} \\\\[8pt] \\text{Toiture} &: 60 \\times 0{,}18 = 10{,}8\\ \\text{W/K} \\\\[8pt] \\text{Plancher} &: 60 \\times 0{,}25 = 15\\ \\text{W/K} \\\\[8pt] \\text{Vitres} &: 12 \\times 1{,}6 = 19{,}2\\ \\text{W/K} \\\\[8pt] \\text{Ponts} &: 30 \\times 0{,}5 = 15\\ \\text{W/K} \\end{aligned}$$Total de l\'enveloppe : 76,5 W/K.',
      'Air neuf :$$0{,}34 \\times 180 = 61{,}2\\ \\text{W/K}$$Coefficient du bâtiment :$$GV = 76{,}5 + 61{,}2 = 137{,}7\\ \\text{W/K}$$',
      'L\'écart vaut 20 − (−7) = 27 °C :$$D = 137{,}7 \\times 27 = 3718\\ \\text{W}$$',
      'Relance :$$60 \\times 10 = 600\\ \\text{W}$$Puissance à installer :$$3718 + 600 = 4318\\ \\text{W}$$La pompe à chaleur de 4 kW couvre les déperditions, mais pas la relance par −7 °C. On peut supprimer la baisse de nuit pendant les grands froids, ou prévoir un appoint.',
      'Avec 70 % de récupération, il reste 30 % de la perte due à l\'air neuf :$$61{,}2 \\times 0{,}30 = 18{,}4\\ \\text{W/K}$$Nouvelle déperdition :$$(76{,}5 + 18{,}4) \\times 27 = 2562\\ \\text{W}$$Avec la relance, il faut 3 162 W : la pompe à chaleur suffit.'
    ],
    finalAnswer: 'Le bureau perd 3,7 kW par −7 °C, avec un $GV$ de 138 W/K environ. Il faut installer 4,3 kW avec la relance : les 4 kW en place sont un peu justes. Une ventilation double flux ramène le besoin à 3,2 kW.'
  }
});
