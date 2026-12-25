/* =========================================================
   Spark Learning – data/sujets/physique-sujet-2022.js
   Sujet d'entraînement de physique-chimie : complexe industriel
   ========================================================= */

window.SUJETS.push({
  id: 'physique-sujet-2022',
  subject: 'physique',
  title: 'Complexe industriel',
  resume: 'Chaufferie bois et gaz, réseau d\'eau chaude et centrale de traitement d\'air d\'un site de production.',
  source: 'D\'après le sujet de BTS FED, session 2022',
  mention: 'Certaines valeurs de la correction diffèrent du corrigé officiel : elles ont été recalculées.',
  presentation: 'Un site industriel du sud-ouest de la France regroupe un siège social, trois hangars de production et un bâtiment d\'accueil avec des chambres.<br/><br/>Une <strong>chaufferie</strong> commune alimente un <strong>réseau d\'eau chaude</strong>, qui dessert les batteries des <strong>centrales de traitement d\'air</strong> (CTA) des hangars.<br/><br/>Tu fais partie de l\'équipe de maintenance. Tu vérifies le fonctionnement de ces trois ensembles.',
  documents: [
    {
      titre: 'Document 1. Combustibles de la chaufferie',
      html: '<table><thead><tr><th>Donnée</th><th>Gaz naturel (méthane)</th><th>Plaquettes de bois</th></tr></thead><tbody><tr><td>Pouvoir calorifique inférieur</td><td>13,9 kWh/kg</td><td>3,5 kWh/kg</td></tr><tr><td>Volume de CO₂ produit par kg brûlé</td><td>à calculer</td><td>730 L</td></tr><tr><td>Origine du carbone</td><td>gisement fossile</td><td>atmosphère, captée par les arbres pendant leur croissance</td></tr><tr><td>Provenance</td><td>réseau de gaz</td><td>forêts de la région</td></tr></tbody></table>Masses molaires : C : 12,0 g/mol ; H : 1,00 g/mol ; O : 16,0 g/mol.<br/>Volume molaire des gaz : 22,4 L/mol.'
    },
    {
      titre: 'Document 2. Relation de Bernoulli avec une pompe',
      html: 'Pour un fluide parfait et incompressible, entre l\'entrée et la sortie d\'une pompe :$$\\dfrac{\\Delta p}{\\rho g} + \\Delta z + \\dfrac{\\Delta (v^2)}{2g} = \\dfrac{P_{\\text{u}}}{q_v \\rho g}$$$\\Delta p$ : différence de pression (Pa)<br/>$\\Delta z$ : différence d\'altitude (m)<br/>$\\Delta (v^2)$ : variation du carré de la vitesse (m²/s²)<br/>$P_{\\text{u}}$ : puissance utile de la pompe (W)<br/>$q_v$ : débit volumique (m³/s)<br/>$\\rho$ : masse volumique (kg/m³)<br/>$g$ : intensité de la pesanteur (N/kg)'
    },
    {
      titre: 'Document 3. Centrale de traitement d\'air du hangar 1',
      html: `Les repères 1 à 5 sont des prises de pression possibles sur le caisson.
        <svg viewBox="0 0 360 194" role="img" aria-labelledby="sp22-cta-t sp22-cta-d">
          <title id="sp22-cta-t">Schéma de principe de la centrale de traitement d'air</title>
          <desc id="sp22-cta-d">L'air neuf traverse un registre, un filtre, une batterie chaude puis un ventilateur, avant d'être soufflé. Les repères 1 à 5 sont placés avant le registre, entre registre et filtre, entre filtre et batterie, entre batterie et ventilateur, et après le ventilateur.</desc>
          <path class="trait-doux" d="M46 60H314V150H46Z"/>
          <path class="trait" d="M4 105H34M27 100L35 105L27 110"/>
          <path class="trait" d="M322 105H352M345 100L353 105L345 110"/>
          <path class="trait" d="M86 60V150M80 74L92 66M80 96L92 88M80 118L92 110M80 140L92 132"/>
          <path class="trait" d="M138 60L154 71.200L138 82.500L154 93.700L138 105L154 116.200L138 127.500L154 138.700L138 150M138 60V150M154 60V150"/>
          <path class="chaud" d="M198 60H218V150H198ZM203 105H213M208 100V110"/>
          <circle class="trait" cx="276" cy="105" r="22"/>
          <path class="trait" d="M264 87L297 98M264 123L297 112"/>
          <path class="pointille" d="M60 150V168"/>
          <circle class="point" cx="60" cy="150" r="3.500"/>
          <text class="accent" x="60" y="184" font-size="13" text-anchor="middle">1</text>
          <path class="pointille" d="M112 150V168"/>
          <circle class="point" cx="112" cy="150" r="3.500"/>
          <text class="accent" x="112" y="184" font-size="13" text-anchor="middle">2</text>
          <path class="pointille" d="M176 150V168"/>
          <circle class="point" cx="176" cy="150" r="3.500"/>
          <text class="accent" x="176" y="184" font-size="13" text-anchor="middle">3</text>
          <path class="pointille" d="M236 150V168"/>
          <circle class="point" cx="236" cy="150" r="3.500"/>
          <text class="accent" x="236" y="184" font-size="13" text-anchor="middle">4</text>
          <path class="pointille" d="M306 150V168"/>
          <circle class="point" cx="306" cy="150" r="3.500"/>
          <text class="accent" x="306" y="184" font-size="13" text-anchor="middle">5</text>
          <text class="texte" x="86" y="50" font-size="13" text-anchor="middle">Registre</text>
          <text class="texte" x="146" y="50" font-size="13" text-anchor="middle">Filtre</text>
          <text class="texte" x="208" y="32" font-size="13" text-anchor="middle">Batterie</text>
          <text class="texte" x="208" y="50" font-size="13" text-anchor="middle">chaude</text>
          <text class="texte" x="278" y="50" font-size="13" text-anchor="middle">Ventilateur</text>
          <text class="texte" x="4" y="88" font-size="13">Air</text>
          <text class="texte" x="4" y="130" font-size="13">neuf</text>
          <text class="texte" x="356" y="88" font-size="13" text-anchor="end">Air</text>
          <text class="texte" x="356" y="130" font-size="13" text-anchor="end">soufflé</text>
        </svg><table><thead><tr><th>Élément</th><th>Caractéristique</th><th>Valeur</th></tr></thead><tbody><tr><td>Filtre à air neuf</td><td>Perte de charge, filtre propre</td><td>51 Pa</td></tr><tr><td>Filtre à air neuf</td><td>Perte de charge, encrassement moyen</td><td>100 Pa</td></tr><tr><td>Filtre à air neuf</td><td>Perte de charge finale</td><td>150 Pa</td></tr><tr><td>Ventilateur</td><td>Débit d'air</td><td>13 200 m³/h</td></tr><tr><td>Moteur du ventilateur</td><td>Puissance nominale (mécanique)</td><td>5,5 kW</td></tr><tr><td>Moteur du ventilateur</td><td>Type</td><td>asynchrone triphasé, 2 pôles, classe IE2</td></tr></tbody></table>`
    },
    {
      titre: 'Document 4. Rendement des moteurs asynchrones à 2 pôles',
      html: 'Rendements en %, selon la classe d\'efficacité.<table><thead><tr><th>Puissance nominale (kW)</th><th>IE1</th><th>IE2</th><th>IE3</th></tr></thead><tbody><tr><td>3</td><td>81,5</td><td>84,6</td><td>87,1</td></tr><tr><td>4</td><td>83,1</td><td>85,8</td><td>88,1</td></tr><tr><td>5,5</td><td>84,7</td><td>87,0</td><td>89,2</td></tr><tr><td>7,5</td><td>86,0</td><td>88,1</td><td>90,1</td></tr><tr><td>11</td><td>87,6</td><td>89,4</td><td>91,2</td></tr></tbody></table>'
    },
    {
      titre: 'Document 5. Coût d\'un moteur électrique',
      html: 'Quelques repères pour un moteur industriel :<ul><li>l\'énergie consommée représente plus de 80 % du coût total du moteur sur sa durée de vie, loin devant l\'achat ;</li><li>le surcoût d\'un moteur à haut rendement est en général récupéré en deux à trois ans ;</li><li>sa durée de service est d\'environ quinze ans ;</li><li>un moteur qui a moins de pertes chauffe moins, ce qui augmente sa fiabilité.</li></ul>'
    },
    {
      titre: 'Document 6. Pressostat différentiel',
      html: 'Un pressostat différentiel surveille l\'état d\'un filtre à air. Il comprend :<ul><li>un <strong>détecteur</strong> : un soufflet relié à deux prises de pression, qui se déforme selon l\'écart entre ces pressions ;</li><li>un <strong>mécanisme</strong> : des leviers, actionnés par le soufflet, qui mettent sous tension une petite résistance chauffante ;</li><li>un <strong>contact électrique</strong> : la résistance chauffe un bilame, c\'est-à-dire deux lames de métaux différents soudées ensemble. Le bilame se courbe et fait basculer le contact.</li></ul>La sortie est de type tout ou rien.'
    }
  ],
  parties: [
    {
      titre: 'Chaufferie',
      intro: 'La chaudière principale brûle des plaquettes de bois et fournit à l\'eau une puissance de 660 kW, avec un rendement de 90 %. Une chaudière au gaz naturel de puissance voisine sert de secours. On assimile le gaz naturel à du méthane, de formule $\\text{CH}_4$.',
      questions: [
        {
          enonce: '<strong>Calcule la puissance $P_{\\text{A}}$ que la combustion du bois doit apporter à la chaudière principale.</strong>',
          points: 1,
          correction: [
            'Le rendement est le rapport entre la puissance utile et la puissance absorbée :$$\\begin{aligned} P_{\\text{A}} &= \\dfrac{P_{\\text{U}}}{\\eta} \\\\[8pt] P_{\\text{A}} &= \\dfrac{660}{0{,}90} \\\\[8pt] P_{\\text{A}} &\\approx 733 \\ \\text{kW} \\end{aligned}$$La combustion doit apporter environ <strong>733 kW</strong>.'
          ]
        },
        {
          enonce: '<strong>Calcule l\'énergie $Q_{\\text{A}}$ absorbée par la chaudière en une heure de marche continue, en joules.</strong>',
          points: 0.5,
          correction: [
            'L\'énergie est le produit de la puissance, en watts, par la durée, en secondes :$$\\begin{aligned} Q_{\\text{A}} &= P_{\\text{A}} \\times t \\\\[8pt] Q_{\\text{A}} &= 733 \\times 10^3 \\times 3\\,600 \\\\[8pt] Q_{\\text{A}} &\\approx 2{,}64 \\times 10^9 \\ \\text{J} \\end{aligned}$$La chaudière absorbe environ <strong>2,64 GJ</strong> par heure.'
          ]
        },
        {
          enonce: 'Pendant une saison de chauffe de 210 jours, la chaudière principale a consommé 615 tonnes de plaquettes. Pour qu\'elle dure longtemps, son brûleur doit fonctionner en moyenne moins de 40 minutes par heure.<br/><br/><strong>Calcule la durée moyenne de fonctionnement du brûleur, en minutes par heure, puis conclus.</strong>',
          documents: [0],
          points: 2,
          correction: [
            'Énergie apportée par le bois pendant la saison :$$\\begin{aligned} E &= m \\times PCI \\\\[8pt] E &= 615 \\times 10^3 \\times 3{,}5 \\\\[8pt] E &\\approx 2{,}15 \\times 10^6 \\ \\text{kWh} \\end{aligned}$$',
            'Durée de marche du brûleur à la puissance de 733 kW :$$\\begin{aligned} t &= \\dfrac{E}{P_{\\text{A}}} \\\\[8pt] t &= \\dfrac{2{,}15 \\times 10^6}{733} \\\\[8pt] t &\\approx 2\\,930 \\ \\text{h} \\end{aligned}$$',
            'Durée totale de la saison de chauffe :$$\\begin{aligned} t_{\\text{s}} &= 210 \\times 24 \\\\[8pt] t_{\\text{s}} &= 5\\,040 \\ \\text{h} \\end{aligned}$$',
            'Durée moyenne de marche par heure :$$\\begin{aligned} t_{\\text{m}} &= \\dfrac{2\\,930}{5\\,040} \\times 60 \\\\[8pt] t_{\\text{m}} &\\approx 35 \\ \\text{min par heure} \\end{aligned}$$35 minutes sont inférieures à 40 minutes : la durée de vie de la chaudière <strong>n\'est pas menacée</strong>.'
          ]
        },
        {
          enonce: '<strong>Écris et équilibre l\'équation de la combustion complète du méthane.</strong>',
          points: 1,
          correction: [
            'La combustion complète consomme du dioxygène et produit du dioxyde de carbone et de l\'eau :$$\\text{CH}_4 + 2\\,\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\,\\text{H}_2\\text{O}$$',
            'Vérification : de chaque côté, on compte 1 atome de carbone, 4 atomes d\'hydrogène et 4 atomes d\'oxygène.'
          ]
        },
        {
          enonce: '<strong>Calcule le volume de dioxyde de carbone produit par la combustion de 1 kg de méthane, en litres.</strong>',
          documents: [0],
          points: 1.5,
          correction: [
            'Masse molaire du méthane :$$\\begin{aligned} M &= 12{,}0 + 4 \\times 1{,}00 \\\\[8pt] M &= 16{,}0 \\ \\text{g/mol} \\end{aligned}$$',
            'Quantité de matière de méthane :$$\\begin{aligned} n &= \\dfrac{m}{M} \\\\[8pt] n &= \\dfrac{1\\,000}{16{,}0} \\\\[8pt] n &= 62{,}5 \\ \\text{mol} \\end{aligned}$$',
            'D\'après l\'équation, 1 mole de méthane produit 1 mole de dioxyde de carbone. On obtient donc aussi 62,5 mol de $\\text{CO}_2$.',
            'Volume de dioxyde de carbone :$$\\begin{aligned} V &= n \\times V_{\\text{m}} \\\\[8pt] V &= 62{,}5 \\times 22{,}4 \\\\[8pt] V &= 1\\,400 \\ \\text{L} \\end{aligned}$$La combustion de 1 kg de méthane produit <strong>1 400 L</strong> de dioxyde de carbone.'
          ]
        },
        {
          enonce: '<strong>Calcule, pour chaque combustible, le volume de dioxyde de carbone produit par kWh d\'énergie. Justifie ensuite le choix du bois pour la chaudière principale et du gaz pour la chaudière de secours.</strong>',
          documents: [0],
          points: 2,
          correction: [
            'Pour le méthane :$$\\begin{aligned} V_{\\text{gaz}} &= \\dfrac{1\\,400}{13{,}9} \\\\[8pt] V_{\\text{gaz}} &\\approx 101 \\ \\text{L/kWh} \\end{aligned}$$',
            'Pour le bois :$$\\begin{aligned} V_{\\text{bois}} &= \\dfrac{730}{3{,}5} \\\\[8pt] V_{\\text{bois}} &\\approx 209 \\ \\text{L/kWh} \\end{aligned}$$',
            'À la cheminée, le bois produit donc plus de dioxyde de carbone par kWh que le gaz. Comparer les volumes par kilogramme serait trompeur, car 1 kg de bois fournit quatre fois moins d\'énergie.',
            'L\'origine du carbone est décisive. Le carbone du bois a été capté dans l\'atmosphère pendant la croissance des arbres : si la forêt est renouvelée, le bilan est presque neutre. Celui du gaz vient d\'un gisement fossile et s\'ajoute à l\'atmosphère.',
            'La chaudière <strong>principale</strong>, qui fonctionne toute la saison, utilise donc le <strong>bois</strong>, renouvelable et local. Le <strong>gaz</strong> convient au <strong>secours</strong> : la chaudière démarre vite, sans stockage de combustible, et fonctionne rarement.'
          ]
        }
      ]
    },
    {
      titre: 'Réseau d\'eau chaude des centrales de traitement d\'air',
      intro: 'Un circulateur fournit à l\'eau une puissance utile de 270 W. Il doit créer une différence de pression proche de 1,0 bar.<br/><br/>L\'eau est considérée comme un fluide parfait et incompressible, de masse volumique 1 000 kg/m³. Son débit est de 9,83 m³/h dans une conduite de 32,0 mm de diamètre intérieur.',
      questions: [
        {
          enonce: '<strong>Relève dans l\'énoncé ce qui permet de négliger les frottements pendant l\'écoulement.</strong>',
          points: 0.5,
          correction: [
            'L\'eau est considérée comme un <strong>fluide parfait</strong>. Par définition, un fluide parfait s\'écoule sans frottement : il n\'y a donc pas de perte de charge à prendre en compte.'
          ]
        },
        {
          enonce: '<strong>Calcule la vitesse de l\'eau dans la conduite, en m/s.</strong>',
          points: 1.5,
          correction: [
            'Section de la conduite :$$\\begin{aligned} S &= \\dfrac{\\pi \\times D^2}{4} \\\\[8pt] S &= \\dfrac{\\pi \\times (32{,}0 \\times 10^{-3})^2}{4} \\\\[8pt] S &\\approx 8{,}04 \\times 10^{-4} \\ \\text{m²} \\end{aligned}$$',
            'Débit en m³/s :$$\\begin{aligned} q_v &= \\dfrac{9{,}83}{3\\,600} \\\\[8pt] q_v &\\approx 2{,}73 \\times 10^{-3} \\ \\text{m³/s} \\end{aligned}$$',
            'Vitesse :$$\\begin{aligned} v &= \\dfrac{q_v}{S} \\\\[8pt] v &= \\dfrac{2{,}73 \\times 10^{-3}}{8{,}04 \\times 10^{-4}} \\\\[8pt] v &\\approx 3{,}4 \\ \\text{m/s} \\end{aligned}$$L\'eau circule à environ <strong>3,4 m/s</strong>. C\'est une vitesse élevée pour un réseau de chauffage : elle favorise le bruit et, en réalité, les pertes de charge.'
          ]
        },
        {
          enonce: 'Le circulateur est horizontal et ne modifie pas la vitesse de l\'eau.<br/><br/><strong>Montre, avec la relation de Bernoulli, que la différence de pression créée convient.</strong>',
          documents: [1],
          points: 1.5,
          correction: [
            'Le circulateur est horizontal : $\\Delta z = 0$.<br/>La vitesse ne change pas : $\\Delta (v^2) = 0$.',
            'La relation se simplifie. En multipliant les deux membres par $\\rho g$ :$$\\Delta p = \\dfrac{P_{\\text{u}}}{q_v}$$',
            'Application numérique :$$\\begin{aligned} \\Delta p &= \\dfrac{270}{2{,}73 \\times 10^{-3}} \\\\[8pt] \\Delta p &\\approx 9{,}89 \\times 10^4 \\ \\text{Pa} \\\\[8pt] \\Delta p &\\approx 0{,}99 \\ \\text{bar} \\end{aligned}$$La différence de pression est très proche de 1,0 bar : le circulateur <strong>convient</strong>.'
          ]
        },
        {
          enonce: 'L\'eau du réseau vient de la ville. Un laboratoire mesure sa dureté.<br/><br/><strong>Cite les deux ions responsables de la dureté d\'une eau.</strong>',
          points: 0.5,
          correction: [
            'Ce sont les ions <strong>calcium</strong> $\\text{Ca}^{2+}$ et les ions <strong>magnésium</strong> $\\text{Mg}^{2+}$.'
          ]
        },
        {
          enonce: 'Le laboratoire dose 100 mL de cette eau avec une solution d\'EDTA de concentration $1{,}00 \\times 10^{-2}$ mol/L. L\'EDTA réagit mole à mole avec les ions responsables de la dureté. L\'indicateur coloré change de couleur quand on a versé 14,0 mL de solution.<br/><br/><strong>Calcule la concentration totale $C_{\\text{B}}$ de ces ions dans l\'eau.</strong>',
          points: 1,
          correction: [
            'À l\'équivalence, les quantités de matière sont égales :$$C_{\\text{A}} \\times V_{\\text{A}} = C_{\\text{B}} \\times V_{\\text{B}}$$',
            'On isole la concentration cherchée :$$\\begin{aligned} C_{\\text{B}} &= \\dfrac{C_{\\text{A}} \\times V_{\\text{A}}}{V_{\\text{B}}} \\\\[8pt] C_{\\text{B}} &= \\dfrac{1{,}00 \\times 10^{-2} \\times 14{,}0}{100} \\\\[8pt] C_{\\text{B}} &= 1{,}40 \\times 10^{-3} \\ \\text{mol/L} \\end{aligned}$$Les deux volumes sont en mL : leur rapport est le même qu\'en litres.'
          ]
        },
        {
          enonce: 'Un degré français (1 °f) correspond à une concentration totale en ions calcium et magnésium de $1{,}0 \\times 10^{-4}$ mol/L. Le réseau demande une eau douce, dont le titre hydrotimétrique est inférieur à 15 °f.<br/><br/><strong>Calcule le titre hydrotimétrique de l\'eau, puis conclus.</strong>',
          points: 1,
          correction: [
            'Titre hydrotimétrique :$$\\begin{aligned} TH &= \\dfrac{1{,}40 \\times 10^{-3}}{1{,}0 \\times 10^{-4}} \\\\[8pt] TH &= 14 \\ \\text{°f} \\end{aligned}$$14 °f est inférieur à 15 °f : l\'eau est <strong>douce</strong> et convient au réseau. Elle reste proche de la limite : le contrôle doit être refait régulièrement.'
          ]
        }
      ]
    },
    {
      titre: 'Centrale de traitement d\'air du hangar 1',
      intro: 'La centrale souffle 13 200 m³/h d\'air neuf préparé à 18 °C. Un variateur de vitesse maintient ce débit constant.',
      questions: [
        {
          enonce: '<strong>Indique la conversion d\'énergie réalisée par le moteur du ventilateur.</strong>',
          points: 0.5,
          correction: [
            'Le moteur reçoit de l\'énergie <strong>électrique</strong> et fournit de l\'énergie <strong>mécanique</strong>. Une petite partie est perdue sous forme de chaleur.'
          ]
        },
        {
          enonce: '<strong>Relève le rendement du moteur, puis calcule la puissance électrique qu\'il absorbe à sa puissance nominale.</strong>',
          documents: [2, 3],
          points: 1,
          correction: [
            'Le moteur a une puissance nominale de 5,5 kW, 2 pôles et une classe IE2. Le document 4 donne un rendement de <strong>87,0 %</strong>.',
            'La puissance nominale d\'un moteur est sa puissance mécanique utile. Puissance électrique absorbée :$$\\begin{aligned} P_{\\text{a}} &= \\dfrac{P_{\\text{u}}}{\\eta} \\\\[8pt] P_{\\text{a}} &= \\dfrac{5{,}5}{0{,}870} \\\\[8pt] P_{\\text{a}} &\\approx 6{,}32 \\ \\text{kW} \\end{aligned}$$Le moteur absorbe environ <strong>6,3 kW</strong>.'
          ]
        },
        {
          enonce: 'Le moteur fonctionne 6 000 heures par an, à sa puissance nominale.<br/><br/><strong>Calcule l\'énergie électrique économisée chaque année par rapport à un moteur de classe IE1 de même puissance.</strong>',
          documents: [3],
          points: 1,
          correction: [
            'Puissance absorbée par un moteur IE1, de rendement 84,7 % :$$\\begin{aligned} P_{\\text{IE1}} &= \\dfrac{5{,}5}{0{,}847} \\\\[8pt] P_{\\text{IE1}} &\\approx 6{,}49 \\ \\text{kW} \\end{aligned}$$',
            'Énergie économisée en une année :$$\\begin{aligned} \\Delta E &= (6{,}49 - 6{,}32) \\times 6\\,000 \\\\[8pt] \\Delta E &\\approx 1{,}0 \\times 10^3 \\ \\text{kWh} \\end{aligned}$$Le moteur IE2 économise environ <strong>1 000 kWh</strong> par an.'
          ]
        },
        {
          enonce: '<strong>Rédige, en quelques lignes, une note à ton chef de service pour justifier le choix d\'un moteur à haut rendement.</strong>',
          documents: [4],
          points: 1.5,
          correction: [
            'Exemple de note :<br/><br/>« Je propose d\'équiper la centrale du hangar 1 d\'un moteur à haut rendement. Ce moteur coûte un peu plus cher à l\'achat, mais l\'énergie représente plus de 80 % du coût total d\'un moteur sur sa durée de vie.<br/><br/>Par rapport à un moteur de classe IE1, il économise environ 1 000 kWh par an. Le surcoût est en général récupéré en deux à trois ans, pour une durée de service d\'environ quinze ans.<br/><br/>Ce moteur a moins de pertes : il chauffe moins et il est plus fiable. Ce choix réduit aussi l\'impact environnemental du site. »',
            'Points attendus : la part de l\'énergie dans le coût total, le temps de retour, la fiabilité, l\'environnement et une phrase de conclusion claire.'
          ]
        },
        {
          enonce: 'Un pressostat différentiel surveille l\'encrassement du filtre à air neuf.<br/><br/><strong>Nomme la grandeur mesurée par cet appareil et précise entre quels repères du schéma il faut placer ses deux prises.</strong>',
          documents: [2, 5],
          points: 1,
          correction: [
            'Le pressostat mesure une <strong>différence de pression</strong>, en pascals.',
            'Les prises se placent juste avant et juste après le filtre, aux <strong>repères 2 et 3</strong>. Entre d\'autres repères, la mesure inclurait la perte de charge du registre, de la batterie ou l\'effet du ventilateur.'
          ]
        },
        {
          enonce: '<strong>Explique le phénomène physique utilisé par le bilame du pressostat.</strong>',
          documents: [5],
          points: 0.5,
          correction: [
            'C\'est la <strong>dilatation thermique</strong>. Quand la température augmente, les deux métaux ne s\'allongent pas autant l\'un que l\'autre. Comme ils sont soudés, le bilame se courbe et actionne le contact.'
          ]
        },
        {
          enonce: 'Le contact du pressostat bascule quand la différence de pression atteint 150 Pa.<br/><br/><strong>Justifie ce réglage.</strong>',
          documents: [2],
          points: 0.5,
          correction: [
            'D\'après le document 3, la perte de charge finale du filtre est de <strong>150 Pa</strong>. À cette valeur, le filtre est encrassé et doit être remplacé : c\'est le bon moment pour prévenir la maintenance.'
          ]
        }
      ]
    }
  ]
});
