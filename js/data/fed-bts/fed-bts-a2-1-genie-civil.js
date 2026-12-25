/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-a2-1-genie-civil.js
   Génie climatique : génie civil, structure et architecture
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-a2-1-genie-civil',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Génie civil, structure et architecture',
  subtitle: 'Vocabulaire du bâtiment et passage des réseaux',
  keywords: ['Gros œuvre', 'Second œuvre', 'Structure porteuse', 'Gaine technique', 'Plénum', 'Réservation', 'Charge d\'exploitation'],

  cours: {
    intro: 'Sur le chantier d\'un plateau de bureaux, une gaine de ventilation arrive droit sur une poutre en béton. Le monteur propose de percer la poutre. Le conducteur de travaux arrête tout.<br/><br/>Avant de tracer un réseau, le technicien doit savoir lire le bâtiment : ce qui porte, ce qui ne porte pas, et la place qui reste pour les tubes et les gaines.',
    principe: 'Un bâtiment se compose de deux familles d\'éléments.<br/><br/><strong>Le gros œuvre</strong> fait tenir le bâtiment. Les charges descendent des planchers vers les poutres, puis vers les poteaux ou les murs porteurs, et enfin vers les fondations et le sol. Percer un de ces éléments peut l\'affaiblir : il faut l\'accord écrit du bureau d\'études structure.<br/><br/><strong>Le second œuvre</strong> rend le bâtiment utilisable : cloisons, faux plafonds, menuiseries intérieures, revêtements. Il ne porte pas le bâtiment et s\'adapte plus facilement.<br/><br/><strong>Deux contraintes pour les réseaux.</strong> La première est la place : les gaines horizontales passent dans le plénum, sous les poutres. La seconde est le poids : une centrale d\'air en terrasse ou un ballon plein d\'eau ajoute une charge que le plancher doit pouvoir supporter.',
    diagram: {
      title: 'Une gaine sous une poutre',
      svg: `
        <svg viewBox="0 0 360 240" role="img" aria-labelledby="gc-t gc-d">
          <title id="gc-t">Coupe d'un plénum avec une poutre et une gaine</title>
          <desc id="gc-d">En haut, la dalle. Une poutre descend sous la dalle. Une gaine horizontale passe sous la poutre. En bas, le faux plafond. Trois cotes verticales : la hauteur du plénum, entre la dalle et le faux plafond ; la hauteur de la poutre ; la hauteur libre sous la poutre.</desc>
          <path class="trait" d="M20 30H300M20 54H130M180 54H300M130 54V124H180V54"/>
          <path class="trait-doux" d="M20 150H300M20 186H300"/>
          <path class="trait" d="M20 208H300"/>
          <path class="axe" d="M318 54V208M313.500 61L318 54L322.500 61M313.500 201L318 208L322.500 201"/>
          <path class="axe" d="M106 54V124M101.500 61L106 54L110.500 61M101.500 117L106 124L110.500 117"/>
          <path class="axe" d="M212 124V208M207.500 131L212 124L216.500 131M207.500 201L212 208L216.500 201"/>
          <path class="pointille" d="M180 124H222"/>
          <text class="texte" x="24" y="47" font-size="13">Dalle</text>
          <text class="texte" x="155" y="94" font-size="13" text-anchor="middle">Poutre</text>
          <text class="texte" x="28" y="173" font-size="13">Gaine de ventilation</text>
          <text class="texte" x="24" y="228" font-size="13">Faux plafond</text>
          <text class="accent" x="98" y="94" font-size="13" text-anchor="end">h poutre</text>
          <text class="accent" x="222" y="141" font-size="13">h libre</text>
          <text class="accent" x="354" y="228" font-size="13" text-anchor="end">h plénum</text>
        </svg>`,
      caption: 'La place disponible se mesure sous la poutre, et non sous la dalle.'
    },
    definitions: [
      { term: 'Gros œuvre', def: 'Éléments qui assurent la solidité du bâtiment : fondations, poteaux, poutres, dalles, murs porteurs, charpente.' },
      { term: 'Second œuvre', def: 'Éléments d\'aménagement et de finition qui ne portent pas le bâtiment : cloisons, faux plafonds, menuiseries intérieures, revêtements.' },
      { term: 'Plénum', def: 'Espace entre le dessous de la dalle et le faux plafond. Les gaines et les tubes horizontaux y passent.' },
      { term: 'Gaine technique', def: 'Conduit vertical, fermé par des parois, qui regroupe les réseaux d\'un étage à l\'autre.' },
      { term: 'Trémie', def: 'Ouverture dans un plancher. Elle laisse passer un escalier, une gaine technique ou un réseau.' },
      { term: 'Réservation', def: 'Ouverture prévue avant de couler le béton, sur un plan transmis au gros œuvre. Elle évite de percer après coup.' },
      { term: 'Charge d\'exploitation', def: 'Poids que le plancher doit supporter en plus du sien : personnes, meubles, équipements. Elle se donne en kg/m² ou en kN/m².' }
    ],
    formulas: [
      { tex: 'h_{\\text{plénum}} = h_{\\text{dalle}} - h_{\\text{plafond}}', legende: '$h_{\\text{dalle}}$ : hauteur entre le sol et le dessous de la dalle<br/>$h_{\\text{plafond}}$ : hauteur entre le sol et le faux plafond' },
      { tex: 'h_{\\text{libre}} = h_{\\text{plénum}} - h_{\\text{poutre}} - h_{\\text{marge}}', legende: '$h_{\\text{poutre}}$ : hauteur de la poutre sous la dalle<br/>$h_{\\text{marge}}$ : place gardée pour la pose et les suspentes<br/>Le réseau passe si $h_{\\text{libre}}$ est au moins égale à sa hauteur, isolant compris.' },
      { tex: '\\text{charge} = \\dfrac{m_{\\text{vide}} + m_{\\text{eau}}}{S}', legende: 'charge en kg/m²<br/>$m_{\\text{vide}}$ : masse de l\'appareil vide (kg) ; $m_{\\text{eau}}$ : masse de l\'eau contenue (kg)<br/>$S$ : surface sur laquelle le poids est réparti (m²)<br/>1 kN/m² correspond à environ 102 kg/m²' }
    ],
    method: {
      title: 'Vérifier qu\'un réseau passe dans un plénum',
      steps: [
        'Calculer la hauteur du plénum, entre le dessous de la dalle et le faux plafond.',
        'Repérer les poutres sur le trajet du réseau et relever leur hauteur sous la dalle.',
        'Retirer la hauteur de la poutre la plus basse et la marge de pose : on obtient la hauteur libre.',
        'Calculer la hauteur totale du réseau : son diamètre plus deux fois l\'épaisseur d\'isolant.',
        'Comparer. Si le réseau ne passe pas, changer de trajet, choisir une gaine plate ou demander une réservation au bureau d\'études structure.'
      ]
    },
    example: {
      statement: 'Dans un magasin, le dessous de la dalle est à 3,20 m du sol et le faux plafond à 2,70 m. Une poutre descend de 25 cm sous la dalle. On garde 5 cm pour la pose. Une gaine de 160 mm de diamètre, entourée de 25 mm d\'isolant, doit passer sous la poutre.<br/><br/>La gaine passe-t-elle ?',
      steps: [
        'Hauteur du plénum :$$h_{\\text{plénum}} = 3{,}20 - 2{,}70 = 0{,}50\\ \\text{m} = 50\\ \\text{cm}$$',
        'Hauteur libre sous la poutre :$$h_{\\text{libre}} = 50 - 25 - 5 = 20\\ \\text{cm} = 200\\ \\text{mm}$$',
        'Hauteur de la gaine avec son isolant, présent au-dessus et au-dessous :$$160 + 2 \\times 25 = 210\\ \\text{mm}$$'
      ],
      answer: 'La gaine isolée mesure 210 mm pour 200 mm libres : elle ne passe pas, à 10 mm près. Sans compter l\'isolant, on aurait cru le contraire. Une gaine rectangulaire moins haute est une solution.'
    },
    piege: '<strong>Comparer la gaine à la hauteur du plénum, sans retirer la poutre.</strong> Le plénum de l\'exemple mesure 50 cm, mais il ne reste que 20 cm sous la poutre.<br/><br/>La hauteur utile se mesure sous l\'obstacle le plus bas du trajet. Pense aussi à l\'isolant, qui compte deux fois : au-dessus et au-dessous de la gaine.',
    recap: [
      'Le gros œuvre porte le bâtiment ; le second œuvre l\'aménage.',
      'On ne perce jamais une poutre, un poteau, une dalle ou un mur porteur sans l\'accord du bureau d\'études structure.',
      'Les réseaux horizontaux passent dans le plénum, les réseaux verticaux dans les gaines techniques.',
      'La hauteur libre se calcule sous la poutre, marge de pose déduite.',
      'Un équipement se compte plein d\'eau quand on vérifie la charge sur un plancher.'
    ]
  },

  quiz: [
    {
      q: 'Parmi ces éléments, lequel appartient au gros œuvre ?',
      options: ['Une cloison en plaques de plâtre', 'Un faux plafond suspendu', 'Un poteau en béton armé', 'Une porte intérieure'],
      answer: 2,
      correction: 'Le poteau transmet les charges vers les fondations : il fait tenir le bâtiment. Les trois autres éléments aménagent les locaux et peuvent être déplacés sans danger pour la structure.'
    },
    {
      q: 'Quel est le chemin normal des charges dans un bâtiment à poteaux et poutres ?',
      options: [
        'Plancher, poutres, poteaux, fondations',
        'Poteaux, plancher, poutres, fondations',
        'Plancher, cloisons, poteaux, fondations',
        'Poutres, plancher, fondations, poteaux'
      ],
      answer: 0,
      correction: 'Le plancher s\'appuie sur les poutres, qui s\'appuient sur les poteaux, qui s\'appuient sur les fondations. Les cloisons ne portent rien : elles ne font pas partie de ce chemin.'
    },
    {
      q: 'Une gaine doit traverser une poutre en béton armé. Que fait le technicien ?',
      options: [
        'Il perce au milieu de la poutre, là où elle est la plus épaisse',
        'Il perce un trou plus petit et réduit le diamètre de la gaine',
        'Il demande l\'accord de l\'architecte puis fait percer la poutre',
        'Il demande l\'étude du percement au bureau d\'études structure'
      ],
      answer: 3,
      correction: 'Un trou peut couper des armatures et affaiblir la poutre. Seul le bureau d\'études structure peut dire si le percement est possible, où et de quel diamètre. Même un petit trou demande cet accord.'
    },
    {
      q: 'Quelle est la différence entre une réservation et un carottage ?',
      options: [
        'La réservation est ronde, le carottage est rectangulaire',
        'La réservation est prévue avant le coulage, le carottage est percé après',
        'La réservation concerne les murs, le carottage concerne les planchers',
        'La réservation est faite par le plombier, le carottage par le maçon'
      ],
      answer: 1,
      correction: 'La réservation est laissée vide au moment de couler le béton : les armatures sont placées autour. Le carottage perce le béton déjà dur et peut couper ces armatures. La forme et le métier ne font pas la différence.'
    },
    {
      q: 'Le dessous de la dalle est à 3,30 m du sol, le faux plafond à 2,70 m. Une poutre descend de 30 cm sous la dalle. On garde 5 cm de marge. Quelle hauteur reste-t-il pour une gaine sous la poutre ?',
      options: ['25 cm', '30 cm', '55 cm', '60 cm'],
      answer: 0,
      correction: 'Le plénum mesure 60 cm :$$h_{\\text{libre}} = 60 - 30 - 5 = 25\\ \\text{cm}$$La valeur 55 cm oublie la poutre, et 30 cm oublie la marge de pose.'
    },
    {
      q: 'Une gaine de 200 mm de diamètre reçoit 25 mm d\'isolant tout autour. Quelle hauteur occupe-t-elle dans le plénum ?',
      options: ['200 mm', '225 mm', '250 mm', '300 mm'],
      answer: 2,
      correction: 'L\'isolant se trouve au-dessus et au-dessous de la gaine :$$200 + 2 \\times 25 = 250\\ \\text{mm}$$La valeur 225 mm ne compte l\'isolant que d\'un seul côté.'
    },
    {
      q: 'Quel est le rôle principal d\'une gaine technique dans un immeuble ?',
      options: [
        'Souffler l\'air neuf dans les logements de chaque étage',
        'Regrouper les réseaux verticaux d\'un étage à l\'autre',
        'Porter les charges des planchers jusqu\'aux fondations',
        'Cacher les réseaux horizontaux au-dessus des bureaux'
      ],
      answer: 1,
      correction: 'La gaine technique est un conduit de la construction, où passent les colonnes d\'eau, d\'électricité et de ventilation. Il ne faut pas la confondre avec une gaine de ventilation. Les réseaux horizontaux, eux, passent dans le plénum.'
    },
    {
      q: 'On installe un ballon tampon de 1 000 L, de 200 kg à vide, dans un local technique en étage. Quelle masse faut-il donner au bureau d\'études structure ?',
      options: [
        '200 kg, la masse livrée sur le chantier',
        '600 kg, car le ballon n\'est jamais plein',
        '1 000 kg, la masse de l\'eau contenue',
        '1 200 kg, la masse du ballon rempli'
      ],
      answer: 3,
      correction: 'En service, le plancher porte le ballon et son eau. Un litre d\'eau pèse 1 kg :$$200 + 1000 = 1200\\ \\text{kg}$$Donner la masse à vide conduirait à sous-estimer six fois la charge.'
    },
    {
      q: 'Pourquoi transmettre les réservations au gros œuvre dès les études ?',
      options: [
        'Le béton coulé sans ouverture coûte cher à percer ensuite',
        'Les gaines doivent être posées avant les fondations',
        'Le gros œuvre fournit les gaines et les tuyauteries',
        'Les cloisons ne peuvent plus être déplacées après la pose'
      ],
      answer: 0,
      correction: 'Une ouverture oubliée impose une étude, un carottage et parfois un changement de trajet, alors que le chantier attend. Les réseaux, eux, se posent bien après les fondations.'
    }
  ],

  exercices: [
    {
      titre: 'Hauteur libre sous une poutre',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un cabinet médical', d: [300, 330], f: [250, 260] },
          { t: 'd\'une boutique de vêtements', d: [320, 360], f: [270, 290] },
          { t: 'du hall d\'un hôtel', d: [340, 380], f: [280, 300] }
        ]);
        let hd, hf, hp, m, pl, r;
        do { hd = rand(lieu.d[0], lieu.d[1]); hf = 5 * rand(lieu.f[0] / 5, lieu.f[1] / 5); hp = 5 * rand(4, 9); m = rand(3, 6); pl = hd - hf; r = pl - hp - m; } while (r < 10 || r > 35);
        return {
          statement: `Clara trace la gaine de ventilation ${lieu.t}. Le dessous de la dalle est à ${nb(hd / 100, 2)} m du sol et le faux plafond sera posé à ${nb(hf / 100, 2)} m. Sur le trajet, une poutre en béton descend de ${hp} cm sous la dalle. L'équipe de pose demande une marge de ${m} cm.<br/><br/>Avant de choisir la gaine, Clara cherche la place disponible sous la poutre.<br/><br/><strong>Quelle est la hauteur libre pour la gaine, en cm ?</strong>`,
          answer: r, tolerance: 0.5, unit: 'cm',
          pieges: [pl - m, pl - hp, pl, r / 100],
          hint: 'Calcule d\'abord la hauteur entre le faux plafond et la dalle, en centimètres. Retire ensuite tout ce qui ne peut pas servir à la gaine.',
          solution: [
            `Hauteur du plénum :$$${fr(hd / 100, 2)} - ${fr(hf / 100, 2)} = ${fr(pl / 100, 2)}\\ \\text{m} = ${pl}\\ \\text{cm}$$`,
            `Hauteur libre sous la poutre :$$h_{\\text{libre}} = ${pl} - ${hp} - ${m} = ${r}\\ \\text{cm}$$`
          ]
        };
      }
    },
    {
      titre: 'Pente d\'une évacuation en plafond',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Dans une salle de réunion, un climatiseur de plafond évacue ses condensats par un tube', D: [25, 32, 40], p: [1, 1.5], L: [6, 14] },
          { t: 'Dans un immeuble en rénovation, les eaux usées d\'une cuisine passent en plafond du logement du dessous dans un tube', D: [40, 50], p: [1.5, 2, 2.5], L: [3, 8] }
        ]);
        const D = pick(cas.D), p = pick(cas.p), L = rand(cas.L[0], cas.L[1]);
        const pente = parseFloat((p * L).toFixed(1)), h = parseFloat((pente + D / 10).toFixed(1));
        return {
          statement: `${cas.t} de ${D} mm de diamètre extérieur. L'eau s'écoule par gravité : le cahier des charges impose une pente de ${nb(p, 1)} cm par mètre. Le tube mesure ${L} m jusqu'à la colonne d'évacuation.<br/><br/>Au départ, le tube est collé sous la dalle. Il faut savoir jusqu'où il descend à l'arrivée.<br/><br/><strong>Quelle hauteur de plénum faut-il prévoir pour ce tube, en cm, arrondie au dixième ?</strong>`,
          answer: h, tolerance: 0.2, unit: 'cm',
          pieges: [pente, pente + D, D / 10],
          hint: 'Le tube descend un peu à chaque mètre. À l\'arrivée, il faut aussi loger son diamètre.',
          solution: [
            `Descente du tube entre le départ et l'arrivée :$$${fr(p, 1)} \\times ${L} = ${fr(pente, 1)}\\ \\text{cm}$$`,
            `Le tube occupe aussi son propre diamètre :$$${D}\\ \\text{mm} = ${fr(D / 10, 1)}\\ \\text{cm}$$`,
            `Hauteur à prévoir :$$${fr(pente, 1)} + ${fr(D / 10, 1)} = ${fr(h, 1)}\\ \\text{cm}$$`
          ]
        };
      }
    },
    {
      titre: 'Charge d\'un ballon sur un plancher',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Un ballon tampon de chauffage est prévu dans un local technique au premier étage d\'un collège', m: [12, 22], V: [500, 750, 800, 1000] },
          { t: 'Un ballon d\'eau chaude sanitaire est prévu en terrasse d\'un petit hôtel', m: [18, 35], V: [750, 1000, 1500] }
        ]);
        const m = 10 * rand(cas.m[0], cas.m[1]), V = pick(cas.V), l = randFloat(1.4, 1.8, 1), L = randFloat(2, 2.8, 1);
        const S = parseFloat((l * L).toFixed(2)), q = Math.round((m + V) / S);
        return {
          statement: `${cas.t}. Vide, il pèse ${m} kg. Il contient ${nb(V)} L d'eau. Un socle de ${nb(L, 1)} m sur ${nb(l, 1)} m répartit son poids sur le plancher.<br/><br/>Le bureau d'études structure demande la charge en service pour la comparer à ce que le plancher peut porter. Le poids du socle est compté à part. On prend 1 kg pour 1 L d'eau.<br/><br/><strong>Quelle est la charge due au ballon plein, en kg/m², arrondie à l'unité ?</strong>`,
          answer: q, tolerance: Math.max(1, Math.round(q * 0.008)), unit: 'kg/m²',
          pieges: [m / S, V / S, m + V, (m + V) * S],
          hint: 'En service, le plancher porte l\'appareil et son eau. Il reste à répartir cette masse sur la surface du socle.',
          solution: [
            `Masse du ballon plein :$$${m} + ${V} = ${m + V}\\ \\text{kg}$$`,
            `Surface du socle :$$S = ${fr(L, 1)} \\times ${fr(l, 1)} = ${fr(S, 2)}\\ \\text{m}^2$$`,
            `Charge sur le plancher :$$\\dfrac{${m + V}}{${fr(S, 2)}} = ${q}\\ \\text{kg/m}^2$$`
          ]
        };
      }
    },
    {
      titre: 'Lire la composition d\'un mur',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2025',
      enonce: 'Dans un centre aquatique, une gaine d\'air neuf doit traverser le mur extérieur des sanitaires publics. Le plan donne le détail du mur, de l\'intérieur vers l\'extérieur : plaque de plâtre 13 mm, voile de béton 20 cm, isolant 14 cm, lame d\'air 4 cm, bardage en tôle d\'acier laquée 2 cm.<br/><br/><strong>1. Quel élément porte le bâtiment ? Lequel est une finition intérieure ?<br/>2. Quelle est l\'épaisseur totale du mur à traverser ?<br/>3. À qui faut-il demander le passage de la gaine, et à quel moment ?</strong>',
      correction: [
        '<strong>1.</strong> Le voile de béton est un mur porteur : il appartient au gros œuvre.<br/><br/>La plaque de plâtre est une finition intérieure : elle appartient au second œuvre. L\'isolant limite les pertes de chaleur et le bardage protège l\'ensemble de la pluie.',
        '<strong>2.</strong> On met toutes les épaisseurs en centimètres :$$1{,}3 + 20 + 14 + 4 + 2 = 41{,}3\\ \\text{cm}$$Le manchon qui traverse le mur doit donc mesurer au moins 41,3 cm.',
        '<strong>3.</strong> La gaine traverse un voile porteur. Il faut demander une réservation au bureau d\'études structure, qui la fait figurer sur les plans du gros œuvre.<br/><br/>La demande se fait pendant les études, avant de couler le béton. Après, il faudrait un carottage, donc une nouvelle vérification.'
      ]
    },
    {
      titre: 'Accrocher une isolation sur une façade',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2026',
      enonce: 'Un immeuble de bureaux est rénové par l\'extérieur. On accroche à la façade en béton des panneaux à ossature en bois, remplis de 220 mm de ouate de cellulose et couverts de 60 mm de fibre de bois. La façade mesure 1 366 m².<br/><br/>On prend 50 kg/m³ pour la ouate de cellulose et 100 kg/m³ pour la fibre de bois.<br/><br/><strong>1. Calcule la masse d\'isolant par mètre carré de façade.<br/>2. Calcule la masse totale d\'isolant, en tonnes.<br/>3. Pourquoi des renforts de la structure existante sont-ils prévus ?</strong>',
      correction: [
        '<strong>1.</strong> Pour 1 m² de façade, le volume d\'isolant est égal à son épaisseur en mètres :$$\\begin{aligned} m_{\\text{ouate}} &= 0{,}220 \\times 50 = 11\\ \\text{kg/m}^2 \\\\[8pt] m_{\\text{fibre}} &= 0{,}060 \\times 100 = 6\\ \\text{kg/m}^2 \\\\[8pt] m &= 11 + 6 = 17\\ \\text{kg/m}^2 \\end{aligned}$$',
        '<strong>2.</strong> Masse totale d\'isolant :$$17 \\times 1366 = 23222\\ \\text{kg}$$Cela représente environ 23 tonnes, sans compter l\'ossature en bois ni le bardage.',
        '<strong>3.</strong> Cette masse n\'existait pas quand le bâtiment a été calculé. Elle est accrochée à la structure en béton existante, qui doit la porter et résister aussi au vent sur les panneaux.<br/><br/>Le bureau d\'études structure vérifie donc les points d\'accrochage et fait renforcer ceux qui ne suffisent pas.'
      ]
    }
  ],

  probleme: {
    context: 'Dans un plateau de bureaux, le dessous de la dalle est à 3,40 m du sol et le faux plafond à 2,80 m. Une poutre en béton descend de 35 cm sous la dalle. L\'équipe de pose demande 4 cm de marge.<br/><br/>Une gaine ronde de 180 mm de diamètre doit passer sous la poutre avec 500 m³/h d\'air. Pendant l\'étude, le client demande de l\'entourer de 25 mm d\'isolant. Le fournisseur propose une gaine rectangulaire de 300 mm de large et 100 mm de haut, à isoler de la même façon.',
    tasks: [
      'Calculer la hauteur du plénum, puis la hauteur libre sous la poutre.',
      'Dire si la gaine ronde passe sans isolant, puis avec isolant.',
      'Vérifier que la gaine rectangulaire isolée passe.',
      'Comparer les sections des deux gaines, puis la vitesse de l\'air dans chacune.',
      'Rédiger la conclusion pour le client.'
    ],
    solutions: [
      'Hauteur du plénum :$$3{,}40 - 2{,}80 = 0{,}60\\ \\text{m} = 60\\ \\text{cm}$$Hauteur libre sous la poutre :$$60 - 35 - 4 = 21\\ \\text{cm} = 210\\ \\text{mm}$$',
      'Sans isolant, la gaine mesure 180 mm : elle passe, avec 30 mm de reste.<br/><br/>Avec isolant :$$180 + 2 \\times 25 = 230\\ \\text{mm}$$Elle dépasse les 210 mm libres : elle ne passe plus.',
      'Hauteur de la gaine rectangulaire isolée :$$100 + 2 \\times 25 = 150\\ \\text{mm}$$Elle passe, avec 60 mm de reste.',
      'Section de la gaine ronde :$$\\dfrac{\\pi \\times 0{,}180^2}{4} = 0{,}0254\\ \\text{m}^2$$Section de la gaine rectangulaire :$$0{,}300 \\times 0{,}100 = 0{,}0300\\ \\text{m}^2$$Le débit vaut 500 m³/h, soit 0,139 m³/s :$$\\begin{aligned} v_{\\text{ronde}} &= \\dfrac{0{,}139}{0{,}0254} = 5{,}5\\ \\text{m/s} \\\\[8pt] v_{\\text{rect}} &= \\dfrac{0{,}139}{0{,}0300} = 4{,}6\\ \\text{m/s} \\end{aligned}$$',
      'La gaine rectangulaire respecte la hauteur libre et l\'air y circule un peu moins vite. Sa forme plate frotte davantage l\'air qu\'une gaine ronde de même section : il reste à vérifier sa perte de charge.'
    ],
    finalAnswer: 'Il reste 210 mm sous la poutre. La gaine ronde isolée, de 230 mm, ne passe pas. La gaine rectangulaire isolée, de 150 mm, passe sans toucher à la structure ni au faux plafond.'
  }
});
