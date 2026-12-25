/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-c2-1-moteurs-electriques.js
   Génie climatique : moteurs électriques
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-c2-1-moteurs-electriques',
  level: 3,
  subject: 'fed',
  programmes: ['fed'],
  title: 'Moteurs électriques',
  subtitle: 'Moteur asynchrone, moteur à commutation électronique, plaque signalétique',
  keywords: ['Moteur asynchrone', 'Vitesse de synchronisme', 'Glissement', 'Moteur EC', 'Rendement', 'Plaque signalétique', 'Démarrage'],
  cours: {
    intro: 'Dans une chaufferie, les pompes, les ventilateurs et les compresseurs sont tous entraînés par un moteur électrique. Quand l\'un d\'eux tombe en panne, le technicien lit sa plaque signalétique pour commander le bon modèle.<br/><br/>Il doit aussi savoir s\'il vaut mieux remettre un moteur asynchrone ou passer à un moteur à commutation électronique, plus économe à vitesse variable.',
    principe: '<strong>Moteur asynchrone.</strong> Les enroulements fixes (le stator), alimentés en triphasé, créent un champ magnétique qui tourne. Ce champ fait naître des courants dans la partie mobile (le rotor), qui se met à tourner à sa suite.<br/><br/>Le rotor tourne toujours un peu moins vite que le champ. S\'il le rattrapait, il ne verrait plus le champ varier : plus de courant, donc plus de couple. Cet écart de vitesse s\'appelle le <strong>glissement</strong>. Il augmente quand la charge augmente.<br/><br/><strong>Moteur à commutation électronique (EC).</strong> Le rotor porte des aimants permanents. Une électronique, alimentée par le réseau, pilote le champ pour que le rotor tourne exactement à la même vitesse que lui : il n\'y a pas de glissement. La vitesse se règle directement et le rendement reste élevé à vitesse réduite.<br/><br/><strong>Démarrage.</strong> Un moteur asynchrone branché directement appelle un courant de plusieurs fois son courant nominal. On le limite avec un démarrage étoile-triangle, un démarreur progressif ou un variateur. Le moteur EC démarre en douceur grâce à son électronique.',
    diagram: {
      title: 'Couple d\'un moteur asynchrone selon sa vitesse',
      svg: `
        <svg viewBox="0 0 360 250" role="img" aria-labelledby="c21-t c21-d">
        <title id="c21-t">Couple d'un moteur asynchrone selon sa vitesse de rotation</title>
        <desc id="c21-d">En abscisse la vitesse, en ordonnée le couple. La courbe part du couple de démarrage, monte jusqu'à un maximum, puis chute et s'annule à la vitesse de synchronisme. Le point de fonctionnement se trouve juste avant cette vitesse. L'écart entre les deux vitesses est le glissement.</desc>
        <path class="axe" d="M36 14V200H350"/>
        <path class="trait" d="M36 80C100 94 160 90 208 62C238 44 262 44 276 86C284 116 292 160 300 200"/>
        <path class="pointille" d="M280 104V200M36 104H280M300 60V200"/>
        <circle class="point" cx="280" cy="104" r="5"/>
        <text class="texte-doux" x="44" y="22">Couple</text>
        <text class="texte" x="46" y="70">Démarrage</text>
        <text class="texte" x="46" y="122">Couple nominal</text>
        <text class="texte" x="222" y="34" text-anchor="middle">Couple maximal</text>
        <text class="texte" x="304" y="56">Ns</text>
        <text class="texte" x="272" y="218" text-anchor="middle">N</text>
        <path class="chaud" d="M280 188H300"/>
        <text class="accent" x="268" y="180" text-anchor="end">Glissement</text>
        <text class="texte-doux" x="350" y="240" text-anchor="end">Vitesse de rotation (tr/min)</text>
        </svg>`,
      caption: 'Le moteur tourne à la vitesse N, juste sous la vitesse de synchronisme Ns où le couple serait nul. L\'écart est agrandi pour être visible.'
    },
    definitions: [
      { term: 'Stator et rotor', def: 'Le stator est la partie fixe, qui crée le champ tournant. Le rotor est la partie mobile, reliée à la pompe ou au ventilateur.' },
      { term: 'Vitesse de synchronisme $N_s$', def: 'Vitesse du champ tournant, en tours par minute. Elle dépend seulement de la fréquence et du nombre de pôles.' },
      { term: 'Paires de pôles $p$', def: 'Moitié du nombre de pôles du moteur. Un moteur à 4 pôles a 2 paires de pôles.' },
      { term: 'Glissement $g$', def: 'Écart entre la vitesse du champ et celle du rotor, rapporté à la vitesse du champ. Il vaut quelques pour cent à pleine charge.' },
      { term: 'Moteur EC', def: 'Moteur à commutation électronique, sans balais, appelé aussi brushless ou autosynchrone. Il équipe beaucoup de circulateurs et de ventilateurs récents.' },
      { term: 'Puissance nominale', def: 'Puissance mécanique utile disponible sur l\'arbre, inscrite sur la plaque. Ce n\'est pas la puissance prise au réseau.' },
      { term: 'Classe de rendement IE', def: 'Classement du rendement des moteurs. Plus le chiffre est grand, meilleur est le rendement : un moteur IE3 perd moins qu\'un IE2.' }
    ],
    formulas: [
      { tex: 'N_s = \\dfrac{60 \\times f}{p}', legende: '$N_s$ : vitesse de synchronisme (tr/min)<br/>$f$ : fréquence d\'alimentation (Hz), 50 Hz sur le réseau<br/>$p$ : nombre de paires de pôles' },
      { tex: 'g = \\dfrac{N_s - N}{N_s}', legende: '$g$ : glissement (sans unité, à multiplier par 100 pour l\'avoir en %)<br/>$N$ : vitesse réelle du rotor (tr/min)' },
      { tex: 'P_a = \\dfrac{P_u}{\\eta}', legende: '$P_a$ : puissance électrique absorbée (W)<br/>$P_u$ : puissance mécanique utile, celle de la plaque (W)<br/>$\\eta$ : rendement du moteur' },
      { tex: 'P_a = \\sqrt{3} \\times U \\times I \\times \\cos\\varphi', legende: 'En triphasé.<br/>$U$ : tension entre phases (V)<br/>$I$ : courant de ligne (A)' }
    ],
    method: {
      title: 'Exploiter la plaque d\'un moteur asynchrone',
      steps: [
        'Relever la puissance utile, la vitesse, le rendement, le facteur de puissance et la tension.',
        'Trouver la vitesse de synchronisme : c\'est la valeur juste au-dessus de la vitesse lue, parmi 3 000, 1 500, 1 000 ou 750 tr/min à 50 Hz.',
        'En déduire le nombre de paires de pôles, puis le glissement.',
        'Calculer la puissance absorbée en divisant la puissance utile par le rendement.',
        'Calculer le courant de ligne pour vérifier le réglage de la protection.'
      ]
    },
    example: {
      statement: 'La plaque d\'un moteur de pompe indique 4 kW, 1 450 tr/min, 50 Hz, rendement 86 %, facteur de puissance 0,82. Il est alimenté en 400 V triphasé.<br/><br/>Déterminer son nombre de pôles, son glissement, sa puissance absorbée et son courant.',
      steps: [
        'La vitesse de synchronisme juste au-dessus de 1 450 tr/min est 1 500 tr/min :$$\\begin{aligned} p &= \\dfrac{60 \\times f}{N_s} \\\\[8pt] p &= \\dfrac{60 \\times 50}{1500} = 2 \\end{aligned}$$Le moteur a 2 paires de pôles, soit 4 pôles.',
        'Glissement :$$\\begin{aligned} g &= \\dfrac{1500 - 1450}{1500} \\\\[8pt] g &= 0{,}033 = 3{,}3\\ \\% \\end{aligned}$$',
        'Puissance absorbée :$$\\begin{aligned} P_a &= \\dfrac{P_u}{\\eta} = \\dfrac{4000}{0{,}86} \\\\[8pt] P_a &= 4651\\ \\text{W} \\end{aligned}$$',
        'Courant de ligne :$$\\begin{aligned} I &= \\dfrac{P_a}{\\sqrt{3} \\times U \\times \\cos\\varphi} \\\\[8pt] I &= \\dfrac{4651}{\\sqrt{3} \\times 400 \\times 0{,}82} \\\\[8pt] I &= 8{,}2\\ \\text{A} \\end{aligned}$$'
      ],
      answer: 'Moteur à 4 pôles, glissement de 3,3 %, puissance absorbée de 4,65 kW, courant de 8,2 A.'
    },
    piege: '<strong>Prendre la puissance de la plaque pour la puissance consommée.</strong> La plaque donne la puissance utile, sur l\'arbre. Le moteur prend plus au réseau, à cause de ses pertes : il faut diviser par le rendement.<br/><br/>Autre confusion fréquente : le nombre de pôles et le nombre de paires de pôles. Un moteur à 4 pôles tourne vers 1 500 tr/min, pas vers 750.',
    recap: [
      'Le champ tournant d\'un moteur asynchrone tourne à la vitesse de synchronisme, fixée par la fréquence et le nombre de paires de pôles.',
      'Le rotor tourne un peu moins vite : cet écart, le glissement, est nécessaire pour créer le couple.',
      'Le moteur EC tourne sans glissement et garde un bon rendement à vitesse réduite.',
      'La plaque indique la puissance utile. La puissance absorbée s\'obtient en divisant par le rendement.',
      'Le démarrage direct d\'un moteur asynchrone provoque un fort appel de courant.'
    ]
  },
  quiz: [
    {
      q: 'Un moteur asynchrone à 2 pôles est alimenté en 50 Hz. Quelle est sa vitesse de synchronisme ?',
      options: ['1 500 tr/min', '3 000 tr/min', '6 000 tr/min', '50 tr/min'],
      answer: 1,
      correction: '2 pôles font 1 paire de pôles :$$N_s = \\dfrac{60 \\times 50}{1} = 3000\\ \\text{tr/min}$$La valeur 1 500 vient de la confusion entre pôles et paires de pôles.'
    },
    {
      q: 'Pourquoi le rotor d\'un moteur asynchrone ne tourne-t-il jamais à la vitesse du champ tournant ?',
      options: [
        'Les roulements limitent la vitesse du rotor',
        'La tension du réseau varie trop souvent',
        'À cette vitesse, le couple serait nul',
        'Le rendement deviendrait trop élevé'
      ],
      answer: 2,
      correction: 'Si le rotor suivait exactement le champ, aucun courant n\'y serait créé, donc aucun couple. Les frottements jouent un rôle, mais ce n\'est pas la cause : l\'écart est nécessaire au principe même du moteur.'
    },
    {
      q: 'Un moteur de vitesse de synchronisme 3 000 tr/min tourne à 2 910 tr/min. Quel est son glissement ?',
      options: ['3 %', '97 %', '9 %', '0,3 %'],
      answer: 0,
      correction: '$$g = \\dfrac{3000 - 2910}{3000} = 0{,}03 = 3\\ \\%$$La valeur 97 % est le rapport des deux vitesses, pas leur écart.'
    },
    {
      q: 'Une plaque indique 940 tr/min à 50 Hz. Combien de pôles possède ce moteur asynchrone ?',
      options: ['2 pôles', '3 pôles', '4 pôles', '6 pôles'],
      answer: 3,
      correction: 'La vitesse de synchronisme juste au-dessus est 1 000 tr/min, soit 3 paires de pôles, donc 6 pôles. Répondre 3 revient à donner le nombre de paires.'
    },
    {
      q: 'Une plaque indique 7,5 kW avec un rendement de 90 %. Quelle puissance le moteur prend-il au réseau à pleine charge ?',
      options: ['6,75 kW', '7,5 kW', '8,33 kW', '0,83 kW'],
      answer: 2,
      correction: 'La plaque donne la puissance utile :$$P_a = \\dfrac{7{,}5}{0{,}90} = 8{,}33\\ \\text{kW}$$Multiplier par le rendement donnerait une puissance absorbée plus petite que la puissance utile, ce qui est impossible.'
    },
    {
      q: 'Une plaque porte la mention « Δ 230 V, Y 400 V ». Comment coupler le moteur sur un réseau 400 V entre phases ?',
      options: ['En étoile', 'En triangle', 'En série', 'En monophasé'],
      answer: 0,
      correction: 'Chaque enroulement est prévu pour 230 V. En étoile, il reçoit bien 230 V quand le réseau délivre 400 V entre phases. En triangle, il recevrait 400 V et serait détruit.'
    },
    {
      q: 'Quel avantage un moteur EC apporte-t-il au ventilateur d\'une CTA à débit variable ?',
      options: [
        'Il fonctionne sans électronique de commande',
        'Il garde un bon rendement à vitesse réduite',
        'Il augmente la pression maximale du réseau',
        'Il supprime le disjoncteur du départ'
      ],
      answer: 1,
      correction: 'Le débit varie toute la journée : le rendement à vitesse réduite compte beaucoup. L\'électronique est au contraire indispensable au moteur EC, et le départ doit toujours être protégé.'
    },
    {
      q: 'La charge d\'une pompe entraînée par un moteur asynchrone augmente. Que fait la vitesse du moteur ?',
      options: ['Elle augmente légèrement', 'Elle double avec la charge', 'Elle reste exactement constante', 'Elle diminue légèrement'],
      answer: 3,
      correction: 'Pour fournir plus de couple, le glissement augmente, donc le rotor ralentit un peu. La vitesse du champ, elle, reste fixée par la fréquence.'
    },
    {
      q: 'À quoi sert un démarreur progressif sur un gros moteur asynchrone ?',
      options: [
        'À limiter l\'appel de courant au démarrage',
        'À augmenter la vitesse en régime établi',
        'À améliorer le rendement à pleine charge',
        'À remplacer la protection magnétothermique'
      ],
      answer: 0,
      correction: 'En démarrage direct, le courant atteint plusieurs fois le courant nominal. Le démarreur le limite pendant la montée en vitesse. Il ne change ni la vitesse finale ni le rendement.'
    }
  ],
  exercices: [
    {
      titre: 'Glissement d\'un moteur en charge',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Au rez-de-chaussée d\'un hôpital, Zoé contrôle le moteur asynchrone d\'un ventilateur de CTA', p: [1, 2, 3] },
          { t: 'Dans une chaufferie collective, Marc contrôle le moteur asynchrone d\'une pompe de chauffage', p: [1, 2] },
          { t: 'Dans un entrepôt frigorifique, Awa contrôle le moteur asynchrone d\'un ventilateur de condenseur', p: [2, 3] }
        ]);
        const p = pick(cas.p), Ns = 3000 / p;
        const N = 5 * Math.round(Ns * (1 - randFloat(2.4, 6, 1) / 100) / 5);
        const g = parseFloat(((Ns - N) / Ns * 100).toFixed(1));
        return {
          statement: `${cas.t}. La plaque indique ${2 * p} pôles et 50 Hz. Au tachymètre, le moteur tourne à ${nb(N)} tr/min en charge.<br/><br/>Un glissement anormalement élevé révélerait une surcharge.<br/><br/><strong>Quel est le glissement de ce moteur, en %, arrondi au dixième ?</strong>`,
          answer: g, tolerance: 0.1, unit: '%',
          pieges: [N / Ns * 100, Math.abs(Ns / 2 - N) / (Ns / 2) * 100, g / 100],
          hint: 'Divise le nombre de pôles par 2 pour obtenir le nombre de paires. Calcule ensuite la vitesse du champ tournant, puis l\'écart avec la vitesse mesurée.',
          solution: [
            `${2 * p} pôles correspondent à ${p} paire${p > 1 ? 's' : ''} de pôles. Vitesse de synchronisme :$$N_s = \\dfrac{60 \\times 50}{${p}} = ${Ns}\\ \\text{tr/min}$$`,
            `Glissement :$$\\begin{aligned} g &= \\dfrac{N_s - N}{N_s} \\\\[8pt] g &= \\dfrac{${Ns} - ${N}}{${Ns}} \\end{aligned}$$`,
            `Résultat :$$g = ${fr(g, 1)}\\ \\%$$`
          ]
        };
      }
    },
    {
      titre: 'Courant absorbé par un moteur',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Une pompe de forage est remplacée dans une exploitation agricole', p: [2.2, 3, 4], e: [80, 86] },
          { t: 'Le ventilateur d\'extraction d\'un parking est remplacé', p: [5.5, 7.5, 11], e: [86, 91] },
          { t: 'Le moteur d\'un compresseur de supermarché est remplacé', p: [15, 18.5, 22], e: [89, 93] }
        ]);
        const Pu = pick(cas.p), e = rand(cas.e[0], cas.e[1]), c = randFloat(0.8, 0.88, 2);
        const Pa = Math.round(Pu * 1000 / (e / 100));
        const I = parseFloat((Pa / (Math.sqrt(3) * 400 * c)).toFixed(1));
        return {
          statement: `${cas.t}. La plaque du nouveau moteur triphasé indique ${nb(Pu)} kW, un rendement de ${e} % et un facteur de puissance de ${nb(c, 2)}. Le réseau délivre 400 V entre phases.<br/><br/>L'électricien doit régler la protection du moteur sur son courant nominal.<br/><br/><strong>Quel courant le moteur absorbe-t-il à pleine charge, en A, arrondi au dixième ?</strong>`,
          answer: I, tolerance: Math.max(0.1, 0.012 * I), unit: 'A',
          pieges: [Pu * 1000 / (Math.sqrt(3) * 400 * c), Pu * 10 * e / (Math.sqrt(3) * 400 * c), Pa / (400 * c)],
          hint: 'La plaque donne la puissance utile. Commence par la puissance absorbée, puis utilise la formule du triphasé.',
          solution: [
            `Puissance absorbée au réseau :$$\\begin{aligned} P_a &= \\dfrac{P_u}{\\eta} = \\dfrac{${Pu * 1000}}{${fr(e / 100, 2)}} \\\\[8pt] P_a &= ${Pa}\\ \\text{W} \\end{aligned}$$`,
            `Courant de ligne :$$\\begin{aligned} I &= \\dfrac{P_a}{\\sqrt{3} \\times U \\times \\cos\\varphi} \\\\[8pt] I &= \\dfrac{${Pa}}{\\sqrt{3} \\times 400 \\times ${fr(c, 2)}} \\\\[8pt] I &= ${fr(I, 1)}\\ \\text{A} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Énergie économisée avec un meilleur rendement',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Le ventilateur de soufflage d\'un hôpital tourne', p: [5.5, 7.5, 11], h: [70, 85] },
          { t: 'La pompe d\'eau glacée d\'un centre commercial tourne', p: [7.5, 11, 15], h: [30, 45] },
          { t: 'La pompe de filtration d\'une piscine municipale tourne', p: [4, 5.5, 7.5], h: [60, 80] }
        ]);
        const Pu = pick(cas.p), h = 100 * rand(cas.h[0], cas.h[1]);
        const e1 = rand(82, 86), e2 = e1 + rand(5, 8);
        const a1 = parseFloat((Pu / e1 * 100).toFixed(2)), a2 = parseFloat((Pu / e2 * 100).toFixed(2));
        const d = parseFloat((a1 - a2).toFixed(2)), E = Math.round(d * h);
        return {
          statement: `${cas.t} ${nb(h)} heures par an. Son moteur fournit ${nb(Pu)} kW sur l'arbre avec un rendement de ${e1} %. L'exploitant étudie un moteur de même puissance utile, au rendement de ${e2} %.<br/><br/>On suppose que le moteur fonctionne toujours à cette puissance.<br/><br/><strong>Quelle énergie électrique ce remplacement économise-t-il chaque année, en kWh ? Arrondis les puissances absorbées au centième de kW.</strong>`,
          answer: E, tolerance: Math.max(20, 0.05 * E), unit: 'kWh',
          pieges: [Pu * (e2 - e1) / 100 * h, a1 * h, a2 * h],
          hint: 'Calcule la puissance absorbée par chaque moteur, puis leur différence. Multiplie enfin par la durée de fonctionnement.',
          solution: [
            `Puissance absorbée par le moteur actuel :$$P_{a1} = \\dfrac{${fr(Pu)}}{${fr(e1 / 100, 2)}} = ${fr(a1, 2)}\\ \\text{kW}$$`,
            `Puissance absorbée par le nouveau moteur :$$P_{a2} = \\dfrac{${fr(Pu)}}{${fr(e2 / 100, 2)}} = ${fr(a2, 2)}\\ \\text{kW}$$`,
            `Énergie économisée :$$\\begin{aligned} E &= (P_{a1} - P_{a2}) \\times t \\\\[4pt] E &= ${fr(d, 2)} \\times ${h} \\\\[4pt] E &= ${E}\\ \\text{kWh} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Plaque du moteur d\'une pompe de piscine',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2018',
      enonce: 'Pour dimensionner l\'alimentation d\'une pompe de piscine, un technicien relève la plaque du moteur asynchrone triphasé : 2,2 kW, rendement 85 %, 1 380 tr/min, 50 Hz, Δ 230 V, Y 400 V. Le réseau délivre 400 V entre phases.<br/><br/><strong>1. Quelle puissance électrique le moteur absorbe-t-il ?<br/>2. Combien de pôles possède-t-il, et quel est son glissement ?<br/>3. Faut-il le coupler en étoile ou en triangle ?</strong>',
      correction: [
        '<strong>1.</strong> 2,2 kW est la puissance utile :$$\\begin{aligned} P_a &= \\dfrac{P_u}{\\eta} = \\dfrac{2{,}2}{0{,}85} \\\\[8pt] P_a &= 2{,}59\\ \\text{kW} \\end{aligned}$$',
        '<strong>2.</strong> La vitesse de synchronisme juste au-dessus de 1 380 tr/min est 1 500 tr/min. Le moteur a donc 2 paires de pôles, soit 4 pôles.$$\\begin{aligned} g &= \\dfrac{1500 - 1380}{1500} \\\\[8pt] g &= 0{,}08 = 8\\ \\% \\end{aligned}$$',
        '<strong>3.</strong> En étoile. Chaque enroulement supporte 230 V. Sur un réseau 400 V, le couplage étoile applique 230 V à chaque enroulement ; le triangle lui appliquerait 400 V.'
      ]
    },
    {
      titre: 'Justifier un moteur à haut rendement',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2022',
      enonce: 'Le ventilateur de soufflage de la CTA d\'un hangar est entraîné par un moteur asynchrone triphasé à deux pôles, de puissance nominale 5,5 kW. Son rendement est de 87 % et il est piloté par un variateur.<br/><br/>Ton chef de service trouve ce moteur trop cher. On sait que l\'énergie représente plus de 80 % du coût complet d\'un moteur, achat compris.<br/><br/><strong>1. Quelle conversion d\'énergie un moteur électrique réalise-t-il ?<br/>2. Calcule la puissance absorbée et la puissance perdue à pleine charge.<br/>3. Rédige deux ou trois phrases pour justifier ce choix.</strong>',
      correction: [
        '<strong>1.</strong> Il convertit de l\'énergie électrique en énergie mécanique. Une partie est perdue en chaleur.',
        '<strong>2.</strong> Puissance absorbée :$$\\begin{aligned} P_a &= \\dfrac{5{,}5}{0{,}87} \\\\[8pt] P_a &= 6{,}32\\ \\text{kW} \\end{aligned}$$Puissance perdue :$$6{,}32 - 5{,}5 = 0{,}82\\ \\text{kW}$$',
        '<strong>3.</strong> Exemple de réponse : « Le prix d\'achat est une petite part du coût total du moteur, car l\'énergie en représente plus de 80 %. Un meilleur rendement réduit les pertes pendant toute la durée de service. Associé au variateur, ce moteur s\'adapte au débit nécessaire et le surcoût se rembourse par les économies d\'électricité. »'
      ]
    }
  ],
  probleme: {
    context: 'L\'exploitant d\'un collège doit remplacer le ventilateur d\'une CTA à débit variable. Le ventilateur actuel a un moteur asynchrone à 2 pôles, alimenté en 50 Hz, qui tourne à 2 880 tr/min à pleine charge.<br/><br/>Un modèle à moteur EC est proposé. En moyenne sur l\'année, le modèle asynchrone absorberait 1,9 kW et le modèle EC 1,4 kW, pendant 3 000 h. L\'électricité coûte 0,18 € par kWh et le modèle EC coûte 900 € de plus.',
    tasks: [
      'Calculer la vitesse de synchronisme du moteur asynchrone.',
      'Calculer son glissement à pleine charge.',
      'Quel serait le glissement du moteur EC ? Justifier.',
      'Calculer l\'économie annuelle d\'énergie, puis l\'économie en euros.',
      'Calculer le temps de retour du surcoût et conseiller l\'exploitant.'
    ],
    solutions: [
      '2 pôles correspondent à 1 paire de pôles :$$N_s = \\dfrac{60 \\times 50}{1} = 3000\\ \\text{tr/min}$$',
      '$$\\begin{aligned} g &= \\dfrac{3000 - 2880}{3000} \\\\[8pt] g &= 0{,}04 = 4\\ \\% \\end{aligned}$$',
      'Il serait nul. L\'électronique pilote le champ pour que le rotor tourne exactement à la même vitesse que lui, quelle que soit la charge.',
      'Énergie économisée :$$(1{,}9 - 1{,}4) \\times 3000 = 1500\\ \\text{kWh}$$Économie annuelle :$$1500 \\times 0{,}18 = 270\\ \\text{€}$$',
      '$$\\dfrac{900}{270} = 3{,}3\\ \\text{ans}$$Le modèle EC est à conseiller : le surcoût est remboursé en un peu plus de trois ans, bien avant la fin de vie du ventilateur.'
    ],
    finalAnswer: 'Le moteur asynchrone a une vitesse de synchronisme de 3 000 tr/min et un glissement de 4 %. Le modèle EC, sans glissement, économise 1 500 kWh par an, soit 270 €. Son surcoût est remboursé en 3,3 ans environ.'
  }
});
