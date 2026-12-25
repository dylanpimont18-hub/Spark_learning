/* =========================================================
   Spark Learning – data/sujets/physique-sujet-2023.js
   Sujet d'entraînement de physique-chimie : centre aquatique à thermofrigopompe
   ========================================================= */

window.SUJETS.push({
  id: 'physique-sujet-2023',
  subject: 'physique',
  title: 'Centre aquatique à thermofrigopompe',
  resume: 'Pompe à chaleur, bruit, adoucissement de l\'eau et choix d\'une pompe pour un centre aquatique économe en énergie.',
  source: 'D\'après le sujet de BTS FED, session 2023',
  mention: 'Certaines valeurs de la correction diffèrent du corrigé officiel : elles ont été recalculées.',
  presentation: 'Un centre aquatique a été conçu pour offrir un bon confort aux baigneurs en consommant peu d\'énergie.<br/><br/>Une <strong>thermofrigopompe</strong> (TFP) produit en même temps du froid, qui déshumidifie l\'air, et du chaud, qui chauffe les bassins et l\'eau chaude sanitaire. Des chaudières complètent l\'installation.<br/><br/>Tu vérifies les performances de la machine, son niveau sonore, la qualité de l\'eau et le choix d\'une pompe.',
  documents: [
    {
      titre: 'Document 1. Cycle de la pompe à chaleur',
      html: `Le fluide frigorigène est le R410A. Il subit les transformations suivantes :<ul><li>de A à B : la vapeur saturée à 0 °C se réchauffe à pression constante jusqu'à 5 °C ;</li><li>de B à C : compression isentropique jusqu'à 70 °C et 28 bar ;</li><li>de C à D : refroidissement, puis condensation complète à pression constante ;</li><li>de D à E : détente isenthalpique jusqu'à 0 °C ;</li><li>de E à A : évaporation à pression constante.</li></ul>
        <svg viewBox="0 0 360 300" role="img" aria-labelledby="sp23-ph-t sp23-ph-d">
          <title id="sp23-ph-t">Diagramme enthalpique du R410A</title>
          <desc id="sp23-ph-d">Axes pression et enthalpie massique, avec la courbe de saturation du fluide. Aucun cycle n'est tracé.</desc>
          <path class="axe" opacity="0.3" d="M46.0 30V256M67.7 30V256M89.4 30V256M111.1 30V256M132.9 30V256M154.6 30V256M176.3 30V256M198.0 30V256M219.7 30V256M241.4 30V256M263.1 30V256M284.9 30V256M306.6 30V256M328.3 30V256M350.0 30V256M46 256.0H350M46 213.4H350M46 174.1H350M46 121.7H350M46 69.6H350M46 30.0H350"/>
          <path class="axe" d="M46 24V256H350"/>
          <text class="texte-doux" x="46" y="273" font-size="13" text-anchor="middle">150</text>
          <text class="texte-doux" x="89.4" y="273" font-size="13" text-anchor="middle">200</text>
          <text class="texte-doux" x="132.9" y="273" font-size="13" text-anchor="middle">250</text>
          <text class="texte-doux" x="176.3" y="273" font-size="13" text-anchor="middle">300</text>
          <text class="texte-doux" x="219.7" y="273" font-size="13" text-anchor="middle">350</text>
          <text class="texte-doux" x="263.1" y="273" font-size="13" text-anchor="middle">400</text>
          <text class="texte-doux" x="306.6" y="273" font-size="13" text-anchor="middle">450</text>
          <text class="texte-doux" x="350" y="273" font-size="13" text-anchor="middle">500</text>
          <text class="texte-doux" x="40" y="260.5" font-size="13" text-anchor="end">3</text>
          <text class="texte-doux" x="40" y="217.9" font-size="13" text-anchor="end">5</text>
          <text class="texte-doux" x="40" y="178.6" font-size="13" text-anchor="end">8</text>
          <text class="texte-doux" x="40" y="126.2" font-size="13" text-anchor="end">15</text>
          <text class="texte-doux" x="40" y="74.1" font-size="13" text-anchor="end">28</text>
          <text class="texte-doux" x="40" y="34.5" font-size="13" text-anchor="end">45</text>
          <text class="texte-doux" x="6" y="16" font-size="13">Pression (bar)</text>
          <text class="texte-doux" x="350" y="294" font-size="13" text-anchor="end">Enthalpie massique h (kJ/kg)</text>
          <path class="trait-doux" d="M54.6 256.0L58.1 246.6L61.7 237.2L65.4 227.8L69.3 218.3L73.3 208.9L77.4 199.5L81.7 190.1L86.2 180.7L90.8 171.2L95.7 161.8L100.7 152.4L105.9 143.0L111.4 133.6L117.1 124.2L123.1 114.8L129.4 105.3L136.1 95.9L143.2 86.5L150.7 77.1L158.7 67.7L167.5 58.2L177.2 48.8L188.4 39.4L202.9 30.0"/>
          <path class="trait-doux" d="M272.7 256.0L273.8 246.6L274.9 237.2L275.9 227.8L277.0 218.3L278.1 208.9L279.1 199.5L280.1 190.1L281.1 180.7L282.0 171.2L282.9 161.8L283.7 152.4L284.5 143.0L285.1 133.6L285.6 124.2L286.0 114.8L286.1 105.3L286.0 95.9L285.6 86.5L284.8 77.1L283.4 67.7L281.2 58.2L277.8 48.8L272.5 39.4L262.9 30.0"/>
        </svg>`
    },
    {
      titre: 'Document 2. Propriétés du R410A',
      html: 'Valeurs relevées sur le diagramme du fluide, à quelques kJ/kg près.<table><thead><tr><th>État</th><th>P (bar)</th><th>T (°C)</th><th>h (kJ/kg)</th></tr></thead><tbody><tr><td>Vapeur saturée</td><td>8,0</td><td>0</td><td>420</td></tr><tr><td>Vapeur surchauffée</td><td>8,0</td><td>5</td><td>430</td></tr><tr><td>Vapeur surchauffée</td><td>28</td><td>70</td><td>460</td></tr><tr><td>Vapeur saturée</td><td>28</td><td>46</td><td>424</td></tr><tr><td>Liquide saturé</td><td>28</td><td>46</td><td>275</td></tr></tbody></table>'
    },
    {
      titre: 'Document 3. Fiche technique de la pompe à chaleur',
      html: 'Machine eau/eau. Côté froid, l\'eau passe de 10 °C à 7 °C.<table><thead><tr><th>Eau chaude produite</th><th>Puissance calorifique (kW)</th><th>COP</th></tr></thead><tbody><tr><td>de 30 °C à 35 °C</td><td>89,0</td><td>5,46</td></tr><tr><td>de 40 °C à 45 °C</td><td>84,8</td><td>4,27</td></tr><tr><td>de 47 °C à 55 °C</td><td>81,0</td><td>3,51</td></tr></tbody></table>'
    },
    {
      titre: 'Document 4. Niveaux sonores',
      html: 'Niveaux mesurés près de la thermofrigopompe et pondération A, par bande d\'octave :<table><thead><tr><th>Fréquence (Hz)</th><th>125</th><th>250</th><th>500</th><th>1 000</th><th>2 000</th><th>4 000</th></tr></thead><tbody><tr><td>Niveau (dB)</td><td>64</td><td>71</td><td>72</td><td>69</td><td>66</td><td>57</td></tr><tr><td>Pondération A (dB)</td><td>−16,1</td><td>−8,1</td><td>−3,2</td><td>0</td><td>+1,2</td><td>+1,0</td></tr></tbody></table>Niveau total de plusieurs bandes :$$N_{\\text{tot}} = 10 \\times \\log\\left(\\sum 10^{\\frac{N_i}{10}}\\right)$$Consigne de sécurité du site : un protecteur individuel contre le bruit est mis à disposition à partir de 80 dB(A).'
    },
    {
      titre: 'Document 5. Analyses de l\'eau',
      html: '<table><thead><tr><th>Eau</th><th>pH</th><th>TH (°f)</th></tr></thead><tbody><tr><td>Eau de ville</td><td>8,0</td><td>à calculer</td></tr><tr><td>Eau adoucie</td><td>8,7</td><td>0,0</td></tr><tr><td>Circuit chaud</td><td>9,1</td><td>11,0</td></tr><tr><td>Circuit froid</td><td>9,3</td><td>12,0</td></tr></tbody></table>Eau de ville : 68,0 mg/L d\'ions calcium et 12,1 mg/L d\'ions magnésium.<br/>Masses molaires : Ca : 40,1 g/mol ; Mg : 24,3 g/mol.'
    },
    {
      titre: 'Document 6. Titre hydrotimétrique',
      html: 'Le titre hydrotimétrique $TH$, ou dureté, s\'exprime en degrés français (°f) :$$TH = \\left([\\text{Ca}^{2+}] + [\\text{Mg}^{2+}]\\right) \\times 10^4$$Les concentrations sont en mol/L.<table><thead><tr><th>TH (°f)</th><th>Eau</th></tr></thead><tbody><tr><td>0 à 7</td><td>très douce</td></tr><tr><td>7 à 15</td><td>douce</td></tr><tr><td>15 à 30</td><td>plutôt dure</td></tr><tr><td>30 à 40</td><td>dure</td></tr><tr><td>plus de 40</td><td>très dure</td></tr></tbody></table>'
    },
    {
      titre: 'Document 7. Domaines de fonctionnement de quatre pompes',
      html: `La vitesse de rotation des pompes A à D est variable. Chaque courbe limite, avec les axes, le domaine où une pompe peut fonctionner. Les domaines se recouvrent : si plusieurs pompes conviennent, on choisit la plus petite.
        <svg viewBox="0 0 360 300" role="img" aria-labelledby="sp23-po-t sp23-po-d">
          <title id="sp23-po-t">Domaines de fonctionnement des pompes A, B, C et D</title>
          <desc id="sp23-po-d">Hauteur manométrique en fonction du débit. Les quatre domaines s'emboîtent, de la pompe A, la plus petite, à la pompe D, la plus grande.</desc>
          <path class="axe" opacity="0.3" d="M62.1 30V256M84.3 30V256M106.4 30V256M128.6 30V256M150.7 30V256M172.9 30V256M195.0 30V256M217.1 30V256M239.3 30V256M261.4 30V256M283.6 30V256M305.7 30V256M327.9 30V256M350.0 30V256M40 218.3H350M40 180.7H350M40 143.0H350M40 105.3H350M40 67.7H350M40 30.0H350"/>
          <path class="axe" d="M40 24V256H350"/>
          <text class="texte-doux" x="40" y="273" font-size="13" text-anchor="middle">0</text>
          <text class="texte-doux" x="84.3" y="273" font-size="13" text-anchor="middle">20</text>
          <text class="texte-doux" x="128.6" y="273" font-size="13" text-anchor="middle">40</text>
          <text class="texte-doux" x="172.9" y="273" font-size="13" text-anchor="middle">60</text>
          <text class="texte-doux" x="217.1" y="273" font-size="13" text-anchor="middle">80</text>
          <text class="texte-doux" x="261.4" y="273" font-size="13" text-anchor="middle">100</text>
          <text class="texte-doux" x="305.7" y="273" font-size="13" text-anchor="middle">120</text>
          <text class="texte-doux" x="350" y="273" font-size="13" text-anchor="middle">140</text>
          <text class="texte-doux" x="34" y="260.5" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="34" y="222.8" font-size="13" text-anchor="end">5</text>
          <text class="texte-doux" x="34" y="185.2" font-size="13" text-anchor="end">10</text>
          <text class="texte-doux" x="34" y="147.5" font-size="13" text-anchor="end">15</text>
          <text class="texte-doux" x="34" y="109.8" font-size="13" text-anchor="end">20</text>
          <text class="texte-doux" x="34" y="72.2" font-size="13" text-anchor="end">25</text>
          <text class="texte-doux" x="34" y="34.5" font-size="13" text-anchor="end">30</text>
          <path class="trait" d="M40.0 37.5L51.1 37.5L71.0 82.7L84.3 97.8L97.6 124.2L106.4 150.5L112.0 165.6L99.8 195.7L83.2 225.9L64.4 248.5"/>
          <path class="trait" d="M119.7 30.0L150.7 52.6L175.1 82.7L150.7 139.2L128.6 180.7L95.4 222.1L68.8 248.5"/>
          <path class="trait" d="M40.0 60.1L124.1 60.1L172.9 80.5L212.7 109.1L239.3 146.8L230.4 180.7L195.0 214.6L161.8 231.9L121.9 244.7L84.3 248.5"/>
          <path class="trait" d="M40.0 97.8L133.0 97.8L210.5 112.9L261.4 127.9L305.7 150.5L334.5 173.1L261.4 210.8L195.0 233.4L139.6 247.0L106.4 248.5"/>
          <text class="accent" x="97.6" y="177.1" font-size="13" text-anchor="middle">A</text>
          <text class="accent" x="137.4" y="128.2" font-size="13" text-anchor="middle">B</text>
          <text class="accent" x="217.1" y="169.6" font-size="13" text-anchor="middle">C</text>
          <text class="accent" x="288" y="177.1" font-size="13" text-anchor="middle">D</text>
          <text class="texte-doux" x="6" y="16" font-size="13">Hauteur manométrique (m)</text>
          <text class="texte-doux" x="350" y="294" font-size="13" text-anchor="end">Débit (m³/h)</text>
        </svg>`
    }
  ],
  parties: [
    {
      titre: 'Efficacité de la pompe à chaleur',
      intro: 'Une pompe à chaleur électrique assure une partie du chauffage des bassins. On veut comparer le COP de son cycle théorique à celui de la fiche technique, quand elle chauffe l\'eau de 30 °C à 35 °C.',
      questions: [
        {
          enonce: '<strong>Recopie le tableau suivant et complète-le.</strong><table><thead><tr><th>Point</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr></thead><tbody><tr><td>T (°C)</td><td>0</td><td>5</td><td>70</td><td>?</td><td>?</td></tr><tr><td>P (bar)</td><td>8,0</td><td>?</td><td>?</td><td>?</td><td>?</td></tr><tr><td>h (kJ/kg)</td><td>?</td><td>?</td><td>?</td><td>?</td><td>?</td></tr></tbody></table>',
          documents: [0, 1],
          points: 1.5,
          correction: [
            'Pressions : le réchauffement de A à B et l\'évaporation de E à A se font à 8,0 bar. La condensation de C à D se fait à 28 bar.',
            'Températures : en D, le liquide est saturé à 28 bar, donc à 46 °C. En E, l\'énoncé donne 0 °C.',
            'Enthalpies : le document 2 donne $h$ en A, B, C et D. La détente est isenthalpique, donc $h_{\\text{E}} = h_{\\text{D}}$.<table><thead><tr><th>Point</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr></thead><tbody><tr><td>T (°C)</td><td>0</td><td>5</td><td>70</td><td>46</td><td>0</td></tr><tr><td>P (bar)</td><td>8,0</td><td>8,0</td><td>28</td><td>28</td><td>8,0</td></tr><tr><td>h (kJ/kg)</td><td>420</td><td>430</td><td>460</td><td>275</td><td>275</td></tr></tbody></table>'
          ]
        },
        {
          enonce: '<strong>Reproduis l\'allure du diagramme du document 1 et trace le cycle, avec son sens de parcours.</strong>',
          documents: [0, 1],
          points: 2,
          correction: [
            `On place les cinq points avec leur pression et leur enthalpie, puis on les relie :
        <svg viewBox="0 0 360 300" role="img" aria-labelledby="sp23-cy-t sp23-cy-d">
          <title id="sp23-cy-t">Cycle de la pompe à chaleur au R410A</title>
          <desc id="sp23-cy-d">Cycle fermé A, B, C, D, E entre 8 bar et 28 bar. A est sur la courbe de vapeur saturée, D sur la courbe de liquide saturé. Deux flèches indiquent le sens de parcours.</desc>
          <path class="axe" opacity="0.3" d="M46.0 30V256M67.7 30V256M89.4 30V256M111.1 30V256M132.9 30V256M154.6 30V256M176.3 30V256M198.0 30V256M219.7 30V256M241.4 30V256M263.1 30V256M284.9 30V256M306.6 30V256M328.3 30V256M350.0 30V256M46 256.0H350M46 213.4H350M46 174.1H350M46 121.7H350M46 69.6H350M46 30.0H350"/>
          <path class="axe" d="M46 24V256H350"/>
          <text class="texte-doux" x="46" y="273" font-size="13" text-anchor="middle">150</text>
          <text class="texte-doux" x="89.4" y="273" font-size="13" text-anchor="middle">200</text>
          <text class="texte-doux" x="132.9" y="273" font-size="13" text-anchor="middle">250</text>
          <text class="texte-doux" x="176.3" y="273" font-size="13" text-anchor="middle">300</text>
          <text class="texte-doux" x="219.7" y="273" font-size="13" text-anchor="middle">350</text>
          <text class="texte-doux" x="263.1" y="273" font-size="13" text-anchor="middle">400</text>
          <text class="texte-doux" x="306.6" y="273" font-size="13" text-anchor="middle">450</text>
          <text class="texte-doux" x="350" y="273" font-size="13" text-anchor="middle">500</text>
          <text class="texte-doux" x="40" y="260.5" font-size="13" text-anchor="end">3</text>
          <text class="texte-doux" x="40" y="217.9" font-size="13" text-anchor="end">5</text>
          <text class="texte-doux" x="40" y="178.6" font-size="13" text-anchor="end">8</text>
          <text class="texte-doux" x="40" y="126.2" font-size="13" text-anchor="end">15</text>
          <text class="texte-doux" x="40" y="74.1" font-size="13" text-anchor="end">28</text>
          <text class="texte-doux" x="40" y="34.5" font-size="13" text-anchor="end">45</text>
          <text class="texte-doux" x="6" y="16" font-size="13">Pression (bar)</text>
          <text class="texte-doux" x="350" y="294" font-size="13" text-anchor="end">Enthalpie massique h (kJ/kg)</text>
          <path class="trait-doux" d="M54.6 256.0L58.1 246.6L61.7 237.2L65.4 227.8L69.3 218.3L73.3 208.9L77.4 199.5L81.7 190.1L86.2 180.7L90.8 171.2L95.7 161.8L100.7 152.4L105.9 143.0L111.4 133.6L117.1 124.2L123.1 114.8L129.4 105.3L136.1 95.9L143.2 86.5L150.7 77.1L158.7 67.7L167.5 58.2L177.2 48.8L188.4 39.4L202.9 30.0"/>
          <path class="trait-doux" d="M272.7 256.0L273.8 246.6L274.9 237.2L275.9 227.8L277.0 218.3L278.1 208.9L279.1 199.5L280.1 190.1L281.1 180.7L282.0 171.2L282.9 161.8L283.7 152.4L284.5 143.0L285.1 133.6L285.6 124.2L286.0 114.8L286.1 105.3L286.0 95.9L285.6 86.5L284.8 77.1L283.4 67.7L281.2 58.2L277.8 48.8L272.5 39.4L262.9 30.0"/>
          <path class="trait" d="M280.5 174.1L289.2 174.1L315.3 69.6L154.6 69.6L154.6 174.1Z"/>
          <circle class="point" cx="280.5" cy="174.1" r="4"/>
          <text class="texte" x="275.5" y="191.1" font-size="13" text-anchor="end">A</text>
          <circle class="point" cx="289.2" cy="174.1" r="4"/>
          <text class="texte" x="294.2" y="191.1" font-size="13">B</text>
          <circle class="point" cx="315.3" cy="69.6" r="4"/>
          <text class="texte" x="322.3" y="64.6" font-size="13">C</text>
          <circle class="point" cx="154.6" cy="69.6" r="4"/>
          <text class="texte" x="151.6" y="61.6" font-size="13" text-anchor="end">D</text>
          <circle class="point" cx="154.6" cy="174.1" r="4"/>
          <text class="texte" x="150.6" y="191.1" font-size="13" text-anchor="end">E</text>
          <path class="trait" d="M237.1 69.6l8 -4.500M237.1 69.6l8 4.500"/>
          <path class="trait" d="M219.7 174.1l-8 -4.500M219.7 174.1l-8 4.500"/>
        </svg>`,
            'Le point A est sur la branche droite de la courbe (vapeur saturée), le point D sur la branche gauche (liquide saturé). La détente de D à E est verticale. Le cycle est parcouru dans le sens inverse des aiguilles d\'une montre.'
          ]
        },
        {
          enonce: 'Le client demande : « Que représente le COP d\'une pompe à chaleur ? »<br/><br/><strong>Rédige une réponse simple, pour une personne non spécialiste.</strong>',
          points: 1,
          correction: [
            'Exemple de réponse :<br/><br/>« Le COP, ou coefficient de performance, compare la chaleur fournie par la pompe à chaleur à l\'électricité qu\'elle consomme. Avec un COP de 5, la machine fournit 5 kWh de chaleur pour 1 kWh d\'électricité. Les 4 autres kWh sont pris gratuitement dans le milieu à refroidir, ici l\'eau du circuit froid. Plus le COP est grand, moins la machine coûte cher à utiliser. »'
          ]
        },
        {
          enonce: '<strong>Calcule l\'énergie massique $Q_{\\text{CD}}$ reçue par le fluide dans le condenseur. Explique son signe.</strong>',
          documents: [1],
          points: 1,
          correction: [
            'À pression constante, l\'énergie reçue est la variation d\'enthalpie :$$\\begin{aligned} Q_{\\text{CD}} &= h_{\\text{D}} - h_{\\text{C}} \\\\[8pt] Q_{\\text{CD}} &= 275 - 460 \\\\[8pt] Q_{\\text{CD}} &= -185 \\ \\text{kJ/kg} \\end{aligned}$$Le signe est <strong>négatif</strong> : le fluide cède de la chaleur à l\'eau à chauffer.'
          ]
        },
        {
          enonce: '<strong>Relève la puissance calorifique de la machine, puis montre que le débit massique du fluide est d\'environ 0,5 kg/s.</strong>',
          documents: [2],
          points: 1,
          correction: [
            'Pour de l\'eau chauffée de 30 °C à 35 °C, la fiche donne $P_{\\text{cond}} = 89{,}0\\ \\text{kW}$.',
            'Le condenseur libère 185 kJ par kilogramme de fluide :$$\\begin{aligned} q_m &= \\dfrac{P_{\\text{cond}}}{|Q_{\\text{CD}}|} \\\\[8pt] q_m &= \\dfrac{89{,}0}{185} \\\\[8pt] q_m &\\approx 0{,}48 \\ \\text{kg/s} \\end{aligned}$$Le débit est bien proche de 0,5 kg/s.'
          ]
        },
        {
          enonce: 'Le compresseur fournit au fluide un travail massique de 30 kJ/kg.<br/><br/><strong>Calcule la puissance reçue par le fluide dans le compresseur, puis le COP du cycle. Compare-le à celui de la fiche technique.</strong>',
          documents: [2],
          points: 2,
          correction: [
            'Puissance reçue par le fluide :$$\\begin{aligned} P_{\\text{comp}} &= q_m \\times w \\\\[8pt] P_{\\text{comp}} &= 0{,}48 \\times 30 \\\\[8pt] P_{\\text{comp}} &\\approx 14{,}4 \\ \\text{kW} \\end{aligned}$$',
            'COP du cycle :$$\\begin{aligned} COP &= \\dfrac{P_{\\text{cond}}}{P_{\\text{comp}}} \\\\[8pt] COP &= \\dfrac{89{,}0}{14{,}4} \\\\[8pt] COP &\\approx 6{,}2 \\end{aligned}$$',
            'La fiche technique annonce 5,46. Le COP du cycle est plus élevé, car ce cycle est idéal : compression isentropique, sans pertes mécaniques ni électriques. La machine réelle consomme plus d\'électricité pour la même chaleur fournie.'
          ]
        }
      ]
    },
    {
      titre: 'Protection contre le bruit',
      intro: 'Des techniciens interviennent dans le local de la thermofrigopompe. Il faut savoir s\'ils ont besoin d\'un protecteur contre le bruit.',
      questions: [
        {
          enonce: '<strong>Explique l\'intérêt de mesurer un niveau sonore en dB(A) plutôt qu\'en dB.</strong>',
          points: 1,
          correction: [
            'L\'oreille humaine n\'est pas aussi sensible à toutes les fréquences : elle perçoit moins bien les sons graves.<br/><br/>La pondération A corrige le niveau de chaque bande de fréquence pour en tenir compte. Le résultat, en dB(A), représente mieux le <strong>bruit perçu</strong>.'
          ]
        },
        {
          enonce: '<strong>Calcule le niveau pondéré de chaque bande d\'octave, puis le niveau total $N_{\\text{tot}}$, en dB(A).</strong>',
          documents: [3],
          points: 2,
          correction: [
            'On ajoute la pondération A au niveau de chaque bande :<table><thead><tr><th>Fréquence (Hz)</th><th>125</th><th>250</th><th>500</th><th>1 000</th><th>2 000</th><th>4 000</th></tr></thead><tbody><tr><td>Niveau (dB(A))</td><td>47,9</td><td>62,9</td><td>68,8</td><td>69,0</td><td>67,2</td><td>58,0</td></tr></tbody></table>',
            'Niveau total :$$\\begin{aligned} N_{\\text{tot}} &= 10 \\times \\log(10^{4{,}79} + 10^{6{,}29} \\\\[8pt] &\\quad + 10^{6{,}88} + 10^{6{,}90} \\\\[8pt] &\\quad + 10^{6{,}72} + 10^{5{,}80}) \\end{aligned}$$$$\\begin{aligned} N_{\\text{tot}} &= 10 \\times \\log(2{,}34 \\times 10^7) \\\\[8pt] N_{\\text{tot}} &\\approx 73{,}7 \\ \\text{dB(A)} \\end{aligned}$$La machine produit un niveau total d\'environ <strong>73,7 dB(A)</strong>. Les niveaux en décibels ne s\'additionnent jamais directement.'
          ]
        },
        {
          enonce: '<strong>Indique si un protecteur individuel doit être mis à la disposition des techniciens. Justifie.</strong>',
          documents: [3],
          points: 0.5,
          correction: [
            'Le niveau de 73,7 dB(A) est inférieur au seuil de 80 dB(A). Un protecteur contre le bruit <strong>n\'est pas nécessaire</strong> pour intervenir dans ce local.'
          ]
        }
      ]
    },
    {
      titre: 'Dureté et adoucissement de l\'eau',
      intro: 'Un laboratoire a analysé l\'eau de ville, l\'eau adoucie et l\'eau des deux circuits. Il recommande un TH de 8 °f au plus dans les circuits chaud et froid.',
      questions: [
        {
          enonce: '<strong>Montre par le calcul que l\'eau de ville est plutôt dure.</strong>',
          documents: [4, 5],
          points: 2,
          correction: [
            'Concentration en ions calcium :$$\\begin{aligned} [\\text{Ca}^{2+}] &= \\dfrac{68{,}0 \\times 10^{-3}}{40{,}1} \\\\[8pt] [\\text{Ca}^{2+}] &\\approx 1{,}70 \\times 10^{-3} \\ \\text{mol/L} \\end{aligned}$$',
            'Concentration en ions magnésium :$$\\begin{aligned} [\\text{Mg}^{2+}] &= \\dfrac{12{,}1 \\times 10^{-3}}{24{,}3} \\\\[8pt] [\\text{Mg}^{2+}] &\\approx 4{,}98 \\times 10^{-4} \\ \\text{mol/L} \\end{aligned}$$',
            'Titre hydrotimétrique :$$\\begin{aligned} TH &= (1{,}70 + 0{,}498) \\times 10^{-3} \\times 10^4 \\\\[8pt] TH &\\approx 22 \\ \\text{°f} \\end{aligned}$$Le TH est compris entre 15 et 30 °f : l\'eau de ville est <strong>plutôt dure</strong>.'
          ]
        },
        {
          enonce: '<strong>Rédige une note au gestionnaire : explique pourquoi une eau trop dure est gênante et comment fonctionne un adoucisseur à résine échangeuse d\'ions.</strong>',
          documents: [4],
          points: 1.5,
          correction: [
            'Exemple de note :<br/><br/>« Les analyses donnent un TH de 11,0 °f dans le circuit chaud et de 12,0 °f dans le circuit froid. La valeur maximale recommandée est de 8 °f. Il faut remplacer une partie de cette eau par de l\'eau adoucie.<br/><br/>Une eau trop dure dépose du tartre, surtout quand elle est chaude. Le tartre réduit le passage dans les tuyaux et gêne les échanges de chaleur : la consommation d\'énergie augmente et les équipements s\'usent plus vite.<br/><br/>Dans l\'adoucisseur, l\'eau traverse des billes de résine. La résine retient les ions calcium et magnésium et libère des ions sodium à la place. Quand elle est saturée, on la régénère avec de l\'eau très salée. »'
          ]
        },
        {
          enonce: 'On remplace une fraction $x$ de l\'eau du circuit chaud par de l\'eau adoucie, dont le TH est nul.<br/><br/><strong>Calcule la fraction minimale à remplacer pour atteindre 8 °f.</strong>',
          documents: [4],
          points: 1,
          correction: [
            'Après le remplacement, seule la fraction $1 - x$ de l\'ancienne eau apporte de la dureté :$$TH_{\\text{final}} = (1 - x) \\times 11{,}0$$',
            'On cherche $x$ pour un TH final de 8 °f :$$\\begin{aligned} 1 - x &= \\dfrac{8}{11{,}0} \\\\[8pt] x &= 1 - 0{,}727 \\\\[8pt] x &\\approx 0{,}273 \\end{aligned}$$Il faut remplacer au moins <strong>27,3 %</strong> de l\'eau du circuit chaud.'
          ]
        }
      ]
    },
    {
      titre: 'Pompe du réseau d\'eau chaude',
      intro: 'Le réseau demande un débit de 23 m³/h et une hauteur manométrique totale de 15 m. Dans ces conditions, la pompe absorbe une puissance de 1,1 kW. Le cahier des charges demande un rendement d\'au moins 80 %.<br/><br/>Données : $g = 9{,}81\\ \\text{N/kg}$ ; masse volumique de l\'eau : 1 000 kg/m³.',
      questions: [
        {
          enonce: '<strong>Place le point de fonctionnement sur le graphique et choisis la pompe.</strong>',
          documents: [6],
          points: 1.5,
          correction: [
            `On trace une verticale à 23 m³/h et une horizontale à 15 m :
        <svg viewBox="0 0 360 300" role="img" aria-labelledby="sp23-pc-t sp23-pc-d">
          <title id="sp23-pc-t">Point de fonctionnement sur les domaines des pompes</title>
          <desc id="sp23-pc-d">Une verticale à 23 mètres cubes par heure et une horizontale à 15 mètres se coupent dans le domaine de la pompe A.</desc>
          <path class="axe" opacity="0.3" d="M62.1 30V256M84.3 30V256M106.4 30V256M128.6 30V256M150.7 30V256M172.9 30V256M195.0 30V256M217.1 30V256M239.3 30V256M261.4 30V256M283.6 30V256M305.7 30V256M327.9 30V256M350.0 30V256M40 218.3H350M40 180.7H350M40 143.0H350M40 105.3H350M40 67.7H350M40 30.0H350"/>
          <path class="axe" d="M40 24V256H350"/>
          <text class="texte-doux" x="40" y="273" font-size="13" text-anchor="middle">0</text>
          <text class="texte-doux" x="84.3" y="273" font-size="13" text-anchor="middle">20</text>
          <text class="texte-doux" x="128.6" y="273" font-size="13" text-anchor="middle">40</text>
          <text class="texte-doux" x="172.9" y="273" font-size="13" text-anchor="middle">60</text>
          <text class="texte-doux" x="217.1" y="273" font-size="13" text-anchor="middle">80</text>
          <text class="texte-doux" x="261.4" y="273" font-size="13" text-anchor="middle">100</text>
          <text class="texte-doux" x="305.7" y="273" font-size="13" text-anchor="middle">120</text>
          <text class="texte-doux" x="350" y="273" font-size="13" text-anchor="middle">140</text>
          <text class="texte-doux" x="34" y="260.5" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="34" y="222.8" font-size="13" text-anchor="end">5</text>
          <text class="texte-doux" x="34" y="185.2" font-size="13" text-anchor="end">10</text>
          <text class="texte-doux" x="34" y="147.5" font-size="13" text-anchor="end">15</text>
          <text class="texte-doux" x="34" y="109.8" font-size="13" text-anchor="end">20</text>
          <text class="texte-doux" x="34" y="72.2" font-size="13" text-anchor="end">25</text>
          <text class="texte-doux" x="34" y="34.5" font-size="13" text-anchor="end">30</text>
          <path class="trait" d="M40.0 37.5L51.1 37.5L71.0 82.7L84.3 97.8L97.6 124.2L106.4 150.5L112.0 165.6L99.8 195.7L83.2 225.9L64.4 248.5"/>
          <path class="trait" d="M119.7 30.0L150.7 52.6L175.1 82.7L150.7 139.2L128.6 180.7L95.4 222.1L68.8 248.5"/>
          <path class="trait" d="M40.0 60.1L124.1 60.1L172.9 80.5L212.7 109.1L239.3 146.8L230.4 180.7L195.0 214.6L161.8 231.9L121.9 244.7L84.3 248.5"/>
          <path class="trait" d="M40.0 97.8L133.0 97.8L210.5 112.9L261.4 127.9L305.7 150.5L334.5 173.1L261.4 210.8L195.0 233.4L139.6 247.0L106.4 248.5"/>
          <text class="accent" x="97.6" y="177.1" font-size="13" text-anchor="middle">A</text>
          <text class="accent" x="137.4" y="128.2" font-size="13" text-anchor="middle">B</text>
          <text class="accent" x="217.1" y="169.6" font-size="13" text-anchor="middle">C</text>
          <text class="accent" x="288" y="177.1" font-size="13" text-anchor="middle">D</text>
          <text class="texte-doux" x="6" y="16" font-size="13">Hauteur manométrique (m)</text>
          <text class="texte-doux" x="350" y="294" font-size="13" text-anchor="end">Débit (m³/h)</text>
          <path class="froid" d="M90.9 256V143.0H40"/>
          <circle class="point" cx="90.9" cy="143.0" r="4"/>
        </svg>`,
            'Le point se trouve dans le domaine de la pompe A. Les pompes B, C et D conviendraient aussi, mais elles seraient surdimensionnées.<br/><br/>On choisit la <strong>pompe A</strong>.'
          ]
        },
        {
          enonce: 'La puissance fournie à l\'eau par la pompe est :$$P_{\\text{u}} = \\rho \\times g \\times q_v \\times H$$<strong>Calcule le rendement de la pompe et indique si le cahier des charges est respecté.</strong>',
          points: 2,
          correction: [
            'Débit en m³/s :$$\\begin{aligned} q_v &= \\dfrac{23}{3\\,600} \\\\[8pt] q_v &\\approx 6{,}39 \\times 10^{-3} \\ \\text{m³/s} \\end{aligned}$$',
            'Puissance fournie à l\'eau :$$\\begin{aligned} P_{\\text{u}} &= 1\\,000 \\times 9{,}81 \\times 6{,}39 \\times 10^{-3} \\times 15 \\\\[8pt] P_{\\text{u}} &\\approx 940 \\ \\text{W} \\end{aligned}$$',
            'Rendement :$$\\begin{aligned} \\eta &= \\dfrac{P_{\\text{u}}}{P_{\\text{a}}} \\\\[8pt] \\eta &= \\dfrac{940}{1\\,100} \\\\[8pt] \\eta &\\approx 0{,}85 \\end{aligned}$$Le rendement est d\'environ <strong>85 %</strong>, supérieur à 80 %. La pompe fournit le débit et la hauteur demandés : elle respecte les deux exigences.'
          ]
        }
      ]
    }
  ]
});
