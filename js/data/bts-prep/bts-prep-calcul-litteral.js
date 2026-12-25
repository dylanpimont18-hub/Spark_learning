/* =========================================================
   Spark Learning – data/bts-prep/bts-prep-calcul-litteral.js
   Remise à niveau : manipuler une formule et isoler une grandeur
   ========================================================= */

window.MODULES.push({
  id: 'bts-prep-calcul-litteral',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Calcul littéral',
  subtitle: 'Isoler une grandeur dans une formule technique',
  keywords: ['Calcul littéral', 'Isoler une grandeur', 'Formule', 'Opération inverse', 'Développer', 'Factoriser'],

  cours: {
    intro: 'Le formulaire donne la puissance d\'un radiateur : $P = q_m \\times c \\times \\Delta\\theta$. Sur le chantier, la puissance est écrite sur la fiche du radiateur, et c\'est le débit d\'eau qu\'il faut régler.<br/><br/>La même formule sert dans les deux cas. Il suffit de la réécrire pour que le débit se retrouve seul d\'un côté du signe égal.',
    principe: 'Une égalité est une balance en équilibre. Elle reste équilibrée si l\'on fait <strong>la même opération des deux côtés</strong>.<br/><br/>Pour isoler une grandeur, on défait une par une les opérations qui l\'entourent, avec l\'<strong>opération inverse</strong> :<br/>• une addition se défait avec une soustraction ;<br/>• une multiplication se défait avec une division ;<br/>• un carré se défait avec une racine carrée.<br/><br/>On travaille avec les lettres jusqu\'au bout, et on remplace par les valeurs à la fin. On écrit moins, on arrondit une seule fois, et la formule obtenue peut resservir.',
    diagram: {
      title: 'Isoler le débit dans la formule de la puissance',
      svg: `
        <svg viewBox="0 0 360 236" role="img" aria-labelledby="pcl-t pcl-d">
          <title id="pcl-t">Isoler le débit massique dans la formule de la puissance</title>
          <desc id="pcl-d">Trois lignes. La première est P égale qm fois c fois Δθ. On divise les deux côtés par c fois Δθ. La dernière ligne donne P divisé par c fois Δθ, égal à qm.</desc>
          <rect class="trait-doux" x="30" y="16" width="120" height="44" rx="4"/>
          <rect class="trait-doux" x="210" y="16" width="120" height="44" rx="4"/>
          <text class="texte" x="90" y="43" font-size="16" text-anchor="middle">P</text>
          <text class="texte" x="180" y="43" font-size="16" text-anchor="middle">=</text>
          <text class="texte" x="270" y="43" font-size="16" text-anchor="middle">q<tspan dy="4" font-size="13">m</tspan><tspan dy="-4"> × c × Δθ</tspan></text>
          <path class="trait" d="M90 66V132M85 123L90 133L95 123M270 66V132M265 123L270 133L275 123"/>
          <text class="accent" x="180" y="96" font-size="14" text-anchor="middle">÷ (c × Δθ)</text>
          <text class="texte-doux" x="180" y="116" font-size="13" text-anchor="middle">des deux côtés</text>
          <rect class="trait-doux" x="30" y="140" width="120" height="58" rx="4"/>
          <rect class="trait" x="210" y="140" width="120" height="58" rx="4"/>
          <text class="texte" x="90" y="163" font-size="16" text-anchor="middle">P</text>
          <path class="axe" d="M58 170H122"/>
          <text class="texte" x="90" y="188" font-size="16" text-anchor="middle">c × Δθ</text>
          <text class="texte" x="180" y="175" font-size="16" text-anchor="middle">=</text>
          <text class="texte" x="270" y="174" font-size="16" text-anchor="middle">q<tspan dy="4" font-size="13">m</tspan></text>
          <text class="texte-doux" x="180" y="224" font-size="13" text-anchor="middle">À droite, c × Δθ se simplifie : le débit reste seul.</text>
        </svg>`,
      caption: 'La même division est faite des deux côtés, et le débit se retrouve seul.'
    },
    definitions: [
      { term: 'Formule littérale', def: 'Égalité écrite avec des lettres, chaque lettre représentant une grandeur. Exemple : $U = R \\times I$ relie une tension, une résistance et une intensité.' },
      { term: 'Membre', def: 'Chacun des deux côtés du signe égal. Dans $U = R \\times I$, le membre de gauche est $U$ et le membre de droite est $R \\times I$.' },
      { term: 'Isoler une grandeur', def: 'Transformer la formule pour que cette grandeur soit seule dans un membre. Les autres grandeurs sont toutes dans l\'autre membre.' },
      { term: 'Développer', def: 'Transformer un produit en somme. Exemple : $c\\,(\\theta_1 - \\theta_2) = c\\,\\theta_1 - c\\,\\theta_2$.' },
      { term: 'Factoriser', def: 'Transformer une somme en produit, en mettant en avant le facteur commun. Exemple : $q\\,\\theta_1 - q\\,\\theta_2 = q\\,(\\theta_1 - \\theta_2)$, où $q$ est le facteur commun.' }
    ],
    formulas: [
      { tex: 'A = B + C \\ \\Rightarrow\\ B = A - C', legende: 'Un terme ajouté : on le soustrait des deux côtés.' },
      { tex: 'A = B \\times C \\ \\Rightarrow\\ B = \\dfrac{A}{C}', legende: 'Un facteur : on divise les deux côtés par ce facteur ($C$ différent de 0).' },
      { tex: 'A = \\dfrac{B}{C} \\ \\Rightarrow\\ C = \\dfrac{B}{A}', legende: 'La grandeur cherchée est au dénominateur : on multiplie d\'abord par $C$, puis on divise par $A$.' },
      { tex: 'A = B^2 \\ \\Rightarrow\\ B = \\sqrt{A}', legende: 'Un carré : on prend la racine carrée. Cette écriture vaut pour une grandeur positive, comme une longueur ou une vitesse.' },
      { tex: 'A = \\sqrt{B} \\ \\Rightarrow\\ B = A^2', legende: 'Une racine carrée : on élève les deux côtés au carré.' },
      { tex: 'k\\,(a + b) = k\\,a + k\\,b', legende: 'De gauche à droite, on développe. De droite à gauche, on factorise par $k$.' }
    ],
    method: {
      title: 'Isoler une grandeur',
      steps: [
        'Entourer la grandeur cherchée et repérer les opérations qui l\'accompagnent.',
        'Si elle est au dénominateur, multiplier les deux membres par ce dénominateur.',
        'Défaire d\'abord les additions et les soustractions, puis les multiplications et les divisions, et enfin le carré ou la racine. Une parenthèse se traite comme un bloc. Si une racine ou un carré couvre toute l\'expression, on commence par lui.',
        'Vérifier l\'unité de la formule obtenue.',
        'Remplacer les lettres par les valeurs, dans les bonnes unités, et vérifier que le résultat est vraisemblable.'
      ]
    },
    example: {
      statement: 'Un radiateur fournit 1 800 W. L\'eau y entre à 65 °C avec un débit de 0,05 kg/s. La capacité thermique massique de l\'eau est de 4 180 J/(kg·K). La puissance s\'écrit :$$P = q_m \\times c \\times (\\theta_e - \\theta_s)$$Exprimer la température de sortie $\\theta_s$, puis la calculer.',
      steps: [
        'La parenthèse est multipliée par $q_m \\times c$. On divise les deux membres par ce produit :$$\\dfrac{P}{q_m \\times c} = \\theta_e - \\theta_s$$',
        'On ajoute $\\theta_s$ aux deux membres pour le rendre positif :$$\\theta_s + \\dfrac{P}{q_m \\times c} = \\theta_e$$',
        'On soustrait la fraction des deux membres :$$\\theta_s = \\theta_e - \\dfrac{P}{q_m \\times c}$$',
        'On remplace par les valeurs :$$\\begin{aligned} \\theta_s &= 65 - \\dfrac{1800}{0{,}05 \\times 4180} \\\\[8pt] \\theta_s &= 65 - 8{,}6 = 56{,}4\\ \\text{°C} \\end{aligned}$$'
      ],
      answer: 'L\'eau sort du radiateur à 56,4 °C environ. Elle est plus froide qu\'à l\'entrée, ce qui est attendu puisqu\'elle a cédé de la chaleur.'
    },
    piege: '<strong>Faire passer un terme de l\'autre côté sans faire d\'opération.</strong> Un terme ne « passe » pas : on l\'ajoute ou on le soustrait des deux côtés. Dans l\'exemple, écrire $\\theta_s = \\theta_e + \\dfrac{P}{q_m \\times c}$ donnerait 73,6 °C : l\'eau sortirait plus chaude qu\'elle n\'est entrée, ce qui est impossible dans un radiateur.<br/><br/><strong>Oublier les parenthèses à la calculatrice.</strong> Pour $\\dfrac{1800}{0{,}05 \\times 4180}$, il faut mettre tout le dénominateur entre parenthèses.',
    recap: [
      'On fait toujours la même opération sur les deux membres.',
      'Chaque opération se défait avec son inverse : addition et soustraction, multiplication et division, carré et racine.',
      'On isole avec les lettres, puis on remplace par les valeurs.',
      'L\'unité et le bon sens permettent de repérer une formule mal retournée.'
    ]
  },

  quiz: [
    {
      q: 'La loi d\'Ohm s\'écrit $U = R \\times I$. Quelle expression donne la résistance $R$ ?',
      options: ['$R = U - I$', '$R = \\dfrac{U}{I}$', '$R = U \\times I$', '$R = \\dfrac{I}{U}$'],
      answer: 1,
      correction: '$R$ est multipliée par $I$ : on divise les deux membres par $I$. Soustraire $I$ ne défait pas une multiplication.'
    },
    {
      q: 'La puissance utile d\'une pompe est $P = q_v \\times \\Delta p$. Quelle expression donne le débit $q_v$ ?',
      options: ['$q_v = \\dfrac{\\Delta p}{P}$', '$q_v = P \\times \\Delta p$', '$q_v = P - \\Delta p$', '$q_v = \\dfrac{P}{\\Delta p}$'],
      answer: 3,
      correction: 'On divise les deux membres par $\\Delta p$. L\'unité le confirme : des watts divisés par des pascals donnent des m³/s. La fraction renversée donnerait des s/m³.'
    },
    {
      q: 'La résistance thermique d\'un isolant est $R = \\dfrac{e}{\\lambda}$. Quelle expression donne la conductivité $\\lambda$ ?',
      options: ['$\\lambda = \\dfrac{e}{R}$', '$\\lambda = \\dfrac{R}{e}$', '$\\lambda = e \\times R$', '$\\lambda = e - R$'],
      answer: 0,
      correction: '$\\lambda$ est au dénominateur. On multiplie par $\\lambda$ : $R \\times \\lambda = e$. On divise ensuite par $R$. Le produit $e \\times R$ vient d\'une seule étape faite au lieu de deux.'
    },
    {
      q: 'La section d\'un tube est $S = \\dfrac{\\pi\\, d^2}{4}$. Quelle expression donne le diamètre $d$ ?',
      options: ['$d = \\dfrac{4\\,S}{\\pi}$', '$d = \\sqrt{\\dfrac{S}{4\\,\\pi}}$', '$d = \\sqrt{\\dfrac{4\\,S}{\\pi}}$', '$d = \\sqrt{\\dfrac{S}{\\pi}}$'],
      answer: 2,
      correction: 'On multiplie par 4, on divise par $\\pi$, puis on prend la racine de l\'ensemble. Sans la racine, on obtient $d^2$, en m², et non un diamètre. Oublier le 4 donne le rayon.'
    },
    {
      q: 'De l\'air circule dans une gaine de section 0,02 m² avec un débit de 0,05 m³/s. Quelle est sa vitesse ?',
      options: ['0,001 m/s', '0,4 m/s', '2,5 m/s', '25 m/s'],
      answer: 2,
      correction: 'On isole $v$ dans $q_v = v \\times S$ :$$v = \\dfrac{q_v}{S} = \\dfrac{0{,}05}{0{,}02} = 2{,}5\\ \\text{m/s}$$La valeur 0,4 vient de la fraction renversée, et 0,001 de la multiplication.'
    },
    {
      q: 'Un radiateur électrique de 1 000 W a consommé 2 500 Wh. Combien de temps a-t-il fonctionné ?',
      options: ['0,4 h', '2,5 h', '1,5 h', '3,5 h'],
      answer: 1,
      correction: 'On isole $t$ dans $E = P \\times t$ :$$t = \\dfrac{E}{P} = \\dfrac{2500}{1000} = 2{,}5\\ \\text{h}$$La valeur 0,4 h vient de la fraction renversée.'
    },
    {
      q: 'Pour un radiateur, $P = q_m \\times c \\times (\\theta_e - \\theta_s)$. Quelle expression donne la température d\'entrée $\\theta_e$ ?',
      options: [
        '$\\theta_e = \\theta_s + \\dfrac{P}{q_m \\times c}$',
        '$\\theta_e = \\theta_s - \\dfrac{P}{q_m \\times c}$',
        '$\\theta_e = \\theta_s + P \\times q_m \\times c$',
        '$\\theta_e = \\dfrac{P + \\theta_s}{q_m \\times c}$'
      ],
      answer: 0,
      correction: 'On divise par $q_m \\times c$, puis on ajoute $\\theta_s$ aux deux membres. Le signe est logique : l\'eau entre plus chaude qu\'elle ne sort. Dans la dernière expression, $\\theta_s$ a été ajouté avant la division.'
    },
    {
      q: 'La puissance d\'une résistance chauffante est $P = \\dfrac{U^2}{R}$. Quelle expression donne la tension $U$ ?',
      options: ['$U = \\dfrac{P}{R}$', '$U = \\sqrt{\\dfrac{P}{R}}$', '$U = P \\times R$', '$U = \\sqrt{P \\times R}$'],
      answer: 3,
      correction: 'On multiplie d\'abord par $R$ : $U^2 = P \\times R$. On prend ensuite la racine carrée. S\'arrêter à $P \\times R$ donne le carré de la tension.'
    },
    {
      q: 'Pour isoler $I$ dans $P = U \\times I \\times \\cos\\varphi$, un étudiant écrit $I = P \\times U \\times \\cos\\varphi$. Que doit-il corriger ?',
      options: [
        'Il doit soustraire $U \\times \\cos\\varphi$ des deux membres',
        'Il doit diviser par $U \\times \\cos\\varphi$ au lieu de multiplier',
        'Il doit prendre la racine carrée du résultat obtenu',
        'Il doit diviser par $U$ et garder $\\cos\\varphi$ en facteur'
      ],
      answer: 1,
      correction: '$I$ est multipliée par $U$ et par $\\cos\\varphi$ : on divise par les deux. On obtient $I = \\dfrac{P}{U \\times \\cos\\varphi}$. Le facteur $\\cos\\varphi$ multiplie $I$ lui aussi, il ne peut pas rester en facteur.'
    },
    {
      q: 'Une rampe de longueur $L$ monte d\'une hauteur $h$ sur une distance horizontale $d$, avec $L^2 = h^2 + d^2$. Quelle expression donne $h$ ?',
      options: ['$h = L - d$', '$h = \\sqrt{L^2 + d^2}$', '$h = \\sqrt{L^2 - d^2}$', '$h = L^2 - d^2$'],
      answer: 2,
      correction: 'On soustrait $d^2$ des deux membres, puis on prend la racine. La racine d\'une différence n\'est pas la différence des racines : $L - d$ ne convient pas.'
    },
    {
      q: 'Le débit total d\'une nourrice est $q = n \\times (a + b)$. Quelle est la forme développée ?',
      options: ['$q = n\\,a + n\\,b$', '$q = n\\,a + b$', '$q = n + a + b$', '$q = n\\,a \\times n\\,b$'],
      answer: 0,
      correction: 'Le facteur $n$ multiplie chaque terme de la parenthèse. L\'oubli le plus courant est de le distribuer seulement sur le premier terme.'
    },
    {
      q: 'Une dalle de chauffage a pour volume $V = L \\times l \\times h$. Quelle expression donne son épaisseur $h$ ?',
      options: ['$h = V - L \\times l$', '$h = \\dfrac{V}{L \\times l}$', '$h = \\dfrac{V \\times l}{L}$', '$h = \\dfrac{L \\times l}{V}$'],
      answer: 1,
      correction: '$h$ est multipliée par $L$ et par $l$ : on divise par le produit des deux. L\'expression $\\dfrac{V \\times l}{L}$ vient d\'une calculatrice sans parenthèses au dénominateur.'
    },
    {
      q: 'Pour diluer un produit de traitement d\'eau, on utilise $C_1 \\times V_1 = C_2 \\times V_2$. Quelle expression donne le volume final $V_2$ ?',
      options: [
        '$V_2 = \\dfrac{C_2}{C_1 \\times V_1}$',
        '$V_2 = C_1 \\times V_1 - C_2$',
        '$V_2 = \\dfrac{C_1 \\times V_1}{C_2}$',
        '$V_2 = \\dfrac{C_2 \\times V_1}{C_1}$'
      ],
      answer: 2,
      correction: 'On divise les deux membres par $C_2$. Après une dilution, $C_2$ est plus petite que $C_1$, donc $V_2$ est bien plus grand que $V_1$. La dernière expression donnerait un volume final plus petit que le volume de départ.'
    }
  ],

  exercices: [
    {
      titre: 'Durée de fonctionnement d\'un appareil',
      source: null,
      generate() {
        let e, p, w, t, pieges;
        do {
          e = pick([
            { t: 'un aérotherme électrique dans un atelier', p: [3, 9], w: [12, 45] },
            { t: 'un déshumidificateur dans une cave', p: [0.4, 0.9], w: [3, 9] },
            { t: 'un sèche-serviettes dans une salle de bains d\'hôtel', p: [0.5, 1], w: [1, 4] }
          ]);
          p = randFloat(e.p[0], e.p[1], 1); w = randFloat(e.w[0], e.w[1], 1);
          t = parseFloat((w / p).toFixed(1)); pieges = [w * p, p / w, w / p / 1000];
        } while (t > 24 || pieges.some(x => Math.abs(x - t) < 0.3));
        return {
          statement: `Yanis surveille la consommation d'${e.t}. L'appareil a une puissance de ${nb(p, 1)} kW. Au bout d'une journée, le compteur indique une énergie consommée de ${nb(w, 1)} kWh.<br/><br/>Yanis connaît la formule $E = P \\times t$, avec $E$ en kWh, $P$ en kW et $t$ en heures. Il veut savoir combien de temps l'appareil a fonctionné.<br/><br/><strong>Quelle est la durée de fonctionnement, en heures, arrondie au dixième ?</strong>`,
          answer: t, tolerance: 0.1, unit: 'h', pieges,
          hint: 'La durée est multipliée par la puissance. Quelle opération faut-il faire sur les deux membres pour la laisser seule ?',
          solution: [
            'On divise les deux membres par $P$ :$$\\begin{aligned} E &= P \\times t \\\\[4pt] t &= \\dfrac{E}{P} \\end{aligned}$$',
            `On remplace par les valeurs :$$t = \\dfrac{${fr(w, 1)}}{${fr(p, 1)}} \\approx ${fr(t, 1)}\\ \\text{h}$$`,
            'Contrôle : des kWh divisés par des kW donnent bien des heures.'
          ]
        };
      }
    },
    {
      titre: 'Épaisseur d\'isolant à poser',
      source: null,
      generate() {
        const c = pick([
          { t: 'les combles d\'une maison', i: 'de la laine minérale', r: [12, 16], l: [32, 40] },
          { t: 'un mur de garage', i: 'des panneaux de polystyrène', r: [5, 9], l: [30, 36] },
          { t: 'le plancher d\'un local technique', i: 'des panneaux de polyuréthane', r: [5, 9], l: [22, 26] }
        ]);
        const r = rand(c.r[0], c.r[1]) / 2, l = rand(c.l[0], c.l[1]);
        const e = Math.round(r * l);
        return {
          statement: `Le cahier des charges demande une résistance thermique de ${nb(r, 1)} m²·K/W pour isoler ${c.t}. L'entreprise choisit ${c.i} de conductivité thermique ${nb(l / 1000, 3)} W/(m·K).<br/><br/>La résistance thermique se calcule avec $R = \\dfrac{e}{\\lambda}$, où $e$ est l'épaisseur en mètres.<br/><br/><strong>Quelle épaisseur d'isolant faut-il poser, en mm, arrondie à l'unité ?</strong>`,
          answer: e, tolerance: Math.max(1, Math.round(0.01 * e)), unit: 'mm',
          pieges: [r / (l / 1000), l / r, r * l / 1000, r * l / 10],
          hint: 'L\'épaisseur est divisée par la conductivité. Pour défaire une division, on multiplie. Le résultat est en mètres.',
          solution: [
            'On multiplie les deux membres par $\\lambda$ :$$\\begin{aligned} R &= \\dfrac{e}{\\lambda} \\\\[8pt] e &= R \\times \\lambda \\end{aligned}$$',
            `On remplace par les valeurs :$$e = ${fr(r, 1)} \\times ${fr(l / 1000, 3)} = ${fr(r * l / 1000, 4)}\\ \\text{m}$$`,
            `En millimètres :$$e = ${fr(r * l / 1000, 4)} \\times 1000 \\approx ${e}\\ \\text{mm}$$`,
            'En pratique, on choisit l\'épaisseur du catalogue égale ou juste supérieure.'
          ]
        };
      }
    },
    {
      titre: 'Débit d\'eau à régler dans un émetteur',
      source: null,
      generate() {
        const c = pick([
          { t: 'un radiateur de bureau', p: [8, 20], d: [10, 20] },
          { t: 'un ventilo-convecteur de chambre d\'hôtel', p: [15, 35], d: [5, 10] },
          { t: 'un aérotherme à eau chaude d\'atelier', p: [80, 200], d: [10, 20] }
        ]);
        const p = 100 * rand(c.p[0], c.p[1]), d = rand(c.d[0], c.d[1]);
        const qs = parseFloat((p / (4180 * d)).toFixed(4)), q = Math.round(qs * 3600);
        return {
          statement: `Awa équilibre une installation de chauffage. Elle doit régler le débit d'eau dans ${c.t}, qui doit fournir ${nb(p)} W avec une chute de température de l'eau de ${d} °C.<br/><br/>La puissance est donnée par $P = q_m \\times c \\times \\Delta\\theta$, avec le débit en kg/s et $c = 4\\,180\\ \\text{J/(kg·K)}$ pour l'eau.<br/><br/><strong>Quel débit massique faut-il régler, en kg/h, arrondi à l'unité ?</strong>`,
          answer: q, tolerance: Math.max(1, Math.round(0.012 * q)), unit: 'kg/h',
          pieges: [p / 4180 * d * 3600, p / 4180 * 3600, qs, p / d],
          hint: 'Le débit est multiplié par $c$ et par $\\Delta\\theta$ : il faut diviser par les deux. Le résultat est en kg/s, et il y a 3 600 secondes dans une heure.',
          solution: [
            'On divise les deux membres par $c \\times \\Delta\\theta$ :$$q_m = \\dfrac{P}{c \\times \\Delta\\theta}$$',
            `On remplace par les valeurs :$$q_m = \\dfrac{${p}}{4180 \\times ${d}} = ${fr(qs, 4)}\\ \\text{kg/s}$$`,
            `En kg/h :$$q_m = ${fr(qs, 4)} \\times 3600 \\approx ${q}\\ \\text{kg/h}$$`
          ]
        };
      }
    },
    {
      titre: 'Diamètre d\'un conduit',
      source: null,
      generate() {
        const c = pick([
          { t: 'une gaine circulaire qui extrait l\'air d\'une cuisine', q: [15, 40], k: 10, v: [3, 5] },
          { t: 'le tube d\'eau chaude qui alimente un étage de bureaux', q: [10, 40], k: 0.1, v: [0.6, 1.1] },
          { t: 'une gaine circulaire qui souffle l\'air dans une salle de réunion', q: [30, 90], k: 10, v: [2.5, 4] }
        ]);
        const q = parseFloat((rand(c.q[0], c.q[1]) * c.k).toFixed(1)), v = randFloat(c.v[0], c.v[1], 1);
        const s = parseFloat((q / 3600 / v).toFixed(6)), d = Math.round(1000 * Math.sqrt(4 * s / Math.PI));
        return {
          statement: `Hugo dimensionne ${c.t}. Le débit volumique est de ${nb(q, c.k < 1 ? 1 : 0)} m³/h et la vitesse choisie est de ${nb(v, 1)} m/s.<br/><br/>Il a trouvé deux formules dans son cours : $q_v = v \\times S$ et $S = \\dfrac{\\pi\\, D^2}{4}$.<br/><br/><strong>Quel est le diamètre intérieur du conduit, en mm, arrondi à l'unité ?</strong>`,
          answer: d, tolerance: Math.max(1, Math.round(0.01 * d)), unit: 'mm',
          pieges: [d / 2, 4 * s / Math.PI * 1000, d * 60, 1000 * Math.sqrt(s)],
          hint: 'Procède en deux temps : isole la section dans la première formule, puis le diamètre dans la seconde. Le débit doit être en m³/s.',
          solution: [
            `Section, avec le débit en m³/s :$$\\begin{aligned} S &= \\dfrac{q_v}{v} \\\\[8pt] S &= \\dfrac{${fr(q, c.k < 1 ? 1 : 0)}}{3600 \\times ${fr(v, 1)}} = ${fr(s, 6)}\\ \\text{m}^2 \\end{aligned}$$`,
            'On multiplie par 4, on divise par $\\pi$, puis on prend la racine :$$D = \\sqrt{\\dfrac{4\\,S}{\\pi}}$$',
            `On remplace par les valeurs :$$\\begin{aligned} D &= \\sqrt{\\dfrac{4 \\times ${fr(s, 6)}}{\\pi}} \\\\[8pt] D &\\approx ${fr(d / 1000, 3)}\\ \\text{m} = ${d}\\ \\text{mm} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Lire une facture de gaz à l\'envers',
      type: 'libre',
      source: null,
      enonce: 'La facture annuelle d\'une boulangerie se calcule avec la formule :$$C = A + p \\times E$$$C$ est le coût total (€), $A$ l\'abonnement (€), $p$ le prix du kilowattheure (€/kWh) et $E$ l\'énergie consommée (kWh).<br/><br/>Le gérant a payé 2 040 €, avec un abonnement de 240 € et un prix de 0,12 €/kWh. Il a perdu le détail de sa consommation.<br/><br/><strong>1. Exprime $E$ en fonction de $C$, $A$ et $p$.<br/>2. Calcule l\'énergie consommée.<br/>3. L\'année suivante, il consomme 14 000 kWh et paie 2 060 €, avec le même abonnement. Exprime $p$, puis calcule le nouveau prix du kilowattheure.</strong>',
      correction: [
        '<strong>1.</strong> On soustrait $A$ des deux membres, puis on divise par $p$ :$$\\begin{aligned} C - A &= p \\times E \\\\[4pt] E &= \\dfrac{C - A}{p} \\end{aligned}$$On retire l\'abonnement avant de diviser. L\'écriture $C - \\dfrac{A}{p}$ ne serait pas juste.',
        '<strong>2.</strong> On remplace par les valeurs :$$\\begin{aligned} E &= \\dfrac{2040 - 240}{0{,}12} \\\\[8pt] E &= \\dfrac{1800}{0{,}12} = 15\\,000\\ \\text{kWh} \\end{aligned}$$',
        '<strong>3.</strong> On part de nouveau de $C - A = p \\times E$, et on divise cette fois par $E$ :$$\\begin{aligned} p &= \\dfrac{C - A}{E} \\\\[8pt] p &= \\dfrac{2060 - 240}{14\\,000} = 0{,}13 \\end{aligned}$$Le nouveau prix est de 0,13 €/kWh. La consommation a baissé, mais le prix du kilowattheure a augmenté : la facture ne diminue pas.'
      ]
    },
    {
      titre: 'Trouver où le calcul a dérapé',
      type: 'libre',
      source: null,
      enonce: 'Un apprenti cherche la température de l\'air à la sortie d\'une batterie chaude. Il part de la formule :$$P = q_m \\times c \\times (\\theta_s - \\theta_e)$$Voici ses étapes :$$\\begin{aligned} (a)\\quad \\dfrac{P}{q_m \\times c} &= \\theta_s - \\theta_e \\\\[8pt] (b)\\quad \\theta_s &= \\dfrac{P}{q_m \\times c} - \\theta_e \\end{aligned}$$La batterie fournit 12 kW. Le débit d\'air est de 0,8 kg/s, l\'air entre à 10 °C et $c = 1\\ \\text{kJ/(kg·K)}$.<br/><br/><strong>1. Quelle étape n\'est pas juste, et pourquoi ?<br/>2. Écris la bonne expression de $\\theta_s$.<br/>3. Compare le résultat de l\'apprenti et le bon résultat. Quel indice montrait que le sien ne convenait pas ?</strong>',
      correction: [
        '<strong>1.</strong> L\'étape $(a)$ est juste : les deux membres sont divisés par $q_m \\times c$.<br/><br/>L\'étape $(b)$ ne l\'est pas. Dans le membre de droite, $\\theta_e$ est soustraite. Pour la faire disparaître, il faut ajouter $\\theta_e$ aux deux membres.',
        '<strong>2.</strong> On obtient :$$\\theta_s = \\theta_e + \\dfrac{P}{q_m \\times c}$$',
        '<strong>3.</strong> La fraction vaut :$$\\dfrac{12}{0{,}8 \\times 1} = 15\\ \\text{K}$$L\'apprenti trouve $15 - 10 = 5$ °C. Le bon calcul donne $10 + 15 = 25$ °C.<br/><br/>L\'indice est physique : une batterie chaude ne peut pas refroidir l\'air. Une sortie à 5 °C pour une entrée à 10 °C devait l\'alerter.'
      ]
    }
  ],

  probleme: {
    context: 'Sur le toit d\'un gymnase, un capteur solaire chauffe de l\'eau glycolée qui alimente un ballon. Le capteur transmet au fluide une puissance de 3,5 kW. Le débit massique est de 0,12 kg/s et la capacité thermique massique du fluide est de 3 800 J/(kg·K). Le fluide entre dans le capteur à 25 °C.<br/><br/>L\'exploitant veut connaître la température à la sortie du capteur, puis l\'effet d\'un changement de débit. On utilise la formule :$$P = q_m \\times c \\times (\\theta_s - \\theta_e)$$',
    figure: {
      svg: `
        <svg viewBox="0 0 360 214" role="img" aria-labelledby="pclp-t pclp-d">
          <title id="pclp-t">Boucle entre un capteur solaire et un ballon</title>
          <desc id="pclp-d">Un capteur solaire à gauche et un ballon à droite sont reliés par deux tubes. En haut, le fluide chaud va du capteur au ballon. En bas, une pompe ramène le fluide refroidi vers le capteur, à 25 °C.</desc>
          <rect class="trait" x="20" y="60" width="86" height="96" rx="3"/>
          <text class="texte" x="63" y="104" font-size="13" text-anchor="middle">Capteur</text>
          <text class="texte" x="63" y="122" font-size="13" text-anchor="middle">3,5 kW</text>
          <rect class="trait" x="254" y="48" width="86" height="120" rx="14"/>
          <text class="texte" x="297" y="112" font-size="13" text-anchor="middle">Ballon</text>
          <path class="chaud" d="M106 76H254M188 71L197 76L188 81"/>
          <path class="froid" d="M254 140H196M170 140H106M136 135L127 140L136 145"/>
          <circle class="trait-doux" cx="183" cy="140" r="13"/>
          <path class="trait-doux" d="M170 140L189.500 128.800M170 140L189.500 151.200"/>
          <text class="texte" x="180" y="62" font-size="13" text-anchor="middle">Sortie : θs = ?</text>
          <text class="texte" x="180" y="176" font-size="13" text-anchor="middle">Entrée : θe = 25 °C</text>
          <text class="texte-doux" x="180" y="202" font-size="13" text-anchor="middle">qm = 0,12 kg/s ; c = 3 800 J/(kg·K)</text>
        </svg>`,
      caption: 'Le fluide est chauffé dans le capteur, cède sa chaleur au ballon, puis revient.'
    },
    tasks: [
      'Exprimer la température de sortie $\\theta_s$ en fonction des autres grandeurs.',
      'Calculer $\\theta_s$.',
      'Le débit est doublé et la puissance reste la même. Calculer la nouvelle température de sortie.',
      'L\'exploitant voudrait un écart de 10 °C entre l\'entrée et la sortie. Exprimer $q_m$, puis calculer le débit à régler.'
    ],
    solutions: [
      'On divise par $q_m \\times c$, puis on ajoute $\\theta_e$ aux deux membres :$$\\begin{aligned} \\dfrac{P}{q_m \\times c} &= \\theta_s - \\theta_e \\\\[8pt] \\theta_s &= \\theta_e + \\dfrac{P}{q_m \\times c} \\end{aligned}$$',
      'La puissance doit être en watts, car $c$ est en J/(kg·K) :$$\\begin{aligned} \\theta_s &= 25 + \\dfrac{3500}{0{,}12 \\times 3800} \\\\[8pt] \\theta_s &= 25 + 7{,}7 = 32{,}7\\ \\text{°C} \\end{aligned}$$',
      'Avec un débit de 0,24 kg/s :$$\\begin{aligned} \\theta_s &= 25 + \\dfrac{3500}{0{,}24 \\times 3800} \\\\[8pt] \\theta_s &= 25 + 3{,}8 = 28{,}8\\ \\text{°C} \\end{aligned}$$Le débit est doublé, donc l\'écart de température est divisé par 2. La chaleur transmise au ballon reste la même : le fluide est moins chaud, mais il en passe deux fois plus.',
      'On divise les deux membres par $c \\times (\\theta_s - \\theta_e)$ :$$\\begin{aligned} q_m &= \\dfrac{P}{c \\times (\\theta_s - \\theta_e)} \\\\[8pt] q_m &= \\dfrac{3500}{3800 \\times 10} \\\\[8pt] q_m &\\approx 0{,}092\\ \\text{kg/s} \\end{aligned}$$Il faut donc baisser le débit d\'environ un quart.'
    ],
    finalAnswer: 'Le fluide sort à 32,7 °C avec le débit actuel, et à 28,8 °C si le débit est doublé. Pour un écart de 10 °C, il faut régler un débit de 0,092 kg/s environ.'
  }
});
