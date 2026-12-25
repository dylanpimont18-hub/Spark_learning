/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-d1-2-standards-communication.js
   Génie climatique : standards de communication
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-d1-2-standards-communication',
  level: 3,
  subject: 'fed',
  programmes: ['fed'],
  title: 'Standards de communication',
  subtitle: 'Modbus, BACnet, KNX, LonWorks : reconnaître un protocole et relier des équipements',
  keywords: ['Modbus', 'BACnet', 'KNX', 'LonWorks', 'Protocole', 'Passerelle', 'Gestion technique du bâtiment'],
  cours: {
    intro: 'Un régulateur de CTA vient d\'être livré. Sa notice annonce « Modbus RS485 » et « BACnet/IP ». Le superviseur du bâtiment, lui, parle BACnet, et les éclairages sont en KNX.<br/><br/>Avant de raccorder quoi que ce soit, le technicien doit vérifier que ces équipements peuvent se comprendre.',
    principe: 'Un <strong>protocole</strong> est la langue commune des appareils : il fixe la forme des messages, qui parle, et quand. Le <strong>média</strong> est seulement le support qui les transporte. Deux appareils reliés par le bon câble ne se comprennent pas s\'ils n\'utilisent pas le même protocole.<br/><br/><strong>Modbus</strong> : simple et très répandu. Un maître interroge les esclaves un par un. On le trouve sur les compteurs, les variateurs et les régulateurs.<br/><br/><strong>BACnet</strong> : créé pour la gestion technique du bâtiment. Il est fréquent pour le chauffage, la ventilation, la climatisation et les superviseurs.<br/><br/><strong>KNX</strong> : créé pour la commande des pièces, comme l\'éclairage, les stores et les thermostats.<br/><br/><strong>LonWorks</strong> : chaque appareil peut parler directement aux autres. On le rencontre surtout dans des bâtiments déjà équipés.<br/><br/>Quand deux protocoles doivent se parler, on installe une <strong>passerelle</strong>, qui traduit les messages.',
    diagram: {
      title: 'Trois protocoles, une seule supervision',
      svg: `
        <svg viewBox="0 0 360 300" role="img" aria-labelledby="d12-t d12-d">
        <title id="d12-t">Architecture d'une GTB avec trois protocoles</title>
        <desc id="d12-d">Un superviseur est relié au réseau Ethernet du bâtiment, en BACnet/IP. Trois appareils y sont raccordés : une passerelle KNX qui dessert l'éclairage et les stores, un régulateur de CTA en BACnet/IP raccordé directement, une passerelle Modbus qui interroge des compteurs.</desc>
        <rect class="trait" x="125" y="8" width="110" height="32"/>
        <text class="texte" x="180" y="29" text-anchor="middle">Superviseur</text>
        <path class="froid" d="M180 40V74M14 74H346M62 74V104M180 74V104M298 74V104"/>
        <text class="accent" x="346" y="64" text-anchor="end">Ethernet, BACnet/IP</text>
        <rect class="trait" x="14" y="104" width="96" height="44"/>
        <rect class="trait-doux" x="132" y="104" width="96" height="44"/>
        <rect class="trait" x="250" y="104" width="96" height="44"/>
        <text class="texte" x="62" y="123" text-anchor="middle">Passerelle</text>
        <text class="texte" x="62" y="140" text-anchor="middle">KNX</text>
        <text class="texte" x="180" y="123" text-anchor="middle">Régulateur</text>
        <text class="texte" x="180" y="140" text-anchor="middle">CTA</text>
        <text class="texte" x="298" y="123" text-anchor="middle">Passerelle</text>
        <text class="texte" x="298" y="140" text-anchor="middle">Modbus</text>
        <path class="trait-doux" d="M62 148V266M62 206H80M62 266H80"/>
        <path class="chaud" d="M298 148V266M298 206H280M298 266H280"/>
        <rect class="trait-doux" x="80" y="190" width="76" height="32"/>
        <rect class="trait-doux" x="80" y="250" width="76" height="32"/>
        <rect class="trait-doux" x="196" y="190" width="84" height="32"/>
        <rect class="trait-doux" x="196" y="250" width="84" height="32"/>
        <text class="texte" x="118" y="211" text-anchor="middle">Éclairage</text>
        <text class="texte" x="118" y="271" text-anchor="middle">Stores</text>
        <text class="texte" x="238" y="211" text-anchor="middle">Compteur 1</text>
        <text class="texte" x="238" y="271" text-anchor="middle">Compteur 2</text>
        <text class="texte-doux" x="70" y="172">Bus KNX</text>
        <text class="texte-doux" x="290" y="172" text-anchor="end">Bus Modbus</text>
        </svg>`,
      caption: 'Le régulateur parle déjà la langue du superviseur. Les lots KNX et Modbus passent par une passerelle.'
    },
    definitions: [
      { term: 'Protocole', def: 'Ensemble de règles qui fixe la forme et l\'ordre des messages échangés entre des appareils.' },
      { term: 'Maître et esclave', def: 'Le maître pose les questions, les esclaves répondent seulement quand on les interroge. Les textes récents disent aussi client et serveur.' },
      { term: 'Adresse', def: 'Numéro propre à chaque appareil d\'un bus. Deux appareils avec la même adresse répondent en même temps et brouillent l\'échange.' },
      { term: 'Registre', def: 'Case de la mémoire d\'un appareil Modbus qui contient une valeur, par exemple une température ou un index de compteur.' },
      { term: 'Passerelle', def: 'Appareil qui traduit les messages d\'un protocole vers un autre.' },
      { term: 'Temps de cycle', def: 'Durée nécessaire au maître pour interroger une fois tous les esclaves du bus.' },
      { term: 'RS485', def: 'Liaison électrique sur paire torsadée, qui relie plusieurs appareils sur un même câble. Ce n\'est pas un protocole : Modbus ou BACnet peuvent l\'utiliser.' }
    ],
    formulas: [
      { tex: 't_{\\text{cycle}} = n \\times t_{\\text{échange}}', legende: '$t_{\\text{cycle}}$ : temps de cycle (ms ou s)<br/>$n$ : nombre d\'esclaves interrogés<br/>$t_{\\text{échange}}$ : durée d\'une question et de sa réponse (même unité)' },
      { tex: 't = \\dfrac{n_{\\text{octets}} \\times 11}{D}', legende: '$t$ : durée d\'une trame sur un bus série (s)<br/>$n_{\\text{octets}}$ : nombre d\'octets de la trame<br/>11 : bits transmis par octet en Modbus RTU, contrôles compris<br/>$D$ : débit du bus (bit/s)' }
    ],
    method: {
      title: 'Vérifier que deux équipements peuvent communiquer',
      steps: [
        'Relever sur chaque notice les protocoles disponibles et les ports physiques.',
        'Chercher un couple commun : même protocole et même support.',
        'S\'il n\'y en a pas, prévoir une passerelle entre les deux protocoles.',
        'Donner une adresse différente à chaque appareil et le même débit à tout le bus.',
        'Calculer le temps de cycle et vérifier qu\'il convient à l\'usage.'
      ]
    },
    example: {
      statement: 'Un automate interroge en Modbus 12 compteurs d\'énergie. Chaque échange, question et réponse comprises, dure 80 ms.<br/><br/>Le relevé doit être actualisé au moins toutes les 10 secondes. Est-ce possible ?',
      steps: [
        'Temps de cycle :$$\\begin{aligned} t_{\\text{cycle}} &= n \\times t_{\\text{échange}} \\\\[8pt] t_{\\text{cycle}} &= 12 \\times 80 \\\\[8pt] t_{\\text{cycle}} &= 960\\ \\text{ms} = 0{,}96\\ \\text{s} \\end{aligned}$$',
        '0,96 s est très inférieur à 10 s.'
      ],
      answer: 'Oui. Chaque compteur est interrogé à peu près une fois par seconde, ce qui convient largement pour un relevé d\'énergie.'
    },
    piege: '<strong>Confondre le protocole et le support.</strong> « RS485 » décrit la liaison électrique, « Modbus » décrit la langue. Deux appareils en RS485 ne se comprennent pas si l\'un parle Modbus et l\'autre BACnet.<br/><br/>À l\'inverse, un même protocole peut utiliser plusieurs supports : BACnet existe sur RS485 et sur Ethernet.',
    recap: [
      'Un protocole est une langue, un média est un support. Il faut que les deux correspondent.',
      'Modbus est fréquent sur les compteurs et les variateurs, BACnet sur la CVC, KNX sur l\'éclairage et les stores.',
      'En Modbus série, un maître interroge les esclaves à tour de rôle : le temps de cycle augmente avec leur nombre.',
      'Chaque appareil d\'un bus a sa propre adresse.',
      'Une passerelle traduit les messages entre deux protocoles différents.'
    ]
  },
  quiz: [
    {
      q: 'Un régulateur parle BACnet/IP et un compteur parle Modbus RS485. Comment les intégrer à la même supervision BACnet ?',
      options: [
        'Relier les deux appareils avec un câble blindé',
        'Donner la même adresse aux deux appareils',
        'Augmenter le débit du bus du compteur',
        'Placer une passerelle devant le compteur'
      ],
      answer: 3,
      correction: 'Le compteur parle une autre langue : la passerelle traduit ses messages. Un meilleur câble ou un débit plus élevé ne change pas le protocole.'
    },
    {
      q: 'Sur un bus Modbus RS485, qui prend la parole en premier ?',
      options: [
        'Le maître, qui interroge un esclave',
        'L\'esclave qui a une alarme à signaler',
        'L\'esclave de plus petite adresse',
        'Tous les appareils en même temps'
      ],
      answer: 0,
      correction: 'Un esclave ne parle jamais de lui-même. Une alarme n\'est connue qu\'au passage suivant du maître, d\'où l\'importance du temps de cycle.'
    },
    {
      q: 'Deux variateurs ont reçu par erreur la même adresse Modbus. Que se passe-t-il ?',
      options: [
        'Le maître choisit le plus proche',
        'Les deux réponses se brouillent',
        'Le second variateur devient maître',
        'Le bus fonctionne deux fois plus vite'
      ],
      answer: 1,
      correction: 'Les deux appareils se reconnaissent dans la question et répondent ensemble. Le maître reçoit un message illisible et signale un défaut de communication.'
    },
    {
      q: 'Quel protocole choisit-on le plus souvent pour commander l\'éclairage et les stores de bureaux ?',
      options: ['Modbus', 'M-Bus', 'KNX', 'RS485'],
      answer: 2,
      correction: 'KNX a été conçu pour la commande des pièces. M-Bus sert au relevé des compteurs, et RS485 n\'est pas un protocole mais une liaison électrique.'
    },
    {
      q: 'Un maître interroge 20 compteurs, avec 150 ms par échange. Combien de temps dure un cycle ?',
      options: ['0,15 s', '3 s', '7,5 s', '30 s'],
      answer: 1,
      correction: '$$t_{\\text{cycle}} = 20 \\times 150 = 3000\\ \\text{ms} = 3\\ \\text{s}$$30 s vient d\'une mauvaise conversion des millisecondes.'
    },
    {
      q: 'Une notice indique « port RS485 ». Que sait-on de façon certaine ?',
      options: ['L\'appareil parle Modbus', 'L\'appareil parle BACnet', 'Le type de liaison électrique', 'L\'adresse de l\'appareil'],
      answer: 2,
      correction: 'RS485 décrit seulement la liaison. Modbus est très courant sur ce support, mais BACnet l\'utilise aussi : il faut lire le protocole dans la notice.'
    },
    {
      q: 'Un registre Modbus contient la valeur 215. La notice indique une résolution de 0,1 °C. Quelle est la température ?',
      options: ['21,5 °C', '2,15 °C', '215 °C', '2 150 °C'],
      answer: 0,
      correction: 'Chaque unité vaut 0,1 °C :$$215 \\times 0{,}1 = 21{,}5\\ \\text{°C}$$Les registres contiennent des nombres entiers, d\'où ce coefficient. L\'oublier donnerait 215 °C.'
    },
    {
      q: 'Qu\'est-ce qui distingue LonWorks d\'un bus Modbus série ?',
      options: [
        'Il ne fonctionne que sur fibre optique',
        'Il oblige à garder un maître unique',
        'Il est réservé au relevé des compteurs',
        'Les appareils échangent directement entre eux'
      ],
      answer: 3,
      correction: 'En LonWorks, un appareil peut envoyer une information à un autre sans passer par un maître. En Modbus série, le maître est au contraire indispensable.'
    },
    {
      q: 'Dans quel cas un temps de cycle de 5 s est-il gênant ?',
      options: [
        'Le relevé d\'un compteur d\'eau',
        'La mesure de la température extérieure',
        'La régulation rapide d\'une pression',
        'Le comptage des heures de marche'
      ],
      answer: 2,
      correction: 'Une pression de gaine ou de réseau change en moins d\'une seconde : la régulation doit alors rester dans l\'appareil local. Les trois autres grandeurs varient lentement.'
    }
  ],
  exercices: [
    {
      titre: 'Temps de cycle d\'un bus Modbus',
      source: null,
      generate(){
        const cas = pick([
          { t: 'L\'automate d\'un hôpital interroge en Modbus les compteurs électriques des étages', n: [12, 40], o: 'compteurs', s: 'le bilan d\'énergie' },
          { t: 'L\'automate d\'un parking interroge en Modbus les variateurs des ventilateurs', n: [6, 20], o: 'variateurs', s: 'l\'affichage des défauts' },
          { t: 'Le superviseur d\'une résidence interroge en Modbus les régulateurs des sous-stations', n: [15, 30], o: 'régulateurs', s: 'le suivi des températures' }
        ]);
        const n = rand(cas.n[0], cas.n[1]), q = rand(30, 90), p = pick([10, 15, 20, 25]);
        const t = parseFloat((n * (q + p) / 1000).toFixed(2));
        return {
          statement: `${cas.t}, un par un. Il y a ${n} ${cas.o}. Une question et sa réponse durent ${q} ms, puis le maître attend ${p} ms avant de passer au suivant.<br/><br/>Cette durée fixe la fraîcheur des informations pour ${cas.s}.<br/><br/><strong>Quelle est la durée d'un cycle complet, en s, arrondie au centième ?</strong>`,
          answer: t, tolerance: 0.01 + 0.005 * t, unit: 's',
          pieges: [n * q / 1000, n * (q + p), (q + p) / 1000],
          hint: 'Le temps passé avec un appareil comprend l\'échange et l\'attente. Pense à convertir les millisecondes en secondes.',
          solution: [
            `Temps passé avec un appareil :$$${q} + ${p} = ${q + p}\\ \\text{ms}$$`,
            `Temps de cycle :$$\\begin{aligned} t_{\\text{cycle}} &= ${n} \\times ${q + p} = ${n * (q + p)}\\ \\text{ms} \\\\[4pt] t_{\\text{cycle}} &= ${fr(t, 2)}\\ \\text{s} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Durée d\'une trame sur un bus série',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Farid met en service le bus Modbus d\'une chaufferie', r: 'd\'un variateur de pompe' },
          { t: 'Louise met en service le bus Modbus d\'un hypermarché', r: 'd\'un régulateur de vitrine froide' },
          { t: 'Tom met en service le bus Modbus d\'un data center', r: 'd\'un compteur électrique' }
        ]);
        const o = rand(15, 90), D = pick([9600, 19200, 38400]);
        const t = parseFloat((o * 11 / D * 1000).toFixed(1));
        return {
          statement: `${cas.t}. La réponse ${cas.r} est une trame de ${o} octets. Pour chaque octet, le bus transmet 11 bits, car des bits de contrôle s'ajoutent aux 8 bits utiles. Le débit réglé est de ${nb(D)} bit/s.<br/><br/><strong>Combien de temps dure la transmission de cette réponse, en ms, arrondi au dixième ?</strong>`,
          answer: t, tolerance: Math.max(0.1, 0.01 * t), unit: 'ms',
          pieges: [o * 8 / D * 1000, o / D * 1000, t / 1000],
          hint: 'Calcule d\'abord le nombre total de bits transmis, puis divise par le débit. Le résultat est en secondes.',
          solution: [
            `Nombre de bits transmis :$$${o} \\times 11 = ${o * 11}\\ \\text{bits}$$`,
            `Durée de la trame :$$\\begin{aligned} t &= \\dfrac{${o * 11}}{${D}} = ${fr(o * 11 / D, 5)}\\ \\text{s} \\\\[8pt] t &= ${fr(t, 1)}\\ \\text{ms} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Lire un index d\'énergie en Modbus',
      source: null,
      generate(){
        const cas = pick([
          { t: 'd\'une pompe à chaleur', h: [2, 12] },
          { t: 'd\'un groupe d\'eau glacée', h: [15, 60] },
          { t: 'd\'une CTA de bureaux', h: [1, 6] }
        ]);
        let h, l, E;
        do { h = rand(cas.h[0], cas.h[1]); l = rand(1000, 64000); E = parseFloat(((h * 65536 + l) / 1000).toFixed(1)); }
        while (Math.abs((l * 65536 + h) / 1000 - E) < 5 || Math.abs((h + l) / 1000 - E) < 5);
        const T = h * 65536 + l;
        return {
          statement: `Sarah relie à la GTB le compteur ${cas.t}. L'index est trop grand pour une seule case mémoire : il occupe deux registres de 16 bits. D'après la notice, l'index en wattheures est égal au registre haut multiplié par 65 536, plus le registre bas.<br/><br/>La lecture donne ${h} pour le registre haut et ${l} pour le registre bas.<br/><br/><strong>Quel index, en kWh, la supervision doit-elle afficher ? Arrondis au dixième.</strong>`,
          answer: E, tolerance: 0.1, unit: 'kWh',
          pieges: [(l * 65536 + h) / 1000, (h + l) / 1000, T],
          hint: 'Applique la règle de la notice, puis convertis les wattheures en kilowattheures.',
          solution: [
            `Index en wattheures :$$\\begin{aligned} & ${h} \\times 65536 + ${l} \\\\[4pt] &= ${T}\\ \\text{Wh} \\end{aligned}$$`,
            `Conversion en kilowattheures :$$\\dfrac{${T}}{1000} \\approx ${fr(E, 1)}\\ \\text{kWh}$$`,
            `Cette valeur se compare à celle affichée sur le compteur, pour valider le réglage.`
          ]
        };
      }
    },
    {
      titre: 'Raccorder un régulateur à la gestion centralisée',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2025',
      enonce: 'Dans un centre aquatique, le régulateur d\'une CTA doit communiquer avec la gestion technique centralisée. Sa notice donne trois possibilités :<br/><br/>• port Ethernet : Modbus ou BACnet/IP ;<br/>• port RS485 : Modbus ou BACnet ;<br/>• port M-Bus : lecture de compteurs.<br/><br/>Le superviseur du site utilise BACnet/IP, sur le réseau Ethernet du bâtiment.<br/><br/><strong>1. Quel port et quel protocole choisir ? Faut-il une passerelle ?<br/>2. Le régulateur doit aussi lire un compteur d\'énergie M-Bus. Est-ce possible ?<br/>3. Un variateur ancien ne propose que Modbus RS485. Comment le faire apparaître sur le superviseur ?</strong>',
      correction: [
        '<strong>1.</strong> Le port Ethernet, avec BACnet/IP. Le régulateur et le superviseur partagent alors le même protocole et le même support. Aucune passerelle n\'est nécessaire.',
        '<strong>2.</strong> Oui, par le port M-Bus, prévu pour la lecture de compteurs. Le régulateur peut ensuite transmettre la valeur au superviseur.',
        '<strong>3.</strong> Avec une passerelle Modbus RS485 vers BACnet/IP. Si le régulateur sait lire des appareils Modbus sur son port RS485, il peut aussi jouer ce rôle : la notice permet de le vérifier.'
      ]
    },
    {
      titre: 'Un bus qui ne répond plus',
      type: 'libre',
      source: null,
      enonce: 'Dans une chaufferie, un technicien ajoute un neuvième compteur sur un bus Modbus RS485 qui fonctionnait bien. Dès la mise sous tension, le nouveau compteur et le compteur n° 4 affichent un défaut de communication. Les autres répondent normalement.<br/><br/>Le débit de tous les compteurs est réglé à 19 200 bit/s.<br/><br/><strong>1. Quelle est la cause la plus probable ? Justifie avec les indices.<br/>2. Comment la vérifier simplement ?<br/>3. Comment corriger le défaut ?</strong>',
      correction: [
        '<strong>1.</strong> Le nouveau compteur a la même adresse que le compteur n° 4. Seuls ces deux appareils sont en défaut : ils répondent en même temps à la même question. Un câble coupé ou un débit mal réglé donnerait d\'autres symptômes.',
        '<strong>2.</strong> Débrancher le nouveau compteur : si le n° 4 répond de nouveau, l\'hypothèse est confirmée. On peut aussi lire l\'adresse dans le menu des deux appareils.',
        '<strong>3.</strong> Donner au nouveau compteur une adresse libre, la déclarer dans le maître, puis noter cette adresse dans le dossier de l\'installation.'
      ]
    }
  ],
  probleme: {
    context: 'Un immeuble de bureaux neuf regroupe trois lots sur une même supervision BACnet/IP : l\'éclairage et les stores, la production de chauffage et les CTA, et 24 compteurs d\'énergie Modbus RS485.<br/><br/>Chaque compteur demande 120 ms d\'échange. L\'exploitant souhaite des valeurs actualisées au moins toutes les 5 secondes, avec la possibilité d\'ajouter 10 compteurs.',
    tasks: [
      'Proposer un protocole pour l\'éclairage et les stores, puis pour la production et les CTA. Justifier.',
      'Quels lots ont besoin d\'une passerelle ?',
      'Calculer le temps de cycle avec 24 compteurs, puis avec 34.',
      'Combien de compteurs au maximum peut-on interroger en 5 secondes ? Conclure.'
    ],
    solutions: [
      'KNX pour l\'éclairage et les stores : il est conçu pour la commande des pièces. BACnet pour la production et les CTA : il est fait pour la gestion technique du bâtiment, et c\'est déjà la langue du superviseur.',
      'L\'éclairage et les stores ont besoin d\'une passerelle entre KNX et BACnet. Les compteurs ont besoin d\'une passerelle entre Modbus et BACnet. La production et les CTA, en BACnet/IP, se raccordent directement.',
      'Avec 24 compteurs :$$24 \\times 0{,}120 = 2{,}88\\ \\text{s}$$Avec 34 compteurs :$$34 \\times 0{,}120 = 4{,}08\\ \\text{s}$$',
      '$$\\dfrac{5}{0{,}120} = 41{,}7$$On peut interroger 41 compteurs au maximum. L\'extension à 34 compteurs est donc possible sur le même bus.'
    ],
    finalAnswer: 'KNX pour les pièces, BACnet pour la CVC, Modbus pour les compteurs, avec deux passerelles. Le cycle dure 2,88 s aujourd\'hui et 4,08 s après extension : l\'objectif de 5 s est tenu.'
  }
});
