/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b5-11-recuperation-energie-froid.js
   Génie climatique : récupération de chaleur sur les groupes froids
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b5-11-recuperation-energie-froid',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Récupération d\'énergie sur le froid',
  subtitle: 'Bilan du groupe froid, désurchauffeur et chaleur utile',
  keywords: ['Récupération de chaleur', 'Désurchauffeur', 'Condenseur', 'Groupe froid', 'Bilan de puissance', 'Eau chaude sanitaire'],

  cours: {
    intro: 'En été, un musée refroidit ses salles jour et nuit. Le groupe froid rejette sa chaleur sur le toit. Au même moment, la chaufferie brûle du gaz pour réchauffer l\'air séché par les batteries froides.<br/><br/>D\'un côté on jette de la chaleur, de l\'autre on en achète. Récupérer la chaleur du groupe froid permet d\'arrêter la chaufferie.',
    principe: 'Un groupe froid ne détruit pas la chaleur : il la déplace. Au condenseur, il rejette la chaleur prise au froid <strong>plus</strong> l\'énergie apportée par le compresseur. La puissance rejetée est donc toujours plus grande que la puissance froide.<br/><br/><strong>La récupération partielle</strong> utilise un désurchauffeur, placé entre le compresseur et le condenseur. Il prend la chaleur du gaz très chaud, avant sa condensation. L\'eau peut sortir chaude, souvent autour de 55 °C, mais la puissance est limitée : c\'est une petite partie de la puissance du condenseur.<br/><br/><strong>La récupération totale</strong> prend aussi la chaleur de la condensation. La puissance est bien plus grande, mais l\'eau ne dépasse guère la température de condensation.<br/><br/>Dans les deux cas, la chaleur n\'est utile que si quelqu\'un en a <strong>besoin au même moment</strong>, ou si on peut la stocker.',
    diagram: {
      title: 'Un désurchauffeur avant le condenseur',
      svg: `
        <svg viewBox="0 0 360 296" role="img" aria-labelledby="re-t re-d">
          <title id="re-t">Groupe froid équipé d'un désurchauffeur</title>
          <desc id="re-d">Le gaz chaud sort du compresseur, traverse le désurchauffeur, qui chauffe de l'eau, puis le condenseur, qui rejette le reste de la chaleur à l'extérieur. Le liquide passe dans le détendeur, puis dans l'évaporateur, qui prend la chaleur de l'eau glacée.</desc>
          <path class="chaud" d="M30 138V86H89M159 86H217M287 86H334V143"/>
          <path class="froid" d="M334 161V220H215M145 220H30V166"/>
          <circle class="trait" cx="30" cy="152" r="14"/><path class="trait" d="M22 163.5L24.1 139.3M38 163.5L35.9 139.3"/><rect class="trait" x="89" y="73" width="70" height="26"/><path class="trait" d="M89 86L97 86L106 79L115 93L124 79L133 93L142 79L151 86L159 86"/><rect class="trait" x="217" y="73" width="70" height="26"/><path class="trait" d="M217 86L225 86L234 79L243 93L252 79L261 93L270 79L279 86L287 86"/><path class="trait" d="M340 143L328 161L340 161L328 143Z"/><rect class="trait" x="145" y="207" width="70" height="26"/><path class="trait" d="M145 220L153 220L162 213L171 227L180 213L189 227L198 213L207 220L215 220"/>
          <path class="chaud" d="M59 81.5L66 86L59 90.5"/><path class="chaud" d="M187 81.5L194 86L187 90.5"/><path class="froid" d="M283 224.5L276 220L283 215.5"/><path class="froid" d="M89 224.5L82 220L89 215.5"/>
          <path class="chaud" d="M124 70V44"/><path class="chaud" d="M119.5 50L124 43L128.5 50"/>
          <path class="chaud" d="M252 70V44"/><path class="chaud" d="M247.5 50L252 43L256.5 50"/>
          <path class="froid" d="M180 262V236"/><path class="froid" d="M175.5 242L180 235L184.5 242"/>
          <text class="texte" x="112" y="18" font-size="13" text-anchor="middle">Chaleur récupérée</text><text class="texte-doux" x="112" y="34" font-size="13" text-anchor="middle">(eau chaude)</text>
          <text class="texte" x="264" y="18" font-size="13" text-anchor="middle">Chaleur rejetée</text><text class="texte-doux" x="264" y="34" font-size="13" text-anchor="middle">(air extérieur)</text>
          <text class="texte" x="124" y="117" font-size="13" text-anchor="middle">Désurchauffeur</text><text class="texte" x="252" y="117" font-size="13" text-anchor="middle">Condenseur</text>
          <text class="texte" x="52" y="156" font-size="13">Compresseur</text><text class="texte" x="316" y="156" font-size="13" text-anchor="end">Détendeur</text>
          <text class="texte" x="180" y="198" font-size="13" text-anchor="middle">Évaporateur</text>
          <text class="texte" x="180" y="280" font-size="13" text-anchor="middle">Chaleur prise à l'eau glacée</text>
        </svg>`,
      caption: 'Récupération partielle : ce qui n\'est pas pris par le désurchauffeur part au condenseur.'
    },
    definitions: [
      { term: 'Puissance frigorifique $P_0$', def: 'Puissance prise au milieu à refroidir, à l\'évaporateur.' },
      { term: 'Puissance du compresseur $P_c$', def: 'Puissance que le compresseur donne au fluide. On la confond ici avec la puissance électrique absorbée.' },
      { term: 'Puissance au condenseur $P_k$', def: 'Puissance que le fluide cède du côté chaud. C\'est le maximum que l\'on peut récupérer.' },
      { term: 'Désurchauffeur', def: 'Échangeur placé entre le compresseur et le condenseur. Il refroidit le gaz chaud jusqu\'à la limite de la condensation.' },
      { term: 'Récupération totale', def: 'Récupération de toute la chaleur du côté chaud, désurchauffe et condensation.' },
      { term: 'Part récupérée', def: 'Rapport entre la puissance récupérée et la puissance au condenseur. Elle dépend du fluide, des températures, de l\'échangeur et du besoin : ce n\'est pas une constante.' }
    ],
    formulas: [
      { tex: 'P_k = P_0 + P_c', legende: '$P_k$ : puissance au condenseur, désurchauffeur compris (kW)<br/>$P_0$ : puissance frigorifique (kW)<br/>$P_c$ : puissance du compresseur (kW)' },
      { tex: 'P_{\\text{réc}} = q_m \\times (h_2 - h_{2\'})', legende: '$P_{\\text{réc}}$ : puissance maximale du désurchauffeur (kW)<br/>$q_m$ : débit de fluide frigorigène (kg/s)<br/>$h_2$ : enthalpie à la sortie du compresseur (kJ/kg)<br/>$h_{2\'}$ : enthalpie de la vapeur au début de la condensation (kJ/kg)' },
      { tex: 'P_{\\text{réc}} = q_{\\text{eau}} \\times c \\times \\Delta\\theta', legende: 'Même puissance, vue du côté de l\'eau<br/>$q_{\\text{eau}}$ : débit massique d\'eau (kg/s)<br/>$c = 4{,}18$ kJ/(kg·K) pour l\'eau pure<br/>$\\Delta\\theta$ : élévation de température de l\'eau (°C)' },
      { tex: 'E = P_{\\text{réc}} \\times t', legende: '$E$ : énergie récupérée (kWh)<br/>$t$ : durée de fonctionnement (h)' }
    ],
    method: {
      title: 'Étudier une récupération de chaleur',
      steps: [
        'Calculer la puissance au condenseur : puissance frigorifique plus puissance du compresseur.',
        'Calculer la puissance que l\'échangeur peut récupérer, avec les enthalpies ou avec le débit d\'eau.',
        'Comparer cette puissance au besoin de chaleur, au même moment et à la bonne température.',
        'Garder la plus petite des deux valeurs : c\'est la puissance vraiment utile.',
        'Calculer l\'énergie sur la durée de fonctionnement, puis l\'énergie achetée évitée.'
      ]
    },
    example: {
      statement: 'Le groupe froid d\'un supermarché fait circuler 0,28 kg/s de R134a. Le frigoriste lit les enthalpies sur le diagramme : 401 kJ/kg à l\'entrée du compresseur, 446 kJ/kg à sa sortie, 422 kJ/kg au début de la condensation et 256 kJ/kg à la sortie du condenseur.<br/><br/>Il veut poser un désurchauffeur. Quelle puissance peut-il récupérer ? Quelle part de la puissance au condenseur représente-t-elle ?',
      steps: [
        'Puissance frigorifique, la détente gardant la même enthalpie :$$P_0 = 0{,}28 \\times (401 - 256) = 40{,}6\\ \\text{kW}$$',
        'Puissance du compresseur :$$P_c = 0{,}28 \\times (446 - 401) = 12{,}6\\ \\text{kW}$$',
        'Puissance au condenseur :$$P_k = 40{,}6 + 12{,}6 = 53{,}2\\ \\text{kW}$$',
        'Puissance maximale du désurchauffeur :$$P_{\\text{réc}} = 0{,}28 \\times (446 - 422) = 6{,}7\\ \\text{kW}$$',
        'Part récupérée :$$\\dfrac{6{,}7}{53{,}2} \\times 100 = 13\\ \\%$$'
      ],
      answer: 'Le désurchauffeur peut fournir 6,7 kW au plus, soit environ 13 % des 53,2 kW du côté chaud. Le reste part au condenseur, sauf si l\'on choisit une récupération totale.'
    },
    piege: '<strong>Compter toute la chaleur du condenseur comme de la chaleur gagnée.</strong> Deux limites s\'appliquent. Un désurchauffeur ne prend que la chaleur du gaz avant sa condensation. Et le besoin peut être plus petit que la puissance disponible, ou tomber à un autre moment.<br/><br/>Aucun pourcentage de récupération n\'est valable partout : il se calcule pour chaque installation.',
    recap: [
      'Au condenseur, on retrouve la puissance frigorifique plus la puissance du compresseur.',
      'Le désurchauffeur donne une eau bien chaude, mais avec une puissance limitée.',
      'La récupération totale donne beaucoup plus de puissance, à une température proche de celle de la condensation.',
      'La chaleur récupérée n\'a d\'intérêt que si le besoin existe au même moment, ou si on la stocke.'
    ]
  },

  quiz: [
    {
      q: 'Où place-t-on un désurchauffeur ?',
      options: [
        'Entre le condenseur et le détendeur',
        'Entre le détendeur et l\'évaporateur',
        'Entre l\'évaporateur et le compresseur',
        'Entre le compresseur et le condenseur'
      ],
      answer: 3,
      correction: 'C\'est à la sortie du compresseur que le gaz est le plus chaud. Après le condenseur, le fluide est liquide et moins chaud. Il ne faut pas confondre cette surchauffe avec celle de l\'aspiration, qui est froide.'
    },
    {
      q: 'Un groupe produit 60 kW de froid et son compresseur absorbe 18 kW. Quelle puissance est cédée du côté chaud ?',
      options: ['78 kW', '60 kW', '42 kW', '18 kW'],
      answer: 0,
      correction: 'L\'énergie du compresseur s\'ajoute à la chaleur prise au froid :$$P_k = 60 + 18 = 78\\ \\text{kW}$$Soustraire donne 42 kW, ce qui ferait disparaître de l\'énergie.'
    },
    {
      q: 'Pourquoi l\'eau d\'un désurchauffeur peut-elle être plus chaude que la température de condensation ?',
      options: [
        'Parce que l\'eau circule plus vite que le fluide',
        'Parce que le gaz refoulé est plus chaud que la condensation',
        'Parce que la condensation chauffe davantage que le gaz',
        'Parce que le désurchauffeur comprime encore le gaz'
      ],
      answer: 1,
      correction: 'La compression porte le gaz bien au-dessus de la température de condensation. L\'eau échange avec ce gaz. Pendant la condensation, la quantité de chaleur est plus grande, mais à une température plus basse.'
    },
    {
      q: 'Un hôtel veut récupérer le plus de puissance possible pour chauffer une piscine à 28 °C. Quelle solution convient le mieux ?',
      options: [
        'Un désurchauffeur, car l\'eau y est la plus chaude',
        'Un désurchauffeur, car il remplace le condenseur',
        'Une récupération totale, car la piscine est à basse température',
        'Une récupération à l\'évaporateur, car l\'eau y est tiède'
      ],
      answer: 2,
      correction: 'À 28 °C, la piscine peut profiter de la chaleur de condensation, qui est la plus grande partie. Le désurchauffeur donnerait une eau plus chaude que nécessaire, avec bien moins de puissance.'
    },
    {
      q: 'Un désurchauffeur peut fournir 12 kW. À midi, le besoin d\'eau chaude est de 7 kW et il n\'y a pas de ballon. Quelle puissance est utile ?',
      options: ['19 kW', '12 kW', '5 kW', '7 kW'],
      answer: 3,
      correction: 'Sans stockage, on n\'utilise que ce qui est demandé : 7 kW. Les 5 kW restants partent au condenseur. Un ballon permettrait de les garder pour plus tard.'
    },
    {
      q: 'La condensation est forcée à une température plus haute pour récupérer une eau plus chaude. Quel est l\'inconvénient ?',
      options: [
        'Le compresseur consomme plus et l\'efficacité baisse',
        'L\'évaporateur givre et la basse pression monte',
        'La puissance frigorifique du groupe augmente trop',
        'Le désurchauffeur ne peut plus échanger de chaleur'
      ],
      answer: 0,
      correction: 'Une température de condensation plus haute augmente l\'écart de pression à vaincre. Le compresseur demande plus d\'énergie pour moins de froid. Il faut comparer cette dépense à la chaleur gagnée.'
    },
    {
      q: 'Un échangeur fournit 8 kW pendant 15 h par jour. Quelle énergie récupère-t-il en 30 jours ?',
      options: ['120 kWh', '240 kWh', '3 600 kWh', '450 kWh'],
      answer: 2,
      correction: 'On multiplie la puissance par la durée totale :$$E = 8 \\times 15 \\times 30 = 3600\\ \\text{kWh}$$La valeur 120 kWh est celle d\'une seule journée.'
    },
    {
      q: 'Dans quel bâtiment la récupération sur le groupe froid est-elle la plus intéressante ?',
      options: [
        'Une école fermée l\'été, chauffée au gaz l\'hiver',
        'Un hôtel climatisé qui consomme beaucoup d\'eau chaude',
        'Un entrepôt de surgelés isolé, sans personnel',
        'Un bureau climatisé, avec un seul lavabo'
      ],
      answer: 1,
      correction: 'Il faut un besoin de froid et un besoin de chaleur au même moment. L\'hôtel a les deux en été. Dans l\'entrepôt et le bureau, la chaleur est abondante mais presque personne ne l\'utilise.'
    }
  ],

  exercices: [
    {
      titre: 'Puissance rejetée par un groupe froid',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'une clinique', p: [90, 180], e: [2.8, 3.6] },
          { t: 'd\'un magasin de surgelés', p: [15, 40], e: [1.8, 2.6] },
          { t: 'd\'un centre de données', p: [150, 320], e: [3.2, 4.4] }
        ]);
        const p = rand(lieu.p[0], lieu.p[1]), e = randFloat(lieu.e[0], lieu.e[1], 1);
        const pc = parseFloat((p / e).toFixed(1)), r = parseFloat((p + pc).toFixed(1));
        return {
          statement: `Le groupe froid ${lieu.t} produit ${p} kW de froid. Son efficacité, c'est-à-dire le rapport entre la puissance frigorifique et la puissance absorbée par le compresseur, vaut ${nb(e, 1)}.<br/><br/>L'exploitant étudie une récupération totale de la chaleur. Il veut connaître la puissance disponible du côté chaud, en supposant que toute l'énergie du compresseur va au fluide.<br/><br/><strong>Quelle puissance est cédée au condenseur, en kW, arrondie au dixième ?</strong>`,
          answer: r, tolerance: Math.max(0.2, 0.005 * r), unit: 'kW',
          pieges: [pc, p - pc, p * (1 + e)],
          hint: 'L\'efficacité permet de trouver la puissance du compresseur. Ajoute-la ensuite à la chaleur prise au froid.',
          solution: [
            `Puissance du compresseur :$$P_c = \\dfrac{${p}}{${fr(e, 1)}} = ${fr(pc, 1)}\\ \\text{kW}$$`,
            `Puissance au condenseur :$$\\begin{aligned} P_k &= P_0 + P_c \\\\[8pt] P_k &= ${p} + ${fr(pc, 1)} \\\\[8pt] P_k &= ${fr(r, 1)}\\ \\text{kW} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Puissance d\'un désurchauffeur',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'le vestiaire d\'une usine de salades', q: [0.3, 0.6] },
          { t: 'la plonge d\'une brasserie', q: [0.08, 0.2] },
          { t: 'les douches d\'un marché de gros', q: [0.5, 0.9] }
        ]);
        const q = randFloat(lieu.q[0], lieu.q[1], 2), h2 = rand(440, 452), hv = 422, h3 = rand(250, 260);
        const r = parseFloat((q * (h2 - hv)).toFixed(1));
        return {
          statement: `Un frigoriste veut préchauffer l'eau pour ${lieu.t} avec la chaleur du groupe froid voisin. Il pose un désurchauffeur à la sortie du compresseur. Le débit de R134a est de ${nb(q, 2)} kg/s.<br/><br/>Sur le diagramme, il lit ${h2} kJ/kg à la sortie du compresseur, ${hv} kJ/kg pour la vapeur au début de la condensation et ${h3} kJ/kg à la sortie du condenseur.<br/><br/><strong>Quelle puissance maximale le désurchauffeur peut-il fournir, en kW, arrondie au dixième ?</strong>`,
          answer: r, tolerance: 0.1, unit: 'kW',
          pieges: [q * (h2 - h3), q * (hv - h3), (h2 - hv) / 10 / q].filter(p => Math.abs(p - r) > 0.3),
          hint: 'Le désurchauffeur refroidit le gaz sans le condenser. Repère les deux points entre lesquels cela se passe.',
          solution: [
            'La désurchauffe va de la sortie du compresseur au début de la condensation :$$P_{\\text{réc}} = q_m \\times (h_2 - h_{2\'})$$',
            `Application numérique :$$\\begin{aligned} P_{\\text{réc}} &= ${fr(q, 2)} \\times (${h2} - ${hv}) \\\\[8pt] P_{\\text{réc}} &= ${fr(r, 1)}\\ \\text{kW} \\end{aligned}$$`,
            `L'enthalpie ${h3} kJ/kg ne sert pas ici : elle servirait pour une récupération totale.`
          ]
        };
      }
    },
    {
      titre: 'Eau chauffée en une journée',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un camping', qui: 'Rayan', p: [6, 14], h: [10, 16] },
          { t: 'd\'une maison de retraite', qui: 'Chloé', p: [5, 10], h: [12, 20] },
          { t: 'd\'une fromagerie', qui: 'Tom', p: [10, 24], h: [14, 22] }
        ]);
        const p = rand(lieu.p[0], lieu.p[1]), h = rand(lieu.h[0], lieu.h[1]), t1 = rand(8, 14), t2 = pick([40, 45, 50]);
        const V = Math.round(p * h * 3600 / (4.18 * (t2 - t1)) / 10) * 10;
        return {
          statement: `${lieu.qui} suit le groupe froid ${lieu.t}. Son récupérateur fournit ${p} kW pendant ${h} heures par jour. Il chauffe l'eau sanitaire de ${t1} °C à ${t2} °C, et un ballon garde l'eau pour la soirée.<br/><br/>On prend 4,18 kJ/(kg·K) pour la capacité thermique massique de l'eau et 1 kg par litre. On néglige les pertes du ballon.<br/><br/><strong>Quel volume d'eau est chauffé chaque jour, en litres, arrondi à la dizaine ?</strong>`,
          answer: V, tolerance: Math.max(10, 0.01 * V), unit: 'L',
          pieges: [p * h * 3600 / (4.18 * t2), p * h / (4.18 * (t2 - t1)), p * h * 3600 / (t2 - t1)],
          hint: 'Calcule l\'énergie de la journée en kJ. Un kWh vaut 3 600 kJ. Cette énergie élève la température de toute la masse d\'eau.',
          solution: [
            `Énergie récupérée :$$\\begin{aligned} E &= ${p} \\times ${h} = ${p * h}\\ \\text{kWh} \\\\[8pt] E &= ${p * h} \\times 3600 = ${p * h * 3600}\\ \\text{kJ} \\end{aligned}$$`,
            `Masse d'eau chauffée :$$\\begin{aligned} m &= \\dfrac{E}{c \\times \\Delta\\theta} \\\\[8pt] m &= \\dfrac{${p * h * 3600}}{4{,}18 \\times (${t2} - ${t1})} \\\\[8pt] m &\\approx ${V}\\ \\text{kg} \\end{aligned}$$`,
            `Avec 1 kg par litre, cela fait environ ${V} L par jour.`
          ]
        };
      }
    },
    {
      titre: 'Bilan des groupes froids d\'un musée de l\'air',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2022',
      enonce: 'Deux groupes froids alimentent les batteries froides des centrales de traitement d\'air d\'un musée. Ils prennent 381 kW à l\'eau glacée. Le groupe 1 absorbe 46 kW électriques et le groupe 2 absorbe 23 kW.<br/><br/>La chaleur des condenseurs part dans un circuit d\'eau glycolée. Une partie chauffe les batteries chaudes des centrales, par un échangeur à plaques. Le reste est rejeté dehors par un aéroréfrigérant. Ce jour-là, les batteries chaudes reçoivent 300 kW.<br/><br/><strong>1. Calcule la puissance cédée par les condenseurs.<br/>2. Calcule la puissance rejetée par l\'aéroréfrigérant.<br/>3. Quelle part de la chaleur est récupérée ? Que devient l\'aéroréfrigérant si le besoin de chaleur s\'annule ?</strong>',
      figure: {
        svg: `
          <svg viewBox="0 0 360 262" role="img" aria-labelledby="re-f1t re-f1d">
            <title id="re-f1t">Flux de puissance autour des groupes froids</title>
            <desc id="re-f1d">Les groupes froids reçoivent 381 kilowatts des batteries froides et 69 kilowatts d'électricité. Leur chaleur se partage entre l'échangeur à plaques, qui alimente les batteries chaudes avec 300 kilowatts, et l'aéroréfrigérant, dont la puissance est à calculer.</desc>
            <path class="trait" d="M20 104H130V160H20ZM222 34H350V84H222ZM222 180H350V230H222Z"/>
            <path class="froid" d="M75 214V168"/><path class="froid" d="M70.5 169L75 162L79.5 169"/>
            <path class="trait-doux" d="M75 58V98"/><path class="trait-doux" d="M79.5 96L75 103L70.5 96"/>
            <path class="chaud" d="M130 132H176M176 132V59H214M176 132V205H214"/><path class="chaud" d="M214 54.5L221 59L214 63.5"/><path class="chaud" d="M214 200.5L221 205L214 209.5"/>
            <text class="texte" x="75" y="128" font-size="13" text-anchor="middle">Groupes</text><text class="texte" x="75" y="145" font-size="13" text-anchor="middle">froids 1 et 2</text>
            <text class="texte" x="286" y="55" font-size="13" text-anchor="middle">Batteries</text><text class="texte" x="286" y="72" font-size="13" text-anchor="middle">chaudes</text>
            <text class="texte" x="286" y="210" font-size="13" text-anchor="middle">Aéroréfrigérant</text>
            <text class="texte-doux" x="75" y="34" font-size="13" text-anchor="middle">Électricité</text><text class="texte-doux" x="75" y="50" font-size="13" text-anchor="middle">46 kW + 23 kW</text>
            <text class="texte-doux" x="75" y="232" font-size="13" text-anchor="middle">Batteries froides</text><text class="texte-doux" x="75" y="249" font-size="13" text-anchor="middle">381 kW</text>
            <text class="texte" x="286" y="102" font-size="13" text-anchor="middle">300 kW</text><text class="texte" x="286" y="248" font-size="13" text-anchor="middle">?</text><text class="texte" x="186" y="136" font-size="13">Condenseurs : ?</text>
          </svg>`,
        caption: 'Flux de puissance à compléter.'
      },
      correction: [
        '<strong>1.</strong> Puissance électrique des deux groupes :$$46 + 23 = 69\\ \\text{kW}$$Puissance des condenseurs :$$\\begin{aligned} P_k &= P_0 + P_c \\\\[8pt] P_k &= 381 + 69 = 450\\ \\text{kW} \\end{aligned}$$',
        '<strong>2.</strong> Ce qui n\'est pas récupéré est rejeté dehors :$$450 - 300 = 150\\ \\text{kW}$$',
        '<strong>3.</strong> Part récupérée :$$\\dfrac{300}{450} \\times 100 = 67\\ \\%$$Si le besoin de chaleur s\'annule, l\'aéroréfrigérant doit rejeter toute la chaleur, soit 450 kW. Il doit donc être dimensionné pour ce cas, sinon la haute pression monterait.'
      ]
    },
    {
      titre: 'Arrêter la chaufferie d\'un musée en été',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2024',
      enonce: 'En été, un musée veut alimenter ses batteries chaudes avec la chaleur de son groupe d\'eau glacée. Elles demandent 135 kW. Le circuit de récupération transporte 12,5 m³/h d\'eau glycolée, qui sort du groupe à 55 °C et y revient à 45 °C. Cette eau glycolée a une masse volumique de 1 030 kg/m³ et une capacité thermique massique de 3,90 kJ/(kg·K).<br/><br/>Sur l\'année, la récupération fonctionne 90 jours, 18 heures par jour, avec une puissance moyenne de 75 kW. Elle remplace une chaufferie au gaz de rendement 85 %. Le gaz coûte 0,054 € par kWh. L\'installation de récupération coûte 97 000 €.<br/><br/><strong>1. La puissance maximale du circuit couvre-t-elle le besoin des batteries chaudes ?<br/>2. Calcule l\'énergie récupérée par an, puis l\'économie annuelle.<br/>3. Calcule le temps de retour et commente-le.</strong>',
      correction: [
        '<strong>1.</strong> Débit massique :$$q_m = \\dfrac{12{,}5 \\times 1030}{3600} = 3{,}58\\ \\text{kg/s}$$Puissance du circuit :$$\\begin{aligned} P &= q_m \\times c \\times \\Delta\\theta \\\\[8pt] P &= 3{,}58 \\times 3{,}90 \\times (55 - 45) \\\\[8pt] P &\\approx 140\\ \\text{kW} \\end{aligned}$$C\'est plus que les 135 kW demandés : la chaufferie peut rester arrêtée.',
        '<strong>2.</strong> Énergie récupérée :$$E = 75 \\times 90 \\times 18 = 121500\\ \\text{kWh}$$Pour fournir cette chaleur, la chaufferie aurait consommé plus de gaz, à cause de son rendement :$$\\dfrac{121500}{0{,}85} = 142941\\ \\text{kWh}$$Économie annuelle :$$142941 \\times 0{,}054 = 7719$$La récupération évite environ 7 719 € de gaz par an.',
        '<strong>3.</strong> Temps de retour :$$\\dfrac{97000}{7719} = 12{,}6\\ \\text{ans}$$C\'est long, mais proche de la durée de vie d\'un groupe froid. L\'intérêt est aussi environnemental : on évite de brûler environ 143 000 kWh de gaz par an. Une hausse du prix du gaz raccourcirait ce délai.'
      ]
    },
    {
      titre: 'Froid et chaud dans un centre aquatique',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2023',
      enonce: 'Dans un centre aquatique, un groupe thermodynamique refroidit l\'air humide du hall pour le déshumidifier. Il fournit 73 kW de froid et 89 kW de chaud, et absorbe 15,9 kW électriques. La chaleur sert à réchauffer l\'air neuf, dont le besoin est de 265 kW.<br/><br/><strong>1. Vérifie que les trois puissances du groupe sont cohérentes.<br/>2. Quelle puissance faut-il encore demander à la chaufferie pour l\'air neuf ?<br/>3. Compare l\'efficacité du groupe quand on compte seulement le froid, puis quand on compte le froid et le chaud.<br/>4. Au printemps, l\'air neuf demande moins de chaleur. Propose un autre usage dans ce bâtiment.</strong>',
      correction: [
        '<strong>1.</strong> Bilan du groupe :$$73 + 15{,}9 = 88{,}9\\ \\text{kW}$$On retrouve les 89 kW annoncés, à l\'arrondi près.',
        '<strong>2.</strong> Puissance manquante :$$265 - 89 = 176\\ \\text{kW}$$Une seconde batterie chaude, alimentée par la chaufferie, la fournit.',
        '<strong>3.</strong> Avec le froid seul :$$\\dfrac{73}{15{,}9} = 4{,}6$$Avec le froid et le chaud :$$\\dfrac{73 + 89}{15{,}9} = 10{,}2$$Pour 1 kW électrique, le bâtiment reçoit environ 10 kW utiles. C\'est possible parce qu\'il a besoin de froid et de chaud en même temps.',
        '<strong>4.</strong> La chaleur en trop peut maintenir la température des bassins ou préchauffer l\'eau chaude des douches, à travers des échangeurs de récupération.'
      ]
    }
  ],

  probleme: {
    context: 'Un supermarché équipe son groupe froid d\'un désurchauffeur pour préchauffer l\'eau de son laboratoire de boucherie. La puissance frigorifique est de 40 kW et le compresseur absorbe 12 kW. Le bureau d\'études a calculé que le désurchauffeur récupère 15 % de la puissance cédée du côté chaud. Le groupe fonctionne 18 heures par jour.<br/><br/>L\'eau est chauffée de 10 °C à 45 °C. Le laboratoire consomme 2 m³ d\'eau chaude par jour, et un ballon permet le stockage. Pour chauffer 1 m³ d\'eau de 1 °C, il faut 1,16 kWh.',
    tasks: [
      'Calculer la puissance cédée du côté chaud, puis la puissance récupérée.',
      'Calculer l\'énergie disponible par jour.',
      'Calculer l\'énergie dont le laboratoire a besoin chaque jour.',
      'Quelle énergie est vraiment économisée ? Que faire du reste ?',
      'Un collègue affirme que « l\'on récupère toujours 15 % ». Que lui répondre ?'
    ],
    solutions: [
      'Côté chaud :$$P_k = 40 + 12 = 52\\ \\text{kW}$$Puissance récupérée :$$P_{\\text{réc}} = 0{,}15 \\times 52 = 7{,}8\\ \\text{kW}$$',
      'Énergie disponible :$$E = 7{,}8 \\times 18 = 140{,}4\\ \\text{kWh par jour}$$',
      'Énergie pour chauffer l\'eau :$$E_{\\text{besoin}} = 2 \\times 1{,}16 \\times (45 - 10) = 81{,}2\\ \\text{kWh par jour}$$',
      'Le besoin est plus petit que l\'énergie disponible : on n\'économise que 81,2 kWh par jour. Les 59,2 kWh restants partent au condenseur. On peut leur chercher un autre usage, comme le chauffage des vestiaires en hiver.',
      'Cette part dépend du fluide, des températures de marche, de la taille de l\'échangeur et du besoin. Ici, si l\'on ne compte que l\'énergie utile, la part réelle tombe à :$$\\dfrac{81{,}2}{52 \\times 18} \\times 100 = 8{,}7\\ \\%$$'
    ],
    finalAnswer: 'Le désurchauffeur peut fournir 7,8 kW, soit 140,4 kWh par jour. Le laboratoire n\'en utilise que 81,2 kWh. C\'est le besoin, et non la puissance disponible, qui limite l\'économie.'
  }
});
