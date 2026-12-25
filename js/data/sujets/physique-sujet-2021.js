/* =========================================================
   Spark Learning – data/sujets/physique-sujet-2021.js
   Sujet d'entraînement de physique-chimie : magasin de meubles
   ========================================================= */

window.SUJETS.push({
  id: 'physique-sujet-2021',
  subject: 'physique',
  title: 'Magasin de meubles',
  resume: 'Panneaux photovoltaïques, pompes à chaleur et chaudière à bois d\'un magasin de meubles.',
  source: 'D\'après le sujet de BTS FED, session 2021',
  mention: 'Certaines valeurs de la correction diffèrent du corrigé officiel : elles ont été recalculées.',
  presentation: 'Un magasin de meubles de la Marne veut produire lui-même une grande partie de son énergie et réduire ses émissions de dioxyde de carbone.<br/><br/>Il est équipé de 4 321 <strong>panneaux photovoltaïques</strong>, de deux <strong>pompes à chaleur</strong> (PAC) et d\'une <strong>chaudière à bois</strong>.<br/><br/>En hiver, une seule PAC, réversible, assure le chauffage. En été, elle produit du froid et une seconde machine vient la compléter.',
  documents: [
    {
      titre: 'Document 1. Panneaux photovoltaïques',
      html: '<table><thead><tr><th>Caractéristique</th><th>Valeur</th></tr></thead><tbody><tr><td>Puissance maximale d\'un panneau</td><td>155 W</td></tr><tr><td>Longueur</td><td>1 257 mm</td></tr><tr><td>Largeur</td><td>977 mm</td></tr><tr><td>Rendement</td><td>12,6 %</td></tr><tr><td>Nombre de panneaux</td><td>4 321</td></tr></tbody></table>'
    },
    {
      titre: 'Document 2. Énergies électriques du magasin en 2017',
      html: 'Toutes les énergies sont en kWh. L\'énergie photovoltaïque produite est soit consommée sur place, soit injectée dans le réseau.<table><thead><tr><th>Période</th><th>Consommation totale</th><th>Achetée au fournisseur</th><th>Photovoltaïque produite</th><th>Photovoltaïque consommée sur place</th></tr></thead><tbody><tr><td>Janvier à mars</td><td>556 612</td><td>465 847</td><td>103 327</td><td>90 765</td></tr><tr><td>Avril à juin</td><td>501 338</td><td>286 338</td><td>297 384</td><td>215 000</td></tr><tr><td>Juillet à septembre</td><td>607 551</td><td>384 529</td><td>268 810</td><td>223 022</td></tr><tr><td>Octobre à décembre</td><td>561 943</td><td>492 234</td><td>76 188</td><td>69 709</td></tr><tr><td>Année</td><td>2 227 444</td><td>1 628 947</td><td>745 710</td><td>598 497</td></tr></tbody></table>Les totaux peuvent différer de 1 kWh à cause des arrondis.'
    },
    {
      titre: 'Document 3. Pompes à chaleur réversibles',
      html: '<table><thead><tr><th>Modèle</th><th>R1</th><th>R2</th><th>R3</th><th>R4</th></tr></thead><tbody><tr><td>Puissance frigorifique (kW)</td><td>333</td><td>382</td><td>435</td><td>487</td></tr><tr><td>Puissance calorifique (kW)</td><td>341</td><td>387</td><td>451</td><td>503</td></tr></tbody></table>'
    },
    {
      titre: 'Document 4. Machines à froid seul',
      html: '<table><thead><tr><th>Modèle</th><th>F1</th><th>F2</th><th>F3</th><th>F4</th><th>F5</th></tr></thead><tbody><tr><td>Puissance frigorifique (kW)</td><td>522</td><td>594</td><td>605</td><td>690</td><td>740</td></tr><tr><td>Puissance absorbée (kW)</td><td>216</td><td>238</td><td>244</td><td>268</td><td>287</td></tr><tr><td>EER</td><td>2,42</td><td>2,50</td><td>2,47</td><td>2,57</td><td>2,57</td></tr></tbody></table>L\'EER est le rapport entre la puissance frigorifique et la puissance absorbée par la machine.'
    },
    {
      titre: 'Document 5. Cycle de la machine à froid seul',
      html: `Le fluide est le R407C. Il parcourt le cycle dans le sens 1, 2, 2', 3, 3', 4, 5, 1.
        <svg viewBox="0 0 360 300" role="img" aria-labelledby="sp21-ph-t sp21-ph-d">
          <title id="sp21-ph-t">Cycle frigorifique au R407C sur le diagramme enthalpique</title>
          <desc id="sp21-ph-d">Courbe de saturation et cycle fermé entre 5 bar et 20 bar. Les points 1, 2, 2 prime, 3, 3 prime, 4 et 5 sont repérés.</desc>
          <path class="axe" opacity="0.3" d="M46.0 30V256M67.7 30V256M89.4 30V256M111.1 30V256M132.9 30V256M154.6 30V256M176.3 30V256M198.0 30V256M219.7 30V256M241.4 30V256M263.1 30V256M284.9 30V256M306.6 30V256M328.3 30V256M350.0 30V256M46 256.0H350M46 186.9H350M46 134.6H350M46 82.3H350M46 30.0H350"/>
          <path class="axe" d="M46 24V256H350"/>
          <text class="texte-doux" x="46" y="273" font-size="13" text-anchor="middle">150</text>
          <text class="texte-doux" x="89.4" y="273" font-size="13" text-anchor="middle">200</text>
          <text class="texte-doux" x="132.9" y="273" font-size="13" text-anchor="middle">250</text>
          <text class="texte-doux" x="176.3" y="273" font-size="13" text-anchor="middle">300</text>
          <text class="texte-doux" x="219.7" y="273" font-size="13" text-anchor="middle">350</text>
          <text class="texte-doux" x="263.1" y="273" font-size="13" text-anchor="middle">400</text>
          <text class="texte-doux" x="306.6" y="273" font-size="13" text-anchor="middle">450</text>
          <text class="texte-doux" x="350" y="273" font-size="13" text-anchor="middle">500</text>
          <text class="texte-doux" x="40" y="260.5" font-size="13" text-anchor="end">2</text>
          <text class="texte-doux" x="40" y="191.4" font-size="13" text-anchor="end">5</text>
          <text class="texte-doux" x="40" y="139.1" font-size="13" text-anchor="end">10</text>
          <text class="texte-doux" x="40" y="86.8" font-size="13" text-anchor="end">20</text>
          <text class="texte-doux" x="40" y="34.5" font-size="13" text-anchor="end">40</text>
          <text class="texte-doux" x="6" y="16" font-size="13">Pression (bar)</text>
          <text class="texte-doux" x="350" y="294" font-size="13" text-anchor="end">Enthalpie massique h (kJ/kg)</text>
          <path class="trait-doux" d="M55.5 256.0L59.0 246.6L62.7 237.2L66.5 227.8L70.4 218.3L74.5 208.9L78.8 199.5L83.2 190.1L87.7 180.7L92.5 171.2L97.4 161.8L102.6 152.4L108.0 143.0L113.6 133.6L119.6 124.2L125.8 114.8L132.3 105.3L139.2 95.9L146.5 86.5L154.3 77.1L162.6 67.7L171.6 58.2L181.4 48.8L192.3 39.4L205.4 30.0"/>
          <path class="trait-doux" d="M261.5 256.0L262.9 246.6L264.3 237.2L265.8 227.8L267.3 218.3L268.8 208.9L270.3 199.5L271.8 190.1L273.3 180.7L274.8 171.2L276.2 161.8L277.7 152.4L279.1 143.0L280.5 133.6L281.8 124.2L283.0 114.8L284.0 105.3L284.9 95.9L285.6 86.5L285.9 77.1L285.9 67.7L285.2 58.2L283.7 48.8L280.7 39.4L275.0 30.0"/>
          <path class="trait" d="M280.5 186.9L315.3 82.3L285.7 82.3L150.2 82.3L141.5 82.3L141.5 186.9L272.7 186.9Z"/>
          <circle class="point" cx="280.5" cy="186.9" r="4"/>
          <text class="texte" x="286.5" y="202.9" font-size="13">1</text>
          <circle class="point" cx="315.3" cy="82.3" r="4"/>
          <text class="texte" x="322.3" y="77.3" font-size="13">2</text>
          <circle class="point" cx="285.7" cy="82.3" r="4"/>
          <text class="texte" x="282.7" y="74.3" font-size="13" text-anchor="end">2'</text>
          <circle class="point" cx="150.2" cy="82.3" r="4"/>
          <text class="texte" x="152.2" y="74.3" font-size="13" text-anchor="middle">3</text>
          <circle class="point" cx="141.5" cy="82.3" r="4"/>
          <text class="texte" x="134.5" y="74.3" font-size="13" text-anchor="end">3'</text>
          <circle class="point" cx="141.5" cy="186.9" r="4"/>
          <text class="texte" x="137.5" y="203.9" font-size="13" text-anchor="end">4</text>
          <circle class="point" cx="272.7" cy="186.9" r="4"/>
          <text class="texte" x="268.7" y="203.9" font-size="13" text-anchor="end">5</text>
        </svg><table><thead><tr><th>État</th><th>h (kJ/kg)</th></tr></thead><tbody><tr><td>Point 1</td><td>420</td></tr><tr><td>Point 2</td><td>460</td></tr><tr><td>Points 3' et 4</td><td>260</td></tr><tr><td>Liquide saturé à 5 bar</td><td>195</td></tr><tr><td>Vapeur saturée à 5 bar (point 5)</td><td>411</td></tr></tbody></table>`
    },
    {
      titre: 'Document 6. Stock et livraisons de bois',
      html: '<table><thead><tr><th>Événement</th><th>Masse de bois</th></tr></thead><tbody><tr><td>Stock au 1er novembre 2017</td><td>30 tonnes</td></tr><tr><td>Livraison du 13 novembre</td><td>27 900 kg</td></tr><tr><td>Livraison du 27 novembre</td><td>28 580 kg</td></tr><tr><td>Livraison du 7 décembre</td><td>27 800 kg</td></tr><tr><td>Livraison du 18 décembre</td><td>26 960 kg</td></tr><tr><td>Livraison du 28 décembre</td><td>27 580 kg</td></tr><tr><td>Stock au 1er janvier 2018</td><td>52 tonnes</td></tr></tbody></table>'
    },
    {
      titre: 'Document 7. Combustion du bois',
      html: 'On considère que le bois est constitué uniquement de cellulose, de formule $\\text{C}_6\\text{H}_{10}\\text{O}_5$. Sa combustion complète s\'écrit :$$\\begin{aligned} &\\text{C}_6\\text{H}_{10}\\text{O}_5 + 6\\,\\text{O}_2 \\\\[8pt] &\\quad \\rightarrow 6\\,\\text{CO}_2 + 5\\,\\text{H}_2\\text{O} \\end{aligned}$$Masses molaires : C : 12 g/mol ; H : 1 g/mol ; O : 16 g/mol.<br/>Volume molaire des gaz à l\'entrée de la chaudière : 24 L/mol.<br/>L\'air contient 21 % de dioxygène en volume.'
    }
  ],
  parties: [
    {
      titre: 'Installation photovoltaïque',
      intro: 'Le gérant veut connaître la production annuelle des panneaux et l\'économie réalisée sur la facture d\'électricité.',
      questions: [
        {
          enonce: '<strong>Calcule la surface totale $S$ des panneaux, en m².</strong>',
          documents: [0],
          points: 1,
          correction: [
            'Surface d\'un panneau :$$\\begin{aligned} S_1 &= 1{,}257 \\times 0{,}977 \\\\[8pt] S_1 &= 1{,}228 \\ \\text{m²} \\end{aligned}$$',
            'Surface de l\'installation :$$\\begin{aligned} S &= N \\times S_1 \\\\[8pt] S &= 4\\,321 \\times 1{,}228 \\\\[8pt] S &\\approx 5\\,306 \\ \\text{m²} \\end{aligned}$$Les panneaux couvrent environ <strong>5,31 × 10³ m²</strong>.'
          ]
        },
        {
          enonce: 'Les panneaux reçoivent en moyenne 3,18 kWh d\'énergie solaire par mètre carré et par jour.<br/><br/><strong>Montre que l\'énergie solaire reçue en une année vaut environ $6{,}16 \\times 10^6$ kWh.</strong>',
          documents: [0],
          points: 1,
          correction: [
            'L\'énergie reçue est proportionnelle à la surface et au nombre de jours :$$\\begin{aligned} E_{\\text{S}} &= 3{,}18 \\times S \\times 365 \\\\[8pt] E_{\\text{S}} &= 3{,}18 \\times 5\\,306 \\times 365 \\\\[8pt] E_{\\text{S}} &\\approx 6{,}16 \\times 10^6 \\ \\text{kWh} \\end{aligned}$$On retrouve la valeur annoncée.'
          ]
        },
        {
          enonce: '<strong>Relève le rendement $\\eta$ des panneaux, puis calcule l\'énergie électrique $E_{\\text{E}}$ qu\'ils peuvent produire en une année.</strong>',
          documents: [0, 1],
          points: 1.5,
          correction: [
            'Le document 1 donne $\\eta = 12{,}6\\ \\%$, soit 0,126.',
            'Énergie électrique produite :$$\\begin{aligned} E_{\\text{E}} &= \\eta \\times E_{\\text{S}} \\\\[8pt] E_{\\text{E}} &= 0{,}126 \\times 6{,}16 \\times 10^6 \\\\[8pt] E_{\\text{E}} &\\approx 7{,}76 \\times 10^5 \\ \\text{kWh} \\end{aligned}$$L\'installation peut produire environ <strong>776 000 kWh</strong> par an.<br/><br/>La production mesurée en 2017 (745 710 kWh) est proche de cette estimation : l\'écart est de 4 % environ.'
          ]
        },
        {
          enonce: 'L\'électricité achetée coûte 0,080 € par kWh. L\'énergie injectée dans le réseau n\'est pas payée au magasin.<br/><br/><strong>Calcule l\'économie $G$ réalisée en 2017 grâce aux panneaux, en euros.</strong>',
          documents: [1],
          points: 1.5,
          correction: [
            'Seule l\'énergie photovoltaïque consommée sur place évite un achat d\'électricité. Le document 2 donne 598 497 kWh pour l\'année.',
            'Économie réalisée :$$\\begin{aligned} G &= 598\\,497 \\times 0{,}080 \\\\[8pt] G &\\approx 47\\,880 \\ \\text{€} \\end{aligned}$$Le magasin a économisé environ <strong>47 900 €</strong> en 2017.',
            'L\'erreur tentante est d\'utiliser les 745 710 kWh produits. La part injectée dans le réseau n\'est pas payée : elle ne rapporte rien.'
          ]
        }
      ]
    },
    {
      titre: 'Choix des pompes à chaleur',
      intro: 'Le magasin a besoin de 480 kW de chaud en hiver et de 1 100 kW de froid en été.',
      questions: [
        {
          enonce: '<strong>Choisis la PAC réversible qui couvre seule le besoin de l\'hiver. Justifie.</strong>',
          documents: [2],
          points: 1,
          correction: [
            'En hiver, la PAC chauffe : il faut lire la ligne <strong>puissance calorifique</strong>.',
            'Le modèle R3 (451 kW) est insuffisant. Le modèle R4 fournit 503 kW, une valeur juste supérieure à 480 kW.<br/><br/>On choisit la PAC <strong>R4</strong>.'
          ]
        },
        {
          enonce: 'En été, la PAC réversible choisie fonctionne en froid. Une machine à froid seul fournit le complément.<br/><br/><strong>Choisis cette seconde machine. Justifie par un calcul.</strong>',
          documents: [2, 3],
          points: 1.5,
          correction: [
            'En été, la PAC R4 fournit une puissance frigorifique de 487 kW. Puissance manquante :$$\\begin{aligned} P_{\\text{comp}} &= 1\\,100 - 487 \\\\[8pt] P_{\\text{comp}} &= 613 \\ \\text{kW} \\end{aligned}$$',
            'La machine F3 (605 kW) est insuffisante. La machine F4 fournit 690 kW, une valeur juste supérieure à 613 kW.<br/><br/>On choisit la machine <strong>F4</strong>.'
          ]
        }
      ]
    },
    {
      titre: 'Cycle de la machine à froid seul',
      intro: 'On étudie le cycle théorique de la machine F4, pour comparer son efficacité à celle de la fiche technique. Le débit massique de fluide frigorigène est de 4,20 kg/s.',
      questions: [
        {
          enonce: '<strong>Indique entre quels points se trouve la surchauffe et précise son intérêt pratique.</strong>',
          documents: [4],
          points: 1,
          correction: [
            'La surchauffe se trouve entre les points <strong>5 et 1</strong> : la vapeur, saturée au point 5, continue à se réchauffer à basse pression.',
            'Elle garantit que le fluide aspiré par le compresseur est entièrement gazeux. Des gouttes de liquide pourraient l\'endommager.'
          ]
        },
        {
          enonce: '<strong>Choisis le terme qui convient à la détente : isobare, isotherme ou isenthalpique. Justifie avec le diagramme.</strong>',
          documents: [4],
          points: 0.5,
          correction: [
            'La détente va du point 3\' au point 4. Le segment est vertical : l\'enthalpie massique reste égale à 260 kJ/kg.<br/><br/>La détente est donc <strong>isenthalpique</strong>.'
          ]
        },
        {
          enonce: '<strong>Relève la basse pression et la haute pression du cycle.</strong>',
          documents: [4],
          points: 0.5,
          correction: [
            'L\'évaporation se fait à la basse pression : <strong>5 bar</strong>.<br/>La condensation se fait à la haute pression : <strong>20 bar</strong>.'
          ]
        },
        {
          enonce: '<strong>Indique dans quels états physiques se trouve le fluide au point 4, puis calcule la proportion massique de chacun.</strong>',
          documents: [4],
          points: 1.5,
          correction: [
            'Le point 4 est à l\'intérieur de la courbe de saturation : le fluide est un <strong>mélange de liquide et de vapeur</strong>.',
            'La proportion massique de vapeur, ou titre, se calcule avec les enthalpies à 5 bar :$$\\begin{aligned} x &= \\dfrac{h_4 - h_{\\text{liq}}}{h_{\\text{vap}} - h_{\\text{liq}}} \\\\[8pt] x &= \\dfrac{260 - 195}{411 - 195} \\\\[8pt] x &= \\dfrac{65}{216} \\approx 0{,}30 \\end{aligned}$$',
            'Au point 4, le fluide contient environ <strong>30 % de vapeur</strong> et <strong>70 % de liquide</strong>, en masse.'
          ]
        },
        {
          enonce: '<strong>Calcule la puissance frigorifique du cycle, puis compare-la à celle de la machine F4.</strong>',
          documents: [3, 4],
          points: 1,
          correction: [
            'L\'évaporateur prend le fluide au point 4 et le rend au point 1 :$$\\begin{aligned} P_{\\text{f}} &= q_m \\times (h_1 - h_4) \\\\[8pt] P_{\\text{f}} &= 4{,}20 \\times (420 - 260) \\\\[8pt] P_{\\text{f}} &= 672 \\ \\text{kW} \\end{aligned}$$',
            'La fiche de la machine F4 annonce 690 kW. L\'écart est de 18 kW, soit moins de 3 % : les deux valeurs sont <strong>cohérentes</strong>.'
          ]
        },
        {
          enonce: '<strong>Calcule la puissance reçue par le fluide dans le compresseur, puis le COP froid théorique du cycle.</strong>',
          documents: [4],
          points: 1,
          correction: [
            'Puissance reçue par le fluide entre les points 1 et 2 :$$\\begin{aligned} P_{\\text{c}} &= q_m \\times (h_2 - h_1) \\\\[8pt] P_{\\text{c}} &= 4{,}20 \\times (460 - 420) \\\\[8pt] P_{\\text{c}} &= 168 \\ \\text{kW} \\end{aligned}$$',
            'COP froid théorique :$$\\begin{aligned} COP_{\\text{froid}} &= \\dfrac{P_{\\text{f}}}{P_{\\text{c}}} \\\\[8pt] COP_{\\text{froid}} &= \\dfrac{672}{168} = 4{,}0 \\end{aligned}$$Pour 1 kWh transmis au fluide par le compresseur, le cycle retire 4 kWh à l\'eau à refroidir.'
          ]
        },
        {
          enonce: '<strong>Explique l\'écart entre ce COP froid et l\'EER de la machine F4.</strong>',
          documents: [3, 4],
          points: 1,
          correction: [
            'L\'EER de la fiche vaut 2,57, contre 4,0 pour le cycle.',
            'Le COP froid du cycle utilise l\'énergie réellement transmise au fluide. L\'EER utilise la puissance absorbée par la machine, ici 268 kW, qui est plus grande que les 168 kW reçus par le fluide.<br/><br/>La différence correspond aux <strong>pertes</strong> : échauffement du moteur, frottements mécaniques du compresseur. L\'EER est donc toujours plus faible que le COP du cycle.'
          ]
        }
      ]
    },
    {
      titre: 'Chaudière à bois',
      intro: 'La chaudière fonctionne sans interruption en novembre et en décembre, soit 61 jours. Pour dimensionner la ventilation de la chaufferie, il faut connaître le débit d\'air nécessaire à la combustion.',
      questions: [
        {
          enonce: '<strong>Montre que la masse moyenne de bois brûlée en 24 heures est inférieure à 2 tonnes.</strong>',
          documents: [5],
          points: 1.5,
          correction: [
            'Masse livrée pendant les deux mois :$$\\begin{aligned} m_{\\text{liv}} &= 27\\,900 + 28\\,580 + 27\\,800 \\\\[8pt] &\\quad + 26\\,960 + 27\\,580 \\\\[8pt] m_{\\text{liv}} &= 138\\,820 \\ \\text{kg} \\end{aligned}$$',
            'Masse brûlée, à partir des stocks :$$\\begin{aligned} m &= m_{\\text{début}} + m_{\\text{liv}} - m_{\\text{fin}} \\\\[8pt] m &= 30\\,000 + 138\\,820 - 52\\,000 \\\\[8pt] m &= 116\\,820 \\ \\text{kg} \\end{aligned}$$',
            'Moyenne sur 61 jours :$$\\begin{aligned} m_{\\text{moy}} &= \\dfrac{116\\,820}{61} \\\\[8pt] m_{\\text{moy}} &\\approx 1\\,915 \\ \\text{kg par jour} \\end{aligned}$$La chaudière brûle environ <strong>1,9 tonne</strong> de bois par jour, donc moins de 2 tonnes.'
          ]
        },
        {
          enonce: '<strong>Présente, sans calcul, les étapes qui permettent de trouver le volume de dioxygène nécessaire pour 24 heures de fonctionnement.</strong>',
          documents: [6],
          points: 1,
          correction: [
            '1. Calculer la masse molaire de la cellulose.<br/>2. Calculer la quantité de matière de bois brûlée en 24 heures, à partir de sa masse.<br/>3. Utiliser l\'équation de combustion : 1 mole de cellulose consomme 6 moles de dioxygène.<br/>4. Convertir la quantité de dioxygène en volume avec le volume molaire.'
          ]
        },
        {
          enonce: '<strong>Mets en œuvre cette démarche et calcule le volume de dioxygène $V_{\\text{O}_2}$ pour 24 heures, en m³.</strong>',
          documents: [6],
          points: 2,
          correction: [
            'Masse molaire de la cellulose :$$\\begin{aligned} M &= 6 \\times 12 + 10 \\times 1 + 5 \\times 16 \\\\[8pt] M &= 162 \\ \\text{g/mol} \\end{aligned}$$',
            'Quantité de matière de bois :$$\\begin{aligned} n_{\\text{bois}} &= \\dfrac{m_{\\text{moy}}}{M} \\\\[8pt] n_{\\text{bois}} &= \\dfrac{1\\,915 \\times 10^3}{162} \\\\[8pt] n_{\\text{bois}} &\\approx 1{,}18 \\times 10^4 \\ \\text{mol} \\end{aligned}$$',
            'Quantité de dioxygène :$$\\begin{aligned} n_{\\text{O}_2} &= 6 \\times n_{\\text{bois}} \\\\[8pt] n_{\\text{O}_2} &\\approx 7{,}09 \\times 10^4 \\ \\text{mol} \\end{aligned}$$',
            'Volume de dioxygène :$$\\begin{aligned} V_{\\text{O}_2} &= n_{\\text{O}_2} \\times V_{\\text{m}} \\\\[8pt] V_{\\text{O}_2} &= 7{,}09 \\times 10^4 \\times 24 \\\\[8pt] V_{\\text{O}_2} &\\approx 1{,}70 \\times 10^6 \\ \\text{L} \\end{aligned}$$Il faut environ <strong>1,70 × 10³ m³</strong> de dioxygène par jour.'
          ]
        },
        {
          enonce: '<strong>Déduis-en le débit d\'air nécessaire à la combustion, en m³/h.</strong>',
          documents: [6],
          points: 1.5,
          correction: [
            'L\'air ne contient que 21 % de dioxygène. Volume d\'air pour 24 heures :$$\\begin{aligned} V_{\\text{air}} &= \\dfrac{V_{\\text{O}_2}}{0{,}21} \\\\[8pt] V_{\\text{air}} &= \\dfrac{1{,}70 \\times 10^3}{0{,}21} \\\\[8pt] V_{\\text{air}} &\\approx 8{,}10 \\times 10^3 \\ \\text{m³} \\end{aligned}$$',
            'Débit d\'air :$$\\begin{aligned} q_{v} &= \\dfrac{8{,}10 \\times 10^3}{24} \\\\[8pt] q_{v} &\\approx 338 \\ \\text{m³/h} \\end{aligned}$$La ventilation doit apporter au moins <strong>340 m³/h</strong> environ. Ce débit est un minimum : en pratique, une chaudière reçoit un excès d\'air pour que la combustion soit complète.'
          ]
        }
      ]
    }
  ]
});
