/* =========================================================
   Spark Learning – data/bts-prep/bts-prep-equations.js
   Remise à niveau : premier degré, second degré et systèmes
   ========================================================= */

window.MODULES.push({
  id: 'bts-prep-equations',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Équations et systèmes',
  subtitle: 'Premier degré, second degré et systèmes de deux équations',
  keywords: ['Équation', 'Premier degré', 'Second degré', 'Discriminant', 'Système d\'équations', 'Substitution', 'Combinaison'],

  cours: {
    intro: 'Une pompe alimente deux circuits. On connaît le débit total, et on sait que le premier circuit reçoit deux fois plus d\'eau que le second. Quel est le débit de chacun ?<br/><br/>On peut chercher par essais. Écrire une équation est plus rapide, et la méthode reste la même quand les nombres sont moins simples.',
    principe: 'Une équation est une égalité qui contient un nombre inconnu. La résoudre, c\'est trouver toutes les valeurs qui rendent l\'égalité vraie.<br/><br/><strong>Premier degré.</strong> L\'inconnue n\'a pas de carré, comme dans $3x + 5 = 20$. On isole $x$ en faisant la même opération des deux côtés.<br/><br/><strong>Second degré.</strong> L\'inconnue apparaît au carré, comme dans $2x^2 - 7x + 3 = 0$. On calcule le discriminant $\\Delta$. Son signe donne le nombre de solutions.<br/><br/><strong>Système.</strong> Il y a deux inconnues et deux équations. On élimine une inconnue pour revenir à une seule équation.<br/><br/>Dans un problème de métier, une solution du calcul n\'est pas toujours une solution du problème : un débit négatif ou une longueur négative est à écarter.',
    diagram: {
      title: 'Second degré : deux solutions, une seule ou aucune',
      svg: `
        <svg viewBox="0 0 360 250" role="img" aria-labelledby="peq-t peq-d">
          <title id="peq-t">Trois paraboles et l'axe des abscisses</title>
          <desc id="peq-d">Les solutions d'une équation du second degré sont les abscisses des points où la parabole touche l'axe horizontal. La première parabole le coupe en 0,5 et en 3 : discriminant positif. La deuxième le touche en un seul point, 3 : discriminant nul. La troisième reste au-dessus : discriminant négatif.</desc>
          <path class="axe" d="M10 150H112M130 150H232M250 150H352"/>
          <path class="trait" d="M19 58.9L22 78.3L25 96.3L28 112.9L31 128L34 141.7L37 153.9L40 164.7L43 174.1L46 182L49 188.5L52 193.5L55 197.1L58 199.3L61 200L64 199.3L67 197.1L70 193.5L73 188.5L76 182L79 174.1L82 164.7L85 153.9L88 141.7L91 128L94 112.9L97 96.3L100 78.3L103 58.9"/>
          <path class="trait" d="M134 61.6L137.4 73.8L140.7 85.1L144.1 95.5L147.4 104.9L150.8 113.5L154.1 121.1L157.5 127.9L160.9 133.8L164.2 138.7L167.6 142.8L170.9 145.9L174.3 148.2L177.6 149.5L181 150L184.4 149.5L187.7 148.2L191.1 145.9L194.4 142.8L197.8 138.7L201.1 133.8L204.5 127.9L207.9 121.1L211.2 113.5L214.6 104.9L217.9 95.5L221.3 85.1L224.6 73.8L228 61.6"/>
          <path class="trait" d="M263 60.2L265.7 68.2L268.4 75.6L271.1 82.3L273.9 88.5L276.6 94.1L279.3 99.1L282 103.6L284.7 107.4L287.4 110.6L290.1 113.3L292.9 115.3L295.6 116.8L298.3 117.7L301 118L303.7 117.7L306.4 116.8L309.1 115.3L311.9 113.3L314.6 110.6L317.3 107.4L320 103.6L322.7 99.1L325.4 94.1L328.1 88.5L330.9 82.3L333.6 75.6L336.3 68.2L339 60.2"/>
          <circle class="point" cx="36" cy="150" r="4.500"/>
          <circle class="point" cx="86" cy="150" r="4.500"/>
          <circle class="point" cx="181" cy="150" r="4.500"/>
          <text class="texte" x="27" y="170" font-size="13" text-anchor="end">0,5</text>
          <text class="texte" x="98" y="170" font-size="13" text-anchor="middle">3</text>
          <text class="texte" x="181" y="172" font-size="13" text-anchor="middle">3</text>
          <text class="accent" x="61" y="30" font-size="15" text-anchor="middle">Δ &gt; 0</text>
          <text class="accent" x="181" y="30" font-size="15" text-anchor="middle">Δ = 0</text>
          <text class="accent" x="301" y="30" font-size="15" text-anchor="middle">Δ &lt; 0</text>
          <text class="texte-doux" x="61" y="236" font-size="13" text-anchor="middle">2 solutions</text>
          <text class="texte-doux" x="181" y="236" font-size="13" text-anchor="middle">1 solution</text>
          <text class="texte-doux" x="301" y="236" font-size="13" text-anchor="middle">0 solution</text>
        </svg>`,
      caption: 'Les solutions se lisent là où la parabole touche l\'axe horizontal. À gauche : 2x² − 7x + 3 = 0.'
    },
    definitions: [
      { term: 'Équation du premier degré', def: 'Équation que l\'on peut écrire $a \\times x + b = 0$, avec $a$ différent de 0. Elle a une seule solution.' },
      { term: 'Équation du second degré', def: 'Équation que l\'on peut écrire $a \\times x^2 + b \\times x + c = 0$, avec $a$ différent de 0.' },
      { term: 'Discriminant $\\Delta$', def: 'Nombre calculé avec $a$, $b$ et $c$. S\'il est positif, il y a deux solutions. S\'il est nul, il y en a une. S\'il est négatif, il n\'y en a aucune parmi les nombres réels.' },
      { term: 'Système de deux équations', def: 'Deux équations qui doivent être vraies en même temps. La solution est un couple $(x\\,;\\,y)$.' },
      { term: 'Substitution', def: 'Méthode pour résoudre un système : on exprime une inconnue avec l\'autre, puis on la remplace dans la seconde équation.' },
      { term: 'Combinaison', def: 'Méthode pour résoudre un système : on multiplie les équations par des nombres bien choisis, puis on les additionne ou on les soustrait pour faire disparaître une inconnue.' }
    ],
    formulas: [
      { tex: 'a \\times x + b = 0 \\ \\Rightarrow\\ x = -\\dfrac{b}{a}', legende: 'Premier degré, avec $a \\neq 0$. Le signe de $b$ change quand il passe de l\'autre côté.' },
      { tex: '\\Delta = b^2 - 4 \\times a \\times c', legende: 'Discriminant de $a \\times x^2 + b \\times x + c = 0$. On garde les signes de $a$, $b$ et $c$.' },
      { tex: 'x_1 = \\dfrac{-b - \\sqrt{\\Delta}}{2 \\times a} \\qquad x_2 = \\dfrac{-b + \\sqrt{\\Delta}}{2 \\times a}', legende: 'Les deux solutions si $\\Delta > 0$. On divise tout le numérateur par $2 \\times a$.' },
      { tex: 'x_0 = -\\dfrac{b}{2 \\times a}', legende: 'La solution unique si $\\Delta = 0$.' }
    ],
    method: {
      title: 'Mettre un problème en équation et le résoudre',
      steps: [
        'Choisir l\'inconnue et écrire ce qu\'elle représente, avec son unité.',
        'Traduire chaque information de l\'énoncé par une égalité.',
        'Reconnaître le type : premier degré, second degré ou système.',
        'Résoudre avec la méthode adaptée, une opération par ligne.',
        'Écarter les valeurs impossibles, comme une longueur négative.',
        'Remettre le résultat dans chaque équation de départ pour vérifier, puis répondre par une phrase.'
      ]
    },
    example: {
      statement: 'Un chantier reçoit 12 radiateurs, de deux modèles. Le petit modèle fournit 800 W et le grand 1 500 W. La puissance totale est de 13 100 W. Combien y a-t-il de radiateurs de chaque modèle ?',
      steps: [
        'On note $x$ le nombre de petits radiateurs et $y$ le nombre de grands. On traduit les deux informations :$$\\begin{cases} x + y = 12 \\\\ 800x + 1500y = 13\\,100 \\end{cases}$$',
        'La première équation donne $x = 12 - y$. On remplace $x$ dans la seconde :$$\\begin{aligned} 800 \\times (12 - y) + 1500y &= 13\\,100 \\\\[4pt] 9600 - 800y + 1500y &= 13\\,100 \\\\[4pt] 9600 + 700y &= 13\\,100 \\end{aligned}$$',
        'On isole $y$ :$$\\begin{aligned} 700y &= 13\\,100 - 9600 = 3500 \\\\[4pt] y &= \\dfrac{3500}{700} = 5 \\end{aligned}$$',
        'On revient à $x$ :$$x = 12 - 5 = 7$$'
      ],
      answer: 'Il y a 7 petits radiateurs et 5 grands. Vérification : $7 + 5 = 12$ et $800 \\times 7 + 1500 \\times 5 = 5600 + 7500 = 13\\,100$.'
    },
    piege: '<strong>Oublier de changer le signe.</strong> Dans $4x - 20 = 0$, on ajoute 20 des deux côtés : $4x = 20$, donc $x = 5$. Écrire $4x = -20$ mène à $-5$.<br/><br/><strong>Perdre le signe de $b$ ou de $c$.</strong> Pour $2x^2 - 7x + 3 = 0$, on a $b = -7$ : $b^2 = 49$ et $-b = 7$.<br/><br/><strong>Additionner deux équations sans rien éliminer.</strong> Avec $2x + y = 7$ et $x + y = 5$, l\'addition donne $3x + 2y = 12$, où il reste deux inconnues. Il faut soustraire : $x = 2$, puis $y = 3$.',
    recap: [
      'Premier degré : on fait la même opération des deux côtés pour isoler l\'inconnue.',
      'Second degré : on calcule $\\Delta = b^2 - 4ac$, et son signe donne le nombre de solutions.',
      'Système : on élimine une inconnue par substitution ou par combinaison.',
      'On écarte les valeurs qui n\'ont pas de sens dans le problème.',
      'On vérifie en remettant le résultat dans les équations de départ.'
    ]
  },

  quiz: [
    {
      q: 'On résout $4x - 20 = 0$. Quelle est la solution ?',
      options: ['$x = -5$', '$x = 16$', '$x = 24$', '$x = 5$'],
      answer: 3,
      correction: 'On ajoute 20 des deux côtés, donc $4x = 20$, puis on divise par 4 : $x = 5$. Trouver −5 vient d\'un oubli de changement de signe.'
    },
    {
      q: 'On résout $5x + 3 = 2x + 18$. Quelle est la solution ?',
      options: ['$x = 3$', '$x = 5$', '$x = 7$', '$x = 15$'],
      answer: 1,
      correction: 'On regroupe les $x$ d\'un côté et les nombres de l\'autre : $3x = 15$, donc $x = 5$. Additionner $5x$ et $2x$ au lieu de les soustraire ne garde pas l\'égalité.'
    },
    {
      q: 'Quel est le discriminant de $x^2 - 5x + 6 = 0$ ?',
      options: ['1', '49', '−49', '11'],
      answer: 0,
      correction: '$$\\Delta = (-5)^2 - 4 \\times 1 \\times 6 = 25 - 24 = 1$$Le carré de −5 est positif. Ajouter 24 au lieu de le soustraire donne 49.'
    },
    {
      q: 'Pour une équation du second degré, on trouve $\\Delta = -12$. Que peut-on conclure ?',
      options: [
        'Les deux solutions sont négatives',
        'Il y a une seule solution réelle',
        'Il n\'y a pas de solution réelle',
        'Il y a deux solutions réelles opposées'
      ],
      answer: 2,
      correction: 'La racine carrée d\'un nombre négatif n\'existe pas parmi les réels. La parabole ne touche pas l\'axe horizontal. Le signe de $\\Delta$ donne le nombre de solutions, pas leur signe.'
    },
    {
      q: 'On cherche la largeur d\'une gaine et on trouve $x = -30$ cm ou $x = 40$ cm. Que répond-on ?',
      options: [
        'La largeur est de 40 cm',
        'La largeur est de 30 cm ou de 40 cm',
        'La largeur est de 10 cm, en faisant la somme',
        'Le problème n\'a pas de solution'
      ],
      answer: 0,
      correction: 'Une largeur est positive : on écarte −30 et on garde 40 cm. On ne peut pas changer le signe de −30, car 30 ne vérifie pas l\'équation.'
    },
    {
      q: 'Un devis comprend 45 € de déplacement et 52 € par heure de travail. Il s\'élève à 253 €. Quelle équation donne le nombre d\'heures $h$ ?',
      options: [
        '$45h + 52 = 253$',
        '$(45 + 52)h = 253$',
        '$52h - 45 = 253$',
        '$45 + 52h = 253$'
      ],
      answer: 3,
      correction: 'Le déplacement est payé une fois, et seul le tarif horaire est multiplié par $h$. On trouve $52h = 208$, donc 4 h.'
    },
    {
      q: 'On veut éliminer $y$ dans le système $2x + y = 7$ et $x + y = 5$. Que fait-on ?',
      options: [
        'On additionne les deux équations',
        'On soustrait la seconde équation de la première',
        'On multiplie la première équation par 2',
        'On divise la première équation par la seconde'
      ],
      answer: 1,
      correction: 'La soustraction fait disparaître $y$ : $(2x - x) + (y - y) = 7 - 5$, donc $x = 2$. L\'addition donne $3x + 2y = 12$, où il reste deux inconnues.'
    },
    {
      q: 'Quel couple $(x\\,;\\,y)$ est la solution du système $x + y = 10$ et $x - y = 4$ ?',
      options: ['$(6\\,;\\,4)$', '$(3\\,;\\,7)$', '$(7\\,;\\,3)$', '$(14\\,;\\,-4)$'],
      answer: 2,
      correction: 'On additionne : $2x = 14$, donc $x = 7$ et $y = 3$. Le couple $(6\\,;\\,4)$ vérifie seulement la première équation : il faut contrôler les deux.'
    },
    {
      q: 'Quelles sont les solutions de $2x^2 - 7x + 3 = 0$, sachant que $\\Delta = 25$ ?',
      options: ['−3 et −0,5', '0,5 et 3', '1 et 6', '−1,5 et 8,5'],
      answer: 1,
      correction: 'On a $-b = 7$ et $2a = 4$ :$$\\begin{aligned} x_1 &= \\dfrac{7 - 5}{4} = 0{,}5 \\\\[8pt] x_2 &= \\dfrac{7 + 5}{4} = 3 \\end{aligned}$$Garder −7 au numérateur donne les opposés. Diviser par 2 au lieu de 4 donne 1 et 6.'
    },
    {
      q: 'Dans l\'équation $3x^2 = 12$, combien y a-t-il de solutions réelles ?',
      options: [
        'Deux : 2 et −2',
        'Une seule : 2',
        'Une seule : 4',
        'Aucune, car il manque un terme en $x$'
      ],
      answer: 0,
      correction: 'On divise par 3, donc $x^2 = 4$. Les deux nombres dont le carré vaut 4 sont 2 et −2. Le discriminant n\'est pas nécessaire quand il n\'y a pas de terme en $x$.'
    },
    {
      q: 'Deux équipes posent ensemble 90 m de tube. La première en pose 14 m de plus que la seconde. Combien la seconde en pose-t-elle ?',
      options: ['31 m', '45 m', '52 m', '38 m'],
      answer: 3,
      correction: 'On note $x$ la longueur posée par la seconde équipe : $x + (x + 14) = 90$, donc $2x = 76$ et $x = 38$. La longueur de 52 m est celle de la première équipe.'
    },
    {
      q: 'Comment vérifier rapidement la solution d\'une équation ?',
      options: [
        'On refait le même calcul une seconde fois',
        'On contrôle que le résultat est un nombre entier',
        'On la remet dans l\'équation de départ',
        'On contrôle que le résultat est positif'
      ],
      answer: 2,
      correction: 'Si les deux membres sont égaux quand on remplace l\'inconnue, la valeur est bien une solution. Une solution peut être décimale ou négative, et refaire le même calcul peut répéter la même faute.'
    }
  ],

  exercices: [
    {
      titre: 'Partager un débit entre deux circuits',
      source: null,
      generate() {
        const c = pick([
          { t: 'Dans une école, une pompe alimente le circuit des salles et celui du gymnase', a: 'du gymnase', b: 'des salles' },
          { t: 'Dans un hôtel, une pompe alimente le circuit des chambres et celui du restaurant', a: 'du restaurant', b: 'des chambres' },
          { t: 'Dans un immeuble, une pompe alimente le circuit des logements et celui des commerces', a: 'des commerces', b: 'des logements' }
        ]);
        const k = rand(2, 4), x = 10 * rand(40, 150), d = 10 * rand(5, 30), tot = (k + 1) * x + d;
        return {
          statement: `${c.t}. Le débit total est de ${nb(tot)} L/h. D'après l'étude, le circuit ${c.b} a besoin de ${k} fois le débit du circuit ${c.a}, plus ${d} L/h.<br/><br/>Yanis doit régler le robinet d'équilibrage du circuit ${c.a}. Il note $x$ le débit de ce circuit et écrit une équation.<br/><br/><strong>Quel est le débit du circuit ${c.a}, en L/h ?</strong>`,
          answer: x, tolerance: 1, unit: 'L/h',
          pieges: [tot / (k + 1), (tot + d) / (k + 1), (tot - d) / k, k * x + d],
          hint: `Exprime le débit du circuit ${c.b} avec $x$. La somme des deux débits est égale au débit total.`,
          solution: [
            `Le circuit ${c.b} reçoit $${k}x + ${d}$. La somme donne le débit total :$$x + (${k}x + ${d}) = ${tot}$$`,
            `On regroupe les $x$, puis on isole :$$\\begin{aligned} ${k + 1}x + ${d} &= ${tot} \\\\[4pt] ${k + 1}x &= ${tot - d} \\\\[4pt] x &= \\dfrac{${tot - d}}{${k + 1}} = ${x}\\ \\text{L/h} \\end{aligned}$$`,
            `Vérification : l'autre circuit reçoit ${nb(k * x + d)} L/h, et ${nb(x)} + ${nb(k * x + d)} = ${nb(tot)} L/h.`
          ]
        };
      }
    },
    {
      titre: 'À partir de quand un contrat devient-il moins cher ?',
      source: null,
      generate() {
        const c = pick([
          { t: 'Une boulangerie compare deux contrats d\'électricité', ab: [180, 300], q: [2000, 9000] },
          { t: 'Un gîte rural compare deux contrats de gaz', ab: [120, 260], q: [5000, 14000] },
          { t: 'Un atelier de menuiserie compare deux contrats d\'électricité', ab: [150, 280], q: [3000, 12000] }
        ]);
        const p1 = rand(14, 19), e = rand(1, 3), p2 = p1 + e, ab2 = 10 * rand(c.ab[0] / 10, c.ab[1] / 10);
        let q, ab1;
        do { q = 100 * rand(c.q[0] / 100, c.q[1] / 100); ab1 = ab2 + q * e / 100; } while (Math.abs(ab1 / (p1 / 100) - q) < 50);
        return {
          statement: `${c.t} :<br/>• contrat A : abonnement de ${nb(ab1)} € par an, puis ${nb(p1 / 100, 2)} € par kWh ;<br/>• contrat B : abonnement de ${nb(ab2)} € par an, puis ${nb(p2 / 100, 2)} € par kWh.<br/><br/>Le contrat A a un abonnement plus cher, mais un kWh moins cher. Il devient intéressant au-delà d'une certaine consommation.<br/><br/><strong>Pour quelle consommation annuelle les deux contrats coûtent-ils le même prix, en kWh ?</strong>`,
          answer: q, tolerance: 1, unit: 'kWh',
          pieges: [(ab1 + ab2) / (e / 100), (ab1 - ab2) / ((p1 + p2) / 100), ab1 / (p1 / 100), (ab1 - ab2) * e / 100],
          hint: 'Note $x$ la consommation en kWh. Écris le coût de chaque contrat avec $x$, puis pose l\'égalité.',
          solution: [
            `On note $x$ la consommation en kWh. Les deux coûts sont égaux :$$${ab1} + ${fr(p1 / 100, 2)}x = ${ab2} + ${fr(p2 / 100, 2)}x$$`,
            `On regroupe les $x$ à droite et les nombres à gauche :$$\\begin{aligned} ${ab1} - ${ab2} &= (${fr(p2 / 100, 2)} - ${fr(p1 / 100, 2)})x \\\\[4pt] ${ab1 - ab2} &= ${fr(e / 100, 2)}x \\end{aligned}$$`,
            `On divise :$$x = \\dfrac{${ab1 - ab2}}{${fr(e / 100, 2)}} = ${q}\\ \\text{kWh}$$Au-dessus de cette consommation, le contrat A est le moins cher.`
          ]
        };
      }
    },
    {
      titre: 'Retrouver le détail d\'une livraison',
      source: null,
      generate() {
        const c = pick([
          { l: 'un hôtel en rénovation', o: 'ventilo-convecteurs', p: [[1.2, 2.5], [1.5, 3.2], [2, 3.5]] },
          { l: 'une école', o: 'radiateurs', p: [[0.8, 1.5], [1, 1.8], [1.2, 2]] },
          { l: 'un entrepôt', o: 'aérothermes', p: [[12, 20], [15, 25], [10, 18]] }
        ]);
        const dg = c.l === 'un entrepôt' ? 0 : 1;
        const [a, b] = pick(c.p), y = rand(4, 15);
        let x = rand(5, 18); if (x === y) x += 2;
        const n = x + y, tot = Math.round(10 * (a * x + b * y)) / 10, d = Math.round(10 * (b - a)) / 10, r = Math.round(10 * (tot - a * n)) / 10;
        return {
          statement: `Le bon de livraison pour ${c.l} est en partie effacé. On lit encore : ${n} ${c.o}, puissance totale ${nb(tot, dg)} kW. Il y a deux modèles, l'un de ${nb(a, dg)} kW et l'autre de ${nb(b, dg)} kW.<br/><br/>Avant de décharger, Chloé doit savoir combien d'appareils de chaque modèle elle doit trouver dans le camion. Elle écrit un système de deux équations.<br/><br/><strong>Combien y a-t-il d'appareils du modèle le plus puissant ?</strong>`,
          answer: y, tolerance: 0.1, unit: 'appareils',
          pieges: [x, n / 2, tot / b, n],
          hint: 'Une équation porte sur le nombre d\'appareils, l\'autre sur la puissance. Exprime ensuite le nombre de petits modèles avec le nombre de grands.',
          solution: [
            `On note $x$ le nombre d'appareils de ${nb(a, dg)} kW et $y$ le nombre d'appareils de ${nb(b, dg)} kW :$$\\begin{cases} x + y = ${n} \\\\ ${fr(a, dg)}x + ${fr(b, dg)}y = ${fr(tot, dg)} \\end{cases}$$`,
            `On remplace $x$ par $${n} - y$ :$$\\begin{aligned} ${fr(a, dg)}(${n} - y) + ${fr(b, dg)}y &= ${fr(tot, dg)} \\\\[4pt] ${fr(a * n, dg)} + ${fr(d, dg)}y &= ${fr(tot, dg)} \\end{aligned}$$`,
            `On isole $y$ :$$y = \\dfrac{${fr(r, dg)}}{${fr(d, dg)}} = ${y}$$`,
            `Vérification : il y a ${n} − ${y} = ${x} appareils du petit modèle, et la puissance totale est bien de ${nb(tot, dg)} kW.`
          ]
        };
      }
    },
    {
      titre: 'Dimensions d\'une gaine rectangulaire',
      source: null,
      generate() {
        const c = pick([
          { t: 'le faux plafond d\'un restaurant', h: [2, 4], e: [2, 5] },
          { t: 'le couloir d\'une clinique', h: [3, 6], e: [2, 6] },
          { t: 'le local technique d\'un cinéma', h: [5, 8], e: [3, 8] }
        ]);
        const h = rand(c.h[0], c.h[1]), e = rand(c.e[0], c.e[1]), s = h * (h + e), delta = e * e + 4 * s, rac = 2 * h + e;
        return {
          statement: `Une gaine rectangulaire doit passer dans ${c.t}. Pour respecter la vitesse d'air prévue, sa section doit être de ${s} dm². Pour garder la bonne forme, sa largeur doit dépasser sa hauteur de ${e} dm.<br/><br/>Rayan note $h$ la hauteur de la gaine, en dm. La largeur est donc $h + ${e}$, et il doit résoudre une équation du second degré.<br/><br/><strong>Quelle est la hauteur de la gaine, en dm ?</strong>`,
          answer: h, tolerance: 0.05, unit: 'dm',
          pieges: [h + e, -(h + e), Math.sqrt(s), rac - e],
          hint: 'La section est le produit de la largeur par la hauteur. Développe, puis ramène tout dans le même membre avant de calculer le discriminant.',
          solution: [
            `On écrit la section, puis on ramène tout à gauche :$$\\begin{aligned} h \\times (h + ${e}) &= ${s} \\\\[4pt] h^2 + ${e}h - ${s} &= 0 \\end{aligned}$$`,
            `On calcule le discriminant, avec $a = 1$, $b = ${e}$ et $c = -${s}$ :$$\\begin{aligned} \\Delta &= ${e}^2 - 4 \\times 1 \\times (-${s}) \\\\[4pt] \\Delta &= ${e * e} + ${4 * s} = ${delta} \\end{aligned}$$`,
            `La racine carrée de ${delta} est ${rac}. Les deux solutions sont :$$\\begin{aligned} h_1 &= \\dfrac{-${e} - ${rac}}{2} = -${h + e} \\\\[8pt] h_2 &= \\dfrac{-${e} + ${rac}}{2} = ${h} \\end{aligned}$$`,
            `Une hauteur est positive : on garde ${h} dm. Vérification : ${h} × ${h + e} = ${s} dm².`
          ]
        };
      }
    },
    {
      titre: 'Combien de solutions ?',
      type: 'libre',
      source: null,
      enonce: 'Un bureau d\'études a obtenu trois équations du second degré. Avant de les résoudre, on veut savoir combien de solutions elles ont.<br/><br/><strong>1. Calcule le discriminant de chaque équation :<br/>a) $x^2 - 8x + 15 = 0$<br/>b) $x^2 - 6x + 9 = 0$<br/>c) $x^2 + 2x + 5 = 0$<br/>2. Donne les solutions quand elles existent.<br/>3. Décris la position de chaque parabole par rapport à l\'axe horizontal.</strong>',
      correction: [
        '<strong>1.</strong> On applique $\\Delta = b^2 - 4ac$ :$$\\begin{aligned} \\text{a) } \\Delta &= (-8)^2 - 4 \\times 15 = 64 - 60 = 4 \\\\[4pt] \\text{b) } \\Delta &= (-6)^2 - 4 \\times 9 = 36 - 36 = 0 \\\\[4pt] \\text{c) } \\Delta &= 2^2 - 4 \\times 5 = 4 - 20 = -16 \\end{aligned}$$',
        '<strong>2.</strong> Pour a), la racine de 4 est 2 :$$x_1 = \\dfrac{8 - 2}{2} = 3 \\qquad x_2 = \\dfrac{8 + 2}{2} = 5$$Pour b), il y a une seule solution :$$x_0 = \\dfrac{6}{2} = 3$$Pour c), le discriminant est négatif : il n\'y a pas de solution réelle.',
        '<strong>3.</strong> La parabole a) coupe l\'axe horizontal en 3 et en 5. La parabole b) le touche en un seul point, en 3. La parabole c) reste entièrement au-dessus.'
      ]
    },
    {
      titre: 'Le prix d\'une intervention',
      type: 'libre',
      source: null,
      enonce: 'Une entreprise facture un forfait de déplacement, puis un prix par heure de travail. Une intervention de 3 h a coûté 209 €. Une intervention de 5 h a coûté 315 €.<br/><br/>Une cliente veut comprendre la facture avant de demander une intervention de 8 h.<br/><br/><strong>1. On note $f$ le forfait et $t$ le prix d\'une heure. Écris un système de deux équations.<br/>2. Résous-le par combinaison.<br/>3. Vérifie, puis calcule le prix d\'une intervention de 8 h.<br/>4. La cliente pense payer 8 fois le prix moyen d\'une heure de la première facture. De combien se trompe-t-elle ?</strong>',
      correction: [
        '<strong>1.</strong> Chaque facture donne une équation, en euros :$$\\begin{cases} f + 3t = 209 \\\\ f + 5t = 315 \\end{cases}$$',
        '<strong>2.</strong> On soustrait la première équation de la seconde. Le forfait disparaît :$$\\begin{aligned} 2t &= 315 - 209 = 106 \\\\[4pt] t &= 53 \\end{aligned}$$On remplace dans la première :$$f = 209 - 3 \\times 53 = 50$$Le forfait est de 50 € et l\'heure coûte 53 €.',
        '<strong>3.</strong> Vérification avec la seconde facture : $50 + 5 \\times 53 = 315$. Pour 8 h :$$50 + 8 \\times 53 = 474$$L\'intervention coûtera 474 €.',
        '<strong>4.</strong> Le prix moyen d\'une heure de la première facture comprend une part du forfait :$$\\dfrac{209}{3} \\times 8 \\approx 557{,}33$$Elle prévoit 83,33 € de trop environ, car le forfait n\'est payé qu\'une fois.'
      ]
    }
  ],

  probleme: {
    context: 'Une pompe alimente un réseau d\'arrosage. On note $q$ le débit en m³/h et $H$ la hauteur manométrique en mètres.<br/><br/>À la vitesse 1, la pompe fournit $H = 16 - q^2$. Le réseau demande $H = 4 + q^2$ : il faut élever l\'eau de 4 m, puis vaincre les pertes de charge.<br/><br/>À la vitesse 2, la pompe fournit $H = 19 - q^2$. L\'arrosage a besoin d\'un débit d\'au moins 2,6 m³/h.',
    figure: {
      svg: `
        <svg viewBox="0 0 360 262" role="img" aria-labelledby="peqp-t peqp-d">
          <title id="peqp-t">Courbes d'une pompe à deux vitesses et courbe du réseau</title>
          <desc id="peqp-d">Le débit est en abscisse et la hauteur en ordonnée. La courbe du réseau part de 4 m et monte. La courbe de la pompe à la vitesse 1 part de 16 m et descend. Celle de la vitesse 2 part de 19 m et descend. Chaque courbe de pompe coupe celle du réseau en un point.</desc>
          <path class="axe" d="M44 24V214H350"/>
          <path class="axe" d="M40 169H44M40 124H44M40 79H44M40 34H44M124 214V218M204 214V218M284 214V218"/>
          <path class="trait" d="M44 70L56 70.2L68 70.8L80 71.8L92 73.2L104 75.1L116 77.3L128 79.9L140 83L152 86.4L164 90.3L176 94.5L188 99.2L200 104.2L212 109.7L224 115.6L236 121.8L248 128.5L260 135.6L272 143.1L284 151L296 159.3L308 168L320 177.1L332 186.6"/>
          <path class="trait" d="M44 43L56 43.2L68 43.8L80 44.8L92 46.2L104 48.1L116 50.3L128 52.9L140 56L152 59.4L164 63.3L176 67.5L188 72.2L200 77.2L212 82.7L224 88.6L236 94.8L248 101.5L260 108.6L272 116.1L284 124L296 132.3L308 141L320 150.1L332 159.6"/>
          <path class="trait-doux" d="M44 178L56 177.8L68 177.2L80 176.2L92 174.8L104 172.9L116 170.7L128 168.1L140 165L152 161.6L164 157.8L176 153.5L188 148.8L200 143.8L212 138.3L224 132.4L236 126.2L248 119.5L260 112.4L272 104.9L284 97L296 88.7L308 80L320 70.9L332 61.4"/>
          <circle class="point" cx="240" cy="124" r="4.500"/>
          <circle class="point" cx="263.100" cy="110.500" r="4.500"/>
          <text class="texte" x="160" y="42" font-size="13">Vitesse 2</text>
          <text class="texte" x="56" y="90" font-size="13">Vitesse 1</text>
          <text class="texte-doux" x="56" y="196" font-size="13">Réseau</text>
          <text class="texte-doux" x="36" y="218" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="36" y="174" font-size="13" text-anchor="end">5</text>
          <text class="texte-doux" x="36" y="129" font-size="13" text-anchor="end">10</text>
          <text class="texte-doux" x="36" y="84" font-size="13" text-anchor="end">15</text>
          <text class="texte-doux" x="36" y="39" font-size="13" text-anchor="end">20</text>
          <text class="texte-doux" x="124" y="233" font-size="13" text-anchor="middle">1</text>
          <text class="texte-doux" x="204" y="233" font-size="13" text-anchor="middle">2</text>
          <text class="texte-doux" x="284" y="233" font-size="13" text-anchor="middle">3</text>
          <text class="texte-doux" x="8" y="14" font-size="13">Hauteur (m)</text>
          <text class="texte-doux" x="350" y="254" font-size="13" text-anchor="end">Débit (m³/h)</text>
        </svg>`,
      caption: 'Le point de fonctionnement est le croisement de la courbe de la pompe et de celle du réseau.'
    },
    tasks: [
      'Au point de fonctionnement, la pompe fournit la hauteur que le réseau demande. Écrire l\'équation vérifiée par $q$ à la vitesse 1.',
      'Résoudre cette équation, puis calculer la hauteur.',
      'Refaire le calcul pour la vitesse 2.',
      'Quelle vitesse faut-il choisir ? Vérifier avec le graphique.'
    ],
    solutions: [
      'Les deux hauteurs sont égales :$$16 - q^2 = 4 + q^2$$',
      'On regroupe les $q^2$ :$$\\begin{aligned} 2q^2 &= 12 \\\\[4pt] q^2 &= 6 \\\\[4pt] q &= \\sqrt{6} \\approx 2{,}45\\ \\text{m}^3\\text{/h} \\end{aligned}$$La valeur $-\\sqrt{6}$ est aussi solution de l\'équation, mais un débit négatif n\'a pas de sens ici. On calcule la hauteur avec $q^2 = 6$ :$$H = 16 - 6 = 10\\ \\text{m}$$Le réseau donne la même valeur : $4 + 6 = 10$ m.',
      'À la vitesse 2 :$$\\begin{aligned} 19 - q^2 &= 4 + q^2 \\\\[4pt] 2q^2 &= 15 \\\\[4pt] q &= \\sqrt{7{,}5} \\approx 2{,}74\\ \\text{m}^3\\text{/h} \\end{aligned}$$La hauteur vaut $19 - 7{,}5 = 11{,}5$ m.',
      'À la vitesse 1, le débit est de 2,45 m³/h, moins que les 2,6 m³/h demandés. Il faut la vitesse 2, qui donne 2,74 m³/h. Sur le graphique, le second croisement est plus à droite et plus haut que le premier : le débit et la hauteur augmentent.'
    ],
    finalAnswer: 'Vitesse 1 : 2,45 m³/h sous 10 m. Vitesse 2 : 2,74 m³/h sous 11,5 m. Il faut choisir la vitesse 2.'
  }
});
