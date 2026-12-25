/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-electromagnetisme.js
   Physique-chimie : électromagnétisme
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-electromagnetisme',
  level: 3, subject: 'physique',
  programmes: ['fed'],
  title: 'Électromagnétisme',
  subtitle: 'Champ d\'une bobine, force de Laplace et tension induite',
  keywords: ['Champ magnétique', 'Bobine', 'Force de Laplace', 'Flux magnétique', 'Loi de Faraday', 'Loi de Lenz'],

  cours: {
    intro: 'Une électrovanne s\'ouvre, un contacteur démarre un ventilateur, un moteur tourne : à chaque fois, un courant électrique crée un effet magnétique.<br/><br/>L\'inverse existe aussi. Un champ magnétique qui varie crée une tension. C\'est le principe de l\'alternateur et du transformateur, mais aussi la cause de parasites dans les câbles de mesure.',
    principe: '<strong>Un courant crée un champ magnétique.</strong> Autour d\'un fil, ce champ est faible. En enroulant le fil en bobine, on additionne l\'effet de chaque spire. Avec un noyau de fer à l\'intérieur, le champ devient bien plus intense : on obtient un électroaimant.<br/><br/><strong>Un champ agit sur un courant.</strong> Un conducteur traversé par un courant et placé dans un champ magnétique subit une force : la force de Laplace. Elle fait tourner les moteurs.<br/><br/><strong>Un champ qui varie crée une tension.</strong> Quand le flux magnétique qui traverse une bobine change, une tension apparaît à ses bornes : c\'est l\'induction. Si le flux est grand mais constant, il ne se passe rien.<br/><br/><strong>Loi de Lenz.</strong> Le courant induit s\'oppose toujours, par ses effets, à la variation qui l\'a créé.',
    diagram: {
      title: 'Le champ magnétique d\'une bobine',
      svg: `
        <svg viewBox="0 0 360 235" role="img" aria-labelledby="ema-a-t ema-a-d">
          <title id="ema-a-t">Champ magnétique d'une bobine vue en coupe</title>
          <desc id="ema-a-d">Bobine coupée dans sa longueur. En haut, le courant sort du dessin. En bas, il y entre. À l'intérieur, les lignes de champ sont parallèles et vont de la gauche vers la droite. Elles sortent par la face nord, à droite, et reviennent par l'extérieur vers la face sud, à gauche.</desc>
          <path class="froid" d="M90 100H266M258 95L267 100L258 105M90 118H266M258 113L267 118L258 123M90 136H266M258 131L267 136L258 141"/>
          <path class="froid" d="M276 96C350 70 330 22 180 22C30 22 10 70 84 96M188 17L179 22L188 27"/>
          <path class="froid" d="M276 140C350 166 330 214 180 214C30 214 10 166 84 140M188 209L179 214L188 219"/>
          <circle class="axe" cx="105" cy="72" r="9"/>
          <circle class="axe" cx="105" cy="72" r="1.500"/>
          <circle class="axe" cx="105" cy="166" r="9"/>
          <circle class="axe" cx="135" cy="72" r="9"/>
          <circle class="axe" cx="135" cy="72" r="1.500"/>
          <circle class="axe" cx="135" cy="166" r="9"/>
          <circle class="axe" cx="165" cy="72" r="9"/>
          <circle class="axe" cx="165" cy="72" r="1.500"/>
          <circle class="axe" cx="165" cy="166" r="9"/>
          <circle class="axe" cx="195" cy="72" r="9"/>
          <circle class="axe" cx="195" cy="72" r="1.500"/>
          <circle class="axe" cx="195" cy="166" r="9"/>
          <circle class="axe" cx="225" cy="72" r="9"/>
          <circle class="axe" cx="225" cy="72" r="1.500"/>
          <circle class="axe" cx="225" cy="166" r="9"/>
          <circle class="axe" cx="255" cy="72" r="9"/>
          <circle class="axe" cx="255" cy="72" r="1.500"/>
          <circle class="axe" cx="255" cy="166" r="9"/>
          <path class="axe" d="M99 160L111 172M111 160L99 172M129 160L141 172M141 160L129 172M159 160L171 172M171 160L159 172M189 160L201 172M201 160L189 172M219 160L231 172M231 160L219 172M249 160L261 172M261 160L249 172"/>
          <text class="texte" x="286" y="123" font-size="14">N</text>
          <text class="texte" x="74" y="123" font-size="14" text-anchor="end">S</text>
          <text class="texte" x="180" y="48" font-size="13" text-anchor="middle">courant sortant</text>
          <text class="texte" x="180" y="200" font-size="13" text-anchor="middle">courant entrant</text>
        </svg>`,
      caption: 'Main droite : les doigts s\'enroulent dans le sens du courant, le pouce indique le sens du champ dans la bobine, vers la face nord.'
    },
    diagrams: [
      {
        title: 'La force de Laplace',
        svg: `
        <svg viewBox="0 0 360 200" role="img" aria-labelledby="ema-b-t ema-b-d">
          <title id="ema-b-t">Force de Laplace sur un conducteur horizontal</title>
          <desc id="ema-b-d">Un conducteur horizontal est traversé par un courant vers la droite. Le champ magnétique est perpendiculaire au dessin et s'éloigne du lecteur. La force exercée sur le conducteur est dirigée vers le haut.</desc>
          <circle class="trait-doux" cx="50" cy="40" r="8"/>
          <circle class="trait-doux" cx="110" cy="40" r="8"/>
          <circle class="trait-doux" cx="240" cy="40" r="8"/>
          <circle class="trait-doux" cx="300" cy="40" r="8"/>
          <circle class="trait-doux" cx="50" cy="80" r="8"/>
          <circle class="trait-doux" cx="110" cy="80" r="8"/>
          <circle class="trait-doux" cx="240" cy="80" r="8"/>
          <circle class="trait-doux" cx="300" cy="80" r="8"/>
          <circle class="trait-doux" cx="50" cy="150" r="8"/>
          <circle class="trait-doux" cx="110" cy="150" r="8"/>
          <circle class="trait-doux" cx="240" cy="150" r="8"/>
          <circle class="trait-doux" cx="300" cy="150" r="8"/>
          <path class="trait-doux" d="M45 35L55 45M55 35L45 45M105 35L115 45M115 35L105 45M235 35L245 45M245 35L235 45M295 35L305 45M305 35L295 45M45 75L55 85M55 75L45 85M105 75L115 85M115 75L105 85M235 75L245 85M245 75L235 85M295 75L305 85M305 75L295 85M45 145L55 155M55 145L45 155M105 145L115 155M115 145L105 155M235 145L245 155M245 145L235 155M295 145L305 155M305 145L295 155"/>
          <path class="axe" d="M30 115H330"/>
          <path class="trait" d="M250 109L261 115L250 121"/>
          <path class="chaud" d="M180 115V44M174 54L180 43L186 54"/>
          <text class="texte" x="256" y="138" font-size="13" text-anchor="middle">I</text>
          <text class="texte" x="192" y="52" font-size="13">F</text>
          <text class="texte" x="180" y="186" font-size="13" text-anchor="middle">⊗ : champ B qui s'éloigne de toi</text>
        </svg>`,
        caption: 'La force est perpendiculaire à la fois au conducteur et au champ. Si l\'on inverse le courant, la force change de sens.'
      },
      {
        title: 'Un aimant en mouvement crée une tension',
        svg: `
        <svg viewBox="0 0 360 190" role="img" aria-labelledby="ema-c-t ema-c-d">
          <title id="ema-c-t">Induction dans une bobine reliée à un voltmètre</title>
          <desc id="ema-c-d">Un aimant se déplace vers une bobine reliée à un voltmètre. Tant que l'aimant bouge, le flux varie et le voltmètre indique une tension.</desc>
          <path class="axe" d="M30 60H130V96H30ZM80 60V96"/>
          <path class="chaud" d="M50 116H110M101 110L111 116L101 122"/>
          <path class="trait" d="M190 78A12 12 0 0 1 214 78A12 12 0 0 1 238 78A12 12 0 0 1 262 78A12 12 0 0 1 286 78"/>
          <path class="axe" d="M190 78V150H220M256 150H286V78"/>
          <circle class="axe" cx="238" cy="150" r="18"/>
          <text class="texte" x="55" y="83" font-size="14" text-anchor="middle">S</text>
          <text class="texte" x="105" y="83" font-size="14" text-anchor="middle">N</text>
          <text class="texte" x="238" y="155" font-size="14" text-anchor="middle">V</text>
          <text class="texte" x="80" y="140" font-size="13" text-anchor="middle">déplacement</text>
          <text class="texte" x="238" y="54" font-size="13" text-anchor="middle">Bobine</text>
          <text class="texte" x="80" y="48" font-size="13" text-anchor="middle">Aimant</text>
        </svg>`,
        caption: 'Si l\'aimant s\'arrête, même au centre de la bobine, la tension redevient nulle : le flux ne varie plus.'
      }
    ],
    definitions: [
      { term: 'Champ magnétique $B$', def: 'Grandeur, en teslas (T), qui décrit l\'effet magnétique en un point. Le champ terrestre vaut environ 50 µT en France, celui de l\'entrefer d\'un moteur près de 1 T.' },
      { term: 'Flux magnétique $\\Phi$', def: 'Quantité de champ qui traverse une surface, en webers (Wb). Il est maximal quand le champ est perpendiculaire à la surface.' },
      { term: 'Force de Laplace', def: 'Force exercée par un champ magnétique sur un conducteur traversé par un courant.' },
      { term: 'Induction', def: 'Apparition d\'une tension dans un circuit traversé par un flux magnétique qui varie.' },
      { term: 'Électroaimant', def: 'Bobine enroulée autour d\'un noyau de fer. Il attire une pièce en fer quand le courant passe. C\'est le moteur des contacteurs et des électrovannes.' }
    ],
    formulas: [
      { tex: 'B = \\dfrac{\\mu_0 \\times N \\times I}{\\ell}', legende: 'Champ au centre d\'une bobine longue, sans noyau de fer<br/>$B$ : champ magnétique (T)<br/>$\\mu_0 = 4\\pi \\times 10^{-7}\\ \\text{T·m/A}$<br/>$N$ : nombre de spires ; $\\ell$ : longueur de la bobine (m)' },
      { tex: 'B = \\dfrac{\\mu_0 \\times I}{2 \\pi \\times d}', legende: 'Champ d\'un fil droit et long, à la distance $d$ (m)' },
      { tex: 'F = B \\times I \\times \\ell', legende: 'Force de Laplace, quand le conducteur est perpendiculaire au champ<br/>$F$ : force (N)<br/>$\\ell$ : longueur du conducteur placée dans le champ (m)' },
      { tex: '\\Phi = B \\times S \\times \\cos\\theta', legende: '$\\Phi$ : flux à travers une spire (Wb)<br/>$S$ : surface de la spire (m²)<br/>$\\theta$ : angle entre le champ et la perpendiculaire à la surface' },
      { tex: 'e = -N \\times \\dfrac{\\Delta\\Phi}{\\Delta t}', legende: 'Loi de Faraday<br/>$e$ : tension induite moyenne (V)<br/>$\\Delta\\Phi$ : variation du flux à travers une spire (Wb)<br/>$\\Delta t$ : durée de la variation (s)<br/>Le signe moins traduit la loi de Lenz.' }
    ],
    method: {
      title: 'Calculer une tension induite',
      steps: [
        'Repérer ce qui varie : le champ, la surface traversée ou l\'orientation. Si rien ne varie, la tension est nulle.',
        'Calculer le flux à travers une spire au début, puis à la fin, avec la surface en m².',
        'Calculer la variation du flux, puis la diviser par la durée en secondes.',
        'Multiplier par le nombre de spires pour obtenir la valeur de la tension.',
        'Utiliser la loi de Lenz pour trouver le sens du courant induit, si on le demande.'
      ]
    },
    example: {
      statement: 'Un compteur d\'eau envoie des impulsions à un automate. À chaque tour de l\'hélice, un petit aimant passe devant une bobine de 500 spires, de surface 1,0 cm². En 10 ms, le champ qui traverse la bobine passe de 0 à 40 mT, perpendiculairement aux spires.<br/><br/>Quelle est la valeur de la tension induite moyenne ?',
      steps: [
        'Flux final à travers une spire, avec $1{,}0\\ \\text{cm}^2 = 1{,}0 \\times 10^{-4}\\ \\text{m}^2$ :$$\\begin{aligned} \\Phi &= B \\times S \\\\[4pt] \\Phi &= 0{,}040 \\times 1{,}0 \\times 10^{-4} \\\\[4pt] \\Phi &= 4{,}0 \\times 10^{-6}\\ \\text{Wb} \\end{aligned}$$',
        'Le flux initial est nul, donc $\\Delta\\Phi = 4{,}0 \\times 10^{-6}\\ \\text{Wb}$.',
        'Valeur de la tension induite :$$\\begin{aligned} |e| &= N \\times \\dfrac{\\Delta\\Phi}{\\Delta t} \\\\[8pt] |e| &= 500 \\times \\dfrac{4{,}0 \\times 10^{-6}}{0{,}010} \\\\[8pt] |e| &= 0{,}20\\ \\text{V} \\end{aligned}$$'
      ],
      answer: 'La bobine délivre environ 0,20 V à chaque passage. Si l\'eau coule plus vite, la durée est plus courte et la tension plus grande.'
    },
    piege: '<strong>Croire qu\'un champ fort suffit à créer une tension.</strong> Une bobine placée dans un champ de 1 T parfaitement constant ne produit aucune tension.<br/><br/>Seule la variation du flux compte. C\'est pour cela qu\'un transformateur ne fonctionne pas en courant continu.',
    recap: [
      'Un courant crée un champ magnétique. Une bobine et un noyau de fer le renforcent.',
      'Un conducteur parcouru par un courant, dans un champ, subit une force perpendiculaire au conducteur et au champ.',
      'Le flux dépend du champ, de la surface et de l\'orientation.',
      'Une tension apparaît seulement si le flux varie. Plus la variation est rapide, plus la tension est grande.',
      'Les câbles de mesure doivent rester éloignés des câbles de puissance, qui créent un champ variable.'
    ]
  },

  quiz: [
    {
      q: 'Un conducteur de 2 m, traversé par 0,5 A, est placé perpendiculairement à un champ de 0,4 T. Quelle force subit-il ?',
      options: ['0,1 N', '0,4 N', '1,6 N', '4 N'],
      answer: 1,
      correction: '$$F = B \\times I \\times \\ell = 0{,}4 \\times 0{,}5 \\times 2 = 0{,}4\\ \\text{N}$$La valeur 0,1 N vient d\'une division par la longueur au lieu d\'une multiplication.'
    },
    {
      q: 'Une bobine est immobile dans un champ magnétique intense et constant. Quelle tension mesure-t-on à ses bornes ?',
      options: ['Une tension élevée et constante', 'Une tension qui dépend du nombre de spires', 'Une tension alternative à 50 Hz', 'Une tension nulle'],
      answer: 3,
      correction: 'Le flux ne varie pas : il n\'y a pas de tension induite, quelle que soit l\'intensité du champ. Le nombre de spires multiplie la tension, mais zéro reste zéro.'
    },
    {
      q: 'Un champ de 0,3 T traverse perpendiculairement une surface de 0,02 m². Quel est le flux ?',
      options: ['0,006 Wb', '0,06 Wb', '15 Wb', '0,32 Wb'],
      answer: 0,
      correction: '$$\\Phi = B \\times S = 0{,}3 \\times 0{,}02 = 0{,}006\\ \\text{Wb}$$Diviser le champ par la surface donne 15, qui n\'est pas un flux.'
    },
    {
      q: 'Le flux à travers une spire varie de 0,03 Wb en 0,2 s. Quelle est la valeur de la tension induite ?',
      options: ['0,006 V', '6,7 V', '0,15 V', '0,23 V'],
      answer: 2,
      correction: '$$|e| = \\dfrac{0{,}03}{0{,}2} = 0{,}15\\ \\text{V}$$Multiplier le flux par la durée donne 0,006 : une variation lente semblerait alors plus efficace, ce qui est contraire à l\'expérience.'
    },
    {
      q: 'Dans un moteur, on inverse le sens du courant dans un conducteur sans changer le champ. Que devient la force de Laplace ?',
      options: ['Elle s\'annule', 'Elle change de sens', 'Elle garde le même sens', 'Elle double de valeur'],
      answer: 1,
      correction: 'Le sens de la force dépend du sens du courant et de celui du champ. Si l\'on inverse un seul des deux, la force s\'inverse. Si l\'on inverse les deux, elle garde le même sens.'
    },
    {
      q: 'On approche rapidement un aimant d\'une bobine fermée sur elle-même. Que prévoit la loi de Lenz ?',
      options: ['La bobine attire l\'aimant pour augmenter le flux', 'La bobine repousse l\'aimant qui s\'approche', 'La bobine n\'a aucun effet sur l\'aimant', 'La bobine garde le courant après l\'arrêt de l\'aimant'],
      answer: 1,
      correction: 'Le courant induit s\'oppose à l\'augmentation du flux : il crée un champ qui repousse l\'aimant. Si la bobine l\'attirait, l\'aimant accélérerait tout seul et créerait de l\'énergie sans rien dépenser.'
    },
    {
      q: 'Pourquoi place-t-on un noyau de fer dans la bobine d\'une électrovanne ?',
      options: ['Pour renforcer le champ magnétique', 'Pour isoler les spires entre elles', 'Pour diminuer le courant à zéro', 'Pour refroidir la bobine plus vite'],
      answer: 0,
      correction: 'Le fer s\'aimante et canalise les lignes de champ. Avec le même courant, la force d\'attraction devient bien plus grande. L\'isolation des spires est assurée par le vernis du fil.'
    },
    {
      q: 'La plaque d\'un capteur de CO₂ indique une sortie 0–10 V. Son câble longe sur 30 m celui d\'un gros moteur, et la mesure est instable. Quelle est la cause la plus probable ?',
      options: ['Le courant du moteur passe dans le câble du capteur', 'Le champ variable du câble de puissance induit une tension', 'Le câble du capteur attire celui du moteur', 'La résistance du câble augmente près du moteur'],
      answer: 1,
      correction: 'Le courant alternatif crée un champ variable, qui induit une tension parasite dans la boucle formée par le câble de mesure. On sépare les deux câbles et on utilise une paire torsadée et blindée.'
    },
    {
      q: 'On double le nombre de spires d\'une bobine sans changer sa longueur ni le courant. Que devient le champ en son centre ?',
      options: ['Il est divisé par 2', 'Il ne change pas', 'Il est multiplié par 4', 'Il est multiplié par 2'],
      answer: 3,
      correction: 'Le champ est proportionnel au nombre de spires : $B = \\dfrac{\\mu_0 N I}{\\ell}$. Chaque spire ajoute son effet à celui des autres.'
    },
    {
      q: 'Un petit transformateur 230 V vers 24 V est alimenté par erreur en courant continu. Pourquoi ne fournit-il rien au secondaire ?',
      options: ['Le courant continu ne crée aucun champ', 'Le noyau de fer bloque le courant continu', 'Le flux dans le noyau ne varie plus', 'Le secondaire a trop peu de spires'],
      answer: 2,
      correction: 'Le courant continu crée bien un champ, mais il est constant : il n\'y a pas d\'induction. De plus, la bobine n\'oppose que sa faible résistance : le courant devient trop grand et le transformateur peut brûler.'
    }
  ],

  exercices: [
    {
      titre: 'Champ d\'une bobine sans noyau',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la bobine d\'une petite électrovanne d\'eau', n: [120, 240], i: [0.2, 0.6], l: [3, 5] },
          { t: 'la bobine d\'un relais de régulation', n: [150, 300], i: [0.04, 0.12], l: [2, 4] }
        ]);
        const N = 10 * rand(...cas.n), I = randFloat(cas.i[0], cas.i[1], 2), l = rand(...cas.l);
        const b = parseFloat((4 * Math.PI * 1e-7 * N * I / (l / 100) * 1000).toFixed(1));
        return {
          statement: `En séance de laboratoire, Inès démonte ${cas.t} et retire le noyau de fer. La bobine compte ${nb(N)} spires sur une longueur de ${l} cm. Elle est traversée par ${nb(I, 2)} A.<br/><br/>Inès place une sonde de champ magnétique au centre et veut prévoir la valeur affichée, en assimilant la bobine à une bobine longue.<br/><br/><strong>Quel est le champ magnétique au centre, en millitesla (mT), arrondi au dixième ?</strong>`,
          answer: b, tolerance: Math.max(0.1, 0.012 * b), unit: 'mT',
          pieges: [b / 100, b / N, b / (4 * Math.PI)],
          hint: 'Utilise la formule de la bobine longue avec la longueur en mètres. Le résultat sort en teslas : il reste à le convertir.',
          solution: [
            'Formule :$$B = \\dfrac{\\mu_0 \\times N \\times I}{\\ell}$$',
            `Application numérique :$$B = \\dfrac{4\\pi \\times 10^{-7} \\times ${N} \\times ${fr(I, 2)}}{${fr(l / 100, 2)}}$$`,
            `Résultat, avec 1 T = 1 000 mT :$$B = ${fr(b, 1)}\\ \\text{mT}$$`,
            'Avec son noyau de fer, la même bobine crée un champ bien plus grand.'
          ]
        };
      }
    },
    {
      titre: 'Force sur un conducteur',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le conducteur d\'une maquette de moteur', b: [0.2, 0.6], i: [2, 8], l: [6, 15] },
          { t: 'un conducteur du rotor d\'un moteur de ventilateur', b: [0.6, 0.9], i: [4, 12], l: [8, 18] }
        ]);
        let B, I, l, f;
        do {
          B = randFloat(cas.b[0], cas.b[1], 2); I = randFloat(cas.i[0], cas.i[1], 1); l = rand(...cas.l);
          f = parseFloat((B * I * l / 100).toFixed(2));
        } while (f < 0.15);
        return {
          statement: `Pour comprendre d'où vient le couple d'une machine, une étudiante étudie ${cas.t}. La partie placée dans le champ magnétique mesure ${l} cm. Elle est perpendiculaire à un champ de ${nb(B, 2)} T et traversée par ${nb(I, 1)} A.<br/><br/><strong>Quelle force ce conducteur subit-il, en newtons, arrondie au centième ?</strong>`,
          answer: f, tolerance: Math.max(0.006, 0.012 * f), unit: 'N',
          pieges: [B * I * l, B * I / (l / 100), B * l / 100],
          hint: 'Le conducteur est perpendiculaire au champ : multiplie le champ, le courant et la longueur en mètres.',
          solution: [
            'Force de Laplace :$$F = B \\times I \\times \\ell$$',
            `Application numérique :$$\\begin{aligned} F &= ${fr(B, 2)} \\times ${fr(I, 1)} \\times ${fr(l / 100, 2)} \\\\[4pt] F &= ${fr(f, 2)}\\ \\text{N} \\end{aligned}$$`,
            'La force est faible pour un seul conducteur. Un moteur en compte plusieurs dizaines, tous à la même distance de l\'axe.'
          ]
        };
      }
    },
    {
      titre: 'Tension fournie par un capteur à aimant',
      source: null,
      generate() {
        const cas = pick([
          { t: 'un compteur d\'eau à hélice', dt: [6, 20] },
          { t: 'un anémomètre installé dans une gaine d\'air', dt: [3, 12] },
          { t: 'le capteur de vitesse d\'un ventilateur', dt: [2, 8] }
        ]);
        let N, s, b, dt, e;
        do {
          N = 50 * rand(6, 24); s = randFloat(0.5, 2, 1); b = 5 * rand(4, 16); dt = rand(...cas.dt);
          e = parseFloat((N * s * 1e-4 * b * 1e-3 / (dt * 1e-3)).toFixed(2));
        } while (e < 0.15);
        return {
          statement: `Dans ${cas.t}, un aimant tourne avec l'hélice et passe devant une bobine fixe de ${nb(N)} spires. Chaque spire a une surface de ${nb(s, 1)} cm². À chaque passage, le champ qui traverse la bobine augmente de ${b} mT en ${dt} ms, perpendiculairement aux spires.<br/><br/>Le technicien veut vérifier que l'automate détectera cette impulsion.<br/><br/><strong>Quelle est la valeur de la tension induite moyenne, en volts, arrondie au centième ?</strong>`,
          answer: e, tolerance: Math.max(0.006, 0.012 * e), unit: 'V',
          pieges: [e / N, e * 100, e / 1000],
          hint: 'Calcule la variation du flux à travers une spire, avec la surface en m² et le champ en teslas. Divise par la durée en secondes, puis multiplie par le nombre de spires.',
          solution: [
            `Variation du flux à travers une spire :$$\\begin{aligned} \\Delta\\Phi &= \\Delta B \\times S \\\\[4pt] \\Delta\\Phi &= ${fr(b / 1000, 3)} \\times ${fr(s, 1)} \\times 10^{-4} \\\\[4pt] \\Delta\\Phi &= ${fr(b * s / 10, 2)} \\times 10^{-6}\\ \\text{Wb} \\end{aligned}$$`,
            `Tension induite, en valeur absolue :$$\\begin{aligned} |e| &= N \\times \\dfrac{\\Delta\\Phi}{\\Delta t} \\\\[8pt] |e| &= ${N} \\times \\dfrac{${fr(b * s / 10, 2)} \\times 10^{-6}}{${fr(dt / 1000, 3)}} \\\\[8pt] |e| &= ${fr(e, 2)}\\ \\text{V} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Champ créé par un câble de puissance',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le câble d\'un compresseur', i: [15, 45] },
          { t: 'le câble d\'une batterie électrique de chauffage', i: [20, 60] }
        ]);
        const I = rand(...cas.i), d = pick([5, 8, 10, 15, 20, 25, 30, 40]);
        const b = parseFloat((0.2 * I / (d / 100)).toFixed(1));
        return {
          statement: `Dans un local technique, un câble de sonde passe à ${d} cm d'un conducteur isolé ${de(cas.t)}. Ce conducteur transporte ${I} A. L'installateur veut comparer le champ magnétique reçu par la sonde au champ terrestre, d'environ 50 µT.<br/><br/>On assimile le conducteur à un fil droit très long et on néglige l'effet des autres conducteurs.<br/><br/><strong>Quel champ magnétique le conducteur crée-t-il au niveau du câble de sonde, en microteslas (µT), arrondi au dixième ?</strong>`,
          answer: b, tolerance: Math.max(0.1, 0.012 * b), unit: 'µT',
          pieges: [b / 100, b * 2 * Math.PI, b * d / 100],
          hint: 'Utilise la formule du fil droit, avec la distance en mètres. Les facteurs π se simplifient.',
          solution: [
            'Formule du fil droit :$$B = \\dfrac{\\mu_0 \\times I}{2 \\pi \\times d}$$',
            `Application numérique :$$\\begin{aligned} B &= \\dfrac{4\\pi \\times 10^{-7} \\times ${I}}{2 \\pi \\times ${fr(d / 100, 2)}} \\\\[8pt] B &= ${fr(b, 1)} \\times 10^{-6}\\ \\text{T} \\end{aligned}$$`,
            `Le champ est donc de ${nb(b, 1)} µT. Il diminue quand on s'éloigne : doubler la distance le divise par 2.`
          ]
        };
      }
    },
    {
      titre: 'Le contacteur d\'une batterie électrique',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2025',
      enonce: 'Dans un centre aquatique, la batterie électrique d\'une centrale d\'air est alimentée en 400 V. Elle est commandée par un contacteur de 25 A, piloté par un régulateur qui travaille sous 24 V.<br/><br/><strong>1. Explique, étape par étape, comment la bobine du contacteur ferme les contacts de puissance.<br/>2. Pourquoi le régulateur ne commande-t-il pas directement la batterie ?<br/>3. Que se passe-t-il si l\'alimentation 24 V est coupée ? Pourquoi est-ce une sécurité ?</strong>',
      correction: [
        '<strong>1.</strong> Le régulateur envoie un courant dans la bobine du contacteur. Ce courant crée un champ magnétique, que le noyau de fer renforce.<br/><br/>Le noyau devient un aimant et attire une pièce mobile en fer. Cette pièce entraîne les contacts de puissance, qui se ferment : la batterie est alimentée.',
        '<strong>2.</strong> La sortie du régulateur ne supporte qu\'un faible courant sous 24 V. La batterie demande plusieurs ampères sous 400 V.<br/><br/>Le contacteur sépare les deux circuits : le lien entre eux est magnétique et mécanique, pas électrique.',
        '<strong>3.</strong> Sans courant dans la bobine, le champ disparaît. Un ressort écarte la pièce mobile et les contacts s\'ouvrent : le chauffage s\'arrête.<br/><br/>C\'est une sécurité : une panne de commande ou un fil coupé arrête la batterie au lieu de la laisser chauffer sans contrôle.'
      ]
    },
    {
      titre: 'Séparer les courants forts et les courants faibles',
      type: 'libre',
      source: null,
      enonce: 'Dans un bâtiment, un câble de thermocouple longe sur 10 m un conducteur de puissance parcouru par 40 A à 50 Hz. Les deux fils du thermocouple sont écartés de 5 cm : ils forment une boucle allongée.<br/><br/>On suppose que le champ magnétique efficace est le même dans toute la boucle, soit 80 µT, et qu\'il lui est perpendiculaire. Pour un champ sinusoïdal, la tension induite efficace est $E = 2 \\pi f \\times B \\times S$.<br/><br/>Ce thermocouple délivre environ 40 µV par degré.<br/><br/><strong>1. Calcule la surface de la boucle, puis la tension induite.<br/>2. À quel écart de température cette tension parasite correspond-elle ?<br/>3. Propose trois moyens de réduire ce parasite.</strong>',
      correction: [
        '<strong>1.</strong> Surface de la boucle :$$S = 10 \\times 0{,}05 = 0{,}50\\ \\text{m}^2$$Tension induite :$$\\begin{aligned} E &= 2 \\pi \\times 50 \\times 80 \\times 10^{-6} \\times 0{,}50 \\\\[4pt] E &= 0{,}0126\\ \\text{V} = 12{,}6\\ \\text{mV} \\end{aligned}$$',
        '<strong>2.</strong> On compare à la sensibilité du thermocouple :$$\\dfrac{12{,}6 \\times 10^{-3}}{40 \\times 10^{-6}} = 315$$Le parasite est aussi grand que le signal d\'un écart de 315 °C. Même en partie filtré par l\'appareil de mesure, il peut rendre la valeur inutilisable.',
        '<strong>3.</strong> On peut :<br/>– éloigner les deux câbles, ou les placer dans des chemins de câbles séparés, et les croiser à angle droit si nécessaire ;<br/>– torsader les deux fils : la surface de la boucle devient très petite et les tensions des petites boucles successives se compensent ;<br/>– utiliser un câble blindé, ou placer un transmetteur 4–20 mA près du capteur.'
      ]
    }
  ],

  probleme: {
    context: 'Une ventouse électromagnétique maintient ouverte une porte coupe-feu. En cas d\'alarme incendie, on coupe son alimentation et la porte se referme.<br/><br/>La bobine compte 2 000 spires et a une résistance de 96 Ω. Elle est alimentée en 24 V continu. Porte ouverte, la plaque de fer touche le noyau : le champ y vaut 0,90 T sur une surface de 4,0 cm².<br/><br/>La force d\'attraction d\'un électroaimant est donnée par $F = \\dfrac{B^2 \\times S}{2 \\mu_0}$, avec $\\mu_0 = 4\\pi \\times 10^{-7}\\ \\text{T·m/A}$.',
    tasks: [
      'Calculer le courant dans la bobine et la puissance qu\'elle consomme.',
      'Calculer la force de maintien de la ventouse.',
      'Calculer le flux magnétique dans le noyau.',
      'À la coupure, le flux s\'annule en 5 ms. Calculer la valeur moyenne de la tension induite dans la bobine.',
      'Expliquer le rôle de la diode placée en parallèle sur la bobine et justifier la coupure de courant comme position de sécurité.'
    ],
    solutions: [
      'Loi d\'Ohm en continu :$$I = \\dfrac{24}{96} = 0{,}25\\ \\text{A}$$Puissance :$$P = 24 \\times 0{,}25 = 6{,}0\\ \\text{W}$$',
      'Avec $S = 4{,}0 \\times 10^{-4}\\ \\text{m}^2$ :$$\\begin{aligned} F &= \\dfrac{0{,}90^2 \\times 4{,}0 \\times 10^{-4}}{2 \\times 4\\pi \\times 10^{-7}} \\\\[8pt] F &= 129\\ \\text{N} \\end{aligned}$$',
      'Flux à travers une spire :$$\\begin{aligned} \\Phi &= B \\times S \\\\[4pt] \\Phi &= 0{,}90 \\times 4{,}0 \\times 10^{-4} \\\\[4pt] \\Phi &= 3{,}6 \\times 10^{-4}\\ \\text{Wb} \\end{aligned}$$',
      'Loi de Faraday, avec les 2 000 spires :$$\\begin{aligned} |e| &= N \\times \\dfrac{\\Delta\\Phi}{\\Delta t} \\\\[8pt] |e| &= 2000 \\times \\dfrac{3{,}6 \\times 10^{-4}}{0{,}005} \\\\[8pt] |e| &= 144\\ \\text{V} \\end{aligned}$$C\'est six fois la tension d\'alimentation.',
      'Cette surtension peut détruire la sortie électronique qui commande la ventouse. La diode, appelée diode de roue libre, laisse le courant de la bobine s\'éteindre peu à peu et limite la tension.<br/><br/>La porte se ferme quand le courant s\'arrête. Une coupure de courant ou un câble brûlé ferme donc la porte : le défaut va dans le sens de la sécurité.'
    ],
    finalAnswer: 'La ventouse retient la porte avec environ 129 N et ne consomme que 6 W. À la coupure, la bobine crée une surtension moyenne de 144 V, d\'où la diode de protection.'
  }
});
