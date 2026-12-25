/* =========================================================
   Spark Learning – data/sujets/physique-sujet-2019.js
   Sujet d'entraînement de physique-chimie : hôtel de ville
   ========================================================= */

window.SUJETS.push({
  id: 'physique-sujet-2019',
  subject: 'physique',
  title: 'Hôtel de ville',
  resume: 'Pompe à chaleur, isolation des murs, adoucisseur, panneaux solaires et bruit dans une mairie de bord de mer.',
  source: 'D\'après le sujet de BTS FED, session 2019',
  presentation: 'L\'hôtel de ville d\'une commune du sud de la France est construit en front de mer. Il regroupe des bureaux, un accueil, des vestiaires, des salles de réunion et un poste de police municipale.<br/><br/>La chaufferie est au rez-de-chaussée. Une <strong>pompe à chaleur air/eau</strong> assure le chauffage et trois <strong>panneaux solaires thermiques</strong> produisent l\'eau chaude sanitaire. L\'eau est adoucie avant d\'alimenter les équipements.',
  documents: [
    {
      titre: 'Document 1. Cycle de la pompe à chaleur',
      html: `Cycle idéal du fluide R410A. Une division horizontale représente 10 kJ/kg.
        <svg viewBox="0 0 360 330" role="img" aria-labelledby="sp19-ph-t sp19-ph-d">
          <title id="sp19-ph-t">Cycle idéal de la pompe à chaleur</title>
          <desc id="sp19-ph-d">Cycle A, B, C, D, E sur le diagramme enthalpique du R410A, entre 8,9 bar et 30 bar. A est sur la courbe de vapeur saturée, C aussi à haute pression, D est sur la courbe de liquide saturé.</desc>
          <path class="axe" d="M46 30V286M58.7 30V286M71.3 30V286M84 30V286M96.7 30V286M109.3 30V286M122 30V286M134.7 30V286M147.3 30V286M160 30V286M172.7 30V286M185.3 30V286M198 30V286M210.7 30V286M223.3 30V286M236 30V286M248.7 30V286M261.3 30V286M274 30V286M286.7 30V286M299.3 30V286M312 30V286M324.7 30V286M337.3 30V286M350 30V286M46 286H350M46 247.5H350M46 224.9H350M46 196.5H350M46 158H350M46 119.5H350M46 96.9H350M46 68.5H350M46 30H350" opacity="0.3"/>
          <path class="axe" d="M46 24V286H350"/>
          <text class="texte-doux" x="46" y="303" font-size="13" text-anchor="middle">240</text>
          <text class="texte-doux" x="96.7" y="303" font-size="13" text-anchor="middle">280</text>
          <text class="texte-doux" x="147.3" y="303" font-size="13" text-anchor="middle">320</text>
          <text class="texte-doux" x="198" y="303" font-size="13" text-anchor="middle">360</text>
          <text class="texte-doux" x="248.7" y="303" font-size="13" text-anchor="middle">400</text>
          <text class="texte-doux" x="299.3" y="303" font-size="13" text-anchor="middle">440</text>
          <text class="texte-doux" x="350" y="303" font-size="13" text-anchor="middle">480</text>
          <text class="texte-doux" x="40" y="290.5" font-size="13" text-anchor="end">1</text>
          <text class="texte-doux" x="40" y="229.4" font-size="13" text-anchor="end">3</text>
          <text class="texte-doux" x="40" y="162.5" font-size="13" text-anchor="end">10</text>
          <text class="texte-doux" x="40" y="101.4" font-size="13" text-anchor="end">30</text>
          <text class="texte-doux" x="40" y="34.5" font-size="13" text-anchor="end">100</text>
          <text class="texte-doux" x="6" y="16" font-size="13">Pression (bar)</text>
          <text class="texte-doux" x="350" y="324" font-size="13" text-anchor="end">Enthalpie massique h (kJ/kg)</text>
          <path class="trait-doux" d="M46 128.5C49.2 127 58.7 122.7 65 119.5C71.3 116.3 76.6 113.1 84 109.3C91.4 105.6 101.3 100.4 109.3 96.9C117.4 93.4 124.3 91 132.1 88.4C139.9 85.7 146.3 83.5 156.2 80.9C166.1 78.4 180.5 75 191.7 73.2C202.9 71.4 218.1 70.7 223.3 70.2"/>
          <path class="trait-doux" d="M244.9 286C246.8 279.6 253.3 257.6 256.3 247.5C259.2 237.3 260.1 233.4 262.6 224.9C265.1 216.4 268.9 204.1 271.5 196.5C274 189 276.3 184.1 277.8 179.4C279.3 174.7 279.5 171.9 280.3 168.4C281.2 164.8 281.6 163.5 282.9 158C284.1 152.5 286.7 141.9 287.9 135.5C289.2 129 290 123.8 290.5 119.5C290.9 115.1 291.1 113.1 290.5 109.3C289.8 105.6 288.1 100.4 286.7 96.9C285.2 93.4 283.7 91 281.6 88.4C279.5 85.7 278.9 83.5 274 80.9C269.1 78.4 260.9 75 252.5 73.2C244 71.4 228.2 70.7 223.3 70.2"/>
          <path class="trait" d="M280.3 164.5L324.7 96.9L286.7 96.9L109.3 96.9L109.3 164.5L280.3 164.5"/>
          <path class="trait" d="M304.1 136.5L304.7 127.3L296.6 131.5"/>
          <path class="trait" d="M206 92.4L198 96.9L206 101.4"/>
          <path class="trait" d="M104.8 126.1L109.3 134.1L113.8 126.1"/>
          <path class="trait" d="M186.8 169L194.8 164.5L186.8 160"/>
          <circle class="point" cx="280.3" cy="164.5" r="4"/>
          <circle class="point" cx="324.7" cy="96.9" r="4"/>
          <circle class="point" cx="286.7" cy="96.9" r="4"/>
          <circle class="point" cx="109.3" cy="96.9" r="4"/>
          <circle class="point" cx="109.3" cy="164.5" r="4"/>
          <text class="texte" x="287.3" y="180.5" font-size="13">A</text>
          <text class="texte" x="329.7" y="88.9" font-size="13">B</text>
          <text class="texte" x="279.7" y="113.9" font-size="13" text-anchor="end">C</text>
          <text class="texte" x="102.3" y="88.9" font-size="13" text-anchor="end">D</text>
          <text class="texte" x="102.3" y="180.5" font-size="13" text-anchor="end">E</text>
        </svg>`
    },
    {
      titre: 'Document 2. Résistance thermique d\'une paroi',
      html: '$$R = \\dfrac{1}{S} \\times \\left(\\dfrac{e}{\\lambda} + r_{si} + r_{se}\\right)$$$R$ : résistance thermique de toute la paroi (K/W)<br/>$S$ : surface (m²)<br/>$e$ : épaisseur (m)<br/>$\\lambda$ : conductivité thermique (W/(m·K))<br/>$r_{si}$, $r_{se}$ : résistances superficielles intérieure et extérieure (m²·K/W)'
    },
    {
      titre: 'Document 3. Dureté de l\'eau',
      html: 'Le titre hydrotimétrique, en degrés français (°f), mesure la dureté :$$TH = \\left([\\text{Ca}^{2+}] + [\\text{Mg}^{2+}]\\right) \\times 10^4$$Les concentrations sont en mol/L.<table><thead><tr><th>TH (°f)</th><th>Eau</th></tr></thead><tbody><tr><td>0 à 7</td><td>très douce</td></tr><tr><td>7 à 15</td><td>douce</td></tr><tr><td>15 à 25</td><td>moyennement dure</td></tr><tr><td>25 à 45</td><td>dure</td></tr><tr><td>plus de 45</td><td>très dure</td></tr></tbody></table>Une eau dure peut être bue sans danger. Mais elle dépose du carbonate de calcium dans les appareils où elle est chauffée et laisse des traces sur les surfaces lavées.'
    },
    {
      titre: 'Document 4. Circuit solaire',
      html: `Le fluide froid est en bleu, le fluide chaud en rouge.
        <svg viewBox="0 0 360 292" role="img" aria-labelledby="sp19-so-t sp19-so-d">
          <title id="sp19-so-t">Circuit solaire</title>
          <desc id="sp19-so-d">Trois panneaux solaires sur le toit, reliés à l'échangeur d'un ballon au rez-de-chaussée. L'alimentation A est en bas, la purge P est 12,0 m plus haut.</desc>
          <path class="trait" d="M64 74L88 40H120L96 74Z"/>
          <path class="trait" d="M124 74L148 40H180L156 74Z"/>
          <path class="trait" d="M184 74L208 40H240L216 74Z"/>
          <path class="froid" d="M80 74V92"/>
          <path class="froid" d="M140 74V92"/>
          <path class="froid" d="M200 74V92"/>
          <path class="froid" d="M200 92H36V262H112"/>
          <path class="chaud" d="M104 40V26"/>
          <path class="chaud" d="M164 40V26"/>
          <path class="chaud" d="M224 40V26"/>
          <path class="chaud" d="M104 26H262V130H92V214H112"/>
          <path class="trait" d="M262 26V14M257 14H267"/>
          <path class="trait-doux" d="M112 176a30 14 0 0 1 60 0V270a30 14 0 0 1 -60 0Z"/>
          <path class="trait" d="M112 214H160L124 226H160L124 238H160L124 250H160V262H112"/>
          <text class="texte" x="182" y="200" font-size="13">Ballon d'eau</text>
          <text class="texte" x="182" y="217" font-size="13">chaude sanitaire</text>
          <text class="texte" x="182" y="250" font-size="13">Échangeur</text>
          <path class="trait" d="M72 262V278M67 278H77"/>
          <text class="texte" x="60" y="282" font-size="13" text-anchor="end">A</text>
          <text class="texte" x="272" y="12" font-size="13">P</text>
          <path class="pointille" d="M286 14H350M84 278H108M178 278H350"/>
          <path class="axe" d="M334 14V278M329.500 22L334 14L338.500 22M329.500 270L334 278L338.500 270"/>
          <text class="texte" x="326" y="152" font-size="13" text-anchor="end">12,0 m</text>
        </svg><table><thead><tr><th>Panneau solaire</th><th>Valeur</th></tr></thead><tbody><tr><td>Dimensions hors tout</td><td>2,005 m × 1,000 m</td></tr><tr><td>Surface absorbante nette</td><td>1,8 m²</td></tr></tbody></table>`
    },
    {
      titre: 'Document 5. Prévention du bruit au travail',
      html: 'La valeur limite d\'exposition au bruit est de 87 dB(A) pour une journée de travail de 8 h.<br/><br/>L\'employeur applique les principes de prévention dans cet ordre :<br/><br/>• éviter le risque en supprimant le danger ou l\'exposition ;<br/>• évaluer le risque qui ne peut pas être évité ;<br/>• le combattre à la source ;<br/>• remplacer ce qui est dangereux par ce qui l\'est moins ;<br/>• donner la priorité à la protection collective sur la protection individuelle ;<br/>• former et informer les salariés.'
    }
  ],
  parties: [
    {
      titre: 'Pompe à chaleur',
      intro: 'Le fluide frigorigène de la pompe à chaleur est le R410A. Son cycle idéal passe par les points A, B, C, D et E. On cherche l\'efficacité théorique de la machine.',
      questions: [
        {
          enonce: 'Les transformations possibles sont : compression, détente, refroidissement, vaporisation, liquéfaction. Elles peuvent être isobares, isothermes, isentropiques ou isenthalpiques.<br/><br/><strong>Donne la nature et les caractéristiques des transformations AB, BC, CD, DE et EA.</strong>',
          documents: [0],
          points: 1.5,
          correction: [
            '<table><thead><tr><th>Étape</th><th>Nature</th><th>Caractéristiques</th></tr></thead><tbody><tr><td>AB</td><td>compression</td><td>isentropique</td></tr><tr><td>BC</td><td>refroidissement de la vapeur</td><td>isobare</td></tr><tr><td>CD</td><td>liquéfaction</td><td>isobare et isotherme</td></tr><tr><td>DE</td><td>détente</td><td>isenthalpique</td></tr><tr><td>EA</td><td>vaporisation</td><td>isobare et isotherme</td></tr></tbody></table>',
            'Un changement d\'état complet à pression constante se fait à température presque constante : le R410A se comporte pratiquement comme un corps pur.'
          ]
        },
        {
          enonce: '<strong>Lis sur le diagramme les enthalpies massiques aux points A, B, C, D et E.</strong>',
          documents: [0],
          points: 1,
          correction: [
            'On descend verticalement de chaque point jusqu\'à l\'axe des enthalpies.',
            '<table><thead><tr><th>Point</th><th>h (kJ/kg)</th></tr></thead><tbody><tr><td>A</td><td>425</td></tr><tr><td>B</td><td>460</td></tr><tr><td>C</td><td>430</td></tr><tr><td>D</td><td>290</td></tr><tr><td>E</td><td>290</td></tr></tbody></table>',
            'D et E ont la même enthalpie, car la détente est isenthalpique. Un écart de lecture de 2 ou 3 kJ/kg est normal.'
          ]
        },
        {
          enonce: 'On prend $h_A = 425$ kJ/kg et $h_B = 460$ kJ/kg.<br/><br/><strong>Montre, en expliquant ta démarche, que le compresseur fournit au fluide un travail massique de 35 kJ/kg.</strong>',
          points: 1,
          correction: [
            'Premier principe pour un fluide en écoulement permanent :$$\\Delta h = w + q$$',
            'La compression isentropique se fait sans échange de chaleur : $q = 0$. Le travail reçu est donc égal à la variation d\'enthalpie :$$\\begin{aligned} w &= h_B - h_A \\\\[8pt] w &= 460 - 425 \\\\[8pt] w &= 35\\ \\text{kJ/kg} \\end{aligned}$$',
            'Le compresseur fournit bien 35 kJ à chaque kilogramme de fluide.'
          ]
        },
        {
          enonce: 'Le fluide échange $q_c = -170$ kJ/kg au condenseur et $q_e = 135$ kJ/kg à l\'évaporateur. Le compresseur lui fournit $w = 35$ kJ/kg.<br/><br/><strong>Donne l\'expression de l\'efficacité théorique de la pompe à chaleur en mode chauffage, puis calcule sa valeur.</strong>',
          points: 1,
          correction: [
            'En chauffage, la chaleur utile est celle cédée au condenseur :$$\\begin{aligned} e &= \\dfrac{|q_c|}{w} \\\\[8pt] e &= \\dfrac{170}{35} \\\\[8pt] e &= 4{,}9 \\end{aligned}$$',
            'L\'efficacité théorique est de 4,9. Elle n\'a pas d\'unité.'
          ]
        },
        {
          enonce: 'L\'efficacité théorique de la pompe à chaleur est de 4,9.<br/><br/><strong>Explique ce que signifie cette valeur en termes d\'énergie.</strong>',
          points: 0.5,
          correction: [
            'Pour 1 kJ de travail reçu du compresseur, la pompe à chaleur fournit 4,9 kJ de chaleur à l\'eau du chauffage.',
            'La différence, 3,9 kJ, est prélevée gratuitement dans l\'air extérieur.'
          ]
        }
      ]
    },
    {
      titre: 'Pertes par les murs',
      intro: 'Le maître d\'œuvre veut estimer les pertes thermiques à travers les parois verticales du bâtiment. Leur surface totale est de 1 056 m².',
      questions: [
        {
          enonce: '<strong>Cite et décris les trois modes de transfert thermique.</strong>',
          points: 1.5,
          correction: [
            '<strong>Conduction</strong> : la chaleur passe de proche en proche dans la matière, sans déplacement de matière. Exemple : à travers un mur.',
            '<strong>Convection</strong> : la chaleur est transportée par le mouvement d\'un fluide. Exemple : l\'air qui monte au-dessus d\'un radiateur.',
            '<strong>Rayonnement</strong> : la chaleur est transportée par des ondes électromagnétiques, même dans le vide. Exemple : le Soleil.'
          ]
        },
        {
          enonce: 'Les parois ont une épaisseur de 16 cm et une conductivité thermique de 0,032 W/(m·K). Les résistances superficielles sont de 0,13 m²·K/W à l\'intérieur et de 0,040 m²·K/W à l\'extérieur.<br/><br/><strong>Calcule la résistance thermique de l\'ensemble des parois verticales, en K/W.</strong>',
          documents: [1],
          points: 1.5,
          correction: [
            'On applique la relation du document, avec l\'épaisseur en mètres :$$\\begin{aligned} R &= \\dfrac{1}{S} \\times \\left(\\dfrac{e}{\\lambda} + r_{si} + r_{se}\\right) \\\\[8pt] R &= \\dfrac{1}{1\\,056} \\times \\left(\\dfrac{0{,}16}{0{,}032} + 0{,}13 + 0{,}040\\right) \\\\[8pt] R &= \\dfrac{5{,}17}{1\\,056} \\\\[8pt] R &= 4{,}90 \\times 10^{-3}\\ \\text{K/W} \\end{aligned}$$',
            'La résistance thermique de l\'ensemble des parois est de $4{,}90 \\times 10^{-3}$ K/W.'
          ]
        },
        {
          enonce: 'En hiver, la température est de −4,0 °C à l\'extérieur et de 20,0 °C à l\'intérieur. La résistance thermique des parois est de $4{,}90 \\times 10^{-3}$ K/W.<br/><br/><strong>Calcule le flux thermique à travers les parois verticales, en kW.</strong>',
          points: 1,
          correction: [
            'Flux thermique :$$\\begin{aligned} \\Phi &= \\dfrac{\\theta_{\\text{int}} - \\theta_{\\text{ext}}}{R} \\\\[8pt] \\Phi &= \\dfrac{20{,}0 - (-4{,}0)}{4{,}90 \\times 10^{-3}} \\\\[8pt] \\Phi &= 4{,}9 \\times 10^3\\ \\text{W} \\end{aligned}$$',
            'Les parois verticales laissent passer 4,9 kW.'
          ]
        }
      ]
    },
    {
      titre: 'Adoucisseur d\'eau',
      intro: 'L\'eau de ville a une dureté de 25 °f. Un adoucisseur à résine échangeuse d\'ions la ramène à 10 °f. La résine est ensuite régénérée avec du chlorure de sodium.',
      questions: [
        {
          enonce: '<strong>Rédige une courte note pour le maître d\'œuvre : les problèmes causés par une eau trop dure et l\'intérêt d\'installer un adoucisseur dans cet hôtel de ville.</strong>',
          documents: [2],
          points: 1.5,
          correction: [
            'L\'eau de ville a une dureté de 25 °f : elle est à la limite des eaux dures. Une eau dure dépose du calcaire dans les appareils où elle est chauffée et laisse des traces sur les lavabos et la robinetterie.',
            'Le tartre réduit les échanges de chaleur, augmente la consommation d\'énergie et use plus vite les équipements.',
            'L\'adoucisseur ramène la dureté à 10 °f, celle d\'une eau douce. Il protège la production d\'eau chaude et réduit les frais d\'entretien.'
          ]
        },
        {
          enonce: '<strong>Cite les ions responsables de la dureté, puis explique le fonctionnement d\'un adoucisseur à résine échangeuse d\'ions.</strong>',
          points: 1,
          correction: [
            'La dureté est due aux ions calcium $\\text{Ca}^{2+}$ et magnésium $\\text{Mg}^{2+}$.',
            'En traversant la résine, ces ions sont retenus et remplacés par des ions sodium $\\text{Na}^+$ : deux ions $\\text{Na}^+$ pour chaque ion $\\text{Ca}^{2+}$ ou $\\text{Mg}^{2+}$. L\'eau qui sort est donc moins dure.'
          ]
        },
        {
          enonce: 'L\'installation a traité 100 m³ d\'eau. La dureté est passée de 25 °f à 10 °f.<br/><br/><strong>Montre que la résine a retenu 150 mol d\'ions $\\text{Ca}^{2+}$ et $\\text{Mg}^{2+}$ au total.</strong>',
          documents: [2],
          points: 1.5,
          correction: [
            'Concentrations totales avant et après traitement :$$\\begin{aligned} c_i &= \\dfrac{25}{10^4} = 2{,}5 \\times 10^{-3}\\ \\text{mol/L} \\\\[8pt] c_f &= \\dfrac{10}{10^4} = 1{,}0 \\times 10^{-3}\\ \\text{mol/L} \\end{aligned}$$',
            'Volume traité, en litres : $V = 100$ m³ $= 1{,}00 \\times 10^5$ L.',
            'Quantité d\'ions retenus :$$\\begin{aligned} n &= (c_i - c_f) \\times V \\\\[8pt] n &= 1{,}5 \\times 10^{-3} \\times 1{,}00 \\times 10^5 \\\\[8pt] n &= 150\\ \\text{mol} \\end{aligned}$$',
            'La résine a bien retenu 150 mol d\'ions calcium et magnésium.'
          ]
        },
        {
          enonce: 'La résine a retenu 150 mol d\'ions $\\text{Ca}^{2+}$ et $\\text{Mg}^{2+}$. Pour chacun de ces ions, elle a libéré deux ions $\\text{Na}^+$. Les masses molaires sont de 23,0 g/mol pour Na et de 35,5 g/mol pour Cl.<br/><br/><strong>Présente ta démarche, puis calcule la masse théorique de chlorure de sodium nécessaire pour régénérer la résine.</strong>',
          points: 2,
          correction: [
            '<strong>Démarche.</strong> On cherche la quantité d\'ions $\\text{Na}^+$ perdus, puis la quantité de NaCl qui les apporte, puis sa masse avec la masse molaire.',
            'Ions sodium à remplacer :$$\\begin{aligned} n(\\text{Na}^+) &= 2 \\times 150 = 300\\ \\text{mol} \\end{aligned}$$',
            'Une mole de NaCl apporte une mole d\'ions $\\text{Na}^+$ :$$\\begin{aligned} n(\\text{NaCl}) &= 300\\ \\text{mol} \\end{aligned}$$',
            'Masse molaire du chlorure de sodium :$$\\begin{aligned} M &= 23{,}0 + 35{,}5 \\\\[8pt] M &= 58{,}5\\ \\text{g/mol} \\end{aligned}$$',
            'Masse de chlorure de sodium :$$\\begin{aligned} m &= n(\\text{NaCl}) \\times M \\\\[8pt] m &= 300 \\times 58{,}5 \\\\[8pt] m &= 17\\,550\\ \\text{g} \\end{aligned}$$',
            'Il faut environ 17,6 kg de sel. C\'est un minimum théorique : un adoucisseur réel en consomme davantage.'
          ]
        }
      ]
    },
    {
      titre: 'Panneaux solaires thermiques',
      intro: 'L\'eau glycolée des trois panneaux solaires chauffe un ballon d\'eau chaude sanitaire placé au rez-de-chaussée. La purge P, au point le plus haut du circuit, est 12,0 m au-dessus de l\'alimentation A.',
      questions: [
        {
          enonce: 'À l\'arrêt, le circuit est rempli d\'eau glycolée de masse volumique $1{,}02 \\times 10^3$ kg/m³. La pression absolue au point A est de 3,0 bar et la pression atmosphérique de 1,00 bar. On prend $g = 9{,}81$ m/s².<br/><br/>Pour que l\'air sorte par la purge, la pression au point P doit être supérieure à la pression atmosphérique.<br/><br/><strong>Montre que cette condition est remplie.</strong>',
          documents: [3],
          points: 2,
          correction: [
            'Différence de pression entre A et P, dans un fluide au repos :$$\\begin{aligned} \\Delta p &= \\rho \\times g \\times h \\\\[8pt] \\Delta p &= 1{,}02 \\times 10^3 \\times 9{,}81 \\times 12{,}0 \\\\[8pt] \\Delta p &= 1{,}20 \\times 10^5\\ \\text{Pa} = 1{,}20\\ \\text{bar} \\end{aligned}$$',
            'La pression diminue quand on monte :$$\\begin{aligned} p_P &= p_A - \\Delta p \\\\[8pt] p_P &= 3{,}0 - 1{,}20 \\\\[8pt] p_P &= 1{,}8\\ \\text{bar} \\end{aligned}$$',
            'La pression au point P, 1,8 bar, est supérieure à 1,00 bar : la condition est remplie.'
          ]
        },
        {
          enonce: 'Le rayonnement solaire apporte 700 W par m² de surface absorbante. L\'eau glycolée des trois panneaux reçoit 2,31 kW.<br/><br/><strong>Calcule le rendement des panneaux solaires.</strong>',
          documents: [3],
          points: 1,
          correction: [
            'Puissance solaire reçue par les trois surfaces absorbantes :$$\\begin{aligned} P_{\\text{solaire}} &= 700 \\times 3 \\times 1{,}8 \\\\[8pt] P_{\\text{solaire}} &= 3{,}78 \\times 10^3\\ \\text{W} \\end{aligned}$$',
            'Rendement :$$\\begin{aligned} \\eta &= \\dfrac{P_r}{P_{\\text{solaire}}} \\\\[8pt] \\eta &= \\dfrac{2{,}31}{3{,}78} \\\\[8pt] \\eta &= 0{,}61 \\end{aligned}$$',
            'Les panneaux transmettent à l\'eau glycolée 61 % de l\'énergie solaire reçue.'
          ]
        }
      ]
    },
    {
      titre: 'Bruit de la pompe à chaleur',
      intro: 'Le niveau sonore à proximité de la pompe à chaleur en fonctionnement est de 90 dB(A). Un agent d\'entretien doit intervenir près de la machine.',
      questions: [
        {
          enonce: '<strong>Explique l\'intérêt de mesurer le niveau sonore en dB(A) plutôt qu\'en dB.</strong>',
          points: 0.5,
          correction: [
            'L\'oreille humaine n\'est pas aussi sensible à toutes les fréquences : elle perçoit moins bien les sons graves.',
            'La pondération A corrige la mesure pour tenir compte de cette sensibilité. Le résultat en dB(A) représente mieux le bruit réellement perçu.'
          ]
        },
        {
          enonce: '<strong>Compare le niveau sonore à la valeur limite d\'exposition, puis propose, par ordre de priorité, des mesures de prévention pour l\'agent.</strong>',
          documents: [4],
          points: 1.5,
          correction: [
            'Le niveau, 90 dB(A), dépasse la valeur limite de 87 dB(A). Un agent ne peut pas travailler une journée entière à cet endroit sans protection. La prévention commence d\'ailleurs plus tôt : l\'employeur doit agir dès 80 dB(A).',
            '1. <strong>Supprimer l\'exposition</strong> : arrêter la pompe à chaleur pendant l\'intervention, ou déplacer le poste de travail.',
            '2. <strong>Réduire le bruit à la source et protéger tout le monde</strong> : capot acoustique, écran, plots antivibratiles, machine moins bruyante.',
            '3. <strong>En complément</strong> : limiter la durée de présence, former l\'agent et lui fournir des protections auditives individuelles.'
          ]
        }
      ]
    }
  ]
});
