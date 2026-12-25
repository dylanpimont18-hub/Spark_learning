/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-a2-4-dju.js
   Génie climatique : degrés-jours unifiés et besoin de chauffage
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-a2-4-dju',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Degrés-jours unifiés (DJU)',
  subtitle: 'Estimer le besoin annuel de chauffage et comparer deux hivers',
  keywords: ['DJU', 'Degrés-jours', 'Besoin de chauffage', 'GV', 'Rendement', 'Correction climatique'],

  cours: {
    intro: 'Une mairie fait isoler son école pendant l\'été. L\'hiver suivant, la facture de gaz baisse à peine. Les travaux sont-ils mal faits ?<br/><br/>Pas forcément : cet hiver a peut-être été plus froid que le précédent. Pour répondre, il faut un nombre qui mesure la rigueur d\'un hiver. Ce sont les degrés-jours unifiés, ou DJU.',
    principe: 'Un bâtiment perd de la chaleur tant qu\'il fait plus froid dehors que dedans. Pour connaître l\'énergie perdue pendant un hiver, il faut tenir compte de deux choses : l\'écart de température et sa durée.<br/><br/>Les DJU réunissent les deux. Chaque jour, on calcule l\'écart entre <strong>18 °C</strong> et la température extérieure moyenne. On additionne ensuite tous ces écarts. Un jour à 8 °C compte pour 10 degrés-jours ; un jour à 18 °C ou plus ne compte pas.<br/><br/><strong>Pourquoi 18 °C, alors que l\'on chauffe à 19 ou 20 °C ?</strong> Le soleil, les occupants et les appareils électriques apportent de la chaleur gratuite. On considère qu\'ils couvrent les derniers degrés.<br/><br/><strong>À quoi servent les DJU ?</strong> Avec le coefficient $GV$ du bâtiment, ils donnent le besoin annuel de chauffage. Ils permettent aussi de comparer deux hivers différents. Leur valeur vient d\'une station météo proche du bâtiment.',
    diagram: {
      title: 'Les DJU d\'une saison de chauffage',
      svg: `
        <svg viewBox="0 0 360 250" role="img" aria-labelledby="dj-t dj-d">
          <title id="dj-t">DJU de chaque mois pendant une saison de chauffage</title>
          <desc id="dj-d">Sept barres, d'octobre à avril : 170, 310, 400, 420, 360, 290 et 200 degrés-jours. Janvier est le mois le plus froid. Le total de la saison est de 2 150 degrés-jours.</desc>
          <path class="axe" d="M24 212H344"/>
          <path class="trait" d="M36 212V152.500H64V212M80 212V103.500H108V212M124 212V72H152V212M168 212V65H196V212M212 212V86H240V212M256 212V110.500H284V212M300 212V142H328V212"/>
          <text class="texte" x="50" y="145" font-size="13" text-anchor="middle">170</text>
          <text class="texte" x="94" y="96" font-size="13" text-anchor="middle">310</text>
          <text class="texte" x="138" y="64" font-size="13" text-anchor="middle">400</text>
          <text class="accent" x="182" y="57" font-size="13" text-anchor="middle">420</text>
          <text class="texte" x="226" y="78" font-size="13" text-anchor="middle">360</text>
          <text class="texte" x="270" y="103" font-size="13" text-anchor="middle">290</text>
          <text class="texte" x="314" y="134" font-size="13" text-anchor="middle">200</text>
          <text class="texte-doux" x="50" y="231" font-size="13" text-anchor="middle">Oct.</text>
          <text class="texte-doux" x="94" y="231" font-size="13" text-anchor="middle">Nov.</text>
          <text class="texte-doux" x="138" y="231" font-size="13" text-anchor="middle">Déc.</text>
          <text class="texte-doux" x="182" y="231" font-size="13" text-anchor="middle">Janv.</text>
          <text class="texte-doux" x="226" y="231" font-size="13" text-anchor="middle">Févr.</text>
          <text class="texte-doux" x="270" y="231" font-size="13" text-anchor="middle">Mars</text>
          <text class="texte-doux" x="314" y="231" font-size="13" text-anchor="middle">Avr.</text>
          <text class="texte-doux" x="24" y="26" font-size="13">DJU du mois (°C·j)</text>
        </svg>`,
      caption: 'Exemple d\'une saison de 2 150 DJU : janvier demande le plus de chauffage.'
    },
    definitions: [
      { term: 'Degré-jour', def: 'Écart de 1 °C sous 18 °C, maintenu pendant une journée. Son unité s\'écrit °C·j.' },
      { term: 'DJU', def: 'Somme des degrés-jours d\'une période, calculée avec la référence de 18 °C. Plus l\'hiver est froid ou long, plus le nombre est grand.' },
      { term: 'Température moyenne du jour', def: 'Moyenne entre la température minimale et la température maximale de la journée.' },
      { term: 'Température extérieure de base', def: 'Température très froide qui sert à choisir la puissance de la chaudière. Elle ne sert pas à calculer les DJU.' },
      { term: 'Besoin de chauffage', def: 'Chaleur à fournir au bâtiment pendant la saison, en kWh. On l\'appelle aussi énergie utile.' },
      { term: 'Consommation', def: 'Énergie achetée, en kWh : gaz, électricité ou bois. Avec une chaudière, elle est plus grande que le besoin, à cause des pertes.' },
      { term: 'Correction climatique', def: 'Calcul qui ramène une consommation à un hiver de référence, pour comparer deux années de façon juste.' }
    ],
    formulas: [
      { tex: 'DJU = \\sum (18 - \\theta_{\\text{moy}})', legende: '$DJU$ en °C·j<br/>$\\theta_{\\text{moy}} = \\dfrac{\\theta_{\\text{min}} + \\theta_{\\text{max}}}{2}$ : température extérieure moyenne du jour (°C)<br/>Un jour où $\\theta_{\\text{moy}}$ atteint ou dépasse 18 °C compte pour zéro.' },
      { tex: 'E = \\dfrac{24 \\times DJU \\times GV}{1000}', legende: '$E$ : besoin de chauffage (kWh)<br/>$GV$ : coefficient de déperdition du bâtiment (W/K)<br/>24 : nombre d\'heures dans une journée ; 1 000 : passage des Wh aux kWh' },
      { tex: 'E_{\\text{conso}} = \\dfrac{E}{\\eta}', legende: '$E_{\\text{conso}}$ : énergie consommée (kWh)<br/>$\\eta$ : rendement de l\'installation, sous forme décimale (0,90 pour 90 %)' },
      { tex: 'E_{\\text{corrigée}} = E_{\\text{mesurée}} \\times \\dfrac{DJU_{\\text{réf}}}{DJU_{\\text{réel}}}', legende: '$DJU_{\\text{réel}}$ : DJU de l\'année mesurée<br/>$DJU_{\\text{réf}}$ : DJU de l\'année de référence<br/>Seule la part de chauffage se corrige, pas l\'eau chaude sanitaire.' }
    ],
    method: {
      title: 'Estimer la consommation annuelle de chauffage',
      steps: [
        'Relever les DJU de la station météo la plus proche, pour la période étudiée.',
        'Calculer ou relever le coefficient $GV$ du bâtiment, en W/K.',
        'Calculer le besoin de chauffage, en kWh, avec 24 heures par jour.',
        'Diviser par le rendement de l\'installation pour obtenir la consommation.',
        'Pour comparer deux années, ramener les consommations aux mêmes DJU.'
      ]
    },
    example: {
      statement: 'Une maison a un coefficient $GV$ de 150 W/K. La station météo voisine annonce 2 400 DJU pour la saison. La chaudière au gaz a un rendement de 90 %.<br/><br/>Calculer le besoin de chauffage, puis la consommation de gaz.',
      steps: [
        'Besoin de chauffage :$$\\begin{aligned} E &= \\dfrac{24 \\times 2400 \\times 150}{1000} \\\\[8pt] E &= 8640\\ \\text{kWh} \\end{aligned}$$',
        'Consommation de gaz :$$E_{\\text{conso}} = \\dfrac{8640}{0{,}90} = 9600\\ \\text{kWh}$$'
      ],
      answer: 'La maison a besoin de 8 640 kWh de chaleur. La chaudière consomme 9 600 kWh de gaz, car une partie de l\'énergie part dans les fumées et dans l\'installation.'
    },
    piege: '<strong>Oublier le nombre 24.</strong> Les DJU comptent des jours, alors que le résultat s\'exprime en kilowattheures. Sans le 24, l\'exemple donnerait 360 kWh pour tout un hiver, une valeur bien trop faible pour une maison.<br/><br/>Ne confonds pas non plus les deux températures : 18 °C sert à calculer les DJU, la température extérieure de base sert à choisir la puissance de la chaudière.',
    recap: [
      'Les DJU additionnent, jour après jour, l\'écart entre 18 °C et la température extérieure moyenne.',
      'La référence est de 18 °C, car les apports gratuits couvrent les derniers degrés.',
      'Le besoin annuel est proportionnel aux DJU et au coefficient $GV$.',
      'La consommation est égale au besoin divisé par le rendement.',
      'Avant de comparer deux hivers, on ramène les consommations aux mêmes DJU.'
    ]
  },

  quiz: [
    {
      q: 'Que mesurent les DJU d\'une saison de chauffage ?',
      options: [
        'La puissance à installer pour le jour le plus froid',
        'L\'énergie perdue par les murs du bâtiment',
        'Le nombre de jours où le chauffage a fonctionné',
        'La rigueur du climat pendant toute la saison'
      ],
      answer: 3,
      correction: 'Les DJU réunissent l\'importance et la durée du froid. Ils décrivent le climat, pas le bâtiment. La puissance à installer se calcule avec la température extérieure de base.'
    },
    {
      q: 'La température va de 2 °C le matin à 10 °C l\'après-midi. Combien de degrés-jours cette journée compte-t-elle ?',
      options: ['6', '8', '12', '16'],
      answer: 2,
      correction: 'La moyenne du jour est de 6 °C :$$18 - 6 = 12\\ \\text{°C·j}$$Les valeurs 8 et 16 viennent de l\'usage du maximum seul ou du minimum seul.'
    },
    {
      q: 'Au mois de mai, une journée a une température moyenne de 20 °C. Comment la compte-t-on dans les DJU ?',
      options: [
        'Elle compte pour zéro',
        'Elle retire 2 degrés-jours',
        'Elle ajoute 2 degrés-jours',
        'Elle ajoute 20 degrés-jours'
      ],
      answer: 0,
      correction: 'Au-dessus de 18 °C, on n\'a pas besoin de chauffer : le degré-jour est nul. Une journée chaude ne retire rien, car elle ne rembourse pas le chauffage des jours froids.'
    },
    {
      q: 'Pourquoi calcule-t-on les DJU avec 18 °C, alors que les logements sont chauffés à 19 °C ou plus ?',
      options: [
        'Le chauffage est coupé pendant toute la nuit',
        'Les apports gratuits couvrent les derniers degrés',
        'Les thermostats mesurent un degré de trop',
        'La loi limite la température des logements à 18 °C'
      ],
      answer: 1,
      correction: 'Le soleil, les occupants et les appareils réchauffent le logement sans que le chauffage intervienne. La valeur de 18 °C est une convention commune, qui permet de comparer les lieux et les années.'
    },
    {
      q: 'Un bâtiment a un coefficient $GV$ de 100 W/K. La saison compte 2 000 DJU. Quel est son besoin de chauffage ?',
      options: ['200 kWh', '2 400 kWh', '200 000 kWh', '4 800 kWh'],
      answer: 3,
      correction: 'On multiplie par 24 h et on divise par 1 000 :$$\\dfrac{24 \\times 2000 \\times 100}{1000} = 4800\\ \\text{kWh}$$La valeur 200 kWh vient de l\'oubli des 24 heures.'
    },
    {
      q: 'Deux maisons identiques sont chauffées de la même façon. La première est dans une ville à 1 500 DJU, la seconde dans une ville à 3 000 DJU. Que peut-on dire du besoin de chauffage de la seconde ?',
      options: [
        'Il est le même, car les maisons sont identiques',
        'Il est deux fois plus grand',
        'Il est quatre fois plus grand',
        'Il est plus petit, car l\'hiver est plus court'
      ],
      answer: 1,
      correction: 'Le besoin est proportionnel aux DJU : deux fois plus de DJU, deux fois plus d\'énergie. Un nombre de DJU élevé signale un hiver plus froid ou plus long, pas plus court.'
    },
    {
      q: 'Une chaudière doit fournir 9 000 kWh avec un rendement de 90 %. Quelle énergie consomme-t-elle ?',
      options: ['10 000 kWh', '8 100 kWh', '9 000 kWh', '9 090 kWh'],
      answer: 0,
      correction: 'La chaudière consomme plus qu\'elle ne fournit :$$\\dfrac{9000}{0{,}90} = 10000\\ \\text{kWh}$$La valeur 8 100 vient d\'une multiplication : la chaudière fournirait alors plus d\'énergie qu\'elle n\'en reçoit.'
    },
    {
      q: 'Après des travaux, une école consomme autant de gaz qu\'avant. L\'hiver a compté 2 600 DJU, contre 2 000 l\'année précédente. Que conclure ?',
      options: [
        'Les travaux n\'ont eu aucun effet sur les pertes',
        'Les travaux ont augmenté les pertes de l\'école',
        'Le bâtiment perd moins de chaleur qu\'avant',
        'La chaudière a un rendement plus faible qu\'avant'
      ],
      answer: 2,
      correction: 'Sans travaux, un hiver à 2 600 DJU aurait demandé 30 % de gaz en plus. Une consommation stable montre donc une amélioration : c\'est le rôle de la correction climatique.'
    },
    {
      q: 'Un hôtel relève sa consommation totale de gaz, pour le chauffage et l\'eau chaude des chambres. Quelle part faut-il corriger avec les DJU ?',
      options: [
        'Toute la consommation de gaz',
        'La part de l\'eau chaude seulement',
        'Aucune des deux parts',
        'La part du chauffage seulement'
      ],
      answer: 3,
      correction: 'Le chauffage dépend du froid extérieur. L\'eau chaude dépend surtout du nombre de clients : la corriger avec les DJU fausserait la comparaison.'
    }
  ],

  exercices: [
    {
      titre: 'DJU d\'une semaine de printemps',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'Le gestionnaire d\'un gymnase veut savoir s\'il peut arrêter le chauffage', m: 'avril' },
          { t: 'Une technicienne vérifie la consommation d\'une crèche', m: 'octobre' },
          { t: 'Le syndic d\'un immeuble prépare l\'arrêt de la chaufferie', m: 'mai' }
        ]);
        const j = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'];
        let t, dju, tout;
        do { t = j.map(() => rand(9, 21)); dju = t.reduce((s, x) => s + Math.max(0, 18 - x), 0); tout = t.reduce((s, x) => s + 18 - x, 0); } while (t.filter(x => x > 18).length < 1 || dju < 8 || dju - tout < 1);
        const f = t.filter(x => x < 18);
        return {
          statement: `${lieu.t}. Du lundi au vendredi, en ${lieu.m}, la station météo voisine donne les températures extérieures moyennes suivantes : ${j.map((x, i) => `${x} ${t[i]} °C`).join(', ')}.<br/><br/>Pour estimer le besoin de chauffage, il faut d'abord calculer les degrés-jours, avec la référence de 18 °C.<br/><br/><strong>Combien de degrés-jours ces cinq jours comptent-ils, en °C·j ?</strong>`,
          answer: dju, tolerance: 0.4, unit: '°C·j',
          pieges: [tout, t.reduce((s, x) => s + Math.abs(18 - x), 0), t.reduce((s, x) => s + Math.max(0, 19 - x), 0)],
          hint: 'Calcule l\'écart à 18 °C pour chaque jour. Réfléchis à ce que devient un jour plus chaud que 18 °C.',
          solution: [
            `Les jours où la moyenne atteint ou dépasse 18 °C comptent pour zéro : il reste ${f.length} jour${f.length > 1 ? 's' : ''}.`,
            `Écart de chaque jour restant, en °C : ${f.map(x => 18 - x).join(' ; ')}.`,
            `Somme des écarts :$$DJU = ${dju}\\ \\text{°C·j}$$`
          ]
        };
      }
    },
    {
      titre: 'Consommation de gaz d\'un bâtiment',
      source: null,
      generate() {
        const l = pick([
          { t: 'Une maison individuelle', g: [12, 25], c: 'sa chaudière à condensation', r: [90, 95] },
          { t: 'Une petite école rurale', g: [35, 70], c: 'sa chaudière ancienne', r: [78, 86] },
          { t: 'Un immeuble de huit logements', g: [60, 110], c: 'sa chaufferie au gaz', r: [82, 92] }
        ]);
        const GV = 10 * rand(l.g[0], l.g[1]), D = 50 * rand(32, 56), r = rand(l.r[0], l.r[1]);
        const E = Math.round(24 * D * GV / 1000), C = Math.round(E / (r / 100));
        return {
          statement: `${l.t} a un coefficient de déperdition GV de ${nb(GV)} W/K. La station météo la plus proche annonce ${nb(D)} DJU pour la saison de chauffage. Avec ${l.c}, le rendement de l'installation est de ${r} %.<br/><br/>Avant de signer un contrat de gaz, le propriétaire veut estimer sa consommation pour le chauffage.<br/><br/><strong>Quelle est la consommation de gaz de la saison, en kWh, arrondie à l'unité ?</strong>`,
          answer: C, tolerance: Math.max(2, Math.round(C * 0.005)), unit: 'kWh',
          pieges: [E, E * r / 100, C / 24, C * 1000],
          hint: 'Calcule d\'abord la chaleur dont le bâtiment a besoin, en comptant 24 h par jour. La chaudière consomme plus que ce qu\'elle fournit.',
          solution: [
            `Besoin de chauffage :$$\\begin{aligned} E &= \\dfrac{24 \\times ${D} \\times ${GV}}{1000} \\\\[8pt] E &= ${E}\\ \\text{kWh} \\end{aligned}$$`,
            `Rendement sous forme décimale : ${nb(r / 100, 2)}.`,
            `Consommation de gaz :$$\\dfrac{${E}}{${fr(r / 100, 2)}} = ${C}\\ \\text{kWh}$$`
          ]
        };
      }
    },
    {
      titre: 'Comparer deux hivers',
      source: null,
      generate() {
        const l = pick([
          { t: 'un lycée', c: [300, 600] },
          { t: 'une médiathèque', c: [60, 140] },
          { t: 'une résidence pour personnes âgées', c: [180, 350] }
        ]);
        let C, Dr, D0;
        do { C = 1000 * rand(l.c[0], l.c[1]); Dr = 10 * rand(170, 270); D0 = 50 * rand(38, 50); } while (Math.abs(Dr - D0) < 150);
        const R = Math.round(C * D0 / Dr);
        return {
          statement: `Une entreprise d'exploitation suit la chaufferie d'${l.t}. Cette année, le chauffage a consommé ${nb(C)} kWh pour un hiver de ${nb(Dr)} DJU. Le contrat compare toutes les années à un hiver de référence de ${nb(D0)} DJU.<br/><br/>L'eau chaude sanitaire a déjà été retirée de cette consommation.<br/><br/><strong>Quelle aurait été la consommation pour l'hiver de référence, en kWh, arrondie à l'unité ?</strong>`,
          answer: R, tolerance: Math.round(R * 0.005), unit: 'kWh',
          pieges: [C, C * Dr / D0],
          hint: 'La consommation de chauffage est proportionnelle aux DJU. Demande-toi si l\'hiver de référence est plus froid ou plus doux que celui de cette année.',
          solution: [
            `L'hiver de référence compte ${D0 > Dr ? 'plus' : 'moins'} de DJU que cette année : la consommation corrigée sera plus ${D0 > Dr ? 'grande' : 'petite'}.`,
            `Consommation ramenée à l'hiver de référence :$$\\begin{aligned} E_{\\text{corrigée}} &= ${C} \\times \\dfrac{${D0}}{${Dr}} \\\\[8pt] E_{\\text{corrigée}} &= ${R}\\ \\text{kWh} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Rentabilité d\'une façade isolée',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2026',
      enonce: 'La façade d\'un immeuble de bureaux mesure 1 366 m². On l\'isole par l\'extérieur : son coefficient U passe de 0,407 à 0,096 W/(m²·K).<br/><br/>On prend 2 700 DJU pour la saison, une énergie à 0,05 € par kWh et un coût de travaux de 150 € par mètre carré. On suppose que chaque kWh perdu en moins est un kWh acheté en moins.<br/><br/><strong>1. De combien les pertes de la façade baissent-elles, en W/K ?<br/>2. Calcule l\'énergie économisée par an.<br/>3. Calcule le temps de retour des travaux. Que faut-il en penser ?</strong>',
      correction: [
        '<strong>1.</strong> Baisse des pertes pour 1 °C d\'écart :$$(0{,}407 - 0{,}096) \\times 1366 = 425\\ \\text{W/K}$$',
        '<strong>2.</strong> Énergie économisée :$$\\begin{aligned} E &= \\dfrac{24 \\times 2700 \\times 425}{1000} \\\\[8pt] E &= 27540\\ \\text{kWh} \\end{aligned}$$',
        '<strong>3.</strong> Économie annuelle :$$27540 \\times 0{,}05 = 1377\\ \\text{euros}$$Coût des travaux :$$150 \\times 1366 = 204900\\ \\text{euros}$$Temps de retour :$$\\dfrac{204900}{1377} = 149\\ \\text{ans}$$L\'économie d\'énergie seule ne rembourse pas ces travaux. D\'autres raisons peuvent les justifier : une façade à refaire, le confort d\'été, la baisse des émissions de gaz à effet de serre ou l\'arrivée d\'aides.'
      ]
    },
    {
      titre: 'Des travaux sans effet ?',
      type: 'libre',
      source: null,
      enonce: 'Une commune a changé les fenêtres d\'une salle des fêtes. Avant les travaux, le chauffage consommait 48 000 kWh pour un hiver de 2 000 DJU. Après les travaux, il consomme 46 000 kWh pour un hiver de 2 500 DJU.<br/><br/>Une élue déclare que les travaux ont fait gagner 4 % seulement.<br/><br/><strong>1. Comment l\'élue a-t-elle trouvé 4 % ?<br/>2. Calcule la consommation par DJU, avant et après les travaux.<br/>3. Quel est le vrai gain ? Quelles autres vérifications proposes-tu ?</strong>',
      correction: [
        '<strong>1.</strong> Elle a comparé les deux consommations sans tenir compte du climat :$$\\dfrac{48000 - 46000}{48000} \\times 100 = 4\\ \\%$$',
        '<strong>2.</strong> Consommation par DJU :$$\\begin{aligned} \\text{Avant} &: \\dfrac{48000}{2000} = 24\\ \\text{kWh} \\\\[8pt] \\text{Après} &: \\dfrac{46000}{2500} = 18{,}4\\ \\text{kWh} \\end{aligned}$$',
        '<strong>3.</strong> À climat égal, le gain est de :$$\\dfrac{24 - 18{,}4}{24} \\times 100 = 23\\ \\%$$Le second hiver était bien plus froid : sans les travaux, la salle aurait consommé 24 × 2 500 = 60 000 kWh.<br/><br/>Il faut aussi vérifier que la salle a été utilisée autant d\'heures, avec les mêmes températures.'
      ]
    }
  ],

  probleme: {
    context: 'Un bureau indépendant a un coefficient $GV$ de 122,7 W/K. Le propriétaire veut isoler la toiture et changer les vitres, pour descendre à 85 W/K. Les travaux coûtent 3 500 €.<br/><br/>La station météo voisine donne 1 750 DJU en année moyenne. La chaudière au gaz a un rendement de 90 %, et le gaz coûte 0,10 € par kWh.',
    tasks: [
      'Calculer le besoin annuel de chauffage avant, puis après les travaux.',
      'Calculer l\'énergie utile économisée, en kWh et en pourcentage.',
      'Calculer le gaz et l\'argent économisés chaque année, puis le temps de retour.',
      'L\'hiver qui suit les travaux compte 1 925 DJU et la chaudière consomme 4 363 kWh. Calculer ce qu\'elle aurait consommé sans les travaux, puis conclure.'
    ],
    solutions: [
      'Avant les travaux :$$\\dfrac{24 \\times 1750 \\times 122{,}7}{1000} = 5153\\ \\text{kWh}$$Après les travaux :$$\\dfrac{24 \\times 1750 \\times 85}{1000} = 3570\\ \\text{kWh}$$',
      'Énergie utile économisée :$$5153 - 3570 = 1583\\ \\text{kWh}$$En pourcentage :$$\\dfrac{1583}{5153} \\times 100 = 30{,}7\\ \\%$$',
      'Gaz économisé :$$\\dfrac{1583}{0{,}90} = 1759\\ \\text{kWh}$$Argent économisé :$$1759 \\times 0{,}10 = 176\\ \\text{euros}$$Temps de retour, au prix actuel du gaz :$$\\dfrac{3500}{176} = 20\\ \\text{ans}$$',
      'Sans les travaux, pour 1 925 DJU :$$\\begin{aligned} E &= \\dfrac{24 \\times 1925 \\times 122{,}7}{1000} = 5669\\ \\text{kWh} \\\\[8pt] E_{\\text{conso}} &= \\dfrac{5669}{0{,}90} = 6299\\ \\text{kWh} \\end{aligned}$$La chaudière a consommé 4 363 kWh, soit 31 % de moins. Le gain prévu est bien obtenu, malgré un hiver plus froid que la moyenne.'
    ],
    finalAnswer: 'Les travaux réduisent le besoin de chauffage de 30,7 %, soit environ 1 760 kWh de gaz et 176 € par an. Ils sont remboursés en 20 ans environ. La consommation du premier hiver confirme le calcul, une fois le climat pris en compte.'
  }
});
