/* =========================================================
   Spark Learning – data/bts/bts-tests-hypotheses.js
   Maths : tests d\'hypothèses
   ========================================================= */

window.MODULES.push({
  id: 'bts-tests-hypotheses',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Tests d\'hypothèses et conformité',
  subtitle: 'Vérifier une consigne, comparer avant et après des travaux',
  keywords: ['Test d\'hypothèse', 'Hypothèse nulle', 'Risque', 'Zone d\'acceptation', 'Test de conformité', 'Comparaison de moyennes'],

  cours: {
    intro: 'Une école est réglée pour une température moyenne de 19 °C. Dans 36 salles, on trouve en moyenne 19,4 °C.<br/><br/>Faut-il reprendre la régulation, ou cet écart vient-il seulement du hasard des salles mesurées ? Un test d\'hypothèse donne une règle de décision claire, fixée avant de regarder le résultat.',
    principe: 'Un test part d\'une <strong>hypothèse nulle</strong>, notée $H_0$ : tout est normal, la consigne est respectée. On lui oppose une <strong>hypothèse alternative</strong>, notée $H_1$.<br/><br/><strong>L\'idée.</strong> On suppose $H_0$ vraie et on calcule dans quelle zone la moyenne d\'un échantillon doit alors se trouver. Si le résultat observé tombe hors de cette zone, il serait trop rare sous $H_0$ : on rejette cette hypothèse.<br/><br/><strong>Le risque.</strong> Même quand $H_0$ est vraie, le hasard peut donner un résultat extrême. Le <strong>risque de première espèce</strong>, souvent 5 %, est la probabilité de rejeter $H_0$ à tort. On le choisit avant de faire les mesures.<br/><br/><strong>Bilatéral ou unilatéral ?</strong> Si un écart est gênant dans les deux sens, le test est bilatéral. Si un seul sens compte, par exemple une consommation trop élevée, il est unilatéral.<br/><br/><strong>Ce qu\'un test ne dit pas.</strong> Ne pas rejeter $H_0$ ne prouve pas qu\'elle est vraie. Les mesures ne permettent simplement pas de la contredire.',
    diagram: {
      title: 'Test bilatéral au risque de 5 %',
      svg: `
        <svg viewBox="0 0 360 250" role="img" aria-labelledby="th-t th-d">
          <title id="th-t">Zone d\'acceptation et zones de rejet d\'un test bilatéral</title>
          <desc id="th-d">Courbe en cloche de la moyenne d\'échantillon quand l\'hypothèse nulle est vraie, centrée sur la consigne. Au centre, la zone d\'acceptation contient 95 % des cas. De chaque côté, une zone de rejet hachurée contient 2,5 % des cas.</desc>
          <path class="axe" d="M20 190H346"/>
          <path class="trait" d="M31.2 189.4L36.3 189.1L41.3 188.8L46.4 188.3L51.4 187.7L56.5 186.9L61.6 185.8L66.6 184.4L71.7 182.6L76.7 180.4L81.8 177.7L86.9 174.5L91.9 170.6L97 166L102 160.7L107.1 154.6L112.2 147.8L117.2 140.4L122.3 132.3L127.3 123.6L132.4 114.6L137.5 105.5L142.5 96.3L147.6 87.4L152.6 79L157.7 71.4L162.8 64.7L167.8 59.3L172.9 55.3L177.9 52.8L183 52L188.1 52.8L193.1 55.3L198.2 59.3L203.2 64.7L208.3 71.4L213.4 79L218.4 87.4L223.5 96.3L228.5 105.5L233.6 114.6L238.7 123.6L243.7 132.3L248.8 140.4L253.8 147.8L258.9 154.6L264 160.7L269 166L274.1 170.6L279.1 174.5L284.2 177.7L289.3 180.4L294.3 182.6L299.4 184.4L304.4 185.8L309.5 186.9L314.6 187.7L319.6 188.3L324.7 188.8L329.7 189.1L334.8 189.4"/>
          <path class="chaud" d="M92.8 190V169.8M273.2 190V169.8M86.9 190V174.5M279.1 190V174.5M80.9 190V178.3M285.1 190V178.3M74.9 190V181.3M291.1 190V181.3M68.9 190V183.6M297.1 190V183.6M62.9 190V185.4M303.1 190V185.4M57 190V186.8M309 190V186.8M51 190V187.8M315 190V187.8"/>
          <path class="pointille" d="M92.800 190V100M273.200 190V100M183 190V52"/>
          <text class="accent" x="183" y="38" font-size="13" text-anchor="middle">H₀ n\'est pas rejetée : 95 %</text>
          <text class="texte" x="50" y="146" font-size="13" text-anchor="middle">Rejet</text>
          <text class="texte" x="50" y="163" font-size="13" text-anchor="middle">2,5 %</text>
          <text class="texte" x="316" y="146" font-size="13" text-anchor="middle">Rejet</text>
          <text class="texte" x="316" y="163" font-size="13" text-anchor="middle">2,5 %</text>
          <text class="texte" x="183" y="208" font-size="13" text-anchor="middle">μ₀</text>
          <text class="texte" x="92" y="208" font-size="13" text-anchor="middle">μ₀ − 1,96 σ/√n</text>
          <text class="texte" x="274" y="208" font-size="13" text-anchor="middle">μ₀ + 1,96 σ/√n</text>
          <text class="texte-doux" x="183" y="238" font-size="13" text-anchor="middle">Moyenne de l\'échantillon</text>
        </svg>`,
      caption: 'Position attendue de la moyenne de l\'échantillon si la consigne μ₀ est respectée ; un résultat dans une zone rouge conduit à rejeter H₀.'
    },
    definitions: [
      { term: 'Hypothèse nulle $H_0$', def: 'Hypothèse que l\'on garde tant que les mesures ne la contredisent pas. Elle contient une égalité, comme $\\mu = 19$.' },
      { term: 'Hypothèse alternative $H_1$', def: 'Hypothèse retenue si $H_0$ est rejetée : $\\mu \\neq 19$ (bilatéral), $\\mu > 19$ ou $\\mu < 19$ (unilatéral).' },
      { term: 'Risque de première espèce $\\alpha$', def: 'Probabilité de rejeter $H_0$ alors qu\'elle est vraie. C\'est une fausse alerte.' },
      { term: 'Risque de seconde espèce $\\beta$', def: 'Probabilité de ne pas rejeter $H_0$ alors qu\'elle est fausse. C\'est un défaut non détecté. Il diminue quand l\'échantillon est plus grand.' },
      { term: 'Zone d\'acceptation', def: 'Intervalle, centré sur la valeur de $H_0$ dans un test bilatéral, où la moyenne de l\'échantillon doit se trouver pour que $H_0$ ne soit pas rejetée.' },
      { term: 'Différence significative', def: 'Écart trop grand pour être expliqué par le hasard seul, au risque choisi. Un écart significatif n\'est pas forcément un écart important sur le plan technique.' }
    ],
    formulas: [
      { tex: 'u = \\dfrac{\\overline{x} - \\mu_0}{\\dfrac{\\sigma}{\\sqrt{n}}}', legende: 'Test de conformité d\'une moyenne<br/>$\\overline{x}$ : moyenne de l\'échantillon<br/>$\\mu_0$ : valeur de l\'hypothèse nulle<br/>$\\sigma$ : écart-type de la population, ou son estimation si $n$ est grand (30 au moins)<br/>$n$ : taille de l\'échantillon' },
      { tex: '\\left[\\mu_0 - 1{,}96\\,\\dfrac{\\sigma}{\\sqrt{n}}\\ ;\\ \\mu_0 + 1{,}96\\,\\dfrac{\\sigma}{\\sqrt{n}}\\right]', legende: 'Zone d\'acceptation du test bilatéral au risque de 5 %<br/>Règle équivalente : on rejette $H_0$ si $u$ est inférieur à −1,96 ou supérieur à 1,96' },
      { tex: '\\mu_0 + 1{,}645\\,\\dfrac{\\sigma}{\\sqrt{n}}', legende: 'Valeur limite du test unilatéral à droite, au risque de 5 %<br/>On rejette $H_0$ si la moyenne de l\'échantillon dépasse cette limite' },
      { tex: 'u = \\dfrac{\\overline{x}_1 - \\overline{x}_2}{\\sqrt{\\dfrac{\\sigma_1^2}{n_1} + \\dfrac{\\sigma_2^2}{n_2}}}', legende: 'Comparaison de deux moyennes, avec deux grands échantillons indépendants<br/>L\'hypothèse nulle est $\\mu_1 = \\mu_2$' }
    ],
    method: {
      title: 'Rédiger un test d\'hypothèse',
      steps: [
        'Écrire les deux hypothèses avec les données du problème et choisir un test bilatéral ou unilatéral.',
        'Fixer le risque, souvent 5 %, et relever le coefficient : 1,96 en bilatéral, 1,645 en unilatéral.',
        'Calculer la zone d\'acceptation, ou la valeur limite, en supposant $H_0$ vraie.',
        'Énoncer la règle de décision avant d\'utiliser le résultat de l\'échantillon.',
        'Comparer la moyenne de l\'échantillon à cette zone, puis rejeter ou non $H_0$.',
        'Conclure par une phrase sur l\'installation, en rappelant le risque.'
      ]
    },
    example: {
      statement: 'La consigne d\'une école est une température moyenne de 19 °C. On mesure 36 salles tirées au hasard : la moyenne est de 19,4 °C. L\'écart-type est connu et vaut 0,9 °C.<br/><br/>Au risque de 5 %, la consigne est-elle respectée ?',
      steps: [
        'Hypothèses. Une école trop chaude ou trop froide pose problème : le test est bilatéral.$$H_0 : \\mu = 19 \\qquad H_1 : \\mu \\neq 19$$',
        'Marge autour de la consigne, si $H_0$ est vraie :$$1{,}96 \\times \\dfrac{0{,}9}{\\sqrt{36}} = 0{,}29\\ \\text{°C}$$',
        'Zone d\'acceptation, en °C :$$[19 - 0{,}29\\ ;\\ 19 + 0{,}29] = [18{,}71\\ ;\\ 19{,}29]$$',
        'Règle de décision : si la moyenne de l\'échantillon est dans cet intervalle, on ne rejette pas $H_0$. Sinon, on rejette $H_0$.',
        'Décision : 19,4 est hors de l\'intervalle. On rejette $H_0$.'
      ],
      answer: 'Au risque de 5 %, la température moyenne n\'est pas conforme à la consigne : l\'école est trop chauffée. L\'écart de 0,4 °C n\'est pas dû au seul hasard des salles mesurées.'
    },
    piege: '<strong>Centrer la zone d\'acceptation sur la moyenne mesurée.</strong> Un intervalle centré sur 19,4 °C est un intervalle de confiance. Il répond à une autre question : où se trouve la vraie moyenne ?<br/><br/>Dans un test, on suppose $H_0$ vraie : la zone est donc centrée sur la consigne, 19 °C, et on regarde si la mesure tombe dedans. Écris la zone avant d\'utiliser la mesure et tu éviteras la confusion.',
    recap: [
      'On suppose $H_0$ vraie, on calcule où la moyenne de l\'échantillon doit se trouver, puis on compare.',
      'Le risque de 5 % est la probabilité de rejeter $H_0$ à tort.',
      'Au risque de 5 %, le coefficient est 1,96 en bilatéral et 1,645 en unilatéral.',
      'Ne pas rejeter $H_0$ ne prouve pas qu\'elle est vraie.',
      'Un écart peut être significatif sans être important : le technicien juge aussi l\'effet concret.'
    ]
  },

  quiz: [
    {
      q: 'Un exploitant veut vérifier que la température moyenne d\'un immeuble est conforme à la consigne de 19 °C. Il mesure une moyenne de 19,3 °C dans son échantillon. Quelle est l\'hypothèse nulle ?',
      options: ['$\\mu = 19{,}3$', '$\\mu \\neq 19$', '$\\mu = 19$', '$\\overline{x} = 19$'],
      answer: 2,
      correction: 'L\'hypothèse nulle affirme que la consigne est respectée dans tout l\'immeuble. Elle porte sur la moyenne de la population $\\mu$, inconnue, et non sur la moyenne de l\'échantillon, que l\'on connaît déjà.'
    },
    {
      q: 'On teste si une eau est produite à 60 °C en moyenne. L\'écart-type est de 2 °C et l\'échantillon compte 25 mesures. Quelle est la zone d\'acceptation du test bilatéral au risque de 5 % ?',
      options: ['[59,2 ; 60,8]', '[56,1 ; 63,9]', '[59,6 ; 60,4]', '[59,3 ; 60,7]'],
      answer: 0,
      correction: 'Marge :$$1{,}96 \\times \\dfrac{2}{\\sqrt{25}} = 0{,}8\\ \\text{°C}$$[56,1 ; 63,9] oublie la racine de $n$ ; [59,6 ; 60,4] oublie le coefficient 1,96 ; [59,3 ; 60,7] utilise 1,645, réservé au test unilatéral.'
    },
    {
      q: 'La zone d\'acceptation d\'un test est [59,2 ; 60,8]. L\'échantillon a une moyenne de 60,5 °C. Que peut-on conclure ?',
      options: [
        'On rejette $H_0$, car 60,5 est différent de 60',
        'On a prouvé que la moyenne est exactement de 60 °C',
        'On rejette $H_1$ avec une certitude de 95 %',
        'On ne rejette pas $H_0$ : l\'écart peut venir du hasard'
      ],
      answer: 3,
      correction: '60,5 est dans la zone d\'acceptation. Un écart de 0,5 °C est courant avec cet échantillon, même si la consigne est respectée. Cela ne prouve pas que la moyenne vaut exactement 60 °C.'
    },
    {
      q: 'Que représente le risque de 5 % d\'un test de conformité ?',
      options: [
        'La part des appareils non conformes dans l\'installation',
        'La probabilité de déclarer non conforme une installation conforme',
        'La probabilité de déclarer conforme une installation non conforme',
        'L\'incertitude des appareils de mesure utilisés'
      ],
      answer: 1,
      correction: 'C\'est le risque de première espèce : rejeter $H_0$ alors qu\'elle est vraie. Déclarer conforme une installation qui ne l\'est pas est le risque de seconde espèce, qui n\'est pas fixé à 5 %.'
    },
    {
      q: 'Un fournisseur annonce une perte de charge moyenne de 50 Pa pour ses filtres. Le client craint qu\'elle soit plus élevée. Quelle hypothèse alternative doit-il choisir ?',
      options: ['$\\mu = 50$', '$\\mu > 50$', '$\\mu \\neq 50$', '$\\mu < 50$'],
      answer: 1,
      correction: 'Seul un dépassement gêne le client : le test est unilatéral à droite. Une perte de charge plus faible serait une bonne nouvelle, donc $\\mu \\neq 50$ ne correspond pas à sa crainte.'
    },
    {
      q: 'Avec les mêmes mesures, on passe d\'un risque de 5 % à un risque de 1 %. Que se passe-t-il ?',
      options: [
        'La zone d\'acceptation s\'élargit',
        'La zone d\'acceptation se resserre',
        'La zone d\'acceptation se déplace vers la mesure',
        'La zone d\'acceptation reste identique'
      ],
      answer: 0,
      correction: 'On veut rejeter à tort moins souvent, donc on rejette plus difficilement : le coefficient passe de 1,96 à 2,58. En contrepartie, un vrai défaut risque davantage de passer inaperçu.'
    },
    {
      q: 'Une consigne de pression est de 50 kPa. Sur 36 mesures, la moyenne est de 52 kPa. L\'écart-type est de 6 kPa. Que vaut la variable de test $u$ ?',
      options: ['0,33', '12', '2', '0,06'],
      answer: 2,
      correction: 'On divise l\'écart par $\\dfrac{\\sigma}{\\sqrt{n}} = \\dfrac{6}{6} = 1$ :$$u = \\dfrac{52 - 50}{1} = 2$$Cette valeur dépasse 1,96 : au risque de 5 %, la consigne n\'est pas respectée. La valeur 0,33 oublie la racine de $n$.'
    },
    {
      q: 'On compare la consommation quotidienne moyenne d\'un bâtiment avant et après le réglage de sa régulation. Quelle est l\'hypothèse nulle ?',
      options: [
        'La consommation moyenne a baissé',
        'La consommation moyenne est nulle',
        'Les deux échantillons ont la même moyenne',
        'Les deux consommations moyennes sont égales'
      ],
      answer: 3,
      correction: 'L\'hypothèse nulle est l\'absence d\'effet : $\\mu_1 = \\mu_2$. Elle porte sur les moyennes des deux populations. Les moyennes des échantillons, elles, sont presque toujours un peu différentes.'
    },
    {
      q: 'Avec 2 500 mesures, un test montre que la température moyenne dépasse la consigne de 0,1 °C, de façon significative. Que doit penser l\'exploitant ?',
      options: [
        'L\'écart est grave, puisqu\'il est significatif',
        'L\'écart existe, mais son effet concret est faible',
        'L\'écart est dû au hasard, puisqu\'il est très petit',
        'Le test n\'est pas valable avec autant de mesures'
      ],
      answer: 1,
      correction: 'Avec un très grand échantillon, le test détecte des écarts minuscules. « Significatif » veut dire que le hasard ne suffit pas à l\'expliquer, pas que l\'écart compte pour le confort ou la facture.'
    },
    {
      q: 'Dans un test unilatéral à droite, au risque de 5 %, la limite est de 1,645. On obtient $u = 1{,}8$. Quelle est la décision ?',
      options: [
        'Rejeter $H_0$, car 1,8 dépasse 1,645',
        'Ne pas rejeter $H_0$, car 1,8 est inférieur à 1,96',
        'Refaire le test, car 1,8 est entre 1,645 et 1,96',
        'Ne pas rejeter $H_0$, car 1,8 est positif'
      ],
      answer: 0,
      correction: 'Le test est unilatéral : la limite est 1,645. La valeur 1,96 est réservée au test bilatéral. Choisir le type de test après avoir vu le résultat fausserait le risque.'
    }
  ],

  exercices: [
    {
      titre: 'Limite haute d\'une zone d\'acceptation',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Une bibliothèque doit être maintenue en moyenne à', u: '°C', m: [19, 21], s: [0.8, 1.8], o: 'des relevés de température', but: 'au confort et à la conservation des livres' },
          { t: 'Le réseau de chauffage d\'un hôpital doit garder en moyenne une pression différentielle de', u: 'kPa', m: [30, 45], s: [3, 6], o: 'des relevés de pression', but: 'à l\'équilibrage des colonnes' },
          { t: 'Le condenseur d\'un groupe froid doit travailler en moyenne à', u: '°C', m: [38, 44], s: [1.5, 3], o: 'des relevés de température', but: 'au rendement du groupe' }
        ]);
        let m, s, n, e, ans, pieges;
        do {
          m = rand(cas.m[0], cas.m[1]); s = randFloat(cas.s[0], cas.s[1], 1); n = pick([36, 49, 64, 81, 100]);
          e = parseFloat((1.96 * s / Math.sqrt(n)).toFixed(2)); ans = parseFloat((m + e).toFixed(2));
          pieges = [m - e, m + 1.96 * s, m + s / Math.sqrt(n), m + 1.645 * s / Math.sqrt(n)];
        } while (pieges.some(p => Math.abs(p - ans) < 0.025));
        return {
          statement: `${cas.t} ${m} ${cas.u}. Un écart dans un sens ou dans l\'autre nuit ${cas.but}. L\'écart-type ${cas.o} est connu : ${nb(s, 1)} ${cas.u}.<br/><br/>Avant une campagne de ${n} mesures, Chloé prépare un test bilatéral au risque de 5 % (coefficient 1,96). Elle calcule la zone où la moyenne de ses mesures devra se trouver si la consigne est respectée.<br/><br/><strong>Quelle est la limite haute de cette zone, en ${cas.u}, arrondie au centième ?</strong>`,
          answer: ans, tolerance: 0.02, unit: cas.u, pieges,
          hint: 'La zone est centrée sur la consigne. Sa demi-largeur dépend de l\'écart-type et de la racine carrée du nombre de mesures.',
          solution: [
            `Hypothèses :$$H_0 : \\mu = ${m} \\qquad H_1 : \\mu \\neq ${m}$$`,
            `Marge si $H_0$ est vraie :$$1{,}96 \\times \\dfrac{${fr(s, 1)}}{\\sqrt{${n}}} = ${fr(e, 2)}\\ \\text{${cas.u}}$$`,
            `Limite haute :$$${m} + ${fr(e, 2)} = ${fr(ans, 2)}\\ \\text{${cas.u}}$$`,
            `La zone d\'acceptation est [${nb(m - e, 2)} ; ${nb(ans, 2)}], en ${cas.u}.`
          ]
        };
      }
    },
    {
      titre: 'Calculer la variable de test',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Le propriétaire d\'un gymnase affirme que l\'air est chauffé à', q: 'en moyenne', u: '°C', m: [15, 17], s: [1, 2], d: [2, 9], o: 'relevés de température' },
          { t: 'Un ballon d\'eau chaude collectif est réglé pour stocker l\'eau à', q: 'en moyenne', u: '°C', m: [58, 62], s: [2, 4], d: [4, 16], o: 'relevés de température' },
          { t: 'Une ventilation est réglée pour extraire', q: 'en moyenne par logement', u: 'm³/h', m: [90, 120], s: [8, 14], d: [15, 50], o: 'mesures de débit' }
        ]);
        let m, s, n, d, x, ans, pieges;
        do {
          m = rand(cas.m[0], cas.m[1]); s = randFloat(cas.s[0], cas.s[1], 1); n = pick([36, 49, 64, 81, 100]);
          d = rand(cas.d[0], cas.d[1]) / 10; x = parseFloat((m + d).toFixed(1));
          ans = parseFloat((d * Math.sqrt(n) / s).toFixed(2));
          pieges = [d / s, d * n / s, d / (s * s / n)];
        } while (ans < 0.8 || ans > 4 || Math.abs(ans - 1.96) < 0.05 || pieges.some(p => Math.abs(p - ans) < 0.06));
        const rej = ans > 1.96;
        return {
          statement: `${cas.t} ${m} ${cas.u} ${cas.q}. Un bureau de contrôle fait ${n} ${cas.o} et trouve une moyenne de ${nb(x, 1)} ${cas.u}. L\'écart-type est connu : ${nb(s, 1)} ${cas.u}.<br/><br/>Pour savoir si le réglage est respecté, il calcule la variable de test, c\'est-à-dire l\'écart à la valeur annoncée, rapporté à $\\dfrac{\\sigma}{\\sqrt{n}}$. Il la comparera ensuite à 1,96.<br/><br/><strong>Quelle est la valeur de cette variable de test, arrondie au centième ?</strong>`,
          answer: ans, tolerance: 0.03, unit: '', pieges,
          hint: 'Calcule d\'abord l\'écart entre la moyenne mesurée et la valeur annoncée. Divise-le par l\'écart-type de la moyenne, qui est plus petit que l\'écart-type des mesures.',
          solution: [
            `Hypothèse nulle : le réglage est respecté, $\\mu = ${m}$.`,
            `Variable de test :$$\\begin{aligned} u &= \\dfrac{\\overline{x} - \\mu_0}{\\sigma} \\times \\sqrt{n} \\\\[8pt] u &= \\dfrac{${fr(x, 1)} - ${m}}{${fr(s, 1)}} \\times \\sqrt{${n}} \\\\[8pt] u &= ${fr(ans, 2)} \\end{aligned}$$`,
            rej ? 'Cette valeur dépasse 1,96 : au risque de 5 %, on rejette l\'hypothèse nulle. Le réglage n\'est pas respecté.' : 'Cette valeur est inférieure à 1,96 : au risque de 5 %, on ne rejette pas l\'hypothèse nulle. L\'écart peut venir du hasard.'
          ]
        };
      }
    },
    {
      titre: 'Jusqu\'où accepter une livraison ?',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Un fabricant annonce une perte de charge moyenne de', f: 'pour ses filtres neufs', u: 'Pa', m: [45, 70], s: [4, 9], o: 'filtres', c: 'une perte de charge plus forte ferait trop consommer le ventilateur' },
          { t: 'Un fabricant annonce une puissance électrique moyenne de', f: 'pour ses circulateurs', u: 'W', m: [35, 60], s: [2, 5], o: 'circulateurs', c: 'une puissance plus forte alourdirait la facture' },
          { t: 'Un fabricant annonce un niveau sonore moyen de', f: 'pour ses unités extérieures', u: 'dB', m: [46, 54], s: [1.5, 3], o: 'unités', c: 'un niveau plus fort gênerait le voisinage' }
        ]);
        let m, s, n, e, ans, pieges;
        do {
          m = rand(cas.m[0], cas.m[1]); s = randFloat(cas.s[0], cas.s[1], 1); n = rand(30, 60);
          e = parseFloat((1.645 * s / Math.sqrt(n)).toFixed(2)); ans = parseFloat((m + e).toFixed(2));
          pieges = [m + 1.96 * s / Math.sqrt(n), m + 1.645 * s, m - e, m + s / Math.sqrt(n)];
        } while (pieges.some(p => Math.abs(p - ans) < 0.04));
        return {
          statement: `${cas.t} ${m} ${cas.u} ${cas.f}, avec un écart-type de ${nb(s, 1)} ${cas.u}. L\'acheteur veut contrôler ${n} ${cas.o} de la livraison : ${cas.c}. Une valeur plus faible, elle, ne pose aucun problème.<br/><br/>Il fait donc un test unilatéral au risque de 5 % (coefficient 1,645). Il refusera la livraison si la moyenne de l\'échantillon dépasse une valeur limite.<br/><br/><strong>Quelle est cette valeur limite, en ${cas.u}, arrondie au centième ?</strong>`,
          answer: ans, tolerance: 0.025, unit: cas.u, pieges,
          hint: 'Suppose que l\'annonce du fabricant est vraie. La limite se trouve au-dessus de la valeur annoncée, d\'une marge qui dépend de la racine carrée de la taille de l\'échantillon.',
          solution: [
            `Hypothèses :$$H_0 : \\mu = ${m} \\qquad H_1 : \\mu > ${m}$$`,
            `Marge au risque de 5 %, d\'un seul côté :$$1{,}645 \\times \\dfrac{${fr(s, 1)}}{\\sqrt{${n}}} = ${fr(e, 2)}\\ \\text{${cas.u}}$$`,
            `Valeur limite :$$${m} + ${fr(e, 2)} = ${fr(ans, 2)}\\ \\text{${cas.u}}$$`,
            `Règle de décision : si la moyenne de l\'échantillon dépasse ${nb(ans, 2)} ${cas.u}, l\'acheteur refuse la livraison.`
          ]
        };
      }
    },
    {
      titre: 'Comparer avant et après une intervention',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Le brûleur d\'un immeuble vient d\'être réglé', g: 'consommation de gaz par jour', u: 'kWh', x: [400, 600], b: [3, 8], s: [8, 14] },
          { t: 'Les condenseurs d\'un supermarché viennent d\'être nettoyés', g: 'consommation électrique par jour', u: 'kWh', x: [700, 1000], b: [3, 8], s: [8, 14] },
          { t: 'La centrale de traitement d\'air d\'un cinéma a reçu une nouvelle régulation', g: 'consommation électrique par jour', u: 'kWh', x: [150, 260], b: [4, 9], s: [9, 15] }
        ]);
        let x1, x2, s1, s2, n1, n2, v, se, ans, pieges;
        do {
          x1 = rand(cas.x[0], cas.x[1]); x2 = Math.round(x1 * (1 - randFloat(cas.b[0], cas.b[1], 1) / 100));
          s1 = Math.round(x1 * rand(cas.s[0], cas.s[1]) / 100); s2 = Math.round(x2 * rand(cas.s[0], cas.s[1]) / 100);
          n1 = rand(30, 50); n2 = rand(30, 50);
          v = s1 * s1 / n1 + s2 * s2 / n2; se = parseFloat(Math.sqrt(v).toFixed(2));
          ans = parseFloat(((x1 - x2) / se).toFixed(2));
          pieges = [(x1 - x2) / v, (x1 - x2) / Math.sqrt(s1 * s1 + s2 * s2), (x1 - x2) / (s1 / Math.sqrt(n1) + s2 / Math.sqrt(n2))];
        } while (Math.abs(ans - 1.645) < 0.06 || pieges.some(p => Math.abs(p - ans) < 0.06));
        return {
          statement: `${cas.t}. Pour vérifier l\'effet de l\'intervention, le gestionnaire compare la ${cas.g}, par des températures extérieures semblables. Avant : ${n1} jours, une moyenne de ${x1} ${cas.u} et un écart-type de ${s1} ${cas.u}. Après : ${n2} jours, une moyenne de ${x2} ${cas.u} et un écart-type de ${s2} ${cas.u}.<br/><br/>Il compare les deux moyennes avec un test unilatéral au risque de 5 %. Il conclura à une baisse si la variable de test dépasse 1,645.<br/><br/><strong>Quelle est la valeur de la variable de test, arrondie au centième ?</strong>`,
          answer: ans, tolerance: 0.03, unit: '', pieges,
          hint: 'Le dénominateur est une racine carrée. Sous la racine, additionne les deux variances, c\'est-à-dire les carrés des écarts-types, chacune divisée par son nombre de jours.',
          solution: [
            'Hypothèse nulle : la consommation moyenne n\'a pas changé, $\\mu_1 = \\mu_2$. Hypothèse alternative : elle a baissé, $\\mu_1 > \\mu_2$.',
            `Écart-type de la différence :$$\\begin{aligned} \\sigma_{\\text{d}} &= \\sqrt{\\dfrac{${s1}^2}{${n1}} + \\dfrac{${s2}^2}{${n2}}} \\\\[8pt] \\sigma_{\\text{d}} &= ${fr(se, 2)}\\ \\text{kWh} \\end{aligned}$$`,
            `Variable de test :$$u = \\dfrac{${x1} - ${x2}}{${fr(se, 2)}} = ${fr(ans, 2)}$$`,
            ans > 1.645 ? 'Cette valeur dépasse 1,645 : au risque de 5 %, on conclut que la consommation moyenne a baissé.' : 'Cette valeur est inférieure à 1,645 : au risque de 5 %, les mesures ne suffisent pas pour affirmer que la consommation a baissé.'
          ]
        };
      }
    },
    {
      titre: 'Le débit d\'une cuisine est-il conforme ?',
      type: 'libre',
      source: null,
      enonce: 'Le cahier des charges d\'une résidence demande un débit moyen d\'extraction de 75 m³/h en cuisine. Un débit trop faible assainit mal ; un débit trop fort fait perdre de la chaleur. Le débit suit une loi normale d\'écart-type 6 m³/h.<br/><br/>Une technicienne mesure 40 cuisines tirées au hasard. Elle trouve une moyenne de 73,6 m³/h.<br/><br/><strong>1. Écris les deux hypothèses du test et justifie le choix d\'un test bilatéral.<br/>2. Calcule la zone d\'acceptation au risque de 5 %, au dixième, puis énonce la règle de décision.<br/>3. Conclus.<br/>4. Peut-on affirmer que le débit moyen est exactement de 75 m³/h ?</strong>',
      correction: [
        '<strong>1.</strong> $$H_0 : \\mu = 75 \\qquad H_1 : \\mu \\neq 75$$Un écart est gênant dans les deux sens, trop faible ou trop fort : le test est bilatéral.',
        '<strong>2.</strong> Si $H_0$ est vraie, la marge au risque de 5 % est :$$1{,}96 \\times \\dfrac{6}{\\sqrt{40}} = 1{,}9\\ \\text{m}^3\\text{/h}$$La zone d\'acceptation est [73,1 ; 76,9], en m³/h.<br/><br/>Règle de décision : si la moyenne de l\'échantillon est dans cet intervalle, on ne rejette pas $H_0$. Sinon, on rejette $H_0$ et on accepte $H_1$.',
        '<strong>3.</strong> La moyenne mesurée, 73,6 m³/h, est dans la zone d\'acceptation. Au risque de 5 %, on ne rejette pas $H_0$ : le débit moyen peut être considéré comme conforme.',
        '<strong>4.</strong> Non. Le test montre seulement que les mesures ne contredisent pas 75 m³/h. Une moyenne réelle de 74 m³/h, par exemple, serait aussi compatible avec ces mesures. Un échantillon plus grand permettrait de mieux trancher.'
      ]
    },
    {
      titre: 'Un lot de soupapes à refuser ?',
      type: 'libre',
      source: null,
      enonce: 'Un fournisseur garantit que 4 % au plus de ses soupapes de sécurité sont mal tarées. Une entreprise en essaie 200, tirées au hasard dans une très grande livraison : 14 sont mal tarées.<br/><br/>Elle veut savoir si elle peut contester la livraison. Pour une proportion $p$, on admet que la fréquence observée suit à peu près une loi normale d\'écart-type $\\sqrt{\\dfrac{p(1-p)}{n}}$. Au risque de 5 %, le coefficient du test unilatéral est 1,645.<br/><br/><strong>1. Écris les hypothèses du test.<br/>2. Calcule la fréquence limite, au millième.<br/>3. Compare-la à la fréquence observée et conclus.<br/>4. Quel est le risque pris par l\'entreprise en contestant la livraison ?</strong>',
      correction: [
        '<strong>1.</strong> L\'entreprise ne s\'inquiète que d\'une proportion trop forte :$$H_0 : p = 0{,}04 \\qquad H_1 : p > 0{,}04$$',
        '<strong>2.</strong> Écart-type de la fréquence si $H_0$ est vraie :$$\\sqrt{\\dfrac{0{,}04 \\times 0{,}96}{200}} = 0{,}0139$$Fréquence limite :$$0{,}04 + 1{,}645 \\times 0{,}0139 = 0{,}063$$',
        '<strong>3.</strong> Fréquence observée :$$f = \\dfrac{14}{200} = 0{,}070$$Elle dépasse 0,063 : on rejette $H_0$. Au risque de 5 %, la proportion de soupapes mal tarées est supérieure à 4 %. L\'entreprise peut contester la livraison.',
        '<strong>4.</strong> Si le lot était en réalité conforme, avec exactement 4 % de soupapes mal tarées, elle aurait environ 5 % de chances d\'obtenir un échantillon aussi mauvais et de contester à tort.'
      ]
    }
  ],

  probleme: {
    context: 'Une société de maintenance a repris la régulation d\'un immeuble de bureaux. Elle a promis une consommation moyenne de chauffage de 285 kWh par jour, à météo comparable.<br/><br/>Avant l\'intervention, sur 40 jours, la moyenne était de 312 kWh par jour, avec un écart-type de 36 kWh. Après, sur 40 jours de température extérieure semblable, la moyenne est de 295 kWh par jour, avec un écart-type de 32 kWh. On utilise ces écarts-types comme estimations de ceux des populations. Tous les tests sont faits au risque de 5 %, avec le coefficient 1,645 pour un test unilatéral.',
    tasks: [
      'Le client veut savoir si la consommation moyenne a baissé. Écrire les hypothèses du test.',
      'Calculer la variable de test $u$, au centième, et conclure.',
      'Le client pense maintenant que la promesse de 285 kWh par jour n\'est pas tenue. Écrire les hypothèses de ce second test.',
      'Calculer la valeur limite de la moyenne sur 40 jours, au dixième, et conclure.',
      'Rédiger une réponse au client en deux ou trois phrases. Pourquoi préciser « à température extérieure semblable » ?'
    ],
    solutions: [
      'On note $\\mu_1$ la moyenne avant et $\\mu_2$ la moyenne après :$$H_0 : \\mu_1 = \\mu_2 \\qquad H_1 : \\mu_1 > \\mu_2$$',
      'Écart-type de la différence :$$\\begin{aligned} \\sigma_{\\text{d}} &= \\sqrt{\\dfrac{36^2}{40} + \\dfrac{32^2}{40}} \\\\[8pt] \\sigma_{\\text{d}} &= \\sqrt{32{,}4 + 25{,}6} = 7{,}62 \\end{aligned}$$Variable de test :$$u = \\dfrac{312 - 295}{7{,}62} = 2{,}23$$Cette valeur dépasse 1,645 : on rejette $H_0$. Au risque de 5 %, la consommation moyenne a baissé.',
      'Le client craint une consommation supérieure à la promesse :$$H_0 : \\mu_2 = 285 \\qquad H_1 : \\mu_2 > 285$$',
      'Valeur limite :$$285 + 1{,}645 \\times \\dfrac{32}{\\sqrt{40}} = 293{,}3\\ \\text{kWh}$$La moyenne observée, 295 kWh, dépasse cette limite : on rejette $H_0$. Au risque de 5 %, la promesse n\'est pas tenue.',
      'Réponse possible : « L\'intervention a fait baisser la consommation : 295 kWh par jour en moyenne au lieu de 312, et cet écart est trop grand pour être attribué au hasard, au risque de 5 %. En revanche, l\'objectif de 285 kWh par jour n\'est pas atteint. »<br/><br/>La consommation de chauffage dépend d\'abord du froid extérieur. Si la seconde période avait été plus douce, la baisse pourrait venir de la météo et non de la régulation. Le test compare deux moyennes ; il ne dit rien de la cause.'
    ],
    finalAnswer: 'La baisse de 17 kWh par jour est significative, mais la moyenne reste au-dessus de la promesse de 285 kWh par jour. Les deux tests répondent à deux questions différentes : « y a-t-il un effet ? » et « l\'objectif est-il atteint ? ».'
  }
});
