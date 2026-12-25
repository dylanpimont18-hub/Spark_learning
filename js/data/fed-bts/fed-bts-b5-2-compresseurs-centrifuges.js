/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b5-2-compresseurs-centrifuges.js
   Génie climatique : compresseurs centrifuges
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b5-2-compresseurs-centrifuges',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Compresseurs centrifuges',
  subtitle: 'Principe, vitesse périphérique et domaine d\'emploi',
  keywords: ['Compresseur centrifuge', 'Roue à aubes', 'Diffuseur', 'Vitesse périphérique', 'Pompage', 'Groupe froid de forte puissance'],

  cours: {
    intro: 'Un réseau de froid urbain refroidit des dizaines d\'immeubles depuis une seule centrale. Il faudrait un très grand nombre de compresseurs à piston pour faire circuler autant de fluide frigorigène.<br/><br/>On utilise plutôt quelques compresseurs centrifuges. Leur roue tourne très vite et traite un grand débit dans un volume réduit.',
    principe: 'Un compresseur volumétrique enferme le gaz et réduit son volume. Un compresseur centrifuge, lui, laisse passer le gaz en continu et lui donne de la vitesse.<br/><br/><strong>Dans la roue.</strong> Le gaz entre au centre et ressort à la périphérie. La roue lui donne beaucoup de vitesse, et sa pression commence déjà à monter.<br/><br/><strong>Dans le diffuseur.</strong> La section de passage augmente et le gaz ralentit. L\'énergie de vitesse devient de la pression.<br/><br/><strong>Vitesse périphérique.</strong> L\'énergie donnée à chaque kilogramme de gaz varie comme le carré de la vitesse en bout de roue. Une petite roue doit donc tourner très vite.<br/><br/><strong>Pompage.</strong> Si le débit devient trop faible, le gaz ne suit plus les aubes et revient en arrière par à-coups. Ce phénomène, le pompage, fait vibrer la machine et peut la détruire. On l\'évite en gardant un débit minimal, par la vitesse variable, des aubes mobiles à l\'entrée ou un retour de gaz vers l\'aspiration.<br/><br/><strong>Domaine d\'emploi.</strong> Le centrifuge convient aux grands débits et aux écarts de pression modérés : groupes d\'eau glacée de forte puissance, réseaux de froid, industrie. Pour un écart de pression plus grand, on place plusieurs roues en série.',
    diagram: {
      title: 'La vitesse devient de la pression',
      svg: `
        <svg viewBox="0 0 360 270" role="img" aria-labelledby="cc-t cc-d">
          <title id="cc-t">Évolution de la vitesse et de la pression du gaz dans un compresseur centrifuge</title>
          <desc id="cc-d">Le trajet du gaz est divisé en deux zones, la roue puis le diffuseur. La vitesse augmente dans la roue et diminue dans le diffuseur. La pression augmente dans la roue, puis encore dans le diffuseur.</desc>
          <text class="texte" x="115" y="22" font-size="13" text-anchor="middle">Roue</text>
          <text class="texte" x="255" y="22" font-size="13" text-anchor="middle">Diffuseur</text>
          <path class="pointille" d="M185 32V244M325 32V244"/>
          <path class="axe" d="M45 34V130H346M45 146V244H346"/>
          <path class="froid" d="M45 116C95 112 140 80 185 52C230 82 275 104 325 110"/>
          <path class="chaud" d="M45 232C100 230 145 214 185 198C230 176 275 164 325 160"/>
          <text class="texte" x="54" y="62" font-size="13">Vitesse du gaz</text>
          <text class="texte" x="54" y="172" font-size="13">Pression du gaz</text>
          <text class="texte-doux" x="45" y="263" font-size="13" text-anchor="middle">Entrée</text>
          <text class="texte-doux" x="325" y="263" font-size="13" text-anchor="middle">Sortie</text>
        </svg>`,
      caption: 'La roue augmente la vitesse et déjà une partie de la pression ; le diffuseur transforme ensuite la vitesse en pression.'
    },
    definitions: [
      { term: 'Roue à aubes', def: 'Pièce tournante qui aspire le gaz près de son axe et le rejette à sa périphérie, à grande vitesse.' },
      { term: 'Diffuseur', def: 'Passage fixe placé autour de la roue. Sa section augmente : le gaz ralentit et sa pression monte.' },
      { term: 'Vitesse périphérique $u$', def: 'Vitesse d\'un point situé au bord de la roue, en m/s. Elle dépend du diamètre et de la vitesse de rotation.' },
      { term: 'Pompage', def: 'Fonctionnement instable à trop faible débit : le gaz va et vient dans la machine, avec du bruit et des vibrations.' },
      { term: 'Étage de compression', def: 'Ensemble formé par une roue et son diffuseur. Plusieurs étages en série donnent un écart de pression plus grand.' }
    ],
    formulas: [
      { tex: 'u = \\pi \\times D \\times \\dfrac{N}{60}', legende: '$u$ : vitesse périphérique (m/s)<br/>$D$ : diamètre de la roue (m)<br/>$N$ : vitesse de rotation (tr/min)' },
      { tex: '\\Delta h = \\psi \\times \\dfrac{u^2}{1000}', legende: '$\\Delta h$ : énergie donnée à 1 kg de gaz par un étage (kJ/kg)<br/>$\\psi$ : coefficient de la roue, donné par le constructeur, sans unité<br/>$u$ : vitesse périphérique (m/s)' },
      { tex: 'P = q_m \\times \\Delta h', legende: '$P$ : puissance donnée au gaz (kW)<br/>$q_m$ : débit massique (kg/s)<br/>$\\Delta h$ : énergie donnée à 1 kg de gaz (kJ/kg)' }
    ],
    method: {
      title: 'Étudier la roue d\'un compresseur centrifuge',
      steps: [
        'Relever le diamètre de la roue en mètres et la vitesse de rotation en tours par minute.',
        'Diviser la vitesse de rotation par 60, puis calculer la vitesse périphérique.',
        'Vérifier l\'ordre de grandeur : de 150 à 300 m/s dans la plupart des groupes froids.',
        'Calculer l\'énergie donnée à chaque kilogramme de gaz avec le carré de la vitesse périphérique.',
        'Comparer cette énergie à celle demandée par le cycle frigorifique, et prévoir plusieurs étages si elle ne suffit pas.'
      ]
    },
    example: {
      statement: 'La roue d\'un groupe froid de forte puissance mesure 0,35 m de diamètre et tourne à 12 000 tr/min. Son coefficient vaut 0,55. Le débit de fluide est de 6 kg/s.<br/><br/>Calculer la vitesse périphérique, l\'énergie donnée à chaque kilogramme de gaz et la puissance reçue par le gaz.',
      steps: [
        'Vitesse périphérique :$$\\begin{aligned} u &= \\pi \\times 0{,}35 \\times \\dfrac{12\\,000}{60} \\\\[8pt] u &= 220\\ \\text{m/s} \\end{aligned}$$',
        'Énergie donnée à 1 kg de gaz :$$\\Delta h = 0{,}55 \\times \\dfrac{220^2}{1000} = 26{,}6\\ \\text{kJ/kg}$$',
        'Puissance reçue par le gaz :$$P = 6 \\times 26{,}6 = 160\\ \\text{kW}$$'
      ],
      answer: 'Le bord de la roue se déplace à 220 m/s, soit environ 790 km/h. Chaque kilogramme de gaz reçoit 26,6 kJ, et le gaz reçoit au total environ 160 kW.'
    },
    piege: '<strong>Oublier que l\'énergie dépend du carré de la vitesse.</strong> Si la vitesse de rotation baisse de 10 %, l\'énergie donnée au gaz baisse de 19 %, et non de 10 %.<br/><br/>La machine peut alors ne plus fournir l\'écart de pression demandé par le condenseur. C\'est pourquoi un centrifuge ne peut pas ralentir autant qu\'on veut quand il fait chaud dehors.',
    recap: [
      'Un compresseur centrifuge donne de la vitesse au gaz dans une roue, puis transforme cette vitesse en pression dans un diffuseur.',
      'Une partie de la pression est déjà gagnée dans la roue.',
      'L\'énergie donnée au gaz varie comme le carré de la vitesse périphérique.',
      'Il convient aux grands débits et aux écarts de pression modérés, donc aux fortes puissances.',
      'À trop faible débit, le pompage apparaît : la régulation doit garder un débit minimal.'
    ]
  },

  quiz: [
    {
      q: 'Que se passe-t-il dans le diffuseur d\'un compresseur centrifuge ?',
      options: [
        'Le gaz accélère et sa pression baisse',
        'Le gaz est enfermé et son volume est réduit',
        'Le gaz ralentit et sa pression monte',
        'Le gaz se condense et cède sa chaleur'
      ],
      answer: 2,
      correction: 'La section de passage augmente, donc le gaz ralentit, et son énergie de vitesse devient de la pression. Enfermer le gaz et réduire son volume est le principe des compresseurs volumétriques.'
    },
    {
      q: 'Pour quelle installation un compresseur centrifuge est-il le mieux adapté ?',
      options: [
        'La climatisation d\'un studio de 25 m²',
        'La centrale de froid d\'un quartier d\'affaires',
        'La chambre froide d\'une petite boulangerie',
        'La pompe à chaleur d\'une maison individuelle'
      ],
      answer: 1,
      correction: 'Le centrifuge convient aux grands débits de fluide, donc aux fortes puissances. Pour les trois autres cas, le débit serait trop petit : un compresseur scroll ou à piston est plus adapté.'
    },
    {
      q: 'Une roue de 0,30 m de diamètre tourne à 12 000 tr/min. Quelle est sa vitesse périphérique ?',
      options: ['188 m/s', '94 m/s', '60 m/s', '11 310 m/s'],
      answer: 0,
      correction: 'On passe en tours par seconde :$$u = \\pi \\times 0{,}30 \\times \\dfrac{12\\,000}{60} = 188\\ \\text{m/s}$$Sans diviser par 60, on trouve 11 310 m/s. Avec le rayon au lieu du diamètre, on trouve 94 m/s.'
    },
    {
      q: 'On augmente de 10 % la vitesse de rotation d\'une roue. De combien augmente l\'énergie donnée à chaque kilogramme de gaz ?',
      options: ['De 10 %', 'De 5 %', 'De 33 %', 'De 21 %'],
      answer: 3,
      correction: 'L\'énergie varie comme le carré de la vitesse :$$1{,}10^2 = 1{,}21$$soit 21 % de plus. L\'augmentation de 33 % correspondrait au cube, qui concerne la puissance totale.'
    },
    {
      q: 'La nuit, le besoin de froid devient très faible. Quel risque court un compresseur centrifuge mal régulé ?',
      options: [
        'La cavitation, car le liquide bout dans la roue',
        'Le givrage, car le diffuseur passe sous 0 °C',
        'Le pompage, car le débit de gaz est trop faible',
        'Le coup de bélier, car les clapets se ferment vite'
      ],
      answer: 2,
      correction: 'À faible débit, l\'écoulement décroche des aubes et le gaz revient en arrière par à-coups : c\'est le pompage. La cavitation concerne les pompes, où circule un liquide.'
    },
    {
      q: 'Deux roues ont la même vitesse de rotation. La seconde a un diamètre double. Que peut-on dire de sa vitesse périphérique ?',
      options: [
        'Elle est deux fois plus grande',
        'Elle est quatre fois plus grande',
        'Elle est égale à celle de la première',
        'Elle est deux fois plus petite'
      ],
      answer: 0,
      correction: 'La vitesse périphérique est proportionnelle au diamètre. Le facteur quatre s\'applique à l\'énergie donnée à chaque kilogramme de gaz, qui dépend du carré de cette vitesse.'
    },
    {
      q: 'Pourquoi place-t-on parfois deux roues en série dans un même compresseur ?',
      options: [
        'Pour doubler le débit de gaz sans changer la pression',
        'Pour obtenir un écart de pression plus grand',
        'Pour supprimer le condenseur de la machine',
        'Pour garder une roue de secours en cas de panne'
      ],
      answer: 1,
      correction: 'Chaque étage ajoute son énergie au gaz : l\'écart de pression total est plus grand. Pour doubler le débit, on placerait les roues en parallèle.'
    },
    {
      q: 'Quelle différence de principe y a-t-il entre un ventilateur centrifuge et un compresseur centrifuge ?',
      options: [
        'Aucune, mais le compresseur atteint des vitesses et des pressions bien plus élevées',
        'Le ventilateur enferme l\'air, alors que le compresseur le laisse passer en continu',
        'Le compresseur aspire par la périphérie, alors que le ventilateur aspire au centre',
        'Le ventilateur utilise une roue à aubes, alors que le compresseur utilise une spirale'
      ],
      answer: 0,
      correction: 'Les deux machines aspirent le gaz au centre d\'une roue et le rejettent à la périphérie. Ce sont les vitesses, les pressions et le fluide qui changent. La spirale mobile appartient au compresseur scroll.'
    }
  ],

  exercices: [
    {
      titre: 'Vitesse en bout de roue',
      source: null,
      generate() {
        const c = pick([
          { t: 'd\'un groupe froid de réseau urbain', d: [36, 48], n: [8, 10] },
          { t: 'd\'un groupe d\'eau glacée d\'aéroport', d: [22, 28], n: [15, 18] },
          { t: 'd\'un petit centrifuge à paliers magnétiques, installé dans un hôpital', d: [11, 14], n: [28, 34] }
        ]);
        const d = rand(c.d[0], c.d[1]) / 100, n = 1000 * rand(c.n[0], c.n[1]);
        const u = Math.round(Math.PI * d * n / 60);
        return {
          statement: `Une équipe de maintenance prépare le contrôle vibratoire ${c.t}. La roue du compresseur mesure ${nb(d, 2)} m de diamètre et tourne à ${nb(n)} tr/min.<br/><br/>La fiche de contrôle demande la vitesse atteinte au bord de la roue.<br/><br/><strong>Quelle est la vitesse périphérique, en m/s, arrondie à l'unité ?</strong>`,
          answer: u, tolerance: 2, unit: 'm/s',
          pieges: [u / 2, u * 60, d * n / 60],
          hint: 'En un tour, le bord de la roue parcourt un périmètre. Combien de tours fait-elle en une seconde ?',
          solution: [
            `Vitesse périphérique :$$\\begin{aligned} u &= \\pi \\times D \\times \\dfrac{N}{60} \\\\[8pt] u &= \\pi \\times ${fr(d, 2)} \\times \\dfrac{${n}}{60} \\\\[8pt] u &= ${u}\\ \\text{m/s} \\end{aligned}$$`,
            'Cette valeur est dans la plage habituelle des groupes froids, entre 150 et 300 m/s.'
          ]
        };
      }
    },
    {
      titre: 'Énergie donnée au gaz',
      source: null,
      generate() {
        const c = pick([
          { t: 'La centrale de froid d\'un hôpital', u: [170, 230] },
          { t: 'Une usine de semi-conducteurs', u: [200, 270] },
          { t: 'Un grand centre de données', u: [180, 250] }
        ]);
        const u = rand(c.u[0], c.u[1]), k = randFloat(0.5, 0.65, 2);
        const h = parseFloat((k * u * u / 1000).toFixed(1));
        return {
          statement: `${c.t} compare deux compresseurs centrifuges à un étage. Pour le premier, le constructeur annonce une vitesse périphérique de ${u} m/s et un coefficient de roue de ${nb(k, 2)}.<br/><br/>Le bureau d'études veut comparer cette machine à l'énergie demandée par le cycle frigorifique.<br/><br/><strong>Quelle énergie la roue donne-t-elle à chaque kilogramme de gaz, en kJ/kg, arrondie au dixième ?</strong>`,
          answer: h, tolerance: Math.max(0.2, 0.01 * h), unit: 'kJ/kg',
          pieges: [k * u, u * u / 1000, k * u * u / 2000],
          hint: 'La vitesse intervient au carré. Le résultat du calcul est en J/kg : pense à passer en kJ/kg.',
          solution: [
            `Énergie donnée à 1 kg de gaz :$$\\begin{aligned} \\Delta h &= \\psi \\times \\dfrac{u^2}{1000} \\\\[8pt] \\Delta h &= ${fr(k, 2)} \\times \\dfrac{${u}^2}{1000} \\\\[8pt] \\Delta h &= ${fr(h, 1)}\\ \\text{kJ/kg} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Vitesse de rotation à régler',
      source: null,
      generate() {
        const c = pick([
          { t: 'un groupe froid de centre commercial', d: [20, 28] },
          { t: 'une centrale de froid industrielle', d: [32, 45] },
          { t: 'un groupe compact pour une tour de bureaux', d: [12, 17] }
        ]);
        const d = rand(c.d[0], c.d[1]) / 100, u = 5 * rand(36, 48);
        const n = Math.round(60 * u / (Math.PI * d) / 10) * 10;
        return {
          statement: `Paul règle le variateur du compresseur centrifuge qui équipe ${c.t}. Pour vaincre la pression du condenseur ce jour-là, le bord de la roue doit atteindre ${u} m/s. La roue a un diamètre de ${nb(d, 2)} m.<br/><br/><strong>À quelle vitesse de rotation faut-il régler le compresseur, en tr/min, arrondie à la dizaine ?</strong>`,
          answer: n, tolerance: Math.round(0.01 * n), unit: 'tr/min',
          pieges: [n / 60, n * 2, 60 * u / d],
          hint: 'Pars de la formule de la vitesse périphérique et isole la vitesse de rotation.',
          solution: [
            `On isole la vitesse de rotation :$$N = \\dfrac{60 \\times u}{\\pi \\times D}$$`,
            `Application numérique :$$\\begin{aligned} N &= \\dfrac{60 \\times ${u}}{\\pi \\times ${fr(d, 2)}} \\\\[8pt] N &\\approx ${n}\\ \\text{tr/min} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Quel compresseur pour quel bâtiment ?',
      type: 'libre', source: null,
      enonce: 'Un bureau d\'études doit proposer une technologie de compresseur pour trois projets : la climatisation d\'un cabinet dentaire (8 kW de froid), l\'eau glacée d\'un hôtel (350 kW de froid, avec des besoins très variables) et la centrale de froid d\'un campus (6 000 kW de froid, avec un besoin de base permanent).<br/><br/>Les technologies possibles sont le scroll, la vis et le centrifuge.<br/><br/><strong>Associe une technologie à chaque projet et justifie chaque choix.</strong>',
      correction: [
        '<strong>Cabinet dentaire : scroll.</strong> La puissance est faible, le débit de fluide aussi. Le scroll est compact et silencieux. Une roue centrifuge serait minuscule et devrait tourner beaucoup trop vite.',
        '<strong>Hôtel : vis, ou plusieurs scrolls en parallèle.</strong> Ces machines acceptent bien les faibles charges et leur puissance se règle facilement.',
        '<strong>Campus : centrifuge.</strong> Le débit de fluide est très grand et le besoin de base évite les fonctionnements prolongés à très faible charge, donc le pompage.<br/><br/>On répartit la puissance sur plusieurs machines. Une vis peut compléter l\'ensemble pour les petites charges.'
      ]
    },
    {
      titre: 'Un compresseur qui gronde',
      type: 'libre', source: null,
      enonce: 'Un soir d\'été, le groupe froid centrifuge d\'un centre commercial se met à gronder et à vibrer par à-coups. Le magasin vient de fermer : le besoin de froid est tombé à 15 % de la puissance nominale. Il fait encore 33 °C dehors et la pression de condensation est élevée. Le débit d\'eau glacée est normal.<br/><br/><strong>1. Quel phénomène est probablement en cause ?<br/>2. Pourquoi apparaît-il dans ces conditions ?<br/>3. Cite deux moyens de l\'éviter.</strong>',
      correction: [
        '<strong>1.</strong> Il s\'agit probablement du pompage du compresseur centrifuge.',
        '<strong>2.</strong> Le besoin de froid est très faible, donc le débit de gaz aussi. En même temps, la pression du condenseur reste élevée.<br/><br/>La roue ne pousse plus assez de gaz contre cette pression. L\'écoulement décroche et le gaz revient en arrière par à-coups.',
        '<strong>3.</strong> Moyens possibles :<br/>– régler le débit avec les aubes mobiles d\'entrée ou la vitesse, dans la zone stable donnée par le constructeur ;<br/>– renvoyer une partie du gaz vers l\'aspiration pour garder un débit minimal ;<br/>– baisser la pression de condensation, en augmentant le refroidissement du condenseur ;<br/>– confier les faibles charges à une machine plus petite.'
      ]
    }
  ],

  probleme: {
    context: 'Le bureau d\'études d\'un réseau de froid compare deux roues de même forme pour un compresseur centrifuge. La roue A a un diamètre de 0,42 m et tourne à 9 600 tr/min. La roue B a un diamètre de 0,30 m et tourne à 13 440 tr/min.<br/><br/>Les deux roues ont un coefficient de 0,55. Le cycle frigorifique demande 24 kJ par kilogramme de gaz. Pour des roues de même forme et de même vitesse périphérique, le débit est proportionnel au carré du diamètre. La roue A fournit 10 kg/s.',
    tasks: [
      'Calculer la vitesse périphérique de chaque roue.',
      'Calculer l\'énergie donnée à chaque kilogramme de gaz et vérifier qu\'elle suffit au cycle.',
      'Calculer le débit de la roue B.',
      'Quelle roue faut-il choisir si le réseau a besoin de 9 kg/s ? Donner un avantage et un inconvénient de la roue B.'
    ],
    solutions: [
      'Roue A :$$u = \\pi \\times 0{,}42 \\times \\dfrac{9600}{60} = 211\\ \\text{m/s}$$Roue B :$$u = \\pi \\times 0{,}30 \\times \\dfrac{13\\,440}{60} = 211\\ \\text{m/s}$$Les deux vitesses périphériques sont égales.',
      'Énergie donnée à 1 kg de gaz, identique pour les deux roues :$$\\Delta h = 0{,}55 \\times \\dfrac{211^2}{1000} = 24{,}5\\ \\text{kJ/kg}$$Cette valeur dépasse les 24 kJ/kg demandés : un étage suffit, avec une marge très faible.',
      'Le débit est proportionnel au carré du diamètre :$$\\begin{aligned} q_{m\\text{B}} &= 10 \\times \\left(\\dfrac{0{,}30}{0{,}42}\\right)^2 \\\\[8pt] q_{m\\text{B}} &= 5{,}1\\ \\text{kg/s} \\end{aligned}$$',
      'Il faut choisir la roue A, qui fournit 10 kg/s. La roue B n\'en fournit que 5,1 : il en faudrait deux en parallèle.<br/><br/>Avantage de la roue B : elle est plus petite. Inconvénient : elle tourne plus vite, ce qui demande un équilibrage et des paliers plus soignés.'
    ],
    finalAnswer: 'Les deux roues donnent la même énergie au gaz, 24,5 kJ/kg, car leurs vitesses périphériques sont égales. Seule la roue A fournit le débit demandé. La vitesse périphérique fixe la pression possible, la taille de la roue fixe le débit.'
  }
});
