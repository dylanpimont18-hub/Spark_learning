/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b6-1-photovoltaique.js
   Génie climatique : photovoltaïque
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b6-1-photovoltaique',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Photovoltaïque',
  subtitle: 'Puissance crête, production annuelle et autoconsommation',
  keywords: ['Photovoltaïque', 'Puissance crête', 'Productible', 'Ratio de performance', 'Onduleur', 'Autoconsommation'],

  cours: {
    intro: 'Le propriétaire d\'un immeuble de bureaux veut couvrir sa toiture de panneaux photovoltaïques. Le devis annonce « 36 kWc ».<br/><br/>Ce nombre ne dit pas combien d\'énergie l\'installation produira. Pour savoir si le projet est rentable, le technicien doit estimer la production d\'une année, puis la part consommée sur place.',
    principe: 'Une cellule photovoltaïque transforme directement le rayonnement solaire en <strong>courant continu</strong>. Un module regroupe des cellules. Des modules reliés en série forment une <strong>chaîne</strong> : leurs tensions s\'ajoutent. Plusieurs chaînes en parallèle forment un <strong>champ</strong> : leurs courants s\'ajoutent.<br/><br/>L\'<strong>onduleur</strong> convertit ce courant continu en courant alternatif compatible avec le réseau.<br/><br/><strong>Effet du soleil.</strong> Quand l\'éclairement augmente, le courant augmente presque dans la même proportion. La tension varie peu.<br/><br/><strong>Effet de la température.</strong> Quand les cellules chauffent, leur tension baisse, donc leur puissance aussi. Un panneau produit mieux par temps froid et ensoleillé que par forte chaleur, à éclairement égal.<br/><br/>La puissance crête est mesurée en laboratoire. La production réelle dépend de l\'ensoleillement du site et des pertes de l\'installation.',
    diagram: {
      title: 'Une installation raccordée au réseau',
      svg: `
        <svg viewBox="0 0 360 194" role="img" aria-labelledby="pv-t pv-d">
          <title id="pv-t">Installation photovoltaïque en autoconsommation</title>
          <desc id="pv-d">Trois modules en série alimentent un onduleur en courant continu. L'onduleur alimente en courant alternatif le tableau électrique, relié aux usages du bâtiment et au réseau public. L'échange avec le réseau se fait dans les deux sens.</desc>
          <path class="trait" d="M24 44H76V70H24ZM24 44L50 58L76 44M24 84H76V110H24ZM24 84L50 98L76 84M24 124H76V150H24ZM24 124L50 138L76 124"/>
          <path class="trait-doux" d="M50 70V84M50 110V124M50 44V30H146V84M50 150V166H146V124"/>
          <path class="trait" d="M118 84H174V124H118ZM118 124L174 84"/>
          <text class="texte" x="126" y="101" font-size="15">=</text>
          <text class="texte" x="156" y="119" font-size="15">~</text>
          <path class="trait-doux" d="M174 104H236M229 99.500L237 104L229 108.500"/>
          <path class="trait" d="M238 84H342V124H238Z"/>
          <path class="trait-doux" d="M290 84V52M285.500 59L290 51L294.500 59M290 124V160M285.500 153L290 161L294.500 153M285.500 131L290 125L294.500 131"/>
          <text class="texte-doux" x="54" y="22" font-size="13">Courant continu</text>
          <text class="texte" x="8" y="186" font-size="13">Modules en série</text>
          <text class="texte" x="154" y="142" font-size="13">Onduleur</text>
          <text class="texte-doux" x="206" y="96" font-size="13" text-anchor="middle">CA</text>
          <text class="texte" x="290" y="108" font-size="13" text-anchor="middle">Tableau</text>
          <text class="texte" x="290" y="42" font-size="13" text-anchor="middle">Usages du bâtiment</text>
          <text class="texte" x="290" y="178" font-size="13" text-anchor="middle">Réseau public</text>
        </svg>`,
      caption: 'Installation en autoconsommation : le surplus part vers le réseau, qui fournit le complément la nuit (CA : courant alternatif).'
    },
    definitions: [
      { term: 'Puissance crête $P_c$', def: 'Puissance d\'un panneau mesurée dans les conditions d\'essai normalisées : éclairement de 1 000 W/m², cellules à 25 °C et spectre solaire de référence (AM 1,5). Elle s\'exprime en kilowatts-crête (kWc).' },
      { term: 'Heures équivalentes $N$', def: 'Durée pendant laquelle un soleil constant de 1 000 W/m² apporterait la même énergie que l\'ensoleillement réel d\'une année, dans le plan des panneaux. Pour des panneaux bien orientés en France : environ 1 200 h dans le Nord et 1 900 h près de la Méditerranée.' },
      { term: 'Ratio de performance $PR$', def: 'Nombre sans unité, inférieur à 1, qui regroupe les pertes : échauffement des cellules, onduleur, câbles, salissures, ombres. Valeur courante : 0,75 à 0,85.' },
      { term: 'Productible annuel $E$', def: 'Énergie électrique produite en une année, en kWh. C\'est cette grandeur qui permet de juger une installation.' },
      { term: 'Autoconsommation', def: 'Utilisation sur place de l\'électricité produite. Le <strong>taux d\'autoconsommation</strong> est la part de la production utilisée dans le bâtiment. Le <strong>taux de couverture</strong> est la part des besoins du bâtiment fournie par les panneaux.' },
      { term: 'Onduleur', def: 'Appareil qui convertit le courant continu en courant alternatif. Il règle aussi le point de fonctionnement des panneaux pour en tirer la puissance maximale.' }
    ],
    formulas: [
      { tex: 'E = P_c \\times N \\times PR', legende: '$E$ : productible annuel (kWh)<br/>$P_c$ : puissance crête totale (kWc)<br/>$N$ : heures équivalentes du site (h)<br/>$PR$ : ratio de performance (sans unité)' },
      { tex: 'E = S \\times H \\times \\eta', legende: '$S$ : surface totale des panneaux (m²)<br/>$H$ : énergie solaire reçue par m² pendant la période (kWh/m²)<br/>$\\eta$ : rendement moyen de l\'installation, pertes comprises (sans unité)' },
      { tex: 'G = E_{\\text{auto}} \\times p_{\\text{achat}} + E_{\\text{surplus}} \\times p_{\\text{vente}}', legende: '$G$ : gain annuel (€)<br/>$E_{\\text{auto}}$, $E_{\\text{surplus}}$ : énergies autoconsommée et vendue (kWh)<br/>$p_{\\text{achat}}$, $p_{\\text{vente}}$ : prix d\'achat évité et prix de vente (€/kWh)' }
    ],
    method: {
      title: 'Estimer la production et l\'intérêt d\'une installation',
      steps: [
        'Additionner les puissances crête des modules pour obtenir la puissance totale, en kWc.',
        'Relever les heures équivalentes du site, pour l\'orientation et l\'inclinaison prévues.',
        'Choisir le ratio de performance, puis calculer le productible annuel.',
        'Partager la production entre l\'énergie autoconsommée et le surplus.',
        'Calculer le gain annuel, puis le temps de retour : investissement divisé par gain annuel.'
      ]
    },
    example: {
      statement: 'Une école reçoit 15 modules de 400 Wc. Le site bénéficie de 1 400 heures équivalentes par an et le ratio de performance est estimé à 0,80.<br/><br/>Calculer le productible annuel.',
      steps: [
        'Puissance crête totale :$$\\begin{aligned} P_c &= 15 \\times 400 \\\\[8pt] P_c &= 6\\,000\\ \\text{Wc} = 6\\ \\text{kWc} \\end{aligned}$$',
        'Productible annuel :$$\\begin{aligned} E &= P_c \\times N \\times PR \\\\[8pt] E &= 6 \\times 1\\,400 \\times 0{,}80 \\\\[8pt] E &= 6\\,720\\ \\text{kWh} \\end{aligned}$$'
      ],
      answer: 'L\'installation produit environ 6 720 kWh par an, soit 1 120 kWh pour chaque kilowatt-crête installé.'
    },
    piege: '<strong>Compter les pertes deux fois, ou les oublier.</strong> Certains documents donnent directement la production par kilowatt-crête, en kWh/kWc. Les pertes y sont déjà comprises : il ne faut plus multiplier par le ratio de performance.<br/><br/>D\'autres donnent l\'ensoleillement, en kWh/m² ou en heures équivalentes. Il faut alors appliquer ce ratio, sinon le résultat est surestimé d\'environ 25 %.',
    recap: [
      'La puissance crête est mesurée à 1 000 W/m², avec des cellules à 25 °C. Ce n\'est pas la puissance fournie en continu.',
      'Le productible annuel est le produit de la puissance crête, des heures équivalentes et du ratio de performance.',
      'En série, les tensions s\'ajoutent ; en parallèle, les courants s\'ajoutent.',
      'L\'onduleur transforme le courant continu des panneaux en courant alternatif.',
      'Autoconsommer est intéressant quand le kilowattheure acheté coûte plus cher que le kilowattheure vendu.'
    ]
  },

  quiz: [
    {
      q: 'Un module porte l\'indication « 400 Wc ». Que signifie cette valeur ?',
      options: [
        'Sa puissance moyenne pendant une année d\'utilisation',
        'Sa puissance à 1 000 W/m², avec des cellules à 25 °C',
        'Sa puissance minimale garantie par ciel couvert',
        'Sa puissance en été, lorsque les cellules sont très chaudes'
      ],
      answer: 1,
      correction: 'La puissance crête est mesurée dans des conditions d\'essai normalisées, pour comparer les modules entre eux. En moyenne sur l\'année, la puissance fournie est bien plus faible, à cause de la nuit, des nuages et des saisons.'
    },
    {
      q: 'Une installation de 5 kWc reçoit 1 300 heures équivalentes par an. Son ratio de performance est de 0,80. Quelle énergie produit-elle en un an ?',
      options: ['5 200 kWh', '6 500 kWh', '8 125 kWh', '35 040 kWh'],
      answer: 0,
      correction: '$$\\begin{aligned} E &= 5 \\times 1\\,300 \\times 0{,}80 \\\\[8pt] E &= 5\\,200\\ \\text{kWh} \\end{aligned}$$La valeur 6 500 kWh oublie les pertes. La valeur 35 040 kWh utilise les 8 760 heures de l\'année.'
    },
    {
      q: 'On relie 10 modules identiques en série. Chacun fournit 40 V et 10 A. Que fournit la chaîne ?',
      options: ['40 V et 100 A', '400 V et 100 A', '40 V et 10 A', '400 V et 10 A'],
      answer: 3,
      correction: 'En série, les tensions s\'ajoutent et le même courant traverse tous les modules : 400 V et 10 A. La réponse 40 V et 100 A correspond à dix modules en parallèle.'
    },
    {
      q: 'À éclairement égal, la température des cellules passe de 25 °C à 60 °C. Que se passe-t-il ?',
      options: [
        'La tension augmente, donc la puissance fournie augmente',
        'Le courant devient nul, donc la production s\'arrête',
        'La tension diminue, donc la puissance fournie diminue',
        'Rien ne change, car seul l\'éclairement a un effet'
      ],
      answer: 2,
      correction: 'L\'échauffement fait baisser la tension de façon nette, alors que le courant varie peu. Il faut donc laisser l\'air circuler derrière les panneaux. Penser qu\'un panneau préfère la chaleur est une confusion avec le solaire thermique.'
    },
    {
      q: 'Quel est le rôle de l\'onduleur dans une installation raccordée au réseau ?',
      options: [
        'Stocker l\'énergie produite le jour pour la nuit',
        'Convertir le courant continu en courant alternatif',
        'Convertir le courant alternatif en courant continu',
        'Augmenter la puissance crête des modules installés'
      ],
      answer: 1,
      correction: 'Les modules fournissent du courant continu, alors que le bâtiment et le réseau utilisent du courant alternatif. L\'opération inverse est celle d\'un redresseur, et le stockage demande une batterie.'
    },
    {
      q: 'Un bâtiment produit 10 000 kWh par an, dont 6 000 kWh utilisés sur place. Il consomme 24 000 kWh par an. Quel est son taux d\'autoconsommation ?',
      options: ['25 %', '42 %', '60 %', '40 %'],
      answer: 2,
      correction: 'Le taux d\'autoconsommation compare l\'énergie utilisée sur place à la production :$$\\dfrac{6\\,000}{10\\,000} = 60\\ \\%$$La valeur 25 % compare la même énergie aux besoins du bâtiment : c\'est le taux de couverture. La valeur 40 % est la part vendue.'
    },
    {
      q: 'Pourquoi répartir des modules à l\'est, au sud et à l\'ouest, au lieu de tous les placer au sud ?',
      options: [
        'Pour augmenter la puissance crête totale installée',
        'Pour supprimer le besoin d\'un raccordement au réseau',
        'Pour produire davantage au total sur toute l\'année',
        'Pour étaler la production entre le matin et le soir'
      ],
      answer: 3,
      correction: 'Les modules à l\'est produisent surtout le matin, ceux à l\'ouest surtout l\'après-midi. La production est plus régulière et suit mieux les besoins du bâtiment. Le total annuel, lui, est un peu plus faible qu\'avec une orientation plein sud.'
    },
    {
      q: 'Le kilowattheure acheté coûte 0,22 € et le surplus est vendu 0,10 €. Que gagne-t-on à consommer sur place 1 000 kWh au lieu de les vendre ?',
      options: ['120 €', '220 €', '100 €', '320 €'],
      answer: 0,
      correction: 'Consommer sur place évite un achat de 220 €, mais fait perdre une vente de 100 €. Le gain supplémentaire est la différence, soit 120 €. La valeur 220 € oublie la vente à laquelle on renonce.'
    }
  ],

  exercices: [
    {
      titre: 'Production annuelle d\'une toiture',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'la toiture d\'une maison à rénover', n: [8, 20] },
          { t: 'l\'ombrière du parking d\'un supermarché', n: [200, 500] },
          { t: 'le toit d\'un hangar agricole', n: [90, 240] },
          { t: 'la terrasse d\'une école primaire', n: [40, 90] }
        ]);
        const n = rand(lieu.n[0], lieu.n[1]), pm = pick([375, 400, 425, 450]);
        const N = 10 * rand(120, 185), PR = randFloat(0.75, 0.85, 2);
        const pc = n * pm / 1000, E = Math.round(pc * N * PR);
        return {
          statement: `Léa prépare un devis pour ${lieu.t}. Elle prévoit ${n} modules de ${pm} Wc chacun. Le site reçoit ${nb(N)} heures équivalentes par an et elle retient un ratio de performance de ${nb(PR, 2)}.<br/><br/>Le client veut savoir ce que l'installation produira en une année.<br/><br/><strong>Quel est le productible annuel, en kWh, arrondi à l'unité ?</strong>`,
          answer: E, tolerance: Math.max(2, 0.004 * E), unit: 'kWh',
          pieges: [pc * N, pc * 8760 * PR, E * 1000],
          hint: 'Calcule d\'abord la puissance crête totale et exprime-la en kilowatts-crête. Multiplie-la ensuite par les heures équivalentes et par le ratio de performance.',
          solution: [
            `Puissance crête totale :$$\\begin{aligned} P_c &= ${n} \\times ${pm} = ${n * pm}\\ \\text{Wc} \\\\[8pt] P_c &= ${fr(pc)}\\ \\text{kWc} \\end{aligned}$$`,
            `Productible annuel :$$\\begin{aligned} E &= P_c \\times N \\times PR \\\\[8pt] E &= ${fr(pc)} \\times ${N} \\times ${fr(PR, 2)} \\\\[8pt] E &= ${E}\\ \\text{kWh} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Production à partir de la surface des panneaux',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'une piscine municipale', n: [120, 260] },
          { t: 'd\'un cabinet médical', n: [16, 40] },
          { t: 'd\'un atelier de menuiserie', n: [50, 120] }
        ]);
        const n = rand(lieu.n[0], lieu.n[1]), s = pick([1.7, 1.8, 1.9, 2]);
        const H = randFloat(3.2, 4.8, 1), eta = rand(15, 18);
        const S = parseFloat((n * s).toFixed(1)), E = Math.round(S * H * 365 * eta / 100);
        return {
          statement: `Le bureau d'études vérifie l'installation photovoltaïque ${lieu.t}. Elle compte ${n} panneaux de ${nb(s, 1)} m² chacun. En moyenne sur l'année, chaque mètre carré reçoit ${nb(H, 1)} kWh d'énergie solaire par jour. Le rendement moyen annuel, pertes comprises, est de ${eta} %.<br/><br/>Le résultat servira à comparer la production avec les factures d'électricité.<br/><br/><strong>Quelle énergie électrique est produite en une année de 365 jours, en kWh, arrondie à l'unité ?</strong>`,
          answer: E, tolerance: Math.max(2, 0.005 * E), unit: 'kWh',
          pieges: [S * H * 365, S * H * eta / 100, s * H * 365 * eta / 100],
          hint: 'Commence par la surface totale des panneaux. Calcule ensuite l\'énergie solaire reçue pendant toute l\'année, puis applique le rendement.',
          solution: [
            `Surface totale :$$S = ${n} \\times ${fr(s, 1)} = ${fr(S, 1)}\\ \\text{m}^2$$`,
            `Énergie solaire reçue en une année :$$\\begin{aligned} E_{\\text{sol}} &= ${fr(S, 1)} \\times ${fr(H, 1)} \\times 365 \\\\[8pt] E_{\\text{sol}} &= ${Math.round(S * H * 365)}\\ \\text{kWh} \\end{aligned}$$`,
            `Énergie électrique produite, avec un rendement de ${eta} %, soit ${nb(eta / 100, 2)} :$$\\begin{aligned} E &= ${fr(S, 1)} \\times ${fr(H, 1)} \\times 365 \\times ${fr(eta / 100, 2)} \\\\[8pt] E &= ${E}\\ \\text{kWh} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Expliquer une installation au client',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2016',
      enonce: 'Une commune fait poser des panneaux photovoltaïques sur un bâtiment neuf. La fiche technique du module indique un courant de court-circuit, une tension à vide et une puissance crête. L\'élu chargé du projet te pose quatre questions.<br/><br/><strong>1. Dans quelles conditions ces valeurs sont-elles mesurées ?<br/>2. Quel est l\'effet de l\'éclairement, puis de la température, sur le courant de court-circuit et sur la tension à vide ?<br/>3. Quelle est la différence entre une chaîne et un champ ?<br/>4. À quoi sert l\'onduleur ?</strong>',
      correction: [
        '<strong>1.</strong> Dans les conditions d\'essai normalisées : éclairement de 1 000 W/m², cellules à 25 °C et spectre solaire de référence, noté AM 1,5.',
        '<strong>2.</strong> L\'éclairement agit surtout sur le courant de court-circuit, qui augmente avec lui. La tension à vide change très peu.<br/><br/>La température agit surtout sur la tension à vide, qui baisse quand les cellules chauffent. Le courant de court-circuit change peu.',
        '<strong>3.</strong> Une chaîne est un groupe de modules reliés en série, pour obtenir la tension voulue. Un champ est l\'ensemble des chaînes reliées en parallèle, pour obtenir le courant voulu.',
        '<strong>4.</strong> L\'onduleur convertit le courant continu des modules en un courant alternatif de même tension et de même fréquence que le réseau.'
      ]
    },
    {
      titre: 'Les panneaux couvrent-ils la production d\'eau chaude ?',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2026',
      enonce: 'Un bâtiment est occupé 5 jours par semaine, 52 semaines par an. Sa production d\'eau chaude sanitaire demande une puissance électrique moyenne de 7,1 kW pendant 8 heures par jour d\'occupation.<br/><br/>Le projet prévoit 50 panneaux photovoltaïques de 1,9 m². Leur rendement moyen annuel est de 15 %. L\'ensoleillement moyen du site est de 3,6 kWh/m² par jour, toute l\'année.<br/><br/><strong>1. Quelle énergie électrique annuelle faut-il pour l\'eau chaude ?<br/>2. Quelle énergie les panneaux produisent-ils en un an ?<br/>3. La production annuelle couvre-t-elle ce besoin ? Le bâtiment est-il pour autant autonome à chaque instant ?</strong>',
      correction: [
        '<strong>1.</strong> Énergie nécessaire pour l\'eau chaude :$$\\begin{aligned} E_{\\text{ECS}} &= 7{,}1 \\times 8 \\times 5 \\times 52 \\\\[8pt] E_{\\text{ECS}} &= 14\\,768\\ \\text{kWh} \\end{aligned}$$',
        '<strong>2.</strong> Surface totale des panneaux :$$S = 50 \\times 1{,}9 = 95\\ \\text{m}^2$$Énergie électrique produite, tous les jours de l\'année :$$\\begin{aligned} E_{\\text{PV}} &= 95 \\times 3{,}6 \\times 365 \\times 0{,}15 \\\\[8pt] E_{\\text{PV}} &= 18\\,725\\ \\text{kWh} \\end{aligned}$$',
        '<strong>3.</strong> La production annuelle dépasse le besoin : 18 725 kWh contre 14 768 kWh. Sur l\'année, le besoin est couvert.<br/><br/>Le bâtiment n\'est pas autonome à chaque instant. Les panneaux produisent peu en hiver et rien la nuit, et leur production du week-end n\'est pas utilisée sur place sans stockage.'
      ]
    },
    {
      titre: 'Gain financier de l\'autoconsommation',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2026',
      enonce: 'Un immeuble de bureaux autoconsomme chaque année 59 700 kWh produits par ses panneaux photovoltaïques. Le surplus, 30 500 kWh, est vendu au réseau. L\'électricité achetée coûte 0,25 € par kWh et le surplus est racheté 0,1107 € par kWh.<br/><br/>Le gestionnaire veut comparer l\'intérêt de consommer et de vendre.<br/><br/><strong>1. Quelle part de la production est autoconsommée, et quelle part est vendue ?<br/>2. Quel est le gain annuel total ?<br/>3. Quelle part de ce gain vient de l\'autoconsommation ? Conclure.</strong>',
      correction: [
        '<strong>1.</strong> Production totale :$$59\\,700 + 30\\,500 = 90\\,200\\ \\text{kWh}$$Part autoconsommée :$$\\dfrac{59\\,700}{90\\,200} = 66{,}2\\ \\%$$Part vendue :$$\\dfrac{30\\,500}{90\\,200} = 33{,}8\\ \\%$$',
        '<strong>2.</strong> Économie grâce à l\'autoconsommation :$$59\\,700 \\times 0{,}25 = 14\\,925\\ \\text{euros}$$Vente du surplus :$$30\\,500 \\times 0{,}1107 = 3\\,376\\ \\text{euros}$$Gain total :$$14\\,925 + 3\\,376 = 18\\,301\\ \\text{euros}$$',
        '<strong>3.</strong> Part du gain due à l\'autoconsommation :$$\\dfrac{14\\,925}{18\\,301} = 81{,}6\\ \\%$$Deux tiers de l\'énergie apportent plus des quatre cinquièmes du gain. Un kilowattheure consommé sur place rapporte plus du double d\'un kilowattheure vendu : mieux vaut faire fonctionner les équipements quand le soleil brille.'
      ]
    }
  ],

  probleme: {
    context: 'Un couple veut installer 9 kWc de panneaux photovoltaïques sur sa maison. Le site reçoit 1 400 heures équivalentes par an et l\'installateur retient un ratio de performance de 0,78.<br/><br/>La maison consomme 6 500 kWh d\'électricité par an. L\'installateur estime que 30 % de la production sera consommée sur place. Le reste sera vendu 0,10 € par kWh, alors que l\'électricité achetée coûte 0,20 € par kWh. L\'installation coûte 15 000 €.',
    tasks: [
      'Calculer le productible annuel.',
      'Calculer l\'énergie autoconsommée et l\'énergie vendue.',
      'Calculer la part des besoins de la maison couverte par les panneaux.',
      'Calculer le gain annuel, puis le temps de retour sur investissement.',
      'Expliquer pourquoi l\'autoconsommation est limitée, et proposer deux moyens de l\'augmenter.'
    ],
    solutions: [
      'Productible annuel :$$\\begin{aligned} E &= 9 \\times 1\\,400 \\times 0{,}78 \\\\[8pt] E &= 9\\,828\\ \\text{kWh} \\end{aligned}$$',
      'Énergie autoconsommée :$$9\\,828 \\times 0{,}30 = 2\\,948\\ \\text{kWh}$$Énergie vendue :$$9\\,828 - 2\\,948 = 6\\,880\\ \\text{kWh}$$',
      'Taux de couverture :$$\\dfrac{2\\,948}{6\\,500} = 45\\ \\%$$',
      'Gain annuel :$$\\begin{aligned} G &= 2\\,948 \\times 0{,}20 + 6\\,880 \\times 0{,}10 \\\\[8pt] G &= 589{,}6 + 688 \\\\[8pt] G &= 1\\,278\\ \\text{euros} \\end{aligned}$$Temps de retour :$$\\dfrac{15\\,000}{1\\,278} = 11{,}7\\ \\text{ans}$$',
      'La production a lieu en journée, surtout en été. Une grande partie de la consommation a lieu le soir et en hiver.<br/><br/>On peut décaler des usages vers la journée (chauffe-eau, lave-linge, recharge d\'un véhicule) ou ajouter une batterie.'
    ],
    finalAnswer: 'L\'installation produit environ 9 830 kWh par an et couvre 45 % des besoins de la maison. Elle est amortie en près de 12 ans, sans compter l\'entretien ni le remplacement éventuel de l\'onduleur.'
  }
});
