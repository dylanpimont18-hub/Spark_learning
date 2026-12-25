/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-c2-2-variation-vitesse.js
   Génie climatique : variation de vitesse
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-c2-2-variation-vitesse',
  level: 3,
  subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Variation de vitesse',
  subtitle: 'Variateur de fréquence et lois de similitude des pompes et des ventilateurs',
  keywords: [
    'Variateur de vitesse',
    'Variateur de fréquence',
    'Lois de similitude',
    'Lois d\'affinité',
    'Pompe centrifuge',
    'Ventilateur',
    'Économie d\'énergie'
  ],
  cours: {
    intro: 'Dans un immeuble de bureaux, le ventilateur de la CTA souffle à plein débit du matin au soir, même quand la moitié des salles est vide. L\'exploitant hésite entre fermer un registre et installer un variateur de vitesse.<br/><br/>Les deux solutions donnent le même débit. Elles ne donnent pas du tout la même facture.',
    principe: 'La vitesse d\'un moteur asynchrone dépend de la fréquence qui l\'alimente. Un <strong>variateur de fréquence</strong> reçoit le réseau à 50 Hz et fournit au moteur une fréquence réglable : à 40 Hz, le moteur tourne à environ 80 % de sa vitesse.<br/><br/>Pour une pompe ou un ventilateur centrifuge, trois lois décrivent l\'effet de la vitesse. Le <strong>débit</strong> suit la vitesse. La <strong>pression</strong> suit le carré de la vitesse. La <strong>puissance</strong> suit le cube de la vitesse.<br/><br/>Pourquoi le cube ? La puissance est le produit du débit par la pression : une fois la vitesse pour le débit, deux fois pour la pression.<br/><br/><strong>Fermer une vanne ou un registre</strong> réduit aussi le débit, mais la machine tourne toujours à pleine vitesse. L\'énergie est dépensée pour franchir l\'obstacle, et la puissance baisse beaucoup moins.<br/><br/>Ces lois supposent que le réseau résiste comme le carré du débit et que le rendement ne change pas. Si l\'installation doit maintenir une pression ou vaincre une hauteur, l\'économie réelle est plus faible.',
    diagram: {
      title: 'Débit, pression et puissance selon la vitesse',
      svg: `
        <svg viewBox="0 0 360 292" role="img" aria-labelledby="c22-t c22-d">
        <title id="c22-t">Débit, pression et puissance d'un ventilateur selon sa vitesse</title>
        <desc id="c22-d">En abscisse la vitesse, de 0 à 100 %. En ordonnée la part de la valeur nominale. Le débit est une droite. La pression est une courbe au carré, la puissance une courbe au cube, la plus basse. À 80 % de la vitesse, le débit vaut 80 %, la pression 64 % et la puissance 51 %.</desc>
        <path class="axe" d="M50 16V210H344"/>
        <path class="froid" d="M50.0 210.0L63.5 201.0L77.0 192.0L90.5 183.0L104.0 174.0L117.5 165.0L131.0 156.0L144.5 147.0L158.0 138.0L171.5 129.0L185.0 120.0L198.5 111.0L212.0 102.0L225.5 93.0L239.0 84.0L252.5 75.0L266.0 66.0L279.5 57.0L293.0 48.0L306.5 39.0L320.0 30.0"/>
        <path class="trait-doux" d="M50.0 210.0L63.5 209.6L77.0 208.2L90.5 205.9L104.0 202.8L117.5 198.8L131.0 193.8L144.5 187.9L158.0 181.2L171.5 173.6L185.0 165.0L198.5 155.5L212.0 145.2L225.5 133.9L239.0 121.8L252.5 108.8L266.0 94.8L279.5 80.0L293.0 64.2L306.5 47.6L320.0 30.0"/>
        <path class="chaud" d="M50.0 210.0L63.5 210.0L77.0 209.8L90.5 209.4L104.0 208.6L117.5 207.2L131.0 205.1L144.5 202.3L158.0 198.5L171.5 193.6L185.0 187.5L198.5 180.1L212.0 171.1L225.5 160.6L239.0 148.3L252.5 134.1L266.0 117.8L279.5 99.5L293.0 78.8L306.5 55.7L320.0 30.0"/>
        <path class="pointille" d="M266 66V210M50 66H266M50 94.8H266M50 117.8H266"/>
        <circle class="point" cx="266" cy="66" r="4"/><circle class="point" cx="266" cy="94.8" r="4"/><circle class="point" cx="266" cy="117.8" r="4"/>
        <text class="texte" x="44" y="35" text-anchor="end">100</text>
        <text class="texte" x="44" y="70" text-anchor="end">80</text>
        <text class="texte" x="44" y="99" text-anchor="end">64</text>
        <text class="texte" x="44" y="122" text-anchor="end">51</text>
        <text class="texte" x="266" y="228" text-anchor="middle">80 %</text>
        <text class="texte" x="320" y="228" text-anchor="middle">100 %</text>
        <path class="froid" d="M34 276H56"/><path class="trait-doux" d="M128 276H150"/><path class="chaud" d="M240 276H262"/>
        <text class="texte" x="62" y="281">Débit</text>
        <text class="texte" x="156" y="281">Pression</text>
        <text class="texte" x="268" y="281">Puissance</text>
        <text class="texte-doux" x="58" y="20">% de la valeur nominale</text>
        <text class="texte-doux" x="344" y="254" text-anchor="end">Vitesse de rotation</text>
        </svg>`,
      caption: 'À 80 % de la vitesse, le débit vaut encore 80 % du maximum, mais la puissance n\'est plus que de 51 %.'
    },
    definitions: [
      { term: 'Variateur de fréquence', def: 'Appareil électronique placé entre le réseau et le moteur. Il règle la fréquence et la tension d\'alimentation, donc la vitesse du moteur.' },
      { term: 'Lois de similitude', def: 'Relations entre la vitesse d\'une pompe ou d\'un ventilateur centrifuge et son débit, sa pression et sa puissance. On les appelle aussi lois d\'affinité.' },
      { term: 'Consigne', def: 'Valeur que le variateur cherche à maintenir en agissant sur la vitesse : une pression, un débit, une température ou un taux de CO₂.' },
      { term: 'Laminage', def: 'Réduction du débit par fermeture partielle d\'une vanne ou d\'un registre, sans changer la vitesse de la machine.' },
      { term: 'Harmoniques', def: 'Déformations du courant créées par l\'électronique du variateur. Elles peuvent perturber les autres appareils, d\'où l\'emploi de filtres et de câbles blindés.' }
    ],
    formulas: [
      { tex: '\\dfrac{Q_2}{Q_1} = \\dfrac{N_2}{N_1}', legende: '$Q_1$, $Q_2$ : débits avant et après (même unité)<br/>$N_1$, $N_2$ : vitesses avant et après (tr/min ou %)' },
      { tex: '\\dfrac{H_2}{H_1} = \\left(\\dfrac{N_2}{N_1}\\right)^2', legende: '$H_1$, $H_2$ : pressions ou hauteurs manométriques (même unité)' },
      { tex: '\\dfrac{P_2}{P_1} = \\left(\\dfrac{N_2}{N_1}\\right)^3', legende: '$P_1$, $P_2$ : puissances absorbées (même unité)' },
      { tex: '\\dfrac{N_2}{N_1} \\approx \\dfrac{f_2}{f_1}', legende: '$f_1$, $f_2$ : fréquences d\'alimentation du moteur (Hz)' }
    ],
    method: {
      title: 'Évaluer l\'intérêt d\'un variateur',
      steps: [
        'Relever le débit et la puissance à vitesse nominale.',
        'Calculer le rapport des vitesses à partir du débit souhaité : c\'est aussi le rapport des débits.',
        'En déduire la fréquence à régler, en multipliant 50 Hz par ce rapport.',
        'Calculer la nouvelle puissance avec le cube du rapport.',
        'Multiplier l\'écart de puissance par la durée de fonctionnement pour obtenir l\'énergie économisée.'
      ]
    },
    example: {
      statement: 'Une pompe de chauffage débite 20 m³/h et absorbe 1,5 kW à 50 Hz. La nuit, 16 m³/h suffisent.<br/><br/>Déterminer la fréquence à régler et la puissance absorbée la nuit.',
      steps: [
        'Rapport des vitesses, égal au rapport des débits :$$\\dfrac{N_2}{N_1} = \\dfrac{16}{20} = 0{,}8$$',
        'Fréquence à régler :$$f_2 = 50 \\times 0{,}8 = 40\\ \\text{Hz}$$',
        'Puissance absorbée :$$\\begin{aligned} P_2 &= P_1 \\times \\left(\\dfrac{N_2}{N_1}\\right)^3 \\\\[8pt] P_2 &= 1{,}5 \\times 0{,}8^3 \\\\[8pt] P_2 &= 0{,}77\\ \\text{kW} \\end{aligned}$$'
      ],
      answer: 'À 40 Hz, la pompe débite 16 m³/h et absorbe 0,77 kW. Le débit baisse de 20 %, la puissance de près de 49 %.'
    },
    piege: '<strong>Appliquer la même proportion au débit et à la puissance.</strong> À 80 % de la vitesse, la puissance n\'est pas de 80 % mais de 51 %. Oublier le cube fait passer à côté de l\'essentiel de l\'économie.<br/><br/>Ces lois comparent une même machine à deux vitesses, sur le même réseau. Elles ne servent pas à comparer deux machines différentes.',
    recap: [
      'Le variateur règle la vitesse du moteur en changeant la fréquence d\'alimentation.',
      'Le débit suit la vitesse, la pression suit son carré, la puissance suit son cube.',
      'Réduire un peu la vitesse réduit beaucoup la puissance.',
      'Fermer un registre réduit le débit sans ralentir la machine : l\'économie est bien plus faible.',
      'Le variateur est surtout intéressant quand les besoins varient et que la machine fonctionne longtemps.'
    ]
  },
  quiz: [
    {
      q: 'On réduit de 20 % la vitesse d\'un ventilateur centrifuge, sur le même réseau. Que devient son débit ?',
      options: ['Il baisse de 20 %', 'Il baisse de 49 %', 'Il baisse de 36 %', 'Il reste le même'],
      answer: 0,
      correction: 'Le débit suit la vitesse. La baisse de 36 % concerne la pression, celle de 49 % la puissance.'
    },
    {
      q: 'Une pompe absorbe 3 kW à pleine vitesse. Quelle puissance absorbe-t-elle à 90 % de la vitesse, sur le même réseau ?',
      options: ['2,70 kW', '2,43 kW', '2,19 kW', '4,12 kW'],
      answer: 2,
      correction: '$$P_2 = 3 \\times 0{,}9^3 = 2{,}19\\ \\text{kW}$$2,70 kW suppose une simple proportion, et 2,43 kW un carré au lieu du cube.'
    },
    {
      q: 'Un moteur asynchrone tourne à 1 450 tr/min sous 50 Hz. Quelle fréquence faut-il pour qu\'il tourne à environ 870 tr/min ?',
      options: ['83 Hz', '30 Hz', '18 Hz', '40 Hz'],
      answer: 1,
      correction: '$$f_2 = 50 \\times \\dfrac{870}{1450} = 30\\ \\text{Hz}$$83 Hz vient d\'un rapport inversé : le moteur tournerait plus vite.'
    },
    {
      q: 'Pourquoi fermer un registre économise-t-il moins d\'énergie que ralentir le ventilateur, pour un même débit réduit ?',
      options: [
        'Le registre augmente la vitesse du ventilateur',
        'Le registre chauffe fortement l\'air soufflé',
        'Le variateur fournit lui-même de l\'énergie',
        'Le ventilateur tourne toujours à pleine vitesse'
      ],
      answer: 3,
      correction: 'À pleine vitesse, le ventilateur garde une pression élevée, dépensée dans le registre. Le variateur réduit à la fois le débit et la pression à fournir.'
    },
    {
      q: 'Dans quel cas un variateur est-il le moins utile ?',
      options: [
        'Une pompe qui fonctionne toujours à son débit nominal',
        'Un ventilateur qui suit le nombre d\'occupants',
        'Une pompe de chauffage avec vannes thermostatiques',
        'Une CTA qui réduit son débit chaque nuit'
      ],
      answer: 0,
      correction: 'Si le débit nominal est toujours nécessaire, il n\'y a rien à ralentir : le variateur ajoute même ses propres pertes. Les trois autres cas ont des besoins variables.'
    },
    {
      q: 'À quelle grandeur le variateur d\'une pompe de réseau équipé de vannes deux voies est-il le plus souvent asservi ?',
      options: [
        'La tension du réseau électrique',
        'La différence de pression du réseau',
        'La température de l\'air extérieur',
        'Le niveau d\'eau du ballon tampon'
      ],
      answer: 1,
      correction: 'Quand des vannes se ferment, la pression différentielle monte. Le variateur ralentit la pompe pour la ramener à la consigne. La température extérieure sert plutôt à régler la température de départ.'
    },
    {
      q: 'On règle une pompe à 70 % de sa vitesse nominale. Que devient sa hauteur manométrique, sur le même réseau ?',
      options: ['70 % de la valeur nominale', '34 % de la valeur nominale', '49 % de la valeur nominale', '30 % de la valeur nominale'],
      answer: 2,
      correction: 'La hauteur suit le carré de la vitesse :$$0{,}7^2 = 0{,}49$$34 % correspond au cube, donc à la puissance.'
    },
    {
      q: 'Quelle précaution limite les perturbations créées par un variateur sur les câbles de mesure voisins ?',
      options: [
        'Placer le variateur loin du moteur',
        'Alimenter les sondes par le variateur',
        'Augmenter le calibre du disjoncteur',
        'Utiliser un câble moteur blindé'
      ],
      answer: 3,
      correction: 'Le blindage, relié à la masse, contient les perturbations. Éloigner le variateur du moteur allonge le câble qui rayonne : l\'effet serait inverse.'
    },
    {
      q: 'Une pompe doit monter l\'eau dans un réservoir situé 15 m plus haut. Que se passe-t-il si on la ralentit trop ?',
      options: [
        'Le débit reste proportionnel à la vitesse',
        'Le débit s\'annule avant l\'arrêt de la pompe',
        'La puissance suit exactement le cube',
        'La hauteur manométrique augmente'
      ],
      answer: 1,
      correction: 'La pression disponible baisse avec le carré de la vitesse. Dès qu\'elle ne suffit plus à vaincre les 15 m, l\'eau n\'avance plus. Les lois simples supposent un réseau sans hauteur à vaincre.'
    }
  ],
  exercices: [
    {
      titre: 'Puissance à vitesse réduite',
      source: null,
      generate(){
        const cas = pick([
          { t: 'La pompe de chauffage d\'une résidence', q: 'La nuit, les besoins baissent', p: [8, 30] },
          { t: 'Le ventilateur de soufflage d\'une médiathèque', q: 'Le matin, il y a peu de lecteurs', p: [20, 55] },
          { t: 'Le ventilateur d\'extraction d\'un parking', q: 'En dehors des heures de pointe, l\'air est peu pollué', p: [40, 110] }
        ]);
        const P1 = rand(cas.p[0], cas.p[1]) / 10, v = pick([55, 60, 65, 70, 75, 80, 85]);
        const P2 = parseFloat((P1 * Math.pow(v / 100, 3)).toFixed(2));
        return {
          statement: `${cas.t} absorbe ${nb(P1, 1)} kW à pleine vitesse. ${cas.q} : le variateur règle alors la machine à ${v} % de sa vitesse nominale, sur le même réseau.<br/><br/>L'exploitant veut connaître l'effet sur la consommation.<br/><br/><strong>Quelle puissance la machine absorbe-t-elle à cette vitesse, en kW, arrondie au centième ?</strong>`,
          answer: P2, tolerance: Math.max(0.01, 0.02 * P2), unit: 'kW',
          pieges: [P1 * v / 100, P1 * v * v / 10000, P1 * (1 - Math.pow(v / 100, 3))],
          hint: 'La puissance suit le cube de la vitesse. Écris d\'abord le rapport des vitesses sous forme décimale.',
          solution: [
            `Rapport des vitesses :$$\\dfrac{N_2}{N_1} = ${fr(v / 100, 2)}$$`,
            `Puissance à vitesse réduite :$$\\begin{aligned} P_2 &= P_1 \\times \\left(\\dfrac{N_2}{N_1}\\right)^3 \\\\[8pt] P_2 &= ${fr(P1, 1)} \\times ${fr(v / 100, 2)}^3 \\\\[4pt] P_2 &= ${fr(P2, 2)}\\ \\text{kW} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Fréquence à régler sur le variateur',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Léa met au point la CTA d\'un amphithéâtre', m: 'Le ventilateur', q: [60, 120], u: 100 },
          { t: 'Bruno règle la CTA d\'un magasin', m: 'Le ventilateur', q: [30, 70], u: 100 },
          { t: 'Inès équilibre le réseau d\'eau glacée d\'un laboratoire', m: 'La pompe', q: [18, 60], u: 1 }
        ]);
        const Q1 = cas.u * rand(cas.q[0], cas.q[1]);
        const Q2 = cas.u * Math.round(Q1 / cas.u * randFloat(0.58, 0.88, 2));
        const f = parseFloat((50 * Q2 / Q1).toFixed(1));
        return {
          statement: `${cas.t}. ${cas.m} fournit ${nb(Q1)} m³/h quand son moteur asynchrone est alimenté en 50 Hz. Les mesures montrent qu'un débit de ${nb(Q2)} m³/h suffit.<br/><br/>Le réseau n'est pas modifié et on néglige la variation du glissement.<br/><br/><strong>Quelle fréquence faut-il régler sur le variateur, en Hz, arrondie au dixième ?</strong>`,
          answer: f, tolerance: 0.2, unit: 'Hz',
          pieges: [50 * Q1 / Q2, 50 * Math.pow(Q2 / Q1, 2), 50 * Math.pow(Q2 / Q1, 3)],
          hint: 'Le débit suit la vitesse, et la vitesse suit la fréquence. Le débit baisse : la fréquence doit être inférieure à 50 Hz.',
          solution: [
            `Débit, vitesse et fréquence sont proportionnels :$$\\dfrac{f_2}{f_1} = \\dfrac{N_2}{N_1} = \\dfrac{Q_2}{Q_1}$$`,
            `Application numérique :$$\\begin{aligned} f_2 &= 50 \\times \\dfrac{${Q2}}{${Q1}} \\\\[8pt] f_2 &= ${fr(f, 1)}\\ \\text{Hz} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Énergie économisée sur une année',
      source: null,
      generate(){
        const cas = pick([
          { t: 'd\'un restaurant d\'entreprise', p: [15, 40], h: [12, 22] },
          { t: 'd\'un centre commercial', p: [55, 150], h: [20, 32] },
          { t: 'd\'une piscine couverte', p: [40, 90], h: [30, 48] }
        ]);
        const P1 = rand(cas.p[0], cas.p[1]) / 10, h = 100 * rand(cas.h[0], cas.h[1]), v = pick([60, 65, 70, 75, 80]);
        const P2 = parseFloat((P1 * Math.pow(v / 100, 3)).toFixed(2));
        const d = parseFloat((P1 - P2).toFixed(2)), E = Math.round(d * h);
        return {
          statement: `Le ventilateur de la CTA ${cas.t} absorbe ${nb(P1, 1)} kW à pleine vitesse. Pendant ${nb(h)} heures par an, l'occupation est faible et ${v} % de la vitesse suffisent.<br/><br/>Le gérant veut chiffrer l'intérêt d'un variateur pour ces heures-là. On néglige les pertes du variateur.<br/><br/><strong>Quelle énergie le variateur économise-t-il en un an, en kWh, arrondie à l'unité ? Arrondis la puissance réduite au centième de kW.</strong>`,
          answer: E, tolerance: Math.max(10, 0.015 * E), unit: 'kWh',
          pieges: [P1 * (1 - v / 100) * h, P2 * h, P1 * h],
          hint: 'Calcule la puissance à vitesse réduite avec le cube, puis l\'écart avec la puissance nominale. L\'énergie est le produit de cet écart par la durée.',
          solution: [
            `Puissance à vitesse réduite :$$P_2 = ${fr(P1, 1)} \\times ${fr(v / 100, 2)}^3 = ${fr(P2, 2)}\\ \\text{kW}$$`,
            `Puissance économisée :$$${fr(P1, 1)} - ${fr(P2, 2)} = ${fr(d, 2)}\\ \\text{kW}$$`,
            `Énergie économisée :$$\\begin{aligned} E &= ${fr(d, 2)} \\times ${h} \\\\[4pt] E &= ${E}\\ \\text{kWh} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Circulateur à débit variable d\'un musée',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2024',
      enonce: 'Le circulateur des planchers chauffants d\'un musée fonctionne 24 h sur 24, pendant une saison de chauffe de 230 jours. Il adapte sa vitesse aux besoins.<br/><br/>Au régime nominal, il fournit 2,4 m³/h sous 3,8 m de hauteur et absorbe 50 W. Au régime moyen de l\'hiver, ses courbes donnent 1,2 m³/h sous 3 m et 25 W.<br/><br/><strong>1. Calcule l\'énergie consommée sur la saison à chacun des deux régimes.<br/>2. Quelle est l\'économie, en kWh et en %, par rapport à un fonctionnement permanent au régime nominal ?<br/>3. Le débit est divisé par 2. La loi du cube annoncerait 50 W divisés par 8, soit 6,25 W. Pourquoi mesure-t-on 25 W ?</strong>',
      correction: [
        '<strong>1.</strong> Durée de fonctionnement :$$230 \\times 24 = 5520\\ \\text{h}$$Régime nominal :$$0{,}050 \\times 5520 = 276\\ \\text{kWh}$$Régime moyen :$$0{,}025 \\times 5520 = 138\\ \\text{kWh}$$',
        '<strong>2.</strong> Économie :$$276 - 138 = 138\\ \\text{kWh}$$Cela représente :$$\\dfrac{138}{276} = 0{,}50 = 50\\ \\%$$',
        '<strong>3.</strong> La loi du cube suppose que la hauteur est divisée par 4 et que le rendement ne change pas. Or la régulation maintient encore 3 m de hauteur, au lieu de 0,95 m : les vannes des planchers créent une résistance variable.<br/><br/>De plus, le rendement du circulateur baisse à débit réduit. L\'économie reste importante, mais plus faible que celle de la loi théorique.'
      ]
    }
  ],
  probleme: {
    context: 'Le ventilateur de la CTA d\'un cinéma fournit 8 000 m³/h et absorbe 4 kW sous 50 Hz. En semaine, 6 000 m³/h suffisent pendant 2 500 heures par an.<br/><br/>Le directeur compare deux solutions : fermer partiellement un registre, ce qui ferait passer la puissance à 3,5 kW d\'après le fabricant, ou installer un variateur à 1 100 €. L\'électricité coûte 0,18 € par kWh.',
    tasks: [
      'Calculer le rapport des vitesses et la fréquence à régler avec le variateur.',
      'Calculer la puissance absorbée avec le variateur.',
      'Calculer l\'énergie économisée en un an par chaque solution, par rapport au fonctionnement actuel.',
      'Pourquoi le registre économise-t-il si peu ?',
      'Calculer le temps de retour du variateur, par rapport au fonctionnement actuel, et conclure.'
    ],
    solutions: [
      '$$\\begin{aligned} \\dfrac{N_2}{N_1} &= \\dfrac{Q_2}{Q_1} = \\dfrac{6000}{8000} = 0{,}75 \\\\[8pt] f_2 &= 50 \\times 0{,}75 = 37{,}5\\ \\text{Hz} \\end{aligned}$$',
      '$$\\begin{aligned} P_2 &= 4 \\times 0{,}75^3 \\\\[8pt] P_2 &= 1{,}69\\ \\text{kW} \\end{aligned}$$',
      'Avec le variateur :$$(4 - 1{,}69) \\times 2500 = 5775\\ \\text{kWh}$$Avec le registre :$$(4 - 3{,}5) \\times 2500 = 1250\\ \\text{kWh}$$',
      'Le registre ajoute une perte de charge, mais le ventilateur tourne toujours à pleine vitesse. Il fournit une pression élevée, dont une bonne partie est perdue dans le registre.',
      'Économie annuelle avec le variateur :$$5775 \\times 0{,}18 \\approx 1040\\ \\text{€}$$Temps de retour :$$\\dfrac{1100}{1040} \\approx 1{,}1\\ \\text{an}$$Le variateur est la bonne solution : il est remboursé en un peu plus d\'un an.'
    ],
    finalAnswer: 'Le variateur se règle à 37,5 Hz. La puissance passe de 4 kW à 1,69 kW, soit 5 775 kWh économisés par an, contre 1 250 kWh avec le registre. L\'investissement est remboursé en 1,1 an environ.'
  }
});
