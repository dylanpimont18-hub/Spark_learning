/* =========================================================
   Spark Learning – data/bts/bts-probas-discretes.js
   Mathématiques : loi binomiale et loi de Poisson
   ========================================================= */

window.MODULES.push({
  id: 'bts-probas-discretes',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Lois de probabilité discrètes',
  subtitle: 'Loi binomiale et loi de Poisson, appliquées aux pannes',
  keywords: ['Loi binomiale', 'Loi de Poisson', 'Espérance', 'Écart type', 'Panne', 'Maintenance'],

  cours: {
    intro: 'Une entreprise de maintenance surveille quarante pompes à chaleur. Chaque mois, quelques-unes tombent en panne, mais personne ne sait lesquelles.<br/><br/>Le responsable doit pourtant décider combien de techniciens prévoir et combien de pièces garder en stock. Les lois de probabilité l\'aident à prévoir le <strong>nombre</strong> de pannes.',
    principe: 'On compte un nombre d\'événements : 0, 1, 2, 3… Deux lois répondent à deux situations.<br/><br/><strong>Loi binomiale.</strong> On connaît le nombre d\'essais. On contrôle $n$ appareils, chacun est en défaut avec la même probabilité $p$, et l\'état de l\'un ne dépend pas de celui des autres. On compte les appareils en défaut : entre 0 et $n$.<br/><br/><strong>Loi de Poisson.</strong> On ne connaît pas le nombre d\'essais, seulement un <strong>nombre moyen</strong> d\'événements pendant une durée : 2 pannes par mois, 5 appels par jour. Ces événements arrivent au hasard, un par un, indépendamment les uns des autres.<br/><br/>Quand $n$ est grand et $p$ petit, les deux lois donnent presque les mêmes résultats, avec $\\lambda = n \\times p$.',
    diagram: {
      title: 'Nombre de pannes en un mois',
      svg: `
        <svg viewBox="0 0 360 260" role="img" aria-labelledby="pd-t pd-d">
          <title id="pd-t">Loi de Poisson de paramètre 2</title>
          <desc id="pd-d">Diagramme en bâtons. Les probabilités de 0 à 6 pannes valent 0,14 ; 0,27 ; 0,27 ; 0,18 ; 0,09 ; 0,04 et 0,01. Les bâtons les plus hauts sont en 1 et 2.</desc>
          <path class="axe" d="M40 24V210H350"/>
          <path class="trait" d="M62 210V128.8"/><circle class="point" cx="62" cy="128.8" r="4"/><text class="texte" x="62" y="117.8" font-size="13" text-anchor="middle">0,14</text><text class="texte-doux" x="62" y="228" font-size="13" text-anchor="middle">0</text>
          <path class="trait" d="M104 210V47.6"/><circle class="point" cx="104" cy="47.6" r="4"/><text class="texte" x="104" y="36.6" font-size="13" text-anchor="middle">0,27</text><text class="texte-doux" x="104" y="228" font-size="13" text-anchor="middle">1</text>
          <path class="trait" d="M146 210V47.6"/><circle class="point" cx="146" cy="47.6" r="4"/><text class="texte" x="146" y="36.6" font-size="13" text-anchor="middle">0,27</text><text class="texte-doux" x="146" y="228" font-size="13" text-anchor="middle">2</text>
          <path class="trait" d="M188 210V101.7"/><circle class="point" cx="188" cy="101.7" r="4"/><text class="texte" x="188" y="90.7" font-size="13" text-anchor="middle">0,18</text><text class="texte-doux" x="188" y="228" font-size="13" text-anchor="middle">3</text>
          <path class="trait" d="M230 210V155.9"/><circle class="point" cx="230" cy="155.9" r="4"/><text class="texte" x="230" y="144.9" font-size="13" text-anchor="middle">0,09</text><text class="texte-doux" x="230" y="228" font-size="13" text-anchor="middle">4</text>
          <path class="trait" d="M272 210V188.3"/><circle class="point" cx="272" cy="188.3" r="4"/><text class="texte" x="272" y="177.3" font-size="13" text-anchor="middle">0,04</text><text class="texte-doux" x="272" y="228" font-size="13" text-anchor="middle">5</text>
          <path class="trait" d="M314 210V202.8"/><circle class="point" cx="314" cy="202.8" r="4"/><text class="texte" x="314" y="191.8" font-size="13" text-anchor="middle">0,01</text><text class="texte-doux" x="314" y="228" font-size="13" text-anchor="middle">6</text>
          <text class="texte-doux" x="46" y="16" font-size="13">Probabilité</text>
          <text class="texte-doux" x="350" y="250" font-size="13" text-anchor="end">Nombre de pannes k</text>
        </svg>`,
      caption: 'Loi de Poisson pour 2 pannes par mois en moyenne. Un mois sans panne arrive environ 14 fois sur 100.'
    },
    definitions: [
      { term: 'Variable aléatoire', def: 'Nombre qui dépend du hasard. On la note $X$. Exemple : le nombre d\'appareils en panne ce mois-ci.' },
      { term: 'Loi binomiale $\\mathcal{B}(n\\,;\\,p)$', def: 'Loi du nombre de succès dans $n$ essais identiques et indépendants, chacun de probabilité $p$. Un « succès » est l\'événement que l\'on compte : ce peut être une panne.' },
      { term: 'Loi de Poisson $\\mathcal{P}(\\lambda)$', def: 'Loi du nombre d\'événements qui arrivent au hasard pendant une durée, une longueur ou une surface donnée. $\\lambda$ est le nombre moyen d\'événements.' },
      { term: 'Coefficient binomial $\\binom{n}{k}$', def: 'Nombre de façons de choisir $k$ appareils parmi $n$. Par exemple $\\binom{5}{2} = 10$. La calculatrice le donne directement.' },
      { term: 'Espérance $E(X)$', def: 'Valeur moyenne que l\'on obtiendrait en répétant l\'expérience un très grand nombre de fois.' },
      { term: 'Écart type $\\sigma(X)$', def: 'Mesure de la dispersion autour de l\'espérance. C\'est la racine carrée de la variance $V(X)$.' }
    ],
    formulas: [
      { tex: 'P(X = k) = \\dbinom{n}{k}\\,p^k\\,(1 - p)^{n-k}', legende: 'Loi binomiale<br/>$n$ : nombre d\'essais ; $p$ : probabilité d\'un succès ; $k$ : nombre de succès' },
      { tex: 'E(X) = np \\qquad \\sigma(X) = \\sqrt{np(1 - p)}', legende: 'Loi binomiale : espérance et écart type' },
      { tex: 'P(X = k) = \\dfrac{\\lambda^k}{k!}\\,e^{-\\lambda}', legende: 'Loi de Poisson<br/>$\\lambda$ : nombre moyen d\'événements ; $k! = 1 \\times 2 \\times \\dots \\times k$ et $0! = 1$<br/>À l\'examen, la calculatrice suffit pour les deux lois' },
      { tex: 'E(X) = \\lambda \\qquad \\sigma(X) = \\sqrt{\\lambda}', legende: 'Loi de Poisson : l\'espérance et la variance sont égales' },
      { tex: 'P(X \\geq 1) = 1 - P(X = 0)', legende: 'Probabilité d\'au moins un événement, pour toutes les lois de ce chapitre' }
    ],
    method: {
      title: 'Choisir la loi et calculer une probabilité',
      steps: [
        'Définir la variable $X$ par une phrase : « $X$ est le nombre de… ».',
        'Chercher ce que l\'on connaît : un nombre d\'essais et une probabilité (loi binomiale), ou un nombre moyen par durée (loi de Poisson).',
        'Justifier : essais identiques et indépendants, deux issues, probabilité constante.',
        'Adapter le paramètre à la durée demandée : 2 pannes par mois donnent 6 pannes par trimestre.',
        'Traduire la question : « au plus 3 » s\'écrit $X \\leq 3$ ; « au moins 3 » s\'écrit $X \\geq 3$, donc $1 - P(X \\leq 2)$.'
      ]
    },
    example: {
      statement: 'Sur un chantier, 1 % des raccords sertis fuient au premier essai de pression. Un réseau compte 200 raccords.<br/><br/>Calculer la probabilité d\'avoir exactement 3 raccords qui fuient, avec la loi binomiale, puis avec la loi de Poisson.',
      steps: [
        '$X$ est le nombre de raccords qui fuient. Les 200 raccords sont identiques et on les suppose indépendants. Donc $X$ suit la loi $\\mathcal{B}(200\\,;\\,0{,}01)$.',
        'Avec la loi binomiale :$$\\begin{aligned} P(X = 3) &= \\dbinom{200}{3} \\times 0{,}01^3 \\times 0{,}99^{197} \\\\[8pt] P(X = 3) &= 0{,}181 \\end{aligned}$$',
        'Pour la loi de Poisson, on garde la même espérance :$$\\lambda = np = 200 \\times 0{,}01 = 2$$',
        'Avec la loi de Poisson :$$\\begin{aligned} P(X = 3) &= \\dfrac{2^3}{3!}\\,e^{-2} \\\\[8pt] P(X = 3) &= \\dfrac{8}{6} \\times 0{,}1353 = 0{,}180 \\end{aligned}$$'
      ],
      answer: 'La probabilité d\'avoir exactement 3 fuites est d\'environ 18 %. Les deux lois donnent presque le même résultat, car $n$ est grand et $p$ est petit.'
    },
    piege: '<strong>Traduire « au moins » par « égal à ».</strong> La probabilité d\'au moins une panne regroupe 1, 2, 3 pannes et plus. On passe par l\'événement contraire : aucune panne.<br/><br/>Autre faute : garder $\\lambda$ quand la durée change. Avec 2 pannes par mois, le paramètre pour une année est 24, pas 2.',
    recap: [
      'Nombre d\'essais connu, probabilité constante, essais indépendants : loi binomiale.',
      'Nombre moyen d\'événements par durée : loi de Poisson, avec un paramètre adapté à la durée.',
      '« Au moins un » se calcule avec le contraire : $1 - P(X = 0)$.',
      'Pour la loi de Poisson, la moyenne et la variance sont égales. Si un relevé montre des valeurs très différentes, ce modèle ne convient pas.',
      'Si les pannes s\'entraînent les unes les autres, elles ne sont plus indépendantes : aucune de ces deux lois ne convient.'
    ]
  },

  quiz: [
    {
      q: 'Un technicien contrôle 12 détecteurs de CO₂ identiques et indépendants. Chacun a 2 % de risque d\'être en défaut. Quelle loi suit le nombre de détecteurs en défaut ?',
      options: ['Loi binomiale $\\mathcal{B}(2\\,;\\,0{,}12)$', 'Loi de Poisson $\\mathcal{P}(12)$', 'Loi binomiale $\\mathcal{B}(12\\,;\\,0{,}02)$', 'Loi de Poisson $\\mathcal{P}(0{,}02)$'],
      answer: 2,
      correction: 'On répète 12 essais identiques et indépendants avec une probabilité de 0,02 : c\'est une loi binomiale de paramètres 12 et 0,02. Une loi de Poisson approchée aurait pour paramètre $12 \\times 0{,}02 = 0{,}24$.'
    },
    {
      q: 'Une astreinte reçoit en moyenne 4 appels par nuit, au hasard. Le nombre d\'appels suit une loi de Poisson. Quel est son écart type ?',
      options: ['2 appels', '4 appels', '16 appels', '1 appel'],
      answer: 0,
      correction: 'Pour une loi de Poisson, la variance est égale à $\\lambda = 4$. L\'écart type est sa racine carrée : 2 appels. La valeur 4 est l\'espérance et la variance.'
    },
    {
      q: 'Un groupe froid tombe en panne en moyenne 0,5 fois par mois. Quel paramètre faut-il prendre pour le nombre de pannes en une année ?',
      options: ['0,5', '6', '12', '0,042'],
      answer: 1,
      correction: 'Le nombre moyen est proportionnel à la durée : $0{,}5 \\times 12 = 6$ pannes par an. Garder 0,5 revient à étudier un seul mois, et 0,042 vient d\'une division par 12.'
    },
    {
      q: 'Le nombre de pannes $X$ suit une loi de Poisson de paramètre 3. Quel calcul donne la probabilité d\'avoir au moins une panne ?',
      options: ['$e^{-3}$', '$3\\,e^{-3}$', '$1 - 3\\,e^{-3}$', '$1 - e^{-3}$'],
      answer: 3,
      correction: 'Le contraire de « au moins une panne » est « aucune panne », de probabilité $e^{-3}$. On obtient $1 - e^{-3} \\approx 0{,}95$. L\'expression $3\\,e^{-3}$ est la probabilité d\'exactement une panne.'
    },
    {
      q: 'Dans quelle situation la loi binomiale ne convient-elle pas ?',
      options: [
        'On compte les filtres colmatés parmi 30 filtres indépendants',
        'On compte les pompes arrêtées par une même coupure de courant',
        'On compte les raccords qui fuient parmi 100 raccords identiques',
        'On compte les sondes déréglées parmi 15 sondes indépendantes'
      ],
      answer: 1,
      correction: 'Une même coupure arrête toutes les pompes ensemble : leurs arrêts ne sont pas indépendants. Dans les trois autres cas, on répète un nombre connu d\'essais identiques et indépendants.'
    },
    {
      q: 'On contrôle 400 bouches d\'extraction. Chacune a 2 % de risque d\'être mal réglée. Quelle loi de Poisson remplace la loi binomiale ?',
      options: ['$\\mathcal{P}(2)$', '$\\mathcal{P}(400)$', '$\\mathcal{P}(8)$', '$\\mathcal{P}(0{,}02)$'],
      answer: 2,
      correction: 'On garde la même espérance : $\\lambda = np = 400 \\times 0{,}02 = 8$. Prendre 2 revient à utiliser le pourcentage sans tenir compte du nombre de bouches.'
    },
    {
      q: 'On note $X$ le nombre d\'appareils en panne. Comment calcule-t-on la probabilité d\'avoir au moins 3 pannes ?',
      options: ['$1 - P(X \\leq 3)$', '$P(X \\leq 3)$', '$P(X = 3)$', '$1 - P(X \\leq 2)$'],
      answer: 3,
      correction: 'Au moins 3 veut dire 3, 4, 5 et plus. Le contraire est « 2 au plus ». Écrire $1 - P(X \\leq 3)$ retire aussi le cas de 3 pannes exactement.'
    },
    {
      q: 'Un parc de 50 chaudières a, chaque semaine, une espérance de 1,5 panne. Que veut dire ce nombre ?',
      options: [
        'Sur beaucoup de semaines, il y a 1,5 panne en moyenne',
        'Chaque semaine, il y a au moins une panne à traiter',
        'Chaque chaudière a 1,5 % de risque d\'être en panne',
        'Il ne peut pas y avoir plus de 2 pannes par semaine'
      ],
      answer: 0,
      correction: 'L\'espérance est une moyenne sur un grand nombre de semaines. Une semaine donnée peut avoir 0 ou 4 pannes. Le risque par chaudière est $\\dfrac{1{,}5}{50} = 0{,}03$, soit 3 %.'
    }
  ],

  exercices: [
    {
      titre: 'Au moins un appareil en défaut',
      source: null,
      generate() {
        for (;;) { // nouveau tirage si un piège tombe trop près de la réponse
        const c = pick([
          { t: 'contrôle les disconnecteurs d\'un quartier', o: 'disconnecteurs', n: [8, 20], p: [3, 8] },
          { t: 'vérifie les détecteurs de fuite de fluide frigorigène d\'un entrepôt', o: 'détecteurs', n: [6, 15], p: [2, 6] },
          { t: 'teste les vannes thermostatiques d\'un internat', o: 'vannes', n: [20, 40], p: [2, 5] }
        ]);
        const n = rand(c.n[0], c.n[1]), p = rand(c.p[0], c.p[1]) / 100;
        const p0 = parseFloat(Math.pow(1 - p, n).toFixed(4)), x = parseFloat((1 - Math.pow(1 - p, n)).toFixed(3));
        if (Math.abs(p0 - x) < 0.02 || Math.abs(n * p - x) < 0.01) continue;
        return {
          statement: `Une technicienne ${c.t}. Les ${n} appareils sont du même modèle. D'après l'historique, chacun a une probabilité de ${nb(p, 2)} d'être en défaut, sans lien avec les autres.<br/><br/>Avant de partir, elle veut savoir si elle aura probablement une pièce à remplacer.<br/><br/><strong>Quelle est la probabilité de trouver au moins un appareil en défaut, arrondie au millième ?</strong>`,
          answer: x, tolerance: 0.002, unit: '',
          pieges: [p0, n * p, n * p * Math.pow(1 - p, n - 1)],
          hint: 'Calcule d\'abord la probabilité du contraire : aucun appareil en défaut. Il faut pour cela que chacun fonctionne.',
          solution: [
            `Le nombre $X$ d'appareils en défaut suit la loi binomiale $\\mathcal{B}(${n}\\,;\\,${fr(p, 2)})$ : les essais sont identiques et indépendants.`,
            `Probabilité qu'aucun ne soit en défaut :$$P(X = 0) = ${fr(1 - p, 2)}^{${n}} = ${fr(p0, 4)}$$`,
            `Probabilité du contraire :$$\\begin{aligned} P(X \\geq 1) &= 1 - ${fr(p0, 4)} \\\\[8pt] P(X \\geq 1) &= ${fr(x, 3)} \\end{aligned}$$`
          ]
        };
        }
      }
    },
    {
      titre: 'Un nombre exact de défauts',
      source: null,
      generate() {
        for (;;) { // nouveau tirage si un piège tombe trop près de la réponse
        const c = pick([
          { t: 'livre des circulateurs à un chantier de logements', o: 'circulateurs', n: [8, 15], d: 'sont bruyants au démarrage' },
          { t: 'pose des compteurs d\'énergie dans une résidence', o: 'compteurs', n: [10, 20], d: 'communiquent mal avec la centrale' },
          { t: 'reçoit des sondes de température pour une GTB', o: 'sondes', n: [8, 16], d: 'sont hors tolérance' }
        ]);
        const n = rand(c.n[0], c.n[1]), pc = rand(5, 12), p = pc / 100, k = pick([2, 3]);
        const co = k === 2 ? n * (n - 1) / 2 : n * (n - 1) * (n - 2) / 6;
        const base = Math.pow(p, k) * Math.pow(1 - p, n - k);
        const x = parseFloat((co * base).toFixed(3));
        if (x < 0.03 || [base, co * Math.pow(p, k), k / n].some(v => Math.abs(v - x) < 0.004)) continue;
        return {
          statement: `Une entreprise ${c.t}. Le fournisseur annonce que ${pc} % des ${c.o} ${c.d}. Le lot en contient ${n}, choisis au hasard dans une très grande production.<br/><br/>Le chef de chantier veut estimer le nombre d'échanges à prévoir.<br/><br/><strong>Quelle est la probabilité d'avoir exactement ${k} appareils concernés, arrondie au millième ?</strong>`,
          answer: x, tolerance: 0.0015, unit: '',
          pieges: [base, co * Math.pow(p, k), k / n],
          hint: 'C\'est une loi binomiale. N\'oublie pas le nombre de façons de choisir les appareils concernés, ni la probabilité que les autres soient bons.',
          solution: [
            `Le nombre $X$ d'appareils concernés suit la loi $\\mathcal{B}(${n}\\,;\\,${fr(p, 2)})$. La production est très grande : on peut supposer les essais indépendants.`,
            `On applique la formule :$$\\begin{aligned} P(X = ${k}) &= \\dbinom{${n}}{${k}} \\times ${fr(p, 2)}^{${k}} \\times ${fr(1 - p, 2)}^{${n - k}} \\\\[8pt] P(X = ${k}) &= ${co} \\times ${fr(p, 2)}^{${k}} \\times ${fr(1 - p, 2)}^{${n - k}} \\end{aligned}$$`,
            `Résultat :$$P(X = ${k}) = ${fr(x, 3)}$$`
          ]
        };
        }
      }
    },
    {
      titre: 'Une période sans panne',
      source: null,
      generate() {
        for (;;) { // nouveau tirage si un piège tombe trop près de la réponse
        const c = pick([
          { t: 'Les groupes froids d\'un hypermarché', e: 'pannes', d: 'par mois', l: [0.3, 0.9], T: [2, 3], f: 'mois', w: 'pendant l\'été' },
          { t: 'Les ascenseurs et la ventilation d\'un parking', e: 'pannes', d: 'par semaine', l: [0.2, 0.6], T: [3, 4], f: 'semaines', w: 'pendant les congés du technicien' },
          { t: 'Les chaufferies d\'une commune', e: 'pannes', d: 'par semaine', l: [0.4, 0.9], T: [2, 3], f: 'semaines', w: 'pendant les vacances de Noël' }
        ]);
        const l = randFloat(c.l[0], c.l[1], 1), T = rand(c.T[0], c.T[1]), m = parseFloat((l * T).toFixed(1));
        const x = parseFloat(Math.exp(-m).toFixed(3));
        if ([Math.exp(-l), 1 - Math.exp(-m), m * Math.exp(-m)].some(v => Math.abs(v - x) < 0.01)) continue;
        return {
          statement: `${c.t} connaissent en moyenne ${nb(l, 1)} panne ${c.d}. Ces pannes arrivent au hasard et leur nombre suit une loi de Poisson.<br/><br/>L'exploitant prépare le planning ${c.w}, sur une durée de ${T} ${c.f}.<br/><br/><strong>Quelle est la probabilité de n'avoir aucune panne pendant ces ${T} ${c.f}, arrondie au millième ?</strong>`,
          answer: x, tolerance: 0.002, unit: '',
          pieges: [Math.exp(-l), 1 - Math.exp(-m), m * Math.exp(-m)],
          hint: 'Le nombre moyen de pannes dépend de la durée : calcule-le d\'abord pour toute la période.',
          solution: [
            `Nombre moyen de pannes sur la période :$$\\lambda = ${fr(l, 1)} \\times ${T} = ${fr(m, 1)}$$`,
            `Probabilité de n'avoir aucune panne :$$P(X = 0) = \\dfrac{\\lambda^0}{0!}\\,e^{-\\lambda} = e^{-${fr(m, 1)}}$$`,
            `Résultat :$$P(X = 0) = ${fr(x, 3)}$$`
          ]
        };
        }
      }
    },
    {
      titre: 'Combien de cartes électroniques en stock ?',
      type: 'libre', source: null,
      enonce: 'Une entreprise entretient un parc de chaudières. Elle remplace en moyenne 1,5 carte électronique par mois. Le nombre $X$ de cartes remplacées en un mois suit une loi de Poisson.<br/><br/>Le stock est complété au début de chaque mois. Le responsable veut que ce stock suffise dans au moins 95 % des mois.<br/><br/><strong>1. Donne le paramètre de la loi et son écart type.<br/>2. Calcule les probabilités d\'avoir 0, 1, 2, 3 et 4 cartes à remplacer.<br/>3. Détermine le plus petit stock qui convient.</strong>',
      correction: [
        '<strong>1.</strong> Le paramètre est $\\lambda = 1{,}5$. L\'écart type vaut $\\sqrt{1{,}5} = 1{,}22$ carte.',
        '<strong>2.</strong> Avec la formule ou la calculatrice :$$\\begin{aligned} P(X = 0) &= e^{-1{,}5} = 0{,}223 \\\\[8pt] P(X = 1) &= 0{,}335 \\\\[8pt] P(X = 2) &= 0{,}251 \\\\[8pt] P(X = 3) &= 0{,}126 \\\\[8pt] P(X = 4) &= 0{,}047 \\end{aligned}$$',
        '<strong>3.</strong> On additionne jusqu\'à dépasser 0,95 :$$\\begin{aligned} P(X \\leq 3) &= 0{,}934 \\\\[8pt] P(X \\leq 4) &= 0{,}981 \\end{aligned}$$Avec 3 cartes, le stock suffit dans 93,4 % des mois : ce n\'est pas assez. Il faut 4 cartes.<br/><br/>Prendre seulement la moyenne, soit 2 cartes, ne suffirait que dans 81 % des mois.'
      ]
    },
    {
      titre: 'Reconnaître une loi dans un relevé',
      type: 'libre', source: null,
      enonce: 'Pendant 100 jours, un service de dépannage a noté le nombre d\'appels urgents reçus par jour : aucun appel pendant 14 jours, 1 appel pendant 27 jours, 2 appels pendant 27 jours, 3 appels pendant 18 jours, 4 appels ou plus pendant 14 jours.<br/><br/>La moyenne du relevé est de 2,0 appels par jour et sa variance de 2,0.<br/><br/><strong>1. Pourquoi une loi binomiale avec $n = 100$ ne convient-elle pas ?<br/>2. Quel indice fait penser à une loi de Poisson ? Donne son paramètre.<br/>3. Compare le relevé avec les effectifs prévus par cette loi sur 100 jours.</strong>',
      correction: [
        '<strong>1.</strong> Le nombre 100 est le nombre de jours observés. Ce n\'est pas un nombre d\'essais répétés dans une journée. On compte des appels qui arrivent au hasard, sans maximum connu.',
        '<strong>2.</strong> La moyenne et la variance sont égales : c\'est une propriété de la loi de Poisson. On choisit $\\lambda = 2$.',
        '<strong>3.</strong> On multiplie chaque probabilité par 100 jours :$$\\begin{aligned} 100 \\times P(X = 0) &= 13{,}5 \\\\[8pt] 100 \\times P(X = 1) &= 27{,}1 \\\\[8pt] 100 \\times P(X = 2) &= 27{,}1 \\\\[8pt] 100 \\times P(X = 3) &= 18{,}0 \\\\[8pt] 100 \\times P(X \\geq 4) &= 14{,}3 \\end{aligned}$$Ces valeurs sont très proches du relevé (14, 27, 27, 18 et 14). Le modèle convient.'
      ]
    }
  ],

  probleme: {
    context: 'Un exploitant suit 40 pompes à chaleur identiques. Pendant un mois d\'hiver, chacune a une probabilité de 0,03 de tomber en panne, indépendamment des autres. On note $X$ le nombre de machines en panne pendant ce mois.<br/><br/>Un seul technicien peut traiter une panne par mois en plus de son travail habituel. L\'exploitant veut savoir s\'il doit prévoir un renfort.',
    tasks: [
      'Justifier que $X$ suit une loi binomiale et donner ses paramètres.',
      'Calculer l\'espérance et l\'écart type de $X$. Interpréter l\'espérance.',
      'Calculer $P(X = 0)$ et $P(X = 1)$, puis la probabilité d\'avoir au moins 2 pannes.',
      'Déterminer la loi de Poisson qui remplace cette loi binomiale, puis refaire le calcul de la question 3. Comparer.'
    ],
    solutions: [
      'On répète 40 fois le même essai, une machine pendant un mois. Il y a deux issues, panne ou non, avec une probabilité constante de 0,03. Les machines sont indépendantes. Donc $X$ suit la loi $\\mathcal{B}(40\\,;\\,0{,}03)$.',
      'Espérance :$$E(X) = 40 \\times 0{,}03 = 1{,}2$$Écart type :$$\\sigma(X) = \\sqrt{40 \\times 0{,}03 \\times 0{,}97} = 1{,}08$$Sur un grand nombre de mois comme celui-ci, il y aurait en moyenne 1,2 panne par mois.',
      'Calculs avec la loi binomiale :$$\\begin{aligned} P(X = 0) &= 0{,}97^{40} = 0{,}2957 \\\\[8pt] P(X = 1) &= 40 \\times 0{,}03 \\times 0{,}97^{39} \\\\[8pt] P(X = 1) &= 0{,}3658 \\end{aligned}$$Au moins 2 pannes :$$\\begin{aligned} P(X \\geq 2) &= 1 - 0{,}2957 - 0{,}3658 \\\\[8pt] P(X \\geq 2) &= 0{,}3385 \\end{aligned}$$',
      'On prend $\\lambda = np = 1{,}2$ :$$\\begin{aligned} P(X = 0) &= e^{-1{,}2} = 0{,}3012 \\\\[8pt] P(X = 1) &= 1{,}2\\,e^{-1{,}2} = 0{,}3614 \\\\[8pt] P(X \\geq 2) &= 1 - 0{,}3012 - 0{,}3614 \\\\[8pt] P(X \\geq 2) &= 0{,}3374 \\end{aligned}$$Les deux résultats ne diffèrent que d\'environ 0,001 : l\'approximation convient.'
    ],
    finalAnswer: 'La probabilité d\'avoir au moins 2 pannes dans le mois est d\'environ 34 %, soit une fois sur trois. Un renfort doit donc être prévu, au moins sur appel.'
  }
});
