/* =========================================================
   Spark Learning – data/fed-bts/gc-bts-mise-en-service.js
   Génie climatique : mise en service d'une installation
   ========================================================= */

window.MODULES.push({
  id: 'gc-bts-mise-en-service',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Mise en service d\'une installation',
  subtitle: 'Essais de pression, rinçage, remplissage, équilibrage et procès-verbal',
  keywords: ['Essai de pression', 'Rinçage', 'Purge', 'Équilibrage hydraulique', 'Équilibrage aéraulique', 'Procès-verbal', 'DOE'],

  cours: {
    intro: 'Un collège rouvre dans dix jours. Le chauffage est posé, mais les radiateurs du dernier étage restent froids et le filtre de la chaufferie se bouche tous les matins.<br/><br/>Rien n\'est cassé : l\'équipe a démarré l\'installation sans la rincer, sans purger les points hauts et sans régler les débits. La mise en service suit un ordre précis, et chaque étape prépare la suivante.',
    principe: 'Mettre en service, c\'est <strong>prouver</strong> que l\'installation est étanche, propre, réglée et sûre, avant de la confier au client.<br/><br/><strong>Essais statiques.</strong> L\'installation est à l\'arrêt. On contrôle la pose, puis on met le réseau d\'eau sous pression et on surveille le manomètre. L\'essai se fait à l\'eau : elle est presque incompressible, donc une rupture libère peu d\'énergie. L\'air comprimé, lui, projetterait les pièces avec violence. On isole d\'abord les appareils qui ne supportent pas la pression d\'essai, comme le vase d\'expansion et la soupape.<br/><br/><strong>Rinçage et remplissage.</strong> Le rinçage chasse la limaille, le décapant et les boues. On remplit ensuite lentement, par un point bas : l\'eau pousse l\'air vers les purgeurs des points hauts.<br/><br/><strong>Essais dynamiques.</strong> Les pompes et les ventilateurs tournent. On vérifie leur sens de rotation, puis on règle les débits : c\'est l\'<strong>équilibrage</strong>. Il n\'a de sens que sur un réseau propre et sans air.<br/><br/><strong>Essais opérationnels.</strong> On simule la vie réelle : changement de consigne, déclenchement des sécurités, redémarrage après une coupure. Chaque résultat est écrit dans le procès-verbal.',
    diagram: {
      title: 'L\'ordre des opérations',
      svg: `
        <svg viewBox="0 0 360 400" role="img" aria-labelledby="ms-t ms-d">
          <title id="ms-t">Les six étapes de la mise en service d'un réseau d'eau</title>
          <desc id="ms-d">Six cadres reliés par des flèches, de haut en bas : essai de pression, rinçage, remplissage et purge, équilibrage, essais de fonctionnement, procès-verbal. À droite de chaque cadre, ce que l'étape prouve : réseau étanche, réseau propre, plus d'air, bons débits, régulation et sécurités, remise au client.</desc>
          <rect class="froid" x="12" y="12" width="172" height="38" rx="3"/>
          <rect class="froid" x="12" y="78" width="172" height="38" rx="3"/>
          <rect class="froid" x="12" y="144" width="172" height="38" rx="3"/>
          <rect class="trait" x="12" y="210" width="172" height="38" rx="3"/>
          <rect class="trait" x="12" y="276" width="172" height="38" rx="3"/>
          <rect class="axe" x="12" y="342" width="172" height="38" rx="3"/>
          <path class="axe" d="M98 50V76M94 69L98 77L102 69M98 116V142M94 135L98 143L102 135M98 182V208M94 201L98 209L102 201M98 248V274M94 267L98 275L102 267M98 314V340M94 333L98 341L102 333"/>
          <text class="texte" x="98" y="36" font-size="14" text-anchor="middle">Essai de pression</text>
          <text class="texte" x="98" y="102" font-size="14" text-anchor="middle">Rinçage</text>
          <text class="texte" x="98" y="168" font-size="14" text-anchor="middle">Remplissage, purge</text>
          <text class="texte" x="98" y="234" font-size="14" text-anchor="middle">Équilibrage</text>
          <text class="texte" x="98" y="300" font-size="14" text-anchor="middle">Fonctionnement</text>
          <text class="texte" x="98" y="366" font-size="14" text-anchor="middle">Procès-verbal</text>
          <text class="texte-doux" x="200" y="36" font-size="13">réseau étanche</text>
          <text class="texte-doux" x="200" y="102" font-size="13">réseau propre</text>
          <text class="texte-doux" x="200" y="168" font-size="13">plus d'air</text>
          <text class="texte-doux" x="200" y="234" font-size="13">bons débits partout</text>
          <text class="texte-doux" x="200" y="300" font-size="13">régulation, sécurités</text>
          <text class="texte-doux" x="200" y="366" font-size="13">preuves pour le client</text>
        </svg>`,
      caption: 'Mise en service d\'un réseau d\'eau : chaque étape apporte une preuve dont la suivante a besoin.'
    },
    definitions: [
      { term: 'Essai statique', def: 'Contrôle fait installation à l\'arrêt : conformité de la pose, essai de pression, serrage, raccordements électriques hors tension.' },
      { term: 'Essai dynamique', def: 'Contrôle fait avec les fluides en mouvement : sens de rotation, débits, pressions, températures, intensité des moteurs.' },
      { term: 'Débit nominal', def: 'Débit prévu par l\'étude pour un émetteur, une branche ou une bouche. C\'est la valeur à atteindre pendant l\'équilibrage.' },
      { term: 'Coefficient de débit $K_v$', def: 'Débit d\'eau, en m³/h, qui traverse une vanne quand elle provoque une perte de charge de 1 bar. Pour une vanne d\'équilibrage, la notice donne le $K_v$ de chaque position de réglage.' },
      { term: 'Branche la plus défavorisée', def: 'Branche dont le rapport entre débit mesuré et débit nominal est le plus petit. Sa vanne reste grande ouverte et elle sert de référence pour régler les autres.' },
      { term: 'Procès-verbal de mise en service', def: 'Document daté et signé qui rassemble les essais réalisés, les valeurs mesurées et réglées, les appareils de mesure utilisés et les réserves à lever.' },
      { term: 'DOE', def: 'Dossier des ouvrages exécutés, remis au maître d\'ouvrage : plans conformes à l\'exécution, notices, fiches techniques et fiches de mise en service. Il sert à exploiter et à entretenir l\'installation.' }
    ],
    formulas: [
      { tex: 'p_{\\text{bas}} = p_{\\text{haut}} + 0{,}098 \\times h', legende: '$p_{\\text{bas}}$, $p_{\\text{haut}}$ : pressions au manomètre en bas et en haut du réseau, pompe arrêtée (bar)<br/>$h$ : différence de hauteur (m)<br/>0,098 : pression, en bar, d\'une colonne d\'eau froide de 1 m' },
      { tex: 'q_v = K_v \\times \\sqrt{\\Delta p}', legende: '$q_v$ : débit d\'eau (m³/h)<br/>$K_v$ : coefficient de débit de la vanne, pour sa position de réglage<br/>$\\Delta p$ : perte de charge de la vanne (bar), avec 1 bar = 100 kPa' },
      { tex: 'q_v = 3600 \\times v \\times S', legende: '$q_v$ : débit d\'air (m³/h)<br/>$v$ : vitesse moyenne de l\'air dans la gaine (m/s)<br/>$S$ : section de la gaine (m²)' },
      { tex: '\\lambda = \\dfrac{q_{\\text{mesuré}}}{q_{\\text{nominal}}} \\times 100', legende: '$\\lambda$ : rapport de débit (%)<br/>Réseau équilibré : toutes les branches ont le même rapport. Réseau réglé : ce rapport est proche de 100 %.' }
    ],
    method: {
      title: 'Équilibrer un réseau d\'eau ou d\'air',
      steps: [
        'Vérifier que le réseau est propre et purgé, les filtres nettoyés, et que toutes les vannes ou tous les registres sont ouverts. Mettre la régulation en position de plein débit.',
        'Mesurer le débit de chaque branche et calculer son rapport de débit.',
        'Repérer la branche au rapport le plus faible. Elle reste ouverte et sert de référence.',
        'Freiner les autres branches, l\'une après l\'autre, jusqu\'à obtenir le même rapport que la référence. Reprendre la mesure de la référence après chaque réglage : son débit augmente un peu.',
        'Régler la pompe ou le ventilateur pour amener le rapport commun à 100 %.',
        'Mesurer une dernière fois, bloquer les réglages et noter les positions dans le procès-verbal.'
      ]
    },
    example: {
      statement: 'Une sous-station alimente trois départs. Débits prévus : 1,20 m³/h pour l\'aile A, 0,80 m³/h pour l\'aile B et 1,00 m³/h pour l\'aile C. Débits mesurés, vannes ouvertes : 1,56 m³/h, 0,88 m³/h et 0,70 m³/h.<br/><br/>Le client demande une pompe plus puissante, car l\'aile C a froid. A-t-il raison ?',
      steps: [
        'Rapports de débit :$$\\begin{aligned} \\lambda_{\\text{A}} &= \\dfrac{1{,}56}{1{,}20} \\times 100 = 130\\ \\% \\\\[8pt] \\lambda_{\\text{B}} &= \\dfrac{0{,}88}{0{,}80} \\times 100 = 110\\ \\% \\\\[8pt] \\lambda_{\\text{C}} &= \\dfrac{0{,}70}{1{,}00} \\times 100 = 70\\ \\% \\end{aligned}$$',
        'Débit total mesuré et débit total prévu :$$\\begin{aligned} q_{\\text{mesuré}} &= 1{,}56 + 0{,}88 + 0{,}70 \\\\[4pt] q_{\\text{mesuré}} &= 3{,}14\\ \\text{m³/h} \\\\[8pt] q_{\\text{prévu}} &= 1{,}20 + 0{,}80 + 1{,}00 \\\\[4pt] q_{\\text{prévu}} &= 3{,}00\\ \\text{m³/h} \\end{aligned}$$',
        'La pompe fournit déjà plus que le débit prévu. Le défaut vient de la répartition : les ailes A et B prennent l\'eau de l\'aile C.',
        'L\'aile C, au rapport le plus faible, sert de référence et garde sa vanne ouverte. On freine A et B, ce qui renvoie de l\'eau vers C, jusqu\'à obtenir trois rapports égaux.'
      ],
      answer: 'Non. Le débit total suffit : il faut équilibrer le réseau, en freinant les ailes A et B. Une pompe plus puissante augmenterait aussi le débit des ailes déjà trop servies.'
    },
    piege: '<strong>Équilibrer trop tôt.</strong> Régler les débits avant d\'avoir rincé et purgé donne des valeurs sans intérêt.<br/><br/>Une bulle d\'air ou un filtre encrassé freine une branche. On la croit défavorisée, on freine toutes les autres, puis l\'air s\'en va et tout est à refaire. On rince, on purge, on nettoie les filtres, et seulement ensuite on équilibre.',
    recap: [
      'L\'ordre est : essai de pression, rinçage, remplissage et purge, équilibrage, essais de fonctionnement, procès-verbal.',
      'L\'essai de pression d\'un réseau d\'eau se fait à l\'eau, après avoir isolé les appareils qui ne supportent pas la pression d\'essai.',
      'Pour équilibrer, on compare les rapports de débit et non les débits. La branche au rapport le plus faible reste ouverte.',
      'Une pompe plus puissante ne corrige pas une mauvaise répartition.',
      'Une mesure non écrite dans le procès-verbal ne prouve rien au client.'
    ]
  },

  quiz: [
    {
      q: 'Pourquoi l\'essai de pression d\'un réseau de chauffage se fait-il à l\'eau plutôt qu\'à l\'air comprimé ?',
      options: [
        'L\'eau traverse plus facilement les petites fuites que l\'air',
        'L\'eau stocke peu d\'énergie, donc une rupture est moins violente',
        'L\'eau garde sa pression même quand sa température varie',
        'L\'eau sous pression permet de rincer le réseau en même temps'
      ],
      answer: 1,
      correction: 'L\'eau est presque incompressible : sa pression chute dès qu\'une fuite s\'ouvre. L\'air comprimé se détend brutalement et projette les pièces. L\'air passe en fait mieux que l\'eau par les petites fuites : ce n\'est donc pas l\'argument.'
    },
    {
      q: 'Pourquoi isole-t-on le vase d\'expansion et la soupape avant l\'essai de pression ?',
      options: [
        'Ils ralentissent la montée de l\'eau dans le réseau',
        'Ils contiennent un antigel qui fausserait la mesure',
        'Ils font baisser la température de l\'eau d\'essai',
        'Ils ne sont pas prévus pour la pression de l\'essai'
      ],
      answer: 3,
      correction: 'La pression d\'essai dépasse la pression de service. La soupape s\'ouvrirait et la membrane du vase pourrait être abîmée. On les remet en service après l\'essai.'
    },
    {
      q: 'Un réseau d\'eau est rempli et la pompe est arrêtée. Le manomètre du dernier étage indique 1,0 bar. Que lit-on en chaufferie, 15 m plus bas ?',
      options: ['2,5 bar', '1,0 bar', '16 bar', '0,0 bar'],
      answer: 0,
      correction: 'La colonne d\'eau ajoute environ 0,1 bar par mètre :$$1{,}0 + 0{,}098 \\times 15 = 2{,}5\\ \\text{bar}$$La valeur 16 bar vient de l\'erreur « 1 bar par mètre », alors qu\'il faut environ 10 m pour gagner 1 bar.'
    },
    {
      q: 'Après plusieurs mesures, quatre branches ont des rapports de débit de 140 %, 115 %, 90 % et 75 %. Quelle vanne garde-t-on grande ouverte ?',
      options: [
        'Celle de la branche à 140 %',
        'Celle de la branche à 115 %',
        'Celle de la branche à 90 %',
        'Celle de la branche à 75 %'
      ],
      answer: 3,
      correction: 'La branche au rapport le plus faible est la plus défavorisée : la freiner réduirait encore son débit. On freine les trois autres pour les ramener au même rapport qu\'elle.'
    },
    {
      q: 'La branche 1 reçoit 2,0 m³/h pour 2,5 m³/h prévus. La branche 2 reçoit 0,9 m³/h pour 1,0 m³/h prévu. Laquelle est la plus défavorisée ?',
      options: [
        'La branche 2, car son débit mesuré est le plus petit',
        'La branche 1, car son rapport de débit vaut 80 %',
        'La branche 2, car il ne lui manque que 0,1 m³/h',
        'Aucune, car les deux débits sont sous leur valeur prévue'
      ],
      answer: 1,
      correction: 'On compare les rapports : 80 % pour la branche 1 et 90 % pour la branche 2. Un petit débit n\'est pas un débit insuffisant : tout dépend de la valeur prévue.'
    },
    {
      q: 'Une vanne d\'équilibrage a un $K_v$ de 4 dans sa position actuelle. Sa perte de charge mesurée est de 9 kPa. Quel est le débit ?',
      options: ['12 m³/h', '0,36 m³/h', '1,2 m³/h', '36 m³/h'],
      answer: 2,
      correction: 'On convertit d\'abord : 9 kPa = 0,09 bar.$$q_v = 4 \\times \\sqrt{0{,}09} = 1{,}2\\ \\text{m³/h}$$Laisser la pression en kPa donne 12 m³/h, et oublier la racine carrée donne 0,36 m³/h.'
    },
    {
      q: 'Sur un ventilateur triphasé neuf, l\'air sort dans le bon sens mais le débit est très faible. Que vérifie-t-on en premier ?',
      options: [
        'Le sens de rotation, car deux phases peuvent être inversées',
        'Le diamètre des gaines, car il fixe le débit du ventilateur',
        'Le réglage des bouches, car elles créent tout le débit',
        'La température de l\'air, car un air froid ralentit le moteur'
      ],
      answer: 0,
      correction: 'Un ventilateur centrifuge qui tourne à l\'envers souffle quand même dans le bon sens, mais avec un débit très réduit. On le contrôle dès le premier démarrage, avant tout équilibrage.'
    },
    {
      q: 'Que doit contenir un procès-verbal de mise en service pour être utile dans cinq ans ?',
      options: [
        'Les débits prévus par l\'étude, sans les débits mesurés',
        'Les notices des appareils et le montant des travaux',
        'Les valeurs mesurées, les réglages et les réserves',
        'La mention « conforme », sans détail, avec la signature'
      ],
      answer: 2,
      correction: 'Les valeurs mesurées et les positions de réglage servent de référence : c\'est en les comparant à de nouvelles mesures qu\'on repère une dérive. La seule mention « conforme » ne permet aucune comparaison.'
    },
    {
      q: 'Pourquoi remplit-on un réseau de chauffage lentement et par un point bas ?',
      options: [
        'Pour chauffer l\'eau pendant sa montée dans le réseau',
        'Pour que l\'eau pousse l\'air vers les purgeurs du haut',
        'Pour éviter que le vase d\'expansion se vide de son azote',
        'Pour que la pression reste la même à tous les étages'
      ],
      answer: 1,
      correction: 'L\'air est plus léger que l\'eau : il s\'échappe par les points hauts si on lui en laisse le temps. Un remplissage rapide emprisonne des poches d\'air. La pression, elle, reste toujours plus forte en bas qu\'en haut.'
    }
  ],

  exercices: [
    {
      titre: 'Pression de remplissage en chaufferie',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'une résidence étudiante', h: [14, 26] },
          { t: 'd\'un petit hôtel', h: [9, 16] },
          { t: 'd\'une tour de bureaux', h: [28, 45] }
        ]);
        const h = rand(lieu.h[0], lieu.h[1]);
        const ph = pick([0.4, 0.5, 0.6]);
        const col = parseFloat((0.098 * h).toFixed(2));
        const p = parseFloat((ph + col).toFixed(1));
        return {
          statement: `Yasmine remplit le réseau de chauffage ${lieu.t}. Le manomètre de la chaufferie est au point le plus bas. Le dernier radiateur se trouve ${h} m plus haut.<br/><br/>Le cahier des charges demande une pression de ${nb(ph, 1)} bar au point haut, pompe arrêtée, pour que l'air sorte par les purgeurs. Une colonne d'eau de 1 m crée une pression de 0,098 bar.<br/><br/><strong>Quelle pression Yasmine doit-elle lire en chaufferie, en bar, arrondie au dixième ?</strong>`,
          answer: p, tolerance: 0.1, unit: 'bar',
          pieges: [ph, ph + h, col - ph],
          hint: 'En chaufferie, l\'eau supporte en plus le poids de toute la colonne d\'eau. Calcule la pression de cette colonne, puis ajoute celle du point haut.',
          solution: [
            `Pression due à la colonne d'eau :$$0{,}098 \\times ${h} = ${fr(col, 2)}\\ \\text{bar}$$`,
            `Pression à lire en bas :$$\\begin{aligned} p_{\\text{bas}} &= p_{\\text{haut}} + 0{,}098 \\times h \\\\[4pt] p_{\\text{bas}} &= ${fr(ph, 1)} + ${fr(col, 2)} \\\\[4pt] p_{\\text{bas}} &= ${fr(p, 1)}\\ \\text{bar} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Débit lu sur une vanne d\'équilibrage',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'le départ des radiateurs d\'une école', kv: [30, 80] },
          { t: 'la batterie chaude d\'une CTA de cinéma', kv: [60, 140] },
          { t: 'la colonne de chauffage d\'un immeuble', kv: [20, 50] }
        ]);
        const kv = rand(lieu.kv[0], lieu.kv[1]) / 10;
        const dp = rand(4, 24);
        const bar = dp / 100;
        const q = parseFloat((kv * Math.sqrt(bar)).toFixed(2));
        return {
          statement: `Hugo équilibre un réseau d'eau. Il branche son appareil sur la vanne qui règle ${lieu.t}. La perte de charge mesurée entre les deux prises de pression est de ${dp} kPa.<br/><br/>Dans la notice, la position actuelle de la vanne correspond à un $K_v$ de ${nb(kv, 1)}. Le $K_v$ est défini pour un débit en m³/h et une perte de charge en bar.<br/><br/><strong>Quel débit traverse la vanne, en m³/h, arrondi au centième ?</strong>`,
          answer: q, tolerance: Math.max(0.01, 0.015 * q), unit: 'm³/h',
          pieges: [kv * Math.sqrt(dp), kv * bar, kv * dp],
          hint: 'La formule du $K_v$ attend une perte de charge en bar. Il y a 100 kPa dans 1 bar. N\'oublie pas la racine carrée.',
          solution: [
            `Conversion de la perte de charge :$$\\Delta p = \\dfrac{${dp}}{100} = ${fr(bar, 2)}\\ \\text{bar}$$`,
            `Débit dans la vanne :$$\\begin{aligned} q_v &= K_v \\times \\sqrt{\\Delta p} \\\\[4pt] q_v &= ${fr(kv, 1)} \\times \\sqrt{${fr(bar, 2)}} \\\\[4pt] q_v &= ${fr(q, 2)}\\ \\text{m³/h} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Rapport de débit d\'une gaine de soufflage',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'une salle de classe', d: [200, 250] },
          { t: 'un restaurant d\'entreprise', d: [315, 400] },
          { t: 'une salle d\'attente', d: [125, 160] }
        ]);
        let d, v, S, q, nom, r;
        do {
          d = pick(lieu.d); v = randFloat(2.5, 4.8, 1);
          S = parseFloat((Math.PI * Math.pow(d / 1000, 2) / 4).toFixed(4));
          q = Math.round(3600 * v * S);
          nom = 10 * Math.round(q / randFloat(0.7, 1.35, 2) / 10);
          r = Math.round(100 * q / nom);
        } while (Math.abs(100 * nom / q - r) < 5);
        return {
          statement: `Pendant l'équilibrage d'un réseau de ventilation, Lina mesure la vitesse de l'air dans la gaine qui alimente ${lieu.t}. En déplaçant la sonde sur toute la section, elle obtient une vitesse moyenne de ${nb(v, 1)} m/s.<br/><br/>La gaine est circulaire, de ${d} mm de diamètre intérieur. L'étude prévoit un débit de ${nb(nom)} m³/h.<br/><br/><strong>Quel est le rapport entre le débit mesuré et le débit prévu, en %, arrondi à l'unité ?</strong>`,
          answer: r, tolerance: 1.2, unit: '%',
          pieges: [100 * nom / q, 400 * q / nom, 100 * v * S * 60 / nom],
          hint: 'Calcule la section avec le diamètre en mètres. Le débit en m³/h est le produit de 3 600, de la vitesse et de la section.',
          solution: [
            `Section de la gaine :$$\\begin{aligned} S &= \\dfrac{\\pi \\times d^2}{4} \\\\[8pt] S &= \\dfrac{\\pi \\times ${fr(d / 1000, 3)}^2}{4} = ${fr(S, 4)}\\ \\text{m²} \\end{aligned}$$`,
            `Débit mesuré :$$\\begin{aligned} q_v &= 3600 \\times v \\times S \\\\[4pt] q_v &= 3600 \\times ${fr(v, 1)} \\times ${fr(S, 4)} \\\\[4pt] q_v &= ${q}\\ \\text{m³/h} \\end{aligned}$$`,
            `Rapport de débit :$$\\lambda = \\dfrac{${q}}{${nom}} \\times 100 = ${r}\\ \\%$$`,
            r > 100 ? 'La gaine reçoit plus d\'air que prévu : c\'est elle qu\'on pourra freiner au profit des autres.' : 'La gaine reçoit moins d\'air que prévu : on compare son rapport à celui des autres avant de toucher aux registres.'
          ]
        };
      }
    },
    {
      titre: 'À quoi sert le DOE ?',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2021',
      enonce: 'À la fin des travaux d\'un magasin de meubles, l\'entreprise de génie climatique remet au maître d\'ouvrage un classeur et une clé USB : le DOE. Le directeur du magasin demande s\'il peut le ranger à la cave.<br/><br/><strong>1. Que contient un DOE ?<br/>2. Quelle est son utilité pour le maître d\'ouvrage ?<br/>3. Pourquoi y joindre les fiches de mise en service, et pas seulement les notices ?</strong>',
      correction: [
        '<strong>1.</strong> Le dossier des ouvrages exécutés rassemble les documentations techniques des matériels installés, les plans de ce qui a vraiment été réalisé et les fiches de mise en service.',
        '<strong>2.</strong> Il permet de connaître le matériel en place. Il facilite donc la maintenance, la commande d\'une pièce ou le remplacement d\'un appareil. Il doit rester accessible au technicien de maintenance.',
        '<strong>3.</strong> Une notice décrit l\'appareil en général. La fiche de mise en service donne les valeurs mesurées et réglées sur ce site : débits, pressions, consignes. Elles servent de référence quand l\'installation dérive.'
      ]
    },
    {
      titre: 'Le dernier étage reste froid',
      type: 'libre',
      source: null,
      enonce: 'Une équipe vient de remplir le réseau de chauffage d\'une école de trois étages. La chaudière et la pompe tournent. Les radiateurs du rez-de-chaussée sont brûlants. Ceux du dernier étage sont froids en haut et on y entend des gargouillis. Le manomètre de la chaufferie indique 0,8 bar, pompe arrêtée. Le dernier radiateur est 11 m plus haut.<br/><br/>Le chef d\'équipe veut commencer l\'équilibrage tout de suite.<br/><br/><strong>1. Montre par un calcul que la pression de remplissage est insuffisante.<br/>2. Explique les bruits et les radiateurs froids.<br/>3. Que faut-il faire avant d\'équilibrer ?</strong>',
      correction: [
        '<strong>1.</strong> Pour que l\'eau atteigne le dernier radiateur, la colonne d\'eau demande déjà :$$0{,}098 \\times 11 = 1{,}08\\ \\text{bar}$$Avec 0,8 bar en bas, l\'eau ne monte qu\'à environ 8 m. Le haut du réseau n\'est pas rempli.',
        '<strong>2.</strong> Il reste de l\'air dans les radiateurs du dernier étage. L\'eau chaude n\'y circule pas ou presque pas, et l\'air entraîné fait les gargouillis.',
        '<strong>3.</strong> Arrêter la pompe, compléter le remplissage jusqu\'à la pression demandée au point haut, puis purger étage par étage en commençant par le bas. Contrôler la pression après la purge, car l\'air parti la fait baisser, et refaire l\'appoint. Nettoyer le filtre, redémarrer, et seulement ensuite mesurer les débits.'
      ]
    }
  ],

  probleme: {
    context: 'Tu mets en service le réseau de chauffage d\'une école. La chaufferie alimente trois départs, équipés chacun d\'une vanne d\'équilibrage. Le cahier des charges demande un essai de pression à au moins 3 bar au point le plus haut du réseau, situé 9 m au-dessus du manomètre de la chaufferie.<br/><br/>Une fois le réseau rincé, rempli et purgé, tu relèves ces valeurs, vannes ouvertes :<br/><br/><table><tr><th>Départ</th><th>$K_v$</th><th>$\\Delta p$ (kPa)</th><th>Débit prévu (m³/h)</th></tr><tr><td>Classes</td><td>6,0</td><td>9</td><td>1,50</td></tr><tr><td>Cantine</td><td>4,0</td><td>6,25</td><td>1,00</td></tr><tr><td>Gymnase</td><td>5,0</td><td>4</td><td>1,25</td></tr></table><br/>On prend 0,098 bar par mètre de colonne d\'eau.',
    tasks: [
      'Pendant l\'essai, le manomètre de la chaufferie indique 4,1 bar. L\'exigence du cahier des charges est-elle respectée ?',
      'Calculer le débit mesuré de chaque départ.',
      'Calculer les rapports de débit, puis désigner le départ de référence.',
      'Indiquer comment agir sur les deux autres vannes et ce que devient le débit du gymnase.',
      'En fin de réglage, la vanne des classes provoque une perte de charge de 14 kPa. Quel $K_v$ faut-il régler pour obtenir 1,50 m³/h ? Quelles informations noter dans le procès-verbal ?'
    ],
    solutions: [
      'Pression au point haut :$$\\begin{aligned} p_{\\text{haut}} &= p_{\\text{bas}} - 0{,}098 \\times h \\\\[4pt] p_{\\text{haut}} &= 4{,}1 - 0{,}098 \\times 9 \\\\[4pt] p_{\\text{haut}} &= 3{,}2\\ \\text{bar} \\end{aligned}$$La pression dépasse 3 bar : l\'exigence est respectée, à condition que le manomètre reste stable pendant la durée prévue et qu\'aucune trace d\'eau n\'apparaisse.',
      'On convertit chaque perte de charge en bar.$$\\begin{aligned} q_{\\text{classes}} &= 6{,}0 \\times \\sqrt{0{,}09} \\\\[4pt] &= 1{,}80\\ \\text{m³/h} \\\\[8pt] q_{\\text{cantine}} &= 4{,}0 \\times \\sqrt{0{,}0625} \\\\[4pt] &= 1{,}00\\ \\text{m³/h} \\\\[8pt] q_{\\text{gymnase}} &= 5{,}0 \\times \\sqrt{0{,}04} \\\\[4pt] &= 1{,}00\\ \\text{m³/h} \\end{aligned}$$',
      'Rapports de débit :$$\\begin{aligned} \\lambda_{\\text{classes}} &= \\dfrac{1{,}80}{1{,}50} \\times 100 = 120\\ \\% \\\\[8pt] \\lambda_{\\text{cantine}} &= \\dfrac{1{,}00}{1{,}00} \\times 100 = 100\\ \\% \\\\[8pt] \\lambda_{\\text{gymnase}} &= \\dfrac{1{,}00}{1{,}25} \\times 100 = 80\\ \\% \\end{aligned}$$Le gymnase a le rapport le plus faible : il sert de référence.',
      'La vanne du gymnase reste ouverte. On ferme en partie la vanne des classes, puis un peu celle de la cantine, jusqu\'à obtenir le même rapport que le gymnase.<br/><br/>L\'eau freinée dans ces deux départs se reporte sur le gymnase : son débit augmente. Il faut donc le mesurer de nouveau après chaque réglage. Le débit total mesuré, 3,80 m³/h, est voisin du total prévu, 3,75 m³/h : la pompe convient.',
      'On isole le $K_v$ dans la formule :$$\\begin{aligned} K_v &= \\dfrac{q_v}{\\sqrt{\\Delta p}} \\\\[8pt] K_v &= \\dfrac{1{,}50}{\\sqrt{0{,}14}} = 4{,}0 \\end{aligned}$$On cherche dans la notice la position de la vanne qui donne ce $K_v$.<br/><br/>À noter : l\'essai de pression (valeur, durée, résultat), les débits prévus et mesurés, la position de chaque vanne, l\'appareil de mesure utilisé, la date, les réserves et les signatures.'
    ],
    finalAnswer: 'Le réseau tient la pression demandée. La pompe suffit, mais la répartition est mauvaise : le gymnase, à 80 %, est la référence et les deux autres départs doivent être freinés.'
  }
});
