/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-convection-rayonnement.js
   Physique-chimie : convection et rayonnement
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-convection-rayonnement',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Convection et rayonnement',
  subtitle: 'Loi de Newton, corps noir, lois de Stefan et de Wien, échanges d\'une surface',
  keywords: ['Transfert thermique', 'Convection', 'Rayonnement', 'Corps noir', 'Émissivité', 'Loi de Stefan', 'Loi de Wien'],

  cours: {
    intro: 'Un radiateur mural chauffe l\'air qui le touche. Il chauffe aussi, directement, la main tendue à un mètre devant lui. Un plafond rayonnant fait surtout la seconde chose, et une batterie de CTA surtout la première.<br/><br/>Savoir séparer ces deux échanges permet de dimensionner un émetteur, de comprendre une paroi ensoleillée et de réduire les pertes d\'un ballon.',
    principe: 'La chaleur passe toujours spontanément du corps chaud au corps froid, de trois façons.<br/><br/><strong>Conduction.</strong> L\'agitation thermique se transmet de proche en proche dans la matière, sans déplacement d\'ensemble. Exemple : la chaleur qui traverse un mur.<br/><br/><strong>Convection.</strong> Un fluide en mouvement transporte la chaleur. Elle est naturelle si le fluide bouge parce qu\'il est chauffé, donc plus léger. Elle est forcée si un ventilateur ou une pompe l\'entraîne : l\'échange est alors plus intense.<br/><br/><strong>Rayonnement.</strong> Toute surface émet des ondes électromagnétiques, même dans le vide. Plus elle est chaude, plus elle émet, et plus la longueur d\'onde de son émission est courte. À la température d\'un local, ce rayonnement est infrarouge, donc invisible.<br/><br/>Une surface reçoit aussi le rayonnement de ce qui l\'entoure. C\'est la différence entre l\'émis et l\'absorbé qui compte dans un bilan.',
    diagram: {
      title: 'Les deux échanges d\'une surface chaude',
      svg: `
        <svg viewBox="0 0 360 246" role="img" aria-labelledby="cr-t cr-d">
          <title id="cr-t">Convection et rayonnement devant un panneau chaud</title>
          <desc id="cr-d">À gauche, un panneau vertical chaud. L'air monte le long du panneau : c'est la convection. Des ondes partent du panneau vers les parois froides, à droite : c'est le rayonnement.</desc>
          <path class="trait" d="M28 44H42V200H28Z"/>
          <path class="trait-doux" d="M322 30V200M322 40L332 30M322 64L332 54M322 88L332 78M322 112L332 102M322 136L332 126M322 160L332 150M322 184L332 174"/>
          <path class="froid" d="M150 196H70Q58 196 58 184V152"/>
          <path class="chaud" d="M58 152V56M53 64L58 55L63 64"/>
          <path class="chaud" d="M80 100q8 -14 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0H302M294 95L303 100L294 105"/>
          <path class="chaud" d="M80 140q8 -14 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0H302M294 135L303 140L294 145"/>
          <text class="accent" x="72" y="36" font-size="14">Convection</text>
          <text class="texte-doux" x="72" y="53" font-size="13">l'air chaud monte</text>
          <text class="accent" x="190" y="84" font-size="14" text-anchor="middle">Rayonnement</text>
          <text class="texte-doux" x="158" y="200" font-size="13">air plus frais</text>
          <text class="texte" x="10" y="220" font-size="13">Panneau chaud</text>
          <text class="texte-doux" x="10" y="237" font-size="13">température θp</text>
          <text class="texte" x="350" y="220" font-size="13" text-anchor="end">Parois du local</text>
        </svg>`,
      caption: 'Un panneau chaud cède de la chaleur à l\'air par convection et aux parois du local par rayonnement.'
    },
    definitions: [
      { term: 'Flux thermique $\\Phi$', def: 'Énergie thermique échangée par seconde, en watts (W). Rapporté à 1 m² de surface, on parle de flux surfacique, en W/m².' },
      { term: 'Coefficient d\'échange $h$', def: 'Flux échangé par convection pour 1 m² de surface et 1 °C d\'écart avec le fluide, en W/(m²·K). Quelques unités dans l\'air calme, plusieurs dizaines dans l\'air soufflé, bien plus dans l\'eau en mouvement.' },
      { term: 'Corps noir', def: 'Modèle d\'un corps qui absorbe tout le rayonnement reçu. À une température donnée, aucun corps n\'émet plus que lui.' },
      { term: 'Émissivité $\\varepsilon$', def: 'Rapport entre le flux émis par une surface et celui d\'un corps noir à la même température. Elle est comprise entre 0 et 1, sans unité : environ 0,9 pour une peinture ordinaire, moins de 0,1 pour un métal poli.' },
      { term: 'Corps gris', def: 'Modèle d\'une surface réelle dont l\'émissivité est la même pour toutes les longueurs d\'onde.' },
      { term: 'Fenêtre spectrale', def: 'Domaine de longueurs d\'onde qu\'un matériau laisse passer. Le verre laisse passer la lumière visible, mais absorbe l\'infrarouge émis par les surfaces d\'un local.' }
    ],
    formulas: [
      { tex: '\\Phi = h \\times S \\times (\\theta_{\\text{p}} - \\theta_{\\text{f}})', legende: 'Loi de Newton, pour la convection<br/>$\\Phi$ : flux cédé par la paroi au fluide (W)<br/>$h$ : coefficient d\'échange (W/(m²·K))<br/>$S$ : surface d\'échange (m²)<br/>$\\theta_{\\text{p}}$, $\\theta_{\\text{f}}$ : températures de la paroi et du fluide (°C)' },
      { tex: 'M = \\varepsilon \\times \\sigma \\times T^4', legende: 'Loi de Stefan, pour un corps gris<br/>$M$ : flux émis par 1 m² de surface (W/m²)<br/>$\\varepsilon$ : émissivité, égale à 1 pour un corps noir<br/>$\\sigma = 5{,}67 \\times 10^{-8}\\ \\text{W/(m}^2\\text{·K}^4\\text{)}$<br/>$T$ : température absolue (K), avec $T = \\theta + 273$' },
      { tex: '\\Phi = \\varepsilon \\times \\sigma \\times S \\times (T_{\\text{p}}^4 - T_{\\text{e}}^4)', legende: 'Bilan de rayonnement d\'une surface entourée de parois beaucoup plus grandes<br/>$\\Phi$ : flux net cédé par la surface (W)<br/>$T_{\\text{p}}$, $T_{\\text{e}}$ : températures absolues de la surface et des parois qui l\'entourent (K)' },
      { tex: '\\lambda_{\\text{max}} = \\dfrac{2898}{T}', legende: 'Loi de Wien<br/>$\\lambda_{\\text{max}}$ : longueur d\'onde où l\'émission est maximale (µm)<br/>$T$ : température absolue de la surface (K)' }
    ],
    method: {
      title: 'Faire le bilan des échanges d\'une surface',
      steps: [
        'Relever la surface, sa température, celle de l\'air et celle des parois qui l\'entourent.',
        'Calculer le flux de convection avec la loi de Newton. Un écart de température a la même valeur en °C et en K.',
        'Convertir les températures en kelvins, puis calculer le flux net de rayonnement.',
        'Additionner les deux flux en respectant leur sens : positif si la surface cède de la chaleur.',
        'Vérifier le signe et l\'ordre de grandeur, en W/m².'
      ]
    },
    example: {
      statement: 'Un panneau chauffant mural a une face avant de 2 m², à 55 °C, d\'émissivité 0,90. Son dos est isolé. L\'air et les parois du local sont à 20 °C. Le coefficient d\'échange par convection vaut 5 W/(m²·K).<br/><br/>Calculer le flux total cédé au local et la part du rayonnement.',
      steps: [
        'Flux de convection :$$\\begin{aligned} \\Phi_{\\text{c}} &= h \\times S \\times (\\theta_{\\text{p}} - \\theta_{\\text{f}}) \\\\[4pt] \\Phi_{\\text{c}} &= 5 \\times 2 \\times (55 - 20) \\\\[4pt] \\Phi_{\\text{c}} &= 350\\ \\text{W} \\end{aligned}$$',
        'Températures absolues :$$\\begin{aligned} T_{\\text{p}} &= 55 + 273 = 328\\ \\text{K} \\\\[4pt] T_{\\text{e}} &= 20 + 273 = 293\\ \\text{K} \\end{aligned}$$',
        'Écart des puissances quatrièmes :$$328^4 - 293^4 = 4{,}204 \\times 10^{9}\\ \\text{K}^4$$',
        'Flux net de rayonnement :$$\\begin{aligned} \\Phi_{\\text{r}} &= \\varepsilon \\times \\sigma \\times S \\times (T_{\\text{p}}^4 - T_{\\text{e}}^4) \\\\[4pt] \\Phi_{\\text{r}} &= 0{,}90 \\times 5{,}67 \\times 10^{-8} \\\\ &\\quad \\times 2 \\times 4{,}204 \\times 10^{9} \\\\[4pt] \\Phi_{\\text{r}} &= 429\\ \\text{W} \\end{aligned}$$',
        'Flux total :$$350 + 429 = 779\\ \\text{W}$$'
      ],
      answer: 'Le panneau cède environ 780 W au local, dont 55 % par rayonnement.'
    },
    piege: '<strong>Laisser les températures en °C dans la loi de Stefan.</strong> Dans l\'exemple, on trouverait moins de 1 W de rayonnement au lieu de 429 W.<br/><br/>La puissance quatrième porte sur la température absolue, en kelvins. Attention aussi à l\'ordre des opérations : $T_{\\text{p}}^4 - T_{\\text{e}}^4$ n\'est pas égal à $(T_{\\text{p}} - T_{\\text{e}})^4$.',
    recap: [
      'La convection demande un fluide en mouvement ; le rayonnement traverse aussi le vide.',
      'Le flux de convection est proportionnel à l\'écart de température entre la paroi et le fluide.',
      'Le flux émis par rayonnement augmente comme la puissance quatrième de la température absolue.',
      'Plus un corps est chaud, plus la longueur d\'onde de son émission maximale est courte.',
      'Une surface métallique polie émet peu : on s\'en sert pour limiter les pertes par rayonnement.'
    ]
  },

  quiz: [
    {
      q: 'Quel mode de transfert permet au Soleil de chauffer un capteur solaire ?',
      options: ['La conduction', 'La convection naturelle', 'La convection forcée', 'Le rayonnement'],
      answer: 3,
      correction: 'Il n\'y a pas de matière entre le Soleil et l\'atmosphère : seul le rayonnement traverse le vide. La convection intervient ensuite, quand l\'air refroidit le capteur.'
    },
    {
      q: 'Une surface passe de 300 K à 600 K. Par combien le flux qu\'elle émet est-il multiplié ?',
      options: ['Par 2', 'Par 16', 'Par 8', 'Par 4'],
      answer: 1,
      correction: 'Le flux émis suit $T^4$. La température absolue est doublée, donc le flux est multiplié par $2^4 = 16$. Multiplier par 2 supposerait une loi proportionnelle à la température.'
    },
    {
      q: 'Une façade de 10 m² est à 4 °C et l\'air extérieur à -2 °C. Avec $h = 20\\ \\text{W/(m}^2\\text{·K)}$, quel flux cède-t-elle par convection ?',
      options: ['400 W', '800 W', '1 200 W', '120 W'],
      answer: 2,
      correction: 'L\'écart de température est de 6 °C :$$\\Phi = 20 \\times 10 \\times (4 - (-2)) = 1200\\ \\text{W}$$Un écart de 2 °C, qui donne 400 W, vient d\'une faute de signe sur la température négative.'
    },
    {
      q: 'Pourquoi un ventilo-convecteur chauffe-t-il plus qu\'un radiateur de même surface et de même température ?',
      options: [
        'Le ventilateur augmente le coefficient d\'échange avec l\'air',
        'Le ventilateur augmente le rayonnement émis par la batterie',
        'Le ventilateur augmente la température de l\'eau qui entre',
        'Le ventilateur augmente la conductivité de l\'aluminium'
      ],
      answer: 0,
      correction: 'L\'air mis en mouvement renouvelle plus vite la couche d\'air au contact des ailettes : $h$ augmente, donc le flux aussi. Le rayonnement ne dépend pas de la vitesse de l\'air.'
    },
    {
      q: 'Le Soleil se comporte comme un corps noir à 5 800 K. Où se trouve le maximum de son émission ?',
      options: ['Vers 0,05 µm', 'Vers 0,5 µm', 'Vers 2 µm', 'Vers 10 µm'],
      answer: 1,
      correction: 'Loi de Wien :$$\\lambda_{\\text{max}} = \\dfrac{2898}{5800} = 0{,}5\\ \\mathrm{\\mu}\\text{m}$$Cette longueur d\'onde est dans le visible. 10 µm correspond à une surface proche de 20 °C.'
    },
    {
      q: 'Un ballon d\'eau chaude nu est recouvert d\'une feuille d\'aluminium poli, à la même température. Que devient son rayonnement ?',
      options: [
        'Il augmente, car un métal conduit bien la chaleur',
        'Il ne change pas, car la température est la même',
        'Il diminue, car l\'émissivité de la surface baisse',
        'Il s\'annule, car un métal n\'émet aucune onde'
      ],
      answer: 2,
      correction: 'À température égale, le flux émis est proportionnel à l\'émissivité : elle passe d\'environ 0,9 à moins de 0,1. Il ne devient pas nul. La bonne conduction du métal joue sur un autre mode de transfert.'
    },
    {
      q: 'Pourquoi une véranda vitrée s\'échauffe-t-elle au soleil ?',
      options: [
        'Le verre laisse passer le visible et bloque l\'infrarouge des surfaces',
        'Le verre concentre les rayons du Soleil comme le ferait une loupe',
        'Le verre laisse passer l\'infrarouge et bloque la lumière visible',
        'Le verre produit de la chaleur au contact de la lumière visible'
      ],
      answer: 0,
      correction: 'La lumière traverse le verre et chauffe le sol. Le sol émet dans l\'infrarouge, vers 10 µm, que le verre absorbe. L\'air chaud est en plus enfermé, ce qui limite la convection vers l\'extérieur.'
    },
    {
      q: 'Dans un bureau à 20 °C, une personne assise près d\'une grande vitre froide a froid. Quelle est la cause principale, sans courant d\'air ?',
      options: [
        'Elle reçoit de la vitre un rayonnement froid',
        'Elle perd plus de chaleur par conduction dans l\'air',
        'Elle reçoit moins de vapeur d\'eau que dans la pièce',
        'Elle rayonne vers la vitre plus qu\'elle n\'en reçoit'
      ],
      answer: 3,
      correction: 'La peau émet vers la vitre et reçoit peu en retour : le bilan est une perte. Le froid ne rayonne pas ; toute surface émet de la chaleur, mais une surface froide en émet moins.'
    },
    {
      q: 'Dans la loi de Stefan, quelle valeur faut-il utiliser pour une surface à 27 °C ?',
      options: ['27', '246', '300', '327'],
      answer: 2,
      correction: 'La température absolue vaut $27 + 273 = 300\\ \\text{K}$. Soustraire au lieu d\'ajouter donne 246, une valeur qui correspond à un froid polaire.'
    },
    {
      q: 'Un four passe de 500 °C à 900 °C. Comment évolue la longueur d\'onde du maximum d\'émission ?',
      options: [
        'Elle augmente avec la température',
        'Elle diminue quand la température monte',
        'Elle reste fixe, seul le flux augmente',
        'Elle dépend de la surface du four seule'
      ],
      answer: 1,
      correction: '$\\lambda_{\\text{max}}$ est inversement proportionnelle à $T$. L\'émission se rapproche du visible : c\'est pourquoi l\'intérieur du four rougeoie de plus en plus nettement.'
    }
  ],

  exercices: [
    {
      titre: 'Flux échangé par convection',
      source: null,
      generate() {
        const cas = pick([
          { s: 'Une thermicienne étudie la façade d\'un immeuble un soir d\'hiver.', o: 'La façade', L: [80, 200, 0], h: [20, 28], tp: [1, 5], tf: [-9, -2] },
          { s: 'Un apprenti contrôle un ballon d\'eau chaude mal isolé dans une chaufferie.', o: 'L\'enveloppe du ballon', L: [3, 8, 1], h: [5, 9], tp: [34, 48], tf: [16, 22] },
          { s: 'Une technicienne vérifie la porte d\'une chambre froide, vue depuis l\'intérieur.', o: 'La face intérieure de la porte', L: [3, 6, 1], h: [8, 14], tp: [-14, -8], tf: [-24, -20] }
        ]);
        const S = randFloat(...cas.L), h = rand(...cas.h), tp = rand(...cas.tp), tf = rand(...cas.tf);
        const phi = Math.round(h * S * (tp - tf));
        const par = t => t < 0 ? `(${t})` : `${t}`;
        const dec = cas.L[2];
        return {
          statement: `${cas.s} ${cas.o} mesure ${nb(S, dec)} m². Un thermomètre de contact indique ${tp} °C sur cette surface, et l'air à proximité est à ${tf} °C.<br/><br/>Dans ces conditions, le coefficient d'échange par convection vaut ${h} W/(m²·K).<br/><br/><strong>Quel flux la surface cède-t-elle à l'air par convection, en W, arrondi à l'unité ?</strong>`,
          answer: phi, tolerance: Math.max(1, 0.01 * phi), unit: 'W',
          pieges: [h * (tp - tf), h * S * (tp + tf), h * S * tp],
          hint: 'Commence par l\'écart de température entre la surface et l\'air. Attention au signe des températures négatives.',
          solution: [
            `Écart de température :$$${par(tp)} - ${par(tf)} = ${tp - tf}\\ \\text{°C}$$`,
            `Loi de Newton :$$\\begin{aligned} \\Phi &= h \\times S \\times (\\theta_{\\text{p}} - \\theta_{\\text{f}}) \\\\[4pt] \\Phi &= ${h} \\times ${fr(S, dec)} \\times ${tp - tf} \\\\[4pt] \\Phi &= ${phi}\\ \\text{W} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Choisir la caméra d\'un contrôle thermique',
      source: null,
      generate() {
        const cas = pick([
          { t: 'un radiateur à eau chaude', th: [45, 70] },
          { t: 'un conduit de fumées', th: [110, 190] },
          { t: 'la plaque d\'un panneau rayonnant électrique', th: [200, 320] },
          { t: 'la porte d\'un four industriel', th: [80, 140] }
        ]);
        const th = rand(cas.th[0], cas.th[1]), T = th + 273;
        const l = parseFloat((2898 / T).toFixed(2));
        return {
          statement: `Sofiane doit contrôler ${cas.t} avec une caméra thermique. La surface est à ${th} °C. La notice de la caméra demande de vérifier que le maximum de l'émission se trouve dans la plage de mesure de l'appareil.<br/><br/>La loi de Wien donne ce maximum : $\\lambda_{\\text{max}} = \\dfrac{2898}{T}$, avec la longueur d'onde en µm et la température absolue en K.<br/><br/><strong>Quelle est la longueur d'onde du maximum d'émission, en µm, arrondie au centième ?</strong>`,
          answer: l, tolerance: 0.02, unit: 'µm',
          pieges: [2898 / th, T / 2898, 2898 / (273 - th)],
          hint: 'La loi de Wien utilise la température absolue. Convertis d\'abord les degrés Celsius en kelvins.',
          solution: [
            `Température absolue :$$T = ${th} + 273 = ${T}\\ \\text{K}$$`,
            `Loi de Wien :$$\\lambda_{\\text{max}} = \\dfrac{2898}{${T}} = ${fr(l, 2)}\\ \\mathrm{\\mu}\\text{m}$$`,
            'Cette longueur d\'onde est dans l\'infrarouge : l\'œil ne voit pas ce rayonnement.'
          ]
        };
      }
    },
    {
      titre: 'Flux rayonné par un émetteur',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Le plafond rayonnant d\'une salle de classe', S: [15, 40], tp: [32, 40], te: [18, 21] },
          { t: 'Le panneau rayonnant suspendu d\'un atelier', S: [6, 14], tp: [60, 90], te: [13, 17] },
          { t: 'Le mur chauffant d\'un cabinet médical', S: [5, 10], tp: [33, 42], te: [19, 22] }
        ]);
        const S = rand(...cas.S), tp = rand(...cas.tp), te = rand(...cas.te), e = pick([0.85, 0.88, 0.9, 0.92]);
        const Tp = tp + 273, Te = te + 273;
        const d = parseFloat(((Tp ** 4 - Te ** 4) / 1e9).toFixed(3));
        const phi = Math.round(e * 56.7 * S * d);
        return {
          statement: `${cas.t} a une surface de ${S} m² et une émissivité de ${nb(e, 2)}. Sa surface est à ${tp} °C. Les parois et les meubles du local, bien plus étendus, sont en moyenne à ${te} °C.<br/><br/>Le bureau d'études veut comparer la part du rayonnement à celle de la convection. On prend $\\sigma = 5{,}67 \\times 10^{-8}\\ \\text{W/(m}^2\\text{·K}^4\\text{)}$.<br/><br/><strong>Quel flux net l'émetteur cède-t-il par rayonnement, en W, arrondi à l'unité ?</strong>`,
          answer: phi, tolerance: Math.max(2, 0.01 * phi), unit: 'W',
          pieges: [e * 5.67e-8 * S * (tp ** 4 - te ** 4), 56.7 * S * d, e * 5.67e-8 * S * (Tp - Te) ** 4, e * 5.67e-8 * S * Tp ** 4],
          hint: 'Passe les deux températures en kelvins. Élève chacune à la puissance quatre avant de faire la différence.',
          solution: [
            `Températures absolues :$$\\begin{aligned} T_{\\text{p}} &= ${tp} + 273 = ${Tp}\\ \\text{K} \\\\[4pt] T_{\\text{e}} &= ${te} + 273 = ${Te}\\ \\text{K} \\end{aligned}$$`,
            `Écart des puissances quatrièmes :$$${Tp}^4 - ${Te}^4 = ${fr(d, 3)} \\times 10^{9}\\ \\text{K}^4$$`,
            `Flux net de rayonnement :$$\\begin{aligned} \\Phi &= \\varepsilon \\times \\sigma \\times S \\times (T_{\\text{p}}^4 - T_{\\text{e}}^4) \\\\[4pt] \\Phi &= ${fr(e, 2)} \\times 5{,}67 \\times 10^{-8} \\\\ &\\quad \\times ${S} \\times ${fr(d, 3)} \\times 10^{9} \\\\[4pt] \\Phi &= ${phi}\\ \\text{W} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Résistances superficielles d\'une paroi',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2019',
      enonce: 'Un bureau d\'études estime les pertes par les parois verticales d\'un hôtel de ville. Leur surface totale est de 1 056 m². L\'isolant a une épaisseur de 16 cm et une conductivité thermique de 0,032 W/(m·K).<br/><br/>Les échanges par convection et par rayonnement sur les deux faces sont pris en compte par deux résistances superficielles : 0,13 m²·K/W à l\'intérieur et 0,04 m²·K/W à l\'extérieur. Il fait 20 °C dans les bureaux et -4 °C dehors.<br/><br/><strong>1. Cite et décris les trois modes de transfert thermique.<br/>2. Calcule la résistance thermique de 1 m² de paroi, puis le flux total perdu, en kW.<br/>3. Calcule la température de la face intérieure des parois.</strong>',
      correction: [
        '<strong>1.</strong> Conduction : l\'agitation thermique se transmet de proche en proche dans la matière.<br/><br/>Convection : un fluide en mouvement transporte la chaleur.<br/><br/>Rayonnement : une surface émet et absorbe des ondes électromagnétiques, même à travers le vide.',
        '<strong>2.</strong> Résistance thermique de 1 m² de paroi :$$\\begin{aligned} R &= r_{\\text{si}} + \\dfrac{e}{\\lambda} + r_{\\text{se}} \\\\[8pt] R &= 0{,}13 + \\dfrac{0{,}16}{0{,}032} + 0{,}04 \\\\[8pt] R &= 5{,}17\\ \\text{m}^2\\text{·K/W} \\end{aligned}$$',
        'Flux total perdu :$$\\begin{aligned} \\Phi &= \\dfrac{S \\times (\\theta_{\\text{i}} - \\theta_{\\text{e}})}{R} \\\\[8pt] \\Phi &= \\dfrac{1056 \\times (20 - (-4))}{5{,}17} \\\\[8pt] \\Phi &= 4902\\ \\text{W} \\approx 4{,}9\\ \\text{kW} \\end{aligned}$$',
        '<strong>3.</strong> Flux à travers 1 m² :$$\\varphi = \\dfrac{24}{5{,}17} = 4{,}64\\ \\text{W/m}^2$$Ce flux passe de l\'air à la paroi à travers la résistance superficielle intérieure :$$\\begin{aligned} \\theta_{\\text{si}} &= 20 - 4{,}64 \\times 0{,}13 \\\\[4pt] \\theta_{\\text{si}} &= 19{,}4\\ \\text{°C} \\end{aligned}$$La paroi est presque à la température de l\'air : l\'isolation évite l\'effet de paroi froide.'
      ]
    },
    {
      titre: 'Rendement de capteurs solaires',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2019',
      enonce: 'Trois panneaux solaires thermiques préparent l\'eau chaude d\'un bâtiment public. Chacun a une surface utile de 1,8 m². À midi, ils reçoivent un rayonnement solaire de 700 W/m². Dans le même temps, l\'eau glycolée qui les traverse reçoit une puissance de 2,31 kW.<br/><br/><strong>1. Calcule la puissance solaire reçue par les trois panneaux.<br/>2. Calcule leur rendement.<br/>3. Par quels modes de transfert le reste de la puissance est-il perdu ? Comment la vitre et la surface de l\'absorbeur limitent-elles ces pertes ?</strong>',
      correction: [
        '<strong>1.</strong> Puissance solaire reçue :$$700 \\times 3 \\times 1{,}8 = 3780\\ \\text{W} = 3{,}78\\ \\text{kW}$$',
        '<strong>2.</strong> Rendement :$$\\eta = \\dfrac{2{,}31}{3{,}78} = 0{,}61 = 61\\ \\%$$',
        '<strong>3.</strong> Une partie du rayonnement est réfléchie par la vitre. Le capteur, plus chaud que l\'air, perd aussi de la chaleur par convection et par rayonnement, et un peu par conduction à travers l\'isolant du dos.<br/><br/>La vitre arrête l\'air extérieur et absorbe l\'infrarouge émis par l\'absorbeur. Un revêtement sélectif absorbe bien la lumière du Soleil, mais a une faible émissivité dans l\'infrarouge.'
      ]
    },
    {
      titre: 'Reconnaître une source à son spectre',
      type: 'libre',
      source: null,
      enonce: 'Une étudiante a placé sur une échelle les longueurs d\'onde du maximum d\'émission de trois sources : A à 0,50 µm, B à 1,07 µm et C à 8,8 µm. Elle a oublié de noter leur nom. Il s\'agit d\'un radiateur à 55 °C, du Soleil (5 800 K) et d\'un filament de lampe à incandescence (2 700 K).<br/><br/><strong>1. Attribue son nom à chaque source, avec un calcul pour chacune.<br/>2. Dans quel domaine se trouve chaque maximum ?<br/>3. Pourquoi la lampe à incandescence éclaire-t-elle avec un mauvais rendement ?</strong>',
      figure: {
        svg: `
          <svg viewBox="0 0 360 170" role="img" aria-labelledby="cr-s-t cr-s-d">
            <title id="cr-s-t">Échelle des longueurs d'onde</title>
            <desc id="cr-s-d">Échelle de 0,1 à 100 micromètres. L'ultraviolet va jusqu'à 0,38 micromètre, le visible jusqu'à 0,78 micromètre, puis vient l'infrarouge. Le point A est à 0,50, le point B à 1,07 et le point C à 8,8 micromètres.</desc>
            <path class="axe" d="M30 100H340M332 96L341 100L332 104M30 95V105M130 95V105M230 95V105M330 95V105"/>
            <path class="pointille" d="M88 30V100M119 30V100"/>
            <circle class="point" cx="100" cy="100" r="4.500"/>
            <circle class="point" cx="133" cy="100" r="4.500"/>
            <circle class="point" cx="224" cy="100" r="4.500"/>
            <text class="accent" x="100" y="86" font-size="14" text-anchor="middle">A</text>
            <text class="accent" x="135" y="86" font-size="14" text-anchor="middle">B</text>
            <text class="accent" x="224" y="86" font-size="14" text-anchor="middle">C</text>
            <text class="texte" x="82" y="46" font-size="13" text-anchor="end">Ultraviolet</text>
            <text class="texte" x="103" y="22" font-size="13" text-anchor="middle">Visible</text>
            <text class="texte" x="230" y="46" font-size="13" text-anchor="middle">Infrarouge</text>
            <text class="texte" x="30" y="124" font-size="13" text-anchor="middle">0,1</text>
            <text class="texte" x="130" y="124" font-size="13" text-anchor="middle">1</text>
            <text class="texte" x="230" y="124" font-size="13" text-anchor="middle">10</text>
            <text class="texte" x="330" y="124" font-size="13" text-anchor="middle">100</text>
            <text class="texte-doux" x="340" y="152" font-size="13" text-anchor="end">Longueur d'onde (µm)</text>
          </svg>`,
        caption: 'Échelle des longueurs d\'onde : chaque graduation vaut dix fois la précédente.'
      },
      correction: [
        '<strong>1.</strong> Soleil :$$\\lambda_{\\text{max}} = \\dfrac{2898}{5800} = 0{,}50\\ \\mathrm{\\mu}\\text{m}$$C\'est la source A.',
        'Filament :$$\\lambda_{\\text{max}} = \\dfrac{2898}{2700} = 1{,}07\\ \\mathrm{\\mu}\\text{m}$$C\'est la source B.',
        'Radiateur, à $55 + 273 = 328\\ \\text{K}$ :$$\\lambda_{\\text{max}} = \\dfrac{2898}{328} = 8{,}8\\ \\mathrm{\\mu}\\text{m}$$C\'est la source C.',
        '<strong>2.</strong> Le maximum du Soleil est dans le visible. Ceux du filament et du radiateur sont dans l\'infrarouge.',
        '<strong>3.</strong> Le filament émet surtout dans l\'infrarouge : la plus grande part de l\'énergie électrique est rayonnée sous forme de chaleur, et une petite part seulement sous forme de lumière visible.'
      ]
    }
  ],

  probleme: {
    context: 'Un gestionnaire s\'inquiète de la chaleur dans des bureaux dont le mur sud, en béton brut foncé, est isolé par l\'intérieur. En mi-saison, le mur reçoit 600 W/m² de rayonnement solaire et l\'air extérieur est à 10 °C.<br/><br/>Le béton foncé absorbe 70 % du rayonnement solaire. L\'isolation est assez épaisse pour négliger la chaleur qui entre dans le bâtiment. Les échanges de la façade avec l\'extérieur, par convection et par rayonnement, sont regroupés dans un seul coefficient de 15 W/(m²·K).',
    tasks: [
      'Calculer le flux solaire absorbé par 1 m² de façade.',
      'En régime établi, la façade cède à l\'extérieur tout ce qu\'elle absorbe. En déduire sa température.',
      'Reprendre le calcul avec une peinture claire, qui absorbe 30 % du rayonnement solaire.',
      'Calculer la longueur d\'onde du maximum d\'émission de la façade foncée. Expliquer pourquoi la peinture claire peut réfléchir la lumière du Soleil et émettre malgré tout beaucoup d\'infrarouge.'
    ],
    solutions: [
      'Flux absorbé :$$0{,}70 \\times 600 = 420\\ \\text{W/m}^2$$',
      'Bilan de 1 m² de façade :$$\\begin{aligned} 420 &= 15 \\times (\\theta_{\\text{p}} - 10) \\\\[4pt] \\theta_{\\text{p}} &= 10 + \\dfrac{420}{15} \\\\[8pt] \\theta_{\\text{p}} &= 38\\ \\text{°C} \\end{aligned}$$',
      'Flux absorbé :$$0{,}30 \\times 600 = 180\\ \\text{W/m}^2$$Température de la façade :$$\\theta_{\\text{p}} = 10 + \\dfrac{180}{15} = 22\\ \\text{°C}$$',
      'Température absolue de la façade foncée : $38 + 273 = 311\\ \\text{K}$.$$\\lambda_{\\text{max}} = \\dfrac{2898}{311} = 9{,}3\\ \\mathrm{\\mu}\\text{m}$$La façade émet donc dans l\'infrarouge, alors que le Soleil émet surtout autour du visible. Une peinture peut réfléchir le visible et avoir une émissivité élevée vers 9 µm : ses propriétés dépendent de la longueur d\'onde.'
    ],
    finalAnswer: 'La façade foncée atteint 38 °C, contre 22 °C avec une peinture claire. La peinture claire réduit l\'échauffement du mur ; l\'isolation et la protection des vitrages restent à étudier pour le confort des bureaux.'
  }
});
