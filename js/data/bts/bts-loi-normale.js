/* =========================================================
   Spark Learning – data/bts/bts-loi-normale.js
   Mathématiques : loi normale, dispersion et dérive des capteurs
   ========================================================= */

window.MODULES.push({
  id: 'bts-loi-normale',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Loi normale',
  subtitle: 'Dispersion des mesures et dérive des capteurs',
  keywords: ['Loi normale', 'Espérance', 'Écart type', 'Loi centrée réduite', 'Tolérance', 'Dérive d\'un capteur'],

  cours: {
    intro: 'Vingt sondes de température identiques sont placées dans le même local à 21 °C. Elles n\'affichent pas toutes 21,0 °C : beaucoup sont très proches, quelques-unes s\'écartent un peu, presque aucune ne s\'écarte beaucoup.<br/><br/>La loi normale décrit cette répartition. Elle permet de prévoir la part de sondes hors tolérance, et de voir l\'effet d\'une dérive avec le temps.',
    principe: 'Quand une grandeur dépend de nombreuses petites causes indépendantes, sa répartition prend souvent la forme d\'une <strong>cloche</strong> symétrique. C\'est la loi normale.<br/><br/>Deux nombres suffisent pour la décrire. L\'<strong>espérance</strong> $\\mu$ donne le centre de la cloche. L\'<strong>écart type</strong> $\\sigma$ donne sa largeur.<br/><br/>Une probabilité est une <strong>aire sous la courbe</strong>. L\'aire totale vaut 1. Pour une seule valeur exacte, l\'aire est nulle : on calcule donc toujours la probabilité d\'un intervalle.<br/><br/>Un capteur qui <strong>dérive</strong> voit sa cloche se décaler : $\\mu$ change. Un capteur qui devient moins fidèle voit sa cloche s\'élargir : $\\sigma$ augmente. Dans les deux cas, plus de mesures sortent de la tolérance.',
    diagram: {
      title: 'Mesures d\'une sonde dans un local à 21 °C',
      svg: `
        <svg viewBox="0 0 360 290" role="img" aria-labelledby="ln-t ln-d">
          <title id="ln-t">Courbe de la loi normale de moyenne 21 °C et d'écart type 0,25 °C</title>
          <desc id="ln-d">Courbe en cloche centrée sur 21. Sous l'axe, trois segments montrent les intervalles à un, deux et trois écarts types, qui contiennent 68 %, 95 % et 99,7 % des mesures.</desc>
          <path class="axe" d="M14 180H346"/>
          <path class="trait" d="M19.0 179.7L23.6 179.6L28.2 179.4L32.8 179.2L37.4 178.9L42.0 178.4L46.6 177.9L51.2 177.2L55.8 176.3L60.4 175.2L65.0 173.8L69.6 172.1L74.2 170.1L78.8 167.6L83.4 164.6L88.0 161.1L92.6 157.0L97.2 152.3L101.8 147.0L106.4 141.1L111.0 134.5L115.6 127.5L120.2 119.9L124.8 111.9L129.4 103.5L134.0 95.1L138.6 86.6L143.2 78.3L147.8 70.4L152.4 63.1L157.0 56.5L161.6 50.8L166.2 46.2L170.8 42.8L175.4 40.7L180.0 40.0L184.6 40.7L189.2 42.8L193.8 46.2L198.4 50.8L203.0 56.5L207.6 63.1L212.2 70.4L216.8 78.3L221.4 86.6L226.0 95.1L230.6 103.5L235.2 111.9L239.8 119.9L244.4 127.5L249.0 134.5L253.6 141.1L258.2 147.0L262.8 152.3L267.4 157.0L272.0 161.1L276.6 164.6L281.2 167.6L285.8 170.1L290.4 172.1L295.0 173.8L299.6 175.2L304.2 176.3L308.8 177.2L313.4 177.9L318.0 178.4L322.6 178.9L327.2 179.2L331.8 179.4L336.4 179.6L341.0 179.7"/>
          <path class="pointille" d="M180 40V180M134 95.1V180M226 95.1V180M88 161.1V180M272 161.1V180"/>
          <path class="froid" d="M134 214H226M134 209V219M226 209V219"/>
          <path class="froid" d="M88 240H272M88 235V245M272 235V245"/>
          <path class="froid" d="M42 266H318M42 261V271M318 261V271"/>
          <text class="accent" x="180" y="28" font-size="13" text-anchor="middle">μ = 21 °C</text>
          <text class="texte-doux" x="42" y="197" font-size="13" text-anchor="middle">20,25</text>
          <text class="texte-doux" x="88" y="197" font-size="13" text-anchor="middle">20,5</text>
          <text class="texte-doux" x="134" y="197" font-size="13" text-anchor="middle">20,75</text>
          <text class="texte-doux" x="180" y="197" font-size="13" text-anchor="middle">21</text>
          <text class="texte-doux" x="226" y="197" font-size="13" text-anchor="middle">21,25</text>
          <text class="texte-doux" x="272" y="197" font-size="13" text-anchor="middle">21,5</text>
          <text class="texte-doux" x="318" y="197" font-size="13" text-anchor="middle">21,75</text>
          <text class="texte" x="234" y="219" font-size="13">68 %</text>
          <text class="texte" x="280" y="245" font-size="13">95 %</text>
          <text class="texte" x="180" y="285" font-size="13" text-anchor="middle">99,7 % des mesures</text>
        </svg>`,
      caption: 'Avec un écart type de 0,25 °C, environ 95 % des mesures sont entre 20,5 °C et 21,5 °C.'
    },
    definitions: [
      { term: 'Espérance $\\mu$', def: 'Centre de la répartition, et valeur moyenne sur un très grand nombre de mesures. La courbe est symétrique autour de $\\mu$.' },
      { term: 'Écart type $\\sigma$', def: 'Dispersion autour de l\'espérance, dans la même unité que la mesure. Plus $\\sigma$ est petit, plus les mesures sont resserrées.' },
      { term: 'Loi normale centrée réduite', def: 'Loi normale d\'espérance 0 et d\'écart type 1. On note $\\Phi(z)$ la probabilité $P(Z \\leq z)$.' },
      { term: 'Tolérance', def: 'Intervalle de valeurs acceptées par le cahier des charges ou le fabricant. Elle est décidée, alors que l\'écart type est constaté.' },
      { term: 'Dérive', def: 'Décalage progressif des mesures d\'un capteur avec le temps. L\'espérance s\'éloigne de la vraie valeur.' },
      { term: 'Moyenne de plusieurs mesures', def: 'La moyenne de $n$ mesures indépendantes est moins dispersée qu\'une seule mesure : son écart type est divisé par $\\sqrt{n}$. Pour $n$ grand, elle suit à peu près une loi normale, même si les mesures n\'en suivent pas une.' }
    ],
    formulas: [
      { tex: 'Z = \\dfrac{X - \\mu}{\\sigma}', legende: '$X$ : grandeur mesurée ; $\\mu$ : espérance ; $\\sigma$ : écart type<br/>$Z$ compte le nombre d\'écarts types entre $X$ et le centre. Il n\'a pas d\'unité' },
      { tex: '\\begin{aligned} P(\\mu - \\sigma \\leq X \\leq \\mu + \\sigma) &\\approx 0{,}68 \\\\[4pt] P(\\mu - 2\\sigma \\leq X \\leq \\mu + 2\\sigma) &\\approx 0{,}95 \\\\[4pt] P(\\mu - 3\\sigma \\leq X \\leq \\mu + 3\\sigma) &\\approx 0{,}997 \\end{aligned}', legende: 'Trois valeurs à connaître par cœur' },
      { tex: 'P(a \\leq X \\leq b) = \\Phi(z_b) - \\Phi(z_a)', legende: '$z_a = \\dfrac{a - \\mu}{\\sigma}$ et $z_b = \\dfrac{b - \\mu}{\\sigma}$<br/>Par symétrie : $\\Phi(-z) = 1 - \\Phi(z)$' },
      { tex: '\\sigma_{X+Y} = \\sqrt{\\sigma_X^2 + \\sigma_Y^2}', legende: 'Pour deux grandeurs indépendantes : les espérances s\'ajoutent, les variances aussi, mais pas les écarts types<br/>La même formule sert pour la différence $X - Y$' },
      { tex: '\\mu_{aX+b} = a\\mu + b \\qquad \\sigma_{aX+b} = |a|\\,\\sigma', legende: 'Changement d\'unité ou correction d\'un capteur : ajouter une constante décale la cloche sans changer sa largeur' }
    ],
    method: {
      title: 'Calculer une probabilité avec la loi normale',
      steps: [
        'Écrire la variable, son espérance et son écart type, dans la même unité.',
        'Traduire la question en intervalle, puis faire un croquis de la cloche et colorier l\'aire cherchée.',
        'Estimer le résultat avec les repères 68, 95 et 99,7 %.',
        'Calculer avec la calculatrice : borne basse, borne haute, $\\mu$ et $\\sigma$. Pour un seul côté, prendre une borne très grande ou très petite.',
        'Vérifier avec l\'estimation, puis conclure par une phrase.'
      ]
    },
    example: {
      statement: 'Le fabricant garantit une erreur entre −0,5 °C et +0,5 °C pour ses sondes. À la livraison, l\'erreur $X$ suit une loi normale d\'espérance 0 et d\'écart type 0,25 °C. Cinq ans plus tard, les sondes ont dérivé : l\'espérance est de 0,2 °C, avec le même écart type.<br/><br/>Calculer la part de sondes dans la tolérance à la livraison, puis cinq ans plus tard.',
      steps: [
        'À la livraison, les bornes sont à deux écarts types du centre :$$P(-0{,}5 \\leq X \\leq 0{,}5) \\approx 0{,}95$$',
        'Après cinq ans, on calcule les deux bornes réduites :$$\\begin{aligned} z_a &= \\dfrac{-0{,}5 - 0{,}2}{0{,}25} = -2{,}8 \\\\[8pt] z_b &= \\dfrac{0{,}5 - 0{,}2}{0{,}25} = 1{,}2 \\end{aligned}$$',
        'Probabilité d\'être dans la tolérance :$$\\begin{aligned} P &= \\Phi(1{,}2) - \\Phi(-2{,}8) \\\\[8pt] P &= 0{,}885 - 0{,}003 = 0{,}882 \\end{aligned}$$'
      ],
      answer: 'La part de sondes conformes passe d\'environ 95 % à 88 %. La dérive suffit à plus que doubler le nombre de sondes hors tolérance, alors que leur dispersion n\'a pas changé.'
    },
    piege: '<strong>Additionner les aires au lieu de les soustraire.</strong> $\\Phi(z)$ est toute l\'aire située à gauche de $z$. Pour un intervalle, on retire l\'aire à gauche de la borne basse : $\\Phi(z_b) - \\Phi(z_a)$.<br/><br/>Un croquis évite cette faute. Pour un demi-écart type de chaque côté, additionner donne $0{,}691 + 0{,}309 = 1$. C\'est impossible : à un écart type, on n\'a que 0,68. La bonne valeur est $0{,}691 - 0{,}309 = 0{,}382$.',
    recap: [
      'La loi normale est une cloche décrite par son centre $\\mu$ et son écart type $\\sigma$.',
      'Une probabilité est une aire : 68 % à un écart type, 95 % à deux, 99,7 % à trois.',
      'Une dérive décale la cloche ; une perte de fidélité l\'élargit.',
      'Les variances de grandeurs indépendantes s\'ajoutent, pas les écarts types.',
      'La moyenne de $n$ mesures indépendantes a un écart type divisé par $\\sqrt{n}$.'
    ]
  },

  quiz: [
    {
      q: 'Le débit des bouches d\'extraction d\'un modèle suit une loi normale d\'espérance 60 m³/h et d\'écart type 4 m³/h. Quel intervalle contient environ 95 % des débits ?',
      options: ['De 56 à 64 m³/h', 'De 48 à 72 m³/h', 'De 52 à 68 m³/h', 'De 60 à 68 m³/h'],
      answer: 2,
      correction: 'On prend deux écarts types de chaque côté : $60 - 8 = 52$ et $60 + 8 = 68$. L\'intervalle de 56 à 64 contient 68 % des débits, celui de 48 à 72 en contient 99,7 %.'
    },
    {
      q: 'Une mesure suit une loi normale d\'espérance 50 et d\'écart type 8. Quelle valeur réduite $z$ correspond à $x = 66$ ?',
      options: ['$z = 2$', '$z = 16$', '$z = 8{,}25$', '$z = 0{,}5$'],
      answer: 0,
      correction: 'On calcule $z = \\dfrac{66 - 50}{8} = 2$ : la mesure est à deux écarts types au-dessus du centre. S\'arrêter à la différence donne 16, et diviser 66 par 8 oublie de centrer.'
    },
    {
      q: 'On a $\\Phi(0{,}5) = 0{,}691$ et $\\Phi(-0{,}5) = 0{,}309$. Que vaut $P(-0{,}5 \\leq Z \\leq 0{,}5)$ ?',
      options: ['$0{,}618$', '$0{,}691$', '$1$', '$0{,}382$'],
      answer: 3,
      correction: 'On soustrait les deux aires : $0{,}691 - 0{,}309 = 0{,}382$. Doubler $\\Phi(-0{,}5)$ donne 0,618 : c\'est la probabilité d\'être en dehors de l\'intervalle.'
    },
    {
      q: 'Un capteur de pression dérive : il affiche en moyenne 0,1 bar de trop, avec la même dispersion qu\'avant. Qu\'est-ce qui a changé dans la loi de ses mesures ?',
      options: ['L\'écart type seulement', 'L\'espérance seulement', 'L\'espérance et l\'écart type', 'Ni l\'espérance, ni l\'écart type'],
      answer: 1,
      correction: 'Un décalage constant déplace le centre de la cloche, donc l\'espérance. La largeur ne change pas. Un écart type plus grand traduirait une perte de fidélité.'
    },
    {
      q: 'Une intervention comprend un trajet (écart type 6 min) et une réparation (écart type 8 min), deux durées indépendantes. Quel est l\'écart type de la durée totale ?',
      options: ['14 min', '7 min', '10 min', '2 min'],
      answer: 2,
      correction: 'Ce sont les variances qui s\'ajoutent :$$\\sigma = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\ \\text{min}$$Ajouter directement les écarts types donne 14 min et surestime la dispersion.'
    },
    {
      q: 'Une grandeur suit une loi normale d\'espérance 21 °C. Quelle est la probabilité qu\'une mesure dépasse 21 °C ?',
      options: ['0,5', '0,68', '0,95', 'Elle dépend de l\'écart type'],
      answer: 0,
      correction: 'La courbe est symétrique autour de l\'espérance : la moitié de l\'aire est à droite, quel que soit l\'écart type.'
    },
    {
      q: 'Une sonde a un écart type de 0,4 °C. On installe quatre sondes identiques et indépendantes, et l\'automate utilise leur moyenne. Quel est l\'écart type de cette moyenne ?',
      options: ['0,4 °C', '0,1 °C', '1,6 °C', '0,2 °C'],
      answer: 3,
      correction: 'L\'écart type est divisé par $\\sqrt{4} = 2$, et non par 4 : on obtient 0,2 °C. Pour le diviser par 4, il faudrait 16 sondes.'
    },
    {
      q: 'Deux fabricants livrent des vannes de même débit moyen. L\'écart type est de 2 L/h pour le premier et de 5 L/h pour le second. Que peut-on dire ?',
      options: [
        'Les vannes du second ont un débit plus élevé',
        'Les vannes du premier ont des débits plus proches',
        'Les vannes du second dérivent avec le temps',
        'Les vannes du premier sont toutes conformes'
      ],
      answer: 1,
      correction: 'Un écart type plus petit signifie des valeurs plus resserrées autour de la même moyenne. Il ne garantit pas que toutes les vannes soient conformes : cela dépend aussi de la tolérance.'
    }
  ],

  exercices: [
    {
      titre: 'Repérer une mesure anormale',
      source: null,
      generate() {
        const c = pick([
          { t: 'la température de départ d\'une chaufferie', u: '°C', m: [55, 75], s: [0.8, 1.6], d: 1, sens: 1 },
          { t: 'la pression du réseau d\'eau glacée d\'un hôpital', u: 'bar', m: [2, 3], s: [0.04, 0.09], d: 2, sens: -1 },
          { t: 'le débit d\'air neuf d\'une salle de réunion', u: 'm³/h', m: [240, 480], s: [8, 15], d: 0, sens: -1 }
        ]);
        const m = c.d === 2 ? randFloat(c.m[0], c.m[1], 1) : rand(c.m[0], c.m[1]);
        const s = c.d === 0 ? rand(c.s[0], c.s[1]) : randFloat(c.s[0], c.s[1], c.d);
        const k = pick([2, 3]), x = parseFloat((m + c.sens * k * s).toFixed(c.d));
        const signe = c.sens > 0 ? '+' : '-', nom = c.sens > 0 ? 'haute' : 'basse';
        const ar = ['à l\'unité', 'au dixième', 'au centième'][c.d];
        return {
          statement: `La GTB enregistre ${c.t}. En fonctionnement normal, les mesures suivent une loi normale d'espérance ${nb(m)} ${c.u} et d'écart type ${nb(s, c.d)} ${c.u}.<br/><br/>L'exploitant veut régler une alarme sur la borne ${nom} de l'intervalle centré qui contient environ ${k === 2 ? '95' : '99,7'} % des mesures normales.<br/><br/><strong>Sur quelle valeur faut-il régler l'alarme, en ${c.u}, arrondie ${ar} ?</strong>`,
          answer: x, tolerance: 0.3 * s, unit: c.u,
          pieges: [m + c.sens * s, m + c.sens * (5 - k) * s, m - c.sens * k * s],
          hint: 'Souviens-toi des trois repères : 68 %, 95 % et 99,7 % correspondent à un, deux et trois écarts types de chaque côté du centre.',
          solution: [
            `Environ ${k === 2 ? '95' : '99,7'} % des mesures sont à moins de ${k} écarts types de l'espérance.`,
            `Borne ${nom} :$$\\begin{aligned} x &= \\mu ${signe} ${k}\\sigma \\\\[8pt] x &= ${fr(m)} ${signe} ${k} \\times ${fr(s, c.d)} \\\\[8pt] x &= ${fr(x, c.d)} \\end{aligned}$$`,
            `L'alarme se règle sur ${nb(x, c.d)} ${c.u}. Une mesure au-delà est rare en fonctionnement normal : elle mérite une vérification.`
          ]
        };
      }
    },
    {
      titre: 'Part de capteurs dans la tolérance',
      source: null,
      generate() {
        for (;;) { // nouveau tirage si un piège tombe trop près de la réponse
        const phi = z => {
          const x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x);
          const e = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
          return z >= 0 ? 0.5 * (1 + e) : 0.5 * (1 - e);
        };
        const c = pick([
          { t: 'les sondes de température d\'un groupe scolaire', u: '°C', tol: 0.5, s: [0.2, 0.3], m: [0.08, 0.3], d: 2 },
          { t: 'les capteurs d\'humidité relative (HR) d\'un musée', u: '% HR', tol: 3, s: [1.2, 1.8], m: [0.5, 1.8], d: 1 },
          { t: 'les capteurs de CO₂ d\'un lycée', u: 'ppm', tol: 50, s: [20, 30], m: [8, 30], d: 0 }
        ]);
        const s = c.d ? randFloat(c.s[0], c.s[1], c.d) : rand(c.s[0], c.s[1]);
        const m = c.d ? randFloat(c.m[0], c.m[1], c.d) : rand(c.m[0], c.m[1]);
        const za = (-c.tol - m) / s, zb = (c.tol - m) / s;
        const x = parseFloat((100 * (phi(zb) - phi(za))).toFixed(1));
        const pieges = [100 * (2 * phi(c.tol / s) - 1), 100 * (phi(zb) + phi(za)), 100 * (1 - phi(zb))];
        if (pieges.some(p => Math.abs(p - x) < 0.5)) continue;
        return {
          statement: `Un technicien compare ${c.t} avec un appareil étalon. L'erreur de mesure suit une loi normale. À cause de la dérive, son espérance est de ${nb(m, c.d)} ${c.u}, avec un écart type de ${nb(s, c.d)} ${c.u}.<br/><br/>Un capteur est accepté si son erreur est comprise entre −${nb(c.tol)} et +${nb(c.tol)} ${c.u}.<br/><br/><strong>Quel pourcentage de capteurs est accepté, arrondi au dixième ?</strong>`,
          answer: x, tolerance: 0.3, unit: '%',
          pieges,
          hint: 'Le centre de la loi n\'est pas zéro : les deux bornes ne sont pas à la même distance du centre. Utilise la calculatrice avec les deux bornes, l\'espérance et l\'écart type.',
          solution: [
            `On cherche $P(-${fr(c.tol)} \\leq X \\leq ${fr(c.tol)})$, avec $\\mu = ${fr(m, c.d)}$ et $\\sigma = ${fr(s, c.d)}$.`,
            `Bornes réduites :$$\\begin{aligned} z_a &= \\dfrac{-${fr(c.tol)} - ${fr(m, c.d)}}{${fr(s, c.d)}} = ${fr(za, 2)} \\\\[8pt] z_b &= \\dfrac{${fr(c.tol)} - ${fr(m, c.d)}}{${fr(s, c.d)}} = ${fr(zb, 2)} \\end{aligned}$$`,
            `La calculatrice donne :$$P = ${fr(x / 100, 3)}$$Environ ${nb(x, 1)} % des capteurs sont acceptés.`
          ]
        };
        }
      }
    },
    {
      titre: 'Choisir un débit de réglage',
      source: null,
      generate() {
        const c = pick([
          { t: 'les bouches d\'extraction des cuisines d\'un immeuble', u: 'm³/h', min: [75, 135], s: [4, 8] },
          { t: 'les vannes d\'équilibrage d\'une résidence', u: 'L/h', min: [300, 600], s: [15, 30] }
        ]);
        const min = 5 * rand(c.min[0] / 5, c.min[1] / 5), s = rand(c.s[0], c.s[1]);
        const q = pick([{ z: 1.645, p: 0.95 }, { z: 1.282, p: 0.9 }, { z: 2.326, p: 0.99 }]);
        const x = parseFloat((min + q.z * s).toFixed(1));
        return {
          statement: `Une équipe règle ${c.t}. Quel que soit le soin apporté, le débit obtenu suit une loi normale centrée sur la valeur de réglage, avec un écart type de ${s} ${c.u}. Le cahier des charges impose que le débit atteigne au moins ${min} ${c.u} dans ${100 * q.p} % des cas.<br/><br/>On donne $P(Z \\leq ${fr(q.z, 3)}) = ${fr(q.p)}$ pour la loi normale centrée réduite.<br/><br/><strong>Quelle valeur moyenne minimale faut-il viser, en ${c.u}, arrondie au dixième ?</strong>`,
          answer: x, tolerance: 0.15, unit: c.u,
          pieges: [min - q.z * s, min + s, min + q.p * s, min],
          hint: 'Fais un croquis : la valeur imposée doit être à gauche du centre. Il reste à trouver à combien d\'écarts types.',
          solution: [
            `Le débit minimal doit être à $${fr(q.z, 3)}\\,\\sigma$ sous l'espérance. Par symétrie, $P(Z \\geq -${fr(q.z, 3)}) = ${fr(q.p)}$.`,
            `On écrit la borne réduite :$$\\dfrac{${min} - \\mu}{${s}} = -${fr(q.z, 3)}$$`,
            `On isole l'espérance :$$\\begin{aligned} \\mu &= ${min} + ${fr(q.z, 3)} \\times ${s} \\\\[8pt] \\mu &= ${fr(x, 1)} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Une sonde ou quatre sondes ?',
      type: 'libre', source: null,
      enonce: 'Dans une grande salle d\'exposition, la température affichée par une sonde suit une loi normale. Son espérance est la vraie température de la salle et son écart type est de 0,4 °C.<br/><br/>Le conservateur veut une mesure fausse de 0,3 °C au plus. Un installateur propose de prendre la moyenne de quatre sondes indépendantes.<br/><br/><strong>1. Avec une seule sonde, quelle est la probabilité que l\'erreur soit comprise entre −0,3 °C et +0,3 °C ?<br/>2. Quel est l\'écart type de la moyenne des quatre sondes ?<br/>3. Refais le calcul de la question 1 avec la moyenne. Conclus.<br/>4. Les quatre sondes ont dérivé de 0,5 °C dans le même sens. La moyenne corrige-t-elle ce défaut ?</strong>',
      correction: [
        '<strong>1.</strong> La borne réduite est $\\dfrac{0{,}3}{0{,}4} = 0{,}75$ :$$\\begin{aligned} P &= \\Phi(0{,}75) - \\Phi(-0{,}75) \\\\[8pt] P &= 0{,}7734 - 0{,}2266 = 0{,}547 \\end{aligned}$$Une sonde seule ne convient qu\'une fois sur deux environ.',
        '<strong>2.</strong> On divise par $\\sqrt{4}$ :$$\\dfrac{0{,}4}{\\sqrt{4}} = 0{,}2\\ \\text{°C}$$',
        '<strong>3.</strong> La borne réduite devient $\\dfrac{0{,}3}{0{,}2} = 1{,}5$ :$$\\begin{aligned} P &= \\Phi(1{,}5) - \\Phi(-1{,}5) \\\\[8pt] P &= 0{,}9332 - 0{,}0668 = 0{,}866 \\end{aligned}$$La moyenne de quatre sondes est bien plus fiable : 87 % des mesures respectent la demande.',
        '<strong>4.</strong> Non. La moyenne réduit la dispersion due au hasard, pas un décalage commun. Il faut étalonner les sondes.'
      ]
    },
    {
      titre: 'Remplacer une loi binomiale par une loi normale',
      type: 'libre', source: null,
      enonce: 'Un bureau de contrôle visite 200 logements. Dans ce type d\'immeuble, la VMC est mal réglée dans 10 % des logements. Le nombre $X$ de logements mal réglés suit donc la loi binomiale de paramètres 200 et 0,1.<br/><br/>Le contrôleur dispose de 25 fiches d\'anomalie. Il veut estimer le risque d\'en manquer.<br/><br/><strong>1. Calcule l\'espérance et l\'écart type de $X$.<br/>2. On remplace $X$ par une variable $Y$ qui suit une loi normale de mêmes paramètres. Calcule $P(Y \\geq 25{,}5)$.<br/>3. Pourquoi prend-on 25,5 et non 26 ?</strong>',
      correction: [
        '<strong>1.</strong> Pour la loi binomiale :$$\\begin{aligned} \\mu &= np = 200 \\times 0{,}1 = 20 \\\\[8pt] \\sigma &= \\sqrt{200 \\times 0{,}1 \\times 0{,}9} \\\\[8pt] \\sigma &= \\sqrt{18} = 4{,}24 \\end{aligned}$$',
        '<strong>2.</strong> Borne réduite :$$z = \\dfrac{25{,}5 - 20}{4{,}24} = 1{,}30$$Probabilité :$$P(Y \\geq 25{,}5) = 1 - \\Phi(1{,}30) = 0{,}097$$Le risque de manquer de fiches est d\'environ 10 %. Le calcul direct avec la loi binomiale donne 0,100.',
        '<strong>3.</strong> Il manque des fiches à partir de 26 logements. $X$ prend des valeurs entières, alors que $Y$ varie sans interruption. On donne à la valeur 26 toute la place entre 25,5 et 26,5. C\'est la correction de continuité.'
      ]
    }
  ],

  probleme: {
    context: 'Une usine produit des bouches d\'extraction réglées pour 30 m³/h. À la sortie de l\'usine, le débit suit une loi normale d\'espérance 30 m³/h et d\'écart type 1,5 m³/h. Une bouche est conforme si son débit est compris entre 27 et 33 m³/h.<br/><br/>Après quelques années sans entretien, les bouches s\'encrassent. L\'espérance du débit descend à 28,5 m³/h, avec le même écart type.',
    tasks: [
      'Calculer les valeurs réduites des bornes 27 et 33 à la sortie de l\'usine.',
      'En déduire la probabilité qu\'une bouche neuve soit conforme. Combien de bouches seront rejetées sur 1 000 ?',
      'Calculer la probabilité qu\'une bouche encrassée soit encore conforme.',
      'Parmi les bouches encrassées qui ne sont plus conformes, le défaut est-il plutôt un débit trop faible ou trop fort ? Justifier avec les probabilités.'
    ],
    solutions: [
      'On centre et on réduit :$$\\begin{aligned} z_a &= \\dfrac{27 - 30}{1{,}5} = -2 \\\\[8pt] z_b &= \\dfrac{33 - 30}{1{,}5} = 2 \\end{aligned}$$',
      'Les bornes sont à deux écarts types :$$P(27 \\leq X \\leq 33) = 0{,}954$$La part rejetée est $1 - 0{,}954 = 0{,}046$, soit environ 46 bouches sur 1 000.',
      'Avec la nouvelle espérance :$$\\begin{aligned} z_a &= \\dfrac{27 - 28{,}5}{1{,}5} = -1 \\\\[8pt] z_b &= \\dfrac{33 - 28{,}5}{1{,}5} = 3 \\end{aligned}$$Probabilité :$$\\begin{aligned} P &= \\Phi(3) - \\Phi(-1) \\\\[8pt] P &= 0{,}999 - 0{,}159 = 0{,}840 \\end{aligned}$$',
      'La probabilité d\'un débit inférieur à 27 m³/h est $\\Phi(-1) = 0{,}159$. Celle d\'un débit supérieur à 33 m³/h est $1 - \\Phi(3) = 0{,}001$. Presque tous les défauts sont donc des débits trop faibles.'
    ],
    finalAnswer: 'La part de bouches non conformes passe de 4,6 % à 16 %, presque toujours à cause d\'un débit trop faible. Un nettoyage régulier, qui ramène l\'espérance vers 30 m³/h, est plus utile qu\'un changement de matériel.'
  }
});
