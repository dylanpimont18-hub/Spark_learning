/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b1-1-production-chauffage.js
   Génie climatique : production de chauffage
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b1-1-production-chauffage',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Production de chauffage',
  subtitle: 'Générateurs en cascade, sous-station et échangeur à plaques',
  keywords: ['Chaudière', 'Pompe à chaleur', 'Réseau de chaleur', 'Cascade', 'Échangeur à plaques', 'DTLM', 'Bouteille de découplage'],

  cours: {
    intro: 'La chaufferie d\'un immeuble doit fournir assez de chaleur le jour le plus froid de l\'année, sans gaspiller le reste du temps. Elle peut associer des chaudières, une pompe à chaleur ou un raccordement à un réseau de chaleur urbain.<br/><br/>Dans une sous-station, la chaleur du réseau passe dans l\'eau du bâtiment à travers un échangeur à plaques. Le technicien doit savoir vérifier sa puissance.',
    principe: '<strong>Couvrir les besoins.</strong> La puissance installée doit dépasser la somme des besoins simultanés. La pleine puissance ne sert pourtant que quelques jours par an. On répartit donc la production entre plusieurs générateurs montés en <strong>cascade</strong> : le premier assure la base, les autres démarrent seulement si la demande augmente.<br/><br/><strong>Échanger la chaleur.</strong> Dans un échangeur à plaques, l\'eau chaude du primaire et l\'eau du secondaire circulent de part et d\'autre de plaques minces, sans se mélanger. À contre-courant, elles circulent en sens opposés.<br/><br/>La puissance échangée dépend de l\'écart de température entre les deux fluides. Cet écart n\'est pas le même aux deux extrémités, et il ne varie pas en ligne droite. On utilise donc une moyenne adaptée : l\'<strong>écart logarithmique moyen</strong> (DTLM).',
    diagram: {
      title: 'Températures dans un échangeur à contre-courant',
      svg: `
        <svg viewBox="0 0 360 256" role="img" aria-labelledby="pc-t pc-d">
          <title id="pc-t">Températures le long d'un échangeur à plaques à contre-courant</title>
          <desc id="pc-d">Le primaire entre à gauche à 80 °C et sort à droite à 50 °C. Le secondaire entre à droite à 40 °C et sort à gauche à 60 °C. L'écart entre les deux courbes vaut 20 kelvins à gauche et 10 kelvins à droite.</desc>
          <path class="axe" d="M60 34V220H300V34"/>
          <path class="chaud" d="M60 55Q180 125.700 300 160M174 105L183 114.500L170 115"/>
          <path class="froid" d="M60 125Q180 172 300 195M190 162L177 164.500L186 174"/>
          <path class="pointille" d="M72 62V129M288 157V192"/>
          <text class="texte" x="54" y="59" font-size="13" text-anchor="end">80 °C</text>
          <text class="texte" x="54" y="129" font-size="13" text-anchor="end">60 °C</text>
          <text class="texte" x="306" y="164" font-size="13">50 °C</text>
          <text class="texte" x="306" y="199" font-size="13">40 °C</text>
          <text class="texte" x="78" y="122" font-size="13">ΔT₁ = 20 K</text>
          <text class="texte" x="282" y="172" font-size="13" text-anchor="end">ΔT₂ = 10 K</text>
          <text class="texte" x="290" y="70" font-size="13" text-anchor="end">Primaire (eau du réseau)</text>
          <text class="texte" x="70" y="208" font-size="13">Secondaire (chauffage)</text>
          <text class="texte-doux" x="6" y="22" font-size="13">Température</text>
          <text class="texte-doux" x="180" y="242" font-size="13" text-anchor="middle">Longueur de l'échangeur</text>
        </svg>`,
      caption: 'Les deux fluides circulent en sens opposés. L\'écart de température passe de 20 K à 10 K.'
    },
    definitions: [
      { term: 'Cascade', def: 'Association de plusieurs générateurs mis en marche l\'un après l\'autre, selon la puissance demandée. Chacun fonctionne ainsi plus longtemps et s\'arrête moins souvent.' },
      { term: 'Relève', def: 'Fonctionnement où un générateur prend la place d\'un autre au-delà d\'une limite, par exemple une chaudière qui remplace une PAC par grand froid.' },
      { term: 'Bouteille de découplage', def: 'Réservoir vertical placé entre la production et la distribution. Il rend les débits des deux circuits indépendants. Il aide aussi à séparer l\'air et les boues.' },
      { term: 'Sous-station', def: 'Local où un bâtiment prend la chaleur d\'un réseau urbain, à travers un échangeur et un compteur d\'énergie.' },
      { term: 'Primaire et secondaire', def: 'Le primaire est le circuit qui apporte la chaleur. Le secondaire est celui qui la reçoit.' },
      { term: 'DTLM $\\Delta T_{\\text{lm}}$', def: 'Écart de température logarithmique moyen entre les deux fluides, en kelvins. Il représente l\'écart utile sur toute la surface de l\'échangeur.' },
      { term: 'Coefficient d\'échange $K$', def: 'Puissance transmise par mètre carré de plaque et par kelvin d\'écart, en W/(m²·K). Il baisse quand les plaques s\'encrassent.' }
    ],
    formulas: [
      { tex: 'P = q_m \\times c \\times (\\theta_{\\text{départ}} - \\theta_{\\text{retour}})', legende: '$P$ : puissance transportée par l\'eau (kW)<br/>$q_m$ : débit massique d\'eau (kg/s)<br/>$c$ : capacité thermique massique de l\'eau, 4,18 kJ/(kg·K)' },
      { tex: '\\Delta T_{\\text{lm}} = \\dfrac{\\Delta T_1 - \\Delta T_2}{\\ln\\left(\\dfrac{\\Delta T_1}{\\Delta T_2}\\right)}', legende: '$\\Delta T_1$, $\\Delta T_2$ : écarts entre les deux fluides à chaque extrémité (K)<br/>Si les deux écarts sont égaux, la formule ne s\'applique pas : le DTLM est égal à cet écart.' },
      { tex: 'P = K \\times A \\times \\Delta T_{\\text{lm}}', legende: '$P$ : puissance échangée (W)<br/>$K$ : coefficient d\'échange (W/(m²·K))<br/>$A$ : surface d\'échange (m²)' }
    ],
    method: {
      title: 'Vérifier un échangeur à contre-courant',
      steps: [
        'Faire un croquis avec les deux fluides en sens opposés et noter les quatre températures.',
        'Calculer l\'écart à chaque extrémité : entrée du primaire avec sortie du secondaire, puis sortie du primaire avec entrée du secondaire.',
        'Calculer le DTLM. Contrôler qu\'il se trouve entre les deux écarts et un peu sous leur moyenne.',
        'Calculer la puissance avec le coefficient d\'échange et la surface.',
        'Comparer cette puissance aux besoins du bâtiment.'
      ]
    },
    example: {
      statement: 'L\'échangeur d\'une sous-station fonctionne à contre-courant. L\'eau du réseau entre à 80 °C et sort à 50 °C. L\'eau du chauffage entre à 40 °C et sort à 60 °C. L\'échangeur a une surface de 3 m² et un coefficient d\'échange de 3 000 W/(m²·K).<br/><br/>Calculer le DTLM, puis la puissance échangée.',
      steps: [
        'Écarts aux deux extrémités :$$\\begin{aligned} \\Delta T_1 &= 80 - 60 = 20\\ \\text{K} \\\\[4pt] \\Delta T_2 &= 50 - 40 = 10\\ \\text{K} \\end{aligned}$$',
        'DTLM :$$\\begin{aligned} \\Delta T_{\\text{lm}} &= \\dfrac{\\Delta T_1 - \\Delta T_2}{\\ln\\left(\\dfrac{\\Delta T_1}{\\Delta T_2}\\right)} \\\\[8pt] \\Delta T_{\\text{lm}} &= \\dfrac{20 - 10}{\\ln(2)} = 14{,}4\\ \\text{K} \\end{aligned}$$',
        'Puissance échangée :$$\\begin{aligned} P &= K \\times A \\times \\Delta T_{\\text{lm}} \\\\[4pt] P &= 3000 \\times 3 \\times 14{,}4 \\\\[4pt] P &= 129600\\ \\text{W} \\end{aligned}$$'
      ],
      answer: 'Le DTLM est de 14,4 K et l\'échangeur transmet environ 130 kW.'
    },
    piege: '<strong>Associer les deux entrées, puis les deux sorties.</strong> À contre-courant, l\'eau qui entre au primaire est en face de l\'eau qui sort du secondaire. Fais toujours le croquis avant de calculer les écarts.<br/><br/>Autre piège : prendre la moyenne simple des deux écarts, 15 K au lieu de 14,4 K. Elle surestime l\'écart utile, donc on choisit un échangeur trop petit.',
    recap: [
      'La puissance installée doit couvrir la somme des besoins simultanés.',
      'En cascade, les générateurs démarrent l\'un après l\'autre, selon la demande.',
      'La bouteille de découplage rend indépendants les débits de la production et de la distribution.',
      'À contre-courant, chaque écart se calcule à une même extrémité de l\'échangeur.',
      'Le DTLM est toujours inférieur ou égal à la moyenne des deux écarts.'
    ]
  },

  quiz: [
    {
      q: 'Dans une chaufferie, trois chaudières sont montées en cascade. Comment fonctionnent-elles à la mi-saison ?',
      options: [
        'Les trois tournent ensemble, chacune au tiers de la demande',
        'Une seule tourne et la suivante démarre si la demande augmente',
        'La plus puissante tourne et les deux autres servent de secours',
        'Elles tournent chacune leur tour, une heure sur trois'
      ],
      answer: 1,
      correction: 'La cascade engage les générateurs un par un, selon la puissance demandée. L\'ordre est souvent changé de temps en temps pour répartir l\'usure, mais ce n\'est pas ce qui adapte la puissance.'
    },
    {
      q: 'Quel est le rôle de l\'échangeur à plaques d\'une sous-station ?',
      options: [
        'Transmettre la chaleur sans mélanger les deux eaux',
        'Mélanger l\'eau du réseau avec celle du bâtiment',
        'Augmenter la pression de l\'eau du bâtiment',
        'Stocker la chaleur du réseau pour les heures de pointe'
      ],
      answer: 0,
      correction: 'Les plaques séparent les deux circuits : pression, qualité d\'eau et fuites restent indépendantes. Le stockage demande un ballon, car un échangeur contient très peu d\'eau.'
    },
    {
      q: 'Un échangeur à contre-courant reçoit une eau primaire de 90 °C à 60 °C et une eau secondaire de 50 °C à 70 °C. Quels sont les écarts aux deux extrémités ?',
      options: ['40 K et 10 K', '30 K et 20 K', '20 K et 10 K', '40 K et 20 K'],
      answer: 2,
      correction: 'L\'entrée du primaire est en face de la sortie du secondaire : 90 − 70 = 20 K. À l\'autre bout : 60 − 50 = 10 K. La réponse 40 K associe les deux entrées, et 30 K et 20 K sont les variations de température de chaque fluide.'
    },
    {
      q: 'Un technicien utilise la moyenne simple des deux écarts au lieu du DTLM pour choisir la surface d\'un échangeur. Quelle est la conséquence ?',
      options: [
        'L\'échangeur choisi est trop grand',
        'La surface ne change pas du tout',
        'L\'échangeur choisi fuit plus vite',
        'L\'échangeur choisi est trop petit'
      ],
      answer: 3,
      correction: 'La moyenne simple est plus grande que le DTLM. Or la surface est la puissance divisée par $K$ et par l\'écart : un écart surestimé donne une surface trop faible.'
    },
    {
      q: 'Les plaques d\'un échangeur se couvrent de tartre. Que devient la puissance échangée, à températures égales ?',
      options: [
        'Elle augmente, car la plaque est plus épaisse',
        'Elle ne change pas, car la surface est la même',
        'Elle diminue, car le coefficient d\'échange baisse',
        'Elle diminue, car l\'écart logarithmique moyen baisse'
      ],
      answer: 2,
      correction: 'Le tartre conduit mal la chaleur : il réduit $K$. La question fixe les températures, donc l\'écart moyen ne change pas.'
    },
    {
      q: 'Une chaudière à bois ne doit pas recevoir une eau de retour trop froide. Quel montage la protège ?',
      options: [
        'Une vanne à trois voies qui mélange de l\'eau chaude au retour',
        'Une soupape de sécurité placée sur le départ de la chaudière',
        'Un clapet anti-retour placé à l\'entrée de la chaudière',
        'Un purgeur automatique placé en haut de la bouteille'
      ],
      answer: 0,
      correction: 'La vanne renvoie une partie de l\'eau chaude du départ vers le retour. L\'eau qui entre dans la chaudière est assez chaude : les fumées ne se condensent pas sur ses parois, ce qui évite la corrosion et les dépôts.'
    },
    {
      q: 'À quoi sert une bouteille de découplage dans une chaufferie ?',
      options: [
        'À augmenter la puissance des chaudières quand il fait très froid',
        'À rendre les débits de production et de distribution indépendants',
        'À absorber la dilatation de l\'eau pendant la montée en température',
        'À mesurer l\'énergie consommée par chaque départ du bâtiment'
      ],
      answer: 1,
      correction: 'Dans la bouteille, la pression varie très peu : la pompe d\'un circuit ne perturbe pas celle de l\'autre. La dilatation de l\'eau est le rôle du vase d\'expansion.'
    },
    {
      q: 'Un bâtiment demande 58 kW avec un régime d\'eau de 70 °C au départ et 50 °C au retour. Quel débit massique faut-il ?',
      options: ['0,20 kg/s', '13,9 kg/s', '0,28 kg/s', '0,69 kg/s'],
      answer: 3,
      correction: 'On utilise l\'écart entre départ et retour :$$q_m = \\dfrac{58}{4{,}18 \\times 20} = 0{,}69\\ \\text{kg/s}$$La valeur 0,20 kg/s utilise la température de départ, 70, à la place de l\'écart, et 0,28 kg/s celle du retour.'
    },
    {
      q: 'Une chaufferie alimente un circuit à 45 °C, un à 60 °C et un à 80 °C. Quelle température de départ doit-elle produire ?',
      options: ['45 °C', '60 °C', '62 °C', '80 °C'],
      answer: 3,
      correction: 'On règle la production sur le besoin le plus élevé. Une vanne de mélange abaisse ensuite la température des autres circuits. Une production à 62 °C, la moyenne, ne pourrait pas alimenter le circuit à 80 °C.'
    }
  ],

  exercices: [
    {
      titre: 'Débit d\'un départ de chaufferie',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'des radiateurs d\'un collège', p: [80, 220], r: [[70, 50], [60, 45], [70, 55]] },
          { t: 'du plancher chauffant d\'une médiathèque', p: [15, 45], r: [[40, 33], [38, 32], [45, 35]] },
          { t: 'des batteries chaudes d\'une salle de spectacle', p: [100, 300], r: [[80, 60], [70, 50]] }
        ]);
        const p = rand(...lieu.p), [td, tr] = pick(lieu.r);
        const qm = parseFloat((p / (4.18 * (td - tr))).toFixed(3));
        const qv = parseFloat((qm * 3.6).toFixed(1));
        return {
          statement: `Clara règle le débit du départ ${lieu.t}. Ce circuit doit transporter ${p} kW. L'eau part à ${td} °C et revient à ${tr} °C.<br/><br/>Son appareil de mesure affiche des m³/h. On prend 4,18 kJ/(kg·K) pour la capacité thermique massique de l'eau, et 1 m³ d'eau pèse 1 000 kg.<br/><br/><strong>Quel débit Clara doit-elle obtenir, en m³/h, arrondi au dixième ?</strong>`,
          answer: qv, tolerance: Math.max(0.06, 0.01 * qv), unit: 'm³/h',
          pieges: [p / (4.18 * (td - tr)), p / (4.18 * td) * 3.6],
          hint: 'La puissance et l\'écart de température donnent un débit en kg/s. Pour passer en m³/h, compte les secondes d\'une heure et les kilogrammes d\'un mètre cube.',
          solution: [
            `Débit massique :$$\\begin{aligned} q_m &= \\dfrac{P}{c \\times (\\theta_{\\text{départ}} - \\theta_{\\text{retour}})} \\\\[8pt] q_m &= \\dfrac{${p}}{4{,}18 \\times (${td} - ${tr})} \\\\[8pt] q_m &= ${fr(qm, 3)}\\ \\text{kg/s} \\end{aligned}$$`,
            `Débit volumique :$$q_v = \\dfrac{${fr(qm, 3)} \\times 3600}{1000} = ${fr(qv, 1)}\\ \\text{m}^3\\text{/h}$$`
          ]
        };
      }
    },
    {
      titre: 'Écart logarithmique moyen d\'une sous-station',
      source: null,
      generate() {
        const lieu = pick(['d\'une résidence étudiante', 'd\'un centre commercial', 'd\'un hôpital de jour']);
        let a, b, c, d, e1, e2, lm;
        do {
          a = rand(80, 105); b = rand(48, 70); c = rand(38, 60); d = rand(55, 75);
          e1 = a - d; e2 = b - c;
          lm = parseFloat(((e1 - e2) / Math.log(e1 / e2)).toFixed(1));
        } while (e2 < 5 || e2 > 14 || e1 < 2.2 * e2 || e1 > 40 || d - c < 10 || d - c > 30 || a - b < 20);
        const pieges = [(e1 + e2) / 2];
        const f1 = a - c, f2 = b - d;
        if (f2 > 0) { const co = (f1 - f2) / Math.log(f1 / f2); if (Math.abs(co - lm) > 0.3) pieges.push(co); }
        return {
          statement: `L'échangeur à plaques de la sous-station ${lieu} fonctionne à contre-courant. Un matin d'hiver, le technicien relève quatre températures. L'eau du réseau urbain entre à ${a} °C et ressort à ${b} °C. L'eau du chauffage arrive à ${c} °C et repart à ${d} °C.<br/><br/>Pour suivre l'encrassement de l'échangeur, il calcule d'abord l'écart logarithmique moyen.<br/><br/><strong>Quel est cet écart, en K, arrondi au dixième ?</strong>`,
          answer: lm, tolerance: 0.15, unit: 'K',
          pieges,
          hint: 'Dessine les deux fluides en sens opposés. L\'entrée du réseau est en face de la sortie du chauffage.',
          solution: [
            `Écarts aux deux extrémités :$$\\begin{aligned} \\Delta T_1 &= ${a} - ${d} = ${e1}\\ \\text{K} \\\\[4pt] \\Delta T_2 &= ${b} - ${c} = ${e2}\\ \\text{K} \\end{aligned}$$`,
            `Écart logarithmique moyen :$$\\begin{aligned} \\Delta T_{\\text{lm}} &= \\dfrac{\\Delta T_1 - \\Delta T_2}{\\ln\\left(\\dfrac{\\Delta T_1}{\\Delta T_2}\\right)} \\\\[8pt] \\Delta T_{\\text{lm}} &= \\dfrac{${e1} - ${e2}}{\\ln\\left(\\dfrac{${e1}}{${e2}}\\right)} = ${fr(lm, 1)}\\ \\text{K} \\end{aligned}$$`,
            `Vérification : le résultat est compris entre ${e2} K et ${e1} K, sous la moyenne simple de ${nb((e1 + e2) / 2, 1)} K.`
          ]
        };
      }
    },
    {
      titre: 'Surface d\'un échangeur à plaques',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un groupe scolaire', p: [120, 260] },
          { t: 'd\'une piscine', p: [250, 500] },
          { t: 'd\'un immeuble de quarante logements', p: [150, 320] }
        ]);
        let p, k, e1, e2, lm, s;
        do {
          p = 10 * rand(lieu.p[0] / 10, lieu.p[1] / 10); k = 100 * rand(28, 45);
          e2 = rand(5, 12); e1 = rand(Math.ceil(2.5 * e2), 35);
          lm = parseFloat(((e1 - e2) / Math.log(e1 / e2)).toFixed(1));
          s = parseFloat((p * 1000 / (k * lm)).toFixed(1));
        } while (s < 2.5);
        return {
          statement: `Le bureau d'études choisit l'échangeur à plaques de la sous-station ${lieu.t}. Il doit transmettre ${p} kW à contre-courant. Entre les deux eaux, l'écart de température est de ${e1} K à une extrémité et de ${e2} K à l'autre.<br/><br/>Le fabricant indique un coefficient d'échange de ${nb(k)} W/(m²·K).<br/><br/><strong>Quelle surface d'échange faut-il, en m², arrondie au dixième ?</strong>`,
          answer: s, tolerance: Math.max(0.06, 0.012 * s), unit: 'm²',
          pieges: [p * 1000 / (k * (e1 + e2) / 2), p * 1000 / (k * e1), p * 1000 / (k * e2)],
          hint: 'Calcule d\'abord l\'écart logarithmique moyen. Isole ensuite la surface dans la formule de la puissance, avec la puissance en watts.',
          solution: [
            `Écart logarithmique moyen :$$\\Delta T_{\\text{lm}} = \\dfrac{${e1} - ${e2}}{\\ln\\left(\\dfrac{${e1}}{${e2}}\\right)} = ${fr(lm, 1)}\\ \\text{K}$$`,
            `Surface d'échange, avec la puissance en watts :$$\\begin{aligned} A &= \\dfrac{P}{K \\times \\Delta T_{\\text{lm}}} \\\\[8pt] A &= \\dfrac{${p * 1000}}{${k} \\times ${fr(lm, 1)}} = ${fr(s, 1)}\\ \\text{m}^2 \\end{aligned}$$`,
            'On choisit dans le catalogue une surface au moins égale, avec une marge pour l\'encrassement.'
          ]
        };
      }
    },
    {
      titre: 'La production d\'un centre aquatique suffit-elle ?',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2023',
      enonce: 'La chaufferie d\'un centre aquatique associe un raccordement au réseau de chaleur, de 650 kW, et deux chaudières au gaz de 254 kW chacune. En été, le réseau de chaleur est à l\'arrêt.<br/><br/><table><tr><th>Départ</th><th>Puissance</th><th>Régime d\'eau</th></tr><tr><td>Eau chaude sanitaire</td><td>180 kW</td><td>80/60 °C</td></tr><tr><td>Bassins</td><td>304 kW</td><td>80/60 °C</td></tr><tr><td>Radiateurs</td><td>10 kW</td><td>60/45 °C</td></tr><tr><td>Centrales d\'air</td><td>455 kW</td><td>80/60 °C</td></tr><tr><td>Plancher chauffant</td><td>18 kW</td><td>50/40 °C</td></tr></table><br/>En été, seuls l\'eau chaude sanitaire et les bassins sont alimentés.<br/><br/><strong>1. Compare la puissance installée et les besoins, en hiver puis en été.<br/>2. Quelle température de départ la chaufferie doit-elle produire ? Comment alimenter alors le plancher chauffant ?<br/>3. Une chaudière tombe en panne en été. Que se passe-t-il ?</strong>',
      correction: [
        '<strong>1.</strong> En hiver :$$\\begin{aligned} P_{\\text{installée}} &= 650 + 2 \\times 254 \\\\[4pt] P_{\\text{installée}} &= 1158\\ \\text{kW} \\\\[8pt] P_{\\text{besoins}} &= 180 + 304 + 10 \\\\ &\\quad + 455 + 18 \\\\[4pt] P_{\\text{besoins}} &= 967\\ \\text{kW} \\end{aligned}$$La production suffit, avec 191 kW de réserve.',
        'En été, les deux chaudières fournissent 508 kW pour un besoin de :$$180 + 304 = 484\\ \\text{kW}$$La production suffit, avec seulement 24 kW de réserve.',
        '<strong>2.</strong> La chaufferie doit produire 80 °C, la température la plus élevée demandée par les départs.<br/><br/>Le plancher demande 50 °C. Une vanne à trois voies mélange l\'eau à 80 °C avec l\'eau de retour du plancher pour obtenir cette température.',
        '<strong>3.</strong> Il reste 254 kW pour 484 kW de besoins. Il faut donner la priorité à l\'eau chaude sanitaire, qui demande 180 kW, et laisser le reste, soit 74 kW, aux bassins. Leur grand volume d\'eau refroidit lentement, ce qui laisse du temps pour réparer.'
      ]
    },
    {
      titre: 'Réduire l\'abonnement d\'une sous-station',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2026',
      enonce: 'Un bâtiment de bureaux de 2 339 m² est raccordé à un réseau de chaleur. Ses déperditions sont de 27 W/m², et le bureau d\'études ajoute 10 % à la puissance de chauffage. Les douches des ateliers demandent 140 kW pendant quinze minutes, une fois par jour, si l\'eau chaude est produite instantanément.<br/><br/>L\'abonnement coûte 64 € HT par an et par kW souscrit, avec une TVA de 5,5 %.<br/><br/>Pour réduire l\'abonnement, on propose de souscrire seulement la puissance de chauffage. Un ballon d\'eau de chauffage stockerait 126 000 kJ pour les douches.<br/><br/><strong>1. Calcule la puissance de chauffage, arrondie au kW supérieur.<br/>2. Calcule l\'abonnement annuel TTC sans ballon, puis avec ballon.<br/>3. En combien de temps toute la puissance de la sous-station recharge-t-elle le ballon ?<br/>4. Pendant cette recharge, le chauffage est coupé. Pourquoi est-ce acceptable ?</strong>',
      correction: [
        '<strong>1.</strong> Puissance de chauffage :$$27 \\times 2339 \\times 1{,}10 = 69468\\ \\text{W}$$On retient 70 kW.',
        '<strong>2.</strong> Sans ballon, il faut souscrire 70 + 140 = 210 kW :$$210 \\times 64 \\times 1{,}055 = 14179\\ \\text{euros}$$Avec ballon, 70 kW suffisent :$$70 \\times 64 \\times 1{,}055 = 4726\\ \\text{euros}$$L\'économie est de 9 453 € TTC par an.',
        '<strong>3.</strong> Durée de recharge :$$\\begin{aligned} t &= \\dfrac{Q}{P} = \\dfrac{126000}{70} \\\\[8pt] t &= 1800\\ \\text{s} \\end{aligned}$$La recharge dure 30 minutes.',
        '<strong>4.</strong> Un bâtiment bien isolé se refroidit lentement : les murs, les planchers et l\'eau des radiateurs contiennent de la chaleur. Une coupure de 30 minutes se remarque à peine.'
      ]
    }
  ],

  probleme: {
    context: 'Un immeuble de bureaux est raccordé à un réseau de chaleur. Son échangeur à plaques fonctionne à contre-courant.<br/><br/>L\'eau du réseau entre à 75 °C et sort à 45 °C. L\'eau du chauffage entre à 35 °C et sort à 55 °C. L\'échangeur a une surface de 4 m² et un coefficient d\'échange de 2 800 W/(m²·K) quand il est propre.<br/><br/>Les jours les plus froids, l\'immeuble demande 150 kW.',
    tasks: [
      'Calculer les écarts de température aux deux extrémités, puis l\'écart logarithmique moyen.',
      'Calculer la puissance de l\'échangeur propre et la comparer au besoin.',
      'Calculer le débit massique d\'eau du réseau pour cette puissance.',
      'Après trois hivers, le coefficient d\'échange est tombé à 2 400 W/(m²·K). Refaire le calcul de puissance avec les mêmes températures, puis conclure.'
    ],
    solutions: [
      'Écarts aux extrémités :$$\\begin{aligned} \\Delta T_1 &= 75 - 55 = 20\\ \\text{K} \\\\[4pt] \\Delta T_2 &= 45 - 35 = 10\\ \\text{K} \\end{aligned}$$Écart logarithmique moyen :$$\\Delta T_{\\text{lm}} = \\dfrac{20 - 10}{\\ln(2)} = 14{,}4\\ \\text{K}$$',
      'Puissance de l\'échangeur propre :$$\\begin{aligned} P &= K \\times A \\times \\Delta T_{\\text{lm}} \\\\[4pt] P &= 2800 \\times 4 \\times 14{,}4 \\\\[4pt] P &= 161280\\ \\text{W} \\end{aligned}$$L\'échangeur fournit environ 161 kW, pour un besoin de 150 kW. Il suffit, avec 11 kW de réserve.',
      'Débit d\'eau du réseau, avec un écart de 75 − 45 = 30 K :$$\\begin{aligned} q_m &= \\dfrac{P}{c \\times \\Delta\\theta} \\\\[8pt] q_m &= \\dfrac{161}{4{,}18 \\times 30} = 1{,}28\\ \\text{kg/s} \\end{aligned}$$',
      'Puissance de l\'échangeur encrassé :$$\\begin{aligned} P &= 2400 \\times 4 \\times 14{,}4 \\\\[4pt] P &= 138240\\ \\text{W} \\end{aligned}$$Il ne fournit plus que 138 kW : il manque 12 kW les jours les plus froids. Il faut nettoyer ou détartrer les plaques avant l\'hiver.'
    ],
    finalAnswer: 'Propre, l\'échangeur transmet 161 kW et couvre le besoin de 150 kW. Encrassé, il tombe à 138 kW et ne suffit plus. Le suivi du coefficient d\'échange permet de prévoir le nettoyage au bon moment.'
  }
});
