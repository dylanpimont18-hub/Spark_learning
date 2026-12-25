/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b9-comptage-energies.js
   Génie climatique : comptage des énergies
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b9-comptage-energies',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Comptage des énergies',
  subtitle: 'Compteurs électriques, compteurs d\'énergie thermique et suivi',
  keywords: ['Comptage', 'Compteur d\'énergie thermique', 'Sous-comptage', 'Transformateur de courant', 'Coefficient multiplicateur', 'Impulsion'],

  cours: {
    intro: 'Le gestionnaire d\'un immeuble de bureaux reçoit une facture d\'énergie en forte hausse. Est-ce le chauffage, la ventilation ou l\'éclairage ?<br/><br/>Avec un seul compteur général, impossible de répondre. Le technicien propose d\'installer des compteurs par usage. Il doit ensuite savoir les lire sans erreur.',
    principe: 'Un compteur additionne l\'énergie qui passe et affiche un <strong>index</strong>. La consommation d\'une période est la différence entre deux index.<br/><br/><strong>Électricité.</strong> Quand le courant est trop fort pour traverser le compteur, on utilise un <strong>transformateur de courant</strong> (TC). Il donne au compteur un courant plus faible, dans un rapport connu. L\'énergie lue doit alors être multipliée par ce rapport, sauf si le compteur est déjà réglé pour le faire.<br/><br/><strong>Chaleur et froid.</strong> Un compteur d\'énergie thermique mesure le débit d\'eau et deux températures, au départ et au retour. Son <strong>intégrateur</strong> calcule l\'énergie : un grand débit sans écart de température ne transporte pas de chaleur utile.<br/><br/><strong>Gaz.</strong> Le compteur mesure un volume. Un coefficient de conversion, indiqué sur la facture, transforme les mètres cubes en kilowattheures.<br/><br/>Un compteur <strong>communicant</strong> envoie ses index à distance, par impulsions, par bus ou par radio. On peut alors suivre les consommations heure par heure et repérer une dérive.',
    diagram: {
      title: 'Un compteur d\'énergie thermique',
      svg: `
        <svg viewBox="0 0 360 232" role="img" aria-labelledby="ce-t ce-d">
          <title id="ce-t">Emplacement des éléments d'un compteur d'énergie thermique</title>
          <desc id="ce-d">Entre la production et les émetteurs, une sonde de température est placée sur le départ et une autre sur le retour. Un débitmètre est placé sur le retour. Ces trois mesures arrivent à l'intégrateur, qui calcule l'énergie.</desc>
          <path class="trait-doux" d="M12 58H84V206H12ZM276 58H348V206H276Z"/>
          <text class="texte" x="48" y="136" font-size="13" text-anchor="middle">Production</text>
          <text class="texte" x="312" y="136" font-size="13" text-anchor="middle">Émetteurs</text>
          <path class="chaud" d="M84 82H274M267 77.500L275 82L267 86.500"/>
          <path class="froid" d="M276 184H86M93 179.500L85 184L93 188.500"/>
          <text class="texte" x="100" y="74" font-size="13">Départ</text>
          <text class="texte" x="226" y="204" font-size="13">Retour</text>
          <path class="trait" d="M140 114H220V152H140Z"/>
          <text class="texte" x="180" y="137" font-size="13" text-anchor="middle">Intégrateur</text>
          <circle class="point" cx="180" cy="82" r="5"/>
          <path class="pointille" d="M180 88V113"/>
          <text class="accent" x="196" y="102" font-size="13">θ départ</text>
          <circle class="point" cx="206" cy="184" r="5"/>
          <path class="pointille" d="M206 178V153"/>
          <text class="accent" x="214" y="172" font-size="13">θ retour</text>
          <circle class="point" cx="152" cy="184" r="11"/>
          <path class="trait" d="M146 190L158 178"/>
          <path class="pointille" d="M152 172V153"/>
          <text class="accent" x="102" y="172" font-size="13">Débit</text>
          <text class="texte-doux" x="152" y="216" font-size="13" text-anchor="middle">Débitmètre</text>
          <text class="texte" x="180" y="32" font-size="13" text-anchor="middle">Énergie = 1,163 × volume × écart θ</text>
        </svg>`,
      caption: 'L\'intégrateur reçoit deux températures et un débit, puis additionne l\'énergie fournie aux émetteurs.'
    },
    definitions: [
      { term: 'Index', def: 'Valeur affichée par le compteur. Elle augmente depuis la mise en service. Seule la différence entre deux index donne une consommation.' },
      { term: 'Sous-comptage', def: 'Compteurs placés après le compteur général, pour mesurer un usage (chauffage, éclairage), une zone ou un occupant. On les appelle aussi compteurs divisionnaires.' },
      { term: 'Transformateur de courant (TC)', def: 'Appareil placé autour d\'un conducteur, qui fournit au compteur un courant réduit. Un TC « 200/5 A » délivre 5 A quand 200 A passent dans le conducteur. Le circuit qui le relie au compteur ne doit jamais être ouvert sous tension.' },
      { term: 'Coefficient multiplicateur $K$', def: 'Nombre par lequel il faut multiplier l\'énergie lue. Avec un TC et un compteur non réglé, il est égal au rapport du TC.' },
      { term: 'Compteur d\'énergie thermique', def: 'Ensemble formé d\'un débitmètre, de deux sondes de température et d\'un intégrateur. Il mesure l\'énergie de chauffage ou de refroidissement transportée par l\'eau.' },
      { term: 'Poids d\'impulsion', def: 'Quantité mesurée entre deux impulsions, par exemple 10 L ou 1 kWh. L\'automate compte les impulsions et multiplie par cette valeur.' }
    ],
    formulas: [
      { tex: 'E = (\\text{Index}_2 - \\text{Index}_1) \\times K', legende: '$E$ : énergie consommée entre deux relevés (kWh)<br/>$K$ : coefficient multiplicateur (sans unité, égal à 1 sans TC)' },
      { tex: 'K = \\dfrac{I_{\\text{primaire}}}{I_{\\text{secondaire}}}', legende: '$I_{\\text{primaire}}$ : courant du conducteur mesuré (A)<br/>$I_{\\text{secondaire}}$ : courant envoyé au compteur (A)' },
      { tex: 'E = 1{,}163 \\times V \\times (\\theta_{\\text{dép}} - \\theta_{\\text{ret}})', legende: '$E$ : énergie thermique fournie (kWh)<br/>$V$ : volume d\'eau passé pendant la période (m³)<br/>$\\theta_{\\text{dép}}$, $\\theta_{\\text{ret}}$ : températures de départ et de retour (°C)<br/>1,163 : énergie, en kWh, pour chauffer 1 m³ d\'eau de 1 °C' }
    ],
    method: {
      title: 'Exploiter un relevé de compteurs',
      steps: [
        'Relever les deux index, la date et l\'unité de chaque compteur.',
        'Calculer la différence des index.',
        'Chercher le coefficient : rapport du TC, poids d\'impulsion ou conversion du gaz. Vérifier que le compteur ne l\'applique pas déjà.',
        'Calculer l\'énergie en kWh.',
        'Contrôler la cohérence : la somme des sous-compteurs ne doit pas dépasser le compteur général, et la puissance moyenne doit être réaliste.'
      ]
    },
    example: {
      statement: 'Le compteur électrique d\'une chaufferie est relié à des transformateurs de courant 100/5 A. Il n\'applique pas leur rapport. Son index passe de 1 250 à 1 780 kWh en 30 jours.<br/><br/>Calculer l\'énergie consommée et vérifier que le résultat est réaliste.',
      steps: [
        'Différence des index :$$1\\,780 - 1\\,250 = 530\\ \\text{kWh}$$',
        'Coefficient multiplicateur :$$K = \\dfrac{100}{5} = 20$$',
        'Énergie consommée :$$E = 530 \\times 20 = 10\\,600\\ \\text{kWh}$$',
        'Puissance moyenne sur 30 jours :$$\\dfrac{10\\,600}{30 \\times 24} = 14{,}7\\ \\text{kW}$$'
      ],
      answer: 'La chaufferie a consommé 10 600 kWh, soit 14,7 kW en moyenne. C\'est possible avec des TC de 100 A en triphasé, qui correspondent à environ 69 kVA.'
    },
    piege: '<strong>Oublier le coefficient, ou l\'appliquer deux fois.</strong> Dans l\'exemple, l\'oubli donnerait 530 kWh, soit 20 fois moins que la réalité.<br/><br/>Beaucoup de compteurs récents sont réglés avec le rapport du TC : ils affichent déjà l\'énergie réelle. Il faut lire la notice ou le réglage, puis contrôler le résultat avec la puissance moyenne.',
    recap: [
      'Une consommation est toujours une différence entre deux index.',
      'Avec un transformateur de courant, il faut multiplier par son rapport, sauf si le compteur le fait déjà.',
      'Un compteur d\'énergie thermique associe un débitmètre, deux sondes de température et un intégrateur.',
      'Un compteur de gaz mesure un volume, qu\'il faut convertir en kilowattheures.',
      'Le sous-comptage permet de repérer l\'usage qui dérive. La somme des sous-compteurs ne peut pas dépasser le compteur général.'
    ]
  },

  quiz: [
    {
      q: 'Un compteur est relié à des TC 300/5 A et n\'applique pas leur rapport. Son index augmente de 100 kWh. Quelle est l\'énergie consommée ?',
      options: ['100 kWh', '500 kWh', '6 000 kWh', '30 000 kWh'],
      answer: 2,
      correction: 'Le rapport du TC est de 300 divisé par 5, soit 60 :$$E = 100 \\times 60 = 6\\,000\\ \\text{kWh}$$La valeur 30 000 kWh multiplie par 300 et oublie le courant de 5 A au secondaire.'
    },
    {
      q: 'Quelles mesures faut-il pour connaître l\'énergie fournie par un circuit de chauffage ?',
      options: [
        'Un débit et deux températures',
        'Un débit et une seule température',
        'Deux pressions et un débit',
        'Deux températures et une pression'
      ],
      answer: 0,
      correction: 'L\'énergie dépend du volume d\'eau et de l\'écart entre le départ et le retour. Avec une seule température, on ne sait pas combien de chaleur l\'eau a laissé dans les émetteurs.'
    },
    {
      q: 'Dans un circuit de chauffage, 50 m³ d\'eau circulent avec un départ à 60 °C et un retour à 40 °C. Quelle énergie est fournie ?',
      options: ['1 000 kWh', '3 489 kWh', '4 186 kWh', '1 163 kWh'],
      answer: 3,
      correction: '$$\\begin{aligned} E &= 1{,}163 \\times 50 \\times (60 - 40) \\\\[8pt] E &= 1\\,163\\ \\text{kWh} \\end{aligned}$$La valeur 3 489 kWh utilise la température de départ au lieu de l\'écart. La valeur 1 000 kWh oublie le coefficient 1,163.'
    },
    {
      q: 'Un compteur d\'eau envoie une impulsion tous les 10 litres. L\'automate a compté 2 500 impulsions. Quel volume est passé ?',
      options: ['250 m³', '25 m³', '2,5 m³', '0,25 m³'],
      answer: 1,
      correction: 'Volume : 2 500 impulsions de 10 L, soit 25 000 L. Il faut 1 000 L pour faire 1 m³, donc 25 m³. Les autres valeurs viennent d\'une erreur de conversion.'
    },
    {
      q: 'La somme des sous-compteurs est plus petite que le compteur général, de 8 %. Comment l\'interpréter ?',
      options: [
        'Certains usages n\'ont pas de sous-compteur',
        'Le compteur général compte forcément trop',
        'Les sous-compteurs comptent forcément trop',
        'Les transformateurs de courant sont inutiles'
      ],
      answer: 0,
      correction: 'Un écart dans ce sens est normal si tous les usages ne sont pas comptés séparément. L\'écart inverse serait une anomalie : des compteurs placés après le général ne peuvent pas mesurer plus que lui.'
    },
    {
      q: 'Un compteur de gaz indique 200 m³ de plus. La facture donne un coefficient de 11,2 kWh/m³. Quelle énergie a été livrée ?',
      options: ['200 kWh', '17,9 kWh', '2 240 kWh', '22 400 kWh'],
      answer: 2,
      correction: 'On multiplie le volume par le coefficient :$$200 \\times 11{,}2 = 2\\,240\\ \\text{kWh}$$La valeur 17,9 kWh vient d\'une division. Le coefficient dépend de la composition du gaz et de sa pression : on le lit sur la facture.'
    },
    {
      q: 'Une pompe à chaleur réversible chauffe en hiver et refroidit en été. Que doit savoir faire son compteur d\'énergie thermique ?',
      options: [
        'Mesurer la température de l\'air extérieur',
        'Compter séparément le chaud et le froid',
        'Arrêter la pompe quand la saison change',
        'Multiplier l\'énergie froide par le rapport du TC'
      ],
      answer: 1,
      correction: 'En été, le retour est plus chaud que le départ : l\'écart change de signe. Le compteur doit ranger cette énergie dans un index « froid », sinon elle serait ignorée ou retirée de l\'énergie de chauffage.'
    },
    {
      q: 'Quel est l\'intérêt principal d\'un compteur communicant pour l\'exploitant ?',
      options: [
        'Il réduit à lui seul la consommation',
        'Il fonctionne sans aucun réglage',
        'Il remplace les transformateurs de courant',
        'Il permet un suivi régulier à distance'
      ],
      answer: 3,
      correction: 'Les index arrivent automatiquement : on peut tracer une courbe et voir, par exemple, une ventilation restée en marche la nuit. Le compteur informe. Les économies viennent des actions décidées ensuite.'
    }
  ],

  exercices: [
    {
      titre: 'Lire un compteur avec transformateurs de courant',
      source: null,
      generate() {
        const c = pick([
          { t: 'la chaufferie d\'une résidence', tc: [100, 150], d: [120, 400] },
          { t: 'l\'atelier d\'une imprimerie', tc: [200, 250], d: [200, 500] },
          { t: 'la production de froid d\'un supermarché', tc: [300, 400], d: [250, 500] }
        ]);
        const tc = pick(c.tc), K = tc / 5, a = rand(1200, 8500), d = rand(c.d[0], c.d[1]), E = d * K;
        return {
          statement: `Au début du mois, le compteur électrique qui alimente ${c.t} affichait ${nb(a)} kWh. À la fin du mois, il affiche ${nb(a + d)} kWh. Il est relié à des transformateurs de courant ${tc}/5 A et sa notice précise qu'il n'applique pas leur rapport.<br/><br/>Le gestionnaire veut comparer cette consommation avec celle de l'an dernier.<br/><br/><strong>Quelle énergie a réellement été consommée pendant le mois, en kWh ?</strong>`,
          answer: E, tolerance: 0.004 * E, unit: 'kWh',
          pieges: [d, d * tc, d * 5, (a + d) * K],
          hint: 'Calcule d\'abord ce que le compteur a ajouté pendant le mois. Cherche ensuite combien de fois le transformateur réduit le courant.',
          solution: [
            `Différence des index :$$${a + d} - ${a} = ${d}\\ \\text{kWh}$$`,
            `Coefficient multiplicateur :$$K = \\dfrac{${tc}}{5} = ${K}$$`,
            `Énergie consommée :$$E = ${d} \\times ${K} = ${E}\\ \\text{kWh}$$`
          ]
        };
      }
    },
    {
      titre: 'Vérifier un compteur d\'énergie thermique',
      source: null,
      generate() {
        const c = pick([
          { t: 'le circuit de radiateurs d\'un collège', V: [300, 900], a: [60, 70], e: [12, 20], j: 'une semaine' },
          { t: 'le plancher chauffant d\'une crèche', V: [80, 250], a: [32, 38], e: [4, 7], j: 'une semaine' },
          { t: 'la sous-station d\'un immeuble raccordé à un réseau de chaleur', V: [400, 1200], a: [75, 90], e: [25, 35], j: 'un mois' }
        ]);
        const V = 10 * rand(c.V[0] / 10, c.V[1] / 10), a = rand(c.a[0], c.a[1]), e = rand(c.e[0], c.e[1]);
        const E = Math.round(1.163 * V * e);
        return {
          statement: `Un compteur d'énergie thermique est installé sur ${c.t}. Pour contrôler son affichage, Lina relève les valeurs enregistrées pendant ${c.j} : ${nb(V)} m³ d'eau ont circulé, avec une température moyenne de ${a} °C au départ et de ${a - e} °C au retour.<br/><br/>Elle sait qu'il faut 1,163 kWh pour chauffer 1 m³ d'eau de 1 °C.<br/><br/><strong>Quelle énergie le compteur doit-il avoir ajoutée, en kWh, arrondie à l'unité ?</strong>`,
          answer: E, tolerance: Math.max(1, 0.005 * E), unit: 'kWh',
          pieges: [V * e, 1.163 * V * a, 4.186 * V * e],
          hint: 'L\'énergie dépend de l\'écart entre le départ et le retour, et non de la température de départ seule.',
          solution: [
            `Écart de température :$$${a} - ${a - e} = ${e}\\ \\text{°C}$$`,
            `Énergie fournie :$$\\begin{aligned} E &= 1{,}163 \\times V \\times (\\theta_{\\text{dép}} - \\theta_{\\text{ret}}) \\\\[8pt] E &= 1{,}163 \\times ${V} \\times ${e} \\\\[8pt] E &= ${E}\\ \\text{kWh} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Un compteur sur un réseau réversible',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'Un lycée est chauffé en hiver et rafraîchi en été par une pompe à chaleur réversible. Les mêmes tuyaux servent aux deux saisons. Un compteur d\'énergie est placé sur le réseau des CTA. En hiver, l\'eau part à 40 °C et revient à 35 °C. En été, elle part à 10 °C et revient à 15 °C.<br/><br/>Le débit relevé en hiver est de 12 m³/h.<br/><br/><strong>1. De quels éléments ce compteur est-il composé ? Où sont-ils placés ?<br/>2. Quelle puissance est fournie en hiver ? Quelle énergie en 24 heures, si le débit et les températures ne changent pas ?<br/>3. Pourquoi ce compteur doit-il distinguer le chauffage et le rafraîchissement ?</strong>',
      correction: [
        '<strong>1.</strong> Il comprend un compteur volumétrique d\'eau, une sonde de température sur l\'aller, une sonde sur le retour et un intégrateur qui calcule l\'énergie.',
        '<strong>2.</strong> Puissance fournie en hiver :$$\\begin{aligned} P &= 1{,}163 \\times q_v \\times (\\theta_{\\text{dép}} - \\theta_{\\text{ret}}) \\\\[8pt] P &= 1{,}163 \\times 12 \\times (40 - 35) \\\\[8pt] P &= 69{,}8\\ \\text{kW} \\end{aligned}$$Énergie en 24 heures :$$E = 69{,}8 \\times 24 = 1\\,675\\ \\text{kWh}$$',
        '<strong>3.</strong> En été, le retour est plus chaud que le départ : l\'écart de température devient négatif. Sans distinction, l\'énergie de refroidissement serait retirée de l\'énergie de chauffage ou ne serait pas comptée. Il faut deux index séparés.'
      ]
    },
    {
      titre: 'Où placer les compteurs d\'un groupe froid ?',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2022',
      enonce: 'Un hôpital remplace ses groupes froids par des machines eau/eau. Le froid produit alimente les batteries froides des CTA : 381 kW, départ à 7 °C et retour à 11 °C. La chaleur des condenseurs est récupérée dans les batteries chaudes des CTA : 450 kW, départ à 40 °C et retour à 35 °C.<br/><br/>Pour vérifier les économies, on ajoute deux compteurs d\'énergie, avec une sortie à impulsions.<br/><br/><strong>1. Sur quels circuits faut-il les placer, et avec quelles sondes ?<br/>2. Quel débit d\'eau chacun doit-il pouvoir mesurer à pleine puissance ?<br/>3. Quelle autre mesure faut-il pour juger la performance des groupes froids ?</strong>',
      correction: [
        '<strong>1.</strong> Le premier compteur se place sur le circuit des batteries chaudes, le second sur le circuit des batteries froides.<br/><br/>Chaque compteur comprend un débitmètre sur la conduite principale du circuit, une sonde de température sur le départ et une autre sur le retour. Il doit être placé avant la séparation vers les différentes CTA, pour tout mesurer.',
        '<strong>2.</strong> Circuit des batteries chaudes, avec un écart de 5 °C :$$\\begin{aligned} q_v &= \\dfrac{P}{1{,}163 \\times \\Delta \\theta} \\\\[8pt] q_v &= \\dfrac{450}{1{,}163 \\times 5} = 77{,}4\\ \\text{m}^3\\text{/h} \\end{aligned}$$Circuit des batteries froides, avec un écart de 4 °C :$$q_v = \\dfrac{381}{1{,}163 \\times 4} = 81{,}9\\ \\text{m}^3\\text{/h}$$',
        '<strong>3.</strong> Il faut mesurer l\'énergie électrique consommée par les groupes froids. On peut alors comparer l\'énergie utile, froide et chaude, à l\'électricité utilisée.'
      ]
    }
  ],

  probleme: {
    context: 'Un immeuble de bureaux possède un compteur électrique général, lu directement, et deux sous-compteurs. Celui de la chaufferie est relié à des TC 200/5 A. Celui de l\'éclairage est relié à des TC 50/5 A.<br/><br/>En un mois de 30 jours, le compteur général a augmenté de 18 400 kWh, celui de la chaufferie de 410 kWh et celui de l\'éclairage de 680 kWh. Un stagiaire a multiplié les deux derniers par le rapport de leurs TC. Il s\'étonne du résultat.',
    tasks: [
      'Calculer le rapport des TC de chaque sous-compteur.',
      'Refaire le calcul du stagiaire pour la chaufferie et pour l\'éclairage.',
      'Comparer la somme obtenue avec le compteur général. Que faut-il en conclure ?',
      'La notice du compteur d\'éclairage indique qu\'il est déjà réglé avec le rapport de ses TC. Refaire le bilan.',
      'Calculer la part de la consommation générale expliquée par les deux sous-compteurs et proposer une suite.'
    ],
    solutions: [
      'Chaufferie :$$K = \\dfrac{200}{5} = 40$$Éclairage :$$K = \\dfrac{50}{5} = 10$$',
      'Chaufferie :$$410 \\times 40 = 16\\,400\\ \\text{kWh}$$Éclairage :$$680 \\times 10 = 6\\,800\\ \\text{kWh}$$',
      'Somme des sous-compteurs :$$16\\,400 + 6\\,800 = 23\\,200\\ \\text{kWh}$$Elle dépasse les 18 400 kWh du compteur général. C\'est impossible, car les sous-compteurs sont placés après lui. Au moins un coefficient est mal appliqué, ou un compteur est mal raccordé.',
      'Le compteur d\'éclairage affiche déjà l\'énergie réelle : 680 kWh. Il ne faut pas multiplier une seconde fois.$$16\\,400 + 680 = 17\\,080\\ \\text{kWh}$$Cette somme est inférieure au compteur général : le bilan est cohérent.',
      'Part expliquée :$$\\dfrac{17\\,080}{18\\,400} = 93\\ \\%$$Il reste 1 320 kWh pour les usages non comptés : prises, ventilation, ascenseur.<br/><br/>La chaufferie représente l\'essentiel de la consommation. C\'est donc elle qu\'il faut étudier en premier : horaires, réglages et rendement.'
    ],
    finalAnswer: 'Le coefficient de l\'éclairage avait été appliqué deux fois. Après correction, les deux usages totalisent 17 080 kWh, soit 93 % de la consommation générale, dont 16 400 kWh pour la chaufferie.'
  }
});
