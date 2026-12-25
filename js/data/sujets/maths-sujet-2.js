/* =========================================================
   Spark Learning – data/sujets/maths-sujet-2.js
   Sujet d'entraînement de mathématiques : contrôle de la qualité d'une préfabrication
   Contenu original.
   ========================================================= */

window.SUJETS.push({
  id: 'maths-sujet-2',
  subject: 'maths',
  title: 'Atelier de préfabrication de réseaux',
  resume: 'Contrôler la qualité de modules hydrauliques fabriqués en série : raccords sertis, tubes coupés et limiteurs de débit.',
  source: null,
  presentation: 'Une entreprise de chauffage prépare en atelier des modules hydrauliques pour des logements neufs. Chaque module rassemble des tubes coupés à longueur, des raccords à sertir et un limiteur de débit. Le chantier n\'a plus qu\'à les raccorder.<br/><br/>Un défaut trouvé en atelier se corrige en quelques minutes. Le même défaut, trouvé derrière une cloison, coûte beaucoup plus cher. La responsable qualité s\'appuie donc sur des contrôles par échantillon.<br/><br/>Les quatre parties sont indépendantes. Les probabilités se calculent à la calculatrice : écris la loi utilisée et le calcul demandé.',
  documents: [
    {
      titre: 'Document 1. Longueurs des tubes coupés',
      html: `<svg viewBox="0 0 360 250" role="img" aria-labelledby="ms2-c-t ms2-c-d">
<title id="ms2-c-t">Répartition des longueurs de tubes</title>
<desc id="ms2-c-d">Courbe en cloche centrée sur 600,2 mm. Deux traits verticaux marquent les limites de tolérance, 598,5 mm et 601,5 mm. La limite haute est plus proche du centre que la limite basse.</desc>
<path class="axe" opacity="0.25" d="M44 30V206"/>
<path class="axe" opacity="0.25" d="M94.3 30V206"/>
<path class="axe" opacity="0.25" d="M144.7 30V206"/>
<path class="axe" opacity="0.25" d="M195 30V206"/>
<path class="axe" opacity="0.25" d="M245.3 30V206"/>
<path class="axe" opacity="0.25" d="M295.7 30V206"/>
<path class="axe" opacity="0.25" d="M346 30V206"/>
<path class="axe" opacity="0.25" d="M44 206H346"/>
<path class="axe" opacity="0.25" d="M44 162H346"/>
<path class="axe" opacity="0.25" d="M44 118H346"/>
<path class="axe" opacity="0.25" d="M44 74H346"/>
<path class="axe" opacity="0.25" d="M44 30H346"/>
<path class="axe" d="M44 26V206H346"/>
<text class="texte-doux" x="44" y="222" font-size="13" text-anchor="middle">597</text>
<text class="texte-doux" x="94.3" y="222" font-size="13" text-anchor="middle">598</text>
<text class="texte-doux" x="144.7" y="222" font-size="13" text-anchor="middle">599</text>
<text class="texte-doux" x="195" y="222" font-size="13" text-anchor="middle">600</text>
<text class="texte-doux" x="245.3" y="222" font-size="13" text-anchor="middle">601</text>
<text class="texte-doux" x="295.7" y="222" font-size="13" text-anchor="middle">602</text>
<text class="texte-doux" x="346" y="222" font-size="13" text-anchor="middle">603</text>
<text class="texte-doux" x="38" y="210" font-size="13" text-anchor="end">0</text>
<text class="texte-doux" x="38" y="166" font-size="13" text-anchor="end">0,2</text>
<text class="texte-doux" x="38" y="122" font-size="13" text-anchor="end">0,4</text>
<text class="texte-doux" x="38" y="78" font-size="13" text-anchor="end">0,6</text>
<text class="texte-doux" x="38" y="34" font-size="13" text-anchor="end">0,8</text>
<text class="texte-doux" x="4" y="14" font-size="13">Densité</text>
<text class="texte-doux" x="346" y="242" font-size="13" text-anchor="end">Longueur L (mm)</text>
<path class="trait" d="M44 206L47.4 206L50.7 206L54.1 206L57.4 206L60.8 206L64.1 206L67.5 206L70.8 206L74.2 206L77.6 206L80.9 206L84.3 206L87.6 205.9L91 205.9L94.3 205.8L97.7 205.7L101 205.6L104.4 205.4L107.8 205.2L111.1 204.8L114.5 204.4L117.8 203.7L121.2 202.9L124.5 201.8L127.9 200.4L131.2 198.6L134.6 196.4L138 193.6L141.3 190.2L144.7 186.2L148 181.4L151.4 175.9L154.7 169.5L158.1 162.4L161.4 154.5L164.8 145.9L168.2 136.7L171.5 127.1L174.9 117.3L178.2 107.5L181.6 97.9L184.9 88.9L188.3 80.6L191.6 73.5L195 67.6L198.4 63.3L201.7 60.6L205.1 59.7L208.4 60.6L211.8 63.3L215.1 67.6L218.5 73.5L221.8 80.6L225.2 88.9L228.6 97.9L231.9 107.5L235.3 117.3L238.6 127.1L242 136.7L245.3 145.9L248.7 154.5L252 162.4L255.4 169.5L258.8 175.9L262.1 181.4L265.5 186.2L268.8 190.2L272.2 193.6L275.5 196.4L278.9 198.6L282.2 200.4L285.6 201.8L289 202.9L292.3 203.7L295.7 204.4L299 204.8L302.4 205.2L305.7 205.4L309.1 205.6L312.4 205.7L315.8 205.8L319.2 205.9L322.5 205.9L325.9 206L329.2 206L332.6 206L335.9 206L339.3 206L342.6 206L346 206"/>
<path class="froid" d="M119.5 206L119.5 85"/>
<path class="froid" d="M270.5 206L270.5 85"/>
<path class="pointille" d="M205.1 206L205.1 59.7"/>
<text style="paint-order:stroke;stroke:var(--al-fond);stroke-width:5px" class="texte" x="119.5" y="79.5" font-size="13" text-anchor="middle">598,5 mm</text>
<text style="paint-order:stroke;stroke:var(--al-fond);stroke-width:5px" class="texte" x="273" y="79.5" font-size="13" text-anchor="middle">601,5 mm</text>
<text style="paint-order:stroke;stroke:var(--al-fond);stroke-width:5px" class="accent" x="205.1" y="52" font-size="13" text-anchor="middle">Centre : 600,2 mm</text>
</svg><p>Répartition des longueurs à la sortie de la machine. Les traits bleus sont les limites de tolérance.</p>`
    },
    {
      titre: 'Document 2. Débits mesurés sur 50 limiteurs',
      html: '<table><thead><tr><th>Débit (L/h)</th><th>Centre de classe (L/h)</th><th>Nombre de limiteurs</th></tr></thead><tbody><tr><td>de 520 à 540</td><td>530</td><td>3</td></tr><tr><td>de 540 à 560</td><td>550</td><td>6</td></tr><tr><td>de 560 à 580</td><td>570</td><td>11</td></tr><tr><td>de 580 à 600</td><td>590</td><td>14</td></tr><tr><td>de 600 à 620</td><td>610</td><td>9</td></tr><tr><td>de 620 à 640</td><td>630</td><td>5</td></tr><tr><td>de 640 à 660</td><td>650</td><td>2</td></tr></tbody></table><p>Chaque limiteur est réglé pour un débit de 600 L/h.</p>'
    }
  ],
  parties: [
    {
      titre: 'Étanchéité des raccords sertis',
      intro: 'Au banc d\'essai, 2 % des raccords sertis présentent une fuite. Un réseau compte 50 raccords. La production est assez grande pour assimiler leur choix à un tirage avec remise.<br/><br/>On note $X$ le nombre de raccords qui fuient dans un réseau de 50 raccords.',
      questions: [
        {
          enonce: 'Justifie que $X$ suit une loi binomiale et donne ses paramètres.',
          points: 1,
          correction: [
            'Chaque raccord donne une épreuve à deux issues : il fuit, avec la probabilité 0,02, ou il ne fuit pas.',
            'On répète cette épreuve 50 fois, dans les mêmes conditions et de façon indépendante, puisque le tirage est assimilé à un tirage avec remise.',
            '$X$ compte le nombre de raccords qui fuient. Donc $X$ suit la loi binomiale $\\mathcal{B}(50\\ ;\\ 0{,}02)$.'
          ]
        },
        {
          enonce: 'Calcule la probabilité qu\'un réseau ne présente aucune fuite. Arrondis au millième.',
          points: 1,
          correction: [
            '$$\\begin{aligned} P(X = 0) &= \\dbinom{50}{0} \\times 0{,}02^{0} \\times 0{,}98^{50} \\\\[8pt] P(X = 0) &= 0{,}98^{50} \\\\[8pt] P(X = 0) &\\approx 0{,}364 \\end{aligned}$$',
            'Environ 36 % des réseaux n\'ont aucune fuite au premier essai, alors que 98 % des raccords sont bons.'
          ]
        },
        {
          enonce: 'Calcule la probabilité qu\'un réseau présente au plus deux fuites. Arrondis au millième.',
          points: 1,
          correction: [
            'On additionne trois probabilités :$$P(X \\leq 2) = P(X = 0) + P(X = 1) + P(X = 2)$$',
            '$$\\begin{aligned} P(X = 1) &= 50 \\times 0{,}02 \\times 0{,}98^{49} \\approx 0{,}3716 \\\\[8pt] P(X = 2) &= 1\\,225 \\times 0{,}02^{2} \\times 0{,}98^{48} \\\\[8pt] &\\approx 0{,}1858 \\end{aligned}$$',
            'Total :$$\\begin{aligned} P(X \\leq 2) &\\approx 0{,}3642 + 0{,}3716 + 0{,}1858 \\\\[8pt] P(X \\leq 2) &\\approx 0{,}922 \\end{aligned}$$La fonction de répartition binomiale de la calculatrice donne ce résultat directement.'
          ]
        },
        {
          enonce: 'Calcule l\'espérance de $X$ et interprète-la.',
          points: 0.5,
          correction: [
            '$$E(X) = n \\times p = 50 \\times 0{,}02 = 1$$',
            'En moyenne, sur un grand nombre de réseaux, on trouve une fuite par réseau de 50 raccords.'
          ]
        },
        {
          enonce: 'Une livraison compte 200 raccords. On approche la loi du nombre $Y$ de raccords qui fuient par une loi de Poisson de même espérance.<br/><br/>Donne le paramètre de cette loi, puis la probabilité d\'avoir au plus 6 fuites, arrondie au millième.<br/><br/>Rappel : pour une loi de Poisson de paramètre $\\lambda$, $P(Y = k) = \\dfrac{\\lambda^k}{k!}\\,\\mathrm{e}^{-\\lambda}$.',
          points: 1.5,
          correction: [
            'Le nombre de fuites suit la loi binomiale $\\mathcal{B}(200\\ ;\\ 0{,}02)$, d\'espérance :$$\\lambda = 200 \\times 0{,}02 = 4$$',
            '$n = 200$ est grand et $p = 0{,}02$ est petit : l\'approximation par la loi de Poisson de paramètre 4 est justifiée.',
            'On cumule les probabilités de $k = 0$ à $k = 6$ à la calculatrice :$$P(Y \\leq 6) \\approx 0{,}889$$',
            'La loi binomiale donnerait 0,891 : l\'écart est très faible. Il y a donc environ 11 % de risque de dépasser 6 fuites.'
          ]
        }
      ]
    },
    {
      titre: 'Longueur des tubes coupés',
      intro: 'Une machine coupe des tubes de cuivre à la longueur prévue de 600 mm. La longueur $L$ d\'un tube, en millimètres, suit la loi normale d\'espérance 600,2 et d\'écart-type 0,6 (document 1).<br/><br/>Un tube est accepté si sa longueur est comprise entre 598,5 mm et 601,5 mm.',
      questions: [
        {
          enonce: 'Calcule la probabilité qu\'un tube pris au hasard soit accepté. Arrondis au millième.',
          documents: [0],
          points: 1.25,
          correction: [
            'On cherche $P(598{,}5 \\leq L \\leq 601{,}5)$, avec $L$ de loi $\\mathcal{N}(600{,}2\\ ;\\ 0{,}6)$.',
            'On centre et on réduit les deux bornes :$$\\begin{aligned} z_1 &= \\dfrac{598{,}5 - 600{,}2}{0{,}6} \\approx -2{,}83 \\\\[8pt] z_2 &= \\dfrac{601{,}5 - 600{,}2}{0{,}6} \\approx 2{,}17 \\end{aligned}$$',
            'À la calculatrice :$$P(598{,}5 \\leq L \\leq 601{,}5) \\approx 0{,}983$$'
          ]
        },
        {
          enonce: 'La machine coupe 2 000 tubes par semaine. Combien de tubes sont refusés en moyenne chaque semaine ?',
          points: 0.75,
          correction: [
            'Probabilité de refus : $1 - 0{,}983 = 0{,}017$.',
            'Nombre moyen de tubes refusés :$$2\\,000 \\times 0{,}017 = 34$$Avec la probabilité non arrondie, on obtient 35 : les deux réponses conviennent.'
          ]
        },
        {
          enonce: 'Un technicien règle la machine pour que l\'espérance soit exactement 600 mm. L\'écart-type ne change pas. Calcule la nouvelle probabilité d\'acceptation, arrondie au millième, et commente.',
          points: 1,
          correction: [
            'Les deux bornes sont maintenant à la même distance du centre, 1,5 mm :$$\\dfrac{1{,}5}{0{,}6} = 2{,}5$$',
            '$$P(598{,}5 \\leq L \\leq 601{,}5) \\approx 0{,}988$$',
            'Le recentrage fait passer la part de tubes refusés de 1,7 % à 1,2 %. Le reste vient de la dispersion de la machine.'
          ]
        },
        {
          enonce: 'La responsable veut 99 % de tubes acceptés, avec une machine centrée sur 600 mm. Quel écart-type maximal faut-il obtenir ? Arrondis au centième.<br/><br/>Donnée : si $Z$ suit la loi normale centrée réduite, $P(-2{,}576 \\leq Z \\leq 2{,}576) \\approx 0{,}99$.',
          points: 1.5,
          correction: [
            'On pose $Z = \\dfrac{L - 600}{\\sigma}$, qui suit la loi normale centrée réduite. La condition s\'écrit :$$P\\left(-\\dfrac{1{,}5}{\\sigma} \\leq Z \\leq \\dfrac{1{,}5}{\\sigma}\\right) \\geq 0{,}99$$',
            'On compare avec la donnée :$$\\begin{aligned} \\dfrac{1{,}5}{\\sigma} &\\geq 2{,}576 \\\\[8pt] \\sigma &\\leq \\dfrac{1{,}5}{2{,}576} \\\\[8pt] \\sigma &\\leq 0{,}58\\ \\text{mm} \\end{aligned}$$',
            'L\'écart-type actuel, 0,6 mm, est à peine trop grand : un entretien de la machine peut suffire.'
          ]
        }
      ]
    },
    {
      titre: 'Débit des limiteurs',
      intro: 'La responsable mesure le débit de 50 limiteurs tirés au hasard dans une grande livraison. Les résultats sont regroupés dans le document 2.<br/><br/>Dans toute la partie, le coefficient pour un niveau de confiance de 95 % est $u = 1{,}96$.',
      questions: [
        {
          enonce: 'À l\'aide des centres de classe et de la calculatrice, calcule la moyenne $\\overline{x}$ de l\'échantillon et son écart-type $\\sigma_{\\text{e}}$. Donne ensuite une estimation $s$ de l\'écart-type de toute la livraison. Arrondis au dixième.',
          documents: [1],
          points: 1,
          correction: [
            'La calculatrice donne, avec les centres pondérés par les effectifs :$$\\begin{aligned} \\overline{x} &= 587{,}2\\ \\text{L/h} \\\\[8pt] \\sigma_{\\text{e}} &\\approx 29{,}4\\ \\text{L/h} \\end{aligned}$$',
            'L\'écart-type d\'un échantillon sous-estime celui de la population. On le corrige :$$\\begin{aligned} s &= \\sigma_{\\text{e}} \\times \\sqrt{\\dfrac{n}{n-1}} \\\\[8pt] s &\\approx 29{,}4 \\times \\sqrt{\\dfrac{50}{49}} \\\\[8pt] s &\\approx 29{,}7\\ \\text{L/h} \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Pour cette question et les suivantes, on prend $\\overline{x} = 587{,}2\\ \\text{L/h}$ et $s = 29{,}7\\ \\text{L/h}$.<br/><br/>Détermine un intervalle de confiance à 95 % du débit moyen de la livraison, de la forme :$$\\left[\\overline{x} - u\\,\\dfrac{s}{\\sqrt{n}}\\ ;\\ \\overline{x} + u\\,\\dfrac{s}{\\sqrt{n}}\\right]$$',
          points: 1.5,
          correction: [
            'Marge d\'erreur :$$\\begin{aligned} e &= 1{,}96 \\times \\dfrac{29{,}7}{\\sqrt{50}} \\\\[8pt] e &\\approx 8{,}2\\ \\text{L/h} \\end{aligned}$$',
            'Intervalle, en L/h :$$[587{,}2 - 8{,}2\\ ;\\ 587{,}2 + 8{,}2] = [579{,}0\\ ;\\ 595{,}4]$$'
          ]
        },
        {
          enonce: 'Le fournisseur annonce un débit moyen de 600 L/h. Que peux-tu en dire ?',
          points: 0.75,
          correction: [
            'La valeur 600 L/h n\'est pas dans l\'intervalle [579,0 ; 595,4] : elle est au-dessus de toutes les valeurs plausibles.',
            'Au niveau de confiance de 95 %, les mesures ne confirment pas l\'annonce du fournisseur. Le débit moyen de la livraison semble un peu trop faible.',
            'Ce n\'est pas une certitude : la méthode donne un intervalle qui ne contient pas la vraie moyenne dans 5 % des cas.'
          ]
        },
        {
          enonce: 'Combien de limiteurs faudrait-il mesurer pour obtenir une marge d\'erreur de 5 L/h au plus, avec le même niveau de confiance ?',
          points: 1.25,
          correction: [
            'On cherche $n$ tel que :$$1{,}96 \\times \\dfrac{29{,}7}{\\sqrt{n}} \\leq 5$$',
            'On isole $\\sqrt{n}$, puis on élève au carré :$$\\begin{aligned} \\sqrt{n} &\\geq \\dfrac{1{,}96 \\times 29{,}7}{5} \\\\[8pt] \\sqrt{n} &\\geq 11{,}642 \\\\[8pt] n &\\geq 135{,}5 \\end{aligned}$$',
            'On arrondit à l\'entier supérieur : il faut mesurer 136 limiteurs.'
          ]
        },
        {
          enonce: 'Un autre contrôle porte sur 200 limiteurs : 9 sont bruyants. Détermine un intervalle de confiance à 95 % de la proportion de limiteurs bruyants dans la livraison, de la forme :$$\\left[f - u\\sqrt{\\dfrac{f(1-f)}{n}}\\ ;\\ f + u\\sqrt{\\dfrac{f(1-f)}{n}}\\right]$$Arrondis les bornes au millième.',
          points: 1.5,
          correction: [
            'Fréquence observée :$$f = \\dfrac{9}{200} = 0{,}045$$',
            'Marge d\'erreur :$$\\begin{aligned} e &= 1{,}96 \\times \\sqrt{\\dfrac{0{,}045 \\times 0{,}955}{200}} \\\\[8pt] e &\\approx 0{,}029 \\end{aligned}$$',
            'Intervalle :$$[0{,}045 - 0{,}029\\ ;\\ 0{,}045 + 0{,}029] = [0{,}016\\ ;\\ 0{,}074]$$',
            'La proportion de limiteurs bruyants est comprise entre 1,6 % et 7,4 %, au niveau de confiance de 95 %.'
          ]
        }
      ]
    },
    {
      titre: 'Réglage de la machine à couper',
      intro: 'Après un entretien, on veut savoir si la machine est bien réglée, c\'est-à-dire si la longueur moyenne $\\mu$ des tubes est égale à 600 mm. L\'écart-type des longueurs est connu : $\\sigma = 0{,}6\\ \\text{mm}$.<br/><br/>On construit un test bilatéral au seuil de risque de 5 %, avec un échantillon de 36 tubes tirés au hasard. On note $\\overline{L}$ la variable aléatoire qui donne la moyenne des 36 longueurs.',
      questions: [
        {
          enonce: 'Énonce l\'hypothèse nulle $H_0$ et l\'hypothèse alternative $H_1$.',
          points: 0.75,
          correction: [
            'Hypothèse nulle, la machine est bien réglée :$$H_0 : \\mu = 600$$',
            'Hypothèse alternative, elle est mal réglée, dans un sens ou dans l\'autre :$$H_1 : \\mu \\neq 600$$C\'est ce qui rend le test bilatéral.'
          ]
        },
        {
          enonce: 'Sous l\'hypothèse $H_0$, quelle loi suit $\\overline{L}$ ? Donne ses paramètres.',
          points: 0.75,
          correction: [
            'La moyenne de 36 longueurs suit une loi normale de même espérance, 600, et d\'écart-type :$$\\dfrac{\\sigma}{\\sqrt{n}} = \\dfrac{0{,}6}{\\sqrt{36}} = 0{,}1$$',
            'Sous $H_0$, $\\overline{L}$ suit la loi $\\mathcal{N}(600\\ ;\\ 0{,}1)$.'
          ]
        },
        {
          enonce: 'Détermine le nombre $h$ tel que, sous $H_0$ :$$P(600 - h \\leq \\overline{L} \\leq 600 + h) = 0{,}95$$Écris la règle de décision du test.',
          points: 1.25,
          correction: [
            'Pour la loi normale centrée réduite, $P(-1{,}96 \\leq Z \\leq 1{,}96) \\approx 0{,}95$. Donc :$$h = 1{,}96 \\times 0{,}1 = 0{,}196$$',
            'Zone d\'acceptation de $H_0$, en mm :$$[599{,}804\\ ;\\ 600{,}196]$$',
            'Règle de décision : on prélève 36 tubes et on calcule leur longueur moyenne. Si elle est dans cet intervalle, on accepte $H_0$. Sinon, on rejette $H_0$ et on accepte $H_1$. Le risque de rejeter $H_0$ alors que la machine est bien réglée est de 5 %.'
          ]
        },
        {
          enonce: 'La moyenne mesurée sur l\'échantillon est de 600,24 mm. Que conclure ?',
          points: 1,
          correction: [
            '600,24 est supérieur à 600,196 : la moyenne mesurée est hors de la zone d\'acceptation.',
            'Au seuil de risque de 5 %, on rejette $H_0$ : la machine n\'est pas bien réglée. Il faut reprendre le réglage.'
          ]
        },
        {
          enonce: 'Après un nouveau réglage, un autre échantillon de 36 tubes donne une moyenne de 599,93 mm. Que conclure ? Est-ce une preuve que la machine est parfaitement réglée ?',
          points: 0.75,
          correction: [
            '599,93 est compris entre 599,804 et 600,196. Au seuil de 5 %, on accepte $H_0$ : rien ne montre un mauvais réglage.',
            'Ce n\'est pas une preuve. Un petit décalage peut passer inaperçu avec 36 tubes. Le test dit seulement que l\'écart observé peut venir du hasard de l\'échantillon.'
          ]
        }
      ]
    }
  ]
});
