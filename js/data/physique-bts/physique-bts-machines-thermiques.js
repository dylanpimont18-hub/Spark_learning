/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-machines-thermiques.js
   Physique-chimie : second principe, moteurs, pompes à chaleur
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-machines-thermiques',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Machines thermiques et second principe',
  subtitle: 'Moteurs, pompes à chaleur, réfrigérateurs et limites de Carnot',
  keywords: ['Second principe', 'Machine ditherme', 'Pompe à chaleur', 'Coefficient de performance', 'Rendement de Carnot', 'Irréversibilité'],

  cours: {
    intro: 'Un radiateur électrique donne 1 kWh de chaleur pour 1 kWh consommé. Une pompe à chaleur en donne 3 ou 4. Elle ne crée pourtant pas d\'énergie.<br/><br/>D\'où vient le reste ? Et pourquoi cette même machine devient-elle moins efficace les jours de grand froid ? Les deux principes de la thermodynamique répondent à ces questions.',
    principe: '<strong>La chaleur a un sens naturel.</strong> Elle passe toute seule du corps chaud vers le corps froid, jamais l\'inverse. C\'est une forme du second principe. Pour la faire remonter du froid vers le chaud, il faut fournir un travail.<br/><br/><strong>Deux sortes de machines.</strong> Une machine thermique échange de l\'énergie avec une source chaude et une source froide.<br/><br/>• Un <strong>moteur</strong> laisse la chaleur descendre du chaud vers le froid et récupère au passage un travail.<br/><br/>• Une <strong>pompe à chaleur</strong> ou un <strong>réfrigérateur</strong> fait l\'inverse : elle reçoit un travail et remonte la chaleur du froid vers le chaud. Ce sont deux usages de la même machine. Le chauffage utilise la chaleur rejetée au chaud, le réfrigérateur utilise la chaleur prise au froid.<br/><br/><strong>Une limite infranchissable.</strong> Le premier principe dit que l\'énergie se conserve. Le second fixe un maximum aux performances, qui ne dépend que des deux températures. Aucune machine ne le dépasse. Les machines réelles restent en dessous à cause des frottements et des écarts de température dans les échangeurs.',
    diagram: {
      title: 'Moteur et pompe à chaleur : des échanges inversés',
      svg: `
        <svg viewBox="0 0 360 248" role="img" aria-labelledby="mt-de-t mt-de-d">
          <title id="mt-de-t">Échanges d'énergie d'un moteur et d'une pompe à chaleur</title>
          <desc id="mt-de-d">À gauche, le moteur reçoit la chaleur Qc de la source chaude, cède la chaleur Qf à la source froide et fournit un travail W. À droite, la pompe à chaleur reçoit un travail W, prélève la chaleur Qf à la source froide et cède la chaleur Qc à la source chaude.</desc>
          <text class="texte" x="88" y="18" font-size="14" text-anchor="middle">Moteur</text>
          <text class="texte" x="272" y="18" font-size="14" text-anchor="middle">Pompe à chaleur</text>
          <path class="trait" d="M26 30H150V58H26ZM210 30H334V58H210Z"/>
          <path class="trait" d="M26 206H150V234H26ZM210 206H334V234H210Z"/>
          <text class="texte" x="88" y="49" font-size="13" text-anchor="middle">Source chaude</text>
          <text class="texte" x="272" y="49" font-size="13" text-anchor="middle">Source chaude</text>
          <text class="texte" x="88" y="225" font-size="13" text-anchor="middle">Source froide</text>
          <text class="texte" x="272" y="225" font-size="13" text-anchor="middle">Source froide</text>
          <circle class="trait-doux" cx="88" cy="132" r="26"/>
          <circle class="trait-doux" cx="272" cy="132" r="26"/>
          <text class="texte" x="88" y="137" font-size="13" text-anchor="middle">Fluide</text>
          <text class="texte" x="272" y="137" font-size="13" text-anchor="middle">Fluide</text>
          <path class="chaud" d="M88 60V104M83.500 96L88 105L92.500 96M272 104V62M267.500 70L272 61L276.500 70"/>
          <path class="froid" d="M88 160V204M83.500 196L88 205L92.500 196M272 204V162M267.500 170L272 161L276.500 170"/>
          <path class="trait" d="M116 132H164M156 127.500L165 132L156 136.500M196 132H242M234 127.500L243 132L234 136.500"/>
          <text class="texte" x="102" y="87" font-size="13">Qc</text>
          <text class="texte" x="286" y="87" font-size="13">Qc</text>
          <text class="texte" x="102" y="187" font-size="13">Qf</text>
          <text class="texte" x="286" y="187" font-size="13">Qf</text>
          <text class="accent" x="140" y="120" font-size="14" text-anchor="middle">W</text>
          <text class="accent" x="218" y="120" font-size="14" text-anchor="middle">W</text>
        </svg>`,
      caption: 'Les flèches montrent le sens réel des échanges. Dans les deux cas, l\'énergie qui entre est égale à l\'énergie qui sort.'
    },
    definitions: [
      { term: 'Source chaude, source froide', def: 'Milieux avec lesquels la machine échange de la chaleur, à la température $T_{\\text{c}}$ et à la température $T_{\\text{f}}$. Pour une pompe à chaleur air-eau, la source froide est l\'air extérieur et la source chaude est l\'eau du chauffage.' },
      { term: 'Machine ditherme', def: 'Machine qui échange de la chaleur avec deux sources. C\'est le cas des moteurs, et des réfrigérateurs et pompes à chaleur à compression étudiés ici.' },
      { term: 'Cycle', def: 'Suite de transformations qui ramène le fluide à son état de départ. Sur un cycle entier, l\'énergie interne du fluide ne change pas. Dans un diagramme pression-volume ou pression-enthalpie, un moteur tourne dans le sens des aiguilles d\'une montre, une pompe à chaleur dans l\'autre sens.' },
      { term: 'Rendement $\\eta$ d\'un moteur', def: 'Part de la chaleur reçue qui est transformée en travail. Il est toujours inférieur à 1.' },
      { term: 'Coefficient de performance (COP)', def: 'Rapport de la chaleur utile au travail fourni. En chauffage, la chaleur utile est celle donnée à la source chaude. En froid, c\'est celle prise à la source froide. Il est souvent supérieur à 1.' },
      { term: 'Irréversibilité', def: 'Phénomène qui ne peut pas revenir en arrière tout seul : frottement, passage de chaleur entre deux corps de températures différentes, détente brutale. Elle éloigne la machine de la limite théorique.' }
    ],
    formulas: [
      { tex: 'W + Q_{\\text{c}} + Q_{\\text{f}} = 0', legende: 'Premier principe sur un cycle<br/>$W$ : travail reçu par le fluide (J)<br/>$Q_{\\text{c}}$, $Q_{\\text{f}}$ : chaleurs reçues par le fluide, de la source chaude et de la source froide (J)<br/>Une énergie cédée est négative' },
      { tex: '\\dfrac{Q_{\\text{c}}}{T_{\\text{c}}} + \\dfrac{Q_{\\text{f}}}{T_{\\text{f}}} \\leq 0', legende: 'Second principe pour une machine ditherme (inégalité de Clausius)<br/>$T_{\\text{c}}$, $T_{\\text{f}}$ : températures des sources (K)<br/>L\'égalité correspond à une machine idéale, réversible' },
      { tex: '\\eta = \\dfrac{\\lvert W \\rvert}{Q_{\\text{c}}} \\leq 1 - \\dfrac{T_{\\text{f}}}{T_{\\text{c}}}', legende: 'Rendement d\'un moteur et sa limite, le rendement de Carnot<br/>Températures en kelvins' },
      { tex: 'COP_{\\text{c}} = \\dfrac{\\lvert Q_{\\text{c}} \\rvert}{W} \\leq \\dfrac{T_{\\text{c}}}{T_{\\text{c}} - T_{\\text{f}}}', legende: 'Coefficient de performance en chauffage et sa limite de Carnot' },
      { tex: 'COP_{\\text{f}} = \\dfrac{Q_{\\text{f}}}{W} \\leq \\dfrac{T_{\\text{f}}}{T_{\\text{c}} - T_{\\text{f}}}', legende: 'Coefficient de performance en froid et sa limite de Carnot<br/>Pour la même machine et les mêmes échanges : $COP_{\\text{c}} = COP_{\\text{f}} + 1$' }
    ],
    method: {
      title: 'Étudier une machine thermique',
      steps: [
        'Identifier la machine : fournit-elle un travail (moteur) ou en reçoit-elle un (pompe à chaleur, réfrigérateur) ?',
        'Repérer la source chaude et la source froide. Convertir leurs températures en kelvins.',
        'Écrire le bilan d\'énergie : ce qui entre est égal à ce qui sort.',
        'Repérer l\'énergie utile et l\'énergie payée. Leur rapport donne le rendement ou le COP.',
        'Calculer la limite de Carnot et comparer. Un résultat au-dessus de la limite signale une erreur de calcul ou une publicité trompeuse.'
      ]
    },
    example: {
      statement: 'Une pompe à chaleur chauffe une maison. L\'air extérieur est à 2 °C et l\'eau du chauffage à 45 °C. Elle fournit 10 kW de chaleur avec un COP de 3,2.<br/><br/>Calculer la puissance électrique consommée et la puissance prélevée dehors. Comparer le COP à la limite de Carnot.',
      steps: [
        'Puissance consommée :$$\\begin{aligned} P &= \\dfrac{P_{\\text{c}}}{COP} \\\\[8pt] P &= \\dfrac{10}{3{,}2} = 3{,}1\\ \\text{kW} \\end{aligned}$$',
        'Bilan d\'énergie. La chaleur fournie est la somme de l\'électricité et de la chaleur prise dehors :$$\\begin{aligned} P_{\\text{f}} &= P_{\\text{c}} - P \\\\[8pt] P_{\\text{f}} &= 10 - 3{,}1 = 6{,}9\\ \\text{kW} \\end{aligned}$$',
        'Températures absolues : $T_{\\text{c}} = 45 + 273 = 318$ K et $T_{\\text{f}} = 2 + 273 = 275$ K.',
        'Limite de Carnot :$$\\begin{aligned} COP_{\\text{max}} &= \\dfrac{318}{318 - 275} \\\\[8pt] COP_{\\text{max}} &= 7{,}4 \\end{aligned}$$',
        'Comparaison :$$\\dfrac{3{,}2}{7{,}4} = 0{,}43$$La machine atteint 43 % de la limite théorique, une valeur courante.'
      ],
      answer: 'La machine consomme 3,1 kW et prend 6,9 kW dans l\'air extérieur, même à 2 °C. Son COP de 3,2 reste bien sous la limite de 7,4.'
    },
    piege: '<strong>Laisser les températures en degrés Celsius dans les formules de Carnot.</strong> Dans l\'exemple, on trouverait 45 divisé par 43, soit 1,05 : la pompe à chaleur ne vaudrait pas mieux qu\'un radiateur électrique.<br/><br/>L\'écart $T_{\\text{c}} - T_{\\text{f}}$ est le même en °C et en kelvins, mais pas le numérateur. Il faut toujours convertir en kelvins avant de calculer.',
    recap: [
      'La chaleur passe seule du chaud vers le froid. Pour l\'inverse, il faut un travail.',
      'Sur un cycle, l\'énergie reçue est égale à l\'énergie cédée.',
      'Un moteur ne transforme jamais toute la chaleur en travail : il en rejette une partie à la source froide.',
      'Le COP d\'une pompe à chaleur dépasse 1, car elle déplace de la chaleur au lieu d\'en créer.',
      'Plus l\'écart entre les deux sources est faible, meilleur est le COP : on chauffe avec de l\'eau la moins chaude possible.'
    ]
  },

  quiz: [
    {
      q: 'On pose une tasse de café brûlant dans une pièce froide. Que dit le second principe ?',
      options: [
        'La chaleur va de la pièce vers le café',
        'La chaleur va du café vers la pièce',
        'La chaleur va dans les deux sens, sans effet',
        'La chaleur du café disparaît peu à peu'
      ],
      answer: 1,
      correction: 'La chaleur passe spontanément du corps chaud vers le corps froid. Elle ne disparaît pas : l\'énergie perdue par le café se retrouve dans l\'air de la pièce.'
    },
    {
      q: 'Le COP d\'une pompe à chaleur vaut 3,5. Comment peut-il dépasser 1 ?',
      options: [
        'Elle crée de l\'énergie dans le compresseur',
        'Elle récupère les pertes de son moteur',
        'Elle prend de la chaleur gratuite dehors',
        'Elle fonctionne seulement une partie du temps'
      ],
      answer: 2,
      correction: 'La chaleur fournie est la somme de l\'électricité et de la chaleur prélevée dehors. L\'énergie est bien conservée. Le COP ne compte au dénominateur que l\'énergie payée.'
    },
    {
      q: 'Une pompe à chaleur fournit 8 kW avec un COP de 4. Quelle puissance électrique consomme-t-elle ?',
      options: ['2 kW', '4 kW', '6 kW', '32 kW'],
      answer: 0,
      correction: '$$P = \\dfrac{8}{4} = 2\\ \\text{kW}$$Les 6 kW restants sont prélevés à la source froide. Une consommation de 32 kW, supérieure à la chaleur fournie, donnerait un COP plus petit que 1.'
    },
    {
      q: 'Une chambre froide prélève 6 kW à l\'intérieur avec un compresseur qui fournit 2 kW au fluide. Quelle puissance rejette-t-elle dehors ?',
      options: ['3 kW', '4 kW', '6 kW', '8 kW'],
      answer: 3,
      correction: 'Ce qui entre est égal à ce qui sort :$$6 + 2 = 8\\ \\text{kW}$$Le condenseur évacue la chaleur prise à l\'intérieur et le travail du compresseur. Il faut en tenir compte pour ventiler le local où il se trouve.'
    },
    {
      q: 'Un moteur idéal fonctionne entre une source à 500 K et une source à 300 K. Quel est son rendement maximal ?',
      options: ['60 %', '40 %', '67 %', '250 %'],
      answer: 1,
      correction: '$$\\eta = 1 - \\dfrac{300}{500} = 0{,}40$$Le rapport 300/500 donne 60 % : c\'est la part de chaleur rejetée à la source froide. Un rendement de moteur ne dépasse jamais 100 %.'
    },
    {
      q: 'On laisse ouverte la porte d\'un réfrigérateur dans une cuisine fermée. Après plusieurs heures, que fait la température de la cuisine ?',
      options: [
        'Elle baisse, car le froid sort de l\'appareil',
        'Elle ne change pas, car les échanges se compensent',
        'Elle monte, car l\'électricité consommée devient chaleur',
        'Elle baisse, puis revient à sa valeur de départ'
      ],
      answer: 2,
      correction: 'L\'appareil prend de la chaleur à la cuisine et la lui rend à l\'arrière, augmentée du travail du compresseur. Au total, la pièce reçoit toute l\'énergie électrique consommée.'
    },
    {
      q: 'Une pompe à chaleur air-eau peut alimenter un plancher chauffant à 35 °C ou des radiateurs à 60 °C. Dans quel cas son COP est-il le meilleur ?',
      options: [
        'Avec le plancher, car l\'écart entre les sources est plus faible',
        'Avec les radiateurs, car l\'eau plus chaude contient plus d\'énergie',
        'Avec les radiateurs, car le compresseur travaille à plein régime',
        'Il est identique, car l\'air extérieur ne change pas'
      ],
      answer: 0,
      correction: 'Plus l\'écart de température est grand, plus il faut de travail pour remonter la chaleur. Avec de l\'eau à 35 °C, la machine a moins d\'effort à fournir.'
    },
    {
      q: 'Un inventeur propose un moteur de bateau qui prend de la chaleur à la mer et la transforme entièrement en travail, sans rien rejeter. Pourquoi est-ce impossible ?',
      options: [
        'La mer ne contient pas assez d\'énergie',
        'Un moteur doit rejeter de la chaleur à une source plus froide',
        'L\'énergie ne serait pas conservée',
        'La chaleur ne peut jamais être transformée en travail'
      ],
      answer: 1,
      correction: 'Le premier principe est respecté, mais pas le second : il faut deux sources à des températures différentes, et un rejet à la plus froide. La chaleur peut devenir du travail, mais jamais en totalité sur un cycle.'
    },
    {
      q: 'Une publicité annonce un COP de 9 pour une pompe à chaleur qui chauffe de l\'eau à 55 °C avec de l\'air à 0 °C. Que penses-tu de cette annonce ?',
      options: [
        'Elle est crédible, car un COP peut dépasser 1',
        'Elle est crédible, si le compresseur est neuf',
        'Elle est impossible, car un COP est limité à 1',
        'Elle est impossible, car la limite de Carnot est de 6'
      ],
      answer: 3,
      correction: '$$COP_{\\text{max}} = \\dfrac{328}{328 - 273} = 6{,}0$$Aucune machine ne dépasse cette limite entre ces deux températures. Un COP réel se situe plutôt entre 2 et 3 dans ce cas.'
    },
    {
      q: 'Pourquoi une pompe à chaleur réelle reste-t-elle sous la limite de Carnot ?',
      options: [
        'Une partie de l\'énergie disparaît pendant le cycle',
        'Le fluide frigorigène s\'use à chaque passage',
        'Les frottements et les échangeurs créent des irréversibilités',
        'Le premier principe ne s\'applique qu\'aux moteurs'
      ],
      answer: 2,
      correction: 'La limite suppose une machine sans frottement et des échanges de chaleur sans écart de température, donc infiniment lents. L\'énergie ne disparaît pas : il faut simplement plus de travail pour la même chaleur.'
    }
  ],

  exercices: [
    {
      titre: 'La limite théorique d\'une pompe à chaleur',
      source: null,
      generate() {
        const c = pick([
          { t: 'Un installateur compare des pompes à chaleur air-eau pour une maison ancienne', f: 'L\'air extérieur est à', c: 'l\'eau des radiateurs à', a: [-10, 5], b: [50, 60] },
          { t: 'Une pompe à chaleur géothermique alimente un plancher chauffant', f: 'Le fluide venu du sol est à', c: 'l\'eau du plancher à', a: [2, 9], b: [30, 38] },
          { t: 'Une pompe à chaleur chauffe un bassin de piscine en intersaison', f: 'L\'air extérieur est à', c: 'l\'eau de chauffage à', a: [6, 15], b: [36, 45] }
        ]);
        const a = rand(c.a[0], c.a[1]), b = rand(c.b[0], c.b[1]), r = arrondi((b + 273) / (b - a), 1);
        const p = [b / (b - a), (a + 273) / (b - a), 1 - (a + 273) / (b + 273)];
        return {
          statement: `${c.t}. ${c.f} ${a < 0 ? '−' + (-a) : a} °C et ${c.c} ${b} °C. Un vendeur annonce un COP très élevé pour ces températures.<br/><br/>Pour vérifier si l'annonce est possible, on calcule la limite de Carnot en chauffage.<br/><br/><strong>Quel est le COP maximal théorique, au dixième (sans unité) ?</strong>`,
          answer: r, tolerance: Math.max(0.06, parseFloat((0.01 * r).toFixed(2))), unit: '',
          pieges: p,
          hint: 'Convertis les deux températures en kelvins. En chauffage, la chaleur utile est donnée à la source chaude : c\'est sa température qui va au numérateur.',
          solution: [
            `Températures absolues :$$\\begin{aligned} T_{\\text{c}} &= ${b} + 273 = ${b + 273}\\ \\text{K} \\\\[8pt] T_{\\text{f}} &= ${a} + 273 = ${a + 273}\\ \\text{K} \\end{aligned}$$`,
            `Limite de Carnot en chauffage :$$\\begin{aligned} COP_{\\text{max}} &= \\dfrac{T_{\\text{c}}}{T_{\\text{c}} - T_{\\text{f}}} \\\\[8pt] COP_{\\text{max}} &= \\dfrac{${b + 273}}{${b + 273} - ${a + 273}} \\\\[8pt] COP_{\\text{max}} &= ${fr(r, 1)} \\end{aligned}$$`,
            'Une machine réelle atteint souvent entre un tiers et la moitié de cette valeur.'
          ]
        };
      }
    },
    {
      titre: 'Puissance prise à la source froide',
      source: null,
      generate() {
        const c = pick([
          { t: 'Une pompe à chaleur géothermique chauffe une école. Il faut connaître la puissance prise au sol pour choisir la longueur des sondes', P: [30, 120] },
          { t: 'Une pompe à chaleur eau-eau chauffe un immeuble avec l\'eau d\'une nappe. Il faut connaître la puissance prise à la nappe pour choisir le débit de pompage', P: [40, 180] },
          { t: 'Une pompe à chaleur récupère la chaleur des eaux usées d\'une piscine. Il faut connaître la puissance prise à ces eaux pour choisir l\'échangeur', P: [20, 90] }
        ]);
        const P = rand(c.P[0], c.P[1]), k = rand(28, 52) / 10;
        const w = parseFloat((P / k).toFixed(1)), r = parseFloat((P - w).toFixed(1));
        return {
          statement: `${c.t}.<br/><br/>Au point de fonctionnement prévu, la machine fournit ${P} kW au chauffage avec un COP de ${nb(k, 1)}. On néglige les pertes du moteur : toute la puissance électrique est transmise au fluide.<br/><br/><strong>Quelle puissance la machine prélève-t-elle à la source froide, en kW, au dixième ?</strong>`,
          answer: r, tolerance: Math.max(0.15, parseFloat((0.006 * r).toFixed(2))), unit: 'kW',
          pieges: [w, P, P + w],
          hint: 'Calcule d\'abord la puissance électrique avec le COP. Écris ensuite que la chaleur fournie est la somme de ce que la machine reçoit.',
          solution: [
            `Puissance électrique :$$P_{\\text{élec}} = \\dfrac{${P}}{${fr(k, 1)}} = ${fr(w, 1)}\\ \\text{kW}$$`,
            `Bilan d'énergie :$$\\begin{aligned} P_{\\text{f}} &= P_{\\text{c}} - P_{\\text{élec}} \\\\[8pt] P_{\\text{f}} &= ${P} - ${fr(w, 1)} \\\\[8pt] P_{\\text{f}} &= ${fr(r, 1)}\\ \\text{kW} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Produire de l\'électricité avec une chaleur perdue',
      source: null,
      generate() {
        const c = pick([
          { t: 'Une verrerie rejette des fumées très chaudes', a: [300, 420], P: [40, 150] },
          { t: 'Un incinérateur de déchets produit de la vapeur', a: [250, 380], P: [100, 300] },
          { t: 'Une papeterie dispose d\'un rejet de vapeur', a: [130, 200], P: [30, 120] }
        ]);
        const P = 10 * rand(c.P[0] / 10, c.P[1] / 10);
        let a, b, e;
        do {
          a = 5 * rand(c.a[0] / 5, c.a[1] / 5); b = rand(12, 35);
          e = parseFloat((1 - (b + 273) / (a + 273)).toFixed(3));
        } while (Math.abs(e - 0.5) < 0.02 || Math.abs((P * e) % 1 - 0.5) < 1e-6);
        const r = Math.round(P * e);
        return {
          statement: `${c.t}. On étudie un moteur thermique qui recevrait une puissance de ${P} kW d'une source chaude à ${a} °C et rejetterait de la chaleur dans une rivière à ${b} °C. Il entraînerait un alternateur.<br/><br/>Avant de lancer l'étude, l'ingénieur calcule la limite fixée par le second principe.<br/><br/><strong>Quelle puissance mécanique maximale ce moteur peut-il fournir, en kW, à l'unité près ?</strong>`,
          answer: r, tolerance: Math.max(0.6, parseFloat((0.01 * r).toFixed(1))), unit: 'kW',
          pieges: [P * (1 - b / a), P * (b + 273) / (a + 273), P],
          hint: 'Calcule le rendement de Carnot avec des températures en kelvins, puis applique-le à la puissance reçue.',
          solution: [
            `Températures absolues : $T_{\\text{c}} = ${a + 273}$ K et $T_{\\text{f}} = ${b + 273}$ K.`,
            `Rendement de Carnot :$$\\begin{aligned} \\eta &= 1 - \\dfrac{T_{\\text{f}}}{T_{\\text{c}}} \\\\[8pt] \\eta &= 1 - \\dfrac{${b + 273}}{${a + 273}} \\\\[8pt] \\eta &= ${fr(e, 3)} \\end{aligned}$$`,
            `Puissance mécanique maximale :$$P_{\\text{méca}} = ${fr(e, 3)} \\times ${P} = ${r}\\ \\text{kW}$$`,
            'Un moteur réel fournirait nettement moins, car il subit des frottements et des écarts de température dans ses échangeurs.'
          ]
        };
      }
    },
    {
      titre: 'Efficacité d\'une pompe à chaleur au R410A',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2019',
      enonce: 'Le chauffage d\'un bâtiment est assuré par une pompe à chaleur air-eau. Pour chaque kilogramme de fluide, le diagramme pression-enthalpie donne les valeurs suivantes.<br/><br/>• Entrée du compresseur : 425 kJ/kg.<br/>• Sortie du compresseur : 460 kJ/kg.<br/>• Sortie du condenseur : 290 kJ/kg.<br/>• Sortie du détendeur : 290 kJ/kg.<br/><br/>Pour un fluide qui traverse un appareil : $\\Delta h = w + q$, avec $w$ et $q$ reçus par le fluide.<br/><br/><strong>1. Calcule le travail reçu au compresseur, supposé sans échange de chaleur.<br/>2. Calcule les chaleurs reçues au condenseur et à l\'évaporateur. Interprète leurs signes.<br/>3. Vérifie le premier principe sur le cycle.<br/>4. Calcule l\'efficacité en chauffage et donne sa signification.</strong>',
      correction: [
        '<strong>1.</strong> Au compresseur, $q = 0$ :$$w = 460 - 425 = 35\\ \\text{kJ/kg}$$Le travail est positif : le fluide le reçoit.',
        '<strong>2.</strong> Au condenseur, il n\'y a pas de pièce mobile, donc $w = 0$ :$$q_{\\text{c}} = 290 - 460 = -170\\ \\text{kJ/kg}$$Le signe est négatif : le fluide cède cette chaleur à l\'eau du chauffage.<br/><br/>À l\'évaporateur, le fluide passe de 290 à 425 kJ/kg :$$q_{\\text{f}} = 425 - 290 = 135\\ \\text{kJ/kg}$$Le signe est positif : le fluide prend cette chaleur à l\'air extérieur.',
        '<strong>3.</strong>$$35 - 170 + 135 = 0$$La somme est nulle : après un cycle, le fluide revient à son état de départ. Son énergie n\'a pas changé.',
        '<strong>4.</strong>$$\\dfrac{170}{35} = 4{,}9$$Pour 1 kWh de travail fourni au fluide, l\'eau du chauffage reçoit 4,9 kWh de chaleur, dont 3,9 kWh viennent de l\'air extérieur. C\'est l\'efficacité du cycle idéal. Le COP de l\'appareil est plus faible, à cause des pertes du moteur, des frottements et des auxiliaires.'
      ]
    },
    {
      titre: 'COP calculé et COP du constructeur',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2023',
      enonce: 'La pompe à chaleur d\'un centre aquatique fournit 89 kW au condenseur. Chaque kilogramme de fluide y cède 185 kJ et reçoit 30 kJ dans le compresseur. La fiche technique annonce un COP de 5,46.<br/><br/><strong>1. Un client te demande ce que représente le COP. Réponds-lui en quelques phrases simples.<br/>2. Calcule le débit massique du fluide.<br/>3. Calcule la puissance reçue par le fluide dans le compresseur.<br/>4. Calcule le COP du cycle, compare-le à la fiche technique et explique l\'écart.</strong>',
      correction: [
        '<strong>1.</strong> Exemple de réponse :<br/><br/>« Le COP compare la chaleur que vous recevez à l\'électricité que vous payez. Un COP de 5 signifie que pour 1 kWh d\'électricité, vous obtenez 5 kWh de chaleur. L\'appareil ne fabrique pas les 4 autres : il les prend dans le milieu extérieur. Le COP varie avec les températures : il baisse quand il fait froid ou quand on demande une eau plus chaude. »',
        '<strong>2.</strong>$$\\begin{aligned} q_m &= \\dfrac{89}{185} \\\\[8pt] q_m &= 0{,}48\\ \\text{kg/s} \\end{aligned}$$',
        '<strong>3.</strong>$$P = 0{,}48 \\times 30 = 14{,}4\\ \\text{kW}$$',
        '<strong>4.</strong>$$COP = \\dfrac{185}{30} = 6{,}2$$Il est plus élevé que les 5,46 annoncés. Le calcul suppose une compression sans frottement ni perte de chaleur et ignore les pertes du moteur électrique. Le constructeur mesure la puissance électrique réellement absorbée, plus grande. C\'est donc sa valeur qu\'il faut utiliser pour estimer une consommation.'
      ]
    },
    {
      titre: 'Le rendement du moteur du compresseur',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2020',
      enonce: 'Un bâtiment de bureaux de 6 288 m² a besoin de 55 W/m² quand il fait 7 °C dehors. Une pompe à chaleur assure ce chauffage. Le COP calculé sur le fluide, avec le travail mécanique du compresseur, vaut 5,4. Le COP réel, avec la puissance électrique absorbée, vaut 3,85.<br/><br/><strong>1. Calcule la puissance à fournir au condenseur.<br/>2. Calcule la puissance mécanique reçue par le fluide.<br/>3. Calcule la puissance électrique absorbée.<br/>4. Déduis-en le rendement du moteur. Où part le reste ?<br/>5. Cite deux moyens d\'améliorer le COP de l\'installation.</strong>',
      correction: [
        '<strong>1.</strong>$$P_{\\text{c}} = 6288 \\times 55 = 345840\\ \\text{W} \\approx 346\\ \\text{kW}$$',
        '<strong>2.</strong>$$P_{\\text{méca}} = \\dfrac{346}{5{,}4} = 64{,}1\\ \\text{kW}$$',
        '<strong>3.</strong>$$P_{\\text{élec}} = \\dfrac{346}{3{,}85} = 89{,}9\\ \\text{kW}$$',
        '<strong>4.</strong>$$\\begin{aligned} \\eta &= \\dfrac{64{,}1}{89{,}9} \\\\[8pt] \\eta &= 0{,}71 \\end{aligned}$$Le rendement est de 71 %. On le retrouve directement avec le rapport des deux COP, 3,85 sur 5,4. Le reste, près de 26 kW, est transformé en chaleur dans le moteur.',
        '<strong>5.</strong> On peut abaisser la température de l\'eau de chauffage, avec un plancher chauffant ou des radiateurs plus grands. On peut aussi choisir un moteur de meilleur rendement, à vitesse variable, ou utiliser une source froide moins froide, comme une nappe ou un air extrait.'
      ]
    }
  ],

  probleme: {
    context: 'Un petit immeuble a besoin de 60 kW de chauffage quand il fait −7 °C dehors. Une pompe à chaleur air-eau doit remplacer la chaudière. Deux solutions sont étudiées : garder les anciens radiateurs, avec de l\'eau à 60 °C, ou poser des radiateurs plus grands, avec de l\'eau à 35 °C.<br/><br/>On admet que le COP réel de la machine vaut 45 % de la limite de Carnot dans les deux cas. Les sources sont l\'air extérieur et l\'eau du chauffage.',
    tasks: [
      'Calculer le COP maximal théorique dans les deux cas.',
      'En déduire le COP réel et la puissance électrique absorbée dans les deux cas.',
      'Calculer la puissance prise à l\'air extérieur dans le premier cas.',
      'Vérifier que l\'inégalité de Clausius est respectée dans le premier cas.',
      'Calculer l\'économie de puissance de la seconde solution et conclure.'
    ],
    solutions: [
      'Températures : $T_{\\text{f}} = 266$ K ; $T_{\\text{c}} = 333$ K ou 308 K.<br/><br/>Eau à 60 °C :$$COP_{\\text{max}} = \\dfrac{333}{333 - 266} = 4{,}97$$Eau à 35 °C :$$COP_{\\text{max}} = \\dfrac{308}{308 - 266} = 7{,}33$$',
      'Eau à 60 °C :$$\\begin{aligned} COP &= 0{,}45 \\times 4{,}97 = 2{,}24 \\\\[8pt] P &= \\dfrac{60}{2{,}24} = 26{,}8\\ \\text{kW} \\end{aligned}$$Eau à 35 °C :$$\\begin{aligned} COP &= 0{,}45 \\times 7{,}33 = 3{,}30 \\\\[8pt] P &= \\dfrac{60}{3{,}30} = 18{,}2\\ \\text{kW} \\end{aligned}$$',
      '$$P_{\\text{f}} = 60 - 26{,}8 = 33{,}2\\ \\text{kW}$$',
      'On raisonne pour une seconde de fonctionnement. Le fluide cède 60 kJ à la source chaude et reçoit 33,2 kJ de la source froide :$$\\begin{aligned} \\dfrac{Q_{\\text{c}}}{T_{\\text{c}}} + \\dfrac{Q_{\\text{f}}}{T_{\\text{f}}} &= \\dfrac{-60}{333} + \\dfrac{33{,}2}{266} \\\\[8pt] &= -0{,}180 + 0{,}125 \\\\[8pt] &= -0{,}055\\ \\text{kJ/K} \\end{aligned}$$La somme est négative : le second principe est respecté. Elle serait nulle pour une machine idéale.',
      '$$\\begin{aligned} \\dfrac{26{,}8 - 18{,}2}{26{,}8} &= 0{,}32 \\end{aligned}$$La seconde solution demande 32 % de puissance électrique en moins par grand froid. Elle coûte plus cher à installer, mais elle réduit la consommation et l\'abonnement électrique.'
    ],
    finalAnswer: 'Avec de l\'eau à 35 °C, la machine absorbe 18,2 kW au lieu de 26,8 kW. Baisser la température de l\'eau est le moyen le plus efficace d\'améliorer une pompe à chaleur. Isoler l\'immeuble permet de le faire sans changer tous les radiateurs.'
  }
});
