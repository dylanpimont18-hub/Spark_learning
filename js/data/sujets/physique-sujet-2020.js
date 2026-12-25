/* =========================================================
   Spark Learning – data/sujets/physique-sujet-2020.js
   Sujet d'entraînement de physique-chimie : rénovation d'un immeuble de bureaux
   ========================================================= */

window.SUJETS.push({
  id: 'physique-sujet-2020',
  subject: 'physique',
  title: 'Rénovation d\'un immeuble de bureaux',
  resume: 'Gaine de ventilation, cycle d\'une pompe à chaleur, rendement du compresseur et traitement d\'eau.',
  source: 'D\'après le sujet de BTS FED, session 2020',
  mention: 'Certaines valeurs de la correction diffèrent du corrigé officiel : elles ont été recalculées.',
  presentation: 'Un immeuble de bureaux de 6 288 m², à deux étages, est rénové dans le Rhône. Les travaux concernent le chauffage, la ventilation et la climatisation.<br/><br/>Une <strong>pompe à chaleur réversible air/eau</strong> produit l\'eau chaude en hiver et l\'eau glacée en été. Son fluide frigorigène est le R410A. L\'eau alimente des <strong>plafonds rayonnants</strong>.',
  documents: [
    {
      titre: 'Document 1. Nom des fluides frigorigènes',
      html: 'Le nom d\'un fluide frigorigène commence par la lettre R, du mot anglais <em>refrigerant</em>. Les chiffres qui suivent décrivent la molécule. On les lit de droite à gauche :<br/><br/>• chiffre des unités : nombre d\'atomes de fluor ;<br/>• chiffre des dizaines : nombre d\'atomes d\'hydrogène plus 1 ;<br/>• chiffre des centaines : nombre d\'atomes de carbone moins 1.<br/><br/><strong>Exemple.</strong> Pour le R134a : 4 atomes de fluor, 3 − 1 = 2 atomes d\'hydrogène et 1 + 1 = 2 atomes de carbone. La lettre finale distingue deux molécules de même formule brute.<br/><br/>Le R410A est un mélange, à parts égales en masse, de R32 et de R125.'
    },
    {
      titre: 'Document 2. Cycle de la pompe à chaleur',
      html: `
        <svg viewBox="0 0 360 300" role="img" aria-labelledby="sp20-ph-t sp20-ph-d">
          <title id="sp20-ph-t">Cycle de la pompe à chaleur</title>
          <desc id="sp20-ph-d">Cycle 1, 2, 3, 4 sur le diagramme enthalpique du R410A, entre 6,8 bar et 24 bar. Le point 1 est dans la zone de vapeur, le point 3 dans la zone de liquide et le point 4 sous la courbe de saturation.</desc>
          <path class="axe" d="M46 30V256M63.9 30V256M81.8 30V256M99.6 30V256M117.5 30V256M135.4 30V256M153.3 30V256M171.2 30V256M189.1 30V256M206.9 30V256M224.8 30V256M242.7 30V256M260.6 30V256M278.5 30V256M296.4 30V256M314.2 30V256M332.1 30V256M350 30V256M46 256H350M46 236H350M46 174H350M46 112H350M46 75.7H350M46 50H350M46 30H350" opacity="0.3"/>
          <path class="axe" d="M46 24V256H350"/>
          <text class="texte-doux" x="46" y="273" font-size="13" text-anchor="middle">160</text>
          <text class="texte-doux" x="81.8" y="273" font-size="13" text-anchor="middle">200</text>
          <text class="texte-doux" x="117.5" y="273" font-size="13" text-anchor="middle">240</text>
          <text class="texte-doux" x="153.3" y="273" font-size="13" text-anchor="middle">280</text>
          <text class="texte-doux" x="189.1" y="273" font-size="13" text-anchor="middle">320</text>
          <text class="texte-doux" x="224.8" y="273" font-size="13" text-anchor="middle">360</text>
          <text class="texte-doux" x="260.6" y="273" font-size="13" text-anchor="middle">400</text>
          <text class="texte-doux" x="296.4" y="273" font-size="13" text-anchor="middle">440</text>
          <text class="texte-doux" x="332.1" y="273" font-size="13" text-anchor="middle">480</text>
          <text class="texte-doux" x="40" y="240.5" font-size="13" text-anchor="end">5</text>
          <text class="texte-doux" x="40" y="178.5" font-size="13" text-anchor="end">10</text>
          <text class="texte-doux" x="40" y="116.5" font-size="13" text-anchor="end">20</text>
          <text class="texte-doux" x="40" y="54.5" font-size="13" text-anchor="end">40</text>
          <text class="texte-doux" x="6" y="16" font-size="13">Pression (bar)</text>
          <text class="texte-doux" x="350" y="294" font-size="13" text-anchor="end">Enthalpie massique h (kJ/kg)</text>
          <path class="trait-doux" d="M53.2 256C54.8 252.7 59.4 243.9 63 236C66.6 228.1 69.5 218.9 74.6 208.5C79.7 198.2 86.8 185.8 93.4 174C99.9 162.2 107.7 148.1 114 137.7C120.2 127.4 125.9 119 130.9 112C136 105 139.1 101.7 144.4 95.7C149.6 89.6 156.6 81.3 162.2 75.7C167.9 70.1 172.8 66.2 178.3 61.9C183.8 57.6 188.3 54 195.3 50C202.3 45.9 212.5 40.3 220.4 37.5C228.3 34.6 239 33.5 242.7 32.7"/>
          <path class="trait-doux" d="M274 256C274.4 252.7 275.5 243.9 276.7 236C277.9 228.1 280.1 216.1 281.2 208.5C282.2 201 282.3 196.4 282.9 190.7C283.5 184.9 283.8 182.8 284.7 174C285.6 165.2 287.4 148.1 288.3 137.7C289.2 127.4 289.8 119 290.1 112C290.4 105 290.5 101.7 290.1 95.7C289.6 89.6 288.5 81.3 287.4 75.7C286.4 70.1 285.3 66.2 283.8 61.9C282.3 57.6 281.9 54 278.5 50C275 45.9 269.2 40.3 263.3 37.5C257.3 34.6 246.1 33.5 242.7 32.7"/>
          <path class="trait" d="M284.7 208.5L317.8 95.7L139 95.7L139 208.5L284.7 208.5"/>
          <path class="trait" d="M305 155.4L302.9 146.5L296.4 152.9"/>
          <path class="trait" d="M236.4 91.2L228.4 95.7L236.4 100.2"/>
          <path class="trait" d="M134.5 149.7L139 157.7L143.5 149.7"/>
          <path class="trait" d="M203.9 213L211.9 208.5L203.9 204"/>
          <circle class="point" cx="284.7" cy="208.5" r="4"/>
          <circle class="point" cx="317.8" cy="95.7" r="4"/>
          <circle class="point" cx="139" cy="95.7" r="4"/>
          <circle class="point" cx="139" cy="208.5" r="4"/>
          <text class="texte" x="291.7" y="224.5" font-size="13">1</text>
          <text class="texte" x="323.8" y="88.7" font-size="13">2</text>
          <text class="texte" x="132" y="87.7" font-size="13" text-anchor="end">3</text>
          <text class="texte" x="132" y="224.5" font-size="13" text-anchor="end">4</text>
        </svg><table><thead><tr><th>Point</th><th>P (bar)</th><th>θ (°C)</th><th>h (kJ/kg)</th></tr></thead><tbody><tr><td>1</td><td>6,8</td><td>0</td><td>427</td></tr><tr><td>2</td><td>24</td><td>65</td><td>464</td></tr><tr><td>3</td><td>24</td><td>36</td><td>264</td></tr><tr><td>4</td><td>6,8</td><td>−5</td><td>264</td></tr></tbody></table>À 6,8 bar, l'enthalpie massique est de 192 kJ/kg pour le liquide saturé et de 423 kJ/kg pour la vapeur saturée.`
    },
    {
      titre: 'Document 3. Extrait du cahier des charges',
      html: 'Pompe à chaleur, mode chaud, pour un air extérieur à 7 °C et de l\'eau chauffée de 30 °C à 35 °C :<table><thead><tr><th>Grandeur</th><th>Valeur</th></tr></thead><tbody><tr><td>Puissance chaude</td><td>346 kW</td></tr><tr><td>Puissance électrique absorbée</td><td>91 kW</td></tr><tr><td>Alimentation</td><td>400 V triphasé</td></tr></tbody></table>'
    }
  ],
  parties: [
    {
      titre: 'Ventilation d\'une salle de réunion',
      intro: 'Une salle de réunion peut accueillir 20 personnes. Le bureau d\'études dimensionne la gaine qui arrive à la bouche de soufflage, en limitant le bruit.',
      questions: [
        {
          enonce: 'Il faut apporter 30 m³/h d\'air neuf par personne.<br/><br/><strong>Calcule le débit d\'air à souffler dans la salle, en m³/h.</strong>',
          points: 0.5,
          correction: [
            'Débit d\'air :$$\\begin{aligned} q_v &= 20 \\times 30 \\\\[8pt] q_v &= 600\\ \\text{m}^3\\text{/h} \\end{aligned}$$',
            'Il faut souffler 600 m³/h.'
          ]
        },
        {
          enonce: 'Le débit est de 600 m³/h. Pour limiter le bruit, la vitesse de l\'air ne doit pas dépasser 3,0 m/s.<br/><br/><strong>Calcule le diamètre intérieur minimal de la gaine circulaire, en cm.</strong>',
          points: 1.5,
          correction: [
            'Débit en m³/s :$$\\begin{aligned} q_v &= \\dfrac{600}{3\\,600} \\\\[8pt] q_v &= 0{,}167\\ \\text{m}^3\\text{/s} \\end{aligned}$$',
            'Section minimale :$$\\begin{aligned} S &= \\dfrac{q_v}{v} \\\\[8pt] S &= \\dfrac{0{,}167}{3{,}0} \\\\[8pt] S &= 0{,}0556\\ \\text{m}^2 \\end{aligned}$$',
            'Diamètre correspondant :$$\\begin{aligned} d &= \\sqrt{\\dfrac{4 \\times S}{\\pi}} \\\\[8pt] d &= \\sqrt{\\dfrac{4 \\times 0{,}0556}{\\pi}} \\\\[8pt] d &= 0{,}27\\ \\text{m} \\end{aligned}$$',
            'La gaine doit avoir un diamètre d\'au moins 27 cm. On choisit ensuite le diamètre normalisé immédiatement supérieur.'
          ]
        }
      ]
    },
    {
      titre: 'Coefficient de performance de la pompe à chaleur',
      intro: 'On étudie la pompe à chaleur en hiver, en mode chauffage. Le fluide R410A décrit le cycle 1, 2, 3, 4. La compression est supposée adiabatique, c\'est-à-dire sans échange de chaleur.',
      questions: [
        {
          enonce: '<strong>Donne la signification de la lettre R dans le nom R410A.</strong>',
          documents: [0],
          points: 0.5,
          correction: [
            'La lettre R vient du mot anglais <em>refrigerant</em>, qui signifie fluide frigorigène.'
          ]
        },
        {
          enonce: '<strong>Donne la formule brute du R125, l\'un des deux composants du R410A.</strong>',
          documents: [0],
          points: 1,
          correction: [
            'On lit les chiffres de droite à gauche :<br/><br/>• 5 : cinq atomes de fluor ;<br/>• 2 : 2 − 1 = 1 atome d\'hydrogène ;<br/>• 1 : 1 + 1 = 2 atomes de carbone.',
            'La formule brute du R125 est $\\text{C}_2\\text{HF}_5$.'
          ]
        },
        {
          enonce: '<strong>Donne la température du fluide en fin de compression, puis calcule la variation d\'enthalpie massique pendant la compression.</strong>',
          documents: [1],
          points: 0.5,
          correction: [
            'La compression va du point 1 au point 2. En fin de compression, le fluide est à <strong>65 °C</strong>.',
            'Variation d\'enthalpie massique :$$\\begin{aligned} \\Delta h_{\\text{comp}} &= h_2 - h_1 \\\\[8pt] \\Delta h_{\\text{comp}} &= 464 - 427 \\\\[8pt] \\Delta h_{\\text{comp}} &= 37\\ \\text{kJ/kg} \\end{aligned}$$'
          ]
        },
        {
          enonce: 'L\'enthalpie massique augmente de 37 kJ/kg pendant la compression adiabatique.<br/><br/><strong>Déduis-en le travail massique fourni au fluide par le compresseur, en justifiant.</strong>',
          points: 0.5,
          correction: [
            'Premier principe pour un fluide en écoulement permanent :$$\\Delta h = w + q$$',
            'La compression est adiabatique, donc $q = 0$ :$$\\begin{aligned} w_{\\text{comp}} &= \\Delta h_{\\text{comp}} \\\\[8pt] w_{\\text{comp}} &= 37\\ \\text{kJ/kg} \\end{aligned}$$',
            'Le compresseur fournit 37 kJ à chaque kilogramme de fluide.'
          ]
        },
        {
          enonce: '<strong>En hiver, indique si le condenseur est en contact avec l\'air extérieur ou avec l\'eau du circuit de chauffage.</strong>',
          points: 0.5,
          correction: [
            'Le condenseur est l\'échangeur où le fluide <strong>cède</strong> de la chaleur. En hiver, il est du côté des locaux à chauffer : il est en contact avec l\'<strong>eau du circuit de chauffage</strong>.',
            'L\'évaporateur, lui, prélève la chaleur de l\'air extérieur.'
          ]
        },
        {
          enonce: '<strong>Nomme, dans l\'ordre, les trois étapes que subit le fluide dans le condenseur, entre les points 2 et 3.</strong>',
          documents: [1],
          points: 1,
          correction: [
            '1. <strong>Désurchauffe</strong> : la vapeur surchauffée se refroidit jusqu\'à la température de condensation.',
            '2. <strong>Condensation</strong> : la vapeur devient liquide, à pression et à température presque constantes.',
            '3. <strong>Sous-refroidissement</strong> : le liquide se refroidit encore un peu. Le point 3 est à gauche de la courbe de liquide saturé.'
          ]
        },
        {
          enonce: '<strong>Calcule la variation d\'enthalpie massique du fluide dans le condenseur, puis déduis-en la chaleur massique fournie à l\'eau de chauffage.</strong>',
          documents: [1],
          points: 1,
          correction: [
            'Variation d\'enthalpie massique :$$\\begin{aligned} \\Delta h_{\\text{cond}} &= h_3 - h_2 \\\\[8pt] \\Delta h_{\\text{cond}} &= 264 - 464 \\\\[8pt] \\Delta h_{\\text{cond}} &= -200\\ \\text{kJ/kg} \\end{aligned}$$',
            'Le fluide ne reçoit pas de travail dans le condenseur. La variation d\'enthalpie est donc égale à la chaleur échangée, et le signe négatif montre que le fluide la cède.',
            'Chaque kilogramme de fluide fournit <strong>200 kJ</strong> à l\'eau de chauffage.'
          ]
        },
        {
          enonce: '<strong>Précise le rôle du détendeur.</strong>',
          documents: [1],
          points: 0.5,
          correction: [
            'Le détendeur abaisse la pression du fluide, de 24 bar à 6,8 bar. La température baisse aussi, ce qui permet au fluide de se vaporiser en prélevant de la chaleur à l\'air extérieur.'
          ]
        },
        {
          enonce: 'Le titre en vapeur $x$ est la part de la masse du fluide qui est à l\'état de vapeur. Dans le mélange, l\'enthalpie massique vaut $h = (1 - x) \\times h_{\\text{liq}} + x \\times h_{\\text{vap}}$.<br/><br/><strong>Calcule le titre en vapeur à la sortie du détendeur, au point 4.</strong>',
          documents: [1],
          points: 1,
          correction: [
            'On isole le titre dans la relation :$$\\begin{aligned} x &= \\dfrac{h_4 - h_{\\text{liq}}}{h_{\\text{vap}} - h_{\\text{liq}}} \\\\[8pt] x &= \\dfrac{264 - 192}{423 - 192} \\\\[8pt] x &= 0{,}31 \\end{aligned}$$',
            'À la sortie du détendeur, 31 % de la masse du fluide est déjà vaporisée.'
          ]
        },
        {
          enonce: '<strong>Nomme les deux étapes que subit le fluide dans l\'évaporateur, entre les points 4 et 1, et explique le rôle de la seconde.</strong>',
          documents: [1],
          points: 1,
          correction: [
            '1. <strong>Vaporisation</strong> : le liquide restant devient vapeur, à pression et à température presque constantes.',
            '2. <strong>Surchauffe</strong> : la vapeur se réchauffe au-dessus de la température de vaporisation.',
            'La surchauffe garantit qu\'il ne reste pas de liquide à l\'entrée du compresseur. Du liquide, presque incompressible, pourrait l\'endommager.'
          ]
        },
        {
          enonce: '<strong>Calcule la chaleur massique que le fluide reçoit de l\'air extérieur dans l\'évaporateur.</strong>',
          documents: [1],
          points: 0.5,
          correction: [
            'La chaleur reçue est égale à la variation d\'enthalpie massique entre 4 et 1 :$$\\begin{aligned} q_{\\text{évap}} &= h_1 - h_4 \\\\[8pt] q_{\\text{évap}} &= 427 - 264 \\\\[8pt] q_{\\text{évap}} &= 163\\ \\text{kJ/kg} \\end{aligned}$$',
            'Chaque kilogramme de fluide prélève 163 kJ à l\'air extérieur. On vérifie le bilan : 163 + 37 = 200 kJ/kg, la chaleur cédée au condenseur.'
          ]
        },
        {
          enonce: 'Chaque kilogramme de fluide fournit 200 kJ à l\'eau de chauffage et reçoit 37 kJ de travail.<br/><br/><strong>Donne l\'expression du coefficient de performance (COP) thermodynamique en mode chaud, puis calcule sa valeur.</strong>',
          points: 1,
          correction: [
            'En mode chaud, l\'énergie utile est la chaleur cédée au condenseur :$$\\begin{aligned} COP &= \\dfrac{|q_{\\text{cond}}|}{w_{\\text{comp}}} \\\\[8pt] COP &= \\dfrac{200}{37} \\\\[8pt] COP &= 5{,}4 \\end{aligned}$$',
            'Pour 1 kJ de travail reçu, la machine fournit 5,4 kJ de chaleur.'
          ]
        }
      ]
    },
    {
      titre: 'Rendement du moteur du compresseur',
      intro: 'Pour une température extérieure de 7 °C, les besoins de chauffage du bâtiment sont estimés à 55 W par m² de surface. La surface à chauffer est de 6 288 m². Le COP thermodynamique de la pompe à chaleur est de 5,4.',
      questions: [
        {
          enonce: '<strong>Calcule la puissance que le condenseur doit fournir pour chauffer le bâtiment, puis compare-la au cahier des charges.</strong>',
          documents: [2],
          points: 1,
          correction: [
            'Puissance à fournir :$$\\begin{aligned} P_{\\text{cond}} &= 6\\,288 \\times 55 \\\\[8pt] P_{\\text{cond}} &= 346 \\times 10^3\\ \\text{W} \\\\[8pt] P_{\\text{cond}} &= 346\\ \\text{kW} \\end{aligned}$$',
            'Le cahier des charges annonce une puissance chaude de 346 kW pour un air extérieur à 7 °C : le résultat est en accord.'
          ]
        },
        {
          enonce: 'La puissance fournie au condenseur est de 346 kW.<br/><br/><strong>Calcule la puissance mécanique fournie au fluide par le compresseur.</strong>',
          points: 1,
          correction: [
            'Le COP thermodynamique est le rapport des deux puissances :$$\\begin{aligned} P_{\\text{méca}} &= \\dfrac{P_{\\text{cond}}}{COP} \\\\[8pt] P_{\\text{méca}} &= \\dfrac{346}{5{,}4} \\\\[8pt] P_{\\text{méca}} &= 64\\ \\text{kW} \\end{aligned}$$',
            'Le compresseur fournit 64 kW au fluide.'
          ]
        },
        {
          enonce: 'Le COP réel tient compte des pertes du moteur : c\'est le rapport de la puissance chaude, 346 kW, à la puissance électrique absorbée par le moteur. Il vaut 3,85.<br/><br/><strong>Calcule la puissance électrique absorbée par le moteur.</strong>',
          documents: [2],
          points: 1,
          correction: [
            'Puissance électrique :$$\\begin{aligned} P_{\\text{élec}} &= \\dfrac{P_{\\text{cond}}}{COP_{\\text{réel}}} \\\\[8pt] P_{\\text{élec}} &= \\dfrac{346}{3{,}85} \\\\[8pt] P_{\\text{élec}} &= 89{,}9\\ \\text{kW} \\end{aligned}$$',
            'Le moteur absorbe environ 90 kW. Le cahier des charges annonce 91 kW : l\'ordre de grandeur est cohérent.'
          ]
        },
        {
          enonce: 'Le moteur absorbe 89,9 kW et fournit 64 kW au compresseur.<br/><br/><strong>Calcule le rendement du moteur.</strong>',
          points: 1,
          correction: [
            'Rendement du moteur :$$\\begin{aligned} \\eta &= \\dfrac{P_{\\text{méca}}}{P_{\\text{élec}}} \\\\[8pt] \\eta &= \\dfrac{64}{89{,}9} \\\\[8pt] \\eta &= 0{,}71 \\end{aligned}$$',
            'Le rendement du moteur est de 71 %. Les 29 % restants sont des pertes, dissipées en chaleur.'
          ]
        }
      ]
    },
    {
      titre: 'Traitement de l\'eau des plafonds rayonnants',
      intro: 'L\'eau des plafonds rayonnants circule en circuit fermé. Le fabricant demande une eau de titre hydrotimétrique égal à zéro. L\'eau d\'appoint traverse donc une résine échangeuse d\'ions.<br/><br/>Le vase d\'expansion est mal dimensionné : il faut ajouter 50 L d\'eau chaque jour.<br/><br/>Le titre hydrotimétrique, en degrés français, est donné ici par $TH = 10 \\times \\left([\\text{Ca}^{2+}] + [\\text{Mg}^{2+}]\\right)$, avec les concentrations en mmol/L.',
      questions: [
        {
          enonce: 'Avant la résine, l\'eau contient 80 mg/L d\'ions calcium et 24 mg/L d\'ions magnésium. Les masses molaires sont $M(\\text{Ca}) = 40$ g/mol et $M(\\text{Mg}) = 24$ g/mol.<br/><br/><strong>Calcule les concentrations molaires des deux ions, en mmol/L.</strong>',
          points: 1,
          correction: [
            'On divise chaque concentration massique par la masse molaire :$$\\begin{aligned} [\\text{Ca}^{2+}] &= \\dfrac{80}{40} = 2{,}0\\ \\text{mmol/L} \\\\[8pt] [\\text{Mg}^{2+}] &= \\dfrac{24}{24} = 1{,}0\\ \\text{mmol/L} \\end{aligned}$$',
            'L\'eau contient 2,0 mmol/L d\'ions calcium et 1,0 mmol/L d\'ions magnésium.'
          ]
        },
        {
          enonce: 'Les concentrations sont de 2,0 mmol/L pour $\\text{Ca}^{2+}$ et de 1,0 mmol/L pour $\\text{Mg}^{2+}$. La résine traite 50 L d\'eau par jour et retient tous ces ions.<br/><br/><strong>Calcule le titre hydrotimétrique avant la résine, puis montre que celle-ci retient 0,15 mol d\'ions par jour.</strong>',
          points: 1.5,
          correction: [
            'Titre hydrotimétrique :$$\\begin{aligned} TH &= 10 \\times (2{,}0 + 1{,}0) \\\\[8pt] TH &= 30\\ \\text{°f} \\end{aligned}$$',
            'Quantité d\'ions retenus en une journée :$$\\begin{aligned} n_{\\text{tot}} &= 3{,}0 \\times 10^{-3} \\times 50 \\\\[8pt] n_{\\text{tot}} &= 0{,}15\\ \\text{mol} \\end{aligned}$$',
            'L\'eau d\'appoint a une dureté de 30 °f et la résine retient bien 0,15 mol d\'ions par jour.'
          ]
        },
        {
          enonce: 'La résine retient 0,15 mol d\'ions $\\text{Ca}^{2+}$ et $\\text{Mg}^{2+}$ par jour. Elle libère deux ions $\\text{Na}^+$ pour chaque ion retenu. Les masses molaires sont $M(\\text{Na}) = 23$ g/mol et $M(\\text{Cl}) = 35{,}5$ g/mol.<br/><br/><strong>Présente ta démarche, puis calcule la masse de chlorure de sodium à prévoir chaque année pour recharger la résine.</strong>',
          points: 2.5,
          correction: [
            '<strong>Démarche.</strong> On calcule la quantité d\'ions $\\text{Na}^+$ perdus en un jour, puis en un an. Une mole de NaCl apporte une mole d\'ions $\\text{Na}^+$ : on en déduit la quantité de NaCl, puis sa masse avec la masse molaire.',
            'Ions sodium libérés en un jour :$$\\begin{aligned} n(\\text{Na}^+) &= 2 \\times 0{,}15 = 0{,}30\\ \\text{mol} \\end{aligned}$$',
            'Chlorure de sodium nécessaire en un an :$$\\begin{aligned} n(\\text{NaCl}) &= 0{,}30 \\times 365 \\\\[8pt] n(\\text{NaCl}) &= 110\\ \\text{mol} \\end{aligned}$$',
            'Masse molaire du chlorure de sodium :$$\\begin{aligned} M &= 23 + 35{,}5 \\\\[8pt] M &= 58{,}5\\ \\text{g/mol} \\end{aligned}$$',
            'Masse annuelle :$$\\begin{aligned} m &= n(\\text{NaCl}) \\times M \\\\[8pt] m &= 110 \\times 58{,}5 \\\\[8pt] m &= 6{,}4 \\times 10^3\\ \\text{g} \\end{aligned}$$',
            'Il faut prévoir environ 6,4 kg de chlorure de sodium par an. Corriger le vase d\'expansion supprimerait une grande partie de cette consommation.'
          ]
        }
      ]
    }
  ]
});
