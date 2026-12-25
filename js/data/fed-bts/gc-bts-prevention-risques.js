/* =========================================================
   Spark Learning – data/fed-bts/gc-bts-prevention-risques.js
   Génie climatique : prévention des risques sur chantier
   ========================================================= */

window.MODULES.push({
  id: 'gc-bts-prevention-risques',
  level: 3, subject: 'fed',
  programmes: ['fed', 'gcb'],
  title: "Prévenir les risques sur un chantier",
  subtitle: "Évaluation des risques, PGC, PPSPS, travail en hauteur et déchets",
  keywords: ['Évaluation des risques', 'PGC', 'PPSPS', 'Plan de prévention', 'Travail en hauteur', 'Déchets de chantier'],

  cours: {
    intro: "Remplacer une centrale d'air en toiture, c'est travailler près du vide, sous une grue, à côté d'autres entreprises. Aucun de ces dangers n'est lié à la thermique, et pourtant ils peuvent tuer.<br/><br/>La prévention se prépare avant le chantier. Elle suit un ordre précis et laisse des traces écrites.",
    principe: "<strong>Un ordre à respecter.</strong> On cherche d'abord à éviter le risque. S'il reste un risque, on l'évalue, on le combat à la source, on remplace ce qui est dangereux par ce qui l'est moins. La protection collective passe avant la protection individuelle.<br/><br/><strong>Dans chaque entreprise.</strong> L'employeur évalue les risques et les écrit dans le document unique. C'est obligatoire dès le premier salarié.<br/><br/><strong>Sur un chantier de bâtiment à plusieurs entreprises.</strong> Le maître d'ouvrage désigne un coordonnateur de sécurité et de protection de la santé (SPS). Si le chantier est assez important, ou s'il comporte des risques particuliers comme une chute de plus de 3 m, le coordonnateur établit un plan général de coordination (PGC). Chaque entreprise y répond avec son plan particulier, le PPSPS.<br/><br/><strong>Dans un établissement en activité.</strong> Une entreprise extérieure vient travailler chez un client, par exemple pour une maintenance. Les deux employeurs font une inspection commune et analysent les risques nés de leur présence simultanée. Ils en tirent un plan de prévention.<br/><br/><strong>Après les travaux.</strong> Les déchets sont triés, confiés à des filières autorisées et suivis par écrit.",
    diagram: {
      title: "Garde-corps : les trois protections",
      svg: `
        <svg viewBox="0 0 360 236" role="img" aria-labelledby="prv-t prv-d">
          <title id="prv-t">Garde-corps avec main courante, lisse intermédiaire et plinthe</title>
          <desc id="prv-d">Vue de face d'un garde-corps posé sur un plancher. La main courante est entre 1 mètre et 1 mètre 10. La lisse intermédiaire est à mi-hauteur. La plinthe, au ras du plancher, mesure de 10 à 15 centimètres.</desc>
          <path class="trait-doux" d="M112 44V200M246 44V200"/>
          <path class="trait" d="M106 46h146v8h-146zM106 120h146v8h-146zM106 181h146v19h-146z"/>
          <path class="axe" d="M70 200H262M70 208H262M70 200V208M262 200V208"/>
          <path class="pointille" d="M78 46H104"/>
          <path class="trait-doux" d="M84 48V198M80.500 55L84 47L87.500 55M80.500 191L84 199L87.500 191"/>
          <text class="texte" x="72" y="118" font-size="13" text-anchor="end">1 m à</text>
          <text class="texte" x="72" y="135" font-size="13" text-anchor="end">1,10 m</text>
          <text class="accent" x="262" y="55" font-size="13">Main courante</text>
          <text class="accent" x="262" y="121" font-size="13">Lisse</text>
          <text class="accent" x="262" y="138" font-size="13">à mi-hauteur</text>
          <text class="accent" x="262" y="180" font-size="13">Plinthe</text>
          <text class="texte" x="270" y="197" font-size="13">10 à 15 cm</text>
          <text class="texte-doux" x="166" y="228" font-size="13" text-anchor="middle">Plancher de travail</text>
        </svg>`,
      caption: "La main courante et la lisse retiennent une personne. La plinthe retient les outils et les objets."
    },
    definitions: [
      { term: "Danger et risque", def: "Un danger peut causer un dommage : une trémie ouverte. Le risque combine la probabilité du dommage et sa gravité, quand une personne est exposée au danger." },
      { term: "Document unique (DUERP)", def: "Inventaire écrit des risques de l'entreprise, par unité de travail. L'employeur le tient à jour, au moins chaque année à partir de 11 salariés." },
      { term: "Coordonnateur SPS", def: "Personne désignée par le maître d'ouvrage pour prévenir les risques liés à la présence de plusieurs entreprises, simultanée ou successive." },
      { term: "PGC", def: "Plan général de coordination. Écrit par le coordonnateur dès la conception et joint à la consultation des entreprises, il fixe les mesures communes du chantier." },
      { term: "PPSPS", def: "Plan particulier de sécurité et de protection de la santé. Chaque entreprise, sous-traitant compris, y décrit ses modes opératoires, ses risques et ses protections sur un chantier soumis à PGC." },
      { term: "Plan de prévention", def: "Mesures décidées en commun par le client qui accueille les travaux et l'entreprise extérieure, après une visite commune des lieux." },
      { term: "Bordereau de suivi", def: "Document qui suit un déchet dangereux du chantier jusqu'à son traitement. Il se remplit en ligne." }
    ],
    formulas: [
      { tex: "V = \\sum n_i \\times d_i", legende: "$V$ : volume de travail (hommes-jours)<br/>$n_i$ : effectif moyen pendant la phase $i$<br/>$d_i$ : durée de la phase $i$ (jours ouvrés)<br/>Le maître d'ouvrage fait une déclaration préalable au-delà de 500 hommes-jours, ou si le chantier dépasse à la fois 30 jours ouvrés et 20 personnes à un moment donné." },
      { tex: "C = G \\times F", legende: "$C$ : niveau de risque<br/>$G$ : note de gravité<br/>$F$ : note de fréquence ou de probabilité<br/>Chaque entreprise définit ses propres échelles dans son document unique." },
      { tex: "V_{\\text{benne}} = V_{\\text{place}} \\times k", legende: "$V_{\\text{benne}}$ : volume des gravats une fois démolis (m³)<br/>$V_{\\text{place}}$ : volume avant démolition (m³)<br/>$k$ : coefficient de foisonnement, supérieur à 1" }
    ],
    method: {
      title: "Traiter un risque de chantier",
      steps: [
        "Décrire la situation réelle : la tâche, le lieu, les personnes exposées et les autres entreprises présentes.",
        "Chercher à supprimer le risque, par exemple en assemblant les gaines au sol.",
        "Si le risque demeure, choisir une protection collective : garde-corps, échafaudage, filet.",
        "Ajouter une protection individuelle seulement si la protection collective est impossible ou insuffisante.",
        "Écrire les mesures dans le bon document et les expliquer à l'équipe.",
        "Vérifier sur place et corriger dès que la situation change."
      ]
    },
    example: {
      statement: "Trois entreprises remplacent des centrales d'air sur le toit d'un collège, à 9 m de hauteur, en trois phases successives : 5 personnes pendant 12 jours, 14 personnes pendant 25 jours, puis 6 personnes pendant 20 jours.<br/><br/>Le maître d'ouvrage doit-il faire une déclaration préalable ? Quels documents de sécurité faut-il ?",
      steps: [
        "Volume de travail :$$\\begin{aligned} V &= 5 \\times 12 + 14 \\times 25 + 6 \\times 20 \\\\[4pt] V &= 60 + 350 + 120 \\\\[4pt] V &= 530\\ \\text{hommes-jours} \\end{aligned}$$",
        "Le volume dépasse 500 hommes-jours. La déclaration préalable est obligatoire, même si l'effectif ne dépasse jamais 20 personnes.",
        "Plusieurs entreprises interviennent : il faut un coordonnateur SPS. Le chantier est soumis à déclaration, donc à un PGC. Chacune des trois entreprises établit son PPSPS."
      ],
      answer: "Oui, le chantier représente 530 hommes-jours. Il faut une déclaration préalable, un PGC et trois PPSPS."
    },
    piege: "<strong>Commencer par le harnais.</strong> Le harnais ne supprime pas la chute : il l'arrête, et il faut ensuite secourir la personne suspendue.<br/><br/>On cherche d'abord à éviter le travail en hauteur, puis à installer une protection collective. Le harnais vient en dernier. Une personne protégée seulement par un système d'arrêt de chute ne travaille jamais seule.",
    recap: [
      "Éviter, évaluer, combattre à la source, protéger collectivement, puis individuellement.",
      "Le PGC est écrit par le coordonnateur SPS. Le PPSPS est écrit par chaque entreprise du chantier.",
      "Le plan de prévention concerne une entreprise extérieure qui intervient dans un établissement en activité.",
      "Un garde-corps comprend une main courante entre 1 m et 1,10 m, une lisse à mi-hauteur et une plinthe de 10 à 15 cm.",
      "Les déchets sont triés par matière. Les déchets dangereux et les fluides récupérés sont suivis par un bordereau."
    ]
  },

  quiz: [
    {
      q: "Une entreprise de maintenance vient changer des filtres dans une usine qui continue de produire. Quel document organise la prévention entre les deux employeurs ?",
      options: ["Le plan de prévention", "Le PPSPS du mainteneur", "Le PGC de l'usine", "Le document unique de l'usine"],
      answer: 0,
      correction: "Le plan de prévention traite les risques créés par la rencontre de deux activités dans un établissement. Le PPSPS et le PGC concernent un chantier de bâtiment coordonné. Le document unique ne concerne que les risques d'une seule entreprise."
    },
    {
      q: "Sur un chantier où interviennent plusieurs entreprises, qui désigne le coordonnateur SPS ?",
      options: ["L'inspection du travail", "L'entreprise du lot principal", "Le maître d'ouvrage", "Le conducteur de travaux"],
      answer: 2,
      correction: "La coordination est une obligation du maître d'ouvrage, celui pour qui l'ouvrage est construit. L'entreprise principale applique les mesures décidées, elle ne choisit pas le coordonnateur."
    },
    {
      q: "Un sous-traitant calorifuge des tubes sur un chantier soumis à PGC. Que doit-il fournir au coordonnateur ?",
      options: [
        "Rien, car le PPSPS du lot principal le couvre déjà",
        "Son propre PPSPS, avant de commencer ses travaux",
        "Une copie du PGC signée par tous ses salariés",
        "Un plan de prévention signé avec le lot principal"
      ],
      answer: 1,
      correction: "Chaque entreprise du chantier établit son PPSPS, y compris les sous-traitants, car ses risques et ses méthodes lui sont propres. Le PPSPS du titulaire ne décrit pas le travail du sous-traitant."
    },
    {
      q: "On doit poser une gaine à 5 m de hauteur dans un hall. Quelle mesure faut-il étudier en premier ?",
      options: [
        "Donner un harnais à chaque compagnon",
        "Poser un panneau qui signale la chute",
        "Choisir les compagnons les plus habitués",
        "Assembler les tronçons de gaine au sol"
      ],
      answer: 3,
      correction: "Assembler au sol supprime une grande partie du travail en hauteur : on évite le risque. Le harnais, réflexe fréquent, ne fait que limiter les conséquences d'une chute."
    },
    {
      q: "À quelle hauteur se place la main courante d'un garde-corps ?",
      options: ["Entre 0,80 m et 0,90 m", "Entre 1 m et 1,10 m", "Entre 1,20 m et 1,30 m", "Entre 1,40 m et 1,50 m"],
      answer: 1,
      correction: "Le code du travail demande une hauteur de 1 m à 1,10 m, avec une lisse intermédiaire à mi-hauteur et une plinthe de 10 à 15 cm. Plus bas, le corps pourrait basculer par-dessus."
    },
    {
      q: "Un compagnon veut poser des tubes pendant deux jours, debout sur une échelle. Un échafaudage roulant est disponible. Que lui répondre ?",
      options: [
        "D'accord, si un collègue tient le pied de l'échelle",
        "D'accord, s'il porte un casque et des chaussures",
        "Il doit utiliser l'échafaudage, pas l'échelle",
        "Il doit prendre un escabeau à la place"
      ],
      answer: 2,
      correction: "Une échelle ou un escabeau sert à accéder à une zone, pas à y travailler. L'exception ne vaut que si un équipement collectif est techniquement impossible, ou si le risque est faible et la tâche courte et non répétitive. Ici, la tâche dure deux jours et l'échafaudage est là."
    },
    {
      q: "Une entreprise note ses risques avec $C = G \\times F$. Quel risque traiter en premier ?",
      options: [
        "Chute de hauteur : G = 4 et F = 3",
        "Bruit : G = 2 et F = 5",
        "Brûlure : G = 3 et F = 3",
        "Coupure : G = 1 et F = 5"
      ],
      answer: 0,
      correction: "Les niveaux sont 12 pour la chute, 10 pour le bruit, 9 pour la brûlure et 5 pour la coupure. Regarder seulement la fréquence mettrait le bruit et la coupure en tête."
    },
    {
      q: "On dépose un climatiseur et on récupère son fluide frigorigène dans une bouteille. Comment suivre ce déchet ?",
      options: [
        "Avec le bon de livraison du nouvel appareil",
        "Avec une ligne dans le PPSPS du chantier",
        "Avec une photo de la bouteille pesée",
        "Avec un bordereau de suivi en ligne"
      ],
      answer: 3,
      correction: "Le bordereau dématérialisé suit le fluide récupéré jusqu'à son traitement et identifie chaque acteur. Une photo ou une ligne dans un plan de sécurité ne prouve pas où le fluide est allé."
    },
    {
      q: "Un technicien est retenu seulement par un système d'arrêt de chute. Peut-il travailler seul sur la toiture ?",
      options: [
        "Oui, si son harnais a été vérifié dans l'année",
        "Non, car il doit pouvoir être secouru très vite",
        "Oui, si l'intervention dure moins d'une heure",
        "Non, sauf s'il garde un téléphone sur lui"
      ],
      answer: 1,
      correction: "Le code du travail interdit de laisser seule une personne équipée d'un système d'arrêt de chute. Après une chute, elle reste suspendue et doit être secourue rapidement. La vérification du harnais est nécessaire, mais elle ne remplace pas une seconde personne."
    }
  ],

  exercices: [
    {
      titre: "Volume de travail d'un chantier",
      source: null,
      generate() {
        const c = pick([
          { t: "Une commune fait rénover la chaufferie et le réseau de chauffage d'un groupe scolaire", p: ['la dépose', 'la pose des réseaux', 'les finitions et essais'] },
          { t: "Un hôtel fait installer une climatisation dans toutes ses chambres", p: ['les percements', 'la pose des appareils', 'les habillages et essais'] },
          { t: "Un syndicat de copropriété fait remplacer la ventilation de trois immeubles", p: ['l\'installation du chantier', 'le remplacement des gaines', 'les réglages et le repli'] }
        ]);
        let n1, n2, n3, d1, d2, d3, V, bloc;
        do {
          n1 = rand(3, 7); n2 = rand(8, 16); n3 = rand(3, 7);
          d1 = rand(8, 18); d2 = rand(18, 45); d3 = rand(8, 18);
          V = n1 * d1 + n2 * d2 + n3 * d3; bloc = n2 * (d1 + d2 + d3);
        } while (Math.abs(V - 500) < 15);
        const suite = V > 500
          ? "Le volume dépasse 500 hommes-jours : le maître d'ouvrage doit faire une déclaration préalable."
          : "Le volume ne dépasse pas 500 hommes-jours. L'effectif ne dépasse jamais 20 personnes. Aucun des deux critères de la déclaration préalable n'est donc atteint.";
        return {
          statement: `${c.t}. Plusieurs entreprises interviennent en trois phases successives :<br/>${c.p[0]} : ${n1} personnes pendant ${d1} jours ;<br/>${c.p[1]} : ${n2} personnes pendant ${d2} jours ;<br/>${c.p[2]} : ${n3} personnes pendant ${d3} jours.<br/><br/>Le maître d'ouvrage veut savoir s'il dépasse le seuil de 500 hommes-jours, qui impose une déclaration préalable.<br/><br/><strong>Quel est le volume de travail du chantier, en hommes-jours ?</strong>`,
          answer: V, tolerance: 1, unit: 'hommes-jours',
          pieges: [bloc, (n1 + n2 + n3) * (d1 + d2 + d3)],
          hint: "Calcule le volume de chaque phase séparément, avec son propre effectif, puis additionne.",
          solution: [
            `Volume de chaque phase :$$\\begin{aligned} ${n1} \\times ${d1} &= ${n1 * d1} \\\\[4pt] ${n2} \\times ${d2} &= ${n2 * d2} \\\\[4pt] ${n3} \\times ${d3} &= ${n3 * d3} \\end{aligned}$$`,
            `Total :$$V = ${n1 * d1} + ${n2 * d2} + ${n3 * d3} = ${V}\\ \\text{hommes-jours}$$`,
            suite
          ]
        };
      }
    },
    {
      titre: "Faut-il écrire le plan de prévention ?",
      source: null,
      generate() {
        const c = pick([
          { t: "Une entreprise assure l'entretien des centrales d'air d'une usine agroalimentaire", v: [12, 24] },
          { t: "Une entreprise entretient les groupes froids d'une plateforme logistique", v: [10, 24] },
          { t: "Une entreprise suit la chaufferie et les réseaux d'un hôpital", v: [18, 50] }
        ]);
        let n, h, v, H;
        do { n = rand(2, 3); h = rand(4, 8); v = rand(c.v[0], c.v[1]); H = n * h * v; } while (Math.abs(H - 400) < 12);
        const fin = H >= 400
          ? "Le total atteint 400 h sur douze mois : le plan de prévention doit être écrit, avant le début des travaux."
          : "Le total reste sous 400 h. Le plan de prévention devra quand même être écrit si l'intervention comporte un des travaux dangereux de la liste officielle, par exemple près de pièces nues sous tension au-delà de la très basse tension.";
        return {
          statement: `${c.t}, qui reste en activité pendant les visites. Le contrat prévoit ${v} visites en douze mois. À chaque visite, ${n} techniciens travaillent ${h} h chacun.<br/><br/>Le client et l'entreprise ont fait l'inspection commune des lieux. Le plan de prévention doit être écrit dès que l'opération atteint 400 h de travail sur douze mois au plus.<br/><br/><strong>Combien d'heures de travail le contrat représente-t-il en douze mois, en heures ?</strong>`,
          answer: H, tolerance: 1, unit: 'h',
          pieges: [h * v, n * v],
          hint: "Compte les heures de toutes les personnes, pas seulement la durée de présence sur le site.",
          solution: [
            `Heures de travail pour une visite :$$${n} \\times ${h} = ${n * h}\\ \\text{h}$$`,
            `Heures de travail en douze mois :$$${n * h} \\times ${v} = ${H}\\ \\text{h}$$`,
            fin
          ]
        };
      }
    },
    {
      titre: "Nombre de bennes à prévoir",
      source: null,
      generate() {
        const c = pick([
          { t: "Pour passer un réseau de chauffage au sol, une équipe démolit la chape d'un ancien magasin", q: 'La chape', v: [14, 40] },
          { t: "Pour agrandir une chaufferie, une équipe démolit des murs en maçonnerie", q: 'La maçonnerie à démolir', v: [15, 45] },
          { t: "Pour installer une pompe à chaleur, une équipe démolit une ancienne dalle en béton", q: 'La dalle', v: [14, 36] }
        ]);
        let v, k, b, tot, x, n;
        do {
          v = rand(c.v[0], c.v[1]); k = pick([1.3, 1.4, 1.5]); b = pick([5, 6, 8]);
          tot = parseFloat((v * k).toFixed(1)); x = tot / b; n = Math.ceil(x - 1e-9);
        } while (n < 4 || Math.ceil(v / b - 1e-9) === n || Math.floor(x) === n);
        return {
          statement: `${c.t}. ${c.q} représente ${v} m³ avant démolition. Une fois cassés, les gravats prennent plus de place : l'entreprise applique un coefficient de foisonnement de ${nb(k, 1)}.<br/><br/>Ces gravats sont triés à part et partent dans des bennes de ${b} m³.<br/><br/><strong>Combien de bennes faut-il prévoir pour les gravats ?</strong>`,
          answer: n, tolerance: 0.3, unit: 'bennes',
          pieges: [Math.ceil(v / b - 1e-9), Math.floor(x)],
          hint: "Calcule d'abord le volume des gravats après démolition. Une benne entamée compte comme une benne entière.",
          solution: [
            `Volume des gravats démolis :$$${v} \\times ${fr(k, 1)} = ${fr(tot, 1)}\\ \\text{m}^3$$`,
            `Nombre de bennes :$$\\dfrac{${fr(tot, 1)}}{${b}} \\approx ${fr(x, 2)}$$`,
            `On arrondit à l'entier supérieur : il faut ${n} bennes.`
          ]
        };
      }
    },
    {
      titre: "Le bruit d'une pompe à chaleur",
      type: 'libre',
      source: "D'après le sujet de BTS FED, session 2019",
      enonce: "Dans un local technique, une pompe à chaleur produit un niveau sonore de 90 dB(A) à proximité de la machine. Un technicien doit y travailler plusieurs heures par jour pendant une semaine.<br/><br/>Voici quatre mesures possibles :<br/>donner des bouchons d'oreilles au technicien ;<br/>arrêter la machine pendant l'intervention ;<br/>poser un capot acoustique autour du compresseur ;<br/>former le technicien aux effets du bruit.<br/><br/><strong>1. Pourquoi mesure-t-on le bruit en dB(A) ?<br/>2. Classe les trois premières mesures dans l'ordre de priorité et justifie.<br/>3. À quoi sert la formation ?</strong>",
      correction: [
        "<strong>1.</strong> L'oreille n'est pas aussi sensible à toutes les fréquences. La pondération A corrige le niveau mesuré pour se rapprocher de ce que l'oreille perçoit.",
        "<strong>2.</strong> D'abord arrêter la machine : le risque est supprimé pendant l'intervention.<br/><br/>Ensuite le capot : il réduit le bruit près de sa source et protège toutes les personnes présentes. C'est une protection collective.<br/><br/>Enfin les bouchons : ils ne protègent que la personne qui les porte, et seulement si elle les porte bien. C'est une protection individuelle.",
        "<strong>3.</strong> La formation explique le risque et le bon usage des protections. Elle complète les autres mesures. Elle ne les remplace pas, car elle ne diminue pas le bruit."
      ]
    },
    {
      titre: "Le bon document pour chaque situation",
      type: 'libre',
      source: null,
      enonce: "Une entreprise de génie climatique prépare trois interventions :<br/>a. la construction d'un lycée, avec douze entreprises et un PGC ;<br/>b. le remplacement d'une pompe dans une usine en fonctionnement, près d'une ligne de production ;<br/>c. l'achat d'une nouvelle machine à cintrer pour son atelier.<br/><br/><strong>1. Pour chaque situation, quel document de prévention l'entreprise doit-elle établir ou mettre à jour ?<br/>2. Pour la situation b, quelle étape précède obligatoirement la rédaction ?</strong>",
      correction: [
        "<strong>1.</strong> a. Un PPSPS : le chantier est soumis à un PGC, et chaque entreprise établit son plan particulier.<br/><br/>b. Un plan de prévention, établi avec l'usine : les deux activités se gênent et créent des risques communs.<br/><br/>c. Le document unique : la nouvelle machine modifie les conditions de travail, donc l'évaluation des risques de l'atelier.",
        "<strong>2.</strong> Les deux employeurs font une inspection commune des lieux. Ils y repèrent les zones dangereuses, les circulations et les sources d'énergie. L'analyse des risques communs vient ensuite."
      ]
    }
  ],

  probleme: {
    context: "Une ville fait remplacer deux centrales d'air sur la toiture-terrasse d'une médiathèque, à 8 m du sol. La toiture n'a aucune protection sur son pourtour.<br/><br/>Quatre entreprises interviennent en trois phases successives : 6 personnes pendant 15 jours, 10 personnes pendant 12 jours, puis 4 personnes pendant 20 jours.<br/><br/>Les anciennes centrales ont une batterie à détente directe : leur circuit contient un fluide frigorigène. Les déchets attendus sont 7 m³ de métal, 3 m³ de bois et 4 m³ de cartons et de plastiques. La cour offre 60 m² pour les stocker.",
    tasks: [
      "Calculer le volume de travail et dire si une déclaration préalable est nécessaire. Les seuils sont 500 hommes-jours, ou plus de 20 personnes à un moment avec plus de 30 jours ouvrés de travaux.",
      "Dire si le chantier demande un coordonnateur SPS, un PGC et des PPSPS. Une chute de plus de 3 m fait partie des risques particuliers.",
      "Proposer des mesures contre la chute, dans l'ordre de priorité, avec les dimensions utiles.",
      "Organiser la gestion des déchets et du fluide. Le tri sur place peut être évité si l'on ne peut pas réserver 40 m² au stockage, ou si le total est inférieur à 10 m³."
    ],
    solutions: [
      "Volume de travail :$$\\begin{aligned} V &= 6 \\times 15 + 10 \\times 12 + 4 \\times 20 \\\\[4pt] V &= 90 + 120 + 80 \\\\[4pt] V &= 290\\ \\text{hommes-jours} \\end{aligned}$$Ce volume ne dépasse pas 500. Le chantier dure 47 jours, mais l'effectif ne dépasse jamais 20 personnes. La déclaration préalable n'est pas nécessaire.",
      "Plusieurs entreprises interviennent : le maître d'ouvrage désigne un coordonnateur SPS.<br/><br/>Le risque de chute de 8 m est un risque particulier. Un PGC est donc nécessaire, sous une forme simplifiée, même sans déclaration préalable.<br/><br/>Chaque entreprise établit alors son plan particulier, lui aussi simplifié.",
      "On réduit d'abord le travail en toiture : pièces préparées au sol ou en atelier.<br/><br/>On installe ensuite un garde-corps sur tout le pourtour : main courante entre 1 m et 1,10 m, lisse à mi-hauteur, plinthe de 10 à 15 cm.<br/><br/>Le système d'arrêt de chute ne sert que là où cette protection est impossible, par exemple pendant la pose du garde-corps. La personne n'est alors jamais seule.",
      "Volume total :$$7 + 3 + 4 = 14\\ \\text{m}^3$$Le total dépasse 10 m³ et la place suffit. On trie sur place : métal, bois, papier et carton, plastique.<br/><br/>Le fluide est récupéré avant de démonter les centrales, par une personne qui a l'attestation d'aptitude. Un bordereau de suivi l'accompagne jusqu'à son traitement."
    ],
    finalAnswer: "Le chantier compte 290 hommes-jours : pas de déclaration préalable. La hauteur impose pourtant un PGC simplifié et un plan particulier par entreprise. Un garde-corps protège toute la toiture. Les déchets sont triés sur place et le fluide est récupéré avant la dépose."
  }
});
