/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-a3-dynamique-fluides.js
   Génie climatique : dynamique des fluides et pompes
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-a3-dynamique-fluides',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Dynamique des fluides',
  subtitle: 'Pertes de charge, point de fonctionnement et répartition des débits',
  keywords: ['Perte de charge', 'Point de fonctionnement', 'Courbe de réseau', 'Pompe', 'Impédance', 'Cavitation', 'NPSH', 'Équilibrage'],

  cours: {
    intro: 'Dans un immeuble, les radiateurs du dernier étage restent tièdes, alors que ceux du premier sont brûlants. Un technicien propose une pompe plus puissante.<br/><br/>Est-ce la bonne solution ? Pour répondre, il faut savoir ce qui freine l\'eau dans les tubes, comment une pompe et un réseau trouvent leur débit, et comment ce débit se partage entre les étages.',
    principe: '<strong>L\'eau perd de la pression en circulant.</strong> Elle frotte contre les tubes : ce sont les pertes de charge linéiques. Elle est aussi perturbée par les coudes, les vannes et les tés : ce sont les pertes singulières. Dans nos réseaux, la perte de charge est proportionnelle au carré du débit : deux fois plus de débit, quatre fois plus de perte.<br/><br/><strong>La pompe fournit cette pression.</strong> Plus elle débite, plus la hauteur qu\'elle fournit diminue. Le débit se stabilise là où la pompe fournit exactement ce que le réseau demande : c\'est le <strong>point de fonctionnement</strong>.<br/><br/><strong>Dans un réseau fermé</strong>, comme un chauffage, l\'eau qui monte est compensée par l\'eau qui descend : la hauteur du bâtiment ne compte pas pour la pompe. Dans un réseau ouvert, comme un relevage, il faut ajouter la hauteur à monter.<br/><br/><strong>Entre deux branches en parallèle</strong>, la perte de charge est la même. Le débit passe donc surtout par la branche la moins résistante. Équilibrer, c\'est freiner cette branche avec une vanne de réglage.',
    diagram: {
      title: 'Le point de fonctionnement',
      svg: `
        <svg viewBox="0 0 360 260" role="img" aria-labelledby="df-t df-d">
          <title id="df-t">Point de fonctionnement d'une pompe sur un réseau</title>
          <desc id="df-d">La courbe de la pompe part de 8 mètres de colonne d'eau et descend quand le débit augmente. La courbe du réseau part de zéro et monte. Elles se croisent au point M, à 20 mètres cubes par heure et 4,8 mètres de colonne d'eau.</desc>
          <path class="axe" d="M44 28V212H346"/>
          <path class="chaud" d="M44 68Q188 68 332 197.600"/>
          <path class="froid" d="M44 212Q173.600 212 303.200 54.500"/>
          <path class="pointille" d="M44 125.600H236V212"/>
          <circle class="point" cx="236" cy="125.600" r="5"/>
          <text class="texte" x="66" y="61" font-size="13">Pompe</text>
          <text class="texte" x="284" y="58" font-size="13" text-anchor="end">Réseau</text>
          <text class="accent" x="236" y="112" font-size="13" text-anchor="middle">M</text>
          <text class="texte" x="38" y="72" font-size="13" text-anchor="end">8</text>
          <text class="texte" x="38" y="130" font-size="13" text-anchor="end">4,8</text>
          <text class="texte" x="236" y="231" font-size="13" text-anchor="middle">20</text>
          <text class="texte-doux" x="38" y="231" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="52" y="38" font-size="13">H (mCE)</text>
          <text class="texte-doux" x="346" y="250" font-size="13" text-anchor="end">Débit q (m³/h)</text>
        </svg>`,
      caption: 'Au point de fonctionnement M, les courbes se croisent : le débit est de 20 m³/h et la hauteur de 4,8 mCE.'
    },
    definitions: [
      { term: 'Perte de charge', def: 'Énergie perdue par le fluide en circulant, exprimée comme une baisse de pression. Elle se donne en pascals ou en mètres de colonne d\'eau (mCE) : 1 mCE vaut 9 810 Pa.' },
      { term: 'Courbe de réseau', def: 'Courbe qui donne la hauteur demandée par l\'installation pour chaque débit. Elle monte comme le carré du débit.' },
      { term: 'Point de fonctionnement', def: 'Point de croisement entre la courbe de la pompe et celle du réseau. Il donne le débit et la hauteur réels.' },
      { term: 'Impédance $Z$', def: 'Nombre qui mesure la résistance d\'un circuit au passage de l\'eau. Fermer une vanne l\'augmente.' },
      { term: 'Équilibrage', def: 'Réglage des vannes pour que chaque branche reçoive son débit prévu.' },
      { term: 'Cavitation', def: 'Formation de bulles de vapeur à l\'entrée d\'une pompe, quand la pression y descend jusqu\'à la pression de vapeur de l\'eau. Les bulles éclatent ensuite et abîment la roue.' },
      { term: 'NPSH', def: 'Marge de pression à l\'entrée de la pompe, au-dessus de la pression de vapeur, en mètres. Le NPSH disponible doit rester supérieur au NPSH requis par la pompe.' }
    ],
    formulas: [
      { tex: '\\Delta p = j \\times L + \\sum \\zeta \\times \\dfrac{\\rho \\times v^2}{2}', legende: '$\\Delta p$ : perte de charge totale (Pa)<br/>$j$ : perte linéique (Pa/m) ; $L$ : longueur de tube (m)<br/>$\\zeta$ : coefficient de chaque accident, coude ou vanne (sans unité)<br/>$\\rho$ : masse volumique (kg/m³) ; $v$ : vitesse (m/s)' },
      { tex: 'H_{\\text{réseau}} = H_{\\text{géo}} + Z \\times q^2', legende: '$H_{\\text{réseau}}$ : hauteur demandée par le réseau (mCE)<br/>$H_{\\text{géo}}$ : hauteur à monter (m), nulle dans un réseau fermé<br/>$Z$ : impédance ; $q$ : débit (m³/h)' },
      { tex: '\\dfrac{q_1}{q_2} = \\sqrt{\\dfrac{Z_2}{Z_1}}', legende: 'Partage du débit entre deux branches en parallèle<br/>La branche de plus petite impédance reçoit le plus grand débit.' },
      { tex: 'P_{\\text{hyd}} = \\dfrac{\\rho \\times g \\times H \\times q}{3600}', legende: '$P_{\\text{hyd}}$ : puissance donnée à l\'eau (W), avec $g = 9{,}81$ m/s²<br/>$H$ : hauteur de la pompe (m) ; $q$ : débit (m³/h)<br/>Puissance absorbée : $P_{\\text{abs}} = \\dfrac{P_{\\text{hyd}}}{\\eta}$, avec $\\eta$ le rendement' },
      { tex: 'NPSH_{\\text{dispo}} = \\dfrac{p_{\\text{entrée}} - p_{\\text{vap}}}{\\rho \\times g}', legende: '$p_{\\text{entrée}}$ : pression absolue à l\'entrée de la pompe (Pa)<br/>$p_{\\text{vap}}$ : pression de vapeur de l\'eau à sa température (Pa)<br/>On néglige ici la vitesse de l\'eau.' }
    ],
    method: {
      title: 'Trouver le point de fonctionnement d\'une pompe',
      steps: [
        'Écrire l\'équation du réseau. Si on connaît un point, calculer l\'impédance : $Z = \\dfrac{H}{q^2}$ en réseau fermé.',
        'Relever la courbe ou l\'équation de la pompe.',
        'Écrire que les deux hauteurs sont égales, puis calculer le débit.',
        'Reporter ce débit dans l\'une des équations pour trouver la hauteur.',
        'Comparer au débit prévu. S\'il ne convient pas, régler la vitesse de la pompe ou l\'équilibrage.'
      ]
    },
    example: {
      statement: 'Une pompe de chauffage a pour équation $H = 8 - 0{,}008\\,q^2$. Le réseau fermé demande $H = 0{,}012\\,q^2$, avec $H$ en mCE et $q$ en m³/h.<br/><br/>Trouver le débit et la hauteur au point de fonctionnement.',
      steps: [
        'Au point de fonctionnement, les deux hauteurs sont égales :$$\\begin{aligned} 8 - 0{,}008\\,q^2 &= 0{,}012\\,q^2 \\\\[8pt] 8 &= 0{,}020\\,q^2 \\end{aligned}$$',
        'Débit :$$\\begin{aligned} q^2 &= \\dfrac{8}{0{,}020} = 400 \\\\[8pt] q &= \\sqrt{400} = 20\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
        'Hauteur, avec l\'équation du réseau :$$H = 0{,}012 \\times 400 = 4{,}8\\ \\text{mCE}$$'
      ],
      answer: 'La pompe fonctionne à 20 m³/h et 4,8 mCE. L\'équation de la pompe donne la même hauteur : 8 − 0,008 × 400 = 4,8 mCE.'
    },
    piege: '<strong>Croire que la perte de charge double quand le débit double.</strong> Elle est multipliée par quatre, car elle dépend du carré du débit.<br/><br/>La même règle explique pourquoi une pompe plus puissante ne règle pas un défaut d\'équilibrage. Elle pousse plus d\'eau partout, surtout dans les branches déjà trop servies.',
    recap: [
      'La perte de charge comprend une part linéique, due aux tubes, et une part singulière, due aux accidents.',
      'Dans nos réseaux, elle est proportionnelle au carré du débit.',
      'Le point de fonctionnement est le croisement entre la courbe de la pompe et celle du réseau.',
      'Deux branches en parallèle ont la même perte de charge : la moins résistante prend le plus de débit.',
      'La cavitation se prévient en gardant assez de pression à l\'entrée de la pompe.'
    ]
  },

  quiz: [
    {
      q: 'Que représente le point de fonctionnement d\'une pompe installée sur un réseau ?',
      options: [
        'Le débit maximal que la pompe peut fournir',
        'Le débit et la hauteur où la pompe et le réseau s\'accordent',
        'Le débit pour lequel le rendement de la pompe est le meilleur',
        'La hauteur fournie par la pompe quand la vanne est fermée'
      ],
      answer: 1,
      correction: 'La pompe fournit une hauteur, le réseau en demande une : le débit se stabilise quand elles sont égales. Rien ne garantit que ce soit au meilleur rendement : c\'est au technicien de choisir la pompe pour s\'en approcher.'
    },
    {
      q: 'Le débit dans un réseau de chauffage est multiplié par deux. Que devient la perte de charge ?',
      options: [
        'Elle ne change pas',
        'Elle est multipliée par deux',
        'Elle est multipliée par quatre',
        'Elle est divisée par deux'
      ],
      answer: 2,
      correction: 'La perte de charge est proportionnelle au carré du débit : 2 au carré donne 4. C\'est pour cela qu\'un débit trop grand coûte cher en électricité de pompage.'
    },
    {
      q: 'Un tube droit de 25 m a une perte de charge linéique de 12 Pa/m. Quelle est sa perte de charge ?',
      options: ['300 Pa', '2,1 Pa', '37 Pa', '150 Pa'],
      answer: 0,
      correction: 'Chaque mètre fait perdre 12 Pa :$$12 \\times 25 = 300\\ \\text{Pa}$$La valeur 37 vient d\'une addition, et 2,1 d\'une division.'
    },
    {
      q: 'La chaufferie d\'un immeuble de 20 m de haut est au sous-sol. Le réseau de chauffage est fermé et plein d\'eau. Que doit vaincre la pompe de circulation ?',
      options: [
        'La hauteur du bâtiment seulement',
        'La hauteur du bâtiment et les pertes de charge',
        'La pression de remplissage du réseau',
        'Les pertes de charge du réseau seulement'
      ],
      answer: 3,
      correction: 'Dans un réseau fermé, le poids de l\'eau qui descend compense celui de l\'eau qui monte. La hauteur compte pour la pression de remplissage, pas pour le choix de la pompe.'
    },
    {
      q: 'Une pompe a pour équation $H = 6 - 0{,}006\\,q^2$ et le réseau $H = 0{,}009\\,q^2$. Quel est le débit de fonctionnement, en m³/h ?',
      options: ['400 m³/h', '25,8 m³/h', '20 m³/h', '31,6 m³/h'],
      answer: 2,
      correction: 'On écrit que les deux hauteurs sont égales :$$\\begin{aligned} 6 &= 0{,}015\\,q^2 \\\\[8pt] q &= \\sqrt{\\dfrac{6}{0{,}015}} = 20\\ \\text{m}^3\\text{/h} \\end{aligned}$$La valeur 400 est le carré du débit. La valeur 25,8 oublie le terme de la pompe.'
    },
    {
      q: 'On ferme en partie une vanne sur un réseau. La pompe tourne à vitesse fixe. Comment se déplace le point de fonctionnement ?',
      options: [
        'Le débit diminue et la hauteur de la pompe augmente',
        'Le débit diminue et la hauteur de la pompe diminue',
        'Le débit augmente et la hauteur de la pompe diminue',
        'Le débit ne change pas et la hauteur augmente'
      ],
      answer: 0,
      correction: 'La vanne augmente l\'impédance : la courbe du réseau devient plus raide. Le point se déplace sur la courbe de la pompe, vers les petits débits, où la hauteur est plus grande.'
    },
    {
      q: 'Deux branches en parallèle sont alimentées par la même pompe. La branche B a une impédance quatre fois plus grande que la branche A. Comment les débits se partagent-ils ?',
      options: [
        'Les deux branches ont le même débit',
        'La branche A a un débit deux fois plus grand que B',
        'La branche A a un débit quatre fois plus grand que B',
        'La branche B a un débit deux fois plus grand que A'
      ],
      answer: 1,
      correction: 'Les deux branches ont la même perte de charge. Le rapport des débits est la racine carrée du rapport des impédances :$$\\dfrac{q_A}{q_B} = \\sqrt{4} = 2$$Le rapport 4 oublie la racine carrée.'
    },
    {
      q: 'Les radiateurs proches de la chaufferie sont brûlants, ceux du bout du réseau sont tièdes. La puissance de la chaudière est suffisante. Quelle est la première action à mener ?',
      options: [
        'Installer une pompe plus puissante',
        'Augmenter la température de la chaudière',
        'Fermer un peu les vannes des branches les plus éloignées',
        'Fermer un peu les vannes des branches les plus proches'
      ],
      answer: 3,
      correction: 'Les branches proches, moins résistantes, prennent trop de débit. Les freiner renvoie l\'eau vers le bout du réseau : c\'est l\'équilibrage. Une pompe plus puissante augmenterait tous les débits, y compris ceux qui sont déjà trop grands.'
    },
    {
      q: 'Une pompe fait un bruit de graviers et son débit chute. Quelle situation peut provoquer cette cavitation ?',
      options: [
        'Une vanne trop fermée à la sortie de la pompe',
        'Une eau trop froide à l\'entrée de la pompe',
        'Un filtre bouché à l\'entrée de la pompe',
        'Une pression de remplissage trop élevée'
      ],
      answer: 2,
      correction: 'Le filtre bouché fait baisser la pression à l\'entrée, jusqu\'à la formation de bulles de vapeur. Une eau froide et une pression élevée éloignent au contraire ce risque.'
    }
  ],

  exercices: [
    {
      titre: 'Point de fonctionnement d\'une pompe',
      source: null,
      generate() {
        const l = pick([
          'Le réseau de chauffage d\'un lycée vient d\'être rénové, et sa pompe a été changée',
          'Une pompe fait circuler l\'eau glacée dans une clinique',
          'Une pompe alimente les radiateurs d\'une résidence de soixante logements'
        ]);
        let H0, a, b, q;
        do { H0 = randFloat(6, 14, 1); a = rand(3, 12) / 1000; b = rand(5, 18) / 1000; q = Math.sqrt(H0 / (a + b)); } while (q < 14 || q > 34);
        const c = parseFloat((a + b).toFixed(3)), q2 = parseFloat((H0 / c).toFixed(1)), r = parseFloat(Math.sqrt(q2).toFixed(1));
        const d = Math.abs(b - a) > 0.0005 ? [Math.sqrt(H0 / Math.abs(b - a))] : [];
        return {
          statement: `${l}. Le fabricant donne l'équation de la pompe : $H = ${fr(H0, 1)} - ${fr(a, 3)}\\,q^2$. Les mesures ont permis d'écrire celle du réseau fermé : $H = ${fr(b, 3)}\\,q^2$. Les hauteurs sont en mCE et le débit en m³/h.<br/><br/>Avant la mise en service, on cherche le débit qui va s'établir.<br/><br/><strong>Quel est le débit au point de fonctionnement, en m³/h, arrondi au dixième ?</strong>`,
          answer: r, tolerance: 0.2, unit: 'm³/h',
          pieges: [Math.sqrt(H0 / b), q2, ...d].filter(p => Math.abs(p - r) > 0.25),
          hint: 'Au point de fonctionnement, la pompe fournit la hauteur que le réseau demande. Écris cette égalité, puis regroupe les termes en q au carré.',
          solution: [
            `Les deux hauteurs sont égales :$$\\begin{aligned} ${fr(H0, 1)} - ${fr(a, 3)}\\,q^2 &= ${fr(b, 3)}\\,q^2 \\\\[8pt] ${fr(H0, 1)} &= ${fr(c, 3)}\\,q^2 \\end{aligned}$$`,
            `Carré du débit :$$q^2 = \\dfrac{${fr(H0, 1)}}{${fr(c, 3)}} = ${fr(q2, 1)}$$`,
            `Débit :$$q = \\sqrt{${fr(q2, 1)}} = ${fr(r, 1)}\\ \\text{m}^3\\text{/h}$$`
          ]
        };
      }
    },
    {
      titre: 'Changer le débit d\'un réseau',
      source: null,
      generate() {
        const l = pick([
          { t: 'Après l\'isolation d\'un immeuble, on réduit le débit du chauffage', s: -1 },
          { t: 'On ajoute des bureaux sur un circuit d\'eau glacée, sans changer les tubes principaux, et le débit augmente', s: 1 },
          { t: 'Dans une piscine, on ralentit la pompe de filtration pendant la nuit', s: -1 }
        ]);
        const q1 = rand(8, 24), k = l.s < 0 ? randFloat(0.55, 0.85, 2) : randFloat(1.15, 1.45, 2), q2 = parseFloat((q1 * k).toFixed(1)), p1 = rand(20, 60);
        const r = parseFloat((p1 * (q2 / q1) ** 2).toFixed(1));
        return {
          statement: `${l.t}. Le débit passe de ${q1} m³/h à ${nb(q2, 1)} m³/h. À l'origine, la perte de charge mesurée sur le circuit principal est de ${p1} kPa. Aucune vanne de ce circuit n'est modifiée.<br/><br/>Il faut connaître la nouvelle perte de charge pour régler la pompe.<br/><br/><strong>Quelle est la perte de charge avec le nouveau débit, en kPa, arrondie au dixième ?</strong>`,
          answer: r, tolerance: Math.max(0.1, parseFloat((r * 0.01).toFixed(2))), unit: 'kPa',
          pieges: [p1, p1 * q2 / q1, p1 * (q1 / q2) ** 2],
          hint: 'Le circuit ne change pas : sa perte de charge suit le carré du débit. Compare d\'abord les deux débits.',
          solution: [
            `La perte de charge est proportionnelle au carré du débit :$$\\Delta p_2 = \\Delta p_1 \\times \\left(\\dfrac{q_2}{q_1}\\right)^2$$`,
            `Application :$$\\begin{aligned} \\Delta p_2 &= ${p1} \\times \\left(\\dfrac{${fr(q2, 1)}}{${q1}}\\right)^2 \\\\[8pt] \\Delta p_2 &= ${fr(r, 1)}\\ \\text{kPa} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Perte de charge d\'un tronçon',
      source: null,
      generate() {
        const l = pick([
          { t: 'Entre la chaudière et le collecteur d\'une école', L: [18, 45], z: [8, 20] },
          { t: 'Entre un groupe d\'eau glacée en terrasse et un local technique', L: [30, 70], z: [10, 24] },
          { t: 'Dans une chaufferie de quartier, entre deux échangeurs', L: [8, 20], z: [12, 28] }
        ]);
        const L = rand(l.L[0], l.L[1]), z = rand(l.z[0], l.z[1]), j = 10 * rand(9, 20), v = randFloat(0.6, 1.3, 1);
        const a = j * L, pd = Math.round(500 * v * v), b = z * pd, T = a + b;
        return {
          statement: `${l.t}, l'eau circule à ${nb(v, 1)} m/s dans un tube de ${L} m de long. L'abaque donne une perte linéique de ${j} Pa/m. Les coudes, les vannes et les tés ont un coefficient total de ${z}. La masse volumique de l'eau est de 1 000 kg/m³.<br/><br/>On additionne les pertes pour choisir la pompe.<br/><br/><strong>Quelle est la perte de charge totale du tronçon, en Pa, arrondie à l'unité ?</strong>`,
          answer: T, tolerance: Math.round(T * 0.005), unit: 'Pa',
          pieges: [a, b, a + 2 * b, a + pd],
          hint: 'Calcule séparément les pertes dues à la longueur et celles dues aux accidents. Pour les secondes, attention au carré de la vitesse et à la division par 2.',
          solution: [
            `Pertes linéiques :$$${j} \\times ${L} = ${a}\\ \\text{Pa}$$`,
            `Pression due à la vitesse :$$\\dfrac{1000 \\times ${fr(v, 1)}^2}{2} = ${pd}\\ \\text{Pa}$$`,
            `Pertes singulières :$$${z} \\times ${pd} = ${b}\\ \\text{Pa}$$`,
            `Perte de charge totale :$$${a} + ${b} = ${T}\\ \\text{Pa}$$`
          ]
        };
      }
    },
    {
      titre: 'Partage du débit entre deux branches',
      source: null,
      generate() {
        const l = pick([
          { a: 'le rez-de-chaussée', b: 'l\'étage', t: 'Une colonne de chauffage alimente les deux niveaux d\'un cabinet médical' },
          { a: 'l\'aile nord', b: 'l\'aile sud', t: 'Un collecteur alimente les deux ailes d\'un collège' },
          { a: 'les vestiaires', b: 'la grande salle', t: 'Un circuit d\'eau chaude se partage en deux dans un gymnase' }
        ]);
        let Z1, Z2, q, k, q1;
        do { Z1 = randFloat(0.2, 0.9, 2); Z2 = randFloat(0.4, 2.5, 2); q = randFloat(3, 9, 1); k = parseFloat(Math.sqrt(Z2 / Z1).toFixed(2)); q1 = parseFloat((q * k / (1 + k)).toFixed(2)); } while (Z2 / Z1 < 1.6 || Z2 / Z1 > 5);
        const s = parseFloat((1 + k).toFixed(2)), q2 = parseFloat((q / s).toFixed(2)), rep = parseFloat((q - q2).toFixed(2));
        return {
          statement: `${l.t}. Le débit total est de ${nb(q, 1)} m³/h. L'impédance de la branche qui dessert ${l.a} est de ${nb(Z1, 2)}, et celle de la branche qui dessert ${l.b} de ${nb(Z2, 2)}, dans la même unité. Les vannes d'équilibrage ne sont pas encore réglées.<br/><br/>Le technicien veut savoir quelle branche reçoit trop d'eau.<br/><br/><strong>Quel débit passe dans la branche qui dessert ${l.a}, en m³/h, arrondi au centième ?</strong>`,
          answer: rep, tolerance: 0.04, unit: 'm³/h',
          pieges: [q2, q / 2, q * Z2 / (Z1 + Z2)],
          hint: 'Les deux branches ont la même perte de charge. Calcule le rapport de leurs débits avec une racine carrée, puis utilise le débit total.',
          solution: [
            `On note 1 la branche qui dessert ${l.a} et 2 l'autre. Rapport des débits :$$\\dfrac{q_1}{q_2} = \\sqrt{\\dfrac{${fr(Z2, 2)}}{${fr(Z1, 2)}}} = ${fr(k, 2)}$$`,
            `Le débit total vaut donc ${nb(s, 2)} fois le débit de la branche 2 :$$q_2 = \\dfrac{${fr(q, 1)}}{${fr(s, 2)}} = ${fr(q2, 2)}\\ \\text{m}^3\\text{/h}$$`,
            `Débit de la branche 1 :$$q_1 = ${fr(q, 1)} - ${fr(q2, 2)} = ${fr(rep, 2)}\\ \\text{m}^3\\text{/h}$$`
          ]
        };
      }
    },
    {
      titre: 'La pompe d\'un circuit de radiateurs',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2018',
      enonce: 'Une pompe à vitesse variable alimente des radiateurs équipés de robinets thermostatiques. Au point nominal, elle débite 3 m³/h avec une hauteur de 4 mCE et absorbe 60 W. L\'eau part à 60 °C et revient à 40 °C.<br/><br/>À la mi-saison, le débit descend à 2 m³/h, et la pompe maintient toujours 0,4 bar entre ses deux côtés.<br/><br/>On prend 1 000 kg/m³ et 4,185 kJ/(kg·K) pour l\'eau.<br/><br/><strong>1. Calcule la puissance de chauffage transportée au point nominal.<br/>2. Calcule la puissance hydraulique, puis le rendement de la pompe.<br/>3. Comment la pompe est-elle réglée ? Quel est l\'intérêt pour les radiateurs ?</strong>',
      correction: [
        '<strong>1.</strong> Débit en masse :$$\\dfrac{3 \\times 1000}{3600} = 0{,}833\\ \\text{kg/s}$$Puissance de chauffage :$$P = 0{,}833 \\times 4{,}185 \\times (60 - 40) = 69{,}7\\ \\text{kW}$$',
        '<strong>2.</strong> Puissance hydraulique :$$P_{\\text{hyd}} = \\dfrac{1000 \\times 9{,}81 \\times 4 \\times 3}{3600} = 32{,}7\\ \\text{W}$$Rendement :$$\\eta = \\dfrac{32{,}7}{60} \\times 100 = 54{,}5\\ \\%$$La pompe absorbe 60 W pour transporter près de 70 kW de chaleur.',
        '<strong>3.</strong> La hauteur de 4 mCE correspond à 0,4 bar environ : elle ne change pas quand le débit baisse. La pompe est réglée en pression différentielle constante.<br/><br/>Quand des robinets se ferment, elle ralentit. Les autres radiateurs gardent leur débit, et les robinets ne sifflent pas.'
      ]
    },
    {
      titre: 'Diviser le débit par deux',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2021',
      enonce: 'Une pompe à vitesse variable fait circuler 2 m³/h dans un circuit fermé, avec une hauteur de 6 mCE. Elle absorbe 70 W. On règle sa vitesse pour obtenir 1 m³/h, sans toucher aux vannes. Elle absorbe alors 10 W.<br/><br/>On prend 1 000 kg/m³ pour l\'eau.<br/><br/><strong>1. Calcule la hauteur demandée par le circuit à 1 m³/h.<br/>2. Calcule la puissance hydraulique dans les deux cas.<br/>3. Pourquoi vaut-il mieux ralentir la pompe que fermer une vanne ?</strong>',
      correction: [
        '<strong>1.</strong> Le circuit ne change pas : la hauteur suit le carré du débit.$$H = 6 \\times \\left(\\dfrac{1}{2}\\right)^2 = 1{,}5\\ \\text{mCE}$$',
        '<strong>2.</strong> Puissance hydraulique :$$\\begin{aligned} \\text{À 2 m}^3\\text{/h} &: \\dfrac{1000 \\times 9{,}81 \\times 6 \\times 2}{3600} = 32{,}7\\ \\text{W} \\\\[8pt] \\text{À 1 m}^3\\text{/h} &: \\dfrac{1000 \\times 9{,}81 \\times 1{,}5 \\times 1}{3600} = 4{,}1\\ \\text{W} \\end{aligned}$$Elle est divisée par huit.',
        '<strong>3.</strong> En ralentissant, la pompe fournit seulement la hauteur utile : la puissance absorbée passe de 70 à 10 W.<br/><br/>En fermant une vanne, le débit baisserait aussi, mais la pompe fournirait une grande hauteur, perdue dans la vanne. L\'économie d\'électricité serait bien plus faible.'
      ]
    },
    {
      titre: 'Une pompe bruyante sur un réservoir d\'eau chaude',
      type: 'libre',
      source: null,
      enonce: 'Une pompe aspire de l\'eau à 80 °C dans un réservoir ouvert à l\'air libre. Le niveau d\'eau est à 1,5 m au-dessus de la pompe. La pompe a besoin d\'un NPSH de 4 m.<br/><br/>À 80 °C, la masse volumique de l\'eau est de 972 kg/m³ et sa pression de vapeur de 47 400 Pa. La pression de l\'air est de 101 300 Pa. La perte de charge entre le réservoir et la pompe est de 8 000 Pa quand le filtre est propre.<br/><br/><strong>1. Calcule la pression absolue à l\'entrée de la pompe.<br/>2. Calcule le NPSH disponible et conclus.<br/>3. Le filtre s\'encrasse et la perte de charge atteint 35 000 Pa. Que se passe-t-il ?</strong>',
      correction: [
        '<strong>1.</strong> La hauteur d\'eau ajoute de la pression, le filtre et le tube en retirent :$$\\begin{aligned} p &= 101300 + 972 \\times 9{,}81 \\times 1{,}5 - 8000 \\\\[8pt] p &= 107603\\ \\text{Pa} \\end{aligned}$$',
        '<strong>2.</strong> NPSH disponible :$$\\begin{aligned} NPSH &= \\dfrac{107603 - 47400}{972 \\times 9{,}81} \\\\[8pt] NPSH &= 6{,}3\\ \\text{m} \\end{aligned}$$Il dépasse les 4 m demandés : la pompe fonctionne normalement.',
        '<strong>3.</strong> La pression à l\'entrée baisse de 27 000 Pa :$$\\begin{aligned} p &= 107603 - 27000 = 80603\\ \\text{Pa} \\\\[8pt] NPSH &= \\dfrac{80603 - 47400}{972 \\times 9{,}81} = 3{,}5\\ \\text{m} \\end{aligned}$$Il est inférieur à 4 m : la pompe risque de caviter. On entend un bruit de graviers et la roue s\'abîme. Il faut nettoyer le filtre et surveiller sa perte de charge.'
      ]
    }
  ],

  probleme: {
    context: 'Le réseau de chauffage d\'une résidence est équipé d\'une pompe à vitesse fixe, d\'équation $H = 10 - 0{,}010\\,q^2$. Avec toutes les vannes ouvertes, le réseau fermé demande $H = 0{,}015\\,q^2$. Les hauteurs sont en mCE et les débits en m³/h.<br/><br/>Le débit est trop grand. Un technicien ferme en partie une vanne : le réseau demande alors $H = 0{,}025\\,q^2$. Le bureau d\'études propose plutôt une pompe à vitesse variable. On prend 1 000 kg/m³ pour l\'eau.',
    tasks: [
      'Calculer le débit et la hauteur avec toutes les vannes ouvertes.',
      'Calculer le débit et la hauteur après la fermeture partielle de la vanne.',
      'Avec la vanne ouverte, calculer la hauteur utile pour obtenir ce second débit.',
      'Comparer la puissance hydraulique des deux solutions, vanne ou vitesse variable, pour ce débit.',
      'Conclure sur la meilleure solution.'
    ],
    solutions: [
      'Les deux hauteurs sont égales :$$\\begin{aligned} 10 &= (0{,}010 + 0{,}015)\\,q^2 \\\\[8pt] q &= \\sqrt{\\dfrac{10}{0{,}025}} = 20\\ \\text{m}^3\\text{/h} \\\\[8pt] H &= 0{,}015 \\times 20^2 = 6\\ \\text{mCE} \\end{aligned}$$',
      'Avec la nouvelle courbe de réseau :$$\\begin{aligned} 10 &= (0{,}010 + 0{,}025)\\,q^2 \\\\[8pt] q &= \\sqrt{\\dfrac{10}{0{,}035}} = 16{,}9\\ \\text{m}^3\\text{/h} \\\\[8pt] H &= 0{,}025 \\times 16{,}9^2 = 7{,}1\\ \\text{mCE} \\end{aligned}$$Le débit baisse, mais la pompe fournit une hauteur plus grande.',
      'Avec la vanne ouverte :$$H = 0{,}015 \\times 16{,}9^2 = 4{,}3\\ \\text{mCE}$$La vanne fait donc perdre 7,1 − 4,3 = 2,8 mCE.',
      'Avec la vanne :$$\\dfrac{1000 \\times 9{,}81 \\times 7{,}1 \\times 16{,}9}{3600} = 327\\ \\text{W}$$Avec la vitesse variable :$$\\dfrac{1000 \\times 9{,}81 \\times 4{,}3 \\times 16{,}9}{3600} = 198\\ \\text{W}$$La différence est de 129 W, soit 39 % de moins.',
      'Les deux solutions donnent le bon débit. La vanne gaspille une partie de la pression, alors que la pompe à vitesse variable fournit seulement la hauteur utile. La vanne garde son rôle pour équilibrer les branches entre elles.'
    ],
    finalAnswer: 'La vanne ramène le débit de 20 à 16,9 m³/h, mais la pompe monte à 7,1 mCE. Une pompe à vitesse variable obtient le même débit avec 4,3 mCE, soit 39 % de puissance hydraulique en moins.'
  }
});
