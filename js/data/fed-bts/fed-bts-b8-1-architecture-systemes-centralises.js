/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b8-1-architecture-systemes-centralises.js
   Génie climatique : architecture d'une GTB
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b8-1-architecture-systemes-centralises',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Architecture d\'une GTB',
  subtitle: 'Capteurs, automates, réseaux, supervision et signaux',
  keywords: ['GTB', 'Automate', 'Entrées et sorties', 'Signal analogique', '4-20 mA', 'Supervision'],

  cours: {
    intro: 'Sur l\'écran de supervision d\'un hôpital, la température de soufflage d\'une centrale de traitement d\'air (CTA) affiche 50 °C. Dans la gaine, le thermomètre du technicien indique 20 °C.<br/><br/>Pour trouver la panne, il doit suivre l\'information : du capteur à l\'automate, puis de l\'automate à l\'écran. Il doit aussi savoir quel signal électrique correspond à 20 °C.',
    principe: 'Une <strong>gestion technique du bâtiment</strong> (GTB) surveille et commande les équipements : chauffage, ventilation, climatisation, éclairage. Quand elle ne concerne qu\'un domaine, par exemple le génie climatique, on parle souvent de gestion technique centralisée (GTC).<br/><br/>Elle s\'organise en trois niveaux :<br/>• le <strong>terrain</strong> : les capteurs mesurent, les actionneurs agissent ;<br/>• l\'<strong>automatisme</strong> : l\'automate lit les entrées, applique son programme et commande les sorties ;<br/>• la <strong>supervision</strong> : l\'exploitant voit les valeurs, change les consignes et reçoit les alarmes.<br/><br/>Si la supervision s\'arrête, l\'automate continue à réguler l\'installation.<br/><br/>Chaque liaison avec le terrain est un <strong>point</strong>, classé selon deux questions. L\'information entre-t-elle dans l\'automate ou en sort-elle ? Prend-elle deux états seulement, ou toutes les valeurs entre un minimum et un maximum ?',
    diagram: {
      title: 'Les trois niveaux et les quatre types de points',
      svg: `
        <svg viewBox="0 0 360 262" role="img" aria-labelledby="gt-t gt-d">
          <title id="gt-t">Architecture d'une gestion technique du bâtiment</title>
          <desc id="gt-d">En haut, la supervision est reliée par un réseau à l'automate. L'automate possède des entrées analogiques et tout ou rien, qui reçoivent une sonde et un pressostat, et des sorties analogiques et tout ou rien, qui commandent une vanne et un contacteur.</desc>
          <path class="trait" d="M120 10H240V42H120Z"/>
          <text class="texte" x="180" y="31" font-size="13" text-anchor="middle">Supervision</text>
          <path class="trait-doux" d="M180 42V82M175.500 50L180 42L184.500 50M175.500 74L180 82L184.500 74"/>
          <text class="texte-doux" x="192" y="67" font-size="13">Réseau (IP, BACnet…)</text>
          <path class="trait" d="M36 84H324V146H36Z"/>
          <text class="texte" x="180" y="106" font-size="13" text-anchor="middle">Automate</text>
          <text class="accent" x="70" y="138" font-size="13" text-anchor="middle">AI</text>
          <text class="accent" x="145" y="138" font-size="13" text-anchor="middle">DI</text>
          <text class="accent" x="215" y="138" font-size="13" text-anchor="middle">AO</text>
          <text class="accent" x="290" y="138" font-size="13" text-anchor="middle">DO</text>
          <path class="froid" d="M70 196V148M65.500 155L70 147L74.500 155M145 196V148M140.500 155L145 147L149.500 155"/>
          <path class="chaud" d="M215 146V194M210.500 187L215 195L219.500 187M290 146V194M285.500 187L290 195L294.500 187"/>
          <text class="texte" x="70" y="214" font-size="13" text-anchor="middle">Sonde</text>
          <text class="texte" x="145" y="214" font-size="13" text-anchor="middle">Pressostat</text>
          <text class="texte" x="215" y="214" font-size="13" text-anchor="middle">Vanne</text>
          <text class="texte" x="290" y="214" font-size="13" text-anchor="middle">Contacteur</text>
          <text class="texte-doux" x="70" y="232" font-size="13" text-anchor="middle">4-20 mA</text>
          <text class="texte-doux" x="145" y="232" font-size="13" text-anchor="middle">0 ou 1</text>
          <text class="texte-doux" x="215" y="232" font-size="13" text-anchor="middle">0-10 V</text>
          <text class="texte-doux" x="290" y="232" font-size="13" text-anchor="middle">0 ou 1</text>
          <text class="texte-doux" x="107" y="254" font-size="13" text-anchor="middle">Entrées : mesurer</text>
          <text class="texte-doux" x="252" y="254" font-size="13" text-anchor="middle">Sorties : agir</text>
        </svg>`,
      caption: 'Les entrées montent du terrain vers l\'automate, les sorties descendent vers les équipements (A : analogique, D : tout ou rien, I : entrée, O : sortie).'
    },
    definitions: [
      { term: 'Capteur', def: 'Élément qui transforme une grandeur physique (température, pression, débit, taux de CO₂) en signal électrique utilisable par l\'automate.' },
      { term: 'Actionneur et préactionneur', def: 'L\'actionneur agit sur l\'installation : moteur, servomoteur de vanne ou de registre. Le préactionneur lui distribue l\'énergie sur ordre de l\'automate : contacteur, variateur de vitesse.' },
      { term: 'Signal tout ou rien (TOR)', def: 'Signal à deux états : ouvert ou fermé, marche ou arrêt. Entrée TOR : DI. Sortie TOR : DO.' },
      { term: 'Signal analogique', def: 'Signal qui varie de façon continue entre deux limites, par exemple 0-10 V ou 4-20 mA. Entrée analogique : AI. Sortie analogique : AO.' },
      { term: 'Signal numérique', def: 'Information codée et transmise sous forme de messages par un réseau ou un bus. Un seul câble transporte alors beaucoup de points.' },
      { term: 'Protocole', def: 'Ensemble de règles communes qui permettent à des appareils de se comprendre. Exemples courants : Modbus, BACnet, KNX, LonWorks. Deux appareils reliés mais de protocoles différents ont besoin d\'une passerelle.' }
    ],
    formulas: [
      { tex: 'X = X_{\\min} + \\dfrac{I - 4}{16} \\times (X_{\\max} - X_{\\min})', legende: '$X$ : grandeur mesurée<br/>$X_{\\min}$, $X_{\\max}$ : limites de mesure du capteur<br/>$I$ : courant reçu, entre 4 et 20 mA<br/>16 : étendue du signal, $20 - 4$' },
      { tex: 'I = 4 + 16 \\times \\dfrac{X - X_{\\min}}{X_{\\max} - X_{\\min}}', legende: 'Relation inverse : courant attendu pour une valeur connue, utile pour contrôler un capteur.' },
      { tex: 'X = X_{\\min} + \\dfrac{U}{10} \\times (X_{\\max} - X_{\\min})', legende: 'Même calcul pour un signal 0-10 V<br/>$U$ : tension reçue (V)' }
    ],
    method: {
      title: 'Établir la liste des points d\'une installation',
      steps: [
        'Repérer sur le schéma tous les capteurs, puis tous les équipements commandés.',
        'Pour chaque point, chercher le sens : vers l\'automate, c\'est une entrée ; depuis l\'automate, c\'est une sortie.',
        'Chercher la nature du signal : deux états, c\'est du tout ou rien ; une valeur variable, c\'est de l\'analogique.',
        'Ne pas oublier qu\'un même équipement peut avoir plusieurs points : ordre de marche, retour de marche, défaut, vitesse.',
        'Compter les points de chaque type et choisir un automate, avec une réserve pour les évolutions.'
      ]
    },
    example: {
      statement: 'Une sonde de température mesure de −10 °C à 50 °C. Elle envoie un signal 4-20 mA. L\'automate reçoit 12 mA.<br/><br/>Quelle température correspond à ce courant ?',
      steps: [
        'Étendue de mesure :$$X_{\\max} - X_{\\min} = 50 - (-10) = 60\\ \\text{°C}$$',
        'Température mesurée :$$\\begin{aligned} X &= X_{\\min} + \\dfrac{I - 4}{16} \\times 60 \\\\[8pt] X &= -10 + \\dfrac{12 - 4}{16} \\times 60 \\\\[8pt] X &= -10 + 30 = 20\\ \\text{°C} \\end{aligned}$$'
      ],
      answer: 'La sonde mesure 20 °C. C\'est cohérent : 12 mA est au milieu du signal, et 20 °C est au milieu de la plage de mesure.'
    },
    piege: '<strong>Oublier que le signal commence à 4 mA.</strong> Avec $\\dfrac{I}{20}$ au lieu de $\\dfrac{I - 4}{16}$, l\'exemple donnerait 26 °C au lieu de 20 °C.<br/><br/>Pour vérifier une formule, on teste les deux limites : 4 mA doit donner le minimum de la plage et 20 mA le maximum. Un courant de 0 mA n\'est pas une mesure : il signale un fil coupé ou un capteur sans alimentation.',
    recap: [
      'Une GTB a trois niveaux : terrain, automatisme et supervision.',
      'AI et DI entrent dans l\'automate ; AO et DO en sortent.',
      'Un signal analogique prend toutes les valeurs d\'une plage ; un signal tout ou rien n\'a que deux états.',
      'Avec un signal 4-20 mA, un courant nul révèle une coupure de la liaison.',
      'Un protocole commun est nécessaire pour que des appareils de marques différentes communiquent.'
    ]
  },

  quiz: [
    {
      q: 'Le poste de supervision tombe en panne. Que se passe-t-il dans une GTB bien conçue ?',
      options: [
        'Les capteurs ne mesurent plus aucune grandeur',
        'L\'automate continue à réguler l\'installation',
        'Toutes les vannes se ferment automatiquement',
        'Les actionneurs lisent directement les capteurs'
      ],
      answer: 1,
      correction: 'Le programme de régulation est dans l\'automate. La supervision sert à voir, régler et archiver. Pendant la panne, l\'exploitant ne voit plus les valeurs et ne reçoit plus les alarmes sur son écran, mais la régulation se poursuit.'
    },
    {
      q: 'Une sonde de température 0-10 V est raccordée à un automate. De quel type de point s\'agit-il ?',
      options: ['AI', 'AO', 'DI', 'DO'],
      answer: 0,
      correction: 'La mesure entre dans l\'automate et peut prendre toutes les valeurs entre 0 et 10 V : c\'est une entrée analogique. AO désigne aussi un signal 0-10 V, mais envoyé par l\'automate, par exemple vers une vanne.'
    },
    {
      q: 'Un capteur 4-20 mA mesure de 0 à 100 % d\'humidité relative. L\'automate reçoit 8 mA. Quelle est la mesure ?',
      options: ['40 %', '20 %', '25 %', '50 %'],
      answer: 2,
      correction: '$$\\begin{aligned} X &= \\dfrac{8 - 4}{16} \\times 100 \\\\[8pt] X &= 25\\ \\% \\end{aligned}$$La valeur 40 % vient de 8 divisé par 20, et 20 % de 4 divisé par 20 : dans les deux cas, on oublie que le signal s\'étend sur 16 mA.'
    },
    {
      q: 'Un capteur de pression 4-20 mA envoie soudain 0 mA. Quelle est la première cause à chercher ?',
      options: [
        'Une pression devenue nulle dans le réseau',
        'Une pression supérieure à la plage du capteur',
        'Une consigne trop basse sur la supervision',
        'Un fil coupé ou une alimentation absente'
      ],
      answer: 3,
      correction: 'Une pression minimale correspond à 4 mA, pas à 0 mA. Un courant nul est hors de la plage normale : la liaison ou l\'alimentation est en défaut. Avec un signal qui commence à 0, on ne pourrait pas faire la différence.'
    },
    {
      q: 'L\'automate donne l\'ordre de marche à un ventilateur, par l\'intermédiaire d\'un contacteur. De quel type de point s\'agit-il ?',
      options: [
        'Une sortie tout ou rien',
        'Une sortie analogique',
        'Une entrée tout ou rien',
        'Une entrée analogique'
      ],
      answer: 0,
      correction: 'L\'ordre part de l\'automate et n\'a que deux états, marche ou arrêt : c\'est une DO. Le retour de marche ferait l\'objet d\'une entrée tout ou rien, et une consigne de vitesse d\'une sortie analogique.'
    },
    {
      q: 'Dans la commande d\'une pompe, quel élément est un préactionneur ?',
      options: [
        'Le moteur de la pompe',
        'Le débitmètre du circuit',
        'Le contacteur du moteur',
        'L\'écran de supervision'
      ],
      answer: 2,
      correction: 'Le contacteur reçoit un ordre de faible puissance et alimente le moteur. Le moteur est l\'actionneur, car c\'est lui qui produit l\'action. Le débitmètre est un capteur.'
    },
    {
      q: 'Un compteur électrique communique en Modbus et la supervision ne comprend que BACnet. Que faut-il prévoir ?',
      options: [
        'Un câble de plus grosse section',
        'Une passerelle entre les protocoles',
        'Un signal 4-20 mA à la place du bus',
        'Un second écran de supervision'
      ],
      answer: 1,
      correction: 'Les deux appareils n\'utilisent pas les mêmes règles d\'échange. La passerelle traduit les messages de l\'un vers l\'autre. Un automate qui connaît les deux protocoles peut jouer ce rôle. Changer le câble ne règle pas une différence de langage.'
    },
    {
      q: 'Pourquoi relier 40 régulateurs de bureaux par un bus plutôt que par des fils séparés jusqu\'à l\'automate ?',
      options: [
        'Pour alimenter les ventilateurs en puissance',
        'Pour rendre inutile le programme de l\'automate',
        'Pour transformer les signaux TOR en mesures',
        'Pour réduire le nombre de câbles à poser'
      ],
      answer: 3,
      correction: 'Sur un bus, un même câble transporte les messages de tous les appareils, chacun ayant une adresse. En liaison directe, il faudrait des conducteurs pour chaque signal. Le bus transporte des informations, pas la puissance des moteurs.'
    }
  ],

  exercices: [
    {
      titre: 'Lire la valeur d\'un capteur',
      source: null,
      generate() {
        const c = pick([
          { t: 'la sonde de température de départ d\'un circuit de chauffage', a: 0, b: 100, u: '°C' },
          { t: 'la sonde de température extérieure d\'une chaufferie', a: -30, b: 50, u: '°C' },
          { t: 'le capteur de pression différentielle d\'un filtre de CTA', a: 0, b: 500, u: 'Pa' },
          { t: 'le capteur de CO₂ d\'une salle de spectacle', a: 0, b: 2000, u: 'ppm' }
        ]);
        const R = c.b - c.a;
        let I, X;
        do { I = randFloat(6, 16.5, 1); X = parseFloat((c.a + (I - 4) / 16 * R).toFixed(1)); } while (Math.abs(X) < 0.04 * R || (c.u === 'ppm' && X < 450));
        const p0 = c.a ? `${c.a} +` : '', p1 = c.a ? `${c.a} + ${fr((I - 4) / 16 * R, 1)} =` : '';
        return {
          statement: `Pendant une mise en service, Samir contrôle ${c.t}. La fiche technique indique une plage de mesure de ${nb(c.a).replace('-', '−')} à ${nb(c.b)} ${c.u}, pour un signal de 4 à 20 mA. Il branche un milliampèremètre et lit ${nb(I, 1)} mA.<br/><br/>Il veut comparer cette mesure avec la valeur affichée par l'automate.<br/><br/><strong>Quelle valeur l'automate doit-il afficher, en ${c.u}, arrondie au dixième ?</strong>`,
          answer: X, tolerance: Math.min(0.003 * R, 0.09 * Math.abs(X)), unit: c.u,
          pieges: [c.a + I / 20 * R, c.a + (I - 4) / 20 * R],
          hint: 'Le signal utile commence à 4 mA et s\'étend sur 16 mA. Cherche quelle part de cette étendue représente la mesure, puis applique-la à la plage du capteur.',
          solution: [
            `Étendue de mesure :$$${c.b} - ${c.a < 0 ? '(' + c.a + ')' : c.a} = ${R}\\ \\text{${c.u}}$$`,
            `Valeur mesurée :$$\\begin{aligned} X &= ${p0}\\dfrac{${fr(I, 1)} - 4}{16} \\times ${R} \\\\[8pt] X &= ${p1}${fr(X, 1)}\\ \\text{${c.u}} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Contrôler un capteur avec un simulateur',
      source: null,
      generate() {
        const c = pick([
          { t: 'd\'une sonde de température d\'eau glacée', a: -10, b: 40, u: '°C', x: [2, 28] },
          { t: 'd\'un capteur d\'humidité relative de reprise d\'air', a: 0, b: 100, u: '%', x: [20, 85] },
          { t: 'd\'un capteur de pression de chauffage', a: 0, b: 6, u: 'bar', x: [1, 5] }
        ]);
        const X = rand(c.x[0], c.x[1]), R = c.b - c.a, f = (X - c.a) / R;
        const I = parseFloat((4 + 16 * f).toFixed(1));
        return {
          statement: `L'affichage ${c.t} semble incorrect sur la supervision. Pour tester la chaîne de mesure, Julie débranche le capteur et envoie à sa place un courant connu vers l'automate. Le capteur a une plage de ${nb(c.a).replace('-', '−')} à ${c.b} ${c.u}, pour un signal de 4 à 20 mA.<br/><br/>Elle veut que la supervision affiche exactement ${X} ${c.u}.<br/><br/><strong>Quel courant doit-elle injecter, en mA, arrondi au dixième ?</strong>`,
          answer: I, tolerance: 0.1, unit: 'mA',
          pieges: [20 * f, 16 * f],
          hint: 'Calcule d\'abord la part de la plage que représente la valeur voulue. Le courant part de 4 mA et augmente de 16 mA sur toute la plage.',
          solution: [
            `Part de la plage de mesure :$$\\dfrac{X - X_{\\min}}{X_{\\max} - X_{\\min}} = \\dfrac{${X - c.a}}{${R}} = ${fr(f, 3)}$$`,
            `Courant à injecter :$$\\begin{aligned} I &= 4 + 16 \\times ${fr(f, 3)} \\\\[8pt] I &= ${fr(I, 1)}\\ \\text{mA} \\end{aligned}$$`,
            'Si la supervision affiche la bonne valeur pendant l\'essai, l\'automate et son réglage sont corrects : le défaut vient du capteur ou de son câble.'
          ]
        };
      }
    },
    {
      titre: 'Compter les points d\'une CTA',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2018',
      enonce: 'Tu dois choisir le régulateur d\'une CTA. Elle comprend :<br/>• trois registres motorisés tout ou rien : air neuf, bipasse et air extrait ;<br/>• trois sondes de température : air neuf, soufflage et reprise ;<br/>• trois pressostats différentiels, un sur chaque filtre ;<br/>• un thermostat antigel ;<br/>• une vanne deux voies de batterie chaude, commandée en 0-10 V ;<br/>• deux variateurs, pour les ventilateurs de soufflage et de reprise, commandés en 0-10 V.<br/><br/><strong>1. Classe ces points en AI, DI, AO et DO, et donne le total de chaque type.<br/>2. Pour la supervision, on distingue la télémesure, la télécommande, la téléalarme et le téléréglage. Donne un exemple de chaque.<br/>3. Quels points faudrait-il ajouter pour savoir si les ventilateurs tournent vraiment ?</strong>',
      correction: [
        '<strong>1.</strong> Classement des points :<br/>• AI : les 3 sondes de température, soit 3 points ;<br/>• DI : les 3 pressostats de filtre et le thermostat antigel, soit 4 points ;<br/>• AO : la vanne et les 2 variateurs, soit 3 points ;<br/>• DO : les 3 registres, soit 3 points.<br/><br/>Le régulateur doit donc gérer 13 points.',
        '<strong>2.</strong> Exemples possibles :<br/>• télémesure : température de soufflage ;<br/>• télécommande : ouverture du registre d\'air neuf ;<br/>• téléalarme : filtre encrassé ou risque de gel ;<br/>• téléréglage : ouverture de la vanne deux voies ou vitesse d\'un ventilateur.',
        '<strong>3.</strong> Il faut ajouter 2 entrées tout ou rien, une par ventilateur, pour le retour de marche. Un ordre envoyé ne prouve pas que le moteur tourne.'
      ]
    },
    {
      titre: 'Relier des automates de générations différentes',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2022',
      enonce: 'Lors d\'une rénovation, on garde deux anciens automates et on ajoute deux automates récents. Les anciens communiquent seulement par un bus de terrain propre à leur marque. Les nouveaux possèdent une prise réseau IP, une liaison pour ce bus de terrain et une liaison RS485 Modbus.<br/><br/>Deux compteurs électriques mesurent la consommation des groupes froids. Ils communiquent en RS485 Modbus. Le poste de supervision est sur le réseau IP du bâtiment.<br/><br/><strong>1. Décris les liaisons à réaliser entre ces appareils.<br/>2. Quel chemin suit la mesure d\'un compteur jusqu\'à l\'écran ?<br/>3. Quel rôle les nouveaux automates jouent-ils, en plus de la régulation ?</strong>',
      correction: [
        '<strong>1.</strong> Trois liaisons sont nécessaires :<br/>• le poste de supervision et les deux nouveaux automates, par le réseau IP ;<br/>• les deux anciens automates et un nouvel automate, par le bus de terrain de la marque ;<br/>• les deux compteurs et un nouvel automate, par le bus RS485 Modbus.',
        '<strong>2.</strong> Le compteur envoie sa mesure sur le bus Modbus. Le nouvel automate la reçoit, puis la transmet au poste de supervision par le réseau IP.',
        '<strong>3.</strong> Ils servent de passerelle : ils rendent accessibles sur le réseau IP les informations des anciens automates et des compteurs, qui utilisent d\'autres protocoles.'
      ]
    },
    {
      titre: 'Choisir le signal de commande d\'une vanne',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2023',
      enonce: 'Dans un centre aquatique, deux vannes trois voies de batteries chaudes doivent être réglées avec précision, à partir d\'une seule sonde de température. Le fournisseur propose des servomoteurs commandés en 0-10 V, ou en trois points.<br/><br/>En trois points, le servomoteur reçoit un ordre « ouvrir », un ordre « fermer » ou aucun ordre.<br/><br/><strong>1. Quelle différence y a-t-il entre ces deux commandes ?<br/>2. Combien d\'entrées et de sorties faut-il avec des servomoteurs 0-10 V ?<br/>3. Et avec des servomoteurs trois points ?</strong>',
      correction: [
        '<strong>1.</strong> En 0-10 V, la tension fixe la position : par exemple, 3 V demande environ 30 % d\'ouverture. L\'automate connaît la position demandée.<br/><br/>En trois points, la vanne se déplace tant que l\'ordre est présent et reste en place sans ordre. La position dépend de la durée des ordres. L\'automate doit l\'estimer.',
        '<strong>2.</strong> Il faut 1 entrée analogique pour la sonde, si elle fournit un signal analogique, et 2 sorties analogiques, une par vanne.',
        '<strong>3.</strong> Il faut toujours 1 entrée analogique, mais 4 sorties tout ou rien : une pour ouvrir et une pour fermer, pour chaque vanne.'
      ]
    }
  ],

  probleme: {
    context: 'L\'automate d\'une CTA de bureaux reçoit deux signaux 4-20 mA. La sonde de soufflage mesure de 0 à 40 °C. Le capteur de pression du filtre mesure de 0 à 500 Pa.<br/><br/>Le technicien relève 14,4 mA sur la sonde de soufflage et 6,4 mA sur le capteur de pression. L\'alarme « filtre encrassé » se déclenche à 300 Pa.',
    tasks: [
      'Calculer la température de soufflage.',
      'Calculer la perte de charge du filtre et dire si l\'alarme doit se déclencher.',
      'Calculer le courant à partir duquel l\'alarme se déclenchera.',
      'Le lendemain, l\'automate reçoit 0 mA du capteur de pression. Que doit-il signaler ? Pourquoi ne faut-il pas conclure que le filtre est propre ?',
      'On remplace le capteur par un pressostat réglé à 300 Pa. Quel type d\'entrée faut-il ? Quelle information perd-on ?'
    ],
    solutions: [
      'Température de soufflage :$$\\begin{aligned} \\theta &= \\dfrac{14{,}4 - 4}{16} \\times 40 \\\\[8pt] \\theta &= 0{,}65 \\times 40 = 26\\ \\text{°C} \\end{aligned}$$',
      'Perte de charge du filtre :$$\\begin{aligned} \\Delta p &= \\dfrac{6{,}4 - 4}{16} \\times 500 \\\\[8pt] \\Delta p &= 0{,}15 \\times 500 = 75\\ \\text{Pa} \\end{aligned}$$Elle est inférieure à 300 Pa : l\'alarme ne se déclenche pas.',
      'Courant au seuil d\'alarme :$$\\begin{aligned} I &= 4 + 16 \\times \\dfrac{300}{500} \\\\[8pt] I &= 13{,}6\\ \\text{mA} \\end{aligned}$$',
      'L\'automate doit signaler un défaut de mesure. Une pression nulle donnerait 4 mA. Un courant de 0 mA indique un fil coupé ou un capteur sans alimentation : on ne connaît plus l\'état du filtre.',
      'Le pressostat n\'a que deux états : il faut une entrée tout ou rien (DI).<br/><br/>On sait seulement si le seuil est dépassé. On ne peut plus suivre l\'encrassement jour après jour pour prévoir le remplacement du filtre.'
    ],
    finalAnswer: 'L\'air est soufflé à 26 °C et le filtre crée une perte de charge de 75 Pa : tout est normal. L\'alarme se déclenchera à 13,6 mA, et un courant nul doit être traité comme un défaut de mesure.'
  }
});
