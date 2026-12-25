/* =========================================================
   Spark Learning – data/fed-bts/gc-bts-metrologie.js
   Génie climatique : mesurer sur un chantier
   ========================================================= */

window.MODULES.push({
  id: 'gc-bts-metrologie',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: "Mesurer sur un chantier",
  subtitle: "Appareils de mesure, exactitude, étalonnage et méthode de relevé",
  keywords: ['Tube de Pitot', 'Manomètre', 'Classe d\'exactitude', 'Étalonnage', 'Débit', 'Relevé de mesures'],

  cours: {
    intro: "Une bouche de soufflage manque d'air. Avant de changer le ventilateur, on mesure. Mais un appareil mal choisi, mal placé ou jamais contrôlé peut accuser une machine qui fonctionne bien.<br/><br/>Une bonne mesure répond à trois questions : quel appareil, à quel endroit, avec quelle confiance ?",
    principe: "<strong>Choisir l'appareil.</strong> Il doit convenir à la grandeur, au fluide et à la valeur attendue. Un manomètre de 0 à 25 bar ne sert à rien pour lire 0,3 bar.<br/><br/><strong>Connaître ses limites.</strong> La notice donne l'erreur maximale tolérée. Pour un manomètre à aiguille, elle dépend de l'étendue de l'échelle, pas de la valeur lue. Pour un appareil numérique, elle combine souvent un pourcentage de la lecture et quelques unités du dernier chiffre.<br/><br/><strong>Le contrôler.</strong> Un laboratoire étalonne l'appareil : il le compare à un étalon et note les écarts. L'étalonnage n'est pas un réglage. Régler l'appareil s'appelle l'<strong>ajustage</strong>. On décide ensuite si l'appareil peut encore servir : c'est la <strong>vérification</strong>.<br/><br/><strong>Bien le placer.</strong> Un coude, une vanne ou un ventilateur perturbe l'écoulement. On s'en éloigne autant que la notice le demande. Dans une gaine, l'air va plus vite au centre que près des parois : une seule mesure ne suffit pas.<br/><br/><strong>Écrire le contexte.</strong> Une valeur sans date, sans point de mesure et sans état de l'installation ne sert plus à rien le lendemain.",
    diagram: {
      title: "Mesurer une vitesse d'air avec un tube de Pitot",
      svg: `
        <svg viewBox="0 0 360 236" role="img" aria-labelledby="met-t met-d">
          <title id="met-t">Tube de Pitot dans une gaine, face à l'écoulement</title>
          <desc id="met-d">L'air circule de gauche à droite. La tête du tube de Pitot est parallèle à l'axe de la gaine et dirigée vers l'air qui arrive. On la déplace sur cinq points entre les deux parois. Deux tuyaux la relient à un manomètre différentiel.</desc>
          <path class="trait-doux" d="M16 58H344M16 154H184M200 154H344"/>
          <path class="froid" d="M24 106H92M84 101.500L93 106L84 110.500"/>
          <path class="pointille" d="M130 58V154"/>
          <circle class="point" cx="130" cy="69" r="3.500"/>
          <circle class="point" cx="130" cy="86" r="3.500"/>
          <circle class="point" cx="130" cy="126" r="3.500"/>
          <circle class="point" cx="130" cy="143" r="3.500"/>
          <path class="trait" d="M196 184V102H137A4 4 0 0 0 137 110H188V184"/>
          <path class="axe" d="M112 184h160v34h-160z"/>
          <text class="texte" x="24" y="94" font-size="13">Air</text>
          <text class="texte" x="130" y="46" font-size="13" text-anchor="middle">Points de mesure</text>
          <text class="accent" x="206" y="111" font-size="13">Tube de Pitot</text>
          <text class="texte-doux" x="342" y="76" font-size="13" text-anchor="end">Gaine</text>
          <text class="texte" x="192" y="206" font-size="13" text-anchor="middle">Manomètre : Δp (Pa)</text>
        </svg>`,
      caption: "Le tube compare la pression totale, prise face à l'air, et la pression statique. La différence donne la vitesse."
    },
    definitions: [
      { term: "Exactitude", def: "Capacité d'un appareil à donner une valeur proche de la vraie valeur." },
      { term: "Fidélité", def: "Capacité d'un appareil à redonner la même valeur quand on répète la mesure. Un appareil fidèle peut être décalé." },
      { term: "Résolution", def: "Plus petite variation que l'affichage montre. Un thermomètre au centième de degré n'est pas forcément exact au centième." },
      { term: "Erreur maximale tolérée", def: "Plus grand écart admis pour l'appareil par sa notice ou sa norme." },
      { term: "Classe d'exactitude", def: "Pour un manomètre à aiguille, erreur maximale tolérée, en pourcentage de l'étendue de l'échelle. Une classe 1 est plus exacte qu'une classe 2,5." },
      { term: "Étalonnage", def: "Comparaison de l'appareil avec un étalon, dans des conditions connues. Le certificat donne les écarts et leurs incertitudes." },
      { term: "Ajustage", def: "Réglage de l'appareil pour réduire ses écarts. Il se fait après un étalonnage et doit être suivi d'un nouvel étalonnage." }
    ],
    formulas: [
      { tex: "v = \\sqrt{\\dfrac{2 \\times \\Delta p}{\\rho}}", legende: "$v$ : vitesse de l'air au point de mesure (m/s)<br/>$\\Delta p$ : pression dynamique lue avec le tube de Pitot (Pa)<br/>$\\rho$ : masse volumique de l'air, environ 1,2 kg/m³ à 20 °C" },
      { tex: "q_v = 3600 \\times \\bar{v} \\times S", legende: "$q_v$ : débit volumique (m³/h)<br/>$\\bar{v}$ : moyenne des vitesses mesurées (m/s)<br/>$S$ : section de passage (m²)" },
      { tex: "e = \\dfrac{\\text{classe}}{100} \\times E", legende: "$e$ : erreur maximale tolérée d'un manomètre à aiguille (bar)<br/>$E$ : étendue de l'échelle (bar), par exemple 10 bar pour une échelle de 0 à 10 bar" },
      { tex: "e = \\dfrac{x}{100} \\times L + n \\times r", legende: "$e$ : erreur maximale tolérée d'un appareil numérique<br/>$x$ : pourcentage de la lecture (%)<br/>$L$ : valeur lue<br/>$n$ : nombre de digits indiqué par la notice<br/>$r$ : résolution, c'est-à-dire la valeur d'une unité du dernier chiffre" },
      { tex: "q_v = K_v \\times \\sqrt{\\Delta p}", legende: "Débit d'eau dans une vanne d'équilibrage<br/>$q_v$ : débit (m³/h)<br/>$K_v$ : coefficient lu dans la notice pour la position de réglage<br/>$\\Delta p$ : pression différentielle aux prises de la vanne (bar)" }
    ],
    method: {
      title: "Faire un relevé fiable",
      steps: [
        "Écrire la grandeur cherchée et la valeur attendue, lue dans le dossier technique.",
        "Choisir l'appareil : fluide, étendue de mesure, exactitude. Contrôler son état et la date de son étalonnage.",
        "Choisir le point de mesure, loin des coudes et des vannes, puis préparer un accès sûr.",
        "Mettre l'installation dans l'état voulu et attendre qu'elle soit stable.",
        "Faire le zéro si l'appareil le demande, puis relever plusieurs valeurs.",
        "Noter la date, le lieu, l'appareil, les réglages, les valeurs et les unités.",
        "Comparer à la valeur attendue, en tenant compte de l'exactitude de l'appareil."
      ]
    },
    example: {
      statement: "Une gaine circulaire de 315 mm de diamètre doit transporter 1 500 m³/h. Avec un tube de Pitot, un technicien relève des vitesses en plusieurs points et trouve une moyenne de 5,2 m/s. Au centre, il lit une pression dynamique de 21,6 Pa. On prend 1,2 kg/m³ pour l'air.<br/><br/>Calculer la vitesse au centre, le débit et l'écart avec la valeur attendue.",
      steps: [
        "Vitesse au centre :$$v = \\sqrt{\\dfrac{2 \\times 21{,}6}{1{,}2}} = 6{,}0\\ \\text{m/s}$$Elle dépasse la moyenne : c'est normal, l'air est freiné près des parois.",
        "Section de la gaine :$$S = \\dfrac{\\pi \\times 0{,}315^2}{4} = 0{,}0779\\ \\text{m}^2$$",
        "Débit, avec la vitesse moyenne :$$q_v = 3600 \\times 5{,}2 \\times 0{,}0779 \\approx 1\\,458\\ \\text{m}^3\\text{/h}$$",
        "Écart avec la valeur attendue :$$\\dfrac{1\\,458 - 1\\,500}{1\\,500} \\approx -2{,}8\\ \\%$$"
      ],
      answer: "Le débit est d'environ 1 458 m³/h, soit 2,8 % sous la valeur attendue. On compare cet écart à la tolérance du cahier des charges avant de conclure."
    },
    piege: "<strong>Appliquer la classe d'un manomètre à la valeur lue.</strong> Un manomètre de classe 1,6, gradué de 0 à 10 bar, peut se tromper de 0,16 bar partout sur son échelle.<br/><br/>Quand il indique 1 bar, cela représente 16 % de la valeur lue. On choisit donc une échelle adaptée, avec la valeur attendue dans la partie centrale.",
    recap: [
      "Avant de mesurer, on connaît la grandeur, la valeur attendue et l'exactitude de l'appareil.",
      "La classe d'un manomètre s'applique à l'étendue de l'échelle, pas à la valeur lue.",
      "Étalonner, c'est comparer à un étalon. Ajuster, c'est régler. Vérifier, c'est décider si l'appareil convient.",
      "Dans une gaine, le débit se calcule avec la moyenne de plusieurs vitesses, loin des coudes.",
      "Un relevé utile indique la date, le lieu, l'appareil, l'état de l'installation et les unités."
    ]
  },

  quiz: [
    {
      q: "Un thermomètre revient du laboratoire d'étalonnage. Qu'a fait le laboratoire ?",
      options: [
        "Il a réglé le thermomètre pour annuler ses écarts",
        "Il a remplacé la sonde et la pile du thermomètre",
        "Il a comparé le thermomètre à un étalon et noté les écarts",
        "Il a garanti que le thermomètre restera exact pendant un an"
      ],
      answer: 2,
      correction: "L'étalonnage constate les écarts, il ne les supprime pas. Le réglage s'appelle l'ajustage. Un certificat décrit l'appareil le jour de l'essai : il ne garantit pas son comportement futur."
    },
    {
      q: "Un manomètre de classe 1,6 est gradué de 0 à 10 bar. Il indique 2 bar. Quelle est son erreur maximale tolérée ?",
      options: ["0,16 bar", "0,032 bar", "1,6 bar", "0,02 bar"],
      answer: 0,
      correction: "La classe s'applique à toute l'échelle :$$e = \\dfrac{1{,}6}{100} \\times 10 = 0{,}16\\ \\text{bar}$$0,032 bar vient de la classe appliquée à la lecture de 2 bar."
    },
    {
      q: "On veut contrôler une pression d'environ 3 bar. Quatre manomètres de même classe sont disponibles. Lequel choisir ?",
      options: ["0 à 2,5 bar", "0 à 25 bar", "0 à 60 bar", "0 à 6 bar"],
      answer: 3,
      correction: "Avec l'échelle de 0 à 6 bar, la valeur est au milieu et l'erreur tolérée reste faible. L'échelle de 0 à 2,5 bar serait dépassée et l'appareil abîmé. Les deux autres donnent une erreur bien plus grande."
    },
    {
      q: "Comment mesurer l'intensité d'une pompe monophasée avec une pince ampèremétrique ?",
      options: [
        "Placer la pince autour du câble entier, avec tous ses conducteurs",
        "Placer la pince autour d'un seul conducteur actif",
        "Brancher la pince entre la phase et le neutre",
        "Placer la pince autour du conducteur de terre"
      ],
      answer: 1,
      correction: "La pince mesure le champ magnétique créé par un conducteur. Autour du câble entier, les courants aller et retour se compensent et l'affichage est proche de zéro. Cette mesure demande l'habilitation adaptée."
    },
    {
      q: "Un thermomètre infrarouge indique 34 °C sur un tube en cuivre poli où circule de l'eau à 60 °C. Quelle est la cause la plus probable ?",
      options: [
        "L'eau se refroidit fortement en traversant le tube",
        "Le cuivre conduit trop mal la chaleur de l'eau",
        "Le cuivre poli émet peu de rayonnement infrarouge",
        "L'appareil ne mesure que des surfaces froides"
      ],
      answer: 2,
      correction: "Un métal brillant a une faible émissivité : l'appareil reçoit surtout le rayonnement reflété par la pièce. On colle un ruban mat sur le tube, ou l'on utilise une sonde de contact. Le cuivre est au contraire un très bon conducteur."
    },
    {
      q: "Au même point d'une gaine, la pression dynamique lue au tube de Pitot est multipliée par 4. Que devient la vitesse ?",
      options: ["Elle double", "Elle quadruple", "Elle est multipliée par 16", "Elle est divisée par 2"],
      answer: 0,
      correction: "La vitesse varie comme la racine carrée de la pression dynamique, et la racine de 4 vaut 2. Penser que la vitesse est proportionnelle à la pression donnerait 4."
    },
    {
      q: "Un technicien mesure un débit d'air juste après un coude. Pourquoi son résultat est-il douteux ?",
      options: [
        "L'air est plus chaud à la sortie d'un coude",
        "Le débit total diminue à chaque coude",
        "La masse volumique double dans un coude",
        "Les vitesses y sont très mal réparties"
      ],
      answer: 3,
      correction: "Après un coude, l'air se plaque d'un côté et tourbillonne : quelques points ne représentent plus toute la section. Le débit, lui, reste le même avant et après le coude. On mesure plus loin, à la distance demandée par la notice."
    },
    {
      q: "Avant et après une série de mesures de bruit, que doit faire le technicien avec son sonomètre ?",
      options: [
        "Le laisser une heure dans le local à mesurer",
        "Contrôler sa lecture avec un calibreur acoustique",
        "Mesurer sa masse pour détecter un choc",
        "Remplacer la mousse qui protège le microphone"
      ],
      answer: 1,
      correction: "Le calibreur produit un niveau sonore connu, par exemple 94 dB. Si la lecture a changé entre le début et la fin, la série est douteuse. Ce contrôle rapide ne remplace pas l'étalonnage en laboratoire."
    },
    {
      q: "Ventilation arrêtée, on mesure 31 dB(A) dans une chambre. Ventilation en marche, on mesure 32 dB(A). Que conclure ?",
      options: [
        "La ventilation produit à elle seule 32 dB(A) dans la chambre",
        "La ventilation produit à elle seule 1 dB(A) dans la chambre",
        "Le bruit de fond est trop proche pour isoler celui de la ventilation",
        "Le sonomètre est en panne, car l'écart devrait dépasser 10 dB(A)"
      ],
      answer: 2,
      correction: "Les 32 dB(A) contiennent le bruit de la rue et celui de la ventilation. Avec un si petit écart, on ne sait pas les séparer de façon fiable. Les niveaux en décibels ne se soustraient pas : 1 dB(A) n'a pas de sens ici. On recommence à un moment plus calme."
    }
  ],

  exercices: [
    {
      titre: "De la pression à la vitesse de l'air",
      source: null,
      generate() {
        const c = pick([
          { t: "Au refoulement d'une centrale d'air, dans un gymnase", v: [5, 9] },
          { t: "Dans la gaine d'extraction d'une cuisine de restaurant", v: [6, 11] },
          { t: "Dans la gaine de soufflage d'une salle de cinéma", v: [3.5, 7] }
        ]);
        const dp = parseFloat((0.6 * Math.pow(randFloat(c.v[0], c.v[1], 2), 2)).toFixed(1));
        const x = 2 * dp / 1.2, v = parseFloat(Math.sqrt(x).toFixed(1));
        return {
          statement: `${c.t}, Maya place un tube de Pitot face à l'écoulement. Son manomètre différentiel, remis à zéro avant la mesure, indique ${nb(dp, 1)} Pa de pression dynamique. Elle prend 1,2 kg/m³ pour la masse volumique de l'air.<br/><br/>Elle remplit la première ligne de sa feuille de relevé.<br/><br/><strong>Quelle est la vitesse de l'air à ce point, en m/s, arrondie au dixième ?</strong>`,
          answer: v, tolerance: 0.1, unit: 'm/s',
          pieges: [Math.sqrt(dp / 1.2), x, Math.sqrt(2 * dp)],
          hint: "La pression dynamique dépend du carré de la vitesse. Il faut donc finir par une racine carrée.",
          solution: [
            `Relation du tube de Pitot :$$v = \\sqrt{\\dfrac{2 \\times \\Delta p}{\\rho}}$$`,
            `Application :$$v = \\sqrt{\\dfrac{2 \\times ${fr(dp, 1)}}{1{,}2}} = ${fr(v, 1)}\\ \\text{m/s}$$`,
            `Cette vitesse vaut pour un seul point. Il en faut plusieurs pour calculer un débit.`
          ]
        };
      }
    },
    {
      titre: "Débit d'air dans une gaine",
      source: null,
      generate() {
        const c = pick([
          { t: "Un technicien contrôle la ventilation d'une école", D: [200, 250, 315], v: [4, 6] },
          { t: "Une technicienne contrôle l'extraction d'un atelier de menuiserie", D: [250, 315, 400], v: [6, 10] },
          { t: "Un technicien règle le soufflage d'une bibliothèque", D: [315, 355, 400], v: [3.5, 5.5] }
        ]);
        const D = pick(c.D), v0 = randFloat(c.v[0], c.v[1], 1);
        const vs = [0.80, 0.93, 1, 0.94, 0.82].map(k => parseFloat((v0 * k).toFixed(1)));
        const vm = parseFloat((vs.reduce((a, b) => a + b, 0) / 5).toFixed(2));
        const S = parseFloat((Math.PI * (D / 1000) ** 2 / 4).toFixed(4)), q = Math.round(3600 * vm * S);
        return {
          statement: `${c.t}. La gaine est circulaire, de ${D} mm de diamètre intérieur. Aux cinq points demandés par sa méthode de relevé, d'une paroi à l'autre, l'appareil indique : ${vs.map(x => nb(x, 1)).join(' ; ')} m/s. La méthode prévoit une moyenne simple de ces vitesses.<br/><br/>Le résultat sera comparé au débit prévu dans le dossier.<br/><br/><strong>Quel est le débit d'air, en m³/h, arrondi à l'unité ?</strong>`,
          answer: q, tolerance: parseFloat((0.01 * q).toFixed(1)), unit: 'm³/h',
          pieges: [3600 * v0 * S, 3600 * vm * 4 * S, vm * S],
          hint: "Calcule la vitesse moyenne et la section du disque. Le produit des deux donne un débit par seconde.",
          solution: [
            `Vitesse moyenne :$$\\bar{v} = \\dfrac{${vs.map(x => fr(x, 1)).join(' + ')}}{5} = ${fr(vm, 2)}\\ \\text{m/s}$$`,
            `Section :$$S = \\dfrac{\\pi \\times ${fr(D / 1000)}^2}{4} = ${fr(S, 4)}\\ \\text{m}^2$$`,
            `Débit :$$\\begin{aligned} q_v &= 3600 \\times ${fr(vm, 2)} \\times ${fr(S, 4)} \\\\[4pt] q_v &\\approx ${q}\\ \\text{m}^3\\text{/h} \\end{aligned}$$`,
            `Utiliser seulement la vitesse au centre surestimerait le débit.`
          ]
        };
      }
    },
    {
      titre: "Que vaut ce manomètre ?",
      source: null,
      generate() {
        const c = pick([
          "Dans une chaufferie, un manomètre à aiguille contrôle la pression du réseau",
          "Sur un vase d'expansion, un manomètre à aiguille contrôle la pression de gonflage",
          "Dans un local technique, un manomètre à aiguille contrôle la pression d'eau froide"
        ]);
        const E = pick([4, 6, 10, 16]), k = pick([1, 1.6, 2.5]), p = parseFloat((E * rand(25, 70) / 100).toFixed(1));
        const e = Math.round(k * E * 10);
        return {
          statement: `${c}. Il est gradué de 0 à ${E} bar et porte la mention « classe ${nb(k)} ». Il indique ${nb(p, 1)} bar.<br/><br/>Le responsable veut savoir de combien cette lecture peut s'écarter de la pression réelle, si l'appareil respecte sa classe.<br/><br/><strong>Quelle est l'erreur maximale tolérée de ce manomètre, en millibars ?</strong>`,
          answer: e, tolerance: Math.max(0.5, 0.01 * e), unit: 'mbar',
          pieges: [k * p * 10, k * 10],
          hint: "La classe est un pourcentage. Demande-toi à quoi il s'applique : à la valeur lue ou à toute l'échelle ?",
          solution: [
            `La classe s'applique à l'étendue de l'échelle :$$e = \\dfrac{${fr(k)}}{100} \\times ${E} = ${fr(e / 1000)}\\ \\text{bar}$$`,
            `Conversion :$$e = ${e}\\ \\text{mbar}$$`,
            `Par rapport à la valeur lue, cela représente environ ${nb(e / 10 / p, 1)} %.`
          ]
        };
      }
    },
    {
      titre: "Lire la notice d'un appareil numérique",
      source: null,
      generate() {
        const c = pick([
          { t: "Un technicien mesure la tension aux bornes d'un circulateur", L: [224, 239], r: 0.1, d: 1, u: 'V', x: [0.5, 0.8, 1], n: [3, 5] },
          { t: "Une technicienne mesure la température de départ d'un réseau de chauffage", L: [42, 78], r: 0.1, d: 1, u: '°C', x: [0.3, 0.5], n: [2, 4] },
          { t: "Un technicien mesure l'intensité absorbée par un groupe froid", L: [6, 24], r: 0.01, d: 2, u: 'A', x: [1.5, 2], n: [5, 8] }
        ]);
        const L = randFloat(c.L[0], c.L[1], c.d), x = pick(c.x), n = pick(c.n);
        const e = parseFloat((x * L / 100 + n * c.r).toFixed(2));
        return {
          statement: `${c.t}. L'appareil affiche ${nb(L, c.d)} ${c.u}. Sa résolution est de ${nb(c.r, c.d)} ${c.u}. La notice donne l'exactitude suivante : ± (${nb(x, 1)} % de la lecture + ${n} digits).<br/><br/>Cette information doit figurer sur la feuille de relevé, à côté de la valeur.<br/><br/><strong>Quelle est l'erreur maximale tolérée pour cette lecture, en ${c.u}, arrondie au centième ?</strong>`,
          answer: e, tolerance: 0.011, unit: c.u,
          pieges: [x * L / 100, x * L / 100 + n, n * c.r],
          hint: "Un digit est une unité du dernier chiffre affiché : sa valeur est donc la résolution. Additionne les deux parts.",
          solution: [
            `Part liée à la lecture :$$\\dfrac{${fr(x, 1)}}{100} \\times ${fr(L, c.d)} \\approx ${fr(x * L / 100, 3)}\\ \\text{${c.u}}$$`,
            `Part liée aux digits :$$${n} \\times ${fr(c.r, c.d)} = ${fr(n * c.r, 2)}\\ \\text{${c.u}}$$`,
            `Erreur maximale tolérée :$$e \\approx ${fr(e, 2)}\\ \\text{${c.u}}$$`
          ]
        };
      }
    },
    {
      titre: "Débit d'eau dans une vanne d'équilibrage",
      source: null,
      generate() {
        const c = pick([
          { t: "Un technicien équilibre les colonnes de chauffage d'une résidence", k: [1.5, 6] },
          { t: "Une technicienne contrôle le circuit d'une batterie froide, dans un musée", k: [5, 14] },
          { t: "Un technicien règle les départs d'une sous-station", k: [8, 25] }
        ]);
        const Kv = randFloat(c.k[0], c.k[1], 1), dp = rand(3, 20), r = Math.sqrt(dp / 100), q = parseFloat((Kv * r).toFixed(2));
        return {
          statement: `${c.t} et branche un manomètre différentiel sur les deux prises d'une vanne d'équilibrage. L'écran indique ${dp} kPa. Pour la position de réglage de la vanne, la notice donne un $K_v$ de ${nb(Kv, 1)}, avec un débit en m³/h et une pression différentielle en bar.<br/><br/>On compare ensuite le résultat au débit prévu.<br/><br/><strong>Quel est le débit d'eau dans la vanne, en m³/h, arrondi au centième ?</strong>`,
          answer: q, tolerance: Math.max(0.011, parseFloat((0.015 * q).toFixed(3))), unit: 'm³/h',
          pieges: [Kv * Math.sqrt(dp), Kv * dp / 100],
          hint: "La notice demande une pression en bar. Convertis d'abord : 100 kPa font 1 bar.",
          solution: [
            `Conversion :$$${dp}\\ \\text{kPa} = ${fr(dp / 100, 2)}\\ \\text{bar}$$`,
            `Débit :$$\\begin{aligned} q_v &= K_v \\times \\sqrt{\\Delta p} \\\\[4pt] q_v &= ${fr(Kv, 1)} \\times \\sqrt{${fr(dp / 100, 2)}} \\\\[4pt] q_v &\\approx ${fr(q, 2)}\\ \\text{m}^3\\text{/h} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: "Contrôler un réseau de radiateurs en mi-saison",
      type: 'libre',
      source: "D'après le sujet de BTS FED, session 2018",
      enonce: "Le circulateur du réseau de radiateurs d'une piscine est prévu pour 3 m³/h et 4 m de colonne d'eau. En mi-saison, un technicien relève sur place :<br/>température de départ : 40 °C ;<br/>température de retour : 30 °C ;<br/>débit : 2 m³/h ;<br/>pression différentielle du circulateur : 0,4 bar.<br/><br/>On prend 1,16 kWh/(m³·K) pour l'eau, et 1 bar pour 10,2 m de colonne d'eau.<br/><br/><strong>1. Avec quel appareil relever chaque grandeur ?<br/>2. Quelle puissance le réseau distribue-t-il ?<br/>3. Compare la hauteur manométrique mesurée à la valeur prévue. Que peux-tu en déduire sur le réglage du circulateur ?</strong>",
      correction: [
        "<strong>1.</strong> Températures : deux sondes de contact bien isolées de l'air, ou deux sondes en doigt de gant.<br/><br/>Débit : un débitmètre à ultrasons posé sur le tube, un compteur, ou une vanne d'équilibrage avec prises de pression.<br/><br/>Pression : un manomètre différentiel branché entre l'aspiration et le refoulement.",
        "<strong>2.</strong> Puissance distribuée :$$\\begin{aligned} P &= 1{,}16 \\times q_v \\times \\Delta \\theta \\\\[4pt] P &= 1{,}16 \\times 2 \\times (40 - 30) \\\\[4pt] P &= 23{,}2\\ \\text{kW} \\end{aligned}$$",
        "<strong>3.</strong> Hauteur mesurée :$$0{,}4 \\times 10{,}2 \\approx 4{,}1\\ \\text{m}$$Elle est presque égale aux 4 m prévus, alors que le débit a baissé d'un tiers. Le circulateur garde donc une pression différentielle constante : il est à vitesse variable, réglé en pression constante."
      ]
    },
    {
      titre: "Une pompe qui débite trop peu",
      type: 'libre',
      source: "D'après le sujet de BTS FED, session 2017",
      enonce: "Pendant l'essai d'une pompe de charge, deux manomètres indiquent 2 bar à l'aspiration et 2,6 bar au refoulement. Ils sont à la même hauteur. Le débit mesuré est de 27,5 m³/h, pour 30,8 m³/h attendus.<br/><br/>Les deux manomètres sont gradués de 0 à 6 bar, de classe 1,6.<br/><br/><strong>1. Calcule la différence de pression et l'écart relatif sur le débit.<br/>2. Calcule l'erreur maximale tolérée de chaque manomètre. Que vaut-elle dans le cas le plus défavorable pour la différence ?<br/>3. Quel appareil conseilles-tu pour un essai plus sûr ?</strong>",
      correction: [
        "<strong>1.</strong> Différence de pression :$$2{,}6 - 2 = 0{,}6\\ \\text{bar}$$Écart relatif sur le débit :$$\\dfrac{27{,}5 - 30{,}8}{30{,}8} \\approx -10{,}7\\ \\%$$",
        "<strong>2.</strong> Pour chaque manomètre :$$e = \\dfrac{1{,}6}{100} \\times 6 = 0{,}096\\ \\text{bar}$$Dans le cas le plus défavorable, les deux erreurs s'ajoutent : 0,19 bar environ. C'est près d'un tiers des 0,6 bar mesurés. La différence est donc mal connue.",
        "<strong>3.</strong> Un seul manomètre différentiel, avec une étendue proche de 1 bar. Il mesure directement la différence.<br/><br/>À défaut, on lit les deux pressions avec le même manomètre, branché tour à tour sur les deux prises. Un décalage constant de l'appareil s'annule alors dans la différence."
      ]
    }
  ],

  probleme: {
    context: "Une technicienne contrôle le soufflage d'une salle de réunion avant la réception. La gaine est rectangulaire, de 500 mm sur 300 mm. Le débit prévu est de 3 500 m³/h, avec une tolérance de 5 % fixée par le cahier des charges.<br/><br/>Elle divise la section en quatre zones égales et mesure la pression dynamique au centre de chacune : 15,0 Pa, 21,6 Pa, 29,4 Pa et 21,6 Pa. On prend 1,2 kg/m³ pour l'air.<br/><br/>Son thermomètre affiche 28,4 °C dans la gaine, avec une résolution de 0,1 °C. Sa notice indique ± (0,5 % de la lecture + 2 digits).",
    tasks: [
      "Calculer la vitesse de l'air dans chaque zone, puis la vitesse moyenne.",
      "Calculer le débit et conclure par rapport au cahier des charges.",
      "Calculer l'erreur maximale tolérée sur la température lue.",
      "Citer les informations à noter sur la feuille de relevé et deux causes possibles de l'écart de débit."
    ],
    solutions: [
      "Première zone :$$v_1 = \\sqrt{\\dfrac{2 \\times 15}{1{,}2}} = 5{,}0\\ \\text{m/s}$$De la même façon, on trouve 6,0 m/s, 7,0 m/s et 6,0 m/s.<br/><br/>Vitesse moyenne :$$\\bar{v} = \\dfrac{5 + 6 + 7 + 6}{4} = 6{,}0\\ \\text{m/s}$$On fait la moyenne des vitesses, pas celle des pressions.",
      "Section :$$S = 0{,}5 \\times 0{,}3 = 0{,}15\\ \\text{m}^2$$Débit :$$q_v = 3600 \\times 6{,}0 \\times 0{,}15 = 3\\,240\\ \\text{m}^3\\text{/h}$$Écart relatif :$$\\dfrac{3\\,240 - 3\\,500}{3\\,500} \\approx -7{,}4\\ \\%$$L'écart dépasse la tolérance de 5 % : le débit n'est pas conforme.",
      "Erreur maximale tolérée :$$\\begin{aligned} e &= \\dfrac{0{,}5}{100} \\times 28{,}4 + 2 \\times 0{,}1 \\\\[8pt] e &= 0{,}142 + 0{,}2 \\approx 0{,}34\\ \\text{°C} \\end{aligned}$$",
      "La feuille indique la date, le lieu et le point de mesure, l'appareil et la date de son étalonnage, l'état de l'installation, les quatre valeurs, les unités et le nom de l'opérateur.<br/><br/>Causes possibles : un filtre encrassé, un registre trop fermé, une vitesse de ventilateur trop basse ou une fuite en amont. Il faut aussi vérifier que le point de mesure est assez loin d'un coude."
    ],
    finalAnswer: "La vitesse moyenne est de 6,0 m/s et le débit de 3 240 m³/h, soit 7,4 % sous la valeur prévue. Le débit n'est pas conforme. La température est connue à 0,34 °C près. On cherche la cause, on corrige, puis on refait la mesure au même point."
  }
});
