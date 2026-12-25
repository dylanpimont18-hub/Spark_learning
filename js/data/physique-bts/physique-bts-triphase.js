/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-triphase.js
   Physique-chimie : triphasé et puissances
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-triphase',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Triphasé et puissances',
  subtitle: 'Tensions simples et composées, puissances, théorème de Boucherot, facteur de puissance',
  keywords: ['Triphasé', 'Tension composée', 'Puissance active', 'Puissance réactive', 'Facteur de puissance', 'Théorème de Boucherot'],

  cours: {
    intro: 'Le moteur d\'une pompe, la batterie électrique d\'une CTA et le compresseur d\'un groupe froid sont souvent alimentés en triphasé 230 / 400 V.<br/><br/>Avant de choisir un câble ou un disjoncteur, il faut connaître le courant absorbé. Avant de signer le contrat d\'électricité, il faut connaître la puissance de toute l\'installation. Ces deux calculs reposent sur les mêmes lois.',
    principe: 'Un réseau triphasé a trois phases, notées L1, L2 et L3, et le plus souvent un neutre N. Les trois tensions ont la même valeur efficace et la même fréquence, 50 Hz. Elles sont décalées entre elles d\'un tiers de période.<br/><br/><strong>Deux tensions.</strong> La tension simple $V$ se mesure entre une phase et le neutre : 230 V. La tension composée $U$ se mesure entre deux phases : 400 V. On a $U = \\sqrt{3} \\times V$.<br/><br/><strong>Deux couplages.</strong> En étoile, chaque récepteur est soumis à $V$. En triangle, il est soumis à $U$.<br/><br/><strong>Trois puissances.</strong> La puissance active $P$ est celle qui devient chaleur ou travail. La puissance réactive $Q$ entretient le champ magnétique des moteurs et des transformateurs, sans fournir de travail. La puissance apparente $S$ fixe le courant, donc la taille des câbles et du transformateur.<br/><br/>Le facteur de puissance $\\dfrac{P}{S}$ dit quelle part de $S$ est utile. Des condensateurs placés près des moteurs fournissent la puissance réactive sur place : la ligne transporte alors moins de courant.',
    diagram: {
      title: 'Couplage en étoile, couplage en triangle',
      svg: `
        <svg viewBox="0 0 360 250" role="img" aria-labelledby="tr-t tr-d">
          <title id="tr-t">Trois récepteurs couplés en étoile, puis en triangle</title>
          <desc id="tr-d">À gauche, trois récepteurs relient chacun une phase au point neutre : chacun est soumis à la tension simple V. À droite, trois récepteurs relient les phases deux à deux : chacun est soumis à la tension composée U.</desc>
          <path class="trait" d="M90 36V62M84 62H96V94H84ZM90 94V120M90 120L112.500 138M137.500 158L160 176M90 120L67.500 138M42.500 158L20 176"/>
          <rect class="trait" x="109" y="142" width="32" height="12" transform="rotate(38.660 125 148)"/>
          <rect class="trait" x="39" y="142" width="32" height="12" transform="rotate(-38.660 55 148)"/>
          <path class="trait" d="M270 36L297.900 91.700M312.100 120.300L340 176M270 36L242.100 91.700M227.900 120.300L200 176M200 176H254M286 176H340M254 170H286V182H254Z"/>
          <rect class="trait" x="289" y="100" width="32" height="12" transform="rotate(63.430 305 106)"/>
          <rect class="trait" x="219" y="100" width="32" height="12" transform="rotate(-63.430 235 106)"/>
          <path class="froid" d="M72 116V42M67 50L72 41L77 50"/>
          <path class="chaud" d="M166 162L104 40M103 50L103.500 39L112 45"/>
          <path class="chaud" d="M350 164L287 40M286 50L286.500 39L295 45"/>
          <circle class="point" cx="90" cy="36" r="3.500"/><circle class="point" cx="160" cy="176" r="3.500"/><circle class="point" cx="20" cy="176" r="3.500"/><circle class="point" cx="90" cy="120" r="3.500"/>
          <circle class="point" cx="270" cy="36" r="3.500"/><circle class="point" cx="340" cy="176" r="3.500"/><circle class="point" cx="200" cy="176" r="3.500"/>
          <text class="texte" x="90" y="24" font-size="13" text-anchor="middle">L1</text>
          <text class="texte" x="160" y="197" font-size="13" text-anchor="middle">L2</text>
          <text class="texte" x="20" y="197" font-size="13" text-anchor="middle">L3</text>
          <text class="texte" x="90" y="142" font-size="13" text-anchor="middle">N</text>
          <text class="texte" x="270" y="24" font-size="13" text-anchor="middle">L1</text>
          <text class="texte" x="340" y="197" font-size="13" text-anchor="middle">L2</text>
          <text class="texte" x="200" y="197" font-size="13" text-anchor="middle">L3</text>
          <text class="texte" x="62" y="84" font-size="14" text-anchor="end">V</text>
          <text class="texte" x="146" y="94" font-size="14">U</text>
          <text class="texte" x="328" y="94" font-size="14">U</text>
          <text class="accent" x="90" y="222" font-size="14" text-anchor="middle">Étoile</text>
          <text class="accent" x="270" y="222" font-size="14" text-anchor="middle">Triangle</text>
          <text class="texte-doux" x="90" y="241" font-size="13" text-anchor="middle">V sur chaque récepteur</text>
          <text class="texte-doux" x="270" y="241" font-size="13" text-anchor="middle">U sur chaque récepteur</text>
        </svg>`,
      caption: 'Tension aux bornes de chaque récepteur selon le couplage : V = 230 V en étoile, U = 400 V en triangle.'
    },
    definitions: [
      { term: 'Tension simple $V$', def: 'Tension entre une phase et le neutre : 230 V sur le réseau basse tension.' },
      { term: 'Tension composée $U$', def: 'Tension entre deux phases : 400 V sur le réseau basse tension.' },
      { term: 'Puissance active $P$', def: 'Puissance réellement transformée en chaleur, en travail ou en lumière, en watts (W). C\'est elle que compte le compteur d\'énergie active.' },
      { term: 'Puissance réactive $Q$', def: 'Puissance échangée avec les champs magnétiques ou électriques, en voltampères réactifs (var). Elle est positive pour un moteur, négative pour un condensateur, nulle pour une résistance.' },
      { term: 'Puissance apparente $S$', def: 'Produit qui fixe le courant en ligne, en voltampères (VA). Les transformateurs et les contrats sont exprimés en kVA.' },
      { term: 'Facteur de puissance', def: 'Rapport $\\dfrac{P}{S}$, égal à $\\cos\\varphi$ pour des tensions et des courants sinusoïdaux. Il est compris entre 0 et 1.' },
      { term: 'Théorème de Boucherot', def: 'Dans une installation, les puissances actives s\'additionnent, et les puissances réactives aussi. Les puissances apparentes ne s\'additionnent pas.' }
    ],
    formulas: [
      { tex: 'U = \\sqrt{3} \\times V', legende: '$U$ : tension composée, entre deux phases (V)<br/>$V$ : tension simple, entre phase et neutre (V)' },
      { tex: 'P = \\sqrt{3} \\times U \\times I \\times \\cos\\varphi', legende: '$P$ : puissance active absorbée par un récepteur triphasé équilibré (W)<br/>$U$ : tension composée (V)<br/>$I$ : courant en ligne (A)<br/>$\\cos\\varphi$ : facteur de puissance<br/>La formule est la même en étoile et en triangle.' },
      { tex: 'S = \\sqrt{3} \\times U \\times I = \\sqrt{P^2 + Q^2}', legende: '$S$ : puissance apparente (VA)<br/>$P$ : puissance active (W)<br/>$Q$ : puissance réactive (var), avec $Q = P \\times \\tan\\varphi$' },
      { tex: 'P = P_1 + P_2 + \\dots \\qquad Q = Q_1 + Q_2 + \\dots', legende: 'Théorème de Boucherot<br/>$P$, $Q$ : puissances active et réactive de toute l\'installation<br/>$P_1$, $Q_1$… : puissances de chaque récepteur' },
      { tex: 'Q_{\\text{c}} = P \\times (\\tan\\varphi - \\tan\\varphi\')', legende: '$Q_{\\text{c}}$ : puissance réactive que les condensateurs doivent fournir (var)<br/>$P$ : puissance active de l\'installation (W)<br/>$\\varphi$, $\\varphi\'$ : déphasages avant et après la compensation' },
      { tex: 'C = \\dfrac{Q_{\\text{c}}}{3 \\times \\omega \\times U^2}', legende: '$C$ : capacité de chacun des trois condensateurs couplés en triangle (F)<br/>$\\omega = 2\\pi f$ : pulsation, soit 314 rad/s à 50 Hz<br/>$U$ : tension composée (V)' }
    ],
    method: {
      title: 'Trouver le courant total d\'une installation',
      steps: [
        'Calculer la puissance active absorbée par chaque récepteur. Pour un moteur, diviser la puissance utile par le rendement.',
        'Calculer la puissance réactive de chaque récepteur : $Q = P \\times \\tan\\varphi$.',
        'Additionner les puissances actives, puis les puissances réactives.',
        'Calculer la puissance apparente : $S = \\sqrt{P^2 + Q^2}$.',
        'En déduire le courant en ligne : $I = \\dfrac{S}{\\sqrt{3} \\times U}$.'
      ]
    },
    example: {
      statement: 'La plaque du moteur d\'une pompe indique : 11 kW, rendement 90 %, $\\cos\\varphi = 0{,}84$. Le moteur est alimenté par le réseau triphasé 230 / 400 V.<br/><br/>Calculer le courant en ligne et la puissance réactive au régime nominal.',
      steps: [
        'La puissance de la plaque est la puissance utile, sur l\'arbre. Puissance active absorbée :$$P = \\dfrac{P_{\\text{u}}}{\\eta} = \\dfrac{11\\,000}{0{,}90} = 12\\,222\\ \\text{W}$$',
        'Courant en ligne :$$\\begin{aligned} I &= \\dfrac{P}{\\sqrt{3} \\times U \\times \\cos\\varphi} \\\\[8pt] I &= \\dfrac{12\\,222}{\\sqrt{3} \\times 400 \\times 0{,}84} \\\\[8pt] I &= 21{,}0\\ \\text{A} \\end{aligned}$$',
        'Pour $\\cos\\varphi = 0{,}84$, la calculatrice donne $\\tan\\varphi = 0{,}646$. Puissance réactive :$$Q = 12\\,222 \\times 0{,}646 = 7895\\ \\text{var}$$'
      ],
      answer: 'Le moteur absorbe 21,0 A dans chaque phase et 7,9 kvar de puissance réactive.'
    },
    piege: '<strong>Additionner les puissances apparentes ou les courants.</strong> Un radiateur électrique et un moteur n\'ont pas le même déphasage : leurs courants n\'atteignent pas leur maximum en même temps. La somme des valeurs efficaces est donc trop grande.<br/><br/>Il faut additionner les $P$ d\'un côté, les $Q$ de l\'autre, puis recalculer $S$ et $I$. L\'autre oubli fréquent est celui de $\\sqrt{3}$ : il donne un courant 1,7 fois trop grand.',
    recap: [
      'La tension composée vaut $\\sqrt{3}$ fois la tension simple : 400 V et 230 V.',
      'En étoile, un récepteur reçoit la tension simple ; en triangle, la tension composée.',
      'La puissance d\'un moteur, sur sa plaque, est la puissance utile : on divise par le rendement pour trouver la puissance absorbée.',
      'Les puissances actives s\'additionnent, les puissances réactives aussi, mais pas les puissances apparentes.',
      'Des condensateurs réduisent la puissance réactive et le courant en ligne, sans changer la puissance active.'
    ]
  },

  quiz: [
    {
      q: 'Sur un réseau 230 / 400 V, un voltmètre est placé entre les phases L1 et L3. Que mesure-t-il ?',
      options: ['230 V', '400 V', '690 V', '0 V'],
      answer: 1,
      correction: 'Entre deux phases, on mesure la tension composée : 400 V. La valeur 230 V se mesure entre une phase et le neutre. 690 V est le résultat de $400 \\times \\sqrt{3}$, qui n\'a pas de sens ici.'
    },
    {
      q: 'Trois résistances prévues pour 230 V doivent être raccordées à un réseau 230 / 400 V. Quel couplage choisir ?',
      options: [
        'En triangle, pour appliquer 230 V à chacune',
        'En série entre deux phases, sans le neutre',
        'En étoile, pour appliquer 230 V à chacune',
        'En parallèle entre les phases L1 et L2'
      ],
      answer: 2,
      correction: 'En étoile, chaque résistance est entre une phase et le point neutre, sous 230 V. En triangle, elle serait sous 400 V, dissiperait trois fois trop de puissance et serait détruite.'
    },
    {
      q: 'Un aérotherme électrique de 9 kW est alimenté en triphasé 400 V. Quel est le courant en ligne ?',
      options: ['13,0 A', '22,5 A', '39,1 A', '7,5 A'],
      answer: 0,
      correction: 'Pour des résistances, $\\cos\\varphi = 1$ :$$I = \\dfrac{9000}{\\sqrt{3} \\times 400} = 13{,}0\\ \\text{A}$$22,5 A vient de l\'oubli de $\\sqrt{3}$.'
    },
    {
      q: 'La plaque d\'un moteur triphasé indique 5,5 kW et un rendement de 88 %. Quelle puissance active absorbe-t-il au régime nominal ?',
      options: ['4,84 kW', '5,50 kW', '9,53 kW', '6,25 kW'],
      answer: 3,
      correction: 'La plaque donne la puissance utile sur l\'arbre :$$P = \\dfrac{5{,}5}{0{,}88} = 6{,}25\\ \\text{kW}$$Multiplier par le rendement donne 4,84 kW : le moteur recevrait alors moins qu\'il ne fournit.'
    },
    {
      q: 'Quelle puissance fixe la section des câbles et la taille du transformateur ?',
      options: ['La puissance active', 'La puissance réactive', 'La puissance apparente', 'La puissance utile'],
      answer: 2,
      correction: 'À tension fixée, le courant est proportionnel à $S$. Deux installations de même puissance active peuvent appeler des courants très différents si leur facteur de puissance n\'est pas le même.'
    },
    {
      q: 'Un moteur absorbe 8 kW et 6 kvar. Quelle est sa puissance apparente ?',
      options: ['14 kVA', '10 kVA', '2 kVA', '5,3 kVA'],
      answer: 1,
      correction: 'On applique la relation du triangle rectangle :$$S = \\sqrt{8^2 + 6^2} = 10\\ \\text{kVA}$$Additionner 8 et 6 donne 14, mais $P$ et $Q$ ne s\'ajoutent pas directement.'
    },
    {
      q: 'On branche des condensateurs en tête d\'un atelier rempli de moteurs. Qu\'est-ce qui diminue ?',
      options: [
        'L\'énergie active consommée par les moteurs',
        'La tension composée aux bornes des moteurs',
        'Le courant absorbé par chacun des moteurs',
        'Le courant fourni par le réseau à l\'atelier'
      ],
      answer: 3,
      correction: 'Les condensateurs fournissent sur place une partie de la puissance réactive. Le réseau en fournit moins, donc le courant en amont baisse. Chaque moteur, lui, absorbe toujours le même courant.'
    },
    {
      q: 'Une installation comporte un moteur (10 kW, 8 kvar) et des résistances (6 kW). Quel est le bilan ?',
      options: [
        '16 kW et 8 kvar, soit 17,9 kVA',
        '16 kW et 8 kvar, soit 24,0 kVA',
        '16 kW et 14 kvar, soit 21,3 kVA',
        '10 kW et 8 kvar, soit 12,8 kVA'
      ],
      answer: 0,
      correction: 'Les résistances n\'absorbent pas de puissance réactive. On trouve $P = 16\\ \\text{kW}$, $Q = 8\\ \\text{kvar}$, puis :$$S = \\sqrt{16^2 + 8^2} = 17{,}9\\ \\text{kVA}$$24,0 est la somme de $P$ et de $Q$.'
    },
    {
      q: 'Une batterie de résistances fournit 12 kW en triangle. On la couple en étoile sur le même réseau. Quelle puissance fournit-elle ?',
      options: ['12 kW', '6,9 kW', '4 kW', '36 kW'],
      answer: 2,
      correction: 'La tension sur chaque résistance est divisée par $\\sqrt{3}$. La puissance varie comme le carré de la tension : elle est divisée par 3, soit 4 kW. Diviser seulement par $\\sqrt{3}$ donne 6,9 kW.'
    },
    {
      q: 'Deux installations ont la même puissance active sous 400 V. La première a $\\cos\\varphi = 0{,}95$, la seconde 0,70. Laquelle chauffe le plus ses câbles, à section égale ?',
      options: [
        'La première, car son facteur de puissance est plus grand',
        'La seconde, car elle appelle un courant plus fort',
        'Les deux de la même façon, car la puissance active est égale',
        'La seconde, car sa tension composée est plus élevée'
      ],
      answer: 1,
      correction: 'Le courant vaut $\\dfrac{P}{\\sqrt{3} \\times U \\times \\cos\\varphi}$ : il est 1,36 fois plus grand dans la seconde. Les pertes dans les câbles varient comme le carré du courant.'
    }
  ],

  exercices: [
    {
      titre: 'Courant d\'un appareil de chauffage électrique',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la batterie électrique d\'une petite CTA', p: [6, 24] },
          { t: 'un ballon d\'eau chaude collectif à résistances', p: [9, 30] },
          { t: 'un aérotherme de chantier', p: [5, 15] }
        ]);
        const p = 0.5 * rand(cas.p[0] * 2, cas.p[1] * 2);
        const i = parseFloat((p * 1000 / (Math.sqrt(3) * 400)).toFixed(1));
        return {
          statement: `Un électricien raccorde ${cas.t}. La plaque indique ${nb(p, 1)} kW en triphasé 400 V. L'appareil ne contient que des résistances, son facteur de puissance vaut donc 1.<br/><br/>Avant de choisir le disjoncteur, il doit connaître le courant qui passe dans chaque phase.<br/><br/><strong>Quel est le courant en ligne, en A, arrondi au dixième ?</strong>`,
          answer: i, tolerance: Math.max(0.1, 0.01 * i), unit: 'A',
          pieges: [p * 1000 / 400, p * 1000 / 230, p * 1000 / 1200],
          hint: 'La tension de 400 V est la tension composée. Pars de la formule de la puissance active en triphasé, avec un facteur de puissance de 1.',
          solution: [
            `Puissance en watts :$$P = ${fr(p, 1)}\\ \\text{kW} = ${p * 1000}\\ \\text{W}$$`,
            `Courant en ligne :$$\\begin{aligned} I &= \\dfrac{P}{\\sqrt{3} \\times U \\times \\cos\\varphi} \\\\[8pt] I &= \\dfrac{${p * 1000}}{\\sqrt{3} \\times 400 \\times 1} \\\\[8pt] I &= ${fr(i, 1)}\\ \\text{A} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Facteur de puissance d\'un moteur',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la pompe d\'un réseau de chauffage', p: [1.5, 2.2, 3, 4], e: [81, 86], c: [0.78, 0.84] },
          { t: 'le ventilateur de soufflage d\'une CTA', p: [5.5, 7.5, 11], e: [87, 91], c: [0.82, 0.88] },
          { t: 'le compresseur d\'une chambre froide', p: [15, 18.5, 22], e: [90, 93], c: [0.83, 0.88] }
        ]);
        const p = pick(cas.p), e = rand(...cas.e), c0 = randFloat(cas.c[0], cas.c[1], 2);
        const pa = Math.round(p * 1000 / (e / 100));
        const i = parseFloat((pa / (Math.sqrt(3) * 400 * c0)).toFixed(1));
        const c = parseFloat((pa / Math.round(Math.sqrt(3) * 400 * i)).toFixed(2));
        return {
          statement: `Le technicien de maintenance remplace le moteur qui entraîne ${cas.t}. La plaque de l'ancien moteur est en partie effacée. On y lit encore : ${nb(p, 1)} kW, ${nb(i, 1)} A, 400 V, rendement ${e} %.<br/><br/>Le facteur de puissance a disparu. Il en a besoin pour estimer la puissance réactive absorbée au régime nominal.<br/><br/><strong>Quel est le facteur de puissance du moteur, arrondi au centième ?</strong>`,
          answer: c, tolerance: 0.012, unit: '',
          pieges: [p * 1000 / (Math.sqrt(3) * 400 * i), pa / (400 * i), p * 1000 * e / 100 / (Math.sqrt(3) * 400 * i)],
          hint: 'La puissance de la plaque est la puissance utile. Calcule la puissance active absorbée, puis compare-la à la puissance apparente.',
          solution: [
            `Puissance active absorbée :$$P = \\dfrac{${p * 1000}}{${fr(e / 100, 2)}} = ${pa}\\ \\text{W}$$`,
            `Puissance apparente :$$S = \\sqrt{3} \\times 400 \\times ${fr(i, 1)} = ${Math.round(Math.sqrt(3) * 400 * i)}\\ \\text{VA}$$`,
            `Facteur de puissance :$$\\dfrac{P}{S} = \\dfrac{${pa}}{${Math.round(Math.sqrt(3) * 400 * i)}} = ${fr(c, 2)}$$`
          ]
        };
      }
    },
    {
      titre: 'Dimensionner une batterie de condensateurs',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la chaufferie d\'un hôpital', p: [40, 90] },
          { t: 'la salle des machines d\'une patinoire', p: [120, 220] },
          { t: 'la station de pompage d\'un réseau de chaleur', p: [70, 150] }
        ]);
        const p = 5 * rand(cas.p[0] / 5, cas.p[1] / 5), c = pick([0.72, 0.75, 0.78, 0.8, 0.82]);
        const t = parseFloat(Math.tan(Math.acos(c)).toFixed(3));
        const q = parseFloat((p * (t - 0.4)).toFixed(1));
        return {
          statement: `Le gestionnaire reçoit chaque hiver une facture d'énergie réactive pour ${cas.t}. L'installation absorbe ${p} kW avec un facteur de puissance de ${nb(c, 2)}, ce qui correspond à $\\tan\\varphi = ${fr(t, 3)}$.<br/><br/>Le contrat demande de ne pas dépasser $\\tan\\varphi' = 0{,}4$. On installe des condensateurs pour atteindre exactement cette valeur.<br/><br/><strong>Quelle puissance réactive les condensateurs doivent-ils fournir, en kvar, arrondie au dixième ?</strong>`,
          answer: q, tolerance: Math.max(0.2, 0.01 * q), unit: 'kvar',
          pieges: [p * t, p * 0.4, p * (0.93 - c), p * (t + 0.4)].filter(x => Math.abs(x - q) > 0.03 * q),
          hint: 'Calcule la puissance réactive avant la compensation, puis celle qui est permise. Les condensateurs fournissent la différence.',
          solution: [
            `Puissance réactive avant la compensation :$$Q = ${p} \\times ${fr(t, 3)} = ${fr(p * t, 1)}\\ \\text{kvar}$$`,
            `Puissance réactive permise :$$Q' = ${p} \\times 0{,}4 = ${fr(p * 0.4, 1)}\\ \\text{kvar}$$`,
            `Puissance réactive à fournir :$$\\begin{aligned} Q_{\\text{c}} &= P \\times (\\tan\\varphi - \\tan\\varphi') \\\\[4pt] Q_{\\text{c}} &= ${p} \\times (${fr(t, 3)} - 0{,}4) \\\\[4pt] Q_{\\text{c}} &= ${fr(q, 1)}\\ \\text{kvar} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Raccorder une batterie de chauffage',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2025',
      enonce: 'La CTA des vestiaires d\'une piscine a une batterie électrique de 20 kW, sur le réseau triphasé 230 / 400 V. Elle est formée de deux épingles de 10 kW, alimentées sous la même tension. Dans chaque épingle, trois résistances identiques sont couplées en triangle. La documentation annonce un courant de 28,9 A.<br/><br/>La batterie fonctionne 3 h 30 par jour pendant 89 jours d\'hiver. Le prix de l\'électricité est de 0,23 € par kWh.<br/><br/><strong>1. Les deux épingles sont-elles en série ou en parallèle ?<br/>2. Quelle est la tension aux bornes de chaque résistance ? En déduire la valeur d\'une résistance.<br/>3. Vérifie le courant annoncé par la documentation.<br/>4. Calcule le coût de fonctionnement pour l\'hiver.</strong>',
      correction: [
        '<strong>1.</strong> Elles sont en parallèle : c\'est ce montage qui leur applique la même tension.',
        '<strong>2.</strong> En triangle, chaque résistance est branchée entre deux phases : elle est sous 400 V. Une épingle de 10 kW contient trois résistances :$$P_1 = \\dfrac{10\\,000}{3} = 3333\\ \\text{W}$$$$R = \\dfrac{U^2}{P_1} = \\dfrac{400^2}{3333} = 48\\ \\Omega$$',
        '<strong>3.</strong> Pour des résistances, le facteur de puissance vaut 1 :$$I = \\dfrac{20\\,000}{\\sqrt{3} \\times 400} = 28{,}9\\ \\text{A}$$La documentation est confirmée.',
        '<strong>4.</strong> Énergie consommée :$$E = 20 \\times 3{,}5 \\times 89 = 6230\\ \\text{kWh}$$Coût :$$6230 \\times 0{,}23 = 1433$$Le chauffage coûte donc 1 433 € pour l\'hiver.'
      ]
    },
    {
      titre: 'L\'alimentation d\'un lycée',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'Un lycée est alimenté par le réseau triphasé basse tension 230 / 400 V. Sa puissance apparente est de 240 kVA. Dans la chaufferie, la plaque d\'une pompe double indique, pour un moteur triphasé : 0,37 kW, 0,96 A sous 400 V, rendement 74 %.<br/><br/><strong>1. Que représentent les valeurs 230 V et 400 V ?<br/>2. Donne un avantage et un inconvénient d\'une alimentation en triphasé.<br/>3. Calcule le courant en ligne appelé par le lycée à pleine puissance.<br/>4. Calcule la puissance active absorbée par le moteur, puis son facteur de puissance.</strong>',
      correction: [
        '<strong>1.</strong> 230 V est la tension simple, entre une phase et le neutre. 400 V est la tension composée, entre deux phases.',
        '<strong>2.</strong> Le triphasé transporte une forte puissance avec des courants plus faibles, et il alimente directement les moteurs triphasés.<br/><br/>Il faut en revanche répartir les appareils monophasés entre les trois phases, sinon l\'une d\'elles est surchargée.',
        '<strong>3.</strong> Courant en ligne :$$I = \\dfrac{S}{\\sqrt{3} \\times U} = \\dfrac{240\\,000}{\\sqrt{3} \\times 400} = 346\\ \\text{A}$$',
        '<strong>4.</strong> Puissance active absorbée :$$P = \\dfrac{P_{\\text{u}}}{\\eta} = \\dfrac{0{,}37}{0{,}74} = 0{,}50\\ \\text{kW}$$Facteur de puissance :$$\\cos\\varphi = \\dfrac{500}{\\sqrt{3} \\times 400 \\times 0{,}96} = 0{,}75$$'
      ]
    },
    {
      titre: 'Lire une facture d\'énergie réactive',
      type: 'libre',
      source: null,
      enonce: 'La facture mensuelle d\'une usine de produits laitiers indique 12 000 kWh d\'énergie active et 9 600 kvarh d\'énergie réactive. Le contrat permet de consommer sans supplément une énergie réactive égale à 40 % de l\'énergie active.<br/><br/><strong>1. Calcule la valeur moyenne de $\\tan\\varphi$, puis le facteur de puissance.<br/>2. Quelle énergie réactive est facturée en supplément ?<br/>3. Le directeur pense que des condensateurs réduiront aussi l\'énergie active consommée par les moteurs. Que lui réponds-tu ?</strong>',
      correction: [
        '<strong>1.</strong> Sur la même durée, le rapport des énergies est celui des puissances :$$\\tan\\varphi = \\dfrac{9600}{12\\,000} = 0{,}80$$La calculatrice donne $\\varphi = 38{,}7°$, d\'où $\\cos\\varphi = 0{,}78$.',
        '<strong>2.</strong> Énergie réactive sans supplément :$$0{,}40 \\times 12\\,000 = 4800\\ \\text{kvarh}$$Énergie facturée en supplément :$$9600 - 4800 = 4800\\ \\text{kvarh}$$',
        '<strong>3.</strong> Les moteurs fournissent le même travail : leur énergie active ne change pas. Les condensateurs suppriment le supplément et réduisent le courant en ligne. Seules les pertes dans les câbles situés en amont diminuent, ce qui représente un gain faible.'
      ]
    }
  ],

  probleme: {
    context: 'Le tableau d\'une chaufferie est alimenté en triphasé 400 V, 50 Hz. Il dessert des pompes (15 kW absorbés, $\\cos\\varphi = 0{,}80$), le compresseur d\'une pompe à chaleur (40 kW absorbés, $\\cos\\varphi = 0{,}85$) et un appoint à résistances de 12 kW.<br/><br/>Le contrat d\'électricité demande que $\\tan\\varphi$ ne dépasse pas 0,4. L\'exploitant envisage une batterie de trois condensateurs couplés en triangle.',
    figure: {
      svg: `
        <svg viewBox="0 0 360 226" role="img" aria-labelledby="tr-p-t tr-p-d">
          <title id="tr-p-t">Triangle des puissances avant et après la compensation</title>
          <desc id="tr-p-d">Le côté horizontal est la puissance active P. Le côté vertical est la puissance réactive, Q avant la compensation et Q' après. Les condensateurs retirent la partie haute, Qc. La puissance apparente passe de S à S'.</desc>
          <path class="trait" d="M30 190H291"/>
          <path class="froid" d="M291 190V85.500"/>
          <path class="pointille" d="M291 85.500V50"/>
          <path class="chaud" d="M30 190L291 50"/>
          <path class="trait" d="M30 190L291 85.500"/>
          <path class="trait-doux" d="M303 50V85M299 57L303 49L307 57M299 78L303 86L307 78M279 190V178H291"/>
          <text class="texte" x="160" y="211" font-size="14" text-anchor="middle">P</text>
          <text class="texte" x="146" y="112" font-size="14" text-anchor="middle">S</text>
          <text class="texte" x="190" y="146" font-size="14" text-anchor="middle">S'</text>
          <text class="texte" x="302" y="142" font-size="14">Q'</text>
          <text class="texte" x="314" y="73" font-size="14">Qc</text>
          <text class="texte-doux" x="16" y="24" font-size="13">Q = Q' + Qc</text>
        </svg>`,
      caption: 'Triangle des puissances : les condensateurs retirent Qc, et la puissance apparente passe de S à S\'.'
    },
    tasks: [
      'Calculer les puissances active et réactive totales du tableau.',
      'Calculer la puissance apparente, le facteur de puissance et le courant en ligne.',
      'Vérifier si la condition du contrat est respectée, puis calculer la puissance réactive que doivent fournir les condensateurs pour atteindre $\\tan\\varphi\' = 0{,}4$.',
      'Calculer la capacité de chaque condensateur.',
      'Calculer le nouveau courant en ligne et conclure.'
    ],
    solutions: [
      'Puissance active :$$P = 15 + 40 + 12 = 67\\ \\text{kW}$$Pour les pompes, $\\tan\\varphi = 0{,}75$. Pour le compresseur, $\\tan\\varphi = 0{,}62$. Les résistances n\'absorbent pas de puissance réactive.$$\\begin{aligned} Q &= 15 \\times 0{,}75 + 40 \\times 0{,}62 \\\\[4pt] Q &= 36{,}05 \\approx 36\\ \\text{kvar} \\end{aligned}$$',
      'Puissance apparente :$$S = \\sqrt{67^2 + 36^2} = 76{,}1\\ \\text{kVA}$$Facteur de puissance :$$\\dfrac{67}{76{,}1} = 0{,}88$$Courant en ligne :$$I = \\dfrac{76\\,100}{\\sqrt{3} \\times 400} = 110\\ \\text{A}$$',
      'Valeur actuelle :$$\\tan\\varphi = \\dfrac{36}{67} = 0{,}54$$Elle dépasse 0,4 : le contrat n\'est pas respecté. Puissance réactive à fournir :$$\\begin{aligned} Q_{\\text{c}} &= 36 - 67 \\times 0{,}4 \\\\[4pt] Q_{\\text{c}} &= 9{,}2\\ \\text{kvar} \\end{aligned}$$',
      'Capacité, avec $\\omega = 314\\ \\text{rad/s}$ :$$\\begin{aligned} C &= \\dfrac{Q_{\\text{c}}}{3 \\times \\omega \\times U^2} \\\\[8pt] C &= \\dfrac{9200}{3 \\times 314 \\times 400^2} \\\\[8pt] C &= 6{,}1 \\times 10^{-5}\\ \\text{F} = 61\\ \\mathrm{\\mu}\\text{F} \\end{aligned}$$',
      'Puissance réactive restante : $36 - 9{,}2 = 26{,}8\\ \\text{kvar}$.$$S\' = \\sqrt{67^2 + 26{,}8^2} = 72{,}2\\ \\text{kVA}$$$$I\' = \\dfrac{72\\,200}{\\sqrt{3} \\times 400} = 104\\ \\text{A}$$Le courant en ligne baisse de 6 A environ.'
    ],
    finalAnswer: 'Il faut fournir 9,2 kvar, soit trois condensateurs de 61 µF au moins. Le contrat est alors respecté et le courant passe de 110 A à 104 A, sans changer la puissance active.'
  }
});
