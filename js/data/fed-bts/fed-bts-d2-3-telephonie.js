/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-d2-3-telephonie.js
   Génie climatique : téléphonie
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-d2-3-telephonie',
  level: 3,
  subject: 'fed',
  programmes: ['fed'],
  title: 'Téléphonie',
  subtitle: 'Téléphonie numérique, téléphonie sur IP et débit à réserver',
  keywords: ['Téléphonie IP', 'VoIP', 'IPBX', 'Autocommutateur', 'Codec', 'Trunk'],
  cours: {
    intro: 'Une clinique remplace son ancien standard téléphonique. Le nouveau système fonctionne sur le réseau informatique, avec les mêmes prises que les ordinateurs.<br/><br/>Avant la bascule, il faut vérifier trois points : le débit disponible, l\'alimentation des postes et le fonctionnement en cas de coupure de courant.',
    principe: '<strong>Téléphonie numérique classique.</strong> Un <strong>autocommutateur</strong> (PABX) relie les postes entre eux et au réseau téléphonique. Chaque poste a son câble dédié. Ce réseau est séparé de l\'informatique.<br/><br/><strong>Téléphonie sur IP.</strong> La voix est numérisée, découpée en petits paquets et envoyée sur le réseau informatique. L\'autocommutateur devient un <strong>IPBX</strong>, qui peut être un serveur du bâtiment ou un service hébergé à distance. Le poste devient un appareil du réseau, ou un simple logiciel sur un ordinateur.<br/><br/><strong>Ce que l\'on gagne.</strong> Un seul câblage, des postes que l\'on déplace facilement, des appels internes entre plusieurs sites sans ligne téléphonique.<br/><br/><strong>Ce qu\'il faut surveiller.</strong> La voix supporte mal les retards. On réserve donc un débit suffisant et on donne la priorité à la voix sur les autres échanges. Et si le courant ou le réseau s\'arrête, le téléphone s\'arrête aussi : il faut un secours.',
    diagram: {
      title: 'Deux réseaux séparés, puis un seul',
      svg: `
        <svg viewBox="0 0 360 350" role="img" aria-labelledby="d23-t d23-d">
        <title id="d23-t">Téléphonie numérique classique et téléphonie sur IP</title>
        <desc id="d23-d">En haut, la téléphonie classique : les postes sont reliés à un autocommutateur par un câblage dédié, les ordinateurs à un commutateur informatique séparé. En bas, la téléphonie sur IP : postes, ordinateurs et IPBX sont tous reliés au même commutateur, lui-même relié à Internet par un routeur.</desc>
        <text class="accent" x="10" y="18">Téléphonie classique</text>
        <rect class="trait-doux" x="10" y="34" width="86" height="30"/>
        <rect class="trait" x="136" y="34" width="86" height="30"/>
        <rect class="trait-doux" x="264" y="34" width="86" height="30"/>
        <rect class="trait-doux" x="10" y="90" width="86" height="30"/>
        <rect class="trait" x="136" y="90" width="86" height="30"/>
        <rect class="trait-doux" x="264" y="90" width="86" height="30"/>
        <path class="chaud" d="M96 49H136M222 49H264"/>
        <path class="froid" d="M96 105H136M222 105H264"/>
        <text class="texte" x="53" y="54" text-anchor="middle">Postes</text>
        <text class="texte" x="179" y="54" text-anchor="middle">PABX</text>
        <text class="texte" x="307" y="54" text-anchor="middle">Téléphone</text>
        <text class="texte" x="53" y="110" text-anchor="middle">Ordinateurs</text>
        <text class="texte" x="179" y="110" text-anchor="middle">Commut.</text>
        <text class="texte" x="307" y="110" text-anchor="middle">Internet</text>
        <path class="pointille" d="M10 146H350"/>
        <text class="accent" x="10" y="176">Téléphonie sur IP</text>
        <rect class="trait-doux" x="10" y="192" width="86" height="30"/>
        <rect class="trait-doux" x="10" y="248" width="86" height="30"/>
        <rect class="trait" x="136" y="220" width="86" height="30"/>
        <rect class="trait" x="136" y="304" width="86" height="30"/>
        <rect class="trait-doux" x="264" y="220" width="86" height="30"/>
        <path class="froid" d="M96 207H116V230H136M96 263H116V240H136M179 250V304M222 235H264"/>
        <text class="texte" x="53" y="212" text-anchor="middle">Postes IP</text>
        <text class="texte" x="53" y="268" text-anchor="middle">Ordinateurs</text>
        <text class="texte" x="179" y="240" text-anchor="middle">Commut.</text>
        <text class="texte" x="179" y="324" text-anchor="middle">IPBX</text>
        <text class="texte" x="307" y="240" text-anchor="middle">Internet</text>
        <text class="texte-doux" x="234" y="324">Gère les appels</text>
        </svg>`,
      caption: 'En haut, la voix (rouge) et les données (bleu) ont chacune leur réseau. En bas, un seul réseau transporte tout. Commut. : commutateur.'
    },
    definitions: [
      { term: 'Autocommutateur (PABX)', def: 'Équipement qui relie les postes d\'un bâtiment entre eux et au réseau téléphonique.' },
      { term: 'IPBX', def: 'Autocommutateur qui fonctionne sur le réseau informatique. Il enregistre les postes, établit les appels et gère les renvois et la messagerie.' },
      { term: 'Téléphonie sur IP (VoIP)', def: 'Transport de la voix numérisée sur un réseau informatique.' },
      { term: 'Codec', def: 'Procédé qui numérise la voix et parfois la compresse. Il fixe le débit utile d\'une communication, par exemple 64 kbit/s pour le codec G.711.' },
      { term: 'En-têtes', def: 'Informations d\'acheminement ajoutées à chaque paquet. Elles augmentent le débit réellement occupé par la voix.' },
      { term: 'Trunk SIP', def: 'Liaison par Internet entre l\'IPBX et l\'opérateur. Elle remplace les anciennes lignes et autorise un nombre d\'appels simultanés fixé au contrat.' },
      { term: 'Priorité à la voix', def: 'Réglage du réseau qui fait passer les paquets de voix avant les autres, pour éviter les coupures et les retards.' }
    ],
    formulas: [
      { tex: 'D_{\\text{total}} = N \\times D_{\\text{appel}}', legende: '$D_{\\text{total}}$ : débit à réserver (kbit/s), dans chaque sens<br/>$N$ : nombre d\'appels simultanés<br/>$D_{\\text{appel}}$ : débit d\'un appel, en-têtes compris (kbit/s)' },
      { tex: 'N_{\\text{max}} = \\dfrac{D_{\\text{réservé}}}{D_{\\text{appel}}}', legende: '$N_{\\text{max}}$ : nombre d\'appels possibles, arrondi à l\'entier inférieur<br/>$D_{\\text{réservé}}$ : débit réservé à la voix (kbit/s)' }
    ],
    method: {
      title: 'Vérifier qu\'un réseau peut transporter la voix',
      steps: [
        'Estimer le nombre maximal d\'appels simultanés aux heures de pointe.',
        'Relever le débit d\'un appel, avec les en-têtes.',
        'Calculer le débit total, dans chaque sens.',
        'Le comparer au débit disponible sur la liaison la plus faible, souvent l\'accès à Internet.',
        'Vérifier la priorité à la voix, l\'alimentation des postes et le secours en cas de coupure.'
      ]
    },
    example: {
      statement: 'Un cabinet d\'avocats prévoit 10 appels extérieurs simultanés. Le codec G.711 produit 64 kbit/s de voix par appel, soit environ 87 kbit/s avec les en-têtes.<br/><br/>L\'accès à Internet offre 5 Mbit/s en émission, dont 30 % peuvent être réservés à la voix. Est-ce suffisant ?',
      steps: [
        'Débit nécessaire :$$\\begin{aligned} D_{\\text{total}} &= 10 \\times 87 \\\\[8pt] D_{\\text{total}} &= 870\\ \\text{kbit/s} \\end{aligned}$$',
        'Débit réservé à la voix :$$5000 \\times 0{,}30 = 1500\\ \\text{kbit/s}$$'
      ],
      answer: '870 kbit/s sont nécessaires et 1 500 kbit/s sont réservés : l\'accès convient. Il pourrait transporter 17 appels simultanés.'
    },
    piege: '<strong>Compter seulement le débit du codec.</strong> Avec G.711, 64 kbit/s est la voix seule. Les en-têtes portent l\'occupation réelle à environ 87 kbit/s sur un réseau Ethernet, soit un tiers de plus.<br/><br/>Autre piège : comparer ce besoin au câblage interne, toujours très large. Le point faible est presque toujours l\'accès à Internet, en émission.',
    recap: [
      'La téléphonie classique utilise un PABX et un câblage dédié.',
      'La téléphonie sur IP envoie la voix en paquets sur le réseau informatique, gérée par un IPBX.',
      'Le débit à réserver est le produit du nombre d\'appels simultanés par le débit d\'un appel, en-têtes compris.',
      'La voix doit être prioritaire sur les autres échanges.',
      'Sans courant ou sans réseau, les postes IP ne fonctionnent plus : un secours est à prévoir.'
    ]
  },
  quiz: [
    {
      q: 'Qu\'est-ce qui change quand un bâtiment passe à la téléphonie sur IP ?',
      options: [
        'Chaque poste reçoit une ligne extérieure propre',
        'La voix circule sur le réseau informatique',
        'Les postes n\'ont plus besoin d\'électricité',
        'Le réseau informatique devient inutile'
      ],
      answer: 1,
      correction: 'La voix devient une donnée parmi d\'autres sur le réseau. Les postes IP ont toujours besoin d\'une alimentation, souvent fournie par le câble réseau.'
    },
    {
      q: 'Quel équipement gère les appels, les renvois et la messagerie en téléphonie sur IP ?',
      options: ['Le panneau de brassage', 'Le codec', 'Le commutateur', 'L\'IPBX'],
      answer: 3,
      correction: 'L\'IPBX joue le rôle de l\'ancien autocommutateur. Le commutateur transporte les paquets sans s\'occuper des appels.'
    },
    {
      q: 'Le codec G.711 produit 64 kbit/s. Pourquoi réserve-t-on environ 87 kbit/s par appel ?',
      options: [
        'Des en-têtes s\'ajoutent à chaque paquet',
        'Le son est enregistré deux fois',
        'Le câble perd une partie des données',
        'Le poste envoie aussi une image'
      ],
      answer: 0,
      correction: 'Chaque paquet porte les adresses et les informations d\'acheminement. Elles s\'ajoutent à la voix, même sur un câble parfait.'
    },
    {
      q: 'Une agence réserve 1 000 kbit/s à la voix. Un appel occupe 87 kbit/s. Combien d\'appels simultanés sont possibles ?',
      options: ['12 appels', '15 appels', '11 appels', '8 appels'],
      answer: 2,
      correction: '$$\\dfrac{1000}{87} = 11{,}5$$On arrondit à l\'entier inférieur : 11 appels. 15 appels correspondraient aux 64 kbit/s du codec seul.'
    },
    {
      q: 'Pendant une sauvegarde informatique, les conversations deviennent hachées. Quel réglage améliore la situation ?',
      options: [
        'Augmenter le volume des postes',
        'Donner la priorité à la voix',
        'Changer les numéros internes',
        'Allonger les cordons réseau'
      ],
      answer: 1,
      correction: 'La sauvegarde occupe la liaison et retarde les paquets de voix. La priorité les fait passer en premier. La sauvegarde dure seulement un peu plus longtemps.'
    },
    {
      q: 'Une coupure de courant touche un immeuble équipé de téléphonie sur IP. Que faut-il avoir prévu pour garder le téléphone ?',
      options: [
        'Une alimentation secourue du réseau et de l\'IPBX',
        'Un second câble réseau pour chaque poste',
        'Un codec avec une compression plus forte',
        'Un sous-réseau séparé pour les postes'
      ],
      answer: 0,
      correction: 'Postes, commutateurs, IPBX et routeur ont tous besoin de courant. Une alimentation secourue sur batterie les maintient. Les trois autres solutions n\'apportent aucune énergie.'
    },
    {
      q: 'Qu\'est-ce qu\'un poste téléphonique logiciel (softphone) ?',
      options: [
        'Un poste fixe sans combiné',
        'Un poste relié à un ancien PABX',
        'Une application qui sert de téléphone',
        'Un poste réservé au standard'
      ],
      answer: 2,
      correction: 'L\'application, installée sur un ordinateur ou un téléphone mobile, s\'enregistre sur l\'IPBX comme un poste ordinaire.'
    },
    {
      q: 'Une entreprise a un câblage interne à 1 Gbit/s et un accès à Internet de 4 Mbit/s en émission. Où vérifier d\'abord le débit de la voix ?',
      options: ['Sur les cordons des postes', 'Entre deux commutateurs', 'Sur le câble de l\'IPBX', 'Sur l\'accès à Internet'],
      answer: 3,
      correction: 'La liaison la plus faible limite le nombre d\'appels extérieurs. Quelques appels ne représentent presque rien sur une liaison à 1 Gbit/s.'
    }
  ],
  exercices: [
    {
      titre: 'Débit à réserver pour la voix',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Un centre d\'appels', n: [40, 120] },
          { t: 'Un cabinet médical', n: [3, 9] },
          { t: 'Le siège d\'une entreprise de chauffage', n: [12, 35] }
        ]);
        const n = rand(cas.n[0], cas.n[1]), h = pick([20, 22, 24, 26]), d = 64 + h;
        const Dt = parseFloat((n * d / 1000).toFixed(2));
        return {
          statement: `${cas.t} passe à la téléphonie sur IP. Aux heures de pointe, on compte ${n} appels simultanés vers l'extérieur. Pour chaque appel, le codec produit 64 kbit/s de voix, et les en-têtes des paquets ajoutent ${h} kbit/s.<br/><br/>L'opérateur demande le débit à réserver dans chaque sens.<br/><br/><strong>Quel débit faut-il réserver à la voix, en Mbit/s, arrondi au centième ?</strong>`,
          answer: Dt, tolerance: Math.max(0.01, 0.01 * Dt), unit: 'Mbit/s',
          pieges: [n * 64 / 1000, n * d, n * d / 8000],
          hint: 'Le débit d\'un appel comprend la voix et les en-têtes. Multiplie-le par le nombre d\'appels, puis convertis les kbit/s en Mbit/s.',
          solution: [
            `Débit d'un appel :$$64 + ${h} = ${d}\\ \\text{kbit/s}$$`,
            `Débit total :$$\\begin{aligned} D &= ${n} \\times ${d} = ${n * d}\\ \\text{kbit/s} \\\\[4pt] D &= ${fr(Dt, 2)}\\ \\text{Mbit/s} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Nombre d\'appels possibles',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Une agence immobilière', D: [2, 5] },
          { t: 'Un hôtel de montagne mal desservi', D: [1, 3] },
          { t: 'Une usine en zone rurale', D: [4, 9] }
        ]);
        let D, p, r, brut, n;
        do { D = rand(cas.D[0] * 2, cas.D[1] * 2) / 2; p = pick([20, 25, 30, 40]); r = Math.round(D * 10 * p); brut = r / 87; n = Math.floor(brut); }
        while (n < 3 || brut - n < 0.05 || brut - n > 0.95 || Math.floor(r / 64) === n);
        return {
          statement: `${cas.t} dispose d'un accès à Internet de ${nb(D)} Mbit/s en émission. Pour ne pas gêner l'informatique, ${p} % de ce débit au plus sont réservés à la voix. Un appel occupe 87 kbit/s, en-têtes compris.<br/><br/>Le gérant veut savoir combien de personnes pourront téléphoner en même temps vers l'extérieur.<br/><br/><strong>Combien d'appels simultanés sont possibles au maximum ?</strong>`,
          answer: n, tolerance: 0.2, unit: 'appels',
          pieges: [n + 1, Math.floor(r / 64), Math.floor(D * 1000 / 87)],
          hint: 'Calcule le débit réservé à la voix en kbit/s, puis divise par le débit d\'un appel. Un appel incomplet ne passe pas.',
          solution: [
            `Débit réservé à la voix :$$${fr(D * 1000)} \\times ${fr(p / 100, 2)} = ${r}\\ \\text{kbit/s}$$`,
            `Nombre d'appels :$$\\dfrac{${r}}{87} \\approx ${fr(brut, 2)}$$`,
            `On arrondit à l'entier inférieur :$$${n}\\ \\text{appels}$$`
          ]
        };
      }
    },
    {
      titre: 'Stockage des appels enregistrés',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Un service de dépannage d\'ascenseurs', a: [40, 120], m: [3, 6] },
          { t: 'Un standard de télésurveillance', a: [150, 400], m: [2, 4] },
          { t: 'Un service client de fournisseur d\'énergie', a: [500, 1500], m: [4, 9] }
        ]);
        const a = 10 * rand(cas.a[0] / 10, cas.a[1] / 10), m = rand(cas.m[0], cas.m[1]);
        const V = parseFloat((a * m * 60 * 64 / 8 / 1e6).toFixed(2));
        return {
          statement: `${cas.t} enregistre ses appels pour pouvoir les réécouter. Il en reçoit ${nb(a)} par jour, d'une durée moyenne de ${m} minutes. L'enregistrement occupe 64 kbit/s, sans les en-têtes du réseau.<br/><br/>On prend 1 Go = 1 000 000 ko.<br/><br/><strong>Quel volume faut-il stocker chaque jour, en Go, arrondi au centième ?</strong>`,
          answer: V, tolerance: Math.max(0.005, 0.012 * V), unit: 'Go',
          pieges: [V * 8, V / 60],
          hint: 'Calcule la durée totale des appels en secondes. Un débit de 64 kbit/s correspond à 8 ko par seconde.',
          solution: [
            `Durée totale des appels :$$${a} \\times ${m} \\times 60 = ${a * m * 60}\\ \\text{s}$$`,
            `Volume par seconde :$$\\dfrac{64}{8} = 8\\ \\text{ko/s}$$`,
            `Volume d'une journée :$$\\begin{aligned} V &= ${a * m * 60} \\times 8 = ${a * m * 480}\\ \\text{ko} \\\\[4pt] V &= ${fr(V, 2)}\\ \\text{Go} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Préparer la bascule d\'une résidence pour personnes âgées',
      type: 'libre',
      source: null,
      enonce: 'Une résidence remplace son ancien autocommutateur par une solution sur IP hébergée chez un opérateur. Les postes seront alimentés par le câble réseau. L\'ascenseur possède un téléphone d\'urgence, et la chaufferie un transmetteur d\'alarme : tous deux étaient branchés sur des lignes de l\'ancien système.<br/><br/><strong>1. Pourquoi une coupure de courant devient-elle plus gênante qu\'avant ?<br/>2. Quels équipements faut-il secourir pour garder le téléphone pendant une heure ?<br/>3. Que faut-il vérifier pour l\'ascenseur et la chaufferie ?<br/>4. Que se passe-t-il pour les appels extérieurs si l\'accès à Internet tombe en panne, et quel secours proposer ?</strong>',
      correction: [
        '<strong>1.</strong> Un poste IP dépend du commutateur, du routeur et de l\'accès à Internet. Si un seul de ces équipements n\'a plus de courant, le téléphone ne fonctionne plus.',
        '<strong>2.</strong> Les commutateurs qui alimentent les postes, le routeur et le boîtier de l\'accès à Internet. On les place sur une alimentation secourue par batterie, dimensionnée pour une heure.',
        '<strong>3.</strong> Ces appareils ont été conçus pour l\'ancien réseau téléphonique. Il faut contrôler leur compatibilité avec le nouveau système, prévoir un adaptateur ou un transmetteur mobile, secourir leur alimentation, puis faire un essai réel avec le centre d\'appel.',
        '<strong>4.</strong> L\'IPBX est hébergé à l\'extérieur : les appels ne passent plus. On peut prévoir un second accès, par le réseau mobile par exemple, et un renvoi automatique vers des téléphones mobiles.'
      ]
    }
  ],
  probleme: {
    context: 'Une entreprise de 60 salariés remplace son standard par une solution sur IP, avec un IPBX installé dans le local informatique. Au plus, 15 appels extérieurs ont lieu en même temps. Un appel occupe 87 kbit/s, en-têtes compris.<br/><br/>Le câblage interne est à 1 Gbit/s. L\'accès à Internet offre 6 Mbit/s en émission, et 25 % peuvent être réservés à la voix. Les 60 postes consomment 5 W chacun, alimentés par le câble réseau.',
    tasks: [
      'Calculer le débit nécessaire aux 15 appels.',
      'Quelle part du câblage interne ce débit représente-t-il ? Conclure.',
      'L\'accès à Internet convient-il ? Combien d\'appels au maximum permet-il ?',
      'Calculer la puissance que les commutateurs doivent fournir aux postes.',
      'Citer deux précautions à prendre pour garantir le service.'
    ],
    solutions: [
      '$$15 \\times 87 = 1305\\ \\text{kbit/s} \\approx 1{,}3\\ \\text{Mbit/s}$$',
      '1 Gbit/s vaut 1 000 Mbit/s :$$\\dfrac{1{,}3}{1000} = 0{,}0013 = 0{,}13\\ \\%$$Cette part est négligeable : le câblage interne n\'est pas le point faible.',
      'Débit réservé à la voix :$$6000 \\times 0{,}25 = 1500\\ \\text{kbit/s}$$Nombre d\'appels possibles :$$\\dfrac{1500}{87} = 17{,}2$$L\'accès convient, avec 17 appels au maximum. La marge n\'est que de 2 appels.',
      '$$60 \\times 5 = 300\\ \\text{W}$$',
      'Donner la priorité à la voix sur le réseau, et secourir par batterie l\'IPBX, les commutateurs et le routeur. Un second accès à Internet protégerait aussi les appels extérieurs.'
    ],
    finalAnswer: 'Les 15 appels demandent 1,3 Mbit/s. Le câblage interne est très large, et l\'accès à Internet accepte 17 appels au maximum. Les commutateurs doivent fournir 300 W aux postes, avec une alimentation secourue.'
  }
});
