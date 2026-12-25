/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-thermodynamique.js
   Physique-chimie : échanges de chaleur et calorimétrie
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-thermodynamique',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Échanges de chaleur et calorimétrie',
  subtitle: 'Chauffer, mélanger, changer d\'état et traverser une paroi',
  keywords: ['Chaleur', 'Capacité thermique', 'Changement d\'état', 'Calorimétrie', 'Flux thermique', 'Résistance thermique'],

  cours: {
    intro: 'Combien de temps faut-il pour chauffer un ballon d\'eau ? À quelle température sort l\'eau d\'un mélange ? Quelle puissance traverse un mur en hiver ?<br/><br/>Ces trois questions se résolvent avec la même idée : la chaleur est une énergie, elle passe d\'un corps chaud à un corps froid, et on peut en faire le compte.',
    principe: '<strong>La chaleur va toujours du plus chaud vers le plus froid.</strong> Le froid n\'entre pas dans une maison : c\'est la chaleur qui en sort. L\'échange s\'arrête quand les températures sont égales.<br/><br/><strong>Trois modes de transfert.</strong> La conduction se fait à travers un matériau immobile. La convection se fait grâce au mouvement d\'un fluide, comme l\'air qui monte le long d\'un radiateur. Le rayonnement se fait à distance, même dans le vide.<br/><br/><strong>Deux effets possibles.</strong> La chaleur reçue peut augmenter la température du corps. Elle peut aussi le faire changer d\'état. Pendant le changement d\'état d\'un corps pur à pression constante, la température reste fixe : c\'est un palier.<br/><br/><strong>Le bilan.</strong> Dans une enceinte bien isolée, toute la chaleur cédée par les corps chauds est reçue par les corps froids. C\'est la base de la calorimétrie.',
    diagram: {
      title: 'Chauffer de la glace jusqu\'à la vapeur',
      svg: `
        <svg viewBox="0 0 360 240" role="img" aria-labelledby="ech-a-t ech-a-d">
          <title id="ech-a-t">Température de l'eau chauffée à puissance constante, de la glace à la vapeur</title>
          <desc id="ech-a-d">La température de la glace monte jusqu'à 0 °C, puis reste constante pendant la fusion. L'eau liquide se réchauffe ensuite jusqu'à 100 °C. La température reste constante pendant l'ébullition, puis celle de la vapeur augmente.</desc>
          <path class="axe" d="M58 16V210H350"/>
          <path class="pointille" d="M58 160H78M58 64H188"/>
          <path class="trait" d="M58 186L78 160"/>
          <path class="chaud" d="M78 160H132"/>
          <path class="trait" d="M132 160L188 64"/>
          <path class="chaud" d="M188 64H310"/>
          <path class="trait" d="M310 64L336 36"/>
          <text class="texte" x="52" y="164" font-size="13" text-anchor="end">0 °C</text>
          <text class="texte" x="52" y="68" font-size="13" text-anchor="end">100 °C</text>
          <text class="texte" x="105" y="180" font-size="13" text-anchor="middle">Fusion</text>
          <text class="texte" x="249" y="84" font-size="13" text-anchor="middle">Ébullition</text>
          <text class="texte" x="172" y="124" font-size="13">Eau liquide</text>
          <text class="texte" x="322" y="30" font-size="13" text-anchor="end">Vapeur</text>
          <text class="texte-doux" x="66" y="24" font-size="13">Température</text>
          <text class="texte-doux" x="350" y="230" font-size="13" text-anchor="end">Énergie reçue (sans échelle)</text>
        </svg>`,
      caption: 'Sur les deux paliers, l\'eau reçoit de l\'énergie sans se réchauffer : cette énergie sert au changement d\'état.'
    },
    diagrams: [
      {
        title: 'La chaleur traverse un mur isolé',
        svg: `
        <svg viewBox="0 0 360 240" role="img" aria-labelledby="ech-b-t ech-b-d">
          <title id="ech-b-t">Température dans un mur en béton isolé par l'extérieur</title>
          <desc id="ech-b-d">L'intérieur est à 20 °C et l'extérieur à 0 °C. La température baisse très peu dans le béton et beaucoup dans l'isolant. Le flux de chaleur va de l'intérieur vers l'extérieur.</desc>
          <path class="axe" d="M120 24V196M196 24V196M250 24V196"/>
          <path class="trait" d="M20 62H120L196 72L250 160H340"/>
          <path class="chaud" d="M24 128H104M95 122L105 128L95 134"/>
          <text class="texte" x="30" y="52" font-size="13">20 °C</text>
          <text class="texte" x="300" y="152" font-size="13">0 °C</text>
          <text class="texte" x="24" y="118" font-size="13">Flux φ</text>
          <text class="texte" x="158" y="216" font-size="13" text-anchor="middle">Béton</text>
          <text class="texte" x="223" y="216" font-size="13" text-anchor="middle">Isolant</text>
          <text class="texte-doux" x="60" y="216" font-size="13" text-anchor="middle">Intérieur</text>
          <text class="texte-doux" x="308" y="216" font-size="13" text-anchor="middle">Extérieur</text>
        </svg>`,
        caption: 'La chute de température est la plus forte dans la couche qui résiste le plus : l\'isolant. Les échanges avec l\'air ne sont pas représentés.'
      }
    ],
    definitions: [
      { term: 'Chaleur $Q$', def: 'Énergie échangée à cause d\'un écart de température, en joules (J). $1\\ \\text{kWh} = 3{,}6 \\times 10^6\\ \\text{J}$.' },
      { term: 'Capacité thermique massique $c$', def: 'Énergie nécessaire pour élever de 1 °C la température de 1 kg d\'un corps. Pour l\'eau liquide, elle vaut environ 4 180 J/(kg·K).' },
      { term: 'Enthalpie de changement d\'état $L$', def: 'Énergie nécessaire pour faire changer d\'état 1 kg d\'un corps, à température et pression constantes. On l\'appelle aussi chaleur latente. Elle vaut environ 2 260 kJ/kg pour vaporiser l\'eau à 100 °C.' },
      { term: 'Flux thermique $\\varphi$', def: 'Énergie qui traverse une surface chaque seconde, en watts (W). C\'est donc une puissance.' },
      { term: 'Conductivité thermique $\\lambda$', def: 'Aptitude d\'un matériau à laisser passer la chaleur, en W/(m·K). Plus elle est faible, plus le matériau est isolant.' },
      { term: 'Résistance thermique $R$', def: 'Aptitude d\'une paroi à freiner la chaleur, pour 1 m² de surface, en m²·K/W. Les résistances des couches s\'ajoutent.' }
    ],
    formulas: [
      { tex: 'Q = m \\times c \\times (\\theta_2 - \\theta_1)', legende: 'Chauffage ou refroidissement, sans changement d\'état<br/>$Q$ : énergie reçue par le corps (J), négative si le corps se refroidit<br/>$m$ : masse (kg)<br/>$\\theta_1$, $\\theta_2$ : températures avant et après (°C)' },
      { tex: 'Q = m \\times L', legende: 'Changement d\'état<br/>$L$ : enthalpie massique de fusion ou de vaporisation (J/kg)<br/>La fusion et la vaporisation absorbent cette énergie. La solidification et la condensation la libèrent.' },
      { tex: 'P = \\dfrac{Q}{\\Delta t}', legende: '$P$ : puissance (W)<br/>$\\Delta t$ : durée (s)<br/>Avec $Q$ en kWh et $P$ en kW, la durée est en heures.' },
      { tex: 'Q_{\\text{cédée}} = Q_{\\text{reçue}}', legende: 'Bilan dans une enceinte isolée, sans perte. On écrit les deux énergies en valeurs positives.' },
      { tex: '\\varphi = \\dfrac{S \\times (\\theta_{\\text{int}} - \\theta_{\\text{ext}})}{R}', legende: '$\\varphi$ : flux à travers la paroi (W)<br/>$S$ : surface de la paroi (m²)<br/>$R$ : résistance thermique totale (m²·K/W). Pour une couche d\'épaisseur $e$ en mètres : $R = \\dfrac{e}{\\lambda}$' }
    ],
    method: {
      title: 'Faire un bilan de chaleur entre deux corps',
      steps: [
        'Lister les corps qui échangent de la chaleur et vérifier que l\'ensemble est isolé.',
        'Noter pour chacun la masse, la capacité thermique et la température de départ.',
        'Repérer le corps qui se refroidit et celui qui se réchauffe. Chercher un changement d\'état éventuel.',
        'Écrire que la chaleur cédée est égale à la chaleur reçue, avec la même température finale.',
        'Résoudre, puis vérifier que la température finale est comprise entre les deux températures de départ.'
      ]
    },
    example: {
      statement: 'Un radiateur en fonte de 40 kg est à 18 °C. Il reçoit d\'un coup 10 kg d\'eau à 70 °C, puis on ferme la vanne.<br/><br/>On prend 4 180 J/(kg·K) pour l\'eau et 500 J/(kg·K) pour la fonte. On néglige les pertes vers la pièce pendant les premières minutes.<br/><br/>Quelle est la température commune de l\'eau et de la fonte ?',
      steps: [
        'L\'eau se refroidit de 70 °C à $\\theta_{\\text{f}}$. Elle cède :$$\\begin{aligned} Q_{\\text{cédée}} &= 10 \\times 4180 \\times (70 - \\theta_{\\text{f}}) \\\\[4pt] Q_{\\text{cédée}} &= 41\\,800 \\times (70 - \\theta_{\\text{f}}) \\end{aligned}$$',
        'La fonte se réchauffe de 18 °C à $\\theta_{\\text{f}}$. Elle reçoit :$$\\begin{aligned} Q_{\\text{reçue}} &= 40 \\times 500 \\times (\\theta_{\\text{f}} - 18) \\\\[4pt] Q_{\\text{reçue}} &= 20\\,000 \\times (\\theta_{\\text{f}} - 18) \\end{aligned}$$',
        'Les deux énergies sont égales :$$\\begin{aligned} \\theta_{\\text{f}} &= \\dfrac{41\\,800 \\times 70 + 20\\,000 \\times 18}{41\\,800 + 20\\,000} \\\\[8pt] \\theta_{\\text{f}} &= \\dfrac{3\\,286\\,000}{61\\,800} = 53{,}2\\ \\text{°C} \\end{aligned}$$'
      ],
      answer: 'L\'eau et la fonte se stabilisent vers 53 °C. La fonte est quatre fois plus lourde que l\'eau, mais elle compte deux fois moins dans le bilan.'
    },
    piege: '<strong>Utiliser $m \\times c \\times \\Delta\\theta$ pendant un changement d\'état.</strong> Sur un palier, l\'écart de température est nul : cette formule donnerait zéro, alors que l\'énergie échangée est très grande.<br/><br/>Condenser 1 kg de vapeur à 100 °C libère 2 260 kJ. Refroidir ensuite ce kilogramme d\'eau de 100 °C à 45 °C n\'en libère que 230.',
    recap: [
      'La chaleur passe du corps chaud au corps froid, par conduction, convection ou rayonnement.',
      'Sans changement d\'état, on utilise la masse, la capacité thermique et l\'écart de température.',
      'Pendant un changement d\'état, la température d\'un corps pur reste fixe et l\'énergie dépend de $L$.',
      'Dans une enceinte isolée, la chaleur cédée est égale à la chaleur reçue.',
      'Un isolant réduit le flux de chaleur, mais il ne l\'annule jamais tant qu\'il reste un écart de température.'
    ]
  },

  quiz: [
    {
      q: 'De l\'eau bout dans une casserole à pression atmosphérique. On augmente la puissance de la plaque. Que se passe-t-il ?',
      options: ['L\'eau dépasse 100 °C', 'L\'eau se vaporise plus vite', 'L\'ébullition s\'arrête un moment', 'La vapeur refroidit l\'eau'],
      answer: 1,
      correction: 'Pendant l\'ébullition d\'un corps pur à pression fixe, la température ne change pas. L\'énergie en plus sert à vaporiser davantage d\'eau chaque seconde.'
    },
    {
      q: 'Quelle énergie faut-il pour chauffer 5 kg d\'eau de 15 °C à 65 °C ? On prend 4 180 J/(kg·K).',
      options: ['1 045 kJ', '1 359 kJ', '209 kJ', '313 kJ'],
      answer: 0,
      correction: 'On utilise l\'écart de température, 50 °C :$$Q = 5 \\times 4180 \\times 50 = 1\\,045\\,000\\ \\text{J}$$La valeur 1 359 kJ vient de la température finale prise à la place de l\'écart.'
    },
    {
      q: 'On vaporise complètement 2 kg d\'eau déjà à 100 °C. Avec 2 260 kJ/kg, quelle énergie faut-il ?',
      options: ['836 kJ', '1 130 kJ', '4 520 kJ', '5 356 kJ'],
      answer: 2,
      correction: 'L\'eau est déjà à 100 °C, il n\'y a que le changement d\'état :$$Q = 2 \\times 2260 = 4520\\ \\text{kJ}$$La valeur 5 356 kJ ajoute un chauffage de 0 à 100 °C qui n\'a pas lieu ici.'
    },
    {
      q: 'Un isolant de conductivité 0,035 W/(m·K) et de 15 cm d\'épaisseur couvre 10 m². L\'écart de température entre ses faces est de 25 °C. Quel flux le traverse ?',
      options: ['0,6 W', '5,8 W', '13,1 W', '58 W'],
      answer: 3,
      correction: 'Résistance de l\'isolant, puis flux :$$\\begin{aligned} R &= \\dfrac{0{,}15}{0{,}035} = 4{,}29\\ \\text{m}^2\\text{·K/W} \\\\[8pt] \\varphi &= \\dfrac{10 \\times 25}{4{,}29} = 58\\ \\text{W} \\end{aligned}$$Laisser l\'épaisseur en centimètres donne 0,6 W.'
    },
    {
      q: 'On double l\'épaisseur d\'un isolant sans changer les températures de ses deux faces. Que devient le flux de chaleur ?',
      options: ['Il devient nul', 'Il est divisé par 4', 'Il est divisé par 2', 'Il est multiplié par 2'],
      answer: 2,
      correction: 'La résistance est proportionnelle à l\'épaisseur : elle double, donc le flux est divisé par 2. Aucun isolant n\'annule le flux tant qu\'il reste un écart de température.'
    },
    {
      q: 'Assis sous un panneau rayonnant fixé au plafond, un spectateur sent la chaleur alors que l\'air reste frais. Quel mode de transfert domine ?',
      options: ['La conduction', 'Le rayonnement', 'La convection', 'La condensation'],
      answer: 1,
      correction: 'Le panneau émet un rayonnement infrarouge que le corps absorbe directement. L\'air chaud, lui, resterait au plafond : la convection ne descendrait pas vers le spectateur.'
    },
    {
      q: 'En hiver, un client dit que « le froid entre par la fenêtre fermée ». Quelle description physique est correcte ?',
      options: ['La chaleur de la pièce sort par la vitre', 'Le froid extérieur traverse la vitre', 'La vitre produit du froid dans la pièce', 'Les deux transferts se compensent toujours'],
      answer: 0,
      correction: 'La chaleur va du chaud vers le froid : elle quitte la pièce par la vitre. L\'air qui touche la vitre se refroidit et descend, ce qui donne l\'impression d\'un courant froid.'
    },
    {
      q: 'Dans un ballon bien isolé, on mélange 100 L d\'eau à 60 °C et 300 L d\'eau à 20 °C. Quelle est la température finale ?',
      options: ['40 °C', '50 °C', '35 °C', '30 °C'],
      answer: 3,
      correction: 'On pondère par les quantités d\'eau :$$\\theta_{\\text{f}} = \\dfrac{100 \\times 60 + 300 \\times 20}{400} = 30\\ \\text{°C}$$La moyenne simple, 40 °C, ne serait juste que pour deux volumes égaux.'
    },
    {
      q: 'Un ballon en acier et l\'eau qu\'il contient reçoivent chacun la même énergie, pour la même masse. Lequel s\'échauffe le plus ?',
      options: ['L\'eau, car elle retient mieux la chaleur', 'L\'eau, car sa capacité thermique est plus grande', 'L\'acier, car sa capacité thermique est plus faible', 'Ils s\'échauffent autant, car l\'énergie est la même'],
      answer: 2,
      correction: 'À énergie et masse égales, l\'écart de température est d\'autant plus grand que la capacité thermique est faible. C\'est parce que l\'eau a une grande capacité thermique qu\'elle sert à stocker et à transporter la chaleur.'
    },
    {
      q: 'Pourquoi une chaudière à condensation récupère-t-elle plus de chaleur qu\'une chaudière classique ?',
      options: ['Elle brûle le gaz à une température plus haute', 'La vapeur d\'eau des fumées redevient liquide', 'Elle consomme moins d\'air pour la combustion', 'L\'eau de chauffage se vaporise dans le corps de chauffe'],
      answer: 1,
      correction: 'En se condensant, la vapeur d\'eau des fumées libère son énergie de changement d\'état, qui réchauffe l\'eau du retour. Dans une chaudière classique, cette vapeur part dans le conduit.'
    }
  ],

  exercices: [
    {
      titre: 'Durée de chauffe d\'un volume d\'eau',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le ballon d\'eau chaude d\'un vestiaire de stade', u: 'L', v: [30, 100], pas: 10, k: 1, t1: [10, 15], t2: [55, 60], p: [6, 15] },
          { t: 'le ballon d\'eau chaude d\'un appartement', u: 'L', v: [15, 30], pas: 10, k: 1, t1: [10, 15], t2: [55, 60], p: [1.8, 3] },
          { t: 'le petit bassin d\'un centre de rééducation', u: 'm³', v: [30, 60], pas: 1, k: 1000, t1: [12, 16], t2: [30, 33], p: [25, 60] }
        ]);
        const v = rand(cas.v[0], cas.v[1]) * cas.pas, t1 = rand(...cas.t1), t2 = rand(...cas.t2), p = randFloat(cas.p[0], cas.p[1], 1);
        const m = v * cas.k;
        const e = parseFloat((m * 4.18 * (t2 - t1) / 3600).toFixed(1));
        const t = parseFloat((e / p).toFixed(1));
        const g = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
        return {
          statement: `L'exploitant veut savoir à quelle heure mettre en route le chauffage pour ${cas.t}. Il faut porter ${nb(v)} ${cas.u} d'eau de ${t1} °C à ${t2} °C. La puissance transmise à l'eau est de ${nb(p, 1)} kW et on néglige les pertes.<br/><br/>On prend 4,18 kJ/(kg·K) et 1 000 kg/m³ pour l'eau.<br/><br/><strong>Combien de temps dure la chauffe, en heures, arrondie au dixième ?</strong>`,
          answer: t, tolerance: Math.max(0.1, 0.012 * t), unit: 'h',
          pieges: [m * 4.18 * t2 / 3600 / p, t * 3.6, t / 3.6],
          hint: 'Calcule d\'abord l\'énergie à apporter avec l\'écart de température, puis convertis-la en kWh : 1 kWh vaut 3 600 kJ. Divise ensuite par la puissance.',
          solution: [
            `Énergie à fournir pour ${nb(m)} kg d'eau :$$\\begin{aligned} Q &= m \\times c \\times (\\theta_2 - \\theta_1) \\\\[4pt] Q &= ${g(m)} \\times 4{,}18 \\times (${t2} - ${t1}) \\\\[4pt] Q &= ${g(Math.round(m * 4.18 * (t2 - t1)))}\\ \\text{kJ} \\end{aligned}$$`,
            `Conversion en kWh :$$Q = \\dfrac{${g(Math.round(m * 4.18 * (t2 - t1)))}}{3600} = ${fr(e, 1)}\\ \\text{kWh}$$`,
            `Durée de chauffe :$$\\Delta t = \\dfrac{${fr(e, 1)}}{${fr(p, 1)}} = ${fr(t, 1)}\\ \\text{h}$$`
          ]
        };
      }
    },
    {
      titre: 'Température d\'un mélange d\'eau',
      source: null,
      generate() {
        const cas = pick([
          { t: 'un ballon de stockage vient de recevoir de l\'eau froide après une série de douches', m1: [100, 400], c: [55, 62], f: [10, 15] },
          { t: 'deux retours de chauffage se rejoignent dans une bouteille isolée', m1: [80, 300], c: [58, 70], f: [30, 40] }
        ]);
        let a, b, t1, t2, tf;
        do {
          a = 10 * rand(cas.m1[0] / 10, cas.m1[1] / 10); b = 10 * rand(cas.m1[0] / 10, cas.m1[1] / 10);
          t1 = rand(...cas.c); t2 = rand(...cas.f);
          tf = parseFloat(((a * t1 + b * t2) / (a + b)).toFixed(1));
        } while (Math.abs((t1 + t2) / 2 - tf) < 1);
        return {
          statement: `Sur une installation d'eau chaude, ${cas.t}. Le mélange réunit ${a} L d'eau à ${t1} °C et ${b} L d'eau à ${t2} °C. L'ensemble est bien isolé et les deux eaux ont la même capacité thermique.<br/><br/>Le technicien veut comparer le résultat à la valeur de la sonde.<br/><br/><strong>Quelle est la température finale du mélange, en °C, arrondie au dixième ?</strong>`,
          answer: tf, tolerance: 0.2, unit: '°C',
          pieges: [(t1 + t2) / 2, (b * t1 + a * t2) / (a + b)],
          hint: 'L\'eau chaude cède autant de chaleur que l\'eau froide en reçoit. Le résultat est une moyenne des températures, pondérée par les quantités d\'eau.',
          solution: [
            `Bilan, après simplification par la capacité thermique :$$${a} \\times (${t1} - \\theta_{\\text{f}}) = ${b} \\times (\\theta_{\\text{f}} - ${t2})$$`,
            `On isole la température finale :$$\\theta_{\\text{f}} = \\dfrac{${a} \\times ${t1} + ${b} \\times ${t2}}{${a} + ${b}}$$`,
            `Résultat :$$\\theta_{\\text{f}} = ${fr(tf, 1)}\\ \\text{°C}$$`,
            `Vérification : le résultat est compris entre ${t2} °C et ${t1} °C, plus près de l'eau la plus abondante.`
          ]
        };
      }
    },
    {
      titre: 'Puissance libérée par la condensation',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le déshumidificateur d\'une piscine couverte', q: [30, 90], but: 'savoir combien de chaleur il peut récupérer' },
          { t: 'la batterie froide d\'une salle de spectacle', q: [20, 60], but: 'vérifier la puissance du groupe froid' },
          { t: 'le déshumidificateur d\'une réserve de musée', q: [5, 15], but: 'estimer la chaleur à évacuer' }
        ]);
        const q = rand(cas.q[0], cas.q[1]);
        const p = parseFloat((q * 2460 / 3600).toFixed(1));
        return {
          statement: `Un technicien mesure l'eau récupérée sous ${cas.t} : ${q} kg de vapeur se condensent chaque heure. Il veut ${cas.but}.<br/><br/>À cette température, l'enthalpie de vaporisation de l'eau est de 2 460 kJ/kg. On ne compte pas le refroidissement de l'air.<br/><br/><strong>Quelle puissance la condensation de cette vapeur libère-t-elle, en kW, arrondie au dixième ?</strong>`,
          answer: p, tolerance: Math.max(0.1, 0.012 * p), unit: 'kW',
          pieges: [q * 2460 / 60, q * 2.46, q * 4.18 * 100 / 3600],
          hint: 'Pendant la condensation, l\'énergie dépend de la masse et de l\'enthalpie de changement d\'état. Une puissance en kW correspond à des kJ par seconde.',
          solution: [
            `Énergie libérée chaque heure :$$\\begin{aligned} Q &= m \\times L \\\\[4pt] Q &= ${q} \\times 2460 = ${q * 2460}\\ \\text{kJ} \\end{aligned}$$`,
            `Une heure dure 3 600 s :$$P = \\dfrac{${q * 2460}}{3600} = ${fr(p, 1)}\\ \\text{kW}$$`
          ]
        };
      }
    },
    {
      titre: 'Flux de chaleur à travers un mur isolé',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la façade nord d\'une école', mur: 'béton', lm: 2, em: [16, 22], s: [60, 140] },
          { t: 'le pignon d\'une maison ancienne', mur: 'pierre', lm: 1.4, em: [40, 60], s: [30, 55] }
        ]);
        const em = rand(...cas.em), ei = 2 * rand(4, 8), s = rand(...cas.s), te = rand(-7, 5), li = pick([0.032, 0.035, 0.038]);
        const r = parseFloat((em / 100 / cas.lm + ei / 100 / li + 0.17).toFixed(2));
        const f = Math.round(s * (20 - te) / r);
        const st = te < 0 ? `(${te})` : te;
        return {
          statement: `Lors d'un audit énergétique, Emma étudie ${cas.t}. Le mur est fait de ${em} cm de ${cas.mur}, de conductivité ${nb(cas.lm, 1)} W/(m·K), et de ${ei} cm d'isolant, de conductivité ${nb(li, 3)} W/(m·K). Sa surface est de ${s} m². Il fait 20 °C à l'intérieur et ${te} °C dehors.<br/><br/>Pour les échanges avec l'air sur les deux faces, on ajoute une résistance de 0,17 m²·K/W.<br/><br/><strong>Quel flux de chaleur traverse le mur, en watts, arrondi à l'unité ?</strong>`,
          answer: f, tolerance: Math.max(2, 0.012 * f), unit: 'W',
          pieges: [s * (20 - te) / (em / 100 / cas.lm + 0.17), s * (20 - te) * r, (20 - te) / r],
          hint: 'Calcule la résistance de chaque couche avec son épaisseur en mètres, puis ajoute toutes les résistances. Le flux dépend ensuite de la surface et de l\'écart de température.',
          solution: [
            `Résistance thermique totale :$$\\begin{aligned} R &= \\dfrac{${fr(em / 100, 2)}}{${fr(cas.lm, 1)}} + \\dfrac{${fr(ei / 100, 2)}}{${fr(li, 3)}} + 0{,}17 \\\\[8pt] R &= ${fr(r, 2)}\\ \\text{m}^2\\text{·K/W} \\end{aligned}$$`,
            `Flux à travers le mur :$$\\begin{aligned} \\varphi &= \\dfrac{S \\times (\\theta_{\\text{int}} - \\theta_{\\text{ext}})}{R} \\\\[8pt] \\varphi &= \\dfrac{${s} \\times (20 - ${st})}{${fr(r, 2)}} \\\\[8pt] \\varphi &= ${f}\\ \\text{W} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Mettre en chauffe un bassin de piscine',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2018',
      enonce: 'Une piscine publique remplit son bassin de 650 m³ avec de l\'eau à 10 °C. L\'eau doit atteindre 28 °C en 36 h. La puissance reçue par l\'eau est de 377 kW et le rendement de l\'installation de chauffage est de 82 %.<br/><br/>Données : $c = 4{,}18 \\times 10^3\\ \\text{J/(kg·K)}$ et $\\rho = 1000\\ \\text{kg/m}^3$.<br/><br/><strong>1. Calcule l\'énergie nécessaire pour chauffer l\'eau, en joules puis en kWh.<br/>2. La durée prévue est-elle respectée ?<br/>3. Calcule la puissance consommée par l\'installation, puis les pertes.<br/>4. Pourquoi la durée réelle risque-t-elle d\'être plus longue ?</strong>',
      correction: [
        '<strong>1.</strong> La masse d\'eau est de 650 000 kg :$$\\begin{aligned} Q &= m \\times c \\times \\Delta\\theta \\\\[4pt] Q &= 650\\,000 \\times 4180 \\times (28 - 10) \\\\[4pt] Q &= 4{,}89 \\times 10^{10}\\ \\text{J} \\end{aligned}$$En kWh :$$Q = \\dfrac{4{,}89 \\times 10^{10}}{3{,}6 \\times 10^6} = 1{,}36 \\times 10^4\\ \\text{kWh}$$',
        '<strong>2.</strong> Durée de chauffe :$$\\Delta t = \\dfrac{4{,}89 \\times 10^{10}}{377 \\times 10^3} = 1{,}30 \\times 10^5\\ \\text{s}$$Cela correspond à 36 h : la durée prévue est respectée, sans marge.',
        '<strong>3.</strong> Puissance consommée :$$P_{\\text{cons}} = \\dfrac{377}{0{,}82} = 460\\ \\text{kW}$$Pertes :$$P_{\\text{pertes}} = 460 - 377 = 83\\ \\text{kW}$$',
        '<strong>4.</strong> Pendant ces 36 h, le bassin perd déjà de la chaleur : l\'eau s\'évapore à la surface et chauffe les parois. Une partie des 377 kW compense ces pertes au lieu d\'élever la température.'
      ]
    },
    {
      titre: 'Récupérer la chaleur des fumées',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'Dans la chaudière à condensation d\'un lycée, la combustion de 1 kg de méthane produit 2,25 kg de vapeur d\'eau. Cette vapeur sort du corps de chauffe à 170 °C et quitte l\'échangeur à 45 °C, sous forme liquide.<br/><br/>Pour simplifier, on suppose que toute la vapeur se condense à 100 °C.<br/><br/>Données : 2,01 kJ/(kg·K) pour la vapeur, 4,20 kJ/(kg·K) pour l\'eau liquide et 2 260 kJ/kg pour la vaporisation.<br/><br/><strong>1. Calcule l\'énergie libérée à chaque étape : refroidissement de la vapeur, condensation, refroidissement de l\'eau liquide.<br/>2. Quelle part de cette énergie vient de la condensation ?<br/>3. Que se passe-t-il si l\'eau du retour de chauffage est trop chaude ?</strong>',
      correction: [
        '<strong>1.</strong> Refroidissement de la vapeur, de 170 °C à 100 °C :$$\\begin{aligned} Q_1 &= 2{,}25 \\times 2{,}01 \\times (170 - 100) \\\\[4pt] Q_1 &= 317\\ \\text{kJ} \\end{aligned}$$Condensation à 100 °C :$$Q_2 = 2{,}25 \\times 2260 = 5085\\ \\text{kJ}$$Refroidissement de l\'eau liquide, de 100 °C à 45 °C :$$\\begin{aligned} Q_3 &= 2{,}25 \\times 4{,}20 \\times (100 - 45) \\\\[4pt] Q_3 &= 520\\ \\text{kJ} \\end{aligned}$$',
        '<strong>2.</strong> Énergie totale : $317 + 5085 + 520 = 5922\\ \\text{kJ}$.$$\\dfrac{5085}{5922} = 0{,}86$$La condensation fournit environ 86 % de l\'énergie récupérée sur l\'eau des fumées.',
        '<strong>3.</strong> En réalité, dans les fumées du gaz naturel, la vapeur ne se condense qu\'en dessous de 55 °C environ. Si l\'eau du retour est plus chaude, la vapeur part dans le conduit sans se condenser et cette énergie est perdue.<br/><br/>C\'est pourquoi ces chaudières conviennent bien aux émetteurs à basse température.'
      ]
    },
    {
      titre: 'Une journée de soleil sur un ballon',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'Dix capteurs solaires de 2,00 m² chacun chauffent le ballon de 500 L d\'un logement collectif. Chaque mètre carré reçoit 1,80 kWh de rayonnement par jour. Le rendement des capteurs est de 70 %.<br/><br/>Données : $c = 4{,}20\\ \\text{kJ/(kg·K)}$ et $\\rho = 1000\\ \\text{kg/m}^3$. On néglige les pertes du ballon.<br/><br/><strong>1. Calcule l\'énergie transmise à l\'eau en une journée, en kWh puis en MJ.<br/>2. De combien la température de l\'eau augmente-t-elle si personne ne tire d\'eau chaude ?<br/>3. L\'eau est à 40 °C au matin, après plusieurs jours de soleil sans soutirage. Quel est le risque et quelle protection faut-il prévoir ?</strong>',
      correction: [
        '<strong>1.</strong> Surface totale : $10 \\times 2{,}00 = 20\\ \\text{m}^2$.$$\\begin{aligned} Q &= 20 \\times 1{,}80 \\times 0{,}70 \\\\[4pt] Q &= 25{,}2\\ \\text{kWh} \\\\[4pt] Q &= 25{,}2 \\times 3{,}6 = 90{,}7\\ \\text{MJ} \\end{aligned}$$',
        '<strong>2.</strong> Élévation de température :$$\\begin{aligned} \\Delta\\theta &= \\dfrac{Q}{m \\times c} \\\\[8pt] \\Delta\\theta &= \\dfrac{90\\,700}{500 \\times 4{,}20} = 43{,}2\\ \\text{°C} \\end{aligned}$$',
        '<strong>3.</strong> L\'eau pourrait dépasser 80 °C le soir. Le liquide des capteurs risque de surchauffer, la pression monte et l\'eau distribuée peut brûler les usagers.<br/><br/>On prévoit une limite de température du ballon, une soupape de sécurité, un vase d\'expansion et un mitigeur sur le départ d\'eau chaude.'
      ]
    }
  ],

  probleme: {
    context: 'Un ballon électrique de 200 L alimente un petit cabinet dentaire. Chaque nuit, il chauffe l\'eau de 15 °C à 60 °C. Sa résistance fournit 2,2 kW.<br/><br/>Le ballon est entouré de 5 cm d\'isolant, de conductivité 0,030 W/(m·K), sur une surface de 3 m². La pièce est à 20 °C. On suppose que l\'eau reste à 60 °C toute la journée et que l\'isolant est la seule résistance thermique.<br/><br/>On prend 4 180 J/(kg·K) et 1 000 kg/m³ pour l\'eau.',
    tasks: [
      'Calculer l\'énergie nécessaire pour chauffer l\'eau, en kWh.',
      'Calculer la durée de chauffe, sans tenir compte des pertes.',
      'Calculer le flux de chaleur perdu à travers l\'isolant, puis l\'énergie perdue en 24 h.',
      'Comparer cette perte à l\'énergie de chauffe et indiquer l\'effet d\'un isolant deux fois plus épais.'
    ],
    solutions: [
      'Énergie reçue par les 200 kg d\'eau :$$\\begin{aligned} Q &= 200 \\times 4180 \\times (60 - 15) \\\\[4pt] Q &= 3{,}762 \\times 10^7\\ \\text{J} \\\\[4pt] Q &= \\dfrac{3{,}762 \\times 10^7}{3{,}6 \\times 10^6} = 10{,}45\\ \\text{kWh} \\end{aligned}$$',
      'Durée de chauffe :$$\\Delta t = \\dfrac{10{,}45}{2{,}2} = 4{,}75\\ \\text{h}$$Cela fait 4 h 45 min.',
      'Résistance thermique de l\'isolant :$$R = \\dfrac{0{,}05}{0{,}030} = 1{,}67\\ \\text{m}^2\\text{·K/W}$$Flux perdu, avec un écart de 40 °C :$$\\varphi = \\dfrac{3 \\times (60 - 20)}{1{,}67} = 72\\ \\text{W}$$Énergie perdue en 24 h :$$Q_{\\text{p}} = 0{,}072 \\times 24 = 1{,}73\\ \\text{kWh}$$',
      'Part des pertes :$$\\dfrac{1{,}73}{10{,}45} = 0{,}166$$Les pertes représentent environ 17 % de l\'énergie de chauffe.<br/><br/>Avec 10 cm d\'isolant, la résistance double. Le flux tombe à 36 W et les pertes à environ 0,86 kWh par jour, si la surface change peu.'
    ],
    finalAnswer: 'La chauffe demande 10,45 kWh et dure 4 h 45 min. Les pertes ajoutent environ 1,7 kWh par jour. Doubler l\'isolant les divise par deux.'
  }
});
