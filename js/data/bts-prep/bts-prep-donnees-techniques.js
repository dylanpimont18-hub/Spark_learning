/* =========================================================
   Spark Learning – data/bts-prep/bts-prep-donnees-techniques.js
   Remise à niveau : exploiter une fiche technique ou un catalogue
   ========================================================= */

window.MODULES.push({
  id: 'bts-prep-donnees-techniques',
  level: 3, subject: 'maths',
  programmes: ['fed', 'gcb'],
  title: 'Lire une fiche technique',
  subtitle: 'Catalogue, courbe de pompe, rendement et plaque de moteur',
  keywords: ['Fiche technique', 'Catalogue', 'Courbe de pompe', 'Point de fonctionnement', 'Rendement', 'EER', 'COP', 'Indice de protection'],

  cours: {
    intro: 'Il faut remplacer la pompe d\'une chaufferie. Le catalogue compte trois cents pages, avec des tableaux, des courbes et des abréviations.<br/><br/>Le technicien n\'en lit que deux ou trois. Il part de son besoin, un débit et une hauteur, et il sait quelles valeurs chercher et lesquelles calculer.',
    principe: 'Une fiche technique répond à trois questions : que fournit l\'appareil, que consomme-t-il, et dans quelles conditions ?<br/><br/><strong>Ce qu\'il fournit et ce qu\'il consomme.</strong> La puissance utile est ce que l\'on récupère. La puissance absorbée est ce que l\'on paie. Pour une pompe ou un moteur, l\'absorbée est la plus grande des deux. Une chaudière à condensation fait exception : son rendement calculé sur le PCI peut dépasser 100 %. Pour une pompe à chaleur ou un climatiseur, c\'est l\'inverse : la machine déplace de la chaleur et en fournit plus qu\'elle ne consomme d\'électricité.<br/><br/><strong>Lire une courbe de pompe.</strong> Le débit est sur l\'axe horizontal, la hauteur sur l\'axe vertical. La courbe descend : plus on demande de débit, moins la pompe fournit de hauteur. La pompe convient si sa courbe passe <strong>sur le point du besoin ou au-dessus</strong>.<br/><br/><strong>Les conditions.</strong> Une performance est mesurée dans des conditions précises de température. Dans d\'autres conditions, l\'appareil fait moins bien ou mieux.',
    diagram: {
      title: 'Comparer le besoin et la courbe de la pompe',
      svg: `
        <svg viewBox="0 0 360 262" role="img" aria-labelledby="pdt-t pdt-d">
          <title id="pdt-t">Courbe d'une pompe et point du besoin</title>
          <desc id="pdt-d">Le débit est en abscisse, de 0 à 16 m³/h, et la hauteur en ordonnée, de 0 à 25 m. La courbe de la pompe part de 25 m à débit nul et descend. À 8 m³/h, elle passe à 18,6 m. Le besoin, 15 m à 8 m³/h, est sous la courbe.</desc>
          <path class="axe" d="M50 24V210H350"/>
          <path class="axe" d="M46 175H50M46 140H50M46 105H50M46 70H50M46 35H50M122 210V214M194 210V214M266 210V214M338 210V214"/>
          <path class="trait" d="M50 35L61.6 35.3L73.3 36.2L84.9 37.6L96.5 39.7L108.1 42.3L119.8 45.5L131.4 49.3L143 53.7L154.6 58.6L166.3 64.2L177.9 70.3L189.5 77L201.1 84.3L212.8 92.2L224.4 100.7L236 109.7L247.6 119.4L259.3 129.6L270.9 140.4L282.5 151.8L294.1 163.8L305.8 176.3L317.4 189.5L329 203.2"/>
          <path class="pointille" d="M194 210V80M50 105H190M50 79.800H190"/>
          <circle class="point" cx="194" cy="79.800" r="4.500"/>
          <circle class="point" cx="194" cy="105" r="4.500"/>
          <text class="texte" x="204" y="70" font-size="13">La pompe fournit 18,6 m</text>
          <text class="texte" x="62" y="124" font-size="13">Besoin : 8 m³/h, 15 m</text>
          <text class="texte" x="84" y="30" font-size="13">25 m à débit nul</text>
          <text class="texte-doux" x="42" y="214" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="42" y="180" font-size="13" text-anchor="end">5</text>
          <text class="texte-doux" x="42" y="145" font-size="13" text-anchor="end">10</text>
          <text class="texte-doux" x="42" y="110" font-size="13" text-anchor="end">15</text>
          <text class="texte-doux" x="42" y="75" font-size="13" text-anchor="end">20</text>
          <text class="texte-doux" x="42" y="40" font-size="13" text-anchor="end">25</text>
          <text class="texte-doux" x="122" y="229" font-size="13" text-anchor="middle">4</text>
          <text class="texte-doux" x="194" y="229" font-size="13" text-anchor="middle">8</text>
          <text class="texte-doux" x="266" y="229" font-size="13" text-anchor="middle">12</text>
          <text class="texte-doux" x="338" y="229" font-size="13" text-anchor="middle">16</text>
          <text class="texte-doux" x="8" y="14" font-size="13">Hauteur (m)</text>
          <text class="texte-doux" x="350" y="252" font-size="13" text-anchor="end">Débit (m³/h)</text>
        </svg>`,
      caption: 'Au débit demandé, la courbe passe au-dessus du besoin : la pompe convient.'
    },
    definitions: [
      { term: 'Fiche technique', def: 'Document du fabricant qui rassemble les performances d\'un appareil, ses limites d\'emploi, ses données électriques, ses dimensions et ses conditions d\'essai.' },
      { term: 'Valeurs nominales', def: 'Valeurs pour lesquelles l\'appareil est prévu : débit, puissance, tension ou courant. Elles sont écrites sur la plaque signalétique.' },
      { term: 'Point de fonctionnement', def: 'Point où la courbe de la pompe coupe la courbe du réseau. Il donne le débit et la hauteur réels de l\'installation. La courbe du réseau représente ses pertes de charge selon le débit.' },
      { term: 'EER et COP', def: 'Rapports entre la puissance fournie et la puissance électrique absorbée. L\'EER concerne la production de froid, le COP la production de chaleur. Les deux n\'ont pas d\'unité.' },
      { term: 'Rendement', def: 'Rapport entre la puissance utile et la puissance absorbée, souvent donné en pourcentage. Pour un calcul, on écrit 65 % sous la forme 0,65.' },
      { term: 'Indice de protection IP', def: 'Deux chiffres qui décrivent la protection du boîtier. Le premier, de 0 à 6, concerne les corps solides et la poussière. Le second, de 0 à 9, concerne l\'eau. Exemple : IP 65, étanche à la poussière et protégé contre les jets d\'eau.' },
      { term: 'NPSH', def: 'Marge de pression à l\'entrée d\'une pompe, en mètres. Si le NPSH disponible sur l\'installation est trop faible, l\'eau se vaporise dans la pompe : c\'est la cavitation, avec du bruit et une usure rapide.' }
    ],
    formulas: [
      { tex: 'P_u = \\rho \\times g \\times q_v \\times H', legende: '$P_u$ : puissance utile d\'une pompe (W)<br/>$\\rho$ : masse volumique (kg/m³)<br/>$g$ : pesanteur, 9,81 N/kg<br/>$q_v$ : débit volumique (m³/s)<br/>$H$ : hauteur manométrique (m)' },
      { tex: '\\eta = \\dfrac{P_u}{P_{\\text{abs}}} \\ \\Rightarrow\\ P_{\\text{abs}} = \\dfrac{P_u}{\\eta}', legende: '$\\eta$ : rendement, écrit en nombre décimal<br/>$P_u$ : puissance utile<br/>$P_{\\text{abs}}$ : puissance absorbée, dans la même unité' },
      { tex: 'EER = \\dfrac{P_{\\text{froid}}}{P_{\\text{élec}}} \\qquad COP = \\dfrac{P_{\\text{chaud}}}{P_{\\text{élec}}}', legende: '$P_{\\text{froid}}$, $P_{\\text{chaud}}$ : puissances fournies (kW)<br/>$P_{\\text{élec}}$ : puissance électrique absorbée dans le même mode (kW)' },
      { tex: 'I = \\dfrac{P_u}{\\sqrt{3} \\times U \\times \\cos\\varphi \\times \\eta}', legende: 'Courant d\'un moteur triphasé.<br/>$I$ : courant (A)<br/>$P_u$ : puissance utile sur l\'arbre (W)<br/>$U$ : tension entre phases (V)<br/>$\\cos\\varphi$ : facteur de puissance<br/>$\\eta$ : rendement du moteur' },
      { tex: 'NPSH_{\\text{disponible}} > NPSH_{\\text{requis}}', legende: 'Condition pour éviter la cavitation.<br/>Le NPSH requis est lu sur la fiche de la pompe, le NPSH disponible se calcule sur l\'installation. On garde une marge entre les deux.' }
    ],
    method: {
      title: 'Choisir un appareil dans un catalogue',
      steps: [
        'Écrire le besoin avec ses unités : débit, hauteur, puissance, température, lieu d\'installation.',
        'Mettre ce besoin dans les unités du catalogue.',
        'Éliminer les appareils qui ne couvrent pas le besoin.',
        'Parmi ceux qui restent, préférer celui qui est le plus proche du besoin et qui consomme le moins. Un appareil trop gros coûte plus cher et fonctionne souvent moins bien.',
        'Vérifier les autres points : alimentation électrique, protection, encombrement, bruit, conditions d\'essai.'
      ]
    },
    example: {
      statement: 'La fiche d\'un climatiseur réversible indique :<br/>• en froid : puissance fournie 3,5 kW, puissance absorbée 0,88 kW ;<br/>• en chaud : puissance fournie 4,0 kW, puissance absorbée 0,80 kW, mesurées avec 7 °C dehors et 20 °C dedans.<br/><br/>Calculer l\'EER et le COP. Calculer ensuite l\'énergie consommée pour fournir 2 000 kWh de chaleur, si le COP reste le même.',
      steps: [
        'En froid, on utilise les deux valeurs du mode froid :$$EER = \\dfrac{3{,}5}{0{,}88} \\approx 4{,}0$$',
        'En chaud, on utilise les deux valeurs du mode chaud :$$COP = \\dfrac{4{,}0}{0{,}80} = 5{,}0$$',
        'Le COP est aussi le rapport des énergies. On isole l\'énergie électrique :$$\\begin{aligned} E_{\\text{élec}} &= \\dfrac{E_{\\text{chaud}}}{COP} \\\\[8pt] E_{\\text{élec}} &= \\dfrac{2000}{5} = 400\\ \\text{kWh} \\end{aligned}$$'
      ],
      answer: 'L\'EER vaut 4,0 et le COP 5,0. Il faudrait 400 kWh d\'électricité. En hiver, quand il fait moins de 7 °C dehors, le COP réel est plus faible et la consommation plus élevée.'
    },
    piege: '<strong>Multiplier par le rendement au lieu de diviser.</strong> Pour trouver la puissance absorbée, on divise la puissance utile par le rendement. Contrôle rapide : pour une pompe ou un moteur, l\'absorbée doit être plus grande que l\'utile.<br/><br/><strong>Mélanger les deux modes d\'une machine réversible.</strong> Diviser la puissance de chauffage par la puissance absorbée en froid ne donne ni un EER ni un COP.<br/><br/><strong>Prendre la puissance de la plaque d\'un moteur pour la puissance absorbée.</strong> La plaque indique la puissance utile sur l\'arbre.',
    recap: [
      'On part toujours du besoin, puis on cherche dans la fiche les seules valeurs utiles.',
      'Une pompe convient si sa courbe passe sur le point du besoin ou au-dessus.',
      'Puissance absorbée = puissance utile divisée par le rendement.',
      'L\'EER concerne le froid, le COP la chaleur, chacun avec la puissance absorbée de son mode.',
      'Les performances ne sont valables que dans les conditions d\'essai de la fiche.'
    ]
  },

  quiz: [
    {
      q: 'La fiche d\'une pompe indique « NPSH requis : 3 m ». Que faut-il comprendre ?',
      options: [
        'La pompe peut refouler l\'eau jusqu\'à 3 m de hauteur',
        'La pompe doit être placée 3 m au-dessus du réservoir',
        'L\'installation doit offrir un NPSH disponible de plus de 3 m',
        'Les pertes de charge du réseau ne doivent pas dépasser 3 m'
      ],
      answer: 2,
      correction: 'Le NPSH requis est la marge de pression dont la pompe a besoin à son entrée pour ne pas caviter. Il ne dit rien de la hauteur de refoulement, qui se lit sur la courbe débit-hauteur.'
    },
    {
      q: 'Un groupe froid fournit 19 kW de froid et absorbe 5 kW d\'électricité. Quel est son EER ?',
      options: ['0,26', '3,8', '14', '95'],
      answer: 1,
      correction: '$$EER = \\dfrac{19}{5} = 3{,}8$$L\'EER est la puissance fournie divisée par la puissance absorbée. La fraction renversée donne 0,26, et 14 est une différence, en kW.'
    },
    {
      q: 'Un coffret électrique porte l\'indice IP 65. Que signifie le 5 ?',
      options: [
        'Il est protégé contre la poussière, sans être étanche',
        'Il est protégé contre les jets d\'eau',
        'Il supporte une immersion dans 5 m d\'eau',
        'Il peut fonctionner jusqu\'à 65 °C'
      ],
      answer: 1,
      correction: 'Le second chiffre concerne l\'eau : 5 signifie protégé contre les jets. Le premier chiffre, 6, indique que le coffret est étanche à la poussière. L\'immersion correspond aux chiffres 7 et 8.'
    },
    {
      q: 'Une chaudière doit fournir 100 kW avec un rendement de 92 %. Quelle puissance le combustible doit-il apporter ?',
      options: ['92 kW', '100,9 kW', '192 kW', '108,7 kW'],
      answer: 3,
      correction: '$$P_{\\text{abs}} = \\dfrac{100}{0{,}92} \\approx 108{,}7\\ \\text{kW}$$Une partie de la chaleur est perdue dans les fumées : il faut brûler plus que ce que l\'on récupère. La valeur 92 kW vient d\'une multiplication.'
    },
    {
      q: 'Dans un catalogue de pompes, que représente la courbe du réseau ?',
      options: [
        'Les pertes de charge de l\'installation selon le débit',
        'La hauteur fournie par la pompe selon le débit',
        'La puissance absorbée par le moteur selon le débit',
        'Le rendement de la pompe selon le débit'
      ],
      answer: 0,
      correction: 'La courbe du réseau est la demande de l\'installation : elle monte avec le débit. La hauteur fournie par la pompe est l\'offre : elle descend. Leur croisement donne le point de fonctionnement.'
    },
    {
      q: 'Le point du besoin se trouve au-dessus de la courbe d\'une pompe. Que peut-on en conclure ?',
      options: [
        'La pompe convient, avec une marge de sécurité',
        'La pompe convient si l\'on ferme un peu une vanne',
        'La pompe ne fournit pas assez de hauteur à ce débit',
        'La pompe est trop puissante pour cette installation'
      ],
      answer: 2,
      correction: 'Au débit demandé, la courbe passe sous le besoin : la hauteur fournie est insuffisante. Fermer une vanne ajoute une perte de charge et éloigne encore du but.'
    },
    {
      q: 'Quand la vanne de refoulement d\'une pompe centrifuge est fermée, comment est la hauteur fournie ?',
      options: [
        'Nulle, car il n\'y a plus de débit dans la pompe',
        'Égale à la hauteur nominale de la plaque',
        'Égale à la moitié de la hauteur maximale',
        'Proche de sa valeur la plus élevée'
      ],
      answer: 3,
      correction: 'À débit nul, on est à l\'extrémité gauche de la courbe, là où la hauteur est la plus grande en général. Le débit est nul, pas la pression. On ne laisse pas une pompe dans cet état : l\'eau s\'y échauffe.'
    },
    {
      q: 'Un moteur de 5,5 kW est alimenté en 400 V triphasé, avec un facteur de puissance de 0,85 et un rendement de 0,88. Quel courant absorbe-t-il ?',
      options: ['8,2 A', '9,3 A', '10,6 A', '18,4 A'],
      answer: 2,
      correction: '$$\\begin{aligned} I &= \\dfrac{5500}{\\sqrt{3} \\times 400 \\times 0{,}85 \\times 0{,}88} \\\\[8pt] I &\\approx 10{,}6\\ \\text{A} \\end{aligned}$$La valeur 9,3 A oublie le rendement, 18,4 A oublie $\\sqrt{3}$, et 8,2 A multiplie par le rendement au lieu de diviser.'
    },
    {
      q: 'Un panneau photovoltaïque est vendu pour 400 Wc (watts-crête). Que représente cette valeur ?',
      options: [
        'Sa puissance moyenne pendant une journée d\'été',
        'Sa puissance dans des conditions d\'essai normalisées',
        'L\'énergie qu\'il produit pendant une heure de soleil',
        'La puissance solaire que reçoit sa surface'
      ],
      answer: 1,
      correction: 'Le watt-crête est mesuré en laboratoire, avec un éclairement de 1 000 W/m² et des cellules à 25 °C. Sur un toit, la puissance change avec le soleil et la température : elle est souvent plus faible.'
    },
    {
      q: 'Un panneau de 400 Wc a un rendement de 21 %. Quelle est sa surface, avec un éclairement d\'essai de 1 000 W/m² ?',
      options: ['0,08 m²', '0,40 m²', '1,90 m²', '8,40 m²'],
      answer: 2,
      correction: 'Chaque mètre carré produit $1000 \\times 0{,}21 = 210$ W :$$S = \\dfrac{400}{210} \\approx 1{,}90\\ \\text{m}^2$$Oublier le rendement donne 0,40 m².'
    },
    {
      q: 'Pour commander un moteur asynchrone à cage, on choisit un contacteur de catégorie AC-3. Que désigne la catégorie AC-1 ?',
      options: [
        'Les charges résistives, comme une batterie électrique',
        'Les moteurs alimentés en courant monophasé',
        'Les moteurs dont le courant est inférieur à 1 A',
        'Les charges alimentées en courant continu'
      ],
      answer: 0,
      correction: 'La catégorie d\'emploi décrit le type de charge à couper. AC-1 convient aux charges peu ou pas inductives, comme des résistances. Un moteur demande plus au démarrage : c\'est la catégorie AC-3.'
    },
    {
      q: 'Un disjoncteur a un pouvoir de coupure de 10 kA. À quelle condition peut-on l\'installer ?',
      options: [
        'Le courant nominal du circuit doit dépasser 10 kA',
        'Le courant de démarrage du moteur doit valoir 10 kA',
        'Le courant de fuite à la terre doit rester sous 10 kA',
        'Le courant de court-circuit prévu ne doit pas dépasser 10 kA'
      ],
      answer: 3,
      correction: 'Le pouvoir de coupure est le plus grand courant de court-circuit que l\'appareil sait interrompre. Au-delà, il pourrait être détruit sans couper le circuit. Il ne faut pas le confondre avec le courant nominal, de quelques ampères à quelques centaines d\'ampères.'
    },
    {
      q: 'Le déclenchement magnétique d\'un disjoncteur de courbe B se situe entre 3 et 5 fois son courant nominal. Quelle plage obtient-on pour un modèle de 32 A ?',
      options: ['De 96 à 160 A', 'De 160 à 320 A', 'De 35 à 37 A', 'De 6,4 à 10,7 A'],
      answer: 0,
      correction: '$3 \\times 32 = 96$ A et $5 \\times 32 = 160$ A. La plage de 160 à 320 A correspond à la courbe C, qui va de 5 à 10 fois le courant nominal. Ajouter ou diviser ne convient pas : la plage est donnée en multiples du courant nominal.'
    },
    {
      q: 'Le COP d\'une pompe à chaleur est donné pour 7 °C dehors. Que devient-il quand il fait −5 °C, avec la même eau de chauffage ?',
      options: [
        'Il augmente, car la machine fonctionne davantage',
        'Il diminue, car la chaleur est puisée dans un air plus froid',
        'Il ne change pas, car c\'est une donnée du fabricant',
        'Il devient négatif, comme la température extérieure'
      ],
      answer: 1,
      correction: 'Plus l\'écart est grand entre l\'air extérieur et l\'eau de chauffage, plus la machine consomme pour fournir la même chaleur. La valeur de la fiche n\'est vraie que dans ses conditions d\'essai.'
    }
  ],

  exercices: [
    {
      titre: 'Puissance électrique d\'un climatiseur',
      source: null,
      generate() {
        const c = pick([
          { t: 'une salle informatique', p: [80, 200] },
          { t: 'une pharmacie', p: [50, 90] },
          { t: 'un restaurant', p: [120, 300] }
        ]);
        const p = rand(c.p[0], c.p[1]) / 10, eer = randFloat(2.8, 3.4, 1), cop = randFloat(3.9, 4.6, 1);
        const pe = parseFloat((p / eer).toFixed(1));
        return {
          statement: `Mathis prépare l'alimentation électrique d'un climatiseur réversible pour ${c.t}. La fiche technique indique une puissance frigorifique de ${nb(p, 1)} kW, un EER de ${nb(eer, 1)} et un COP de ${nb(cop, 1)}.<br/><br/>L'appareil servira surtout à refroidir le local en été. Mathis cherche la puissance électrique qu'il absorbe dans ce cas.<br/><br/><strong>Quelle puissance électrique le climatiseur absorbe-t-il en froid, en kW, arrondie au dixième ?</strong>`,
          answer: pe, tolerance: Math.max(0.1, 0.012 * pe), unit: 'kW',
          pieges: [p / cop, p * eer, p * cop, eer / p],
          hint: 'Un seul des deux rapports concerne la production de froid. Il est égal à la puissance frigorifique divisée par la puissance électrique.',
          solution: [
            'Pour le froid, on utilise l\'EER. Le COP concerne le chauffage.',
            'On isole la puissance électrique :$$\\begin{aligned} EER &= \\dfrac{P_{\\text{froid}}}{P_{\\text{élec}}} \\\\[8pt] P_{\\text{élec}} &= \\dfrac{P_{\\text{froid}}}{EER} \\end{aligned}$$',
            `On remplace par les valeurs :$$P_{\\text{élec}} = \\dfrac{${fr(p, 1)}}{${fr(eer, 1)}} \\approx ${fr(pe, 1)}\\ \\text{kW}$$`
          ]
        };
      }
    },
    {
      titre: 'Puissance à brûler dans une chaudière',
      source: null,
      generate() {
        const c = pick([
          { t: 'une chaudière à granulés pour une école', p: [8, 20], n: [86, 92] },
          { t: 'une chaudière au gaz pour un immeuble', p: [12, 40], n: [91, 95] },
          { t: 'une chaudière au fioul pour un atelier', p: [5, 12], n: [85, 90] }
        ]);
        const p = 10 * rand(c.p[0], c.p[1]), n = rand(c.n[0], c.n[1]);
        const a = parseFloat((100 * p / n).toFixed(1));
        return {
          statement: `Manon étudie ${c.t}. D'après le bilan thermique du bâtiment, la chaudière doit fournir ${p} kW à l'eau de chauffage. La fiche technique annonce un rendement de ${n} %.<br/><br/>Pour dimensionner l'arrivée du combustible, Manon doit connaître la puissance libérée par la combustion.<br/><br/><strong>Quelle puissance le combustible doit-il apporter, en kW, arrondie au dixième ?</strong>`,
          answer: a, tolerance: Math.max(0.1, 0.003 * a), unit: 'kW',
          pieges: [p * n / 100, p, p / n],
          hint: 'La chaudière perd une partie de la chaleur. La puissance apportée est donc plus grande que la puissance fournie à l\'eau. Écris le rendement en nombre décimal.',
          solution: [
            `Rendement en nombre décimal :$$\\eta = \\dfrac{${n}}{100} = ${fr(n / 100, 2)}$$`,
            `On isole la puissance absorbée dans $\\eta = \\dfrac{P_u}{P_{\\text{abs}}}$ :$$\\begin{aligned} P_{\\text{abs}} &= \\dfrac{P_u}{\\eta} \\\\[8pt] P_{\\text{abs}} &= \\dfrac{${p}}{${fr(n / 100, 2)}} \\approx ${fr(a, 1)}\\ \\text{kW} \\end{aligned}$$`,
            'Contrôle : le combustible apporte bien plus que ce que l\'eau reçoit.'
          ]
        };
      }
    },
    {
      titre: 'Puissance absorbée par une pompe',
      source: null,
      generate() {
        const c = pick([
          { t: 'du surpresseur d\'une résidence', q: [4, 10], h: [30, 50], n: [50, 60] },
          { t: 'd\'un circulateur de chaufferie', q: [15, 40], h: [6, 14], n: [55, 68] },
          { t: 'de la pompe d\'eau glacée d\'un hôpital', q: [40, 90], h: [12, 22], n: [65, 76] }
        ]);
        const q = rand(c.q[0], c.q[1]), h = rand(c.h[0], c.h[1]), n = rand(c.n[0], c.n[1]);
        const pu = Math.round(9810 * q / 3600 * h), pa = Math.round(100 * pu / n);
        return {
          statement: `Léa vérifie le câble d'alimentation ${c.t}. Sur la courbe du catalogue, elle lit un débit de ${q} m³/h, une hauteur manométrique de ${h} m et un rendement global de ${n} %.<br/><br/>Elle calcule d'abord la puissance utile avec $P_u = \\rho \\times g \\times q_v \\times H$, en prenant 1 000 kg/m³ et $g = 9{,}81\\ \\text{N/kg}$.<br/><br/><strong>Quelle puissance électrique la pompe absorbe-t-elle, en W, arrondie à l'unité ?</strong>`,
          answer: pa, tolerance: Math.max(3, Math.round(0.01 * pa)), unit: 'W',
          pieges: [pu, pu * n / 100, pa * 3600, pa / 9.81],
          hint: 'Le débit doit être en m³/s dans la formule. La puissance absorbée est plus grande que la puissance utile : que faut-il faire avec le rendement ?',
          solution: [
            `Puissance utile, avec le débit en m³/s :$$\\begin{aligned} P_u &= \\rho \\times g \\times q_v \\times H \\\\[4pt] P_u &= 1000 \\times 9{,}81 \\times \\dfrac{${q}}{3600} \\times ${h} \\\\[8pt] P_u &\\approx ${pu}\\ \\text{W} \\end{aligned}$$`,
            `Puissance absorbée :$$\\begin{aligned} P_{\\text{abs}} &= \\dfrac{P_u}{\\eta} \\\\[8pt] P_{\\text{abs}} &= \\dfrac{${pu}}{${fr(n / 100, 2)}} \\approx ${pa}\\ \\text{W} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Courant absorbé par un moteur',
      source: null,
      generate() {
        const c = pick([
          { t: 'le ventilateur d\'une centrale de traitement d\'air', p: [[1.5, 0.80, 0.83], [2.2, 0.81, 0.84], [3, 0.82, 0.86]] },
          { t: 'une pompe de chauffage urbain', p: [[4, 0.83, 0.87], [5.5, 0.84, 0.88], [7.5, 0.85, 0.89]] },
          { t: 'le compresseur d\'une chambre froide', p: [[5.5, 0.82, 0.88], [7.5, 0.83, 0.89], [11, 0.84, 0.90]] }
        ]);
        const [p, k, n] = pick(c.p), u = pick([395, 400, 405, 410]);
        const den = parseFloat((Math.sqrt(3) * u * k * n).toFixed(1)), i = parseFloat((1000 * p / den).toFixed(1));
        return {
          statement: `Amir doit régler la protection du moteur qui entraîne ${c.t}. La plaque signalétique indique une puissance utile de ${nb(p, 1)} kW, un facteur de puissance de ${nb(k, 2)} et un rendement de ${nb(n, 2)}.<br/><br/>Le moteur est triphasé, et Amir mesure une tension de ${u} V entre les phases. Il utilise la formule :$$I = \\dfrac{P_u}{\\sqrt{3} \\times U \\times \\cos\\varphi \\times \\eta}$$<strong>Quel courant le moteur absorbe-t-il à pleine charge, en A, arrondi au dixième ?</strong>`,
          answer: i, tolerance: Math.max(0.1, 0.01 * i), unit: 'A',
          pieges: [i * n, i * Math.sqrt(3), i / 1000, i * n * k],
          hint: 'La puissance doit être en watts. À la calculatrice, mets tout le dénominateur entre parenthèses.',
          solution: [
            `Dénominateur :$$\\sqrt{3} \\times ${u} \\times ${fr(k, 2)} \\times ${fr(n, 2)} \\approx ${fr(den, 1)}$$`,
            `Courant, avec $P_u = ${Math.round(1000 * p)}\\ \\text{W}$ :$$I = \\dfrac{${Math.round(1000 * p)}}{${fr(den, 1)}} \\approx ${fr(i, 1)}\\ \\text{A}$$`
          ]
        };
      }
    },
    {
      titre: 'Une pompe qui aspire dans une bâche',
      type: 'libre',
      source: null,
      enonce: 'Pour arroser les espaces verts d\'une résidence, une pompe aspire l\'eau d\'une bâche enterrée. La fiche technique indique un NPSH requis de 3,5 m. Le cahier des charges demande une marge de 0,5 m.<br/><br/>Le NPSH disponible se calcule en mètres d\'eau : on part de la pression atmosphérique (10,3 m), puis on retire la pression de vapeur de l\'eau (0,2 m), la hauteur d\'aspiration et les pertes de charge du tube d\'aspiration (0,8 m).<br/><br/><strong>1. La pompe est placée 4 m au-dessus de l\'eau. Calcule le NPSH disponible. La pompe convient-elle ?<br/>2. Même question si elle est placée 6,5 m au-dessus de l\'eau.<br/>3. Quelle est la hauteur d\'aspiration maximale ?</strong>',
      correction: [
        '<strong>1.</strong> NPSH disponible :$$10{,}3 - 0{,}2 - 4 - 0{,}8 = 5{,}3\\ \\text{m}$$Avec la marge, il faut au moins $3{,}5 + 0{,}5 = 4$ m. On dispose de 5,3 m : la pompe convient.',
        '<strong>2.</strong> Avec 6,5 m de hauteur d\'aspiration :$$10{,}3 - 0{,}2 - 6{,}5 - 0{,}8 = 2{,}8\\ \\text{m}$$C\'est moins que les 3,5 m requis : la pompe va caviter. Elle fera du bruit, son débit baissera et sa roue s\'usera.',
        '<strong>3.</strong> On appelle $h$ la hauteur cherchée. À la limite, le NPSH disponible vaut 4 m :$$\\begin{aligned} 10{,}3 - 0{,}2 - h - 0{,}8 &= 4 \\\\[4pt] 9{,}3 - h &= 4 \\\\[4pt] h &= 5{,}3\\ \\text{m} \\end{aligned}$$La pompe doit être placée à 5,3 m au plus au-dessus de l\'eau.'
      ]
    },
    {
      titre: 'Protéger le moteur d\'un ventilateur',
      type: 'libre',
      source: null,
      enonce: 'Dans une cuisine collective, on remplace le disjoncteur du moteur d\'un ventilateur d\'extraction. La plaque du moteur indique 2,2 kW, 400 V triphasé, un facteur de puissance de 0,82 et un rendement de 0,84.<br/><br/>Le catalogue propose trois disjoncteurs-moteurs, réglables de 2,5 à 4 A, de 4 à 6,3 A et de 6 à 10 A. Ils ont tous un pouvoir de coupure de 10 kA. À cet endroit, le courant de court-circuit prévu est de 6 kA.<br/><br/>Le local est lavé au jet d\'eau. Deux coffrets sont disponibles : IP 20 et IP 55.<br/><br/><strong>1. Calcule le courant absorbé par le moteur.<br/>2. Choisis le disjoncteur et son réglage.<br/>3. Le pouvoir de coupure convient-il ?<br/>4. Quel coffret faut-il choisir ?</strong>',
      correction: [
        '<strong>1.</strong> Courant du moteur :$$\\begin{aligned} I &= \\dfrac{2200}{\\sqrt{3} \\times 400 \\times 0{,}82 \\times 0{,}84} \\\\[8pt] I &= \\dfrac{2200}{477{,}2} \\approx 4{,}6\\ \\text{A} \\end{aligned}$$',
        '<strong>2.</strong> La valeur 4,6 A est dans la plage de 4 à 6,3 A : on choisit ce modèle. On le règle sur le courant du moteur, 4,6 A. Un réglage plus haut protégerait moins bien le moteur contre une surcharge.',
        '<strong>3.</strong> Le disjoncteur peut couper jusqu\'à 10 kA et le court-circuit prévu est de 6 kA. Il convient.',
        '<strong>4.</strong> Le local est lavé au jet : le second chiffre doit être au moins 5. Il faut le coffret IP 55. Le coffret IP 20 n\'a aucune protection contre l\'eau.'
      ]
    }
  ],

  probleme: {
    context: 'La pompe de chauffage d\'un collège est à remplacer. Le réseau a besoin de 20 m³/h. Ses pertes de charge s\'écrivent $\\Delta H = 0{,}03 \\times q^2$, avec $q$ en m³/h et $\\Delta H$ en mètres. L\'eau est à 80 °C et sa masse volumique est de 972 kg/m³.<br/><br/>Le fournisseur propose trois pompes. Voici leurs valeurs à 20 m³/h :<br/>• pompe A : hauteur 10,5 m, puissance absorbée 0,85 kW ;<br/>• pompe B : hauteur 13 m, puissance absorbée 1,05 kW ;<br/>• pompe C : hauteur 21 m, puissance absorbée 1,90 kW.<br/><br/>Un robinet de réglage permet d\'ajuster le débit à 20 m³/h si la pompe fournit un peu trop de hauteur. L\'installation fonctionne 5 000 h par an et l\'électricité coûte 0,15 € par kWh.',
    figure: {
      svg: `
        <svg viewBox="0 0 360 268" role="img" aria-labelledby="pdtp-t pdtp-d">
          <title id="pdtp-t">Courbe du réseau et hauteurs fournies par les trois pompes</title>
          <desc id="pdtp-d">La courbe du réseau monte avec le débit et vaut 12 m à 20 m³/h. À ce débit, la pompe A fournit 10,5 m, sous la courbe. La pompe B fournit 13 m et la pompe C 21 m, au-dessus de la courbe.</desc>
          <path class="axe" d="M44 24V220H350"/>
          <path class="axe" d="M40 176H44M40 132H44M40 88H44M40 44H44M104 220V224M164 220V224M224 220V224M284 220V224"/>
          <path class="trait-doux" d="M44 220L55.5 219.8L67 219L78.5 217.8L90 216.1L101.5 213.9L113 211.3L124.5 208.1L136 204.5L147.5 200.4L159 195.8L170.5 190.7L182 185.1L193.5 179L205 172.5L216.5 165.4L228 157.9L239.5 149.9L251 141.4L262.5 132.5L274 123L285.5 113.1L297 102.7L308.5 91.7L320 80.3"/>
          <path class="pointille" d="M284 220V28"/>
          <circle class="point" cx="284" cy="127.600" r="5"/>
          <circle class="point" cx="284" cy="105.600" r="5"/>
          <circle class="point" cx="284" cy="35.200" r="5"/>
          <text class="texte" x="274" y="40" font-size="13" text-anchor="end">C : 21 m</text>
          <text class="texte" x="274" y="104" font-size="13" text-anchor="end">B : 13 m</text>
          <text class="texte" x="288" y="149" font-size="13">A : 10,5 m</text>
          <text class="texte-doux" x="200" y="202" font-size="13">Réseau</text>
          <text class="texte-doux" x="36" y="224" font-size="13" text-anchor="end">0</text>
          <text class="texte-doux" x="36" y="181" font-size="13" text-anchor="end">5</text>
          <text class="texte-doux" x="36" y="137" font-size="13" text-anchor="end">10</text>
          <text class="texte-doux" x="36" y="93" font-size="13" text-anchor="end">15</text>
          <text class="texte-doux" x="36" y="49" font-size="13" text-anchor="end">20</text>
          <text class="texte-doux" x="104" y="239" font-size="13" text-anchor="middle">5</text>
          <text class="texte-doux" x="164" y="239" font-size="13" text-anchor="middle">10</text>
          <text class="texte-doux" x="224" y="239" font-size="13" text-anchor="middle">15</text>
          <text class="texte-doux" x="284" y="239" font-size="13" text-anchor="middle">20</text>
          <text class="texte-doux" x="8" y="14" font-size="13">Hauteur (m)</text>
          <text class="texte-doux" x="350" y="260" font-size="13" text-anchor="end">Débit (m³/h)</text>
        </svg>`,
      caption: 'À 20 m³/h, chaque point donne la hauteur fournie par une pompe.'
    },
    tasks: [
      'Calculer les pertes de charge du réseau à 20 m³/h.',
      'Quelles pompes peuvent convenir ?',
      'Pour la pompe B, calculer la puissance utile à 20 m³/h, puis le rendement global.',
      'Comparer le coût annuel en électricité des pompes B et C, puis conclure.'
    ],
    solutions: [
      '$$\\Delta H = 0{,}03 \\times 20^2 = 0{,}03 \\times 400 = 12\\ \\text{m}$$On élève le débit au carré avant de multiplier.',
      'La pompe doit fournir au moins 12 m à 20 m³/h. La pompe A n\'en fournit que 10,5 : elle ne convient pas. Les pompes B et C conviennent.',
      'Puissance utile, avec le débit en m³/s :$$\\begin{aligned} P_u &= \\rho \\times g \\times q_v \\times H \\\\[4pt] P_u &= 972 \\times 9{,}81 \\times \\dfrac{20}{3600} \\times 13 \\\\[8pt] P_u &\\approx 689\\ \\text{W} \\end{aligned}$$Rendement global :$$\\eta = \\dfrac{689}{1050} \\approx 0{,}66$$Le rendement est de 66 % environ.',
      'Énergie consommée en un an :$$\\begin{aligned} E_B &= 1{,}05 \\times 5000 = 5250\\ \\text{kWh} \\\\[4pt] E_C &= 1{,}90 \\times 5000 = 9500\\ \\text{kWh} \\end{aligned}$$Coûts, en euros :$$\\begin{aligned} C_B &= 5250 \\times 0{,}15 = 787{,}50 \\\\[4pt] C_C &= 9500 \\times 0{,}15 = 1425 \\end{aligned}$$La pompe C coûte 637,50 € de plus chaque année. Sa hauteur en trop, 9 m, serait perdue dans le robinet de réglage.'
    ],
    finalAnswer: 'Le réseau demande 12 m à 20 m³/h. La pompe B est le bon choix : elle couvre le besoin avec 1 m de marge, son rendement est de 66 % et elle coûte 637,50 € de moins par an que la pompe C.'
  }
});
