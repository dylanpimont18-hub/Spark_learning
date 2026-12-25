/* =========================================================
   Spark Learning – data/bts/bts-stats-deux-variables.js
   Mathématiques : statistiques à deux variables
   ========================================================= */

window.MODULES.push({
  id: 'bts-stats-deux-variables',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Statistiques à deux variables',
  subtitle: 'Nuage de points, droite d\'ajustement et prévision',
  keywords: ['Nuage de points', 'Moindres carrés', 'Point moyen', 'Corrélation', 'Consommation', 'Signature énergétique'],

  cours: {
    intro: 'Un exploitant relève chaque semaine la température extérieure et la puissance moyenne de sa chaufferie. Plus il fait froid, plus la puissance est grande.<br/><br/>En plaçant ces mesures sur un graphique, il voit des points presque alignés. Une droite bien choisie lui permettra de prévoir la puissance pour un jour plus froid, et de repérer une dérive.',
    principe: 'On mesure deux grandeurs en même temps, par exemple la température et la puissance. Chaque couple de mesures est un point : l\'ensemble forme un <strong>nuage de points</strong>.<br/><br/>Si le nuage est allongé, on le remplace par une droite d\'équation $y = ax + b$. La méthode des <strong>moindres carrés</strong> choisit celle qui rend la plus petite possible la somme des carrés des écarts verticaux entre les points et la droite.<br/><br/>Le <strong>coefficient de corrélation</strong> $r$ dit si les points sont bien alignés. Il est compris entre −1 et 1. Plus il est proche de −1 ou de 1, plus les points sont proches d\'une droite.<br/><br/><strong>Attention.</strong> Un bon alignement ne prouve pas qu\'une grandeur est la cause de l\'autre. Les deux peuvent dépendre d\'une troisième.',
    diagram: {
      title: 'Puissance d\'une chaufferie selon la température extérieure',
      svg: `
        <svg viewBox="0 0 360 270" role="img" aria-labelledby="s2-t s2-d">
          <title id="s2-t">Nuage de points et droite d'ajustement</title>
          <desc id="s2-d">Cinq points presque alignés montrent que la puissance diminue de 98 à 21 kW quand la température extérieure passe de −2 à 15 °C. La droite d'ajustement descend et passe par le point moyen, de coordonnées 6 °C et 62 kW.</desc>
          <path class="axe" d="M50 24V220H350M102 216V224M312 216V224"/>
          <path class="trait" d="M60.0 34.0L340.0 199.3"/>
          <path class="pointille" d="M186 108.4V220M50 108.4H186"/>
          <circle class="point" cx="74" cy="43.6" r="4.500"/><circle class="point" cx="130" cy="72.4" r="4.500"/><circle class="point" cx="172" cy="101.2" r="4.500"/><circle class="point" cx="242" cy="142.6" r="4.500"/><circle class="point" cx="312" cy="182.2" r="4.500"/>
          <path class="froid" d="M179 101.4L193 115.4M193 101.4L179 115.4"/>
          <text class="texte" x="202" y="98" font-size="13">Point moyen (6 ; 62)</text>
          <text class="accent" x="140" y="54" font-size="13">y = −4,59x + 89,54</text>
          <text class="texte-doux" x="56" y="16" font-size="13">Puissance (kW)</text>
          <text class="texte-doux" x="44" y="113" font-size="13" text-anchor="end">62</text>
          <text class="texte-doux" x="44" y="224" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="102" y="238" font-size="13" text-anchor="middle">0</text>
          <text class="texte-doux" x="186" y="238" font-size="13" text-anchor="middle">6</text>
          <text class="texte-doux" x="312" y="238" font-size="13" text-anchor="middle">15</text>
          <text class="texte-doux" x="350" y="260" font-size="13" text-anchor="end">Température extérieure (°C)</text>
        </svg>`,
      caption: 'La croix bleue est le point moyen. La droite d\'ajustement passe toujours par lui.'
    },
    definitions: [
      { term: 'Point moyen', def: 'Point qui a pour coordonnées la moyenne des $x$ et la moyenne des $y$. Il n\'est en général aucun des points mesurés.' },
      { term: 'Droite des moindres carrés', def: 'Droite $y = ax + b$ qui rend minimale la somme des carrés des écarts verticaux entre les points et la droite. Elle passe toujours par le point moyen.' },
      { term: 'Covariance', def: 'Nombre qui indique si $x$ et $y$ varient dans le même sens. Positive : ils augmentent ensemble. Négative : l\'un augmente quand l\'autre diminue.' },
      { term: 'Coefficient de corrélation $r$', def: 'Nombre entre −1 et 1 qui mesure la qualité de l\'alignement. Son signe est celui de la pente. S\'il est proche de 0, il n\'y a pas de liaison <strong>en ligne droite</strong>, mais une liaison courbe reste possible.' },
      { term: 'Interpolation et extrapolation', def: 'Interpoler, c\'est estimer entre les valeurs mesurées. Extrapoler, c\'est estimer au-delà : le résultat est moins sûr, car rien ne prouve que la droite continue.' },
      { term: 'Changement de variable', def: 'Quand le nuage est courbe, on remplace $y$ par une autre grandeur, comme $\\ln y$, pour retrouver des points alignés.' }
    ],
    formulas: [
      { tex: '\\text{cov}(x, y) = \\overline{xy} - \\bar{x} \\times \\bar{y} \\qquad V(x) = \\overline{x^2} - \\bar{x}^2', legende: 'La barre désigne une moyenne : $\\overline{xy}$ est la moyenne des produits<br/>$V(x)$ : variance de $x$' },
      { tex: 'a = \\dfrac{\\text{cov}(x, y)}{V(x)} \\qquad b = \\bar{y} - a\\,\\bar{x}', legende: '$a$ : pente de la droite, en unité de $y$ par unité de $x$<br/>$b$ : ordonnée à l\'origine<br/>À l\'examen, la calculatrice donne directement $a$, $b$ et $r$' },
      { tex: 'r = \\dfrac{\\text{cov}(x, y)}{\\sigma_x \\times \\sigma_y}', legende: '$\\sigma_x$, $\\sigma_y$ : écarts types de $x$ et de $y$' }
    ],
    method: {
      title: 'Ajuster une droite et faire une prévision',
      steps: [
        'Choisir $x$, la grandeur que l\'on connaît, et $y$, celle que l\'on veut prévoir.',
        'Tracer le nuage de points et vérifier qu\'il est à peu près droit.',
        'Entrer les deux listes dans la calculatrice, puis relever $a$, $b$ et $r$.',
        'Écrire l\'équation, et contrôler qu\'elle passe par le point moyen.',
        'Remplacer $x$ par la valeur voulue, puis dire s\'il s\'agit d\'une interpolation ou d\'une extrapolation.'
      ]
    },
    example: {
      statement: 'Un exploitant relève la puissance moyenne $y$ d\'une chaufferie, en kW, pour cinq températures extérieures $x$, en °C :<br/><br/>(−2 ; 98), (2 ; 82), (5 ; 66), (10 ; 43), (15 ; 21).<br/><br/>Déterminer la droite d\'ajustement, puis estimer la puissance pour −7 °C.',
      steps: [
        'Moyennes :$$\\begin{aligned} \\bar{x} &= \\dfrac{-2 + 2 + 5 + 10 + 15}{5} = 6 \\\\[8pt] \\bar{y} &= \\dfrac{98 + 82 + 66 + 43 + 21}{5} = 62 \\end{aligned}$$',
        'Moyenne des produits et des carrés :$$\\begin{aligned} \\overline{xy} &= \\dfrac{-196 + 164 + 330 + 430 + 315}{5} \\\\[8pt] \\overline{xy} &= 208{,}6 \\\\[8pt] \\overline{x^2} &= \\dfrac{4 + 4 + 25 + 100 + 225}{5} = 71{,}6 \\end{aligned}$$',
        'Covariance et variance :$$\\begin{aligned} \\text{cov}(x, y) &= 208{,}6 - 6 \\times 62 = -163{,}4 \\\\[8pt] V(x) &= 71{,}6 - 6^2 = 35{,}6 \\end{aligned}$$',
        'Coefficients de la droite :$$\\begin{aligned} a &= \\dfrac{-163{,}4}{35{,}6} = -4{,}59 \\\\[8pt] b &= 62 - (-4{,}59) \\times 6 = 89{,}54 \\end{aligned}$$',
        'Estimation pour −7 °C :$$y = -4{,}59 \\times (-7) + 89{,}54 = 121{,}7\\ \\text{kW}$$'
      ],
      answer: 'La droite est $y = -4{,}59x + 89{,}54$, avec $r = -0{,}999$. Chaque degré de moins demande 4,59 kW de plus. Pour −7 °C, on prévoit environ 122 kW. C\'est une extrapolation, à utiliser avec prudence.'
    },
    piege: '<strong>Confondre corrélation et cause.</strong> En été, les ventes de glaces et les dépannages de climatiseurs augmentent ensemble. Les glaces ne cassent pas les climatiseurs : la chaleur explique les deux.<br/><br/>Avant de conclure, il faut chercher une raison physique, et se demander si une troisième grandeur agit sur les deux autres.',
    recap: [
      'La droite des moindres carrés passe toujours par le point moyen.',
      'La pente donne l\'effet d\'une unité de $x$ en plus. L\'ordonnée à l\'origine donne la valeur pour $x = 0$.',
      'Plus $r$ est proche de −1 ou de 1, meilleur est l\'alignement.',
      'Une corrélation n\'est pas une preuve de cause à effet.',
      'Loin des mesures, une prévision devient peu sûre.'
    ]
  },

  quiz: [
    {
      q: 'On trouve $r = 0{,}96$ entre les ventes de glaces d\'une ville et le nombre de dépannages de climatiseurs. Que peut-on conclure ?',
      options: [
        'Les ventes de glaces provoquent des pannes',
        'Les deux séries varient ensemble, sans prouver une cause',
        'Les deux séries n\'ont aucun lien, même indirect',
        '96 % des pannes sont dues aux ventes de glaces'
      ],
      answer: 1,
      correction: 'Un coefficient proche de 1 indique que les deux grandeurs évoluent ensemble. Ici, une troisième explique les deux : la chaleur. Le coefficient n\'est pas un pourcentage de cas expliqués par une cause.'
    },
    {
      q: 'Par quel point la droite des moindres carrés passe-t-elle toujours ?',
      options: ['L\'origine du repère', 'Le premier point mesuré', 'Le point moyen du nuage', 'Le point le plus haut'],
      answer: 2,
      correction: 'L\'ordonnée à l\'origine est calculée par $b = \\bar{y} - a\\bar{x}$ : la droite passe donc par le point moyen. Elle ne passe pas forcément par l\'un des points mesurés, ni par l\'origine.'
    },
    {
      q: 'On a $\\bar{x} = 2$, $\\bar{y} = 3$ et $\\overline{xy} = 7$. Que vaut la covariance ?',
      options: ['$1$', '$42$', '$2$', '$13$'],
      answer: 0,
      correction: 'On retire le produit des moyennes : $7 - 2 \\times 3 = 1$. Le résultat est positif : $x$ et $y$ augmentent ensemble. Ajouter le produit au lieu de le retirer donne 13.'
    },
    {
      q: 'Le coefficient de corrélation entre la température extérieure et la puissance de chauffage vaut −0,98. Comment l\'interpréter ?',
      options: [
        'Il n\'y a presque pas de liaison entre les deux',
        'La puissance augmente avec la température',
        'Le calcul est faux, car $r$ est toujours positif',
        'Les points sont proches d\'une droite qui descend'
      ],
      answer: 3,
      correction: 'La valeur est proche de −1 : l\'alignement est très bon. Le signe moins indique une pente négative : la puissance baisse quand il fait plus chaud. Une absence de liaison donnerait une valeur proche de 0.'
    },
    {
      q: 'La consommation mensuelle d\'un bâtiment, en MWh, est ajustée par $y = 0{,}04x + 2$, où $x$ est le nombre de degrés-jours du mois. Que représente la valeur 2 ?',
      options: [
        'La consommation d\'un mois sans besoin de chauffage',
        'La consommation ajoutée par chaque degré-jour',
        'La consommation moyenne des mois étudiés',
        'La part de la consommation due au chauffage'
      ],
      answer: 0,
      correction: 'Pour $x = 0$, il reste 2 MWh : c\'est le talon, par exemple l\'eau chaude sanitaire. L\'effet d\'un degré-jour est la pente, 0,04 MWh.'
    },
    {
      q: 'Des mesures ont été faites entre 0 et 15 °C. Pour quelle température la prévision par la droite est-elle la moins sûre ?',
      options: ['3 °C', '8 °C', '−12 °C', '14 °C'],
      answer: 2,
      correction: 'La température de −12 °C est loin des mesures : c\'est une extrapolation. La machine peut atteindre sa puissance maximale, et la droite ne serait plus valable. Les trois autres valeurs sont entre les mesures.'
    },
    {
      q: 'On a $\\text{cov}(x, y) = 6$, $V(x) = 4$, $\\bar{x} = 3$ et $\\bar{y} = 8$. Quelle est l\'équation de la droite d\'ajustement ?',
      options: ['$y = 1{,}5x + 8$', '$y = 1{,}5x + 3{,}5$', '$y = 0{,}67x + 6$', '$y = 3{,}5x + 1{,}5$'],
      answer: 1,
      correction: 'La pente vaut $\\dfrac{6}{4} = 1{,}5$ et l\'ordonnée à l\'origine $8 - 1{,}5 \\times 3 = 3{,}5$. Prendre $b = \\bar{y}$ donne 8, et inverser le quotient donne une pente de 0,67.'
    },
    {
      q: 'Pour le refroidissement d\'un ballon, le nuage de points est nettement courbe. Que faut-il faire ?',
      options: [
        'Tracer quand même une droite, car $r$ corrigera l\'écart',
        'Supprimer les points qui s\'éloignent de la droite',
        'Échanger les deux axes pour redresser le nuage',
        'Changer de variable pour obtenir des points alignés'
      ],
      answer: 3,
      correction: 'Une exponentielle devient une droite quand on prend le logarithme de l\'écart de température. Échanger les axes garde une courbe, et supprimer des mesures justes fausse l\'étude.'
    }
  ],

  exercices: [
    {
      titre: 'Pente d\'une droite d\'ajustement',
      source: null,
      generate() {
        const c = pick([
          { t: 'la perte de charge d\'un filtre de CTA, en Pa ($y$), selon le nombre de semaines d\'utilisation ($x$)', x: [9, 14], y: [110, 170], v: [30, 50], a: [4, 9], u: 'Pa par semaine', s: 1 },
          { t: 'la puissance de chauffage d\'un lycée, en kW ($y$), selon la température extérieure, en °C ($x$)', x: [5, 9], y: [90, 160], v: [20, 40], a: [6, 11], u: 'kW par °C', s: -1 },
          { t: 'la puissance d\'un groupe froid, en kW ($y$), selon la température extérieure, en °C ($x$)', x: [24, 29], y: [40, 70], v: [10, 20], a: [2, 4], u: 'kW par °C', s: 1 }
        ]);
        let xm, ym, v, cov, a, pieges;
        do {
          xm = rand(c.x[0], c.x[1]); ym = rand(c.y[0], c.y[1]); v = randFloat(c.v[0], c.v[1], 1);
          cov = parseFloat((c.s * v * randFloat(c.a[0], c.a[1], 2)).toFixed(1));
          a = parseFloat((cov / v).toFixed(2));
          pieges = [v / cov, cov / Math.sqrt(v), ym / xm, -a];
        } while (pieges.some(p => Math.abs(p - a) < 0.1));
        return {
          statement: `Un technicien étudie ${c.t}. Son tableur donne une moyenne de ${xm} pour $x$ et de ${ym} pour $y$, une variance de $x$ égale à ${nb(v, 1)} et une covariance égale à ${nb(cov, 1).replace('-', '−')}. Les points sont presque alignés.<br/><br/>Il veut chiffrer l'effet d'une unité de $x$ en plus.<br/><br/><strong>Quelle est la pente de la droite des moindres carrés, en ${c.u}, arrondie au centième ?</strong>`,
          answer: a, tolerance: 0.02, unit: c.u,
          pieges,
          hint: 'La pente est un quotient. Au numérateur, le nombre qui décrit la variation commune ; au dénominateur, la dispersion de la grandeur connue.',
          solution: [
            'Formule de la pente :$$a = \\dfrac{\\text{cov}(x, y)}{V(x)}$$',
            `Calcul :$$\\begin{aligned} a &= \\dfrac{${fr(cov, 1)}}{${fr(v, 1)}} \\\\[8pt] a &= ${fr(a, 2)} \\end{aligned}$$`,
            `Le signe ${a < 0 ? 'moins' : 'plus'} est logique : $y$ ${a < 0 ? 'diminue' : 'augmente'} quand $x$ augmente. Les moyennes ne servent ici que pour l'ordonnée à l'origine.`
          ]
        };
      }
    },
    {
      titre: 'Prévoir avec le point moyen',
      source: null,
      generate() {
        const c = pick([
          { t: 'la consommation mensuelle d\'une école, en MWh, selon les degrés-jours du mois', a: [0.03, 0.06, 3], x: [240, 300], y: [14, 20], p: [380, 440], u: 'MWh', q: 'un mois à', w: 'degrés-jours', d: 1 },
          { t: 'la perte de charge d\'un filtre, en Pa, selon le nombre de semaines d\'utilisation', a: [4, 8, 1], x: [8, 11], y: [110, 140], p: [16, 20], u: 'Pa', q: 'un filtre utilisé pendant', w: 'semaines', d: 1 }
        ]);
        let a, xm, ym, x, b, y, pieges;
        do {
          a = randFloat(c.a[0], c.a[1], c.a[2]); xm = rand(c.x[0], c.x[1]); ym = rand(c.y[0], c.y[1]); x = rand(c.p[0], c.p[1]);
          b = parseFloat((ym - a * xm).toFixed(2)); y = parseFloat((a * x + b).toFixed(c.d));
          pieges = [a * x, a * x + ym, ym * x / xm];
        } while (b < 0.5 || pieges.some(p => Math.abs(p - y) < 0.3));
        return {
          statement: `Un gestionnaire suit ${c.t}. Le nuage de points a pour point moyen (${xm} ; ${ym}). La droite des moindres carrés a une pente de ${nb(a, c.a[2])}.<br/><br/>Il veut une prévision pour ${c.q} ${x} ${c.w}, une valeur comprise entre ses mesures.<br/><br/><strong>Quelle valeur la droite prévoit-elle, en ${c.u}, arrondie au dixième ?</strong>`,
          answer: y, tolerance: 0.1, unit: c.u,
          pieges,
          hint: 'Il manque l\'ordonnée à l\'origine. Utilise une propriété : la droite passe par le point moyen.',
          solution: [
            `Ordonnée à l'origine :$$\\begin{aligned} b &= \\bar{y} - a\\,\\bar{x} \\\\[8pt] b &= ${ym} - ${fr(a, c.a[2])} \\times ${xm} = ${fr(b, 2)} \\end{aligned}$$`,
            `Prévision :$$\\begin{aligned} y &= ${fr(a, c.a[2])} \\times ${x} + ${b < 0 ? '(' + fr(b, 2) + ')' : fr(b, 2)} \\\\[8pt] y &= ${fr(y, 1)}\\ \\text{${c.u}} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Ajuster une droite avec la calculatrice',
      source: null,
      generate() {
        const c = pick([
          { t: 'la perte de charge d\'un filtre de CTA, en Pa, à la mise en service puis toutes les 5 semaines', x: [0, 5, 10, 15, 20], xn: 'nombre de semaines', b: [70, 95], a: [4, 7], n: 6, u: 'Pa par semaine' },
          { t: 'la consommation électrique d\'un entrepôt frigorifique, en kWh par jour, pour cinq températures extérieures', x: [10, 15, 20, 25, 30], xn: 'température extérieure, en °C', b: [300, 500], a: [12, 22], n: 14, u: 'kWh par jour et par °C' }
        ]);
        let y, a, pieges;
        do {
          const a0 = randFloat(c.a[0], c.a[1], 1), b0 = rand(c.b[0], c.b[1]);
          y = c.x.map(v => Math.round(b0 + a0 * v + rand(-c.n, c.n)));
          const xm = c.x.reduce((p, q) => p + q) / 5, ym = y.reduce((p, q) => p + q) / 5;
          const sxy = c.x.reduce((p, v, i) => p + (v - xm) * (y[i] - ym), 0), sx = c.x.reduce((p, v) => p + (v - xm) ** 2, 0);
          a = parseFloat((sxy / sx).toFixed(2));
          c.xm = xm; c.ym = ym; c.cov = sxy / 5; c.v = sx / 5;
          pieges = [(y[4] - y[0]) / (c.x[4] - c.x[0]), sx / sxy, ym / xm];
        } while (pieges.some(p => Math.abs(p - a) < 0.04));
        return {
          statement: `Une technicienne relève ${c.t}. En abscisse, le ${c.xn.startsWith('n') ? '' : 'relevé de '}${c.xn} : ${c.x.join(' ; ')}. En ordonnée, dans le même ordre : ${y.join(' ; ')}.<br/><br/>Elle veut résumer ces mesures par la droite des moindres carrés, calculée avec les cinq points.<br/><br/><strong>Quelle est la pente de cette droite, en ${c.u}, arrondie au centième ?</strong>`,
          answer: a, tolerance: 0.015, unit: c.u,
          pieges,
          hint: 'Entre les deux listes dans la calculatrice et demande une régression linéaire. La pente entre le premier et le dernier point ne suffit pas : elle ignore les trois autres.',
          solution: [
            `Point moyen :$$\\bar{x} = ${fr(c.xm)} \\qquad \\bar{y} = ${fr(c.ym, 1)}$$`,
            `Covariance et variance :$$\\text{cov}(x, y) = ${fr(c.cov, 1)} \\qquad V(x) = ${fr(c.v)}$$`,
            `Pente :$$a = \\dfrac{${fr(c.cov, 1)}}{${fr(c.v)}} = ${fr(a, 2)}$$La calculatrice donne directement cette valeur.`
          ]
        };
      }
    },
    {
      titre: 'Un nuage courbe : le refroidissement d\'une bâche',
      type: 'libre', source: null,
      enonce: 'Une bâche d\'eau chaude mal isolée refroidit dans un local à 20 °C. On relève sa température $\\theta$ toutes les heures, de $t = 0$ à $t = 4$ h : 60,0 ; 52,7 ; 46,8 ; 42,0 et 38,0 °C.<br/><br/>Le nuage de points est courbe. On pose donc $z = \\ln(\\theta - 20)$.<br/><br/><strong>1. Calcule les cinq valeurs de $z$, arrondies au millième.<br/>2. Donne la droite des moindres carrés de $z$ en fonction de $t$.<br/>3. Déduis-en une expression de $\\theta$ en fonction de $t$.<br/>4. Estime la température après 6 heures. Est-ce une interpolation ?</strong>',
      correction: [
        '<strong>1.</strong> On calcule d\'abord $\\theta - 20$ : 40 ; 32,7 ; 26,8 ; 22 ; 18. Les logarithmes sont :<br/><br/>3,689 ; 3,487 ; 3,288 ; 3,091 ; 2,890.<br/><br/>Ils baissent d\'environ 0,2 à chaque heure : les points sont alignés.',
        '<strong>2.</strong> La calculatrice donne :$$z = -0{,}199t + 3{,}688$$',
        '<strong>3.</strong> On revient à la température avec l\'exponentielle :$$\\begin{aligned} \\theta - 20 &= e^{-0{,}199t + 3{,}688} \\\\[8pt] \\theta - 20 &= e^{3{,}688} \\times e^{-0{,}199t} \\\\[8pt] \\theta &= 20 + 40e^{-0{,}199t} \\end{aligned}$$',
        '<strong>4.</strong> Pour $t = 6$ :$$\\theta = 20 + 40e^{-1{,}194} = 32{,}1\\ \\text{°C}$$C\'est une extrapolation, car les mesures s\'arrêtent à 4 h. Elle reste raisonnable : la loi exponentielle a un sens physique.'
      ]
    },
    {
      titre: 'La consommation à vide d\'une chaudière',
      type: 'libre', source: null,
      enonce: 'Lors de la mise au point d\'une chaudière à gaz, on mesure le débit de gaz $y$, en m³/h, pour cinq puissances utiles $x$, en kW :<br/><br/>(20 ; 2,6), (40 ; 4,6), (60 ; 6,9), (80 ; 8,7), (100 ; 11,0).<br/><br/>Un stagiaire propose de tracer une droite qui passe par l\'origine, « puisqu\'une puissance nulle ne consomme rien ».<br/><br/><strong>1. Calcule le point moyen. Est-ce l\'un des points mesurés ?<br/>2. Donne la droite des moindres carrés.<br/>3. Que répondre au stagiaire ?</strong>',
      correction: [
        '<strong>1.</strong> Moyennes :$$\\begin{aligned} \\bar{x} &= \\dfrac{300}{5} = 60 \\\\[8pt] \\bar{y} &= \\dfrac{33{,}8}{5} = 6{,}76 \\end{aligned}$$Le point moyen est (60 ; 6,76). Il est proche de la troisième mesure, (60 ; 6,9), mais ce n\'est pas elle.',
        '<strong>2.</strong> La calculatrice donne une pente de 0,1045. L\'ordonnée à l\'origine vaut :$$b = 6{,}76 - 0{,}1045 \\times 60 = 0{,}49$$La droite est donc $y = 0{,}1045x + 0{,}49$.',
        '<strong>3.</strong> La droite ne passe pas par l\'origine. Le modèle prévoit encore 0,49 m³/h de gaz pour une puissance utile nulle. Cela correspond aux pertes de la chaudière quand elle reste chaude sans chauffer le bâtiment.<br/><br/>Cette valeur est une extrapolation : une mesure à très faible puissance permettrait de la confirmer.'
      ]
    }
  ],

  probleme: {
    context: 'Une résidence est chauffée au gaz, qui produit aussi l\'eau chaude sanitaire. Pour cinq mois, l\'exploitant relève les degrés-jours $x$ et la consommation $y$, en MWh :<br/><br/>(100 ; 6,2), (200 ; 10,2), (300 ; 13,9), (400 ; 18,3), (500 ; 22,0).<br/><br/>Les degrés-jours mesurent le froid d\'un mois : plus il fait froid, plus ils sont nombreux. L\'exploitant veut une référence pour détecter les dérives.',
    tasks: [
      'Calculer le point moyen, la covariance et la variance de $x$. On donne $\\overline{xy} = 5\\,030$ et $\\overline{x^2} = 110\\,000$.',
      'Déterminer la droite des moindres carrés $y = ax + b$. Arrondir $a$ à quatre décimales et $b$ au centième.',
      'Que représentent $a$ et $b$ pour l\'exploitant ?',
      'Le mois suivant compte 450 degrés-jours et la consommation atteint 24 MWh. Comparer avec la prévision et conclure.'
    ],
    solutions: [
      'Point moyen :$$\\begin{aligned} \\bar{x} &= \\dfrac{1500}{5} = 300 \\\\[8pt] \\bar{y} &= \\dfrac{70{,}6}{5} = 14{,}12 \\end{aligned}$$Covariance et variance :$$\\begin{aligned} \\text{cov}(x, y) &= 5030 - 300 \\times 14{,}12 = 794 \\\\[8pt] V(x) &= 110000 - 300^2 = 20000 \\end{aligned}$$',
      'Coefficients :$$\\begin{aligned} a &= \\dfrac{794}{20000} = 0{,}0397 \\\\[8pt] b &= 14{,}12 - 0{,}0397 \\times 300 = 2{,}21 \\end{aligned}$$La droite est $y = 0{,}0397x + 2{,}21$.',
      'Chaque degré-jour demande 0,0397 MWh de plus, soit 39,7 kWh. C\'est la part du chauffage.<br/><br/>Pour un mois sans chauffage, il reste 2,21 MWh : c\'est surtout l\'eau chaude sanitaire.',
      'Prévision :$$y = 0{,}0397 \\times 450 + 2{,}21 = 20{,}075\\ \\text{MWh}$$soit environ 20,1 MWh. Écart :$$\\dfrac{24 - 20{,}075}{20{,}075} = 0{,}196$$La consommation dépasse la prévision d\'environ 20 %. La valeur 450 est entre les mesures : la prévision est fiable.'
    ],
    finalAnswer: 'La consommation dépasse la référence de 3,9 MWh, soit environ 20 %. Les autres mois étaient très proches de la droite : cet écart signale sans doute une dérive, par exemple un réglage de température modifié ou un ralenti de nuit désactivé. Il faut une visite.'
  }
});
