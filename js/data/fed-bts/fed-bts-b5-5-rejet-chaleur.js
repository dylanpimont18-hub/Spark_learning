/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b5-5-rejet-chaleur.js
   Génie climatique : rejet de chaleur au condenseur
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b5-5-rejet-chaleur',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Rejet de chaleur au condenseur',
  subtitle: 'Condenseur à air ou à eau, aéroréfrigérant et tour de refroidissement',
  keywords: ['Condenseur', 'Aéroréfrigérant', 'Tour de refroidissement', 'Température humide', 'Approche', 'Légionelles'],

  cours: {
    intro: 'En pleine canicule, le groupe froid d\'un hôpital doit évacuer la chaleur prise dans les chambres, et aussi celle ajoutée par ses compresseurs. S\'il n\'y arrive pas, la haute pression monte et la machine s\'arrête.<br/><br/>Le choix du système de rejet se fait donc pour les jours les plus chauds.',
    principe: 'Au condenseur, le fluide frigorigène se refroidit, se liquéfie, puis se refroidit encore un peu. Il cède toute la chaleur prise à l\'évaporateur, plus l\'énergie reçue dans le compresseur.<br/><br/><strong>Condenseur à air.</strong> Le fluide frigorigène passe dans une batterie à ailettes refroidie par des ventilateurs. C\'est simple et sans eau, mais la condensation doit être nettement plus chaude que l\'air extérieur.<br/><br/><strong>Condenseur à eau et aéroréfrigérant.</strong> Le condenseur chauffe de l\'eau, souvent glycolée. Cette eau se refroidit dehors dans une batterie ventilée : l\'aéroréfrigérant. L\'eau reste en circuit fermé.<br/><br/><strong>Tour de refroidissement ouverte.</strong> L\'eau du condenseur est pulvérisée dans l\'air. Une petite partie s\'évapore et refroidit le reste. La limite n\'est plus la température ordinaire de l\'air, dite sèche, mais sa température humide, plus basse.<br/><br/><strong>Condenseur évaporatif.</strong> Le fluide frigorigène circule dans un serpentin arrosé d\'eau et balayé par de l\'air. Le condenseur et la tour ne font alors qu\'un seul appareil.<br/><br/><strong>Risque sanitaire.</strong> L\'eau tiède et les gouttelettes d\'une tour ouverte peuvent propager des légionelles, des bactéries qui provoquent la légionellose. La réglementation impose un traitement de l\'eau et un suivi régulier.',
    diagram: {
      title: 'Les températures d\'un groupe froid avec tour',
      svg: `
        <svg viewBox="0 0 360 270" role="img" aria-labelledby="rc-t rc-d">
          <title id="rc-t">Échelle des températures, de la condensation à la température humide de l'air</title>
          <desc id="rc-d">Quatre niveaux de température, de haut en bas : condensation à 37 °C, eau à l'entrée de la tour à 32 °C, eau à la sortie de la tour à 27 °C et température humide de l'air à 22 °C. L'écart entre l'entrée et la sortie d'eau est le refroidissement de l'eau. L'écart entre la sortie d'eau et la température humide est l'approche.</desc>
          <path class="axe" d="M24 246V26M19 35L24 26L29 35"/>
          <text class="texte-doux" x="32" y="22" font-size="13">θ (°C)</text>
          <path class="chaud" d="M24 56H176"/>
          <path class="trait" d="M24 112H176M24 168H176"/>
          <path class="froid" d="M24 224H176"/>
          <path class="trait-doux" d="M44 114V166M40 122L44 114L48 122M40 158L44 166L48 158M44 170V222M40 178L44 170L48 178M40 214L44 222L48 214"/>
          <text class="accent" x="54" y="136" font-size="13">Refroidissement</text>
          <text class="accent" x="54" y="153" font-size="13">de l'eau</text>
          <text class="accent" x="54" y="201" font-size="13">Approche</text>
          <text class="texte" x="184" y="61" font-size="13">Condensation (37 °C)</text>
          <text class="texte" x="184" y="109" font-size="13">Eau, entrée de tour</text>
          <text class="texte" x="184" y="126" font-size="13">(32 °C)</text>
          <text class="texte" x="184" y="165" font-size="13">Eau, sortie de tour</text>
          <text class="texte" x="184" y="182" font-size="13">(27 °C)</text>
          <text class="texte" x="184" y="221" font-size="13">Température humide</text>
          <text class="texte" x="184" y="238" font-size="13">de l'air (22 °C)</text>
        </svg>`,
      caption: 'L\'eau de la tour ne peut pas descendre sous la température humide de l\'air ; l\'approche mesure ce qui l\'en sépare.'
    },
    definitions: [
      { term: 'Aérocondenseur', def: 'Autre nom du condenseur à air : le fluide frigorigène lui-même circule dans la batterie ventilée.' },
      { term: 'Aéroréfrigérant', def: 'Batterie ventilée où circule de l\'eau, souvent glycolée, qui vient du condenseur. Ne pas confondre avec l\'aérocondenseur.' },
      { term: 'Température humide $\\theta_{\\text{h}}$', def: 'Température la plus basse que l\'eau peut atteindre en s\'évaporant dans l\'air. Plus l\'air est sec, plus elle est inférieure à la température ordinaire.' },
      { term: 'Approche', def: 'Température de l\'eau à la sortie de la tour moins température humide de l\'air. Souvent de 3 à 6 °C. Plus elle est faible, plus la tour est grande.' },
      { term: 'Refroidissement de l\'eau', def: 'Température de l\'eau à l\'entrée de la tour moins température à la sortie. On rencontre aussi le mot anglais « range ». Souvent de 5 à 7 °C.' },
      { term: 'Appoint d\'eau', def: 'Eau ajoutée dans une tour ouverte pour remplacer l\'eau évaporée, les gouttes entraînées et la purge.' }
    ],
    formulas: [
      { tex: '\\Phi_{\\text{k}} = \\Phi_0 + P', legende: '$\\Phi_{\\text{k}}$ : puissance rejetée au condenseur (kW)<br/>$\\Phi_0$ : puissance frigorifique (kW)<br/>$P$ : puissance reçue par le fluide dans le compresseur (kW)' },
      { tex: '\\Phi_{\\text{k}} = 1{,}163 \\times q_v \\times (\\theta_{\\text{e}} - \\theta_{\\text{s}})', legende: '$q_v$ : débit d\'eau de refroidissement (m³/h)<br/>$\\theta_{\\text{e}}$, $\\theta_{\\text{s}}$ : températures de l\'eau à l\'entrée et à la sortie de la tour (°C)<br/>Valable pour l\'eau, sans glycol' },
      { tex: '\\text{Approche} = \\theta_{\\text{s}} - \\theta_{\\text{h}}', legende: '$\\theta_{\\text{s}}$ : température de l\'eau à la sortie de la tour (°C)<br/>$\\theta_{\\text{h}}$ : température humide de l\'air (°C)' },
      { tex: 'q_{\\text{évap}} = \\dfrac{3600 \\times \\Phi_{\\text{k}}}{L}', legende: '$q_{\\text{évap}}$ : débit d\'eau évaporée (kg/h)<br/>$\\Phi_{\\text{k}}$ : puissance rejetée (kW)<br/>$L$ : chaleur latente de l\'eau, environ 2 450 kJ/kg<br/>On suppose que toute la chaleur part par évaporation : c\'est un ordre de grandeur.' }
    ],
    method: {
      title: 'Vérifier une tour de refroidissement',
      steps: [
        'Calculer la puissance à rejeter : puissance frigorifique plus puissance du compresseur.',
        'Relever les températures de l\'eau à l\'entrée et à la sortie de la tour, et la température humide de l\'air.',
        'Calculer le refroidissement de l\'eau, puis la puissance réellement rejetée avec le débit.',
        'Calculer l\'approche et la comparer à la valeur annoncée par le constructeur pour des conditions proches.',
        'Conclure : une approche trop grande à puissance normale montre un échange dégradé.'
      ]
    },
    example: {
      statement: 'Le groupe froid d\'un théâtre produit 250 kW de froid et son compresseur fournit 55 kW au fluide. L\'eau du condenseur entre dans la tour à 32 °C et en sort à 27 °C. La température humide de l\'air est de 22 °C.<br/><br/>Calculer la puissance rejetée, le débit d\'eau et l\'approche.',
      steps: [
        'Puissance rejetée au condenseur :$$\\Phi_{\\text{k}} = 250 + 55 = 305\\ \\text{kW}$$',
        'Débit d\'eau :$$\\begin{aligned} q_v &= \\dfrac{\\Phi_{\\text{k}}}{1{,}163 \\times (\\theta_{\\text{e}} - \\theta_{\\text{s}})} \\\\[8pt] q_v &= \\dfrac{305}{1{,}163 \\times (32 - 27)} \\\\[8pt] q_v &= 52{,}5\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
        'Approche :$$27 - 22 = 5\\ \\text{°C}$$'
      ],
      answer: 'La tour doit rejeter 305 kW avec un débit d\'eau de 52,5 m³/h. L\'approche de 5 °C est dans la plage habituelle.'
    },
    piege: '<strong>Dimensionner le rejet avec la seule puissance frigorifique.</strong> Le condenseur évacue aussi l\'énergie donnée au fluide par le compresseur. Dans l\'exemple, il manquerait 55 kW, soit 18 % de la puissance à rejeter.<br/><br/>Retiens le bilan : ce qui sort au condenseur est la somme de ce qui entre à l\'évaporateur et au compresseur.',
    recap: [
      'La puissance rejetée est la somme de la puissance frigorifique et de la puissance du compresseur.',
      'L\'aérocondenseur refroidit le fluide frigorigène ; l\'aéroréfrigérant refroidit l\'eau du condenseur.',
      'Une tour ouverte refroidit l\'eau par évaporation : sa limite est la température humide de l\'air.',
      'L\'approche compare la sortie d\'eau à la température humide ; une approche qui augmente signale un échange dégradé.',
      'Une tour consomme de l\'eau et demande un suivi sanitaire contre les légionelles.'
    ]
  },

  quiz: [
    {
      q: 'Un groupe froid produit 100 kW de froid et son compresseur fournit 25 kW au fluide. Quelle puissance faut-il rejeter au condenseur ?',
      options: ['75 kW', '125 kW', '100 kW', '25 kW'],
      answer: 1,
      correction: 'Toute l\'énergie qui entre dans le fluide doit sortir au condenseur :$$100 + 25 = 125\\ \\text{kW}$$Soustraire les deux valeurs donne 75 kW : le compresseur ajoute de l\'énergie, il n\'en retire pas.'
    },
    {
      q: 'Dans quel appareil l\'eau glycolée venant du condenseur est-elle refroidie par l\'air extérieur, en circuit fermé ?',
      options: ['Un aérocondenseur', 'Une tour ouverte', 'Un condenseur à eau', 'Un aéroréfrigérant'],
      answer: 3,
      correction: 'L\'aéroréfrigérant refroidit de l\'eau à travers une batterie ventilée. Dans un aérocondenseur, c\'est le fluide frigorigène qui circule. Dans une tour ouverte, l\'eau touche l\'air.'
    },
    {
      q: 'L\'air est à 32 °C, avec une température humide de 21 °C. Quelle est la limite théorique de refroidissement de l\'eau dans une tour ouverte ?',
      options: ['21 °C', '32 °C', '26,5 °C', '11 °C'],
      answer: 0,
      correction: 'L\'évaporation peut faire descendre l\'eau jusque vers la température humide de l\'air, jamais plus bas. Avec un appareil sans évaporation, la limite serait 32 °C.'
    },
    {
      q: 'L\'eau entre dans une tour à 34 °C et en sort à 28 °C. La température humide est de 24 °C. Quelle est l\'approche ?',
      options: ['6 °C', '10 °C', '4 °C', '−4 °C'],
      answer: 2,
      correction: 'L\'approche compare la sortie d\'eau à la température humide :$$28 - 24 = 4\\ \\text{°C}$$L\'écart de 6 °C est le refroidissement de l\'eau, entre l\'entrée et la sortie.'
    },
    {
      q: 'Pourquoi un condenseur à air consomme-t-il plus d\'électricité au compresseur les jours très chauds ?',
      options: [
        'La condensation se fait à plus haute pression',
        'L\'évaporation se fait à plus haute pression',
        'Le débit d\'eau du condenseur doit augmenter',
        'La chaleur à rejeter devient presque nulle'
      ],
      answer: 0,
      correction: 'Le fluide doit rester plus chaud que l\'air pour lui céder sa chaleur. La température et la pression de condensation montent, donc le compresseur fournit plus de travail. Un condenseur à air n\'utilise pas d\'eau.'
    },
    {
      q: 'Quelle particularité d\'une tour ouverte favorise la dispersion de légionelles ?',
      options: [
        'Elle refroidit l\'eau en circuit totalement fermé',
        'Elle rejette dans l\'air des gouttelettes d\'eau tiède',
        'Elle porte l\'eau à ébullition avant de la rejeter',
        'Elle utilise un fluide frigorigène inflammable'
      ],
      answer: 1,
      correction: 'Les légionelles se développent dans l\'eau tiède et se propagent par de fines gouttes respirées par les personnes. D\'où le traitement de l\'eau, le nettoyage et les séparateurs de gouttes. Un circuit fermé éviterait ce contact avec l\'air.'
    },
    {
      q: 'La puissance à rejeter et le débit d\'eau sont normaux, mais l\'approche d\'une tour passe de 4 à 8 °C. Quelle est la cause la plus probable ?',
      options: [
        'La température humide de l\'air a augmenté',
        'Le compresseur fournit moins d\'énergie au fluide',
        'La charge de froid du bâtiment est très faible',
        'Le garnissage de la tour est entartré'
      ],
      answer: 3,
      correction: 'À puissance et débit normaux, l\'approche mesure la qualité de l\'échange entre l\'eau et l\'air : l\'entartrage la dégrade. Une charge plus faible réduirait plutôt l\'approche. Si la température humide augmente, l\'eau devient plus chaude, mais l\'approche ne double pas.'
    },
    {
      q: 'Comment s\'appelle l\'appareil où le fluide frigorigène circule dans un serpentin arrosé d\'eau et ventilé ?',
      options: [
        'Un aéroréfrigérant sec',
        'Un condenseur à plaques',
        'Un condenseur évaporatif',
        'Un évaporateur noyé'
      ],
      answer: 2,
      correction: 'Le condenseur évaporatif condense directement le fluide frigorigène grâce à l\'évaporation de l\'eau. L\'évaporateur noyé est du côté froid du circuit : il produit le froid.'
    },
    {
      q: 'Une tour rejette 700 kW. L\'évaporation de 1 kg d\'eau absorbe environ 2 450 kJ. Quel est l\'ordre de grandeur de l\'eau évaporée ?',
      options: ['0,3 L par heure', '17 L par heure', '100 L par heure', '1 000 L par heure'],
      answer: 3,
      correction: 'On calcule :$$\\dfrac{3600 \\times 700}{2450} \\approx 1030\\ \\text{kg/h}$$soit environ 1 000 L par heure. Le résultat 0,3 est un débit par seconde, et 17 un débit par minute.'
    }
  ],

  exercices: [
    {
      titre: 'Approche d\'une tour de refroidissement',
      source: null,
      generate() {
        const c = pick([
          { t: 'la tour d\'un hôpital', h: [19, 23] },
          { t: 'la tour d\'une laiterie', h: [16, 20] },
          { t: 'la tour d\'un centre commercial', h: [18, 22] }
        ]);
        let h, a, r;
        do { h = randFloat(c.h[0], c.h[1], 1); a = randFloat(3, 8, 1); r = randFloat(5, 7, 1); } while (Math.abs(a - r) < 0.5);
        const s = parseFloat((h + a).toFixed(1)), e = parseFloat((s + r).toFixed(1)), sec = parseFloat((h + randFloat(6, 10, 1)).toFixed(1));
        const avis = a <= 6 ? 'Cette valeur est dans la plage habituelle de 3 à 6 °C.' : 'Cette valeur dépasse la plage habituelle : il faut contrôler l\'état du garnissage et le débit d\'air.';
        return {
          statement: `Lucas contrôle ${c.t}. Il relève l'eau à ${nb(e, 1)} °C à l'entrée et à ${nb(s, 1)} °C à la sortie. Dehors, le thermomètre ordinaire indique ${nb(sec, 1)} °C et la température humide de l'air est de ${nb(h, 1)} °C.<br/><br/>Il veut comparer l'approche à la valeur du constructeur.<br/><br/><strong>Quelle est l'approche de la tour, en °C, arrondie au dixième ?</strong>`,
          answer: a, tolerance: 0.15, unit: '°C',
          pieges: [r, s - sec, e - h],
          hint: 'L\'approche montre jusqu\'où l\'eau s\'est rapprochée de la limite de l\'évaporation. Une des températures données ne sert pas, une autre sert à calculer autre chose.',
          solution: [
            'L\'approche compare la sortie d\'eau à la température humide de l\'air.',
            `Application numérique :$$\\begin{aligned} \\text{Approche} &= \\theta_{\\text{s}} - \\theta_{\\text{h}} \\\\[4pt] \\text{Approche} &= ${fr(s, 1)} - ${fr(h, 1)} \\\\[4pt] \\text{Approche} &= ${fr(a, 1)}\\ \\text{°C} \\end{aligned}$$`,
            avis
          ]
        };
      }
    },
    {
      titre: 'Débit d\'eau du condenseur',
      source: null,
      generate() {
        const c = pick([
          { t: 'd\'une patinoire', p: [20, 45], k: [0.25, 0.32] },
          { t: 'd\'un immeuble de bureaux', p: [30, 80], k: [0.18, 0.24] },
          { t: 'd\'une cave coopérative viticole', p: [10, 30], k: [0.2, 0.28] }
        ]);
        const p0 = 10 * rand(c.p[0], c.p[1]), p = Math.round(p0 * randFloat(c.k[0], c.k[1], 2)), d = rand(5, 7), s = rand(25, 29);
        const pk = p0 + p, q = parseFloat((pk / (1.163 * d)).toFixed(1));
        return {
          statement: `Manon dimensionne la pompe du circuit de refroidissement ${c.t}. Le groupe froid produit ${p0} kW de froid et son compresseur fournit ${p} kW au fluide frigorigène. L'eau du condenseur doit entrer dans la tour à ${s + d} °C et en sortir à ${s} °C.<br/><br/><strong>Quel débit d'eau la pompe doit-elle assurer, en m³/h, arrondi au dixième ?</strong>`,
          answer: q, tolerance: Math.max(0.2, 0.01 * q), unit: 'm³/h',
          pieges: [p0 / (1.163 * d), (p0 - p) / (1.163 * d), pk / (4.18 * d)],
          hint: 'Commence par le bilan de la machine : quelle puissance totale sort au condenseur ? Utilise ensuite la formule avec 1,163.',
          solution: [
            `Puissance rejetée au condenseur :$$\\Phi_{\\text{k}} = ${p0} + ${p} = ${pk}\\ \\text{kW}$$`,
            `Débit d'eau :$$\\begin{aligned} q_v &= \\dfrac{\\Phi_{\\text{k}}}{1{,}163 \\times (\\theta_{\\text{e}} - \\theta_{\\text{s}})} \\\\[8pt] q_v &= \\dfrac{${pk}}{1{,}163 \\times (${s + d} - ${s})} \\\\[8pt] q_v &= ${fr(q, 1)}\\ \\text{m}^3\\text{/h} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Eau évaporée dans une tour',
      source: null,
      generate() {
        const c = pick([
          { t: 'd\'une usine de boissons', p: [60, 150], h: [14, 20] },
          { t: 'd\'un centre de données', p: [80, 200], h: [22, 24] },
          { t: 'd\'un grand hôtel', p: [30, 70], h: [8, 14] }
        ]);
        const p = 10 * rand(c.p[0], c.p[1]), h = rand(c.h[0], c.h[1]);
        const qh = parseFloat((3600 * p / 2450).toFixed(1)), j = Math.round(qh * h);
        return {
          statement: `Le responsable technique ${c.t} veut estimer la consommation d'eau de sa tour ouverte. Un jour d'été, elle rejette ${nb(p)} kW pendant ${h} heures. On suppose que toute la chaleur part par évaporation et que chaque kilogramme d'eau évaporée absorbe 2 450 kJ. Un kilogramme d'eau occupe un litre.<br/><br/><strong>Quel volume d'eau s'évapore dans la journée, en litres, arrondi à l'unité ?</strong>`,
          answer: j, tolerance: Math.max(5, Math.round(0.01 * j)), unit: 'L',
          pieges: [qh, j / 3600, 3600 * p * h / (4.18 * 1000)],
          hint: 'Un kilowatt est un kilojoule par seconde. Calcule la masse évaporée en une heure, puis pour toute la durée.',
          solution: [
            `Eau évaporée en une heure :$$\\begin{aligned} q_{\\text{évap}} &= \\dfrac{3600 \\times \\Phi_{\\text{k}}}{L} \\\\[8pt] q_{\\text{évap}} &= \\dfrac{3600 \\times ${p}}{2450} = ${fr(qh, 1)}\\ \\text{kg/h} \\end{aligned}$$`,
            `Eau évaporée dans la journée :$$${fr(qh, 1)} \\times ${h} = ${j}\\ \\text{kg}$$soit ${nb(j)} L.`,
            'L\'appoint réel est plus grand : il faut aussi remplacer la purge et les gouttes emportées.'
          ]
        };
      }
    },
    {
      titre: 'Ventilateurs en cascade sur un aéroréfrigérant',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2021',
      enonce: 'En été, un aéroréfrigérant à 8 ventilateurs refroidit la boucle d\'eau d\'un magasin. Un thermostat commande trois étages selon la température du fluide à l\'entrée. Le premier et le deuxième étage ont 2 ventilateurs chacun, le troisième en a 4.<br/><br/>Le premier étage s\'arrête à 40 °C, le deuxième à 46 °C et le troisième à 52 °C. L\'écart entre l\'arrêt et la mise en marche est de 5 °C pour les deux premiers étages et de 8 °C pour le troisième.<br/><br/><strong>1. Calcule la température de mise en marche de chaque étage.<br/>2. La température monte de 38 à 53 °C. Combien de ventilateurs tournent à 53 °C ?<br/>3. Elle redescend ensuite à 47 °C. Combien de ventilateurs tournent alors ?<br/>4. À quoi sert l\'écart entre la mise en marche et l\'arrêt ?</strong>',
      correction: [
        '<strong>1.</strong> On ajoute l\'écart à la température d\'arrêt :$$\\begin{aligned} \\text{Étage 1} &: 40 + 5 = 45\\ \\text{°C} \\\\[4pt] \\text{Étage 2} &: 46 + 5 = 51\\ \\text{°C} \\\\[4pt] \\text{Étage 3} &: 52 + 8 = 60\\ \\text{°C} \\end{aligned}$$',
        '<strong>2.</strong> À 53 °C, les étages 1 et 2 ont démarré, car leurs seuils de 45 et 51 °C sont dépassés. Le troisième attend 60 °C. Il y a donc 4 ventilateurs en marche.',
        '<strong>3.</strong> Le deuxième étage ne s\'arrête qu\'à 46 °C et le premier à 40 °C. À 47 °C, les 4 ventilateurs tournent encore.',
        '<strong>4.</strong> Sans cet écart, un étage démarrerait et s\'arrêterait sans cesse autour de la même température. L\'écart évite ces démarrages répétés, qui usent les moteurs.'
      ]
    },
    {
      titre: 'Bilan d\'une pompe à chaleur',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2023',
      enonce: 'La pompe à chaleur d\'un centre aquatique fait circuler 0,48 kg/s de fluide frigorigène. L\'enthalpie du fluide vaut 275 kJ/kg à l\'entrée de l\'évaporateur, 430 kJ/kg à l\'entrée du compresseur, 460 kJ/kg à la sortie du compresseur et 275 kJ/kg à la sortie du condenseur.<br/><br/>Le condenseur chauffe de l\'eau de 30 à 35 °C. La fiche technique annonce une puissance de chauffage de 89 kW.<br/><br/><strong>1. Calcule la puissance prise à l\'évaporateur et la puissance reçue au compresseur.<br/>2. Calcule la puissance cédée au condenseur de deux façons.<br/>3. Le résultat est-il cohérent avec la fiche technique ?<br/>4. Calcule le débit d\'eau dans le condenseur.</strong>',
      correction: [
        '<strong>1.</strong> Évaporateur :$$\\Phi_0 = 0{,}48 \\times (430 - 275) = 74{,}4\\ \\text{kW}$$Compresseur :$$P = 0{,}48 \\times (460 - 430) = 14{,}4\\ \\text{kW}$$',
        '<strong>2.</strong> Avec le bilan de la machine :$$\\Phi_{\\text{k}} = 74{,}4 + 14{,}4 = 88{,}8\\ \\text{kW}$$Avec les enthalpies au condenseur :$$\\Phi_{\\text{k}} = 0{,}48 \\times (460 - 275) = 88{,}8\\ \\text{kW}$$Les deux méthodes donnent la même valeur.',
        '<strong>3.</strong> Oui : 88,8 kW est très proche des 89 kW annoncés.',
        '<strong>4.</strong> Débit d\'eau :$$\\begin{aligned} q_v &= \\dfrac{88{,}8}{1{,}163 \\times (35 - 30)} \\\\[8pt] q_v &= 15{,}3\\ \\text{m}^3\\text{/h} \\end{aligned}$$'
      ]
    },
    {
      titre: 'Des pressions compatibles avec l\'eau ?',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'En hiver, un technicien contrôle la pompe à chaleur eau/eau d\'un lycée, chargée au R410A. Ses manomètres indiquent 7,5 bar à l\'aspiration et 27 bar au refoulement. Ils marquent zéro à l\'air libre.<br/><br/>La table du fluide donne les températures de saturation : 2 °C à 8,5 bar absolus et 46 °C à 28 bar absolus. L\'eau se refroidit de 13 à 9 °C dans l\'évaporateur. Elle se réchauffe de 35 à 40,7 °C dans le condenseur.<br/><br/><strong>1. Donne les pressions absolues, puis les températures d\'évaporation et de condensation.<br/>2. Ces températures permettent-elles les échanges de chaleur avec l\'eau ?<br/>3. Que se passerait-il si le condenseur s\'encrassait ?</strong>',
      correction: [
        '<strong>1.</strong> On ajoute 1 bar aux valeurs lues :$$\\begin{aligned} p_{\\text{BP}} &= 7{,}5 + 1 = 8{,}5\\ \\text{bar} \\\\[4pt] p_{\\text{HP}} &= 27 + 1 = 28\\ \\text{bar} \\end{aligned}$$L\'évaporation se fait à 2 °C et la condensation à 46 °C.',
        '<strong>2.</strong> Dans l\'évaporateur, le fluide à 2 °C est plus froid que l\'eau, qui sort à 9 °C : il peut lui prendre de la chaleur.<br/><br/>Dans le condenseur, le fluide à 46 °C est plus chaud que l\'eau, qui sort à 40,7 °C : il peut lui en céder. Les pressions sont donc compatibles avec les régimes d\'eau.',
        '<strong>3.</strong> L\'échange deviendrait plus difficile. Pour céder la même chaleur, le fluide devrait être plus chaud : la température et la pression de condensation monteraient. Le compresseur consommerait plus, et la machine pourrait s\'arrêter en sécurité haute pression.'
      ]
    }
  ],

  probleme: {
    context: 'Le groupe froid d\'une usine produit 540 kW de froid. Son compresseur fournit 120 kW au fluide. La chaleur est rejetée par une tour ouverte, avec un débit d\'eau de 95 m³/h. Le constructeur annonce une approche de 4 °C pour la puissance nominale.<br/><br/>Un jour chaud, la température humide de l\'air est de 23 °C. Le technicien relève l\'eau à 36 °C à l\'entrée de la tour et à 30 °C à la sortie.',
    tasks: [
      'Calculer la puissance à rejeter, puis le refroidissement de l\'eau prévu.',
      'En déduire les températures d\'eau attendues à la sortie et à l\'entrée de la tour.',
      'Calculer l\'approche et la puissance réellement rejetée ce jour-là. La tour est-elle en surcharge ?',
      'Proposer deux causes possibles de l\'écart et les contrôles à faire. Quelle est la conséquence pour le groupe froid ?'
    ],
    solutions: [
      'Puissance à rejeter :$$\\Phi_{\\text{k}} = 540 + 120 = 660\\ \\text{kW}$$Refroidissement de l\'eau prévu :$$\\dfrac{660}{1{,}163 \\times 95} = 6{,}0\\ \\text{°C}$$',
      'Sortie de la tour :$$\\theta_{\\text{s}} = 23 + 4 = 27\\ \\text{°C}$$Entrée de la tour :$$\\theta_{\\text{e}} = 27 + 6 = 33\\ \\text{°C}$$',
      'Approche mesurée :$$30 - 23 = 7\\ \\text{°C}$$Puissance rejetée :$$1{,}163 \\times 95 \\times (36 - 30) = 663\\ \\text{kW}$$La puissance est celle prévue : la tour n\'est pas en surcharge. C\'est l\'échange entre l\'eau et l\'air qui est dégradé.',
      'Causes possibles : un garnissage entartré ou encrassé, un débit d\'air trop faible, une mauvaise répartition de l\'eau. Il faut inspecter le garnissage et les pulvérisateurs, puis contrôler le ventilateur et ses entrées d\'air.<br/><br/>L\'eau arrive 3 °C trop chaude au condenseur. La pression de condensation monte et le compresseur consomme davantage.'
    ],
    finalAnswer: 'La tour devrait fournir de l\'eau à 27 °C pour une entrée à 33 °C. Elle fournit 30 °C pour 36 °C : l\'approche atteint 7 °C au lieu de 4 °C à puissance normale. L\'échange est dégradé, et un entretien de la tour est nécessaire.'
  }
});
