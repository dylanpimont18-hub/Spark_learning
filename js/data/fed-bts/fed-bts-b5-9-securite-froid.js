/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b5-9-securite-froid.js
   Génie climatique : sécurité du circuit frigorifique
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b5-9-securite-froid',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Sécurité du circuit frigorifique',
  subtitle: 'Pressostats, soupape de sécurité et protection des personnes',
  keywords: ['Pressostat haute pression', 'Pressostat basse pression', 'Soupape de sécurité', 'Différentiel', 'Contrôleur de débit', 'Détection de fuite'],

  cours: {
    intro: 'Un dimanche d\'août, le ventilateur d\'un condenseur tombe en panne. Le compresseur continue de refouler, mais la chaleur ne part plus. La pression monte en quelques minutes.<br/><br/>Personne n\'est sur place. Ce sont les organes de sécurité qui doivent arrêter la machine, dans le bon ordre, avant qu\'un composant éclate.',
    principe: 'Chaque circuit a une <strong>pression maximale admissible</strong>, fixée par son fabricant. Les protections forment une échelle : la première qui agit est la moins brutale.<br/><br/><strong>1. Le pressostat haute pression</strong> est un contact électrique. Si la pression du refoulement atteint son réglage, il coupe le compresseur. La pression cesse de monter, et le fluide reste dans le circuit.<br/><br/><strong>2. La soupape de sécurité</strong> est mécanique. Elle s\'ouvre seulement si le pressostat n\'a pas suffi, ou si un incendie chauffe un réservoir à l\'arrêt. Elle rejette du fluide : on l\'évite tant qu\'on peut.<br/><br/><strong>Du côté de l\'aspiration</strong>, le pressostat basse pression coupe le compresseur quand la pression descend trop. Cela arrive en cas de manque de fluide, d\'évaporateur givré ou de débit d\'eau insuffisant.<br/><br/>Un pressostat de sécurité haute pression est souvent à <strong>réarmement manuel</strong> : quelqu\'un doit venir, chercher la cause, puis appuyer sur un bouton. Un redémarrage automatique cacherait la panne.',
    diagram: {
      title: 'L\'échelle des pressions',
      svg: `
        <svg viewBox="0 0 360 330" role="img" aria-labelledby="sf-t sf-d">
          <title id="sf-t">Réglages des organes de sécurité sur une échelle de pression</title>
          <desc id="sf-d">Un axe vertical de pression. Du haut vers le bas : pression maximale admissible et ouverture de la soupape à 30 bar, coupure du pressostat haute pression à 27 bar, remise en marche possible à 23 bar, zone de marche normale autour de 18 bar. Puis, côté aspiration, marche normale à 4 bar, remise en marche à 3,5 bar et coupure du pressostat basse pression à 2,5 bar.</desc>
          <path class="axe" d="M86 310V24M81.500 31L86 23L90.500 31"/>
          <path class="chaud" d="M80 48H104M80 82H104M80 124H104"/>
          <path class="trait" d="M80 166H104M80 212H104"/>
          <path class="froid" d="M80 246H104M80 284H104"/>
          <path class="pointille" d="M12 189H348"/>
          <text class="texte" x="72" y="52" font-size="13" text-anchor="end">30 bar</text><text class="texte" x="72" y="86" font-size="13" text-anchor="end">27 bar</text><text class="texte" x="72" y="128" font-size="13" text-anchor="end">23 bar</text><text class="texte" x="72" y="170" font-size="13" text-anchor="end">18 bar</text>
          <text class="texte" x="72" y="216" font-size="13" text-anchor="end">4 bar</text><text class="texte" x="72" y="250" font-size="13" text-anchor="end">3,5 bar</text><text class="texte" x="72" y="288" font-size="13" text-anchor="end">2,5 bar</text>
          <text class="texte" x="112" y="44" font-size="13">Pression maximale admissible,</text><text class="texte" x="112" y="60" font-size="13">ouverture de la soupape</text>
          <text class="texte" x="112" y="86" font-size="13">Coupure du pressostat HP</text>
          <text class="texte" x="112" y="128" font-size="13">Remise en marche possible (HP)</text>
          <text class="texte" x="112" y="170" font-size="13">Marche normale au refoulement</text>
          <text class="texte" x="112" y="216" font-size="13">Marche normale à l'aspiration</text>
          <text class="texte" x="112" y="250" font-size="13">Remise en marche possible (BP)</text>
          <text class="texte" x="112" y="288" font-size="13">Coupure du pressostat BP</text>
          <text class="texte-doux" x="98" y="24" font-size="13">Pression (sans échelle)</text>
        </svg>`,
      caption: 'Exemple de réglages pour un groupe d\'eau glacée. HP : haute pression. BP : basse pression.'
    },
    definitions: [
      { term: 'Pression maximale admissible', def: 'Pression la plus élevée que le circuit peut supporter en service, d\'après son fabricant. Elle est inscrite sur la plaque de l\'appareil.' },
      { term: 'Pressostat haute pression (HP)', def: 'Contact électrique qui arrête le compresseur quand la pression de refoulement devient trop forte.' },
      { term: 'Pressostat basse pression (BP)', def: 'Contact électrique qui arrête le compresseur quand la pression d\'aspiration devient trop faible.' },
      { term: 'Différentiel', def: 'Écart entre la pression de coupure et la pression qui permet la remise en marche.' },
      { term: 'Soupape de sécurité', def: 'Soupape à ressort, sans électricité. Elle s\'ouvre à sa pression de réglage et évacue du fluide pour protéger un récipient. Son échappement est conduit dans un endroit sans danger.' },
      { term: 'Contrôleur de débit', def: 'Détecteur placé sur le circuit d\'eau d\'un groupe. Sans débit suffisant, il arrête le compresseur, pour éviter que l\'eau gèle dans l\'évaporateur.' },
      { term: 'Limite pratique', def: 'Masse maximale de fluide par mètre cube de local qui n\'empêche pas les personnes de sortir en cas de fuite. Elle dépend du fluide.' }
    ],
    formulas: [
      { tex: 'p_{\\text{marche,HP}} = p_{\\text{coupure}} - \\Delta p', legende: 'Pressostat haute pression : la pression doit redescendre.<br/>$p_{\\text{coupure}}$ : pression de coupure (bar)<br/>$\\Delta p$ : différentiel (bar)' },
      { tex: 'p_{\\text{marche,BP}} = p_{\\text{coupure}} + \\Delta p', legende: 'Pressostat basse pression : la pression doit remonter.' },
      { tex: 'C = \\dfrac{m}{V}', legende: '$C$ : concentration si tout le fluide fuit dans le local (kg/m³)<br/>$m$ : masse de fluide du circuit (kg)<br/>$V$ : volume du local (m³)' }
    ],
    method: {
      title: 'Contrôler les réglages de sécurité d\'un groupe',
      steps: [
        'Lire la pression maximale admissible sur la plaque de l\'appareil.',
        'Vérifier l\'ordre : marche normale, puis coupure du pressostat HP, puis soupape, sans dépasser la pression maximale.',
        'Calculer les pressions de remise en marche avec les différentiels, dans le bon sens pour la HP et pour la BP.',
        'Provoquer une coupure pendant un essai et lire la pression réelle au manomètre.',
        'Vérifier que l\'échappement de la soupape est dégagé, puis noter les réglages dans le carnet d\'entretien.'
      ]
    },
    example: {
      statement: 'La plaque d\'un groupe d\'eau glacée indique une pression maximale admissible de 30 bar. Le cahier des charges demande que le pressostat haute pression coupe au plus tard à 90 % de cette valeur. Son différentiel est de 4 bar.<br/><br/>Le pressostat basse pression coupe à 2,5 bar, avec un différentiel de 1 bar.<br/><br/>À quelles pressions le compresseur est-il arrêté, et à quelles pressions peut-il redémarrer ?',
      steps: [
        'Coupure haute pression au plus tard :$$p_{\\text{coupure}} = 0{,}90 \\times 30 = 27\\ \\text{bar}$$',
        'Remise en marche côté haute pression :$$27 - 4 = 23\\ \\text{bar}$$',
        'Remise en marche côté basse pression :$$2{,}5 + 1 = 3{,}5\\ \\text{bar}$$'
      ],
      answer: 'Le compresseur s\'arrête si la haute pression atteint 27 bar ou si la basse pression tombe à 2,5 bar. Il peut redémarrer sous 23 bar d\'un côté et au-dessus de 3,5 bar de l\'autre, après réarmement si le pressostat est à réarmement manuel.'
    },
    piege: '<strong>Appliquer le différentiel dans le même sens aux deux pressostats.</strong> Le pressostat HP coupe en montant : la pression doit <strong>redescendre</strong>, on soustrait. Le pressostat BP coupe en descendant : la pression doit <strong>remonter</strong>, on ajoute.<br/><br/>Autre réflexe dangereux : relever le réglage du pressostat HP parce que « ça coupe tout le temps ». Une coupure répétée signale une panne, comme un condenseur sale ou un ventilateur arrêté.',
    recap: [
      'Le pressostat HP agit avant la soupape, et la soupape s\'ouvre au plus tard à la pression maximale admissible.',
      'Le pressostat BP protège contre le manque de fluide, le gel et le manque de débit.',
      'Côté HP, on soustrait le différentiel ; côté BP, on l\'ajoute.',
      'Une sécurité qui déclenche révèle une panne : on cherche la cause avant de réarmer.',
      'La masse de fluide rapportée au volume du local renseigne sur le danger en cas de fuite.'
    ]
  },

  quiz: [
    {
      q: 'La haute pression monte de façon anormale. Dans quel ordre les protections agissent-elles ?',
      options: [
        'La soupape s\'ouvre, puis le pressostat HP coupe',
        'Le pressostat HP coupe, puis la soupape s\'ouvre si besoin',
        'Le pressostat BP coupe, puis la soupape s\'ouvre si besoin',
        'Le pressostat HP et la soupape agissent en même temps'
      ],
      answer: 1,
      correction: 'Couper le compresseur suffit presque toujours et ne rejette pas de fluide. La soupape est réglée plus haut : elle n\'intervient que si l\'arrêt n\'a pas suffi.'
    },
    {
      q: 'Un pressostat BP coupe à 1,8 bar avec un différentiel de 0,7 bar. À quelle pression autorise-t-il la marche ?',
      options: ['1,1 bar', '1,8 bar', '2,5 bar', '2,6 bar'],
      answer: 2,
      correction: 'La pression doit remonter :$$1{,}8 + 0{,}7 = 2{,}5\\ \\text{bar}$$Soustraire le différentiel donne 1,1 bar : c\'est la règle du pressostat HP, appliquée au mauvais côté.'
    },
    {
      q: 'Quelle panne peut faire couper le pressostat haute pression ?',
      options: [
        'Un condenseur encrassé par des feuilles',
        'Un évaporateur couvert de givre',
        'Une fuite de fluide à l\'aspiration',
        'Une vanne électromagnétique fermée'
      ],
      answer: 0,
      correction: 'Un condenseur sale évacue mal la chaleur : la température et la pression de condensation montent. Les trois autres pannes réduisent l\'arrivée ou l\'évaporation du fluide et font baisser la basse pression.'
    },
    {
      q: 'Le pressostat basse pression a coupé un compresseur. Quelle cause est la plus probable ?',
      options: [
        'Le ventilateur du condenseur est arrêté',
        'Le circuit contient trop de fluide',
        'L\'air extérieur est très chaud',
        'Le circuit a perdu du fluide'
      ],
      answer: 3,
      correction: 'Avec trop peu de fluide, l\'évaporateur est mal alimenté et le compresseur fait chuter la pression d\'aspiration. Les trois autres causes agissent d\'abord sur la haute pression, en la faisant monter.'
    },
    {
      q: 'Pourquoi un pressostat de sécurité HP est-il souvent à réarmement manuel ?',
      options: [
        'Pour obliger quelqu\'un à chercher la cause',
        'Pour laisser à la soupape le temps de se refermer',
        'Pour réduire la consommation du compresseur',
        'Pour que le différentiel puisse être réglé'
      ],
      answer: 0,
      correction: 'Un redémarrage automatique remettrait en marche une machine en panne, encore et encore. Le réarmement manuel impose une intervention. La soupape, elle, reste fermée dans le cas normal.'
    },
    {
      q: 'Quelle différence y a-t-il entre un pressostat et une soupape de sécurité ?',
      options: [
        'Le pressostat évacue du fluide, la soupape coupe le moteur',
        'Le pressostat coupe le moteur, la soupape évacue du fluide',
        'Le pressostat protège l\'eau, la soupape protège le fluide',
        'Le pressostat agit à l\'arrêt, la soupape agit en marche'
      ],
      answer: 1,
      correction: 'Le pressostat ouvre un contact électrique. La soupape est mécanique et laisse sortir du fluide. C\'est elle qui protège aussi un réservoir à l\'arrêt, par exemple pendant un incendie.'
    },
    {
      q: 'Un groupe à 28 bar de pression maximale admissible a une soupape réglée à 28 bar. Quel réglage du pressostat HP convient ?',
      options: ['32 bar', '28 bar', '25 bar', '4 bar'],
      answer: 2,
      correction: 'Le pressostat doit couper avant l\'ouverture de la soupape, tout en laissant la machine marcher normalement. À 28 bar, les deux agiraient ensemble ; à 32 bar, la limite du circuit serait dépassée. Le réglage de 4 bar empêcherait tout démarrage.'
    },
    {
      q: 'Un technicien remplace un pressostat HP. La machine coupe chaque après-midi de canicule. Que doit-il faire en premier ?',
      options: [
        'Relever la pression de coupure du pressostat',
        'Ponter le pressostat jusqu\'à la fin de l\'été',
        'Réduire le différentiel pour redémarrer plus tôt',
        'Contrôler le condenseur et son ventilateur'
      ],
      answer: 3,
      correction: 'La coupure montre que la chaleur s\'évacue mal. Il faut vérifier la propreté du condenseur et le débit d\'air. Relever le réglage ou ponter une sécurité expose l\'installation et les personnes à un éclatement.'
    }
  ],

  exercices: [
    {
      titre: 'Remise en marche après une coupure HP',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'du groupe d\'eau glacée d\'une mairie', c: [24, 28] },
          { t: 'de la pompe à chaleur d\'un gymnase', c: [36, 41] },
          { t: 'de la chambre froide d\'un poissonnier', c: [18, 23] }
        ]);
        const c = rand(lieu.c[0], lieu.c[1]), d = randFloat(3, 6, 1), r = parseFloat((c - d).toFixed(1));
        return {
          statement: `Le pressostat haute pression ${lieu.t} a arrêté le compresseur en atteignant ${c} bar. Élise nettoie le condenseur, puis surveille le manomètre. Le différentiel du pressostat est réglé à ${nb(d, 1)} bar.<br/><br/>Elle veut savoir à partir de quand elle pourra réarmer.<br/><br/><strong>À quelle pression la remise en marche devient-elle possible, en bar, avec une décimale ?</strong>`,
          answer: r, tolerance: 0.1, unit: 'bar',
          pieges: [c + d, d, c],
          hint: 'Le pressostat a coupé parce que la pression était trop haute. Dans quel sens doit-elle évoluer pour autoriser la marche ?',
          solution: [
            'Côté haute pression, la pression doit redescendre du différentiel :$$p_{\\text{marche,HP}} = p_{\\text{coupure}} - \\Delta p$$',
            `Application numérique :$$p_{\\text{marche,HP}} = ${c} - ${fr(d, 1)} = ${fr(r, 1)}\\ \\text{bar}$$`
          ]
        };
      }
    },
    {
      titre: 'Réglage maximal du pressostat HP',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'un groupe d\'eau glacée', p: [28, 32] },
          { t: 'une pompe à chaleur au R32', p: [42, 46] },
          { t: 'une centrale frigorifique', p: [23, 27] }
        ]);
        const pm = randFloat(lieu.p[0], lieu.p[1], 1), pc = pick([85, 90]);
        const r = parseFloat((pm * pc / 100).toFixed(1));
        return {
          statement: `Bilal met en service ${lieu.t}. La plaque de l'appareil porte une pression maximale admissible de ${nb(pm, 1)} bar. La soupape de sécurité s'ouvre à cette même pression.<br/><br/>Le cahier des charges demande que le pressostat haute pression coupe au plus tard à ${pc} % de la pression maximale admissible, pour agir avant la soupape.<br/><br/><strong>Quel est le réglage le plus élevé autorisé pour le pressostat, en bar, arrondi au dixième ?</strong>`,
          answer: r, tolerance: 0.1, unit: 'bar',
          pieges: [pm * 100 / pc, pm * (100 - pc) / 100, pm],
          hint: 'Le réglage est une part de la pression maximale. Il doit être plus petit qu\'elle.',
          solution: [
            `On prend ${pc} % de la pression maximale admissible :$$p_{\\text{coupure}} = \\dfrac{${pc}}{100} \\times ${fr(pm, 1)}$$`,
            `Résultat :$$p_{\\text{coupure}} = ${fr(r, 1)}\\ \\text{bar}$$`,
            `Il reste ${nb(pm - r, 1)} bar de marge avant l'ouverture de la soupape.`
          ]
        };
      }
    },
    {
      titre: 'Concentration en cas de fuite',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la salle de réunion d\'un hôtel', s: [18, 40], f: 'R410A', l: 0.44, m: [3, 9] },
          { t: 'une chambre froide où travaillent deux personnes', s: [12, 30], f: 'R134a', l: 0.25, m: [4, 12] },
          { t: 'le vestiaire d\'un stade', s: [25, 50], f: 'R410A', l: 0.44, m: [6, 14] }
        ]);
        let s, h, m, c;
        do {
          s = rand(cas.s[0], cas.s[1]); h = randFloat(2.4, 3, 1); m = randFloat(cas.m[0], cas.m[1], 1);
          c = parseFloat((m / (s * h)).toFixed(3));
        } while (Math.abs(c - cas.l) < 0.02);
        return {
          statement: `Un climaticien étudie ${cas.t}. Le local mesure ${s} m² au sol et ${nb(h, 1)} m de hauteur. Le circuit qui le traverse contient ${nb(m, 1)} kg de ${cas.f}. Dans le cas le plus grave, toute cette masse fuit dans le local fermé.<br/><br/>Le cahier des charges retient une limite pratique de ${nb(cas.l, 2)} kg/m³ pour ce fluide.<br/><br/><strong>Quelle serait la concentration de fluide dans le local, en kg/m³, arrondie au millième ?</strong>`,
          answer: c, tolerance: Math.max(0.001, 0.01 * c), unit: 'kg/m³',
          pieges: [m / s, s * h / m, m * cas.l],
          hint: 'La concentration est la masse de fluide dans chaque mètre cube. Commence par le volume du local.',
          solution: [
            `Volume du local :$$V = ${s} \\times ${fr(h, 1)} = ${fr(s * h, 1)}\\ \\text{m}^3$$`,
            `Concentration :$$C = \\dfrac{m}{V} = \\dfrac{${fr(m, 1)}}{${fr(s * h, 1)}} = ${fr(c, 3)}\\ \\text{kg/m}^3$$`,
            c > cas.l ? `La limite de ${nb(cas.l, 2)} kg/m³ est dépassée : il faut moins de fluide dans le circuit, ou une détection de fuite et une ventilation.` : `La limite de ${nb(cas.l, 2)} kg/m³ n'est pas atteinte.`
          ]
        };
      }
    },
    {
      titre: 'Le contrôleur de débit d\'une pompe à chaleur',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2019',
      enonce: 'La pompe à chaleur d\'un hôtel de ville produit de l\'eau glacée. Un contrôleur de débit est monté sur le circuit d\'eau de son évaporateur. Un matin, la pompe à chaleur refuse de démarrer et ce contrôleur est en défaut.<br/><br/><strong>1. Quelle est la fonction de cet élément ? Quels défauts peut-il détecter ?<br/>2. Que risque l\'évaporateur si le compresseur marche sans débit d\'eau ?<br/>3. Quelles actions l\'automate doit-il lancer quand le contrôleur signale un défaut ?</strong>',
      correction: [
        '<strong>1.</strong> Il vérifie que le débit d\'eau dans l\'évaporateur est suffisant.<br/><br/>Il détecte un manque d\'eau dans le circuit, un arrêt de la pompe, une vanne fermée ou un filtre bouché.',
        '<strong>2.</strong> Sans débit, l\'eau arrêtée dans l\'évaporateur se refroidit très vite et peut geler. La glace prend plus de place que l\'eau : elle peut fendre l\'échangeur, et l\'eau entrerait dans le circuit frigorifique.',
        '<strong>3.</strong> L\'automate arrête le compresseur ou empêche son démarrage. Il allume le voyant de défaut et prévient le technicien de maintenance.'
      ]
    },
    {
      titre: 'Trois coupures à expliquer',
      type: 'libre',
      source: null,
      enonce: 'Le carnet d\'entretien d\'une supérette contient trois arrêts de sécurité.<br/><br/>Le 12 juillet, coupure haute pression à 16 h. Un voisin a posé des cartons contre le condenseur.<br/><br/>Le 3 octobre, coupure basse pression. Le voyant de la ligne liquide montre des bulles et une trace d\'huile est visible sur un raccord.<br/><br/>Le 20 novembre, coupure basse pression. La ligne liquide est en ordre, mais l\'évaporateur est pris dans un bloc de givre.<br/><br/><strong>Pour chaque arrêt, explique pourquoi la pression a varié et donne l\'action à mener avant de réarmer.</strong>',
      correction: [
        '<strong>12 juillet.</strong> Les cartons empêchent l\'air de traverser le condenseur. La chaleur s\'évacue mal et la pression de condensation monte jusqu\'à la coupure. Il faut dégager le condenseur, puis réarmer et surveiller la pression.',
        '<strong>3 octobre.</strong> La trace d\'huile montre une fuite. Il reste trop peu de fluide : l\'évaporateur est mal alimenté et la basse pression chute. Il faut réparer la fuite, contrôler l\'étanchéité, puis compléter la charge.',
        '<strong>20 novembre.</strong> Le givre isole l\'évaporateur et bloque l\'air. Le fluide reçoit peu de chaleur, s\'évapore peu et la basse pression baisse. Il faut dégivrer, puis chercher pourquoi le dégivrage automatique n\'a pas fonctionné.'
      ]
    }
  ],

  probleme: {
    context: 'La climatisation d\'une salle de sport s\'arrête et redémarre sans cesse les après-midi d\'été. La plaque du groupe indique une pression maximale admissible de 30 bar. Le pressostat haute pression coupe à 26 bar. Il est à réarmement automatique, et son différentiel est réglé à 1 bar seulement.<br/><br/>Le local technique mesure 4 m sur 5 m, avec 2,5 m de hauteur. Le circuit contient 9,5 kg de R410A. Le cahier des charges retient une limite pratique de 0,44 kg/m³.',
    tasks: [
      'Calculer la pression de remise en marche avec ce réglage.',
      'Expliquer les redémarrages rapprochés et leurs conséquences pour le compresseur.',
      'Le frigoriste porte le différentiel à 5 bar. Calculer la nouvelle pression de remise en marche. La panne est-elle réglée ?',
      'Calculer la concentration dans le local si tout le fluide fuyait, et conclure.'
    ],
    solutions: [
      'Côté haute pression, on soustrait le différentiel :$$26 - 1 = 25\\ \\text{bar}$$',
      'La pression n\'a qu\'un bar à perdre pour que le compresseur reparte. Dès l\'arrêt, elle baisse un peu et la machine redémarre, puis coupe de nouveau.<br/><br/>Les démarrages répétés chauffent le moteur, usent les contacts et envoient beaucoup d\'huile dans le circuit.',
      'Nouvelle pression de remise en marche :$$26 - 5 = 21\\ \\text{bar}$$Les redémarrages sont plus espacés, mais la panne n\'est pas réglée. Il faut trouver pourquoi la pression atteint 26 bar : condenseur sale, ventilateur en panne, air chaud qui tourne en rond, excès de fluide.',
      'Volume du local et concentration :$$\\begin{aligned} V &= 4 \\times 5 \\times 2{,}5 = 50\\ \\text{m}^3 \\\\[8pt] C &= \\dfrac{9{,}5}{50} = 0{,}19\\ \\text{kg/m}^3 \\end{aligned}$$La concentration resterait sous la limite de 0,44 kg/m³.'
    ],
    finalAnswer: 'La remise en marche passe de 25 à 21 bar : le compresseur est mieux protégé, mais la vraie cause est à chercher au condenseur. En cas de fuite totale, la concentration serait de 0,19 kg/m³, sous la limite retenue de 0,44 kg/m³.'
  }
});
