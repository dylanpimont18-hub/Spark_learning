/* =========================================================
   Spark Learning – data/bts-prep/bts-prep-analyse-dim.js
   Remise à niveau : vérifier une formule avec les unités et les dimensions
   ========================================================= */

window.MODULES.push({
  id: 'bts-prep-analyse-dim',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Analyse dimensionnelle',
  subtitle: 'Vérifier une formule avec ses unités et ses dimensions',
  keywords: ['Analyse dimensionnelle', 'Homogénéité', 'Dimension', 'Unité', 'Vérification d\'une formule', 'Nombre sans dimension', 'Nombre de Reynolds'],

  cours: {
    intro: 'Avant de commander une pompe, un technicien relit une note de calcul. Il y trouve la formule $P = \\rho\\, g\\, H$ pour la puissance. Il manque quelque chose, mais quoi ?<br/><br/>Sans refaire le calcul, il compare les unités des deux côtés : à gauche des watts, à droite des pascals. La formule est donc fausse. Ce contrôle prend une minute et évite une mauvaise commande.',
    principe: 'On ne peut égaler, additionner ou soustraire que des grandeurs de même nature. Ajouter 5 m et 3 kg n\'a pas de sens. Une formule qui respecte cette règle est dite <strong>homogène</strong>.<br/><br/><strong>Dimension et unité.</strong> La dimension dit de quelle nature est une grandeur : une longueur, une masse, un temps. L\'unité est l\'étalon choisi pour la mesurer. Une vitesse est toujours une longueur divisée par un temps, qu\'on la donne en m/s ou en km/h.<br/><br/><strong>Ce que le contrôle prouve.</strong> Une formule non homogène est forcément fausse. Une formule homogène n\'est pas forcément juste : un nombre sans unité, comme $\\dfrac{1}{2}$ ou $2\\pi$, peut manquer sans que le contrôle le voie.',
    diagram: {
      title: 'Contrôler la formule de la puissance hydraulique',
      svg: `
        <svg viewBox="0 0 360 262" role="img" aria-labelledby="pad-t pad-d">
          <title id="pad-t">Contrôle de l'homogénéité de la puissance hydraulique</title>
          <desc id="pad-d">Deux colonnes. À gauche, la puissance P en watts, soit des kg·m²/s³. À droite, le débit en m³/s multiplié par la pression en kg/(m·s²), soit aussi des kg·m²/s³. Les deux colonnes arrivent à la même unité : la formule est homogène.</desc>
          <text class="texte-doux" x="86" y="18" font-size="13" text-anchor="middle">Membre de gauche</text>
          <text class="texte-doux" x="268" y="18" font-size="13" text-anchor="middle">Membre de droite</text>
          <text class="texte" x="86" y="48" font-size="16" text-anchor="middle">P</text>
          <text class="texte" x="167" y="48" font-size="16" text-anchor="middle">=</text>
          <text class="texte" x="268" y="48" font-size="16" text-anchor="middle">q<tspan dy="4" font-size="13">v</tspan><tspan dy="-4"> × Δp</tspan></text>
          <path class="trait-doux" d="M86 58V80M82 74L86 81L90 74M268 58V80M264 74L268 81L272 74"/>
          <text class="texte" x="86" y="102" font-size="14" text-anchor="middle">W</text>
          <text class="texte" x="268" y="102" font-size="14" text-anchor="middle">m³/s × kg/(m·s²)</text>
          <path class="trait-doux" d="M86 112V134M82 128L86 135L90 128M268 112V134M264 128L268 135L272 128"/>
          <rect class="trait" x="30" y="144" width="112" height="34" rx="4"/>
          <rect class="trait" x="212" y="144" width="112" height="34" rx="4"/>
          <text class="texte" x="86" y="166" font-size="14" text-anchor="middle">kg·m²/s³</text>
          <text class="texte" x="268" y="166" font-size="14" text-anchor="middle">kg·m²/s³</text>
          <path class="pointille" d="M86 184V204H268V184"/>
          <text class="accent" x="177" y="228" font-size="14" text-anchor="middle">Même unité des deux côtés</text>
          <text class="texte" x="177" y="250" font-size="13" text-anchor="middle">La formule est homogène.</text>
        </svg>`,
      caption: 'On décompose chaque membre en unités de base, puis on compare.'
    },
    definitions: [
      { term: 'Dimension', def: 'Nature d\'une grandeur, indépendante de l\'unité choisie. Les plus utiles sont la longueur $\\mathrm{L}$, la masse $\\mathrm{M}$, le temps $\\mathrm{T}$, la température $\\Theta$, l\'intensité électrique $\\mathrm{I}$ et la quantité de matière $\\mathrm{N}$.' },
      { term: 'Notation $[x]$', def: 'Se lit « dimension de $x$ ». Exemple pour une vitesse : $[v] = \\mathrm{L \\cdot T^{-1}}$, c\'est-à-dire une longueur divisée par un temps.' },
      { term: 'Unités de base', def: 'Le mètre, le kilogramme, la seconde, le kelvin, l\'ampère, la mole et la candela. Toutes les autres unités s\'écrivent avec celles-ci. Exemple : $1\\ \\text{N} = 1\\ \\text{kg} \\cdot \\text{m} \\cdot \\text{s}^{-2}$.' },
      { term: 'Formule homogène', def: 'Formule dont les deux membres ont la même dimension, et dont tous les termes d\'une somme ont aussi la même dimension.' },
      { term: 'Grandeur sans dimension', def: 'Rapport de deux grandeurs de même nature, ou nombre pur. Sa valeur ne dépend pas des unités choisies. Exemples : un rendement, un COP, le nombre de Reynolds, le nombre $\\pi$.' }
    ],
    formulas: [
      { tex: 'A = B + C \\ \\Rightarrow\\ [A] = [B] = [C]', legende: 'Principe d\'homogénéité : on n\'additionne et on n\'égale que des grandeurs de même dimension.' },
      { tex: '[F] = \\mathrm{M \\cdot L \\cdot T^{-2}}', legende: '$F$ : force, en newtons (N)<br/>Elle vient de $F = m \\times a$.' },
      { tex: '[E] = \\mathrm{M \\cdot L^2 \\cdot T^{-2}}', legende: '$E$ : énergie ou chaleur, en joules (J)<br/>Une énergie est une force multipliée par une longueur.' },
      { tex: '[P] = \\mathrm{M \\cdot L^2 \\cdot T^{-3}}', legende: '$P$ : puissance, en watts (W)<br/>Une puissance est une énergie divisée par un temps.' },
      { tex: '[p] = \\mathrm{M \\cdot L^{-1} \\cdot T^{-2}}', legende: '$p$ : pression, en pascals (Pa)<br/>Une pression est une force divisée par une surface.' },
      { tex: '[U] = \\mathrm{M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}}', legende: '$U$ : tension électrique, en volts (V)<br/>Elle vient de $U = \\dfrac{P}{I}$.' },
      { tex: 'Re = \\dfrac{\\rho \\times v \\times D}{\\mu}', legende: '$Re$ : nombre de Reynolds, sans unité<br/>$\\rho$ : masse volumique (kg/m³)<br/>$v$ : vitesse (m/s)<br/>$D$ : diamètre intérieur (m)<br/>$\\mu$ : viscosité dynamique (Pa·s), avec $[\\mu] = \\mathrm{M \\cdot L^{-1} \\cdot T^{-1}}$' }
    ],
    method: {
      title: 'Contrôler une formule',
      steps: [
        'Faire la liste des grandeurs de la formule, avec l\'unité de chacune.',
        'Remplacer chaque unité composée (N, Pa, J, W, V) par des unités de base ou par sa dimension.',
        'Simplifier : on additionne les exposants dans un produit, on les soustrait dans un quotient.',
        'Comparer les deux membres, puis chaque terme d\'une somme.',
        'Conclure : si les dimensions diffèrent, la formule est fausse. Si elles sont les mêmes, vérifier encore les nombres, comme $\\dfrac{1}{2}$ ou $2\\pi$, dans le cours.'
      ]
    },
    example: {
      statement: 'Trois collègues proposent chacun une formule pour la puissance utile d\'une pompe. Le débit volumique est $q_v$ (m³/s), la hauteur est $H$ (m), la masse volumique de l\'eau est $\\rho$ (kg/m³) et la pesanteur est $g$ (m/s²).$$\\begin{aligned} (1)\\quad P &= \\rho\\, g\\, H \\\\[4pt] (2)\\quad P &= \\rho\\, g\\, q_v\\, H \\\\[4pt] (3)\\quad P &= \\dfrac{1}{2}\\, \\rho\\, g\\, q_v\\, H \\end{aligned}$$Lesquelles peut-on écarter par le contrôle des dimensions ?',
      steps: [
        'Dimension attendue, celle d\'une puissance :$$[P] = \\mathrm{M \\cdot L^2 \\cdot T^{-3}}$$',
        'Formule (1) :$$\\begin{aligned} [\\rho\\, g\\, H] &= \\mathrm{M \\cdot L^{-3}} \\times \\mathrm{L \\cdot T^{-2}} \\times \\mathrm{L} \\\\[4pt] &= \\mathrm{M \\cdot L^{-1} \\cdot T^{-2}} \\end{aligned}$$C\'est la dimension d\'une pression. La formule (1) est à écarter.',
        'Formule (2), avec un débit en m³/s, donc $[q_v] = \\mathrm{L^3 \\cdot T^{-1}}$ :$$\\begin{aligned} [\\rho\\, g\\, q_v\\, H] &= \\mathrm{M \\cdot L^{-1} \\cdot T^{-2}} \\times \\mathrm{L^3 \\cdot T^{-1}} \\\\[4pt] &= \\mathrm{M \\cdot L^{2} \\cdot T^{-3}} \\end{aligned}$$C\'est bien la dimension d\'une puissance.',
        'Formule (3) : le nombre $\\dfrac{1}{2}$ n\'a pas de dimension. Elle a donc la même dimension que la formule (2), et le contrôle ne permet pas de l\'écarter.'
      ],
      answer: 'Seule la formule (1) est écartée par les dimensions. Les formules (2) et (3) sont homogènes : c\'est le cours qui indique que la (2) est la bonne.'
    },
    piege: '<strong>Croire qu\'une formule homogène est forcément juste.</strong> L\'écriture $E = m\\,v^2$ est homogène, mais l\'énergie cinétique vaut $\\dfrac{1}{2}\\,m\\,v^2$. Le contrôle ne voit pas un nombre oublié.<br/><br/><strong>Mélanger les unités dans le calcul.</strong> Une formule juste donne un résultat faux si le diamètre reste en millimètres. Il faut convertir avant de remplacer les lettres par des valeurs.<br/><br/><strong>Mettre une unité dans un sinus, un logarithme ou une exponentielle.</strong> Ces fonctions ne s\'appliquent qu\'à des nombres sans dimension : dans $e^{-\\frac{t}{\\tau}}$, le rapport de deux temps convient.',
    recap: [
      'Les deux membres d\'une formule, et tous les termes d\'une somme, ont la même dimension.',
      'Une formule non homogène est fausse, sans exception.',
      'Une formule homogène peut encore contenir une erreur de nombre.',
      'La dimension ne change pas avec l\'unité : m/s et km/h mesurent la même grandeur.',
      'Un rendement, un COP ou un nombre de Reynolds n\'a pas d\'unité.'
    ]
  },

  quiz: [
    {
      q: 'Quelle est la dimension d\'une vitesse ?',
      options: ['$\\mathrm{L \\cdot T}$', '$\\mathrm{L \\cdot T^{-1}}$', '$\\mathrm{L \\cdot T^{-2}}$', '$\\mathrm{T \\cdot L^{-1}}$'],
      answer: 1,
      correction: 'Une vitesse est une longueur divisée par un temps, comme l\'indique son unité, le m/s. $\\mathrm{L \\cdot T^{-2}}$ est la dimension d\'une accélération, en m/s².'
    },
    {
      q: 'Le débit volumique d\'une gaine est $q_v = v \\times S$, avec $v$ en m/s et $S$ en m². Dans quelle unité obtient-on $q_v$ ?',
      options: ['En m²/s', 'En m³/h', 'En m³/s', 'En m/s³'],
      answer: 2,
      correction: 'On multiplie les unités : des m/s par des m² donnent des m³/s. Le m³/h est aussi une unité de débit, mais il faut multiplier par 3 600 pour l\'obtenir.'
    },
    {
      q: 'Dans une note de calcul, on lit « distance = vitesse + durée ». Que peut-on dire de cette relation ?',
      options: [
        'Elle est juste si la vitesse est en m/s et la durée en s',
        'Elle est fausse : on ne peut pas additionner ces grandeurs',
        'Elle est homogène, mais il manque un nombre devant la durée',
        'Elle est juste seulement quand la vitesse reste constante'
      ],
      answer: 1,
      correction: 'Une vitesse et une durée n\'ont pas la même dimension : aucune unité ne permet de les additionner. La relation juste est un produit, $d = v \\times t$, à vitesse constante.'
    },
    {
      q: 'Une pompe à chaleur a un COP de 3,5. Quelle est l\'unité du COP ?',
      options: ['Le kilowatt', 'Le kilowattheure', 'Aucune, c\'est un nombre sans unité', 'Le kelvin, car il dépend des températures'],
      answer: 2,
      correction: 'Le COP est une puissance divisée par une puissance : les unités se simplifient. Il dépend bien des températures, mais cela ne lui donne pas d\'unité.'
    },
    {
      q: 'Quelle formule ne peut pas donner une énergie ?',
      options: ['$E = m\\,g\\,h$', '$E = P \\times t$', '$E = \\dfrac{1}{2}\\,m\\,v^2$', '$E = F \\times v$'],
      answer: 3,
      correction: 'Une force multipliée par une vitesse donne des $\\text{N} \\cdot \\text{m/s}$, donc des watts : c\'est une puissance. Les trois autres expressions donnent des joules.'
    },
    {
      q: 'La pression au bas d\'une colonne d\'eau est $p = \\rho\\, g\\, h$. Quelle dimension obtient-on ?',
      options: [
        '$\\mathrm{M \\cdot L^{-1} \\cdot T^{-2}}$',
        '$\\mathrm{M \\cdot L \\cdot T^{-2}}$',
        '$\\mathrm{M \\cdot L^{-2} \\cdot T^{-2}}$',
        '$\\mathrm{M \\cdot L^{2} \\cdot T^{-2}}$'
      ],
      answer: 0,
      correction: 'On additionne les exposants de $\\mathrm{L}$ :$$\\begin{aligned} [\\rho\\, g\\, h] &= \\mathrm{M \\cdot L^{-3}} \\times \\mathrm{L \\cdot T^{-2}} \\times \\mathrm{L} \\\\[4pt] &= \\mathrm{M \\cdot L^{-1} \\cdot T^{-2}} \\end{aligned}$$Oublier la hauteur $h$ laisse $\\mathrm{L^{-2}}$. Avec $\\mathrm{L}$ seul, on obtient une force.'
    },
    {
      q: 'On contrôle une formule et on la trouve homogène. Que peut-on affirmer ?',
      options: [
        'La formule est juste, on peut calculer sans autre vérification',
        'La formule est juste à condition d\'utiliser les unités de base',
        'La formule est possible, mais un nombre peut encore manquer',
        'La formule est fausse, car une formule juste n\'a pas de dimension'
      ],
      answer: 2,
      correction: 'Les nombres comme $\\dfrac{1}{2}$ ou $2\\pi$ n\'ont pas de dimension : leur absence ne se voit pas. L\'homogénéité est nécessaire, elle ne suffit pas.'
    },
    {
      q: 'Un étudiant écrit que la fréquence d\'un pendule vaut $f = \\sqrt{\\dfrac{g}{l}}$, avec $g$ en m/s² et $l$ en m. La formule exacte est $f = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{g}{l}}$. Pourquoi le contrôle des dimensions ne révèle-t-il rien ?',
      options: [
        'Parce que la racine carrée supprime toutes les dimensions',
        'Parce que le nombre $2\\pi$ n\'a pas de dimension',
        'Parce qu\'une fréquence n\'a pas de dimension',
        'Parce que $g$ et $l$ ont la même dimension'
      ],
      answer: 1,
      correction: 'Les deux écritures donnent $\\mathrm{T^{-1}}$, la dimension d\'une fréquence. Le facteur $\\dfrac{1}{2\\pi}$ est un nombre pur. La racine ne supprime pas les dimensions : elle divise les exposants par 2.'
    },
    {
      q: 'La chaleur reçue par de l\'eau est $Q = m \\times c \\times \\Delta\\theta$, avec $Q$ en J, $m$ en kg et $\\Delta\\theta$ en K. Quelle est l\'unité de $c$ ?',
      options: ['J·kg·K', 'J·K/kg', 'W/(kg·K)', 'J/(kg·K)'],
      answer: 3,
      correction: 'On isole $c$ : c\'est $Q$ divisé par $m$ et par $\\Delta\\theta$, donc des joules divisés par des kilogrammes et des kelvins. L\'unité J·K/kg vient d\'une division par la masse seule.'
    },
    {
      q: 'La viscosité dynamique a pour dimension $\\mathrm{M \\cdot L^{-1} \\cdot T^{-1}}$. Quelle est son unité ?',
      options: ['Le pascal-seconde (Pa·s)', 'Le pascal par seconde (Pa/s)', 'Le mètre carré par seconde (m²/s)', 'Le newton par mètre (N/m)'],
      answer: 0,
      correction: 'Un pascal vaut $1\\ \\text{kg} \\cdot \\text{m}^{-1} \\cdot \\text{s}^{-2}$. En le multipliant par une seconde, on obtient $\\text{kg} \\cdot \\text{m}^{-1} \\cdot \\text{s}^{-1}$. Le m²/s est l\'unité de la viscosité cinématique.'
    },
    {
      q: 'Le nombre de Reynolds n\'a pas de dimension. Quelle est la conséquence pratique ?',
      options: [
        'Il est toujours égal à 1, quel que soit l\'écoulement',
        'Il s\'exprime en pascals dans le système international',
        'Il a la même valeur dans tout système d\'unités cohérent',
        'Il se calcule sans convertir le diamètre en mètres'
      ],
      answer: 2,
      correction: 'Les unités se simplifient entre le numérateur et le dénominateur, à condition d\'être cohérentes. Un diamètre laissé en millimètres avec une vitesse en m/s donne une valeur mille fois trop grande.'
    },
    {
      q: 'Le flux rayonné par une surface est $\\varphi = \\sigma \\times T^4$, avec $\\varphi$ en W/m² et $T$ en K. Quelle est l\'unité de $\\sigma$ ?',
      options: ['W/(m²·K)', 'W/(m²·K⁴)', 'W·K⁴/m²', 'W/m²'],
      answer: 1,
      correction: 'On divise l\'unité du flux par des K⁴. Le W/(m²·K) est l\'unité d\'un coefficient d\'échange, pour une formule où la température n\'a pas d\'exposant.'
    }
  ],

  exercices: [
    {
      titre: 'Du débit en m³/s au débit en m³/h',
      source: null,
      generate() {
        const lieu = pick([
          { q: 'Lucie', t: 'la conduite de chauffage d\'une école', f: 'l\'eau', s: [12, 30], v: [0.5, 1.2] },
          { q: 'Malik', t: 'la conduite d\'eau glacée d\'un hôtel', f: 'l\'eau', s: [30, 80], v: [1, 1.8] },
          { q: 'Jeanne', t: 'la gaine de soufflage d\'un magasin', f: 'l\'air', s: [600, 1500], v: [3, 5] }
        ]);
        const s = rand(lieu.s[0], lieu.s[1]), v = randFloat(lieu.v[0], lieu.v[1], 1);
        const qs = parseFloat((v * s / 10000).toFixed(5)), qh = parseFloat((qs * 3600).toFixed(1));
        return {
          statement: `${lieu.q} contrôle ${lieu.t}. ${lieu.f === "l'eau" ? "L'eau" : "L'air"} y circule à ${nb(v, 1)} m/s et la section de passage est de ${nb(s)} cm².<br/><br/>La formule $q_v = v \\times S$ donne un débit en m³/s, si la vitesse est en m/s et la section en m². La fiche de mise en service demande des m³/h.<br/><br/><strong>Quel est le débit, en m³/h, arrondi au dixième ?</strong>`,
          answer: qh, tolerance: Math.max(0.1, 0.01 * qh), unit: 'm³/h',
          pieges: [v * s / 100 * 3600, v * s * 3600, qs, v * s],
          hint: 'Convertis d\'abord la section : 1 m² contient 10 000 cm². Calcule ensuite le débit en m³/s, puis multiplie par le nombre de secondes dans une heure.',
          solution: [
            `Section en m² :$$S = \\dfrac{${s}}{10\\,000} = ${fr(s / 10000, 4)}\\ \\text{m}^2$$`,
            `Débit en m³/s :$$\\begin{aligned} q_v &= v \\times S \\\\[4pt] q_v &= ${fr(v, 1)} \\times ${fr(s / 10000, 4)} \\\\[4pt] q_v &= ${fr(qs, 5)}\\ \\text{m}^3\\text{/s} \\end{aligned}$$`,
            `Débit en m³/h :$$q_v = ${fr(qs, 5)} \\times 3600 = ${fr(qh, 1)}\\ \\text{m}^3\\text{/h}$$`,
            'Contrôle : des m/s multipliés par des m² donnent bien des m³/s.'
          ]
        };
      }
    },
    {
      titre: 'Pression sous les pieds d\'un équipement',
      source: null,
      generate() {
        const e = pick([
          { t: 'l\'unité extérieure d\'une pompe à chaleur sur une terrasse', m: [8, 16], n: 4, s: [40, 80] },
          { t: 'un ballon d\'eau chaude rempli, dans une buanderie', m: [30, 50], n: 3, s: [20, 40] },
          { t: 'une petite centrale de traitement d\'air, dans des combles', m: [18, 35], n: 6, s: [50, 90] }
        ]);
        const m = 10 * rand(e.m[0], e.m[1]), a = 5 * rand(e.s[0] / 5, e.s[1] / 5);
        const f = Math.round(m * 9.81), s = e.n * a / 10000, p = Math.round(f / s / 1000);
        return {
          statement: `Nora doit poser ${e.t}. L'appareil a une masse de ${nb(m)} kg. Il repose sur ${e.n} pieds, et chaque pied appuie sur ${a} cm².<br/><br/>Le fabricant du support indique une pression maximale en kPa. Nora doit donc calculer la pression exercée par l'appareil. On prend $g = 9{,}81\\ \\text{N/kg}$.<br/><br/><strong>Quelle est la pression sous les pieds, en kPa, arrondie à l'unité ?</strong>`,
          answer: p, tolerance: Math.max(1, Math.round(0.012 * p)), unit: 'kPa',
          pieges: [p * e.n, p / 9.81, p * 1000, p / 10],
          hint: 'Une pression est une force divisée par une surface. La force est le poids de l\'appareil, en newtons. La surface est celle de tous les pieds réunis, en m².',
          solution: [
            `Poids de l'appareil :$$P = m \\times g = ${m} \\times 9{,}81 = ${f}\\ \\text{N}$$`,
            `Surface totale d'appui :$$S = \\dfrac{${e.n} \\times ${a}}{10\\,000} = ${fr(s, 4)}\\ \\text{m}^2$$`,
            `Pression :$$\\begin{aligned} p &= \\dfrac{P}{S} \\\\[8pt] p &= \\dfrac{${f}}{${fr(s, 4)}} \\\\[8pt] p &\\approx ${Math.round(f / s)}\\ \\text{Pa} \\\\[4pt] p &\\approx ${p}\\ \\text{kPa} \\end{aligned}$$`,
            'Contrôle : des newtons divisés par des m² donnent bien des pascals.'
          ]
        };
      }
    },
    {
      titre: 'Chaleur nécessaire pour chauffer de l\'eau',
      source: null,
      generate() {
        const b = pick([
          { t: 'le ballon d\'eau chaude d\'un gîte', m: [10, 30], t1: [10, 15], t2: [55, 60] },
          { t: 'le ballon tampon d\'une chaufferie', m: [50, 100], t1: [20, 30], t2: [45, 55] },
          { t: 'le chauffe-eau d\'un vestiaire', m: [8, 20], t1: [8, 14], t2: [50, 60] }
        ]);
        const m = 10 * rand(b.m[0], b.m[1]), t1 = rand(b.t1[0], b.t1[1]), t2 = rand(b.t2[0], b.t2[1]);
        const kj = parseFloat((m * 4.18 * (t2 - t1)).toFixed(0)), q = parseFloat((kj / 1000).toFixed(1));
        return {
          statement: `Au démarrage, ${b.t} contient ${nb(m)} kg d'eau à ${t1} °C. L'exploitant veut la porter à ${t2} °C et cherche la chaleur à fournir.<br/><br/>La capacité thermique massique de l'eau vaut 4,18 kJ/(kg·K). Cette unité indique le calcul à faire : des kJ, pour chaque kilogramme et pour chaque kelvin.<br/><br/><strong>Quelle chaleur faut-il fournir, en MJ, arrondie au dixième ?</strong>`,
          answer: q, tolerance: Math.max(0.1, 0.01 * q), unit: 'MJ',
          pieges: [m * 4.18 * t2 / 1000, kj, 4.18 * (t2 - t1) / 1000, m * (t2 - t1) / 1000],
          hint: 'Pour simplifier les kg et les K, il faut multiplier par la masse et par l\'écart de température. Le résultat est en kJ : il reste à passer en MJ.',
          solution: [
            `Écart de température :$$\\Delta\\theta = ${t2} - ${t1} = ${t2 - t1}\\ \\text{K}$$`,
            `Chaleur à fournir :$$\\begin{aligned} Q &= m \\times c \\times \\Delta\\theta \\\\[4pt] Q &= ${m} \\times 4{,}18 \\times ${t2 - t1} \\\\[4pt] Q &\\approx ${kj}\\ \\text{kJ} \\end{aligned}$$`,
            `Conversion en MJ :$$Q = \\dfrac{${kj}}{1000} = ${fr(q, 1)}\\ \\text{MJ}$$`
          ]
        };
      }
    },
    {
      titre: 'Nombre de Reynolds d\'un écoulement',
      source: null,
      generate() {
        const c = pick([
          { t: 'le retour d\'un plancher chauffant', d: [13, 16, 20], v: [0.2, 0.5], mu: 0.8 },
          { t: 'une colonne d\'eau froide sanitaire', d: [20, 26, 33], v: [0.6, 1.5], mu: 1.2 },
          { t: 'une conduite d\'eau glacée', d: [40, 50, 65], v: [0.8, 1.6], mu: 1.4 }
        ]);
        const d = pick(c.d), v = randFloat(c.v[0], c.v[1], 1);
        const re = Math.round(1000 * v * d / 1000 / (c.mu / 1000));
        return {
          statement: `Pour estimer les pertes de charge dans ${c.t}, Théo a besoin du nombre de Reynolds. L'eau circule à ${nb(v, 1)} m/s dans un tube de ${d} mm de diamètre intérieur.<br/><br/>On prend une masse volumique de 1 000 kg/m³ et une viscosité dynamique de $${fr(c.mu, 1)} \\times 10^{-3}\\ \\text{Pa} \\cdot \\text{s}$. On rappelle la formule :$$Re = \\dfrac{\\rho \\times v \\times D}{\\mu}$$<strong>Quelle est la valeur du nombre de Reynolds, arrondie à l'unité ?</strong>`,
          answer: re, tolerance: Math.max(2, 0.01 * re), unit: '',
          pieges: [re * 1000, re / 1000, re / 2],
          hint: 'Toutes les grandeurs doivent être en unités de base. Une seule ne l\'est pas dans l\'énoncé.',
          solution: [
            `Diamètre en mètres :$$D = \\dfrac{${d}}{1000} = ${fr(d / 1000, 3)}\\ \\text{m}$$`,
            `Nombre de Reynolds :$$\\begin{aligned} Re &= \\dfrac{\\rho \\times v \\times D}{\\mu} \\\\[8pt] Re &= \\dfrac{1000 \\times ${fr(v, 1)} \\times ${fr(d / 1000, 3)}}{${fr(c.mu, 1)} \\times 10^{-3}} \\\\[8pt] Re &\\approx ${re} \\end{aligned}$$`,
            re > 4000 ? 'Ce nombre dépasse 4 000 : l\'écoulement est turbulent.' : re < 2300 ? 'Ce nombre est inférieur à 2 300 : l\'écoulement est laminaire.' : 'Ce nombre est entre 2 300 et 4 000 : l\'écoulement est dans la zone de transition.'
          ]
        };
      }
    },
    {
      titre: 'Trier quatre formules d\'électricité',
      type: 'libre',
      source: null,
      enonce: 'Un stagiaire prépare une fiche d\'aide pour dépanner des résistances de batteries électriques. Il a écrit quatre formules de mémoire :$$\\begin{aligned} (1)\\quad P &= \\dfrac{U^2}{R} \\\\[6pt] (2)\\quad P &= R \\times I \\\\[6pt] (3)\\quad U &= \\sqrt{P \\times R} \\\\[6pt] (4)\\quad E &= \\dfrac{P}{t} \\end{aligned}$$On donne les dimensions de la tension et de la résistance :$$\\begin{aligned} [U] &= \\mathrm{M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}} \\\\[4pt] [R] &= \\mathrm{M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}} \\end{aligned}$$<strong>Pour chaque formule, contrôle l\'homogénéité. Corrige celles qui ne sont pas homogènes.</strong>',
      correction: [
        '<strong>Formule (1).</strong> On élève $[U]$ au carré, puis on divise par $[R]$ :$$\\begin{aligned} \\dfrac{[U]^2}{[R]} &= \\dfrac{\\mathrm{M^2 \\cdot L^4 \\cdot T^{-6} \\cdot I^{-2}}}{\\mathrm{M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-2}}} \\\\[8pt] &= \\mathrm{M \\cdot L^2 \\cdot T^{-3}} \\end{aligned}$$C\'est une puissance : la formule est homogène, et elle est juste.',
        '<strong>Formule (2).</strong>$$[R] \\times [I] = \\mathrm{M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}}$$C\'est une tension, pas une puissance. Il manque une intensité : la bonne formule est $P = R \\times I^2$.',
        '<strong>Formule (3).</strong> Sous la racine :$$[P] \\times [R] = \\mathrm{M^2 \\cdot L^4 \\cdot T^{-6} \\cdot I^{-2}}$$La racine divise les exposants par 2 et donne $\\mathrm{M \\cdot L^2 \\cdot T^{-3} \\cdot I^{-1}}$, la dimension d\'une tension. La formule est homogène, et elle est juste : on la retrouve en isolant $U$ dans la formule (1).',
        '<strong>Formule (4).</strong> Des watts divisés par des secondes ne donnent pas des joules, car un joule est un watt multiplié par une seconde. La bonne formule est $E = P \\times t$.'
      ]
    },
    {
      titre: 'Retrouver une formule oubliée',
      type: 'libre',
      source: null,
      enonce: 'Pour vidanger un bac d\'eau, Sofiane cherche la vitesse $v$ du jet qui sort par un trou placé en bas. Il sait qu\'elle dépend de la hauteur d\'eau $h$ (m) et de la pesanteur $g$ (m/s²). Il a oublié la formule, mais il pense qu\'elle a la forme :$$v = k \\times g^a \\times h^b$$Le nombre $k$ n\'a pas de dimension.<br/><br/><strong>1. Écris la dimension de $g^a \\times h^b$.<br/>2. Trouve $a$ et $b$ pour que la formule soit homogène.<br/>3. Le cours donne $k = \\sqrt{2}$. Calcule la vitesse pour une hauteur de 0,80 m, avec $g = 9{,}81\\ \\text{m/s}^2$.</strong>',
      correction: [
        '<strong>1.</strong> On a $[g] = \\mathrm{L \\cdot T^{-2}}$ et $[h] = \\mathrm{L}$, donc :$$\\begin{aligned} [g^a \\times h^b] &= \\mathrm{L}^{a} \\cdot \\mathrm{T}^{-2a} \\times \\mathrm{L}^{b} \\\\[4pt] &= \\mathrm{L}^{a+b} \\cdot \\mathrm{T}^{-2a} \\end{aligned}$$',
        '<strong>2.</strong> Une vitesse a pour dimension $\\mathrm{L^1 \\cdot T^{-1}}$. On compare les exposants :$$\\begin{aligned} -2a &= -1 \\ \\text{ donc }\\ a = \\dfrac{1}{2} \\\\[8pt] a + b &= 1 \\ \\text{ donc }\\ b = \\dfrac{1}{2} \\end{aligned}$$Un exposant $\\dfrac{1}{2}$ est une racine carrée. La formule est donc :$$v = k \\times \\sqrt{g \\times h}$$',
        '<strong>3.</strong> Avec $k = \\sqrt{2}$, on obtient $v = \\sqrt{2 \\times g \\times h}$ :$$\\begin{aligned} v &= \\sqrt{2 \\times 9{,}81 \\times 0{,}80} \\\\[4pt] v &= \\sqrt{15{,}7} \\approx 4{,}0\\ \\text{m/s} \\end{aligned}$$Les dimensions donnent la forme de la formule, jamais la valeur du nombre $k$.'
      ]
    }
  ],

  probleme: {
    context: 'Un bureau d\'études vérifie une conduite d\'eau à 20 °C dans une chaufferie. Le technicien veut savoir si l\'écoulement est laminaire ou turbulent, car les pertes de charge en dépendent.<br/><br/>Le tube a un diamètre intérieur de 50 mm et l\'eau circule à 1,5 m/s. À 20 °C, on prend une masse volumique de 1 000 kg/m³ et une viscosité dynamique de $1{,}0 \\times 10^{-3}\\ \\text{Pa} \\cdot \\text{s}$. L\'écoulement est laminaire si $Re$ est inférieur à 2 300 et turbulent si $Re$ dépasse 4 000.',
    figure: {
      svg: `
        <svg viewBox="0 0 360 170" role="img" aria-labelledby="padp-t padp-d">
          <title id="padp-t">Conduite d'eau et grandeurs du nombre de Reynolds</title>
          <desc id="padp-d">Conduite horizontale vue en coupe. Une cote donne le diamètre intérieur D égal à 50 mm. Une flèche indique la vitesse de l'eau, 1,5 m/s.</desc>
          <path class="trait" d="M70 44H340M70 112H340"/>
          <path class="pointille" d="M44 44H66M44 112H66"/>
          <path class="trait-doux" d="M52 46V110M48 53L52 45L56 53M48 103L52 111L56 103"/>
          <path class="froid" d="M130 78H270M262 73L271 78L262 83"/>
          <text class="texte" x="200" y="66" font-size="13" text-anchor="middle">v = 1,5 m/s</text>
          <text class="texte" x="46" y="82" font-size="13" text-anchor="end">D</text>
          <text class="texte" x="70" y="30" font-size="13">Diamètre intérieur D = 50 mm</text>
          <text class="texte-doux" x="70" y="138" font-size="13">Eau à 20 °C : ρ = 1 000 kg/m³</text>
          <text class="texte-doux" x="70" y="157" font-size="13">μ = 1,0 × 10⁻³ Pa·s</text>
        </svg>`,
      caption: 'Les quatre grandeurs qui entrent dans le nombre de Reynolds.'
    },
    tasks: [
      'Montrer, avec les dimensions, que le nombre de Reynolds n\'a pas d\'unité.',
      'Convertir le diamètre en mètres, puis calculer le nombre de Reynolds.',
      'Déterminer le régime d\'écoulement.',
      'Le technicien envisage un tube de 65 mm pour le même débit. Calculer la nouvelle vitesse, puis dire si les pertes de charge vont augmenter ou diminuer.'
    ],
    solutions: [
      'Au numérateur :$$\\begin{aligned} [\\rho] [v] [D] &= \\mathrm{M \\cdot L^{-3}} \\times \\mathrm{L \\cdot T^{-1}} \\times \\mathrm{L} \\\\[4pt] &= \\mathrm{M \\cdot L^{-1} \\cdot T^{-1}} \\end{aligned}$$C\'est exactement la dimension de la viscosité $\\mu$, au dénominateur. Tout se simplifie : $Re$ est un nombre sans unité.',
      'Diamètre : $D = 0{,}050\\ \\text{m}$. Nombre de Reynolds :$$\\begin{aligned} Re &= \\dfrac{1000 \\times 1{,}5 \\times 0{,}050}{1{,}0 \\times 10^{-3}} \\\\[8pt] Re &= \\dfrac{75}{1{,}0 \\times 10^{-3}} = 75\\,000 \\end{aligned}$$',
      '75 000 est bien supérieur à 4 000 : l\'écoulement est turbulent. C\'est le cas courant dans les réseaux de chauffage. Les pertes de charge y augmentent presque comme le carré de la vitesse.',
      'Le débit $q_v = v \\times S$ ne change pas, et la section dépend du carré du diamètre :$$\\begin{aligned} v\' &= v \\times \\left(\\dfrac{D}{D\'}\\right)^2 \\\\[8pt] v\' &= 1{,}5 \\times \\left(\\dfrac{50}{65}\\right)^2 \\\\[8pt] v\' &\\approx 0{,}89\\ \\text{m/s} \\end{aligned}$$L\'eau va moins vite dans un tube plus large : les pertes de charge diminuent nettement.'
    ],
    finalAnswer: 'Le nombre de Reynolds vaut 75 000 : l\'écoulement est turbulent. Avec un tube de 65 mm, la vitesse descend à 0,89 m/s environ et les pertes de charge diminuent. L\'écoulement reste turbulent.'
  }
});
