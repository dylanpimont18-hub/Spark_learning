/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b5-3-evaporateurs.js
   Génie climatique : évaporateurs
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b5-3-evaporateurs',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Évaporateurs',
  subtitle: 'Détente sèche ou régime noyé, surchauffe, puissance et givre',
  keywords: ['Évaporateur', 'Détente sèche', 'Évaporateur noyé', 'Surchauffe', 'Coup de liquide', 'Dégivrage'],

  cours: {
    intro: 'Dans une chambre froide, un frigoriste pose un thermomètre sur le tuyau qui sort de l\'évaporateur et lit la basse pression sur son manomètre. En moins d\'une minute, il sait si le compresseur est en danger.<br/><br/>Ces deux mesures lui donnent la surchauffe : la preuve que tout le liquide s\'est bien évaporé.',
    principe: 'L\'évaporateur est l\'échangeur qui produit le froid. Le fluide frigorigène y bout à basse pression et prend la chaleur de l\'air ou de l\'eau.<br/><br/><strong>Évaporation.</strong> Tant qu\'il reste du liquide, un fluide pur garde la même température. Certains mélanges, comme le R407C, voient leur température glisser de quelques degrés.<br/><br/><strong>Surchauffe.</strong> Quand la dernière goutte est évaporée, la vapeur seule se réchauffe. L\'écart entre sa température et la température d\'évaporation s\'appelle la surchauffe. Elle évite que du liquide atteigne le compresseur.<br/><br/><strong>Détente sèche.</strong> Le détendeur injecte juste assez de liquide pour que tout soit évaporé avant la sortie. C\'est la solution la plus courante.<br/><br/><strong>Régime noyé.</strong> Le liquide mouille toute la surface d\'échange : l\'échange est meilleur, mais la vapeur entraîne des gouttes. Une bouteille séparatrice retient ce liquide avant le compresseur. On réserve cette solution aux fortes puissances.<br/><br/><strong>Givre.</strong> Si la surface de la batterie est sous 0 °C, l\'humidité de l\'air y forme du givre. Il isole les ailettes et bloque le passage de l\'air : il faut dégivrer régulièrement, à l\'air, par des résistances électriques ou par des gaz chauds.',
    diagram: {
      title: 'Les températures le long d\'un évaporateur',
      svg: `
        <svg viewBox="0 0 360 270" role="img" aria-labelledby="ev-t ev-d">
          <title id="ev-t">Températures de l'air et du fluide frigorigène dans un évaporateur à détente sèche</title>
          <desc id="ev-d">En abscisse, la position dans l'évaporateur ; en ordonnée, la température. Le fluide frigorigène reste à la température d'évaporation, puis se réchauffe dans la dernière partie. L'air circule en sens inverse et se refroidit. L'écart entre la température de sortie du fluide et la température d'évaporation est la surchauffe.</desc>
          <path class="axe" d="M40 20V230H346"/>
          <path class="pointille" d="M240 44V230"/>
          <path class="chaud" d="M322 66C240 88 140 116 52 126M62 119L52 126L63 131"/>
          <path class="froid" d="M44 190H240C262 188 292 160 322 132M311 135L322 132L318 143"/>
          <path class="pointille" d="M240 190H336"/>
          <path class="trait-doux" d="M330 134V188M326 142L330 134L334 142M326 180L330 188L334 180"/>
          <text class="texte" x="138" y="36" font-size="13" text-anchor="middle">Évaporation</text>
          <text class="texte" x="290" y="36" font-size="13" text-anchor="middle">Vapeur seule</text>
          <text class="texte" x="110" y="102" font-size="13" text-anchor="middle">Air refroidi</text>
          <text class="texte" x="138" y="180" font-size="13" text-anchor="middle">Fluide frigorigène</text>
          <text class="accent" x="284" y="210" font-size="13" text-anchor="middle">Surchauffe</text>
          <text class="texte-doux" x="34" y="194" font-size="13" text-anchor="end">θ₀</text>
          <text class="texte-doux" x="46" y="16" font-size="13">θ (°C)</text>
          <text class="texte-doux" x="44" y="250" font-size="13">Entrée du fluide</text>
          <text class="texte-doux" x="350" y="250" font-size="13" text-anchor="end">Sortie du fluide</text>
        </svg>`,
      caption: 'Le fluide frigorigène reste à θ₀ pendant l\'évaporation, puis la vapeur se réchauffe : c\'est la surchauffe.'
    },
    definitions: [
      { term: 'Température d\'évaporation $\\theta_0$', def: 'Température de saturation du fluide à la basse pression. On la lit sur l\'échelle du manomètre ou dans une table.' },
      { term: 'Surchauffe $\\Delta\\theta_{\\text{sc}}$', def: 'Écart entre la température de la vapeur mesurée à la sortie de l\'évaporateur et la température d\'évaporation. Souvent de 5 à 8 °C avec un détendeur thermostatique.' },
      { term: 'Coup de liquide', def: 'Arrivée de liquide dans le compresseur. Le liquide ne se comprime presque pas : les clapets et les pièces mobiles peuvent casser.' },
      { term: 'Bouteille séparatrice', def: 'Réservoir où les gouttes tombent par gravité. Seule la vapeur, prise en haut, part vers le compresseur.' },
      { term: 'Écart moyen $\\Delta\\theta_{\\text{m}}$', def: 'Écart moyen logarithmique entre le milieu refroidi et le fluide frigorigène. Il sert à calculer la surface d\'échange.' },
      { term: 'Dégivrage', def: 'Opération qui fait fondre le givre de la batterie. L\'eau est recueillie dans un bac et évacuée.' }
    ],
    formulas: [
      { tex: '\\Delta\\theta_{\\text{sc}} = \\theta_{\\text{asp}} - \\theta_0', legende: '$\\Delta\\theta_{\\text{sc}}$ : surchauffe (°C ou K)<br/>$\\theta_{\\text{asp}}$ : température de la vapeur à la sortie de l\'évaporateur (°C)<br/>$\\theta_0$ : température d\'évaporation (°C)' },
      { tex: '\\Phi_0 = q_m \\times (h_{\\text{s}} - h_{\\text{e}})', legende: '$\\Phi_0$ : puissance frigorifique (kW)<br/>$q_m$ : débit massique de fluide frigorigène (kg/s)<br/>$h_{\\text{e}}$, $h_{\\text{s}}$ : enthalpies du fluide à l\'entrée et à la sortie de l\'évaporateur (kJ/kg)' },
      { tex: '\\Delta\\theta_{\\text{m}} = \\dfrac{\\Delta\\theta_1 - \\Delta\\theta_2}{\\ln\\left(\\dfrac{\\Delta\\theta_1}{\\Delta\\theta_2}\\right)}', legende: '$\\Delta\\theta_1$ : température d\'entrée de l\'air ou de l\'eau, moins $\\theta_0$ (°C)<br/>$\\Delta\\theta_2$ : température de sortie de l\'air ou de l\'eau, moins $\\theta_0$ (°C)' },
      { tex: '\\Phi_0 = K \\times S \\times \\Delta\\theta_{\\text{m}}', legende: '$\\Phi_0$ : puissance échangée (W)<br/>$K$ : coefficient d\'échange global (W/(m²·K))<br/>$S$ : surface d\'échange (m²)' }
    ],
    method: {
      title: 'Contrôler la surchauffe sur une installation',
      steps: [
        'Attendre que l\'installation soit stable, au moins quelques minutes après le démarrage.',
        'Lire la basse pression et la convertir en température d\'évaporation.',
        'Mesurer la température du tuyau à la sortie de l\'évaporateur, avec une sonde bien serrée et isolée.',
        'Soustraire la température d\'évaporation de la température mesurée.',
        'Comparer au réglage prévu : trop faible, le compresseur est en danger ; trop forte, l\'évaporateur manque de liquide.'
      ]
    },
    example: {
      statement: 'Sur l\'évaporateur d\'une chambre froide de produits frais, la basse pression correspond à une évaporation à −6 °C. La vapeur sort à 1 °C. Le débit de fluide est de 0,050 kg/s. L\'enthalpie du fluide vaut 249 kJ/kg à l\'entrée et 401 kJ/kg à la sortie.<br/><br/>Calculer la surchauffe et la puissance frigorifique, puis conclure.',
      steps: [
        'Surchauffe :$$\\begin{aligned} \\Delta\\theta_{\\text{sc}} &= \\theta_{\\text{asp}} - \\theta_0 \\\\[4pt] \\Delta\\theta_{\\text{sc}} &= 1 - (-6) = 7\\ \\text{°C} \\end{aligned}$$',
        'Puissance frigorifique :$$\\begin{aligned} \\Phi_0 &= q_m \\times (h_{\\text{s}} - h_{\\text{e}}) \\\\[4pt] \\Phi_0 &= 0{,}050 \\times (401 - 249) \\\\[4pt] \\Phi_0 &= 7{,}6\\ \\text{kW} \\end{aligned}$$'
      ],
      answer: 'La surchauffe est de 7 °C : tout le liquide est évaporé et le compresseur est protégé. L\'évaporateur produit 7,6 kW de froid.'
    },
    piege: '<strong>Croire qu\'une grande surchauffe est toujours meilleure.</strong> Elle protège le compresseur, mais elle montre que le liquide s\'est évaporé trop tôt.<br/><br/>Une grande partie de l\'évaporateur ne sert plus alors qu\'à réchauffer de la vapeur. La puissance frigorifique baisse et le compresseur s\'échauffe. On cherche une valeur ni trop faible, ni trop forte.',
    recap: [
      'Dans l\'évaporateur, le fluide bout à basse pression et prend la chaleur du milieu à refroidir.',
      'La surchauffe est la température de la vapeur en sortie moins la température d\'évaporation.',
      'Une surchauffe trop faible expose au coup de liquide ; trop forte, elle fait perdre de la puissance.',
      'La détente sèche est la plus courante ; le régime noyé échange mieux mais demande une bouteille séparatrice.',
      'Sous 0 °C, le givre dégrade l\'échange : le dégivrage est indispensable.'
    ]
  },

  quiz: [
    {
      q: 'Un évaporateur travaille à −10 °C et la vapeur en sort à −3 °C. Quelle est la surchauffe ?',
      options: ['−13 °C', '−7 °C', '7 °C', '13 °C'],
      answer: 2,
      correction: 'On soustrait la température d\'évaporation :$$-3 - (-10) = 7\\ \\text{°C}$$Le résultat 13 vient de l\'addition des deux valeurs sans tenir compte des signes.'
    },
    {
      q: 'Pourquoi un évaporateur noyé échange-t-il mieux la chaleur qu\'un évaporateur à détente sèche ?',
      options: [
        'Sa surface intérieure est mouillée partout par du liquide',
        'Sa basse pression est toujours plus faible que la normale',
        'Sa vapeur sort avec une surchauffe beaucoup plus grande',
        'Son fluide se condense sur les parois au lieu de bouillir'
      ],
      answer: 0,
      correction: 'Un liquide qui bout échange bien mieux la chaleur qu\'une vapeur. En détente sèche, la dernière partie de l\'échangeur ne contient que de la vapeur. C\'est justement l\'absence de zone de surchauffe qui avantage le régime noyé.'
    },
    {
      q: 'La surchauffe mesurée est presque nulle. Quel est le risque principal ?',
      options: [
        'Un manque de fluide dans le condenseur',
        'Un excès de givre sur le compresseur',
        'Une pression trop forte au refoulement',
        'Une arrivée de liquide au compresseur'
      ],
      answer: 3,
      correction: 'Sans surchauffe, rien ne prouve que tout le liquide est évaporé : des gouttes peuvent atteindre le compresseur. Un manque de fluide donnerait au contraire une surchauffe trop forte.'
    },
    {
      q: 'La surchauffe d\'une chambre froide atteint 18 °C au lieu de 7 °C. Quelle est la cause la plus probable ?',
      options: [
        'L\'évaporateur reçoit trop de liquide',
        'L\'évaporateur reçoit trop peu de liquide',
        'Le compresseur reçoit du liquide',
        'Le condenseur contient trop de liquide'
      ],
      answer: 1,
      correction: 'Avec trop peu de liquide, l\'évaporation finit très tôt et la vapeur a le temps de beaucoup se réchauffer. Trop de liquide donnerait une surchauffe faible. Il faut alors contrôler le détendeur, le filtre et la charge en fluide.'
    },
    {
      q: 'L\'épaisseur de givre augmente sur la batterie d\'une chambre froide. Quel est l\'effet sur le fonctionnement ?',
      options: [
        'L\'échange s\'améliore, car le givre est très froid',
        'La basse pression monte, car l\'air circule mieux',
        'L\'échange se dégrade et la basse pression baisse',
        'La puissance frigorifique ne change pas du tout'
      ],
      answer: 2,
      correction: 'Le givre isole les ailettes et freine l\'air. Pour continuer à échanger, la température d\'évaporation baisse, donc la basse pression aussi. Le givre est froid, mais il conduit mal la chaleur.'
    },
    {
      q: 'Le fluide entre dans l\'évaporateur à 260 kJ/kg et en sort à 410 kJ/kg. Le débit est de 0,1 kg/s. Quelle est la puissance frigorifique ?',
      options: ['15 kW', '41 kW', '26 kW', '67 kW'],
      answer: 0,
      correction: 'La puissance dépend de l\'écart d\'enthalpie :$$\\Phi_0 = 0{,}1 \\times (410 - 260) = 15\\ \\text{kW}$$Multiplier le débit par l\'enthalpie de sortie seule donne 41 kW.'
    },
    {
      q: 'Quel organe est nécessaire entre un évaporateur noyé et le compresseur ?',
      options: [
        'Un vase d\'expansion',
        'Un second détendeur',
        'Un condenseur à eau',
        'Une bouteille séparatrice'
      ],
      answer: 3,
      correction: 'La vapeur qui quitte un évaporateur noyé entraîne des gouttes. La bouteille les retient par gravité. Le détendeur se place avant l\'évaporateur, pas après.'
    },
    {
      q: 'Où faut-il mesurer la température de la vapeur pour calculer la surchauffe de l\'évaporateur ?',
      options: [
        'Sur le tuyau, à l\'entrée du détendeur',
        'Sur le tuyau, à la sortie de l\'évaporateur',
        'Dans l\'air, à la sortie de la batterie',
        'Sur le tuyau, à la sortie du compresseur'
      ],
      answer: 1,
      correction: 'La surchauffe décrit l\'état de la vapeur quand elle quitte l\'évaporateur. La température de l\'air soufflé renseigne sur le refroidissement, pas sur l\'état du fluide.'
    }
  ],

  exercices: [
    {
      titre: 'Contrôler une surchauffe',
      source: null,
      generate() {
        const c = pick([
          { t: 'l\'évaporateur d\'une chambre de surgelés', a: [-32, -26] },
          { t: 'l\'évaporateur d\'une chambre froide de fruits et légumes', a: [-8, -3] },
          { t: 'l\'évaporateur extérieur d\'une pompe à chaleur en hiver', a: [-15, -5] },
          { t: 'l\'évaporateur d\'un groupe d\'eau glacée de bureaux', a: [2, 5] }
        ]);
        const a = rand(c.a[0], c.a[1]), s = randFloat(3, 14, 1);
        const b = parseFloat((a + s).toFixed(1));
        const sa = a < 0 ? `(${a})` : a;
        const avis = s < 5 ? 'Cette valeur est faible : le compresseur est peu protégé contre une arrivée de liquide.' : s <= 8 ? 'Cette valeur est dans la plage habituelle de 5 à 8 °C.' : 'Cette valeur est forte : l\'évaporateur manque probablement de liquide.';
        return {
          statement: `Amel contrôle ${c.t}. Son manomètre basse pression indique une température d'évaporation de ${a} °C. Sa sonde de contact, serrée sur le tuyau à la sortie de l'évaporateur, indique ${nb(b, 1)} °C.<br/><br/>Elle doit noter la surchauffe sur le carnet d'entretien.<br/><br/><strong>Quelle est la surchauffe, en °C, arrondie au dixième ?</strong>`,
          answer: s, tolerance: 0.15, unit: '°C',
          pieges: [-s, b + a],
          hint: 'Compare la température de la vapeur à la température d\'évaporation. Attention au signe des températures négatives.',
          solution: [
            `Surchauffe :$$\\begin{aligned} \\Delta\\theta_{\\text{sc}} &= \\theta_{\\text{asp}} - \\theta_0 \\\\[4pt] \\Delta\\theta_{\\text{sc}} &= ${fr(b, 1)} - ${sa} \\\\[4pt] \\Delta\\theta_{\\text{sc}} &= ${fr(s, 1)}\\ \\text{°C} \\end{aligned}$$`,
            avis
          ]
        };
      }
    },
    {
      titre: 'Débit de fluide dans l\'évaporateur',
      source: null,
      generate() {
        const c = pick([
          { t: 'La cave d\'un caviste', p: [30, 60], e: [240, 256], s: [398, 404] },
          { t: 'La chambre froide d\'un traiteur', p: [70, 150], e: [242, 258], s: [396, 402] },
          { t: 'Le laboratoire d\'un pâtissier', p: [50, 110], e: [244, 260], s: [400, 405] }
        ]);
        const p = rand(c.p[0], c.p[1]) / 10, e = rand(c.e[0], c.e[1]), s = rand(c.s[0], c.s[1]);
        const q = parseFloat((1000 * p / (s - e)).toFixed(1));
        return {
          statement: `${c.t} demande une puissance frigorifique de ${nb(p, 1)} kW. Sur le diagramme enthalpique, le frigoriste lit ${e} kJ/kg à l'entrée de l'évaporateur et ${s} kJ/kg à la sortie.<br/><br/>Il cherche le débit de fluide frigorigène pour choisir le compresseur.<br/><br/><strong>Quel débit massique doit circuler, en g/s, arrondi au dixième ?</strong>`,
          answer: q, tolerance: Math.max(0.2, 0.01 * q), unit: 'g/s',
          pieges: [1000 * p / s, 1000 * p / e, p * (s - e) / 10],
          hint: 'La puissance est le produit du débit par l\'écart d\'enthalpie. Isole le débit, puis passe des kg/s aux g/s.',
          solution: [
            `Écart d'enthalpie dans l'évaporateur :$$${s} - ${e} = ${s - e}\\ \\text{kJ/kg}$$`,
            `Débit massique :$$\\begin{aligned} q_m &= \\dfrac{\\Phi_0}{h_{\\text{s}} - h_{\\text{e}}} \\\\[8pt] q_m &= \\dfrac{${fr(p, 1)}}{${s - e}} = ${fr(q / 1000, 4)}\\ \\text{kg/s} \\\\[8pt] q_m &= ${fr(q, 1)}\\ \\text{g/s} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Surface d\'échange d\'un évaporateur',
      source: null,
      generate() {
        const c = pick([
          { t: 'l\'évaporateur ventilé d\'une chambre froide de fromager', f: 'L\'air', p: [4, 12], k: [25, 35], pas: 1, e: 5, s: 1, o: [-8, -5] },
          { t: 'l\'évaporateur à plaques d\'un groupe d\'eau glacée d\'hôtel', f: 'L\'eau', p: [60, 150], k: [150, 250], pas: 10, e: 12, s: 7, o: [2, 4] },
          { t: 'la batterie froide à détente directe d\'une salle informatique', f: 'L\'air', p: [15, 40], k: [30, 45], pas: 1, e: 24, s: 14, o: [5, 8] }
        ]);
        const p = rand(c.p[0], c.p[1]), k = c.pas * rand(c.k[0], c.k[1]), o = rand(c.o[0], c.o[1]);
        const d1 = c.e - o, d2 = c.s - o;
        const dm = parseFloat(((d1 - d2) / Math.log(d1 / d2)).toFixed(2));
        const s = parseFloat((1000 * p / (k * dm)).toFixed(1));
        const tol = Math.max(0.1, 0.01 * s);
        const so = o < 0 ? `(${o})` : o;
        return {
          statement: `Le bureau d'études vérifie ${c.t}. Il doit fournir ${p} kW de froid. ${c.f} entre à ${c.e} °C et sort à ${c.s} °C. Le fluide frigorigène s'évapore à ${o} °C. Le constructeur donne un coefficient d'échange global de ${nb(k)} W/(m²·K).<br/><br/>On néglige la zone de surchauffe.<br/><br/><strong>Quelle surface d'échange faut-il, en m², arrondie au dixième ?</strong>`,
          answer: s, tolerance: tol, unit: 'm²',
          pieges: [1000 * p / (k * d1), 1000 * p / (k * d2), 1000 * p / (k * (c.e - c.s)), p / (k * dm)].filter(x => Math.abs(x - s) > tol),
          hint: 'Calcule l\'écart avec la température d\'évaporation à l\'entrée, puis à la sortie. L\'écart moyen logarithmique est compris entre ces deux valeurs.',
          solution: [
            `Écarts à l'entrée et à la sortie :$$\\begin{aligned} \\Delta\\theta_1 &= ${c.e} - ${so} = ${d1}\\ \\text{°C} \\\\[4pt] \\Delta\\theta_2 &= ${c.s} - ${so} = ${d2}\\ \\text{°C} \\end{aligned}$$`,
            `Écart moyen :$$\\Delta\\theta_{\\text{m}} = \\dfrac{${d1} - ${d2}}{\\ln\\left(\\dfrac{${d1}}{${d2}}\\right)} = ${fr(dm, 2)}\\ \\text{°C}$$`,
            `Surface d'échange, avec la puissance en watts :$$\\begin{aligned} S &= \\dfrac{\\Phi_0}{K \\times \\Delta\\theta_{\\text{m}}} \\\\[8pt] S &= \\dfrac{${1000 * p}}{${k} \\times ${fr(dm, 2)}} \\\\[8pt] S &= ${fr(s, 1)}\\ \\text{m}^2 \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'L\'évaporateur d\'une pompe à chaleur de bureaux',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2020',
      enonce: 'Une pompe à chaleur au R410A chauffe un immeuble de bureaux en prenant de la chaleur à l\'air extérieur. Sur le diagramme enthalpique, on lit 264 kJ/kg à l\'entrée de l\'évaporateur et 427 kJ/kg à la sortie. Le fluide entre dans l\'évaporateur avec 31 % de vapeur et en sort à l\'état de vapeur surchauffée.<br/><br/><strong>1. Nomme les deux étapes que subit le fluide dans l\'évaporateur.<br/>2. Quel est le rôle de la surchauffe ?<br/>3. Quelle quantité de chaleur chaque kilogramme de fluide prend-il à l\'air extérieur ?</strong>',
      correction: [
        '<strong>1.</strong> Le liquide restant s\'évapore d\'abord complètement, à pression constante. La vapeur seule se réchauffe ensuite : c\'est la surchauffe.',
        '<strong>2.</strong> La surchauffe évite la présence de liquide à l\'entrée du compresseur, donc le coup de liquide.',
        '<strong>3.</strong> Chaleur prise par chaque kilogramme de fluide :$$\\begin{aligned} q_0 &= h_{\\text{s}} - h_{\\text{e}} \\\\[4pt] q_0 &= 427 - 264 = 163\\ \\text{kJ/kg} \\end{aligned}$$Le résultat est positif : le fluide reçoit de la chaleur.'
      ]
    },
    {
      titre: 'Quelle part de la puissance vient de la surchauffe ?',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2023',
      enonce: 'La machine d\'un centre aquatique fait circuler 0,48 kg/s de fluide frigorigène. Le fluide entre dans l\'évaporateur à 0 °C et 275 kJ/kg. L\'évaporation se termine à 0 °C et 420 kJ/kg. La vapeur sort à 5 °C et 430 kJ/kg.<br/><br/><strong>1. Calcule la surchauffe.<br/>2. Calcule la puissance frigorifique totale.<br/>3. Quelle part de cette puissance, en pourcentage, est apportée pendant la surchauffe ? Que peux-tu en conclure ?</strong>',
      correction: [
        '<strong>1.</strong> Surchauffe :$$5 - 0 = 5\\ \\text{°C}$$',
        '<strong>2.</strong> Puissance frigorifique :$$\\begin{aligned} \\Phi_0 &= 0{,}48 \\times (430 - 275) \\\\[4pt] \\Phi_0 &= 74{,}4\\ \\text{kW} \\end{aligned}$$',
        '<strong>3.</strong> Puissance échangée pendant la surchauffe :$$0{,}48 \\times (430 - 420) = 4{,}8\\ \\text{kW}$$Part dans la puissance totale :$$\\dfrac{4{,}8}{74{,}4} = 0{,}065 = 6{,}5\\ \\%$$Presque toute la puissance vient de l\'évaporation du liquide. Une surface qui ne sert qu\'à surchauffer la vapeur est donc mal utilisée.'
      ]
    },
    {
      titre: 'Une batterie prise dans le givre',
      type: 'libre', source: null,
      enonce: 'Dans la réserve de surgelés d\'un supermarché, la température remonte de −20 °C à −14 °C. Le frigoriste constate que la batterie est couverte de givre, que le ventilateur souffle très peu d\'air et que la basse pression est anormalement faible. Le dégivrage est assuré par des résistances électriques, une fois par jour.<br/><br/><strong>1. D\'où vient l\'eau qui forme le givre ?<br/>2. Explique le lien entre le givre et la remontée de la température.<br/>3. Propose deux vérifications et une amélioration.</strong>',
      correction: [
        '<strong>1.</strong> L\'eau vient de l\'humidité de l\'air. Elle entre surtout avec les ouvertures de porte et les produits mal emballés, puis se dépose sur la batterie, dont la surface est très froide.',
        '<strong>2.</strong> Le givre isole les ailettes et bloque le passage de l\'air. L\'échange de chaleur diminue : la puissance frigorifique baisse et la température de la réserve remonte. La température d\'évaporation baisse aussi, ce qui explique la basse pression trop faible.',
        '<strong>3.</strong> Vérifications possibles : le fonctionnement des résistances, l\'évacuation de l\'eau de dégivrage, l\'étanchéité de la porte, la durée et la fin du dégivrage.<br/><br/>Amélioration possible : adapter le nombre de dégivrages au besoin réel, ou limiter les entrées d\'air humide avec un rideau à lanières.'
      ]
    }
  ],

  probleme: {
    context: 'Un frigoriste règle l\'évaporateur à détente sèche d\'une chambre froide de fleuriste. À son arrivée, la température d\'évaporation est de 3 °C et la vapeur sort à 4 °C. Il réduit l\'ouverture du détendeur : l\'évaporation passe à −1 °C et la vapeur sort à 11 °C. Il ajuste encore : l\'évaporation est à 1 °C et la vapeur sort à 7,5 °C.<br/><br/>Au dernier réglage, le débit de fluide est de 0,035 kg/s. L\'enthalpie vaut 246 kJ/kg à l\'entrée de l\'évaporateur et 405 kJ/kg à la sortie. La chambre a besoin de 5 kW.',
    tasks: [
      'Calculer la surchauffe pour chacun des trois réglages.',
      'Expliquer le risque du premier réglage.',
      'Expliquer pourquoi le deuxième réglage n\'est pas satisfaisant, alors que le compresseur est protégé.',
      'Calculer la puissance frigorifique au dernier réglage et conclure.'
    ],
    solutions: [
      'Premier réglage :$$4 - 3 = 1\\ \\text{°C}$$Deuxième réglage :$$11 - (-1) = 12\\ \\text{°C}$$Dernier réglage :$$7{,}5 - 1 = 6{,}5\\ \\text{°C}$$',
      'Une surchauffe de 1 °C est très faible. À la moindre variation de charge, du liquide peut sortir de l\'évaporateur et atteindre le compresseur : c\'est le coup de liquide.',
      'L\'évaporateur reçoit trop peu de liquide. L\'évaporation se termine tôt et une grande partie de la surface ne fait que réchauffer de la vapeur.<br/><br/>La puissance frigorifique baisse. La température d\'évaporation a aussi diminué, ce qui augmente le taux de compression et la consommation.',
      'Puissance frigorifique :$$\\begin{aligned} \\Phi_0 &= 0{,}035 \\times (405 - 246) \\\\[4pt] \\Phi_0 &= 5{,}6\\ \\text{kW} \\end{aligned}$$La puissance dépasse les 5 kW demandés et la surchauffe de 6,5 °C est dans la plage habituelle. Ce réglage convient.'
    ],
    finalAnswer: 'Les surchauffes valent 1 °C, 12 °C et 6,5 °C. Seul le dernier réglage protège le compresseur tout en utilisant bien l\'évaporateur, avec 5,6 kW pour un besoin de 5 kW.'
  }
});
