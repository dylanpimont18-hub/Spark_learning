/* =========================================================
   Spark Learning – data/bts/bts-loi-exponentielle.js
   Maths : loi exponentielle et fiabilité
   ========================================================= */

window.MODULES.push({
  id: 'bts-loi-exponentielle',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Loi exponentielle et fiabilité',
  subtitle: 'Durée de vie, temps moyen avant panne, maintenance préventive',
  keywords: ['Loi exponentielle', 'Fiabilité', 'MTBF', 'Taux de défaillance', 'Durée de vie', 'Maintenance préventive'],

  cours: {
    intro: 'Le circulateur d\'un hôtel tourne jour et nuit. Sa documentation annonce un temps moyen de fonctionnement avant panne de 50 000 h, soit presque six ans.<br/><br/>Peut-on le laisser en place six ans sans risque ? Et quand prévoir son remplacement ? La loi exponentielle permet de chiffrer ce risque.',
    principe: 'La durée de fonctionnement $T$ avant une panne est une variable <strong>continue</strong> : elle peut prendre toute valeur positive. On calcule donc la probabilité d\'un intervalle de temps, jamais celle d\'un instant exact, qui est nulle.<br/><br/><strong>L\'hypothèse.</strong> La loi exponentielle suppose un taux de défaillance constant : l\'appareil ne s\'use pas, il tombe en panne par hasard. C\'est un bon modèle pour l\'électronique et pour la période qui suit le rodage, avant l\'usure.<br/><br/><strong>La fiabilité.</strong> La probabilité que l\'appareil fonctionne encore à l\'instant $t$ se note $R(t)$. Elle part de 1 et décroît selon une exponentielle.<br/><br/><strong>Probabilité et aire.</strong> La densité de cette loi est $f(t) = \\lambda\\,\\mathrm{e}^{-\\lambda t}$. La probabilité d\'une panne entre deux dates est l\'aire sous cette courbe entre ces deux dates.',
    diagram: {
      title: 'Fiabilité en fonction du temps',
      svg: `
        <svg viewBox="0 0 360 250" role="img" aria-labelledby="le-t le-d">
          <title id="le-t">Courbe de fiabilité d\'une loi exponentielle</title>
          <desc id="le-d">En abscisse le temps, en ordonnée la probabilité de fonctionner encore. La courbe part de 1 et décroît. Elle vaut 0,90 après un dixième du MTBF, 0,50 après 0,69 fois le MTBF et 0,37 au MTBF.</desc>
          <path class="axe" d="M46 14V206H350M42 40H46"/>
          <path class="pointille" d="M46 123H115.300V206M46 144.900H146V206"/>
          <path class="trait" d="M46 40L51 48.1L56 55.8L61 63.1L66 70.1L71 76.7L76 83L81 89L86 94.7L91 100.2L96 105.3L101 110.2L106 114.9L111 119.3L116 123.6L121 127.6L126 131.4L131 135L136 138.5L141 141.8L146 144.9L151 147.9L156 150.7L161 153.4L166 156L171 158.4L176 160.8L181 163L186 165.1L191 167.1L196 169L201 170.8L206 172.5L211 174.1L216 175.7L221 177.2L226 178.6L231 179.9L236 181.2L241 182.4L246 183.5L251 184.6L256 185.7L261 186.7L266 187.6L271 188.5L276 189.4L281 190.2L286 190.9L291 191.7L296 192.4L301 193L306 193.7L311 194.3L316 194.8L321 195.4L326 195.9L331 196.4L336 196.9L341 197.3L346 197.7"/>
          <circle class="point" cx="115.300" cy="123" r="4.500"/>
          <circle class="point" cx="146" cy="144.900" r="4.500"/>
          <text class="texte" x="38" y="44" font-size="13" text-anchor="end">1</text>
          <text class="texte" x="38" y="127" font-size="13" text-anchor="end">0,50</text>
          <text class="texte" x="38" y="149" font-size="13" text-anchor="end">0,37</text>
          <text class="texte" x="126" y="116" font-size="13">50 % encore en marche</text>
          <text class="accent" x="158" y="143" font-size="13">37 % au MTBF</text>
          <text class="texte" x="150" y="223" font-size="13" text-anchor="middle">MTBF</text>
          <text class="texte" x="246" y="223" font-size="13" text-anchor="middle">2 MTBF</text>
          <path class="axe" d="M246 206V210M146 206V210"/>
          <text class="texte-doux" x="54" y="22" font-size="13">Fiabilité R(t)</text>
          <text class="texte-doux" x="350" y="243" font-size="13" text-anchor="end">Temps t</text>
        </svg>`,
      caption: 'La moitié des appareils est déjà en panne à 0,69 fois le MTBF ; seuls 37 % fonctionnent encore quand le MTBF est atteint.'
    },
    definitions: [
      { term: 'Taux de défaillance $\\lambda$', def: 'Paramètre de la loi exponentielle. Il donne le nombre moyen de pannes par unité de temps de fonctionnement, en $\\text{h}^{-1}$ ou par an.' },
      { term: 'MTBF', def: 'Temps moyen de bon fonctionnement. Avec la loi exponentielle, c\'est l\'espérance de $T$ : l\'inverse du taux de défaillance.' },
      { term: 'Fiabilité $R(t)$', def: 'Probabilité que l\'appareil fonctionne sans panne jusqu\'à l\'instant $t$ : $R(t) = P(T > t)$.' },
      { term: 'Probabilité de défaillance $F(t)$', def: 'Probabilité que la panne arrive avant l\'instant $t$ : $F(t) = P(T \\leq t) = 1 - R(t)$.' },
      { term: 'Absence de mémoire', def: 'Un appareil encore en marche après des années a la même probabilité de tenir un an de plus qu\'un appareil neuf. C\'est la conséquence d\'un taux constant.' },
      { term: 'Composants en série', def: 'Installation qui s\'arrête dès qu\'un composant tombe en panne. Si les pannes sont indépendantes, sa fiabilité est le produit des fiabilités.' }
    ],
    formulas: [
      { tex: 'R(t) = P(T > t) = \\mathrm{e}^{-\\lambda t}', legende: '$T$ : durée de fonctionnement avant panne<br/>$t$ : durée étudiée<br/>$\\lambda$ : taux de défaillance, dans l\'unité inverse de $t$' },
      { tex: 'P(T \\leq t) = 1 - \\mathrm{e}^{-\\lambda t}', legende: 'Probabilité d\'une panne avant l\'instant $t$' },
      { tex: 'P(a \\leq T \\leq b) = \\mathrm{e}^{-\\lambda a} - \\mathrm{e}^{-\\lambda b}', legende: 'Probabilité que la panne arrive entre les instants $a$ et $b$' },
      { tex: '\\text{MTBF} = E(T) = \\dfrac{1}{\\lambda}', legende: 'Durée moyenne avant panne ; l\'écart-type de $T$ a la même valeur' },
      { tex: 't = -\\dfrac{\\ln(R)}{\\lambda} = -\\text{MTBF} \\times \\ln(R)', legende: 'Durée au bout de laquelle la fiabilité vaut $R$ (nombre entre 0 et 1)' }
    ],
    method: {
      title: 'Traiter une question de fiabilité',
      steps: [
        'Calculer le taux de défaillance avec le MTBF : $\\lambda = \\dfrac{1}{\\text{MTBF}}$.',
        'Convertir la durée étudiée dans la même unité. Un appareil qui tourne toute l\'année fonctionne 8 760 h ; sinon, compter les seules heures de marche.',
        'Traduire la question : « encore en marche » donne $\\mathrm{e}^{-\\lambda t}$, « en panne avant » donne $1 - \\mathrm{e}^{-\\lambda t}$, « entre deux dates » donne une différence.',
        'Si l\'inconnue est la durée, isoler l\'exponentielle, puis appliquer le logarithme népérien.',
        'Contrôler : une fiabilité est entre 0 et 1, et elle diminue avec le temps.'
      ]
    },
    example: {
      statement: 'Un circulateur tourne en continu. Sa durée de fonctionnement avant panne suit une loi exponentielle de MTBF 50 000 h.<br/><br/>Calculer la probabilité qu\'il fonctionne encore après un an, puis la durée au bout de laquelle sa fiabilité tombe à 0,90.',
      steps: [
        'Taux de défaillance :$$\\lambda = \\dfrac{1}{50\\,000} = 2 \\times 10^{-5}\\ \\text{h}^{-1}$$',
        'Fiabilité après un an, soit 8 760 h :$$\\begin{aligned} R(8760) &= \\mathrm{e}^{-2 \\times 10^{-5} \\times 8760} \\\\[4pt] R(8760) &= \\mathrm{e}^{-0{,}1752} \\\\[4pt] R(8760) &= 0{,}839 \\end{aligned}$$',
        'Durée pour une fiabilité de 0,90 :$$\\begin{aligned} \\mathrm{e}^{-\\lambda t} &= 0{,}90 \\\\[4pt] -\\lambda t &= \\ln(0{,}90) \\\\[4pt] t &= \\dfrac{0{,}10536}{2 \\times 10^{-5}} \\\\[8pt] t &\\approx 5\\,270\\ \\text{h} \\end{aligned}$$'
      ],
      answer: 'Le circulateur a 84 % de chances de passer l\'année sans panne. Sa fiabilité tombe à 90 % au bout d\'environ 5 270 h, soit un peu plus de 7 mois.'
    },
    piege: '<strong>Prendre le MTBF pour une durée garantie.</strong> Un MTBF de 50 000 h ne signifie pas que l\'appareil tient 50 000 h.<br/><br/>À cette date, la fiabilité vaut $\\mathrm{e}^{-1} \\approx 0{,}37$ : 63 appareils sur 100 sont déjà tombés en panne. Le MTBF est une moyenne, tirée vers le haut par les quelques appareils qui durent très longtemps.',
    recap: [
      'La loi exponentielle décrit la durée avant panne d\'un appareil dont le taux de défaillance est constant.',
      'La fiabilité vaut $R(t) = \\mathrm{e}^{-\\lambda t}$ ; la probabilité d\'une panne avant $t$ vaut $1 - \\mathrm{e}^{-\\lambda t}$.',
      'Le MTBF est l\'inverse de $\\lambda$ ; seuls 37 % des appareils l\'atteignent.',
      'La loi est sans mémoire : elle ne convient ni au rodage ni à l\'usure.',
      'Pour fixer une date de maintenance, on choisit la fiabilité voulue et on calcule $t = -\\text{MTBF} \\times \\ln(R)$.'
    ]
  },

  quiz: [
    {
      q: 'Le taux de défaillance d\'un régulateur est de $4 \\times 10^{-5}\\ \\text{h}^{-1}$. Quel est son MTBF ?',
      options: ['4 000 h', '25 000 h', '40 000 h', '250 000 h'],
      answer: 1,
      correction: 'Le MTBF est l\'inverse du taux :$$\\dfrac{1}{4 \\times 10^{-5}} = 25\\,000\\ \\text{h}$$La valeur 40 000 h reprend le chiffre 4 sans calculer l\'inverse.'
    },
    {
      q: 'La durée de vie d\'une carte électronique suit une loi exponentielle. Quelle est la probabilité que la carte fonctionne encore à la date de son MTBF ?',
      options: ['0,90', '0,63', '0,50', '0,37'],
      answer: 3,
      correction: 'À $t = \\dfrac{1}{\\lambda}$, la fiabilité vaut $\\mathrm{e}^{-1} = 0{,}37$. La valeur 0,63 est la probabilité d\'être déjà en panne. La loi n\'est pas symétrique : la moyenne ne partage pas les appareils en deux moitiés.'
    },
    {
      q: 'La variable $T$ suit la loi exponentielle de paramètre $\\lambda$. Quelle expression donne la probabilité d\'une panne avant l\'instant $t$ ?',
      options: ['$1 - \\mathrm{e}^{-\\lambda t}$', '$\\mathrm{e}^{-\\lambda t}$', '$\\lambda\\,\\mathrm{e}^{-\\lambda t}$', '$1 - \\lambda\\,\\mathrm{e}^{-\\lambda t}$'],
      answer: 0,
      correction: 'La probabilité vaut 0 au départ et tend vers 1 : seule $1 - \\mathrm{e}^{-\\lambda t}$ se comporte ainsi. $\\mathrm{e}^{-\\lambda t}$ est la fiabilité et $\\lambda\\,\\mathrm{e}^{-\\lambda t}$ est la densité.'
    },
    {
      q: 'Un automate suit une loi exponentielle. Il fonctionne depuis 4 ans sans panne. Comment sa probabilité de tenir encore un an se compare-t-elle à celle d\'un automate neuf ?',
      options: [
        'Elle est plus faible, car il a déjà beaucoup servi',
        'Elle est plus forte, car il a prouvé sa solidité',
        'Elle est identique, car la loi est sans mémoire',
        'Elle est quatre fois plus faible, car il a quatre ans'
      ],
      answer: 2,
      correction: 'Avec un taux de défaillance constant, l\'âge ne compte pas. L\'idée d\'un appareil « fatigué » correspond à l\'usure, que la loi exponentielle ne décrit pas.'
    },
    {
      q: 'Le taux de défaillance d\'un ventilateur est de $10^{-4}\\ \\text{h}^{-1}$. Quelle est la probabilité qu\'il tombe en panne entre 1 000 h et 3 000 h ?',
      options: ['0,819', '0,164', '0,181', '0,200'],
      answer: 1,
      correction: 'On fait la différence des fiabilités :$$\\mathrm{e}^{-0{,}1} - \\mathrm{e}^{-0{,}3} = 0{,}905 - 0{,}741 = 0{,}164$$La valeur 0,181 est la probabilité d\'une panne pendant les 2 000 premières heures, pas entre ces deux dates.'
    },
    {
      q: 'Une vanne motorisée a en moyenne 0,1 panne par an. Quelle est la probabilité qu\'elle passe 5 ans sans panne ?',
      options: ['0,39', '0,50', '0,61', '0,90'],
      answer: 2,
      correction: 'Le taux est en « par an » et la durée en années : $R(5) = \\mathrm{e}^{-0{,}1 \\times 5} = 0{,}61$. La valeur 0,39 est la probabilité d\'avoir une panne ; 0,50 vient de $1 - 0{,}1 \\times 5$, qui n\'est pas la bonne formule.'
    },
    {
      q: 'Pour quel composant la loi exponentielle est-elle le moins adaptée ?',
      options: [
        'Une courroie de ventilateur, qui s\'use en frottant',
        'Une carte électronique, qui tombe en panne au hasard',
        'Un relais statique, sans pièce en mouvement',
        'Un capteur électronique, après sa période de rodage'
      ],
      answer: 0,
      correction: 'La loi exponentielle suppose un taux de défaillance constant. Celui d\'une courroie augmente avec l\'usure : plus elle a servi, plus la rupture est probable.'
    },
    {
      q: 'Un brûleur a un taux de défaillance de $5 \\times 10^{-5}$ par heure de marche. Il fonctionne 8 h par jour, 250 jours par an. Quelle est sa fiabilité sur un an ?',
      options: ['0,095', '0,645', '0,741', '0,905'],
      answer: 3,
      correction: 'Le brûleur marche $8 \\times 250 = 2000$ h par an, donc $R = \\mathrm{e}^{-0{,}1} = 0{,}905$. Prendre 8 760 h donne 0,645 : c\'est la fiabilité d\'un appareil qui tournerait sans arrêt.'
    },
    {
      q: 'La durée de vie d\'un circulateur suit une loi exponentielle. À quelle date la moitié des circulateurs d\'un grand parc est-elle en panne ?',
      options: [
        'À 0,37 fois le MTBF',
        'À 0,69 fois le MTBF',
        'Exactement au MTBF',
        'À 1,44 fois le MTBF'
      ],
      answer: 1,
      correction: 'On résout $\\mathrm{e}^{-\\lambda t} = 0{,}5$ :$$t = \\ln(2) \\times \\text{MTBF} \\approx 0{,}69 \\times \\text{MTBF}$$La moitié des appareils est donc en panne avant la durée moyenne. La valeur 0,37 est la fiabilité au MTBF, pas une date.'
    },
    {
      q: 'Une installation s\'arrête si l\'un de ses deux composants tombe en panne. Leurs fiabilités sur un an sont 0,90 et 0,80, et les pannes sont indépendantes. Quelle est la fiabilité de l\'installation ?',
      options: ['0,72', '0,80', '0,85', '0,98'],
      answer: 0,
      correction: 'Il faut que les deux composants fonctionnent : $0{,}90 \\times 0{,}80 = 0{,}72$. L\'ensemble est moins fiable que son composant le plus faible. La valeur 0,98 correspond à deux appareils dont un seul suffit.'
    }
  ],

  exercices: [
    {
      titre: 'MTBF d\'un parc d\'appareils',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Un bailleur équipe ses immeubles de circulateurs identiques, qui tournent toute l\'année', o: 'circulateurs', h: 8760, n: [30, 90], k: [4, 12] },
          { t: 'Une chaîne de magasins utilise les mêmes ventilateurs de rideau d\'air, en marche 3 000 h par an', o: 'ventilateurs', h: 3000, n: [40, 120], k: [5, 14] },
          { t: 'Un exploitant de chaufferies suit des brûleurs identiques, en marche 2 000 h par an', o: 'brûleurs', h: 2000, n: [25, 60], k: [3, 9] }
        ]);
        const n = rand(cas.n[0], cas.n[1]), k = rand(cas.k[0], cas.k[1]);
        const tot = n * cas.h, ans = Math.round(tot / k);
        return {
          statement: `${cas.t}. L\'an dernier, sur ${n} ${cas.o} suivis, le service de maintenance a compté ${k} pannes. Chaque appareil en panne a été remplacé aussitôt : on néglige les temps d\'arrêt.<br/><br/>Le responsable veut estimer le temps moyen de bon fonctionnement, égal au temps de marche total divisé par le nombre de pannes.<br/><br/><strong>Quel est ce MTBF, en heures, arrondi à l\'unité ?</strong>`,
          answer: ans, tolerance: Math.max(1, 0.005 * ans), unit: 'h',
          pieges: [cas.h / k, tot, n * 8760 / k === tot / k ? cas.h : n * 8760 / k],
          hint: 'Additionne les heures de marche de tous les appareils, pas celles d\'un seul.',
          solution: [
            `Temps de marche total du parc :$$${n} \\times ${cas.h} = ${tot}\\ \\text{h}$$`,
            `Temps moyen de bon fonctionnement :$$\\begin{aligned} \\text{MTBF} &= \\dfrac{${tot}}{${k}} \\\\[8pt] \\text{MTBF} &= ${ans}\\ \\text{h} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Fiabilité après plusieurs années',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Dans une clinique, le circulateur de bouclage d\'eau chaude tourne sans arrêt, soit 8 760 h par an', h: 8760, m: [40, 80], a: [2, 5], o: 'le circulateur' },
          { t: 'Dans un collège, le ventilateur de la centrale d\'air fonctionne 2 500 h par an', h: 2500, m: [15, 30], a: [3, 7], o: 'le ventilateur' },
          { t: 'Dans une usine, la pompe du réseau d\'eau glacée fonctionne 4 000 h par an', h: 4000, m: [20, 40], a: [2, 6], o: 'la pompe' }
        ]);
        let m, a, t, x, ans, pieges;
        do {
          m = 1000 * rand(cas.m[0], cas.m[1]); a = rand(cas.a[0], cas.a[1]); t = cas.h * a;
          x = parseFloat((t / m).toFixed(4)); ans = parseFloat((100 * Math.exp(-x)).toFixed(1));
          pieges = [100 - ans, 100 * (1 - t / m), 100 * Math.exp(-cas.h / m)];
        } while (pieges.some(p => Math.abs(p - ans) < 1.5));
        return {
          statement: `${cas.t}. Le fabricant annonce un MTBF de ${nb(m)} h, et l\'on admet que la durée avant panne suit une loi exponentielle.<br/><br/>Le contrat de maintenance prévoit une révision au bout de ${a} ans seulement.<br/><br/><strong>Quelle est la probabilité que ${cas.o} fonctionne sans panne jusqu\'à cette révision ? Donne-la en pourcentage, arrondi au dixième.</strong>`,
          answer: ans, tolerance: 0.2, unit: '%', pieges,
          hint: `Calcule la durée de marche totale sur ${a} ans, puis divise-la par le MTBF : tu obtiens l\'exposant, au signe près.`,
          solution: [
            `Durée de marche avant la révision :$$t = ${a} \\times ${cas.h} = ${t}\\ \\text{h}$$`,
            `Exposant, avec $\\lambda = \\dfrac{1}{\\text{MTBF}}$ :$$\\lambda t = \\dfrac{${t}}{${m}} = ${fr(x, 4)}$$`,
            `Fiabilité :$$\\begin{aligned} R(t) &= \\mathrm{e}^{-\\lambda t} \\\\[4pt] R(${t}) &= \\mathrm{e}^{-${fr(x, 4)}} = ${fr(ans / 100, 3)} \\end{aligned}$$soit ${nb(ans, 1)} %.`
          ]
        };
      }
    },
    {
      titre: 'Fixer la date d\'une maintenance préventive',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Un frigoriste entretient les compresseurs d\'un entrepôt de surgelés', o: 'le compresseur', m: [25, 60] },
          { t: 'Un hôpital veut éviter toute coupure de ventilation dans ses salles d\'opération', o: 'le variateur du ventilateur', m: [40, 90] },
          { t: 'Une société de chauffage urbain programme les visites de ses sous-stations', o: 'la pompe', m: [20, 50] }
        ]);
        const m = 1000 * rand(cas.m[0], cas.m[1]), r = pick([75, 80, 85, 90]);
        const ln = parseFloat(Math.log(r / 100).toFixed(6));
        const ans = Math.round(-m * Math.log(r / 100));
        return {
          statement: `${cas.t}. La durée de marche avant panne suit une loi exponentielle, avec un MTBF de ${nb(m)} h.<br/><br/>Le client accepte que la fiabilité descende à ${r} %, mais pas plus bas. L\'entreprise doit donc remplacer ${cas.o} avant cette limite.<br/><br/><strong>Au bout de combien d\'heures de marche la fiabilité atteint-elle ${r} % ? Arrondis à l\'unité.</strong>`,
          answer: ans, tolerance: Math.max(2, 0.004 * ans), unit: 'h',
          pieges: [m * (1 - r / 100), m * r / 100, -m * Math.log(1 - r / 100), -m * Math.log10(r / 100)],
          hint: 'Écris que l\'exponentielle est égale à la fiabilité voulue, sous forme décimale, puis applique le logarithme népérien aux deux membres.',
          solution: [
            `On cherche $t$ tel que $R(t) = ${fr(r / 100, 2)}$ :$$\\mathrm{e}^{-\\frac{t}{${m}}} = ${fr(r / 100, 2)}$$`,
            `On applique le logarithme népérien :$$\\begin{aligned} -\\dfrac{t}{${m}} &= \\ln(${fr(r / 100, 2)}) \\\\[8pt] t &= -${m} \\times \\ln(${fr(r / 100, 2)}) \\\\[4pt] t &= ${m} \\times ${fr(-ln, 6)} \\\\[4pt] t &= ${ans}\\ \\text{h} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Panne pendant la garantie étendue',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Un fabricant de pompes à chaleur garantit ses cartes électroniques', o: 'une carte', m: [8, 16] },
          { t: 'Un fournisseur de régulateurs de chauffage garantit ses appareils', o: 'un régulateur', m: [6, 12] },
          { t: 'Un vendeur de climatiseurs garantit ses modules de puissance', o: 'un module', m: [5, 10] }
        ]);
        const m = rand(cas.m[0], cas.m[1]), a = pick([2, 3]), b = a + rand(2, 3);
        const ea = parseFloat(Math.exp(-a / m).toFixed(4)), eb = parseFloat(Math.exp(-b / m).toFixed(4));
        const ans = parseFloat((100 * (ea - eb)).toFixed(1));
        return {
          statement: `${cas.t} ${a} ans. Il propose aussi une extension payante, qui couvre la période de la fin de la ${a}ᵉ année à la fin de la ${b}ᵉ année. La durée avant panne suit une loi exponentielle de MTBF ${m} ans.<br/><br/>Pour fixer le prix de l\'extension, il a besoin de la part des appareils qui tomberont en panne pour la première fois pendant cette période.<br/><br/><strong>Quelle est la probabilité que la panne d\'${cas.o} arrive entre ${a} ans et ${b} ans ? Donne-la en pourcentage, arrondi au dixième.</strong>`,
          answer: ans, tolerance: 0.2, unit: '%',
          pieges: [100 * (1 - Math.exp(-(b - a) / m)), 100 * (1 - eb), 100 * (1 - ea), 100 * (b - a) / m].filter(p => Math.abs(p - ans) > 0.25),
          hint: `L\'appareil doit fonctionner encore à ${a} ans, mais plus à ${b} ans. Fais la différence de deux fiabilités.`,
          solution: [
            `Fiabilité aux deux dates, avec $\\lambda = \\dfrac{1}{${m}}$ par an :$$\\begin{aligned} R(${a}) &= \\mathrm{e}^{-\\frac{${a}}{${m}}} = ${fr(ea, 4)} \\\\[4pt] R(${b}) &= \\mathrm{e}^{-\\frac{${b}}{${m}}} = ${fr(eb, 4)} \\end{aligned}$$`,
            `Probabilité d\'une panne entre les deux :$$\\begin{aligned} P(${a} \\leq T \\leq ${b}) &= R(${a}) - R(${b}) \\\\[4pt] &= ${fr(ea, 4)} - ${fr(eb, 4)} \\\\[4pt] &= ${fr(ea - eb, 4)} \\end{aligned}$$soit ${nb(ans, 1)} %.`
          ]
        };
      }
    },
    {
      titre: 'Remplacer un appareil qui marche encore ?',
      type: 'libre',
      source: null,
      enonce: 'Une piscine municipale utilise un automate de régulation dont la durée avant panne suit une loi exponentielle de MTBF 10 ans. Il fonctionne depuis 6 ans sans panne. Un commercial propose de le remplacer par le même modèle, neuf : « À 6 ans, il est en fin de vie. Un neuf sera plus sûr. »<br/><br/><strong>1. Calcule la probabilité qu\'un automate neuf passe 2 ans sans panne.<br/>2. Calcule la probabilité que l\'automate en place passe encore 2 ans sans panne, sachant qu\'il a déjà tenu 6 ans.<br/>3. Que penser de l\'argument du commercial, dans ce modèle ?<br/>4. Quelle information faudrait-il vérifier avant de décider ?</strong>',
      correction: [
        '<strong>1.</strong> Avec $\\lambda = 0{,}1$ par an :$$R(2) = \\mathrm{e}^{-0{,}1 \\times 2} = \\mathrm{e}^{-0{,}2} = 0{,}819$$',
        '<strong>2.</strong> On cherche la probabilité de dépasser 8 ans, sachant que 6 ans sont passés :$$\\begin{aligned} P_{T>6}(T > 8) &= \\dfrac{P(T > 8)}{P(T > 6)} \\\\[8pt] P_{T>6}(T > 8) &= \\dfrac{\\mathrm{e}^{-0{,}8}}{\\mathrm{e}^{-0{,}6}} \\\\[8pt] P_{T>6}(T > 8) &= \\mathrm{e}^{-0{,}2} = 0{,}819 \\end{aligned}$$',
        '<strong>3.</strong> Les deux probabilités sont égales. Dans ce modèle, l\'automate de 6 ans est aussi sûr qu\'un neuf : le remplacement n\'apporte rien pour la fiabilité.',
        '<strong>4.</strong> Il faut vérifier que le taux de défaillance est vraiment constant. Si des composants vieillissent, par exemple des condensateurs ou une pile de sauvegarde, le risque augmente avec l\'âge et la loi exponentielle ne convient plus. La disponibilité des pièces de rechange compte aussi dans la décision.'
      ]
    }
  ],

  probleme: {
    context: 'La production d\'eau chaude d\'un hôtel s\'arrête si l\'un de ces trois composants tombe en panne : le circulateur (MTBF 40 000 h), le régulateur (MTBF 60 000 h) ou la vanne motorisée (MTBF 120 000 h). L\'installation fonctionne en continu, soit 8 760 h par an. Les durées avant panne suivent des lois exponentielles et les pannes sont indépendantes.<br/><br/>L\'hôtelier veut savoir s\'il doit investir dans un second circulateur.',
    tasks: [
      'Calculer la fiabilité de chaque composant sur un an, à 0,001 près.',
      'En déduire la fiabilité de l\'installation sur un an.',
      'Le taux de défaillance d\'un ensemble en série est la somme des taux. Calculer le MTBF de l\'installation et retrouver le résultat de la question 2.',
      'On installe un second circulateur identique, en marche en même temps que le premier ; un seul suffit. Calculer la probabilité qu\'au moins un des deux tienne l\'année.',
      'Calculer la nouvelle fiabilité de l\'installation et conclure pour l\'hôtelier.'
    ],
    solutions: [
      'Pour chaque composant, $R = \\mathrm{e}^{-\\frac{8760}{\\text{MTBF}}}$ :$$\\begin{aligned} R_{\\text{c}} &= \\mathrm{e}^{-0{,}219} = 0{,}803 \\\\[4pt] R_{\\text{r}} &= \\mathrm{e}^{-0{,}146} = 0{,}864 \\\\[4pt] R_{\\text{v}} &= \\mathrm{e}^{-0{,}073} = 0{,}930 \\end{aligned}$$',
      'Les trois composants doivent fonctionner. Les pannes sont indépendantes, donc on multiplie :$$R = 0{,}803 \\times 0{,}864 \\times 0{,}930 = 0{,}645$$',
      'Taux de l\'ensemble :$$\\begin{aligned} \\lambda &= \\dfrac{1}{40\\,000} + \\dfrac{1}{60\\,000} + \\dfrac{1}{120\\,000} \\\\[8pt] \\lambda &= \\dfrac{3 + 2 + 1}{120\\,000} = \\dfrac{1}{20\\,000} \\end{aligned}$$Le MTBF de l\'installation est donc de 20 000 h. Fiabilité sur un an :$$R = \\mathrm{e}^{-\\frac{8760}{20\\,000}} = \\mathrm{e}^{-0{,}438} = 0{,}645$$On retrouve bien le résultat précédent.',
      'Les deux circulateurs ne suffisent plus seulement s\'ils tombent tous les deux en panne :$$\\begin{aligned} R_{\\text{cc}} &= 1 - (1 - 0{,}803)^2 \\\\[4pt] R_{\\text{cc}} &= 1 - 0{,}197^2 = 0{,}961 \\end{aligned}$$On suppose ici qu\'aucun des deux n\'est réparé pendant l\'année.',
      'Nouvelle fiabilité :$$R\' = 0{,}961 \\times 0{,}864 \\times 0{,}930 = 0{,}772$$Le risque d\'arrêt dans l\'année passe de 35 % à 23 %. Le second circulateur est utile, car le circulateur est le composant le moins fiable. Le régulateur devient ensuite le point faible.'
    ],
    finalAnswer: 'L\'installation actuelle a 64,5 % de chances de passer l\'année sans arrêt. Un second circulateur porte cette probabilité à 77 %. Pour aller plus loin, l\'hôtelier peut garder un régulateur de rechange sur place.'
  }
});
