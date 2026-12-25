/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-circuits-continu.js
   Physique-chimie : circuits électriques en régime continu
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-circuits-continu',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Circuits en régime continu',
  subtitle: 'Loi d\'Ohm, lois des nœuds et des mailles, puissance d\'un circuit 24 V',
  keywords: ['Loi d\'Ohm', 'Loi des nœuds', 'Loi des mailles', 'Diviseur de tension', 'Puissance', 'Chute de tension'],

  cours: {
    intro: 'Les sondes, les automates, les voyants et beaucoup de vannes d\'une installation fonctionnent en courant continu, souvent sous 24 V. Les panneaux photovoltaïques produisent eux aussi du courant continu.<br/><br/>Pour choisir une résistance, vérifier une alimentation ou comprendre pourquoi une vanne éloignée s\'ouvre mal, il faut savoir calculer les tensions, les courants et les puissances d\'un circuit.',
    principe: 'En régime continu, la tension et le courant gardent la même valeur au cours du temps.<br/><br/><strong>Le courant se partage aux nœuds.</strong> Un nœud est un point où plusieurs fils se rejoignent. Les charges ne s\'y accumulent pas : tout le courant qui arrive repart.<br/><br/><strong>La tension se partage dans une maille.</strong> Une maille est une boucle fermée du circuit. La tension du générateur se répartit entre les éléments traversés.<br/><br/><strong>En série</strong>, les éléments sont traversés par le même courant et leurs tensions s\'ajoutent. <strong>En parallèle</strong>, ils ont la même tension et leurs courants s\'ajoutent. Les récepteurs d\'une installation sont montés en parallèle : chacun reçoit la tension prévue et fonctionne sans dépendre des autres.',
    diagram: {
      title: 'Deux résistances en série : un diviseur de tension',
      svg: `
        <svg viewBox="0 0 360 215" role="img" aria-labelledby="cco-a-t cco-a-d">
          <title id="cco-a-t">Source de tension et deux résistances en série</title>
          <desc id="cco-a-d">Une source de tension U alimente deux résistances R1 et R2 placées l'une après l'autre. Le même courant I les traverse. Les tensions U1 et U2 s'ajoutent et donnent U.</desc>
          <path class="axe" d="M80 92V35H250V56M250 98V126M250 168V190H80V128"/>
          <circle class="axe" cx="80" cy="110" r="18"/>
          <path class="axe" d="M80 92V128"/>
          <path class="trait" d="M239 56H261V98H239ZM239 126H261V168H239Z"/>
          <path class="chaud" d="M160 29L170 35L160 41"/>
          <path class="trait-doux" d="M282 98V57M277 66L282 56L287 66M282 168V127M277 136L282 126L287 136M46 130V91M41 100L46 90L51 100"/>
          <text class="texte" x="165" y="22" font-size="13" text-anchor="middle">I</text>
          <text class="texte" x="230" y="82" font-size="13" text-anchor="end">R1</text>
          <text class="texte" x="230" y="152" font-size="13" text-anchor="end">R2</text>
          <text class="texte" x="294" y="82" font-size="13">U1</text>
          <text class="texte" x="294" y="152" font-size="13">U2</text>
          <text class="texte" x="36" y="115" font-size="13" text-anchor="end">U</text>
        </svg>`,
      caption: 'Le même courant traverse les deux résistances. La plus grande résistance prend la plus grande part de la tension.'
    },
    diagrams: [
      {
        title: 'Un circuit à deux mailles',
        svg: `
        <svg viewBox="0 0 360 235" role="img" aria-labelledby="cco-b-t cco-b-d">
          <title id="cco-b-t">Circuit à deux mailles avec trois résistances</title>
          <desc id="cco-b-d">Une source E alimente la résistance R1. Au nœud A, le courant I1 se partage en I2, qui traverse R2, et I3, qui traverse R3. Les deux courants se rejoignent au nœud B.</desc>
          <path class="axe" d="M50 102V50H90M140 50H310V95M310 145V200H50V138M200 50V95M200 145V200"/>
          <circle class="axe" cx="50" cy="120" r="18"/>
          <path class="axe" d="M50 102V138"/>
          <path class="trait" d="M90 39H140V61H90ZM189 95H211V145H189ZM299 95H321V145H299Z"/>
          <path class="chaud" d="M165 44L175 50L165 56M194 70L200 80L206 70M255 44L265 50L255 56"/>
          <circle class="point" cx="200" cy="50" r="4"/>
          <circle class="point" cx="200" cy="200" r="4"/>
          <text class="texte" x="115" y="31" font-size="13" text-anchor="middle">R1</text>
          <text class="texte" x="170" y="36" font-size="13" text-anchor="middle">I1</text>
          <text class="texte" x="200" y="36" font-size="13" text-anchor="middle">A</text>
          <text class="texte" x="260" y="36" font-size="13" text-anchor="middle">I3</text>
          <text class="texte" x="213" y="80" font-size="13">I2</text>
          <text class="texte" x="180" y="124" font-size="13" text-anchor="end">R2</text>
          <text class="texte" x="290" y="124" font-size="13" text-anchor="end">R3</text>
          <text class="texte" x="24" y="125" font-size="13" text-anchor="end">E</text>
          <text class="texte" x="200" y="222" font-size="13" text-anchor="middle">B</text>
          <text class="texte-doux" x="116" y="170" font-size="13" text-anchor="middle">Maille 1</text>
          <text class="texte-doux" x="252" y="170" font-size="13" text-anchor="middle">Maille 2</text>
        </svg>`,
        caption: 'Au nœud A : I1 = I2 + I3. Entre A et B, R2 et R3 ont la même tension : elles sont en parallèle.'
      }
    ],
    definitions: [
      { term: 'Tension $U$', def: 'Différence de potentiel entre deux points, en volts (V). On la mesure avec un voltmètre branché en parallèle.' },
      { term: 'Intensité $I$', def: 'Débit de charges électriques dans un fil, en ampères (A). On la mesure avec un ampèremètre en série ou une pince ampèremétrique adaptée au courant continu.' },
      { term: 'Résistance $R$', def: 'Grandeur, en ohms (Ω), qui exprime la difficulté du courant à traverser un élément.' },
      { term: 'Nœud', def: 'Point du circuit où se rejoignent au moins trois fils.' },
      { term: 'Maille', def: 'Chemin fermé du circuit : on part d\'un point et on y revient sans passer deux fois par le même élément.' },
      { term: 'Chute de tension', def: 'Tension perdue dans les câbles à cause de leur résistance. Elle augmente avec la longueur du câble et avec le courant.' }
    ],
    formulas: [
      { tex: 'U = R \\times I', legende: 'Loi d\'Ohm<br/>$U$ : tension aux bornes de la résistance (V)<br/>$R$ : résistance (Ω)<br/>$I$ : intensité qui la traverse (A)' },
      { tex: '\\begin{aligned} \\text{Nœud A :}\\quad & I_1 = I_2 + I_3 \\\\[4pt] \\text{Maille 1 :}\\quad & E = R_1 I_1 + R_2 I_2 \\end{aligned}', legende: 'Lois de Kirchhoff, écrites pour le circuit à deux mailles du schéma<br/>$E$ : tension de la source (V)' },
      { tex: '\\begin{aligned} \\text{En série :}\\quad & R_{\\text{éq}} = R_1 + R_2 \\\\[6pt] \\text{En parallèle :}\\quad & R_{\\text{éq}} = \\dfrac{R_1 \\times R_2}{R_1 + R_2} \\end{aligned}', legende: '$R_{\\text{éq}}$ : résistance équivalente (Ω)<br/>En parallèle, elle est toujours plus petite que la plus petite des deux.' },
      { tex: 'U_2 = U \\times \\dfrac{R_2}{R_1 + R_2}', legende: 'Diviseur de tension : deux résistances en série, sans autre branche reliée à leur point commun' },
      { tex: 'P = U \\times I = R \\times I^2 = \\dfrac{U^2}{R}', legende: '$P$ : puissance (W)<br/>Les deux dernières écritures ne valent que pour une résistance : c\'est l\'effet Joule.' },
      { tex: 'R = \\dfrac{\\rho \\times L}{S}', legende: 'Résistance d\'un conducteur<br/>$\\rho$ : résistivité, environ $0{,}0175\\ \\text{Ω·mm}^2\\text{/m}$ pour le cuivre à 20 °C<br/>$L$ : longueur du conducteur (m), aller et retour<br/>$S$ : section (mm²)' }
    ],
    method: {
      title: 'Résoudre un circuit à deux mailles',
      steps: [
        'Faire un schéma, nommer les nœuds et flécher un courant dans chaque branche.',
        'Repérer les résistances en série ou en parallèle et calculer leur résistance équivalente.',
        'Calculer le courant fourni par la source avec la loi d\'Ohm.',
        'Revenir au circuit complet : calculer la tension entre les nœuds, puis le courant de chaque branche.',
        'Vérifier avec la loi des nœuds, puis calculer les puissances demandées.'
      ]
    },
    example: {
      statement: 'Une alimentation de 24 V commande deux relais placés dans un coffret éloigné. Le câble a une résistance totale de 4 Ω, notée $R_1$. Les bobines des relais, $R_2 = 120\\ \\text{Ω}$ et $R_3 = 180\\ \\text{Ω}$, sont en parallèle.<br/><br/>Calculer le courant fourni par l\'alimentation, la tension reçue par les relais et le courant dans chaque bobine.',
      steps: [
        'Résistance équivalente des deux bobines :$$R_{23} = \\dfrac{120 \\times 180}{120 + 180} = 72\\ \\text{Ω}$$',
        'Elle est en série avec le câble :$$I_1 = \\dfrac{E}{R_1 + R_{23}} = \\dfrac{24}{4 + 72} = 0{,}3158\\ \\text{A}$$Soit environ 0,316 A.',
        'Tension entre A et B :$$U_{AB} = R_{23} \\times I_1 = 72 \\times 0{,}3158 = 22{,}7\\ \\text{V}$$',
        'Courant dans chaque bobine :$$\\begin{aligned} I_2 &= \\dfrac{22{,}7}{120} = 0{,}189\\ \\text{A} \\\\[8pt] I_3 &= \\dfrac{22{,}7}{180} = 0{,}126\\ \\text{A} \\end{aligned}$$La somme donne 0,315 A : la loi des nœuds est vérifiée, à l\'arrondi près.'
      ],
      answer: 'L\'alimentation fournit 0,316 A. Les relais reçoivent 22,7 V : le câble fait perdre 1,3 V.'
    },
    piege: '<strong>Oublier le fil de retour dans un câble.</strong> Le courant va jusqu\'au récepteur et en revient. Pour une vanne située à 50 m, le courant parcourt 100 m de cuivre.<br/><br/>Avec la seule distance, on trouve une chute de tension deux fois trop petite.',
    recap: [
      'Au nœud, les courants s\'ajoutent. Dans une maille, les tensions s\'ajoutent.',
      'En série, le courant est le même. En parallèle, la tension est la même.',
      'La résistance équivalente augmente en série et diminue en parallèle.',
      'La puissance est le produit de la tension et du courant. Dans une résistance, elle devient de la chaleur.',
      'Un câble long et fin fait perdre de la tension : on compte l\'aller et le retour.'
    ]
  },

  quiz: [
    {
      q: 'Une résistance de 220 Ω est traversée par un courant de 50 mA. Quelle est la tension à ses bornes ?',
      options: ['4,4 V', '11 V', '110 V', '11 000 V'],
      answer: 1,
      correction: 'On convertit d\'abord le courant : 50 mA = 0,050 A.$$U = 220 \\times 0{,}050 = 11\\ \\text{V}$$Garder les milliampères donne 11 000 V.'
    },
    {
      q: 'Deux bobines de relais de 100 Ω et 400 Ω sont branchées en parallèle. Quelle est leur résistance équivalente ?',
      options: ['500 Ω', '250 Ω', '0,0125 Ω', '80 Ω'],
      answer: 3,
      correction: '$$R_{\\text{éq}} = \\dfrac{100 \\times 400}{100 + 400} = 80\\ \\text{Ω}$$Elle est plus petite que 100 Ω, comme toujours en parallèle. La valeur 500 Ω correspond au montage en série. La valeur 0,0125 est la somme des inverses, qu\'il reste à inverser.'
    },
    {
      q: 'Au nœud d\'un circuit, un courant de 0,8 A arrive et un courant de 0,3 A repart par une première branche. Quel courant repart par la seconde et dernière branche ?',
      options: ['0,5 A', '1,1 A', '0,24 A', '0,8 A'],
      answer: 0,
      correction: 'Tout le courant qui arrive repart : $0{,}8 = 0{,}3 + I$, donc $I = 0{,}5\\ \\text{A}$. Le courant se partage, il ne garde pas la même valeur dans chaque branche.'
    },
    {
      q: 'Une source de 15 V alimente en série deux résistances de 560 Ω et 440 Ω. Quelle est la tension aux bornes de celle de 440 Ω ?',
      options: ['8,4 V', '7,5 V', '6,6 V', '15 V'],
      answer: 2,
      correction: '$$U_2 = 15 \\times \\dfrac{440}{560 + 440} = 6{,}6\\ \\text{V}$$La valeur 8,4 V est la tension de l\'autre résistance, la plus grande.'
    },
    {
      q: 'Pourquoi branche-t-on les vannes 24 V d\'une installation en parallèle, et non en série ?',
      options: ['Pour que chacune reçoive 24 V', 'Pour réduire le courant total', 'Pour augmenter la résistance totale', 'Pour partager les 24 V entre elles'],
      answer: 0,
      correction: 'En parallèle, chaque vanne reçoit la tension complète et reste utilisable si une autre est coupée. En série, les 24 V seraient partagés entre les vannes : elles ne s\'ouvriraient pas. Le courant total, lui, augmente en parallèle.'
    },
    {
      q: 'Une résistance de 100 Ω est traversée par 0,5 A. Quelle puissance dissipe-t-elle ?',
      options: ['5 W', '50 W', '200 W', '25 W'],
      answer: 3,
      correction: '$$P = R \\times I^2 = 100 \\times 0{,}5^2 = 25\\ \\text{W}$$Oublier le carré donne 50, qui est en réalité la tension en volts.'
    },
    {
      q: 'On ajoute un récepteur en parallèle sur une alimentation de tension constante. Que devient le courant qu\'elle fournit ?',
      options: ['Il diminue', 'Il augmente', 'Il reste le même', 'Il s\'annule'],
      answer: 1,
      correction: 'Chaque nouveau récepteur prend son propre courant, qui s\'ajoute aux autres. La résistance équivalente diminue. C\'est pourquoi il faut vérifier l\'intensité maximale de l\'alimentation avant d\'ajouter un appareil.'
    },
    {
      q: 'Une électrovanne fonctionne à 2 m de l\'armoire, mais pas au bout d\'un câble de 80 m de même section. La source est correcte. Quelle est la cause la plus probable ?',
      options: ['Le câble long consomme tout le courant', 'La résistance du câble fait chuter la tension', 'Le courant s\'affaiblit avant d\'arriver à la vanne', 'Un câble long augmente la tension de la vanne'],
      answer: 1,
      correction: 'Un câble long a une résistance plus grande : une partie des 24 V est perdue dedans. Le courant, lui, est le même tout le long d\'un circuit en série : il ne se perd pas en route.'
    },
    {
      q: 'On double la section des conducteurs d\'un câble sans changer sa longueur ni le courant. Que devient la chute de tension ?',
      options: ['Elle est divisée par 2', 'Elle est multipliée par 2', 'Elle est divisée par 4', 'Elle ne change pas'],
      answer: 0,
      correction: 'La résistance du câble est inversement proportionnelle à la section : elle est divisée par 2, donc la chute de tension aussi. Elle serait divisée par 4 si l\'on doublait le diamètre.'
    },
    {
      q: 'Pour mesurer la tension aux bornes d\'une bobine en fonctionnement, comment branche-t-on le voltmètre ?',
      options: ['En série avec la bobine', 'À la place de la bobine', 'En parallèle sur la bobine', 'En série avec la source'],
      answer: 2,
      correction: 'Une tension se mesure entre deux points : le voltmètre se branche en parallèle. En série, sa très grande résistance bloquerait presque tout le courant et la bobine ne fonctionnerait plus.'
    }
  ],

  exercices: [
    {
      titre: 'Résistance de protection d\'un voyant',
      source: null,
      generate() {
        const lieu = pick(['la façade d\'un coffret de régulation', 'le pupitre d\'une centrale de traitement d\'air', 'l\'armoire d\'une station de relevage']);
        const led = pick([{ c: 'rouge', u: [1.8, 2.2] }, { c: 'verte', u: [2.1, 3.1] }, { c: 'bleue', u: [3, 3.4] }]);
        const U = pick([12, 24]), ud = randFloat(led.u[0], led.u[1], 1), i = pick([10, 12, 15, 20]);
        const r = Math.round((U - ud) / i * 1000);
        return {
          statement: `Un technicien ajoute un voyant à diode ${led.c} sur ${lieu}. L'alimentation délivre ${U} V en continu. Le voyant s'éclaire correctement avec ${i} mA et la tension à ses bornes est alors de ${nb(ud, 1)} V.<br/><br/>Une résistance placée en série avec la diode doit limiter le courant à cette valeur.<br/><br/><strong>Quelle résistance faut-il, en ohms, arrondie à l'unité ?</strong>`,
          answer: r, tolerance: 0.01 * r, unit: 'Ω',
          pieges: [U / i * 1000, ud / i * 1000, (U - ud) / i],
          hint: 'La tension de l\'alimentation se partage entre la diode et la résistance. Applique la loi d\'Ohm à la résistance seule, avec le courant en ampères.',
          solution: [
            `Tension aux bornes de la résistance, par la loi des mailles :$$U_R = ${U} - ${fr(ud, 1)} = ${fr(U - ud, 1)}\\ \\text{V}$$`,
            `Résistance, avec le même courant que dans la diode :$$\\begin{aligned} R &= \\dfrac{U_R}{I} \\\\[8pt] R &= \\dfrac{${fr(U - ud, 1)}}{${fr(i / 1000, 3)}} = ${r}\\ \\text{Ω} \\end{aligned}$$`,
            'On choisit dans le commerce la valeur courante juste supérieure, pour ne pas dépasser le courant prévu.'
          ]
        };
      }
    },
    {
      titre: 'Tension reçue par deux récepteurs éloignés',
      source: null,
      generate() {
        const cas = pick([
          { t: 'deux relais d\'un coffret situé sur le toit', r: [12, 30] },
          { t: 'deux électrovannes d\'un local technique éloigné', r: [5, 12] }
        ]);
        let r1, r2, r3, req, u, i;
        do {
          r1 = randFloat(2, 6, 1); r2 = 10 * rand(...cas.r); r3 = 10 * rand(...cas.r);
          req = parseFloat((r2 * r3 / (r2 + r3)).toFixed(1));
          i = parseFloat((24 / (r1 + req)).toFixed(3));
          u = parseFloat((req * i).toFixed(1));
        } while (r2 === r3 || 24 - u < 0.8 || Math.abs(24 * (r2 + r3) / (r1 + r2 + r3) - u) < 0.4);
        return {
          statement: `Une alimentation de 24 V commande ${cas.t}. Leurs bobines, de ${r2} Ω et ${r3} Ω, sont branchées en parallèle au bout d'un long câble. La résistance totale du câble, aller et retour, est de ${nb(r1, 1)} Ω.<br/><br/>L'installateur se demande si les bobines reçoivent assez de tension.<br/><br/><strong>Quelle est la tension aux bornes des deux bobines, en volts, arrondie au dixième ?</strong>`,
          answer: u, tolerance: 0.1, unit: 'V',
          pieges: [24, 24 * (r2 + r3) / (r1 + r2 + r3), r1 * i],
          hint: 'Remplace d\'abord les deux bobines par leur résistance équivalente. Elle est en série avec le câble, qui prend une partie des 24 V.',
          solution: [
            `Résistance équivalente des bobines :$$R_{\\text{éq}} = \\dfrac{${r2} \\times ${r3}}{${r2} + ${r3}} = ${fr(req, 1)}\\ \\text{Ω}$$`,
            `Courant dans le câble :$$I = \\dfrac{24}{${fr(r1, 1)} + ${fr(req, 1)}} = ${fr(i, 3)}\\ \\text{A}$$`,
            `Tension aux bornes des bobines :$$U = ${fr(req, 1)} \\times ${fr(i, 3)} = ${fr(u, 1)}\\ \\text{V}$$`,
            `Le câble fait perdre environ ${nb(24 - u, 1)} V.`
          ]
        };
      }
    },
    {
      titre: 'Adapter un signal avec un diviseur de tension',
      source: null,
      generate() {
        const cas = pick([
          { t: 'La sonde de CO₂ d\'une salle de réunion', U: 10 },
          { t: 'Un capteur de pression alimenté en 24 V', U: 10 },
          { t: 'L\'ancien thermostat d\'une chaufferie', U: 24 }
        ]);
        let r1, r2, u2;
        do {
          r1 = randFloat(1, 10, 1); r2 = randFloat(1, 10, 1);
          u2 = parseFloat((cas.U * r2 / (r1 + r2)).toFixed(2));
        } while (Math.abs(r1 - r2) < 0.8 || u2 > 5 || u2 < 1);
        return {
          statement: `${cas.t} délivre au maximum ${cas.U} V. L'enregistreur utilisé pour une campagne de mesure n'accepte que 5 V. La technicienne place donc deux résistances en série entre les bornes du signal : ${nb(r1, 1)} kΩ, puis ${nb(r2, 1)} kΩ. L'enregistreur est branché aux bornes de la seconde et ne prend presque pas de courant.<br/><br/><strong>Quelle tension l'enregistreur reçoit-il au maximum, en volts, arrondie au centième ?</strong>`,
          answer: u2, tolerance: 0.03, unit: 'V',
          pieges: [cas.U * r1 / (r1 + r2), cas.U * r2 / r1],
          hint: 'Les deux résistances sont traversées par le même courant. La tension se partage en proportion des résistances.',
          solution: [
            'Formule du diviseur de tension :$$U_2 = U \\times \\dfrac{R_2}{R_1 + R_2}$$',
            `Application numérique :$$\\begin{aligned} U_2 &= ${cas.U} \\times \\dfrac{${fr(r2, 1)}}{${fr(r1, 1)} + ${fr(r2, 1)}} \\\\[8pt] U_2 &= ${fr(u2, 2)}\\ \\text{V} \\end{aligned}$$`,
            'Cette tension ne dépasse pas 5 V : l\'enregistreur est protégé.'
          ]
        };
      }
    },
    {
      titre: 'Chute de tension dans un câble',
      source: null,
      generate() {
        const cas = pick([
          { t: 'une électrovanne de gaz', i: [0.3, 0.8] },
          { t: 'un servomoteur de registre d\'air', i: [0.2, 0.5] },
          { t: 'un moteur d\'ouvrant de ventilation', i: [1, 2] }
        ]);
        let L, s, i, r, du;
        do {
          L = 5 * rand(6, 18); s = pick([0.75, 1.5, 2.5]); i = randFloat(cas.i[0], cas.i[1], 1);
          r = parseFloat((0.0175 * 2 * L / s).toFixed(2));
          du = parseFloat((r * i).toFixed(2));
        } while (du < 0.3 || du > 4 || Math.abs(r - du) < 0.1);
        const ds = s === 0.75 ? 2 : 1;
        return {
          statement: `Un électricien raccorde ${cas.t} sous 24 V continu. L'appareil se trouve à ${L} m de l'armoire. Il consomme ${nb(i, 1)} A. Le câble est en cuivre et chaque conducteur a une section de ${nb(s, ds)} mm².<br/><br/>On prend 0,0175 Ω·mm²/m pour la résistivité du cuivre.<br/><br/><strong>Quelle est la chute de tension dans le câble, en volts, arrondie au centième ?</strong>`,
          answer: du, tolerance: Math.max(0.02, 0.012 * du), unit: 'V',
          pieges: [du / 2, r, 0.0175 * 2 * L * s * i],
          hint: 'Le courant fait l\'aller et le retour : la longueur de cuivre est le double de la distance. Calcule la résistance du câble, puis applique la loi d\'Ohm.',
          solution: [
            `Longueur de cuivre parcourue : $2 \\times ${L} = ${2 * L}\\ \\text{m}$.$$\\begin{aligned} R &= \\dfrac{\\rho \\times L}{S} \\\\[8pt] R &= \\dfrac{0{,}0175 \\times ${2 * L}}{${fr(s, ds)}} = ${fr(r, 2)}\\ \\text{Ω} \\end{aligned}$$`,
            `Chute de tension :$$\\Delta U = ${fr(r, 2)} \\times ${fr(i, 1)} = ${fr(du, 2)}\\ \\text{V}$$`,
            `L'appareil reçoit donc environ ${nb(24 - du, 1)} V.`
          ]
        };
      }
    },
    {
      titre: 'Raccorder des panneaux photovoltaïques',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2021',
      enonce: 'Le toit d\'un magasin porte des panneaux photovoltaïques de 1,257 m sur 0,977 m. À la puissance maximale, la documentation indique pour chaque panneau une tension de 82,5 V et un courant de 1,88 A. Ces valeurs sont données pour un rayonnement de 1 000 W/m².<br/><br/>L\'installateur branche six panneaux en série, puis relie quatre de ces groupes en parallèle.<br/><br/><strong>1. Calcule la puissance d\'un panneau, puis son rendement.<br/>2. Quels sont la tension et le courant d\'un groupe de six panneaux en série ?<br/>3. Quels sont la tension et le courant de l\'ensemble des quatre groupes ?<br/>4. Vérifie la puissance totale de deux façons.</strong>',
      correction: [
        '<strong>1.</strong> Puissance électrique :$$P = U \\times I = 82{,}5 \\times 1{,}88 = 155\\ \\text{W}$$Puissance reçue du soleil :$$P_{\\text{sol}} = 1000 \\times 1{,}257 \\times 0{,}977 = 1228\\ \\text{W}$$Rendement :$$\\dfrac{155}{1228} = 0{,}126$$Le panneau transforme 12,6 % du rayonnement en électricité.',
        '<strong>2.</strong> En série, les tensions s\'ajoutent et le courant reste le même :$$U = 6 \\times 82{,}5 = 495\\ \\text{V}$$Le courant est de 1,88 A.',
        '<strong>3.</strong> En parallèle, la tension reste la même et les courants s\'ajoutent. La tension est de 495 V et le courant :$$I = 4 \\times 1{,}88 = 7{,}52\\ \\text{A}$$',
        '<strong>4.</strong> Avec la tension et le courant de l\'ensemble :$$P = 495 \\times 7{,}52 = 3722\\ \\text{W}$$Avec le nombre de panneaux : $24 \\times 155 = 3720\\ \\text{W}$. Les deux résultats concordent.<br/><br/>Une tension continue de 495 V est mortelle, et elle reste présente tant que les panneaux sont éclairés. Le raccordement demande une habilitation et du matériel adapté.'
      ]
    },
    {
      titre: 'Un chargeur, une batterie et un éclairage de secours',
      type: 'libre',
      source: null,
      enonce: 'Dans un local technique, un chargeur et une batterie alimentent ensemble un éclairage de secours de résistance $R = 6{,}0\\ \\text{Ω}$. Les trois éléments sont en parallèle entre deux nœuds A et B.<br/><br/>Le chargeur se comporte comme une source de 14,0 V en série avec 0,50 Ω. La batterie se comporte comme une source de 12,6 V en série avec 0,10 Ω. Un voltmètre indique $U_{AB} = 12{,}66\\ \\text{V}$.<br/><br/><strong>1. Calcule le courant dans l\'éclairage.<br/>2. Calcule le courant fourni par le chargeur.<br/>3. Avec la loi des nœuds, trouve le courant dans la batterie et son sens.<br/>4. Que se passe-t-il si le chargeur est coupé ?</strong>',
      correction: [
        '<strong>1.</strong> Loi d\'Ohm sur l\'éclairage :$$I = \\dfrac{12{,}66}{6{,}0} = 2{,}11\\ \\text{A}$$',
        '<strong>2.</strong> Maille du chargeur : $14{,}0 = 0{,}50 \\times I_1 + U_{AB}$.$$I_1 = \\dfrac{14{,}0 - 12{,}66}{0{,}50} = 2{,}68\\ \\text{A}$$',
        '<strong>3.</strong> Le chargeur fournit plus que ce que prend l\'éclairage. La différence va dans la batterie :$$I_2 = 2{,}68 - 2{,}11 = 0{,}57\\ \\text{A}$$Ce courant entre dans la batterie : elle se charge. C\'est cohérent, car la tension entre A et B est un peu supérieure à 12,6 V.',
        '<strong>4.</strong> La batterie alimente seule l\'éclairage :$$I = \\dfrac{12{,}6}{0{,}10 + 6{,}0} = 2{,}07\\ \\text{A}$$L\'éclairage continue avec presque la même intensité. C\'est le rôle de la batterie de secours.'
      ]
    }
  ],

  probleme: {
    context: 'Une alimentation de 24 V continu, limitée à 0,6 A, est installée dans le coffret de régulation d\'une chaufferie. Elle doit alimenter en parallèle :<br/>– un voyant à diode, qui a besoin de 20 mA sous 2,1 V ;<br/>– un relais dont la bobine a une résistance de 480 Ω ;<br/>– une électrovanne de 8 W sous 24 V, située à 60 m du coffret.<br/><br/>Le câble de l\'électrovanne est en cuivre, de section 0,75 mm². On prend $\\rho = 0{,}0175\\ \\text{Ω·mm}^2\\text{/m}$.',
    tasks: [
      'Calculer la résistance à placer en série avec la diode et la puissance qu\'elle dissipe.',
      'Calculer le courant dans le relais, puis celui de l\'électrovanne si elle était au pied du coffret.',
      'Vérifier que l\'alimentation convient quand tout fonctionne en même temps.',
      'Calculer la tension que reçoit réellement l\'électrovanne au bout de son câble.'
    ],
    solutions: [
      'La résistance prend $24 - 2{,}1 = 21{,}9\\ \\text{V}$ :$$R = \\dfrac{21{,}9}{0{,}020} = 1095\\ \\text{Ω}$$Puissance dissipée :$$P = 21{,}9 \\times 0{,}020 = 0{,}44\\ \\text{W}$$On choisit une résistance de 1,1 kΩ et de 1 W, pour garder une marge sur l\'échauffement.',
      'Relais :$$I = \\dfrac{24}{480} = 0{,}050\\ \\text{A}$$Électrovanne :$$I = \\dfrac{P}{U} = \\dfrac{8}{24} = 0{,}333\\ \\text{A}$$',
      'Les récepteurs sont en parallèle, leurs courants s\'ajoutent :$$0{,}020 + 0{,}050 + 0{,}333 = 0{,}403\\ \\text{A}$$C\'est moins que 0,6 A : l\'alimentation convient. Elle fournit $24 \\times 0{,}403 = 9{,}7\\ \\text{W}$.',
      'Résistance du câble, pour 120 m de cuivre :$$R_c = \\dfrac{0{,}0175 \\times 120}{0{,}75} = 2{,}8\\ \\text{Ω}$$Résistance de la bobine de l\'électrovanne :$$R_v = \\dfrac{U^2}{P} = \\dfrac{24^2}{8} = 72\\ \\text{Ω}$$Le câble et la bobine sont en série :$$U_v = 24 \\times \\dfrac{72}{72 + 2{,}8} = 23{,}1\\ \\text{V}$$'
    ],
    finalAnswer: 'Il faut une résistance de 1,1 kΩ pour le voyant. L\'alimentation fournit 0,40 A sur les 0,6 A possibles. L\'électrovanne reçoit 23,1 V : la notice indique si cette tension suffit pour l\'ouvrir.'
  }
});
