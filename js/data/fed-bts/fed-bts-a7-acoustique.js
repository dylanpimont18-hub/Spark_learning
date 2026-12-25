/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-a7-acoustique.js
   Génie climatique : acoustique des installations
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-a7-acoustique',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Acoustique des installations',
  subtitle: 'Additionner des niveaux sonores, choisir un silencieux, calculer une émergence',
  keywords: ['Décibel', 'Niveau de pression acoustique', 'Pondération A', 'Bande d\'octave', 'Silencieux', 'Émergence'],

  cours: {
    intro: 'Un ventilateur, une pompe à chaleur ou un compresseur font du bruit. Ce bruit passe par les gaines, par la structure et par l\'air extérieur, jusqu\'aux occupants et aux voisins.<br/><br/>Avant d\'installer deux ventilateurs en toiture, le technicien doit prévoir le niveau sonore obtenu et choisir, si besoin, un silencieux.',
    principe: 'L\'oreille perçoit des sons dont les énergies vont de 1 à plus de 1 000 milliards. Pour garder des nombres simples, on utilise une échelle logarithmique : le <strong>décibel</strong> (dB).<br/><br/>Avec cette échelle, on n\'additionne pas les niveaux : on additionne les énergies, puis on revient en décibels. Deux sources identiques donnent 3 dB de plus qu\'une seule. Une énergie dix fois plus grande donne 10 dB de plus.<br/><br/>Quand un bruit dépasse l\'autre de 10 dB, le plus faible n\'ajoute presque rien. Il faut donc traiter en premier la source la plus bruyante.<br/><br/>Un bruit contient des sons graves et des sons aigus. On le découpe en <strong>bandes d\'octave</strong>, repérées par leur fréquence centrale : 125, 250, 500, 1 000 Hz… L\'oreille entend moins bien les graves : la <strong>pondération A</strong> corrige chaque bande pour en tenir compte. Le résultat s\'exprime en dB(A).',
    diagram: {
      title: 'Ce que la seconde source ajoute',
      svg: `
        <svg viewBox="0 0 360 246" role="img" aria-labelledby="ac-t ac-d">
          <title id="ac-t">Décibels à ajouter au niveau le plus élevé, selon l'écart entre deux sources</title>
          <desc id="ac-d">Courbe décroissante. Pour un écart nul, on ajoute 3 décibels. Pour un écart de 5 décibels, on ajoute environ 1,2 décibel. Pour un écart de 10 décibels, on ajoute 0,4 décibel.</desc>
          <path class="axe" d="M46 26V200H346"/>
          <path class="axe" d="M41 146.700H46M41 93.300H46M41 40H46M142.700 200V205M239.300 200V205M336 200V205"/>
          <path class="trait" d="M46 39.500C58 52 72 74 84.700 86.700C98 100 128 128 142.700 136.300C162 147 178 155 200.700 165.900C214 171 226 175 239.300 177.800C262 183 300 190 336 192.800"/>
          <path class="pointille" d="M142.700 200V136.300H46M239.300 200V177.800"/>
          <circle class="point" cx="46" cy="39.500" r="4.500"/>
          <circle class="point" cx="142.700" cy="136.300" r="4.500"/>
          <circle class="point" cx="239.300" cy="177.800" r="4.500"/>
          <text class="texte" x="62" y="44" font-size="13">Sources égales : + 3 dB</text>
          <text class="texte" x="152" y="130" font-size="13">Écart 5 dB : + 1,2 dB</text>
          <text class="texte" x="204" y="162" font-size="13">Écart 10 dB : + 0,4 dB</text>
          <text class="texte-doux" x="36" y="205" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="36" y="151" font-size="13" text-anchor="end">1</text>
          <text class="texte-doux" x="36" y="98" font-size="13" text-anchor="end">2</text>
          <text class="texte-doux" x="36" y="45" font-size="13" text-anchor="end">3</text>
          <text class="texte-doux" x="46" y="219" font-size="13" text-anchor="middle">0</text>
          <text class="texte-doux" x="142.700" y="219" font-size="13" text-anchor="middle">5</text>
          <text class="texte-doux" x="239.300" y="219" font-size="13" text-anchor="middle">10</text>
          <text class="texte-doux" x="336" y="219" font-size="13" text-anchor="middle">15</text>
          <text class="texte-doux" x="10" y="17" font-size="13">À ajouter au plus fort niveau (dB)</text>
          <text class="texte-doux" x="350" y="238" font-size="13" text-anchor="end">Écart entre les deux niveaux (dB)</text>
        </svg>`,
      caption: 'Plus l\'écart entre deux sources est grand, moins la plus faible augmente le niveau total.'
    },
    definitions: [
      { term: 'Niveau de puissance $L_w$', def: 'Bruit émis par la machine elle-même. Il ne dépend pas de l\'endroit où l\'on se place. Il figure sur les fiches des fabricants.' },
      { term: 'Niveau de pression $L_p$', def: 'Bruit reçu à un endroit donné, celui que mesure le sonomètre. Il dépend de la distance et du local.' },
      { term: 'Bande d\'octave', def: 'Intervalle de fréquences dont la borne haute est le double de la borne basse. Un spectre de bruit donne un niveau par bande.' },
      { term: 'Pondération A', def: 'Correction ajoutée au niveau de chaque bande pour reproduire la sensibilité de l\'oreille. Elle est forte dans les graves : − 16,1 dB à 125 Hz, − 8,6 dB à 250 Hz, − 3,2 dB à 500 Hz et 0 dB à 1 000 Hz.' },
      { term: 'Silencieux', def: 'Tronçon de gaine garni de matériau absorbant. Son atténuation est donnée par bande d\'octave. Elle est faible dans les graves et plus forte dans les fréquences moyennes.' },
      { term: 'Bruit résiduel et bruit ambiant', def: 'Le bruit résiduel est mesuré quand l\'installation est arrêtée. Le bruit ambiant est le bruit total, installation en marche.' },
      { term: 'Émergence $E$', def: 'Différence entre le bruit ambiant et le bruit résiduel, en dB(A). Elle mesure la gêne apportée par l\'installation.' }
    ],
    formulas: [
      { tex: 'L = 10\\log\\left(10^{\\frac{L_1}{10}} + 10^{\\frac{L_2}{10}}\\right)', legende: '$L$ : niveau total (dB)<br/>$L_1$, $L_2$ : niveaux de chaque source, ou de chaque bande (dB)<br/>On ajoute un terme par source.' },
      { tex: 'L = L_1 + 10\\log(n)', legende: '$n$ : nombre de sources identiques<br/>$L_1$ : niveau d\'une seule source (dB)' },
      { tex: 'L_2 = L_1 - 20\\log\\left(\\dfrac{d_2}{d_1}\\right)', legende: '$L_1$, $L_2$ : niveaux de pression aux distances $d_1$ et $d_2$ (m)<br/>Formule valable dehors, loin de tout mur, pour une petite source. Le niveau baisse de 6 dB quand la distance double.' },
      { tex: 'E = L_{\\text{ambiant}} - L_{\\text{résiduel}}', legende: '$E$ : émergence, en dB(A)' }
    ],
    method: {
      title: 'Vérifier le bruit d\'une installation',
      steps: [
        'Relever le niveau de la source dans chaque bande d\'octave.',
        'Retrancher l\'atténuation du silencieux, bande par bande.',
        'Ajouter la pondération A à chaque bande, si elle n\'est pas déjà comprise.',
        'Additionner les bandes avec la formule logarithmique pour obtenir le niveau global en dB(A).',
        'Ajouter le bruit résiduel, calculer l\'émergence et la comparer à la limite imposée.'
      ]
    },
    example: {
      statement: 'Dans un local technique, un ventilateur produit 71 dB à 250 Hz, 70 dB à 500 Hz et 66 dB à 1 000 Hz. Les autres bandes sont négligeables.<br/><br/>Calculer le niveau global en dB(A).',
      steps: [
        'Niveaux pondérés A, bande par bande :$$\\begin{aligned} 71 - 8{,}6 &= 62{,}4\\ \\text{dB(A)} \\\\[4pt] 70 - 3{,}2 &= 66{,}8\\ \\text{dB(A)} \\\\[4pt] 66 + 0 &= 66\\ \\text{dB(A)} \\end{aligned}$$',
        'Somme des énergies :$$10^{6{,}24} + 10^{6{,}68} + 10^{6{,}6} \\approx 1{,}05 \\times 10^{7}$$',
        'Retour en décibels :$$\\begin{aligned} L &= 10\\log(1{,}05 \\times 10^{7}) \\\\[4pt] L &= 70{,}2\\ \\text{dB(A)} \\end{aligned}$$'
      ],
      answer: 'Le niveau global est de 70,2 dB(A). Il dépasse la bande la plus forte de 3,4 dB seulement.'
    },
    piege: '<strong>Additionner directement les décibels.</strong> Deux ventilateurs de 70 dB ne font pas 140 dB : ils font 73 dB. Un niveau de 140 dB serait douloureux pour l\'oreille.<br/><br/>Une différence de niveaux, elle, se calcule directement : c\'est le cas de l\'atténuation d\'un silencieux dans une bande, ou d\'une émergence.',
    recap: [
      'On additionne des énergies, jamais des décibels.',
      'Deux sources identiques donnent 3 dB de plus ; une énergie dix fois plus grande donne 10 dB de plus.',
      'La source la plus bruyante impose le niveau : c\'est elle qu\'il faut traiter en premier.',
      'L\'atténuation d\'un silencieux se retranche bande par bande, avant de recalculer le niveau global.',
      'L\'émergence est l\'écart entre le bruit avec l\'installation en marche et le bruit avec l\'installation arrêtée.'
    ]
  },

  quiz: [
    {
      q: 'Deux ventilateurs identiques produisent chacun 65 dB au même endroit. Quel niveau mesure-t-on quand ils tournent ensemble ?',
      options: ['65 dB', '130 dB', '68 dB', '75 dB'],
      answer: 2,
      correction: 'L\'énergie double, ce qui ajoute 3 dB : 65 + 3 = 68 dB. La valeur 130 dB vient de l\'addition directe des décibels.'
    },
    {
      q: 'Un compresseur produit 80 dB et une pompe 60 dB, au même endroit. Quel est le niveau total, à peu près ?',
      options: ['80 dB', '83 dB', '140 dB', '70 dB'],
      answer: 0,
      correction: 'L\'écart est de 20 dB : la pompe apporte cent fois moins d\'énergie que le compresseur, et n\'ajoute que 0,04 dB. La règle des 3 dB ne vaut que pour deux niveaux égaux.'
    },
    {
      q: 'Que signifie un niveau plus élevé de 10 dB ?',
      options: [
        'Une énergie sonore dix fois plus grande',
        'Une énergie sonore deux fois plus grande',
        'Une fréquence du son dix fois plus haute',
        'Une énergie sonore augmentée de 10 %'
      ],
      answer: 0,
      correction: 'Avec le logarithme décimal, multiplier l\'énergie par 10 ajoute 10 dB. Doubler l\'énergie n\'ajoute que 3 dB.'
    },
    {
      q: 'Un bruit très grave et un bruit moyen ont le même niveau en dB. Que donne leur mesure en dB(A) ?',
      options: [
        'Le bruit grave a un niveau en dB(A) plus élevé',
        'Les deux bruits gardent le même niveau en dB(A)',
        'Le bruit moyen a un niveau en dB(A) plus faible',
        'Le bruit grave a un niveau en dB(A) plus faible'
      ],
      answer: 3,
      correction: 'La pondération A retranche beaucoup dans les graves, car l\'oreille les entend moins bien. À 1 000 Hz, elle ne change rien.'
    },
    {
      q: 'Un ventilateur produit 68 dB à 500 Hz. Un silencieux atténue cette bande de 17 dB. Quel est le niveau de la bande après le silencieux ?',
      options: ['68 dB', '51 dB', '85 dB', '4 dB'],
      answer: 1,
      correction: 'Une atténuation se retranche directement, dans la même bande : 68 − 17 = 51 dB. Diviser les deux valeurs n\'a pas de sens sur une échelle logarithmique.'
    },
    {
      q: 'Un voisin se plaint d\'un ronflement grave venant d\'une gaine. Pourquoi un silencieux court à baffles risque-t-il de ne pas suffire ?',
      options: [
        'Il augmente la vitesse de rotation du ventilateur',
        'Il transforme les sons graves en sons aigus',
        'Il atténue peu les sons de basse fréquence',
        'Il fonctionne seulement quand l\'air est chaud'
      ],
      answer: 2,
      correction: 'Les matériaux absorbants sont peu efficaces dans les graves. Il faut lire l\'atténuation dans la bande gênante, et non l\'atténuation la plus forte du catalogue. Traiter les vibrations de la machine aide aussi.'
    },
    {
      q: 'Le bruit résiduel est de 40 dB(A). Avec la climatisation en marche, on mesure 44 dB(A). Quelle est l\'émergence ?',
      options: ['84 dB(A)', '44 dB(A)', '45,5 dB(A)', '4 dB(A)'],
      answer: 3,
      correction: 'L\'émergence est la différence entre le bruit ambiant et le bruit résiduel : 44 − 40 = 4 dB(A). Le bruit ambiant contient déjà le bruit résiduel : il ne faut pas les additionner.'
    },
    {
      q: 'Dehors, sans mur autour, on mesure 54 dB(A) à 2 m d\'un petit groupe extérieur. Quel niveau attend-on à 4 m ?',
      options: ['27 dB(A)', '48 dB(A)', '51 dB(A)', '54 dB(A)'],
      answer: 1,
      correction: 'Quand la distance double, le niveau baisse de 6 dB : 54 − 6 = 48 dB(A). La valeur 51 dB(A) correspond à une énergie divisée par 2, alors qu\'elle est divisée par 4.'
    },
    {
      q: 'Dans un local, une machine produit 85 dB(A) et une autre 72 dB(A). Que faut-il traiter en premier pour réduire le bruit du local ?',
      options: [
        'Les deux en même temps, avec le même capot',
        'La machine de 72 dB(A), plus simple à isoler',
        'La machine de 85 dB(A), qui impose le niveau',
        'Les parois du local, sans toucher aux machines'
      ],
      answer: 2,
      correction: 'La machine la plus bruyante apporte vingt fois plus d\'énergie. Supprimer l\'autre ferait gagner environ 0,2 dB(A) seulement. On réduit le bruit à la source avant de protéger le local, puis les personnes.'
    }
  ],

  exercices: [
    {
      titre: 'Plusieurs machines identiques',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'ventilateurs d\'extraction identiques sur le toit d\'un restaurant', l: [52, 66], n: [3, 5] },
          { t: 'groupes extérieurs identiques derrière un supermarché', l: [48, 60], n: [3, 8] },
          { t: 'pompes identiques dans la chaufferie d\'un hôpital', l: [58, 70], n: [3, 6] }
        ]);
        const l = rand(...lieu.l), n = rand(...lieu.n);
        const r = parseFloat((l + 10 * Math.log10(n)).toFixed(1));
        return {
          statement: `Une entreprise installe ${n} ${lieu.t}. Une seule machine en marche produit ${l} dB(A) au point de mesure. Toutes les machines sont à peu près à la même distance de ce point.<br/><br/>Le chef de chantier veut prévoir le niveau sonore quand toutes les machines tournent ensemble.<br/><br/><strong>Quel est ce niveau, en dB(A), arrondi au dixième ?</strong>`,
          answer: r, tolerance: 0.15, unit: 'dB(A)',
          pieges: [n * l, l + 3 * (n - 1), l + n],
          hint: `L'énergie sonore est multipliée par ${n}, pas le niveau en décibels. Utilise la formule des sources identiques.`,
          solution: [
            `Les sources sont identiques :$$L = L_1 + 10\\log(n)$$`,
            `Application numérique :$$\\begin{aligned} L &= ${l} + 10\\log(${n}) \\\\[4pt] L &= ${l} + ${fr(10 * Math.log10(n), 1)} \\\\[4pt] L &= ${fr(r, 1)}\\ \\text{dB(A)} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Deux sources différentes',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'Dans la chaufferie d\'un collège, le brûleur produit', u: 'et la pompe de circulation', l: [66, 76] },
          { t: 'Dans le local technique d\'une piscine, la centrale d\'air produit', u: 'et la pompe de filtration', l: [68, 78] },
          { t: 'Sur la terrasse d\'un immeuble, la pompe à chaleur produit', u: 'et la tourelle d\'extraction', l: [55, 64] }
        ]);
        const a = rand(...lieu.l), b = a - rand(1, 8);
        const s = Math.pow(10, a / 10) + Math.pow(10, b / 10);
        const r = parseFloat((10 * Math.log10(s)).toFixed(1));
        const e = Math.floor(Math.log10(s)), m = s / Math.pow(10, e);
        return {
          statement: `${lieu.t} ${a} dB(A) ${lieu.u} ${b} dB(A). Ces deux niveaux ont été mesurés au même endroit, une machine à la fois.<br/><br/>Le technicien doit noter le niveau obtenu quand les deux machines fonctionnent ensemble, pour décider si un traitement est nécessaire.<br/><br/><strong>Quel est ce niveau, en dB(A), arrondi au dixième ?</strong>`,
          answer: r, tolerance: 0.15, unit: 'dB(A)',
          pieges: [a + b, a + 3, (a + b) / 2],
          hint: 'Transforme chaque niveau en énergie avec une puissance de 10, additionne, puis reviens en décibels avec le logarithme.',
          solution: [
            `On additionne les énergies :$$L = 10\\log\\left(10^{\\frac{L_1}{10}} + 10^{\\frac{L_2}{10}}\\right)$$`,
            `Somme des énergies :$$10^{${fr(a / 10, 1)}} + 10^{${fr(b / 10, 1)}} = ${fr(m, 3)} \\times 10^{${e}}$$`,
            `Retour en décibels :$$\\begin{aligned} L &= 10\\log(${fr(m, 3)} \\times 10^{${e}}) \\\\[4pt] L &= ${fr(r, 1)}\\ \\text{dB(A)} \\end{aligned}$$`,
            `Vérification : le résultat dépasse le niveau le plus fort, ${a} dB(A), de moins de 3 dB.`
          ]
        };
      }
    },
    {
      titre: 'Bruit d\'une machine chez le voisin',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'de la pompe à chaleur d\'un pavillon', l: [50, 60], d: [5, 14], v: 'la limite du jardin voisin' },
          { t: 'du groupe de climatisation d\'une boulangerie', l: [54, 64], d: [6, 18], v: 'la fenêtre du logement voisin' },
          { t: 'du groupe froid d\'un supermarché', l: [64, 74], d: [15, 40], v: 'la façade de l\'immeuble voisin' }
        ]);
        const l = rand(...lieu.l), d = rand(...lieu.d), d1 = pick([1, 2]);
        const r = parseFloat((l - 20 * Math.log10(d / d1)).toFixed(1));
        return {
          statement: `Dehors, un acousticien mesure ${l} dB(A) à ${d1} m ${lieu.t}. La machine est petite et aucun mur ne réfléchit le bruit. Elle se trouve à ${d} m de ${lieu.v}.<br/><br/>Avant toute mesure chez le voisin, il veut estimer le niveau sonore dû à la machine seule.<br/><br/><strong>Quel niveau prévoit-il à cette distance, en dB(A), arrondi au dixième ?</strong>`,
          answer: r, tolerance: 0.15, unit: 'dB(A)',
          pieges: [l - 10 * Math.log10(d / d1), l * d1 / d, l + 20 * Math.log10(d / d1)],
          hint: 'Le niveau baisse de 6 dB à chaque doublement de la distance. Utilise la formule avec le logarithme du rapport des distances.',
          solution: [
            `Pour une petite source, dehors et sans mur proche :$$L_2 = L_1 - 20\\log\\left(\\dfrac{d_2}{d_1}\\right)$$`,
            `Application numérique :$$\\begin{aligned} L_2 &= ${l} - 20\\log\\left(\\dfrac{${d}}{${d1}}\\right) \\\\[8pt] L_2 &= ${l} - ${fr(20 * Math.log10(d / d1), 1)} \\\\[4pt] L_2 &= ${fr(r, 1)}\\ \\text{dB(A)} \\end{aligned}$$`,
            'Près d\'une façade, le bruit réfléchi peut augmenter ce niveau. Une mesure sur place reste nécessaire.'
          ]
        };
      }
    },
    {
      titre: 'Le silencieux d\'une piscine',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2018',
      enonce: 'Le bruit de la CTA d\'une piscine arrive dans le hall par la gaine de soufflage. Le bureau d\'études propose un silencieux. Les niveaux sont déjà pondérés A.<br/><br/><table><tr><th>Bande (Hz)</th><th>Niveau (dB(A))</th><th>Atténuation (dB)</th></tr><tr><td>63</td><td>42</td><td>3</td></tr><tr><td>125</td><td>49</td><td>8</td></tr><tr><td>250</td><td>50</td><td>17</td></tr><tr><td>500</td><td>51</td><td>35</td></tr><tr><td>1 000</td><td>50</td><td>41</td></tr><tr><td>2 000</td><td>44</td><td>31</td></tr><tr><td>4 000</td><td>35</td><td>18</td></tr><tr><td>8 000</td><td>32</td><td>11</td></tr></table><br/>Sans silencieux, le niveau global est de 56,5 dB(A).<br/><br/><strong>1. Calcule le niveau de chaque bande après le silencieux.<br/>2. Calcule le niveau global après le silencieux, puis l\'atténuation globale.<br/>3. Le catalogue met en avant « 41 dB d\'atténuation ». Pourquoi le gain réel est-il bien plus faible ?</strong>',
      correction: [
        '<strong>1.</strong> On retranche l\'atténuation, bande par bande. De 63 à 8 000 Hz, on obtient : 39, 41, 33, 16, 9, 13, 17 et 21 dB(A).',
        '<strong>2.</strong> Les bandes de 63, 125 et 250 Hz dominent. La somme de toutes les énergies donne :$$\\begin{aligned} L &= 10\\log\\left(10^{3{,}9} + 10^{4{,}1} + 10^{3{,}3} + \\ldots\\right) \\\\[4pt] L &= 43{,}6\\ \\text{dB(A)} \\end{aligned}$$Atténuation globale :$$56{,}5 - 43{,}6 = 12{,}9\\ \\text{dB}$$',
        '<strong>3.</strong> L\'atténuation de 41 dB ne concerne que la bande de 1 000 Hz. Le silencieux agit peu sur les graves : 3 dB à 63 Hz et 8 dB à 125 Hz.<br/><br/>Ces bandes deviennent les plus fortes après le silencieux, et ce sont elles qui fixent le niveau global.'
      ]
    },
    {
      titre: 'Émergence des ventilateurs d\'un immeuble de bureaux',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2026',
      enonce: 'Quatre ventilateurs identiques sont installés sur le toit d\'un immeuble de bureaux. Chez le voisin, un seul ventilateur produit 51,1 dB(A). Installation arrêtée, on mesure chez lui 58 dB(A) le jour et 55 dB(A) la nuit.<br/><br/>Le cahier des charges limite l\'émergence à 5 dB(A) le jour et à 3 dB(A) la nuit. L\'exploitant voudrait faire tourner les quatre ventilateurs en permanence.<br/><br/><strong>1. Calcule le niveau produit par les quatre ventilateurs chez le voisin.<br/>2. Calcule le bruit ambiant et l\'émergence, le jour puis la nuit.<br/>3. Que conseilles-tu à l\'exploitant ?</strong>',
      correction: [
        '<strong>1.</strong> Quatre sources identiques :$$\\begin{aligned} L &= 51{,}1 + 10\\log(4) \\\\[4pt] L &= 57{,}1\\ \\text{dB(A)} \\end{aligned}$$',
        '<strong>2.</strong> Le jour :$$\\begin{aligned} L_{\\text{ambiant}} &= 10\\log\\left(10^{5{,}71} + 10^{5{,}8}\\right) \\\\[4pt] L_{\\text{ambiant}} &= 60{,}6\\ \\text{dB(A)} \\\\[4pt] E &= 60{,}6 - 58 = 2{,}6\\ \\text{dB(A)} \\end{aligned}$$La nuit :$$\\begin{aligned} L_{\\text{ambiant}} &= 10\\log\\left(10^{5{,}71} + 10^{5{,}5}\\right) \\\\[4pt] L_{\\text{ambiant}} &= 59{,}2\\ \\text{dB(A)} \\\\[4pt] E &= 59{,}2 - 55 = 4{,}2\\ \\text{dB(A)} \\end{aligned}$$',
        '<strong>3.</strong> Le jour, 2,6 dB(A) respectent la limite de 5 dB(A). La nuit, 4,2 dB(A) dépassent la limite de 3 dB(A).<br/><br/>La nuit, les bureaux sont vides : on peut arrêter une partie des ventilateurs ou réduire leur vitesse. Si le débit doit rester le même, il faut un silencieux ou un écran.'
      ]
    }
  ],

  probleme: {
    context: 'Un restaurant installe deux ventilateurs d\'extraction identiques. À la fenêtre du voisin, un seul ventilateur produit 52 dB à 250 Hz, 50 dB à 500 Hz et 46 dB à 1 000 Hz. Les autres bandes sont négligeables.<br/><br/>La pondération A est de − 8,6 dB à 250 Hz, − 3,2 dB à 500 Hz et 0 dB à 1 000 Hz. La nuit, le bruit résiduel est de 42 dB(A) et le contrat limite l\'émergence à 3 dB(A).<br/><br/>L\'installateur dispose d\'un silencieux par ventilateur. Il atténue de 8 dB à 250 Hz, de 17 dB à 500 Hz et de 20 dB à 1 000 Hz.',
    tasks: [
      'Calculer le niveau global d\'un seul ventilateur, en dB(A), sans silencieux.',
      'Calculer le niveau des deux ventilateurs, puis l\'émergence la nuit, sans silencieux.',
      'Calculer le niveau global d\'un seul ventilateur avec son silencieux.',
      'Calculer la nouvelle émergence avec les deux ventilateurs, et conclure.'
    ],
    solutions: [
      'Niveaux pondérés A : 43,4 dB(A) à 250 Hz, 46,8 dB(A) à 500 Hz et 46 dB(A) à 1 000 Hz.$$\\begin{aligned} L &= 10\\log\\left(10^{4{,}34} + 10^{4{,}68} + 10^{4{,}6}\\right) \\\\[4pt] L &= 50{,}4\\ \\text{dB(A)} \\end{aligned}$$',
      'Deux sources identiques :$$50{,}4 + 10\\log(2) = 53{,}4\\ \\text{dB(A)}$$Bruit ambiant et émergence :$$\\begin{aligned} L_{\\text{ambiant}} &= 10\\log\\left(10^{5{,}34} + 10^{4{,}2}\\right) \\\\[4pt] L_{\\text{ambiant}} &= 53{,}7\\ \\text{dB(A)} \\\\[4pt] E &= 53{,}7 - 42 = 11{,}7\\ \\text{dB(A)} \\end{aligned}$$La limite de 3 dB(A) est largement dépassée.',
      'On retranche l\'atténuation dans chaque bande : 35,4 dB(A) à 250 Hz, 29,8 dB(A) à 500 Hz et 26 dB(A) à 1 000 Hz.$$\\begin{aligned} L &= 10\\log\\left(10^{3{,}54} + 10^{2{,}98} + 10^{2{,}6}\\right) \\\\[4pt] L &= 36{,}8\\ \\text{dB(A)} \\end{aligned}$$',
      'Les deux ventilateurs produisent :$$36{,}8 + 10\\log(2) = 39{,}8\\ \\text{dB(A)}$$Bruit ambiant et émergence :$$\\begin{aligned} L_{\\text{ambiant}} &= 10\\log\\left(10^{3{,}98} + 10^{4{,}2}\\right) \\\\[4pt] L_{\\text{ambiant}} &= 44{,}0\\ \\text{dB(A)} \\\\[4pt] E &= 44{,}0 - 42 = 2{,}0\\ \\text{dB(A)} \\end{aligned}$$L\'émergence passe sous la limite de 3 dB(A).'
    ],
    finalAnswer: 'Sans silencieux, l\'émergence est de 11,7 dB(A) la nuit : l\'installation n\'est pas acceptable. Avec un silencieux sur chaque ventilateur, elle descend à 2,0 dB(A) et respecte le contrat. Une mesure sur place devra le confirmer.'
  }
});
