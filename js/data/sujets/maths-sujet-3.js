/* =========================================================
   Spark Learning – data/sujets/maths-sujet-3.js
   Sujet d'entraînement de mathématiques : consommations d'un bâtiment
   Contenu original.
   ========================================================= */

window.SUJETS.push({
  id: 'maths-sujet-3',
  subject: 'maths',
  title: 'Consommations d\'une résidence',
  resume: 'Relier la consommation de gaz à la rigueur du climat, puis prévoir l\'effet d\'un programme d\'économies d\'électricité.',
  source: null,
  presentation: 'Un exploitant suit les consommations d\'une résidence de 60 logements. Une chaufferie au gaz assure le chauffage et l\'eau chaude sanitaire. Les pompes et les ventilateurs, appelés auxiliaires, consomment de l\'électricité.<br/><br/>L\'exploitant veut répondre à deux questions. La consommation de gaz est-elle normale pour le climat du mois ? Jusqu\'où la consommation électrique peut-elle baisser grâce aux réglages et au remplacement des pompes ?<br/><br/>La rigueur du climat est mesurée par les degrés-jours unifiés (DJU) : plus un mois est froid, plus leur nombre est élevé.<br/><br/>Les quatre parties sont indépendantes : les résultats utiles d\'une partie sont rappelés dans la suivante.',
  documents: [
    {
      titre: 'Document 1. Consommation de gaz et degrés-jours',
      html: `<table><thead><tr><th>Mois</th><th>DJU $x_i$</th><th>Gaz $y_i$ (MWh)</th></tr></thead><tbody><tr><td>Janvier</td><td>410</td><td>60,8</td></tr><tr><td>Février</td><td>355</td><td>51,4</td></tr><tr><td>Mars</td><td>290</td><td>46,1</td></tr><tr><td>Avril</td><td>185</td><td>31,2</td></tr><tr><td>Mai</td><td>90</td><td>21,9</td></tr><tr><td>Octobre</td><td>160</td><td>28,3</td></tr><tr><td>Novembre</td><td>285</td><td>43,2</td></tr><tr><td>Décembre</td><td>380</td><td>56,3</td></tr></tbody></table><svg viewBox="0 0 360 290" role="img" aria-labelledby="ms3-a-t ms3-a-d">
<title id="ms3-a-t">Consommation mensuelle de gaz selon les degrés-jours</title>
<desc id="ms3-a-d">Huit points presque alignés. La consommation passe de 21,9 MWh pour 90 degrés-jours à 60,8 MWh pour 410 degrés-jours.</desc>
<path class="axe" opacity="0.25" d="M44 30V246"/>
<path class="axe" opacity="0.25" d="M77.6 30V246"/>
<path class="axe" opacity="0.25" d="M111.1 30V246"/>
<path class="axe" opacity="0.25" d="M144.7 30V246"/>
<path class="axe" opacity="0.25" d="M178.2 30V246"/>
<path class="axe" opacity="0.25" d="M211.8 30V246"/>
<path class="axe" opacity="0.25" d="M245.3 30V246"/>
<path class="axe" opacity="0.25" d="M278.9 30V246"/>
<path class="axe" opacity="0.25" d="M312.4 30V246"/>
<path class="axe" opacity="0.25" d="M346 30V246"/>
<path class="axe" opacity="0.25" d="M44 246H346"/>
<path class="axe" opacity="0.25" d="M44 215.1H346"/>
<path class="axe" opacity="0.25" d="M44 184.3H346"/>
<path class="axe" opacity="0.25" d="M44 153.4H346"/>
<path class="axe" opacity="0.25" d="M44 122.6H346"/>
<path class="axe" opacity="0.25" d="M44 91.7H346"/>
<path class="axe" opacity="0.25" d="M44 60.9H346"/>
<path class="axe" opacity="0.25" d="M44 30H346"/>
<path class="axe" d="M44 26V246H346"/>
<text class="texte-doux" x="44" y="262" font-size="13" text-anchor="middle">0</text>
<text class="texte-doux" x="111.1" y="262" font-size="13" text-anchor="middle">100</text>
<text class="texte-doux" x="178.2" y="262" font-size="13" text-anchor="middle">200</text>
<text class="texte-doux" x="245.3" y="262" font-size="13" text-anchor="middle">300</text>
<text class="texte-doux" x="312.4" y="262" font-size="13" text-anchor="middle">400</text>
<text class="texte-doux" x="38" y="250" font-size="13" text-anchor="end">0</text>
<text class="texte-doux" x="38" y="219.1" font-size="13" text-anchor="end">10</text>
<text class="texte-doux" x="38" y="188.3" font-size="13" text-anchor="end">20</text>
<text class="texte-doux" x="38" y="157.4" font-size="13" text-anchor="end">30</text>
<text class="texte-doux" x="38" y="126.6" font-size="13" text-anchor="end">40</text>
<text class="texte-doux" x="38" y="95.7" font-size="13" text-anchor="end">50</text>
<text class="texte-doux" x="38" y="64.9" font-size="13" text-anchor="end">60</text>
<text class="texte-doux" x="38" y="34" font-size="13" text-anchor="end">70</text>
<text class="texte-doux" x="4" y="14" font-size="13">Consommation de gaz (MWh)</text>
<text class="texte-doux" x="346" y="282" font-size="13" text-anchor="end">Degrés-jours unifiés du mois</text>
<circle class="point" cx="319.2" cy="58.4" r="4"/>
<circle class="point" cx="282.2" cy="87.4" r="4"/>
<circle class="point" cx="238.6" cy="103.7" r="4"/>
<circle class="point" cx="168.2" cy="149.7" r="4"/>
<circle class="point" cx="104.4" cy="178.4" r="4"/>
<circle class="point" cx="151.4" cy="158.7" r="4"/>
<circle class="point" cx="235.3" cy="112.7" r="4"/>
<circle class="point" cx="299" cy="72.3" r="4"/>
</svg><p>Consommation mensuelle de gaz en fonction des degrés-jours du mois.</p>`
    },
    {
      titre: 'Document 2. Consommation électrique des auxiliaires',
      html: `<table><thead><tr><th>Rang de l'année $x_i$</th><th>Consommation $y_i$ (MWh)</th></tr></thead><tbody><tr><td>1</td><td>96</td></tr><tr><td>2</td><td>82</td></tr><tr><td>3</td><td>70</td></tr><tr><td>4</td><td>60</td></tr><tr><td>5</td><td>52</td></tr><tr><td>6</td><td>45</td></tr><tr><td>7</td><td>38</td></tr></tbody></table><svg viewBox="0 0 360 270" role="img" aria-labelledby="ms3-c-t ms3-c-d">
<title id="ms3-c-t">Consommation électrique annuelle des auxiliaires</title>
<desc id="ms3-c-d">Sept points sur une courbe décroissante qui s'aplatit, de 96 MWh la première année à 38 MWh la septième.</desc>
<path class="axe" opacity="0.25" d="M44 30V226"/>
<path class="axe" opacity="0.25" d="M81.8 30V226"/>
<path class="axe" opacity="0.25" d="M119.5 30V226"/>
<path class="axe" opacity="0.25" d="M157.3 30V226"/>
<path class="axe" opacity="0.25" d="M195 30V226"/>
<path class="axe" opacity="0.25" d="M232.8 30V226"/>
<path class="axe" opacity="0.25" d="M270.5 30V226"/>
<path class="axe" opacity="0.25" d="M308.3 30V226"/>
<path class="axe" opacity="0.25" d="M346 30V226"/>
<path class="axe" opacity="0.25" d="M44 226H346"/>
<path class="axe" opacity="0.25" d="M44 206.4H346"/>
<path class="axe" opacity="0.25" d="M44 186.8H346"/>
<path class="axe" opacity="0.25" d="M44 167.2H346"/>
<path class="axe" opacity="0.25" d="M44 147.6H346"/>
<path class="axe" opacity="0.25" d="M44 128H346"/>
<path class="axe" opacity="0.25" d="M44 108.4H346"/>
<path class="axe" opacity="0.25" d="M44 88.8H346"/>
<path class="axe" opacity="0.25" d="M44 69.2H346"/>
<path class="axe" opacity="0.25" d="M44 49.6H346"/>
<path class="axe" opacity="0.25" d="M44 30H346"/>
<path class="axe" d="M44 26V226H346"/>
<text class="texte-doux" x="44" y="242" font-size="13" text-anchor="middle">0</text>
<text class="texte-doux" x="81.8" y="242" font-size="13" text-anchor="middle">1</text>
<text class="texte-doux" x="119.5" y="242" font-size="13" text-anchor="middle">2</text>
<text class="texte-doux" x="157.3" y="242" font-size="13" text-anchor="middle">3</text>
<text class="texte-doux" x="195" y="242" font-size="13" text-anchor="middle">4</text>
<text class="texte-doux" x="232.8" y="242" font-size="13" text-anchor="middle">5</text>
<text class="texte-doux" x="270.5" y="242" font-size="13" text-anchor="middle">6</text>
<text class="texte-doux" x="308.3" y="242" font-size="13" text-anchor="middle">7</text>
<text class="texte-doux" x="346" y="242" font-size="13" text-anchor="middle">8</text>
<text class="texte-doux" x="38" y="230" font-size="13" text-anchor="end">0</text>
<text class="texte-doux" x="38" y="190.8" font-size="13" text-anchor="end">20</text>
<text class="texte-doux" x="38" y="151.6" font-size="13" text-anchor="end">40</text>
<text class="texte-doux" x="38" y="112.4" font-size="13" text-anchor="end">60</text>
<text class="texte-doux" x="38" y="73.2" font-size="13" text-anchor="end">80</text>
<text class="texte-doux" x="38" y="34" font-size="13" text-anchor="end">100</text>
<text class="texte-doux" x="4" y="14" font-size="13">Consommation (MWh)</text>
<text class="texte-doux" x="346" y="262" font-size="13" text-anchor="end">Rang de l'année</text>
<circle class="point" cx="81.8" cy="37.8" r="4"/>
<circle class="point" cx="119.5" cy="65.3" r="4"/>
<circle class="point" cx="157.3" cy="88.8" r="4"/>
<circle class="point" cx="195" cy="108.4" r="4"/>
<circle class="point" cx="232.8" cy="124.1" r="4"/>
<circle class="point" cx="270.5" cy="137.8" r="4"/>
<circle class="point" cx="308.3" cy="151.5" r="4"/>
</svg><p>Consommation électrique annuelle depuis le début du programme d'économies.</p>`
    }
  ],
  parties: [
    {
      titre: 'Gaz et degrés-jours : ajustement affine',
      intro: 'Le document 1 donne, pour huit mois de chauffage, le nombre de DJU $x_i$ et la consommation de gaz $y_i$ en MWh. Les calculs se font à la calculatrice.',
      questions: [
        {
          enonce: 'Calcule les coordonnées du point moyen $G$ du nuage, au dixième.',
          documents: [0],
          points: 0.75,
          correction: [
            '$$\\begin{aligned} \\overline{x} &= \\dfrac{2\\,155}{8} \\approx 269{,}4 \\\\[8pt] \\overline{y} &= \\dfrac{339{,}2}{8} = 42{,}4 \\end{aligned}$$',
            'Le point moyen est $G(269{,}4\\ ;\\ 42{,}4)$ : un mois moyen de cette série compte 269 DJU et demande 42,4 MWh de gaz.'
          ]
        },
        {
          enonce: 'Donne le coefficient de corrélation linéaire $r$, arrondi au millième. Un ajustement affine est-il justifié ?',
          documents: [0],
          points: 1,
          correction: [
            'La calculatrice donne :$$r \\approx 0{,}996$$',
            '$r$ est très proche de 1, et les points du nuage sont presque alignés : un ajustement affine est justifié.',
            '$r$ est positif : la consommation augmente quand le nombre de DJU augmente.'
          ]
        },
        {
          enonce: 'Détermine l\'équation $y = ax + b$ de la droite d\'ajustement de $y$ en $x$ par la méthode des moindres carrés. Arrondis $a$ au millième et $b$ au dixième.',
          documents: [0],
          points: 1.25,
          correction: [
            'La calculatrice donne $a \\approx 0{,}1222$ et $b \\approx 9{,}50$. Donc :$$y = 0{,}122\\,x + 9{,}5$$',
            'Vérification avec le point moyen, qui est toujours sur la droite :$$0{,}122 \\times 269{,}4 + 9{,}5 \\approx 42{,}37$$On retrouve 42,4 à l\'arrondi près.',
            `<svg viewBox="0 0 360 290" role="img" aria-labelledby="ms3-b-t ms3-b-d">
<title id="ms3-b-t">Nuage de points et droite d'ajustement</title>
<desc id="ms3-b-d">Les huit points et la droite d'équation y = 0,122x + 9,5, qui coupe l'axe vertical à 9,5 MWh.</desc>
<path class="axe" opacity="0.25" d="M44 30V246"/>
<path class="axe" opacity="0.25" d="M77.6 30V246"/>
<path class="axe" opacity="0.25" d="M111.1 30V246"/>
<path class="axe" opacity="0.25" d="M144.7 30V246"/>
<path class="axe" opacity="0.25" d="M178.2 30V246"/>
<path class="axe" opacity="0.25" d="M211.8 30V246"/>
<path class="axe" opacity="0.25" d="M245.3 30V246"/>
<path class="axe" opacity="0.25" d="M278.9 30V246"/>
<path class="axe" opacity="0.25" d="M312.4 30V246"/>
<path class="axe" opacity="0.25" d="M346 30V246"/>
<path class="axe" opacity="0.25" d="M44 246H346"/>
<path class="axe" opacity="0.25" d="M44 215.1H346"/>
<path class="axe" opacity="0.25" d="M44 184.3H346"/>
<path class="axe" opacity="0.25" d="M44 153.4H346"/>
<path class="axe" opacity="0.25" d="M44 122.6H346"/>
<path class="axe" opacity="0.25" d="M44 91.7H346"/>
<path class="axe" opacity="0.25" d="M44 60.9H346"/>
<path class="axe" opacity="0.25" d="M44 30H346"/>
<path class="axe" d="M44 26V246H346"/>
<text class="texte-doux" x="44" y="262" font-size="13" text-anchor="middle">0</text>
<text class="texte-doux" x="111.1" y="262" font-size="13" text-anchor="middle">100</text>
<text class="texte-doux" x="178.2" y="262" font-size="13" text-anchor="middle">200</text>
<text class="texte-doux" x="245.3" y="262" font-size="13" text-anchor="middle">300</text>
<text class="texte-doux" x="312.4" y="262" font-size="13" text-anchor="middle">400</text>
<text class="texte-doux" x="38" y="250" font-size="13" text-anchor="end">0</text>
<text class="texte-doux" x="38" y="219.1" font-size="13" text-anchor="end">10</text>
<text class="texte-doux" x="38" y="188.3" font-size="13" text-anchor="end">20</text>
<text class="texte-doux" x="38" y="157.4" font-size="13" text-anchor="end">30</text>
<text class="texte-doux" x="38" y="126.6" font-size="13" text-anchor="end">40</text>
<text class="texte-doux" x="38" y="95.7" font-size="13" text-anchor="end">50</text>
<text class="texte-doux" x="38" y="64.9" font-size="13" text-anchor="end">60</text>
<text class="texte-doux" x="38" y="34" font-size="13" text-anchor="end">70</text>
<text class="texte-doux" x="4" y="14" font-size="13">Consommation de gaz (MWh)</text>
<text class="texte-doux" x="346" y="282" font-size="13" text-anchor="end">Degrés-jours unifiés du mois</text>
<path class="trait" d="M44 216.7L346 47.3"/>
<circle class="point" cx="319.2" cy="58.4" r="4"/>
<circle class="point" cx="282.2" cy="87.4" r="4"/>
<circle class="point" cx="238.6" cy="103.7" r="4"/>
<circle class="point" cx="168.2" cy="149.7" r="4"/>
<circle class="point" cx="104.4" cy="178.4" r="4"/>
<circle class="point" cx="151.4" cy="158.7" r="4"/>
<circle class="point" cx="235.3" cy="112.7" r="4"/>
<circle class="point" cx="299" cy="72.3" r="4"/>
<text style="paint-order:stroke;stroke:var(--al-fond);stroke-width:5px" class="accent" x="181.6" y="178.1" font-size="13">y = 0,122x + 9,5</text>
</svg><p>Droite des moindres carrés tracée dans le nuage de points.</p>`
          ]
        },
        {
          enonce: 'Que représentent, pour la résidence, les nombres $a = 0{,}122$ et $b = 9{,}5$ ?',
          points: 1.25,
          correction: [
            '$a$ est la pente. Chaque DJU supplémentaire demande 0,122 MWh de gaz, soit 122 kWh. Plus le bâtiment est isolé, plus ce nombre est petit.',
            '$b$ est la consommation prévue pour un mois sans besoin de chauffage, donc pour 0 DJU. Ces 9,5 MWh correspondent surtout à l\'eau chaude sanitaire et aux pertes de sa distribution.'
          ]
        },
        {
          enonce: 'Quelle consommation de gaz peut-on prévoir pour un mois à 230 DJU ? Cette prévision est-elle fiable ?',
          points: 0.75,
          correction: [
            '$$\\begin{aligned} y &= 0{,}122 \\times 230 + 9{,}5 \\\\[8pt] y &\\approx 37{,}6\\ \\text{MWh} \\end{aligned}$$',
            '230 DJU se trouve entre les valeurs mesurées, de 90 à 410 DJU : c\'est une interpolation. La corrélation est forte, donc la prévision est fiable.'
          ]
        }
      ]
    },
    {
      titre: 'Repérer une dérive et prévoir une année',
      intro: 'On modélise la consommation mensuelle de gaz, en MWh, par $y = 0{,}122\\,x + 9{,}5$, où $x$ est le nombre de DJU du mois.<br/><br/>L\'exploitant décide de rechercher un défaut quand la consommation mesurée dépasse de plus de 10 % la consommation prévue.',
      questions: [
        {
          enonce: 'En janvier de l\'année suivante, on relève 340 DJU et une consommation de 57,8 MWh. Calcule l\'écart entre la mesure et la prévision, en pourcentage de la prévision. Faut-il rechercher un défaut ?',
          points: 1.5,
          correction: [
            'Consommation prévue :$$0{,}122 \\times 340 + 9{,}5 = 50{,}98\\ \\text{MWh}$$',
            'Écart relatif :$$\\dfrac{57{,}8 - 50{,}98}{50{,}98} \\approx 0{,}134$$soit 13,4 %.',
            '13,4 % dépasse la limite de 10 % : il faut rechercher un défaut, par exemple une régulation déréglée ou une vanne restée ouverte.'
          ]
        },
        {
          enonce: 'Une année moyenne compte 2 350 DJU, répartis sur 12 mois. Calcule la consommation annuelle de gaz prévue par le modèle.',
          points: 1.25,
          correction: [
            'On additionne les prévisions des 12 mois : les DJU s\'ajoutent, et la part fixe de 9,5 MWh compte 12 fois.',
            '$$\\begin{aligned} E &= 0{,}122 \\times 2\\,350 + 12 \\times 9{,}5 \\\\[8pt] E &= 286{,}7 + 114 \\\\[8pt] E &= 400{,}7\\ \\text{MWh} \\end{aligned}$$',
            'Remplacer directement $x$ par 2 350 ne compterait la part fixe qu\'une fois : il manquerait 104,5 MWh.'
          ]
        },
        {
          enonce: 'Des travaux d\'isolation réduisent de 30 % la pente du modèle. La part fixe ne change pas. Quelle est, en pourcentage, la baisse de la consommation annuelle ?',
          points: 1.25,
          correction: [
            'Seule la part liée au climat baisse de 30 % :$$0{,}30 \\times 286{,}7 \\approx 86{,}0\\ \\text{MWh}$$',
            'Rapport à la consommation annuelle de départ :$$\\dfrac{86{,}0}{400{,}7} \\approx 0{,}215$$',
            'La consommation annuelle baisse de 21,5 % environ, et non de 30 %, car l\'isolation n\'agit pas sur l\'eau chaude sanitaire.'
          ]
        }
      ]
    },
    {
      titre: 'Électricité des auxiliaires : changement de variable',
      intro: 'Depuis sept ans, l\'exploitant règle les vitesses des pompes et des ventilateurs et remplace peu à peu les appareils. Le document 2 donne la consommation électrique annuelle $y_i$, en MWh, en fonction du rang $x_i$ de l\'année.<br/><br/>Le nuage de points est courbé. On pose $z = \\ln y$.',
      questions: [
        {
          enonce: 'Complète le tableau des valeurs $z_i = \\ln y_i$, arrondies au millième, pour les rangs 1 à 7.',
          documents: [1],
          points: 1,
          correction: [
            '<table><thead><tr><th>$x_i$</th><th>$y_i$</th><th>$z_i = \\ln y_i$</th></tr></thead><tbody><tr><td>1</td><td>96</td><td>4,564</td></tr><tr><td>2</td><td>82</td><td>4,407</td></tr><tr><td>3</td><td>70</td><td>4,248</td></tr><tr><td>4</td><td>60</td><td>4,094</td></tr><tr><td>5</td><td>52</td><td>3,951</td></tr><tr><td>6</td><td>45</td><td>3,807</td></tr><tr><td>7</td><td>38</td><td>3,638</td></tr></tbody></table>',
            'Exemple pour la première année :$$\\ln 96 \\approx 4{,}564$$'
          ]
        },
        {
          enonce: 'Détermine une équation $z = ax + b$ de la droite d\'ajustement de $z$ en $x$, avec $a$ et $b$ arrondis au millième. Donne aussi le coefficient de corrélation, arrondi au dix-millième.',
          points: 1.25,
          correction: [
            'On entre les $x_i$ et les $z_i$ dans la calculatrice :$$z = -0{,}153\\,x + 4{,}712$$',
            'Le coefficient de corrélation est :$$r \\approx -0{,}9998$$Il est très proche de $-1$ : les points $(x_i\\ ;\\ z_i)$ sont presque parfaitement alignés.'
          ]
        },
        {
          enonce: 'On prend $z = -0{,}153\\,x + 4{,}712$. Déduis-en que $y = k\\,\\mathrm{e}^{-0{,}153x}$ et donne $k$ arrondi au dixième.',
          points: 1.5,
          correction: [
            '$z = \\ln y$ équivaut à $y = \\mathrm{e}^{z}$. Donc :$$\\begin{aligned} y &= \\mathrm{e}^{-0{,}153x + 4{,}712} \\\\[8pt] y &= \\mathrm{e}^{4{,}712} \\times \\mathrm{e}^{-0{,}153x} \\end{aligned}$$',
            '$$k = \\mathrm{e}^{4{,}712} \\approx 111{,}3$$',
            'Le modèle est :$$y = 111{,}3\\,\\mathrm{e}^{-0{,}153x}$$'
          ]
        },
        {
          enonce: 'D\'après ce modèle, de quel pourcentage la consommation baisse-t-elle chaque année ? Arrondis au dixième.',
          points: 1,
          correction: [
            'Quand $x$ augmente de 1, $y$ est multiplié par :$$\\mathrm{e}^{-0{,}153} \\approx 0{,}858$$',
            '$1 - 0{,}858 = 0{,}142$ : la consommation baisse de 14,2 % par an.'
          ]
        },
        {
          enonce: 'À partir de quel rang d\'année la consommation prévue par le modèle $y = 111{,}3\\,\\mathrm{e}^{-0{,}153x}$ passe-t-elle sous 25 MWh ?',
          points: 1.5,
          correction: [
            'On résout :$$\\begin{aligned} 111{,}3\\,\\mathrm{e}^{-0{,}153x} &\\leq 25 \\\\[8pt] \\mathrm{e}^{-0{,}153x} &\\leq \\dfrac{25}{111{,}3} \\\\[8pt] -0{,}153\\,x &\\leq \\ln\\left(\\dfrac{25}{111{,}3}\\right) \\end{aligned}$$',
            'On divise par $-0{,}153$, nombre négatif : l\'inégalité change de sens.$$\\begin{aligned} x &\\geq -\\dfrac{1}{0{,}153}\\,\\ln\\left(\\dfrac{25}{111{,}3}\\right) \\\\[8pt] x &\\geq 9{,}76 \\end{aligned}$$',
            'La consommation prévue passe sous 25 MWh à partir de la 10ᵉ année. Vérification : 28,1 MWh au rang 9 et 24,1 MWh au rang 10.'
          ]
        }
      ]
    },
    {
      titre: 'Regard critique sur les prévisions',
      intro: 'Pour la consommation électrique des auxiliaires, en MWh, on compare deux modèles établis sur les sept premières années :<br/><br/>• modèle 1, une droite : $y = -9{,}5\\,x + 101{,}3$ ;<br/><br/>• modèle 2, une exponentielle : $y = 111{,}3\\,\\mathrm{e}^{-0{,}153x}$.<br/><br/>La consommation mesurée la 8ᵉ année est de 34 MWh. Le bureau d\'études estime que la ventilation d\'hygiène et la circulation d\'eau demandent toujours <strong>25 MWh par an au moins</strong>.',
      questions: [
        {
          enonce: 'Calcule la prévision de chaque modèle pour la 8ᵉ année. Lequel est le plus proche de la mesure ?',
          points: 1.25,
          correction: [
            'Modèle 1 :$$-9{,}5 \\times 8 + 101{,}3 = 25{,}3\\ \\text{MWh}$$',
            'Modèle 2 :$$111{,}3\\,\\mathrm{e}^{-1{,}224} \\approx 32{,}7\\ \\text{MWh}$$',
            'Le modèle 2 est le plus proche : il manque 1,3 MWh seulement, contre 8,7 MWh pour le modèle 1.'
          ]
        },
        {
          enonce: 'Calcule la prévision du modèle 1 pour la 12ᵉ année. Que faut-il en penser ?',
          points: 1,
          correction: [
            '$$-9{,}5 \\times 12 + 101{,}3 = -12{,}7\\ \\text{MWh}$$',
            'Une consommation ne peut pas être négative. La droite ne peut donc pas servir aussi loin des années mesurées.',
            `<svg viewBox="0 0 360 300" role="img" aria-labelledby="ms3-d-t ms3-d-d">
<title id="ms3-d-t">Comparaison des deux ajustements</title>
<desc id="ms3-d-d">La droite devient négative après la dixième année. La courbe exponentielle décroît en restant positive et suit mieux les points mesurés.</desc>
<path class="axe" opacity="0.25" d="M44 30V256"/>
<path class="axe" opacity="0.25" d="M87.1 30V256"/>
<path class="axe" opacity="0.25" d="M130.3 30V256"/>
<path class="axe" opacity="0.25" d="M173.4 30V256"/>
<path class="axe" opacity="0.25" d="M216.6 30V256"/>
<path class="axe" opacity="0.25" d="M259.7 30V256"/>
<path class="axe" opacity="0.25" d="M302.9 30V256"/>
<path class="axe" opacity="0.25" d="M346 30V256"/>
<path class="axe" opacity="0.25" d="M44 256H346"/>
<path class="axe" opacity="0.25" d="M44 227.8H346"/>
<path class="axe" opacity="0.25" d="M44 199.5H346"/>
<path class="axe" opacity="0.25" d="M44 171.3H346"/>
<path class="axe" opacity="0.25" d="M44 143H346"/>
<path class="axe" opacity="0.25" d="M44 114.8H346"/>
<path class="axe" opacity="0.25" d="M44 86.5H346"/>
<path class="axe" opacity="0.25" d="M44 58.3H346"/>
<path class="axe" opacity="0.25" d="M44 30H346"/>
<path class="axe" d="M44 26V256H346"/>
<text class="texte-doux" x="44" y="272" font-size="13" text-anchor="middle">0</text>
<text class="texte-doux" x="87.1" y="272" font-size="13" text-anchor="middle">2</text>
<text class="texte-doux" x="130.3" y="272" font-size="13" text-anchor="middle">4</text>
<text class="texte-doux" x="173.4" y="272" font-size="13" text-anchor="middle">6</text>
<text class="texte-doux" x="216.6" y="272" font-size="13" text-anchor="middle">8</text>
<text class="texte-doux" x="259.7" y="272" font-size="13" text-anchor="middle">10</text>
<text class="texte-doux" x="302.9" y="272" font-size="13" text-anchor="middle">12</text>
<text class="texte-doux" x="346" y="272" font-size="13" text-anchor="middle">14</text>
<text class="texte-doux" x="38" y="260" font-size="13" text-anchor="end">−40</text>
<text class="texte-doux" x="38" y="231.8" font-size="13" text-anchor="end">−20</text>
<text class="texte-doux" x="38" y="203.5" font-size="13" text-anchor="end">0</text>
<text class="texte-doux" x="38" y="175.3" font-size="13" text-anchor="end">20</text>
<text class="texte-doux" x="38" y="147" font-size="13" text-anchor="end">40</text>
<text class="texte-doux" x="38" y="118.8" font-size="13" text-anchor="end">60</text>
<text class="texte-doux" x="38" y="90.5" font-size="13" text-anchor="end">80</text>
<text class="texte-doux" x="38" y="62.3" font-size="13" text-anchor="end">100</text>
<text class="texte-doux" x="38" y="34" font-size="13" text-anchor="end">120</text>
<text class="texte-doux" x="4" y="14" font-size="13">Consommation (MWh)</text>
<text class="texte-doux" x="346" y="292" font-size="13" text-anchor="end">Rang de l'année</text>
<path class="froid" d="M44 56.4L346 244.3"/>
<path class="trait" d="M44 42.3L47.4 46L50.7 49.6L54.1 53.1L57.4 56.6L60.8 59.9L64.1 63.2L67.5 66.4L70.8 69.5L74.2 72.6L77.6 75.6L80.9 78.5L84.3 81.3L87.6 84.1L91 86.8L94.3 89.5L97.7 92.1L101 94.6L104.4 97.1L107.8 99.5L111.1 101.8L114.5 104.1L117.8 106.4L121.2 108.6L124.5 110.7L127.9 112.8L131.2 114.8L134.6 116.8L138 118.8L141.3 120.7L144.7 122.5L148 124.3L151.4 126.1L154.7 127.8L158.1 129.5L161.4 131.2L164.8 132.8L168.2 134.3L171.5 135.9L174.9 137.4L178.2 138.8L181.6 140.2L184.9 141.6L188.3 143L191.6 144.3L195 145.6L198.4 146.9L201.7 148.1L205.1 149.3L208.4 150.5L211.8 151.7L215.1 152.8L218.5 153.9L221.8 155L225.2 156L228.6 157L231.9 158L235.3 159L238.6 160L242 160.9L245.3 161.8L248.7 162.7L252 163.6L255.4 164.4L258.8 165.2L262.1 166L265.5 166.8L268.8 167.6L272.2 168.3L275.5 169.1L278.9 169.8L282.2 170.5L285.6 171.2L289 171.8L292.3 172.5L295.7 173.1L299 173.7L302.4 174.3L305.7 174.9L309.1 175.5L312.4 176.1L315.8 176.6L319.2 177.2L322.5 177.7L325.9 178.2L329.2 178.7L332.6 179.2L335.9 179.7L339.3 180.1L342.6 180.6L346 181"/>
<path class="axe" d="M44 199.5L346 199.5"/>
<circle class="point" cx="65.6" cy="63.9" r="4"/>
<circle class="point" cx="87.1" cy="83.7" r="4"/>
<circle class="point" cx="108.7" cy="100.6" r="4"/>
<circle class="point" cx="130.3" cy="114.8" r="4"/>
<circle class="point" cx="151.9" cy="126.1" r="4"/>
<circle class="point" cx="173.4" cy="135.9" r="4"/>
<circle class="point" cx="195" cy="145.8" r="4"/>
<circle class="point" cx="216.6" cy="151.5" r="4"/>
<text style="paint-order:stroke;stroke:var(--al-fond);stroke-width:5px" class="accent" x="207.9" y="126.1" font-size="13">Exponentielle</text>
<text style="paint-order:stroke;stroke:var(--al-fond);stroke-width:5px" class="texte" x="238.1" y="233.4" font-size="13">Droite</text>
</svg><p>Les deux modèles prolongés au-delà des mesures. Les points sont les consommations mesurées.</p>`
          ]
        },
        {
          enonce: 'Détermine la limite du modèle 2 en $+\\infty$. Jusqu\'à quelle année ce modèle reste-t-il compatible avec l\'estimation du bureau d\'études ?',
          points: 1.25,
          correction: [
            'Quand $x$ tend vers $+\\infty$, $\\mathrm{e}^{-0{,}153x}$ tend vers 0 :$$\\lim_{x \\to +\\infty} 111{,}3\\,\\mathrm{e}^{-0{,}153x} = 0$$',
            'Le modèle prévoit donc une consommation qui finit par disparaître, ce qui est impossible : les pompes et les ventilateurs doivent tourner.',
            'Il donne 28,1 MWh la 9ᵉ année et 24,1 MWh la 10ᵉ. Il descend sous les 25 MWh nécessaires dès la 10ᵉ année : il est compatible jusqu\'à la 9ᵉ année.'
          ]
        },
        {
          enonce: 'On reconnaît que $r$ est très proche de $-1$ pour le modèle 2. Pourquoi cela ne suffit-il pas pour l\'utiliser à long terme ? Que conseilles-tu à l\'exploitant ?',
          points: 1.25,
          correction: [
            'Le coefficient de corrélation mesure l\'alignement des points mesurés, ici les années 1 à 7. Il ne dit rien de ce qui se passe après.',
            'Une prévision lointaine est une extrapolation : elle suppose que les économies continuent au même rythme. Or les actions les plus efficaces sont faites en premier.',
            'Conseil : utiliser le modèle pour une année ou deux, refaire l\'ajustement avec chaque nouvelle mesure, et garder 25 MWh comme valeur minimale.'
          ]
        }
      ]
    }
  ]
});
