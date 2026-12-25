/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b5-7-organes-regulation-frigorifique.js
   Génie climatique : organes de régulation du circuit frigorifique
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b5-7-organes-regulation-frigorifique',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Organes de régulation du circuit frigorifique',
  subtitle: 'Marche du compresseur, pression de condensation, vanne à quatre voies',
  keywords: ['Tout ou rien', 'Taux de marche', 'Étages de puissance', 'Pression de condensation', 'Vanne à quatre voies', 'Arrêt par tirage au vide'],

  cours: {
    intro: 'Une chambre froide n\'a pas besoin de la même puissance à midi en août et la nuit en janvier. Pourtant, c\'est la même machine qui travaille.<br/><br/>Des organes de régulation adaptent la machine à la demande et au temps qu\'il fait. Le technicien doit savoir ce que chacun règle, et lire dans les temps de marche si l\'installation va bien.',
    principe: 'Réguler, c\'est comparer une mesure à une consigne, puis agir.<br/><br/><strong>Adapter la puissance.</strong> Le plus simple est le <strong>tout ou rien</strong> : le compresseur démarre quand la température dépasse un seuil haut et s\'arrête sous un seuil bas. L\'écart entre les deux, le <strong>différentiel</strong>, évite des démarrages trop rapprochés. Avec plusieurs compresseurs, on les met en marche l\'un après l\'autre : ce sont des <strong>étages</strong>. On peut aussi faire varier la vitesse du compresseur.<br/><br/><strong>Tenir les pressions.</strong> Par grand froid, le condenseur refroidit trop bien et la haute pression s\'effondre. Le détendeur ne laisse alors plus passer assez de fluide. On réduit donc l\'échange, souvent en ralentissant le ventilateur.<br/><br/><strong>Inverser le cycle.</strong> Sur une pompe à chaleur réversible, la vanne à quatre voies échange les rôles des deux échangeurs. Le compresseur, lui, tourne toujours dans le même sens.',
    diagram: {
      title: 'La vanne à quatre voies en chauffage et en climatisation',
      svg: `
        <svg viewBox="0 0 360 372" role="img" aria-labelledby="or-t or-d">
          <title id="or-t">Pompe à chaleur réversible en chauffage, puis en climatisation</title>
          <desc id="or-d">Deux schémas du même circuit. À gauche le compresseur, au centre la vanne à quatre voies, à droite les deux échangeurs reliés par le détendeur. En chauffage, le gaz chaud va à l'échangeur intérieur, qui est le condenseur. En climatisation, les passages se croisent dans la vanne : le gaz chaud va à l'échangeur extérieur, et l'échangeur intérieur devient l'évaporateur.</desc>
          <text class="accent" x="12" y="18" font-size="13">Chauffage</text>
          <path class="chaud" d="M36 86V58H226M296 58H334V91"/>
          <path class="froid" d="M334 109V142H296M226 142H36V114"/>
          <circle class="trait" cx="36" cy="100" r="14"/><path class="trait" d="M28 111.5L30.1 87.3M44 111.5L41.9 87.3"/><path class="trait" d="M108 46H160V154H108Z"/>
          <rect class="trait" x="226" y="45" width="70" height="26"/><path class="trait" d="M226 58L234 58L243 51L252 65L261 51L270 65L279 51L288 58L296 58"/><rect class="trait" x="226" y="129" width="70" height="26"/><path class="trait" d="M226 142L234 142L243 135L252 149L261 135L270 149L279 135L288 142L296 142"/><path class="trait" d="M340 91L328 109L340 109L328 91Z"/>
          <path class="chaud" d="M77 53.5L84 58L77 62.5"/><path class="chaud" d="M195 53.5L202 58L195 62.5"/><path class="froid" d="M197 146.5L190 142L197 137.5"/><path class="froid" d="M83 146.5L76 142L83 137.5"/>
          <text class="texte-doux" x="132" y="37" font-size="13" text-anchor="middle">Vanne 4 voies</text>
          <text class="texte" x="264" y="36" font-size="13" text-anchor="middle">Intérieur : condenseur</text>
          <text class="texte" x="241" y="174" font-size="13" text-anchor="middle">Extérieur : évaporateur</text>
          <text class="texte-doux" x="60" y="104" font-size="13">Comp.</text><text class="texte-doux" x="316" y="104" font-size="13" text-anchor="end">Détendeur</text>
          <path class="trait-doux" d="M12 188H348"/>
          <text class="accent" x="12" y="212" font-size="13">Climatisation</text>
          <path class="chaud" d="M36 280V252H108L160 336H226M296 336H334V303"/>
          <path class="froid" d="M334 285V252H296M226 252H160L108 336H36V308"/>
          <circle class="trait" cx="36" cy="294" r="14"/><path class="trait" d="M28 305.5L30.1 281.3M44 305.5L41.9 281.3"/><path class="trait" d="M108 240H160V348H108Z"/>
          <rect class="trait" x="226" y="239" width="70" height="26"/><path class="trait" d="M226 252L234 252L243 245L252 259L261 245L270 259L279 245L288 252L296 252"/><rect class="trait" x="226" y="323" width="70" height="26"/><path class="trait" d="M226 336L234 336L243 329L252 343L261 329L270 343L279 329L288 336L296 336"/><path class="trait" d="M340 285L328 303L340 303L328 285Z"/>
          <path class="chaud" d="M77 247.5L84 252L77 256.5"/><path class="chaud" d="M195 331.5L202 336L195 340.5"/><path class="froid" d="M197 256.5L190 252L197 247.5"/><path class="froid" d="M83 340.5L76 336L83 331.5"/>
          <text class="texte-doux" x="132" y="231" font-size="13" text-anchor="middle">Vanne 4 voies</text>
          <text class="texte" x="264" y="230" font-size="13" text-anchor="middle">Intérieur : évaporateur</text>
          <text class="texte" x="241" y="368" font-size="13" text-anchor="middle">Extérieur : condenseur</text>
          <text class="texte-doux" x="60" y="298" font-size="13">Comp.</text><text class="texte-doux" x="316" y="298" font-size="13" text-anchor="end">Détendeur</text>
        </svg>`,
      caption: 'Haute pression en rouge, basse pression en bleu. Au compresseur, le refoulement et l\'aspiration ne changent jamais de place.'
    },
    definitions: [
      { term: 'Régulation tout ou rien', def: 'Le compresseur est soit arrêté, soit en marche à pleine puissance. Un thermostat ou un pressostat le commande.' },
      { term: 'Différentiel', def: 'Écart entre le seuil qui met en marche et le seuil qui arrête. Un différentiel trop petit multiplie les démarrages ; trop grand, il laisse la température varier beaucoup.' },
      { term: 'Taux de marche', def: 'Part du temps pendant laquelle le compresseur fonctionne, en pourcentage de la durée du cycle.' },
      { term: 'Régulateur de pression de condensation', def: 'Dispositif qui empêche la haute pression de descendre trop bas par temps froid, en réduisant l\'échange au condenseur.' },
      { term: 'Régulateur de pression d\'évaporation', def: 'Vanne placée à la sortie d\'un évaporateur. Elle empêche sa pression, donc sa température, de descendre sous une valeur réglée.' },
      { term: 'Vanne à quatre voies', def: 'Vanne d\'inversion d\'une pompe à chaleur réversible. Elle dirige le refoulement vers l\'un ou l\'autre échangeur. Elle sert aussi à dégivrer l\'échangeur extérieur.' },
      { term: 'Arrêt par tirage au vide', def: 'Le thermostat ferme la vanne électromagnétique au lieu de couper le compresseur. Celui-ci vide l\'évaporateur, puis le pressostat basse pression l\'arrête. Aucun liquide n\'attend au redémarrage.' }
    ],
    formulas: [
      { tex: 'T_m = \\dfrac{t_{\\text{marche}}}{t_{\\text{marche}} + t_{\\text{arrêt}}} \\times 100', legende: '$T_m$ : taux de marche (%)<br/>$t_{\\text{marche}}$, $t_{\\text{arrêt}}$ : durées de marche et d\'arrêt pendant un cycle, dans la même unité' },
      { tex: 'P_{\\text{moy}} = \\dfrac{T_m}{100} \\times P_{\\text{machine}}', legende: '$P_{\\text{moy}}$ : puissance frigorifique moyenne fournie (kW)<br/>$P_{\\text{machine}}$ : puissance de la machine quand elle fonctionne (kW)' },
      { tex: 'n = \\dfrac{60}{t_{\\text{marche}} + t_{\\text{arrêt}}}', legende: '$n$ : nombre de démarrages par heure<br/>$t_{\\text{marche}}$, $t_{\\text{arrêt}}$ : durées en minutes' }
    ],
    method: {
      title: 'Juger la marche d\'un compresseur en tout ou rien',
      steps: [
        'Relever les durées de marche et d\'arrêt sur plusieurs cycles, dans des conditions stables, et noter la température extérieure.',
        'Calculer le taux de marche, puis la puissance moyenne fournie.',
        'Calculer le nombre de démarrages par heure et le comparer au maximum donné par le fabricant.',
        'Interpréter le taux avec le temps qu\'il fait : un taux élevé est normal le jour le plus chaud, pas en hiver.',
        'Chercher la cause d\'un écart : échangeur sale, manque de fluide, porte ouverte, différentiel mal réglé.'
      ]
    },
    example: {
      statement: 'Le compresseur d\'une vitrine réfrigérée fonctionne 15 minutes, puis s\'arrête 10 minutes, et recommence. En marche, la machine fournit 4 kW de froid. Le fabricant limite le compresseur à 6 démarrages par heure.<br/><br/>Quel est le taux de marche ? Quelle puissance moyenne la vitrine reçoit-elle ? La limite de démarrages est-elle respectée ?',
      steps: [
        'Taux de marche :$$\\begin{aligned} T_m &= \\dfrac{t_{\\text{marche}}}{t_{\\text{marche}} + t_{\\text{arrêt}}} \\times 100 \\\\[8pt] T_m &= \\dfrac{15}{15 + 10} \\times 100 = 60\\ \\% \\end{aligned}$$',
        'Puissance moyenne :$$P_{\\text{moy}} = 0{,}60 \\times 4 = 2{,}4\\ \\text{kW}$$',
        'Démarrages par heure :$$n = \\dfrac{60}{15 + 10} = 2{,}4$$'
      ],
      answer: 'Le taux de marche est de 60 %, et la vitrine reçoit 2,4 kW en moyenne. Avec 2,4 démarrages par heure en moyenne, la limite de 6 est respectée.'
    },
    piege: '<strong>Confondre un taux de marche faible avec des cycles courts.</strong> Un compresseur qui marche 2 minutes et s\'arrête 2 minutes a un taux de 50 %, comme un compresseur qui marche 30 minutes et s\'arrête 30 minutes.<br/><br/>Le premier démarre 15 fois par heure et s\'use vite, le second une seule fois. Le taux renseigne sur la puissance demandée. C\'est le nombre de démarrages par heure qui renseigne sur l\'usure.',
    recap: [
      'En tout ou rien, le différentiel sépare le seuil de marche et le seuil d\'arrêt, et limite le nombre de démarrages.',
      'Le taux de marche donne la puissance moyenne ; la durée du cycle donne le nombre de démarrages par heure.',
      'Par temps froid, on réduit l\'échange au condenseur pour garder une haute pression suffisante au détendeur.',
      'La vanne à quatre voies échange les rôles des deux échangeurs, sans changer le sens de marche du compresseur.'
    ]
  },

  quiz: [
    {
      q: 'En hiver, la haute pression d\'une chambre froide devient trop basse. Quelle est la conséquence directe ?',
      options: [
        'Le détendeur laisse passer trop peu de fluide',
        'Le compresseur refoule un gaz beaucoup plus chaud',
        'Le condenseur ne peut plus céder de chaleur à l\'air',
        'La soupape de sécurité s\'ouvre vers l\'extérieur'
      ],
      answer: 0,
      correction: 'Le débit du détendeur dépend de l\'écart entre la haute et la basse pression. Si la haute pression chute, l\'évaporateur est mal alimenté. Le condenseur, lui, échange au contraire trop bien avec l\'air froid.'
    },
    {
      q: 'Comment un régulateur maintient-il la pression de condensation par temps froid ?',
      options: [
        'Il ajoute du fluide frigorigène dans le circuit',
        'Il accélère le ventilateur du condenseur',
        'Il réduit l\'échange de chaleur au condenseur',
        'Il ferme la vanne électromagnétique'
      ],
      answer: 2,
      correction: 'Moins d\'air sur le condenseur, c\'est moins de chaleur évacuée, donc une température et une pression de condensation plus hautes. Accélérer le ventilateur ferait encore baisser la pression.'
    },
    {
      q: 'Une pompe à chaleur réversible passe du chauffage à la climatisation. Que devient l\'échangeur intérieur ?',
      options: [
        'Il reste condenseur, avec un débit d\'air plus faible',
        'Il devient évaporateur et prend la chaleur du local',
        'Il devient évaporateur et cède sa chaleur au local',
        'Il est mis hors service par la vanne à quatre voies'
      ],
      answer: 1,
      correction: 'En climatisation, l\'échangeur intérieur doit refroidir le local : le fluide s\'y évapore en prenant de la chaleur. Un évaporateur ne cède jamais de chaleur au milieu qui l\'entoure.'
    },
    {
      q: 'Lors de l\'inversion par la vanne à quatre voies, quel élément garde le même sens de circulation du fluide ?',
      options: ['L\'échangeur intérieur', 'L\'échangeur extérieur', 'La liaison entre les échangeurs', 'Le compresseur'],
      answer: 3,
      correction: 'La vanne change les liaisons autour du compresseur, qui aspire et refoule toujours du même côté. Dans les échangeurs et dans la liaison liquide, le fluide circule en sens inverse.'
    },
    {
      q: 'Un compresseur marche 12 minutes, puis s\'arrête 18 minutes. Quel est son taux de marche ?',
      options: ['67 %', '40 %', '60 %', '150 %'],
      answer: 1,
      correction: 'Le cycle dure 30 minutes :$$T_m = \\dfrac{12}{12 + 18} \\times 100 = 40\\ \\%$$Diviser la marche par l\'arrêt donne 67 %. La part d\'arrêt vaut 60 %.'
    },
    {
      q: 'Un compresseur marche 3 minutes et s\'arrête 3 minutes. Quel défaut faut-il signaler ?',
      options: [
        'Le taux de marche de 50 % est trop faible',
        'La machine est trop petite pour la charge',
        'Les démarrages sont trop nombreux',
        'La haute pression est trop élevée'
      ],
      answer: 2,
      correction: 'Le cycle dure 6 minutes, soit 10 démarrages par heure : le moteur et la lubrification souffrent. Le taux de 50 % est banal en lui-même. Une machine trop petite s\'arrêterait rarement.'
    },
    {
      q: 'En plein hiver, le compresseur d\'une chambre froide tourne 95 % du temps. Que faut-il penser ?',
      options: [
        'C\'est normal, car l\'air froid ralentit la condensation',
        'C\'est anormal : il faut chercher une perte de puissance',
        'C\'est un signe de bon rendement de l\'installation',
        'C\'est normal, car un compresseur doit tourner sans arrêt'
      ],
      answer: 1,
      correction: 'En hiver, la chambre reçoit moins de chaleur : le compresseur devrait s\'arrêter souvent. Un taux si élevé fait penser à un évaporateur givré, à un manque de fluide ou à une porte mal fermée. Le même taux serait acceptable pendant une canicule.'
    },
    {
      q: 'Pourquoi arrête-t-on souvent un compresseur par tirage au vide ?',
      options: [
        'Pour éviter que du liquide attende au redémarrage',
        'Pour récupérer l\'huile restée dans le condenseur',
        'Pour retirer l\'air entré par les raccords du circuit',
        'Pour que l\'évaporateur reste à basse température'
      ],
      answer: 0,
      correction: 'L\'évaporateur vidé ne contient presque plus de liquide : le compresseur redémarre sans risque de coup de liquide. Malgré son nom, cette commande ne sert pas à tirer le circuit au vide pour en chasser l\'air.'
    }
  ],

  exercices: [
    {
      titre: 'Taux de marche d\'un compresseur',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'de la vitrine d\'une fromagerie', qui: 'Maya', m: [8, 16], a: [9, 20] },
          { t: 'de la chambre froide d\'un fleuriste', qui: 'Hugo', m: [12, 24], a: [8, 18] },
          { t: 'du climatiseur d\'un bureau', qui: 'Awa', m: [6, 14], a: [8, 16] }
        ]);
        let m, a;
        do { m = rand(lieu.m[0], lieu.m[1]); a = rand(lieu.a[0], lieu.a[1]); } while (Math.abs(m - a) < 3);
        const t = parseFloat((m / (m + a) * 100).toFixed(1));
        return {
          statement: `${lieu.qui} surveille le compresseur ${lieu.t}. Il fonctionne ${m} minutes, s'arrête ${a} minutes, puis recommence de la même façon toute la matinée.<br/><br/>Pour remplir le carnet d'entretien, il faut noter la part du temps où le compresseur travaille.<br/><br/><strong>Quel est le taux de marche du compresseur, en %, arrondi au dixième ?</strong>`,
          answer: t, tolerance: 0.3, unit: '%',
          pieges: [a / (m + a) * 100, m / a * 100],
          hint: 'Le taux compare la durée de marche à la durée d\'un cycle complet, marche et arrêt compris.',
          solution: [
            `Durée d'un cycle :$$${m} + ${a} = ${m + a}\\ \\text{min}$$`,
            `Taux de marche :$$\\begin{aligned} T_m &= \\dfrac{t_{\\text{marche}}}{t_{\\text{marche}} + t_{\\text{arrêt}}} \\times 100 \\\\[8pt] T_m &= \\dfrac{${m}}{${m + a}} \\times 100 \\\\[8pt] T_m &= ${fr(t, 1)}\\ \\% \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Puissance moyenne fournie',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un restaurant', p: [3, 6] },
          { t: 'd\'un grossiste en légumes', p: [14, 28] },
          { t: 'd\'une pharmacie', p: [2, 4] }
        ]);
        const p = randFloat(lieu.p[0], lieu.p[1], 1);
        let m, a;
        do { m = rand(9, 24); a = rand(6, 20); } while (Math.abs(m - a) < 3);
        const r = parseFloat((p * m / (m + a)).toFixed(2));
        return {
          statement: `La machine de la chambre froide ${lieu.t} fournit ${nb(p, 1)} kW de froid quand elle fonctionne. Par une journée de printemps, son compresseur marche ${m} minutes, puis s'arrête ${a} minutes. La température de la chambre reste stable.<br/><br/>L'exploitant veut connaître la puissance de froid dont la chambre a réellement besoin ce jour-là.<br/><br/><strong>Quelle est la puissance frigorifique moyenne fournie, en kW, arrondie au centième ?</strong>`,
          answer: r, tolerance: Math.max(0.03, 0.01 * r), unit: 'kW',
          pieges: [p * a / (m + a), p * m / a, p],
          hint: 'Si la température est stable, le besoin est égal à la puissance moyenne. La machine ne fournit du froid que pendant sa part de marche.',
          solution: [
            `Part du temps en marche :$$\\dfrac{${m}}{${m} + ${a}} = ${fr(m / (m + a), 3)}$$`,
            `Puissance moyenne :$$\\begin{aligned} P_{\\text{moy}} &= \\dfrac{t_{\\text{marche}}}{t_{\\text{marche}} + t_{\\text{arrêt}}} \\times P_{\\text{machine}} \\\\[8pt] P_{\\text{moy}} &= \\dfrac{${m}}{${m + a}} \\times ${fr(p, 1)} \\\\[8pt] P_{\\text{moy}} &= ${fr(r, 2)}\\ \\text{kW} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Démarrages par heure',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'le groupe d\'eau glacée d\'un cinéma', max: 6 },
          { t: 'la centrale frigorifique d\'une supérette', max: 8 },
          { t: 'la pompe à chaleur d\'une crèche', max: 5 }
        ]);
        const c = pick([240, 300, 360, 400, 450, 480, 500, 600, 720, 800, 900, 1200]);
        const m = 10 * rand(Math.ceil(c * 0.03), Math.floor(c * 0.07));
        const n = parseFloat((3600 / c).toFixed(1));
        return {
          statement: `La supervision enregistre le compresseur qui équipe ${lieu.t}. Chaque cycle comporte ${m} secondes de marche, puis ${c - m} secondes d'arrêt.<br/><br/>Le fabricant garantit le compresseur jusqu'à ${lieu.max} démarrages par heure. Le technicien de maintenance veut savoir si cette limite est respectée.<br/><br/><strong>Combien de démarrages le compresseur fait-il par heure, en moyenne, avec un arrondi au dixième ?</strong>`,
          answer: n, tolerance: 0.1, unit: 'démarrages/h',
          pieges: [3600 / m, 3600 / (c - m), 60 / c * 10],
          hint: 'Il y a un démarrage par cycle complet. Combien de cycles tiennent dans une heure, soit 3 600 secondes ?',
          solution: [
            `Durée d'un cycle :$$${m} + ${c - m} = ${c}\\ \\text{s}$$`,
            `Démarrages par heure :$$n = \\dfrac{3600}{${c}} = ${fr(n, 1)}$$`,
            3600 / c > lieu.max ? `La limite de ${lieu.max} est dépassée. Il faut augmenter le différentiel ou la durée minimale d'arrêt, et chercher si la machine est trop puissante pour la demande.` : `La limite de ${lieu.max} est respectée.`
          ]
        };
      }
    },
    {
      titre: 'Deux compresseurs pour une piscine',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2018',
      enonce: 'La pompe à chaleur d\'une piscine fournit 76 kW de froid à pleine puissance. Elle possède deux compresseurs identiques, montés en parallèle. La régulation les commande par étages : 100 %, 50 %, 0 %.<br/><br/>Une nuit, la batterie froide demande 57 kW en continu pour déshumidifier le hall des bassins.<br/><br/><strong>1. Explique le principe de cette régulation.<br/>2. Quelle puissance fournit chaque étage ? Comment la machine peut-elle couvrir 57 kW en moyenne ?<br/>3. Propose une autre solution pour adapter la puissance, et donne son intérêt.</strong>',
      correction: [
        '<strong>1.</strong> La puissance est partagée entre deux compresseurs commandés en tout ou rien. Quand la demande augmente, la régulation démarre un compresseur, puis le second. Quand elle baisse, elle les arrête l\'un après l\'autre.',
        '<strong>2.</strong> Un seul compresseur fournit la moitié de la puissance :$$\\dfrac{76}{2} = 38\\ \\text{kW}$$Avec les deux, on dispose de 76 kW. Le besoin de 57 kW est entre les deux étages.',
        'Un compresseur marche donc en continu. Le second apporte ce qui manque :$$\\begin{aligned} 57 - 38 &= 19\\ \\text{kW} \\\\[8pt] T_m &= \\dfrac{19}{38} \\times 100 = 50\\ \\% \\end{aligned}$$Il doit marcher la moitié du temps. Le ballon tampon d\'eau glacée évite qu\'il démarre trop souvent.',
        '<strong>3.</strong> On peut faire varier la vitesse d\'un compresseur avec un variateur de fréquence. Le débit de fluide, donc la puissance, suit la demande de façon continue : la température de l\'eau est plus stable et il y a moins de démarrages.'
      ]
    },
    {
      titre: 'Choisir le bon organe',
      type: 'libre',
      source: null,
      enonce: 'Un bureau d\'études reçoit trois demandes.<br/><br/>Un primeur possède une chambre à 8 °C et une chambre à 0 °C, reliées au même compresseur. Les légumes de la première gèlent.<br/><br/>Un boucher constate que sa chambre froide refroidit mal en janvier, alors qu\'elle marche très bien en été. Son condenseur est dehors.<br/><br/>Un hôtel veut chauffer en hiver et rafraîchir en été avec la même pompe à chaleur.<br/><br/><strong>Pour chaque demande, propose un organe de régulation et explique son action.</strong>',
      correction: [
        '<strong>Le primeur.</strong> Les deux évaporateurs sont à la même basse pression, réglée pour la chambre la plus froide. On place un régulateur de pression d\'évaporation à la sortie de l\'évaporateur de la chambre à 8 °C.<br/><br/>Il y maintient une pression plus haute, donc une température d\'évaporation plus haute : les légumes ne gèlent plus.',
        '<strong>Le boucher.</strong> En janvier, l\'air froid fait trop baisser la pression de condensation. Le détendeur n\'alimente plus assez l\'évaporateur.<br/><br/>On ajoute une régulation de la pression de condensation, par exemple un variateur de vitesse sur le ventilateur du condenseur.',
        '<strong>L\'hôtel.</strong> Il faut une pompe à chaleur réversible, équipée d\'une vanne à quatre voies. En hiver, l\'échangeur intérieur est condenseur. En été, la vanne dirige le gaz chaud vers l\'échangeur extérieur, et l\'échangeur intérieur devient évaporateur.'
      ]
    }
  ],

  probleme: {
    context: 'Un entrepôt possède deux chambres froides identiques, A et B. Chacune a sa propre machine, qui fournit 9 kW de froid en marche. Le même jour de mars, l\'exploitant relève les cycles. Dans la chambre A, le compresseur marche 10 minutes et s\'arrête 15 minutes. Dans la chambre B, il marche 22 minutes et s\'arrête 3 minutes.<br/><br/>Les deux chambres sont à la même température et contiennent les mêmes produits.',
    tasks: [
      'Calculer le taux de marche de chaque compresseur.',
      'Calculer le nombre de démarrages par heure de chaque compresseur. Est-ce la différence entre les deux chambres ?',
      'Calculer la puissance moyenne que chaque machine fournirait si elle était en bon état.',
      'Expliquer pourquoi la chambre B est suspecte, et proposer trois vérifications.'
    ],
    solutions: [
      'Chambre A :$$\\dfrac{10}{10 + 15} \\times 100 = 40\\ \\%$$Chambre B :$$\\dfrac{22}{22 + 3} \\times 100 = 88\\ \\%$$',
      'Dans les deux cas, le cycle dure 25 minutes :$$n = \\dfrac{60}{25} = 2{,}4$$Les deux compresseurs démarrent aussi souvent l\'un que l\'autre. La différence vient de la durée de marche.',
      'Chambre A :$$0{,}40 \\times 9 = 3{,}6\\ \\text{kW}$$Chambre B :$$0{,}88 \\times 9 = 7{,}9\\ \\text{kW}$$',
      'Les deux chambres sont identiques : leurs besoins devraient être proches, environ 3,6 kW. Soit la chambre B reçoit plus de chaleur que prévu, soit sa machine ne fournit plus ses 9 kW.<br/><br/>On vérifie l\'état de la porte et des joints, la propreté du condenseur et le givre sur l\'évaporateur, puis la charge en fluide avec le sous-refroidissement et la surchauffe.'
    ],
    finalAnswer: 'Le compresseur de la chambre A marche 40 % du temps, celui de la chambre B 88 %. Les démarrages sont les mêmes. En mars, un taux de 88 % n\'est pas normal pour une chambre identique à sa voisine : la chambre B est à contrôler en premier.'
  }
});
