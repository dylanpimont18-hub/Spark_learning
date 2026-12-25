/* =========================================================
   Spark Learning – data/fed-bts/gc-bts-preparation-chantier.js
   Génie climatique : préparation d'un chantier
   ========================================================= */

window.MODULES.push({
  id: 'gc-bts-preparation-chantier',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: "Préparer un chantier",
  subtitle: "Quantitatif, planning, approvisionnement et démarches",
  keywords: ['Quantitatif', 'Planning de Gantt', 'Chemin critique', 'Marge totale', 'Approvisionnement', 'DICT'],

  cours: {
    intro: "Une chaudière livrée trop tôt encombre le chantier. Livrée trop tard, elle arrête l'équipe. Une tranchée ouverte sans connaître les réseaux enterrés peut percer une conduite de gaz.<br/><br/>Préparer un chantier, c'est répondre à quatre questions avant le premier jour : combien, quand, avec quoi et avec quelles autorisations.",
    principe: "<strong>Le quantitatif.</strong> On relève sur les plans les longueurs, les surfaces et les nombres d'appareils. On ajoute les chutes, puis on arrondit au conditionnement vendu : la barre, la couronne, le carton.<br/><br/><strong>Le planning.</strong> On découpe le chantier en tâches. Pour chacune, on cherche la durée et les tâches qui doivent être finies avant elle. Le diagramme de Gantt les place sur un calendrier.<br/><br/>La suite de tâches la plus longue fixe la durée du chantier : c'est le <strong>chemin critique</strong>. Un retard sur ce chemin repousse la fin. Les autres tâches ont une marge.<br/><br/><strong>L'approvisionnement.</strong> On part de la date où le matériel doit être posé, puis on remonte le temps : délai de livraison et réserve de sécurité donnent la date limite de commande.<br/><br/><strong>Les démarches.</strong> Certaines dépendent d'autres personnes et prennent du temps : réseaux enterrés, occupation du trottoir, repérage de l'amiante avant travaux, documents de sécurité. On les inscrit au planning comme des tâches.",
    diagram: {
      title: "Planning de Gantt d'un remplacement de chaudière",
      svg: `
        <svg viewBox="0 0 360 232" role="img" aria-labelledby="pch-t pch-d">
          <title id="pch-t">Planning de Gantt et chemin critique d'un remplacement de chaudière</title>
          <desc id="pch-d">Six tâches sur dix jours. Dépose de 0 à 2, socle de 2 à 5, chaudière de 5 à 7, tuyauterie de 2 à 6 avec un jour de marge, raccords de 7 à 9, essais de 9 à 10. Le chemin critique passe par toutes les tâches sauf la tuyauterie.</desc>
          <path class="axe" d="M150 30H346M150 26V206M189 26V34M228 26V34M267 26V34M306 26V34M345 26V34"/>
          <path class="trait" d="M150 44h39v16h-39zM189 72h58.500v16h-58.500zM247.500 100h39v16h-39zM286.500 156h39v16h-39zM325.500 184h19.500v16h-19.500z"/>
          <path class="trait-doux" d="M189 128h78v16h-78z"/>
          <path class="pointille" d="M267 136H286.500M286.500 116V156"/>
          <text class="texte-doux" x="150" y="18" font-size="13" text-anchor="middle">0</text>
          <text class="texte-doux" x="189" y="18" font-size="13" text-anchor="middle">2</text>
          <text class="texte-doux" x="228" y="18" font-size="13" text-anchor="middle">4</text>
          <text class="texte-doux" x="267" y="18" font-size="13" text-anchor="middle">6</text>
          <text class="texte-doux" x="306" y="18" font-size="13" text-anchor="middle">8</text>
          <text class="texte-doux" x="345" y="18" font-size="13" text-anchor="middle">10</text>
          <text class="texte-doux" x="6" y="18" font-size="13">Jours ouvrés</text>
          <text class="accent" x="6" y="57" font-size="13">A Dépose (2 j)</text>
          <text class="accent" x="6" y="85" font-size="13">B Socle (3 j)</text>
          <text class="accent" x="6" y="113" font-size="13">C Chaudière (2 j)</text>
          <text class="texte" x="6" y="141" font-size="13">D Tuyauterie (4 j)</text>
          <text class="accent" x="6" y="169" font-size="13">E Raccords (2 j)</text>
          <text class="accent" x="6" y="197" font-size="13">F Essais (1 j)</text>
          <text class="texte-doux" x="293" y="141" font-size="13">marge 1 j</text>
          <text class="accent" x="180" y="225" font-size="13" text-anchor="middle">Chemin critique : A, B, C, E, F</text>
        </svg>`,
      caption: "La tuyauterie peut glisser d'un jour sans retarder les raccords. Les autres tâches n'ont aucune marge."
    },
    definitions: [
      { term: "Quantitatif", def: "Liste des quantités de matériel et de fournitures nécessaires, relevées sur les plans et les schémas." },
      { term: "Temps unitaire", def: "Temps de main-d'œuvre pour réaliser une unité d'ouvrage, par exemple 0,5 h par mètre de tube posé. L'entreprise le tire de ses chantiers passés." },
      { term: "Antécédent", def: "Tâche qui doit être terminée avant le début d'une autre." },
      { term: "Marge totale", def: "Retard maximal qu'une tâche peut prendre sans repousser la fin du chantier." },
      { term: "Chemin critique", def: "Suite de tâches sans marge, du début à la fin du chantier. C'est le chemin le plus long en durée." },
      { term: "DT", def: "Déclaration de projet de travaux. Le responsable du projet l'adresse aux exploitants de réseaux pendant la préparation du projet." },
      { term: "DICT", def: "Déclaration d'intention de commencement de travaux. L'entreprise qui exécute les travaux, sous-traitant compris, l'adresse aux exploitants de réseaux avant de commencer." }
    ],
    formulas: [
      { tex: "N = \\dfrac{L \\times \\left(1 + \\dfrac{p}{100}\\right)}{L_{\\text{barre}}}", legende: "$N$ : nombre de barres, arrondi à l'entier supérieur<br/>$L$ : longueur relevée sur les plans (m)<br/>$p$ : pourcentage de chutes (%)<br/>$L_{\\text{barre}}$ : longueur d'une barre (m)" },
      { tex: "d = \\dfrac{Q \\times t_u}{n \\times h}", legende: "$d$ : durée de la tâche (jours ouvrés)<br/>$Q$ : quantité à réaliser<br/>$t_u$ : temps unitaire (h par unité)<br/>$n$ : nombre de compagnons<br/>$h$ : heures travaillées par jour et par compagnon" },
      { tex: "m = D_{\\text{tard}} - D_{\\text{tôt}}", legende: "$m$ : marge totale d'une tâche (jours)<br/>$D_{\\text{tard}}$ : début au plus tard<br/>$D_{\\text{tôt}}$ : début au plus tôt" },
      { tex: "J_{\\text{commande}} = J_{\\text{besoin}} - d_{\\text{livraison}} - d_{\\text{réserve}}", legende: "$J_{\\text{commande}}$ : dernier jour pour commander<br/>$J_{\\text{besoin}}$ : jour où le matériel doit être sur le chantier<br/>$d_{\\text{livraison}}$, $d_{\\text{réserve}}$ : délai du fournisseur et réserve de sécurité, dans la même unité de jours" }
    ],
    method: {
      title: "Construire un planning et trouver le chemin critique",
      steps: [
        "Lister les tâches, leur durée et leurs antécédents.",
        "Partir du jour 0. Chaque tâche commence au plus tôt quand son dernier antécédent est terminé.",
        "Lire la durée du chantier : c'est la plus grande des fins au plus tôt.",
        "Revenir en arrière depuis la fin. Chaque tâche doit se terminer avant le plus précoce des débuts au plus tard des tâches qui la suivent.",
        "Calculer la marge de chaque tâche. Les tâches de marge nulle forment le chemin critique.",
        "Ajouter les commandes et les démarches, en remontant le temps depuis la date du besoin."
      ]
    },
    example: {
      statement: "On remplace la chaudière d'une école. Les tâches sont : A dépose (2 jours), B socle (3 jours, après A), C pose de la chaudière (2 jours, après B), D tuyauterie (4 jours, après A), E raccords (2 jours, après C et D), F essais (1 jour, après E).<br/><br/>Trouver la durée du chantier, la marge de la tâche D et le jour limite de commande de la chaudière. Le fournisseur livre en 15 jours ouvrés et on garde 3 jours de réserve.",
      steps: [
        "Débuts et fins au plus tôt :<br/>A va du jour 0 au jour 2.<br/>B va du jour 2 au jour 5.<br/>C va du jour 5 au jour 7.<br/>D va du jour 2 au jour 6.",
        "E attend la fin de C et de D. La plus tardive est celle de C, au jour 7. E va donc du jour 7 au jour 9, et F du jour 9 au jour 10.",
        "D doit être finie au plus tard au jour 7. Elle dure 4 jours, donc elle peut commencer au plus tard au jour 3 :$$m = 3 - 2 = 1\\ \\text{jour}$$",
        "La chaudière doit être là au jour 5 :$$J_{\\text{commande}} = 5 - 15 - 3 = -13$$Le signe moins signifie que la commande part avant le démarrage du chantier."
      ],
      answer: "Le chantier dure 10 jours ouvrés. Le chemin critique est A, B, C, E, F. La tâche D a 1 jour de marge. La chaudière se commande au plus tard 13 jours ouvrés avant le démarrage."
    },
    piege: "<strong>Additionner les durées de toutes les tâches.</strong> Dans l'exemple, la somme donne 14 jours, alors que le chantier en dure 10.<br/><br/>Des tâches se déroulent en même temps. On additionne seulement les durées du chemin le plus long.",
    recap: [
      "Une quantité commandée tient compte des chutes et du conditionnement : on arrondit à l'entier supérieur.",
      "La durée d'une tâche est le nombre d'heures divisé par les heures que l'équipe fournit en un jour.",
      "Le chemin critique est le plus long. Un retard sur une de ses tâches repousse la fin du chantier.",
      "La date de commande se calcule en remontant le temps depuis la date du besoin.",
      "Aucun travail près d'un réseau enterré ou aérien ne commence avant la réponse des exploitants à la DICT."
    ]
  },

  quiz: [
    {
      q: "Une tâche du chemin critique prend 2 jours de retard. Les autres durées ne changent pas. Quelle est la conséquence ?",
      options: [
        "La fin ne bouge pas, car les autres tâches ont de la marge",
        "La fin du chantier est repoussée de 2 jours",
        "Seule la tâche suivante est décalée, pas la fin du chantier",
        "La fin est repoussée de 1 jour, car le retard se partage"
      ],
      answer: 1,
      correction: "Les tâches du chemin critique n'ont aucune marge : le retard se transmet entièrement jusqu'à la fin. La marge des autres tâches ne peut pas l'absorber, car elles ne sont pas sur ce chemin."
    },
    {
      q: "Une tâche dure 4 jours. Elle peut commencer au plus tôt au jour 12 et doit finir au plus tard au jour 20. Quelle est sa marge totale ?",
      options: ["8 jours", "3 jours", "16 jours", "4 jours"],
      answer: 3,
      correction: "Elle peut commencer au plus tard au jour 16, soit 20 moins 4. La marge vaut 16 moins 12, donc 4 jours. Répondre 8 jours revient à oublier la durée de la tâche."
    },
    {
      q: "Une tâche demande 84 heures de travail. Trois compagnons travaillent 7 heures par jour. Combien de jours dure-t-elle ?",
      options: ["4 jours", "12 jours", "28 jours", "36 jours"],
      answer: 0,
      correction: "L'équipe fournit 3 fois 7, soit 21 heures par jour :$$d = \\dfrac{84}{21} = 4\\ \\text{jours}$$12 jours correspond à un compagnon seul. 28 vient d'une division par l'effectif seulement."
    },
    {
      q: "Une entreprise de chauffage va creuser une tranchée pour un réseau de chaleur. Qui adresse la DICT aux exploitants de réseaux ?",
      options: [
        "Le maître d'ouvrage du projet",
        "Le coordonnateur de sécurité du chantier",
        "L'entreprise qui exécute la tranchée",
        "Le service de l'eau de la commune"
      ],
      answer: 2,
      correction: "La DICT vient de celui qui exécute les travaux, y compris s'il est sous-traitant. Le responsable du projet envoie une autre déclaration, plus tôt : la DT."
    },
    {
      q: "Malgré une relance, l'exploitant d'une conduite de gaz n'a pas répondu à la DICT. L'équipe est sur place. Que faire ?",
      options: [
        "Creuser à la main, avec un compagnon qui surveille",
        "Reporter les travaux et alerter le maître d'ouvrage",
        "Creuser, car l'absence de réponse vaut accord",
        "Creuser en suivant les plans d'un chantier voisin"
      ],
      answer: 1,
      correction: "Le gaz est un réseau sensible pour la sécurité. Sans réponse de son exploitant, les travaux ne commencent pas. L'absence de réponse n'est jamais un accord pour un tel réseau."
    },
    {
      q: "On relève 96 m de tube sur les plans et on compte 8 % de chutes. Le tube est vendu en barres de 6 m. Combien de barres commander ?",
      options: ["16 barres", "17 barres", "18 barres", "104 barres"],
      answer: 2,
      correction: "Avec les chutes, il faut 103,68 m :$$N = \\dfrac{103{,}68}{6} = 17{,}28$$On arrondit à 18. Avec 17 barres, il manquerait du tube. 16 barres oublie les chutes et 104 est une longueur en mètres."
    },
    {
      q: "Le chantier dure quatre mois. Pourquoi éviter de faire livrer tous les radiateurs le premier jour ?",
      options: [
        "Le fournisseur ne peut livrer qu'un appareil à la fois",
        "Un radiateur stocké doit être de nouveau éprouvé en usine",
        "Le planning interdit les livraisons avant les essais",
        "Le stock prend de la place et risque le vol ou la casse"
      ],
      answer: 3,
      correction: "Un matériel livré trop tôt gêne les équipes, s'abîme, peut être volé et se paie avant d'être utile. On échelonne les livraisons selon l'avancement, avec une réserve de quelques jours."
    },
    {
      q: "Un ventilateur arrive avec un carton enfoncé. Le livreur attend une signature. Quelle est la bonne conduite ?",
      options: [
        "Contrôler et écrire des réserves précises sur le bon de livraison",
        "Signer sans rien écrire, puis téléphoner au fournisseur le soir",
        "Signer avec la mention « sous réserve de déballage »",
        "Poser le ventilateur, puis juger de son état pendant les essais"
      ],
      answer: 0,
      correction: "Des réserves précises décrivent le dommage au moment de la livraison et permettent un recours. Une mention générale comme « sous réserve de déballage » ne décrit rien : elle ne prouve pas que le dommage date du transport. On confirme ensuite les réserves au transporteur, par lettre recommandée, dans les trois jours."
    },
    {
      q: "Deux tâches C et D doivent être finies avant E. C finit au plus tôt au jour 9 et D au jour 13. Quand E peut-elle commencer au plus tôt ?",
      options: ["Au jour 9", "Au jour 13", "Au jour 11", "Au jour 22"],
      answer: 1,
      correction: "E attend que les deux tâches soient terminées : c'est la plus tardive qui commande. Le jour 9 oublie D. Additionner donne 22, alors que C et D se déroulent en même temps."
    }
  ],

  exercices: [
    {
      titre: "Combien de barres commander ?",
      source: null,
      generate() {
        const c = pick([
          { t: "Lina prépare la commande des tubes en acier d'une sous-station de chauffage", b: 6, l: [60, 210], fin: "Le quantitatif du réseau" },
          { t: "Hugo prépare la commande des tubes en cuivre d'un immeuble de logements", b: 5, l: [70, 240], fin: "Le quantitatif des colonnes d'eau chaude" },
          { t: "Sarah prépare la commande des gaines circulaires d'un atelier", b: 3, l: [40, 120], fin: "Le quantitatif du réseau de soufflage" }
        ]);
        let L, p, tot, n;
        do {
          L = rand(c.l[0], c.l[1]); p = pick([5, 8, 10, 12]);
          tot = L * (100 + p) / 100; n = Math.ceil(tot / c.b - 1e-9);
        } while (Math.ceil(L / c.b - 1e-9) === n || Math.floor(tot / c.b) === n);
        return {
          statement: `${c.t}. ${c.fin} donne ${L} m, mesurés sur les plans. L'entreprise prévoit ${p} % de chutes sur ce type de chantier. Le fournisseur vend uniquement des longueurs entières de ${c.b} m.<br/><br/><strong>Combien de longueurs de ${c.b} m faut-il commander ?</strong>`,
          answer: n, tolerance: 0.4, unit: 'longueurs',
          pieges: [Math.ceil(L / c.b - 1e-9), Math.floor(tot / c.b)],
          hint: "Ajoute d'abord les chutes à la longueur du plan. Divise ensuite par la longueur vendue, puis demande-toi dans quel sens arrondir.",
          solution: [
            `Longueur avec les chutes :$$${L} \\times ${fr(1 + p / 100, 2)} = ${fr(tot, 2)}\\ \\text{m}$$`,
            `Nombre de longueurs :$$N = \\dfrac{${fr(tot, 2)}}{${c.b}} \\approx ${fr(tot / c.b, 2)}$$`,
            `On arrondit à l'entier supérieur, sinon il manquerait du matériel : il faut commander ${n} longueurs.`
          ]
        };
      }
    },
    {
      titre: "Durée d'une tâche",
      source: null,
      generate() {
        const c = pick([
          { t: "Le conducteur de travaux planifie la pose de tubes en acier dans un collège", u: "m de tube", tu: [0.4, 0.5, 0.6], q: [150, 400] },
          { t: "La cheffe de chantier planifie la pose de gaines rectangulaires dans un cinéma", u: "m² de gaine", tu: [0.8, 0.9, 1.1], q: [80, 220] },
          { t: "Le conducteur de travaux planifie le calorifugeage des réseaux d'une clinique", u: "m de tube isolé", tu: [0.2, 0.25, 0.3], q: [250, 600] }
        ]);
        const h = 7;
        let q, tu, n, H, x, d;
        do {
          q = 10 * rand(c.q[0] / 10, c.q[1] / 10); tu = pick(c.tu); n = rand(2, 4);
          H = q * tu; x = H / (n * h); d = Math.ceil(x - 1e-9);
        } while (d < 5 || d - x < 0.1 || Math.floor(x) === d || Math.abs(H / h - d) < 1);
        return {
          statement: `${c.t}. Le quantitatif indique ${q} ${c.u}. D'après les chantiers passés, l'entreprise compte ${nb(tu, 2)} h de travail par unité. L'équipe comprend ${n} compagnons, qui travaillent chacun ${h} h par jour.<br/><br/>La tâche doit occuper un nombre entier de jours sur le planning.<br/><br/><strong>Quelle durée inscrire, en jours ouvrés, arrondie au jour supérieur ?</strong>`,
          answer: d, tolerance: 0.4, unit: 'jours',
          pieges: [Math.ceil(H / h - 1e-9), Math.floor(x), Math.ceil(H / n - 1e-9)],
          hint: "Calcule d'abord le nombre total d'heures. Cherche ensuite combien d'heures l'équipe entière fournit en une journée.",
          solution: [
            `Heures de travail :$$${q} \\times ${fr(tu, 2)} = ${fr(H, 1)}\\ \\text{h}$$`,
            `Heures fournies par l'équipe en un jour :$$${n} \\times ${h} = ${n * h}\\ \\text{h}$$`,
            `Durée de la tâche :$$d = \\dfrac{${fr(H, 1)}}{${n * h}} \\approx ${fr(x, 1)}\\ \\text{jours}$$`,
            `On inscrit ${d} jours ouvrés sur le planning.`
          ]
        };
      }
    },
    {
      titre: "Trouver la durée d'un chantier",
      source: null,
      generate() {
        const c = pick([
          { t: "On rénove la chaufferie d'une piscine", a: "dépose", b: "maçonnerie du socle", c: "pose de la chaudière", d: "tuyauterie", e: "raccordement et essais" },
          { t: "On remplace la centrale d'air d'un théâtre", a: "dépose", b: "renfort de la charpente", c: "pose de la centrale", d: "réseau de gaines", e: "raccordement et essais" },
          { t: "On installe une pompe à chaleur dans une mairie", a: "installation du chantier", b: "dalle extérieure", c: "pose de la machine", d: "réseau intérieur", e: "raccordement et essais" }
        ]);
        let a, b, cc, d, e;
        do { a = rand(1, 4); b = rand(2, 6); cc = rand(1, 4); d = rand(3, 11); e = rand(2, 4); } while (b + cc === d || a + e + Math.min(b + cc, d) < 6);
        const haut = b + cc, T = a + Math.max(haut, d) + e, autre = a + Math.min(haut, d) + e, somme = a + b + cc + d + e;
        const crit = haut > d ? 'A, B, C, E' : 'A, D, E';
        return {
          statement: `${c.t}. Le planning compte cinq tâches :<br/>A, ${c.a} : ${a} j ;<br/>B, ${c.b} : ${b} j, après A ;<br/>C, ${c.c} : ${cc} j, après B ;<br/>D, ${c.d} : ${d} j, après A ;<br/>E, ${c.e} : ${e} j, après C et D.<br/><br/>Une équipe différente s'occupe de D, qui peut avancer en même temps que B et C.<br/><br/><strong>Quelle est la durée minimale du chantier, en jours ouvrés ?</strong>`,
          answer: T, tolerance: 0.4, unit: 'jours',
          pieges: [somme, autre],
          hint: "Deux chemins mènent de A à E : l'un passe par B et C, l'autre par D. Calcule la durée de chacun. E attend le plus lent.",
          solution: [
            `Chemin A, B, C, E :$$${a} + ${b} + ${cc} + ${e} = ${a + haut + e}\\ \\text{jours}$$`,
            `Chemin A, D, E :$$${a} + ${d} + ${e} = ${a + d + e}\\ \\text{jours}$$`,
            `Le plus long fixe la durée du chantier : ${T} jours ouvrés. Le chemin critique est ${crit}.`
          ]
        };
      }
    },
    {
      titre: "Jour limite de commande",
      source: null,
      generate() {
        const c = pick([
          { m: "la centrale de traitement d'air", l: "d'un gymnase", s: [5, 9] },
          { m: "le groupe d'eau glacée", l: "d'un laboratoire", s: [6, 10] },
          { m: "l'échangeur à plaques", l: "d'une sous-station", s: [3, 6] }
        ]);
        const s = rand(c.s[0], c.s[1]), r = rand(3, 8), rep = rand(6, 25), J = 5 * s + r + rep;
        return {
          statement: `Le marché de rénovation ${c.l} vient d'être signé. Le planning compte les jours ouvrés à partir de cette signature, avec 5 jours ouvrés par semaine. D'après ce planning, ${c.m} doit être sur le chantier au jour ${J}.<br/><br/>Le fournisseur annonce ${s} semaines de délai après la commande. Le conducteur de travaux garde ${r} jours ouvrés de réserve.<br/><br/><strong>À quel jour ouvré du planning faut-il commander, au plus tard ?</strong>`,
          answer: rep, tolerance: 0.4, unit: 'jour',
          pieges: [J - 5 * s, J - 7 * s - r, J - s - r],
          hint: "Convertis le délai en jours ouvrés, puis remonte le temps depuis le jour du besoin. La réserve se retire aussi.",
          solution: [
            `Délai de livraison en jours ouvrés :$$${s} \\times 5 = ${5 * s}\\ \\text{jours}$$`,
            `On remonte depuis le jour du besoin :$$\\begin{aligned} J_{\\text{commande}} &= ${J} - ${5 * s} - ${r} \\\\[4pt] J_{\\text{commande}} &= ${rep} \\end{aligned}$$`,
            `La commande doit partir au plus tard au jour ${rep} du planning. La validation du matériel par le client doit donc être obtenue avant.`
          ]
        };
      }
    },
    {
      titre: "Moins-disant ou mieux-disant ?",
      type: 'libre',
      source: "D'après le sujet de BTS FED, session 2020",
      enonce: "Une entreprise consulte deux fournisseurs pour les ventilo-convecteurs d'un immeuble de bureaux. Les appareils doivent être sur le chantier dans 6 semaines.<br/><br/>Le fournisseur 1 propose 18 400 € de matériel, 950 € de transport et 9 semaines de délai. Le fournisseur 2 propose 19 900 €, transport compris, et 5 semaines de délai. Les deux matériels respectent le cahier des charges et ont la même garantie. Chaque semaine de retard coûterait 1 200 € à l'entreprise.<br/><br/><strong>1. Que désignent les expressions « moins-disant » et « mieux-disant » ?<br/>2. Qui est le moins-disant ici, transport compris ?<br/>3. Quel fournisseur recommandes-tu ? Justifie avec un calcul.</strong>",
      correction: [
        "<strong>1.</strong> Le moins-disant est celui qui propose le prix le plus bas.<br/><br/>Le mieux-disant est celui qui propose la meilleure offre globale : prix, qualité, délai, garanties.",
        "<strong>2.</strong> Coût du fournisseur 1, transport compris :$$18\\,400 + 950 = 19\\,350\\ \\text{€}$$Le fournisseur 2 demande 19 900 €. Le fournisseur 1 est donc le moins-disant, avec 550 € d'écart.",
        "<strong>3.</strong> Le fournisseur 1 livrerait avec 3 semaines de retard :$$\\begin{aligned} C_1 &= 19\\,350 + 3 \\times 1\\,200 \\\\[4pt] C_1 &= 22\\,950\\ \\text{€} \\end{aligned}$$Le fournisseur 2 livre dans les temps et coûte 19 900 €. C'est le mieux-disant : je le recommande."
      ]
    },
    {
      titre: "Une tranchée devant une crèche",
      type: 'libre',
      source: null,
      enonce: "Une entreprise doit raccorder une crèche à un réseau de chaleur. Les travaux comprennent une tranchée sous le trottoir. Des réseaux de gaz, d'électricité et d'eau passent dans la rue. Le maître d'ouvrage a déjà envoyé sa DT.<br/><br/>L'équipe voudrait commencer dans trois jours. La DICT n'est pas encore partie.<br/><br/><strong>1. Pourquoi la DT ne suffit-elle pas ?<br/>2. L'équipe peut-elle commencer dans trois jours ?<br/>3. Cite deux autres points à régler avant d'ouvrir la tranchée.</strong>",
      correction: [
        "<strong>1.</strong> La DT est faite par le responsable du projet pendant la préparation. Elle sert à connaître les réseaux présents et à adapter le projet.<br/><br/>L'entreprise qui creuse doit faire sa propre déclaration, la DICT, avec sa méthode et ses dates. Les exploitants lui répondent avec les plans et les consignes de sécurité.",
        "<strong>2.</strong> Non. Un exploitant dispose de 7 jours pour répondre à une DICT dématérialisée, et de 9 jours sinon, jours fériés non compris. Les travaux ne commencent pas avant les réponses. Si un exploitant ne répond pas, on le relance par lettre recommandée.",
        "<strong>3.</strong> Plusieurs réponses conviennent :<br/>obtenir l'autorisation du gestionnaire de la voirie pour occuper le trottoir ;<br/>faire marquer au sol le tracé des réseaux ;<br/>vérifier que le personnel concerné possède l'autorisation d'intervention à proximité des réseaux (AIPR) ;<br/>prévoir le balisage et le passage des piétons."
      ]
    }
  ],

  probleme: {
    context: "Une entreprise rénove le chauffage d'une école pendant l'été. Elle a prévu six tâches :<br/>A, dépose : 3 jours ;<br/>B, percements et supports : 4 jours, après A ;<br/>C, tuyauterie : durée à calculer, après B ;<br/>D, pose des radiateurs : 5 jours, après B ;<br/>E, raccordement et rinçage : 3 jours, après C et D ;<br/>F, essais : 2 jours, après E.<br/><br/>La tuyauterie représente 240 m de tube sur les plans. On compte 10 % de chutes et des barres de 6 m. Le temps de pose est de 0,5 h par mètre du plan. Trois compagnons s'en occupent, 7 h par jour. Une autre équipe pose les radiateurs.<br/><br/>Le fournisseur livre les radiateurs en 4 semaines de 5 jours ouvrés. On garde 5 jours ouvrés de réserve.",
    tasks: [
      "Calculer le nombre de barres à commander et la durée de la tâche C, en jours entiers.",
      "Trouver la durée du chantier, le chemin critique et la marge de la tâche D.",
      "Calculer le jour limite de commande des radiateurs, par rapport au démarrage du chantier.",
      "Les radiateurs arrivent avec 3 jours de retard sur le début prévu de D. Quelle est la conséquence sur la fin du chantier ?"
    ],
    solutions: [
      "Nombre de barres :$$N = \\dfrac{240 \\times 1{,}10}{6} = 44\\ \\text{barres}$$Durée de la tuyauterie :$$d = \\dfrac{240 \\times 0{,}5}{3 \\times 7} \\approx 5{,}7\\ \\text{jours}$$On inscrit 6 jours.",
      "A va du jour 0 au jour 3, B du jour 3 au jour 7, C du jour 7 au jour 13 et D du jour 7 au jour 12.<br/><br/>E attend la fin de C : elle va du jour 13 au jour 16. F va du jour 16 au jour 18.<br/><br/>Le chantier dure 18 jours ouvrés. Le chemin critique est A, B, C, E, F.<br/><br/>D peut commencer au plus tard au jour 8, soit 13 moins 5. Sa marge est de 1 jour.",
      "Les radiateurs sont utiles au jour 7 :$$J_{\\text{commande}} = 7 - 20 - 5 = -18$$La commande part au plus tard 18 jours ouvrés avant le démarrage du chantier.",
      "D commence au jour 10 et finit au jour 15, au lieu du jour 12. La tâche E devait commencer au jour 13.<br/><br/>La marge de D absorbe 1 jour sur les 3. Le chantier finit donc 2 jours plus tard, au jour 20. D est devenue critique."
    ],
    finalAnswer: "Il faut 44 barres et 6 jours de tuyauterie. Le chantier dure 18 jours ouvrés, avec 1 jour de marge pour les radiateurs. Ils se commandent au plus tard 18 jours ouvrés avant le démarrage. Un retard de livraison de 3 jours repousse la fin de 2 jours."
  }
});
