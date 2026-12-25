/* =========================================================
   Spark Learning – data/sujets/maths-sujet-1.js
   Sujet d'entraînement de mathématiques : refroidissement d'un ballon d'eau chaude
   Contenu original.
   ========================================================= */

window.SUJETS.push({
  id: 'maths-sujet-1',
  subject: 'maths',
  title: 'Coupure de chauffage dans un hôtel',
  resume: 'Suivre le refroidissement d\'un ballon d\'eau chaude pendant des travaux de nuit, puis sa remise en température.',
  source: null,
  presentation: 'Un hôtel fermé pour la saison garde son ballon d\'eau chaude sanitaire en température. Ce ballon contient 1 000 L d\'eau. Il est installé dans une chaufferie où l\'air reste à 20 °C.<br/><br/>Pour remplacer la chaudière, l\'installateur doit couper la production de chaleur. Personne ne puise d\'eau pendant les travaux : le ballon et sa boucle de distribution perdent seulement de la chaleur vers l\'air de la chaufferie.<br/><br/>Le cahier des charges impose que l\'eau reste à <strong>55 °C au moins</strong> pendant toute la coupure.<br/><br/>Le sujet étudie le refroidissement, vérifie cette exigence, puis calcule la durée de remise en température. Les quatre parties peuvent se traiter séparément.',
  documents: [
    {
      titre: 'Document 1. Refroidissement de l\'eau du ballon',
      html: `<svg viewBox="0 0 360 290" role="img" aria-labelledby="ms1-c-t ms1-c-d">
<title id="ms1-c-t">Température de l'eau du ballon en fonction du temps</title>
<desc id="ms1-c-d">Courbe décroissante qui part de 60 °C à l'instant 0 et se rapproche de la droite horizontale à 20 °C. La durée va de 0 à 100 heures, la température de 0 à 70 °C.</desc>
<path class="axe" opacity="0.25" d="M44 30V246"/>
<path class="axe" opacity="0.25" d="M74.2 30V246"/>
<path class="axe" opacity="0.25" d="M104.4 30V246"/>
<path class="axe" opacity="0.25" d="M134.6 30V246"/>
<path class="axe" opacity="0.25" d="M164.8 30V246"/>
<path class="axe" opacity="0.25" d="M195 30V246"/>
<path class="axe" opacity="0.25" d="M225.2 30V246"/>
<path class="axe" opacity="0.25" d="M255.4 30V246"/>
<path class="axe" opacity="0.25" d="M285.6 30V246"/>
<path class="axe" opacity="0.25" d="M315.8 30V246"/>
<path class="axe" opacity="0.25" d="M346 30V246"/>
<path class="axe" opacity="0.25" d="M44 246H346"/>
<path class="axe" opacity="0.25" d="M44 230.6H346"/>
<path class="axe" opacity="0.25" d="M44 215.1H346"/>
<path class="axe" opacity="0.25" d="M44 199.7H346"/>
<path class="axe" opacity="0.25" d="M44 184.3H346"/>
<path class="axe" opacity="0.25" d="M44 168.9H346"/>
<path class="axe" opacity="0.25" d="M44 153.4H346"/>
<path class="axe" opacity="0.25" d="M44 138H346"/>
<path class="axe" opacity="0.25" d="M44 122.6H346"/>
<path class="axe" opacity="0.25" d="M44 107.1H346"/>
<path class="axe" opacity="0.25" d="M44 91.7H346"/>
<path class="axe" opacity="0.25" d="M44 76.3H346"/>
<path class="axe" opacity="0.25" d="M44 60.9H346"/>
<path class="axe" opacity="0.25" d="M44 45.4H346"/>
<path class="axe" opacity="0.25" d="M44 30H346"/>
<path class="axe" d="M44 26V246H346"/>
<text class="texte-doux" x="44" y="262" font-size="13" text-anchor="middle">0</text>
<text class="texte-doux" x="104.4" y="262" font-size="13" text-anchor="middle">20</text>
<text class="texte-doux" x="164.8" y="262" font-size="13" text-anchor="middle">40</text>
<text class="texte-doux" x="225.2" y="262" font-size="13" text-anchor="middle">60</text>
<text class="texte-doux" x="285.6" y="262" font-size="13" text-anchor="middle">80</text>
<text class="texte-doux" x="346" y="262" font-size="13" text-anchor="middle">100</text>
<text class="texte-doux" x="38" y="250" font-size="13" text-anchor="end">0</text>
<text class="texte-doux" x="38" y="219.1" font-size="13" text-anchor="end">10</text>
<text class="texte-doux" x="38" y="188.3" font-size="13" text-anchor="end">20</text>
<text class="texte-doux" x="38" y="157.4" font-size="13" text-anchor="end">30</text>
<text class="texte-doux" x="38" y="126.6" font-size="13" text-anchor="end">40</text>
<text class="texte-doux" x="38" y="95.7" font-size="13" text-anchor="end">50</text>
<text class="texte-doux" x="38" y="64.9" font-size="13" text-anchor="end">60</text>
<text class="texte-doux" x="38" y="34" font-size="13" text-anchor="end">70</text>
<text class="texte-doux" x="4" y="14" font-size="13">Température (°C)</text>
<text class="texte-doux" x="346" y="282" font-size="13" text-anchor="end">Durée t (h)</text>
<path class="trait" d="M44 60.9L47.4 63.6L50.7 66.2L54.1 68.8L57.4 71.4L60.8 73.8L64.1 76.3L67.5 78.6L70.8 81L74.2 83.2L77.6 85.5L80.9 87.6L84.3 89.7L87.6 91.8L91 93.9L94.3 95.8L97.7 97.8L101 99.7L104.4 101.5L107.8 103.4L111.1 105.1L114.5 106.9L117.8 108.6L121.2 110.2L124.5 111.9L127.9 113.5L131.2 115L134.6 116.5L138 118L141.3 119.5L144.7 120.9L148 122.3L151.4 123.7L154.7 125L158.1 126.3L161.4 127.6L164.8 128.8L168.2 130L171.5 131.2L174.9 132.4L178.2 133.5L181.6 134.7L184.9 135.7L188.3 136.8L191.6 137.9L195 138.9L198.4 139.9L201.7 140.9L205.1 141.8L208.4 142.7L211.8 143.7L215.1 144.5L218.5 145.4L221.8 146.3L225.2 147.1L228.6 147.9L231.9 148.7L235.3 149.5L238.6 150.3L242 151L245.3 151.8L248.7 152.5L252 153.2L255.4 153.8L258.8 154.5L262.1 155.2L265.5 155.8L268.8 156.4L272.2 157L275.5 157.6L278.9 158.2L282.2 158.8L285.6 159.4L289 159.9L292.3 160.4L295.7 161L299 161.5L302.4 162L305.7 162.5L309.1 163L312.4 163.4L315.8 163.9L319.2 164.3L322.5 164.8L325.9 165.2L329.2 165.6L332.6 166L335.9 166.4L339.3 166.8L342.6 167.2L346 167.6"/>
<path class="pointille" d="M44 184.3L346 184.3"/>
<text style="paint-order:stroke;stroke:var(--al-fond);stroke-width:5px" class="accent" x="231.2" y="131.8" font-size="13">y = f(t)</text>
<text style="paint-order:stroke;stroke:var(--al-fond);stroke-width:5px" class="texte" x="56.1" y="202.8" font-size="13">Air de la chaufferie : 20 °C</text>
</svg><p>Température de l'eau en fonction du temps. L'instant 0 est le début de la coupure.</p>`
    }
  ],
  parties: [
    {
      titre: 'Mise en équation du refroidissement',
      intro: 'On note $\\theta(t)$ la température de l\'eau, en °C, $t$ heures après la coupure. À l\'instant 0, l\'eau est à 60 °C.<br/><br/>Le bilan de puissance s\'écrit :$$C\\,\\theta\'(t) = -G\\,\\big(\\theta(t) - 20\\big)$$avec $C = 1\\,163\\ \\text{Wh/K}$, la capacité thermique de l\'eau, et $G = 23{,}26\\ \\text{W/K}$, le coefficient de pertes du ballon et de sa boucle.',
      questions: [
        {
          enonce: 'Montre que $\\theta$ est solution de l\'équation différentielle $(E)$ :$$y\' + 0{,}02\\,y = 0{,}4$$',
          points: 1,
          correction: [
            'On divise le bilan par $C$ :$$\\begin{aligned} \\theta\' &= -\\dfrac{G}{C}\\,(\\theta - 20) \\\\[8pt] \\theta\' &= -\\dfrac{23{,}26}{1\\,163}\\,(\\theta - 20) \\\\[8pt] \\theta\' &= -0{,}02\\,(\\theta - 20) \\end{aligned}$$',
            'On développe, puis on regroupe les termes en $\\theta$ à gauche :$$\\begin{aligned} \\theta\' &= -0{,}02\\,\\theta + 0{,}4 \\\\[8pt] \\theta\' + 0{,}02\\,\\theta &= 0{,}4 \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Résous l\'équation différentielle homogène $(E_0)$ : $y\' + 0{,}02\\,y = 0$.',
          points: 1,
          correction: [
            'Les solutions de $y\' + a\\,y = 0$ sont les fonctions $t \\mapsto K\\,\\mathrm{e}^{-at}$, où $K$ est une constante réelle.',
            'Ici $a = 0{,}02$. Les solutions de $(E_0)$ sont donc :$$y(t) = K\\,\\mathrm{e}^{-0{,}02t} \\qquad (K \\text{ réel})$$'
          ]
        },
        {
          enonce: 'Détermine une fonction constante solution de $(E)$, puis donne toutes les solutions de $(E)$.',
          points: 1,
          correction: [
            'Une fonction constante $y = c$ a une dérivée nulle. On remplace dans $(E)$ :$$\\begin{aligned} 0 + 0{,}02\\,c &= 0{,}4 \\\\[8pt] c &= \\dfrac{0{,}4}{0{,}02} = 20 \\end{aligned}$$',
            'On ajoute cette solution particulière aux solutions de $(E_0)$ :$$y(t) = K\\,\\mathrm{e}^{-0{,}02t} + 20$$',
            'La constante 20 est la température de l\'air de la chaufferie : c\'est l\'état d\'équilibre.'
          ]
        },
        {
          enonce: 'Détermine l\'expression de $\\theta(t)$ à l\'aide de la température initiale.',
          points: 1,
          correction: [
            'À l\'instant 0, l\'eau est à 60 °C et $\\mathrm{e}^{0} = 1$ :$$\\begin{aligned} \\theta(0) &= 60 \\\\[8pt] K + 20 &= 60 \\\\[8pt] K &= 40 \\end{aligned}$$',
            'La température de l\'eau est donc :$$\\theta(t) = 20 + 40\\,\\mathrm{e}^{-0{,}02t}$$'
          ]
        }
      ]
    },
    {
      titre: 'Étude de la fonction de refroidissement',
      intro: 'On étudie la fonction $f$ définie sur $[0\\ ;\\ +\\infty[$ par :$$f(t) = 20 + 40\\,\\mathrm{e}^{-0{,}02t}$$Elle donne la température de l\'eau, en °C, $t$ heures après la coupure.',
      questions: [
        {
          enonce: 'Détermine la limite de $f$ en $+\\infty$. Interprète-la pour la courbe, puis pour le ballon.',
          points: 1,
          correction: [
            'Quand $t$ tend vers $+\\infty$, $-0{,}02t$ tend vers $-\\infty$, donc $\\mathrm{e}^{-0{,}02t}$ tend vers 0 :$$\\lim_{t \\to +\\infty} f(t) = 20 + 40 \\times 0 = 20$$',
            'Pour la courbe : la droite d\'équation $y = 20$ est une asymptote horizontale en $+\\infty$.',
            'Pour le ballon : si la coupure durait très longtemps, l\'eau finirait à la température de la chaufferie, 20 °C.'
          ]
        },
        {
          enonce: 'Calcule $f\'(t)$, étudie son signe et donne le sens de variation de $f$.',
          points: 1.5,
          correction: [
            'La dérivée de $\\mathrm{e}^{at}$ est $a\\,\\mathrm{e}^{at}$, et celle de la constante 20 est nulle :$$\\begin{aligned} f\'(t) &= 40 \\times (-0{,}02)\\,\\mathrm{e}^{-0{,}02t} \\\\[8pt] f\'(t) &= -0{,}8\\,\\mathrm{e}^{-0{,}02t} \\end{aligned}$$',
            'Une exponentielle est toujours strictement positive. Donc $f\'(t) < 0$ pour tout $t \\geq 0$.',
            '$f$ est strictement décroissante sur $[0\\ ;\\ +\\infty[$ : elle passe de $f(0) = 60$ à une valeur aussi proche que l\'on veut de 20.'
          ]
        },
        {
          enonce: 'Calcule la température de l\'eau après 10 h, 24 h et 48 h, arrondie au dixième de degré.',
          points: 0.75,
          correction: [
            '$$\\begin{aligned} f(10) &= 20 + 40\\,\\mathrm{e}^{-0{,}2} \\approx 52{,}7\\ \\text{°C} \\\\[8pt] f(24) &= 20 + 40\\,\\mathrm{e}^{-0{,}48} \\approx 44{,}8\\ \\text{°C} \\\\[8pt] f(48) &= 20 + 40\\,\\mathrm{e}^{-0{,}96} \\approx 35{,}3\\ \\text{°C} \\end{aligned}$$',
            'La température baisse de 7,3 °C pendant les 10 premières heures, puis de moins en moins vite.'
          ]
        },
        {
          enonce: 'Calcule $f\'(0)$ et interprète ce nombre. Donne l\'équation de la tangente $T$ à la courbe au point d\'abscisse 0.',
          points: 1.25,
          correction: [
            '$$f\'(0) = -0{,}8 \\times \\mathrm{e}^{0} = -0{,}8$$',
            'Au début de la coupure, l\'eau se refroidit à la vitesse de 0,8 °C par heure.',
            'Équation de la tangente :$$\\begin{aligned} y &= f\'(0) \\times (t - 0) + f(0) \\\\[8pt] y &= -0{,}8\\,t + 60 \\end{aligned}$$'
          ]
        },
        {
          enonce: 'À quel instant la tangente $T$ coupe-t-elle la droite d\'équation $y = 20$ ? Que représente cette durée ?',
          points: 0.75,
          correction: [
            'On résout :$$\\begin{aligned} -0{,}8\\,t + 60 &= 20 \\\\[8pt] 0{,}8\\,t &= 40 \\\\[8pt] t &= \\dfrac{40}{0{,}8} = 50\\ \\text{h} \\end{aligned}$$',
            'C\'est la constante de temps $\\tau$ du ballon : $\\tau = \\dfrac{1}{0{,}02} = 50\\ \\text{h}$. Au bout de cette durée, 63 % de l\'écart initial de 40 °C a disparu.'
          ]
        }
      ]
    },
    {
      titre: 'Respect du seuil de 55 °C',
      intro: 'La température de l\'eau, en °C, est $f(t) = 20 + 40\\,\\mathrm{e}^{-0{,}02t}$, avec $t$ en heures depuis la coupure. La courbe de $f$ est donnée dans le document 1.<br/><br/>L\'installateur prévoit de couper la chaudière à 22 h et de rétablir le chauffage à 6 h.',
      questions: [
        {
          enonce: 'À l\'aide du document 1, lis la température de l\'eau après 30 h, puis la durée au bout de laquelle l\'eau est à 45 °C.',
          documents: [0],
          points: 1,
          correction: [
            'À l\'abscisse 30 h, la courbe donne environ 42 °C. Le calcul donne 42,0 °C.',
            'À l\'ordonnée 45 °C, on lit environ 23 à 24 h. Le calcul donne 23,5 h.',
            'Une lecture à 1 °C ou à 2 h près est correcte sur ce graphique.'
          ]
        },
        {
          enonce: 'Détermine par le calcul la durée au bout de laquelle l\'eau atteint 55 °C. Donne le résultat en heures et minutes.',
          points: 1.5,
          correction: [
            'On résout $f(t) = 55$ en isolant l\'exponentielle :$$\\begin{aligned} 20 + 40\\,\\mathrm{e}^{-0{,}02t} &= 55 \\\\[8pt] \\mathrm{e}^{-0{,}02t} &= \\dfrac{35}{40} = 0{,}875 \\end{aligned}$$',
            'On applique le logarithme népérien :$$\\begin{aligned} -0{,}02\\,t &= \\ln(0{,}875) \\\\[8pt] t &= -\\dfrac{\\ln(0{,}875)}{0{,}02} \\\\[8pt] t &\\approx 6{,}68\\ \\text{h} \\end{aligned}$$',
            'Conversion : $0{,}68 \\times 60 \\approx 41$. L\'eau atteint 55 °C au bout de 6 h 41 min environ.'
          ]
        },
        {
          enonce: 'Le cahier des charges est-il respecté avec la coupure prévue ? À quelle température l\'eau sera-t-elle à 6 h ?',
          points: 1,
          correction: [
            'La coupure dure 8 h, de 22 h à 6 h. C\'est plus que 6 h 41 min : l\'eau passe sous 55 °C vers 4 h 41, et le cahier des charges n\'est pas respecté.',
            'Température à 6 h :$$f(8) = 20 + 40\\,\\mathrm{e}^{-0{,}16} \\approx 54{,}1\\ \\text{°C}$$Il manque 0,9 °C.'
          ]
        },
        {
          enonce: 'L\'installateur propose de mieux isoler le ballon et la boucle avant les travaux. La température devient $20 + 40\\,\\mathrm{e}^{-at}$ avec $a = \\dfrac{G}{1\\,163}$, où $G$ est le nouveau coefficient de pertes en W/K.<br/><br/>Quelle valeur de $G$ ne faut-il pas dépasser pour que l\'eau soit encore à 55 °C au moins après 8 h ? Arrondis au dixième.',
          points: 1.75,
          correction: [
            'La température baisse pendant toute la coupure. Il suffit donc qu\'elle soit d\'au moins 55 °C après 8 h :$$\\begin{aligned} 20 + 40\\,\\mathrm{e}^{-8a} &\\geq 55 \\\\[8pt] \\mathrm{e}^{-8a} &\\geq 0{,}875 \\\\[8pt] -8a &\\geq \\ln(0{,}875) \\end{aligned}$$',
            'On divise par $-8$, un nombre négatif : le sens de l\'inégalité change.$$\\begin{aligned} a &\\leq -\\dfrac{\\ln(0{,}875)}{8} \\\\[8pt] a &\\leq 0{,}01669\\ \\text{h}^{-1} \\end{aligned}$$',
            'On revient au coefficient de pertes :$$\\begin{aligned} G &= 1\\,163 \\times a \\\\[8pt] G &\\leq 1\\,163 \\times 0{,}01669 \\\\[8pt] G &\\leq 19{,}4\\ \\text{W/K} \\end{aligned}$$',
            'Il faut donc réduire les pertes de 17 % environ par rapport aux 23,26 W/K de départ.'
          ]
        },
        {
          enonce: 'Sans cette isolation, calcule la température moyenne de l\'eau pendant les 8 h de coupure, au dixième de degré :$$m = \\dfrac{1}{8}\\int_0^8 f(t)\\,\\mathrm{d}t$$',
          points: 1.5,
          correction: [
            'Une primitive de $\\mathrm{e}^{-0{,}02t}$ est $-\\dfrac{1}{0{,}02}\\,\\mathrm{e}^{-0{,}02t}$. Une primitive de $f$ est donc :$$F(t) = 20t - 2\\,000\\,\\mathrm{e}^{-0{,}02t}$$',
            'Calcul de l\'intégrale :$$\\begin{aligned} F(8) &= 160 - 2\\,000\\,\\mathrm{e}^{-0{,}16} \\\\[8pt] F(8) &\\approx -1\\,544{,}29 \\\\[8pt] F(0) &= -2\\,000 \\\\[8pt] F(8) - F(0) &\\approx 455{,}71 \\end{aligned}$$',
            'Valeur moyenne :$$m \\approx \\dfrac{455{,}71}{8} \\approx 57{,}0\\ \\text{°C}$$Cette valeur est bien comprise entre 54,1 °C et 60 °C.'
          ]
        }
      ]
    },
    {
      titre: 'Remise en température',
      intro: 'À la fin des travaux, l\'eau est à 54 °C. Une résistance électrique la réchauffe avec une puissance constante $P = 11\\,630\\ \\text{W}$. Les pertes vers la chaufferie continuent.<br/><br/>On note $g(t)$ la température de l\'eau, en °C, $t$ heures après la mise en marche. Le bilan de puissance s\'écrit :$$1\\,163\\,g\'(t) = 11\\,630 - 23{,}26\\,\\big(g(t) - 20\\big)$$',
      questions: [
        {
          enonce: 'Montre que $g$ est solution de l\'équation différentielle $y\' + 0{,}02\\,y = 10{,}4$.',
          points: 1,
          correction: [
            'On divise le bilan par 1 163 :$$g\' = 10 - 0{,}02\\,(g - 20)$$',
            'On développe et on regroupe :$$\\begin{aligned} g\' &= 10 - 0{,}02\\,g + 0{,}4 \\\\[8pt] g\' + 0{,}02\\,g &= 10{,}4 \\end{aligned}$$'
          ]
        },
        {
          enonce: 'Vérifie que la fonction $g(t) = 520 - 466\\,\\mathrm{e}^{-0{,}02t}$ est solution de cette équation et qu\'elle respecte la température de départ.',
          points: 1.25,
          correction: [
            'Dérivée :$$\\begin{aligned} g\'(t) &= -466 \\times (-0{,}02)\\,\\mathrm{e}^{-0{,}02t} \\\\[8pt] g\'(t) &= 9{,}32\\,\\mathrm{e}^{-0{,}02t} \\end{aligned}$$',
            'Deuxième terme :$$0{,}02\\,g(t) = 10{,}4 - 9{,}32\\,\\mathrm{e}^{-0{,}02t}$$',
            'On additionne : les exponentielles s\'annulent.$$g\'(t) + 0{,}02\\,g(t) = 10{,}4$$',
            'Température de départ :$$g(0) = 520 - 466 = 54\\ \\text{°C}$$'
          ]
        },
        {
          enonce: 'Au bout de combien de minutes l\'eau est-elle revenue à 60 °C ? Arrondis à la minute.',
          points: 1,
          correction: [
            'On résout $g(t) = 60$ :$$\\begin{aligned} 520 - 466\\,\\mathrm{e}^{-0{,}02t} &= 60 \\\\[8pt] \\mathrm{e}^{-0{,}02t} &= \\dfrac{460}{466} \\\\[8pt] t &= -50 \\times \\ln\\left(\\dfrac{460}{466}\\right) \\\\[8pt] t &\\approx 0{,}648\\ \\text{h} \\end{aligned}$$',
            'Conversion : $0{,}648 \\times 60 \\approx 39$. L\'eau est à 60 °C au bout de 39 minutes environ.'
          ]
        },
        {
          enonce: 'La limite de $g$ en $+\\infty$ est 520. Cette valeur a-t-elle un sens pour le ballon ? Pourquoi ?',
          points: 0.75,
          correction: [
            'Non. L\'eau ne peut pas atteindre 520 °C : le modèle ne tient compte ni de l\'ébullition, ni du thermostat qui coupe la résistance.',
            'Le modèle n\'est valable que pour la durée du réchauffage, entre 54 °C et 60 °C. Au-delà, le thermostat arrête la résistance.'
          ]
        }
      ]
    }
  ]
});
