/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-b5-12-systemes-frigorifiques-avances.js
   Génie climatique : multi-températures, deux étages, cascade, régime noyé
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-b5-12-systemes-frigorifiques-avances',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: 'Systèmes frigorifiques avancés',
  subtitle: 'Plusieurs températures, deux étages, cascade et régime noyé',
  keywords: ['Taux de compression', 'Multi-températures', 'Compression à deux étages', 'Système en cascade', 'Régime noyé', 'Froid industriel'],

  cours: {
    intro: 'Un entrepôt garde des surgelés à −25 °C et surgèle du poisson à −40 °C. Avec un seul compresseur, il faudrait passer d\'une pression très basse à une pression près de vingt fois plus grande.<br/><br/>La machine chaufferait trop et consommerait beaucoup. Pour ces besoins, on partage le travail entre plusieurs compresseurs, ou entre plusieurs circuits.',
    principe: 'Le <strong>taux de compression</strong> compare la pression de refoulement à la pression d\'aspiration. Plus l\'écart de température entre le froid et l\'extérieur est grand, plus ce taux augmente. Le gaz sort alors très chaud et le compresseur en aspire moins.<br/><br/><strong>Deux étages.</strong> Un même fluide est comprimé en deux fois. Entre les deux compresseurs, on refroidit le gaz. Chaque étage garde un taux raisonnable.<br/><br/><strong>La cascade.</strong> Deux circuits séparés, avec deux fluides différents. Le condenseur du circuit basse température est refroidi par l\'évaporateur du circuit haute température. Chaque fluide travaille dans les températures qui lui conviennent.<br/><br/><strong>Plusieurs températures.</strong> Un seul groupe alimente des évaporateurs à des températures différentes. Un régulateur maintient une pression plus haute dans l\'évaporateur le moins froid. Le compresseur, lui, aspire toujours à la pression du plus froid.<br/><br/><strong>Le régime noyé.</strong> L\'évaporateur reçoit plus de liquide qu\'il ne peut en évaporer. Sa surface reste mouillée partout, donc il échange mieux. Une bouteille sépare ensuite le liquide du gaz, qui seul va au compresseur.',
    diagram: {
      title: 'Deux circuits en cascade',
      svg: `
        <svg viewBox="0 0 360 412" role="img" aria-labelledby="ca-t ca-d">
          <title id="ca-t">Système frigorifique en cascade</title>
          <desc id="ca-d">Deux circuits l'un au-dessus de l'autre. Le circuit du haut a son compresseur, son condenseur refroidi par l'air extérieur et son détendeur. Son évaporateur est accolé au condenseur du circuit du bas : c'est l'échangeur de cascade. Le circuit du bas a son propre compresseur, son détendeur et son évaporateur, dans la chambre à basse température.</desc>
          <path class="chaud" d="M40 86V48H145M215 48H320V93"/>
          <path class="froid" d="M320 111V184H215M145 184H40V114"/>
          <path class="chaud" d="M40 246V210H145M215 210H320V253"/>
          <path class="froid" d="M320 271V346H215M145 346H40V274"/>
          <rect class="trait" x="145" y="35" width="70" height="26"/><path class="trait" d="M145 48L153 48L162 41L171 55L180 41L189 55L198 41L207 48L215 48"/><rect class="trait" x="145" y="171" width="70" height="26"/><path class="trait" d="M145 184L153 184L162 177L171 191L180 177L189 191L198 177L207 184L215 184"/><rect class="trait" x="145" y="197" width="70" height="26"/><path class="trait" d="M145 210L153 210L162 203L171 217L180 203L189 217L198 203L207 210L215 210"/><rect class="trait" x="145" y="333" width="70" height="26"/><path class="trait" d="M145 346L153 346L162 339L171 353L180 339L189 353L198 339L207 346L215 346"/>
          <circle class="trait" cx="40" cy="100" r="14"/><path class="trait" d="M32 111.5L34.1 87.3M48 111.5L45.9 87.3"/><circle class="trait" cx="40" cy="260" r="14"/><path class="trait" d="M32 271.5L34.1 247.3M48 271.5L45.9 247.3"/><path class="trait" d="M326 93L314 111L326 111L314 93Z"/><path class="trait" d="M326 253L314 271L326 271L314 253Z"/>
          <path class="chaud" d="M93 43.5L100 48L93 52.5"/><path class="chaud" d="M255 43.5L262 48L255 52.5"/><path class="froid" d="M269 188.5L262 184L269 179.5"/><path class="froid" d="M97 188.5L90 184L97 179.5"/>
          <path class="chaud" d="M93 205.5L100 210L93 214.5"/><path class="chaud" d="M255 205.5L262 210L255 214.5"/><path class="froid" d="M269 350.5L262 346L269 341.5"/><path class="froid" d="M97 350.5L90 346L97 341.5"/>
          <text class="texte" x="180" y="22" font-size="13" text-anchor="middle">Condenseur (air extérieur)</text>
          <text class="texte" x="62" y="104" font-size="13">Compresseur 1</text><text class="texte" x="300" y="104" font-size="13" text-anchor="end">Détendeur 1</text>
          <text class="accent" x="180" y="130" font-size="13" text-anchor="middle">Circuit haute température</text>
          <text class="texte" x="180" y="162" font-size="13" text-anchor="middle">Échangeur de cascade</text>
          <text class="texte" x="62" y="264" font-size="13">Compresseur 2</text><text class="texte" x="300" y="264" font-size="13" text-anchor="end">Détendeur 2</text>
          <text class="accent" x="180" y="292" font-size="13" text-anchor="middle">Circuit basse température</text>
          <text class="texte" x="180" y="324" font-size="13" text-anchor="middle">Évaporateur</text>
          <text class="texte" x="180" y="384" font-size="13" text-anchor="middle">Chambre à basse température</text>
        </svg>`,
      caption: 'Les deux fluides ne se mélangent jamais. Seule la chaleur passe d\'un circuit à l\'autre.'
    },
    definitions: [
      { term: 'Taux de compression', def: 'Rapport entre la pression de refoulement et la pression d\'aspiration, toutes deux en pressions absolues. Il n\'a pas d\'unité.' },
      { term: 'Pression absolue', def: 'Pression comptée à partir du vide. Un manomètre indique la pression relative : il faut lui ajouter la pression atmosphérique, environ 1 bar.' },
      { term: 'Compression à deux étages', def: 'Compression d\'un même fluide en deux fois, avec un refroidissement du gaz entre les deux compresseurs.' },
      { term: 'Pression intermédiaire', def: 'Pression entre les deux étages. On la choisit pour que les deux taux de compression soient proches.' },
      { term: 'Système en cascade', def: 'Deux circuits frigorifiques indépendants, reliés par un échangeur. L\'évaporateur de l\'un refroidit le condenseur de l\'autre.' },
      { term: 'Régulateur de pression d\'évaporation', def: 'Vanne placée à la sortie de l\'évaporateur le moins froid. Elle y maintient une pression plus haute que celle de l\'aspiration commune.' },
      { term: 'Régime noyé', def: 'Alimentation de l\'évaporateur avec un excès de liquide. Une bouteille séparatrice, souvent avec une pompe, fait recirculer le liquide non évaporé.' }
    ],
    formulas: [
      { tex: '\\tau = \\dfrac{p_k}{p_0}', legende: '$\\tau$ : taux de compression (sans unité)<br/>$p_k$ : pression absolue de condensation (bar)<br/>$p_0$ : pression absolue d\'évaporation (bar)' },
      { tex: 'p_i = \\sqrt{p_0 \\times p_k}', legende: '$p_i$ : pression intermédiaire absolue qui donne le même taux aux deux étages (bar)<br/>Le taux total est alors le produit des deux taux.' },
      { tex: 'P_{\\text{casc}} = P_0 + P_{\\text{c,BT}}', legende: '$P_{\\text{casc}}$ : puissance à prendre par le circuit haute température (kW)<br/>$P_0$ : puissance frigorifique utile (kW)<br/>$P_{\\text{c,BT}}$ : puissance du compresseur basse température (kW)' }
    ],
    method: {
      title: 'Choisir l\'architecture d\'une installation',
      steps: [
        'Lister les températures demandées et la température de condensation.',
        'Lire les pressions et les convertir en pressions absolues.',
        'Calculer le taux de compression d\'une machine à un seul étage.',
        'Comparer ce taux à la limite donnée par le constructeur du compresseur.',
        'Si la limite est dépassée, partager le travail : deux étages avec le même fluide, ou une cascade avec deux fluides.',
        'Vérifier le taux de chaque compresseur, puis faire le bilan des puissances.'
      ]
    },
    example: {
      statement: 'Un tunnel de surgélation à l\'ammoniac évapore à −40 °C, sous 0,72 bar absolu. La condensation se fait à 35 °C, sous 13,5 bar absolus. Le constructeur limite le taux de compression de ses compresseurs à 8.<br/><br/>Un seul étage suffit-il ? Si on en prend deux, quelle pression intermédiaire choisir ?',
      steps: [
        'Taux avec un seul étage :$$\\tau = \\dfrac{13{,}5}{0{,}72} = 18{,}8$$C\'est bien plus que la limite de 8.',
        'Pression intermédiaire :$$\\begin{aligned} p_i &= \\sqrt{p_0 \\times p_k} \\\\[8pt] p_i &= \\sqrt{0{,}72 \\times 13{,}5} \\\\[8pt] p_i &= 3{,}12\\ \\text{bar} \\end{aligned}$$',
        'Taux de chaque étage :$$\\begin{aligned} \\tau_1 &= \\dfrac{3{,}12}{0{,}72} = 4{,}3 \\\\[8pt] \\tau_2 &= \\dfrac{13{,}5}{3{,}12} = 4{,}3 \\end{aligned}$$'
      ],
      answer: 'Un seul étage ne convient pas. Avec deux étages et une pression intermédiaire de 3,12 bar absolus, chaque compresseur travaille avec un taux de 4,3, sous la limite de 8.'
    },
    piege: '<strong>Calculer un taux de compression avec les pressions du manomètre.</strong> Le manomètre indique des pressions relatives. Avec 1 bar et 11 bar relatifs, le rapport direct donne 11. Le vrai taux est 12 divisé par 2, soit 6.<br/><br/><strong>Multiplier les taux d\'une cascade</strong> n\'a pas non plus de sens : les deux fluides sont différents et leurs pressions sont sans rapport. Ce produit ne vaut que pour un même fluide comprimé en deux étages.',
    recap: [
      'Le taux de compression se calcule avec des pressions absolues.',
      'Deux étages : un seul fluide, une pression intermédiaire, et le taux total est le produit des deux taux.',
      'Cascade : deux circuits et deux fluides, reliés par un échangeur ; on étudie chaque taux séparément.',
      'Avec plusieurs températures et un seul groupe, le compresseur aspire à la pression du plus froid.',
      'En régime noyé, un excès de liquide améliore l\'échange, et une bouteille protège le compresseur.'
    ]
  },

  quiz: [
    {
      q: 'Les manomètres d\'un groupe indiquent 1,5 bar et 14 bar relatifs. La pression atmosphérique vaut 1 bar. Quel est le taux de compression ?',
      options: ['9,3', '12,5', '6', '5,6'],
      answer: 2,
      correction: 'On passe en pressions absolues avant de diviser :$$\\tau = \\dfrac{14 + 1}{1{,}5 + 1} = 6$$Le rapport des valeurs lues donne 9,3, ce qui est trop élevé.'
    },
    {
      q: 'Qu\'est-ce qui distingue une cascade d\'une compression à deux étages ?',
      options: [
        'La cascade a deux circuits séparés et souvent deux fluides',
        'La cascade a un seul circuit et un seul compresseur',
        'La cascade a deux compresseurs montés en parallèle',
        'La cascade a deux évaporateurs et un seul condenseur'
      ],
      answer: 0,
      correction: 'Dans une cascade, les fluides ne se mélangent pas : ils échangent leur chaleur à travers un échangeur. Avec deux étages, c\'est le même fluide qui traverse les deux compresseurs l\'un après l\'autre.'
    },
    {
      q: 'Une chambre à 2 °C et une chambre à −20 °C sont alimentées par un seul compresseur. Où place-t-on le régulateur de pression d\'évaporation ?',
      options: [
        'À l\'entrée de l\'évaporateur de la chambre à −20 °C',
        'À la sortie de l\'évaporateur de la chambre à −20 °C',
        'Au refoulement, juste avant le condenseur commun',
        'À la sortie de l\'évaporateur de la chambre à 2 °C'
      ],
      answer: 3,
      correction: 'C\'est la chambre la moins froide qui a besoin d\'une pression plus haute que celle de l\'aspiration. L\'évaporateur de la chambre à −20 °C travaille directement à la pression du compresseur.'
    },
    {
      q: 'Dans cette même installation, quel est l\'inconvénient d\'un seul compresseur pour les deux chambres ?',
      options: [
        'La chambre à 2 °C ne peut plus être dégivrée',
        'Tout le gaz est aspiré à la pression la plus basse',
        'Les deux chambres finissent à la même température',
        'Le fluide de la chambre à 2 °C reste liquide'
      ],
      answer: 1,
      correction: 'Le gaz de la chambre à 2 °C est détendu jusqu\'à la basse pression commune, puis comprimé avec un taux élevé. On consomme plus que nécessaire pour cette chambre. Deux groupes séparés seraient plus économes, mais plus chers.'
    },
    {
      q: 'Un cycle à deux étages travaille entre 1 bar et 16 bar absolus. Quelle pression intermédiaire donne le même taux aux deux étages ?',
      options: ['4 bar', '7,5 bar', '8 bar', '8,5 bar'],
      answer: 0,
      correction: 'La pression intermédiaire est la racine carrée du produit :$$p_i = \\sqrt{1 \\times 16} = 4\\ \\text{bar}$$Chaque étage a alors un taux de 4. La moyenne, 8,5 bar, donnerait des taux de 8,5 et de 1,9.'
    },
    {
      q: 'Dans une cascade, l\'évaporateur du circuit basse température prend 30 kW et son compresseur absorbe 8 kW. Quelle puissance le circuit haute température doit-il évacuer ?',
      options: ['22 kW', '30 kW', '38 kW', '240 kW'],
      answer: 2,
      correction: 'Le condenseur basse température rejette la chaleur prise au froid et l\'énergie de son compresseur :$$30 + 8 = 38\\ \\text{kW}$$L\'évaporateur haute température doit donc absorber 38 kW.'
    },
    {
      q: 'Pourquoi un taux de compression très élevé pose-t-il problème ?',
      options: [
        'Le gaz sort trop froid et le condenseur givre',
        'Le gaz sort trop chaud et le débit aspiré baisse',
        'Le liquide revient plus vite vers l\'évaporateur',
        'La pression d\'évaporation remonte sans contrôle'
      ],
      answer: 1,
      correction: 'Une forte compression chauffe beaucoup le gaz et peut dégrader l\'huile. De plus, le gaz resté dans le cylindre se détend et prend la place du gaz neuf : le débit aspiré diminue.'
    },
    {
      q: 'Dans un évaporateur en régime noyé, à quoi sert la bouteille séparatrice ?',
      options: [
        'À stocker l\'huile usée jusqu\'à la vidange',
        'À augmenter la surchauffe du gaz aspiré',
        'À mélanger les deux fluides de la cascade',
        'À n\'envoyer que du gaz vers le compresseur'
      ],
      answer: 3,
      correction: 'Le mélange qui sort de l\'évaporateur contient encore du liquide. La bouteille le sépare : le liquide retourne à l\'évaporateur et le gaz part au compresseur, qui ne supporte pas les coups de liquide.'
    }
  ],

  exercices: [
    {
      titre: 'Taux de compression au manomètre',
      source: null,
      generate() {
        const cas = pick([
          { t: 'la chambre froide d\'un fleuriste', b: [1.6, 2.4], h: [8, 11] },
          { t: 'un meuble de surgelés au R134a', b: [0.1, 0.5], h: [8.5, 11] },
          { t: 'une pompe à chaleur au R410A', b: [6, 9], h: [24, 32] }
        ]);
        const b = randFloat(cas.b[0], cas.b[1], 1), h = randFloat(cas.h[0], cas.h[1], 1);
        const r = parseFloat(((h + 1) / (b + 1)).toFixed(1));
        return {
          statement: `Pendant une visite d'entretien, Inès branche ses manomètres sur ${cas.t}. Elle lit ${nb(b, 1)} bar à l'aspiration et ${nb(h, 1)} bar au refoulement. Ces manomètres affichent des pressions relatives. La pression atmosphérique est de 1 bar.<br/><br/>Elle veut comparer le taux de compression à la limite indiquée par le constructeur.<br/><br/><strong>Quel est le taux de compression, arrondi au dixième ?</strong>`,
          answer: r, tolerance: 0.1, unit: '',
          pieges: [h / b, h - b, (h + 1) / b].filter(p => Math.abs(p - r) > 0.15),
          hint: 'Le taux de compression compare des pressions comptées à partir du vide. Que faut-il ajouter aux valeurs lues ?',
          solution: [
            `Pressions absolues :$$\\begin{aligned} p_0 &= ${fr(b, 1)} + 1 = ${fr(b + 1, 1)}\\ \\text{bar} \\\\[8pt] p_k &= ${fr(h, 1)} + 1 = ${fr(h + 1, 1)}\\ \\text{bar} \\end{aligned}$$`,
            `Taux de compression :$$\\tau = \\dfrac{p_k}{p_0} = \\dfrac{${fr(h + 1, 1)}}{${fr(b + 1, 1)}} = ${fr(r, 1)}$$`
          ]
        };
      }
    },
    {
      titre: 'Pression intermédiaire de deux étages',
      source: null,
      generate() {
        const cas = pick([
          { t: 'un tunnel de surgélation de légumes à l\'ammoniac', b: [0.7, 1.2], h: [11, 15] },
          { t: 'l\'entrepôt d\'un glacier au propane (R290)', b: [1.3, 2], h: [12, 16] },
          { t: 'un bateau de pêche équipé d\'un congélateur à l\'ammoniac', b: [0.6, 0.9], h: [10, 13] }
        ]);
        const b = randFloat(cas.b[0], cas.b[1], 2), h = randFloat(cas.h[0], cas.h[1], 1);
        const p = parseFloat(Math.sqrt(b * h).toFixed(2));
        return {
          statement: `Un bureau d'études conçoit ${cas.t}. Le fluide s'évapore sous ${nb(b, 2)} bar et se condense sous ${nb(h, 1)} bar. Ce sont des pressions absolues.<br/><br/>Un seul compresseur aurait un taux trop élevé. L'étude retient deux étages de compression, avec le même taux pour les deux compresseurs.<br/><br/><strong>Quelle pression absolue faut-il entre les deux étages, en bar, arrondie au centième ?</strong>`,
          answer: p, tolerance: Math.max(0.02, 0.005 * p), unit: 'bar',
          pieges: [(b + h) / 2, h / 2, h / b],
          hint: 'Écris que le taux du premier étage est égal au taux du second. La pression cherchée apparaît dans les deux rapports.',
          solution: [
            'Les deux taux sont égaux :$$\\dfrac{p_i}{p_0} = \\dfrac{p_k}{p_i} \\quad \\text{donc} \\quad p_i^2 = p_0 \\times p_k$$',
            `Pression intermédiaire :$$p_i = \\sqrt{${fr(b, 2)} \\times ${fr(h, 1)}} = ${fr(p, 2)}\\ \\text{bar}$$`,
            `Vérification : chaque étage a un taux d'environ ${nb(h / p, 1)}, au lieu de ${nb(h / b, 1)} pour un seul compresseur.`
          ]
        };
      }
    },
    {
      titre: 'Puissance électrique d\'une cascade',
      source: null,
      generate() {
        const cas = pick([
          { t: 'un laboratoire pharmaceutique conserve des vaccins à −70 °C', p: [6, 18], e1: [1.8, 2.4], e2: [2.0, 2.6] },
          { t: 'une usine surgèle des fruits rouges à −35 °C', p: [80, 160], e1: [3.6, 4.6], e2: [2.4, 3.2] },
          { t: 'un supermarché alimente ses meubles de surgelés à −25 °C', p: [15, 40], e1: [4, 5], e2: [2.6, 3.4] }
        ]);
        const p = rand(cas.p[0], cas.p[1]), e1 = randFloat(cas.e1[0], cas.e1[1], 1), e2 = randFloat(cas.e2[0], cas.e2[1], 1);
        const c1 = parseFloat((p / e1).toFixed(2)), k = parseFloat((p + c1).toFixed(2)), c2 = parseFloat((k / e2).toFixed(2));
        const r = parseFloat((c1 + c2).toFixed(1));
        return {
          statement: `Avec un système en cascade, ${cas.t}. Le circuit basse température fournit ${p} kW de froid. Son efficacité, c'est-à-dire le froid produit divisé par la puissance absorbée, vaut ${nb(e1, 1)}.<br/><br/>Le circuit haute température refroidit le condenseur du premier. Son efficacité vaut ${nb(e2, 1)}. L'exploitant veut connaître l'abonnement électrique à prévoir pour les deux compresseurs.<br/><br/><strong>Quelle puissance électrique totale absorbent-ils, en kW, arrondie au dixième ?</strong>`,
          answer: r, tolerance: Math.max(0.1, 0.01 * r), unit: 'kW',
          pieges: [p / e1 + p / e2, p / (e1 + e2), p / (e1 * e2)],
          hint: 'Le deuxième circuit doit évacuer le froid produit, mais aussi l\'énergie du premier compresseur.',
          solution: [
            `Compresseur basse température :$$P_{\\text{c,BT}} = \\dfrac{${p}}{${fr(e1, 1)}} = ${fr(c1, 2)}\\ \\text{kW}$$`,
            `Puissance à l'échangeur de cascade :$$P_{\\text{casc}} = ${p} + ${fr(c1, 2)} = ${fr(k, 2)}\\ \\text{kW}$$`,
            `Compresseur haute température :$$P_{\\text{c,HT}} = \\dfrac{${fr(k, 2)}}{${fr(e2, 1)}} = ${fr(c2, 2)}\\ \\text{kW}$$`,
            `Total :$$${fr(c1, 2)} + ${fr(c2, 2)} = ${fr(r, 1)}\\ \\text{kW}$$`
          ]
        };
      }
    },
    {
      titre: 'Taux de compression d\'une pompe à chaleur',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2018',
      enonce: 'Le compresseur d\'une pompe à chaleur au R410A aspire le gaz sous 8,3 bar et le refoule sous 30,6 bar. Ce sont des pressions absolues lues sur le diagramme du fluide.<br/><br/>Le constructeur demande de ne pas dépasser un taux de compression de 6.<br/><br/><strong>1. Calcule le taux de compression. Un seul étage convient-il ?<br/>2. En hiver, la pression d\'aspiration descend à 4,8 bar et celle de refoulement ne change pas. Que devient le taux ?<br/>3. Que peut proposer un constructeur pour les régions très froides ?</strong>',
      correction: [
        '<strong>1.</strong> Taux de compression :$$\\tau = \\dfrac{30{,}6}{8{,}3} = 3{,}7$$Il est sous la limite de 6 : un seul étage convient.',
        '<strong>2.</strong> En hiver :$$\\tau = \\dfrac{30{,}6}{4{,}8} = 6{,}4$$La limite est dépassée. Le gaz refoulé est plus chaud, et la pompe à chaleur perd de la puissance au moment où le besoin est le plus grand.',
        '<strong>3.</strong> Il peut proposer une compression à deux étages, ou un compresseur dans lequel on injecte du fluide à une pression intermédiaire pour refroidir le gaz. On peut aussi baisser la température de l\'eau de chauffage : la pression de refoulement diminue.'
      ]
    },
    {
      titre: 'Deux chambres, un seul groupe',
      type: 'libre',
      source: null,
      enonce: 'Le groupe d\'un restaurant alimente deux chambres au R134a. La première est à 2 °C : son évaporateur doit travailler à −8 °C, sous 2,2 bar. La seconde est à −15 °C : son évaporateur travaille à −25 °C, sous 1,1 bar. La condensation se fait sous 10,2 bar. Toutes les pressions sont absolues et on néglige les pertes de charge.<br/><br/><strong>1. Quel est le rôle de la vanne V sur le schéma ? Quelle chute de pression crée-t-elle ?<br/>2. Calcule le taux de compression du compresseur.<br/>3. Quel serait le taux d\'un compresseur réservé à la chambre à 2 °C ? Conclus.<br/>4. À l\'arrêt, le fluide pourrait aller de l\'évaporateur 1 vers l\'évaporateur 2. Quel organe l\'en empêche ?</strong>',
      figure: {
        svg: `
          <svg viewBox="0 0 360 262" role="img" aria-labelledby="ca-f1t ca-f1d">
            <title id="ca-f1t">Deux évaporateurs reliés à un seul compresseur</title>
            <desc id="ca-f1d">Le liquide arrive par la gauche et se partage entre deux branches. Chaque branche a un détendeur et un évaporateur. La branche du haut, pour la chambre à 2 degrés, a en plus une vanne V après l'évaporateur. Les deux branches rejoignent la même tuyauterie d'aspiration, qui va au compresseur.</desc>
            <path class="chaud" d="M12 206H34V66H53M34 160H53M34 206V160"/>
            <path class="froid" d="M71 66H109M179 66H227M245 66H296V160M71 160H109M179 160H296V206"/>
            <path class="trait" d="M53 60L71 72L71 60L53 72Z"/><path class="trait" d="M53 154L71 166L71 154L53 166Z"/><path class="trait" d="M227 60L245 72L245 60L227 72Z"/>
            <rect class="trait" x="109" y="53" width="70" height="26"/><path class="trait" d="M109 66L117 66L126 59L135 73L144 59L153 73L162 59L171 66L179 66"/><rect class="trait" x="109" y="147" width="70" height="26"/><path class="trait" d="M109 160L117 160L126 153L135 167L144 153L153 167L162 153L171 160L179 160"/><circle class="trait" cx="296" cy="220" r="14"/><path class="trait" d="M304 208.5L301.9 232.7M288 208.5L290.1 232.7"/>
            <path class="chaud" d="M23 201.5L30 206L23 210.5"/><path class="froid" d="M203 61.5L210 66L203 70.5"/><path class="froid" d="M233 155.5L240 160L233 164.5"/><path class="froid" d="M300.5 111L296 118L291.5 111"/>
            <text class="texte" x="144" y="26" font-size="13" text-anchor="middle">Chambre à 2 °C</text><text class="texte-doux" x="144" y="43" font-size="13" text-anchor="middle">Évaporateur 1</text>
            <text class="texte" x="144" y="120" font-size="13" text-anchor="middle">Chambre à −15 °C</text><text class="texte-doux" x="144" y="137" font-size="13" text-anchor="middle">Évaporateur 2</text>
            <text class="texte" x="236" y="48" font-size="13" text-anchor="middle">V</text>
            <text class="texte" x="12" y="228" font-size="13">Liquide</text><text class="texte" x="274" y="225" font-size="13" text-anchor="end">Compresseur</text>
            <text class="texte-doux" x="62" y="92" font-size="13" text-anchor="middle">Dét. 1</text><text class="texte-doux" x="62" y="186" font-size="13" text-anchor="middle">Dét. 2</text>
          </svg>`,
        caption: 'Le condenseur n\'est pas représenté. Dét. : détendeur.'
      },
      correction: [
        '<strong>1.</strong> La vanne V est un régulateur de pression d\'évaporation. Elle garde 2,2 bar dans l\'évaporateur 1, alors que l\'aspiration commune est à 1,1 bar. Sans elle, l\'évaporateur 1 descendrait à −25 °C, givrerait et dessécherait les produits.<br/><br/>Chute de pression :$$2{,}2 - 1{,}1 = 1{,}1\\ \\text{bar}$$',
        '<strong>2.</strong> Le compresseur aspire à la pression la plus basse :$$\\tau = \\dfrac{10{,}2}{1{,}1} = 9{,}3$$',
        '<strong>3.</strong> Pour la chambre à 2 °C seule :$$\\tau = \\dfrac{10{,}2}{2{,}2} = 4{,}6$$C\'est moitié moins. Avec le groupe commun, tout le gaz est comprimé avec un taux de 9,3, même celui de la chambre à 2 °C. L\'installation coûte moins cher à l\'achat, mais consomme plus.',
        '<strong>4.</strong> Un clapet anti-retour, placé à la sortie de l\'évaporateur 2, le plus froid. Il empêche le gaz de l\'évaporateur 1 d\'aller s\'y condenser.'
      ]
    },
    {
      titre: 'Une architecture pour chaque besoin',
      type: 'libre',
      source: null,
      enonce: 'Trois clients consultent un bureau d\'études.<br/><br/>Client A : la chambre froide d\'un traiteur, à 3 °C. Taux de compression calculé avec un seul étage : 4,5.<br/><br/>Client B : un congélateur de laboratoire à −80 °C. À cette température, le fluide prévu pour la condensation à 35 °C aurait une pression d\'évaporation bien plus basse que la pression atmosphérique.<br/><br/>Client C : une patinoire à l\'ammoniac. L\'évaporateur est un long réseau de tubes sous la glace, et la température doit être la même partout.<br/><br/><strong>Propose une architecture pour chaque client, parmi un seul étage, une cascade et un régime noyé. Justifie chaque choix.</strong>',
      correction: [
        '<strong>Client A : un seul étage.</strong> Un taux de 4,5 est courant. Une installation plus complexe coûterait plus cher sans gain réel.',
        '<strong>Client B : une cascade.</strong> Un seul fluide ne convient pas à un si grand écart de température. Avec une pression d\'évaporation sous la pression atmosphérique, l\'air entrerait par la moindre fuite. Dans une cascade, on choisit un fluide adapté au grand froid pour le circuit basse température, et un autre pour le circuit haute température.',
        '<strong>Client C : un régime noyé.</strong> Avec un excès de liquide pompé dans les tubes, toute la surface reste mouillée. La température est presque la même du début à la fin du réseau. Une bouteille séparatrice protège le compresseur.'
      ]
    }
  ],

  probleme: {
    context: 'Un entrepôt de surgelés remplace son ancien groupe à un étage par une cascade. Le besoin est de 45 kW de froid.<br/><br/>Le circuit basse température utilise du CO₂. Il s\'évapore à −35 °C sous 12 bar et se condense à −8 °C sous 28 bar. Son efficacité est de 4,5.<br/><br/>Le circuit haute température utilise du R134a. Il s\'évapore à −13 °C sous 1,8 bar et se condense à 40 °C sous 10,2 bar. Son efficacité est de 2,5. Toutes les pressions sont absolues.<br/><br/>L\'ancien groupe avait une efficacité de 1,2. L\'installation fonctionne 6 000 heures par an.',
    tasks: [
      'Calculer le taux de compression de chaque circuit. Peut-on les multiplier ?',
      'Expliquer l\'écart de température entre la condensation du CO₂ et l\'évaporation du R134a.',
      'Calculer la puissance électrique de chaque compresseur.',
      'Calculer l\'efficacité globale et la puissance rejetée à l\'extérieur.',
      'Calculer l\'énergie électrique économisée chaque année.'
    ],
    solutions: [
      'Circuit au CO₂ :$$\\tau = \\dfrac{28}{12} = 2{,}3$$Circuit au R134a :$$\\tau = \\dfrac{10{,}2}{1{,}8} = 5{,}7$$On ne les multiplie pas : ce sont deux fluides différents, dans deux circuits séparés.',
      'La chaleur doit passer du CO₂ vers le R134a à travers l\'échangeur de cascade. Le CO₂ doit donc être plus chaud, ici de 5 °C. Un écart plus petit demanderait un échangeur plus grand ; un écart plus grand ferait consommer davantage.',
      'Compresseur basse température :$$P_{\\text{c,BT}} = \\dfrac{45}{4{,}5} = 10\\ \\text{kW}$$Puissance à l\'échangeur de cascade :$$P_{\\text{casc}} = 45 + 10 = 55\\ \\text{kW}$$Compresseur haute température :$$P_{\\text{c,HT}} = \\dfrac{55}{2{,}5} = 22\\ \\text{kW}$$',
      'Puissance électrique totale :$$10 + 22 = 32\\ \\text{kW}$$Efficacité globale :$$\\dfrac{45}{32} = 1{,}41$$Puissance rejetée au condenseur :$$45 + 32 = 77\\ \\text{kW}$$',
      'Puissance de l\'ancien groupe :$$\\dfrac{45}{1{,}2} = 37{,}5\\ \\text{kW}$$Énergie économisée :$$(37{,}5 - 32) \\times 6000 = 33000\\ \\text{kWh par an}$$'
    ],
    finalAnswer: 'La cascade absorbe 32 kW au lieu de 37,5 kW, soit une efficacité globale de 1,41 au lieu de 1,2. Elle économise environ 33 000 kWh par an et rejette 77 kW à l\'extérieur.'
  }
});
