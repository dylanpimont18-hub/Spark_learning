/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b2-2-climatisation.js
   Génie climatique : climatisation
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b2-2-climatisation',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Climatisation',
  subtitle: 'Eau glacée, DRV, pompes à chaleur sur boucle d\'eau et efficacité',
  keywords: ['Climatisation', 'EER', 'SEER', 'Eau glacée', 'DRV', 'Boucle d\'eau', 'Charge latente'],

  cours: {
    intro: 'En été, un local reçoit de la chaleur du soleil, des occupants, de l\'éclairage et des machines. Climatiser, c\'est évacuer cette chaleur vers l\'extérieur et, si besoin, retirer de l\'humidité.<br/><br/>Plusieurs systèmes le permettent. Le technicien les compare avec leur efficacité, leur souplesse et leurs contraintes de pose et d\'entretien.',
    principe: 'Une machine frigorifique prend de la chaleur dans le local et la rejette dehors. Elle consomme pour cela de l\'électricité, qui finit elle aussi en chaleur.<br/><br/><strong>Détente directe.</strong> Le fluide frigorigène circule jusqu\'à l\'unité intérieure et refroidit l\'air sans intermédiaire. Un climatiseur split relie une unité extérieure à une unité intérieure. Un système <strong>DRV</strong> (débit de réfrigérant variable) relie une unité extérieure à de nombreuses unités intérieures.<br/><br/><strong>Eau glacée.</strong> Un groupe refroidit de l\'eau, souvent de 12 °C à 7 °C. Cette eau alimente des ventilo-convecteurs ou la batterie froide d\'une centrale d\'air. Le fluide frigorigène reste dans le groupe.<br/><br/><strong>Pompes à chaleur sur boucle d\'eau.</strong> Chaque zone a sa propre machine, reliée à une boucle d\'eau commune. Une zone que l\'on refroidit rejette sa chaleur dans la boucle ; une zone que l\'on chauffe la reprend. Ce transfert est intéressant quand les besoins sont opposés au même moment.',
    diagram: {
      title: 'Bilan d\'une installation à eau glacée',
      svg: `
        <svg viewBox="0 0 360 216" role="img" aria-labelledby="cl-t cl-d">
          <title id="cl-t">Bilan des puissances d'une installation à eau glacée</title>
          <desc id="cl-d">Les émetteurs prennent 45 kW de chaleur au local. L'eau revient au groupe à 12 °C et repart à 7 °C. Le groupe absorbe 15 kW électriques et rejette 60 kW dehors.</desc>
          <rect class="trait" x="14" y="78" width="90" height="80"/>
          <rect class="trait" x="186" y="78" width="90" height="80"/>
          <path class="froid" d="M186 100H106M114 95.500L105 100L114 104.500"/>
          <path class="chaud" d="M104 138H184M176 133.500L185 138L176 142.500"/>
          <path class="axe" d="M231 30V76M226.500 68L231 77L235.500 68"/>
          <path class="chaud" d="M276 118H350M342 113.500L351 118L342 122.500"/>
          <path class="chaud" d="M59 206V160M54.500 168L59 159L63.500 168"/>
          <text class="texte" x="59" y="122" font-size="13" text-anchor="middle">Émetteurs</text>
          <text class="texte" x="231" y="122" font-size="13" text-anchor="middle">Groupe</text>
          <text class="texte" x="145" y="91" font-size="13" text-anchor="middle">7 °C</text>
          <text class="texte" x="145" y="129" font-size="13" text-anchor="middle">12 °C</text>
          <text class="texte" x="220" y="50" font-size="13" text-anchor="end">15 kW électriques</text>
          <text class="texte" x="316" y="108" font-size="13" text-anchor="middle">60 kW</text>
          <text class="texte" x="316" y="140" font-size="13" text-anchor="middle">rejetés</text>
          <text class="texte" x="72" y="190" font-size="13">45 kW pris au local</text>
        </svg>`,
      caption: 'La chaleur rejetée dehors est la somme de la chaleur prise au local et de l\'électricité absorbée.'
    },
    definitions: [
      { term: 'Charge sensible', def: 'Puissance de chaleur qui fait monter la température du local : soleil, éclairage, machines, occupants.' },
      { term: 'Charge latente', def: 'Puissance liée à la vapeur d\'eau apportée dans le local par les occupants, la cuisson ou l\'air neuf. Il faut condenser cette vapeur pour l\'évacuer.' },
      { term: 'EER', def: 'Rapport entre la puissance frigorifique produite et la puissance électrique absorbée, mesuré à pleine puissance dans des conditions normalisées.' },
      { term: 'SEER', def: 'Efficacité moyenne sur une saison de refroidissement. Il prend en compte le fonctionnement à charge partielle, le plus fréquent. L\'ESEER, plus ancien, suit la même idée.' },
      { term: 'DRV', def: 'Système à débit de réfrigérant variable. Le compresseur et les détendeurs adaptent le débit de fluide à la demande de chaque unité intérieure. VRV est le nom commercial donné par un fabricant.' },
      { term: 'Ventilo-convecteur', def: 'Émetteur formé d\'un ventilateur et d\'une batterie à eau. Il chauffe ou refroidit l\'air du local selon l\'eau qu\'il reçoit.' }
    ],
    formulas: [
      { tex: 'EER = \\dfrac{P_{\\text{f}}}{P_{\\text{él}}}', legende: '$P_{\\text{f}}$ : puissance frigorifique (kW)<br/>$P_{\\text{él}}$ : puissance électrique absorbée, avec les auxiliaires de la machine (kW)' },
      { tex: 'P_{\\text{rejet}} = P_{\\text{f}} + P_{\\text{él}}', legende: '$P_{\\text{rejet}}$ : puissance de chaleur évacuée vers l\'extérieur (kW)' },
      { tex: 'P_{\\text{f}} = 1{,}16 \\times q_v \\times \\Delta\\theta', legende: '$q_v$ : débit d\'eau glacée (m³/h)<br/>$\\Delta\\theta$ : écart entre le retour et le départ d\'eau (°C)<br/>$1{,}16\\ \\text{kWh/(m}^3\\text{·K)}$ : chaleur volumique de l\'eau' },
      { tex: 'E_{\\text{él}} = \\dfrac{E_{\\text{f}}}{SEER}', legende: '$E_{\\text{él}}$ : électricité consommée sur la saison (kWh)<br/>$E_{\\text{f}}$ : froid fourni sur la saison (kWh)' }
    ],
    method: {
      title: 'Comparer deux solutions de climatisation',
      steps: [
        'Relever les besoins : puissance maximale, besoins simultanés de chaud et de froid, humidité à retirer.',
        'Vérifier que chaque solution couvre la puissance, aux températures réelles d\'utilisation.',
        'Comparer les EER à pleine puissance, puis les SEER pour la consommation d\'une saison.',
        'Ajouter les auxiliaires : pompes, ventilateurs, régulation.',
        'Comparer aussi le prix, la quantité de fluide frigorigène, le bruit, la place et l\'entretien, puis conclure.'
      ]
    },
    example: {
      statement: 'Un groupe d\'eau glacée fournit 45 kW de froid et absorbe 15 kW électriques. L\'eau part à 7 °C et revient à 12 °C.<br/><br/>Calculer son EER, la chaleur rejetée dehors et le débit d\'eau glacée.',
      steps: [
        'Efficacité du groupe :$$EER = \\dfrac{P_{\\text{f}}}{P_{\\text{él}}} = \\dfrac{45}{15} = 3$$',
        'Chaleur rejetée dehors :$$P_{\\text{rejet}} = 45 + 15 = 60\\ \\text{kW}$$',
        'Débit d\'eau glacée :$$\\begin{aligned} q_v &= \\dfrac{P_{\\text{f}}}{1{,}16 \\times \\Delta\\theta} \\\\[8pt] q_v &= \\dfrac{45}{1{,}16 \\times (12 - 7)} \\\\[8pt] q_v &= 7{,}8\\ \\text{m}^3\\text{/h} \\end{aligned}$$'
      ],
      answer: 'L\'EER vaut 3. Le groupe rejette 60 kW dehors et a besoin d\'un débit de 7,8 m³/h d\'eau glacée.'
    },
    piege: '<strong>Comparer deux EER mesurés dans des conditions différentes.</strong> Un groupe qui produit de l\'eau à 18 °C pour un plancher rafraîchissant a un meilleur EER que le même groupe à 7 °C, car il travaille avec un écart de température plus faible.<br/><br/>Avant de comparer, vérifie que les températures d\'eau et d\'air extérieur sont les mêmes dans les deux documentations.',
    recap: [
      'Climatiser, c\'est évacuer une charge sensible et une charge latente.',
      'En détente directe, le fluide frigorigène va jusqu\'au local. Avec l\'eau glacée, il reste dans le groupe.',
      'L\'EER compare le froid produit à l\'électricité absorbée ; le SEER fait la même chose sur une saison.',
      'La chaleur rejetée dehors est égale au froid produit plus l\'électricité absorbée.',
      'Une boucle d\'eau transfère la chaleur entre des zones qui ont des besoins opposés.'
    ]
  },

  quiz: [
    {
      q: 'Un climatiseur produit 6 kW de froid et absorbe 2 kW électriques. Que vaut son EER ?',
      options: ['0,33', '3', '4', '12'],
      answer: 1,
      correction: '$$EER = \\dfrac{6}{2} = 3$$Le rapport inversé donne 0,33. La valeur 4 vient de la chaleur rejetée, 8 kW, divisée par 2 kW : c\'est le coefficient obtenu quand on utilise la chaleur du condenseur.'
    },
    {
      q: 'Un climatiseur split doit fournir 7 kW de froid avec un EER de 3,5. Quelle puissance électrique absorbe-t-il ?',
      options: ['24,5 kW', '10,5 kW', '2 kW', '0,5 kW'],
      answer: 2,
      correction: '$$P_{\\text{él}} = \\dfrac{7}{3{,}5} = 2\\ \\text{kW}$$Multiplier au lieu de diviser donne 24,5 kW : la machine absorberait plus qu\'elle ne produit.'
    },
    {
      q: 'Dans une installation à eau glacée avec ventilo-convecteurs, où circule le fluide frigorigène ?',
      options: [
        'Uniquement dans le groupe de production',
        'Dans le groupe et dans tous les ventilo-convecteurs',
        'Dans les ventilo-convecteurs, à la place de l\'eau',
        'Dans les gaines de ventilation des bureaux'
      ],
      answer: 0,
      correction: 'Le fluide frigorigène refroidit l\'eau dans l\'évaporateur du groupe, puis c\'est l\'eau qui transporte le froid. Le fluide qui va jusqu\'aux unités intérieures, c\'est la détente directe, comme dans un split ou un DRV.'
    },
    {
      q: 'Des pompes à chaleur réversibles sont reliées à la même boucle d\'eau. Une zone au sud est refroidie, une zone au nord est chauffée. Que se passe-t-il ?',
      options: [
        'Les deux machines rejettent leur chaleur dans la boucle',
        'La zone nord doit attendre que la zone sud soit arrêtée',
        'La boucle doit être refroidie et chauffée au même instant',
        'La zone nord reprend de la chaleur rejetée par la zone sud'
      ],
      answer: 3,
      correction: 'La machine de la zone sud rejette sa chaleur dans l\'eau, et celle de la zone nord y prend la sienne. La chaudière et le refroidisseur de la boucle ne compensent que la différence.'
    },
    {
      q: 'Pour estimer la consommation électrique d\'un groupe froid sur tout un été, quel indicateur faut-il utiliser ?',
      options: [
        'La puissance frigorifique maximale',
        'Le SEER, efficacité saisonnière',
        'L\'EER à pleine puissance',
        'La puissance acoustique du groupe'
      ],
      answer: 1,
      correction: 'Pendant la saison, le groupe fonctionne le plus souvent à charge partielle. Le SEER en tient compte. L\'EER ne décrit qu\'un point de fonctionnement, à pleine puissance.'
    },
    {
      q: 'Une salle de sport a de fortes charges latentes. Quelle conséquence pour la batterie froide ?',
      options: [
        'Elle doit être plus chaude que le point de rosée de l\'air',
        'Elle peut être remplacée par une batterie chaude à eau',
        'Elle doit être assez froide pour condenser la vapeur d\'eau',
        'Elle n\'a pas besoin de bac de récupération des condensats'
      ],
      answer: 2,
      correction: 'La charge latente vient de la vapeur d\'eau. Pour la retirer, la surface de la batterie doit passer sous le point de rosée de l\'air. L\'eau condensée doit être recueillie dans un bac et évacuée.'
    },
    {
      q: 'Un groupe fournit 58 kW de froid avec de l\'eau à 7 °C au départ et 12 °C au retour. Quel débit d\'eau faut-il ?',
      options: ['50 m³/h', '4,2 m³/h', '11,6 m³/h', '10 m³/h'],
      answer: 3,
      correction: '$$\\begin{aligned} q_v &= \\dfrac{58}{1{,}16 \\times (12 - 7)} \\\\[8pt] q_v &= \\dfrac{58}{5{,}8} = 10\\ \\text{m}^3\\text{/h} \\end{aligned}$$Oublier la chaleur volumique 1,16 donne 11,6 m³/h. Prendre 12 °C au lieu de l\'écart de 5 °C donne 4,2 m³/h.'
    },
    {
      q: 'Que signifie « débit de réfrigérant variable » dans un système DRV ?',
      options: [
        'Le débit de fluide frigorigène s\'adapte à la demande des pièces',
        'Le type de fluide frigorigène change selon la saison',
        'Le débit d\'air neuf varie selon le nombre d\'occupants',
        'Le débit d\'eau glacée est réglé par une vanne trois voies'
      ],
      answer: 0,
      correction: 'Le compresseur à vitesse variable et les détendeurs des unités intérieures ajustent le débit de fluide. Un DRV refroidit l\'air des pièces : l\'air neuf est en général apporté par une autre installation.'
    },
    {
      q: 'Un groupe d\'eau glacée absorbe 20 kW électriques avec un EER de 3,5. Quelle chaleur rejette-t-il dehors ?',
      options: ['70 kW', '50 kW', '90 kW', '20 kW'],
      answer: 2,
      correction: 'Froid produit :$$3{,}5 \\times 20 = 70\\ \\text{kW}$$Chaleur rejetée :$$70 + 20 = 90\\ \\text{kW}$$L\'électricité absorbée devient de la chaleur : elle s\'ajoute au froid produit, elle ne se retranche pas.'
    },
    {
      q: 'Sur un DRV, quel équipement permet de chauffer une pièce avec la chaleur prise dans une autre ?',
      options: [
        'Un groupe d\'eau glacée ajouté en série sur l\'unité extérieure',
        'Un système à récupération d\'énergie, souvent à trois tubes',
        'Un simple thermostat supplémentaire dans chacune des pièces',
        'Une unité extérieure plus puissante, avec les deux mêmes tubes'
      ],
      answer: 1,
      correction: 'Un DRV simple travaille tout entier en chaud ou tout entier en froid. Une version à récupération d\'énergie distribue du chaud et du froid en même temps et transfère la chaleur d\'une pièce à l\'autre.'
    }
  ],

  exercices: [
    {
      titre: 'Puissance électrique d\'un groupe froid',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'une clinique', r: 'L\'électricien attend cette valeur pour choisir le disjoncteur du groupe.', p: [60, 150] },
          { t: 'd\'un supermarché', r: 'Le gérant craint de dépasser la puissance de son abonnement électrique.', p: [40, 110] },
          { t: 'd\'une salle de spectacle', r: 'La régie doit réserver une puissance électrique pour le froid pendant les concerts.', p: [50, 130] }
        ]);
        const pf = rand(lieu.p[0], lieu.p[1]), eer = randFloat(2.6, 4.2, 1);
        const pe = parseFloat((pf / eer).toFixed(1));
        return {
          statement: `Malik étudie le groupe d'eau glacée ${lieu.t}. ${lieu.r}<br/><br/>La documentation indique une puissance frigorifique de ${pf} kW et un EER de ${nb(eer, 1)}, dans les conditions prévues sur le site.<br/><br/><strong>Quelle puissance électrique le groupe absorbe-t-il à pleine puissance, en kW, arrondie au dixième ?</strong>`,
          answer: pe, tolerance: 0.1, unit: 'kW',
          pieges: [pf * eer, pf / (eer + 1), pf - pe],
          hint: 'L\'EER dit combien de kilowatts de froid on obtient pour 1 kW électrique. La puissance électrique est donc plus petite que la puissance frigorifique.',
          solution: [
            `On part de la définition :$$EER = \\dfrac{P_{\\text{f}}}{P_{\\text{él}}}$$`,
            `On isole la puissance électrique :$$\\begin{aligned} P_{\\text{él}} &= \\dfrac{P_{\\text{f}}}{EER} \\\\[8pt] P_{\\text{él}} &= \\dfrac{${pf}}{${fr(eer, 1)}} = ${fr(pe, 1)}\\ \\text{kW} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Débit d\'eau glacée d\'un réseau',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'les ventilo-convecteurs d\'un hôtel', p: [40, 120], d: [7, 12] },
          { t: 'la batterie froide de la CTA d\'un cinéma', p: [60, 160], d: [6, 12] },
          { t: 'les plafonds rafraîchissants d\'une maison de retraite', p: [20, 60], d: [16, 19] }
        ]);
        const p = rand(lieu.p[0], lieu.p[1]), [t1, t2] = lieu.d, dt = t2 - t1;
        const q = parseFloat((p / (1.16 * dt)).toFixed(1));
        return {
          statement: `Chloé doit choisir la pompe du réseau d'eau glacée qui alimente ${lieu.t}. La puissance frigorifique à transporter est de ${p} kW. L'eau part à ${t1} °C et revient à ${t2} °C.<br/><br/>On prend 1,16 kWh/(m³·K) pour la chaleur volumique de l'eau.<br/><br/><strong>Quel débit d'eau la pompe doit-elle assurer, en m³/h, arrondi au dixième ?</strong>`,
          answer: q, tolerance: 0.1, unit: 'm³/h',
          pieges: [p / dt, p / (1.16 * t2), 1.16 * p / dt],
          hint: 'La puissance dépend du débit et de l\'écart entre le retour et le départ. Calcule cet écart, puis isole le débit.',
          solution: [
            `Écart de température sur l'eau :$$${t2} - ${t1} = ${dt}\\ \\text{°C}$$`,
            `On isole le débit dans la relation de puissance :$$q_v = \\dfrac{P_{\\text{f}}}{1{,}16 \\times \\Delta\\theta}$$`,
            `Application numérique :$$q_v = \\dfrac{${p}}{1{,}16 \\times ${dt}} = ${fr(q, 1)}\\ \\text{m}^3\\text{/h}$$`
          ]
        };
      }
    },
    {
      titre: 'Chaleur rejetée dehors',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'sur le toit d\'un centre commercial', r: 'Il doit choisir l\'aéroréfrigérant qui évacuera cette chaleur.' },
          { t: 'dans la cour d\'un hôpital', r: 'Il étudie la récupération de cette chaleur pour préchauffer l\'eau chaude sanitaire.' },
          { t: 'dans le local technique d\'un centre de données', r: 'Il veut vérifier que la chaleur pourra être évacuée en plein été.' }
        ]);
        const pe = rand(12, 60), eer = randFloat(2.8, 4.4, 1);
        const pf = parseFloat((pe * eer).toFixed(1)), pr = Math.round(pf + pe);
        return {
          statement: `Hugo étudie un groupe froid installé ${lieu.t}. ${lieu.r}<br/><br/>À pleine puissance, le groupe absorbe ${pe} kW électriques et son EER est de ${nb(eer, 1)}. On admet que toute l'électricité absorbée se retrouve dans la chaleur rejetée.<br/><br/><strong>Quelle puissance de chaleur le groupe rejette-t-il, en kW, arrondie à l'unité ?</strong>`,
          answer: pr, tolerance: 1, unit: 'kW',
          pieges: [pf, pf - pe, pe + pe / eer],
          hint: 'Trouve d\'abord le froid produit avec l\'EER. La chaleur rejetée réunit ensuite la chaleur prise au local et l\'électricité consommée.',
          solution: [
            `Puissance frigorifique :$$\\begin{aligned} P_{\\text{f}} &= EER \\times P_{\\text{él}} \\\\[4pt] P_{\\text{f}} &= ${fr(eer, 1)} \\times ${pe} = ${fr(pf, 1)}\\ \\text{kW} \\end{aligned}$$`,
            `Puissance rejetée :$$\\begin{aligned} P_{\\text{rejet}} &= P_{\\text{f}} + P_{\\text{él}} \\\\[4pt] P_{\\text{rejet}} &= ${fr(pf, 1)} + ${pe} = ${fr(pf + pe, 1)}\\ \\text{kW} \\end{aligned}$$soit ${pr} kW à l'unité.`
          ]
        };
      }
    },
    {
      titre: 'Pompes à chaleur sur boucle d\'eau dans un magasin',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2021',
      enonce: 'Un grand magasin est équipé de pompes à chaleur réversibles reliées à une boucle d\'eau. En hiver, la chaufferie maintient la boucle à 22 °C. En été, un aéroréfrigérant la limite à 38 °C. En mi-saison, sa température évolue librement entre ces deux valeurs.<br/><br/>Un matin d\'avril, la façade sud demande 12 kW de froid ; ses machines ont un EER de 4. La façade nord demande 14 kW de chaud ; ses machines ont un COP de 4.<br/><br/><strong>1. Pourquoi peut-on avoir besoin de chaud et de froid en même temps ?<br/>2. Quelle puissance la façade sud rejette-t-elle dans la boucle, et quelle puissance la façade nord y prend-elle ?<br/>3. La température de la boucle monte-t-elle ou descend-elle ? Pourquoi la mi-saison est-elle la meilleure période pour ce système ?</strong>',
      correction: [
        '<strong>1.</strong> Les façades ne reçoivent pas le soleil de la même façon ni aux mêmes heures. Les occupants, l\'éclairage et les machines apportent aussi de la chaleur, différente d\'une zone à l\'autre.',
        '<strong>2.</strong> Façade sud, en froid. Électricité absorbée :$$\\dfrac{12}{4} = 3\\ \\text{kW}$$Chaleur rejetée dans la boucle :$$12 + 3 = 15\\ \\text{kW}$$Façade nord, en chaud. Électricité absorbée :$$\\dfrac{14}{4} = 3{,}5\\ \\text{kW}$$Chaleur prise dans la boucle :$$14 - 3{,}5 = 10{,}5\\ \\text{kW}$$',
        '<strong>3.</strong> La boucle reçoit plus qu\'elle ne donne :$$15 - 10{,}5 = 4{,}5\\ \\text{kW}$$Sa température monte lentement.<br/><br/>En mi-saison, les échanges entre zones couvrent une grande partie des besoins. Tant que la boucle reste entre 22 °C et 38 °C, ni la chaufferie ni l\'aéroréfrigérant ne fonctionnent.'
      ]
    },
    {
      titre: 'Choisir un groupe d\'eau glacée pour un musée',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2024',
      enonce: 'Un musée doit remplacer son groupe d\'eau glacée. Deux machines couvrent le besoin de froid.<br/><br/>Le groupe A coûte 107 700 €, avec un ESEER de 4,28. Son fluide frigorigène représente 135,7 tonnes équivalent CO₂. Le groupe B coûte 109 500 €, avec un ESEER de 4,40. Son fluide représente 74,4 tonnes équivalent CO₂.<br/><br/>On estime le besoin de froid à 200 000 kWh par an et le prix de l\'électricité à 0,18 € par kWh.<br/><br/><strong>1. Que mesure l\'ESEER, et pourquoi le préférer à l\'EER ici ?<br/>2. Calcule la consommation annuelle de chaque groupe, puis l\'économie annuelle du groupe B.<br/>3. Quel groupe conseilles-tu ? Donne deux arguments.</strong>',
      correction: [
        '<strong>1.</strong> L\'ESEER est une efficacité moyenne sur une saison, calculée à plusieurs taux de charge. Le groupe du musée fonctionne toute l\'année à charge variable : l\'EER, mesuré à pleine puissance, décrirait mal sa consommation.',
        '<strong>2.</strong> Groupe A :$$\\dfrac{200\\,000}{4{,}28} = 46\\,729\\ \\text{kWh}$$Groupe B :$$\\dfrac{200\\,000}{4{,}40} = 45\\,455\\ \\text{kWh}$$Économie annuelle du groupe B :$$\\begin{aligned} 46\\,729 - 45\\,455 &= 1274\\ \\text{kWh} \\\\[4pt] 1274 \\times 0{,}18 &= 229\\ \\text{€} \\end{aligned}$$',
        '<strong>3.</strong> Le groupe B est le meilleur choix. Il coûte 1 800 € de plus, un écart compensé en un peu moins de huit ans par l\'électricité économisée.<br/><br/>Son fluide aurait aussi un effet sur le climat presque deux fois plus faible en cas de fuite. C\'est l\'argument le plus fort ici.'
      ]
    }
  ],

  probleme: {
    context: 'Un immeuble de bureaux a besoin de 45 kW de froid. Le besoin sur la saison est estimé à 40 500 kWh.<br/><br/><strong>Solution 1.</strong> Un groupe d\'eau glacée 7 °C / 12 °C et des ventilo-convecteurs : EER de 3, SEER de 4,5. Les pompes d\'eau glacée absorbent 0,6 kW pendant 1 500 h.<br/><br/><strong>Solution 2.</strong> Un DRV : EER de 3,2, SEER de 6. Il coûte 4 500 € de plus à l\'achat. Il contient plus de fluide frigorigène, et ce fluide circule dans tout le bâtiment.<br/><br/>Le prix de l\'électricité est de 0,20 € par kWh.',
    tasks: [
      'Calculer la puissance électrique absorbée par chaque solution à pleine puissance, sans les pompes.',
      'Calculer le débit d\'eau glacée de la solution 1.',
      'Calculer la consommation électrique de chaque solution sur la saison, pompes comprises.',
      'Calculer l\'économie annuelle du DRV et le temps de retour du surcoût. Conclure en citant un avantage de la solution 1.'
    ],
    solutions: [
      'Solution 1 :$$P_{\\text{él}} = \\dfrac{45}{3} = 15\\ \\text{kW}$$Solution 2 :$$P_{\\text{él}} = \\dfrac{45}{3{,}2} = 14{,}1\\ \\text{kW}$$',
      'Débit d\'eau glacée :$$q_v = \\dfrac{45}{1{,}16 \\times (12 - 7)} = 7{,}8\\ \\text{m}^3\\text{/h}$$',
      'Solution 1, groupe puis pompes :$$\\begin{aligned} \\dfrac{40\\,500}{4{,}5} &= 9000\\ \\text{kWh} \\\\[8pt] 0{,}6 \\times 1500 &= 900\\ \\text{kWh} \\\\[4pt] 9000 + 900 &= 9900\\ \\text{kWh} \\end{aligned}$$Solution 2 :$$\\dfrac{40\\,500}{6} = 6750\\ \\text{kWh}$$',
      'Économie annuelle du DRV :$$\\begin{aligned} 9900 - 6750 &= 3150\\ \\text{kWh} \\\\[4pt] 3150 \\times 0{,}20 &= 630\\ \\text{€} \\end{aligned}$$Temps de retour :$$\\dfrac{4500}{630} = 7{,}1\\ \\text{ans}$$La solution 1 garde le fluide frigorigène dans le groupe. Une fuite est donc plus facile à localiser, et elle ne concerne pas les bureaux.'
    ],
    finalAnswer: 'À pleine puissance, les deux solutions se valent presque. Sur la saison, le DRV économise 3 150 kWh, soit 630 € par an, et son surcoût est remboursé en un peu plus de 7 ans. L\'eau glacée reste intéressante si l\'on veut limiter la quantité de fluide frigorigène dans les bureaux.'
  }
});
