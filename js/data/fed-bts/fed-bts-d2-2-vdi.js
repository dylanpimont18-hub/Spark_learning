/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-d2-2-vdi.js
   Génie climatique : VDI : voix, données, images
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-d2-2-vdi',
  level: 3,
  subject: 'fed',
  programmes: ['fed'],
  title: 'VDI : voix, données, images',
  subtitle: 'Câblage structuré, catégories de câbles, baie de brassage et débit',
  keywords: ['VDI', 'Câblage structuré', 'RJ45', 'Catégorie 6A', 'Baie de brassage', 'Alimentation par le câble réseau'],
  cours: {
    intro: 'Un plateau de bureaux est livré vide. Personne ne sait encore où seront les téléphones, les ordinateurs et les caméras. Le câblage doit pourtant être posé avant les cloisons.<br/><br/>La réponse est le câblage VDI : partout la même prise, reliée à une baie. On décide de l\'usage plus tard.',
    principe: '<strong>Une prise pour tout.</strong> La voix, les données et les images circulent sous forme numérique sur le même type de câble. Chaque prise murale RJ45 est reliée par son propre câble à une <strong>baie de brassage</strong>.<br/><br/><strong>Le choix se fait dans la baie.</strong> Un cordon court relie l\'arrivée de la prise au commutateur. Pour changer l\'usage d\'une prise, on change ce cordon ou le réglage du port. Le câble dans les murs ne bouge pas.<br/><br/><strong>La distance.</strong> En cuivre, une liaison complète ne dépasse pas 100 m : 90 m de câble fixe au maximum, le reste pour les cordons. Au-delà, on utilise la fibre.<br/><br/><strong>La catégorie.</strong> Elle indique la qualité du câble. Les catégories 5e et 6 transportent 1 Gbit/s sur 100 m. La catégorie 6A transporte 10 Gbit/s sur la même distance. Toute la liaison doit être de la même catégorie : un seul élément plus faible limite l\'ensemble.<br/><br/><strong>L\'alimentation.</strong> Le câble peut aussi alimenter l\'appareil, par exemple un téléphone ou une caméra. On évite ainsi une prise de courant.',
    diagram: {
      title: 'De la prise murale au commutateur',
      svg: `
        <svg viewBox="0 0 360 290" role="img" aria-labelledby="d22-t d22-d">
        <title id="d22-t">Liaison VDI entre les prises murales et la baie de brassage</title>
        <desc id="d22-d">À gauche, trois prises RJ45 desservent un téléphone, un ordinateur et une caméra. Chacune est reliée par un câble fixe de 90 m au maximum au panneau de brassage de la baie. Des cordons relient le panneau au commutateur. Une fibre optique part du commutateur vers une autre baie.</desc>
        <rect class="trait-doux" x="10" y="40" width="84" height="32"/>
        <rect class="trait-doux" x="10" y="96" width="84" height="32"/>
        <rect class="trait-doux" x="10" y="152" width="84" height="32"/>
        <text class="texte" x="52" y="61" text-anchor="middle">Téléphone</text>
        <text class="texte" x="52" y="117" text-anchor="middle">Ordinateur</text>
        <text class="texte" x="52" y="173" text-anchor="middle">Caméra</text>
        <path class="trait-doux" d="M94 56H108M94 112H108M94 168H108"/>
        <path class="trait" d="M108 49h14v14h-14zM108 105h14v14h-14zM108 161h14v14h-14z"/>
        <path class="froid" d="M122 56H236M122 112H236M122 168H236"/>
        <rect class="pointille" x="222" y="22" width="130" height="224"/>
        <text class="accent" x="287" y="16" text-anchor="middle">Baie</text>
        <rect class="trait" x="236" y="40" width="22" height="146"/>
        <rect class="trait" x="318" y="40" width="22" height="146"/>
        <path class="chaud" d="M258 56C280 56 296 112 318 112M258 112C280 112 296 56 318 56M258 168H318"/>
        <path class="froid" d="M329 186V268H122"/>
        <path class="froid" d="M150 262L140 268L150 274"/>
        <text class="texte-doux" x="170" y="46" text-anchor="middle">Câble fixe</text>
        <text class="texte-doux" x="170" y="102" text-anchor="middle">90 m maxi</text>
        <text class="texte-doux" x="115" y="206" text-anchor="middle">Prises RJ45</text>
        <text class="texte" x="234" y="206">Panneau</text><text class="texte" x="323" y="228" text-anchor="end">Commutateur</text>
        <text class="texte-doux" x="288" y="159" text-anchor="middle">Cordons</text>
        <text class="texte" x="114" y="286">Fibre vers une autre baie</text>
        </svg>`,
      caption: 'Les câbles fixes arrivent sur le panneau de brassage. Des cordons, en rouge, les relient au commutateur, à droite.'
    },
    definitions: [
      { term: 'Câblage structuré', def: 'Câblage en étoile, identique pour toutes les prises, posé sans connaître leur usage futur.' },
      { term: 'Prise RJ45', def: 'Connecteur à 8 contacts, relié aux 4 paires torsadées du câble.' },
      { term: 'Catégorie', def: 'Niveau de performance d\'un câble en cuivre et de ses connecteurs : 5e, 6, 6A.' },
      { term: 'Baie de brassage', def: 'Armoire qui regroupe les panneaux où arrivent les câbles, les commutateurs et l\'arrivée des fibres.' },
      { term: 'Panneau de brassage', def: 'Rangée de connecteurs sur laquelle les câbles fixes sont raccordés définitivement.' },
      { term: 'Alimentation par le câble réseau (PoE)', def: 'Le commutateur fournit aussi l\'énergie électrique à l\'appareil, dans la limite de la puissance qu\'il peut délivrer.' },
      { term: 'Réseau virtuel (VLAN)', def: 'Séparation logique de plusieurs réseaux sur les mêmes équipements, par exemple la voix d\'un côté et les caméras de l\'autre.' }
    ],
    formulas: [
      { tex: 't = \\dfrac{8 \\times V}{D}', legende: '$t$ : durée du transfert (s)<br/>$V$ : volume (Mo)<br/>$D$ : débit réel (Mbit/s)' },
      { tex: 'V_{\\text{jour}} = \\dfrac{D \\times 86400}{8}', legende: '$V_{\\text{jour}}$ : volume enregistré en 24 heures (Mo)<br/>$D$ : débit d\'enregistrement (Mbit/s)<br/>86 400 : nombre de secondes dans une journée' }
    ],
    method: {
      title: 'Préparer le câblage d\'un plateau',
      steps: [
        'Compter les prises nécessaires : postes, téléphones, caméras, bornes sans fil, automates de GTB.',
        'Ajouter la réserve demandée au cahier des charges.',
        'Placer la baie pour que chaque câble fixe mesure 90 m au plus.',
        'Choisir la catégorie, la même pour les câbles, les prises, les panneaux et les cordons.',
        'Compter les panneaux et les ports de commutateur, puis vérifier la puissance disponible pour les appareils alimentés par le câble.'
      ]
    },
    example: {
      statement: 'Un technicien sauvegarde 2 Go d\'images de vidéosurveillance (1 Go = 1 000 Mo). Le débit réel mesuré sur la liaison est de 640 Mbit/s.<br/><br/>Combien de temps dure la sauvegarde ?',
      steps: [
        'Volume en mégabits :$$2 \\times 1000 \\times 8 = 16000\\ \\text{Mbit}$$',
        'Durée :$$\\begin{aligned} t &= \\dfrac{16000}{640} \\\\[8pt] t &= 25\\ \\text{s} \\end{aligned}$$'
      ],
      answer: 'La sauvegarde dure 25 secondes. Au débit théorique de 1 Gbit/s, elle durerait 16 s : le débit réel est toujours un peu plus faible.'
    },
    piege: '<strong>Prendre le débit annoncé pour le débit réel.</strong> La catégorie du câble donne un maximum. Le débit obtenu dépend aussi du commutateur, des appareils et de la qualité des raccordements.<br/><br/>Autre piège : mesurer la distance à vol d\'oiseau. Le câble suit les chemins de câbles, monte et descend. C\'est cette longueur réelle qui doit rester sous 90 m.',
    recap: [
      'Le câblage VDI utilise la même prise RJ45 pour la voix, les données et les images.',
      'Chaque prise a son câble jusqu\'à la baie, et l\'usage se choisit par brassage.',
      'Une liaison en cuivre mesure 100 m au plus, dont 90 m de câble fixe.',
      'La catégorie 6A transporte 10 Gbit/s sur 100 m, les catégories 5e et 6 transportent 1 Gbit/s.',
      'L\'élément le plus faible de la liaison fixe la performance de l\'ensemble.'
    ]
  },
  quiz: [
    {
      q: 'Un bureau devient une salle de réunion. La prise du téléphone doit servir à un écran connecté. Que fait le technicien ?',
      options: [
        'Il change le brassage dans la baie',
        'Il tire un nouveau câble jusqu\'à la baie',
        'Il remplace la prise par un modèle vidéo',
        'Il pose une fibre jusqu\'à l\'écran'
      ],
      answer: 0,
      correction: 'La prise RJ45 et son câble conviennent à tous les usages. Seul le raccordement dans la baie, ou le réglage du port, est à modifier.'
    },
    {
      q: 'Le câble entre une prise et la baie mesurerait 115 m. Quelle solution respecte les limites du câblage ?',
      options: [
        'Choisir un câble de catégorie 6A',
        'Doubler le câble sur le parcours',
        'Installer une baie plus proche',
        'Raccourcir les cordons de brassage'
      ],
      answer: 2,
      correction: 'Le câble fixe est limité à 90 m, quelle que soit la catégorie. Une baie intermédiaire, reliée en fibre, règle le problème. Raccourcir les cordons ne fait gagner que quelques mètres.'
    },
    {
      q: 'Quelle catégorie de câble transporte 10 Gbit/s sur une liaison complète de 100 m ?',
      options: ['Catégorie 5e', 'Catégorie 6', 'Catégorie 3', 'Catégorie 6A'],
      answer: 3,
      correction: 'La catégorie 6A est prévue pour ce débit sur 100 m. La catégorie 6 ne l\'atteint que sur une distance plus courte.'
    },
    {
      q: 'Des câbles de catégorie 6A sont raccordés sur des prises de catégorie 5e. Quelle performance peut-on garantir ?',
      options: ['Celle de la catégorie 6', 'Celle de la catégorie 5e', 'Celle de la catégorie 6A', 'La moyenne des deux'],
      answer: 1,
      correction: 'L\'élément le plus faible limite toute la liaison. Le bon câble est ici payé pour rien tant que les prises ne sont pas remplacées.'
    },
    {
      q: 'Quel avantage apporte l\'alimentation par le câble réseau pour une caméra ?',
      options: [
        'Une image de meilleure définition',
        'Une distance de câble illimitée',
        'Aucune prise de courant près de la caméra',
        'Un débit plus élevé sur la liaison'
      ],
      answer: 2,
      correction: 'Un seul câble transporte les données et l\'énergie. La limite de 100 m reste valable, et le débit ne change pas.'
    },
    {
      q: 'Un fichier de 500 Mo est copié avec un débit réel de 400 Mbit/s. Quelle est la durée ?',
      options: ['1,25 s', '10 s', '0,8 s', '6,4 s'],
      answer: 1,
      correction: '$$t = \\dfrac{8 \\times 500}{400} = 10\\ \\text{s}$$La valeur 1,25 s oublie que le fichier est en octets et le débit en bits.'
    },
    {
      q: 'Pourquoi séparer les caméras et les postes de bureau dans deux réseaux virtuels ?',
      options: [
        'Pour isoler les accès et limiter les risques',
        'Pour utiliser deux couleurs de câble',
        'Pour allonger la portée des câbles',
        'Pour supprimer la baie de brassage'
      ],
      answer: 0,
      correction: 'Un poste piraté n\'a pas accès directement aux caméras, et leur flux ne gêne pas les bureaux. La séparation est logique : le câblage reste le même.'
    },
    {
      q: 'Deux bâtiments distants de 300 m doivent partager le même réseau. Quel support relie leurs baies ?',
      options: ['Un câble de catégorie 6A', 'Quatre câbles de catégorie 6', 'Un cordon de brassage blindé', 'Une fibre optique'],
      answer: 3,
      correction: 'Le cuivre est limité à 100 m par liaison, même en catégorie 6A. La fibre couvre cette distance et évite les perturbations électriques entre bâtiments.'
    }
  ],
  exercices: [
    {
      titre: 'Durée d\'une sauvegarde',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Le gardien d\'un musée copie les images d\'une nuit de vidéosurveillance', v: [20, 90] },
          { t: 'Une architecte envoie les plans d\'un chantier au serveur de l\'agence', v: [1, 9] },
          { t: 'Le responsable d\'un centre d\'imagerie archive les examens de la journée', v: [30, 120] }
        ]);
        const V = rand(cas.v[0], cas.v[1]), D = 10 * rand(30, 90);
        const t = parseFloat((V * 8000 / D).toFixed(1));
        return {
          statement: `${cas.t}. Le dossier pèse ${V} Go et passe par le câblage VDI du bâtiment. La prise est de catégorie 6, mais le débit réel mesuré est de ${D} Mbit/s.<br/><br/>On prend 1 Go = 1 000 Mo.<br/><br/><strong>Combien de temps dure le transfert, en s, arrondi au dixième ?</strong>`,
          answer: t, tolerance: Math.max(0.2, 0.01 * t), unit: 's',
          pieges: [V * 1000 / D, V * 8, V * 1000 / (8 * D)],
          hint: 'Convertis d\'abord les gigaoctets en mégaoctets, puis en mégabits. Utilise le débit mesuré, pas celui de la catégorie.',
          solution: [
            `Volume en mégabits :$$${V} \\times 1000 \\times 8 = ${V * 8000}\\ \\text{Mbit}$$`,
            `Durée du transfert :$$\\begin{aligned} t &= \\dfrac{${V * 8000}}{${D}} \\\\[8pt] t &= ${fr(t, 1)}\\ \\text{s} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Stockage d\'une vidéosurveillance',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Une bijouterie', n: [3, 8], d: [4, 8] },
          { t: 'Un dépôt de bus', n: [12, 32], d: [2, 5] },
          { t: 'Une mairie', n: [6, 14], d: [2, 6] }
        ]);
        const n = rand(cas.n[0], cas.n[1]), d = rand(cas.d[0], cas.d[1]), j = pick([7, 10, 15, 20]);
        const Dt = n * d, Vj = parseFloat((Dt * 86400 / 8 / 1000).toFixed(1));
        const V = parseFloat((Vj * j / 1000).toFixed(1));
        return {
          statement: `${cas.t} installe ${n} caméras qui enregistrent en continu, jour et nuit. Chaque caméra envoie ${d} Mbit/s vers l'enregistreur de la baie. Les images sont conservées ${j} jours.<br/><br/>On prend 1 To = 1 000 Go et 1 Go = 1 000 Mo.<br/><br/><strong>Quelle capacité de stockage faut-il prévoir, en To, arrondie au dixième ?</strong>`,
          answer: V, tolerance: Math.max(0.06, 0.02 * V), unit: 'To',
          pieges: [V * 8, V / n, V / j],
          hint: 'Calcule le débit total, puis le volume d\'une journée de 86 400 secondes. Divise par 8 pour passer des bits aux octets.',
          solution: [
            `Débit total des caméras :$$${n} \\times ${d} = ${Dt}\\ \\text{Mbit/s}$$`,
            `Volume d'une journée :$$\\begin{aligned} V_{\\text{jour}} &= \\dfrac{${Dt} \\times 86400}{8} = ${Dt * 10800}\\ \\text{Mo} \\\\[8pt] V_{\\text{jour}} &= ${fr(Vj, 1)}\\ \\text{Go} \\end{aligned}$$`,
            `Volume pour ${j} jours :$$\\begin{aligned} V &= ${fr(Vj, 1)} \\times ${j} = ${fr(Vj * j, 0)}\\ \\text{Go} \\\\[4pt] V &= ${fr(V, 1)}\\ \\text{To} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Puissance d\'un commutateur alimentant des appareils',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Dans une clinique', a: 'téléphones', b: 'bornes sans fil', pa: [4, 7], pb: [12, 20] },
          { t: 'Dans un entrepôt', a: 'lecteurs de badge', b: 'caméras', pa: [3, 6], pb: [8, 14] },
          { t: 'Dans un hôtel', a: 'téléphones', b: 'caméras', pa: [4, 7], pb: [8, 14] }
        ]);
        const na = rand(6, 14), nbB = rand(4, 8), pa = rand(cas.pa[0], cas.pa[1]), pb = rand(cas.pb[0], cas.pb[1]), r = pick([15, 20, 25]);
        const P = na * pa + nbB * pb, Pt = Math.round(P * (100 + r) / 100);
        return {
          statement: `${cas.t}, un commutateur alimente par le câble réseau ${na} ${cas.a} de ${pa} W et ${nbB} ${cas.b} de ${pb} W. Le bureau d'études demande une réserve de ${r} % sur la puissance totale.<br/><br/>Le technicien doit choisir un commutateur capable de fournir cette puissance.<br/><br/><strong>Quelle puissance le commutateur doit-il pouvoir fournir, en W, réserve comprise, arrondie à l'unité ?</strong>`,
          answer: Pt, tolerance: 1.5, unit: 'W',
          pieges: [P, P * (100 - r) / 100, (na + nbB) * (pa + pb)],
          hint: 'Additionne la puissance de tous les appareils. La réserve s\'ajoute ensuite à ce total.',
          solution: [
            `Puissance des appareils :$$${na} \\times ${pa} + ${nbB} \\times ${pb} = ${P}\\ \\text{W}$$`,
            `Avec la réserve :$$\\begin{aligned} P &= ${P} \\times ${fr(1 + r / 100, 2)} \\\\[4pt] P &= ${Pt}\\ \\text{W} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Contrôler un plan de câblage',
      type: 'libre',
      source: null,
      enonce: 'Une entreprise propose ce câblage pour un bâtiment de bureaux : une seule baie au rez-de-chaussée, des câbles de catégorie 6A, des prises et des panneaux de catégorie 6A, des cordons de catégorie 5e. La prise la plus éloignée se trouve à 80 m de la baie sur le plan. Le parcours réel ajoute 6 m de montée et 9 m de contournement.<br/><br/>Le client souhaite 10 Gbit/s sur tous les postes.<br/><br/><strong>1. La longueur du câble fixe est-elle acceptable ?<br/>2. Les cordons conviennent-ils ?<br/>3. Propose une nouvelle organisation.</strong>',
      correction: [
        '<strong>1.</strong> Longueur réelle :$$80 + 6 + 9 = 95\\ \\text{m}$$Elle dépasse les 90 m autorisés pour le câble fixe. La distance mesurée sur le plan était trompeuse.',
        '<strong>2.</strong> Non. Les cordons de catégorie 5e limitent toute la liaison. On ne peut pas garantir 10 Gbit/s. Il faut des cordons de catégorie 6A.',
        '<strong>3.</strong> Ajouter une seconde baie, plus proche des prises éloignées, et la relier à la première par une fibre optique. Tous les câbles fixes repassent alors sous 90 m.'
      ]
    }
  ],
  probleme: {
    context: 'Un étage neuf de bureaux compte 40 postes de travail avec deux prises chacun, 6 bornes sans fil et 4 caméras avec une prise chacune. Le cahier des charges demande 20 % de prises en réserve, un débit de 10 Gbit/s possible sur chaque prise et des panneaux de brassage de 24 ports.<br/><br/>La baie de l\'étage est à 200 m du local informatique.',
    tasks: [
      'Calculer le nombre de prises à câbler, réserve comprise.',
      'Calculer le nombre de panneaux de brassage.',
      'Choisir la catégorie des câbles et le support de la liaison vers le local informatique. Justifier.',
      'Un poste copie 600 Mo vers le serveur avec un débit réel de 400 Mbit/s. Calculer la durée.',
      'À quel moment décide-t-on qu\'une prise servira à un téléphone ou à un ordinateur ?'
    ],
    solutions: [
      'Prises nécessaires :$$40 \\times 2 + 6 + 4 = 90$$Avec la réserve :$$90 \\times 1{,}20 = 108\\ \\text{prises}$$',
      '$$\\dfrac{108}{24} = 4{,}5$$Il faut 5 panneaux.',
      'La catégorie 6A, seule à garantir 10 Gbit/s sur 100 m. Pour la liaison de 200 m, la fibre optique, car le cuivre est limité à 100 m.',
      '$$\\begin{aligned} t &= \\dfrac{8 \\times 600}{400} \\\\[8pt] t &= 12\\ \\text{s} \\end{aligned}$$',
      'À la mise en service, dans la baie. Toutes les prises sont identiques : le cordon de brassage et le réglage du port fixent l\'usage. On peut le changer lors d\'un réaménagement.'
    ],
    finalAnswer: 'Il faut 108 prises, 5 panneaux de 24 ports, du câble de catégorie 6A et une fibre vers le local informatique. La copie de 600 Mo dure 12 secondes.'
  }
});
