/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b3-1-alimentation-efs.js
   Génie climatique : alimentation en eau froide sanitaire
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b3-1-alimentation-efs',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Alimentation en eau froide sanitaire',
  subtitle: 'Débit probable, diamètre, pression et protection du réseau',
  keywords: ['Eau froide sanitaire', 'Débit probable', 'Simultanéité', 'Diamètre', 'Réducteur de pression', 'Surpresseur', 'Disconnecteur'],

  cours: {
    intro: 'Le réseau d\'eau froide sanitaire (EFS) part du compteur et alimente les lavabos, les douches, les éviers et les toilettes. Il doit fournir assez d\'eau partout, sans bruit, sans pression excessive et sans polluer l\'eau potable.<br/><br/>Le technicien choisit les diamètres, contrôle la pression au point le plus défavorisé et place les protections.',
    principe: '<strong>Le débit probable.</strong> Dans un immeuble, tous les robinets ne sont jamais ouverts en même temps. On additionne les débits de tous les appareils, puis on multiplie cette somme par un <strong>coefficient de simultanéité</strong>. Il diminue quand le nombre d\'appareils augmente.<br/><br/>Cette règle ne convient pas quand tout le monde se sert en même temps. Dans un vestiaire de gymnase, par exemple, on compte toutes les douches ouvertes, sauf si leurs robinets sont temporisés.<br/><br/><strong>Le diamètre.</strong> Il dépend du débit probable et de la vitesse choisie. Une vitesse trop grande crée du bruit et des pertes de charge. Un tuyau trop gros garde l\'eau trop longtemps, et elle stagne.<br/><br/><strong>La pression.</strong> Elle baisse d\'environ 0,1 bar par mètre de hauteur, et encore un peu à cause des pertes de charge. Trop forte, elle abîme les appareils et fait du bruit : on pose un <strong>réducteur de pression</strong>. Trop faible en haut de l\'immeuble, elle demande un <strong>surpresseur</strong>.<br/><br/><strong>La protection de l\'eau.</strong> L\'eau d\'un circuit de chauffage ou d\'une machine ne doit jamais revenir dans le réseau potable. Un clapet antipollution ou un disconnecteur bloque ce retour.',
    diagram: {
      title: 'Pression dans un immeuble de quatre étages',
      svg: `
        <svg viewBox="0 0 360 222" role="img" aria-labelledby="ef-t ef-d">
          <title id="ef-t">Réseau d'eau froide d'un immeuble, du compteur au dernier étage</title>
          <desc id="ef-d">L'eau de la rue arrive à 5 bar, traverse le compteur, le clapet et le réducteur de pression, puis une colonne montante. La pression au repos est de 3 bar au rez-de-chaussée et de 1,8 bar au quatrième étage, 12 m plus haut.</desc>
          <path class="froid" d="M6 176H346M240 176V40H346M240 74H300M240 108H300M240 142H300"/>
          <rect class="trait" x="26" y="166" width="24" height="20"/>
          <rect class="trait" x="98" y="166" width="24" height="20"/>
          <rect class="trait" x="172" y="166" width="24" height="20"/>
          <path class="pointille" d="M220 40V176"/>
          <path class="axe" d="M215.500 48L220 40L224.500 48M215.500 168L220 176L224.500 168"/>
          <circle class="point" cx="346" cy="40" r="4.500"/>
          <circle class="point" cx="346" cy="176" r="4.500"/>
          <text class="texte" x="38" y="156" font-size="13" text-anchor="middle">Compteur</text>
          <text class="texte" x="110" y="156" font-size="13" text-anchor="middle">Clapet</text>
          <text class="texte" x="180" y="156" font-size="13" text-anchor="middle">Réducteur</text>
          <text class="texte" x="74" y="206" font-size="13" text-anchor="middle">5 bar</text>
          <text class="texte" x="212" y="112" font-size="13" text-anchor="end">12 m</text>
          <text class="texte" x="250" y="30" font-size="13">4e étage</text>
          <text class="texte" x="346" y="60" font-size="13" text-anchor="end">1,8 bar</text>
          <text class="texte" x="346" y="166" font-size="13" text-anchor="end">3 bar</text>
          <text class="texte" x="240" y="198" font-size="13">Rez-de-chaussée</text>
        </svg>`,
      caption: 'Pressions au repos. Quand l\'eau coule, les pertes de charge font encore baisser la pression.'
    },
    definitions: [
      { term: 'Débit de base', def: 'Débit d\'un appareil retenu pour le calcul, en L/s. Il est fixé par les règles de calcul : par exemple 0,20 L/s pour une douche et 0,33 L/s pour une baignoire.' },
      { term: 'Débit probable', def: 'Débit maximal que l\'on peut raisonnablement attendre dans un tronçon, compte tenu des appareils ouverts en même temps.' },
      { term: 'Coefficient de simultanéité $y$', def: 'Nombre inférieur à 1 qui multiplie la somme des débits de base pour obtenir le débit probable.' },
      { term: 'Réducteur de pression', def: 'Appareil qui abaisse la pression de l\'eau et la maintient stable en aval, souvent autour de 3 bar.' },
      { term: 'Surpresseur', def: 'Groupe de pompage qui augmente la pression quand celle de la rue ne suffit pas pour les étages élevés.' },
      { term: 'Disconnecteur', def: 'Protection qui sépare le réseau potable d\'un réseau pollué. Si l\'eau tend à revenir, il la rejette à l\'égout.' }
    ],
    formulas: [
      { tex: 'y = \\dfrac{0{,}8}{\\sqrt{x - 1}}', legende: '$y$ : coefficient de simultanéité<br/>$x$ : nombre d\'appareils alimentés par le tronçon<br/>Formule valable pour $x > 5$. Pour 5 appareils ou moins, on utilise la méthode des petits groupes d\'appareils.' },
      { tex: 'Q_{\\text{p}} = y \\times Q_{\\text{t}}', legende: '$Q_{\\text{p}}$ : débit probable (L/s)<br/>$Q_{\\text{t}}$ : somme des débits de base des appareils (L/s)' },
      { tex: 'D = \\sqrt{\\dfrac{4 \\times Q_{\\text{p}}}{\\pi \\times v}}', legende: '$D$ : diamètre intérieur (m)<br/>$Q_{\\text{p}}$ : débit probable (m³/s)<br/>$v$ : vitesse de l\'eau (m/s)' },
      { tex: 'p_{\\text{haut}} = p_{\\text{bas}} - 0{,}098 \\times h - \\Delta p', legende: '$p_{\\text{haut}}$, $p_{\\text{bas}}$ : pressions en haut et en bas de la colonne (bar)<br/>$h$ : différence de hauteur (m)<br/>$\\Delta p$ : pertes de charge quand l\'eau coule (bar)' }
    ],
    method: {
      title: 'Dimensionner un tronçon d\'eau froide',
      steps: [
        'Compter les appareils alimentés par le tronçon et relever leurs débits de base.',
        'Additionner ces débits pour obtenir le débit total.',
        'Vérifier que l\'usage n\'est pas simultané, puis calculer le coefficient et le débit probable.',
        'Convertir le débit en m³/s et calculer le diamètre intérieur minimal pour la vitesse choisie.',
        'Choisir le diamètre du commerce juste au-dessus, puis vérifier la pression au point le plus défavorisé.'
      ]
    },
    example: {
      statement: 'Une colonne alimente deux logements. Chacun possède un évier (0,20 L/s), un lavabo (0,20 L/s), une douche (0,20 L/s) et des toilettes à réservoir (0,12 L/s). La vitesse de l\'eau est limitée à 1,5 m/s.<br/><br/>Calculer le débit probable de la colonne, puis son diamètre intérieur minimal.',
      steps: [
        'Débit total des 8 appareils :$$\\begin{aligned} Q_{\\text{t}} &= 2 \\times (0{,}20 + 0{,}20 + 0{,}20 + 0{,}12) \\\\[4pt] Q_{\\text{t}} &= 1{,}44\\ \\text{L/s} \\end{aligned}$$',
        'Coefficient de simultanéité :$$y = \\dfrac{0{,}8}{\\sqrt{8 - 1}} = 0{,}302$$',
        'Débit probable :$$Q_{\\text{p}} = 0{,}302 \\times 1{,}44 = 0{,}435\\ \\text{L/s}$$',
        'Diamètre, avec 0,435 L/s = 0,000 435 m³/s :$$\\begin{aligned} D &= \\sqrt{\\dfrac{4 \\times 0{,}000\\,435}{\\pi \\times 1{,}5}} \\\\[8pt] D &= 0{,}0192\\ \\text{m} = 19{,}2\\ \\text{mm} \\end{aligned}$$'
      ],
      answer: 'Le débit probable est de 0,435 L/s. Il faut un diamètre intérieur d\'au moins 19,2 mm : un tube de cuivre 20/22, de 20 mm intérieur, convient.'
    },
    piege: '<strong>Compter les logements au lieu des appareils.</strong> Dans la formule, $x$ est le nombre d\'appareils : évier, lavabo, douche, toilettes.<br/><br/>Pour 12 logements de 4 appareils, on prend $x = 48$, et non 12. Avec 12, le coefficient serait deux fois trop grand et les tubes seraient surdimensionnés.',
    recap: [
      'Le débit probable est la somme des débits de base multipliée par le coefficient de simultanéité.',
      'Plus il y a d\'appareils, plus le coefficient est petit.',
      'La formule ne s\'applique ni aux petits groupes d\'appareils, ni aux usages vraiment simultanés.',
      'La pression baisse d\'environ 1 bar tous les 10 m de hauteur.',
      'Le réseau d\'eau potable est protégé contre tout retour d\'eau, avec un clapet antipollution ou un disconnecteur.'
    ]
  },

  quiz: [
    {
      q: 'Pourquoi utilise-t-on un coefficient de simultanéité ?',
      options: [
        'Pour compenser les pertes de charge du réseau',
        'Pour tenir compte des fuites des vieux robinets',
        'Car les appareils ne servent pas tous en même temps',
        'Car la pression baisse avec la hauteur du bâtiment'
      ],
      answer: 2,
      correction: 'La probabilité que tous les robinets soient ouverts au même instant est très faible. Sans ce coefficient, les tubes seraient bien trop gros et l\'eau y stagnerait.'
    },
    {
      q: 'Un tronçon alimente 17 appareils. Quel est son coefficient de simultanéité ?',
      options: ['0,20', '0,25', '0,80', '0,05'],
      answer: 0,
      correction: '$$y = \\dfrac{0{,}8}{\\sqrt{17 - 1}} = \\dfrac{0{,}8}{4} = 0{,}20$$La valeur 0,25 oublie le facteur 0,8. La valeur 0,05 oublie la racine carrée.'
    },
    {
      q: 'Dix appareils ont un débit total de 2 L/s. Quel débit probable faut-il retenir pour leur tronçon commun ?',
      options: ['2,00 L/s', '0,20 L/s', '0,67 L/s', '0,53 L/s'],
      answer: 3,
      correction: '$$\\begin{aligned} y &= \\dfrac{0{,}8}{\\sqrt{10 - 1}} = 0{,}267 \\\\[8pt] Q_{\\text{p}} &= 0{,}267 \\times 2 = 0{,}53\\ \\text{L/s} \\end{aligned}$$0,67 L/s oublie le facteur 0,8. 2 L/s suppose les dix appareils ouverts ensemble.'
    },
    {
      q: 'Un vestiaire de stade a 12 douches sans robinet temporisé, utilisées juste après chaque match. Quel débit retenir pour leur alimentation ?',
      options: [
        'Le débit d\'une seule douche',
        'La somme des débits des 12 douches',
        'La somme multipliée par le coefficient de simultanéité',
        'La moitié du débit de base d\'une douche'
      ],
      answer: 1,
      correction: 'Après le match, toutes les douches peuvent couler en même temps. Le coefficient de simultanéité est fait pour des usages indépendants : l\'appliquer ici donnerait un débit très insuffisant.'
    },
    {
      q: 'La pression est de 4 bar au pied d\'un immeuble. Quelle est-elle environ au repos, 20 m plus haut ?',
      options: ['3,8 bar', '2 bar', '6 bar', '0,2 bar'],
      answer: 1,
      correction: 'La pression baisse d\'environ 0,1 bar par mètre, soit 2 bar pour 20 m :$$4 - 2 = 2\\ \\text{bar}$$Ajouter 2 bar au lieu de les retrancher revient à descendre dans l\'immeuble.'
    },
    {
      q: 'La pression de la rue est de 7 bar. Quel appareil faut-il placer à l\'entrée de la maison ?',
      options: [
        'Un surpresseur',
        'Un vase d\'expansion',
        'Un réducteur de pression',
        'Un circulateur de bouclage'
      ],
      answer: 2,
      correction: 'Une telle pression fait du bruit, fatigue les robinets et augmente les fuites. Le réducteur l\'abaisse, souvent autour de 3 bar. Le surpresseur, lui, augmente la pression.'
    },
    {
      q: 'On garde le même débit mais on choisit un tube plus petit. Que se passe-t-il ?',
      options: [
        'La vitesse et les pertes de charge augmentent',
        'La vitesse augmente et les pertes de charge baissent',
        'La vitesse baisse et les pertes de charge augmentent',
        'La vitesse et les pertes de charge baissent'
      ],
      answer: 0,
      correction: 'Pour un même débit, une section plus petite impose une vitesse plus grande. Les frottements augmentent, avec un risque de bruit et une pression plus faible aux robinets.'
    },
    {
      q: 'On installe un remplissage permanent du circuit de chauffage à partir de l\'eau de ville. Quelle protection faut-il prévoir ?',
      options: [
        'Un filtre à tamis suivi d\'une simple vanne d\'arrêt',
        'Un mitigeur thermostatique réglé à basse température',
        'Un purgeur automatique placé au point le plus haut',
        'Un disconnecteur entre le réseau potable et le chauffage'
      ],
      answer: 3,
      correction: 'L\'eau de chauffage contient souvent des produits de traitement. Si la pression de la ville chute, elle pourrait revenir dans le réseau potable. Une vanne d\'arrêt oubliée ouverte ne protège de rien.'
    },
    {
      q: 'Pourquoi évite-t-on de choisir un diamètre beaucoup trop grand pour l\'eau froide sanitaire ?',
      options: [
        'La pression au repos devient trop faible',
        'L\'eau stagne et sa qualité se dégrade',
        'Le bruit de l\'eau devient trop important',
        'Le compteur ne peut plus mesurer le débit'
      ],
      answer: 1,
      correction: 'Dans un gros tube, l\'eau circule lentement et se renouvelle mal, ce qui favorise les dépôts et les bactéries. La pression au repos ne dépend pas du diamètre, et le bruit vient plutôt des vitesses élevées.'
    },
    {
      q: 'Un tronçon a un débit probable de 1 L/s et un diamètre intérieur de 32 mm. Quelle est la vitesse de l\'eau ?',
      options: ['0,31 m/s', '1,24 m/s', '4,97 m/s', '0,03 m/s'],
      answer: 1,
      correction: '$$\\begin{aligned} v &= \\dfrac{4 \\times 0{,}001}{\\pi \\times 0{,}032^2} \\\\[8pt] v &= 1{,}24\\ \\text{m/s} \\end{aligned}$$Prendre le diamètre à la place du rayon dans la surface du disque donne 0,31 m/s.'
    }
  ],

  exercices: [
    {
      titre: 'Débit probable d\'une colonne',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un immeuble neuf', l: 'logement', n: [4, 14], eq: 'un évier (0,20 L/s), un lavabo (0,20 L/s), une douche (0,20 L/s) et des toilettes à réservoir (0,12 L/s)', k: 4, q: 0.72 },
          { t: 'd\'une résidence étudiante', l: 'studio', n: [6, 20], eq: 'un lavabo (0,20 L/s), une douche (0,20 L/s) et des toilettes à réservoir (0,12 L/s)', k: 3, q: 0.52 },
          { t: 'd\'un ensemble de grands appartements', l: 'appartement', n: [3, 10], eq: 'un évier (0,20 L/s), deux lavabos (0,20 L/s chacun), une baignoire (0,33 L/s) et des toilettes à réservoir (0,12 L/s)', k: 5, q: 1.05 }
        ]);
        const n = rand(lieu.n[0], lieu.n[1]), x = n * lieu.k;
        const qt = parseFloat((n * lieu.q).toFixed(2)), y = parseFloat((0.8 / Math.sqrt(x - 1)).toFixed(3));
        const qp = parseFloat((y * qt).toFixed(2));
        return {
          statement: `Samir dimensionne la colonne d'eau froide ${lieu.t}. Elle alimente ${n} ${lieu.l}s identiques. Chaque ${lieu.l} possède ${lieu.eq}.<br/><br/>Les occupants utilisent l'eau à des moments différents. Samir applique donc un coefficient de simultanéité avant de choisir le tube.<br/><br/><strong>Quel est le débit probable au pied de la colonne, en L/s, arrondi au centième ?</strong>`,
          answer: qp, tolerance: 0.015, unit: 'L/s',
          pieges: [qt, qt / Math.sqrt(x - 1), 0.8 / Math.sqrt(n - 1) * qt],
          hint: 'Compte tous les appareils de la colonne, pas les logements. Calcule la somme de leurs débits, puis le coefficient avec le nombre d\'appareils.',
          solution: [
            `Nombre d'appareils :$$${n} \\times ${lieu.k} = ${x}$$`,
            `Débit total :$$${n} \\times ${fr(lieu.q, 2)} = ${fr(qt, 2)}\\ \\text{L/s}$$`,
            `Coefficient de simultanéité :$$y = \\dfrac{0{,}8}{\\sqrt{${x} - 1}} = ${fr(y, 3)}$$`,
            `Débit probable :$$${fr(y, 3)} \\times ${fr(qt, 2)} = ${fr(qp, 2)}\\ \\text{L/s}$$`
          ]
        };
      }
    },
    {
      titre: 'Diamètre d\'un tube',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'la nourrice d\'un hôtel', v: [1.2, 1.5], r: 'Le tube passe dans une gaine proche des chambres, où il faut éviter le bruit.' },
          { t: 'la distribution en sous-sol d\'une résidence', v: [1.6, 2], r: 'Le tube passe dans un local technique, loin des logements.' },
          { t: 'la colonne d\'un cabinet dentaire', v: [1, 1.3], r: 'Le tube traverse la salle d\'attente et doit rester silencieux.' }
        ]);
        const q = randFloat(0.4, 1.9, 2), v = randFloat(lieu.v[0], lieu.v[1], 1);
        const d = parseFloat((1000 * Math.sqrt(4 * q / 1000 / (Math.PI * v))).toFixed(1));
        return {
          statement: `Emma choisit le tube d'eau froide pour ${lieu.t}. ${lieu.r}<br/><br/>Le débit probable est de ${nb(q, 2)} L/s et la vitesse de l'eau ne doit pas dépasser ${nb(v, 1)} m/s.<br/><br/><strong>Quel est le diamètre intérieur minimal du tube, en mm, arrondi au dixième ?</strong>`,
          answer: d, tolerance: 0.2, unit: 'mm',
          pieges: [d / 2, d * Math.sqrt(Math.PI) / 2],
          hint: 'Convertis le débit en m³/s. Le débit est égal à la vitesse multipliée par la section du tube, qui est un disque.',
          solution: [
            `Conversion du débit :$$\\dfrac{${fr(q, 2)}}{1000} = ${fr(q / 1000, 5)}\\ \\text{m}^3\\text{/s}$$`,
            `Section et diamètre sont liés par :$$S = \\dfrac{\\pi \\times D^2}{4} = \\dfrac{Q_{\\text{p}}}{v}$$`,
            `On isole le diamètre :$$\\begin{aligned} D &= \\sqrt{\\dfrac{4 \\times ${fr(q / 1000, 5)}}{\\pi \\times ${fr(v, 1)}}} \\\\[8pt] D &= ${fr(d / 1000, 4)}\\ \\text{m} = ${fr(d, 1)}\\ \\text{mm} \\end{aligned}$$`,
            `On choisit ensuite le tube du commerce dont le diamètre intérieur est juste au-dessus.`
          ]
        };
      }
    },
    {
      titre: 'Pression au dernier étage',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un hôtel', r: 'Les clients du dernier étage se plaignent d\'une douche trop faible.' },
          { t: 'd\'une clinique', r: 'Un appareil de stérilisation doit être posé au dernier étage.' },
          { t: 'd\'un immeuble de logements', r: 'Le syndic demande s\'il faut installer un surpresseur.' }
        ]);
        let p0, h, dp, p;
        do {
          p0 = randFloat(3, 5, 1); h = rand(8, 24); dp = randFloat(0.3, 0.8, 1);
          p = parseFloat((p0 - 0.098 * h - dp).toFixed(1));
        } while (p < 1);
        const ph = parseFloat((0.098 * h).toFixed(2));
        const p2 = parseFloat((p0 - ph - dp).toFixed(2));
        return {
          statement: `Rachid contrôle la pression d'eau froide ${lieu.t}. ${lieu.r}<br/><br/>Au pied de la colonne, la pression est de ${nb(p0, 1)} bar. Le robinet le plus haut est ${h} m au-dessus. Quand l'eau coule au débit probable, les pertes de charge valent ${nb(dp, 1)} bar.<br/><br/><strong>Quelle pression reste-t-il à ce robinet, en bar, arrondie au dixième ?</strong>`,
          answer: parseFloat(p2.toFixed(1)), tolerance: 0.1, unit: 'bar',
          pieges: [p0 - dp, p0 - ph, p0 + ph - dp],
          hint: 'Deux effets font baisser la pression : la montée de l\'eau, environ 0,098 bar par mètre, et les frottements dans les tubes.',
          solution: [
            `Baisse due à la hauteur :$$0{,}098 \\times ${h} = ${fr(ph, 2)}\\ \\text{bar}$$`,
            `Pression au robinet :$$\\begin{aligned} p &= ${fr(p0, 1)} - ${fr(ph, 2)} - ${fr(dp, 1)} \\\\[4pt] p &= ${fr(p2, 2)}\\ \\text{bar} \\end{aligned}$$soit ${nb(parseFloat(p2.toFixed(1)), 1)} bar au dixième.`
          ]
        };
      }
    },
    {
      titre: 'Alimenter les douches d\'un bâtiment sportif',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2026',
      enonce: 'Un bâtiment comporte dix douches. En période de pointe, elles peuvent être toutes utilisées en même temps. Chacune demande alors 4 L/min d\'eau chaude à 60 °C, mélangée ensuite à de l\'eau froide.<br/><br/>Un stagiaire calcule le débit du tronçon d\'eau chaude commun avec le coefficient de simultanéité pour dix appareils. La vitesse est limitée à 1,5 m/s.<br/><br/><strong>1. Quel débit le stagiaire trouve-t-il, en L/s ?<br/>2. Pourquoi ce résultat ne convient-il pas ? Donne le bon débit.<br/>3. Calcule le diamètre intérieur minimal du tronçon.</strong>',
      correction: [
        '<strong>1.</strong> Débit total des dix douches :$$10 \\times 4 = 40\\ \\text{L/min} = 0{,}667\\ \\text{L/s}$$Avec le coefficient de simultanéité :$$\\begin{aligned} y &= \\dfrac{0{,}8}{\\sqrt{10 - 1}} = 0{,}267 \\\\[8pt] 0{,}267 \\times 0{,}667 &= 0{,}178\\ \\text{L/s} \\end{aligned}$$',
        '<strong>2.</strong> Le coefficient suppose des utilisations indépendantes. Ici, les dix douches peuvent couler ensemble : il faut garder la somme des débits, soit 0,667 L/s.<br/><br/>Avec le débit du stagiaire, la conduite serait trop petite et les douches manqueraient d\'eau chaude.',
        '<strong>3.</strong> Diamètre minimal, avec 0,667 L/s = 0,000 667 m³/s :$$\\begin{aligned} D &= \\sqrt{\\dfrac{4 \\times 0{,}000\\,667}{\\pi \\times 1{,}5}} \\\\[8pt] D &= 0{,}0238\\ \\text{m} = 23{,}8\\ \\text{mm} \\end{aligned}$$'
      ]
    },
    {
      titre: 'Protéger le réseau d\'eau potable',
      type: 'libre',
      source: null,
      enonce: 'Pendant la visite d\'une chaufferie, tu observes un tuyau souple branché en permanence entre un robinet d\'eau de ville et le circuit de chauffage. Le circuit contient un produit contre la corrosion et sa pression est de 1,8 bar. L\'eau de ville est normalement à 3 bar.<br/><br/><strong>1. Dans quel sens l\'eau circule-t-elle en temps normal si les deux vannes sont ouvertes ?<br/>2. La rue subit une coupure et la pression de la ville tombe à 0,5 bar. Que peut-il se passer ?<br/>3. Quelle modification proposes-tu ?</strong>',
      correction: [
        '<strong>1.</strong> L\'eau va de la pression la plus forte vers la plus faible : de la ville, à 3 bar, vers le chauffage, à 1,8 bar.',
        '<strong>2.</strong> La pression du chauffage devient la plus forte. L\'eau traitée peut revenir dans le réseau potable et être bue par les occupants. C\'est un retour d\'eau, interdit et dangereux.',
        '<strong>3.</strong> Il faut supprimer le tuyau souple et poser un remplissage fixe, avec un disconnecteur adapté et des vannes d\'arrêt.<br/><br/>Le disconnecteur s\'ouvre à l\'égout si la pression s\'inverse. Il doit rester accessible, avoir une évacuation et être contrôlé régulièrement.'
      ]
    }
  ],

  probleme: {
    context: 'Un immeuble de 12 logements est alimenté par une seule colonne. Chaque logement possède un évier, un lavabo et une douche, à 0,20 L/s chacun, et des toilettes à réservoir, à 0,12 L/s.<br/><br/>La vitesse de l\'eau est limitée à 1,5 m/s. Les tubes disponibles ont un diamètre intérieur de 25, 32 ou 40 mm.<br/><br/>La pression au pied de la colonne est de 3,2 bar. Le robinet le plus haut est à 14 m et les pertes de charge sont estimées à 0,5 bar. Les mitigeurs de douche demandent au moins 1,5 bar.',
    tasks: [
      'Calculer le débit total, le coefficient de simultanéité et le débit probable de la colonne.',
      'Calculer le diamètre intérieur minimal et choisir un tube.',
      'Calculer la vitesse réelle de l\'eau dans le tube choisi.',
      'Calculer la pression au robinet le plus haut et proposer une solution au syndic.'
    ],
    solutions: [
      'Débit total :$$\\begin{aligned} Q_{\\text{t}} &= 12 \\times (3 \\times 0{,}20 + 0{,}12) \\\\[4pt] Q_{\\text{t}} &= 8{,}64\\ \\text{L/s} \\end{aligned}$$Il y a 48 appareils :$$y = \\dfrac{0{,}8}{\\sqrt{48 - 1}} = 0{,}117$$Débit probable :$$Q_{\\text{p}} = 0{,}117 \\times 8{,}64 = 1{,}01\\ \\text{L/s}$$',
      'Diamètre minimal :$$\\begin{aligned} D &= \\sqrt{\\dfrac{4 \\times 0{,}001\\,01}{\\pi \\times 1{,}5}} \\\\[8pt] D &= 0{,}0293\\ \\text{m} = 29{,}3\\ \\text{mm} \\end{aligned}$$Le tube de 25 mm est trop petit : on choisit 32 mm.',
      'Vitesse réelle :$$\\begin{aligned} v &= \\dfrac{4 \\times 0{,}001\\,01}{\\pi \\times 0{,}032^2} \\\\[8pt] v &= 1{,}26\\ \\text{m/s} \\end{aligned}$$La limite de 1,5 m/s est respectée.',
      'Pression au robinet le plus haut :$$\\begin{aligned} p &= 3{,}2 - 0{,}098 \\times 14 - 0{,}5 \\\\[4pt] p &= 1{,}3\\ \\text{bar} \\end{aligned}$$Cette pression est inférieure à 1,5 bar. Un surpresseur doit apporter au moins 0,2 bar, plus une marge.'
    ],
    finalAnswer: 'La colonne transporte un débit probable de 1,01 L/s dans un tube de 32 mm intérieur. La pression manque d\'environ 0,2 bar au dernier étage. Avant d\'acheter un surpresseur, on peut vérifier si le réducteur de pression, le filtre ou les tronçons les plus chargés permettent de regagner cette pression.'
  }
});
