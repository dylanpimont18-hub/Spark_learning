/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-oxydoreduction.js
   Physique-chimie : oxydoréduction, piles et corrosion
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-oxydoreduction',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Oxydoréduction, piles et corrosion',
  subtitle: 'Échanges d\'électrons, potentiels, corrosion galvanique et protection des métaux',
  keywords: ['Oxydant', 'Réducteur', 'Potentiel standard', 'Pile', 'Relation de Nernst', 'Corrosion galvanique', 'Anode sacrificielle'],

  cours: {
    intro: 'Sur un réseau en cuivre, un installateur a posé un échangeur en aluminium, sans précaution. Quelques mois plus tard, l\'échangeur est percé.<br/><br/>L\'eau n\'était pas acide, la pression était normale. Le responsable est un échange d\'électrons entre les deux métaux : le même phénomène que dans une pile.',
    principe: '<strong>Un échange d\'électrons.</strong> Un métal peut perdre des électrons et devenir un ion : il s\'oxyde. Un ion peut capter ces électrons et redevenir un métal : il est réduit. L\'un ne va jamais sans l\'autre, car les électrons ne restent pas libres dans l\'eau.<br/><br/><strong>Qui cède, qui capte ?</strong> Le potentiel standard $E^\\circ$ classe les couples. Plus il est bas, plus le métal cède facilement ses électrons. Quand deux métaux sont en présence, c\'est le métal du couple au potentiel le plus bas qui s\'oxyde.<br/><br/><strong>La pile.</strong> Si on sépare les deux réactifs, les électrons sont obligés de passer par un fil : on obtient un courant électrique.<br/><br/><strong>La corrosion galvanique.</strong> Deux métaux différents, en contact électrique, dans la même eau, forment une pile en court-circuit. Le métal au potentiel le plus bas est rongé. Il faut trois conditions ensemble : deux métaux différents, un contact, et de l\'eau. En supprimer une suffit à l\'arrêter.',
    diagram: {
      title: 'La pile zinc-cuivre',
      svg: `
        <svg viewBox="0 0 360 282" role="img" aria-labelledby="ox-pile-t ox-pile-d">
          <title id="ox-pile-t">Pile zinc-cuivre en fonctionnement</title>
          <desc id="ox-pile-d">À gauche, une lame de zinc plonge dans une solution d'ions zinc : c'est l'anode, borne négative. À droite, une lame de cuivre plonge dans une solution d'ions cuivre : c'est la cathode, borne positive. Un pont salin relie les deux solutions. Les électrons vont du zinc au cuivre par le fil, à travers un récepteur.</desc>
          <path class="trait-doux" d="M28 124V230H142V124M218 124V230H332V124"/>
          <path class="froid" d="M28 152H52M66 152H106M122 152H142M218 152H238M254 152H294M308 152H332"/>
          <path class="trait" d="M52 78H66V214H52ZM294 78H308V214H294Z"/>
          <path class="pointille" d="M106 206V122Q106 102 126 102H234Q254 102 254 122V206M122 206V128Q122 116 134 116H226Q238 116 238 128V206"/>
          <path class="trait" d="M59 78V40H148M212 40H301V78M148 28H212V52H148Z"/>
          <path class="chaud" d="M92 40H118M111 35.500L119 40L111 44.500M242 40H268M261 35.500L269 40L261 44.500"/>
          <text class="texte" x="180" y="45" font-size="13" text-anchor="middle">Récepteur</text>
          <text class="texte" x="105" y="26" font-size="13" text-anchor="middle">e⁻</text>
          <text class="texte" x="255" y="26" font-size="13" text-anchor="middle">e⁻</text>
          <text class="accent" x="38" y="84" font-size="16" text-anchor="middle">−</text>
          <text class="accent" x="322" y="84" font-size="16" text-anchor="middle">+</text>
          <text class="texte" x="38" y="110" font-size="13" text-anchor="middle">Zn</text>
          <text class="texte" x="322" y="110" font-size="13" text-anchor="middle">Cu</text>
          <text class="texte" x="180" y="92" font-size="13" text-anchor="middle">Pont salin</text>
          <text class="texte" x="86" y="188" font-size="13" text-anchor="middle">Zn²⁺</text>
          <text class="texte" x="274" y="188" font-size="13" text-anchor="middle">Cu²⁺</text>
          <text class="texte" x="85" y="252" font-size="13" text-anchor="middle">Anode : oxydation</text>
          <text class="texte" x="275" y="252" font-size="13" text-anchor="middle">Cathode : réduction</text>
          <text class="texte-doux" x="85" y="272" font-size="13" text-anchor="middle">Zn → Zn²⁺ + 2 e⁻</text>
          <text class="texte-doux" x="275" y="272" font-size="13" text-anchor="middle">Cu²⁺ + 2 e⁻ → Cu</text>
        </svg>`,
      caption: 'Le zinc cède ses électrons, qui rejoignent le cuivre par le fil. Le pont salin ferme le circuit : des ions s\'y déplacent.'
    },
    diagrams: [
      {
        title: 'Classer les métaux',
        svg: `
          <svg viewBox="0 0 360 262" role="img" aria-labelledby="ox-ech-t ox-ech-d">
            <title id="ox-ech-t">Échelle des potentiels standard de quelques métaux</title>
            <desc id="ox-ech-d">Sur un axe vertical, du potentiel le plus haut au plus bas : cuivre 0,34 volt, fer moins 0,44 volt, zinc moins 0,76 volt, aluminium moins 1,66 volt, magnésium moins 2,37 volts. Le métal placé le plus bas s'oxyde le premier.</desc>
            <path class="axe" d="M150 246V18M145.500 26L150 17L154.500 26"/>
            <path class="trait" d="M144 50H156M144 101H156M144 122H156M144 180H156M144 226H156"/>
            <text class="texte-doux" x="164" y="24" font-size="13">E° (V)</text>
            <text class="texte" x="134" y="55" font-size="13" text-anchor="end">Cu²⁺ / Cu</text><text class="texte" x="166" y="55" font-size="13">0,34</text>
            <text class="texte" x="134" y="106" font-size="13" text-anchor="end">Fe²⁺ / Fe</text><text class="texte" x="166" y="106" font-size="13">−0,44</text>
            <text class="texte" x="134" y="127" font-size="13" text-anchor="end">Zn²⁺ / Zn</text><text class="texte" x="166" y="127" font-size="13">−0,76</text>
            <text class="texte" x="134" y="185" font-size="13" text-anchor="end">Al³⁺ / Al</text><text class="texte" x="166" y="185" font-size="13">−1,66</text>
            <text class="texte" x="134" y="231" font-size="13" text-anchor="end">Mg²⁺ / Mg</text><text class="texte" x="166" y="231" font-size="13">−2,37</text>
            <path class="chaud" d="M234 54V222M229.500 214L234 223L238.500 214"/>
            <text class="texte" x="246" y="66" font-size="13">Métal protégé</text>
            <text class="texte" x="246" y="216" font-size="13">Métal attaqué</text>
          </svg>`,
        caption: 'Entre deux métaux en contact dans l\'eau, celui qui est le plus bas sur l\'échelle est attaqué et protège l\'autre.'
      }
    ],
    definitions: [
      { term: 'Oxydation et réduction', def: 'Une oxydation est une perte d\'électrons. Une réduction est un gain d\'électrons.' },
      { term: 'Oxydant et réducteur', def: 'L\'oxydant capte des électrons : il est réduit. Le réducteur cède des électrons : il est oxydé. Les deux formes d\'un couple s\'écrivent oxydant / réducteur, par exemple Cu²⁺/Cu.' },
      { term: 'Potentiel standard $E^\\circ$', def: 'Tension d\'un couple, en volts, mesurée dans des conditions fixées (concentrations de 1 mol/L, souvent à 25 °C) par rapport au couple H⁺/H₂, dont le potentiel est pris égal à 0 V.' },
      { term: 'Anode et cathode', def: 'L\'anode est l\'électrode où a lieu l\'oxydation. La cathode est celle où a lieu la réduction. Dans une pile qui débite, l\'anode est la borne négative.' },
      { term: 'Pile et accumulateur', def: 'Une pile transforme l\'énergie chimique en énergie électrique, jusqu\'à épuisement d\'un réactif. Un accumulateur fait de même, mais il se recharge : un générateur force la réaction inverse.' },
      { term: 'Corrosion galvanique', def: 'Attaque accélérée d\'un métal en contact électrique avec un autre métal de potentiel plus élevé, en présence d\'eau.' },
      { term: 'Anode sacrificielle', def: 'Pièce de magnésium ou de zinc reliée à l\'acier à protéger. Elle s\'oxyde à sa place. Il faut la contrôler et la remplacer avant qu\'elle soit usée.' }
    ],
    formulas: [
      { tex: '\\text{Ox} + n\\,\\text{e}^- \\rightleftharpoons \\text{Red}', legende: 'Demi-équation d\'un couple<br/>$n$ : nombre d\'électrons échangés' },
      { tex: 'E = E^\\circ + \\dfrac{0{,}059}{n} \\times \\log\\left[\\text{M}^{n+}\\right]', legende: 'Relation de Nernst à 25 °C, pour un métal M plongé dans une solution de ses ions<br/>$E$ et $E^\\circ$ : potentiels (V)<br/>$\\left[\\text{M}^{n+}\\right]$ : concentration des ions (mol/L)' },
      { tex: 'U = E_{+} - E_{-}', legende: '$U$ : tension à vide de la pile (V)<br/>$E_{+}$ : potentiel le plus élevé, celui de la borne positive<br/>$E_{-}$ : potentiel le plus bas' },
      { tex: 'Q = I \\times t = n_{\\text{e}} \\times F', legende: '$Q$ : charge électrique échangée (C)<br/>$I$ : intensité (A)<br/>$t$ : durée (s)<br/>$n_{\\text{e}}$ : quantité d\'électrons (mol)<br/>$F$ : constante de Faraday, 96 500 C/mol' }
    ],
    method: {
      title: 'Prévoir le métal attaqué et écrire l\'équation',
      steps: [
        'Repérer les deux couples et leurs potentiels standard.',
        'Le couple au potentiel le plus haut fournit l\'oxydant ; celui au potentiel le plus bas fournit le réducteur.',
        'Écrire les deux demi-équations dans le sens où elles se produisent : réduction de l\'oxydant, oxydation du réducteur.',
        'Multiplier chaque demi-équation pour échanger le même nombre d\'électrons.',
        'Additionner : les électrons disparaissent. Vérifier les atomes et les charges.',
        'Calculer l\'écart de potentiel pour juger le risque.'
      ]
    },
    example: {
      statement: 'Un plombier veut raccorder un tube en acier directement sur un réseau en cuivre. L\'eau du réseau contient des traces d\'ions Cu²⁺. Données : $E^\\circ$(Cu²⁺/Cu) = 0,34 V ; $E^\\circ$(Fe²⁺/Fe) = −0,44 V.<br/><br/>Une documentation technique considère le risque comme négligeable sous 0,20 V d\'écart.<br/><br/>Quel métal est attaqué ? Écrire l\'équation et juger le risque.',
      steps: [
        'Le couple du fer a le potentiel le plus bas : le fer de l\'acier est le réducteur, il s\'oxyde. L\'ion Cu²⁺ est l\'oxydant.',
        'Oxydation du fer :$$\\text{Fe} \\rightarrow \\text{Fe}^{2+} + 2\\,\\text{e}^-$$Réduction des ions cuivre :$$\\text{Cu}^{2+} + 2\\,\\text{e}^- \\rightarrow \\text{Cu}$$',
        'Chaque demi-équation échange 2 électrons. On additionne :$$\\text{Fe} + \\text{Cu}^{2+} \\rightarrow \\text{Fe}^{2+} + \\text{Cu}$$',
        'Écart de potentiel :$$\\begin{aligned} \\Delta E &= 0{,}34 - (-0{,}44) \\\\[8pt] \\Delta E &= 0{,}78\\ \\text{V} \\end{aligned}$$'
      ],
      answer: 'L\'acier est attaqué. L\'écart de 0,78 V dépasse largement 0,20 V : le risque est important. Il faut un raccord isolant (raccord diélectrique) entre les deux métaux.'
    },
    piege: '<strong>Croire que l\'anode est toujours la borne positive.</strong> L\'anode se reconnaît à la réaction : c\'est toujours le lieu de l\'oxydation.<br/><br/>Dans une pile qui débite, l\'anode libère des électrons : elle est donc la borne négative. Dans un électrolyseur ou un accumulateur en charge, le générateur aspire les électrons de l\'anode, qui est alors reliée à la borne positive.',
    recap: [
      'Oxydation : perte d\'électrons. Réduction : gain d\'électrons. Les deux ont toujours lieu ensemble.',
      'Le métal du couple au potentiel le plus bas s\'oxyde le premier.',
      'Dans une pile, les électrons vont de l\'anode (borne négative) à la cathode par le fil, et les ions ferment le circuit dans les solutions.',
      'Corrosion galvanique : deux métaux différents, un contact électrique et de l\'eau. Supprimer une seule condition suffit.',
      'Pour protéger un métal : l\'isoler (peinture, raccord diélectrique), sacrifier un autre métal (zinc, magnésium), ou priver l\'eau de dioxygène.'
    ]
  },

  quiz: [
    {
      q: 'Un tube d\'acier rouille. Le fer suit la demi-équation $\\text{Fe} \\rightarrow \\text{Fe}^{2+} + 2\\,\\text{e}^-$. Que subit le fer ?',
      options: [
        'Une réduction, car sa charge augmente',
        'Une oxydation, car il perd des électrons',
        'Une réduction, car il perd des électrons',
        'Une oxydation, car il gagne des électrons'
      ],
      answer: 1,
      correction: 'Une oxydation est une perte d\'électrons. La charge du fer augmente justement parce que des électrons, négatifs, sont partis.'
    },
    {
      q: 'Dans la réaction $\\text{Zn} + \\text{Cu}^{2+} \\rightarrow \\text{Zn}^{2+} + \\text{Cu}$, quelle espèce est l\'oxydant ?',
      options: ['Zn', 'Zn²⁺', 'Cu', 'Cu²⁺'],
      answer: 3,
      correction: 'L\'oxydant capte des électrons : Cu²⁺ en capte 2 et devient Cu. Le zinc en cède, c\'est le réducteur. Zn²⁺ et Cu sont les produits de la réaction.'
    },
    {
      q: 'Un raccord en laiton chromé relie un tube en cuivre et un radiateur en aluminium. On donne $E^\\circ$(Al³⁺/Al) = −1,66 V et $E^\\circ$(Cu²⁺/Cu) = 0,34 V. Quel métal est menacé si l\'eau est conductrice ?',
      options: [
        'L\'aluminium, car son potentiel est le plus bas',
        'Le cuivre, car son potentiel est le plus élevé',
        'Les deux, au même rythme',
        'Aucun, car ils ne se touchent pas directement'
      ],
      answer: 0,
      correction: 'Le métal au potentiel le plus bas s\'oxyde : c\'est l\'aluminium. Le raccord métallique laisse passer les électrons : le contact électrique existe même si les deux métaux ne se touchent pas.'
    },
    {
      q: 'Une pile est faite des couples Zn²⁺/Zn (−0,76 V) et Cu²⁺/Cu (0,34 V), dans les conditions standard. Quelle est sa tension à vide ?',
      options: ['0,42 V', '0,55 V', '1,10 V', '2,20 V'],
      answer: 2,
      correction: 'On soustrait le potentiel le plus bas du plus haut :$$U = 0{,}34 - (-0{,}76) = 1{,}10\\ \\text{V}$$0,42 V vient d\'une soustraction faite sans tenir compte du signe. On ne multiplie jamais par le nombre d\'électrons.'
    },
    {
      q: 'Un ballon d\'eau chaude en acier contient une anode en magnésium. Comment protège-t-elle la cuve ?',
      options: [
        'Elle dépose une couche de magnésium sur l\'acier',
        'Elle s\'oxyde à la place du fer de la cuve',
        'Elle retient le calcaire avant qu\'il se dépose',
        'Elle empêche l\'eau de toucher l\'acier'
      ],
      answer: 1,
      correction: 'Le magnésium a un potentiel plus bas que le fer : il cède ses électrons le premier. Il est consommé peu à peu, d\'où le nom d\'anode sacrificielle et la nécessité de la contrôler.'
    },
    {
      q: 'Un chemin de câbles en acier galvanisé est rayé jusqu\'à l\'acier. Pourquoi l\'acier mis à nu ne rouille-t-il pas tout de suite ?',
      options: [
        'Le zinc voisin s\'oxyde avant le fer',
        'Le zinc fond et rebouche la rayure',
        'L\'acier est devenu inoxydable au contact du zinc',
        'Le fer a un potentiel plus bas que le zinc'
      ],
      answer: 0,
      correction: 'Le zinc a un potentiel plus bas que le fer : il joue le rôle d\'anode et protège la rayure tant qu\'il en reste. Une simple peinture, elle, ne protège plus rien là où elle est rayée.'
    },
    {
      q: 'Une pile zinc-cuivre alimente une petite lampe. Où se produit l\'oxydation ?',
      options: [
        'À la cathode, qui est la borne positive',
        'À la cathode, qui est la borne négative',
        'À l\'anode, qui est la borne positive',
        'À l\'anode, qui est la borne négative'
      ],
      answer: 3,
      correction: 'L\'anode est par définition l\'électrode de l\'oxydation. Dans une pile qui débite, elle libère des électrons dans le fil : c\'est la borne négative.'
    },
    {
      q: 'On retire le pont salin d\'une pile en fonctionnement. Que se passe-t-il ?',
      options: [
        'La tension double, car les solutions sont séparées',
        'Le courant s\'arrête, car le circuit est ouvert',
        'Le courant change de sens dans le fil',
        'Rien, car les électrons passent par le fil'
      ],
      answer: 1,
      correction: 'Le pont salin laisse passer des ions, qui ferment le circuit et gardent les solutions neutres. Sans lui, le courant s\'arrête aussitôt. Les électrons passent bien par le fil, mais seulement si le circuit est fermé.'
    },
    {
      q: 'Quelle est la différence entre une pile et un accumulateur ?',
      options: [
        'L\'accumulateur se recharge en inversant la réaction',
        'La pile produit un courant alternatif',
        'L\'accumulateur ne contient aucun réactif chimique',
        'La pile stocke des électrons, l\'accumulateur des ions'
      ],
      answer: 0,
      correction: 'Les deux utilisent une réaction d\'oxydoréduction et fournissent un courant continu. Dans un accumulateur, un générateur peut forcer la réaction inverse et reformer les réactifs.'
    },
    {
      q: 'Le circuit fermé d\'un chauffage en acier perd de l\'eau, et on le remplit souvent. Pourquoi l\'acier se corrode-t-il plus vite ?',
      options: [
        'L\'eau neuve est plus froide que l\'eau du circuit',
        'L\'eau neuve augmente la pression du circuit',
        'L\'eau neuve apporte du dioxygène dissous',
        'L\'eau neuve dissout la peinture des radiateurs'
      ],
      answer: 2,
      correction: 'Le dioxygène dissous est l\'oxydant qui attaque le fer. Dans un circuit étanche, il est vite consommé et la corrosion ralentit. Chaque appoint en apporte de nouveau : il faut réparer la fuite.'
    }
  ],

  exercices: [
    {
      titre: 'Écart de potentiel entre deux métaux',
      source: null,
      generate() {
        const M = {
          Mg: { n: 'le magnésium', c: 'Mg²⁺/Mg', E: -2.37 }, Al: { n: 'l\'aluminium', c: 'Al³⁺/Al', E: -1.66 },
          Zn: { n: 'le zinc', c: 'Zn²⁺/Zn', E: -0.76 }, Fe: { n: 'le fer', c: 'Fe²⁺/Fe', E: -0.44 },
          Ni: { n: 'le nickel', c: 'Ni²⁺/Ni', E: -0.23 }, Sn: { n: 'l\'étain', c: 'Sn²⁺/Sn', E: -0.14 }, Cu: { n: 'le cuivre', c: 'Cu²⁺/Cu', E: 0.34 }
        };
        const s = pick([
          { t: 'Sur une terrasse, Léa voit des vis en acier dans une tôle en aluminium', a: 'Al', b: 'Fe' },
          { t: 'Dans un local technique humide, Tom trouve un collier en acier galvanisé, donc couvert de zinc, serré sur un tube en cuivre', a: 'Zn', b: 'Cu' },
          { t: 'En ouvrant un ballon d\'eau chaude, Inès examine l\'anode en magnésium et la cuve en acier', a: 'Mg', b: 'Fe' },
          { t: 'Dans un échangeur, Karim constate que des ailettes en aluminium sont serties sur des tubes en cuivre', a: 'Al', b: 'Cu' },
          { t: 'Sur une carte électronique, Jade remarque une soudure à l\'étain sur une piste en cuivre', a: 'Sn', b: 'Cu' },
          { t: 'Dans un atelier, Paul contrôle une pièce en acier revêtue de nickel, puis rayée jusqu\'à l\'acier', a: 'Fe', b: 'Ni' },
          { t: 'Dans une chaufferie, Sami relie un tube en acier à un tube en cuivre', a: 'Fe', b: 'Cu' }
        ]);
        const k = pick([
          'Il faut connaître le métal menacé et l\'importance du risque.',
          'La condensation mouille l\'assemblage, donc le risque de corrosion est réel.',
          'Le client demande si cet assemblage peut durer.'
        ]);
        const x = M[s.a], y = M[s.b], d = parseFloat((y.E - x.E).toFixed(2));
        const p = [Math.abs(x.E) + Math.abs(y.E), Math.abs(Math.abs(x.E) - Math.abs(y.E))].filter(v => Math.abs(v - d) > 0.02);
        return {
          statement: `${s.t}. ${k}<br/><br/>Données à 25 °C : $E^\\circ$(${x.c}) = ${nb(x.E, 2).replace('-', '−')} V ; $E^\\circ$(${y.c}) = ${nb(y.E, 2).replace('-', '−')} V.<br/><br/><strong>Quel est l'écart de potentiel entre les deux couples, en V, au centième ?</strong>`,
          answer: d, tolerance: 0.01, unit: 'V', pieges: p,
          hint: 'Soustrais le potentiel le plus bas du potentiel le plus haut. Si le plus bas est négatif, garde son signe et mets-le entre parenthèses.',
          solution: [
            `Le potentiel le plus haut est celui du couple ${y.c}. Le plus bas est celui du couple ${x.c}.`,
            `Écart de potentiel :$$\\begin{aligned} \\Delta E &= ${y.E < 0 ? '(' : ''}${fr(y.E, 2)}${y.E < 0 ? ')' : ''} - (${fr(x.E, 2)}) \\\\[8pt] \\Delta E &= ${fr(d, 2)}\\ \\text{V} \\end{aligned}$$`,
            `Le métal attaqué est ${x.n}, dont le potentiel est le plus bas.`
          ]
        };
      }
    },
    {
      titre: 'Masse de métal rongée',
      source: null,
      generate() {
        const c = pick([
          { t: 'L\'anode en magnésium d\'un ballon d\'eau chaude débite un courant de protection', m: 'magnésium', M: 24.3, i: [3, 12], j: [200, 700] },
          { t: 'Un bloc de zinc protège la charpente en acier d\'un bassin extérieur et débite un courant', m: 'zinc', M: 65.4, i: [20, 80], j: [180, 500] },
          { t: 'Un tube en acier enterré touche une prise de terre en cuivre. Il en résulte un courant de corrosion', m: 'fer', M: 55.8, i: [2, 9], j: [300, 900] }
        ]);
        const I = rand(c.i[0], c.i[1]), j = 10 * rand(c.j[0] / 10, c.j[1] / 10);
        const Q = Math.round(I * j * 86.4), ne = parseFloat((Q / 96500).toFixed(3)), n = parseFloat((ne / 2).toFixed(3));
        const m = parseFloat((n * c.M).toFixed(1));
        return {
          statement: `${c.t} de ${I} mA en moyenne, pendant ${j} jours. Chaque atome de ${c.m} perd 2 électrons et passe dans l'eau sous forme d'ion.<br/><br/>L'exploitant veut estimer la perte de métal pour prévoir le remplacement.<br/><br/>Données : $F$ = 96 500 C/mol ; masse molaire du ${c.m} : ${nb(c.M, 1)} g/mol.<br/><br/><strong>Quelle masse de ${c.m} a disparu, en g, arrondie au dixième ?</strong>`,
          answer: m, tolerance: Math.max(0.1, 0.012 * m), unit: 'g',
          pieges: [2 * m, 4 * m, m / 24],
          hint: 'Calcule la charge en coulombs, avec l\'intensité en ampères et la durée en secondes. Déduis-en la quantité d\'électrons, puis divise par 2 pour avoir celle du métal.',
          solution: [
            `Charge échangée :$$\\begin{aligned} Q &= I \\times t \\\\[8pt] Q &= ${fr(I / 1000, 3)} \\times ${j} \\times 24 \\times 3600 \\\\[8pt] Q &= ${Q}\\ \\text{C} \\end{aligned}$$`,
            `Quantité d'électrons :$$n_{\\text{e}} = \\dfrac{Q}{F} = \\dfrac{${Q}}{96500} = ${fr(ne, 3)}\\ \\text{mol}$$`,
            `Un atome de métal libère 2 électrons :$$n = \\dfrac{${fr(ne, 3)}}{2} = ${fr(n, 3)}\\ \\text{mol}$$`,
            `Masse perdue :$$m = ${fr(n, 3)} \\times ${fr(c.M, 1)} = ${fr(m, 1)}\\ \\text{g}$$`
          ]
        };
      }
    },
    {
      titre: 'Potentiel d\'une électrode avec la relation de Nernst',
      source: null,
      generate() {
        const c = pick([{ m: 'cuivre', s: 'Cu²⁺', E: 0.34 }, { m: 'zinc', s: 'Zn²⁺', E: -0.76 }, { m: 'fer', s: 'Fe²⁺', E: -0.44 }, { m: 'nickel', s: 'Ni²⁺', E: -0.23 }]);
        const C = pick([0.1, 0.05, 0.02, 0.01, 0.005, 0.002, 0.001]);
        const lieu = pick(['Au laboratoire du lycée, Emma fabrique une pile', 'Dans un centre d\'essais de corrosion, Rayan prépare une électrode']);
        const l = parseFloat(Math.log10(C).toFixed(2)), E = parseFloat((c.E + 0.059 / 2 * l).toFixed(3));
        return {
          statement: `${lieu}. Une lame de ${c.m} plonge dans une solution qui contient des ions ${c.s} à la concentration de ${nb(C)} mol/L. La température est de 25 °C.<br/><br/>Le potentiel standard du couple est $E^\\circ = ${fr(c.E, 2)}$ V. Comme la solution est diluée, le potentiel réel est différent.<br/><br/><strong>Quel est le potentiel de cette électrode, en V, au millième ?</strong>`,
          answer: E, tolerance: 0.003, unit: 'V',
          pieges: [c.E + 0.059 * l, c.E - 0.059 / 2 * l, c.E],
          hint: 'Utilise la relation de Nernst. Chaque ion échange 2 électrons. Le logarithme d\'un nombre plus petit que 1 est négatif.',
          solution: [
            `Demi-équation : l'ion ${c.s} capte 2 électrons, donc $n = 2$.`,
            `Relation de Nernst :$$\\begin{aligned} E &= E^\\circ + \\dfrac{0{,}059}{2} \\times \\log(${fr(C)}) \\\\[8pt] E &= ${fr(c.E, 2)} + 0{,}0295 \\times (${fr(l, 2)}) \\\\[8pt] E &= ${fr(E, 3)}\\ \\text{V} \\end{aligned}$$`,
            'Le potentiel baisse quand la solution est diluée : le métal passe plus facilement en solution.'
          ]
        };
      }
    },
    {
      titre: 'Un échangeur en aluminium sur un réseau en cuivre',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2025',
      enonce: 'Dans un centre aquatique, la tuyauterie est en cuivre. Au contact de l\'eau, une petite partie du cuivre passe en solution sous forme d\'ions Cu²⁺. Un fournisseur propose un échangeur en aluminium, moins cher.<br/><br/>Données : $E^\\circ$(Cu²⁺/Cu) = 0,34 V ; $E^\\circ$(Al³⁺/Al) = −1,66 V. La documentation admet que la corrosion est négligeable si l\'écart de potentiel est inférieur à 200 mV.<br/><br/><strong>1. Écris les deux demi-équations, puis l\'équation de la réaction entre l\'aluminium et les ions Cu²⁺.<br/>2. Le risque de corrosion est-il négligeable ?<br/>3. Propose deux solutions à l\'installateur.</strong>',
      correction: [
        '<strong>1.</strong> L\'aluminium, au potentiel le plus bas, s\'oxyde :$$\\text{Al} \\rightarrow \\text{Al}^{3+} + 3\\,\\text{e}^-$$Les ions cuivre sont réduits :$$\\text{Cu}^{2+} + 2\\,\\text{e}^- \\rightarrow \\text{Cu}$$Pour échanger 6 électrons de chaque côté, on multiplie la première par 2 et la seconde par 3 :$$2\\,\\text{Al} + 3\\,\\text{Cu}^{2+} \\rightarrow 2\\,\\text{Al}^{3+} + 3\\,\\text{Cu}$$Vérification des charges : 6 charges positives de chaque côté.',
        '<strong>2.</strong> Écart de potentiel :$$\\begin{aligned} \\Delta E &= 0{,}34 - (-1{,}66) \\\\[8pt] \\Delta E &= 2{,}00\\ \\text{V} = 2000\\ \\text{mV} \\end{aligned}$$C\'est dix fois plus que la limite de 200 mV : le risque est important. En pratique, l\'aluminium se couvre d\'une couche d\'oxyde qui le protège en partie, mais le cuivre qui se dépose crée des points d\'attaque et des perçages.',
        '<strong>3.</strong> La meilleure solution est de choisir un échangeur compatible avec le cuivre, par exemple en cuivre ou en acier inoxydable.<br/><br/>Sinon, on isole électriquement les deux métaux avec des raccords diélectriques et on traite l\'eau avec un inhibiteur de corrosion adapté. Cette solution est moins sûre, car les ions Cu²⁺ circulent toujours avec l\'eau.'
      ]
    },
    {
      titre: 'De la boue noire dans les radiateurs',
      type: 'libre',
      source: null,
      enonce: 'Dans un immeuble, les radiateurs en acier chauffent mal en bas. En purgeant, le technicien obtient une eau noire. Cette boue est de la magnétite, Fe₃O₄. Le compteur d\'appoint montre que l\'on ajoute 6 m³ d\'eau de ville par an dans ce circuit fermé.<br/><br/>L\'eau de ville contient environ 10 mg/L de dioxygène dissous. On admet que ce dioxygène attaque le fer selon :$$3\\,\\text{Fe} + 2\\,\\text{O}_{2} \\rightarrow \\text{Fe}_{3}\\text{O}_{4}$$Masses molaires : Fe 55,8 g/mol ; O 16,0 g/mol.<br/><br/><strong>1. Dans cette réaction, quelle espèce est l\'oxydant ?<br/>2. Calcule la masse de dioxygène apportée par an, puis sa quantité de matière.<br/>3. Déduis-en la masse de fer attaquée et la masse de boue formée.<br/>4. Que conseilles-tu au syndic ?</strong>',
      correction: [
        '<strong>1.</strong> Le dioxygène capte les électrons du fer : c\'est l\'oxydant. Le fer est le réducteur.',
        '<strong>2.</strong> Masse de dioxygène dans 6 000 L :$$m = 6000 \\times 10 = 60000\\ \\text{mg} = 60\\ \\text{g}$$Quantité de matière, avec $M = 32{,}0$ g/mol :$$n = \\dfrac{60}{32{,}0} = 1{,}88\\ \\text{mol}$$',
        '<strong>3.</strong> Il faut 3 moles de fer pour 2 moles de dioxygène :$$n_{\\text{Fe}} = \\dfrac{3}{2} \\times 1{,}88 = 2{,}82\\ \\text{mol}$$Masse de fer :$$m_{\\text{Fe}} = 2{,}82 \\times 55{,}8 = 157\\ \\text{g}$$La boue contient ce fer et le dioxygène capté :$$157 + 60 = 217\\ \\text{g}$$',
        '<strong>4.</strong> La cause est l\'appoint d\'eau : il faut chercher et réparer la fuite, et vérifier le vase d\'expansion et la soupape. Ensuite, on nettoie le réseau, on pose un pot à boues magnétique et on ajoute un inhibiteur de corrosion. Un compteur sur le remplissage permet de surveiller les appoints.'
      ]
    },
    {
      titre: 'La pile à combustible d\'un immeuble',
      type: 'libre',
      source: null,
      enonce: 'Une pile à combustible produit à la fois de l\'électricité et de la chaleur pour un petit immeuble. Elle reçoit du dihydrogène d\'un côté et du dioxygène de l\'autre. Les couples sont H⁺/H₂ (0,00 V) et O₂/H₂O (1,23 V).<br/><br/>Donnée : $F$ = 96 500 C/mol.<br/><br/><strong>1. Écris les deux demi-équations et l\'équation globale.<br/>2. Quelle est la tension théorique d\'une cellule dans les conditions standard ?<br/>3. En fonctionnement, une cellule délivre 0,70 V. Quelle énergie électrique, en kJ, fournit 1 mol de dihydrogène ?<br/>4. Pourquoi assemble-t-on des dizaines de cellules en série ?</strong>',
      correction: [
        '<strong>1.</strong> À l\'anode, le dihydrogène s\'oxyde :$$\\text{H}_{2} \\rightarrow 2\\,\\text{H}^{+} + 2\\,\\text{e}^-$$À la cathode, le dioxygène est réduit :$$\\text{O}_{2} + 4\\,\\text{H}^{+} + 4\\,\\text{e}^- \\rightarrow 2\\,\\text{H}_{2}\\text{O}$$On double la première et on additionne :$$2\\,\\text{H}_{2} + \\text{O}_{2} \\rightarrow 2\\,\\text{H}_{2}\\text{O}$$',
        '<strong>2.</strong>$$U = 1{,}23 - 0{,}00 = 1{,}23\\ \\text{V}$$',
        '<strong>3.</strong> Une mole de dihydrogène libère 2 moles d\'électrons :$$Q = 2 \\times 96500 = 193000\\ \\text{C}$$Énergie électrique :$$E = U \\times Q = 0{,}70 \\times 193000 = 135100\\ \\text{J} \\approx 135\\ \\text{kJ}$$',
        '<strong>4.</strong> Une cellule ne délivre que 0,70 V environ. En série, les tensions s\'ajoutent : 60 cellules donnent 42 V, une valeur utilisable par un onduleur.'
      ]
    }
  ],

  probleme: {
    context: 'Le ballon d\'eau chaude d\'un camping est une cuve en acier émaillé, protégée par une anode en magnésium de 500 g. L\'émail a quelques défauts : l\'eau y touche l\'acier. Le courant de protection est en moyenne de 10 mA. La moitié seulement du magnésium fournit ce courant ; le reste réagit directement avec l\'eau.<br/><br/>Données : $E^\\circ$(Mg²⁺/Mg) = −2,37 V ; $E^\\circ$(Fe²⁺/Fe) = −0,44 V ; $E^\\circ$(Cu²⁺/Cu) = 0,34 V ; masse molaire du magnésium 24,3 g/mol ; $F$ = 96 500 C/mol ; une année compte 365 jours.',
    tasks: [
      'Écrire la demi-équation du magnésium et expliquer pourquoi il protège l\'acier.',
      'Calculer la quantité d\'électrons que l\'anode peut fournir pour la protection.',
      'Calculer la charge électrique disponible.',
      'En déduire la durée de vie théorique de l\'anode, en années.',
      'Le réseau du camping est en cuivre. Expliquer pourquoi il faut des raccords isolants entre le ballon et les tubes.'
    ],
    solutions: [
      'Le magnésium s\'oxyde :$$\\text{Mg} \\rightarrow \\text{Mg}^{2+} + 2\\,\\text{e}^-$$Son potentiel (−2,37 V) est bien plus bas que celui du fer (−0,44 V). Il cède ses électrons à la cuve, qui reste sous forme de métal : l\'acier n\'est pas attaqué.',
      'Magnésium utile à la protection : 250 g.$$\\begin{aligned} n_{\\text{Mg}} &= \\dfrac{250}{24{,}3} = 10{,}29\\ \\text{mol} \\end{aligned}$$Chaque atome fournit 2 électrons :$$n_{\\text{e}} = 2 \\times 10{,}29 = 20{,}58\\ \\text{mol}$$',
      'Charge disponible :$$\\begin{aligned} Q &= n_{\\text{e}} \\times F \\\\[8pt] Q &= 20{,}58 \\times 96500 \\\\[8pt] Q &= 1{,}986 \\times 10^{6}\\ \\text{C} \\end{aligned}$$',
      'Durée, avec une intensité de 0,010 A :$$\\begin{aligned} t &= \\dfrac{Q}{I} = \\dfrac{1{,}986 \\times 10^{6}}{0{,}010} \\\\[8pt] t &= 1{,}986 \\times 10^{8}\\ \\text{s} \\end{aligned}$$Une année compte $365 \\times 24 \\times 3600 = 3{,}15 \\times 10^{7}$ s :$$\\dfrac{1{,}986 \\times 10^{8}}{3{,}15 \\times 10^{7}} = 6{,}3\\ \\text{ans}$$',
      'L\'écart entre le fer et le cuivre est de $0{,}34 - (-0{,}44) = 0{,}78$ V. Reliée directement au cuivre, la cuve en acier devient l\'anode d\'une grande pile. L\'anode en magnésium doit alors protéger aussi cette liaison : son courant augmente et elle s\'use beaucoup plus vite.<br/><br/>Un raccord diélectrique coupe le passage des électrons entre les deux métaux.'
    ],
    finalAnswer: 'L\'anode durerait environ 6 ans dans ces conditions. Le courant réel dépend de l\'eau, de la température et de l\'état de l\'émail : il faut contrôler l\'anode régulièrement, selon la notice du fabricant, et la changer avant qu\'elle soit usée.'
  }
});
