/* =========================================================
   Spark Learning – data/fed-bts/fed-bts-c3-gestion-energie-electrique.js
   Génie climatique : gestion de l'énergie électrique
   ========================================================= */

window.MODULES.push({
  id: 'fed-bts-c3-gestion-energie-electrique',
  level: 3,
  subject: 'fed',
  programmes: ['fed'],
  title: 'Gestion de l\'énergie électrique',
  subtitle: 'Facture, délestage, équilibrage des phases et énergie réactive',
  keywords: [
    'Tarification électrique',
    'Puissance souscrite',
    'Heures creuses',
    'Délestage',
    'Équilibrage des phases',
    'Énergie réactive',
    'Batterie de condensateurs'
  ],
  cours: {
    intro: 'Le gestionnaire d\'un hôtel reçoit une facture d\'électricité en hausse, alors que la consommation n\'a presque pas changé. On y lit un abonnement, des heures pleines, des heures creuses et une ligne d\'énergie réactive.<br/><br/>Pour la réduire, il ne suffit pas de consommer moins. On peut aussi décaler, répartir et compenser.',
    principe: '<strong>La facture.</strong> Elle a une part fixe, l\'abonnement, qui dépend de la puissance souscrite, et une part variable, le prix des kilowattheures consommés. Ce prix peut changer selon l\'heure ou la saison. S\'y ajoutent l\'acheminement et les taxes.<br/><br/><strong>Le délestage.</strong> Quand la puissance appelée approche de la puissance souscrite, un automatisme coupe pour un moment les appareils non prioritaires. Un ballon d\'eau chaude s\'y prête bien : l\'eau reste chaude pendant la coupure.<br/><br/><strong>L\'équilibrage.</strong> En triphasé, la puissance souscrite est partagée entre trois phases. Si une phase porte presque tout, elle dépasse sa limite alors que les autres sont peu chargées.<br/><br/><strong>L\'énergie réactive.</strong> Un moteur échange avec le réseau une énergie qui sert à son champ magnétique, sans produire de travail. Elle augmente le courant dans les câbles. Des <strong>condensateurs</strong> placés dans l\'installation la fournissent sur place : le réseau n\'a plus à la transporter.',
    diagram: {
      title: 'Effet d\'une batterie de condensateurs',
      svg: `
        <svg viewBox="0 0 360 238" role="img" aria-labelledby="c3-t c3-d">
        <title id="c3-t">Triangle des puissances avant et après compensation</title>
        <desc id="c3-d">La puissance active est horizontale et ne change pas. La puissance réactive, verticale, passe de Q1 à Q2 grâce aux condensateurs, qui fournissent Qc. La puissance apparente, oblique, passe de S1 à S2, plus courte.</desc>
        <path class="axe" d="M30 206H230"/>
        <path class="chaud" d="M30 206L230 30"/>
        <path class="froid" d="M30 206L230 140"/>
        <path class="trait-doux" d="M230 206V30"/>
        <path class="trait" d="M248 34V136M244 42L248 34L252 42M244 128L248 136L252 128"/>
        <path class="trait-doux" d="M248 144V202M244 152L248 144L252 152M244 194L248 202L252 194"/>
        <path class="pointille" d="M230 30H254M230 140H254"/>
        <text class="texte" x="130" y="226" text-anchor="middle">P = 100 kW</text>
        <text class="texte" x="118" y="100" text-anchor="end">S₁ (avant)</text>
        <text class="texte" x="222" y="126" text-anchor="end">S₂ (après)</text>
        <text class="accent" x="258" y="80">Qc = 55 kvar</text>
        <text class="texte-doux" x="258" y="97">condensateurs</text>
        <text class="texte" x="258" y="170">Q₂ = 33 kvar</text>
        <text class="texte-doux" x="258" y="187">réseau</text>
        <text class="texte" x="240" y="20" text-anchor="middle">Q₁ = 88 kvar</text>
        </svg>`,
      caption: 'Les condensateurs fournissent Qc sur place. La puissance active P ne change pas, la puissance apparente S diminue.'
    },
    definitions: [
      { term: 'Puissance souscrite', def: 'Puissance maximale prévue au contrat, en kilovoltampères (kVA) ou en kilowatts selon le contrat. L\'abonnement augmente avec elle.' },
      { term: 'Heures pleines et heures creuses', def: 'Périodes de la journée où le prix du kilowattheure est différent. Les heures creuses sont les moins chères.' },
      { term: 'Délestage', def: 'Coupure automatique et temporaire d\'appareils non prioritaires pour rester sous la puissance souscrite.' },
      { term: 'Équilibrage des phases', def: 'Répartition des appareils monophasés sur les trois phases, pour que les courants soient proches.' },
      { term: 'Puissance active $P$', def: 'Puissance réellement transformée en chaleur ou en mouvement, en kilowatts (kW).' },
      { term: 'Puissance réactive $Q$', def: 'Puissance échangée avec le réseau pour créer les champs magnétiques, en kilovoltampères réactifs (kvar).' },
      { term: 'Puissance apparente $S$', def: 'Puissance qui fixe le courant dans les câbles, en kilovoltampères (kVA).' }
    ],
    formulas: [
      { tex: 'C = A + E_{HP} \\times p_{HP} + E_{HC} \\times p_{HC}', legende: '$C$ : coût (€), hors taxes et acheminement<br/>$A$ : abonnement (€)<br/>$E_{HP}$, $E_{HC}$ : énergies en heures pleines et creuses (kWh)<br/>$p_{HP}$, $p_{HC}$ : prix du kilowattheure (€/kWh)' },
      { tex: 'S = \\dfrac{P}{\\cos\\varphi} \\qquad Q = P \\times \\tan\\varphi', legende: '$S$ : puissance apparente (kVA)<br/>$P$ : puissance active (kW)<br/>$Q$ : puissance réactive (kvar)<br/>$\\cos\\varphi$ : facteur de puissance' },
      { tex: 'Q_c = P \\times (\\tan\\varphi_1 - \\tan\\varphi_2)', legende: '$Q_c$ : puissance réactive des condensateurs (kvar)<br/>$\\tan\\varphi_1$ : avant compensation<br/>$\\tan\\varphi_2$ : valeur visée<br/>À la calculatrice : $\\tan\\varphi = \\tan(\\arccos(\\cos\\varphi))$' }
    ],
    method: {
      title: 'Dimensionner une batterie de condensateurs',
      steps: [
        'Relever la puissance active $P$ et le facteur de puissance $\\cos\\varphi_1$ de l\'installation.',
        'Relever la valeur visée : elle est donnée par le contrat, sous la forme $\\cos\\varphi_2$ ou $\\tan\\varphi_2$.',
        'Calculer $\\tan\\varphi_1$ et $\\tan\\varphi_2$ à la calculatrice.',
        'Calculer $Q_c$ avec la différence des deux tangentes.',
        'Choisir la batterie du commerce égale ou juste supérieure.'
      ]
    },
    example: {
      statement: 'Un site absorbe 100 kW avec un facteur de puissance de 0,75. On vise 0,95 pour ne plus payer d\'énergie réactive.<br/><br/>Calculer la puissance réactive de la batterie de condensateurs.',
      steps: [
        'Tangentes avant et après :$$\\begin{aligned} \\tan\\varphi_1 &= \\tan(\\arccos(0{,}75)) = 0{,}882 \\\\[8pt] \\tan\\varphi_2 &= \\tan(\\arccos(0{,}95)) = 0{,}329 \\end{aligned}$$',
        'Puissance réactive à fournir :$$\\begin{aligned} Q_c &= P \\times (\\tan\\varphi_1 - \\tan\\varphi_2) \\\\[8pt] Q_c &= 100 \\times (0{,}882 - 0{,}329) \\\\[8pt] Q_c &= 55{,}3\\ \\text{kvar} \\end{aligned}$$'
      ],
      answer: 'Il faut une batterie d\'au moins 55,3 kvar. On choisit le modèle du commerce juste au-dessus.'
    },
    piege: '<strong>Croire que les condensateurs réduisent les kilowattheures consommés par les machines.</strong> Un moteur fournit le même travail et absorbe la même puissance active. Les condensateurs suppriment la facturation de l\'énergie réactive et réduisent le courant dans les câbles en amont.<br/><br/>Dans le calcul, on utilise la différence des tangentes, jamais celle des cosinus.',
    recap: [
      'La facture additionne une part fixe, liée à la puissance souscrite, et une part variable, liée à l\'énergie et à l\'heure.',
      'Le délestage coupe un moment les appareils non prioritaires pour ne pas dépasser la puissance souscrite.',
      'L\'équilibrage répartit les appareils monophasés sur les trois phases.',
      'Les moteurs consomment de l\'énergie réactive, qui augmente le courant sans produire de travail.',
      'Une batterie de condensateurs fournit cette énergie sur place.'
    ]
  },
  quiz: [
    {
      q: 'Un hôtel réduit sa puissance souscrite, sans changer sa consommation. Quelle part de la facture baisse ?',
      options: ['L\'abonnement', 'Le prix des heures pleines', 'Le prix des heures creuses', 'L\'énergie réactive'],
      answer: 0,
      correction: 'L\'abonnement dépend de la puissance souscrite. Les autres lignes dépendent de l\'énergie consommée. Il faut vérifier que la nouvelle puissance ne sera pas dépassée.'
    },
    {
      q: 'Lequel de ces appareils est le meilleur candidat au délestage pendant 30 minutes ?',
      options: ['L\'éclairage d\'un escalier', 'Le ballon d\'eau chaude', 'L\'extraction d\'un laboratoire', 'La baie informatique'],
      answer: 1,
      correction: 'L\'eau stockée reste chaude pendant la coupure : personne ne la remarque. Les trois autres appareils sont nécessaires en continu, pour la sécurité ou l\'activité.'
    },
    {
      q: 'Un moteur absorbe 40 kW avec un facteur de puissance de 0,8. Quelle est sa puissance apparente ?',
      options: ['32 kVA', '40 kVA', '50 kVA', '48 kVA'],
      answer: 2,
      correction: '$$S = \\dfrac{P}{\\cos\\varphi} = \\dfrac{40}{0{,}8} = 50\\ \\text{kVA}$$Multiplier par 0,8 donnerait 32 kVA, une valeur inférieure à la puissance active, ce qui est impossible.'
    },
    {
      q: 'Une installation a un $\\cos\\varphi$ de 0,8. Que vaut $\\tan\\varphi$ ?',
      options: ['0,20', '1,25', '0,60', '0,75'],
      answer: 3,
      correction: '$$\\tan(\\arccos(0{,}8)) = 0{,}75$$0,60 est la valeur de $\\sin\\varphi$, et 1,25 l\'inverse du cosinus.'
    },
    {
      q: 'Sur un tableau triphasé, la phase 1 transporte 45 A, les phases 2 et 3 transportent 12 A. Que faut-il faire d\'abord ?',
      options: [
        'Déplacer des appareils monophasés vers les phases 2 et 3',
        'Installer une batterie de condensateurs sur la phase 1',
        'Augmenter la puissance souscrite du bâtiment',
        'Remplacer les moteurs triphasés du tableau'
      ],
      answer: 0,
      correction: 'C\'est un déséquilibre : les appareils monophasés sont mal répartis. Les condensateurs agissent sur l\'énergie réactive, pas sur la répartition des charges.'
    },
    {
      q: 'Après la pose d\'une batterie de condensateurs bien dimensionnée, que constate-t-on à l\'arrivée de l\'installation ?',
      options: [
        'La tension du réseau est plus faible',
        'La puissance active est divisée par deux',
        'Le courant est plus faible',
        'La fréquence est plus stable'
      ],
      answer: 2,
      correction: 'La puissance apparente diminue, donc le courant aussi. La puissance active absorbée par les machines reste la même.'
    },
    {
      q: 'Une école chauffe son ballon électrique de 22 h à 6 h plutôt qu\'en journée. Quel est l\'intérêt principal ?',
      options: [
        'Le ballon a besoin de moins d\'énergie',
        'L\'énergie est achetée au tarif le plus bas',
        'Le facteur de puissance s\'améliore',
        'La puissance souscrite devient inutile'
      ],
      answer: 1,
      correction: 'L\'eau demande la même énergie pour être chauffée, et même un peu plus à cause des pertes du stockage. L\'économie vient du prix des heures creuses.'
    },
    {
      q: 'Quel appareil consomme surtout de l\'énergie réactive en plus de l\'énergie active ?',
      options: ['Un convecteur électrique', 'Un ballon à résistance', 'Une plaque chauffante', 'Un moteur asynchrone'],
      answer: 3,
      correction: 'Le moteur a besoin d\'un champ magnétique. Les trois autres appareils sont des résistances, dont le facteur de puissance vaut pratiquement 1.'
    },
    {
      q: 'Un site a consommé 6 000 kWh en heures pleines à 0,20 € et 4 000 kWh en heures creuses à 0,15 €. L\'abonnement est de 100 €. Quel est le montant hors taxes ?',
      options: ['1 800 €', '1 900 €', '1 700 €', '2 100 €'],
      answer: 1,
      correction: '$$\\begin{aligned} C &= 100 + 6000 \\times 0{,}20 + 4000 \\times 0{,}15 \\\\[4pt] C &= 100 + 1200 + 600 = 1900\\ \\text{€} \\end{aligned}$$1 800 € oublie l\'abonnement. 2 100 € compte toute l\'énergie au prix des heures pleines.'
    }
  ],
  exercices: [
    {
      titre: 'Montant d\'une facture mensuelle',
      source: null,
      generate(){
        const cas = pick([
          { t: 'La gérante d\'une boulangerie', hp: [12, 25], hc: [10, 22], a: [40, 70] },
          { t: 'Le gestionnaire d\'une résidence étudiante', hp: [40, 80], hc: [30, 60], a: [120, 200] },
          { t: 'Le directeur d\'un petit hôtel', hp: [60, 110], hc: [35, 55], a: [180, 280] }
        ]);
        let hp, hc, a, c1, c2, tot, inv;
        do {
          hp = 100 * rand(cas.hp[0], cas.hp[1]); hc = 100 * rand(cas.hc[0], cas.hc[1]); a = 5 * rand(cas.a[0] / 5, cas.a[1] / 5);
          c1 = rand(18, 24); c2 = rand(12, 16);
          tot = Math.round(hp * c1 + hc * c2 + a * 100) / 100;
          inv = (hp * c2 + hc * c1) / 100 + a;
        } while (Math.abs(inv - tot) < 0.03 * tot);
        return {
          statement: `${cas.t} vérifie sa facture d'électricité du mois. Le compteur indique ${nb(hp)} kWh en heures pleines et ${nb(hc)} kWh en heures creuses. Le contrat prévoit ${nb(c1 / 100, 2)} € par kWh en heures pleines, ${nb(c2 / 100, 2)} € par kWh en heures creuses et un abonnement de ${a} € par mois. Ces prix sont donnés hors taxes.<br/><br/><strong>Quel est le montant hors taxes de la facture du mois, en € ?</strong>`,
          answer: tot, tolerance: 1, unit: '€',
          pieges: [tot - a, inv, (hp + hc) * c1 / 100 + a],
          hint: 'Calcule séparément le coût des heures pleines et celui des heures creuses. N\'oublie pas la part fixe.',
          solution: [
            `Heures pleines :$$${hp} \\times ${fr(c1 / 100, 2)} = ${fr(hp * c1 / 100)}\\ \\text{€}$$`,
            `Heures creuses :$$${hc} \\times ${fr(c2 / 100, 2)} = ${fr(hc * c2 / 100)}\\ \\text{€}$$`,
            `Total avec l'abonnement :$$${fr(hp * c1 / 100)} + ${fr(hc * c2 / 100)} + ${a} = ${fr(tot)}\\ \\text{€}$$`
          ]
        };
      }
    },
    {
      titre: 'Puissance appelée et puissance souscrite',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Dans une boucherie industrielle', a: ['les groupes froids', 'la ventilation', 'le ballon électrique'], p: [[18, 30], [4, 9], [6, 12]] },
          { t: 'Dans un centre de vacances', a: ['la pompe à chaleur', 'la cuisine', 'le ballon électrique'], p: [[15, 28], [12, 24], [6, 12]] },
          { t: 'Dans un garage automobile', a: ['la cabine de peinture', 'le compresseur d\'air', 'les bornes de recharge'], p: [[14, 26], [7, 12], [7, 22]] }
        ]);
        const p = cas.p.map(([a, b]) => rand(a, b)), c = pick([0.8, 0.82, 0.84, 0.86, 0.88]);
        const P = p[0] + p[1] + p[2], Sa = parseFloat((P / c).toFixed(1));
        const So = 6 * Math.floor(Sa / 6);
        const reste = parseFloat(((P - p[2]) / c).toFixed(1));
        return {
          statement: `${cas.t}, trois équipements fonctionnent ensemble à 11 h : ${cas.a[0]} (${p[0]} kW), ${cas.a[1]} (${p[1]} kW) et ${cas.a[2]} (${p[2]} kW). Le facteur de puissance de l'ensemble vaut ${nb(c, 2)}. La puissance souscrite est de ${So} kVA.<br/><br/>Le technicien veut savoir s'il faut prévoir un délestage.<br/><br/><strong>Quelle puissance apparente ce site appelle-t-il à 11 h, en kVA, arrondie au dixième ?</strong>`,
          answer: Sa, tolerance: 0.2, unit: 'kVA',
          pieges: [P, P * c, reste],
          hint: 'Additionne les puissances actives, puis divise par le facteur de puissance. Le résultat doit être plus grand que la somme en kilowatts.',
          solution: [
            `Puissance active totale :$$P = ${p[0]} + ${p[1]} + ${p[2]} = ${P}\\ \\text{kW}$$`,
            `Puissance apparente :$$\\begin{aligned} S &= \\dfrac{P}{\\cos\\varphi} = \\dfrac{${P}}{${fr(c, 2)}} \\\\[8pt] S &= ${fr(Sa, 1)}\\ \\text{kVA} \\end{aligned}$$`,
            Sa > So ? `La puissance souscrite de ${So} kVA est dépassée. Il faut décaler ou délester l'équipement le moins prioritaire : ${cas.a[2]}.` : `La puissance souscrite de ${So} kVA est tout juste atteinte : il ne reste aucune marge, et un délestage est prudent.`
          ]
        };
      }
    },
    {
      titre: 'Batterie de condensateurs',
      source: null,
      generate(){
        const cas = pick([
          { t: 'Un atelier de menuiserie équipé de nombreux moteurs', p: [6, 14] },
          { t: 'Un entrepôt frigorifique', p: [12, 30] },
          { t: 'La production d\'eau glacée d\'un hôpital', p: [20, 45] }
        ]);
        const P = 10 * rand(cas.p[0], cas.p[1]), c1 = randFloat(0.68, 0.82, 2), c2 = pick([0.93, 0.95]);
        const t1 = parseFloat(Math.tan(Math.acos(c1)).toFixed(3)), t2 = parseFloat(Math.tan(Math.acos(c2)).toFixed(3));
        const Q = parseFloat((P * (t1 - t2)).toFixed(1));
        return {
          statement: `${cas.t} absorbe ${P} kW avec un facteur de puissance de ${nb(c1, 2)}. L'énergie réactive est facturée, et l'exploitant décide d'installer des condensateurs pour atteindre un facteur de puissance de ${nb(c2, 2)}.<br/><br/><strong>Quelle puissance réactive la batterie de condensateurs doit-elle fournir, en kvar, arrondie au dixième ? Arrondis les tangentes au millième.</strong>`,
          answer: Q, tolerance: Math.max(0.3, 0.01 * Q), unit: 'kvar',
          pieges: [P * t1, P * (c2 - c1), P / c1 - P / c2],
          hint: 'Passe des cosinus aux tangentes avec la calculatrice : tangente de l\'arc cosinus. Multiplie ensuite leur différence par la puissance active.',
          solution: [
            `Tangentes avant et après compensation :$$\\begin{aligned} \\tan\\varphi_1 &= \\tan(\\arccos(${fr(c1, 2)})) = ${fr(t1, 3)} \\\\[4pt] \\tan\\varphi_2 &= \\tan(\\arccos(${fr(c2, 2)})) = ${fr(t2, 3)} \\end{aligned}$$`,
            `Puissance réactive à fournir :$$\\begin{aligned} Q_c &= P \\times (\\tan\\varphi_1 - \\tan\\varphi_2) \\\\[4pt] Q_c &= ${P} \\times (${fr(t1, 3)} - ${fr(t2, 3)}) \\\\[4pt] Q_c &= ${fr(Q, 1)}\\ \\text{kvar} \\end{aligned}$$`
          ]
        };
      }
    },
    {
      titre: 'Un disjoncteur qui s\'ouvre en triphasé',
      type: 'libre',
      source: 'D\'après le sujet de BTS FED, session 2017',
      enonce: 'Une maison à trois niveaux a un abonnement triphasé de 9 kVA. Chaque niveau est alimenté par une seule phase. Un soir, le rez-de-chaussée appelle 4 kVA, le premier étage 1 kVA et le deuxième étage 0,5 kVA. L\'alimentation est coupée, alors que le total est bien inférieur à 9 kVA.<br/><br/><strong>1. Quelle puissance est disponible sur chaque phase ?<br/>2. Explique la coupure.<br/>3. Propose une solution sans augmenter l\'abonnement.<br/>4. La même maison aurait-elle été coupée avec un abonnement monophasé de 9 kVA ?</strong>',
      correction: [
        '<strong>1.</strong> La puissance souscrite est partagée entre les trois phases :$$\\dfrac{9}{3} = 3\\ \\text{kVA par phase}$$',
        '<strong>2.</strong> Le rez-de-chaussée appelle 4 kVA sur une phase limitée à 3 kVA. Cette phase est en surcharge, et le dispositif coupe l\'alimentation. Le total de 5,5 kVA n\'y change rien.',
        '<strong>3.</strong> Rééquilibrer les phases : déplacer une partie des circuits du rez-de-chaussée vers les phases des étages, pour que chaque phase reste sous 3 kVA.',
        '<strong>4.</strong> Non. En monophasé, les 9 kVA sont disponibles pour toute la maison, et 5,5 kVA ne dépassent pas cette limite.'
      ]
    },
    {
      titre: 'Établir un plan de délestage',
      type: 'libre',
      source: null,
      enonce: 'Un gymnase a une puissance souscrite de 36 kVA. En hiver, à 18 h, les appareils appellent ensemble 41 kVA : pompe à chaleur 18 kVA, éclairage du terrain 8 kVA, ballons électriques des douches 9 kVA, ventilation 4 kVA, alarme et éclairage de sécurité 2 kVA.<br/><br/>Les ballons ont été chauffés pendant la nuit.<br/><br/><strong>1. Quelle puissance faut-il délester au minimum ?<br/>2. Quel appareil couper en premier, et pourquoi ?<br/>3. Quels appareils ne doivent jamais être délestés ?<br/>4. Quelle autre solution existe, et quel est son défaut ?</strong>',
      correction: [
        '<strong>1.</strong> $$41 - 36 = 5\\ \\text{kVA}$$',
        '<strong>2.</strong> Les ballons : l\'eau chauffée la nuit reste chaude. La puissance appelée devient :$$41 - 9 = 32\\ \\text{kVA}$$Elle est inférieure à 36 kVA. Il faut les remettre en marche dès que la pointe est passée.',
        '<strong>3.</strong> L\'alarme et l\'éclairage de sécurité, qui protègent les personnes. L\'éclairage du terrain est nécessaire à l\'activité, et la ventilation à l\'hygiène.',
        '<strong>4.</strong> Augmenter la puissance souscrite. L\'abonnement serait plus cher toute l\'année, pour une pointe qui dure peu.'
      ]
    }
  ],
  probleme: {
    context: 'Un site industriel absorbe 120 kW en triphasé 400 V, avec un facteur de puissance de 0,70. Il paie chaque mois de l\'énergie réactive. L\'exploitant vise un facteur de puissance de 0,95.<br/><br/>Il constate aussi que la phase 1 est bien plus chargée que les deux autres, et que la puissance souscrite est dépassée le matin quand le ballon d\'eau chaude collectif se remet en marche.',
    tasks: [
      'Calculer la puissance réactive de la batterie de condensateurs, puis choisir entre 75, 85 et 100 kvar.',
      'Calculer le courant absorbé avant et après compensation.',
      'La batterie de condensateurs réglera-t-elle le déséquilibre des phases ? Que faut-il faire ?',
      'Proposer une solution pour le dépassement du matin.'
    ],
    solutions: [
      '$$\\begin{aligned} \\tan\\varphi_1 &= \\tan(\\arccos(0{,}70)) = 1{,}020 \\\\[8pt] \\tan\\varphi_2 &= \\tan(\\arccos(0{,}95)) = 0{,}329 \\\\[8pt] Q_c &= 120 \\times (1{,}020 - 0{,}329) \\\\[8pt] Q_c &= 82{,}9\\ \\text{kvar} \\end{aligned}$$On choisit la batterie de 85 kvar.',
      'Avant :$$\\begin{aligned} I_1 &= \\dfrac{120000}{\\sqrt{3} \\times 400 \\times 0{,}70} \\\\[8pt] I_1 &= 247\\ \\text{A} \\end{aligned}$$Après :$$\\begin{aligned} I_2 &= \\dfrac{120000}{\\sqrt{3} \\times 400 \\times 0{,}95} \\\\[8pt] I_2 &= 182\\ \\text{A} \\end{aligned}$$Le courant baisse d\'environ 26 %.',
      'Non. Une batterie triphasée agit de la même façon sur les trois phases. Il faut déplacer des appareils monophasés de la phase 1 vers les phases 2 et 3.',
      'Décaler la chauffe du ballon la nuit, en heures creuses, ou le délester quand la puissance approche de la limite. Son eau stockée reste chaude pendant la coupure.'
    ],
    finalAnswer: 'Une batterie de 85 kvar convient pour un besoin de 82,9 kvar. Le courant passe de 247 A à 182 A. Le déséquilibre se corrige en répartissant les appareils monophasés, et la pointe du matin en décalant la chauffe du ballon.'
  }
});
