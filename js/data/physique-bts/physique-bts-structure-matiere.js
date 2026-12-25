/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-structure-matiere.js
   Physique-chimie : atomes, ions, molécules et états de la matière
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-structure-matiere',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Structure de la matière',
  subtitle: 'Atomes, ions, molécules, liaisons et états de la matière',
  keywords: ['Atome', 'Isotope', 'Ion', 'Représentation de Lewis', 'Liaison métallique', 'Liaison hydrogène', 'Changement d\'état'],

  cours: {
    intro: 'Dans un groupe d\'eau glacée, trois matières travaillent ensemble : le cuivre des tubes, l\'eau glycolée qui circule et le fluide frigorigène qui bout dans l\'évaporateur.<br/><br/>Pourquoi le cuivre conduit-il si bien la chaleur ? Pourquoi le glycol se mélange-t-il à l\'eau ? Pourquoi le fluide peut-il bouillir des milliers de fois sans s\'abîmer ? Les réponses sont dans la structure de la matière.',
    principe: '<strong>L\'atome.</strong> Un atome contient un noyau, fait de protons et de neutrons, entouré d\'électrons. Il est neutre : il a autant d\'électrons que de protons. Presque toute sa masse est dans le noyau.<br/><br/><strong>Les électrons externes.</strong> Les électrons se répartissent en couches : 2 au plus sur la première, 8 au plus sur la deuxième. Ceux de la dernière couche fixent le comportement chimique. Les atomes d\'une même colonne du tableau périodique ont le même nombre d\'électrons externes, donc des propriétés voisines.<br/><br/><strong>La règle de l\'octet.</strong> Un atome est stable avec 8 électrons externes, ou 2 pour l\'hydrogène (règle du duet). Pour y arriver, il perd des électrons, il en gagne, ou il en partage avec un voisin. S\'il en perd ou en gagne, il devient un ion. S\'il en partage, il forme une liaison covalente.<br/><br/><strong>Les liaisons.</strong> Dans un métal, les électrons externes sont mis en commun par tous les atomes et circulent librement. Entre deux molécules, il n\'existe que des interactions faibles : Van der Waals et, plus forte, la liaison hydrogène. Ce sont elles qui cèdent quand un liquide bout. Les liaisons covalentes, elles, restent intactes.',
    diagram: {
      title: 'Deux molécules d\'eau',
      svg: `
        <svg viewBox="0 0 360 250" role="img" aria-labelledby="sm-eau-t sm-eau-d">
          <title id="sm-eau-t">Deux molécules d'eau reliées par une liaison hydrogène</title>
          <desc id="sm-eau-d">La première molécule d'eau a un atome d'oxygène relié à deux atomes d'hydrogène par des liaisons covalentes. Elle est coudée, avec un angle de 104,5 degrés, et porte deux doublets non liants. Un de ses hydrogènes est attiré par l'oxygène de la deuxième molécule : c'est la liaison hydrogène, en pointillés.</desc>
          <path class="trait" d="M98.900 103.600L74.700 122.300M121.100 103.600L145.300 122.300"/>
          <path class="trait" d="M90 82L100 73M120 73L130 82"/>
          <path class="pointille" d="M162.700 135.700L206 169.400"/>
          <path class="trait" d="M225.600 189.100L244.300 213.300M225.600 166.900L244.300 142.700"/>
          <path class="trait" d="M200 183V196M214 158L203 153"/>
          <circle class="trait" cx="110" cy="95" r="14"/>
          <circle class="trait" cx="217" cy="178" r="14"/>
          <circle class="trait-doux" cx="66" cy="129" r="11"/>
          <circle class="trait-doux" cx="154" cy="129" r="11"/>
          <circle class="trait-doux" cx="251" cy="134" r="11"/>
          <circle class="trait-doux" cx="251" cy="222" r="11"/>
          <text class="texte" x="110" y="100" font-size="14" text-anchor="middle">O</text>
          <text class="texte" x="217" y="183" font-size="14" text-anchor="middle">O</text>
          <text class="texte" x="66" y="134" font-size="13" text-anchor="middle">H</text>
          <text class="texte" x="154" y="134" font-size="13" text-anchor="middle">H</text>
          <text class="texte" x="251" y="139" font-size="13" text-anchor="middle">H</text>
          <text class="texte" x="251" y="227" font-size="13" text-anchor="middle">H</text>
          <path class="trait-doux" d="M94 107.400A20 20 0 0 0 126 107.400"/>
          <text class="texte" x="110" y="134" font-size="13" text-anchor="middle">104,5°</text>
          <path class="trait-doux" d="M44 48L82 112M154 44L130 72M262 102L190 153"/>
          <text class="texte" x="6" y="40" font-size="13">Liaison covalente</text>
          <text class="texte" x="140" y="36" font-size="13">Doublet non liant</text>
          <text class="accent" x="234" y="95" font-size="13">Liaison hydrogène</text>
        </svg>`,
      caption: 'Dans chaque molécule d\'eau, les liaisons covalentes sont fortes. Entre deux molécules, la liaison hydrogène est beaucoup plus faible.'
    },
    diagrams: [
      {
        title: 'Les états d\'un corps pur',
        svg: `
          <svg viewBox="0 0 360 250" role="img" aria-labelledby="sm-pt-t sm-pt-d">
            <title id="sm-pt-t">Allure du diagramme pression-température de l'eau</title>
            <desc id="sm-pt-d">En abscisse la température, en ordonnée la pression. Trois courbes partent du point triple et séparent les domaines du solide, du liquide et du gaz. La courbe entre liquide et gaz s'arrête au point critique. Une flèche vers la droite traverse cette courbe : c'est une vaporisation.</desc>
            <path class="axe" d="M36 14V216H352"/>
            <path class="trait" d="M40 208Q92 200 122 168M122 168L108 26M122 168Q226 142 294 62"/>
            <path class="chaud" d="M206 92H290M283 87.500L291 92L283 96.500"/>
            <circle class="point" cx="122" cy="168" r="4.500"/>
            <circle class="point" cx="294" cy="62" r="4.500"/>
            <text class="texte" x="72" y="110" font-size="13" text-anchor="middle">Solide</text>
            <text class="texte" x="164" y="62" font-size="13" text-anchor="middle">Liquide</text>
            <text class="texte" x="262" y="170" font-size="13" text-anchor="middle">Gaz</text>
            <text class="texte" x="128" y="188" font-size="13">Point triple</text>
            <text class="texte" x="294" y="46" font-size="13" text-anchor="middle">Point critique</text>
            <text class="texte" x="350" y="112" font-size="13" text-anchor="end">Vaporisation</text>
            <text class="texte-doux" x="44" y="20" font-size="13">Pression</text>
            <text class="texte-doux" x="352" y="238" font-size="13" text-anchor="end">Température</text>
          </svg>`,
        caption: 'Allure du diagramme d\'états de l\'eau, sans échelle. Sur une courbe, les deux états voisins existent ensemble.'
      }
    ],
    definitions: [
      { term: 'Numéro atomique $Z$ et nombre de masse $A$', def: '$Z$ est le nombre de protons du noyau : il identifie l\'élément chimique. $A$ est le nombre total de protons et de neutrons.' },
      { term: 'Isotopes', def: 'Atomes du même élément, donc de même $Z$, qui n\'ont pas le même nombre de neutrons. Exemple : le cuivre 63 et le cuivre 65.' },
      { term: 'Ion monoatomique', def: 'Atome qui a perdu ou gagné des électrons. Un cation est positif (Ca²⁺ a perdu 2 électrons), un anion est négatif (Cl⁻ a gagné 1 électron). Le noyau ne change pas.' },
      { term: 'Liaison covalente', def: 'Doublet d\'électrons partagé entre deux atomes d\'une même molécule. C\'est une liaison forte.' },
      { term: 'Liaison métallique', def: 'Mise en commun des électrons externes par tous les atomes du métal. Ces électrons libres expliquent la bonne conduction de l\'électricité et de la chaleur, ainsi que la déformation du métal sans rupture.' },
      { term: 'Interactions de Van der Waals', def: 'Attractions électriques faibles entre toutes les molécules, même neutres. Elles sont plus fortes quand les molécules sont grosses ou polaires.' },
      { term: 'Liaison hydrogène', def: 'Attraction entre un hydrogène lié à un atome très attracteur (O, N ou F) et un doublet non liant d\'un atome O, N ou F voisin. Elle explique la température d\'ébullition élevée de l\'eau.' }
    ],
    formulas: [
      { tex: 'N = A - Z', legende: '$N$ : nombre de neutrons<br/>$A$ : nombre de masse<br/>$Z$ : numéro atomique<br/>Notation d\'un noyau : $^{A}_{Z}\\text{X}$, par exemple $^{63}_{29}\\text{Cu}$' },
      { tex: 'n_{\\text{e}} = Z - q', legende: '$n_{\\text{e}}$ : nombre d\'électrons de l\'ion<br/>$q$ : charge de l\'ion, avec son signe ($+2$ pour Cu²⁺, $-1$ pour Cl⁻)' },
      { tex: 'n_{\\text{d}} = \\dfrac{\\text{somme des électrons externes}}{2}', legende: '$n_{\\text{d}}$ : nombre total de doublets d\'une molécule neutre<br/>Électrons externes : H 1 ; C 4 ; N 5 ; O 6 ; F et Cl 7' }
    ],
    method: {
      title: 'Écrire une représentation de Lewis et prévoir la forme de la molécule',
      steps: [
        'Compter les électrons externes de chaque atome, puis les additionner.',
        'Diviser par 2 pour obtenir le nombre total de doublets.',
        'Relier les atomes voisins par un doublet liant, puis placer les doublets restants pour respecter l\'octet (duet pour H).',
        'S\'il manque des électrons à un atome, remplacer un doublet non liant voisin par une liaison double.',
        'Compter les directions autour de l\'atome central : chaque voisin compte pour une direction, même s\'il est lié par une liaison double, et chaque doublet non liant compte aussi pour une.',
        'En déduire la forme : 4 directions donnent un arrangement en tétraèdre, 3 un triangle plan, 2 une droite.'
      ]
    },
    example: {
      statement: 'Un technicien prépare de l\'eau glycolée. Pour comprendre pourquoi l\'eau est un bon solvant, il veut connaître la forme de sa molécule, H₂O. L\'hydrogène a 1 électron externe et l\'oxygène en a 6.<br/><br/>Établir la représentation de Lewis de l\'eau, puis prévoir sa forme.',
      steps: [
        'Nombre total de doublets :$$\\begin{aligned} n_{\\text{d}} &= \\dfrac{2 \\times 1 + 6}{2} \\\\[8pt] n_{\\text{d}} &= \\dfrac{8}{2} = 4 \\end{aligned}$$',
        'Deux doublets relient l\'oxygène aux deux hydrogènes. Il reste 2 doublets non liants, placés sur l\'oxygène. Vérification : l\'oxygène est entouré de 4 doublets, soit 8 électrons, et chaque hydrogène a 2 électrons.',
        'Autour de l\'oxygène, il y a 4 directions : 2 voisins et 2 doublets non liants. Elles pointent vers les sommets d\'un tétraèdre. Les trois atomes forment donc une molécule coudée. Les doublets non liants resserrent l\'angle, qui vaut 104,5° au lieu de 109,5°.',
        'L\'oxygène attire davantage les électrons que l\'hydrogène. Comme la molécule est coudée, elle a un côté négatif et un côté positif : elle est polaire.'
      ],
      answer: 'L\'eau a 2 doublets liants et 2 doublets non liants. Sa molécule est coudée et polaire. Elle entoure facilement les ions et forme des liaisons hydrogène avec le glycol : elle dissout les deux.'
    },
    piege: '<strong>Changer le nombre de protons pour former un ion.</strong> Le cuivre a 29 protons. L\'ion Cu²⁺ en a toujours 29 : il a perdu 2 électrons, il lui en reste 27.<br/><br/>Le signe + indique un manque d\'électrons, pas un ajout de protons. Si le nombre de protons changeait, ce ne serait plus du cuivre.',
    recap: [
      'Le nombre de protons identifie l\'élément. Les isotopes diffèrent par le nombre de neutrons, les ions par le nombre d\'électrons.',
      'Les atomes perdent, gagnent ou partagent des électrons pour avoir 8 électrons externes (2 pour l\'hydrogène).',
      'Les électrons libres des métaux expliquent leur conduction électrique et thermique.',
      'Un changement d\'état rompt des interactions entre molécules, jamais les liaisons covalentes de la molécule.',
      'Dans un corps pur, l\'état dépend de deux grandeurs : la température et la pression.'
    ]
  },

  quiz: [
    {
      q: 'Le noyau d\'un atome de cuivre s\'écrit $^{63}_{29}\\text{Cu}$. Combien de neutrons contient-il ?',
      options: ['29', '63', '34', '92'],
      answer: 2,
      correction: 'Le nombre de neutrons est la différence entre $A$ et $Z$ :$$N = 63 - 29 = 34$$63 est le total des protons et des neutrons. 92 vient d\'une addition à la place d\'une soustraction.'
    },
    {
      q: 'Le magnésium a pour numéro atomique 12. Combien d\'électrons possède l\'ion Mg²⁺, présent dans une eau dure ?',
      options: ['10', '12', '14', '24'],
      answer: 0,
      correction: 'La charge $2+$ signifie que l\'atome a perdu 2 électrons : il en reste $12 - 2 = 10$. Trouver 14 revient à ajouter les 2 électrons au lieu de les retirer.'
    },
    {
      q: 'Le cuivre naturel contient du cuivre 63 et du cuivre 65. Qu\'est-ce qui différencie ces deux atomes ?',
      options: ['Le nombre de protons', 'Le nombre d\'électrons', 'La charge du noyau', 'Le nombre de neutrons'],
      answer: 3,
      correction: 'Ce sont deux isotopes : même nombre de protons, donc même élément et même charge du noyau, mais 34 neutrons pour l\'un et 36 pour l\'autre.'
    },
    {
      q: 'Le chlore a 7 électrons externes. Quel ion forme-t-il le plus facilement ?',
      options: [
        'Cl⁻, car il gagne un électron',
        'Cl⁺, car il perd un électron',
        'Cl⁷⁺, car il perd toute sa couche externe',
        'Cl²⁻, car il gagne deux électrons'
      ],
      answer: 0,
      correction: 'Avec un électron de plus, le chlore a 8 électrons externes : la règle de l\'octet est respectée. Perdre 7 électrons demanderait beaucoup trop d\'énergie.'
    },
    {
      q: 'Pourquoi le cuivre conduit-il bien le courant électrique ?',
      options: [
        'Ses noyaux se déplacent librement d\'un bout à l\'autre du fil',
        'Ses électrons externes circulent dans tout le métal',
        'Ses molécules sont polaires et s\'orientent dans le fil',
        'Ses atomes échangent leurs protons de proche en proche'
      ],
      answer: 1,
      correction: 'Dans la liaison métallique, les électrons externes n\'appartiennent plus à un atome précis : ils circulent dans tout le métal. Les noyaux, eux, vibrent sur place. Un métal n\'est pas fait de molécules.'
    },
    {
      q: 'Dans la molécule de méthane CH₄, le carbone est entouré de quatre doublets liants. Quelle est la forme de la molécule ?',
      options: ['Un carré plan', 'Une droite', 'Un tétraèdre', 'Une forme coudée'],
      answer: 2,
      correction: 'Les quatre doublets se repoussent et s\'éloignent le plus possible dans l\'espace : ils pointent vers les sommets d\'un tétraèdre. Le carré plan vient souvent du dessin de Lewis, qui est fait à plat.'
    },
    {
      q: 'Quand l\'eau bout dans une bouilloire, que se passe-t-il à l\'échelle des molécules ?',
      options: [
        'Les liaisons entre O et H se rompent dans chaque molécule',
        'Les molécules se transforment en dihydrogène et en dioxygène',
        'Les molécules grossissent et s\'échappent du liquide',
        'Les attractions entre les molécules sont vaincues'
      ],
      answer: 3,
      correction: 'La vapeur est toujours faite de molécules H₂O. L\'énergie fournie sert à séparer les molécules, en rompant surtout les liaisons hydrogène. Les liaisons covalentes O–H résistent.'
    },
    {
      q: 'Dans une chaudière à condensation, la vapeur d\'eau des fumées forme des gouttes sur l\'échangeur. Quel est le nom de ce changement d\'état ?',
      options: ['Liquéfaction', 'Vaporisation', 'Solidification', 'Sublimation'],
      answer: 0,
      correction: 'Le passage du gaz au liquide s\'appelle la liquéfaction, ou condensation en langage de métier. La vaporisation est le changement inverse, et la sublimation fait passer directement du solide au gaz.'
    },
    {
      q: 'Un technicien tire au vide un circuit qui contient encore de l\'eau liquide. Quel est l\'effet de la baisse de pression sur cette eau ?',
      options: [
        'Elle bout à une température plus haute, donc elle reste liquide',
        'Elle bout à une température plus basse, donc elle s\'évapore',
        'Elle bout toujours à 100 °C, quelle que soit la pression',
        'Elle se décompose en gaz sous l\'effet du vide'
      ],
      answer: 1,
      correction: 'Sur le diagramme pression-température, la courbe liquide-gaz descend vers la gauche : à basse pression, l\'eau bout à basse température. 100 °C n\'est la température d\'ébullition que sous la pression atmosphérique normale.'
    },
    {
      q: 'Quelle description correspond à un gaz à l\'échelle microscopique ?',
      options: [
        'Particules proches et ordonnées, qui vibrent sur place',
        'Particules proches et désordonnées, qui glissent les unes sur les autres',
        'Particules éloignées et désordonnées, qui se déplacent très vite',
        'Particules éloignées et ordonnées, qui vibrent sur place'
      ],
      answer: 2,
      correction: 'Dans un gaz, les particules sont très espacées, d\'où sa compressibilité. Proches et ordonnées décrit un solide, proches et désordonnées décrit un liquide.'
    }
  ],

  exercices: [
    {
      titre: 'Les électrons d\'un ion',
      source: null,
      generate() {
        const ions = [
          { s: 'Cu²⁺', n: 'cuivre', Z: 29, A: 63, q: 2 }, { s: 'Fe²⁺', n: 'fer', Z: 26, A: 56, q: 2 },
          { s: 'Fe³⁺', n: 'fer', Z: 26, A: 56, q: 3 }, { s: 'Al³⁺', n: 'aluminium', Z: 13, A: 27, q: 3 },
          { s: 'Zn²⁺', n: 'zinc', Z: 30, A: 64, q: 2 }, { s: 'Mg²⁺', n: 'magnésium', Z: 12, A: 25, q: 2 },
          { s: 'Ca²⁺', n: 'calcium', Z: 20, A: 44, q: 2 }, { s: 'Na⁺', n: 'sodium', Z: 11, A: 23, q: 1 },
          { s: 'Cl⁻', n: 'chlore', Z: 17, A: 37, q: -1 }, { s: 'K⁺', n: 'potassium', Z: 19, A: 39, q: 1 }
        ];
        const ion = pick(ions);
        const lieu = pick([
          'Au laboratoire, Lina reçoit l\'analyse de l\'eau d\'un réseau de chauffage',
          'Dans une piscine municipale, Marc lit la fiche d\'analyse de l\'eau d\'un bassin',
          'Pour préparer son examen, Sofia étudie l\'étiquette d\'une solution de laboratoire'
        ]);
        const ne = ion.Z - ion.q, N = ion.A - ion.Z, signe = ion.q > 0 ? `+${ion.q}` : `${ion.q}`;
        const perdu = Math.abs(ion.q), mot = perdu > 1 ? 'électrons' : 'électron';
        return {
          statement: `${lieu}. Elle mentionne l'ion ${ion.s}, formé à partir de l'élément ${ion.n}. Le noyau de cet ion contient ${ion.Z} protons et ${N} neutrons.<br/><br/>Pour comprendre la charge de l'ion, il faut compter ses électrons.<br/><br/><strong>Combien d'électrons l'ion ${ion.s} possède-t-il ?</strong>`,
          answer: ne, tolerance: 0.4, unit: 'électrons',
          pieges: [ion.Z, ion.Z + ion.q, N].filter(p => p !== ne),
          hint: 'Un atome neutre a autant d\'électrons que de protons. Une charge positive signale des électrons perdus, une charge négative des électrons gagnés. Les neutrons ne servent pas ici.',
          solution: [
            `L'atome neutre (${ion.n}) a ${ion.Z} protons, donc ${ion.Z} électrons.`,
            `La charge de l'ion est $${signe}$ : l'atome a ${ion.q > 0 ? 'perdu' : 'gagné'} ${perdu} ${mot}.`,
            `Nombre d'électrons :$$\\begin{aligned} n_{\\text{e}} &= Z - q \\\\[8pt] n_{\\text{e}} &= ${ion.Z} - (${signe}) = ${ne} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Lire le nom d\'un fluide frigorigène',
      source: 'D\'après le sujet de BTS FED, session 2020',
      generate() {
        const f = pick([
          { r: 'R125', c: 1, y: 2, z: 5 }, { r: 'R134a', c: 1, y: 3, z: 4 }, { r: 'R143a', c: 1, y: 4, z: 3 },
          { r: 'R152a', c: 1, y: 5, z: 2 }, { r: 'R32', c: 0, y: 3, z: 2 }, { r: 'R23', c: 0, y: 2, z: 3 }, { r: 'R227ea', c: 2, y: 2, z: 7 }
        ]);
        const lieu = pick([
          'Sur le toit d\'un immeuble de bureaux, Nora relève la plaque d\'un groupe froid',
          'Dans l\'atelier d\'un installateur, Hugo range les bouteilles de fluide récupéré',
          'Avant une intervention, Yanis relit la fiche de sécurité d\'une installation'
        ]);
        const C = f.c + 1, H = f.y - 1, F = f.z, M = 12 * C + H + 19 * F;
        return {
          statement: `${lieu}. Le fluide porte le nom ${f.r}. Une règle relie ce nom à la formule : dans le numéro, le chiffre des unités donne le nombre d'atomes de fluor, celui des dizaines le nombre d'atomes d'hydrogène plus 1, et celui des centaines le nombre d'atomes de carbone moins 1. S'il n'y a pas de chiffre des centaines, il vaut 0. Les lettres finales ne changent pas la composition.<br/><br/>La molécule ne contient que du carbone (12 g/mol), de l'hydrogène (1 g/mol) et du fluor (19 g/mol).<br/><br/><strong>Quelle est la masse molaire du ${f.r}, en g/mol, arrondie à l'unité ?</strong>`,
          answer: M, tolerance: 0.5, unit: 'g/mol',
          pieges: [12 * Math.max(f.c, 0) + H + 19 * F, 12 * C + f.y + 19 * F, 12 * C + (f.y + 1) + 19 * F],
          hint: 'Trouve d\'abord la formule. Attention au sens de la règle : pour le carbone, il faut ajouter 1 au chiffre lu ; pour l\'hydrogène, il faut retirer 1.',
          solution: [
            `Atomes de carbone : $${f.c} + 1 = ${C}$.<br/><br/>Atomes d'hydrogène : $${f.y} - 1 = ${H}$.<br/><br/>Atomes de fluor : $${F}$.`,
            `Masse molaire :$$\\begin{aligned} M &= ${C} \\times 12 + ${H} \\times 1 + ${F} \\times 19 \\\\[8pt] M &= ${M}\\ \\text{g/mol} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Pourquoi le glycol se mélange à l\'eau',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2025',
      enonce: 'Pour le circuit d\'eau glacée d\'un centre aquatique, on envisage d\'ajouter du monoéthylène glycol (MEG) à l\'eau. Sa formule est HO–CH₂–CH₂–OH. Le client demande pourquoi ce produit se mélange à l\'eau alors qu\'une huile ne s\'y mélange pas.<br/><br/>Données : masses molaires de H, C et O : 1,0, 12 et 16 g/mol.<br/><br/><strong>1. Donne la formule brute du MEG et calcule sa masse molaire.<br/>2. Quelle interaction peut exister entre une molécule de MEG et une molécule d\'eau ? Explique pourquoi l\'huile, faite de longues chaînes de carbone et d\'hydrogène, ne se mélange pas à l\'eau.<br/>3. À quoi sert le MEG dans ce circuit ?</strong>',
      correction: [
        '<strong>1.</strong> La molécule contient 2 atomes de carbone, 6 d\'hydrogène et 2 d\'oxygène. Sa formule brute est C₂H₆O₂.$$\\begin{aligned} M &= 2 \\times 12 + 6 \\times 1{,}0 + 2 \\times 16 \\\\[8pt] M &= 62\\ \\text{g/mol} \\end{aligned}$$',
        '<strong>2.</strong> Le MEG a deux groupes O–H. Chacun peut former des liaisons hydrogène avec les molécules d\'eau. Les deux liquides s\'attirent : ils sont miscibles.<br/><br/>Les longues chaînes de l\'huile sont très peu polaires et n\'ont presque aucun groupe O–H. Elles ne peuvent pas remplacer les liaisons hydrogène que les molécules d\'eau forment entre elles : l\'eau les repousse à l\'écart.',
        '<strong>3.</strong> Le MEG abaisse la température de solidification du mélange. L\'eau glycolée reste liquide sous 0 °C, et le circuit est protégé du gel.'
      ]
    },
    {
      titre: 'La forme de trois molécules de la chaufferie',
      type: 'libre',
      source: null,
      enonce: 'Dans une chaufferie au gaz, le méthane CH₄ brûle et donne du dioxyde de carbone CO₂ et de la vapeur d\'eau H₂O. Une détection de gaz surveille aussi l\'ammoniac NH₃ d\'une installation frigorifique voisine.<br/><br/>Électrons externes : H 1 ; C 4 ; N 5 ; O 6.<br/><br/><strong>1. Calcule le nombre total de doublets de CO₂ et de NH₃.<br/>2. Décris la répartition de ces doublets.<br/>3. Quelle est la forme de chaque molécule ?</strong>',
      correction: [
        '<strong>1.</strong> Pour le dioxyde de carbone :$$n_{\\text{d}} = \\dfrac{4 + 2 \\times 6}{2} = 8$$Pour l\'ammoniac :$$n_{\\text{d}} = \\dfrac{5 + 3 \\times 1}{2} = 4$$',
        '<strong>2.</strong> Dans CO₂, le carbone est relié à chaque oxygène par une liaison double, soit 4 doublets liants. Chaque oxygène garde 2 doublets non liants, soit 4 doublets. Le total est bien 8 et chaque atome a 8 électrons.<br/><br/>Dans NH₃, trois doublets relient l\'azote aux hydrogènes. Il reste un doublet non liant sur l\'azote.',
        '<strong>3.</strong> Autour du carbone de CO₂, il n\'y a que 2 directions : la molécule est droite.<br/><br/>Autour de l\'azote de NH₃, il y a 4 directions, dont un doublet non liant : la molécule est une pyramide à base triangulaire.'
      ]
    },
    {
      titre: 'Quelle interaction faut-il vaincre ?',
      type: 'libre',
      source: null,
      enonce: 'Sur un chantier, quatre opérations demandent de l\'énergie : faire bouillir du propane liquide (C₃H₈), faire bouillir de l\'eau, faire fondre un métal d\'apport de brasage, et casser des molécules d\'eau en dihydrogène et en dioxygène dans un électrolyseur.<br/><br/><strong>1. Pour chaque opération, nomme la liaison ou l\'interaction à vaincre.<br/>2. Le propane bout à −42 °C et l\'eau à 100 °C sous la pression atmosphérique. Explique cet écart.</strong>',
      correction: [
        '<strong>1.</strong> Propane qui bout : interactions de Van der Waals entre les molécules.<br/><br/>Eau qui bout : surtout les liaisons hydrogène entre les molécules.<br/><br/>Métal d\'apport qui fond : la liaison métallique, affaiblie mais pas supprimée.<br/><br/>Eau décomposée : les liaisons covalentes O–H, à l\'intérieur des molécules.',
        '<strong>2.</strong> Le propane n\'a que des interactions de Van der Waals : elles sont faibles, peu d\'énergie suffit pour séparer les molécules. L\'eau forme en plus des liaisons hydrogène, bien plus fortes. Il faut donc une température plus haute pour la faire bouillir, alors que sa molécule est plus légère.'
      ]
    }
  ],

  probleme: {
    context: 'Une entreprise remplace des climatiseurs par des appareils au R32, de formule CH₂F₂. Une cliente demande pourquoi ce fluide peut bouillir et se condenser sans arrêt pendant des années sans être remplacé.<br/><br/>Le carbone a 6 électrons, le fluor en a 9 et l\'hydrogène 1. Le fluor attire beaucoup plus les électrons que le carbone. Sous la pression atmosphérique, le R32 bout à −52 °C et le méthane CH₄ à −161 °C.',
    tasks: [
      'Donner la répartition des électrons par couches du carbone et du fluor, puis leur nombre d\'électrons externes.',
      'Calculer le nombre total de doublets du R32, puis donner le nombre de doublets liants et non liants.',
      'Prévoir la forme de la molécule.',
      'Expliquer pourquoi le R32 bout à une température plus haute que le méthane.',
      'Répondre à la cliente.'
    ],
    solutions: [
      'La première couche contient 2 électrons au plus. Le carbone a donc 2 électrons sur la première couche et 4 sur la deuxième : 4 électrons externes.<br/><br/>Le fluor a 2 électrons sur la première couche et 7 sur la deuxième : 7 électrons externes.',
      'Nombre total de doublets :$$\\begin{aligned} n_{\\text{d}} &= \\dfrac{4 + 2 \\times 1 + 2 \\times 7}{2} \\\\[8pt] n_{\\text{d}} &= \\dfrac{20}{2} = 10 \\end{aligned}$$Le carbone est relié à 4 atomes : il y a 4 doublets liants. Les 6 autres sont non liants, 3 sur chaque fluor.',
      'Autour du carbone, il y a 4 directions et aucun doublet non liant. La molécule a la forme d\'un tétraèdre, un peu déformé car les quatre voisins ne sont pas identiques.',
      'Le fluor attire les électrons : les liaisons C–F sont polarisées. Comme les deux fluors sont du même côté du tétraèdre, la molécule est polaire. Le méthane, lui, est parfaitement symétrique, donc apolaire.<br/><br/>Le R32 est aussi plus lourd et plus riche en électrons. Les attractions entre ses molécules sont plus fortes que dans le méthane : il faut une température plus haute pour les séparer.',
      'L\'ébullition et la condensation séparent ou rapprochent les molécules, sans toucher aux liaisons covalentes C–H et C–F. La molécule CH₂F₂ sort donc intacte de chaque cycle.'
    ],
    finalAnswer: 'Le fluide change d\'état mais pas de nature : il ne s\'use pas en fonctionnement normal. S\'il en manque, c\'est qu\'il y a une fuite, et il faut la chercher avant de compléter la charge.'
  }
});
