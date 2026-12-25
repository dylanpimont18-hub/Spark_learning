/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b4-1-reseaux-hydrauliques.js
   Génie climatique : réseaux hydrauliques
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b4-1-reseaux-hydrauliques',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Réseaux hydrauliques',
  subtitle: 'Composants, débit, circulateur et vase d\'expansion',
  keywords: ['Réseau bitube', 'Équilibrage', 'Vase d\'expansion', 'Bouteille de découplage', 'Circulateur', 'Puissance hydraulique'],

  cours: {
    intro: 'Dans un immeuble, l\'eau chaude quitte la chaudière, traverse les radiateurs puis revient se réchauffer. Un circulateur la fait tourner jour et nuit pendant toute la saison de chauffe.<br/><br/>Le technicien doit savoir lire ce réseau, calculer le débit nécessaire et vérifier que le circulateur ne consomme pas plus que prévu.',
    principe: 'L\'eau transporte la chaleur. Pour une puissance donnée, plus l\'écart entre le départ et le retour est petit, plus le <strong>débit</strong> doit être grand.<br/><br/><strong>Distribution.</strong> Dans un réseau bitube, un tube aller et un tube retour desservent tous les émetteurs, placés en parallèle. Dans un réseau en pieuvre, chaque émetteur a ses deux tubes, qui partent d\'un collecteur.<br/><br/><strong>Équilibrage.</strong> L\'eau passe plus facilement par les émetteurs proches du circulateur. Les vannes d\'équilibrage freinent ces circuits favorisés pour que les plus éloignés reçoivent leur débit.<br/><br/><strong>Circulateur.</strong> Dans un circuit fermé, il compense seulement les pertes de charge. La hauteur du bâtiment ne compte pas : l\'eau qui redescend aide celle qui monte.<br/><br/><strong>Sécurité.</strong> L\'eau se dilate en chauffant. Le vase d\'expansion absorbe ce volume, et la soupape de sécurité s\'ouvre si la pression devient trop forte.<br/><br/><strong>Eau glycolée.</strong> Un circuit exposé au gel reçoit un antigel. L\'eau glycolée transporte un peu moins de chaleur et crée plus de pertes de charge que l\'eau : on ne l\'emploie que là où elle est nécessaire.',
    diagram: {
      title: 'Un réseau bitube et ses composants',
      svg: `
        <svg viewBox="0 0 360 290" role="img" aria-labelledby="rh-t rh-d">
          <title id="rh-t">Schéma de principe d'un réseau de chauffage bitube</title>
          <desc id="rh-d">Une chaudière alimente deux émetteurs placés en parallèle entre un tube aller et un tube retour. Le circulateur est sur l'aller. Une vanne d'équilibrage est placée à la sortie de chaque émetteur. Le vase d'expansion est raccordé au retour et la soupape de sécurité au départ de la chaudière.</desc>
          <rect class="trait" x="25" y="112" width="80" height="54"/>
          <text class="texte" x="65" y="144" font-size="13" text-anchor="middle">Chaudière</text>
          <path class="chaud" d="M65 112V50H113M137 50H315V100M190 50V100M65 84H50"/>
          <circle class="trait" cx="125" cy="50" r="12"/>
          <path class="trait" d="M119 40L137 50L119 60"/>
          <text class="texte" x="125" y="28" font-size="13" text-anchor="middle">Circulateur</text>
          <path class="trait" d="M38 84L50 78V90ZM38 84L32 96H44ZM38 84V80L33 77L43 74L33 71L38 68"/>
          <text class="texte" x="2" y="58" font-size="13">Soupape</text>
          <rect class="trait" x="160" y="100" width="60" height="34"/>
          <rect class="trait" x="285" y="100" width="60" height="34"/>
          <text class="texte" x="190" y="122" font-size="13" text-anchor="middle">Émetteur</text>
          <text class="texte" x="315" y="122" font-size="13" text-anchor="middle">Émetteur</text>
          <path class="froid" d="M190 134V166M190 186V230M315 134V166M315 186V230M315 230H65V166M100 230V250"/>
          <path class="trait" d="M183 166H197L183 186H197ZM308 166H322L308 186H322Z"/>
          <text class="texte" x="252" y="174" font-size="13" text-anchor="middle">Vannes</text>
          <text class="texte" x="252" y="190" font-size="13" text-anchor="middle">d'équilibrage</text>
          <circle class="trait" cx="100" cy="264" r="14"/>
          <path class="trait" d="M86 264H114"/>
          <text class="texte" x="122" y="269" font-size="13">Vase d'expansion</text>
          <text class="texte-doux" x="252" y="42" font-size="13" text-anchor="middle">Aller</text>
          <text class="texte-doux" x="252" y="222" font-size="13" text-anchor="middle">Retour</text>
        </svg>`,
      caption: 'Réseau de chauffage bitube : les émetteurs sont en parallèle entre l\'aller et le retour.'
    },
    definitions: [
      { term: 'Réseau en pieuvre', def: 'Réseau où chaque émetteur est relié par deux tubes à un collecteur. Le réglage et l\'isolement se font au collecteur, émetteur par émetteur.' },
      { term: 'Hauteur manométrique $H$', def: 'Énergie que la pompe apporte à l\'eau, exprimée en mètres de colonne d\'eau (mCE). 1 mCE vaut environ 9 810 Pa, soit près de 0,1 bar.' },
      { term: 'Vase d\'expansion', def: 'Réservoir fermé, séparé par une membrane : l\'eau du circuit d\'un côté, un gaz de l\'autre. Le gaz se comprime quand l\'eau se dilate.' },
      { term: 'Soupape de sécurité', def: 'Organe qui s\'ouvre et évacue de l\'eau quand la pression dépasse sa pression de tarage. Elle protège le générateur.' },
      { term: 'Bouteille de découplage', def: 'Volume placé entre le circuit de production et le circuit de distribution. Chacun garde son débit ; la différence passe dans la bouteille.' },
      { term: 'Rendement du circulateur $\\eta$', def: 'Rapport entre la puissance hydraulique donnée à l\'eau et la puissance électrique absorbée. Il change avec le point de fonctionnement.' }
    ],
    formulas: [
      { tex: 'P = 1{,}163 \\times q_v \\times \\Delta\\theta', legende: '$P$ : puissance thermique transportée par l\'eau (kW)<br/>$q_v$ : débit volumique (m³/h)<br/>$\\Delta\\theta$ : écart entre le départ et le retour (°C ou K)<br/>Valable pour l\'eau, pas pour l\'eau glycolée' },
      { tex: 'P_{\\text{hyd}} = \\rho \\times g \\times q_v \\times H', legende: '$P_{\\text{hyd}}$ : puissance hydraulique (W)<br/>$\\rho$ : masse volumique de l\'eau, 1 000 kg/m³<br/>$g$ : intensité de la pesanteur, 9,81 m/s²<br/>$q_v$ : débit volumique en m³/s<br/>$H$ : hauteur manométrique (m)' },
      { tex: 'P_{\\text{abs}} = \\dfrac{P_{\\text{hyd}}}{\\eta}', legende: '$P_{\\text{abs}}$ : puissance électrique absorbée (W)<br/>$\\eta$ : rendement du circulateur, sans unité' },
      { tex: 'V = \\Delta V \\times \\dfrac{p_{\\text{max}} + 1}{p_{\\text{max}} - p_0}', legende: '$V$ : volume minimal du vase d\'expansion (L)<br/>$\\Delta V$ : volume de dilatation de l\'eau (L)<br/>$p_0$ : pression de gonflage du vase (bar, lue au manomètre)<br/>$p_{\\text{max}}$ : pression maximale admise (bar, lue au manomètre)' }
    ],
    method: {
      title: 'Choisir et vérifier un circulateur',
      steps: [
        'Calculer le débit avec la puissance à transporter et l\'écart de température entre le départ et le retour.',
        'Déterminer la hauteur manométrique : ce sont les pertes de charge du circuit le plus défavorisé, à ce débit.',
        'Placer le point de fonctionnement sur les courbes du constructeur et choisir la pompe dont la courbe passe par ce point ou juste au-dessus.',
        'Convertir le débit en m³/s, puis calculer la puissance hydraulique.',
        'Diviser par la puissance absorbée pour obtenir le rendement, ou par le rendement pour obtenir la puissance absorbée.'
      ]
    },
    example: {
      statement: 'Le circuit radiateurs d\'une école transporte 35 kW avec un départ à 70 °C et un retour à 50 °C. Ses pertes de charge valent 4 mCE. Le circulateur a un rendement de 0,35.<br/><br/>Calculer le débit d\'eau, puis la puissance électrique absorbée.',
      steps: [
        'Débit d\'eau :$$\\begin{aligned} q_v &= \\dfrac{P}{1{,}163 \\times \\Delta\\theta} \\\\[8pt] q_v &= \\dfrac{35}{1{,}163 \\times (70 - 50)} \\\\[8pt] q_v &= 1{,}50\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
        'Puissance hydraulique, avec le débit en m³/s :$$\\begin{aligned} P_{\\text{hyd}} &= \\rho \\times g \\times q_v \\times H \\\\[4pt] P_{\\text{hyd}} &= 1000 \\times 9{,}81 \\times \\dfrac{1{,}50}{3600} \\times 4 \\\\[8pt] P_{\\text{hyd}} &= 16{,}4\\ \\text{W} \\end{aligned}$$',
        'Puissance absorbée :$$P_{\\text{abs}} = \\dfrac{16{,}4}{0{,}35} = 47\\ \\text{W}$$'
      ],
      answer: 'Le débit est de 1,50 m³/h et le circulateur absorbe environ 47 W. L\'eau n\'en reçoit que 16,4 W : le reste est perdu dans le moteur et la roue.'
    },
    piege: '<strong>Laisser le débit en m³/h dans le calcul de la puissance hydraulique.</strong> Le résultat est alors 3 600 fois trop grand. Un circulateur d\'immeuble absorbe quelques dizaines à quelques centaines de watts : un résultat en dizaines de kilowatts doit t\'alerter.<br/><br/>La formule $P = 1{,}163 \\times q_v \\times \\Delta\\theta$, elle, attend bien des m³/h. Vérifie les unités de chaque formule avant de calculer.',
    recap: [
      'Le débit d\'eau se déduit de la puissance et de l\'écart de température entre le départ et le retour.',
      'Dans un circuit fermé, le circulateur compense les pertes de charge ; la hauteur du bâtiment n\'intervient pas.',
      'La puissance absorbée est toujours plus grande que la puissance hydraulique : on divise par le rendement.',
      'Le vase d\'expansion absorbe la dilatation, la soupape protège contre la surpression, la bouteille de découplage rend deux débits indépendants.',
      'Un circulateur à vitesse variable baisse le débit et la hauteur quand les besoins diminuent : sa consommation chute.'
    ]
  },

  quiz: [
    {
      q: 'Une membrane de vase d\'expansion est percée. Que se passe-t-il quand l\'eau du chauffage monte en température ?',
      options: [
        'La pression monte et la soupape de sécurité s\'ouvre',
        'Le débit double et les radiateurs éloignés chauffent trop',
        'La pression baisse et le circulateur aspire de l\'air',
        'La température de départ se bloque à sa consigne'
      ],
      answer: 0,
      correction: 'Le volume de dilatation n\'est plus absorbé : la pression du circuit fermé monte jusqu\'à l\'ouverture de la soupape. Après refroidissement, il manque de l\'eau et il faut faire des appoints. La baisse de pression est donc une conséquence plus tardive, pas l\'effet de la montée en température.'
    },
    {
      q: 'Un bâtiment de 20 m de haut est chauffé par un circuit fermé. Les pertes de charge valent 5 mCE. Quelle hauteur manométrique le circulateur doit-il fournir ?',
      options: ['20 mCE', '5 mCE', '25 mCE', '15 mCE'],
      answer: 1,
      correction: 'Dans un circuit fermé, l\'eau qui descend équilibre l\'eau qui monte : seules les pertes de charge comptent. Ajouter les 20 m donne 25 mCE ; ce serait le raisonnement d\'un pompage vers un réservoir ouvert placé en hauteur.'
    },
    {
      q: 'Un circuit transporte 23,3 kW avec un départ à 45 °C et un retour à 35 °C. Quel est le débit d\'eau ?',
      options: ['0,52 m³/h', '27,1 m³/h', '2,0 m³/h', '0,45 m³/h'],
      answer: 2,
      correction: 'On applique la formule de la puissance transportée :$$q_v = \\dfrac{23{,}3}{1{,}163 \\times 10} = 2{,}0\\ \\text{m}^3\\text{/h}$$Remplacer l\'écart de 10 °C par la température de départ donne 0,45 m³/h.'
    },
    {
      q: 'Deux circulateurs fournissent la même puissance hydraulique. Le premier a un rendement de 0,30 et le second de 0,60. Que peut-on dire des puissances absorbées ?',
      options: [
        'Le premier absorbe deux fois moins que le second',
        'Les deux absorbent la même puissance électrique',
        'Le premier absorbe 30 % de plus que le second',
        'Le premier absorbe deux fois plus que le second'
      ],
      answer: 3,
      correction: 'La puissance absorbée est la puissance hydraulique divisée par le rendement. Un rendement deux fois plus petit donne une puissance absorbée deux fois plus grande. L\'écart de 30 points entre les rendements n\'est pas un écart de consommation.'
    },
    {
      q: 'Dans un réseau bitube, le radiateur le plus éloigné du circulateur reste tiède alors que les premiers sont très chauds. Que faut-il faire en premier ?',
      options: [
        'Monter la température de départ de la chaudière',
        'Freiner les premiers radiateurs avec leurs vannes',
        'Remplacer le vase d\'expansion par un plus grand',
        'Fermer un peu la vanne du radiateur éloigné'
      ],
      answer: 1,
      correction: 'Les premiers radiateurs prennent trop de débit : on les freine pour en rendre au plus éloigné, c\'est l\'équilibrage. Monter la température de départ surchaufferait encore plus les premiers locaux sans corriger la répartition.'
    },
    {
      q: 'Une bouteille de découplage reçoit 10 m³/h du circuit primaire. Le circuit secondaire demande 6 m³/h. Où passent les 4 m³/h de différence ?',
      options: [
        'Dans la bouteille, puis au retour vers le générateur',
        'Dans le circuit secondaire, qui monte à 10 m³/h',
        'Dans le vase d\'expansion, qui stocke l\'excédent',
        'Dans la soupape, qui évacue le débit en trop'
      ],
      answer: 0,
      correction: 'L\'excédent traverse la bouteille et repart directement au générateur. C\'est ce qui permet aux deux circuits de garder chacun leur débit. Le vase absorbe une dilatation, pas un débit permanent.'
    },
    {
      q: 'Pourquoi réserve-t-on l\'eau glycolée aux parties du réseau exposées au gel ?',
      options: [
        'Elle bout à plus basse température que l\'eau',
        'Elle interdit l\'emploi d\'un vase d\'expansion',
        'Elle augmente la consommation des pompes',
        'Elle ne peut pas traverser un échangeur'
      ],
      answer: 2,
      correction: 'L\'eau glycolée est plus visqueuse et transporte moins de chaleur par litre : il faut plus de débit et vaincre plus de pertes de charge. On l\'isole donc du reste du réseau, souvent par un échangeur à plaques.'
    },
    {
      q: 'Une pompe fournit 3,6 m³/h sous 5 mCE. Quelle est sa puissance hydraulique ?',
      options: ['177 W', '18 W', '5 W', '49 W'],
      answer: 3,
      correction: '3,6 m³/h correspondent à 0,001 m³/s :$$\\begin{aligned} P_{\\text{hyd}} &= 1000 \\times 9{,}81 \\times 0{,}001 \\times 5 \\\\[4pt] P_{\\text{hyd}} &= 49\\ \\text{W} \\end{aligned}$$Multiplier directement 3,6 par 5 donne 18, qui n\'est pas une puissance en watts.'
    },
    {
      q: 'Les robinets thermostatiques d\'un immeuble se ferment au printemps. Quel est l\'intérêt d\'un circulateur à vitesse variable ?',
      options: [
        'Il maintient le débit maximal dans les radiateurs',
        'Il réduit sa vitesse et sa puissance absorbée',
        'Il augmente la pression pour rouvrir les robinets',
        'Il remplace la chaudière quand les besoins sont faibles'
      ],
      answer: 1,
      correction: 'Le besoin de débit diminue : le circulateur ralentit, fournit moins de débit et moins de hauteur, donc il consomme moins. Garder le débit maximal contre des robinets presque fermés gaspillerait de l\'électricité et ferait du bruit.'
    }
  ],

  exercices: [
    {
      titre: 'Débit d\'eau d\'un circuit',
      source: null,
      generate() {
        const c = pick([
          { t: 'Léa prépare le remplacement du circulateur des radiateurs d\'une mairie. Le circuit doit transporter', a: 70, r: 50, p: [30, 90] },
          { t: 'Hugo règle le plancher chauffant d\'une crèche. Le circuit doit transporter', a: 40, r: 35, p: [12, 35] },
          { t: 'Sonia vérifie le réseau d\'eau glacée d\'un plateau de bureaux. Le circuit doit évacuer', a: 7, r: 12, p: [40, 150] }
        ]);
        const p = rand(c.p[0], c.p[1]), d = Math.abs(c.a - c.r);
        const q = parseFloat((p / (1.163 * d)).toFixed(2));
        return {
          statement: `${c.t} ${p} kW. L'eau part à ${c.a} °C et revient à ${c.r} °C.<br/><br/>Avant de consulter les courbes des pompes, il faut connaître le débit.<br/><br/><strong>Quel est le débit d'eau, en m³/h, arrondi au centième ?</strong>`,
          answer: q, tolerance: Math.max(0.02, 0.01 * q), unit: 'm³/h',
          pieges: [p / (4.18 * d), p / (1.163 * c.a), 1.163 * p / d],
          hint: 'Utilise la formule avec 1,163, qui donne directement un débit en m³/h. La température qui compte est l\'écart entre le départ et le retour.',
          solution: [
            `Écart de température :$$\\Delta\\theta = ${Math.max(c.a, c.r)} - ${Math.min(c.a, c.r)} = ${d}\\ \\text{°C}$$`,
            `Débit d'eau :$$\\begin{aligned} q_v &= \\dfrac{P}{1{,}163 \\times \\Delta\\theta} \\\\[8pt] q_v &= \\dfrac{${p}}{1{,}163 \\times ${d}} \\\\[8pt] q_v &= ${fr(q, 2)}\\ \\text{m}^3\\text{/h} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Puissance absorbée par un circulateur',
      source: null,
      generate() {
        const c = pick([
          { t: 'le circulateur de chauffage d\'une grande maison', q: [1, 2], h: [3, 5], e: [0.25, 0.4] },
          { t: 'la pompe d\'eau glacée d\'un hôtel', q: [12, 25], h: [8, 14], e: [0.5, 0.65] },
          { t: 'la pompe primaire d\'une chaufferie d\'immeuble', q: [6, 12], h: [3, 6], e: [0.4, 0.55] }
        ]);
        const q = randFloat(c.q[0], c.q[1], 1), h = rand(c.h[0], c.h[1]), e = randFloat(c.e[0], c.e[1], 2);
        const ph = parseFloat((9810 * q / 3600 * h).toFixed(1));
        const pa = Math.round(ph / e);
        return {
          statement: `Malik estime la consommation électrique d'un bâtiment. Il s'intéresse à ${c.t}. Le point de fonctionnement relevé est un débit de ${nb(q, 1)} m³/h sous une hauteur manométrique de ${h} mCE. À ce point, le constructeur annonce un rendement global de ${nb(e, 2)}.<br/><br/>On prend 1 000 kg/m³ pour la masse volumique de l'eau et 9,81 m/s² pour la pesanteur.<br/><br/><strong>Quelle puissance électrique la pompe absorbe-t-elle, en W, arrondie à l'unité ?</strong>`,
          answer: pa, tolerance: Math.max(1, 0.012 * pa), unit: 'W',
          pieges: [ph, ph * e, ph / e / 9.81],
          hint: 'Convertis le débit en m³/s, puis calcule la puissance hydraulique. La puissance absorbée doit être plus grande que celle-ci.',
          solution: [
            `Puissance hydraulique, avec le débit en m³/s :$$\\begin{aligned} P_{\\text{hyd}} &= \\rho \\times g \\times q_v \\times H \\\\[4pt] P_{\\text{hyd}} &= 1000 \\times 9{,}81 \\times \\dfrac{${fr(q, 1)}}{3600} \\times ${h} \\\\[8pt] P_{\\text{hyd}} &= ${fr(ph, 1)}\\ \\text{W} \\end{aligned}$$`,
            `Puissance absorbée :$$\\begin{aligned} P_{\\text{abs}} &= \\dfrac{P_{\\text{hyd}}}{\\eta} \\\\[8pt] P_{\\text{abs}} &= \\dfrac{${fr(ph, 1)}}{${fr(e, 2)}} = ${pa}\\ \\text{W} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Volume d\'un vase d\'expansion',
      source: null,
      generate() {
        const c = pick([
          { t: 'd\'un pavillon', v: [12, 25], p0: 1, pm: 2.5 },
          { t: 'd\'un petit immeuble de trois étages', v: [50, 110], p0: 1.5, pm: 2.7 },
          { t: 'd\'un groupe scolaire', v: [120, 220], p0: 1.2, pm: 2.7 }
        ]);
        const v = 10 * rand(c.v[0], c.v[1]);
        const dv = parseFloat((0.029 * v).toFixed(1));
        const vase = parseFloat((dv * (c.pm + 1) / (c.pm - c.p0)).toFixed(1));
        return {
          statement: `Nora choisit le vase d'expansion de l'installation de chauffage ${c.t}. Le circuit contient ${nb(v)} L d'eau. Entre le remplissage à 10 °C et le fonctionnement à 80 °C, ce volume augmente de 2,9 %.<br/><br/>Le vase est gonflé à ${nb(c.p0, 1)} bar et la pression ne doit pas dépasser ${nb(c.pm, 1)} bar. Ces deux pressions sont lues au manomètre.<br/><br/><strong>Quel est le volume minimal du vase, en litres, arrondi au dixième ?</strong>`,
          answer: vase, tolerance: Math.max(0.2, 0.012 * vase), unit: 'L',
          pieges: [dv, dv * c.pm / (c.pm - c.p0), dv * (c.pm + 1) / c.pm],
          hint: 'Calcule d\'abord le volume de dilatation. Le vase doit être plus grand que ce volume, car il contient aussi du gaz comprimé.',
          solution: [
            `Volume de dilatation :$$\\Delta V = 0{,}029 \\times ${v} = ${fr(dv, 1)}\\ \\text{L}$$`,
            `Volume minimal du vase :$$\\begin{aligned} V &= \\Delta V \\times \\dfrac{p_{\\text{max}} + 1}{p_{\\text{max}} - p_0} \\\\[8pt] V &= ${fr(dv, 1)} \\times \\dfrac{${fr(c.pm, 1)} + 1}{${fr(c.pm, 1)} - ${fr(c.p0, 1)}} \\\\[8pt] V &= ${fr(vase, 1)}\\ \\text{L} \\end{aligned}$$`,
            'On choisit ensuite le volume juste au-dessus dans le catalogue.'
          ]
        };
      }
    },
    {
      titre: 'Économiser avec un débit variable',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2024',
      enonce: 'Dans un musée, un circulateur à vitesse variable alimente les planchers chauffants. Le circuit transporte 28 kW avec un régime de 45 °C au départ et 35 °C au retour.<br/><br/>Au régime nominal, le circulateur fournit 2,4 m³/h sous 3,8 mCE et absorbe 50 W. En moyenne sur la saison, il fournit 1,2 m³/h sous 3 mCE et absorbe 25 W. La saison de chauffe dure 230 jours, 24 h sur 24.<br/><br/><strong>1. Montre que le débit nominal est adapté à la puissance du circuit.<br/>2. Calcule le rendement du circulateur aux deux points de fonctionnement.<br/>3. Quelle énergie économise-t-on sur une saison, par rapport à un fonctionnement permanent au régime nominal ?</strong>',
      correction: [
        '<strong>1.</strong> Débit nécessaire :$$\\begin{aligned} q_v &= \\dfrac{28}{1{,}163 \\times (45 - 35)} \\\\[8pt] q_v &= 2{,}4\\ \\text{m}^3\\text{/h} \\end{aligned}$$C\'est bien le débit nominal du circulateur.',
        '<strong>2.</strong> Au régime nominal :$$\\begin{aligned} P_{\\text{hyd}} &= 1000 \\times 9{,}81 \\times \\dfrac{2{,}4}{3600} \\times 3{,}8 \\\\[8pt] P_{\\text{hyd}} &= 24{,}9\\ \\text{W} \\\\[4pt] \\eta &= \\dfrac{24{,}9}{50} = 0{,}50 \\end{aligned}$$',
        'En débit réduit :$$\\begin{aligned} P_{\\text{hyd}} &= 1000 \\times 9{,}81 \\times \\dfrac{1{,}2}{3600} \\times 3 \\\\[8pt] P_{\\text{hyd}} &= 9{,}8\\ \\text{W} \\\\[4pt] \\eta &= \\dfrac{9{,}8}{25} = 0{,}39 \\end{aligned}$$',
        '<strong>3.</strong> Énergie consommée au régime nominal :$$230 \\times 24 \\times 50 = 276\\,000\\ \\text{Wh} = 276\\ \\text{kWh}$$En débit réduit :$$230 \\times 24 \\times 25 = 138\\,000\\ \\text{Wh} = 138\\ \\text{kWh}$$L\'économie est de 138 kWh par saison, soit 50 %.',
        'Remarque : le rendement est moins bon à débit réduit, et pourtant la consommation est divisée par deux. L\'économie vient de la baisse du débit et de la hauteur, pas du rendement.'
      ]
    },
    {
      titre: 'Température à la sortie d\'une bouteille de découplage',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2022',
      enonce: 'Dans un complexe industriel, un groupe froid envoie 65 m³/h d\'eau glacée à 6 °C dans une bouteille de découplage. Les batteries froides sont alimentées depuis cette bouteille par une pompe réglée à 81 m³/h. L\'eau en revient à 11 °C.<br/><br/><strong>1. Quel débit circule dans la bouteille, et dans quel sens ?<br/>2. Calcule la température de l\'eau envoyée aux batteries.<br/>3. On règle maintenant la pompe des batteries à 50 m³/h. Que deviennent le sens de circulation dans la bouteille et la température envoyée aux batteries ?</strong>',
      figure: {
        svg: `
          <svg viewBox="0 0 360 200" role="img" aria-labelledby="rh-bt rh-bd">
            <title id="rh-bt">Bouteille de découplage entre un groupe froid et des batteries froides</title>
            <desc id="rh-bd">Le groupe froid est à gauche. Son départ à 6 °C arrive en bas de la bouteille et son retour part du haut. À droite, l'eau part du bas de la bouteille vers les batteries et le retour des batteries à 11 °C arrive en haut.</desc>
            <rect class="trait" x="160" y="26" width="40" height="148" rx="14"/>
            <text class="texte" x="180" y="16" font-size="13" text-anchor="middle">Bouteille</text>
            <path class="chaud" d="M160 55H20M28 50L20 55L28 60M340 55H200M208 50L200 55L208 60"/>
            <path class="froid" d="M20 145H160M152 140L160 145L152 150M200 145H340M332 140L340 145L332 150"/>
            <text class="texte" x="86" y="44" font-size="13" text-anchor="middle">Vers le groupe</text>
            <text class="texte" x="275" y="44" font-size="13" text-anchor="middle">Retour : 11 °C</text>
            <text class="texte" x="86" y="134" font-size="13" text-anchor="middle">6 °C ; 65 m³/h</text>
            <text class="texte" x="275" y="134" font-size="13" text-anchor="middle">81 m³/h</text>
            <text class="texte-doux" x="86" y="168" font-size="13" text-anchor="middle">Groupe froid</text>
            <text class="texte-doux" x="275" y="168" font-size="13" text-anchor="middle">Batteries froides</text>
          </svg>`,
        caption: 'Circuit de production à gauche, circuit des batteries à droite.'
      },
      correction: [
        '<strong>1.</strong> Les batteries demandent plus d\'eau que le groupe n\'en envoie :$$81 - 65 = 16\\ \\text{m}^3\\text{/h}$$Ces 16 m³/h viennent du retour des batteries. Ils descendent dans la bouteille, du haut vers le bas.',
        '<strong>2.</strong> L\'eau envoyée est un mélange de 65 m³/h à 6 °C et de 16 m³/h à 11 °C :$$\\begin{aligned} \\theta &= \\dfrac{65 \\times 6 + 16 \\times 11}{81} \\\\[8pt] \\theta &= \\dfrac{566}{81} = 7{,}0\\ \\text{°C} \\end{aligned}$$',
        '<strong>3.</strong> Le groupe envoie maintenant plus d\'eau que les batteries n\'en demandent. L\'excédent, 15 m³/h, monte dans la bouteille et repart au groupe froid.<br/><br/>Les batteries reçoivent uniquement l\'eau du groupe : elle est à 6 °C, sans mélange.'
      ]
    },
    {
      titre: 'Vérifier la performance d\'une pompe',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2023',
      enonce: 'Le réseau d\'eau chaude d\'un centre aquatique demande 23 m³/h sous une hauteur manométrique de 15 m. Le technicien a retenu une pompe qui absorbe 1,1 kW à ce point de fonctionnement. Le maître d\'ouvrage exige un rendement d\'au moins 80 %.<br/><br/>On prend 1 000 kg/m³ pour la masse volumique de l\'eau et 9,81 m/s² pour la pesanteur.<br/><br/><strong>1. Calcule la puissance fournie à l\'eau.<br/>2. La pompe respecte-t-elle l\'exigence de rendement ?</strong>',
      correction: [
        '<strong>1.</strong> Puissance hydraulique :$$\\begin{aligned} P_{\\text{hyd}} &= \\rho \\times g \\times q_v \\times H \\\\[4pt] P_{\\text{hyd}} &= 1000 \\times 9{,}81 \\times \\dfrac{23}{3600} \\times 15 \\\\[8pt] P_{\\text{hyd}} &= 940\\ \\text{W} \\end{aligned}$$',
        '<strong>2.</strong> Rendement, avec les deux puissances dans la même unité :$$\\eta = \\dfrac{940}{1100} = 0{,}85$$La pompe a un rendement de 85 %, supérieur aux 80 % demandés : elle convient.'
      ]
    }
  ],

  probleme: {
    context: 'Le gestionnaire d\'un immeuble veut remplacer un vieux circulateur de chauffage. Le réseau bitube demande 4,5 m³/h sous 8 mCE. Le circulateur en place tourne à vitesse fixe, avec un rendement de 0,28. Le modèle proposé est à vitesse variable, avec un rendement de 0,48 au même point.<br/><br/>L\'installation fonctionne 2 000 h par an à ce régime. On prend 0,20 € par kWh, 1 000 kg/m³ pour la masse volumique de l\'eau et 9,81 m/s² pour la pesanteur.',
    tasks: [
      'Calculer la puissance hydraulique nécessaire au réseau.',
      'Calculer la puissance absorbée par chacun des deux circulateurs.',
      'En déduire l\'économie annuelle d\'énergie, puis l\'économie en euros.',
      'En mi-saison, le nouveau circulateur descend à 2,25 m³/h sous 4 mCE, avec un rendement de 0,40. Calculer sa puissance absorbée et expliquer l\'intérêt de la vitesse variable.'
    ],
    solutions: [
      'Débit en m³/s :$$q_v = \\dfrac{4{,}5}{3600} = 0{,}00125\\ \\text{m}^3\\text{/s}$$Puissance hydraulique :$$\\begin{aligned} P_{\\text{hyd}} &= 1000 \\times 9{,}81 \\times 0{,}00125 \\times 8 \\\\[4pt] P_{\\text{hyd}} &= 98{,}1\\ \\text{W} \\end{aligned}$$',
      'Circulateur en place :$$P_{\\text{abs}} = \\dfrac{98{,}1}{0{,}28} = 350\\ \\text{W}$$Circulateur proposé :$$P_{\\text{abs}} = \\dfrac{98{,}1}{0{,}48} = 204\\ \\text{W}$$',
      'Énergie économisée :$$\\begin{aligned} E &= (350 - 204) \\times 2000 \\\\[4pt] E &= 292\\,000\\ \\text{Wh} = 292\\ \\text{kWh} \\end{aligned}$$Économie en euros :$$292 \\times 0{,}20 = 58{,}4$$soit environ 58 € par an.',
      'Puissance hydraulique en mi-saison :$$\\begin{aligned} P_{\\text{hyd}} &= 1000 \\times 9{,}81 \\times \\dfrac{2{,}25}{3600} \\times 4 \\\\[8pt] P_{\\text{hyd}} &= 24{,}5\\ \\text{W} \\end{aligned}$$Puissance absorbée :$$P_{\\text{abs}} = \\dfrac{24{,}5}{0{,}40} = 61\\ \\text{W}$$Le débit et la hauteur ont été divisés par deux : la puissance hydraulique est divisée par quatre. Un circulateur à vitesse fixe ne peut pas s\'adapter ainsi.'
    ],
    finalAnswer: 'Au régime nominal, le nouveau circulateur absorbe 204 W au lieu de 350 W, soit 292 kWh économisés par an. En mi-saison, il descend à 61 W : l\'économie réelle est donc plus grande encore.'
  }
});
