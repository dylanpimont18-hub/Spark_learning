/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-c1-1-distribution-bt.js
   Génie climatique : distribution basse tension
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-c1-1-distribution-bt',
  level: 3,
  subject: 'fed',
  programmes: ['fed'],
  title: 'Distribution basse tension',
  subtitle: 'Du disjoncteur de branchement aux départs, courant d\'emploi et calibre',
  keywords: ['TGBT', 'Distribution basse tension', 'Disjoncteur de branchement', 'Courant d\'emploi', 'Triphasé', 'Monophasé', 'Schéma unifilaire'],
  cours: {
    intro: 'Une pompe à chaleur, une CTA et un ballon électrique arrivent sur le chantier d\'une chaufferie. Chaque appareil doit recevoir son propre départ électrique, protégé par un disjoncteur.<br/><br/>Avant de choisir ce disjoncteur, le technicien doit savoir par où passe l\'énergie et quel courant chaque appareil va appeler.',
    principe: 'L\'installation se lit comme un arbre. L\'énergie passe par le <strong>disjoncteur de branchement</strong>, arrive au <strong>tableau général basse tension (TGBT)</strong>, puis se partage entre les tableaux divisionnaires et les départs.<br/><br/><strong>Une protection par départ.</strong> Si un départ a un défaut, son disjoncteur s\'ouvre et le reste du bâtiment continue de fonctionner.<br/><br/><strong>Monophasé ou triphasé.</strong> Un appareil monophasé est branché entre une phase et le neutre, sous 230 V. Un appareil triphasé utilise les trois phases, avec 400 V entre deux phases. La puissance est partagée entre trois conducteurs : le courant dans chacun est plus faible.<br/><br/><strong>Le neutre.</strong> Il est indispensable aux appareils monophasés. Un moteur triphasé, équilibré, s\'en passe.<br/><br/>Le TGBT sert aussi à compter les énergies, à basculer d\'une source à une autre (réseau, groupe électrogène) et souvent à transmettre des informations à la supervision.',
    diagram: {
      title: 'Schéma unifilaire d\'une petite installation',
      svg: `
        <svg viewBox="0 0 360 336" role="img" aria-labelledby="c11-t c11-d">
        <title id="c11-t">Schéma unifilaire, du réseau public aux départs</title>
        <desc id="c11-d">Une ligne verticale part du réseau 230/400 V, traverse le compteur et le disjoncteur de branchement, puis arrive sur le jeu de barres du TGBT. Trois départs protégés chacun par un disjoncteur en partent : la pompe à chaleur en triphasé, le ballon en monophasé et un tableau divisionnaire.</desc>
        <text class="texte" x="180" y="16" text-anchor="middle">Réseau public 230/400 V</text>
        <path class="trait" d="M180 24V38M180 62V84"/>
        <rect class="trait-doux" x="158" y="38" width="44" height="24"/>
        <text class="texte" x="180" y="55" text-anchor="middle">kWh</text>
        <text class="texte-doux" x="212" y="55">Compteur</text>
        <path class="trait" d="M176 80L184 88M184 80L176 88M180 110L167 88M180 110V160"/>
        <text class="texte" x="198" y="94">Disjoncteur</text>
        <text class="texte" x="198" y="111">de branchement</text>
        <rect class="pointille" x="14" y="130" width="332" height="100"/>
        <text class="accent" x="24" y="147">TGBT</text>
        <path class="trait" d="M50 160H310" style="stroke-width:3"/>
        <path class="trait" d="M70 160V180M66 176L74 184M74 176L66 184M70 206L57 184M70 206V256"/>
        <path class="trait" d="M180 160V180M176 176L184 184M184 176L176 184M180 206L167 184M180 206V256"/>
        <path class="trait" d="M290 160V180M286 176L294 184M294 176L286 184M290 206L277 184M290 206V256"/>
        <text class="texte-doux" x="80" y="200">32 A</text>
        <text class="texte-doux" x="190" y="200">16 A</text>
        <text class="texte-doux" x="300" y="200">40 A</text>
        <circle class="point" cx="70" cy="272" r="16"/>
        <text class="texte" x="70" y="277" text-anchor="middle">M</text>
        <rect class="trait" x="164" y="256" width="32" height="32"/>
        <path class="trait-doux" d="M170 272H190"/>
        <rect class="trait" x="262" y="256" width="56" height="32"/>
        <text class="texte" x="290" y="277" text-anchor="middle">TD</text>
        <text class="texte" x="70" y="308" text-anchor="middle">Pompe à chaleur</text>
        <text class="texte-doux" x="70" y="325" text-anchor="middle">3 phases</text>
        <text class="texte" x="180" y="308" text-anchor="middle">Ballon</text>
        <text class="texte-doux" x="180" y="325" text-anchor="middle">1 phase + N</text>
        <text class="texte" x="290" y="308" text-anchor="middle">Bureaux</text>
        <text class="texte-doux" x="290" y="325" text-anchor="middle">3 phases + N</text>
        </svg>`,
      caption: 'Schéma unifilaire : un seul trait représente tous les conducteurs d\'un circuit. TD : tableau divisionnaire.'
    },
    definitions: [
      { term: 'Disjoncteur de branchement', def: 'Disjoncteur placé après le compteur. Il marque la limite entre le réseau public et l\'installation privée, et protège l\'ensemble de l\'installation. Avec un compteur communicant, c\'est le compteur qui coupe si la puissance souscrite est dépassée.' },
      { term: 'TGBT', def: 'Tableau général basse tension : il reçoit l\'arrivée générale et distribue l\'énergie vers les tableaux divisionnaires et les gros départs.' },
      { term: 'Départ', def: 'Circuit qui part d\'un tableau vers un appareil ou un autre tableau, avec sa protection et son câble.' },
      { term: 'Distribution monophasée', def: 'Une phase et le neutre, sous 230 V, plus le conducteur de protection. Elle convient aux petites et moyennes puissances.' },
      { term: 'Distribution triphasée', def: 'Trois phases, avec 400 V entre deux phases, avec ou sans neutre, plus le conducteur de protection.' },
      { term: 'Courant d\'emploi $I_b$', def: 'Courant que le départ transporte en fonctionnement normal, en ampères.' },
      { term: 'Calibre $I_n$', def: 'Courant que le disjoncteur laisse passer en permanence sans s\'ouvrir, en ampères.' }
    ],
    formulas: [
      { tex: 'I_b = \\dfrac{P}{U \\times \\cos\\varphi}', legende: 'En monophasé.<br/>$I_b$ : courant d\'emploi (A)<br/>$P$ : puissance active absorbée (W)<br/>$U$ = 230 V, entre phase et neutre<br/>$\\cos\\varphi$ : facteur de puissance (sans unité)' },
      { tex: 'I_b = \\dfrac{P}{\\sqrt{3} \\times U \\times \\cos\\varphi}', legende: 'En triphasé.<br/>$U$ = 400 V, entre deux phases' },
      { tex: 'I_b \\leq I_n \\leq I_z', legende: '$I_n$ : calibre du disjoncteur (A)<br/>$I_z$ : courant admissible par le câble (A), qui dépend de sa section et de sa pose' }
    ],
    method: {
      title: 'Du besoin au calibre du disjoncteur',
      steps: [
        'Relever la puissance absorbée $P$ de l\'appareil et la convertir en watts.',
        'Relever le facteur de puissance $\\cos\\varphi$. Il vaut 1 pour une résistance, moins de 1 pour un moteur.',
        'Repérer l\'alimentation : monophasé 230 V ou triphasé 400 V.',
        'Calculer le courant d\'emploi avec la formule qui correspond.',
        'Choisir le calibre normalisé égal ou juste supérieur, puis vérifier que le câble supporte ce calibre.'
      ]
    },
    example: {
      statement: 'Une pompe à chaleur triphasée absorbe 15 kW, avec un facteur de puissance de 0,85. Elle est alimentée en 400 V.<br/><br/>Calculer le courant d\'emploi de son départ, puis choisir un calibre parmi 16, 20, 25, 32 et 40 A.',
      steps: [
        'Courant d\'emploi en triphasé :$$\\begin{aligned} I_b &= \\dfrac{P}{\\sqrt{3} \\times U \\times \\cos\\varphi} \\\\[8pt] I_b &= \\dfrac{15000}{\\sqrt{3} \\times 400 \\times 0{,}85} \\\\[8pt] I_b &= 25{,}5\\ \\text{A} \\end{aligned}$$',
        'Un calibre de 25 A est trop petit, car il est inférieur à 25,5 A. Le calibre suivant est 32 A.'
      ],
      answer: 'Le départ transporte 25,5 A. On choisit un disjoncteur de 32 A, avec un câble capable de transporter au moins 32 A.'
    },
    piege: '<strong>Oublier $\\sqrt{3}$ en triphasé.</strong> Dans l\'exemple, on trouverait 44 A au lieu de 25,5 A : le courant est surestimé de 73 %.<br/><br/>L\'autre confusion porte sur la tension. En triphasé, on prend 400 V, la tension entre deux phases. En monophasé, on prend 230 V, la tension entre phase et neutre.',
    recap: [
      'L\'énergie va du disjoncteur de branchement au TGBT, puis aux tableaux divisionnaires et aux départs.',
      'Un appareil monophasé est alimenté en 230 V, un appareil triphasé en 400 V entre phases.',
      'En triphasé, le courant d\'emploi se calcule avec $\\sqrt{3}$ au dénominateur.',
      'Le calibre du disjoncteur est au moins égal au courant d\'emploi, et le câble supporte au moins ce calibre.',
      'Le neutre est inutile pour un moteur triphasé équilibré, indispensable pour les appareils monophasés.'
    ]
  },
  quiz: [
    {
      q: 'Dans un bâtiment tertiaire, quel rôle joue le TGBT ?',
      options: [
        'Il abaisse la tension du réseau public à 230 V',
        'Il reçoit l\'arrivée générale et alimente les départs',
        'Il remplace le disjoncteur de branchement',
        'Il compense les variations de tension du réseau'
      ],
      answer: 1,
      correction: 'Le TGBT reçoit l\'énergie et la distribue vers les tableaux divisionnaires et les gros départs. Abaisser la tension est le rôle d\'un transformateur, placé en amont.'
    },
    {
      q: 'Une résistance monophasée absorbe 4,6 kW sous 230 V. Quel est son courant d\'emploi ?',
      options: ['11,5 A', '6,6 A', '20 A', '34,6 A'],
      answer: 2,
      correction: 'Une résistance a un facteur de puissance de 1 :$$I_b = \\dfrac{4600}{230 \\times 1} = 20\\ \\text{A}$$La valeur 11,5 A vient de l\'emploi de 400 V au lieu de 230 V.'
    },
    {
      q: 'Une CTA triphasée absorbe 20 kW sous 400 V, avec un facteur de puissance de 0,87. Quel est son courant d\'emploi ?',
      options: ['33,2 A', '57,5 A', '28,9 A', '50 A'],
      answer: 0,
      correction: 'En triphasé :$$I_b = \\dfrac{20000}{\\sqrt{3} \\times 400 \\times 0{,}87} = 33{,}2\\ \\text{A}$$57,5 A correspond à l\'oubli de $\\sqrt{3}$, et 28,9 A à l\'oubli du facteur de puissance.'
    },
    {
      q: 'Lequel de ces appareils peut être alimenté en triphasé sans neutre ?',
      options: [
        'Un éclairage réparti sur les trois phases',
        'Un tableau de prises de courant 230 V',
        'Un ballon électrique de 230 V',
        'Un moteur de pompe triphasé'
      ],
      answer: 3,
      correction: 'Les trois enroulements du moteur appellent le même courant : la somme des trois courants est nulle, le neutre ne sert pas. Les appareils prévus pour 230 V se branchent entre une phase et le neutre.'
    },
    {
      q: 'Le courant d\'emploi d\'un départ vaut 21 A. Quel calibre choisir parmi 16, 20, 25 et 32 A ?',
      options: ['16 A', '20 A', '25 A', '32 A'],
      answer: 2,
      correction: 'Le calibre doit être au moins égal au courant d\'emploi : 25 A est le premier qui convient. Avec 20 A, le plus proche, le disjoncteur finirait par s\'ouvrir en fonctionnement normal.'
    },
    {
      q: 'Un technicien remplace un disjoncteur de 16 A par un 32 A, sans changer le câble prévu pour 20 A. Quel est le danger ?',
      options: [
        'Le disjoncteur s\'ouvrira à chaque démarrage',
        'Le câble peut chauffer sans que rien ne coupe',
        'L\'appareil recevra une tension trop élevée',
        'Le courant d\'emploi de l\'appareil va doubler'
      ],
      answer: 1,
      correction: 'Entre 20 A et 32 A, le câble dépasse ce qu\'il supporte alors que le disjoncteur laisse passer. Le calibre ne change ni la tension ni le courant appelé par l\'appareil.'
    },
    {
      q: 'À puissance et facteur de puissance égaux, pourquoi un départ triphasé 400 V a-t-il un courant plus faible qu\'un départ monophasé 230 V ?',
      options: [
        'La puissance est partagée entre trois phases',
        'L\'appareil triphasé absorbe moins d\'énergie',
        'Le neutre transporte une partie du courant',
        'La fréquence du réseau est plus élevée'
      ],
      answer: 0,
      correction: 'Chaque phase transporte un tiers de la puissance, donc environ un tiers du courant. L\'énergie consommée par l\'appareil, elle, est la même.'
    },
    {
      q: 'Un court-circuit se produit sur le départ de l\'éclairage d\'un bureau. Quel disjoncteur doit s\'ouvrir ?',
      options: [
        'Le disjoncteur de branchement seulement',
        'Le disjoncteur général du TGBT',
        'Le disjoncteur de ce départ d\'éclairage',
        'Tous les disjoncteurs du tableau'
      ],
      answer: 2,
      correction: 'La protection la plus proche du défaut doit couper seule : c\'est la sélectivité. Si le disjoncteur général s\'ouvrait, tout le bâtiment serait privé d\'énergie.'
    },
    {
      q: 'Un ballon électrique a un $\\cos\\varphi$ de 1, une pompe a un $\\cos\\varphi$ de 0,8. D\'où vient cette différence ?',
      options: [
        'La pompe est branchée sur un câble plus long',
        'Le ballon fonctionne sous une tension plus basse',
        'La pompe perd une partie de l\'eau transportée',
        'Le moteur de la pompe crée un champ magnétique'
      ],
      answer: 3,
      correction: 'Un moteur a besoin d\'un champ magnétique : le courant se décale par rapport à la tension et le facteur de puissance baisse. Une résistance ne crée pas ce décalage.'
    }
  ],
  exercices: [
    {
      titre: 'Courant d\'emploi d\'un départ',
      source: null,
      generate(){
        const cas = pick([
          { qui: 'Lina prépare le départ', a: 'd\'une pompe à chaleur de chaufferie', tri: true, p: [80, 250], c: [0.8, 0.9] },
          { qui: 'Hugo prépare le départ', a: 'd\'un compresseur de chambre froide', tri: true, p: [40, 120], c: [0.78, 0.88] },
          { qui: 'Samir prépare le départ', a: 'd\'une pompe de relevage', tri: false, p: [8, 22], c: [0.75, 0.88] }
        ]);
        const P = 100 * rand(cas.p[0], cas.p[1]);
        const c = randFloat(cas.c[0], cas.c[1], 2);
        const U = cas.tri ? 400 : 230;
        const k = cas.tri ? Math.sqrt(3) : 1;
        const I = parseFloat((P / (k * U * c)).toFixed(1));
        const r = cas.tri ? '\\sqrt{3} \\times ' : '';
        return {
          statement: `${cas.qui} ${cas.a}. La plaque annonce une puissance absorbée de ${nb(P / 1000, 1)} kW et un facteur de puissance de ${nb(c, 2)}. L'appareil est alimenté en ${cas.tri ? 'triphasé, 400 V entre phases' : 'monophasé, 230 V'}.<br/><br/>Ce courant servira à choisir le disjoncteur et le câble.<br/><br/><strong>Quel est le courant d'emploi de ce départ, en A, arrondi au dixième ?</strong>`,
          answer: I, tolerance: Math.max(0.1, 0.01 * I), unit: 'A',
          pieges: cas.tri ? [P / (U * c), P / (k * U), P * c / (k * U)] : [P / (400 * c), P / U, P / (Math.sqrt(3) * U * c)],
          hint: cas.tri ? 'En triphasé, la tension entre phases est multipliée par la racine carrée de 3. Pense à convertir les kilowatts en watts.' : 'En monophasé, il n\'y a pas de racine carrée de 3. Pense à convertir les kilowatts en watts.',
          solution: [
            `L'alimentation est en ${cas.tri ? 'triphasé' : 'monophasé'} :$$I_b = \\dfrac{P}{${r}U \\times \\cos\\varphi}$$`,
            `Application numérique :$$\\begin{aligned} I_b &= \\dfrac{${P}}{${r}${U} \\times ${fr(c, 2)}} \\\\[8pt] I_b &= ${fr(I, 1)}\\ \\text{A} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Calibre d\'un disjoncteur',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Nora équipe le tableau d\'une école. Le départ alimente un ventilateur d\'extraction triphasé', p: [30, 75], c: [0.78, 0.86] },
          { t: 'Paul refait le tableau d\'une blanchisserie. Le départ alimente une pompe triphasée', p: [55, 140], c: [0.8, 0.88] },
          { t: 'Yanis équipe un local technique d\'hôtel. Le départ alimente un petit groupe froid triphasé', p: [90, 260], c: [0.8, 0.9] }
        ]);
        const serie = [6, 10, 16, 20, 25, 32, 40, 50, 63];
        let P, c, I, i;
        do {
          P = 100 * rand(cas.p[0], cas.p[1]); c = randFloat(cas.c[0], cas.c[1], 2);
          I = parseFloat((P / (Math.sqrt(3) * 400 * c)).toFixed(1));
          i = serie.findIndex(s => s >= I);
        } while (i < 1 || serie[i] - I < 0.6 || I - serie[i - 1] < 0.3);
        const In = serie[i];
        return {
          statement: `${cas.t} de ${nb(P / 1000, 1)} kW absorbés, avec un facteur de puissance de ${nb(c, 2)}, sous 400 V.<br/><br/>Le magasin propose des disjoncteurs de 6, 10, 16, 20, 25, 32, 40, 50 et 63 A. On retient le plus petit calibre qui convient.<br/><br/><strong>Quel calibre faut-il choisir, en A ?</strong>`,
          answer: In, tolerance: 0.5, unit: 'A',
          pieges: [serie[i - 1], I],
          hint: 'Calcule d\'abord le courant d\'emploi en triphasé. Le calibre doit être égal ou supérieur à ce courant.',
          solution: [
            `Courant d'emploi :$$\\begin{aligned} I_b &= \\dfrac{P}{\\sqrt{3} \\times U \\times \\cos\\varphi} \\\\[8pt] I_b &= \\dfrac{${P}}{\\sqrt{3} \\times 400 \\times ${fr(c, 2)}} \\\\[8pt] I_b &= ${fr(I, 1)}\\ \\text{A} \\end{aligned}$$`,
            `Le calibre de ${serie[i - 1]} A est inférieur à ce courant : il ne convient pas. Le premier calibre supérieur est :$$I_n = ${In}\\ \\text{A}$$`,
            `Il reste à vérifier que le câble supporte au moins ${In} A.`
          ]
        };
      }
    },
    {
      titre: 'Arrivée d\'un tableau divisionnaire',
      source: null,
      generate(){
        const cas = pick([
          { t: 'd\'une chaufferie', a: ['la pompe à chaleur', 'les pompes', 'le ballon électrique'], p: [[120, 220], [15, 35], [30, 60]] },
          { t: 'd\'un atelier', a: ['le compresseur d\'air', 'la ventilation', 'l\'éclairage'], p: [[70, 150], [30, 60], [20, 40]] },
          { t: 'd\'une cuisine collective', a: ['les fours', 'la hotte et sa CTA', 'le lave-vaisselle'], p: [[180, 300], [30, 60], [60, 120]] }
        ]);
        const p = cas.p.map(([a, b]) => rand(a, b) / 10);
        const ks = pick([0.6, 0.7, 0.75, 0.8]);
        const c = pick([0.85, 0.88, 0.9]);
        const s = parseFloat((p[0] + p[1] + p[2]).toFixed(1));
        const P = parseFloat((s * ks).toFixed(2));
        const I = parseFloat((P * 1000 / (Math.sqrt(3) * 400 * c)).toFixed(1));
        return {
          statement: `Le tableau divisionnaire ${cas.t} alimente trois départs : ${cas.a[0]} (${nb(p[0], 1)} kW), ${cas.a[1]} (${nb(p[1], 1)} kW) et ${cas.a[2]} (${nb(p[2], 1)} kW). Ces appareils ne fonctionnent jamais tous à pleine puissance en même temps : on retient un coefficient de simultanéité de ${nb(ks)}.<br/><br/>L'arrivée est en triphasé 400 V, les charges sont bien réparties et le facteur de puissance global vaut ${nb(c)}.<br/><br/><strong>Quel courant faut-il prévoir sur l'arrivée du tableau, en A, arrondi au dixième ?</strong>`,
          answer: I, tolerance: Math.max(0.2, 0.01 * I), unit: 'A',
          pieges: [s * 1000 / (Math.sqrt(3) * 400 * c), P * 1000 / (400 * c), P * 1000 / (Math.sqrt(3) * 400)],
          hint: 'Additionne les trois puissances, applique le coefficient de simultanéité, puis calcule le courant en triphasé.',
          solution: [
            `Puissance installée :$$${fr(p[0], 1)} + ${fr(p[1], 1)} + ${fr(p[2], 1)} = ${fr(s, 1)}\\ \\text{kW}$$`,
            `Puissance réellement appelée au maximum :$$P = ${fr(s, 1)} \\times ${fr(ks)} = ${fr(P, 2)}\\ \\text{kW}$$`,
            `Courant sur l'arrivée :$$\\begin{aligned} I_b &= \\dfrac{P}{\\sqrt{3} \\times U \\times \\cos\\varphi} \\\\[8pt] I_b &= \\dfrac{${fr(P, 2)} \\times 1000}{\\sqrt{3} \\times 400 \\times ${fr(c)}} \\\\[8pt] I_b &= ${fr(I, 1)}\\ \\text{A} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Justifier le disjoncteur d\'un ventilateur',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2018',
      enonce: 'La CTA des vestiaires d\'une piscine possède un ventilateur de reprise de 7,5 kW, alimenté en triphasé 400 V à travers un variateur de vitesse. On prend un facteur de puissance de 0,8 et on considère que 7,5 kW est la puissance absorbée.<br/><br/>Le tableau contient un disjoncteur tripolaire de 16 A, courbe C. Cette courbe convient aux circuits dont l\'appel de courant au démarrage reste modéré.<br/><br/><strong>1. Le calibre est-il adapté ?<br/>2. La courbe C est-elle adaptée, alors qu\'un moteur branché directement appelle un fort courant au démarrage ?<br/>3. Pourquoi ce disjoncteur n\'a-t-il pas de pôle pour le neutre ?</strong>',
      correction: [
        '<strong>1.</strong> Courant d\'emploi du ventilateur :$$\\begin{aligned} I_b &= \\dfrac{P}{\\sqrt{3} \\times U \\times \\cos\\varphi} \\\\[8pt] I_b &= \\dfrac{7500}{\\sqrt{3} \\times 400 \\times 0{,}8} \\\\[8pt] I_b &= 13{,}5\\ \\text{A} \\end{aligned}$$Le calibre de 16 A est supérieur à 13,5 A : il convient.',
        '<strong>2.</strong> Oui. Le variateur fait démarrer le moteur progressivement, sans fort appel de courant. La courbe C ne s\'ouvrira donc pas au démarrage.',
        '<strong>3.</strong> Le moteur est triphasé et équilibré : il fonctionne avec les trois phases seules. Un disjoncteur à trois pôles suffit.'
      ]
    },
    {
      titre: 'Deux défauts dans un tableau de prises',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2022',
      enonce: 'Dans une salle de séminaire, le tableau contient un disjoncteur différentiel général Q4 (32 A, 30 mA). Il alimente quatre circuits de prises, protégés chacun par un disjoncteur de 16 A : Q4-1, Q4-2, Q4-3 et Q4-4.<br/><br/>Situation A : trop d\'appareils sont branchés sur le circuit de Q4-2, qui appelle 24 A.<br/>Situation B : un appareil branché sur ce même circuit a un défaut d\'isolement. Un courant de fuite passe par la terre.<br/><br/><strong>Pour chaque situation, quel appareil s\'ouvre, pourquoi, et quels circuits restent alimentés ?</strong>',
      correction: [
        '<strong>Situation A.</strong> C\'est une surcharge : 24 A dépassent le calibre de 16 A. Q4-2 s\'ouvre et protège son câble.<br/><br/>Q4 reste fermé tant que l\'ensemble ne dépasse pas 32 A. Les circuits de Q4-1, Q4-3 et Q4-4 restent alimentés.',
        '<strong>Situation B.</strong> Le courant de fuite est trop faible pour ouvrir un disjoncteur de 16 A. Le différentiel Q4 le détecte, car le courant qui part n\'est plus égal au courant qui revient.<br/><br/>Q4 s\'ouvre pour protéger les personnes. Les quatre circuits de prises sont coupés.'
      ]
    }
  ],
  probleme: {
    context: 'Le tableau d\'une chaufferie alimente une pompe à chaleur triphasée de 18 kW absorbés (400 V, facteur de puissance 0,88) et un ballon d\'eau chaude monophasé de 3 kW (230 V, résistance électrique).<br/><br/>Les calibres disponibles sont 10, 16, 20, 25, 32, 40 et 50 A. Le ballon est branché entre la phase 1 et le neutre.',
    tasks: [
      'Calculer le courant d\'emploi du départ de la pompe à chaleur et choisir son calibre.',
      'Donner le facteur de puissance du ballon en justifiant, puis calculer son courant d\'emploi et choisir son calibre.',
      'La pompe à chaleur est six fois plus puissante que le ballon. Son courant est-il six fois plus grand ? Expliquer.',
      'Quelle phase de l\'arrivée est la plus chargée ? Estimer son courant en additionnant les deux courants d\'emploi.'
    ],
    solutions: [
      '$$\\begin{aligned} I_{b1} &= \\dfrac{18000}{\\sqrt{3} \\times 400 \\times 0{,}88} \\\\[8pt] I_{b1} &= 29{,}5\\ \\text{A} \\end{aligned}$$Le premier calibre supérieur est 32 A.',
      'Le ballon est une résistance : le courant n\'est pas décalé par rapport à la tension, son facteur de puissance vaut 1.$$\\begin{aligned} I_{b2} &= \\dfrac{3000}{230 \\times 1} \\\\[8pt] I_{b2} &= 13{,}0\\ \\text{A} \\end{aligned}$$Le premier calibre supérieur est 16 A.',
      'Non. Le rapport des courants est seulement de :$$\\dfrac{29{,}5}{13{,}0} \\approx 2{,}3$$En triphasé, la puissance se partage entre trois phases. À puissance égale, le courant est environ trois fois plus faible qu\'en monophasé 230 V.',
      'La phase 1 alimente la pompe à chaleur et le ballon :$$29{,}5 + 13{,}0 = 42{,}5\\ \\text{A}$$Cette somme est un peu au-dessus de la réalité, car les deux courants ne sont pas exactement en phase. Les phases 2 et 3 ne transportent que 29,5 A.'
    ],
    finalAnswer: 'Pompe à chaleur : 29,5 A, disjoncteur de 32 A. Ballon : 13,0 A, disjoncteur de 16 A. La phase 1 est la plus chargée, avec environ 42,5 A : les prochains appareils monophasés seront à placer sur les phases 2 et 3.'
  }
});
