/* =========================================================
   Spark Learning – data/sujets/physique-sujet-2026.js
   Sujet d'entraînement de physique-chimie : rénovation d'un immeuble de bureaux
   ========================================================= */

window.SUJETS.push({
  id: 'physique-sujet-2026',
  subject: 'physique',
  title: 'Bureaux d\'un service des eaux',
  resume: 'Réseau de chauffage, dureté de l\'eau, énergie solaire et bruit de la ventilation dans un immeuble rénové.',
  source: 'D\'après le sujet de BTS FED, session 2026',
  mention: 'Pas de corrigé officiel. Correction proposée par ton enseignant.',
  presentation: 'En Normandie, un bâtiment de bureaux et d\'ateliers fait l\'objet d\'une rénovation énergétique. Il accueille le service des eaux d\'une métropole.<br/><br/>Le chauffage vient d\'un <strong>réseau de chaleur urbain</strong>, alimenté surtout par de la biomasse. Le bâtiment a aussi une production d\'<strong>eau chaude sanitaire</strong> (ECS), une <strong>ventilation</strong> double flux et, en projet, des <strong>panneaux photovoltaïques</strong>.<br/><br/>Tu vérifies quatre points du projet avant les travaux.',
  documents: [
    {
      titre: 'Document 1. Circuit de chauffage étudié',
      html: `
        <svg viewBox="0 0 360 180" role="img" aria-labelledby="sp26-ci-t sp26-ci-d">
          <title id="sp26-ci-t">Circuit de chauffage entre l'échangeur et les radiateurs</title>
          <desc id="sp26-ci-d">L'eau part de l'échangeur à 70 °C, traverse la pompe et les radiateurs, puis revient à l'échangeur à 50 °C.</desc>
          <path class="trait-doux" d="M10 40H100V170H10ZM270 40H350V170H270Z"/>
          <path class="chaud" d="M100 65H270M150 60L158 65L150 70"/>
          <path class="froid" d="M270 145H100M190 140L182 145L190 150"/>
          <circle class="point" cx="225" cy="65" r="13"/>
          <path class="trait" d="M217 55L238 65L217 75"/>
          <text class="texte" x="55" y="109" font-size="13" text-anchor="middle">Échangeur</text>
          <text class="texte" x="310" y="109" font-size="13" text-anchor="middle">Radiateurs</text>
          <text class="texte" x="225" y="98" font-size="13" text-anchor="middle">Pompe</text>
          <text class="texte" x="108" y="54" font-size="13">Départ 70 °C</text>
          <text class="texte" x="108" y="134" font-size="13">Retour 50 °C</text>
        </svg><table><thead><tr><th>Donnée</th><th>Valeur</th></tr></thead><tbody><tr><td>Puissance thermique de l'échangeur</td><td>70 kW</td></tr><tr><td>Masse volumique de l'eau, entre 50 °C et 70 °C</td><td>980 kg/m³</td></tr><tr><td>Capacité thermique massique de l'eau</td><td>4 200 J/(kg·°C)</td></tr><tr><td>Viscosité dynamique de l'eau</td><td>4,7 × 10⁻⁴ Pa·s</td></tr><tr><td>Rugosité relative du tube en acier</td><td>1,05 × 10⁻⁴</td></tr><tr><td>Longueur totale du tube</td><td>134 m</td></tr></tbody></table>`
    },
    {
      titre: 'Document 2. Relations utiles',
      html: 'Chaleur reçue par une masse $m$ d\'eau dont la température varie de $\\Delta\\theta$ :$$Q = m \\times c \\times \\Delta\\theta$$Nombre de Reynolds :$$Re = \\dfrac{\\rho \\times v \\times d}{\\mu}$$L\'écoulement est laminaire si $Re$ est inférieur à 2 000 et turbulent s\'il est supérieur à 3 000.<br/><br/>Pertes de charge régulières, en pascals :$$\\Delta p = f \\times \\dfrac{\\ell}{d} \\times \\dfrac{\\rho \\times v^2}{2}$$$f$ : coefficient de perte de charge, sans unité<br/>$\\ell$ et $d$ : longueur et diamètre du tube (m)<br/>$\\rho$ : masse volumique (kg/m³)<br/>$v$ : vitesse (m/s)<br/>$\\mu$ : viscosité dynamique (Pa·s)'
    },
    {
      titre: 'Document 3. Diagramme de Moody',
      html: `Chaque courbe correspond à une rugosité relative. Pour lire $f$ : partir du nombre de Reynolds, monter jusqu'à la courbe du tube, puis lire $f$ à gauche.
        <svg viewBox="0 0 360 300" role="img" aria-labelledby="sp26-mo-t sp26-mo-d">
          <title id="sp26-mo-t">Extrait du diagramme de Moody</title>
          <desc id="sp26-mo-d">Coefficient de perte de charge en fonction du nombre de Reynolds, de 10 000 à 1 000 000, pour cinq rugosités relatives : 0,002, 0,001, 0,0005, 0,0001 et tube lisse.</desc>
          <path class="axe" opacity="0.3" d="M50.0 30V256M86.1 30V256M107.3 30V256M122.2 30V256M133.9 30V256M143.4 30V256M151.4 30V256M158.4 30V256M164.5 30V256M170.0 30V256M206.1 30V256M227.3 30V256M242.2 30V256M253.9 30V256M263.4 30V256M271.4 30V256M278.4 30V256M284.5 30V256M290 30V256M50 256.0H290M50 226.3H290M50 189.9H290M50 143.0H290M50 106.6H290M50 76.9H290M50 30.0H290"/>
          <path class="axe" d="M50 24V256H290"/>
          <text class="texte-doux" x="50" y="273" font-size="13" text-anchor="middle">10⁴</text>
          <text class="texte-doux" x="170" y="273" font-size="13" text-anchor="middle">10⁵</text>
          <text class="texte-doux" x="290" y="273" font-size="13" text-anchor="middle">10⁶</text>
          <text class="texte-doux" x="44" y="260.5" font-size="13" text-anchor="end">0,01</text>
          <text class="texte-doux" x="44" y="230.8" font-size="13" text-anchor="end">0,012</text>
          <text class="texte-doux" x="44" y="194.4" font-size="13" text-anchor="end">0,015</text>
          <text class="texte-doux" x="44" y="147.5" font-size="13" text-anchor="end">0,02</text>
          <text class="texte-doux" x="44" y="111.1" font-size="13" text-anchor="end">0,025</text>
          <text class="texte-doux" x="44" y="81.4" font-size="13" text-anchor="end">0,03</text>
          <text class="texte-doux" x="44" y="34.5" font-size="13" text-anchor="end">0,04</text>
          <path class="trait-doux" d="M50.0 57.5L62.0 64.9L74.0 71.7L86.0 78.0L98.0 83.6L110.0 88.7L122.0 93.2L134.0 97.1L146.0 100.5L158.0 103.5L170.0 105.9L182.0 108.0L194.0 109.7L206.0 111.2L218.0 112.4L230.0 113.3L242.0 114.1L254.0 114.7L266.0 115.2L278.0 115.6L290.0 116.0"/>
          <text class="texte" x="296" y="120.5" font-size="13">0,002</text>
          <path class="trait-doux" d="M50.0 64.4L62.0 72.9L74.0 80.9L86.0 88.4L98.0 95.4L110.0 101.9L122.0 107.8L134.0 113.2L146.0 118.0L158.0 122.4L170.0 126.2L182.0 129.5L194.0 132.3L206.0 134.8L218.0 136.8L230.0 138.5L242.0 139.9L254.0 141.1L266.0 142.1L278.0 142.8L290.0 143.5"/>
          <text class="texte" x="296" y="148" font-size="13">0,001</text>
          <path class="trait-doux" d="M50.0 68.2L62.0 77.3L74.0 86.0L86.0 94.3L98.0 102.2L110.0 109.7L122.0 116.8L134.0 123.4L146.0 129.5L158.0 135.2L170.0 140.4L182.0 145.0L194.0 149.2L206.0 152.9L218.0 156.1L230.0 158.9L242.0 161.3L254.0 163.3L266.0 165.0L278.0 166.4L290.0 167.5"/>
          <text class="texte" x="296" y="172" font-size="13">0,0005</text>
          <path class="trait-doux" d="M50.0 71.4L62.0 81.0L74.0 90.4L86.0 99.5L98.0 108.3L110.0 116.9L122.0 125.2L134.0 133.2L146.0 141.0L158.0 148.4L170.0 155.6L182.0 162.4L194.0 169.0L206.0 175.2L218.0 181.0L230.0 186.5L242.0 191.6L254.0 196.3L266.0 200.5L278.0 204.4L290.0 207.8"/>
          <text class="texte" x="296" y="212.3" font-size="13">0,0001</text>
          <path class="trait-doux" d="M50.0 72.2L62.0 82.0L74.0 91.5L86.0 100.9L98.0 110.0L110.0 118.8L122.0 127.5L134.0 136.0L146.0 144.3L158.0 152.3L170.0 160.3L182.0 168.0L194.0 175.6L206.0 183.0L218.0 190.3L230.0 197.5L242.0 204.5L254.0 211.3L266.0 218.1L278.0 224.7L290.0 231.2"/>
          <text class="texte" x="296" y="235.7" font-size="13">lisse</text>
          <text class="texte-doux" x="6" y="16" font-size="13">Coefficient f</text>
          <text class="texte-doux" x="354" y="16" font-size="13" text-anchor="end">Rugosité relative</text>
          <text class="texte-doux" x="290" y="294" font-size="13" text-anchor="end">Nombre de Reynolds Re</text>
        </svg>Exemple : pour $Re = 20\\,000$ et une rugosité relative de 0,002, on lit $f = 0{,}030$.`
    },
    {
      titre: 'Document 4. Domaines de six pompes',
      html: `Chaque zone est le domaine de fonctionnement d'une pompe. L'axe des débits n'est pas régulier : les traits verticaux correspondent à 3, 4, 5, 6, 8, 10, 15, 20, 30, 40, 50, 100 et 150 m³/h.
        <svg viewBox="0 0 360 300" role="img" aria-labelledby="sp26-po-t sp26-po-d">
          <title id="sp26-po-t">Domaines de fonctionnement des pompes P1 à P6</title>
          <desc id="sp26-po-d">Hauteur manométrique en fonction du débit. Aux faibles débits, P1 couvre les petites hauteurs, P2 les hauteurs moyennes et P3 les hauteurs de 10 à 16 mètres. P4, P5 et P6 couvrent des débits plus grands.</desc>
          <path class="axe" opacity="0.3" d="M69.1 30V256M89.8 30V256M105.8 30V256M118.9 30V256M139.5 30V256M155.6 30V256M184.7 30V256M205.3 30V256M234.4 30V256M255.1 30V256M271.1 30V256M320.9 30V256M350.0 30V256M40 244.7H350M40 233.4H350M40 222.1H350M40 210.8H350M40 199.5H350M40 188.2H350M40 176.9H350M40 165.6H350M40 154.3H350M40 143.0H350M40 131.7H350M40 120.4H350M40 109.1H350M40 97.8H350M40 86.5H350M40 75.2H350M40 63.9H350M40 52.6H350M40 41.3H350M40 30.0H350"/>
          <path class="axe" d="M40 24V256H350"/>
          <text class="texte-doux" x="40" y="273" font-size="13" text-anchor="middle">2</text>
          <text class="texte-doux" x="69.1" y="273" font-size="13" text-anchor="middle">3</text>
          <text class="texte-doux" x="105.8" y="273" font-size="13" text-anchor="middle">5</text>
          <text class="texte-doux" x="155.6" y="273" font-size="13" text-anchor="middle">10</text>
          <text class="texte-doux" x="205.3" y="273" font-size="13" text-anchor="middle">20</text>
          <text class="texte-doux" x="271.1" y="273" font-size="13" text-anchor="middle">50</text>
          <text class="texte-doux" x="317.9" y="273" font-size="13" text-anchor="middle">100</text>
          <text class="texte-doux" x="350" y="273" font-size="13" text-anchor="middle">150</text>
          <text class="texte-doux" x="34" y="260.5" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="34" y="204" font-size="13" text-anchor="end">5</text>
          <text class="texte-doux" x="34" y="147.5" font-size="13" text-anchor="end">10</text>
          <text class="texte-doux" x="34" y="91" font-size="13" text-anchor="end">15</text>
          <text class="texte-doux" x="34" y="34.5" font-size="13" text-anchor="end">20</text>
          <path class="trait" d="M40.0 69.0L67.5 69.0L91.5 71.3L119.0 75.3L145.5 82.0L167.6 91.4L187.6 102.6L149.1 158.2L132.5 152.0L110.0 146.6L87.5 143.9L67.5 142.6L40.0 143.4Z"/>
          <path class="trait" d="M40.0 143.4L67.5 142.6L87.5 143.9L110.0 146.6L132.5 152.0L149.1 158.2L168.6 168.1L143.5 204.4L122.5 194.6L95.0 185.6L70.0 181.1L40.0 179.8Z"/>
          <path class="trait" d="M40.0 179.8L70.0 181.1L95.0 185.6L122.5 194.6L143.5 204.4L155.1 211.2L137.5 236.7L127.5 230.9L112.5 224.6L85.0 217.0L65.0 212.5L40.0 211.6Z"/>
          <path class="trait" d="M158.6 86.1L186.1 88.7L207.6 92.8L235.1 101.3L255.1 108.9L272.6 120.1L236.6 172.1L220.1 165.9L200.1 160.9L175.1 156.5L152.6 154.7L187.6 102.6L167.6 91.4Z"/>
          <path class="trait" d="M152.6 154.7L175.1 156.5L200.1 160.9L220.1 165.9L236.6 172.1L263.6 188.3L243.6 218.3L225.1 210.3L192.6 201.7L168.6 197.3L150.1 195.5Z"/>
          <path class="trait" d="M232.6 100.8L262.6 103.5L287.6 108.5L312.6 117.0L333.6 127.8L352.6 142.1L314.1 196.8L300.1 190.1L280.1 182.9L257.6 176.6L236.6 172.1L272.6 120.1L255.1 108.9Z"/>
          <text class="accent" x="89.8" y="210.3" font-size="13" text-anchor="middle">P1</text>
          <text class="accent" x="89.8" y="175.2" font-size="13" text-anchor="middle">P2</text>
          <text class="accent" x="89.8" y="108.6" font-size="13" text-anchor="middle">P3</text>
          <text class="accent" x="212.2" y="192.2" font-size="13" text-anchor="middle">P4</text>
          <text class="accent" x="212.2" y="141.3" font-size="13" text-anchor="middle">P5</text>
          <text class="accent" x="295.3" y="153.8" font-size="13" text-anchor="middle">P6</text>
          <text class="texte-doux" x="6" y="16" font-size="13">Hauteur manométrique (m)</text>
          <text class="texte-doux" x="350" y="294" font-size="13" text-anchor="end">Débit (m³/h)</text>
        </svg>`
    },
    {
      titre: 'Document 5. Dureté de l\'eau',
      html: 'Analyse de l\'eau de ville :<table><thead><tr><th>Ion</th><th>Concentration (mg/L)</th></tr></thead><tbody><tr><td>Nitrate $\\text{NO}_3^{-}$</td><td>20,6</td></tr><tr><td>Magnésium $\\text{Mg}^{2+}$</td><td>9,3</td></tr><tr><td>Calcium $\\text{Ca}^{2+}$</td><td>82,2</td></tr><tr><td>Fluorure $\\text{F}^{-}$</td><td>0,0733</td></tr></tbody></table>Masses molaires : Ca : 40,1 g/mol ; Mg : 24,3 g/mol.<br/><br/>Titre hydrotimétrique, en degrés français (°f), avec des concentrations en mol/L :$$TH = 10^4 \\times \\left([\\text{Ca}^{2+}] + [\\text{Mg}^{2+}]\\right)$$<table><thead><tr><th>TH (°f)</th><th>Eau</th></tr></thead><tbody><tr><td>0 à 7</td><td>très douce</td></tr><tr><td>7 à 15</td><td>douce</td></tr><tr><td>15 à 25</td><td>moyennement dure</td></tr><tr><td>25 à 45</td><td>dure</td></tr><tr><td>plus de 45</td><td>très dure</td></tr></tbody></table><strong>Trop dure</strong>, l\'eau dépose du tartre dans les tuyaux et les ballons, et rend les savons moins efficaces.<br/><br/><strong>Trop douce</strong>, elle est corrosive : elle attaque les tuyaux, favorise les fuites et se charge en métaux. Les bactéries se développent plus facilement sur les zones corrodées.<br/><br/>Une eau <strong>moyennement dure</strong> dépose une fine couche de calcaire qui protège les tuyaux.'
    },
    {
      titre: 'Document 6. Bruit de la ventilation',
      html: 'Niveaux sonores d\'un seul ventilateur et pondération A, par bande d\'octave :<table><thead><tr><th>Fréquence (Hz)</th><th>63</th><th>125</th><th>250</th><th>500</th><th>1 000</th><th>2 000</th><th>4 000</th><th>8 000</th></tr></thead><tbody><tr><td>Niveau (dB)</td><td>67</td><td>59</td><td>52</td><td>51</td><td>37</td><td>37</td><td>31</td><td>30</td></tr><tr><td>Pondération A (dB)</td><td>−26</td><td>−16</td><td>−9</td><td>−3</td><td>0</td><td>+1</td><td>+1</td><td>−1</td></tr></tbody></table>Niveau global de plusieurs niveaux $L_i$ :$$L = 10 \\times \\log\\left(\\sum 10^{\\frac{L_i}{10}}\\right)$$<strong>Émergence</strong> : différence entre le niveau ambiant (source en marche et bruits de l\'environnement) et le niveau résiduel (source arrêtée).<table><thead><tr><th>Période</th><th>Émergence maximale</th></tr></thead><tbody><tr><td>Jour, de 7 h à 22 h</td><td>5 dB(A)</td></tr><tr><td>Nuit, de 22 h à 7 h</td><td>3 dB(A)</td></tr></tbody></table>'
    }
  ],
  parties: [
    {
      titre: 'Réseau de chauffage',
      intro: 'Un échangeur transmet la chaleur du réseau urbain à l\'eau des radiateurs. On cherche le diamètre du tube, puis la pompe qui convient.',
      questions: [
        {
          enonce: '<strong>À partir de l\'expression de la chaleur reçue par une masse d\'eau, montre que la puissance de l\'échangeur s\'écrit $P = q_m \\times c \\times \\Delta\\theta$.</strong>',
          documents: [1],
          points: 1,
          correction: [
            'Pendant une durée $\\Delta t$, une masse $m$ d\'eau reçoit la chaleur $Q = m \\times c \\times \\Delta\\theta$.',
            'La puissance est l\'énergie reçue par unité de temps :$$\\begin{aligned} P &= \\dfrac{Q}{\\Delta t} \\\\[8pt] P &= \\dfrac{m}{\\Delta t} \\times c \\times \\Delta\\theta \\end{aligned}$$',
            'Le rapport $\\dfrac{m}{\\Delta t}$ est le débit massique $q_m$. On obtient donc :$$P = q_m \\times c \\times \\Delta\\theta$$'
          ]
        },
        {
          enonce: '<strong>Calcule le débit massique de l\'eau, puis montre que son débit volumique est d\'environ $8{,}5 \\times 10^{-4}$ m³/s.</strong>',
          documents: [0],
          points: 1,
          correction: [
            'L\'écart de température est $70 - 50 = 20$ °C. Débit massique :$$\\begin{aligned} q_m &= \\dfrac{P}{c \\times \\Delta\\theta} \\\\[8pt] q_m &= \\dfrac{70 \\times 10^3}{4\\,200 \\times 20} \\\\[8pt] q_m &\\approx 0{,}833 \\ \\text{kg/s} \\end{aligned}$$',
            'Débit volumique :$$\\begin{aligned} q_v &= \\dfrac{q_m}{\\rho} \\\\[8pt] q_v &= \\dfrac{0{,}833}{980} \\\\[8pt] q_v &\\approx 8{,}5 \\times 10^{-4} \\ \\text{m³/s} \\end{aligned}$$On retrouve la valeur annoncée, soit environ 3,1 m³/h.'
          ]
        },
        {
          enonce: 'L\'eau doit circuler à 1,1 m/s.<br/><br/><strong>Calcule le diamètre intérieur du tube, en mm.</strong>',
          points: 1,
          correction: [
            'Section nécessaire :$$\\begin{aligned} S &= \\dfrac{q_v}{v} \\\\[8pt] S &= \\dfrac{8{,}5 \\times 10^{-4}}{1{,}1} \\\\[8pt] S &\\approx 7{,}73 \\times 10^{-4} \\ \\text{m²} \\end{aligned}$$',
            'La section d\'un tube est $S = \\dfrac{\\pi d^2}{4}$, donc :$$\\begin{aligned} d &= \\sqrt{\\dfrac{4 S}{\\pi}} \\\\[8pt] d &= \\sqrt{\\dfrac{4 \\times 7{,}73 \\times 10^{-4}}{\\pi}} \\\\[8pt] d &\\approx 3{,}1 \\times 10^{-2} \\ \\text{m} \\end{aligned}$$Le diamètre calculé est d\'environ <strong>31 mm</strong>. On retient un tube de <strong>32 mm</strong> de diamètre intérieur.'
          ]
        },
        {
          enonce: 'Le tube retenu a un diamètre intérieur de 32 mm. La vitesse de l\'eau est de 1,1 m/s.<br/><br/><strong>Détermine la nature de l\'écoulement.</strong>',
          documents: [0, 1],
          points: 1,
          correction: [
            'Nombre de Reynolds :$$\\begin{aligned} Re &= \\dfrac{\\rho \\times v \\times d}{\\mu} \\\\[8pt] Re &= \\dfrac{980 \\times 1{,}1 \\times 0{,}032}{4{,}7 \\times 10^{-4}} \\\\[8pt] Re &\\approx 7{,}3 \\times 10^4 \\end{aligned}$$Cette valeur est très supérieure à 3 000 : l\'écoulement est <strong>turbulent</strong>.'
          ]
        },
        {
          enonce: '<strong>Détermine graphiquement le coefficient de perte de charge $f$. Explique ta lecture.</strong>',
          documents: [0, 2],
          points: 1,
          correction: [
            'La rugosité relative du tube est $1{,}05 \\times 10^{-4}$ : on utilise la courbe 0,0001.',
            `On part de $Re \\approx 7{,}3 \\times 10^4$, on monte jusqu'à cette courbe, puis on lit $f$ à gauche :
        <svg viewBox="0 0 360 300" role="img" aria-labelledby="sp26-ml-t sp26-ml-d">
          <title id="sp26-ml-t">Lecture du coefficient de perte de charge</title>
          <desc id="sp26-ml-d">Une verticale part d'un nombre de Reynolds de 73 000 et rejoint la courbe de rugosité relative 0,0001. Une horizontale conduit à un coefficient d'environ 0,02.</desc>
          <path class="axe" opacity="0.3" d="M50.0 30V256M86.1 30V256M107.3 30V256M122.2 30V256M133.9 30V256M143.4 30V256M151.4 30V256M158.4 30V256M164.5 30V256M170.0 30V256M206.1 30V256M227.3 30V256M242.2 30V256M253.9 30V256M263.4 30V256M271.4 30V256M278.4 30V256M284.5 30V256M290 30V256M50 256.0H290M50 226.3H290M50 189.9H290M50 143.0H290M50 106.6H290M50 76.9H290M50 30.0H290"/>
          <path class="axe" d="M50 24V256H290"/>
          <text class="texte-doux" x="50" y="273" font-size="13" text-anchor="middle">10⁴</text>
          <text class="texte-doux" x="170" y="273" font-size="13" text-anchor="middle">10⁵</text>
          <text class="texte-doux" x="290" y="273" font-size="13" text-anchor="middle">10⁶</text>
          <text class="texte-doux" x="44" y="260.5" font-size="13" text-anchor="end">0,01</text>
          <text class="texte-doux" x="44" y="230.8" font-size="13" text-anchor="end">0,012</text>
          <text class="texte-doux" x="44" y="194.4" font-size="13" text-anchor="end">0,015</text>
          <text class="texte-doux" x="44" y="147.5" font-size="13" text-anchor="end">0,02</text>
          <text class="texte-doux" x="44" y="111.1" font-size="13" text-anchor="end">0,025</text>
          <text class="texte-doux" x="44" y="81.4" font-size="13" text-anchor="end">0,03</text>
          <text class="texte-doux" x="44" y="34.5" font-size="13" text-anchor="end">0,04</text>
          <path class="trait-doux" d="M50.0 57.5L62.0 64.9L74.0 71.7L86.0 78.0L98.0 83.6L110.0 88.7L122.0 93.2L134.0 97.1L146.0 100.5L158.0 103.5L170.0 105.9L182.0 108.0L194.0 109.7L206.0 111.2L218.0 112.4L230.0 113.3L242.0 114.1L254.0 114.7L266.0 115.2L278.0 115.6L290.0 116.0"/>
          <text class="texte" x="296" y="120.5" font-size="13">0,002</text>
          <path class="trait-doux" d="M50.0 64.4L62.0 72.9L74.0 80.9L86.0 88.4L98.0 95.4L110.0 101.9L122.0 107.8L134.0 113.2L146.0 118.0L158.0 122.4L170.0 126.2L182.0 129.5L194.0 132.3L206.0 134.8L218.0 136.8L230.0 138.5L242.0 139.9L254.0 141.1L266.0 142.1L278.0 142.8L290.0 143.5"/>
          <text class="texte" x="296" y="148" font-size="13">0,001</text>
          <path class="trait-doux" d="M50.0 68.2L62.0 77.3L74.0 86.0L86.0 94.3L98.0 102.2L110.0 109.7L122.0 116.8L134.0 123.4L146.0 129.5L158.0 135.2L170.0 140.4L182.0 145.0L194.0 149.2L206.0 152.9L218.0 156.1L230.0 158.9L242.0 161.3L254.0 163.3L266.0 165.0L278.0 166.4L290.0 167.5"/>
          <text class="texte" x="296" y="172" font-size="13">0,0005</text>
          <path class="trait-doux" d="M50.0 71.4L62.0 81.0L74.0 90.4L86.0 99.5L98.0 108.3L110.0 116.9L122.0 125.2L134.0 133.2L146.0 141.0L158.0 148.4L170.0 155.6L182.0 162.4L194.0 169.0L206.0 175.2L218.0 181.0L230.0 186.5L242.0 191.6L254.0 196.3L266.0 200.5L278.0 204.4L290.0 207.8"/>
          <text class="texte" x="296" y="212.3" font-size="13">0,0001</text>
          <path class="trait-doux" d="M50.0 72.2L62.0 82.0L74.0 91.5L86.0 100.9L98.0 110.0L110.0 118.8L122.0 127.5L134.0 136.0L146.0 144.3L158.0 152.3L170.0 160.3L182.0 168.0L194.0 175.6L206.0 183.0L218.0 190.3L230.0 197.5L242.0 204.5L254.0 211.3L266.0 218.1L278.0 224.7L290.0 231.2"/>
          <text class="texte" x="296" y="235.7" font-size="13">lisse</text>
          <text class="texte-doux" x="6" y="16" font-size="13">Coefficient f</text>
          <text class="texte-doux" x="354" y="16" font-size="13" text-anchor="end">Rugosité relative</text>
          <text class="texte-doux" x="290" y="294" font-size="13" text-anchor="end">Nombre de Reynolds Re</text>
          <path class="trait" d="M50.0 71.4L62.0 81.0L74.0 90.4L86.0 99.5L98.0 108.3L110.0 116.9L122.0 125.2L134.0 133.2L146.0 141.0L158.0 148.4L170.0 155.6L182.0 162.4L194.0 169.0L206.0 175.2L218.0 181.0L230.0 186.5L242.0 191.6L254.0 196.3L266.0 200.5L278.0 204.4L290.0 207.8"/>
          <path class="froid" d="M153.9 256V145.7H50"/>
          <circle class="point" cx="153.9" cy="145.7" r="4"/>
        </svg>`,
            'On lit <strong>$f \\approx 0{,}02$</strong>.'
          ]
        },
        {
          enonce: 'On prend $f = 0{,}02$.<br/><br/><strong>Calcule les pertes de charge régulières dans les 134 m de tube, en pascals puis en bars.</strong>',
          documents: [0, 1],
          points: 1,
          correction: [
            'Pertes de charge régulières :$$\\begin{aligned} \\Delta p &= f \\times \\dfrac{\\ell}{d} \\times \\dfrac{\\rho \\times v^2}{2} \\\\[8pt] \\Delta p &= 0{,}02 \\times \\dfrac{134}{0{,}032} \\times \\dfrac{980 \\times 1{,}1^2}{2} \\\\[8pt] \\Delta p &\\approx 5{,}0 \\times 10^4 \\ \\text{Pa} \\end{aligned}$$Les pertes de charge régulières sont d\'environ <strong>50 000 Pa</strong>, soit <strong>0,50 bar</strong>. Cela correspond à une hauteur d\'eau d\'environ 5 m.'
          ]
        },
        {
          enonce: 'Avec les pertes de charge des autres éléments du réseau, la pompe doit fournir une hauteur manométrique de 11 m pour un débit de 3,0 m³/h.<br/><br/><strong>Choisis la pompe qui convient.</strong>',
          documents: [3],
          points: 1,
          correction: [
            `On place le point de fonctionnement : 3,0 m³/h et 11 m.
        <svg viewBox="0 0 360 300" role="img" aria-labelledby="sp26-pc-t sp26-pc-d">
          <title id="sp26-pc-t">Point de fonctionnement sur les domaines des pompes</title>
          <desc id="sp26-pc-d">Le point de débit 3 mètres cubes par heure et de hauteur 11 mètres se trouve dans le domaine de la pompe P3.</desc>
          <path class="axe" opacity="0.3" d="M69.1 30V256M89.8 30V256M105.8 30V256M118.9 30V256M139.5 30V256M155.6 30V256M184.7 30V256M205.3 30V256M234.4 30V256M255.1 30V256M271.1 30V256M320.9 30V256M350.0 30V256M40 244.7H350M40 233.4H350M40 222.1H350M40 210.8H350M40 199.5H350M40 188.2H350M40 176.9H350M40 165.6H350M40 154.3H350M40 143.0H350M40 131.7H350M40 120.4H350M40 109.1H350M40 97.8H350M40 86.5H350M40 75.2H350M40 63.9H350M40 52.6H350M40 41.3H350M40 30.0H350"/>
          <path class="axe" d="M40 24V256H350"/>
          <text class="texte-doux" x="40" y="273" font-size="13" text-anchor="middle">2</text>
          <text class="texte-doux" x="69.1" y="273" font-size="13" text-anchor="middle">3</text>
          <text class="texte-doux" x="105.8" y="273" font-size="13" text-anchor="middle">5</text>
          <text class="texte-doux" x="155.6" y="273" font-size="13" text-anchor="middle">10</text>
          <text class="texte-doux" x="205.3" y="273" font-size="13" text-anchor="middle">20</text>
          <text class="texte-doux" x="271.1" y="273" font-size="13" text-anchor="middle">50</text>
          <text class="texte-doux" x="317.9" y="273" font-size="13" text-anchor="middle">100</text>
          <text class="texte-doux" x="350" y="273" font-size="13" text-anchor="middle">150</text>
          <text class="texte-doux" x="34" y="260.5" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="34" y="204" font-size="13" text-anchor="end">5</text>
          <text class="texte-doux" x="34" y="147.5" font-size="13" text-anchor="end">10</text>
          <text class="texte-doux" x="34" y="91" font-size="13" text-anchor="end">15</text>
          <text class="texte-doux" x="34" y="34.5" font-size="13" text-anchor="end">20</text>
          <path class="trait" d="M40.0 69.0L67.5 69.0L91.5 71.3L119.0 75.3L145.5 82.0L167.6 91.4L187.6 102.6L149.1 158.2L132.5 152.0L110.0 146.6L87.5 143.9L67.5 142.6L40.0 143.4Z"/>
          <path class="trait" d="M40.0 143.4L67.5 142.6L87.5 143.9L110.0 146.6L132.5 152.0L149.1 158.2L168.6 168.1L143.5 204.4L122.5 194.6L95.0 185.6L70.0 181.1L40.0 179.8Z"/>
          <path class="trait" d="M40.0 179.8L70.0 181.1L95.0 185.6L122.5 194.6L143.5 204.4L155.1 211.2L137.5 236.7L127.5 230.9L112.5 224.6L85.0 217.0L65.0 212.5L40.0 211.6Z"/>
          <path class="trait" d="M158.6 86.1L186.1 88.7L207.6 92.8L235.1 101.3L255.1 108.9L272.6 120.1L236.6 172.1L220.1 165.9L200.1 160.9L175.1 156.5L152.6 154.7L187.6 102.6L167.6 91.4Z"/>
          <path class="trait" d="M152.6 154.7L175.1 156.5L200.1 160.9L220.1 165.9L236.6 172.1L263.6 188.3L243.6 218.3L225.1 210.3L192.6 201.7L168.6 197.3L150.1 195.5Z"/>
          <path class="trait" d="M232.6 100.8L262.6 103.5L287.6 108.5L312.6 117.0L333.6 127.8L352.6 142.1L314.1 196.8L300.1 190.1L280.1 182.9L257.6 176.6L236.6 172.1L272.6 120.1L255.1 108.9Z"/>
          <text class="accent" x="89.8" y="210.3" font-size="13" text-anchor="middle">P1</text>
          <text class="accent" x="89.8" y="175.2" font-size="13" text-anchor="middle">P2</text>
          <text class="accent" x="89.8" y="108.6" font-size="13" text-anchor="middle">P3</text>
          <text class="accent" x="212.2" y="192.2" font-size="13" text-anchor="middle">P4</text>
          <text class="accent" x="212.2" y="141.3" font-size="13" text-anchor="middle">P5</text>
          <text class="accent" x="295.3" y="153.8" font-size="13" text-anchor="middle">P6</text>
          <text class="texte-doux" x="6" y="16" font-size="13">Hauteur manométrique (m)</text>
          <text class="texte-doux" x="350" y="294" font-size="13" text-anchor="end">Débit (m³/h)</text>
          <path class="froid" d="M69.1 256V131.7H40"/>
          <circle class="point" cx="69.1" cy="131.7" r="4"/>
        </svg>`,
            'Le point est dans le domaine de la <strong>pompe P3</strong>. La pompe P2 ne dépasse pas 10 m à ce débit : elle serait insuffisante.'
          ]
        }
      ]
    },
    {
      titre: 'Dureté de l\'eau chaude sanitaire',
      intro: 'Le projet ne prévoit pas d\'adoucisseur sur l\'eau chaude sanitaire. Le client demande si ce choix est justifié.',
      questions: [
        {
          enonce: '<strong>Cite deux inconvénients d\'une eau trop dure pour l\'installation ou pour ses usagers.</strong>',
          documents: [4],
          points: 0.5,
          correction: [
            'Le <strong>tartre</strong> se dépose dans les tuyaux et sur les surfaces chaudes : il réduit le passage de l\'eau et gêne les échanges de chaleur.',
            'Les savons et les lessives sont <strong>moins efficaces</strong> : il faut en utiliser davantage.'
          ]
        },
        {
          enonce: '<strong>Cite les ions responsables de la dureté et explique le fonctionnement d\'un adoucisseur à résine échangeuse d\'ions.</strong>',
          points: 1,
          correction: [
            'La dureté vient des ions calcium $\\text{Ca}^{2+}$ et magnésium $\\text{Mg}^{2+}$.',
            'L\'eau traverse des billes de résine chargées d\'ions sodium $\\text{Na}^{+}$. La résine retient les ions calcium et magnésium et libère des ions sodium à la place. L\'eau qui sort est adoucie.',
            'Quand la résine est saturée, on la régénère avec de l\'eau très salée.'
          ]
        },
        {
          enonce: '<strong>Montre que la concentration totale en ions responsables de la dureté est d\'environ $2{,}4 \\times 10^{-3}$ mol/L.</strong>',
          documents: [4],
          points: 1,
          correction: [
            'Ions calcium :$$\\begin{aligned} [\\text{Ca}^{2+}] &= \\dfrac{82{,}2 \\times 10^{-3}}{40{,}1} \\\\[8pt] [\\text{Ca}^{2+}] &\\approx 2{,}05 \\times 10^{-3} \\ \\text{mol/L} \\end{aligned}$$',
            'Ions magnésium :$$\\begin{aligned} [\\text{Mg}^{2+}] &= \\dfrac{9{,}3 \\times 10^{-3}}{24{,}3} \\\\[8pt] [\\text{Mg}^{2+}] &\\approx 3{,}8 \\times 10^{-4} \\ \\text{mol/L} \\end{aligned}$$',
            'Concentration totale :$$\\begin{aligned} C &= 2{,}05 \\times 10^{-3} + 0{,}38 \\times 10^{-3} \\\\[8pt] C &= 2{,}43 \\times 10^{-3} \\ \\text{mol/L} \\end{aligned}$$On retrouve la valeur annoncée. Les ions nitrate et fluorure ne participent pas à la dureté.'
          ]
        },
        {
          enonce: '<strong>Calcule le titre hydrotimétrique de l\'eau de ville.</strong>',
          documents: [4],
          points: 0.5,
          correction: [
            'Titre hydrotimétrique :$$\\begin{aligned} TH &= 10^4 \\times 2{,}43 \\times 10^{-3} \\\\[8pt] TH &\\approx 24 \\ \\text{°f} \\end{aligned}$$L\'eau de ville a un TH d\'environ <strong>24 °f</strong>.'
          ]
        },
        {
          enonce: '<strong>Rédige un court rapport au client sur le choix de ne pas installer d\'adoucisseur.</strong>',
          documents: [4],
          points: 1.5,
          correction: [
            'Exemple de rapport :<br/><br/>« L\'eau de ville a un titre hydrotimétrique d\'environ 24 °f. Elle est classée moyennement dure.<br/><br/>À ce niveau, l\'eau dépose une fine couche de calcaire qui protège les tuyaux contre la corrosion. Une eau trop adoucie serait au contraire corrosive : elle favoriserait les fuites, la présence de métaux dans l\'eau et le développement de bactéries.<br/><br/>Le choix de ne pas installer d\'adoucisseur est donc justifié. Il évite aussi l\'achat de l\'appareil, le sel et l\'entretien.<br/><br/>La dureté reste proche de 25 °f, la limite de l\'eau dure. Je recommande de la contrôler régulièrement et de surveiller l\'entartrage des équipements d\'eau chaude. »'
          ]
        }
      ]
    },
    {
      titre: 'Énergie solaire et eau chaude sanitaire',
      intro: 'Le cahier des charges demande que les panneaux photovoltaïques produisent, sur une année, au moins autant d\'énergie que la production d\'eau chaude sanitaire en consomme.',
      questions: [
        {
          enonce: 'La production d\'eau chaude demande une puissance électrique moyenne de 7,1 kW, 8 heures par jour. Le bâtiment est occupé 5 jours par semaine, pendant 52 semaines.<br/><br/><strong>Calcule l\'énergie électrique annuelle nécessaire, en kWh.</strong>',
          points: 1,
          correction: [
            'Nombre de jours de fonctionnement : $5 \\times 52 = 260$ jours.',
            'Énergie annuelle :$$\\begin{aligned} E_{\\text{ECS}} &= P \\times t \\\\[8pt] E_{\\text{ECS}} &= 7{,}1 \\times 8 \\times 260 \\\\[8pt] E_{\\text{ECS}} &= 14\\,768 \\ \\text{kWh} \\end{aligned}$$La production d\'eau chaude consomme environ <strong>14 800 kWh</strong> par an.'
          ]
        },
        {
          enonce: 'L\'installation compte 50 panneaux de 1,9 m² chacun, avec un rendement moyen de 15 %. Le site reçoit en moyenne 3,6 kWh d\'énergie solaire par mètre carré et par jour.<br/><br/><strong>Calcule l\'énergie électrique produite en une année.</strong>',
          points: 1,
          correction: [
            'Surface totale : $50 \\times 1{,}9 = 95$ m².',
            'Énergie électrique produite :$$\\begin{aligned} E_{\\text{PV}} &= \\eta \\times S \\times 3{,}6 \\times 365 \\\\[8pt] E_{\\text{PV}} &= 0{,}15 \\times 95 \\times 3{,}6 \\times 365 \\\\[8pt] E_{\\text{PV}} &\\approx 18\\,725 \\ \\text{kWh} \\end{aligned}$$Les panneaux produisent environ <strong>18 700 kWh</strong> par an.'
          ]
        },
        {
          enonce: '<strong>Indique si le cahier des charges est respecté. Justifie par un calcul.</strong>',
          points: 1,
          correction: [
            'On compare la production au besoin :$$\\begin{aligned} \\dfrac{E_{\\text{PV}}}{E_{\\text{ECS}}} &= \\dfrac{18\\,725}{14\\,768} \\\\[8pt] \\dfrac{E_{\\text{PV}}}{E_{\\text{ECS}}} &\\approx 1{,}27 \\end{aligned}$$La production couvre 127 % du besoin annuel : le cahier des charges est <strong>respecté</strong>.'
          ]
        },
        {
          enonce: '<strong>Donne l\'inconvénient majeur de la production photovoltaïque et explique pourquoi le bâtiment devra quand même acheter de l\'électricité.</strong>',
          points: 1,
          correction: [
            'La production est <strong>intermittente</strong> : elle est nulle la nuit, faible par temps couvert et plus basse en hiver qu\'en été.',
            'Le bilan est positif sur l\'année, mais pas à chaque instant. Une partie de l\'énergie est produite le week-end, quand le bâtiment est fermé. L\'hiver, la production peut être inférieure au besoin.',
            'Sans stockage, le bâtiment devra donc acheter de l\'électricité à certains moments et injecter son surplus à d\'autres.'
          ]
        }
      ]
    },
    {
      titre: 'Bruit de la centrale de traitement d\'air',
      intro: 'La centrale de traitement d\'air comporte quatre ventilateurs identiques. On vérifie que le bruit ne gêne pas le voisinage. Tous les niveaux sont donnés à la même distance de la centrale.',
      questions: [
        {
          enonce: '<strong>Explique pourquoi on utilise des niveaux sonores pondérés A, et nomme l\'appareil qui mesure un niveau sonore.</strong>',
          points: 0.5,
          correction: [
            'L\'oreille humaine perçoit moins bien les sons graves et les sons très aigus que les sons moyens. La pondération A corrige chaque bande de fréquence pour obtenir un niveau proche du bruit perçu.',
            'L\'appareil de mesure est le <strong>sonomètre</strong>.'
          ]
        },
        {
          enonce: '<strong>Calcule les niveaux pondérés A d\'un ventilateur, pour chaque bande d\'octave.</strong>',
          documents: [5],
          points: 1,
          correction: [
            'On ajoute la pondération A au niveau de chaque bande :<table><thead><tr><th>Fréquence (Hz)</th><th>63</th><th>125</th><th>250</th><th>500</th><th>1 000</th><th>2 000</th><th>4 000</th><th>8 000</th></tr></thead><tbody><tr><td>Niveau (dB(A))</td><td>41</td><td>43</td><td>43</td><td>48</td><td>37</td><td>38</td><td>32</td><td>29</td></tr></tbody></table>'
          ]
        },
        {
          enonce: '<strong>Calcule le niveau global pondéré d\'un ventilateur.</strong>',
          documents: [5],
          points: 1,
          correction: [
            'On additionne les puissances de 10, puis on revient en décibels :$$\\begin{aligned} L &= 10 \\times \\log(10^{4{,}1} + 2 \\times 10^{4{,}3} \\\\[8pt] &\\quad + 10^{4{,}8} + 10^{3{,}7} + 10^{3{,}8} \\\\[8pt] &\\quad + 10^{3{,}2} + 10^{2{,}9}) \\end{aligned}$$$$\\begin{aligned} L &= 10 \\times \\log(1{,}29 \\times 10^5) \\\\[8pt] L &\\approx 51{,}1 \\ \\text{dB(A)} \\end{aligned}$$Un ventilateur produit un niveau d\'environ <strong>51,1 dB(A)</strong>. La bande de 500 Hz y contribue le plus.'
          ]
        },
        {
          enonce: 'Quand on double le nombre de sources identiques, le niveau sonore augmente de 3 dB(A).<br/><br/><strong>Calcule le niveau produit par les quatre ventilateurs en marche.</strong>',
          points: 0.5,
          correction: [
            'Passer de 1 à 4 ventilateurs revient à doubler deux fois :$$\\begin{aligned} L_4 &= 51{,}1 + 3 + 3 \\\\[8pt] L_4 &= 57{,}1 \\ \\text{dB(A)} \\end{aligned}$$Les quatre ventilateurs produisent environ <strong>57,1 dB(A)</strong>.'
          ]
        },
        {
          enonce: 'Le niveau résiduel est de 58 dB(A) le jour et de 55 dB(A) la nuit. La centrale fonctionne jour et nuit.<br/><br/><strong>Calcule l\'émergence le jour et la nuit, puis indique si les limites sont respectées.</strong>',
          documents: [5],
          points: 1.5,
          correction: [
            'Le niveau ambiant comprend le bruit de la centrale et le bruit résiduel : il faut d\'abord les composer.',
            'Le jour :$$\\begin{aligned} L_{\\text{jour}} &= 10 \\times \\log(10^{5{,}71} + 10^{5{,}8}) \\\\[8pt] L_{\\text{jour}} &\\approx 60{,}6 \\ \\text{dB(A)} \\\\[8pt] E_{\\text{jour}} &= 60{,}6 - 58 = 2{,}6 \\ \\text{dB(A)} \\end{aligned}$$L\'émergence est inférieure à 5 dB(A) : la limite est <strong>respectée le jour</strong>.',
            'La nuit :$$\\begin{aligned} L_{\\text{nuit}} &= 10 \\times \\log(10^{5{,}71} + 10^{5{,}5}) \\\\[8pt] L_{\\text{nuit}} &\\approx 59{,}2 \\ \\text{dB(A)} \\\\[8pt] E_{\\text{nuit}} &= 59{,}2 - 55 = 4{,}2 \\ \\text{dB(A)} \\end{aligned}$$L\'émergence est supérieure à 3 dB(A) : la limite <strong>n\'est pas respectée la nuit</strong>.',
            'Il faut réduire le bruit la nuit, par exemple en ralentissant les ventilateurs ou en ajoutant des pièges à son.',
            'L\'erreur tentante est de calculer 57,1 − 55 = 2,1 dB(A). On oublie alors que le bruit résiduel s\'ajoute à celui de la centrale.'
          ]
        }
      ]
    }
  ]
});
