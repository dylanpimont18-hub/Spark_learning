/* =========================================================
   Spark Learning – data/sujets/maths-sujet-5.js
   Sujet d'entraînement de mathématiques : régulation et équation différentielle du second ordre
   Contenu original.
   ========================================================= */

window.SUJETS.push({
  id: 'maths-sujet-5',
  subject: 'maths',
  title: 'Réglage d\'une vanne trois voies',
  resume: 'Comparer deux réglages d\'un régulateur de chauffage : l\'un rapide mais oscillant, l\'autre lent mais sans dépassement.',
  source: null,
  presentation: 'Dans un immeuble de bureaux, une vanne trois voies règle la température de l\'eau envoyée aux radiateurs. Une sonde mesure cette température et un régulateur corrige la position de la vanne.<br/><br/>Le matin, la consigne passe de 40 °C à 50 °C. Selon le réglage du régulateur, l\'eau atteint 50 °C plus ou moins vite, avec ou sans oscillations. Des oscillations répétées usent la vanne et rendent le chauffage irrégulier.<br/><br/>Le cahier des charges demande :<br/><br/>• un dépassement de la consigne de <strong>1 °C au plus</strong> ;<br/><br/>• une température qui reste entre 49 °C et 51 °C au bout de <strong>30 minutes au plus</strong>.<br/><br/>Une technicienne compare deux réglages. Le temps $t$ est en minutes, les températures sont en °C. Les quatre parties peuvent se traiter séparément.',
  documents: [
    {
      titre: 'Document 1. Boucle de régulation',
      html: `<svg viewBox="0 0 360 150" role="img" aria-labelledby="ms5-b-t ms5-b-d">
<title id="ms5-b-t">Boucle de régulation de la température de départ</title>
<desc id="ms5-b-d">La consigne est comparée à la mesure de la sonde. Le régulateur agit sur la vanne trois voies, qui modifie la température de l'eau. La sonde renvoie la mesure au comparateur.</desc>
<text class="texte-doux" x="2" y="24" font-size="13">Consigne</text>
<path class="trait-doux" d="M4 56H50M44 52L50 56L44 60"/>
<circle class="trait" cx="62" cy="56" r="12"/>
<text class="texte" x="41" y="48" font-size="13" text-anchor="middle">+</text>
<text class="texte" x="74" y="84" font-size="13" text-anchor="middle">−</text>
<path class="trait-doux" d="M74 56H92M86 52L92 56L86 60"/>
<rect class="trait" x="92" y="34" width="84" height="44"/><text class="texte" x="134" y="60" font-size="13" text-anchor="middle">Régulateur</text>
<path class="trait-doux" d="M176 56H194M188 52L194 56L188 60"/>
<rect class="trait" x="194" y="34" width="84" height="44"/><text class="texte" x="236" y="53" font-size="13" text-anchor="middle">Vanne</text><text class="texte" x="236" y="69" font-size="13" text-anchor="middle">3 voies</text>
<path class="trait-doux" d="M278 56H354M348 52L354 56L348 60"/>
<text class="texte-doux" x="318" y="46" font-size="13" text-anchor="middle">Eau</text>
<path class="trait-doux" d="M316 56V122H220"/>
<rect class="trait" x="150" y="105" width="70" height="34"/>
<text class="texte" x="185" y="127" font-size="13" text-anchor="middle">Sonde</text>
<path class="trait-doux" d="M150 122H62V68M58 74L62 68L66 74"/>
</svg><p>Le régulateur compare la mesure de la sonde à la consigne, puis agit sur la vanne.</p>`
    },
    {
      titre: 'Document 2. Réponses des deux réglages',
      html: `<svg viewBox="0 0 360 320" role="img" aria-labelledby="ms5-c-t ms5-c-d">
<title id="ms5-c-t">Température de départ d'eau avec deux réglages</title>
<desc id="ms5-c-d">Avec le réglage 1, la température monte vite, dépasse 50 °C, atteint 52,1 °C vers 8 minutes puis oscille et se stabilise. Avec le réglage 2, elle monte lentement vers 50 °C sans dépasser. Deux droites en pointillés marquent 49 °C et 51 °C.</desc>
<path class="axe" opacity="0.25" d="M34 30V276"/>
<path class="axe" opacity="0.25" d="M49.6 30V276"/>
<path class="axe" opacity="0.25" d="M65.2 30V276"/>
<path class="axe" opacity="0.25" d="M80.8 30V276"/>
<path class="axe" opacity="0.25" d="M96.4 30V276"/>
<path class="axe" opacity="0.25" d="M112 30V276"/>
<path class="axe" opacity="0.25" d="M127.6 30V276"/>
<path class="axe" opacity="0.25" d="M143.2 30V276"/>
<path class="axe" opacity="0.25" d="M158.8 30V276"/>
<path class="axe" opacity="0.25" d="M174.4 30V276"/>
<path class="axe" opacity="0.25" d="M190 30V276"/>
<path class="axe" opacity="0.25" d="M205.6 30V276"/>
<path class="axe" opacity="0.25" d="M221.2 30V276"/>
<path class="axe" opacity="0.25" d="M236.8 30V276"/>
<path class="axe" opacity="0.25" d="M252.4 30V276"/>
<path class="axe" opacity="0.25" d="M268 30V276"/>
<path class="axe" opacity="0.25" d="M283.6 30V276"/>
<path class="axe" opacity="0.25" d="M299.2 30V276"/>
<path class="axe" opacity="0.25" d="M314.8 30V276"/>
<path class="axe" opacity="0.25" d="M330.4 30V276"/>
<path class="axe" opacity="0.25" d="M346 30V276"/>
<path class="axe" opacity="0.25" d="M34 276H346"/>
<path class="axe" opacity="0.25" d="M34 258.4H346"/>
<path class="axe" opacity="0.25" d="M34 240.9H346"/>
<path class="axe" opacity="0.25" d="M34 223.3H346"/>
<path class="axe" opacity="0.25" d="M34 205.7H346"/>
<path class="axe" opacity="0.25" d="M34 188.1H346"/>
<path class="axe" opacity="0.25" d="M34 170.6H346"/>
<path class="axe" opacity="0.25" d="M34 153H346"/>
<path class="axe" opacity="0.25" d="M34 135.4H346"/>
<path class="axe" opacity="0.25" d="M34 117.9H346"/>
<path class="axe" opacity="0.25" d="M34 100.3H346"/>
<path class="axe" opacity="0.25" d="M34 82.7H346"/>
<path class="axe" opacity="0.25" d="M34 65.1H346"/>
<path class="axe" opacity="0.25" d="M34 47.6H346"/>
<path class="axe" opacity="0.25" d="M34 30H346"/>
<path class="axe" d="M34 26V276H346"/>
<text class="texte-doux" x="34" y="292" font-size="13" text-anchor="middle">0</text>
<text class="texte-doux" x="112" y="292" font-size="13" text-anchor="middle">10</text>
<text class="texte-doux" x="190" y="292" font-size="13" text-anchor="middle">20</text>
<text class="texte-doux" x="268" y="292" font-size="13" text-anchor="middle">30</text>
<text class="texte-doux" x="346" y="292" font-size="13" text-anchor="middle">40</text>
<text class="texte-doux" x="28" y="280" font-size="13" text-anchor="end">40</text>
<text class="texte-doux" x="28" y="244.9" font-size="13" text-anchor="end">42</text>
<text class="texte-doux" x="28" y="209.7" font-size="13" text-anchor="end">44</text>
<text class="texte-doux" x="28" y="174.6" font-size="13" text-anchor="end">46</text>
<text class="texte-doux" x="28" y="139.4" font-size="13" text-anchor="end">48</text>
<text class="texte-doux" x="28" y="104.3" font-size="13" text-anchor="end">50</text>
<text class="texte-doux" x="28" y="69.1" font-size="13" text-anchor="end">52</text>
<text class="texte-doux" x="28" y="34" font-size="13" text-anchor="end">54</text>
<text class="texte-doux" x="4" y="14" font-size="13">Température de l'eau (°C)</text>
<text class="texte-doux" x="346" y="312" font-size="13" text-anchor="end">Temps t (min)</text>
<path class="trait" d="M34 276L36 274.9L37.9 271.9L39.9 267.1L41.8 260.8L43.8 253.2L45.7 244.5L47.6 234.9L49.6 224.6L51.5 213.8L53.5 202.7L55.5 191.4L57.4 180.2L59.4 169L61.3 158.1L63.3 147.6L65.2 137.4L67.2 127.8L69.1 118.8L71 110.5L73 102.8L75 95.8L76.9 89.5L78.8 84L80.8 79.1L82.8 75L84.7 71.6L86.7 68.8L88.6 66.7L90.5 65.2L92.5 64.2L94.5 63.8L96.4 63.8L98.3 64.3L100.3 65.1L102.3 66.3L104.2 67.8L106.2 69.5L108.1 71.5L110 73.5L112 75.7L113.9 78L115.9 80.4L117.8 82.7L119.8 85L121.8 87.3L123.7 89.6L125.7 91.7L127.6 93.7L129.6 95.7L131.5 97.5L133.4 99.1L135.4 100.6L137.3 102L139.3 103.2L141.3 104.3L143.2 105.2L145.2 106L147.1 106.6L149.1 107.1L151 107.5L152.9 107.7L154.9 107.8L156.8 107.9L158.8 107.8L160.8 107.7L162.7 107.5L164.7 107.2L166.6 106.8L168.6 106.4L170.5 106L172.4 105.6L174.4 105.1L176.3 104.6L178.3 104.1L180.3 103.7L182.2 103.2L184.2 102.7L186.1 102.3L188.1 101.8L190 101.4L191.9 101L193.9 100.7L195.9 100.3L197.8 100L199.8 99.8L201.7 99.5L203.6 99.3L205.6 99.2L207.6 99L209.5 98.9L211.4 98.8L213.4 98.8L215.4 98.7L217.3 98.7L219.3 98.7L221.2 98.7L223.1 98.8L225.1 98.8L227.1 98.9L229 99L230.9 99.1L232.9 99.1L234.9 99.2L236.8 99.3L238.8 99.4L240.7 99.5L242.6 99.6L244.6 99.7L246.6 99.8L248.5 99.9L250.4 100L252.4 100.1L254.4 100.2L256.3 100.2L258.3 100.3L260.2 100.4L262.1 100.4L264.1 100.5L266.1 100.5L268 100.5L269.9 100.6L271.9 100.6L273.9 100.6L275.8 100.6L277.8 100.6L279.7 100.6L281.6 100.6L283.6 100.6L285.6 100.6L287.5 100.6L289.4 100.6L291.4 100.5L293.4 100.5L295.3 100.5L297.3 100.5L299.2 100.5L301.1 100.4L303.1 100.4L305.1 100.4L307 100.4L308.9 100.4L310.9 100.3L312.9 100.3L314.8 100.3L316.8 100.3L318.7 100.3L320.6 100.3L322.6 100.3L324.6 100.3L326.5 100.2L328.4 100.2L330.4 100.2L332.4 100.2L334.3 100.2L336.3 100.2L338.2 100.2L340.1 100.2L342.1 100.2L344.1 100.2L346 100.2"/>
<path class="froid" d="M34 276L37.5 275.5L40.9 274.1L44.4 272.1L47.9 269.4L51.3 266.2L54.8 262.7L58.3 258.8L61.7 254.8L65.2 250.5L68.7 246.1L72.1 241.7L75.6 237.2L79.1 232.7L82.5 228.2L86 223.7L89.5 219.3L92.9 215L96.4 210.7L99.9 206.6L103.3 202.5L106.8 198.6L110.3 194.8L113.7 191L117.2 187.4L120.7 183.9L124.1 180.5L127.6 177.3L131.1 174.1L134.5 171.1L138 168.2L141.5 165.3L144.9 162.6L148.4 160L151.9 157.5L155.3 155.1L158.8 152.8L162.3 150.6L165.7 148.4L169.2 146.4L172.7 144.4L176.1 142.5L179.6 140.7L183.1 139L186.5 137.3L190 135.7L193.5 134.2L196.9 132.8L200.4 131.4L203.9 130L207.3 128.7L210.8 127.5L214.3 126.3L217.7 125.2L221.2 124.1L224.7 123.1L228.1 122.1L231.6 121.2L235.1 120.3L238.5 119.4L242 118.6L245.5 117.8L248.9 117L252.4 116.3L255.9 115.6L259.3 114.9L262.8 114.3L266.3 113.7L269.7 113.1L273.2 112.6L276.7 112L280.1 111.5L283.6 111L287.1 110.6L290.5 110.1L294 109.7L297.5 109.3L300.9 108.9L304.4 108.5L307.9 108.2L311.3 107.8L314.8 107.5L318.3 107.2L321.7 106.9L325.2 106.6L328.7 106.3L332.1 106.1L335.6 105.8L339.1 105.6L342.5 105.3L346 105.1"/>
<path class="pointille" d="M34 117.9L346 117.9"/>
<path class="pointille" d="M34 82.7L346 82.7"/>
<text style="paint-order:stroke;stroke:var(--al-fond);stroke-width:5px" class="accent" x="119.8" y="59.9" font-size="13">Réglage 1</text>
<text style="paint-order:stroke;stroke:var(--al-fond);stroke-width:5px" class="texte" x="131.5" y="188.1" font-size="13">Réglage 2</text>
</svg><p>Température de l'eau après le changement de consigne. Les pointillés marquent 49 °C et 51 °C.</p>`
    }
  ],
  parties: [
    {
      titre: 'Réglage 1 : résolution de l\'équation différentielle',
      intro: 'Avec le réglage 1, la température de l\'eau est une fonction du temps, solution de l\'équation différentielle $(E_1)$ :$$y\'\' + 0{,}4\\,y\' + 0{,}2\\,y = 10$$Au changement de consigne, l\'eau est à 40 °C et sa température est stable : $y(0) = 40$ et $y\'(0) = 0$.<br/><br/>Rappel : si l\'équation caractéristique a deux solutions complexes $\\alpha + \\mathrm{i}\\beta$ et $\\alpha - \\mathrm{i}\\beta$, les solutions de l\'équation homogène sont $\\mathrm{e}^{\\alpha t}\\big(A\\cos(\\beta t) + B\\sin(\\beta t)\\big)$.',
      questions: [
        {
          enonce: 'Résous dans $\\mathbb{C}$ l\'équation caractéristique $r^2 + 0{,}4\\,r + 0{,}2 = 0$.',
          points: 1.25,
          correction: [
            'Discriminant :$$\\begin{aligned} \\Delta &= 0{,}4^2 - 4 \\times 1 \\times 0{,}2 \\\\[8pt] \\Delta &= 0{,}16 - 0{,}8 = -0{,}64 \\end{aligned}$$',
            '$\\Delta$ est négatif : il y a deux solutions complexes conjuguées. Avec $\\sqrt{0{,}64} = 0{,}8$ :$$\\begin{aligned} r_1 &= \\dfrac{-0{,}4 + 0{,}8\\,\\mathrm{i}}{2} = -0{,}2 + 0{,}4\\,\\mathrm{i} \\\\[8pt] r_2 &= -0{,}2 - 0{,}4\\,\\mathrm{i} \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Déduis-en les solutions de l\'équation homogène $y\'\' + 0{,}4\\,y\' + 0{,}2\\,y = 0$. La réponse sera-t-elle oscillante ?',
          points: 0.75,
          correction: [
            'Ici $\\alpha = -0{,}2$ et $\\beta = 0{,}4$ :$$y(t) = \\mathrm{e}^{-0{,}2t}\\big(A\\cos(0{,}4t) + B\\sin(0{,}4t)\\big)$$où $A$ et $B$ sont deux constantes réelles.',
            'Oui : le cosinus et le sinus font osciller la réponse, et le facteur $\\mathrm{e}^{-0{,}2t}$ amortit ces oscillations.'
          ]
        },
        {
          enonce: 'Détermine une fonction constante solution de $(E_1)$. Que représente-t-elle ?',
          points: 0.75,
          correction: [
            'Pour une fonction constante $y = c$, les dérivées sont nulles :$$\\begin{aligned} 0{,}2\\,c &= 10 \\\\[8pt] c &= \\dfrac{10}{0{,}2} = 50 \\end{aligned}$$',
            'C\'est la nouvelle consigne, 50 °C : la température vers laquelle l\'eau se stabilise.'
          ]
        },
        {
          enonce: 'Écris les solutions de $(E_1)$, puis utilise $y(0) = 40$ pour trouver $A$.',
          points: 1,
          correction: [
            'Les solutions de $(E_1)$ sont :$$y(t) = 50 + \\mathrm{e}^{-0{,}2t}\\big(A\\cos(0{,}4t) + B\\sin(0{,}4t)\\big)$$',
            'À l\'instant 0, $\\mathrm{e}^0 = 1$, $\\cos 0 = 1$ et $\\sin 0 = 0$ :$$\\begin{aligned} y(0) &= 50 + A = 40 \\\\[8pt] A &= -10 \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Utilise $y\'(0) = 0$ pour trouver $B$, puis donne l\'expression de $y(t)$.',
          points: 1.25,
          correction: [
            'On dérive le produit, puis on prend $t = 0$. Il reste :$$y\'(0) = -0{,}2\\,A + 0{,}4\\,B$$',
            '$$\\begin{aligned} -0{,}2 \\times (-10) + 0{,}4\\,B &= 0 \\\\[8pt] 0{,}4\\,B &= -2 \\\\[8pt] B &= -5 \\end{aligned}$$',
            'La température de l\'eau avec le réglage 1 est :$$\\begin{aligned} y(t) = 50 - \\mathrm{e}^{-0{,}2t}\\big(&10\\cos(0{,}4t) \\\\[8pt] &+ 5\\sin(0{,}4t)\\big) \\end{aligned}$$'
          ]
        }
      ]
    },
    {
      titre: 'Réglage 1 : étude du dépassement',
      intro: 'La température de l\'eau avec le réglage 1 est donnée, pour $t \\geq 0$, par :$$f(t) = 50 - \\mathrm{e}^{-0{,}2t}\\big(10\\cos(0{,}4t) + 5\\sin(0{,}4t)\\big)$$Les angles sont en radians.',
      questions: [
        {
          enonce: 'Montre que $f\'(t) = 5\\,\\mathrm{e}^{-0{,}2t}\\sin(0{,}4t)$.',
          points: 1.5,
          correction: [
            'On pose $u = \\mathrm{e}^{-0{,}2t}$ et $v = 10\\cos(0{,}4t) + 5\\sin(0{,}4t)$, donc $f = 50 - uv$ et $f\' = -(u\'v + uv\')$.',
            '$$\\begin{aligned} u\' &= -0{,}2\\,\\mathrm{e}^{-0{,}2t} \\\\[8pt] v\' &= -4\\sin(0{,}4t) + 2\\cos(0{,}4t) \\end{aligned}$$',
            'On met $\\mathrm{e}^{-0{,}2t}$ en facteur :$$\\begin{aligned} f\'(t) = \\mathrm{e}^{-0{,}2t}\\big[&2\\cos(0{,}4t) + \\sin(0{,}4t) \\\\[8pt] &+ 4\\sin(0{,}4t) - 2\\cos(0{,}4t)\\big] \\end{aligned}$$',
            'Les cosinus s\'annulent :$$f\'(t) = 5\\,\\mathrm{e}^{-0{,}2t}\\sin(0{,}4t)$$'
          ]
        },
        {
          enonce: 'Étudie le signe de $f\'(t)$ sur l\'intervalle $[0\\ ;\\ 5\\pi]$ et dresse le tableau de variations de $f$. On donne $f(5\\pi) \\approx 49{,}6$.',
          points: 1.25,
          correction: [
            '$5\\,\\mathrm{e}^{-0{,}2t}$ est toujours positif : $f\'(t)$ a le signe de $\\sin(0{,}4t)$.',
            'Quand $t$ va de 0 à $5\\pi$, l\'angle $0{,}4t$ va de 0 à $2\\pi$. Le sinus est positif de 0 à $\\pi$, puis négatif de $\\pi$ à $2\\pi$. Il s\'annule pour :$$0{,}4\\,t = \\pi \\iff t = \\dfrac{\\pi}{0{,}4} = 2{,}5\\pi$$',
            '<table><thead><tr><th>$t$</th><th>$0$</th><th></th><th>$2{,}5\\pi$</th><th></th><th>$5\\pi$</th></tr></thead><tbody><tr><td>$f\'(t)$</td><td>0</td><td>+</td><td>0</td><td>−</td><td>0</td></tr><tr><td>$f(t)$</td><td>40</td><td>↗</td><td>52,1</td><td>↘</td><td>49,6</td></tr></tbody></table>'
          ]
        },
        {
          enonce: 'Calcule l\'instant où la température est maximale, puis cette température maximale. Arrondis au dixième.',
          points: 1.25,
          correction: [
            'Le maximum est atteint pour :$$t = 2{,}5\\pi \\approx 7{,}9\\ \\text{min}$$',
            'À cet instant, $0{,}4t = \\pi$, avec $\\cos\\pi = -1$ et $\\sin\\pi = 0$ :$$\\begin{aligned} f(2{,}5\\pi) &= 50 - \\mathrm{e}^{-0{,}5\\pi} \\times (-10) \\\\[8pt] f(2{,}5\\pi) &= 50 + 10\\,\\mathrm{e}^{-0{,}5\\pi} \\\\[8pt] f(2{,}5\\pi) &\\approx 52{,}1\\ \\text{°C} \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Le réglage 1 respecte-t-il la limite de dépassement du cahier des charges ? Exprime aussi le dépassement en pourcentage de la variation de consigne.',
          points: 1,
          correction: [
            'Dépassement de la consigne :$$52{,}1 - 50 = 2{,}1\\ \\text{°C}$$C\'est plus que la limite de 1 °C : le réglage 1 ne respecte pas le cahier des charges.',
            'La consigne a varié de $50 - 40 = 10\\ \\text{°C}$. Le dépassement représente donc :$$\\dfrac{2{,}1}{10} = 0{,}21 = 21\\ \\%$$'
          ]
        }
      ]
    },
    {
      titre: 'Réglage 2 : réponse sans oscillation',
      intro: 'La technicienne diminue le gain du régulateur. Avec un gain réglé à la valeur $k$ positive, la température est solution de :$$y\'\' + 0{,}4\\,y\' + k\\,y = 50\\,k$$Le réglage 2 correspond à $k = 0{,}03$.<br/><br/>Rappel : si l\'équation caractéristique a deux solutions réelles différentes $r_1$ et $r_2$, les solutions de l\'équation homogène sont $A\\,\\mathrm{e}^{r_1 t} + B\\,\\mathrm{e}^{r_2 t}$.',
      questions: [
        {
          enonce: 'Pour quelles valeurs de $k$ la réponse n\'oscille-t-elle pas ?',
          points: 1,
          correction: [
            'L\'équation caractéristique est $r^2 + 0{,}4\\,r + k = 0$. Son discriminant est :$$\\Delta = 0{,}16 - 4k$$',
            'La réponse oscille quand $\\Delta < 0$. Elle n\'oscille pas quand :$$\\begin{aligned} 0{,}16 - 4k &\\geq 0 \\\\[8pt] k &\\leq 0{,}04 \\end{aligned}$$',
            'Il faut donc $0 < k \\leq 0{,}04$. La valeur $0{,}03$ convient.'
          ]
        },
        {
          enonce: 'On prend $k = 0{,}03$. Résous l\'équation caractéristique, puis donne toutes les solutions de $y\'\' + 0{,}4\\,y\' + 0{,}03\\,y = 1{,}5$.',
          points: 1.25,
          correction: [
            '$\\Delta = 0{,}16 - 0{,}12 = 0{,}04$, positif, et $\\sqrt{0{,}04} = 0{,}2$ :$$\\begin{aligned} r_1 &= \\dfrac{-0{,}4 + 0{,}2}{2} = -0{,}1 \\\\[8pt] r_2 &= \\dfrac{-0{,}4 - 0{,}2}{2} = -0{,}3 \\end{aligned}$$',
            'Solution constante : $c = \\dfrac{1{,}5}{0{,}03} = 50$.',
            'Les solutions sont :$$y(t) = 50 + A\\,\\mathrm{e}^{-0{,}1t} + B\\,\\mathrm{e}^{-0{,}3t}$$'
          ]
        },
        {
          enonce: 'Vérifie que la fonction $g(t) = 50 - 15\\,\\mathrm{e}^{-0{,}1t} + 5\\,\\mathrm{e}^{-0{,}3t}$ correspond aux conditions de départ : 40 °C et une température stable.',
          points: 1,
          correction: [
            'Cette fonction a bien la forme trouvée, avec $A = -15$ et $B = 5$.',
            'Température de départ :$$g(0) = 50 - 15 + 5 = 40$$',
            'Dérivée :$$\\begin{aligned} g\'(t) &= 1{,}5\\,\\mathrm{e}^{-0{,}1t} - 1{,}5\\,\\mathrm{e}^{-0{,}3t} \\\\[8pt] g\'(0) &= 1{,}5 - 1{,}5 = 0 \\end{aligned}$$La température est bien stable au départ.'
          ]
        },
        {
          enonce: 'Montre que $g\'(t) = 1{,}5\\,\\mathrm{e}^{-0{,}1t}\\big(1 - \\mathrm{e}^{-0{,}2t}\\big)$ et déduis-en le sens de variation de $g$ sur $[0\\ ;\\ +\\infty[$.',
          points: 1.25,
          correction: [
            'On met $1{,}5\\,\\mathrm{e}^{-0{,}1t}$ en facteur dans $g\'(t) = 1{,}5\\,\\mathrm{e}^{-0{,}1t} - 1{,}5\\,\\mathrm{e}^{-0{,}3t}$. Comme $\\mathrm{e}^{-0{,}3t} = \\mathrm{e}^{-0{,}1t} \\times \\mathrm{e}^{-0{,}2t}$ :$$g\'(t) = 1{,}5\\,\\mathrm{e}^{-0{,}1t}\\big(1 - \\mathrm{e}^{-0{,}2t}\\big)$$',
            'Pour $t > 0$, on a $\\mathrm{e}^{-0{,}2t} < 1$. La parenthèse est positive, et l\'exponentielle aussi : $g\'(t) > 0$.',
            '$g$ est strictement croissante sur $[0\\ ;\\ +\\infty[$.'
          ]
        },
        {
          enonce: 'Détermine la limite de $g$ en $+\\infty$. Le réglage 2 peut-il provoquer un dépassement de la consigne ?',
          points: 1,
          correction: [
            'Les deux exponentielles tendent vers 0 :$$\\lim_{t \\to +\\infty} g(t) = 50$$La droite d\'équation $y = 50$ est une asymptote à la courbe.',
            '$g$ est croissante et sa limite est 50 : la température s\'approche de 50 °C en restant toujours en dessous. Il n\'y a aucun dépassement.'
          ]
        }
      ]
    },
    {
      titre: 'Comparaison des deux réglages',
      intro: 'Les réponses des deux réglages sont tracées dans le document 2. Pour le réglage 2, la température est :$$g(t) = 50 - 15\\,\\mathrm{e}^{-0{,}1t} + 5\\,\\mathrm{e}^{-0{,}3t}$$',
      questions: [
        {
          enonce: 'Pour chaque réglage, lis sur le document 2 la durée au bout de laquelle la température reste définitivement entre 49 °C et 51 °C. L\'exigence de 30 minutes est-elle respectée ?',
          documents: [1],
          points: 1.25,
          correction: [
            'Réglage 1 : la courbe entre une première fois dans la bande, en sort par le haut, puis y revient définitivement vers 11 min.',
            'Réglage 2 : la courbe passe au-dessus de 49 °C vers 27 min et y reste.',
            'Les deux durées sont inférieures à 30 minutes : les deux réglages respectent cette exigence.'
          ]
        },
        {
          enonce: 'Avec le réglage 2, l\'écart entre la consigne et l\'eau est $50 - g(t)$. Calcule sa valeur moyenne pendant les 30 premières minutes, au dixième de degré :$$m = \\dfrac{1}{30}\\int_0^{30} \\big(50 - g(t)\\big)\\,\\mathrm{d}t$$',
          points: 2,
          correction: [
            'L\'écart est $50 - g(t) = 15\\,\\mathrm{e}^{-0{,}1t} - 5\\,\\mathrm{e}^{-0{,}3t}$.',
            'Une primitive est :$$H(t) = -150\\,\\mathrm{e}^{-0{,}1t} + \\dfrac{5}{0{,}3}\\,\\mathrm{e}^{-0{,}3t}$$',
            'Valeurs aux bornes :$$\\begin{aligned} H(30) &= -150\\,\\mathrm{e}^{-3} + \\dfrac{5}{0{,}3}\\,\\mathrm{e}^{-9} \\\\[8pt] H(30) &\\approx -7{,}47 \\\\[8pt] H(0) &= -150 + \\dfrac{5}{0{,}3} \\approx -133{,}33 \\end{aligned}$$',
            'Intégrale et valeur moyenne :$$\\begin{aligned} H(30) - H(0) &\\approx 125{,}87 \\\\[8pt] m &\\approx \\dfrac{125{,}87}{30} \\approx 4{,}2\\ \\text{°C} \\end{aligned}$$',
            'Pendant la première demi-heure, l\'eau est en moyenne 4,2 °C sous la consigne.'
          ]
        },
        {
          enonce: 'Quel réglage la technicienne doit-elle choisir ? Donne un avantage et un inconvénient de ce choix, puis propose une piste d\'amélioration.',
          points: 1.25,
          correction: [
            'Le réglage 2 : il ne provoque aucun dépassement et stabilise la température en 27 min. Le réglage 1 dépasse la consigne de 2,1 °C, ce qui est refusé par le cahier des charges.',
            'Avantage : pas d\'oscillation, donc moins d\'usure de la vanne. Inconvénient : la montée est plus lente, avec un écart moyen de 4,2 °C pendant la première demi-heure.',
            'Piste : essayer un gain un peu plus grand, entre 0,03 et 0,04. La réponse est alors plus rapide, et elle n\'oscille toujours pas.'
          ]
        }
      ]
    }
  ]
});
