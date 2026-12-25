/* =========================================================
   Spark Learning – data/fed-bts/si-bts-gestion-energie.js
   Génie climatique : bilan et efficacité énergétique d'une installation
   ========================================================= */

window.MODULES.push({
  id: 'si-bts-gestion-energie',
  level: 3,
  subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Bilan et efficacité énergétique d\'une installation',
  subtitle: 'Suivre les consommations, choisir des indicateurs et décider des actions d\'économie',
  keywords: [
    'Bilan énergétique',
    'Suivi des consommations',
    'Indicateur',
    'Signature énergétique',
    'Rendement global',
    'Temps de retour',
    'Autoconsommation'
  ],
  cours: {
    intro: 'Un technicien d\'exploitation suit vingt écoles d\'une même ville. L\'une d\'elles consomme 15 % de gaz de plus que l\'an dernier. Est-ce une dérive de la chaudière, ou simplement un hiver plus froid ?<br/><br/>Pour répondre, il lui faut des relevés, des indicateurs comparables et une méthode.',
    principe: '<strong>Compter.</strong> On ne pilote que ce que l\'on mesure. On relève les compteurs chaque mois et on classe les consommations par usage : chauffage, eau chaude, ventilation, éclairage.<br/><br/><strong>Comparer.</strong> Une consommation seule ne dit rien. On la rapporte à la surface pour comparer deux bâtiments. On la rapporte aux <strong>degrés jours unifiés (DJU)</strong>, qui mesurent la rigueur du climat, pour comparer deux hivers.<br/><br/><strong>Repérer les dérives.</strong> Si l\'on trace la consommation de chaque mois selon les DJU, les points se rangent près d\'une droite : c\'est la <strong>signature énergétique</strong>. Un point nettement au-dessus signale un problème.<br/><br/><strong>Agir.</strong> On commence par les réglages, qui ne coûtent presque rien : horaires, consignes, débits. On passe ensuite aux équipements, en regardant le rendement de toute la chaîne. Puis on chiffre l\'économie et le temps de retour.<br/><br/><strong>Vérifier.</strong> Après les travaux, on compare de nouveau, avec les mêmes indicateurs.',
    diagram: {
      title: 'Signature énergétique d\'un bâtiment',
      svg: `
        <svg viewBox="0 0 360 260" role="img" aria-labelledby="sge-t sge-d">
        <title id="sge-t">Signature énergétique d'un bâtiment chauffé</title>
        <desc id="sge-d">En abscisse les degrés jours du mois, en ordonnée la consommation du mois. Les points mensuels sont proches d'une droite croissante. La droite coupe l'axe vertical au-dessus de zéro : c'est la consommation qui ne dépend pas du climat. Un point, nettement au-dessus de la droite, signale une dérive.</desc>
        <path class="axe" d="M36 24V210H348"/>
        <path class="trait" d="M36 178L330 56"/>
        <path class="pointille" d="M36 178H200"/>
        <circle class="point" cx="52" cy="174" r="4.5"/><circle class="point" cx="84" cy="155" r="4.5"/><circle class="point" cx="130" cy="142" r="4.5"/><circle class="point" cx="176" cy="117" r="4.5"/><circle class="point" cx="262" cy="87" r="4.5"/><circle class="point" cx="304" cy="64" r="4.5"/>
        <path class="chaud" d="M214 58L224 68M224 58L214 68M219 72V98"/>
        <text class="texte" x="206" y="52" text-anchor="end">Mois en dérive</text>
        <text class="texte" x="262" y="122">Droite de</text>
        <text class="texte" x="262" y="139">référence</text>
        <text class="texte" x="92" y="198">Part indépendante du climat</text>
        <text class="texte-doux" x="44" y="22">Consommation du mois (kWh)</text>
        <text class="texte-doux" x="348" y="236" text-anchor="end">Degrés jours du mois (DJU)</text>
        </svg>`,
      caption: 'Chaque point est un mois. La croix, loin au-dessus de la droite, demande une recherche de cause.'
    },
    definitions: [
      { term: 'Énergie finale', def: 'Énergie livrée au bâtiment et comptée au compteur, en kWh.' },
      { term: 'Énergie primaire', def: 'Énergie prélevée dans la nature pour fournir l\'énergie finale. On l\'obtient en multipliant par un coefficient, fixé par la réglementation et différent selon l\'énergie.' },
      { term: 'Consommation surfacique', def: 'Consommation annuelle divisée par la surface, en kWh/m². Elle permet de comparer des bâtiments de même usage.' },
      { term: 'Degrés jours unifiés (DJU)', def: 'Somme, sur une période, des écarts entre une température de référence et la température extérieure moyenne du jour. Plus l\'hiver est froid, plus les DJU sont élevés.' },
      { term: 'Rendement global', def: 'Rapport entre l\'énergie utile à la fin d\'une chaîne et l\'énergie absorbée au début. Il est égal au produit des rendements.' },
      { term: 'Taux d\'autoconsommation', def: 'Part de la production photovoltaïque consommée sur place, en %.' },
      { term: 'Temps de retour', def: 'Durée au bout de laquelle les économies ont remboursé l\'investissement.' }
    ],
    formulas: [
      { tex: 'i = \\dfrac{E}{S}', legende: '$i$ : consommation surfacique (kWh/m² par an)<br/>$E$ : consommation annuelle (kWh)<br/>$S$ : surface (m²)' },
      { tex: 'E_{\\text{attendue}} = E_1 \\times \\dfrac{DJU_2}{DJU_1}', legende: '$E_{\\text{attendue}}$ : chauffage attendu l\'année 2, sans aucun changement (kWh)<br/>$E_1$ : chauffage de l\'année 1 (kWh)<br/>$DJU_1$, $DJU_2$ : degrés jours des deux années' },
      { tex: '\\eta_g = \\eta_1 \\times \\eta_2 \\times \\eta_3', legende: '$\\eta_g$ : rendement global de la chaîne<br/>$\\eta_1$, $\\eta_2$, $\\eta_3$ : rendements des étages, en valeur décimale' },
      { tex: 'TR = \\dfrac{I}{G}', legende: '$TR$ : temps de retour (ans)<br/>$I$ : investissement (€)<br/>$G$ : gain annuel (€ par an)' }
    ],
    method: {
      title: 'Du relevé à la décision',
      steps: [
        'Relever les consommations et les séparer par énergie et par usage.',
        'Calculer la consommation surfacique et la comparer à celle de bâtiments semblables.',
        'Corriger le chauffage avec les DJU avant de comparer deux années.',
        'Chercher la cause d\'un écart : horaires, consignes, rendement, fuite, changement d\'usage.',
        'Chiffrer chaque action : énergie économisée, gain annuel, temps de retour.',
        'Commencer par les réglages, puis vérifier le résultat avec les mêmes indicateurs.'
      ]
    },
    example: {
      statement: 'Une école a consommé 180 000 kWh de gaz pour le chauffage l\'an dernier, avec 2 000 DJU. Cette année, elle a consommé 189 000 kWh avec 2 200 DJU.<br/><br/>La consommation a augmenté de 5 %. L\'installation est-elle moins performante ?',
      steps: [
        'Consommation attendue cette année, sans changement :$$\\begin{aligned} E_{\\text{attendue}} &= 180000 \\times \\dfrac{2200}{2000} \\\\[8pt] E_{\\text{attendue}} &= 198000\\ \\text{kWh} \\end{aligned}$$',
        'Écart avec la consommation réelle :$$198000 - 189000 = 9000\\ \\text{kWh}$$',
        'Écart relatif :$$\\dfrac{9000}{198000} = 0{,}045 = 4{,}5\\ \\%$$'
      ],
      answer: 'Non. L\'hiver a été plus froid de 10 %. À climat égal, l\'école a économisé 9 000 kWh, soit 4,5 %.'
    },
    piege: '<strong>Comparer deux factures sans tenir compte du climat.</strong> Un hiver doux fait croire à une économie, un hiver froid cache un progrès. On corrige avec les DJU, et seulement la part qui dépend du climat : l\'eau chaude et l\'éclairage ne sont pas concernés.<br/><br/>Autre piège : faire la moyenne des rendements d\'une chaîne. Trois étages à 90 % donnent 73 %, pas 90 %.',
    recap: [
      'On mesure d\'abord, par énergie et par usage.',
      'La consommation surfacique compare des bâtiments, les DJU comparent des hivers.',
      'La signature énergétique fait apparaître une dérive : le mois concerné s\'écarte de la droite.',
      'Le rendement global est le produit des rendements de la chaîne.',
      'Les réglages passent avant les travaux, et chaque action se juge à son gain et à son temps de retour.'
    ]
  },
  quiz: [
    {
      q: 'Une école de 2 000 m² consomme 240 000 kWh par an, une autre de 3 000 m² consomme 300 000 kWh. Laquelle est la plus performante ?',
      options: [
        'La première, car elle consomme moins au total',
        'La seconde, avec 100 kWh/m² par an',
        'La première, avec 120 kWh/m² par an',
        'Les deux sont équivalentes à surface égale'
      ],
      answer: 1,
      correction: '$$\\dfrac{240000}{2000} = 120 \\qquad \\dfrac{300000}{3000} = 100$$À surface égale, la seconde consomme moins. Le total seul ne permet pas de comparer.'
    },
    {
      q: 'Un bâtiment a consommé 10 % de chauffage en moins, avec un hiver plus doux de 15 % en DJU. Que peut-on conclure ?',
      options: [
        'L\'installation est devenue plus efficace',
        'Les deux effets se compensent exactement',
        'Les DJU ne concernent que l\'eau chaude',
        'L\'installation a sans doute dérivé'
      ],
      answer: 3,
      correction: 'À fonctionnement égal, la baisse aurait dû être proche de 15 %. Le bâtiment a donc consommé plus que prévu : il faut chercher la cause.'
    },
    {
      q: 'Un variateur (96 %), un moteur (90 %) et un ventilateur (70 %) se suivent. Quel est le rendement global ?',
      options: ['60 %', '85 %', '70 %', '256 %'],
      answer: 0,
      correction: '$$\\eta_g = 0{,}96 \\times 0{,}90 \\times 0{,}70 = 0{,}60$$85 % est la moyenne des trois. Le rendement global est toujours plus faible que celui du moins bon étage.'
    },
    {
      q: 'Sur une signature énergétique, que représente la consommation lue pour un mois à 0 DJU ?',
      options: [
        'Les pertes de la chaudière à l\'arrêt',
        'La consommation du mois le plus froid',
        'La part qui ne dépend pas du climat',
        'L\'économie possible avec des travaux'
      ],
      answer: 2,
      correction: 'Sans besoin de chauffage, il reste l\'eau chaude, les auxiliaires et les pertes de distribution. Une valeur élevée invite à regarder ces usages.'
    },
    {
      q: 'Quelle action d\'économie faut-il étudier en premier dans un immeuble de bureaux ?',
      options: [
        'Arrêter la ventilation et réduire le chauffage la nuit',
        'Remplacer la chaudière par une pompe à chaleur',
        'Isoler la totalité des façades par l\'extérieur',
        'Poser des panneaux photovoltaïques en toiture'
      ],
      answer: 0,
      correction: 'Un réglage d\'horaires ne coûte presque rien et agit tout de suite. Les travaux lourds se dimensionnent ensuite, sur des besoins déjà réduits.'
    },
    {
      q: 'Une action coûte 6 000 € et économise 1 500 € par an, avec un entretien supplémentaire de 300 € par an. Quel est le temps de retour ?',
      options: ['4 ans', '3,3 ans', '5 ans', '20 ans'],
      answer: 2,
      correction: 'Le gain réel est de $1500 - 300 = 1200$ € par an :$$\\dfrac{6000}{1200} = 5\\ \\text{ans}$$Oublier l\'entretien donne 4 ans.'
    },
    {
      q: 'Le courant dans un câble est divisé par deux après une meilleure répartition des charges. Que deviennent ses pertes par effet Joule ?',
      options: [
        'Elles sont divisées par deux',
        'Elles sont divisées par quatre',
        'Elles ne changent pas',
        'Elles sont multipliées par deux'
      ],
      answer: 1,
      correction: 'Les pertes valent $R \\times I^2$ : elles suivent le carré du courant. Une moitié de courant donne un quart des pertes.'
    },
    {
      q: 'Une installation photovoltaïque produit 50 000 kWh par an, dont 40 000 sont consommés sur place. Le site consomme 200 000 kWh. Quel est le taux d\'autoconsommation ?',
      options: ['20 %', '25 %', '40 %', '80 %'],
      answer: 3,
      correction: 'On compare à la production :$$\\dfrac{40000}{50000} = 80\\ \\%$$20 % est la part de la consommation du site couverte par le soleil : c\'est un autre indicateur.'
    },
    {
      q: 'Pourquoi séparer les relevés par usage, avec des sous-compteurs ?',
      options: [
        'Pour réduire l\'abonnement du bâtiment',
        'Pour savoir où agir en premier',
        'Pour supprimer le compteur général',
        'Pour corriger l\'effet du climat'
      ],
      answer: 1,
      correction: 'Un total ne dit pas quel équipement consomme trop. Le compteur ne fait pas d\'économie par lui-même : il montre où chercher.'
    }
  ],
  exercices: [
    {
      titre: 'Économie corrigée du climat',
      source: null,
      generate(){
        const cas = pick([
          { t: 'd\'un gymnase', a: 'le réglage des horaires de chauffage', e: [90, 180] },
          { t: 'd\'une mairie', a: 'l\'équilibrage des radiateurs', e: [120, 260] },
          { t: 'd\'un collège', a: 'le remplacement des robinets de radiateurs', e: [350, 700] }
        ]);
        let E1, d1, d2, Ea, E2, G;
        do {
          E1 = 1000 * rand(cas.e[0], cas.e[1]); d1 = 10 * rand(180, 240); d2 = 10 * rand(180, 240);
          Ea = Math.round(E1 * d2 / d1); E2 = 1000 * Math.round(Ea * randFloat(0.82, 0.93, 2) / 1000); G = Ea - E2;
        } while (Math.abs(d1 - d2) < 100 || Math.abs((E1 - E2) - G) < 0.15 * G || Math.abs(E1 - E2 * d1 / d2 - G) < 0.03 * G);
        return {
          statement: `L'exploitant ${cas.t} veut vérifier l'effet d'une action : ${cas.a}. L'année d'avant, le chauffage avait consommé ${nb(E1)} kWh, avec ${nb(d1)} DJU. L'année d'après, il a consommé ${nb(E2)} kWh, avec ${nb(d2)} DJU.<br/><br/>Il calcule d'abord ce que le bâtiment aurait consommé sans cette action, avec le climat de la seconde année.<br/><br/><strong>Quelle énergie l'action a-t-elle économisée la seconde année, en kWh ?</strong>`,
          answer: G, tolerance: Math.max(2, 0.01 * G), unit: 'kWh',
          pieges: [E1 - E2, E1 - E2 * d1 / d2, Math.round(E1 * d1 / d2) - E2],
          hint: 'La consommation de chauffage est proportionnelle aux DJU. Ramène la première année au climat de la seconde, puis compare.',
          solution: [
            `Consommation attendue sans l'action :$$\\begin{aligned} E_{\\text{attendue}} &= E_1 \\times \\dfrac{DJU_2}{DJU_1} \\\\[8pt] E_{\\text{attendue}} &= ${E1} \\times \\dfrac{${d2}}{${d1}} \\\\[8pt] E_{\\text{attendue}} &= ${Ea}\\ \\text{kWh} \\end{aligned}$$`,
            `Énergie économisée :$$${Ea} - ${E2} = ${G}\\ \\text{kWh}$$`,
            `La différence entre les deux relevés, sans correction, serait trompeuse : les deux hivers n'ont pas été aussi froids.`
          ]
        };
      }
    },
    {
      titre: 'Consommation surfacique toutes énergies',
      source: null,
      generate(){
        const cas = pick([
          { t: 'd\'une bibliothèque', s: [9, 25], g: [60, 100], e: [25, 45] },
          { t: 'd\'un hôtel', s: [20, 60], g: [90, 150], e: [60, 110] },
          { t: 'd\'un lycée', s: [80, 150], g: [70, 110], e: [15, 30] }
        ]);
        const S = 100 * rand(cas.s[0], cas.s[1]);
        const g = 100 * Math.round(S * rand(cas.g[0], cas.g[1]) / 100), e = 100 * Math.round(S * rand(cas.e[0], cas.e[1]) / 100);
        const p = pick([5, 10, 15]), a = Math.round(e * p / 100);
        const i = parseFloat(((g + e + a) / S).toFixed(1));
        return {
          statement: `Le gestionnaire ${cas.t} de ${nb(S)} m² dresse le bilan de l'année. Les factures indiquent ${nb(g)} kWh de gaz et ${nb(e)} kWh d'électricité achetée. Les panneaux solaires ont fourni en plus ${nb(a)} kWh, consommés sur place et absents des factures.<br/><br/>Il veut comparer les besoins réels du bâtiment à ceux d'autres sites, en énergie finale.<br/><br/><strong>Quelle est la consommation surfacique totale, en kWh/m² par an, arrondie au dixième ?</strong>`,
          answer: i, tolerance: 0.2, unit: 'kWh/m²',
          pieges: [(g + e) / S, g / S, (g + e - a) / S],
          hint: 'L\'énergie solaire consommée sur place a bien servi au bâtiment. Additionne toutes les énergies, puis divise par la surface.',
          solution: [
            `Énergie totale consommée :$$\\begin{aligned} E &= ${g} + ${e} + ${a} \\\\[4pt] E &= ${g + e + a}\\ \\text{kWh} \\end{aligned}$$`,
            `Consommation surfacique :$$\\begin{aligned} i &= \\dfrac{${g + e + a}}{${S}} \\\\[8pt] i &= ${fr(i, 1)}\\ \\text{kWh/m²} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Rendement d\'une chaîne de ventilation',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Dans une piscine', p: [25, 60] },
          { t: 'Dans un atelier de peinture', p: [40, 110] },
          { t: 'Dans un petit cinéma', p: [8, 25] }
        ]);
        const Pu = rand(cas.p[0], cas.p[1]) / 10, a = rand(94, 97), b = rand(82, 92), c = rand(58, 74);
        const eg = parseFloat((a * b * c / 1e6).toFixed(3));
        const Pa = parseFloat((Pu / eg).toFixed(2));
        return {
          statement: `${cas.t}, l'air soufflé par la CTA reçoit une puissance utile de ${nb(Pu, 1)} kW. L'électricité passe d'abord par un variateur (rendement ${a} %), puis par le moteur (${b} %) et enfin par le ventilateur (${c} %).<br/><br/>Le technicien veut savoir quelle puissance il devrait lire au compteur électrique.<br/><br/><strong>Quelle puissance électrique la chaîne absorbe-t-elle, en kW, arrondie au centième ? Arrondis le rendement global au millième.</strong>`,
          answer: Pa, tolerance: Math.max(0.02, 0.01 * Pa), unit: 'kW',
          pieges: [Pu * eg, Pu / ((a + b + c) / 300), Pu / (c / 100)],
          hint: 'Le rendement global est le produit des trois rendements. La puissance absorbée est plus grande que la puissance utile.',
          solution: [
            `Rendement global :$$\\begin{aligned} \\eta_g &= ${fr(a / 100, 2)} \\times ${fr(b / 100, 2)} \\times ${fr(c / 100, 2)} \\\\[4pt] \\eta_g &= ${fr(eg, 3)} \\end{aligned}$$`,
            `Puissance absorbée :$$\\begin{aligned} P_a &= \\dfrac{P_u}{\\eta_g} = \\dfrac{${fr(Pu, 1)}}{${fr(eg, 3)}} \\\\[8pt] P_a &= ${fr(Pa, 2)}\\ \\text{kW} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Temps de retour d\'une action',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Le syndic d\'un immeuble', a: 'calorifuger les tuyauteries de la chaufferie', e: [18, 45], i: [3, 6] },
          { t: 'Le directeur d\'un supermarché', a: 'fermer les vitrines froides avec des portes', e: [60, 140], i: [4, 8] },
          { t: 'Le responsable d\'une salle de spectacle', a: 'récupérer la chaleur de l\'air extrait', e: [30, 70], i: [6, 10] }
        ]);
        const E = 1000 * rand(cas.e[0], cas.e[1]), c = rand(9, 18), m = 50 * rand(3, 10);
        const eco = E * c / 100, G = eco - m, I = 100 * Math.round(G * randFloat(cas.i[0], cas.i[1], 1) / 100);
        const t = parseFloat((I / G).toFixed(1));
        return {
          statement: `${cas.t} envisage de ${cas.a}. Les travaux coûtent ${nb(I)} € et permettraient d'économiser ${nb(E)} kWh par an. L'énergie est payée ${nb(c / 100, 2)} € par kWh. L'installation demanderait ${m} € d'entretien supplémentaire par an.<br/><br/>On suppose que le prix de l'énergie reste constant.<br/><br/><strong>Quel est le temps de retour, en années, arrondi au dixième ?</strong>`,
          answer: t, tolerance: 0.1, unit: 'ans',
          pieges: [I / eco, I / (eco + m), G / I].filter(x => Math.abs(x - t) > 0.12),
          hint: 'Calcule l\'économie annuelle en euros, puis retire l\'entretien. Divise l\'investissement par ce gain.',
          solution: [
            `Économie annuelle d'énergie, en euros :$$${E} \\times ${fr(c / 100, 2)} = ${fr(eco)}\\ \\text{€}$$`,
            `Gain annuel après entretien :$$${fr(eco)} - ${m} = ${fr(G)}\\ \\text{€}$$`,
            `Temps de retour :$$\\begin{aligned} TR &= \\dfrac{I}{G} = \\dfrac{${I}}{${fr(G)}} \\\\[8pt] TR &= ${fr(t, 1)}\\ \\text{ans} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Comparer deux groupes froids',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2020',
      enonce: 'Un immeuble de bureaux a besoin en moyenne de 150 kW de froid, 12 heures par jour, pendant 180 jours. Le groupe prévu a une efficacité saisonnière de 4,1 : il fournit 4,1 kWh de froid pour 1 kWh d\'électricité. L\'électricité coûte 0,15 € par kWh.<br/><br/>Son prix est de 151 500 €, avec une remise de 5 %. Un modèle concurrent coûte 149 500 €, sans remise, et ferait économiser 445 € par an sur la facture.<br/><br/><strong>1. Calcule la consommation électrique annuelle du groupe prévu et son coût.<br/>2. Calcule le surcoût du modèle concurrent et son temps de retour.<br/>3. Le client accepte 10 ans au maximum. Que lui conseilles-tu ?</strong>',
      correction: [
        '<strong>1.</strong> Énergie de froid produite :$$150 \\times 180 \\times 12 = 324000\\ \\text{kWh}$$Électricité consommée :$$\\dfrac{324000}{4{,}1} = 79024\\ \\text{kWh}$$Coût annuel :$$79024 \\times 0{,}15 = 11854\\ \\text{€}$$',
        '<strong>2.</strong> Prix du groupe prévu, avec la remise :$$151500 \\times 0{,}95 = 143925\\ \\text{€}$$Surcoût du concurrent :$$149500 - 143925 = 5575\\ \\text{€}$$Temps de retour :$$\\dfrac{5575}{445} = 12{,}5\\ \\text{ans}$$',
        '<strong>3.</strong> Garder le groupe prévu : 12,5 ans dépassent la limite de 10 ans. L\'économie de 445 € ne représente que 4 % environ de la facture annuelle.'
      ]
    },
    {
      titre: 'Changer l\'appoint d\'une production solaire',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2021',
      enonce: 'Un site produit son eau chaude avec des capteurs solaires et un appoint électrique. De novembre à mars, on envisage de remplacer cet appoint par la chaudière bois, qui fonctionne déjà pour le chauffage.<br/><br/>Pendant ces cinq mois, les besoins et la production solaire sont, en kWh :<br/>• novembre : 1 854 et 590 ;<br/>• décembre : 2 338 et 240 ;<br/>• janvier : 3 261 et 690 ;<br/>• février : 2 046 et 450 ;<br/>• mars : 1 726 et 920.<br/><br/>Le kWh coûte 0,08 € à l\'électricité et 0,024 € au bois. La modification coûte 3 000 €.<br/><br/><strong>1. Quelle énergie l\'appoint doit-il fournir de novembre à mars ?<br/>2. Quel est le gain annuel ?<br/>3. Calcule le temps de retour et cite une raison qui pourrait l\'allonger.</strong>',
      correction: [
        '<strong>1.</strong> Besoins des cinq mois :$$1854 + 2338 + 3261 + 2046 + 1726 = 11225$$Production solaire :$$590 + 240 + 690 + 450 + 920 = 2890$$Énergie d\'appoint :$$11225 - 2890 = 8335\\ \\text{kWh}$$',
        '<strong>2.</strong> Gain sur chaque kWh :$$0{,}08 - 0{,}024 = 0{,}056\\ \\text{€}$$Gain annuel :$$8335 \\times 0{,}056 = 467\\ \\text{€}$$',
        '<strong>3.</strong> $$\\dfrac{3000}{467} = 6{,}4\\ \\text{ans}$$La modification est intéressante si l\'installation doit durer bien plus longtemps. Le temps de retour réel sera plus long à cause du rendement de la chaudière bois et de l\'électricité du circulateur ajouté.'
      ]
    },
    {
      titre: 'Autoconsommation photovoltaïque d\'un grand site',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2021',
      enonce: 'Sur une année, un site consomme 2 237 444 kWh d\'électricité. Ses panneaux photovoltaïques produisent 745 719 kWh, dont 598 496 kWh sont consommés sur place. Le reste est vendu.<br/><br/>Le bâtiment a une surface de 28 000 m². Sa consommation était de 150,8 kWh d\'énergie primaire par m² et par an avant les panneaux. Dans cette étude, 1 kWh d\'électricité vaut 2,58 kWh d\'énergie primaire. L\'objectif est de descendre à 90 kWh/m² ou moins.<br/><br/><strong>1. Calcule le taux d\'autoconsommation et la part de la consommation du site couverte par le soleil.<br/>2. Calcule la baisse de consommation en énergie primaire, par m².<br/>3. L\'objectif est-il atteint ?</strong>',
      correction: [
        '<strong>1.</strong> Taux d\'autoconsommation :$$\\dfrac{598496}{745719} = 0{,}803 = 80{,}3\\ \\%$$Part de la consommation couverte :$$\\dfrac{598496}{2237444} = 0{,}267 = 26{,}7\\ \\%$$',
        '<strong>2.</strong> Énergie primaire économisée :$$598496 \\times 2{,}58 = 1544120\\ \\text{kWh}$$Par mètre carré :$$\\dfrac{1544120}{28000} = 55{,}1\\ \\text{kWh/m²}$$',
        '<strong>3.</strong> Nouvelle consommation :$$150{,}8 - 55{,}1 = 95{,}7\\ \\text{kWh/m²}$$L\'objectif de 90 kWh/m² n\'est pas atteint, mais il ne manque que 5,7 kWh/m². D\'autres actions, comme la réduction de l\'éclairage ou de la ventilation la nuit, peuvent combler cet écart.'
      ]
    }
  ],
  probleme: {
    context: 'Une école de 2 500 m² a consommé 260 000 kWh de gaz pour le chauffage et 60 000 kWh d\'électricité l\'an dernier, avec 2 100 DJU. Les écoles semblables de la ville consomment en moyenne 105 kWh/m² par an, toutes énergies.<br/><br/>Le gaz coûte 0,10 € par kWh et l\'électricité 0,18 € par kWh. Deux actions sont proposées. Action A : régler les horaires de chauffage, pour 600 €, avec 12 % de gaz économisé. Action B : remplacer l\'éclairage, pour 14 000 €, avec 15 000 kWh d\'électricité économisés par an.',
    tasks: [
      'Calculer la consommation surfacique de l\'école et la comparer à la moyenne.',
      'Calculer le gain annuel et le temps de retour de l\'action A.',
      'Calculer le gain annuel et le temps de retour de l\'action B.',
      'L\'action A est réalisée. L\'année suivante, le chauffage consomme 220 000 kWh avec 1 950 DJU. L\'économie annoncée de 12 % est-elle atteinte ?',
      'Proposer un ordre pour les actions et un moyen de vérifier la seconde.'
    ],
    solutions: [
      '$$\\dfrac{260000 + 60000}{2500} = 128\\ \\text{kWh/m²}$$L\'école dépasse la moyenne de 23 kWh/m², soit 22 %.',
      'Énergie économisée :$$260000 \\times 0{,}12 = 31200\\ \\text{kWh}$$Gain annuel :$$31200 \\times 0{,}10 = 3120\\ \\text{€}$$Temps de retour :$$\\dfrac{600}{3120} = 0{,}19\\ \\text{an}$$Cela représente un peu plus de deux mois.',
      'Gain annuel :$$15000 \\times 0{,}18 = 2700\\ \\text{€}$$Temps de retour :$$\\dfrac{14000}{2700} = 5{,}2\\ \\text{ans}$$',
      'Consommation attendue sans l\'action :$$260000 \\times \\dfrac{1950}{2100} = 241429\\ \\text{kWh}$$Économie réelle :$$\\dfrac{241429 - 220000}{241429} = 0{,}089 = 8{,}9\\ \\%$$L\'économie existe, mais elle n\'atteint pas les 12 % annoncés. Il faut contrôler les horaires et les consignes réellement appliqués.',
      'L\'action A d\'abord : elle est remboursée en quelques mois. L\'action B ensuite. Pour la vérifier, on pose un sous-compteur sur l\'éclairage et on compare les relevés avant et après, à durée d\'occupation égale.'
    ],
    finalAnswer: 'L\'école consomme 128 kWh/m², soit 22 % de plus que la moyenne. Le réglage des horaires est remboursé en deux mois environ, l\'éclairage en 5,2 ans. Après correction du climat, le réglage a économisé 8,9 % au lieu de 12 % : il reste une marge à trouver.'
  }
});
