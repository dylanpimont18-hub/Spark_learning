/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b2-3-desenfumage.js
   Génie climatique : désenfumage et sécurité incendie
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b2-3-desenfumage',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Désenfumage',
  subtitle: 'Cantons, extraction des fumées, amenées d\'air et organes de sécurité',
  keywords: ['Désenfumage', 'Canton', 'Amenée d\'air', 'Clapet coupe-feu', 'Sécurité incendie', 'Extraction mécanique'],

  cours: {
    intro: 'Dans un incendie, les fumées tuent plus souvent que les flammes. Elles sont chaudes, toxiques et cachent les issues.<br/><br/>Le désenfumage évacue une partie de ces fumées vers l\'extérieur. Il n\'éteint pas le feu : il garde les chemins d\'évacuation praticables et aide les secours à intervenir.',
    principe: 'Les fumées chaudes montent et s\'étalent sous le plafond. Des <strong>écrans de cantonnement</strong> descendent du plafond et les retiennent dans une zone limitée, le <strong>canton</strong>. On extrait les fumées en partie haute et on amène de l\'air frais en partie basse.<br/><br/><strong>Désenfumage naturel.</strong> Des ouvrants en toiture ou en façade, les exutoires, laissent sortir les fumées. Le moteur est la différence de densité entre l\'air chaud et l\'air froid.<br/><br/><strong>Désenfumage mécanique.</strong> Un ventilateur extrait les fumées. Il doit résister à la chaleur : un ventilateur classé F400 120 fonctionne pendant 120 minutes à 400 °C.<br/><br/><strong>Le rôle du génie climatique.</strong> Les gaines traversent les parois coupe-feu et peuvent transporter le feu et les fumées. Au passage de ces parois, des clapets coupe-feu se ferment. La ventilation de confort est arrêtée, sauf si elle participe au désenfumage.<br/><br/>Les débits, les surfaces et la taille des cantons dépendent du type de bâtiment. On les lit dans la réglementation applicable et dans la notice de sécurité du projet.',
    diagram: {
      title: 'Désenfumage mécanique d\'un canton',
      svg: `
        <svg viewBox="0 0 360 232" role="img" aria-labelledby="de-t de-d">
          <title id="de-t">Coupe d'un local divisé en deux cantons pendant un incendie</title>
          <desc id="de-d">Un écran descend du plafond et sépare deux cantons. Dans le canton 1, les fumées du foyer s'accumulent sous le plafond et sont extraites par le haut. L'air neuf entre par une ouverture en bas du mur. Le bas du local reste libre de fumée.</desc>
          <path class="trait" d="M24 148V50H58M82 50H340V194H24V178"/>
          <path class="trait" d="M184 50V104"/>
          <path class="pointille" d="M24 98H184"/>
          <path class="chaud" d="M70 84V16M65.500 24L70 15L74.500 24"/>
          <path class="froid" d="M4 163H50M41.500 158.500L51 163L41.500 167.500"/>
          <path class="chaud" d="M124 194C114 178 130 172 128 152C146 166 146 182 138 194"/>
          <text class="texte" x="86" y="30" font-size="13">Extraction</text>
          <text class="texte" x="94" y="80" font-size="13">Fumées</text>
          <text class="texte" x="194" y="92" font-size="13">Écran</text>
          <text class="texte" x="34" y="126" font-size="13">Zone sans fumée</text>
          <text class="texte" x="58" y="167" font-size="13">Air neuf</text>
          <text class="texte" x="154" y="184" font-size="13">Foyer</text>
          <text class="texte-doux" x="104" y="218" font-size="13" text-anchor="middle">Canton 1</text>
          <text class="texte-doux" x="262" y="218" font-size="13" text-anchor="middle">Canton 2</text>
        </svg>`,
      caption: 'L\'écran retient les fumées dans le canton 1. L\'extraction est en haut, l\'amenée d\'air en bas.'
    },
    definitions: [
      { term: 'Canton de désenfumage', def: 'Volume situé sous le plafond, limité par des écrans ou par la structure, qui retient les fumées pour permettre leur extraction.' },
      { term: 'Compartimentage', def: 'Division du bâtiment par des murs, des planchers et des portes qui résistent au feu. Il empêche le feu de passer d\'une zone à l\'autre.' },
      { term: 'Amenée d\'air', def: 'Ouverture ou bouche placée en partie basse. Elle remplace les fumées extraites par de l\'air frais.' },
      { term: 'Clapet coupe-feu', def: 'Volet placé dans une gaine au passage d\'une paroi coupe-feu. Il est ouvert en temps normal et se ferme en cas d\'incendie.' },
      { term: 'Volet de désenfumage', def: 'Volet placé sur un conduit de désenfumage. Il est fermé en temps normal et s\'ouvre dans la zone enfumée.' },
      { term: 'Dispositif actionné de sécurité (DAS)', def: 'Équipement qui change d\'état pour assurer la sécurité : clapet, volet, porte coupe-feu, exutoire.' },
      { term: 'CMSI', def: 'Centralisateur de mise en sécurité incendie. Il envoie les ordres aux dispositifs de sécurité et contrôle leur position.' }
    ],
    formulas: [
      { tex: 'q_v = \\tau \\times V', legende: '$q_v$ : débit d\'extraction (m³/h)<br/>$\\tau$ : nombre de volumes à extraire par heure, imposé par le projet (h⁻¹)<br/>$V$ : volume du canton (m³)' },
      { tex: 'V = S \\times h', legende: '$S$ : surface du canton (m²)<br/>$h$ : hauteur sous plafond (m)' },
      { tex: 'S_{\\text{libre}} = \\dfrac{q_v}{3600 \\times v}', legende: '$S_{\\text{libre}}$ : surface de passage de l\'air (m²)<br/>$q_v$ : débit (m³/h)<br/>$v$ : vitesse maximale de l\'air (m/s)' }
    ],
    method: {
      title: 'Dimensionner le désenfumage mécanique d\'un local',
      steps: [
        'Identifier le type de bâtiment et relever les règles de la notice de sécurité : taux d\'extraction, débit minimal, vitesse maximale.',
        'Découper le local en cantons et calculer le volume de chacun.',
        'Calculer le débit d\'extraction, puis le comparer au débit minimal imposé.',
        'Convertir le débit en m³/s et calculer la surface libre des amenées d\'air.',
        'Vérifier la commande : volets ouverts dans la zone enfumée, clapets fermés, ventilation de confort arrêtée.'
      ]
    },
    example: {
      statement: 'Une salle d\'exposition de 320 m² forme un seul canton. La hauteur sous plafond est de 3,5 m. La notice de sécurité impose 12 volumes par heure, avec un minimum de 1,5 m³/s, et une vitesse maximale de 5 m/s aux amenées d\'air.<br/><br/>Calculer le débit d\'extraction, puis la surface libre des amenées d\'air.',
      steps: [
        'Volume du canton :$$V = 320 \\times 3{,}5 = 1120\\ \\text{m}^3$$',
        'Débit d\'extraction :$$\\begin{aligned} q_v &= 12 \\times 1120 = 13\\,440\\ \\text{m}^3\\text{/h} \\\\[4pt] q_v &= \\dfrac{13\\,440}{3600} = 3{,}73\\ \\text{m}^3\\text{/s} \\end{aligned}$$Ce débit dépasse le minimum de 1,5 m³/s.',
        'Surface libre des amenées d\'air :$$S_{\\text{libre}} = \\dfrac{3{,}73}{5} = 0{,}75\\ \\text{m}^2$$'
      ],
      answer: 'Il faut extraire 13 440 m³/h, soit 3,73 m³/s, et prévoir au moins 0,75 m² de surface libre pour l\'amenée d\'air.'
    },
    piege: '<strong>Extraire les fumées sans prévoir d\'amenée d\'air.</strong> Un ventilateur ne peut extraire que l\'air qui entre dans le local.<br/><br/>Sans entrée d\'air en partie basse, le local se met en dépression, le débit chute et les portes deviennent difficiles à ouvrir. Les fumées restent alors dans le local.',
    recap: [
      'Le désenfumage protège l\'évacuation des personnes et l\'accès des secours. Il n\'éteint pas le feu.',
      'Les fumées sont extraites en haut, l\'air frais arrive en bas.',
      'Un canton retient les fumées sous le plafond ; un compartiment résiste au feu.',
      'Un clapet coupe-feu se ferme, un volet de désenfumage s\'ouvre dans la zone enfumée.',
      'Les débits imposés dépendent du type de bâtiment : on les cherche toujours dans les textes applicables et la notice de sécurité.'
    ]
  },

  quiz: [
    {
      q: 'Quel est le but principal du désenfumage ?',
      options: [
        'Éteindre le feu en le privant peu à peu d\'oxygène',
        'Refroidir la structure pour éviter son effondrement',
        'Renouveler l\'air du bâtiment dans l\'usage normal',
        'Garder praticables les chemins d\'évacuation'
      ],
      answer: 3,
      correction: 'Le désenfumage limite les fumées pour que les personnes puissent sortir et que les secours puissent entrer. L\'extinction est assurée par d\'autres moyens : extincteurs, robinets d\'incendie armés, sprinkleurs.'
    },
    {
      q: 'Où place-t-on l\'extraction des fumées et l\'amenée d\'air dans un local ?',
      options: [
        'Extraction en bas, amenée d\'air en haut',
        'Extraction en haut, amenée d\'air en bas',
        'Extraction et amenée d\'air en partie haute',
        'Extraction et amenée d\'air en partie basse'
      ],
      answer: 1,
      correction: 'Les fumées chaudes sont moins denses que l\'air : elles s\'accumulent sous le plafond. L\'air frais amené en bas pousse les fumées vers le haut et garde une zone libre pour les personnes.'
    },
    {
      q: 'À quoi sert un écran de cantonnement ?',
      options: [
        'À empêcher le feu de traverser une paroi pendant deux heures',
        'À indiquer aux occupants la direction de l\'issue de secours',
        'À limiter l\'étalement des fumées sous le plafond',
        'À arroser automatiquement le foyer dès sa détection'
      ],
      answer: 2,
      correction: 'L\'écran descend du plafond et retient la couche de fumée dans un canton, ce qui rend l\'extraction efficace. Il ne ferme pas la zone jusqu\'au sol : résister au feu est le rôle du compartimentage.'
    },
    {
      q: 'Un incendie se déclare. Comment réagissent un clapet coupe-feu et le volet de désenfumage de la zone enfumée ?',
      options: [
        'Le clapet se ferme et le volet s\'ouvre',
        'Le clapet s\'ouvre et le volet se ferme',
        'Le clapet et le volet se ferment',
        'Le clapet et le volet s\'ouvrent'
      ],
      answer: 0,
      correction: 'Le clapet coupe-feu bloque la gaine de ventilation pour que le feu ne traverse pas la paroi. Le volet de désenfumage, lui, ouvre le passage aux fumées vers le ventilateur d\'extraction.'
    },
    {
      q: 'Un canton de 400 m² a une hauteur sous plafond de 4 m. La notice impose 12 volumes par heure. Quel débit faut-il extraire ?',
      options: ['1 600 m³/h', '4 800 m³/h', '133 m³/h', '19 200 m³/h'],
      answer: 3,
      correction: '$$\\begin{aligned} V &= 400 \\times 4 = 1600\\ \\text{m}^3 \\\\[4pt] q_v &= 12 \\times 1600 = 19\\,200\\ \\text{m}^3\\text{/h} \\end{aligned}$$4 800 m³/h vient d\'un calcul avec la surface seule, sans la hauteur.'
    },
    {
      q: 'Un ventilateur de désenfumage extrait 5 m³/s. Quel est ce débit en m³/h ?',
      options: ['300 m³/h', '18 000 m³/h', '1 800 m³/h', '720 m³/h'],
      answer: 1,
      correction: 'Une heure compte 3 600 secondes :$$5 \\times 3600 = 18\\,000\\ \\text{m}^3\\text{/h}$$Multiplier par 60 donne un débit par minute, 300 m³/min.'
    },
    {
      q: 'Que devient en général la centrale de traitement d\'air de confort de la zone sinistrée ?',
      options: [
        'Elle passe à son débit maximal pour rafraîchir les occupants',
        'Elle continue de fonctionner au débit habituel d\'air neuf',
        'Elle s\'arrête, pour ne pas alimenter le feu ni répandre les fumées',
        'Elle passe en recyclage total pour garder les fumées dans la zone'
      ],
      answer: 2,
      correction: 'La ventilation de confort peut apporter de l\'air au feu et transporter les fumées ailleurs. Elle est donc arrêtée, sauf si elle a été conçue pour participer au désenfumage.'
    },
    {
      q: 'Pourquoi met-on parfois en surpression un escalier de secours ?',
      options: [
        'Pour aider les occupants à descendre plus vite',
        'Pour empêcher les fumées d\'y entrer',
        'Pour aspirer les fumées des étages dans l\'escalier',
        'Pour réchauffer l\'escalier pendant l\'évacuation'
      ],
      answer: 1,
      correction: 'L\'air soufflé dans l\'escalier s\'échappe vers les circulations dès qu\'une porte s\'ouvre. Les fumées ne peuvent pas entrer. Mettre l\'escalier en dépression ferait exactement l\'inverse.'
    },
    {
      q: 'Un ventilateur de désenfumage porte la mention F400 120. Que signifie-t-elle ?',
      options: [
        'Il fonctionne 120 minutes à 400 °C',
        'Il extrait 400 m³/h sous 120 Pa',
        'Il démarre quand l\'air atteint 400 °C',
        'Il résiste 400 minutes à 120 °C'
      ],
      answer: 0,
      correction: 'Le premier nombre est la température des fumées en °C, le second la durée de fonctionnement garantie en minutes. Un ventilateur de confort tomberait en panne bien avant.'
    },
    {
      q: 'Lors d\'un essai, l\'extraction mécanique fonctionne mais son débit est très faible et la porte du local est difficile à ouvrir. Quelle cause faut-il chercher en premier ?',
      options: [
        'Un écran de cantonnement trop long',
        'Un clapet coupe-feu resté ouvert dans la gaine',
        'Une amenée d\'air fermée ou obstruée',
        'Un local dont le plafond est trop haut'
      ],
      answer: 2,
      correction: 'Une porte difficile à ouvrir indique une dépression : l\'air extrait n\'est pas remplacé. Il faut vérifier l\'ouverture et la surface libre des amenées d\'air.'
    }
  ],

  exercices: [
    {
      titre: 'Débit d\'extraction d\'un canton',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'une salle polyvalente', s: [60, 110], n: 2, m: 'deux' },
          { t: 'un magasin de meubles', s: [150, 270], n: 3, m: 'trois' },
          { t: 'un hall d\'exposition', s: [60, 120], n: 2, m: 'deux' }
        ]);
        const st = 10 * rand(lieu.s[0], lieu.s[1]), h = randFloat(3.2, 4.8, 1);
        const s = parseFloat((st / lieu.n).toFixed(0));
        const total = s * lieu.n, v = parseFloat((s * h).toFixed(1));
        const q = parseFloat((12 * v / 3600).toFixed(1));
        return {
          statement: `Nora vérifie le désenfumage mécanique prévu dans ${lieu.t} de ${nb(total)} m². Le local est partagé en ${lieu.m} cantons de même surface, et la hauteur sous plafond est de ${nb(h, 1)} m.<br/><br/>La notice de sécurité impose d'extraire 12 volumes par heure dans le canton où se trouve le feu, avec un minimum de 1,5 m³/s. Nora doit contrôler le ventilateur d'un canton.<br/><br/><strong>Quel débit ce ventilateur doit-il extraire, en m³/s, arrondi au dixième ?</strong>`,
          answer: q, tolerance: 0.1, unit: 'm³/s',
          pieges: [q * lieu.n, 12 * v, 12 * s / 3600],
          hint: 'Travaille sur un seul canton : sa surface, puis son volume. Le taux donne un débit par heure, à convertir en débit par seconde.',
          solution: [
            `Surface d'un canton :$$\\dfrac{${total}}{${lieu.n}} = ${s}\\ \\text{m}^2$$`,
            `Volume d'un canton :$$${s} \\times ${fr(h, 1)} = ${fr(v, 1)}\\ \\text{m}^3$$`,
            `Débit d'extraction :$$\\begin{aligned} q_v &= \\dfrac{12 \\times ${fr(v, 1)}}{3600} \\\\[8pt] q_v &= ${fr(q, 1)}\\ \\text{m}^3\\text{/s} \\end{aligned}$$`,
            `Ce débit est supérieur au minimum de 1,5 m³/s : on le garde.`
          ]
        };
      }
    },
    {
      titre: 'Surface d\'une grille d\'amenée d\'air',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un cinéma', q: [90, 200], r: 'L\'architecte veut réserver la place de la grille en façade.' },
          { t: 'd\'une médiathèque', q: [70, 160], r: 'Le bureau de contrôle demande une note de calcul.' },
          { t: 'd\'une gare routière', q: [120, 300], r: 'Une grille est en stock et il faut savoir si elle est assez grande.' }
        ]);
        const qh = 100 * rand(lieu.q[0], lieu.q[1]), part = 5 * rand(12, 16);
        const libre = parseFloat((qh / 3600 / 5).toFixed(2));
        const s = parseFloat((libre / (part / 100)).toFixed(2));
        return {
          statement: `Tom travaille sur l'amenée d'air de désenfumage ${lieu.t}. ${lieu.r}<br/><br/>Le ventilateur extrait ${nb(qh)} m³/h et l'air entre par une seule grille. Le projet limite la vitesse de l'air à 5 m/s dans la surface libre. Les lames de la grille ne laissent libres que ${part} % de sa surface totale.<br/><br/><strong>Quelle surface totale la grille doit-elle avoir au minimum, en m², arrondie au centième ?</strong>`,
          answer: s, tolerance: Math.max(0.02, 0.01 * s), unit: 'm²',
          pieges: [libre, libre * part / 100, s * 3600],
          hint: 'Calcule la surface de passage dont l\'air a besoin, avec un débit en m³/s. La grille doit être plus grande que cette surface, car une partie est occupée par les lames.',
          solution: [
            `Surface libre nécessaire :$$\\begin{aligned} S_{\\text{libre}} &= \\dfrac{q_v}{3600 \\times v} \\\\[8pt] S_{\\text{libre}} &= \\dfrac{${qh}}{3600 \\times 5} = ${fr(libre, 2)}\\ \\text{m}^2 \\end{aligned}$$`,
            `Cette surface représente ${part} % de la grille :$$S = \\dfrac{${fr(libre, 2)}}{${fr(part / 100, 2)}} = ${fr(s, 2)}\\ \\text{m}^2$$`
          ]
        };
      }
    },
    {
      titre: 'Désenfumage d\'un parc de stationnement',
      source: null,
      generate() {
        const spk = pick([
          { t: 'Le parc est équipé de sprinkleurs.', q: 600, a: 900, m: 'avec sprinkleurs' },
          { t: 'Le parc n\'a pas de sprinkleurs.', q: 900, a: 600, m: 'sans sprinkleurs' }
        ]);
        const lieu = pick(['d\'un hôtel', 'd\'une gare', 'd\'un centre-ville']);
        const n = 2 * rand(20, 45), nv = 2;
        const qt = n * spk.q, qu = qt / nv;
        return {
          statement: `Amina étudie le parc de stationnement couvert ${lieu}. Un compartiment peut recevoir ${n} véhicules. ${spk.t}<br/><br/>La notice de sécurité impose un débit d'extraction de 900 m³/h par véhicule, ramené à 600 m³/h par véhicule si le parc est équipé de sprinkleurs. Deux ventilateurs identiques, en parallèle, se partagent le débit du compartiment.<br/><br/><strong>Quel débit chaque ventilateur doit-il extraire, en m³/h, à l'unité ?</strong>`,
          answer: qu, tolerance: 1, unit: 'm³/h',
          pieges: [qt, n * spk.a / nv],
          hint: 'Choisis d\'abord le débit par véhicule qui correspond à ce parc. Calcule le débit du compartiment, puis partage-le entre les ventilateurs.',
          solution: [
            `Parc ${spk.m} : on retient ${spk.q} m³/h par véhicule.`,
            `Débit du compartiment :$$${n} \\times ${spk.q} = ${qt}\\ \\text{m}^3\\text{/h}$$`,
            `Débit de chaque ventilateur :$$\\dfrac{${qt}}{2} = ${qu}\\ \\text{m}^3\\text{/h}$$`
          ]
        };
      }
    },
    {
      titre: 'Comprendre la mise en sécurité d\'un hôtel',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2022',
      enonce: 'Un hôtel est équipé d\'un centralisateur de mise en sécurité incendie (CMSI). Dans les circulations, le désenfumage se fait par extraction mécanique, avec une amenée d\'air naturelle. L\'escalier est mis en surpression.<br/><br/>Les gaines de ventilation portent des clapets coupe-feu. Chaque clapet a un déclencheur thermique à 70 °C, une bobine de commande en 24 V continu et un contact de fin de course.<br/><br/><strong>1. Cite quatre équipements que le CMSI peut commander en cas d\'incendie.<br/>2. Pourquoi le clapet a-t-il à la fois un déclencheur thermique et une commande électrique ?<br/>3. À quoi sert le contact de fin de course ?<br/>4. Pourquoi faut-il essayer régulièrement ces équipements ?</strong>',
      correction: [
        '<strong>1.</strong> Le CMSI peut commander les clapets coupe-feu, les volets de désenfumage, les portes coupe-feu, les ventilateurs d\'extraction, le ventilateur de surpression de l\'escalier et l\'arrêt de la ventilation de confort. Quatre réponses suffisent.',
        '<strong>2.</strong> La commande électrique ferme le clapet dès la détection du feu, avant que l\'air de la gaine soit chaud.<br/><br/>Le déclencheur thermique est une sécurité locale : si l\'ordre électrique n\'arrive pas, le clapet se ferme seul quand la température atteint 70 °C.',
        '<strong>3.</strong> Il informe le CMSI de la position réelle du clapet. L\'exploitant sait ainsi si le clapet est bien fermé, ou s\'il est resté bloqué.<br/><br/>L\'ordre passe par la ligne de télécommande, l\'information de position par la ligne de contrôle.',
        '<strong>4.</strong> Ces équipements restent immobiles pendant des mois. Un mécanisme peut se gripper et une bobine peut tomber en panne sans que personne ne le voie. Seul un essai montre qu\'ils fonctionneront le jour de l\'incendie.'
      ]
    },
    {
      titre: 'Naturel ou mécanique',
      type: 'libre',
      source: null,
      enonce: 'Un bureau d\'études compare deux projets de désenfumage.<br/><br/><strong>Projet A.</strong> Un gymnase de plain-pied, avec une grande toiture légère.<br/><strong>Projet B.</strong> Une salle de spectacle au premier sous-sol d\'un immeuble de six étages.<br/><br/><strong>1. Quel type de désenfumage, naturel ou mécanique, semble adapté à chaque projet ? Justifie.<br/>2. Donne une contrainte d\'entretien ou d\'alimentation pour chaque solution.<br/>3. Le client du projet B propose d\'utiliser le ventilateur de la CTA pour extraire les fumées et supprimer le ventilateur de désenfumage. Que réponds-tu ?</strong>',
      correction: [
        '<strong>1.</strong> Projet A : le désenfumage naturel convient bien. Des exutoires en toiture débouchent directement dehors, et le local haut favorise le tirage.<br/><br/>Projet B : l\'extraction mécanique est la plus adaptée. Les fumées doivent parcourir un long conduit à travers les étages, et l\'amenée d\'air d\'un sous-sol est difficile à garantir par simple tirage.',
        '<strong>2.</strong> Naturel : il faut vérifier que les exutoires s\'ouvrent bien, même avec du vent ou de la neige, et que leur commande fonctionne.<br/><br/>Mécanique : le ventilateur doit garder une alimentation électrique pendant l\'incendie, avec une alimentation de sécurité et des câbles résistants au feu.',
        '<strong>3.</strong> Le ventilateur de la CTA n\'est pas fait pour des fumées à plusieurs centaines de degrés, et son débit est en général trop faible. De plus, ses gaines sont fermées par les clapets coupe-feu pendant l\'incendie.<br/><br/>Une installation commune est possible seulement si tous ses éléments respectent les exigences du désenfumage.'
      ]
    }
  ],

  probleme: {
    context: 'Une ville aménage un hall d\'exposition de 900 m², avec 4 m de hauteur sous plafond. Le hall est partagé en deux cantons de 450 m².<br/><br/>La notice de sécurité impose d\'extraire 12 volumes par heure dans le canton où se trouve le feu, avec un minimum de 1,5 m³/s. L\'air neuf entre par des grilles dont 75 % de la surface est libre, à 5 m/s au maximum.<br/><br/>En usage normal, le hall reçoit 120 personnes, avec 30 m³/h d\'air neuf par personne.',
    tasks: [
      'Calculer le débit d\'extraction d\'un canton, en m³/h puis en m³/s. Vérifier le minimum imposé.',
      'Calculer la surface libre des amenées d\'air, puis la surface totale des grilles.',
      'Comparer le débit de désenfumage au débit d\'air neuf en usage normal.',
      'Un incendie démarre dans le canton 1. Donner l\'état attendu du volet de désenfumage de chaque canton, des clapets coupe-feu et de la CTA.'
    ],
    solutions: [
      'Volume d\'un canton :$$V = 450 \\times 4 = 1800\\ \\text{m}^3$$Débit d\'extraction :$$\\begin{aligned} q_v &= 12 \\times 1800 = 21\\,600\\ \\text{m}^3\\text{/h} \\\\[4pt] q_v &= \\dfrac{21\\,600}{3600} = 6\\ \\text{m}^3\\text{/s} \\end{aligned}$$Le minimum de 1,5 m³/s est respecté.',
      'Surface libre :$$S_{\\text{libre}} = \\dfrac{6}{5} = 1{,}2\\ \\text{m}^2$$Surface totale des grilles :$$S = \\dfrac{1{,}2}{0{,}75} = 1{,}6\\ \\text{m}^2$$',
      'Air neuf en usage normal :$$120 \\times 30 = 3600\\ \\text{m}^3\\text{/h}$$Rapport des deux débits :$$\\dfrac{21\\,600}{3600} = 6$$Le désenfumage d\'un seul canton demande six fois le débit d\'air neuf de tout le hall.',
      'Le volet du canton 1 est ouvert et celui du canton 2 reste fermé : on n\'extrait que les fumées de la zone du feu.<br/><br/>Les clapets coupe-feu des gaines de ventilation sont fermés, et la CTA est arrêtée. L\'amenée d\'air de désenfumage est ouverte.'
    ],
    finalAnswer: 'Chaque canton demande une extraction de 21 600 m³/h, soit 6 m³/s, et 1,6 m² de grilles d\'amenée d\'air. Ce débit est six fois plus grand que celui de la ventilation normale : il faut une installation de désenfumage dédiée.'
  }
});
