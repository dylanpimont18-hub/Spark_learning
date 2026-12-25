/* =========================================================
   Spark Learning – data/sujets/maths-sujet-4.js
   Sujet d'entraînement de mathématiques : fiabilité et maintenance
   Contenu original.
   ========================================================= */

window.SUJETS.push({
  id: 'maths-sujet-4',
  subject: 'maths',
  title: 'Maintenance d\'un parc de chaufferies',
  resume: 'Évaluer le risque de panne des circulateurs, des brûleurs et des chaufferies complètes pour organiser la maintenance.',
  source: null,
  presentation: 'Une entreprise de maintenance exploite les chaufferies d\'une ville : écoles, gymnases et immeubles. Son parc compte 500 circulateurs, les pompes qui font tourner l\'eau de chauffage.<br/><br/>Avant l\'hiver, le responsable doit décider quels appareils remplacer, à quel rythme les visiter, et où installer un appareil de secours. Il s\'appuie sur les relevés de pannes des années passées.<br/><br/>Une saison de chauffage correspond à 5 000 heures de fonctionnement. Les quatre parties sont indépendantes.',
  documents: [
    {
      titre: 'Document 1. Fiabilité d\'un circulateur',
      html: `<svg viewBox="0 0 360 270" role="img" aria-labelledby="ms4-c-t ms4-c-d">
<title id="ms4-c-t">Fiabilité d'un circulateur en fonction du temps</title>
<desc id="ms4-c-d">Courbe décroissante qui part de 1 à l'instant 0, passe par 0,37 à 25 000 heures et se rapproche de 0.</desc>
<path class="axe" opacity="0.25" d="M44 30V226"/>
<path class="axe" opacity="0.25" d="M74.2 30V226"/>
<path class="axe" opacity="0.25" d="M104.4 30V226"/>
<path class="axe" opacity="0.25" d="M134.6 30V226"/>
<path class="axe" opacity="0.25" d="M164.8 30V226"/>
<path class="axe" opacity="0.25" d="M195 30V226"/>
<path class="axe" opacity="0.25" d="M225.2 30V226"/>
<path class="axe" opacity="0.25" d="M255.4 30V226"/>
<path class="axe" opacity="0.25" d="M285.6 30V226"/>
<path class="axe" opacity="0.25" d="M315.8 30V226"/>
<path class="axe" opacity="0.25" d="M346 30V226"/>
<path class="axe" opacity="0.25" d="M44 226H346"/>
<path class="axe" opacity="0.25" d="M44 206.4H346"/>
<path class="axe" opacity="0.25" d="M44 186.8H346"/>
<path class="axe" opacity="0.25" d="M44 167.2H346"/>
<path class="axe" opacity="0.25" d="M44 147.6H346"/>
<path class="axe" opacity="0.25" d="M44 128H346"/>
<path class="axe" opacity="0.25" d="M44 108.4H346"/>
<path class="axe" opacity="0.25" d="M44 88.8H346"/>
<path class="axe" opacity="0.25" d="M44 69.2H346"/>
<path class="axe" opacity="0.25" d="M44 49.6H346"/>
<path class="axe" opacity="0.25" d="M44 30H346"/>
<path class="axe" d="M44 26V226H346"/>
<text class="texte-doux" x="44" y="242" font-size="13" text-anchor="middle">0</text>
<text class="texte-doux" x="104.4" y="242" font-size="13" text-anchor="middle">10</text>
<text class="texte-doux" x="164.8" y="242" font-size="13" text-anchor="middle">20</text>
<text class="texte-doux" x="225.2" y="242" font-size="13" text-anchor="middle">30</text>
<text class="texte-doux" x="285.6" y="242" font-size="13" text-anchor="middle">40</text>
<text class="texte-doux" x="346" y="242" font-size="13" text-anchor="middle">50</text>
<text class="texte-doux" x="38" y="230" font-size="13" text-anchor="end">0</text>
<text class="texte-doux" x="38" y="190.8" font-size="13" text-anchor="end">0,2</text>
<text class="texte-doux" x="38" y="151.6" font-size="13" text-anchor="end">0,4</text>
<text class="texte-doux" x="38" y="112.4" font-size="13" text-anchor="end">0,6</text>
<text class="texte-doux" x="38" y="73.2" font-size="13" text-anchor="end">0,8</text>
<text class="texte-doux" x="38" y="34" font-size="13" text-anchor="end">1</text>
<text class="texte-doux" x="4" y="14" font-size="13">Fiabilité R(t)</text>
<text class="texte-doux" x="346" y="262" font-size="13" text-anchor="end">Durée t (milliers d'heures)</text>
<path class="trait" d="M44 30L47.4 34.3L50.7 38.5L54.1 42.6L57.4 46.7L60.8 50.6L64.1 54.5L67.5 58.2L70.8 61.9L74.2 65.5L77.6 69.1L80.9 72.5L84.3 75.9L87.6 79.2L91 82.4L94.3 85.6L97.7 88.6L101 91.7L104.4 94.6L107.8 97.5L111.1 100.3L114.5 103.1L117.8 105.8L121.2 108.4L124.5 111L127.9 113.5L131.2 116L134.6 118.4L138 120.8L141.3 123.1L144.7 125.4L148 127.6L151.4 129.7L154.7 131.9L158.1 133.9L161.4 136L164.8 137.9L168.2 139.9L171.5 141.8L174.9 143.6L178.2 145.4L181.6 147.2L184.9 148.9L188.3 150.6L191.6 152.3L195 153.9L198.4 155.5L201.7 157L205.1 158.5L208.4 160L211.8 161.5L215.1 162.9L218.5 164.3L221.8 165.6L225.2 167L228.6 168.3L231.9 169.5L235.3 170.8L238.6 172L242 173.2L245.3 174.3L248.7 175.5L252 176.6L255.4 177.7L258.8 178.7L262.1 179.8L265.5 180.8L268.8 181.8L272.2 182.7L275.5 183.7L278.9 184.6L282.2 185.5L285.6 186.4L289 187.3L292.3 188.1L295.7 189L299 189.8L302.4 190.6L305.7 191.4L309.1 192.1L312.4 192.9L315.8 193.6L319.2 194.3L322.5 195L325.9 195.7L329.2 196.4L332.6 197L335.9 197.6L339.3 198.3L342.6 198.9L346 199.5"/>
<text style="paint-order:stroke;stroke:var(--al-fond);stroke-width:5px" class="accent" x="207.1" y="133.9" font-size="13">y = R(t)</text>
</svg><p>Probabilité qu'un circulateur fonctionne encore sans panne à l'instant t. L'axe horizontal est gradué en milliers d'heures.</p>`
    },
    {
      titre: 'Document 2. Deux montages de chaufferie',
      html: `<svg viewBox="0 0 360 214" role="img" aria-labelledby="ms4-s-t ms4-s-d">
<title id="ms4-s-t">Deux montages d'une chaufferie</title>
<desc id="ms4-s-d">En haut, chaudière, circulateur et régulation en série. En bas, le circulateur est remplacé par deux circulateurs en parallèle.</desc>
<text class="accent" x="4" y="16" font-size="13">Montage 1</text>
<path class="trait-doux" d="M4 48L22 48"/>
<rect class="trait" x="22" y="31" width="86" height="34"/><text class="texte" x="65" y="52.5" font-size="13" text-anchor="middle">Chaudière</text>
<path class="trait-doux" d="M108 48L130 48"/>
<rect class="trait" x="130" y="31" width="92" height="34"/><text class="texte" x="176" y="52.5" font-size="13" text-anchor="middle">Circulateur</text>
<path class="trait-doux" d="M222 48L244 48"/>
<rect class="trait" x="244" y="31" width="92" height="34"/><text class="texte" x="290" y="52.5" font-size="13" text-anchor="middle">Régulation</text>
<path class="trait-doux" d="M336 48L356 48"/>
<text class="accent" x="4" y="98" font-size="13">Montage 2</text>
<path class="trait-doux" d="M4 160L22 160"/>
<rect class="trait" x="22" y="143" width="86" height="34"/><text class="texte" x="65" y="164.5" font-size="13" text-anchor="middle">Chaudière</text>
<path class="trait-doux" d="M108 160H119M130 135H119V185H130"/>
<rect class="trait" x="130" y="118" width="92" height="34"/><text class="texte" x="176" y="139.5" font-size="13" text-anchor="middle">Circulateur 1</text>
<rect class="trait" x="130" y="168" width="92" height="34"/><text class="texte" x="176" y="189.5" font-size="13" text-anchor="middle">Circulateur 2</text>
<path class="trait-doux" d="M222 135H233V185H222M233 160H244"/>
<rect class="trait" x="244" y="143" width="92" height="34"/><text class="texte" x="290" y="164.5" font-size="13" text-anchor="middle">Régulation</text>
<path class="trait-doux" d="M336 160L356 160"/>
</svg><p>Montage 1 : un seul circulateur. Montage 2 : deux circulateurs, un seul suffit pour assurer le chauffage.</p>`
    }
  ],
  parties: [
    {
      titre: 'Âge des circulateurs et pannes',
      intro: 'Dans le parc, 60 % des circulateurs ont moins de dix ans : on les dit récents. Les autres sont dits anciens. Pendant une saison, 3 % des circulateurs récents et 12 % des circulateurs anciens tombent en panne.<br/><br/>On choisit un circulateur au hasard. On note $A$ l\'événement « le circulateur est ancien » et $D$ l\'événement « il tombe en panne pendant la saison ».',
      questions: [
        {
          enonce: 'Donne les probabilités $P(A)$, $P_A(D)$ et $P_{\\overline{A}}(D)$, puis construis un arbre pondéré.',
          points: 1,
          correction: [
            '$$\\begin{aligned} P(A) &= 1 - 0{,}60 = 0{,}40 \\\\[8pt] P_A(D) &= 0{,}12 \\\\[8pt] P_{\\overline{A}}(D) &= 0{,}03 \\end{aligned}$$',
            `<svg viewBox="0 0 360 236" role="img" aria-labelledby="ms4-a-t ms4-a-d">
<title id="ms4-a-t">Arbre pondéré du parc de circulateurs</title>
<desc id="ms4-a-d">Premier niveau : récent 0,60 ou ancien 0,40. Second niveau : panne 0,03 ou pas de panne 0,97 pour les récents, panne 0,12 ou pas de panne 0,88 pour les anciens.</desc>
<path class="trait" d="M16 118L116 62"/>
<path class="trait" d="M16 118L116 174"/>
<text class="texte" x="122" y="66" font-size="13">A̅ (récent)</text>
<text class="texte" x="122" y="179" font-size="13">A (ancien)</text>
<path class="trait" d="M196 58L280 30"/>
<path class="trait" d="M196 64L280 92"/>
<path class="trait" d="M196 170L280 142"/>
<path class="trait" d="M196 177L280 205"/>
<text class="texte" x="286" y="34" font-size="13">D (panne)</text>
<text class="texte" x="286" y="97" font-size="13">D̅</text>
<text class="texte" x="286" y="146" font-size="13">D (panne)</text>
<text class="texte" x="286" y="210" font-size="13">D̅</text>
<text class="accent" x="56" y="78" font-size="13" text-anchor="middle">0,60</text>
<text class="accent" x="56" y="166" font-size="13" text-anchor="middle">0,40</text>
<text class="accent" x="232" y="34" font-size="13" text-anchor="middle">0,03</text>
<text class="accent" x="232" y="96" font-size="13" text-anchor="middle">0,97</text>
<text class="accent" x="232" y="146" font-size="13" text-anchor="middle">0,12</text>
<text class="accent" x="232" y="209" font-size="13" text-anchor="middle">0,88</text>
</svg><p>Sur chaque paire de branches, la somme des probabilités vaut 1.</p>`
          ]
        },
        {
          enonce: 'Calcule la probabilité qu\'un circulateur du parc tombe en panne pendant la saison. Combien de pannes faut-il prévoir ?',
          points: 1.25,
          correction: [
            'On additionne les deux chemins qui mènent à une panne :$$\\begin{aligned} P(D) &= P(A \\cap D) + P(\\overline{A} \\cap D) \\\\[8pt] P(D) &= 0{,}40 \\times 0{,}12 + 0{,}60 \\times 0{,}03 \\\\[8pt] P(D) &= 0{,}048 + 0{,}018 \\\\[8pt] P(D) &= 0{,}066 \\end{aligned}$$',
            'Nombre moyen de pannes pour 500 circulateurs :$$500 \\times 0{,}066 = 33$$'
          ]
        },
        {
          enonce: 'Un circulateur vient de tomber en panne. Quelle est la probabilité qu\'il soit ancien ? Arrondis au millième.',
          points: 1.25,
          correction: [
            'On cherche la probabilité de $A$ sachant que $D$ est réalisé :$$\\begin{aligned} P_D(A) &= \\dfrac{P(A \\cap D)}{P(D)} \\\\[8pt] P_D(A) &= \\dfrac{0{,}048}{0{,}066} \\\\[8pt] P_D(A) &\\approx 0{,}727 \\end{aligned}$$',
            'Près de trois pannes sur quatre concernent un circulateur ancien, alors que les anciens ne représentent que 40 % du parc.'
          ]
        },
        {
          enonce: 'Les événements $A$ et $D$ sont-ils indépendants ? Justifie par un calcul.',
          points: 1,
          correction: [
            'On compare $P(A) \\times P(D)$ et $P(A \\cap D)$ :$$\\begin{aligned} P(A) \\times P(D) &= 0{,}40 \\times 0{,}066 \\\\[8pt] &= 0{,}0264 \\\\[8pt] P(A \\cap D) &= 0{,}048 \\end{aligned}$$',
            'Les deux nombres sont différents : les événements ne sont pas indépendants. L\'âge du circulateur change bien le risque de panne.'
          ]
        },
        {
          enonce: 'Le responsable veut ramener la probabilité de panne à 0,05 au plus en remplaçant des circulateurs anciens par des neufs, qui comptent alors comme récents. On note $x$ la proportion d\'anciens après remplacement.<br/><br/>Quelle valeur de $x$ ne faut-il pas dépasser ? Combien de circulateurs faut-il remplacer au minimum ?',
          points: 1.25,
          correction: [
            'La probabilité de panne devient :$$\\begin{aligned} P(D) &= 0{,}12\\,x + 0{,}03\\,(1 - x) \\\\[8pt] P(D) &= 0{,}09\\,x + 0{,}03 \\end{aligned}$$',
            'On résout l\'inéquation :$$\\begin{aligned} 0{,}09\\,x + 0{,}03 &\\leq 0{,}05 \\\\[8pt] x &\\leq \\dfrac{0{,}02}{0{,}09} \\\\[8pt] x &\\leq 0{,}222 \\end{aligned}$$',
            '$500 \\times \\dfrac{0{,}02}{0{,}09} \\approx 111{,}1$ : il peut rester 111 circulateurs anciens au plus.',
            'Il y en a aujourd\'hui $500 \\times 0{,}40 = 200$. Il faut donc en remplacer au moins $200 - 111 = 89$.'
          ]
        }
      ]
    },
    {
      titre: 'Durée de fonctionnement d\'un circulateur',
      intro: 'On s\'intéresse maintenant à un modèle de circulateur moins fiable que la moyenne du parc. Sa durée de fonctionnement sans panne, en heures, est une variable aléatoire $T$ qui suit une loi exponentielle de paramètre $\\lambda$. Sa moyenne, le MTBF, est de 25 000 heures.<br/><br/>On note $R(t) = P(T > t) = \\mathrm{e}^{-\\lambda t}$ la fiabilité à l\'instant $t$. Sa courbe est donnée dans le document 1.',
      questions: [
        {
          enonce: 'Calcule $\\lambda$ et précise son unité.',
          points: 0.5,
          correction: [
            '$$\\lambda = \\dfrac{1}{\\text{MTBF}} = \\dfrac{1}{25\\,000} = 4 \\times 10^{-5}\\ \\text{h}^{-1}$$',
            'Cela correspond à 4 pannes en moyenne pour 100 000 heures de fonctionnement.'
          ]
        },
        {
          enonce: 'Calcule la probabilité qu\'un circulateur fonctionne sans panne pendant une saison de 5 000 heures, puis la probabilité qu\'il tombe en panne avant la fin de la saison. Arrondis au centième.',
          points: 1,
          correction: [
            '$$\\begin{aligned} R(5\\,000) &= \\mathrm{e}^{-4 \\times 10^{-5} \\times 5\\,000} \\\\[8pt] R(5\\,000) &= \\mathrm{e}^{-0{,}2} \\approx 0{,}82 \\end{aligned}$$',
            'Probabilité de panne :$$P(T \\leq 5\\,000) = 1 - \\mathrm{e}^{-0{,}2} \\approx 0{,}18$$'
          ]
        },
        {
          enonce: 'Avec le document 1, lis la durée au bout de laquelle la fiabilité n\'est plus que de 0,6. Compare-la au MTBF.',
          documents: [0],
          points: 0.75,
          correction: [
            'À l\'ordonnée 0,6, on lit environ 13 000 heures. Le calcul donne 12 771 heures.',
            'C\'est la moitié du MTBF seulement : 40 % des circulateurs sont déjà tombés en panne. Le MTBF n\'est donc pas une durée garantie.'
          ]
        },
        {
          enonce: 'Le responsable veut faire une visite préventive avant que la fiabilité ne descende sous 0,9. Au bout de combien d\'heures au plus ? Arrondis à la centaine inférieure.',
          points: 1.25,
          correction: [
            'On résout $R(t) \\geq 0{,}9$ :$$\\begin{aligned} \\mathrm{e}^{-4 \\times 10^{-5}\\,t} &\\geq 0{,}9 \\\\[8pt] -4 \\times 10^{-5}\\,t &\\geq \\ln(0{,}9) \\\\[8pt] t &\\leq -\\dfrac{\\ln(0{,}9)}{4 \\times 10^{-5}} \\\\[8pt] t &\\leq 2\\,634\\ \\text{h} \\end{aligned}$$',
            'La visite doit avoir lieu au bout de 2 600 heures au plus, soit un peu plus d\'une demi-saison.'
          ]
        },
        {
          enonce: 'Un circulateur a déjà fonctionné 5 000 heures sans panne. Calcule la probabilité qu\'il fonctionne encore 5 000 heures de plus. Que remarques-tu ? Ce résultat est-il réaliste pour un appareil très usé ?',
          points: 1.25,
          correction: [
            'C\'est une probabilité conditionnelle :$$\\begin{aligned} P_{T > 5\\,000}(T > 10\\,000) &= \\dfrac{P(T > 10\\,000)}{P(T > 5\\,000)} \\\\[8pt] &= \\dfrac{\\mathrm{e}^{-0{,}4}}{\\mathrm{e}^{-0{,}2}} \\\\[8pt] &= \\mathrm{e}^{-0{,}2} \\approx 0{,}82 \\end{aligned}$$',
            'C\'est la même probabilité que pour un circulateur neuf : la loi exponentielle est sans mémoire.',
            'Ce n\'est pas réaliste pour un appareil très usé. La loi exponentielle suppose un taux de panne constant. Elle convient pour la période normale de fonctionnement, pas pour la fin de vie.'
          ]
        }
      ]
    },
    {
      titre: 'Un circulateur de secours',
      intro: 'On étudie la fiabilité d\'une chaufferie sur une saison. Les pannes des composants sont indépendantes. Les fiabilités sur la saison sont : 0,95 pour la chaudière, 0,82 pour un circulateur et 0,98 pour la régulation.<br/><br/>Les deux montages du document 2 sont comparés.',
      questions: [
        {
          enonce: 'Dans le montage 1, la chaufferie s\'arrête dès qu\'un composant tombe en panne. Calcule sa fiabilité sur la saison, au millième.',
          documents: [1],
          points: 1,
          correction: [
            'Les trois composants doivent fonctionner en même temps. Les pannes sont indépendantes, donc on multiplie :$$\\begin{aligned} R_1 &= 0{,}95 \\times 0{,}82 \\times 0{,}98 \\\\[8pt] R_1 &\\approx 0{,}763 \\end{aligned}$$',
            'Le montage a presque une chance sur quatre de s\'arrêter pendant la saison. Il est moins fiable que son composant le plus faible.'
          ]
        },
        {
          enonce: 'Dans le montage 2, un seul des deux circulateurs suffit. Calcule la fiabilité de l\'ensemble des deux circulateurs, au millième.',
          documents: [1],
          points: 1.25,
          correction: [
            'L\'ensemble ne s\'arrête que si les deux circulateurs tombent en panne pendant la saison.',
            'Probabilité de panne d\'un circulateur : $1 - 0{,}82 = 0{,}18$. Pour les deux :$$0{,}18 \\times 0{,}18 = 0{,}0324$$',
            'Fiabilité de l\'ensemble :$$1 - 0{,}0324 = 0{,}9676 \\approx 0{,}968$$'
          ]
        },
        {
          enonce: 'Déduis-en la fiabilité de la chaufferie avec le montage 2, au millième. Combien de points gagne-t-on ?',
          documents: [1],
          points: 0.75,
          correction: [
            '$$\\begin{aligned} R_2 &= 0{,}95 \\times 0{,}9676 \\times 0{,}98 \\\\[8pt] R_2 &\\approx 0{,}901 \\end{aligned}$$',
            'La fiabilité passe de 76,3 % à 90,1 % : on gagne près de 14 points avec un seul circulateur de plus.'
          ]
        },
        {
          enonce: 'Pour un établissement de santé, l\'exploitant demande une fiabilité de 0,94 au moins. On propose d\'installer aussi une deuxième chaudière en secours, identique à la première. L\'exigence est-elle atteinte ? Quel composant limite maintenant l\'installation ?',
          points: 1.25,
          correction: [
            'Fiabilité des deux chaudières :$$1 - 0{,}05 \\times 0{,}05 = 0{,}9975$$',
            'Fiabilité de la chaufferie :$$\\begin{aligned} R_3 &= 0{,}9975 \\times 0{,}9676 \\times 0{,}98 \\\\[8pt] R_3 &\\approx 0{,}946 \\end{aligned}$$',
            '0,946 est supérieur à 0,94 : l\'exigence est atteinte.',
            'Le groupe de circulateurs (0,968) est maintenant le moins fiable, suivi de près par la régulation (0,98), qui n\'a pas de secours.'
          ]
        }
      ]
    },
    {
      titre: 'Démarrages d\'un vieux brûleur',
      intro: 'Un brûleur ancien se met parfois en sécurité au démarrage : il s\'arrête et un technicien doit le réarmer. À chaque démarrage, la probabilité d\'une mise en sécurité est $p = 0{,}0005$. Les démarrages sont indépendants.<br/><br/>Le brûleur démarre 40 fois par jour. On note $X$ le rang du premier démarrage qui provoque une mise en sécurité, à partir d\'un réarmement.<br/><br/>Rappel : pour une loi géométrique de paramètre $p$, $P(X = k) = (1-p)^{k-1}\\,p$ et $E(X) = \\dfrac{1}{p}$.',
      questions: [
        {
          enonce: 'Justifie que $X$ suit une loi géométrique et donne son paramètre.',
          points: 1,
          correction: [
            'Chaque démarrage est une épreuve à deux issues : mise en sécurité, avec la probabilité 0,0005, ou démarrage normal.',
            'On répète cette épreuve de façon indépendante, avec toujours la même probabilité.',
            '$X$ est le rang de la première mise en sécurité. Donc $X$ suit la loi géométrique de paramètre $p = 0{,}0005$.'
          ]
        },
        {
          enonce: 'Calcule $E(X)$. À combien de jours de fonctionnement cela correspond-il ?',
          points: 1,
          correction: [
            '$$E(X) = \\dfrac{1}{p} = \\dfrac{1}{0{,}0005} = 2\\,000$$',
            'Avec 40 démarrages par jour :$$\\dfrac{2\\,000}{40} = 50\\ \\text{jours}$$Le technicien se déplace en moyenne tous les 50 jours.'
          ]
        },
        {
          enonce: 'Calcule la probabilité que le brûleur fonctionne une semaine complète sans mise en sécurité. Arrondis au millième.',
          points: 1,
          correction: [
            'Une semaine représente $7 \\times 40 = 280$ démarrages. Il faut 280 démarrages normaux de suite :$$\\begin{aligned} P(X > 280) &= (1 - p)^{280} \\\\[8pt] P(X > 280) &= 0{,}9995^{280} \\\\[8pt] P(X > 280) &\\approx 0{,}869 \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Le responsable accepte un risque de 10 % de mise en sécurité entre deux passages. Combien de démarrages au plus peuvent séparer deux passages ? Donne aussi la durée en jours entiers.',
          points: 1.25,
          correction: [
            'On cherche le plus grand entier $n$ tel que $P(X \\leq n) \\leq 0{,}10$, avec $P(X \\leq n) = 1 - 0{,}9995^{n}$ :$$\\begin{aligned} 1 - 0{,}9995^{n} &\\leq 0{,}10 \\\\[8pt] 0{,}9995^{n} &\\geq 0{,}90 \\\\[8pt] n \\times \\ln(0{,}9995) &\\geq \\ln(0{,}90) \\end{aligned}$$',
            '$\\ln(0{,}9995)$ est négatif : l\'inégalité change de sens.$$\\begin{aligned} n &\\leq \\dfrac{\\ln(0{,}90)}{\\ln(0{,}9995)} \\\\[8pt] n &\\leq 210{,}7 \\end{aligned}$$',
            'Il faut 210 démarrages au plus. À 40 par jour, cela fait $\\dfrac{210}{40} = 5{,}25$ : un passage tous les 5 jours.'
          ]
        },
        {
          enonce: 'Un nouveau brûleur est envisagé. Quelle valeur de $p$ ne doit-il pas dépasser pour que le risque de mise en sécurité en une semaine (280 démarrages) soit de 2 % au plus ? Donne le résultat en écriture scientifique, avec deux chiffres significatifs.',
          points: 1,
          correction: [
            'On veut $P(X \\leq 280) \\leq 0{,}02$ :$$\\begin{aligned} 1 - (1 - p)^{280} &\\leq 0{,}02 \\\\[8pt] (1 - p)^{280} &\\geq 0{,}98 \\\\[8pt] 1 - p &\\geq 0{,}98^{\\frac{1}{280}} \\end{aligned}$$',
            '$$\\begin{aligned} p &\\leq 1 - 0{,}98^{\\frac{1}{280}} \\\\[8pt] p &\\leq 7{,}2 \\times 10^{-5} \\end{aligned}$$',
            'Le nouveau brûleur doit être environ 7 fois plus fiable au démarrage que l\'ancien.'
          ]
        }
      ]
    }
  ]
});
