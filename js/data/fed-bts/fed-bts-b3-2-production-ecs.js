/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b3-2-production-ecs.js
   Génie climatique : production d'eau chaude sanitaire
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b3-2-production-ecs',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Production d\'eau chaude sanitaire',
  subtitle: 'Instantané, accumulation, bouclage et prévention des légionelles',
  keywords: ['Eau chaude sanitaire', 'Accumulation', 'Instantané', 'Bouclage', 'Légionelles', 'Puissance', 'Solaire thermique'],

  cours: {
    intro: 'L\'eau chaude sanitaire (ECS) sert surtout pendant quelques moments de la journée : le matin, le soir, après le sport. L\'installation doit répondre à ces pointes sans demander une puissance énorme.<br/><br/>Elle doit aussi garder l\'eau assez chaude pour limiter les légionelles, sans brûler l\'utilisateur au robinet.',
    principe: 'Chauffer 1 litre d\'eau de 1 °C demande 1,163 Wh. L\'énergie dépend du volume et de l\'écart de température. La puissance dépend en plus du temps dont on dispose.<br/><br/><strong>Production instantanée.</strong> L\'eau est chauffée au moment où on l\'utilise. Il n\'y a pas de stock, mais la puissance doit couvrir toute la pointe.<br/><br/><strong>Production par accumulation.</strong> Un ballon est chauffé lentement, puis il fournit la pointe. La puissance est faible, mais le ballon prend de la place et perd de la chaleur.<br/><br/><strong>Production semi-instantanée.</strong> Un petit ballon couvre le début de la pointe et la puissance fait le reste. C\'est un compromis.<br/><br/><strong>Le bouclage.</strong> Dans un grand bâtiment, une pompe fait circuler l\'eau chaude en permanence. L\'utilisateur n\'attend pas, et l\'eau reste chaude dans tout le réseau.<br/><br/><strong>Légionelles et brûlures.</strong> Ces bactéries se multiplient dans l\'eau tiède et stagnante. La réglementation impose au moins 50 °C dans la distribution quand elle contient plus de 3 litres, et au moins 55 °C en permanence à la sortie d\'un stockage de 400 litres ou plus, ou une montée en température chaque jour. Au robinet des pièces de toilette, l\'eau ne doit pas dépasser 50 °C : on pose un mitigeur, le plus près possible du point d\'usage.',
    diagram: {
      title: 'Production par accumulation avec bouclage',
      svg: `
        <svg viewBox="0 0 360 226" role="img" aria-labelledby="ec-t ec-d">
          <title id="ec-t">Ballon d'eau chaude sanitaire avec boucle de distribution</title>
          <desc id="ec-d">La chaufferie chauffe un ballon. L'eau part à 60 °C, passe devant les points de puisage et revient au ballon par la boucle, à 50 °C au moins, grâce à une pompe. L'eau froide entre en bas du ballon à 10 °C.</desc>
          <rect class="trait" x="44" y="62" width="80" height="128"/>
          <path class="chaud" d="M4 138H104V156H64V174H4"/>
          <path class="chaud" d="M84 62V38H330V130H126M134 125.500L125 130L134 134.500M200 38V66M270 38V66"/>
          <path class="froid" d="M210 178H126M134 173.500L125 178L134 182.500"/>
          <circle class="point" cx="200" cy="66" r="4.500"/>
          <circle class="point" cx="270" cy="66" r="4.500"/>
          <circle class="point" cx="232" cy="130" r="10"/>
          <text class="texte" x="84" y="94" font-size="13" text-anchor="middle">Ballon</text>
          <text class="texte" x="100" y="26" font-size="13">Départ, 60 °C</text>
          <text class="texte" x="235" y="90" font-size="13" text-anchor="middle">Points de puisage</text>
          <text class="texte" x="232" y="114" font-size="13" text-anchor="middle">Pompe</text>
          <text class="texte" x="140" y="158" font-size="13">Retour, 50 °C au moins</text>
          <text class="texte" x="218" y="182" font-size="13">Eau froide, 10 °C</text>
          <text class="texte" x="4" y="212" font-size="13">Chaufferie</text>
        </svg>`,
      caption: 'La pompe de bouclage ramène au ballon l\'eau qui n\'a pas été utilisée. Elle compense les pertes de la boucle.'
    },
    definitions: [
      { term: 'ECS', def: 'Eau chaude sanitaire : eau potable chauffée, utilisée pour la toilette, la cuisine et l\'entretien.' },
      { term: 'Débit de pointe', def: 'Débit d\'eau chaude le plus élevé demandé pendant une courte période. Il fixe la puissance d\'une production instantanée.' },
      { term: 'Bouclage', def: 'Circuit de retour qui maintient l\'eau chaude en mouvement entre les points de puisage et la production.' },
      { term: 'Légionelles', def: 'Bactéries présentes dans l\'eau. Respirées dans de fines gouttelettes, sous la douche par exemple, elles peuvent causer une infection grave des poumons, la légionellose.' },
      { term: 'Mitigeur', def: 'Appareil qui mélange l\'eau chaude et l\'eau froide pour livrer une température réglée et éviter les brûlures.' },
      { term: 'Groupe de sécurité', def: 'Ensemble placé sur l\'arrivée d\'eau froide d\'un ballon. Il laisse sortir un peu d\'eau quand elle se dilate et empêche la pression de trop monter.' },
      { term: 'Taux de couverture solaire', def: 'Part des besoins de chaleur couverte par les capteurs solaires, en pourcentage.' }
    ],
    formulas: [
      { tex: 'E = 1{,}163 \\times V \\times (\\theta_c - \\theta_f)', legende: '$E$ : énergie (Wh)<br/>$V$ : volume d\'eau (L)<br/>$\\theta_c$, $\\theta_f$ : températures de l\'eau chaude et de l\'eau froide (°C)<br/>$1{,}163\\ \\text{Wh/(L·K)}$ : chaleur nécessaire pour 1 L et 1 °C' },
      { tex: 'P = \\dfrac{E}{t}', legende: '$P$ : puissance de l\'accumulation (W)<br/>$t$ : durée de chauffage du ballon (h)' },
      { tex: 'P = 1{,}163 \\times q_v \\times (\\theta_c - \\theta_f)', legende: '$P$ : puissance instantanée (W)<br/>$q_v$ : débit de pointe (L/h)' },
      { tex: 'T_{\\text{sol}} = \\dfrac{E_{\\text{sol}}}{E_{\\text{besoins}}}', legende: '$T_{\\text{sol}}$ : taux de couverture solaire<br/>$E_{\\text{sol}}$ : énergie solaire utile (kWh)<br/>$E_{\\text{besoins}}$ : énergie nécessaire pour l\'eau chaude (kWh)' }
    ],
    method: {
      title: 'Choisir un mode de production',
      steps: [
        'Estimer le volume d\'eau chaude par jour, puis le débit de la pointe.',
        'Calculer l\'énergie à fournir chaque jour.',
        'Calculer la puissance de l\'accumulation, puis celle de l\'instantané.',
        'Comparer la place disponible, la puissance disponible et le coût de l\'abonnement.',
        'Ajouter les pertes de la boucle, puis vérifier les températures contre les légionelles et les brûlures.'
      ]
    },
    example: {
      statement: 'Une petite résidence accueille 12 personnes, qui utilisent chacune 40 L d\'eau à 60 °C par jour. L\'eau froide est à 12 °C. En pointe, le débit atteint 900 L/h.<br/><br/>Comparer la puissance d\'un ballon chauffé en 8 h à celle d\'une production instantanée.',
      steps: [
        'Volume d\'eau chaude par jour :$$V = 12 \\times 40 = 480\\ \\text{L}$$',
        'Énergie à fournir chaque jour :$$\\begin{aligned} E &= 1{,}163 \\times 480 \\times (60 - 12) \\\\[4pt] E &= 26\\,800\\ \\text{Wh} = 26{,}8\\ \\text{kWh} \\end{aligned}$$',
        'Puissance du ballon chauffé en 8 h :$$P = \\dfrac{26{,}8}{8} = 3{,}35\\ \\text{kW}$$',
        'Puissance de l\'instantané :$$\\begin{aligned} P &= 1{,}163 \\times 900 \\times (60 - 12) \\\\[4pt] P &= 50\\,200\\ \\text{W} = 50{,}2\\ \\text{kW} \\end{aligned}$$'
      ],
      answer: 'Le ballon demande environ 3,4 kW, l\'instantané 50,2 kW : quinze fois plus. En échange, l\'instantané évite un ballon de 480 L.'
    },
    piege: '<strong>Calculer une production instantanée avec la consommation journalière.</strong> 480 L par jour, étalés sur 24 h, donnent 20 L/h : la puissance trouvée serait de 1,1 kW seulement.<br/><br/>Une production instantanée doit suivre le débit de pointe, ici 900 L/h. La consommation journalière sert au calcul de l\'énergie et du ballon.',
    recap: [
      'L\'énergie dépend du volume et de l\'écart de température ; la puissance dépend aussi du temps.',
      'L\'instantané demande beaucoup de puissance et peu de place. L\'accumulation, c\'est l\'inverse.',
      'Le bouclage évite l\'attente au robinet et garde le réseau chaud, mais il a des pertes permanentes.',
      'Contre les légionelles : au moins 50 °C dans la distribution, au moins 55 °C en sortie d\'un grand stockage, pas d\'eau stagnante.',
      'Contre les brûlures : 50 °C au plus aux points de puisage des pièces de toilette.'
    ]
  },

  quiz: [
    {
      q: 'Quel est le principal avantage d\'une production d\'ECS par accumulation ?',
      options: [
        'Elle ne perd pas de chaleur',
        'Elle ne prend aucune place',
        'Elle demande une faible puissance',
        'Elle supprime le risque de légionelles'
      ],
      answer: 2,
      correction: 'Le ballon est chauffé pendant plusieurs heures, donc avec une puissance modérée. En contrepartie, il occupe de la place, perd de la chaleur et doit rester assez chaud pour limiter les légionelles.'
    },
    {
      q: 'Quelle énergie faut-il pour porter 600 L d\'eau de 14 °C à 60 °C ?',
      options: ['32,1 kWh', '41,9 kWh', '27,6 kWh', '9,8 kWh'],
      answer: 0,
      correction: '$$\\begin{aligned} E &= 1{,}163 \\times 600 \\times (60 - 14) \\\\[4pt] E &= 32\\,100\\ \\text{Wh} = 32{,}1\\ \\text{kWh} \\end{aligned}$$41,9 kWh vient de l\'oubli de l\'eau froide, 27,6 kWh de l\'oubli du facteur 1,163.'
    },
    {
      q: 'Un ballon demande 32 kWh et il est chauffé en 8 h pendant la nuit. Quelle est la puissance moyenne nécessaire ?',
      options: ['256 kW', '32 kW', '0,25 kW', '4 kW'],
      answer: 3,
      correction: '$$P = \\dfrac{32}{8} = 4\\ \\text{kW}$$Une puissance est une énergie divisée par une durée. Multiplier par 8 h donne 256, une valeur sans signification ici.'
    },
    {
      q: 'Quelle grandeur fixe la puissance d\'une production instantanée ?',
      options: [
        'Le volume d\'eau chaude utilisé en une journée',
        'Le débit d\'eau chaude pendant la pointe',
        'Le volume d\'eau contenu dans la boucle',
        'Le nombre d\'heures creuses du contrat'
      ],
      answer: 1,
      correction: 'Sans stock, l\'eau doit être chauffée au moment où elle est utilisée : la puissance suit le débit le plus fort. Le volume journalier sert à calculer l\'énergie, ou la taille d\'un ballon.'
    },
    {
      q: 'Quelles conditions favorisent le plus les légionelles dans un réseau d\'ECS ?',
      options: [
        'Une eau à 60 °C qui circule en permanence',
        'Une eau froide à 10 °C renouvelée chaque jour',
        'Une eau à 37 °C dans un tronçon peu utilisé',
        'Une eau à 70 °C à la sortie d\'un ballon'
      ],
      answer: 2,
      correction: 'Les légionelles se multiplient dans l\'eau tiède, et la stagnation aggrave le risque. Elles se développent très peu dans l\'eau froide et sont détruites par une température élevée.'
    },
    {
      q: 'Pourquoi place-t-on un mitigeur près des douches alors que l\'eau est distribuée à 58 °C ?',
      options: [
        'Pour éviter les brûlures des utilisateurs',
        'Pour réduire les pertes de la chaufferie',
        'Pour tuer les légionelles dans la douche',
        'Pour augmenter la pression à la douche'
      ],
      answer: 0,
      correction: 'L\'eau doit rester chaude dans le réseau, à cause des légionelles, mais elle brûle à cette température. On la refroidit donc au dernier moment. Placer le mitigeur loin de la douche créerait un long tronçon tiède.'
    },
    {
      q: 'À quoi sert la pompe de bouclage d\'un hôtel ?',
      options: [
        'À augmenter la pression au dernier étage de l\'hôtel',
        'À remplir le ballon avec de l\'eau froide de la ville',
        'À mélanger l\'eau chaude et l\'eau froide des douches',
        'À garder l\'eau du réseau chaude et en mouvement'
      ],
      answer: 3,
      correction: 'La pompe ramène l\'eau non utilisée vers la production, où elle est réchauffée. L\'eau arrive vite au robinet et ne stagne pas. Augmenter la pression est le rôle d\'un surpresseur.'
    },
    {
      q: 'Dans un ballon fermé de 200 L, l\'eau passe de 10 °C à 60 °C. Que fait le groupe de sécurité pendant la chauffe ?',
      options: [
        'Il coupe l\'alimentation électrique du ballon',
        'Il laisse couler un peu d\'eau vers l\'évacuation',
        'Il ajoute de l\'eau froide pour refroidir le ballon',
        'Il règle la température de l\'eau à la douche'
      ],
      answer: 1,
      correction: 'L\'eau se dilate en chauffant. Le groupe de sécurité laisse sortir quelques litres pour que la pression ne monte pas trop. La coupure électrique est assurée par le thermostat.'
    },
    {
      q: 'Les besoins d\'ECS d\'un bâtiment sont de 6 000 kWh par an. Les capteurs solaires en fournissent 3 900. Quel est le taux de couverture solaire ?',
      options: ['35 %', '154 %', '65 %', '39 %'],
      answer: 2,
      correction: '$$\\dfrac{3900}{6000} = 0{,}65$$35 % est la part de l\'appoint. Le rapport inversé donne 154 %, ce qui voudrait dire que le solaire fournit plus que le besoin.'
    },
    {
      q: 'Un gymnase remplace une production instantanée par une production semi-instantanée. Quel est l\'effet attendu ?',
      options: [
        'La puissance appelée en pointe diminue',
        'La consommation d\'eau est divisée par deux',
        'La température des douches augmente',
        'Le volume d\'eau stocké devient nul'
      ],
      answer: 0,
      correction: 'Le petit ballon fournit une partie de la pointe : la chaufferie a besoin de moins de puissance. La quantité d\'eau utilisée et la température des douches ne dépendent pas de ce choix.'
    }
  ],

  exercices: [
    {
      titre: 'Énergie journalière pour l\'eau chaude',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un foyer de jeunes travailleurs', u: 'résidents', n: [25, 70], l: [35, 50] },
          { t: 'd\'un hôtel', u: 'clients', n: [40, 120], l: [50, 70] },
          { t: 'd\'un restaurant scolaire', u: 'repas', n: [120, 300], l: [5, 8] }
        ]);
        const n = rand(lieu.n[0], lieu.n[1]), l = rand(lieu.l[0], lieu.l[1]), tf = rand(8, 15);
        const v = n * l, dt = 60 - tf, e = parseFloat((1.163 * v * dt / 1000).toFixed(1));
        const mot = lieu.u === 'repas' ? 'par repas' : 'par personne';
        return {
          statement: `Julie étudie l'eau chaude sanitaire ${lieu.t}. Elle prévoit ${n} ${lieu.u} par jour et ${l} L d'eau à 60 °C ${mot}. L'eau froide arrive à ${tf} °C.<br/><br/>Avant de comparer plusieurs énergies, Julie veut connaître le besoin d'une journée, sans les pertes. On rappelle qu'il faut 1,163 Wh pour chauffer 1 L d'eau de 1 °C.<br/><br/><strong>Quelle énergie faut-il chaque jour, en kWh, arrondie au dixième ?</strong>`,
          answer: e, tolerance: Math.max(0.2, 0.004 * e), unit: 'kWh',
          pieges: [1.163 * v * 60 / 1000, v * dt / 1000, 1.163 * v * dt],
          hint: 'Calcule d\'abord le volume d\'eau de la journée. L\'eau n\'est pas chauffée à partir de 0 °C, mais à partir de la température de l\'eau froide.',
          solution: [
            `Volume d'eau chaude :$$V = ${n} \\times ${l} = ${v}\\ \\text{L}$$`,
            `Écart de température :$$60 - ${tf} = ${dt}\\ \\text{°C}$$`,
            `Énergie :$$\\begin{aligned} E &= \\dfrac{1{,}163 \\times ${v} \\times ${dt}}{1000} \\\\[8pt] E &= ${fr(e, 1)}\\ \\text{kWh} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Puissance d\'un ballon à accumulation',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un camping', r: 'Le ballon est chauffé la nuit, quand l\'électricité est moins chère.', v: [10, 25], h: [6, 8] },
          { t: 'd\'un salon de coiffure', r: 'Le ballon doit être prêt pour l\'ouverture.', v: [3, 6], h: [4, 6] },
          { t: 'd\'un club de rugby', r: 'Le ballon est réchauffé entre deux séries de matchs.', v: [10, 20], h: [3, 5] }
        ]);
        const v = 100 * rand(lieu.v[0], lieu.v[1]), h = rand(lieu.h[0], lieu.h[1]), tf = rand(9, 14);
        const dt = 60 - tf, e = parseFloat((1.163 * v * dt / 1000).toFixed(1)), p = parseFloat((e / h).toFixed(1));
        return {
          statement: `Bilal choisit la résistance du ballon d'eau chaude ${lieu.t}. ${lieu.r}<br/><br/>Le ballon contient ${nb(v)} L. L'eau froide arrive à ${tf} °C et doit être portée à 60 °C en ${h} h. On néglige les pertes pendant la chauffe. Il faut 1,163 Wh pour chauffer 1 L d'eau de 1 °C.<br/><br/><strong>Quelle puissance faut-il au minimum, en kW, arrondie au dixième ?</strong>`,
          answer: p, tolerance: Math.max(0.1, 0.01 * p), unit: 'kW',
          pieges: [e, e * h, 1.163 * v * 60 / 1000 / h],
          hint: 'Trouve l\'énergie nécessaire pour chauffer tout le ballon, puis répartis-la sur la durée disponible.',
          solution: [
            `Énergie pour chauffer le ballon :$$\\begin{aligned} E &= \\dfrac{1{,}163 \\times ${v} \\times (60 - ${tf})}{1000} \\\\[8pt] E &= ${fr(e, 1)}\\ \\text{kWh} \\end{aligned}$$`,
            `Puissance moyenne :$$P = \\dfrac{${fr(e, 1)}}{${h}} = ${fr(p, 1)}\\ \\text{kW}$$`
          ]
        };
      }
    },
    {
      titre: 'Puissance d\'une production instantanée',
      source: 'D\'après le sujet de BTS FED, session 2026',
      generate() {
        const lieu = pick([
          { t: 'd\'un bâtiment de bureaux avec vestiaires', r: 'Les salariés viennent à vélo et se douchent presque tous à la même heure.' },
          { t: 'd\'une piscine municipale', r: 'Les groupes scolaires quittent les bassins en même temps.' },
          { t: 'd\'une caserne de pompiers', r: 'Toute l\'équipe peut se doucher au retour d\'une intervention.' }
        ]);
        const n = rand(6, 24), d = pick([3, 4, 5]), tf = rand(8, 14);
        const q = n * d * 60, dt = 60 - tf, p = Math.round(1.163 * q * dt / 1000);
        return {
          statement: `Fatou dimensionne la production d'eau chaude instantanée ${lieu.t}. ${lieu.r}<br/><br/>Le bâtiment compte ${n} douches, qui peuvent fonctionner ensemble. Chacune demande ${d} L/min d'eau à 60 °C. L'eau froide arrive à ${tf} °C. Il faut 1,163 Wh pour chauffer 1 L d'eau de 1 °C.<br/><br/><strong>Quelle puissance l'échangeur doit-il fournir pendant la pointe, en kW, arrondie à l'unité ?</strong>`,
          answer: p, tolerance: Math.max(1, 0.006 * p), unit: 'kW',
          pieges: [1.163 * n * d * dt / 1000, 1.163 * q * 60 / 1000, p / n, 1.163 * n * d * dt],
          hint: 'La formule demande un débit en litres par heure. Additionne les débits des douches, puis convertis les minutes en heures.',
          solution: [
            `Débit de pointe :$$q_v = ${n} \\times ${d} \\times 60 = ${q}\\ \\text{L/h}$$`,
            `Puissance de l'échangeur :$$\\begin{aligned} P &= 1{,}163 \\times q_v \\times (\\theta_c - \\theta_f) \\\\[4pt] P &= 1{,}163 \\times ${q} \\times (60 - ${tf}) \\\\[4pt] P &= ${Math.round(1.163 * q * dt)}\\ \\text{W} \\end{aligned}$$soit ${p} kW à l'unité.`
          ]
        };
      }
    },
    {
      titre: 'Éviter une puissance de pointe',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2026',
      enonce: 'Un bâtiment est relié à un réseau de chaleur. Le chauffage demande 70 kW. La production d\'eau chaude instantanée demande 140 kW pendant une pointe de 15 minutes.<br/><br/>L\'abonnement au réseau coûte chaque année 64 € hors taxes par kilowatt souscrit, avec une TVA de 5,5 %.<br/><br/>Le bureau d\'études propose un ballon tampon sur le circuit primaire. Il stocke l\'eau du chauffage, et non l\'eau sanitaire. Il est rechargé avec les 70 kW déjà souscrits.<br/><br/><strong>1. Quelle énergie le ballon doit-il contenir pour couvrir la pointe, en kJ ?<br/>2. En combien de temps est-il rechargé avec 70 kW ?<br/>3. Combien économise-t-on par an en ne souscrivant pas les 140 kW ?<br/>4. Pourquoi stocker l\'eau du circuit primaire plutôt que l\'eau sanitaire ?</strong>',
      correction: [
        '<strong>1.</strong> 15 minutes correspondent à 900 s :$$\\begin{aligned} E &= P \\times t \\\\[4pt] E &= 140 \\times 900 = 126\\,000\\ \\text{kJ} \\end{aligned}$$',
        '<strong>2.</strong> Durée de recharge :$$t = \\dfrac{126\\,000}{70} = 1800\\ \\text{s} = 30\\ \\text{min}$$',
        '<strong>3.</strong> Économie annuelle, taxes comprises :$$140 \\times 64 \\times 1{,}055 = 9453\\ \\text{€}$$',
        '<strong>4.</strong> L\'eau sanitaire est chauffée au passage dans l\'échangeur : elle n\'est pas stockée, donc elle ne stagne pas. Le risque de légionelles est réduit.<br/><br/>L\'eau du circuit primaire tourne en circuit fermé et n\'est jamais au contact des utilisateurs.'
      ]
    },
    {
      titre: 'Contrôler un réseau contre les légionelles',
      type: 'libre',
      source: null,
      enonce: 'Tu contrôles l\'ECS d\'un hôtel. Voici tes relevés :<br/><br/>• sortie du ballon de 1 000 L, chauffé en continu : 53 °C ;<br/>• retour de boucle : 44 °C ;<br/>• eau à la douche, après le mitigeur : 41 °C ;<br/>• analyse à une douche : 2 500 UFC/L de <em>Legionella pneumophila</em>.<br/><br/>La réglementation demande moins de 1 000 UFC/L aux points d\'usage à risque. L\'UFC, unité formant colonie, sert à compter les bactéries vivantes. Le ballon n\'a pas de montée quotidienne en température.<br/><br/><strong>1. Quels relevés ne respectent pas la réglementation ?<br/>2. La température à la douche est-elle un problème ?<br/>3. Propose trois actions, dans un ordre logique.</strong>',
      correction: [
        '<strong>1.</strong> La sortie du ballon est à 53 °C, au lieu de 55 °C au moins pour un stockage de 400 L ou plus sans montée quotidienne. Le retour de boucle est à 44 °C, au lieu de 50 °C au moins.<br/><br/>Le résultat de l\'analyse dépasse aussi la limite de 1 000 UFC/L.',
        '<strong>2.</strong> Non. À la douche, la limite est de 50 °C au maximum, pour éviter les brûlures. 41 °C est une température d\'usage normale, à condition que le tronçon tiède après le mitigeur soit très court.',
        '<strong>3.</strong> Une réponse possible :<br/><br/>• protéger les clients tout de suite : ne plus utiliser les douches concernées et prévenir le responsable ;<br/>• désinfecter et nettoyer le réseau, puis relever la consigne du ballon ;<br/>• chercher la cause du retour froid : débit de la pompe, équilibrage de la boucle, isolation, tronçons peu utilisés.<br/><br/>Une nouvelle analyse doit confirmer que le réseau est redevenu conforme.'
      ]
    },
    {
      titre: 'Eau chaude solaire d\'un magasin',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2021',
      enonce: 'Des capteurs solaires préchauffent l\'eau chaude sanitaire d\'un magasin. Sur l\'année, les besoins sont de 24 804 kWh et l\'énergie solaire utile de 11 540 kWh.<br/><br/>De novembre à mars, les besoins sont de 11 225 kWh et l\'énergie solaire utile de 2 890 kWh. Un appoint fournit le reste.<br/><br/><strong>1. Calcule le taux de couverture solaire sur l\'année, puis de novembre à mars.<br/>2. Quelle énergie l\'appoint fournit-il de novembre à mars ?<br/>3. Pourquoi ne dimensionne-t-on pas les capteurs pour couvrir tout le besoin de l\'hiver ?<br/>4. L\'eau du ballon solaire peut être à 35 °C ou à 75 °C. Quelles précautions prends-tu ?</strong>',
      correction: [
        '<strong>1.</strong> Sur l\'année :$$\\dfrac{11\\,540}{24\\,804} = 0{,}465\\ \\text{, soit } 46{,}5\\ \\%$$De novembre à mars :$$\\dfrac{2890}{11\\,225} = 0{,}257\\ \\text{, soit } 25{,}7\\ \\%$$',
        '<strong>2.</strong> L\'appoint fournit la différence :$$11\\,225 - 2890 = 8335\\ \\text{kWh}$$',
        '<strong>3.</strong> Il faudrait une surface de capteurs bien plus grande. En été, elle produirait beaucoup trop de chaleur : l\'installation risquerait la surchauffe et une partie de l\'investissement ne servirait à rien.',
        '<strong>4.</strong> À 35 °C, l\'eau favorise les légionelles : l\'appoint placé en aval doit la porter à la température réglementaire.<br/><br/>À 75 °C, elle peut brûler : un mitigeur limite la température envoyée aux points de puisage.'
      ]
    }
  ],

  probleme: {
    context: 'Un immeuble de 25 logements consomme 2 000 L d\'eau chaude à 60 °C par jour. L\'eau froide est à 10 °C. En pointe, le débit atteint 2 400 L/h.<br/><br/>L\'eau est distribuée par une boucle de 80 m, avec des pertes de 8 W par mètre, toute l\'année. Le local technique est petit et la chaufferie dispose encore de 40 kW.<br/><br/>Il faut 1,163 Wh pour chauffer 1 L d\'eau de 1 °C.',
    tasks: [
      'Calculer l\'énergie journalière pour chauffer l\'eau, puis la puissance d\'un ballon de 2 000 L chauffé en 8 h.',
      'Calculer la puissance d\'une production instantanée.',
      'Calculer les pertes journalières de la boucle et les comparer à l\'énergie utile.',
      'Aucune des deux solutions précédentes ne convient parfaitement. Expliquer pourquoi, puis proposer une solution.',
      'Donner les températures à vérifier pour limiter les légionelles et les brûlures, si l\'on installe un ballon de 500 L.'
    ],
    solutions: [
      'Énergie journalière :$$\\begin{aligned} E &= 1{,}163 \\times 2000 \\times (60 - 10) \\\\[4pt] E &= 116\\,300\\ \\text{Wh} = 116{,}3\\ \\text{kWh} \\end{aligned}$$Puissance du ballon chauffé en 8 h :$$P = \\dfrac{116{,}3}{8} = 14{,}5\\ \\text{kW}$$',
      'Puissance instantanée :$$\\begin{aligned} P &= 1{,}163 \\times 2400 \\times (60 - 10) \\\\[4pt] P &= 139\\,560\\ \\text{W} \\approx 139{,}6\\ \\text{kW} \\end{aligned}$$',
      'Pertes de la boucle :$$\\begin{aligned} P &= 80 \\times 8 = 640\\ \\text{W} \\\\[4pt] E &= 0{,}64 \\times 24 = 15{,}4\\ \\text{kWh par jour} \\end{aligned}$$Part de l\'énergie utile :$$\\dfrac{15{,}4}{116{,}3} = 0{,}13\\ \\text{, soit } 13\\ \\%$$',
      'Le ballon de 2 000 L respecte la puissance disponible, mais il est difficile à loger. L\'instantané prend peu de place, mais il demande 139,6 kW alors que la chaufferie n\'a que 40 kW.<br/><br/>Une production semi-instantanée convient mieux : un ballon plus petit couvre le début de la pointe, et une puissance inférieure à 40 kW le recharge.',
      'À la sortie du ballon de 500 L : au moins 55 °C en permanence, ou une montée quotidienne en température.<br/><br/>Dans toute la boucle, retour compris : au moins 50 °C.<br/><br/>Aux points de puisage des pièces de toilette : 50 °C au plus.'
    ],
    finalAnswer: 'L\'accumulation demande 14,5 kW, l\'instantané 139,6 kW. Une production semi-instantanée, avec un ballon réduit et moins de 40 kW, répond aux deux contraintes. Sa taille exacte se calcule avec la durée de la pointe. Bien isoler la boucle est aussi utile, car ses pertes représentent 13 % de l\'énergie utile.'
  }
});
