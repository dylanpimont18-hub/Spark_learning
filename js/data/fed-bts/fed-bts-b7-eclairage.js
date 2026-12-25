/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b7-eclairage.js
   Génie climatique : éclairage
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b7-eclairage',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Éclairage',
  subtitle: 'Flux, éclairement et nombre de luminaires',
  keywords: ['Lumen', 'Lux', 'Utilance', 'Facteur de maintenance', 'Méthode du flux', 'Efficacité lumineuse'],

  cours: {
    intro: 'Dans un plateau de bureaux rénové, les occupants se plaignent d\'un manque de lumière. L\'installateur a pourtant posé des luminaires puissants.<br/><br/>Il a oublié que toute la lumière émise n\'arrive pas sur les bureaux, et que les luminaires faiblissent avec le temps. La méthode du flux permet d\'en tenir compte avant d\'acheter le matériel.',
    principe: 'Un luminaire émet un <strong>flux lumineux</strong>, en lumens. Une surface reçoit un <strong>éclairement</strong>, en lux. Un lux correspond à un lumen réparti sur un mètre carré.<br/><br/>Entre les deux, une partie de la lumière se perd. Certains rayons frappent les murs ou le plafond, qui en absorbent une part. Un local étroit, haut ou sombre renvoie moins de lumière vers le plan de travail. L\'<strong>utilance</strong> traduit cet effet.<br/><br/>Avec le temps, la poussière et le vieillissement des sources font baisser le flux. Le <strong>facteur de maintenance</strong> prévoit cette baisse dès le départ : l\'éclairement reste suffisant jusqu\'au prochain entretien.<br/><br/>Le choix ne se limite pas à la quantité de lumière. Il faut aussi éviter l\'éblouissement, choisir la teinte et le rendu des couleurs, et répartir les luminaires pour un éclairage uniforme.',
    diagram: {
      title: 'Du luminaire au plan de travail',
      svg: `
        <svg viewBox="0 0 360 230" role="img" aria-labelledby="ec-t ec-d">
          <title id="ec-t">Flux émis par les luminaires et éclairement reçu sur le plan de travail</title>
          <desc id="ec-d">Coupe d'un local. Deux luminaires au plafond émettent un flux. Une partie des rayons atteint directement le plan de travail, une autre se réfléchit sur les murs. La hauteur utile sépare les luminaires du plan de travail.</desc>
          <path class="trait-doux" d="M20 30H340V206H20Z"/>
          <path class="trait" d="M84 30H136V40H84ZM224 30H276V40H224Z"/>
          <path class="trait" d="M60 156H262"/>
          <path class="trait-doux" d="M72 156V206M250 156V206"/>
          <path class="pointille" d="M110 44L82 150M110 44L138 150M250 44L222 150M250 44L250 150"/>
          <path class="pointille" d="M90 44L20 92L66 150"/>
          <path class="trait-doux" d="M300 42V156M295.500 50L300 42L304.500 50M295.500 148L300 156L304.500 148M268 156H308"/>
          <text class="texte" x="308" y="104" font-size="13">h</text>
          <text class="accent" x="180" y="20" font-size="13" text-anchor="middle">Flux émis Φ (lm)</text>
          <text class="texte" x="180" y="66" font-size="13" text-anchor="middle">Luminaires</text>
          <text class="accent" x="161" y="176" font-size="13" text-anchor="middle">Éclairement E (lx)</text>
          <text class="texte" x="161" y="194" font-size="13" text-anchor="middle">Plan de travail</text>
          <text class="texte-doux" x="180" y="224" font-size="13" text-anchor="middle">h : hauteur utile</text>
        </svg>`,
      caption: 'Une partie du flux arrive directement sur le plan de travail, une autre après réflexion sur les parois.'
    },
    definitions: [
      { term: 'Flux lumineux $\\Phi$', def: 'Quantité de lumière émise par une source dans toutes les directions, en lumens (lm). Le constructeur l\'indique sur la fiche du luminaire.' },
      { term: 'Éclairement $E$', def: 'Flux reçu par unité de surface, en lux (lx) : 1 lx = 1 lm/m². Il se mesure avec un luxmètre posé sur le plan de travail.' },
      { term: 'Intensité lumineuse $I$', def: 'Lumière émise dans une direction donnée, en candelas (cd). La courbe photométrique d\'un luminaire la donne selon l\'angle.' },
      { term: 'Efficacité lumineuse $k$', def: 'Flux obtenu pour chaque watt électrique, en lm/W. Un bon luminaire à LED dépasse 100 lm/W ; une lampe à incandescence se situe vers 12 lm/W.' },
      { term: 'Utilance $U$', def: 'Part du flux sorti des luminaires qui arrive sur le plan de travail. Elle dépend des dimensions du local, de la hauteur utile, de la couleur des parois et du type de luminaire. Valeur courante : 0,5 à 0,7 dans un local de taille moyenne aux parois claires.' },
      { term: 'Facteur de maintenance $F_m$', def: 'Nombre inférieur à 1 qui prévoit la baisse de flux entre deux entretiens. Valeur courante dans un local propre : environ 0,8.' },
      { term: 'Température de couleur', def: 'Teinte de la lumière blanche, en kelvins (K). Vers 3 000 K, la lumière est chaude, un peu jaune. Vers 6 000 K, elle est froide, un peu bleutée.' }
    ],
    formulas: [
      { tex: '\\Phi_{\\text{tot}} = \\dfrac{E \\times S}{U \\times F_m}', legende: '$\\Phi_{\\text{tot}}$ : flux total à installer (lm)<br/>$E$ : éclairement moyen à maintenir (lx)<br/>$S$ : surface du local (m²)<br/>$U$ : utilance ; $F_m$ : facteur de maintenance (sans unité)' },
      { tex: 'n = \\dfrac{\\Phi_{\\text{tot}}}{\\Phi_{\\text{lum}}}', legende: '$n$ : nombre de luminaires, arrondi à l\'entier supérieur<br/>$\\Phi_{\\text{lum}}$ : flux d\'un luminaire (lm)' },
      { tex: 'k = \\dfrac{\\Phi}{P}', legende: '$k$ : efficacité lumineuse (lm/W)<br/>$P$ : puissance électrique du luminaire, alimentation comprise (W)' },
      { tex: 'E = \\dfrac{I \\times \\cos \\alpha}{d^2}', legende: '$E$ : éclairement en un point d\'une surface horizontale (lx)<br/>$I$ : intensité du luminaire dans la direction du point (cd)<br/>$d$ : distance entre le luminaire et le point (m)<br/>$\\alpha$ : angle entre le rayon et la verticale' }
    ],
    method: {
      title: 'Déterminer le nombre de luminaires',
      steps: [
        'Relever l\'éclairement demandé selon l\'activité, dans la norme d\'éclairage ou le cahier des charges.',
        'Calculer la surface du local.',
        'Relever l\'utilance et le facteur de maintenance.',
        'Calculer le flux total à installer.',
        'Diviser par le flux d\'un luminaire et arrondir à l\'entier supérieur.',
        'Répartir les luminaires en rangées régulières. Ajouter un luminaire si le nombre obtenu ne permet pas une bonne répartition.'
      ]
    },
    example: {
      statement: 'Un bureau de 24 m² doit recevoir 500 lx sur le plan de travail. On choisit des luminaires à LED de 3 800 lm. L\'utilance est de 0,60 et le facteur de maintenance de 0,80.<br/><br/>Déterminer le nombre de luminaires.',
      steps: [
        'Flux total à installer :$$\\begin{aligned} \\Phi_{\\text{tot}} &= \\dfrac{E \\times S}{U \\times F_m} \\\\[8pt] \\Phi_{\\text{tot}} &= \\dfrac{500 \\times 24}{0{,}60 \\times 0{,}80} \\\\[8pt] \\Phi_{\\text{tot}} &= 25\\,000\\ \\text{lm} \\end{aligned}$$',
        'Nombre de luminaires :$$n = \\dfrac{25\\,000}{3\\,800} = 6{,}6$$On arrondit à l\'entier supérieur : 7 luminaires au moins.'
      ],
      answer: 'Il faut au moins 7 luminaires. On en posera plutôt 8, en deux rangées de 4, pour un éclairage uniforme.'
    },
    piege: '<strong>Calculer le flux avec la surface et l\'éclairement seulement.</strong> Dans l\'exemple, on trouverait 12 000 lm au lieu de 25 000 lm : le bureau recevrait environ la moitié de la lumière demandée.<br/><br/>L\'utilance et le facteur de maintenance sont au dénominateur. Comme ils sont inférieurs à 1, ils augmentent toujours le flux à installer.',
    recap: [
      'Le lumen mesure la lumière émise ; le lux mesure la lumière reçue par mètre carré.',
      'Une partie du flux n\'atteint pas le plan de travail : c\'est le rôle de l\'utilance.',
      'Le facteur de maintenance garantit un éclairement suffisant malgré la poussière et le vieillissement.',
      'Le nombre de luminaires s\'arrondit toujours à l\'entier supérieur, puis s\'adapte à une répartition régulière.',
      'L\'efficacité lumineuse, en lm/W, permet de comparer la consommation des luminaires.'
    ]
  },

  quiz: [
    {
      q: 'Un luxmètre posé sur un bureau indique 480. Que mesure-t-il ?',
      options: [
        'Le flux total émis par les luminaires',
        'La puissance électrique des lampes',
        'Le flux reçu par mètre carré de bureau',
        'L\'intensité émise vers le plafond'
      ],
      answer: 2,
      correction: 'Le luxmètre mesure l\'éclairement, en lux, c\'est-à-dire en lumens reçus par mètre carré. Le flux émis, en lumens, est une donnée du luminaire : il ne dépend pas de l\'endroit où l\'on se place.'
    },
    {
      q: 'Pour le même local et le même éclairement, on repeint les murs blancs en gris foncé. Que faut-il prévoir ?',
      options: [
        'Davantage de flux, car l\'utilance diminue',
        'Moins de flux, car l\'éblouissement diminue',
        'Le même flux, car la surface est inchangée',
        'Le même flux, car le sol reste éclairé'
      ],
      answer: 0,
      correction: 'Un mur foncé absorbe plus de lumière et en renvoie moins vers le plan de travail. L\'utilance baisse, donc le flux à installer augmente. La surface ne suffit pas à fixer le flux.'
    },
    {
      q: 'Un calcul donne 8,2 luminaires. Combien faut-il en poser au minimum pour respecter l\'éclairement demandé ?',
      options: ['7', '8', '9', '16'],
      answer: 2,
      correction: 'Avec 8 luminaires, le flux installé serait inférieur au flux nécessaire. On arrondit donc à l\'entier supérieur, même si la partie décimale est petite.'
    },
    {
      q: 'Une salle de 50 m² doit recevoir 300 lx. L\'utilance est de 0,60 et le facteur de maintenance de 0,80. Quel flux faut-il installer ?',
      options: ['15 000 lm', '31 250 lm', '25 000 lm', '7 200 lm'],
      answer: 1,
      correction: '$$\\begin{aligned} \\Phi_{\\text{tot}} &= \\dfrac{300 \\times 50}{0{,}60 \\times 0{,}80} \\\\[8pt] \\Phi_{\\text{tot}} &= 31\\,250\\ \\text{lm} \\end{aligned}$$La valeur 15 000 lm oublie les deux facteurs. La valeur 7 200 lm multiplie au lieu de diviser, et 25 000 lm oublie le facteur de maintenance.'
    },
    {
      q: 'Le jour de la mise en service, on mesure 620 lx dans un bureau prévu pour 500 lx. Comment l\'expliquer ?',
      options: [
        'L\'utilance a été oubliée dans le calcul',
        'Les luminaires consomment trop d\'électricité',
        'Le luxmètre mesure des lumens et non des lux',
        'Le calcul prévoit la baisse de flux à venir'
      ],
      answer: 3,
      correction: 'Avec un facteur de maintenance de 0,80, l\'éclairement à neuf est d\'environ 500 divisé par 0,80, soit 625 lx. L\'éclairement baissera ensuite vers 500 lx. Oublier l\'utilance aurait au contraire donné un éclairement trop faible.'
    },
    {
      q: 'Deux luminaires émettent 4 000 lm. Le premier consomme 40 W, le second 32 W. Lequel a la meilleure efficacité lumineuse ?',
      options: [
        'Le premier, avec 100 lm/W',
        'Le second, avec 125 lm/W',
        'Le premier, avec 125 lm/W',
        'Les deux, car leur flux est égal'
      ],
      answer: 1,
      correction: 'L\'efficacité est le flux divisé par la puissance : 100 lm/W pour le premier et 125 lm/W pour le second. À flux égal, celui qui consomme le moins est le plus efficace.'
    },
    {
      q: 'Un projecteur éclaire le sol juste en dessous de lui, à 4 m. On le remonte à 8 m sans changer son intensité. Que devient l\'éclairement à ce point ?',
      options: [
        'Il est divisé par 4',
        'Il est divisé par 2',
        'Il est multiplié par 2',
        'Il ne change pas'
      ],
      answer: 0,
      correction: 'L\'éclairement dépend de l\'inverse du carré de la distance. Quand la distance double, il est divisé par $2^2 = 4$. Diviser par 2 est l\'erreur la plus fréquente.'
    },
    {
      q: 'Pour une salle de repos, le client veut une lumière chaude. Quelle température de couleur proposer ?',
      options: ['500 K', '2 700 K', '4 500 K', '6 500 K'],
      answer: 1,
      correction: 'Une lumière chaude, un peu jaune, correspond à une température de couleur basse, vers 2 700 à 3 000 K. À 6 500 K, la lumière est froide et bleutée. Le sens est contraire à l\'intuition, ce qui explique l\'erreur fréquente.'
    }
  ],

  exercices: [
    {
      titre: 'Flux total à installer',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'une salle de classe', L: [8, 10], l: [6, 7], E: [300, 500], U: [0.55, 0.65] },
          { t: 'un atelier de réparation de vélos', L: [10, 15], l: [7, 10], E: [300, 400], U: [0.5, 0.62] },
          { t: 'un bureau partagé', L: [9, 14], l: [6, 8], E: [500], U: [0.55, 0.65] }
        ]);
        const L = rand(lieu.L[0], lieu.L[1]), l = rand(lieu.l[0], lieu.l[1]), E = pick(lieu.E);
        const U = randFloat(lieu.U[0], lieu.U[1], 2), F = pick([0.75, 0.8]), S = L * l;
        const brut = E * S / (U * F), phi = 100 * Math.round(brut / 100);
        return {
          statement: `Un électricien prépare l'éclairage d'${lieu.t} de ${L} m sur ${l} m. Le cahier des charges demande un éclairement moyen à maintenir de ${E} lx sur le plan de travail. Avec les luminaires choisis et la couleur des murs, l'utilance est de ${nb(U, 2)}. Le facteur de maintenance est de ${nb(F, 2)}.<br/><br/>Il doit connaître le flux à installer avant de consulter les catalogues.<br/><br/><strong>Quel flux lumineux total faut-il installer, en lm, arrondi à la centaine ?</strong>`,
          answer: phi, tolerance: Math.max(100, 0.006 * phi), unit: 'lm',
          pieges: [E * S, E * S * U * F, E * S / U, E * S / F],
          hint: 'Commence par la surface. Le flux reçu sur le plan de travail est l\'éclairement multiplié par la surface. Le flux à installer est plus grand, à cause des deux facteurs.',
          solution: [
            `Surface :$$S = ${L} \\times ${l} = ${S}\\ \\text{m}^2$$`,
            `Flux total :$$\\begin{aligned} \\Phi_{\\text{tot}} &= \\dfrac{E \\times S}{U \\times F_m} \\\\[8pt] \\Phi_{\\text{tot}} &= \\dfrac{${E} \\times ${S}}{${fr(U, 2)} \\times ${fr(F, 2)}} \\\\[8pt] \\Phi_{\\text{tot}} &= ${Math.round(brut)}\\ \\text{lm} \\end{aligned}$$`,
            `Arrondi à la centaine :$$\\Phi_{\\text{tot}} \\approx ${phi}\\ \\text{lm}$$`
          ]
        };
      }
    },
    {
      titre: 'Nombre de luminaires',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'la salle de réunion d\'une mairie', S: [30, 60], E: 500, f: [3200, 4200] },
          { t: 'la réserve d\'un magasin', S: [80, 160], E: 200, f: [4000, 6000] },
          { t: 'la salle de soins d\'un cabinet de kinésithérapie', S: [25, 45], E: 300, f: [2400, 3600] }
        ]);
        let S, f, U, brut, x, n, naif;
        do {
          S = rand(lieu.S[0], lieu.S[1]); f = 100 * rand(lieu.f[0] / 100, lieu.f[1] / 100); U = randFloat(0.5, 0.65, 2);
          brut = Math.round(lieu.E * S / (U * 0.8)); x = brut / f; n = Math.ceil(x); naif = Math.ceil(lieu.E * S / f);
        } while (x % 1 < 0.1 || x % 1 > 0.92 || n < 4 || naif === n);
        return {
          statement: `Une entreprise remplace les vieux tubes fluorescents de ${lieu.t} par des luminaires à LED. Le local mesure ${S} m² et doit recevoir ${lieu.E} lx sur le plan de travail. Chaque luminaire émet ${nb(f)} lm. L'utilance est de ${nb(U, 2)} et le facteur de maintenance de 0,80.<br/><br/>Le chef de chantier doit passer la commande.<br/><br/><strong>Combien de luminaires faut-il au minimum ?</strong>`,
          answer: n, tolerance: 0.4, unit: '',
          pieges: [n - 1, naif],
          hint: 'Calcule le flux total à installer avec les deux facteurs, puis divise-le par le flux d\'un luminaire. L\'éclairement demandé doit être atteint.',
          solution: [
            `Flux total :$$\\begin{aligned} \\Phi_{\\text{tot}} &= \\dfrac{${lieu.E} \\times ${S}}{${fr(U, 2)} \\times 0{,}80} \\\\[8pt] \\Phi_{\\text{tot}} &= ${brut}\\ \\text{lm} \\end{aligned}$$`,
            `Nombre de luminaires :$$\\dfrac{${brut}}{${f}} = ${fr(x, 2)}$$`,
            `On arrondit à l'entier supérieur pour atteindre l'éclairement demandé :$$n = ${n}$$`
          ]
        };
      }
    },
    {
      titre: 'Remplacer l\'éclairage d\'un couloir d\'hôpital',
      type: 'libre',
      source: null,
      enonce: 'Un couloir d\'hôpital compte 20 luminaires fluorescents. Chacun émet 4 200 lm et consomme 80 W. Le service technique veut les remplacer un pour un par des luminaires à LED de 4 200 lm et 30 W.<br/><br/>Le couloir est éclairé 6 000 heures par an. L\'électricité coûte 0,20 € par kWh. Un luminaire à LED posé coûte 90 €.<br/><br/><strong>1. Compare l\'efficacité lumineuse des deux luminaires.<br/>2. Quelle énergie économise-t-on en une année ?<br/>3. En combien de temps le remplacement est-il amorti ?</strong>',
      correction: [
        '<strong>1.</strong> Luminaire fluorescent :$$k = \\dfrac{4\\,200}{80} = 52{,}5\\ \\text{lm/W}$$Luminaire à LED :$$k = \\dfrac{4\\,200}{30} = 140\\ \\text{lm/W}$$Pour le même flux, le luminaire à LED est 2,7 fois plus efficace.',
        '<strong>2.</strong> Puissance économisée :$$20 \\times (80 - 30) = 1\\,000\\ \\text{W} = 1\\ \\text{kW}$$Énergie économisée :$$1 \\times 6\\,000 = 6\\,000\\ \\text{kWh}$$',
        '<strong>3.</strong> Économie annuelle :$$6\\,000 \\times 0{,}20 = 1\\,200\\ \\text{euros}$$Coût des travaux :$$20 \\times 90 = 1\\,800\\ \\text{euros}$$Temps de retour :$$\\dfrac{1\\,800}{1\\,200} = 1{,}5\\ \\text{an}$$Le remplacement est amorti en 18 mois environ.'
      ]
    },
    {
      titre: 'Des bureaux devenus trop sombres',
      type: 'libre',
      source: null,
      enonce: 'Un plateau de bureaux a été conçu pour garder au moins 500 lx, avec un facteur de maintenance de 0,80. Trois ans après la mise en service, les occupants se plaignent. Tu mesures 440 lx en moyenne sur les bureaux. Les luminaires n\'ont jamais été nettoyés.<br/><br/><strong>1. Quel éclairement moyen pouvait-on attendre à la mise en service ?<br/>2. Quelle part de l\'éclairement d\'origine reste-t-il ? Compare avec la prévision.<br/>3. Que proposes-tu, dans l\'ordre ?</strong>',
      correction: [
        '<strong>1.</strong> Éclairement à neuf :$$E_{\\text{neuf}} = \\dfrac{500}{0{,}80} = 625\\ \\text{lx}$$',
        '<strong>2.</strong> Part restante :$$\\dfrac{440}{625} = 70\\ \\%$$Le projet prévoyait au moins 80 %. L\'installation a donc baissé plus que prévu.',
        '<strong>3.</strong> Il faut d\'abord nettoyer les luminaires et remplacer ceux qui sont en panne, puis mesurer de nouveau.<br/><br/>Si l\'éclairement reste inférieur à 500 lx, on vérifie les réglages de gradation et l\'état des parois, puis on remplace les luminaires trop usés. Un plan d\'entretien évite que le problème revienne.'
      ]
    },
    {
      titre: 'Éclairer un parking extérieur',
      type: 'libre',
      source: null,
      enonce: 'Un mât de parking porte un projecteur à 8 m de haut. Son intensité est de 2 000 cd dans toutes les directions étudiées. Le client demande au moins 15 lx au sol à 6 m du pied du mât.<br/><br/><strong>1. Quel est l\'éclairement au pied du mât ?<br/>2. Quelle distance sépare le projecteur du point situé à 6 m du pied ?<br/>3. Quel est l\'éclairement en ce point ? La demande est-elle respectée ?</strong>',
      correction: [
        '<strong>1.</strong> Au pied du mât, le rayon est vertical, donc $\\cos \\alpha = 1$ :$$E = \\dfrac{I}{d^2} = \\dfrac{2\\,000}{8^2} = 31\\ \\text{lx}$$',
        '<strong>2.</strong> Avec le théorème de Pythagore :$$d = \\sqrt{8^2 + 6^2} = 10\\ \\text{m}$$',
        '<strong>3.</strong> Cosinus de l\'angle avec la verticale :$$\\cos \\alpha = \\dfrac{8}{10} = 0{,}8$$Éclairement au sol :$$\\begin{aligned} E &= \\dfrac{I \\times \\cos \\alpha}{d^2} \\\\[8pt] E &= \\dfrac{2\\,000 \\times 0{,}8}{10^2} = 16\\ \\text{lx} \\end{aligned}$$La demande de 15 lx est respectée à neuf, mais presque sans marge. Avec la baisse de flux dans le temps, elle ne le sera plus : il faut un projecteur plus intense.'
      ]
    }
  ],

  probleme: {
    context: 'Une salle de réunion mesure 8 m sur 5 m. Le cahier des charges demande 500 lx sur la table. Les luminaires à LED proposés émettent 4 200 lm pour 32 W. L\'utilance est de 0,55 et le facteur de maintenance de 0,80.<br/><br/>Le client veut des rangées régulières et une puissance installée inférieure à 10 W/m².',
    tasks: [
      'Calculer le flux total à installer.',
      'Calculer le nombre minimal de luminaires.',
      'Proposer une implantation régulière, puis calculer l\'éclairement obtenu une fois la baisse de flux prise en compte.',
      'Calculer la puissance installée par mètre carré et conclure sur les deux demandes du client.'
    ],
    solutions: [
      'Surface :$$S = 8 \\times 5 = 40\\ \\text{m}^2$$Flux total :$$\\begin{aligned} \\Phi_{\\text{tot}} &= \\dfrac{500 \\times 40}{0{,}55 \\times 0{,}80} \\\\[8pt] \\Phi_{\\text{tot}} &= 45\\,455\\ \\text{lm} \\end{aligned}$$',
      'Nombre de luminaires :$$n = \\dfrac{45\\,455}{4\\,200} = 10{,}8$$Il en faut au moins 11.',
      'Avec 11 luminaires, on ne peut pas former de rangées égales. On en pose 12, en 3 rangées de 4, avec 4 luminaires dans la longueur.<br/><br/>Éclairement obtenu :$$\\begin{aligned} E &= \\dfrac{n \\times \\Phi_{\\text{lum}} \\times U \\times F_m}{S} \\\\[8pt] E &= \\dfrac{12 \\times 4\\,200 \\times 0{,}55 \\times 0{,}80}{40} \\\\[8pt] E &= 554\\ \\text{lx} \\end{aligned}$$',
      'Puissance installée :$$12 \\times 32 = 384\\ \\text{W}$$Puissance par mètre carré :$$\\dfrac{384}{40} = 9{,}6\\ \\text{W/m}^2$$L\'éclairement dépasse 500 lx et la puissance reste inférieure à 10 W/m² : les deux demandes sont respectées.'
    ],
    finalAnswer: 'On installe 12 luminaires, en 3 rangées de 4. Ils maintiennent environ 554 lx pour 9,6 W/m². Une gradation permettrait de réduire encore la consommation quand la lumière du jour suffit.'
  }
});
