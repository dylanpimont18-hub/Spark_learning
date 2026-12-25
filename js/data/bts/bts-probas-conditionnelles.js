/* =========================================================
   Spark Learning – data/bts/bts-probas-conditionnelles.js
   Maths : probabilités conditionnelles
   ========================================================= */

window.MODULES.push({
  id: 'bts-probas-conditionnelles',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Probabilités conditionnelles',
  subtitle: 'Arbre pondéré, probabilités totales, recherche de la cause',
  keywords: ['Probabilité conditionnelle', 'Arbre pondéré', 'Probabilités totales', 'Indépendance', 'Recherche de cause', 'Tableau croisé'],

  cours: {
    intro: 'Dans la salle des machines d\'un supermarché, un détecteur signale une fuite de fluide frigorigène. Sa notice annonce qu\'il repère 96 % des fuites.<br/><br/>Le technicien doit-il conclure qu\'il y a 96 % de chances que la fuite soit réelle ? Non, et l\'écart est grand. Les probabilités conditionnelles permettent de calculer la bonne valeur.',
    principe: 'Une <strong>probabilité conditionnelle</strong> se calcule en sachant déjà quelque chose. On ne regarde plus tous les cas possibles, mais seulement ceux où la condition est vraie.<br/><br/><strong>Lire un énoncé.</strong> « Parmi les vannes du fournisseur A, 2 % sont défectueuses » donne une probabilité sachant A. « 2 % des vannes sont défectueuses et viennent de A » donne la probabilité des deux événements à la fois. Le mot « parmi » annonce une condition.<br/><br/><strong>L\'arbre pondéré.</strong> On écrit d\'abord les causes, puis les effets. Le long d\'un chemin, on multiplie. Entre plusieurs chemins qui mènent au même résultat, on additionne. Les branches qui partent d\'un même point ont une somme égale à 1.<br/><br/><strong>Remonter à la cause.</strong> Une fois l\'effet constaté, la probabilité d\'une cause est la part de son chemin dans le total des chemins qui mènent à cet effet.',
    diagram: {
      title: 'Arbre pondéré du détecteur de fuite',
      svg: `
        <svg viewBox="0 0 360 250" role="img" aria-labelledby="pc-t pc-d">
          <title id="pc-t">Arbre pondéré : fuite réelle ou non, puis alarme ou non</title>
          <desc id="pc-d">Deux premières branches : fuite, 0,05, et pas de fuite, 0,95. Après une fuite : alarme 0,96 et pas d\'alarme 0,04. Sans fuite : alarme 0,06 et pas d\'alarme 0,94. À droite, le produit de chaque chemin.</desc>
          <path class="trait" d="M14 125L104 66M134 58L214 34M14 125L104 184M134 184L214 160"/>
          <path class="trait-doux" d="M134 66L214 90M134 192L214 216"/>
          <text class="texte" x="119" y="67" font-size="15" text-anchor="middle">F</text>
          <text class="texte" x="119" y="193" font-size="15" text-anchor="middle">F̄</text>
          <text class="texte" x="226" y="37" font-size="15" text-anchor="middle">A</text>
          <text class="texte" x="226" y="97" font-size="15" text-anchor="middle">Ā</text>
          <text class="texte" x="226" y="163" font-size="15" text-anchor="middle">A</text>
          <text class="texte" x="226" y="223" font-size="15" text-anchor="middle">Ā</text>
          <text class="texte" x="46" y="82" font-size="13" text-anchor="middle">0,05</text>
          <text class="texte" x="46" y="176" font-size="13" text-anchor="middle">0,95</text>
          <text class="texte" x="166" y="36" font-size="13" text-anchor="middle">0,96</text>
          <text class="texte" x="166" y="96" font-size="13" text-anchor="middle">0,04</text>
          <text class="texte" x="166" y="162" font-size="13" text-anchor="middle">0,06</text>
          <text class="texte" x="166" y="222" font-size="13" text-anchor="middle">0,94</text>
          <text class="accent" x="246" y="37" font-size="13">0,048</text>
          <text class="texte-doux" x="246" y="97" font-size="13">0,002</text>
          <text class="accent" x="246" y="163" font-size="13">0,057</text>
          <text class="texte-doux" x="246" y="223" font-size="13">0,893</text>
          <path class="trait-doux" d="M290 32H298V158H290M298 95H304"/>
          <text class="texte" x="308" y="91" font-size="13">P(A) =</text>
          <text class="texte" x="308" y="108" font-size="13">0,105</text>
        </svg>`,
      caption: 'F : fuite réelle ; A : alarme ; une barre désigne l\'événement contraire. Les deux chemins orange mènent à une alarme.'
    },
    definitions: [
      { term: 'Probabilité de $A$ sachant $B$', def: 'Probabilité que $A$ se réalise quand on sait que $B$ est réalisé. Elle se note $P_B(A)$ ; on trouve aussi l\'écriture $P(A\\,|\\,B)$.' },
      { term: 'Intersection $A \\cap B$', def: 'Événement « $A$ et $B$ se réalisent tous les deux ». Sur un arbre, c\'est un chemin complet.' },
      { term: 'Événement contraire $\\overline{A}$', def: 'Événement « $A$ ne se réalise pas ». Sa probabilité vaut $1 - P(A)$.' },
      { term: 'Partition', def: 'Découpage de tous les cas en situations qui ne se recouvrent pas et dont une est toujours vraie : fournisseur A ou B ; fuite ou pas de fuite.' },
      { term: 'Probabilités totales', def: 'Règle qui donne la probabilité d\'un effet en additionnant les chemins qui y mènent, un par cause possible.' },
      { term: 'Événements indépendants', def: 'Savoir que l\'un est réalisé ne change pas la probabilité de l\'autre : $P_B(A) = P(A)$.' }
    ],
    formulas: [
      { tex: 'P_B(A) = \\dfrac{P(A \\cap B)}{P(B)}', legende: '$P_B(A)$ : probabilité de $A$ sachant $B$<br/>$P(A \\cap B)$ : probabilité que $A$ et $B$ soient réalisés<br/>$P(B)$ : probabilité de la condition, non nulle' },
      { tex: 'P(A \\cap B) = P(B) \\times P_B(A)', legende: 'On multiplie le long d\'un chemin de l\'arbre.' },
      { tex: '\\begin{aligned} P(A) = {} & P(B) \\times P_B(A) \\\\[4pt] & + P(\\overline{B}) \\times P_{\\overline{B}}(A) \\end{aligned}', legende: 'Probabilités totales, avec deux causes possibles : $B$ et son contraire $\\overline{B}$. Avec trois causes, on additionne trois chemins.' },
      { tex: 'P(A \\cap B) = P(A) \\times P(B)', legende: 'Vrai seulement si $A$ et $B$ sont indépendants. Cette égalité sert aussi à tester l\'indépendance.' }
    ],
    method: {
      title: 'Résoudre un problème avec un arbre',
      steps: [
        'Nommer les événements par une lettre et traduire chaque pourcentage de l\'énoncé : « parmi » annonce une probabilité conditionnelle.',
        'Tracer l\'arbre : les causes en premier, les effets ensuite. Compléter les branches pour que chaque nœud ait une somme de 1.',
        'Multiplier le long de chaque chemin utile.',
        'Additionner les chemins qui mènent à l\'effet étudié : on obtient sa probabilité totale.',
        'Pour remonter à une cause, diviser son chemin par cette probabilité totale.',
        'Conclure par une phrase qui répond à la question de l\'exploitant.'
      ]
    },
    example: {
      statement: 'Une entreprise achète ses vannes à deux fournisseurs : 60 % chez A et 40 % chez B. Parmi les vannes de A, 2 % ont un défaut. Parmi celles de B, 5 % ont un défaut.<br/><br/>On prend une vanne au hasard dans le stock. Calculer la probabilité qu\'elle ait un défaut. Elle a un défaut : calculer la probabilité qu\'elle vienne de B.',
      steps: [
        'Traduction, avec $D$ : « la vanne a un défaut » :$$\\begin{aligned} P(A) &= 0{,}60 & P_A(D) &= 0{,}02 \\\\[4pt] P(B) &= 0{,}40 & P_B(D) &= 0{,}05 \\end{aligned}$$',
        'Les deux chemins qui mènent à un défaut :$$\\begin{aligned} P(A \\cap D) &= 0{,}60 \\times 0{,}02 = 0{,}012 \\\\[4pt] P(B \\cap D) &= 0{,}40 \\times 0{,}05 = 0{,}020 \\end{aligned}$$',
        'Probabilités totales :$$P(D) = 0{,}012 + 0{,}020 = 0{,}032$$',
        'On remonte à la cause :$$\\begin{aligned} P_D(B) &= \\dfrac{P(B \\cap D)}{P(D)} \\\\[8pt] P_D(B) &= \\dfrac{0{,}020}{0{,}032} = 0{,}625 \\end{aligned}$$'
      ],
      answer: 'Une vanne du stock a un défaut dans 3,2 % des cas. Quand c\'est le cas, elle vient du fournisseur B avec une probabilité de 62,5 %, alors que B ne fournit que 40 % des vannes.'
    },
    piege: '<strong>Inverser la condition.</strong> Le détecteur du schéma sonne pour 96 % des fuites : $P_F(A) = 0{,}96$. Mais, quand il sonne, la fuite n\'est réelle que dans 46 % des cas :$$P_A(F) = \\dfrac{0{,}048}{0{,}105} \\approx 0{,}46$$Les fuites sont rares, donc les fausses alarmes sont plus nombreuses que les vraies. Avant de calculer, écris la condition en toutes lettres : « je sais que… ».',
    recap: [
      'Sachant $B$, on ne garde que les cas où $B$ est réalisé : $P_B(A)$ est la part de $A$ parmi ces cas.',
      'Sur un arbre, on multiplie le long d\'un chemin et on additionne les chemins qui mènent au même résultat.',
      'Pour remonter d\'un effet à sa cause, on divise le chemin de cette cause par la probabilité totale de l\'effet.',
      '$P_B(A)$ et $P_A(B)$ répondent à deux questions différentes et sont rarement égales.',
      'Deux événements sont indépendants si la probabilité que les deux se réalisent est le produit de leurs probabilités.'
    ]
  },

  quiz: [
    {
      q: 'Dans un parc de chaudières, 30 % des pannes viennent du circulateur. Parmi ces pannes, 80 % sont réparées dès la première visite. Quelle est la probabilité qu\'une panne vienne du circulateur et soit réparée dès la première visite ?',
      options: ['0,80', '0,50', '0,375', '0,24'],
      answer: 3,
      correction: 'On multiplie le long du chemin : $0{,}30 \\times 0{,}80 = 0{,}24$. La valeur 0,80 est la probabilité d\'être réparée sachant que la panne vient du circulateur.'
    },
    {
      q: 'Un rapport indique : « Parmi les chaudières de plus de 15 ans, 12 % ont une panne dans l\'année. » On note $V$ : « plus de 15 ans » et $N$ : « panne dans l\'année ». Que vaut 0,12 ?',
      options: ['$P_V(N)$', '$P_N(V)$', '$P(V \\cap N)$', '$P(N)$'],
      answer: 0,
      correction: 'Le mot « parmi » donne la condition : on sait que la chaudière a plus de 15 ans. $P_N(V)$ répondrait à une autre question : parmi les pannes, quelle part concerne de vieilles chaudières ?'
    },
    {
      q: 'Un détecteur signale 96 % des fuites réelles. On note $F$ : « fuite » et $A$ : « alarme ». Quelle égalité peut-on en déduire sans autre donnée ?',
      options: ['$P_A(F) = 0{,}96$', '$P_{\\overline{F}}(A) = 0{,}04$', '$P_F(\\overline{A}) = 0{,}04$', '$P(A) = 0{,}96$'],
      answer: 2,
      correction: 'Les deux branches qui partent de $F$ ont une somme de 1. La probabilité d\'une fausse alarme, $P_{\\overline{F}}(A)$, est une donnée différente : elle n\'est pas le complément de 96 %.'
    },
    {
      q: 'Dans un hôtel, 70 % des climatiseurs sont récents et 2 % d\'entre eux tombent en panne pendant l\'été. Les autres sont anciens et 10 % d\'entre eux tombent en panne. Quelle est la probabilité qu\'un climatiseur pris au hasard tombe en panne ?',
      options: ['0,030', '0,044', '0,060', '0,120'],
      answer: 1,
      correction: 'On additionne les deux chemins :$$0{,}70 \\times 0{,}02 + 0{,}30 \\times 0{,}10 = 0{,}044$$La valeur 0,060 est la moyenne simple de 2 % et 10 % : elle oublie qu\'il y a plus d\'appareils récents.'
    },
    {
      q: 'Dans le même hôtel, 1,4 % des climatiseurs sont récents et en panne, 3 % sont anciens et en panne. Un climatiseur est en panne. Quelle est la probabilité qu\'il soit ancien ?',
      options: ['3 %', '10 %', '30 %', '68 %'],
      answer: 3,
      correction: 'On divise le chemin « ancien et en panne » par le total des pannes :$$\\dfrac{0{,}03}{0{,}014 + 0{,}03} = 0{,}68$$La valeur 3 % est la probabilité d\'être à la fois ancien et en panne, sans rien savoir de l\'appareil.'
    },
    {
      q: 'Un détecteur repère presque toutes les fuites, pourtant la plupart de ses alarmes sont fausses. Quelle explication est possible ?',
      options: [
        'Les fuites sont rares dans l\'installation surveillée',
        'Le détecteur laisse passer la plupart des fuites réelles',
        'Les fuites et les alarmes sont des événements indépendants',
        'La somme des branches de l\'arbre est supérieure à 1'
      ],
      answer: 0,
      correction: 'Quand les fuites sont rares, un petit pourcentage de fausses alarmes, appliqué à un très grand nombre de situations sans fuite, produit plus d\'alarmes que les fuites réelles.'
    },
    {
      q: 'Sur une année, la pompe d\'un réseau tombe en panne avec une probabilité de 0,10 et son régulateur avec une probabilité de 0,20. Les deux tombent en panne la même année avec une probabilité de 0,05. Ces deux pannes sont-elles indépendantes ?',
      options: [
        'Oui, car les deux appareils sont différents',
        'Non, car 0,05 est différent de 0,30',
        'Non, car 0,05 est différent de 0,02',
        'Oui, car 0,05 est plus petit que 0,10 et que 0,20'
      ],
      answer: 2,
      correction: 'Si elles étaient indépendantes, la probabilité des deux pannes serait $0{,}10 \\times 0{,}20 = 0{,}02$. On observe 0,05 : une panne augmente donc les chances de l\'autre. Le nombre 0,30 est une somme, il ne sert pas à tester l\'indépendance.'
    },
    {
      q: 'Une chaufferie a deux pompes, dont une de secours. Chacune est hors service avec une probabilité de 0,04, indépendamment de l\'autre. Quelle est la probabilité que les deux soient hors service en même temps ?',
      options: ['0,0800', '0,0016', '0,0400', '0,0784'],
      answer: 1,
      correction: 'Les événements sont indépendants : $0{,}04 \\times 0{,}04 = 0{,}0016$. La valeur 0,0784 est la probabilité qu\'au moins une des deux pompes soit hors service.'
    },
    {
      q: 'Un technicien relève 200 températures, dont 80 dans l\'aile nord. Au total, 30 relevés sont hors consigne, dont 20 dans l\'aile nord. On choisit un relevé au hasard dans l\'aile nord. Quelle est la probabilité qu\'il soit hors consigne ?',
      options: ['0,25', '0,10', '0,15', '0,67'],
      answer: 0,
      correction: 'On ne garde que les 80 relevés de l\'aile nord : $\\dfrac{20}{80} = 0{,}25$. La valeur 0,67 vient de $\\dfrac{20}{30}$ : c\'est la part de l\'aile nord parmi les relevés hors consigne, donc la condition inverse.'
    }
  ],

  exercices: [
    {
      titre: 'Lire un tableau d\'interventions',
      source: null,
      generate() {
        const cas = pick([
          { qui: 'Nora, responsable d\'un service de dépannage, relit le bilan de l\'hiver', o: 'dépannages', a: 'concernent une pompe à chaleur', b: 'ont demandé une seconde visite', qa: 'un dépannage de pompe à chaleur', qb: 'ait demandé une seconde visite' },
          { qui: 'Un bailleur social étudie les visites d\'entretien de ses chaudières', o: 'visites', a: 'concernent une chaudière de plus de 15 ans', b: 'ont révélé un défaut', qa: 'une visite de chaudière de plus de 15 ans', qb: 'ait révélé un défaut' },
          { qui: 'Un exploitant de réseau de chaleur étudie les alarmes de ses sous-stations', o: 'alarmes', a: 'viennent d\'une sous-station ancienne', b: 'ont demandé un déplacement', qa: 'une alarme venue d\'une sous-station ancienne', qb: 'ait demandé un déplacement' }
        ]);
        let n, na, nab, nb2, ans, pieges;
        do {
          n = 10 * rand(20, 60); na = Math.round(n * randFloat(0.25, 0.55, 2));
          nab = Math.round(na * randFloat(0.15, 0.5, 2)); nb2 = nab + Math.round((n - na) * randFloat(0.05, 0.3, 2));
          ans = parseFloat((100 * nab / na).toFixed(1));
          pieges = [100 * nab / nb2, 100 * nab / n, 100 * nb2 / n];
        } while (pieges.some(p => Math.abs(p - ans) < 1));
        return {
          statement: `${cas.qui}. Sur ${n} ${cas.o}, ${na} ${cas.a} et ${nb2} ${cas.b}. De plus, ${nab} ${cas.o} sont dans les deux cas à la fois.<br/><br/>On choisit au hasard ${cas.qa}.<br/><br/><strong>Quelle est la probabilité qu\'${cas.qa.startsWith('une') ? 'elle' : 'il'} ${cas.qb} ? Donne-la en pourcentage, arrondi au dixième.</strong>`,
          answer: ans, tolerance: 0.15, unit: '%', pieges,
          hint: 'La condition est déjà connue par le choix effectué. Sur combien de cas ce choix porte-t-il ? C\'est ce nombre qui va au dénominateur.',
          solution: [
            `On choisit seulement parmi les ${na} cas qui vérifient la condition. Parmi eux, ${nab} vérifient aussi le second critère.`,
            `Probabilité conditionnelle :$$\\begin{aligned} p &= \\dfrac{${nab}}{${na}} \\\\[8pt] p &= ${fr(ans, 1)}\\ \\% \\end{aligned}$$`,
            `Diviser par ${nb2} donnerait la condition inverse, et diviser par ${n} la probabilité des deux critères à la fois.`
          ]
        };
      }
    },
    {
      titre: 'Taux de défaut d\'un stock',
      source: null,
      generate() {
        const cas = pick([
          { o: 'têtes thermostatiques', qui: 'Un plombier chauffagiste', d: 'fuient ou se bloquent à la pose', s: 'une tête prise au hasard soit défectueuse' },
          { o: 'sondes de température', qui: 'Une entreprise de régulation', d: 'sont hors tolérance', s: 'une sonde prise au hasard soit hors tolérance' },
          { o: 'filtres à air', qui: 'Le service technique d\'un hôpital', d: 'arrivent avec un joint abîmé', s: 'un filtre pris au hasard ait un joint abîmé' }
        ]);
        let p, d1, d2, ans, pieges;
        do {
          p = 5 * rand(5, 16); d1 = rand(1, 4); d2 = rand(5, 9);
          ans = parseFloat(((p * d1 + (100 - p) * d2) / 100).toFixed(2));
          pieges = [(d1 + d2) / 2, d1 + d2, ((100 - p) * d1 + p * d2) / 100];
        } while (pieges.some(x => Math.abs(x - ans) < 0.15));
        const q = 100 - p;
        return {
          statement: `${cas.qui} achète ses ${cas.o} à deux fournisseurs. Le premier livre ${p} % du stock, le second livre le reste. Le contrôle à la réception montre que ${d1} % des pièces du premier fournisseur ${cas.d}, contre ${d2} % pour le second.<br/><br/>Les pièces des deux fournisseurs sont mélangées dans le même casier.<br/><br/><strong>Quelle est la probabilité qu\'${cas.s} ? Donne-la en pourcentage, arrondi au centième.</strong>`,
          answer: ans, tolerance: 0.02, unit: '%', pieges,
          hint: 'Trace un arbre : le fournisseur en premier, le défaut ensuite. Deux chemins mènent à une pièce défectueuse.',
          solution: [
            `Part du second fournisseur :$$100 - ${p} = ${q}\\ \\%$$`,
            `Chemins qui mènent à un défaut $D$ :$$\\begin{aligned} P(F_1 \\cap D) &= ${fr(p / 100, 2)} \\times ${fr(d1 / 100, 2)} = ${fr(p * d1 / 10000, 4)} \\\\[4pt] P(F_2 \\cap D) &= ${fr(q / 100, 2)} \\times ${fr(d2 / 100, 2)} = ${fr(q * d2 / 10000, 4)} \\end{aligned}$$`,
            `Probabilités totales :$$\\begin{aligned} P(D) &= ${fr(p * d1 / 10000, 4)} + ${fr(q * d2 / 10000, 4)} \\\\[4pt] P(D) &= ${fr(ans / 100, 4)} \\end{aligned}$$soit ${nb(ans, 2)} %.`
          ]
        };
      }
    },
    {
      titre: 'L\'alarme est-elle vraie ?',
      source: null,
      generate() {
        const cas = pick([
          { i: 'Un détecteur surveille les fuites de fluide frigorigène dans la salle des machines d\'un entrepôt', v: 'une fuite existe réellement' },
          { i: 'Un capteur de pression surveille l\'encrassement des filtres d\'une centrale de traitement d\'air', v: 'le filtre est réellement encrassé' },
          { i: 'Un détecteur surveille les fuites de gaz dans la chaufferie d\'un lycée', v: 'une fuite existe réellement' }
        ]);
        let p, s, f, vrai, faux, tot, ans, pieges;
        do {
          p = rand(3, 15); s = rand(90, 99); f = rand(2, 9);
          vrai = p * s / 10000; faux = (100 - p) * f / 10000; tot = vrai + faux;
          ans = parseFloat((100 * vrai / tot).toFixed(1));
          pieges = [s, 100 * vrai, 100 - f, 100 * tot];
        } while (pieges.some(x => Math.abs(x - ans) < 1.5));
        return {
          statement: `${cas.i}. D\'après les historiques, dans ${p} % des contrôles, ${cas.v}. L\'alarme se déclenche alors dans ${s} % des cas. Quand il n\'y a aucun problème, elle se déclenche quand même dans ${f} % des cas.<br/><br/>Ce matin, l\'alarme est active. Avant d\'arrêter l\'installation, le technicien évalue le risque.<br/><br/><strong>Quelle est la probabilité que le problème soit réel, sachant que l\'alarme est active ? Donne-la en pourcentage, arrondi au dixième.</strong>`,
          answer: ans, tolerance: 0.3, unit: '%', pieges,
          hint: 'Calcule d\'abord la probabilité totale d\'une alarme, avec deux chemins : le problème est réel, ou il ne l\'est pas. Compare ensuite le premier chemin à ce total.',
          solution: [
            `On note $R$ : « le problème est réel » et $A$ : « l\'alarme est active ». Chemin d\'une alarme justifiée :$$P(R \\cap A) = ${fr(p / 100, 2)} \\times ${fr(s / 100, 2)} = ${fr(vrai, 4)}$$`,
            `Chemin d\'une fausse alarme :$$P(\\overline{R} \\cap A) = ${fr(1 - p / 100, 2)} \\times ${fr(f / 100, 2)} = ${fr(faux, 4)}$$`,
            `Probabilité totale d\'une alarme :$$P(A) = ${fr(vrai, 4)} + ${fr(faux, 4)} = ${fr(tot, 4)}$$`,
            `On remonte à la cause :$$\\begin{aligned} P_A(R) &= \\dfrac{P(R \\cap A)}{P(A)} \\\\[8pt] P_A(R) &= \\dfrac{${fr(vrai, 4)}}{${fr(tot, 4)}} \\end{aligned}$$soit ${nb(ans, 1)} %.`
          ]
        };
      }
    },
    {
      titre: 'Deux appareils pour plus de sécurité',
      source: null,
      generate() {
        const cas = pick([
          { l: 'La chaufferie d\'un hôpital possède deux chaudières', a: 'la première', b: 'la seconde, plus ancienne,', s: 'Une seule suffit pour chauffer le bâtiment', q: 'le bâtiment soit chauffé' },
          { l: 'Le réseau d\'eau glacée d\'un centre de données a deux pompes', a: 'la pompe principale', b: 'la pompe de secours', s: 'Une seule suffit pour assurer le débit', q: 'le débit soit assuré' },
          { l: 'Une chambre froide de pharmacie est équipée de deux groupes frigorifiques', a: 'le groupe principal', b: 'le groupe de secours', s: 'Un seul suffit pour tenir la température', q: 'la température soit tenue' }
        ]);
        const a = rand(3, 7), b = rand(8, 14);
        const ans = parseFloat((100 - a * b / 100).toFixed(2));
        return {
          statement: `${cas.l}. Un jour donné, ${cas.a} est hors service avec une probabilité de ${a} %, et ${cas.b} avec une probabilité de ${b} %. On suppose ces deux événements indépendants. ${cas.s}.<br/><br/>L\'exploitant doit annoncer un taux de disponibilité à son client.<br/><br/><strong>Quelle est la probabilité que ${cas.q} ce jour-là ? Donne-la en pourcentage, arrondi au centième.</strong>`,
          answer: ans, tolerance: 0.02, unit: '%',
          pieges: [100 - a - b, (100 - a) * (100 - b) / 100, 100 - (a + b) / 2],
          hint: 'Il est plus simple de calculer la probabilité du contraire : les deux appareils sont hors service en même temps.',
          solution: [
            'Le service n\'est interrompu que si les deux appareils sont hors service. Les événements sont indépendants, donc on multiplie :',
            `$$${fr(a / 100, 2)} \\times ${fr(b / 100, 2)} = ${fr(a * b / 10000, 4)}$$`,
            `Probabilité de l\'événement contraire :$$1 - ${fr(a * b / 10000, 4)} = ${fr(1 - a * b / 10000, 4)}$$soit ${nb(ans, 2)} %.`
          ]
        };
      }
    },
    {
      titre: 'Un contrat d\'entretien est-il utile ?',
      type: 'libre',
      source: null,
      enonce: 'Un syndic gère 400 chaudières individuelles. L\'an dernier, 300 étaient sous contrat d\'entretien : 18 ont eu une panne. Les 100 autres n\'étaient pas entretenues : 14 ont eu une panne.<br/><br/>Un copropriétaire affirme : « La plupart des pannes ont touché des chaudières entretenues, donc le contrat ne sert à rien. »<br/><br/>On choisit une chaudière au hasard. On note $E$ : « elle est entretenue » et $N$ : « elle a eu une panne ».<br/><br/><strong>1. Calcule la probabilité d\'une panne.<br/>2. Calcule la probabilité d\'une panne pour une chaudière entretenue, puis pour une chaudière non entretenue.<br/>3. La panne et l\'entretien sont-ils indépendants ?<br/>4. Que répondre au copropriétaire ?</strong>',
      correction: [
        '<strong>1.</strong> Il y a eu $18 + 14 = 32$ pannes :$$P(N) = \\dfrac{32}{400} = 0{,}08$$',
        '<strong>2.</strong> On ne garde à chaque fois que le groupe concerné :$$\\begin{aligned} P_E(N) &= \\dfrac{18}{300} = 0{,}06 \\\\[8pt] P_{\\overline{E}}(N) &= \\dfrac{14}{100} = 0{,}14 \\end{aligned}$$',
        '<strong>3.</strong> $P_E(N) = 0{,}06$ est différent de $P(N) = 0{,}08$. Savoir que la chaudière est entretenue change la probabilité d\'une panne : les deux événements ne sont pas indépendants.',
        '<strong>4.</strong> Son constat est exact : 18 pannes sur 32, soit 56 %, concernent des chaudières entretenues. Mais cela vient de leur grand nombre : elles sont trois fois plus nombreuses que les autres.<br/><br/>La bonne comparaison est celle de la question 2. Une chaudière non entretenue est tombée en panne plus de deux fois plus souvent, 14 % contre 6 %. Ces chiffres sont en faveur du contrat. Ils ne prouvent pas à eux seuls la cause : les chaudières non entretenues peuvent aussi être plus anciennes.'
      ]
    }
  ],

  probleme: {
    context: 'Une société de maintenance analyse les pannes de pompes à chaleur de ses clients. L\'origine est électrique dans 50 % des cas, hydraulique dans 30 % des cas, et liée au circuit frigorifique dans 20 % des cas.<br/><br/>La panne est réparée dès la première visite dans 90 % des cas si elle est électrique, 70 % si elle est hydraulique et 40 % si elle vient du circuit frigorifique. On note $E$, $H$ et $C$ les trois origines, et $R$ : « réparée dès la première visite ».',
    tasks: [
      'Calculer la probabilité de chacun des trois chemins qui mènent à $R$.',
      'En déduire la probabilité qu\'une panne soit réparée dès la première visite.',
      'Une panne n\'a pas été réparée à la première visite. Calculer la probabilité qu\'elle vienne du circuit frigorifique, au centième.',
      'Deux pannes indépendantes arrivent le même jour. Calculer la probabilité qu\'elles soient toutes les deux réparées dès la première visite, au centième.',
      'Le chef d\'équipe veut réduire le nombre de secondes visites. Sur quelle origine doit-il agir en priorité ?'
    ],
    solutions: [
      'On multiplie le long de chaque chemin :$$\\begin{aligned} P(E \\cap R) &= 0{,}50 \\times 0{,}90 = 0{,}45 \\\\[4pt] P(H \\cap R) &= 0{,}30 \\times 0{,}70 = 0{,}21 \\\\[4pt] P(C \\cap R) &= 0{,}20 \\times 0{,}40 = 0{,}08 \\end{aligned}$$',
      'Les trois origines forment une partition. On additionne :$$P(R) = 0{,}45 + 0{,}21 + 0{,}08 = 0{,}74$$',
      'Probabilité d\'une panne non réparée :$$P(\\overline{R}) = 1 - 0{,}74 = 0{,}26$$Chemin « circuit frigorifique et non réparée » :$$P(C \\cap \\overline{R}) = 0{,}20 \\times 0{,}60 = 0{,}12$$On remonte à la cause :$$P_{\\overline{R}}(C) = \\dfrac{0{,}12}{0{,}26} \\approx 0{,}46$$',
      'Les deux pannes sont indépendantes :$$0{,}74 \\times 0{,}74 \\approx 0{,}55$$',
      'Parmi les pannes non réparées à la première visite, 0,12 vient du circuit frigorifique, 0,09 de l\'hydraulique et 0,05 de l\'électrique. Le circuit frigorifique est la première cause de seconde visite, alors qu\'il est l\'origine la moins fréquente. C\'est là qu\'il faut agir en priorité : outillage, pièces dans le véhicule, formation.'
    ],
    finalAnswer: 'La société répare 74 % des pannes dès la première visite. Une panne qui demande une seconde visite vient du circuit frigorifique dans 46 % des cas environ : c\'est la priorité d\'action.'
  }
});
