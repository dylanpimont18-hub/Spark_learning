/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-a4-traitement-air.js
   Génie climatique : traitement d'air
   Module de référence pour la forme des contenus (docs/guide-contenu-al.md)
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-a4-traitement-air',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Traitement d\'air',
  subtitle: 'Diagramme de l\'air humide, mélange et chauffage de l\'air',
  keywords: ['Diagramme de l\'air humide', 'Humidité absolue', 'Mélange d\'air', 'Enthalpie', 'Batterie chaude', 'Soufflage'],

  cours: {
    intro: 'Une centrale de traitement d\'air (CTA) mélange de l\'air neuf pris dehors et de l\'air repris dans les locaux, puis chauffe ce mélange avant de le souffler.<br/><br/>Avant de choisir la batterie chaude, le technicien doit connaître l\'état de l\'air mélangé : sa température et sa quantité de vapeur d\'eau.',
    principe: 'L\'air humide est un mélange d\'air sec et de vapeur d\'eau. Sur le <strong>diagramme de l\'air humide</strong>, un état de l\'air est un point, et une transformation est un déplacement de ce point.<br/><br/><strong>Mélange.</strong> Le point de mélange se trouve sur le segment qui relie les deux airs, du côté de l\'air qui a le plus grand débit.<br/><br/><strong>Chauffage.</strong> Une batterie chaude n\'ajoute pas d\'eau et n\'en retire pas. Le point se déplace donc horizontalement vers la droite : la température augmente, l\'humidité absolue ne change pas.<br/><br/>L\'humidité relative, elle, diminue pendant le chauffage. L\'air chaud peut contenir plus de vapeur avant de saturer : la même masse d\'eau représente alors une part plus faible de ce maximum.',
    diagram: {
      title: 'Mélange, puis chauffage',
      svg: `
        <svg viewBox="0 0 360 250" role="img" aria-labelledby="ta-t ta-d">
          <title id="ta-t">Mélange de deux airs, puis chauffage, sur le diagramme de l'air humide</title>
          <desc id="ta-d">En abscisse la température, en ordonnée l'humidité absolue. Un segment relie l'air neuf, froid et sec, à l'air repris. Le point de mélange est sur ce segment, plus près de l'air repris. Une flèche horizontale va du mélange au point de soufflage.</desc>
          <path class="axe" d="M30 14V214H350"/>
          <path class="trait" d="M58 150L229 62"/>
          <path class="chaud" d="M193 84H250M243 79.500L251 84L243 88.500"/>
          <circle class="point" cx="58" cy="150" r="4.500"/>
          <circle class="point" cx="229" cy="62" r="4.500"/>
          <circle class="point" cx="186" cy="84" r="5"/>
          <text class="texte" x="66" y="174" font-size="13">Air neuf (2 °C ; 3 g/kg)</text>
          <text class="texte" x="229" y="44" font-size="13" text-anchor="middle">Air repris (21 °C ; 7 g/kg)</text>
          <text class="texte" x="164" y="132" font-size="13">Mélange (16,25 °C ; 6 g/kg)</text>
          <text class="texte" x="262" y="82" font-size="13">Soufflage</text>
          <text class="texte" x="262" y="99" font-size="13">(24 °C)</text>
          <text class="texte-doux" x="38" y="20" font-size="13">r (g/kg air sec)</text>
          <text class="texte-doux" x="350" y="236" font-size="13" text-anchor="end">Température θ (°C)</text>
        </svg>`,
      caption: 'Mélange d\'air neuf et d\'air repris, puis chauffage à humidité absolue constante.'
    },
    definitions: [
      { term: 'Humidité absolue $r$', def: 'Masse de vapeur d\'eau contenue dans 1 kg d\'air sec, en grammes par kilogramme d\'air sec (g/kg). Elle ne change que si l\'on ajoute ou retire de l\'eau.' },
      { term: 'Humidité relative $HR$', def: 'Rapport, en pourcentage, entre la pression de vapeur de l\'air et la pression de vapeur à saturation à la même température.' },
      { term: 'Enthalpie $h$', def: 'Énergie contenue dans l\'air humide, rapportée à 1 kg d\'air sec, en kJ/kg. Elle augmente avec la température et avec l\'humidité absolue.' },
      { term: 'Volume spécifique $v$', def: 'Volume occupé par l\'air humide pour 1 kg d\'air sec, en m³/kg. Il permet de passer d\'un débit volumique à un débit massique.' },
      { term: 'Air repris', def: 'Air extrait des locaux et renvoyé vers la centrale pour être traité de nouveau.' },
      { term: 'Point de soufflage', def: 'État de l\'air envoyé dans le local. Il est choisi pour compenser les déperditions ou les apports de chaleur et d\'humidité du local.' }
    ],
    formulas: [
      { tex: 'r_{\\text{m}} = \\dfrac{q_{m1}\\, r_1 + q_{m2}\\, r_2}{q_{m1} + q_{m2}}', legende: '$r_{\\text{m}}$, $r_1$, $r_2$ : humidités absolues du mélange et des deux airs (g/kg air sec)<br/>$q_{m1}$, $q_{m2}$ : débits massiques d\'air sec (kg/s)' },
      { tex: '\\theta_{\\text{m}} \\approx \\dfrac{q_{m1}\\, \\theta_1 + q_{m2}\\, \\theta_2}{q_{m1} + q_{m2}}', legende: '$\\theta_{\\text{m}}$, $\\theta_1$, $\\theta_2$ : températures du mélange et des deux airs (°C)' },
      { tex: 'q_m = \\dfrac{q_v}{v}', legende: '$q_m$ : débit massique (kg/s)<br/>$q_v$ : débit volumique (m³/s)<br/>$v$ : volume spécifique (m³/kg air sec)' },
      { tex: 'P = q_m \\times (h_2 - h_1)', legende: '$P$ : puissance échangée avec la batterie (kW)<br/>$h_1$, $h_2$ : enthalpies avant et après la batterie (kJ/kg air sec)<br/>Pour un chauffage sans apport d\'eau : $P \\approx q_m \\times c_p \\times (\\theta_2 - \\theta_1)$, avec $c_p \\approx 1\\ \\text{kJ/(kg·K)}$' }
    ],
    method: {
      title: 'Déterminer un mélange, puis la puissance de la batterie chaude',
      steps: [
        'Relever le débit, la température et l\'humidité absolue de chaque air.',
        'Convertir les débits volumiques en débits massiques avec le volume spécifique.',
        'Calculer l\'humidité absolue et la température du mélange, en pondérant par les débits massiques.',
        'Placer le point de mélange et vérifier qu\'il est sur le segment, du côté du plus grand débit.',
        'Tracer le chauffage à l\'horizontale jusqu\'à la température de soufflage, puis calculer la puissance.'
      ]
    },
    example: {
      statement: 'La CTA d\'un immeuble de bureaux mélange 0,5 kg/s d\'air neuf (2 °C ; 3 g/kg) et 1,5 kg/s d\'air repris (21 °C ; 7 g/kg). Le mélange est ensuite chauffé jusqu\'à 24 °C.<br/><br/>Déterminer l\'état du mélange, puis la puissance de la batterie chaude.',
      steps: [
        'Humidité absolue du mélange :$$\\begin{aligned} r_{\\text{m}} &= \\dfrac{0{,}5 \\times 3 + 1{,}5 \\times 7}{0{,}5 + 1{,}5} \\\\[8pt] r_{\\text{m}} &= \\dfrac{12}{2} = 6\\ \\text{g/kg} \\end{aligned}$$',
        'Température du mélange :$$\\begin{aligned} \\theta_{\\text{m}} &\\approx \\dfrac{0{,}5 \\times 2 + 1{,}5 \\times 21}{0{,}5 + 1{,}5} \\\\[8pt] \\theta_{\\text{m}} &\\approx \\dfrac{32{,}5}{2} = 16{,}25\\ \\text{°C} \\end{aligned}$$',
        'Puissance de la batterie chaude :$$\\begin{aligned} P &\\approx q_m \\times c_p \\times (\\theta_2 - \\theta_1) \\\\[4pt] P &\\approx 2 \\times 1 \\times (24 - 16{,}25) \\\\[4pt] P &\\approx 15{,}5\\ \\text{kW} \\end{aligned}$$'
      ],
      answer: 'Le mélange est à 16,25 °C et 6 g/kg. La batterie chaude doit fournir environ 15,5 kW.'
    },
    piege: '<strong>Faire la moyenne simple des deux airs.</strong> Dans l\'exemple, elle donnerait 5 g/kg au lieu de 6 g/kg.<br/><br/>Cette moyenne n\'est juste que si les deux débits sont égaux. Il faut toujours pondérer par les débits massiques.',
    recap: [
      'L\'humidité absolue compte la masse d\'eau ; l\'humidité relative compare cette eau au maximum possible à la même température.',
      'Le point de mélange est sur le segment qui relie les deux airs, plus près de l\'air au plus grand débit.',
      'Une batterie chaude augmente la température sans changer l\'humidité absolue. L\'humidité relative diminue.',
      'La puissance d\'une batterie se calcule avec le débit massique et l\'écart d\'enthalpie.'
    ]
  },

  quiz: [
    {
      q: 'Une CTA mélange 1 kg/s d\'air neuf et 3 kg/s d\'air repris. Où se trouve le point de mélange sur le diagramme de l\'air humide ?',
      options: [
        'Sur le segment, au quart de la distance en partant de l\'air repris',
        'Sur le segment, au quart de la distance en partant de l\'air neuf',
        'Au milieu du segment, quels que soient les deux débits',
        'Au-dessus du segment, car les quantités d\'eau s\'ajoutent'
      ],
      answer: 0,
      correction: 'L\'air repris représente les trois quarts du débit : le mélange lui ressemble davantage, donc son point est proche de lui. Partir de l\'air neuf revient à inverser le rôle des deux débits.'
    },
    {
      q: 'L\'air traverse une batterie chaude à eau. Quelle grandeur garde la même valeur ?',
      options: ['L\'humidité relative', 'L\'humidité absolue', 'L\'enthalpie', 'Le volume spécifique'],
      answer: 1,
      correction: 'La batterie chaude n\'ajoute pas d\'eau et n\'en retire pas : l\'humidité absolue reste constante. L\'humidité relative, souvent confondue avec elle, diminue.'
    },
    {
      q: 'Pourquoi l\'humidité relative diminue-t-elle quand on chauffe de l\'air sans apport d\'eau ?',
      options: [
        'Une partie de la vapeur se condense sur la batterie',
        'L\'air chaud pousse la vapeur d\'eau hors de la gaine',
        'La pression de vapeur à saturation augmente',
        'La masse de vapeur d\'eau diminue dans l\'air'
      ],
      answer: 2,
      correction: 'La masse de vapeur ne change pas. C\'est le maximum possible, la pression de vapeur à saturation, qui augmente avec la température : le rapport entre les deux baisse.'
    },
    {
      q: 'On mélange 1 kg/s d\'air à 2 g/kg et 3 kg/s d\'air à 8 g/kg. Quelle est l\'humidité absolue du mélange ?',
      options: ['3,5 g/kg', '5 g/kg', '10 g/kg', '6,5 g/kg'],
      answer: 3,
      correction: 'On pondère par les débits :$$\\begin{aligned} r_{\\text{m}} &= \\dfrac{1 \\times 2 + 3 \\times 8}{1 + 3} \\\\[8pt] r_{\\text{m}} &= \\dfrac{26}{4} = 6{,}5\\ \\text{g/kg} \\end{aligned}$$La valeur 5 g/kg vient de la moyenne simple, et 3,5 g/kg de débits inversés.'
    },
    {
      q: 'Une gaine transporte 3 600 m³/h d\'air de volume spécifique 0,84 m³/kg. Quel est le débit massique d\'air sec ?',
      options: ['0,84 kg/s', '1,19 kg/s', '3,02 kg/s', '4,29 kg/s'],
      answer: 1,
      correction: '3 600 m³/h correspondent à 1 m³/s :$$q_m = \\dfrac{q_v}{v} = \\dfrac{1}{0{,}84} = 1{,}19\\ \\text{kg/s}$$Multiplier par le volume spécifique au lieu de diviser donne 0,84 kg/s.'
    },
    {
      q: 'Sur le diagramme de l\'air humide, un air passe de 26 °C et 11 g/kg à 18 °C et 9 g/kg. Quelle batterie a-t-il traversée ?',
      options: [
        'Une batterie chaude, car l\'humidité absolue a varié',
        'Une batterie froide sèche, sans condensation d\'eau',
        'Une batterie froide humide, avec condensation d\'eau',
        'Une batterie chaude suivie d\'un humidificateur'
      ],
      answer: 2,
      correction: 'L\'air a perdu 2 g d\'eau par kilogramme d\'air sec : cette vapeur s\'est condensée sur la batterie froide. Une batterie sèche aurait refroidi l\'air à humidité absolue constante.'
    },
    {
      q: 'Pour calculer la puissance d\'une batterie froide sur laquelle de l\'eau se condense, quel écart faut-il utiliser ?',
      options: [
        'L\'écart de température',
        'L\'écart d\'enthalpie',
        'L\'écart d\'humidité relative',
        'L\'écart de volume spécifique'
      ],
      answer: 1,
      correction: 'L\'enthalpie prend en compte le refroidissement de l\'air et la condensation de l\'eau. L\'écart de température seul oublie la chaleur liée à la condensation et sous-estime la puissance.'
    },
    {
      q: 'En hiver, un technicien réduit la part d\'air neuf d\'une CTA sans changer le débit total. Que devient la température du mélange ?',
      options: [
        'Elle augmente, car la part d\'air repris est plus grande',
        'Elle diminue, car il entre moins d\'air neuf dans la CTA',
        'Elle ne change pas, car le débit total reste le même',
        'Elle devient égale à la température de soufflage'
      ],
      answer: 0,
      correction: 'Le mélange se rapproche de l\'air repris, qui est le plus chaud des deux en hiver. Le débit total ne suffit pas à fixer la température : c\'est la proportion des deux airs qui compte. Le débit d\'air neuf doit rester suffisant pour l\'hygiène des occupants.'
    }
  ],

  exercices: [
    {
      titre: 'Température d\'un air mélangé',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'la CTA d\'une salle de classe', part: [30, 45] },
          { t: 'la CTA d\'un magasin de vêtements', part: [20, 35] },
          { t: 'la CTA d\'une salle de réunion', part: [55, 75] }
        ]);
        const part = 5 * rand(lieu.part[0] / 5, lieu.part[1] / 5);
        const t1 = rand(-4, 7), t2 = rand(19, 23);
        const rep = 100 - part;
        const tm = parseFloat(((part * t1 + rep * t2) / 100).toFixed(1));
        const s1 = t1 < 0 ? `(${t1})` : t1;
        return {
          statement: `Un matin d'hiver, Inès relève les températures sur ${lieu.t}. L'air neuf arrive à ${t1} °C et représente ${part} % du débit total. Le reste est de l'air repris à ${t2} °C.<br/><br/>Avant de vérifier la batterie chaude, Inès a besoin de la température de l'air mélangé.<br/><br/><strong>Quelle est la température de l'air mélangé, en °C, arrondie au dixième ?</strong>`,
          answer: tm, tolerance: 0.15, unit: '°C',
          pieges: [(t1 + t2) / 2, (rep * t1 + part * t2) / 100],
          hint: `Commence par la part d'air repris : 100 % moins la part d'air neuf. Chaque température compte ensuite selon la part de son air.`,
          solution: [
            `Part d'air repris :$$100 - ${part} = ${rep}\\ \\%$$`,
            `Chaque température est pondérée par la part de son air :$$\\theta_{\\text{m}} = \\dfrac{${part} \\times ${s1} + ${rep} \\times ${t2}}{100}$$`,
            `Résultat :$$\\theta_{\\text{m}} = ${fr(tm, 1)}\\ \\text{°C}$$`,
            `Vérification : le résultat est bien compris entre ${t1} °C et ${t2} °C, plus près de l'air qui a la plus grande part.`
          ]
        };
      }
    },
    {
      titre: 'Humidité absolue d\'un air mélangé',
      source: null,
      generate() {
        // Humidité absolue à saturation (g/kg), pour ne tirer que des airs possibles
        const rSat = t => { const p = 610.94 * Math.exp(17.625 * t / (t + 243.04)); return 622 * p / (101325 - p); };
        const lieu = pick([
          { t: 'd\'un gymnase', q1: [0.8, 1.4], q2: [2, 3.5] },
          { t: 'd\'un plateau de bureaux', q1: [0.4, 0.7], q2: [1.2, 2] },
          { t: 'd\'une salle de spectacle', q1: [2, 3], q2: [0.8, 1.4] }
        ]);
        let q1, q2, t1, t2, r1, r2, rm;
        do {
          q1 = randFloat(lieu.q1[0], lieu.q1[1], 1); q2 = randFloat(lieu.q2[0], lieu.q2[1], 1);
          t1 = rand(0, 7); t2 = rand(20, 23);
          r1 = parseFloat((rSat(t1) * randFloat(0.7, 0.9, 2)).toFixed(1));
          r2 = parseFloat((rSat(t2) * randFloat(0.45, 0.55, 2)).toFixed(1));
          rm = parseFloat(((q1 * r1 + q2 * r2) / (q1 + q2)).toFixed(1));
        } while (Math.abs((r1 + r2) / 2 - rm) < 0.3 || Math.abs((q2 * r1 + q1 * r2) / (q1 + q2) - rm) < 0.3);
        const somme = q1 * r1 + q2 * r2, q = q1 + q2;
        return {
          statement: `Karim met en service la CTA ${lieu.t}. Il mesure un débit d'air neuf de ${nb(q1, 1)} kg/s, à ${t1} °C et ${nb(r1, 1)} g d'eau par kilogramme d'air sec. L'air repris arrive avec un débit de ${nb(q2, 1)} kg/s, à ${t2} °C et ${nb(r2, 1)} g/kg.<br/><br/>Il veut placer le point de mélange sur le diagramme de l'air humide.<br/><br/><strong>Quelle est l'humidité absolue de l'air mélangé, en g/kg, arrondie au dixième ?</strong>`,
          answer: rm, tolerance: 0.1, unit: 'g/kg',
          pieges: [(r1 + r2) / 2, (q2 * r1 + q1 * r2) / q],
          hint: 'La masse d\'eau du mélange est la somme des masses d\'eau apportées par chaque air. Divise-la par le débit total. Les températures ne servent pas ici.',
          solution: [
            `On pondère chaque humidité absolue par son débit :$$r_{\\text{m}} = \\dfrac{q_{m1}\\, r_1 + q_{m2}\\, r_2}{q_{m1} + q_{m2}}$$`,
            `Application numérique :$$\\begin{aligned} r_{\\text{m}} &= \\dfrac{${fr(q1, 1)} \\times ${fr(r1, 1)} + ${fr(q2, 1)} \\times ${fr(r2, 1)}}{${fr(q1, 1)} + ${fr(q2, 1)}} \\\\[8pt] r_{\\text{m}} &= \\dfrac{${fr(somme, 2)}}{${fr(q, 1)}} \\end{aligned}$$`,
            `Résultat :$$r_{\\text{m}} = ${fr(rm, 1)}\\ \\text{g/kg}$$`
          ]
        };
      }
    },
    {
      titre: 'Puissance d\'une batterie chaude',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'une médiathèque', q: [30, 60] },
          { t: 'd\'une cantine scolaire', q: [40, 90] },
          { t: 'd\'un petit laboratoire', q: [12, 25] }
        ]);
        const qv = 100 * rand(lieu.q[0], lieu.q[1]);
        const t1 = rand(9, 15), t2 = rand(20, 28), v = 0.82;
        const qm = parseFloat((qv / 3600 / v).toFixed(2));
        const p = parseFloat((qm * (t2 - t1)).toFixed(1));
        return {
          statement: `Le bureau d'études vérifie la batterie chaude de la CTA ${lieu.t}. Le débit d'air est de ${nb(qv)} m³/h et le volume spécifique vaut 0,82 m³/kg d'air sec. L'air mélangé entre dans la batterie à ${t1} °C et doit en sortir à ${t2} °C, sans apport d'eau.<br/><br/>On prend 1 kJ/(kg·K) pour la capacité thermique massique de l'air.<br/><br/><strong>Quelle puissance la batterie doit-elle fournir, en kW, arrondie au dixième ?</strong>`,
          answer: p, tolerance: Math.max(0.15, 0.012 * p), unit: 'kW',
          pieges: [qv / 3600 * v * (t2 - t1), qv / 3600 * (t2 - t1), qm * t2],
          hint: 'Passe d\'abord le débit en m³/s, puis divise par le volume spécifique pour obtenir le débit massique. La puissance dépend de ce débit et de l\'écart de température.',
          solution: [
            `Débit massique d'air sec :$$\\begin{aligned} q_m &= \\dfrac{q_v}{v} \\\\[8pt] q_m &= \\dfrac{${qv}}{3600 \\times 0{,}82} = ${fr(qm, 2)}\\ \\text{kg/s} \\end{aligned}$$`,
            `Puissance de la batterie :$$\\begin{aligned} P &= q_m \\times c_p \\times (\\theta_2 - \\theta_1) \\\\[4pt] P &= ${fr(qm, 2)} \\times 1 \\times (${t2} - ${t1}) \\\\[4pt] P &= ${fr(p, 1)}\\ \\text{kW} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Relire une note de calcul',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2025',
      enonce: 'Dans un centre aquatique, un stagiaire a calculé la puissance de la batterie chaude d\'une CTA. Sa note contient un débit de 7 000 et un coefficient de 0,835, sans unité ni explication. Elle indique aussi que l\'enthalpie de l\'air passe de 39 à 46 kJ/kg d\'air sec dans la batterie.<br/><br/>Le responsable du bureau d\'études te demande de compléter cette note avant de l\'envoyer au client.<br/><br/><strong>1. À quoi correspondent les valeurs 7 000 et 0,835, et quelles sont leurs unités ?<br/>2. Refais le calcul du débit massique, puis celui de la puissance.</strong>',
      correction: [
        '<strong>1.</strong> 7 000 est le débit volumique d\'air de la CTA, en m³/h.<br/><br/>0,835 est le volume spécifique de l\'air, en m³/kg d\'air sec.',
        '<strong>2.</strong> Débit massique, avec le débit volumique converti en m³/s :$$\\begin{aligned} q_m &= \\dfrac{q_v}{3600 \\times v} \\\\[8pt] q_m &= \\dfrac{7000}{3600 \\times 0{,}835} \\\\[8pt] q_m &= 2{,}33\\ \\text{kg/s} \\end{aligned}$$',
        'Puissance de la batterie :$$\\begin{aligned} P &= q_m \\times (h_2 - h_1) \\\\[4pt] P &= 2{,}33 \\times (46 - 39) \\\\[4pt] P &= 16{,}3\\ \\text{kW} \\end{aligned}$$'
      ]
    },
    {
      titre: 'Déshumidifier l\'air d\'un musée en été',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2024',
      enonce: 'En été, la CTA d\'un musée protège les œuvres de l\'humidité. L\'air mélangé entre dans la batterie froide à 26,4 °C et 11,26 g/kg. Il en sort à 18,6 °C et 10,33 g/kg. La batterie chaude le porte ensuite à 21,1 °C, à 10,33 g/kg, avant le soufflage.<br/><br/>L\'air des salles est à 27 °C. Le cahier des charges limite à 12 °C l\'écart entre l\'air des salles et l\'air soufflé.<br/><br/><strong>1. Quelle masse d\'eau la batterie froide retire-t-elle à chaque kilogramme d\'air sec ?<br/>2. Pourquoi chauffer l\'air juste après l\'avoir refroidi ?<br/>3. L\'écart de soufflage respecte-t-il le cahier des charges ?</strong>',
      correction: [
        '<strong>1.</strong> La masse d\'eau retirée est la baisse d\'humidité absolue :$$\\begin{aligned} \\Delta r &= 11{,}26 - 10{,}33 \\\\[4pt] \\Delta r &= 0{,}93\\ \\text{g/kg air sec} \\end{aligned}$$',
        '<strong>2.</strong> Pour retirer de l\'eau, il faut refroidir l\'air assez pour que la vapeur se condense. L\'air sort alors plus froid que nécessaire.<br/><br/>La batterie chaude remonte sa température jusqu\'au point de soufflage, sans lui rendre d\'eau.',
        '<strong>3.</strong> Écart de soufflage :$$27 - 21{,}1 = 5{,}9\\ \\text{°C}$$Cet écart est inférieur à 12 °C : le cahier des charges est respecté.'
      ]
    }
  ],

  probleme: {
    context: 'La CTA d\'une école mélange 1 200 m³/h d\'air neuf à 4 °C et 4 g/kg avec 3 600 m³/h d\'air repris à 20 °C et 7 g/kg. Le mélange traverse une batterie chaude et sort à 26 °C.<br/><br/>L\'exploitant veut savoir si la batterie en place, de 20 kW, suffit. On prend les volumes spécifiques de 0,79 m³/kg pour l\'air neuf et de 0,84 m³/kg pour l\'air repris, et 1 kJ/(kg·K) pour la capacité thermique massique de l\'air.',
    tasks: [
      'Calculer les débits massiques d\'air neuf et d\'air repris, en kg/s.',
      'Calculer la température et l\'humidité absolue du mélange.',
      'Donner l\'humidité absolue de l\'air soufflé, en justifiant la réponse sans calcul.',
      'Calculer la puissance nécessaire et conclure pour l\'exploitant.'
    ],
    solutions: [
      'Air neuf :$$q_{m1} = \\dfrac{1200}{3600 \\times 0{,}79} = 0{,}42\\ \\text{kg/s}$$Air repris :$$q_{m2} = \\dfrac{3600}{3600 \\times 0{,}84} = 1{,}19\\ \\text{kg/s}$$',
      'Température du mélange :$$\\begin{aligned} \\theta_{\\text{m}} &= \\dfrac{0{,}42 \\times 4 + 1{,}19 \\times 20}{0{,}42 + 1{,}19} \\\\[8pt] \\theta_{\\text{m}} &= \\dfrac{25{,}48}{1{,}61} = 15{,}8\\ \\text{°C} \\end{aligned}$$Humidité absolue du mélange :$$\\begin{aligned} r_{\\text{m}} &= \\dfrac{0{,}42 \\times 4 + 1{,}19 \\times 7}{0{,}42 + 1{,}19} \\\\[8pt] r_{\\text{m}} &= \\dfrac{10{,}01}{1{,}61} = 6{,}2\\ \\text{g/kg} \\end{aligned}$$',
      'La batterie chaude n\'ajoute pas d\'eau et n\'en retire pas. L\'air est donc soufflé avec la même humidité absolue que le mélange : 6,2 g/kg.',
      'Puissance nécessaire :$$\\begin{aligned} P &= q_m \\times c_p \\times (\\theta_2 - \\theta_{\\text{m}}) \\\\[4pt] P &= 1{,}61 \\times 1 \\times (26 - 15{,}8) \\\\[4pt] P &= 16{,}4\\ \\text{kW} \\end{aligned}$$La batterie de 20 kW suffit, avec une réserve de 3,6 kW dans ces conditions.'
    ],
    finalAnswer: 'La batterie doit fournir environ 16,4 kW. Celle de 20 kW convient dans ces conditions. Par temps plus froid, le mélange serait plus froid : il faudrait refaire le calcul avec la température extérieure de base.'
  }
});
