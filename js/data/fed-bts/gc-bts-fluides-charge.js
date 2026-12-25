/* =========================================================
   Spark Learning – data/fed-bts/gc-bts-fluides-charge.js
   Génie climatique : tirage au vide, charge et récupération du fluide
   ========================================================= */

window.MODULES.push({
  id: 'gc-bts-fluides-charge',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Charge en fluide frigorigène',
  subtitle: 'Tirage au vide, charge à la balance, récupération et contrôle du fonctionnement',
  keywords: ['Tirage au vide', 'Charge', 'Récupération', 'Surchauffe', 'Sous-refroidissement', 'Balance', 'Vacuomètre'],

  cours: {
    intro: 'Un climatiseur neuf refroidit mal dès sa première semaine. L\'installateur a ouvert les vannes sans tirer au vide, puis il a ajouté du fluide « à l\'œil », en regardant les manomètres.<br/><br/>Le circuit contient maintenant de l\'air, de l\'humidité et une quantité de fluide inconnue. Il faut tout récupérer et recommencer dans l\'ordre : vide, pesée, contrôle.',
    principe: '<strong>Tirer au vide.</strong> Avant la charge, le circuit contient de l\'air et de l\'humidité. L\'air ne se condense pas : il reste dans le condenseur et fait monter la haute pression. L\'eau gèle au détendeur et forme des acides avec l\'huile.<br/><br/>La pompe à vide retire l\'air. Elle retire aussi l\'eau, d\'une façon étonnante : à 20 °C, l\'eau bout dès que la pression absolue descend sous 23 mbar. En dessous, elle s\'évapore et la pompe l\'aspire.<br/><br/>On isole ensuite la pompe et on surveille la pression. Stable, elle montre un circuit étanche et sec. Une remontée révèle un défaut.<br/><br/><strong>Charger.</strong> On pèse le fluide. Les manomètres ne donnent pas la masse : tant qu\'il y a du liquide et de la vapeur, la pression dépend surtout de la température.<br/><br/><strong>Contrôler.</strong> Machine en marche stable, deux écarts de température renseignent. La <strong>surchauffe</strong> dit si l\'évaporateur est bien alimenté. Le <strong>sous-refroidissement</strong> dit s\'il y a assez de liquide au condenseur. Il faut toujours les lire ensemble.<br/><br/><strong>Récupérer.</strong> Avant d\'ouvrir un circuit chargé, on transfère le fluide dans une bouteille prévue pour cela, avec une station de récupération. On ne le rejette jamais dans l\'air.',
    diagram: {
      title: 'Ce que dit la remontée de pression',
      svg: `
        <svg viewBox="0 0 360 262" role="img" aria-labelledby="ch-t ch-d">
          <title id="ch-t">Évolution de la pression pendant et après le tirage au vide</title>
          <desc id="ch-d">La pression chute tant que la pompe tourne. Quand la pompe est isolée, trois cas : la pression reste stable, le circuit est étanche et sec ; elle monte puis se stabilise sur un palier, il reste de l'eau ; elle monte sans s'arrêter, il y a une fuite.</desc>
          <path class="axe" d="M36 24V214H350"/>
          <path class="trait-doux" d="M44 40C52 130 70 192 120 196"/>
          <path class="pointille" d="M120 48V214"/>
          <path class="froid" d="M120 196L340 192"/>
          <path class="trait" d="M120 196C146 150 176 136 220 134H340"/>
          <path class="chaud" d="M120 196L236 44"/>
          <circle class="point" cx="120" cy="196" r="4.500"/>
          <text class="texte" x="246" y="52" font-size="13">monte sans arrêt :</text>
          <text class="texte" x="246" y="69" font-size="13">fuite</text>
          <text class="texte" x="340" y="108" font-size="13" text-anchor="end">monte puis palier :</text>
          <text class="texte" x="340" y="125" font-size="13" text-anchor="end">humidité</text>
          <text class="texte" x="340" y="168" font-size="13" text-anchor="end">reste stable :</text>
          <text class="texte" x="340" y="184" font-size="13" text-anchor="end">étanche et sec</text>
          <text class="texte-doux" x="44" y="20" font-size="13">Pression absolue (sans échelle)</text>
          <text class="texte-doux" x="120" y="232" font-size="13" text-anchor="middle">pompe isolée</text>
          <text class="texte-doux" x="350" y="232" font-size="13" text-anchor="end">Temps</text>
        </svg>`,
      caption: 'Après l\'isolement de la pompe, la forme de la courbe indique l\'état du circuit.'
    },
    definitions: [
      { term: 'Incondensable', def: 'Gaz qui ne se liquéfie pas dans le condenseur, comme l\'air ou l\'azote. Il occupe de la place et fait monter la haute pression.' },
      { term: 'Vacuomètre', def: 'Appareil qui mesure les très basses pressions absolues. Le manomètre basse pression n\'est pas assez précis pour valider un tirage au vide.' },
      { term: 'Charge nominale', def: 'Masse de fluide demandée par le constructeur. Elle peut comporter un complément qui dépend de la longueur des tuyauteries.' },
      { term: 'Surchauffe', def: 'Température de la vapeur à la sortie de l\'évaporateur, moins la température d\'évaporation lue à partir de la basse pression.' },
      { term: 'Sous-refroidissement', def: 'Température de condensation lue à partir de la haute pression, moins la température du liquide à la sortie du condenseur.' },
      { term: 'Station de récupération', def: 'Machine qui aspire le fluide d\'un circuit et le comprime dans une bouteille de récupération. Elle doit convenir au fluide, en particulier s\'il est inflammable.' },
      { term: 'Mélange zéotrope', def: 'Mélange dont les composants ne s\'évaporent pas ensemble, comme le R407C. On le charge en phase liquide, sinon la composition change.' }
    ],
    formulas: [
      { tex: 'm = m_{\\text{usine}} + (L - L_0) \\times m_L', legende: '$m$ : charge totale (kg)<br/>$m_{\\text{usine}}$ : charge d\'usine (kg), prévue pour une longueur $L_0$ de tuyauterie (m)<br/>$L$ : longueur réelle (m) ; $m_L$ : complément par mètre (kg/m)<br/>Formule valable si $L$ est plus grand que $L_0$' },
      { tex: '\\begin{aligned} \\Delta\\theta_{\\text{sc}} &= \\theta_{\\text{asp}} - \\theta_0 \\\\[4pt] \\Delta\\theta_{\\text{sr}} &= \\theta_{\\text{k}} - \\theta_{\\text{liq}} \\end{aligned}', legende: '$\\Delta\\theta_{\\text{sc}}$ : surchauffe ; $\\Delta\\theta_{\\text{sr}}$ : sous-refroidissement (°C)<br/>$\\theta_0$, $\\theta_{\\text{k}}$ : températures d\'évaporation et de condensation<br/>$\\theta_{\\text{asp}}$, $\\theta_{\\text{liq}}$ : températures mesurées sur le tube d\'aspiration et sur le tube de liquide' },
      { tex: 'p_{\\text{absolue}} = p_{\\text{lue}} + p_{\\text{atm}}', legende: '$p_{\\text{lue}}$ : pression au manomètre (bar)<br/>$p_{\\text{atm}}$ : pression atmosphérique, environ 1 bar<br/>Les tables de saturation donnent en général des pressions absolues.' },
      { tex: 'm_{\\text{max}} = 0{,}8 \\times \\rho \\times V', legende: '$m_{\\text{max}}$ : masse de liquide pour une bouteille remplie à 80 % (kg)<br/>$\\rho$ : masse volumique du liquide (kg/L) ; $V$ : volume de la bouteille (L)<br/>La masse maximale marquée sur la bouteille, si elle est plus faible, passe toujours en premier.' }
    ],
    method: {
      title: 'Du circuit vide à la machine contrôlée',
      steps: [
        'Vérifier l\'étanchéité à l\'azote, puis évacuer l\'azote. S\'équiper de gants et de lunettes, et aérer le local.',
        'Raccorder la pompe à vide des deux côtés du circuit et ouvrir les vannes. Tirer jusqu\'à la pression demandée, lue au vacuomètre.',
        'Isoler la pompe, l\'arrêter et surveiller la pression. Si elle remonte, chercher la cause avant de continuer.',
        'Calculer la charge, poser la bouteille sur la balance et la remettre à zéro. Compresseur arrêté, introduire le liquide du côté haute pression.',
        'S\'il manque du fluide, démarrer et finir lentement par l\'aspiration, en laissant le liquide se détendre pour protéger le compresseur.',
        'Attendre un régime stable. Relever les pressions et les températures, calculer la surchauffe et le sous-refroidissement, comparer à la notice.',
        'Noter la masse chargée et les relevés sur la fiche d\'intervention et sur l\'étiquette de la machine.'
      ]
    },
    example: {
      statement: 'Un climatiseur bi-bloc au R32 est livré avec 1,80 kg de fluide, pour 10 m de tuyauterie. Ici, la liaison mesure 18 m. La notice demande 25 g de plus par mètre supplémentaire.<br/><br/>Après la charge, en marche stable, les manomètres indiquent 8,5 bar et 27,0 bar. La table du R32 donne, en pression absolue, 5 °C pour 9,5 bar et 45 °C pour 28,0 bar. Le tube d\'aspiration est à 11 °C et le tube de liquide à 40 °C. La notice demande une surchauffe de 5 à 8 °C et un sous-refroidissement de 4 à 7 °C.<br/><br/>Calculer la charge, puis contrôler le fonctionnement.',
      steps: [
        'Charge totale, avec 25 g = 0,025 kg :$$\\begin{aligned} m &= 1{,}80 + (18 - 10) \\times 0{,}025 \\\\[4pt] m &= 2{,}00\\ \\text{kg} \\end{aligned}$$',
        'Pressions absolues :$$\\begin{aligned} 8{,}5 + 1 &= 9{,}5\\ \\text{bar} \\\\[4pt] 27{,}0 + 1 &= 28{,}0\\ \\text{bar} \\end{aligned}$$La table donne une évaporation à 5 °C et une condensation à 45 °C.',
        'Surchauffe et sous-refroidissement :$$\\begin{aligned} \\Delta\\theta_{\\text{sc}} &= 11 - 5 = 6\\ \\text{°C} \\\\[4pt] \\Delta\\theta_{\\text{sr}} &= 45 - 40 = 5\\ \\text{°C} \\end{aligned}$$'
      ],
      answer: 'La charge est de 2,00 kg, soit 200 g de plus que la charge d\'usine. La surchauffe et le sous-refroidissement sont dans les plages de la notice : la charge est correcte.'
    },
    piege: '<strong>Ajouter du fluide parce que la surchauffe est trop forte.</strong> Une surchauffe forte dit seulement que l\'évaporateur manque de liquide.<br/><br/>Regarde le sous-refroidissement. S\'il est faible, la machine manque de fluide. S\'il est normal ou fort, le liquide est bien là, mais il passe mal : filtre bouché ou détendeur trop fermé. Ajouter du fluide ferait alors monter la haute pression sans rien réparer.',
    recap: [
      'Le tirage au vide retire l\'air et l\'humidité. Il se valide au vacuomètre, pompe isolée.',
      'Une pression qui remonte puis se stabilise indique de l\'humidité ; une pression qui monte sans arrêt indique une fuite.',
      'La charge se pèse : on part de la charge d\'usine et on ajoute le complément de tuyauterie.',
      'Surchauffe forte et sous-refroidissement faible : manque de fluide. Sous-refroidissement fort et haute pression élevée : excès de fluide ou présence d\'air.',
      'On récupère le fluide avant d\'ouvrir un circuit, et on note toutes les masses.'
    ]
  },

  quiz: [
    {
      q: 'Pourquoi le tirage au vide permet-il de retirer l\'eau d\'un circuit à 20 °C ?',
      options: [
        'La pompe refroidit l\'eau, qui gèle puis se détache des tubes',
        'La pompe aspire l\'eau liquide restée dans les points bas',
        'L\'eau se mélange à l\'huile de la pompe, qui la dissout',
        'L\'eau s\'évapore, car elle bout à 20 °C sous basse pression'
      ],
      answer: 3,
      correction: 'Sous 23 mbar environ, l\'eau bout à 20 °C. Elle devient de la vapeur que la pompe peut aspirer. La pompe à vide n\'est pas faite pour aspirer du liquide, et de l\'eau gelée ralentirait au contraire le séchage.'
    },
    {
      q: 'La pompe à vide est isolée. La pression remonte, puis se stabilise à 22 mbar dans un local à 20 °C. Quelle est la cause la plus probable ?',
      options: [
        'Il reste de l\'eau dans le circuit',
        'Le circuit a une fuite vers l\'extérieur',
        'Le circuit est étanche et sec',
        'Le circuit contient trop d\'huile'
      ],
      answer: 0,
      correction: 'L\'eau restante s\'évapore jusqu\'à sa pression de saturation, proche de 23 mbar à 20 °C, puis la pression se stabilise. Avec une fuite, elle continuerait à monter vers la pression atmosphérique.'
    },
    {
      q: 'Un climatiseur est livré avec 1,2 kg de fluide pour 5 m de tuyauterie. La liaison mesure 9 m et la notice demande 20 g par mètre supplémentaire. Quelle est la charge totale ?',
      options: ['1,38 kg', '1,28 kg', '0,08 kg', '9,2 kg'],
      answer: 1,
      correction: '$$1{,}2 + (9 - 5) \\times 0{,}020 = 1{,}28\\ \\text{kg}$$Compter les 9 m donne 1,38 kg : les 5 premiers mètres sont déjà compris dans la charge d\'usine. La valeur 0,08 kg est le complément seul.'
    },
    {
      q: 'Une machine a une surchauffe de 18 °C et un sous-refroidissement de 1 °C. La notice demande environ 6 °C pour chacun. Que penser ?',
      options: [
        'Elle contient trop de fluide',
        'Son détendeur est trop ouvert',
        'Elle manque de fluide',
        'Son condenseur est encrassé'
      ],
      answer: 2,
      correction: 'L\'évaporateur est mal alimenté et le condenseur ne contient presque plus de liquide : il manque du fluide. Il faut chercher la fuite avant de recharger. Un détendeur trop ouvert donnerait une surchauffe faible.'
    },
    {
      q: 'Une autre machine a une surchauffe de 18 °C, mais un sous-refroidissement de 9 °C et une basse pression faible. Quelle cause est la plus probable ?',
      options: [
        'Un manque important de fluide dans tout le circuit',
        'Un filtre bouché ou un détendeur trop fermé',
        'Un excès de fluide qui noie l\'évaporateur',
        'Un compresseur qui tourne beaucoup trop vite'
      ],
      answer: 1,
      correction: 'Le liquide est présent au condenseur, mais il n\'arrive pas à l\'évaporateur : un étranglement le retient. La surchauffe seule ferait penser à un manque de fluide, c\'est pourquoi on lit toujours les deux valeurs ensemble.'
    },
    {
      q: 'Pourquoi charge-t-on le R407C en phase liquide ?',
      options: [
        'Le liquide sort plus froid de la bouteille que la vapeur',
        'Le liquide permet de se passer de balance pendant la charge',
        'Le liquide protège le compresseur contre les coups de liquide',
        'Le liquide garde la composition du mélange, pas la vapeur'
      ],
      answer: 3,
      correction: 'Le composant le plus volatil s\'évapore d\'abord. Prélever de la vapeur modifierait la composition dans la machine et dans la bouteille. Le liquide, lui, ne doit jamais entrer directement dans un compresseur.'
    },
    {
      q: 'Le manomètre haute pression indique 10,6 bar. Quelle pression faut-il chercher dans une table donnée en pression absolue ?',
      options: ['11,6 bar', '9,6 bar', '10,6 bar', '106 bar'],
      answer: 0,
      correction: 'Le manomètre mesure l\'écart avec la pression atmosphérique. On ajoute environ 1 bar. Lire 10,6 bar dans la table donnerait une température de condensation trop basse, donc un sous-refroidissement faux.'
    },
    {
      q: 'Pourquoi ne remplit-on jamais complètement une bouteille de récupération avec du liquide ?',
      options: [
        'Parce que le fluide perd ses propriétés quand il est trop serré',
        'Parce que la balance ne mesure pas une bouteille pleine',
        'Parce que le liquide se dilate et pourrait faire éclater la bouteille',
        'Parce que la station de récupération a besoin d\'air dans la bouteille'
      ],
      answer: 2,
      correction: 'Si la température monte, le liquide se dilate. Sans volume libre, la pression augmente très vite et la bouteille peut se rompre. On surveille donc la masse pendant le transfert. L\'air, lui, n\'a rien à faire dans la bouteille.'
    },
    {
      q: 'Un technicien veut utiliser le compresseur de la machine pour tirer le circuit au vide. Pourquoi est-ce à éviter ?',
      options: [
        'Il ne retire que l\'eau et laisse tout l\'air dans le circuit',
        'Il n\'atteint pas le vide demandé et peut être détruit',
        'Il fait monter la température de l\'eau à plus de 100 °C',
        'Il vide le circuit trop vite et abîme les brasures neuves'
      ],
      answer: 1,
      correction: 'Un compresseur frigorifique est refroidi et lubrifié grâce au fluide qui le traverse. Sous vide, son moteur peut être détruit. Le vide se fait avec une pompe à vide, compresseur à l\'arrêt.'
    }
  ],

  exercices: [
    {
      titre: 'Calculer la charge totale',
      source: null,
      generate() {
        const c = pick([
          { t: 'un climatiseur bi-bloc dans un cabinet dentaire', f: 'R32', u: [80, 130], L0: [5, 7], d: [4, 12], g: [15, 25] },
          { t: 'une pompe à chaleur dans une petite école', f: 'R410A', u: [350, 650], L0: [10, 15], d: [6, 25], g: [45, 60] },
          { t: 'un groupe pour la cave d\'un caviste', f: 'R134a', u: [150, 260], L0: [8, 10], d: [5, 15], g: [30, 45] }
        ]);
        const u = rand(c.u[0], c.u[1]) / 100, L0 = rand(c.L0[0], c.L0[1]);
        const L = L0 + rand(c.d[0], c.d[1]), g = 5 * rand(c.g[0] / 5, c.g[1] / 5);
        const sup = (L - L0) * g;
        const m = parseFloat((u + sup / 1000).toFixed(2));
        return {
          statement: `Sofia installe ${c.t}. La machine est livrée avec ${nb(u, 2)} kg de ${c.f}, une charge prévue pour ${L0} m de liaison entre les deux unités. Sur ce chantier, la liaison mesure ${L} m.<br/><br/>La notice demande d'ajouter ${g} g de fluide par mètre au-delà de ${L0} m. Sofia doit inscrire la charge totale sur l'étiquette.<br/><br/><strong>Quelle est la charge totale de la machine, en kg, arrondie au centième ?</strong>`,
          answer: m, tolerance: 0.012, unit: 'kg',
          pieges: [u + L * g / 1000, sup / 1000, u + sup / 100],
          hint: 'Seuls les mètres en plus demandent un complément. Convertis les grammes en kilogrammes avant d\'additionner.',
          solution: [
            `Longueur supplémentaire :$$${L} - ${L0} = ${L - L0}\\ \\text{m}$$`,
            `Complément de charge :$$${L - L0} \\times ${g} = ${sup}\\ \\text{g} = ${fr(sup / 1000, 3)}\\ \\text{kg}$$`,
            `Charge totale :$$m = ${fr(u, 2)} + ${fr(sup / 1000, 3)} = ${fr(m, 2)}\\ \\text{kg}$$`
          ]
        };
      }
    },
    {
      titre: 'Sous-refroidissement à partir du manomètre',
      source: null,
      generate() {
        // Pressions de saturation absolues (bar) de 36 à 50 °C, par pas de 2 °C
        const c = pick([
          { t: 'la vitrine réfrigérée d\'un fleuriste', f: 'R134a', p: [9.1, 9.6, 10.2, 10.7, 11.3, 11.9, 12.5, 13.2] },
          { t: 'le climatiseur d\'une salle de réunion', f: 'R32', p: [22.5, 23.6, 24.8, 26, 27.3, 28.6, 30, 31.4] },
          { t: 'la pompe à chaleur d\'un pavillon', f: 'R290', p: [12.5, 13.1, 13.7, 14.3, 15, 15.7, 16.4, 17.1] }
        ]);
        const i = rand(2, 6);
        const tk = 36 + 2 * i, plue = parseFloat((c.p[i] - 1).toFixed(1));
        const sr = randFloat(3, 8, 1);
        const tl = parseFloat((tk - sr).toFixed(1));
        const lignes = [-2, -1, 0, 1].map(k => `<tr><td>${36 + 2 * (i + k)}</td><td>${nb(c.p[i + k], 1)}</td></tr>`).join('');
        const faux = tk - 2 / (c.p[i] - c.p[i - 1]);
        return {
          statement: `Ilan contrôle ${c.t}, en marche stable. Le manomètre haute pression indique ${nb(plue, 1)} bar. Le tube de liquide, à la sortie du condenseur, est à ${nb(tl, 1)} °C. La pression atmosphérique vaut 1 bar.<br/><br/>Extrait de la table de saturation du ${c.f} :<br/><br/><table><tr><th>Température (°C)</th><th>Pression absolue (bar)</th></tr>${lignes}</table><br/><strong>Quel est le sous-refroidissement, en °C, arrondi au dixième ?</strong>`,
          answer: sr, tolerance: 0.3, unit: '°C',
          pieges: [faux - tl, tl - tk],
          hint: 'Le manomètre et la table n\'utilisent pas la même référence de pression. Convertis avant de lire la température de condensation.',
          solution: [
            `Pression absolue :$$${fr(plue, 1)} + 1 = ${fr(c.p[i], 1)}\\ \\text{bar}$$`,
            `La table donne la température de condensation :$$\\theta_{\\text{k}} = ${tk}\\ \\text{°C}$$`,
            `Sous-refroidissement :$$\\begin{aligned} \\Delta\\theta_{\\text{sr}} &= \\theta_{\\text{k}} - \\theta_{\\text{liq}} \\\\[4pt] \\Delta\\theta_{\\text{sr}} &= ${tk} - ${fr(tl, 1)} \\\\[4pt] \\Delta\\theta_{\\text{sr}} &= ${fr(sr, 1)}\\ \\text{°C} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Place restante dans une bouteille de récupération',
      source: null,
      generate() {
        const c = pick([
          { t: 'la climatisation d\'une banque', f: 'R410A', r: 1.06, V: [12, 27] },
          { t: 'le groupe froid d\'une cantine', f: 'R134a', r: 1.21, V: [27, 61] },
          { t: 'les climatiseurs d\'un hôtel', f: 'R32', r: 0.96, V: [12, 27] }
        ]);
        const V = pick(c.V);
        const max = parseFloat((0.8 * c.r * V).toFixed(1));
        const m0 = parseFloat((max * randFloat(0.15, 0.6, 2)).toFixed(1));
        const reste = parseFloat((max - m0).toFixed(1));
        return {
          statement: `Avant de démonter ${c.t}, Eva doit récupérer le ${c.f}. Sa bouteille de récupération a un volume de ${V} L et contient déjà ${nb(m0, 1)} kg du même fluide.<br/><br/>À la température du local, 1 L de ${c.f} liquide a une masse de ${nb(c.r, 2)} kg. La consigne de l'entreprise limite le liquide à 80 % du volume de la bouteille.<br/><br/><strong>Quelle masse de fluide Eva peut-elle encore ajouter, en kg, arrondie au dixième ?</strong>`,
          answer: reste, tolerance: 0.12, unit: 'kg',
          pieges: [max, c.r * V - m0, 0.8 * V - m0].filter(x => Math.abs(x - reste) > 0.15),
          hint: 'Calcule d\'abord la masse maximale admise, avec 80 % du volume. Retire ensuite ce que la bouteille contient déjà.',
          solution: [
            `Masse maximale dans la bouteille :$$\\begin{aligned} m_{\\text{max}} &= 0{,}8 \\times \\rho \\times V \\\\[4pt] m_{\\text{max}} &= 0{,}8 \\times ${fr(c.r, 2)} \\times ${V} \\\\[4pt] m_{\\text{max}} &= ${fr(max, 1)}\\ \\text{kg} \\end{aligned}$$`,
            `Masse encore admise :$$${fr(max, 1)} - ${fr(m0, 1)} = ${fr(reste, 1)}\\ \\text{kg}$$`,
            `Si la machine en contient davantage, il faut une seconde bouteille.`
          ]
        };
      }
    },
    {
      titre: 'Des pressions relevées sur une pompe à chaleur',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'Pendant une visite d\'hiver, un technicien contrôle une pompe à chaleur eau/eau au R410A. Ses manomètres indiquent 7,5 bar à l\'aspiration et 27 bar au refoulement. La pression atmosphérique vaut 1 bar.<br/><br/>L\'évaporateur doit refroidir de l\'eau de 13 °C à 9 °C. Le condenseur doit chauffer de l\'eau de 35 °C à 40,7 °C.<br/><br/><table><tr><th>R410A : température (°C)</th><td>−2</td><td>2</td><td>44</td><td>46</td></tr><tr><th>Pression absolue (bar)</th><td>7,5</td><td>8,5</td><td>26,7</td><td>28,0</td></tr></table><br/><strong>1. Détermine les températures d\'évaporation et de condensation.<br/>2. Ces températures permettent-elles les échanges demandés ?<br/>3. Qu\'aurait conclu un technicien qui oublie la pression atmosphérique ?</strong>',
      correction: [
        '<strong>1.</strong> Pressions absolues :$$\\begin{aligned} 7{,}5 + 1 &= 8{,}5\\ \\text{bar} \\\\[4pt] 27 + 1 &= 28\\ \\text{bar} \\end{aligned}$$La table donne une évaporation à 2 °C et une condensation à 46 °C.',
        '<strong>2.</strong> À l\'évaporateur, le fluide à 2 °C est plus froid que l\'eau, même à sa sortie à 9 °C : il peut la refroidir.<br/><br/>Au condenseur, le fluide à 46 °C est plus chaud que l\'eau, même à sa sortie à 40,7 °C : il peut la chauffer. Les pressions sont compatibles avec les besoins.',
        '<strong>3.</strong> Il aurait lu une évaporation à −2 °C et une condensation proche de 44 °C. Il aurait pu craindre à tort le gel de l\'eau dans l\'évaporateur, et calculer une surchauffe trop forte de 4 °C.'
      ]
    },
    {
      titre: 'Trois machines, trois diagnostics',
      type: 'libre',
      source: null,
      enonce: 'Un technicien contrôle trois climatiseurs identiques, dans le même bâtiment. La notice demande une surchauffe de 5 à 8 °C et un sous-refroidissement de 4 à 7 °C. L\'air est propre et passe bien dans les échangeurs.<br/><br/><table><tr><th>Machine</th><th>BP</th><th>HP</th><th>Surchauffe</th><th>Sous-refr.</th></tr><tr><td>1</td><td>basse</td><td>basse</td><td>17 °C</td><td>1 °C</td></tr><tr><td>2</td><td>normale</td><td>élevée</td><td>6 °C</td><td>13 °C</td></tr><tr><td>3</td><td>basse</td><td>normale</td><td>19 °C</td><td>8 °C</td></tr></table><br/><strong>1. Propose la cause la plus probable pour les machines 1 et 3.<br/>2. Donne deux causes possibles pour la machine 2 et un moyen de les distinguer.<br/>3. Quelle machine ne faut-il surtout pas compléter en fluide sans autre vérification ?</strong>',
      correction: [
        '<strong>1.</strong> Machine 1 : surchauffe forte et sous-refroidissement presque nul, il manque du fluide. On cherche la fuite, on la répare, puis on refait la charge.<br/><br/>Machine 3 : la surchauffe est forte, mais le liquide est présent au condenseur. Il est retenu par un étranglement : filtre bouché ou détendeur trop fermé.',
        '<strong>2.</strong> Un excès de fluide, ou de l\'air dans le circuit. Dans les deux cas, la haute pression est élevée et le sous-refroidissement calculé est fort.<br/><br/>Pour les distinguer : arrêter la machine et attendre que tout soit à la température ambiante. Avec du fluide seul, la pression correspond à cette température dans la table. Si elle est nettement plus élevée, il y a de l\'air. Il faut alors récupérer le fluide, tirer au vide et recharger.',
        '<strong>3.</strong> La machine 3. Sa surchauffe forte peut tromper, mais elle ne manque pas de fluide. La machine 2 ne doit pas non plus être complétée : elle en a déjà trop, ou elle contient de l\'air.'
      ]
    },
    {
      titre: 'Lire une remontée de pression',
      type: 'libre',
      source: null,
      enonce: 'Trois circuits neufs ont été tirés au vide jusqu\'à 0,5 mbar, dans un local à 20 °C. La pompe est ensuite isolée. Voici les pressions absolues relevées au vacuomètre, en mbar :<br/><br/><table><tr><th>Circuit</th><th>Départ</th><th>10 min</th><th>20 min</th><th>30 min</th></tr><tr><td>A</td><td>0,5</td><td>14</td><td>21</td><td>22</td></tr><tr><td>B</td><td>0,5</td><td>0,6</td><td>0,6</td><td>0,6</td></tr><tr><td>C</td><td>0,5</td><td>25</td><td>50</td><td>75</td></tr></table><br/>À 20 °C, la pression de saturation de l\'eau est de 23 mbar.<br/><br/><strong>1. Interprète chaque relevé.<br/>2. Que faut-il faire sur chaque circuit ?<br/>3. Pourquoi un manomètre classique n\'aurait-il rien montré sur le circuit A ?</strong>',
      correction: [
        '<strong>1.</strong> Circuit A : la pression monte puis se stabilise près de 23 mbar, il reste de l\'eau. Circuit B : la pression est stable, le circuit est étanche et sec. Circuit C : la pression monte régulièrement et dépasse 23 mbar, de l\'air entre par une fuite.',
        '<strong>2.</strong> A : reprendre le tirage au vide, plus longtemps. On peut aussi casser le vide avec de l\'azote sec, qui entraîne l\'humidité, puis tirer de nouveau. B : charger. C : remettre le circuit sous azote, trouver et réparer la fuite, puis recommencer.',
        '<strong>3.</strong> Une remontée de 21,5 mbar ne représente que 0,0215 bar. Elle est trop petite pour être lue sur un manomètre gradué en dixièmes de bar.'
      ]
    }
  ],

  probleme: {
    context: 'Le groupe d\'une chambre froide au R134a (GWP 1 430) manque de puissance. Sa charge nominale est de 7,0 kg. Tu récupères tout le fluide avant de remplacer le détendeur : la balance indique 5,6 kg. Une fuite est trouvée et réparée sur un raccord.<br/><br/>Pendant les travaux, la liaison est allongée de 6 m. La notice demande 60 g de fluide par mètre ajouté. Elle demande aussi une surchauffe de 5 à 8 °C et un sous-refroidissement de 4 à 7 °C.<br/><br/><table><tr><th>R134a : température (°C)</th><td>−10</td><td>0</td><td>40</td><td>45</td></tr><tr><th>Pression absolue (bar)</th><td>2,0</td><td>2,9</td><td>10,2</td><td>11,6</td></tr></table><br/>La pression atmosphérique vaut 1 bar.',
    tasks: [
      'Calculer la masse de fluide perdue, en kg, en % de la charge nominale et en tonnes équivalent CO₂.',
      'Citer, dans l\'ordre, les opérations à faire entre la réparation et l\'introduction du fluide.',
      'Calculer la nouvelle charge.',
      'Le fluide récupéré peut-il être remis tel quel dans la machine ?',
      'Après la remise en marche, les manomètres indiquent 1,0 bar et 10,6 bar. Le tube d\'aspiration est à −3 °C et le tube de liquide à 40,5 °C. La charge est-elle correcte ?'
    ],
    solutions: [
      'Masse perdue :$$7{,}0 - 5{,}6 = 1{,}4\\ \\text{kg}$$En pourcentage :$$\\dfrac{1{,}4}{7{,}0} \\times 100 = 20\\ \\%$$Effet de serre :$$\\dfrac{1{,}4 \\times 1430}{1000} = 2{,}0\\ \\text{t éq. CO₂}$$',
      'Mettre le circuit sous azote sec et contrôler l\'étanchéité, évacuer l\'azote, tirer au vide jusqu\'à la pression demandée, isoler la pompe et vérifier que la pression reste stable. On peut alors charger.',
      'Complément pour 6 m, puis charge totale :$$\\begin{aligned} 6 \\times 0{,}060 &= 0{,}36\\ \\text{kg} \\\\[4pt] m &= 7{,}0 + 0{,}36 = 7{,}36\\ \\text{kg} \\end{aligned}$$',
      'Non. Le règlement européen exige que le gaz fluoré récupéré soit recyclé ou régénéré avant de recharger une machine. Le recyclage est un nettoyage de base, la régénération redonne au fluide des caractéristiques proches du neuf. À défaut, on charge du fluide neuf, ici du R134a dont le GWP est inférieur à 2 500, et on envoie le fluide récupéré au traitement.',
      'Pressions absolues : 2,0 bar et 11,6 bar. La table donne −10 °C à l\'évaporation et 45 °C à la condensation.$$\\begin{aligned} \\Delta\\theta_{\\text{sc}} &= -3 - (-10) = 7\\ \\text{°C} \\\\[4pt] \\Delta\\theta_{\\text{sr}} &= 45 - 40{,}5 = 4{,}5\\ \\text{°C} \\end{aligned}$$Les deux valeurs sont dans les plages de la notice : la charge est correcte. On note la masse chargée et les relevés sur la fiche d\'intervention, et on corrige l\'étiquette.'
    ],
    finalAnswer: 'La machine avait perdu 20 % de sa charge. Après réparation, essai à l\'azote et tirage au vide, on charge 7,36 kg. La surchauffe de 7 °C et le sous-refroidissement de 4,5 °C confirment une charge correcte.'
  }
});
