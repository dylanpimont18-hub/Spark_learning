/* =========================================================
   Spark Learning – data/sujets/maths-sujet-6.js
   Sujet d'entraînement de mathématiques : optimisation d'une isolation et d'un réseau
   Contenu original.
   ========================================================= */

window.SUJETS.push({
  id: 'maths-sujet-6',
  subject: 'maths',
  title: 'Isolation et réseau d\'un groupe scolaire',
  resume: 'Chercher l\'épaisseur d\'isolant, la forme du ballon et le tracé de réseau les moins coûteux d\'une rénovation.',
  source: null,
  presentation: 'Une commune rénove une école. Le bureau d\'études doit isoler une toiture de 300 m², installer un ballon tampon et relier la chaufferie à une nouvelle sous-station.<br/><br/>Dans les trois cas, dépenser plus au départ ne donne pas toujours le meilleur résultat. Il faut chercher la solution optimale, puis vérifier qu\'elle est réalisable sur le chantier.<br/><br/>Les prix, les durées de calcul et les données climatiques sont fixés par le bureau d\'études. Les quatre parties sont indépendantes.',
  documents: [
    {
      titre: 'Document 1. Coût total de l\'isolation',
      html: `<svg viewBox="0 0 360 290" role="img" aria-labelledby="ms6-c-t ms6-c-d">
<title id="ms6-c-t">Coût total sur 20 ans selon l'épaisseur d'isolant</title>
<desc id="ms6-c-d">La courbe descend vite, passe par un minimum proche de 18 cm, puis remonte lentement.</desc>
<path class="axe" opacity="0.25" d="M44 30V246"/>
<path class="axe" opacity="0.25" d="M81.8 30V246"/>
<path class="axe" opacity="0.25" d="M119.5 30V246"/>
<path class="axe" opacity="0.25" d="M157.3 30V246"/>
<path class="axe" opacity="0.25" d="M195 30V246"/>
<path class="axe" opacity="0.25" d="M232.8 30V246"/>
<path class="axe" opacity="0.25" d="M270.5 30V246"/>
<path class="axe" opacity="0.25" d="M308.3 30V246"/>
<path class="axe" opacity="0.25" d="M346 30V246"/>
<path class="axe" opacity="0.25" d="M44 246H346"/>
<path class="axe" opacity="0.25" d="M44 230.6H346"/>
<path class="axe" opacity="0.25" d="M44 215.1H346"/>
<path class="axe" opacity="0.25" d="M44 199.7H346"/>
<path class="axe" opacity="0.25" d="M44 184.3H346"/>
<path class="axe" opacity="0.25" d="M44 168.9H346"/>
<path class="axe" opacity="0.25" d="M44 153.4H346"/>
<path class="axe" opacity="0.25" d="M44 138H346"/>
<path class="axe" opacity="0.25" d="M44 122.6H346"/>
<path class="axe" opacity="0.25" d="M44 107.1H346"/>
<path class="axe" opacity="0.25" d="M44 91.7H346"/>
<path class="axe" opacity="0.25" d="M44 76.3H346"/>
<path class="axe" opacity="0.25" d="M44 60.9H346"/>
<path class="axe" opacity="0.25" d="M44 45.4H346"/>
<path class="axe" opacity="0.25" d="M44 30H346"/>
<path class="axe" d="M44 26V246H346"/>
<text class="texte-doux" x="44" y="262" font-size="13" text-anchor="middle">0</text>
<text class="texte-doux" x="119.5" y="262" font-size="13" text-anchor="middle">10</text>
<text class="texte-doux" x="195" y="262" font-size="13" text-anchor="middle">20</text>
<text class="texte-doux" x="270.5" y="262" font-size="13" text-anchor="middle">30</text>
<text class="texte-doux" x="346" y="262" font-size="13" text-anchor="middle">40</text>
<text class="texte-doux" x="38" y="250" font-size="13" text-anchor="end">0</text>
<text class="texte-doux" x="38" y="219.1" font-size="13" text-anchor="end">40</text>
<text class="texte-doux" x="38" y="188.3" font-size="13" text-anchor="end">80</text>
<text class="texte-doux" x="38" y="157.4" font-size="13" text-anchor="end">120</text>
<text class="texte-doux" x="38" y="126.6" font-size="13" text-anchor="end">160</text>
<text class="texte-doux" x="38" y="95.7" font-size="13" text-anchor="end">200</text>
<text class="texte-doux" x="38" y="64.9" font-size="13" text-anchor="end">240</text>
<text class="texte-doux" x="38" y="34" font-size="13" text-anchor="end">280</text>
<text class="texte-doux" x="4" y="14" font-size="13">Coût (€/m²)</text>
<text class="texte-doux" x="346" y="282" font-size="13" text-anchor="end">Épaisseur d'isolant x (cm)</text>
<path class="trait" d="M44 49.3L45.9 69.6L47.8 85.9L49.7 99.1L51.5 110.1L53.4 119.3L55.3 127.2L57.2 134.1L59.1 140L61 145.2L62.9 149.8L64.8 153.9L66.7 157.6L68.5 160.9L70.4 163.9L72.3 166.6L74.2 169L76.1 171.2L78 173.3L79.9 175.2L81.8 176.9L83.6 178.5L85.5 180L87.4 181.3L89.3 182.6L91.2 183.8L93.1 184.8L95 185.9L96.8 186.8L98.7 187.7L100.6 188.5L102.5 189.3L104.4 190L106.3 190.7L108.2 191.3L110.1 191.9L112 192.4L113.8 193L115.7 193.4L117.6 193.9L119.5 194.3L121.4 194.7L123.3 195.1L125.2 195.4L127.1 195.8L128.9 196.1L130.8 196.4L132.7 196.6L134.6 196.9L136.5 197.1L138.4 197.3L140.3 197.5L142.2 197.7L144 197.9L145.9 198L147.8 198.2L149.7 198.3L151.6 198.5L153.5 198.6L155.4 198.7L157.3 198.8L159.1 198.8L161 198.9L162.9 199L164.8 199L166.7 199.1L168.6 199.1L170.5 199.2L172.3 199.2L174.2 199.2L176.1 199.2L178 199.2L179.9 199.3L181.8 199.2L183.7 199.2L185.6 199.2L187.4 199.2L189.3 199.2L191.2 199.2L193.1 199.1L195 199.1L196.9 199L198.8 199L200.7 198.9L202.6 198.9L204.4 198.8L206.3 198.8L208.2 198.7L210.1 198.6L212 198.6L213.9 198.5L215.8 198.4L217.6 198.3L219.5 198.2L221.4 198.2L223.3 198.1L225.2 198L227.1 197.9L229 197.8L230.9 197.7L232.8 197.6L234.6 197.5L236.5 197.4L238.4 197.2L240.3 197.1L242.2 197L244.1 196.9L246 196.8L247.9 196.7L249.7 196.5L251.6 196.4L253.5 196.3L255.4 196.2L257.3 196L259.2 195.9L261.1 195.8L262.9 195.6L264.8 195.5L266.7 195.4L268.6 195.2L270.5 195.1L272.4 194.9L274.3 194.8L276.2 194.7L278.1 194.5L279.9 194.4L281.8 194.2L283.7 194.1L285.6 193.9L287.5 193.8L289.4 193.6L291.3 193.5L293.1 193.3L295 193.1L296.9 193L298.8 192.8L300.7 192.7L302.6 192.5L304.5 192.3L306.4 192.2L308.3 192L310.1 191.9L312 191.7L313.9 191.5L315.8 191.4L317.7 191.2L319.6 191L321.5 190.9L323.4 190.7L325.2 190.5L327.1 190.3L329 190.2L330.9 190L332.8 189.8L334.7 189.6L336.6 189.5L338.4 189.3L340.3 189.1L342.2 188.9L344.1 188.8L346 188.6"/>
<text style="paint-order:stroke;stroke:var(--al-fond);stroke-width:5px" class="accent" x="112" y="149.6" font-size="13">y = C(x)</text>
</svg><p>Coût total sur 20 ans, par mètre carré de toiture, en fonction de l'épaisseur d'isolant.</p>`
    },
    {
      titre: 'Document 2. Ballon tampon',
      html: `<svg viewBox="0 0 360 214" role="img" aria-labelledby="ms6-r-t ms6-r-d">
<title id="ms6-r-t">Ballon tampon cylindrique</title>
<desc id="ms6-r-d">Cylindre vertical de rayon r et de hauteur h.</desc>
<ellipse class="trait" cx="170" cy="42" rx="68" ry="18"/>
<path class="trait" d="M102 42V170A68 18 0 0 0 238 170V42"/>
<path class="pointille" d="M102 170A68 18 0 0 1 238 170"/>
<path class="froid" d="M170 42L238 42"/>
<circle class="point" cx="170" cy="42" r="3"/>
<text class="texte" x="198" y="37" font-size="13" text-anchor="middle">r</text>
<path class="froid" d="M264 42V170M260 49L264 42L268 49M260 163L264 170L268 163"/>
<text class="texte" x="276" y="111" font-size="13">h</text>
</svg><p>Le ballon est un cylindre fermé, de rayon r et de hauteur h.</p>`
    },
    {
      titre: 'Document 3. Pertes de la toiture',
      html: `<svg viewBox="0 0 360 270" role="img" aria-labelledby="ms6-p-t ms6-p-d">
<title id="ms6-p-t">Puissance perdue par la toiture pendant une journée</title>
<desc id="ms6-p-d">Courbe sinusoïdale entre 0,66 kW à 16 heures et 1,26 kW à 4 heures, autour de 0,96 kW.</desc>
<path class="axe" opacity="0.25" d="M44 30V226"/>
<path class="axe" opacity="0.25" d="M69.2 30V226"/>
<path class="axe" opacity="0.25" d="M94.3 30V226"/>
<path class="axe" opacity="0.25" d="M119.5 30V226"/>
<path class="axe" opacity="0.25" d="M144.7 30V226"/>
<path class="axe" opacity="0.25" d="M169.8 30V226"/>
<path class="axe" opacity="0.25" d="M195 30V226"/>
<path class="axe" opacity="0.25" d="M220.2 30V226"/>
<path class="axe" opacity="0.25" d="M245.3 30V226"/>
<path class="axe" opacity="0.25" d="M270.5 30V226"/>
<path class="axe" opacity="0.25" d="M295.7 30V226"/>
<path class="axe" opacity="0.25" d="M320.8 30V226"/>
<path class="axe" opacity="0.25" d="M346 30V226"/>
<path class="axe" opacity="0.25" d="M44 226H346"/>
<path class="axe" opacity="0.25" d="M44 198H346"/>
<path class="axe" opacity="0.25" d="M44 170H346"/>
<path class="axe" opacity="0.25" d="M44 142H346"/>
<path class="axe" opacity="0.25" d="M44 114H346"/>
<path class="axe" opacity="0.25" d="M44 86H346"/>
<path class="axe" opacity="0.25" d="M44 58H346"/>
<path class="axe" opacity="0.25" d="M44 30H346"/>
<path class="axe" d="M44 26V226H346"/>
<text class="texte-doux" x="44" y="242" font-size="13" text-anchor="middle">0</text>
<text class="texte-doux" x="94.3" y="242" font-size="13" text-anchor="middle">4</text>
<text class="texte-doux" x="144.7" y="242" font-size="13" text-anchor="middle">8</text>
<text class="texte-doux" x="195" y="242" font-size="13" text-anchor="middle">12</text>
<text class="texte-doux" x="245.3" y="242" font-size="13" text-anchor="middle">16</text>
<text class="texte-doux" x="295.7" y="242" font-size="13" text-anchor="middle">20</text>
<text class="texte-doux" x="346" y="242" font-size="13" text-anchor="middle">24</text>
<text class="texte-doux" x="38" y="230" font-size="13" text-anchor="end">0</text>
<text class="texte-doux" x="38" y="202" font-size="13" text-anchor="end">0,2</text>
<text class="texte-doux" x="38" y="174" font-size="13" text-anchor="end">0,4</text>
<text class="texte-doux" x="38" y="146" font-size="13" text-anchor="end">0,6</text>
<text class="texte-doux" x="38" y="118" font-size="13" text-anchor="end">0,8</text>
<text class="texte-doux" x="38" y="90" font-size="13" text-anchor="end">1</text>
<text class="texte-doux" x="38" y="62" font-size="13" text-anchor="end">1,2</text>
<text class="texte-doux" x="38" y="34" font-size="13" text-anchor="end">1,4</text>
<text class="texte-doux" x="4" y="14" font-size="13">Puissance (kW)</text>
<text class="texte-doux" x="346" y="262" font-size="13" text-anchor="end">Heure t (h)</text>
<path class="trait" d="M44 70.6L47.4 68.1L50.7 65.7L54.1 63.5L57.4 61.4L60.8 59.4L64.1 57.6L67.5 56L70.8 54.5L74.2 53.2L77.6 52.1L80.9 51.2L84.3 50.5L87.6 50L91 49.7L94.3 49.6L97.7 49.7L101 50L104.4 50.5L107.8 51.2L111.1 52.1L114.5 53.2L117.8 54.5L121.2 56L124.5 57.6L127.9 59.4L131.2 61.4L134.6 63.5L138 65.7L141.3 68.1L144.7 70.6L148 73.2L151.4 75.9L154.7 78.6L158.1 81.4L161.4 84.3L164.8 87.2L168.2 90.1L171.5 93.1L174.9 96L178.2 98.9L181.6 101.8L184.9 104.6L188.3 107.3L191.6 110L195 112.6L198.4 115.1L201.7 117.5L205.1 119.7L208.4 121.8L211.8 123.8L215.1 125.6L218.5 127.2L221.8 128.7L225.2 130L228.6 131.1L231.9 132L235.3 132.7L238.6 133.2L242 133.5L245.3 133.6L248.7 133.5L252 133.2L255.4 132.7L258.8 132L262.1 131.1L265.5 130L268.8 128.7L272.2 127.2L275.5 125.6L278.9 123.8L282.2 121.8L285.6 119.7L289 117.5L292.3 115.1L295.7 112.6L299 110L302.4 107.3L305.7 104.6L309.1 101.8L312.4 98.9L315.8 96L319.2 93.1L322.5 90.1L325.9 87.2L329.2 84.3L332.6 81.4L335.9 78.6L339.3 75.9L342.6 73.2L346 70.6"/>
</svg><p>Puissance perdue par la toiture isolée pendant une journée d'hiver.</p>`
    },
    {
      titre: 'Document 4. Tracé du réseau',
      html: `<svg viewBox="0 0 360 250" role="img" aria-labelledby="ms6-g-t ms6-g-d">
<title id="ms6-g-t">Tracé du réseau dans la cour</title>
<desc id="ms6-g-d">La chaufferie A est à 30 m de la façade. H est le point de la façade en face de A. La sous-station B est sur la façade, à 50 m de H. Le tube traverse la cour de A jusqu'à M, puis longe la façade de M à B.</desc>
<path class="axe" d="M30 50L330 50"/>
<path class="pointille" d="M50 50L50 200"/>
<path class="trait" d="M50 200L200 50H300"/>
<circle class="point" cx="50" cy="50" r="4"/>
<circle class="point" cx="200" cy="50" r="4"/>
<circle class="point" cx="300" cy="50" r="4"/>
<circle class="point" cx="50" cy="200" r="4"/>
<path class="trait-doux" d="M50 61H61V50"/>
<text class="texte" x="36" y="42" font-size="13">H</text>
<text class="texte" x="200" y="40" font-size="13" text-anchor="middle">M</text>
<text class="texte" x="300" y="40" font-size="13" text-anchor="middle">B</text>
<text class="texte" x="66" y="206" font-size="13">A (chaufferie)</text>
<text class="accent" x="125" y="40" font-size="13" text-anchor="middle">x</text>
<text class="texte" x="12" y="129" font-size="13">30 m</text>
<text class="texte" x="136" y="140" font-size="13">Tube enterré dans la cour</text>
<text class="texte" x="196" y="76" font-size="13">Tube en façade</text>
<path class="trait-doux" d="M50 14H300M57 10L50 14L57 18M293 10L300 14L293 18"/>
<text class="texte" x="250" y="30" font-size="13" text-anchor="middle">HB = 50 m</text>
<text class="texte-doux" x="346" y="236" font-size="13" text-anchor="end">Vue de dessus</text>
</svg><p>Le tube va de la chaufferie A au point M de la façade, puis longe la façade jusqu'à la sous-station B. La position de M est à déterminer.</p>`
    }
  ],
  parties: [
    {
      titre: 'Épaisseur d\'isolant de la toiture',
      intro: 'On pose une épaisseur $x$ d\'isolant, en centimètres, avec $x$ compris entre 0 et 40. Tous les coûts sont donnés par mètre carré de toiture.<br/><br/>• La pose coûte 15 € de frais fixes et 1,20 € par centimètre d\'isolant.<br/><br/>• La résistance thermique de la toiture est $R(x) = 0{,}5 + 0{,}25\\,x$, en m²·K/W.<br/><br/>• Le chauffage perdu par la toiture coûte $\\dfrac{120}{R(x)}$ euros sur 20 ans.',
      questions: [
        {
          enonce: 'Montre que le coût total sur 20 ans, en €/m², est :$$C(x) = 15 + 1{,}2\\,x + \\dfrac{480}{x + 2}$$',
          points: 1.25,
          correction: [
            'Coût de la pose : $15 + 1{,}2\\,x$.',
            'Coût du chauffage perdu. On multiplie le numérateur et le dénominateur par 4 :$$\\begin{aligned} \\dfrac{120}{0{,}5 + 0{,}25\\,x} &= \\dfrac{120 \\times 4}{(0{,}5 + 0{,}25\\,x) \\times 4} \\\\[8pt] &= \\dfrac{480}{2 + x} \\end{aligned}$$',
            'On additionne :$$C(x) = 15 + 1{,}2\\,x + \\dfrac{480}{x + 2}$$'
          ]
        },
        {
          enonce: 'Calcule $C\'(x)$ et montre que :$$C\'(x) = \\dfrac{1{,}2\\,(x - 18)(x + 22)}{(x + 2)^2}$$',
          points: 1.25,
          correction: [
            'La dérivée de $\\dfrac{1}{v}$ est $-\\dfrac{v\'}{v^2}$, avec $v = x + 2$ et $v\' = 1$ :$$C\'(x) = 1{,}2 - \\dfrac{480}{(x + 2)^2}$$',
            'On réduit au même dénominateur, avec $480 = 1{,}2 \\times 400$ :$$C\'(x) = \\dfrac{1{,}2\\,\\big[(x + 2)^2 - 20^2\\big]}{(x + 2)^2}$$',
            'On factorise la différence de deux carrés :$$\\begin{aligned} (x + 2)^2 - 20^2 &= (x + 2 - 20)(x + 2 + 20) \\\\[8pt] &= (x - 18)(x + 22) \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Étudie le signe de $C\'(x)$ sur $[0\\ ;\\ 40]$ et dresse le tableau de variations de $C$.',
          documents: [0],
          points: 1,
          correction: [
            'Sur $[0\\ ;\\ 40]$, $(x + 2)^2$ et $x + 22$ sont positifs. $C\'(x)$ a donc le signe de $x - 18$ : négatif avant 18, nul en 18, positif après.',
            '<table><thead><tr><th>$x$</th><th>$0$</th><th></th><th>$18$</th><th></th><th>$40$</th></tr></thead><tbody><tr><td>$C\'(x)$</td><td></td><td>−</td><td>0</td><td>+</td><td></td></tr><tr><td>$C(x)$</td><td>255</td><td>↘</td><td>60,6</td><td>↗</td><td>74,4</td></tr></tbody></table>'
          ]
        },
        {
          enonce: 'Quelle épaisseur donne le coût minimal ? Quelle économie fait-on sur 20 ans, pour les 300 m², par rapport à une toiture sans travaux dont le chauffage perdu coûte 240 €/m² ?',
          points: 0.75,
          correction: [
            'Le minimum est atteint pour $x = 18\\ \\text{cm}$ :$$\\begin{aligned} C(18) &= 15 + 1{,}2 \\times 18 + \\dfrac{480}{20} \\\\[8pt] C(18) &= 15 + 21{,}6 + 24 \\\\[8pt] C(18) &= 60{,}6\\ \\text{€/m}^2 \\end{aligned}$$',
            'Sans travaux, on ne paie pas la pose : la dépense est de 240 €/m². Économie sur 20 ans :$$300 \\times (240 - 60{,}6) = 53\\,820\\ \\text{€}$$'
          ]
        },
        {
          enonce: 'Le fournisseur propose des panneaux de 10, 14, 20 et 26 cm. Quelles épaisseurs permettent de rester à 63 €/m² au plus ? Résous une inéquation, puis conclus.',
          points: 1.5,
          correction: [
            'On résout $C(x) \\leq 63$. On multiplie par $x + 2$, qui est positif :$$\\begin{aligned} 1{,}2\\,x - 48 + \\dfrac{480}{x + 2} &\\leq 0 \\\\[8pt] (1{,}2\\,x - 48)(x + 2) + 480 &\\leq 0 \\\\[8pt] 1{,}2\\,x^2 - 45{,}6\\,x + 384 &\\leq 0 \\\\[8pt] x^2 - 38\\,x + 320 &\\leq 0 \\end{aligned}$$',
            'Discriminant : $\\Delta = 38^2 - 4 \\times 320 = 164$. Les racines sont :$$\\begin{aligned} x_1 &= \\dfrac{38 - \\sqrt{164}}{2} \\approx 12{,}6 \\\\[8pt] x_2 &= \\dfrac{38 + \\sqrt{164}}{2} \\approx 25{,}4 \\end{aligned}$$',
            'Le trinôme est négatif entre ses racines : l\'épaisseur doit être comprise entre 12,6 cm et 25,4 cm. Les panneaux de 14 cm et de 20 cm conviennent.',
            'Le panneau de 20 cm est le meilleur choix : il coûte 60,8 €/m², contre 61,8 €/m² pour 14 cm. Autour du minimum, le coût varie très peu.'
          ]
        }
      ]
    },
    {
      titre: 'Forme du ballon tampon',
      intro: 'Le ballon tampon est un cylindre fermé de volume 2 m³, de rayon $r$ et de hauteur $h$ en mètres (document 2). Ses pertes de chaleur sont proportionnelles à sa surface extérieure : on cherche la forme qui a la plus petite surface.<br/><br/>Rappels : le volume est $V = \\pi r^2 h$. La surface comprend deux disques et une paroi latérale : $S = 2\\pi r^2 + 2\\pi r h$.',
      questions: [
        {
          enonce: 'Exprime $h$ en fonction de $r$, puis montre que $S(r) = 2\\pi r^2 + \\dfrac{4}{r}$.',
          documents: [1],
          points: 1.5,
          correction: [
            'Le volume vaut 2 m³ :$$\\pi r^2 h = 2 \\iff h = \\dfrac{2}{\\pi r^2}$$',
            'On remplace $h$ dans la surface de la paroi latérale :$$2\\pi r h = 2\\pi r \\times \\dfrac{2}{\\pi r^2} = \\dfrac{4}{r}$$',
            'Donc :$$S(r) = 2\\pi r^2 + \\dfrac{4}{r}$$'
          ]
        },
        {
          enonce: 'Calcule $S\'(r)$ pour $r > 0$ et détermine le rayon qui donne la surface minimale, au centimètre près.',
          points: 1.5,
          correction: [
            'Dérivée :$$\\begin{aligned} S\'(r) &= 4\\pi r - \\dfrac{4}{r^2} \\\\[8pt] S\'(r) &= \\dfrac{4\\,(\\pi r^3 - 1)}{r^2} \\end{aligned}$$',
            '$S\'(r)$ a le signe de $\\pi r^3 - 1$. Cette expression s\'annule pour :$$r_0 = \\sqrt[3]{\\dfrac{1}{\\pi}} \\approx 0{,}683\\ \\text{m}$$',
            '$S\'(r)$ est négatif avant $r_0$ et positif après : $S$ est décroissante, puis croissante. La surface est donc minimale pour $r_0 \\approx 0{,}68\\ \\text{m}$.'
          ]
        },
        {
          enonce: 'Calcule la hauteur et la surface de ce ballon optimal. Compare sa hauteur à son diamètre.',
          points: 1,
          correction: [
            'On garde la valeur non arrondie de $r_0$ dans la calculatrice :$$\\begin{aligned} h &= \\dfrac{2}{\\pi r_0^2} \\approx 1{,}37\\ \\text{m} \\\\[8pt] S(r_0) &= 2\\pi r_0^2 + \\dfrac{4}{r_0} \\approx 8{,}79\\ \\text{m}^2 \\end{aligned}$$',
            'Le diamètre vaut $2 \\times 0{,}683 \\approx 1{,}37\\ \\text{m}$ : il est égal à la hauteur. À volume fixé, le cylindre qui perd le moins de chaleur est aussi haut que large.'
          ]
        },
        {
          enonce: 'La porte de la chaufferie laisse passer un ballon de 1,00 m de diamètre au plus. Calcule la hauteur et la surface d\'un ballon de ce diamètre. De quel pourcentage les pertes augmentent-elles par rapport au ballon optimal ?',
          points: 1,
          correction: [
            'Rayon : 0,50 m.$$\\begin{aligned} h &= \\dfrac{2}{\\pi \\times 0{,}5^2} \\approx 2{,}55\\ \\text{m} \\\\[8pt] S(0{,}5) &= 2\\pi \\times 0{,}5^2 + \\dfrac{4}{0{,}5} \\\\[8pt] S(0{,}5) &\\approx 9{,}57\\ \\text{m}^2 \\end{aligned}$$',
            'Augmentation de la surface, donc des pertes :$$\\dfrac{9{,}57 - 8{,}79}{8{,}79} \\approx 0{,}089$$',
            'Les pertes augmentent de 9 % environ. Un ballon haut a un autre avantage, qui compte aussi : l\'eau chaude reste mieux séparée de l\'eau froide. Il faut vérifier la hauteur sous plafond.'
          ]
        }
      ]
    },
    {
      titre: 'Pertes de la toiture sur une journée',
      intro: 'Après isolation, la puissance perdue par la toiture pendant une journée d\'hiver, en kW, est modélisée par :$$P(t) = 0{,}96 + 0{,}3\\cos\\left(\\dfrac{\\pi}{12}(t - 4)\\right)$$où $t$ est l\'heure de la journée, entre 0 et 24. Les angles sont en radians. La courbe est donnée dans le document 3.<br/><br/>Rappel : une primitive de $\\cos(\\omega t + \\varphi)$ est $\\dfrac{1}{\\omega}\\sin(\\omega t + \\varphi)$.',
      questions: [
        {
          enonce: 'Donne la valeur maximale et la valeur minimale de la puissance perdue, et l\'heure de chacune. Explique ces heures.',
          documents: [2],
          points: 1,
          correction: [
            'Un cosinus varie entre $-1$ et 1 :$$\\begin{aligned} P_{\\text{max}} &= 0{,}96 + 0{,}3 = 1{,}26\\ \\text{kW} \\\\[8pt] P_{\\text{min}} &= 0{,}96 - 0{,}3 = 0{,}66\\ \\text{kW} \\end{aligned}$$',
            'Le maximum est atteint quand l\'angle est nul, à $t = 4$ h. Le minimum est atteint quand l\'angle vaut $\\pi$ :$$\\dfrac{\\pi}{12}(t - 4) = \\pi \\iff t = 16\\ \\text{h}$$',
            'Les pertes sont les plus fortes au moment le plus froid, en fin de nuit, et les plus faibles au moment le plus doux, dans l\'après-midi.'
          ]
        },
        {
          enonce: 'Détermine une primitive de $P$ sur $[0\\ ;\\ 24]$, puis calcule l\'énergie perdue en une journée :$$E = \\int_0^{24} P(t)\\,\\mathrm{d}t$$',
          points: 1.25,
          correction: [
            'Ici $\\omega = \\dfrac{\\pi}{12}$, donc $\\dfrac{1}{\\omega} = \\dfrac{12}{\\pi}$. Une primitive est :$$Q(t) = 0{,}96\\,t + \\dfrac{3{,}6}{\\pi}\\sin\\left(\\dfrac{\\pi}{12}(t - 4)\\right)$$',
            'Entre 0 et 24 h, l\'angle augmente de $2\\pi$ : le sinus prend la même valeur aux deux bornes et disparaît dans la différence.$$\\begin{aligned} E &= Q(24) - Q(0) \\\\[8pt] E &= 0{,}96 \\times 24 \\\\[8pt] E &= 23{,}04\\ \\text{kWh} \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Calcule l\'énergie perdue entre 6 h et 18 h, au centième de kWh.',
          points: 1.5,
          correction: [
            'Valeurs du sinus aux bornes :$$\\begin{aligned} t = 6 &: \\sin\\left(\\dfrac{\\pi}{12} \\times 2\\right) = \\sin\\dfrac{\\pi}{6} = 0{,}5 \\\\[8pt] t = 18 &: \\sin\\left(\\dfrac{\\pi}{12} \\times 14\\right) = \\sin\\dfrac{7\\pi}{6} = -0{,}5 \\end{aligned}$$',
            'Énergie :$$\\begin{aligned} E_{\\text{jour}} &= Q(18) - Q(6) \\\\[8pt] E_{\\text{jour}} &= 0{,}96 \\times 12 + \\dfrac{3{,}6}{\\pi} \\times (-0{,}5 - 0{,}5) \\\\[8pt] E_{\\text{jour}} &= 11{,}52 - \\dfrac{3{,}6}{\\pi} \\\\[8pt] E_{\\text{jour}} &\\approx 10{,}37\\ \\text{kWh} \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Calcule la puissance moyenne perdue entre 6 h et 18 h. Compare-la à la puissance moyenne de la journée entière et explique l\'écart.',
          points: 1,
          correction: [
            'Entre 6 h et 18 h :$$\\dfrac{10{,}37}{12} \\approx 0{,}86\\ \\text{kW}$$',
            'Sur la journée :$$\\dfrac{23{,}04}{24} = 0{,}96\\ \\text{kW}$$',
            'La moyenne de 6 h à 18 h est plus faible d\'environ 10 %, car il fait plus doux dehors le jour que la nuit. La toiture perd donc un peu plus de la moitié de son énergie entre 18 h et 6 h.'
          ]
        }
      ]
    },
    {
      titre: 'Tracé du réseau vers la sous-station',
      intro: 'Le tube part de la chaufferie $A$, traverse la cour en ligne droite jusqu\'à un point $M$ de la façade, puis longe la façade jusqu\'à la sous-station $B$ (document 4).<br/><br/>Le triangle $AHM$ est rectangle en $H$, avec $AH = 30\\ \\text{m}$ et $HB = 50\\ \\text{m}$. On pose $x = HM$, avec $0 \\leq x \\leq 50$.<br/><br/>Le mètre de tube coûte 250 € dans la cour, tranchée comprise, et 150 € le long de la façade.',
      questions: [
        {
          enonce: 'Montre que le coût du tracé, en euros, est :$$K(x) = 250\\sqrt{x^2 + 900} + 150\\,(50 - x)$$',
          documents: [3],
          points: 1,
          correction: [
            'Longueur dans la cour, avec le théorème de Pythagore dans le triangle $AHM$ :$$\\begin{aligned} AM^2 &= AH^2 + HM^2 = 900 + x^2 \\\\[8pt] AM &= \\sqrt{x^2 + 900} \\end{aligned}$$',
            'Longueur le long de la façade :$$MB = 50 - x$$',
            'On multiplie chaque longueur par son prix au mètre, puis on additionne : on obtient bien $K(x)$.'
          ]
        },
        {
          enonce: 'Calcule $K\'(x)$.<br/><br/>Rappel : la dérivée de $\\sqrt{u}$ est $\\dfrac{u\'}{2\\sqrt{u}}$.',
          points: 1,
          correction: [
            'Avec $u = x^2 + 900$ et $u\' = 2x$ :$$\\left(\\sqrt{x^2 + 900}\\right)\' = \\dfrac{2x}{2\\sqrt{x^2 + 900}} = \\dfrac{x}{\\sqrt{x^2 + 900}}$$',
            'La dérivée de $150\\,(50 - x)$ est $-150$. Donc :$$K\'(x) = \\dfrac{250\\,x}{\\sqrt{x^2 + 900}} - 150$$'
          ]
        },
        {
          enonce: 'Résous $K\'(x) = 0$ sur $[0\\ ;\\ 50]$. On admet que $K$ est décroissante avant cette valeur et croissante après. Où faut-il placer le point $M$ ?',
          points: 1.25,
          correction: [
            'On isole la racine :$$\\begin{aligned} 250\\,x &= 150\\sqrt{x^2 + 900} \\\\[8pt] 5\\,x &= 3\\sqrt{x^2 + 900} \\end{aligned}$$',
            'Les deux membres sont positifs : on peut élever au carré.$$\\begin{aligned} 25\\,x^2 &= 9\\,(x^2 + 900) \\\\[8pt] 16\\,x^2 &= 8\\,100 \\\\[8pt] x^2 &= 506{,}25 \\\\[8pt] x &= 22{,}5 \\end{aligned}$$',
            'Le coût est minimal quand $M$ est à 22,5 m du point $H$.'
          ]
        },
        {
          enonce: 'Calcule le coût minimal et compare-le à celui du tracé direct de $A$ à $B$ à travers la cour. Calcule aussi l\'angle $\\widehat{HMA}$ entre le tube et la façade, au degré près.',
          points: 1.25,
          correction: [
            'Coût minimal :$$\\begin{aligned} AM &= \\sqrt{506{,}25 + 900} = 37{,}5\\ \\text{m} \\\\[8pt] K(22{,}5) &= 250 \\times 37{,}5 + 150 \\times 27{,}5 \\\\[8pt] K(22{,}5) &= 13\\,500\\ \\text{€} \\end{aligned}$$',
            'Tracé direct, pour $x = 50$ :$$K(50) = 250\\sqrt{3\\,400} \\approx 14\\,577\\ \\text{€}$$Le tracé optimal économise 1 077 € environ, alors que son trajet est plus long.',
            'Angle, dans le triangle rectangle $AHM$ :$$\\begin{aligned} \\cos\\widehat{HMA} &= \\dfrac{HM}{AM} = \\dfrac{22{,}5}{37{,}5} = 0{,}6 \\\\[8pt] \\widehat{HMA} &\\approx 53° \\end{aligned}$$'
          ]
        }
      ]
    }
  ]
});
