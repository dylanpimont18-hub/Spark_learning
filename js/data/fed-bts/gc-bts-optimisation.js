/* =========================================================
   Spark Learning – data/fed-bts/gc-bts-optimisation.js
   Génie climatique : optimisation d'une installation
   ========================================================= */

window.MODULES.push({
  id: 'gc-bts-optimisation',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Optimisation d\'une installation',
  subtitle: 'Relevés, comparaison attendu et mesuré, recherche de pannes, actions et temps de retour',
  keywords: ['Relevé', 'Écart', 'Signature énergétique', 'Diagnostic', 'Dérive', 'Action corrective', 'Temps de retour'],

  cours: {
    intro: 'Le client d\'un immeuble de bureaux reçoit une facture de gaz en hausse de 25 %. Les occupants, eux, ne se plaignent de rien : il fait 21 °C.<br/><br/>Le confort ne prouve pas que l\'installation fonctionne bien. Pour trouver l\'erreur, il faut mesurer, puis comparer ces mesures à ce que l\'installation devrait donner.',
    principe: 'Optimiser, c\'est obtenir le même service avec moins d\'énergie, sans sortir des limites du constructeur ni de la réglementation. La démarche est toujours la même.<br/><br/><strong>1. Mesurer.</strong> On relève les grandeurs utiles <strong>en même temps</strong>, dans un fonctionnement stable, avec un appareil adapté.<br/><br/><strong>2. Comparer.</strong> Une mesure seule ne dit rien. On la compare à une valeur attendue <strong>dans les mêmes conditions</strong> : étude, notice, procès-verbal de mise en service ou période précédente. Une chaudière qui fournit 100 kW par 5 °C n\'est pas en panne parce qu\'elle a été calculée pour 240 kW par −7 °C.<br/><br/><strong>3. Chercher la cause.</strong> Un écart est un symptôme. On liste les causes possibles, puis on les élimine par des mesures, en commençant par les plus simples : horaires, consignes, filtres, vannes.<br/><br/><strong>4. Agir, puis mesurer de nouveau.</strong> On ne change qu\'un réglage à la fois. Sans nouvelle mesure, on ne sait pas si l\'action a servi.<br/><br/>La <strong>signature énergétique</strong> aide à comparer : on trace la puissance de chauffage selon la température extérieure. Si toute la droite est décalée vers le haut, une consommation permanente s\'est ajoutée. Si la pente augmente, le bâtiment perd plus de chaleur à chaque degré d\'écart.',
    diagram: {
      title: 'La signature énergétique d\'un bâtiment',
      svg: `
        <svg viewBox="0 0 360 270" role="img" aria-labelledby="op-t op-d">
          <title id="op-t">Puissance de chauffage selon la température extérieure, attendue et mesurée</title>
          <desc id="op-d">En abscisse la température extérieure, en ordonnée la puissance. La droite attendue descend et s'annule à 17 °C. Les points mesurés suivent une droite parallèle, plus haute de 40 kW. Ils ne descendent pas à zéro au-dessus de 17 °C : une consommation permanente demeure.</desc>
          <path class="axe" d="M40 22V230H350"/>
          <path class="trait" d="M40 65L304 230H340"/>
          <path class="pointille" d="M52 42.500L304 200H340"/>
          <path class="chaud" d="M208 167V144M204 151L208 143L212 151"/>
          <circle class="point" cx="64" cy="50" r="4.500"/>
          <circle class="point" cx="112" cy="80" r="4.500"/>
          <circle class="point" cx="160" cy="110" r="4.500"/>
          <circle class="point" cx="256" cy="170" r="4.500"/>
          <circle class="point" cx="304" cy="200" r="4.500"/>
          <circle class="point" cx="328" cy="200" r="4.500"/>
          <text class="texte" x="128" y="72" font-size="13">Points mesurés</text>
          <text class="texte" x="66" y="150" font-size="13">Droite</text>
          <text class="texte" x="66" y="167" font-size="13">attendue</text>
          <text class="accent" x="220" y="138" font-size="13">écart : 40 kW</text>
          <text class="texte" x="352" y="169" font-size="13" text-anchor="end">encore 40 kW</text>
          <text class="texte-doux" x="48" y="20" font-size="13">Puissance (kW)</text>
          <text class="texte-doux" x="304" y="247" font-size="13" text-anchor="middle">17 °C</text>
          <text class="texte-doux" x="40" y="247" font-size="13" text-anchor="middle">−5 °C</text>
          <text class="texte-doux" x="350" y="265" font-size="13" text-anchor="end">Température extérieure</text>
        </svg>`,
      caption: 'Droite mesurée parallèle à la droite attendue : l\'écart est le même par tous les temps, il vient donc d\'une consommation permanente.'
    },
    definitions: [
      { term: 'Valeur attendue', def: 'Valeur que l\'installation devrait donner dans les conditions du relevé. Elle vient de l\'étude, de la notice du constructeur ou du procès-verbal de mise en service.' },
      { term: 'Écart relatif', def: 'Différence entre la valeur mesurée et la valeur attendue, rapportée à la valeur attendue, en pourcentage.' },
      { term: 'Dérive', def: 'Éloignement lent des performances de départ : filtre encrassé, sonde décalée, réglage modifié, échangeur entartré. Elle passe inaperçue sans relevés réguliers.' },
      { term: 'Signature énergétique', def: 'Courbe de la puissance ou de la consommation selon la température extérieure. Elle permet de comparer deux périodes qui n\'ont pas eu le même climat.' },
      { term: 'Action corrective', def: 'Intervention qui supprime la cause d\'un écart : réglage, nettoyage, réparation ou remplacement. Elle se vérifie par une nouvelle mesure.' },
      { term: 'Temps de retour brut', def: 'Nombre d\'années nécessaires pour que les économies remboursent l\'investissement, sans tenir compte de l\'évolution des prix ni de l\'entretien.' }
    ],
    formulas: [
      { tex: 'e = \\dfrac{x_{\\text{mesuré}} - x_{\\text{attendu}}}{x_{\\text{attendu}}} \\times 100', legende: '$e$ : écart relatif (%)<br/>$x_{\\text{mesuré}}$, $x_{\\text{attendu}}$ : valeurs dans la même unité et dans les mêmes conditions' },
      { tex: 'P = 1{,}163 \\times q_v \\times \\Delta\\theta', legende: '$P$ : puissance transportée par l\'eau (kW)<br/>$q_v$ : débit d\'eau (m³/h)<br/>$\\Delta\\theta$ : écart de température entre le départ et le retour (°C)' },
      { tex: '\\text{COP} = \\dfrac{E_{\\text{utile}}}{E_{\\text{élec}}}', legende: '$E_{\\text{utile}}$ : chaleur fournie par la pompe à chaleur (kWh)<br/>$E_{\\text{élec}}$ : électricité consommée pendant la même durée (kWh)' },
      { tex: 'T_r = \\dfrac{I}{G}', legende: '$T_r$ : temps de retour brut (années)<br/>$I$ : investissement, ou surcoût par rapport à une autre solution (€)<br/>$G$ : économie annuelle (€/an)' }
    ],
    method: {
      title: 'Mener un diagnostic',
      steps: [
        'Écouter la demande du client et la traduire en grandeurs mesurables : température, débit, puissance, consommation.',
        'Relever ces grandeurs au même moment, en fonctionnement stable, et noter les conditions : température extérieure, occupation, réglages.',
        'Trouver la valeur attendue dans ces conditions et calculer l\'écart relatif. Vérifier que l\'écart dépasse l\'incertitude des appareils.',
        'Lister les causes possibles, puis choisir la mesure qui permet d\'en éliminer le plus.',
        'Chiffrer les actions : économie annuelle, coût, temps de retour. Commencer par les réglages, souvent gratuits.',
        'Appliquer une action à la fois, mesurer de nouveau et noter le résultat.'
      ]
    },
    example: {
      statement: 'Une pompe à chaleur air/eau chauffe un cabinet médical. Relevé en marche stable : débit d\'eau 3,4 m³/h, départ 40 °C, retour 35 °C, puissance électrique 7,9 kW. Pour ces températures d\'eau et d\'air, la notice annonce un COP de 3,4.<br/><br/>Le nettoyage de la batterie extérieure, très encrassée, coûte 350 €. Le bâtiment a besoin de 45 000 kWh de chaleur par an et l\'électricité est payée 0,20 €/kWh. On suppose que l\'écart de COP est le même toute l\'année.<br/><br/>Le nettoyage est-il rentable ?',
      steps: [
        'Puissance fournie à l\'eau :$$\\begin{aligned} P &= 1{,}163 \\times q_v \\times \\Delta\\theta \\\\[4pt] P &= 1{,}163 \\times 3{,}4 \\times (40 - 35) \\\\[4pt] P &= 19{,}8\\ \\text{kW} \\end{aligned}$$',
        'COP mesuré et écart :$$\\begin{aligned} \\text{COP} &= \\dfrac{19{,}8}{7{,}9} = 2{,}5 \\\\[8pt] e &= \\dfrac{2{,}5 - 3{,}4}{3{,}4} \\times 100 = -26\\ \\% \\end{aligned}$$',
        'Électricité consommée par an, avec le COP actuel puis avec le COP attendu :$$\\begin{aligned} E_1 &= \\dfrac{45\\,000}{2{,}5} = 18\\,000\\ \\text{kWh} \\\\[8pt] E_2 &= \\dfrac{45\\,000}{3{,}4} = 13\\,235\\ \\text{kWh} \\end{aligned}$$',
        'Économie annuelle et temps de retour :$$\\begin{aligned} G &= (18\\,000 - 13\\,235) \\times 0{,}20 \\\\[4pt] G &= 953\\ \\text{€/an} \\\\[8pt] T_r &= \\dfrac{350}{953} = 0{,}37\\ \\text{an} \\end{aligned}$$'
      ],
      answer: 'Oui, si le nettoyage rétablit bien le COP attendu : il serait remboursé en 0,37 an, soit environ quatre mois et demi. Il faut mesurer de nouveau le COP après l\'intervention pour le confirmer.'
    },
    piege: '<strong>Comparer des mesures prises dans des conditions différentes.</strong> Une consommation de janvier ne se compare pas à celle d\'avril, ni un COP par −5 °C à celui annoncé par +7 °C.<br/><br/>Avant de parler de panne, cherche la valeur attendue pour la température, le débit et le régime du jour. Sans cela, l\'écart mesure le changement de météo et non l\'état de la machine.',
    recap: [
      'Une mesure n\'a de sens que comparée à une valeur attendue dans les mêmes conditions.',
      'L\'écart relatif se calcule par rapport à la valeur attendue.',
      'Un écart est un symptôme : on élimine les causes par des mesures, des plus simples aux plus coûteuses.',
      'Le temps de retour est l\'investissement divisé par l\'économie annuelle.',
      'Une action corrective n\'est terminée que lorsqu\'une nouvelle mesure montre son effet.'
    ]
  },

  quiz: [
    {
      q: 'Une chaufferie calculée pour 240 kW par −7 °C fournit 100 kW un jour où il fait 7 °C. Que peut-on en conclure ?',
      options: [
        'Elle a perdu plus de la moitié de sa puissance',
        'Rien, tant qu\'on ne connaît pas la puissance attendue à 7 °C',
        'Elle fonctionne bien, puisqu\'elle consomme moins que prévu',
        'Son brûleur est mal réglé, car la puissance doit rester fixe'
      ],
      answer: 1,
      correction: 'Le besoin de chauffage diminue quand il fait plus doux. Il faut comparer 100 kW à la puissance attendue à 7 °C, et non à la puissance maximale.'
    },
    {
      q: 'Le débit attendu est de 5,0 m³/h et le débit mesuré de 4,0 m³/h. Quel est l\'écart relatif ?',
      options: ['−25 %', '−1 %', '−80 %', '−20 %'],
      answer: 3,
      correction: 'On rapporte l\'écart à la valeur attendue :$$e = \\dfrac{4{,}0 - 5{,}0}{5{,}0} \\times 100 = -20\\ \\%$$Diviser par la valeur mesurée donne −25 %.'
    },
    {
      q: 'Sur la signature énergétique, les points mesurés sont décalés vers le haut de la même valeur par tous les temps. Quelle cause est cohérente ?',
      options: [
        'Une boucle d\'eau chaude sanitaire mal isolée, en service toute l\'année',
        'Des fenêtres remplacées par des modèles bien plus isolants',
        'Un débit d\'air neuf doublé, chauffé depuis la température extérieure',
        'Une température intérieure plus basse que celle de l\'étude'
      ],
      answer: 0,
      correction: 'Une perte presque constante, indépendante de la température extérieure, décale toute la droite. Un air neuf plus important augmenterait la pente, car il faut plus de chaleur quand il fait plus froid.'
    },
    {
      q: 'Un réseau de chauffage a son débit prévu, mais l\'écart entre départ et retour est deux fois plus petit que la valeur attendue. Que vaut la puissance fournie ?',
      options: [
        'La puissance attendue, car le débit est correct',
        'Le double de la puissance attendue',
        'La moitié de la puissance attendue',
        'Le quart de la puissance attendue'
      ],
      answer: 2,
      correction: 'La puissance est proportionnelle au débit et à l\'écart de température. Un débit correct ne suffit pas : avec un écart divisé par deux, la puissance est divisée par deux.'
    },
    {
      q: 'Une CTA souffle un débit trop faible. Le ventilateur tourne normalement et la perte de charge du filtre atteint trois fois sa valeur à l\'état propre. Quelle action choisir d\'abord ?',
      options: [
        'Augmenter la vitesse du ventilateur',
        'Remplacer le moteur du ventilateur',
        'Ouvrir en grand toutes les bouches de soufflage',
        'Changer le filtre, puis mesurer de nouveau le débit'
      ],
      answer: 3,
      correction: 'La mesure désigne la cause : le filtre est encrassé. Augmenter la vitesse masquerait le défaut et ferait consommer plus d\'électricité. La nouvelle mesure vérifie que le filtre était bien la seule cause.'
    },
    {
      q: 'Pourquoi ne modifie-t-on qu\'un réglage à la fois ?',
      options: [
        'Pour savoir quelle modification a produit l\'effet mesuré',
        'Pour éviter que le régulateur efface les anciens réglages',
        'Pour que la mesure soit plus précise que l\'appareil utilisé',
        'Pour réduire le temps passé sur place par le technicien'
      ],
      answer: 0,
      correction: 'Avec deux changements en même temps, on ne sait pas lequel a agi, et l\'un peut cacher l\'effet de l\'autre. Cette méthode prend souvent plus de temps, mais elle donne une conclusion sûre.'
    },
    {
      q: 'Une régulation coûte 2 400 € et fait économiser 600 € par an. Quel est le temps de retour brut ?',
      options: ['0,25 an', '4 ans', '3 ans', '5 ans'],
      answer: 1,
      correction: '$$T_r = \\dfrac{I}{G} = \\dfrac{2400}{600} = 4\\ \\text{ans}$$Inverser le rapport donne 0,25, qui est la part remboursée chaque année.'
    },
    {
      q: 'Un client choisit entre un groupe froid à 50 000 € et un modèle plus économe à 56 000 €. Quel montant utilise-t-on pour le temps de retour du modèle économe ?',
      options: [
        '56 000 €, le prix du modèle économe',
        '106 000 €, la somme des deux prix',
        '6 000 €, le surcoût du modèle économe',
        '50 000 €, le prix du modèle de base'
      ],
      answer: 2,
      correction: 'Le client doit de toute façon acheter un groupe. L\'économie d\'énergie doit seulement rembourser la dépense supplémentaire, soit 6 000 €.'
    },
    {
      q: 'Une sonde de température ambiante est posée au-dessus d\'un photocopieur. Les bureaux ont froid. Pourquoi ?',
      options: [
        'La sonde mesure trop bas et la régulation chauffe trop',
        'La sonde mesure trop haut et la régulation chauffe moins',
        'La sonde répond trop vite et la vanne reste grande ouverte',
        'La sonde ne mesure rien et la chaudière reste à pleine puissance'
      ],
      answer: 1,
      correction: 'Le photocopieur chauffe la sonde. La régulation croit la consigne atteinte et réduit le chauffage. La cause est l\'emplacement de la sonde : augmenter la consigne ne ferait que masquer le défaut.'
    }
  ],

  exercices: [
    {
      titre: 'Écart entre consommation attendue et mesurée',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un hôtel', a: [180, 320] },
          { t: 'd\'une mairie', a: [60, 110] },
          { t: 'd\'un gymnase', a: [90, 160] }
        ]);
        const att = rand(lieu.a[0], lieu.a[1]);
        const mes = Math.round(att * randFloat(1.12, 1.4, 2));
        const e = parseFloat((100 * (mes - att) / att).toFixed(1));
        return {
          statement: `Noah suit la consommation de chauffage ${lieu.t}. D'après l'étude, corrigée pour tenir compte du climat de l'année, le bâtiment aurait dû consommer ${att} MWh. Le compteur indique ${mes} MWh.<br/><br/>Avant de chercher la cause, Noah veut présenter l'écart à l'exploitant.<br/><br/><strong>Quel est l'écart relatif, en % de la consommation attendue, arrondi au dixième ?</strong>`,
          answer: e, tolerance: 0.15, unit: '%',
          pieges: [100 * (mes - att) / mes, 100 * mes / att, mes - att].filter(x => Math.abs(x - e) > 0.2),
          hint: 'Calcule d\'abord la différence entre les deux consommations. Compare-la ensuite à la valeur de référence, celle qui était attendue.',
          solution: [
            `Différence de consommation :$$${mes} - ${att} = ${mes - att}\\ \\text{MWh}$$`,
            `Écart relatif, rapporté à la valeur attendue :$$\\begin{aligned} e &= \\dfrac{${mes - att}}{${att}} \\times 100 \\\\[8pt] e &= ${fr(e, 1)}\\ \\% \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'COP mesuré d\'une pompe à chaleur',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'une crèche', v: [180, 320], d: [5, 6] },
          { t: 'un immeuble de logements', v: [900, 1600], d: [5, 8] },
          { t: 'une maison médicale', v: [250, 450], d: [4, 6] }
        ]);
        const v = 10 * rand(lieu.v[0] / 10, lieu.v[1] / 10);
        const dt = rand(lieu.d[0], lieu.d[1]);
        const eu = Math.round(1.163 * v * dt);
        const el = 5 * Math.round(eu / randFloat(2.3, 4.2, 2) / 5);
        const cop = parseFloat((eu / el).toFixed(2));
        return {
          statement: `Une pompe à chaleur chauffe ${lieu.t}. Sur une semaine de janvier, Assia relève deux compteurs. Le compteur d'eau du circuit de chauffage indique ${nb(v)} m³, avec un écart moyen de ${dt} °C entre le départ et le retour. Le compteur électrique de la machine indique ${nb(el)} kWh.<br/><br/>Assia veut comparer le COP réel de la semaine à celui de la notice. Pour l'eau, 1 m³ qui se refroidit de 1 °C cède 1,163 kWh.<br/><br/><strong>Quel est le COP moyen mesuré, arrondi au centième ?</strong>`,
          answer: cop, tolerance: 0.03, unit: '',
          pieges: [v * dt / el, el / eu],
          hint: 'Calcule d\'abord la chaleur fournie à l\'eau pendant la semaine, en kWh. Le COP compare cette chaleur à l\'électricité consommée.',
          solution: [
            `Chaleur fournie à l'eau :$$\\begin{aligned} E_{\\text{utile}} &= 1{,}163 \\times V \\times \\Delta\\theta \\\\[4pt] E_{\\text{utile}} &= 1{,}163 \\times ${v} \\times ${dt} \\\\[4pt] E_{\\text{utile}} &= ${eu}\\ \\text{kWh} \\end{aligned}$$`,
            `COP moyen :$$\\text{COP} = \\dfrac{${eu}}{${el}} = ${fr(cop, 2)}$$`
          ]
        };
      }
    },
    {
      titre: 'Arrêter un ventilateur la nuit',
      source: null,
      generate() {
        const lieu = pick([
          { t: 'd\'un lycée', p: [30, 75], h: [2200, 2800] },
          { t: 'd\'un magasin', p: [20, 45], h: [3400, 4000] },
          { t: 'd\'un immeuble de bureaux', p: [40, 90], h: [2800, 3300] }
        ]);
        const p = rand(lieu.p[0], lieu.p[1]) / 10;
        const h = 100 * rand(lieu.h[0] / 100, lieu.h[1] / 100);
        const prix = pick([0.18, 0.2, 0.22]);
        const hs = 8760 - h;
        const g = Math.round(p * hs * prix);
        const inv = 50 * Math.round(g * randFloat(1.3, 4.2, 2) / 50);
        const tr = parseFloat((inv / g).toFixed(1));
        return {
          statement: `Le relevé électrique ${lieu.t} montre qu'un ventilateur de CTA tourne sans arrêt, soit 8 760 h par an, avec une puissance absorbée de ${nb(p, 1)} kW. Le bâtiment n'est occupé que ${nb(h)} h par an.<br/><br/>L'automaticien propose un pilotage qui arrête le ventilateur hors occupation, pour ${nb(inv)} €. L'électricité est payée ${nb(prix, 2)} €/kWh. On ne compte que l'économie d'électricité.<br/><br/><strong>Quel est le temps de retour brut, en années, arrondi au dixième ?</strong>`,
          answer: tr, tolerance: 0.08, unit: 'ans',
          pieges: [inv / (p * h * prix), inv / (p * 8760 * prix), g / inv].filter(x => Math.abs(x - tr) > 0.1),
          hint: 'Cherche d\'abord le nombre d\'heures supprimées chaque année. L\'économie vaut puissance × heures supprimées × prix du kilowattheure.',
          solution: [
            `Heures de marche supprimées :$$8760 - ${h} = ${hs}\\ \\text{h/an}$$`,
            `Économie annuelle :$$\\begin{aligned} G &= ${fr(p, 1)} \\times ${hs} \\times ${fr(prix, 2)} \\\\[4pt] G &= ${g}\\ \\text{€/an} \\end{aligned}$$`,
            `Temps de retour brut :$$T_r = \\dfrac{${inv}}{${g}} = ${fr(tr, 1)}\\ \\text{ans}$$`
          ]
        };
      }
    },
    {
      titre: 'Récupérer la chaleur d\'un groupe froid',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2024',
      enonce: 'Dans un musée, le groupe d\'eau glacée est équipé d\'un récupérateur de chaleur. Il fournit 75 kW pendant 18 h par jour, 90 jours par an. Cette chaleur remplace celle d\'une chaudière à gaz de rendement 0,85. Le gaz coûte 0,054 € HT par kWh.<br/><br/>L\'option coûte 97 000 € HT, sur un montant total de travaux de 1 300 000 € HT.<br/><br/><strong>1. Calcule l\'énergie récupérée en un an.<br/>2. Calcule l\'économie annuelle.<br/>3. Calcule le temps de retour brut.<br/>4. Que penser de cette option ?</strong>',
      correction: [
        '<strong>1.</strong> Énergie récupérée :$$\\begin{aligned} E &= P \\times t \\\\[4pt] E &= 75 \\times 18 \\times 90 \\\\[4pt] E &= 121\\,500\\ \\text{kWh/an} \\end{aligned}$$',
        '<strong>2.</strong> Pour fournir cette chaleur, la chaudière aurait consommé plus de gaz, à cause de son rendement :$$\\begin{aligned} G &= \\dfrac{121\\,500}{0{,}85} \\times 0{,}054 \\\\[8pt] G &= 7\\,719\\ \\text{€/an} \\end{aligned}$$',
        '<strong>3.</strong> Temps de retour brut :$$T_r = \\dfrac{97\\,000}{7\\,719} = 12{,}6\\ \\text{ans}$$',
        '<strong>4.</strong> L\'option représente environ 7,5 % du montant des travaux et elle est remboursée en un peu plus de 12 ans. C\'est long, mais acceptable si l\'installation dure davantage. Elle évite aussi de brûler du gaz. L\'argument inverse se défend : le client peut préférer une action plus vite remboursée. Une bonne réponse s\'appuie sur les chiffres.'
      ]
    },
    {
      titre: 'Le surcoût d\'une machine plus économe',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2020',
      enonce: 'Pour rafraîchir un bâtiment, le bureau d\'études a retenu un groupe réversible à 151 500 €, sur lequel il a obtenu une remise de 5 %. Un concurrent propose un modèle à 149 500 €, sans remise, qui ferait économiser 445 € d\'énergie par an.<br/><br/>Le client veut un amortissement en 10 ans au plus.<br/><br/><strong>1. Quel est le surcoût du modèle concurrent ?<br/>2. Calcule son temps de retour et conseille le client.</strong>',
      correction: [
        '<strong>1.</strong> Prix du premier modèle après remise, puis surcoût du concurrent :$$\\begin{aligned} 151\\,500 \\times 0{,}95 &= 143\\,925\\ \\text{€} \\\\[4pt] 149\\,500 - 143\\,925 &= 5\\,575\\ \\text{€} \\end{aligned}$$Sans la remise, le concurrent aurait été le moins cher : il faut toujours comparer les prix réellement payés.',
        '<strong>2.</strong> Temps de retour du surcoût :$$T_r = \\dfrac{5\\,575}{445} = 12{,}5\\ \\text{ans}$$Ce temps dépasse la limite de 10 ans. Sur ce critère, on conseille le modèle du bureau d\'études.'
      ]
    },
    {
      titre: 'Trouver la cause avant de changer la pompe',
      type: 'libre',
      source: null,
      enonce: 'Dans une maison de retraite, l\'aile nord a froid. L\'exploitant veut remplacer la pompe du circuit. Tu relèves ces valeurs sur ce circuit, en fonctionnement stable :<br/><br/><table><tr><th>Grandeur</th><th>Mise en service</th><th>Aujourd\'hui</th></tr><tr><td>Débit (m³/h)</td><td>4,2</td><td>2,3</td></tr><tr><td>Départ (°C)</td><td>60</td><td>60</td></tr><tr><td>Retour (°C)</td><td>50</td><td>45</td></tr><tr><td>Perte de charge du filtre (kPa)</td><td>5</td><td>32</td></tr></table><br/>Les deux relevés ont été faits par la même température extérieure.<br/><br/><strong>1. Calcule la puissance fournie dans les deux cas.<br/>2. Quelle est la cause la plus probable ?<br/>3. Que proposes-tu, et comment vérifier ?</strong>',
      correction: [
        '<strong>1.</strong> Puissance à la mise en service, puis aujourd\'hui :$$\\begin{aligned} P_1 &= 1{,}163 \\times 4{,}2 \\times 10 \\\\[4pt] P_1 &= 48{,}8\\ \\text{kW} \\\\[8pt] P_2 &= 1{,}163 \\times 2{,}3 \\times 15 \\\\[4pt] P_2 &= 40{,}1\\ \\text{kW} \\end{aligned}$$La puissance a baissé d\'environ 18 %.',
        '<strong>2.</strong> Le débit a chuté, et la perte de charge du filtre a été multipliée par plus de 6 alors que le débit est plus faible. Le filtre est encrassé. L\'eau, plus lente, se refroidit davantage dans les radiateurs : le retour est plus froid.',
        '<strong>3.</strong> Nettoyer le filtre, puis mesurer de nouveau le débit, les températures et la perte de charge. Si le débit revient à 4,2 m³/h, la pompe est bonne. Il faut aussi chercher l\'origine des boues et prévoir un contrôle régulier du filtre.'
      ]
    }
  ],

  probleme: {
    context: 'Un immeuble de bureaux a consommé plus de chaleur que prévu. L\'étude donne une puissance de chauffage de 240 kW par −7 °C. Elle diminue de façon régulière et s\'annule à 17 °C.<br/><br/>Par 5 °C, en journée, tu mesures sur le départ général un débit de 9,0 m³/h, 62 °C au départ et 47 °C au retour. La nuit, par la même température extérieure, la puissance reste presque identique, alors qu\'un ralenti est prévu. Tu découvres que la CTA, qui apporte 3 000 m³/h d\'air neuf, tourne jour et nuit. Son ventilateur absorbe 4,0 kW.<br/><br/>On prend 0,34 Wh/(m³·K) pour l\'air, 0,10 €/kWh pour la chaleur et 0,20 €/kWh pour l\'électricité.',
    tasks: [
      'Calculer la puissance de chauffage attendue par 5 °C.',
      'Calculer la puissance mesurée, puis l\'écart relatif.',
      'Calculer la puissance nécessaire pour chauffer l\'air neuf de 5 °C à 20 °C. Explique-t-elle tout l\'écart ?',
      'On programme l\'arrêt de la CTA 12 h par nuit pendant les 200 jours de chauffage, avec une température extérieure moyenne de 7 °C la nuit. Calculer l\'économie annuelle en euros.',
      'La programmation coûte 1 800 €. Calculer le temps de retour, puis proposer la suite du diagnostic.'
    ],
    solutions: [
      'La puissance passe de 240 kW à 0 entre −7 °C et 17 °C, soit sur 24 °C. Elle varie donc de 10 kW par degré :$$\\begin{aligned} P_{\\text{att}} &= \\dfrac{240}{17 - (-7)} \\times (17 - 5) \\\\[8pt] P_{\\text{att}} &= 10 \\times 12 = 120\\ \\text{kW} \\end{aligned}$$',
      'Puissance mesurée :$$\\begin{aligned} P_{\\text{mes}} &= 1{,}163 \\times 9{,}0 \\times (62 - 47) \\\\[4pt] P_{\\text{mes}} &= 157\\ \\text{kW} \\end{aligned}$$Écart relatif :$$e = \\dfrac{157 - 120}{120} \\times 100 = 31\\ \\%$$',
      'Puissance pour l\'air neuf :$$\\begin{aligned} P &= 0{,}34 \\times 3000 \\times (20 - 5) \\\\[4pt] P &= 15\\,300\\ \\text{W} = 15{,}3\\ \\text{kW} \\end{aligned}$$L\'écart mesuré est de 37 kW. Même si l\'étude avait oublié tout l\'air neuf, il resterait environ 22 kW à expliquer. En journée, il y a donc une autre cause.',
      'Puissance moyenne économisée la nuit sur le chauffage de l\'air :$$\\begin{aligned} P &= 0{,}34 \\times 3000 \\times (20 - 7) \\\\[4pt] P &= 13\\,260\\ \\text{W} = 13{,}26\\ \\text{kW} \\end{aligned}$$Durée d\'arrêt : $12 \\times 200 = 2400$ h par an.$$\\begin{aligned} E_{\\text{chaleur}} &= 13{,}26 \\times 2400 = 31\\,824\\ \\text{kWh} \\\\[4pt] E_{\\text{élec}} &= 4{,}0 \\times 2400 = 9\\,600\\ \\text{kWh} \\end{aligned}$$Économie annuelle :$$\\begin{aligned} G &= 31\\,824 \\times 0{,}10 + 9\\,600 \\times 0{,}20 \\\\[4pt] G &= 5\\,102\\ \\text{€/an} \\end{aligned}$$',
      'Temps de retour :$$T_r = \\dfrac{1800}{5102} = 0{,}35\\ \\text{an}$$Environ quatre mois : l\'action est à faire tout de suite.<br/><br/>Pour la suite : vérifier l\'horloge et la programmation du ralenti de nuit, contrôler les températures intérieures et la consigne, mesurer le débit réel d\'air neuf, chercher une vanne qui reste ouverte. Après chaque action, refaire le relevé par une température extérieure connue et le comparer à la droite attendue.'
    ],
    finalAnswer: 'Le bâtiment demande 157 kW au lieu de 120 kW, soit 31 % de trop. Arrêter la CTA la nuit fait économiser environ 5 100 € par an pour 1 800 €. Le ralenti de nuit et l\'écart de jour restent à traiter.'
  }
});
