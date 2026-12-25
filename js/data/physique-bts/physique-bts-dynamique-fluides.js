/* =========================================================
   Spark Learning – data/physique-bts/physique-bts-dynamique-fluides.js
   Physique-chimie : dynamique des fluides
   ========================================================= */

window.MODULES.push({
  id: 'physique-bts-dynamique-fluides',
  level: 3, subject: 'physique',
  programmes: ['fed', 'gcb'],
  title: 'Dynamique des fluides',
  subtitle: 'Débit, relation de Bernoulli, nombre de Reynolds et pertes de charge',
  keywords: ['Débit', 'Conservation du débit', 'Relation de Bernoulli', 'Nombre de Reynolds', 'Pertes de charge', 'Hauteur manométrique'],

  cours: {
    intro: 'Dans un réseau de chauffage, le circulateur fait avancer l\'eau jusqu\'aux radiateurs. Si le tuyau est trop fin, l\'eau va vite, frotte beaucoup, et le circulateur ne suffit plus.<br/><br/>Pour choisir un diamètre et une pompe, on relie quatre grandeurs : le débit, la vitesse, la pression et l\'énergie perdue par frottement.',
    principe: '<strong>Le débit se conserve.</strong> Un liquide ne se comprime presque pas : ce qui entre dans un tuyau en ressort. Si le tuyau rétrécit, le fluide accélère.<br/><br/><strong>L\'énergie se conserve aussi.</strong> Le long d\'une conduite, un fluide possède de l\'énergie sous trois formes : la pression, la vitesse et l\'altitude. Sans frottement ni pompe, la somme des trois reste la même. Si la vitesse augmente à altitude constante, la pression baisse : c\'est l\'effet Venturi.<br/><br/><strong>Un fluide réel frotte.</strong> Sa viscosité freine l\'écoulement. L\'énergie perdue s\'appelle la <strong>perte de charge</strong>, et la pompe doit la fournir.<br/><br/><strong>Deux régimes existent.</strong> En régime laminaire, les filets de fluide glissent en parallèle. En régime turbulent, ils se mélangent en tourbillons et la perte de charge augmente bien plus vite avec le débit. Le nombre de Reynolds permet de savoir dans quel cas on se trouve.',
    diagram: {
      title: 'Un rétrécissement accélère le fluide et fait baisser la pression',
      svg: `
        <svg viewBox="0 0 360 230" role="img" aria-labelledby="dyf-a-t dyf-a-d">
          <title id="dyf-a-t">Effet Venturi dans une conduite horizontale</title>
          <desc id="dyf-a-d">Une conduite horizontale se resserre au milieu. Deux tubes verticaux montrent la pression : le niveau est haut sur la partie large et plus bas sur la partie étroite, où le fluide va plus vite.</desc>
          <path class="axe" d="M20 124H65V30M75 30V124H120L160 146H185V30M195 30V146H220L260 124H340"/>
          <path class="axe" d="M20 196H120L160 174H220L260 196H340"/>
          <path class="froid" d="M65 55H75M185 95H195"/>
          <path class="pointille" d="M79 55H232M199 95H232"/>
          <path class="trait-doux" d="M226 58V92M222 66L226 57L230 66M222 84L226 93L230 84"/>
          <path class="trait" d="M34 160H60M52 154L61 160L52 166M164 160H214M206 154L215 160L206 166"/>
          <text class="texte" x="70" y="165" font-size="13">v1</text>
          <text class="texte" x="190" y="193" font-size="13" text-anchor="middle">v2</text>
          <text class="texte" x="57" y="90" font-size="13" text-anchor="end">p1</text>
          <text class="texte" x="177" y="116" font-size="13" text-anchor="end">p2</text>
          <text class="texte-doux" x="238" y="79" font-size="13">écart de pression</text>
          <text class="texte" x="70" y="218" font-size="13" text-anchor="middle">Section S1</text>
          <text class="texte" x="190" y="218" font-size="13" text-anchor="middle">Section S2</text>
        </svg>`,
      caption: 'Dans la partie étroite, la vitesse est plus grande et la pression plus faible. Mesurer cet écart permet de calculer le débit.'
    },
    diagrams: [
      {
        title: 'Écoulement laminaire et écoulement turbulent',
        svg: `
        <svg viewBox="0 0 360 250" role="img" aria-labelledby="dyf-b-t dyf-b-d">
          <title id="dyf-b-t">Profils de vitesse en régime laminaire et en régime turbulent</title>
          <desc id="dyf-b-d">En haut, un tuyau en régime laminaire : les filets de fluide sont parallèles et la vitesse est bien plus grande au centre. En bas, un tuyau en régime turbulent : les filets se mélangent et le profil de vitesse est plus aplati.</desc>
          <text class="texte" x="30" y="24" font-size="13">Régime laminaire : Re inférieur à 2 000</text>
          <path class="axe" d="M30 38H335M30 108H335"/>
          <path class="trait" d="M60 38Q200 73 60 108"/>
          <path class="trait" d="M60 73H129M121 68L130 73L121 78M60 55H110M102 50L111 55L102 60M60 91H110M102 86L111 91L102 96"/>
          <path class="pointille" d="M60 38V108"/>
          <path class="froid" d="M165 55H320M165 73H320M165 91H320"/>
          <text class="texte" x="30" y="150" font-size="13">Régime turbulent : Re supérieur à 3 000</text>
          <path class="axe" d="M30 164H335M30 234H335"/>
          <path class="trait" d="M60 164C120 164 120 234 60 234"/>
          <path class="trait" d="M60 199H104M96 194L105 199L96 204M60 182H98M90 177L99 182L90 187M60 216H98M90 211L99 216L90 221"/>
          <path class="pointille" d="M60 164V234"/>
          <path class="froid" d="M165 182C180 168 192 200 208 184S236 172 250 188S282 196 320 178"/>
          <path class="froid" d="M165 202C176 214 190 188 204 206S232 214 246 200S286 210 320 198"/>
          <path class="froid" d="M165 220C184 228 200 212 218 222S262 226 276 216S306 222 320 218"/>
        </svg>`,
        caption: 'Les flèches montrent la vitesse dans la section : elle est nulle contre la paroi et maximale au centre.'
      }
    ],
    definitions: [
      { term: 'Débit volumique $q_v$', def: 'Volume de fluide qui traverse une section chaque seconde, en m³/s. Sur un chantier, on l\'exprime souvent en m³/h ou en L/h.' },
      { term: 'Débit massique $q_m$', def: 'Masse de fluide qui traverse une section chaque seconde, en kg/s : $q_m = \\rho \\times q_v$.' },
      { term: 'Viscosité dynamique $\\eta$', def: 'Résistance d\'un fluide à l\'écoulement, en Pa·s. Elle diminue quand un liquide chauffe et augmente quand on ajoute du glycol à l\'eau. Elle se note aussi $\\mu$.' },
      { term: 'Nombre de Reynolds $Re$', def: 'Nombre sans unité qui indique le régime. En dessous de 2 000 environ, l\'écoulement est laminaire. Au-dessus de 3 000 environ, il est turbulent. Entre les deux, il est instable.' },
      { term: 'Perte de charge $\\Delta p$', def: 'Baisse de pression due aux frottements. Elle est régulière le long des tuyaux droits et singulière dans les coudes, les vannes et les tés.' },
      { term: 'Hauteur manométrique $H_{mt}$', def: 'Énergie fournie par la pompe au fluide, exprimée en mètres de colonne de fluide (mCE pour l\'eau).' },
      { term: 'Fluide parfait', def: 'Fluide sans viscosité, donc sans perte de charge. C\'est un modèle simplifié, utile sur une courte distance.' }
    ],
    formulas: [
      { tex: 'q_v = S \\times v', legende: '$q_v$ : débit volumique (m³/s)<br/>$S$ : section de passage (m²), avec $S = \\dfrac{\\pi D^2}{4}$ pour un tuyau<br/>$v$ : vitesse moyenne (m/s)<br/>Conservation du débit : $S_1 \\times v_1 = S_2 \\times v_2$' },
      { tex: '\\begin{aligned} &\\dfrac{p_1}{\\rho g} + \\dfrac{v_1^2}{2g} + z_1 + H_{mt} \\\\[8pt] &= \\dfrac{p_2}{\\rho g} + \\dfrac{v_2^2}{2g} + z_2 + \\Delta h \\end{aligned}', legende: 'Relation de Bernoulli en hauteurs, du point 1 vers le point 2<br/>$z$ : altitude (m)<br/>$H_{mt}$ : hauteur manométrique de la pompe (m), 0 sans pompe<br/>$\\Delta h$ : pertes de charge (m), 0 pour un fluide parfait' },
      { tex: 'Re = \\dfrac{\\rho \\times v \\times D}{\\eta}', legende: '$Re$ : nombre de Reynolds, sans unité<br/>$D$ : diamètre intérieur (m)<br/>$\\eta$ : viscosité dynamique (Pa·s)' },
      { tex: '\\Delta p = \\dfrac{8 \\times \\eta \\times L \\times q_v}{\\pi \\times r^4}', legende: 'Loi de Poiseuille, en régime laminaire seulement<br/>$\\Delta p$ : perte de charge (Pa)<br/>$L$ : longueur du tuyau (m)<br/>$r$ : rayon intérieur (m)' },
      { tex: '\\Delta p = \\lambda \\times \\dfrac{L}{D} \\times \\dfrac{\\rho \\times v^2}{2}', legende: 'Pertes de charge régulières<br/>$\\lambda$ : coefficient de perte de charge, lu sur le diagramme de Moody (sans unité, parfois noté $f$)<br/>Passage en mètres : $\\Delta h = \\dfrac{\\Delta p}{\\rho \\times g}$' },
      { tex: 'P_{\\text{hyd}} = \\rho \\times g \\times q_v \\times H_{mt}', legende: '$P_{\\text{hyd}}$ : puissance hydraulique fournie au fluide (W)<br/>La puissance électrique absorbée est plus grande : $P_a = \\dfrac{P_{\\text{hyd}}}{\\text{rendement}}$' }
    ],
    method: {
      title: 'Calculer la perte de charge d\'une conduite droite',
      steps: [
        'Convertir le débit en m³/s et le diamètre en mètres.',
        'Calculer la vitesse à partir du débit et de la section.',
        'Calculer le nombre de Reynolds et en déduire le régime.',
        'En régime laminaire, utiliser la loi de Poiseuille. En régime turbulent, lire $\\lambda$ sur le diagramme de Moody.',
        'Calculer la perte de charge en pascals, puis la convertir en mètres de colonne de fluide si besoin.'
      ]
    },
    example: {
      statement: 'Un circuit de chauffage transporte 1,5 m³/h d\'eau à 60 °C dans 40 m de tuyau de 26 mm de diamètre intérieur. À cette température, $\\rho = 983\\ \\text{kg/m}^3$ et $\\eta = 4{,}7 \\times 10^{-4}\\ \\text{Pa·s}$.<br/><br/>Le diagramme de Moody donne $\\lambda = 0{,}025$. Déterminer le régime, puis la perte de charge régulière.',
      steps: [
        'Section du tuyau, puis vitesse :$$\\begin{aligned} S &= \\dfrac{\\pi \\times 0{,}026^2}{4} = 5{,}31 \\times 10^{-4}\\ \\text{m}^2 \\\\[8pt] v &= \\dfrac{q_v}{S} = \\dfrac{1{,}5}{3600 \\times 5{,}31 \\times 10^{-4}} \\\\[8pt] v &= 0{,}785\\ \\text{m/s} \\end{aligned}$$',
        'Nombre de Reynolds :$$\\begin{aligned} Re &= \\dfrac{\\rho \\times v \\times D}{\\eta} \\\\[8pt] Re &= \\dfrac{983 \\times 0{,}785 \\times 0{,}026}{4{,}7 \\times 10^{-4}} \\\\[8pt] Re &= 42\\,700 \\end{aligned}$$Ce nombre dépasse 3 000 : l\'écoulement est turbulent.',
        'Perte de charge régulière :$$\\begin{aligned} \\Delta p &= \\lambda \\times \\dfrac{L}{D} \\times \\dfrac{\\rho \\times v^2}{2} \\\\[8pt] \\Delta p &= 0{,}025 \\times \\dfrac{40}{0{,}026} \\times \\dfrac{983 \\times 0{,}785^2}{2} \\\\[8pt] \\Delta p &= 11\\,600\\ \\text{Pa} \\end{aligned}$$'
      ],
      answer: 'L\'écoulement est turbulent. La perte de charge régulière est d\'environ 11 600 Pa, soit 1,2 m de colonne d\'eau. Il faut encore ajouter les coudes, les vannes et les radiateurs.'
    },
    piege: '<strong>Ajouter la hauteur du bâtiment pour choisir un circulateur de chauffage.</strong> Le circuit est fermé : l\'eau qui monte est compensée par l\'eau qui redescend. Le circulateur ne lutte que contre les pertes de charge.<br/><br/>La hauteur compte seulement en circuit ouvert, par exemple pour remplir une bâche sur un toit.',
    recap: [
      'Le débit est le même tout le long d\'une conduite sans piquage : si la section diminue, la vitesse augmente.',
      'Sans pompe ni frottement, la somme des hauteurs de pression, de vitesse et d\'altitude est constante.',
      'Le nombre de Reynolds donne le régime : laminaire sous 2 000 environ, turbulent au-dessus de 3 000 environ.',
      'En régime turbulent, doubler le débit multiplie les pertes de charge par 4 environ.',
      'La pompe doit fournir l\'énergie perdue par frottement et, en circuit ouvert, celle qui sert à élever le fluide.'
    ]
  },

  quiz: [
    {
      q: 'Dans une conduite, la section passe de 12 cm² à 4 cm². L\'eau arrive à 2 m/s. Quelle est sa vitesse dans la partie étroite ?',
      options: ['0,67 m/s', '2 m/s', '6 m/s', '18 m/s'],
      answer: 2,
      correction: 'Le débit se conserve :$$v_2 = v_1 \\times \\dfrac{S_1}{S_2} = 2 \\times \\dfrac{12}{4} = 6\\ \\text{m/s}$$Inverser le rapport des sections donne 0,67 m/s : l\'eau ralentirait dans le rétrécissement, ce qui est impossible.'
    },
    {
      q: 'On remplace un tuyau par un autre de diamètre deux fois plus petit, sans changer le débit. Que devient la vitesse de l\'eau ?',
      options: ['Elle est multipliée par 4', 'Elle est multipliée par 2', 'Elle est divisée par 2', 'Elle reste la même'],
      answer: 0,
      correction: 'La section dépend du carré du diamètre : elle est divisée par 4. La vitesse est donc multipliée par 4. Répondre 2 revient à oublier ce carré.'
    },
    {
      q: 'De l\'eau traverse un rétrécissement horizontal. Que devient sa pression dans la partie étroite, sans tenir compte des frottements ?',
      options: ['Elle augmente, car l\'eau est plus serrée', 'Elle diminue, car la vitesse augmente', 'Elle ne change pas, car le débit se conserve', 'Elle augmente autant que la vitesse'],
      answer: 1,
      correction: 'L\'énergie totale se conserve. L\'eau gagne de l\'énergie de vitesse, elle perd donc de l\'énergie de pression. L\'image d\'une eau « serrée », donc plus comprimée, est trompeuse.'
    },
    {
      q: 'L\'eau circule à 3 m/s dans un tuyau de 15 cm² de section. Quel est son débit ?',
      options: ['0,45 L/s', '5 L/s', '45 L/s', '4,5 L/s'],
      answer: 3,
      correction: '$15\\ \\text{cm}^2 = 15 \\times 10^{-4}\\ \\text{m}^2$, donc :$$q_v = 15 \\times 10^{-4} \\times 3 = 4{,}5 \\times 10^{-3}\\ \\text{m}^3\\text{/s}$$Un litre par seconde vaut $10^{-3}\\ \\text{m}^3\\text{/s}$ : le débit est de 4,5 L/s.'
    },
    {
      q: 'Une bâche ouverte se vide par un petit orifice situé 1,8 m sous la surface. À quelle vitesse l\'eau sort-elle, sans tenir compte des frottements ?',
      options: ['4,2 m/s', '5,9 m/s', '17,7 m/s', '35,3 m/s'],
      answer: 1,
      correction: 'La relation de Bernoulli entre la surface et l\'orifice donne :$$v = \\sqrt{2 g h} = \\sqrt{2 \\times 9{,}81 \\times 1{,}8} = 5{,}9\\ \\text{m/s}$$La valeur 35,3 oublie la racine carrée, et 4,2 oublie le facteur 2.'
    },
    {
      q: 'Un technicien calcule un nombre de Reynolds de 21 000 dans une conduite d\'eau glacée. Que peut-il en conclure ?',
      options: ['L\'écoulement est laminaire', 'Le débit est de 21 000 L/h', 'L\'écoulement est turbulent', 'La conduite est trop petite'],
      answer: 2,
      correction: 'Au-dessus de 3 000 environ, le régime est turbulent. C\'est le cas courant dans les réseaux d\'eau. Le nombre de Reynolds n\'a pas d\'unité et ne suffit pas à juger un diamètre.'
    },
    {
      q: 'De l\'eau passe de 2 m/s à 6 m/s dans une conduite horizontale sans frottement. De combien sa pression baisse-t-elle ?',
      options: ['16 000 Pa', '8 000 Pa', '32 000 Pa', '4 000 Pa'],
      answer: 0,
      correction: 'On compare les carrés des vitesses :$$\\Delta p = \\dfrac{1000 \\times (6^2 - 2^2)}{2} = 16\\,000\\ \\text{Pa}$$Mettre au carré la différence des vitesses, 4 m/s, donne 8 000 Pa.'
    },
    {
      q: 'En régime turbulent, on double le débit dans un réseau dont le coefficient $\\lambda$ reste constant. Que deviennent les pertes de charge ?',
      options: ['Elles doublent', 'Elles sont divisées par 2', 'Elles restent les mêmes', 'Elles sont multipliées par 4'],
      answer: 3,
      correction: 'Les pertes de charge dépendent du carré de la vitesse : $2^2 = 4$. Elles ne doubleraient qu\'en régime laminaire, où elles sont proportionnelles au débit.'
    },
    {
      q: 'En régime laminaire, on divise par 2 le diamètre d\'un tuyau en gardant le même débit. Que prévoit la loi de Poiseuille pour la perte de charge ?',
      options: ['Elle est multipliée par 2', 'Elle est multipliée par 4', 'Elle est multipliée par 8', 'Elle est multipliée par 16'],
      answer: 3,
      correction: 'Le rayon est au dénominateur, à la puissance 4 : $2^4 = 16$. Une petite réduction de diamètre coûte donc très cher en énergie de pompage.'
    },
    {
      q: 'Pourquoi ne compte-t-on pas la hauteur de l\'immeuble pour choisir le circulateur d\'un réseau de chauffage fermé ?',
      options: ['L\'eau qui redescend compense l\'eau qui monte', 'L\'eau chaude monte toute seule dans les radiateurs', 'Le vase d\'expansion pousse l\'eau vers le haut', 'Les pertes de charge sont plus fortes en bas'],
      answer: 0,
      correction: 'Dans un circuit fermé, l\'eau revient à son point de départ : la variation totale d\'altitude est nulle. Le vase d\'expansion maintient la pression, mais il ne fait pas circuler l\'eau.'
    }
  ],

  exercices: [
    {
      titre: 'Choisir le diamètre d\'une conduite',
      source: null,
      generate() {
        const cas = pick([
          { t: 'une conduite de chauffage qui alimente les radiateurs d\'une école', q: [15, 60], pas: 0.1, v: [0.7, 1.1], f: 'l\'eau', d: 1 },
          { t: 'une gaine circulaire qui souffle l\'air neuf d\'un plateau de bureaux', q: [60, 240], pas: 10, v: [3, 5], f: 'l\'air', d: 0 },
          { t: 'une conduite d\'eau glacée qui alimente des ventilo-convecteurs', q: [40, 120], pas: 0.1, v: [1, 1.5], f: 'l\'eau', d: 1 }
        ]);
        const q = parseFloat((rand(cas.q[0], cas.q[1]) * cas.pas).toFixed(1));
        const v = randFloat(cas.v[0], cas.v[1], 1);
        const s4 = parseFloat((q / 3600 / v * 1e4).toFixed(2));
        const d = Math.round(Math.sqrt(4 * s4 * 1e-4 / Math.PI) * 1000);
        return {
          statement: `Au bureau d'études, Léa dimensionne ${cas.t}. Le débit prévu est de ${nb(q, cas.d)} m³/h. Pour limiter le bruit et les frottements, ${cas.f} ne doit pas dépasser ${nb(v, 1)} m/s.<br/><br/><strong>Quel diamètre intérieur minimal faut-il, en mm, arrondi à l'unité ?</strong>`,
          answer: d, tolerance: Math.max(0.6, 0.01 * d), unit: 'mm',
          pieges: [d / 2, Math.sqrt(s4 * 1e-4) * 1000, d * 2],
          hint: 'Convertis le débit en m³/s, calcule la section nécessaire avec la vitesse maximale, puis cherche le diamètre du disque qui a cette section.',
          solution: [
            `Section nécessaire :$$\\begin{aligned} S &= \\dfrac{q_v}{v} \\\\[8pt] S &= \\dfrac{${fr(q, cas.d)}}{3600 \\times ${fr(v, 1)}} \\\\[8pt] S &= ${fr(s4, 2)} \\times 10^{-4}\\ \\text{m}^2 \\end{aligned}$$`,
            `Diamètre du disque de même surface :$$\\begin{aligned} D &= \\sqrt{\\dfrac{4 \\times S}{\\pi}} \\\\[8pt] D &= \\sqrt{\\dfrac{4 \\times ${fr(s4, 2)} \\times 10^{-4}}{\\pi}} \\\\[8pt] D &= ${fr(d / 1000, 3)}\\ \\text{m} = ${d}\\ \\text{mm} \\end{aligned}$$`,
            'On choisit ensuite, dans le catalogue, le diamètre intérieur égal ou juste supérieur.'
          ]
        };
      }
    },
    {
      titre: 'Trouver le régime d\'écoulement',
      source: null,
      generate() {
        const cas = pick([
          { t: 'le circuit d\'eau glycolée de panneaux solaires', f: 'l\'eau glycolée', rho: 1040, eta: 3.0, e: 3, d: [16, 28], v: [0.2, 0.6] },
          { t: 'une boucle de plancher chauffant', f: 'l\'eau à 35 °C', rho: 994, eta: 7.2, e: 4, d: [13, 20], v: [0.15, 0.5] },
          { t: 'une colonne de chauffage', f: 'l\'eau à 60 °C', rho: 983, eta: 4.7, e: 4, d: [20, 54], v: [0.4, 1] }
        ]);
        const D = rand(cas.d[0], cas.d[1]), v = randFloat(cas.v[0], cas.v[1], 2);
        const re = Math.round(cas.rho * v * D / 1000 / (cas.eta * Math.pow(10, -cas.e)) / 10) * 10;
        const regime = re < 2000 ? 'Ce nombre est inférieur à 2 000 : l\'écoulement est laminaire.' : re > 3000 ? 'Ce nombre est supérieur à 3 000 : l\'écoulement est turbulent.' : 'Ce nombre est entre 2 000 et 3 000 : l\'écoulement est instable, entre les deux régimes.';
        return {
          statement: `Avant de calculer les pertes de charge, Hugo vérifie le régime d'écoulement dans ${cas.t}. Le tuyau mesure ${D} mm de diamètre intérieur et ${cas.f} y circule à ${nb(v, 2)} m/s.<br/><br/>La documentation donne une masse volumique de ${nb(cas.rho)} kg/m³ et une viscosité dynamique de $${fr(cas.eta, 1)} \\times 10^{-${cas.e}}\\ \\text{Pa·s}$.<br/><br/><strong>Quel est le nombre de Reynolds, sans unité, arrondi à la dizaine ?</strong>`,
          answer: re, tolerance: 0.015 * re, unit: '',
          pieges: [re * 1000, re / 2, re / cas.rho],
          hint: 'Le diamètre doit être en mètres. Multiplie la masse volumique, la vitesse et le diamètre, puis divise par la viscosité.',
          solution: [
            'Formule :$$Re = \\dfrac{\\rho \\times v \\times D}{\\eta}$$',
            `Application numérique :$$\\begin{aligned} Re &= \\dfrac{${cas.rho} \\times ${fr(v, 2)} \\times ${fr(D / 1000, 3)}}{${fr(cas.eta, 1)} \\times 10^{-${cas.e}}} \\\\[8pt] Re &= ${re} \\end{aligned}$$`,
            regime
          ]
        };
      }
    },
    {
      titre: 'Perte de charge d\'une canalisation droite',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la liaison enterrée entre deux bâtiments d\'un lycée', L: [60, 150], d: [50, 80], v: [1.2, 1.8] },
          { t: 'la canalisation de chauffage d\'un gymnase', L: [40, 100], d: [32, 50], v: [0.6, 0.9] }
        ]);
        const L = 5 * rand(cas.L[0] / 5, cas.L[1] / 5), D = rand(cas.d[0], cas.d[1]);
        const v = randFloat(cas.v[0], cas.v[1], 1), lam = pick([0.02, 0.022, 0.024]);
        const dp = parseFloat((lam * L / (D / 1000) * 980 * v * v / 2 / 1000).toFixed(1));
        const nl = lam === 0.02 ? 2 : 3;
        return {
          statement: `Pour choisir un circulateur, Samira calcule les frottements dans ${cas.t}. Le tuyau droit mesure ${L} m de long et ${D} mm de diamètre intérieur. L'eau y circule à ${nb(v, 1)} m/s et sa masse volumique est de 980 kg/m³.<br/><br/>L'écoulement est turbulent. Samira lit un coefficient de perte de charge de ${nb(lam, nl)} sur le diagramme de Moody.<br/><br/><strong>Quelle est la perte de charge régulière, en kPa, arrondie au dixième ?</strong>`,
          answer: dp, tolerance: Math.max(0.1, 0.015 * dp), unit: 'kPa',
          pieges: [dp * 2, dp / v / v, dp / 2, dp / v],
          hint: 'Calcule d\'abord le rapport de la longueur au diamètre, tous deux en mètres. N\'oublie ni le carré de la vitesse ni la division par 2.',
          solution: [
            'Formule des pertes de charge régulières :$$\\Delta p = \\lambda \\times \\dfrac{L}{D} \\times \\dfrac{\\rho \\times v^2}{2}$$',
            `Application numérique :$$\\Delta p = ${fr(lam, nl)} \\times \\dfrac{${L}}{${fr(D / 1000, 3)}} \\times \\dfrac{980 \\times ${fr(v, 1)}^2}{2}$$`,
            `Résultat, en divisant les pascals par 1 000 :$$\\Delta p = ${fr(dp, 1)}\\ \\text{kPa}$$`
          ]
        };
      }
    },
    {
      titre: 'Puissance électrique d\'une pompe',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la pompe qui remplit la bâche d\'eau d\'un immeuble', q: [30, 80], h: [18, 32], r: [50, 62] },
          { t: 'la pompe d\'eau glacée d\'un hôpital', q: [150, 400], h: [12, 22], r: [65, 78] }
        ]);
        const q = parseFloat((rand(cas.q[0], cas.q[1]) / 10).toFixed(1)), h = rand(cas.h[0], cas.h[1]), r = rand(cas.r[0], cas.r[1]);
        const ph = Math.round(9810 * q / 3600 * h);
        const pa = Math.round(Math.round(ph / (r / 100)) / 10) / 100;
        return {
          statement: `Le responsable de maintenance contrôle ${cas.t}. Elle débite ${nb(q, 1)} m³/h avec une hauteur manométrique de ${h} m. D'après la notice, le rendement global de la pompe et de son moteur est de ${r} % à ce point de fonctionnement.<br/><br/>On prend 1 000 kg/m³ et 9,81 N/kg.<br/><br/><strong>Quelle puissance électrique la pompe absorbe-t-elle, en kW, arrondie au centième ?</strong>`,
          answer: pa, tolerance: Math.max(0.011, 0.012 * pa), unit: 'kW',
          pieges: [ph / 1000, ph * r / 1e5, pa * 3.6],
          hint: 'Calcule la puissance reçue par l\'eau avec le débit en m³/s. La pompe absorbe plus que cette puissance, à cause de ses pertes.',
          solution: [
            `Puissance hydraulique :$$\\begin{aligned} P_{\\text{hyd}} &= \\rho \\times g \\times q_v \\times H_{mt} \\\\[4pt] P_{\\text{hyd}} &= 1000 \\times 9{,}81 \\times \\dfrac{${fr(q, 1)}}{3600} \\times ${h} \\\\[8pt] P_{\\text{hyd}} &= ${ph}\\ \\text{W} \\end{aligned}$$`,
            `Puissance absorbée, avec un rendement de ${nb(r / 100, 2)} :$$\\begin{aligned} P_a &= \\dfrac{${ph}}{${fr(r / 100, 2)}} \\\\[8pt] P_a &= ${Math.round(ph / (r / 100))}\\ \\text{W} = ${fr(pa, 2)}\\ \\text{kW} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Dimensionner un réseau de chauffage',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2026',
      enonce: 'Un bâtiment de bureaux est raccordé à un réseau de chaleur. Un échangeur de 70 kW chauffe l\'eau des radiateurs, qui part à 70 °C et revient à 50 °C. La canalisation étudiée mesure 134 m et la vitesse prévue est de 1,1 m/s.<br/><br/>Données : $c = 4200\\ \\text{J/(kg·K)}$, $\\rho = 980\\ \\text{kg/m}^3$, $\\eta = 4{,}7 \\times 10^{-4}\\ \\text{Pa·s}$.<br/><br/><strong>1. Calcule le débit massique, puis le débit volumique de l\'eau.<br/>2. Calcule le diamètre qui donne la vitesse prévue.<br/>3. On retient un diamètre intérieur de 32 mm. Quel est le régime d\'écoulement ?<br/>4. Avec un coefficient de perte de charge de 0,02, calcule les pertes de charge régulières, en pascals puis en mètres d\'eau.</strong>',
      correction: [
        '<strong>1.</strong> Débit massique, à partir de la puissance thermique :$$\\begin{aligned} q_m &= \\dfrac{P}{c \\times \\Delta\\theta} \\\\[8pt] q_m &= \\dfrac{70\\,000}{4200 \\times (70 - 50)} \\\\[8pt] q_m &= 0{,}833\\ \\text{kg/s} \\end{aligned}$$Débit volumique :$$q_v = \\dfrac{0{,}833}{980} = 8{,}5 \\times 10^{-4}\\ \\text{m}^3\\text{/s}$$',
        '<strong>2.</strong> Section, puis diamètre :$$\\begin{aligned} S &= \\dfrac{8{,}5 \\times 10^{-4}}{1{,}1} = 7{,}73 \\times 10^{-4}\\ \\text{m}^2 \\\\[8pt] D &= \\sqrt{\\dfrac{4 \\times 7{,}73 \\times 10^{-4}}{\\pi}} \\\\[8pt] D &= 0{,}0314\\ \\text{m} = 31{,}4\\ \\text{mm} \\end{aligned}$$',
        '<strong>3.</strong> Nombre de Reynolds :$$\\begin{aligned} Re &= \\dfrac{980 \\times 1{,}1 \\times 0{,}032}{4{,}7 \\times 10^{-4}} \\\\[8pt] Re &= 7{,}3 \\times 10^4 \\end{aligned}$$Il est bien supérieur à 3 000 : l\'écoulement est turbulent.',
        '<strong>4.</strong> Pertes de charge régulières :$$\\begin{aligned} \\Delta p &= 0{,}02 \\times \\dfrac{134}{0{,}032} \\times \\dfrac{980 \\times 1{,}1^2}{2} \\\\[8pt] \\Delta p &= 4{,}97 \\times 10^4\\ \\text{Pa} \\end{aligned}$$En mètres d\'eau :$$\\Delta h = \\dfrac{4{,}97 \\times 10^4}{980 \\times 9{,}81} = 5{,}2\\ \\text{m}$$La pompe devra fournir davantage, car il reste les radiateurs, les vannes et les coudes.'
      ]
    },
    {
      titre: 'Un circuit glycolé en régime laminaire',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2016',
      enonce: 'Dans un cinéma, de l\'eau contenant 40 % de monopropylène glycol transporte la chaleur jusqu\'aux appareils terminaux. Le débit est de 7,75 kg/min dans des tuyaux de 2,80 cm de diamètre intérieur.<br/><br/>Données : $\\rho = 1040\\ \\text{kg/m}^3$, $\\eta = 3{,}00 \\times 10^{-3}\\ \\text{Pa·s}$. Le cahier des charges limite les pertes de charge à 50 Pa par mètre de tuyau.<br/><br/><strong>1. Calcule le débit volumique, puis la vitesse du fluide.<br/>2. Montre que l\'écoulement est laminaire.<br/>3. Calcule la perte de charge par mètre de tuyau et conclus.</strong>',
      correction: [
        '<strong>1.</strong> Débit volumique :$$q_v = \\dfrac{7{,}75}{60 \\times 1040} = 1{,}24 \\times 10^{-4}\\ \\text{m}^3\\text{/s}$$Section et vitesse :$$\\begin{aligned} S &= \\pi \\times 0{,}0140^2 = 6{,}16 \\times 10^{-4}\\ \\text{m}^2 \\\\[6pt] v &= \\dfrac{1{,}24 \\times 10^{-4}}{6{,}16 \\times 10^{-4}} = 0{,}20\\ \\text{m/s} \\end{aligned}$$',
        '<strong>2.</strong> Nombre de Reynolds :$$\\begin{aligned} Re &= \\dfrac{1040 \\times 0{,}20 \\times 0{,}0280}{3{,}00 \\times 10^{-3}} \\\\[8pt] Re &= 1{,}9 \\times 10^3 \\end{aligned}$$Il est inférieur à 2 000 : l\'écoulement est laminaire. On est toutefois proche de la limite.',
        '<strong>3.</strong> Loi de Poiseuille pour $L = 1\\ \\text{m}$ :$$\\begin{aligned} \\Delta p &= \\dfrac{8 \\times \\eta \\times L \\times q_v}{\\pi \\times r^4} \\\\[8pt] \\Delta p &= \\dfrac{8 \\times 3{,}00 \\times 10^{-3} \\times 1 \\times 1{,}24 \\times 10^{-4}}{\\pi \\times 0{,}0140^4} \\\\[8pt] \\Delta p &= 24{,}7\\ \\text{Pa} \\end{aligned}$$La perte de charge est d\'environ 25 Pa par mètre, soit la moitié de la limite : le cahier des charges est respecté.'
      ]
    },
    {
      titre: 'L\'eau glacée d\'un musée',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2024',
      enonce: 'Le groupe froid d\'un musée est installé en terrasse. Il refroidit un circuit d\'eau contenant 30 % de monopropylène glycol. Le synoptique indique un débit de 56,81 m³/h dans une conduite de 131,7 mm de diamètre intérieur.<br/><br/>Données : $\\rho = 1040\\ \\text{kg/m}^3$, $\\eta = 7{,}4 \\times 10^{-3}\\ \\text{Pa·s}$.<br/><br/><strong>1. Pourquoi utilise-t-on de l\'eau glycolée plutôt que de l\'eau pure ?<br/>2. Calcule la vitesse du fluide.<br/>3. Quel est le régime d\'écoulement ?<br/>4. Le glycol rend le fluide plus visqueux que l\'eau. Quel effet cela a-t-il sur le travail de la pompe ?</strong>',
      correction: [
        '<strong>1.</strong> Une partie du circuit est dehors. Le glycol abaisse la température de congélation : le fluide ne gèle pas en hiver et les conduites n\'éclatent pas.',
        '<strong>2.</strong> Section, puis vitesse :$$\\begin{aligned} S &= \\dfrac{\\pi \\times 0{,}1317^2}{4} = 0{,}01362\\ \\text{m}^2 \\\\[8pt] v &= \\dfrac{56{,}81}{3600 \\times 0{,}01362} = 1{,}16\\ \\text{m/s} \\end{aligned}$$',
        '<strong>3.</strong> Nombre de Reynolds :$$\\begin{aligned} Re &= \\dfrac{1040 \\times 1{,}16 \\times 0{,}1317}{7{,}4 \\times 10^{-3}} \\\\[8pt] Re &= 2{,}1 \\times 10^4 \\end{aligned}$$Il est supérieur à 3 000 : l\'écoulement est turbulent.',
        '<strong>4.</strong> Un fluide plus visqueux frotte davantage. À débit égal, les pertes de charge sont plus grandes et la pompe consomme plus. On ne met donc que la part de glycol nécessaire à la protection contre le gel.'
      ]
    },
    {
      titre: 'Mesurer un débit avec un venturi',
      type: 'libre',
      source: null,
      enonce: 'Pour connaître le débit d\'une conduite d\'eau horizontale, un technicien utilise un venturi : la section passe de 8 cm² à 2 cm². Deux prises de pression, avant et dans le rétrécissement, indiquent un écart de 16 900 Pa.<br/><br/>On néglige les frottements sur cette courte distance et on prend 1 000 kg/m³.<br/><br/><strong>1. Exprime la vitesse $v_2$ dans la partie étroite en fonction de $v_1$.<br/>2. Écris la relation de Bernoulli entre les deux prises et calcule $v_1$.<br/>3. Déduis-en le débit en m³/h.</strong>',
      correction: [
        '<strong>1.</strong> Le débit se conserve :$$v_2 = v_1 \\times \\dfrac{S_1}{S_2} = v_1 \\times \\dfrac{8}{2} = 4 \\times v_1$$',
        '<strong>2.</strong> La conduite est horizontale, sans pompe ni perte de charge :$$p_1 - p_2 = \\dfrac{\\rho \\times (v_2^2 - v_1^2)}{2}$$Avec $v_2 = 4 \\times v_1$ :$$p_1 - p_2 = \\dfrac{\\rho \\times 15 \\times v_1^2}{2}$$On isole la vitesse :$$\\begin{aligned} v_1 &= \\sqrt{\\dfrac{2 \\times 16\\,900}{15 \\times 1000}} \\\\[8pt] v_1 &= 1{,}50\\ \\text{m/s} \\end{aligned}$$',
        '<strong>3.</strong> Débit volumique :$$\\begin{aligned} q_v &= 8 \\times 10^{-4} \\times 1{,}50 \\\\[4pt] q_v &= 1{,}20 \\times 10^{-3}\\ \\text{m}^3\\text{/s} \\\\[4pt] q_v &= 4{,}3\\ \\text{m}^3\\text{/h} \\end{aligned}$$'
      ]
    }
  ],

  probleme: {
    context: 'Un hôtel remplit une bâche d\'eau placée sur son toit, à partir d\'une bâche au sous-sol. Les deux bâches sont ouvertes à l\'air. L\'eau arrive par le haut de la bâche du toit, 18 m au-dessus de la surface de l\'eau au sous-sol.<br/><br/>Le débit voulu est de 3,6 m³/h. La canalisation mesure 40 m et son diamètre intérieur est de 32 mm. Les coudes et les vannes ajoutent 1,2 m de pertes de charge.<br/><br/>Données : $\\rho = 1000\\ \\text{kg/m}^3$, $\\eta = 1{,}0 \\times 10^{-3}\\ \\text{Pa·s}$, $\\lambda = 0{,}024$ et $g = 9{,}81\\ \\text{N/kg}$.',
    tasks: [
      'Calculer la vitesse de l\'eau dans la canalisation.',
      'Calculer le nombre de Reynolds et indiquer le régime d\'écoulement.',
      'Calculer les pertes de charge régulières en mètres d\'eau, puis les pertes totales.',
      'Appliquer la relation de Bernoulli entre la surface de l\'eau au sous-sol et la sortie du tuyau sur le toit pour trouver la hauteur manométrique de la pompe.',
      'Calculer la puissance hydraulique, puis la puissance électrique absorbée si le rendement global est de 55 %.'
    ],
    solutions: [
      'Le débit de 3,6 m³/h correspond à $1{,}0 \\times 10^{-3}\\ \\text{m}^3\\text{/s}$.$$\\begin{aligned} S &= \\dfrac{\\pi \\times 0{,}032^2}{4} = 8{,}04 \\times 10^{-4}\\ \\text{m}^2 \\\\[8pt] v &= \\dfrac{1{,}0 \\times 10^{-3}}{8{,}04 \\times 10^{-4}} = 1{,}24\\ \\text{m/s} \\end{aligned}$$',
      'Nombre de Reynolds :$$Re = \\dfrac{1000 \\times 1{,}24 \\times 0{,}032}{1{,}0 \\times 10^{-3}} = 39\\,700$$Il est supérieur à 3 000 : l\'écoulement est turbulent.',
      'Pertes régulières :$$\\begin{aligned} \\Delta h_{\\text{r}} &= \\lambda \\times \\dfrac{L}{D} \\times \\dfrac{v^2}{2 g} \\\\[8pt] \\Delta h_{\\text{r}} &= 0{,}024 \\times \\dfrac{40}{0{,}032} \\times \\dfrac{1{,}24^2}{2 \\times 9{,}81} \\\\[8pt] \\Delta h_{\\text{r}} &= 2{,}35\\ \\text{m} \\end{aligned}$$Pertes totales :$$\\Delta h = 2{,}35 + 1{,}2 = 3{,}55\\ \\text{m}$$',
      'Au départ et à l\'arrivée, l\'eau est à la pression atmosphérique : ces deux pressions s\'annulent. La surface de la bâche du sous-sol est presque immobile.$$\\begin{aligned} H_{mt} &= (z_2 - z_1) + \\dfrac{v_2^2}{2 g} + \\Delta h \\\\[8pt] H_{mt} &= 18 + \\dfrac{1{,}24^2}{2 \\times 9{,}81} + 3{,}55 \\\\[8pt] H_{mt} &= 18 + 0{,}08 + 3{,}55 = 21{,}6\\ \\text{m} \\end{aligned}$$',
      'Puissance hydraulique :$$\\begin{aligned} P_{\\text{hyd}} &= 1000 \\times 9{,}81 \\times 1{,}0 \\times 10^{-3} \\times 21{,}6 \\\\[4pt] P_{\\text{hyd}} &= 212\\ \\text{W} \\end{aligned}$$Puissance électrique absorbée :$$P_a = \\dfrac{212}{0{,}55} = 385\\ \\text{W}$$'
    ],
    finalAnswer: 'La pompe doit fournir 21,6 m de hauteur manométrique à 3,6 m³/h et absorbe environ 385 W. Ici, le circuit est ouvert : les 18 m d\'altitude représentent la plus grande part de l\'énergie.'
  }
});
