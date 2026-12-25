/* =========================================================
   Spark Learning – data/physique-bts/si-bts-capteurs-industriels.js
   Physique-chimie : capteurs et chaîne de mesure
   ========================================================= */

window.MODULES.push({
  id: 'si-bts-capteurs-industriels',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Capteurs et chaîne de mesure',
  subtitle: 'De la grandeur physique au nombre lu par le régulateur',
  keywords: ['Capteur', 'Pt100', '0–10 V', '4–20 mA', 'Conversion analogique-numérique', 'Incertitude'],

  cours: {
    intro: 'Un régulateur ne « sent » pas la température d\'une salle. Il reçoit une tension ou un courant, qu\'il transforme en nombre.<br/><br/>Si la sonde est mal choisie, mal placée ou mal réglée, il prend de bonnes décisions sur une mauvaise information. Savoir suivre le signal d\'un bout à l\'autre permet de trouver la panne.',
    principe: 'Une <strong>chaîne de mesure</strong> transforme une grandeur physique en nombre, en plusieurs étapes.<br/><br/><strong>1. Le capteur</strong> réagit à la grandeur. Un capteur <strong>actif</strong> produit lui-même une tension : c\'est le cas du thermocouple. Un capteur <strong>passif</strong> change de résistance ou de capacité : c\'est le cas de la sonde Pt100. Il faut alors l\'alimenter.<br/><br/><strong>2. Le conditionneur</strong> transforme cette réaction en un signal standard, souvent 0–10 V ou 4–20 mA. Placé près du capteur, il forme avec lui un transmetteur.<br/><br/><strong>3. Le convertisseur analogique-numérique</strong>, ou CAN, transforme la tension en nombre entier. Il ne connaît qu\'un nombre limité de valeurs, séparées par un pas.<br/><br/><strong>4. Le régulateur</strong> compare la mesure à la consigne et agit sur une vanne, un volet ou un ventilateur.',
    diagram: {
      title: 'La chaîne de mesure',
      svg: `
        <svg viewBox="0 0 360 300" role="img" aria-labelledby="cap-a-t cap-a-d">
          <title id="cap-a-t">Les quatre étapes d'une chaîne de mesure de température</title>
          <desc id="cap-a-d">De haut en bas : le capteur, le conditionneur, le convertisseur analogique-numérique et le régulateur. Entre eux circulent une résistance, puis une tension, puis un nombre.</desc>
          <path class="chaud" d="M100 14V38M95 30L100 39L105 30"/>
          <path class="axe" d="M30 40H170V72H30ZM30 110H170V142H30ZM30 180H170V212H30ZM30 250H170V282H30Z"/>
          <path class="trait" d="M100 72V108M95 100L100 109L105 100M100 142V178M95 170L100 179L105 170M100 212V248M95 240L100 249L105 240"/>
          <text class="texte" x="100" y="61" font-size="13" text-anchor="middle">Capteur Pt100</text>
          <text class="texte" x="100" y="131" font-size="13" text-anchor="middle">Conditionneur</text>
          <text class="texte" x="100" y="201" font-size="13" text-anchor="middle">CAN 12 bits</text>
          <text class="texte" x="100" y="271" font-size="13" text-anchor="middle">Régulateur</text>
          <text class="texte-doux" x="116" y="28" font-size="13">température : 20 °C</text>
          <text class="texte-doux" x="116" y="95" font-size="13">résistance : 107,7 Ω</text>
          <text class="texte-doux" x="116" y="165" font-size="13">tension : 4 V</text>
          <text class="texte-doux" x="116" y="235" font-size="13">nombre : 1638</text>
        </svg>`,
      caption: 'Exemple pour une sonde 0–50 °C, un signal 0–10 V et un CAN 12 bits. Pour chercher une panne, on contrôle le signal à chaque étage.'
    },
    diagrams: [
      {
        title: 'Lire la droite d\'un transmetteur 4–20 mA',
        svg: `
        <svg viewBox="0 0 360 225" role="img" aria-labelledby="cap-b-t cap-b-d">
          <title id="cap-b-t">Courant de sortie d'un transmetteur selon la pression mesurée</title>
          <desc id="cap-b-d">Droite qui part de 4 milliampères pour 0 pascal et atteint 20 milliampères pour 500 pascals. Pour 250 pascals, le courant vaut 12 milliampères.</desc>
          <path class="axe" d="M60 20V190H340"/>
          <path class="pointille" d="M60 40H310V190M60 104H185V190"/>
          <path class="trait" d="M60 168L310 40"/>
          <circle class="point" cx="185" cy="104" r="4"/>
          <text class="texte" x="50" y="45" font-size="13" text-anchor="end">20</text>
          <text class="texte" x="50" y="109" font-size="13" text-anchor="end">12</text>
          <text class="texte" x="50" y="173" font-size="13" text-anchor="end">4</text>
          <text class="texte" x="60" y="209" font-size="13" text-anchor="middle">0</text>
          <text class="texte" x="185" y="209" font-size="13" text-anchor="middle">250</text>
          <text class="texte" x="298" y="209" font-size="13" text-anchor="middle">500 Pa</text>
          <text class="texte-doux" x="70" y="26" font-size="13">Courant (mA)</text>
        </svg>`,
        caption: 'La mesure nulle donne 4 mA, pas 0 mA. Un courant nul signale donc un fil coupé ou une panne d\'alimentation.'
      },
      {
        title: 'Le pont de Wheatstone',
        svg: `
        <svg viewBox="0 0 360 230" role="img" aria-labelledby="cap-c-t cap-c-d">
          <title id="cap-c-t">Pont de Wheatstone avec un capteur résistif</title>
          <desc id="cap-c-d">Une source de tension E alimente deux branches en parallèle. La première contient une résistance R0 puis le capteur. La seconde contient deux résistances R0. Un voltmètre relie les milieux des deux branches.</desc>
          <path class="axe" d="M50 20H300M50 210H300M50 20V210M150 20V42M150 88V142M150 188V210M300 20V42M300 88V142M300 188V210M150 115H207M243 115H300"/>
          <circle class="axe" cx="50" cy="115" r="18"/>
          <path class="axe" d="M140 42H160V88H140ZM290 42H310V88H290ZM290 142H310V188H290Z"/>
          <path class="trait" d="M140 142H160V188H140Z"/>
          <circle class="axe" cx="225" cy="115" r="18"/>
          <text class="texte" x="225" y="120" font-size="14" text-anchor="middle">V</text>
          <text class="texte" x="76" y="120" font-size="14">E</text>
          <text class="texte" x="170" y="70" font-size="13">R0</text>
          <text class="texte" x="320" y="70" font-size="13">R0</text>
          <text class="texte" x="320" y="170" font-size="13">R0</text>
          <text class="texte" x="170" y="170" font-size="13">R0 + ΔR</text>
        </svg>`,
        caption: 'Quand les quatre résistances sont égales, le voltmètre indique 0 V. Dès que le capteur varie, une tension apparaît.'
      },
      {
        title: 'La mesure au service de la régulation',
        svg: `
        <svg viewBox="0 0 360 185" role="img" aria-labelledby="cap-d-t cap-d-d">
          <title id="cap-d-t">Schéma fonctionnel d'une boucle de régulation</title>
          <desc id="cap-d-d">La consigne et la mesure arrivent sur un comparateur. L'écart entre dans le régulateur, qui commande la vanne. La vanne agit sur la salle. Le capteur mesure la température de la salle et renvoie l'information au comparateur.</desc>
          <path class="trait" d="M8 66H34M27 61L35 66L27 71M62 66H80M73 61L81 66L73 71M166 66H184M177 61L185 66L177 71M246 66H264M257 61L265 66L257 71M322 66H354M347 61L355 66L347 71"/>
          <circle class="axe" cx="49" cy="66" r="13"/>
          <path class="axe" d="M82 48H166V84H82ZM186 48H246V84H186ZM266 48H322V84H266ZM150 124H230V160H150Z"/>
          <path class="froid" d="M338 66V142H232M240 137L231 142L240 147M150 142H49V81M44 89L49 80L54 89"/>
          <text class="texte" x="124" y="71" font-size="13" text-anchor="middle">Régulateur</text>
          <text class="texte" x="216" y="71" font-size="13" text-anchor="middle">Vanne</text>
          <text class="texte" x="294" y="71" font-size="13" text-anchor="middle">Salle</text>
          <text class="texte" x="190" y="147" font-size="13" text-anchor="middle">Capteur</text>
          <text class="texte-doux" x="8" y="42" font-size="13">Consigne</text>
          <text class="texte-doux" x="62" y="132" font-size="13">Mesure</text>
          <text class="texte" x="49" y="71" font-size="14" text-anchor="middle">−</text>
          <text class="texte-doux" x="354" y="34" font-size="13" text-anchor="end">Température</text>
        </svg>`,
        caption: 'Le comparateur calcule l\'écart : consigne moins mesure. Une sonde qui affiche 2 °C de trop fait baisser la vraie température de 2 °C.'
      }
    ],
    definitions: [
      { term: 'Étendue de mesure', def: 'Écart entre la plus petite et la plus grande valeur que l\'appareil peut mesurer. Pour une sonde de −20 à 40 °C, elle vaut 60 °C.' },
      { term: 'Sensibilité', def: 'Variation du signal de sortie pour une variation d\'une unité de la grandeur mesurée. Elle s\'exprime par exemple en V/°C.' },
      { term: 'Résolution', def: 'Plus petite variation que la chaîne peut distinguer. Une bonne résolution ne garantit pas une mesure juste.' },
      { term: 'Classe de précision', def: 'Erreur maximale garantie, en pourcentage de l\'étendue de mesure. Un manomètre 0–6 bar de classe 1,6 peut se tromper de 0,1 bar.' },
      { term: 'Sonde Pt100', def: 'Résistance en platine qui vaut 100 Ω à 0 °C. Elle augmente d\'environ 0,385 Ω par degré.' },
      { term: 'Incertitude élargie $U$', def: 'Demi-largeur de l\'intervalle dans lequel la valeur vraie se trouve très probablement, avec une confiance d\'environ 95 %.' },
      { term: 'Signal tout ou rien', def: 'Signal à deux états, comme un contact ouvert ou fermé. Un pressostat donne ce type de signal, à l\'inverse d\'une sonde 0–10 V.' }
    ],
    formulas: [
      { tex: 's = \\dfrac{\\Delta U}{\\Delta G}', legende: '$s$ : sensibilité (V par unité mesurée)<br/>$\\Delta U$ : étendue du signal de sortie (V)<br/>$\\Delta G$ : étendue de mesure' },
      { tex: 'G = G_{\\text{min}} + \\dfrac{U}{10} \\times (G_{\\text{max}} - G_{\\text{min}})', legende: 'Lecture d\'un signal 0–10 V<br/>$G$ : grandeur mesurée ; $U$ : tension (V)' },
      { tex: 'G = G_{\\text{min}} + \\dfrac{I - 4}{16} \\times (G_{\\text{max}} - G_{\\text{min}})', legende: 'Lecture d\'un signal 4–20 mA<br/>$I$ : courant (mA)' },
      { tex: 'q = \\dfrac{\\text{étendue}}{2^n}', legende: '$q$ : pas du convertisseur, dans l\'unité de l\'étendue<br/>$n$ : nombre de bits' },
      { tex: 'R = 100 + 0{,}385 \\times \\theta', legende: 'Sonde Pt100, relation simplifiée entre 0 et 100 °C<br/>$R$ : résistance (Ω) ; $\\theta$ : température (°C)' },
      { tex: '\\Delta V = \\dfrac{E \\times \\Delta R}{4 R_0 + 2 \\Delta R} \\approx \\dfrac{E \\times \\Delta R}{4 R_0}', legende: 'Pont de Wheatstone alimenté en $E$ (V), avec un seul capteur<br/>La forme simple ne convient que si $\\Delta R$ est très petit devant $R_0$.' },
      { tex: 'u = \\dfrac{\\sigma}{\\sqrt{N}} \\qquad U = 2 \\times u', legende: 'Mesure répétée $N$ fois<br/>$\\sigma$ : écart type des mesures<br/>$u$ : incertitude-type de la moyenne ; $U$ : incertitude élargie' }
    ],
    method: {
      title: 'Remonter du signal à la grandeur mesurée',
      steps: [
        'Lire sur la notice l\'étendue de mesure et le type de signal : 0–10 V ou 4–20 mA.',
        'Noter les deux points extrêmes : minimum du signal et minimum mesuré, maximum du signal et maximum mesuré.',
        'Calculer la fraction du signal. Pour 4–20 mA, retirer d\'abord 4 mA, puis diviser par 16.',
        'Multiplier cette fraction par l\'étendue de mesure, puis ajouter la valeur minimale.',
        'Vérifier que le résultat est vraisemblable, puis calculer l\'erreur possible avec la notice.'
      ]
    },
    example: {
      statement: 'Un transmetteur mesure la pression d\'un réseau de chauffage de 0 à 10 bar et délivre 0–5 V. Il fournit 3,5 V. Sa notice garantit une erreur maximale de 0,5 % de l\'étendue de mesure.<br/><br/>Quelle est la pression, et avec quelle erreur possible ?',
      steps: [
        'Sensibilité du transmetteur :$$s = \\dfrac{5}{10} = 0{,}5\\ \\text{V/bar}$$',
        'Pression mesurée :$$p = \\dfrac{U}{s} = \\dfrac{3{,}5}{0{,}5} = 7{,}0\\ \\text{bar}$$',
        'Erreur maximale, calculée sur l\'étendue complète :$$\\dfrac{0{,}5}{100} \\times 10 = 0{,}05\\ \\text{bar}$$'
      ],
      answer: 'La pression est de 7,0 bar, à 0,05 bar près. Cette erreur reste la même en valeur à 1 bar : elle est alors sept fois plus gênante.'
    },
    piege: '<strong>Oublier que l\'échelle ne commence pas à zéro.</strong> Une sonde −20 à 40 °C qui délivre 5 V n\'indique pas 30 °C.<br/><br/>5 V représentent la moitié de l\'étendue, soit 30 °C, à ajouter au minimum : $-20 + 30 = 10$. La sonde mesure 10 °C. Le même oubli est fréquent avec les 4 mA d\'un signal 4–20 mA.',
    recap: [
      'La chaîne de mesure comprend le capteur, le conditionneur, le convertisseur et le régulateur.',
      'Un capteur actif produit une tension, un capteur passif doit être alimenté.',
      'Avec un signal 4–20 mA, 0 mA signale un défaut.',
      'La résolution et la précision sont deux choses différentes : un affichage au centième peut être inexact.',
      'Répéter une mesure réduit son incertitude, mais ne corrige pas une sonde mal placée ou mal réglée.'
    ]
  },

  quiz: [
    {
      q: 'Lequel de ces capteurs produit lui-même une tension, sans alimentation ?',
      options: ['La sonde Pt100', 'La thermistance CTN', 'Le thermocouple', 'La jauge de déformation'],
      answer: 2,
      correction: 'Le thermocouple est un capteur actif : l\'écart de température entre ses deux extrémités crée une petite tension. Les trois autres changent de résistance et doivent être alimentés.'
    },
    {
      q: 'Un capteur de pression 0–200 bar délivre un signal 0–5 V. Quelle est sa sensibilité ?',
      options: ['25 mV/bar', '40 mV/bar', '1 000 mV/bar', '2,5 mV/bar'],
      answer: 0,
      correction: '$$s = \\dfrac{5}{200} = 0{,}025\\ \\text{V/bar} = 25\\ \\text{mV/bar}$$Le rapport inversé, 200 sur 5, donne 40 : ce sont des bars par volt.'
    },
    {
      q: 'Un transmetteur 4–20 mA mesure de 0 à 100 °C. Il délivre 12 mA. Quelle est la température ?',
      options: ['60 °C', '75 °C', '12 °C', '50 °C'],
      answer: 3,
      correction: '$$\\theta = \\dfrac{12 - 4}{16} \\times 100 = 50\\ \\text{°C}$$Diviser 12 par 20 donne 60 °C : c\'est oublier que l\'échelle commence à 4 mA.'
    },
    {
      q: 'L\'automate reçoit 0 mA d\'un transmetteur 4–20 mA. Quelle est l\'explication la plus probable ?',
      options: ['La grandeur mesurée est à son minimum', 'Le fil est coupé ou l\'alimentation absente', 'La grandeur mesurée dépasse son maximum', 'Le convertisseur a trop peu de bits'],
      answer: 1,
      correction: 'Au minimum de l\'échelle, le courant vaut 4 mA. Un courant nul n\'est donc pas une mesure, mais un défaut. C\'est un grand avantage sur le signal 0–10 V, où 0 V peut aussi être une vraie mesure.'
    },
    {
      q: 'Un CAN 12 bits reçoit un signal 0–10 V. Quel est son pas ?',
      options: ['0,83 V', '9,8 mV', '2,44 mV', '39 mV'],
      answer: 2,
      correction: '$$q = \\dfrac{10}{2^{12}} = \\dfrac{10}{4096} = 2{,}44 \\times 10^{-3}\\ \\text{V}$$Diviser par 12 donne 0,83 V : le nombre de valeurs est $2^{12}$, pas 12. Les 9,8 mV correspondent à 10 bits.'
    },
    {
      q: 'On répète 16 fois une mesure. L\'écart type vaut 0,4 °C. Quelle est l\'incertitude élargie de la moyenne ?',
      options: ['0,1 °C', '0,2 °C', '0,8 °C', '0,05 °C'],
      answer: 1,
      correction: '$$U = 2 \\times \\dfrac{0{,}4}{\\sqrt{16}} = 0{,}2\\ \\text{°C}$$La valeur 0,1 °C est l\'incertitude-type : il manque le facteur 2. La valeur 0,05 °C vient d\'une division par 16 au lieu de sa racine.'
    },
    {
      q: 'Un thermomètre affiche 21,37 °C. À côté, un appareil étalon indique 19,8 °C. Que peut-on dire du thermomètre ?',
      options: ['Il a une bonne résolution mais il est inexact', 'Il est exact car il affiche deux décimales', 'Il a une mauvaise résolution mais il est exact', 'Il faut répéter les mesures pour qu\'il soit juste'],
      answer: 0,
      correction: 'Il distingue le centième de degré, donc sa résolution est fine. Mais il se trompe de plus de 1,5 °C. Répéter la mesure ne supprime pas ce décalage : il faut le régler.'
    },
    {
      q: 'Où placer la sonde de CO₂ qui pilote l\'air neuf d\'une grande salle ?',
      options: ['Dans la gaine d\'air neuf', 'Dans la gaine de soufflage', 'Dans la gaine de reprise', 'Contre une bouche de soufflage'],
      answer: 2,
      correction: 'L\'air repris vient de toute la salle : il représente la moyenne de l\'air respiré. L\'air neuf ou soufflé n\'a pas encore reçu le CO₂ des occupants, la sonde indiquerait donc une valeur trop basse.'
    },
    {
      q: 'Une sonde d\'ambiance affiche 2 °C de trop. Elle commande le chauffage, réglé à 20 °C. Quelle sera la vraie température de la salle ?',
      options: ['22 °C', '20 °C', '24 °C', '18 °C'],
      answer: 3,
      correction: 'Le régulateur agit jusqu\'à lire 20 °C. À cet instant, la salle est en réalité à 18 °C. La régulation fonctionne, mais sur une information décalée. Répondre 22 °C, c\'est ajouter l\'erreur au lieu de la retirer.'
    },
    {
      q: 'Un pont de Wheatstone a des résistances de 120 Ω et une alimentation de 5 V. Le capteur varie de 2 Ω. Quelle tension mesure-t-on environ ?',
      options: ['83 mV', '21 mV', '42 mV', '2,5 V'],
      answer: 1,
      correction: '$$\\Delta V \\approx \\dfrac{5 \\times 2}{4 \\times 120} = 0{,}021\\ \\text{V} = 21\\ \\text{mV}$$Oublier le facteur 4 donne 83 mV. La formule simple convient ici, car 2 Ω est très petit devant 120 Ω.'
    }
  ],

  exercices: [
    {
      titre: 'Lire une sonde de température 0–10 V',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la sonde de l\'air repris dans une centrale de traitement d\'air', a: -20, b: 40, v: [6, 8] },
          { t: 'la sonde extérieure d\'une chaufferie', a: -30, b: 50, v: [4.3, 7.5] },
          { t: 'la sonde de départ d\'un plancher chauffant', a: -10, b: 110, v: [3, 4.6] }
        ]);
        const v = randFloat(cas.v[0], cas.v[1], 2), e = cas.b - cas.a;
        const t = parseFloat((cas.a + v / 10 * e).toFixed(1));
        return {
          statement: `L'écran d'une régulation est en panne. Pour connaître la température, Malik branche un voltmètre sur ${cas.t}. La notice indique une plage de mesure de ${nb(cas.a)} à ${cas.b} °C pour un signal de 0 à 10 V. Il lit ${nb(v, 2)} V.<br/><br/><strong>Quelle est la température mesurée, en °C, arrondie au dixième ?</strong>`,
          answer: t, tolerance: 0.15, unit: '°C',
          pieges: [v / 10 * e, v / 10 * cas.b],
          hint: 'Cherche quelle fraction de l\'étendue de mesure représente la tension, puis pars de la valeur minimale de la sonde.',
          solution: [
            `Étendue de mesure :$$${cas.b} - (${fr(cas.a, 0)}) = ${e}\\ \\text{°C}$$`,
            `Température mesurée :$$\\begin{aligned} \\theta &= ${fr(cas.a, 0)} + \\dfrac{${fr(v, 2)}}{10} \\times ${e} \\\\[8pt] \\theta &= ${fr(t, 1)}\\ \\text{°C} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Le pas du convertisseur, en unités mesurées',
      source: null,
      generate() {
        const cas = pick([
          { g: 'une pression d\'air', t: 'dans la gaine de soufflage d\'un cinéma', u: 'Pa', ut: '\\text{Pa}', e: [10, 25] },
          { g: 'un débit d\'air', t: 'à la sortie d\'un caisson d\'extraction', u: 'm³/h', ut: '\\text{m}^3\\text{/h}', e: [20, 120] }
        ]);
        const e = 100 * rand(...cas.e), n = pick([8, 10, 12]);
        const q = parseFloat((e / 2 ** n).toFixed(2));
        return {
          statement: `Un transmetteur mesure ${cas.g} ${cas.t}, de 0 à ${nb(e)} ${cas.u}. Son signal 0–10 V arrive sur l'entrée d'un automate, équipée d'un convertisseur de ${n} bits qui couvre toute la plage 0–10 V.<br/><br/>La cliente demande si l'automate verra de petites variations.<br/><br/><strong>Quelle variation correspond à un pas du convertisseur, en ${cas.u}, arrondie au centième ?</strong>`,
          answer: q, tolerance: Math.max(0.006, 0.01 * q), unit: cas.u,
          pieges: [e / n, 10 / 2 ** n, e / (2 * n)],
          hint: 'Calcule le nombre de valeurs possibles avec une puissance de 2, puis partage l\'étendue de mesure en autant de pas.',
          solution: [
            `Nombre de valeurs possibles :$$2^{${n}} = ${2 ** n}$$`,
            `Un pas, ramené à la grandeur mesurée :$$q = \\dfrac{${e}}{${2 ** n}} = ${fr(q, 2)}\\ ${cas.ut}$$`,
            'L\'automate ne distingue pas deux valeurs plus proches que ce pas. La précision du transmetteur s\'ajoute à cette limite.'
          ]
        };
      }
    },
    {
      titre: 'Une Pt100 au bout d\'un long câble',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le ballon de stockage d\'un hôtel', l: [15, 45] },
          { t: 'la sonde d\'un capteur solaire en toiture', l: [20, 60] },
          { t: 'une chambre froide au fond d\'un entrepôt', l: [30, 80] }
        ]);
        const l = rand(...cas.l), s = pick([0.5, 0.75, 1.5]);
        const r = parseFloat((2 * 0.017 * l / s).toFixed(2)), e = parseFloat((r / 0.385).toFixed(1));
        return {
          statement: `Une sonde Pt100 mesure la température pour ${cas.t}. Elle est reliée au régulateur par un câble à deux fils de cuivre, long de ${l} m et de section ${nb(s, s === 0.75 ? 2 : 1)} mm². Le régulateur ne sait pas séparer la résistance des fils de celle de la sonde.<br/><br/>Données : résistivité du cuivre 0,017 Ω·mm²/m ; sensibilité de la sonde 0,385 Ω/°C.<br/><br/><strong>De combien la température affichée est-elle trop élevée, en °C, arrondie au dixième ?</strong>`,
          answer: e, tolerance: Math.max(0.06, 0.015 * e), unit: '°C',
          pieges: [e / 2, r, r * 0.385],
          hint: 'Le courant fait l\'aller et le retour : compte deux fois la longueur. Convertis ensuite la résistance des fils en degrés avec la sensibilité.',
          solution: [
            `Résistance des deux fils :$$R = 0{,}017 \\times \\dfrac{2 \\times ${l}}{${fr(s, s === 0.75 ? 2 : 1)}} = ${fr(r, 2)}\\ \\text{Ω}$$`,
            `Écart de température équivalent :$$\\dfrac{${fr(r, 2)}}{0{,}385} = ${fr(e, 1)}\\ \\text{°C}$$`,
            'Un montage à trois ou quatre fils supprime presque cette erreur. On peut aussi placer un transmetteur 4–20 mA près de la sonde.'
          ]
        };
      }
    },
    {
      titre: 'Incertitude d\'une série de mesures',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le débit d\'une bouche d\'extraction', u: 'm³/h', ut: '\\text{m}^3\\text{/h}', m: [45, 90], s: [3, 8], d: 1, a: 'au dixième' },
          { t: 'la température de soufflage d\'un climatiseur', u: '°C', ut: '\\text{°C}', m: [12, 18], s: [0.4, 0.9], d: 2, a: 'au centième' }
        ]);
        const n = rand(6, 25), m = randFloat(cas.m[0], cas.m[1], 1), s = randFloat(cas.s[0], cas.s[1], cas.d);
        const u1 = parseFloat((s / Math.sqrt(n)).toFixed(3)), u = parseFloat((2 * u1).toFixed(cas.d));
        return {
          statement: `Pour un rapport de mise au point, Sofia mesure ${n} fois de suite ${cas.t}. La moyenne est de ${nb(m, 1)} ${cas.u} et l'écart type de ${nb(s, cas.d)} ${cas.u}. L'appareil vient d'être vérifié : on ne tient compte que de la dispersion des mesures.<br/><br/><strong>Quelle est l'incertitude élargie de la moyenne, pour une confiance d'environ 95 %, en ${cas.u}, arrondie ${cas.a} ?</strong>`,
          answer: u, tolerance: cas.d === 1 ? 0.1 : 0.012, unit: cas.u,
          pieges: [2 * s, u / 2, 2 * s / n],
          hint: 'Divise l\'écart type par la racine carrée du nombre de mesures. Multiplie ensuite par 2.',
          solution: [
            `Incertitude-type de la moyenne :$$u = \\dfrac{${fr(s, cas.d)}}{\\sqrt{${n}}} = ${fr(u1, 3)}\\ ${cas.ut}$$`,
            `Incertitude élargie :$$U = 2 \\times ${fr(u1, 3)} = ${fr(u, cas.d)}\\ ${cas.ut}$$`,
            `La moyenne est donc connue à ${nb(u, cas.d)} ${cas.u} près. Pour diviser cette incertitude par 2, il faudrait quatre fois plus de mesures.`
          ]
        };
      }
    },
    {
      titre: 'La sonde de CO₂ d\'un centre aquatique',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2025',
      enonce: 'Dans un centre aquatique, une sonde de CO₂ pilote le débit d\'air neuf. Elle mesure de 0 à 2 000 ppm et délivre un signal 0–10 V. Sa notice garantit une précision de 50 ppm, plus 2 % de la valeur mesurée. Elle est reliée à une entrée 0–10 V de 12 bits.<br/><br/><strong>1. Quelle tension délivre-t-elle dans un air extérieur à 400 ppm ?<br/>2. En pleine affluence, on mesure 5,5 V. Quelle est la concentration, et entre quelles limites se trouve-t-elle ?<br/>3. Calcule le pas du convertisseur en ppm. Limite-t-il la qualité de la mesure ?<br/>4. Dans quelle gaine faut-il placer la sonde ? Justifie.</strong>',
      correction: [
        '<strong>1.</strong> La tension est proportionnelle à la concentration :$$U = \\dfrac{400}{2000} \\times 10 = 2{,}0\\ \\text{V}$$',
        '<strong>2.</strong> Concentration mesurée :$$\\dfrac{5{,}5}{10} \\times 2000 = 1100\\ \\text{ppm}$$Précision à cette valeur :$$50 + 0{,}02 \\times 1100 = 72\\ \\text{ppm}$$La concentration se trouve entre 1 028 et 1 172 ppm.',
        '<strong>3.</strong> Un CAN 12 bits distingue 4 096 valeurs :$$q = \\dfrac{2000}{4096} = 0{,}49\\ \\text{ppm}$$Ce pas est environ 150 fois plus petit que l\'erreur possible de la sonde. Le convertisseur ne limite donc pas la mesure : c\'est la sonde qui fixe sa qualité.',
        '<strong>4.</strong> Il faut la placer dans la gaine de reprise. L\'air repris vient de toute la halle et représente l\'air respiré par les baigneurs. Dans la gaine d\'air neuf, elle mesurerait seulement l\'air extérieur.'
      ]
    },
    {
      titre: 'Surveiller l\'encrassement d\'un filtre',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2022',
      enonce: 'Dans la centrale d\'air d\'un hangar, un pressostat différentiel surveille le filtre d\'air neuf. Son contact change d\'état quand la différence de pression atteint 150 Pa.<br/><br/><strong>1. Où faut-il raccorder les deux prises de pression du pressostat ?<br/>2. Pourquoi la différence de pression augmente-t-elle avec le temps ?<br/>3. Le signal du pressostat est-il analogique ou tout ou rien ? Sur quel type d\'entrée de l\'automate le raccorde-t-on ?<br/>4. L\'exploitant voudrait suivre l\'encrassement jour après jour. Quel appareil lui proposes-tu ?</strong>',
      correction: [
        '<strong>1.</strong> Une prise se place juste avant le filtre et l\'autre juste après. La pression la plus élevée est du côté où l\'air arrive : on y raccorde la prise haute pression.',
        '<strong>2.</strong> Les poussières bouchent peu à peu le filtre. L\'air passe plus difficilement et la perte de charge augmente, pour un même débit. À 150 Pa, l\'automate demande le remplacement du filtre.',
        '<strong>3.</strong> Le signal est tout ou rien : le contact est ouvert ou fermé. On le raccorde sur une entrée numérique, souvent notée DI.',
        '<strong>4.</strong> Il faut un transmetteur de pression différentielle, avec une sortie 0–10 V ou 4–20 mA, sur une entrée analogique. L\'automate enregistre alors la perte de charge et permet de prévoir le remplacement. Pour comparer les jours entre eux, il faut relever la valeur au même débit.'
      ]
    },
    {
      titre: 'Pont de Wheatstone : quand la formule simple ne suffit plus',
      type: 'libre',
      source: null,
      enonce: 'Une sonde Pt100 est placée dans un pont de Wheatstone, avec trois résistances fixes de 100 Ω. Le pont est alimenté sous 10 V. La sonde mesure une eau à 50 °C.<br/><br/><strong>1. Calcule la variation de résistance de la sonde par rapport à 0 °C.<br/>2. Calcule la tension du pont avec la formule simple.<br/>3. Calcule la tension avec la formule exacte.<br/>4. Un régulateur utilise la formule simple. Quelle température affiche-t-il ? Conclus.</strong>',
      correction: [
        '<strong>1.</strong> La sonde gagne 0,385 Ω par degré :$$\\Delta R = 0{,}385 \\times 50 = 19{,}25\\ \\text{Ω}$$',
        '<strong>2.</strong> Formule simple :$$\\Delta V = \\dfrac{10 \\times 19{,}25}{4 \\times 100} = 0{,}481\\ \\text{V}$$',
        '<strong>3.</strong> Formule exacte :$$\\begin{aligned} \\Delta V &= \\dfrac{10 \\times 19{,}25}{4 \\times 100 + 2 \\times 19{,}25} \\\\[8pt] \\Delta V &= \\dfrac{192{,}5}{438{,}5} = 0{,}439\\ \\text{V} \\end{aligned}$$',
        '<strong>4.</strong> Le régulateur reçoit 0,439 V. Avec la formule simple, il en déduit :$$\\Delta R = \\dfrac{0{,}439 \\times 400}{10} = 17{,}56\\ \\text{Ω}$$$$\\theta = \\dfrac{17{,}56}{0{,}385} = 45{,}6\\ \\text{°C}$$Il affiche 45,6 °C au lieu de 50 °C. La variation atteint presque 20 % de la résistance de base : elle n\'est plus très petite. Il faut la formule exacte ou un conditionneur qui corrige cet écart.'
      ]
    }
  ],

  probleme: {
    context: 'Dans un immeuble de bureaux, un ventilateur maintient une pression constante dans la gaine de soufflage. Un transmetteur mesure cette pression de 0 à 500 Pa et délivre un courant 4–20 mA. Son erreur maximale vaut 1 % de l\'étendue de mesure.<br/><br/>Le courant traverse une résistance de 250 Ω. La tension obtenue arrive sur une entrée 0–10 V de l\'automate, avec un convertisseur de 12 bits. La consigne est de 300 Pa. Un jour, la pression réelle est de 320 Pa.',
    tasks: [
      'Calculer le courant délivré par le transmetteur, puis la tension à l\'entrée de l\'automate.',
      'Calculer le nombre fourni par le convertisseur.',
      'Calculer le pas du convertisseur, en pascals, et le comparer à l\'erreur du transmetteur.',
      'Calculer l\'écart entre la consigne et la mesure. Dans quel sens l\'automate doit-il agir sur le ventilateur ?',
      'Un rongeur coupe le câble du transmetteur. Quelle pression l\'automate calcule-t-il ? Que risque-t-il de faire si aucun défaut n\'est programmé ?'
    ],
    solutions: [
      'Courant du transmetteur :$$I = 4 + \\dfrac{320}{500} \\times 16 = 14{,}24\\ \\text{mA}$$Tension aux bornes de la résistance :$$U = 250 \\times 0{,}01424 = 3{,}56\\ \\text{V}$$',
      'Le convertisseur partage 10 V en 4 096 pas :$$N = \\dfrac{3{,}56}{10} \\times 4096 = 1458$$',
      'Un pas en tension :$$q = \\dfrac{10}{4096} = 2{,}44 \\times 10^{-3}\\ \\text{V}$$De 0 à 500 Pa, la tension passe de 1 à 5 V, soit 125 Pa par volt :$$125 \\times 2{,}44 \\times 10^{-3} = 0{,}31\\ \\text{Pa}$$L\'erreur du transmetteur atteint 1 % de 500 Pa, soit 5 Pa. Elle est bien plus grande que le pas : le convertisseur convient.',
      'Écart :$$300 - 320 = -20\\ \\text{Pa}$$La pression est trop forte : l\'automate doit réduire la vitesse du ventilateur. L\'écart dépasse les 5 Pa d\'erreur possible, il est donc bien réel.',
      'Le courant est nul, donc la tension aussi. Le calcul donne :$$p = (0 - 1) \\times 125 = -125\\ \\text{Pa}$$L\'automate croit que la pression est très basse et accélère le ventilateur jusqu\'au maximum. Il faut programmer une alarme dès que le courant passe nettement sous 4 mA et imposer une vitesse de repli.'
    ],
    finalAnswer: 'Le transmetteur délivre 14,24 mA et l\'automate lit 1458, soit 320 Pa à 5 Pa près. Le signal 4–20 mA permet de reconnaître un câble coupé, à condition de programmer l\'alarme.'
  }
});
