/* =========================================================
   Spark Learning – data/bts-prep/bts-prep-conversions.js
   Remise à niveau : passer des unités du terrain aux unités de calcul
   ========================================================= */

window.MODULES.push({
  id: 'bts-prep-conversions',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Conversions d\'unités techniques',
  subtitle: 'Pression, débit, énergie, puissance, température et rotation',
  keywords: ['Conversion', 'Pression', 'Débit', 'Énergie', 'Puissance', 'Température', 'Bar', 'Kilowattheure'],

  cours: {
    intro: 'Sur le manomètre, la pression est en bars. Dans le catalogue de la pompe, elle est en mètres d\'eau. Dans la formule de la puissance, il faut des pascals.<br/><br/>Un technicien passe sans cesse d\'une unité à l\'autre. Une conversion oubliée peut conduire à commander un appareil mille fois trop gros ou trop petit.',
    principe: 'Convertir, c\'est écrire la même grandeur avec une autre unité. La grandeur ne change pas : 1 h et 60 min sont la même durée.<br/><br/><strong>Remplacer l\'unité.</strong> Pour convertir 6 m³/h en litres par minute, on remplace 1 m³ par 1 000 L et 1 h par 60 min :$$6\\ \\dfrac{\\text{m}^3}{\\text{h}} = 6 \\times \\dfrac{1000\\ \\text{L}}{60\\ \\text{min}} = 100\\ \\dfrac{\\text{L}}{\\text{min}}$$<strong>Vérifier le sens.</strong> Avec une unité plus petite, le nombre est plus grand : 1 bar vaut 100 000 Pa, car le pascal est une très petite pression.<br/><br/><strong>Cas à part : la température.</strong> Une température lue sur un thermomètre se convertit en ajoutant un nombre. Un écart de température, lui, a la même valeur en °C et en K.',
    diagram: {
      title: 'Deux réglettes à double échelle',
      svg: `
        <svg viewBox="0 0 360 236" role="img" aria-labelledby="pco-t pco-d">
          <title id="pco-t">Réglettes de conversion de la pression et du débit</title>
          <desc id="pco-d">Première réglette : de 0 à 6 bar au-dessus, de 0 à 600 kPa en dessous. Seconde réglette : de 0 à 6 m³/h au-dessus, de 0 à 100 L/min en dessous. Deux valeurs alignées sont égales.</desc>
          <text class="texte" x="24" y="18" font-size="13">Pression</text>
          <text class="texte-doux" x="342" y="18" font-size="13" text-anchor="end">en haut : bar ; en bas : kPa</text>
          <path class="axe" d="M30 66H330M30 58V74M80 58V74M130 58V74M180 58V74M230 58V74M280 58V74"/>
          <path class="trait" d="M330 56V76"/>
          <text class="texte" x="30" y="48" font-size="13" text-anchor="middle">0</text>
          <text class="texte" x="80" y="48" font-size="13" text-anchor="middle">1</text>
          <text class="texte" x="130" y="48" font-size="13" text-anchor="middle">2</text>
          <text class="texte" x="180" y="48" font-size="13" text-anchor="middle">3</text>
          <text class="texte" x="230" y="48" font-size="13" text-anchor="middle">4</text>
          <text class="texte" x="280" y="48" font-size="13" text-anchor="middle">5</text>
          <text class="accent" x="330" y="48" font-size="13" text-anchor="middle">6</text>
          <text class="texte" x="30" y="92" font-size="13" text-anchor="middle">0</text>
          <text class="texte" x="80" y="92" font-size="13" text-anchor="middle">100</text>
          <text class="texte" x="130" y="92" font-size="13" text-anchor="middle">200</text>
          <text class="texte" x="180" y="92" font-size="13" text-anchor="middle">300</text>
          <text class="texte" x="230" y="92" font-size="13" text-anchor="middle">400</text>
          <text class="texte" x="280" y="92" font-size="13" text-anchor="middle">500</text>
          <text class="accent" x="330" y="92" font-size="13" text-anchor="middle">600</text>
          <text class="texte" x="24" y="140" font-size="13">Débit</text>
          <text class="texte-doux" x="342" y="140" font-size="13" text-anchor="end">en haut : m³/h ; en bas : L/min</text>
          <path class="axe" d="M30 188H330M30 180V196M80 180V196M130 180V196M180 180V196M230 180V196M280 180V196"/>
          <path class="trait" d="M330 178V198"/>
          <text class="texte" x="30" y="170" font-size="13" text-anchor="middle">0</text>
          <text class="texte" x="80" y="170" font-size="13" text-anchor="middle">1</text>
          <text class="texte" x="130" y="170" font-size="13" text-anchor="middle">2</text>
          <text class="texte" x="180" y="170" font-size="13" text-anchor="middle">3</text>
          <text class="texte" x="230" y="170" font-size="13" text-anchor="middle">4</text>
          <text class="texte" x="280" y="170" font-size="13" text-anchor="middle">5</text>
          <text class="accent" x="330" y="170" font-size="13" text-anchor="middle">6</text>
          <text class="texte" x="30" y="214" font-size="13" text-anchor="middle">0</text>
          <text class="texte" x="80" y="214" font-size="13" text-anchor="middle">17</text>
          <text class="texte" x="130" y="214" font-size="13" text-anchor="middle">33</text>
          <text class="texte" x="180" y="214" font-size="13" text-anchor="middle">50</text>
          <text class="texte" x="230" y="214" font-size="13" text-anchor="middle">67</text>
          <text class="texte" x="280" y="214" font-size="13" text-anchor="middle">83</text>
          <text class="accent" x="330" y="214" font-size="13" text-anchor="middle">100</text>
        </svg>`,
      caption: 'Deux valeurs placées sur la même graduation sont égales : 6 bar valent 600 kPa, et 6 m³/h valent 100 L/min.'
    },
    definitions: [
      { term: 'Facteur de conversion', def: 'Nombre par lequel on multiplie une valeur pour changer d\'unité. Pour revenir en arrière, on divise par ce même nombre.' },
      { term: 'Hauteur manométrique (HMT)', def: 'Façon d\'exprimer la pression fournie par une pompe : c\'est la hauteur, en mètres, de la colonne d\'eau que cette pression pourrait soutenir. Repère : 10 m d\'eau correspondent à 1 bar environ.' },
      { term: 'Pression relative et pression absolue', def: 'Un manomètre indique la pression relative : l\'écart avec la pression atmosphérique. La pression absolue est comptée à partir du vide. On l\'obtient en ajoutant la pression atmosphérique, 1,013 bar environ au niveau de la mer.' },
      { term: 'Puissance et énergie', def: 'Une puissance (kW) dit à quel rythme un appareil consomme. Une énergie (kWh) dit combien il a consommé pendant une durée. 1 kWh est l\'énergie consommée par un appareil de 1 kW en 1 h.' },
      { term: 'Puissance active et puissance apparente', def: 'En courant alternatif, la puissance apparente $S$ est en kilovoltampères (kVA) et la puissance active $P$ en kilowatts (kW). On passe de l\'une à l\'autre avec le facteur de puissance : $P = S \\times \\cos\\varphi$.' }
    ],
    formulas: [
      { tex: '1\\ \\text{bar} = 10^5\\ \\text{Pa} = 100\\ \\text{kPa}', legende: 'Pression. Autres repères : 1 MPa = 10 bar, 1 bar = 1 000 mbar et 1 psi ≈ 6 895 Pa.' },
      { tex: 'p = \\rho \\times g \\times h', legende: 'Passer d\'une hauteur d\'eau à une pression.<br/>$p$ : pression (Pa)<br/>$\\rho$ : masse volumique, 1 000 kg/m³ pour l\'eau froide<br/>$g$ : pesanteur, 9,81 N/kg<br/>$h$ : hauteur (m)' },
      { tex: '1\\ \\text{m}^3\\text{/h} = \\dfrac{1000}{60}\\ \\text{L/min}', legende: 'Débit : 1 m³/h vaut environ 16,7 L/min.<br/>Pour passer des m³/h aux m³/s, on divise par 3 600.' },
      { tex: '1\\ \\text{kWh} = 3{,}6\\ \\text{MJ} = 3600\\ \\text{kJ}', legende: 'Énergie. Ancienne unité encore rencontrée : 1 kWh ≈ 860 kcal, donc 1 kW ≈ 860 kcal/h.' },
      { tex: 'T = \\theta + 273{,}15', legende: '$T$ : température absolue (K)<br/>$\\theta$ : température (°C)<br/>Un écart de 1 °C est égal à un écart de 1 K.' },
      { tex: '\\theta_{\\text{°F}} = 1{,}8 \\times \\theta_{\\text{°C}} + 32', legende: 'Température en degrés Fahrenheit, présente sur certaines notices étrangères.' },
      { tex: '\\omega = \\dfrac{2\\pi \\times n}{60}', legende: '$\\omega$ : vitesse angulaire (rad/s)<br/>$n$ : fréquence de rotation (tr/min)' }
    ],
    method: {
      title: 'Convertir sans se tromper de sens',
      steps: [
        'Écrire la valeur de départ avec son unité.',
        'Remplacer chaque unité par son égal dans la nouvelle unité : 1 m³ devient 1 000 L, 1 h devient 60 min.',
        'Faire le calcul, avec les multiplications au numérateur et les divisions au dénominateur.',
        'Si l\'on ne connaît pas la conversion directe, passer par l\'unité de base : Pa, m³/s, J, W, K.',
        'Vérifier le sens : avec une unité plus petite, le nombre doit être plus grand.'
      ]
    },
    example: {
      statement: 'La fiche d\'une pompe indique un débit de 12 m³/h et une hauteur manométrique de 45 m. Son moteur a une puissance utile de 3 kW et tourne à 2 900 tr/min.<br/><br/>Convertir le débit en L/min et la hauteur en bars. Calculer ensuite le couple du moteur, avec $C = \\dfrac{P}{\\omega}$.',
      steps: [
        'Débit :$$q_v = \\dfrac{12 \\times 1000}{60} = 200\\ \\text{L/min}$$',
        'Hauteur manométrique, d\'abord en pascals :$$\\begin{aligned} p &= \\rho \\times g \\times h \\\\[4pt] p &= 1000 \\times 9{,}81 \\times 45 \\\\[4pt] p &= 441\\,450\\ \\text{Pa} \\end{aligned}$$Puis en bars, en divisant par $10^5$ : $p \\approx 4{,}41$ bar.',
        'Vitesse angulaire :$$\\omega = \\dfrac{2\\pi \\times 2900}{60} \\approx 303{,}7\\ \\text{rad/s}$$',
        'Couple, avec la puissance en watts :$$C = \\dfrac{3000}{303{,}7} \\approx 9{,}9\\ \\text{N} \\cdot \\text{m}$$'
      ],
      answer: 'La pompe fournit 200 L/min sous 4,41 bar environ, et le couple du moteur est de 9,9 N·m. Le repère « 10 m d\'eau pour 1 bar » donnait 4,5 bar : l\'ordre de grandeur est bon.'
    },
    piege: '<strong>Ajouter 273 à un écart de température.</strong> Une eau à 15 °C est à 288,15 K. Mais une eau qui se réchauffe de 15 °C se réchauffe de 15 K, pas de 288 K.<br/><br/><strong>Confondre kW et kWh.</strong> Un appareil de 2 kW qui fonctionne 30 min consomme 1 kWh. On multiplie la puissance par la durée en heures, jamais en minutes.<br/><br/><strong>Laisser des kW ou des tr/min dans une formule.</strong> Pour un couple en N·m, il faut des watts et des rad/s.',
    recap: [
      '1 bar = 100 000 Pa = 100 kPa, et 10 m d\'eau correspondent à 1 bar environ.',
      '1 m³/h vaut environ 16,7 L/min. Pour des m³/s, on divise les m³/h par 3 600.',
      '1 kWh = 3,6 MJ. Une énergie est une puissance multipliée par une durée.',
      'On ajoute 273,15 pour convertir une température en kelvins, mais jamais pour un écart.',
      'Avec une unité plus petite, le nombre est plus grand.'
    ]
  },

  quiz: [
    {
      q: 'Un circulateur fournit 6 m³/h. Quel est ce débit en litres par minute ?',
      options: ['6 L/min', '10 L/min', '100 L/min', '360 L/min'],
      answer: 2,
      correction: 'On remplace 1 m³ par 1 000 L et 1 h par 60 min :$$q_v = \\dfrac{6 \\times 1000}{60} = 100\\ \\text{L/min}$$Multiplier par 60 au lieu de convertir les m³ conduit à 360.'
    },
    {
      q: 'Le réseau d\'eau d\'un immeuble est à 6 bar. À quelle pression cela correspond-il ?',
      options: ['600 kPa', '60 kPa', '6 MPa', '6 000 Pa'],
      answer: 0,
      correction: '1 bar vaut 100 kPa, donc 6 bar valent 600 kPa, soit 0,6 MPa. La valeur 6 MPa correspondrait à 60 bar.'
    },
    {
      q: 'Un chauffe-eau de 2 kW fonctionne pendant 30 minutes. Quelle énergie consomme-t-il ?',
      options: ['60 kWh', '4 kWh', '15 kWh', '1 kWh'],
      answer: 3,
      correction: '30 min font 0,5 h :$$E = 2 \\times 0{,}5 = 1\\ \\text{kWh}$$La valeur 60 vient d\'une durée laissée en minutes, et 4 d\'une division au lieu d\'une multiplication.'
    },
    {
      q: 'Une pompe a une hauteur manométrique de 30 m d\'eau. Quelle pression fournit-elle environ ?',
      options: ['0,3 bar', '2,9 bar', '29 bar', '300 bar'],
      answer: 1,
      correction: '$$p = 1000 \\times 9{,}81 \\times 30 = 294\\,300\\ \\text{Pa}$$Cela fait 2,9 bar environ. Le repère « 10 m d\'eau pour 1 bar » donne tout de suite l\'ordre de grandeur : 3 bar.'
    },
    {
      q: 'L\'air se réchauffe de 15 °C en traversant une batterie chaude. Quel est cet écart en kelvins ?',
      options: ['15 K', '288,15 K', '258,15 K', '27 K'],
      answer: 0,
      correction: 'Un écart de 1 °C est égal à un écart de 1 K. On ajoute 273,15 seulement pour une température lue sur un thermomètre. La valeur 27 est cet écart en degrés Fahrenheit.'
    },
    {
      q: 'Une chambre froide est à −20 °C. Quelle est cette température en kelvins ?',
      options: ['20 K', '293,15 K', '253,15 K', '−253,15 K'],
      answer: 2,
      correction: '$$T = -20 + 273{,}15 = 253{,}15\\ \\text{K}$$La valeur 293,15 K correspond à +20 °C : le signe a été oublié. Une température en kelvins n\'est jamais négative.'
    },
    {
      q: 'Un robinet de remplissage débite 500 L/min. Quel est ce débit en m³/h ?',
      options: ['8,3 m³/h', '30 m³/h', '300 m³/h', '0,5 m³/h'],
      answer: 1,
      correction: 'On convertit les litres en m³ et on compte 60 minutes par heure :$$q_v = \\dfrac{500 \\times 60}{1000} = 30\\ \\text{m}^3\\text{/h}$$La valeur 8,3 vient d\'une division par 60.'
    },
    {
      q: 'Un moteur tourne à 3 000 tr/min. Quelle est sa vitesse angulaire ?',
      options: ['50 rad/s', '157 rad/s', '477 rad/s', '314 rad/s'],
      answer: 3,
      correction: '$$\\omega = \\dfrac{2\\pi \\times 3000}{60} \\approx 314\\ \\text{rad/s}$$La valeur 50 est le nombre de tours par seconde : il reste à multiplier par $2\\pi$, car un tour fait $2\\pi$ radians.'
    },
    {
      q: 'Le manomètre d\'un vase d\'expansion indique 3 bar. Quelle est la pression absolue, en prenant 1,013 bar pour la pression atmosphérique ?',
      options: ['4,013 bar', '1,987 bar', '3 bar', '3,039 bar'],
      answer: 0,
      correction: 'Le manomètre est à zéro à l\'air libre. On ajoute donc la pression atmosphérique :$$3 + 1{,}013 = 4{,}013\\ \\text{bar}$$La soustraire donne 1,987 bar, et la multiplier par 3 donne 3,039 bar.'
    },
    {
      q: 'Une ancienne chaudière porte l\'indication 86 000 kcal/h. Quelle est sa puissance, sachant que 1 kW vaut 860 kcal/h ?',
      options: ['10 kW', '86 kW', '100 kW', '74 000 kW'],
      answer: 2,
      correction: 'On cherche combien de fois 860 kcal/h sont contenus dans 86 000 kcal/h :$$P = \\dfrac{86\\,000}{860} = 100\\ \\text{kW}$$Diviser par 1 000 ne convient pas : le kcal/h n\'est pas le watt.'
    },
    {
      q: 'Une gaine transporte 0,05 m³ d\'air par seconde. Quel est ce débit en m³/h ?',
      options: ['3 m³/h', '50 m³/h', '18 m³/h', '180 m³/h'],
      answer: 3,
      correction: 'Il y a 3 600 secondes dans une heure :$$q_v = 0{,}05 \\times 3600 = 180\\ \\text{m}^3\\text{/h}$$Multiplier par 60 donne un débit par minute, et par 1 000 un débit en L/s.'
    },
    {
      q: 'Un moteur absorbe une puissance apparente de 10 kVA avec un facteur de puissance de 0,8. Quelle est sa puissance active ?',
      options: ['12,5 kW', '8 kW', '10 kW', '10,8 kW'],
      answer: 1,
      correction: '$$P = S \\times \\cos\\varphi = 10 \\times 0{,}8 = 8\\ \\text{kW}$$La puissance active ne dépasse jamais la puissance apparente : diviser par 0,8 donnerait 12,5, ce qui est impossible.'
    },
    {
      q: 'Un compteur de chaleur indique 2 500 kWh. Quelle est cette énergie en mégajoules ?',
      options: ['9 000 MJ', '694 MJ', '900 MJ', '9 000 000 MJ'],
      answer: 0,
      correction: '1 kWh vaut 3,6 MJ :$$E = 2500 \\times 3{,}6 = 9000\\ \\text{MJ}$$Diviser par 3,6 donne 694 : c\'est l\'opération inverse, pour passer des MJ aux kWh.'
    }
  ],

  exercices: [
    {
      titre: 'Débit à afficher sur un débitmètre',
      source: null,
      generate() {
        const c = pick([
          { t: 'règle le circuit de radiateurs d\'une crèche', q: [6, 24] },
          { t: 'contrôle le réseau d\'eau chaude d\'un gymnase', q: [18, 60] },
          { t: 'remplit le circuit d\'eau glacée d\'un immeuble de bureaux', q: [30, 95] }
        ]);
        const q = rand(c.q[0], c.q[1]) / 10, l = parseFloat((q * 1000 / 60).toFixed(1));
        return {
          statement: `Camille ${c.t}. Le bureau d'études a prévu un débit de ${nb(q, 1)} m³/h. Mais le débitmètre installé sur la conduite est gradué en litres par minute.<br/><br/>Camille doit donc convertir le débit avant de tourner la vanne.<br/><br/><strong>Quelle valeur doit-on lire sur le débitmètre, en L/min, arrondie au dixième ?</strong>`,
          answer: l, tolerance: Math.max(0.1, 0.005 * l), unit: 'L/min',
          pieges: [q * 1000, q * 60, q * 60 / 1000, q / 60],
          hint: 'Remplace 1 m³ par 1 000 L, puis 1 h par 60 min. Le nombre de litres est au numérateur, le nombre de minutes au dénominateur.',
          solution: [
            'On remplace les unités : 1 m³ devient 1 000 L et 1 h devient 60 min.',
            `$$\\begin{aligned} q_v &= \\dfrac{${fr(q, 1)} \\times 1000}{60} \\\\[8pt] q_v &\\approx ${fr(l, 1)}\\ \\text{L/min} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'De la hauteur d\'eau à la pression',
      source: null,
      generate() {
        const c = pick([
          { t: 'Le surpresseur d\'un immeuble', h: [20, 48], u: 'Le manomètre placé sur le refoulement est gradué en bars.' },
          { t: 'La pompe de relevage d\'un sous-sol', h: [6, 16], u: 'Le tube prévu a une pression maximale donnée en bars.' },
          { t: 'La pompe d\'un puits de jardin', h: [25, 55], u: 'Le réglage du contacteur de pression se fait en bars.' }
        ]);
        const h = rand(c.h[0], c.h[1]), p = parseFloat((9810 * h / 100000).toFixed(2));
        return {
          statement: `${c.t} doit fournir une hauteur manométrique de ${h} m d'eau. ${c.u}<br/><br/>Rayan utilise la formule $p = \\rho \\times g \\times h$, avec une masse volumique de 1 000 kg/m³ et $g = 9{,}81\\ \\text{N/kg}$.<br/><br/><strong>Quelle est la pression correspondante, en bar, arrondie au centième ?</strong>`,
          answer: p, tolerance: 0.01, unit: 'bar',
          pieges: [p * 10, p / 10, h, p * 100],
          hint: 'La formule donne des pascals. Un bar vaut 100 000 Pa.',
          solution: [
            `Pression en pascals :$$\\begin{aligned} p &= 1000 \\times 9{,}81 \\times ${h} \\\\[4pt] p &= ${9810 * h}\\ \\text{Pa} \\end{aligned}$$`,
            `Pression en bars :$$p = \\dfrac{${9810 * h}}{100\\,000} \\approx ${fr(p, 2)}\\ \\text{bar}$$`,
            `Contrôle : 10 m d'eau font environ 1 bar, donc ${h} m font environ ${nb(h / 10, 1)} bar.`
          ]
        };
      }
    },
    {
      titre: 'Du compteur de gaz à la facture',
      source: null,
      generate() {
        const c = pick([
          { t: 'd\'une boulangerie', v: [60, 150] },
          { t: 'd\'une maison individuelle en hiver', v: [12, 30] },
          { t: 'de la chaufferie d\'une école', v: [200, 500] }
        ]);
        const v = 10 * rand(c.v[0], c.v[1]), k = randFloat(10.8, 11.4, 1), prix = rand(8, 12) / 100;
        const e = parseFloat((v * k).toFixed(0)), f = Math.round(e * prix);
        return {
          statement: `Sofia vérifie la dépense de gaz ${c.t}. En un mois, le compteur a enregistré ${nb(v)} m³. Le fournisseur indique que 1 m³ de gaz apporte ${nb(k, 1)} kWh, et il facture ${nb(prix, 2)} € par kWh.<br/><br/>Sofia laisse de côté l'abonnement et ne calcule que le prix du gaz consommé.<br/><br/><strong>Quel est le montant à payer, en €, arrondi à l'unité ?</strong>`,
          answer: f, tolerance: Math.max(1, Math.round(0.005 * f)), unit: '€',
          pieges: [v * prix, v / k * prix, e, v * k / prix],
          hint: 'Le prix est donné par kWh, pas par m³. Commence par convertir le volume de gaz en énergie.',
          solution: [
            `Énergie consommée :$$E = ${v} \\times ${fr(k, 1)} = ${e}\\ \\text{kWh}$$`,
            `Montant à payer, en euros :$$C = ${e} \\times ${fr(prix, 2)} \\approx ${f}$$`
          ]
        };
      }
    },
    {
      titre: 'Couple d\'un moteur',
      source: null,
      generate() {
        const c = pick([
          { t: 'le ventilateur d\'une centrale de traitement d\'air', p: [2.2, 3, 4, 5.5], n: [1430, 1470] },
          { t: 'une pompe de chaufferie', p: [1.5, 2.2, 3, 4], n: [2860, 2930] },
          { t: 'le ventilateur d\'une tour de refroidissement', p: [4, 5.5, 7.5], n: [950, 975] }
        ]);
        const p = pick(c.p), n = 5 * rand(c.n[0] / 5, c.n[1] / 5);
        const w = parseFloat((2 * Math.PI * n / 60).toFixed(1)), m = parseFloat((1000 * p / w).toFixed(1));
        return {
          statement: `Un technicien remplace le moteur qui entraîne ${c.t}. La plaque de l'ancien moteur indique une puissance utile de ${nb(p, 1)} kW et une fréquence de rotation de ${nb(n)} tr/min.<br/><br/>Pour choisir l'accouplement, il a besoin du couple, donné par $C = \\dfrac{P}{\\omega}$ avec $P$ en watts et $\\omega$ en rad/s.<br/><br/><strong>Quel est le couple du moteur, en N·m, arrondi au dixième ?</strong>`,
          answer: m, tolerance: Math.max(0.1, 0.006 * m), unit: 'N·m',
          pieges: [1000 * p / n, p / w, 60000 * p / n],
          hint: 'Deux conversions sont à faire avant le calcul : les kW en W, puis les tr/min en rad/s. Un tour fait $2\\pi$ radians et une minute 60 secondes.',
          solution: [
            `Vitesse angulaire :$$\\omega = \\dfrac{2\\pi \\times ${n}}{60} \\approx ${fr(w, 1)}\\ \\text{rad/s}$$`,
            `Couple, avec $P = ${Math.round(1000 * p)}\\ \\text{W}$ :$$C = \\dfrac{${Math.round(1000 * p)}}{${fr(w, 1)}} \\approx ${fr(m, 1)}\\ \\text{N} \\cdot \\text{m}$$`
          ]
        };
      }
    },
    {
      titre: 'Pressions et températures dans une chambre froide',
      type: 'libre',
      source: null,
      enonce: 'Dans une chambre froide, l\'air est à −18 °C. Le couloir voisin est à 22 °C. Sur la machine frigorifique, un manomètre indique une pression relative de 3,2 bar. La pression atmosphérique est de 1,013 bar.<br/><br/>Pour utiliser les tables du fluide frigorigène, il faut la pression absolue en MPa.<br/><br/><strong>1. Convertis en kelvins la température de la chambre et celle du couloir.<br/>2. Calcule l\'écart entre les deux, en °C puis en K. Que remarques-tu ?<br/>3. Calcule la pression absolue, en bar puis en MPa.</strong>',
      correction: [
        '<strong>1.</strong> On ajoute 273,15 :$$\\begin{aligned} T_{\\text{chambre}} &= -18 + 273{,}15 = 255{,}15\\ \\text{K} \\\\[4pt] T_{\\text{couloir}} &= 22 + 273{,}15 = 295{,}15\\ \\text{K} \\end{aligned}$$',
        '<strong>2.</strong> En degrés Celsius :$$22 - (-18) = 40\\ \\text{°C}$$En kelvins :$$295{,}15 - 255{,}15 = 40\\ \\text{K}$$Les deux écarts sont égaux. Le nombre 273,15 a été ajouté aux deux températures, et il disparaît dans la soustraction.',
        '<strong>3.</strong> On ajoute la pression atmosphérique :$$p = 3{,}2 + 1{,}013 = 4{,}213\\ \\text{bar}$$1 MPa vaut 10 bar, donc :$$p = \\dfrac{4{,}213}{10} \\approx 0{,}421\\ \\text{MPa}$$'
      ]
    },
    {
      titre: 'Lire une notice étrangère',
      type: 'libre',
      source: null,
      enonce: 'Un hôtel a reçu un climatiseur dont la notice est en unités anglo-saxonnes. Elle indique une puissance frigorifique de 12 000 BTU/h, une température extérieure maximale de 104 °F et une pression d\'essai du circuit frigorifique de 500 psi.<br/><br/>On donne 1 BTU = 1 055 J et 1 psi = 6 895 Pa.<br/><br/><strong>1. Convertis la puissance en kW.<br/>2. Convertis la température en °C.<br/>3. Convertis la pression en bar.</strong>',
      correction: [
        '<strong>1.</strong> On remplace 1 BTU par 1 055 J et 1 h par 3 600 s :$$\\begin{aligned} P &= \\dfrac{12\\,000 \\times 1055}{3600} \\\\[8pt] P &\\approx 3517\\ \\text{W} \\end{aligned}$$Le climatiseur a une puissance de 3,5 kW environ.',
        '<strong>2.</strong> On part de $\\theta_{\\text{°F}} = 1{,}8 \\times \\theta_{\\text{°C}} + 32$ et on isole la température en °C :$$\\begin{aligned} \\theta_{\\text{°C}} &= \\dfrac{\\theta_{\\text{°F}} - 32}{1{,}8} \\\\[8pt] \\theta_{\\text{°C}} &= \\dfrac{104 - 32}{1{,}8} = 40\\ \\text{°C} \\end{aligned}$$On soustrait 32 avant de diviser.',
        '<strong>3.</strong> On passe par le pascal :$$p = 500 \\times 6895 = 3\\,447\\,500\\ \\text{Pa}$$En divisant par 100 000, on trouve 34,5 bar environ.'
      ]
    }
  ],

  probleme: {
    context: 'Un climatiseur de gaine rafraîchit un plateau de bureaux. Il traite 5 400 m³ d\'air par heure. L\'air est repris à 26 °C et soufflé à 14 °C.<br/><br/>La fiche technique annonce une puissance frigorifique de 24 kW et une efficacité frigorifique (EER) de 3,2 : c\'est le rapport entre la puissance frigorifique et la puissance électrique absorbée.<br/><br/>On prend une masse volumique de l\'air de 1,2 kg/m³ et une capacité thermique massique de 1 006 J/(kg·K).',
    figure: {
      svg: `
        <svg viewBox="0 0 360 176" role="img" aria-labelledby="pcop-t pcop-d">
          <title id="pcop-t">Passage de l'air dans la batterie froide</title>
          <desc id="pcop-d">Une gaine horizontale contient une batterie froide. L'air repris arrive par la gauche à 26 °C et ressort à droite à 14 °C, avec un débit de 5 400 m³/h.</desc>
          <path class="trait-doux" d="M16 50H344M16 116H344"/>
          <rect class="froid" x="156" y="50" width="48" height="66"/>
          <path class="froid" d="M156 116L204 50"/>
          <text class="texte" x="180" y="40" font-size="13" text-anchor="middle">Batterie froide</text>
          <path class="chaud" d="M40 94H130M121 89L131 94L121 99"/>
          <path class="froid" d="M226 94H316M307 89L317 94L307 99"/>
          <text class="texte" x="84" y="76" font-size="13" text-anchor="middle">Repris : 26 °C</text>
          <text class="texte" x="274" y="76" font-size="13" text-anchor="middle">Soufflé : 14 °C</text>
          <text class="texte-doux" x="180" y="146" font-size="13" text-anchor="middle">Débit d'air : 5 400 m³/h</text>
        </svg>`,
      caption: 'L\'air cède sa chaleur à la batterie froide et perd 12 °C.'
    },
    tasks: [
      'Convertir le débit d\'air en m³/s, puis calculer le débit massique en kg/s.',
      'Calculer la puissance nécessaire pour refroidir l\'air de 26 °C à 14 °C, avec $P = q_m \\times c \\times \\Delta\\theta$. Donner le résultat en kW.',
      'Comparer cette puissance à celle de la fiche technique. À quoi peut servir la différence ?',
      'Calculer la puissance électrique absorbée à pleine puissance.',
      'En juillet, l\'appareil fonctionne l\'équivalent de 120 h à pleine puissance. Calculer l\'énergie consommée, en kWh puis en MJ.'
    ],
    solutions: [
      'Débit volumique :$$q_v = \\dfrac{5400}{3600} = 1{,}5\\ \\text{m}^3\\text{/s}$$Débit massique :$$q_m = 1{,}2 \\times 1{,}5 = 1{,}8\\ \\text{kg/s}$$',
      'L\'écart de température est de 12 °C, donc de 12 K :$$\\begin{aligned} P &= 1{,}8 \\times 1006 \\times 12 \\\\[4pt] P &\\approx 21\\,730\\ \\text{W} \\approx 21{,}7\\ \\text{kW} \\end{aligned}$$',
      'La fiche annonce 24 kW, soit 2,3 kW de plus. En se refroidissant, l\'air humide peut perdre de l\'eau, qui se condense sur la batterie : cela demande aussi de la puissance. Le reste est une réserve.',
      'L\'EER est la puissance frigorifique divisée par la puissance électrique :$$\\begin{aligned} P_{\\text{élec}} &= \\dfrac{P_f}{EER} \\\\[8pt] P_{\\text{élec}} &= \\dfrac{24}{3{,}2} = 7{,}5\\ \\text{kW} \\end{aligned}$$',
      'Énergie en kWh :$$E = 7{,}5 \\times 120 = 900\\ \\text{kWh}$$En MJ :$$E = 900 \\times 3{,}6 = 3240\\ \\text{MJ}$$'
    ],
    finalAnswer: 'Le débit est de 1,5 m³/s, soit 1,8 kg/s. Refroidir l\'air demande 21,7 kW, et l\'appareil de 24 kW suffit si l\'eau condensée demande moins de 2,3 kW. Il absorbe 7,5 kW d\'électricité à pleine puissance et consomme 900 kWh en juillet.'
  }
});
