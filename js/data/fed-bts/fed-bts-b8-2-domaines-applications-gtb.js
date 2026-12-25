/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b8-2-domaines-applications-gtb.js
   Génie climatique : alarmes techniques et sécurité
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b8-2-domaines-applications-gtb',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Alarmes techniques et sécurité',
  subtitle: 'Sécurité positive, incendie, intrusion et secours sur batterie',
  keywords: ['Alarme technique', 'Sécurité positive', 'Sécurité incendie', 'Zonage', 'Alarme intrusion', 'Batterie de secours'],

  cours: {
    intro: 'Une centrale de traitement d\'air (CTA) s\'arrête sans prévenir dans un musée. Sur l\'écran, une seule information : « ventilation non autorisée ». Il peut s\'agir d\'un départ de feu, d\'un clapet fermé, d\'un moteur en défaut ou d\'un simple fil coupé.<br/><br/>Le technicien doit comprendre comment ces sécurités sont câblées pour trouver la cause, sans jamais les contourner.',
    principe: 'Un bâtiment rassemble plusieurs fonctions de surveillance : <strong>alarmes techniques</strong> (défaut de pompe, risque de gel, fuite d\'eau), <strong>sécurité incendie</strong>, <strong>alarme intrusion</strong>, <strong>vidéosurveillance</strong> et <strong>contrôle d\'accès</strong>. Toutes suivent le même schéma : détecter, décider, agir, prévenir.<br/><br/><strong>Sécurité positive.</strong> Une panne du circuit de sécurité doit mettre l\'installation en sécurité. On fait donc circuler un courant quand tout va bien. Un défaut, un fil coupé ou une coupure d\'alimentation interrompt ce courant et arrête l\'équipement.<br/><br/><strong>Contacts en série.</strong> Chaque condition de marche est un contact. Tous sont placés en série : il suffit qu\'un seul s\'ouvre pour arrêter l\'équipement.<br/><br/><strong>Sécurité incendie.</strong> Le système de sécurité incendie (SSI) détecte, donne l\'alarme et commande la mise en sécurité : compartimentage, désenfumage, arrêt de certains équipements. Il fonctionne de façon autonome. La gestion technique du bâtiment (GTB) reçoit ses informations, mais ne le remplace pas.<br/><br/><strong>Coupure du secteur.</strong> Les équipements de sécurité doivent continuer à fonctionner sur batterie pendant une durée fixée.',
    diagram: {
      title: 'Une chaîne de sécurités en série',
      svg: `
        <svg viewBox="0 0 360 306" role="img" aria-labelledby="as-t as-d">
          <title id="as-t">Contacts de sécurité en série avec la bobine d'autorisation de marche</title>
          <desc id="as-d">Entre les deux conducteurs d'alimentation, six contacts sont placés en série avec une bobine : commutateur, ordre de l'automate, incendie, clapets coupe-feu, fumées et moteur. Si un seul contact est ouvert, la bobine n'est pas alimentée.</desc>
          <path class="axe" d="M30 14H90M30 292H90"/>
          <path class="trait" d="M60 14V30M60 48V68M60 86V106M60 124V144M60 162V182M60 200V220M60 238V256M60 276V292"/>
          <path class="trait" d="M60 48L49 30M60 86L49 68M60 124L49 106M60 162L49 144M60 200L49 182M60 238L49 220"/>
          <path class="trait" d="M42 256H78V276H42Z"/>
          <text class="texte" x="84" y="44" font-size="13">Commutateur sur « marche »</text>
          <text class="texte" x="84" y="82" font-size="13">Ordre de l'automate</text>
          <text class="texte" x="84" y="120" font-size="13">Pas d'alarme incendie</text>
          <text class="texte" x="84" y="158" font-size="13">Clapets coupe-feu ouverts</text>
          <text class="texte" x="84" y="196" font-size="13">Pas de fumées dans la gaine</text>
          <text class="texte" x="84" y="234" font-size="13">Pas de défaut du moteur</text>
          <text class="accent" x="88" y="271" font-size="13">Bobine : ventilation autorisée</text>
        </svg>`,
      caption: 'Contacts dessinés au repos. Chacun se ferme quand sa condition est remplie ; la bobine n\'est alimentée que s\'ils sont tous fermés.'
    },
    definitions: [
      { term: 'Alarme technique', def: 'Information signalant un défaut d\'équipement ou une valeur anormale : filtre encrassé, manque d\'eau, température trop haute. Elle demande une intervention, plus ou moins urgente.' },
      { term: 'Sécurité positive', def: 'Principe selon lequel une panne du circuit de sécurité, comme un fil coupé, a le même effet qu\'une alarme : l\'équipement se met en position sûre.' },
      { term: 'Zonage', def: 'Découpage du bâtiment en zones de détection, d\'alarme ou de surveillance. Il permet de localiser un événement et de n\'agir que là où c\'est nécessaire.' },
      { term: 'Compartimentage', def: 'Fermeture des portes et des clapets coupe-feu pour empêcher le feu et les fumées de passer d\'une partie du bâtiment à une autre.' },
      { term: 'Alarme intrusion', def: 'Ensemble de détecteurs (ouverture de porte, mouvement) reliés à une centrale. On place les détecteurs après une analyse des risques : accès possibles, biens à protéger, animaux ou courants d\'air qui pourraient déclencher une fausse alarme.' },
      { term: 'Alimentation de secours', def: 'Batterie et chargeur qui alimentent un équipement de sécurité quand le secteur est coupé.' },
      { term: 'Capacité $C$', def: 'Quantité d\'électricité qu\'une batterie peut fournir, en ampères-heures (Ah).' }
    ],
    formulas: [
      { tex: 't = \\dfrac{C}{I}', legende: '$t$ : autonomie théorique (h)<br/>$C$ : capacité de la batterie (Ah)<br/>$I$ : courant consommé, supposé constant (A)' },
      { tex: 'C_{\\min} = k \\times (I_{\\text{v}} \\times t_{\\text{v}} + I_{\\text{a}} \\times t_{\\text{a}})', legende: '$C_{\\min}$ : capacité minimale à installer (Ah)<br/>$I_{\\text{v}}$, $t_{\\text{v}}$ : courant (A) et durée (h) en veille<br/>$I_{\\text{a}}$, $t_{\\text{a}}$ : courant (A) et durée (h) en alarme<br/>$k$ : coefficient de sécurité, supérieur à 1, pour le vieillissement et le froid' }
    ],
    method: {
      title: 'Dimensionner une batterie de secours',
      steps: [
        'Relever dans le cahier des charges la durée de veille, puis la durée d\'alarme à assurer.',
        'Relever le courant consommé dans chaque état.',
        'Exprimer toutes les durées en heures : 30 minutes font 0,5 h.',
        'Additionner les deux quantités d\'électricité, veille puis alarme.',
        'Appliquer le coefficient de sécurité et choisir la capacité normalisée juste supérieure.'
      ]
    },
    example: {
      statement: 'Une centrale d\'alarme intrusion consomme 0,15 A en veille et 0,8 A en alarme. Le cahier des charges demande 36 heures de veille, puis 30 minutes d\'alarme, avec un coefficient de sécurité de 1,25.<br/><br/>Quelle capacité de batterie faut-il ?',
      steps: [
        'Quantité d\'électricité en veille :$$0{,}15 \\times 36 = 5{,}4\\ \\text{Ah}$$',
        'Quantité d\'électricité en alarme :$$0{,}8 \\times 0{,}5 = 0{,}4\\ \\text{Ah}$$',
        'Capacité minimale :$$\\begin{aligned} C_{\\min} &= 1{,}25 \\times (5{,}4 + 0{,}4) \\\\[8pt] C_{\\min} &= 7{,}25\\ \\text{Ah} \\end{aligned}$$'
      ],
      answer: 'Une batterie de 7 Ah est un peu trop petite. On choisit la capacité supérieure, par exemple 12 Ah.'
    },
    piege: '<strong>Vérifier la veille et l\'alarme séparément.</strong> La même batterie alimente la veille, puis l\'alarme. Une batterie peut suffire pour chaque durée prise seule, mais pas pour les deux à la suite. Il faut additionner les ampères-heures.<br/><br/>Autre erreur grave : ponter un contact de sécurité pour remettre en marche. L\'installation fonctionne, mais plus rien ne l\'arrête en cas d\'incendie.',
    recap: [
      'Une alarme technique signale un défaut ; son niveau d\'urgence doit être défini à l\'avance.',
      'En sécurité positive, un fil coupé provoque l\'arrêt, comme une vraie alarme.',
      'Des sécurités en série : une seule suffit pour arrêter l\'équipement.',
      'Le système de sécurité incendie est autonome ; la GTB en reçoit seulement les informations.',
      'La batterie de secours se calcule en additionnant la veille et l\'alarme. Les durées à respecter dépendent du système et de la réglementation qui s\'y applique.'
    ]
  },

  quiz: [
    {
      q: 'Dans un circuit en sécurité positive, un fil du détecteur est coupé par accident. Que se passe-t-il ?',
      options: [
        'L\'équipement continue et le défaut reste caché',
        'L\'équipement s\'arrête, comme pour une alarme',
        'Le détecteur est remplacé par un autre contact',
        'L\'alarme sera donnée au prochain incendie'
      ],
      answer: 1,
      correction: 'Le courant ne circule plus, exactement comme si le détecteur avait déclenché. L\'installation se met en sécurité et la panne se voit tout de suite. Sans ce principe, le défaut resterait caché jusqu\'au jour où l\'on aurait besoin du détecteur.'
    },
    {
      q: 'Un pressostat différentiel ferme un contact quand un filtre est encrassé. À quel type d\'entrée de l\'automate faut-il le raccorder ?',
      options: [
        'Une entrée tout ou rien (DI)',
        'Une entrée analogique (AI)',
        'Une sortie tout ou rien (DO)',
        'Une sortie analogique (AO)'
      ],
      answer: 0,
      correction: 'Le contact n\'a que deux états et l\'information va vers l\'automate : c\'est une DI. Un capteur de pression différentielle, qui donne une valeur en pascals, demanderait une entrée analogique.'
    },
    {
      q: 'Pourquoi place-t-on les contacts de sécurité d\'un ventilateur en série ?',
      options: [
        'Pour que le ventilateur démarre plus vite',
        'Pour diviser la tension entre les contacts',
        'Pour qu\'un seul défaut suffise à l\'arrêter',
        'Pour qu\'il faille deux défauts pour l\'arrêter'
      ],
      answer: 2,
      correction: 'En série, le courant ne passe que si tous les contacts sont fermés. Un seul contact ouvert arrête le ventilateur. En parallèle, il faudrait au contraire que tous les contacts s\'ouvrent.'
    },
    {
      q: 'La GTB d\'un hôtel tombe en panne. Que doit faire le système de sécurité incendie ?',
      options: [
        'Attendre le redémarrage de la GTB',
        'Déclencher l\'évacuation de l\'hôtel',
        'Confier la détection à la vidéosurveillance',
        'Continuer à fonctionner de façon autonome'
      ],
      answer: 3,
      correction: 'Le système de sécurité incendie ne dépend pas de la GTB pour détecter, alerter et mettre en sécurité. La GTB ne fait que recevoir ses informations. Une panne de la GTB n\'est pas un incendie et ne justifie pas d\'évacuation.'
    },
    {
      q: 'Une batterie de 12 Ah alimente une centrale qui consomme 0,5 A. Quelle est son autonomie théorique ?',
      options: ['24 h', '6 h', '12 h', '42 min'],
      answer: 0,
      correction: '$$t = \\dfrac{C}{I} = \\dfrac{12}{0{,}5} = 24\\ \\text{h}$$La valeur 6 h vient d\'une multiplication au lieu d\'une division. En pratique, l\'autonomie est plus faible, car la batterie vieillit et sa capacité baisse par temps froid.'
    },
    {
      q: 'Une centrale doit tenir 24 h en veille à 0,2 A, puis 1 h en alarme à 2 A. Quelle capacité faut-il au minimum, sans coefficient de sécurité ?',
      options: ['2,0 Ah', '4,8 Ah', '6,8 Ah', '55 Ah'],
      answer: 2,
      correction: 'On additionne les deux phases :$$\\begin{aligned} C &= 0{,}2 \\times 24 + 2 \\times 1 \\\\[8pt] C &= 6{,}8\\ \\text{Ah} \\end{aligned}$$La valeur 4,8 Ah oublie l\'alarme. La valeur 55 Ah applique la somme des deux courants à la durée totale de 25 h.'
    },
    {
      q: 'À quoi sert le zonage d\'une détection incendie ?',
      options: [
        'À réduire la puissance des sirènes d\'alarme',
        'À localiser rapidement l\'origine de l\'alarme',
        'À supprimer la batterie dans certaines zones',
        'À remplacer les portes et les murs coupe-feu'
      ],
      answer: 1,
      correction: 'Chaque zone est identifiée : le personnel sait où intervenir et le système peut agir au bon endroit. Le zonage organise l\'information. Il ne remplace pas le compartimentage, qui arrête réellement le feu et les fumées.'
    },
    {
      q: 'Un détecteur de mouvement infrarouge donne des fausses alarmes dans un local vide. Quelle est la cause la plus probable ?',
      options: [
        'Une porte équipée d\'un contact d\'ouverture',
        'Une batterie de secours complètement chargée',
        'Un mur peint d\'une couleur trop claire',
        'Une bouche d\'air chaud placée devant lui'
      ],
      answer: 3,
      correction: 'Un détecteur infrarouge réagit aux variations de rayonnement thermique dans son champ. Un jet d\'air chaud peut les provoquer. Le technicien du génie climatique doit donc connaître la position des détecteurs avant de placer ses bouches et ses aérothermes.'
    }
  ],

  exercices: [
    {
      titre: 'Autonomie d\'une batterie de secours',
      source: null,
      generate() {
        const c = pick([
          { t: 'la centrale d\'alarme d\'une bijouterie', i: [0.12, 0.35] },
          { t: 'la centrale d\'alarmes techniques d\'une chaufferie', i: [0.2, 0.6] },
          { t: 'l\'enregistreur et les caméras d\'un parking', i: [1.2, 2.8] }
        ]);
        const C = pick(c.i[0] > 1 ? [17, 24, 38] : [7, 12, 17]), i = randFloat(c.i[0], c.i[1], 2);
        const t = parseFloat((C / i).toFixed(1));
        return {
          statement: `Lors d'une visite d'entretien, Hugo contrôle ${c.t}. La batterie de secours porte l'indication ${C} Ah. Secteur coupé, il mesure un courant de ${nb(i, 2)} A, qui reste constant.<br/><br/>Il doit noter dans son rapport l'autonomie théorique, avant d'appliquer une réserve pour le vieillissement.<br/><br/><strong>Quelle est cette autonomie théorique, en heures, arrondie au dixième ?</strong>`,
          answer: t, tolerance: Math.max(0.1, 0.005 * t), unit: 'h',
          pieges: [C * i, i / C, t * 60],
          hint: 'La capacité est une quantité d\'électricité : un courant multiplié par une durée. Cherche la durée.',
          solution: [
            `Autonomie théorique :$$\\begin{aligned} t &= \\dfrac{C}{I} \\\\[8pt] t &= \\dfrac{${C}}{${fr(i, 2)}} = ${fr(t, 1)}\\ \\text{h} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Choisir la capacité d\'une batterie',
      source: null,
      generate() {
        const c = pick([
          { t: 'd\'une centrale d\'alarme intrusion d\'un musée', iv: [0.15, 0.4], ia: [1, 2.5], tv: [24, 36, 48] },
          { t: 'd\'une centrale de détection incendie d\'une résidence', iv: [0.2, 0.5], ia: [1.5, 3], tv: [12, 24, 36] },
          { t: 'd\'un coffret d\'alarmes techniques d\'une chambre froide', iv: [0.1, 0.25], ia: [0.8, 1.6], tv: [24, 48, 72] }
        ]);
        const iv = randFloat(c.iv[0], c.iv[1], 2), ia = randFloat(c.ia[0], c.ia[1], 1), tv = pick(c.tv), ta = pick([30, 45, 60]);
        const qv = iv * tv, qa = ia * ta / 60, C = parseFloat((1.25 * (qv + qa)).toFixed(1));
        return {
          statement: `Le bureau d'études dimensionne la batterie de secours ${c.t}. L'appareil consomme ${nb(iv, 2)} A en veille et ${nb(ia, 1)} A en alarme. Le cahier des charges impose ${tv} heures de veille sans secteur, suivies de ${ta} minutes d'alarme.<br/><br/>Un coefficient de sécurité de 1,25 est demandé, pour tenir compte du vieillissement de la batterie.<br/><br/><strong>Quelle capacité minimale faut-il, en Ah, arrondie au dixième ?</strong>`,
          answer: C, tolerance: 0.1, unit: 'Ah',
          pieges: [qv + qa, 1.25 * qv, 1.25 * (qv + ia * ta)],
          hint: 'Calcule la quantité d\'électricité de chaque phase, avec les durées en heures. La même batterie doit fournir les deux.',
          solution: [
            `Phase de veille :$$${fr(iv, 2)} \\times ${tv} = ${fr(qv, 2)}\\ \\text{Ah}$$`,
            `Phase d'alarme, avec ${ta} minutes, soit ${nb(ta / 60)} h :$$${fr(ia, 1)} \\times ${fr(ta / 60)} = ${fr(qa, 3)}\\ \\text{Ah}$$`,
            `Capacité minimale :$$\\begin{aligned} C_{\\min} &= 1{,}25 \\times (${fr(qv, 2)} + ${fr(qa, 3)}) \\\\[8pt] C_{\\min} &= ${fr(C, 1)}\\ \\text{Ah} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Une CTA qui refuse de démarrer',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2024',
      enonce: 'Dans un musée, un relais autorise la marche du ventilateur d\'une CTA. Sa bobine est alimentée à travers des contacts en série : le commutateur manuel, l\'ordre de l\'automate, puis les contacts « incendie », « clapets coupe-feu », « fumées » et « défaut moteur ». Chacun de ces quatre derniers contacts est fermé quand il n\'y a pas de défaut.<br/><br/>Pour que le variateur reçoive l\'ordre de marche, il faut aussi que le volet de soufflage et le volet d\'air neuf soient détectés ouverts.<br/><br/><strong>1. Liste les conditions nécessaires pour que la bobine du relais soit alimentée.<br/>2. Pourquoi attendre l\'ouverture des volets avant de démarrer le ventilateur ?<br/>3. Un fil du circuit « incendie » se débranche. Que se passe-t-il ? Comment appelle-t-on ce principe ?<br/>4. Un collègue propose de ponter ce contact pour rouvrir le musée. Que lui réponds-tu ?</strong>',
      correction: [
        '<strong>1.</strong> Il faut que toutes ces conditions soient réunies :<br/>• commutateur manuel sur marche ;<br/>• ordre de marche donné par l\'automate ;<br/>• pas d\'alarme incendie ;<br/>• clapets coupe-feu ouverts ;<br/>• pas de fumées détectées ;<br/>• pas de défaut du moteur de soufflage.',
        '<strong>2.</strong> Un ventilateur qui démarre contre un volet fermé met la gaine ou le caisson en forte dépression ou surpression. Il peut les déformer et n\'apporte pas d\'air aux salles.',
        '<strong>3.</strong> Le contact ne laisse plus passer le courant : la bobine n\'est plus alimentée et le ventilateur s\'arrête, comme pour une vraie alarme. C\'est la sécurité positive.',
        '<strong>4.</strong> Il faut refuser. Avec ce pont, la CTA continuerait à souffler pendant un incendie et pourrait propager les fumées. On cherche le fil débranché, on le répare, puis on teste la sécurité.'
      ]
    },
    {
      titre: 'Signaler un filtre encrassé',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'La CTA d\'une salle polyvalente possède un filtre sur l\'air extrait, juste avant le récupérateur de chaleur rotatif. L\'exploitant veut être prévenu sur son écran quand il faut changer ce filtre. La fiche du projet fixe le seuil à 100 Pa.<br/><br/><strong>1. À quoi sert ce filtre, alors que l\'air extrait est rejeté dehors ?<br/>2. Quel appareil peut détecter l\'encrassement ? Quelle grandeur mesure-t-il ?<br/>3. Quel type d\'information envoie-t-il à l\'automate ?<br/>4. Cette alarme doit-elle arrêter la CTA ? Compare avec une alarme de risque de gel.</strong>',
      correction: [
        '<strong>1.</strong> Il protège le récupérateur rotatif de la poussière contenue dans l\'air extrait. Un échangeur encrassé récupère moins de chaleur et freine l\'air.',
        '<strong>2.</strong> Un pressostat différentiel. Il compare la pression avant et après le filtre. Plus le filtre est encrassé, plus la différence de pression est grande.',
        '<strong>3.</strong> Une information à deux états, sur une entrée tout ou rien (DI) : seuil de 100 Pa dépassé ou non.',
        '<strong>4.</strong> Non. Il suffit de prévenir l\'exploitant, qui programme le remplacement. La CTA peut continuer quelque temps.<br/><br/>Le risque de gel est urgent, car l\'eau gelée peut faire éclater la batterie. Il faut arrêter le ventilateur, fermer le registre d\'air neuf, ouvrir la vanne de la batterie chaude et donner une alarme immédiate.'
      ]
    }
  ],

  probleme: {
    context: 'Une centrale de détection incendie consomme 0,25 A en veille et 1,5 A en alarme. Le cahier des charges de ce projet demande 24 heures de veille sans secteur, suivies de 30 minutes d\'alarme, avec un coefficient de sécurité de 1,25.<br/><br/>Le magasin dispose de batteries de 7 Ah, 12 Ah et 17 Ah. Un technicien propose celle de 7 Ah : « Elle tient plus de 24 heures en veille et plus de 30 minutes en alarme. »',
    tasks: [
      'Calculer l\'autonomie théorique de la batterie de 7 Ah en veille seule, puis en alarme seule.',
      'Expliquer pourquoi l\'argument du technicien ne suffit pas.',
      'Calculer la capacité minimale à installer et choisir une batterie.',
      'Avec la batterie choisie, supposée neuve, calculer la durée d\'alarme possible après 24 heures de veille.'
    ],
    solutions: [
      'En veille seule :$$t = \\dfrac{7}{0{,}25} = 28\\ \\text{h}$$En alarme seule :$$t = \\dfrac{7}{1{,}5} = 4{,}7\\ \\text{h}$$',
      'Ces deux calculs supposent chacun une batterie pleine au départ. Or l\'alarme peut arriver après 24 heures de veille : il ne reste alors qu\'une petite partie de la charge. De plus, la capacité baisse quand la batterie vieillit.',
      'Veille :$$0{,}25 \\times 24 = 6\\ \\text{Ah}$$Alarme :$$1{,}5 \\times 0{,}5 = 0{,}75\\ \\text{Ah}$$Capacité minimale :$$\\begin{aligned} C_{\\min} &= 1{,}25 \\times (6 + 0{,}75) \\\\[8pt] C_{\\min} &= 8{,}4\\ \\text{Ah} \\end{aligned}$$La batterie de 7 Ah ne convient pas. On choisit celle de 12 Ah.',
      'Charge restante après 24 heures de veille :$$12 - 6 = 6\\ \\text{Ah}$$Durée d\'alarme possible :$$t = \\dfrac{6}{1{,}5} = 4\\ \\text{h}$$'
    ],
    finalAnswer: 'Il faut au moins 8,4 Ah : on installe la batterie de 12 Ah. Neuve, elle permet encore 4 heures d\'alarme après une journée de veille. Les durées à respecter sont celles du cahier des charges et des textes applicables à chaque système.'
  }
});
