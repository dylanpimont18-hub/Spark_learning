/* =========================================================
   Spark Learning – data/sujets/physique-sujet-2024.js
   Sujet d'entraînement de physique-chimie : musée des Beaux-Arts
   ========================================================= */

window.SUJETS.push({
  id: 'physique-sujet-2024',
  subject: 'physique',
  title: 'Musée des beaux-arts',
  resume: 'Isolation, combustion, circuit d\'eau glycolée et dureté de l\'eau dans un musée rénové.',
  source: 'D\'après le sujet de BTS FED, session 2024',
  mention: 'Pas de corrigé officiel. Correction proposée par ton enseignant.',
  presentation: 'Le musée des Beaux-Arts de Dijon a été rénové en plusieurs tranches. Les travaux portent sur l\'isolation, le chauffage par radiateurs et par plancher chauffant, et la climatisation des salles d\'exposition.<br/><br/>Tu étudies quatre points : les <strong>déperditions</strong> du bâtiment, l\'air nécessaire à la <strong>chaudière au gaz</strong>, l\'écoulement dans le <strong>circuit d\'eau glycolée</strong> et la <strong>dureté de l\'eau</strong> de remplissage.',
  documents: [
    {
      titre: 'Document 1. Déperditions du musée',
      html: 'Bilan pour l\'ensemble des bâtiments, dans les conditions de dimensionnement :<table><thead><tr><th>Poste</th><th>Déperditions (W)</th></tr></thead><tbody><tr><td>Parois</td><td>226 343</td></tr><tr><td>Ventilation</td><td>38 613</td></tr><tr><td>Centrales de traitement d\'air</td><td>32 238</td></tr><tr><td>Autres</td><td>36 086</td></tr></tbody></table>'
    },
    {
      titre: 'Document 2. Composition de cinq parois',
      html: 'Couches citées de l\'extérieur vers l\'intérieur.<table><thead><tr><th>Paroi</th><th>Composition</th><th>Surface (m²)</th></tr></thead><tbody><tr><td>1</td><td>Mur extérieur : pierre 0,80 m, isolant 0,15 m, plaque de plâtre 0,026 m</td><td>1 108</td></tr><tr><td>2</td><td>Mur extérieur : pierre 0,30 m, isolant 0,15 m, plaque de plâtre 0,026 m</td><td>66</td></tr><tr><td>3</td><td>Mur intérieur : pierre 0,30 m, isolant 0,15 m, plaque de plâtre 0,026 m</td><td>35</td></tr><tr><td>4</td><td>Toiture isolée</td><td>1 128</td></tr><tr><td>5</td><td>Mur extérieur : pierre nue 0,90 m</td><td>475</td></tr></tbody></table><table><thead><tr><th>Matériau</th><th>Conductivité thermique (W/(m·K))</th></tr></thead><tbody><tr><td>Pierre</td><td>1,400</td></tr><tr><td>Isolant</td><td>0,038</td></tr><tr><td>Plaque de plâtre</td><td>0,250</td></tr></tbody></table>'
    },
    {
      titre: 'Document 3. Résistance thermique',
      html: 'Pour une couche d\'épaisseur $e$ (m) et de conductivité $\\lambda$ (W/(m·K)) :$$R = \\dfrac{e}{\\lambda}$$La résistance d\'une paroi, en m²·K/W, est la somme des résistances de ses couches et des résistances superficielles.<br/><br/>Pour un mur extérieur : $R_{\\text{si}} = 0{,}130\\ \\text{m²·K/W}$ côté intérieur et $R_{\\text{se}} = 0{,}040\\ \\text{m²·K/W}$ côté extérieur.<br/><br/>Flux thermique perdu à travers une paroi, en watts :$$\\Phi = \\dfrac{S \\times \\Delta \\theta}{R}$$'
    },
    {
      titre: 'Document 4. Combustion du gaz naturel',
      html: 'On assimile le gaz naturel à du méthane :$$\\text{CH}_4 + 2\\,\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\,\\text{H}_2\\text{O}$$<table><thead><tr><th>Donnée</th><th>Valeur</th></tr></thead><tbody><tr><td>Pouvoir calorifique retenu pour le méthane</td><td>52 × 10⁶ J/kg</td></tr><tr><td>Masse molaire du méthane</td><td>16 g/mol</td></tr><tr><td>Volume molaire des gaz</td><td>24 L/mol</td></tr><tr><td>Part de dioxygène dans l\'air, en volume</td><td>20 %</td></tr></tbody></table>'
    },
    {
      titre: 'Document 5. Le monoxyde de carbone',
      html: 'Le monoxyde de carbone (CO) est un gaz incolore et inodore.<ul><li>Il est toxique par inhalation : il se fixe sur l\'hémoglobine du sang à la place du dioxygène.</li><li>Il peut nuire au fœtus.</li><li>Une exposition répétée ou prolongée provoque des effets graves sur les organes.</li><li>Il est extrêmement inflammable.</li></ul>En cas d\'intoxication : prévenir les secours, sortir la victime de la zone polluée sans mettre les sauveteurs en danger, et la mettre au repos en attendant une assistance respiratoire.'
    },
    {
      titre: 'Document 6. Protection contre le gel',
      html: `À Dijon, la température extérieure de base, corrigée selon l'altitude, est de −11 °C.<br/><br/>Le circuit extérieur contient un mélange d'eau et de monopropylène glycol :
        <svg viewBox="0 0 360 266" role="img" aria-labelledby="sp24-gel-t sp24-gel-d">
          <title id="sp24-gel-t">Température de cristallisation de l'eau glycolée</title>
          <desc id="sp24-gel-d">La température de cristallisation baisse quand la concentration en glycol augmente : 0 °C sans glycol, environ moins 5 °C à 20 %, moins 17 °C à 40 %.</desc>
          <path class="axe" opacity="0.3" d="M80.0 40V240M110.0 40V240M140.0 40V240M170.0 40V240M200.0 40V240M230.0 40V240M260.0 40V240M290.0 40V240M320.0 40V240M350.0 40V240M50 240.0H350M50 206.7H350M50 173.3H350M50 140.0H350M50 106.7H350M50 73.3H350"/>
          <path class="axe" d="M50 240V40H354"/>
          <text class="texte-doux" x="50" y="32" font-size="13" text-anchor="middle">0</text>
          <text class="texte-doux" x="110" y="32" font-size="13" text-anchor="middle">10</text>
          <text class="texte-doux" x="170" y="32" font-size="13" text-anchor="middle">20</text>
          <text class="texte-doux" x="230" y="32" font-size="13" text-anchor="middle">30</text>
          <text class="texte-doux" x="290" y="32" font-size="13" text-anchor="middle">40</text>
          <text class="texte-doux" x="350" y="32" font-size="13" text-anchor="middle">50</text>
          <text class="texte-doux" x="44" y="244.5" font-size="13" text-anchor="end">−30</text>
          <text class="texte-doux" x="44" y="211.2" font-size="13" text-anchor="end">−25</text>
          <text class="texte-doux" x="44" y="177.8" font-size="13" text-anchor="end">−20</text>
          <text class="texte-doux" x="44" y="144.5" font-size="13" text-anchor="end">−15</text>
          <text class="texte-doux" x="44" y="111.2" font-size="13" text-anchor="end">−10</text>
          <text class="texte-doux" x="44" y="77.8" font-size="13" text-anchor="end">−5</text>
          <path class="froid" d="M50.0 40.0L56.0 40.7L62.0 41.5L68.0 42.5L74.0 43.6L80.0 44.8L86.0 46.0L92.0 47.4L98.0 48.9L104.0 50.4L110.0 52.0L116.0 53.7L122.0 55.6L128.0 57.7L134.0 59.9L140.0 62.3L146.0 64.8L152.0 67.4L158.0 70.2L164.0 73.1L170.0 76.0L176.0 79.2L182.0 82.7L188.0 86.5L194.0 90.5L200.0 94.6L206.0 98.7L212.0 102.7L218.0 106.7L224.0 110.4L230.0 114.1L236.0 117.8L242.0 121.4L248.0 125.1L254.0 128.9L260.0 132.8L266.0 137.0L272.0 141.3L278.0 145.9L284.0 150.7L290.0 155.8L296.0 161.2L302.0 167.0L308.0 173.3L314.0 180.5L320.0 188.5L326.0 197.3L332.0 206.7"/>
          <text class="texte-doux" x="350" y="14" font-size="13" text-anchor="end">Concentration en glycol (% en volume)</text>
          <text class="texte-doux" x="6" y="258" font-size="13">Température de cristallisation (°C)</text>
        </svg>`
    },
    {
      titre: 'Document 7. Schéma du circuit',
      html: `
        <svg viewBox="0 0 360 274" role="img" aria-labelledby="sp24-syn-t sp24-syn-d">
          <title id="sp24-syn-t">Schéma du groupe de production placé en terrasse et de ses deux circuits</title>
          <desc id="sp24-syn-d">Un groupe en terrasse alimente un circuit chaud à 55 et 45 °C, de débit 12,53 mètres cubes par heure, et un circuit primaire d'eau glycolée à 7 et 12 °C, de débit 56,81 mètres cubes par heure. Ce dernier aboutit à un ballon tampon, qui dessert un circuit secondaire de débit 47,59 mètres cubes par heure.</desc>
          <path class="trait-doux" d="M10 60H90V240H10Z"/>
          <path class="pointille" d="M104 24V268"/>
          <path class="chaud" d="M90 85H352M345 80L353 85L345 90"/>
          <path class="chaud" d="M352 125H90M120 120L112 125L120 130"/>
          <path class="froid" d="M90 185H232M206 180L214 185L206 190M272 185H352M345 180L353 185L345 190"/>
          <path class="froid" d="M352 225H272M232 225H90M120 220L112 225L120 230"/>
          <path class="trait-doux" d="M232 172Q252 158 272 172V238Q252 252 232 238Z"/>
          <circle class="point" cx="190" cy="125" r="9"/>
          <path class="trait" d="M195 118L181 125L195 132"/>
          <circle class="point" cx="190" cy="225" r="9"/>
          <path class="trait" d="M195 218L181 225L195 232"/>
          <circle class="point" cx="320" cy="225" r="9"/>
          <path class="trait" d="M325 218L311 225L325 232"/>
          <text class="texte" x="50" y="146" font-size="13" text-anchor="middle">Groupe de</text>
          <text class="texte" x="50" y="164" font-size="13" text-anchor="middle">production</text>
          <text class="texte-doux" x="50" y="18" font-size="13" text-anchor="middle">Terrasse</text>
          <text class="texte-doux" x="228" y="18" font-size="13" text-anchor="middle">Sous-station</text>
          <text class="texte" x="110" y="77" font-size="13">55 °C</text>
          <text class="texte" x="110" y="148" font-size="13">45 °C</text>
          <text class="texte-doux" x="352" y="77" font-size="13" text-anchor="end">vers le chauffage</text>
          <text class="accent" x="224" y="109" font-size="13" text-anchor="middle">12,53 m³/h</text>
          <text class="texte" x="110" y="177" font-size="13">7 °C</text>
          <text class="texte" x="110" y="248" font-size="13">12 °C</text>
          <text class="accent" x="164" y="209" font-size="13" text-anchor="middle">56,81 m³/h</text>
          <text class="accent" x="314" y="209" font-size="13" text-anchor="middle">47,59 m³/h</text>
          <text class="texte" x="252" y="158" font-size="13" text-anchor="middle">Ballon</text>
          <text class="texte-doux" x="352" y="264" font-size="13" text-anchor="end">vers les batteries froides</text>
        </svg><p>Circuit primaire d'eau glycolée : le circuit bleu, entre le groupe et le ballon. Son tube a un diamètre extérieur de 139,7 mm et une épaisseur de 4 mm.</p>`
    },
    {
      titre: 'Document 8. Nombre de Reynolds',
      html: '$$Re = \\dfrac{\\rho \\times v \\times D}{\\mu}$$$\\rho$ : masse volumique (kg/m³)<br/>$v$ : vitesse (m/s)<br/>$D$ : diamètre intérieur (m)<br/>$\\mu$ : viscosité dynamique (Pa·s)<table><thead><tr><th>Écoulement</th><th>Nombre de Reynolds</th></tr></thead><tbody><tr><td>Laminaire</td><td>inférieur à 2 000</td></tr><tr><td>Intermédiaire</td><td>de 2 000 à 3 000</td></tr><tr><td>Turbulent</td><td>supérieur à 3 000</td></tr></tbody></table>'
    },
    {
      titre: 'Document 9. Dureté de l\'eau',
      html: 'Titre hydrotimétrique, en degrés français (°f), avec des concentrations en mol/L :$$TH = \\left([\\text{Ca}^{2+}] + [\\text{Mg}^{2+}]\\right) \\times 10^4$$<table><thead><tr><th>TH (°f)</th><th>Eau</th></tr></thead><tbody><tr><td>0 à 7</td><td>très douce</td></tr><tr><td>7 à 15</td><td>douce</td></tr><tr><td>15 à 30</td><td>plutôt dure</td></tr><tr><td>30 à 40</td><td>dure</td></tr><tr><td>plus de 40</td><td>très dure</td></tr></tbody></table>Extrait de l\'analyse de l\'eau de ville :<table><thead><tr><th>Paramètre</th><th>Valeur</th></tr></thead><tbody><tr><td>pH</td><td>7,5</td></tr><tr><td>Calcium</td><td>112,55 mg/L</td></tr><tr><td>Magnésium</td><td>3,48 mg/L</td></tr><tr><td>Sodium</td><td>11,5 mg/L</td></tr><tr><td>Potassium</td><td>1,7 mg/L</td></tr><tr><td>Chlorures</td><td>18,9 mg/L</td></tr></tbody></table>Masses molaires : Ca : 40,1 g/mol ; Mg : 24,3 g/mol.'
    }
  ],
  parties: [
    {
      titre: 'Déperditions thermiques',
      intro: 'On veut justifier les choix d\'isolation faits pendant la rénovation.',
      questions: [
        {
          enonce: '<strong>Décris les trois modes de transfert thermique et donne un exemple pour chacun.</strong>',
          points: 1,
          correction: [
            '<strong>Conduction</strong> : la chaleur se propage de proche en proche dans la matière, sans déplacement de matière. Exemple : à travers un mur en pierre.',
            '<strong>Convection</strong> : la chaleur est transportée par un fluide en mouvement. Exemple : l\'air chaud qui monte au-dessus d\'un radiateur.',
            '<strong>Rayonnement</strong> : la chaleur est transportée par des ondes électromagnétiques, même dans le vide. Exemple : le Soleil qui chauffe une façade.'
          ]
        },
        {
          enonce: '<strong>Montre que les déperditions totales sont d\'environ 330 kW, puis calcule la part des parois. Commente.</strong>',
          documents: [0],
          points: 1,
          correction: [
            'Déperditions totales :$$\\begin{aligned} \\Phi_{\\text{tot}} &= 226\\,343 + 38\\,613 \\\\[8pt] &\\quad + 32\\,238 + 36\\,086 \\\\[8pt] \\Phi_{\\text{tot}} &= 333\\,280 \\ \\text{W} \\end{aligned}$$Soit environ 333 kW : on retrouve l\'ordre de grandeur annoncé.',
            'Part des parois :$$\\begin{aligned} p &= \\dfrac{226\\,343}{333\\,280} \\\\[8pt] p &\\approx 0{,}68 \\end{aligned}$$Les parois représentent environ <strong>68 %</strong> des déperditions, soit plus des deux tiers. Isoler les parois est donc la première action à mener.'
          ]
        },
        {
          enonce: '<strong>Calcule la résistance thermique de la paroi 1.</strong>',
          documents: [1, 2],
          points: 1.5,
          correction: [
            'Résistance de chaque couche :$$\\begin{aligned} R_{\\text{pierre}} &= \\dfrac{0{,}80}{1{,}400} \\approx 0{,}571 \\\\[8pt] R_{\\text{isolant}} &= \\dfrac{0{,}15}{0{,}038} \\approx 3{,}947 \\\\[8pt] R_{\\text{plaque}} &= \\dfrac{0{,}026}{0{,}250} = 0{,}104 \\end{aligned}$$',
            'On ajoute les deux résistances superficielles :$$\\begin{aligned} R_1 &= 0{,}130 + 0{,}571 + 3{,}947 \\\\[8pt] &\\quad + 0{,}104 + 0{,}040 \\\\[8pt] R_1 &\\approx 4{,}79 \\ \\text{m²·K/W} \\end{aligned}$$La paroi 1 a une résistance d\'environ <strong>4,79 m²·K/W</strong>. L\'isolant en apporte plus de 80 % à lui seul.'
          ]
        },
        {
          enonce: 'En moyenne pendant la saison froide, l\'écart de température entre l\'intérieur et l\'extérieur est de 15 K. Le bureau d\'études a commencé ce tableau :<table><thead><tr><th>Paroi</th><th>Résistance (m²·K/W)</th><th>Déperditions (W)</th></tr></thead><tbody><tr><td>1</td><td>4,79</td><td>?</td></tr><tr><td>2</td><td>4,44</td><td>223</td></tr><tr><td>3</td><td>non étudiée</td><td>0</td></tr><tr><td>4</td><td>5,23</td><td>3 235</td></tr><tr><td>5</td><td>0,813</td><td>?</td></tr></tbody></table><strong>Calcule les déperditions des parois 1 et 5, puis le total des cinq parois.</strong>',
          documents: [1, 2],
          points: 1.5,
          correction: [
            'Paroi 1 :$$\\begin{aligned} \\Phi_1 &= \\dfrac{1\\,108 \\times 15}{4{,}79} \\\\[8pt] \\Phi_1 &\\approx 3\\,470 \\ \\text{W} \\end{aligned}$$',
            'Paroi 5 :$$\\begin{aligned} \\Phi_5 &= \\dfrac{475 \\times 15}{0{,}813} \\\\[8pt] \\Phi_5 &\\approx 8\\,764 \\ \\text{W} \\end{aligned}$$',
            'Total :$$\\begin{aligned} \\Phi &= 3\\,470 + 223 + 0 \\\\[8pt] &\\quad + 3\\,235 + 8\\,764 \\\\[8pt] \\Phi &= 15\\,692 \\ \\text{W} \\end{aligned}$$Les cinq parois perdent environ <strong>15,7 kW</strong>.',
            'Ce total est bien plus faible que les 226 kW du document 1. Ces cinq parois ne forment pas toute l\'enveloppe, et 15 K est un écart moyen, plus petit que l\'écart de dimensionnement.'
          ]
        },
        {
          enonce: '<strong>Compare les déperditions des murs 1 et 5 par mètre carré, puis indique si le choix d\'isoler le mur 1 est judicieux.</strong>',
          documents: [1],
          points: 1,
          correction: [
            'Déperditions par mètre carré :$$\\begin{aligned} \\dfrac{\\Phi_1}{S_1} &= \\dfrac{3\\,470}{1\\,108} \\approx 3{,}1 \\ \\text{W/m²} \\\\[8pt] \\dfrac{\\Phi_5}{S_5} &= \\dfrac{8\\,764}{475} \\approx 18{,}5 \\ \\text{W/m²} \\end{aligned}$$',
            'À surface égale, le mur 5 en pierre nue perd environ <strong>six fois plus</strong> que le mur 1 isolé.',
            'L\'isolation du mur 1 est donc judicieuse. Le mur 5 reste le point faible : il cause plus de la moitié des déperditions des cinq parois, avec seulement 17 % de leur surface. L\'isoler serait utile, si la conservation du bâtiment ancien le permet.'
          ]
        },
        {
          enonce: 'On considère que les déperditions à travers le mur intérieur 3 sont nulles.<br/><br/><strong>Justifie malgré tout la présence d\'un isolant dans ce mur.</strong>',
          documents: [1],
          points: 0.5,
          correction: [
            'Les déperditions sont nulles si les deux locaux sont à la même température. Ce n\'est pas toujours le cas : une réserve ou un local technique peut être moins chauffé, ou une salle d\'exposition climatisée peut demander une température stable.',
            'L\'isolant limite alors les échanges entre les deux locaux. Selon sa nature, il peut aussi réduire la transmission du bruit.'
          ]
        }
      ]
    },
    {
      titre: 'Combustion du gaz naturel',
      intro: 'Une chaudière d\'une puissance maximale de 830 kW produit la chaleur. On cherche le débit d\'air à apporter à la chaufferie. On suppose que toute l\'énergie de la combustion est utilisée.',
      questions: [
        {
          enonce: 'La saison de chauffe dure 210 jours.<br/><br/><strong>Montre que l\'énergie maximale à produire pendant cette saison est d\'environ $1{,}5 \\times 10^{13}$ J.</strong>',
          points: 1,
          correction: [
            'Durée de la saison, en secondes :$$\\begin{aligned} t &= 210 \\times 24 \\times 3\\,600 \\\\[8pt] t &\\approx 1{,}81 \\times 10^7 \\ \\text{s} \\end{aligned}$$',
            'Énergie à puissance maximale :$$\\begin{aligned} E &= P \\times t \\\\[8pt] E &= 830 \\times 10^3 \\times 1{,}81 \\times 10^7 \\\\[8pt] E &\\approx 1{,}5 \\times 10^{13} \\ \\text{J} \\end{aligned}$$On retrouve la valeur annoncée.'
          ]
        },
        {
          enonce: '<strong>Calcule la masse de méthane à brûler pour produire $1{,}5 \\times 10^{13}$ J.</strong>',
          documents: [3],
          points: 1,
          correction: [
            'Chaque kilogramme de méthane libère $52 \\times 10^6$ J :$$\\begin{aligned} m &= \\dfrac{E}{PC} \\\\[8pt] m &= \\dfrac{1{,}5 \\times 10^{13}}{52 \\times 10^6} \\\\[8pt] m &\\approx 2{,}9 \\times 10^5 \\ \\text{kg} \\end{aligned}$$Il faut brûler environ <strong>290 tonnes</strong> de méthane.'
          ]
        },
        {
          enonce: '<strong>Calcule la quantité de matière de dioxygène nécessaire pour brûler cette masse de méthane.</strong>',
          documents: [3],
          points: 1.5,
          correction: [
            'Quantité de matière de méthane :$$\\begin{aligned} n_{\\text{CH}_4} &= \\dfrac{m}{M} \\\\[8pt] n_{\\text{CH}_4} &= \\dfrac{2{,}9 \\times 10^5 \\times 10^3}{16} \\\\[8pt] n_{\\text{CH}_4} &\\approx 1{,}8 \\times 10^7 \\ \\text{mol} \\end{aligned}$$',
            'D\'après l\'équation, 1 mole de méthane consomme 2 moles de dioxygène :$$\\begin{aligned} n_{\\text{O}_2} &= 2 \\times n_{\\text{CH}_4} \\\\[8pt] n_{\\text{O}_2} &\\approx 3{,}6 \\times 10^7 \\ \\text{mol} \\end{aligned}$$Il faut environ <strong>3,6 × 10⁷ mol</strong> de dioxygène pour la saison.'
          ]
        },
        {
          enonce: '<strong>Déduis-en le volume d\'air nécessaire pour une heure de fonctionnement à pleine puissance, en m³.</strong>',
          documents: [3],
          points: 1.5,
          correction: [
            'Volume de dioxygène pour la saison :$$\\begin{aligned} V_{\\text{O}_2} &= n_{\\text{O}_2} \\times V_{\\text{m}} \\\\[8pt] V_{\\text{O}_2} &= 3{,}6 \\times 10^7 \\times 24 \\\\[8pt] V_{\\text{O}_2} &\\approx 8{,}6 \\times 10^8 \\ \\text{L} \\end{aligned}$$Soit $8{,}6 \\times 10^5\\ \\text{m³}$.',
            'Volume d\'air pour la saison, avec 20 % de dioxygène :$$\\begin{aligned} V_{\\text{air}} &= \\dfrac{8{,}6 \\times 10^5}{0{,}20} \\\\[8pt] V_{\\text{air}} &= 4{,}3 \\times 10^6 \\ \\text{m³} \\end{aligned}$$',
            'La saison compte $210 \\times 24 = 5\\,040$ heures :$$\\begin{aligned} V_{1\\,\\text{h}} &= \\dfrac{4{,}3 \\times 10^6}{5\\,040} \\\\[8pt] V_{1\\,\\text{h}} &\\approx 850 \\ \\text{m³} \\end{aligned}$$La chaudière a besoin d\'environ <strong>850 à 860 m³</strong> d\'air par heure, selon les arrondis. C\'est un minimum : on prévoit toujours un excès d\'air.'
          ]
        },
        {
          enonce: 'Si l\'air manque, la combustion est incomplète et forme du monoxyde de carbone.<br/><br/><strong>Rédige une note de quelques lignes sur les risques d\'une ventilation insuffisante.</strong>',
          documents: [4],
          points: 1,
          correction: [
            'Exemple de note :<br/><br/>« Si la chaufferie manque d\'air, le gaz brûle mal et produit du monoxyde de carbone. Ce gaz est incolore et inodore : personne ne peut sentir sa présence.<br/><br/>Il est toxique par inhalation, car il prend la place du dioxygène dans le sang. Il peut provoquer une perte de connaissance, puis la mort. Il est aussi dangereux pour le fœtus, et inflammable.<br/><br/>Les entrées d\'air ne doivent jamais être bouchées. La combustion doit être contrôlée régulièrement. En cas de malaise, il faut sortir la victime sans se mettre en danger et prévenir les secours. »'
          ]
        }
      ]
    },
    {
      titre: 'Circuit d\'eau glycolée',
      intro: 'Un groupe de production placé en terrasse refroidit un mélange d\'eau et de glycol. On veut connaître le régime d\'écoulement dans ce circuit.',
      questions: [
        {
          enonce: '<strong>Justifie l\'emploi d\'un mélange à 30 % de glycol en volume.</strong>',
          documents: [5],
          points: 1,
          correction: [
            'Le groupe et une partie des tuyaux sont à l\'extérieur : le fluide peut geler en hiver.',
            'Sur la courbe, un mélange à 30 % commence à cristalliser vers <strong>−11 °C</strong>. C\'est la température extérieure de base de Dijon : le circuit est protégé jusqu\'à cette température, mais sans marge.',
            'Une concentration plus forte protégerait mieux, mais le fluide serait plus visqueux et transporterait moins bien la chaleur.'
          ]
        },
        {
          enonce: '<strong>Relève le débit du circuit primaire d\'eau glycolée, puis montre que le diamètre intérieur du tube est de 131,7 mm.</strong>',
          documents: [6],
          points: 1,
          correction: [
            'Sur le schéma, le débit du circuit primaire est de <strong>56,81 m³/h</strong>. Les 47,59 m³/h concernent le circuit situé après le ballon, et les 12,53 m³/h le circuit de chauffage.',
            'Le diamètre intérieur est le diamètre extérieur moins deux épaisseurs :$$\\begin{aligned} D &= 139{,}7 - 2 \\times 4 \\\\[8pt] D &= 131{,}7 \\ \\text{mm} \\end{aligned}$$'
          ]
        },
        {
          enonce: '<strong>Calcule la vitesse du fluide dans ce tube, en m/s.</strong>',
          documents: [6],
          points: 1,
          correction: [
            'Section du tube :$$\\begin{aligned} S &= \\dfrac{\\pi \\times 0{,}1317^2}{4} \\\\[8pt] S &\\approx 1{,}362 \\times 10^{-2} \\ \\text{m²} \\end{aligned}$$',
            'Vitesse :$$\\begin{aligned} v &= \\dfrac{q_v}{S} \\\\[8pt] v &= \\dfrac{56{,}81}{3\\,600 \\times 1{,}362 \\times 10^{-2}} \\\\[8pt] v &\\approx 1{,}16 \\ \\text{m/s} \\end{aligned}$$Le fluide circule à environ <strong>1,16 m/s</strong>.'
          ]
        },
        {
          enonce: 'Le mélange a une masse volumique de 1 040 kg/m³ et une viscosité dynamique de $7{,}4 \\times 10^{-3}$ Pa·s.<br/><br/><strong>Détermine le régime d\'écoulement dans ce tube.</strong>',
          documents: [7],
          points: 1,
          correction: [
            'Nombre de Reynolds :$$\\begin{aligned} Re &= \\dfrac{\\rho \\times v \\times D}{\\mu} \\\\[8pt] Re &= \\dfrac{1\\,040 \\times 1{,}16 \\times 0{,}1317}{7{,}4 \\times 10^{-3}} \\\\[8pt] Re &\\approx 2{,}1 \\times 10^4 \\end{aligned}$$Cette valeur est très supérieure à 3 000 : l\'écoulement est <strong>turbulent</strong>. C\'est favorable aux échanges de chaleur dans le groupe.'
          ]
        }
      ]
    },
    {
      titre: 'Dureté de l\'eau de chauffage',
      intro: 'Le circuit de chauffage doit être rempli avec une eau dont le TH est voisin de 8 °f. On analyse l\'eau de ville.',
      questions: [
        {
          enonce: '<strong>Calcule les concentrations molaires en ions calcium et en ions magnésium de l\'eau de ville.</strong>',
          documents: [8],
          points: 1,
          correction: [
            'On divise la concentration en masse, en g/L, par la masse molaire.',
            'Ions calcium :$$\\begin{aligned} [\\text{Ca}^{2+}] &= \\dfrac{112{,}55 \\times 10^{-3}}{40{,}1} \\\\[8pt] [\\text{Ca}^{2+}] &\\approx 2{,}81 \\times 10^{-3} \\ \\text{mol/L} \\end{aligned}$$',
            'Ions magnésium :$$\\begin{aligned} [\\text{Mg}^{2+}] &= \\dfrac{3{,}48 \\times 10^{-3}}{24{,}3} \\\\[8pt] [\\text{Mg}^{2+}] &\\approx 1{,}43 \\times 10^{-4} \\ \\text{mol/L} \\end{aligned}$$'
          ]
        },
        {
          enonce: '<strong>Montre que le TH de l\'eau de ville est proche de 29 °f, puis qualifie cette eau.</strong>',
          documents: [8],
          points: 1,
          correction: [
            'Titre hydrotimétrique :$$\\begin{aligned} TH &= (2{,}81 + 0{,}143) \\times 10^{-3} \\times 10^4 \\\\[8pt] TH &\\approx 29{,}5 \\ \\text{°f} \\end{aligned}$$La valeur est bien proche de 29 °f. L\'eau est <strong>plutôt dure</strong>, à la limite de l\'eau dure. Elle est trop dure pour un circuit prévu à 8 °f environ.'
          ]
        },
        {
          enonce: '<strong>Donne les raisons principales d\'utiliser de l\'eau adoucie dans le circuit de chauffage.</strong>',
          points: 0.5,
          correction: [
            'Une eau dure dépose du tartre sur les parties les plus chaudes. Ce tartre :<ul><li>isole les surfaces d\'échange et fait baisser le rendement ;</li><li>réduit le passage de l\'eau et augmente les pertes de charge ;</li><li>peut bloquer les vannes et provoquer des surchauffes locales dans la chaudière.</li></ul>'
          ]
        },
        {
          enonce: '<strong>Décris ce qui se passe dans une résine échangeuse de cations pendant l\'adoucissement, à la saturation et pendant la régénération.</strong>',
          points: 1,
          correction: [
            '<strong>Adoucissement</strong> : la résine porte des ions sodium. Quand l\'eau dure la traverse, elle retient les ions calcium et magnésium et libère des ions sodium : deux ions sodium pour un ion calcium ou magnésium.',
            '<strong>Saturation</strong> : presque tous les ions sodium de la résine ont été remplacés. La résine ne retient plus le calcium ni le magnésium : l\'eau ressort dure.',
            '<strong>Régénération</strong> : on fait passer de l\'eau très salée. Les ions sodium, très nombreux, reprennent leur place sur la résine. Les ions calcium et magnésium partent à l\'égout avec l\'eau de rinçage.'
          ]
        }
      ]
    }
  ]
});
