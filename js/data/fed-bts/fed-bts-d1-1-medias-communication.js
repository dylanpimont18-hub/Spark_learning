/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-d1-1-medias-communication.js
   Génie climatique : médias de communication
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-d1-1-medias-communication',
  level: 3,
  subject: 'fed',
  programmes: ['fed'],
  title: 'Médias de communication',
  subtitle: 'Paire torsadée, radio, courant porteur en ligne et fibre optique',
  keywords: ['Bus de terrain', 'Paire torsadée', 'Radiofréquence', 'CPL', 'Fibre optique', 'Débit', 'Gestion technique du bâtiment'],
  cours: {
    intro: 'Une gestion technique du bâtiment (GTB) relie des sondes, des compteurs, des régulateurs et un poste de supervision. Dans un hôpital en service, on ne peut pas ouvrir tous les plafonds pour passer des câbles.<br/><br/>Pour chaque liaison, le technicien choisit donc un support : un câble, la radio, le réseau électrique existant ou la fibre.',
    principe: 'Le <strong>média</strong> est le support qui transporte l\'information. Quatre familles sont courantes dans le bâtiment.<br/><br/><strong>Paire torsadée.</strong> Deux fils de cuivre torsadés transportent un signal électrique. La torsion annule une grande partie des perturbations. C\'est la solution la plus fiable, mais il faut tirer un câble.<br/><br/><strong>Radio.</strong> Aucun câble à poser : idéal en rénovation. Les murs épais et le métal affaiblissent le signal, et les sondes sans fil ont une pile à remplacer.<br/><br/><strong>Courant porteur en ligne (CPL).</strong> Un signal rapide est ajouté sur les fils du réseau 230 V. Aucun câble à tirer, mais la qualité dépend du réseau électrique et des appareils branchés.<br/><br/><strong>Fibre optique.</strong> La lumière remplace le courant. Elle porte loin, avec un très grand débit, et ne craint pas les perturbations électriques. Son raccordement demande un outillage spécial.<br/><br/>Un même bâtiment utilise souvent plusieurs médias à la fois.',
    diagram: {
      title: 'Quatre supports autour d\'une GTB',
      svg: `
        <svg viewBox="0 0 360 300" role="img" aria-labelledby="d11-t d11-d">
        <title id="d11-t">Quatre médias de communication reliés à un automate de GTB</title>
        <desc id="d11-d">À gauche, un automate de GTB. Quatre liaisons partent vers la droite : une paire torsadée vers un régulateur de CTA, une liaison radio vers une sonde, un courant porteur en ligne vers un compteur électrique, une fibre optique vers un autre bâtiment.</desc>
        <rect class="trait" x="10" y="20" width="74" height="262"/>
        <text class="texte" x="47" y="146" text-anchor="middle">Automate</text>
        <text class="texte" x="47" y="164" text-anchor="middle">GTB</text>
        <path class="trait-doux" d="M84 48c12 -12 20 -12 32 0s20 12 32 0s20 -12 32 0s20 12 32 0s20 -12 28 0M84 48c12 12 20 12 32 0s20 -12 32 0s20 12 32 0s20 -12 32 0s20 12 28 0"/>
        <path class="trait-doux" d="M84 120H100M100 120V106M94 106H106"/>
        <path class="froid" d="M116 110q8 10 0 20M128 104q13 16 0 32M140 98q18 22 0 44"/>
        <path class="trait-doux" d="M240 120H224M224 120V106M218 106H230"/>
        <path class="trait-doux" d="M84 186H240M84 198H240"/>
        <path class="chaud" d="M116 186q4 -12 8 0t8 0t8 0t8 0t8 0t8 0"/>
        <path class="froid" d="M84 262H240"/>
        <path class="froid" d="M150 256L160 262L150 268M170 256L180 262L170 268"/>
        <rect class="trait-doux" x="240" y="26" width="110" height="44"/>
        <rect class="trait-doux" x="240" y="98" width="110" height="44"/>
        <rect class="trait-doux" x="240" y="170" width="110" height="44"/>
        <rect class="trait-doux" x="240" y="240" width="110" height="44"/>
        <text class="texte" x="295" y="53" text-anchor="middle">Régulateur CTA</text>
        <text class="texte" x="295" y="117" text-anchor="middle">Sonde</text>
        <text class="texte" x="295" y="134" text-anchor="middle">à pile</text>
        <text class="texte" x="295" y="189" text-anchor="middle">Compteur</text>
        <text class="texte" x="295" y="206" text-anchor="middle">électrique</text>
        <text class="texte" x="295" y="267" text-anchor="middle">Autre bâtiment</text>
        <text class="accent" x="162" y="30" text-anchor="middle">Paire torsadée</text>
        <text class="accent" x="186" y="124" text-anchor="middle">Radio</text>
        <text class="accent" x="162" y="168" text-anchor="middle">CPL (fils 230 V)</text>
        <text class="accent" x="162" y="246" text-anchor="middle">Fibre optique</text>
        </svg>`,
      caption: 'Chaque liaison a son support : câble pour la fiabilité, radio ou CPL pour éviter de tirer un câble, fibre pour la distance.'
    },
    definitions: [
      { term: 'Bus de terrain', def: 'Câble partagé sur lequel plusieurs appareils communiquent à tour de rôle. On le réalise le plus souvent en paire torsadée.' },
      { term: 'Paire torsadée', def: 'Deux conducteurs de cuivre isolés et torsadés. Un blindage peut encore améliorer la protection contre les perturbations.' },
      { term: 'Radiofréquence', def: 'Transmission sans fil par ondes radio. La portée dépend beaucoup des murs et des planchers traversés.' },
      { term: 'Courant porteur en ligne', def: 'Transmission de données par un signal de fréquence élevée superposé au 50 Hz du réseau électrique.' },
      { term: 'Fibre optique', def: 'Fil de verre ou de plastique qui guide la lumière. Il transporte l\'information sans courant électrique.' },
      { term: 'Débit', def: 'Quantité d\'information transmise par seconde, en bits par seconde (bit/s). 1 Mbit/s vaut un million de bits par seconde.' },
      { term: 'Octet', def: 'Groupe de 8 bits. Les tailles de fichiers se donnent en octets, les débits en bits par seconde.' }
    ],
    formulas: [
      { tex: 't = \\dfrac{8 \\times V}{D}', legende: '$t$ : durée de transmission (s)<br/>$V$ : volume de données (Mo)<br/>$D$ : débit réel de la liaison (Mbit/s)<br/>Le 8 convertit les octets en bits.' },
      { tex: 'D_{\\text{total}} = n \\times D_{\\text{appareil}}', legende: '$n$ : nombre d\'appareils qui émettent en même temps<br/>$D_{\\text{appareil}}$ : débit de chacun (Mbit/s)' }
    ],
    method: {
      title: 'Choisir le média d\'une liaison',
      steps: [
        'Relever la distance entre les deux appareils.',
        'Estimer le débit nécessaire : quelques octets pour une sonde, plusieurs Mbit/s pour une caméra.',
        'Vérifier si un câble peut être tiré : bâtiment neuf ou occupé, gaines existantes.',
        'Repérer les obstacles et les perturbations : murs épais, armoires métalliques, moteurs, variateurs.',
        'Retenir le média le plus simple qui répond à toutes ces contraintes.'
      ]
    },
    example: {
      statement: 'Un automate de GTB envoie son historique de mesures, un fichier de 2 Mo, vers un serveur. Le débit réel mesuré sur la liaison est de 4 Mbit/s.<br/><br/>Combien de temps dure l\'envoi ?',
      steps: [
        'Conversion du volume en bits :$$8 \\times 2 = 16\\ \\text{Mbit}$$',
        'Durée de transmission :$$\\begin{aligned} t &= \\dfrac{8 \\times V}{D} = \\dfrac{16}{4} \\\\[8pt] t &= 4\\ \\text{s} \\end{aligned}$$'
      ],
      answer: 'L\'envoi dure 4 secondes. C\'est largement suffisant pour un historique envoyé une fois par jour.'
    },
    piege: '<strong>Mélanger octets et bits.</strong> Un fichier se mesure en mégaoctets (Mo), un débit en mégabits par seconde (Mbit/s). Diviser directement 2 par 4 donnerait 0,5 s, soit huit fois trop peu.<br/><br/>Autre piège : le débit annoncé sur l\'emballage est un maximum. Le débit réel dépend de la distance, des obstacles et des perturbations.',
    recap: [
      'La paire torsadée est fiable et peu sensible aux perturbations, mais il faut tirer un câble.',
      'La radio évite le câble, mais les murs et le métal l\'affaiblissent.',
      'Le CPL utilise les fils du réseau électrique, dont il subit les perturbations.',
      'La fibre convient aux longues distances et aux grands débits, sans craindre les perturbations électriques.',
      'Un octet vaut 8 bits : on convertit toujours avant de diviser un volume par un débit.'
    ]
  },
  quiz: [
    {
      q: 'Dans un hôtel occupé, il faut ajouter une sonde de température dans chaque chambre, sans ouvrir les murs. Quel média convient le mieux ?',
      options: ['La fibre optique', 'La paire torsadée', 'La radio', 'Le câble coaxial'],
      answer: 2,
      correction: 'Une sonde envoie très peu de données, et la radio évite de tirer des câbles. Les trois autres médias demandent une pose dans chaque chambre.'
    },
    {
      q: 'Comment le courant porteur en ligne transporte-t-il l\'information ?',
      options: [
        'Il ajoute un signal rapide sur les fils du 230 V',
        'Il fait varier la tension du réseau entre 0 et 230 V',
        'Il utilise un câble dédié posé près des fils 230 V',
        'Il envoie des ondes radio depuis le tableau électrique'
      ],
      answer: 0,
      correction: 'Un signal de fréquence bien plus élevée que 50 Hz se superpose au courant. Les appareils branchés continuent de fonctionner normalement, sans câble supplémentaire.'
    },
    {
      q: 'Une liaison longe des moteurs et des variateurs sur 400 m. Quel média est insensible à leurs perturbations ?',
      options: ['La paire torsadée', 'La fibre optique', 'Le CPL', 'La radio'],
      answer: 1,
      correction: 'La fibre transporte de la lumière : un champ électrique ou magnétique ne la perturbe pas. La paire torsadée blindée résiste mieux qu\'un câble simple, mais elle n\'est pas insensible.'
    },
    {
      q: 'Pourquoi torsade-t-on les deux fils d\'un câble de communication ?',
      options: [
        'Pour augmenter la section du cuivre',
        'Pour rendre le câble plus souple à poser',
        'Pour réduire la longueur totale du câble',
        'Pour réduire l\'effet des perturbations'
      ],
      answer: 3,
      correction: 'À chaque demi-tour, les fils échangent leur place : la perturbation reçue s\'annule en grande partie. La torsion augmente même un peu la longueur de cuivre.'
    },
    {
      q: 'Un fichier de 5 Mo est envoyé avec un débit réel de 10 Mbit/s. Combien de temps faut-il ?',
      options: ['0,5 s', '2 s', '4 s', '50 s'],
      answer: 2,
      correction: '$$t = \\dfrac{8 \\times 5}{10} = 4\\ \\text{s}$$La valeur 0,5 s vient d\'un oubli : les octets n\'ont pas été convertis en bits.'
    },
    {
      q: 'Une sonde radio placée dans une armoire métallique ne répond plus. Quelle est la cause la plus probable ?',
      options: [
        'Le métal arrête les ondes radio',
        'Le débit demandé est trop élevé',
        'La sonde manque de câble blindé',
        'La fréquence du réseau est de 50 Hz'
      ],
      answer: 0,
      correction: 'Une enveloppe métallique bloque presque toutes les ondes. Il faut sortir l\'antenne ou la sonde. Une sonde de température n\'a besoin que d\'un débit très faible.'
    },
    {
      q: 'Quel est l\'inconvénient propre aux sondes radio sans alimentation électrique ?',
      options: [
        'Elles mesurent moins vite que les sondes filaires',
        'Il faut remplacer leur pile de temps en temps',
        'Elles ne fonctionnent que dans un local neuf',
        'Il faut une fibre pour chaque récepteur'
      ],
      answer: 1,
      correction: 'L\'absence de fil supprime aussi l\'alimentation. Le plan de maintenance doit prévoir le remplacement des piles.'
    },
    {
      q: 'Dans une GTB, un bâtiment utilise à la fois un bus filaire, de la radio et une fibre. Que faut-il en penser ?',
      options: [
        'C\'est impossible, un seul média est permis',
        'C\'est une solution provisoire de chantier',
        'Il faut alors une supervision par média',
        'C\'est courant, chaque liaison a ses contraintes'
      ],
      answer: 3,
      correction: 'Le média se choisit liaison par liaison. Des équipements d\'interface, comme les convertisseurs et les passerelles, relient ensuite le tout à une seule supervision.'
    }
  ],
  exercices: [
    {
      titre: 'Durée d\'un transfert de données',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Chaque nuit, l\'automate de GTB d\'un lycée envoie ses mesures à un serveur par une liaison CPL', v: [3, 30], d: [4, 20] },
          { t: 'Un technicien met à jour à distance le régulateur d\'une CTA par une liaison radio', v: [2, 18], d: [1, 6] },
          { t: 'Le concentrateur de compteurs d\'une résidence transmet ses relevés par un réseau mobile', v: [1, 12], d: [2, 10] }
        ]);
        const V = randFloat(cas.v[0], cas.v[1], 1), Dd = rand(cas.d[0], cas.d[1]);
        const t = parseFloat((8 * V / Dd).toFixed(1));
        return {
          statement: `${cas.t}. Le fichier pèse ${nb(V, 1)} Mo. Le débit réel mesuré sur la liaison est de ${Dd} Mbit/s.<br/><br/>Le technicien veut savoir combien de temps la liaison sera occupée.<br/><br/><strong>Combien de temps dure le transfert, en s, arrondi au dixième ?</strong>`,
          answer: t, tolerance: Math.max(0.06, 0.01 * t), unit: 's',
          pieges: [V / Dd, V / (8 * Dd), 10 * V / Dd],
          hint: 'Le fichier est en mégaoctets et le débit en mégabits par seconde. Un octet contient 8 bits.',
          solution: [
            `Volume en mégabits :$$8 \\times ${fr(V, 1)} = ${fr(8 * V, 1)}\\ \\text{Mbit}$$`,
            `Durée du transfert :$$\\begin{aligned} t &= \\dfrac{${fr(8 * V, 1)}}{${Dd}} \\\\[8pt] t &= ${fr(t, 1)}\\ \\text{s} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Débit à prévoir pour des caméras',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Un parking souterrain', n: [12, 30] },
          { t: 'Une plateforme logistique', n: [30, 80] },
          { t: 'Un collège', n: [6, 16] }
        ]);
        const n = rand(cas.n[0], cas.n[1]), d = rand(3, 8), u = pick([60, 70, 75, 80]);
        const D1 = n * d, Dn = Math.round(D1 / (u / 100));
        return {
          statement: `${cas.t} reçoit ${n} caméras. Chacune envoie en permanence une image qui occupe ${d} Mbit/s. Toutes les images passent par la même liaison vers l'enregistreur.<br/><br/>Pour garder une réserve, on ne veut pas utiliser plus de ${u} % du débit de cette liaison.<br/><br/><strong>Quel débit minimal la liaison doit-elle avoir, en Mbit/s, arrondi à l'unité ?</strong>`,
          answer: Dn, tolerance: Math.max(1, 0.01 * Dn), unit: 'Mbit/s',
          pieges: [D1, D1 * u / 100],
          hint: 'Calcule d\'abord le débit de toutes les caméras. Ce débit ne doit représenter qu\'une partie du débit de la liaison : la liaison doit donc être plus grande.',
          solution: [
            `Débit de toutes les caméras :$$${n} \\times ${d} = ${D1}\\ \\text{Mbit/s}$$`,
            `Ce débit représente ${u} % de celui de la liaison :$$\\begin{aligned} D &= \\dfrac{${D1}}{${fr(u / 100, 2)}} \\\\[8pt] D &= ${Dn}\\ \\text{Mbit/s} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Deux supports pour la ventilation nocturne',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2026',
      enonce: 'Dans un immeuble de bureaux rénové, des fenêtres motorisées s\'ouvrent la nuit pour rafraîchir les locaux. Deux modules d\'entrées et de sorties commandent les moteurs et lisent les sondes de deux zones.<br/><br/>Les deux modules sont reliés entre eux par une liaison Modbus RS485, sur une paire torsadée. Un seul des deux est relié à la GTB, par le réseau Ethernet du bâtiment.<br/><br/><strong>1. Quel est l\'intérêt de relier un seul module au réseau Ethernet ?<br/>2. Pourquoi la paire torsadée convient-elle entre les deux modules ?<br/>3. Que devient chaque zone si la liaison RS485 est coupée ?</strong>',
      correction: [
        '<strong>1.</strong> On n\'occupe qu\'une prise réseau et une adresse pour les deux zones. Le module relié transmet aussi les informations du second.',
        '<strong>2.</strong> Les échanges sont petits : quelques températures et des ordres d\'ouverture. Un débit faible suffit. La paire torsadée résiste bien aux perturbations et peut parcourir plusieurs centaines de mètres.',
        '<strong>3.</strong> La zone câblée sur le module relié à Ethernet reste visible et commandée. L\'autre module ne reçoit plus d\'ordre et ne transmet plus ses mesures : la GTB doit signaler un défaut de communication.'
      ]
    },
    {
      titre: 'Choisir quatre liaisons',
      type: 'libre',
      source: null,
      enonce: 'Un lycée rénove sa gestion technique. Quatre liaisons sont à créer :<br/><br/>A. une sonde d\'humidité dans une salle classée, aux murs épais de 20 cm, à 15 m du récepteur ;<br/>B. un régulateur de chaufferie dans un local neuf, à 40 m de l\'automate, près de pompes à variateur ;<br/>C. la liaison informatique entre deux bâtiments distants de 350 m ;<br/>D. un compteur électrique placé dans un tableau, dans une cave où aucun câble de communication n\'arrive.<br/><br/><strong>Propose un média pour chaque liaison et justifie-le. Indique une vérification à faire avant la pose quand c\'est utile.</strong>',
      correction: [
        '<strong>A. Radio.</strong> On ne peut pas percer ni poser de câble apparent dans une salle classée. Il faut mesurer le signal sur place avant de valider, car les murs épais l\'affaiblissent.',
        '<strong>B. Paire torsadée blindée.</strong> Le local est neuf, le câble se pose facilement. Le blindage protège des perturbations des variateurs. On éloigne aussi ce câble des câbles de puissance.',
        '<strong>C. Fibre optique.</strong> La distance dépasse les 100 m d\'une liaison Ethernet en cuivre. La fibre évite aussi les problèmes électriques entre deux bâtiments.',
        '<strong>D. CPL.</strong> Le compteur est déjà relié au réseau électrique. Il faut faire un essai, car d\'autres appareils peuvent perturber le signal. La radio serait difficile depuis une cave.'
      ]
    }
  ],
  probleme: {
    context: 'L\'exploitant d\'un centre administratif ajoute trois équipements à sa GTB : une sonde de température dans un local sans gaine technique, un compteur d\'énergie situé dans le tableau électrique principal, et une caméra à 150 m du poste de supervision.<br/><br/>La caméra envoie en permanence 6 Mbit/s. Une liaison CPL testée sur place donne un débit réel de 8 Mbit/s, qui tombe à 3 Mbit/s quand les ascenseurs fonctionnent.',
    tasks: [
      'Choisir un média pour la sonde et justifier.',
      'Choisir un média pour le compteur et justifier.',
      'Le CPL peut-il convenir à la caméra ? Proposer un meilleur média.',
      'Calculer le volume de données envoyé par la caméra en une heure, en Go (1 Go = 1 000 Mo).',
      'Expliquer pourquoi un seul média pour les trois équipements serait un mauvais choix.'
    ],
    solutions: [
      'La radio. Le local n\'a pas de gaine technique, et une sonde envoie très peu de données. Il faut vérifier la qualité du signal sur place.',
      'Le CPL. Le compteur est déjà dans le tableau électrique, et un relevé demande un débit très faible : la baisse à 3 Mbit/s ne gêne pas.',
      'Non. Le débit tombe à 3 Mbit/s, moins que les 6 Mbit/s nécessaires : l\'image serait coupée. La fibre optique convient : elle franchit 150 m, au-delà des 100 m d\'une liaison Ethernet en cuivre, avec un débit très supérieur au besoin.',
      '$$\\begin{aligned} V &= \\dfrac{6 \\times 3600}{8} \\\\[8pt] V &= 2700\\ \\text{Mo} = 2{,}7\\ \\text{Go} \\end{aligned}$$',
      'Les contraintes sont différentes : accès difficile pour la sonde, présence du réseau électrique pour le compteur, distance et débit pour la caméra. La fibre partout serait coûteuse, et la radio ou le CPL partout ne suffiraient pas à la caméra.'
    ],
    finalAnswer: 'Radio pour la sonde, CPL pour le compteur, fibre optique pour la caméra. La caméra envoie 2,7 Go par heure : c\'est elle qui impose le média le plus performant.'
  }
});
