/* =========================================================
   Spark Learning – data/sujets/physique-sujet-2018.js
   Sujet d'entraînement de physique-chimie : piscine municipale
   ========================================================= */

window.SUJETS.push({
  id: 'physique-sujet-2018',
  subject: 'physique',
  title: 'Piscine municipale',
  resume: 'Chauffage et recyclage de l\'eau d\'un bassin de natation, qualité de l\'eau et bruit de la ventilation.',
  source: 'D\'après le sujet de BTS FED, session 2018',
  mention: 'Certaines valeurs de la correction diffèrent du corrigé officiel : elles ont été recalculées.',
  presentation: 'Une commune du Nord rénove et agrandit sa piscine, avec deux objectifs : le confort des usagers et les économies d\'énergie.<br/><br/>Le chauffage est assuré par le réseau de chauffage urbain, au moyen d\'échangeurs, et par une unité thermodynamique qui déshumidifie aussi l\'air.<br/><br/>L\'étude porte sur le <strong>bassin de natation</strong>, qui contient 650 m³ d\'eau : chauffage de l\'eau, recyclage, qualité chimique, puis bruit de la centrale de traitement d\'air.',
  documents: [
    {
      titre: 'Document 1. Diagramme enthalpique du fluide',
      html: `Fluide R410A. Les trois lignes inclinées en pointillés sont des isentropiques.
        <svg viewBox="0 0 360 290" role="img" aria-labelledby="sp18-ph-t sp18-ph-d">
          <title id="sp18-ph-t">Diagramme enthalpique du fluide</title>
          <desc id="sp18-ph-d">Courbe de saturation, deux droites horizontales à 8,3 bar et 30,6 bar, et trois courbes isentropiques inclinées vers la droite.</desc>
          <path class="axe" d="M46 30V246M76.4 30V246M106.8 30V246M137.2 30V246M167.6 30V246M198 30V246M228.4 30V246M258.8 30V246M289.2 30V246M319.6 30V246M350 30V246M46 246H350M46 30H350" opacity="0.3"/>
          <path class="axe" d="M46 24V246H350"/>
          <text class="texte-doux" x="6" y="16" font-size="13">Pression (bar)</text>
          <text class="texte-doux" x="350" y="284" font-size="13" text-anchor="end">Enthalpie massique h (kJ/kg)</text>
          <path class="trait-doux" d="M65.8 246C67.5 241.5 72.2 229 76.4 218.8C80.6 208.5 86.8 193.7 90.8 184.5C94.9 175.4 96.4 171.6 100.7 163.9C105 156.1 111.1 146.8 116.7 138C122.3 129.2 128.8 118.5 134.2 110.8C139.5 103 144.3 96.7 148.6 91.5C152.9 86.2 155.6 83.8 160 79.3C164.4 74.7 170.4 68.5 175.2 64.3C180 60.1 184.2 57.2 188.9 53.9C193.6 50.7 198 47.8 203.3 45C208.6 42.2 214.3 39.1 220.8 37.1C227.3 35 238.5 33.5 242.1 32.7"/>
          <path class="trait-doux" d="M263.4 246C264 241.5 265.6 229 267.2 218.8C268.7 208.5 271 193.7 272.5 184.5C274 175.4 275.4 169.5 276.3 163.9C277.2 158.2 277.3 154.8 277.8 150.5C278.3 146.2 278.6 144.6 279.3 138C280.1 131.4 281.6 118.5 282.4 110.8C283.1 103 283.6 96.7 283.9 91.5C284.1 86.2 284.3 83.8 283.9 79.3C283.5 74.7 282.5 68.5 281.6 64.3C280.7 60.1 279.8 57.2 278.6 53.9C277.3 50.7 276.4 47.8 274 45C271.6 42.2 269.4 39.1 264.1 37.1C258.8 35 245.8 33.5 242.1 32.7"/>
          <path class="pointille" d="M46 150.5H350"/>
          <text class="texte" x="52" y="166.5" font-size="13">8,3 bar</text>
          <path class="pointille" d="M46 62.9H350"/>
          <text class="texte" x="52" y="56.9" font-size="13">30,6 bar</text>
          <path class="pointille" d="M277.8 150.5L308.2 62.9"/>
          <path class="pointille" d="M296.8 150.5L327.2 62.9"/>
          <path class="pointille" d="M315.8 150.5L346.2 62.9"/>
          <text class="texte-doux" x="209.4" y="110.8" font-size="13" text-anchor="middle">liquide + vapeur</text>
          <text class="texte-doux" x="77.9" y="106.5" font-size="13" text-anchor="middle">liquide</text>
          <text class="texte-doux" x="318.1" y="190.1" font-size="13" text-anchor="middle">vapeur</text>
        </svg>`
    },
    {
      titre: 'Document 2. Écoulement avec une pompe',
      html: 'Conservation de l\'énergie entre deux points 1 et 2, avec une pompe entre les deux :$$\\begin{aligned} &\\dfrac{v_1^2}{2g} + \\dfrac{p_1}{\\rho g} + z_1 + H_{mt} \\\\[8pt] &= \\dfrac{v_2^2}{2g} + \\dfrac{p_2}{\\rho g} + z_2 + \\Delta h \\end{aligned}$$$v$ : vitesse (m/s)<br/>$p$ : pression (Pa)<br/>$z$ : altitude (m)<br/>$H_{mt}$ : hauteur manométrique de la pompe, en mètres de colonne d\'eau (mCE)<br/>$\\Delta h$ : pertes de charge entre 1 et 2 (mCE)<br/><br/>Puissance hydraulique fournie à l\'eau :$$P_{\\text{hyd}} = \\rho \\times g \\times q_v \\times H_{mt}$$$P_{\\text{hyd}}$ en W et $q_v$ en m³/s<br/><br/>Données : $\\rho = 1\\,000$ kg/m³ ; $g = 9{,}81$ m/s²'
    },
    {
      titre: 'Document 3. Caractéristiques des pompes',
      html: `
        <svg viewBox="0 0 360 256" role="img" aria-labelledby="sp18-po-t sp18-po-d">
          <title id="sp18-po-t">Caractéristiques de trois pompes</title>
          <desc id="sp18-po-d">Hauteur manométrique en fonction du débit. La pompe 1 part de 3,9 mCE, la pompe 2 de 5,9 mCE et la pompe 3 de 7,6 mCE ; les trois courbes descendent quand le débit augmente.</desc>
          <path class="axe" d="M40 24V214M77.5 24V214M115 24V214M152.5 24V214M190 24V214M227.5 24V214M265 24V214M302.5 24V214M340 24V214M40 214H340M40 195H340M40 176H340M40 157H340M40 138H340M40 119H340M40 100H340M40 81H340M40 62H340M40 43H340M40 24H340" opacity="0.3"/>
          <path class="axe" d="M40 18V214H346"/>
          <text class="texte-doux" x="40" y="231" font-size="13" text-anchor="middle">0</text>
          <text class="texte-doux" x="115" y="231" font-size="13" text-anchor="middle">100</text>
          <text class="texte-doux" x="190" y="231" font-size="13" text-anchor="middle">200</text>
          <text class="texte-doux" x="265" y="231" font-size="13" text-anchor="middle">300</text>
          <text class="texte-doux" x="340" y="231" font-size="13" text-anchor="middle">400</text>
          <text class="texte-doux" x="34" y="218.5" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="34" y="180.5" font-size="13" text-anchor="end">2</text>
          <text class="texte-doux" x="34" y="142.5" font-size="13" text-anchor="end">4</text>
          <text class="texte-doux" x="34" y="104.5" font-size="13" text-anchor="end">6</text>
          <text class="texte-doux" x="34" y="66.5" font-size="13" text-anchor="end">8</text>
          <text class="texte-doux" x="34" y="28.5" font-size="13" text-anchor="end">10</text>
          <text class="texte-doux" x="6" y="13" font-size="13">Hauteur manométrique (mCE)</text>
          <text class="texte-doux" x="346" y="251" font-size="13" text-anchor="end">Débit (m³/h)</text>
          <path class="trait" d="M40 139.9C44.8 140 59.4 140.1 69 140.4C78.6 140.7 88.2 141.1 97.6 141.8C107 142.4 116.3 143.1 125.5 144.1C134.6 145 143.6 146 152.3 147.2C161 148.4 169.5 149.8 177.7 151.3C185.8 152.7 193.8 154.3 201.3 156.1C208.9 157.8 216.1 159.6 223 161.6C229.8 163.6 236.3 165.6 242.3 167.8C248.3 170 254 172.2 259.1 174.6C264.2 176.9 268.9 179.4 273.1 181.8C277.3 184.3 281 186.9 284.2 189.5C287.4 192.1 290.1 194.8 292.3 197.5C294.4 200.2 296 203 297.1 205.7C298.2 208.5 298.5 212.6 298.8 214"/>
          <path class="trait" d="M40 101.9C45.1 102 60.5 102.1 70.7 102.6C80.8 103.1 91 103.8 100.9 104.7C110.9 105.6 120.8 106.8 130.4 108.2C140.1 109.6 149.6 111.2 158.8 113C168 114.8 177 116.9 185.6 119.1C194.3 121.3 202.7 123.7 210.7 126.4C218.7 129 226.3 131.8 233.6 134.7C240.8 137.7 247.7 140.8 254 144.1C260.4 147.4 266.4 150.8 271.8 154.4C277.2 157.9 282.2 161.6 286.6 165.4C291.1 169.1 295 173 298.4 177C301.8 180.9 304.6 185 306.9 189.1C309.2 193.1 310.9 197.3 312 201.4C313.2 205.6 313.5 211.9 313.8 214"/>
          <path class="trait" d="M40 69.6C45.2 69.7 61.1 69.9 71.5 70.4C81.9 71 92.4 71.8 102.6 72.9C112.8 74.1 123 75.4 132.9 77.1C142.8 78.7 152.6 80.6 162 82.8C171.5 84.9 180.7 87.3 189.6 89.9C198.5 92.5 207.1 95.4 215.4 98.4C223.6 101.5 231.5 104.7 238.9 108.1C246.3 111.5 253.3 115.1 259.9 118.8C266.4 122.5 272.6 126.3 278.1 130.2C283.7 134 288.8 138 293.4 141.9C298 145.7 302 149.7 305.5 153.4C308.9 157 311.9 160.7 314.2 163.7C316.5 166.7 318.3 169.6 319.5 171.4C320.7 173.2 321 173.8 321.3 174.3"/>
          <text class="texte" x="50" y="58" font-size="13">Pompe 3</text>
          <text class="texte" x="50" y="96" font-size="13">Pompe 2</text>
          <text class="texte" x="50" y="134" font-size="13">Pompe 1</text>
        </svg>`
    },
    {
      titre: 'Document 4. Dureté de l\'eau',
      html: 'Le titre hydrotimétrique, en degrés français (°f), mesure la dureté de l\'eau :$$TH = \\left([\\text{Ca}^{2+}] + [\\text{Mg}^{2+}]\\right) \\times 10^4$$Les concentrations sont en mol/L.<table><thead><tr><th>TH (°f)</th><th>Eau</th></tr></thead><tbody><tr><td>0 à 7</td><td>très douce</td></tr><tr><td>7 à 15</td><td>douce</td></tr><tr><td>15 à 30</td><td>plutôt dure</td></tr><tr><td>30 à 40</td><td>dure</td></tr><tr><td>plus de 40</td><td>très dure</td></tr></tbody></table>Une eau dure réduit l\'efficacité des savons et dépose du tartre dans les canalisations, les ballons et les chaudières.<br/><br/>Une eau trop douce est corrosive : elle attaque les canalisations, ce qui favorise les fuites et libère des métaux dans l\'eau.'
    },
    {
      titre: 'Document 5. Bruit de la centrale et silencieux',
      html: 'Niveaux par bande d\'octave, à 1 m de la bouche de rejet.<table><thead><tr><th>Fréquence (Hz)</th><th>Niveau sans silencieux (dB(A))</th><th>Atténuation du silencieux (dB)</th></tr></thead><tbody><tr><td>63</td><td>42</td><td>3</td></tr><tr><td>125</td><td>49</td><td>8</td></tr><tr><td>250</td><td>50</td><td>17</td></tr><tr><td>500</td><td>51</td><td>35</td></tr><tr><td>1 000</td><td>50</td><td>41</td></tr><tr><td>2 000</td><td>44</td><td>31</td></tr><tr><td>4 000</td><td>35</td><td>18</td></tr><tr><td>8 000</td><td>32</td><td>11</td></tr></tbody></table>Niveau global de $n$ bandes :$$L = 10 \\log\\left(10^{\\frac{L_1}{10}} + \\dots + 10^{\\frac{L_n}{10}}\\right)$$'
    },
    {
      titre: 'Document 6. Échelle de bruit',
      html: '<table><thead><tr><th>Niveau (dB)</th><th>Situation comparable</th></tr></thead><tbody><tr><td>30</td><td>chambre à coucher</td></tr><tr><td>40</td><td>bureau tranquille</td></tr><tr><td>50</td><td>restaurant paisible</td></tr><tr><td>60</td><td>marché animé</td></tr><tr><td>70</td><td>salle de classe bruyante</td></tr><tr><td>80</td><td>rue à fort trafic</td></tr></tbody></table>'
    }
  ],
  parties: [
    {
      titre: 'Chauffage de l\'eau du bassin',
      intro: 'Après une vidange, les 650 m³ d\'eau du bassin arrivent à 10 °C et doivent être chauffés à 28 °C en 36 h.<br/><br/>L\'unité thermodynamique est une pompe à chaleur qui contribue ensuite à maintenir la température des bassins. Son fluide frigorigène, le R410A, décrit un cycle simplifié :<br/><br/>• point A : vapeur saturée à 2,0 °C et 8,3 bar ;<br/>• de A à B : compression isentropique jusqu\'à 30,6 bar et 61 °C ;<br/>• de B à C : refroidissement à pression constante jusqu\'au liquide saturé ;<br/>• de C à D : détente isenthalpique jusqu\'à 8,3 bar ;<br/>• de D à A : vaporisation complète.',
      questions: [
        {
          enonce: 'On donne pour l\'eau la capacité thermique massique $c = 4{,}18 \\times 10^3$ J/(kg·K) et la masse volumique $\\rho = 1\\,000$ kg/m³.<br/><br/><strong>Calcule l\'énergie nécessaire pour chauffer l\'eau du bassin de 10 °C à 28 °C, en joules.</strong>',
          points: 1.5,
          correction: [
            'Énergie thermique :$$\\begin{aligned} Q_{ch} &= \\rho \\times V \\times c \\times \\Delta\\theta \\\\[8pt] Q_{ch} &= 1\\,000 \\times 650 \\times 4{,}18 \\times 10^3 \\\\ &\\quad \\times (28 - 10) \\\\[8pt] Q_{ch} &= 4{,}89 \\times 10^{10}\\ \\text{J} \\end{aligned}$$',
            'Il faut fournir $4{,}89 \\times 10^{10}$ J à l\'eau, soit 48,9 GJ.'
          ]
        },
        {
          enonce: 'La puissance transmise à l\'eau est de 377 kW et l\'énergie à fournir est de $4{,}89 \\times 10^{10}$ J.<br/><br/><strong>Vérifie que la durée de chauffage respecte le cahier des charges.</strong>',
          points: 1,
          correction: [
            'Durée de chauffage :$$\\begin{aligned} \\Delta t &= \\dfrac{Q_{ch}}{P_{ch}} \\\\[8pt] \\Delta t &= \\dfrac{4{,}89 \\times 10^{10}}{377 \\times 10^3} \\\\[8pt] \\Delta t &= 1{,}30 \\times 10^5\\ \\text{s} \\end{aligned}$$',
            'Conversion en heures :$$\\begin{aligned} \\Delta t &= \\dfrac{1{,}30 \\times 10^5}{3\\,600} \\\\[8pt] \\Delta t &= 36\\ \\text{h} \\end{aligned}$$',
            'L\'eau est à 28 °C au bout de 36 h : le cahier des charges est respecté.'
          ]
        },
        {
          enonce: 'L\'installation de chauffage transmet 377 kW à l\'eau. Son rendement est de 82 %.<br/><br/><strong>Calcule les pertes thermiques, en kW.</strong>',
          points: 1,
          correction: [
            'Puissance consommée par l\'installation :$$\\begin{aligned} P_a &= \\dfrac{P_{ch}}{\\eta} \\\\[8pt] P_a &= \\dfrac{377}{0{,}82} \\\\[8pt] P_a &= 460\\ \\text{kW} \\end{aligned}$$',
            'Pertes thermiques :$$\\begin{aligned} p_{th} &= P_a - P_{ch} \\\\[8pt] p_{th} &= 460 - 377 \\\\[8pt] p_{th} &= 83\\ \\text{kW} \\end{aligned}$$',
            'L\'installation perd environ 83 kW.'
          ]
        },
        {
          enonce: '<strong>Reproduis l\'allure du diagramme, place les points A, B, C et D, puis trace le cycle et son sens de parcours.</strong>',
          documents: [0],
          points: 1,
          correction: [
            'A est sur la courbe de vapeur saturée, à 8,3 bar. On monte le long d\'une isentropique jusqu\'à 30,6 bar pour trouver B.',
            `C est sur la courbe de liquide saturé, à 30,6 bar. La détente isenthalpique est une verticale : D est juste en dessous de C, à 8,3 bar.
        <svg viewBox="0 0 360 290" role="img" aria-labelledby="sp18-cy-t sp18-cy-d">
          <title id="sp18-cy-t">Cycle du fluide frigorigène</title>
          <desc id="sp18-cy-d">Cycle A, B, C, D parcouru dans le sens inverse des aiguilles d'une montre : compression de A à B, condensation de B à C, détente de C à D, évaporation de D à A.</desc>
          <path class="axe" d="M46 30V246M76.4 30V246M106.8 30V246M137.2 30V246M167.6 30V246M198 30V246M228.4 30V246M258.8 30V246M289.2 30V246M319.6 30V246M350 30V246M46 246H350M46 30H350" opacity="0.3"/>
          <path class="axe" d="M46 24V246H350"/>
          <text class="texte-doux" x="6" y="16" font-size="13">Pression (bar)</text>
          <text class="texte-doux" x="350" y="284" font-size="13" text-anchor="end">Enthalpie massique h (kJ/kg)</text>
          <path class="trait-doux" d="M65.8 246C67.5 241.5 72.2 229 76.4 218.8C80.6 208.5 86.8 193.7 90.8 184.5C94.9 175.4 96.4 171.6 100.7 163.9C105 156.1 111.1 146.8 116.7 138C122.3 129.2 128.8 118.5 134.2 110.8C139.5 103 144.3 96.7 148.6 91.5C152.9 86.2 155.6 83.8 160 79.3C164.4 74.7 170.4 68.5 175.2 64.3C180 60.1 184.2 57.2 188.9 53.9C193.6 50.7 198 47.8 203.3 45C208.6 42.2 214.3 39.1 220.8 37.1C227.3 35 238.5 33.5 242.1 32.7"/>
          <path class="trait-doux" d="M263.4 246C264 241.5 265.6 229 267.2 218.8C268.7 208.5 271 193.7 272.5 184.5C274 175.4 275.4 169.5 276.3 163.9C277.2 158.2 277.3 154.8 277.8 150.5C278.3 146.2 278.6 144.6 279.3 138C280.1 131.4 281.6 118.5 282.4 110.8C283.1 103 283.6 96.7 283.9 91.5C284.1 86.2 284.3 83.8 283.9 79.3C283.5 74.7 282.5 68.5 281.6 64.3C280.7 60.1 279.8 57.2 278.6 53.9C277.3 50.7 276.4 47.8 274 45C271.6 42.2 269.4 39.1 264.1 37.1C258.8 35 245.8 33.5 242.1 32.7"/>
          <path class="pointille" d="M46 150.5H350"/>
          <text class="texte" x="52" y="166.5" font-size="13">8,3 bar</text>
          <path class="pointille" d="M46 62.9H350"/>
          <text class="texte" x="52" y="56.9" font-size="13">30,6 bar</text>
          <path class="trait" d="M277.8 150.5L308.2 62.9L176.7 62.9L176.7 150.5L277.8 150.5"/>
          <path class="trait" d="M296.1 111.4L294.5 102.3L287.6 108.4"/>
          <path class="trait" d="M250.5 58.4L242.5 62.9L250.5 67.4"/>
          <path class="trait" d="M172.2 103.1L176.7 111.1L181.2 103.1"/>
          <path class="trait" d="M219.3 155L227.3 150.5L219.3 146"/>
          <circle class="point" cx="277.8" cy="150.5" r="4"/>
          <circle class="point" cx="308.2" cy="62.9" r="4"/>
          <circle class="point" cx="176.7" cy="62.9" r="4"/>
          <circle class="point" cx="176.7" cy="150.5" r="4"/>
          <text class="texte" x="283.8" y="167.5" font-size="13">A</text>
          <text class="texte" x="314.2" y="55.9" font-size="13">B</text>
          <text class="texte" x="170.7" y="54.9" font-size="13" text-anchor="end">C</text>
          <text class="texte" x="170.7" y="167.5" font-size="13" text-anchor="end">D</text>
        </svg>`,
            'Le cycle est parcouru dans le sens inverse des aiguilles d\'une montre : c\'est un cycle récepteur.'
          ]
        },
        {
          enonce: 'On assimile la vapeur à un gaz parfait de capacité thermique massique $c_p = 770$ J/(kg·K).<br/><br/><strong>Montre que l\'enthalpie massique du fluide augmente d\'environ 45 kJ/kg pendant la compression.</strong>',
          points: 0.5,
          correction: [
            'Variation d\'enthalpie d\'un gaz parfait :$$\\begin{aligned} \\Delta h_{AB} &= c_p \\times (\\theta_B - \\theta_A) \\\\[8pt] \\Delta h_{AB} &= 770 \\times (61 - 2{,}0) \\\\[8pt] \\Delta h_{AB} &= 45{,}4 \\times 10^3\\ \\text{J/kg} \\end{aligned}$$',
            'L\'enthalpie massique augmente bien d\'environ 45 kJ/kg.'
          ]
        },
        {
          enonce: '<strong>Explique, avec le premier principe pour un fluide en écoulement permanent, pourquoi le travail massique reçu par le fluide est égal à cette variation d\'enthalpie.</strong>',
          points: 0.5,
          correction: [
            'Pour un fluide en écoulement permanent, en négligeant les variations de vitesse et d\'altitude :$$\\Delta h = w + q$$',
            'Une compression isentropique est réversible et sans échange de chaleur : $q_{AB} = 0$.',
            'Il reste :$$\\begin{aligned} w_{AB} &= h_B - h_A \\end{aligned}$$',
            'Tout le travail reçu augmente l\'enthalpie du fluide, soit 45 kJ/kg.'
          ]
        },
        {
          enonce: 'Le condenseur fournit une puissance thermique de 100 kW à l\'eau. Le débit massique du fluide est de 0,65 kg/s.<br/><br/><strong>Calcule l\'énergie thermique massique échangée par le fluide au condenseur, avec son signe.</strong>',
          points: 0.5,
          correction: [
            'Le fluide cède de la chaleur : la valeur est négative.$$\\begin{aligned} q_{\\text{cond}} &= -\\dfrac{P_{\\text{cond}}}{q_m} \\\\[8pt] q_{\\text{cond}} &= -\\dfrac{100}{0{,}65} \\\\[8pt] q_{\\text{cond}} &= -154\\ \\text{kJ/kg} \\end{aligned}$$',
            'Chaque kilogramme de fluide cède 154 kJ à l\'eau.'
          ]
        },
        {
          enonce: 'Pour 1 kg de fluide, le condenseur cède 154 kJ et le compresseur apporte 45 kJ.<br/><br/><strong>Calcule l\'efficacité de la pompe à chaleur.</strong>',
          points: 1,
          correction: [
            'L\'efficacité compare la chaleur utile au travail reçu :$$\\begin{aligned} \\varepsilon &= \\dfrac{|q_{\\text{cond}}|}{w_{AB}} \\\\[8pt] \\varepsilon &= \\dfrac{154}{45} \\\\[8pt] \\varepsilon &= 3{,}4 \\end{aligned}$$',
            'Pour 1 kJ de travail reçu, la machine fournit 3,4 kJ de chaleur à l\'eau.'
          ]
        }
      ]
    },
    {
      titre: 'Recyclage de l\'eau',
      intro: 'Une pompe aspire l\'eau par une bonde B placée au fond du bassin, à 3,0 m de profondeur. L\'eau est refoulée en un point R, à la surface. Le débit de la pompe est de 165 m³/h.',
      questions: [
        {
          enonce: '<strong>Calcule la durée nécessaire pour recycler un volume égal à celui du bassin, 650 m³.</strong>',
          points: 0.5,
          correction: [
            'Durée de recyclage :$$\\begin{aligned} d_r &= \\dfrac{V}{q_v} \\\\[8pt] d_r &= \\dfrac{650}{165} \\\\[8pt] d_r &= 3{,}94\\ \\text{h} \\end{aligned}$$',
            'Un volume égal à celui du bassin passe par la pompe en un peu moins de 4 h.'
          ]
        },
        {
          enonce: 'La bonde a un diamètre intérieur de 250 mm.<br/><br/><strong>Montre que la vitesse de l\'eau à la bonde est de 0,93 m/s.</strong>',
          points: 1,
          correction: [
            'Débit en m³/s :$$\\begin{aligned} q_v &= \\dfrac{165}{3\\,600} \\\\[8pt] q_v &= 4{,}58 \\times 10^{-2}\\ \\text{m}^3\\text{/s} \\end{aligned}$$',
            'Vitesse à la bonde :$$\\begin{aligned} v_B &= \\dfrac{q_v}{S} = \\dfrac{4 \\times q_v}{\\pi \\times D^2} \\\\[8pt] v_B &= \\dfrac{4 \\times 4{,}58 \\times 10^{-2}}{\\pi \\times 0{,}250^2} \\\\[8pt] v_B &= 0{,}93\\ \\text{m/s} \\end{aligned}$$',
            'L\'eau est bien aspirée à 0,93 m/s.'
          ]
        },
        {
          enonce: 'Relevés de l\'installateur :<br/><br/>• à la bonde B : pression 1,3 bar, vitesse 0,93 m/s ;<br/>• au refoulement R : pression atmosphérique 1,0 bar, vitesse 7,2 m/s ;<br/>• R est 3,0 m plus haut que B ;<br/>• pertes de charge : 2,5 mCE.<br/><br/><strong>Montre que la hauteur manométrique de la pompe est d\'environ 5,0 mCE.</strong>',
          documents: [1],
          points: 1.5,
          correction: [
            'On applique la relation du document entre B et R, puis on isole la hauteur manométrique :$$\\begin{aligned} H_{mt} &= \\dfrac{v_R^2 - v_B^2}{2g} + \\dfrac{p_R - p_B}{\\rho g} \\\\ &\\quad + (z_R - z_B) + \\Delta h \\end{aligned}$$',
            'Terme de vitesse :$$\\begin{aligned} \\dfrac{7{,}2^2 - 0{,}93^2}{2 \\times 9{,}81} &= 2{,}6\\ \\text{mCE} \\end{aligned}$$',
            'Terme de pression :$$\\begin{aligned} \\dfrac{1{,}0 \\times 10^5 - 1{,}3 \\times 10^5}{1\\,000 \\times 9{,}81} &= -3{,}1\\ \\text{mCE} \\end{aligned}$$',
            'Hauteur manométrique :$$\\begin{aligned} H_{mt} &= 2{,}6 - 3{,}1 + 3{,}0 + 2{,}5 \\\\[8pt] H_{mt} &= 5{,}0\\ \\text{mCE} \\end{aligned}$$',
            'La pompe doit fournir environ 5,0 mCE.'
          ]
        },
        {
          enonce: 'La pompe doit fournir 165 m³/h avec une hauteur manométrique de 5,0 mCE.<br/><br/><strong>Choisis la pompe qui convient, en justifiant.</strong>',
          documents: [2],
          points: 1,
          correction: [
            'On place le point de fonctionnement souhaité : 165 m³/h et 5,0 mCE. Il se trouve entre les courbes des pompes 1 et 2.',
            'À 165 m³/h, la pompe 1 ne fournit qu\'environ 3,4 mCE : elle est insuffisante.<br/><br/>La pompe 2 fournit environ 5,3 mCE : elle convient, avec une petite marge.<br/><br/>La pompe 3 fournit presque 7 mCE : elle est surdimensionnée et consommerait plus que nécessaire.',
            'On choisit la <strong>pompe 2</strong>.'
          ]
        },
        {
          enonce: 'Pour choisir l\'alimentation électrique, le technicien calcule d\'abord la puissance hydraulique. On prend $q_v = 165$ m³/h et $H_{mt} = 5{,}0$ mCE.<br/><br/><strong>Montre que la puissance hydraulique de la pompe est proche de 2,2 kW.</strong>',
          documents: [1],
          points: 1,
          correction: [
            'Le débit doit être en m³/s :$$\\begin{aligned} P_{\\text{hyd}} &= \\rho \\times g \\times q_v \\times H_{mt} \\\\[8pt] P_{\\text{hyd}} &= 1\\,000 \\times 9{,}81 \\times \\dfrac{165}{3\\,600} \\times 5{,}0 \\\\[8pt] P_{\\text{hyd}} &= 2{,}2 \\times 10^3\\ \\text{W} \\end{aligned}$$',
            'La puissance hydraulique est bien de 2,2 kW environ.'
          ]
        },
        {
          enonce: 'Le moteur a un rendement de 85 %. On suppose que toute la puissance mécanique qu\'il fournit, 2,2 kW, est transmise à l\'eau.<br/><br/><strong>Calcule la puissance électrique absorbée par le moteur.</strong>',
          points: 0.5,
          correction: [
            'Puissance électrique absorbée :$$\\begin{aligned} P_{\\text{élec}} &= \\dfrac{P_{\\text{hyd}}}{\\eta} \\\\[8pt] P_{\\text{élec}} &= \\dfrac{2{,}2}{0{,}85} \\\\[8pt] P_{\\text{élec}} &= 2{,}6\\ \\text{kW} \\end{aligned}$$',
            'Le moteur absorbe environ 2,6 kW sur le réseau électrique.'
          ]
        }
      ]
    },
    {
      titre: 'Qualité de l\'eau de remplissage',
      intro: 'Les bassins sont remplis avec l\'eau de ville, dont le titre hydrotimétrique est de 45 °f. Pour limiter l\'entretien, il est recommandé d\'utiliser une eau dont la dureté est comprise entre 7 °f et 15 °f.',
      questions: [
        {
          enonce: '<strong>Qualifie l\'eau de ville et cite les ions responsables de sa dureté.</strong>',
          documents: [3],
          points: 0.5,
          correction: [
            'Avec 45 °f, l\'eau de ville est <strong>très dure</strong>. Les ions responsables sont les ions calcium $\\text{Ca}^{2+}$ et magnésium $\\text{Mg}^{2+}$.'
          ]
        },
        {
          enonce: '<strong>Calcule la concentration molaire totale des ions responsables de la dureté de l\'eau de ville.</strong>',
          documents: [3],
          points: 1,
          correction: [
            'On isole la concentration dans la définition du titre :$$\\begin{aligned} c_T &= \\dfrac{TH}{10^4} \\\\[8pt] c_T &= \\dfrac{45}{10^4} \\\\[8pt] c_T &= 4{,}5 \\times 10^{-3}\\ \\text{mol/L} \\end{aligned}$$',
            'L\'eau contient au total $4{,}5 \\times 10^{-3}$ mol/L d\'ions calcium et magnésium.'
          ]
        },
        {
          enonce: '<strong>Rédige une courte note pour le maître d\'œuvre : les inconvénients d\'une eau trop dure, un appareil pour y remédier et son principe de fonctionnement.</strong>',
          documents: [3],
          points: 1.5,
          correction: [
            '<strong>Inconvénients.</strong> L\'eau de ville, à 45 °f, dépose du tartre dans les canalisations, les échangeurs et les ballons. Les échanges de chaleur se dégradent, l\'entretien et la consommation augmentent. Elle réduit aussi l\'efficacité des savons.',
            '<strong>Appareil proposé.</strong> Un adoucisseur à résine échangeuse d\'ions, réglé pour obtenir une dureté comprise entre 7 °f et 15 °f. Une eau trop douce serait corrosive.',
            '<strong>Principe.</strong> La résine retient les ions $\\text{Ca}^{2+}$ et $\\text{Mg}^{2+}$ et les remplace par des ions sodium $\\text{Na}^+$, deux pour un. Elle est régénérée régulièrement avec une solution de chlorure de sodium.'
          ]
        },
        {
          enonce: 'Le titre alcalimétrique complet (TAC) mesure ici la quantité d\'ions hydrogénocarbonate $\\text{HCO}_3^-$ de l\'eau. On les dose avec de l\'acide chlorhydrique, qui apporte des ions oxonium $\\text{H}_3\\text{O}^+$.<br/><br/>Les couples acide/base sont $(\\text{CO}_2, \\text{H}_2\\text{O})$ / $\\text{HCO}_3^-$ et $\\text{H}_3\\text{O}^+$ / $\\text{H}_2\\text{O}$.<br/><br/><strong>Écris l\'équation de la réaction de dosage.</strong>',
          points: 0.5,
          correction: [
            'L\'ion oxonium, acide, cède un proton à l\'ion hydrogénocarbonate, base :$$\\begin{aligned} &\\text{HCO}_3^- + \\text{H}_3\\text{O}^+ \\\\ &\\rightarrow \\text{CO}_2 + 2\\,\\text{H}_2\\text{O} \\end{aligned}$$'
          ]
        },
        {
          enonce: 'On dose 25,0 mL d\'eau de ville avec une solution d\'acide chlorhydrique à $1{,}0 \\times 10^{-2}$ mol/L. L\'indicateur coloré change de couleur pour 8,7 mL d\'acide versés. Les masses molaires sont 1,0 g/mol pour H, 12,0 g/mol pour C et 16,0 g/mol pour O.<br/><br/><strong>Calcule la concentration massique de l\'eau en ions hydrogénocarbonate, en mg/L.</strong>',
          points: 1.5,
          correction: [
            'À l\'équivalence, les quantités d\'ions sont égales :$$\\begin{aligned} [\\text{HCO}_3^-] \\times V &= c_A \\times V_{AE} \\end{aligned}$$',
            'Concentration molaire :$$\\begin{aligned} [\\text{HCO}_3^-] &= \\dfrac{1{,}0 \\times 10^{-2} \\times 8{,}7}{25{,}0} \\\\[8pt] [\\text{HCO}_3^-] &= 3{,}48 \\times 10^{-3}\\ \\text{mol/L} \\end{aligned}$$',
            'Masse molaire de $\\text{HCO}_3^-$ :$$\\begin{aligned} M &= 1{,}0 + 12{,}0 + 3 \\times 16{,}0 \\\\[8pt] M &= 61{,}0\\ \\text{g/mol} \\end{aligned}$$',
            'Concentration massique :$$\\begin{aligned} c_{\\text{hydr}} &= 3{,}48 \\times 10^{-3} \\times 61{,}0 \\\\[8pt] c_{\\text{hydr}} &= 0{,}212\\ \\text{g/L} \\end{aligned}$$',
            'L\'eau contient environ 212 mg/L d\'ions hydrogénocarbonate.'
          ]
        },
        {
          enonce: 'La concentration en ions hydrogénocarbonate est de 212 mg/L. Un degré français correspond à 12,2 mg/L de ces ions.<br/><br/><strong>Calcule le titre alcalimétrique complet de l\'eau, en °f.</strong>',
          points: 0.5,
          correction: [
            'Titre alcalimétrique complet :$$\\begin{aligned} TAC &= \\dfrac{212}{12{,}2} \\\\[8pt] TAC &= 17{,}4\\ \\text{°f} \\end{aligned}$$',
            'Le TAC de l\'eau de ville est de 17,4 °f.'
          ]
        }
      ]
    },
    {
      titre: 'Bruit de la centrale de traitement d\'air',
      intro: 'Le rejet d\'air de la centrale de traitement d\'air gêne les usagers du bassin. Sans protection, le niveau global à 1 m est de 56,5 dB(A). Le bureau d\'études propose d\'ajouter un silencieux à baffles.',
      questions: [
        {
          enonce: '<strong>Calcule le niveau acoustique avec le silencieux, pour chaque bande d\'octave.</strong>',
          documents: [4],
          points: 0.5,
          correction: [
            'Dans chaque bande, on soustrait l\'atténuation du niveau de départ. Exemple à 63 Hz : 42 − 3 = 39 dB(A).',
            '<table><thead><tr><th>Fréquence (Hz)</th><th>Niveau avec silencieux (dB(A))</th></tr></thead><tbody><tr><td>63</td><td>39</td></tr><tr><td>125</td><td>41</td></tr><tr><td>250</td><td>33</td></tr><tr><td>500</td><td>16</td></tr><tr><td>1 000</td><td>9</td></tr><tr><td>2 000</td><td>13</td></tr><tr><td>4 000</td><td>17</td></tr><tr><td>8 000</td><td>21</td></tr></tbody></table>'
          ]
        },
        {
          enonce: 'Les niveaux avec silencieux sont, des graves aux aigus : 39, 41, 33, 16, 9, 13, 17 et 21 dB(A).<br/><br/><strong>Calcule le niveau global avec le silencieux, puis l\'atténuation globale obtenue.</strong>',
          documents: [4],
          points: 1,
          correction: [
            'On applique la relation du document. Les quatre bandes les plus fortes suffisent presque :$$\\begin{aligned} 10^{3{,}9} &= 7\\,943 \\\\[8pt] 10^{4{,}1} &= 12\\,589 \\\\[8pt] 10^{3{,}3} &= 1\\,995 \\\\[8pt] 10^{2{,}1} &= 126 \\end{aligned}$$',
            'Les quatre autres bandes ajoutent environ 118. La somme vaut environ 22 770.$$\\begin{aligned} L_{ga} &= 10 \\log(22\\,770) \\\\[8pt] L_{ga} &= 43{,}6\\ \\text{dB(A)} \\end{aligned}$$',
            'Atténuation globale :$$\\begin{aligned} A &= 56{,}5 - 43{,}6 \\\\[8pt] A &= 12{,}9\\ \\text{dB} \\end{aligned}$$',
            'Le silencieux réduit le niveau global de 12,9 dB.'
          ]
        },
        {
          enonce: 'Le niveau global passe de 56,5 dB(A) à 43,6 dB(A).<br/><br/><strong>Justifie, avec l\'échelle de bruit, que le confort est amélioré.</strong>',
          documents: [5],
          points: 0.5,
          correction: [
            'Sans silencieux, le bruit est proche de celui d\'un marché animé (60 dB).',
            'Avec le silencieux, il devient proche de celui d\'un bureau tranquille (40 dB). Le confort des usagers est nettement amélioré.'
          ]
        }
      ]
    }
  ]
});
