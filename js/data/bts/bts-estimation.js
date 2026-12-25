/* =========================================================
   Spark Learning – data/bts/bts-estimation.js
   Maths : estimation et intervalles de confiance
   ========================================================= */

window.MODULES.push({
  id: 'bts-estimation',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Estimation et intervalles de confiance',
  subtitle: 'De l\'échantillon à la population : moyenne, écart-type, proportion',
  keywords: ['Échantillon', 'Estimation ponctuelle', 'Intervalle de confiance', 'Marge d\'erreur', 'Écart-type corrigé', 'Proportion'],

  cours: {
    intro: 'Un hôtel de 300 chambres vient d\'être livré. Il faut contrôler le débit d\'air extrait dans les salles d\'eau, mais mesurer les 300 bouches prendrait des jours. Le technicien en mesure 64, choisies au hasard.<br/><br/>Que peut-il affirmer sur l\'ensemble de l\'hôtel ? Et avec quelle marge d\'erreur ? C\'est l\'objet de l\'estimation.',
    principe: 'On connaît un <strong>échantillon</strong> et on veut décrire la <strong>population</strong> entière. Un autre échantillon aurait donné une moyenne un peu différente : le résultat dépend du hasard du tirage.<br/><br/><strong>Estimation ponctuelle.</strong> On prend une seule valeur comme meilleure estimation. La moyenne de l\'échantillon estime la moyenne de la population. Pour l\'écart-type, il faut une petite correction, car un échantillon est en général un peu moins dispersé que la population.<br/><br/><strong>Intervalle de confiance.</strong> On donne plutôt une fourchette, centrée sur le résultat de l\'échantillon. Sa largeur dépend de trois choses : la dispersion des valeurs, la taille de l\'échantillon et le niveau de confiance choisi.<br/><br/><strong>Ce que veut dire « 95 % ».</strong> Si l\'on refaisait un grand nombre d\'échantillons, environ 95 % des intervalles obtenus contiendraient la vraie moyenne. Le niveau de confiance qualifie donc la méthode.',
    diagram: {
      title: 'Dix échantillons, dix intervalles',
      svg: `
        <svg viewBox="0 0 360 260" role="img" aria-labelledby="es-t es-d">
          <title id="es-t">Dix intervalles de confiance comparés à la vraie moyenne</title>
          <desc id="es-d">Une ligne verticale repère la vraie moyenne de la population. Dix segments horizontaux de même longueur, centrés sur dix moyennes d\'échantillon, sont empilés. Neuf coupent la ligne verticale ; un seul, en rouge, ne la coupe pas.</desc>
          <path class="pointille" d="M180 32V222"/>
          <path class="trait" d="M121 44H211M121 40V48M211 40V48"/><circle class="point" cx="166" cy="44" r="3.500"/>
          <path class="trait" d="M155 62H245M155 58V66M245 58V66"/><circle class="point" cx="200" cy="62" r="3.500"/>
          <path class="trait" d="M141 80H231M141 76V84M231 76V84"/><circle class="point" cx="186" cy="80" r="3.500"/>
          <path class="trait" d="M107 98H197M107 94V102M197 94V102"/><circle class="point" cx="152" cy="98" r="3.500"/>
          <path class="trait" d="M166 116H256M166 112V120M256 112V120"/><circle class="point" cx="211" cy="116" r="3.500"/>
          <path class="trait" d="M130 134H220M130 130V138M220 130V138"/><circle class="point" cx="175" cy="134" r="3.500"/>
          <path class="chaud" d="M193 152H283M193 148V156M283 148V156"/><circle class="point" cx="238" cy="152" r="3.500"/>
          <path class="trait" d="M147 170H237M147 166V174M237 166V174"/><circle class="point" cx="192" cy="170" r="3.500"/>
          <path class="trait" d="M113 188H203M113 184V192M203 184V192"/><circle class="point" cx="158" cy="188" r="3.500"/>
          <path class="trait" d="M138 206H228M138 202V210M228 202V210"/><circle class="point" cx="183" cy="206" r="3.500"/>
          <text class="texte" x="180" y="22" font-size="13" text-anchor="middle">Vraie moyenne μ (inconnue)</text>
          <text class="texte" x="292" y="150" font-size="13">Intervalle</text>
          <text class="texte" x="292" y="167" font-size="13">à côté</text>
          <text class="texte-doux" x="14" y="130" font-size="13">10</text>
          <text class="texte-doux" x="14" y="147" font-size="13">échantillons</text>
          <text class="texte-doux" x="180" y="248" font-size="13" text-anchor="middle">Valeur mesurée</text>
        </svg>`,
      caption: 'Chaque échantillon donne son propre intervalle ; à 95 % de confiance, environ un sur vingt passe à côté de la vraie moyenne.'
    },
    definitions: [
      { term: 'Population, échantillon', def: 'La population est l\'ensemble étudié ; l\'échantillon est la partie mesurée. Il doit être tiré au hasard pour être représentatif.' },
      { term: 'Estimation ponctuelle', def: 'Valeur unique, calculée avec l\'échantillon, qui sert d\'estimation d\'une grandeur de la population.' },
      { term: 'Écart-type corrigé $s$', def: 'Estimation de l\'écart-type de la population. On l\'obtient en multipliant l\'écart-type de l\'échantillon par $\\sqrt{\\dfrac{n}{n-1}}$. Beaucoup de calculatrices donnent directement les deux valeurs.' },
      { term: 'Intervalle de confiance', def: 'Fourchette calculée avec l\'échantillon par une méthode qui donne un intervalle juste dans une proportion connue des cas : 95 %, 99 %…' },
      { term: 'Niveau de confiance', def: 'Cette proportion. Il fixe le coefficient $u$ : 1,96 pour 95 % et 2,58 pour 99 %.' },
      { term: 'Marge d\'erreur', def: 'Demi-largeur de l\'intervalle : ce qu\'on ajoute et ce qu\'on retire au résultat de l\'échantillon.' }
    ],
    formulas: [
      { tex: 's = \\sigma_{\\text{e}} \\times \\sqrt{\\dfrac{n}{n - 1}}', legende: '$s$ : écart-type estimé de la population<br/>$\\sigma_{\\text{e}}$ : écart-type de l\'échantillon<br/>$n$ : taille de l\'échantillon' },
      { tex: '\\left[\\overline{x} - u\\,\\dfrac{\\sigma}{\\sqrt{n}}\\ ;\\ \\overline{x} + u\\,\\dfrac{\\sigma}{\\sqrt{n}}\\right]', legende: 'Intervalle de confiance d\'une moyenne<br/>$\\overline{x}$ : moyenne de l\'échantillon<br/>$\\sigma$ : écart-type de la population, ou son estimation $s$ si $n$ est grand (30 au moins)<br/>$u$ : 1,96 à 95 % ; 2,58 à 99 %' },
      { tex: '\\left[f - u\\sqrt{\\dfrac{f(1-f)}{n}}\\ ;\\ f + u\\sqrt{\\dfrac{f(1-f)}{n}}\\right]', legende: 'Intervalle de confiance d\'une proportion, pour un grand échantillon<br/>$f$ : fréquence observée dans l\'échantillon<br/>Certains sujets écrivent $n - 1$ à la place de $n$ : l\'écart est alors négligeable. Suis la formule de l\'énoncé.' },
      { tex: 'n \\geq \\left(\\dfrac{u\\,\\sigma}{e}\\right)^2', legende: '$n$ : taille d\'échantillon nécessaire, arrondie à l\'entier supérieur<br/>$e$ : marge d\'erreur souhaitée, dans l\'unité de $\\sigma$' }
    ],
    method: {
      title: 'Construire un intervalle de confiance',
      steps: [
        'Relever la taille $n$, la moyenne et l\'écart-type de l\'échantillon, ou la fréquence observée.',
        'Si l\'écart-type de la population est inconnu, l\'estimer avec l\'écart-type corrigé $s$.',
        'Choisir le coefficient $u$ selon le niveau de confiance. Pour un petit échantillon et un écart-type inconnu, l\'énoncé donne un coefficient plus grand, tiré de la loi de Student.',
        'Calculer la marge d\'erreur : $u \\times \\dfrac{\\sigma}{\\sqrt{n}}$.',
        'Écrire l\'intervalle, centré sur le résultat de l\'échantillon, avec l\'unité.',
        'Conclure : comparer l\'intervalle à la valeur demandée par le cahier des charges.'
      ]
    },
    example: {
      statement: 'Dans une résidence, la consigne de débit des bouches d\'extraction est de 30 m³/h. Un technicien mesure 36 bouches tirées au hasard et trouve une moyenne de 29,2 m³/h. L\'écart-type du débit est connu : 1,8 m³/h.<br/><br/>Donner un intervalle de confiance à 95 % du débit moyen, puis la taille d\'échantillon nécessaire pour une marge d\'erreur de 0,3 m³/h.',
      steps: [
        'Marge d\'erreur :$$\\begin{aligned} e &= 1{,}96 \\times \\dfrac{1{,}8}{\\sqrt{36}} \\\\[8pt] e &= 1{,}96 \\times 0{,}3 = 0{,}588 \\end{aligned}$$soit environ 0,6 m³/h.',
        'Intervalle de confiance, en m³/h :$$[29{,}2 - 0{,}6\\ ;\\ 29{,}2 + 0{,}6] = [28{,}6\\ ;\\ 29{,}8]$$',
        'Comparaison : la valeur 30 est au-dessus de tout l\'intervalle.',
        'Taille d\'échantillon pour une marge de 0,3 m³/h :$$\\begin{aligned} n &\\geq \\left(\\dfrac{1{,}96 \\times 1{,}8}{0{,}3}\\right)^2 \\\\[8pt] n &\\geq 138{,}3 \\end{aligned}$$On arrondit au-dessus : $n = 139$.'
      ],
      answer: 'Au niveau de confiance de 95 %, le débit moyen est compris entre 28,6 et 29,8 m³/h : il est un peu inférieur à la consigne. Il faudrait mesurer 139 bouches pour réduire la marge à 0,3 m³/h.'
    },
    piege: '<strong>Oublier la racine de $n$.</strong> Dans l\'exemple, $1{,}96 \\times 1{,}8 = 3{,}5$ donnerait l\'intervalle [25,7 ; 32,7].<br/><br/>Cette fourchette-là décrit où se trouvent 95 % des <strong>bouches</strong>, une par une. L\'intervalle de confiance, lui, situe la <strong>moyenne</strong>, qui varie beaucoup moins d\'un échantillon à l\'autre. C\'est le rôle de la division par $\\sqrt{n}$.',
    recap: [
      'La moyenne et la fréquence d\'un échantillon estiment directement celles de la population ; l\'écart-type doit être corrigé.',
      'Un intervalle de confiance est centré sur le résultat de l\'échantillon, avec une marge $u \\times \\dfrac{\\sigma}{\\sqrt{n}}$.',
      'Pour diviser la marge par 2, il faut un échantillon 4 fois plus grand.',
      'Une confiance plus élevée donne un intervalle plus large.',
      'Aucun calcul ne corrige un échantillon mal choisi : le tirage au hasard est indispensable.'
    ]
  },

  quiz: [
    {
      q: 'Un technicien veut diviser par 2 la marge d\'erreur de son intervalle de confiance, sans changer le niveau de confiance. Combien de mesures doit-il faire ?',
      options: ['2 fois moins', '2 fois plus', '4 fois plus', '1,4 fois plus'],
      answer: 2,
      correction: 'La marge est divisée par $\\sqrt{n}$. Pour la diviser par 2, il faut multiplier $n$ par 4. Doubler l\'échantillon ne divise la marge que par 1,4.'
    },
    {
      q: 'Que signifie un niveau de confiance de 95 % pour un intervalle qui estime une température moyenne ?',
      options: [
        '95 % des températures mesurées sont dans l\'intervalle',
        'La méthode donne un intervalle contenant la vraie moyenne dans 95 % des échantillons',
        'La moyenne de l\'échantillon a 95 % de chances d\'être dans l\'intervalle',
        'La vraie moyenne est égale au centre de l\'intervalle avec une précision de 95 %'
      ],
      answer: 1,
      correction: 'Le pourcentage qualifie la méthode, répétée sur beaucoup d\'échantillons. L\'intervalle situe la moyenne, pas les mesures individuelles. Et la moyenne de l\'échantillon est toujours dans l\'intervalle, puisqu\'elle en est le centre.'
    },
    {
      q: 'Avec le même échantillon, on passe d\'un niveau de confiance de 95 % à 99 %. Que devient l\'intervalle ?',
      options: ['Il se resserre', 'Il ne change pas', 'Il se déplace vers le haut', 'Il s\'élargit'],
      answer: 3,
      correction: 'Le coefficient passe de 1,96 à 2,58 : la marge augmente. Pour se tromper moins souvent avec les mêmes données, il faut accepter une fourchette plus large.'
    },
    {
      q: 'L\'écart-type d\'un échantillon de 26 mesures de pression vaut 2,0 kPa. Quelle est l\'estimation corrigée de l\'écart-type de la population ?',
      options: ['2,04 kPa', '1,96 kPa', '2,08 kPa', '0,39 kPa'],
      answer: 0,
      correction: 'On applique la correction :$$2{,}0 \\times \\sqrt{\\dfrac{26}{25}} = 2{,}04\\ \\text{kPa}$$La valeur 2,08 oublie la racine carrée ; 1,96 vient du rapport inversé.'
    },
    {
      q: 'Dans 36 bureaux, la température moyenne mesurée est de 20,3 °C. L\'écart-type de la population est de 0,6 °C. Quel est l\'intervalle de confiance à 95 % de la température moyenne ?',
      options: ['[19,1 ; 21,5]', '[20,2 ; 20,4]', '[20,1 ; 20,5]', '[20,27 ; 20,33]'],
      answer: 2,
      correction: 'Marge d\'erreur :$$1{,}96 \\times \\dfrac{0{,}6}{\\sqrt{36}} = 0{,}2\\ \\text{°C}$$[19,1 ; 21,5] vient de l\'oubli de la racine de $n$, et [20,2 ; 20,4] de l\'oubli du coefficient 1,96.'
    },
    {
      q: 'La consigne de température d\'une école est de 19 °C. L\'intervalle de confiance à 95 % de la température moyenne est [19,4 ; 20,0]. Que peut en conclure l\'exploitant ?',
      options: [
        'La consigne est respectée en moyenne',
        'La température moyenne est supérieure à la consigne',
        'Toutes les salles sont au-dessus de la consigne',
        'Il manque des mesures pour se prononcer'
      ],
      answer: 1,
      correction: 'Tout l\'intervalle est au-dessus de 19 °C : au niveau de confiance de 95 %, la moyenne dépasse la consigne. Cela ne dit rien de chaque salle : certaines peuvent être en dessous.'
    },
    {
      q: 'Sur 100 sondes contrôlées au hasard, 12 sont hors tolérance. Quel est l\'intervalle de confiance à 95 % de la proportion de sondes hors tolérance ?',
      options: ['[0,09 ; 0,15]', '[0,10 ; 0,14]', '[0,04 ; 0,20]', '[0,06 ; 0,18]'],
      answer: 3,
      correction: 'Marge d\'erreur :$$1{,}96 \\times \\sqrt{\\dfrac{0{,}12 \\times 0{,}88}{100}} = 0{,}06$$[0,09 ; 0,15] oublie le coefficient 1,96 ; [0,10 ; 0,14] oublie la racine carrée du produit 0,12 × 0,88 ; [0,04 ; 0,20] utilise 2,58, le coefficient de 99 %.'
    },
    {
      q: 'Un rapport donne un intervalle de confiance à 95 % de [48,2 ; 51,0] pour une température d\'eau, en °C. Quelle était la moyenne de l\'échantillon ?',
      options: ['49,6 °C', '48,2 °C', '51,0 °C', '2,8 °C'],
      answer: 0,
      correction: 'L\'intervalle est centré sur la moyenne de l\'échantillon :$$\\dfrac{48{,}2 + 51{,}0}{2} = 49{,}6\\ \\text{°C}$$La valeur 2,8 est la largeur de l\'intervalle, soit deux fois la marge d\'erreur.'
    },
    {
      q: 'Pour estimer la température moyenne d\'une tour de 12 étages, un technicien mesure 50 bureaux, tous au rez-de-chaussée. Que penser de son intervalle de confiance ?',
      options: [
        'Il est fiable, car il y a plus de 30 mesures',
        'Il est fiable, à condition de prendre un niveau de 99 %',
        'Il ne représente pas la tour, car le tirage n\'est pas au hasard',
        'Il est trop large, car 50 mesures ne suffisent pas pour une tour'
      ],
      answer: 2,
      correction: 'Le calcul suppose un échantillon tiré au hasard dans toute la tour. Le rez-de-chaussée a son propre comportement thermique. Ni le nombre de mesures ni le niveau de confiance ne corrigent ce défaut.'
    }
  ],

  exercices: [
    {
      titre: 'Corriger l\'écart-type d\'un échantillon',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Léa a relevé la température de départ d\'une chaudière', o: 'matins', u: '°C', s: [1, 3], but: 'régler la courbe de chauffe' },
          { t: 'Pour équilibrer un réseau de chauffage, Léa a mesuré la pression différentielle', o: 'colonnes', u: 'kPa', s: [1.5, 4], but: 'choisir le réglage des vannes' },
          { t: 'Lors d\'une réception de travaux, Léa a mesuré la vitesse d\'air', o: 'bouches de soufflage', u: 'm/s', s: [0.6, 1.8], but: 'juger la régularité du soufflage' }
        ]);
        let n, se, k, ans, pieges;
        do {
          n = rand(6, 14); se = randFloat(cas.s[0], cas.s[1], 2); k = Math.sqrt(n / (n - 1));
          ans = parseFloat((se * k).toFixed(2));
          pieges = [se, se * n / (n - 1), se / k];
        } while (pieges.some(p => Math.abs(p - ans) < 0.025));
        return {
          statement: `${cas.t} sur ${n} ${cas.o}, tirés au hasard. Sa calculatrice donne un écart-type de ${nb(se, 2)} ${cas.u} pour ces ${n} valeurs.<br/><br/>Pour ${cas.but}, elle a besoin d\'une estimation de l\'écart-type de l\'ensemble, et non de celui de son petit échantillon.<br/><br/><strong>Quelle est l\'estimation corrigée de l\'écart-type, en ${cas.u}, arrondie au centième ?</strong>`.replace('bouches de soufflage, tirés', 'bouches de soufflage, tirées').replace('colonnes, tirés', 'colonnes, tirées'),
          answer: ans, tolerance: 0.015, unit: cas.u, pieges,
          hint: 'Un échantillon est en général un peu moins dispersé que la population : l\'estimation corrigée doit être un peu plus grande que la valeur de départ.',
          solution: [
            `Coefficient de correction :$$\\sqrt{\\dfrac{n}{n-1}} = \\sqrt{\\dfrac{${n}}{${n - 1}}} = ${fr(k, 4)}$$`,
            `Écart-type corrigé :$$\\begin{aligned} s &= \\sigma_{\\text{e}} \\times \\sqrt{\\dfrac{n}{n-1}} \\\\[8pt] s &= ${fr(se, 2)} \\times ${fr(k, 4)} \\\\[4pt] s &= ${fr(ans, 2)}\\ \\text{${cas.u}} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Borne basse d\'un intervalle de confiance',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Dans une résidence étudiante, Yanis mesure le débit d\'extraction', o: 'salles d\'eau', u: 'm³/h', x: [28, 34], s: [2, 4], g: 'débit moyen', but: 'garantir un débit moyen suffisant' },
          { t: 'Dans un hôtel, Yanis mesure la température de l\'eau chaude au robinet', o: 'chambres', u: '°C', x: [49, 55], s: [1.5, 3], g: 'température moyenne', but: 'garantir une eau assez chaude' },
          { t: 'Dans un immeuble de bureaux, Yanis mesure la température de l\'air en plein hiver', o: 'bureaux', u: '°C', x: [18, 21], s: [0.8, 1.6], g: 'température moyenne', but: 'garantir le confort des occupants' }
        ]);
        let n, x, s, m, ans, pieges;
        do {
          n = pick([36, 49, 64, 81, 100]); x = randFloat(cas.x[0], cas.x[1], 1); s = randFloat(cas.s[0], cas.s[1], 1);
          m = parseFloat((1.96 * s / Math.sqrt(n)).toFixed(2)); ans = parseFloat((x - m).toFixed(2));
          pieges = [x + m, x - 1.96 * s, x - s / Math.sqrt(n), x - 1.96 * s / n];
        } while (pieges.some(p => Math.abs(p - ans) < 0.04));
        return {
          statement: `${cas.t} dans ${n} ${cas.o}, tiré${cas.o === 'bureaux' ? 's' : 'es'} au hasard. La moyenne de ses mesures est de ${nb(x, 1)} ${cas.u}. L\'écart-type est connu par les campagnes précédentes : ${nb(s, 1)} ${cas.u}.<br/><br/>Pour ${cas.but}, il s\'intéresse à la borne la plus basse de l\'intervalle de confiance à 95 % (coefficient 1,96).<br/><br/><strong>Quelle est cette borne, en ${cas.u}, arrondie au centième ?</strong>`,
          answer: ans, tolerance: 0.02, unit: cas.u, pieges,
          hint: 'Calcule d\'abord la marge d\'erreur, avec la racine carrée de la taille de l\'échantillon. L\'intervalle est centré sur la moyenne mesurée.',
          solution: [
            `Marge d\'erreur :$$\\begin{aligned} e &= 1{,}96 \\times \\dfrac{\\sigma}{\\sqrt{n}} \\\\[8pt] e &= 1{,}96 \\times \\dfrac{${fr(s, 1)}}{\\sqrt{${n}}} = ${fr(m, 2)}\\ \\text{${cas.u.replace('m³', 'm}^3\\text{')}} \\end{aligned}$$`,
            `Borne basse :$$${fr(x, 1)} - ${fr(m, 2)} = ${fr(ans, 2)}\\ \\text{${cas.u.replace('m³', 'm}^3\\text{')}}$$`,
            `L\'intervalle complet est [${nb(ans, 2)} ; ${nb(x + m, 2)}], en ${cas.u}.`
          ]
        };
      }
    },
    {
      titre: 'Combien de mesures faire ?',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Un bureau de contrôle doit estimer le débit d\'air moyen des bouches d\'un grand hôpital', u: 'm³/h', s: [3, 6], e: [0.5, 1] },
          { t: 'Un exploitant doit estimer la température moyenne des 900 logements d\'un quartier chauffé par un réseau de chaleur', u: '°C', s: [1, 2], e: [0.2, 0.4] },
          { t: 'Un fabricant doit estimer la perte de charge moyenne de ses filtres neufs', u: 'Pa', s: [4, 9], e: [1, 2] }
        ]);
        let s, e, x, ans, pieges;
        do {
          s = randFloat(cas.s[0], cas.s[1], 1); e = randFloat(cas.e[0], cas.e[1], 1);
          x = (1.96 * s / e) ** 2; ans = Math.ceil(x);
          pieges = [1.96 * s / e, (s / e) ** 2, 1.96 * s * s / (e * e)];
        } while (ans < 30 || ans > 300 || ans - x < 0.05 || ans - x > 0.95);
        return {
          statement: `${cas.t}. Les études précédentes donnent un écart-type de ${nb(s, 1)} ${cas.u}.<br/><br/>Le client demande un résultat au niveau de confiance de 95 % (coefficient 1,96), avec une marge d\'erreur de ${nb(e, 1)} ${cas.u} au plus. Chaque mesure coûte du temps : il faut en faire juste assez.<br/><br/><strong>Quel est le nombre minimal de mesures à faire ?</strong>`,
          answer: ans, tolerance: 1, unit: 'mesures', pieges,
          hint: 'Écris que la marge d\'erreur est inférieure ou égale à la valeur demandée, puis isole la racine de $n$. Il faudra élever au carré.',
          solution: [
            `Condition sur la marge d\'erreur :$$\\begin{aligned} 1{,}96 \\times \\dfrac{${fr(s, 1)}}{\\sqrt{n}} &\\leq ${fr(e, 1)} \\\\[8pt] \\sqrt{n} &\\geq \\dfrac{1{,}96 \\times ${fr(s, 1)}}{${fr(e, 1)}} \\\\[8pt] \\sqrt{n} &\\geq ${fr(Math.sqrt(x), 3)} \\end{aligned}$$`,
            `On élève au carré :$$n \\geq ${fr(x, 1)}$$`,
            `Le nombre de mesures est entier et la marge ne doit pas être dépassée, donc on arrondit au-dessus :$$n = ${ans}$$`
          ]
        };
      }
    },
    {
      titre: 'Proportion maximale d\'appareils défectueux',
      source: null,
      generate() {
        const cas = pick([
          { t: 'Un syndic fait contrôler les robinets thermostatiques d\'une cité', o: 'robinets', d: 'bloqués', q: 'robinets bloqués' },
          { t: 'Une mairie fait contrôler les bouches de ventilation de ses écoles', o: 'bouches', d: 'encrassées', q: 'bouches encrassées' },
          { t: 'Un distributeur contrôle un arrivage de manomètres', o: 'manomètres', d: 'hors tolérance', q: 'manomètres hors tolérance' }
        ]);
        let n, k, f, m, ans, pieges;
        do {
          n = 10 * rand(15, 40); k = rand(Math.ceil(0.08 * n), Math.floor(0.3 * n));
          f = parseFloat((k / n).toFixed(4)); m = parseFloat((1.96 * Math.sqrt(f * (1 - f) / n)).toFixed(4));
          ans = parseFloat((100 * (f + m)).toFixed(1));
          pieges = [100 * (f - m), 100 * f, 100 * (f + m / 1.96), 100 * (f + 1.96 * f * (1 - f) / Math.sqrt(n))];
        } while (pieges.some(p => Math.abs(p - ans) < 0.5));
        return {
          statement: `${cas.t}. Sur ${n} ${cas.o} tiré${cas.o === 'bouches' ? 'e' : ''}s au hasard, ${k} sont ${cas.d}.<br/><br/>Pour prévoir assez de pièces de rechange, on retient l\'hypothèse la moins favorable : la borne la plus haute de l\'intervalle de confiance à 95 % de la proportion (coefficient 1,96).<br/><br/><strong>Quelle est cette borne, en pourcentage, arrondie au dixième ?</strong>`,
          answer: ans, tolerance: 0.2, unit: '%', pieges,
          hint: 'Calcule la fréquence observée, puis la marge d\'erreur : elle contient la racine carrée de $f(1-f)$ divisé par $n$.',
          solution: [
            `Fréquence observée :$$f = \\dfrac{${k}}{${n}} = ${fr(f, 4)}$$`,
            `Marge d\'erreur :$$\\begin{aligned} e &= 1{,}96 \\times \\sqrt{\\dfrac{f(1-f)}{n}} \\\\[8pt] e &= 1{,}96 \\times \\sqrt{\\dfrac{${fr(f, 4)} \\times ${fr(1 - f, 4)}}{${n}}} \\\\[8pt] e &= ${fr(m, 4)} \\end{aligned}$$`,
            `Borne haute :$$${fr(f, 4)} + ${fr(m, 4)} = ${fr(f + m, 4)}$$soit ${nb(ans, 1)} % de ${cas.q}.`
          ]
        };
      }
    },
    {
      titre: 'Un petit échantillon sur une boucle d\'eau chaude',
      type: 'libre',
      source: null,
      enonce: 'Dans une maison de retraite, une technicienne mesure la température de retour du bouclage d\'eau chaude à 10 moments tirés au hasard dans la semaine. La moyenne vaut 54,3 °C et l\'écart-type de ces 10 valeurs vaut 1,5 °C. On admet que cette température suit une loi normale.<br/><br/>Le cahier des charges de l\'établissement demande une température moyenne de retour d\'au moins 52 °C. Comme l\'échantillon est petit et que l\'écart-type de la population est inconnu, on utilise la loi de Student : le coefficient à 95 % est ici 2,262.<br/><br/><strong>1. Donne une estimation ponctuelle de la moyenne et de l\'écart-type de la température de retour.<br/>2. Calcule l\'intervalle de confiance à 95 % de la température moyenne.<br/>3. Le cahier des charges est-il respecté pour la moyenne ?<br/>4. Peut-on affirmer que la température ne descend jamais sous 52 °C ?</strong>',
      correction: [
        '<strong>1.</strong> La moyenne est estimée par celle de l\'échantillon : 54,3 °C. L\'écart-type doit être corrigé :$$s = 1{,}5 \\times \\sqrt{\\dfrac{10}{9}} = 1{,}58\\ \\text{°C}$$',
        '<strong>2.</strong> Marge d\'erreur, avec le coefficient de Student :$$\\begin{aligned} e &= 2{,}262 \\times \\dfrac{1{,}58}{\\sqrt{10}} \\\\[8pt] e &= 1{,}13\\ \\text{°C} \\end{aligned}$$Intervalle de confiance, en °C :$$[54{,}3 - 1{,}13\\ ;\\ 54{,}3 + 1{,}13]$$soit [53,2 ; 55,4].',
        '<strong>3.</strong> Tout l\'intervalle est au-dessus de 52 °C. Au niveau de confiance de 95 %, la température moyenne respecte le cahier des charges.',
        '<strong>4.</strong> Non. L\'intervalle situe la moyenne, pas chaque valeur. Avec un écart-type de 1,58 °C, une température de 52 °C n\'est qu\'à 1,5 écart-type sous la moyenne : des valeurs plus basses sont possibles à certains moments. Il faut un enregistrement continu pour le savoir.'
      ]
    }
  ],

  probleme: {
    context: 'Un hôtel de 300 chambres est livré. Le débit d\'extraction prévu dans chaque salle d\'eau est de 30 m³/h. Une équipe mesure 64 salles d\'eau tirées au hasard. Elle trouve un débit moyen de 31,2 m³/h, avec un écart-type de 3,2 m³/h pour ces 64 valeurs. De plus, 22 des 64 débits sont inférieurs à 30 m³/h.<br/><br/>L\'installateur affirme : « La moyenne est bonne, l\'installation est conforme. »',
    tasks: [
      'Estimer l\'écart-type du débit pour tout l\'hôtel, au dixième.',
      'Déterminer l\'intervalle de confiance à 95 % du débit moyen, au dixième.',
      'Déterminer l\'intervalle de confiance à 95 % de la proportion de salles d\'eau dont le débit est inférieur à 30 m³/h, au centième.',
      'Que répondre à l\'installateur ?',
      'L\'équipe voudrait une marge d\'erreur de 0,5 m³/h sur le débit moyen. Combien de salles d\'eau faut-il mesurer ?'
    ],
    solutions: [
      'On corrige l\'écart-type de l\'échantillon :$$s = 3{,}2 \\times \\sqrt{\\dfrac{64}{63}} = 3{,}2\\ \\text{m}^3\\text{/h}$$Avec 64 mesures, la correction ne change pas le résultat au dixième.',
      'Marge d\'erreur :$$1{,}96 \\times \\dfrac{3{,}2}{\\sqrt{64}} = 0{,}8\\ \\text{m}^3\\text{/h}$$L\'intervalle de confiance est [30,4 ; 32,0], en m³/h.',
      'Fréquence observée :$$f = \\dfrac{22}{64} = 0{,}344$$Marge d\'erreur :$$1{,}96 \\times \\sqrt{\\dfrac{0{,}344 \\times 0{,}656}{64}} = 0{,}116$$L\'intervalle de confiance est [0,23 ; 0,46].',
      'L\'installateur a raison sur la moyenne : tout l\'intervalle est au-dessus de 30 m³/h. Mais le débit est demandé dans chaque salle d\'eau. Au niveau de confiance de 95 %, entre 23 % et 46 % des salles d\'eau n\'ont pas le débit prévu : l\'installation n\'est pas conforme. Il faut équilibrer le réseau, en réduisant les bouches trop fortes au profit des plus faibles.',
      'Condition sur la marge d\'erreur :$$\\begin{aligned} n &\\geq \\left(\\dfrac{1{,}96 \\times 3{,}2}{0{,}5}\\right)^2 \\\\[8pt] n &\\geq 157{,}4 \\end{aligned}$$Il faut mesurer 158 salles d\'eau, soit un peu plus de la moitié de l\'hôtel. Ce calcul est prudent : quand l\'échantillon représente une grande part de la population, un peu moins de mesures suffit.'
    ],
    finalAnswer: 'Le débit moyen, entre 30,4 et 32,0 m³/h, est suffisant, mais environ un tiers des salles d\'eau est sous les 30 m³/h prévus. Une bonne moyenne ne prouve pas que chaque local est bien ventilé.'
  }
});
