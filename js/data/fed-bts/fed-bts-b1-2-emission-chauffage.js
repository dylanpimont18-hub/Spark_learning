/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b1-2-emission-chauffage.js
   Génie climatique : émission de chauffage
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b1-2-emission-chauffage',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Émission de chauffage',
  subtitle: 'Puissance d\'un radiateur, basse température et loi d\'eau',
  keywords: ['Radiateur', 'Plancher chauffant', 'Puissance nominale', 'Basse température', 'Loi d\'eau', 'Panneau rayonnant'],

  cours: {
    intro: 'Un propriétaire remplace sa vieille chaudière par une pompe à chaleur (PAC) et garde ses radiateurs. L\'eau, qui circulait à 70 °C, ne dépasse plus 45 °C.<br/><br/>L\'installateur doit répondre à une question avant de signer le devis : ces radiateurs chaufferont-ils encore assez les jours les plus froids ?',
    principe: 'Un émetteur chauffe une pièce parce que son eau est plus chaude que l\'air. Sa puissance dépend de l\'écart $\\Delta T$ entre la <strong>température moyenne de l\'eau</strong> et celle de la pièce.<br/><br/>Le fabricant donne une <strong>puissance nominale</strong>, mesurée avec un écart de 50 K : eau à 75 °C au départ et 65 °C au retour, pièce à 20 °C.<br/><br/>Pour un radiateur, la puissance n\'est pas proportionnelle à l\'écart. Quand l\'eau refroidit, le radiateur rayonne moins, et l\'air monte aussi moins vite le long de sa surface : la puissance chute plus vite que l\'écart. Avec un écart de 20 K au lieu de 50 K, soit 40 %, il ne reste que 30 % de la puissance.<br/><br/>Un <strong>plancher chauffant</strong> compense une eau peu chaude par une très grande surface. C\'est pourquoi il convient bien aux pompes à chaleur.',
    diagram: {
      title: 'Puissance d\'un radiateur selon l\'écart de température',
      svg: `
        <svg viewBox="0 0 360 250" role="img" aria-labelledby="em-t em-d">
          <title id="em-t">Puissance d'un radiateur, en part de sa puissance nominale, selon l'écart de température</title>
          <desc id="em-d">La courbe part de zéro et atteint 100 % pour un écart de 50 kelvins. Pour un écart de 20 kelvins, elle passe à 30 %. Elle reste sous la droite en pointillé, qui représente une puissance proportionnelle à l'écart.</desc>
          <path class="axe" d="M46 26V200H336"/>
          <path class="axe" d="M41 40H46M41 120H46M146 200V205M296 200V205"/>
          <path class="pointille" d="M46 200L296 40"/>
          <path class="pointille" d="M146 200V151.400H46M296 200V40"/>
          <path class="trait" d="M46 200C64 196 80 187 96 180.300C114 172 130 162 146 151.400C164 141 180 130 196 117.600C213 106 230 93 246 80.300C264 67 280 54 296 40"/>
          <circle class="point" cx="146" cy="151.400" r="4.500"/>
          <circle class="point" cx="296" cy="40" r="4.500"/>
          <text class="texte" x="286" y="36" font-size="13" text-anchor="end">Écart nominal : 100 %</text>
          <text class="texte" x="160" y="172" font-size="13">Écart de 20 K : 30 %</text>
          <text class="texte-doux" x="68" y="112" font-size="13">proportionnel</text>
          <text class="texte-doux" x="38" y="45" font-size="13" text-anchor="end">100</text>
          <text class="texte-doux" x="38" y="125" font-size="13" text-anchor="end">50</text>
          <text class="texte-doux" x="38" y="205" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="146" y="219" font-size="13" text-anchor="middle">20</text>
          <text class="texte-doux" x="296" y="219" font-size="13" text-anchor="middle">50</text>
          <text class="texte-doux" x="10" y="17" font-size="13">Puissance (% de la valeur nominale)</text>
          <text class="texte-doux" x="350" y="240" font-size="13" text-anchor="end">Écart eau moyenne − pièce ΔT (K)</text>
        </svg>`,
      caption: 'La puissance réelle passe sous la droite en pointillé : elle baisse plus vite que l\'écart de température.'
    },
    definitions: [
      { term: 'Écart $\\Delta T$ d\'un émetteur', def: 'Différence entre la température moyenne de l\'eau dans l\'émetteur et la température de la pièce, en kelvins.' },
      { term: 'Puissance nominale $P_{\\text{n}}$', def: 'Puissance annoncée par le fabricant pour un écart donné, le plus souvent 50 K. Elle n\'a de sens qu\'avec cet écart.' },
      { term: 'Exposant $n$', def: 'Nombre qui traduit la réaction de l\'émetteur quand l\'écart change. Il vaut environ 1,3 pour un radiateur et environ 1,1 pour un plancher chauffant.' },
      { term: 'Régime d\'eau', def: 'Températures de départ et de retour. Un régime 45/35 °C signifie 45 °C au départ et 35 °C au retour.' },
      { term: 'Basse température', def: 'Fonctionnement avec une eau peu chaude. Il améliore le COP d\'une PAC et fait condenser une chaudière, mais il demande des émetteurs plus grands.' },
      { term: 'Loi d\'eau', def: 'Règle qui fixe la température de départ de l\'eau selon la température extérieure : plus il fait froid dehors, plus l\'eau est chaude.' }
    ],
    formulas: [
      { tex: '\\Delta T = \\dfrac{\\theta_{\\text{départ}} + \\theta_{\\text{retour}}}{2} - \\theta_{\\text{pièce}}', legende: '$\\Delta T$ : écart de température de l\'émetteur (K)<br/>$\\theta_{\\text{départ}}$, $\\theta_{\\text{retour}}$ : températures de l\'eau (°C)' },
      { tex: 'P = P_{\\text{n}} \\times \\left(\\dfrac{\\Delta T}{\\Delta T_{\\text{n}}}\\right)^{n}', legende: '$P$ : puissance réelle (W)<br/>$P_{\\text{n}}$ : puissance nominale (W)<br/>$\\Delta T_{\\text{n}}$ : écart nominal, souvent 50 K<br/>$n$ : exposant, environ 1,3 pour un radiateur' },
      { tex: 'q_m = \\dfrac{P}{c \\times (\\theta_{\\text{départ}} - \\theta_{\\text{retour}})}', legende: '$q_m$ : débit d\'eau dans l\'émetteur (kg/s)<br/>$P$ : puissance (kW)<br/>$c$ : capacité thermique massique de l\'eau, 4,18 kJ/(kg·K)' }
    ],
    method: {
      title: 'Vérifier un radiateur existant avec une eau moins chaude',
      steps: [
        'Relever sur la fiche la puissance nominale et l\'écart nominal qui l\'accompagne.',
        'Calculer la température moyenne de l\'eau dans le nouveau régime.',
        'Retrancher la température de la pièce pour obtenir le nouvel écart.',
        'Calculer la puissance réelle avec la loi de puissance.',
        'Comparer cette puissance aux déperditions de la pièce, puis décider : garder, agrandir ou isoler.'
      ]
    },
    example: {
      statement: 'Un radiateur a une puissance nominale de 1 500 W pour un écart de 50 K. Son exposant vaut 1,3. Avec la nouvelle PAC, l\'eau part à 43 °C et revient à 37 °C. La pièce est à 20 °C.<br/><br/>Calculer la puissance réelle du radiateur.',
      steps: [
        'Température moyenne de l\'eau :$$\\dfrac{43 + 37}{2} = 40\\ \\text{°C}$$',
        'Écart de température :$$\\Delta T = 40 - 20 = 20\\ \\text{K}$$',
        'Puissance réelle :$$\\begin{aligned} P &= P_{\\text{n}} \\times \\left(\\dfrac{\\Delta T}{\\Delta T_{\\text{n}}}\\right)^{n} \\\\[8pt] P &= 1500 \\times \\left(\\dfrac{20}{50}\\right)^{1{,}3} \\\\[8pt] P &= 1500 \\times 0{,}304 = 456\\ \\text{W} \\end{aligned}$$'
      ],
      answer: 'Le radiateur ne fournit plus que 456 W, soit 3,3 fois moins que sa puissance nominale.'
    },
    piege: '<strong>Garder la puissance de la fiche quand l\'eau est moins chaude.</strong> Cette puissance n\'est vraie que pour l\'écart nominal, souvent 50 K.<br/><br/>Une simple règle de trois ne convient pas non plus : dans l\'exemple, elle donnerait 600 W au lieu de 456 W. Il faut utiliser l\'exposant de l\'émetteur.',
    recap: [
      'La puissance d\'un émetteur dépend de l\'écart entre la température moyenne de l\'eau et celle de la pièce.',
      'La puissance nominale n\'a de sens qu\'avec son écart nominal.',
      'Avec un exposant de 1,3, la puissance d\'un radiateur baisse plus vite que l\'écart.',
      'Une eau peu chaude améliore le rendement du générateur, mais demande des émetteurs plus grands.',
      'La loi d\'eau adapte la température de départ à la température extérieure.'
    ]
  },

  quiz: [
    {
      q: 'Un radiateur reçoit de l\'eau à 55 °C et la renvoie à 45 °C. La pièce est à 20 °C. Quel est l\'écart de température de l\'émetteur ?',
      options: ['30 K', '35 K', '10 K', '25 K'],
      answer: 0,
      correction: 'La température moyenne de l\'eau est de 50 °C, donc l\'écart est de 50 − 20 = 30 K. La valeur 35 K oublie que l\'eau refroidit dans le radiateur, et 10 K est la chute de température de l\'eau.'
    },
    {
      q: 'La fiche d\'un radiateur indique « 1 200 W, écart de 50 K ». Que signifie-t-elle ?',
      options: [
        'Il fournit 1 200 W quelle que soit la température de l\'eau',
        'Il fournit 1 200 W si l\'eau entre dans le radiateur à 50 °C',
        'Il fournit 1 200 W si l\'eau est en moyenne 50 K au-dessus de la pièce',
        'Il fournit 1 200 W si l\'eau perd 50 K dans le radiateur'
      ],
      answer: 2,
      correction: 'L\'écart est mesuré entre la température moyenne de l\'eau et celle de la pièce. Pour une pièce à 20 °C, l\'eau est donc à 70 °C en moyenne.'
    },
    {
      q: 'L\'écart de température d\'un radiateur est divisé par 2. Son exposant est de 1,3. Que devient sa puissance ?',
      options: [
        'Elle est divisée par 2 exactement',
        'Elle est divisée par 1,3 environ',
        'Elle ne change presque pas',
        'Elle est divisée par 2,5 environ'
      ],
      answer: 3,
      correction: 'On calcule :$$0{,}5^{1{,}3} = 0{,}41$$Il reste 41 % de la puissance, soit une division par 2,5 environ. Diviser par 2 serait juste avec un exposant de 1.'
    },
    {
      q: 'Pourquoi un plancher chauffant convient-il bien à une pompe à chaleur ?',
      options: [
        'Il chauffe la pièce plus vite qu\'un radiateur en acier',
        'Sa grande surface permet d\'utiliser une eau peu chaude',
        'Il fonctionne avec un débit d\'eau beaucoup plus faible',
        'Il permet de chauffer l\'eau de la PAC au-dessus de 60 °C'
      ],
      answer: 1,
      correction: 'Une PAC a un meilleur COP quand l\'eau est peu chaude. La surface du sol compense le faible écart de température. En revanche, un plancher réagit lentement, car la dalle est lourde.'
    },
    {
      q: 'Dehors, la température monte de 0 à 10 °C. Que fait une loi d\'eau ?',
      options: [
        'Elle abaisse la température de départ de l\'eau',
        'Elle augmente la température de départ de l\'eau',
        'Elle augmente la surface utile des radiateurs',
        'Elle arrête la pompe pendant dix minutes'
      ],
      answer: 0,
      correction: 'Les déperditions diminuent quand il fait plus doux : une eau moins chaude suffit. L\'inverse provoquerait une surchauffe des pièces.'
    },
    {
      q: 'Un radiateur chauffe trop peu. Le technicien constate que l\'eau entre à 65 °C et ressort à 35 °C, au lieu de 55 °C prévus. Quelle cause est la plus probable ?',
      options: [
        'La pièce est mieux isolée que prévu',
        'Le radiateur est trop grand pour la pièce',
        'Le débit d\'eau dans le radiateur est trop faible',
        'La chaudière produit une eau beaucoup trop chaude'
      ],
      answer: 2,
      correction: 'L\'eau reste trop longtemps dans le radiateur et se refroidit beaucoup : le débit est insuffisant. La température moyenne baisse, donc la puissance aussi. Il faut vérifier le réglage, un robinet fermé ou des boues.'
    },
    {
      q: 'On remplace une chaudière par une PAC sans vérifier les radiateurs. Quel est le risque principal ?',
      options: [
        'Les radiateurs chauffent trop en plein hiver',
        'Les radiateurs ne chauffent plus assez par grand froid',
        'La PAC produit une eau trop chaude pour les tuyaux',
        'Les radiateurs s\'usent plus vite à basse température'
      ],
      answer: 1,
      correction: 'La PAC travaille avec une eau moins chaude : la puissance de chaque radiateur chute. Certains radiateurs anciens sont surdimensionnés et peuvent suffire, d\'où l\'intérêt du calcul.'
    },
    {
      q: 'En été, on fait circuler de l\'eau fraîche dans des panneaux rayonnants au plafond. Pourquoi ne pas descendre trop bas en température ?',
      options: [
        'Les panneaux risquent de chauffer la pièce par rayonnement',
        'La pompe ne peut pas faire circuler une eau aussi froide',
        'Le débit d\'eau deviendrait trop fort dans les panneaux',
        'La vapeur d\'eau de l\'air se condenserait sur les panneaux'
      ],
      answer: 3,
      correction: 'Si la surface passe sous le point de rosée de l\'air de la pièce, des gouttes se forment et tombent. Une sonde de condensation ferme alors la vanne du panneau.'
    }
  ],

  exercices: [
    {
      titre: 'Puissance d\'un radiateur avec une eau moins chaude',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'dans la chambre d\'une maison rénovée', p: [8, 14], a: 18 },
          { t: 'dans le salon d\'un appartement', p: [15, 24], a: 20 },
          { t: 'dans une salle de classe', p: [18, 30], a: 19 }
        ]);
        const pn = 100 * rand(...lieu.p);
        const td = rand(42, 56), tr = td - pick([6, 8, 10]);
        const tm = (td + tr) / 2, dt = tm - lieu.a;
        const f = parseFloat(Math.pow(dt / 50, 1.3).toFixed(3));
        const p = Math.round(pn * f);
        return {
          statement: `Une PAC remplace une ancienne chaudière. ${lieu.t.charAt(0).toUpperCase() + lieu.t.slice(1)}, Lina garde le radiateur en place. Sa fiche indique ${nb(pn)} W pour un écart de 50 K, avec un exposant de 1,3.<br/><br/>L'eau part maintenant à ${td} °C et revient à ${tr} °C. La pièce est à ${lieu.a} °C.<br/><br/><strong>Quelle puissance ce radiateur fournit-il désormais, en W, arrondie à l'unité ?</strong>`,
          answer: p, tolerance: Math.max(3, 0.01 * p), unit: 'W',
          pieges: [pn, pn * dt / 50, pn * Math.pow((td - lieu.a) / 50, 1.3)],
          hint: 'Calcule la température moyenne de l\'eau, puis son écart avec la pièce. Le rapport entre cet écart et 50 K est ensuite élevé à la puissance 1,3.',
          solution: [
            `Température moyenne de l'eau :$$\\dfrac{${td} + ${tr}}{2} = ${tm}\\ \\text{°C}$$`,
            `Écart avec la pièce :$$\\Delta T = ${tm} - ${lieu.a} = ${dt}\\ \\text{K}$$`,
            `Puissance réelle :$$\\begin{aligned} P &= P_{\\text{n}} \\times \\left(\\dfrac{\\Delta T}{\\Delta T_{\\text{n}}}\\right)^{n} \\\\[8pt] P &= ${pn} \\times \\left(\\dfrac{${dt}}{50}\\right)^{1{,}3} \\\\[8pt] P &= ${pn} \\times ${fr(f, 3)} = ${p}\\ \\text{W} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Température de départ donnée par une loi d\'eau',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'du plancher chauffant d\'une crèche', h: [36, 42], b: [22, 25] },
          { t: 'des radiateurs d\'un immeuble ancien', h: [62, 75], b: [25, 32] },
          { t: 'des panneaux rayonnants d\'un open-space', h: [38, 48], b: [22, 26] }
        ]);
        let h, b, tb, te, k, r;
        do {
          h = rand(...lieu.h); b = rand(...lieu.b); tb = rand(-12, -4); te = rand(-2, 13);
          k = parseFloat(((h - b) / (18 - tb)).toFixed(3));
          r = parseFloat((b + k * (18 - te)).toFixed(1));
        } while (Math.abs(b + (h - b) * (te - tb) / (18 - tb) - r) < 1.5);
        const sb = tb < 0 ? `(${tb})` : tb, se = te < 0 ? `(${te})` : te;
        return {
          statement: `Le régulateur ${lieu.t} suit une loi d'eau en ligne droite. Quand il fait ${tb} °C dehors, l'eau part à ${h} °C. Quand il fait 18 °C, le chauffage s'arrête et la température de départ est de ${b} °C.<br/><br/>Ce matin, il fait ${te} °C. Le technicien veut savoir si la température lue sur le départ est normale.<br/><br/><strong>Quelle température de départ la loi d'eau donne-t-elle, en °C, arrondie au dixième ?</strong>`,
          answer: r, tolerance: 0.2, unit: '°C',
          pieges: [b + (h - b) * (te - tb) / (18 - tb), h],
          hint: 'Calcule de combien l\'eau se réchauffe pour chaque degré perdu dehors. Pars ensuite du point d\'arrêt, à 18 °C.',
          solution: [
            `Pente de la loi d'eau, en degrés d'eau par degré extérieur :$$\\dfrac{${h} - ${b}}{18 - ${sb}} = ${fr(k, 3)}$$`,
            `Écart entre l'arrêt du chauffage et la température du jour :$$18 - ${se} = ${18 - te}\\ \\text{K}$$`,
            `Température de départ :$$\\begin{aligned} \\theta_{\\text{départ}} &= ${b} + ${fr(k, 3)} \\times ${18 - te} \\\\[4pt] \\theta_{\\text{départ}} &= ${fr(r, 1)}\\ \\text{°C} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Choisir un radiateur pour une pompe à chaleur',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un séjour', d: [9, 16], a: 20 },
          { t: 'd\'un bureau de comptables', d: [6, 12], a: 19 },
          { t: 'd\'une salle d\'attente', d: [7, 14], a: 21 }
        ]);
        const d = 50 * rand(2 * lieu.d[0], 2 * lieu.d[1]);
        const td = rand(44, 54), tr = td - pick([6, 8, 10]);
        const tm = (td + tr) / 2, dt = tm - lieu.a;
        const f = parseFloat(Math.pow(dt / 50, 1.3).toFixed(3));
        const p = Math.round(d / f);
        return {
          statement: `Les déperditions ${lieu.t} sont de ${nb(d)} W par le temps le plus froid. La pièce doit rester à ${lieu.a} °C. La PAC enverra de l'eau à ${td} °C, qui reviendra à ${tr} °C.<br/><br/>L'installateur ouvre un catalogue de radiateurs. Les puissances y sont données pour un écart de 50 K, et l'exposant vaut 1,3.<br/><br/><strong>Quelle puissance nominale minimale doit-il chercher, en W, arrondie à l'unité ?</strong>`,
          answer: p, tolerance: Math.max(5, 0.01 * p), unit: 'W',
          pieges: [d, d * f, d * 50 / dt],
          hint: 'Le radiateur donnera moins que la valeur du catalogue. Cherche d\'abord la part de puissance qui reste avec cette eau, puis divise les déperditions par cette part.',
          solution: [
            `Écart entre l'eau et la pièce :$$\\begin{aligned} \\Delta T &= \\dfrac{${td} + ${tr}}{2} - ${lieu.a} \\\\[8pt] \\Delta T &= ${dt}\\ \\text{K} \\end{aligned}$$`,
            `Part de la puissance nominale qui reste disponible :$$\\left(\\dfrac{${dt}}{50}\\right)^{1{,}3} = ${fr(f, 3)}$$`,
            `Puissance nominale à chercher :$$P_{\\text{n}} = \\dfrac{${d}}{${fr(f, 3)}} = ${p}\\ \\text{W}$$`,
            'On choisit dans le catalogue le modèle dont la puissance est juste au-dessus.'
          ]
        };
      }
    },
    {
      titre: 'Les panneaux rayonnants d\'un immeuble de bureaux',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2020',
      enonce: 'Un open-space est chauffé par 4 panneaux rayonnants fixés au plafond. Chacun mesure 3 m de long. L\'eau circule à 34 °C en moyenne et la pièce est à 19 °C. Pour cet écart, le fabricant annonce 76 W par mètre de panneau. Les déperditions de la zone sont de 850 W.<br/><br/>La loi d\'eau est une droite : départ à 35 °C quand il fait − 11 °C dehors, départ à 20 °C quand il fait 18 °C.<br/><br/><strong>1. Quel est l\'écart de température entre l\'eau et la pièce ?<br/>2. Les panneaux couvrent-ils les déperditions ?<br/>3. Quelle température de départ la loi d\'eau donne-t-elle quand il fait 5 °C ?<br/>4. À quoi sert l\'isolant posé sur le dessus de chaque panneau ?</strong>',
      correction: [
        '<strong>1.</strong> Écart de température :$$\\Delta T = 34 - 19 = 15\\ \\text{K}$$',
        '<strong>2.</strong> Puissance d\'un panneau :$$76 \\times 3 = 228\\ \\text{W}$$Puissance des quatre panneaux :$$4 \\times 228 = 912\\ \\text{W}$$Elle dépasse les 850 W de déperditions. Les panneaux suffisent, avec une réserve de 62 W.',
        '<strong>3.</strong> Entre − 11 et 18 °C, il y a 29 K. L\'eau varie de 15 K. À 5 °C dehors, on est à 13 K du point d\'arrêt :$$\\begin{aligned} \\theta_{\\text{départ}} &= 20 + \\dfrac{15}{29} \\times 13 \\\\[8pt] \\theta_{\\text{départ}} &= 26{,}7\\ \\text{°C} \\end{aligned}$$Sur un graphique, une lecture proche de 27 °C convient.',
        '<strong>4.</strong> L\'isolant empêche la chaleur de partir vers le faux plafond. Le panneau rayonne alors surtout vers le bas, vers les occupants.'
      ]
    },
    {
      titre: 'Le plancher chauffant d\'un musée',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2024',
      enonce: 'Le rez-de-chaussée d\'un musée est chauffé par un plancher de 28 kW, avec un régime d\'eau de 45/35 °C. La chaufferie, elle, produit de l\'eau à 80 °C.<br/><br/>Le circulateur du plancher est réglé à 2,4 m³/h. On prend 4,18 kJ/(kg·K) pour la capacité thermique massique de l\'eau et 1 000 kg/m³ pour sa masse volumique.<br/><br/><strong>1. Ce débit convient-il à la puissance du plancher ?<br/>2. Pourquoi ne faut-il pas envoyer l\'eau à 80 °C dans le plancher ?<br/>3. Quel montage permet de passer de 80 °C à 45 °C ?</strong>',
      correction: [
        '<strong>1.</strong> Débit nécessaire :$$\\begin{aligned} q_m &= \\dfrac{P}{c \\times (\\theta_{\\text{départ}} - \\theta_{\\text{retour}})} \\\\[8pt] q_m &= \\dfrac{28}{4{,}18 \\times (45 - 35)} \\\\[8pt] q_m &= 0{,}67\\ \\text{kg/s} \\end{aligned}$$En m³/h :$$\\dfrac{0{,}67 \\times 3600}{1000} = 2{,}4\\ \\text{m}^3\\text{/h}$$Le réglage du circulateur convient.',
        '<strong>2.</strong> Le sol deviendrait trop chaud : les visiteurs seraient gênés, et la dalle, le revêtement et les tubes pourraient être abîmés.',
        '<strong>3.</strong> Une vanne à trois voies montée en mélange. Elle ajoute à l\'eau à 80 °C une partie de l\'eau de retour à 35 °C, et la sonde de départ règle sa position. Un thermostat de sécurité coupe le circuit si l\'eau devient trop chaude.'
      ]
    }
  ],

  probleme: {
    context: 'Dans une maison, une PAC va remplacer la chaudière. Le salon est à 20 °C et ses déperditions sont de 900 W par le temps le plus froid. Son radiateur a une puissance nominale de 1 800 W pour un écart de 50 K, avec un exposant de 1,3.<br/><br/>Avec la PAC, l\'eau partira à 42 °C et reviendra à 36 °C. Le propriétaire ne veut pas avoir froid, mais il hésite à changer le radiateur.',
    tasks: [
      'Calculer l\'écart de température entre l\'eau et la pièce avec la PAC.',
      'Calculer la puissance réelle du radiateur et la comparer aux déperditions.',
      'Calculer la puissance nominale qu\'il faudrait pour couvrir les déperditions avec cette eau.',
      'Calculer la température moyenne d\'eau qui permettrait de garder le radiateur actuel.',
      'Une isolation du salon ramènerait les déperditions à 500 W. Comparer les solutions.'
    ],
    solutions: [
      'Température moyenne de l\'eau :$$\\dfrac{42 + 36}{2} = 39\\ \\text{°C}$$Écart avec la pièce :$$\\Delta T = 39 - 20 = 19\\ \\text{K}$$',
      'Puissance réelle :$$\\begin{aligned} P &= 1800 \\times \\left(\\dfrac{19}{50}\\right)^{1{,}3} \\\\[8pt] P &= 1800 \\times 0{,}284 = 511\\ \\text{W} \\end{aligned}$$Il manque 900 − 511 = 389 W : le radiateur ne suffit pas.',
      'Puissance nominale nécessaire :$$P_{\\text{n}} = \\dfrac{900}{0{,}284} = 3169\\ \\text{W}$$Il faudrait ajouter environ 1 370 W nominaux, donc un second radiateur.',
      'Le radiateur doit fournir la moitié de sa puissance nominale, car 900 est la moitié de 1 800. On inverse la loi de puissance :$$\\begin{aligned} \\Delta T &= 50 \\times 0{,}5^{\\frac{1}{1{,}3}} \\\\[4pt] \\Delta T &= 50 \\times 0{,}587 = 29{,}3\\ \\text{K} \\end{aligned}$$L\'eau devrait être en moyenne à :$$20 + 29{,}3 = 49{,}3\\ \\text{°C}$$',
      'Monter l\'eau à 49 °C en moyenne permet de garder le radiateur, mais le COP de la PAC baisse par grand froid. Ajouter un radiateur garde une eau peu chaude, mais prend de la place.<br/><br/>Après l\'isolation, les 511 W disponibles couvrent les 500 W de déperditions, sans changer le radiateur. La consommation baisse aussi. La réserve est très faible : il faut garder la possibilité d\'augmenter un peu la température de l\'eau.'
    ],
    finalAnswer: 'Avec l\'eau de la PAC, le radiateur fournit 511 W au lieu des 900 W nécessaires. On peut ajouter un radiateur, chauffer l\'eau à 49 °C en moyenne ou isoler. Isoler d\'abord est la solution la plus économe, avec une loi d\'eau réglée au plus juste.'
  }
});
