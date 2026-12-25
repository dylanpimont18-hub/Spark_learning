/* =========================================================
   Spark Learning – data/sujets/physique-sujet-2025.js
   Sujet d'entraînement de physique-chimie : centre aquatique et déshumidification
   ========================================================= */

window.SUJETS.push({
  id: 'physique-sujet-2025',
  subject: 'physique',
  title: 'Centre aquatique et déshumidification',
  resume: 'Filtration, batterie électrique, pompe à chaleur et réseau hydraulique d\'un centre aquatique neuf.',
  source: 'D\'après le sujet de BTS FED, session 2025',
  mention: 'Certaines valeurs de la correction diffèrent du corrigé officiel : elles ont été recalculées.',
  presentation: 'Une ville proche de Lille construit un centre aquatique avec plusieurs bassins et un espace bien-être.<br/><br/>L\'air est traité par une <strong>centrale double flux</strong> et par une <strong>déshumidification thermodynamique</strong> : une pompe à chaleur (PAC) refroidit l\'air humide pour en retirer l\'eau, puis le réchauffe.<br/><br/>Tu étudies la centrale, la pompe à chaleur et l\'eau du réseau hydraulique.',
  documents: [
    {
      titre: 'Document 1. Filtres de la centrale double flux',
      html: '<table><thead><tr><th>Filtre</th><th>Vitesse de l\'air (m/s)</th><th>Perte de charge, filtre propre (Pa)</th><th>Perte de charge, filtre encrassé (Pa)</th></tr></thead><tbody><tr><td>Préfiltration, soufflage</td><td>1,7</td><td>35</td><td>150</td></tr><tr><td>Haute efficacité, soufflage</td><td>1,7</td><td>65</td><td>200</td></tr><tr><td>Préfiltration, reprise</td><td>1,7</td><td>35</td><td>150</td></tr></tbody></table>Débit d\'air au soufflage : 7 000 m³/h.'
    },
    {
      titre: 'Document 2. Batteries électriques',
      html: 'Alimentation en triphasé 230 V / 400 V, 50 Hz.<table><thead><tr><th>Puissance (kW)</th><th>Intensité (A)</th><th>Épingles</th><th>Couplage de chaque épingle</th></tr></thead><tbody><tr><td>15</td><td>21,6</td><td>1 × 15 kW</td><td>triangle</td></tr><tr><td>20</td><td>28,9</td><td>2 × 10 kW</td><td>triangle</td></tr><tr><td>26</td><td>37,5</td><td>2 × 13 kW</td><td>triangle</td></tr><tr><td>30</td><td>43,3</td><td>2 × 15 kW</td><td>triangle</td></tr></tbody></table>Une épingle est un ensemble de trois résistances identiques.'
    },
    {
      titre: 'Document 3. Raccordement d\'une épingle',
      html: `Les bornes 1 à 6 d'une épingle ne sont pas encore reliées au réseau.
        <svg viewBox="0 0 360 246" role="img" aria-labelledby="sp25-ep-t sp25-ep-d">
          <title id="sp25-ep-t">Trois résistances à raccorder à un réseau triphasé</title>
          <desc id="sp25-ep-d">Trois phases L1, L2 et L3 en haut. Trois résistances en dessous : la première est entre les bornes 1 et 6, la deuxième entre 2 et 4, la troisième entre 3 et 5.</desc>
          <path class="trait-doux" d="M40 34H340M40 60H340M40 86H340"/>
          <text class="texte" x="12" y="38" font-size="13">L1</text>
          <text class="texte" x="12" y="64" font-size="13">L2</text>
          <text class="texte" x="12" y="90" font-size="13">L3</text>
          <path class="trait" d="M140 150H110V165M102 165H118V199H102ZM110 199V236H300V214"/>
          <path class="trait" d="M220 150H190V165M182 165H198V199H182ZM190 199V214H140"/>
          <path class="trait" d="M300 150H270V165M262 165H278V199H262ZM270 199V214H220"/>
          <circle class="point" cx="140" cy="150" r="4"/>
          <circle class="point" cx="140" cy="214" r="4"/>
          <text class="accent" x="148" y="145" font-size="13">1</text>
          <text class="accent" x="148" y="210" font-size="13">4</text>
          <circle class="point" cx="220" cy="150" r="4"/>
          <circle class="point" cx="220" cy="214" r="4"/>
          <text class="accent" x="228" y="145" font-size="13">2</text>
          <text class="accent" x="228" y="210" font-size="13">5</text>
          <circle class="point" cx="300" cy="150" r="4"/>
          <circle class="point" cx="300" cy="214" r="4"/>
          <text class="accent" x="308" y="145" font-size="13">3</text>
          <text class="accent" x="308" y="210" font-size="13">6</text>
        </svg>`
    },
    {
      titre: 'Document 4. Déshumidification thermodynamique',
      html: `La batterie froide retire de l'eau de l'air. La batterie chaude, placée juste après, le réchauffe.
        <svg viewBox="0 0 360 276" role="img" aria-labelledby="sp25-de-t sp25-de-d">
          <title id="sp25-de-t">Déshumidification de l'air par une pompe à chaleur</title>
          <desc id="sp25-de-d">L'air repris traverse une batterie froide, alimentée par l'évaporateur à 7 et 12 °C, puis une batterie chaude, alimentée par le condenseur à 42 et 35 °C, avant d'être soufflé.</desc>
          <path class="trait-doux" d="M50 50H310V120H50Z"/>
          <path class="trait" d="M6 85H40M33 80L41 85L33 90M320 85H352M345 80L353 85L345 90"/>
          <path class="froid" d="M90 50H140V120H90ZM108 85H122"/>
          <path class="chaud" d="M220 50H270V120H220ZM238 85H252M245 78V92"/>
          <path class="froid" d="M100 120V200M95 160L100 152L105 160M130 120V200M125 154L130 162L135 154"/>
          <path class="chaud" d="M230 120V200M225 154L230 162L235 154M260 120V200M255 160L260 152L265 160"/>
          <path class="trait-doux" d="M66 200H294V248H66ZM180 200V248"/>
          <text class="texte" x="115" y="40" font-size="13" text-anchor="middle">Batterie froide</text>
          <text class="texte" x="245" y="40" font-size="13" text-anchor="middle">Batterie chaude</text>
          <text class="texte" x="4" y="70" font-size="13">Repris</text>
          <text class="texte" x="356" y="70" font-size="13" text-anchor="end">Soufflé</text>
          <text class="texte" x="92" y="162" font-size="13" text-anchor="end">7 °C</text>
          <text class="texte" x="138" y="162" font-size="13">12 °C</text>
          <text class="texte" x="222" y="162" font-size="13" text-anchor="end">35 °C</text>
          <text class="texte" x="268" y="162" font-size="13">42 °C</text>
          <text class="texte" x="123" y="229" font-size="13" text-anchor="middle">Évaporateur</text>
          <text class="texte" x="237" y="229" font-size="13" text-anchor="middle">Condenseur</text>
          <text class="texte-doux" x="180" y="268" font-size="13" text-anchor="middle">Pompe à chaleur</text>
        </svg><table><thead><tr><th>Équipement</th><th>Donnée</th></tr></thead><tbody><tr><td>Batterie froide</td><td>77 kW</td></tr><tr><td>Eau condensée sur la batterie froide</td><td>80 kg/h</td></tr><tr><td>Batterie chaude</td><td>88 kW</td></tr></tbody></table>`
    },
    {
      titre: 'Document 5. Cycle de la pompe à chaleur',
      html: `Cycle théorique du fluide R32 :
        <svg viewBox="0 0 360 300" role="img" aria-labelledby="sp25-ph-t sp25-ph-d">
          <title id="sp25-ph-t">Cycle théorique au R32 sur le diagramme enthalpique</title>
          <desc id="sp25-ph-d">Courbe de saturation et cycle fermé A, B, C, D entre environ 8 bar et 30 bar.</desc>
          <path class="axe" opacity="0.3" d="M46.0 30V256M62.9 30V256M79.8 30V256M96.7 30V256M113.6 30V256M130.4 30V256M147.3 30V256M164.2 30V256M181.1 30V256M198.0 30V256M214.9 30V256M231.8 30V256M248.7 30V256M265.6 30V256M282.4 30V256M299.3 30V256M316.2 30V256M333.1 30V256M350.0 30V256M46 256.0H350M46 215.0H350M46 177.2H350M46 126.7H350M46 71.0H350M46 30.0H350"/>
          <path class="axe" d="M46 24V256H350"/>
          <text class="texte-doux" x="46" y="273" font-size="13" text-anchor="middle">150</text>
          <text class="texte-doux" x="79.8" y="273" font-size="13" text-anchor="middle">200</text>
          <text class="texte-doux" x="147.3" y="273" font-size="13" text-anchor="middle">300</text>
          <text class="texte-doux" x="214.9" y="273" font-size="13" text-anchor="middle">400</text>
          <text class="texte-doux" x="282.4" y="273" font-size="13" text-anchor="middle">500</text>
          <text class="texte-doux" x="350" y="273" font-size="13" text-anchor="middle">600</text>
          <text class="texte-doux" x="40" y="260.5" font-size="13" text-anchor="end">3</text>
          <text class="texte-doux" x="40" y="219.5" font-size="13" text-anchor="end">5</text>
          <text class="texte-doux" x="40" y="181.7" font-size="13" text-anchor="end">8</text>
          <text class="texte-doux" x="40" y="131.2" font-size="13" text-anchor="end">15</text>
          <text class="texte-doux" x="40" y="75.5" font-size="13" text-anchor="end">30</text>
          <text class="texte-doux" x="40" y="34.5" font-size="13" text-anchor="end">50</text>
          <text class="texte-doux" x="6" y="16" font-size="13">Pression (bar)</text>
          <text class="texte-doux" x="350" y="294" font-size="13" text-anchor="end">Enthalpie massique h (kJ/kg)</text>
          <path class="trait-doux" d="M48.1 256.0L51.4 246.6L54.8 237.2L58.3 227.8L61.9 218.3L65.6 208.9L69.5 199.5L73.5 190.1L77.6 180.7L81.9 171.2L86.4 161.8L91.1 152.4L96.0 143.0L101.1 133.6L106.4 124.2L112.0 114.8L117.9 105.3L124.2 95.9L130.8 86.5L137.8 77.1L145.4 67.7L153.6 58.2L162.6 48.8L172.8 39.4L185.2 30.0"/>
          <path class="trait-doux" d="M287.3 256.0L288.0 246.6L288.8 237.2L289.5 227.8L290.2 218.3L290.8 208.9L291.4 199.5L292.0 190.1L292.5 180.7L293.0 171.2L293.4 161.8L293.7 152.4L293.8 143.0L293.9 133.6L293.8 124.2L293.5 114.8L293.0 105.3L292.2 95.9L291.0 86.5L289.5 77.1L287.3 67.7L284.4 58.2L280.5 48.8L274.9 39.4L266.4 30.0"/>
          <path class="trait" d="M292.6 175.9L329.7 71.0L143.3 71.0L143.3 175.9Z"/>
          <circle class="point" cx="292.6" cy="175.9" r="4"/>
          <text class="texte" x="296.6" y="192.9" font-size="13">A</text>
          <circle class="point" cx="329.7" cy="71.0" r="4"/>
          <text class="texte" x="335.7" y="65" font-size="13">B</text>
          <circle class="point" cx="143.3" cy="71.0" r="4"/>
          <text class="texte" x="140.3" y="63" font-size="13" text-anchor="end">C</text>
          <circle class="point" cx="143.3" cy="175.9" r="4"/>
          <text class="texte" x="139.3" y="192.9" font-size="13" text-anchor="end">D</text>
        </svg><table><thead><tr><th>Point</th><th>h (kJ/kg)</th></tr></thead><tbody><tr><td>A</td><td>515</td></tr><tr><td>B</td><td>570</td></tr><tr><td>C et D</td><td>295</td></tr></tbody></table>Température de changement d'état du R32 :<table><thead><tr><th>Pression (bar)</th><th>Température (°C)</th></tr></thead><tbody><tr><td>5</td><td>−14</td></tr><tr><td>8</td><td>0</td></tr><tr><td>15</td><td>21</td></tr><tr><td>25</td><td>40</td></tr><tr><td>30</td><td>48</td></tr><tr><td>35</td><td>55</td></tr></tbody></table>`
    },
    {
      titre: 'Document 6. Potentiels standard à 25 °C',
      html: '<table><thead><tr><th>Oxydant</th><th>Réducteur</th><th>E° (V)</th></tr></thead><tbody><tr><td>$\\text{Ag}^{+}$</td><td>$\\text{Ag}$</td><td>+0,80</td></tr><tr><td>$\\text{Cu}^{2+}$</td><td>$\\text{Cu}$</td><td>+0,34</td></tr><tr><td>$\\text{H}^{+}$</td><td>$\\text{H}_2$</td><td>0,00</td></tr><tr><td>$\\text{Fe}^{2+}$</td><td>$\\text{Fe}$</td><td>−0,44</td></tr><tr><td>$\\text{Zn}^{2+}$</td><td>$\\text{Zn}$</td><td>−0,76</td></tr><tr><td>$\\text{Al}^{3+}$</td><td>$\\text{Al}$</td><td>−1,66</td></tr></tbody></table><strong>Corrosion entre deux métaux.</strong> Deux métaux différents en contact avec de l\'eau se comportent comme une pile en court-circuit. Le métal du couple dont le potentiel est le plus bas cède des électrons : il est rongé. On admet que le phénomène est négligeable si l\'écart de potentiel est inférieur à 200 mV.'
    }
  ],
  parties: [
    {
      titre: 'Centrale double flux',
      intro: 'La centrale filtre l\'air, puis le réchauffe avec une batterie électrique. On cherche à détecter l\'encrassement du filtre et à estimer le coût du chauffage.',
      questions: [
        {
          enonce: 'Le filtre de préfiltration est placé dans un conduit horizontal de section constante. L\'air est considéré comme un fluide incompressible.<br/><br/><strong>Compare la vitesse de l\'air juste avant et juste après le filtre.</strong>',
          points: 0.5,
          correction: [
            'Le débit volumique se conserve : $q_v = v_1 \\times S = v_2 \\times S$.<br/>La section est la même, donc $v_1 = v_2$ : la vitesse est <strong>identique</strong> des deux côtés du filtre.'
          ]
        },
        {
          enonce: 'La relation de Bernoulli entre l\'entrée (1) et la sortie (2) du filtre s\'écrit, avec $\\Delta p_{\\text{c}}$ la perte de charge en pascals :$$\\begin{aligned} p_1 &+ \\rho g z_1 + \\dfrac{1}{2}\\rho v_1^2 \\\\[8pt] &= p_2 + \\rho g z_2 + \\dfrac{1}{2}\\rho v_2^2 + \\Delta p_{\\text{c}} \\end{aligned}$$<strong>Montre que mesurer la différence de pression permet de détecter un filtre encrassé.</strong>',
          points: 1.5,
          correction: [
            'Le conduit est horizontal, donc $z_1 = z_2$. La vitesse ne change pas, donc $v_1 = v_2$.',
            'Les termes d\'altitude et de vitesse se simplifient :$$\\Delta p_{\\text{c}} = p_1 - p_2$$',
            'La différence de pression mesurée est donc égale à la perte de charge du filtre. Quand le filtre s\'encrasse, l\'air passe plus difficilement : la perte de charge augmente, et la <strong>différence de pression mesurée augmente aussi</strong>.'
          ]
        },
        {
          enonce: '<strong>Relève la différence de pression à partir de laquelle le filtre de préfiltration est considéré comme encrassé.</strong>',
          documents: [0],
          points: 0.5,
          correction: [
            'Le document 1 indique <strong>150 Pa</strong> pour le filtre de préfiltration encrassé, contre 35 Pa quand il est propre.'
          ]
        },
        {
          enonce: 'La batterie choisie a une puissance de 20 kW. Elle comporte deux épingles, qui doivent recevoir la même tension.<br/><br/><strong>Indique s\'il faut brancher les deux épingles en série ou en parallèle. Justifie.</strong>',
          documents: [1],
          points: 0.5,
          correction: [
            'Il faut les brancher <strong>en parallèle</strong> (en dérivation) : deux récepteurs en parallèle sont soumis à la même tension. En série, la tension se partagerait entre les deux épingles.'
          ]
        },
        {
          enonce: '<strong>Recopie le schéma du document 3 et complète-le pour alimenter l\'épingle avec le couplage prévu. Indique la tension efficace aux bornes de chaque résistance.</strong>',
          documents: [1, 2],
          points: 2,
          correction: [
            'Le document 2 impose un couplage en <strong>triangle</strong> : chaque résistance est branchée entre deux phases.',
            `On relie chaque phase à une borne du haut, puis on pose trois barrettes verticales : 1 avec 4, 2 avec 5 et 3 avec 6.
        <svg viewBox="0 0 360 246" role="img" aria-labelledby="sp25-tr-t sp25-tr-d">
          <title id="sp25-tr-t">Couplage en triangle des trois résistances</title>
          <desc id="sp25-tr-d">La phase L1 est reliée aux bornes 1 et 4, la phase L2 aux bornes 2 et 5, la phase L3 aux bornes 3 et 6.</desc>
          <path class="trait-doux" d="M40 34H340M40 60H340M40 86H340"/>
          <text class="texte" x="12" y="38" font-size="13">L1</text>
          <text class="texte" x="12" y="64" font-size="13">L2</text>
          <text class="texte" x="12" y="90" font-size="13">L3</text>
          <path class="trait" d="M140 150H110V165M102 165H118V199H102ZM110 199V236H300V214"/>
          <path class="trait" d="M220 150H190V165M182 165H198V199H182ZM190 199V214H140"/>
          <path class="trait" d="M300 150H270V165M262 165H278V199H262ZM270 199V214H220"/>
          <path class="froid" d="M140 34V214"/>
          <circle class="point" cx="140" cy="34" r="3.500"/>
          <path class="froid" d="M220 60V214"/>
          <circle class="point" cx="220" cy="60" r="3.500"/>
          <path class="froid" d="M300 86V214"/>
          <circle class="point" cx="300" cy="86" r="3.500"/>
          <circle class="point" cx="140" cy="150" r="4"/>
          <circle class="point" cx="140" cy="214" r="4"/>
          <text class="accent" x="148" y="145" font-size="13">1</text>
          <text class="accent" x="148" y="210" font-size="13">4</text>
          <circle class="point" cx="220" cy="150" r="4"/>
          <circle class="point" cx="220" cy="214" r="4"/>
          <text class="accent" x="228" y="145" font-size="13">2</text>
          <text class="accent" x="228" y="210" font-size="13">5</text>
          <circle class="point" cx="300" cy="150" r="4"/>
          <circle class="point" cx="300" cy="214" r="4"/>
          <text class="accent" x="308" y="145" font-size="13">3</text>
          <text class="accent" x="308" y="210" font-size="13">6</text>
        </svg>`,
            'La première résistance est alors entre L1 et L3, la deuxième entre L2 et L1, la troisième entre L3 et L2. Chacune reçoit la tension entre deux phases, soit <strong>400 V</strong>.'
          ]
        },
        {
          enonce: '<strong>Calcule l\'intensité du courant de ligne qui alimente la batterie de 20 kW, puis compare-la à la documentation.</strong>',
          documents: [1],
          points: 1,
          correction: [
            'Les résistances ont un facteur de puissance égal à 1. En triphasé :$$P = \\sqrt{3} \\times U \\times I$$',
            'On isole l\'intensité :$$\\begin{aligned} I &= \\dfrac{P}{\\sqrt{3} \\times U} \\\\[8pt] I &= \\dfrac{20 \\times 10^3}{\\sqrt{3} \\times 400} \\\\[8pt] I &\\approx 28{,}9 \\ \\text{A} \\end{aligned}$$Le résultat est <strong>conforme</strong> à la documentation (28,9 A).'
          ]
        },
        {
          enonce: 'La batterie fonctionne 3 h 30 par jour pendant les 89 jours de l\'hiver. L\'électricité coûte 0,23 € par kWh.<br/><br/><strong>Calcule le coût de fonctionnement de la batterie pour l\'hiver.</strong>',
          points: 1,
          correction: [
            '3 h 30 correspondent à 3,5 h. Énergie consommée :$$\\begin{aligned} E &= P \\times t \\\\[8pt] E &= 20 \\times 3{,}5 \\times 89 \\\\[8pt] E &= 6\\,230 \\ \\text{kWh} \\end{aligned}$$',
            'Coût :$$\\begin{aligned} C &= 6\\,230 \\times 0{,}23 \\\\[8pt] C &\\approx 1\\,433 \\ \\text{€} \\end{aligned}$$Le chauffage électrique de l\'air coûte environ <strong>1 433 €</strong> pour l\'hiver.'
          ]
        }
      ]
    },
    {
      titre: 'Pompe à chaleur',
      intro: 'La pompe à chaleur alimente les deux batteries de la déshumidification. On étudie la puissance de ces batteries, puis l\'efficacité du cycle.',
      questions: [
        {
          enonce: 'L\'énergie libérée par la condensation de l\'eau est de 2,46 MJ/kg à 20 °C.<br/><br/><strong>Montre que la condensation de la vapeur d\'eau demande une puissance frigorifique proche de 55 kW.</strong>',
          documents: [3],
          points: 1.5,
          correction: [
            'Débit massique d\'eau condensée :$$\\begin{aligned} q_m &= \\dfrac{80}{3\\,600} \\\\[8pt] q_m &\\approx 2{,}22 \\times 10^{-2} \\ \\text{kg/s} \\end{aligned}$$',
            'Puissance frigorifique :$$\\begin{aligned} P &= q_m \\times L \\\\[8pt] P &= 2{,}22 \\times 10^{-2} \\times 2{,}46 \\times 10^6 \\\\[8pt] P &\\approx 5{,}5 \\times 10^4 \\ \\text{W} \\end{aligned}$$Il faut environ <strong>55 kW</strong> pour condenser cette eau.'
          ]
        },
        {
          enonce: '<strong>Relève la puissance de la batterie froide et explique l\'écart avec la valeur précédente.</strong>',
          documents: [3],
          points: 1,
          correction: [
            'La batterie froide a une puissance de <strong>77 kW</strong>, soit 22 kW de plus.',
            'Deux phénomènes ont lieu dans la batterie froide :<ul><li>la <strong>condensation</strong> de la vapeur d\'eau, qui demande 55 kW ;</li><li>le <strong>refroidissement</strong> de l\'air, qui demande le reste.</li></ul>',
            'L\'air doit en effet être refroidi sous sa température de rosée pour que l\'eau se condense.'
          ]
        },
        {
          enonce: '<strong>Justifie la présence de la batterie chaude après la batterie froide.</strong>',
          documents: [3],
          points: 0.5,
          correction: [
            'À la sortie de la batterie froide, l\'air est sec mais froid. Le souffler ainsi serait inconfortable pour les baigneurs et refroidirait le hall. La batterie chaude le <strong>réchauffe</strong> avant le soufflage, sans ajouter d\'eau.'
          ]
        },
        {
          enonce: '<strong>Nomme les transformations AB, BC, CD et DA du cycle.</strong>',
          documents: [4],
          points: 1,
          correction: [
            'AB : compression, isentropique dans ce cycle théorique.<br/>BC : refroidissement de la vapeur, puis condensation, à pression constante (isobare).<br/>CD : détente isenthalpique.<br/>DA : évaporation à pression constante (isobare).'
          ]
        },
        {
          enonce: '<strong>Détermine la température d\'évaporation et la température de condensation.</strong>',
          documents: [3, 4],
          points: 0.5,
          correction: [
            'Sur le diagramme, l\'évaporation se fait à environ 8 bar et la condensation à environ 30 bar.<br/><br/>D\'après le tableau, la température d\'évaporation est d\'environ <strong>0 °C</strong> et la température de condensation d\'environ <strong>48 °C</strong>.',
            'Ces valeurs sont cohérentes : le fluide est plus froid que l\'eau glacée à 7 °C et plus chaud que l\'eau à 42 °C.'
          ]
        },
        {
          enonce: '<strong>Calcule les énergies massiques reçues par le fluide dans le condenseur, dans l\'évaporateur et dans le compresseur. Vérifie le bilan du cycle.</strong>',
          documents: [4],
          points: 1,
          correction: [
            'Condenseur, évaporateur et compresseur :$$\\begin{aligned} q_{\\text{c}} &= h_{\\text{C}} - h_{\\text{B}} = 295 - 570 \\\\[8pt] q_{\\text{c}} &= -275 \\ \\text{kJ/kg} \\\\[8pt] q_{\\text{e}} &= h_{\\text{A}} - h_{\\text{D}} = 515 - 295 \\\\[8pt] q_{\\text{e}} &= 220 \\ \\text{kJ/kg} \\\\[8pt] w &= h_{\\text{B}} - h_{\\text{A}} = 570 - 515 \\\\[8pt] w &= 55 \\ \\text{kJ/kg} \\end{aligned}$$',
            'Bilan : $220 + 55 - 275 = 0$. Le fluide cède au condenseur toute l\'énergie reçue dans l\'évaporateur et dans le compresseur.'
          ]
        },
        {
          enonce: '<strong>Calcule le COP chaud du cycle et explique ce que représente cette valeur.</strong>',
          documents: [4],
          points: 1.5,
          correction: [
            'Le COP chaud est le rapport entre la chaleur fournie au condenseur et l\'énergie apportée par le compresseur :$$\\begin{aligned} COP &= \\dfrac{|q_{\\text{c}}|}{w} \\\\[8pt] COP &= \\dfrac{275}{55} \\\\[8pt] COP &= 5{,}0 \\end{aligned}$$',
            'Pour <strong>1 kWh</strong> apporté au fluide par le compresseur, le cycle fournit <strong>5 kWh</strong> de chaleur. Les 4 kWh restants sont pris à l\'air humide par l\'évaporateur.',
            'La machine réelle a un COP plus faible, à cause des pertes du compresseur.'
          ]
        }
      ]
    },
    {
      titre: 'Réseau hydraulique',
      intro: 'On vérifie la qualité de l\'eau, le choix du fluide caloporteur et le risque de corrosion.',
      questions: [
        {
          enonce: 'L\'eau de ville a un titre hydrotimétrique (TH) de 52 °f : elle est très dure.<br/><br/><strong>Donne un risque de cette eau pour l\'installation.</strong>',
          points: 0.5,
          correction: [
            'L\'eau dépose du <strong>tartre</strong>, surtout sur les parties chaudes. Le tartre gêne les échanges de chaleur et réduit le passage de l\'eau dans les tuyaux.'
          ]
        },
        {
          enonce: 'Le constructeur demande un TH d\'environ 7 °f.<br/><br/><strong>Propose un dispositif qui abaisse le TH de l\'eau et explique son principe.</strong>',
          points: 1,
          correction: [
            'On installe un <strong>adoucisseur à résine échangeuse d\'ions</strong>.',
            'La résine retient les ions calcium et magnésium de l\'eau et libère des ions sodium à la place. Quand elle est saturée, on la régénère avec de l\'eau très salée.',
            'L\'eau sort de l\'adoucisseur avec un TH presque nul. On la mélange à un peu d\'eau de ville pour obtenir 7 °f.'
          ]
        },
        {
          enonce: 'On envisage d\'ajouter du monoéthylène glycol (MEG) à l\'eau glacée. Le mélange prévu commence à geler à −25 °C.<br/><br/><strong>Justifie l\'ajout de ce produit.</strong>',
          points: 0.5,
          correction: [
            'Le MEG <strong>abaisse la température de congélation</strong> de l\'eau. Le circuit ne gèle pas en hiver, ni près de l\'évaporateur, où le fluide frigorigène est à 0 °C environ.'
          ]
        },
        {
          enonce: 'Le MEG a pour formule $\\text{HO-CH}_2\\text{-CH}_2\\text{-OH}$. Son volume molaire à l\'état liquide est de 55,7 cm³/mol.<br/>Masses molaires : H : 1,0 g/mol ; C : 12 g/mol ; O : 16 g/mol.<br/><br/><strong>Calcule la masse molaire du MEG, puis sa masse volumique en kg/m³.</strong>',
          points: 1,
          correction: [
            'La molécule contient 2 atomes de carbone, 6 d\'hydrogène et 2 d\'oxygène :$$\\begin{aligned} M &= 2 \\times 12 + 6 \\times 1{,}0 + 2 \\times 16 \\\\[8pt] M &= 62 \\ \\text{g/mol} \\end{aligned}$$',
            'Une mole a une masse de 62 g et occupe 55,7 cm³ :$$\\begin{aligned} \\rho &= \\dfrac{M}{V_{\\text{m}}} \\\\[8pt] \\rho &= \\dfrac{62}{55{,}7} \\\\[8pt] \\rho &\\approx 1{,}11 \\ \\text{g/cm³} \\end{aligned}$$La masse volumique du MEG est d\'environ <strong>1 110 kg/m³</strong> : il est un peu plus dense que l\'eau.'
          ]
        },
        {
          enonce: '<strong>Indique l\'effet de l\'ajout de MEG sur la consommation électrique de la pompe. Justifie avec la masse volumique.</strong>',
          points: 0.5,
          correction: [
            'Le mélange est plus dense que l\'eau pure. Pour le même débit et la même hauteur manométrique, la puissance à fournir, $P = \\rho \\times g \\times q_v \\times H$, est plus grande : la pompe <strong>consomme davantage</strong> d\'électricité.',
            'Le mélange est aussi plus visqueux, ce qui augmente les pertes de charge.'
          ]
        },
        {
          enonce: 'La tuyauterie est en cuivre et un échangeur en aluminium est proposé. Au contact de l\'eau, un peu de cuivre se transforme en ions $\\text{Cu}^{2+}$.<br/><br/><strong>Écris les deux demi-équations, puis l\'équation de la réaction entre les ions cuivre et l\'aluminium.</strong>',
          documents: [5],
          points: 1.5,
          correction: [
            'Le couple du cuivre a le potentiel le plus élevé : l\'ion $\\text{Cu}^{2+}$ est l\'oxydant et l\'aluminium est le réducteur.',
            'Réduction du cuivre :$$\\text{Cu}^{2+} + 2\\,\\text{e}^{-} \\rightarrow \\text{Cu}$$',
            'Oxydation de l\'aluminium :$$\\text{Al} \\rightarrow \\text{Al}^{3+} + 3\\,\\text{e}^{-}$$',
            'Pour échanger autant d\'électrons, on multiplie la première par 3 et la seconde par 2 :$$3\\,\\text{Cu}^{2+} + 2\\,\\text{Al} \\rightarrow 3\\,\\text{Cu} + 2\\,\\text{Al}^{3+}$$'
          ]
        },
        {
          enonce: '<strong>Indique si le risque de corrosion de l\'aluminium est négligeable ou important. Conclus sur le choix de l\'échangeur.</strong>',
          documents: [5],
          points: 1,
          correction: [
            'Écart entre les potentiels des deux couples :$$\\begin{aligned} \\Delta E &= 0{,}34 - (-1{,}66) \\\\[8pt] \\Delta E &= 2{,}00 \\ \\text{V} \\end{aligned}$$Cet écart est dix fois plus grand que la limite de 200 mV, soit 0,2 V. Le risque de corrosion est <strong>important</strong>.',
            'L\'aluminium, dont le potentiel est le plus bas, serait rongé. Il ne faut pas choisir un échangeur en aluminium avec cette tuyauterie en cuivre.'
          ]
        }
      ]
    }
  ]
});
