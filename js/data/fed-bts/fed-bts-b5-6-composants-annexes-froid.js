/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b5-6-composants-annexes-froid.js
   Génie climatique : composants annexes du circuit frigorifique
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b5-6-composants-annexes-froid',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Composants annexes du circuit frigorifique',
  subtitle: 'Réservoir, filtre déshydrateur, voyant, bouteille anti-coup de liquide, séparateur d\'huile',
  keywords: ['Filtre déshydrateur', 'Voyant liquide', 'Réservoir de liquide', 'Bouteille anti-coup de liquide', 'Séparateur d\'huile', 'Perte de charge'],

  cours: {
    intro: 'Le compresseur d\'une chambre froide a cassé deux fois en trois ans. Le frigoriste ouvre le circuit : le filtre est bouché et de l\'eau s\'est mélangée à l\'huile.<br/><br/>Le compresseur, le condenseur, le détendeur et l\'évaporateur font le froid. Mais sans quelques composants annexes, ils ne durent pas. Il faut savoir les reconnaître, les placer et les contrôler.',
    principe: 'Un composant annexe ne produit pas de froid. Il <strong>protège</strong>, <strong>stocke</strong>, <strong>surveille</strong> ou <strong>isole</strong>. Sa place dans le circuit se déduit de son rôle.<br/><br/><strong>Au refoulement</strong>, le gaz chaud emporte un peu d\'huile. Le séparateur d\'huile se place donc juste après le compresseur, et renvoie cette huile au carter.<br/><br/><strong>Sur la ligne liquide</strong>, on trouve dans l\'ordre le réservoir de liquide, le filtre déshydrateur, le voyant et la vanne électromagnétique, puis le détendeur. Le filtre est avant le détendeur, car c\'est lui qu\'une impureté boucherait en premier.<br/><br/><strong>À l\'aspiration</strong>, la bouteille anti-coup de liquide retient le liquide qui reviendrait par accident de l\'évaporateur. Un compresseur comprime du gaz : du liquide, presque incompressible, peut casser ses pièces.',
    diagram: {
      title: 'La place de chaque composant',
      svg: `
        <svg viewBox="0 0 360 316" role="img" aria-labelledby="ca-t ca-d">
          <title id="ca-t">Position des composants annexes dans un circuit frigorifique</title>
          <desc id="ca-d">Boucle parcourue dans le sens des aiguilles d'une montre. À gauche, de bas en haut : la bouteille anti-coup de liquide, le compresseur et le séparateur d'huile. En haut, le condenseur. À droite, de haut en bas : le réservoir de liquide, le filtre déshydrateur, le voyant, la vanne électromagnétique et le détendeur. En bas, l'évaporateur.</desc>
          <path class="chaud" d="M40 138V114M40 78V30H145M215 30H320V60M320 96V113M320 135V151M320 169V187M320 205V233"/>
          <path class="froid" d="M320 251V290H215M145 290H40V238M40 202V166"/>
          <circle class="trait" cx="40" cy="152" r="14"/><path class="trait" d="M32 163.5L34.1 139.3M48 163.5L45.9 139.3"/>
          <rect class="trait" x="28" y="78" width="24" height="36" rx="9"/><rect class="trait" x="28" y="202" width="24" height="36" rx="9"/>
          <rect class="trait" x="145" y="17" width="70" height="26"/><path class="trait" d="M145 30L153 30L162 23L171 37L180 23L189 37L198 23L207 30L215 30"/><rect class="trait" x="145" y="277" width="70" height="26"/><path class="trait" d="M145 290L153 290L162 283L171 297L180 283L189 297L198 283L207 290L215 290"/>
          <rect class="trait" x="308" y="60" width="24" height="36" rx="9"/><path class="trait" d="M309 124L320 113L331 124L320 135Z"/><path class="pointille" d="M329 124L311 124"/><circle class="trait" cx="320" cy="160" r="9"/><circle class="trait" cx="320" cy="160" r="4"/><path class="trait" d="M326 187L314 205L326 205L314 187Z"/><path class="trait" d="M326 233L314 251L326 251L314 233Z"/>
          <path class="trait" d="M320 196H334M334 190H346V202H334Z"/>
          <path class="chaud" d="M105 25.5L112 30L105 34.5"/><path class="chaud" d="M273 25.5L280 30L273 34.5"/><path class="froid" d="M251 294.5L244 290L251 285.5"/><path class="froid" d="M85 294.5L78 290L85 285.5"/>
          <text class="texte" x="62" y="100" font-size="13">Séparateur d'huile</text>
          <text class="texte" x="62" y="156" font-size="13">Compresseur</text>
          <text class="texte" x="62" y="218" font-size="13">Bouteille anti-</text>
          <text class="texte" x="62" y="235" font-size="13">coup de liquide</text>
          <text class="texte" x="180" y="62" font-size="13" text-anchor="middle">Condenseur</text>
          <text class="texte" x="180" y="268" font-size="13" text-anchor="middle">Évaporateur</text>
          <text class="texte" x="300" y="82" font-size="13" text-anchor="end">Réservoir</text>
          <text class="texte" x="300" y="128" font-size="13" text-anchor="end">Filtre</text>
          <text class="texte" x="300" y="164" font-size="13" text-anchor="end">Voyant</text>
          <text class="texte" x="300" y="193" font-size="13" text-anchor="end">Vanne électro-</text>
          <text class="texte" x="300" y="209" font-size="13" text-anchor="end">magnétique</text>
          <text class="texte" x="300" y="246" font-size="13" text-anchor="end">Détendeur</text>
        </svg>`,
      caption: 'Haute pression en rouge, basse pression en bleu. Une petite installation n\'a pas toujours tous ces composants.'
    },
    definitions: [
      { term: 'Réservoir de liquide', def: 'Récipient placé à la sortie du condenseur. Il absorbe les variations de quantité de liquide selon la charge, et peut stocker le fluide pendant une intervention.' },
      { term: 'Filtre déshydrateur', def: 'Cartouche de la ligne liquide qui arrête les particules solides et fixe l\'humidité du circuit. L\'eau peut geler au détendeur et former des acides qui attaquent l\'huile et le moteur.' },
      { term: 'Voyant liquide', def: 'Hublot qui montre si le fluide est bien liquide avant le détendeur. Sa pastille change de couleur en présence d\'humidité.' },
      { term: 'Vanne électromagnétique', def: 'Vanne commandée électriquement, ouverte ou fermée. Elle coupe l\'arrivée de liquide à l\'évaporateur.' },
      { term: 'Bouteille anti-coup de liquide', def: 'Réservoir de la ligne d\'aspiration, juste avant le compresseur. Le liquide y tombe et s\'y évapore, et seul le gaz est aspiré. Un petit orifice laisse repartir l\'huile.' },
      { term: 'Séparateur d\'huile', def: 'Réservoir du refoulement qui retient la plus grande partie de l\'huile emportée par le gaz et la renvoie au carter du compresseur.' },
      { term: 'Sous-refroidissement', def: 'Écart entre la température de condensation et celle du liquide à la sortie du condenseur. Il évite que le liquide se vaporise avant le détendeur.' }
    ],
    formulas: [
      { tex: '\\Delta p = p_{\\text{amont}} - p_{\\text{aval}}', legende: '$\\Delta p$ : perte de charge du filtre (bar)<br/>$p_{\\text{amont}}$, $p_{\\text{aval}}$ : pressions avant et après le filtre (bar)' },
      { tex: '\\Delta\\theta_{\\text{perdu}} = \\dfrac{\\Delta p}{k}', legende: '$\\Delta\\theta_{\\text{perdu}}$ : sous-refroidissement perdu à cause de la perte de charge (°C)<br/>$k$ : variation de la pression de saturation par degré (bar/°C), donnée pour le fluide utilisé' },
      { tex: 'V = \\dfrac{m}{\\rho \\times \\tau}', legende: '$V$ : volume du réservoir de liquide (m³)<br/>$m$ : masse de fluide à stocker (kg)<br/>$\\rho$ : masse volumique du liquide (kg/m³)<br/>$\\tau$ : taux de remplissage maximal, sans unité (0,8 pour 80 %)' }
    ],
    method: {
      title: 'Contrôler un filtre déshydrateur en service',
      steps: [
        'Mettre l\'installation en marche et attendre un régime stable. Sans débit, il n\'y a pas de perte de charge.',
        'Relever la pression avant le filtre, puis après, sur la même ligne liquide.',
        'Calculer la perte de charge et la comparer au maximum indiqué par la notice du filtre.',
        'Regarder le voyant, placé après le filtre : bulles, couleur de la pastille.',
        'Remplacer le filtre s\'il dépasse la limite, et chaque fois que le circuit a été ouvert.'
      ]
    },
    example: {
      statement: 'Sur un groupe d\'eau glacée au R134a, un frigoriste relève 12,40 bar avant le filtre déshydrateur et 11,75 bar après. La notice du filtre demande son remplacement au-delà de 0,5 bar.<br/><br/>Le liquide sort du condenseur avec 4 °C de sous-refroidissement. Vers 40 °C, la pression de saturation du R134a varie de 0,26 bar par degré.<br/><br/>Le filtre est-il à remplacer ? Que reste-t-il du sous-refroidissement après le filtre ?',
      steps: [
        'Perte de charge du filtre :$$\\begin{aligned} \\Delta p &= p_{\\text{amont}} - p_{\\text{aval}} \\\\[8pt] \\Delta p &= 12{,}40 - 11{,}75 \\\\[8pt] \\Delta p &= 0{,}65\\ \\text{bar} \\end{aligned}$$Elle dépasse la limite de 0,5 bar.',
        'Sous-refroidissement perdu dans le filtre :$$\\Delta\\theta_{\\text{perdu}} = \\dfrac{0{,}65}{0{,}26} = 2{,}5\\ \\text{°C}$$',
        'Sous-refroidissement restant :$$4 - 2{,}5 = 1{,}5\\ \\text{°C}$$'
      ],
      answer: 'Le filtre doit être remplacé. Le fluide est encore liquide après le filtre, mais il ne reste que 1,5 °C de marge avant l\'apparition de bulles.'
    },
    piege: '<strong>Voir des bulles dans le voyant et rajouter aussitôt du fluide.</strong> Les bulles disent seulement que le fluide n\'est plus entièrement liquide à cet endroit.<br/><br/>Un manque de fluide est une cause possible. Mais un filtre bouché en amont, ou un sous-refroidissement trop faible, donne le même aspect. Il faut mesurer la perte de charge du filtre et le sous-refroidissement avant de conclure.',
    recap: [
      'La ligne liquide porte, dans l\'ordre, le réservoir, le filtre déshydrateur, le voyant et la vanne électromagnétique, avant le détendeur.',
      'La bouteille anti-coup de liquide est à l\'aspiration ; le séparateur d\'huile est au refoulement.',
      'Un filtre qui se bouche se repère à sa perte de charge, comparée à la limite de sa notice.',
      'Une perte de charge sur la ligne liquide consomme du sous-refroidissement et peut faire apparaître des bulles.'
    ]
  },

  quiz: [
    {
      q: 'Pourquoi le filtre déshydrateur est-il placé avant le détendeur ?',
      options: [
        'Pour que le liquide se refroidisse avant la détente',
        'Pour protéger l\'orifice étroit du détendeur',
        'Pour créer une partie de la chute de pression utile',
        'Pour retenir l\'huile avant qu\'elle atteigne l\'évaporateur'
      ],
      answer: 1,
      correction: 'L\'orifice du détendeur est la section la plus étroite du circuit : une particule ou un bouchon de glace l\'obstrue facilement. Le filtre crée bien une perte de charge, mais elle est subie et doit rester faible.'
    },
    {
      q: 'Où installe-t-on une bouteille anti-coup de liquide ?',
      options: [
        'Au refoulement, juste après le compresseur',
        'Sur la ligne liquide, après le condenseur',
        'À l\'aspiration, juste avant le compresseur',
        'Entre le détendeur et l\'évaporateur'
      ],
      answer: 2,
      correction: 'Elle protège le compresseur : elle doit donc être la dernière étape avant lui. La bouteille placée après le condenseur est le réservoir de liquide, dont le rôle est de stocker.'
    },
    {
      q: 'Un frigoriste lit 14,20 bar avant un filtre et 13,85 bar après. La notice fixe la limite à 0,5 bar. Que conclut-il ?',
      options: [
        'Il reste une marge de 0,15 bar : le filtre peut rester',
        'La limite est dépassée de 0,35 bar : il faut le changer',
        'La pression aval dépasse 0,5 bar : il faut le changer',
        'Le filtre est bouché, car les pressions sont différentes'
      ],
      answer: 0,
      correction: 'La perte de charge vaut 14,20 − 13,85 = 0,35 bar, sous la limite de 0,5 bar. La marge est de 0,15 bar. Un filtre propre crée déjà une petite perte de charge : deux pressions différentes ne prouvent rien.'
    },
    {
      q: 'Des bulles passent en continu dans le voyant. Que faut-il faire en premier ?',
      options: [
        'Rajouter du fluide jusqu\'à la disparition des bulles',
        'Remplacer le voyant, dont le joint n\'est plus étanche',
        'Purger l\'air du circuit par la vanne de service',
        'Mesurer le sous-refroidissement et la perte du filtre'
      ],
      answer: 3,
      correction: 'Des bulles peuvent venir d\'un manque de fluide, d\'un filtre bouché ou d\'un sous-refroidissement insuffisant. Rajouter du fluide sans mesure risque de surcharger le circuit et de faire monter la haute pression.'
    },
    {
      q: 'La pastille du voyant a changé de couleur. Qu\'indique-t-elle ?',
      options: [
        'Une présence d\'humidité dans le circuit',
        'Une température de condensation trop élevée',
        'Un excès d\'huile sur la ligne liquide',
        'Une charge en fluide trop importante'
      ],
      answer: 0,
      correction: 'La pastille réagit à l\'eau contenue dans le fluide. La charge en fluide se juge avec les bulles et surtout avec les mesures, pas avec la couleur de la pastille.'
    },
    {
      q: 'Quel est le trajet de l\'huile retenue par le séparateur d\'huile ?',
      options: [
        'Elle part au condenseur avec le gaz chaud',
        'Elle revient au carter du compresseur',
        'Elle s\'accumule jusqu\'à la vidange annuelle',
        'Elle rejoint le réservoir de liquide'
      ],
      answer: 1,
      correction: 'Le séparateur renvoie l\'huile là où elle est utile, dans le carter. S\'il la stockait, le compresseur finirait par manquer de lubrification.'
    },
    {
      q: 'Un séparateur d\'huile est installé au refoulement. Peut-on oublier le retour d\'huile dans les tuyauteries ?',
      options: [
        'Oui, car toute l\'huile est arrêtée au refoulement',
        'Oui, car l\'huile ne se mélange pas au gaz chaud',
        'Non, car une petite partie de l\'huile le traverse',
        'Non, car le séparateur envoie l\'huile au condenseur'
      ],
      answer: 2,
      correction: 'Aucun séparateur n\'arrête toute l\'huile. Le reste circule avec le fluide et doit revenir par l\'aspiration : la vitesse du gaz et le tracé des tuyaux gardent leur importance.'
    },
    {
      q: 'Une ligne liquide au R134a perd 0,52 bar dans un filtre. La pression de saturation varie de 0,26 bar par degré. Quel sous-refroidissement est perdu ?',
      options: ['0,14 °C', '0,5 °C', '0,78 °C', '2 °C'],
      answer: 3,
      correction: 'On divise la perte de charge par la variation de pression pour un degré :$$\\Delta\\theta_{\\text{perdu}} = \\dfrac{0{,}52}{0{,}26} = 2\\ \\text{°C}$$Multiplier au lieu de diviser donne 0,14, et inverser le rapport donne 0,5.'
    }
  ],

  exercices: [
    {
      titre: 'Perte de charge d\'un filtre déshydrateur',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'la climatisation d\'une banque', qui: 'Samir', p: [15, 19] },
          { t: 'la chambre froide d\'un traiteur', qui: 'Lucie', p: [10, 13] },
          { t: 'le groupe d\'eau glacée d\'une clinique', qui: 'Noé', p: [12, 16] }
        ]);
        const am = randFloat(lieu.p[0], lieu.p[1], 2), d = 5 * rand(4, 17);
        const av = parseFloat((am - d / 100).toFixed(2));
        const dp = d * 10;
        return {
          statement: `${lieu.qui} fait la visite annuelle de ${lieu.t}. L'installation est en marche et stable. Le manomètre affiche ${nb(am, 2)} bar avant le filtre déshydrateur et ${nb(av, 2)} bar après.<br/><br/>La notice demande de remplacer le filtre au-delà de 500 mbar.<br/><br/><strong>Quelle est la perte de charge du filtre, en mbar ?</strong>`,
          answer: dp, tolerance: 5, unit: 'mbar',
          pieges: [d, d / 100, dp * 10],
          hint: 'Fais la différence des deux pressions en bar, puis convertis. Un bar vaut 1 000 mbar.',
          solution: [
            `Perte de charge en bar :$$\\begin{aligned} \\Delta p &= p_{\\text{amont}} - p_{\\text{aval}} \\\\[8pt] \\Delta p &= ${fr(am, 2)} - ${fr(av, 2)} \\\\[8pt] \\Delta p &= ${fr(d / 100, 2)}\\ \\text{bar} \\end{aligned}$$`,
            `Conversion :$$\\Delta p = ${fr(d / 100, 2)} \\times 1000 = ${dp}\\ \\text{mbar}$$`,
            dp > 500 ? 'La limite de 500 mbar est dépassée : le filtre doit être remplacé.' : 'La limite de 500 mbar n\'est pas dépassée : le filtre peut rester en service.'
          ]
        };
      }
    },
    {
      titre: 'Volume d\'un réservoir de liquide',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'une boucherie', m: [5, 12] },
          { t: 'd\'une cuisine centrale', m: [15, 30] },
          { t: 'd\'une cave d\'affinage', m: [10, 20] }
        ]);
        const m = rand(lieu.m[0], lieu.m[1]);
        const v = parseFloat((m / (1147 * 0.8) * 1000).toFixed(1));
        return {
          statement: `Avant de remplacer un évaporateur, le frigoriste ${lieu.t} veut rassembler tout le fluide dans le réservoir de liquide. L'installation contient ${m} kg de R134a. À 40 °C, la masse volumique du R134a liquide est de 1 147 kg/m³.<br/><br/>Le cahier des charges limite le remplissage du réservoir à 80 % de son volume, car le liquide se dilate quand il chauffe.<br/><br/><strong>Quel volume minimal le réservoir doit-il avoir, en litres, arrondi au dixième ?</strong>`,
          answer: v, tolerance: Math.max(0.1, 0.01 * v), unit: 'L',
          pieges: [m / 1147 * 1000, m / 1147 * 0.8 * 1000, m * 1.147 / 0.8],
          hint: 'Calcule d\'abord le volume occupé par le liquide. Ce volume ne doit représenter que 80 % du réservoir : le réservoir est donc plus grand.',
          solution: [
            `Volume occupé par le liquide et volume du réservoir :$$\\begin{aligned} V &= \\dfrac{m}{\\rho \\times \\tau} \\\\[8pt] V &= \\dfrac{${m}}{1147 \\times 0{,}8} \\\\[8pt] V &= ${fr(m / (1147 * 0.8), 4)}\\ \\text{m}^3 \\end{aligned}$$`,
            `Conversion en litres :$$V = ${fr(v, 1)}\\ \\text{L}$$`
          ]
        };
      }
    },
    {
      titre: 'Sous-refroidissement restant avant le détendeur',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un entrepôt de fruits', cause: 'le filtre déshydrateur, qui commence à se boucher' },
          { t: 'd\'un laboratoire', cause: 'un filtre et une longue ligne liquide' },
          { t: 'd\'une salle informatique', cause: 'le filtre et une vanne d\'arrêt mal ouverte' }
        ]);
        let sr, dp, reste;
        do {
          sr = randFloat(3.5, 7, 1); dp = 0.13 * rand(3, 8); dp = parseFloat(dp.toFixed(2));
          reste = parseFloat((sr - dp / 0.26).toFixed(1));
        } while (reste < 1.6 || Math.abs(dp / 0.26 - reste) < 0.3 || Math.abs(sr - dp - reste) < 0.3);
        return {
          statement: `Sur le groupe froid ${lieu.t}, le R134a sort du condenseur avec ${nb(sr, 1)} °C de sous-refroidissement. Avant d'atteindre le détendeur, il traverse ${lieu.cause}. La perte de charge totale mesurée est de ${nb(dp, 2)} bar.<br/><br/>Vers 40 °C, la pression de saturation du R134a varie de 0,26 bar par degré. On néglige les échanges de chaleur le long du tuyau.<br/><br/><strong>Quel sous-refroidissement reste-t-il devant le détendeur, en °C, arrondi au dixième ?</strong>`,
          answer: reste, tolerance: 0.15, unit: '°C',
          pieges: [dp / 0.26, sr - dp, sr - dp * 0.26, sr + dp / 0.26],
          hint: 'La perte de charge abaisse la température de saturation du fluide, mais pas la température du liquide. Traduis d\'abord la perte de charge en degrés.',
          solution: [
            `Sous-refroidissement perdu :$$\\begin{aligned} \\Delta\\theta_{\\text{perdu}} &= \\dfrac{\\Delta p}{k} \\\\[8pt] \\Delta\\theta_{\\text{perdu}} &= \\dfrac{${fr(dp, 2)}}{0{,}26} = ${fr(dp / 0.26, 1)}\\ \\text{°C} \\end{aligned}$$`,
            `Sous-refroidissement restant :$$${fr(sr, 1)} - ${fr(dp / 0.26, 1)} = ${fr(reste, 1)}\\ \\text{°C}$$`,
            'Le résultat est positif : le fluide arrive encore liquide au détendeur, sans bulles.'
          ]
        };
      }
    },
    {
      titre: 'Lire le schéma d\'un groupe d\'eau glacée',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2024',
      enonce: 'Un musée est climatisé par un groupe d\'eau glacée. Le schéma simplifié montre l\'un de ses circuits frigorifiques. Le constructeur a repéré les composants par des numéros, sans les nommer.<br/><br/>Le composant 3 est un échangeur de récupération de chaleur. Le composant 6 est une soupape de sécurité.<br/><br/><strong>1. Donne le nom et la fonction des composants 1, 2, 4 et 5.<br/>2. Le technicien veut ajouter un filtre déshydrateur et un voyant. Entre quels numéros les place-t-il, et dans quel ordre ?</strong>',
      figure: {
        svg: `
          <svg viewBox="0 0 360 226" role="img" aria-labelledby="ca-f1t ca-f1d">
            <title id="ca-f1t">Circuit frigorifique d'un groupe d'eau glacée</title>
            <desc id="ca-f1d">Boucle fermée. En bas à droite l'échangeur 1, traversé par l'eau glacée. Puis, dans le sens du fluide, le compresseur 2, la soupape 6 en dérivation, l'échangeur de récupération 3, l'échangeur 4 en haut, traversé par l'air extérieur, et la vanne 5 avant le retour à l'échangeur 1.</desc>
            <path class="trait" d="M235 176H209M181 176H115M45 176H20V50H145M215 50H335V104M335 122V176H305"/>
            <rect class="trait" x="235" y="163" width="70" height="26"/><path class="trait" d="M235 176L243 176L252 169L261 183L270 169L279 183L288 169L297 176L305 176"/><circle class="trait" cx="195" cy="176" r="14"/><path class="trait" d="M206.5 184L182.3 181.9M206.5 168L182.3 170.1"/><rect class="trait" x="45" y="163" width="70" height="26"/><path class="trait" d="M45 176L53 176L62 169L71 183L80 169L89 183L98 169L107 176L115 176"/><rect class="trait" x="145" y="37" width="70" height="26"/><path class="trait" d="M145 50L153 50L162 43L171 57L180 43L189 57L198 43L207 50L215 50"/><path class="trait" d="M341 104L329 122L341 122L329 104Z"/>
            <path class="trait" d="M150 176V149"/><path class="trait" d="M144 149H156L150 140ZM159 134V146L150 140ZM150 140V136L145 133L155 129L145 125L155 121L150 118"/>
            <path class="trait" d="M135 180.5L128 176L135 171.5"/><path class="trait" d="M15.5 113L20 106L24.5 113"/><path class="trait" d="M263 45.5L270 50L263 54.5"/><path class="trait" d="M339.5 145L335 152L330.5 145"/>
            <text class="texte" x="270" y="154" font-size="13" text-anchor="middle">1</text><text class="texte" x="195" y="154" font-size="13" text-anchor="middle">2</text><text class="texte" x="80" y="154" font-size="13" text-anchor="middle">3</text><text class="texte" x="180" y="28" font-size="13" text-anchor="middle">4</text><text class="texte" x="318" y="118" font-size="13" text-anchor="end">5</text><text class="texte" x="166" y="134" font-size="13">6</text>
            <text class="texte-doux" x="270" y="208" font-size="13" text-anchor="middle">Eau glacée</text><text class="texte-doux" x="80" y="208" font-size="13" text-anchor="middle">Eau de récupération</text><text class="texte-doux" x="180" y="82" font-size="13" text-anchor="middle">Air extérieur</text>
          </svg>`,
        caption: 'Un des circuits du groupe, redessiné. Les flèches donnent le sens du fluide frigorigène.'
      },
      correction: [
        '<strong>1.</strong> Le composant 1 est l\'<strong>évaporateur</strong>. Le fluide s\'y évapore en prenant de la chaleur à l\'eau, qui se refroidit : il produit l\'eau glacée.<br/><br/>Le composant 2 est le <strong>compresseur</strong>. Il fait circuler le fluide et élève sa pression et sa température.',
        'Le composant 4 est le <strong>condenseur</strong>. Le fluide s\'y condense en cédant sa chaleur à l\'air extérieur.<br/><br/>Le composant 5 est le <strong>détendeur</strong>. Il abaisse la pression et la température du fluide, et règle le débit envoyé à l\'évaporateur.',
        '<strong>2.</strong> Il les place entre 4 et 5, sur la ligne liquide.<br/><br/>Dans le sens du fluide, on met d\'abord le filtre, puis le voyant. Le voyant montre ainsi l\'état du fluide juste avant le détendeur, après la perte de charge du filtre.'
      ]
    },
    {
      titre: 'Trouver la cause des bulles',
      type: 'libre',
      source: null,
      enonce: 'Dans un supermarché, deux installations au R134a montrent des bulles dans leur voyant. Un apprenti propose de rajouter du fluide dans les deux.<br/><br/>Sur l\'installation A, le filtre perd 0,08 bar et le sous-refroidissement à la sortie du condenseur est de 0,5 °C. Sur l\'installation B, le filtre perd 1,30 bar et le sous-refroidissement à la sortie du condenseur est de 4,5 °C.<br/><br/>La notice des deux filtres fixe la limite à 0,5 bar. La pression de saturation varie de 0,26 bar par degré.<br/><br/><strong>1. Pour chaque installation, calcule le sous-refroidissement perdu dans le filtre et compare-le au sous-refroidissement disponible.<br/>2. Que réponds-tu à l\'apprenti ?</strong>',
      correction: [
        '<strong>1.</strong> Installation A :$$\\Delta\\theta_{\\text{perdu}} = \\dfrac{0{,}08}{0{,}26} = 0{,}3\\ \\text{°C}$$Le filtre est propre et ne consomme presque rien. C\'est le sous-refroidissement de départ, 0,5 °C, qui est très faible. Il ne reste que 0,2 °C : la moindre perte de charge ou le moindre échauffement du tuyau suffit à former des bulles.',
        'Installation B :$$\\Delta\\theta_{\\text{perdu}} = \\dfrac{1{,}30}{0{,}26} = 5\\ \\text{°C}$$Le sous-refroidissement disponible n\'est que de 4,5 °C : une partie du liquide se vaporise dans le filtre.',
        '<strong>2.</strong> Sur B, il ne faut pas rajouter de fluide : le filtre dépasse largement sa limite, il faut le remplacer.<br/><br/>Sur A, un manque de fluide est probable, mais il faut d\'abord rechercher une fuite et la réparer. Rajouter du fluide dans un circuit qui fuit ne règle rien et rejette du gaz à effet de serre.'
      ]
    }
  ],

  probleme: {
    context: 'Une cuisine centrale conserve ses produits dans une chambre froide au R134a. Il y a six mois, le frigoriste avait relevé 11,20 bar avant le filtre déshydrateur et 11,05 bar après. Aujourd\'hui, il relève 11,25 bar avant et 10,57 bar après.<br/><br/>La notice du filtre fixe la limite à 0,5 bar. Le sous-refroidissement à la sortie du condenseur est de 3,2 °C aujourd\'hui. La pression de saturation du R134a varie de 0,26 bar par degré. La pastille du voyant indique de l\'humidité.',
    tasks: [
      'Calculer la perte de charge du filtre il y a six mois, puis aujourd\'hui.',
      'Dire si le filtre doit être remplacé.',
      'Calculer le sous-refroidissement restant après le filtre. Le voyant montre-t-il des bulles ?',
      'Expliquer les risques liés à l\'humidité et proposer une suite à l\'intervention.'
    ],
    solutions: [
      'Il y a six mois :$$\\Delta p_1 = 11{,}20 - 11{,}05 = 0{,}15\\ \\text{bar}$$Aujourd\'hui :$$\\Delta p_2 = 11{,}25 - 10{,}57 = 0{,}68\\ \\text{bar}$$',
      'La perte de charge est passée de 0,15 à 0,68 bar. Elle dépasse la limite de 0,5 bar : le filtre s\'est bouché et doit être remplacé.',
      'Sous-refroidissement perdu, puis restant :$$\\begin{aligned} \\Delta\\theta_{\\text{perdu}} &= \\dfrac{0{,}68}{0{,}26} = 2{,}6\\ \\text{°C} \\\\[8pt] 3{,}2 - 2{,}6 &= 0{,}6\\ \\text{°C} \\end{aligned}$$Le fluide est encore liquide : le voyant ne devrait pas montrer de bulles. Mais la marge est très faible.',
      'L\'eau peut geler dans l\'orifice du détendeur et le boucher. Avec l\'huile et le fluide, elle forme des acides qui attaquent le compresseur.<br/><br/>Il faut chercher l\'entrée d\'humidité, remplacer le filtre, tirer le circuit au vide pour évaporer l\'eau, puis surveiller la pastille après la remise en service.'
    ],
    finalAnswer: 'Le filtre perd 0,68 bar pour une limite de 0,5 bar : il faut le remplacer. Il ne reste que 0,6 °C de sous-refroidissement. L\'absence de bulles ne prouve donc pas que le filtre est en bon état.'
  }
});
