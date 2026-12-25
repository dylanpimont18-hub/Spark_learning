/* =========================================================
   Spark Learning – data/bts-prep/bts-prep-fonctions.js
   Remise à niveau : fonctions usuelles et lecture graphique
   ========================================================= */

window.MODULES.push({
  id: 'bts-prep-fonctions',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Fonctions et lecture graphique',
  subtitle: 'Affine, carré, inverse, racine : reconnaître une courbe et la lire',
  keywords: ['Fonction', 'Fonction affine', 'Pente', 'Ordonnée à l\'origine', 'Parabole', 'Lecture graphique', 'Point de fonctionnement'],

  cours: {
    intro: 'Quand il fait plus froid dehors, un bâtiment demande plus de chauffage. Quand on demande plus de débit à une pompe, elle fournit moins de hauteur.<br/><br/>Dans les deux cas, une grandeur dépend d\'une autre. Une courbe montre ce lien d\'un seul coup d\'œil, à condition de savoir la lire.',
    principe: 'Une <strong>fonction</strong> associe à chaque valeur de $x$ une seule valeur de $y$, notée $f(x)$. Quatre formes reviennent très souvent dans le métier.<br/><br/><strong>Affine : une droite.</strong> $y$ varie toujours du même nombre quand $x$ augmente de 1. Exemple : une facture avec un abonnement et un prix par kWh.<br/><br/><strong>Carré : une courbe qui monte de plus en plus vite.</strong> Si $x$ double, $y$ est multiplié par 4. Exemple : les pertes de charge d\'un réseau selon le débit.<br/><br/><strong>Inverse : une courbe qui descend sans atteindre zéro.</strong> Si $x$ double, $y$ est divisé par 2. Exemple : le temps de remplissage d\'une cuve selon le débit.<br/><br/><strong>Racine : une courbe qui monte de moins en moins vite.</strong> Si $x$ est multiplié par 4, $y$ double seulement. Exemple : le débit à travers une vanne selon la différence de pression.',
    diagram: {
      title: 'Quatre formes à reconnaître',
      svg: `
        <svg viewBox="0 0 360 268" role="img" aria-labelledby="pfo-t pfo-d">
          <title id="pfo-t">Allure des fonctions affine, carré, inverse et racine</title>
          <desc id="pfo-d">Quatre petits graphiques. La fonction affine est une droite. La fonction carré monte de plus en plus vite. La fonction inverse descend et se rapproche de l'axe horizontal. La fonction racine monte de moins en moins vite.</desc>
          <text class="texte" x="16" y="18" font-size="13">Affine : y = ax + b</text>
          <path class="axe" d="M24 30V116H166"/>
          <path class="trait" d="M24 98L160 40"/>
          <text class="texte" x="196" y="18" font-size="13">Carré : y = k × x²</text>
          <path class="axe" d="M204 30V116H346"/>
          <path class="trait" d="M204 116L209.3 115.9L214.5 115.4L219.8 114.8L225 113.8L230.3 112.6L235.5 111L240.8 109.2L246 107.2L251.3 104.8L256.5 102.2L261.8 99.3L267 96.2L272.3 92.7L277.5 89L282.8 85L288 80.7L293.3 76.2L298.5 71.3L303.8 66.2L309 60.9L314.3 55.2L319.5 49.3L324.8 43.1L330 36.6"/>
          <text class="texte" x="16" y="154" font-size="13">Inverse : y = k / x</text>
          <path class="axe" d="M24 166V252H166"/>
          <path class="trait" d="M37.5 176.4L41.2 192.7L44.9 203.2L48.6 210.6L52.3 216L56 220.1L59.7 223.4L63.4 226.1L67.1 228.3L70.8 230.2L74.5 231.8L78.2 233.2L81.9 234.4L85.6 235.5L89.3 236.4L93 237.2L96.8 238L100.5 238.7L104.2 239.3L107.9 239.8L111.6 240.4L115.3 240.8L119 241.3L122.7 241.7L126.4 242L130.1 242.4L133.8 242.7L137.5 243L141.2 243.3L144.9 243.6L148.6 243.8L152.3 244L156 244.3"/>
          <text class="texte" x="196" y="154" font-size="13">Racine : y = k × √x</text>
          <path class="axe" d="M204 166V252H346"/>
          <path class="trait" d="M204 252L204.2 248.8L204.9 245.7L206.1 242.6L207.7 239.4L209.7 236.3L212.3 233.1L215.3 229.9L218.7 226.8L222.6 223.7L227 220.5L231.8 217.3L237.1 214.2L242.8 211.1L249 207.9L255.7 204.8L262.8 201.6L270.4 198.4L278.4 195.3L286.9 192.2L295.9 189L305.3 185.8L315.2 182.7L325.5 179.6L336.3 176.4"/>
        </svg>`,
      caption: 'La forme de la courbe donne déjà une idée de la formule.'
    },
    definitions: [
      { term: 'Image', def: 'Valeur de $y$ obtenue à partir d\'une valeur de $x$. Avec $f(x) = 2x + 1$, l\'image de 3 est 7.' },
      { term: 'Antécédent', def: 'Valeur de $x$ qui donne un $y$ connu. Avec $f(x) = 2x + 1$, l\'antécédent de 7 est 3. On le trouve en résolvant une équation.' },
      { term: 'Fonction affine', def: 'Fonction de la forme $f(x) = a \\times x + b$. Sa courbe est une droite.' },
      { term: 'Pente', def: 'Nombre $a$ d\'une fonction affine : variation de $y$ quand $x$ augmente de 1. Positive, la droite monte. Négative, elle descend. Son unité est celle de $y$ divisée par celle de $x$.' },
      { term: 'Ordonnée à l\'origine', def: 'Nombre $b$ d\'une fonction affine : valeur de $y$ quand $x = 0$.' },
      { term: 'Parabole', def: 'Courbe d\'une fonction du second degré. Elle a un sommet, qui est son point le plus haut ou le plus bas.' },
      { term: 'Point de fonctionnement', def: 'Point où la courbe d\'une machine coupe celle de l\'installation. Pour une pompe et un réseau, il donne le débit et la hauteur réels.' }
    ],
    formulas: [
      { tex: 'f(x) = a \\times x + b', legende: 'Fonction affine.<br/>$a$ : pente<br/>$b$ : ordonnée à l\'origine, égale à $f(0)$' },
      { tex: 'a = \\dfrac{y_2 - y_1}{x_2 - x_1}', legende: 'Pente de la droite qui passe par les points $(x_1\\,;\\,y_1)$ et $(x_2\\,;\\,y_2)$. On garde le même ordre en haut et en bas.' },
      { tex: 'f(x) = k \\times x^2', legende: 'Fonction carré. Le quotient $\\dfrac{y}{x^2}$ est constant.' },
      { tex: 'f(x) = \\dfrac{k}{x}', legende: 'Fonction inverse, avec $x$ non nul. Le produit $x \\times y$ est constant.' },
      { tex: 'x_s = -\\dfrac{b}{2 \\times a}', legende: 'Abscisse du sommet de la parabole $y = a \\times x^2 + b \\times x + c$. Si $a$ est négatif, le sommet est un maximum.' }
    ],
    method: {
      title: 'Lire un graphique technique',
      steps: [
        'Lire le nom et l\'unité de chaque axe.',
        'Trouver la valeur d\'une petite division sur chaque axe.',
        'Pour une image : partir de la valeur sur l\'axe horizontal, monter jusqu\'à la courbe, puis aller lire sur l\'axe vertical.',
        'Pour un antécédent : faire le chemin inverse, en partant de l\'axe vertical.',
        'Pour un point de fonctionnement : lire les deux coordonnées du croisement des courbes.',
        'Donner le résultat avec son unité et une précision raisonnable.'
      ]
    },
    example: {
      statement: 'Une pompe fournit la hauteur $H_p = 24 - q^2$. Le réseau de chauffage demande $H_r = 0{,}5 \\times q^2$. Les hauteurs sont en mètres et le débit $q$ en m³/h. Trouver le point de fonctionnement.',
      steps: [
        'Au point de fonctionnement, les deux hauteurs sont égales :$$24 - q^2 = 0{,}5 \\times q^2$$',
        'On regroupe les $q^2$ :$$\\begin{aligned} 24 &= 1{,}5 \\times q^2 \\\\[4pt] q^2 &= \\dfrac{24}{1{,}5} = 16 \\\\[8pt] q &= 4\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
        'On calcule la hauteur avec chaque formule :$$\\begin{aligned} H_p &= 24 - 16 = 8\\ \\text{m} \\\\[4pt] H_r &= 0{,}5 \\times 16 = 8\\ \\text{m} \\end{aligned}$$Les deux valeurs sont égales : le calcul est juste.'
      ],
      answer: 'Le point de fonctionnement est à 4 m³/h et 8 m. Sur un graphique, c\'est le croisement des deux courbes.'
    },
    piege: '<strong>Confondre la pente et l\'ordonnée à l\'origine.</strong> Dans $f(x) = 3x + 5$, la pente est 3 : c\'est le nombre qui multiplie $x$. L\'ordonnée à l\'origine est 5.<br/><br/><strong>Oublier le signe de la pente.</strong> Dans $f(x) = 20 - 5x$, la pente est $-5$ : la droite descend.<br/><br/><strong>Croire que tout ce qui descend est une droite.</strong> Une fonction inverse descend aussi, mais de moins en moins vite. Pour trancher, compare les écarts ou calcule les produits $x \\times y$.',
    recap: [
      'Une droite a pour formule $y = ax + b$ : $a$ est la pente, $b$ la valeur en $x = 0$.',
      'Si $x$ double, un carré est multiplié par 4 et un inverse est divisé par 2.',
      'On lit toujours les axes, les unités et la valeur d\'une division avant la courbe.',
      'Le croisement de deux courbes se calcule en égalant leurs deux formules.'
    ]
  },

  quiz: [
    {
      q: 'Le coût annuel d\'un contrat est $C = 0{,}20 \\times E + 150$, avec $C$ en euros et $E$ en kWh. Que représente 150 ?',
      options: [
        'Le prix d\'un kilowattheure',
        'La part fixe, payée même sans consommer',
        'Le coût total pour une année moyenne',
        'La consommation minimale du contrat'
      ],
      answer: 1,
      correction: 'C\'est l\'ordonnée à l\'origine : la valeur de $C$ quand $E = 0$, donc l\'abonnement. Le prix d\'un kilowattheure est la pente, 0,20 € par kWh.'
    },
    {
      q: 'Une droite passe par les points $(1\\,;\\,3)$ et $(4\\,;\\,9)$. Quelle est sa pente ?',
      options: ['0,5', '3', '6', '2'],
      answer: 3,
      correction: '$$a = \\dfrac{9 - 3}{4 - 1} = \\dfrac{6}{3} = 2$$La valeur 6 est seulement la variation de $y$, et 0,5 est la fraction renversée.'
    },
    {
      q: 'Les déperditions d\'un atelier sont $P = -0{,}8 \\times \\theta + 40$, avec $P$ en kW et $\\theta$ en °C. Que valent-elles pour 5 °C dehors ?',
      options: ['36 kW', '44 kW', '39,2 kW', '196 kW'],
      answer: 0,
      correction: '$P = -0{,}8 \\times 5 + 40 = -4 + 40 = 36$ kW. Oublier le signe moins donne 44 kW, alors que le besoin de chauffage baisse quand il fait moins froid.'
    },
    {
      q: 'Les pertes de charge d\'un réseau sont proportionnelles au carré du débit. Le débit double. Que deviennent-elles ?',
      options: [
        'Elles doublent',
        'Elles sont divisées par 2',
        'Elles sont multipliées par 4',
        'Elles augmentent de 4 kPa'
      ],
      answer: 2,
      correction: 'Si $q$ est multiplié par 2, $q^2$ est multiplié par $2^2 = 4$. Elles doubleraient si elles étaient proportionnelles au débit.'
    },
    {
      q: 'Le temps de remplissage d\'une bâche est $t = \\dfrac{12}{q}$, avec $t$ en heures et $q$ en m³/h. Quelle est l\'allure de la courbe ?',
      options: [
        'Une droite qui descend jusqu\'à zéro',
        'Une droite qui monte depuis zéro',
        'Une parabole avec un point le plus haut',
        'Une courbe qui descend sans atteindre zéro'
      ],
      answer: 3,
      correction: 'C\'est une fonction inverse : le temps diminue quand le débit augmente, de moins en moins vite. Il ne devient jamais nul, car il faut toujours un peu de temps pour remplir la bâche.'
    },
    {
      q: 'La hauteur d\'eau d\'une cuve que l\'on vide est $h = 12 - 3t$, avec $h$ en décimètres et $t$ en heures. Quand la cuve est-elle vide ?',
      options: ['Au bout de 9 h', 'Au bout de 4 h', 'Au bout de 3 h', 'Au bout de 12 h'],
      answer: 1,
      correction: 'La cuve est vide quand $h = 0$ : $12 - 3t = 0$, donc $t = \\dfrac{12}{3} = 4$ h. Soustraire 3 de 12 donne 9, mais 3 multiplie $t$.'
    },
    {
      q: 'Pour analyser une eau de chauffage, on utilise la droite $A = 0{,}15 \\times c + 0{,}02$, où $c$ est une concentration en mg/L. On mesure $A = 0{,}62$. Que vaut $c$ ?',
      options: ['4 mg/L', '4,3 mg/L', '0,11 mg/L', '4,1 mg/L'],
      answer: 0,
      correction: 'On cherche un antécédent : $0{,}15 \\times c = 0{,}62 - 0{,}02 = 0{,}60$, donc $c = 4$ mg/L. Ajouter 0,02 au lieu de le soustraire donne 4,3, et l\'oublier donne 4,1.'
    },
    {
      q: 'Pour quelle valeur de $x$ la fonction $f(x) = -2x^2 + 8x$ est-elle la plus grande ?',
      options: ['$x = -2$', '$x = 8$', '$x = 2$', '$x = 4$'],
      answer: 2,
      correction: '$$x_s = -\\dfrac{8}{2 \\times (-2)} = 2$$Le maximum vaut $f(2) = -8 + 16 = 8$. Pour $x = 4$, la fonction est nulle : c\'est un point où la courbe coupe l\'axe.'
    },
    {
      q: 'Où se croisent les droites $y = 3x + 1$ et $y = x + 5$ ?',
      options: ['$(4\\,;\\,13)$', '$(2\\,;\\,7)$', '$(1\\,;\\,4)$', '$(3\\,;\\,8)$'],
      answer: 1,
      correction: 'On égale les deux formules : $3x + 1 = x + 5$, donc $2x = 4$ et $x = 2$. On trouve $y = 7$ avec les deux droites. Le point $(1\\,;\\,4)$ est seulement sur la première.'
    },
    {
      q: 'Sur l\'axe vertical d\'un graphique, il y a 5 petites divisions entre 40 et 60 kPa. La courbe passe 1 division au-dessus de 40. Quelle valeur lit-on ?',
      options: ['41 kPa', '45 kPa', '50 kPa', '44 kPa'],
      answer: 3,
      correction: 'Les 5 divisions couvrent 20 kPa : une division vaut $\\dfrac{20}{5} = 4$ kPa. On lit donc 44 kPa. Une division ne vaut pas toujours 1 : il faut la calculer.'
    },
    {
      q: 'Le débit à travers une vanne ouverte est proportionnel à la racine carrée de la différence de pression. Celle-ci est multipliée par 4. Que devient le débit ?',
      options: ['Il est doublé', 'Il est multiplié par 4', 'Il est multiplié par 16', 'Il est divisé par 2'],
      answer: 0,
      correction: '$\\sqrt{4} = 2$ : le débit double seulement. Pour multiplier le débit par 4, il faudrait multiplier la différence de pression par 16.'
    },
    {
      q: 'On trace la température d\'un ballon, en °C, selon le temps, en minutes. Quelle est l\'unité de la pente ?',
      options: ['°C', 'min', '°C/min', 'min/°C'],
      answer: 2,
      correction: 'La pente est une variation de $y$ divisée par une variation de $x$ : des °C divisés par des minutes. Elle indique de combien de degrés l\'eau chauffe en une minute.'
    },
    {
      q: 'La température d\'une eau qui refroidit suit $\\theta = 60 - 2t$ pendant les premières minutes. Quelle est la pente de cette droite ?',
      options: ['60', '−2', '2', '58'],
      answer: 1,
      correction: 'La pente est le nombre qui multiplie $t$, avec son signe : −2. La température baisse de 2 °C par minute. La valeur 60 est l\'ordonnée à l\'origine.'
    }
  ],

  exercices: [
    {
      titre: 'Puissance lue sur un compteur',
      source: null,
      generate() {
        const c = pick([
          { t: 'la chaufferie d\'une piscine', p: [40, 120] },
          { t: 'la chaufferie d\'un petit immeuble', p: [12, 45] },
          { t: 'les bureaux d\'une entreprise', p: [8, 30] }
        ]);
        const p = rand(c.p[0], c.p[1]), h1 = rand(6, 9), dt = rand(3, 9), h2 = h1 + dt, e1 = rand(1200, 8900), e2 = e1 + p * dt;
        return {
          statement: `Sofia relève deux fois le compteur d'énergie qui dessert ${c.t}. À ${h1} h, il affiche ${nb(e1)} kWh. À ${h2} h, il affiche ${nb(e2)} kWh.<br/><br/>Entre ces deux relevés, la puissance est restée constante. Sur un graphique de l'énergie selon l'heure, les points sont donc sur une droite, et la pente de cette droite est la puissance.<br/><br/><strong>Quelle est la pente de la droite, en kW ?</strong>`,
          answer: p, tolerance: 0.1, unit: 'kW',
          pieges: [e2 - e1, e2 / h2, dt / (e2 - e1), (e2 - e1) / h2],
          hint: 'La pente est la variation d\'énergie divisée par la durée entre les deux relevés.',
          solution: [
            'On prend les deux points du graphique, avec l\'heure en abscisse et l\'énergie en ordonnée.',
            `On applique la formule de la pente :$$\\begin{aligned} a &= \\dfrac{E_2 - E_1}{t_2 - t_1} \\\\[8pt] a &= \\dfrac{${e2} - ${e1}}{${h2} - ${h1}} \\\\[8pt] a &= \\dfrac{${e2 - e1}}{${dt}} = ${p}\\ \\text{kW} \\end{aligned}$$`,
            `Des kWh divisés par des heures donnent des kW. Le compteur avance de ${p} kWh par heure.`
          ]
        };
      }
    },
    {
      titre: 'Besoin de chauffage un matin d\'hiver',
      source: null,
      generate() {
        const c = pick([
          { t: 'd\'une salle des fêtes', a: [10, 18] },
          { t: 'd\'un gymnase', a: [18, 32] },
          { t: 'd\'une crèche', a: [4, 9] }
        ]);
        const a = rand(c.a[0], c.a[1]) / 10, tn = rand(17, 19), b = Math.round(10 * a * tn) / 10, x = rand(2, 9);
        const r = Math.round(10 * a * x) / 10, p = Math.round(10 * (r + b)) / 10;
        return {
          statement: `Le bureau d'études a modélisé le besoin de chauffage ${c.t} par une fonction affine : $P = -${fr(a, 1)} \\times \\theta + ${fr(b, 1)}$. La puissance $P$ est en kW et la température extérieure $\\theta$ en °C.<br/><br/>Demain matin, la météo annonce −${x} °C. Le gardien veut savoir si la chaudière sera assez puissante.<br/><br/><strong>Quelle puissance de chauffage faut-il pour −${x} °C, en kW, arrondie au dixième ?</strong>`,
          answer: p, tolerance: 0.1, unit: 'kW',
          pieges: [b - r, r, b],
          hint: `Remplace $\\theta$ par $-${x}$, avec des parenthèses. Quel est le signe du produit de deux nombres négatifs ?`,
          solution: [
            `On remplace $\\theta$ par $-${x}$ :$$P = -${fr(a, 1)} \\times (-${x}) + ${fr(b, 1)}$$`,
            `Le produit de deux nombres négatifs est positif :$$\\begin{aligned} P &= ${fr(r, 1)} + ${fr(b, 1)} \\\\[4pt] P &= ${fr(p, 1)}\\ \\text{kW} \\end{aligned}$$`,
            `Contrôle : à 0 °C, le besoin est de ${nb(b, 1)} kW. Il fait plus froid, donc le besoin est plus grand.`
          ]
        };
      }
    },
    {
      titre: 'Pertes de charge après une hausse de débit',
      source: null,
      generate() {
        const c = pick([
          { t: 'Un restaurant ajoute des tables, et sa gaine de soufflage', d: 'd\'air', q: [12, 30], m: 100, dp: [40, 120], u: 'Pa', w: 'le ventilateur' },
          { t: 'Une école ajoute une aile, et son réseau de chauffage', d: 'd\'eau', q: [4, 12], m: 1, dp: [10, 30], u: 'kPa', w: 'la pompe' }
        ]);
        const k = pick([1.1, 1.2, 1.25, 1.3, 1.4, 1.5]), q1 = 2 * rand(c.q[0] / 2, c.q[1] / 2) * c.m, q2 = parseFloat((q1 * k).toFixed(1));
        const dp = rand(c.dp[0], c.dp[1]), r = parseFloat((q2 / q1).toFixed(3)), a = parseFloat((dp * r * r).toFixed(1));
        const f = v => nb(v, Number.isInteger(v) ? 0 : 1), g = v => fr(v, Number.isInteger(v) ? 0 : 1);
        return {
          statement: `${c.t} doit transporter plus ${c.d}. Le débit passe de ${f(q1)} m³/h à ${f(q2)} m³/h. Avant les travaux, on mesurait ${dp} ${c.u} de pertes de charge.<br/><br/>Les pertes de charge sont proportionnelles au carré du débit. Hugo calcule leur nouvelle valeur pour savoir si ${c.w} suffira.<br/><br/><strong>Quelles seront les pertes de charge, en ${c.u}, arrondies au dixième ?</strong>`,
          answer: a, tolerance: Math.max(0.1, 0.006 * a), unit: c.u,
          pieges: [dp * r, dp / (r * r), 2 * dp * r, dp * Math.sqrt(r)],
          hint: 'Calcule d\'abord par combien le débit est multiplié. Les pertes de charge sont multipliées par le carré de ce nombre.',
          solution: [
            `Le débit est multiplié par :$$\\dfrac{${g(q2)}}{${g(q1)}} = ${fr(r, 2)}$$`,
            `Les pertes de charge sont multipliées par le carré de ce nombre :$$\\begin{aligned} \\Delta p &= ${dp} \\times ${fr(r, 2)}^2 \\\\[4pt] \\Delta p &\\approx ${fr(a, 1)}\\ \\text{${c.u}} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Débit réel d\'une pompe',
      source: null,
      generate() {
        const c = pick([
          { t: 'la chaufferie d\'un lycée', h: [12, 24], a: [2, 6], k: [8, 20] },
          { t: 'le plancher chauffant d\'une maison', h: [4, 8], a: [5, 12], k: [15, 30] },
          { t: 'le circuit d\'eau glacée d\'un hôpital', h: [16, 30], a: [1, 2], k: [3, 7] }
        ]);
        const h = rand(c.h[0], c.h[1]), a = rand(c.a[0], c.a[1]) / 10, k = rand(c.k[0], c.k[1]) / 10;
        const s = parseFloat((a + k).toFixed(1)), x = parseFloat((h / s).toFixed(2)), q = parseFloat(Math.sqrt(x).toFixed(1));
        return {
          statement: `Dans ${c.t}, la pompe fournit une hauteur $H_p = ${h} - ${fr(a, 1)} \\times q^2$. Le réseau est un circuit fermé et demande une hauteur $H_r = ${fr(k, 1)} \\times q^2$. Les hauteurs sont en mètres et le débit $q$ en m³/h.<br/><br/>Avant de régler l'installation, Jade veut connaître le débit au point de fonctionnement, là où les deux courbes se croisent.<br/><br/><strong>Quel est le débit au point de fonctionnement, en m³/h, arrondi au dixième ?</strong>`,
          answer: q, tolerance: 0.06, unit: 'm³/h',
          pieges: [Math.sqrt(h / k), x, Math.sqrt(h / (k - a)), Math.sqrt(h) / s].filter(z => Math.abs(z - q) > 0.12),
          hint: 'Au croisement, les deux hauteurs sont égales. Regroupe les $q^2$ du même côté.',
          solution: [
            `On égale les deux hauteurs :$$${h} - ${fr(a, 1)} \\times q^2 = ${fr(k, 1)} \\times q^2$$`,
            `On regroupe les $q^2$ :$$\\begin{aligned} ${h} &= ${fr(s, 1)} \\times q^2 \\\\[4pt] q^2 &= \\dfrac{${h}}{${fr(s, 1)}} \\approx ${fr(x, 2)} \\end{aligned}$$`,
            `On prend la racine carrée positive :$$q = \\sqrt{${fr(x, 2)}} \\approx ${fr(q, 1)}\\ \\text{m}^3\\text{/h}$$`
          ]
        };
      }
    },
    {
      titre: 'Lire la loi de chauffe d\'une chaudière',
      type: 'libre',
      source: null,
      enonce: 'Le régulateur d\'une chaudière choisit la température de départ de l\'eau selon la température extérieure. Le graphique donne sa loi de chauffe.<br/><br/>Attention : l\'axe vertical est tracé à −10 °C, et non à 0 °C.<br/><br/><strong>1. Quelle est la température de départ quand il fait 0 °C dehors ?<br/>2. Pour quelle température extérieure l\'eau part-elle à 40 °C ?<br/>3. Calcule la pente et explique ce qu\'elle signifie.<br/>4. Écris la formule de cette fonction, puis calcule la température de départ pour −6 °C.</strong>',
      figure: {
        svg: `
          <svg viewBox="0 0 360 262" role="img" aria-labelledby="pfol-t pfol-d">
            <title id="pfol-t">Loi de chauffe d'une chaudière</title>
            <desc id="pfol-d">Droite décroissante. La température extérieure est en abscisse, de −10 à 20 °C. La température de départ de l'eau est en ordonnée, de 20 à 70 °C. La droite passe par quatre points repérés, un tous les 10 degrés d'abscisse.</desc>
            <g opacity="0.250">
              <path class="axe" d="M50 30H320M50 48H320M50 66H320M50 84H320M50 102H320M50 120H320M50 138H320M50 156H320M50 174H320M50 192H320"/>
              <path class="axe" d="M95 30V210M140 30V210M185 30V210M230 30V210M275 30V210M320 30V210"/>
            </g>
            <path class="axe" d="M50 22V210H330"/>
            <path class="trait" d="M50 30L320 192"/>
            <circle class="point" cx="50" cy="30" r="4.500"/>
            <circle class="point" cx="140" cy="84" r="4.500"/>
            <circle class="point" cx="230" cy="138" r="4.500"/>
            <circle class="point" cx="320" cy="192" r="4.500"/>
            <text class="texte-doux" x="42" y="215" font-size="13" text-anchor="end">20</text>
            <text class="texte-doux" x="42" y="179" font-size="13" text-anchor="end">30</text>
            <text class="texte-doux" x="42" y="143" font-size="13" text-anchor="end">40</text>
            <text class="texte-doux" x="42" y="107" font-size="13" text-anchor="end">50</text>
            <text class="texte-doux" x="42" y="71" font-size="13" text-anchor="end">60</text>
            <text class="texte-doux" x="42" y="35" font-size="13" text-anchor="end">70</text>
            <text class="texte-doux" x="50" y="229" font-size="13" text-anchor="middle">−10</text>
            <text class="texte-doux" x="140" y="229" font-size="13" text-anchor="middle">0</text>
            <text class="texte-doux" x="230" y="229" font-size="13" text-anchor="middle">10</text>
            <text class="texte-doux" x="320" y="229" font-size="13" text-anchor="middle">20</text>
            <text class="texte-doux" x="8" y="13" font-size="13">Départ de l'eau (°C)</text>
            <text class="texte-doux" x="350" y="252" font-size="13" text-anchor="end">Température extérieure (°C)</text>
          </svg>`,
        caption: 'Chaque carreau vaut 5 °C sur les deux axes.'
      },
      correction: [
        '<strong>1.</strong> On part de 0 sur l\'axe horizontal, on monte jusqu\'à la droite, puis on lit à gauche. Le point est à mi-chemin entre 50 et 60 : la température de départ est de 55 °C.',
        '<strong>2.</strong> On part de 40 sur l\'axe vertical et on va jusqu\'à la droite. On lit 10 °C en dessous.',
        '<strong>3.</strong> On prend deux points faciles à lire, $(-10\\,;\\,70)$ et $(10\\,;\\,40)$ :$$a = \\dfrac{40 - 70}{10 - (-10)} = \\dfrac{-30}{20} = -1{,}5$$Quand la température extérieure augmente de 1 °C, l\'eau part 1,5 °C moins chaude.',
        '<strong>4.</strong> L\'ordonnée à l\'origine se lit à 0 °C : 55, et non 70. On note $T$ la température de départ :$$T = -1{,}5 \\times \\theta + 55$$Pour −6 °C :$$T = -1{,}5 \\times (-6) + 55 = 9 + 55 = 64\\ \\text{°C}$$'
      ]
    },
    {
      titre: 'Reconnaître une loi dans un tableau',
      type: 'libre',
      source: null,
      enonce: 'Trois séries de mesures ont été faites pendant une mise en service.<br/><br/>Série 1, temps de remplissage d\'une bâche :<br/>• débit (m³/h) : 1, 2, 3, 6<br/>• durée (h) : 12, 6, 4, 2<br/><br/>Série 2, pertes de charge d\'un réseau :<br/>• débit (m³/h) : 1, 2, 3, 6<br/>• pertes (kPa) : 2, 8, 18, 72<br/><br/>Série 3, coût d\'une location de groupe électrogène :<br/>• durée (jours) : 1, 2, 3, 6<br/>• coût (€) : 130, 180, 230, 380<br/><br/><strong>1. Pour chaque série, dis si la loi est affine, carré ou inverse. Justifie par un calcul.<br/>2. Écris les trois formules.<br/>3. Un collègue pense que la série 1 est affine, car la durée diminue quand le débit augmente. Que lui réponds-tu ?</strong>',
      correction: [
        '<strong>1.</strong> Série 1 : le produit est constant, donc la loi est inverse.$$1 \\times 12 = 2 \\times 6 = 3 \\times 4 = 6 \\times 2 = 12$$Série 2 : le quotient des pertes par le carré du débit est constant, donc c\'est une loi carré.$$\\dfrac{2}{1^2} = \\dfrac{8}{2^2} = \\dfrac{18}{3^2} = \\dfrac{72}{6^2} = 2$$Série 3 : la pente est constante, donc la loi est affine.$$\\dfrac{180 - 130}{2 - 1} = \\dfrac{230 - 180}{3 - 2} = \\dfrac{380 - 230}{6 - 3} = 50$$',
        '<strong>2.</strong> Série 1, avec la durée $t$ et le débit $q$ :$$t = \\dfrac{12}{q}$$Série 2 :$$\\Delta p = 2 \\times q^2$$Série 3, avec $n$ jours : la pente est 50, et $130 - 50 = 80$ donne l\'ordonnée à l\'origine.$$C = 50 \\times n + 80$$La location coûte 50 € par jour, plus 80 € de frais fixes.',
        '<strong>3.</strong> Une fonction qui diminue n\'est pas forcément affine. De 1 à 2 m³/h, la durée baisse de 6 h. De 2 à 3 m³/h, elle ne baisse que de 2 h. La pente change : les points ne sont pas sur une droite.'
      ]
    }
  ],

  probleme: {
    context: 'Une pompe de chauffage alimente deux circuits en parallèle : le circuit A dessert les bureaux et le circuit B l\'atelier. Les hauteurs sont en mètres et les débits en m³/h.<br/><br/>• Pompe : $H_p = 20 - 0{,}8 \\times q^2$<br/>• Circuit A : $H = 1{,}2 \\times q_A^2$<br/>• Circuit B : $H = 3 \\times q_B^2$<br/><br/>Quand les deux circuits sont ouverts, l\'ensemble du réseau suit la loi $H_r = 0{,}45 \\times q^2$. En parallèle, les deux circuits ont la même hauteur et leurs débits s\'ajoutent.',
    figure: {
      svg: `
        <svg viewBox="0 0 360 262" role="img" aria-labelledby="pfop-t pfop-d">
          <title id="pfop-t">Courbe de la pompe et courbes du réseau</title>
          <desc id="pfop-d">Le débit est en abscisse, de 0 à 5 m³/h, et la hauteur en ordonnée, de 0 à 20 m. La courbe de la pompe descend depuis 20 m. Deux courbes montent depuis zéro : celle du circuit A seul, la plus raide, et celle des deux circuits ouverts. Chacune coupe la courbe de la pompe en un point.</desc>
          <path class="axe" d="M44 24V214H350"/>
          <path class="axe" d="M40 169H44M40 124H44M40 79H44M40 34H44M102 214V218M160 214V218M218 214V218M276 214V218M334 214V218"/>
          <path class="trait" d="M44 34L56.1 34.3L68.2 35.3L80.3 36.8L92.3 39L104.4 41.8L116.5 45.3L128.6 49.3L140.7 54L152.8 59.3L164.8 65.3L176.9 71.8L189 79L201.1 86.8L213.2 95.3L225.3 104.3L237.3 114L249.4 124.3L261.5 135.3L273.6 146.8L285.7 159L297.8 171.8L309.8 185.2L321.9 199.3L334 214"/>
          <path class="trait-doux" d="M44 214L56.3 213.8L68.7 213.3L81 212.4L93.3 211.1L105.6 209.4L117.9 207.4L130.3 205L142.6 202.3L154.9 199.2L167.3 195.7L179.6 191.9L191.9 187.7L204.2 183.1L216.5 178.2L228.9 172.9L241.2 167.2L253.5 161.1L265.9 154.7L278.2 148L290.5 140.8L302.8 133.3L315.1 125.5L327.5 117.3L339.8 108.7"/>
          <path class="trait-doux" d="M44 214L53.7 213.7L63.3 212.8L73 211.3L82.7 209.2L92.3 206.5L102 203.2L111.7 199.3L121.3 194.8L131 189.7L140.7 184L150.3 177.7L160 170.8L169.7 163.3L179.3 155.2L189 146.5L198.7 137.2L208.3 127.3L218 116.8L227.7 105.7L237.3 94L247 81.7L256.7 68.8L266.3 55.3L276 41.2"/>
          <circle class="point" cx="227.400" cy="106" r="4.500"/>
          <circle class="point" cx="276" cy="149.200" r="4.500"/>
          <text class="texte" x="84" y="28" font-size="13">Pompe</text>
          <text class="texte-doux" x="204" y="38" font-size="13">A seul</text>
          <text class="texte-doux" x="222" y="200" font-size="13">A et B</text>
          <text class="texte-doux" x="36" y="218" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="36" y="174" font-size="13" text-anchor="end">5</text>
          <text class="texte-doux" x="36" y="129" font-size="13" text-anchor="end">10</text>
          <text class="texte-doux" x="36" y="84" font-size="13" text-anchor="end">15</text>
          <text class="texte-doux" x="36" y="39" font-size="13" text-anchor="end">20</text>
          <text class="texte-doux" x="102" y="233" font-size="13" text-anchor="middle">1</text>
          <text class="texte-doux" x="160" y="233" font-size="13" text-anchor="middle">2</text>
          <text class="texte-doux" x="218" y="233" font-size="13" text-anchor="middle">3</text>
          <text class="texte-doux" x="276" y="233" font-size="13" text-anchor="middle">4</text>
          <text class="texte-doux" x="334" y="233" font-size="13" text-anchor="middle">5</text>
          <text class="texte-doux" x="8" y="14" font-size="13">Hauteur (m)</text>
          <text class="texte-doux" x="350" y="254" font-size="13" text-anchor="end">Débit (m³/h)</text>
        </svg>`,
      caption: 'Fermer un circuit rend la courbe du réseau plus raide : le point de fonctionnement se déplace.'
    },
    tasks: [
      'Les deux circuits sont ouverts. Calculer $H_p$ et $H_r$ pour des débits de 2, 4 et 5 m³/h. En déduire le point de fonctionnement.',
      'Calculer alors le débit dans chaque circuit, puis vérifier leur somme.',
      'L\'atelier ferme et on isole le circuit B. Calculer le nouveau point de fonctionnement, puis le comparer au graphique.',
      'Que devient le débit dans les bureaux ? Quelle conséquence cela peut-il avoir ?'
    ],
    solutions: [
      'On calcule les deux hauteurs pour chaque débit :<br/>• pour 2 m³/h : $H_p = 20 - 0{,}8 \\times 4 = 16{,}8$ m et $H_r = 0{,}45 \\times 4 = 1{,}8$ m ;<br/>• pour 4 m³/h : $H_p = 20 - 0{,}8 \\times 16 = 7{,}2$ m et $H_r = 0{,}45 \\times 16 = 7{,}2$ m ;<br/>• pour 5 m³/h : $H_p = 20 - 0{,}8 \\times 25 = 0$ m et $H_r = 0{,}45 \\times 25 = 11{,}25$ m.<br/><br/>Les deux hauteurs sont égales pour 4 m³/h : le point de fonctionnement est à 4 m³/h et 7,2 m.',
      'Les deux circuits ont la même hauteur, 7,2 m :$$\\begin{aligned} q_A &= \\sqrt{\\dfrac{7{,}2}{1{,}2}} = \\sqrt{6} \\approx 2{,}45\\ \\text{m}^3\\text{/h} \\\\[8pt] q_B &= \\sqrt{\\dfrac{7{,}2}{3}} = \\sqrt{2{,}4} \\approx 1{,}55\\ \\text{m}^3\\text{/h} \\end{aligned}$$La somme vaut $2{,}45 + 1{,}55 = 4{,}00$ m³/h : on retrouve le débit de la pompe.',
      'Le réseau se réduit au circuit A :$$\\begin{aligned} 20 - 0{,}8 \\times q^2 &= 1{,}2 \\times q^2 \\\\[4pt] 20 &= 2 \\times q^2 \\\\[4pt] q &= \\sqrt{10} \\approx 3{,}16\\ \\text{m}^3\\text{/h} \\end{aligned}$$La hauteur vaut $1{,}2 \\times 10 = 12$ m. Sur le graphique, le croisement est bien un peu après 3 m³/h, vers 12 m.',
      'Le débit des bureaux passe de 2,45 à 3,16 m³/h :$$\\dfrac{3{,}16}{2{,}45} \\approx 1{,}29$$Il augmente de 29 % environ. Les radiateurs reçoivent trop d\'eau et le réseau peut devenir bruyant. Une pompe à vitesse variable peut réduire sa vitesse pour garder le bon débit.'
    ],
    finalAnswer: 'Deux circuits ouverts : 4 m³/h sous 7,2 m, soit 2,45 m³/h pour A et 1,55 m³/h pour B. Circuit A seul : 3,16 m³/h sous 12 m. Le débit des bureaux augmente de 29 %.'
  }
});
