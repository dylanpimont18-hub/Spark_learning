/* =========================================================
   Spark Learning – data/sujets/physique-sujet-2017.js
   Sujet d'entraînement de physique-chimie : lycée polyvalent
   ========================================================= */

window.SUJETS.push({
  id: 'physique-sujet-2017',
  subject: 'physique',
  title: 'Lycée polyvalent',
  resume: 'Alimentation électrique, chaudière à condensation, chauffe-eau solaire et détartrage d\'un ballon.',
  source: 'D\'après le sujet de BTS FED, session 2017',
  mention: 'Certaines valeurs de la correction diffèrent du corrigé officiel : elles ont été recalculées.',
  presentation: 'Un lycée de 1 600 élèves a été construit dans l\'Hérault. L\'eau chaude est produite par une pompe à chaleur, avec une chaudière à condensation en appoint et en secours. Les logements de fonction ont un chauffe-eau solaire.<br/><br/>L\'étude porte sur l\'<strong>installation électrique</strong>, la <strong>chaudière à condensation</strong>, le <strong>chauffe-eau solaire</strong> et le <strong>nettoyage du ballon d\'eau chaude</strong>.',
  documents: [
    {
      titre: 'Document 1. Alimentation électrique',
      html: '<strong>Raccordement.</strong> Jusqu\'à 250 kVA de puissance souscrite, le client est raccordé au réseau public basse tension 230 V / 400 V. Au-delà, il est raccordé en haute tension, le plus souvent en 20 kV.<br/><br/><strong>Monophasé et triphasé.</strong> Une installation monophasée comprend une phase, un neutre et une terre. Une installation triphasée comprend trois phases, un neutre et une terre.<br/><br/><strong>Usage.</strong> Le triphasé alimente les moteurs triphasés. Il convient aux puissances supérieures à 18 kVA et aux grandes distances entre le point de livraison et les appareils.<br/><br/><strong>Répartition.</strong> En triphasé, la puissance souscrite est partagée également entre les trois phases. Le disjoncteur coupe l\'installation dès qu\'une seule phase dépasse sa part, même si les deux autres sont peu chargées.'
    },
    {
      titre: 'Document 2. Schéma de l\'installation',
      html: `L1, L2 et L3 sont les trois phases, N est le neutre.
        <svg viewBox="0 0 360 262" role="img" aria-labelledby="sp17-el-t sp17-el-d">
          <title id="sp17-el-t">Schéma simplifié de l'installation</title>
          <desc id="sp17-el-d">Trois conducteurs de phase L1, L2, L3 et un neutre N. Le groupe 1 est branché entre L2 et N, le groupe 2 entre L1 et L3 sur l'appareil T1, le groupe 3 entre L3 et N sur l'appareil T2.</desc>
          <text class="texte" x="8" y="44.5" font-size="13">L1</text>
          <path class="trait" d="M34 40H350"/>
          <text class="texte" x="8" y="62.5" font-size="13">L2</text>
          <path class="trait" d="M34 58H350"/>
          <text class="texte" x="8" y="80.5" font-size="13">L3</text>
          <path class="trait" d="M34 76H350"/>
          <text class="texte" x="8" y="98.5" font-size="13">N</text>
          <path class="trait" d="M34 94H350"/>
          <text class="texte" x="82" y="20" font-size="13" text-anchor="middle">Groupe 1</text>
          <text class="texte" x="192" y="20" font-size="13" text-anchor="middle">Groupe 2</text>
          <text class="texte" x="302" y="20" font-size="13" text-anchor="middle">Groupe 3</text>
          <path class="trait-doux" d="M70 58V106M94 94V106"/>
          <path class="trait" d="M68 58a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/>
          <path class="trait" d="M92 94a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/>
          <path class="trait-doux" d="M70 106V118M66 114L74 122M74 114L66 122M61 122L70 140V154"/>
          <path class="trait-doux" d="M94 106V118M90 114L98 122M98 114L90 122M85 122L94 140V154"/>
          <path class="trait-doux" d="M180 40V106M204 76V106"/>
          <path class="trait" d="M178 40a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/>
          <path class="trait" d="M202 76a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/>
          <path class="trait-doux" d="M180 106V118M176 114L184 122M184 114L176 122M171 122L180 140V154"/>
          <path class="trait-doux" d="M204 106V118M200 114L208 122M208 114L200 122M195 122L204 140V154"/>
          <path class="trait-doux" d="M290 76V106M314 94V106"/>
          <path class="trait" d="M288 76a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/>
          <path class="trait" d="M312 94a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/>
          <path class="trait-doux" d="M290 106V118M286 114L294 122M294 114L286 122M281 122L290 140V154"/>
          <path class="trait-doux" d="M314 106V118M310 114L318 122M318 114L310 122M305 122L314 140V154"/>
          <path class="trait-doux" d="M52 154H112V196H52Z"/>
          <text class="texte" x="82" y="172" font-size="13" text-anchor="middle">Éclairage</text>
          <text class="texte" x="82" y="189" font-size="13" text-anchor="middle">et prise</text>
          <path class="trait-doux" d="M180 154V158H192V160M204 154V158H192"/>
          <path class="trait" d="M178 174a14 14 0 1 0 28 0a14 14 0 1 0 -28 0M178 192a14 14 0 1 0 28 0a14 14 0 1 0 -28 0"/>
          <text class="texte" x="214" y="187" font-size="13">T1</text>
          <path class="trait-doux" d="M192 206V210H180V222M192 210H204V222"/>
          <text class="texte" x="192" y="240" font-size="13" text-anchor="middle">24 V alternatif</text>
          <path class="trait-doux" d="M290 154V162M314 154V162"/>
          <path class="trait" d="M282 162H322V204H282ZM282 204L322 162"/>
          <text class="texte" x="293" y="178" font-size="13" text-anchor="middle">~</text>
          <text class="texte" x="311" y="200" font-size="13" text-anchor="middle">=</text>
          <text class="texte" x="330" y="187" font-size="13">T2</text>
          <path class="trait-doux" d="M290 204V222M314 204V222"/>
          <text class="texte" x="302" y="240" font-size="13" text-anchor="middle">24 V continu</text>
        </svg>`
    },
    {
      titre: 'Document 3. Plaque du moteur de la pompe',
      html: '<table><thead><tr><th>Grandeur</th><th>Valeur</th></tr></thead><tbody><tr><td>Alimentation</td><td>3 ~ 400 V</td></tr><tr><td>Puissance utile</td><td>0,37 kW</td></tr><tr><td>Intensité</td><td>0,96 A</td></tr><tr><td>Rendement</td><td>74 %</td></tr></tbody></table>'
    },
    {
      titre: 'Document 4. Produits de la combustion de 1 kg de méthane',
      html: '<table><thead><tr><th>Produit</th><th>Masse (kg)</th><th>Chaleur massique (kJ/(kg·K))</th></tr></thead><tbody><tr><td>Eau</td><td>2,25</td><td>vapeur : 2,01<br/>liquide : 4,20</td></tr><tr><td>Dioxyde de carbone</td><td>2,75</td><td>1,05</td></tr><tr><td>Diazote</td><td>13,2</td><td>1,05</td></tr></tbody></table>Chaleur latente de vaporisation de l\'eau : $L_v = 2{,}26 \\times 10^3$ kJ/kg'
    },
    {
      titre: 'Document 5. Point de gel de l\'eau glycolée',
      html: `
        <svg viewBox="0 0 360 284" role="img" aria-labelledby="sp17-gel-t sp17-gel-d">
          <title id="sp17-gel-t">Point de gel de l'eau glycolée</title>
          <desc id="sp17-gel-d">Courbe du point de gel en fonction de la proportion de monopropylène glycol : il descend de 0 °C pour l'eau pure à environ −58 °C pour 60 % de glycol.</desc>
          <path class="axe" d="M46 24V240M71 24V240M96 24V240M121 24V240M146 24V240M171 24V240M196 24V240M221 24V240M246 24V240M271 24V240M296 24V240M321 24V240M346 24V240M46 24H346M46 42H346M46 60H346M46 78H346M46 96H346M46 114H346M46 132H346M46 150H346M46 168H346M46 186H346M46 204H346M46 222H346M46 240H346" opacity="0.3"/>
          <path class="axe" d="M46 240V24H346"/>
          <text class="texte-doux" x="46" y="257" font-size="13" text-anchor="middle">0</text>
          <text class="texte-doux" x="96" y="257" font-size="13" text-anchor="middle">10</text>
          <text class="texte-doux" x="146" y="257" font-size="13" text-anchor="middle">20</text>
          <text class="texte-doux" x="196" y="257" font-size="13" text-anchor="middle">30</text>
          <text class="texte-doux" x="246" y="257" font-size="13" text-anchor="middle">40</text>
          <text class="texte-doux" x="296" y="257" font-size="13" text-anchor="middle">50</text>
          <text class="texte-doux" x="346" y="257" font-size="13" text-anchor="middle">60</text>
          <text class="texte-doux" x="40" y="28.5" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="40" y="64.5" font-size="13" text-anchor="end">−10</text>
          <text class="texte-doux" x="40" y="100.5" font-size="13" text-anchor="end">−20</text>
          <text class="texte-doux" x="40" y="136.5" font-size="13" text-anchor="end">−30</text>
          <text class="texte-doux" x="40" y="172.5" font-size="13" text-anchor="end">−40</text>
          <text class="texte-doux" x="40" y="208.5" font-size="13" text-anchor="end">−50</text>
          <text class="texte-doux" x="40" y="244.5" font-size="13" text-anchor="end">−60</text>
          <text class="texte-doux" x="6" y="13" font-size="13">Point de gel (°C)</text>
          <text class="texte-doux" x="346" y="277" font-size="13" text-anchor="end">Proportion de glycol (%)</text>
          <path class="trait" d="M46 24C50.2 25 62.7 27.7 71 29.8C79.3 31.9 87.7 34.3 96 36.6C104.3 38.9 112.7 41 121 43.4C129.3 45.9 137.7 48.6 146 51.4C154.3 54.1 162.7 56.8 171 60C179.3 63.2 187.7 66.8 196 70.8C204.3 74.8 212.7 79 221 83.8C229.3 88.6 237.7 94 246 99.6C254.3 105.2 262.7 110.7 271 117.6C279.3 124.5 287.7 132 296 141C304.3 150 314.3 162.3 321 171.6C327.7 180.9 331.8 186.6 336 196.8C340.2 207 344.3 226.8 346 232.8"/>
        </svg>`
    },
    {
      titre: 'Document 6. Dureté de l\'eau',
      html: '<table><thead><tr><th>Titre hydrotimétrique TH</th><th>Eau</th></tr></thead><tbody><tr><td>moins de 15 °f</td><td>douce</td></tr><tr><td>15 à 30 °f</td><td>dure</td></tr><tr><td>30 à 40 °f</td><td>très dure</td></tr><tr><td>plus de 40 °f</td><td>extrêmement dure</td></tr></tbody></table>'
    }
  ],
  parties: [
    {
      titre: 'Installation électrique',
      intro: 'La puissance apparente souscrite pour l\'ensemble du lycée est de 240 kVA. L\'armoire électrique de la chaufferie est alimentée par trois phases et un neutre.',
      questions: [
        {
          enonce: '<strong>Indique le type de réseau qui alimente le lycée.</strong>',
          documents: [0],
          points: 0.5,
          correction: [
            'La puissance souscrite, 240 kVA, est inférieure à 250 kVA : le lycée est raccordé au réseau public <strong>basse tension triphasé 230 V / 400 V</strong>.'
          ]
        },
        {
          enonce: '<strong>Donne la valeur de la tension composée de ce réseau, et explique ce qu\'elle représente.</strong>',
          documents: [0],
          points: 0.5,
          correction: [
            'La tension composée est la tension entre deux phases. Elle vaut <strong>400 V</strong>.',
            'La tension simple, entre une phase et le neutre, vaut 230 V. Les deux sont liées par $U = \\sqrt{3} \\times V$ : $\\sqrt{3} \\times 230 \\approx 400$ V.'
          ]
        },
        {
          enonce: '<strong>Cite deux avantages et un inconvénient d\'un abonnement en triphasé.</strong>',
          documents: [0],
          points: 1,
          correction: [
            '<strong>Avantages</strong> : il permet de fournir des puissances élevées, d\'alimenter des moteurs triphasés et de distribuer l\'électricité sur de grandes distances.',
            '<strong>Inconvénient</strong> : les appareils doivent être répartis équitablement entre les trois phases. Si une phase est trop chargée, le disjoncteur coupe, même quand les deux autres phases sont peu utilisées.'
          ]
        },
        {
          enonce: 'Observe entre quels conducteurs chaque groupe est branché.<br/><br/><strong>Donne la tension efficace d\'alimentation des groupes 1, 2 et 3.</strong>',
          documents: [1],
          points: 0.5,
          correction: [
            '<table><thead><tr><th>Groupe</th><th>Branchement</th><th>Tension</th></tr></thead><tbody><tr><td>1</td><td>une phase (L2) et le neutre</td><td>230 V</td></tr><tr><td>2</td><td>deux phases (L1 et L3)</td><td>400 V</td></tr><tr><td>3</td><td>une phase (L3) et le neutre</td><td>230 V</td></tr></tbody></table>',
            'Entre une phase et le neutre, on trouve la tension simple. Entre deux phases, on trouve la tension composée.'
          ]
        },
        {
          enonce: '<strong>Donne le nom et le rôle de l\'appareil T1, avec ses tensions efficaces d\'entrée et de sortie.</strong>',
          documents: [1],
          points: 0.5,
          correction: [
            'T1 est un <strong>transformateur</strong> abaisseur de tension. Il est branché entre deux phases.',
            'Il reçoit 400 V alternatif et délivre 24 V alternatif, une très basse tension adaptée aux circuits de commande.'
          ]
        },
        {
          enonce: '<strong>Donne le rôle de l\'appareil T2.</strong>',
          documents: [1],
          points: 0.5,
          correction: [
            'T2 est un <strong>redresseur</strong> : il convertit une tension alternative en tension continue.',
            'Ici, il reçoit 230 V alternatif et délivre 24 V continu, par exemple pour alimenter un automate.'
          ]
        },
        {
          enonce: 'Une pompe du réseau de chauffage est raccordée aux trois phases. La plaque de son moteur est reproduite ci-dessous.<br/><br/><strong>Indique le type de moteur, puis calcule la puissance électrique qu\'il absorbe.</strong>',
          documents: [2],
          points: 1,
          correction: [
            'La mention « 3 ~ » désigne un moteur à courant alternatif <strong>triphasé</strong>.',
            'Puissance électrique absorbée :$$\\begin{aligned} P_{\\text{élec}} &= \\dfrac{P_u}{\\eta} \\\\[8pt] P_{\\text{élec}} &= \\dfrac{0{,}37}{0{,}74} \\\\[8pt] P_{\\text{élec}} &= 0{,}50\\ \\text{kW} \\end{aligned}$$',
            'Le moteur absorbe 0,50 kW, soit 500 W, pour fournir 370 W à la pompe.'
          ]
        }
      ]
    },
    {
      titre: 'Chaudière à condensation',
      intro: 'La chaudière brûle du gaz naturel, assimilé à du méthane. À la sortie du corps de chauffe, les fumées sont à 170 °C. Un échangeur les refroidit jusqu\'à 45 °C et transmet leur chaleur au circuit de chauffage.<br/><br/>Le modèle est simplifié : la vapeur d\'eau se refroidit jusqu\'à 100 °C, se condense entièrement à 100 °C, puis l\'eau liquide se refroidit. L\'air de combustion est supposé juste suffisant. Tous les calculs sont faits pour <strong>1 kg de méthane brûlé</strong>.',
      questions: [
        {
          enonce: '<strong>Calcule l\'énergie $Q_1$ reçue par le circuit de chauffage grâce à la condensation de la vapeur d\'eau à 100 °C.</strong>',
          documents: [3],
          points: 1,
          correction: [
            'La condensation libère la chaleur latente :$$\\begin{aligned} Q_1 &= m_{\\text{eau}} \\times L_v \\\\[8pt] Q_1 &= 2{,}25 \\times 2{,}26 \\times 10^3 \\\\[8pt] Q_1 &= 5{,}09 \\times 10^3\\ \\text{kJ} \\end{aligned}$$',
            'La condensation de la vapeur fournit environ 5 090 kJ.'
          ]
        },
        {
          enonce: '<strong>Calcule l\'énergie $Q_2$ reçue grâce au refroidissement du diazote de 170 °C à 45 °C.</strong>',
          documents: [3],
          points: 1,
          correction: [
            'Énergie cédée par le diazote :$$\\begin{aligned} Q_2 &= m \\times c \\times (\\theta_1 - \\theta_2) \\\\[8pt] Q_2 &= 13{,}2 \\times 1{,}05 \\times (170 - 45) \\\\[8pt] Q_2 &= 1{,}73 \\times 10^3\\ \\text{kJ} \\end{aligned}$$',
            'Le refroidissement du diazote fournit environ 1 730 kJ.'
          ]
        },
        {
          enonce: '<strong>Calcule l\'énergie $Q_3$ reçue grâce au refroidissement de la vapeur d\'eau de 170 °C à 100 °C.</strong>',
          documents: [3],
          points: 1,
          correction: [
            'La masse à prendre est celle de l\'eau, 2,25 kg, avec la chaleur massique de la vapeur :$$\\begin{aligned} Q_3 &= m_{\\text{eau}} \\times c_{\\text{vap}} \\times (\\theta_1 - \\theta_2) \\\\[8pt] Q_3 &= 2{,}25 \\times 2{,}01 \\times (170 - 100) \\\\[8pt] Q_3 &= 317\\ \\text{kJ} \\end{aligned}$$',
            'Le refroidissement de la vapeur fournit environ 317 kJ.'
          ]
        },
        {
          enonce: '<strong>Calcule l\'énergie $Q_4$ reçue grâce au refroidissement de l\'eau liquide de 100 °C à 45 °C.</strong>',
          documents: [3],
          points: 1,
          correction: [
            'On utilise la chaleur massique de l\'eau liquide :$$\\begin{aligned} Q_4 &= m_{\\text{eau}} \\times c_{\\text{liq}} \\times (\\theta_1 - \\theta_2) \\\\[8pt] Q_4 &= 2{,}25 \\times 4{,}20 \\times (100 - 45) \\\\[8pt] Q_4 &= 520\\ \\text{kJ} \\end{aligned}$$',
            'Le refroidissement de l\'eau liquide fournit environ 520 kJ.'
          ]
        },
        {
          enonce: 'Le refroidissement du dioxyde de carbone fournit en plus $Q_5 = 361$ kJ. On prend $Q_1 = 5\\,090$ kJ, $Q_2 = 1\\,730$ kJ, $Q_3 = 317$ kJ et $Q_4 = 520$ kJ.<br/><br/><strong>Calcule la part de la condensation dans l\'énergie totale récupérée. Explique alors pourquoi cette chaudière est dite « à condensation ».</strong>',
          points: 1.5,
          correction: [
            'Énergie totale récupérée sur les fumées :$$\\begin{aligned} Q &= Q_1 + Q_2 + Q_3 + Q_4 + Q_5 \\\\[8pt] Q &= 5\\,090 + 1\\,730 + 317 + 520 + 361 \\\\[8pt] Q &= 8\\,018\\ \\text{kJ} \\end{aligned}$$',
            'Part de la condensation :$$\\begin{aligned} \\dfrac{Q_1}{Q} &= \\dfrac{5\\,090}{8\\,018} \\\\[8pt] \\dfrac{Q_1}{Q} &= 0{,}63 \\end{aligned}$$',
            'La condensation apporte environ 63 % de l\'énergie récupérée, plus que tous les refroidissements réunis. C\'est elle qui fait l\'intérêt de cette chaudière, d\'où son nom.'
          ]
        }
      ]
    },
    {
      titre: 'Chauffe-eau solaire des logements',
      intro: 'Le chauffe-eau solaire comprend 10 capteurs de 2,00 m² chacun. De l\'eau glycolée circule entre les capteurs et l\'échangeur d\'un ballon d\'eau chaude de 500 L.',
      questions: [
        {
          enonce: 'Sur le site, la température la plus basse est d\'environ −13 °C.<br/><br/><strong>Lis sur le graphique la proportion de monopropylène glycol qui protège l\'installation jusqu\'à cette température.</strong>',
          documents: [4],
          points: 0.5,
          correction: [
            'On part de −13 °C sur l\'axe vertical, on rejoint la courbe, puis on descend sur l\'axe horizontal : la proportion est d\'environ <strong>30 %</strong>.',
            'C\'est une valeur limite. Sur un chantier, on ajoute une marge de sécurité.'
          ]
        },
        {
          enonce: 'Chaque capteur contient 2,90 L et l\'ensemble de la tuyauterie contient 15 L.<br/><br/><strong>Calcule le volume d\'eau glycolée nécessaire pour remplir le circuit.</strong>',
          points: 1,
          correction: [
            'Volume du circuit :$$\\begin{aligned} V &= 10 \\times 2{,}90 + 15 \\\\[8pt] V &= 44\\ \\text{L} \\end{aligned}$$',
            'Il faut préparer 44 L d\'eau glycolée à 30 %.'
          ]
        },
        {
          enonce: 'Le technicien a reçu 5 bidons de 10,0 L d\'un mélange à 60 % de glycol, au lieu de 30 %. Il doit préparer 44 L à 30 %. Les proportions sont prises en volume.<br/><br/><strong>Propose une procédure de remplissage et détermine le nombre de bidons à ouvrir.</strong>',
          points: 1.5,
          correction: [
            'Le volume de glycol pur est le même avant et après la dilution :$$\\begin{aligned} 0{,}60 \\times V_{\\text{bidon}} &= 0{,}30 \\times 44 \\\\[8pt] V_{\\text{bidon}} &= \\dfrac{0{,}30 \\times 44}{0{,}60} \\\\[8pt] V_{\\text{bidon}} &= 22\\ \\text{L} \\end{aligned}$$',
            'Volume d\'eau à ajouter :$$\\begin{aligned} V_{\\text{eau}} &= 44 - 22 \\\\[8pt] V_{\\text{eau}} &= 22\\ \\text{L} \\end{aligned}$$',
            'Le technicien mélange 22 L de produit à 60 % et 22 L d\'eau, homogénéise, puis remplit le circuit. Il ouvre <strong>3 bidons</strong> : deux entiers et 2 L du troisième.'
          ]
        },
        {
          enonce: 'L\'étude retient une énergie solaire moyenne de 1,80 kWh par m² et par jour. Le rendement des capteurs est de 70,0 %.<br/><br/><strong>Montre que l\'énergie $E$ fournie à l\'eau du ballon en une journée est de 90,7 MJ.</strong>',
          points: 1.5,
          correction: [
            'Surface totale des capteurs :$$\\begin{aligned} S &= 10 \\times 2{,}00 = 20{,}0\\ \\text{m}^2 \\end{aligned}$$',
            'Énergie fournie en une journée :$$\\begin{aligned} E &= 1{,}80 \\times 20{,}0 \\times 0{,}700 \\\\[8pt] E &= 25{,}2\\ \\text{kWh} \\end{aligned}$$',
            'Conversion, avec $1\\ \\text{kWh} = 3{,}6\\ \\text{MJ}$ :$$\\begin{aligned} E &= 25{,}2 \\times 3{,}6 \\\\[8pt] E &= 90{,}7\\ \\text{MJ} \\end{aligned}$$',
            'Les capteurs fournissent bien 90,7 MJ par jour à l\'eau du ballon.'
          ]
        },
        {
          enonce: 'Le ballon contient 500 L d\'eau. On donne la chaleur massique de l\'eau, 4,20 kJ/(kg·K), et sa masse volumique, 1 000 kg/m³. L\'énergie reçue en une journée est de 90,7 MJ.<br/><br/><strong>Calcule l\'élévation de température de l\'eau en une journée, si personne n\'utilise d\'eau chaude.</strong>',
          points: 1,
          correction: [
            'Masse d\'eau du ballon :$$\\begin{aligned} m &= \\rho \\times V \\\\[8pt] m &= 1\\,000 \\times 0{,}500 = 500\\ \\text{kg} \\end{aligned}$$',
            'Élévation de température :$$\\begin{aligned} \\Delta T &= \\dfrac{E}{m \\times c} \\\\[8pt] \\Delta T &= \\dfrac{90{,}7 \\times 10^6}{500 \\times 4{,}20 \\times 10^3} \\\\[8pt] \\Delta T &= 43{,}2\\ \\text{K} \\end{aligned}$$',
            'L\'eau du ballon gagne environ 43 °C dans la journée.'
          ]
        },
        {
          enonce: 'Pendant une période de fort ensoleillement, les logements restent vides plusieurs jours. L\'eau du ballon n\'est pas utilisée.<br/><br/><strong>Indique le risque pour l\'installation.</strong>',
          points: 0.5,
          correction: [
            'La température monte chaque jour, sans évacuation de chaleur : l\'installation est en <strong>surchauffe</strong>.',
            'L\'eau glycolée se dilate et peut entrer en ébullition. La pression augmente, ce qui peut détériorer le circuit primaire si les organes de sécurité (soupape, vase d\'expansion) ne suffisent pas.'
          ]
        }
      ]
    },
    {
      titre: 'Nettoyage du ballon d\'eau chaude',
      intro: 'Après trois ans de fonctionnement, l\'eau chaude fournie par le ballon, en acier inoxydable, est nettement moins chaude qu\'au début. Le titre hydrotimétrique de l\'eau de ville dépasse 40 °f.',
      questions: [
        {
          enonce: '<strong>Propose une explication à cette baisse de température.</strong>',
          documents: [5],
          points: 1,
          correction: [
            'Avec plus de 40 °f, l\'eau est extrêmement dure : elle contient beaucoup d\'ions calcium et magnésium.',
            'En chauffant, elle a déposé du <strong>calcaire</strong> sur l\'échangeur du ballon. Cette couche isole l\'échangeur : la chaleur passe moins bien vers l\'eau, qui est donc moins chaude.'
          ]
        },
        {
          enonce: 'Le technicien envisage de dissoudre le calcaire $\\text{CaCO}_3$ avec de l\'acide chlorhydrique :$$\\begin{aligned} &\\text{CaCO}_3 + 2\\,\\text{H}_3\\text{O}^+ \\\\ &\\rightarrow \\text{Ca}^{2+} + \\text{CO}_2 + 3\\,\\text{H}_2\\text{O} \\end{aligned}$$Il y a 1,0 kg de calcaire à éliminer. Les masses molaires sont 40,1 g/mol pour Ca, 12,0 g/mol pour C et 16,0 g/mol pour O.<br/><br/><strong>Calcule la quantité de matière de calcaire, puis celle d\'ions $\\text{H}_3\\text{O}^+$ nécessaire.</strong>',
          points: 1.5,
          correction: [
            'Masse molaire du calcaire :$$\\begin{aligned} M &= 40{,}1 + 12{,}0 + 3 \\times 16{,}0 \\\\[8pt] M &= 100{,}1\\ \\text{g/mol} \\end{aligned}$$',
            'Quantité de calcaire :$$\\begin{aligned} n(\\text{CaCO}_3) &= \\dfrac{m}{M} \\\\[8pt] n(\\text{CaCO}_3) &= \\dfrac{1\\,000}{100{,}1} \\\\[8pt] n(\\text{CaCO}_3) &= 10\\ \\text{mol} \\end{aligned}$$',
            'L\'équation montre qu\'il faut 2 mol d\'ions $\\text{H}_3\\text{O}^+$ pour 1 mol de calcaire :$$\\begin{aligned} n(\\text{H}_3\\text{O}^+) &= 2 \\times 10 = 20\\ \\text{mol} \\end{aligned}$$',
            'Il faut 20 mol d\'ions $\\text{H}_3\\text{O}^+$ pour éliminer 1,0 kg de calcaire.'
          ]
        },
        {
          enonce: 'L\'acide disponible a un pH égal à 1. Il faut 20 mol d\'ions $\\text{H}_3\\text{O}^+$.<br/><br/><strong>Calcule le volume d\'acide nécessaire.</strong>',
          points: 1,
          correction: [
            'Concentration en ions oxonium :$$\\begin{aligned} [\\text{H}_3\\text{O}^+] &= 10^{-\\text{pH}} \\\\[8pt] [\\text{H}_3\\text{O}^+] &= 10^{-1} = 0{,}1\\ \\text{mol/L} \\end{aligned}$$',
            'Volume d\'acide :$$\\begin{aligned} V &= \\dfrac{n}{[\\text{H}_3\\text{O}^+]} \\\\[8pt] V &= \\dfrac{20}{0{,}1} \\\\[8pt] V &= 200\\ \\text{L} \\end{aligned}$$',
            'Il faudrait 200 L d\'acide à pH 1.'
          ]
        },
        {
          enonce: '<strong>Indique si ce nettoyage est réaliste, puis propose une autre solution.</strong>',
          points: 0.5,
          correction: [
            'Non : manipuler, puis traiter 200 L d\'acide pour 1 kg de calcaire n\'est pas réaliste.',
            'On peut utiliser un produit détartrant plus concentré et compatible avec l\'acier inoxydable du ballon. L\'acide chlorhydrique, lui, risque de corroder cet acier.',
            'Pour éviter que le dépôt se reforme, on installe un <strong>adoucisseur</strong> en amont du ballon.'
          ]
        }
      ]
    }
  ]
});
