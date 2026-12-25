/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b5-4-detendeurs.js
   Génie climatique : détendeurs
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b5-4-detendeurs',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Détendeurs',
  subtitle: 'Détente du fluide et réglage de la surchauffe',
  keywords: ['Détendeur thermostatique', 'Tube capillaire', 'Détendeur électronique', 'Titre en vapeur', 'Surchauffe', 'Détente isenthalpique'],

  cours: {
    intro: 'Un samedi après-midi, la porte d\'une chambre froide s\'ouvre sans arrêt. L\'évaporateur a besoin de plus de fluide frigorigène qu\'en pleine nuit.<br/><br/>Personne ne touche aux réglages : le détendeur s\'ouvre tout seul, puis se referme quand l\'activité se calme.',
    principe: 'Le détendeur est un passage étroit placé entre le condenseur et l\'évaporateur. Il a deux rôles : faire baisser la pression du liquide et doser la quantité de fluide qui entre dans l\'évaporateur.<br/><br/><strong>La détente.</strong> Elle est très rapide : le fluide n\'échange presque pas de chaleur et ne fournit aucun travail. Son enthalpie reste donc constante. Une partie du liquide s\'évapore, ce qui refroidit le reste : un mélange froid de liquide et de vapeur entre dans l\'évaporateur.<br/><br/><strong>Le tube capillaire.</strong> C\'est un long tube très fin, sans réglage. Il convient aux petits appareils dont les besoins changent peu, comme un réfrigérateur.<br/><br/><strong>Le détendeur thermostatique.</strong> Un bulbe est serré sur le tuyau à la sortie de l\'évaporateur. Si la surchauffe augmente, la pression dans le bulbe monte et ouvre le clapet : plus de liquide entre. Si elle diminue, le clapet se referme. La vis de réglage agit sur un ressort qui fixe la surchauffe voulue.<br/><br/><strong>Le détendeur électronique.</strong> Un régulateur mesure la pression et la température, puis commande un moteur pas à pas. Il est plus précis et suit bien les machines à vitesse variable.',
    diagram: {
      title: 'Le détendeur thermostatique et son bulbe',
      svg: `
        <svg viewBox="0 0 360 220" role="img" aria-labelledby="dt-t dt-d">
          <title id="dt-t">Montage d'un détendeur thermostatique</title>
          <desc id="dt-d">Le liquide arrive de la gauche, traverse le détendeur puis l'évaporateur et repart vers le compresseur. Un bulbe est fixé sur le tuyau de sortie de l'évaporateur. Une liaison remonte du bulbe jusqu'à la tête du détendeur.</desc>
          <path class="chaud" d="M6 150H63"/>
          <path class="trait" d="M63 141V159L87 141V159ZM75 150V128M61 128H89A14 14 0 0 0 61 128Z"/>
          <path class="froid" d="M87 150H125M255 150H350M341 145L350 150L341 155"/>
          <path class="trait" d="M125 118H255V182H125Z"/>
          <text class="texte" x="190" y="155" font-size="13" text-anchor="middle">Évaporateur</text>
          <rect class="trait" x="288" y="135" width="34" height="11" rx="5"/>
          <path class="pointille" d="M305 135V66H75V114"/>
          <text class="texte" x="190" y="56" font-size="13" text-anchor="middle">Pression transmise par le bulbe</text>
          <text class="texte" x="305" y="174" font-size="13" text-anchor="middle">Bulbe</text>
          <text class="texte" x="75" y="182" font-size="13" text-anchor="middle">Détendeur</text>
          <text class="texte-doux" x="6" y="138" font-size="13">Liquide</text>
          <text class="texte-doux" x="354" y="206" font-size="13" text-anchor="end">Vers le compresseur</text>
        </svg>`,
      caption: 'Le bulbe suit la température à la sortie de l\'évaporateur et commande l\'ouverture du détendeur.'
    },
    definitions: [
      { term: 'Détente isenthalpique', def: 'Transformation où l\'enthalpie du fluide reste constante. Sur le diagramme enthalpique, elle se trace par un segment vertical vers le bas.' },
      { term: 'Titre en vapeur $x$', def: 'Part de la masse du fluide qui est à l\'état de vapeur, entre 0 (tout liquide) et 1 (toute vapeur).' },
      { term: 'Bulbe', def: 'Petit réservoir de fluide serré sur le tuyau de sortie de l\'évaporateur. Sa pression augmente avec la température de ce tuyau.' },
      { term: 'Consigne de surchauffe', def: 'Surchauffe que le détendeur cherche à maintenir, souvent entre 5 et 8 °C pour un thermostatique.' },
      { term: 'Égalisation externe', def: 'Petit tube qui transmet au détendeur la pression à la sortie de l\'évaporateur. Il est utile quand l\'évaporateur a une perte de charge importante.' }
    ],
    formulas: [
      { tex: 'h_{\\text{sortie}} = h_{\\text{entrée}}', legende: '$h_{\\text{entrée}}$, $h_{\\text{sortie}}$ : enthalpies du fluide avant et après le détendeur (kJ/kg)' },
      { tex: 'x = \\dfrac{h - h_{\\text{liq}}}{h_{\\text{vap}} - h_{\\text{liq}}}', legende: '$x$ : titre en vapeur à la sortie du détendeur, sans unité<br/>$h$ : enthalpie du mélange (kJ/kg)<br/>$h_{\\text{liq}}$, $h_{\\text{vap}}$ : enthalpies du liquide et de la vapeur saturés à la basse pression (kJ/kg)' },
      { tex: '\\text{écart} = \\Delta\\theta_{\\text{mesurée}} - \\Delta\\theta_{\\text{consigne}}', legende: '$\\Delta\\theta_{\\text{mesurée}}$ : surchauffe mesurée (°C)<br/>$\\Delta\\theta_{\\text{consigne}}$ : surchauffe voulue (°C)<br/>Écart positif : le détendeur doit s\'ouvrir. Écart négatif : il doit se fermer.' },
      { tex: 'p_{\\text{bulbe}} = p_0 + p_{\\text{ressort}}', legende: '$p_{\\text{bulbe}}$ : pression du bulbe, qui ouvre le clapet (bar)<br/>$p_0$ : pression d\'évaporation, qui ferme le clapet (bar)<br/>$p_{\\text{ressort}}$ : effet du ressort, qui ferme le clapet (bar)<br/>Cette égalité est vraie quand le clapet est en équilibre.' }
    ],
    method: {
      title: 'Savoir si un détendeur alimente bien l\'évaporateur',
      steps: [
        'Vérifier que du liquide arrive bien au détendeur : le voyant de la ligne liquide ne montre pas de bulles.',
        'Mesurer la température d\'évaporation et la température à la sortie de l\'évaporateur.',
        'Calculer la surchauffe, puis son écart avec la consigne.',
        'Interpréter le signe : écart positif, il manque du liquide ; écart négatif, il y en a trop.',
        'Contrôler la pose du bulbe avant de toucher à la vis de réglage, puis attendre que l\'installation soit stable après chaque réglage.'
      ]
    },
    example: {
      statement: 'Le détendeur thermostatique d\'une cave à vin est réglé pour une surchauffe de 6 °C. L\'évaporation se fait à 2 °C et la vapeur sort de l\'évaporateur à 11 °C.<br/><br/>Le fluide arrive au détendeur avec une enthalpie de 256 kJ/kg. À la basse pression, l\'enthalpie du liquide saturé vaut 203 kJ/kg et celle de la vapeur saturée 400 kJ/kg. Calculer l\'écart de surchauffe et le titre en vapeur à la sortie du détendeur.',
      steps: [
        'Surchauffe mesurée :$$11 - 2 = 9\\ \\text{°C}$$',
        'Écart avec la consigne :$$9 - 6 = +3\\ \\text{°C}$$',
        'La détente se fait à enthalpie constante. Titre en vapeur :$$\\begin{aligned} x &= \\dfrac{256 - 203}{400 - 203} \\\\[8pt] x &= \\dfrac{53}{197} = 0{,}27 \\end{aligned}$$'
      ],
      answer: 'L\'écart est positif : l\'évaporateur manque de liquide et le détendeur doit s\'ouvrir davantage. À sa sortie, le fluide contient 27 % de vapeur et 73 % de liquide, en masse.'
    },
    piege: '<strong>Tourner la vis de réglage dès que la surchauffe est trop forte.</strong> Un détendeur en bon état s\'ouvre de lui-même quand la charge augmente. Si la surchauffe reste forte, la cause est souvent ailleurs : manque de fluide, filtre bouché ou bulbe mal serré.<br/><br/>Contrôle d\'abord le voyant liquide, le filtre et le bulbe. Le réglage vient en dernier.',
    recap: [
      'Le détendeur fait baisser la pression et dose le fluide qui entre dans l\'évaporateur.',
      'La détente se fait à enthalpie constante ; le fluide sort froid, en partie liquide et en partie vapeur.',
      'Le capillaire ne règle rien ; le thermostatique et l\'électronique règlent la surchauffe.',
      'Surchauffe trop forte : le détendeur s\'ouvre. Surchauffe trop faible : il se ferme.',
      'Avant de modifier un réglage, on vérifie l\'arrivée du liquide et la pose du bulbe.'
    ]
  },

  quiz: [
    {
      q: 'Quelle grandeur reste constante pendant la détente du fluide frigorigène ?',
      options: ['L\'enthalpie', 'La température', 'La pression', 'Le titre en vapeur'],
      answer: 0,
      correction: 'Le fluide n\'échange presque pas de chaleur et ne fournit pas de travail : son enthalpie reste constante. La pression et la température baissent, et une partie du liquide s\'évapore.'
    },
    {
      q: 'Le bulbe d\'un détendeur thermostatique se détache du tuyau et se retrouve dans l\'air tiède du local technique. Que fait le détendeur ?',
      options: [
        'Il se ferme et l\'évaporateur manque de liquide',
        'Il reste bloqué dans la position qu\'il avait',
        'Il s\'ouvre et du liquide peut atteindre le compresseur',
        'Il s\'ouvre et la surchauffe de la vapeur augmente'
      ],
      answer: 2,
      correction: 'Le bulbe mesure une température trop élevée : pour lui, la surchauffe est très forte. Il ouvre donc le clapet et trop de liquide entre dans l\'évaporateur. La surchauffe réelle diminue, avec un risque de coup de liquide.'
    },
    {
      q: 'La surchauffe mesurée est de 4 °C pour une consigne de 7 °C. Comment réagit un détendeur thermostatique en bon état ?',
      options: [
        'Il s\'ouvre davantage',
        'Il se ferme un peu',
        'Il garde la même ouverture',
        'Il arrête le compresseur'
      ],
      answer: 1,
      correction: 'La surchauffe est trop faible : il y a trop de liquide dans l\'évaporateur, donc le clapet se referme un peu. L\'arrêt du compresseur est le rôle d\'un organe de sécurité, pas du détendeur.'
    },
    {
      q: 'Pour quel appareil le tube capillaire est-il un bon choix ?',
      options: [
        'Un groupe d\'eau glacée à vitesse variable',
        'Une centrale à plusieurs chambres froides',
        'Une pompe à chaleur air/eau de 60 kW',
        'Un réfrigérateur domestique de 200 L'
      ],
      answer: 3,
      correction: 'Le capillaire n\'a aucun réglage : il convient quand la puissance est faible et les conditions presque constantes. Les autres machines ont des besoins très variables et demandent un détendeur qui s\'adapte.'
    },
    {
      q: 'À la sortie du détendeur, le titre en vapeur vaut 0,25. Que signifie cette valeur ?',
      options: [
        'Un quart de la masse du fluide est à l\'état de vapeur',
        'Un quart du volume du fluide est à l\'état de vapeur',
        'Un quart de la masse du fluide est à l\'état liquide',
        'Un quart de la pression a été perdu dans la détente'
      ],
      answer: 0,
      correction: 'Le titre est une proportion en masse : 25 % de vapeur et 75 % de liquide. En volume, la vapeur occupe bien plus d\'un quart, car elle est beaucoup moins dense que le liquide.'
    },
    {
      q: 'Sur un détendeur thermostatique, on serre la vis pour comprimer davantage le ressort. Quel est l\'effet ?',
      options: [
        'La surchauffe maintenue diminue',
        'La haute pression du circuit diminue',
        'La surchauffe maintenue augmente',
        'Le débit de fluide injecté augmente'
      ],
      answer: 2,
      correction: 'Le ressort ferme le clapet. Plus il est comprimé, plus le bulbe doit être chaud pour l\'ouvrir : la surchauffe maintenue est plus grande et le débit injecté plus faible.'
    },
    {
      q: 'Le fluide arrive au détendeur à 250 kJ/kg. À la basse pression, le liquide saturé est à 200 kJ/kg et la vapeur saturée à 400 kJ/kg. Quel est le titre en vapeur en sortie ?',
      options: ['0,63', '0,25', '0,75', '0,50'],
      answer: 1,
      correction: 'On applique la formule du titre :$$x = \\dfrac{250 - 200}{400 - 200} = 0{,}25$$La valeur 0,75 est la part de liquide, et 0,63 vient du rapport direct de 250 à 400.'
    },
    {
      q: 'Quel avantage un détendeur électronique a-t-il sur un détendeur thermostatique ?',
      options: [
        'Il fonctionne sans aucune sonde de mesure',
        'Il comprime la vapeur avant l\'évaporateur',
        'Il supprime la baisse de pression du fluide',
        'Il suit mieux les fortes variations de charge'
      ],
      answer: 3,
      correction: 'Son régulateur ajuste l\'ouverture avec précision sur une large plage de débits. Il a besoin de mesures de pression et de température, et la baisse de pression reste nécessaire pour produire du froid.'
    },
    {
      q: 'Trois actions s\'exercent sur la membrane d\'un détendeur thermostatique. Laquelle tend à ouvrir le clapet ?',
      options: [
        'La pression d\'évaporation',
        'La force du ressort',
        'La pression du bulbe',
        'La pression atmosphérique'
      ],
      answer: 2,
      correction: 'Le bulbe pousse sur la membrane dans le sens de l\'ouverture. La pression d\'évaporation et le ressort poussent dans l\'autre sens. L\'équilibre des trois fixe l\'ouverture.'
    }
  ],

  exercices: [
    {
      titre: 'Écart de surchauffe',
      source: null,
      generate() {
        const c = pick([
          { t: 'dans l\'arrière-boutique d\'un poissonnier', a: [-8, -4] },
          { t: 'sur le toit d\'un immeuble équipé d\'une pompe à chaleur', a: [-12, -3] },
          { t: 'dans la réserve de surgelés d\'un restaurant', a: [-32, -27] },
          { t: 'dans le local climatisé d\'un serveur informatique', a: [3, 7] }
        ]);
        const a = rand(c.a[0], c.a[1]), k = rand(5, 8), e = pick([-3, -2.5, -2, 2, 3, 4, 5, 6]);
        const b = parseFloat((a + k + e).toFixed(1)), sm = parseFloat((k + e).toFixed(1));
        const sa = a < 0 ? `(${a})` : a;
        return {
          statement: `Un technicien intervient ${c.t}. Le détendeur thermostatique y est réglé pour une surchauffe de ${k} °C. L'évaporation se fait à ${a} °C et la vapeur sort de l'évaporateur à ${nb(b, 1)} °C.<br/><br/>Il veut savoir si l'évaporateur reçoit trop ou pas assez de liquide.<br/><br/><strong>Quel est l'écart entre la surchauffe mesurée et la consigne, en °C, avec son signe ?</strong>`,
          answer: e, tolerance: 0.2, unit: '°C',
          pieges: [-e, sm],
          hint: 'Calcule d\'abord la surchauffe mesurée. L\'écart est la valeur mesurée moins la valeur voulue.',
          solution: [
            `Surchauffe mesurée :$$${fr(b, 1)} - ${sa} = ${fr(sm, 1)}\\ \\text{°C}$$`,
            `Écart avec la consigne :$$${fr(sm, 1)} - ${k} = ${fr(e, 1)}\\ \\text{°C}$$`,
            e > 0 ? 'L\'écart est positif : la surchauffe est trop forte, l\'évaporateur manque de liquide et le détendeur doit s\'ouvrir.' : 'L\'écart est négatif : la surchauffe est trop faible, l\'évaporateur reçoit trop de liquide et le détendeur doit se fermer.'
          ]
        };
      }
    },
    {
      titre: 'Titre en vapeur à la sortie du détendeur',
      source: null,
      generate() {
        const c = pick([
          { t: 'une pompe à chaleur de pavillon au R410A', l: 200, v: 421, h: [248, 276] },
          { t: 'une vitrine de pâtissier au R134a', l: 200, v: 399, h: [242, 264] },
          { t: 'un petit climatiseur au R32', l: 200, v: 515, h: [255, 285] }
        ]);
        const h = rand(c.h[0], c.h[1]);
        const x = parseFloat((100 * (h - c.l) / (c.v - c.l)).toFixed(1));
        return {
          statement: `Chloé trace le cycle frigorifique d'une machine : il s'agit d'${c.t}. L'évaporation se fait à 0 °C. À cette température, le liquide saturé a une enthalpie de ${c.l} kJ/kg et la vapeur saturée de ${c.v} kJ/kg. Le liquide arrive au détendeur avec une enthalpie de ${h} kJ/kg.<br/><br/>Elle veut savoir quelle part du fluide est déjà évaporée à l'entrée de l'évaporateur.<br/><br/><strong>Quel est le titre en vapeur à la sortie du détendeur, en %, arrondi au dixième ?</strong>`,
          answer: x, tolerance: 0.3, unit: '%',
          pieges: [100 - x, 100 * h / c.v, 100 * (h - c.l) / c.v],
          hint: 'L\'enthalpie ne change pas dans le détendeur. Situe-la entre celle du liquide saturé et celle de la vapeur saturée.',
          solution: [
            `La détente se fait à enthalpie constante : l'enthalpie en sortie vaut encore ${h} kJ/kg.`,
            `Titre en vapeur :$$\\begin{aligned} x &= \\dfrac{h - h_{\\text{liq}}}{h_{\\text{vap}} - h_{\\text{liq}}} \\\\[8pt] x &= \\dfrac{${h} - ${c.l}}{${c.v} - ${c.l}} = \\dfrac{${h - c.l}}{${c.v - c.l}} \\end{aligned}$$`,
            `En pourcentage :$$x = ${fr(x, 1)}\\ \\%$$`
          ]
        };
      }
    },
    {
      titre: 'Débit de fluide à injecter',
      source: null,
      generate() {
        const c = pick([
          { t: 'le détendeur d\'une salle de découpe de viande', p: [80, 200], e: [244, 260], s: [398, 406] },
          { t: 'le détendeur d\'une armoire de climatisation informatique', p: [150, 350], e: [246, 262], s: [402, 410] },
          { t: 'le détendeur d\'une chambre froide de pharmacie', p: [15, 45], e: [240, 256], s: [396, 404] }
        ]);
        const p = rand(c.p[0], c.p[1]) / 10, e = rand(c.e[0], c.e[1]), s = rand(c.s[0], c.s[1]);
        const q = parseFloat((3600 * p / (s - e)).toFixed(1));
        return {
          statement: `Un installateur choisit ${c.t}. L'évaporateur doit fournir ${nb(p, 1)} kW. Le liquide arrive au détendeur à ${e} kJ/kg et la vapeur quitte l'évaporateur à ${s} kJ/kg.<br/><br/>Le catalogue classe les détendeurs selon leur débit en kg/h.<br/><br/><strong>Quel débit de fluide le détendeur doit-il laisser passer, en kg/h, arrondi au dixième ?</strong>`,
          answer: q, tolerance: Math.max(0.5, 0.01 * q), unit: 'kg/h',
          pieges: [1000 * p / (s - e), 3600 * p / s, 3600 * p / e],
          hint: 'L\'enthalpie à l\'entrée de l\'évaporateur est la même qu\'à l\'entrée du détendeur. Pense à la conversion des secondes en heures.',
          solution: [
            `La détente ne change pas l'enthalpie : le fluide entre dans l'évaporateur à ${e} kJ/kg.`,
            `Chaleur prise par chaque kilogramme de fluide :$$${s} - ${e} = ${s - e}\\ \\text{kJ/kg}$$`,
            `Débit de fluide, avec 1 kW égal à 3 600 kJ/h :$$\\begin{aligned} q_m &= \\dfrac{3600 \\times ${fr(p, 1)}}{${s - e}} \\\\[8pt] q_m &= ${fr(q, 1)}\\ \\text{kg/h} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'L\'état du fluide après la détente',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2021',
      enonce: 'La machine qui climatise un magasin de meubles fait circuler 4,20 kg/s de fluide frigorigène. Le fluide passe de 20 bar à 5 bar dans le détendeur. À la sortie, le diagramme enthalpique indique 27 % de vapeur.<br/><br/><strong>1. La détente est-elle isobare, isotherme ou isenthalpique ? Justifie ta réponse.<br/>2. Sous quels états le fluide se trouve-t-il à la sortie du détendeur, et dans quelles proportions ?<br/>3. Quelle masse de liquide entre chaque seconde dans l\'évaporateur ? Pourquoi est-ce cette masse qui produit l\'essentiel du froid ?</strong>',
      correction: [
        '<strong>1.</strong> La détente est isenthalpique : le fluide n\'échange presque pas de chaleur avec l\'extérieur et ne fournit pas de travail.<br/><br/>Elle n\'est pas isobare, car la pression passe de 20 à 5 bar. Elle n\'est pas isotherme, car le fluide se refroidit.',
        '<strong>2.</strong> Le fluide est un mélange de liquide et de vapeur : 27 % de vapeur et 73 % de liquide, en masse.',
        '<strong>3.</strong> Débit de liquide :$$0{,}73 \\times 4{,}20 = 3{,}07\\ \\text{kg/s}$$Le liquide absorbe beaucoup de chaleur en s\'évaporant. La vapeur déjà formée ne peut plus que se réchauffer, ce qui absorbe très peu de chaleur.'
      ]
    },
    {
      titre: 'L\'effet du sous-refroidissement',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2023',
      enonce: 'Dans la pompe à chaleur d\'un centre aquatique, le liquide arrive au détendeur à 45 °C et 275 kJ/kg. L\'évaporation se fait à 0 °C. À cette température, l\'enthalpie du liquide saturé vaut 200 kJ/kg et celle de la vapeur saturée 420 kJ/kg.<br/><br/>Un technicien propose de refroidir davantage le liquide avant le détendeur, jusqu\'à 260 kJ/kg.<br/><br/><strong>1. Calcule le titre en vapeur à la sortie du détendeur dans la situation actuelle.<br/>2. Refais le calcul avec la proposition du technicien.<br/>3. La vapeur quitte l\'évaporateur à 430 kJ/kg. De combien de pour cent augmente la chaleur prise par chaque kilogramme de fluide ?</strong>',
      correction: [
        '<strong>1.</strong> Situation actuelle :$$x = \\dfrac{275 - 200}{420 - 200} = 0{,}34$$Le fluide contient 34 % de vapeur.',
        '<strong>2.</strong> Avec un liquide plus froid :$$x = \\dfrac{260 - 200}{420 - 200} = 0{,}27$$Il y a moins de vapeur et plus de liquide à l\'entrée de l\'évaporateur.',
        '<strong>3.</strong> Chaleur prise actuellement :$$430 - 275 = 155\\ \\text{kJ/kg}$$Avec la proposition :$$430 - 260 = 170\\ \\text{kJ/kg}$$Augmentation :$$\\dfrac{170 - 155}{155} = 0{,}097 = 9{,}7\\ \\%$$Refroidir le liquide avant le détendeur améliore donc la production, sans travail supplémentaire par kilogramme dans le compresseur.'
      ]
    },
    {
      titre: 'Une surchauffe qui ne baisse pas',
      type: 'libre', source: null,
      enonce: 'La chambre froide d\'un restaurant ne descend plus assez en température. Le frigoriste mesure une surchauffe de 16 °C pour une consigne de 7 °C. La basse pression est faible. Le voyant de la ligne liquide, placé après le filtre, montre beaucoup de bulles. Le tuyau est nettement plus froid après le filtre qu\'avant.<br/><br/><strong>1. L\'évaporateur reçoit-il trop ou trop peu de liquide ?<br/>2. Quelle est la cause la plus probable ? Quels indices la montrent ?<br/>3. Pourquoi ne faut-il pas agir sur la vis de réglage du détendeur ?</strong>',
      correction: [
        '<strong>1.</strong> La surchauffe est bien plus grande que la consigne : l\'évaporateur reçoit trop peu de liquide.',
        '<strong>2.</strong> Le filtre est probablement bouché. Il crée une forte baisse de pression : une partie du liquide s\'évapore, ce qui explique les bulles et le refroidissement du tuyau après le filtre.<br/><br/>Un simple manque de fluide donnerait aussi des bulles, mais pas cette différence de température de part et d\'autre du filtre.',
        '<strong>3.</strong> Le détendeur est sans doute déjà grand ouvert : c\'est le liquide qui n\'arrive pas. Si l\'on change le réglage, la surchauffe sera trop faible une fois le filtre remplacé, avec un risque de coup de liquide.'
      ]
    }
  ],

  probleme: {
    context: 'Le détendeur thermostatique d\'une chambre froide de traiteur doit maintenir une surchauffe de 6 °C. Un jour d\'affluence, l\'évaporation est à −5 °C et la vapeur sort à 6 °C. L\'évaporateur fournit alors 4,2 kW, pour un besoin de 5,5 kW. Le voyant liquide est clair, sans bulles, et le bulbe est bien posé.<br/><br/>Le technicien découvre que la vis avait été trop serrée lors d\'une ancienne intervention. Il la desserre. L\'évaporation passe à −4 °C, la vapeur sort à 3 °C et la puissance atteint 5,6 kW.<br/><br/>Le liquide arrive au détendeur à 250 kJ/kg. La vapeur quitte l\'évaporateur à 404 kJ/kg avant le réglage et à 401 kJ/kg après.',
    tasks: [
      'Calculer la surchauffe et l\'écart avec la consigne avant l\'intervention. Conclure sur l\'alimentation de l\'évaporateur.',
      'Expliquer pourquoi desserrer la vis augmente l\'ouverture du détendeur.',
      'Calculer la surchauffe et l\'écart après l\'intervention.',
      'Calculer le débit de fluide avant et après le réglage, en g/s, puis conclure.'
    ],
    solutions: [
      'Surchauffe :$$6 - (-5) = 11\\ \\text{°C}$$Écart avec la consigne :$$11 - 6 = +5\\ \\text{°C}$$L\'écart est positif : l\'évaporateur manque de liquide, ce qui explique le manque de puissance.',
      'Le ressort pousse le clapet vers la fermeture. En desserrant la vis, on réduit sa force. La pression du bulbe ouvre alors le clapet pour une surchauffe plus petite, donc plus de liquide passe.',
      'Surchauffe :$$3 - (-4) = 7\\ \\text{°C}$$Écart :$$7 - 6 = +1\\ \\text{°C}$$La surchauffe est proche de la consigne et reste suffisante pour protéger le compresseur.',
      'Avant le réglage :$$q_m = \\dfrac{4{,}2}{404 - 250} = 0{,}0273\\ \\text{kg/s}$$soit 27,3 g/s.<br/><br/>Après le réglage :$$q_m = \\dfrac{5{,}6}{401 - 250} = 0{,}0371\\ \\text{kg/s}$$soit 37,1 g/s. Le détendeur laisse passer environ 36 % de fluide en plus et le besoin de 5,5 kW est couvert.'
    ],
    finalAnswer: 'La surchauffe passe de 11 °C à 7 °C et le débit de fluide de 27,3 à 37,1 g/s. L\'évaporateur est mieux alimenté : sa puissance atteint 5,6 kW, assez pour couvrir le besoin.'
  }
});
