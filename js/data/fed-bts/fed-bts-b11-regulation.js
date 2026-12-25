/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b11-regulation.js
   Génie climatique : régulation
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b11-regulation',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Régulation',
  subtitle: 'Boucle de régulation, tout ou rien et action proportionnelle',
  keywords: ['Boucle fermée', 'Consigne', 'Tout ou rien', 'Différentiel', 'Bande proportionnelle', 'Vanne trois voies', 'Intermittence'],

  cours: {
    intro: 'Dans une salle de classe, vingt-cinq élèves entrent, le soleil tourne, une fenêtre s\'ouvre. La température doit pourtant rester proche de 19 °C, sans que personne ne touche à un robinet.<br/><br/>C\'est le travail de la régulation. Le technicien la règle à la mise en service, puis lit ses graphes quand un occupant se plaint d\'avoir trop chaud ou trop froid.',
    principe: 'Réguler, c\'est maintenir une grandeur près d\'une valeur voulue, la <strong>consigne</strong>, malgré les perturbations.<br/><br/><strong>Boucle fermée.</strong> Un capteur mesure la grandeur. Le régulateur compare cette mesure à la consigne, puis commande un actionneur : vanne, volet, ventilateur, brûleur. L\'effet est mesuré à son tour, et le cycle recommence.<br/><br/><strong>Boucle ouverte.</strong> La commande ne tient pas compte du résultat. Une loi d\'eau seule en est un exemple : elle fixe la température de l\'eau selon la météo, sans savoir s\'il fait bon dans la pièce.<br/><br/>Deux façons de commander sont très courantes.<br/><br/><strong>Tout ou rien.</strong> L\'actionneur est en marche ou à l\'arrêt. Un <strong>différentiel</strong> sépare les deux seuils pour éviter des démarrages trop fréquents.<br/><br/><strong>Action proportionnelle.</strong> L\'ouverture de la vanne varie de 0 à 100 % selon l\'écart. La plage de température correspondante s\'appelle la <strong>bande proportionnelle</strong>. Plus elle est étroite, plus la réaction est forte.',
    diagram: {
      title: 'Une boucle fermée de chauffage',
      svg: `
        <svg viewBox="0 0 360 206" role="img" aria-labelledby="rg-t rg-d">
          <title id="rg-t">Schéma d'une boucle fermée de régulation</title>
          <desc id="rg-d">La consigne entre dans un comparateur avec un signe plus. L'écart va au régulateur, qui commande la vanne, qui agit sur le local. La température du local est mesurée par un capteur. Cette mesure revient au comparateur avec un signe moins. Les perturbations agissent sur le local.</desc>
          <path class="trait" d="M4 90H60M53 85.500L60 90L53 94.500"/>
          <path class="trait" d="M60 90A10 10 0 1 0 80 90A10 10 0 1 0 60 90M63 83L77 97M77 83L63 97"/>
          <path class="trait" d="M80 90H96M89 85.500L96 90L89 94.500"/>
          <rect class="trait-doux" x="96" y="70" width="78" height="40" rx="3" fill="none"/>
          <path class="trait" d="M174 90H194M187 85.500L194 90L187 94.500"/>
          <rect class="trait-doux" x="194" y="70" width="48" height="40" rx="3" fill="none"/>
          <path class="trait" d="M242 90H262M255 85.500L262 90L255 94.500"/>
          <rect class="trait-doux" x="262" y="70" width="48" height="40" rx="3" fill="none"/>
          <path class="trait" d="M310 90H354M347 85.500L354 90L347 94.500"/>
          <path class="pointille" d="M286 40V63"/>
          <path class="trait" d="M281.500 63L286 70L290.500 63"/>
          <path class="froid" d="M330 90V174H226"/>
          <rect class="trait-doux" x="156" y="156" width="70" height="36" rx="3" fill="none"/>
          <path class="froid" d="M156 174H70V100M65.500 107L70 100L74.500 107"/>
          <text class="texte" x="2" y="76" font-size="13">Consigne</text>
          <text class="texte" x="46" y="106" font-size="13">+</text>
          <text class="texte" x="80" y="114" font-size="13">−</text>
          <text class="accent" x="70" y="56" font-size="13">Écart</text>
          <text class="texte" x="135" y="94" font-size="13" text-anchor="middle">Régulateur</text>
          <text class="texte" x="218" y="94" font-size="13" text-anchor="middle">Vanne</text>
          <text class="texte" x="286" y="94" font-size="13" text-anchor="middle">Local</text>
          <text class="texte" x="191" y="178" font-size="13" text-anchor="middle">Capteur</text>
          <text class="texte" x="80" y="164" font-size="13">Mesure</text>
          <text class="texte-doux" x="286" y="32" font-size="13" text-anchor="middle">Perturbations</text>
          <text class="texte" x="322" y="134" font-size="13" text-anchor="end">Température</text>
        </svg>`,
      caption: 'La mesure revient au comparateur : c\'est ce retour qui ferme la boucle.'
    },
    definitions: [
      { term: 'Grandeur réglée', def: 'Grandeur que l\'on veut maintenir : température d\'une pièce, taux de CO₂, pression d\'une gaine.' },
      { term: 'Consigne $W$', def: 'Valeur que l\'on veut obtenir pour la grandeur réglée.' },
      { term: 'Écart $\\varepsilon$', def: 'Différence entre la consigne et la mesure. En chauffage, un écart positif signifie qu\'il fait trop froid.' },
      { term: 'Différentiel', def: 'En tout ou rien, écart entre le seuil de marche et le seuil d\'arrêt. Trop petit, il provoque des courts cycles. Trop grand, il laisse la température varier.' },
      { term: 'Bande proportionnelle $BP$', def: 'Variation de la grandeur réglée qui fait passer l\'actionneur de 0 à 100 %. Pour une température, elle s\'exprime en kelvins. Elle est aussi notée $X_P$.' },
      { term: 'Écart permanent', def: 'Écart qui reste avec une action proportionnelle seule, une fois l\'installation stable. Une action intégrale (régulateur PI) le supprime peu à peu.' },
      { term: 'Intermittence', def: 'Abaissement de la consigne quand le bâtiment est vide. Une relance optimisée calcule l\'heure de redémarrage la plus tardive qui garantit le confort à l\'arrivée des occupants.' }
    ],
    formulas: [
      { tex: '\\varepsilon = W - \\theta', legende: '$\\varepsilon$ : écart (K)<br/>$W$ : consigne (°C)<br/>$\\theta$ : température mesurée (°C)' },
      { tex: 'Y = 50 + \\dfrac{100}{BP} \\times (W - \\theta)', legende: '$Y$ : ouverture de la vanne de chauffage (%), limitée entre 0 et 100<br/>$BP$ : bande proportionnelle (K)<br/>Formule valable si la consigne est au milieu de la bande : la vanne est alors à 50 % quand l\'écart est nul.' },
      { tex: '\\tau = \\dfrac{t_{\\text{marche}}}{t_{\\text{marche}} + t_{\\text{arrêt}}}', legende: '$\\tau$ : taux de marche en tout ou rien, sans unité ou en %<br/>$t_{\\text{marche}}$, $t_{\\text{arrêt}}$ : durées de marche et d\'arrêt d\'un cycle (min)' },
      { tex: 'x = \\dfrac{U}{10} \\times x_{\\text{max}}', legende: 'Capteur dont le signal de 0 à 10 V va de 0 à $x_{\\text{max}}$<br/>$U$ : tension du signal (V)<br/>$x$ : grandeur mesurée' }
    ],
    method: {
      title: 'Calculer l\'ouverture d\'une vanne avec une action proportionnelle',
      steps: [
        'Relever la consigne, la bande proportionnelle et la position de la consigne dans cette bande.',
        'Calculer les deux limites de la bande : la température de pleine ouverture et celle de fermeture.',
        'Tracer le graphe et vérifier son sens : en chauffage, la vanne s\'ouvre quand il fait plus froid.',
        'Calculer l\'écart, puis l\'ouverture.',
        'Si le calcul donne moins de 0 % ou plus de 100 %, garder 0 % ou 100 %.'
      ]
    },
    example: {
      statement: 'Une vanne à trois voies règle le départ d\'un circuit de chauffage. La consigne est de 60 °C. La bande proportionnelle est de 10 K, centrée sur la consigne. Le capteur mesure 58 °C.<br/><br/>Déterminer les limites de la bande, puis l\'ouverture de la vanne.',
      steps: [
        'La bande s\'étend de 5 K de chaque côté de la consigne :$$\\begin{aligned} 60 - 5 &= 55\\ \\text{°C} \\quad (100\\ \\%) \\\\[4pt] 60 + 5 &= 65\\ \\text{°C} \\quad (0\\ \\%) \\end{aligned}$$',
        'Écart :$$\\varepsilon = 60 - 58 = 2\\ \\text{K}$$',
        'Ouverture de la vanne :$$\\begin{aligned} Y &= 50 + \\dfrac{100}{10} \\times 2 \\\\[8pt] Y &= 70\\ \\% \\end{aligned}$$'
      ],
      answer: 'La vanne est ouverte à 70 %. L\'eau est un peu trop froide, donc la vanne s\'ouvre plus que sa position moyenne.'
    },
    piege: '<strong>Oublier où se trouve la consigne dans la bande.</strong> Si la consigne est au milieu, la vanne est à 50 % quand l\'écart est nul. Si elle est à une extrémité, la vanne est fermée quand l\'écart est nul. Lis toujours le graphe avant de calculer.<br/><br/>Autre piège : une bande exprimée en % se rapporte à l\'étendue de mesure du régulateur. Il faut la convertir en kelvins avant de la combiner avec un écart de température.',
    recap: [
      'Une boucle fermée mesure le résultat et corrige la commande ; une boucle ouverte ne le fait pas.',
      'En tout ou rien, le différentiel évite des démarrages trop fréquents.',
      'La bande proportionnelle est la variation qui fait passer la vanne de 0 à 100 %.',
      'Une bande trop étroite rend la régulation instable ; une bande trop large la rend molle et peu précise.',
      'Une action intégrale supprime l\'écart permanent d\'une action proportionnelle.'
    ]
  },

  quiz: [
    {
      q: 'Qu\'est-ce qui distingue une boucle fermée d\'une boucle ouverte ?',
      options: [
        'La boucle fermée utilise un actionneur électrique',
        'La boucle fermée fonctionne sans aucune consigne',
        'La boucle fermée mesure la grandeur qu\'elle règle',
        'La boucle fermée agit seulement en tout ou rien'
      ],
      answer: 2,
      correction: 'La mesure du résultat revient au régulateur, qui corrige sa commande. Une boucle ouverte peut aussi avoir une consigne et un actionneur électrique, mais elle ignore le résultat.'
    },
    {
      q: 'Un thermostat démarre le chauffage à 18,5 °C et l\'arrête à 19,5 °C. Quel est son différentiel ?',
      options: ['1 K', '19 K', '0,5 K', '38 K'],
      answer: 0,
      correction: 'Le différentiel est l\'écart entre les deux seuils : 19,5 − 18,5 = 1 K. La valeur 0,5 K est l\'écart entre la consigne, au milieu, et un seul des seuils.'
    },
    {
      q: 'On réduit fortement le différentiel d\'un thermostat qui commande une PAC. Quel est le risque ?',
      options: [
        'La température de la pièce varie beaucoup plus',
        'La consigne de la pièce change sans prévenir',
        'La PAC ne démarre plus, même quand il fait froid',
        'La PAC démarre et s\'arrête beaucoup trop souvent'
      ],
      answer: 3,
      correction: 'Les deux seuils sont si proches que la moindre variation déclenche un changement d\'état. La température est plus stable, mais le compresseur s\'use vite.'
    },
    {
      q: 'Une vanne de chauffage a une consigne de 40 °C et une bande proportionnelle de 8 K centrée sur la consigne. À partir de quelle température est-elle ouverte à 100 % ?',
      options: ['48 °C', '36 °C', '44 °C', '32 °C'],
      answer: 1,
      correction: 'La bande s\'étend de 4 K de chaque côté : de 36 à 44 °C. En chauffage, l\'ouverture totale correspond au côté froid, soit 36 °C. La réponse 32 °C retire toute la bande au lieu de la moitié.'
    },
    {
      q: 'Une régulation oscille : la vanne s\'ouvre et se ferme sans arrêt et la température ne se stabilise pas. Quel réglage essayer en premier ?',
      options: [
        'Élargir la bande proportionnelle',
        'Réduire la bande proportionnelle',
        'Augmenter la consigne de 2 °C',
        'Augmenter le débit de la pompe'
      ],
      answer: 0,
      correction: 'Une bande trop étroite fait réagir la vanne trop fort au moindre écart. L\'élargir calme la réaction. La réduire aggraverait l\'oscillation.'
    },
    {
      q: 'Avec une action proportionnelle seule, la température se stabilise à 18,6 °C pour une consigne de 19 °C. Que faut-il ajouter pour supprimer cet écart ?',
      options: [
        'Un second capteur dans la même pièce',
        'Une action intégrale dans le régulateur',
        'Une vanne plus grosse sur le circuit',
        'Un différentiel de 0,4 K au thermostat'
      ],
      answer: 1,
      correction: 'L\'action intégrale continue de corriger tant qu\'il reste un écart, même petit. Augmenter la consigne masquerait le problème pour une seule situation de charge.'
    },
    {
      q: 'Une pompe solaire démarre si le capteur dépasse le ballon de 8 K, et s\'arrête si l\'écart tombe sous 4 K. L\'écart vaut 6 K. Que fait la pompe ?',
      options: [
        'Elle est forcément en marche, car 6 est supérieur à 4',
        'Elle est forcément à l\'arrêt, car 6 est inférieur à 8',
        'Elle garde l\'état qu\'elle avait avant d\'atteindre 6 K',
        'Elle tourne à la moitié de sa vitesse, entre les seuils'
      ],
      answer: 2,
      correction: 'Entre les deux seuils, rien ne change : si la pompe tournait, elle continue ; si elle était arrêtée, elle attend 8 K. Il s\'agit d\'une commande en tout ou rien, donc sans vitesse intermédiaire.'
    },
    {
      q: 'Une école est fermée la nuit. Que fait une relance optimisée ?',
      options: [
        'Elle garde la consigne de jour pendant toute la nuit',
        'Elle rallume toujours le chauffage à la même heure',
        'Elle ferme les vannes jusqu\'à l\'arrivée des élèves',
        'Elle choisit l\'heure de démarrage selon le temps qu\'il fait'
      ],
      answer: 3,
      correction: 'Le régulateur tient compte de la température extérieure et de l\'inertie du bâtiment : par grand froid, il démarre plus tôt. Une heure fixe gaspille de l\'énergie quand il fait doux et ne suffit pas quand il gèle.'
    },
    {
      q: 'Le brûleur d\'une chaudière tourne 9 minutes, puis s\'arrête 21 minutes. Quel est son taux de marche ?',
      options: ['43 %', '30 %', '70 %', '9 %'],
      answer: 1,
      correction: 'On divise la durée de marche par la durée du cycle complet :$$\\tau = \\dfrac{9}{9 + 21} = 0{,}30$$La valeur 43 % divise par la durée d\'arrêt seule.'
    }
  ],

  exercices: [
    {
      titre: 'Lire le signal d\'un capteur',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'la gaine de reprise d\'une salle de réunion', m: 2000, u: 'ppm', a: [2.1, 6.4], n: 'La sonde de CO₂ placée' },
          { t: 'la gaine de soufflage d\'un cinéma', m: 500, u: 'Pa', a: [3, 8.4], n: 'Le capteur de pression placé' },
          { t: 'l\'air repris d\'un musée', m: 100, u: '%', a: [4, 6.6], n: 'La sonde d\'humidité placée' }
        ]);
        const v = randFloat(lieu.a[0], lieu.a[1], 1);
        const r = Math.round(v / 10 * lieu.m);
        return {
          statement: `${lieu.n} dans ${lieu.t} envoie un signal de 0 à 10 V au régulateur. Ce signal est proportionnel : 0 V correspond à 0 ${lieu.u}, et 10 V à ${nb(lieu.m)} ${lieu.u}.<br/><br/>L'écran de supervision est en panne. Avec un multimètre, la technicienne mesure ${nb(v, 1)} V aux bornes du signal.<br/><br/><strong>Quelle est la valeur mesurée par ce capteur, en ${lieu.u}, arrondie à l'unité ?</strong>`,
          answer: r, tolerance: Math.max(0.6, 0.005 * r), unit: lieu.u,
          pieges: [lieu.m / v, v * lieu.m, (10 - v) / 10 * lieu.m].filter(x => Math.abs(x - r) > 0.05 * r),
          hint: 'La tension représente une part de 10 V. La grandeur mesurée est la même part de l\'étendue du capteur.',
          solution: [
            `Part de l'étendue de mesure :$$\\dfrac{${fr(v, 1)}}{10} = ${fr(v / 10, 2)}$$`,
            `Valeur mesurée :$$${fr(v / 10, 2)} \\times ${lieu.m} = ${r}\\ \\text{${lieu.u === '%' ? '\\%' : lieu.u}}$$`
          ]
        };
      }
    },
    {
      titre: 'Ouverture d\'une vanne de chauffage',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'le départ des radiateurs d\'un collège', w: [50, 65], bp: [8, 10, 12] },
          { t: 'l\'air soufflé dans le hall d\'une piscine', w: [30, 36], bp: [5, 6, 8] },
          { t: 'le départ d\'un plancher chauffant de crèche', w: [32, 38], bp: [4, 5, 6] }
        ]);
        const w = rand(...lieu.w), bp = pick(lieu.bp);
        let e;
        const lim = Math.floor(3.5 * bp);
        do { e = rand(-lim, lim) / 10; } while (Math.abs(e) < 0.3);
        const m = parseFloat((w - e).toFixed(1));
        const y = Math.round(50 + 100 * e / bp);
        return {
          statement: `Une vanne à trois voies motorisée règle ${lieu.t}. La consigne est de ${w} °C. La bande proportionnelle est de ${bp} K, centrée sur la consigne : la vanne est à 50 % quand la mesure est égale à la consigne.<br/><br/>Le capteur indique ${nb(m, 1)} °C. L'agent de maintenance veut comparer la position réelle de la vanne à la position attendue.<br/><br/><strong>Quelle ouverture attend-on, en %, arrondie à l'unité ?</strong>`,
          answer: y, tolerance: 1, unit: '%',
          pieges: [50 - 100 * e / bp, Math.abs(100 * e / bp)].filter(x => Math.abs(x - y) > 1.5),
          hint: 'Calcule l\'écart entre la consigne et la mesure. Chaque kelvin d\'écart déplace la vanne de 100 % divisés par la bande proportionnelle, à partir de 50 %.',
          solution: [
            `Écart :$$\\varepsilon = ${w} - ${fr(m, 1)} = ${fr(e, 1)}\\ \\text{K}$$`,
            `Ouverture de la vanne :$$\\begin{aligned} Y &= 50 + \\dfrac{100}{${bp}} \\times ${e < 0 ? `(${fr(e, 1)})` : fr(e, 1)} \\\\[8pt] Y &= ${y}\\ \\% \\end{aligned}$$`,
            e > 0
              ? 'La mesure est sous la consigne : la vanne s\'ouvre à plus de 50 % pour chauffer davantage.'
              : 'La mesure dépasse la consigne : la vanne se ferme sous 50 % pour chauffer moins.'
          ]
        };
      }
    },
    {
      titre: 'Puissance moyenne d\'une machine en tout ou rien',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'la chaudière d\'une salle des fêtes', p: [40, 90], v: 'le brûleur' },
          { t: 'le groupe froid d\'une fromagerie', p: [12, 30], v: 'le compresseur' },
          { t: 'l\'aérotherme d\'un atelier de menuiserie', p: [15, 40], v: 'le ventilateur' }
        ]);
        const p = rand(...lieu.p);
        let on, off;
        do { on = rand(6, 20); off = rand(6, 28); } while (Math.abs(on - off) < 3);
        const c = parseFloat((on / (on + off)).toFixed(3));
        const r = parseFloat((p * c).toFixed(1));
        return {
          statement: `Pendant une visite, Amadou chronomètre ${lieu.t}. La régulation est en tout ou rien : ${lieu.v} fonctionne ${on} minutes, puis s'arrête ${off} minutes, et ce cycle se répète. En marche, la machine fournit ${p} kW.<br/><br/>Il veut savoir si la machine est surdimensionnée pour le besoin du jour.<br/><br/><strong>Quelle puissance fournit-elle en moyenne, en kW, arrondie au dixième ?</strong>`,
          answer: r, tolerance: Math.max(0.1, 0.01 * r), unit: 'kW',
          pieges: [p * on / off, p * off / (on + off)].filter(x => Math.abs(x - r) > Math.max(0.1, 0.01 * r)),
          hint: 'La machine donne toute sa puissance, mais une partie du temps seulement. Calcule d\'abord cette part, sur la durée du cycle complet.',
          solution: [
            `Taux de marche :$$\\begin{aligned} \\tau &= \\dfrac{t_{\\text{marche}}}{t_{\\text{marche}} + t_{\\text{arrêt}}} \\\\[8pt] \\tau &= \\dfrac{${on}}{${on} + ${off}} = ${fr(c, 3)} \\end{aligned}$$`,
            `Puissance moyenne :$$${p} \\times ${fr(c, 3)} = ${fr(r, 1)}\\ \\text{kW}$$`
          ]
        };
      }
    },
    {
      titre: 'Ventiler selon le taux de CO₂',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2025',
      enonce: 'Les ventilateurs d\'une centrale d\'air ont deux vitesses, commandées par une sonde de CO₂. Son signal va de 0 à 10 V pour 0 à 2 000 ppm.<br/><br/>Les ventilateurs démarrent en vitesse réduite au-dessus de 400 ppm et passent en vitesse normale au-dessus de 1 000 ppm. Quand le taux baisse, chaque changement se fait 160 ppm sous le seuil de montée.<br/><br/><strong>1. Quelle tension la sonde envoie-t-elle à 400 ppm ?<br/>2. À quel taux les ventilateurs reviennent-ils en vitesse réduite ? À quel taux s\'arrêtent-ils ?<br/>3. Le matin, le taux monte à 900 ppm. Le midi, il atteint 1 100 ppm, puis redescend à 900 ppm. Quelle est la vitesse à 900 ppm, le matin puis l\'après-midi ?<br/>4. Pourquoi ne pas utiliser le même seuil à la montée et à la descente ?</strong>',
      correction: [
        '<strong>1.</strong> Le signal est proportionnel :$$U = \\dfrac{400}{2000} \\times 10 = 2\\ \\text{V}$$',
        '<strong>2.</strong> Retour en vitesse réduite :$$1000 - 160 = 840\\ \\text{ppm}$$Arrêt :$$400 - 160 = 240\\ \\text{ppm}$$L\'air extérieur contient déjà environ 420 ppm de CO₂. Avec ces réglages, la sonde n\'arrête donc jamais les ventilateurs : c\'est l\'horloge qui le fait.',
        '<strong>3.</strong> Le matin, le taux n\'a pas encore dépassé 1 000 ppm : les ventilateurs sont en vitesse réduite.<br/><br/>L\'après-midi, le taux a dépassé 1 000 ppm et n\'est pas redescendu sous 840 ppm : les ventilateurs restent en vitesse normale. Pour une même mesure, la vitesse dépend donc de ce qui s\'est passé avant.',
        '<strong>4.</strong> Autour du seuil, la mesure varie sans cesse de quelques ppm. Avec un seuil unique, les ventilateurs changeraient de vitesse à tout moment. L\'écart de 160 ppm, le différentiel, évite ce phénomène.'
      ]
    },
    {
      titre: 'Deux vannes en séquence dans un centre aquatique',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2023',
      enonce: 'L\'air du hall d\'un centre aquatique est chauffé par deux batteries. La vanne V1 alimente la première avec de la chaleur récupérée, presque gratuite. La vanne V2 alimente la seconde avec l\'eau de la chaufferie.<br/><br/>Un seul régulateur commande les deux vannes selon la température de soufflage. Sa consigne est de 36 °C. Son signal passe de 0 % à 40 °C à 100 % à 32 °C, en ligne droite. De 0 à 50 % du signal, V1 s\'ouvre de 0 à 100 %, et V2 reste fermée. De 50 à 100 % du signal, V1 reste ouverte et V2 s\'ouvre de 0 à 100 %.<br/><br/><strong>1. Quelle est la bande proportionnelle totale ?<br/>2. Donne le signal et l\'ouverture des deux vannes à 40, 38, 36 et 34 °C.<br/>3. Pourquoi ouvrir V1 avant V2 ?</strong>',
      correction: [
        '<strong>1.</strong> Le signal passe de 0 à 100 % entre 40 et 32 °C :$$BP = 40 - 32 = 8\\ \\text{K}$$',
        '<strong>2.</strong> Chaque kelvin perdu ajoute 100 ÷ 8 = 12,5 % au signal.<br/><br/><table><tr><th>Mesure</th><th>Signal</th><th>V1</th><th>V2</th></tr><tr><td>40 °C</td><td>0 %</td><td>0 %</td><td>0 %</td></tr><tr><td>38 °C</td><td>25 %</td><td>50 %</td><td>0 %</td></tr><tr><td>36 °C</td><td>50 %</td><td>100 %</td><td>0 %</td></tr><tr><td>34 °C</td><td>75 %</td><td>100 %</td><td>50 %</td></tr></table>',
        'À 34 °C, par exemple :$$\\begin{aligned} Y &= \\dfrac{40 - 34}{8} \\times 100 = 75\\ \\% \\\\[8pt] Y_{\\text{V2}} &= \\dfrac{75 - 50}{50} \\times 100 = 50\\ \\% \\end{aligned}$$',
        '<strong>3.</strong> V1 utilise la chaleur récupérée, qui ne coûte presque rien. V2 consomme l\'énergie de la chaufferie. En séquence, on n\'ouvre V2 que si la récupération ne suffit plus.'
      ]
    }
  ],

  probleme: {
    context: 'La chaudière d\'une école fournit 60 kW en marche. Elle est commandée en tout ou rien. Un jour de mi-saison, elle fonctionne 12 minutes, puis s\'arrête 18 minutes.<br/><br/>L\'exploitant fait installer une vanne à trois voies sur le départ des radiateurs, avec une action proportionnelle. La consigne est de 60 °C, au milieu d\'une bande proportionnelle de 10 K.',
    tasks: [
      'Calculer le taux de marche de la chaudière, sa puissance moyenne et le nombre de démarrages par heure.',
      'Déterminer les températures auxquelles la nouvelle vanne est entièrement ouverte et entièrement fermée.',
      'Calculer l\'ouverture de la vanne quand le capteur indique 57 °C, puis 63 °C.',
      'Par grand froid, la vanne doit rester ouverte à 90 % pour couvrir les besoins. Calculer la température de départ qui se stabilise et l\'écart permanent.',
      'Proposer une solution pour supprimer cet écart.'
    ],
    solutions: [
      'Taux de marche :$$\\tau = \\dfrac{12}{12 + 18} = 0{,}40$$Puissance moyenne :$$60 \\times 0{,}40 = 24\\ \\text{kW}$$Un cycle dure 30 minutes : il y a donc 2 démarrages par heure.',
      'La bande s\'étend de 5 K de chaque côté de la consigne. La vanne est entièrement ouverte à 55 °C et en dessous. Elle est entièrement fermée à 65 °C et au-dessus.',
      'À 57 °C :$$Y = 50 + \\dfrac{100}{10} \\times (60 - 57) = 80\\ \\%$$À 63 °C :$$Y = 50 + \\dfrac{100}{10} \\times (60 - 63) = 20\\ \\%$$',
      'On cherche l\'écart qui donne 90 % :$$\\begin{aligned} 90 &= 50 + 10 \\times \\varepsilon \\\\[4pt] \\varepsilon &= \\dfrac{90 - 50}{10} = 4\\ \\text{K} \\end{aligned}$$La température se stabilise à 60 − 4 = 56 °C. L\'écart permanent est de 4 K.',
      'On ajoute une action intégrale : le régulateur devient un PI. Il continue d\'ouvrir la vanne tant que la mesure reste sous la consigne.<br/><br/>Réduire la bande proportionnelle diminuerait aussi l\'écart, mais sans le supprimer, et la régulation risquerait d\'osciller.'
    ],
    finalAnswer: 'En tout ou rien, la chaudière tourne 40 % du temps, avec 2 démarrages par heure. La vanne proportionnelle règle le départ en continu, mais elle laisse un écart de 4 K par grand froid. Un régulateur PI supprime cet écart.'
  }
});
