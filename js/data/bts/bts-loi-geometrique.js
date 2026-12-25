/* =========================================================
   Spark Learning – data/bts/bts-loi-geometrique.js
   Maths : loi géométrique
   ========================================================= */

window.MODULES.push({
  id: 'bts-loi-geometrique',
  level: 3, subject: 'maths',
  programmes: ['gcb'],
  title: 'Loi géométrique',
  subtitle: 'Rang de la première panne, de la première réussite',
  keywords: ['Loi géométrique', 'Épreuve de Bernoulli', 'Rang du premier succès', 'Espérance', 'Absence de mémoire', 'Démarrage'],

  cours: {
    intro: 'Un brûleur se met en sécurité de temps en temps au démarrage. L\'exploitant a relevé que cela arrive pour 2 démarrages sur 100.<br/><br/>Au bout de combien de démarrages faut-il s\'attendre au premier incident ? Quelle chance a-t-on de passer 30 démarrages sans problème ? La loi géométrique répond à ces questions.',
    principe: 'On répète la même épreuve, qui n\'a que deux issues, jusqu\'à obtenir pour la première fois l\'événement surveillé. La variable $X$ est le <strong>rang</strong> de cette première fois : 1, 2, 3, et ainsi de suite.<br/><br/><strong>Vocabulaire.</strong> L\'événement surveillé s\'appelle le « succès », même s\'il s\'agit d\'une panne. Sa probabilité est $p$ ; celle du contraire est $1 - p$.<br/><br/><strong>Construire la formule.</strong> Si le premier succès arrive au rang $k$, c\'est qu\'il y a eu $k - 1$ échecs, puis un succès. Les épreuves sont indépendantes, donc on multiplie ces probabilités.<br/><br/><strong>Géométrique ou binomiale ?</strong> La loi binomiale compte les succès dans un nombre d\'épreuves fixé à l\'avance. La loi géométrique donne le rang du premier succès, sans nombre d\'épreuves fixé.',
    diagram: {
      title: 'Rang du premier succès, pour une probabilité de 0,25',
      svg: `
        <svg viewBox="0 0 360 250" role="img" aria-labelledby="lg-t lg-d">
          <title id="lg-t">Diagramme en bâtons de la loi géométrique de paramètre 0,25</title>
          <desc id="lg-d">En abscisse le rang du premier succès, de 1 à 10 ; en ordonnée la probabilité. Le premier bâton vaut 0,25, puis chaque bâton vaut les trois quarts du précédent. L\'espérance, 4, est repérée par un trait pointillé.</desc>
          <path class="axe" d="M46 20V204H350"/>
          <path class="axe" d="M42 144H46M42 84H46M42 24H46"/>
          <path class="pointille" d="M166 204V52"/>
          <path class="trait" d="M76 204V54.0M106 204V91.5M136 204V119.6M166 204V140.7M196 204V156.5M226 204V168.4M256 204V177.3M286 204V184.0M316 204V189.0M346 204V192.7"/>
          <circle class="point" cx="76" cy="54.0" r="4"/>
          <circle class="point" cx="106" cy="91.5" r="4"/>
          <circle class="point" cx="136" cy="119.6" r="4"/>
          <circle class="point" cx="166" cy="140.7" r="4"/>
          <circle class="point" cx="196" cy="156.5" r="4"/>
          <circle class="point" cx="226" cy="168.4" r="4"/>
          <circle class="point" cx="256" cy="177.3" r="4"/>
          <circle class="point" cx="286" cy="184.0" r="4"/>
          <circle class="point" cx="316" cy="189.0" r="4"/>
          <circle class="point" cx="346" cy="192.7" r="4"/>
          <text class="texte" x="76" y="221" font-size="13" text-anchor="middle">1</text>
          <text class="texte" x="106" y="221" font-size="13" text-anchor="middle">2</text>
          <text class="texte" x="136" y="221" font-size="13" text-anchor="middle">3</text>
          <text class="texte" x="166" y="221" font-size="13" text-anchor="middle">4</text>
          <text class="texte" x="196" y="221" font-size="13" text-anchor="middle">5</text>
          <text class="texte" x="226" y="221" font-size="13" text-anchor="middle">6</text>
          <text class="texte" x="256" y="221" font-size="13" text-anchor="middle">7</text>
          <text class="texte" x="286" y="221" font-size="13" text-anchor="middle">8</text>
          <text class="texte" x="316" y="221" font-size="13" text-anchor="middle">9</text>
          <text class="texte" x="346" y="221" font-size="13" text-anchor="middle">10</text>
          <text class="texte" x="38" y="148" font-size="13" text-anchor="end">0,1</text>
          <text class="texte" x="38" y="88" font-size="13" text-anchor="end">0,2</text>
          <text class="texte" x="38" y="28" font-size="13" text-anchor="end">0,3</text>
          <text class="texte" x="88" y="50" font-size="13">0,25</text>
          <text class="accent" x="174" y="62" font-size="13">Espérance : rang 4</text>
          <text class="texte-doux" x="54" y="24" font-size="13">P(X = k)</text>
          <text class="texte-doux" x="350" y="243" font-size="13" text-anchor="end">Rang k du premier succès</text>
        </svg>`,
      caption: 'Le rang 1 est toujours le plus probable ; les probabilités diminuent ensuite, chacune valant 0,75 fois la précédente.'
    },
    definitions: [
      { term: 'Épreuve de Bernoulli', def: 'Expérience à deux issues : succès, avec la probabilité $p$, ou échec, avec la probabilité $1 - p$.' },
      { term: 'Loi géométrique de paramètre $p$', def: 'Loi du rang $X$ du premier succès quand on répète, de façon indépendante, la même épreuve de Bernoulli.' },
      { term: 'Espérance $E(X)$', def: 'Rang moyen du premier succès, si l\'on recommence l\'expérience un grand nombre de fois.' },
      { term: 'Absence de mémoire', def: 'Les échecs passés ne changent pas la suite. Après 100 démarrages sans incident, le 101ᵉ a la même probabilité d\'incident que le premier.' },
      { term: 'Conditions d\'emploi', def: 'Deux issues, une probabilité $p$ constante et des épreuves indépendantes. Un appareil qui s\'use ne remplit pas la deuxième condition.' }
    ],
    formulas: [
      { tex: 'P(X = k) = (1 - p)^{k-1} \\times p', legende: '$X$ : rang du premier succès<br/>$k$ : rang étudié (1, 2, 3…)<br/>$p$ : probabilité du succès à chaque épreuve' },
      { tex: 'P(X > k) = (1 - p)^{k}', legende: 'Probabilité de n\'avoir aucun succès pendant les $k$ premières épreuves' },
      { tex: 'P(X \\leq k) = 1 - (1 - p)^{k}', legende: 'Probabilité d\'avoir le premier succès au plus tard au rang $k$' },
      { tex: 'E(X) = \\dfrac{1}{p} \\qquad \\sigma(X) = \\dfrac{\\sqrt{1 - p}}{p}', legende: '$E(X)$ : rang moyen du premier succès<br/>$\\sigma(X)$ : écart-type du rang' }
    ],
    method: {
      title: 'Utiliser la loi géométrique',
      steps: [
        'Décrire l\'épreuve et ses deux issues, puis dire ce qu\'on appelle « succès ».',
        'Justifier : l\'épreuve est répétée de façon indépendante, avec la même probabilité $p$, et $X$ est le rang du premier succès. Donc $X$ suit la loi géométrique de paramètre $p$.',
        'Traduire la question : « au rang $k$ » donne $P(X = k)$ ; « aucun pendant $k$ épreuves » donne $P(X > k)$ ; « au plus tard au rang $k$ » donne $P(X \\leq k)$.',
        'Calculer, en vérifiant l\'exposant : $k - 1$ pour un rang exact, $k$ pour une série sans succès.',
        'Interpréter le résultat dans la situation.'
      ]
    },
    example: {
      statement: 'À chaque démarrage, un brûleur se met en sécurité avec une probabilité de 0,02. Les démarrages sont indépendants. On note $X$ le rang du premier démarrage avec mise en sécurité.<br/><br/>Calculer la probabilité que la première mise en sécurité ait lieu au 10ᵉ démarrage, puis celle qu\'elle ait lieu pendant les 30 premiers. Donner le rang moyen.',
      steps: [
        '$X$ est le rang du premier « succès » dans une suite d\'épreuves identiques et indépendantes. Elle suit donc la loi géométrique de paramètre $p = 0{,}02$.',
        'Au 10ᵉ démarrage, il y a eu 9 démarrages normaux, puis l\'incident :$$\\begin{aligned} P(X = 10) &= 0{,}98^{9} \\times 0{,}02 \\\\[4pt] P(X = 10) &= 0{,}8337 \\times 0{,}02 \\\\[4pt] P(X = 10) &= 0{,}0167 \\end{aligned}$$',
        'Pendant les 30 premiers démarrages, on passe par le contraire :$$\\begin{aligned} P(X \\leq 30) &= 1 - 0{,}98^{30} \\\\[4pt] P(X \\leq 30) &= 1 - 0{,}5455 \\\\[4pt] P(X \\leq 30) &= 0{,}4545 \\end{aligned}$$',
        'Rang moyen :$$E(X) = \\dfrac{1}{0{,}02} = 50$$'
      ],
      answer: 'La première mise en sécurité arrive au 10ᵉ démarrage dans 1,7 % des cas et pendant les 30 premiers dans 45 % des cas. En moyenne, elle arrive au 50ᵉ démarrage.'
    },
    piege: '<strong>Se tromper d\'exposant.</strong> Pour un succès au rang 10, il y a 9 échecs avant lui : l\'exposant est $k - 1$, pas $k$.<br/><br/>Pour une série de 10 épreuves sans succès, les 10 sont des échecs : l\'exposant est alors $k$. En cas de doute, écris la suite des issues avec les lettres E (échec) et S (succès), puis compte les E.',
    recap: [
      'La loi géométrique donne le rang du premier succès dans une suite d\'épreuves identiques et indépendantes.',
      '$P(X = k) = (1 - p)^{k-1} \\times p$ : $k - 1$ échecs, puis un succès.',
      'La probabilité de n\'avoir aucun succès en $k$ épreuves est $(1 - p)^{k}$.',
      'Le premier succès arrive en moyenne au rang $\\dfrac{1}{p}$, mais le rang le plus probable est toujours le rang 1.',
      'La loi est sans mémoire : elle ne convient pas à un appareil qui s\'use.'
    ]
  },

  quiz: [
    {
      q: 'Quelle variable peut suivre une loi géométrique ?',
      options: [
        'Le nombre de pannes d\'un brûleur sur 50 démarrages',
        'La durée de vie d\'un ventilateur, en heures',
        'La température relevée chaque matin dans une chaufferie',
        'Le rang du premier démarrage raté d\'un brûleur'
      ],
      answer: 3,
      correction: 'La loi géométrique donne un rang : celui de la première réalisation. Le nombre de pannes sur 50 démarrages suit une loi binomiale, car le nombre d\'épreuves est fixé à l\'avance.'
    },
    {
      q: 'Une électrovanne se bloque avec une probabilité de 0,1 à chaque ouverture. Quelle est la probabilité qu\'elle se bloque pour la première fois à la 4ᵉ ouverture ?',
      options: ['0,0656', '0,0729', '0,0009', '0,4000'],
      answer: 1,
      correction: 'Trois ouvertures normales, puis un blocage : $0{,}9^3 \\times 0{,}1 = 0{,}0729$. Un exposant 4 au lieu de 3 donne 0,0656.'
    },
    {
      q: 'Un groupe électrogène échoue à un essai de démarrage sur 20. Au bout de combien d\'essais, en moyenne, le premier échec arrive-t-il ?',
      options: ['5 essais', '19 essais', '20 essais', '95 essais'],
      answer: 2,
      correction: 'La probabilité d\'échec est $p = 0{,}05$, donc $E(X) = \\dfrac{1}{0{,}05} = 20$. La valeur 19 oublie de compter l\'essai où l\'échec se produit.'
    },
    {
      q: 'À chaque soudure, un apprenti laisse une fuite avec une probabilité de 0,2. Quelle est la probabilité que ses 5 premières soudures soient toutes étanches ?',
      options: ['0,33', '0,41', '0,67', '0,08'],
      answer: 0,
      correction: 'Aucune fuite en 5 soudures : $0{,}8^5 = 0{,}33$. La valeur 0,41 est $0{,}8^4$, donc 4 soudures seulement ; 0,67 est la probabilité du contraire, avoir au moins une fuite.'
    },
    {
      q: 'Un brûleur a une probabilité de 0,02 de se mettre en sécurité à chaque démarrage. Il vient de réussir 100 démarrages de suite. Selon le modèle géométrique, quelle est la probabilité d\'un incident au démarrage suivant ?',
      options: [
        'Plus de 0,02, car l\'incident a trop tardé',
        'Exactement 0,02, car le passé ne compte pas',
        'Moins de 0,02, car le brûleur est fiable',
        'Presque 1, car le rang moyen de 50 est dépassé'
      ],
      answer: 1,
      correction: 'La loi géométrique est sans mémoire : chaque démarrage a la même probabilité d\'incident. L\'idée qu\'un événement « finit par devoir arriver » est une intuition trompeuse.'
    },
    {
      q: 'Une variable $X$ suit la loi géométrique de paramètre 0,02. Quel rang du premier succès est le plus probable ?',
      options: ['Le rang 50', 'Le rang 25', 'Le rang 1', 'Tous les rangs se valent'],
      answer: 2,
      correction: 'Chaque probabilité vaut 0,98 fois la précédente : elles diminuent, donc la première est la plus grande. Le rang 50 est le rang moyen, pas le plus probable.'
    },
    {
      q: 'D\'après un historique, un pressostat se déclenche pour la première fois au 40ᵉ cycle, en moyenne. Quelle probabilité de déclenchement par cycle faut-il prendre ?',
      options: ['0,025', '0,040', '0,400', '0,975'],
      answer: 0,
      correction: 'L\'espérance est l\'inverse de $p$, donc $p = \\dfrac{1}{40} = 0{,}025$. La valeur 0,975 est la probabilité que le pressostat ne se déclenche pas.'
    },
    {
      q: 'Pour quel appareil la loi géométrique est-elle un mauvais modèle du rang de la première panne ?',
      options: [
        'Un relais dont les ratés sont dus au hasard',
        'Un détecteur testé chaque semaine dans les mêmes conditions',
        'Un allumeur dont l\'électrode s\'use à chaque démarrage',
        'Un automate dont chaque redémarrage est indépendant des autres'
      ],
      answer: 2,
      correction: 'La loi géométrique demande une probabilité constante. Avec une électrode qui s\'use, la probabilité de panne augmente au fil des démarrages.'
    },
    {
      q: 'À chaque appel, un technicien a une chance sur deux de joindre le gardien d\'un immeuble. Quelle est la probabilité de le joindre au plus tard au 3ᵉ appel ?',
      options: ['0,125', '0,375', '0,500', '0,875'],
      answer: 3,
      correction: 'On passe par le contraire, trois appels sans réponse : $1 - 0{,}5^3 = 0{,}875$. La valeur 0,125 est la probabilité de le joindre exactement au 3ᵉ appel.'
    }
  ],

  exercices: [
    {
      titre: 'Première panne à un rang donné',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Chaque matin, l\'automate d\'une piscine lance un test de la pompe de filtration. Le test échoue', e: 'test', q: 'le premier échec arrive au' },
          { t: 'Une électrovanne de gaz est essayée plusieurs fois avant la mise en service d\'une chaufferie. À chaque essai, elle reste bloquée', e: 'essai', q: 'le premier blocage arrive au' },
          { t: 'Un technicien contrôle une série de raccords sertis posés par une nouvelle équipe. Un raccord est mal serti', e: 'raccord', q: 'le premier défaut soit trouvé au' }
        ]);
        let p, k, q, ans, pieges;
        do {
          p = rand(4, 15); k = rand(3, 8); q = 1 - p / 100;
          ans = parseFloat((p * q ** (k - 1)).toFixed(2));
          pieges = [p * q ** k, k * p * q ** (k - 1), 100 * q ** (k - 1)];
        } while (pieges.some(x => Math.abs(x - ans) < 0.08));
        return {
          statement: `${cas.t} avec une probabilité de ${p} %, toujours la même, et les résultats sont indépendants.<br/><br/>Le responsable veut savoir s\'il est rare que ${cas.q} ${k}ᵉ ${cas.e} exactement.<br/><br/><strong>Quelle est la probabilité de cet événement ? Donne-la en pourcentage, arrondi au centième.</strong>`,
          answer: ans, tolerance: 0.03, unit: '%', pieges,
          hint: `Écris la suite des résultats jusqu\'au ${k}ᵉ ${cas.e}. Combien de résultats normaux y a-t-il avant le premier problème ?`,
          solution: [
            `Le rang $X$ du premier problème suit la loi géométrique de paramètre $p = ${fr(p / 100, 2)}$. La probabilité du contraire est $1 - p = ${fr(q, 2)}$.`,
            `Il y a ${k - 1} résultats normaux, puis le problème :$$\\begin{aligned} P(X = ${k}) &= (1 - p)^{${k}-1} \\times p \\\\[4pt] P(X = ${k}) &= ${fr(q, 2)}^{${k - 1}} \\times ${fr(p / 100, 2)} \\\\[4pt] P(X = ${k}) &= ${fr(ans / 100, 4)} \\end{aligned}$$soit ${nb(ans, 2)} %.`
          ]
        };
      }
    },
    {
      titre: 'Une période sans incident',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Le brûleur d\'un petit collectif', n: [10, 24], j: [7, 14], e: 'se mette en sécurité', s: 'Le gardien s\'absente' },
          { t: 'Le compresseur d\'une vitrine réfrigérée', n: [40, 80], j: [5, 10], e: 'se bloque', s: 'Le magasin ferme pendant' },
          { t: 'La pompe de relevage des condensats d\'un hôtel', n: [15, 30], j: [10, 20], e: 'ne s\'amorce pas', s: 'Le technicien est en congé pendant' }
        ]);
        let n, j, p, k, q, ans, pieges;
        do {
          n = rand(cas.n[0], cas.n[1]); j = rand(cas.j[0], cas.j[1]); p = rand(1, 6); k = n * j; q = 1 - p / 1000;
          ans = parseFloat((100 * q ** k).toFixed(1));
          pieges = [100 - ans, 100 - k * p / 10, 100 * q ** j];
        } while (ans < 12 || ans > 88 || pieges.some(x => Math.abs(x - ans) < 1));
        return {
          statement: `${cas.t} fait ${n} démarrages par jour. À chaque démarrage, il y a ${p} chance${p > 1 ? 's' : ''} sur 1 000 pour que l\'appareil ${cas.e}. Les démarrages sont indépendants.<br/><br/>${cas.s} ${j} jours, et personne ne pourra intervenir.<br/><br/><strong>Quelle est la probabilité qu\'aucun incident n\'arrive pendant cette période ? Donne-la en pourcentage, arrondi au dixième.</strong>`,
          answer: ans, tolerance: 0.25, unit: '%', pieges,
          hint: 'Commence par compter les démarrages de toute la période. Ils doivent tous se passer normalement.',
          solution: [
            `Nombre de démarrages pendant la période :$$${n} \\times ${j} = ${k}$$`,
            `Probabilité d\'un démarrage normal :$$1 - ${fr(p / 1000, 3)} = ${fr(q, 3)}$$`,
            `Les ${k} démarrages sont tous normaux :$$\\begin{aligned} P(X > ${k}) &= ${fr(q, 3)}^{${k}} \\\\[4pt] P(X > ${k}) &= ${fr(ans / 100, 3)} \\end{aligned}$$soit ${nb(ans, 1)} %.`
          ]
        };
      }
    },
    {
      titre: 'Délai moyen avant le premier incident',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Une chaudière à condensation démarre', n: [20, 50], e: 'l\'allumage échoue', w: 'Le service après-vente' },
          { t: 'Le compresseur d\'un groupe d\'eau glacée démarre', n: [10, 40], e: 'la protection moteur se déclenche', w: 'Le responsable de la maintenance' },
          { t: 'La pompe de relevage d\'une chaufferie démarre', n: [8, 25], e: 'la pompe se désamorce', w: 'L\'exploitant' }
        ]);
        let p, n, ans;
        do { p = pick([1, 2, 4, 5, 8]); n = rand(cas.n[0], cas.n[1]); ans = Math.round(1000 / p / n); } while (ans < 8 || Math.abs(1000 / p / n - ans) > 0.4);
        return {
          statement: `${cas.t} ${n} fois par jour. D\'après l\'historique, ${cas.e} pour ${p} démarrage${p > 1 ? 's' : ''} sur 1 000. On considère que les démarrages sont indépendants et que cette probabilité ne change pas.<br/><br/>${cas.w} veut planifier ses passages et cherche quand attendre le premier incident.<br/><br/><strong>Au bout de combien de jours, en moyenne, arrive-t-il ? Arrondis à l\'unité.</strong>`,
          answer: ans, tolerance: 0.6, unit: 'jours',
          pieges: [1000 / p, 1000 / n, p * n / 10].filter(x => Math.abs(x - ans) > 0.6),
          hint: 'Calcule d\'abord le rang moyen du premier incident, en nombre de démarrages. Convertis ensuite ce nombre en jours.',
          solution: [
            `Le rang $X$ du premier incident suit la loi géométrique de paramètre $p = ${fr(p / 1000, 3)}$. Rang moyen :$$E(X) = \\dfrac{1}{p} = \\dfrac{1}{${fr(p / 1000, 3)}} = ${1000 / p}\\ \\text{démarrages}$$`,
            `Conversion en jours, avec ${n} démarrages par jour :$$\\dfrac{${1000 / p}}{${n}} \\approx ${ans}\\ \\text{jours}$$`,
            'C\'est une moyenne : l\'incident peut arriver bien avant ou bien après.'
          ]
        };
      }
    },
    {
      titre: 'Combien de contrôles prévoir ?',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Sur un chantier, des brasures ont été faites avec un lot de baguettes douteux. On estime que', o: 'brasures', d: 'présentent une fuite', v: 'Le chef de chantier veut en contrôler assez pour trouver le défaut s\'il existe', u: 'brasures', c: 'une brasure qui fuit' },
          { t: 'Un fabricant a rappelé des soupapes de sécurité. Dans le lot livré à une entreprise, on estime que', o: 'soupapes', d: 'sont mal tarées', v: 'Le magasinier les essaie une par une', u: 'soupapes', c: 'une soupape mal tarée' },
          { t: 'Dans une grande résidence, des bouches de ventilation ont été mal réglées. On estime que', o: 'bouches', d: 'ont un débit trop faible', v: 'La technicienne les mesure une par une, dans un ordre tiré au hasard', u: 'bouches', c: 'une bouche mal réglée' }
        ]);
        let p, seuil, x, ans, pieges;
        do {
          p = rand(5, 18); seuil = pick([90, 95]);
          x = Math.log(1 - seuil / 100) / Math.log(1 - p / 100); ans = Math.ceil(x);
          pieges = [Math.floor(x), seuil / p, 100 / p];
        } while (ans - x < 0.05 || ans - x > 0.95 || pieges.some(v => Math.abs(v - ans) < 0.6));
        const q = 1 - p / 100;
        return {
          statement: `${cas.t} ${p} % des ${cas.o} ${cas.d}. ${cas.v}. Le nombre de ${cas.o} est très grand : on considère que chaque contrôle a la même probabilité de révéler un défaut et que les contrôles sont indépendants.<br/><br/><strong>Combien de ${cas.u} faut-il contrôler, au minimum, pour avoir au moins ${seuil} % de chances de trouver ${cas.c} ?</strong>`,
          answer: ans, tolerance: 0.4, unit: cas.u, pieges,
          hint: 'La probabilité de trouver au moins un défaut en $n$ contrôles est 1 moins la probabilité de n\'en trouver aucun. Résous l\'inéquation avec le logarithme népérien, ou essaie des valeurs de $n$.',
          solution: [
            `On cherche $n$ tel que $P(X \\leq n) \\geq ${fr(seuil / 100, 2)}$ :$$\\begin{aligned} 1 - ${fr(q, 2)}^{n} &\\geq ${fr(seuil / 100, 2)} \\\\[4pt] ${fr(q, 2)}^{n} &\\leq ${fr(1 - seuil / 100, 2)} \\end{aligned}$$`,
            `On applique le logarithme népérien. Comme $\\ln(${fr(q, 2)})$ est négatif, l\'inégalité change de sens :$$\\begin{aligned} n &\\geq \\dfrac{\\ln(${fr(1 - seuil / 100, 2)})}{\\ln(${fr(q, 2)})} \\\\[8pt] n &\\geq ${fr(x, 2)} \\end{aligned}$$`,
            `Le nombre de contrôles est entier, donc on arrondit au-dessus :$$n = ${ans}$$`
          ]
        };
      }
    },
    {
      titre: '« Il va bien finir par tomber en panne »',
      type: 'libre',
      source: null,
      enonce: 'Un brûleur a une probabilité de 0,02 de se mettre en sécurité à chaque démarrage. Il vient de faire 100 démarrages sans incident. Le gardien de l\'immeuble s\'inquiète : « Un incident tous les 50 démarrages en moyenne, et déjà 100 sans rien : les 10 prochains sont très risqués. »<br/><br/>On suppose les démarrages indépendants. On note $X$ le rang du premier incident depuis la mise en service.<br/><br/><strong>1. Calcule la probabilité qu\'un brûleur neuf passe ses 10 premiers démarrages sans incident.<br/>2. Calcule la probabilité que ce brûleur passe les 10 prochains sans incident, sachant qu\'il a déjà réussi les 100 premiers.<br/>3. Le gardien a-t-il raison ? Dans quel cas pourrait-il avoir raison ?</strong>',
      correction: [
        '<strong>1.</strong> Dix démarrages normaux de suite :$$P(X > 10) = 0{,}98^{10} = 0{,}817$$',
        '<strong>2.</strong> On cherche la probabilité de dépasser 110 démarrages, sachant que 100 sont déjà passés :$$\\begin{aligned} P_{X>100}(X > 110) &= \\dfrac{P(X > 110)}{P(X > 100)} \\\\[8pt] P_{X>100}(X > 110) &= \\dfrac{0{,}98^{110}}{0{,}98^{100}} \\\\[8pt] P_{X>100}(X > 110) &= 0{,}98^{10} = 0{,}817 \\end{aligned}$$',
        '<strong>3.</strong> Les deux probabilités sont égales : les 100 démarrages réussis ne rendent pas les suivants plus risqués. C\'est l\'absence de mémoire de la loi géométrique.<br/><br/>Le gardien aurait raison si le brûleur s\'usait ou s\'encrassait. La probabilité d\'incident augmenterait alors avec le nombre de démarrages, et la loi géométrique ne conviendrait plus.'
      ]
    }
  ],

  probleme: {
    context: 'La chaufferie d\'un hôpital a un groupe électrogène de secours. Un essai de démarrage a lieu chaque semaine. D\'après l\'historique, un essai échoue avec une probabilité de 0,04. Les essais sont indépendants. On note $X$ le rang du premier essai raté.',
    tasks: [
      'Donner la loi de $X$ en justifiant.',
      'Calculer la probabilité que le premier échec arrive à la 5ᵉ semaine, au millième.',
      'Calculer la probabilité de n\'avoir aucun échec pendant 12 semaines, au millième.',
      'Calculer le nombre moyen de semaines avant le premier échec.',
      'Après le remplacement de la batterie, la probabilité d\'échec tombe à 0,01. Refaire les calculs des questions 3 et 4, puis conclure.'
    ],
    solutions: [
      'Chaque essai a deux issues, réussi ou raté. Les essais sont indépendants et la probabilité d\'un échec est toujours 0,04. $X$ est le rang du premier échec : elle suit la loi géométrique de paramètre $p = 0{,}04$.',
      'Quatre essais réussis, puis un échec :$$\\begin{aligned} P(X = 5) &= 0{,}96^{4} \\times 0{,}04 \\\\[4pt] P(X = 5) &= 0{,}034 \\end{aligned}$$',
      'Les 12 essais sont réussis :$$P(X > 12) = 0{,}96^{12} = 0{,}613$$',
      'Rang moyen du premier échec :$$E(X) = \\dfrac{1}{0{,}04} = 25\\ \\text{semaines}$$',
      'Avec $p = 0{,}01$ :$$\\begin{aligned} P(X > 12) &= 0{,}99^{12} = 0{,}886 \\\\[4pt] E(X) &= \\dfrac{1}{0{,}01} = 100\\ \\text{semaines} \\end{aligned}$$La probabilité de passer 12 semaines sans échec monte de 61 % à 89 %, et le délai moyen est multiplié par 4.'
    ],
    finalAnswer: 'Le remplacement de la batterie est efficace : le premier échec est attendu en moyenne au bout de 100 semaines au lieu de 25. Le risque n\'est pas nul pour autant : il reste 11 % de chances d\'avoir au moins un essai raté en 12 semaines.'
  }
});
