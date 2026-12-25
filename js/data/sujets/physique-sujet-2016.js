/* =========================================================
   Spark Learning – data/sujets/physique-sujet-2016.js
   Sujet d'entraînement de physique-chimie : complexe cinématographique
   ========================================================= */

window.SUJETS.push({
  id: 'physique-sujet-2016',
  subject: 'physique',
  title: 'Complexe cinématographique',
  resume: 'Fluide caloporteur, cycle d\'une pompe à chaleur et adoucissement de l\'eau d\'un cinéma de quatre salles.',
  source: 'D\'après le sujet de BTS FED, session 2016',
  presentation: 'Un cinéma de quatre salles est construit dans le Tarn. Le chauffage et le rafraîchissement sont assurés par des pompes à chaleur réversibles air/eau (PAC).<br/><br/>Un fluide caloporteur circule entre les PAC et les émetteurs placés dans les murs, les plafonds et les sols. Chaque salle a son propre circuit.<br/><br/>Le bureau d\'études vérifie trois points : le <strong>réseau de distribution</strong>, le <strong>cycle de la PAC</strong> et la <strong>dureté de l\'eau de remplissage</strong>.',
  documents: [
    {
      titre: 'Document 1. Température de congélation de l\'eau glycolée',
      html: 'Mélange d\'eau et de monopropylène glycol (MPG). Les températures sont connues à ± 2 °C près.<table><thead><tr><th>MPG en volume (%)</th><th>Congélation (°C)</th></tr></thead><tbody><tr><td>25</td><td>−10</td></tr><tr><td>30</td><td>−13</td></tr><tr><td>35</td><td>−18</td></tr><tr><td>40</td><td>−22</td></tr><tr><td>45</td><td>−30</td></tr><tr><td>50</td><td>−34</td></tr></tbody></table>'
    },
    {
      titre: 'Document 2. Écoulement d\'un fluide dans un tuyau',
      html: 'Nombre de Reynolds :$$Re = \\dfrac{v \\times D}{\\nu}$$Loi de Poiseuille, valable en régime laminaire :$$q_v = \\dfrac{\\pi \\times r^4 \\times \\Delta p}{8 \\times \\eta}$$<table><thead><tr><th>Écoulement</th><th>Nombre de Reynolds</th></tr></thead><tbody><tr><td>Laminaire</td><td>inférieur à 2 000</td></tr><tr><td>Intermédiaire</td><td>de 2 000 à 3 000</td></tr><tr><td>Turbulent</td><td>supérieur à 3 000</td></tr></tbody></table>$v$ : vitesse (m/s)<br/>$D$ et $r$ : diamètre et rayon intérieurs du tuyau (m)<br/>$\\nu$ : viscosité cinématique (m²/s)<br/>$\\eta$ : viscosité dynamique (Pa·s)<br/>$q_v$ : débit volumique (m³/s)<br/>$\\Delta p$ : pertes de charge linéiques (Pa/m)'
    },
    {
      titre: 'Document 3. Cycle du fluide frigorigène',
      html: `Les six points du cycle sont repérés par des numéros, dans le désordre.
        <svg viewBox="0 0 360 300" role="img" aria-labelledby="sp16-ph-t sp16-ph-d">
          <title id="sp16-ph-t">Cycle frigorifique sur le diagramme enthalpique</title>
          <desc id="sp16-ph-d">Courbe de saturation du fluide et cycle fermé passant par six positions numérotées, entre les pressions 3 bar et 10 bar.</desc>
          <path class="axe" d="M46 30V256M66.3 30V256M86.5 30V256M106.8 30V256M127.1 30V256M147.3 30V256M167.6 30V256M187.9 30V256M208.1 30V256M228.4 30V256M248.7 30V256M268.9 30V256M289.2 30V256M309.5 30V256M329.7 30V256M350 30V256M46 256H350M46 216H350M46 192.5H350M46 163H350M46 123H350M46 82.9H350M46 59.5H350M46 30H350" opacity="0.3"/>
          <path class="axe" d="M46 24V256H350"/>
          <text class="texte-doux" x="86.5" y="273" font-size="13" text-anchor="middle">200</text>
          <text class="texte-doux" x="127.1" y="273" font-size="13" text-anchor="middle">240</text>
          <text class="texte-doux" x="167.6" y="273" font-size="13" text-anchor="middle">280</text>
          <text class="texte-doux" x="208.1" y="273" font-size="13" text-anchor="middle">320</text>
          <text class="texte-doux" x="248.7" y="273" font-size="13" text-anchor="middle">360</text>
          <text class="texte-doux" x="289.2" y="273" font-size="13" text-anchor="middle">400</text>
          <text class="texte-doux" x="329.7" y="273" font-size="13" text-anchor="middle">440</text>
          <text class="texte-doux" x="40" y="260.5" font-size="13" text-anchor="end">1</text>
          <text class="texte-doux" x="40" y="197" font-size="13" text-anchor="end">3</text>
          <text class="texte-doux" x="40" y="127.5" font-size="13" text-anchor="end">10</text>
          <text class="texte-doux" x="40" y="64" font-size="13" text-anchor="end">30</text>
          <text class="texte-doux" x="6" y="16" font-size="13">Pression (bar)</text>
          <text class="texte-doux" x="350" y="294" font-size="13" text-anchor="end">Enthalpie massique h (kJ/kg)</text>
          <path class="trait-doux" d="M51.5 256C55.1 249.3 66.9 226.5 73 216C79 205.4 81.7 201.4 87.5 192.5C93.4 183.7 99.2 174.6 108.3 163C117.4 151.4 129 136.3 142.3 123C155.5 109.6 174.4 93.5 187.9 82.9C201.4 72.4 214.6 65.2 223.3 59.5C232.1 53.9 234 51.7 240.6 49C247.1 46.3 256.4 44.6 262.9 43.5C269.3 42.3 276.4 42.3 279.1 42"/>
          <path class="trait-doux" d="M271.6 256C273.3 249.3 278.9 226.5 281.8 216C284.7 205.4 286.7 201.4 289.2 192.5C291.7 183.7 293.6 174.6 296.8 163C300 151.4 305 136.3 308.5 123C311.9 109.6 316.2 93.5 317.6 82.9C318.9 72.4 317.7 65.2 316.6 59.5C315.4 53.9 313.9 51.7 310.5 49C307.1 46.3 301.5 44.6 296.3 43.5C291.1 42.3 281.9 42.3 279.1 42"/>
          <path class="trait" d="M289.2 192.5L297.3 192.5L324.7 123L308.5 123L142.3 123L142.3 192.5L289.2 192.5"/>
          <circle class="point" cx="289.2" cy="192.5" r="4"/>
          <circle class="point" cx="297.3" cy="192.5" r="4"/>
          <circle class="point" cx="324.7" cy="123" r="4"/>
          <circle class="point" cx="308.5" cy="123" r="4"/>
          <circle class="point" cx="142.3" cy="123" r="4"/>
          <circle class="point" cx="142.3" cy="192.5" r="4"/>
          <text class="texte" x="138.3" y="114" font-size="13" text-anchor="end">1</text>
          <text class="texte" x="304.3" y="208.5" font-size="13">2</text>
          <text class="texte" x="135.3" y="208.5" font-size="13" text-anchor="end">3</text>
          <text class="texte" x="329.7" y="115" font-size="13">4</text>
          <text class="texte" x="276.2" y="208.5" font-size="13" text-anchor="end">5</text>
          <text class="texte" x="302.5" y="115" font-size="13" text-anchor="end">6</text>
        </svg>`
    },
    {
      titre: 'Document 4. États du fluide frigorigène',
      html: 'Valeurs relevées sur le diagramme du fluide, à quelques kJ/kg près.<table><thead><tr><th>État</th><th>P (bar)</th><th>T (°C)</th><th>h (kJ/kg)</th><th>s (kJ/(kg·K))</th></tr></thead><tbody><tr><td>Liquide saturé</td><td>3,0</td><td>0</td><td>200</td><td>1,00</td></tr><tr><td>Vapeur saturée</td><td>3,0</td><td>0</td><td>400</td><td>1,72</td></tr><tr><td>Vapeur surchauffée</td><td>3,0</td><td>10</td><td>408</td><td>1,75</td></tr><tr><td>Liquide saturé</td><td>10,0</td><td>40</td><td>255</td><td>1,19</td></tr><tr><td>Vapeur saturée</td><td>10,0</td><td>40</td><td>419</td><td>1,71</td></tr><tr><td>Vapeur surchauffée</td><td>10,0</td><td>50</td><td>435</td><td>1,75</td></tr></tbody></table>'
    },
    {
      titre: 'Document 5. Titre hydrotimétrique de l\'eau',
      html: 'Le titre hydrotimétrique $TH$, ou dureté, s\'exprime en degrés français (°f) :$$TH = \\left([\\text{Ca}^{2+}] + [\\text{Mg}^{2+}]\\right) \\times 10^4$$Les concentrations sont en mol/L.<table><thead><tr><th>TH (°f)</th><th>Eau</th></tr></thead><tbody><tr><td>0 à 7</td><td>très douce</td></tr><tr><td>7 à 15</td><td>douce</td></tr><tr><td>15 à 30</td><td>plutôt dure</td></tr><tr><td>30 à 40</td><td>dure</td></tr><tr><td>plus de 40</td><td>très dure</td></tr></tbody></table>'
    }
  ],
  parties: [
    {
      titre: 'Réseau de chauffage et de rafraîchissement',
      intro: 'Le fluide caloporteur est un mélange d\'eau et de monopropylène glycol. Il ne doit pas geler, ne doit pas faire de bruit dans les tuyaux et doit circuler avec peu de pertes de charge.',
      questions: [
        {
          enonce: 'En hiver, la température extérieure peut descendre à −15 °C. Le cahier des charges demande une marge de sécurité de 30 % sur cette valeur.<br/><br/><strong>Montre qu\'un mélange à 40 % de MPG en volume convient, en tenant compte de l\'incertitude sur la température de congélation.</strong>',
          documents: [0],
          points: 1.5,
          correction: [
            'Température à garantir avec la marge de 30 % :$$\\begin{aligned} \\theta_{\\text{min}} &= -15 \\times 1{,}30 \\\\[8pt] \\theta_{\\text{min}} &= -19{,}5\\ \\text{°C} \\end{aligned}$$',
            'Avec 40 % de MPG, la congélation a lieu à −22 °C, à ± 2 °C près. Dans le cas le plus défavorable :$$\\begin{aligned} \\theta_{\\text{cong}} &= -22 + 2 \\\\[8pt] \\theta_{\\text{cong}} &= -20\\ \\text{°C} \\end{aligned}$$',
            'Même dans ce cas, −20 °C est plus bas que −19,5 °C : le mélange à 40 % reste liquide et <strong>convient</strong>.<br/><br/>Avec 35 %, la congélation aurait lieu à −18 °C : ce ne serait pas suffisant.'
          ]
        },
        {
          enonce: 'Le débit massique du fluide caloporteur dans le circuit de la salle 1 est de 7,75 kg/min. Sa masse volumique est $\\rho = 1{,}04 \\times 10^3$ kg/m³.<br/><br/><strong>Calcule son débit volumique, en m³/s.</strong>',
          points: 1.5,
          correction: [
            'Débit massique en kg/s :$$\\begin{aligned} q_m &= \\dfrac{7{,}75}{60} \\\\[8pt] q_m &= 0{,}129\\ \\text{kg/s} \\end{aligned}$$',
            'Débit volumique :$$\\begin{aligned} q_v &= \\dfrac{q_m}{\\rho} \\\\[8pt] q_v &= \\dfrac{0{,}129}{1{,}04 \\times 10^3} \\\\[8pt] q_v &= 1{,}24 \\times 10^{-4}\\ \\text{m}^3\\text{/s} \\end{aligned}$$',
            'Le débit volumique est de $1{,}24 \\times 10^{-4}$ m³/s, soit environ 7,5 L/min.'
          ]
        },
        {
          enonce: 'Pour éviter les bruits d\'écoulement, la vitesse du fluide ne doit pas dépasser 0,25 m/s. Les tuyaux du circuit ont un diamètre intérieur de 2,80 cm et le débit volumique est de $1{,}24 \\times 10^{-4}$ m³/s.<br/><br/><strong>Calcule la vitesse du fluide, puis conclus sur le risque de bruit.</strong>',
          points: 1.5,
          correction: [
            'Section intérieure du tuyau :$$\\begin{aligned} S &= \\dfrac{\\pi \\times D^2}{4} \\\\[8pt] S &= \\dfrac{\\pi \\times (2{,}80 \\times 10^{-2})^2}{4} \\\\[8pt] S &= 6{,}16 \\times 10^{-4}\\ \\text{m}^2 \\end{aligned}$$',
            'Vitesse du fluide :$$\\begin{aligned} v &= \\dfrac{q_v}{S} \\\\[8pt] v &= \\dfrac{1{,}24 \\times 10^{-4}}{6{,}16 \\times 10^{-4}} \\\\[8pt] v &= 0{,}201\\ \\text{m/s} \\end{aligned}$$',
            'La vitesse, environ 0,20 m/s, est inférieure à 0,25 m/s : le réseau évite les nuisances sonores.'
          ]
        },
        {
          enonce: 'On retient une vitesse de 0,200 m/s dans un tuyau de 2,80 cm de diamètre intérieur. La viscosité cinématique du fluide est $\\nu = 2{,}90 \\times 10^{-6}$ m²/s.<br/><br/><strong>Vérifie que l\'écoulement est laminaire.</strong>',
          documents: [1],
          points: 1.5,
          correction: [
            'Nombre de Reynolds :$$\\begin{aligned} Re &= \\dfrac{v \\times D}{\\nu} \\\\[8pt] Re &= \\dfrac{0{,}200 \\times 2{,}80 \\times 10^{-2}}{2{,}90 \\times 10^{-6}} \\\\[8pt] Re &= 1{,}93 \\times 10^3 \\end{aligned}$$',
            '$Re$ est inférieur à 2 000 : l\'écoulement est <strong>laminaire</strong>. La loi de Poiseuille peut donc être utilisée.'
          ]
        },
        {
          enonce: 'Les pertes de charge linéiques doivent rester inférieures à 50 Pa/m. La viscosité dynamique du fluide est $\\eta = 3{,}00 \\times 10^{-3}$ Pa·s et le débit volumique $q_v = 1{,}24 \\times 10^{-4}$ m³/s. Le diamètre intérieur est toujours de 2,80 cm.<br/><br/><strong>Calcule les pertes de charge linéiques avec la loi de Poiseuille, puis conclus.</strong>',
          documents: [1],
          points: 2,
          correction: [
            'On isole les pertes de charge dans la loi de Poiseuille :$$\\begin{aligned} \\Delta p &= \\dfrac{8 \\times \\eta \\times q_v}{\\pi \\times r^4} \\end{aligned}$$',
            'Le rayon est la moitié du diamètre : $r = 1{,}40 \\times 10^{-2}$ m.$$\\begin{aligned} \\Delta p &= \\dfrac{8 \\times 3{,}00 \\times 10^{-3} \\times 1{,}24 \\times 10^{-4}}{\\pi \\times (1{,}40 \\times 10^{-2})^4} \\\\[8pt] \\Delta p &= 24{,}7\\ \\text{Pa/m} \\end{aligned}$$',
            'Les pertes de charge, 24,7 Pa/m, sont inférieures à 50 Pa/m : la contrainte est respectée.'
          ]
        }
      ]
    },
    {
      titre: 'Cycle de la pompe à chaleur',
      intro: 'On étudie la PAC pendant la production d\'eau glacée. Le fluide frigorigène décrit le cycle idéal suivant :<br/><br/>• point A : vapeur saturée à 3,0 bar ;<br/>• de A à B : surchauffe à pression constante jusqu\'à 10 °C ;<br/>• de B à C : compression isentropique jusqu\'à 10,0 bar ;<br/>• de C à D : refroidissement à pression constante jusqu\'à la vapeur saturée ;<br/>• de D à E : condensation complète ;<br/>• de E à F : détente isenthalpique jusqu\'à 3,0 bar ;<br/>• de F à A : vaporisation complète.',
      questions: [
        {
          enonce: 'Sur le diagramme, les points du cycle sont numérotés de 1 à 6, dans le désordre.<br/><br/><strong>Associe chaque lettre, de A à F, à un numéro.</strong>',
          documents: [2],
          points: 1.5,
          correction: [
            'On part de la vapeur saturée à basse pression, sur la branche droite de la courbe de saturation, puis on suit la description du cycle.',
            '<table><thead><tr><th>Point</th><th>Numéro</th><th>Repère</th></tr></thead><tbody><tr><td>A</td><td>5</td><td>vapeur saturée à 3 bar</td></tr><tr><td>B</td><td>2</td><td>vapeur surchauffée à 3 bar</td></tr><tr><td>C</td><td>4</td><td>fin de la compression, à 10 bar</td></tr><tr><td>D</td><td>6</td><td>vapeur saturée à 10 bar</td></tr><tr><td>E</td><td>1</td><td>liquide saturé à 10 bar</td></tr><tr><td>F</td><td>3</td><td>mélange liquide et vapeur à 3 bar</td></tr></tbody></table>'
          ]
        },
        {
          enonce: '<strong>Indique dans quel sens le cycle est parcouru, puis précise s\'il est moteur ou récepteur.</strong>',
          documents: [2],
          points: 1,
          correction: [
            'Dans l\'ordre A, B, C, D, E, F, le cycle est parcouru dans le sens <strong>inverse des aiguilles d\'une montre</strong>.',
            'Le cycle est donc <strong>récepteur</strong> : le fluide reçoit du travail de la part du compresseur. C\'est le cas de toutes les machines frigorifiques et des pompes à chaleur.'
          ]
        },
        {
          enonce: '<strong>Donne la pression, la température et l\'enthalpie massique du fluide aux points A, B, C, D, E et F.</strong><br/><br/>Aide : l\'entropie massique $s$ est la même au début et à la fin d\'une compression isentropique.',
          documents: [2, 3],
          points: 2,
          correction: [
            'Pour C, on cherche l\'état à 10,0 bar qui a la même entropie que B, 1,75 kJ/(kg·K). C\'est la vapeur surchauffée à 50 °C.',
            'Pour F, la détente est isenthalpique : $h_F = h_E = 255$ kJ/kg. Le fluide est un mélange de liquide et de vapeur à 3,0 bar, donc à la température de saturation, environ 0 °C.',
            '<table><thead><tr><th>Point</th><th>P (bar)</th><th>T (°C)</th><th>h (kJ/kg)</th></tr></thead><tbody><tr><td>A</td><td>3,0</td><td>0</td><td>400</td></tr><tr><td>B</td><td>3,0</td><td>10</td><td>408</td></tr><tr><td>C</td><td>10,0</td><td>50</td><td>435</td></tr><tr><td>D</td><td>10,0</td><td>40</td><td>419</td></tr><tr><td>E</td><td>10,0</td><td>40</td><td>255</td></tr><tr><td>F</td><td>3,0</td><td>0</td><td>255</td></tr></tbody></table>'
          ]
        },
        {
          enonce: 'La compression entre B et C est isentropique : le fluide n\'échange pas de chaleur. On prend $h_B = 408$ kJ/kg et $h_C = 435$ kJ/kg.<br/><br/><strong>Calcule le travail massique reçu par le fluide dans le compresseur.</strong>',
          points: 1,
          correction: [
            'Sans échange de chaleur, le travail reçu est égal à la variation d\'enthalpie massique :$$\\begin{aligned} w_{BC} &= h_C - h_B \\\\[8pt] w_{BC} &= 435 - 408 \\\\[8pt] w_{BC} &= 27\\ \\text{kJ/kg} \\end{aligned}$$',
            'Chaque kilogramme de fluide reçoit 27 kJ de travail.'
          ]
        },
        {
          enonce: 'En production d\'eau glacée, le coefficient de performance (COP) théorique est le rapport de la chaleur massique $q_{FB}$, reçue par le fluide entre F et B, au travail massique $w_{BC}$. On prend $h_F = 255$ kJ/kg, $h_B = 408$ kJ/kg et $w_{BC} = 27$ kJ/kg.<br/><br/><strong>Calcule ce COP théorique.</strong>',
          points: 1.5,
          correction: [
            'Chaleur massique reçue à pression constante entre F et B :$$\\begin{aligned} q_{FB} &= h_B - h_F \\\\[8pt] q_{FB} &= 408 - 255 \\\\[8pt] q_{FB} &= 153\\ \\text{kJ/kg} \\end{aligned}$$',
            'COP théorique :$$\\begin{aligned} COP &= \\dfrac{q_{FB}}{w_{BC}} \\\\[8pt] COP &= \\dfrac{153}{27} \\\\[8pt] COP &= 5{,}7 \\end{aligned}$$',
            'Pour 1 kJ de travail reçu, le fluide prélève 5,7 kJ à l\'eau à refroidir.'
          ]
        },
        {
          enonce: 'Le fabricant annonce un COP de 3,0 pour cette machine, alors que le cycle idéal donne 5,7.<br/><br/><strong>Explique cette différence.</strong>',
          points: 1,
          correction: [
            'Le calcul repose sur un cycle idéal : compression réversible et sans échange de chaleur, aucune perte de charge dans les tuyauteries et les échangeurs.',
            'Dans la machine réelle, la compression n\'est pas isentropique et demande plus de travail. S\'y ajoutent les pertes du moteur électrique et la consommation des auxiliaires, comme les ventilateurs.',
            'Pour le même froid produit, l\'énergie consommée est donc plus grande : le COP réel est plus faible que le COP théorique.'
          ]
        }
      ]
    },
    {
      titre: 'Adoucissement de l\'eau de remplissage',
      intro: 'Le dossier technique prévoit un adoucisseur à résine pour l\'eau de remplissage des réseaux. À sa sortie, une vanne de mélange ramène la dureté à 7 °f environ.',
      questions: [
        {
          enonce: 'L\'analyse de l\'eau de ville donne 60,3 mg/L d\'ions calcium $\\text{Ca}^{2+}$ et 36,6 mg/L d\'ions magnésium $\\text{Mg}^{2+}$. Les masses molaires sont $M(\\text{Ca}) = 40{,}1$ g/mol et $M(\\text{Mg}) = 24{,}3$ g/mol.<br/><br/><strong>Calcule le titre hydrotimétrique de cette eau, en °f.</strong>',
          documents: [4],
          points: 1.5,
          correction: [
            'Concentrations molaires :$$\\begin{aligned} [\\text{Ca}^{2+}] &= \\dfrac{60{,}3 \\times 10^{-3}}{40{,}1} \\\\[8pt] [\\text{Ca}^{2+}] &= 1{,}50 \\times 10^{-3}\\ \\text{mol/L} \\\\[8pt] [\\text{Mg}^{2+}] &= \\dfrac{36{,}6 \\times 10^{-3}}{24{,}3} \\\\[8pt] [\\text{Mg}^{2+}] &= 1{,}51 \\times 10^{-3}\\ \\text{mol/L} \\end{aligned}$$',
            'Titre hydrotimétrique :$$\\begin{aligned} TH &= (1{,}50 + 1{,}51) \\times 10^{-3} \\times 10^4 \\\\[8pt] TH &= 30{,}1\\ \\text{°f} \\end{aligned}$$',
            'Le titre hydrotimétrique de l\'eau de ville est d\'environ 30 °f.'
          ]
        },
        {
          enonce: '<strong>Conclus sur la nécessité d\'installer un adoucisseur.</strong> L\'eau de ville a une dureté de 30,1 °f et le dossier technique demande environ 7 °f.',
          documents: [4],
          points: 0.5,
          correction: [
            'Avec 30,1 °f, l\'eau est classée <strong>dure</strong> et dépasse largement les 7 °f demandés. Elle déposerait du tartre dans les réseaux et les échangeurs : l\'adoucisseur est <strong>nécessaire</strong>.'
          ]
        },
        {
          enonce: '<strong>Décris le fonctionnement d\'une résine échangeuse d\'ions.</strong>',
          points: 1,
          correction: [
            'La résine est faite de billes de polymère insolubles qui portent des ions sodium $\\text{Na}^+$.',
            'Quand l\'eau la traverse, la résine retient les ions $\\text{Ca}^{2+}$ et $\\text{Mg}^{2+}$ et libère des ions $\\text{Na}^+$ à leur place : deux ions $\\text{Na}^+$ pour chaque ion retenu, ce qui conserve la charge électrique.',
            'Quand elle est saturée, la résine est régénérée avec une solution concentrée de chlorure de sodium.'
          ]
        },
        {
          enonce: 'À la sortie de l\'installation, la dureté de l\'eau est réglée à 7 °f.<br/><br/><strong>Calcule la concentration totale $c_T$ en ions calcium et magnésium de cette eau.</strong>',
          documents: [4],
          points: 1,
          correction: [
            'On isole la concentration totale dans la définition du titre :$$\\begin{aligned} c_T &= \\dfrac{TH}{10^4} \\\\[8pt] c_T &= \\dfrac{7}{10^4} \\\\[8pt] c_T &= 7 \\times 10^{-4}\\ \\text{mol/L} \\end{aligned}$$',
            'L\'eau doit contenir au total $7 \\times 10^{-4}$ mol/L d\'ions calcium et magnésium.'
          ]
        }
      ]
    }
  ]
});
