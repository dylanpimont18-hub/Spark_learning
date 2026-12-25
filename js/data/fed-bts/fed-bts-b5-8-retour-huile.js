/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b5-8-retour-huile.js
   Génie climatique : retour d'huile au compresseur
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b5-8-retour-huile',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Retour d\'huile',
  subtitle: 'Vitesse du gaz, siphons et colonnes montantes',
  keywords: ['Retour d\'huile', 'Colonne montante', 'Siphon', 'Vitesse du gaz', 'Charge partielle', 'Lubrification'],

  cours: {
    intro: 'Une chambre froide est au sous-sol, son compresseur est en toiture. L\'installation marche bien en été. En hiver, elle tourne au ralenti, et le niveau d\'huile du compresseur baisse un peu plus chaque semaine.<br/><br/>L\'huile n\'a pas fui : elle est restée dans la tuyauterie. Il faut savoir tracer et dimensionner les tuyaux pour qu\'elle revienne.',
    principe: 'Le compresseur est lubrifié par l\'huile de son carter. Le gaz refoulé en emporte toujours un peu, de l\'ordre de 1 à 3 % de la masse de fluide qui circule. Cette huile fait le tour du circuit et doit <strong>revenir au même rythme qu\'elle part</strong>.<br/><br/><strong>Dans les parties liquides</strong>, c\'est facile : l\'huile est dissoute dans le fluide et avance avec lui, si l\'huile a été choisie pour ce fluide.<br/><br/><strong>À l\'aspiration</strong>, le fluide est un gaz. L\'huile coule en film sur la paroi, et seul le frottement du gaz la fait avancer. Dans une colonne montante, ce frottement doit vaincre le poids de l\'huile : il faut une vitesse suffisante.<br/><br/><strong>À charge partielle</strong>, le débit de gaz diminue, donc sa vitesse aussi. L\'huile retombe. Un <strong>siphon</strong> la recueille. En se remplissant, il rétrécit le passage : le gaz accélère et pousse l\'huile par bouchons jusqu\'au siphon suivant.',
    diagram: {
      title: 'Siphons sur une colonne montante',
      svg: `
        <svg viewBox="0 0 360 312" role="img" aria-labelledby="rh-t rh-d">
          <title id="rh-t">Colonne montante d'aspiration avec ses siphons</title>
          <desc id="rh-d">En bas à gauche, l'évaporateur. Le tuyau d'aspiration forme un siphon au pied de la colonne, monte de 3 mètres jusqu'à un deuxième siphon, puis de 3 mètres jusqu'à un troisième. En haut, il passe au-dessus du compresseur et redescend vers lui par une crosse.</desc>
          <path class="froid" d="M94 256H106V278H126V186H146V208H166V116H186V138H206V44H246V70H276"/>
          <path class="trait" d="M106 268V278H126V268M146 198V208H166V198M186 128V138H206V128"/>
          <rect class="trait" x="24" y="243" width="70" height="26"/><path class="trait" d="M24 256L32 256L41 249L50 263L59 249L68 263L77 249L86 256L94 256"/><circle class="trait" cx="290" cy="70" r="14"/><path class="trait" d="M278.5 62L302.7 64.1M278.5 78L302.7 75.9"/>
          <path class="froid" d="M121.5 239L126 232L130.5 239"/><path class="froid" d="M161.5 167L166 160L170.5 167"/><path class="froid" d="M201.5 93L206 86L210.5 93"/>
          <path class="axe" d="M322 278V68M316 278H328M316 208H328M316 138H328M316 68H328"/>
          <text class="texte-doux" x="332" y="247" font-size="13">3 m</text><text class="texte-doux" x="332" y="177" font-size="13">3 m</text><text class="texte-doux" x="332" y="107" font-size="13">3 m</text>
          <text class="texte" x="59" y="234" font-size="13" text-anchor="middle">Évaporateur</text>
          <text class="texte" x="290" y="36" font-size="13" text-anchor="middle">Compresseur</text>
          <text class="texte" x="116" y="300" font-size="13" text-anchor="middle">Siphon au pied</text>
          <text class="texte" x="174" y="213" font-size="13">2e siphon</text>
          <text class="texte" x="214" y="143" font-size="13">3e siphon</text>
          <text class="texte" x="196" y="40" font-size="13" text-anchor="end">Crosse</text>
        </svg>`,
      caption: 'Colonne de 9 m avec trois siphons. La crosse du haut empêche l\'huile et le liquide de couler dans le compresseur à l\'arrêt.'
    },
    definitions: [
      { term: 'Retour d\'huile', def: 'Retour au carter de l\'huile emportée par le fluide. Sans lui, le compresseur perd sa lubrification.' },
      { term: 'Colonne montante', def: 'Tuyau vertical dans lequel le fluide monte. Le cas délicat est l\'aspiration, quand le compresseur est plus haut que l\'évaporateur.' },
      { term: 'Siphon', def: 'Point bas en forme de U, aussi appelé piège à huile. Il recueille l\'huile, puis la laisse partir par bouchons poussés par le gaz.' },
      { term: 'Crosse', def: 'Boucle au sommet de la colonne, aussi appelée contre-siphon. Elle évite que l\'huile retombe ou coule vers le compresseur arrêté.' },
      { term: 'Charge partielle', def: 'Fonctionnement à puissance réduite. Le débit de gaz et sa vitesse sont plus faibles qu\'à pleine charge.' },
      { term: 'Double colonne montante', def: 'Deux tuyaux verticaux en parallèle, un petit et un grand. À faible charge, l\'huile bouche le siphon du grand : tout le gaz passe dans le petit et garde sa vitesse.' }
    ],
    formulas: [
      { tex: 'v = \\dfrac{q_v}{S}', legende: '$v$ : vitesse du gaz (m/s)<br/>$q_v$ : débit volumique du gaz aspiré (m³/s)<br/>$S$ : section intérieure du tuyau (m²)' },
      { tex: 'S = \\dfrac{\\pi \\times d^2}{4}', legende: '$d$ : diamètre intérieur du tuyau (m)' },
      { tex: 'd_{\\text{max}} = \\sqrt{\\dfrac{4 \\times q_v}{\\pi \\times v_{\\text{min}}}}', legende: '$d_{\\text{max}}$ : plus grand diamètre qui garde la vitesse minimale (m)<br/>$v_{\\text{min}}$ : vitesse minimale demandée (m/s)<br/>$q_v$ : débit à la plus faible charge (m³/s)' },
      { tex: 'n \\geq \\dfrac{H}{3}', legende: '$n$ : nombre de siphons, arrondi à l\'entier supérieur<br/>$H$ : hauteur de la colonne (m)<br/>Règle d\'un siphon au pied, puis un tous les 3 m' }
    ],
    method: {
      title: 'Vérifier une colonne montante d\'aspiration',
      steps: [
        'Relever la hauteur de la colonne, son diamètre intérieur et le débit de gaz à pleine charge.',
        'Trouver la plus faible charge de l\'installation et calculer le débit de gaz correspondant.',
        'Calculer la vitesse à cette plus faible charge et la comparer au minimum demandé.',
        'Si la vitesse est trop faible, réduire le diamètre ou prévoir une double colonne montante.',
        'Placer un siphon au pied, puis à intervalles réguliers, et une crosse au sommet.'
      ]
    },
    example: {
      statement: 'Une colonne montante d\'aspiration mesure 11 m. Son diamètre intérieur est de 26 mm. À pleine charge, le débit de gaz est de 26 m³/h. La nuit, l\'installation descend à 40 % de sa charge.<br/><br/>Le cahier des charges demande au moins 7 m/s à toutes les charges, un siphon au pied, puis un tous les 3 m.<br/><br/>La colonne convient-elle ? Combien de siphons faut-il ?',
      steps: [
        'Section du tuyau, avec $d = 0{,}026\\ \\text{m}$ :$$S = \\dfrac{\\pi \\times 0{,}026^2}{4} = 5{,}31 \\times 10^{-4}\\ \\text{m}^2$$',
        'Vitesse à pleine charge, avec le débit en m³/s :$$\\begin{aligned} v &= \\dfrac{q_v}{S} \\\\[8pt] v &= \\dfrac{26}{3600 \\times 5{,}31 \\times 10^{-4}} \\\\[8pt] v &= 13{,}6\\ \\text{m/s} \\end{aligned}$$',
        'Vitesse à 40 % de charge :$$0{,}40 \\times 13{,}6 = 5{,}4\\ \\text{m/s}$$Elle est inférieure à 7 m/s.',
        'Nombre de siphons :$$\\dfrac{11}{3} = 3{,}67 \\quad \\text{donc} \\quad n = 4$$'
      ],
      answer: 'Il faut 4 siphons, au pied puis à 3, 6 et 9 m. Mais la vitesse est trop faible la nuit : il faut revoir le tuyau, par exemple avec une double colonne montante.'
    },
    piege: '<strong>Vérifier la vitesse à pleine charge seulement.</strong> Dans l\'exemple, 13,6 m/s semble très bien. Pourtant, la nuit, la vitesse tombe à 5,4 m/s et l\'huile ne monte plus.<br/><br/>Le retour d\'huile se vérifie toujours à la plus faible charge. Et prendre un plus gros tuyau « par sécurité » aggrave le problème, car le gaz y va moins vite.',
    recap: [
      'Un peu d\'huile circule toujours avec le fluide : elle doit revenir au compresseur au rythme où elle part.',
      'Le point délicat est la colonne montante d\'aspiration, à la plus faible charge.',
      'La vitesse du gaz se calcule avec le débit volumique et la section du tuyau.',
      'On place un siphon au pied, puis à intervalles réguliers, et une crosse au sommet.',
      'Si la charge varie beaucoup, une double colonne montante garde une vitesse suffisante.'
    ]
  },

  quiz: [
    {
      q: 'Dans une colonne montante d\'aspiration, qu\'est-ce qui fait monter l\'huile ?',
      options: [
        'La pression du condenseur',
        'Le frottement du gaz qui monte',
        'La dilatation de l\'huile chaude',
        'L\'aspiration de la pompe à huile'
      ],
      answer: 1,
      correction: 'L\'huile forme un film sur la paroi et le gaz l\'entraîne en frottant dessus. La pompe à huile, quand elle existe, fait circuler l\'huile à l\'intérieur du compresseur seulement.'
    },
    {
      q: 'À quel moment le retour d\'huile est-il le plus difficile ?',
      options: [
        'À pleine charge, car le débit d\'huile est maximal',
        'À pleine charge, car la pression d\'aspiration baisse',
        'En charge partielle, car le gaz circule moins vite',
        'En charge partielle, car l\'huile devient plus fluide'
      ],
      answer: 2,
      correction: 'Moins de débit dans le même tuyau donne moins de vitesse, donc moins d\'entraînement. À pleine charge, il part plus d\'huile, mais le gaz rapide la ramène bien.'
    },
    {
      q: 'Un installateur remplace une colonne montante de 26 mm par un tuyau de 33 mm « pour être tranquille ». Quel est l\'effet ?',
      options: [
        'Les pertes de charge augmentent et le gaz ralentit',
        'La vitesse du gaz augmente et l\'huile remonte mieux',
        'La vitesse ne change pas, car le débit est le même',
        'La vitesse du gaz diminue et l\'huile remonte moins'
      ],
      answer: 3,
      correction: 'À débit égal, une section plus grande donne une vitesse plus faible. Les pertes de charge baissent, ce qui est bon pour le compresseur, mais l\'huile risque de rester en bas.'
    },
    {
      q: 'Comment un siphon aide-t-il l\'huile à monter ?',
      options: [
        'Il se remplit, rétrécit le passage et le gaz pousse l\'huile',
        'Il réchauffe l\'huile, qui s\'évapore avec le fluide',
        'Il stocke l\'huile jusqu\'à la visite d\'entretien',
        'Il augmente la section, ce qui ralentit le gaz'
      ],
      answer: 0,
      correction: 'L\'huile accumulée réduit le passage libre. Le gaz accélère et chasse un bouchon d\'huile vers le haut. Un siphon qui garderait l\'huile priverait le compresseur de lubrification.'
    },
    {
      q: 'Le cahier des charges demande un siphon au pied, puis un tous les 3 m. Combien en faut-il sur une colonne de 8 m ?',
      options: ['2 siphons', '3 siphons', '4 siphons', '8 siphons'],
      answer: 1,
      correction: '8 divisé par 3 donne 2,67, arrondi à 3. Les siphons sont au pied, à 3 m et à 6 m. Avec 2 siphons, les 5 derniers mètres n\'auraient aucun relais.'
    },
    {
      q: 'Du gaz circule à 12 m/s dans une colonne à pleine charge. Quelle est sa vitesse à 25 % du débit ?',
      options: ['48 m/s', '9 m/s', '6 m/s', '3 m/s'],
      answer: 3,
      correction: 'La section ne change pas, donc la vitesse est proportionnelle au débit :$$0{,}25 \\times 12 = 3\\ \\text{m/s}$$La valeur 9 m/s correspond à une baisse de 25 %, et non à 25 % du débit.'
    },
    {
      q: 'Pourquoi le retour d\'huile pose-t-il peu de problèmes sur la ligne liquide ?',
      options: [
        'L\'huile est dissoute dans le liquide et avance avec lui',
        'L\'huile est arrêtée en totalité par le condenseur',
        'L\'huile gèle et forme un film qui protège le tuyau',
        'L\'huile est poussée par la vapeur de la haute pression'
      ],
      answer: 0,
      correction: 'Avec une huile adaptée au fluide, les deux forment un mélange liquide. À l\'aspiration, le fluide est gazeux : l\'huile se retrouve seule sur la paroi.'
    },
    {
      q: 'Dans une double colonne montante, que se passe-t-il à faible charge ?',
      options: [
        'Le gaz se partage également entre les deux tuyaux',
        'Le grand tuyau sert seul, pour limiter les pertes',
        'L\'huile bouche le grand et le gaz passe par le petit',
        'Une vanne manuelle isole le petit tuyau pour l\'hiver'
      ],
      answer: 2,
      correction: 'À faible débit, l\'huile s\'accumule dans le siphon du grand tuyau et le ferme. Tout le gaz passe par le petit, où il garde une vitesse suffisante. Quand la charge remonte, le bouchon est chassé.'
    }
  ],

  exercices: [
    {
      titre: 'Nombre de siphons',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'La chambre froide d\'un hôtel est au sous-sol et le compresseur est sur la terrasse.', h: [7, 17] },
          { t: 'Les meubles froids d\'un magasin sont au rez-de-chaussée et la centrale est sur le toit.', h: [4, 9] },
          { t: 'Un laboratoire a ses congélateurs au premier étage et son groupe en local technique, tout en haut.', h: [10, 22] }
        ]);
        let H;
        do { H = randFloat(lieu.h[0], lieu.h[1], 1); } while (H % 3 < 0.25 || H % 3 > 2.75);
        const n = Math.ceil(H / 3);
        return {
          statement: `${lieu.t} La colonne montante d'aspiration mesure ${nb(H, 1)} m.<br/><br/>Le cahier des charges demande un siphon au pied de la colonne, puis un siphon tous les 3 m. L'installateur prépare sa liste de matériel.<br/><br/><strong>Combien de siphons doit-il prévoir ?</strong>`,
          answer: n, tolerance: 0.4, unit: 'siphons',
          pieges: [n - 1, n + 1],
          hint: 'Chaque siphon sert à remonter 3 m au plus. Un tronçon incomplet a aussi besoin de son siphon.',
          solution: [
            `Nombre de tronçons de 3 m :$$\\dfrac{H}{3} = \\dfrac{${fr(H, 1)}}{3} = ${fr(H / 3, 2)}$$`,
            `Le dernier tronçon est incomplet, mais il lui faut son siphon. On arrondit à l'entier supérieur :$$n = ${n}$$`,
            `Le premier est au pied, le dernier à ${3 * (n - 1)} m de hauteur.`
          ]
        };
      }
    },
    {
      titre: 'Vitesse du gaz à charge partielle',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un abattoir', d: [33, 40], v: [10, 14] },
          { t: 'd\'une pâtisserie', d: [20, 26], v: [9, 13] },
          { t: 'd\'un entrepôt de surgelés', d: [40, 50], v: [11, 15] }
        ]);
        const d = pick(lieu.d), c = 10 * rand(3, 7);
        const s = Math.PI * d * d / 4e6;
        const q = Math.round(randFloat(lieu.v[0], lieu.v[1], 1) * s * 3600);
        // Valeurs arrondies, comme affichées dans la solution
        const qn = parseFloat((c / 100 * q / 3.6).toFixed(2)), sn = parseFloat((s * 1e4).toFixed(2));
        const v = parseFloat((qn * 10 / sn).toFixed(1));
        return {
          statement: `Le compresseur ${lieu.t} est plus haut que les évaporateurs. À pleine charge, il aspire ${q} m³/h de gaz par une colonne montante de ${d} mm de diamètre intérieur. La nuit, le débit de gaz n'est plus que de ${c} % de cette valeur.<br/><br/>Le cahier des charges demande au moins 7 m/s pour que l'huile remonte.<br/><br/><strong>Quelle est la vitesse du gaz pendant la nuit, en m/s, arrondie au dixième ?</strong>`,
          answer: v, tolerance: Math.max(0.1, 0.02 * v), unit: 'm/s',
          pieges: [q / 3600 / s, v / 4, (100 - c) / 100 * q / 3600 / s].filter(p => Math.abs(p - v) > 0.3),
          hint: 'Calcule le débit de la nuit en m³/s et la section du tuyau en m². Attention : la section utilise le diamètre en mètres.',
          solution: [
            `Débit pendant la nuit :$$q_v = \\dfrac{${fr(c / 100, 1)} \\times ${q}}{3600} = ${fr(qn, 2)} \\times 10^{-3}\\ \\text{m}^3\\text{/s}$$`,
            `Section du tuyau :$$S = \\dfrac{\\pi \\times ${fr(d / 1000, 3)}^2}{4} = ${fr(sn, 2)} \\times 10^{-4}\\ \\text{m}^2$$`,
            `Vitesse :$$\\begin{aligned} v &= \\dfrac{q_v}{S} \\\\[8pt] v &= \\dfrac{${fr(qn, 2)} \\times 10^{-3}}{${fr(sn, 2)} \\times 10^{-4}} \\\\[8pt] v &= ${fr(v, 1)}\\ \\text{m/s} \\end{aligned}$$`,
            v < 7 ? 'La vitesse est inférieure à 7 m/s : l\'huile risque de rester en bas pendant la nuit.' : 'La vitesse atteint le minimum de 7 m/s : l\'huile remonte aussi la nuit.'
          ]
        };
      }
    },
    {
      titre: 'Un carter qui se vide',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'une fromagerie', qm: [0.06, 0.12], h: [15, 25] },
          { t: 'd\'un petit supermarché', qm: [0.15, 0.3], h: [30, 60] },
          { t: 'd\'un magasin de fleurs', qm: [0.03, 0.05], h: [8, 14] }
        ]);
        const qm = randFloat(lieu.qm[0], lieu.qm[1], 2), h = rand(lieu.h[0], lieu.h[1]) / 10, x = pick([1, 1.5, 2, 2.5]);
        const t = Math.round(h / (qm * x / 100) / 60);
        return {
          statement: `Le compresseur ${lieu.t} fait circuler ${nb(qm, 2)} kg/s de fluide frigorigène. Le gaz refoulé emporte une masse d'huile égale à ${nb(x)} % de la masse de fluide. Le carter contient ${nb(h, 1)} kg d'huile utilisable.<br/><br/>Après une modification du circuit, l'huile reste piégée dans la tuyauterie et ne revient plus du tout. Le frigoriste veut montrer au client que le problème est urgent.<br/><br/><strong>Au bout de combien de minutes le carter serait-il vide, avec un arrondi à la minute ?</strong>`,
          answer: t, tolerance: Math.max(0.6, 0.02 * t), unit: 'min',
          pieges: [h / (qm * x / 100), h / (qm * x) / 60, h / qm / 60],
          hint: 'Cherche d\'abord la masse d\'huile qui part chaque seconde. Le pourcentage s\'applique au débit de fluide.',
          solution: [
            `Débit d'huile emportée :$$${fr(qm, 2)} \\times \\dfrac{${fr(x)}}{100} = ${fr(qm * x * 10, 2)} \\times 10^{-3}\\ \\text{kg/s}$$`,
            `Durée pour vider le carter :$$t = \\dfrac{${fr(h, 1)}}{${fr(qm * x * 10, 2)} \\times 10^{-3}} = ${Math.round(h / (qm * x / 100))}\\ \\text{s}$$`,
            `Conversion en minutes :$$t = \\dfrac{${Math.round(h / (qm * x / 100))}}{60} = ${t}\\ \\text{min}$$`,
            'Le retour d\'huile n\'est donc pas un détail : même un faible pourcentage vide le carter en peu de temps.'
          ]
        };
      }
    },
    {
      titre: 'Corriger un tracé de tuyauterie',
      type: 'libre',
      source: null,
      enonce: 'Un apprenti a dessiné l\'aspiration d\'une chambre froide. L\'évaporateur est au sous-sol, le compresseur au deuxième étage, 7 m plus haut. Sur son plan, le tuyau part à l\'horizontale en montant légèrement, puis monte tout droit jusqu\'au compresseur. Il n\'y a aucun siphon. L\'apprenti a choisi un gros diamètre « pour réduire les pertes de charge ».<br/><br/>Le cahier des charges demande un siphon au pied, puis un tous les 3 m.<br/><br/><strong>Relève les défauts de ce tracé et propose une correction pour chacun.</strong>',
      correction: [
        '<strong>La partie horizontale monte.</strong> L\'huile coule alors en arrière, vers l\'évaporateur. Il faut une légère descente dans le sens du gaz, jusqu\'au pied de la colonne.',
        '<strong>Il n\'y a pas de siphon.</strong> Pour 7 m :$$\\dfrac{7}{3} = 2{,}33 \\quad \\text{donc} \\quad n = 3$$On place un siphon au pied, un à 3 m et un à 6 m.',
        '<strong>Il n\'y a pas de crosse en haut.</strong> Il faut faire passer le tuyau au-dessus du compresseur, puis redescendre. L\'huile qui a atteint le sommet ne retombe pas dans la colonne, et rien ne coule dans le compresseur à l\'arrêt.',
        '<strong>Le diamètre est trop gros.</strong> Il réduit bien les pertes de charge, mais il réduit aussi la vitesse du gaz. On choisit le diamètre qui garde la vitesse minimale à la plus faible charge, puis on vérifie que la perte de charge reste acceptable à pleine charge.'
      ]
    },
    {
      titre: 'Où est passée l\'huile ?',
      type: 'libre',
      source: null,
      enonce: 'Le compresseur d\'un restaurant est en toiture. Depuis la pose d\'un variateur de vitesse, son niveau d\'huile baisse lentement pendant les nuits calmes. Il remonte d\'un coup certains midis, au moment du service, et le compresseur fait alors un bruit de cognement pendant quelques secondes.<br/><br/>Un collègue propose de rajouter un litre d\'huile.<br/><br/><strong>1. Explique la baisse de la nuit, puis le retour brutal de midi.<br/>2. Que penses-tu de l\'idée du collègue ? Que proposes-tu ?</strong>',
      correction: [
        '<strong>1.</strong> La nuit, le variateur ralentit le compresseur. Le débit de gaz et sa vitesse baissent : l\'huile n\'est plus entraînée et s\'accumule dans les points bas de la tuyauterie.<br/><br/>À midi, la vitesse remonte. Le gaz chasse d\'un coup toute l\'huile accumulée. Le compresseur aspire un bouchon d\'huile, un liquide presque incompressible : c\'est le cognement.',
        '<strong>2.</strong> Rajouter de l\'huile est une mauvaise idée. L\'huile n\'est pas perdue, elle est mal répartie. Avec un litre de plus, le bouchon de midi serait plus gros et le compresseur risquerait la casse.',
        'On peut relever la vitesse minimale du variateur, ou programmer une remontée régulière à grande vitesse pendant quelques minutes pour ramener l\'huile. Si cela ne suffit pas, on reprend la colonne : diamètre plus petit, siphons ou double colonne montante.'
      ]
    }
  ],

  probleme: {
    context: 'Un entrepôt a ses chambres froides au sous-sol et son compresseur en toiture. La colonne montante d\'aspiration mesure 17 m. À pleine charge, le compresseur aspire 36 m³/h de gaz. En dehors des livraisons, il descend à 40 % de ce débit.<br/><br/>Le cahier des charges demande au moins 7 m/s dans la colonne à toutes les charges, un siphon au pied, puis un tous les 3 m. L\'installateur propose un tuyau unique de 33 mm de diamètre intérieur. Il dispose aussi de tuyaux de 26 mm.',
    tasks: [
      'Calculer le nombre de siphons.',
      'Calculer la vitesse dans le tuyau de 33 mm, à pleine charge puis à 40 %.',
      'Calculer le plus grand diamètre qui garantit 7 m/s à 40 % du débit. Le tuyau de 26 mm convient-il à cette charge ?',
      'On propose une double colonne : un tuyau de 26 mm et un tuyau de 33 mm en parallèle. Calculer la vitesse à pleine charge, en supposant qu\'elle est la même dans les deux tuyaux.',
      'Conclure pour l\'installateur.'
    ],
    solutions: [
      'On divise la hauteur par 3 et on arrondit à l\'entier supérieur :$$\\dfrac{17}{3} = 5{,}67 \\quad \\text{donc} \\quad n = 6$$',
      'Section du tuyau de 33 mm :$$S = \\dfrac{\\pi \\times 0{,}033^2}{4} = 8{,}55 \\times 10^{-4}\\ \\text{m}^2$$À pleine charge, 36 m³/h correspondent à 0,010 m³/s :$$v = \\dfrac{0{,}010}{8{,}55 \\times 10^{-4}} = 11{,}7\\ \\text{m/s}$$À 40 % :$$v = 0{,}40 \\times 11{,}7 = 4{,}7\\ \\text{m/s}$$Cette vitesse est trop faible.',
      'Débit à 40 % :$$q_v = 0{,}40 \\times 0{,}010 = 0{,}004\\ \\text{m}^3\\text{/s}$$Diamètre maximal :$$\\begin{aligned} d_{\\text{max}} &= \\sqrt{\\dfrac{4 \\times q_v}{\\pi \\times v_{\\text{min}}}} \\\\[8pt] d_{\\text{max}} &= \\sqrt{\\dfrac{4 \\times 0{,}004}{\\pi \\times 7}} \\\\[8pt] d_{\\text{max}} &= 0{,}027\\ \\text{m} \\end{aligned}$$Le tuyau de 26 mm est plus petit que 27 mm : il convient à cette charge.',
      'Section totale, avec $5{,}31 \\times 10^{-4}\\ \\text{m}^2$ pour le tuyau de 26 mm :$$S = (5{,}31 + 8{,}55) \\times 10^{-4} = 13{,}86 \\times 10^{-4}\\ \\text{m}^2$$Vitesse à pleine charge :$$v = \\dfrac{0{,}010}{13{,}86 \\times 10^{-4}} = 7{,}2\\ \\text{m/s}$$',
      'Le tuyau unique de 33 mm ne ramène pas l\'huile à 40 % de charge. Avec la double colonne, le gaz passe dans le seul tuyau de 26 mm à faible charge, puis dans les deux à pleine charge. La vitesse reste au-dessus de 7 m/s dans les deux cas.'
    ],
    finalAnswer: 'Il faut 6 siphons. Le tuyau unique de 33 mm convient à pleine charge (11,7 m/s) mais pas à 40 % (4,7 m/s). La double colonne de 26 et 33 mm respecte le minimum de 7 m/s dans les deux situations.'
  }
});
