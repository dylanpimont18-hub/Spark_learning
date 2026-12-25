/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-gaz-premier-principe.js
   Physique-chimie : gaz parfait, transformations et premier principe
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-gaz-premier-principe',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Gaz parfait et premier principe',
  subtitle: 'Pression, volume et température d\'un gaz ; travail, chaleur et bilan d\'énergie',
  keywords: ['Gaz parfait', 'Pression absolue', 'Premier principe', 'Travail et chaleur', 'Compression adiabatique', 'Enthalpie'],

  cours: {
    intro: 'Un frigoriste met une installation neuve sous pression d\'azote pour vérifier qu\'elle est étanche. Le soir, le manomètre indique 30 bar. Le lendemain matin, il indique 28,5 bar.<br/><br/>Y a-t-il une fuite ? Pas forcément : la nuit a refroidi le gaz, et sa pression a baissé. Un calcul simple permet de trancher.',
    principe: '<strong>Le gaz parfait.</strong> Les molécules d\'un gaz bougent sans cesse et frappent les parois : c\'est la pression. Plus le gaz est chaud, plus elles vont vite. À volume fixé, chauffer un gaz augmente donc sa pression. L\'équation des gaz parfaits relie pression, volume, quantité de gaz et température. Elle convient bien à l\'air, à l\'azote et, de façon approchée, à la vapeur d\'un fluide frigorigène.<br/><br/><strong>Le premier principe.</strong> L\'énergie se conserve. L\'énergie interne $U$ d\'un gaz est l\'énergie de ses molécules. Elle change de deux façons seulement : par le travail $W$, quand on comprime ou détend le gaz, et par la chaleur $Q$, quand il est en contact avec un corps plus chaud ou plus froid.<br/><br/><strong>Les signes.</strong> On se place du côté du gaz. Ce qu\'il reçoit est positif, ce qu\'il cède est négatif.<br/><br/><strong>Un gaz qu\'on comprime vite s\'échauffe</strong>, même sans aucune flamme : le travail reçu augmente son énergie interne. C\'est ce qui se passe dans une pompe à vélo ou dans un compresseur.',
    diagram: {
      title: 'Quatre transformations à partir du même état A',
      svg: `
        <svg viewBox="0 0 360 248" role="img" aria-labelledby="gp-pv-t gp-pv-d">
          <title id="gp-pv-t">Transformations d'un gaz dans le diagramme pression-volume</title>
          <desc id="gp-pv-d">Depuis l'état A, l'isochore est verticale, l'isobare est horizontale. Vers la gauche, l'isotherme et l'adiabatique montent. L'adiabatique est la plus raide : pour le même volume, sa pression est plus élevée.</desc>
          <path class="axe" d="M40 216V22M35.500 30L40 21L44.500 30M34 210H346M338 205.500L347 210L338 214.500"/>
          <path class="froid" d="M240 165L230.400 162.700L220.800 160.200L211.200 157.400L201.600 154.300L192 150.800L182.400 146.800L172.800 142.200L163.200 136.900L153.600 130.800L144 123.500L134.400 114.700L124.800 103.900L115.200 90.300L105.600 72.800"/>
          <path class="chaud" d="M240 165L230.400 161.800L220.800 158.200L211.200 154.100L201.600 149.300L192 143.900L182.400 137.600L172.800 130.200L163.200 121.300L153.600 110.700L144 97.600L134.400 81.300L130 72.800"/>
          <path class="trait" d="M240 165V72M240 165H330"/>
          <circle class="point" cx="240" cy="165" r="4"/>
          <text class="texte" x="236" y="186" font-size="13" text-anchor="middle">A</text>
          <text class="texte" x="84" y="58" font-size="13" text-anchor="middle">Isotherme</text>
          <text class="texte" x="170" y="58" font-size="13" text-anchor="middle">Adiabatique</text>
          <text class="texte" x="250" y="84" font-size="13">Isochore</text>
          <text class="texte" x="298" y="156" font-size="13" text-anchor="middle">Isobare</text>
          <text class="texte-doux" x="52" y="32" font-size="13">Pression</text>
          <text class="texte-doux" x="346" y="232" font-size="13" text-anchor="end">Volume</text>
        </svg>`,
      caption: 'Quand on comprime un gaz sans échange de chaleur (adiabatique), il s\'échauffe. Sa pression monte donc plus vite que si sa température restait constante.'
    },
    diagrams: [
      {
        title: 'Le bilan d\'énergie d\'un gaz',
        svg: `
          <svg viewBox="0 0 360 150" role="img" aria-labelledby="gp-bi-t gp-bi-d">
            <title id="gp-bi-t">Travail et chaleur reçus par un gaz</title>
            <desc id="gp-bi-d">Un gaz enfermé dans un cylindre reçoit un travail W par le piston à gauche et une chaleur Q par la paroi à droite. Son énergie interne augmente de W plus Q.</desc>
            <path class="trait" d="M126 36H236V106H126M136 36V106"/>
            <path class="chaud" d="M30 71H126M118 66.500L127 71L118 75.500M330 71H240M248 66.500L239 71L248 75.500"/>
            <text class="texte" x="188" y="76" font-size="14" text-anchor="middle">Gaz</text>
            <text class="texte" x="70" y="56" font-size="13" text-anchor="middle">Travail W</text>
            <text class="texte" x="294" y="56" font-size="13" text-anchor="middle">Chaleur Q</text>
            <text class="accent" x="184" y="134" font-size="14" text-anchor="middle">ΔU = W + Q</text>
          </svg>`,
        caption: 'Les deux flèches entrent : c\'est la convention. Si le gaz cède de la chaleur, Q est simplement négatif.'
      }
    ],
    definitions: [
      { term: 'Pression absolue et relative', def: 'La pression absolue se compte à partir du vide. Un manomètre affiche la pression relative : il indique 0 à l\'air libre. On ajoute environ 1 bar pour passer de la pression relative à la pression absolue.' },
      { term: 'Température absolue', def: 'Température en kelvins : $T = \\theta + 273$, avec $\\theta$ en °C. L\'équation des gaz parfaits ne marche qu\'en kelvins.' },
      { term: 'Énergie interne $U$', def: 'Énergie des molécules du gaz, en joules. Pour un gaz parfait, elle ne dépend que de la température : si $T$ ne change pas, $U$ ne change pas.' },
      { term: 'Isochore, isobare, isotherme', def: 'Transformations à volume constant, à pression constante, à température constante.' },
      { term: 'Transformation adiabatique', def: 'Transformation sans échange de chaleur : $Q = 0$. Une compression très rapide, ou dans un cylindre isolé, s\'en approche.' },
      { term: 'Enthalpie $H$', def: 'Grandeur qui réunit l\'énergie interne et l\'énergie liée à la pression : $H = U + pV$. On l\'utilise pour un fluide qui traverse une machine, comme un compresseur ou un échangeur.' },
      { term: 'Travail de transvasement', def: 'Travail massique $w_{\\text{tr}}$ apporté par les pièces mobiles d\'une machine au fluide qui la traverse, par exemple par le piston ou la roue d\'un compresseur.' }
    ],
    formulas: [
      { tex: 'p\\,V = n\\,R\\,T', legende: 'Équation des gaz parfaits<br/>$p$ : pression absolue (Pa ; 1 bar = $10^5$ Pa)<br/>$V$ : volume (m³)<br/>$n$ : quantité de gaz (mol)<br/>$R$ : 8,314 J/(mol·K)<br/>$T$ : température (K)' },
      { tex: '\\dfrac{p_1 V_1}{T_1} = \\dfrac{p_2 V_2}{T_2}', legende: 'Même quantité de gaz dans deux états<br/>Pressions absolues et températures en kelvins<br/>À volume constant, $V$ se simplifie' },
      { tex: '\\Delta U = W + Q', legende: 'Premier principe pour un gaz enfermé<br/>$\\Delta U$ : variation d\'énergie interne (J)<br/>$W$ et $Q$ : travail et chaleur reçus (J)<br/>Pour un gaz parfait : $\\Delta U = n\\,C_v\\,\\Delta T$' },
      { tex: '\\Delta h = w_{\\text{tr}} + q', legende: 'Premier principe pour un fluide qui traverse une machine en régime permanent (vitesse et altitude inchangées)<br/>$\\Delta h$ : variation d\'enthalpie massique (J/kg)<br/>$w_{\\text{tr}}$ et $q$ : travail et chaleur reçus par kilogramme<br/>Pour un gaz parfait : $\\Delta h = c_p\\,\\Delta T$' },
      { tex: 'T_2 = T_1 \\times \\left(\\dfrac{p_2}{p_1}\\right)^{\\frac{\\gamma - 1}{\\gamma}}', legende: 'Compression adiabatique idéale (réversible)<br/>$T_1$, $T_2$ : températures (K)<br/>$p_1$, $p_2$ : pressions absolues<br/>$\\gamma$ : coefficient adiabatique du gaz (1,40 pour l\'air)' }
    ],
    method: {
      title: 'Traiter une transformation de gaz',
      steps: [
        'Décrire l\'état 1 et l\'état 2. Noter ce qui ne change pas : volume, pression, température ou quantité de gaz.',
        'Convertir : températures en kelvins, pressions en valeurs absolues.',
        'Écrire la relation entre les deux états et la simplifier, puis calculer l\'inconnue.',
        'Pour l\'énergie, choisir le bon bilan : $\\Delta U = W + Q$ si le gaz est enfermé, $\\Delta h = w_{\\text{tr}} + q$ s\'il traverse une machine.',
        'Vérifier les signes : un gaz comprimé reçoit un travail positif ; un gaz refroidi reçoit une chaleur négative.',
        'Revenir à l\'unité demandée : °C, ou pression relative.'
      ]
    },
    example: {
      statement: 'Un réservoir d\'air comprimé de 50 L est fermé. La pression absolue y est de 8,00 bar à 20 °C. Le soleil le chauffe jusqu\'à 45 °C.<br/><br/>Donnée : pour l\'air, $C_v$ = 20,8 J/(mol·K).<br/><br/>Calculer la nouvelle pression et la chaleur reçue par l\'air.',
      steps: [
        'Le volume et la quantité d\'air ne changent pas. Températures : 293 K, puis 318 K.',
        'Nouvelle pression :$$\\begin{aligned} p_2 &= p_1 \\times \\dfrac{T_2}{T_1} \\\\[8pt] p_2 &= 8{,}00 \\times \\dfrac{318}{293} \\\\[8pt] p_2 &= 8{,}68\\ \\text{bar} \\end{aligned}$$',
        'Quantité d\'air, avec $p_1 = 8{,}00 \\times 10^5$ Pa et $V = 0{,}050$ m³ :$$\\begin{aligned} n &= \\dfrac{p_1 V}{R\\,T_1} \\\\[8pt] n &= \\dfrac{8{,}00 \\times 10^5 \\times 0{,}050}{8{,}314 \\times 293} \\\\[8pt] n &= 16{,}4\\ \\text{mol} \\end{aligned}$$',
        'Le volume est fixe : aucune paroi ne bouge, donc $W = 0$. Le premier principe donne :$$\\begin{aligned} Q &= \\Delta U = n\\,C_v\\,\\Delta T \\\\[8pt] Q &= 16{,}4 \\times 20{,}8 \\times 25 \\\\[8pt] Q &= 8528\\ \\text{J} \\approx 8{,}5\\ \\text{kJ} \\end{aligned}$$'
      ],
      answer: 'La pression absolue monte à 8,68 bar, soit environ 7,7 bar au manomètre. L\'air a reçu 8,5 kJ de chaleur. Une soupape reste indispensable : un incendie ferait monter la pression bien plus haut.'
    },
    piege: '<strong>Calculer avec des degrés Celsius ou avec la pression du manomètre.</strong> Dans l\'exemple, le rapport 45/20 donnerait une pression de 18 bar : l\'air n\'a pourtant gagné que 25 °C.<br/><br/>L\'équation des gaz parfaits compte à partir du zéro absolu et du vide. Il faut donc des kelvins et une pression absolue. À la fin, si on demande la valeur lue au manomètre, on retire 1 bar.',
    recap: [
      'Gaz parfait : $pV = nRT$, avec une pression absolue en pascals et une température en kelvins.',
      'À volume constant, la pression est proportionnelle à la température absolue.',
      'Premier principe pour un gaz enfermé : $\\Delta U = W + Q$. Ce que le gaz reçoit est positif.',
      'Une compression rapide échauffe le gaz, même sans apport de chaleur.',
      'Pour un fluide qui traverse une machine, on utilise l\'enthalpie : $\\Delta h = w_{\\text{tr}} + q$.'
    ]
  },

  quiz: [
    {
      q: 'Un manomètre affiche 6 bar sur une cuve d\'air. Quelle pression utilise-t-on dans l\'équation des gaz parfaits ?',
      options: ['5 bar', '6 bar', '7 bar', '60 bar'],
      answer: 2,
      correction: 'Le manomètre donne la pression relative. On ajoute la pression atmosphérique, environ 1 bar : 7 bar en absolu, soit $7 \\times 10^5$ Pa.'
    },
    {
      q: 'Une bouteille d\'azote fermée passe de 27 °C à 57 °C. Que devient sa pression absolue ?',
      options: [
        'Elle augmente de 10 %',
        'Elle double presque',
        'Elle reste la même',
        'Elle augmente de 30 %'
      ],
      answer: 0,
      correction: 'À volume constant, la pression suit la température absolue :$$\\dfrac{330}{300} = 1{,}10$$Le rapport 57/27, en degrés Celsius, laisse croire que la pression double.'
    },
    {
      q: 'On bouche une pompe à vélo et on enfonce le piston d\'un coup. Pourquoi l\'air s\'échauffe-t-il ?',
      options: [
        'L\'air reçoit la chaleur de la main',
        'Le nombre de molécules augmente dans le cylindre',
        'La pression baisse, donc la température monte',
        'L\'air reçoit un travail qui augmente son énergie interne'
      ],
      answer: 3,
      correction: 'La compression est si rapide que la chaleur n\'a pas le temps de sortir : $Q \\approx 0$, donc $\\Delta U = W$, positif. Le frottement du piston ajoute un peu de chaleur, mais il n\'explique pas l\'essentiel.'
    },
    {
      q: 'Un gaz reçoit un travail de 500 J et cède 200 J de chaleur. Quelle est la variation de son énergie interne ?',
      options: ['+700 J', '+300 J', '−300 J', '−700 J'],
      answer: 1,
      correction: 'Travail reçu : +500 J. Chaleur cédée : −200 J.$$\\Delta U = 500 - 200 = 300\\ \\text{J}$$Répondre 700 J oublie le signe de la chaleur cédée.'
    },
    {
      q: 'Un gaz parfait est comprimé lentement, à température constante. Que vaut la variation de son énergie interne ?',
      options: [
        'Elle est positive, car il reçoit du travail',
        'Elle est négative, car il cède de la chaleur',
        'Elle est nulle, car sa température ne change pas',
        'Elle est égale au travail reçu par le gaz'
      ],
      answer: 2,
      correction: 'L\'énergie interne d\'un gaz parfait ne dépend que de sa température. Le gaz reçoit bien du travail, mais il cède la même quantité de chaleur : $Q = -W$.'
    },
    {
      q: 'On chauffe de l\'air dans une bouteille rigide et fermée. Que vaut le travail reçu par l\'air ?',
      options: [
        'Zéro, car le volume ne change pas',
        'Il est égal à la chaleur reçue',
        'Il est positif, car la pression augmente',
        'Il est négatif, car l\'air pousse les parois'
      ],
      answer: 0,
      correction: 'Il n\'y a de travail que si une paroi se déplace. L\'air pousse bien sur les parois, mais elles ne bougent pas. Toute la chaleur reçue augmente l\'énergie interne.'
    },
    {
      q: 'On comprime le même air de 1 bar à 8 bar, une fois lentement en le refroidissant, une fois très vite. Dans quel cas la température finale est-elle la plus élevée ?',
      options: [
        'Dans la compression lente, car elle dure plus longtemps',
        'Dans la compression rapide, car la chaleur reste dans l\'air',
        'Dans aucun des deux, car la pression finale est la même',
        'Dans la compression lente, car l\'air reçoit de la chaleur'
      ],
      answer: 1,
      correction: 'La compression rapide est presque adiabatique : le travail reçu reste dans l\'air sous forme d\'énergie interne. Dans la compression lente et refroidie, la chaleur sort au fur et à mesure.'
    },
    {
      q: 'Quelle est la masse volumique de l\'air chaud par rapport à l\'air froid, à la même pression ?',
      options: [
        'Plus grande, car l\'air chaud contient plus d\'énergie',
        'Identique, car la composition ne change pas',
        'Plus grande, car les molécules vont plus vite',
        'Plus faible, car il occupe plus de volume'
      ],
      answer: 3,
      correction: 'À pression constante, le volume augmente avec la température absolue. La même masse occupe plus de place : l\'air chaud est plus léger et monte, d\'où le tirage des cheminées.'
    },
    {
      q: 'Un compresseur bien isolé aspire un gaz et le refoule. Quel bilan s\'applique au fluide qui le traverse ?',
      options: [
        '$\\Delta h = 0$',
        '$\\Delta h = w_{\\text{tr}}$',
        '$\\Delta h = q$',
        '$w_{\\text{tr}} = -q$'
      ],
      answer: 1,
      correction: 'Pour un fluide en écoulement, $\\Delta h = w_{\\text{tr}} + q$. Le compresseur est isolé : $q = 0$. Le bilan $\\Delta h = q$ est celui d\'un échangeur, et $\\Delta h = 0$ celui d\'un détendeur.'
    },
    {
      q: 'Combien de moles contient 1 m³ d\'air à 20 °C sous 1 bar (10⁵ Pa) ?',
      options: ['Environ 0,04 mol', 'Environ 0,4 mol', 'Environ 41 mol', 'Environ 600 mol'],
      answer: 2,
      correction: '$$n = \\dfrac{10^5 \\times 1}{8{,}314 \\times 293} = 41\\ \\text{mol}$$Avec 20 au lieu de 293 K, on trouve environ 600 mol. Avec une masse molaire de 29 g/mol, 41 mol pèsent 1,2 kg : c\'est bien la masse d\'un mètre cube d\'air.'
    }
  ],

  exercices: [
    {
      titre: 'Fuite ou refroidissement ?',
      source: null,
      generate() {
        const c = pick([
          { t: 'Un frigoriste met un circuit neuf sous pression d\'azote', p: [28, 40] },
          { t: 'Un installateur éprouve un réseau d\'air comprimé avec de l\'azote', p: [10, 16] },
          { t: 'Un technicien contrôle les liaisons d\'une climatisation avec de l\'azote', p: [25, 38] }
        ]);
        const p1 = rand(c.p[0], c.p[1]), t1 = rand(24, 34), t2 = t1 - rand(12, 20);
        const p2a = parseFloat(((p1 + 1) * (t2 + 273) / (t1 + 273)).toFixed(1)), r = parseFloat((p2a - 1).toFixed(1));
        return {
          statement: `${c.t}. En fin d'après-midi, le manomètre indique ${p1},0 bar et la température est de ${t1} °C. On isole le circuit pour la nuit. Le lendemain matin, il fait ${t2} °C.<br/><br/>Avant de chercher une fuite, il faut savoir quelle pression le manomètre doit afficher si le circuit est étanche. La pression atmosphérique est de 1,0 bar.<br/><br/><strong>Quelle pression relative attend-on le matin, en bar, au dixième ?</strong>`,
          answer: r, tolerance: 0.12, unit: 'bar',
          pieges: [p1, p1 * t2 / t1, (p1 + 1) * (t1 + 273) / (t2 + 273) - 1, p2a],
          hint: 'Le volume et la quantité d\'azote ne changent pas. Passe en pression absolue et en kelvins, puis reviens à la pression relative.',
          solution: [
            `État 1 : pression absolue ${p1 + 1},0 bar, température ${t1 + 273} K. État 2 : température ${t2 + 273} K.`,
            `Le volume ne change pas :$$\\begin{aligned} p_2 &= p_1 \\times \\dfrac{T_2}{T_1} \\\\[8pt] p_2 &= ${fr(p1 + 1, 1)} \\times \\dfrac{${t2 + 273}}{${t1 + 273}} \\\\[8pt] p_2 &= ${fr(p2a, 1)}\\ \\text{bar} \\end{aligned}$$`,
            `Le manomètre affiche la pression relative :$$${fr(p2a, 1)} - 1{,}0 = ${fr(r, 1)}\\ \\text{bar}$$`,
            'Si le manomètre affiche nettement moins, le circuit fuit.'
          ]
        };
      }
    },
    {
      titre: 'Masse d\'air contenue dans un volume',
      source: null,
      generate() {
        const c = pick([
          { t: 'Un chauffagiste étudie un gymnase', o: 'Il veut connaître la masse d\'air à réchauffer.', V: [300, 900], k: 10, p: [98000, 102000], u: 'L\'air est à la pression atmosphérique' },
          { t: 'Un exploitant étudie la salle hors sac d\'une station de ski, à 2 000 m d\'altitude', o: 'L\'air y est plus léger qu\'au niveau de la mer, et il faut corriger les débits.', V: [150, 500], k: 5, p: [78000, 81000], u: 'L\'air est à la pression atmosphérique' },
          { t: 'Un atelier possède une grande cuve d\'air comprimé', o: 'Le service de maintenance veut connaître la masse d\'air stockée.', V: [2, 9], k: 1, p: [700000, 1100000], u: 'L\'air est comprimé' }
        ]);
        const V = c.k * rand(Math.ceil(c.V[0] / c.k), Math.floor(c.V[1] / c.k)), t = rand(8, 24);
        const p = c.p[0] > 5e5 ? 1e5 * rand(7, 11) : 1000 * rand(c.p[0] / 1000, c.p[1] / 1000);
        const n = Math.round(p * V / (8.314 * (t + 273))), m = parseFloat((n * 0.029).toFixed(1));
        return {
          statement: `${c.t}. ${c.o} Le volume est de ${V} m³ et la température de ${t} °C. ${c.u} : ${nb(p)} Pa en pression absolue.<br/><br/>Données : $R$ = 8,314 J/(mol·K) ; masse molaire de l'air 29 g/mol.<br/><br/><strong>Quelle est la masse d'air contenue dans ce volume, en kg, au dixième ?</strong>`,
          answer: m, tolerance: Math.max(0.2, 0.006 * m), unit: 'kg',
          pieges: [p * V / (8.314 * t) * 0.029, n, m * 1000],
          hint: 'Calcule la quantité de matière avec l\'équation des gaz parfaits, en kelvins. La masse molaire doit ensuite être en kg/mol.',
          solution: [
            `Température absolue :$$T = ${t} + 273 = ${t + 273}\\ \\text{K}$$`,
            `Quantité d'air :$$\\begin{aligned} n &= \\dfrac{p\\,V}{R\\,T} \\\\[8pt] n &= \\dfrac{${p > 5e5 ? fr(p / 1e5, 1) + ' \\times 10^{5}' : p} \\times ${V}}{8{,}314 \\times ${t + 273}} \\\\[8pt] n &= ${n}\\ \\text{mol} \\end{aligned}$$`,
            `Masse d'air :$$m = ${n} \\times 0{,}029 = ${fr(m, 1)}\\ \\text{kg}$$`
          ]
        };
      }
    },
    {
      titre: 'Température à la sortie d\'un compresseur',
      source: 'D\'après le sujet de BTS FED, session 2018',
      generate() {
        const g = pick([
          { t: 'Un compresseur d\'atelier aspire de l\'air', g: 1.40, e: 0.286, n: 'de l\'air', p1: [10, 10], p2: [50, 100], th: [12, 30] },
          { t: 'Le compresseur d\'une pompe à chaleur aspire de la vapeur de R410A', g: 1.175, e: 0.149, n: 'de la vapeur de R410A', p1: [75, 95], p2: [240, 330], th: [4, 14] },
          { t: 'Le compresseur d\'une climatisation aspire de la vapeur de R410A', g: 1.175, e: 0.149, n: 'de la vapeur de R410A', p1: [90, 110], p2: [250, 340], th: [8, 18] }
        ]);
        const p1 = rand(g.p1[0], g.p1[1]) / 10, p2 = rand(g.p2[0], g.p2[1]) / 10, t = rand(g.th[0], g.th[1]);
        const x = parseFloat((p2 / p1).toFixed(2)), T2 = Math.round((t + 273) * Math.pow(x, g.e)), r = T2 - 273;
        return {
          statement: `${g.t} à ${t} °C, sous une pression absolue de ${nb(p1, 1)} bar, et la refoule à ${nb(p2, 1)} bar en absolu. On assimile le fluide à un gaz parfait. La compression est supposée adiabatique et sans frottement.<br/><br/>Une température trop élevée abîmerait l'huile du compresseur : on veut donc la prévoir. Le coefficient adiabatique ${g.n} est $\\gamma = ${fr(g.g)}$.<br/><br/><strong>Quelle est la température en fin de compression, en °C, à l'unité près ?</strong>`,
          answer: r, tolerance: 2, unit: '°C',
          pieges: [t * Math.pow(x, g.e), T2, (t + 273) * Math.pow(x, 1 / g.g) - 273],
          hint: 'Calcule d\'abord l\'exposant et le rapport des pressions. La température de départ doit être en kelvins. Pense à revenir en degrés Celsius à la fin.',
          solution: [
            `Température d'aspiration : ${t + 273} K.`,
            `Exposant et rapport des pressions :$$\\begin{aligned} \\dfrac{\\gamma - 1}{\\gamma} &= \\dfrac{${fr(parseFloat((g.g - 1).toFixed(3)))}}{${fr(g.g)}} = ${fr(g.e, 3)} \\\\[8pt] \\dfrac{p_2}{p_1} &= \\dfrac{${fr(p2, 1)}}{${fr(p1, 1)}} = ${fr(x, 2)} \\end{aligned}$$`,
            `Température finale :$$\\begin{aligned} T_2 &= ${t + 273} \\times ${fr(x, 2)}^{${fr(g.e, 3)}} \\\\[8pt] T_2 &= ${T2}\\ \\text{K} = ${r}\\ \\text{°C} \\end{aligned}$$`,
            'Dans un compresseur réel, les frottements échauffent encore le fluide : la température de refoulement est plus élevée.'
          ]
        };
      }
    },
    {
      titre: 'La compression du R410A dans une pompe à chaleur',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2018',
      enonce: 'La pompe à chaleur d\'une piscine comprime de la vapeur de R410A, assimilée à un gaz parfait. La compression est adiabatique et réversible : de 2 °C et 8,3 bar à 30,6 bar (pressions absolues).<br/><br/>Données : $\\gamma = 1{,}175$ ; $c_p$ = 770 J/(kg·K) ; débit massique 0,65 kg/s ; puissance cédée au condenseur 100 kW.<br/><br/><strong>1. Vérifie que la température finale est voisine de 61 °C.<br/>2. Calcule la variation d\'enthalpie massique du fluide.<br/>3. Montre que le travail massique de transvasement est égal à cette variation.<br/>4. Calcule la puissance reçue par le fluide dans le compresseur.<br/>5. Calcule la chaleur massique cédée au condenseur, puis l\'efficacité de la machine.</strong>',
      correction: [
        '<strong>1.</strong> Exposant :$$\\dfrac{0{,}175}{1{,}175} = 0{,}149$$Température finale :$$\\begin{aligned} T_2 &= 275 \\times \\left(\\dfrac{30{,}6}{8{,}3}\\right)^{0{,}149} \\\\[8pt] T_2 &= 334\\ \\text{K} = 61\\ \\text{°C} \\end{aligned}$$',
        '<strong>2.</strong> Pour un gaz parfait :$$\\begin{aligned} \\Delta h &= c_p\\,\\Delta T \\\\[8pt] \\Delta h &= 770 \\times (61 - 2) \\\\[8pt] \\Delta h &= 45430\\ \\text{J/kg} \\approx 45{,}4\\ \\text{kJ/kg} \\end{aligned}$$',
        '<strong>3.</strong> Premier principe pour un fluide en écoulement permanent, en négligeant la vitesse et l\'altitude :$$\\Delta h = w_{\\text{tr}} + q$$La compression est adiabatique : $q = 0$. Donc $w_{\\text{tr}} = \\Delta h = 45{,}4$ kJ/kg.',
        '<strong>4.</strong> Chaque seconde, 0,65 kg de fluide reçoit ce travail :$$P = 0{,}65 \\times 45{,}4 = 29{,}5\\ \\text{kW}$$',
        '<strong>5.</strong> Chaleur cédée par kilogramme :$$\\dfrac{100}{0{,}65} = 154\\ \\text{kJ/kg}$$Du point de vue du fluide, elle est négative : $q = -154$ kJ/kg.<br/><br/>Efficacité, rapport de la chaleur utile au travail reçu :$$\\dfrac{154}{45{,}4} = 3{,}4$$La machine fournit 3,4 fois plus de chaleur que le travail reçu par le fluide. Le reste est prélevé à l\'extérieur.'
      ]
    },
    {
      titre: 'Le vase d\'expansion d\'un chauffage',
      type: 'libre',
      source: null,
      enonce: 'Un vase d\'expansion de 50 L contient une membrane, avec de l\'azote d\'un côté et l\'eau du chauffage de l\'autre. Avant la mise en eau, l\'azote occupe les 50 L, à la pression relative de 1,5 bar. La température du vase reste constante. La pression atmosphérique est de 1,0 bar.<br/><br/><strong>1. En service, le manomètre indique 2,5 bar. Quel volume l\'azote occupe-t-il ?<br/>2. Quel volume d\'eau le vase contient-il alors ?<br/>3. Un collègue fait le calcul avec les pressions relatives. Quel volume d\'eau trouve-t-il ? Pourquoi son résultat est-il gênant ?<br/>4. Au fil des ans, le vase a perdu une partie de son azote. Que se passe-t-il quand le chauffage démarre ?</strong>',
      correction: [
        '<strong>1.</strong> La température et la quantité d\'azote ne changent pas, donc $p_1 V_1 = p_2 V_2$, en pressions absolues : 2,5 bar, puis 3,5 bar.$$\\begin{aligned} V_2 &= 50 \\times \\dfrac{2{,}5}{3{,}5} \\\\[8pt] V_2 &= 35{,}7\\ \\text{L} \\end{aligned}$$',
        '<strong>2.</strong>$$50 - 35{,}7 = 14{,}3\\ \\text{L}$$',
        '<strong>3.</strong> Avec les pressions relatives :$$V_2 = 50 \\times \\dfrac{1{,}5}{2{,}5} = 30\\ \\text{L}$$Il trouve 20 L d\'eau au lieu de 14,3 L. Il croit le vase capable d\'absorber plus d\'eau qu\'en réalité : il risque de choisir un vase trop petit.',
        '<strong>4.</strong> Avec moins d\'azote, l\'eau a déjà rempli une grande partie du vase à froid. Quand l\'eau du circuit chauffe et se dilate, il ne reste plus assez de gaz à comprimer. La pression monte vite et la soupape s\'ouvre. Il faut contrôler le gonflage du vase, circuit vidé de sa pression d\'eau.'
      ]
    }
  ],

  probleme: {
    context: 'Un atelier comprime de l\'air, assimilé à un gaz parfait. Le compresseur aspire 1,00 m³ d\'air à 20 °C sous 1,00 bar et le refoule à 8,00 bar (pressions absolues). Le constructeur propose deux modèles. Le premier est peu refroidi : la compression y est presque adiabatique. Le second est si bien refroidi que la température de l\'air reste proche de 20 °C.<br/><br/>Données : $R$ = 8,314 J/(mol·K) ; $\\gamma = 1{,}40$ ; $C_p$ = 29,1 J/(mol·K). Pour une compression à température constante et réversible, le travail de transvasement est $W_{\\text{tr}} = n\\,R\\,T \\times \\ln\\left(\\dfrac{p_2}{p_1}\\right)$.',
    tasks: [
      'Calculer la quantité d\'air aspirée.',
      'Calculer la température finale dans le premier modèle.',
      'Calculer le travail de transvasement du premier modèle.',
      'Calculer celui du second modèle, puis la chaleur à évacuer.',
      'Calculer l\'économie de travail. Que peut-on faire de la chaleur évacuée ?'
    ],
    solutions: [
      '$$\\begin{aligned} n &= \\dfrac{1{,}00 \\times 10^5 \\times 1{,}00}{8{,}314 \\times 293} \\\\[8pt] n &= 41{,}05\\ \\text{mol} \\end{aligned}$$',
      'Exposant : $\\dfrac{0{,}40}{1{,}40} = 0{,}286$.$$\\begin{aligned} T_2 &= 293 \\times 8{,}00^{0{,}286} \\\\[8pt] T_2 &= 531\\ \\text{K} = 258\\ \\text{°C} \\end{aligned}$$',
      'La compression est adiabatique : $Q = 0$, donc le travail de transvasement est égal à la variation d\'enthalpie.$$\\begin{aligned} W_{\\text{tr}} &= n\\,C_p\\,\\Delta T \\\\[8pt] W_{\\text{tr}} &= 41{,}05 \\times 29{,}1 \\times (531 - 293) \\\\[8pt] W_{\\text{tr}} &= 284\\,300\\ \\text{J} \\approx 284\\ \\text{kJ} \\end{aligned}$$',
      '$$\\begin{aligned} W_{\\text{tr}} &= 41{,}05 \\times 8{,}314 \\times 293 \\times \\ln(8{,}00) \\\\[8pt] W_{\\text{tr}} &= 207\\,900\\ \\text{J} \\approx 208\\ \\text{kJ} \\end{aligned}$$La température ne change pas, donc l\'enthalpie du gaz parfait non plus : $W_{\\text{tr}} + Q = 0$. L\'air cède 208 kJ de chaleur au circuit de refroidissement.',
      'Économie :$$\\dfrac{284 - 208}{284} = 0{,}27$$Le second modèle demande 27 % de travail en moins. La chaleur évacuée peut chauffer l\'atelier ou préchauffer de l\'eau chaude sanitaire.'
    ],
    finalAnswer: 'Refroidir l\'air pendant la compression économise jusqu\'à 27 % de travail. Un compresseur réel se situe entre ces deux limites. On s\'en approche en comprimant en deux étages, avec un refroidissement entre les deux.'
  }
});
