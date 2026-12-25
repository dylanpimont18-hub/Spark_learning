/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-regime-sinusoidal.js
   Physique-chimie : régime sinusoïdal monophasé
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-regime-sinusoidal',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Régime sinusoïdal monophasé',
  subtitle: 'Valeur efficace, déphasage, puissances et facteur de puissance',
  keywords: ['Valeur efficace', 'Déphasage', 'Puissance active', 'Puissance réactive', 'Facteur de puissance', 'Compensation'],

  cours: {
    intro: 'Un convecteur et un moteur branchés sur la même prise de 230 V peuvent consommer la même puissance et, pourtant, ne pas appeler le même courant.<br/><br/>La différence vient du <strong>facteur de puissance</strong>, noté $\\cos\\varphi$. Il permet de choisir les câbles, de lire une plaque de moteur et de comprendre pourquoi on installe des condensateurs.',
    principe: 'En régime sinusoïdal, la tension et le courant changent sans cesse de sens. En France, le réseau effectue 50 cycles par seconde : sa fréquence est de 50 Hz.<br/><br/><strong>Valeur efficace.</strong> C\'est la valeur qu\'affiche un multimètre. Une tension efficace de 230 V chauffe une résistance autant qu\'une tension continue de 230 V.<br/><br/><strong>Déphasage.</strong> Dans une résistance, la tension et le courant varient ensemble. Dans un moteur, les bobines retardent le courant : il atteint son maximum après la tension. Ce décalage s\'exprime par un angle $\\varphi$.<br/><br/><strong>Trois puissances.</strong> La puissance active $P$ est vraiment consommée : elle devient de la chaleur ou un mouvement. La puissance réactive $Q$ fait des allers et retours entre le réseau et les bobines pour créer le champ magnétique. La puissance apparente $S$ tient compte des deux : c\'est elle qui fixe le courant dans les câbles.',
    diagram: {
      title: 'Le courant d\'un moteur est en retard sur la tension',
      svg: `
        <svg viewBox="0 0 360 240" role="img" aria-labelledby="sin-a-t sin-a-d">
          <title id="sin-a-t">Tension et courant d'un moteur au cours du temps</title>
          <desc id="sin-a-d">Deux courbes sinusoïdales de même période. La courbe du courant atteint son maximum un peu après celle de la tension : le courant est en retard.</desc>
          <path class="axe" d="M40 20V210M40 115H350"/>
          <path class="trait" d="M40 115L45 100.5L50 86.8L55 74.5L60 64.2L65 56.4L70 51.6L75 50L80 51.6L85 56.4L90 64.2L95 74.5L100 86.8L105 100.5L110 115L115 129.5L120 143.2L125 155.5L130 165.8L135 173.6L140 178.4L145 180L150 178.4L155 173.6L160 165.8L165 155.5L170 143.2L175 129.5L180 115L185 100.5L190 86.8L195 74.5L200 64.2L205 56.4L210 51.6L215 50L220 51.6L225 56.4L230 64.2L235 74.5L240 86.8L245 100.5L250 115L255 129.5L260 143.2L265 155.5L270 165.8L275 173.6L280 178.4L285 180L290 178.4L295 173.6L300 165.8L305 155.5"/>
          <path class="froid" d="M40 143.8L45 135.4L50 126L55 116L60 106L65 96.4L70 87.7L75 80.5L80 74.9L85 71.4L90 70L95 70.9L100 74L105 79.2L110 86.2L115 94.6L120 104L125 114L130 124L135 133.6L140 142.3L145 149.5L150 155.1L155 158.6L160 160L165 159.1L170 156L175 150.8L180 143.8L185 135.4L190 126L195 116L200 106L205 96.4L210 87.7L215 80.5L220 74.9L225 71.4L230 70L235 70.9L240 74L245 79.2L250 86.2L255 94.6L260 104L265 114L270 124L275 133.6L280 142.3L285 149.5L290 155.1L295 158.6L300 160L305 159.1"/>
          <path class="pointille" d="M75 32V50M91 60V32"/>
          <text class="texte" x="84" y="24" font-size="13" text-anchor="middle">retard</text>
          <text class="texte" x="118" y="70" font-size="13">tension u</text>
          <text class="texte" x="164" y="196" font-size="13">courant i</text>
          <text class="texte-doux" x="350" y="134" font-size="13" text-anchor="end">Temps</text>
        </svg>`,
      caption: 'Une période dure 20 ms à 50 Hz. Le retard correspond ici à un déphasage d\'environ 40°.'
    },
    diagrams: [
      {
        title: 'Le triangle des puissances et la compensation',
        svg: `
        <svg viewBox="0 0 360 215" role="img" aria-labelledby="sin-b-t sin-b-d">
          <title id="sin-b-t">Triangle des puissances avant et après compensation</title>
          <desc id="sin-b-d">La puissance active P est horizontale et la puissance réactive Q est verticale. La puissance apparente S est l'hypoténuse. Un condensateur fournit la puissance réactive Qc : la nouvelle puissance apparente S prime est plus petite.</desc>
          <path class="trait" d="M40 170H250V50Z"/>
          <path class="pointille" d="M40 170L250 130"/>
          <path class="axe" d="M86 170A46 46 0 0 0 80 147"/>
          <path class="froid" d="M270 52V128M265 61L270 51L275 61M265 119L270 129L275 119"/>
          <text class="texte" x="94" y="154" font-size="13">φ</text>
          <text class="texte" x="145" y="192" font-size="13" text-anchor="middle">P (W)</text>
          <text class="texte" x="130" y="96" font-size="13" text-anchor="end">S (VA)</text>
          <text class="texte" x="260" y="156" font-size="13">Q (var)</text>
          <text class="texte" x="282" y="94" font-size="13">Qc</text>
          <text class="texte" x="206" y="160" font-size="13" text-anchor="middle">S'</text>
        </svg>`,
        caption: 'Le condensateur fournit Qc sur place. P ne change pas, mais la puissance apparente passe de S à S\', donc le courant diminue.'
      }
    ],
    definitions: [
      { term: 'Valeur efficace $U$, $I$', def: 'Valeur de la tension ou du courant continu qui produirait le même échauffement dans une résistance. C\'est la valeur des plaques et des appareils de mesure.' },
      { term: 'Déphasage $\\varphi$', def: 'Angle qui mesure le décalage entre la tension et le courant. Il est nul pour une résistance et positif quand le courant est en retard.' },
      { term: 'Puissance active $P$', def: 'Puissance réellement consommée, en watts (W). C\'est elle que compte le compteur d\'énergie.' },
      { term: 'Puissance réactive $Q$', def: 'Puissance échangée avec les bobines et les condensateurs, en voltampères réactifs (var). Elle ne produit ni chaleur utile ni mouvement.' },
      { term: 'Puissance apparente $S$', def: 'Produit de la tension et du courant efficaces, en voltampères (VA). Elle sert à choisir les câbles, les transformateurs et l\'abonnement.' },
      { term: 'Facteur de puissance $\\cos\\varphi$', def: 'Rapport entre la puissance active et la puissance apparente. Il vaut 1 pour une résistance et reste inférieur à 1 pour un moteur.' },
      { term: 'Impédance $Z$', def: 'Rapport entre la tension et le courant efficaces d\'un appareil, en ohms (Ω). Elle joue le rôle de la résistance en régime sinusoïdal.' }
    ],
    formulas: [
      { tex: 'U = \\dfrac{U_{\\text{max}}}{\\sqrt{2}} \\qquad T = \\dfrac{1}{f}', legende: '$U$ : valeur efficace de la tension (V)<br/>$U_{\\text{max}}$ : valeur maximale (V)<br/>$T$ : période (s) ; $f$ : fréquence (Hz)' },
      { tex: '\\begin{aligned} P &= U \\times I \\times \\cos\\varphi \\\\[4pt] Q &= U \\times I \\times \\sin\\varphi \\\\[4pt] S &= U \\times I \\end{aligned}', legende: 'Puissances en monophasé<br/>$P$ en W, $Q$ en var, $S$ en VA<br/>$U$, $I$ : valeurs efficaces' },
      { tex: 'S^2 = P^2 + Q^2 \\qquad \\tan\\varphi = \\dfrac{Q}{P}', legende: 'Triangle des puissances. On en déduit aussi $\\cos\\varphi = \\dfrac{P}{S}$' },
      { tex: 'P_{\\text{t}} = P_1 + P_2 \\qquad Q_{\\text{t}} = Q_1 + Q_2', legende: 'Théorème de Boucherot, pour plusieurs appareils<br/>Les puissances actives s\'ajoutent, les puissances réactives aussi. Les puissances apparentes et les courants ne s\'ajoutent pas directement.' },
      { tex: 'C = \\dfrac{P \\times (\\tan\\varphi - \\tan\\varphi\')}{2 \\pi f \\times U^2}', legende: '$C$ : capacité du condensateur de compensation (F)<br/>$\\varphi$, $\\varphi\'$ : déphasages avant et après compensation' },
      { tex: '\\begin{aligned} Z &= \\sqrt{R^2 + \\left(L\\omega - \\dfrac{1}{C\\omega}\\right)^2} \\\\[8pt] \\tan\\varphi &= \\dfrac{L\\omega - \\dfrac{1}{C\\omega}}{R} \\end{aligned}', legende: 'Résistance $R$ (Ω), bobine $L$ (H) et condensateur $C$ (F) en série, avec $\\omega = 2 \\pi f$<br/>Sans condensateur, on supprime le terme en $C$. Si les deux termes se compensent, $\\varphi = 0$ : c\'est la résonance.' }
    ],
    method: {
      title: 'Trouver le courant total de plusieurs appareils',
      steps: [
        'Pour chaque appareil, noter la puissance active et le $\\cos\\varphi$. Pour un chauffage électrique, $\\cos\\varphi = 1$.',
        'Calculer la puissance réactive de chacun : $Q = P \\times \\tan\\varphi$.',
        'Additionner les puissances actives, puis les puissances réactives.',
        'Calculer la puissance apparente totale avec le triangle des puissances.',
        'Diviser par la tension pour obtenir le courant, puis le comparer au calibre de la protection.'
      ]
    },
    example: {
      statement: 'La plaque d\'un extracteur d\'air monophasé indique : 230 V, 50 Hz, 6,5 A, $\\cos\\varphi = 0{,}82$.<br/><br/>Calculer ses puissances apparente, active et réactive en fonctionnement nominal.',
      steps: [
        'Puissance apparente :$$\\begin{aligned} S &= U \\times I \\\\[4pt] S &= 230 \\times 6{,}5 = 1495\\ \\text{VA} \\end{aligned}$$',
        'Puissance active :$$\\begin{aligned} P &= S \\times \\cos\\varphi \\\\[4pt] P &= 1495 \\times 0{,}82 = 1226\\ \\text{W} \\end{aligned}$$',
        'Puissance réactive, avec le triangle des puissances :$$\\begin{aligned} Q &= \\sqrt{S^2 - P^2} \\\\[4pt] Q &= \\sqrt{1495^2 - 1226^2} \\\\[4pt] Q &= 856\\ \\text{var} \\end{aligned}$$'
      ],
      answer: 'L\'extracteur consomme 1 226 W. Le câble doit pourtant transporter le courant de 1 495 VA, à cause des 856 var échangés avec le réseau.'
    },
    piege: '<strong>Calculer le courant d\'un moteur avec $I = \\dfrac{P}{U}$.</strong> Cette relation ne vaut que pour une résistance.<br/><br/>Pour l\'extracteur de l\'exemple, elle donnerait 5,3 A au lieu de 6,5 A. Une protection choisie avec cette valeur pourrait se déclencher en fonctionnement normal.',
    recap: [
      'Les plaques et les multimètres donnent des valeurs efficaces. La valeur maximale est 1,41 fois plus grande.',
      'La puissance active se consomme, la puissance réactive fait des allers et retours, la puissance apparente fixe le courant.',
      'Le facteur de puissance est le rapport de la puissance active à la puissance apparente.',
      'À puissance active égale, un mauvais facteur de puissance augmente le courant et les pertes dans les câbles.',
      'Un condensateur placé près du moteur fournit la puissance réactive et réduit le courant en ligne.'
    ]
  },

  quiz: [
    {
      q: 'Un multimètre affiche 230 V sur une prise. Quelle est la valeur maximale de la tension ?',
      options: ['163 V', '230 V', '325 V', '460 V'],
      answer: 2,
      correction: 'Le multimètre donne la valeur efficace :$$U_{\\text{max}} = 230 \\times \\sqrt{2} = 325\\ \\text{V}$$Diviser par $\\sqrt{2}$ au lieu de multiplier donne 163 V.'
    },
    {
      q: 'Quelle est la durée d\'une période sur le réseau à 50 Hz ?',
      options: ['20 ms', '50 ms', '2 ms', '20 s'],
      answer: 0,
      correction: '$$T = \\dfrac{1}{f} = \\dfrac{1}{50} = 0{,}020\\ \\text{s} = 20\\ \\text{ms}$$La période est l\'inverse de la fréquence : il y a 50 cycles en une seconde.'
    },
    {
      q: 'Quel appareil a un facteur de puissance très proche de 1 ?',
      options: ['Un moteur de ventilateur à vide', 'Un transformateur sans charge', 'Une bobine de contacteur', 'Un chauffe-eau à résistance'],
      answer: 3,
      correction: 'Dans une résistance, le courant et la tension varient ensemble : le déphasage est nul et $\\cos\\varphi = 1$. Les trois autres appareils contiennent des bobines, qui retardent le courant.'
    },
    {
      q: 'Un circulateur absorbe 920 W et 5 A sous 230 V. Quel est son facteur de puissance ?',
      options: ['0,60', '0,80', '1,25', '4,00'],
      answer: 1,
      correction: '$$\\cos\\varphi = \\dfrac{P}{U \\times I} = \\dfrac{920}{230 \\times 5} = 0{,}80$$La valeur 1,25 vient du rapport inversé : un facteur de puissance ne dépasse jamais 1.'
    },
    {
      q: 'Dans un moteur asynchrone, comment se place le courant par rapport à la tension ?',
      options: ['Il est en retard sur la tension', 'Il est en avance sur la tension', 'Il varie en même temps qu\'elle', 'Il a une fréquence plus faible'],
      answer: 0,
      correction: 'Les bobines du moteur s\'opposent aux variations du courant et le retardent. Un condensateur ferait l\'inverse : son courant est en avance. La fréquence est la même pour les deux.'
    },
    {
      q: 'Deux moteurs consomment la même puissance active sous la même tension. Le premier a un $\\cos\\varphi$ de 0,9, le second de 0,6. Que peut-on dire des courants ?',
      options: ['Le premier appelle un courant plus grand', 'Le second appelle un courant plus grand', 'Les deux courants sont égaux', 'Le second n\'appelle presque pas de courant'],
      answer: 1,
      correction: '$I = \\dfrac{P}{U \\times \\cos\\varphi}$ : plus le facteur de puissance est faible, plus le courant est grand. Le second moteur appelle ici 1,5 fois plus de courant que le premier.'
    },
    {
      q: 'Un appareil a une puissance apparente de 500 VA et une puissance active de 400 W. Quelle est sa puissance réactive ?',
      options: ['100 var', '640 var', '300 var', '900 var'],
      answer: 2,
      correction: '$$Q = \\sqrt{500^2 - 400^2} = 300\\ \\text{var}$$Soustraire directement donne 100 : les puissances forment un triangle rectangle, elles ne se soustraient pas comme des longueurs alignées.'
    },
    {
      q: 'On ajoute un condensateur bien choisi aux bornes d\'un moteur. Qu\'est-ce qui diminue ?',
      options: ['La puissance active du moteur', 'Le couple fourni par le moteur', 'La tension aux bornes du moteur', 'Le courant dans le câble d\'alimentation'],
      answer: 3,
      correction: 'Le condensateur fournit sur place la puissance réactive du moteur. Le câble ne la transporte plus, donc le courant en ligne baisse. Le moteur, lui, fonctionne comme avant et consomme la même puissance active.'
    },
    {
      q: 'Un convecteur et un moteur fonctionnent ensemble sur le même départ. Comment calcule-t-on la puissance apparente totale ?',
      options: ['On additionne les deux puissances apparentes', 'On additionne les P, puis les Q, puis on forme le triangle', 'On additionne les P et on divise par la moyenne des cos φ', 'On garde la plus grande des deux puissances apparentes'],
      answer: 1,
      correction: 'Les courants des deux appareils ne sont pas en phase, donc leurs puissances apparentes ne s\'ajoutent pas. Seules les puissances actives, entre elles, et les puissances réactives, entre elles, s\'additionnent.'
    },
    {
      q: 'Une bobine a une inductance de 0,2 H. Quelle est sa réactance $L\\omega$ à 50 Hz ?',
      options: ['10 Ω', '62,8 Ω', '31,4 Ω', '250 Ω'],
      answer: 1,
      correction: '$$L\\omega = 0{,}2 \\times 2 \\pi \\times 50 = 62{,}8\\ \\text{Ω}$$Oublier $2\\pi$ donne 10 Ω. La réactance d\'une bobine augmente avec la fréquence.'
    }
  ],

  exercices: [
    {
      titre: 'Courant absorbé par un moteur monophasé',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le moteur d\'un extracteur de cuisine', p: [37, 75], n: [62, 72] },
          { t: 'la pompe de relevage des condensats d\'un immeuble', p: [37, 110], n: [65, 74] },
          { t: 'la pompe de filtration d\'une piscine privée', p: [55, 150], n: [68, 77] }
        ]);
        const pu = 10 * rand(...cas.p), n = rand(...cas.n), c = randFloat(0.75, 0.9, 2);
        const pa = Math.round(pu / (n / 100));
        const i = parseFloat((pa / (230 * c)).toFixed(1));
        return {
          statement: `Avant de choisir une protection, Jade relève la plaque ${de(cas.t)}. Le moteur est monophasé, sous 230 V. Il fournit une puissance mécanique de ${nb(pu)} W, avec un rendement de ${n} % et un facteur de puissance de ${nb(c, 2)}.<br/><br/><strong>Quel courant le moteur absorbe-t-il en fonctionnement nominal, en ampères, arrondi au dixième ?</strong>`,
          answer: i, tolerance: Math.max(0.06, 0.01 * i), unit: 'A',
          pieges: [pa / 230, pu / (230 * c), pu / 230],
          hint: 'La plaque donne la puissance mécanique. Calcule d\'abord la puissance électrique absorbée avec le rendement, puis le courant avec le facteur de puissance.',
          solution: [
            `Puissance active absorbée :$$P = \\dfrac{${pu}}{${fr(n / 100, 2)}} = ${pa}\\ \\text{W}$$`,
            `Courant absorbé :$$\\begin{aligned} I &= \\dfrac{P}{U \\times \\cos\\varphi} \\\\[8pt] I &= \\dfrac{${pa}}{230 \\times ${fr(c, 2)}} \\\\[8pt] I &= ${fr(i, 1)}\\ \\text{A} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Mesurer un facteur de puissance',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le compresseur d\'un climatiseur', i: [4, 9], c: [0.78, 0.93] },
          { t: 'un ventilateur ancien, dans une réserve de magasin', i: [1.5, 4], c: [0.55, 0.72] },
          { t: 'la pompe d\'une fontaine de parc', i: [3, 8], c: [0.74, 0.9] }
        ]);
        let i, p, c;
        do {
          i = randFloat(cas.i[0], cas.i[1], 1);
          p = 5 * Math.round(230 * i * randFloat(cas.c[0], cas.c[1], 3) / 5);
          c = parseFloat((p / (230 * i)).toFixed(2));
        } while (Math.abs(Math.sqrt(1 - c * c) - c) < 0.05);
        return {
          statement: `Une technicienne branche une pince wattmétrique sur ${cas.t}. L'appareil est alimenté en monophasé sous 230 V. Elle lit un courant de ${nb(i, 1)} A et une puissance active de ${nb(p)} W.<br/><br/>Elle veut savoir si un condensateur de compensation serait utile.<br/><br/><strong>Quel est le facteur de puissance de l'appareil, sans unité, arrondi au centième ?</strong>`,
          answer: c, tolerance: 0.01, unit: '',
          pieges: [230 * i / p, Math.sqrt(1 - c * c)],
          hint: 'Compare la puissance active à la puissance apparente, c\'est-à-dire au produit de la tension et du courant.',
          solution: [
            `Puissance apparente :$$S = 230 \\times ${fr(i, 1)} = ${Math.round(230 * i)}\\ \\text{VA}$$`,
            `Facteur de puissance :$$\\cos\\varphi = \\dfrac{P}{S} = \\dfrac{${p}}{${Math.round(230 * i)}} = ${fr(c, 2)}$$`,
            c < 0.75 ? 'Ce facteur est faible : une grande partie du courant ne correspond à aucune puissance consommée.' : 'Ce facteur est courant pour un moteur bien chargé.'
          ]
        };
      }
    },
    {
      titre: 'Courant total d\'un départ',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le départ d\'un local de ventilation', a: 'un ventilateur', b: 'une batterie de chauffage électrique', p1: [40, 110], p2: [80, 200] },
          { t: 'le départ d\'un petit atelier', a: 'une pompe', b: 'un convecteur', p1: [50, 140], p2: [75, 150] }
        ]);
        let p1, p2, c, q, s, i, somme;
        do {
          p1 = 10 * rand(...cas.p1); p2 = 10 * rand(...cas.p2); c = randFloat(0.6, 0.8, 2);
          q = Math.round(p1 * parseFloat((Math.sqrt(1 - c * c) / c).toFixed(3)));
          s = Math.round(Math.hypot(p1 + p2, q));
          i = parseFloat((s / 230).toFixed(1));
          somme = p1 / 230 / c + p2 / 230;
        } while (Math.abs(somme - i) < 0.025 * i || Math.abs((p1 + p2) / 230 - i) < 0.025 * i);
        const tan = Math.sqrt(1 - c * c) / c;
        return {
          statement: `Un électricien vérifie ${cas.t}, en monophasé 230 V. Deux appareils y fonctionnent en même temps : ${cas.a} qui absorbe ${nb(p1)} W avec un facteur de puissance de ${nb(c, 2)}, et ${cas.b} de ${nb(p2)} W.<br/><br/>Le second appareil est une simple résistance.<br/><br/><strong>Quel est le courant total dans le câble du départ, en ampères, arrondi au dixième ?</strong>`,
          answer: i, tolerance: Math.max(0.06, 0.008 * i), unit: 'A',
          pieges: [somme, (p1 + p2) / 230],
          hint: 'Les deux courants ne sont pas en phase : ne les additionne pas. Additionne les puissances actives, ajoute la puissance réactive du moteur, puis forme le triangle.',
          solution: [
            `Puissance active totale :$$P_{\\text{t}} = ${p1} + ${p2} = ${p1 + p2}\\ \\text{W}$$`,
            `Puissance réactive : seul le premier appareil en échange. Pour $\\cos\\varphi = ${fr(c, 2)}$, on a $\\tan\\varphi = ${fr(tan, 3)}$ :$$Q_{\\text{t}} = ${p1} \\times ${fr(tan, 3)} = ${q}\\ \\text{var}$$`,
            `Puissance apparente totale :$$S_{\\text{t}} = \\sqrt{${p1 + p2}^2 + ${q}^2} = ${s}\\ \\text{VA}$$`,
            `Courant dans le câble :$$I = \\dfrac{${s}}{230} = ${fr(i, 1)}\\ \\text{A}$$`
          ]
        };
      }
    },
    {
      titre: 'Choisir un condensateur de compensation',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la pompe d\'un forage', p: [80, 220] },
          { t: 'le compresseur d\'une chambre froide', p: [100, 260] },
          { t: 'un gros ventilateur d\'atelier', p: [70, 180] }
        ]);
        const p = 10 * rand(...cas.p), c = randFloat(0.62, 0.8, 2), c2 = pick([0.93, 0.95]);
        const tn = x => parseFloat((Math.sqrt(1 - x * x) / x).toFixed(3));
        const t1 = tn(c), t2 = tn(c2);
        const qc = Math.round(p * (t1 - t2)), C = Math.round(qc / (100 * Math.PI * 230 * 230) * 1e6);
        return {
          statement: `Le câble qui alimente ${cas.t} chauffe. Le moteur, branché directement sur le réseau monophasé 230 V à 50 Hz, absorbe ${nb(p)} W avec un facteur de puissance de ${nb(c, 2)}. L'exploitant veut le remonter à ${nb(c2, 2)} avec un condensateur placé aux bornes du moteur.<br/><br/><strong>Quelle capacité faut-il, en microfarads (µF), arrondie à l'unité ?</strong>`,
          answer: C, tolerance: Math.max(1, 0.015 * C), unit: 'µF',
          pieges: [p * t1 / (100 * Math.PI * 52900) * 1e6, p * (c2 - c) / (100 * Math.PI * 52900) * 1e6, qc / (50 * 52900) * 1e6],
          hint: 'Calcule les tangentes des deux déphasages. Leur différence, multipliée par la puissance active, donne la puissance réactive que le condensateur doit fournir.',
          solution: [
            `Tangentes, à partir des facteurs de puissance :$$\\tan\\varphi = ${fr(t1, 3)} \\qquad \\tan\\varphi' = ${fr(t2, 3)}$$`,
            `Puissance réactive à fournir :$$Q_c = ${p} \\times (${fr(t1, 3)} - ${fr(t2, 3)}) = ${qc}\\ \\text{var}$$`,
            `Capacité :$$\\begin{aligned} C &= \\dfrac{Q_c}{2 \\pi f \\times U^2} \\\\[8pt] C &= \\dfrac{${qc}}{2 \\pi \\times 50 \\times 230^2} \\\\[8pt] C &= ${C} \\times 10^{-6}\\ \\text{F} = ${C}\\ \\mu\\text{F} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'La batterie électrique d\'un centre aquatique',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2025',
      enonce: 'La centrale d\'air d\'un centre aquatique contient une batterie électrique de 20 kW. Elle est faite de deux épingles identiques de 10 kW. Chaque épingle regroupe trois résistances identiques, et chaque résistance reçoit une tension efficace de 400 V.<br/><br/>La batterie fonctionne 3 h 30 par jour pendant les 89 jours d\'hiver. Le kilowattheure coûte 0,23 €.<br/><br/><strong>1. Quel est le facteur de puissance de cette batterie ? Justifie.<br/>2. Calcule la puissance d\'une résistance, puis le courant qui la traverse.<br/>3. Calcule la valeur de cette résistance.<br/>4. Calcule l\'énergie consommée pendant l\'hiver et son coût.</strong>',
      correction: [
        '<strong>1.</strong> La batterie ne contient que des résistances. Le courant et la tension varient ensemble : $\\varphi = 0$ et $\\cos\\varphi = 1$. Il n\'y a pas de puissance réactive.',
        '<strong>2.</strong> Puissance d\'une résistance :$$P = \\dfrac{10\\,000}{3} = 3333\\ \\text{W}$$Courant, avec $\\cos\\varphi = 1$ :$$I = \\dfrac{P}{U} = \\dfrac{3333}{400} = 8{,}33\\ \\text{A}$$',
        '<strong>3.</strong> Loi d\'Ohm avec les valeurs efficaces :$$R = \\dfrac{U}{I} = \\dfrac{400}{8{,}33} = 48\\ \\text{Ω}$$',
        '<strong>4.</strong> Énergie consommée :$$E = 20 \\times 3{,}5 \\times 89 = 6230\\ \\text{kWh}$$Coût :$$6230 \\times 0{,}23 = 1433$$La batterie coûte donc environ 1 433 € pour l\'hiver.'
      ]
    },
    {
      titre: 'Modèle simple d\'un moteur : une résistance et une bobine',
      type: 'libre',
      source: null,
      enonce: 'Pour étudier un petit moteur de ventilateur, un laboratoire le remplace par une résistance de 15 Ω en série avec une bobine de 80 mH. L\'ensemble est branché sur 230 V à 50 Hz.<br/><br/><strong>1. Calcule la réactance de la bobine, puis l\'impédance de l\'ensemble.<br/>2. Calcule le courant efficace.<br/>3. Calcule le facteur de puissance et la puissance active.<br/>4. Vérifie la puissance active avec l\'effet Joule.</strong>',
      correction: [
        '<strong>1.</strong> Réactance de la bobine :$$L\\omega = 0{,}080 \\times 2 \\pi \\times 50 = 25{,}1\\ \\text{Ω}$$Impédance :$$Z = \\sqrt{15^2 + 25{,}1^2} = 29{,}2\\ \\text{Ω}$$La somme directe, 40,1 Ω, serait inexacte : la résistance et la réactance se combinent comme les côtés d\'un triangle rectangle.',
        '<strong>2.</strong> Courant efficace :$$I = \\dfrac{U}{Z} = \\dfrac{230}{29{,}2} = 7{,}88\\ \\text{A}$$',
        '<strong>3.</strong> Facteur de puissance :$$\\cos\\varphi = \\dfrac{R}{Z} = \\dfrac{15}{29{,}2} = 0{,}514$$Puissance active :$$P = 230 \\times 7{,}88 \\times 0{,}514 = 932\\ \\text{W}$$',
        '<strong>4.</strong> Dans ce modèle, seule la résistance consomme :$$P = R \\times I^2 = 15 \\times 7{,}88^2 = 931\\ \\text{W}$$Les deux résultats concordent, aux arrondis près.'
      ]
    }
  ],

  probleme: {
    context: 'Le compresseur monophasé d\'une pompe à chaleur est installé loin du tableau électrique. Il est branché directement sur le réseau, sous 230 V à 50 Hz. Il absorbe une puissance active de 2 400 W avec un facteur de puissance de 0,70.<br/><br/>Le câble a une résistance totale de 0,50 Ω, aller et retour. L\'exploitant veut installer un condensateur aux bornes du compresseur pour obtenir un facteur de puissance de 0,95. On néglige l\'effet de la chute de tension.',
    tasks: [
      'Calculer le courant absorbé et la puissance réactive avant compensation.',
      'Calculer la puissance perdue par effet Joule dans le câble.',
      'Calculer la puissance réactive que doit fournir le condensateur, puis sa capacité.',
      'Calculer le nouveau courant et les nouvelles pertes dans le câble.',
      'Le compresseur fonctionne 2 500 h par an. Calculer l\'énergie économisée dans le câble et commenter.'
    ],
    solutions: [
      'Courant :$$I = \\dfrac{2400}{230 \\times 0{,}70} = 14{,}9\\ \\text{A}$$Pour $\\cos\\varphi = 0{,}70$, on a $\\tan\\varphi = 1{,}020$ :$$Q = 2400 \\times 1{,}020 = 2448\\ \\text{var}$$',
      'Pertes dans le câble :$$P_{\\text{J}} = R \\times I^2 = 0{,}50 \\times 14{,}9^2 = 111\\ \\text{W}$$',
      'Pour $\\cos\\varphi\' = 0{,}95$, on a $\\tan\\varphi\' = 0{,}329$ :$$\\begin{aligned} Q_c &= 2400 \\times (1{,}020 - 0{,}329) \\\\[4pt] Q_c &= 1658\\ \\text{var} \\end{aligned}$$Capacité :$$\\begin{aligned} C &= \\dfrac{1658}{2 \\pi \\times 50 \\times 230^2} \\\\[8pt] C &= 1{,}00 \\times 10^{-4}\\ \\text{F} = 100\\ \\mu\\text{F} \\end{aligned}$$',
      'Nouveau courant :$$I\' = \\dfrac{2400}{230 \\times 0{,}95} = 11{,}0\\ \\text{A}$$Nouvelles pertes :$$P\'_{\\text{J}} = 0{,}50 \\times 11{,}0^2 = 61\\ \\text{W}$$',
      'Puissance économisée : $111 - 61 = 50\\ \\text{W}$.$$E = 0{,}050 \\times 2500 = 125\\ \\text{kWh}$$L\'économie d\'énergie est modeste, car le compresseur consomme toujours 2 400 W. Le principal intérêt est la baisse du courant, de 14,9 A à 11,0 A : le câble chauffe moins et la tension au compresseur est meilleure.'
    ],
    finalAnswer: 'Un condensateur de 100 µF ramène le courant de 14,9 A à 11,0 A et réduit de moitié environ les pertes du câble. On n\'installe jamais ce type de condensateur à la sortie d\'un variateur de vitesse.'
  }
});
