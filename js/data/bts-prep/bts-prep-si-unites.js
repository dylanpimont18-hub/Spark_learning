/* =========================================================
   Spark Learning – data/bts-prep/bts-prep-si-unites.js
   Remise à niveau : unités du Système international
   ========================================================= */

window.MODULES.push({
  id: 'bts-prep-si-unites',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Unités du Système international',
  subtitle: 'Unités de base, unités dérivées, préfixes et vérification d\'un calcul',
  keywords: ['Système international', 'Unité dérivée', 'Préfixe', 'Pascal et bar', 'Joule et kilowattheure', 'Kelvin', 'Homogénéité'],

  cours: {
    intro: 'Sur un chantier, le manomètre est gradué en bar, la notice de la pompe donne des kilopascals et la formule du cours demande des pascals. La facture compte des kilowattheures, la documentation technique des mégajoules.<br/><br/>Un résultat dans la mauvaise unité peut faire choisir une pompe dix fois trop forte. En 1999, une sonde spatiale a même été perdue près de Mars : deux équipes n\'utilisaient pas la même unité.',
    principe: 'Le Système international (SI) repose sur <strong>sept unités de base</strong>. Toutes les autres sont des combinaisons de celles-ci : le newton, le pascal, le joule ou le watt.<br/><br/><strong>Un préfixe multiplie l\'unité</strong> par une puissance de 10. D\'un préfixe au suivant, sur le schéma, le facteur est de 1 000.<br/><br/><strong>Une formule est écrite pour les unités SI.</strong> On convertit donc les données avant de calculer, et on choisit une unité lisible à la fin.<br/><br/><strong>Les unités permettent de vérifier une formule.</strong> Les deux côtés d\'une égalité doivent avoir la même unité. Si ce n\'est pas le cas, la formule est fausse, même si le nombre paraît raisonnable.',
    diagram: {
      title: 'Les préfixes, de 1 000 en 1 000',
      svg: `
        <svg viewBox="0 0 360 190" role="img" aria-labelledby="psi-t psi-d">
          <title id="psi-t">Échelle des préfixes, du pico au téra</title>
          <desc id="psi-d">Un axe horizontal porte neuf repères : pico, nano, micro, milli, l'unité, kilo, méga, giga et téra. Chaque repère vaut mille fois le précédent. Un exemple d'unité est donné pour six d'entre eux.</desc>
          <path class="axe" d="M10 90H350"/>
          <path class="trait" d="M20 82V98M60 82V98M100 82V98M140 82V98M180 78V102M220 82V98M260 82V98M300 82V98M340 82V98"/>
          <path class="chaud" d="M180 46L220 46M212.8 42.5L220 46L212.8 49.5"/>
          <text class="accent" x="200" y="34" font-size="13" text-anchor="middle">× 1 000</text>
          <text class="accent" x="20" y="72" font-size="15" text-anchor="middle">p</text>
          <text class="accent" x="60" y="72" font-size="15" text-anchor="middle">n</text>
          <text class="accent" x="100" y="72" font-size="15" text-anchor="middle">µ</text>
          <text class="accent" x="140" y="72" font-size="15" text-anchor="middle">m</text>
          <text class="accent" x="180" y="72" font-size="13" text-anchor="middle">unité</text>
          <text class="accent" x="220" y="72" font-size="15" text-anchor="middle">k</text>
          <text class="accent" x="260" y="72" font-size="15" text-anchor="middle">M</text>
          <text class="accent" x="300" y="72" font-size="15" text-anchor="middle">G</text>
          <text class="accent" x="340" y="72" font-size="15" text-anchor="middle">T</text>
          <text class="texte" x="20" y="118" font-size="13" text-anchor="middle">10⁻¹²</text>
          <text class="texte" x="60" y="118" font-size="13" text-anchor="middle">10⁻⁹</text>
          <text class="texte" x="100" y="118" font-size="13" text-anchor="middle">10⁻⁶</text>
          <text class="texte" x="140" y="118" font-size="13" text-anchor="middle">10⁻³</text>
          <text class="texte" x="180" y="118" font-size="13" text-anchor="middle">1</text>
          <text class="texte" x="220" y="118" font-size="13" text-anchor="middle">10³</text>
          <text class="texte" x="260" y="118" font-size="13" text-anchor="middle">10⁶</text>
          <text class="texte" x="300" y="118" font-size="13" text-anchor="middle">10⁹</text>
          <text class="texte" x="340" y="118" font-size="13" text-anchor="middle">10¹²</text>
          <path class="pointille" d="M10 134H350"/>
          <text class="texte-doux" x="100" y="156" font-size="13" text-anchor="middle">µF</text>
          <text class="texte-doux" x="140" y="156" font-size="13" text-anchor="middle">mA</text>
          <text class="texte-doux" x="180" y="156" font-size="13" text-anchor="middle">W</text>
          <text class="texte-doux" x="220" y="156" font-size="13" text-anchor="middle">kPa</text>
          <text class="texte-doux" x="260" y="156" font-size="13" text-anchor="middle">MW</text>
          <text class="texte-doux" x="300" y="156" font-size="13" text-anchor="middle">GJ</text>
          <text class="texte-doux" x="180" y="180" font-size="13" text-anchor="middle">exemples du métier</text>
        </svg>`,
      caption: 'Vers la droite, chaque repère vaut 1 000 fois le précédent. Attention à la casse : « m » signifie milli et « M » méga.'
    },
    definitions: [
      { term: 'Les sept unités de base', def: 'Mètre (m) pour la longueur, kilogramme (kg) pour la masse, seconde (s) pour le temps, ampère (A) pour l\'intensité électrique, kelvin (K) pour la température, mole (mol) pour la quantité de matière, candela (cd) pour l\'intensité lumineuse.' },
      { term: 'Unité dérivée', def: 'Unité construite à partir des unités de base. Le newton (N) vaut 1 kg·m/s², le pascal (Pa) 1 N/m², le joule (J) 1 N·m, le watt (W) 1 J/s, le volt (V) 1 W/A et l\'ohm (Ω) 1 V/A.' },
      { term: 'Bar', def: 'Unité de pression courante sur les chantiers, mais hors SI. 1 bar vaut 100 000 Pa, soit 100 kPa. Donc 1 MPa vaut 10 bar.' },
      { term: 'Kilowattheure (kWh)', def: 'Énergie fournie par une puissance de 1 kW pendant 1 heure. Ce n\'est pas une unité SI : 1 kWh vaut 3,6 millions de joules, soit 3,6 MJ.' },
      { term: 'Kelvin et degré Celsius', def: 'Une température se convertit en ajoutant 273,15 aux degrés Celsius. Un écart de température, lui, a la même valeur dans les deux unités.' },
      { term: 'Mole (mol)', def: 'Quantité de matière qui regroupe $6{,}02 \\times 10^{23}$ molécules ou atomes. On la calcule en divisant la masse par la masse molaire.' },
      { term: 'Formule homogène', def: 'Formule dont les deux côtés s\'expriment dans la même unité.' }
    ],
    formulas: [
      { tex: 'p = \\dfrac{F}{S}', legende: '$p$ : pression (Pa)<br/>$F$ : force (N)<br/>$S$ : surface (m²)' },
      { tex: 'E = P \\times t', legende: '$E$ : énergie (J)<br/>$P$ : puissance (W)<br/>$t$ : durée (s)<br/>Avec des kW et des heures, on obtient des kWh.' },
      { tex: '\\begin{aligned} 1\\ \\text{bar} &= 10^5\\ \\text{Pa} = 100\\ \\text{kPa} \\\\[4pt] 1\\ \\text{kWh} &= 3{,}6\\ \\text{MJ} \\end{aligned}', legende: 'Les deux conversions les plus utilisées en génie climatique' },
      { tex: 'v_{\\text{m/s}} = \\dfrac{v_{\\text{km/h}}}{3{,}6}', legende: '1 km compte 1 000 m et 1 h compte 3 600 s, d\'où le facteur 3,6' },
      { tex: 'T = \\theta + 273{,}15', legende: '$T$ : température en kelvins (K)<br/>$\\theta$ : température en degrés Celsius (°C)' },
      { tex: 'n = \\dfrac{m}{M}', legende: '$n$ : quantité de matière (mol)<br/>$m$ : masse (g)<br/>$M$ : masse molaire (g/mol)' }
    ],
    method: {
      title: 'Mener un calcul sans se tromper d\'unité',
      steps: [
        'Écrire chaque donnée avec son unité, puis la convertir en unité SI.',
        'Pour convertir, remplacer l\'unité par sa valeur : dans 72 km/h, mettre 1 000 m à la place de km et 3 600 s à la place de h.',
        'Vérifier la formule en remplaçant chaque grandeur par son unité : les deux côtés doivent être identiques.',
        'Calculer, puis écrire le résultat avec l\'unité SI obtenue.',
        'Passer à une unité lisible et comparer à un ordre de grandeur connu.'
      ]
    },
    example: {
      statement: 'Une pompe absorbe 5,5 kW pendant 8 heures. Sa notice annonce une pression de 6 bar.<br/><br/>Exprimer l\'énergie consommée en kWh puis en MJ, et la pression en Pa puis en MPa.',
      steps: [
        'Énergie en kilowattheures :$$E = 5{,}5 \\times 8 = 44\\ \\text{kWh}$$',
        'Énergie en mégajoules, avec 1 kWh = 3,6 MJ :$$E = 44 \\times 3{,}6 = 158{,}4\\ \\text{MJ}$$',
        'Pression en pascals :$$p = 6 \\times 10^5\\ \\text{Pa}$$',
        'Pression en mégapascals :$$p = \\dfrac{6 \\times 10^5}{10^6} = 0{,}6\\ \\text{MPa}$$'
      ],
      answer: 'La pompe consomme 44 kWh, soit 158,4 MJ. La pression de 6 bar vaut 600 000 Pa, soit 0,6 MPa.'
    },
    piege: '<strong>Ajouter 273,15 à un écart de température.</strong> Une pièce passe de 18 °C à 21 °C : l\'écart est de 3 °C, donc de 3 K, et non de 276 K. En kelvins, les deux températures sont décalées de la même valeur, qui disparaît dans la soustraction.<br/><br/>Autre point de vigilance : l\'unité SI de masse est le kilogramme, pas le gramme. Une masse de 500 g s\'écrit 0,5 kg dans une formule de mécanique.',
    recap: [
      'Le SI compte sept unités de base ; les autres unités s\'en déduisent.',
      'Une formule s\'utilise avec des unités SI, sauf indication contraire.',
      '1 bar vaut 100 kPa et 1 kWh vaut 3,6 MJ.',
      'Un écart de température a la même valeur en °C et en K.',
      'Les deux côtés d\'une formule doivent avoir la même unité : c\'est le contrôle le plus rapide.'
    ]
  },

  quiz: [
    {
      q: 'Laquelle de ces unités fait partie des sept unités de base du Système international ?',
      options: ['Le newton', 'Le watt', 'Le kelvin', 'Le pascal'],
      answer: 2,
      correction: 'Le kelvin est l\'unité de base de la température. Le newton, le watt et le pascal sont des unités dérivées, construites avec le kilogramme, le mètre et la seconde.'
    },
    {
      q: 'Un manomètre indique 4 bar sur un réseau d\'eau. Quelle est cette pression en kPa ?',
      options: ['40 kPa', '400 kPa', '4 000 kPa', '0,04 kPa'],
      answer: 1,
      correction: '1 bar vaut 100 kPa, donc 4 bar valent 400 kPa. La valeur 4 000 vient d\'un facteur 1 000, qui est celui du préfixe « kilo », pas celui du bar.'
    },
    {
      q: 'Un essai de tuyauterie est prévu à 2,5 MPa. Quelle valeur doit afficher un manomètre gradué en bar ?',
      options: ['0,25 bar', '2,5 bar', '250 bar', '25 bar'],
      answer: 3,
      correction: '$2{,}5\\ \\text{MPa} = 25 \\times 10^5\\ \\text{Pa}$, soit 25 bar. Le repère à garder : 1 MPa vaut 10 bar. La valeur 0,25 vient d\'une division au lieu d\'une multiplication.'
    },
    {
      q: 'Le vent souffle à 72 km/h sur une unité extérieure en toiture. Quelle est cette vitesse en m/s ?',
      options: ['20 m/s', '259 m/s', '1,2 m/s', '7,2 m/s'],
      answer: 0,
      correction: '$\\dfrac{72}{3{,}6} = 20$ m/s. La valeur 259 vient d\'une multiplication par 3,6. La valeur 1,2 vient d\'une division par 60, comme si le résultat était en km par minute.'
    },
    {
      q: 'Une résistance électrique de 5 kW chauffe un ballon pendant 2 heures. Quelle énergie a-t-elle fournie ?',
      options: ['10 MJ', '2,8 MJ', '36 MJ', '600 MJ'],
      answer: 2,
      correction: '$5 \\times 2 = 10$ kWh, puis $10 \\times 3{,}6 = 36$ MJ. La valeur 10 est en kWh, pas en MJ. La valeur 2,8 vient d\'une division par 3,6.'
    },
    {
      q: 'La température d\'un local passe de 15 °C à 20 °C. De combien de kelvins a-t-elle augmenté ?',
      options: ['278,15 K', '5 K', '293,15 K', '1,3 K'],
      answer: 1,
      correction: 'Un écart de 5 °C est un écart de 5 K. On n\'ajoute 273,15 que pour convertir une température : 293,15 K est la température finale, pas l\'augmentation.'
    },
    {
      q: 'Un capteur affiche une température de 350 K. Quelle est cette température en degrés Celsius ?',
      options: ['623,15 °C', '350 °C', '−76,85 °C', '76,85 °C'],
      answer: 3,
      correction: '$350 - 273{,}15 = 76{,}85$ °C. La valeur 623,15 vient d\'une addition : ce serait le bon geste pour passer de °C en K.'
    },
    {
      q: 'Le débit massique est en kg/s, la capacité thermique en J/(kg·K) et l\'écart de température en K. Quelle est l\'unité de leur produit ?',
      options: ['Le watt', 'Le joule', 'Le joule par kelvin', 'Le pascal'],
      answer: 0,
      correction: 'Les kg et les K se simplifient. Il reste des J/s, c\'est-à-dire des watts : le produit est une puissance. On obtiendrait des joules avec une masse en kg à la place du débit.'
    },
    {
      q: 'Que signifie l\'écriture « 15 mW » sur la fiche d\'un émetteur radio ?',
      options: ['Quinze millions de watts', 'Quinze microwatts', 'Quinze millièmes de watt', 'Quinze mille watts'],
      answer: 2,
      correction: 'Le « m » minuscule signifie milli, soit un millième. Un « M » majuscule signifierait un million. Entre les deux écritures, le rapport est d\'un milliard.'
    },
    {
      q: 'Une facture étrangère annonce une consommation de gaz de 3 600 MJ. À combien de kilowattheures cela correspond-il ?',
      options: ['12 960 kWh', '1 000 kWh', '3,6 kWh', '3 600 kWh'],
      answer: 1,
      correction: '1 kWh vaut 3,6 MJ :$$\\dfrac{3600}{3{,}6} = 1000\\ \\text{kWh}$$La valeur 12 960 vient d\'une multiplication par 3,6.'
    },
    {
      q: 'Quelle combinaison d\'unités donne un pascal ?',
      options: ['N·m', 'N/m', 'J/s', 'N/m²'],
      answer: 3,
      correction: 'Une pression est une force répartie sur une surface, donc des newtons par mètre carré. Le produit N·m donne des joules, et J/s des watts.'
    },
    {
      q: 'La combustion d\'un gaz produit 44 g de dioxyde de carbone, de masse molaire 44 g/mol. Quelle quantité de matière cela représente-t-il ?',
      options: ['1 mol', '44 mol', '1 936 mol', '0,044 mol'],
      answer: 0,
      correction: 'On divise la masse par la masse molaire : $\\dfrac{44}{44} = 1$ mol. La valeur 1 936 vient d\'une multiplication, et 0,044 d\'une masse mise en kilogrammes alors que la masse molaire est en g/mol.'
    }
  ],

  exercices: [
    {
      titre: 'Lire une notice en kilopascals',
      source: null,
      generate() {
        const cas = pick([
          { t: 'règle la pression d\'un vase d\'expansion', k: [12, 30], s: 5 },
          { t: 'contrôle un réducteur de pression d\'eau froide', k: [25, 45], s: 10 },
          { t: 'prépare l\'essai d\'un réseau de chauffage', k: [30, 60], s: 10 }
        ]);
        const kpa = cas.s * rand(cas.k[0], cas.k[1]), b = parseFloat((kpa / 100).toFixed(2));
        return {
          statement: `Thomas ${cas.t}. La notice demande une pression de ${kpa} kPa, mais son manomètre est gradué en bar. S'il se trompe d'un facteur 10, il risque d'abîmer l'installation.<br/><br/><strong>Quelle pression doit-il lire sur son manomètre, en bar ?</strong> Donne la valeur exacte.`,
          answer: b, tolerance: 0.01, unit: 'bar',
          pieges: [kpa / 10, kpa / 1000, kpa * 100],
          hint: 'Passe par les pascals : 1 kPa vaut 1 000 Pa et 1 bar vaut 100 000 Pa.',
          solution: [
            `Pression en pascals :$$${kpa} \\times 1000 = ${kpa * 1000}\\ \\text{Pa}$$`,
            `Pression en bar :$$\\dfrac{${kpa * 1000}}{100\\,000} = ${fr(b)}\\ \\text{bar}$$`,
            'À retenir : 1 bar vaut 100 kPa. On pouvait diviser directement par 100.'
          ]
        };
      }
    },
    {
      titre: 'Consommation d\'un appareil en kilowattheures',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Le chauffe-eau d\'un vestiaire', p: [24, 36], m: [45, 200], f: 'par jour' },
          { t: 'Un convecteur de bureau', p: [10, 20], m: [150, 400], f: 'par jour' },
          { t: 'Le sèche-mains d\'un restaurant', p: [14, 24], m: [30, 90], f: 'par jour' }
        ]);
        const p = 100 * rand(cas.p[0], cas.p[1]), m = 5 * rand(cas.m[0] / 5, cas.m[1] / 5);
        const e = parseFloat((p * m / 60000).toFixed(2));
        return {
          statement: `${cas.t} a une puissance de ${nb(p)} W. Il fonctionne ${m} minutes ${cas.f}. Le gestionnaire du bâtiment veut comparer cette consommation à sa facture, qui est en kilowattheures.<br/><br/><strong>Quelle énergie l'appareil consomme-t-il chaque jour, en kWh, arrondie au centième ?</strong>`,
          answer: e, tolerance: Math.max(0.01, 0.01 * e), unit: 'kWh',
          pieges: [p * m / 1000, p * m / 3.6e6, p * m / 60],
          hint: 'Pour obtenir des kilowattheures, il faut une puissance en kilowatts et une durée en heures.',
          solution: [
            `Puissance en kilowatts :$$\\dfrac{${p}}{1000} = ${fr(p / 1000)}\\ \\text{kW}$$`,
            `Durée en heures, laissée en fraction pour ne pas arrondir :$$t = \\dfrac{${m}}{60}\\ \\text{h}$$`,
            `Énergie consommée :$$E = ${fr(p / 1000)} \\times \\dfrac{${m}}{60} \\approx ${fr(e, 2)}\\ \\text{kWh}$$`
          ]
        };
      }
    },
    {
      titre: 'Puissance fournie à l\'air par un ventilateur',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la ventilation d\'une salle de classe', q: [8, 14], d: [15, 30] },
          { t: 'l\'extraction d\'une cuisine de restaurant', q: [25, 50], d: [25, 45] },
          { t: 'la centrale d\'air d\'un amphithéâtre', q: [60, 110], d: [50, 90] }
        ]);
        let q, dp;
        do { q = 100 * rand(cas.q[0], cas.q[1]); dp = 10 * rand(cas.d[0], cas.d[1]); } while (q % 3600 === 0);
        const p = Math.round(q * dp / 3600);
        return {
          statement: `Le ventilateur prévu pour ${cas.t} doit souffler ${nb(q)} m³/h en créant une différence de pression de ${dp} Pa. La puissance fournie à l'air est le produit du débit par la différence de pression, avec toutes les grandeurs en unités SI.<br/><br/>Aïcha veut vérifier que l'appareil du catalogue est assez puissant.<br/><br/><strong>Quelle puissance le ventilateur fournit-il à l'air, en W, arrondie à l'unité ?</strong>`,
          answer: p, tolerance: Math.max(1, 0.01 * p), unit: 'W',
          pieges: [q * dp, q * dp / 60, q * dp / 1000],
          hint: 'L\'unité SI de débit est le m³/s. Combien y a-t-il de secondes dans une heure ?',
          solution: [
            `Le débit doit être en m³/s. On divise par 3 600 :$$q_v = \\dfrac{${q}}{3600}\\ \\text{m}^3\\text{/s}$$`,
            `Puissance fournie à l'air :$$P = \\dfrac{${q}}{3600} \\times ${dp} \\approx ${p}\\ \\text{W}$$`,
            'Contrôle des unités : des m³/s multipliés par des N/m² donnent des N·m/s, donc des J/s, donc des watts.'
          ]
        };
      }
    },
    {
      titre: 'Quantité de matière d\'un gaz',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Un chauffagiste étudie la combustion du méthane, le principal gaz du gaz naturel', n: 'méthane', M: 16, m: [5, 40] },
          { t: 'Un frigoriste pèse une charge de dioxyde de carbone, utilisé comme fluide frigorigène', n: 'dioxyde de carbone', M: 44, m: [8, 60] },
          { t: 'Une technicienne prépare une bouteille de propane pour un chauffage de chantier', n: 'propane', M: 44, m: [50, 130] }
        ]);
        const m = parseFloat((rand(cas.m[0], cas.m[1]) / 10).toFixed(1)), g = Math.round(m * 1000);
        const n = parseFloat((g / cas.M).toFixed(1));
        return {
          statement: `${cas.t}. La masse à prendre en compte est de ${nb(m)} kg de ${cas.n}, dont la masse molaire est de ${cas.M} g/mol. Pour la suite du calcul, il faut connaître la quantité de matière.<br/><br/><strong>Combien de moles de ${cas.n} cette masse représente-t-elle, au dixième près ?</strong>`,
          answer: n, tolerance: Math.max(0.1, 0.005 * n), unit: 'mol',
          pieges: [m / cas.M, g * cas.M, m * cas.M],
          hint: 'La masse molaire est en grammes par mole. Dans quelle unité faut-il mettre la masse avant de diviser ?',
          solution: [
            `Masse en grammes :$$${fr(m)} \\times 1000 = ${g}\\ \\text{g}$$`,
            `Quantité de matière :$$n = \\dfrac{m}{M} = \\dfrac{${g}}{${cas.M}} \\approx ${fr(n, 1)}\\ \\text{mol}$$`
          ]
        };
      }
    },
    {
      titre: 'Contrainte dans une tige de suspension',
      type: 'libre',
      source: null,
      enonce: 'Une unité de ventilation est suspendue à une dalle par quatre tiges filetées. Chaque tige supporte une force de 3 kN. Sa section utile est de 50 mm². La contrainte dans la tige est le rapport de la force sur la section, comme une pression.<br/><br/>La fiche de la tige limite la contrainte à 100 MPa.<br/><br/><strong>1. Convertis la force et la section en unités SI.<br/>2. Calcule la contrainte en Pa, puis en MPa.<br/>3. La tige convient-elle ? Quelle valeur aurait-on trouvée en écrivant que 1 mm² vaut $10^{-3}$ m² ?</strong>',
      correction: [
        '<strong>1.</strong> Force : 3 kN = 3 000 N.<br/><br/>Section : 1 mm² vaut $10^{-6}$ m², donc :$$S = 50 \\times 10^{-6}\\ \\text{m}^2$$',
        '<strong>2.</strong> Contrainte :$$\\begin{aligned} \\sigma &= \\dfrac{F}{S} \\\\[8pt] \\sigma &= \\dfrac{3000}{50 \\times 10^{-6}} \\\\[8pt] \\sigma &= 60 \\times 10^6\\ \\text{Pa} = 60\\ \\text{MPa} \\end{aligned}$$',
        '<strong>3.</strong> 60 MPa est inférieur à 100 MPa : la tige convient.<br/><br/>Avec $10^{-3}$, la section serait mille fois trop grande et la contrainte tomberait à 0,06 MPa. Le résultat semblerait très rassurant, mais il serait faux.'
      ]
    },
    {
      titre: 'Tester des formules avec leurs unités',
      type: 'libre',
      source: null,
      enonce: 'Un étudiant a oublié trois formules et hésite entre plusieurs écritures. Il décide de les tester avec les unités. Rappels : 1 W = 1 J/s, 1 J = 1 N·m, 1 V = 1 W/A et 1 Ω = 1 V/A.<br/><br/><strong>1. La puissance d\'un treuil est-elle $F \\times v$ ou $\\dfrac{F}{v}$, avec une force en N et une vitesse en m/s ?<br/>2. L\'énergie dépensée par un radiateur est-elle $P \\times t$ ou $\\dfrac{P}{t}$, avec une puissance en W et une durée en s ?<br/>3. Vérifie que le produit $R \\times I$ donne bien des volts.<br/>4. Une formule homogène est-elle forcément juste ?</strong>',
      correction: [
        '<strong>1.</strong> Le produit $F \\times v$ donne des N·m/s, donc des J/s, donc des watts. La bonne écriture est $P = F \\times v$.<br/><br/>Le quotient donnerait des N·s/m, qui ne sont pas des watts.',
        '<strong>2.</strong> Le produit $P \\times t$ donne des J/s multipliés par des s, donc des joules. La bonne écriture est $E = P \\times t$.',
        '<strong>3.</strong> $R \\times I$ est en Ω·A. Comme 1 Ω vaut 1 V/A, les ampères se simplifient et il reste des volts.',
        '<strong>4.</strong> Non. Les unités ne voient pas un coefficient sans unité : $E = 2 \\times P \\times t$ serait homogène, mais donnerait le double. Le contrôle élimine des formules fausses, il ne prouve pas qu\'une formule est juste.'
      ]
    }
  ],

  probleme: {
    context: 'Un bureau d\'études dimensionne le chauffage d\'un entrepôt de 5 000 m³. La température intérieure doit être de 18 °C quand il fait −10 °C dehors. Le coefficient de déperdition du bâtiment est $G = 0{,}5$ W/(m³·K) : chaque mètre cube perd 0,5 W par kelvin d\'écart.<br/><br/>Sur une année, les besoins de chaleur sont les mêmes que si le chauffage tournait 3 000 heures à cette puissance. Le client compare une chaudière gaz de rendement 0,90 et une pompe à chaleur de COP moyen 3,5. Le kilowattheure coûte 0,06 € pour le gaz et 0,18 € pour l\'électricité.',
    figure: {
      svg: `
        <svg viewBox="0 0 360 190" role="img" aria-labelledby="psi-t2 psi-d2">
          <title id="psi-t2">Déperditions d'un entrepôt chauffé</title>
          <desc id="psi-d2">Un entrepôt de 5 000 m³ est à 18 °C. Dehors, il fait moins 10 °C. Des flèches rouges sortent par les murs et le toit : ce sont les pertes de chaleur que le chauffage doit compenser.</desc>
          <path class="axe" d="M14 160H346"/>
          <path class="trait" d="M80 160V80L180 46L280 80V160"/>
          <path class="chaud" d="M74 120L34 120M42.1 123.9L34 120L42.1 116.1M286 120L326 120M317.9 116.1L326 120L317.9 123.9M204 48L216 16M209.5 22.2L216 16L216.8 25.0"/>
          <text class="texte" x="180" y="98" font-size="13" text-anchor="middle">Intérieur : 18 °C</text>
          <text class="texte" x="180" y="118" font-size="13" text-anchor="middle">Volume : 5 000 m³</text>
          <text class="accent" x="180" y="144" font-size="13" text-anchor="middle">Chauffage : P = ?</text>
          <text class="texte" x="14" y="36" font-size="13">Extérieur : −10 °C</text>
          <text class="texte-doux" x="226" y="28" font-size="13">pertes</text>
          <text class="texte-doux" x="38" y="108" font-size="13" text-anchor="middle">pertes</text>
          <text class="texte-doux" x="322" y="108" font-size="13" text-anchor="middle">pertes</text>
        </svg>`,
      caption: 'Pour garder 18 °C, le chauffage doit fournir exactement ce que le bâtiment perd.'
    },
    tasks: [
      'Calculer l\'écart de température entre l\'intérieur et l\'extérieur, en °C puis en K.',
      'La puissance nécessaire est le produit $G \\times V \\times \\Delta\\theta$. Vérifier son unité, puis la calculer en kW.',
      'Calculer le besoin annuel de chaleur en kWh, puis en GJ.',
      'Calculer l\'énergie à acheter chaque année avec la chaudière, puis avec la pompe à chaleur.',
      'Comparer les deux dépenses annuelles.'
    ],
    solutions: [
      'Écart de température :$$\\Delta\\theta = 18 - (-10) = 28\\ \\text{°C}$$Un écart a la même valeur dans les deux unités : 28 K.',
      'Unité : des W/(m³·K) multipliés par des m³ et par des K donnent des W. La formule est homogène.$$\\begin{aligned} P &= 0{,}5 \\times 5000 \\times 28 \\\\[4pt] P &= 70\\,000\\ \\text{W} = 70\\ \\text{kW} \\end{aligned}$$',
      'Besoin annuel :$$70 \\times 3000 = 210\\,000\\ \\text{kWh}$$En mégajoules, puis en gigajoules :$$210\\,000 \\times 3{,}6 = 756\\,000\\ \\text{MJ} = 756\\ \\text{GJ}$$',
      'Avec la chaudière, on achète plus de gaz que de chaleur utile :$$\\dfrac{210\\,000}{0{,}90} \\approx 233\\,333\\ \\text{kWh}$$Avec la pompe à chaleur, chaque kWh d\'électricité donne 3,5 kWh de chaleur :$$\\dfrac{210\\,000}{3{,}5} = 60\\,000\\ \\text{kWh}$$',
      'Dépense de gaz :$$233\\,333 \\times 0{,}06 \\approx 14\\,000\\ \\text{€}$$Dépense d\'électricité :$$60\\,000 \\times 0{,}18 = 10\\,800\\ \\text{€}$$Écart annuel :$$14\\,000 - 10\\,800 = 3\\,200\\ \\text{€}$$'
    ],
    finalAnswer: 'Le chauffage doit fournir 70 kW. Avec ces prix, la pompe à chaleur coûte 10 800 € par an contre 14 000 € pour la chaudière, soit 3 200 € de moins. Pour décider, il faut aussi comparer les prix d\'achat et l\'entretien.'
  }
});
