/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-d2-1-reseaux-informatiques.js
   Génie climatique : réseaux informatiques
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-d2-1-reseaux-informatiques',
  level: 3,
  subject: 'fed',
  programmes: ['fed'],
  title: 'Réseaux informatiques',
  subtitle: 'Topologie, équipements, câblage et adressage IP pour raccorder une GTB',
  keywords: ['Topologie', 'Commutateur', 'Brassage', 'Adresse IP', 'Masque de sous-réseau', 'Compatibilité électromagnétique'],
  cours: {
    intro: 'L\'automate d\'une chaufferie doit être raccordé au réseau informatique d\'un collège pour envoyer ses alarmes. L\'informaticien demande au technicien combien de prises il lui faut, et lui remet une adresse IP et un masque.<br/><br/>Pour dialoguer avec lui et mettre l\'automate en service, il faut connaître les bases d\'un réseau.',
    principe: '<strong>L\'organisation.</strong> Dans un réseau en <strong>étoile</strong>, chaque appareil a son propre câble jusqu\'à un commutateur. Un câble coupé n\'isole qu\'un appareil. Dans un réseau en <strong>bus</strong>, tous les appareils partagent la même ligne : une coupure peut toucher tout le groupe. L\'étoile domine en informatique, le bus reste courant pour les bus de terrain.<br/><br/><strong>Le câblage.</strong> Le cuivre dessert les prises, jusqu\'à 100 m. La fibre relie les baies éloignées et les bâtiments.<br/><br/><strong>L\'adressage.</strong> Chaque appareil a une adresse IP. Le <strong>masque</strong> la coupe en deux : le début désigne le réseau, la fin désigne l\'appareil. Deux appareils se parlent directement s\'ils ont la même partie réseau. Sinon, il faut un <strong>routeur</strong>.<br/><br/><strong>Les perturbations.</strong> Un câble de données posé contre un câble de puissance capte des parasites. On les éloigne, on les croise à angle droit et on relie les blindages à la terre : c\'est la compatibilité électromagnétique (CEM).',
    diagram: {
      title: 'Réseau en étoile et réseau en bus',
      svg: `
        <svg viewBox="0 0 360 330" role="img" aria-labelledby="d21-t d21-d">
        <title id="d21-t">Topologie en étoile et topologie en bus</title>
        <desc id="d21-d">En haut, quatre appareils sont reliés chacun par leur propre câble à un commutateur central. Une croix marque un câble coupé : un seul appareil est isolé. En bas, quatre appareils sont reliés à une même ligne. Une croix marque la ligne coupée : les appareils situés après la coupure ne répondent plus.</desc>
        <text class="accent" x="10" y="18">En étoile</text>
        <rect class="trait" x="130" y="76" width="100" height="32"/>
        <text class="texte" x="180" y="97" text-anchor="middle">Commutateur</text>
        <path class="trait-doux" d="M130 84L84 52M130 100L84 134M230 84L276 52M230 100L276 134"/>
        <rect class="trait-doux" x="14" y="34" width="70" height="30"/>
        <rect class="trait-doux" x="14" y="120" width="70" height="30"/>
        <rect class="trait-doux" x="276" y="34" width="70" height="30"/>
        <rect class="trait-doux" x="276" y="120" width="70" height="30"/>
        <text class="texte" x="49" y="54" text-anchor="middle">CTA</text>
        <text class="texte" x="49" y="140" text-anchor="middle">Chaudière</text>
        <text class="texte" x="311" y="54" text-anchor="middle">Poste</text>
        <text class="texte" x="311" y="140" text-anchor="middle">Compteur</text>
        <path class="chaud" d="M246 60L260 76M260 60L246 76"/>
        <text class="texte-doux" x="180" y="168" text-anchor="middle">Câble coupé : un seul appareil isolé</text>
        <text class="accent" x="10" y="204">En bus</text>
        <path class="trait" d="M14 232H346"/>
        <path class="trait-doux" d="M49 232V256M137 232V256M223 232V256M311 232V256"/>
        <rect class="trait-doux" x="14" y="256" width="70" height="30"/>
        <rect class="trait-doux" x="102" y="256" width="70" height="30"/>
        <rect class="trait-doux" x="188" y="256" width="70" height="30"/>
        <rect class="trait-doux" x="276" y="256" width="70" height="30"/>
        <text class="texte" x="49" y="276" text-anchor="middle">Maître</text>
        <text class="texte" x="137" y="276" text-anchor="middle">Sonde 1</text>
        <text class="texte" x="223" y="276" text-anchor="middle">Sonde 2</text>
        <text class="texte" x="311" y="276" text-anchor="middle">Sonde 3</text>
        <path class="chaud" d="M173 224L187 240M187 224L173 240"/>
        <text class="texte-doux" x="180" y="312" text-anchor="middle">Ligne coupée : les sondes 2 et 3 isolées</text>
        </svg>`,
      caption: 'La croix marque une coupure. L\'étoile limite la panne à un appareil, le bus économise du câble.'
    },
    definitions: [
      { term: 'Commutateur (switch)', def: 'Équipement central d\'un réseau en étoile. Il envoie chaque message seulement vers l\'appareil concerné.' },
      { term: 'Routeur', def: 'Équipement qui relie des réseaux différents, par exemple le réseau de la GTB et Internet.' },
      { term: 'Brassage', def: 'Raccordement, dans une baie, des prises du bâtiment aux équipements actifs à l\'aide de cordons courts.' },
      { term: 'Adresse IP', def: 'Numéro qui identifie un appareil sur un réseau. En version 4, elle compte 32 bits, écrits en quatre nombres de 0 à 255.' },
      { term: 'Masque de sous-réseau', def: 'Il indique combien de bits désignent le réseau. Le masque 255.255.255.0 se note aussi /24 : 24 bits pour le réseau, 8 pour les appareils.' },
      { term: 'Adresse de diffusion', def: 'Dernière adresse d\'un sous-réseau. Un message envoyé à cette adresse est reçu par tous les appareils du sous-réseau.' },
      { term: 'Compatibilité électromagnétique', def: 'Capacité d\'un appareil à fonctionner près des autres sans les perturber et sans être perturbé.' }
    ],
    formulas: [
      { tex: 'n = 32 - m', legende: '$n$ : nombre de bits réservés aux appareils<br/>$m$ : nombre de bits du réseau, celui de la notation /24 par exemple' },
      { tex: 'N = 2^n - 2', legende: '$N$ : nombre d\'adresses utilisables pour des appareils<br/>On retire 2 adresses : celle du réseau et celle de diffusion.' }
    ],
    method: {
      title: 'Vérifier qu\'un sous-réseau convient',
      steps: [
        'Compter les appareils à raccorder, puis ajouter une réserve.',
        'Lire le masque et en déduire le nombre de bits réservés aux appareils.',
        'Calculer le nombre d\'adresses utilisables, sans oublier de retirer 2.',
        'Comparer avec le besoin, réserve comprise.',
        'Compter aussi les ports du commutateur : un port par appareil, plus la liaison vers le reste du réseau.'
      ]
    },
    example: {
      statement: 'L\'informaticien d\'un lycée réserve à la GTB le sous-réseau 192.168.40.0 /26. Il faut raccorder 45 appareils et garder 10 % de réserve.<br/><br/>Ce sous-réseau suffit-il ?',
      steps: [
        'Besoin avec la réserve :$$45 \\times 1{,}10 = 49{,}5$$Il faut 50 adresses.',
        'Bits réservés aux appareils :$$n = 32 - 26 = 6$$',
        'Adresses utilisables :$$\\begin{aligned} N &= 2^6 - 2 \\\\[8pt] N &= 64 - 2 = 62 \\end{aligned}$$'
      ],
      answer: '62 adresses sont disponibles pour un besoin de 50 : le sous-réseau suffit. Les appareils prendront les adresses de 192.168.40.1 à 192.168.40.62.'
    },
    piege: '<strong>Oublier de retirer 2 adresses.</strong> La première adresse désigne le réseau lui-même, la dernière sert à la diffusion. Aucune des deux ne peut être donnée à un appareil.<br/><br/>Autre piège : croire que deux appareils branchés sur le même commutateur communiquent forcément. Si leurs adresses ne sont pas dans le même sous-réseau, ils s\'ignorent sans routeur.',
    recap: [
      'En étoile, chaque appareil a son câble jusqu\'au commutateur : une coupure n\'isole que lui.',
      'En bus, une ligne unique est partagée : moins de câble, mais une coupure touche plusieurs appareils.',
      'Le masque sépare la partie réseau et la partie appareil d\'une adresse IP.',
      'Un sous-réseau offre $2^n - 2$ adresses, avec $n$ bits pour les appareils.',
      'On éloigne les câbles de données des câbles de puissance pour limiter les perturbations.'
    ]
  },
  quiz: [
    {
      q: 'Dans un réseau en étoile, le câble d\'une caméra est sectionné. Que se passe-t-il ?',
      options: ['Tout le réseau s\'arrête', 'Seule la caméra est isolée', 'Les appareils voisins sont isolés', 'Le commutateur s\'éteint'],
      answer: 1,
      correction: 'Chaque appareil a son propre câble. C\'est en bus qu\'une coupure peut isoler plusieurs appareils. En étoile, c\'est la panne du commutateur qui arrête tout le groupe.'
    },
    {
      q: 'Un sous-réseau garde 4 bits pour les appareils. Combien d\'appareils peut-il accueillir ?',
      options: ['16', '8', '14', '6'],
      answer: 2,
      correction: '$$N = 2^4 - 2 = 14$$16 est le nombre total d\'adresses, avant de retirer l\'adresse du réseau et celle de diffusion.'
    },
    {
      q: 'Combien d\'appareils peut contenir un sous-réseau /24 ?',
      options: ['254', '24', '256', '22'],
      answer: 0,
      correction: 'Il reste $32 - 24 = 8$ bits :$$N = 2^8 - 2 = 254$$256 oublie les deux adresses réservées.'
    },
    {
      q: 'Un automate a l\'adresse 192.168.10.20 /24, un poste a l\'adresse 192.168.11.30 /24. Ils sont sur le même commutateur. Pourquoi ne communiquent-ils pas ?',
      options: [
        'Le commutateur n\'accepte que des ordinateurs',
        'Leurs derniers nombres sont trop éloignés',
        'Le masque /24 interdit les automates',
        'Ils appartiennent à deux sous-réseaux'
      ],
      answer: 3,
      correction: 'Avec /24, les trois premiers nombres désignent le réseau : 192.168.10 et 192.168.11 sont différents. Il faut corriger une adresse ou passer par un routeur.'
    },
    {
      q: 'À quoi sert le brassage dans une baie ?',
      options: [
        'À mélanger les signaux de plusieurs câbles',
        'À changer l\'usage d\'une prise sans recâbler',
        'À augmenter le débit de la liaison',
        'À filtrer les messages dangereux'
      ],
      answer: 1,
      correction: 'Un simple cordon relie la prise à l\'équipement voulu. Le câble posé dans les murs ne bouge pas, et le débit n\'est pas modifié.'
    },
    {
      q: 'Un câble réseau doit traverser un chemin de câbles de puissance. Quelle disposition limite les perturbations ?',
      options: [
        'Le poser contre les câbles de puissance',
        'L\'enrouler autour du câble de puissance',
        'Le croiser à angle droit',
        'Le faire courir en parallèle, sans blindage'
      ],
      answer: 2,
      correction: 'À angle droit, la longueur exposée est minimale, donc le couplage est faible. Un long parcours parallèle, même sans contact, est la situation la plus défavorable.'
    },
    {
      q: 'Quel équipement permet à la GTB d\'envoyer un courriel d\'alarme à l\'extérieur du bâtiment ?',
      options: ['Le routeur', 'Le panneau de brassage', 'Le masque de sous-réseau', 'Le blindage du câble'],
      answer: 0,
      correction: 'Le routeur relie le réseau du bâtiment à un autre réseau, ici Internet. Le panneau de brassage ne fait que raccorder des câbles.'
    },
    {
      q: 'Une liaison de 250 m doit relier deux baies. Quel support choisir ?',
      options: [
        'Un câble cuivre en un seul tronçon',
        'Un cordon de brassage plus long',
        'Deux câbles cuivre en parallèle',
        'Une fibre optique'
      ],
      answer: 3,
      correction: 'Une liaison Ethernet en cuivre est limitée à 100 m. La fibre franchit cette distance sans difficulté. Doubler le câble cuivre ne change pas sa portée.'
    }
  ],
  exercices: [
    {
      titre: 'Adresses disponibles dans un sous-réseau',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Dans un hôpital, l\'informaticien réserve un sous-réseau aux automates de CTA', m: [24, 25, 26] },
          { t: 'Dans une piscine, l\'informaticien réserve un sous-réseau aux équipements de la chaufferie', m: [27, 28, 29] },
          { t: 'Dans un musée, l\'informaticien réserve un sous-réseau aux caméras', m: [25, 26, 27] }
        ]);
        const m = pick(cas.m), n = 32 - m, N = Math.pow(2, n) - 2, r = rand(0, 60);
        return {
          statement: `${cas.t}. Il communique au technicien l'adresse du réseau, 10.20.${r}.0, et le masque /${m}.<br/><br/>Avant de commander les appareils, le technicien veut savoir combien il pourra en raccorder.<br/><br/><strong>Combien d'appareils ce sous-réseau peut-il accueillir au maximum ?</strong>`,
          answer: N, tolerance: 0.5, unit: 'appareils',
          pieges: [N + 2, N + 1, m],
          hint: `Une adresse IPv4 compte 32 bits, dont ${m} pour le réseau. N'oublie pas les deux adresses réservées.`,
          solution: [
            `Bits disponibles pour les appareils :$$n = 32 - ${m} = ${n}$$`,
            `Adresses utilisables :$$\\begin{aligned} N &= 2^{${n}} - 2 \\\\[4pt] N &= ${N + 2} - 2 = ${N} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Nombre de commutateurs à prévoir',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Un étage de clinique', n: [40, 95] },
          { t: 'Un bâtiment de formation', n: [60, 130] },
          { t: 'Un petit siège social', n: [30, 70] }
        ]);
        let n, r, b, k, brut;
        do { n = rand(cas.n[0], cas.n[1]); r = pick([10, 15, 20, 25]); b = Math.ceil(n * (100 + r) / 100); brut = b / 23; k = Math.ceil(brut); }
        while (k === Math.floor(brut) || k === Math.ceil(n / 24));
        return {
          statement: `${cas.t} compte ${n} appareils à raccorder au réseau : postes, téléphones et automates de GTB. Le cahier des charges impose ${r} % de ports libres en plus.<br/><br/>On installe des commutateurs de 24 ports. Sur chacun, un port sert à la liaison avec le reste du réseau : il reste 23 ports pour les appareils.<br/><br/><strong>Combien de commutateurs faut-il installer ?</strong>`,
          answer: k, tolerance: 0.2, unit: '',
          pieges: [Math.ceil(n / 24), k - 1],
          hint: 'Calcule d\'abord le nombre de ports avec la réserve. Un commutateur entamé compte pour un commutateur entier.',
          solution: [
            `Ports nécessaires avec la réserve :$$${n} \\times ${fr(1 + r / 100, 2)} = ${fr(n * (100 + r) / 100, 2)}$$On prévoit donc ${b} ports.`,
            `Nombre de commutateurs :$$\\dfrac{${b}}{23} \\approx ${fr(brut, 2)}$$`,
            `On arrondit à l'entier supérieur :$$${k}\\ \\text{commutateurs}$$`
          ]
        };
      }
    },
    {
      titre: 'Adressage d\'un automate de chaufferie',
      type: 'libre',
      source: null,
      enonce: 'L\'informaticien d\'un collège donne ces consignes pour la chaufferie : réseau 192.168.50.0, masque 255.255.255.0, routeur en 192.168.50.254. Les adresses de 192.168.50.1 à 192.168.50.20 sont déjà prises.<br/><br/>Un apprenti propose trois adresses pour le nouvel automate : 192.168.50.255, 192.168.5.30 et 192.168.50.12.<br/><br/><strong>1. Explique pourquoi chacune des trois propositions ne convient pas.<br/>2. Propose une adresse correcte.<br/>3. L\'automate doit envoyer ses alarmes par Internet. Quel autre réglage faut-il renseigner ?</strong>',
      correction: [
        '<strong>1.</strong> 192.168.50.255 est l\'adresse de diffusion du sous-réseau : elle est réservée.<br/><br/>192.168.5.30 n\'appartient pas au réseau 192.168.50. L\'automate ne serait pas joignable directement.<br/><br/>192.168.50.12 est déjà utilisée : deux appareils auraient la même adresse.',
        '<strong>2.</strong> Toute adresse de 192.168.50.21 à 192.168.50.253 convient, par exemple 192.168.50.30. Il faut la faire enregistrer par l\'informaticien.',
        '<strong>3.</strong> L\'adresse du routeur, appelée passerelle par défaut : 192.168.50.254. Sans elle, l\'automate ne peut parler qu\'aux appareils de son sous-réseau.'
      ]
    },
    {
      titre: 'Architecture d\'une gestion centralisée rénovée',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2022',
      enonce: 'Dans un complexe industriel, la gestion technique est rénovée. Deux automates neufs sont raccordés au poste de supervision par le réseau IP. Deux automates anciens, conservés, sont reliés aux automates neufs par le bus de terrain de leur fabricant. Deux compteurs électriques sont reliés à un automate neuf par un bus RS485, en Modbus.<br/><br/><strong>1. Classe les trois types de liaison : réseau informatique ou bus de terrain.<br/>2. Par quel chemin l\'index d\'un compteur arrive-t-il au poste de supervision ?<br/>3. Un automate neuf tombe en panne. Quelles informations risque-t-on de perdre ?<br/>4. Quel est l\'intérêt d\'avoir conservé les automates anciens ?</strong>',
      correction: [
        '<strong>1.</strong> La liaison IP entre le poste et les automates neufs est un réseau informatique, câblé en étoile sur un commutateur. Le bus du fabricant et le bus RS485 sont des bus de terrain.',
        '<strong>2.</strong> Du compteur à l\'automate neuf par le bus RS485, en Modbus. Puis de l\'automate au poste de supervision par le réseau IP.',
        '<strong>3.</strong> Les informations de ses propres sondes, et celles de tous les appareils reliés au bus par son intermédiaire : compteurs ou automates anciens.',
        '<strong>4.</strong> On évite de les remplacer et de refaire leur câblage : le coût et la durée des travaux diminuent. Les automates neufs font le lien avec la supervision.'
      ]
    }
  ],
  probleme: {
    context: 'Un immeuble de 5 étages doit raccorder sa GTB au réseau informatique. Chaque étage compte 25 équipements : régulateurs, passerelles et compteurs. L\'informaticien propose un sous-réseau /27 par étage.<br/><br/>Le local technique de chaque étage reçoit un commutateur. Le local informatique se trouve au rez-de-chaussée, à 130 m du local technique le plus éloigné.',
    tasks: [
      'Calculer le nombre d\'adresses utilisables dans un sous-réseau /27.',
      'Ce choix convient-il pour un étage ? Donner la réserve, en nombre et en pourcentage du besoin.',
      'Un commutateur de 24 ports suffit-il par étage ? Justifier.',
      'Quel câble choisir vers le local informatique, pour l\'étage le plus éloigné ?',
      'Donner deux avantages d\'un sous-réseau par étage.'
    ],
    solutions: [
      '$$\\begin{aligned} n &= 32 - 27 = 5 \\\\[8pt] N &= 2^5 - 2 = 30 \\end{aligned}$$',
      'Oui. Il reste :$$30 - 25 = 5\\ \\text{adresses}$$La réserve est de :$$\\dfrac{5}{25} = 20\\ \\%$$Il faut garder à l\'esprit que le routeur utilise souvent une de ces adresses.',
      'Non. Il faut 25 ports pour les équipements, plus un port pour la liaison vers le local informatique, soit 26 ports. Il faut un modèle de 48 ports, ou deux de 24 ports.',
      'La fibre optique : 130 m dépassent les 100 m d\'une liaison Ethernet en cuivre.',
      'Une panne ou une erreur d\'adressage reste limitée à un étage et se trouve plus vite. Les messages de diffusion ne circulent que dans l\'étage. On peut aussi donner des droits d\'accès différents à chaque étage.'
    ],
    finalAnswer: 'Un sous-réseau /27 offre 30 adresses pour 25 équipements, soit 5 en réserve. Un commutateur de 24 ports ne suffit pas, et la liaison de 130 m se fait en fibre optique.'
  }
});
