/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-a5-thermodynamique-appliquee.js
   Génie climatique : diagramme enthalpique et cycle frigorifique
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-a5-thermodynamique-appliquee',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Diagramme enthalpique et cycle frigorifique',
  subtitle: 'Lire un cycle, calculer les puissances et le COP',
  keywords: ['Diagramme enthalpique', 'Cycle frigorifique', 'Pompe à chaleur', 'COP', 'Surchauffe', 'Sous-refroidissement', 'Fluide frigorigène'],

  cours: {
    intro: 'Une pompe à chaleur (PAC) chauffe un bâtiment, un groupe froid refroidit une chambre froide. Les deux machines utilisent le même cycle : un fluide frigorigène circule en boucle dans quatre organes.<br/><br/>À la mise en service, le technicien relève les pressions et les températures du fluide. Il les reporte sur le diagramme enthalpique pour savoir si la machine fonctionne bien et quelle puissance elle fournit.',
    principe: 'Une PAC ne fabrique pas la chaleur : elle la prend à un milieu froid et la rejette dans un milieu plus chaud. Pour cela, elle consomme du travail au compresseur.<br/><br/>Le <strong>diagramme enthalpique</strong> porte l\'enthalpie massique $h$ en abscisse et la pression $p$ en ordonnée. Une courbe en cloche sépare trois zones : le liquide à gauche, la vapeur à droite, le mélange des deux sous la cloche.<br/><br/><strong>1 vers 2, compresseur.</strong> La vapeur reçoit un travail : sa pression, sa température et son enthalpie augmentent.<br/><br/><strong>2 vers 3, condenseur.</strong> À haute pression, le fluide cède de la chaleur. Il se refroidit, se condense, puis sort liquide.<br/><br/><strong>3 vers 4, détendeur.</strong> La pression chute sans échange de chaleur ni de travail. L\'enthalpie ne change pas : le trait est vertical.<br/><br/><strong>4 vers 1, évaporateur.</strong> À basse pression, le fluide absorbe de la chaleur et s\'évapore.<br/><br/>Sur ce diagramme, une énergie échangée par kilogramme de fluide se lit directement : c\'est une longueur horizontale.',
    diagram: {
      title: 'Le cycle sur le diagramme enthalpique',
      svg: `
        <svg viewBox="0 0 360 252" role="img" aria-labelledby="ph-t ph-d">
          <title id="ph-t">Cycle frigorifique sur le diagramme enthalpique</title>
          <desc id="ph-d">En abscisse l'enthalpie massique, en ordonnée la pression. Une courbe en cloche sépare le liquide à gauche et la vapeur à droite. Le cycle passe par quatre points : 1 et 2 dans la vapeur, reliés par le compresseur ; 2 et 3 à haute pression, reliés par le condenseur ; 3 et 4 sur une verticale, le détendeur ; 4 et 1 à basse pression, reliés par l'évaporateur.</desc>
          <path class="axe" d="M20 26V220H350"/>
          <path class="trait-doux" d="M34 212C60 172 88 118 114 90C134 66 152 42 178 42C206 42 220 66 224 90C228 118 226 160 218 212"/>
          <path class="trait" d="M240 180C250 150 260 118 268 90"/>
          <path class="chaud" d="M268 90H95M186 85.500L179 90L186 94.500"/>
          <path class="trait" d="M95 90V180M90.500 129L95 136L99.500 129"/>
          <path class="froid" d="M95 180H240M150 175.500L157 180L150 184.500"/>
          <path class="trait" d="M248.500 139L255.500 133L258 142"/>
          <circle class="point" cx="240" cy="180" r="4"/>
          <circle class="point" cx="268" cy="90" r="4"/>
          <circle class="point" cx="95" cy="90" r="4"/>
          <circle class="point" cx="95" cy="180" r="4"/>
          <text class="texte" x="244" y="198" font-size="13" text-anchor="middle">1</text>
          <text class="texte" x="276" y="86" font-size="13">2</text>
          <text class="texte" x="84" y="86" font-size="13" text-anchor="end">3</text>
          <text class="texte" x="95" y="198" font-size="13" text-anchor="middle">4</text>
          <text class="texte" x="172" y="79" font-size="13" text-anchor="middle">Condenseur</text>
          <text class="texte" x="165" y="199" font-size="13" text-anchor="middle">Évaporateur</text>
          <text class="texte" x="106" y="157" font-size="13">Détendeur</text>
          <text class="texte" x="268" y="142" font-size="13">Compresseur</text>
          <text class="texte-doux" x="168" y="122" font-size="13" text-anchor="middle">liquide + vapeur</text>
          <text class="texte-doux" x="30" y="122" font-size="13">liquide</text>
          <text class="texte-doux" x="296" y="198" font-size="13">vapeur</text>
          <text class="texte-doux" x="26" y="20" font-size="13">Pression p (bar)</text>
          <text class="texte-doux" x="350" y="240" font-size="13" text-anchor="end">Enthalpie massique h (kJ/kg)</text>
        </svg>`,
      caption: 'Allure du cycle, sans échelle. Le point 1 est à droite de la cloche (surchauffe) et le point 3 à sa gauche (sous-refroidissement).'
    },
    definitions: [
      { term: 'Enthalpie massique $h$', def: 'Énergie contenue dans 1 kg de fluide, en kJ/kg. Seules les différences d\'enthalpie comptent : elles donnent les énergies échangées dans chaque organe.' },
      { term: 'Surchauffe', def: 'Écart entre la température de la vapeur à la sortie de l\'évaporateur et la température d\'évaporation. Elle garantit qu\'aucune goutte de liquide n\'entre dans le compresseur.' },
      { term: 'Sous-refroidissement', def: 'Écart entre la température de condensation et la température du liquide à la sortie du condenseur. Il garantit que le détendeur reçoit seulement du liquide.' },
      { term: 'Titre en vapeur $x$', def: 'Part de la masse du fluide qui est à l\'état de vapeur, entre 0 et 1. Après le détendeur, un titre de 0,27 signifie 27 % de vapeur et 73 % de liquide, en masse.' },
      { term: 'COP', def: 'Coefficient de performance : énergie utile divisée par l\'énergie consommée. L\'énergie utile est prise au condenseur pour chauffer, à l\'évaporateur pour refroidir. Pour le froid, on l\'appelle aussi EER.' },
      { term: 'PRP d\'un fluide', def: 'Potentiel de réchauffement planétaire (GWP en anglais). Il compare l\'effet de serre de 1 kg de fluide rejeté à celui de 1 kg de CO₂. L\'ODP, lui, mesure l\'effet sur la couche d\'ozone.' }
    ],
    formulas: [
      { tex: 'P_{\\text{f}} = q_m \\times (h_1 - h_4)', legende: '$P_{\\text{f}}$ : puissance frigorifique, absorbée à l\'évaporateur (kW)<br/>$q_m$ : débit massique de fluide (kg/s)<br/>$h_1$, $h_4$ : enthalpies massiques (kJ/kg)' },
      { tex: 'P_{\\text{comp}} = q_m \\times (h_2 - h_1)', legende: '$P_{\\text{comp}}$ : puissance reçue par le fluide dans le compresseur (kW)' },
      { tex: 'P_{\\text{c}} = q_m \\times (h_2 - h_3)', legende: '$P_{\\text{c}}$ : puissance calorifique, cédée au condenseur (kW)<br/>Bilan du cycle : $P_{\\text{c}} = P_{\\text{f}} + P_{\\text{comp}}$' },
      { tex: '\\text{COP}_{\\text{chaud}} = \\dfrac{h_2 - h_3}{h_2 - h_1}', legende: 'Pour le froid : $\\text{COP}_{\\text{froid}} = \\dfrac{h_1 - h_4}{h_2 - h_1}$<br/>Sur un même cycle : $\\text{COP}_{\\text{chaud}} = \\text{COP}_{\\text{froid}} + 1$' }
    ],
    method: {
      title: 'Exploiter un cycle relevé sur une machine',
      steps: [
        'Tracer les deux horizontales : la pression d\'évaporation et la pression de condensation.',
        'Placer le point 1 (sortie d\'évaporateur) et le point 2 (sortie de compresseur) avec leur pression et leur température.',
        'Placer le point 3 (sortie de condenseur), puis descendre à la verticale jusqu\'à la basse pression pour obtenir le point 4.',
        'Lire les enthalpies en abscisse. Vérifier que $h_4 = h_3$.',
        'Calculer les écarts d\'enthalpie, puis les puissances avec le débit massique. Contrôler le bilan : condenseur = évaporateur + compresseur.'
      ]
    },
    example: {
      statement: 'Une PAC au R410A chauffe une maison. Le débit de fluide est de 0,05 kg/s. Sur le diagramme, on lit $h_1 = 425$, $h_2 = 460$ et $h_3 = 265$, en kJ/kg.<br/><br/>Déterminer les trois puissances, puis le COP de la PAC en chauffage.',
      steps: [
        'La détente se fait à enthalpie constante :$$h_4 = h_3 = 265\\ \\text{kJ/kg}$$',
        'Puissance absorbée à l\'évaporateur :$$\\begin{aligned} P_{\\text{f}} &= q_m \\times (h_1 - h_4) \\\\[4pt] P_{\\text{f}} &= 0{,}05 \\times (425 - 265) \\\\[4pt] P_{\\text{f}} &= 8\\ \\text{kW} \\end{aligned}$$',
        'Puissance reçue au compresseur :$$\\begin{aligned} P_{\\text{comp}} &= 0{,}05 \\times (460 - 425) \\\\[4pt] P_{\\text{comp}} &= 1{,}75\\ \\text{kW} \\end{aligned}$$',
        'Puissance cédée au condenseur :$$\\begin{aligned} P_{\\text{c}} &= 0{,}05 \\times (460 - 265) \\\\[4pt] P_{\\text{c}} &= 9{,}75\\ \\text{kW} \\end{aligned}$$Le bilan est vérifié : 8 + 1,75 = 9,75 kW.',
        'COP en chauffage :$$\\text{COP}_{\\text{chaud}} = \\dfrac{9{,}75}{1{,}75} = 5{,}6$$'
      ],
      answer: 'La PAC prend 8 kW dehors, reçoit 1,75 kW au compresseur et fournit 9,75 kW à la maison. Son COP théorique est de 5,6. Le COP réel est plus faible, à cause des pertes du compresseur et de la consommation des auxiliaires.'
    },
    piege: '<strong>Utiliser le mauvais écart d\'enthalpie pour le COP.</strong> Dans l\'exemple, prendre l\'évaporateur donne 4,6 au lieu de 5,6.<br/><br/>Commence par te demander ce que le client utilise : la chaleur du condenseur pour une PAC en chauffage, celle de l\'évaporateur pour un groupe froid. L\'écart au dénominateur est toujours celui du compresseur.',
    recap: [
      'Le fluide s\'évapore à basse pression et se condense à haute pression.',
      'Dans le détendeur, l\'enthalpie ne change pas : le trait est vertical sur le diagramme.',
      'Une puissance est le produit du débit massique et d\'un écart d\'enthalpie.',
      'La puissance du condenseur est la somme de celles de l\'évaporateur et du compresseur.',
      'La surchauffe protège le compresseur ; le sous-refroidissement alimente correctement le détendeur.'
    ]
  },

  quiz: [
    {
      q: 'Dans quel ordre le fluide frigorigène traverse-t-il les organes, en partant de l\'évaporateur ?',
      options: [
        'Évaporateur, détendeur, condenseur, compresseur',
        'Évaporateur, compresseur, condenseur, détendeur',
        'Évaporateur, condenseur, compresseur, détendeur',
        'Évaporateur, compresseur, détendeur, condenseur'
      ],
      answer: 1,
      correction: 'La vapeur formée à l\'évaporateur est comprimée, puis condensée, puis détendue. L\'ordre qui passe d\'abord par le détendeur décrit la boucle à l\'envers.'
    },
    {
      q: 'Comment se dessine la détente sur le diagramme enthalpique ?',
      options: [
        'Par un trait horizontal, car la pression est constante',
        'Par une courbe qui monte vers la droite de la cloche',
        'Par un trait vertical, car l\'enthalpie est constante',
        'Par un trait qui suit la courbe de saturation du liquide'
      ],
      answer: 2,
      correction: 'Le détendeur n\'échange ni chaleur ni travail : l\'enthalpie reste la même pendant que la pression chute. Les traits horizontaux sont ceux des deux échangeurs.'
    },
    {
      q: 'Sur un cycle, $h_1 = 420$, $h_2 = 455$ et $h_3 = 270$ kJ/kg. Quel est le COP en chauffage ?',
      options: ['5,3', '4,3', '1,2', '13'],
      answer: 0,
      correction: 'L\'énergie utile est celle du condenseur :$$\\dfrac{455 - 270}{455 - 420} = \\dfrac{185}{35} = 5{,}3$$La valeur 4,3 est le COP en froid : elle utilise l\'écart de l\'évaporateur. La valeur 1,2 divise l\'écart du condenseur par celui de l\'évaporateur.'
    },
    {
      q: 'À quoi sert la surchauffe du fluide à la sortie de l\'évaporateur ?',
      options: [
        'À augmenter la pression de condensation du fluide',
        'À alimenter le détendeur avec du liquide seul',
        'À réduire la température de sortie du compresseur',
        'À protéger le compresseur des gouttes de liquide'
      ],
      answer: 3,
      correction: 'Un liquide ne se comprime presque pas : des gouttes peuvent abîmer le compresseur. Alimenter le détendeur en liquide seul est le rôle du sous-refroidissement, à l\'autre bout du cycle.'
    },
    {
      q: 'Un groupe d\'eau glacée absorbe 40 kW à l\'évaporateur et son fluide reçoit 10 kW au compresseur. Quelle puissance cède-t-il au condenseur ?',
      options: ['30 kW', '40 kW', '50 kW', '4 kW'],
      answer: 2,
      correction: 'Le condenseur évacue la chaleur prise à l\'évaporateur et le travail reçu au compresseur : 40 + 10 = 50 kW. Oublier le compresseur conduit à choisir un condenseur trop petit.'
    },
    {
      q: 'Une PAC a un COP de 4. Que signifie cette valeur ?',
      options: [
        'La machine crée 3 kWh de chaleur à partir de rien',
        'Pour 1 kWh consommé, elle fournit 4 kWh de chaleur',
        'Pour 4 kWh consommés, elle fournit 1 kWh de chaleur',
        'Le rendement du moteur du compresseur est de 400 %'
      ],
      answer: 1,
      correction: 'Le COP divise l\'énergie utile par l\'énergie consommée. Les 3 kWh restants ne sont pas créés : ils sont pris à l\'air extérieur, à l\'eau ou au sol.'
    },
    {
      q: 'Après le détendeur, le titre en vapeur du fluide est de 0,3. Dans quel état est-il ?',
      options: [
        'Un mélange avec 30 % de vapeur en masse',
        'Un mélange avec 30 % de liquide en masse',
        'Une vapeur surchauffée de 30 °C environ',
        'Un liquide sous-refroidi de 0,3 °C environ'
      ],
      answer: 0,
      correction: 'Le titre est la part de vapeur dans la masse totale. Une partie du liquide s\'est évaporée pendant la chute de pression, ce qui a refroidi le reste. Il reste donc 70 % de liquide à évaporer.'
    },
    {
      q: 'L\'hiver devient plus froid : la pression d\'évaporation d\'une PAC air/eau baisse, la pression de condensation ne change pas. Que devient le COP ?',
      options: [
        'Il augmente, car le fluide est plus froid à l\'évaporateur',
        'Il diminue, car le compresseur fournit plus de travail',
        'Il reste le même, car la condensation n\'a pas changé',
        'Il augmente, car le compresseur tourne moins longtemps'
      ],
      answer: 1,
      correction: 'L\'écart entre les deux pressions grandit : l\'écart d\'enthalpie du compresseur augmente, et c\'est le dénominateur du COP. Une condensation inchangée ne suffit donc pas à garder le même COP.'
    },
    {
      q: 'Un circuit contient 2 kg d\'un fluide de PRP égal à 675. Quel est l\'effet d\'une fuite totale, en équivalent CO₂ ?',
      options: ['337,5 kg', '675 kg', '1 350 kg', '2 700 kg'],
      answer: 2,
      correction: 'On multiplie la masse de fluide par son PRP : 2 × 675 = 1 350 kg de CO₂. Le résultat 675 kg correspond à 1 kg de fluide seulement.'
    }
  ],

  exercices: [
    {
      titre: 'Puissance frigorifique d\'une machine',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'une chambre froide de restaurant, au R134a', qm: [2, 6], h1: [398, 404], w: [28, 40], h3: [245, 265] },
          { t: 'd\'un groupe d\'eau glacée de bureaux, au R410A', qm: [20, 60], h1: [423, 430], w: [30, 45], h3: [255, 280] },
          { t: 'd\'un climatiseur de magasin, au R32', qm: [2, 7], h1: [518, 525], w: [45, 65], h3: [265, 285] }
        ]);
        const qm = rand(lieu.qm[0], lieu.qm[1]) / 100;
        const h1 = rand(...lieu.h1), h2 = h1 + rand(...lieu.w), h3 = rand(...lieu.h3);
        const p = parseFloat((qm * (h1 - h3)).toFixed(1));
        return {
          statement: `Sarah contrôle le circuit ${lieu.t}. Le débit de fluide est de ${nb(qm, 2)} kg/s. Avec ses relevés, elle trace le cycle et lit trois enthalpies : ${h1} kJ/kg à la sortie de l'évaporateur, ${h2} kJ/kg à la sortie du compresseur et ${h3} kJ/kg à la sortie du condenseur.<br/><br/>Elle veut comparer la puissance frigorifique à celle de la plaque de la machine.<br/><br/><strong>Quelle est la puissance frigorifique, en kW, arrondie au dixième ?</strong>`,
          answer: p, tolerance: Math.max(0.1, 0.01 * p), unit: 'kW',
          pieges: [qm * (h2 - h1), qm * (h2 - h3)],
          hint: 'Il manque l\'enthalpie à l\'entrée de l\'évaporateur. Elle est la même qu\'à la sortie du condenseur, car la détente ne change pas l\'enthalpie.',
          solution: [
            `La détente se fait à enthalpie constante :$$h_4 = h_3 = ${h3}\\ \\text{kJ/kg}$$`,
            `Puissance absorbée à l'évaporateur :$$\\begin{aligned} P_{\\text{f}} &= q_m \\times (h_1 - h_4) \\\\[4pt] P_{\\text{f}} &= ${fr(qm, 2)} \\times (${h1} - ${h3}) \\\\[4pt] P_{\\text{f}} &= ${fr(p, 1)}\\ \\text{kW} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'COP d\'une pompe à chaleur',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'une PAC au R410A qui alimente le plancher chauffant d\'une maison', h1: [423, 430], w: [30, 45], h3: [250, 270] },
          { t: 'une PAC au R32 qui alimente les radiateurs d\'une petite école', h1: [518, 525], w: [55, 75], h3: [275, 295] },
          { t: 'une PAC au R134a qui réchauffe l\'eau d\'une piscine', h1: [398, 404], w: [25, 38], h3: [240, 258] }
        ]);
        const h1 = rand(...lieu.h1), h2 = h1 + rand(...lieu.w), h3 = rand(...lieu.h3);
        const c = parseFloat(((h2 - h3) / (h2 - h1)).toFixed(1));
        return {
          statement: `Yanis met en service ${lieu.t}. Sur le diagramme enthalpique, il lit ${h1} kJ/kg à l'entrée du compresseur, ${h2} kJ/kg à sa sortie et ${h3} kJ/kg à la sortie du condenseur.<br/><br/>Il doit noter le COP théorique du cycle en chauffage dans son rapport.<br/><br/><strong>Quel est ce COP, sans unité, arrondi au dixième ?</strong>`,
          answer: c, tolerance: 0.1, unit: '',
          pieges: [(h1 - h3) / (h2 - h1), (h2 - h3) / (h1 - h3)],
          hint: 'En chauffage, l\'énergie utile est celle que le fluide cède au condenseur. Divise-la par l\'énergie reçue au compresseur.',
          solution: [
            `Énergie cédée au condenseur, pour 1 kg de fluide :$$${h2} - ${h3} = ${h2 - h3}\\ \\text{kJ/kg}$$`,
            `Énergie reçue au compresseur :$$${h2} - ${h1} = ${h2 - h1}\\ \\text{kJ/kg}$$`,
            `COP en chauffage :$$\\text{COP}_{\\text{chaud}} = \\dfrac{${h2 - h3}}{${h2 - h1}} = ${fr(c, 1)}$$`
          ]
        };
      }
    },
    {
      titre: 'Puissance reçue au compresseur',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'une piscine municipale', p: [16, 40] },
          { t: 'd\'un petit immeuble de bureaux', p: [8, 20] },
          { t: 'd\'une résidence étudiante', p: [12, 30] }
        ]);
        const pc = 5 * rand(...lieu.p);
        const h1 = rand(423, 430), h2 = h1 + rand(32, 46), h3 = rand(258, 285);
        const qm = parseFloat((pc / (h2 - h3)).toFixed(3));
        const w = parseFloat((qm * (h2 - h1)).toFixed(1));
        return {
          statement: `La PAC au R410A ${lieu.t} doit fournir ${pc} kW au condenseur. Le bureau d'études a tracé le cycle prévu : l'enthalpie vaut ${h1} kJ/kg à l'entrée du compresseur, ${h2} kJ/kg à sa sortie et ${h3} kJ/kg à la sortie du condenseur.<br/><br/>Pour choisir le compresseur, il faut connaître la puissance qu'il doit donner au fluide.<br/><br/><strong>Quelle est cette puissance, en kW, arrondie au dixième ?</strong>`,
          answer: w, tolerance: Math.max(0.15, 0.02 * w), unit: 'kW',
          pieges: [pc / (h1 - h3) * (h2 - h1), pc * (h1 - h3) / (h2 - h3)],
          hint: 'Procède en deux temps. La puissance du condenseur donne le débit massique de fluide. Ce même débit traverse ensuite le compresseur.',
          solution: [
            `Débit massique de fluide, à partir du condenseur :$$\\begin{aligned} q_m &= \\dfrac{P_{\\text{c}}}{h_2 - h_3} \\\\[8pt] q_m &= \\dfrac{${pc}}{${h2} - ${h3}} = ${fr(qm, 3)}\\ \\text{kg/s} \\end{aligned}$$`,
            `Puissance reçue au compresseur :$$\\begin{aligned} P_{\\text{comp}} &= q_m \\times (h_2 - h_1) \\\\[4pt] P_{\\text{comp}} &= ${fr(qm, 3)} \\times (${h2} - ${h1}) \\\\[4pt] P_{\\text{comp}} &= ${fr(w, 1)}\\ \\text{kW} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Le groupe froid d\'un magasin de meubles',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2021',
      enonce: 'Un magasin de meubles est rafraîchi par un groupe au R407C. Le fluide s\'évapore à 5 bar et se condense à 20 bar. L\'enthalpie vaut 420 kJ/kg à l\'entrée du compresseur, 460 kJ/kg à sa sortie et 260 kJ/kg à l\'entrée de l\'évaporateur. Le débit de fluide est de 4,20 kg/s.<br/><br/>L\'exploitant te demande un bilan simple de la machine.<br/><br/><strong>1. Calcule la puissance frigorifique et la puissance reçue par le fluide au compresseur.<br/>2. Calcule le COP en froid.<br/>3. À l\'entrée de l\'évaporateur, le fluide contient 27 % de vapeur. D\'où vient cette vapeur, alors que le condenseur ne laisse sortir que du liquide ?</strong>',
      correction: [
        '<strong>1.</strong> Puissance frigorifique :$$\\begin{aligned} P_{\\text{f}} &= q_m \\times (h_1 - h_4) \\\\[4pt] P_{\\text{f}} &= 4{,}20 \\times (420 - 260) \\\\[4pt] P_{\\text{f}} &= 672\\ \\text{kW} \\end{aligned}$$Puissance reçue au compresseur :$$\\begin{aligned} P_{\\text{comp}} &= 4{,}20 \\times (460 - 420) \\\\[4pt] P_{\\text{comp}} &= 168\\ \\text{kW} \\end{aligned}$$',
        '<strong>2.</strong> COP en froid :$$\\text{COP}_{\\text{froid}} = \\dfrac{672}{168} = 4$$',
        '<strong>3.</strong> Dans le détendeur, la pression chute de 20 à 5 bar. À cette basse pression, le liquide est trop chaud pour rester entièrement liquide : une partie s\'évapore.<br/><br/>Cette évaporation prend sa chaleur au fluide lui-même, qui se refroidit. Le détendeur est donc aussi l\'endroit où le fluide devient froid.'
      ]
    },
    {
      titre: 'Vérifier le COP annoncé pour un centre aquatique',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2023',
      enonce: 'La PAC d\'un centre aquatique fonctionne au R410A et fournit 89 kW au condenseur. Le fluide s\'évapore à 0 °C. Il entre dans le compresseur à 5 °C, avec une enthalpie de 430 kJ/kg, et en sort à 70 °C, avec 460 kJ/kg. Il quitte le condenseur à 45 °C, avec 275 kJ/kg.<br/><br/>La fiche du constructeur annonce un COP de 5,46. Le responsable technique veut savoir si le cycle est cohérent avec cette fiche.<br/><br/><strong>1. Quelle est la surchauffe ?<br/>2. Calcule le débit massique de fluide, puis la puissance reçue au compresseur.<br/>3. Calcule le COP du cycle et explique l\'écart avec la fiche.</strong>',
      correction: [
        '<strong>1.</strong> La surchauffe est l\'écart entre la sortie de l\'évaporateur et la température d\'évaporation :$$5 - 0 = 5\\ \\text{K}$$',
        '<strong>2.</strong> Débit massique, à partir du condenseur :$$q_m = \\dfrac{89}{460 - 275} = 0{,}48\\ \\text{kg/s}$$Puissance reçue au compresseur :$$\\begin{aligned} P_{\\text{comp}} &= 0{,}48 \\times (460 - 430) \\\\[4pt] P_{\\text{comp}} &= 14{,}4\\ \\text{kW} \\end{aligned}$$',
        '<strong>3.</strong> COP du cycle :$$\\text{COP}_{\\text{chaud}} = \\dfrac{460 - 275}{460 - 430} = 6{,}2$$La fiche annonce moins : 5,46. C\'est normal. Le constructeur compte l\'électricité réellement consommée, avec les pertes du moteur et du compresseur. Le cycle ne compte que l\'énergie reçue par le fluide.'
      ]
    }
  ],

  probleme: {
    context: 'Une PAC air/eau réversible au R410A chauffe un cabinet médical en hiver et le rafraîchit en été. Le technicien a relevé deux cycles.<br/><br/><strong>Hiver</strong> : débit de 0,050 kg/s ; $h_1 = 425$, $h_2 = 475$ et $h_3 = 275$ kJ/kg.<br/><strong>Été</strong> : débit de 0,040 kg/s ; $h_1 = 430$, $h_2 = 480$ et $h_3 = 280$ kJ/kg.<br/><br/>Le cabinet a besoin de 9 kW de chauffage et de 6 kW de rafraîchissement. Le circuit contient 2,5 kg de R410A, dont le PRP est de 2 088.',
    tasks: [
      'En hiver, calculer la puissance fournie au cabinet et le COP en chauffage.',
      'En été, calculer la puissance retirée au cabinet et le COP en froid.',
      'Dire si la machine couvre les besoins dans les deux saisons.',
      'En été, calculer la puissance rejetée dehors, et vérifier ce résultat avec le bilan du cycle.',
      'Calculer l\'équivalent CO₂ de la charge de fluide, en tonnes.'
    ],
    solutions: [
      'En hiver, la puissance utile est celle du condenseur :$$\\begin{aligned} P_{\\text{c}} &= 0{,}050 \\times (475 - 275) \\\\[4pt] P_{\\text{c}} &= 10\\ \\text{kW} \\end{aligned}$$COP en chauffage :$$\\text{COP}_{\\text{chaud}} = \\dfrac{475 - 275}{475 - 425} = 4$$',
      'En été, la puissance utile est celle de l\'évaporateur, avec $h_4 = h_3$ :$$\\begin{aligned} P_{\\text{f}} &= 0{,}040 \\times (430 - 280) \\\\[4pt] P_{\\text{f}} &= 6\\ \\text{kW} \\end{aligned}$$COP en froid :$$\\text{COP}_{\\text{froid}} = \\dfrac{430 - 280}{480 - 430} = 3$$',
      'En hiver, 10 kW dépassent les 9 kW nécessaires. En été, 6 kW couvrent juste le besoin de 6 kW, sans réserve pour une journée plus chaude que prévu.',
      'Puissance rejetée au condenseur :$$\\begin{aligned} P_{\\text{c}} &= 0{,}040 \\times (480 - 280) \\\\[4pt] P_{\\text{c}} &= 8\\ \\text{kW} \\end{aligned}$$Puissance reçue au compresseur :$$P_{\\text{comp}} = 0{,}040 \\times (480 - 430) = 2\\ \\text{kW}$$Le bilan est vérifié : 6 + 2 = 8 kW.',
      'On multiplie la masse de fluide par son PRP :$$2{,}5 \\times 2088 = 5220\\ \\text{kg}$$La charge équivaut à 5,2 t de CO₂. Une fuite a donc un effet important : l\'étanchéité du circuit doit être contrôlée.'
    ],
    finalAnswer: 'La PAC fournit 10 kW en hiver avec un COP de 4, et retire 6 kW en été avec un COP en froid de 3. Elle couvre les besoins, mais sans réserve en été. Sa charge de fluide équivaut à 5,2 t de CO₂.'
  }
});
