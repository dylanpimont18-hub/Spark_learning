/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-ondes-acoustique.js
   Physique-chimie : ondes et acoustique
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-ondes-acoustique',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Ondes et acoustique',
  subtitle: 'Longueur d\'onde, célérité, niveau sonore, propagation et résonance',
  keywords: ['Onde mécanique', 'Célérité', 'Longueur d\'onde', 'Niveau sonore', 'Décibel', 'Pondération A', 'Résonance'],

  cours: {
    intro: 'Le ventilateur d\'une pompe à chaleur met l\'air en vibration. Le son atteint la terrasse du voisin, et une partie des vibrations passe dans le mur par les fixations.<br/><br/>Pour réduire la gêne, il faut savoir comment une onde se propage, comment on mesure son niveau et pourquoi certaines fréquences font vibrer une structure plus que d\'autres.',
    principe: 'Une <strong>onde mécanique</strong> est une perturbation qui se propage de proche en proche dans un milieu matériel. Elle transporte de l\'énergie, sans transporter de matière. Sans matière, il n\'y a pas de son.<br/><br/>Dans l\'air, le son est une onde <strong>longitudinale</strong> : les tranches d\'air vibrent dans la direction de propagation. Elles créent des zones un peu comprimées et des zones un peu détendues, qui avancent à la célérité du son.<br/><br/>Quand une onde rencontre une paroi, une partie est <strong>réfléchie</strong>, une partie est <strong>absorbée</strong>, et une partie est <strong>transmise</strong>. Un matériau poreux absorbe surtout l\'écho dans le local. Une paroi lourde limite surtout la transmission vers le local voisin.<br/><br/>L\'oreille perçoit des intensités très différentes, dans un rapport de 1 à plus de mille milliards. On utilise donc une échelle logarithmique, le <strong>décibel</strong> : multiplier l\'intensité par 10 ajoute 10 dB, la doubler ajoute 3 dB.',
    diagram: {
      title: 'Une onde sonore dans l\'air',
      svg: `
        <svg viewBox="0 0 360 246" role="img" aria-labelledby="oa-t oa-d">
          <title id="oa-t">Zones comprimées, zones détendues et longueur d'onde</title>
          <desc id="oa-d">En haut, des tranches d'air plus ou moins serrées. En bas, la courbe de la surpression selon la distance. Les maximums de la courbe sont alignés avec les zones comprimées. La distance entre deux maximums est la longueur d'onde.</desc>
          <path class="trait-doux" d="M36.2 42V92M48.7 42V92M59.7 42V92M68.9 42V92M76.3 42V92M82.1 42V92M86.8 42V92M90.9 42V92M95.2 42V92M100.3 42V92M106.8 42V92M115 42V92M125 42V92M136.7 42V92M149.7 42V92M163.5 42V92M177.3 42V92M190.5 42V92M202.5 42V92M212.9 42V92M221.5 42V92M228.4 42V92M233.7 42V92M238.2 42V92M242.3 42V92M246.8 42V92M252.3 42V92M259.3 42V92M268.1 42V92M278.7 42V92M290.9 42V92M304.2 42V92M318.1 42V92M331.8 42V92"/>
          <path class="axe" d="M30 118V208M30 168H350M342 164L351 168L342 172"/>
          <path class="trait" d="M30 193.9L36 188.4L42 181.6L48 174L54 166L60 158.1L66 150.9L72 144.7L78 140L84 137L90 136L96 137L102 140L108 144.7L114 150.9L120 158.1L126 166L132 174L138 181.6L144 188.4L150 193.9L156 197.8L162 199.7L168 199.7L174 197.8L180 193.9L186 188.4L192 181.6L198 174L204 166L210 158.1L216 150.9L222 144.7L228 140L234 137L240 136L246 137L252 140L258 144.7L264 150.9L270 158.1L276 166L282 174L288 181.6L294 188.4L300 193.9L306 197.8L312 199.7L318 199.7L324 197.8L330 193.9L336 188.4"/>
          <path class="pointille" d="M90 96V136M240 96V136"/>
          <path class="chaud" d="M92 122H238M99 118L91 122L99 126M231 118L239 122L231 126"/>
          <text class="texte" x="90" y="32" font-size="13" text-anchor="middle">comprimé</text>
          <text class="texte" x="165" y="32" font-size="13" text-anchor="middle">détendu</text>
          <text class="texte" x="240" y="32" font-size="13" text-anchor="middle">comprimé</text>
          <text class="accent" x="165" y="114" font-size="14" text-anchor="middle">λ</text>
          <text class="texte-doux" x="30" y="226" font-size="13">Surpression</text>
          <text class="texte-doux" x="350" y="226" font-size="13" text-anchor="end">Distance à la source</text>
        </svg>`,
      caption: 'Tranches d\'air et surpression à un instant donné : la longueur d\'onde λ sépare deux zones comprimées voisines.'
    },
    definitions: [
      { term: 'Célérité $c$', def: 'Vitesse de propagation de l\'onde, en m/s. Pour le son : environ 340 m/s dans l\'air, 1 500 m/s dans l\'eau et 5 000 m/s dans l\'acier.' },
      { term: 'Fréquence $f$', def: 'Nombre de vibrations par seconde, en hertz (Hz). L\'oreille humaine perçoit environ de 20 Hz (grave) à 20 000 Hz (aigu).' },
      { term: 'Longueur d\'onde $\\lambda$', def: 'Distance parcourue par l\'onde pendant une période, en m. C\'est aussi la distance entre deux zones comprimées voisines.' },
      { term: 'Niveau d\'intensité sonore $L$', def: 'Comparaison, sur une échelle logarithmique, de l\'intensité d\'un son avec celle du plus faible son audible. Il se mesure en décibels (dB) avec un sonomètre.' },
      { term: 'Pondération A', def: 'Correction appliquée à chaque fréquence pour tenir compte de la sensibilité de l\'oreille, plus faible dans les graves. Le résultat s\'exprime en dB(A).' },
      { term: 'Onde transversale', def: 'Onde dont la vibration est perpendiculaire à la direction de propagation, comme sur une corde. Une onde longitudinale vibre dans la direction de propagation.' },
      { term: 'Résonance', def: 'Forte augmentation de l\'amplitude d\'un système quand on l\'excite à une fréquence proche de sa fréquence propre.' }
    ],
    formulas: [
      { tex: '\\lambda = c \\times T = \\dfrac{c}{f}', legende: '$\\lambda$ : longueur d\'onde (m)<br/>$c$ : célérité (m/s)<br/>$T$ : période (s)<br/>$f$ : fréquence (Hz)' },
      { tex: 'L = 10 \\times \\log\\left(\\dfrac{I}{I_0}\\right)', legende: '$L$ : niveau d\'intensité sonore (dB)<br/>$I$ : intensité sonore (W/m²)<br/>$I_0 = 10^{-12}\\ \\text{W/m}^2$ : intensité de référence' },
      { tex: 'L_{\\text{tot}} = 10 \\times \\log\\left(10^{\\frac{L_1}{10}} + 10^{\\frac{L_2}{10}} + \\dots\\right)', legende: '$L_{\\text{tot}}$ : niveau de plusieurs sons réunis (dB)<br/>$L_1$, $L_2$… : niveau de chaque source, ou de chaque bande de fréquences (dB)' },
      { tex: 'L_2 = L_1 - 20 \\times \\log\\left(\\dfrac{d_2}{d_1}\\right)', legende: 'Source de petite taille, en plein air, sans obstacle<br/>$L_1$, $L_2$ : niveaux aux distances $d_1$ et $d_2$ de la source (dB)<br/>Le niveau baisse de 6 dB chaque fois que la distance double.' },
      { tex: 'f_0 = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{k}{m}}', legende: 'Fréquence propre d\'une masse posée sur un ressort<br/>$f_0$ : fréquence propre (Hz)<br/>$k$ : raideur du ressort ou des plots (N/m)<br/>$m$ : masse (kg)' }
    ],
    method: {
      title: 'Estimer le bruit d\'un équipement chez un voisin',
      steps: [
        'Relever le niveau de l\'équipement et la distance à laquelle il a été mesuré.',
        'Si le niveau est donné par bande de fréquences, corriger chaque bande avec la pondération A.',
        'Réunir les bandes et les sources avec la formule logarithmique, sans additionner les décibels.',
        'Calculer le niveau à la distance du voisin.',
        'Réunir ce niveau et le bruit de fond, puis comparer au bruit de fond seul : la différence est l\'émergence.'
      ]
    },
    example: {
      statement: 'Le ventilateur d\'un groupe extérieur a 4 pales et tourne à 900 tr/min. Son niveau est de 62 dB(A) à 1 m. Une terrasse se trouve à 8 m, en plein air et sans obstacle. La célérité du son est de 340 m/s.<br/><br/>Calculer la fréquence du bruit créé par le passage des pales, sa longueur d\'onde, puis le niveau sur la terrasse.',
      steps: [
        'Le ventilateur fait 15 tours par seconde, et 4 pales passent à chaque tour :$$f = 4 \\times \\dfrac{900}{60} = 60\\ \\text{Hz}$$',
        'Longueur d\'onde :$$\\lambda = \\dfrac{c}{f} = \\dfrac{340}{60} = 5{,}7\\ \\text{m}$$',
        'Niveau à 8 m :$$\\begin{aligned} L_2 &= L_1 - 20 \\times \\log\\left(\\dfrac{d_2}{d_1}\\right) \\\\[8pt] L_2 &= 62 - 20 \\times \\log\\left(\\dfrac{8}{1}\\right) \\\\[8pt] L_2 &= 62 - 18 = 44\\ \\text{dB(A)} \\end{aligned}$$'
      ],
      answer: 'Le bruit des pales est très grave, 60 Hz, avec une longueur d\'onde de 5,7 m. Le niveau sur la terrasse est d\'environ 44 dB(A).'
    },
    piege: '<strong>Croire que doubler la distance divise le niveau par deux.</strong> Un bruit de 62 dB(A) à 1 m ne donne pas 31 dB(A) à 2 m, mais 56 dB(A).<br/><br/>C\'est l\'intensité qui diminue, d\'un facteur 4 quand la distance double. Sur l\'échelle des décibels, cela retire 6 dB, quel que soit le niveau de départ.',
    recap: [
      'Une onde transporte de l\'énergie sans transporter de matière. Le son a besoin d\'un milieu matériel.',
      'La longueur d\'onde est le quotient de la célérité par la fréquence : un son grave a une grande longueur d\'onde.',
      'Doubler l\'intensité ajoute 3 dB ; la multiplier par 10 ajoute 10 dB.',
      'En plein air, le niveau d\'une petite source baisse de 6 dB quand la distance double.',
      'Une machine ne doit pas tourner à une vitesse qui excite la fréquence propre de son support.'
    ]
  },

  quiz: [
    {
      q: 'Un son passe de l\'air à l\'eau d\'une piscine. Quelle grandeur garde la même valeur ?',
      options: ['La célérité', 'La longueur d\'onde', 'La fréquence', 'L\'intensité'],
      answer: 2,
      correction: 'La fréquence est imposée par la source. La célérité augmente dans l\'eau, donc la longueur d\'onde augmente aussi. L\'intensité change, car une grande partie du son est réfléchie à la surface.'
    },
    {
      q: 'Quelle est la longueur d\'onde dans l\'air d\'un son de 100 Hz, avec $c = 340\\ \\text{m/s}$ ?',
      options: ['3,4 m', '0,29 m', '34 m', '34 000 m'],
      answer: 0,
      correction: 'Longueur d\'onde :$$\\lambda = \\dfrac{340}{100} = 3{,}4\\ \\text{m}$$Diviser la fréquence par la célérité donne 0,29, qui n\'est pas une longueur.'
    },
    {
      q: 'L\'intensité d\'un son est multipliée par 10. Que devient son niveau en décibels ?',
      options: ['Il est multiplié par 10', 'Il augmente de 3 dB', 'Il double', 'Il augmente de 10 dB'],
      answer: 3,
      correction: 'L\'échelle est logarithmique : $10 \\times \\log(10) = 10$, donc le niveau gagne 10 dB. Une hausse de 3 dB correspond à une intensité doublée.'
    },
    {
      q: 'Pourquoi exprime-t-on le bruit d\'un équipement en dB(A) ?',
      options: [
        'Pour tenir compte de la distance entre la source et le sonomètre',
        'Pour tenir compte de la sensibilité de l\'oreille selon la fréquence',
        'Pour retirer le bruit de fond mesuré quand l\'appareil est arrêté',
        'Pour exprimer la puissance électrique transformée en bruit'
      ],
      answer: 1,
      correction: 'L\'oreille entend moins bien les graves. La pondération A réduit leur poids dans le total, pour se rapprocher de la perception. Le bruit de fond, lui, est pris en compte par le calcul de l\'émergence.'
    },
    {
      q: 'Une petite source donne 60 dB à 2 m, en plein air. Quel est le niveau à 4 m ?',
      options: ['30 dB', '57 dB', '54 dB', '58 dB'],
      answer: 2,
      correction: 'La distance double : le niveau baisse de $20 \\times \\log(2) = 6\\ \\text{dB}$, soit 54 dB. Retirer 3 dB revient à oublier que l\'intensité est divisée par 4, et non par 2.'
    },
    {
      q: 'Le son dans l\'air est une onde longitudinale. Que cela signifie-t-il ?',
      options: [
        'L\'air avance avec le son, de la source jusqu\'à l\'oreille',
        'L\'air vibre perpendiculairement au trajet du son',
        'Le son se propage seulement en ligne droite, sans contourner les murs',
        'L\'air vibre dans la direction où le son se propage'
      ],
      answer: 3,
      correction: 'Les tranches d\'air oscillent autour de leur position, dans le sens de la propagation, sans être transportées. Une vibration perpendiculaire serait celle d\'une onde transversale.'
    },
    {
      q: 'Un ventilateur de 5 pales tourne à 1 200 tr/min. Quelle est la fréquence de passage des pales ?',
      options: ['20 Hz', '100 Hz', '240 Hz', '6 000 Hz'],
      answer: 1,
      correction: 'Il fait 20 tours par seconde, et 5 pales passent à chaque tour :$$f = 5 \\times \\dfrac{1200}{60} = 100\\ \\text{Hz}$$20 Hz oublie le nombre de pales, 6 000 Hz oublie le passage des minutes aux secondes.'
    },
    {
      q: 'Une pompe vibre fortement à 1 450 tr/min, mais peu à 1 200 et à 1 700 tr/min. Quelle est la cause la plus probable ?',
      options: [
        'À cette vitesse, elle excite une fréquence propre de son support',
        'À cette vitesse, l\'eau devient plus lourde dans la tuyauterie',
        'À cette vitesse, le son atteint sa célérité maximale dans l\'eau',
        'À cette vitesse, le moteur consomme moins que sa puissance utile'
      ],
      answer: 0,
      correction: 'Une amplitude forte dans une plage étroite de vitesse est la signature d\'une résonance. On change la raideur ou la masse du support, ou l\'on évite cette vitesse avec le variateur.'
    },
    {
      q: 'Dans un local technique très bruyant, on pose des panneaux de laine minérale sur les murs. Quel est l\'effet principal ?',
      options: [
        'Le bruit émis par les machines devient plus grave',
        'Le bruit réfléchi par les murs diminue dans le local',
        'Les vibrations transmises par le sol sont supprimées',
        'Le bruit direct des machines ne parvient plus à l\'oreille'
      ],
      answer: 1,
      correction: 'Un matériau poreux absorbe une partie du son au lieu de le renvoyer. Le son direct reste le même. Pour les vibrations du sol, il faut des plots antivibratiles.'
    },
    {
      q: 'Une sonde à ultrasons reçoit l\'écho d\'une surface d\'eau 10 ms après l\'émission. Avec $c = 340\\ \\text{m/s}$, à quelle distance est l\'eau ?',
      options: ['0,17 m', '3,4 m', '1,7 m', '34 m'],
      answer: 2,
      correction: 'Le son fait l\'aller et le retour :$$d = \\dfrac{340 \\times 0{,}010}{2} = 1{,}7\\ \\text{m}$$3,4 m est la distance totale parcourue par le son.'
    }
  ],

  exercices: [
    {
      titre: 'Longueur d\'onde du bruit d\'un ventilateur',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le ventilateur d\'une unité extérieure de climatisation', p: [3, 5], n: [60, 95] },
          { t: 'un ventilateur hélicoïde d\'extraction, dans un parking', p: [6, 9], n: [70, 145] },
          { t: 'le ventilateur d\'un aérorefroidisseur en toiture', p: [4, 6], n: [45, 70] }
        ]);
        const p = rand(...cas.p), n = 10 * rand(...cas.n);
        const f = parseFloat((p * n / 60).toFixed(1));
        const l = parseFloat((340 / f).toFixed(2));
        return {
          statement: `Un acousticien étudie ${cas.t}. L'appareil a ${p} pales et tourne à ${nb(n)} tr/min. À chaque passage d'une pale, l'air reçoit une impulsion : le bruit dominant a donc la fréquence de passage des pales.<br/><br/>Un écran n'est efficace que si ses dimensions sont grandes devant la longueur d'onde. L'acousticien commence par calculer celle-ci. La célérité du son dans l'air est de 340 m/s.<br/><br/><strong>Quelle est la longueur d'onde du bruit dominant, en m, arrondie au centième ?</strong>`,
          answer: l, tolerance: Math.max(0.02, 0.008 * l), unit: 'm',
          pieges: [340 / (n / 60), 340 / (p * n), f / 340, 340 * f],
          hint: 'Calcule d\'abord le nombre de tours par seconde, puis multiplie par le nombre de pales pour obtenir la fréquence.',
          solution: [
            `Fréquence de passage des pales :$$f = ${p} \\times \\dfrac{${n}}{60} = ${fr(f, 1)}\\ \\text{Hz}$$`,
            `Longueur d'onde :$$\\lambda = \\dfrac{c}{f} = \\dfrac{340}{${fr(f, 1)}} = ${fr(l, 2)}\\ \\text{m}$$`,
            'Une telle longueur d\'onde est comparable à la taille d\'un mur : les sons graves contournent facilement un petit écran.'
          ]
        };
      }
    },
    {
      titre: 'Mesurer une hauteur avec des ultrasons',
      source: null,
      generate() {
        const cas = pick([
          { t: 'une cuve de récupération d\'eau de pluie', u: 'l\'eau', H: [200, 280], d: [40, 150] },
          { t: 'un silo de granulés de bois', u: 'les granulés', H: [260, 380], d: [60, 220] },
          { t: 'la bâche tampon d\'une station de relevage', u: 'l\'eau', H: [150, 220], d: [30, 100] }
        ]);
        const H = 10 * rand(cas.H[0] / 10, cas.H[1] / 10) / 100;
        const t = parseFloat((2 * rand(...cas.d) / 100 / 340 * 1000).toFixed(1));
        const d = parseFloat((340 * t / 2000).toFixed(2));
        const h = parseFloat((H - d).toFixed(2));
        return {
          statement: `Une sonde à ultrasons surveille ${cas.t}. Elle est fixée à ${nb(H, 2)} m au-dessus du fond et vise vers le bas. Elle émet une impulsion et reçoit l'écho renvoyé par ${cas.u} après ${nb(t, 1)} ms.<br/><br/>L'automate doit convertir cette durée en hauteur de remplissage. La célérité des ultrasons dans l'air est de 340 m/s.<br/><br/><strong>Quelle est la hauteur de remplissage, en m, arrondie au centième ?</strong>`,
          answer: h, tolerance: 0.015, unit: 'm',
          pieges: [H - 2 * d, d].filter(x => Math.abs(x - h) > 0.03),
          hint: 'L\'impulsion parcourt deux fois la distance entre la sonde et la surface. Cette distance est au-dessus du produit.',
          solution: [
            `Durée de l'aller et retour en secondes :$$${fr(t, 1)}\\ \\text{ms} = ${fr(t / 1000, 4)}\\ \\text{s}$$`,
            `Distance entre la sonde et la surface :$$\\begin{aligned} d &= \\dfrac{c \\times \\Delta t}{2} \\\\[8pt] d &= \\dfrac{340 \\times ${fr(t / 1000, 4)}}{2} = ${fr(d, 2)}\\ \\text{m} \\end{aligned}$$`,
            `Hauteur de remplissage :$$h = ${fr(H, 2)} - ${fr(d, 2)} = ${fr(h, 2)}\\ \\text{m}$$`
          ]
        };
      }
    },
    {
      titre: 'Niveau sonore à la limite d\'un terrain',
      source: null,
      generate() {
        const cas = pick([
          { t: 'une pompe à chaleur air-eau dans un lotissement', L: [48, 60], d1: [1, 2], d2: [5, 12] },
          { t: 'un aérorefroidisseur derrière un supermarché', L: [55, 66], d1: [5, 10], d2: [25, 60] },
          { t: 'un groupe électrogène de secours près d\'une clinique', L: [70, 82], d1: [3, 7], d2: [20, 50] }
        ]);
        const L1 = rand(...cas.L), d1 = pick(cas.d1), d2 = rand(...cas.d2);
        const a = parseFloat((20 * Math.log10(d2 / d1)).toFixed(1));
        const L2 = parseFloat((L1 - a).toFixed(1));
        return {
          statement: `Un installateur prépare l'implantation d'${cas.t}. La notice annonce ${L1} dB(A) à ${d1} m de l'appareil. La limite du terrain voisin se trouve à ${d2} m, sans obstacle ni mur réfléchissant.<br/><br/>À ces distances, l'appareil se comporte comme une petite source en plein air. L'installateur veut prévoir le niveau en limite de terrain avant de poser la dalle.<br/><br/><strong>Quel est ce niveau, en dB(A), arrondi au dixième ?</strong>`,
          answer: L2, tolerance: 0.2, unit: 'dB(A)',
          pieges: [L1 - 10 * Math.log10(d2 / d1), L1 * d1 / d2, L1 + a],
          hint: 'Calcule la baisse de niveau avec le rapport des deux distances, puis retire-la du niveau de la notice.',
          solution: [
            `Baisse de niveau due à la distance :$$20 \\times \\log\\left(\\dfrac{${d2}}{${d1}}\\right) = ${fr(a, 1)}\\ \\text{dB}$$`,
            `Niveau en limite de terrain :$$L_2 = ${L1} - ${fr(a, 1)} = ${fr(L2, 1)}\\ \\text{dB(A)}$$`,
            'Avec un mur juste derrière l\'appareil, le niveau serait plus élevé, car le son réfléchi s\'ajoute au son direct.'
          ]
        };
      }
    },
    {
      titre: 'Faut-il porter une protection contre le bruit ?',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2023',
      enonce: 'Des techniciens interviennent dans la salle d\'une thermofrigopompe, au sous-sol d\'un centre aquatique. La notice donne le niveau du bruit par bande de fréquences. L\'entreprise impose une protection individuelle à partir de 80 dB(A).<br/><br/><table><tr><th>Fréquence (Hz)</th><th>Niveau (dB)</th><th>Pondération A (dB)</th></tr><tr><td>125</td><td>64</td><td>-16,1</td></tr><tr><td>250</td><td>71</td><td>-8,6</td></tr><tr><td>500</td><td>72</td><td>-3,2</td></tr><tr><td>1 000</td><td>69</td><td>0</td></tr><tr><td>2 000</td><td>66</td><td>+1,2</td></tr><tr><td>4 000</td><td>57</td><td>+1,0</td></tr></table><br/><strong>1. Quel est l\'intérêt d\'une mesure en dB(A) ?<br/>2. Calcule le niveau pondéré de chaque bande.<br/>3. Calcule le niveau global en dB(A) et conclus.</strong>',
      correction: [
        '<strong>1.</strong> L\'oreille n\'a pas la même sensibilité à toutes les fréquences. La pondération A donne un niveau proche de ce que l\'oreille perçoit.',
        '<strong>2.</strong> On ajoute la pondération au niveau de chaque bande, avec son signe : 47,9 ; 62,4 ; 68,8 ; 69 ; 67,2 et 58 dB(A).',
        '<strong>3.</strong> Niveau global :$$\\begin{aligned} L &= 10 \\times \\log\\big(10^{4{,}79} + 10^{6{,}24} \\\\ &\\quad + 10^{6{,}88} + 10^{6{,}9} \\\\ &\\quad + 10^{6{,}72} + 10^{5{,}8}\\big) \\\\[4pt] L &= 73{,}7\\ \\text{dB(A)} \\end{aligned}$$',
        'Ce niveau est inférieur à 80 dB(A) : la protection individuelle n\'est pas imposée dans cette salle. Le total ne dépasse la bande la plus forte que de quelques décibels, car les décibels ne s\'additionnent pas.'
      ]
    },
    {
      titre: 'Quatre ventilateurs et une émergence',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2026',
      enonce: 'La CTA d\'un bâtiment municipal comporte quatre ventilateurs identiques. Au point de mesure, chaque ventilateur seul donne 51,1 dB(A). Sans la CTA, le niveau de l\'environnement est de 58 dB(A) le jour et de 55 dB(A) la nuit.<br/><br/>L\'émergence est la différence entre le niveau ambiant, CTA en marche, et le niveau résiduel, CTA arrêtée. On retient une limite de 5 dB(A) le jour et de 3 dB(A) la nuit.<br/><br/><strong>1. Quel appareil permet de mesurer ces niveaux ?<br/>2. Quel est le niveau des quatre ventilateurs réunis ?<br/>3. Calcule l\'émergence de jour, puis de nuit.<br/>4. Que proposes-tu à l\'exploitant ?</strong>',
      correction: [
        '<strong>1.</strong> Un sonomètre.',
        '<strong>2.</strong> Le niveau gagne 3 dB à chaque doublement. De un à deux ventilateurs, puis de deux à quatre :$$51{,}1 + 3 + 3 = 57{,}1\\ \\text{dB(A)}$$',
        '<strong>3.</strong> Le niveau ambiant réunit la CTA et l\'environnement. De jour :$$\\begin{aligned} L &= 10 \\times \\log\\left(10^{5{,}71} + 10^{5{,}8}\\right) \\\\[4pt] L &= 60{,}6\\ \\text{dB(A)} \\end{aligned}$$Émergence :$$60{,}6 - 58 = 2{,}6\\ \\text{dB(A)}$$La limite de 5 dB(A) est respectée.',
        'De nuit :$$\\begin{aligned} L &= 10 \\times \\log\\left(10^{5{,}71} + 10^{5{,}5}\\right) \\\\[4pt] L &= 59{,}2\\ \\text{dB(A)} \\end{aligned}$$Émergence :$$59{,}2 - 55 = 4{,}2\\ \\text{dB(A)}$$La limite de 3 dB(A) est dépassée.',
        '<strong>4.</strong> On peut réduire la vitesse des ventilateurs la nuit, quand le bâtiment est vide, ou ajouter un silencieux sur le rejet d\'air. Réduire le bruit à la source est à étudier en premier.'
      ]
    },
    {
      titre: 'Des plots antivibratiles bien choisis',
      type: 'libre',
      source: null,
      enonce: 'Un groupe extérieur de 80 kg est posé sur des plots en caoutchouc, au pied d\'un mur de chambre. La raideur totale des plots est de 200 000 N/m. Le compresseur tourne à 3 000 tr/min en régime normal, et un variateur peut l\'abaisser jusqu\'à 1 500 tr/min.<br/><br/>Un catalogue conseille que la fréquence d\'excitation soit au moins trois fois plus grande que la fréquence propre du groupe sur ses plots.<br/><br/><strong>1. Calcule la fréquence propre du groupe sur ses plots.<br/>2. Calcule les fréquences d\'excitation aux deux vitesses.<br/>3. Le conseil du catalogue est-il respecté ?<br/>4. Que se passerait-il avec des plots neuf fois plus raides ?</strong>',
      correction: [
        '<strong>1.</strong> Fréquence propre :$$\\begin{aligned} f_0 &= \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{k}{m}} \\\\[8pt] f_0 &= \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{200\\,000}{80}} \\\\[8pt] f_0 &= 8{,}0\\ \\text{Hz} \\end{aligned}$$',
        '<strong>2.</strong> Une vibration par tour :$$\\dfrac{3000}{60} = 50\\ \\text{Hz} \\qquad \\dfrac{1500}{60} = 25\\ \\text{Hz}$$',
        '<strong>3.</strong> Trois fois la fréquence propre font 24 Hz. Les deux fréquences sont supérieures : le conseil est respecté, avec peu de marge à basse vitesse.',
        '<strong>4.</strong> La fréquence propre varie comme la racine carrée de la raideur : elle serait multipliée par 3, soit 24 Hz. À 1 500 tr/min, l\'excitation à 25 Hz serait presque à la résonance. Le groupe vibrerait fortement et le mur transmettrait le bruit à la chambre.'
      ]
    }
  ],

  probleme: {
    context: 'Une pompe à chaleur doit être posée dans un jardin. Sa notice annonce 58 dB(A) à 2 m. La fenêtre de la chambre du voisin serait à 10 m, sans obstacle. La nuit, le niveau résiduel devant cette fenêtre est de 40 dB(A).<br/><br/>Le cahier des charges limite l\'émergence nocturne à 3 dB(A) : c\'est la différence entre le niveau ambiant, pompe en marche, et le niveau résiduel. La pompe est assimilée à une petite source en plein air.',
    tasks: [
      'Calculer le niveau de la pompe à chaleur seule devant la fenêtre.',
      'Calculer le niveau ambiant de nuit, puis l\'émergence.',
      'Refaire l\'étude avec la pompe placée à 20 m de la fenêtre.',
      'Conclure et proposer une autre solution si le jardin est trop petit.'
    ],
    solutions: [
      'Niveau à 10 m :$$\\begin{aligned} L_2 &= 58 - 20 \\times \\log\\left(\\dfrac{10}{2}\\right) \\\\[8pt] L_2 &= 58 - 14{,}0 = 44{,}0\\ \\text{dB(A)} \\end{aligned}$$',
      'Niveau ambiant :$$\\begin{aligned} L &= 10 \\times \\log\\left(10^{4{,}4} + 10^{4}\\right) \\\\[4pt] L &= 45{,}5\\ \\text{dB(A)} \\end{aligned}$$Émergence :$$45{,}5 - 40 = 5{,}5\\ \\text{dB(A)}$$La limite de 3 dB(A) est dépassée.',
      'La distance double : le niveau de la pompe baisse de 6 dB et passe à 38,0 dB(A). Niveau ambiant :$$\\begin{aligned} L &= 10 \\times \\log\\left(10^{3{,}8} + 10^{4}\\right) \\\\[4pt] L &= 42{,}1\\ \\text{dB(A)} \\end{aligned}$$Émergence :$$42{,}1 - 40 = 2{,}1\\ \\text{dB(A)}$$La limite est respectée.',
      'L\'implantation à 20 m convient, celle à 10 m non. Si le jardin est trop petit, on peut choisir un modèle moins bruyant, réduire la vitesse la nuit ou poser un écran assez grand devant l\'appareil. Il faut aussi des plots antivibratiles, pour que les vibrations ne passent pas dans la maison.'
    ],
    finalAnswer: 'À 10 m, l\'émergence atteint 5,5 dB(A) : l\'implantation est à refuser. À 20 m, elle descend à 2,1 dB(A) et respecte la limite de 3 dB(A).'
  }
});
