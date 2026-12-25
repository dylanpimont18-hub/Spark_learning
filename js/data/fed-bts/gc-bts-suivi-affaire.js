/* =========================================================
   Spark Learning – data/fed-bts/gc-bts-suivi-affaire.js
   Génie climatique : suivi d'une affaire, de l'avancement à la réception
   ========================================================= */

window.MODULES.push({
  id: 'gc-bts-suivi-affaire',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: "Suivre une affaire",
  subtitle: "Avancement, situations de travaux, retenue de garantie, écarts et réception",
  keywords: ['Avancement', 'Situation de travaux', 'Retenue de garantie', 'Révision de prix', 'Analyse des écarts', 'Réception', 'Réserves'],

  cours: {
    intro: "Un chantier peut être beau, livré à l'heure, et faire perdre de l'argent. Si l'on découvre la perte à la fin, il est trop tard.<br/><br/>Suivre une affaire, c'est comparer chaque mois ce qui était prévu et ce qui est fait : les travaux, les heures, l'argent.",
    principe: "<strong>Mesurer l'avancement.</strong> On estime la part des travaux réellement exécutée, poste par poste. Les heures dépensées ne mesurent pas l'avancement : une équipe peut avoir beaucoup travaillé et peu avancé.<br/><br/><strong>Facturer.</strong> Chaque mois, l'entreprise présente une <strong>situation de travaux</strong>. Elle indique le cumul exécuté depuis le début. On retire ce qui a déjà été facturé pour obtenir le montant du mois.<br/><br/><strong>Ajuster le prix.</strong> Si le marché prévoit une révision, le montant suit un index officiel des coûts. Si le marché le prévoit aussi, le client garde une <strong>retenue de garantie</strong>, de 5 % au plus, jusqu'à la fin de la période de garantie.<br/><br/><strong>Analyser les écarts.</strong> On compare le réalisé au prévu, on cherche la cause, puis on agit : organisation, commande, devis complémentaire.<br/><br/><strong>Réceptionner.</strong> À la fin, le client accepte l'ouvrage, avec ou sans réserves. La réception fait démarrer les garanties légales : un an pour le parfait achèvement, deux ans pour le bon fonctionnement des équipements, dix ans pour les dommages les plus graves.",
    diagram: {
      title: "Comparer les heures prévues et réalisées",
      svg: `
        <svg viewBox="0 0 360 250" role="img" aria-labelledby="sui-t sui-d">
          <title id="sui-t">Heures cumulées prévues et réalisées au fil des mois</title>
          <desc id="sui-d">La courbe prévue monte de 0 à 600 heures en six mois. La courbe réalisée s'arrête au troisième mois. Elle atteint 410 heures, contre 330 prévues : l'écart est de 80 heures.</desc>
          <path class="axe" d="M50 30V200H344M96 197V203M142 197V203M188 197V203M234 197V203M280 197V203M326 197V203"/>
          <path class="pointille" d="M50 38H326"/>
          <path class="trait-doux" d="M50 200L96 183.800L142 151.400L188 110.900L234 73.100L280 48.800L326 38"/>
          <path class="chaud" d="M50 200L96 178.400L142 137.900L188 89.300"/>
          <path class="trait" d="M188 89.300V110.900"/>
          <circle class="point" cx="188" cy="89.300" r="4"/>
          <circle class="point" cx="188" cy="110.900" r="4"/>
          <text class="texte-doux" x="50" y="18" font-size="13">Heures cumulées</text>
          <text class="texte-doux" x="43" y="42" font-size="13" text-anchor="end">600</text>
          <text class="texte-doux" x="43" y="205" font-size="13" text-anchor="end">0</text>
          <text class="texte" x="236" y="104" font-size="13">Heures prévues</text>
          <text class="texte" x="58" y="92" font-size="13">Heures réalisées</text>
          <text class="accent" x="180" y="64" font-size="13" text-anchor="middle">Écart : 80 h</text>
          <text class="texte-doux" x="96" y="219" font-size="13" text-anchor="middle">1</text>
          <text class="texte-doux" x="142" y="219" font-size="13" text-anchor="middle">2</text>
          <text class="texte-doux" x="188" y="219" font-size="13" text-anchor="middle">3</text>
          <text class="texte-doux" x="234" y="219" font-size="13" text-anchor="middle">4</text>
          <text class="texte-doux" x="280" y="219" font-size="13" text-anchor="middle">5</text>
          <text class="texte-doux" x="326" y="219" font-size="13" text-anchor="middle">6</text>
          <text class="texte-doux" x="326" y="241" font-size="13" text-anchor="end">Mois de chantier</text>
        </svg>`,
      caption: "Ici, les travaux prévus à la fin du mois 3 sont faits, mais ils ont demandé 80 heures de plus."
    },
    definitions: [
      { term: "Avancement", def: "Part des travaux réellement exécutée à une date donnée, en pourcentage du marché." },
      { term: "Situation de travaux", def: "Document qui chiffre les travaux exécutés à une date donnée. Il sert à demander un paiement partiel, appelé acompte." },
      { term: "Retenue de garantie", def: "Somme gardée par le client, si le marché le prévoit, pour garantir la correction des défauts signalés à la réception. Elle ne dépasse pas 5 %. L'entreprise peut la remplacer par une caution bancaire." },
      { term: "Révision de prix", def: "Calcul prévu au marché qui fait évoluer le prix pendant les travaux, selon un index publié." },
      { term: "Avenant", def: "Accord écrit qui modifie le marché : travaux en plus ou en moins, délai, prix." },
      { term: "Réception", def: "Acte par lequel le maître d'ouvrage accepte l'ouvrage, avec ou sans réserves. Un procès-verbal en fixe la date." },
      { term: "Réserve", def: "Défaut ou oubli écrit dans le procès-verbal de réception. L'entreprise doit le corriger : on dit qu'elle lève la réserve." }
    ],
    formulas: [
      { tex: "S_n = M \\times \\dfrac{a_n - a_{n-1}}{100}", legende: "$S_n$ : montant du mois $n$ (€)<br/>$M$ : montant du marché (€)<br/>$a_n$, $a_{n-1}$ : avancements cumulés à la fin de ce mois et du mois précédent (%)" },
      { tex: "P = P_0 \\times \\left(0{,}15 + 0{,}85 \\times \\dfrac{I}{I_0}\\right)", legende: "$P$ : montant révisé (€)<br/>$P_0$ : montant aux prix du marché (€)<br/>$I$ : index du mois des travaux<br/>$I_0$ : index du mois de référence du marché<br/>Exemple de formule : chaque marché fixe ses coefficients et son index." },
      { tex: "R = 0{,}05 \\times S", legende: "$R$ : retenue de garantie au taux de 5 % (€)<br/>$S$ : montant de la situation (€). Le marché précise le taux et la base de calcul." },
      { tex: "H_{\\text{final}} = \\dfrac{H_{\\text{réel}}}{a / 100}", legende: "$H_{\\text{final}}$ : heures prévisibles à la fin du chantier<br/>$H_{\\text{réel}}$ : heures déjà dépensées<br/>$a$ : avancement réel (%)<br/>Cette estimation suppose que le rythme reste le même." }
    ],
    method: {
      title: "Faire le point mensuel d'une affaire",
      steps: [
        "Relever sur le chantier les travaux exécutés, poste par poste, et calculer l'avancement cumulé.",
        "Calculer le montant du mois : cumul exécuté moins cumul déjà facturé.",
        "Appliquer la révision si le marché la prévoit, puis la TVA et la retenue de garantie.",
        "Comparer les heures et les achats réels à ce qui était prévu pour le même avancement.",
        "Estimer le résultat final, chercher la cause des écarts et décider d'une action.",
        "Garder une trace écrite : compte rendu, photos, demande d'avenant."
      ]
    },
    example: {
      statement: "Un marché de ventilation vaut 120 000 € HT. L'avancement cumulé passe de 30 % à 45 % pendant le mois. Le marché ne prévoit pas de révision. La TVA est de 20 % et la retenue de garantie de 5 % s'applique au montant TTC.<br/><br/>L'entreprise a prévu 800 h. Elle en a dépensé 396. Calculer la somme à recevoir ce mois-ci, puis estimer les heures finales.",
      steps: [
        "Montant du mois, hors taxes :$$S = 120\\,000 \\times \\dfrac{45 - 30}{100} = 18\\,000\\ \\text{€}$$",
        "Montant TTC :$$18\\,000 \\times 1{,}20 = 21\\,600\\ \\text{€}$$",
        "Retenue et somme à recevoir :$$\\begin{aligned} R &= 0{,}05 \\times 21\\,600 = 1\\,080\\ \\text{€} \\\\[4pt] N &= 21\\,600 - 1\\,080 = 20\\,520\\ \\text{€} \\end{aligned}$$",
        "Heures finales prévisibles :$$H_{\\text{final}} = \\dfrac{396}{0{,}45} = 880\\ \\text{h}$$"
      ],
      answer: "L'entreprise doit recevoir 20 520 € TTC. Au rythme actuel, le chantier demandera 880 h, soit 80 h de plus que prévu. Il reste un peu plus de la moitié des travaux pour corriger."
    },
    piege: "<strong>Se rassurer parce qu'il reste des heures.</strong> Dans l'exemple, 396 h sur 800 h, c'est moins de la moitié du budget. Tout semble aller bien.<br/><br/>Mais seulement 45 % des travaux sont faits. À ce stade, on aurait dû dépenser 360 h. On compare toujours les heures à l'avancement, jamais au budget seul.",
    recap: [
      "Montant du mois : cumul exécuté moins cumul déjà facturé.",
      "La retenue de garantie n'existe que si le marché la prévoit. Elle est de 5 % au plus et peut être remplacée par une caution.",
      "La révision suit la formule et l'index écrits dans le marché.",
      "Un écart se juge à avancement égal. Il faut en trouver la cause avant de décider.",
      "La réception fait démarrer les garanties de un, deux et dix ans."
    ]
  },

  quiz: [
    {
      q: "Un marché vaut 80 000 € HT. L'avancement cumulé passe de 45 % à 60 %. Quel est le montant hors taxes de la situation du mois ?",
      options: ["48 000 €", "36 000 €", "12 000 €", "15 000 €"],
      answer: 2,
      correction: "On facture seulement les 15 % exécutés pendant le mois :$$80\\,000 \\times 0{,}15 = 12\\,000\\ \\text{€}$$48 000 € est le cumul depuis le début : le facturer ferait payer deux fois les travaux des mois précédents."
    },
    {
      q: "À quoi sert la retenue de garantie ?",
      options: [
        "À payer les pénalités si le chantier prend du retard",
        "À garantir la correction des défauts réservés à la réception",
        "À couvrir la hausse du prix des matériaux pendant les travaux",
        "À financer l'entretien de l'installation la première année"
      ],
      answer: 1,
      correction: "Le client garde cette somme pour s'assurer que l'entreprise lèvera les réserves. Les pénalités de retard relèvent d'une autre clause, et la hausse des prix relève de la révision."
    },
    {
      q: "Une entreprise veut recevoir ses paiements sans retenue de garantie, alors que son marché privé la prévoit. Que peut-elle faire ?",
      options: [
        "Fournir une caution bancaire de même montant",
        "Augmenter sa situation de 5 % pour compenser",
        "Refuser de signer le procès-verbal de réception",
        "Demander une réception sans aucune réserve"
      ],
      answer: 0,
      correction: "La caution remplace la retenue : une banque s'engage à payer si l'entreprise ne corrige pas les défauts. Gonfler une situation reviendrait à facturer des travaux qui ne sont pas faits."
    },
    {
      q: "Le marché prévoit la révision $P = P_0 \\times \\left(0{,}15 + 0{,}85 \\times \\dfrac{I}{I_0}\\right)$. L'index augmente de 10 %. De combien le prix augmente-t-il ?",
      options: ["10 %", "15 %", "1,5 %", "8,5 %"],
      answer: 3,
      correction: "Avec un rapport d'index de 1,10 :$$0{,}15 + 0{,}85 \\times 1{,}10 = 1{,}085$$La part fixe de 15 % ne suit pas l'index. Répondre 10 % revient à l'oublier."
    },
    {
      q: "Une équipe a dépensé 200 h sur un budget de 400 h. Les travaux sont faits à 40 %. Que peut-on dire au même rythme ?",
      options: [
        "Le chantier finira avec 100 h de trop",
        "Le chantier finira avec 40 h d'avance",
        "Le chantier finira pile avec 400 h",
        "Le chantier finira avec 200 h de trop"
      ],
      answer: 0,
      correction: "Heures finales prévisibles :$$\\dfrac{200}{0{,}40} = 500\\ \\text{h}$$Le dépassement est de 100 h. La moitié du budget est dépensée, mais la moitié des travaux n'est pas faite."
    },
    {
      q: "Pendant les travaux, le client demande oralement deux radiateurs de plus. Que doit faire l'entreprise ?",
      options: [
        "Les poser, puis les ajouter à la facture finale",
        "Refuser, car un marché ne peut plus être modifié",
        "Chiffrer et obtenir un accord écrit avant de les poser",
        "Les poser sur le budget prévu pour les imprévus"
      ],
      answer: 2,
      correction: "Un marché se modifie par un accord écrit, comme un avenant. Sans lui, l'entreprise aura du mal à prouver la commande et risque de ne pas être payée."
    },
    {
      q: "À la réception, un robinet thermostatique manque sur un radiateur. L'installation fonctionne. Que fait le maître d'ouvrage dans la plupart des cas ?",
      options: [
        "Il refuse l'ouvrage et arrête tous les paiements",
        "Il accepte l'ouvrage et écrit une réserve au procès-verbal",
        "Il accepte sans rien écrire et prévient l'équipe par téléphone",
        "Il attend la fin de la première année pour en parler"
      ],
      answer: 1,
      correction: "Un défaut limité n'empêche pas d'accepter l'ouvrage. Il doit être écrit : c'est la réserve que l'entreprise devra lever. Un défaut visible non signalé est difficile à réclamer ensuite."
    },
    {
      q: "Dix-huit mois après la réception, un circulateur tombe en panne sans rendre le bâtiment inutilisable. Quelle garantie légale peut jouer ?",
      options: [
        "Le parfait achèvement, valable un an",
        "La retenue de garantie, valable un an",
        "La garantie décennale, valable dix ans",
        "Le bon fonctionnement, valable deux ans"
      ],
      answer: 3,
      correction: "La garantie de bon fonctionnement couvre pendant deux ans les équipements que l'on peut remplacer sans abîmer l'ouvrage. Le parfait achèvement est terminé depuis six mois. La décennale vise les dommages graves."
    },
    {
      q: "Une entreprise a payé 430 m de tube au lieu des 400 m prévus, au prix prévu. D'où vient l'écart de coût ?",
      options: [
        "D'une hausse du prix chez le fournisseur",
        "D'une quantité utilisée plus grande",
        "D'un mauvais taux de TVA sur la facture",
        "D'une révision de prix mal calculée"
      ],
      answer: 1,
      correction: "Le prix au mètre n'a pas changé : l'écart vient de la quantité. Il faut chercher la cause sur le chantier : chutes, erreur de métré, modification du tracé. Renégocier le prix ne corrigerait pas ce problème."
    }
  ],

  exercices: [
    {
      titre: "Montant d'une situation de travaux",
      source: null,
      generate() {
        const c = pick([
          { t: "Une entreprise rénove la chaufferie d'un lycée", M: [90, 240] },
          { t: "Une entreprise installe la ventilation d'une crèche", M: [30, 80] },
          { t: "Une entreprise climatise les bureaux d'une agence", M: [45, 130] }
        ]);
        let M, a1, a2;
        do { M = 1000 * rand(c.M[0], c.M[1]); a1 = 5 * rand(3, 12); a2 = a1 + 5 * rand(2, 6); } while (a2 === 2 * a1);
        const S = Math.round(M * (a2 - a1) / 100);
        return {
          statement: `${c.t} pour un montant de ${nb(M)} € HT. À la fin du mois dernier, l'avancement cumulé était de ${a1} %, et ces travaux ont déjà été facturés. Après la visite de chantier, le maître d'œuvre valide un avancement cumulé de ${a2} %.<br/><br/>L'entreprise prépare la situation du mois.<br/><br/><strong>Quel est le montant hors taxes des travaux de ce mois, en euros ?</strong>`,
          answer: S, tolerance: 1, unit: '€ HT',
          pieges: [M * a2 / 100, M * a1 / 100],
          hint: "L'avancement est cumulé depuis le début. Cherche la part exécutée pendant ce mois seulement.",
          solution: [
            `Part exécutée pendant le mois :$$${a2} - ${a1} = ${a2 - a1}\\ \\%$$`,
            `Montant du mois :$$S = ${M} \\times \\dfrac{${a2 - a1}}{100} = ${S}\\ \\text{€}$$`,
            `La situation du mois est de ${nb(S)} € HT.`
          ]
        };
      }
    },
    {
      titre: "Somme à recevoir après retenue",
      source: null,
      generate() {
        const c = pick([
          { t: "Une entreprise remplace la chaudière collective d'un immeuble de logements", tva: 10, s: [40, 150] },
          { t: "Une entreprise équipe un magasin neuf d'une pompe à chaleur", tva: 20, s: [40, 180] },
          { t: "Une entreprise pose les réseaux d'air d'un atelier", tva: 20, s: [60, 220] }
        ]);
        const S = 200 * rand(c.s[0], c.s[1]);
        const T = Math.round(S * (100 + c.tva) / 100), N = Math.round(S * (100 + c.tva) * 95 / 10000);
        return {
          statement: `${c.t}. La situation du mois s'élève à ${nb(S)} € HT. Le taux de TVA indiqué au marché est de ${c.tva} %. Le marché prévoit une retenue de garantie de 5 %, calculée sur le montant TTC de chaque situation.<br/><br/>Le comptable vérifie le virement attendu.<br/><br/><strong>Quelle somme TTC l'entreprise doit-elle recevoir ce mois-ci, en euros ?</strong>`,
          answer: N, tolerance: 1, unit: '€',
          pieges: [T, S * 0.95, T * 1.05],
          hint: "Calcule d'abord le montant TTC. La retenue se calcule ensuite sur ce montant et reste chez le client.",
          solution: [
            `Montant TTC :$$${S} \\times ${fr(1 + c.tva / 100, 2)} = ${T}\\ \\text{€}$$`,
            `Retenue de garantie :$$0{,}05 \\times ${T} = ${T - N}\\ \\text{€}$$`,
            `Somme à recevoir :$$${T} - ${T - N} = ${N}\\ \\text{€}$$`
          ]
        };
      }
    },
    {
      titre: "Réviser le prix d'une situation",
      source: null,
      generate() {
        const c = pick([
          { t: "Le marché de chauffage d'un collège dure deux ans", i: "l'index du chauffage central" },
          { t: "Le marché de climatisation d'un hôpital dure dix-huit mois", i: "l'index de la ventilation et du conditionnement d'air" },
          { t: "Le marché de plomberie d'une résidence dure seize mois", i: "l'index de la plomberie sanitaire" }
        ]);
        let I0, I;
        do { I0 = randFloat(112, 130, 1); I = parseFloat((I0 * (1 + rand(20, 80) / 1000)).toFixed(1)); } while (I / I0 < 1.015);
        const P0 = 500 * rand(30, 160);
        const K = parseFloat((0.15 + 0.85 * I / I0).toFixed(4)), P = Math.round(P0 * K);
        return {
          statement: `${c.t}. Il prévoit une révision des prix avec ${c.i} et la formule :$$P = P_0 \\times \\left(0{,}15 + 0{,}85 \\times \\dfrac{I}{I_0}\\right)$$Au mois de référence du marché, l'index vaut ${nb(I0, 1)}. Au mois des travaux, il vaut ${nb(I, 1)}. La situation du mois s'élève à ${nb(P0)} € HT aux prix du marché.<br/><br/>Le coefficient de révision est arrondi à quatre décimales.<br/><br/><strong>Quel est le montant révisé, en euros HT, arrondi à l'unité ?</strong>`,
          answer: P, tolerance: Math.max(1, P0 / 10000), unit: '€ HT',
          pieges: [P0 * I / I0, P0 * (0.15 + 0.85 * I0 / I), P0 * 0.85 * I / I0],
          hint: "Calcule d'abord le rapport de l'index des travaux à l'index de référence. Il doit être supérieur à 1 si les prix ont monté.",
          solution: [
            `Coefficient de révision :$$\\begin{aligned} K &= 0{,}15 + 0{,}85 \\times \\dfrac{${fr(I, 1)}}{${fr(I0, 1)}} \\\\[8pt] K &= ${fr(K, 4)} \\end{aligned}$$`,
            `Montant révisé :$$P = ${P0} \\times ${fr(K, 4)} \\approx ${P}\\ \\text{€}$$`,
            `La révision ajoute ${nb(P - P0)} € à la situation du mois.`
          ]
        };
      }
    },
    {
      titre: "Prévoir le dépassement d'heures",
      source: null,
      generate() {
        const c = pick([
          { t: "La pose des gaines d'un cinéma", b: [15, 40] },
          { t: "La rénovation de la sous-station d'un quartier", b: [10, 25] },
          { t: "Le remplacement des radiateurs d'une caserne", b: [20, 50] }
        ]);
        let B, e, a, F, H;
        do {
          B = 20 * rand(c.b[0], c.b[1]); e = 20 * rand(1, Math.floor(B / 100) + 1); a = pick([20, 25, 40, 50, 60, 75]);
          F = B + e; H = Math.round(F * a / 100);
        } while (Math.abs(H - e) < 5);
        const prev = B * a / 100;
        return {
          statement: `${c.t} est prévue en ${nb(B)} h de travail. Au point mensuel, la conductrice de travaux relève ${nb(H)} h déjà dépensées. Les travaux exécutés représentent ${a} % du total.<br/><br/>Elle veut savoir où le chantier va arriver si l'équipe garde le même rythme.<br/><br/><strong>Combien d'heures de dépassement faut-il prévoir à la fin du chantier, en heures ?</strong>`,
          answer: e, tolerance: 1, unit: 'h',
          pieges: [H - prev, H],
          hint: "Les heures déjà dépensées correspondent à la part exécutée. Trouve les heures pour 100 % des travaux, puis compare au budget.",
          solution: [
            `Heures prévisibles pour tout le chantier :$$H_{\\text{final}} = \\dfrac{${H}}{${fr(a / 100, 2)}} = ${F}\\ \\text{h}$$`,
            `Dépassement prévisible :$$${F} - ${B} = ${e}\\ \\text{h}$$`,
            `Pour ${a} % des travaux, on aurait dû dépenser ${nb(prev, Number.isInteger(prev) ? 0 : 1)} h. Il faut chercher la cause de l'écart avant de poursuivre.`
          ]
        };
      }
    },
    {
      titre: "Pourquoi le tube a-t-il coûté plus cher ?",
      type: 'libre',
      source: null,
      enonce: "Pour le réseau de chauffage d'un gymnase, l'entreprise avait prévu 400 m de tube à 12 € le mètre. À la fin du chantier, elle a payé 430 m à 13 € le mètre.<br/><br/>Le responsable veut savoir ce qui vient du prix et ce qui vient de la quantité. Il calcule l'écart de prix sur la quantité réelle, et l'écart de quantité au prix prévu.<br/><br/><strong>1. Calcule l'écart total.<br/>2. Calcule l'écart de prix et l'écart de quantité. Vérifie leur somme.<br/>3. Propose une cause possible et une action pour chaque écart.</strong>",
      correction: [
        "<strong>1.</strong> Coût prévu et coût réel :$$\\begin{aligned} 400 \\times 12 &= 4\\,800\\ \\text{€} \\\\[4pt] 430 \\times 13 &= 5\\,590\\ \\text{€} \\end{aligned}$$L'écart total est de 790 € en plus.",
        "<strong>2.</strong> Écart de prix, sur la quantité réelle :$$(13 - 12) \\times 430 = 430\\ \\text{€}$$Écart de quantité, au prix prévu :$$(430 - 400) \\times 12 = 360\\ \\text{€}$$La somme donne bien 790 €.",
        "<strong>3.</strong> Prix : la commande a pu partir trop tard, après une hausse. On peut demander une offre avec un prix garanti pendant plusieurs mois.<br/><br/>Quantité : les chutes ont pu être sous-estimées, ou le tracé a changé. On peut mieux relever les plans et faire signer un avenant si le client a modifié le tracé."
      ]
    },
    {
      titre: "La réception d'une chaufferie",
      type: 'libre',
      source: null,
      enonce: "Une entreprise termine la chaufferie d'une maison de retraite privée. À la réception, le 15 septembre, le maître d'ouvrage constate que deux vannes n'ont pas d'étiquette et qu'un tronçon n'est pas calorifugé. Tout fonctionne.<br/><br/>Le marché prévoit une retenue de garantie de 5 %. L'entreprise demande qu'elle soit versée tout de suite.<br/><br/><strong>1. Le maître d'ouvrage peut-il prononcer la réception ? Que doit contenir le procès-verbal ?<br/>2. Que doit faire l'entreprise ensuite ?<br/>3. Quand la retenue sera-t-elle libérée ?</strong>",
      correction: [
        "<strong>1.</strong> Oui, avec réserves. Les défauts sont limités et l'installation fonctionne.<br/><br/>Le procès-verbal indique la date, les deux réserves décrites avec précision et leur emplacement, le délai de correction, et les signatures.",
        "<strong>2.</strong> Elle pose les étiquettes et le calorifuge dans le délai convenu. Elle fait ensuite constater par écrit que les réserves sont levées.",
        "<strong>3.</strong> Dans un marché privé, la retenue est libérée un an après la réception, donc le 15 septembre de l'année suivante, sauf si le maître d'ouvrage s'y oppose pour un motif précis, par exemple une réserve non levée.<br/><br/>Pour recevoir l'argent plus tôt, l'entreprise peut fournir une caution à la place."
      ]
    }
  ],

  probleme: {
    context: "Une entreprise rénove le chauffage d'un immeuble de bureaux privé. Le marché vaut 80 000 € HT, avec une TVA de 20 %.<br/><br/>À la fin du deuxième mois, l'avancement cumulé est de 45 %. Il était de 20 % à la fin du premier mois. L'entreprise avait prévu 600 h de travail. Elle en a dépensé 312.<br/><br/>Le marché prévoit une révision selon la formule :$$P = P_0 \\times \\left(0{,}15 + 0{,}85 \\times \\dfrac{I}{I_0}\\right)$$L'index valait 120,0 au mois de référence. Il vaut 123,6 ce mois-ci. Le marché prévoit aussi une retenue de garantie de 5 %, calculée sur le montant TTC révisé.",
    tasks: [
      "Calculer le montant hors taxes de la situation du mois, avant puis après révision.",
      "Calculer la somme TTC à recevoir après retenue de garantie.",
      "Estimer les heures à la fin du chantier et le dépassement. Le chiffrer avec un coût de 38 € par heure.",
      "Le chantier est réceptionné le 12 juin avec deux réserves. Expliquer ce que deviennent les réserves et la retenue."
    ],
    solutions: [
      "Avant révision :$$P_0 = 80\\,000 \\times \\dfrac{45 - 20}{100} = 20\\,000\\ \\text{€}$$Coefficient de révision :$$K = 0{,}15 + 0{,}85 \\times \\dfrac{123{,}6}{120} = 1{,}0255$$Après révision :$$P = 20\\,000 \\times 1{,}0255 = 20\\,510\\ \\text{€}$$",
      "Montant TTC :$$20\\,510 \\times 1{,}20 = 24\\,612\\ \\text{€}$$Retenue :$$0{,}05 \\times 24\\,612 = 1\\,230{,}60\\ \\text{€}$$Somme à recevoir :$$24\\,612 - 1\\,230{,}60 = 23\\,381{,}40\\ \\text{€}$$",
      "Heures finales prévisibles :$$H_{\\text{final}} = \\dfrac{312}{0{,}45} \\approx 693\\ \\text{h}$$Le dépassement serait de 93 h, soit :$$93 \\times 38 = 3\\,534\\ \\text{€}$$Il faut en chercher la cause maintenant : erreur de temps unitaire, attente de matériel, travaux non prévus au marché.",
      "L'entreprise corrige les deux défauts dans le délai fixé et fait constater la levée des réserves.<br/><br/>La retenue est libérée un an après la réception, le 12 juin suivant, sauf opposition motivée du maître d'ouvrage. Une caution aurait permis de la recevoir plus tôt."
    ],
    finalAnswer: "La situation révisée est de 20 510 € HT et l'entreprise doit recevoir 23 381,40 € TTC. Au rythme actuel, le chantier dépassera son budget d'environ 93 h, soit 3 534 €. La retenue sera libérée un an après la réception, si rien ne s'y oppose."
  }
});
